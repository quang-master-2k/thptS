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
    "Bản đồ tổng thể 5 Bài · 63+ tiểu dạng chi tiết chuẩn biểu điểm Sở GD&ĐT Hà Nội (GDPT 2018)",
  free_mode_enabled: true,
  vip_banner_text:
    "Đang mở MIỄN PHÍ 100% trọn bộ 5 chuyên đề (63 dạng Master Blueprint + Mở rộng Parabol GDPT 2018). Đăng nhập để lưu tiến độ 0 → 10 điểm!",
};

export const EXAM_STRATEGY_PHASES = [
  {
    phase: "75 phút đầu · Mức nền tuyệt đối không sai",
    target: "7,50 điểm",
    colorClass: "border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30",
    badgeClass: "bg-emerald-600 text-white",
    items: [
      "Bài I (1,50đ · 10 phút): Trọn 2 ý Thống kê & Xác suất",
      "Bài II.1 & II.2 (1,00đ · 10 phút): Tính giá trị A & Rút gọn B",
      "Bài III.1 & III.2 (2,00đ · 20 phút): Lập PT & Lập HPT thực tế",
      "Bài IV.1, 2a, 2b (3,00đ · 35 phút): Hình không gian, Tứ giác nội tiếp & Đồng dạng",
    ],
  },
  {
    phase: "35 phút tiếp theo · Bứt phá Top 1–2 Hà Nội",
    target: "9,00 – 9,50+ điểm",
    colorClass: "border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30",
    badgeClass: "bg-amber-500 text-slate-950",
    items: [
      "Bài II.3 (0,50đ · 5 phút): Bài toán phụ (Kẹp miền, BPT, GTLN/GTNN)",
      "Bài III.3 (0,50đ · 5 phút): Định lý Viète & Tham số m",
      "Bài IV.2c (1,00đ · 10 phút): Thẳng hàng, Đồng quy, Điểm cố định, Cực trị hình",
      "Bài V (0,50đ · 15 phút): Tối ưu thực tế (Diện tích, Kinh tế) hoặc BĐT AM-GM",
    ],
  },
];

export const FINAL_10MIN_CHECKLIST = [
  {
    code: "Bài I (1,5đ)",
    check:
      "Đã viết tường minh phép tính $f_i = \\frac{n_i}{N}\\cdot 100\\%$ trước khi kẻ bảng, tổng $= 100\\%$, đủ ký hiệu %? Bài Xác suất đã có cụm 'đồng khả năng' và liệt kê phần tử trong $\\{\\dots\\}$?",
  },
  {
    code: "Bài II (1,5đ)",
    check:
      "Ý 1 có câu '(thỏa mãn ĐKXĐ)'? Ý 2 đã thử lại bằng $x = 16$ hoặc $x = 9$? Ý 3 giải BPT có chuyển vế quy đồng (không nhân chéo) và chặn $x \\ge 0$?",
  },
  {
    code: "Bài III (2,5đ)",
    check:
      "Bài lập PT/HPT đã ghi đủ đơn vị + điều kiện chặt ($x \\in \\mathbb{N}^*$, $x > v_{\\text{nước}}$, $x, y > T$), đối chiếu nghiệm trước khi kết luận? Bài Viète đã giải & đối chiếu $\\Delta > 0$?",
  },
  {
    code: "Bài IV & V (4,5đ)",
    check:
      "Ý 1 Hình học đã chia đôi đường kính $d$ lấy bán kính $R$ và làm tròn đúng hàng yêu cầu? Ý 2 đã chứng minh tam giác đồng dạng trước khi suy ra hệ thức lượng (chuẩn GDPT 2018)? Bài V đã chỉ rõ dấu '='?",
  },
];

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
