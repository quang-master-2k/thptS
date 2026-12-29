import type { ProblemType, Topic } from "@/types/math";

export const topicBai5: Topic = {
  slug: "bai-5",
  code: "Bài V",
  title: "Tối ưu thực tế & Bất đẳng thức – Cực trị",
  subtitle: "Bài toán thực tế tối ưu doanh thu/vật liệu (GDPT 2018) & Cực trị đại số AM-GM, Cauchy-Schwarz",
  score_weight: 0.5,
  exam_structure:
    "Bài V (0,50 điểm) là câu hỏi phân loại điểm 10 của đề thi Hà Nội. Theo định hướng GDPT 2018 mới nhất, câu này rất ưu tiên Bài toán tối ưu thực tế (tối đa hóa doanh thu/lợi nhuận, tối ưu diện tích/thể tích/chi phí vật liệu) song hành cùng kỹ thuật Bất đẳng thức cổ điển (AM-GM, Bunyakovsky, điểm rơi).",
  sort_order: 5,
  is_published: true,
  theory_sections: [
    {
      id: "bai5-toi-uu-thuc-te",
      title: "1. Quy trình giải bài toán Tối ưu thực tế (Xu hướng mới GDPT 2018)",
      summary: "Đưa bài toán thực tế về tìm GTLN / GTNN của một hàm bậc hai hoặc biểu thức AM-GM theo 1 ẩn $x$.",
      bullets: [
        "Bước 1: Chọn ẩn $x$ hợp lý (số lần giảm giá, kích thước cạnh, bán kính...) và đặt điều kiện miền xác định chặt của $x$.",
        "Bước 2: Lập công thức hàm mục tiêu $F(x)$ (Doanh thu = Đơn giá $\\times$ Số lượng; Lợi nhuận = (Giá bán $-$ Giá vốn) $\\times$ Số lượng; Diện tích / Thể tích).",
        "Bước 3: Đưa tam thức bậc hai $ax^2 + bx + c$ về dạng $a\\left(x + \\frac{b}{2a}\\right)^2 + k$ (hoặc áp dụng AM-GM với 2–3 số dương) và kiểm tra dấu '=' thuộc miền điều kiện.",
      ],
      formulas: [
        {
          label: "Đỉnh Parabol cực trị bậc hai",
          latex: "ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 + \\frac{4ac - b^2}{4a}",
          note: "$a < 0 \\Rightarrow$ Đạt GTLN tại $x = -\\frac{b}{2a}$; $a > 0 \\Rightarrow$ Đạt GTNN tại $x = -\\frac{b}{2a}$",
        },
      ],
    },
    {
      id: "bai5-bat-dang-thuc",
      title: "2. Bộ công cụ Bất đẳng thức kinh điển ăn điểm 10",
      summary: "Ba công cụ chủ lực giúp xử lý hầu hết bài cực trị đại số THCS: AM-GM (Cauchy), Bunyakovsky (Cauchy-Schwarz) và kỹ thuật chọn điểm rơi.",
      bullets: [
        "BĐT AM-GM 2 số dương: $a + b \\ge 2\\sqrt{ab} \\Rightarrow ab \\le \\frac{(a+b)^2}{4}$.",
        "BĐT AM-GM 3 số dương: $a + b + c \\ge 3\\sqrt[3]{abc} \\Rightarrow abc \\le \\left(\\frac{a+b+c}{3}\\right)^3$.",
        "BĐT Cauchy-Schwarz dạng Engel (Cộng mẫu): $\\frac{x^2}{a} + \\frac{y^2}{b} \\ge \\frac{(x+y)^2}{a+b}$ với $a, b > 0$.",
        "Kỹ thuật ghép điểm rơi: Khi điều kiện ràng buộc không cho dấu '=' tại $a = b$ (ví dụ $x \\ge 2$), cần tách hệ số $\\alpha x + \\frac{\\beta}{x}$ sao cho $\\alpha x_0 = \\frac{\\beta}{x_0}$ tại điểm rơi dự đoán $x = x_0$!",
      ],
      formulas: [
        {
          label: "BĐT AM-GM (Cauchy)",
          latex: "a + b \\ge 2\\sqrt{ab}; \\quad a + b + c \\ge 3\\sqrt[3]{abc} \\quad (a,b,c > 0)",
        },
        {
          label: "BĐT Cauchy-Schwarz dạng phân thức (Engel)",
          latex: "\\frac{a^2}{x} + \\frac{b^2}{y} + \\frac{c^2}{z} \\ge \\frac{(a+b+c)^2}{x+y+z} \\quad (x, y, z > 0)",
        },
        {
          label: "Hệ quả siêu hay dùng",
          latex: "\\frac{1}{a} + \\frac{1}{b} \\ge \\frac{4}{a+b}; \\quad a^2 + b^2 \\ge \\frac{(a+b)^2}{2}",
        },
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "Tối ưu doanh thu / lợi nhuận",
      formula: "F(x) = (P_0 - kx)(Q_0 + mx) = ax^2 + bx + c \\Rightarrow x_{\\max} = -\\frac{b}{2a}",
      note: "Chú ý phân biệt Doanh thu và Lợi nhuận (phải trừ giá vốn!)",
    },
    {
      title: "AM-GM 2 & 3 số",
      formula: "ab \\le \\left(\\frac{a+b}{2}\\right)^2; \\quad abc \\le \\left(\\frac{a+b+c}{3}\\right)^3",
      note: "Dùng để tìm max tích khi biết tổng hoặc min tổng khi biết tích",
    },
    {
      title: "Cauchy-Schwarz cộng mẫu",
      formula: "\\frac{x^2}{a} + \\frac{y^2}{b} \\ge \\frac{(x+y)^2}{a+b} \\quad (a, b > 0)",
      note: "Dấu '=' khi $\\frac{x}{a} = \\frac{y}{b}$",
    },
  ],
};

export const problemTypesBai5: ProblemType[] = [
  {
    topic_slug: "bai-5",
    slug: "bai-5-dang-1",
    code: "Dạng 1 (Bài V.1)",
    group_name: "Nhóm A: Bài toán Tối ưu thực tế (Xu hướng GDPT 2018)",
    title: "Tối ưu kinh doanh: Doanh thu / Lợi nhuận lớn nhất (Hàm bậc hai)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2025"],
    keywords: ["doanh thu", "lợi nhuận", "giảm giá", "tăng giá vé", "tối đa", "hàm bậc hai", "GDPT 2018"],
    recognition_signs:
      "Một cửa hàng / rạp chiếu phim / khách sạn đang bán giá $P_0$ với lượng khách $Q_0$. Mỗi lần giảm giá $k$ đồng thì lượng khách tăng $m$ người (hoặc tăng giá thì khách giảm). Tìm giá bán để doanh thu hoặc lợi nhuận lớn nhất.",
    method_steps: [
      "Gọi số lần giảm giá (hoặc số tiền giảm trực tiếp) là $x$ ($x \\ge 0$ và đơn giá mới $> 0$).",
      "Biểu diễn Giá bán mới (hoặc Lãi mỗi sản phẩm mới) và Số lượng bán mới theo $x$.",
      "Lập hàm mục tiêu $L(x) = (\\text{Lãi/SP}) \\times (\\text{Số lượng})$, đưa tam thức bậc hai về dạng $-a(x - x_0)^2 + M \\le M$.",
      "Nếu $x$ phải nguyên (số căn hộ, số đợt tăng nguyên) mà $x_0$ không nguyên, so sánh hai số nguyên kề gần $x_0$ nhất!",
    ],
    traps: [
      "Nhầm LỢI NHUẬN thành DOANH THU (quên trừ giá vốn nhập hàng trước khi nhân với số lượng!).",
      "Quên kiểm tra yêu cầu số nguyên của $x$ khi bài toán nói 'mỗi đợt tăng nguyên 10 nghìn đồng'.",
    ],
    example: {
      prompt:
        "Một cửa hàng nhập bánh trung thu với giá vốn 40 nghìn đồng/chiếc. Nếu bán giá 60 nghìn đồng/chiếc thì mỗi ngày bán được 200 chiếc. Biết rằng cứ giảm giá 1 nghìn đồng/chiếc thì số lượng bán mỗi ngày tăng thêm 20 chiếc. Hỏi cửa hàng nên bán giá bao nhiêu để lợi nhuận mỗi ngày lớn nhất?",
      steps: [
        {
          label: "Bước 1: Chọn ẩn & Biểu diễn hàm lợi nhuận L(x)",
          points: "+0,25đ",
          content:
            "Gọi số tiền giảm giá mỗi chiếc là $x$ (nghìn đồng, $0 \\le x < 20$). Khi đó giá bán mới là $60 - x$, lãi mỗi chiếc là $(60 - x) - 40 = 20 - x$ (nghìn đồng), số bánh bán được là $200 + 20x$ (chiếc).\nLợi nhuận mỗi ngày là: $L(x) = (20 - x)(200 + 20x) = -20x^2 + 200x + 4000$.",
        },
        {
          label: "Bước 2: Nhóm hằng đẳng thức tìm GTLN",
          points: "+0,25đ",
          content:
            "$L(x) = -20(x^2 - 10x + 25) + 4500 = -20(x - 5)^2 + 4500 \\le 4500$. Dấu '=' xảy ra khi $x = 5$ (thỏa mãn $0 \\le x < 20$). Khi đó giá bán là $60 - 5 = 55$ nghìn đồng/chiếc.",
        },
      ],
      conclusion: "Cửa hàng nên bán với giá 55 nghìn đồng/chiếc để đạt lợi nhuận tối đa 4,5 triệu đồng/ngày.",
    },
    practice_exercises: [
      {
        id: "b5-d1-ex1",
        prompt:
          "Một khu chung cư có 50 căn hộ cho thuê. Nếu giá thuê 4 triệu đồng/tháng thì tất cả đều có người thuê; cứ tăng thêm 200 nghìn đồng/tháng thì có thêm 2 căn bị bỏ trống. Tìm giá thuê để tổng doanh thu hàng tháng lớn nhất.",
        hint: "Gọi $x$ là số lần tăng 200 nghìn đồng ($0 \\le x \\le 25$). Doanh thu $T(x) = (4 + 0,2x)(50 - 2x)$.",
        answer: "$x = 2,5 \\Rightarrow$ giá thuê $4,5$ triệu đồng/tháng (nếu $x$ nguyên thì $x=2$ hoặc $x=3$ đều cho $202,4$ triệu).",
      },
    ],
    quiz_prompt:
      "Bán giá 60k (vốn 40k) bán được 200 SP; cứ giảm 1k bán thêm 20 SP. Lập hàm lợi nhuận tìm giá bán tối ưu.",
    quiz_formula_hint: "$L(x) = (20 - x)(200 + 20x) = -20(x-5)^2 + 4500$",
    is_vip: false,
    sort_order: 1,
  },
  {
    topic_slug: "bai-5",
    slug: "bai-5-dang-2",
    code: "Dạng 2 (Bài V.2)",
    group_name: "Nhóm A: Bài toán Tối ưu thực tế (Xu hướng GDPT 2018)",
    title: "Tối ưu Hình học thực tế (Rào vườn, Cắt góc làm hộp, Tiết kiệm vật liệu)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2025"],
    keywords: ["rào vườn", "cắt 4 góc", "hộp không nắp", "thể tích lớn nhất", "diện tích lớn nhất", "tối ưu vật liệu"],
    recognition_signs:
      "Dùng một đoạn lưới dài $L$ để rào khu vườn chữ nhật (có thể tận dụng 1 bức tường có sẵn), hoặc cắt 4 hình vuông cạnh $x$ ở 4 góc tấm tôn để gập thành hộp không nắp có thể tích lớn nhất, hoặc tìm kích thước bể/lon tốn ít vật liệu nhất.",
    method_steps: [
      "Đặt ẩn kích thước $x$ (kèm điều kiện chặt, ví dụ cắt 4 góc tấm bìa $a \\times a$ thì $0 < x < \\frac{a}{2}$).",
      "Biểu diễn diện tích hoặc thể tích theo $x$: với bài cắt góc tấm bìa vuông cạnh $a$ thì $V(x) = x(a - 2x)^2$.",
      "Nhân thêm hằng số để dùng AM-GM 3 số làm triệt tiêu ẩn $x$ trong tổng: $4V(x) = (4x)(a - 2x)(a - 2x) \\le \\left(\\frac{4x + (a - 2x) + (a - 2x)}{3}\\right)^3 = \\frac{8a^3}{27}$!",
    ],
    traps: [
      "Không biết cân bằng hệ số $4x$ với $(a - 2x)$ và $(a - 2x)$ khi dùng AM-GM 3 số, dẫn đến tổng vẫn còn dư ẩn $x$!",
      "Quên kiểm tra $x$ tại dấu '=' có nằm trong miền $(0; \\frac{a}{2})$ hay không.",
    ],
    example: {
      prompt:
        "Từ một tấm bìa hình vuông cạnh $30\\text{ cm}$, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau cạnh $x$ (cm) rồi gập lên thành một chiếc hộp không nắp. Tìm $x$ để thể tích chiếc hộp lớn nhất.",
      steps: [
        {
          label: "Bước 1: Biểu diễn thể tích hộp V(x)",
          points: "+0,25đ",
          content:
            "Điều kiện: $0 < x < 15$. Đáy hộp là hình vuông cạnh $30 - 2x$ (cm), chiều cao là $x$ (cm). Thể tích hộp là:\n$$V(x) = x(30 - 2x)^2 = \\frac{1}{4} \\cdot (4x)(30 - 2x)(30 - 2x).$$",
        },
        {
          label: "Bước 2: Áp dụng BĐT AM-GM cho 3 số dương",
          points: "+0,25đ",
          content:
            "Vì $0 < x < 15$ nên $4x > 0$ và $30 - 2x > 0$. Áp dụng BĐT AM-GM 3 số:\n$$(4x)(30 - 2x)(30 - 2x) \\le \\left(\\frac{4x + (30 - 2x) + (30 - 2x)}{3}\\right)^3 = 20^3 = 8000.$$\nSuy ra $V(x) \\le \\frac{8000}{4} = 2000\\text{ (cm}^3\\text{)}$. Dấu '=' xảy ra khi $4x = 30 - 2x \\Leftrightarrow x = 5$ (TM).",
        },
      ],
      conclusion: "Vậy cần cắt 4 hình vuông cạnh $x = 5\\text{ cm}$ để thể tích hộp lớn nhất bằng $2000\\text{ cm}^3$.",
    },
    practice_exercises: [
      {
        id: "b5-d2-ex1",
        prompt:
          "Bác Bình có $40\\text{ m}$ lưới B40 muốn rào một mảnh vườn hình chữ nhật sát một bức tường thẳng (bức tường làm một cạnh nên chỉ cần rào 3 cạnh). Tìm kích thước mảnh vườn để diện tích lớn nhất.",
        hint: "Gọi 2 cạnh vuông góc tường là $x$, cạnh song song tường là $40 - 2x$. $S = x(40 - 2x) = -2(x - 10)^2 + 200$.",
        answer: "Kích thước $10\\text{ m} \\times 20\\text{ m}$, diện tích lớn nhất $200\\text{ m}^2$.",
      },
    ],
    quiz_prompt:
      "Cắt 4 hình vuông cạnh $x$ ở 4 góc tấm bìa vuông cạnh $a$ gập thành hộp không nắp. Dùng kỹ thuật gì tìm $\\max V = x(a-2x)^2$?",
    quiz_formula_hint: "Viết $4V = (4x)(a-2x)(a-2x)$ rồi dùng AM-GM 3 số $\\Rightarrow$ dấu '=' tại $x = \\frac{a}{6}$",
    is_vip: true,
    sort_order: 2,
  },
  {
    topic_slug: "bai-5",
    slug: "bai-5-dang-3",
    code: "Dạng 3 (Bài V.3)",
    group_name: "Nhóm B: Bất đẳng thức & Cực trị đại số cổ điển",
    title: "Cực trị đại số dùng AM-GM (Cauchy) & Kỹ thuật chọn điểm rơi",
    sub_score: "0,50 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2019", "2021", "2023", "2024"],
    keywords: ["AM-GM", "Cauchy", "chọn điểm rơi", "cực trị đại số", "tách biến", "a + b = k"],
    recognition_signs:
      "Cho các số dương $a, b$ (hoặc $x, y, z$) thỏa mãn điều kiện $a + b \\le k$ hoặc $a \\ge m$, tìm GTNN của biểu thức không đối xứng hoặc có điểm rơi lệch biên như $P = a + \\frac{1}{a}$ với $a \\ge 2$.",
    method_steps: [
      "Bước 1 (Nháp): Dự đoán điểm rơi $(a_0, b_0)$ từ tính đối xứng hoặc biên của điều kiện (ví dụ $a + b \\le 1$ đối xứng $\\Rightarrow a_0 = b_0 = \\frac{1}{2}$; $a \\ge 2 \\Rightarrow a_0 = 2$).",
      "Bước 2: Tách biểu thức thành hai phần: một phần ghép cặp AM-GM sao cho hai số hạng BẰNG NHAU TẠI ĐIỂM RƠI (để không làm hỏng dấu '='), phần dư đánh giá thẳng theo điều kiện biên!",
      "Bước 3: Trình bày sạch sẽ chiều bất đẳng thức và chỉ rõ giá trị biến làm dấu '=' xảy ra.",
    ],
    traps: [
      "Dùng thẳng AM-GM $a + \\frac{1}{a} \\ge 2$ khi đề cho $a \\ge 2$ — SAI DẤU BẰNG vì dấu '=' tại $a = 1$ không thỏa mãn $a \\ge 2$!",
    ],
    example: {
      prompt:
        "Cho $x \\ge 2$. Tìm giá trị nhỏ nhất của biểu thức $P = x + \\frac{1}{x}$.",
      steps: [
        {
          label: "Bước 1: Nháp chọn điểm rơi x = 2 & Tách hệ số",
          points: "+0,25đ",
          content:
            "Dự đoán dấu '=' tại biên $x = 2$. Khi đó $\\frac{1}{x} = \\frac{1}{2}$, cần ghép với $\\alpha x$ sao cho $2\\alpha = \\frac{1}{2} \\Rightarrow \\alpha = \\frac{1}{4}$.\nTách: $P = \\left(\\frac{x}{4} + \\frac{1}{x}\\right) + \\frac{3}{4}x$.",
        },
        {
          label: "Bước 2: Đánh giá AM-GM + Biên & Kết luận",
          points: "+0,25đ",
          content:
            "Áp dụng BĐT AM-GM cho hai số dương: $\\frac{x}{4} + \\frac{1}{x} \\ge 2\\sqrt{\\frac{x}{4} \\cdot \\frac{1}{x}} = 1$. Vì $x \\ge 2$ nên $\\frac{3}{4}x \\ge \\frac{3}{2}$. Cộng vế với vế: $P \\ge 1 + \\frac{3}{2} = \\frac{5}{2}$. Dấu '=' xảy ra khi $x = 2$.",
        },
      ],
      conclusion: "Vậy $\\min P = \\frac{5}{2}$ khi $x = 2$.",
    },
    practice_exercises: [
      {
        id: "b5-d3-ex1",
        prompt:
          "Cho $a, b > 0$ thỏa mãn $a + b \\le 1$. Tìm GTNN của $P = ab + \\frac{1}{ab}$.",
        hint: "Điểm rơi $a = b = \\frac{1}{2} \\Rightarrow ab = \\frac{1}{4}$. Tách $P = \\left(ab + \\frac{1}{16ab}\\right) + \\frac{15}{16ab}$ và dùng $ab \\le \\frac{(a+b)^2}{4} \\le \\frac{1}{4}$.",
        answer: "$\\min P = \\frac{17}{4}$ khi $a = b = \\frac{1}{2}$.",
      },
    ],
    quiz_prompt:
      "Cho $a, b > 0$ và $a + b \\le 1$. Tìm GTNN của $P = ab + \\frac{1}{ab}$. Phải tách $\\frac{1}{ab}$ như thế nào để khớp điểm rơi?",
    quiz_formula_hint: "Điểm rơi $ab = \\frac{1}{4} \\Rightarrow$ tách $\\left(ab + \\frac{1}{16ab}\\right) + \\frac{15}{16ab}$",
    is_vip: true,
    sort_order: 3,
  },
  {
    topic_slug: "bai-5",
    slug: "bai-5-dang-4",
    code: "Dạng 4 (Bài V.4)",
    group_name: "Nhóm B: Bất đẳng thức & Cực trị đại số cổ điển",
    title: "BĐT Cauchy-Schwarz (Bunyakovsky) & Kỹ thuật cộng mẫu Engel",
    sub_score: "0,50 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2018", "2020", "2022", "2024"],
    keywords: ["Bunyakovsky", "Cauchy-Schwarz", "cộng mẫu", "Engel", "phân thức đối xứng", "3 biến"],
    recognition_signs:
      "Tìm GTNN của tổng các phân thức có bình phương trên tử hoặc dạng $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}$, $\\frac{x^2}{y+z} + \\frac{y^2}{z+x} + \\frac{z^2}{x+y}$, hoặc tìm GTLN của tổng các căn bậc hai $\\sqrt{ax+b} + \\sqrt{cy+d}$.",
    method_steps: [
      "Khi gặp tổng phân thức $\\sum \\frac{A_i^2}{B_i}$ ($B_i > 0$): Áp dụng BĐT Cauchy-Schwarz dạng Engel (chứng minh lại nhanh bằng biến đổi tương đương cho 2 phân thức nếu cần thiết trong bài thi THCS!).",
      "Khi gặp tổng căn thức $\\sqrt{A} + \\sqrt{B}$ biết tổng $A + B$ không đổi: Áp dụng $(\\sqrt{A} + \\sqrt{B})^2 \\le 2(A + B)$ (chứng minh ngay bằng $(u - v)^2 \\ge 0 \\Leftrightarrow (u + v)^2 \\le 2(u^2 + v^2)$).",
    ],
    traps: [
      "Ở bậc THCS (thi vào 10 Hà Nội), khi dùng BĐT Bunyakovsky hay Cauchy-Schwarz dạng phân thức, NÊN chứng minh lại trong 2 dòng phụ để không bao giờ bị trừ điểm 'sử dụng BĐT ngoài SGK chưa chứng minh'!",
    ],
    example: {
      prompt:
        "Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Tìm giá trị nhỏ nhất của biểu thức $P = \\frac{a^2}{b + c} + \\frac{b^2}{c + a} + \\frac{c^2}{a + b}$.",
      steps: [
        {
          label: "Bước 1: Ghép AM-GM khử mẫu (không cần viện dẫn BĐT ngoài SGK)",
          points: "+0,25đ",
          content:
            "Áp dụng BĐT AM-GM cho hai số dương:\n$$\\frac{a^2}{b + c} + \\frac{b + c}{4} \\ge 2\\sqrt{\\frac{a^2}{b + c} \\cdot \\frac{b + c}{4}} = a.$$\nTương tự: $\\frac{b^2}{c + a} + \\frac{c + a}{4} \\ge b$ và $\\frac{c^2}{a + b} + \\frac{a + b}{4} \\ge c$.",
        },
        {
          label: "Bước 2: Cộng vế theo vế & Kết luận",
          points: "+0,25đ",
          content:
            "Cộng 3 bất đẳng thức trên vế theo vế:\n$$P + \\frac{2(a + b + c)}{4} \\ge a + b + c \\Rightarrow P \\ge \\frac{a + b + c}{2} = \\frac{3}{2}.$$\nDấu '=' xảy ra khi $a = b = c = 1$.",
        },
      ],
      conclusion: "Vậy $\\min P = \\frac{3}{2}$ đạt được khi $a = b = c = 1$.",
    },
    practice_exercises: [
      {
        id: "b5-d4-ex1",
        prompt:
          "Cho $x, y \\ge 0$ thỏa mãn $x + y = 2$. Tìm GTLN của $Q = \\sqrt{2x + 1} + \\sqrt{2y + 1}$.",
        hint: "Dùng $(u + v)^2 \\le 2(u^2 + v^2) \\Rightarrow Q^2 \\le 2(2x + 1 + 2y + 1) = 12$.",
        answer: "$\\max Q = 2\\sqrt{3}$ khi $x = y = 1$.",
      },
    ],
    quiz_prompt:
      "Cho $a, b, c > 0$ và $a+b+c=3$. Tìm GTNN của $P = \\frac{a^2}{b+c} + \\frac{b^2}{c+a} + \\frac{c^2}{a+b}$ bằng cách không cần dùng BĐT ngoài SGK.",
    quiz_formula_hint: "Ghép AM-GM khử mẫu: $\\frac{a^2}{b+c} + \\frac{b+c}{4} \\ge a$ rồi cộng 3 vế",
    is_vip: true,
    sort_order: 4,
  },
];
