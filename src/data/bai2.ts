import type { ProblemType, Topic } from "@/types/math";

export const topicBai2: Topic = {
  slug: "bai-2",
  code: "Bài II",
  title: "Biểu thức chứa căn & 12 Dạng bài toán phụ",
  subtitle: "15 tiểu dạng chuẩn Hà Nội: Ý 1 Tính A (1 dạng) · Ý 2 Rút gọn B (2 dạng) · Ý 3 Bài toán phụ P (12 dạng)",
  score_weight: 1.5,
  time_allocation: "15 phút",
  exam_structure:
    "Bài II chiếm 1,50 điểm (thời gian chuẩn 15 phút): Ý 1 (0,50đ) – Tính giá trị A tại x = m (1 dạng II.1); Ý 2 (0,50đ) – Rút gọn hoặc chứng minh B (2 dạng II.2–II.3); Ý 3 (0,50đ) – 12 Dạng bài toán phụ kinh điển với P = A·B hoặc A:B (Dạng II.4–II.15).",
  sort_order: 2,
  is_published: true,
  theory_sections: [
    {
      id: "bai2-hang-dang-thuc",
      title: "1. Bộ 4 Hằng đẳng thức phân tích mẫu căn thức (Ý 1 & Ý 2 – 1,0 điểm)",
      summary: "Phân tích mẫu số theo biến $\\sqrt{x}$ và kiểm tra ngược bằng cách thử $x = 4$ hoặc $x = 16$ giúp không bao giờ sai dấu.",
      bullets: [
        "Đổi dấu mẫu ngược khéo léo: $a - \\sqrt{x} = -(\\sqrt{x} - a)$ và $a^2 - x = -(x - a^2)$.",
        "Nguyên tắc sống còn khi lập biểu thức phụ: Nếu có phép chia $P = A : B$ phải bổ sung ngay điều kiện $B \\ne 0$!",
        "Khi giải bất phương trình ở Ý 3, TUYỆT ĐỐI KHÔNG NHÂN CHÉO KHỬ MẪU mà phải chuyển vế quy đồng đưa về $\\frac{A}{B} > 0$ (hoặc $< 0$).",
      ],
      formulas: [
        { label: "Hiệu hai bình phương căn", latex: "x - a = (\\sqrt{x} - \\sqrt{a})(\\sqrt{x} + \\sqrt{a}) \\quad (x \\ge 0, a > 0)" },
        { label: "Đặt nhân tử chung √x", latex: "x \\pm a\\sqrt{x} = \\sqrt{x}(\\sqrt{x} \\pm a)" },
        { label: "Bình phương tổng / hiệu", latex: "x \\pm 2a\\sqrt{x} + a^2 = (\\sqrt{x} \\pm a)^2" },
        { label: "Tổng / Hiệu hai lập phương căn", latex: "x\\sqrt{x} \\pm a^3 = (\\sqrt{x} \\pm a)(x \\mp a\\sqrt{x} + a^2)" },
      ],
    },
    {
      id: "bai2-nguyen-tac-y3",
      title: "2. Bản đồ 12 Dạng bài toán phụ (Ý 3 – 0,50 điểm)",
      summary: "Nhận diện nhanh 5 họ bài toán phụ: Phương trình (II.4–5), Bất phương trình & So sánh (II.6–8), Giá trị nguyên (II.9–10), Cực trị GTLN/GTNN (II.11–13), Tham số m (II.14–15).",
      bullets: [
        "Giải $\\sqrt{x} < a$ phải ghi chặn $0 \\le x < a^2$ (quên $x \\ge 0$ mất 0,25đ!).",
        "Phân biệt sống còn: 'Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$' dùng **Ước số (II.9)**; còn 'Tìm tất cả $x$ để $P \\in \\mathbb{Z}$' (KHÔNG có chữ $x$ nguyên) BẮT BUỘC dùng **Kẹp miền giá trị (II.10)**!",
        "Khi chia cả tử và mẫu cho $\\sqrt{x}$ để dùng AM-GM (II.13), BẮT BUỘC xét riêng trường hợp $x = 0$ trước.",
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "4 Hằng đẳng thức mẫu căn",
      formula: "x - a^2 = (\\sqrt{x}-a)(\\sqrt{x}+a); \\quad x\\sqrt{x}\\pm a^3 = (\\sqrt{x}\\pm a)(x \\mp a\\sqrt{x} + a^2)",
      note: "Ý 1 luôn ghi '(thỏa mãn ĐKXĐ)' trước khi thay $x$",
    },
    {
      title: "BPT & So sánh với √P, |P|",
      formula: "|P|=P \\iff P\\ge 0; \\quad |P|>P \\iff P<0; \\quad P - P^2 = P(1-P)",
      note: "BPT cấm nhân chéo; từ $\\sqrt{x} < a$ phải chặn $0 \\le x < a^2$",
    },
    {
      title: "x nguyên (II.9) vs x thực (II.10)",
      formula: "x\\in\\mathbb{Z} \\Rightarrow \\text{Ư}(m); \\qquad x\\in\\mathbb{R} \\Rightarrow \\alpha < P \\le \\beta",
      note: "Không được dùng ước số khi đề không cho $x$ nguyên!",
    },
    {
      title: "Cực trị AM-GM & Tham số m",
      formula: "a\\sqrt{x} + \\frac{b}{\\sqrt{x}} \\ge 2\\sqrt{ab}; \\quad P \\ge m \\ \\forall x \\iff m \\le \\min P",
      note: "Xét riêng $x = 0$ trước khi chia cho $\\sqrt{x}$",
    },
  ],
};

export const problemTypesBai2: ProblemType[] = [
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-1",
    code: "Dạng II.1",
    group_name: "Ý 1: Tính giá trị biểu thức A (0,50 điểm)",
    title: "Tính giá trị A tại x = m (Số nguyên hoặc biểu thức căn lồng)",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2020", "2022", "2024", "2025"],
    keywords: ["tính giá trị A", "căn lồng", "thỏa mãn ĐKXĐ", "khai căn", "II.1"],
    recognition_signs:
      "Tính giá trị của $A$ khi $x = 9, x = 16$ hoặc $x$ là biểu thức chứa căn lồng như $x = 7 - 4\\sqrt{3}$ hoặc nghiệm của phương trình.",
    method_steps: [
      "Kiểm tra $x = m$ thỏa mãn ĐKXĐ và GHI RÕ câu '(thỏa mãn ĐKXĐ)' vào bài làm.",
      "Nếu $x$ chứa căn lồng dạng $p \\pm 2\\sqrt{q}$, biến đổi về bình phương $(a \\pm b)^2$ để khai căn $\\sqrt{x} = |a \\pm b|$ (luôn lấy số lớn trừ số bé).",
      "Thay $\\sqrt{x}$ vào $A$, tính gọn và trục căn thức ở mẫu nếu cần.",
    ],
    traps: [
      "Quên ghi câu '(thỏa mãn ĐKXĐ)' trước khi thay số có thể bị trừ ngay 0,25đ!",
      "Khai căn nhầm $\\sqrt{(1 - \\sqrt{3})^2} = 1 - \\sqrt{3}$ (SAI, phải bằng $\\sqrt{3} - 1 > 0$).",
    ],
    example: {
      prompt:
        "Cho $A = \\frac{\\sqrt{x} + 2}{\\sqrt{x} - 1}$ với $x \\ge 0, x \\ne 1$. Tính giá trị của $A$ khi $x = 7 - 4\\sqrt{3}$.",
      steps: [
        {
          label: "Bước 1: Rút gọn căn lồng tìm √x và kiểm tra ĐKXĐ",
          points: "+0,25đ",
          content:
            "Ta có $x = 7 - 4\\sqrt{3} = (2 - \\sqrt{3})^2$ (thỏa mãn ĐKXĐ $x \\ge 0, x \\ne 1$). Suy ra $\\sqrt{x} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}$ (vì $2 > \\sqrt{3}$).",
        },
        {
          label: "Bước 2: Thay vào A và trục căn thức",
          points: "+0,25đ",
          content:
            "$A = \\frac{(2 - \\sqrt{3}) + 2}{(2 - \\sqrt{3}) - 1} = \\frac{4 - \\sqrt{3}}{1 - \\sqrt{3}} = \\frac{(4 - \\sqrt{3})(1 + \\sqrt{3})}{1 - 3} = \\frac{1 + 3\\sqrt{3}}{-2} = -\\frac{1 + 3\\sqrt{3}}{2}$.",
        },
      ],
      conclusion: "Vậy $A = -\\frac{1 + 3\\sqrt{3}}{2}$ khi $x = 7 - 4\\sqrt{3}$.",
    },
    practice_exercises: [
      {
        id: "b2-d1-ex1",
        prompt:
          "[Đề chính thức Hà Nội 08/06/2025] Cho $A = \\frac{\\sqrt{x}+2}{\\sqrt{x}-2}$ với $x > 0, x \\ne 4$. Tính giá trị của $A$ khi $x = 9$.",
        hint: "Ghi rõ 'Thay $x = 9$ (TM ĐKXĐ) vào $A$'.",
        answer: "$A = \\frac{3 + 2}{3 - 2} = 5$.",
        source: "Đề chính thức Hà Nội 2025",
      },
    ],
    quiz_prompt:
      "Tính giá trị $A = \\frac{\\sqrt{x}+1}{\\sqrt{x}-2}$ khi $x = 7 - 4\\sqrt{3}$ ($x \\ge 0, x \\ne 4$).",
    quiz_formula_hint: "Đưa $7 - 4\\sqrt{3} = (2 - \\sqrt{3})^2 \\Rightarrow \\sqrt{x} = 2 - \\sqrt{3}$ và ghi '(TM ĐKXĐ)'",
    is_vip: false,
    sort_order: 1,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-2",
    code: "Dạng II.2",
    group_name: "Ý 2: Rút gọn biểu thức B (0,50 điểm)",
    title: "Rút gọn B dạng tổng / hiệu 3 phân thức (có đổi dấu mẫu)",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2021", "2023", "2025"],
    keywords: ["rút gọn B", "3 phân thức", "đổi dấu mẫu", "quy đồng", "II.2"],
    recognition_signs:
      "Rút gọn hoặc chứng minh $B = \\dots$ gồm tổng/hiệu 2–3 phân thức có mẫu dạng $\\sqrt{x} \\pm a$, $x - a^2$ hoặc $a - \\sqrt{x}$.",
    method_steps: [
      "Đổi dấu các mẫu ngược $a - \\sqrt{x} = -(\\sqrt{x} - a)$ hoặc $a^2 - x = -(x - a^2)$ và phân tích mẫu bậc cao thành nhân tử.",
      "Quy đồng về Mẫu thức chung (MTC), khai triển cẩn thận từng tích trên tử (mở ngoặc sau dấu trừ phải đổi dấu tất cả hạng tử!).",
      "Thu gọn tử thức, phân tích tử thành nhân tử và rút gọn với nhân tử chung ở mẫu.",
    ],
    traps: [
      "Sai dấu khi phá ngoặc đứng sau dấu trừ trên tử thức — luôn thử lại bằng $x = 16$ hoặc $x = 9$ vào đề gốc và kết quả rút gọn!",
    ],
    example: {
      prompt:
        "[Đề chính thức Hà Nội 08/06/2025] Chứng minh $B = \\frac{x + \\sqrt{x} - 4}{x - 2\\sqrt{x}} - \\frac{1}{\\sqrt{x} - 2} = \\frac{\\sqrt{x} + 2}{\\sqrt{x}}$ với $x > 0, x \\ne 4$.",
      steps: [
        {
          label: "Bước 1: Phân tích mẫu và quy đồng",
          points: "+0,25đ",
          content:
            "Với $x > 0, x \\ne 4$, ta có $x - 2\\sqrt{x} = \\sqrt{x}(\\sqrt{x} - 2)$. Quy đồng:\n$$B = \\frac{x + \\sqrt{x} - 4 - \\sqrt{x}}{\\sqrt{x}(\\sqrt{x} - 2)} = \\frac{x - 4}{\\sqrt{x}(\\sqrt{x} - 2)}.$$",
        },
        {
          label: "Bước 2: Phân tích tử và rút gọn",
          points: "+0,25đ",
          content:
            "$B = \\frac{(\\sqrt{x} - 2)(\\sqrt{x} + 2)}{\\sqrt{x}(\\sqrt{x} - 2)} = \\frac{\\sqrt{x} + 2}{\\sqrt{x}}$ (điều phải chứng minh).",
        },
      ],
      conclusion: "Vậy $B = \\frac{\\sqrt{x} + 2}{\\sqrt{x}}$ với $x > 0, x \\ne 4$.",
    },
    practice_exercises: [
      {
        id: "b2-d2-ex1",
        prompt:
          "Rút gọn $B = \\frac{\\sqrt{x}}{\\sqrt{x} - 3} + \\frac{3}{\\sqrt{x} + 3} - \\frac{6\\sqrt{x}}{x - 9}$ với $x \\ge 0, x \\ne 9$.",
        hint: "MTC là $(\\sqrt{x}-3)(\\sqrt{x}+3)$; tử sau thu gọn là $x - 3\\sqrt{x} + 3\\sqrt{x} - 9 = x - 9$? Kiểm tra cẩn thận: $\\sqrt{x}(\\sqrt{x}+3) + 3(\\sqrt{x}-3) - 6\\sqrt{x} = x - 9$.",
        answer: "$B = 1$.",
      },
    ],
    quiz_prompt:
      "Rút gọn $B = \\frac{1}{\\sqrt{x}-2} + \\frac{1}{2+\\sqrt{x}} - \\frac{4}{4-x}$ ($x \\ge 0, x \\ne 4$). Bước đầu tiên cần xử lý gì?",
    quiz_formula_hint: "Đổi dấu mẫu ngược $-\\frac{4}{4-x} = +\\frac{4}{x-4} = +\\frac{4}{(\\sqrt{x}-2)(\\sqrt{x}+2)}$",
    is_vip: false,
    sort_order: 2,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-3",
    code: "Dạng II.3",
    group_name: "Ý 2: Rút gọn biểu thức B (0,50 điểm)",
    title: "Rút gọn B phối hợp ngoặc nhân / chia",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2020", "2022", "2024"],
    keywords: ["ngoặc nhân chia", "nghịch đảo", "rút gọn chéo", "II.3"],
    recognition_signs:
      "Biểu thức $B$ có dạng $(M \\pm N) : K$ hoặc $(M \\pm N) \\cdot K$ gồm phép cộng/trừ trong ngoặc tròn phối hợp nhân/chia ngoài ngoặc.",
    method_steps: [
      "Ghi lại đầy đủ ĐKXĐ ở đầu bài giải.",
      "Quy đồng, thu gọn biểu thức bên trong ngoặc tròn trước.",
      "Đổi phép chia thành nhân nghịch đảo, phân tích tử/mẫu thành nhân tử rồi rút gọn chéo.",
    ],
    traps: [
      "Quên ghi lại ĐKXĐ ở đầu bài giải hoặc rút gọn nhầm từng số hạng khi chưa đưa về dạng tích!",
    ],
    example: {
      prompt:
        "Rút gọn $B = \\left(\\frac{1}{\\sqrt{x} - 1} - \\frac{1}{\\sqrt{x}}\\right) : \\frac{1}{\\sqrt{x} - 1}$ với $x > 0, x \\ne 1$.",
      steps: [
        {
          label: "Bước 1: Quy đồng trong ngoặc tròn",
          points: "+0,25đ",
          content:
            "Với $x > 0, x \\ne 1$: $\\frac{1}{\\sqrt{x} - 1} - \\frac{1}{\\sqrt{x}} = \\frac{\\sqrt{x} - (\\sqrt{x} - 1)}{\\sqrt{x}(\\sqrt{x} - 1)} = \\frac{1}{\\sqrt{x}(\\sqrt{x} - 1)}$.",
        },
        {
          label: "Bước 2: Nhân nghịch đảo & Rút gọn chéo",
          points: "+0,25đ",
          content:
            "$B = \\frac{1}{\\sqrt{x}(\\sqrt{x} - 1)} \\cdot (\\sqrt{x} - 1) = \\frac{1}{\\sqrt{x}}$.",
        },
      ],
      conclusion: "Vậy $B = \\frac{1}{\\sqrt{x}}$ với $x > 0, x \\ne 1$.",
    },
    practice_exercises: [
      {
        id: "b2-d3-ex1",
        prompt:
          "Rút gọn $B = \\left(\\frac{\\sqrt{x}}{\\sqrt{x} + 2} + \\frac{2}{\\sqrt{x} - 2}\\right) : \\frac{x + 4}{\\sqrt{x} - 2}$ với $x \\ge 0, x \\ne 4$.",
        hint: "Tử trong ngoặc bằng $x - 2\\sqrt{x} + 2\\sqrt{x} + 4 = x + 4$.",
        answer: "$B = \\frac{1}{\\sqrt{x} + 2}$.",
      },
    ],
    quiz_prompt:
      "Cho $B = \\left(\\frac{1}{\\sqrt{x}-1} - \\frac{1}{\\sqrt{x}}\\right) : \\frac{1}{\\sqrt{x}-1}$. Trình tự xử lý chuẩn là gì?",
    quiz_formula_hint: "Quy đồng thu gọn trong ngoặc trước $\\rightarrow$ nhân nghịch đảo $\\rightarrow$ rút gọn chéo",
    is_vip: false,
    sort_order: 3,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-4",
    code: "Dạng II.4",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.1) Giải phương trình P = k",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2021", "2024"],
    keywords: ["phương trình P = k", "khử mẫu", "bình phương", "II.4"],
    recognition_signs:
      "Tìm $x$ để $P = 2$, $P = \\frac{1}{3}$, $P = -1$ (vế phải là hằng số $k$).",
    method_steps: [
      "Tính gọn $P$ kèm ĐKXĐ (bổ sung $B \\ne 0$ nếu $P = A : B$).",
      "Vì là phương trình (dấu '=') nên được phép quy đồng khử mẫu (với ĐKXĐ đã nêu) để giải tìm $\\sqrt{x}$.",
      "Đối chiếu $\\sqrt{x} \\ge 0$ trước khi bình phương tìm $x$, sau đó đối chiếu lại với ĐKXĐ.",
    ],
    traps: [
      "Quên loại nghiệm khi giải ra $\\sqrt{x} < 0$ (ví dụ $\\sqrt{x} = -2$ lại bình phương ra $x = 4$ là SAI hoàn toàn!).",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{\\sqrt{x} + 3}{\\sqrt{x} + 1}$ ($x \\ge 0, x \\ne 4$). Tìm $x$ để $P = \\frac{5}{3}$.",
      steps: [
        {
          label: "Bước 1: Quy đồng khử mẫu giải tìm √x",
          points: "+0,25đ",
          content:
            "$\\frac{\\sqrt{x} + 3}{\\sqrt{x} + 1} = \\frac{5}{3} \\Leftrightarrow 3(\\sqrt{x} + 3) = 5(\\sqrt{x} + 1) \\Leftrightarrow 2\\sqrt{x} = 4 \\Leftrightarrow \\sqrt{x} = 2$.",
        },
        {
          label: "Bước 2: Bình phương & Đối chiếu ĐKXĐ",
          points: "+0,25đ",
          content:
            "Từ $\\sqrt{x} = 2 \\Rightarrow x = 4$. Tuy nhiên ĐKXĐ là $x \\ne 4$ nên $x = 4$ BỊ LOẠI! Vậy không có giá trị $x$ nào thỏa mãn.",
        },
      ],
      conclusion: "Không tồn tại giá trị $x$ thỏa mãn (ví dụ minh họa bẫy ĐKXĐ!).",
    },
    practice_exercises: [
      {
        id: "b2-d4-ex1",
        prompt:
          "Cho $P = \\frac{2\\sqrt{x} - 1}{\\sqrt{x} + 2}$ ($x \\ge 0$). Tìm $x$ để $P = 1$.",
        hint: "$2\\sqrt{x} - 1 = \\sqrt{x} + 2 \\Rightarrow \\sqrt{x} = 3$.",
        answer: "$x = 9$ (TM ĐKXĐ).",
      },
    ],
    quiz_prompt:
      "Giải phương trình $P = \\frac{\\sqrt{x}+1}{\\sqrt{x}-2} = 2$ ($x \\ge 0, x \\ne 4$). Điều kiện bắt buộc trước khi bình phương là gì?",
    quiz_formula_hint: "Giải tìm $\\sqrt{x}$, kiểm tra $\\sqrt{x} \\ge 0$, bình phương rồi đối chiếu ĐKXĐ",
    is_vip: false,
    sort_order: 4,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-5",
    code: "Dạng II.5",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.2) Giải phương trình P = f(x) (Quy về bậc hai ẩn √x)",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2020", "2023"],
    keywords: ["phương trình bậc hai ẩn √x", "tách nhân tử", "đặt t = √x", "II.5"],
    recognition_signs:
      "Tìm $x$ để $P = \\sqrt{x}$, $P(\\sqrt{x} + 1) = x - 3$ hoặc $P + \\frac{1}{\\sqrt{x}} = k$ (sau khi khử mẫu xuất hiện cả $x$ và $\\sqrt{x}$).",
    method_steps: [
      "Quy đồng khử mẫu (với ĐKXĐ), chuyển hết về một vế đưa về phương trình bậc hai theo $t = \\sqrt{x} \\ge 0$: $at^2 + bt + c = 0$.",
      "Phân tích thành nhân tử hoặc dùng công thức nghiệm tìm $t = \\sqrt{x}$.",
      "Loại nghiệm $t < 0$, bình phương nghiệm $t \\ge 0$ rồi đối chiếu ĐKXĐ.",
    ],
    traps: [
      "Lấy nhầm nghiệm âm của $\\sqrt{x}$ để bình phương thành nghiệm $x$!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{\\sqrt{x} + 6}{\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm $x$ để $P = \\sqrt{x}$.",
      steps: [
        {
          label: "Bước 1: Khử mẫu đưa về PT bậc hai ẩn √x",
          points: "+0,25đ",
          content:
            "$\\frac{\\sqrt{x} + 6}{\\sqrt{x} + 1} = \\sqrt{x} \\Leftrightarrow \\sqrt{x} + 6 = x + \\sqrt{x} \\Leftrightarrow x = 6$ (hoặc trường hợp tổng quát $x - \\sqrt{x} - 6 = 0 \\Leftrightarrow (\\sqrt{x} - 3)(\\sqrt{x} + 2) = 0$).",
        },
        {
          label: "Bước 2: Đối chiếu điều kiện & Kết luận",
          points: "+0,25đ",
          content:
            "Với $x = 6$: thỏa mãn $x \\ge 0$. (Trong trường hợp $(\\sqrt{x}-3)(\\sqrt{x}+2)=0$ thì loại $\\sqrt{x}=-2$, nhận $\\sqrt{x}=3 \\Rightarrow x=9$).",
        },
      ],
      conclusion: "Vậy $x = 6$.",
    },
    practice_exercises: [
      {
        id: "b2-d5-ex1",
        prompt:
          "Cho $P = \\frac{2\\sqrt{x} + 3}{\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm $x$ để $P = \\sqrt{x} + 1$.",
        hint: "$2\\sqrt{x} + 3 = (\\sqrt{x} + 1)^2 = x + 2\\sqrt{x} + 1 \\Leftrightarrow x = 2$.",
        answer: "$x = 2$ (TM).",
      },
    ],
    quiz_prompt:
      "Tìm $x \\ge 0$ để $P = \\frac{3\\sqrt{x}+4}{\\sqrt{x}+2} = \\sqrt{x}$. Phương trình quy về ẩn $t = \\sqrt{x}$ là gì?",
    quiz_formula_hint: "Khử mẫu: $t^2 - t - 4 = 0$ (chỉ nhận $t = \\sqrt{x} \\ge 0$ rồi bình phương)",
    is_vip: false,
    sort_order: 5,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-6",
    code: "Dạng II.6",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.3) Giải bất phương trình P > k, P ≤ k",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2021", "2023", "2025"],
    keywords: ["bất phương trình", "P > k", "P < 1/2", "chuyển vế quy đồng", "0 ≤ x", "II.6"],
    recognition_signs:
      "Tìm $x$ (hoặc tìm số nguyên dương $x$ lớn nhất/nhỏ nhất) để $P > 1$, $P < \\frac{1}{2}$, $P \\le -\\frac{1}{2}$ (đã ra trực tiếp trong Đề chính thức Hà Nội 08/06/2025!).",
    method_steps: [
      "TUYỆT ĐỐI KHÔNG nhân chéo khử mẫu! Chuyển vế quy đồng đưa về 1 phân thức duy nhất $\\frac{A(\\sqrt{x})}{B(\\sqrt{x})} > 0$ (hoặc $< 0, \\le 0$).",
      "Đánh giá dấu mẫu/tử dựa trên $\\sqrt{x} \\ge 0$ (nếu cả tử và mẫu chưa cố định dấu thì xét 2 trường hợp cùng dấu / trái dấu).",
      "Giải tìm $x$ (lưu ý $\\sqrt{x} < a \\Leftrightarrow 0 \\le x < a^2$) rồi giao với ĐKXĐ.",
    ],
    traps: [
      "Nhân chéo khử mẫu khi mẫu có thể âm — mất toàn bộ điểm!",
      "Từ $\\sqrt{x} < 3$ chỉ viết $x < 9$ mà QUÊN chặn $0 \\le x < 9$ bị trừ ngay 0,25đ!",
    ],
    example: {
      prompt:
        "[Đề chính thức Hà Nội 08/06/2025] Với $A = \\frac{\\sqrt{x}+2}{\\sqrt{x}-2}$ và $B = \\frac{\\sqrt{x}+2}{\\sqrt{x}}$ ($x > 0, x \\ne 4$). Tìm số nguyên dương $x$ lớn nhất để $\\frac{A}{B} < \\frac{1}{2}$.",
      steps: [
        {
          label: "Bước 1: Tính P = A : B, chuyển vế & quy đồng",
          points: "+0,25đ",
          content:
            "Ta có $P = \\frac{A}{B} = \\frac{\\sqrt{x}}{\\sqrt{x} - 2}$. BPT $P < \\frac{1}{2} \\Leftrightarrow \\frac{\\sqrt{x}}{\\sqrt{x} - 2} - \\frac{1}{2} < 0 \\Leftrightarrow \\frac{2\\sqrt{x} - (\\sqrt{x} - 2)}{2(\\sqrt{x} - 2)} < 0 \\Leftrightarrow \\frac{\\sqrt{x} + 2}{2(\\sqrt{x} - 2)} < 0$.",
        },
        {
          label: "Bước 2: Xét dấu tử/mẫu & Chốt số nguyên dương lớn nhất",
          points: "+0,25đ",
          content:
            "Vì $x > 0 \\Rightarrow \\sqrt{x} + 2 > 0$, nên phân thức $< 0 \\Leftrightarrow \\sqrt{x} - 2 < 0 \\Leftrightarrow \\sqrt{x} < 2 \\Leftrightarrow 0 < x < 4$ (kết hợp ĐKXĐ $x > 0, x \\ne 4$). Vì $x$ nguyên dương lớn nhất nên $x = 3$.",
        },
      ],
      conclusion: "Vậy số nguyên dương $x$ lớn nhất cần tìm là $x = 3$.",
    },
    practice_exercises: [
      {
        id: "b2-d6-ex1",
        prompt:
          "Cho $P = \\frac{\\sqrt{x} + 2}{\\sqrt{x} + 3}$ ($x \\ge 0, x \\ne 9$). Tìm $x$ để $P < \\frac{3}{4}$.",
        hint: "Chuyển vế được $\\frac{\\sqrt{x} - 1}{4(\\sqrt{x} + 3)} < 0$.",
        answer: "$0 \\le x < 1$.",
      },
    ],
    quiz_prompt:
      "Giải bất phương trình $\\frac{\\sqrt{x}}{\\sqrt{x}-2} < \\frac{1}{2}$ với $x > 0, x \\ne 4$.",
    quiz_formula_hint: "Chuyển vế quy đồng $\\frac{\\sqrt{x}+2}{2(\\sqrt{x}-2)} < 0 \\Rightarrow \\sqrt{x} < 2 \\Rightarrow 0 < x < 4$",
    is_vip: false,
    sort_order: 6,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-7",
    code: "Dạng II.7",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.4) So sánh P với hằng số k",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2022"],
    keywords: ["so sánh P với hằng số", "xét hiệu P - k", "II.7"],
    recognition_signs:
      "Đề bài yêu cầu 'Hãy so sánh $P$ với $1$' hoặc 'So sánh $P$ với $\\frac{2}{3}$' trên miền ĐKXĐ.",
    method_steps: [
      "Lập hiệu $H = P - k$, quy đồng thu gọn thành MỘT phân thức duy nhất.",
      "Dựa vào ĐKXĐ ($\\sqrt{x} \\ge 0$) xét dấu tử và mẫu của $H$ để chứng minh $H > 0$ (hoặc $H < 0, H \\ge 0, H \\le 0$).",
      "Kết luận $P > k$ hay $P < k$ với mọi $x$ thuộc ĐKXĐ.",
    ],
    traps: [
      "Không bao giờ được kết luận bừa bằng cách thay thử 1 giá trị $x$ cụ thể!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{\\sqrt{x} + 1}{\\sqrt{x} + 3}$ ($x \\ge 0$). Hãy so sánh $P$ với $1$.",
      steps: [
        {
          label: "Bước 1: Xét hiệu H = P - 1",
          points: "+0,25đ",
          content: "$P - 1 = \\frac{\\sqrt{x} + 1 - (\\sqrt{x} + 3)}{\\sqrt{x} + 3} = \\frac{-2}{\\sqrt{x} + 3}$.",
        },
        {
          label: "Bước 2: Đánh giá dấu & Kết luận",
          points: "+0,25đ",
          content:
            "Vì $x \\ge 0 \\Rightarrow \\sqrt{x} + 3 > 0$, mà tử $-2 < 0$ nên $P - 1 < 0 \\Rightarrow P < 1$ với mọi $x \\ge 0$.",
        },
      ],
      conclusion: "Vậy $P < 1$ với mọi $x \\ge 0$.",
    },
    practice_exercises: [
      {
        id: "b2-d7-ex1",
        prompt:
          "Cho $P = \\frac{2\\sqrt{x} + 5}{\\sqrt{x} + 2}$ ($x \\ge 0$). So sánh $P$ với $2$.",
        hint: "$P - 2 = \\frac{1}{\\sqrt{x} + 2} > 0$.",
        answer: "$P > 2$ với mọi $x \\ge 0$.",
      },
    ],
    quiz_prompt:
      "Cho $P = \\frac{\\sqrt{x}+1}{\\sqrt{x}+4}$ ($x \\ge 0$). Muốn so sánh $P$ với $1$, ta thực hiện bước nào?",
    quiz_formula_hint: "Lập hiệu $P - 1 = \\frac{-3}{\\sqrt{x}+4} < 0 \\Rightarrow P < 1$",
    is_vip: false,
    sort_order: 7,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-8",
    code: "Dạng II.8",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.5) So sánh P với P², √P & trị tuyệt đối |P|",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2020", "2022", "2024"],
    keywords: ["so sánh P với P²", "√P", "|P|", "giá trị tuyệt đối", "II.8"],
    recognition_signs:
      "So sánh $P$ với $P^2$, so sánh $P$ với $\\sqrt{P}$; hoặc tìm $x$ để $|P| = P$, $|P| = -P$, $|P| > P$.",
    method_steps: [
      "So sánh với $P^2$: xét hiệu $P - P^2 = P(1 - P)$ (nếu $0 < P < 1 \\Rightarrow P > P^2$).",
      "So sánh với $\\sqrt{P}$: trước hết PHẢI chứng minh $P \\ge 0$ để căn xác định, rồi xét $P - \\sqrt{P} = \\sqrt{P}(\\sqrt{P} - 1)$ (nếu $0 < P < 1 \\Rightarrow P < \\sqrt{P}$).",
      "Với trị tuyệt đối: $|P| = P \\Leftrightarrow P \\ge 0$; $|P| = -P \\Leftrightarrow P \\le 0$; $|P| > P \\Leftrightarrow P < 0$.",
    ],
    traps: [
      "Khi so sánh $P$ với $\\sqrt{P}$ quên chỉ ra $P \\ge 0$ để $\\sqrt{P}$ xác định!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{\\sqrt{x}}{\\sqrt{x} + 3}$ ($x > 0$). So sánh $P$ với $\\sqrt{P}$ và với $P^2$.",
      steps: [
        {
          label: "Bước 1: Chứng minh 0 < P < 1",
          points: "+0,25đ",
          content:
            "Với $x > 0$: $\\sqrt{x} > 0, \\sqrt{x} + 3 > 0 \\Rightarrow P > 0$ (nên $\\sqrt{P}$ xác định). Lại có $P - 1 = \\frac{-3}{\\sqrt{x} + 3} < 0 \\Rightarrow P < 1$.",
        },
        {
          label: "Bước 2: Kết luận so sánh",
          points: "+0,25đ",
          content:
            "Vì $0 < P < 1$ nên $P(1 - P) > 0 \\Rightarrow P > P^2$; và $\\sqrt{P}(\\sqrt{P} - 1) < 0 \\Rightarrow P < \\sqrt{P}$.",
        },
      ],
      conclusion: "Vậy $P^2 < P < \\sqrt{P}$ với mọi $x > 0$.",
    },
    practice_exercises: [
      {
        id: "b2-d8-ex1",
        prompt:
          "Cho $P = \\frac{\\sqrt{x} - 3}{\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm $x$ để $|P| > P$.",
        hint: "$|P| > P \\Leftrightarrow P < 0 \\Leftrightarrow \\sqrt{x} < 3$.",
        answer: "$0 \\le x < 9$.",
      },
    ],
    quiz_prompt:
      "Cho $P = \\frac{\\sqrt{x}-2}{\\sqrt{x}+5}$ ($x \\ge 0$). Điều kiện để $|P| = -P$ là gì?",
    quiz_formula_hint: "$|P| = -P \\Leftrightarrow P \\le 0 \\Leftrightarrow 0 \\le x \\le 4$",
    is_vip: false,
    sort_order: 8,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-9",
    code: "Dạng II.9",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.6) Tìm x NGUYÊN để P NGUYÊN (Phương pháp Ước số)",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2019", "2022", "2024"],
    keywords: ["x nguyên", "P nguyên", "ước số", "tách phần nguyên", "II.9"],
    recognition_signs:
      "Đề bài ghi rõ 'Tìm $x \\in \\mathbb{Z}$ (hoặc các giá trị nguyên của $x$) để $P$ nhận giá trị nguyên'.",
    method_steps: [
      "Tách phần nguyên (chia tử cho mẫu theo $\\sqrt{x}$): $P = k + \\frac{m}{a\\sqrt{x} + b}$.",
      "Lập luận chặt: Với $x \\in \\mathbb{Z}$, để $P \\in \\mathbb{Z}$ thì $a\\sqrt{x} + b \\in \\text{Ư}(m)$.",
      "Lọc theo chặn dưới $a\\sqrt{x} + b \\ge b$ để giảm số trường hợp, giải tìm $x$ và ĐỐI CHIẾU ĐKXĐ.",
    ],
    traps: [
      "Quên đối chiếu nghiệm tìm được với ĐKXĐ (đặc biệt hay dính $x \\ne 0, x \\ne 1, x \\ne 4$!).",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{2\\sqrt{x} + 1}{\\sqrt{x} - 2}$ ($x \\ge 0, x \\ne 4$). Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$.",
      steps: [
        {
          label: "Bước 1: Tách phần nguyên",
          points: "+0,25đ",
          content: "$P = \\frac{2(\\sqrt{x} - 2) + 5}{\\sqrt{x} - 2} = 2 + \\frac{5}{\\sqrt{x} - 2}$.",
        },
        {
          label: "Bước 2: Xét ước số, lọc điều kiện & Kết luận",
          points: "+0,25đ",
          content:
            "Với $x \\in \\mathbb{Z}$, để $P \\in \\mathbb{Z} \\Rightarrow \\sqrt{x} - 2 \\in \\text{Ư}(5) = \\{-5; -1; 1; 5\\}$. Do $\\sqrt{x} - 2 \\ge -2$ nên nhận $\\sqrt{x} - 2 \\in \\{-1; 1; 5\\} \\Rightarrow \\sqrt{x} \\in \\{1; 3; 7\\} \\Rightarrow x \\in \\{1; 9; 49\\}$ (đều TM ĐKXĐ).",
        },
      ],
      conclusion: "Vậy $x \\in \\{1; 9; 49\\}$.",
    },
    practice_exercises: [
      {
        id: "b2-d9-ex1",
        prompt:
          "Cho $P = \\frac{3\\sqrt{x} + 2}{\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$.",
        hint: "$P = 3 - \\frac{1}{\\sqrt{x} + 1}$ với $\\sqrt{x} + 1 \\ge 1$.",
        answer: "$x = 0$.",
      },
    ],
    quiz_prompt:
      "Tìm các số nguyên $x$ ($x \\ge 0, x \\ne 9$) để $P = \\frac{3\\sqrt{x}-1}{\\sqrt{x}-3}$ nhận giá trị nguyên.",
    quiz_formula_hint: "Tách $P = 3 + \\frac{8}{\\sqrt{x}-3} \\Rightarrow \\sqrt{x}-3 \\in \\text{Ư}(8)$ với $\\sqrt{x}-3 \\ge -3$",
    is_vip: false,
    sort_order: 9,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-10",
    code: "Dạng II.10",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.7) Tìm TẤT CẢ x THỰC để P nguyên (Kẹp miền giá trị)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2021", "2023", "2025"],
    keywords: ["x thực", "tìm tất cả x để P nguyên", "kẹp miền", "chặn khoảng", "II.10"],
    recognition_signs:
      "Đề bài KHÔNG có chữ '$x$ nguyên', chỉ hỏi 'Tìm tất cả giá trị của $x$ để $P$ nhận giá trị nguyên'.",
    method_steps: [
      "Chặn khoảng giá trị của $P$ theo $\\sqrt{x} \\ge 0$ (hoặc AM-GM): tìm được $\\alpha < P \\le \\beta$.",
      "Liệt kê TẤT CẢ các số nguyên $P$ nằm trong khoảng $(\\alpha; \\beta]$.",
      "Với mỗi giá trị nguyên của $P$, giải phương trình tìm $x$ (chấp nhận cả $x$ là phân số như $\\frac{1}{4}, \\frac{9}{4}$!) rồi đối chiếu ĐKXĐ.",
    ],
    traps: [
      "Dùng phương pháp ước số ở dạng này sẽ mất sạch nghiệm phân số (ví dụ $x = \\frac{1}{4}$) và mất trọn điểm lập luận!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{6}{\\sqrt{x} + 2}$ ($x \\ge 0, x \\ne 4$). Tìm tất cả các giá trị của $x$ để $P$ nhận giá trị nguyên.",
      steps: [
        {
          label: "Bước 1: Chặn miền giá trị của P",
          points: "+0,25đ",
          content:
            "Với $x \\ge 0 \\Rightarrow \\sqrt{x} + 2 \\ge 2 > 0 \\Rightarrow 0 < \\frac{6}{\\sqrt{x} + 2} \\le \\frac{6}{2} = 3$, tức là $0 < P \\le 3$.",
        },
        {
          label: "Bước 2: Liệt kê P nguyên & Giải tìm x",
          points: "+0,25đ",
          content:
            "Vì $P \\in \\mathbb{Z}$ và $0 < P \\le 3 \\Rightarrow P \\in \\{1; 2; 3\\}$.\n• $P = 1 \\Rightarrow x = 16$ (TM); • $P = 2 \\Rightarrow x = 1$ (TM); • $P = 3 \\Rightarrow x = 0$ (TM).",
        },
      ],
      conclusion: "Vậy $x \\in \\{0; 1; 16\\}$.",
    },
    practice_exercises: [
      {
        id: "b2-d10-ex1",
        prompt:
          "Cho $P = \\frac{5}{2\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm tất cả $x$ để $P \\in \\mathbb{Z}$.",
        hint: "Chặn $0 < P \\le 5 \\Rightarrow P \\in \\{1; 2; 3; 4; 5\\}$. Chú ý có các nghiệm phân số như $P = 2 \\Rightarrow x = \\frac{9}{16}$!",
        answer: "$x \\in \\left\\{0; \\frac{1}{64}; \\frac{1}{9}; \\frac{9}{16}; 4\\right\\}$.",
      },
    ],
    quiz_prompt:
      "Tìm TẤT CẢ giá trị của $x$ ($x \\ge 0$) để $P = \\frac{5}{2\\sqrt{x}+1}$ nhận giá trị nguyên.",
    quiz_formula_hint: "Chặn miền $0 < P \\le 5$ (CẤM dùng ước số!) $\\rightarrow$ giải $P \\in \\{1;2;3;4;5\\}$",
    is_vip: false,
    sort_order: 10,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-11",
    code: "Dạng II.11",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.8) Tìm GTLN / GTNN bằng đánh giá mẫu thức",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2021", "2024"],
    keywords: ["GTLN", "GTNN", "đánh giá mẫu", "nghịch đảo đổi chiều", "x = 0", "II.11"],
    recognition_signs:
      "Biểu thức $P$ có dạng $k \\pm \\frac{m}{a\\sqrt{x} + b}$ với $a, b > 0$ (tử hằng số, mẫu bậc nhất tăng theo $\\sqrt{x}$).",
    method_steps: [
      "Xuất phát từ $\\sqrt{x} \\ge 0 \\Rightarrow a\\sqrt{x} + b \\ge b > 0$.",
      "Nghịch đảo hai vế dương và ĐỔI CHIỀU bất đẳng thức: $\\frac{1}{a\\sqrt{x} + b} \\le \\frac{1}{b}$.",
      "Nhân $m$ (chú ý nếu $m < 0$ phải đổi chiều lần nữa!), cộng $k$ và chỉ rõ dấu '=' xảy ra tại $x = 0$ (kiểm tra $x = 0$ có thuộc ĐKXĐ không!).",
    ],
    traps: [
      "Quên chỉ ra dấu '=' xảy ra khi nào, hoặc $x = 0$ bị loại theo ĐKXĐ ($x > 0$) mà vẫn kết luận đạt cực trị tại $x = 0$!",
    ],
    example: {
      prompt:
        "Cho $P = 2 - \\frac{5}{\\sqrt{x} + 3}$ ($x \\ge 0$). Tìm giá trị nhỏ nhất của $P$.",
      steps: [
        {
          label: "Bước 1: Đánh giá từ √x ≥ 0",
          points: "+0,25đ",
          content:
            "Với $x \\ge 0 \\Rightarrow \\sqrt{x} + 3 \\ge 3 \\Rightarrow \\frac{5}{\\sqrt{x} + 3} \\le \\frac{5}{3} \\Rightarrow -\\frac{5}{\\sqrt{x} + 3} \\ge -\\frac{5}{3}$.",
        },
        {
          label: "Bước 2: Cộng 2 & Chỉ ra dấu bằng",
          points: "+0,25đ",
          content:
            "$P = 2 - \\frac{5}{\\sqrt{x} + 3} \\ge 2 - \\frac{5}{3} = \\frac{1}{3}$. Dấu '=' xảy ra khi $\\sqrt{x} = 0 \\Leftrightarrow x = 0$ (TM ĐKXĐ).",
        },
      ],
      conclusion: "Vậy $\\min P = \\frac{1}{3}$ khi $x = 0$.",
    },
    practice_exercises: [
      {
        id: "b2-d11-ex1",
        prompt:
          "Cho $P = \\frac{4}{\\sqrt{x} + 2}$ ($x \\ge 0$). Tìm GTLN của $P$.",
        hint: "$\\sqrt{x} + 2 \\ge 2 \\Rightarrow P \\le 2$.",
        answer: "$\\max P = 2$ khi $x = 0$.",
      },
    ],
    quiz_prompt:
      "Cho $P = 3 - \\frac{4}{\\sqrt{x}+2}$ ($x \\ge 0$). Tìm GTNN của $P$.",
    quiz_formula_hint: "$\\sqrt{x}+2 \\ge 2 \\Rightarrow \\frac{4}{\\sqrt{x}+2} \\le 2 \\Rightarrow P \\ge 1$ tại $x = 0$",
    is_vip: false,
    sort_order: 11,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-12",
    code: "Dạng II.12",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.9) Tìm GTLN / GTNN bằng BĐT AM-GM (Cauchy)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2020", "2023", "2025"],
    keywords: ["AM-GM", "Cauchy", "chia tử cho mẫu", "cặp nghịch đảo", "II.12"],
    recognition_signs:
      "Bậc tử lớn hơn bậc mẫu ($P = \\frac{x + a\\sqrt{x} + b}{\\sqrt{x} + d}$), sau khi chia đa thức thu được dạng $a\\sqrt{x} + \\frac{b}{\\sqrt{x}} + c$ hoặc $(\\sqrt{x} + d) + \\frac{m}{\\sqrt{x} + d} + c$.",
    method_steps: [
      "Tách tử theo mẫu để đưa $P$ về dạng $U + \\frac{m}{U} + c$ với $U > 0, m > 0$.",
      "Chứng minh 2 số hạng đều dương, rồi áp dụng AM-GM: $U + \\frac{m}{U} \\ge 2\\sqrt{m}$.",
      "Giải dấu '=' ($U^2 = m$) tìm $x$ và đối chiếu với ĐKXĐ.",
    ],
    traps: [
      "Quên chứng minh 2 số dương trước khi dùng AM-GM, hoặc quên kiểm tra điểm rơi có thỏa ĐKXĐ hay không!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{x + 5}{\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm giá trị nhỏ nhất của $P$.",
      steps: [
        {
          label: "Bước 1: Chia tử cho mẫu tạo cặp nghịch đảo",
          points: "+0,25đ",
          content:
            "$P = \\frac{(x - 1) + 6}{\\sqrt{x} + 1} = \\sqrt{x} - 1 + \\frac{6}{\\sqrt{x} + 1} = (\\sqrt{x} + 1) + \\frac{6}{\\sqrt{x} + 1} - 2$.",
        },
        {
          label: "Bước 2: Áp dụng AM-GM & Tìm dấu bằng",
          points: "+0,25đ",
          content:
            "Vì $\\sqrt{x} + 1 > 0$, theo AM-GM: $P \\ge 2\\sqrt{6} - 2$. Dấu '=' khi $\\sqrt{x} + 1 = \\sqrt{6} \\Leftrightarrow x = 7 - 2\\sqrt{6}$ (TM $x \\ge 0$).",
        },
      ],
      conclusion: "Vậy $\\min P = 2\\sqrt{6} - 2$ khi $x = 7 - 2\\sqrt{6}$.",
    },
    practice_exercises: [
      {
        id: "b2-d12-ex1",
        prompt:
          "Cho $P = \\frac{x + 16}{\\sqrt{x} + 3}$ ($x \\ge 0$). Tìm GTNN của $P$.",
        hint: "Tách $P = (\\sqrt{x}+3) + \\frac{25}{\\sqrt{x}+3} - 6$.",
        answer: "$\\min P = 4$ khi $x = 4$.",
      },
    ],
    quiz_prompt:
      "Cho $P = \\frac{x + 7}{\\sqrt{x} + 2}$ ($x \\ge 0$). Cần tách $P$ như thế nào để dùng AM-GM?",
    quiz_formula_hint: "$P = (\\sqrt{x}+2) + \\frac{11}{\\sqrt{x}+2} - 4 \\ge 2\\sqrt{11} - 4$",
    is_vip: false,
    sort_order: 12,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-13",
    code: "Dạng II.13",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.10) Tìm GTLN / GTNN bằng Bình phương & Chia √x",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2021", "2024"],
    keywords: ["bình phương", "chia cho √x", "xét riêng x = 0", "phân thức bậc hai", "II.13"],
    recognition_signs:
      "$P$ là tam thức bậc hai ẩn $\\sqrt{x}$ (như $x - 4\\sqrt{x} + 7$) HOẶC phân thức dạng $\\frac{\\sqrt{x}}{x + a\\sqrt{x} + b}$ ($b > 0$).",
    method_steps: [
      "Nếu là đa thức bậc 2 theo $\\sqrt{x}$: Nhóm hằng đẳng thức $(\\sqrt{x} - a)^2 + m \\ge m$.",
      "Nếu là phân thức $\\frac{\\sqrt{x}}{x + a\\sqrt{x} + b}$: BẮT BUỘC xét riêng $x = 0 \\Rightarrow P = 0$. Với $x > 0$, chia cả tử và mẫu cho $\\sqrt{x}$ được $\\frac{1}{\\sqrt{x} + \\frac{b}{\\sqrt{x}} + a}$ rồi dùng AM-GM đánh giá mẫu nhỏ nhất $\\Rightarrow P$ lớn nhất!",
    ],
    traps: [
      "Quên xét trường hợp $x = 0$ trước khi chia cả tử và mẫu cho $\\sqrt{x}$ (chia cho $0$ bị trừ điểm ngay!).",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{\\sqrt{x}}{x + \\sqrt{x} + 4}$ ($x \\ge 0$). Tìm giá trị lớn nhất của $P$.",
      steps: [
        {
          label: "Bước 1: Xét riêng x = 0 và chia tử mẫu cho √x với x > 0",
          points: "+0,25đ",
          content:
            "• Với $x = 0 \\Rightarrow P = 0$.\n• Với $x > 0$: chia cả tử và mẫu cho $\\sqrt{x} > 0$, ta được $P = \\frac{1}{\\sqrt{x} + \\frac{4}{\\sqrt{x}} + 1}$.",
        },
        {
          label: "Bước 2: Áp dụng AM-GM cho mẫu & Kết luận Max",
          points: "+0,25đ",
          content:
            "Theo AM-GM: $\\sqrt{x} + \\frac{4}{\\sqrt{x}} \\ge 2\\sqrt{4} = 4 \\Rightarrow \\text{mẫu} \\ge 5 \\Rightarrow P \\le \\frac{1}{5}$ (lớn hơn $0$). Dấu '=' khi $\\sqrt{x} = \\frac{4}{\\sqrt{x}} \\Leftrightarrow x = 4$ (TM).",
        },
      ],
      conclusion: "Vậy $\\max P = \\frac{1}{5}$ khi $x = 4$.",
    },
    practice_exercises: [
      {
        id: "b2-d13-ex1",
        prompt:
          "Cho $P = \\frac{\\sqrt{x}}{x + 2\\sqrt{x} + 9}$ ($x \\ge 0$). Tìm GTLN của $P$.",
        hint: "Xét $x = 0 \\Rightarrow P = 0$; với $x > 0$ chia cho $\\sqrt{x}$ dùng $\\sqrt{x} + \\frac{9}{\\sqrt{x}} \\ge 6$.",
        answer: "$\\max P = \\frac{1}{8}$ khi $x = 9$.",
      },
    ],
    quiz_prompt:
      "Tìm GTLN của $P = \\frac{\\sqrt{x}}{x + \\sqrt{x} + 9}$ ($x \\ge 0$). Bước tối quan trọng trước khi chia tử mẫu cho $\\sqrt{x}$ là gì?",
    quiz_formula_hint: "Xét riêng $x = 0 \\Rightarrow P = 0$; với $x > 0$ chia cho $\\sqrt{x}$ rồi dùng AM-GM cho mẫu",
    is_vip: false,
    sort_order: 13,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-14",
    code: "Dạng II.14",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.11) Tìm tham số m để phương trình P = m có nghiệm",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2022", "2024"],
    keywords: ["tham số m", "P = m có nghiệm", "cô lập √x", "loại trừ ĐKXĐ", "II.14"],
    recognition_signs:
      "Tìm tham số $m$ để phương trình $P = m$ có nghiệm $x$ thỏa mãn ĐKXĐ.",
    method_steps: [
      "Biến đổi cô lập $\\sqrt{x} = f(m)$ (nhớ xét riêng trường hợp hệ số của $\\sqrt{x}$ bằng $0$ và khác $0$).",
      "Đặt đủ 2 điều kiện: (1) $f(m) \\ge 0$ (hoặc $> 0$ nếu $x > 0$) và (2) $f(m) \\ne$ các giá trị loại trừ của ĐKXĐ (ví dụ $x \\ne 4 \\Rightarrow f(m) \\ne 2$).",
      "Giải hệ điều kiện để tìm $m$.",
    ],
    traps: [
      "Quên điều kiện loại trừ của ĐKXĐ (ví dụ $x \\ne 4 \\Rightarrow f(m) \\ne 2$) dẫn đến thừa 1 giá trị $m$!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{2\\sqrt{x} - 1}{\\sqrt{x} + 1}$ ($x \\ge 0, x \\ne 4$). Tìm $m$ để phương trình $P = m$ có nghiệm $x$ thỏa mãn ĐKXĐ.",
      steps: [
        {
          label: "Bước 1: Cô lập √x theo m",
          points: "+0,25đ",
          content:
            "Ta có $(2 - m)\\sqrt{x} = m + 1$. Với $m = 2$: $0\\sqrt{x} = 3$ (vô nghiệm). Với $m \\ne 2$: $\\sqrt{x} = \\frac{m + 1}{2 - m}$.",
        },
        {
          label: "Bước 2: Đặt điều kiện ≥ 0 và ≠ 2",
          points: "+0,25đ",
          content:
            "Để có nghiệm $x \\ge 0, x \\ne 4 \\Leftrightarrow \\frac{m + 1}{2 - m} \\ge 0$ và $\\frac{m + 1}{2 - m} \\ne 2 \\Leftrightarrow -1 \\le m < 2$ và $m \\ne 1$.",
        },
      ],
      conclusion: "Vậy $-1 \\le m < 2$ và $m \\ne 1$.",
    },
    practice_exercises: [
      {
        id: "b2-d14-ex1",
        prompt:
          "Cho $P = \\frac{\\sqrt{x} + 3}{\\sqrt{x} + 1}$ ($x \\ge 0, x \\ne 1$). Tìm $m$ để $P = m$ có nghiệm.",
        hint: "$P = 1 + \\frac{2}{\\sqrt{x}+1} \\in (1; 3]$ và $x \\ne 1 \\Rightarrow P \\ne 2$.",
        answer: "$1 < m \\le 3$ và $m \\ne 2$.",
      },
    ],
    quiz_prompt:
      "Tìm $m$ để $P = \\frac{3\\sqrt{x}+1}{\\sqrt{x}+2} = m$ có nghiệm thỏa mãn $x \\ge 0, x \\ne 9$.",
    quiz_formula_hint: "Cô lập $\\sqrt{x} = f(m)$, đặt $f(m) \\ge 0$ và $f(m) \\ne 3$",
    is_vip: false,
    sort_order: 14,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-15",
    code: "Dạng II.15",
    group_name: "Ý 3: 12 Dạng bài toán phụ của P = A·B hoặc A:B (0,50 điểm)",
    title: "(Ý 3.12) Tìm m để P > m (hoặc P < m) đúng với mọi x thuộc ĐKXĐ",
    sub_score: "0,50 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2023", "2025"],
    keywords: ["với mọi x", "nghiệm đúng", "cô lập m", "điểm biên", "II.15"],
    recognition_signs:
      "Hỏi 'Tìm $m$ để $P < m$ (hoặc $P \\ge m$) nghiệm đúng với mọi $x$ thuộc ĐKXĐ'.",
    method_steps: [
      "Cô lập $m$ về một vế.",
      "Áp dụng quy tắc cực trị:\n• $P \\ge m \\ \\forall x \\Leftrightarrow m \\le \\min P$.\n• $P \\le m \\ \\forall x \\Leftrightarrow m \\ge \\max P$.\n• Lưu ý đặc biệt: nếu $P < \\alpha$ với mọi $x$ (không bao giờ đạt dấu '=') thì $P < m \\ \\forall x \\Leftrightarrow m \\ge \\alpha$!",
    ],
    traps: [
      "Nhầm lẫn dấu $\\ge$ và $>$ tại điểm biên khi $P$ bị chặn nghiêm ngặt nhưng không đạt dấu bằng!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{2\\sqrt{x}}{\\sqrt{x} + 3}$ ($x \\ge 0$). Tìm $m$ để $P < m$ nghiệm đúng với mọi $x \\ge 0$.",
      steps: [
        {
          label: "Bước 1: Tìm cận trên đúng của P",
          points: "+0,25đ",
          content:
            "Ta có $P = 2 - \\frac{6}{\\sqrt{x} + 3}$. Vì $\\frac{6}{\\sqrt{x} + 3} > 0$ với mọi $x \\ge 0$ nên $P < 2$ với mọi $x \\ge 0$ (và khi $x$ càng lớn thì $P$ tiến càng sát $2$).",
        },
        {
          label: "Bước 2: Kết luận dấu ≥ tại biên",
          points: "+0,25đ",
          content:
            "Do $P < 2$ luôn đúng (không đạt bằng $2$) nên để $P < m$ với mọi $x \\ge 0$, điều kiện cần và đủ là $m \\ge 2$.",
        },
      ],
      conclusion: "Vậy $m \\ge 2$.",
    },
    practice_exercises: [
      {
        id: "b2-d15-ex1",
        prompt:
          "Cho $P = \\frac{x + 4}{\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm $m$ để $P > m$ với mọi $x \\ge 0$.",
        hint: "Tìm $\\min P = 2\\sqrt{5} - 2$ (đạt được) $\\Rightarrow m < 2\\sqrt{5} - 2$.",
        answer: "$m < 2\\sqrt{5} - 2$.",
      },
    ],
    quiz_prompt:
      "Cho $P = \\frac{4\\sqrt{x}}{\\sqrt{x}+2}$ ($x \\ge 0$). Tìm $m$ để $P < m$ với mọi $x \\ge 0$.",
    quiz_formula_hint: "Vì $P = 4 - \\frac{8}{\\sqrt{x}+2} < 4$ (không đạt bằng $4$) nên $m \\ge 4$",
    is_vip: true,
    sort_order: 15,
  },
];
