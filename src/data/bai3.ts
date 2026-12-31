import type { ProblemType, Topic } from "@/types/math";

export const topicBai3: Topic = {
  slug: "bai-3",
  code: "Bài III",
  title: "Giải toán thực tế (PT / HPT) & PT bậc hai – Viète",
  subtitle: "15 dạng cốt lõi từ Master Blueprint (8 Toán thực tế + 7 Viète) & Mở rộng GDPT 2018 (Parabol)",
  score_weight: 2.5,
  time_allocation: "25 phút",
  exam_structure:
    "Bài III chiếm số điểm lớn thứ hai toàn đề (2,50 điểm – thời gian chuẩn 25 phút) và gồm 3 ý cố định: Ý 1 (1,00 điểm) – Giải bài toán thực tế bằng cách lập phương trình (Dạng III.1–III.4); Ý 2 (1,00 điểm) – Lập hệ phương trình (Dạng III.5–III.8); Ý 3 (0,50 điểm) – Phương trình bậc hai, Định lý Viète (Dạng III.9–III.15) & Mở rộng Parabol GDPT 2018 (III.16).",
  sort_order: 3,
  is_published: true,
  theory_sections: [
    {
      id: "bai3-quy-trinh-3-buoc",
      title: "1. Quy trình 3 bước vàng giải bài toán thực tế bằng cách lập PT / HPT (Ý 1 & Ý 2 – 2,0 điểm)",
      summary: "Chuẩn hóa trực tiếp theo biểu điểm chấm thi của Sở GD&ĐT Hà Nội để không rơi dù chỉ 0,25 điểm trình bày.",
      bullets: [
        "Bước 1 – Chọn ẩn & Đặt điều kiện chặt chẽ (+0,25 điểm): Ghi đầy đủ đơn vị và điều kiện của ẩn (Số người, số xe, số sản phẩm, số ngày: $x \\in \\mathbb{N}^*$; Vận tốc ca nô: $x > v_{\\text{nước}}$; Thời gian làm riêng: $x, y > T_{\\text{chung}}$; Chữ số hàng chục: $a \\in \\mathbb{N}^*, 1 \\le a \\le 9$).",
        "Bước 2 – Biểu diễn đại lượng & Lập PT / HPT (+0,50 điểm): Diễn đạt rõ ràng từng đại lượng qua ẩn kèm đơn vị và câu dẫn lập phương trình/hệ phương trình.",
        "Bước 3 – Giải PT / HPT, Đối chiếu điều kiện & Kết luận (+0,25 điểm): Ghi rõ 'Thỏa mãn điều kiện' hoặc 'Loại', sau đó kết luận đúng đơn vị đề bài hỏi.",
      ],
    },
    {
      id: "bai3-viete",
      title: "2. Hệ thống công thức Phương trình bậc hai & Định lý Viète (Ý 3 – 0,50 điểm)",
      summary: "Cho phương trình bậc hai $ax^2 + bx + c = 0 \\ (a \\ne 0)$. Thuộc lòng bộ 5 công thức biến đổi đối xứng là chìa khóa ăn trọn 0,50 điểm.",
      bullets: [
        "Công thức nghiệm: $\\Delta = b^2 - 4ac$ (hoặc $\\Delta' = b'^2 - ac$ với $b' = \\frac{b}{2}$).",
        "Phương trình có 2 nghiệm phân biệt $\\Leftrightarrow a \\ne 0$ và $\\Delta > 0$ (hoặc $\\Delta' > 0$).",
        "Phương trình có 2 nghiệm $x_1, x_2$ (không có chữ 'phân biệt') $\\Leftrightarrow a \\ne 0$ và $\\Delta \\ge 0$.",
        "Định lý Viète: Khi $\\Delta \\ge 0$, hai nghiệm $x_1, x_2$ thỏa mãn $S = x_1 + x_2 = -\\frac{b}{a}$ và $P = x_1 x_2 = \\frac{c}{a}$.",
      ],
      formulas: [
        {
          label: "1) Tổng bình phương",
          latex: "x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P",
        },
        {
          label: "2) Tổng lập phương",
          latex: "x_1^3 + x_2^3 = (x_1 + x_2)^3 - 3x_1 x_2(x_1 + x_2) = S^3 - 3SP",
        },
        {
          label: "3) Hiệu hai nghiệm",
          latex: "(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = S^2 - 4P \\Rightarrow |x_1 - x_2| = \\sqrt{S^2 - 4P}",
        },
        {
          label: "4) Tổng nghịch đảo",
          latex: "\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1 x_2} = \\frac{S}{P} \\quad (P \\ne 0)",
        },
        {
          label: "5) Tổng hai tỉ số nghịch đảo",
          latex: "\\frac{x_1}{x_2} + \\frac{x_2}{x_1} = \\frac{x_1^2 + x_2^2}{x_1 x_2} = \\frac{S^2 - 2P}{P} \\quad (P \\ne 0)",
        },
      ],
    },
  ],
  cheat_sheet_items: [
    {
      title: "Chuyển động & Năng suất",
      formula: "t = \\frac{S}{v}, \\quad \\Delta t = \\frac{\\text{phút}}{60}, \\quad t_{\\text{nhiều}} - t_{\\text{ít}} = \\Delta t",
      note: "Xuôi dòng: $v + v_n$; Ngược dòng: $v - v_n$",
    },
    {
      title: "Lãi suất kép 2 năm",
      formula: "A\\left(1 + \\frac{x}{100}\\right)^2 = B \\Leftrightarrow 1 + \\frac{x}{100} = \\sqrt{\\frac{B}{A}}",
      note: "Điều kiện $x > 0$",
    },
    {
      title: "Làm chung – Làm riêng",
      formula: "\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T}, \\quad \\frac{a}{x} + \\frac{b}{y} = \\text{phần CV}",
      note: "Điều kiện $x, y > T$",
    },
    {
      title: "5 Công thức Viète cốt lõi",
      formula: "x_1^2+x_2^2 = S^2-2P; \\quad x_1^3+x_2^3 = S^3-3SP; \\quad (x_1-x_2)^2 = S^2-4P",
      note: "Luôn đối chiếu điều kiện $\\Delta > 0$ (hoặc $\\Delta \\ge 0$) ở cuối bài!",
    },
  ],
};

export const problemTypesBai3: ProblemType[] = [
  // ===================== NHÓM A: 8 DẠNG TOÁN THỰC TẾ =====================
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-1",
    code: "Dạng III.1 (Ý 1.1)",
    group_name: "Nhóm A: 8 Dạng Toán thực tế lập PT / HPT (2,00 điểm)",
    title: "Lập phương trình: Toán Chuyển động đường bộ & Chuyển động dòng nước",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2021", "2023", "2025"],
    keywords: ["chuyển động", "vận tốc", "quãng đường", "xuôi dòng", "ngược dòng", "ca nô", "ô tô", "đổi phút"],
    recognition_signs:
      "Một phương tiện đi trên quãng đường $S$ km với sự chênh lệch vận tốc (xuôi/ngược dòng, hoặc đi/về khác vận tốc, hoặc tăng/giảm tốc giữa đường) tạo ra chênh lệch thời gian $\\Delta t$.",
    method_steps: [
      "Lập bảng nháp 3 cột Quãng đường ($S$) – Vận tốc ($v$) – Thời gian ($t = \\frac{S}{v}$) cho 2 trạng thái (Lúc đi/Lúc về hoặc Dự định/Thực tế).",
      "Đổi toàn bộ thời gian chênh lệch $\\Delta t$ ra đơn vị giờ ($\\Delta t = \\frac{\\text{số phút}}{60}$).",
      "Lập phương trình $t_{\\text{nhiều hơn}} - t_{\\text{ít hơn}} = \\Delta t$ hoặc $t_{\\text{đi}} + t_{\\text{về}} = T$.",
      "Với chuyển động dòng nước: $v_{\\text{xuôi}} = v_{\\text{thực}} + v_{\\text{nước}}$, $v_{\\text{ngược}} = v_{\\text{thực}} - v_{\\text{nước}}$ (ĐK: $v_{\\text{thực}} > v_{\\text{nước}}$).",
    ],
    traps: [
      "Quên đổi thời gian từ phút sang giờ (ví dụ 30 phút phải đổi thành $\\frac{1}{2}$ giờ, 15 phút $= \\frac{1}{4}$ giờ).",
      "Lấy nhầm $t_{\\text{ít hơn}} - t_{\\text{nhiều hơn}} = \\Delta t$ (vận tốc lớn hơn thì thời gian ÍT hơn!).",
      "Quên điều kiện $x > v_{\\text{nước}}$ trong bài toán ca nô ngược dòng.",
    ],
    example: {
      prompt:
        "Một ô tô đi từ Hà Nội đến Thanh Hóa cách nhau 150 km. Lúc về từ Thanh Hóa ra Hà Nội, ô tô tăng vận tốc thêm 10 km/h so với lúc đi nên thời gian về ít hơn thời gian đi là 30 phút. Tính vận tốc của ô tô lúc đi.",
      steps: [
        {
          label: "Bước 1: Chọn ẩn, điều kiện & đổi đơn vị",
          points: "+0,25đ",
          content:
            "Gọi vận tốc ô tô lúc đi là $x$ (km/h, điều kiện $x > 0$). Vận tốc lúc về là $x + 10$ (km/h). Đổi $30\\text{ phút} = \\frac{1}{2}\\text{ giờ}$.",
        },
        {
          label: "Bước 2: Biểu diễn thời gian & Lập phương trình",
          points: "+0,50đ",
          content:
            "Thời gian lúc đi là $\\frac{150}{x}$ (giờ), thời gian lúc về là $\\frac{150}{x + 10}$ (giờ). Vì thời gian về ít hơn thời gian đi $\\frac{1}{2}$ giờ nên ta có phương trình:\n$$\\frac{150}{x} - \\frac{150}{x + 10} = \\frac{1}{2}$$",
        },
        {
          label: "Bước 3: Giải phương trình, đối chiếu & Kết luận",
          points: "+0,25đ",
          content:
            "Quy đồng khử mẫu: $300(x + 10) - 300x = x(x + 10) \\Leftrightarrow x^2 + 10x - 3000 = 0 \\Leftrightarrow (x - 50)(x + 60) = 0 \\Rightarrow x = 50$ (thỏa mãn điều kiện) hoặc $x = -60$ (loại).",
        },
      ],
      conclusion: "Vậy vận tốc của ô tô lúc đi là $50\\text{ km/h}$.",
    },
    practice_exercises: [
      {
        id: "b3-d1-ex1",
        prompt:
          "Một ca nô chạy xuôi dòng 48 km rồi chạy ngược dòng 48 km hết tổng cộng 5 giờ. Biết vận tốc dòng nước là 4 km/h. Tính vận tốc riêng của ca nô.",
        hint: "Gọi vận tốc riêng là $x$ ($x > 4$). PT: $\\frac{48}{x+4} + \\frac{48}{x-4} = 5$.",
        answer: "$x = 20\\text{ km/h}$ (loại $x = -\\frac{4}{5}$).",
      },
    ],
    quiz_prompt:
      "Một xe máy đi quãng đường AB dài 120 km. Khi về xe giảm vận tốc 10 km/h nên thời gian về nhiều hơn thời gian đi 40 phút. Tính vận tốc lúc đi.",
    quiz_formula_hint: "Đổi 40 phút $= \\frac{2}{3}$ giờ; PT: $\\frac{120}{x-10} - \\frac{120}{x} = \\frac{2}{3}$ ($x > 10$)",
    is_vip: false,
    sort_order: 1,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-2",
    code: "Dạng III.2 (Ý 1.2)",
    group_name: "Nhóm A: 8 Dạng Toán thực tế lập PT / HPT (2,00 điểm)",
    title: "Lập phương trình: Toán Năng suất lao động & Điều động xe / máy móc",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2020", "2022", "2024"],
    keywords: ["năng suất", "sản phẩm", "điều động xe", "tấn hàng", "kế hoạch", "thực tế", "hoàn thành sớm"],
    recognition_signs:
      "Kế hoạch làm $M$ sản phẩm (hoặc chở $M$ tấn hàng); thực tế năng suất tăng/giảm thêm $a$ đơn vị (hoặc bớt đi $k$ xe) nên hoàn thành sớm/muộn hơn dự định $t$ ngày (hoặc mỗi xe chở thêm $a$ tấn).",
    method_steps: [
      "Gọi đại lượng đề bài hỏi ở kế hoạch là $x$ ($x \\in \\mathbb{N}^*$, nếu bớt $k$ xe thì thêm $x > k$).",
      "Biểu diễn thời gian dự định $\\frac{M}{x}$ và thời gian thực tế $\\frac{M}{x \\pm a}$ (hoặc lượng hàng mỗi xe chở $\\frac{M}{x - k} - \\frac{M}{x} = a$).",
      "Nếu thực tế làm thêm được $d$ sản phẩm thì tổng sản phẩm thực tế là $M + d$.",
    ],
    traps: [
      "Quên điều kiện $x \\in \\mathbb{N}^*$ và $x > k$ (số xe ban đầu phải lớn hơn số xe bị điều đi!).",
      "Quên cộng thêm sản phẩm vượt mức vào tổng sản phẩm thực tế khi đề nói 'vượt mức $d$ sản phẩm'.",
    ],
    example: {
      prompt:
        "Một đoàn xe vận tải dự định điều một số xe cùng loại để chở 120 tấn hàng. Lúc sắp khởi hành có 2 xe được điều đi làm nhiệm vụ khác nên mỗi xe còn lại phải chở thêm 2 tấn hàng nữa mới hết. Tính số xe ban đầu của đoàn.",
      steps: [
        {
          label: "Bước 1: Chọn ẩn & Điều kiện",
          points: "+0,25đ",
          content: "Gọi số xe ban đầu của đoàn là $x$ (xe, điều kiện $x \\in \\mathbb{N}^*, x > 2$).",
        },
        {
          label: "Bước 2: Biểu diễn lượng hàng & Lập phương trình",
          points: "+0,50đ",
          content:
            "Theo dự định mỗi xe chở $\\frac{120}{x}$ (tấn). Thực tế còn $x - 2$ xe nên mỗi xe phải chở $\\frac{120}{x - 2}$ (tấn). Vì mỗi xe còn lại chở thêm 2 tấn nên ta có phương trình:\n$$\\frac{120}{x - 2} - \\frac{120}{x} = 2$$",
        },
        {
          label: "Bước 3: Giải PT, đối chiếu & Kết luận",
          points: "+0,25đ",
          content:
            "Quy đồng rút gọn: $120x - 120(x - 2) = 2x(x - 2) \\Leftrightarrow x^2 - 2x - 120 = 0 \\Rightarrow x = 12$ (thỏa mãn) hoặc $x = -10$ (loại).",
        },
      ],
      conclusion: "Vậy ban đầu đoàn có 12 xe.",
    },
    practice_exercises: [
      {
        id: "b3-d2-ex1",
        prompt:
          "Theo kế hoạch, một xưởng phải may 600 chiếc áo trong một số ngày quy định. Thực tế mỗi ngày xưởng may nhiều hơn kế hoạch 10 chiếc nên hoàn thành sớm hơn dự định 2 ngày. Tính số áo xưởng dự định may mỗi ngày.",
        hint: "PT: $\\frac{600}{x} - \\frac{600}{x + 10} = 2$ ($x \\in \\mathbb{N}^*$).",
        answer: "$x = 50$ chiếc áo/ngày.",
      },
    ],
    quiz_prompt:
      "Một đội xe dự định chở 140 tấn hàng. Lúc khởi hành có 4 xe đi việc khác nên mỗi xe còn lại chở thêm 4 tấn. Tính số xe dự định.",
    quiz_formula_hint: "$\\frac{140}{x - 4} - \\frac{140}{x} = 4$ ($x \\in \\mathbb{N}^*, x > 4$)",
    is_vip: false,
    sort_order: 2,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-3",
    code: "Dạng III.3 (Ý 1.3)",
    group_name: "Nhóm A: 8 Dạng Toán thực tế lập PT / HPT (2,00 điểm)",
    title: "Lập phương trình: Bài toán Lãi suất kép 2 năm / Tăng trưởng dân số (GDPT 2018)",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2024", "2025"],
    keywords: ["lãi suất kép", "gửi tiết kiệm", "ngân hàng", "tăng trưởng dân số", "sau 2 năm", "giảm giá 2 lần"],
    recognition_signs:
      "Gửi số tiền gốc $A$ đồng với lãi suất $x\\%$/năm (tiền lãi năm 1 nhập vào gốc tính lãi năm 2), sau 2 năm thu được tổng số tiền $B$ đồng (hoặc tăng trưởng dân số, giảm giá 2 đợt liên tiếp cùng tỉ lệ $x\\%$).",
    method_steps: [
      "Gọi lãi suất ngân hàng một năm là $x\\%$ ($x > 0$; nếu là giảm giá thì $0 < x < 100$).",
      "Sau năm thứ nhất, tổng số tiền cả gốc lẫn lãi là: $A\\left(1 + \\frac{x}{100}\\right)$.",
      "Sau năm thứ hai, tổng số tiền cả gốc lẫn lãi là: $A\\left(1 + \\frac{x}{100}\\right)^2 = B \\Leftrightarrow 1 + \\frac{x}{100} = \\sqrt{\\frac{B}{A}}$ (không nên khai triển tung ra bậc 2 cho đỡ phức tạp!).",
    ],
    traps: [
      "Nhầm lãi kép thành lãi đơn $A(1 + 2\\cdot \\frac{x}{100})$ — sai bản chất ngay từ Bước 2!",
      "Đặt ẩn là $x$ (không có ký hiệu %) nhưng lại viết $\\frac{x}{100}$ rồi kết luận sai đơn vị, hoặc ngược lại.",
    ],
    example: {
      prompt:
        "Bác An gửi tiết kiệm 200 triệu đồng vào ngân hàng theo thể thức lãi kép kỳ hạn 1 năm. Sau 2 năm bác An rút được cả gốc lẫn lãi là 224,72 triệu đồng. Tính lãi suất ngân hàng theo năm (biết lãi suất không đổi trong 2 năm).",
      steps: [
        {
          label: "Bước 1: Chọn ẩn & Điều kiện",
          points: "+0,25đ",
          content: "Gọi lãi suất ngân hàng theo năm là $x\\%$/năm (điều kiện $x > 0$).",
        },
        {
          label: "Bước 2: Biểu diễn số tiền qua từng năm & Lập PT",
          points: "+0,50đ",
          content:
            "Sau năm thứ nhất, tổng số tiền là $200\\left(1 + \\frac{x}{100}\\right)$ (triệu đồng). Sau năm thứ hai, tổng số tiền là $200\\left(1 + \\frac{x}{100}\\right)^2$ (triệu đồng). Ta có phương trình:\n$$200\\left(1 + \\frac{x}{100}\\right)^2 = 224,72$$",
        },
        {
          label: "Bước 3: Giải phương trình & Kết luận",
          points: "+0,25đ",
          content:
            "$\\left(1 + \\frac{x}{100}\\right)^2 = 1,1236 \\Leftrightarrow 1 + \\frac{x}{100} = 1,06$ (vì $1 + \\frac{x}{100} > 0$) $\\Leftrightarrow \\frac{x}{100} = 0,06 \\Leftrightarrow x = 6$ (thỏa mãn).",
        },
      ],
      conclusion: "Vậy lãi suất ngân hàng là $6\\%$/năm.",
    },
    practice_exercises: [
      {
        id: "b3-d3-ex1",
        prompt:
          "Một chiếc tivi giá niêm yết 15 triệu đồng. Sau hai lần giảm giá liên tiếp cùng một tỉ lệ phần trăm $x\\%$, giá chiếc tivi chỉ còn 12,15 triệu đồng. Tìm $x$.",
        hint: "$15\\left(1 - \\frac{x}{100}\\right)^2 = 12,15 \\Leftrightarrow \\left(1 - \\frac{x}{100}\\right)^2 = 0,81$.",
        answer: "$x = 10\\%$.",
      },
    ],
    quiz_prompt:
      "Gửi 100 triệu đồng lãi kép kỳ hạn 1 năm, sau 2 năm thu được cả gốc lẫn lãi là 110,25 triệu đồng. Tính lãi suất năm.",
    quiz_formula_hint: "$A\\left(1 + \\frac{x}{100}\\right)^2 = B \\Rightarrow 1 + \\frac{x}{100} = \\sqrt{\\frac{B}{A}}$",
    is_vip: false,
    sort_order: 3,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-4",
    code: "Dạng III.4 (Ý 1.4)",
    group_name: "Nhóm A: 8 Dạng Toán thực tế lập PT / HPT (2,00 điểm)",
    title: "Lập phương trình: Bài toán Hình học thực tế (Diện tích mảnh đất, Lối đi xung quanh)",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2023", "2024", "2025"],
    keywords: ["lối đi", "khu vườn", "mảnh đất", "hình chữ nhật", "diện tích còn lại", "bề rộng"],
    recognition_signs:
      "Một mảnh đất hình chữ nhật kích thước $a \\times b$ mét, làm lối đi rộng $x$ mét xung quanh (hoặc mở rộng/thu hẹp chiều dài, chiều rộng) sao cho diện tích phần còn lại bằng $S$.",
    method_steps: [
      "Gọi bề rộng lối đi là $x$ (m), điều kiện chặt: $0 < 2x < \\min(a, b) \\Leftrightarrow 0 < x < \\frac{\\min(a, b)}{2}$.",
      "Xác định kích thước phần đất trồng cây còn lại: nếu lối đi chạy xung quanh cả 4 phía thì chiều dài là $a - 2x$, chiều rộng là $b - 2x$ (nếu chỉ đi dọc 2 cạnh kề chữ L thì là $a - x$ và $b - x$).",
      "Lập phương trình diện tích $(a - 2x)(b - 2x) = S$, giải phương trình bậc hai và loại nghiệm lớn hơn $\\frac{\\min(a, b)}{2}$.",
    ],
    traps: [
      "Trừ nhầm $a - x$ thay vì $a - 2x$ khi lối đi bao quanh cả 4 phía vườn!",
      "Chỉ đặt điều kiện $x > 0$ mà quên $2x < b$ nên không loại được nghiệm ngoại lai (ví dụ $x = 23$ m > nửa chiều rộng 10 m!).",
    ],
    example: {
      prompt:
        "Một khu vườn hình chữ nhật có chiều dài 30 m, chiều rộng 20 m. Người ta làm một lối đi xung quanh vườn có bề rộng không đổi là $x$ (m) sao cho diện tích phần đất trồng hoa còn lại ở giữa là $416\\text{ m}^2$. Tính bề rộng $x$ của lối đi.",
      steps: [
        {
          label: "Bước 1: Đặt điều kiện chặt cho bề rộng x",
          points: "+0,25đ",
          content:
            "Điều kiện: $0 < 2x < 20 \\Leftrightarrow 0 < x < 10$ (m). Phần đất trồng hoa có chiều dài $30 - 2x$ (m) và chiều rộng $20 - 2x$ (m).",
        },
        {
          label: "Bước 2: Lập phương trình diện tích",
          points: "+0,50đ",
          content:
            "Vì diện tích phần đất trồng hoa là $416\\text{ m}^2$ nên ta có phương trình:\n$$(30 - 2x)(20 - 2x) = 416$$",
        },
        {
          label: "Bước 3: Giải PT, đối chiếu & Kết luận",
          points: "+0,25đ",
          content:
            "Khai triển: $4x^2 - 100x + 600 = 416 \\Leftrightarrow 4x^2 - 100x + 184 = 0 \\Leftrightarrow x^2 - 25x + 46 = 0 \\Rightarrow x = 2$ (thỏa mãn $0 < x < 10$) hoặc $x = 23$ (loại vì $23 > 10$).",
        },
      ],
      conclusion: "Vậy bề rộng của lối đi là $2\\text{ m}$.",
    },
    practice_exercises: [
      {
        id: "b3-d4-ex1",
        prompt:
          "Một sân chơi hình chữ nhật kích thước $24\\text{ m} \\times 16\\text{ m}$. Làm một lối đi rộng $x$ (m) xung quanh sân sao cho diện tích sân còn lại là $240\\text{ m}^2$. Tìm $x$.",
        hint: "$(24 - 2x)(16 - 2x) = 240$ với $0 < x < 8$.",
        answer: "$x = 2\\text{ m}$ (loại $x = 18$).",
      },
    ],
    quiz_prompt:
      "Mảnh vườn HCN $30\\text{ m} \\times 20\\text{ m}$ làm lối đi rộng $x$ xung quanh 4 phía, phần trồng hoa còn lại $416\\text{ m}^2$. Lập phương trình tìm $x$.",
    quiz_formula_hint: "$(a - 2x)(b - 2x) = S$ với ĐK $0 < 2x < \\min(a,b)$",
    is_vip: false,
    sort_order: 4,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-5",
    code: "Dạng III.5 (Ý 2.1)",
    group_name: "Nhóm A: 8 Dạng Toán thực tế lập PT / HPT (2,00 điểm)",
    title: "Lập hệ phương trình: Toán Làm chung – Làm riêng & Hai vòi nước chảy vào bể",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2021", "2023", "2025"],
    keywords: ["làm chung", "làm riêng", "hai vòi nước", "công nhân", "1/x + 1/y", "phần công việc"],
    recognition_signs:
      "Hai đội (hoặc hai vòi nước) cùng làm chung xong trong $T$ ngày/giờ; sau đó mỗi đội làm riêng một số ngày thì xong toàn bộ (hoặc một phần) công việc.",
    method_steps: [
      "Gọi thời gian làm riêng xong toàn bộ công việc của mỗi đội là $x, y$ (ĐK chặt: $x, y > T$).",
      "Trong 1 ngày (1 giờ): đội I làm được $\\frac{1}{x}$ công việc, đội II làm được $\\frac{1}{y}$ công việc, cả hai đội làm được $\\frac{1}{T}$ công việc.",
      "Lập hệ phương trình: $\\begin{cases} \\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T} \\\\ \\frac{a}{x} + \\frac{b}{y} = \\text{phần CV} \\end{cases}$. Đặt ẩn phụ $u = \\frac{1}{x}, v = \\frac{1}{y}$ để giải gọn.",
    ],
    traps: [
      "Chỉ ghi điều kiện $x, y > 0$ mà quên $x, y > T$ (làm riêng luôn lâu hơn làm chung!).",
      "Đổi sai hỗn số hoặc giờ – phút khi $T$ không nguyên (ví dụ 4 giờ 48 phút $= \\frac{24}{5}$ giờ $\\Rightarrow \\frac{1}{T} = \\frac{5}{24}$).",
    ],
    example: {
      prompt:
        "Hai đội công nhân cùng làm chung một đoạn đường thì sau 12 ngày xong. Nếu đội I làm một mình trong 4 ngày rồi nghỉ, đội II làm tiếp một mình trong 14 ngày thì xong toàn bộ đoạn đường. Tính thời gian mỗi đội làm riêng xong đoạn đường.",
      steps: [
        {
          label: "Bước 1: Chọn ẩn & Điều kiện",
          points: "+0,25đ",
          content:
            "Gọi thời gian làm riêng xong đoạn đường của đội I và đội II lần lượt là $x, y$ (ngày, điều kiện $x > 12, y > 12$).",
        },
        {
          label: "Bước 2: Lập hệ phương trình",
          points: "+0,50đ",
          content:
            "Mỗi ngày đội I làm $\\frac{1}{x}$, đội II làm $\\frac{1}{y}$ đoạn đường. Theo đề bài ta có hệ:\n$$\\begin{cases} \\frac{1}{x} + \\frac{1}{y} = \\frac{1}{12} \\\\ \\frac{4}{x} + \\frac{14}{y} = 1 \\end{cases}$$",
        },
        {
          label: "Bước 3: Giải hệ (đặt ẩn phụ), đối chiếu & Kết luận",
          points: "+0,25đ",
          content:
            "Đặt $u = \\frac{1}{x}, v = \\frac{1}{y}$. Nhân PT(1) với 4 được $4u + 4v = \\frac{1}{3}$, lấy PT(2) trừ đi: $10v = 1 - \\frac{1}{3} = \\frac{2}{3} \\Rightarrow v = \\frac{1}{15} \\Rightarrow y = 15$ (TM). Thay vào PT(1): $u = \\frac{1}{12} - \\frac{1}{15} = \\frac{1}{60} \\Rightarrow x = 60$ (TM).",
        },
      ],
      conclusion: "Vậy đội I làm riêng hết 60 ngày, đội II làm riêng hết 15 ngày.",
    },
    practice_exercises: [
      {
        id: "b3-d5-ex1",
        prompt:
          "Hai vòi nước cùng chảy vào một bể cạn sau 6 giờ thì đầy bể. Nếu mở vòi I chảy 2 giờ rồi khóa lại, mở tiếp vòi II chảy 3 giờ thì được $\\frac{2}{5}$ bể. Hỏi mỗi vòi chảy riêng bao lâu đầy bể?",
        hint: "Hệ: $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{6}$ và $\\frac{2}{x} + \\frac{3}{y} = \\frac{2}{5}$.",
        answer: "Vòi I chảy riêng 10 giờ, vòi II chảy riêng 15 giờ.",
      },
    ],
    quiz_prompt:
      "Hai đội làm chung 12 ngày xong. Đội I làm riêng 4 ngày, đội II làm riêng 14 ngày thì xong công việc. Lập hệ phương trình.",
    quiz_formula_hint: "$\\frac{1}{x}+\\frac{1}{y}=\\frac{1}{12}$ và $\\frac{4}{x}+\\frac{14}{y}=1$ ($x, y > 12$)",
    is_vip: false,
    sort_order: 5,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-6",
    code: "Dạng III.6 (Ý 2.2)",
    group_name: "Nhóm A: 8 Dạng Toán thực tế lập PT / HPT (2,00 điểm)",
    title: "Lập hệ phương trình: Phần trăm vượt mức sản xuất / Giảm giá / Tỉ lệ đạt chuẩn",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2020", "2022", "2024", "2025"],
    keywords: ["phần trăm", "vượt mức", "giảm giá", "trúng tuyển", "thuế VAT", "mua hàng", "hệ phương trình"],
    recognition_signs:
      "Tổng ban đầu của hai đối tượng là $A$; sau khi biến động theo tỉ lệ phần trăm $p\\%$ và $q\\%$ thì đạt tổng mới $B$ (hoặc phần tăng/giảm thêm bằng $C$).",
    method_steps: [
      "Gọi đại lượng ban đầu (theo kế hoạch / giá niêm yết) của hai đối tượng là $x, y$ (ghi rõ đơn vị và điều kiện $0 < x, y < A$ hoặc $x, y \\in \\mathbb{N}^*$).",
      "Phương trình 1: $x + y = A$.",
      "Phương trình 2: $(1 \\pm p\\%)x + (1 \\pm q\\%)y = B$ (nếu đề cho tổng mới $B$), HOẶC $p\\% \\cdot x + q\\% \\cdot y = C$ (nếu đề cho trực tiếp lượng tăng/giảm thêm $C$).",
    ],
    traps: [
      "Nhầm giữa 'số sản phẩm làm được' $(1 + p\\%)x$ với 'số sản phẩm vượt mức' $p\\% \\cdot x$.",
      "Quên kiểm tra xem đề hỏi số lượng KẾ HOẠCH ($x, y$) hay số lượng THỰC TẾ sau khi tăng/giảm!",
    ],
    example: {
      prompt:
        "Hai trường THCS A và B có tất cả 420 học sinh lớp 9 dự thi vào lớp 10. Biết rằng tỉ lệ trúng tuyển của trường A là 80%, của trường B là 90% và cả hai trường có 358 học sinh trúng tuyển. Tính số học sinh dự thi của mỗi trường.",
      steps: [
        {
          label: "Bước 1: Chọn ẩn & Điều kiện",
          points: "+0,25đ",
          content:
            "Gọi số học sinh dự thi của trường A và trường B lần lượt là $x, y$ (học sinh, $x, y \\in \\mathbb{N}^*, x < 420, y < 420$).",
        },
        {
          label: "Bước 2: Lập hệ phương trình",
          points: "+0,50đ",
          content:
            "Tổng số học sinh dự thi: $x + y = 420$. Số học sinh trúng tuyển của hai trường là $0,8x$ và $0,9y$. Ta có hệ:\n$$\\begin{cases} x + y = 420 \\\\ 0,8x + 0,9y = 358 \\end{cases}$$",
        },
        {
          label: "Bước 3: Giải hệ & Kết luận",
          points: "+0,25đ",
          content:
            "Nhân PT(1) với $0,8$ rồi trừ PT(2): $-0,1y = 336 - 358 = -22 \\Rightarrow y = 220$ (TM). Suy ra $x = 420 - 220 = 200$ (TM).",
        },
      ],
      conclusion: "Vậy trường A có 200 học sinh dự thi, trường B có 220 học sinh dự thi.",
    },
    practice_exercises: [
      {
        id: "b3-d6-ex1",
        prompt:
          "Tổng giá niêm yết của một chiếc bàn ủi và một chiếc quạt điện là 850 nghìn đồng. Trong đợt khuyến mãi, bàn ủi giảm 10%, quạt điện giảm 20% nên người mua chỉ phải trả 715 nghìn đồng. Tính giá niêm yết mỗi sản phẩm.",
        hint: "Hệ: $x + y = 850$ và $0,9x + 0,8y = 715$ (hoặc $0,1x + 0,2y = 135$).",
        answer: "Bàn ủi 350 nghìn đồng, quạt điện 500 nghìn đồng.",
      },
    ],
    quiz_prompt:
      "Hai tổ dự định làm 700 sản phẩm. Thực tế tổ I vượt mức 15%, tổ II vượt mức 20% nên cả hai tổ làm được 820 sản phẩm. Lập hệ phương trình.",
    quiz_formula_hint: "$x + y = 700$ và $1,15x + 1,2y = 820$ (hoặc $0,15x + 0,2y = 120$)",
    is_vip: false,
    sort_order: 6,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-7",
    code: "Dạng III.7 (Ý 2.3)",
    group_name: "Nhóm A: 8 Dạng Toán thực tế lập PT / HPT (2,00 điểm)",
    title: "Lập hệ phương trình: Bài toán Hình học (Tăng/giảm kích thước hình chữ nhật)",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2022", "2024"],
    keywords: ["chu vi", "diện tích", "tăng chiều dài", "giảm chiều rộng", "hình chữ nhật", "khử xy"],
    recognition_signs:
      "Một hình chữ nhật có chu vi $C$ (hoặc diện tích $S$). Nếu tăng/giảm chiều dài và chiều rộng thì chu vi/diện tích thay đổi một lượng cho trước.",
    method_steps: [
      "Gọi chiều dài là $x$ (m) và chiều rộng là $y$ (m) (ĐK: $x > y > 0$; nếu đề bài giảm chiều rộng đi $b$ m thì phải ghi chặt $y > b$).",
      "Chu vi $2(x + y) = C \\Rightarrow x + y = \\frac{C}{2}$ (lưu ý nửa chu vi!).",
      "Diện tích mới: $(x \\pm a)(y \\pm b) = xy \\pm \\Delta S$ — khai triển để triệt tiêu hạng tử $xy$, thu được phương trình bậc nhất hai ẩn $x, y$.",
    ],
    traps: [
      "Nhầm chu vi $C$ với nửa chu vi $\\frac{C}{2}$ (viết nhầm $x + y = 100$ thay vì $x + y = 50$!).",
      "Quên đặt điều kiện $y > b$ khi đề có phép trừ kích thước $y - b$.",
    ],
    example: {
      prompt:
        "Một mảnh vườn hình chữ nhật có chu vi 100 m. Nếu tăng chiều dài thêm 5 m và giảm chiều rộng đi 4 m thì diện tích mảnh vườn giảm đi $40\\text{ m}^2$. Tính chiều dài và chiều rộng ban đầu của mảnh vườn.",
      steps: [
        {
          label: "Bước 1: Chọn ẩn & Điều kiện",
          points: "+0,25đ",
          content: "Gọi chiều dài và chiều rộng ban đầu của mảnh vườn là $x, y$ (m, $x > y > 4$).",
        },
        {
          label: "Bước 2: Lập hệ phương trình",
          points: "+0,50đ",
          content:
            "Nửa chu vi là $50\\text{ m} \\Rightarrow x + y = 50$. Diện tích lúc sau giảm $40\\text{ m}^2$: $(x + 5)(y - 4) = xy - 40 \\Leftrightarrow -4x + 5y = -20$. Ta có hệ:\n$$\\begin{cases} x + y = 50 \\\\ -4x + 5y = -20 \\end{cases}$$",
        },
        {
          label: "Bước 3: Giải hệ & Kết luận",
          points: "+0,25đ",
          content:
            "Nhân PT(1) với 4 rồi cộng với PT(2): $9y = 180 \\Rightarrow y = 20$ (m) và $x = 30$ (m) (thỏa mãn $x > y > 4$).",
        },
      ],
      conclusion: "Vậy mảnh vườn có chiều dài 30 m và chiều rộng 20 m.",
    },
    practice_exercises: [
      {
        id: "b3-d7-ex1",
        prompt:
          "Một khu đất hình chữ nhật có chu vi 80 m. Nếu tăng chiều dài 3 m và tăng chiều rộng 5 m thì diện tích tăng thêm $195\\text{ m}^2$. Tính kích thước khu đất.",
        hint: "$x + y = 40$ và $(x+3)(y+5) = xy + 195 \\Leftrightarrow 5x + 3y = 180$.",
        answer: "Chiều dài 30 m, chiều rộng 10 m.",
      },
    ],
    quiz_prompt:
      "HCN có chu vi 100 m; tăng dài 5 m, giảm rộng 4 m thì diện tích giảm $40\\text{ m}^2$. Lập hệ phương trình.",
    quiz_formula_hint: "$x + y = \\frac{C}{2} = 50$ và $(x+5)(y-4) = xy - 40$ (khai triển khử $xy$)",
    is_vip: false,
    sort_order: 7,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-8",
    code: "Dạng III.8 (Ý 2.4)",
    group_name: "Nhóm A: 8 Dạng Toán thực tế lập PT / HPT (2,00 điểm)",
    title: "Lập hệ phương trình: Cấu tạo số tự nhiên & Chuyển động gặp nhau",
    sub_score: "1,00 điểm",
    difficulty: "co-ban",
    exam_years: ["2018", "2021", "2023"],
    keywords: ["cấu tạo số", "hai chữ số", "đổi chỗ", "ngược chiều", "cùng chiều", "gặp nhau", "đuổi kịp"],
    recognition_signs:
      "Tìm số tự nhiên có hai chữ số biết tổng các chữ số và kết quả khi đổi chỗ hai chữ số; hoặc hai xe khởi hành từ $A$ và $B$ đi ngược chiều gặp nhau / cùng chiều đuổi kịp nhau.",
    method_steps: [
      "Cấu tạo số: Số có hai chữ số $\\overline{ab} = 10a + b$ (ĐK: $a, b \\in \\mathbb{N}; 1 \\le a \\le 9; 0 \\le b \\le 9$; nếu có đổi chỗ thành số có 2 chữ số thì $b \\ge 1$). Đổi chỗ được $\\overline{ba} = 10b + a$.",
      "Hai xe gặp nhau (khoảng cách $AB$): đi ngược chiều gặp nhau sau $t$ giờ $\\Rightarrow t(x + y) = AB$; đi cùng chiều đuổi kịp nhau sau $t'$ giờ $\\Rightarrow t'(x - y) = AB$ ($x > y > 0$).",
    ],
    traps: [
      "Viết nhầm số có hai chữ số là $ab$ (tích $a \\cdot b$) thay vì $10a + b$!",
      "Đặt thiếu điều kiện $a, b \\le 9$ (chữ số chỉ chạy từ 0 đến 9).",
    ],
    example: {
      prompt:
        "Tìm một số tự nhiên có hai chữ số, biết rằng tổng hai chữ số của nó bằng 11 và nếu đổi chỗ hai chữ số cho nhau thì được một số mới lớn hơn số ban đầu 27 đơn vị.",
      steps: [
        {
          label: "Bước 1: Chọn ẩn & Điều kiện chữ số",
          points: "+0,25đ",
          content:
            "Gọi chữ số hàng chục là $x$, chữ số hàng đơn vị là $y$ ($x, y \\in \\mathbb{N}^*; x, y \\le 9$). Số ban đầu là $10x + y$, số sau khi đổi chỗ là $10y + x$.",
        },
        {
          label: "Bước 2: Lập hệ phương trình",
          points: "+0,50đ",
          content:
            "Ta có hệ phương trình:\n$$\\begin{cases} x + y = 11 \\\\ (10y + x) - (10x + y) = 27 \\end{cases} \\Leftrightarrow \\begin{cases} x + y = 11 \\\\ -x + y = 3 \\end{cases}$$",
        },
        {
          label: "Bước 3: Giải hệ & Kết luận",
          points: "+0,25đ",
          content:
            "Cộng hai phương trình: $2y = 14 \\Rightarrow y = 7$ (TM), suy ra $x = 4$ (TM).",
        },
      ],
      conclusion: "Vậy số tự nhiên cần tìm là $47$.",
    },
    practice_exercises: [
      {
        id: "b3-d8-ex1",
        prompt:
          "Hai thành phố A và B cách nhau 180 km. Hai ô tô khởi hành cùng lúc từ A và B đi ngược chiều nhau thì gặp nhau sau 2 giờ. Biết vận tốc xe đi từ A lớn hơn xe đi từ B là 10 km/h. Tính vận tốc mỗi xe.",
        hint: "Hệ: $2(x + y) = 180$ và $x - y = 10$.",
        answer: "Xe từ A: 50 km/h; xe từ B: 40 km/h.",
      },
    ],
    quiz_prompt:
      "Tìm số tự nhiên có hai chữ số biết tổng 2 chữ số là 11, đổi chỗ hai chữ số được số mới lớn hơn số cũ 27 đơn vị.",
    quiz_formula_hint: "Số là $10x + y$; $(10y + x) - (10x + y) = 27$ với $x,y \\in \\mathbb{N}^*, x,y \\le 9$",
    is_vip: false,
    sort_order: 8,
  },

  // ===================== NHÓM B: 7 DẠNG VIÈTE (Ý 3) =====================
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-9",
    code: "Dạng III.9 (Ý 3.1)",
    group_name: "Nhóm B: 7 Dạng PT bậc hai & Định lý Viète (0,50 điểm)",
    title: "Viète – Kiểu 1: Hệ thức đối xứng bậc hai, bậc ba & phân thức",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2021", "2023", "2025"],
    keywords: ["Viète", "đối xứng", "x1² + x2²", "x1³ + x2³", "1/x1 + 1/x2", "hai nghiệm phân biệt"],
    recognition_signs:
      "Biểu thức điều kiện không thay đổi khi hoán vị $x_1$ và $x_2$ cho nhau (ví dụ $x_1^2 + x_2^2$, $x_1^3 + x_2^3$, $\\frac{1}{x_1} + \\frac{1}{x_2}$, $\\frac{x_1}{x_2} + \\frac{x_2}{x_1}$).",
    method_steps: [
      "Bước 1 (+0,25 điểm – Bắt buộc): Tính $\\Delta$ (hoặc $\\Delta'$) và giải điều kiện $\\Delta > 0$ (nếu đề có chữ 'phân biệt', hoặc $\\Delta \\ge 0$ nếu không) để tìm điều kiện của tham số $m$. Nếu biểu thức có mẫu $x_1, x_2$, thêm điều kiện $P = x_1 x_2 \\ne 0$.",
      "Bước 2 (+0,25 điểm): Viết hệ thức Viète $S = x_1 + x_2 = -\\frac{b}{a}$ và $P = x_1 x_2 = \\frac{c}{a}$, biến đổi biểu thức về $S, P$, giải tìm $m$ và đối chiếu điều kiện $\\Delta > 0$.",
    ],
    traps: [
      "BẪY KINH ĐIỂN: Quên đối chiếu kết quả $m$ với điều kiện $\\Delta > 0$ ở cuối bài — hầu hết học sinh mất 0,25 điểm ngay ở dòng cuối này!",
      "Quên đặt điều kiện $x_1 x_2 \\ne 0$ (tức $c \\ne 0$) khi hệ thức có $x_1, x_2$ ở mẫu số.",
      "Nhầm dấu $S = \\frac{b}{a}$ thay vì $S = -\\frac{b}{a}$.",
    ],
    example: {
      prompt:
        "Cho phương trình $x^2 - 2mx + m^2 - m + 1 = 0$. Tìm $m$ để phương trình có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $x_1^2 + x_2^2 = 10$.",
      steps: [
        {
          label: "Bước 1: Tìm điều kiện để PT có 2 nghiệm phân biệt",
          points: "+0,25đ",
          content:
            "Ta có $\\Delta' = (-m)^2 - (m^2 - m + 1) = m - 1$. Để phương trình có hai nghiệm phân biệt thì $\\Delta' > 0 \\Leftrightarrow m > 1$.",
        },
        {
          label: "Bước 2: Áp dụng Viète, biến đổi & Đối chiếu ĐK",
          points: "+0,25đ",
          content:
            "Theo định lý Viète: $x_1 + x_2 = 2m$ và $x_1 x_2 = m^2 - m + 1$. Ta có:\n$$x_1^2 + x_2^2 = 10 \\Leftrightarrow (x_1 + x_2)^2 - 2x_1 x_2 = 10 \\Leftrightarrow 4m^2 - 2(m^2 - m + 1) = 10$$\n$$\\Leftrightarrow 2m^2 + 2m - 12 = 0 \\Leftrightarrow m^2 + m - 6 = 0 \\Rightarrow m = 2 \\text{ (nhận) hoặc } m = -3 \\text{ (loại vì } -3 < 1\\text{)}.$$",
        },
      ],
      conclusion: "Vậy $m = 2$ là giá trị cần tìm.",
    },
    practice_exercises: [
      {
        id: "b3-d9-ex1",
        prompt:
          "Cho phương trình $x^2 - 2(m+1)x + m^2 + 2 = 0$. Tìm $m$ để PT có 2 nghiệm phân biệt $x_1, x_2$ thỏa mãn $\\frac{1}{x_1} + \\frac{1}{x_2} = 2$.",
        hint: "$\\Delta' = 2m - 1 > 0 \\Leftrightarrow m > \\frac{1}{2}$; $P = m^2 + 2 > 0$; $\\frac{S}{P} = 2$.",
        answer: "$m = 1$ (nhận vì $1 > \\frac{1}{2}$; nghiệm còn lại nếu có đối chiếu).",
      },
    ],
    quiz_prompt:
      "Tìm $m$ để $x^2 - 2mx + m^2 - m + 1 = 0$ có 2 nghiệm phân biệt thỏa mãn $x_1^2 + x_2^2 = 10$.",
    quiz_formula_hint: "$\\Delta' > 0$ và $x_1^2 + x_2^2 = S^2 - 2P$; nhớ đối chiếu điều kiện $\\Delta' > 0$",
    is_vip: false,
    sort_order: 9,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-10",
    code: "Dạng III.10 (Ý 3.2)",
    group_name: "Nhóm B: 7 Dạng PT bậc hai & Định lý Viète (0,50 điểm)",
    title: "Viète – Kiểu 2: Hệ thức chứa giá trị tuyệt đối |x₁ - x₂| = k hoặc |x₁| + |x₂| = k",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2020", "2022", "2024"],
    keywords: ["giá trị tuyệt đối", "|x1 - x2|", "|x1| + |x2|", "bình phương hai vế", "Viète"],
    recognition_signs:
      "Hệ thức điều kiện có chứa dấu giá trị tuyệt đối giữa hai nghiệm $x_1, x_2$ như $|x_1 - x_2| = k$, $|x_1| + |x_2| = k$ hoặc $|x_1| = |x_2|$.",
    method_steps: [
      "Tìm điều kiện $\\Delta > 0$ (hoặc $\\Delta \\ge 0$) để PT có 2 nghiệm.",
      "Đặt điều kiện hai vế không âm (nếu vế phải chứa $m$) rồi bình phương hai vế để khử dấu giá trị tuyệt đối:",
      "• $|x_1 - x_2| = k \\ (k > 0) \\Leftrightarrow (x_1 + x_2)^2 - 4x_1 x_2 = k^2$.",
      "• $|x_1| + |x_2| = k \\ (k \\ge 0) \\Leftrightarrow x_1^2 + x_2^2 + 2|x_1 x_2| = k^2 \\Leftrightarrow S^2 - 2P + 2|P| = k^2$ (sau đó chia 2 trường hợp $P \\ge 0$ và $P < 0$).",
    ],
    traps: [
      "Quên đặt điều kiện vế phải không âm trước khi bình phương hai vế khi vế phải chứa tham số $m$.",
      "Bỏ dấu trị tuyệt đối trong $2|x_1 x_2|$ mà không xét dấu của $P = x_1 x_2$!",
    ],
    example: {
      prompt:
        "Tìm $m$ để phương trình $x^2 - (m + 2)x + 2m = 0$ có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $|x_1 - x_2| = 3$.",
      steps: [
        {
          label: "Bước 1: Điều kiện có 2 nghiệm phân biệt",
          points: "+0,25đ",
          content:
            "$\\Delta = (m + 2)^2 - 8m = m^2 - 4m + 4 = (m - 2)^2$. Để PT có 2 nghiệm phân biệt thì $\\Delta > 0 \\Leftrightarrow (m - 2)^2 > 0 \\Leftrightarrow m \\ne 2$.",
        },
        {
          label: "Bước 2: Bình phương hai vế & Áp dụng Viète",
          points: "+0,25đ",
          content:
            "Theo Viète: $x_1 + x_2 = m + 2$, $x_1 x_2 = 2m$. Bình phương hai vế: $|x_1 - x_2| = 3 \\Leftrightarrow (x_1 + x_2)^2 - 4x_1 x_2 = 9 \\Leftrightarrow (m + 2)^2 - 8m = 9 \\Leftrightarrow (m - 2)^2 = 9 \\Rightarrow m - 2 = \\pm 3 \\Rightarrow m = 5$ hoặc $m = -1$ (đều thỏa mãn $m \\ne 2$).",
        },
      ],
      conclusion: "Vậy $m \\in \\{-1; 5\\}$.",
    },
    practice_exercises: [
      {
        id: "b3-d10-ex1",
        prompt:
          "Tìm $m$ để phương trình $x^2 - 2x + m - 3 = 0$ có 2 nghiệm phân biệt thỏa mãn $|x_1| + |x_2| = 4$.",
        hint: "Bình phương 2 vế được $S^2 - 2P + 2|P| = 16$. Nếu $P \\ge 0$ thì $S^2 = 16$ (vô lý vì $S = 2$). Do đó $P < 0 \\Rightarrow S^2 - 4P = 16$.",
        answer: "$m = 0$ (thỏa mãn $P = -3 < 0$ và $\\Delta' > 0$).",
      },
    ],
    quiz_prompt:
      "Tìm $m$ để $x^2 - (m+2)x + 2m = 0$ có 2 nghiệm phân biệt thỏa mãn $|x_1 - x_2| = 3$.",
    quiz_formula_hint: "Bình phương 2 vế: $(x_1 + x_2)^2 - 4x_1 x_2 = 9$",
    is_vip: false,
    sort_order: 10,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-11",
    code: "Dạng III.11 (Ý 3.3)",
    group_name: "Nhóm B: 7 Dạng PT bậc hai & Định lý Viète (0,50 điểm)",
    title: "Viète – Kiểu 3: Hệ thức KHÔNG ĐỐI XỨNG (x₁ + 2x₂ = 5 hoặc x₁ = 2x₂)",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2018", "2021", "2024"],
    keywords: ["không đối xứng", "x1 + 2x2", "x1 = 2x2", "hệ bậc nhất", "Viète"],
    recognition_signs:
      "Hệ số của $x_1$ và $x_2$ khác nhau (ví dụ $x_1 + 3x_2 = 7$, $2x_1 - x_2 = 4$, hoặc $x_1 = 3x_2$).",
    method_steps: [
      "Tìm điều kiện $\\Delta > 0$ (hoặc $\\Delta \\ge 0$).",
      "Kết hợp phương trình điều kiện của đề bài với phương trình tổng của Viète $x_1 + x_2 = -\\frac{b}{a}$ để tạo thành một hệ phương trình bậc nhất 2 ẩn $x_1, x_2$.",
      "Giải hệ tìm $x_1, x_2$ (theo số cụ thể hoặc theo $m$), sau đó thế vào phương trình tích $x_1 x_2 = \\frac{c}{a}$ để tìm $m$, rồi đối chiếu điều kiện $\\Delta$.",
    ],
    traps: [
      "Loay hoay cố biến đổi biểu thức không đối xứng về $S, P$ thay vì lập hệ bậc nhất với $x_1 + x_2 = -\\frac{b}{a}$.",
      "Nếu đề viết 'nghiệm này gấp đôi nghiệm kia' (không chỉ định rõ $x_1$ hay $x_2$), thực ra vai trò $x_1, x_2$ bình đẳng nên chỉ cần giả sử $x_1 = 2x_2$ là đủ, nhưng nếu viết $x_1 + 2x_2 = 8$ thì giải trực tiếp theo đúng thứ tự đề cho.",
    ],
    example: {
      prompt:
        "Tìm $m$ để phương trình $x^2 - 5x + m + 2 = 0$ có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $x_1 + 2x_2 = 8$.",
      steps: [
        {
          label: "Bước 1: Điều kiện có 2 nghiệm phân biệt",
          points: "+0,25đ",
          content:
            "$\\Delta = (-5)^2 - 4(m + 2) = 17 - 4m$. Để PT có 2 nghiệm phân biệt thì $\\Delta > 0 \\Leftrightarrow m < \\frac{17}{4}$.",
        },
        {
          label: "Bước 2: Kết hợp với tổng Viète & Thế vào tích Viète",
          points: "+0,25đ",
          content:
            "Theo Viète: $x_1 + x_2 = 5$ và $x_1 x_2 = m + 2$. Kết hợp $\\begin{cases} x_1 + x_2 = 5 \\\\ x_1 + 2x_2 = 8 \\end{cases} \\Rightarrow x_2 = 3; \\ x_1 = 2$. Thế vào tích $x_1 x_2 = m + 2 \\Rightarrow 2 \\cdot 3 = m + 2 \\Leftrightarrow m = 4$ (thỏa mãn $4 < 4,25$).",
        },
      ],
      conclusion: "Vậy $m = 4$.",
    },
    practice_exercises: [
      {
        id: "b3-d11-ex1",
        prompt:
          "Tìm $m$ để phương trình $x^2 - 2(m+1)x + 2m + 1 = 0$ có 2 nghiệm phân biệt thỏa mãn $x_1 = 3x_2$.",
        hint: "Giải hệ $x_1 + x_2 = 2m + 2$ và $x_1 = 3x_2$ ra $x_2 = \\frac{m+1}{2}, x_1 = \\frac{3(m+1)}{2}$, rồi thay vào $x_1 x_2 = 2m + 1$.",
        answer: "$m = \\frac{1}{3}$ hoặc $m = -\\frac{1}{3}$ (cần kiểm tra $\\Delta' = m^2 > 0 \\Leftrightarrow m \\ne 0$).",
      },
    ],
    quiz_prompt:
      "Tìm $m$ để $x^2 - 5x + m + 2 = 0$ có 2 nghiệm phân biệt thỏa mãn $x_1 + 2x_2 = 8$.",
    quiz_formula_hint: "Lập hệ gồm $x_1 + x_2 = 5$ và $x_1 + 2x_2 = 8$, tìm $x_1, x_2$ rồi thay vào $x_1 x_2 = m + 2$",
    is_vip: false,
    sort_order: 11,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-12",
    code: "Dạng III.12 (Ý 3.4)",
    group_name: "Nhóm B: 7 Dạng PT bậc hai & Định lý Viète (0,50 điểm)",
    title: "Viète – Kiểu 4: Hạ bậc đa thức bậc cao (x₁² + 2mx₂ = 7 hoặc x₁² - 3x₁ + x₂ = 5)",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2022", "2023", "2025"],
    keywords: ["hạ bậc", "x1² + 2mx2", "bậc cao", "thế từ phương trình gốc", "Viète"],
    recognition_signs:
      "Trong biểu thức có bình phương (hoặc lập phương) của RIÊNG một nghiệm $x_1^2$ mà không có $x_2^2$ đi kèm, thường hệ số của $x_2$ khớp với hệ số $-b$ trong phương trình gốc.",
    method_steps: [
      "Tìm điều kiện $\\Delta > 0$ (hoặc $\\Delta \\ge 0$).",
      "Sử dụng kỹ thuật HẠ BẬC từ phương trình gốc: Vì $x_1$ là nghiệm của $ax^2 + bx + c = 0$ nên $ax_1^2 + bx_1 + c = 0 \\Rightarrow x_1^2 = -\\frac{b}{a}x_1 - \\frac{c}{a}$.",
      "Thế $x_1^2$ vào biểu thức đề bài để đưa về dạng đối xứng theo $S = x_1 + x_2$ và $P = x_1 x_2$ (hoặc hệ thức bậc nhất theo Kiểu 3).",
    ],
    traps: [
      "Quên ghi câu dẫn 'Vì $x_1$ là nghiệm của phương trình nên $x_1^2 - 2mx_1 + 2m - 3 = 0$' trước khi rút $x_1^2$.",
      "Chuyển vế rút $x_1^2$ sai dấu hạng tử tự do $c$.",
    ],
    example: {
      prompt:
        "Tìm $m$ để phương trình $x^2 - 2mx + 2m - 3 = 0$ có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $x_1^2 + 2mx_2 = 9$.",
      steps: [
        {
          label: "Bước 1: Chứng minh PT luôn có 2 nghiệm phân biệt",
          points: "+0,25đ",
          content:
            "$\\Delta' = m^2 - (2m - 3) = (m - 1)^2 + 2 > 0$ với mọi $m \\in \\mathbb{R}$. Vậy phương trình luôn có hai nghiệm phân biệt $x_1, x_2$ với mọi $m$.",
        },
        {
          label: "Bước 2: Hạ bậc x₁² & Dùng Viète",
          points: "+0,25đ",
          content:
            "Vì $x_1$ là nghiệm nên $x_1^2 - 2mx_1 + 2m - 3 = 0 \\Rightarrow x_1^2 = 2mx_1 - 2m + 3$. Thay vào giả thiết:\n$$2mx_1 - 2m + 3 + 2mx_2 = 9 \\Leftrightarrow 2m(x_1 + x_2) - 2m - 6 = 0$$\nTheo Viète $x_1 + x_2 = 2m$, suy ra $4m^2 - 2m - 6 = 0 \\Leftrightarrow 2m^2 - m - 3 = 0 \\Rightarrow m = \\frac{3}{2}$ hoặc $m = -1$.",
        },
      ],
      conclusion: "Vậy $m \\in \\left\\{-1; \\frac{3}{2}\\right\\}$.",
    },
    practice_exercises: [
      {
        id: "b3-d12-ex1",
        prompt:
          "Cho phương trình $x^2 - 2(m-1)x - 3 = 0$. Tìm $m$ để PT có 2 nghiệm $x_1, x_2$ thỏa mãn $x_1^2 + 2(m-1)x_2 = 12$.",
        hint: "Có $ac = -3 < 0$ nên luôn có 2 nghiệm phân biệt. Hạ bậc $x_1^2 = 2(m-1)x_1 + 3$.",
        answer: "$4(m-1)^2 + 3 = 12 \\Rightarrow m = \\frac{5}{2}$ hoặc $m = -\\frac{1}{2}$.",
      },
    ],
    quiz_prompt:
      "Tìm $m$ để $x^2 - 2mx + 2m - 3 = 0$ có 2 nghiệm phân biệt thỏa mãn $x_1^2 + 2mx_2 = 9$.",
    quiz_formula_hint: "Hạ bậc từ PT gốc: $x_1^2 = 2mx_1 - 2m + 3$, thế vào xuất hiện $2m(x_1 + x_2)$",
    is_vip: false,
    sort_order: 12,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-13",
    code: "Dạng III.13 (Ý 3.5)",
    group_name: "Nhóm B: 7 Dạng PT bậc hai & Định lý Viète (0,50 điểm)",
    title: "Viète – Kiểu 5: Điều kiện về dấu của hai nghiệm (Trái dấu, Cùng dương, Cùng âm)",
    sub_score: "0,50 điểm",
    difficulty: "co-ban",
    exam_years: ["2019", "2020", "2023", "2025"],
    keywords: ["trái dấu", "cùng dương", "cùng âm", "độ dài cạnh tam giác", "dấu nghiệm", "ac < 0"],
    recognition_signs:
      "Đề bài hỏi tìm $m$ để phương trình có hai nghiệm trái dấu, hai nghiệm cùng dương, hai nghiệm cùng âm, hoặc hai nghiệm là độ dài hai cạnh tam giác vuông / hình chữ nhật (tức hai nghiệm dương!).",
    method_steps: [
      "Hai nghiệm trái dấu: $a \\cdot c < 0$ (tức $P < 0$; KHÔNG cần tính $\\Delta$ vì $ac < 0$ đã tự kéo theo $\\Delta = b^2 - 4ac > 0$).",
      "Hai nghiệm dương phân biệt (hoặc độ dài 2 cạnh): $\\Delta > 0$, $S > 0$ và $P > 0$.",
      "Hai nghiệm âm phân biệt: $\\Delta > 0$, $S < 0$ và $P > 0$.",
      "Hai nghiệm trái dấu mà nghiệm âm có trị tuyệt đối lớn hơn: $P < 0$ và $S < 0$.",
    ],
    traps: [
      "Quên điều kiện $\\Delta > 0$ (hoặc $\\Delta \\ge 0$) khi tìm điều kiện 2 nghiệm cùng dương / cùng âm!",
      "Quên điều kiện $x_1, x_2 > 0$ khi đề lồng ghép hình học ('hai nghiệm là độ dài hai cạnh góc vuông') hoặc căn bậc hai ($\\sqrt{x_1} + \\sqrt{x_2} = k$).",
    ],
    example: {
      prompt:
        "Tìm $m$ để phương trình $x^2 - 2(m + 1)x + m^2 + 2 = 0$ có hai nghiệm dương phân biệt.",
      steps: [
        {
          label: "Bước 1: Nêu đủ 3 điều kiện (Δ' > 0, S > 0, P > 0)",
          points: "+0,25đ",
          content:
            "Để phương trình có hai nghiệm dương phân biệt thì:\n(1) $\\Delta' = (m + 1)^2 - (m^2 + 2) = 2m - 1 > 0 \\Leftrightarrow m > \\frac{1}{2}$.\n(2) $S = 2(m + 1) > 0 \\Leftrightarrow m > -1$.\n(3) $P = m^2 + 2 > 0$ (luôn đúng với mọi $m$).",
        },
        {
          label: "Bước 2: Giao các điều kiện & Kết luận",
          points: "+0,25đ",
          content: "Kết hợp cả ba điều kiện (1), (2), (3) ta được $m > \\frac{1}{2}$.",
        },
      ],
      conclusion: "Vậy $m > \\frac{1}{2}$.",
    },
    practice_exercises: [
      {
        id: "b3-d13-ex1",
        prompt:
          "Tìm $m$ để phương trình $x^2 - 2mx + m^2 - 4 = 0$ có hai nghiệm trái dấu và nghiệm dương có giá trị tuyệt đối lớn hơn nghiệm âm.",
        hint: "Điều kiện: $P = m^2 - 4 < 0$ và $S = 2m > 0$.",
        answer: "$0 < m < 2$.",
      },
    ],
    quiz_prompt:
      "Tìm $m$ để phương trình $x^2 - 2(m+1)x + m^2 + 2 = 0$ có hai nghiệm là độ dài hai cạnh góc vuông của một tam giác vuông.",
    quiz_formula_hint: "Độ dài cạnh $\\Rightarrow$ 2 nghiệm dương: $\\Delta \\ge 0$ (hoặc $>0$), $S > 0$, $P > 0$",
    is_vip: false,
    sort_order: 13,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-14",
    code: "Dạng III.14 (Ý 3.6)",
    group_name: "Nhóm B: 7 Dạng PT bậc hai & Định lý Viète (0,50 điểm)",
    title: "Viète – Kiểu 6: Tìm hệ thức liên hệ giữa x₁, x₂ độc lập với tham số m",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2020", "2023"],
    keywords: ["độc lập với m", "không phụ thuộc m", "khử tham số m", "hệ thức liên hệ", "Viète"],
    recognition_signs:
      "Đề bài yêu cầu 'Tìm một hệ thức liên hệ giữa hai nghiệm $x_1$ và $x_2$ không phụ thuộc vào tham số $m$'.",
    method_steps: [
      "Tìm điều kiện của $m$ để phương trình có 2 nghiệm ($\\Delta \\ge 0$ hoặc chứng minh $\\Delta > 0$ với mọi $m$).",
      "Viết $S = x_1 + x_2$ và $P = x_1 x_2$ theo $m$.",
      "Rút tham số $m$ từ phương trình bậc nhất theo $m$ (thường từ $S$ hoặc $P$) rồi thế vào phương trình còn lại để khử hoàn toàn $m$, thu gọn thành hệ thức chỉ chứa $x_1, x_2$.",
    ],
    traps: [
      "Quên tìm điều kiện $\\Delta \\ge 0$ trước khi viết hệ thức Viète!",
      "Chỉ dừng lại ở $S$ và $P$ mà quên thay ngược $S = x_1 + x_2, P = x_1 x_2$ vào kết luận cuối cùng.",
    ],
    example: {
      prompt:
        "Cho phương trình $x^2 - (2m + 1)x + m^2 + m - 2 = 0$. Tìm hệ thức liên hệ giữa hai nghiệm $x_1, x_2$ không phụ thuộc vào $m$.",
      steps: [
        {
          label: "Bước 1: Chứng minh PT luôn có 2 nghiệm",
          points: "+0,25đ",
          content:
            "$\\Delta = (2m + 1)^2 - 4(m^2 + m - 2) = 4m^2 + 4m + 1 - 4m^2 - 4m + 8 = 9 > 0$ với mọi $m$. Vậy PT luôn có 2 nghiệm phân biệt $x_1, x_2$.",
        },
        {
          label: "Bước 2: Rút m từ S rồi thế vào P",
          points: "+0,25đ",
          content:
            "Theo Viète: $S = x_1 + x_2 = 2m + 1 \\Rightarrow m = \\frac{S - 1}{2}$. Thế vào $P = x_1 x_2 = m^2 + m - 2$:\n$$P = \\left(\\frac{S - 1}{2}\\right)^2 + \\frac{S - 1}{2} - 2 = \\frac{S^2 - 2S + 1 + 2S - 2 - 8}{4} = \\frac{S^2 - 9}{4}$$\n$$\\Leftrightarrow S^2 - 4P = 9 \\Leftrightarrow (x_1 - x_2)^2 = 9.$$",
        },
      ],
      conclusion: "Vậy hệ thức liên hệ không phụ thuộc vào $m$ là $(x_1 - x_2)^2 = 9$ (hay $(x_1 + x_2)^2 - 4x_1 x_2 = 9$).",
    },
    practice_exercises: [
      {
        id: "b3-d14-ex1",
        prompt:
          "Cho phương trình $x^2 - (m + 3)x + 2m + 2 = 0$. Tìm hệ thức liên hệ giữa $x_1, x_2$ không phụ thuộc vào $m$.",
        hint: "Rút $m = S - 3$ rồi thế vào $P = 2m + 2$.",
        answer: "$2(x_1 + x_2) - x_1 x_2 = 4$.",
      },
    ],
    quiz_prompt:
      "Cho $x^2 - (2m+1)x + m^2 + m - 2 = 0$. Tìm hệ thức liên hệ giữa $x_1, x_2$ không phụ thuộc vào $m$.",
    quiz_formula_hint: "Rút $m$ từ $S = x_1 + x_2$ rồi thế vào $P = x_1 x_2$ để khử sạch $m$",
    is_vip: false,
    sort_order: 14,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-15",
    code: "Dạng III.15 (Ý 3.7)",
    group_name: "Nhóm B: 7 Dạng PT bậc hai & Định lý Viète (0,50 điểm)",
    title: "Viète – Kiểu 7: Tìm GTLN / GTNN của biểu thức đối xứng A(x₁, x₂) theo tham số m",
    sub_score: "0,50 điểm",
    difficulty: "van-dung",
    exam_years: ["2021", "2023", "2025"],
    keywords: ["GTLN", "GTNN", "nhỏ nhất", "lớn nhất", "tam thức bậc hai", "điểm rơi", "Viète"],
    recognition_signs:
      "Đề bài yêu cầu 'Tìm giá trị của $m$ để biểu thức $A = x_1^2 + x_2^2 - x_1 x_2$ (hoặc biểu thức đối xứng khác) đạt giá trị nhỏ nhất hoặc lớn nhất'.",
    method_steps: [
      "Tìm điều kiện của $m$ để phương trình có nghiệm ($\\Delta \\ge 0$ hoặc $\\Delta > 0$).",
      "Biến đổi $A$ qua $S, P$ để đưa về tam thức bậc hai theo $m$: $A = a(m - m_0)^2 + k$.",
      "Đánh giá bất đẳng thức và KIỂM TRA XEM ĐỈNH $m = m_0$ CÓ THUỘC MIỀN $\\Delta \\ge 0$ HAY KHÔNG! Nếu $m_0$ nằm ngoài miền $\\Delta \\ge 0$, cực trị sẽ đạt tại biên của miền điều kiện.",
    ],
    traps: [
      "Quên kiểm tra điểm rơi $m = m_0$ có thỏa mãn $\\Delta \\ge 0$ hay không!",
      "Đọc nhầm đề tìm GTLN hay GTNN, hoặc viết nhầm dấu của hệ số $a$ khi nhóm hằng đẳng thức $a(m - m_0)^2 + k$.",
    ],
    example: {
      prompt:
        "Cho phương trình $x^2 - 2mx + 2m - 2 = 0$. Tìm $m$ để biểu thức $A = x_1^2 + x_2^2 - x_1 x_2$ đạt giá trị nhỏ nhất.",
      steps: [
        {
          label: "Bước 1: Kiểm tra điều kiện có nghiệm",
          points: "+0,25đ",
          content:
            "$\\Delta' = m^2 - (2m - 2) = (m - 1)^2 + 1 > 0$ với mọi $m \\in \\mathbb{R}$. Vậy PT luôn có 2 nghiệm phân biệt với mọi $m$.",
        },
        {
          label: "Bước 2: Đưa A về bình phương theo m & Tìm GTNN",
          points: "+0,25đ",
          content:
            "Theo Viète: $S = 2m$, $P = 2m - 2$. Ta có:\n$$A = (x_1 + x_2)^2 - 3x_1 x_2 = 4m^2 - 3(2m - 2) = 4m^2 - 6m + 6 = \\left(2m - \\frac{3}{2}\\right)^2 + \\frac{15}{4} \\ge \\frac{15}{4}.$$\nDấu '=' xảy ra khi $2m - \\frac{3}{2} = 0 \\Leftrightarrow m = \\frac{3}{4}$ (thỏa mãn).",
        },
      ],
      conclusion: "Vậy $\\min A = \\frac{15}{4}$ đạt được khi $m = \\frac{3}{4}$.",
    },
    practice_exercises: [
      {
        id: "b3-d15-ex1",
        prompt:
          "Cho phương trình $x^2 - 2(m - 1)x + m^2 - 3m = 0$. Tìm $m$ để $B = x_1^2 + x_2^2$ đạt giá trị nhỏ nhất.",
        hint: "ĐK: $\\Delta' = m + 1 \\ge 0 \\Leftrightarrow m \\ge -1$. Biến đổi $B = 2m^2 - 2m + 4 = 2(m - \\frac{1}{2})^2 + \\frac{7}{2}$.",
        answer: "$\\min B = \\frac{7}{2}$ khi $m = \\frac{1}{2}$ (TM $m \\ge -1$).",
      },
    ],
    quiz_prompt:
      "Tìm $m$ để biểu thức $A = x_1^2 + x_2^2 - x_1 x_2$ của PT $x^2 - 2mx + 2m - 2 = 0$ đạt GTNN.",
    quiz_formula_hint: "$A = S^2 - 3P \\to a(m - m_0)^2 + k$ và kiểm tra $m_0$ thuộc miền $\\Delta \\ge 0$",
    is_vip: true,
    sort_order: 15,
  },
  {
    topic_slug: "bai-3",
    slug: "bai-3-dang-16",
    code: "Dạng III.16 (Mở rộng GDPT 2018)",
    group_name: "Nhóm B: 7 Dạng PT bậc hai & Định lý Viète (0,50 điểm)",
    title: "Cập nhật GDPT 2018: Tương giao Parabol y = ax² – Đường thẳng & Bài toán cổng vòm",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025", "2026"],
    keywords: ["Parabol", "y = ax²", "tương giao", "đường thẳng", "cổng vòm", "GDPT 2018", "III.16"],
    recognition_signs:
      "Cho Parabol $(P): y = ax^2$ ($a \\ne 0$) và đường thẳng $(d): y = bx + c$, tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt thỏa mãn hệ thức tọa độ $(x_1, y_1), (x_2, y_2)$; HOẶC bài toán thực tế đo chiều cao cổng vòm / quỹ đạo Parabol.",
    method_steps: [
      "Lập phương trình hoành độ giao điểm của $(P)$ và $(d)$: $ax^2 - bx - c = 0$.",
      "Điều kiện $(d)$ cắt $(P)$ tại 2 điểm phân biệt $\\Leftrightarrow \\Delta > 0$. Áp dụng Viète cho hoành độ $x_1, x_2$ (nếu hệ thức chứa tung độ $y_1, y_2$ thì thay $y_1 = ax_1^2$ hoặc $y_1 = bx_1 + c$!).",
      "Với bài toán cổng vòm thực tế: gắn hệ trục tọa độ $Oxy$ sao cho đỉnh vòm là gốc $O(0; 0)$ (hoặc trục đối xứng là $Oy$), thay tọa độ chân vòm tìm hệ số $a$ của $y = ax^2$ rồi tính chiều cao tại vị trí cần hỏi.",
    ],
    traps: [
      "Thay nhầm tung độ $y_1 = ax_1^2$ làm bậc tăng cao thay vì thay $y_1 = bx_1 + c$ từ đường thẳng (d) cho nhẹ!",
      "Trong bài toán cổng vòm Parabol, quên lấy nửa chiều rộng chân vòm khi tính hoành độ $x = \\frac{L}{2}$.",
    ],
    example: {
      prompt:
        "Cho Parabol $(P): y = x^2$ và đường thẳng $(d): y = 2mx - m + 2$. Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt có hoành độ $x_1, x_2$ thỏa mãn $y_1 + y_2 = 10$.",
      steps: [
        {
          label: "Bước 1: Lập PT hoành độ giao điểm & Kiểm tra Δ' > 0",
          points: "+0,25đ",
          content:
            "PT hoành độ giao điểm: $x^2 - 2mx + m - 2 = 0$. Có $\\Delta' = m^2 - m + 2 = \\left(m - \\frac{1}{2}\\right)^2 + \\frac{7}{4} > 0$ với mọi $m$, nên $(d)$ luôn cắt $(P)$ tại 2 điểm phân biệt.",
        },
        {
          label: "Bước 2: Đưa y₁ + y₂ về x₁, x₂ theo (d) & Dùng Viète",
          points: "+0,25đ",
          content:
            "Thay $y_1 = 2mx_1 - m + 2$ và $y_2 = 2mx_2 - m + 2$: $y_1 + y_2 = 2m(x_1 + x_2) - 2m + 4 = 10$. Theo Viète $x_1 + x_2 = 2m \\Rightarrow 4m^2 - 2m - 6 = 0 \\Leftrightarrow m = \\frac{3}{2}$ hoặc $m = -1$.",
        },
      ],
      conclusion: "Vậy $m \\in \\left\\{-1; \\frac{3}{2}\\right\\}$.",
    },
    practice_exercises: [
      {
        id: "b3-d16-ex1",
        prompt:
          "Một cổng chào hình Parabol $y = -\\frac{1}{2}x^2$ có chiều rộng chân cổng là $8\\text{ m}$. Tính chiều cao của cổng chào.",
        hint: "Chân cổng rộng $8\\text{ m} \\Rightarrow x = \\pm 4$. Thay $x = 4$ vào $y = -\\frac{1}{2}x^2$ lấy giá trị tuyệt đối.",
        answer: "Chiều cao cổng chào là $|y| = \\frac{1}{2} \\cdot 4^2 = 8\\text{ m}$.",
      },
    ],
    quiz_prompt:
      "Cho $(P): y = x^2$ và $(d): y = 2mx - m + 2$. Để tính $y_1 + y_2$ nhanh nhất theo Viète, nên thay $y_1, y_2$ theo $(P)$ hay $(d)$?",
    quiz_formula_hint: "Thay theo $(d)$ bậc nhất: $y_1 + y_2 = 2m(x_1+x_2) - 2m + 4$ nhanh hơn nhiều so với $x_1^2 + x_2^2$!",
    is_vip: true,
    sort_order: 16,
  },
];
