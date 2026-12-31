import type { ProblemType, Topic } from "@/types/math";

export const topicBai1: Topic = {
  slug: "bai-1",
  code: "Bài I",
  title: "Thống kê & Xác suất thực nghiệm",
  subtitle: "16 tiểu dạng chi tiết: 8 dạng Thống kê (TK 1–TK 8) & 8 dạng Xác suất (XS 1–XS 8)",
  score_weight: 1.5,
  time_allocation: "10 phút",
  exam_structure:
    "Bài I chiếm 1,50 điểm (thời gian chuẩn 10 phút) theo cấu trúc GDPT 2018 của Sở GD&ĐT Hà Nội, gồm 2 ý độc lập: Ý 1 (0,75 điểm) – Thống kê (8 dạng TK 1 đến TK 8) và Ý 2 (0,75 điểm) – Xác suất phép thử đồng khả năng (8 dạng XS 1 đến XS 8).",
  sort_order: 1,
  is_published: true,
  theory_sections: [
    {
      id: "bai1-thong-ke",
      title: "1. Kiến thức nền tảng Ý 1 – Thống kê (0,75 điểm)",
      summary: "Thuộc lòng bộ 3 công thức biến đổi qua lại và quy tắc nửa khoảng ghép nhóm [a; b).",
      bullets: [
        "Cỡ mẫu $N$: tổng số giá trị khảo sát, $N = n_1 + n_2 + \\dots + n_k$.",
        "Tần số tương đối: $f_i = \\frac{n_i}{N} \\cdot 100\\% \\Leftrightarrow n_i = N \\cdot f_i \\Leftrightarrow N = \\frac{n_i}{f_i}$.",
        "Quy tắc nửa khoảng $[a; b)$: gồm các giá trị thỏa mãn $a \\le x < b$ (LẤY đầu mút trái $a$, KHÔNG LẤY đầu mút phải $b$).",
        "Tổng tất cả tần số tương đối luôn bằng $100\\%$. Khi trình bày bảng tần số tương đối, BẮT BUỘC viết tường minh phép tính $f_i$ trước khi kẻ bảng.",
      ],
      formulas: [
        {
          label: "Bộ 3 công thức Tần số – Tần số tương đối",
          latex: "f_i = \\frac{n_i}{N} \\cdot 100\\% \\iff n_i = N \\cdot f_i \\iff N = \\frac{n_i}{f_i}",
          note: "Chú ý: chia cho $16\\%$ nghĩa là chia cho $0,16$ (không phải chia $16$!)",
        },
        {
          label: "Biểu đồ hình quạt tròn",
          latex: "\\alpha_i = f_i \\cdot 360^\\circ = \\frac{n_i}{N} \\cdot 360^\\circ",
          note: "Mỗi $1\\%$ ứng với $3,6^\\circ$; tổng góc ở tâm bằng $360^\\circ$",
        },
      ],
    },
    {
      id: "bai1-xac-suat",
      title: "2. Kiến thức nền tảng Ý 2 – Xác suất (0,75 điểm): Mẫu '3 Dòng Vàng' & 5 Tập hợp số",
      summary: "Trình bày đúng 3 dòng chuẩn biểu điểm (0,25đ/dòng) và thuộc lòng 5 tập hợp số học hay hỏi nhất.",
      bullets: [
        "Mẫu '3 Dòng Vàng' ăn trọn 0,75đ: Dòng 1 (+0,25đ): Nêu tổng số kết quả đồng khả năng $n(\\Omega)$ → Dòng 2 (+0,25đ): Liệt kê tường minh tập kết quả thuận lợi trong ngoặc nhọn $\\{\\dots\\}$ và chốt $n(E)$ → Dòng 3 (+0,25đ): Tính $P(E) = \\frac{n(E)}{n(\\Omega)}$ và rút gọn phân số tối giản.",
        "5 tập hợp số phải thuộc: (1) Số nguyên tố $\\{2; 3; 5; 7; 11; 13; 17; 19; 23; 29; \\dots\\}$ ($0, 1$ KHÔNG phải SNT); (2) Số chính phương $\\{1; 4; 9; 16; 25; 36; \\dots\\}$ (nhớ số $1 = 1^2$!); (3) Bội của $k$; (4) Ước của $M$ (tìm theo cặp tích bằng $M$); (5) Chia $k$ dư $r$ (bắt đầu từ chính số dư $r$).",
      ],
      formulas: [
        {
          label: "Công thức xác suất đồng khả năng",
          latex: "P(E) = \\frac{n(E)}{n(\\Omega)} \\quad (0 \\le P(E) \\le 1)",
          note: "Luôn ghi cụm từ khóa 'đồng khả năng' ở dòng đầu tiên",
        },
        {
          label: "Đếm số thẻ liên tiếp từ a đến b",
          latex: "n(\\Omega) = b - a + 1 \\quad \\left(\\text{cách đều } d: \\frac{b-a}{d} + 1\\right)",
          note: "Tuyệt đối không quên $+ 1$!",
        },
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "Tần số & Tần số tương đối",
      formula: "f_i = \\frac{n_i}{N}\\cdot 100\\%, \\quad n_i = N\\cdot f_i, \\quad N = \\frac{n_i}{f_i}",
      note: "Viết rõ phép tính $f_i$ trước khi kẻ bảng; kiểm tra $\\sum f_i = 100\\%$",
    },
    {
      title: "Nửa khoảng ghép nhóm [a; b)",
      formula: "x \\in [a; b) \\iff a \\le x < b",
      note: "Giá trị đúng bằng $b$ xếp sang nhóm $[b; c)$",
    },
    {
      title: "Mẫu 3 dòng vàng Xác suất",
      formula: "P(E) = \\frac{n(E)}{n(\\Omega)}, \\quad n([a;b]) = b - a + 1",
      note: "Nhớ $1$ là số chính phương, KHÔNG phải số nguyên tố",
    },
  ],
};

export const problemTypesBai1: ProblemType[] = [
  // ===================== Ý 1: 8 DẠNG THỐNG KÊ (TK 1 - TK 8) =====================
  {
    topic_slug: "bai-1",
    slug: "bai-1-tk-1",
    code: "Dạng TK 1",
    group_name: "Ý 1: Thống kê – 8 Dạng chi tiết (0,75 điểm)",
    title: "Lập bảng tần số từ dữ liệu thô rời rạc",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025"],
    keywords: ["bảng tần số", "dữ liệu thô", "rời rạc", "đếm tần số", "TK 1"],
    recognition_signs:
      "Đề bài cho một dãy các số liệu rời rạc liệt kê ngẫu nhiên (điểm kiểm tra, cỡ giày, số cuốn sách...) và yêu cầu lập bảng tần số.",
    method_steps: [
      "Liệt kê và sắp xếp tất cả các giá trị khác nhau theo thứ tự tăng dần $x_1 < x_2 < \\dots < x_k$.",
      "Đếm số lần xuất hiện $n_i$ của từng giá trị, bấm máy kiểm tra tổng $\\sum n_i = N$ (bằng đúng số phần tử đề cho).",
      "Kẻ bảng 2 dòng: dòng 1 ghi Giá trị ($x$), dòng 2 ghi Tần số ($n$).",
    ],
    traps: [
      "Đếm sót hoặc đếm trùng phần tử — mẹo: gạch chéo nhẹ bằng bút chì từng số trên đề sau khi đếm và luôn cộng lại kiểm tra $\\sum n_i = N$.",
    ],
    example: {
      prompt:
        "Điểm kiểm tra 15 phút môn Toán của 12 học sinh tổ 1 là: $7; 8; 9; 7; 8; 10; 8; 9; 7; 8; 9; 8$. Hãy lập bảng tần số cho mẫu số liệu trên.",
      steps: [
        {
          label: "Bước 1: Xác định các giá trị khác nhau và đếm tần số",
          points: "+0,50đ",
          content:
            "Các giá trị khác nhau theo thứ tự tăng dần là $7; 8; 9; 10$. Đếm tần số: điểm $7$ có $3$ bạn; điểm $8$ có $5$ bạn; điểm $9$ có $3$ bạn; điểm $10$ có $1$ bạn. Kiểm tra: $3 + 5 + 3 + 1 = 12$ (đúng cỡ mẫu $N = 12$).",
        },
        {
          label: "Bước 2: Kẻ bảng tần số hoàn chỉnh",
          points: "+0,25đ",
          content:
            "Bảng 2 dòng: Điểm ($7 \\mid 8 \\mid 9 \\mid 10$) và Tần số ($3 \\mid 5 \\mid 3 \\mid 1$).",
        },
      ],
      conclusion: "Bảng tần số gồm 4 giá trị $7, 8, 9, 10$ với tần số tương ứng $3, 5, 3, 1$.",
    },
    practice_exercises: [
      {
        id: "b1-tk1-ex1",
        prompt:
          "Số lỗi chính tả trong bài tập làm văn của 10 học sinh: $0; 1; 2; 1; 0; 3; 1; 2; 1; 0$. Lập bảng tần số.",
        hint: "Sắp xếp các giá trị $0, 1, 2, 3$ rồi đếm và kiểm tra tổng bằng 10.",
        answer: "Giá trị $0; 1; 2; 3$ có tần số lần lượt là $3; 4; 2; 1$.",
      },
    ],
    quiz_prompt:
      "Cho dãy điểm của 15 học sinh: $6; 7; 8; 7; 9; 8; 8; 6; 7; 8; 9; 10; 8; 7; 8$. Yêu cầu lập bảng tần số.",
    quiz_formula_hint: "Sắp xếp giá trị tăng dần, đếm $n_i$, kiểm tra $\\sum n_i = N = 15$ rồi kẻ bảng 2 dòng",
    is_vip: false,
    sort_order: 1,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-tk-2",
    code: "Dạng TK 2",
    group_name: "Ý 1: Thống kê – 8 Dạng chi tiết (0,75 điểm)",
    title: "Lập bảng tần số tương đối từ bảng tần số (rời rạc)",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025"],
    keywords: ["tần số tương đối", "rời rạc", "biểu đồ cột", "phần trăm", "TK 2"],
    recognition_signs:
      "Đề bài cho sẵn bảng tần số (hoặc biểu đồ cột) dữ liệu rời rạc, yêu cầu lập bảng tần số tương đối.",
    method_steps: [
      "Tính tổng cỡ mẫu $N = \\sum n_i$.",
      "Viết tường minh từng phép tính $f_i = \\frac{n_i}{N} \\cdot 100\\%$ ra giấy thi (không được điền thẳng vào bảng mà bỏ phép tính).",
      "Kẻ bảng 2 dòng: Giá trị và Tần số tương đối (%), kiểm tra tổng bằng $100\\%$.",
    ],
    traps: [
      "Bỏ bước viết phép tính $f_i$ hoặc quên ghi dấu % trong bảng bị trừ ngay $0,25$ điểm theo biểu điểm Hà Nội!",
    ],
    example: {
      prompt:
        "Số giờ tự học mỗi ngày của 40 học sinh lớp 9A: 1 giờ (6 HS), 2 giờ (14 HS), 3 giờ (12 HS), 4 giờ (8 HS). Lập bảng tần số tương đối.",
      steps: [
        {
          label: "Bước 1: Tính cỡ mẫu và viết tường minh các f_i",
          points: "+0,50đ",
          content:
            "Cỡ mẫu $N = 6 + 14 + 12 + 8 = 40$. Ta có: $f_1 = \\frac{6}{40}\\cdot 100\\% = 15\\%$; $f_2 = \\frac{14}{40}\\cdot 100\\% = 35\\%$; $f_3 = \\frac{12}{40}\\cdot 100\\% = 30\\%$; $f_4 = \\frac{8}{40}\\cdot 100\\% = 20\\%$.",
        },
        {
          label: "Bước 2: Kẻ bảng tần số tương đối",
          points: "+0,25đ",
          content:
            "Số giờ ($1 \\mid 2 \\mid 3 \\mid 4$) — Tần số tương đối ($15\\% \\mid 35\\% \\mid 30\\% \\mid 20\\%$). Kiểm tra tổng $= 100\\%$.",
        },
      ],
      conclusion: "Các tần số tương đối lần lượt là $15\\%; 35\\%; 30\\%; 20\\%$.",
    },
    practice_exercises: [
      {
        id: "b1-tk2-ex1",
        prompt:
          "Số bàn thắng ghi được trong 25 trận đấu: 0 bàn (5 trận), 1 bàn (8 trận), 2 bàn (7 trận), 3 bàn (5 trận). Lập bảng tần số tương đối.",
        hint: "Cỡ mẫu $N = 25$; nhân mỗi tần số với $4\\%$ vì $\\frac{100\\%}{25} = 4\\%$.",
        answer: "$20\\%; 32\\%; 28\\%; 20\\%$.",
      },
    ],
    quiz_prompt:
      "Cho bảng tần số cỡ giày của 50 học sinh (37: 10 HS, 38: 15 HS, 39: 18 HS, 40: 7 HS). Lập bảng tần số tương đối.",
    quiz_formula_hint: "Viết rõ từng phép tính $f_i = \\frac{n_i}{50}\\cdot 100\\%$ trước khi kẻ bảng có ký hiệu %",
    is_vip: false,
    sort_order: 2,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-tk-3",
    code: "Dạng TK 3",
    group_name: "Ý 1: Thống kê – 8 Dạng chi tiết (0,75 điểm)",
    title: "Lập bảng tần số khi biết tần số tương đối (Biểu đồ quạt tròn)",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025"],
    keywords: ["biểu đồ quạt tròn", "tính ngược tần số", "n_i = N * f_i", "TK 3"],
    recognition_signs:
      "Cho tổng cỡ mẫu $N$ và các tỉ lệ % (qua bảng tần số tương đối hoặc biểu đồ hình quạt tròn), yêu cầu lập bảng tần số.",
    method_steps: [
      "Nếu trên biểu đồ quạt tròn bị khuyết 1 tỉ lệ %, lấy $100\\%$ trừ tổng các tỉ lệ đã biết.",
      "Tính số lượng thực tế từng nhóm theo công thức $n_i = N \\cdot f_i$ (viết rõ từng phép nhân ra bài thi).",
      "Kẻ bảng 2 dòng: Nhóm/Giá trị và Tần số ($n$) — ghi số nguyên, KHÔNG ghi dấu %.",
    ],
    traps: [
      "Bảng tần số ghi số lượng thực tế, tuyệt đối không ghi nhầm dấu % vào dòng tần số!",
    ],
    example: {
      prompt:
        "Biểu đồ hình quạt tròn biểu diễn xếp loại học lực của 200 học sinh khối 9: Tốt $35\\%$, Khá $45\\%$, Đạt $18\\%$, còn lại là Chưa đạt. Lập bảng tần số.",
      steps: [
        {
          label: "Bước 1: Tìm % còn thiếu và tính tần số từng loại",
          points: "+0,50đ",
          content:
            "Tỉ lệ Chưa đạt là $100\\% - (35\\% + 45\\% + 18\\%) = 2\\%$.\nSố học sinh từng loại: Tốt $= 200 \\cdot 35\\% = 70$; Khá $= 200 \\cdot 45\\% = 90$; Đạt $= 200 \\cdot 18\\% = 36$; Chưa đạt $= 200 \\cdot 2\\% = 4$.",
        },
        {
          label: "Bước 2: Kẻ bảng tần số & kiểm tra tổng",
          points: "+0,25đ",
          content:
            "Bảng tần số: Tốt ($70$), Khá ($90$), Đạt ($36$), Chưa đạt ($4$). Kiểm tra: $70 + 90 + 36 + 4 = 200$ (đúng cỡ mẫu).",
        },
      ],
      conclusion: "Tần số 4 mức lần lượt là $70; 90; 36; 4$ học sinh.",
    },
    practice_exercises: [
      {
        id: "b1-tk3-ex1",
        prompt:
          "Khảo sát phương tiện đi học của 120 học sinh: Xe đạp $40\\%$, Xe buýt $25\\%$, Đi bộ $20\\%$, Bố mẹ đưa đón $15\\%$. Lập bảng tần số.",
        hint: "Tính $n_i = 120 \\cdot f_i$ cho từng phương tiện.",
        answer: "Xe đạp: 48; Xe buýt: 30; Đi bộ: 24; Bố mẹ đưa đón: 18.",
      },
    ],
    quiz_prompt:
      "Biểu đồ quạt tròn khảo sát 160 học sinh chọn CLB: Toán $25\\%$, Văn $20\\%$, Anh $35\\%$, Tin học (phần còn lại). Lập bảng tần số.",
    quiz_formula_hint: "Tìm phần còn lại $= 100\\% - 80\\% = 20\\%$, rồi tính $n_i = 160 \\cdot f_i$",
    is_vip: false,
    sort_order: 3,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-tk-4",
    code: "Dạng TK 4",
    group_name: "Ý 1: Thống kê – 8 Dạng chi tiết (0,75 điểm)",
    title: "Lập bảng tần số ghép nhóm từ dữ liệu thô [a; b)",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025"],
    keywords: ["ghép nhóm", "nửa khoảng", "[a; b)", "dữ liệu thô", "đầu mút", "TK 4"],
    recognition_signs:
      "Cho dãy 15–25 số liệu (thường có số thập phân như chiều cao, thời gian, điểm thi) và các nửa khoảng $[a; b)$ cho trước.",
    method_steps: [
      "Phân loại từng số liệu theo quy ước chặt $a \\le x < b$ (giá trị đúng bằng $b$ PHẢI xếp sang nhóm kế tiếp $[b; c)$).",
      "Đếm tần số $n_i$ cho từng nhóm, kiểm tra tổng $\\sum n_i = N$.",
      "Kẻ bảng 2 dòng: Nhóm $[a; b)$ và Tần số $n_i$.",
    ],
    traps: [
      "Lỗi hay gặp nhất: xếp nhầm giá trị đúng bằng đầu mút phải $b$ vào nhóm đứng trước $[a; b)$ thay vì nhóm sau $[b; c)$!",
    ],
    example: {
      prompt:
        "Điểm thi thử Toán của 10 học sinh: $6; 7; 7,5; 8; 8; 8,5; 9; 6,5; 7; 8$. Hãy lập bảng tần số ghép nhóm theo các nửa khoảng $[6; 7), [7; 8), [8; 9), [9; 10)$.",
      steps: [
        {
          label: "Bước 1: Lọc số liệu theo đúng quy ước a ≤ x < b",
          points: "+0,50đ",
          content:
            "• $[6; 7)$: gồm $6; 6,5 \\Rightarrow n_1 = 2$.\n• $[7; 8)$: gồm $7; 7; 7,5 \\Rightarrow n_2 = 3$.\n• $[8; 9)$: gồm $8; 8; 8; 8,5 \\Rightarrow n_3 = 4$ (chú ý $8$ thuộc nhóm này!).\n• $[9; 10)$: gồm $9 \\Rightarrow n_4 = 1$. Tổng $2+3+4+1 = 10$.",
        },
        {
          label: "Bước 2: Trình bày bảng tần số ghép nhóm",
          points: "+0,25đ",
          content:
            "Nhóm ($[6;7) \\mid [7;8) \\mid [8;9) \\mid [9;10)$) — Tần số ($2 \\mid 3 \\mid 4 \\mid 1$).",
        },
      ],
      conclusion: "Tần số 4 nhóm lần lượt là $2; 3; 4; 1$.",
    },
    practice_exercises: [
      {
        id: "b1-tk4-ex1",
        prompt:
          "Chiều cao (cm) của 12 cây giống: $10; 12; 14; 15; 15; 17; 18; 20; 21; 22; 16; 19$. Ghép thành 3 nhóm $[10; 15), [15; 20), [20; 25)$.",
        hint: "Chú ý giá trị $15$ thuộc $[15; 20)$ và $20$ thuộc $[20; 25)$.",
        answer: "Tần số 3 nhóm lần lượt là $3; 6; 3$.",
      },
    ],
    quiz_prompt:
      "Cho dãy 20 số liệu thập phân và yêu cầu lập bảng tần số ghép nhóm với các nửa khoảng $[5; 6), [6; 7), [7; 8), [8; 9)$. Điểm $7,0$ xếp vào nhóm nào?",
    quiz_formula_hint: "Quy ước $a \\le x < b \\Rightarrow$ giá trị $7,0$ thuộc nhóm $[7; 8)$",
    is_vip: false,
    sort_order: 4,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-tk-5",
    code: "Dạng TK 5",
    group_name: "Ý 1: Thống kê – 8 Dạng chi tiết (0,75 điểm)",
    title: "Lập bảng tần số tương đối ghép nhóm (Hay thi nhất Hà Nội)",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025", "2026"],
    keywords: ["tần số tương đối ghép nhóm", "hay thi nhất", "đề chính thức 2025", "biểu đồ ghép nhóm", "TK 5"],
    recognition_signs:
      "Cho bảng tần số ghép nhóm hoặc biểu đồ cột ghép nhóm, yêu cầu xác định tần số / lập bảng tần số tương đối ghép nhóm (đã ra trực tiếp trong Đề chính thức Hà Nội 08/06/2025!).",
    method_steps: [
      "Tính cỡ mẫu $N = \\sum n_i$ (hoặc ghi rõ cỡ mẫu $N$ đề đã cho).",
      "Viết tường minh phép tính $f_i = \\frac{n_i}{N} \\cdot 100\\%$ cho từng nửa khoảng $[a; b)$.",
      "Kẻ bảng 2 dòng: Nhóm $[a; b)$ và Tần số tương đối (%), bấm máy kiểm tra tổng bằng $100\\%$.",
    ],
    traps: [
      "Bấm máy quên làm tròn theo chữ số thập phân đề yêu cầu, hoặc quên kiểm tra tổng các $f_i$ đã đúng $100\\%$ chưa.",
    ],
    example: {
      prompt:
        "Thời gian chạy bền (phút) của 20 học sinh: $[6; 7)$ có 3 HS; $[7; 8)$ có 7 HS; $[8; 9)$ có 6 HS; $[9; 10)$ có 4 HS. Lập bảng tần số tương đối ghép nhóm.",
      steps: [
        {
          label: "Bước 1: Tính cỡ mẫu & Tần số tương đối từng nhóm",
          points: "+0,50đ",
          content:
            "Cỡ mẫu $N = 3 + 7 + 6 + 4 = 20$.\n$f_1 = \\frac{3}{20}\\cdot 100\\% = 15\\%$; $f_2 = \\frac{7}{20}\\cdot 100\\% = 35\\%$; $f_3 = \\frac{6}{20}\\cdot 100\\% = 30\\%$; $f_4 = \\frac{4}{20}\\cdot 100\\% = 20\\%$.",
        },
        {
          label: "Bước 2: Kẻ bảng tần số tương đối ghép nhóm",
          points: "+0,25đ",
          content:
            "Nhóm ($[6;7) \\mid [7;8) \\mid [8;9) \\mid [9;10)$) — Tần số tương đối ($15\\% \\mid 35\\% \\mid 30\\% \\mid 20\\%$). Tổng $= 100\\%$.",
        },
      ],
      conclusion: "Tần số tương đối ghép nhóm lần lượt là $15\\%; 35\\%; 30\\%; 20\\%$.",
    },
    practice_exercises: [
      {
        id: "b1-tk5-ex1",
        prompt:
          "[Đề chính thức Hà Nội 08/06/2025] Khảo sát 300 học sinh lớp 9 về thời gian tự học mỗi tuần (giờ): $[0;4)$ có 17 HS; $[4;8)$ có 72 HS; $[8;12)$ có 94 HS; $[12;16)$ có 75 HS; $[16;20)$ có 42 HS. Xác định tần số và tần số tương đối của nhóm $[12; 16)$.",
        hint: "Tần số là $75$, cỡ mẫu $N = 300 \\Rightarrow f = \\frac{75}{300}\\cdot 100\\%$.",
        answer: "Tần số là $75$; tần số tương đối của nhóm $[12; 16)$ là $25\\%$.",
        source: "Đề chính thức Hà Nội 2025",
      },
    ],
    quiz_prompt:
      "Cho bảng tần số ghép nhóm thời gian tự học của 300 học sinh lớp 9 (nhóm $[12;16)$ có 75 HS). Yêu cầu lập bảng tần số tương đối ghép nhóm.",
    quiz_formula_hint: "Viết phép tính $f_i = \\frac{n_i}{N}\\cdot 100\\%$ cho từng nhóm rồi kiểm tra $\\sum f_i = 100\\%$",
    is_vip: false,
    sort_order: 5,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-tk-6",
    code: "Dạng TK 6",
    group_name: "Ý 1: Thống kê – 8 Dạng chi tiết (0,75 điểm)",
    title: "Lập bảng tần số ghép nhóm khi biết tần số tương đối",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025", "2026"],
    keywords: ["biểu đồ cột phần trăm", "tần số ghép nhóm", "tính ngược", "TK 6"],
    recognition_signs:
      "Cho biểu đồ cột phần trăm (%) hoặc bảng tần số tương đối ghép nhóm kèm cỡ mẫu $N$, yêu cầu lập lại bảng tần số ghép nhóm.",
    method_steps: [
      "Đọc chính xác giá trị $f_i$ (%) của từng nửa khoảng $[a; b)$ trên bảng hoặc đỉnh cột biểu đồ.",
      "Áp dụng công thức ngược $n_i = N \\cdot f_i$ để tính số lượng từng nhóm.",
      "Kẻ bảng tần số ghép nhóm và kiểm tra tổng $\\sum n_i = N$.",
    ],
    traps: [
      "Đọc nhầm chiều cao cột trên biểu đồ ghép nhóm hoặc quên kiểm tra $\\sum n_i = N$.",
    ],
    example: {
      prompt:
        "Khảo sát cân nặng của 50 học sinh thu được bảng tần số tương đối ghép nhóm: $[40; 45)$ là $16\\%$; $[45; 50)$ là $34\\%$; $[50; 55)$ là $30\\%$; $[55; 60)$ là $20\\%$. Lập bảng tần số ghép nhóm.",
      steps: [
        {
          label: "Bước 1: Tính tần số n_i = N · f_i cho từng nhóm",
          points: "+0,50đ",
          content:
            "$n_1 = 50 \\cdot 16\\% = 8$; $n_2 = 50 \\cdot 34\\% = 17$; $n_3 = 50 \\cdot 30\\% = 15$; $n_4 = 50 \\cdot 20\\% = 10$.",
        },
        {
          label: "Bước 2: Kẻ bảng & kiểm tra tổng",
          points: "+0,25đ",
          content:
            "Kiểm tra $8 + 17 + 15 + 10 = 50$ (đúng cỡ mẫu). Kẻ bảng 2 dòng Nhóm và Tần số ($8 \\mid 17 \\mid 15 \\mid 10$).",
        },
      ],
      conclusion: "Tần số 4 nhóm lần lượt là $8; 17; 15; 10$ học sinh.",
    },
    practice_exercises: [
      {
        id: "b1-tk6-ex1",
        prompt:
          "Biểu đồ cột tần số tương đối ghép nhóm điểm thi của 80 học sinh: $[5;6)$: $10\\%$; $[6;7)$: $25\\%$; $[7;8)$: $40\\%$; $[8;9)$: $20\\%$; $[9;10)$: $5\\%$. Lập bảng tần số ghép nhóm.",
        hint: "Tính $n_i = 80 \\cdot f_i$.",
        answer: "$8; 20; 32; 16; 4$ học sinh.",
      },
    ],
    quiz_prompt:
      "Cho biểu đồ cột phần trăm (%) thời gian đọc sách của 60 học sinh theo các nửa khoảng $[0;2), [2;4), [4;6)$. Lập bảng tần số ghép nhóm.",
    quiz_formula_hint: "Đọc $f_i$ từng nhóm rồi tính $n_i = N \\cdot f_i$, kiểm tra $\\sum n_i = N$",
    is_vip: false,
    sort_order: 6,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-tk-7",
    code: "Dạng TK 7",
    group_name: "Ý 1: Thống kê – 8 Dạng chi tiết (0,75 điểm)",
    title: "Tìm tần số ẩn (m, x) hoặc tìm cỡ mẫu N khi biết 1 nhóm",
    sub_score: "0,75 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025", "2026"],
    keywords: ["tìm ẩn m", "tìm cỡ mẫu N", "khuyết ô", "chia cho phần trăm", "TK 7"],
    recognition_signs:
      "Bảng thống kê bị khuyết 1 ô tần số $m, x$ (đã biết $N$); HOẶC chưa cho cỡ mẫu $N$ mà chỉ cho 1 nhóm biết cả tần số $n_1$ lẫn tần số tương đối $f_1$.",
    method_steps: [
      "Tìm ẩn tần số $m$ khi biết cỡ mẫu $N$: $m = N - \\sum n_{\\text{đã biết}}$.",
      "Tìm cỡ mẫu $N$ khi biết một cặp $(n_1, f_1)$: $N = \\frac{n_1}{f_1}$ (ví dụ $24$ HS chiếm $16\\% \\Rightarrow N = 24 : 16\\% = 24 : 0,16 = 150$).",
      "Sau khi tìm được $N$, tính tiếp các ô còn lại như bình thường.",
    ],
    traps: [
      "Nhầm phép chia cho phần trăm: viết $24 : 16 = 1,5$ thay vì $24 : 0,16 = 150$!",
    ],
    example: {
      prompt:
        "Trong một cuộc khảo sát về thể thao của khối 9, nhóm học sinh thích Bóng đá có $24$ em và chiếm $16\\%$ tổng số học sinh được khảo sát. Tính tổng số học sinh được khảo sát và số học sinh thích Cầu lông biết nhóm này chiếm $30\\%$.",
      steps: [
        {
          label: "Bước 1: Tính cỡ mẫu N = n₁ / f₁",
          points: "+0,50đ",
          content:
            "Tổng số học sinh được khảo sát là: $N = \\frac{24}{16\\%} = \\frac{24}{0,16} = 150$ (học sinh).",
        },
        {
          label: "Bước 2: Tính số học sinh thích Cầu lông",
          points: "+0,25đ",
          content:
            "Số học sinh thích Cầu lông là: $n_2 = 150 \\cdot 30\\% = 45$ (học sinh).",
        },
      ],
      conclusion: "Tổng số học sinh khảo sát là $150$ em; nhóm Cầu lông có $45$ em.",
    },
    practice_exercises: [
      {
        id: "b1-tk7-ex1",
        prompt:
          "Bảng tần số của 40 học sinh gồm 4 nhóm có tần số lần lượt là $6; m; 15; 9$. Tìm $m$ và tính tần số tương đối của nhóm đó.",
        hint: "$m = 40 - (6 + 15 + 9) = 10$.",
        answer: "$m = 10$, tần số tương đối $25\\%$.",
      },
    ],
    quiz_prompt:
      "Nhóm $[8;10)$ có 36 học sinh chiếm $24\\%$ tổng số học sinh dự thi. Tính tổng số học sinh dự thi $N$.",
    quiz_formula_hint: "$N = \\frac{n_1}{f_1} = \\frac{36}{0,24} = 150$ (không chia nhầm cho $24$!)",
    is_vip: false,
    sort_order: 7,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-tk-8",
    code: "Dạng TK 8",
    group_name: "Ý 1: Thống kê – 8 Dạng chi tiết (0,75 điểm)",
    title: "Trả lời câu hỏi phụ sau bảng ('Từ X trở lên', 'Dưới X')",
    sub_score: "0,25 – 0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2025", "2026"],
    keywords: ["từ X trở lên", "dưới X", "câu hỏi phụ", "số lượng", "tỉ lệ phần trăm", "TK 8"],
    recognition_signs:
      "Câu chốt 0,25đ cuối Ý 1 hỏi số lượng hoặc tỉ lệ % của 2–3 nhóm liên tiếp (ví dụ: 'có bao nhiêu học sinh đạt từ 8 điểm trở lên', 'tỉ lệ học sinh chạy dưới 7 phút').",
    method_steps: [
      "Đọc thật kỹ đơn vị đề hỏi: Hỏi 'bao nhiêu học sinh' $\\Rightarrow$ cộng tần số $n_i$; Hỏi 'bao nhiêu phần trăm / tỉ lệ' $\\Rightarrow$ cộng tần số tương đối $f_i$ (hoặc lấy tổng $n_i$ chia cho $N$ rồi nhân $100\\%$).",
      "'Từ $X$ trở lên': lấy từ nhóm $[X; \\dots)$ trở về cuối bảng.",
      "'Dưới $X$': lấy tất cả các nhóm đứng trước $[X; \\dots)$.",
    ],
    traps: [
      "Đọc nhầm câu hỏi về 'số lượng' sang 'tỉ lệ %' hoặc ngược lại — rất hay mất 0,25đ câu chốt!",
    ],
    example: {
      prompt:
        "Từ bảng điểm của 40 học sinh: $[5;6)$: 4 HS ($10\\%$); $[6;7)$: 10 HS ($25\\%$); $[7;8)$: 14 HS ($35\\%$); $[8;9)$: 8 HS ($20\\%$); $[9;10)$: 4 HS ($10\\%$). Tính số học sinh đạt điểm dưới 7 và tỉ lệ học sinh đạt từ 8 điểm trở lên.",
      steps: [
        {
          label: "Bước 1: Tính số học sinh đạt dưới 7 điểm",
          points: "+0,25đ",
          content:
            "Các nhóm dưới 7 điểm là $[5;6)$ và $[6;7)$. Số học sinh tương ứng là: $4 + 10 = 14$ (học sinh).",
        },
        {
          label: "Bước 2: Tính tỉ lệ học sinh đạt từ 8 điểm trở lên",
          points: "+0,25đ",
          content:
            "Các nhóm từ 8 điểm trở lên là $[8;9)$ và $[9;10)$. Tỉ lệ tương ứng là: $20\\% + 10\\% = 30\\%$.",
        },
      ],
      conclusion: "Có 14 học sinh đạt dưới 7 điểm và $30\\%$ học sinh đạt từ 8 điểm trở lên.",
    },
    practice_exercises: [
      {
        id: "b1-tk8-ex1",
        prompt:
          "Từ bảng thời gian tự học (giờ/tuần): $[0;4)$: $10\\%$, $[4;8)$: $25\\%$, $[8;12)$: $35\\%$, $[12;16)$: $20\\%$, $[16;20)$: $10\\%$. Tính tỉ lệ học sinh tự học từ 8 giờ trở lên.",
        hint: "Cộng 3 nhóm $[8;12), [12;16), [16;20)$.",
        answer: "$35\\% + 20\\% + 10\\% = 65\\%$.",
      },
    ],
    quiz_prompt:
      "Cho bảng tần số ghép nhóm $[5;6), [6;7), [7;8), [8;9), [9;10)$. Để tìm tỉ lệ % học sinh đạt 'từ 7 trở lên', ta cộng các nhóm nào?",
    quiz_formula_hint: "Cộng tần số tương đối $f_i$ từ nhóm $[7;8)$ về cuối; nếu hỏi 'số học sinh' thì cộng $n_i$",
    is_vip: false,
    sort_order: 8,
  },

  // ===================== Ý 2: 8 DẠNG XÁC SUẤT (XS 1 - XS 8) =====================
  {
    topic_slug: "bai-1",
    slug: "bai-1-xs-1",
    code: "Dạng XS 1",
    group_name: "Ý 2: Xác suất – 8 Dạng chi tiết (0,75 điểm)",
    title: "Rút 1 thẻ đánh số 1 đến n (Tính chất số học đơn)",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025", "2026"],
    keywords: ["rút 1 thẻ", "số nguyên tố", "số chính phương", "chia hết", "ước", "chia có dư", "XS 1"],
    recognition_signs:
      "Hộp có $n$ thẻ đánh số từ $1$ đến $n$, rút ngẫu nhiên 1 thẻ và hỏi 1 tính chất số học đơn (số nguyên tố, chính phương, ước, bội, chia $k$ dư $r$).",
    method_steps: [
      "Dòng 1 (+0,25đ): Khẳng định không gian mẫu có $n(\\Omega) = n$ kết quả đồng khả năng.",
      "Dòng 2 (+0,25đ): Dò lần lượt từ $1$ đến $n$, liệt kê tường minh các kết quả thuận lợi trong $\\{\\dots\\}$ rồi chốt $n(E)$.",
      "Dòng 3 (+0,25đ): Tính $P(E) = \\frac{n(E)}{n}$ và rút gọn phân số tối giản.",
    ],
    traps: [
      "Quên số $1$ là số chính phương ($1 = 1^2$), hoặc nhầm số $1$ là số nguyên tố (SAI!), hoặc quên số đầu tiên $r$ khi đếm số chia $k$ dư $r$ (ví dụ chia 4 dư 1 bắt đầu từ $1, 5, 9, \\dots$).",
    ],
    example: {
      prompt:
        "[Đề chính thức Hà Nội 08/06/2025] Một hộp có 8 chiếc thẻ cùng loại, mỗi thẻ ghi một trong các số $1, 2, 3, 4, 5, 6, 7, 8$; hai thẻ khác nhau ghi hai số khác nhau. Rút ngẫu nhiên một thẻ trong hộp. Tính xác suất của biến cố $A$: 'Số ghi trên thẻ rút được là một số chia hết cho 3'.",
      steps: [
        {
          label: "Bước 1: Xác định không gian mẫu đồng khả năng",
          points: "+0,25đ",
          content:
            "Không gian mẫu $\\Omega = \\{1; 2; 3; 4; 5; 6; 7; 8\\}$ có $n(\\Omega) = 8$ kết quả đồng khả năng.",
        },
        {
          label: "Bước 2: Liệt kê kết quả thuận lợi cho biến cố A",
          points: "+0,25đ",
          content:
            "Các kết quả thuận lợi cho biến cố $A$ (chia hết cho 3) là $\\{3; 6\\} \\Rightarrow n(A) = 2$.",
        },
        {
          label: "Bước 3: Tính xác suất & Rút gọn",
          points: "+0,25đ",
          content: "Xác suất của biến cố $A$ là $P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{2}{8} = \\frac{1}{4}$.",
        },
      ],
      conclusion: "Vậy $P(A) = \\frac{1}{4}$ (hay $0,25$).",
    },
    practice_exercises: [
      {
        id: "b1-xs1-ex1",
        prompt:
          "Hộp có 20 thẻ đánh số $1$ đến $20$. Rút ngẫu nhiên 1 thẻ. Tính xác suất để số trên thẻ là số chính phương.",
        hint: "Đừng quên số $1 = 1^2$! Tập thuận lợi là $\\{1; 4; 9; 16\\}$.",
        answer: "$n(E) = 4 \\Rightarrow P(E) = \\frac{4}{20} = \\frac{1}{5}$.",
      },
    ],
    quiz_prompt:
      "Rút ngẫu nhiên 1 thẻ từ hộp 20 thẻ đánh số $1$ đến $20$. Tính xác suất để số trên thẻ là số chia 5 dư 2.",
    quiz_formula_hint: "Nhớ bắt đầu từ chính số dư $r = 2$: $\\{2; 7; 12; 17\\} \\Rightarrow P = \\frac{4}{20} = \\frac{1}{5}$",
    is_vip: false,
    sort_order: 9,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-xs-2",
    code: "Dạng XS 2",
    group_name: "Ý 2: Xác suất – 8 Dạng chi tiết (0,75 điểm)",
    title: "Rút 1 thẻ mệnh đề ghép 'HOẶC' và 'VÀ'",
    sub_score: "0,75 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025", "2026"],
    keywords: ["hoặc", "và", "vừa vừa", "hợp", "giao", "trùng lặp", "XS 2"],
    recognition_signs:
      "Biến cố chứa từ nối 'hoặc' (phép hợp) hay 'và' / 'vừa... vừa...' (phép giao) của hai tính chất số học.",
    method_steps: [
      "Nháp liệt kê riêng tập $A$ (tính chất 1) và tập $B$ (tính chất 2).",
      "Nếu gặp chữ 'HOẶC': Gộp tất cả phần tử của $A$ và $B$, nhưng mỗi phần tử trùng CHỈ VIẾT 1 LẦN.",
      "Nếu gặp chữ 'VÀ' / 'vừa... vừa...': Chỉ lấy các phần tử xuất hiện đồng thời ở cả $A$ lẫn $B$.",
    ],
    traps: [
      "Đếm lặp phần tử giao khi làm câu 'HOẶC' (ví dụ số $9$ vừa chia hết cho $3$ vừa là số chính phương — cộng $n(A) + n(B)$ mà quên trừ phần trùng!).",
    ],
    example: {
      prompt:
        "Hộp có 12 thẻ đánh số từ $1$ đến $12$. Rút ngẫu nhiên 1 thẻ. Tính xác suất để số ghi trên thẻ chia hết cho $3$ HOẶC là số chính phương.",
      steps: [
        {
          label: "Bước 1: Không gian mẫu",
          points: "+0,25đ",
          content: "Có $n(\\Omega) = 12$ kết quả đồng khả năng.",
        },
        {
          label: "Bước 2: Gộp 2 tập và loại phần tử trùng",
          points: "+0,25đ",
          content:
            "Số chia hết cho 3: $\\{3; 6; 9; 12\\}$. Số chính phương: $\\{1; 4; 9\\}$. Hợp hai tập (số $9$ chỉ tính 1 lần): $E = \\{1; 3; 4; 6; 9; 12\\} \\Rightarrow n(E) = 6$.",
        },
        {
          label: "Bước 3: Tính xác suất",
          points: "+0,25đ",
          content: "$P(E) = \\frac{6}{12} = \\frac{1}{2}$.",
        },
      ],
      conclusion: "Vậy xác suất cần tìm là $\\frac{1}{2}$.",
    },
    practice_exercises: [
      {
        id: "b1-xs2-ex1",
        prompt:
          "Hộp có 20 thẻ đánh số $1$ đến $20$. Rút 1 thẻ. Tính xác suất để số trên thẻ vừa là số chẵn vừa chia hết cho $3$.",
        hint: "Vừa chẵn vừa chia hết cho 3 là bội của 6: $\\{6; 12; 18\\}$.",
        answer: "$P = \\frac{3}{20}$.",
      },
    ],
    quiz_prompt:
      "Rút 1 thẻ từ $1$ đến $15$. Tính xác suất để số trên thẻ chia hết cho $3$ HOẶC là số chính phương.",
    quiz_formula_hint: "Gộp 2 tập nhưng chỉ đếm số trùng ($9$) ĐÚNG 1 LẦN",
    is_vip: false,
    sort_order: 10,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-xs-3",
    code: "Dạng XS 3",
    group_name: "Ý 2: Xác suất – 8 Dạng chi tiết (0,75 điểm)",
    title: "Thẻ đánh số liên tiếp từ a đến b (a > 1)",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025"],
    keywords: ["từ a đến b", "b - a + 1", "cách đều", "không bắt đầu từ 1", "XS 3"],
    recognition_signs:
      "Thẻ đánh số liên tiếp từ $a$ đến $b$ với $a > 1$ (ví dụ từ $10$ đến $35$, hoặc từ $15$ đến $45$), hoặc dãy số chẵn/lẻ cách đều $d$.",
    method_steps: [
      "Tính tổng số thẻ theo công thức chuẩn: $n(\\Omega) = b - a + 1$ (nếu cách đều $d$: $n(\\Omega) = \\frac{b - a}{d} + 1$).",
      "Chỉ lọc các số thỏa mãn tính chất nằm trong đoạn $[a; b]$, liệt kê rõ trong $\\{\\dots\\}$.",
      "Tính $P(E) = \\frac{n(E)}{n(\\Omega)}$ và rút gọn.",
    ],
    traps: [
      "Sai lầm kinh điển: lấy $b - a$ mà QUÊN $+ 1$ (ví dụ từ $10$ đến $35$ có $26$ thẻ chứ không phải $25$), dẫn tới sai toàn bộ mẫu số!",
    ],
    example: {
      prompt:
        "Một hộp chứa các thẻ được đánh số liên tiếp từ $10$ đến $35$. Rút ngẫu nhiên 1 thẻ. Tính xác suất để số trên thẻ chia hết cho $5$.",
      steps: [
        {
          label: "Bước 1: Tính đúng số phần tử không gian mẫu",
          points: "+0,25đ",
          content:
            "Số thẻ trong hộp là $n(\\Omega) = 35 - 10 + 1 = 26$ (các kết quả đồng khả năng).",
        },
        {
          label: "Bước 2: Liệt kê các số chia hết cho 5 trong [10; 35]",
          points: "+0,25đ",
          content:
            "Tập kết quả thuận lợi: $E = \\{10; 15; 20; 25; 30; 35\\} \\Rightarrow n(E) = 6$.",
        },
        {
          label: "Bước 3: Tính xác suất",
          points: "+0,25đ",
          content: "$P(E) = \\frac{6}{26} = \\frac{3}{13}$.",
        },
      ],
      conclusion: "Vậy xác suất cần tìm là $\\frac{3}{13}$.",
    },
    practice_exercises: [
      {
        id: "b1-xs3-ex1",
        prompt:
          "Hộp có các thẻ ghi số tự nhiên liên tiếp từ $15$ đến $45$. Rút ngẫu nhiên 1 thẻ. Tính xác suất để số trên thẻ là số nguyên tố.",
        hint: "$n(\\Omega) = 45 - 15 + 1 = 31$. Các SNT trong $[15; 45]$: $17, 19, 23, 29, 31, 37, 41, 43$.",
        answer: "$P = \\frac{8}{31}$.",
      },
    ],
    quiz_prompt:
      "Thẻ đánh số liên tiếp từ $12$ đến $40$. Hỏi không gian mẫu $n(\\Omega)$ bằng bao nhiêu?",
    quiz_formula_hint: "$n(\\Omega) = b - a + 1 = 40 - 12 + 1 = 29$ (tuyệt đối không quên $+1$!)",
    is_vip: false,
    sort_order: 11,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-xs-4",
    code: "Dạng XS 4",
    group_name: "Ý 2: Xác suất – 8 Dạng chi tiết (0,75 điểm)",
    title: "Lập số tự nhiên 2 chữ số (Có thể chứa chữ số 0)",
    sub_score: "0,75 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025", "2026"],
    keywords: ["lập số", "hai chữ số", "chữ số 0", "khác nhau", "hàng chục", "XS 4"],
    recognition_signs:
      "Từ một tập chữ số cho trước (ví dụ $\\{0; 1; 2; 3\\}$) ghép thành số tự nhiên có 2 chữ số ('khác nhau' hoặc 'bất kỳ'), rồi chọn ngẫu nhiên 1 số tính xác suất.",
    method_steps: [
      "Luôn đặt điều kiện chữ số hàng chục $a \\ne 0$ (số $01, 02$ KHÔNG phải số có 2 chữ số!).",
      "Nếu đề nói 'hai chữ số khác nhau': loại các số lặp như $11, 22, 33$. Chú ý $12$ và $21$ là 2 kết quả khác nhau.",
      "Liệt kê theo hàng chục tăng dần để không bỏ sót, chốt $n(\\Omega)$, lọc $n(E)$ và tính $P(E)$.",
    ],
    traps: [
      "Quên loại chữ số $0$ ở hàng chục, hoặc quên loại các số lặp $11, 22$ khi đề có chữ 'hai chữ số khác nhau'!",
    ],
    example: {
      prompt:
        "Từ các chữ số $0; 1; 2; 3$, viết ngẫu nhiên một số tự nhiên có hai chữ số khác nhau. Tính xác suất để số viết được là số chẵn.",
      steps: [
        {
          label: "Bước 1: Liệt kê không gian mẫu (hàng chục ≠ 0, khác nhau)",
          points: "+0,25đ",
          content:
            "$\\Omega = \\{10; 12; 13; 20; 21; 23; 30; 31; 32\\} \\Rightarrow n(\\Omega) = 9$ kết quả đồng khả năng.",
        },
        {
          label: "Bước 2: Lọc các số chẵn",
          points: "+0,25đ",
          content:
            "Các số chẵn (tận cùng là $0$ hoặc $2$): $E = \\{10; 12; 20; 30; 32\\} \\Rightarrow n(E) = 5$.",
        },
        {
          label: "Bước 3: Tính xác suất",
          points: "+0,25đ",
          content: "$P(E) = \\frac{5}{9}$.",
        },
      ],
      conclusion: "Vậy xác suất cần tìm là $\\frac{5}{9}$.",
    },
    practice_exercises: [
      {
        id: "b1-xs4-ex1",
        prompt:
          "Từ tập chữ số $\\{1; 2; 3; 4\\}$ viết ngẫu nhiên một số có 2 chữ số (không nhất thiết khác nhau). Tính xác suất để số đó chia hết cho 5? Hoặc tính xác suất để tổng 2 chữ số bằng 5.",
        hint: "Có $4 \\times 4 = 16$ số. Tổng bằng 5: $\\{14; 23; 32; 41\\}$.",
        answer: "$P = \\frac{4}{16} = \\frac{1}{4}$.",
      },
    ],
    quiz_prompt:
      "Từ các chữ số $0; 1; 2; 3$ lập ngẫu nhiên một số tự nhiên có 2 chữ số khác nhau. Không gian mẫu có bao nhiêu phần tử?",
    quiz_formula_hint: "Hàng chục có 3 cách (khác 0), hàng đơn vị có 3 cách $\\Rightarrow n(\\Omega) = 3 \\times 3 = 9$",
    is_vip: false,
    sort_order: 12,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-xs-5",
    code: "Dạng XS 5",
    group_name: "Ý 2: Xác suất – 8 Dạng chi tiết (0,75 điểm)",
    title: "Gieo 2 xúc xắc / Tung đồng xu (CÓ THỨ TỰ)",
    sub_score: "0,75 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025", "2026"],
    keywords: ["2 xúc xắc", "đồng xu", "có thứ tự", "n = 36", "tổng số chấm", "XS 5"],
    recognition_signs:
      "Gieo đồng thời 2 con xúc xắc (hoặc 1 con xúc xắc 2 lần liên tiếp), hoặc tung 2–3 đồng xu cân đối đồng chất.",
    method_steps: [
      "2 xúc xắc: viết cặp có thứ tự $(a; b)$ với $n(\\Omega) = 6 \\times 6 = 36$; nhớ $(2; 5)$ và $(5; 2)$ là 2 kết quả KHÁC NHAU.",
      "2 đồng xu: $n(\\Omega) = 4$ ($SS, SN, NS, NN$); 3 đồng xu: $n(\\Omega) = 8$.",
      "Liệt kê đủ các cặp thuận lợi theo thứ tự tăng của $a$ rồi tính $P(E) = \\frac{n(E)}{n(\\Omega)}$.",
    ],
    traps: [
      "Hay đếm sót cặp đảo ngược $(b; a)$ khi tính tổng hoặc hiệu số chấm trên 2 xúc xắc!",
    ],
    example: {
      prompt:
        "Gieo đồng thời hai con xúc xắc cân đối đồng chất (một đỏ, một xanh). Tính xác suất của biến cố $B$: 'Tổng số chấm trên hai con xúc xắc bằng 8'.",
      steps: [
        {
          label: "Bước 1: Không gian mẫu",
          points: "+0,25đ",
          content: "Mỗi kết quả là cặp $(a; b)$ với $a, b \\in \\{1..6\\} \\Rightarrow n(\\Omega) = 6 \\times 6 = 36$ kết quả đồng khả năng.",
        },
        {
          label: "Bước 2: Liệt kê các cặp có tổng bằng 8",
          points: "+0,25đ",
          content: "$B = \\{(2;6); (3;5); (4;4); (5;3); (6;2)\\} \\Rightarrow n(B) = 5$.",
        },
        {
          label: "Bước 3: Tính xác suất",
          points: "+0,25đ",
          content: "$P(B) = \\frac{5}{36}$.",
        },
      ],
      conclusion: "Vậy $P(B) = \\frac{5}{36}$.",
    },
    practice_exercises: [
      {
        id: "b1-xs5-ex1",
        prompt:
          "Tung đồng thời 3 đồng xu cân đối đồng chất. Tính xác suất để xuất hiện ít nhất 2 mặt ngửa.",
        hint: "$n(\\Omega) = 8$. Ít nhất 2 mặt ngửa gồm 2 ngửa 1 sấp ($NNS, NSN, SNN$) và 3 ngửa ($NNN$).",
        answer: "$P = \\frac{4}{8} = \\frac{1}{2}$.",
      },
    ],
    quiz_prompt:
      "Gieo 2 con xúc xắc cân đối đồng chất. Tính xác suất để tổng số chấm bằng 7.",
    quiz_formula_hint: "$n(\\Omega) = 36$, có 6 cặp $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1) \\Rightarrow P = \\frac{1}{6}$",
    is_vip: false,
    sort_order: 13,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-xs-6",
    code: "Dạng XS 6",
    group_name: "Ý 2: Xác suất – 8 Dạng chi tiết (0,75 điểm)",
    title: "Chọn mỗi bên 1 đối tượng từ 2 hộp độc lập",
    sub_score: "0,75 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025"],
    keywords: ["2 hộp độc lập", "mỗi hộp 1 thẻ", "m * n", "bảng hàng cột", "XS 6"],
    recognition_signs:
      "Có 2 hộp (hộp I có $m$ thẻ/bi, hộp II có $n$ thẻ/bi), rút ngẫu nhiên mỗi hộp 1 thẻ/bi rồi xét tổng, tích hoặc màu sắc.",
    method_steps: [
      "Tổng số kết quả đồng khả năng: $n(\\Omega) = m \\cdot n$.",
      "Viết mỗi kết quả dưới dạng cặp $(a; b)$ với $a \\in \\text{Hộp I}$, $b \\in \\text{Hộp II}$.",
      "Liệt kê gọn theo bảng hàng/cột để tuyệt đối không bỏ sót cặp nào.",
    ],
    traps: [
      "Cộng nhầm $m + n$ thay vì nhân $m \\cdot n$ khi tính $n(\\Omega)$!",
    ],
    example: {
      prompt:
        "Hộp I chứa 3 thẻ ghi số $1; 2; 3$. Hộp II chứa 4 thẻ ghi số $2; 3; 4; 5$. Lấy ngẫu nhiên mỗi hộp 1 thẻ. Tính xác suất để hai thẻ lấy ra ghi cùng một số.",
      steps: [
        {
          label: "Bước 1: Xác định không gian mẫu",
          points: "+0,25đ",
          content:
            "Số kết quả đồng khả năng là $n(\\Omega) = 3 \\times 4 = 12$ cặp $(a; b)$ với $a \\in \\{1;2;3\\}, b \\in \\{2;3;4;5\\}$.",
        },
        {
          label: "Bước 2: Liệt kê kết quả thuận lợi",
          points: "+0,25đ",
          content: "Hai thẻ ghi cùng một số: $E = \\{(2; 2); (3; 3)\\} \\Rightarrow n(E) = 2$.",
        },
        {
          label: "Bước 3: Tính xác suất",
          points: "+0,25đ",
          content: "$P(E) = \\frac{2}{12} = \\frac{1}{6}$.",
        },
      ],
      conclusion: "Vậy xác suất cần tìm là $\\frac{1}{6}$.",
    },
    practice_exercises: [
      {
        id: "b1-xs6-ex1",
        prompt:
          "Hộp I có 2 bi (Đỏ, Xanh), Hộp II có 3 bi (Đỏ, Xanh, Vàng). Lấy mỗi hộp 1 bi. Tính xác suất lấy được 2 bi khác màu.",
        hint: "$n(\\Omega) = 2 \\times 3 = 6$; cùng màu có (Đỏ, Đỏ) và (Xanh, Xanh) $\\Rightarrow$ khác màu có 4 cặp.",
        answer: "$P = \\frac{4}{6} = \\frac{2}{3}$.",
      },
    ],
    quiz_prompt:
      "Hộp I có 3 thẻ, Hộp II có 5 thẻ. Rút mỗi hộp 1 thẻ. Số phần tử của không gian mẫu $n(\\Omega)$ là bao nhiêu?",
    quiz_formula_hint: "2 hộp độc lập: $n(\\Omega) = m \\cdot n = 3 \\times 5 = 15$",
    is_vip: false,
    sort_order: 14,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-xs-7",
    code: "Dạng XS 7",
    group_name: "Ý 2: Xác suất – 8 Dạng chi tiết (0,75 điểm)",
    title: "Chọn đồng thời 2 đối tượng (KHÔNG THỨ TỰ)",
    sub_score: "0,75 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025", "2026"],
    keywords: ["chọn đồng thời", "cùng lúc", "không thứ tự", "ít nhất 1 nữ", "chỉ tiến không lùi", "XS 7"],
    recognition_signs:
      "Đề có cụm từ 'chọn đồng thời', 'lấy cùng lúc 2 bạn / 2 viên bi / 2 thẻ' từ 1 nhóm gồm 4–6 đối tượng.",
    method_steps: [
      "Vì chọn đồng thời nên cặp $AB$ và $BA$ CHỈ TÍNH LÀ 1 KẾT QUẢ.",
      "Liệt kê theo quy tắc 'chỉ tiến không lùi' (ghép mỗi phần tử với các phần tử đứng sau nó): 4 vật $\\rightarrow 6$ cặp; 5 vật $\\rightarrow 10$ cặp; 6 vật $\\rightarrow 15$ cặp (tổng quát $\\frac{k(k-1)}{2}$).",
      "Hiểu đúng cụm từ 'ít nhất 1 nữ' = (1 nữ + 1 nam) HOẶC (2 nữ).",
    ],
    traps: [
      "Đếm trùng cả $AB$ lẫn $BA$ khi đề bài nói 'chọn đồng thời / cùng lúc'!",
    ],
    example: {
      prompt:
        "Một nhóm có 2 bạn nam ($M_1, M_2$) và 3 bạn nữ ($N_1, N_2, N_3$). Chọn ngẫu nhiên đồng thời 2 bạn đi trực nhật. Tính xác suất để chọn được ít nhất 1 bạn nam.",
      steps: [
        {
          label: "Bước 1: Liệt kê 10 cặp theo quy tắc chỉ tiến không lùi",
          points: "+0,25đ",
          content:
            "$\\Omega = \\{M_1M_2; M_1N_1; M_1N_2; M_1N_3; M_2N_1; M_2N_2; M_2N_3; N_1N_2; N_1N_3; N_2N_3\\} \\Rightarrow n(\\Omega) = 10$ kết quả đồng khả năng.",
        },
        {
          label: "Bước 2: Đếm kết quả có ít nhất 1 nam",
          points: "+0,25đ",
          content:
            "Có 7 cặp chứa ít nhất 1 bạn nam (gồm 1 cặp 2 nam là $M_1M_2$ và 6 cặp 1 nam 1 nữ): $n(E) = 7$.",
        },
        {
          label: "Bước 3: Tính xác suất",
          points: "+0,25đ",
          content: "$P(E) = \\frac{7}{10}$.",
        },
      ],
      conclusion: "Vậy xác suất cần tìm là $\\frac{7}{10}$.",
    },
    practice_exercises: [
      {
        id: "b1-xs7-ex1",
        prompt:
          "Túi có 4 thẻ đánh số $1, 2, 3, 4$. Lấy đồng thời 2 thẻ. Tính xác suất để tổng hai số trên 2 thẻ là số chẵn.",
        hint: "6 cặp không thứ tự: $\\{1;2\\}, \\{1;3\\}, \\{1;4\\}, \\{2;3\\}, \\{2;4\\}, \\{3;4\\}$. Tổng chẵn có $\\{1;3\\}$ và $\\{2;4\\}$.",
        answer: "$P = \\frac{2}{6} = \\frac{1}{3}$.",
      },
    ],
    quiz_prompt:
      "Từ 5 học sinh chọn ngẫu nhiên đồng thời 2 bạn tham gia đội cờ đỏ. Không gian mẫu có bao nhiêu kết quả?",
    quiz_formula_hint: "Không thứ tự ('chỉ tiến không lùi'): $\\frac{5\\cdot 4}{2} = 10$ cặp",
    is_vip: false,
    sort_order: 15,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-xs-8",
    code: "Dạng XS 8",
    group_name: "Ý 2: Xác suất – 8 Dạng chi tiết (0,75 điểm)",
    title: "Xác suất gắn với Hình học hoặc Bảng thống kê ở Ý 1",
    sub_score: "0,75 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025", "2026"],
    keywords: ["từ bảng thống kê", "hình vuông", "lục giác đều", "đường kính", "đa giác nội tiếp", "XS 8"],
    recognition_signs:
      "Chọn ngẫu nhiên 1 học sinh từ bảng thống kê ở Ý 1; HOẶC nối ngẫu nhiên 2 đỉnh của hình vuông / lục giác đều nội tiếp đường tròn để tạo đoạn thẳng / đường kính.",
    method_steps: [
      "Từ bảng thống kê: $n(\\Omega) = N$ (cỡ mẫu), $n(E)$ là tổng tần số các nhóm thỏa mãn điều kiện đề bài.",
      "Gắn Hình học (chọn đồng thời 2 đỉnh): Hình vuông có $\\frac{4\\cdot 3}{2} = 6$ đoạn (gồm 4 cạnh và 2 đường kính); Lục giác đều có $\\frac{6\\cdot 5}{2} = 15$ đoạn (gồm 6 cạnh, 6 đường chéo ngắn và 3 đường kính).",
      "Luôn khẳng định 'các kết quả có cùng khả năng xảy ra (đồng khả năng)' ở dòng đầu tiên.",
    ],
    traps: [
      "Quên viết cụm từ khóa 'đồng khả năng' ở dòng đầu tiên hoặc đếm thiếu số đoạn nối 2 đỉnh của lục giác đều.",
    ],
    example: {
      prompt:
        "Cho lục giác đều $ABCDEF$ nội tiếp đường tròn $(O)$. Chọn ngẫu nhiên đồng thời 2 đỉnh trong 6 đỉnh của lục giác để vẽ đoạn thẳng. Tính xác suất để đoạn thẳng vẽ được là đường kính của $(O)$.",
      steps: [
        {
          label: "Bước 1: Đếm tổng số đoạn thẳng nối 2 đỉnh",
          points: "+0,25đ",
          content:
            "Số đoạn thẳng tạo từ 2 trong 6 đỉnh là $n(\\Omega) = \\frac{6 \\cdot 5}{2} = 15$ kết quả đồng khả năng.",
        },
        {
          label: "Bước 2: Liệt kê các đường kính của (O)",
          points: "+0,25đ",
          content:
            "Các đoạn thẳng là đường kính của $(O)$ gồm 3 đường chéo chính: $E = \\{AD; BE; CF\\} \\Rightarrow n(E) = 3$.",
        },
        {
          label: "Bước 3: Tính xác suất",
          points: "+0,25đ",
          content: "$P(E) = \\frac{3}{15} = \\frac{1}{5}$.",
        },
      ],
      conclusion: "Vậy xác suất vẽ được đường kính là $\\frac{1}{5}$.",
    },
    practice_exercises: [
      {
        id: "b1-xs8-ex1",
        prompt:
          "Cho hình vuông $ABCD$ nội tiếp $(O)$. Chọn ngẫu nhiên 2 đỉnh nối thành đoạn thẳng. Tính xác suất để đoạn thẳng đó là cạnh của hình vuông.",
        hint: "Tổng 6 đoạn thẳng, trong đó có 4 cạnh $AB, BC, CD, DA$.",
        answer: "$P = \\frac{4}{6} = \\frac{2}{3}$.",
      },
    ],
    quiz_prompt:
      "Lục giác đều $ABCDEF$ nội tiếp $(O)$. Chọn ngẫu nhiên 2 đỉnh để tạo đoạn thẳng. Tính xác suất đoạn thẳng là đường kính của $(O)$.",
    quiz_formula_hint: "Lục giác đều có $15$ đoạn nối 2 đỉnh, trong đó có $3$ đường kính $\\Rightarrow P = \\frac{3}{15} = \\frac{1}{5}$",
    is_vip: false,
    sort_order: 16,
  },
];
