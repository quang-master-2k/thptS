"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  DEFAULT_APP_SETTINGS,
  DEFAULT_PROBLEM_TYPES,
  DEFAULT_TOPICS,
} from "@/data";
import type {
  AppSettings,
  ProblemType,
  ProgressStatus,
  Topic,
  UserProfile,
  UserProgressItem,
} from "@/types/math";

const LS_PROGRESS = "thptmaths_progress_v1";
const LS_TOPICS = "thptmaths_topics_override_v1";
const LS_PROBLEMS = "thptmaths_problems_override_v1";
const LS_SETTINGS = "thptmaths_settings_override_v1";
const LS_LOCAL_ADMIN = "thptmaths_local_admin_v1";
const LS_THEME = "thptmaths_theme_v1";

interface AppContextValue {
  // Data
  topics: Topic[];
  problemTypes: ProblemType[];
  settings: AppSettings;
  loadingData: boolean;
  dataSource: "supabase" | "local";
  supabaseReady: boolean;

  // Auth & Role
  user: User | null;
  profile: UserProfile | null;
  loadingAuth: boolean;
  isAdmin: boolean;
  isVip: boolean;
  localAdminMode: boolean;
  toggleLocalAdminMode: () => void;
  signOut: () => Promise<void>;
  refreshData: () => Promise<void>;

  // Progress
  progressMap: Record<string, UserProgressItem>;
  setProgressStatus: (slug: string, status: ProgressStatus) => Promise<void>;
  setProgressNote: (slug: string, note: string) => Promise<void>;

  // Access check
  canAccessProblemType: (pt: ProblemType) => boolean;

  // Admin mutations (work on Supabase if connected & admin, else local override)
  saveSettings: (next: AppSettings) => Promise<{ ok: boolean; error?: string }>;
  saveTopic: (topic: Topic) => Promise<{ ok: boolean; error?: string }>;
  saveProblemType: (pt: ProblemType) => Promise<{ ok: boolean; error?: string }>;
  deleteProblemType: (slug: string) => Promise<{ ok: boolean; error?: string }>;
  seedDefaultsToSupabase: () => Promise<{ ok: boolean; error?: string }>;

  // Theme
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const supabaseReady = isSupabaseConfigured();
  const [topics, setTopics] = useState<Topic[]>(DEFAULT_TOPICS);
  const [problemTypes, setProblemTypes] = useState<ProblemType[]>(DEFAULT_PROBLEM_TYPES);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_APP_SETTINGS);
  const [loadingData, setLoadingData] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<"supabase" | "local">("local");

  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);
  const [localAdminMode, setLocalAdminMode] = useState<boolean>(false);

  const [progressMap, setProgressMap] = useState<Record<string, UserProgressItem>>({});
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Initialize theme + local progress + local admin preview
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(LS_THEME) as "light" | "dark" | null;
      if (savedTheme === "dark") {
        setTheme("dark");
        document.documentElement.classList.add("dark");
      }
      const savedProgress = localStorage.getItem(LS_PROGRESS);
      if (savedProgress) {
        setProgressMap(JSON.parse(savedProgress));
      }
      if (!supabaseReady) {
        const savedAdmin = localStorage.getItem(LS_LOCAL_ADMIN);
        if (savedAdmin === "true") setLocalAdminMode(true);
      }
    } catch {
      // ignore storage errors
    }
  }, [supabaseReady]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem(LS_THEME, next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const toggleLocalAdminMode = useCallback(() => {
    if (supabaseReady) return;
    setLocalAdminMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(LS_LOCAL_ADMIN, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, [supabaseReady]);

  // Load curriculum data (Supabase if available & seeded, else localStorage overrides / built-in defaults)
  const refreshData = useCallback(async () => {
    setLoadingData(true);
    const supabase = createClient();

    if (supabase) {
      try {
        const [settingsRes, topicsRes, ptRes] = await Promise.all([
          supabase.from("app_settings").select("*").eq("id", 1).maybeSingle(),
          supabase.from("topics").select("*").order("sort_order", { ascending: true }),
          supabase.from("problem_types").select("*").order("sort_order", { ascending: true }),
        ]);

        if (settingsRes.data) {
          setSettings(settingsRes.data as AppSettings);
        }
        if (topicsRes.data && topicsRes.data.length > 0) {
          setTopics(
            topicsRes.data.map((t) => ({
              ...t,
              score_weight: Number(t.score_weight),
            })) as Topic[]
          );
          setDataSource("supabase");
        }
        if (ptRes.data && ptRes.data.length > 0) {
          setProblemTypes(ptRes.data as ProblemType[]);
          setDataSource("supabase");
        }
        setLoadingData(false);
        return;
      } catch {
        // Fallback to local data below
      }
    }

    // Local fallback (supports local Admin editing in preview mode!)
    try {
      const localTopics = localStorage.getItem(LS_TOPICS);
      const localProblems = localStorage.getItem(LS_PROBLEMS);
      const localSettings = localStorage.getItem(LS_SETTINGS);

      if (localTopics) setTopics(JSON.parse(localTopics));
      else setTopics(DEFAULT_TOPICS);

      if (localProblems) setProblemTypes(JSON.parse(localProblems));
      else setProblemTypes(DEFAULT_PROBLEM_TYPES);

      if (localSettings) setSettings(JSON.parse(localSettings));
      else setSettings(DEFAULT_APP_SETTINGS);
    } catch {
      setTopics(DEFAULT_TOPICS);
      setProblemTypes(DEFAULT_PROBLEM_TYPES);
      setSettings(DEFAULT_APP_SETTINGS);
    }
    setDataSource("local");
    setLoadingData(false);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Load Supabase Auth & User Profile + Remote Progress
  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      setLoadingAuth(false);
      return;
    }

    let mounted = true;

    async function loadUserAndProfile(authUser: User | null) {
      if (!mounted) return;
      setUser(authUser);
      if (!authUser) {
        setProfile(null);
        setLoadingAuth(false);
        return;
      }

      const { data: prof } = await supabase!
        .from("profiles")
        .select("*")
        .eq("id", authUser.id)
        .maybeSingle();

      if (mounted && prof) {
        setProfile({
          ...prof,
          target_score: Number(prof.target_score ?? 9.0),
        } as UserProfile);
      }

      const { data: progRows } = await supabase!
        .from("user_progress")
        .select("problem_type_slug, status, note, updated_at")
        .eq("user_id", authUser.id);

      if (mounted && progRows) {
        const remoteMap: Record<string, UserProgressItem> = {};
        for (const r of progRows) {
          remoteMap[r.problem_type_slug] = {
            problem_type_slug: r.problem_type_slug,
            status: r.status as ProgressStatus,
            note: r.note ?? "",
            updated_at: r.updated_at,
          };
        }
        setProgressMap((prev) => ({ ...prev, ...remoteMap }));
      }
      if (mounted) setLoadingAuth(false);
    }

    supabase.auth.getUser().then(({ data }) => {
      loadUserAndProfile(data.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      loadUserAndProfile(session?.user ?? null);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const isAdmin = useMemo(() => {
    if (supabaseReady) {
      return profile?.role === "admin";
    }
    return localAdminMode;
  }, [supabaseReady, profile, localAdminMode]);

  const isVip = useMemo(() => {
    if (isAdmin) return true;
    return profile?.plan === "vip";
  }, [isAdmin, profile]);

  const canAccessProblemType = useCallback(
    (pt: ProblemType) => {
      if (settings.free_mode_enabled) return true;
      if (!pt.is_vip) return true;
      return isVip || isAdmin;
    },
    [settings.free_mode_enabled, isVip, isAdmin]
  );

  const signOut = useCallback(async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setProfile(null);
  }, []);

  const setProgressStatus = useCallback(
    async (slug: string, status: ProgressStatus) => {
      setProgressMap((prev) => {
        const next: Record<string, UserProgressItem> = {
          ...prev,
          [slug]: {
            problem_type_slug: slug,
            status,
            note: prev[slug]?.note ?? "",
            updated_at: new Date().toISOString(),
          },
        };
        try {
          localStorage.setItem(LS_PROGRESS, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });

      const supabase = createClient();
      if (supabase && user) {
        await supabase.from("user_progress").upsert(
          {
            user_id: user.id,
            problem_type_slug: slug,
            status,
          },
          { onConflict: "user_id,problem_type_slug" }
        );
      }
    },
    [user]
  );

  const setProgressNote = useCallback(
    async (slug: string, note: string) => {
      let currentStatus: ProgressStatus = "reviewing";
      setProgressMap((prev) => {
        currentStatus = prev[slug]?.status ?? "reviewing";
        const next: Record<string, UserProgressItem> = {
          ...prev,
          [slug]: {
            problem_type_slug: slug,
            status: currentStatus,
            note,
            updated_at: new Date().toISOString(),
          },
        };
        try {
          localStorage.setItem(LS_PROGRESS, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });

      const supabase = createClient();
      if (supabase && user) {
        await supabase.from("user_progress").upsert(
          {
            user_id: user.id,
            problem_type_slug: slug,
            status: currentStatus,
            note,
          },
          { onConflict: "user_id,problem_type_slug" }
        );
      }
    },
    [user]
  );

  // Admin CRUD actions
  const saveSettings = useCallback(
    async (next: AppSettings): Promise<{ ok: boolean; error?: string }> => {
      setSettings(next);
      const supabase = createClient();
      if (supabase && isAdmin) {
        const { error } = await supabase
          .from("app_settings")
          .update({
            site_name: next.site_name,
            site_tagline: next.site_tagline,
            free_mode_enabled: next.free_mode_enabled,
            vip_banner_text: next.vip_banner_text,
          })
          .eq("id", 1);
        if (error) return { ok: false, error: error.message };
        return { ok: true };
      }
      try {
        localStorage.setItem(LS_SETTINGS, JSON.stringify(next));
      } catch {
        // ignore
      }
      return { ok: true };
    },
    [isAdmin]
  );

  const saveTopic = useCallback(
    async (topic: Topic): Promise<{ ok: boolean; error?: string }> => {
      setTopics((prev) => {
        const exists = prev.some((t) => t.slug === topic.slug);
        const updated = exists
          ? prev.map((t) => (t.slug === topic.slug ? topic : t))
          : [...prev, topic];
        updated.sort((a, b) => a.sort_order - b.sort_order);
        if (!supabaseReady) {
          try {
            localStorage.setItem(LS_TOPICS, JSON.stringify(updated));
          } catch {
            // ignore
          }
        }
        return updated;
      });

      const supabase = createClient();
      if (supabase && isAdmin) {
        const { error } = await supabase.from("topics").upsert(
          {
            slug: topic.slug,
            code: topic.code,
            title: topic.title,
            subtitle: topic.subtitle,
            score_weight: topic.score_weight,
            exam_structure: topic.exam_structure,
            theory_sections: topic.theory_sections,
            cheat_sheet_items: topic.cheat_sheet_items,
            sort_order: topic.sort_order,
            is_published: topic.is_published,
          },
          { onConflict: "slug" }
        );
        if (error) return { ok: false, error: error.message };
      }
      return { ok: true };
    },
    [isAdmin, supabaseReady]
  );

  const saveProblemType = useCallback(
    async (pt: ProblemType): Promise<{ ok: boolean; error?: string }> => {
      setProblemTypes((prev) => {
        const exists = prev.some((item) => item.slug === pt.slug);
        const updated = exists
          ? prev.map((item) => (item.slug === pt.slug ? pt : item))
          : [...prev, pt];
        updated.sort((a, b) => a.sort_order - b.sort_order);
        if (!supabaseReady) {
          try {
            localStorage.setItem(LS_PROBLEMS, JSON.stringify(updated));
          } catch {
            // ignore
          }
        }
        return updated;
      });

      const supabase = createClient();
      if (supabase && isAdmin) {
        const { error } = await supabase.from("problem_types").upsert(
          {
            topic_slug: pt.topic_slug,
            slug: pt.slug,
            code: pt.code,
            group_name: pt.group_name,
            title: pt.title,
            sub_score: pt.sub_score,
            difficulty: pt.difficulty,
            exam_years: pt.exam_years,
            keywords: pt.keywords,
            recognition_signs: pt.recognition_signs,
            method_steps: pt.method_steps,
            traps: pt.traps,
            example: pt.example,
            practice_exercises: pt.practice_exercises,
            quiz_prompt: pt.quiz_prompt,
            quiz_formula_hint: pt.quiz_formula_hint,
            is_vip: pt.is_vip,
            sort_order: pt.sort_order,
          },
          { onConflict: "slug" }
        );
        if (error) return { ok: false, error: error.message };
      }
      return { ok: true };
    },
    [isAdmin, supabaseReady]
  );

  const deleteProblemType = useCallback(
    async (slug: string): Promise<{ ok: boolean; error?: string }> => {
      setProblemTypes((prev) => {
        const updated = prev.filter((item) => item.slug !== slug);
        if (!supabaseReady) {
          try {
            localStorage.setItem(LS_PROBLEMS, JSON.stringify(updated));
          } catch {
            // ignore
          }
        }
        return updated;
      });

      const supabase = createClient();
      if (supabase && isAdmin) {
        const { error } = await supabase
          .from("problem_types")
          .delete()
          .eq("slug", slug);
        if (error) return { ok: false, error: error.message };
      }
      return { ok: true };
    },
    [isAdmin, supabaseReady]
  );

  const seedDefaultsToSupabase = useCallback(async (): Promise<{
    ok: boolean;
    error?: string;
  }> => {
    const supabase = createClient();
    if (!supabase || !isAdmin) {
      return { ok: false, error: "Cần kết nối Supabase với tài khoản Admin." };
    }
    const { error: tErr } = await supabase.from("topics").upsert(
      DEFAULT_TOPICS.map((t) => ({
        slug: t.slug,
        code: t.code,
        title: t.title,
        subtitle: t.subtitle,
        score_weight: t.score_weight,
        exam_structure: t.exam_structure,
        theory_sections: t.theory_sections,
        cheat_sheet_items: t.cheat_sheet_items,
        sort_order: t.sort_order,
        is_published: t.is_published,
      })),
      { onConflict: "slug" }
    );
    if (tErr) return { ok: false, error: tErr.message };

    const { error: pErr } = await supabase.from("problem_types").upsert(
      DEFAULT_PROBLEM_TYPES.map((pt) => ({
        topic_slug: pt.topic_slug,
        slug: pt.slug,
        code: pt.code,
        group_name: pt.group_name,
        title: pt.title,
        sub_score: pt.sub_score,
        difficulty: pt.difficulty,
        exam_years: pt.exam_years,
        keywords: pt.keywords,
        recognition_signs: pt.recognition_signs,
        method_steps: pt.method_steps,
        traps: pt.traps,
        example: pt.example,
        practice_exercises: pt.practice_exercises,
        quiz_prompt: pt.quiz_prompt,
        quiz_formula_hint: pt.quiz_formula_hint,
        is_vip: pt.is_vip,
        sort_order: pt.sort_order,
      })),
      { onConflict: "slug" }
    );
    if (pErr) return { ok: false, error: pErr.message };

    // Remove obsolete slugs from earlier versions so Postgres stays cleanly synced
    const validSlugs = new Set(DEFAULT_PROBLEM_TYPES.map((p) => p.slug));
    const { data: existingRows } = await supabase
      .from("problem_types")
      .select("slug");
    const staleSlugs = (existingRows ?? [])
      .map((r) => r.slug as string)
      .filter((s) => !validSlugs.has(s));
    if (staleSlugs.length > 0) {
      await supabase.from("problem_types").delete().in("slug", staleSlugs);
    }

    await refreshData();
    return { ok: true };
  }, [isAdmin, refreshData]);

  const value: AppContextValue = {
    topics,
    problemTypes,
    settings,
    loadingData,
    dataSource,
    supabaseReady,
    user,
    profile,
    loadingAuth,
    isAdmin,
    isVip,
    localAdminMode,
    toggleLocalAdminMode,
    signOut,
    refreshData,
    progressMap,
    setProgressStatus,
    setProgressNote,
    canAccessProblemType,
    saveSettings,
    saveTopic,
    saveProblemType,
    deleteProblemType,
    seedDefaultsToSupabase,
    theme,
    toggleTheme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
