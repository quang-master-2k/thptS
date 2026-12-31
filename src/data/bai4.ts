import type { ProblemType, Topic } from "@/types/math";

export const topicBai4: Topic = {
  slug: "bai-4",
  code: "Bài IV",
  title: "Hình học không gian thực tế & Đường tròn",
  subtitle: "14 tiểu dạng chi tiết: 4 dạng Không gian & Thực tế (1,0đ) · 10 dạng Đường tròn & 3 Mô hình kinh điển Hà Nội (3,0đ)",
  score_weight: 4.0,
  time_allocation: "45 phút",
  exam_structure:
    "Bài IV chiếm tỷ trọng lớn nhất toàn đề (4,00 điểm – thời gian chuẩn 45 phút): Ý 1 (1,00đ) – 4 dạng Hình không gian & thực tế (IV.1–IV.4); Ý 2a (1,00đ) – Tứ giác nội tiếp (IV.5); Ý 2b (1,00đ) – Đồng dạng, tích, phân giác, vuông góc & 3 Mô hình kinh điển Hà Nội (IV.6–IV.10); Ý 2c (1,00đ) – Nâng cao hình học phẳng: thẳng hàng, đồng quy, cố định, cực trị (IV.11–IV.14).",
  sort_order: 4,
  is_published: true,
  theory_sections: [
    {
      id: "bai4-khong-gian",
      title: "1. Công thức Hình học không gian & Thực tế (Ý 1 – 1,00 điểm)",
      summary: "Nhớ chia đôi đường kính ($R = d:2$), đổi đơn vị $1\\text{ m}^3 = 1000\\text{ lít}$, và giữ nguyên $\\pi$ đến bước cuối cùng mới thay số làm tròn.",
      bullets: [
        "Hình trụ: $S_{\\text{xq}} = 2\\pi Rh$; $S_{\\text{tp}} = 2\\pi Rh + 2\\pi R^2$ (1 đáy: $+\\pi R^2$); $V = \\pi R^2 h$; ống rỗng $V = \\pi(R^2 - r^2)h$.",
        "Hình nón: $l^2 = R^2 + h^2$; $S_{\\text{xq}} = \\pi Rl$; $V = \\frac{1}{3}\\pi R^2 h$.",
        "Hình cầu: $S = 4\\pi R^2$; $V = \\frac{4}{3}\\pi R^3$.",
        "Hình quạt tròn & Vành khuyên: $l = \\frac{\\pi R n}{180}$; $S_{\\text{quạt}} = \\frac{\\pi R^2 n}{360}$; $S_{\\text{vành khuyên}} = \\frac{\\pi(R^2 - r^2)n}{360}$.",
      ],
      formulas: [
        { label: "Hình trụ & Ống rỗng", latex: "S_{\\text{xq}} = 2\\pi R h, \\quad V = \\pi R^2 h, \\quad V_{\\text{rỗng}} = \\pi(R^2 - r^2)h" },
        { label: "Hình nón & Hình cầu", latex: "V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h, \\quad S_{\\text{cầu}} = 4\\pi R^2, \\quad V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3" },
      ],
    },
    {
      id: "bai4-duong-tron-gdpt2018",
      title: "2. Lưu ý trình bày Hình học phẳng GDPT 2018 (Ý 2 – 3,00 điểm)",
      summary: "Cập nhật cực quan trọng theo SGK Toán 9 GDPT 2018 để không bị trừ 0,25đ oan ở Hà Nội.",
      bullets: [
        "BẮT BUỘC chứng minh 2 tam giác vuông đồng dạng trước khi suy ra hệ thức lượng ($MA^2 = MH \\cdot MO$, $AH^2 = HB \\cdot HC$...) vì SGK GDPT 2018 đã bỏ định lý hệ thức lượng tam giác vuông!",
        "Góc tạo bởi tia tiếp tuyến và dây cung: trong bài thi GDPT 2018, nên chứng minh nhanh trong 2 dòng qua góc phụ $90^\\circ$ hoặc tam giác cân $OAC$ ($\\widehat{MAC} = 90^\\circ - \\widehat{OAC} = \\frac{1}{2}\\widehat{AOC} = \\widehat{ADC}$) để đảm bảo ăn trọn điểm tuyệt đối.",
        "4 dấu hiệu chứng minh Tứ giác nội tiếp: (1) Tổng 2 góc đối $= 180^\\circ$; (2) Hai đỉnh kề cùng nhìn 1 cạnh dưới góc bằng nhau; (3) Góc ngoài bằng góc trong đối diện; (4) 4 đỉnh cách đều 1 tâm.",
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "Trụ · Nón · Cầu · Vành khuyên",
      formula: "V_{\\text{trụ}}=\\pi R^2h; \\ V_{\\text{nón}}=\\frac{1}{3}\\pi R^2h; \\ V_{\\text{cầu}}=\\frac{4}{3}\\pi R^3; \\ S_{\\text{vk}}=\\frac{\\pi(R^2-r^2)n}{360}",
      note: "$R = d:2$; $1\\text{ m}^3 = 1000\\text{ lít}$; giữ $\\pi$ đến bước cuối",
    },
    {
      title: "Thả n bi cầu vào cốc trụ",
      formula: "\\pi R^2 \\cdot \\Delta h = n \\cdot \\frac{4}{3}\\pi r^3 \\Rightarrow \\Delta h = \\frac{4nr^3}{3R^2}",
      note: "So sánh $h_0 + \\Delta h$ với chiều cao cốc $h$ xem có tràn không",
    },
    {
      title: "3 Mô hình Hình học Hà Nội",
      formula: "\\text{MH1: } MA^2=MC\\cdot MD=MH\\cdot MO; \\quad \\text{MH2: } H,M,K \\text{ thẳng hàng}, AH=2OM; \\quad \\text{MH3: } BC\\cdot BD=4R^2",
      note: "GDPT 2018: chứng minh tam giác đồng dạng trước khi suy ra hệ thức lượng!",
    },
  ],
};

export const problemTypesBai4: ProblemType[] = [
  // ===================== Ý 1: 4 DẠNG KHÔNG GIAN & THỰC TẾ =====================
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-1",
    code: "Dạng IV.1",
    group_name: "Ý 1: Hình không gian & Thực tế – 4 Dạng (1,00 điểm)",
    title: "Hình trụ (Bồn nước, vỏ lon, ống cống rỗng)",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2021", "2023", "2025"],
    keywords: ["hình trụ", "bồn nước", "ống cống rỗng", "lít", "thời gian bơm", "IV.1"],
    recognition_signs:
      "Vật thể hình trụ có nắp (2 đáy), không nắp (1 đáy) hoặc ống cống rỗng (2 bán kính $R, r$); tính diện tích vật liệu, thể tích (lít) hoặc thời gian bơm đầy bể.",
    method_steps: [
      "Tính bán kính $R = d : 2$ và đổi toàn bộ kích thước về cùng đơn vị.",
      "Chọn đúng công thức: 2 đáy ($2\\pi Rh + 2\\pi R^2$), 1 đáy ($2\\pi Rh + \\pi R^2$), ống rỗng ($V = \\pi(R^2 - r^2)h$).",
      "Đổi thể tích sang lít ($1\\text{ dm}^3 = 1\\text{ lít}$, $1\\text{ m}^3 = 1000\\text{ lít}$), tính thời gian bơm $= \\frac{V}{\\text{lưu lượng}}$.",
    ],
    traps: [
      "Quên chia đôi đường kính $d$ để lấy bán kính $R$, hoặc quên đổi $\\text{m}^3$ / $\\text{cm}^3$ sang lít!",
    ],
    example: {
      prompt:
        "Một hộp sữa hình trụ có đường kính đáy $10\\text{ cm}$, chiều cao $12\\text{ cm}$. Tính thể tích hộp sữa và diện tích vỏ hộp (kể cả 2 nắp, lấy $\\pi \\approx 3,14$).",
      steps: [
        {
          label: "Bước 1: Tìm bán kính R = d : 2",
          points: "+0,25đ",
          content: "Bán kính đáy là $R = \\frac{10}{2} = 5\\text{ (cm)}$.",
        },
        {
          label: "Bước 2: Tính thể tích V",
          points: "+0,50đ",
          content: "$V = \\pi R^2 h \\approx 3,14 \\cdot 5^2 \\cdot 12 = 942\\text{ (cm}^3\\text{)} = 0,942\\text{ lít}$.",
        },
        {
          label: "Bước 3: Tính diện tích toàn phần (2 đáy)",
          points: "+0,25đ",
          content: "$S_{\\text{tp}} = 2\\pi Rh + 2\\pi R^2 = 170\\pi \\approx 533,8\\text{ (cm}^2\\text{)}$.",
        },
      ],
      conclusion: "Thể tích $942\\text{ cm}^3$ và diện tích vỏ hộp $533,8\\text{ cm}^2$.",
    },
    practice_exercises: [
      {
        id: "b4-d1-ex1",
        prompt:
          "Một ống cống bê tông hình trụ rỗng dài $2\\text{ m}$, bán kính ngoài $R = 0,5\\text{ m}$, bán kính trong $r = 0,4\\text{ m}$. Tính thể tích bê tông làm ống cống (lấy $\\pi \\approx 3,14$).",
        hint: "$V = \\pi(R^2 - r^2)h = 3,14 \\cdot (0,25 - 0,16) \\cdot 2$.",
        answer: "$V \\approx 0,5652\\text{ m}^3$.",
      },
    ],
    quiz_prompt:
      "Ống cống bê tông hình trụ rỗng chiều cao $h$, bán kính ngoài $R$, bán kính trong $r$. Công thức tính thể tích phần bê tông là gì?",
    quiz_formula_hint: "$V = \\pi(R^2 - r^2)h$",
    is_vip: false,
    sort_order: 1,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-2",
    code: "Dạng IV.2",
    group_name: "Ý 1: Hình không gian & Thực tế – 4 Dạng (1,00 điểm)",
    title: "Hình nón & Khối ghép Trụ + Nón (kèm % hao hụt vật liệu)",
    sub_score: "1,00 điểm",
    difficulty: "trung-binh",
    exam_years: ["2020", "2022", "2024", "2025"],
    keywords: ["hình nón", "đường sinh", "khối ghép trụ nón", "lều cắm trại", "hao hụt 10%", "IV.2"],
    recognition_signs:
      "Nón lá, mũ giấy, phễu, lều cắm trại (thân trụ dưới + mái nón trên), thường kèm tỷ lệ hao hụt/mép dán $p\\%$.",
    method_steps: [
      "Tính đường sinh hình nón bằng Pythagore: $l = \\sqrt{R^2 + h^2}$.",
      "Mũ/nón không có đáy dùng $S_{\\text{xq}} = \\pi Rl$. Khối ghép Trụ + Nón: $S_{\\text{vải}} = S_{\\text{xq trụ}} + S_{\\text{xq nón}}$ và $V = V_{\\text{trụ}} + V_{\\text{nón}}$.",
      "Nếu đề cho hao hụt/mép gấp $10\\%$: nhân diện tích lý thuyết với $1,1$ (tức $1 + p\\%$).",
    ],
    traps: [
      "Nhầm lẫn đường sinh $l$ với chiều cao $h$ khi tính $S_{\\text{xq}} = \\pi Rl$!",
    ],
    example: {
      prompt:
        "Một chiếc mũ sinh nhật hình nón không đáy có bán kính đáy $R = 6\\text{ cm}$, chiều cao $h = 8\\text{ cm}$. Tính diện tích giấy cần dùng để làm 10 chiếc mũ biết hao hụt mép dán là $10\\%$ (lấy $\\pi \\approx 3,14$).",
      steps: [
        {
          label: "Bước 1: Tính đường sinh l",
          points: "+0,25đ",
          content: "Đường sinh của hình nón là $l = \\sqrt{R^2 + h^2} = \\sqrt{6^2 + 8^2} = 10\\text{ (cm)}$.",
        },
        {
          label: "Bước 2: Tính diện tích 1 mũ & 10 mũ cộng 10% hao hụt",
          points: "+0,75đ",
          content:
            "Diện tích xung quanh 1 mũ: $S_1 = \\pi Rl \\approx 3,14 \\cdot 6 \\cdot 10 = 188,4\\text{ (cm}^2\\text{)}$.\nDiện tích giấy cần cho 10 mũ (kèm $10\\%$ hao hụt): $S = 10 \\cdot 188,4 \\cdot 1,1 = 2072,4\\text{ (cm}^2\\text{)}$.",
        },
      ],
      conclusion: "Cần khoảng $2072,4\\text{ cm}^2$ giấy.",
    },
    practice_exercises: [
      {
        id: "b4-d2-ex1",
        prompt:
          "Một lều cắm trại gồm phần thân hình trụ ($R = 2\\text{ m}, h_1 = 2\\text{ m}$) và phần mái hình nón ($R = 2\\text{ m}, h_2 = 1,5\\text{ m}$). Tính thể tích không gian bên trong lều (theo $\\pi$).",
        hint: "$V = \\pi R^2 h_1 + \\frac{1}{3}\\pi R^2 h_2 = 8\\pi + 2\\pi$.",
        answer: "$V = 10\\pi\\text{ m}^3 \\approx 31,4\\text{ m}^3$.",
      },
    ],
    quiz_prompt:
      "Làm nón lá hình nón bán kính $R = 15\\text{ cm}$, cao $h = 20\\text{ cm}$, hao hụt lá $10\\%$. Công thức tính diện tích lá cần mua?",
    quiz_formula_hint: "$l = \\sqrt{15^2 + 20^2} = 25$; $S = 1,1 \\cdot \\pi R l$",
    is_vip: false,
    sort_order: 2,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-3",
    code: "Dạng IV.3",
    group_name: "Ý 1: Hình không gian & Thực tế – 4 Dạng (1,00 điểm)",
    title: "Hình cầu & Thả vật làm dâng mực nước / Kem tan chảy",
    sub_score: "1,00 điểm",
    difficulty: "trung-binh",
    exam_years: ["2021", "2023", "2025"],
    keywords: ["hình cầu", "thả bi", "nước dâng lên", "kem tan chảy", "tràn nước", "IV.3"],
    recognition_signs:
      "Thả $n$ viên bi cầu bán kính $r$ chìm vào cốc trụ bán kính $R$; hoặc viên kem hình cầu tan chảy hết vào ốc quế hình nón hỏi có bị tràn ra ngoài không.",
    method_steps: [
      "Áp dụng bảo toàn thể tích: $\\pi R^2 \\cdot \\Delta h = n \\cdot \\frac{4}{3}\\pi r^3 \\Rightarrow \\Delta h = \\frac{4nr^3}{3R^2}$.",
      "Giữ nguyên $\\pi$ ở cả hai vế để rút gọn $\\pi$ sạch sẽ — không thay $3,14$ quá sớm!",
      "So sánh $h_0 + \\Delta h$ với chiều cao cốc $h$ (hoặc so sánh $V_{\\text{kem}}$ với $V_{\\text{ốc quế}}$) để kết luận có tràn hay không.",
    ],
    traps: [
      "Thay $\\pi \\approx 3,14$ sớm gây sai số làm tròn, trong khi giữ $\\pi$ rút gọn ra số cực đẹp!",
    ],
    example: {
      prompt:
        "Một cốc hình trụ bán kính đáy $R = 4\\text{ cm}$, cao $10\\text{ cm}$ đang chứa nước cao $7\\text{ cm}$. Thả chìm hoàn toàn 3 viên bi sắt hình cầu bán kính $r = 2\\text{ cm}$ vào cốc. Hỏi mực nước dâng thêm bao nhiêu cm và có tràn ra ngoài không?",
      steps: [
        {
          label: "Bước 1: Tính tổng thể tích 3 viên bi (giữ nguyên π)",
          points: "+0,50đ",
          content: "$V_{\\text{bi}} = 3 \\cdot \\frac{4}{3}\\pi r^3 = 4\\pi \\cdot 2^3 = 32\\pi\\text{ (cm}^3\\text{)}$.",
        },
        {
          label: "Bước 2: Tính Δh & Kiểm tra tràn",
          points: "+0,50đ",
          content:
            "Ta có $\\pi R^2 \\cdot \\Delta h = 32\\pi \\Leftrightarrow 16\\pi \\cdot \\Delta h = 32\\pi \\Leftrightarrow \\Delta h = 2\\text{ (cm)}$. Mực nước lúc sau cao $7 + 2 = 9\\text{ cm} < 10\\text{ cm}$ nên nước KHÔNG bị tràn.",
        },
      ],
      conclusion: "Mực nước dâng thêm $2\\text{ cm}$ và không bị tràn ra ngoài.",
    },
    practice_exercises: [
      {
        id: "b4-d3-ex1",
        prompt:
          "Một viên kem hình cầu bán kính $r = 3\\text{ cm}$ đặt lên ốc quế hình nón có bán kính đáy $R = 3\\text{ cm}$, chiều cao $h = 10\\text{ cm}$. Nếu kem tan chảy hết thì có tràn ra ngoài ốc quế không?",
        hint: "So sánh $V_{\\text{cầu}} = 36\\pi$ và $V_{\\text{nón}} = 30\\pi$.",
        answer: "Có tràn vì $V_{\\text{cầu}} = 36\\pi > V_{\\text{nón}} = 30\\pi$.",
      },
    ],
    quiz_prompt:
      "Thả chìm $n$ viên bi hình cầu bán kính $r$ vào cốc hình trụ bán kính $R$. Công thức tính độ cao mực nước dâng thêm $\\Delta h$ (đã rút gọn $\\pi$)?",
    quiz_formula_hint: "$\\Delta h = \\frac{4nr^3}{3R^2}$",
    is_vip: false,
    sort_order: 3,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-4",
    code: "Dạng IV.4",
    group_name: "Ý 1: Hình không gian & Thực tế – 4 Dạng (1,00 điểm)",
    title: "Quạt tròn, Vành khuyên & Góc nâng – Góc hạ (Hệ thức lượng)",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2021", "2023", "2024", "2025"],
    keywords: ["quạt tròn", "vành khuyên", "cần gạt nước", "quạt giấy", "góc nâng", "góc hạ", "IV.4"],
    recognition_signs:
      "Tính diện tích giấy dán chiếc quạt giấy, diện tích quét của cần gạt nước kính ô tô (vành khuyên); hoặc đo chiều cao tháp / khoảng cách hai ô tô qua góc nâng – góc hạ.",
    method_steps: [
      "Quạt vành khuyên (bán kính ngoài $R$, bán kính trong $r$, góc mở $n^\\circ$): $S = \\frac{\\pi(R^2 - r^2)n}{360}$ (nếu quạt giấy dán 2 mặt thì NHÂN ĐÔI!).",
      "Góc nâng / góc hạ: Kẻ tia nằm ngang tại mắt quan sát, dùng góc so le trong cho góc hạ rồi áp dụng tỉ số lượng giác $\\tan\\alpha = \\frac{\\text{đối}}{\\text{kề}}$ (nhớ cộng tầm mắt nếu đề cho!).",
    ],
    traps: [
      "Quên nhân đôi diện tích khi quạt giấy dán 2 mặt, hoặc để máy tính chế độ RAD thay vì DEG khi bấm $\\tan$!",
    ],
    example: {
      prompt:
        "Một chiếc quạt giấy khi mở hết tạo góc $150^\\circ$, nan quạt dài $R = 25\\text{ cm}$, phần dán giấy cách tâm $r = 10\\text{ cm}$. Tính diện tích giấy cần dùng để dán cả HAI MẶT chiếc quạt (lấy $\\pi \\approx 3,14$, làm tròn đến hàng đơn vị).",
      steps: [
        {
          label: "Bước 1: Tính diện tích 1 mặt hình quạt vành khuyên",
          points: "+0,50đ",
          content:
            "$S_{\\text{1 mặt}} = \\frac{\\pi(R^2 - r^2) \\cdot 150}{360} = \\frac{5\\pi(625 - 100)}{12} = \\frac{2625\\pi}{12} = 218,75\\pi \\approx 686,875\\text{ (cm}^2\\text{)}$.",
        },
        {
          label: "Bước 2: Nhân đôi cho 2 mặt & Làm tròn",
          points: "+0,50đ",
          content: "$S_{\\text{2 mặt}} = 2 \\cdot 686,875 = 1373,75 \\approx 1374\\text{ (cm}^2\\text{)}$.",
        },
      ],
      conclusion: "Cần khoảng $1374\\text{ cm}^2$ giấy để dán hai mặt quạt.",
    },
    practice_exercises: [
      {
        id: "b4-d4-ex1",
        prompt:
          "Đứng trên đỉnh ngọn hải đăng cao $50\\text{ m}$ nhìn xuống một con tàu dưới góc hạ $30^\\circ$. Tính khoảng cách từ tàu đến chân hải đăng (làm tròn 1 chữ số thập phân).",
        hint: "Góc so le trong tại tàu bằng $30^\\circ \\Rightarrow d = \\frac{50}{\\tan 30^\\circ} = 50\\sqrt{3}$.",
        answer: "$d \\approx 86,6\\text{ m}$.",
      },
    ],
    quiz_prompt:
      "Cần gạt nước ô tô quay góc $120^\\circ$, đầu ngoài cách trục $R = 50\\text{ cm}$, đầu trong cách trục $r = 10\\text{ cm}$. Công thức diện tích phần kính được gạt sạch?",
    quiz_formula_hint: "$S = \\frac{\\pi(R^2 - r^2) \\cdot 120}{360}$",
    is_vip: false,
    sort_order: 4,
  },

  // ===================== Ý 2a: TỨ GIÁC NỘI TIẾP =====================
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-5",
    code: "Dạng IV.5",
    group_name: "Ý 2a: Chứng minh Tứ giác nội tiếp (1,00 điểm)",
    title: "Chứng minh 4 điểm (hoặc 5 điểm) cùng thuộc một đường tròn / Tứ giác nội tiếp",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    keywords: ["tứ giác nội tiếp", "4 điểm cùng thuộc đường tròn", "góc 90 độ", "đường kính", "IV.5"],
    recognition_signs:
      "Câu a (1,00đ) của bài Hình học phẳng: 'Chứng minh tứ giác $ABCD$ nội tiếp' hoặc 'Chứng minh 4 điểm (5 điểm) cùng thuộc một đường tròn'.",
    method_steps: [
      "Chỉ rõ từng góc $90^\\circ$ kèm lý do đầy đủ (tính chất tiếp tuyến, đường cao, đường kính qua trung điểm dây cung, góc nội tiếp chắn nửa đường tròn).",
      "Chọn 1 trong 2 cách chuẩn biểu điểm:\n  • Tổng 2 góc đối bằng $180^\\circ$ (ví dụ $\\widehat{MAO} + \\widehat{MBO} = 180^\\circ$) $\\Rightarrow$ tứ giác nội tiếp (hoặc chỉ ra 2 tam giác vuông chung cạnh huyền $MO$ $\\Rightarrow$ 4 điểm thuộc đường tròn đường kính $MO$).\n  • Hai đỉnh kề nhau cùng nhìn 1 cạnh dưới góc $90^\\circ$.",
    ],
    traps: [
      "Ghi thiếu lý do vì sao góc bằng $90^\\circ$, hoặc thiếu cụm 'hai đỉnh kề nhau' khi dùng dấu hiệu cùng nhìn một đoạn thẳng!",
    ],
    example: {
      prompt:
        "Từ $M$ ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$ ($A, B$ là tiếp điểm) và gọi $I$ là trung điểm dây cung $CD$ không đi qua $O$. Chứng minh 5 điểm $M, A, I, O, B$ cùng thuộc một đường tròn.",
      steps: [
        {
          label: "Bước 1: Chứng minh 3 góc vuông tại A, B, I kèm lý do",
          points: "+0,50đ",
          content:
            "• $MA, MB$ là tiếp tuyến của $(O) \\Rightarrow \\widehat{MAO} = \\widehat{MBO} = 90^\\circ$.\n• $I$ là trung điểm dây $CD$ không qua tâm $O \\Rightarrow OI \\perp CD \\Rightarrow \\widehat{MIO} = 90^\\circ$.",
        },
        {
          label: "Bước 2: Kết luận 5 điểm thuộc đường tròn đường kính MO",
          points: "+0,50đ",
          content:
            "Ba tam giác vuông $\\triangle MAO, \\triangle MBO, \\triangle MIO$ cùng có cạnh huyền $MO$, nên 5 điểm $M, A, I, O, B$ cùng thuộc đường tròn đường kính $MO$ (tâm là trung điểm $MO$).",
        },
      ],
      conclusion: "Vậy 5 điểm $M, A, I, O, B$ cùng thuộc đường tròn đường kính $MO$.",
    },
    practice_exercises: [
      {
        id: "b4-d5-ex1",
        prompt:
          "Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, đường cao $BE, CF$ cắt nhau tại $H$. Chứng minh tứ giác $BFEC$ nội tiếp.",
        hint: "Chỉ ra $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ$ và hai đỉnh kề $E, F$ cùng nhìn cạnh $BC$ dưới góc $90^\\circ$.",
        answer: "Tứ giác $BFEC$ nội tiếp đường tròn đường kính $BC$.",
      },
    ],
    quiz_prompt:
      "Chứng minh 4 điểm $M, A, O, B$ cùng thuộc một đường tròn ($MA, MB$ là hai tiếp tuyến của $(O)$). Đường kính của đường tròn đó là đoạn nào?",
    quiz_formula_hint: "$\\widehat{MAO} = \\widehat{MBO} = 90^\\circ \\Rightarrow$ đường tròn đường kính $MO$",
    is_vip: false,
    sort_order: 5,
  },

  // ===================== Ý 2b: ĐỒNG DẠNG, TÍCH & 3 MÔ HÌNH KINH ĐIỂN =====================
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-6",
    code: "Dạng IV.6",
    group_name: "Ý 2b: Đồng dạng, Tích, Phân giác & 3 Mô hình kinh điển (1,00 điểm)",
    title: "Chứng minh Đẳng thức tích & Kỹ thuật bắc cầu (MA² = MC·MD = MH·MO)",
    sub_score: "1,00 điểm",
    difficulty: "trung-binh",
    exam_years: ["2019", "2021", "2023", "2025"],
    keywords: ["đẳng thức tích", "bắc cầu", "tam giác đồng dạng", "GDPT 2018", "IV.6"],
    recognition_signs:
      "Chứng minh $MA^2 = MC \\cdot MD$, $MC \\cdot MD = MH \\cdot MO$, $AE \\cdot AC = AF \\cdot AB$, hoặc $OH \\cdot OM = R^2$.",
    method_steps: [
      "Lập tỉ số cạnh để chọn đúng cặp tam giác đồng dạng (thường trường hợp góc – góc).",
      "Kỹ thuật bắc cầu: khi không đồng dạng trực tiếp, chứng minh cả hai tích cùng bằng một đại lượng trung gian ($MA^2$ hoặc $R^2$).",
      "LƯU Ý GDPT 2018: Muốn có $MA^2 = MH \\cdot MO$ hay $OH \\cdot OM = OA^2$, PHẢI chứng minh $\\triangle MHA \\sim \\triangle MAO$ (g.g) thay vì gọi tên 'hệ thức lượng'!",
    ],
    traps: [
      "Ghi sai thứ tự đỉnh tương ứng khi viết hai tam giác đồng dạng, hoặc dùng thẳng hệ thức lượng không chứng minh đồng dạng theo chuẩn GDPT 2018!",
    ],
    example: {
      prompt:
        "Từ $M$ ngoài $(O)$ kẻ tiếp tuyến $MA, MB$ ($H = MO \\cap AB$) và cát tuyến $MCD$. Chứng minh $MC \\cdot MD = MH \\cdot MO$ theo đúng chuẩn trình bày GDPT 2018.",
      steps: [
        {
          label: "Bước 1: Chứng minh MC·MD = MA² (qua ΔMAC ~ ΔMDA)",
          points: "+0,50đ",
          content:
            "Xét $\\triangle MAC$ và $\\triangle MDA$ có $\\widehat{AMD}$ chung và $\\widehat{MAC} = \\widehat{MDA}$ (cùng bằng $\\frac{1}{2}$ số đo cung $AC$). Suy ra $\\triangle MAC \\sim \\triangle MDA$ (g.g) $\\Rightarrow MA^2 = MC \\cdot MD$ (1).",
        },
        {
          label: "Bước 2: Chứng minh MH·MO = MA² (chứng minh đồng dạng chuẩn GDPT 2018)",
          points: "+0,50đ",
          content:
            "Vì $MO$ là trung trực của $AB$ nên $MO \\perp AB$ tại $H$. Xét $\\triangle MHA$ và $\\triangle MAO$ có $\\widehat{MHA} = \\widehat{MAO} = 90^\\circ$ và $\\widehat{AMO}$ chung $\\Rightarrow \\triangle MHA \\sim \\triangle MAO$ (g.g) $\\Rightarrow MA^2 = MH \\cdot MO$ (2).\nTừ (1) và (2) $\\Rightarrow MC \\cdot MD = MH \\cdot MO$.",
        },
      ],
      conclusion: "Vậy $MC \\cdot MD = MH \\cdot MO$.",
    },
    practice_exercises: [
      {
        id: "b4-d6-ex1",
        prompt:
          "Cho $\\triangle ABC$ nhọn có hai đường cao $BE, CF$. Chứng minh $AE \\cdot AC = AF \\cdot AB$.",
        hint: "Chứng minh $\\triangle AEB \\sim \\triangle AFC$ (g.g).",
        answer: "$\\frac{AE}{AF} = \\frac{AB}{AC} \\Rightarrow AE \\cdot AC = AF \\cdot AB$.",
      },
    ],
    quiz_prompt:
      "Theo chuẩn chấm thi GDPT 2018 Hà Nội, để chứng minh $MA^2 = MH \\cdot MO$ trong $\\triangle MAO$ vuông tại $A$ đường cao $AH$, ta phải làm gì?",
    quiz_formula_hint: "Chứng minh $\\triangle MHA \\sim \\triangle MAO$ (g.g) rồi suy ra tỉ số cạnh (không dùng tắt hệ thức lượng!)",
    is_vip: false,
    sort_order: 6,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-7",
    code: "Dạng IV.7",
    group_name: "Ý 2b: Đồng dạng, Tích, Phân giác & 3 Mô hình kinh điển (1,00 điểm)",
    title: "Tứ giác nội tiếp bậc 2 (c.g.c), Tia phân giác & Chứng minh Vuông góc",
    sub_score: "1,00 điểm",
    difficulty: "van-dung",
    exam_years: ["2020", "2022", "2024", "2025"],
    keywords: ["tứ giác nội tiếp bậc 2", "c.g.c", "CHOD nội tiếp", "phân giác", "OA ⊥ EF", "IV.7"],
    recognition_signs:
      "Chứng minh tứ giác $CHOD$ nội tiếp (không có góc vuông sẵn!), chứng minh $AB$ là phân giác $\\widehat{CHD}$, hoặc chứng minh $OA \\perp EF$ trong tam giác nhọn có 2 đường cao $BE, CF$.",
    method_steps: [
      "Tứ giác nội tiếp bậc 2: Từ đẳng thức tích $MC \\cdot MD = MH \\cdot MO \\Rightarrow \\frac{MC}{MO} = \\frac{MH}{MD}$, kết hợp góc chung $\\widehat{HMC} \\Rightarrow \\triangle MHC \\sim \\triangle MDO$ (c.g.c) $\\Rightarrow \\widehat{MHC} = \\widehat{MDO} \\Rightarrow CHOD$ nội tiếp!",
      "Chứng minh $OA \\perp EF$: Kẻ tiếp tuyến phụ $Ax$ của $(O)$ tại $A$, chứng minh $\\widehat{xAB} = \\widehat{ACB} = \\widehat{AEF} \\Rightarrow Ax \\parallel EF$, mà $OA \\perp Ax \\Rightarrow OA \\perp EF$!",
    ],
    traps: [
      "Quên chỉ rõ hai góc xen giữa bằng nhau khi chứng minh tam giác đồng dạng theo trường hợp c.g.c!",
    ],
    example: {
      prompt:
        "Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, đường cao $BE, CF$. Chứng minh $OA \\perp EF$.",
      steps: [
        {
          label: "Bước 1: Chứng minh ∠AEF = ∠ABC từ tứ giác nội tiếp BFEC",
          points: "+0,50đ",
          content:
            "Tứ giác $BFEC$ nội tiếp (vì $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ$) $\\Rightarrow \\widehat{AEF} = \\widehat{ABC}$ (góc ngoài bằng góc trong đối diện).",
        },
        {
          label: "Bước 2: Kẻ tiếp tuyến phụ Ax // EF => OA ⊥ EF",
          points: "+0,50đ",
          content:
            "Kẻ tiếp tuyến $Ax$ của $(O)$ tại $A$ (nằm cùng phía $C$ so với $AB$). Ta có $\\widehat{xAC} = \\widehat{ABC}$ (cùng chắn cung $AC$). Suy ra $\\widehat{xAC} = \\widehat{AEF}$ ở vị trí so le trong $\\Rightarrow Ax \\parallel EF$. Mà $OA \\perp Ax \\Rightarrow OA \\perp EF$.",
        },
      ],
      conclusion: "Vậy $OA \\perp EF$.",
    },
    practice_exercises: [
      {
        id: "b4-d7-ex1",
        prompt:
          "Từ tứ giác $CHOD$ nội tiếp (trong mô hình 2 tiếp tuyến $MA, MB$ và cát tuyến $MCD$), chứng minh $AB$ là tia phân giác $\\widehat{CHD}$.",
        hint: "$\\widehat{CHM} = \\widehat{ODM} = \\widehat{OCD} = \\widehat{OHD}$, từ đó hai góc kề phụ $\\widehat{CHA} = \\widehat{DHA}$.",
        answer: "Suy ra $HA$ (tức $AB$) là phân giác $\\widehat{CHD}$.",
      },
    ],
    quiz_prompt:
      "Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, đường cao $BE, CF$. Đường phụ kinh điển nhất để chứng minh $OA \\perp EF$ là gì?",
    quiz_formula_hint: "Kẻ tiếp tuyến phụ $Ax$ tại $A \\Rightarrow Ax \\parallel EF$ (góc so le trong $= \\widehat{ABC}$) $\\Rightarrow OA \\perp EF$",
    is_vip: false,
    sort_order: 7,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-8",
    code: "Dạng IV.8 (Mô hình 1)",
    group_name: "Ý 2b: Đồng dạng, Tích, Phân giác & 3 Mô hình kinh điển (1,00 điểm)",
    title: "Mô hình kinh điển 1: Hai tiếp tuyến MA, MB & Cát tuyến MCD",
    sub_score: "Trọn bộ 3,00đ",
    difficulty: "van-dung",
    exam_years: ["2019", "2021", "2023", "2025"],
    keywords: ["mô hình 1", "hai tiếp tuyến", "cát tuyến", "CHOD nội tiếp", "6 kết quả xương sống", "IV.8"],
    recognition_signs:
      "Điểm $M$ ngoài $(O)$, kẻ 2 tiếp tuyến $MA, MB$, cát tuyến $MCD$, gọi $H = OM \\cap AB$ và $I$ là trung điểm $CD$. Mô hình xuất hiện nhiều nhất trong lịch sử đề thi Hà Nội!",
    method_steps: [
      "Thuộc lòng Chuỗi 6 kết quả xương sống để nhìn ra toàn bộ câu a, b, c trong 30 giây:",
      "(1) 5 điểm $M, A, I, O, B$ cùng thuộc đường tròn đường kính $MO$.",
      "(2) $MA^2 = MB^2 = MC \\cdot MD = MH \\cdot MO$ và $OH \\cdot OM = R^2$.",
      "(3) $\\triangle MHC \\sim \\triangle MDO$ (c.g.c) $\\Rightarrow$ tứ giác $CHOD$ nội tiếp.",
      "(4) $AB$ là tia phân giác của $\\widehat{CHD}$ và $MO$ là phân giác góc ngoài $\\widehat{CHD}$.",
      "(5) Gọi $K = OI \\cap AB \\Rightarrow OK \\cdot OI = OH \\cdot OM = R^2 \\Rightarrow KC, KD$ là tiếp tuyến của $(O)$!",
    ],
    traps: [
      "Vẽ cát tuyến $MCD$ đi quá gần tâm $O$ khiến các điểm $H, I, O$ dính sát nhau khó nhìn hình!",
    ],
    example: {
      prompt:
        "Trong Mô hình 1 ($M$ ngoài $(O)$, tiếp tuyến $MA, MB$, cát tuyến $MCD$, $I$ trung điểm $CD$, $H = OM \\cap AB$). Gọi $K = OI \\cap AB$. Chứng minh $KC$ là tiếp tuyến của $(O)$.",
      steps: [
        {
          label: "Bước 1: Chứng minh OI·OK = OH·OM = R²",
          points: "+0,50đ",
          content:
            "Xét $\\triangle OIK$ và $\\triangle OHM$ có $\\widehat{OIK} = \\widehat{OHM} = 90^\\circ$ và $\\widehat{KOM}$ chung $\\Rightarrow \\triangle OIK \\sim \\triangle OHM$ (g.g) $\\Rightarrow OI \\cdot OK = OH \\cdot OM = OA^2 = OC^2$.",
        },
        {
          label: "Bước 2: Chứng minh ΔOIC ~ ΔOCK => ∠OCK = 90°",
          points: "+0,50đ",
          content:
            "Từ $OI \\cdot OK = OC^2 \\Rightarrow \\frac{OI}{OC} = \\frac{OC}{OK}$, kết hợp $\\widehat{IOC}$ chung $\\Rightarrow \\triangle OIC \\sim \\triangle OCK$ (c.g.c) $\\Rightarrow \\widehat{OCK} = \\widehat{OIC} = 90^\\circ \\Rightarrow KC \\perp OC$ tại $C \\in (O)$ nên $KC$ là tiếp tuyến của $(O)$.",
        },
      ],
      conclusion: "Vậy $KC$ (và tương tự $KD$) là tiếp tuyến của $(O)$.",
    },
    practice_exercises: [
      {
        id: "b4-d8-ex1",
        prompt:
          "Trong Mô hình 1, nếu $M$ di động trên đường thẳng $d$ cố định ($O \\notin d$), chứng minh dây $AB$ luôn đi qua một điểm cố định.",
        hint: "Hạ $OI \\perp d$, gọi $K = AB \\cap OI$, chứng minh $OK = \\frac{R^2}{OI}$ không đổi.",
        answer: "$AB$ luôn đi qua điểm $K$ cố định trên $OI$ với $OK = \\frac{R^2}{OI}$.",
      },
    ],
    quiz_prompt:
      "Trong Mô hình 1 ($MA, MB$ tiếp tuyến, $MCD$ cát tuyến, $I$ trung điểm $CD$, $K = OI \\cap AB$). Tích $OI \\cdot OK$ bằng đại lượng không đổi nào?",
    quiz_formula_hint: "$OI \\cdot OK = OH \\cdot OM = R^2 \\Rightarrow KC, KD$ là tiếp tuyến của $(O)$",
    is_vip: false,
    sort_order: 8,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-9",
    code: "Dạng IV.9 (Mô hình 2)",
    group_name: "Ý 2b: Đồng dạng, Tích, Phân giác & 3 Mô hình kinh điển (1,00 điểm)",
    title: "Mô hình kinh điển 2: ΔABC nhọn, 3 đường cao & Đường kính AK",
    sub_score: "Trọn bộ 3,00đ",
    difficulty: "van-dung",
    exam_years: ["2018", "2020", "2022", "2024"],
    keywords: ["mô hình 2", "3 đường cao", "trực tâm H", "đường kính AK", "BHCK hình bình hành", "AH = 2OM", "IV.9"],
    recognition_signs:
      "$\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, 3 đường cao $AD, BE, CF$ cắt nhau tại trực tâm $H$, kẻ đường kính $AK$, $M$ là trung điểm $BC$.",
    method_steps: [
      "Thuộc lòng Chuỗi 6 kết quả xương sống của Mô hình Trực tâm:",
      "(1) 6 tứ giác nội tiếp sẵn: $AEHF, BFHD, CEHD$ (tổng góc đối $180^\\circ$) và $BFEC, AFDC, ABDE$ (2 đỉnh kề nhìn cạnh góc $90^\\circ$).",
      "(2) $\\triangle AEF \\sim \\triangle ABC$ (c.g.c), $\\frac{EF}{BC} = \\cos A$ và $OA \\perp EF$.",
      "(3) $H$ là tâm đường tròn nội tiếp $\\triangle DEF$ (tức $DA, EB, FC$ là 3 đường phân giác của $\\triangle DEF$).",
      "(4) Tứ giác $BHCK$ là hình bình hành $\\Rightarrow H, M, K$ thẳng hàng và $AH = 2OM$.",
      "(5) Điểm đối xứng của $H$ qua $BC$ (và qua trung điểm $M$) đều nằm trên đường tròn $(O)$!",
    ],
    traps: [
      "Vẽ $\\triangle ABC$ quá cân ($AB \\approx AC$) khiến $H, O, M$ gần thẳng hàng gây ngộ nhận hình vẽ! Luôn vẽ $AB < AC$ rõ rệt.",
    ],
    example: {
      prompt:
        "Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, 3 đường cao $AD, BE, CF$ trực tâm $H$. Chứng minh $H$ là tâm đường tròn nội tiếp $\\triangle DEF$.",
      steps: [
        {
          label: "Bước 1: Chứng minh DA là phân giác ∠EDF",
          points: "+0,50đ",
          content:
            "Tứ giác $BFHD$ nội tiếp $\\Rightarrow \\widehat{FDH} = \\widehat{FBH}$ (cùng chắn cung $FH$). Tứ giác $CEHD$ nội tiếp $\\Rightarrow \\widehat{EDH} = \\widehat{ECH}$. Mà $\\widehat{FBH} = \\widehat{ECH}$ (cùng phụ $\\widehat{BAC}$) $\\Rightarrow \\widehat{FDH} = \\widehat{EDH} \\Rightarrow DA$ là phân giác $\\widehat{EDF}$.",
        },
        {
          label: "Bước 2: Tương tự với EB => Kết luận tâm nội tiếp",
          points: "+0,50đ",
          content:
            "Chứng minh hoàn toàn tương tự, $EB$ là tia phân giác $\\widehat{DEF}$. Vì $H = DA \\cap EB$ là giao điểm hai đường phân giác trong của $\\triangle DEF$ nên $H$ là tâm đường tròn nội tiếp $\\triangle DEF$.",
        },
      ],
      conclusion: "Vậy $H$ là tâm đường tròn nội tiếp tam giác trực tâm $\\triangle DEF$.",
    },
    practice_exercises: [
      {
        id: "b4-d9-ex1",
        prompt:
          "Trong Mô hình 2, chứng minh $BHCK$ là hình bình hành và $AH = 2OM$ ($M$ là trung điểm $BC$).",
        hint: "$BK \\perp AB$ và $CH \\perp AB \\Rightarrow BK \\parallel CH$; tương tự $CK \\parallel BH$. Sau đó $OM$ là đường trung bình $\\triangle AHK$.",
        answer: "$BHCK$ là hình bình hành $\\Rightarrow M$ là trung điểm $HK \\Rightarrow OM = \\frac{1}{2}AH$.",
      },
    ],
    quiz_prompt:
      "Trong $\\triangle ABC$ nhọn nội tiếp $(O)$, 3 đường cao $AD, BE, CF$ trực tâm $H$, đường kính $AK$, $M$ trung điểm $BC$. Mối liên hệ giữa $AH$ và $OM$ là gì?",
    quiz_formula_hint: "$BHCK$ là hình bình hành $\\Rightarrow H, M, K$ thẳng hàng $\\Rightarrow OM$ là đường trung bình $\\triangle AHK \\Rightarrow AH = 2OM$",
    is_vip: false,
    sort_order: 9,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-10",
    code: "Dạng IV.10 (Mô hình 3)",
    group_name: "Ý 2b: Đồng dạng, Tích, Phân giác & 3 Mô hình kinh điển (1,00 điểm)",
    title: "Mô hình kinh điển 3: Đường kính AB, Dây vuông góc & Tiếp tuyến tại A",
    sub_score: "Trọn bộ 3,00đ",
    difficulty: "trung-binh",
    exam_years: ["2019", "2022", "2024", "2025"],
    keywords: ["mô hình 3", "đường kính AB", "tiếp tuyến Ax", "BC.BD = 4R²", "trung điểm CH", "IV.10"],
    recognition_signs:
      "Đường tròn $(O; R)$ đường kính $AB$, điểm $C$ trên $(O)$, kẻ $CH \\perp AB$ hoặc kẻ tiếp tuyến $Ax$ cắt $BC$ tại $D$, tiếp tuyến tại $C$ cắt $Ax$ tại $M$.",
    method_steps: [
      "Tận dụng ngay góc nội tiếp chắn nửa đường tròn: $\\widehat{ACB} = 90^\\circ$.",
      "Chuỗi kết quả xương sống: (1) $\\triangle BCA \\sim \\triangle BAD$ (g.g) $\\Rightarrow BC \\cdot BD = AB^2 = 4R^2$ (không đổi); (2) $M$ là trung điểm $AD$ (vì $MC = MA$ và $\\triangle MCD$ cân tại $M$); (3) $OM \\parallel BD$; (4) Giao điểm $I$ của $BM$ và $CH$ là TRUNG ĐIỂM của $CH$ (chứng minh bằng định lý Thales!).",
    ],
    traps: [
      "Quên tận dụng $CH \\parallel AD$ (cùng vuông góc $AB$) để dùng hệ quả định lý Thales chứng minh $I$ là trung điểm $CH$!",
    ],
    example: {
      prompt:
        "Cho $(O; R)$ đường kính $AB$, điểm $C \\in (O)$ ($C \\ne A, B$). Tiếp tuyến tại $A$ cắt tia $BC$ tại $D$. Tiếp tuyến tại $C$ cắt $AD$ tại $M$. Chứng minh $M$ là trung điểm $AD$ và $BC \\cdot BD = 4R^2$.",
      steps: [
        {
          label: "Bước 1: Chứng minh M là trung điểm AD",
          points: "+0,50đ",
          content:
            "Theo tính chất 2 tiếp tuyến cắt nhau: $MA = MC \\Rightarrow \\widehat{MAC} = \\widehat{MCA}$. Vì $\\widehat{ACB} = 90^\\circ \\Rightarrow \\widehat{ACD} = 90^\\circ$, suy ra $\\widehat{MCD} = 90^\\circ - \\widehat{MCA} = 90^\\circ - \\widehat{MAC} = \\widehat{MDC} \\Rightarrow \\triangle MCD$ cân tại $M \\Rightarrow MC = MD$. Do đó $MA = MD$ hay $M$ là trung điểm $AD$.",
        },
        {
          label: "Bước 2: Chứng minh BC·BD = 4R²",
          points: "+0,50đ",
          content:
            "Xét $\\triangle BCA$ và $\\triangle BAD$ có $\\widehat{BCA} = \\widehat{BAD} = 90^\\circ$ và $\\widehat{B}$ chung $\\Rightarrow \\triangle BCA \\sim \\triangle BAD$ (g.g) $\\Rightarrow BC \\cdot BD = AB^2 = (2R)^2 = 4R^2$.",
        },
      ],
      conclusion: "Vậy $M$ là trung điểm $AD$ và $BC \\cdot BD = 4R^2$ không đổi.",
    },
    practice_exercises: [
      {
        id: "b4-d10-ex1",
        prompt:
          "Trong Mô hình 3 trên, kẻ $CH \\perp AB$ tại $H$, gọi $I = BM \\cap CH$. Chứng minh $I$ là trung điểm của $CH$.",
        hint: "Dùng hệ quả Thales với $CH \\parallel AD$: $\\frac{IH}{MA} = \\frac{BI}{BM} = \\frac{CI}{MD}$ (hoặc $\\frac{CI}{MD} = \\frac{BC}{BD}...$), vì $MA = MD \\Rightarrow IH = IC$.",
        answer: "$\\frac{IH}{MA} = \\frac{IC}{MD}$ mà $MA = MD \\Rightarrow IH = IC$.",
      },
    ],
    quiz_prompt:
      "Đường tròn $(O; R)$ đường kính $AB$, tiếp tuyến tại $A$ cắt $BC$ tại $D$. Tích $BC \\cdot BD$ bằng bao nhiêu?",
    quiz_formula_hint: "$\\triangle BCA \\sim \\triangle BAD \\Rightarrow BC \\cdot BD = AB^2 = 4R^2$ (không đổi)",
    is_vip: false,
    sort_order: 10,
  },

  // ===================== Ý 2c: 4 DẠNG NÂNG CAO HÌNH HỌC PHẲNG =====================
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-11",
    code: "Dạng IV.11",
    group_name: "Ý 2c: Nâng cao Hình học phẳng – 4 Dạng (1,00 điểm)",
    title: "Chứng minh 3 điểm thẳng hàng",
    sub_score: "0,50 – 1,00 điểm",
    difficulty: "van-dung",
    exam_years: ["2020", "2022", "2024", "2025"],
    keywords: ["3 điểm thẳng hàng", "hình bình hành", "tiên đề Euclid", "góc bẹt 180°", "IV.11"],
    recognition_signs:
      "Câu cuối (Ý 2c) yêu cầu chứng minh 3 điểm $P, Q, R$ thẳng hàng.",
    method_steps: [
      "4 công cụ chủ lực theo thứ tự ưu tiên:",
      "(1) Trung điểm 2 đường chéo của một hình bình hành (ví dụ $BHCK$ $\\Rightarrow H, M, K$ thẳng hàng).",
      "(2) Cùng vuông góc với 1 đường thẳng thứ ba (hoặc cùng nằm trên đường trung trực một đoạn thẳng).",
      "(3) Tiên đề Euclid: qua 1 điểm chỉ kẻ được duy nhất 1 đường thẳng song song với đường thẳng cho trước.",
      "(4) Cộng hai góc kề tạo góc bẹt $180^\\circ$ ($\\widehat{PQx} + \\widehat{xQR} = 180^\\circ$).",
    ],
    traps: [
      "Ngộ nhận hình vẽ (dùng tính chất thẳng hàng chưa chứng minh để lập luận ngược lại!).",
    ],
    example: {
      prompt:
        "Cho $\\triangle ABC$ nhọn nội tiếp $(O)$ đường kính $AK$, trực tâm $H$, $M$ là trung điểm $BC$. Chứng minh $H, M, K$ thẳng hàng.",
      steps: [
        {
          label: "Bước 1: Chứng minh BHCK là hình bình hành",
          points: "+0,50đ",
          content:
            "Ta có $\\widehat{ABK} = \\widehat{ACK} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn) $\\Rightarrow BK \\perp AB, CK \\perp AC$. Mà $CH \\perp AB, BH \\perp AC$ nên $BH \\parallel CK$ và $CH \\parallel BK \\Rightarrow BHCK$ là hình bình hành.",
        },
        {
          label: "Bước 2: Hai đường chéo cắt nhau tại trung điểm M",
          points: "+0,50đ",
          content:
            "Trong hình bình hành $BHCK$, hai đường chéo $BC$ và $HK$ cắt nhau tại trung điểm mỗi đường. Vì $M$ là trung điểm $BC$ nên $M$ cũng là trung điểm $HK \\Rightarrow H, M, K$ thẳng hàng.",
        },
      ],
      conclusion: "Vậy 3 điểm $H, M, K$ thẳng hàng.",
    },
    practice_exercises: [
      {
        id: "b4-d11-ex1",
        prompt:
          "Từ ví dụ trên, gọi $G$ là trọng tâm $\\triangle ABC$. Chứng minh $O, G, H$ thẳng hàng.",
        hint: "Gọi $G' = OH \\cap AM$, dùng $OM \\parallel AH$ và $OM = \\frac{1}{2}AH$ theo Thales chứng minh $G'M = \\frac{1}{3}AM \\Rightarrow G' \\equiv G$.",
        answer: "$O, G, H$ thẳng hàng (đường thẳng Euler).",
      },
    ],
    quiz_prompt:
      "Nêu 4 công cụ chủ lực để chứng minh 3 điểm thẳng hàng ở Ý 2c bài Hình học Hà Nội?",
    quiz_formula_hint: "(1) Đường chéo hình bình hành; (2) Cùng vuông góc; (3) Tiên đề Euclid cùng song song; (4) Tổng góc $180^\\circ$",
    is_vip: true,
    sort_order: 11,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-12",
    code: "Dạng IV.12",
    group_name: "Ý 2c: Nâng cao Hình học phẳng – 4 Dạng (1,00 điểm)",
    title: "Chứng minh 3 đường thẳng đồng quy",
    sub_score: "0,50 – 1,00 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2021", "2023", "2025"],
    keywords: ["3 đường đồng quy", "trực tâm", "giao điểm K", "IV.12"],
    recognition_signs:
      "Chứng minh 3 đường thẳng $d_1, d_2, d_3$ cùng đi qua một điểm (thường tận dụng trực tiếp kết quả ở Ý 2b).",
    method_steps: [
      "Cách 1 (Quy về thẳng hàng): Gọi $K = d_1 \\cap d_2$, sau đó chứng minh $K \\in d_3$ (hoặc chứng minh 3 điểm thẳng hàng đi qua $K$).",
      "Cách 2 (Điểm đặc biệt trong tam giác phụ): Chỉ ra 3 đường thẳng đó chính là 3 đường cao (hoặc 3 trung tuyến, 3 phân giác, 3 trung trực) của một tam giác phụ!",
    ],
    traps: [
      "Bỏ qua mối liên kết với Ý 2b — thực tế 90% bài đồng quy ở Hà Nội dùng trực tiếp tiếp tuyến thứ hai hoặc đẳng thức tích vừa chứng minh ở câu b!",
    ],
    example: {
      prompt:
        "Từ $M$ ngoài $(O)$ kẻ tiếp tuyến $MA, MB$ và cát tuyến $MCD$. Tiếp tuyến tại $C$ và $D$ của $(O)$ cắt nhau tại $K$. Chứng minh 3 đường thẳng $AB, CK, DK$ đồng quy (tức $K \\in AB$).",
      steps: [
        {
          label: "Bước 1: Gọi K' = AB ∩ OI (I là trung điểm CD)",
          points: "+0,50đ",
          content:
            "Gọi $I$ là trung điểm $CD$, $H = OM \\cap AB$, $K' = OI \\cap AB$. Chứng minh tương tự Mô hình 1 (Dạng IV.8): $OI \\cdot OK' = OH \\cdot OM = R^2 = OC^2 = OD^2$.",
        },
        {
          label: "Bước 2: Suy ra K'C, K'D là tiếp tuyến => K' ≡ K ∈ AB",
          points: "+0,50đ",
          content:
            "Từ đó suy ra $K'C$ và $K'D$ là hai tiếp tuyến của $(O)$ tại $C, D$. Vậy giao điểm $K$ của hai tiếp tuyến tại $C, D$ trùng với $K' \\in AB \\Rightarrow AB, CK, DK$ đồng quy tại $K$.",
        },
      ],
      conclusion: "Vậy 3 đường thẳng $AB, CK, DK$ đồng quy tại $K$.",
    },
    practice_exercises: [
      {
        id: "b4-d12-ex1",
        prompt:
          "Trong Mô hình 3 (đường kính $AB$, $C \\in (O)$, $CH \\perp AB$, tiếp tuyến tại $A$ và $C$ cắt nhau tại $M$, $D = BC \\cap AM$), chứng minh $AC, OM$ và đường trung bình $\\triangle ABD$ đồng quy.",
        hint: "Chỉ ra giao điểm là trung điểm $AC$ và $M$ là trung điểm $AD$.",
        answer: "3 đường thẳng đồng quy tại trung điểm $E$ của $AC$.",
      },
    ],
    quiz_prompt:
      "Muốn chứng minh 3 đường thẳng $d_1, d_2, d_3$ đồng quy bằng phương pháp quy về thẳng hàng, ta bắt đầu bước 1 như thế nào?",
    quiz_formula_hint: "Gọi $K = d_1 \\cap d_2$, rồi chứng minh $K \\in d_3$ (hoặc 3 đường là 3 đường cao/trung tuyến của 1 tam giác phụ)",
    is_vip: true,
    sort_order: 12,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-13",
    code: "Dạng IV.13",
    group_name: "Ý 2c: Nâng cao Hình học phẳng – 4 Dạng (1,00 điểm)",
    title: "Điểm cố định & Đường thẳng cố định",
    sub_score: "0,50 – 1,00 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2020", "2022", "2024"],
    keywords: ["điểm cố định", "đường thẳng cố định", "OK = R²/OI", "tâm đường tròn ngoại tiếp", "IV.13"],
    recognition_signs:
      "Điểm $M$ di động trên đường thẳng $d$ cố định (hoặc $A$ di động trên cung $BC$), chứng minh dây $AB$ luôn đi qua một điểm cố định $K$ hoặc tâm đường tròn ngoại tiếp luôn chạy trên một đường thẳng cố định.",
    method_steps: [
      "Kẻ đường vuông góc cố định $OI \\perp d$, gọi $K = OI \\cap AB$.",
      "Chứng minh $\\triangle OHK \\sim \\triangle OIM$ (g.g) $\\Rightarrow OK \\cdot OI = OH \\cdot OM = R^2 \\Rightarrow OK = \\frac{R^2}{OI}$ (không đổi).",
      "Khẳng định rõ: $K$ thuộc tia $OI$ cố định và cách $O$ một khoảng không đổi $\\frac{R^2}{OI}$ nên $K$ cố định! (Với tâm đường tròn qua 2 điểm cố định $P, Q$: tâm luôn nằm trên đường trung trực cố định của $PQ$).",
    ],
    traps: [
      "Chỉ viết $OK = \\frac{R^2}{OI}$ không đổi mà QUÊN chỉ rõ $K$ nằm trên tia cố định $OI$!",
    ],
    example: {
      prompt:
        "Cho $(O; R)$ và đường thẳng $d$ không cắt $(O)$, hạ $OI \\perp d$. Từ $M \\in d$ kẻ tiếp tuyến $MA, MB$ tới $(O)$. Chứng minh $AB$ luôn đi qua điểm cố định $K$.",
      steps: [
        {
          label: "Bước 1: Chứng minh ΔOHK ~ ΔOIM (K = AB ∩ OI)",
          points: "+0,50đ",
          content:
            "Gọi $H = MO \\cap AB$ và $K = AB \\cap OI$. Ta có $\\widehat{OHK} = \\widehat{OIM} = 90^\\circ$ và $\\widehat{IOH}$ chung $\\Rightarrow \\triangle OHK \\sim \\triangle OIM$ (g.g) $\\Rightarrow OK \\cdot OI = OH \\cdot OM$.",
        },
        {
          label: "Bước 2: Chứng minh OK = R²/OI không đổi & Kết luận",
          points: "+0,50đ",
          content:
            "Vì $OH \\cdot OM = OA^2 = R^2$ (từ $\\triangle OHA \\sim \\triangle OAM$) nên $OK = \\frac{R^2}{OI}$ không đổi. Do $K$ thuộc tia $OI$ cố định nên $K$ là điểm cố định.",
        },
      ],
      conclusion: "Vậy dây $AB$ luôn đi qua điểm $K$ cố định trên đoạn $OI$ với $OK = \\frac{R^2}{OI}$.",
    },
    practice_exercises: [
      {
        id: "b4-d13-ex1",
        prompt:
          "Từ $M$ chạy trên $d$ ngoài $(O)$, chứng minh tâm đường tròn ngoại tiếp $\\triangle MAB$ luôn nằm trên một đường thẳng cố định? (Hoặc tâm đường tròn ngoại tiếp $\\triangle OAB$ luôn nằm trên $OM$).",
        hint: "Tâm đường tròn ngoại tiếp $\\triangle MAB$ chính là trung điểm $J$ của $MO$, khi $M$ chạy trên $d$ thì $J$ chạy trên đường trung bình song song với $d$ và cách $O$ một khoảng $\\frac{OI}{2}$!",
        answer: "$J$ chạy trên đường thẳng cố định song song $d$ và cách $O$ bằng $\\frac{OI}{2}$.",
      },
    ],
    quiz_prompt:
      "Điểm $M$ di động trên đường thẳng $d$ ngoài $(O; R)$ ($OI \\perp d$), kẻ 2 tiếp tuyến $MA, MB$. Điểm cố định $K$ mà $AB$ luôn đi qua cách $O$ một khoảng bằng bao nhiêu?",
    quiz_formula_hint: "$OK = \\frac{R^2}{OI}$ (nằm trên tia $OI$ cố định)",
    is_vip: true,
    sort_order: 13,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-14",
    code: "Dạng IV.14",
    group_name: "Ý 2c: Nâng cao Hình học phẳng – 4 Dạng (1,00 điểm)",
    title: "Cực trị hình học (Max / Min Diện tích, Chu vi, Độ dài đoạn thẳng)",
    sub_score: "0,50 – 1,00 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2019", "2021", "2023", "2025"],
    keywords: ["cực trị hình học", "diện tích lớn nhất", "chu vi lớn nhất", "đường vuông góc ≤ đường xiên", "dây cung ≤ đường kính", "IV.14"],
    recognition_signs:
      "Tìm vị trí điểm di động $C$ (hoặc $M$) để diện tích tam giác/tứ giác, chu vi hoặc độ dài dây cung đạt GTLN / GTNN.",
    method_steps: [
      "3 bất đẳng thức hình học cốt lõi:",
      "(1) Đường vuông góc $\\le$ đường xiên ($CH \\le OC = R$).",
      "(2) Dây cung $\\le$ đường kính ($CD \\le 2R$).",
      "(3) BĐT AM-GM kết hợp Pythagore ($x^2 + y^2 = 4R^2$): $(x + y)^2 \\le 2(x^2 + y^2) \\Rightarrow x + y \\le 2R\\sqrt{2}$ và $xy \\le \\frac{x^2 + y^2}{2} = 2R^2$.",
      "LUÔN chỉ rõ vị trí cụ thể của điểm di động xảy ra dấu '=' (ví dụ: $C$ là điểm chính giữa cung $AB$).",
    ],
    traps: [
      "Chứng minh được $S \\le R^2$ nhưng QUÊN chỉ ra vị trí cụ thể của điểm $C$ khi dấu '=' xảy ra!",
    ],
    example: {
      prompt:
        "Cho nửa đường tròn $(O; R)$ đường kính $AB$, điểm $C$ di chuyển trên nửa đường tròn (khác $A, B$). Tìm vị trí của $C$ để chu vi $\\triangle ABC$ lớn nhất.",
      steps: [
        {
          label: "Bước 1: Dùng Pythagore & BĐT (x + y)² ≤ 2(x² + y²)",
          points: "+0,50đ",
          content:
            "Vì $\\triangle ABC$ vuông tại $C$ nên $CA^2 + CB^2 = AB^2 = 4R^2$. Áp dụng BĐT $(CA + CB)^2 \\le 2(CA^2 + CB^2) = 8R^2 \\Rightarrow CA + CB \\le 2R\\sqrt{2}$.",
        },
        {
          label: "Bước 2: Kết luận Max chu vi & Vị trí điểm C",
          points: "+0,50đ",
          content:
            "Chu vi $P_{\\triangle ABC} = AB + CA + CB \\le 2R + 2R\\sqrt{2} = 2R(1 + \\sqrt{2})$. Dấu '=' xảy ra khi $CA = CB \\Leftrightarrow C$ là điểm chính giữa cung $AB$.",
        },
      ],
      conclusion: "Chu vi $\\triangle ABC$ lớn nhất bằng $2R(1 + \\sqrt{2})$ khi $C$ là điểm chính giữa cung $AB$.",
    },
    practice_exercises: [
      {
        id: "b4-d14-ex1",
        prompt:
          "Với giả thiết trên, tìm vị trí điểm $C$ để diện tích $\\triangle ABC$ lớn nhất.",
        hint: "$S_{\\triangle ABC} = \\frac{1}{2}AB \\cdot CH = R \\cdot CH \\le R \\cdot OC = R^2$.",
        answer: "$\\max S = R^2$ khi $C$ là điểm chính giữa cung $AB$.",
      },
    ],
    quiz_prompt:
      "Cho $(O; R)$ đường kính $AB$, $C$ chạy trên đường tròn. Để tìm GTLN của $CA + CB$, ta kết hợp $CA^2 + CB^2 = 4R^2$ với bất đẳng thức nào?",
    quiz_formula_hint: "$(CA + CB)^2 \\le 2(CA^2 + CB^2) = 8R^2 \\Rightarrow CA + CB \\le 2R\\sqrt{2}$ khi $C$ chính giữa cung $AB$",
    is_vip: true,
    sort_order: 14,
  },
];
