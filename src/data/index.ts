import type { AppSettings, ProblemType, Topic } from "@/types/math";
import { problemTypesBai1, topicBai1 } from "./bai1";
import { problemTypesBai2, topicBai2 } from "./bai2";
import { problemTypesBai3, topicBai3 } from "./bai3";
import { problemTypesBai4, topicBai4 } from "./bai4";
import { problemTypesBai5, topicBai5 } from "./bai5";

export const DEFAULT_APP_SETTINGS: AppSettings = {
  id: 1,
  site_name: "Toán 10 Hà Nội Pro",
  site_tagline:
    "Hệ thống tổng hợp lý thuyết & phân dạng chi tiết 5 bài thi vào lớp 10 THPT Hà Nội (GDPT 2018)",
  free_mode_enabled: true,
  vip_banner_text:
    "Đang mở MIỄN PHÍ 100% toàn bộ 5 chuyên đề (38 tiểu dạng). Đăng nhập để lưu tiến độ 0 → 10 điểm và luyện Quiz đoán dạng!",
};

export const DEFAULT_TOPICS: Topic[] = [
  topicBai1,
  topicBai2,
  topicBai3,
  topicBai4,
  topicBai5,
];

export const DEFAULT_PROBLEM_TYPES: ProblemType[] = [
  ...problemTypesBai1,
  ...problemTypesBai2,
  ...problemTypesBai3,
  ...problemTypesBai4,
  ...problemTypesBai5,
];

export const DIFFICULTY_META: Record<
  ProblemType["difficulty"],
  { label: string; colorClass: string }
> = {
  "co-ban": {
    label: "Cơ bản · Ăn chắc điểm",
    colorClass:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
  },
  "trung-binh": {
    label: "Thông hiểu",
    colorClass:
      "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
  },
  "van-dung": {
    label: "Vận dụng",
    colorClass:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
  },
  "van-dung-cao": {
    label: "Vận dụng cao · Điểm 9–10",
    colorClass:
      "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800",
  },
};

export function getProblemTypesByTopic(
  problemTypes: ProblemType[],
  topicSlug: string
): ProblemType[] {
  return problemTypes
    .filter((p) => p.topic_slug === topicSlug)
    .sort((a, b) => a.sort_order - b.sort_order);
}

/**
 * Tính điểm ước lượng dựa trên tỷ lệ số dạng đã nắm vững ("mastered")
 * hoặc đang ôn ("reviewing" = 0.4 trọng số) trong từng Bài (tổng 10,00 điểm).
 */
export function computeEstimatedScore(
  topics: Topic[],
  problemTypes: ProblemType[],
  progressMap: Record<string, { status: string }>
): {
  totalScore: number;
  masteredCount: number;
  reviewingCount: number;
  totalCount: number;
  perTopic: Record<string, { earned: number; max: number; mastered: number; total: number }>;
} {
  let totalScore = 0;
  let masteredCount = 0;
  let reviewingCount = 0;
  const perTopic: Record<string, { earned: number; max: number; mastered: number; total: number }> = {};

  for (const topic of topics) {
    const items = problemTypes.filter((p) => p.topic_slug === topic.slug);
    const total = items.length;
    let mastered = 0;
    let reviewing = 0;

    for (const item of items) {
      const status = progressMap[item.slug]?.status;
      if (status === "mastered") mastered++;
      else if (status === "reviewing") reviewing++;
    }

    const ratio = total > 0 ? (mastered + reviewing * 0.4) / total : 0;
    const earned = Number((ratio * topic.score_weight).toFixed(2));
    totalScore += earned;
    masteredCount += mastered;
    reviewingCount += reviewing;

    perTopic[topic.slug] = {
      earned,
      max: topic.score_weight,
      mastered,
      total,
    };
  }

  return {
    totalScore: Number(Math.min(10, totalScore).toFixed(2)),
    masteredCount,
    reviewingCount,
    totalCount: problemTypes.length,
    perTopic,
  };
}
