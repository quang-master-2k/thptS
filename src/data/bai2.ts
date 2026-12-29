import type { ProblemType, Topic } from "@/types/math";

export const topicBai2: Topic = {
  slug: "bai-2",
  code: "Bài II",
  title: "Biểu thức chứa căn & Bài toán phụ",
  subtitle: "Tính giá trị, rút gọn biểu thức chứa căn bậc hai và 7 dạng bài toán phụ kinh điển Hà Nội",
  score_weight: 1.5,
  exam_structure:
    "Bài II (1,50 điểm — trước đây là Bài I trong đề cũ) là phần gỡ điểm chắc chắn nhất đề Hà Nội: Ý 1 (0,50đ) tính giá trị biểu thức A tại x = x₀; Ý 2 (0,50đ) rút gọn biểu thức B; Ý 3 (0,50đ) bài toán phụ với biểu thức P = A·B hoặc P = A:B.",
  sort_order: 2,
  is_published: true,
  theory_sections: [
    {
      id: "bai2-hang-dang-thuc",
      title: "1. Các hằng đẳng thức căn bậc hai cốt lõi (Ý 1 & Ý 2 – 1,0 điểm)",
      summary: "Gần như 100% bài rút gọn đề Hà Nội xoay quanh việc phân tích mẫu số thành nhân tử với biến ẩn $t = \\sqrt{x}$.",
      bullets: [
        "Điều kiện xác định thường gặp: $x \\ge 0$ và mẫu thức khác $0$ (ví dụ $x \\ne 1, x \\ne 4, x \\ne 9$).",
        "Đổi dấu khéo léo khi gặp $(\\sqrt{x} - a)$ và $(a - \\sqrt{x})$: đổi dấu trước phân thức để cùng mẫu.",
        "Luôn kiểm tra lại kết quả rút gọn bằng cách thay thử 1 giá trị đẹp (như $x = 4$ hoặc $x = 16$) vào cả đề gốc và kết quả rút gọn!",
      ],
      formulas: [
        {
          label: "Hiệu hai bình phương căn",
          latex: "x - a^2 = (\\sqrt{x} - a)(\\sqrt{x} + a) \\quad (x \\ge 0, a > 0)",
        },
        {
          label: "Tổng / Hiệu hai lập phương căn",
          latex: "x\\sqrt{x} \\pm a^3 = (\\sqrt{x} \\pm a)(x \\mp a\\sqrt{x} + a^2)",
        },
        {
          label: "Tam thức bậc hai theo căn",
          latex: "x - (a+b)\\sqrt{x} + ab = (\\sqrt{x} - a)(\\sqrt{x} - b)",
        },
      ],
    },
    {
      id: "bai2-bai-toan-phu",
      title: "2. Bản đồ tư duy 7 dạng bài toán phụ (Ý 3 – 0,50 điểm)",
      summary: "Nguyên tắc bất di bất dịch của Ý 3: LUÔN kết hợp điều kiện xác định của đề bài (và điều kiện phát sinh của biểu thức P) trước khi kết luận!",
      bullets: [
        "Giải bất phương trình chứa căn: TUYỆT ĐỐI KHÔNG nhân chéo khử mẫu khi chưa chứng minh mẫu dương (hoặc âm). Phải chuyển vế quy đồng rồi xét dấu!",
        "Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$: Tách phần nguyên $P = k + \\frac{c}{\\text{mẫu}}$, rồi cho mẫu thuộc tập ước của $c$.",
        "Tìm $x$ thực ($x \\in \\mathbb{R}$) để $P \\in \\mathbb{Z}$: KHÔNG được dùng ước số! Phải chặn miền giá trị $m < P \\le M$, liệt kê các giá trị nguyên của $P$ rồi giải ngược tìm $x$.",
        "Tìm GTLN / GTNN: Thường tách dạng $a\\sqrt{x} + \\frac{b}{\\sqrt{x}} + c$ để dùng AM-GM (Cauchy), hoặc đánh giá tử/mẫu dương.",
      ],
      formulas: [
        {
          label: "Bất đẳng thức AM-GM (Cauchy) 2 số dương",
          latex: "A + B \\ge 2\\sqrt{AB} \\quad (A, B > 0); \\quad \\text{dấu '=' khi } A = B",
        },
        {
          label: "Bất phương trình so sánh căn",
          latex: "P > \\sqrt{P} \\Leftrightarrow P > 1; \\quad P < \\sqrt{P} \\Leftrightarrow 0 < P < 1",
        },
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "Phân tích mẫu căn thức",
      formula: "x - a^2 = (\\sqrt{x}-a)(\\sqrt{x}+a)",
      note: "Thử lại bằng $x=4$ hoặc $x=16$",
    },
    {
      title: "Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$",
      formula: "P = k + \\frac{c}{M(\\sqrt{x})} \\Rightarrow M(\\sqrt{x}) \\in \\text{Ư}(c)",
      note: "Kiểm tra cả $x$ nguyên và ĐKXĐ",
    },
    {
      title: "Tìm $x \\in \\mathbb{R}$ để $P \\in \\mathbb{Z}$",
      formula: "m < P \\le M \\Rightarrow P \\in \\mathbb{Z} \\cap (m; M]",
      note: "Cấm dùng ước số khi đề không cho $x \\in \\mathbb{Z}$!",
    },
    {
      title: "So sánh với $\\sqrt{P}$ và $|P|$",
      formula: "|P| = P \\Leftrightarrow P \\ge 0; \\quad |P| > P \\Leftrightarrow P < 0",
      note: "Nhớ điều kiện $P \\ge 0$ khi có $\\sqrt{P}$",
    },
  ],
};

export const problemTypesBai2: ProblemType[] = [
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-1",
    code: "Dạng 1 (Ý 1 & Ý 2)",
    group_name: "Nhóm A: Tính giá trị & Rút gọn biểu thức (1,00 điểm)",
    title: "Tính giá trị biểu thức A tại x = x₀ và Rút gọn biểu thức B",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2020", "2021", "2022", "2023", "2024", "2025"],
    keywords: ["tính giá trị", "rút gọn", "quy đồng", "trục căn thức", "thỏa mãn điều kiện"],
    recognition_signs:
      "Ý 1 yêu cầu tính $A$ khi $x = 9$, $x = 16$, $x = 3 - 2\\sqrt{2}$ hoặc nghiệm của phương trình; Ý 2 yêu cầu chứng minh $B = \\dots$ hoặc rút gọn $B$.",
    method_steps: [
      "Ý 1: BẮT BUỘC ghi câu 'Thay $x = \\dots$ (thỏa mãn điều kiện xác định) vào biểu thức $A$ ta được...'. Nếu $x$ dạng $a \\pm b\\sqrt{c}$, đưa về bình phương $(\\sqrt{m} \\pm \\sqrt{n})^2$ để khai căn.",
      "Ý 2: Phân tích tất cả các mẫu thức thành nhân tử, đổi dấu hợp lý, tìm Mẫu thức chung (MTC).",
      "Quy đồng, khai triển tử thức cẩn thận (chú ý dấu trừ trước phân thức phải mở ngoặc!), thu gọn tử thức và phân tích tử thức để rút gọn với mẫu.",
    ],
    traps: [
      "Quên ghi chữ '(thỏa mãn ĐKXĐ)' khi thay $x$ ở Ý 1 — thường bị trừ 0,25 điểm oan!",
      "Sai dấu khi trừ một phân thức có nhiều hạng tử trên tử: $-\\frac{a - b}{M} = \\frac{-a + b}{M}$.",
      "Khai căn nhầm $\\sqrt{(\\sqrt{2} - 1)^2} = |\\sqrt{2} - 1| = \\sqrt{2} - 1$ (luôn lấy số lớn trừ số bé!).",
    ],
    example: {
      prompt:
        "Cho $A = \\frac{\\sqrt{x} + 2}{\\sqrt{x} - 3}$ và $B = \\frac{\\sqrt{x}}{\\sqrt{x} - 3} - \\frac{6\\sqrt{x}}{x - 9}$ với $x \\ge 0, x \\ne 9$. Tính giá trị của $A$ khi $x = 16$ và chứng minh $B = \\frac{\\sqrt{x}}{\\sqrt{x} + 3}$.",
      steps: [
        {
          label: "Bước 1 (Ý 1): Thay x = 16 và tính A",
          points: "+0,50đ",
          content:
            "Thay $x = 16$ (thỏa mãn điều kiện $x \\ge 0, x \\ne 9$) vào biểu thức $A$, ta được: $A = \\frac{\\sqrt{16} + 2}{\\sqrt{16} - 3} = \\frac{4 + 2}{4 - 3} = 6$.",
        },
        {
          label: "Bước 2 (Ý 2): Phân tích mẫu & quy đồng B",
          points: "+0,25đ",
          content:
            "Với $x \\ge 0, x \\ne 9$: $B = \\frac{\\sqrt{x}(\\sqrt{x} + 3) - 6\\sqrt{x}}{(\\sqrt{x} - 3)(\\sqrt{x} + 3)} = \\frac{x + 3\\sqrt{x} - 6\\sqrt{x}}{(\\sqrt{x} - 3)(\\sqrt{x} + 3)} = \\frac{x - 3\\sqrt{x}}{(\\sqrt{x} - 3)(\\sqrt{x} + 3)}$.",
        },
        {
          label: "Bước 3 (Ý 2): Đặt nhân tử chung và rút gọn",
          points: "+0,25đ",
          content:
            "$B = \\frac{\\sqrt{x}(\\sqrt{x} - 3)}{(\\sqrt{x} - 3)(\\sqrt{x} + 3)} = \\frac{\\sqrt{x}}{\\sqrt{x} + 3}$ (điều phải chứng minh).",
        },
      ],
      conclusion: "Vậy $A = 6$ khi $x = 16$ và $B = \\frac{\\sqrt{x}}{\\sqrt{x} + 3}$.",
    },
    practice_exercises: [
      {
        id: "b2-d1-ex1",
        prompt:
          "Tính giá trị biểu thức $A = \\frac{\\sqrt{x} + 1}{\\sqrt{x} - 1}$ khi $x = 4 - 2\\sqrt{3}$ (với $x \\ge 0, x \\ne 1$).",
        hint: "Viết $4 - 2\\sqrt{3} = (\\sqrt{3} - 1)^2 \\Rightarrow \\sqrt{x} = \\sqrt{3} - 1$.",
        answer: "$A = \\frac{\\sqrt{3}}{\\sqrt{3} - 2} = -3 - 2\\sqrt{3}$.",
      },
    ],
    quiz_prompt:
      "Cho $A = \\frac{\\sqrt{x}+5}{\\sqrt{x}-2}$ với $x \\ge 0, x \\ne 4$. Tính giá trị $A$ khi $x = 9$ và rút gọn $B = \\frac{\\sqrt{x}}{\\sqrt{x}-2} - \\frac{4\\sqrt{x}}{x-4}$.",
    quiz_formula_hint: "Ghi rõ '(TM ĐKXĐ)'; phân tích $x - 4 = (\\sqrt{x}-2)(\\sqrt{x}+2)$",
    is_vip: false,
    sort_order: 1,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-2",
    code: "Dạng 2 (Ý 3.1)",
    group_name: "Nhóm B: 7 Dạng bài toán phụ kinh điển (0,50 điểm)",
    title: "Giải phương trình P = k hoặc bất phương trình P > k, P ≤ k",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2021", "2023", "2024"],
    keywords: ["bất phương trình", "P > k", "P < k", "tìm x", "chuyển vế quy đồng", "xét dấu"],
    recognition_signs:
      "Đề bài cho $P = A \\cdot B$ (hoặc $P = A : B$) và yêu cầu tìm $x$ để $P = k$, $P > k$, $P \\le k$, hoặc tìm $x$ nguyên lớn nhất/nhỏ nhất thỏa mãn $P < k$.",
    method_steps: [
      "Tính gọn biểu thức $P$ và ghi lại đầy đủ ĐKXĐ (nếu $P = A : B$ phải bổ sung thêm điều kiện $B \\ne 0$).",
      "Chuyển toàn bộ về một vế: $P - k > 0$ (hoặc $< 0$), quy đồng thành một phân thức $\\frac{T(\\sqrt{x})}{M(\\sqrt{x})} > 0$.",
      "Đánh giá dấu của tử hoặc mẫu (thường mẫu dạng $\\sqrt{x} + a > 0$ với mọi $x \\ge 0$) để suy ra dấu của phần còn lại; nếu chưa rõ dấu cả hai thì xét 2 trường hợp cùng dấu / trái dấu.",
      "Giải tìm $x$ và kết hợp chặt chẽ với ĐKXĐ để kết luận.",
    ],
    traps: [
      "Nhân chéo khử mẫu trong bất phương trình khi mẫu có thể âm (ví dụ mẫu là $\\sqrt{x} - 2$) — mất sạch điểm câu này!",
      "Quên điều kiện $x \\ge 0$ khi giải $\\sqrt{x} < a \\Rightarrow 0 \\le x < a^2$ (nhiều bạn viết $x < a^2$ là sai vì thiếu $x \\ge 0$!).",
      "Quên điều kiện $B \\ne 0$ khi đề cho phép chia $P = A : B$.",
    ],
    example: {
      prompt:
        "Với $x \\ge 0, x \\ne 9$, cho $P = \\frac{\\sqrt{x} + 2}{\\sqrt{x} + 3}$. Tìm tất cả giá trị của $x$ để $P < \\frac{3}{4}$.",
      steps: [
        {
          label: "Bước 1: Chuyển vế và quy đồng",
          points: "+0,25đ",
          content:
            "Ta có $P < \\frac{3}{4} \\Leftrightarrow \\frac{\\sqrt{x} + 2}{\\sqrt{x} + 3} - \\frac{3}{4} < 0 \\Leftrightarrow \\frac{4(\\sqrt{x} + 2) - 3(\\sqrt{x} + 3)}{4(\\sqrt{x} + 3)} < 0 \\Leftrightarrow \\frac{\\sqrt{x} - 1}{4(\\sqrt{x} + 3)} < 0$.",
        },
        {
          label: "Bước 2: Lập luận dấu mẫu và giải tìm x",
          points: "+0,25đ",
          content:
            "Vì $x \\ge 0$ nên $4(\\sqrt{x} + 3) > 0$. Do đó bất phương trình tương đương $\\sqrt{x} - 1 < 0 \\Leftrightarrow \\sqrt{x} < 1 \\Leftrightarrow 0 \\le x < 1$. Kết hợp ĐKXĐ $x \\ge 0, x \\ne 9$, ta được $0 \\le x < 1$.",
        },
      ],
      conclusion: "Vậy $0 \\le x < 1$ thỏa mãn yêu cầu bài toán.",
    },
    practice_exercises: [
      {
        id: "b2-d2-ex1",
        prompt:
          "Cho $P = \\frac{\\sqrt{x} - 1}{\\sqrt{x} + 2}$ ($x \\ge 0, x \\ne 4$). Tìm số nguyên $x$ lớn nhất để $P < \\frac{1}{2}$.",
        hint: "Chuyển vế quy đồng được $\\frac{\\sqrt{x} - 4}{2(\\sqrt{x} + 2)} < 0 \\Leftrightarrow 0 \\le x < 16$.",
        answer: "$x = 15$ (vì $x \\in \\mathbb{Z}, 0 \\le x < 16, x \\ne 4$).",
      },
    ],
    quiz_prompt:
      "Cho $P = \\frac{\\sqrt{x}+1}{\\sqrt{x}-2}$ ($x \\ge 0, x \\ne 4$). Tìm $x$ để $P \\le 2$.",
    quiz_formula_hint: "Chuyển vế $P - 2 \\le 0$, quy đồng rồi xét dấu (KHÔNG nhân chéo vì $\\sqrt{x}-2$ chưa biết dấu!)",
    is_vip: false,
    sort_order: 2,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-3",
    code: "Dạng 3 (Ý 3.2)",
    group_name: "Nhóm B: 7 Dạng bài toán phụ kinh điển (0,50 điểm)",
    title: "So sánh P với hằng số, với √P, P² hoặc |P|",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2020", "2022", "2024"],
    keywords: ["so sánh", "giá trị tuyệt đối", "|P|", "√P", "P²", "xét hiệu"],
    recognition_signs:
      "Đề bài hỏi: So sánh $P$ với $1$ (hoặc với $\\sqrt{P}$, $P^2$), hoặc tìm $x$ để $|P| = P$, $|P| > P$, $\\sqrt{P} > P$.",
    method_steps: [
      "Để so sánh $P$ với hằng số $k$: xét hiệu $H = P - k$, quy đồng và chứng minh $H > 0$ hoặc $H < 0$ với mọi $x$ thỏa mãn ĐKXĐ.",
      "Để so sánh $P$ với $\\sqrt{P}$: trước hết kiểm tra $P \\ge 0$; xét hiệu $P - \\sqrt{P} = \\sqrt{P}(\\sqrt{P} - 1)$, hoặc chứng minh $0 < P < 1 \\Rightarrow P < \\sqrt{P}$, $P > 1 \\Rightarrow P > \\sqrt{P}$.",
      "Với trị tuyệt đối: nhớ $|P| = P \\Leftrightarrow P \\ge 0$; $|P| > P \\Leftrightarrow P < 0$; $|P| = -P \\Leftrightarrow P \\le 0$.",
    ],
    traps: [
      "Quên đặt điều kiện $P \\ge 0$ trước khi xét $\\sqrt{P}$!",
      "Nhầm chiều: khi $0 < P < 1$ thì $P^2 < P < \\sqrt{P}$ (căn bậc hai LỚN HƠN chính nó!).",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{\\sqrt{x}}{\\sqrt{x} + 3}$ với $x \\ge 0, x \\ne 9$. So sánh $P$ với $\\sqrt{P}$ (với $x > 0$).",
      steps: [
        {
          label: "Bước 1: Chứng minh 0 < P < 1",
          points: "+0,25đ",
          content:
            "Với $x > 0, x \\ne 9$: tử $\\sqrt{x} > 0$ và mẫu $\\sqrt{x} + 3 > 0 \\Rightarrow P > 0$ (nên $\\sqrt{P}$ xác định và $\\sqrt{P} > 0$). Lại có $P - 1 = \\frac{\\sqrt{x} - (\\sqrt{x} + 3)}{\\sqrt{x} + 3} = \\frac{-3}{\\sqrt{x} + 3} < 0 \\Rightarrow P < 1$.",
        },
        {
          label: "Bước 2: Kết luận so sánh P và √P",
          points: "+0,25đ",
          content:
            "Vì $0 < P < 1 \\Rightarrow 0 < \\sqrt{P} < 1 \\Rightarrow \\sqrt{P} - 1 < 0$. Do đó $P - \\sqrt{P} = \\sqrt{P}(\\sqrt{P} - 1) < 0 \\Rightarrow P < \\sqrt{P}$.",
        },
      ],
      conclusion: "Vậy $P < \\sqrt{P}$ với mọi $x > 0, x \\ne 9$.",
    },
    practice_exercises: [
      {
        id: "b2-d3-ex1",
        prompt:
          "Cho $P = \\frac{\\sqrt{x} - 3}{\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm $x$ để $|P| > P$.",
        hint: "$|P| > P \\Leftrightarrow P < 0 \\Leftrightarrow \\sqrt{x} - 3 < 0$.",
        answer: "$0 \\le x < 9$.",
      },
    ],
    quiz_prompt:
      "Cho $P = \\frac{\\sqrt{x}-2}{\\sqrt{x}+5}$ ($x \\ge 0$). Tìm tất cả giá trị $x$ để $|P| = -P$.",
    quiz_formula_hint: "$|P| = -P \\Leftrightarrow P \\le 0$",
    is_vip: false,
    sort_order: 3,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-4",
    code: "Dạng 4 (Ý 3.3)",
    group_name: "Nhóm B: 7 Dạng bài toán phụ kinh điển (0,50 điểm)",
    title: "Tìm x nguyên (x ∈ Z) để biểu thức P nhận giá trị nguyên",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2019", "2022", "2024"],
    keywords: ["x nguyên", "giá trị nguyên", "ước số", "tách phần nguyên", "chia đa thức"],
    recognition_signs:
      "Đề bài ghi rõ 'Tìm các giá trị nguyên của $x$ để $P$ nhận giá trị nguyên' (có chữ $x$ nguyên!).",
    method_steps: [
      "Tách phần nguyên (chia tử cho mẫu theo biến $\\sqrt{x}$): viết $P = k + \\frac{c}{a\\sqrt{x} + b}$ với $k, c \\in \\mathbb{Z}$ (nếu mẫu bậc 1 mà hệ số không chia hết, nhân thêm hằng số vào $P$ rồi thử lại sau).",
      "Lập luận chặt chẽ: Với $x \\in \\mathbb{Z}$, để $P \\in \\mathbb{Z}$ thì $\\frac{c}{a\\sqrt{x} + b} \\in \\mathbb{Z}$. Nếu $\\sqrt{x}$ vô tỉ thì $a\\sqrt{x} + b$ vô tỉ nên phân số không nguyên (trừ trường hợp đặc biệt) $\\Rightarrow$ lập luận $a\\sqrt{x} + b \\in \\text{Ư}(c)$.",
      "Lập bảng xét tất cả ước (hoặc chỉ các ước thỏa mãn chặn dưới của $a\\sqrt{x} + b$, ví dụ $\\sqrt{x} + 2 \\ge 2$), giải tìm $x$, kiểm tra $x \\in \\mathbb{Z}$ và đối chiếu ĐKXĐ.",
    ],
    traps: [
      "Quên ước âm khi mẫu có thể âm (ví dụ mẫu là $\\sqrt{x} - 3 \\ge -3$, vẫn có các ước $-1, -2, -3$!).",
      "Nếu phải nhân $2P$ để tách phần nguyên, quên thử lại vào $P$ gốc dẫn đến nhận nghiệm mà $2P$ nguyên nhưng $P$ bán nguyên!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{2\\sqrt{x} + 1}{\\sqrt{x} - 2}$ với $x \\ge 0, x \\ne 4$. Tìm tất cả các giá trị nguyên của $x$ để $P$ nhận giá trị nguyên.",
      steps: [
        {
          label: "Bước 1: Tách phần nguyên",
          points: "+0,25đ",
          content:
            "$P = \\frac{2(\\sqrt{x} - 2) + 5}{\\sqrt{x} - 2} = 2 + \\frac{5}{\\sqrt{x} - 2}$.",
        },
        {
          label: "Bước 2: Xét ước và lập bảng tìm x",
          points: "+0,25đ",
          content:
            "Với $x \\in \\mathbb{Z}$ và $x \\ge 0$: để $P \\in \\mathbb{Z}$ thì $\\sqrt{x} - 2 \\in \\text{Ư}(5) = \\{-5; -1; 1; 5\\}$. Vì $\\sqrt{x} - 2 \\ge -2$ nên chỉ nhận $\\sqrt{x} - 2 \\in \\{-1; 1; 5\\} \\Rightarrow \\sqrt{x} \\in \\{1; 3; 7\\} \\Rightarrow x \\in \\{1; 9; 49\\}$ (đều nguyên và thỏa mãn $x \\ge 0, x \\ne 4$).",
        },
      ],
      conclusion: "Vậy $x \\in \\{1; 9; 49\\}$.",
    },
    practice_exercises: [
      {
        id: "b2-d4-ex1",
        prompt:
          "Cho $P = \\frac{3\\sqrt{x} + 2}{\\sqrt{x} + 1}$ ($x \\ge 0$). Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$.",
        hint: "$P = 3 - \\frac{1}{\\sqrt{x} + 1}$, vì $\\sqrt{x} + 1 \\ge 1$ nên $\\sqrt{x} + 1 = 1$.",
        answer: "$x = 0$.",
      },
    ],
    quiz_prompt:
      "Tìm các số nguyên $x$ ($x \\ge 0, x \\ne 9$) để biểu thức $P = \\frac{3\\sqrt{x} - 1}{\\sqrt{x} - 3}$ có giá trị nguyên.",
    quiz_formula_hint: "Tách phần nguyên $P = 3 + \\frac{8}{\\sqrt{x}-3} \\Rightarrow \\sqrt{x}-3 \\in \\text{Ư}(8)$ với $\\sqrt{x}-3 \\ge -3$",
    is_vip: false,
    sort_order: 4,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-5",
    code: "Dạng 5 (Ý 3.4)",
    group_name: "Nhóm B: 7 Dạng bài toán phụ kinh điển (0,50 điểm)",
    title: "Tìm x thực (x ∈ R) để biểu thức P nhận giá trị nguyên (Kẹp khoảng)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2021", "2023", "2025"],
    keywords: ["x thực", "tìm x để P nguyên", "kẹp khoảng", "chặn miền giá trị", "P nguyên"],
    recognition_signs:
      "Đề bài chỉ ghi 'Tìm $x$ để $P$ nhận giá trị nguyên' (KHÔNG có chữ $x$ nguyên!). Đây là dạng cực kỳ hay ra để phân loại học sinh khá – giỏi ở Hà Nội.",
    method_steps: [
      "Chứng minh $P$ bị chặn hai đầu trên miền ĐKXĐ: $m < P \\le M$ (hoặc $m \\le P < M$). Thường dùng $P > 0$ (tử, mẫu cùng dương) và đánh giá cận trên bằng $\\sqrt{x} \\ge 0$ hoặc AM-GM.",
      "Liệt kê TẤT CẢ các số nguyên $k$ nằm trong khoảng chặn đó.",
      "Với mỗi giá trị nguyên $P = k$, giải phương trình tìm $x$ (chấp nhận cả $x$ là phân số, số vô tỉ miễn thỏa mãn ĐKXĐ!).",
    ],
    traps: [
      "Mắc bẫy lớn nhất: dùng phương pháp ước số như Dạng 4 $\\Rightarrow$ thiếu nghiệm $x$ không nguyên (ví dụ $x = \\frac{1}{4}$ hoặc $x = \\frac{9}{4}$) và bị 0 điểm phần lập luận!",
      "Quên loại giá trị $x$ vi phạm ĐKXĐ (ví dụ giải ra $x = 9$ khi ĐKXĐ là $x \\ne 9$).",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{6}{\\sqrt{x} + 2}$ với $x \\ge 0, x \\ne 4$. Tìm tất cả các giá trị của $x$ để $P$ nhận giá trị nguyên.",
      steps: [
        {
          label: "Bước 1: Chặn miền giá trị của P",
          points: "+0,25đ",
          content:
            "Với $x \\ge 0$, ta có $\\sqrt{x} + 2 \\ge 2 > 0$. Do đó $0 < \\frac{6}{\\sqrt{x} + 2} \\le \\frac{6}{2} = 3$, tức là $0 < P \\le 3$.",
        },
        {
          label: "Bước 2: Liệt kê P nguyên và giải tìm x",
          points: "+0,25đ",
          content:
            "Vì $P \\in \\mathbb{Z}$ và $0 < P \\le 3$ nên $P \\in \\{1; 2; 3\\}$.\n• $P = 1 \\Rightarrow \\sqrt{x} + 2 = 6 \\Rightarrow x = 16$ (TM).\n• $P = 2 \\Rightarrow \\sqrt{x} + 2 = 3 \\Rightarrow x = 1$ (TM).\n• $P = 3 \\Rightarrow \\sqrt{x} + 2 = 2 \\Rightarrow x = 0$ (TM).",
        },
      ],
      conclusion: "Vậy $x \\in \\{0; 1; 16\\}$.",
    },
    practice_exercises: [
      {
        id: "b2-d5-ex1",
        prompt:
          "Cho $P = \\frac{3\\sqrt{x}}{x + \\sqrt{x} + 1}$ ($x \\ge 0$). Tìm tất cả các giá trị của $x$ để $P$ nhận giá trị nguyên.",
        hint: "Với $x = 0 \\Rightarrow P = 0$. Với $x > 0$, chia cả tử và mẫu cho $\\sqrt{x}$ rồi dùng AM-GM chứng minh $0 < P \\le 1$.",
        answer: "$P \\in \\{0; 1\\} \\Rightarrow x = 0$ hoặc $x = 1$.",
      },
    ],
    quiz_prompt:
      "Tìm tất cả các giá trị thực của $x$ ($x \\ge 0, x \\ne 1$) sao cho $P = \\frac{5}{\\sqrt{x}+1}$ nhận giá trị nguyên.",
    quiz_formula_hint: "Chặn miền $0 < P \\le 5$, KHÔNG dùng ước số! Liệt kê $P \\in \\{1;2;3;4;5\\}$ rồi giải tìm $x$.",
    is_vip: false,
    sort_order: 5,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-6",
    code: "Dạng 6 (Ý 3.5)",
    group_name: "Nhóm B: 7 Dạng bài toán phụ kinh điển (0,50 điểm)",
    title: "Tìm GTLN / GTNN của biểu thức P (Cauchy / Đánh giá mẫu / Bình phương)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2018", "2020", "2023", "2025"],
    keywords: ["GTLN", "GTNN", "nhỏ nhất", "lớn nhất", "Cauchy", "AM-GM", "cực trị biểu thức"],
    recognition_signs:
      "Tìm $x$ để $P$ đạt giá trị lớn nhất (hoặc nhỏ nhất), thường có dạng $P = \\frac{x + a\\sqrt{x} + b}{\\sqrt{x} + c}$ hoặc phân thức tử hằng số.",
    method_steps: [
      "Nếu $P = \\frac{k}{\\text{mẫu}}$ ($k > 0$, mẫu dương): $P$ lớn nhất $\\Leftrightarrow$ mẫu nhỏ nhất.",
      "Nếu bậc tử lớn hơn bậc mẫu ($P = \\frac{x + a\\sqrt{x} + b}{\\sqrt{x} + c}$): chia đa thức tách thành $P = (\\sqrt{x} + c) + \\frac{d}{\\sqrt{x} + c} + e$ rồi áp dụng BĐT AM-GM cho hai số dương.",
      "Kiểm tra dấu '=' xảy ra khi nào và ĐỐI CHIẾU với ĐKXĐ! Nếu điểm rơi rơi đúng vào giá trị bị loại thì phải đánh giá lại theo biên.",
    ],
    traps: [
      "Áp dụng AM-GM cho 2 số chưa chứng minh dương.",
      "Quên chỉ ra giá trị $x$ làm dấu '=' xảy ra hoặc quên kiểm tra $x$ đó có thỏa mãn ĐKXĐ hay không.",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{x + 5}{\\sqrt{x} + 1}$ với $x \\ge 0$. Tìm giá trị nhỏ nhất của $P$.",
      steps: [
        {
          label: "Bước 1: Chia tử cho mẫu tạo cặp nghịch đảo",
          points: "+0,25đ",
          content:
            "Ta có $x + 5 = (x - 1) + 6 = (\\sqrt{x} - 1)(\\sqrt{x} + 1) + 6$. Do đó $P = \\sqrt{x} - 1 + \\frac{6}{\\sqrt{x} + 1} = (\\sqrt{x} + 1) + \\frac{6}{\\sqrt{x} + 1} - 2$.",
        },
        {
          label: "Bước 2: Áp dụng BĐT AM-GM và tìm dấu bằng",
          points: "+0,25đ",
          content:
            "Vì $x \\ge 0 \\Rightarrow \\sqrt{x} + 1 > 0$ và $\\frac{6}{\\sqrt{x} + 1} > 0$. Áp dụng BĐT AM-GM: $(\\sqrt{x} + 1) + \\frac{6}{\\sqrt{x} + 1} \\ge 2\\sqrt{6} \\Rightarrow P \\ge 2\\sqrt{6} - 2$. Dấu '=' xảy ra khi $(\\sqrt{x} + 1)^2 = 6 \\Leftrightarrow \\sqrt{x} = \\sqrt{6} - 1 \\Leftrightarrow x = 7 - 2\\sqrt{6}$ (TM $x \\ge 0$).",
        },
      ],
      conclusion: "Vậy $\\min P = 2\\sqrt{6} - 2$ khi $x = 7 - 2\\sqrt{6}$.",
    },
    practice_exercises: [
      {
        id: "b2-d6-ex1",
        prompt:
          "Cho $P = \\frac{x + 16}{\\sqrt{x} + 3}$ ($x \\ge 0$). Tìm GTNN của $P$.",
        hint: "Viết $x + 16 = (x - 9) + 25 = (\\sqrt{x} - 3)(\\sqrt{x} + 3) + 25$, tách thành $(\\sqrt{x}+3) + \\frac{25}{\\sqrt{x}+3} - 6$.",
        answer: "$\\min P = 4$ khi $\\sqrt{x} + 3 = 5 \\Leftrightarrow x = 4$.",
      },
    ],
    quiz_prompt:
      "Cho $P = \\frac{x + 7}{\\sqrt{x} + 2}$ ($x \\ge 0$). Tìm giá trị nhỏ nhất của $P$.",
    quiz_formula_hint: "Tách $(\\sqrt{x}+2) + \\frac{11}{\\sqrt{x}+2} - 4$ rồi dùng AM-GM",
    is_vip: false,
    sort_order: 6,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-7",
    code: "Dạng 7 (Ý 3.6)",
    group_name: "Nhóm B: 7 Dạng bài toán phụ kinh điển (0,50 điểm)",
    title: "Tìm tham số m để phương trình P = m có nghiệm (hoặc nghiệm thỏa mãn ĐK)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2022", "2024"],
    keywords: ["tham số m", "có nghiệm", "phương trình chứa m", "đặt t = √x", "nghiệm không âm"],
    recognition_signs:
      "Tìm giá trị của tham số $m$ để phương trình $P = m$ (hoặc $P = m\\sqrt{x} + n$) có nghiệm $x$ thỏa mãn điều kiện xác định.",
    method_steps: [
      "Đặt $t = \\sqrt{x}$ với điều kiện $t \\ge 0$ và các giá trị loại trừ từ ĐKXĐ (ví dụ $t \\ne 2, t \\ne 3$).",
      "Biến đổi phương trình về dạng bậc nhất $a(m)t = b(m)$ hoặc bậc hai $a t^2 + b t + c = 0$.",
      "Nếu là bậc nhất: tìm $t = \\frac{b(m)}{a(m)}$ (xét $a(m) \\ne 0$) rồi ép $t \\ge 0$ và $t \\ne t_{\\text{loại}}$.",
      "Nếu là bậc hai: để có ít nhất 1 nghiệm $t \\ge 0$ (khác $t_{\\text{loại}}$), xét các trường hợp dấu nghiệm theo Viète (hoặc cô lập $m$) và loại giá trị $m$ tạo ra nghiệm bị loại!",
    ],
    traps: [
      "Quên loại giá trị $m$ mà phương trình sinh ra đúng nghiệm $t = t_{\\text{loại}}$ (vi phạm ĐKXĐ ban đầu!).",
      "Chỉ đặt $\\Delta \\ge 0$ mà quên điều kiện nghiệm phải không âm ($t = \\sqrt{x} \\ge 0$).",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{2\\sqrt{x} - 1}{\\sqrt{x} + 1}$ với $x \\ge 0, x \\ne 4$. Tìm $m$ để phương trình $P = m$ có nghiệm $x$ thỏa mãn điều kiện xác định.",
      steps: [
        {
          label: "Bước 1: Đưa về phương trình bậc nhất ẩn t = √x",
          points: "+0,25đ",
          content:
            "Đặt $t = \\sqrt{x}$ ($t \\ge 0, t \\ne 2$). Ta có $\\frac{2t - 1}{t + 1} = m \\Leftrightarrow 2t - 1 = mt + m \\Leftrightarrow (2 - m)t = m + 1$. Với $m = 2$: $0t = 3$ (vô nghiệm).",
        },
        {
          label: "Bước 2: Giải điều kiện t ≥ 0 và t ≠ 2",
          points: "+0,25đ",
          content:
            "Với $m \\ne 2$: $t = \\frac{m + 1}{2 - m}$. Để $t \\ge 0 \\Leftrightarrow -1 \\le m < 2$. Để $t \\ne 2 \\Leftrightarrow \\frac{m + 1}{2 - m} \\ne 2 \\Leftrightarrow m + 1 \\ne 4 - 2m \\Leftrightarrow m \\ne 1$.",
        },
      ],
      conclusion: "Vậy $-1 \\le m < 2$ và $m \\ne 1$.",
    },
    practice_exercises: [
      {
        id: "b2-d7-ex1",
        prompt:
          "Cho $P = \\frac{\\sqrt{x} + 3}{\\sqrt{x} + 1}$ ($x \\ge 0, x \\ne 1$). Tìm $m$ để phương trình $P = m$ có nghiệm.",
        hint: "Cách nhanh: $P = 1 + \\frac{2}{\\sqrt{x}+1} \\in (1; 3]$ và vì $x \\ne 1$ nên $P \\ne 2$.",
        answer: "$1 < m \\le 3$ và $m \\ne 2$.",
      },
    ],
    quiz_prompt:
      "Cho $P = \\frac{3\\sqrt{x}+1}{\\sqrt{x}+2}$ ($x \\ge 0, x \\ne 9$). Tìm $m$ để phương trình $P = m$ có nghiệm.",
    quiz_formula_hint: "Đặt $t = \\sqrt{x} \\ge 0, t \\ne 3$, giải $t$ theo $m$ và nhớ loại $m$ làm $t = 3$",
    is_vip: false,
    sort_order: 7,
  },
  {
    topic_slug: "bai-2",
    slug: "bai-2-dang-8",
    code: "Dạng 8 (Ý 3.7)",
    group_name: "Nhóm B: 7 Dạng bài toán phụ kinh điển (0,50 điểm)",
    title: "Tìm tham số m để bất phương trình nghiệm đúng với mọi x thuộc ĐKXĐ",
    sub_score: "0,50 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2023", "2025"],
    keywords: ["với mọi x", "nghiệm đúng", "cô lập m", "GTLN", "GTNN", "bất phương trình chứa m"],
    recognition_signs:
      "Tìm $m$ để $P > m$ (hoặc $P \\le m$, $P + m\\sqrt{x} \\ge k$) đúng với MỌI giá trị $x$ thỏa mãn điều kiện xác định.",
    method_steps: [
      "Cô lập hoàn toàn tham số $m$ về một vế: đưa về dạng $m < f(x)$ hoặc $m \\ge f(x)$ với mọi $x$ thỏa mãn ĐKXĐ.",
      "Nhớ nguyên tắc vàng:\n• $m < f(x)$ đúng với mọi $x \\Leftrightarrow m < \\min f(x)$ (hoặc $m \\le \\inf f(x)$ nếu không đạt dấu '=').\n• $m > f(x)$ đúng với mọi $x \\Leftrightarrow m > \\max f(x)$ (hoặc $m \\ge \\sup f(x)$ nếu không đạt dấu '=').",
      "Tìm GTLN/GTNN (hoặc cận trên/cận dưới đúng) của $f(x)$ để chốt miền giá trị của $m$.",
    ],
    traps: [
      "Nhầm dấu $<$ và $\\le$ ở biên! Ví dụ $f(x) > 1$ với mọi $x$ (không bao giờ bằng $1$) thì $m \\le 1$ vẫn thỏa mãn $m < f(x)$ với mọi $x$!",
    ],
    example: {
      prompt:
        "Cho $P = \\frac{x + 4}{\\sqrt{x} + 1}$ với $x \\ge 0$. Tìm $m$ để $P > m$ với mọi $x \\ge 0$.",
      steps: [
        {
          label: "Bước 1: Tìm GTNN của P trên [0; +∞)",
          points: "+0,25đ",
          content:
            "Ta có $P = (\\sqrt{x} + 1) + \\frac{5}{\\sqrt{x} + 1} - 2 \\ge 2\\sqrt{5} - 2$ (theo BĐT AM-GM). Dấu '=' xảy ra khi $\\sqrt{x} + 1 = \\sqrt{5} \\Leftrightarrow x = 6 - 2\\sqrt{5}$ (TM $x \\ge 0$).",
        },
        {
          label: "Bước 2: Kết luận giá trị của m",
          points: "+0,25đ",
          content:
            "Vì $\\min P = 2\\sqrt{5} - 2$ đạt được tại $x = 6 - 2\\sqrt{5}$ nên để $P > m$ với mọi $x \\ge 0$, điều kiện cần và đủ là $m < \\min P \\Leftrightarrow m < 2\\sqrt{5} - 2$.",
        },
      ],
      conclusion: "Vậy $m < 2\\sqrt{5} - 2$.",
    },
    practice_exercises: [
      {
        id: "b2-d8-ex1",
        prompt:
          "Cho $P = \\frac{2\\sqrt{x}}{\\sqrt{x} + 3}$ ($x \\ge 0$). Tìm $m$ để $P < m$ với mọi $x \\ge 0$.",
        hint: "Ta có $P = 2 - \\frac{6}{\\sqrt{x} + 3} < 2$ với mọi $x \\ge 0$ (không đạt bằng $2$), nên chỉ cần $m \\ge 2$!",
        answer: "$m \\ge 2$.",
      },
    ],
    quiz_prompt:
      "Tìm $m$ để $P = \\frac{4\\sqrt{x}}{\\sqrt{x}+2} < m$ nghiệm đúng với mọi $x \\ge 0$.",
    quiz_formula_hint: "Cô lập $m$: vì $P < 4$ và không bao giờ bằng $4$ nên $m \\ge 4$",
    is_vip: true,
    sort_order: 8,
  },
];
