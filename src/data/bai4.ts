import type { ProblemType, Topic } from "@/types/math";

export const topicBai4: Topic = {
  slug: "bai-4",
  code: "Bài IV",
  title: "Hình học không gian thực tế & Đường tròn",
  subtitle: "Hình trụ, Hình nón, Hình cầu thực tế (1,0đ) & Hình học phẳng đường tròn 3 ý (3,0đ)",
  score_weight: 4.0,
  exam_structure:
    "Bài IV chiếm tỷ trọng điểm lớn nhất toàn đề (4,00 điểm): Phần 1 (1,00 điểm) là bài toán thực tế về Hình trụ, Hình nón, Hình cầu hoặc Hệ thức lượng tam giác vuông; Phần 2 (3,00 điểm) là bài toán Hình học phẳng tổng hợp gồm 3 ý tăng dần từ tứ giác nội tiếp (1,0đ), hệ thức/tam giác đồng dạng (1,0đ) đến thẳng hàng/đồng quy/điểm cố định/cực trị (1,0đ).",
  sort_order: 4,
  is_published: true,
  theory_sections: [
    {
      id: "bai4-khong-gian",
      title: "1. Công thức Hình học không gian thực tế (Phần 1 – 1,00 điểm)",
      summary: "Kiểm tra kỹ đơn vị (cm, dm, m; $1\\text{ lít} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$) và quy ước làm tròn đề bài cho ($\\pi \\approx 3,14$).",
      bullets: [
        "Hình trụ (bán kính đáy $R$, chiều cao $h$): Diện tích xung quanh $S_{\\text{xq}} = 2\\pi Rh$, Diện tích toàn phần $S_{\\text{tp}} = 2\\pi Rh + 2\\pi R^2$, Thể tích $V = \\pi R^2 h$.",
        "Hình nón (bán kính đáy $R$, chiều cao $h$, đường sinh $l = \\sqrt{R^2 + h^2}$): $S_{\\text{xq}} = \\pi Rl$, $S_{\\text{tp}} = \\pi Rl + \\pi R^2$, $V = \\frac{1}{3}\\pi R^2 h$.",
        "Hình cầu (bán kính $R$): Diện tích mặt cầu $S = 4\\pi R^2$, Thể tích khối cầu $V = \\frac{4}{3}\\pi R^3$.",
        "Hệ thức lượng tam giác vuông $ABC$ vuông tại $A$, đường cao $AH$: $\\sin = \\frac{\\text{đối}}{\\text{huyền}}$, $\\cos = \\frac{\\text{kề}}{\\text{huyền}}$, $\\tan = \\frac{\\text{đối}}{\\text{kề}}$.",
      ],
      formulas: [
        { label: "Hình trụ", latex: "S_{\\text{xq}} = 2\\pi R h, \\quad V = \\pi R^2 h" },
        { label: "Hình nón", latex: "l^2 = R^2 + h^2, \\quad S_{\\text{xq}} = \\pi R l, \\quad V = \\frac{1}{3}\\pi R^2 h" },
        { label: "Hình cầu", latex: "S = 4\\pi R^2, \\quad V = \\frac{4}{3}\\pi R^3" },
      ],
    },
    {
      id: "bai4-duong-tron",
      title: "2. Hệ thống định lý Hình học phẳng Đường tròn (Phần 2 – 3,00 điểm)",
      summary: "Vẽ hình chính xác (không vẽ trường hợp đặc biệt như tam giác cân/vuông khi đề cho tam giác thường) là điều kiện tiên quyết để nhìn ra lời giải.",
      bullets: [
        "4 dấu hiệu chứng minh Tứ giác nội tiếp: (1) Tổng 2 góc đối bằng $180^\\circ$ (thường gặp nhất: hai góc vuông đối nhau); (2) Hai đỉnh kề cùng nhìn đoạn nối 2 đỉnh còn lại dưới góc bằng nhau (thường là $90^\\circ$); (3) Góc ngoài bằng góc trong đối diện; (4) 4 đỉnh cách đều 1 điểm cố định.",
        "Hệ thức phương tích đường tròn kinh điển: Hai dây $AB, CD$ cắt nhau tại $M$ (trong hoặc ngoài đường tròn) $\\Rightarrow MA \\cdot MB = MC \\cdot MD$; Tiếp tuyến $MT$ và cát tuyến $MAB \\Rightarrow MT^2 = MA \\cdot MB$.",
        "Mô hình quen thuộc đề Hà Nội: Điểm $M$ ngoài $(O)$ kẻ 2 tiếp tuyến $MA, MB$ và cát tuyến $MCD$ ($MO \\cap AB = H$) $\\Rightarrow MA^2 = MB^2 = MH \\cdot MO = MC \\cdot MD$ và tứ giác $OHCD$ nội tiếp!",
      ],
      formulas: [
        {
          label: "Mô hình 2 tiếp tuyến & cát tuyến",
          latex: "MA^2 = MH \\cdot MO = MC \\cdot MD \\Rightarrow \\triangle MHC \\sim \\triangle MDO",
          note: "Chìa khóa của trên 60% bài Hình học Hà Nội!",
        },
        {
          label: "Diện tích hình quạt tròn & độ dài cung",
          latex: "l = \\frac{\\pi R n}{180}, \\quad S_{\\text{quạt}} = \\frac{\\pi R^2 n}{360}",
        },
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "Hình trụ / Nón / Cầu",
      formula: "V_{\\text{trụ}} = \\pi R^2 h; \\quad V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h; \\quad V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3",
      note: "$1\\text{ lít} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$; chú ý đường kính $d = 2R$",
    },
    {
      title: "4 Dấu hiệu Tứ giác nội tiếp",
      formula: "\\widehat{A} + \\widehat{C} = 180^\\circ \\quad \\text{hoặc} \\quad \\widehat{DAC} = \\widehat{DBC}",
      note: "Hai góc vuông nhìn cùng cạnh huyền $\\Rightarrow$ đường tròn đường kính cạnh huyền",
    },
    {
      title: "Hệ thức Tiếp tuyến – Cát tuyến",
      formula: "MA^2 = MH \\cdot MO = MC \\cdot MD",
      note: "Suy ra $\\triangle MHC \\sim \\triangle MDO$ và tứ giác $OHCD$ nội tiếp",
    },
  ],
};

export const problemTypesBai4: ProblemType[] = [
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-1",
    code: "Dạng 1 (Phần 1.1)",
    group_name: "Phần 1: Hình học không gian & thực tế (1,00 điểm)",
    title: "Hình trụ thực tế (Thể tích bể nước, diện tích vỏ lon, đổ nước giữa các bình)",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2021", "2023", "2025"],
    keywords: ["hình trụ", "thể tích", "diện tích xung quanh", "vỏ lon", "bể nước", "đường kính", "lít"],
    recognition_signs:
      "Đề bài cho vật thể hình trụ (lon sữa, cốc nước, thùng phuy, cột bê tông) với bán kính (hoặc đường kính) đáy và chiều cao; tính diện tích vật liệu làm vỏ hoặc thể tích chứa nước.",
    method_steps: [
      "Kiểm tra xem đề cho ĐƯỜNG KÍNH $d$ hay BÁN KÍNH $R$ ($R = \\frac{d}{2}$) và đổi tất cả về cùng một đơn vị đo.",
      "Đọc kỹ vật thể có nắp hay không nắp: có nắp $\\Rightarrow S_{\\text{tp}} = 2\\pi Rh + 2\\pi R^2$; không nắp $\\Rightarrow S = 2\\pi Rh + \\pi R^2$; chỉ vỏ xung quanh $\\Rightarrow S_{\\text{xq}} = 2\\pi Rh$.",
      "Tính thể tích $V = \\pi R^2 h$, thay đúng giá trị $\\pi \\approx 3,14$ (hoặc giữ $\\pi$ nếu đề không cho xấp xỉ) và làm tròn theo đúng yêu cầu.",
    ],
    traps: [
      "Lấy nhầm ĐƯỜNG KÍNH thay cho BÁN KÍNH $R$ — lỗi sai đáng tiếc nhất bài Hình thực tế!",
      "Tính diện tích toàn phần cho thùng/cốc KHÔNG NẮP lại cộng nhầm $2\\pi R^2$ thay vì $1\\pi R^2$.",
      "Quên đổi $\\text{cm}^3$ sang lít ($1\\text{ lít} = 1000\\text{ cm}^3$).",
    ],
    example: {
      prompt:
        "Một hộp sữa hình trụ có đường kính đáy là 10 cm và chiều cao là 12 cm. Tính thể tích của hộp sữa và diện tích vật liệu tối thiểu để làm vỏ hộp (kể cả hai nắp, bỏ qua mép gấp, lấy $\\pi \\approx 3,14$).",
      steps: [
        {
          label: "Bước 1: Tìm bán kính đáy R",
          points: "+0,25đ",
          content: "Bán kính đáy của hộp sữa là $R = \\frac{10}{2} = 5\\text{ (cm)}$.",
        },
        {
          label: "Bước 2: Tính thể tích hộp sữa",
          points: "+0,50đ",
          content:
            "Thể tích hộp sữa là $V = \\pi R^2 h \\approx 3,14 \\cdot 5^2 \\cdot 12 = 942\\text{ (cm}^3\\text{)}$ (tương đương $0,942$ lít).",
        },
        {
          label: "Bước 3: Tính diện tích toàn phần vỏ hộp",
          points: "+0,25đ",
          content:
            "Diện tích toàn phần là $S_{\\text{tp}} = 2\\pi Rh + 2\\pi R^2 = 2\\pi \\cdot 5 \\cdot 12 + 2\\pi \\cdot 5^2 = 170\\pi \\approx 170 \\cdot 3,14 = 533,8\\text{ (cm}^2\\text{)}$.",
        },
      ],
      conclusion: "Thể tích hộp sữa xấp xỉ $942\\text{ cm}^3$ và diện tích vỏ hộp xấp xỉ $533,8\\text{ cm}^2$.",
    },
    practice_exercises: [
      {
        id: "b4-d1-ex1",
        prompt:
          "Một chiếc xô hình trụ không nắp bán kính đáy 15 cm, cao 30 cm. Tính diện tích tôn cần dùng để làm xô (lấy $\\pi \\approx 3,14$, không tính mép hàn).",
        hint: "Không nắp nên $S = 2\\pi Rh + \\pi R^2$.",
        answer: "$S = 1125\\pi \\approx 3532,5\\text{ cm}^2$.",
      },
    ],
    quiz_prompt:
      "Lon nước hình trụ đường kính đáy 6 cm, chiều cao 12 cm. Tính thể tích lon nước theo $\\pi$.",
    quiz_formula_hint: "Chú ý $R = \\frac{d}{2} = 3$; $V = \\pi R^2 h = 108\\pi\\text{ cm}^3$",
    is_vip: false,
    sort_order: 1,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-2",
    code: "Dạng 2 (Phần 1.2)",
    group_name: "Phần 1: Hình học không gian & thực tế (1,00 điểm)",
    title: "Hình nón, Hình cầu & Bài toán ghép khối / thả vật vào nước",
    sub_score: "1,00 điểm",
    difficulty: "trung-binh",
    exam_years: ["2020", "2022", "2024", "2025"],
    keywords: ["hình nón", "hình cầu", "đường sinh", "ghép khối", "nước dâng lên", "cốc kem", "nón lá"],
    recognition_signs:
      "Tính diện tích nón lá, thể tích phễu/ly kem (hình nón + nửa hình cầu), hoặc thả viên bi hình cầu vào cốc nước hình trụ làm mực nước dâng lên một đoạn $\\Delta h$.",
    method_steps: [
      "Với hình nón: dùng định lý Pythagore $l = \\sqrt{R^2 + h^2}$ để tìm đường sinh trước khi tính $S_{\\text{xq}} = \\pi Rl$.",
      "Với vật thể ghép khối (bồn chứa, cây kem): tách tổng thể tích $V = V_1 + V_2$.",
      "Với bài toán thả vật chìm hoàn toàn vào cốc hình trụ (nước không tràn): Thể tích phần nước dâng lên đúng bằng thể tích vật thả vào $\\Rightarrow \\pi R_{\\text{trụ}}^2 \\cdot \\Delta h = V_{\\text{vật}}$.",
    ],
    traps: [
      "Quên hệ số $\\frac{1}{3}$ trong thể tích hình nón ($V = \\frac{1}{3}\\pi R^2 h$) hoặc nhầm $\\frac{4}{3}$ thành $\\frac{3}{4}$ trong thể tích hình cầu!",
      "Thay nhầm chiều cao $h$ vào công thức $S_{\\text{xq}} = \\pi Rl$ thay vì đường sinh $l$.",
    ],
    example: {
      prompt:
        "Một chiếc cốc hình trụ có bán kính đáy $R = 4\\text{ cm}$ đang chứa nước. Người ta thả chìm hoàn toàn 3 viên bi sắt hình cầu giống hệt nhau có bán kính $r = 2\\text{ cm}$ vào cốc (nước không bị tràn). Hỏi mực nước trong cốc dâng lên thêm bao nhiêu cm?",
      steps: [
        {
          label: "Bước 1: Tính tổng thể tích 3 viên bi cầu",
          points: "+0,50đ",
          content:
            "Thể tích một viên bi hình cầu là $V_1 = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi \\cdot 2^3 = \\frac{32}{3}\\pi\\text{ (cm}^3\\text{)}$. Tổng thể tích 3 viên bi là $V_{\\text{bi}} = 3 \\cdot \\frac{32}{3}\\pi = 32\\pi\\text{ (cm}^3\\text{)}$.",
        },
        {
          label: "Bước 2: Áp dụng định luật bảo toàn thể tích để tìm Δh",
          points: "+0,50đ",
          content:
            "Thể tích phần nước dâng lên là khối trụ bán kính $R = 4\\text{ cm}$, chiều cao $\\Delta h$: $\\pi R^2 \\cdot \\Delta h = 32\\pi \\Leftrightarrow 16\\pi \\cdot \\Delta h = 32\\pi \\Leftrightarrow \\Delta h = 2\\text{ (cm)}$.",
        },
      ],
      conclusion: "Vậy mực nước trong cốc dâng lên thêm $2\\text{ cm}$.",
    },
    practice_exercises: [
      {
        id: "b4-d2-ex1",
        prompt:
          "Một chiếc nón lá hình nón có đường kính vành 40 cm, chiều cao 15 cm. Tính diện tích lá tối thiểu cần phủ mặt ngoài chiếc nón (lấy $\\pi \\approx 3,14$).",
        hint: "$R = 20\\text{ cm}$, $h = 15\\text{ cm} \\Rightarrow l = \\sqrt{20^2 + 15^2} = 25\\text{ cm}$. $S_{\\text{xq}} = \\pi Rl$.",
        answer: "$S_{\\text{xq}} = 500\\pi \\approx 1570\\text{ cm}^2$.",
      },
    ],
    quiz_prompt:
      "Thả chìm 3 viên bi cầu bán kính $2\\text{ cm}$ vào cốc hình trụ bán kính $4\\text{ cm}$ (không tràn). Tính chiều cao mực nước dâng thêm.",
    quiz_formula_hint: "$\\pi R_{\\text{trụ}}^2 \\cdot \\Delta h = 3 \\cdot \\frac{4}{3}\\pi r^3$",
    is_vip: false,
    sort_order: 2,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-3",
    code: "Dạng 3 (Phần 1.3)",
    group_name: "Phần 1: Hình học không gian & thực tế (1,00 điểm)",
    title: "Hệ thức lượng trong tam giác vuông thực tế (Đo chiều cao, góc nâng – góc hạ)",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2021", "2023", "2024"],
    keywords: ["góc nâng", "góc hạ", "chiều cao tháp", "bóng nắng", "sin cos tan", "tam giác vuông"],
    recognition_signs:
      "Đo chiều cao tòa nhà, cây xanh, ngọn hải đăng hoặc khoảng cách giữa hai con thuyền dựa vào góc nâng (nhìn lên) / góc hạ (nhìn xuống) và chiều dài bóng hoặc khoảng cách giữa hai điểm quan sát.",
    method_steps: [
      "Mô hình hóa bài toán thành 1 hoặc 2 tam giác vuông chung cạnh góc vuông $h$ (chiều cao cần tìm).",
      "Nếu có 1 tam giác vuông: dùng ngay $h = d \\cdot \\tan\\alpha$ (nhớ cộng thêm chiều cao tầm mắt của người đo nếu đề có cho!).",
      "Nếu đứng tại hai vị trí $A, B$ thẳng hàng cách nhau đoạn $AB = d$ cùng nhìn đỉnh tháp dưới góc nâng $\\alpha, \\beta$: biểu diễn $BH = h\\cot\\beta$, $AH = h\\cot\\alpha \\Rightarrow h(\\cot\\alpha - \\cot\\beta) = d$.",
    ],
    traps: [
      "Quên cộng chiều cao từ mắt người quan sát đến mặt đất (ví dụ mắt cao $1,6\\text{ m}$) vào chiều cao tòa nhà!",
      "Để máy tính ở chế độ Radian (RAD) thay vì Độ (DEG) khi bấm $\\sin, \\cos, \\tan$.",
    ],
    example: {
      prompt:
        "Một người đứng cách chân tòa nhà $30\\text{ m}$ nhìn lên đỉnh tòa nhà theo góc nâng $35^\\circ$. Biết mắt người đó cách mặt đất $1,6\\text{ m}$. Tính chiều cao tòa nhà (làm tròn đến chữ số thập phân thứ nhất).",
      steps: [
        {
          label: "Bước 1: Lập mô hình tam giác vuông & Tính đoạn từ ngang mắt lên đỉnh",
          points: "+0,50đ",
          content:
            "Xét tam giác vuông tạo bởi phương ngang từ mắt, phương đứng tòa nhà và tia ngắm: đoạn chiều cao tính từ tầm mắt là $h_1 = 30 \\cdot \\tan 35^\\circ \\approx 30 \\cdot 0,7002 \\approx 21,01\\text{ (m)}$.",
        },
        {
          label: "Bước 2: Cộng chiều cao tầm mắt & Làm tròn",
          points: "+0,50đ",
          content:
            "Chiều cao thực tế của tòa nhà là $H = h_1 + 1,6 \\approx 21,01 + 1,6 = 22,61 \\approx 22,6\\text{ (m)}$.",
        },
      ],
      conclusion: "Vậy tòa nhà cao khoảng $22,6\\text{ m}$.",
    },
    practice_exercises: [
      {
        id: "b4-d3-ex1",
        prompt:
          "Một chiếc thang dài $5\\text{ m}$ dựa vào tường tạo với mặt đất góc $65^\\circ$. Hỏi đầu thang chạm tường ở độ cao bao nhiêu mét (làm tròn đến hàng phần trăm)?",
        hint: "$h = 5 \\cdot \\sin 65^\\circ$.",
        answer: "$h \\approx 4,53\\text{ m}$.",
      },
    ],
    quiz_prompt:
      "Đứng cách chân cột cờ 20 m, mắt cao 1,5 m nhìn lên đỉnh cột cờ với góc nâng $40^\\circ$. Tính chiều cao cột cờ.",
    quiz_formula_hint: "$H = 20 \\cdot \\tan 40^\\circ + 1,5$ (nhớ cộng tầm mắt!)",
    is_vip: false,
    sort_order: 3,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-4",
    code: "Dạng 4 (Phần 2 – Ý 1)",
    group_name: "Phần 2: Hình học phẳng Đường tròn (3,00 điểm)",
    title: "Chứng minh 4 điểm cùng thuộc một đường tròn / Tứ giác nội tiếp",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    keywords: ["tứ giác nội tiếp", "4 điểm cùng thuộc đường tròn", "tổng hai góc đối", "góc vuông", "đường kính"],
    recognition_signs:
      "Ý đầu tiên của bài Hình học phẳng (chiếm chắc 1,00 điểm): 'Chứng minh 4 điểm $A, B, C, D$ cùng thuộc một đường tròn' hoặc 'Chứng minh tứ giác $ABCD$ nội tiếp'.",
    method_steps: [
      "Quan sát ngay hai góc vuông ($90^\\circ$) xuất hiện từ: (1) tiếp tuyến vuông góc bán kính ($MA \\perp OA$); (2) góc nội tiếp chắn nửa đường tròn ($\\widehat{AMB} = 90^\\circ$); (3) đường kính vuông góc dây cung tại trung điểm ($OI \\perp CD$); (4) chân đường cao tam giác.",
      "Cách trình bày chuẩn GDPT 2018 (khi đề hỏi '4 điểm cùng thuộc một đường tròn'): Chỉ ra hai tam giác vuông cùng chung cạnh huyền $PQ$, nên trung điểm $I$ của $PQ$ cách đều 4 đỉnh ($IA = IB = IP = IQ = \\frac{PQ}{2}$) $\\Rightarrow$ 4 điểm thuộc đường tròn đường kính $PQ$.",
      "Hoặc chứng minh tổng hai góc đối bằng $180^\\circ$ (nếu đề hỏi tứ giác nội tiếp).",
    ],
    traps: [
      "Vẽ hình sai (thiếu tiếp tuyến, sai thứ tự điểm) sẽ bị không chấm toàn bộ bài Hình!",
      "Chỉ viết 'Xét tứ giác có tổng 2 góc đối bằng $180^\\circ$' mà không giải thích VÌ SAO hai góc đó bằng $90^\\circ$ (phải nêu rõ: do tính chất tiếp tuyến / đường cao / góc nội tiếp chắn nửa đường tròn).",
    ],
    example: {
      prompt:
        "Từ điểm $M$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $MA, MB$ ($A, B$ là các tiếp điểm). Chứng minh 4 điểm $M, A, O, B$ cùng thuộc một đường tròn.",
      steps: [
        {
          label: "Bước 1: Chứng minh hai góc vuông từ tính chất tiếp tuyến",
          points: "+0,50đ",
          content:
            "Vì $MA, MB$ là hai tiếp tuyến của $(O)$ tại $A$ và $B$ nên $MA \\perp OA$ và $MB \\perp OB \\Rightarrow \\widehat{MAO} = 90^\\circ$ và $\\widehat{MBO} = 90^\\circ$.",
        },
        {
          label: "Bước 2: Kết luận 4 điểm thuộc đường tròn đường kính MO",
          points: "+0,50đ",
          content:
            "Xét $\\triangle MAO$ vuông tại $A$ và $\\triangle MBO$ vuông tại $B$ cùng có cạnh huyền $MO$. Gọi $I$ là trung điểm của $MO$, theo tính chất đường trung tuyến ứng với cạnh huyền: $IA = IB = IM = IO = \\frac{MO}{2}$. Vậy 4 điểm $M, A, O, B$ cùng thuộc đường tròn tâm $I$, đường kính $MO$.",
        },
      ],
      conclusion: "Vậy 4 điểm $M, A, O, B$ cùng thuộc đường tròn đường kính $MO$ (tứ giác $MAOB$ nội tiếp).",
    },
    practice_exercises: [
      {
        id: "b4-d4-ex1",
        prompt:
          "Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, các đường cao $AD, BE, CF$ cắt nhau tại $H$. Chứng minh tứ giác $BFEC$ và tứ giác $AEHF$ nội tiếp.",
        hint: "Tứ giác $BFEC$ có $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ$ (cùng thuộc đường tròn đường kính $BC$); tứ giác $AEHF$ có $\\widehat{AEH} + \\widehat{AFH} = 180^\\circ$ (đường kính $AH$).",
        answer: "Chứng minh tương tự bằng hai tam giác vuông chung cạnh huyền $BC$ và $AH$.",
      },
    ],
    quiz_prompt:
      "Từ $M$ ngoài $(O)$ kẻ tiếp tuyến $MA, MB$ và gọi $K$ là trung điểm dây $CD$ không đi qua $O$. Chứng minh 5 điểm $M, A, O, K, B$ cùng thuộc một đường tròn.",
    quiz_formula_hint: "$\\widehat{MAO} = \\widehat{MBO} = \\widehat{MKO} = 90^\\circ \\Rightarrow$ cùng thuộc đường tròn đường kính $MO$",
    is_vip: false,
    sort_order: 4,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-5",
    code: "Dạng 5 (Phần 2 – Ý 2)",
    group_name: "Phần 2: Hình học phẳng Đường tròn (3,00 điểm)",
    title: "Chứng minh hệ thức tích (MA² = MC·MD), góc bằng nhau & Tam giác đồng dạng",
    sub_score: "1,00 điểm",
    difficulty: "trung-binh",
    exam_years: ["2019", "2020", "2022", "2023", "2024", "2025"],
    keywords: ["tam giác đồng dạng", "hệ thức tích", "MA² = MC.MD", "tiếp tuyến cát tuyến", "góc nội tiếp", "cầu nối"],
    recognition_signs:
      "Ý 2 bài Hình học phẳng: Chứng minh $MA^2 = MC \\cdot MD$, $MH \\cdot MO = MC \\cdot MD$, $AB \\cdot CD = AC \\cdot BD$, chứng minh hai góc bằng nhau hoặc tia phân giác.",
    method_steps: [
      "Kỹ thuật phân tích ngược: Muốn chứng minh $AB \\cdot CD = AC \\cdot BD$, lập tỉ số $\\frac{AB}{AC} = \\frac{BD}{CD}$ rồi ghép tử – mẫu để chọn cặp tam giác đồng dạng (thường theo trường hợp góc – góc).",
      "Nếu không đồng dạng trực tiếp được: tìm ĐẠI LƯỢNG CẦU NỐI (ví dụ chứng minh $MH \\cdot MO = MA^2$ theo hệ thức lượng tam giác vuông, và $MC \\cdot MD = MA^2$ theo $\\triangle MAC \\sim \\triangle MDA$).",
      "Chứng minh góc bằng nhau qua chuỗi bắc cầu: góc nội tiếp cùng chắn 1 cung, góc tạo bởi tia tiếp tuyến và dây cung bằng góc nội tiếp cùng chắn cung đó, góc ngoài tứ giác nội tiếp.",
    ],
    traps: [
      "Viết sai thứ tự đỉnh tương ứng khi ký hiệu tam giác đồng dạng $\\triangle MAC \\sim \\triangle MDA$ dẫn đến lập sai tỉ số cạnh!",
      "Quên chứng minh $MO \\perp AB$ tại trung điểm $H$ trước khi dùng hệ thức lượng $MA^2 = MH \\cdot MO$.",
    ],
    example: {
      prompt:
        "Từ điểm $M$ ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$ và cát tuyến $MCD$ ($C$ nằm giữa $M$ và $D$). Gọi $H$ là giao điểm của $MO$ và $AB$. Chứng minh $MC \\cdot MD = MH \\cdot MO$ và tứ giác $OHCD$ nội tiếp.",
      steps: [
        {
          label: "Bước 1: Chứng minh MC·MD = MA² bằng tam giác đồng dạng",
          points: "+0,50đ",
          content:
            "Xét $\\triangle MAC$ và $\\triangle MDA$ có: $\\widehat{AMD}$ chung và $\\widehat{MAC} = \\widehat{MDA}$ (góc tạo bởi tia tiếp tuyến – dây cung và góc nội tiếp cùng chắn cung $AC$). Suy ra $\\triangle MAC \\sim \\triangle MDA$ (g.g) $\\Rightarrow \\frac{MA}{MD} = \\frac{MC}{MA} \\Rightarrow MA^2 = MC \\cdot MD$ (1).",
        },
        {
          label: "Bước 2: Chứng minh MH·MO = MA² & Tứ giác OHCD nội tiếp",
          points: "+0,50đ",
          content:
            "Vì $MA = MB$ và $OA = OB$ nên $MO$ là đường trung trực của $AB \\Rightarrow MO \\perp AB$ tại $H$. Trong $\\triangle MAO$ vuông tại $A$ có đường cao $AH$: $MA^2 = MH \\cdot MO$ (2).\nTừ (1) và (2) $\\Rightarrow MC \\cdot MD = MH \\cdot MO \\Rightarrow \\frac{MC}{MO} = \\frac{MH}{MD}$. Kết hợp $\\widehat{HMC}$ chung $\\Rightarrow \\triangle MHC \\sim \\triangle MDO$ (c.g.c) $\\Rightarrow \\widehat{MHC} = \\widehat{MDO}$ $\\Rightarrow$ tứ giác $OHCD$ nội tiếp (góc ngoài bằng góc trong đối diện).",
        },
      ],
      conclusion: "Vậy $MC \\cdot MD = MH \\cdot MO$ và tứ giác $OHCD$ nội tiếp.",
    },
    practice_exercises: [
      {
        id: "b4-d5-ex1",
        prompt:
          "Từ kết quả ví dụ trên (tứ giác $OHCD$ nội tiếp), chứng minh $AB$ là tia phân giác của $\\widehat{CHD}$.",
        hint: "Chỉ ra $\\widehat{CHM} = \\widehat{ODM} = \\widehat{OCD} = \\widehat{OHD}$ (vì $\\triangle OCD$ cân tại $O$ và tứ giác $OHCD$ nội tiếp), từ đó suy ra $\\widehat{CHA} = \\widehat{DHA}$ vì cùng phụ với hai góc bằng nhau.",
        answer: "$\\widehat{CHM} = \\widehat{DHM} \\Rightarrow \\widehat{CHA} = \\widehat{DHA}$ (đpcm).",
      },
    ],
    quiz_prompt:
      "Từ $M$ ngoài $(O)$ kẻ tiếp tuyến $MA, MB$ ($MO \\cap AB = H$) và cát tuyến $MCD$. Nêu chuỗi cầu nối chứng minh tứ giác $OHCD$ nội tiếp.",
    quiz_formula_hint: "$MC\\cdot MD = MA^2 = MH\\cdot MO \\Rightarrow \\triangle MHC \\sim \\triangle MDO \\Rightarrow \\widehat{MHC} = \\widehat{MDO}$",
    is_vip: false,
    sort_order: 5,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-6",
    code: "Dạng 6 (Phần 2 – Ý 3a)",
    group_name: "Phần 2: Hình học phẳng Đường tròn (3,00 điểm)",
    title: "Chứng minh Song song, Vuông góc, 3 điểm Thẳng hàng & 3 đường Đồng quy",
    sub_score: "0,50 – 1,00 điểm",
    difficulty: "van-dung",
    exam_years: ["2021", "2023", "2024", "2025"],
    keywords: ["thẳng hàng", "đồng quy", "song song", "vuông góc", "trực tâm", "tứ giác nội tiếp phụ", "tiên đề Euclid"],
    recognition_signs:
      "Ý cuối (ý 3) bài Hình học phẳng: Chứng minh 3 điểm $A, B, C$ thẳng hàng, 3 đường thẳng đồng quy, $EF \\parallel MN$ hoặc $OI \\perp EF$.",
    method_steps: [
      "Chứng minh 3 điểm $P, Q, R$ thẳng hàng — 4 vũ khí mạnh nhất:\n  (1) Cộng góc: $\\widehat{PQx} + \\widehat{xQR} = 180^\\circ$;\n  (2) Cùng song song hoặc cùng vuông góc với một đường thẳng thứ ba (Tiên đề Euclid);\n  (3) Cùng đi qua tâm đối xứng / trung điểm của một hình bình hành;\n  (4) Chứng minh tia $QP$ và $QR$ cùng là tia phân giác (hoặc hai góc $\\widehat{PQA} = \\widehat{RQA}$ nằm cùng phía).",
      "Chứng minh 3 đường đồng quy: Gọi giao điểm của 2 đường đầu là $K$, chứng minh điểm $K$ thuộc đường thứ 3 (tức quy về bài toán chứng minh 3 điểm thẳng hàng!), hoặc chứng minh $K$ là trực tâm / trọng tâm / tâm đường tròn nội tiếp của một tam giác phụ.",
    ],
    traps: [
      "Ngộ nhận hình vẽ (nhìn trên hình thấy thẳng hàng rồi dùng luôn tính chất đó để chứng minh ngược lại — lỗi vòng tròn!).",
      "Bỏ sót việc xét vị trí điểm nằm cùng phía hay khác phía khi dùng góc để chứng minh 3 điểm thẳng hàng.",
    ],
    example: {
      prompt:
        "Cho $\\triangle ABC$ nhọn nội tiếp $(O)$ với đường kính $AK$, trực tâm $H$. Gọi $M$ là trung điểm của $BC$. Chứng minh 3 điểm $H, M, K$ thẳng hàng.",
      steps: [
        {
          label: "Bước 1: Chứng minh tứ giác BHCK là hình bình hành",
          points: "+0,50đ",
          content:
            "Vì $AK$ là đường kính của $(O)$ nên $\\widehat{ABK} = \\widehat{ACK} = 90^\\circ \\Rightarrow BK \\perp AB$ và $CK \\perp AC$. Lại có $H$ là trực tâm $\\triangle ABC$ nên $CH \\perp AB$ và $BH \\perp AC$. Do đó $BH \\parallel CK$ và $CH \\parallel BK \\Rightarrow$ tứ giác $BHCK$ là hình bình hành.",
        },
        {
          label: "Bước 2: Dùng tính chất hai đường chéo hình bình hành",
          points: "+0,50đ",
          content:
            "Trong hình bình hành $BHCK$, hai đường chéo $BC$ và $HK$ cắt nhau tại trung điểm mỗi đường. Vì $M$ là trung điểm $BC$ nên $M$ cũng là trung điểm của $HK$. Suy ra 3 điểm $H, M, K$ thẳng hàng.",
        },
      ],
      conclusion: "Vậy 3 điểm $H, M, K$ thẳng hàng (và $OM = \\frac{1}{2}AH$).",
    },
    practice_exercises: [
      {
        id: "b4-d6-ex1",
        prompt:
          "Từ ví dụ trên, chứng minh $AH = 2OM$ và nếu gọi $G$ là trọng tâm $\\triangle ABC$ thì $O, G, H$ thẳng hàng (đường thẳng Euler).",
        hint: "$OM$ là đường trung bình của $\\triangle AHK \\Rightarrow OM = \\frac{1}{2}AH$ và $OM \\parallel AH$. Gọi $G' = OH \\cap AM$, dùng định lý Thales chứng minh $\\frac{G'M}{G'A} = \\frac{OM}{AH} = \\frac{1}{2} \\Rightarrow G' \\equiv G$.",
        answer: "$O, G, H$ thẳng hàng và $GH = 2GO$.",
      },
    ],
    quiz_prompt:
      "Cho $\\triangle ABC$ nhọn nội tiếp $(O)$ đường kính $AK$, trực tâm $H$, $M$ là trung điểm $BC$. Cách nhanh nhất chứng minh $H, M, K$ thẳng hàng?",
    quiz_formula_hint: "Chứng minh $BHCK$ là hình bình hành $\\Rightarrow$ đường chéo $HK$ đi qua trung điểm $M$ của $BC$",
    is_vip: true,
    sort_order: 6,
  },
  {
    topic_slug: "bai-4",
    slug: "bai-4-dang-7",
    code: "Dạng 7 (Phần 2 – Ý 3b)",
    group_name: "Phần 2: Hình học phẳng Đường tròn (3,00 điểm)",
    title: "Điểm cố định, Tâm đường tròn ngoại tiếp & Cực trị hình học (GTLN / GTNN)",
    sub_score: "0,50 – 1,00 điểm",
    difficulty: "van-dung-cao",
    exam_years: ["2020", "2022", "2024", "2025"],
    keywords: ["điểm cố định", "cực trị hình học", "diện tích lớn nhất", "chu vi lớn nhất", "quỹ tích", "chuyển động"],
    recognition_signs:
      "Ý phân loại điểm 9,5+: Điểm $M$ chuyển động trên đường thẳng $d$ (hoặc cung tròn), chứng minh dây cung $AB$ luôn đi qua một điểm cố định, hoặc tìm vị trí điểm $M$ để diện tích / chu vi / độ dài đoạn thẳng đạt GTLN hoặc GTNN.",
    method_steps: [
      "Bài toán Điểm cố định: Dự đoán điểm cố định (thường nằm trên trục đối xứng vuông góc $OI \\perp d$), gọi giao điểm của đường thẳng cần chứng minh với $OI$ là $K$, chứng minh $OK = \\frac{R^2}{OI}$ (không đổi) $\\Rightarrow K$ cố định!",
      "Bài toán Cực trị hình học: Quy đại lượng hình học cần tìm (diện tích, chu vi, tổng độ dài) về 1 biến duy nhất rồi dùng:\n  (1) Quan hệ đường vuông góc và đường xiên ($OH \\le OM$);\n  (2) Bất đẳng thức tam giác ($AB + BC \\ge AC$);\n  (3) Bất đẳng thức AM-GM / Bunyakovsky cho các đoạn thỏa mãn $x^2 + y^2 = R^2$ (vì $x + y \\le \\sqrt{2(x^2+y^2)} = R\\sqrt{2}$ và $xy \\le \\frac{x^2+y^2}{2} = \\frac{R^2}{2}$).",
    ],
    traps: [
      "Chỉ chứng minh được bất đẳng thức $S \\le S_0$ nhưng QUÊN chỉ ra vị trí cụ thể của điểm chuyển động $M$ để dấu '=' xảy ra!",
    ],
    example: {
      prompt:
        "Cho đường tròn $(O; R)$ và đường thẳng $d$ không cắt $(O)$. Hạ $OI \\perp d$ tại $I$. Từ điểm $M$ bất kỳ trên $d$ kẻ hai tiếp tuyến $MA, MB$ tới $(O)$. Chứng minh đường thẳng $AB$ luôn đi qua một điểm cố định khi $M$ thay đổi trên $d$.",
      steps: [
        {
          label: "Bước 1: Gọi giao điểm K = AB ∩ OI & Xét tam giác đồng dạng",
          points: "+0,50đ",
          content:
            "Gọi $H = MO \\cap AB$ và $K = AB \\cap OI$. Ta có $MO \\perp AB$ tại $H$ và $OI \\perp d$ tại $I$. Xét $\\triangle OHK$ và $\\triangle OIM$ có $\\widehat{OHK} = \\widehat{OIM} = 90^\\circ$ và $\\widehat{IOH}$ chung $\\Rightarrow \\triangle OHK \\sim \\triangle OIM$ (g.g).",
        },
        {
          label: "Bước 2: Chứng minh OK không đổi => K cố định",
          points: "+0,50đ",
          content:
            "Từ $\\triangle OHK \\sim \\triangle OIM \\Rightarrow \\frac{OK}{OM} = \\frac{OH}{OI} \\Rightarrow OK \\cdot OI = OH \\cdot OM$. Lại có trong $\\triangle MAO$ vuông tại $A$ đường cao $AH$: $OH \\cdot OM = OA^2 = R^2$. Suy ra $OK = \\frac{R^2}{OI}$ (không đổi vì $(O; R)$ và $d$ cố định). Do $K$ thuộc tia $OI$ cố định nên $K$ là điểm cố định.",
        },
      ],
      conclusion: "Vậy dây cung $AB$ luôn đi qua điểm $K$ cố định trên đoạn $OI$ với $OK = \\frac{R^2}{OI}$.",
    },
    practice_exercises: [
      {
        id: "b4-d7-ex1",
        prompt:
          "Cho nửa đường tròn đường kính $AB = 2R$, điểm $C$ di chuyển trên nửa đường tròn (khác $A, B$). Tìm vị trí điểm $C$ để diện tích $\\triangle ABC$ lớn nhất.",
        hint: "$S_{\\triangle ABC} = \\frac{1}{2}AB \\cdot CH = R \\cdot CH \\le R \\cdot OC = R^2$.",
        answer: "$\\max S_{\\triangle ABC} = R^2$ khi $C$ là điểm chính giữa cung $AB$.",
      },
    ],
    quiz_prompt:
      "Điểm $M$ chạy trên đường thẳng $d$ ngoài $(O; R)$ ($OI \\perp d$), kẻ tiếp tuyến $MA, MB$. Chứng minh $AB$ luôn đi qua điểm cố định $K$. Tính $OK$.",
    quiz_formula_hint: "$\\triangle OHK \\sim \\triangle OIM \\Rightarrow OK \\cdot OI = OH \\cdot OM = R^2 \\Rightarrow OK = \\frac{R^2}{OI}$",
    is_vip: true,
    sort_order: 7,
  },
];
