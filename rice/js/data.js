    const STAGES = [
      {
        id: 1, name: "Gieo Sạ / Mạ", short: "Gieo Sạ", days: "0–5 ngày", color: "#2D9A52", bg: "linear-gradient(160deg,#1B4332,#2D9A52,#52B788)", icon: "🌱",
        goal: "Nảy mầm khỏe\nRa rễ nhanh", phase: "BÓN LÓT",
        bio: ["Hạt đang nảy mầm", "Rễ mầm bắt đầu phát triển", "Cần lân + hữu cơ cho đất", "Kiểm soát pH đất"],
        products: [{ n: "DAP", a: "80–120 kg/ha", u: "Cung cấp lân, kích rễ", badge: "Khuyên dùng" }, { n: "Hữu cơ vi sinh", a: "200–300 kg/ha", u: "Cải thiện đất, bổ sung vi sinh", badge: "Tiết kiệm" }, { n: "Vôi (nếu cần)", a: "300–500 kg/ha", u: "Khử phèn, cân bằng pH", badge: "" }],
        diseases: [{ name: "Ốc bươu vàng", tip: "Rải thuốc bả ốc khi còn nhỏ, kiểm tra bờ ruộng", icon: "🐌" }, { name: "Lúa von", tip: "Dùng hạt giống xử lý, không ngâm ủ quá lâu", icon: "🌿" }],
        tasks: ["Làm đất kỹ, cày bừa nhuyễn", "Rải vôi nếu đất phèn", "Bón lót DAP + hữu cơ", "Gieo sạ đúng mật độ", "Theo dõi ốc bươu vàng"],
        method: "Rải đều trước sạ",
        notes: ["Phơi đất 5–7 ngày trước gieo", "Xử lý rơm rạ, dùng nấm huỷ rơm"]
      },
      {
        id: 2, name: "Mạ – Hồi Xanh", short: "Hồi Xanh", days: "7–18 ngày", color: "#27AE60", bg: "linear-gradient(160deg,#1B5E20,#2E7D32,#43A047)", icon: "🌿",
        goal: "Hồi xanh nhanh\nRễ khỏe – Lá khỏe", phase: "THÚC 1",
        bio: ["Cây lúa đang bén rễ", "Lá bắt đầu xanh trở lại", "Cần đạm để phát triển lá", "Rễ phụ đang hình thành"],
        products: [{ n: "Urea", a: "30–40 kg/ha", u: "Cung cấp đạm, kích thích lá xanh", badge: "Khuyên dùng" }, { n: "Kali (KCl)", a: "10–15 kg/ha", u: "Tăng sức đề kháng", badge: "" }, { n: "NPK (20-10-10)", a: "20–30 kg/ha", u: "Cân bằng dinh dưỡng toàn diện", badge: "Tiết kiệm" }],
        diseases: [{ name: "Ốc bươu vàng", tip: "Tiếp tục theo dõi, giữ mực nước 1–3 cm", icon: "🐌" }, { name: "Bệnh đốm lá", tip: "Phun phòng nếu thời tiết ẩm nhiều ngày liên tiếp", icon: "🍃" }],
        tasks: ["Giữ mực nước 1–3 cm", "Bón thúc Urea + Kali", "Theo dõi ốc bươu vàng", "Không bón đạm quá liều"],
        method: "Rải đều khi ruộng ráo nước",
        notes: ["Không để ruộng khô trong giai đoạn này", "Theo dõi màu lá: xanh non là tốt"]
      },
      {
        id: 3, name: "Đẻ Nhánh", short: "Đẻ Nhánh", days: "18–30 ngày", color: "#388E3C", bg: "linear-gradient(160deg,#1B5E20,#388E3C,#66BB6A)", icon: "🌾",
        goal: "Tăng số nhánh\nTạo đẻ nhánh hữu hiệu", phase: "THÚC 2",
        bio: ["Đang hình thành nhiều nhánh", "Bộ rễ mở rộng nhanh", "Cần nhiều đạm + silic", "Thân lúa bắt đầu cứng lên"],
        products: [{ n: "Urea", a: "50–70 kg/ha", u: "Đẩy mạnh đẻ nhánh tối đa", badge: "Khuyên dùng" }, { n: "Kali (KCl)", a: "20–30 kg/ha", u: "Cứng thân, chống đổ ngã", badge: "" }, { n: "NPK (20-10-10)", a: "30–40 kg/ha", u: "Dinh dưỡng toàn diện", badge: "" }, { n: "Silic", a: "15–20 kg/ha", u: "Cứng thân, chống đổ ngã, bền lá", badge: "Năng suất cao" }],
        diseases: [{ name: "Rầy nâu", tip: "Kiểm tra dưới gốc lúa, phun khi mật độ cao", icon: "🦟" }, { name: "Đạo ôn lá", tip: "Phun phòng khi thời tiết ẩm mát, nhiều sương", icon: "🍃" }],
        tasks: ["Quản lý nước khô–ướt xen kẽ", "Bón Urea + Silic đúng liều", "Kiểm tra rầy nâu hàng tuần", "Phun phòng đạo ôn lá"],
        method: "Rải đều khi ruộng ráo nước",
        notes: ["Không để ruộng ngập liên tục", "Bón Silic giúp giảm rầy nâu tự nhiên"]
      },
      {
        id: 4, name: "Đẻ Nhánh Rộ – Làm Đòng", short: "Làm Đòng", days: "30–40 ngày", color: "#43A047", bg: "linear-gradient(160deg,#2E7D32,#43A047,#81C784)", icon: "🌿",
        goal: "Tăng số nhánh tối đa\nHình thành đòng", phase: "THÚC 3",
        bio: ["Số nhánh đạt tối đa", "Đòng bắt đầu hình thành trong thân", "Cần K cao + lân để nuôi đòng", "Cổ bông đang phân hoá"],
        products: [{ n: "Urea", a: "20–30 kg/ha", u: "Nuôi đòng vừa đủ, không thừa", badge: "" }, { n: "NPK (16-8-20)", a: "40–50 kg/ha", u: "Cân bằng N-P-K tối ưu cho đòng", badge: "Khuyên dùng" }, { n: "Kali (KCl)", a: "20–30 kg/ha", u: "Chắc đòng, chống lép", badge: "Năng suất cao" }, { n: "Silic", a: "15–20 kg/ha", u: "Cứng cổ bông, chống gãy đổ", badge: "" }],
        diseases: [{ name: "Đạo ôn cổ bông", tip: "Phun phòng TRƯỚC trổ 7–10 ngày — rất quan trọng!", icon: "⚠️" }, { name: "Lem lép hạt", tip: "Phun thuốc khi lúa đang phân hoá đòng", icon: "🌾" }],
        tasks: ["Theo dõi đòng hình thành", "Bón NPK 16-8-20 đúng lúc", "Phun phòng đạo ôn cổ bông", "Giữ ruộng khô thoáng"],
        method: "Rải đều khi ruộng ráo nước",
        notes: ["Không bón thừa đạm — sẽ làm lúa lốp", "Theo dõi sâu cuốn lá nhỏ"]
      },
      {
        id: 5, name: "Làm Đòng – Trổ Bông", short: "Trổ Bông", days: "40–55 ngày", color: "#558B2F", bg: "linear-gradient(160deg,#33691E,#558B2F,#8BC34A)", icon: "🌾",
        goal: "Đòng to, dài\nTăng số hạt/bông", phase: "THÚC 4",
        bio: ["Đòng đang phát triển hoàn chỉnh", "Cổ bông bắt đầu nhô ra", "Cần K + Bo để thụ phấn tốt", "Hạt bắt đầu hình thành"],
        products: [{ n: "NPK (15-5-20)", a: "40–50 kg/ha", u: "Nuôi hạt, tăng trọng lượng hạt", badge: "Khuyên dùng" }, { n: "Kali (KCl)", a: "20–30 kg/ha", u: "Chắc hạt, giảm lép", badge: "Năng suất cao" }, { n: "Canxi – Bo (phun lá)", a: "1–2 kg/ha", u: "Thụ phấn tốt, phòng lem lép", badge: "Tiết kiệm" }],
        diseases: [{ name: "Lem lép hạt", tip: "Phun phòng khi bông lúa vừa trổ thoát hoàn toàn", icon: "🌾" }, { name: "Rầy nâu", tip: "Kiểm tra mật độ, phun khi cần thiết", icon: "🦟" }, { name: "Đạo ôn cổ bông", tip: "Phun nhắc lại nếu thời tiết ẩm", icon: "⚠️" }],
        tasks: ["Giữ nước 3–5 cm", "Bón NPK 15-5-20 + Kali", "Phun Canxi – Bo lên lá", "Kiểm tra rầy nâu", "Phun phòng lem lép hạt"],
        method: "Rải đều khi ruộng ráo nước",
        notes: ["Không để ruộng khô khi lúa trổ", "Phun vào buổi sáng sớm hiệu quả hơn"]
      },
      {
        id: 6, name: "Trổ Bông – Ngậm Sữa", short: "Ngậm Sữa", days: "55–75 ngày", color: "#9E9D24", bg: "linear-gradient(160deg,#827717,#9E9D24,#D4E157)", icon: "🌾",
        goal: "Trổ đều\nThụ phấn tốt\nHạt chắc", phase: "THÚC 5",
        bio: ["Bông lúa đang trổ thoát", "Quá trình thụ phấn diễn ra", "Hạt bắt đầu ngậm sữa", "Cần dưỡng chất để hạt chắc"],
        products: [{ n: "Kali (KCl)", a: "20–30 kg/ha", u: "Tăng trọng lượng hạt, chắc hạt", badge: "Khuyên dùng" }, { n: "NPK (13-5-20)", a: "20–30 kg/ha", u: "Duy trì dinh dưỡng giai đoạn hạt", badge: "" }, { n: "Bo, Kẽm (phun lá)", a: "0,5–1 kg/ha", u: "Phòng lem lép hạt hiệu quả", badge: "Năng suất cao" }],
        diseases: [{ name: "Lem lép hạt", tip: "Phun thuốc đặc trị khi phát hiện sớm", icon: "🌾" }, { name: "Rầy cuối vụ", tip: "Theo dõi mật độ, phun khi vượt ngưỡng", icon: "🦟" }, { name: "Bệnh bạc lá", tip: "Kiểm tra sau mưa lớn, gió mạnh", icon: "🍃" }],
        tasks: ["Giữ nước ổn định", "Bón Kali + NPK 13-5-20", "Phun Bo, Kẽm lên lá", "Phòng lem lép hạt cuối vụ", "Theo dõi rầy cuối vụ"],
        method: "Rải kết hợp phun lá",
        notes: ["Giai đoạn quyết định năng suất hạt", "Không bón thừa đạm — làm lúa xanh lại"]
      },
      {
        id: 7, name: "Vào Gạo – Chín Sữa", short: "Vào Gạo", days: "75–90 ngày", color: "#F57F17", bg: "linear-gradient(160deg,#E65100,#F57F17,#FFA000)", icon: "🌾",
        goal: "Hạt no, sáng\nTăng trọng lượng", phase: "THÚC 6 (NẾU CẦN)",
        bio: ["Hạt đang vào chắc", "Vỏ trấu chuyển vàng dần", "Cần Kali nếu thiếu", "Lá bắt đầu vàng tự nhiên"],
        products: [{ n: "Kali (KCl)", a: "10–15 kg/ha", u: "Chỉ bón khi ruộng thiếu kali, lá đồng không xanh", badge: "Khi cần thiết" }],
        diseases: [{ name: "Sâu bệnh cuối vụ", tip: "Theo dõi, phun nếu mật độ sâu cao", icon: "🐛" }, { name: "Bệnh đốm nâu", tip: "Kiểm tra lá già, phun thuốc nếu nặng", icon: "🍃" }],
        tasks: ["Theo dõi màu lá", "Bón Kali nếu lá vàng sớm", "Theo dõi sâu bệnh", "Chuẩn bị thu hoạch"],
        method: "Rải đều (khi cần)",
        notes: ["Không bón thêm nếu cây xanh bình thường", "Chuẩn bị máy thu hoạch trước"]
      },
      {
        id: 8, name: "Chín – Thu Hoạch", short: "Thu Hoạch", days: "90–100 ngày", color: "#D4A017", bg: "linear-gradient(160deg,#BF360C,#D84315,#FF7043)", icon: "🌾",
        goal: "Chín đều\nDễ thu hoạch\nGiảm thất thoát", phase: "— KHÔNG BÓN —",
        bio: ["Hạt lúa chín hoàn toàn", "Lá vàng, thân khô", "85–90% hạt màu vàng nâu", "Sẵn sàng thu hoạch"],
        products: [],
        diseases: [{ name: "Rầy cuối vụ", tip: "Phun khi cần, nhưng tránh gần ngày thu hoạch", icon: "🦟" }],
        tasks: ["Rút nước trước 7–10 ngày", "Kiểm tra độ chín hạt", "Thu hoạch khi 85–90% hạt chín", "Phơi/sấy đúng độ ẩm <14%", "Bảo quản đúng cách"],
        method: "Rút nước trước thu hoạch 7–10 ngày",
        notes: ["Thu sớm để tránh đổ ngã", "Sấy ngay nếu thời tiết ẩm"]
      }
    ];

    const SOILS = [
      {
        id: "phen", name: "Đất Phèn", icon: "🏜️", desc: "pH thấp, nhiều sắt nhôm", color: "#795548",
        reco: { n: 80, p: 120, k: 90 }, notes: ["Tăng Canxi + Bo", "Bổ sung Humic 5–10 kg/ha", "Vôi 300–500 kg/ha", "Giảm Urea 20%", "Theo dõi rầy bâu"],
        yield: "5.5–6.5 tấn/ha", special: "Cần khử phèn trước khi gieo"
      },
      {
        id: "man", name: "Đất Mặn", icon: "🌊", desc: "Độ mặn cao, thiếu hữu cơ", color: "#0288D1",
        reco: { n: 70, p: 80, k: 130 }, notes: ["Tăng Kali KCl", "Giảm Urea 25%", "Tăng hữu cơ vi sinh", "Rửa mặn trước vụ", "Phun phân lá bổ sung"],
        yield: "4.5–5.5 tấn/ha", special: "Tưới rửa mặn 2–3 lần trước gieo"
      },
      {
        id: "phusa", name: "Đất Phù Sa", icon: "🌱", desc: "Màu mỡ, pH trung tính", color: "#388E3C",
        reco: { n: 100, p: 80, k: 100 }, notes: ["Bón cân đối NPK", "Giảm 10% so với khuyến cáo", "Theo dõi định kỳ", "Bổ sung Kẽm nếu thiếu"],
        yield: "6.5–7.5 tấn/ha", special: "Đất tốt nhất cho lúa"
      },
      {
        id: "xam", name: "Đất Xám", icon: "🪨", desc: "Nghèo dinh dưỡng, thoát nước nhanh", color: "#607D8B",
        reco: { n: 110, p: 100, k: 80 }, notes: ["Tăng đạm lên 15%", "Bổ sung hữu cơ nhiều", "Tăng tần suất bón", "Giữ ẩm tốt hơn"],
        yield: "5.0–6.0 tấn/ha", special: "Cần tăng hữu cơ trước khi bón"
      },
      {
        id: "huuco", name: "Thiếu Hữu Cơ", icon: "🌿", desc: "Nghèo mùn, vi sinh kém", color: "#8D6E63",
        reco: { n: 90, p: 90, k: 90 }, notes: ["Ưu tiên hữu cơ vi sinh", "Bổ sung phân chuồng ủ hoai", "Giảm phân hoá học 20%", "Cải tạo đất trước vụ"],
        yield: "5.0–6.5 tấn/ha", special: "Bón 300–500 kg hữu cơ vi sinh/ha"
      }
    ];

    const COMBOS = [
      { id: 1, name: "Gieo Sạ Khoẻ", stage: 1, stageLabel: "Giai đoạn 1", items: ["DAP", "Hữu cơ vi sinh", "Vôi"], effect: "Rễ khoẻ, nảy mầm nhanh", price: "850.000", ha: "1 ha", badge: "Bán chạy" },
      { id: 2, name: "Hồi Xanh Nhanh", stage: 2, stageLabel: "Giai đoạn 2", items: ["Urea", "Kali KCl", "Kích rễ"], effect: "Hồi xanh trong 3–5 ngày", price: "620.000", ha: "1 ha", badge: "" },
      { id: 3, name: "Đẻ Nhánh Mạnh", stage: 3, stageLabel: "Giai đoạn 3", items: ["Urea", "Kali", "Silic", "NPK 20-10-10"], effect: "Tăng 20–30% số nhánh hữu hiệu", price: "980.000", ha: "1 ha", badge: "Đại lý khuyên dùng" },
      { id: 4, name: "Nuôi Đòng Tốt", stage: 4, stageLabel: "Giai đoạn 4", items: ["NPK 16-8-20", "Kali", "Silic"], effect: "Đòng to dài, cổ bông cứng", price: "890.000", ha: "1 ha", badge: "Năng suất cao" },
      { id: 5, name: "Chắc Hạt Vàng", stage: 5, stageLabel: "Giai đoạn 5", items: ["NPK 15-5-20", "Kali KCl", "Canxi–Bo"], effect: "Hạt chắc, giảm lép 30%", price: "960.000", ha: "1 ha", badge: "Bán chạy" },
      { id: 6, name: "Ngậm Sữa Đầy", stage: 6, stageLabel: "Giai đoạn 6", items: ["Kali KCl", "NPK 13-5-20", "Bo–Kẽm"], effect: "Hạt nặng, sáng, ít lép", price: "720.000", ha: "1 ha", badge: "" },
      { id: 7, name: "Vào Gạo Sáng", stage: 7, stageLabel: "Giai đoạn 7", items: ["Kali KCl", "Vi lượng"], effect: "Gạo sáng, chất lượng cao", price: "380.000", ha: "1 ha", badge: "Tiết kiệm" },
      { id: 8, name: "Combo Trọn Vụ", stage: 0, stageLabel: "Cả vụ", items: ["BÓN LÓT", "THÚC 1–5", "Thuốc BVTV"], effect: "Tiết kiệm 20%, năng suất +15%", price: "4.500.000", ha: "1 ha trọn vụ", badge: "Tiết kiệm nhất" },
    ];
