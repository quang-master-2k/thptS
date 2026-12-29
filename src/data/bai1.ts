import type { ProblemType, Topic } from "@/types/math";

export const topicBai1: Topic = {
  slug: "bai-1",
  code: "Bài I",
  title: "Thống kê & Xác suất thực nghiệm",
  subtitle: "Bảng tần số, tần số tương đối ghép nhóm, biểu đồ & Xác suất biến cố (GDPT 2018)",
  score_weight: 1.5,
  exam_structure:
    "Bài I chiếm 1,50 điểm theo cấu trúc GDPT 2018 của Sở GD&ĐT Hà Nội, gồm 2 ý độc lập: Ý 1 (0,75 điểm) về Thống kê (bảng tần số, tần số tương đối, biểu đồ cột/đoạn thẳng/quạt tròn, mẫu ghép nhóm) và Ý 2 (0,75 điểm) về Xác suất của biến cố trong phép thử đồng khả năng.",
  sort_order: 1,
  is_published: true,
  theory_sections: [
    {
      id: "bai1-thong-ke",
      title: "1. Lý thuyết Thống kê (Ý 1 – 0,75 điểm)",
      summary: "Nắm chắc công thức chuyển đổi giữa tần số, tần số tương đối và số đo góc ở tâm trên biểu đồ hình quạt tròn.",
      bullets: [
        "Cỡ mẫu $N$: tổng số giá trị (số đối tượng) được khảo sát, $N = n_1 + n_2 + \\dots + n_k$.",
        "Tần số $n_i$: số lần xuất hiện của giá trị $x_i$ (hoặc số phần tử thuộc nhóm $[a_i; b_i)$).",
        "Tần số tương đối $f_i$: tỉ số giữa tần số $n_i$ và cỡ mẫu $N$, thường viết dưới dạng phần trăm.",
        "Tổng tất cả tần số tương đối luôn bằng $100\\%$ (hay $1$).",
        "Nhóm số liệu $[a; b)$ gồm các giá trị $x$ thỏa mãn $a \\le x < b$ (lấy đầu mút trái, không lấy đầu mút phải).",
      ],
      formulas: [
        {
          label: "Tần số tương đối",
          latex: "f_i = \\frac{n_i}{N} \\cdot 100\\%",
          note: "Suy ra $n_i = \\frac{f_i \\cdot N}{100\\%}$ và $N = \\frac{n_i \\cdot 100\\%}{f_i}$",
        },
        {
          label: "Góc ở tâm hình quạt tròn",
          latex: "\\alpha_i = f_i \\cdot 360^\\circ = \\frac{n_i}{N} \\cdot 360^\\circ",
          note: "Tổng các góc ở tâm bằng $360^\\circ$",
        },
      ],
    },
    {
      id: "bai1-xac-suat",
      title: "2. Lý thuyết Xác suất biến cố đồng khả năng (Ý 2 – 0,75 điểm)",
      summary: "Khi mọi kết quả của phép thử có cùng khả năng xảy ra, xác suất là tỉ số giữa số kết quả thuận lợi và tổng số kết quả có thể.",
      bullets: [
        "Không gian mẫu $\\Omega$: tập hợp tất cả các kết quả có thể xảy ra của phép thử. Ký hiệu số phần tử là $n(\\Omega)$.",
        "Biến cố $A$: là một tập con của $\\Omega$. Số kết quả thuận lợi cho $A$ là $n(A)$.",
        "Luôn kiểm tra: $0 \\le P(A) \\le 1$, viết kết quả dưới dạng phân số tối giản (hoặc số thập phân nếu đề yêu cầu làm tròn).",
        "Phân biệt rõ: Lấy có hoàn lại (có cặp trùng $(a,a)$), Lấy đồng thời / không hoàn lại (không có cặp trùng và không phân biệt thứ tự khi lấy cùng lúc).",
      ],
      formulas: [
        {
          label: "Công thức xác suất cổ điển",
          latex: "P(A) = \\frac{n(A)}{n(\\Omega)}",
          note: "Bắt buộc nêu câu: 'Vì các kết quả có cùng khả năng xảy ra nên...'",
        },
        {
          label: "Biến cố đối",
          latex: "P(\\overline{A}) = 1 - P(A)",
          note: "Rất hữu ích khi đếm biến cố 'có ít nhất một...'",
        },
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "Tần số tương đối & Cỡ mẫu",
      formula: "f_i = \\frac{n_i}{N}\\cdot 100\\%, \\quad \\sum n_i = N, \\quad \\sum f_i = 100\\%",
      note: "Cẩn thận đơn vị % khi tính ngược",
    },
    {
      title: "Biểu đồ quạt tròn",
      formula: "\\alpha_i = \\frac{n_i}{N} \\cdot 360^\\circ",
      note: "Mỗi 1% ứng với $3,6^\\circ$",
    },
    {
      title: "Xác suất đồng khả năng",
      formula: "P(A) = \\frac{n(A)}{n(\\Omega)}, \\quad 0 \\le P(A) \\le 1",
      note: "Rút gọn phân số tối giản",
    },
  ],
};

export const problemTypesBai1: ProblemType[] = [
  {
    topic_slug: "bai-1",
    slug: "bai-1-dang-1",
    code: "Dạng 1 (Ý 1.1)",
    group_name: "Phần 1: Thống kê mô tả (0,75 điểm)",
    title: "Bảng tần số, tần số tương đối & Đọc biểu đồ cột / hình quạt tròn",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025"],
    keywords: ["tần số", "tần số tương đối", "biểu đồ", "quạt tròn", "cỡ mẫu", "phần trăm"],
    recognition_signs:
      "Đề bài cho dãy số liệu thô, bảng thống kê còn khuyết ô hoặc biểu đồ (cột, đoạn thẳng, quạt tròn); yêu cầu lập bảng tần số / tần số tương đối, tính cỡ mẫu hoặc tìm số đối tượng thỏa mãn điều kiện.",
    method_steps: [
      "Đếm chính xác từng giá trị (nên gạch nhẹ trên đề sau khi đếm để không sót), kiểm tra lại tổng $\\sum n_i = N$.",
      "Tính tần số tương đối từng giá trị theo công thức $f_i = \\frac{n_i}{N} \\cdot 100\\%$, kiểm tra tổng $\\sum f_i = 100\\%$.",
      "Nếu cho biểu đồ hình quạt tròn với tỉ lệ $p\\%$ và cỡ mẫu $N$, số đối tượng là $n = N \\cdot p\\%$.",
      "Nếu cần tính tỉ lệ 'đạt từ ... trở lên', cộng tần số các mức thỏa mãn rồi chia cho cỡ mẫu $N$.",
    ],
    traps: [
      "Quên kiểm tra tổng tần số $\\sum n_i = N$ dẫn đến đếm thiếu/thừa 1 phần tử làm sai dây chuyền cả bảng.",
      "Ghi thiếu ký hiệu phần trăm (%) ở hàng tần số tương đối hoặc làm tròn sai chữ số thập phân đề yêu cầu.",
      "Nhầm lẫn giữa 'trên 8 điểm' ($> 8$) và 'từ 8 điểm trở lên' ($\\ge 8$).",
    ],
    example: {
      prompt:
        "Khảo sát số giờ tự học mỗi ngày của 40 học sinh lớp 9A thu được bảng tần số: 1 giờ (6 HS), 2 giờ (14 HS), 3 giờ (12 HS), 4 giờ (8 HS). Lập bảng tần số tương đối và tính tỉ lệ học sinh tự học từ 3 giờ trở lên mỗi ngày.",
      steps: [
        {
          label: "Bước 1: Tính tần số tương đối từng giá trị",
          points: "+0,25đ",
          content:
            "Cỡ mẫu $N = 6 + 14 + 12 + 8 = 40$. Ta có: $f_1 = \\frac{6}{40}\\cdot 100\\% = 15\\%$; $f_2 = \\frac{14}{40}\\cdot 100\\% = 35\\%$; $f_3 = \\frac{12}{40}\\cdot 100\\% = 30\\%$; $f_4 = \\frac{8}{40}\\cdot 100\\% = 20\\%$.",
        },
        {
          label: "Bước 2: Trình bày bảng tần số tương đối",
          points: "+0,25đ",
          content:
            "Bảng gồm 2 hàng: Số giờ ($1; 2; 3; 4$) và Tần số tương đối ($15\\%; 35\\%; 30\\%; 20\\%$). Kiểm tra: $15\\% + 35\\% + 30\\% + 20\\% = 100\\%$.",
        },
        {
          label: "Bước 3: Tính tỉ lệ tự học từ 3 giờ trở lên",
          points: "+0,25đ",
          content:
            "Số học sinh tự học từ 3 giờ trở lên là $12 + 8 = 20$ (học sinh). Tỉ lệ tương ứng là $\\frac{20}{40}\\cdot 100\\% = 50\\%$ (hoặc $30\\% + 20\\% = 50\\%$).",
        },
      ],
      conclusion: "Tỉ lệ học sinh tự học từ 3 giờ trở lên là $50\\%$.",
    },
    practice_exercises: [
      {
        id: "b1-d1-ex1",
        prompt:
          "Biểu đồ hình quạt tròn biểu diễn kết quả xếp loại học lực của 200 học sinh khối 9: Tốt $35\\%$, Khá $45\\%$, Đạt $18\\%$, Chưa đạt $2\\%$. Tính số học sinh xếp loại Tốt và số đo góc ở tâm của hình quạt biểu diễn học sinh loại Khá.",
        hint: "Số HS loại Tốt $= 200 \\cdot 35\\%$. Góc ở tâm $= 45\\% \\cdot 360^\\circ$.",
        answer: "70 học sinh loại Tốt; góc ở tâm loại Khá là $162^\\circ$.",
      },
    ],
    quiz_prompt:
      "Biểu đồ hình quạt tròn cho biết $25\\%$ học sinh chọn CLB Toán trong tổng số 160 học sinh. Hỏi có bao nhiêu học sinh chọn CLB Toán và góc ở tâm tương ứng bằng bao nhiêu độ?",
    quiz_formula_hint: "$n_i = f_i \\cdot N$, $\\alpha_i = f_i \\cdot 360^\\circ$",
    is_vip: false,
    sort_order: 1,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-dang-2",
    code: "Dạng 2 (Ý 1.2)",
    group_name: "Phần 1: Thống kê mô tả (0,75 điểm)",
    title: "Bảng tần số ghép nhóm & Biểu đồ tần số tương đối ghép nhóm",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025"],
    keywords: ["ghép nhóm", "nửa khoảng", "độ dài nhóm", "biểu đồ tần số ghép nhóm", "[a; b)"],
    recognition_signs:
      "Số liệu liên tục (chiều cao, cân nặng, điểm thi, thời gian chạy) được chia thành các nửa khoảng dạng $[a; b)$ (ví dụ $[150; 155), [155; 160), \\dots$).",
    method_steps: [
      "Xác định đúng quy ước đầu mút của nửa khoảng $[a; b)$: giá trị bằng $a$ thuộc nhóm này, còn giá trị bằng $b$ thuộc nhóm kế tiếp $[b; c)$.",
      "Đếm tần số $n_i$ cho từng nhóm, kiểm tra tổng $\\sum n_i = N$.",
      "Tính tần số tương đối ghép nhóm $f_i = \\frac{n_i}{N}\\cdot 100\\%$ và nhận xét nhóm có tần số lớn nhất/nhỏ nhất nếu đề hỏi.",
    ],
    traps: [
      "Xếp nhầm giá trị đúng bằng đầu mút phải $b$ vào nhóm $[a; b)$ thay vì nhóm $[b; c)$ — đây là lỗi phổ biến nhất ở dạng ghép nhóm!",
      "Khi đọc biểu đồ cột ghép nhóm, quên nhân với cỡ mẫu $N$ khi đề cho cột là tần số tương đối (%).",
    ],
    example: {
      prompt:
        "Thời gian (phút) hoàn thành bài chạy bền của 20 học sinh được chia thành các nhóm: $[6; 7)$ có 3 HS, $[7; 8)$ có 7 HS, $[8; 9)$ có 6 HS, $[9; 10)$ có 4 HS. Tính tần số tương đối của nhóm $[7; 8)$ và tỉ lệ học sinh hoàn thành dưới 8 phút.",
      steps: [
        {
          label: "Bước 1: Xác định cỡ mẫu và tần số tương đối nhóm [7; 8)",
          points: "+0,50đ",
          content:
            "Tổng số học sinh $N = 3 + 7 + 6 + 4 = 20$. Tần số tương đối của nhóm $[7; 8)$ là $f = \\frac{7}{20}\\cdot 100\\% = 35\\%$.",
        },
        {
          label: "Bước 2: Tính tỉ lệ hoàn thành dưới 8 phút",
          points: "+0,25đ",
          content:
            "Các học sinh hoàn thành dưới 8 phút thuộc hai nhóm $[6; 7)$ và $[7; 8)$, gồm $3 + 7 = 10$ học sinh. Tỉ lệ là $\\frac{10}{20}\\cdot 100\\% = 50\\%$.",
        },
      ],
      conclusion: "Nhóm $[7; 8)$ có tần số tương đối $35\\%$; tỉ lệ hoàn thành dưới 8 phút là $50\\%$.",
    },
    practice_exercises: [
      {
        id: "b1-d2-ex1",
        prompt:
          "Cho mẫu số liệu điểm kiểm tra của 10 học sinh: $6; 7; 7,5; 8; 8; 8,5; 9; 6,5; 7; 8$. Hãy ghép nhóm theo các nửa khoảng $[6; 7)$, $[7; 8)$, $[8; 9)$, $[9; 10)$ và tìm tần số của nhóm $[8; 9)$.",
        hint: "Chú ý giá trị $8$ thuộc nhóm $[8; 9)$ chứ không thuộc $[7; 8)$; giá trị $9$ thuộc $[9; 10)$.",
        answer: "Các tần số lần lượt là $2; 3; 4; 1$. Tần số nhóm $[8; 9)$ là $4$ (tương ứng $40\\%$).",
      },
    ],
    quiz_prompt:
      "Cho dãy điểm thi và yêu cầu chia vào các nhóm nửa khoảng $[5; 6), [6; 7), [7; 8), [8; 9)$. Hỏi điểm $7,0$ xếp vào nhóm nào và tính tần số tương đối?",
    quiz_formula_hint: "$x \\in [a; b) \\Leftrightarrow a \\le x < b$, $f_i = \\frac{n_i}{N}\\cdot 100\\%$",
    is_vip: false,
    sort_order: 2,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-dang-3",
    code: "Dạng 3 (Ý 2.1)",
    group_name: "Phần 2: Xác suất thực nghiệm & cổ điển (0,75 điểm)",
    title: "Xác suất phép thử 1 bước (Rút thẻ, chọn bi, quay đĩa, gieo 1 xúc xắc)",
    sub_score: "0,75 điểm",
    difficulty: "co-ban",
    exam_years: ["2025"],
    keywords: ["xác suất", "rút thẻ", "biến cố", "xúc xắc", "số nguyên tố", "chia hết", "số chính phương"],
    recognition_signs:
      "Chọn ngẫu nhiên 1 đối tượng (1 thẻ số, 1 quả bóng, 1 học sinh, gieo 1 con xúc xắc) và tính xác suất để đối tượng đó mang tính chất số học (nguyên tố, chính phương, chia hết, ước của...) hoặc màu sắc.",
    method_steps: [
      "Liệt kê hoặc xác định rõ không gian mẫu $\\Omega$ và số phần tử $n(\\Omega)$.",
      "Liệt kê đầy đủ các kết quả thuận lợi cho biến cố $A$ và đếm chính xác $n(A)$.",
      "Nêu rõ điều kiện đồng khả năng rồi tính $P(A) = \\frac{n(A)}{n(\\Omega)}$, rút gọn phân số tối giản.",
    ],
    traps: [
      "Nhầm số $1$ là số nguyên tố (SAI! Số nguyên tố nhỏ nhất là $2$: $2, 3, 5, 7, 11, 13, 17, 19, \\dots$).",
      "Quên số $1$ hoặc $0$ khi đếm số chính phương ($1 = 1^2, 4 = 2^2, 9 = 3^2, 16 = 4^2, \\dots$).",
      "Quên khẳng định 'các kết quả có cùng khả năng xảy ra' trước khi dùng công thức $P(A) = \\frac{n(A)}{n(\\Omega)}$.",
    ],
    example: {
      prompt:
        "Một hộp có 20 chiếc thẻ cùng loại, mỗi thẻ ghi một số từ 1 đến 20 (hai thẻ khác nhau ghi hai số khác nhau). Rút ngẫu nhiên một thẻ. Tính xác suất của biến cố A: 'Số xuất hiện trên thẻ là số nguyên tố'.",
      steps: [
        {
          label: "Bước 1: Xác định không gian mẫu",
          points: "+0,25đ",
          content:
            "Không gian mẫu $\\Omega = \\{1; 2; 3; \\dots; 20\\}$ có $n(\\Omega) = 20$ kết quả có cùng khả năng xảy ra.",
        },
        {
          label: "Bước 2: Liệt kê các kết quả thuận lợi cho biến cố A",
          points: "+0,25đ",
          content:
            "Các số nguyên tố từ 1 đến 20 là: $2; 3; 5; 7; 11; 13; 17; 19$. Suy ra $n(A) = 8$.",
        },
        {
          label: "Bước 3: Tính xác suất biến cố A",
          points: "+0,25đ",
          content: "Xác suất của biến cố $A$ là $P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{8}{20} = \\frac{2}{5}$.",
        },
      ],
      conclusion: "Vậy xác suất của biến cố $A$ là $\\frac{2}{5}$ (hay $0,4$).",
    },
    practice_exercises: [
      {
        id: "b1-d3-ex1",
        prompt:
          "Một hộp chứa 15 quả bóng ghi số từ 1 đến 15. Lấy ngẫu nhiên 1 quả bóng. Tính xác suất để số trên bóng là ước của 12.",
        hint: "Các ước nguyên dương của 12 là $1, 2, 3, 4, 6, 12$.",
        answer: "$n(A) = 6$, $P(A) = \\frac{6}{15} = \\frac{2}{5}$.",
      },
    ],
    quiz_prompt:
      "Rút ngẫu nhiên 1 thẻ từ bộ 25 thẻ đánh số $1$ đến $25$. Tính xác suất để số trên thẻ là số chính phương.",
    quiz_formula_hint: "Liệt kê $\\Omega$, đếm $n(A)$ (chú ý $1$ là số chính phương, $1$ không là số nguyên tố), $P(A)=\\frac{n(A)}{n(\\Omega)}$",
    is_vip: false,
    sort_order: 3,
  },
  {
    topic_slug: "bai-1",
    slug: "bai-1-dang-4",
    code: "Dạng 4 (Ý 2.2)",
    group_name: "Phần 2: Xác suất thực nghiệm & cổ điển (0,75 điểm)",
    title: "Xác suất phép thử 2 bước (Gieo 2 xúc xắc / 2 đồng xu, Lấy 2 đối tượng)",
    sub_score: "0,75 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025"],
    keywords: ["gieo hai xúc xắc", "hai đồng xu", "lấy 2 thẻ", "không hoàn lại", "có hoàn lại", "không gian mẫu"],
    recognition_signs:
      "Thực hiện phép thử 2 lần liên tiếp (gieo 2 xúc xắc, 2 đồng xu, rút lần lượt 2 thẻ) hoặc chọn đồng thời 2 đối tượng từ một tập hợp nhỏ.",
    method_steps: [
      "Biểu diễn không gian mẫu $\\Omega$ bằng bảng 2 chiều hoặc liệt kê có hệ thống các cặp $(a, b)$.",
      "Phân biệt 3 tình huống: (1) Gieo 2 xúc xắc / rút có hoàn lại $\\Rightarrow n(\\Omega) = m \\times n$; (2) Rút lần lượt không hoàn lại $\\Rightarrow n(\\Omega) = m(m-1)$ (có thứ tự, $a \\ne b$); (3) Lấy đồng thời 2 vật $\\Rightarrow n(\\Omega) = \\frac{m(m-1)}{2}$ (không phân biệt thứ tự).",
      "Liệt kê rõ từng phần tử thỏa mãn biến cố $A$ rồi tính $P(A) = \\frac{n(A)}{n(\\Omega)}$.",
    ],
    traps: [
      "Nhầm lẫn giữa lấy đồng thời 2 thẻ (cặp $\\{1;2\\}$ và $\\{2;1\\}$ là MỘT kết quả) với rút lần lượt 2 lần (cặp $(1;2)$ và $(2;1)$ là HAI kết quả khác nhau).",
      "Quên đếm các cặp trùng nhau $(a;a)$ khi gieo 2 con xúc xắc (ví dụ tổng bằng 6 gồm $(1;5), (2;4), (3;3), (4;2), (5;1)$ — có 5 kết quả chứ không phải 4).",
    ],
    example: {
      prompt:
        "Gieo đồng thời hai con xúc xắc cân đối, đồng chất (một con màu đỏ, một con màu xanh). Tính xác suất của biến cố B: 'Tổng số chấm xuất hiện trên hai con xúc xắc bằng 8'.",
      steps: [
        {
          label: "Bước 1: Xác định không gian mẫu",
          points: "+0,25đ",
          content:
            "Mỗi kết quả là một cặp $(a; b)$ với $a, b \\in \\{1;2;3;4;5;6\\}$. Số phần tử của không gian mẫu là $n(\\Omega) = 6 \\times 6 = 36$ (các kết quả đồng khả năng).",
        },
        {
          label: "Bước 2: Liệt kê kết quả thuận lợi cho biến cố B",
          points: "+0,25đ",
          content:
            "Các cặp $(a; b)$ có $a + b = 8$ là: $(2; 6), (3; 5), (4; 4), (5; 3), (6; 2)$. Vậy $n(B) = 5$.",
        },
        {
          label: "Bước 3: Tính xác suất",
          points: "+0,25đ",
          content: "Xác suất của biến cố $B$ là $P(B) = \\frac{n(B)}{n(\\Omega)} = \\frac{5}{36}$.",
        },
      ],
      conclusion: "Vậy xác suất cần tìm là $\\frac{5}{36}$.",
    },
    practice_exercises: [
      {
        id: "b1-d4-ex1",
        prompt:
          "Một túi có 4 tấm thẻ ghi số $1, 2, 3, 4$. Lấy ngẫu nhiên đồng thời 2 tấm thẻ. Tính xác suất để tổng hai số trên thẻ là số lẻ.",
        hint: "Lấy đồng thời nên $n(\\Omega) = 6$ cặp: $\\{1;2\\}, \\{1;3\\}, \\{1;4\\}, \\{2;3\\}, \\{2;4\\}, \\{3;4\\}$.",
        answer: "Có 4 cặp tổng lẻ ($\\{1;2\\}, \\{1;4\\}, \\{2;3\\}, \\{3;4\\}$), suy ra $P = \\frac{4}{6} = \\frac{2}{3}$.",
      },
    ],
    quiz_prompt:
      "Trong hộp có 5 thẻ ghi số $1, 2, 3, 4, 5$. Lấy đồng thời 2 thẻ. Tính xác suất để tích hai số trên 2 thẻ là số chẵn.",
    quiz_formula_hint: "Lấy đồng thời 2 vật: $n(\\Omega) = \\frac{5\\cdot 4}{2} = 10$; có thể dùng biến cố đối (cả 2 đều lẻ)",
    is_vip: false,
    sort_order: 4,
  },
];
