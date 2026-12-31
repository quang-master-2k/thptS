import type { ProblemType, Topic } from "@/types/math";

export const topicBai5: Topic = {
  slug: "bai-5",
  code: "Bài V",
  title: "Bài toán tối ưu thực tế & Bất đẳng thức",
  subtitle: "3 dạng chủ lực phân loại điểm 9,5 – 10,0 theo định hướng ứng dụng thực tiễn GDPT 2018",
  score_weight: 0.5,
  time_allocation: "15 phút (+10p soát)",
  exam_structure:
    "Bài V (0,50 điểm – thời gian chuẩn 15 phút + 10 phút rà soát toàn bài) là câu phân loại điểm 9,5 – 10,0 theo định hướng ứng dụng thực tiễn GDPT 2018, gồm 3 dạng chủ lực: V.1 Tối ưu Diện tích/Thể tích hình học thực tế, V.2 Tối ưu Kinh tế (Doanh thu/Lợi nhuận/Chi phí), và V.3 Bất đẳng thức đại số & Cực trị nhiều biến.",
  sort_order: 5,
  is_published: true,
  theory_sections: [
    {
      id: "bai5-toi-uu-thuc-te",
      title: "1. Quy trình 3 bước giải bài toán Tối ưu thực tế (Dạng V.1 & V.2)",
      summary: "Đưa bài toán thực tế về tìm GTLN / GTNN của hàm bậc hai hoặc dùng AM-GM 3 số cho thể tích bậc ba.",
      bullets: [
        "Bước 1: Chọn ẩn $x$ hợp lý và chặn chặt miền điều kiện (ví dụ $0 < x < \\frac{a}{2}$ khi cắt góc tấm bìa cạnh $a$).",
        "Bước 2: Lập công thức hàm mục tiêu: Diện tích $S(x)$, Thể tích $V(x)$, Doanh thu = Giá bán $\\times$ Số lượng, hoặc Lợi nhuận = (Giá bán $-$ Giá vốn) $\\times$ Số lượng.",
        "Bước 3: Biến đổi tam thức bậc hai $ax^2 + bx + c = a(x - x_0)^2 + M$ (hoặc cân bằng hệ số AM-GM 3 số cho $x(a-2x)^2$), kiểm tra dấu '=' thuộc miền điều kiện và trả lời đúng đại lượng đề hỏi.",
      ],
      formulas: [
        {
          label: "Cực trị Tam thức bậc hai",
          latex: "S(x) = -a(x - x_0)^2 + M \\le M \\quad (a > 0)",
          note: "Đạt cực đại $M$ tại $x = x_0$",
        },
        {
          label: "AM-GM 3 số cho Thể tích hộp không nắp",
          latex: "4x(a - 2x)(a - 2x) \\le \\left(\\frac{4x + (a-2x) + (a-2x)}{3}\\right)^3 = \\frac{8a^3}{27}",
          note: "Dấu '=' khi $4x = a - 2x \\Leftrightarrow x = \\frac{a}{6}$",
        },
      ],
    },
    {
      id: "bai5-bdt",
      title: "2. Kỹ thuật Bất đẳng thức & Cực trị nhiều biến (Dạng V.3)",
      summary: "Dự đoán điểm rơi và ưu tiên dùng AM-GM ghép cặp khử mẫu (nếu dùng Cauchy-Schwarz phải chứng minh lại BĐT phụ trong bài thi!).",
      bullets: [
        "AM-GM ghép cặp khử mẫu: $\\frac{a^2}{b+c} + \\frac{b+c}{4} \\ge a$ (hoàn toàn dùng AM-GM 2 số trong SGK, không bao giờ bị trừ điểm!).",
        "Nếu dùng BĐT phụ như Cauchy-Schwarz dạng phân thức $\\frac{x^2}{a} + \\frac{y^2}{b} \\ge \\frac{(x+y)^2}{a+b}$, BẮT BUỘC chứng minh lại trong 2 dòng bằng biến đổi tương đương $(bx - ay)^2 \\ge 0$.",
      ],
      formulas: [
        {
          label: "AM-GM ghép cặp khử mẫu",
          latex: "\\frac{a^2}{b + c} + \\frac{b + c}{4} \\ge 2\\sqrt{\\frac{a^2}{b + c} \\cdot \\frac{b + c}{4}} = a",
        },
        {
          label: "Cauchy-Schwarz dạng phân thức (nhớ chứng minh lại)",
          latex: "\\frac{x^2}{a} + \\frac{y^2}{b} \\ge \\frac{(x+y)^2}{a+b} \\quad (a, b > 0)",
        },
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "V.1 Tối ưu Diện tích / Thể tích",
      formula: "S(x) = -a(x-x_0)^2 + M; \\quad 4x(a-2x)^2 \\le \\frac{8a^3}{27}",
      note: "Chặn chặt điều kiện $x$ và chỉ rõ kích thước xảy ra dấu '='",
    },
    {
      title: "V.2 Tối ưu Kinh tế",
      formula: "\\text{Lợi nhuận} = (\\text{Giá bán} - \\text{Giá vốn}) \\times \\text{Số lượng}",
      note: "Phân biệt rõ Doanh thu và Lợi nhuận (phải trừ giá vốn!)",
    },
    {
      title: "V.3 BĐT nhiều biến",
      formula: "\\frac{a^2}{b+c} + \\frac{b+c}{4} \\ge a; \\quad \\frac{x^2}{a}+\\frac{y^2}{b} \\ge \\frac{(x+y)^2}{a+b}",
      note: "Dùng BĐT phụ ngoài SGK bắt buộc phải chứng minh lại!",
    },
  ],
};

export const problemTypesBai5: ProblemType[] = [
  {
    topic_slug: "bai-5",
    slug: "bai-5-dang-1",
    code: "Dạng V.1",
    group_name: "Bài V: 3 Dạng chủ lực tối ưu thực tế & Bất đẳng thức (0,50 điểm)",
    title: "Tối ưu hóa Diện tích / Thể tích hình học thực tế",
    sub_score: "0,50 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2025", "2026"],
    keywords: ["rào vườn 3 mặt", "cắt 4 góc", "hộp không nắp", "uốn dây thép", "khung cửa sổ", "V.1"],
    recognition_signs:
      "Rào khu vườn chữ nhật 3 mặt sát tường bằng lưới dài $L$; cắt 4 góc vuông cạnh $x$ tấm tôn gấp thành hộp không nắp có thể tích lớn nhất; hoặc uốn dây thép thành khung cửa sổ.",
    method_steps: [
      "Đặt 1 kích thước làm ẩn $x$ và chặn chặt miền điều kiện (ví dụ $0 < x < \\frac{a}{2}$).",
      "Biểu diễn diện tích/thể tích theo $x$: nếu là hàm bậc hai thì nhóm $S(x) = -a(x - x_0)^2 + M \\le M$; nếu là thể tích bậc ba $V(x) = x(a - 2x)^2$ thì nhân 4 rồi dùng AM-GM 3 số.",
      "Chỉ rõ dấu '=' xảy ra tại kích thước nào và đối chiếu miền điều kiện.",
    ],
    traps: [
      "Quên điều kiện chặt của ẩn $x$ hoặc quên chỉ ra dấu '=' xảy ra tại kích thước nào!",
    ],
    example: {
      prompt:
        "Từ một tấm bìa hình vuông cạnh $30\\text{ cm}$, người ta cắt bỏ ở 4 góc 4 hình vuông bằng nhau cạnh $x$ (cm) rồi gập lên thành chiếc hộp không nắp. Tìm $x$ để thể tích hộp lớn nhất.",
      steps: [
        {
          label: "Bước 1: Đặt điều kiện chặt & Lập công thức V(x)",
          points: "+0,25đ",
          content:
            "Điều kiện $0 < x < 15$. Đáy hộp là hình vuông cạnh $30 - 2x$, chiều cao $x$. Thể tích hộp là:\n$$V(x) = x(30 - 2x)^2 = \\frac{1}{4}(4x)(30 - 2x)(30 - 2x).$$",
        },
        {
          label: "Bước 2: Áp dụng AM-GM 3 số dương & Chỉ ra dấu '='",
          points: "+0,25đ",
          content:
            "Vì $0 < x < 15 \\Rightarrow 4x > 0, 30 - 2x > 0$. Theo AM-GM 3 số:\n$$(4x)(30 - 2x)(30 - 2x) \\le \\left(\\frac{4x + 30 - 2x + 30 - 2x}{3}\\right)^3 = 20^3 = 8000 \\Rightarrow V(x) \\le 2000\\text{ (cm}^3\\text{)}.$$\nDấu '=' khi $4x = 30 - 2x \\Leftrightarrow x = 5$ (TM).",
        },
      ],
      conclusion: "Cắt 4 góc hình vuông cạnh $x = 5\\text{ cm}$ để thể tích hộp lớn nhất là $2000\\text{ cm}^3$.",
    },
    practice_exercises: [
      {
        id: "b5-d1-ex1",
        prompt:
          "Dùng $40\\text{ m}$ lưới B40 rào một mảnh vườn hình chữ nhật sát một bức tường thẳng (chỉ rào 3 cạnh). Tìm kích thước mảnh vườn có diện tích lớn nhất.",
        hint: "Gọi 2 cạnh vuông góc tường là $x$ ($0 < x < 20$), cạnh còn lại là $40 - 2x$. $S(x) = -2(x - 10)^2 + 200$.",
        answer: "Kích thước $10\\text{ m} \\times 20\\text{ m}$, diện tích lớn nhất $200\\text{ m}^2$.",
      },
    ],
    quiz_prompt:
      "Cắt 4 hình vuông cạnh $x$ ở 4 góc tấm tôn vuông cạnh $30\\text{ cm}$ gấp hộp không nắp. Dùng kỹ thuật gì tìm $\\max V = x(30-2x)^2$?",
    quiz_formula_hint: "Tách $4V = (4x)(30-2x)(30-2x)$ rồi dùng AM-GM 3 số $\\Rightarrow x = 5\\text{ cm}$",
    is_vip: true,
    sort_order: 1,
  },
  {
    topic_slug: "bai-5",
    slug: "bai-5-dang-2",
    code: "Dạng V.2",
    group_name: "Bài V: 3 Dạng chủ lực tối ưu thực tế & Bất đẳng thức (0,50 điểm)",
    title: "Tối ưu hóa Kinh tế (Doanh thu, Lợi nhuận, Chi phí)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2025", "2026"],
    keywords: ["doanh thu", "lợi nhuận", "chi phí", "giảm giá", "tăng giá vé", "hàm bậc hai", "V.2"],
    recognition_signs:
      "Cho giá bán ban đầu và sản lượng; mỗi lần giảm giá $a$ đồng thì lượng bán tăng thêm $b$ chiếc (hoặc tăng giá thuê phòng thì số phòng trống tăng). Tìm giá bán để doanh thu / lợi nhuận lớn nhất.",
    method_steps: [
      "Gọi số lần giảm giá (hoặc số tiền giảm trực tiếp) là $x$ kèm điều kiện chặt.",
      "Lập hàm mục tiêu: Doanh thu $= \\text{Giá bán} \\times \\text{Số lượng}$; Lợi nhuận $= (\\text{Giá bán} - \\text{Giá vốn}) \\times \\text{Số lượng}$.",
      "Biến đổi hằng đẳng thức bậc hai $-a(x - x_0)^2 + M \\le M$ để tìm cực đại và quy ngược ra giá bán mới.",
    ],
    traps: [
      "Đọc nhầm giữa tối đa hóa 'Doanh thu' và tối đa hóa 'Lợi nhuận' (Lợi nhuận BẮT BUỘC phải trừ giá vốn!).",
    ],
    example: {
      prompt:
        "Một cửa hàng nhập bánh với giá vốn 40 nghìn/chiếc. Nếu bán 60 nghìn/chiếc thì bán được 200 chiếc/ngày; cứ giảm 1 nghìn/chiếc thì bán thêm được 20 chiếc/ngày. Hỏi nên bán giá bao nhiêu để lợi nhuận mỗi ngày lớn nhất?",
      steps: [
        {
          label: "Bước 1: Lập hàm lợi nhuận L(x) (trừ giá vốn 40k)",
          points: "+0,25đ",
          content:
            "Gọi số tiền giảm giá mỗi chiếc là $x$ (nghìn đồng, $0 \\le x < 20$). Lãi mỗi chiếc là $60 - x - 40 = 20 - x$; số lượng là $200 + 20x$.\nLợi nhuận: $L(x) = (20 - x)(200 + 20x) = -20x^2 + 200x + 4000$.",
        },
        {
          label: "Bước 2: Nhóm hằng đẳng thức tìm GTLN",
          points: "+0,25đ",
          content:
            "$L(x) = -20(x - 5)^2 + 4500 \\le 4500$. Dấu '=' xảy ra khi $x = 5$ (TM). Giá bán tối ưu là $60 - 5 = 55$ nghìn đồng/chiếc.",
        },
      ],
      conclusion: "Nên bán giá 55 nghìn đồng/chiếc để lợi nhuận đạt tối đa 4,5 triệu đồng/ngày.",
    },
    practice_exercises: [
      {
        id: "b5-d2-ex1",
        prompt:
          "Khu chung cư có 50 căn hộ. Giá thuê 4 triệu/tháng thì kín hết; cứ tăng 200 nghìn/tháng thì có thêm 2 căn trống. Tìm giá thuê để tổng doanh thu tháng lớn nhất.",
        hint: "Gọi $x$ là số lần tăng 200 nghìn: $T(x) = (4 + 0,2x)(50 - 2x) = -0,4(x - 2,5)^2 + 202,5$.",
        answer: "Giá thuê $4,5$ triệu/tháng (doanh thu tối đa $202,5$ triệu/tháng).",
      },
    ],
    quiz_prompt:
      "Cửa hàng nhập giá vốn 40k, bán 60k được 200 SP; cứ giảm 1k bán thêm 20 SP. Hàm lợi nhuận $L(x)$ theo số tiền giảm $x$ là gì?",
    quiz_formula_hint: "$L(x) = (60 - x - 40)(200 + 20x) = -20(x - 5)^2 + 4500$",
    is_vip: false,
    sort_order: 2,
  },
  {
    topic_slug: "bai-5",
    slug: "bai-5-dang-3",
    code: "Dạng V.3",
    group_name: "Bài V: 3 Dạng chủ lực tối ưu thực tế & Bất đẳng thức (0,50 điểm)",
    title: "Bất đẳng thức đại số & Cực trị nhiều biến (AM-GM ghép cặp & Điểm rơi)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2019", "2021", "2023", "2024"],
    keywords: ["bất đẳng thức", "nhiều biến", "AM-GM ghép cặp", "Cauchy-Schwarz", "điểm rơi", "V.3"],
    recognition_signs:
      "Cho các số dương $a, b, c$ thỏa mãn điều kiện tổng/tích (ví dụ $a + b + c = 3$ hoặc $a + b \\le 1$), tìm GTNN/GTLN của biểu thức đối xứng hoặc phân thức.",
    method_steps: [
      "Dự đoán điểm rơi (thường $a = b = c$ với biểu thức đối xứng, hoặc điểm biên khi có điều kiện $x \\ge 2$).",
      "Ưu tiên dùng BĐT AM-GM ghép cặp khử mẫu: $\\frac{a^2}{b+c} + \\frac{b+c}{4} \\ge a$, rồi cộng các vế lại.",
      "Nếu sử dụng BĐT phụ ngoài SGK (như Cauchy-Schwarz dạng phân thức), BẮT BUỘC chứng minh lại BĐT phụ đó trong bài thi.",
    ],
    traps: [
      "Dùng thẳng BĐT Cauchy-Schwarz / Bunyakovsky ngoài SGK mà không chứng minh lại dễ bị trừ điểm trình bày!",
    ],
    example: {
      prompt:
        "Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Tìm giá trị nhỏ nhất của $P = \\frac{a^2}{b + c} + \\frac{b^2}{c + a} + \\frac{c^2}{a + b}$.",
      steps: [
        {
          label: "Bước 1: Dùng AM-GM ghép cặp khử mẫu (chuẩn SGK)",
          points: "+0,25đ",
          content:
            "Với $a, b, c > 0$, áp dụng AM-GM: $\\frac{a^2}{b+c} + \\frac{b+c}{4} \\ge 2\\sqrt{\\frac{a^2}{b+c}\\cdot\\frac{b+c}{4}} = a$.\nTương tự: $\\frac{b^2}{c+a} + \\frac{c+a}{4} \\ge b$ và $\\frac{c^2}{a+b} + \\frac{a+b}{4} \\ge c$.",
        },
        {
          label: "Bước 2: Cộng 3 vế & Kết luận dấu '='",
          points: "+0,25đ",
          content:
            "Cộng vế theo vế: $P + \\frac{a + b + c}{2} \\ge a + b + c \\Rightarrow P \\ge \\frac{a + b + c}{2} = \\frac{3}{2}$. Dấu '=' xảy ra khi $a = b = c = 1$.",
        },
      ],
      conclusion: "Vậy $\\min P = \\frac{3}{2}$ khi $a = b = c = 1$.",
    },
    practice_exercises: [
      {
        id: "b5-d3-ex1",
        prompt:
          "Cho $x \\ge 2$. Tìm GTNN của $P = x + \\frac{1}{x}$.",
        hint: "Điểm rơi $x = 2 \\Rightarrow$ tách $P = \\left(\\frac{x}{4} + \\frac{1}{x}\\right) + \\frac{3}{4}x \\ge 1 + \\frac{3}{2}$.",
        answer: "$\\min P = \\frac{5}{2}$ khi $x = 2$.",
      },
    ],
    quiz_prompt:
      "Cho $a, b, c > 0$ và $a+b+c=3$. Tìm GTNN của $\\frac{a^2}{b+c} + \\frac{b^2}{c+a} + \\frac{c^2}{a+b}$ bằng AM-GM mà không cần dùng BĐT ngoài SGK?",
    quiz_formula_hint: "Ghép cặp $\\frac{a^2}{b+c} + \\frac{b+c}{4} \\ge a$ rồi cộng 3 bất đẳng thức cùng chiều",
    is_vip: true,
    sort_order: 3,
  },
];
