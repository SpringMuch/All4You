/**
 * ============================================================================
 * THẾ GIỚI NHỎ CỦA CHÚNG TA — DỮ LIỆU & NỘI DUNG (js/data.js)
 * ============================================================================
 * Toàn bộ nội dung bằng tiếng Việt, chủ đề Cung Nhân Mã (♐) ngày 05/12.
 * Bạn có thể dễ dàng thay ảnh thật hoặc chỉnh sửa câu chữ tại đây.
 * ============================================================================
 */

// Hàm tạo ảnh minh họa Pastel SVG mặc định (điểm xuyết chòm sao Nhân Mã ♐ 05/12)
function createPastelPhotoSVG(bg1, bg2, icon, title, subtitle) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 480" width="600" height="480">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="18"/>
      </filter>
    </defs>
    <rect width="600" height="480" fill="url(#g)"/>
    <circle cx="110" cy="95" r="75" fill="#ffffff" opacity="0.35" filter="url(#soft)"/>
    <circle cx="490" cy="380" r="95" fill="#ffffff" opacity="0.3" filter="url(#soft)"/>
    <!-- Chòm sao Nhân Mã mờ nhẹ trên nền trời -->
    <g stroke="#ffffff" stroke-width="1.5" opacity="0.55" fill="#FFF7E9">
      <line x1="455" y1="68" x2="490" y2="85"/>
      <line x1="490" y1="85" x2="525" y2="62"/>
      <line x1="490" y1="85" x2="478" y2="122"/>
      <line x1="478" y1="122" x2="518" y2="135"/>
      <circle cx="455" cy="68" r="3"/>
      <circle cx="490" cy="85" r="4"/>
      <circle cx="525" cy="62" r="3.5"/>
      <circle cx="478" cy="122" r="3"/>
      <circle cx="518" cy="135" r="3"/>
    </g>
    <text x="64" y="54" font-family="Playfair Display, Georgia, serif" font-size="15" font-weight="bold" fill="#2D3142" opacity="0.55">♐ 05 • 12</text>
    <path d="M60,360 Q180,310 300,350 T540,340 L600,480 L0,480 Z" fill="#ffffff" opacity="0.45"/>
    <circle cx="480" cy="100" r="4" fill="#FFF7E9"/>
    <circle cx="150" cy="180" r="3" fill="#FFF7E9"/>
    <circle cx="420" cy="220" r="3.5" fill="#FFF7E9"/>
    <g transform="translate(300, 200)">
      <circle cx="0" cy="0" r="68" fill="#FFF7E9" opacity="0.88"/>
      <text x="0" y="22" font-size="64" text-anchor="middle">${icon}</text>
    </g>
    <text x="300" y="330" font-family="Playfair Display, Georgia, serif" font-size="25" font-weight="bold" fill="#2D3142" text-anchor="middle">${title}</text>
    <text x="300" y="365" font-family="Be Vietnam Pro, sans-serif" font-size="16" fill="#4F5D75" text-anchor="middle">${subtitle}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

window.WORLD_DATA = {
  // --------------------------------------------------------------------------
  // 1. THÔNG TIN CHUNG (CUNG NHÂN MÃ ♐ - 05/12)
  // --------------------------------------------------------------------------
  meta: {
    siteTitle: "Thế Giới Nhỏ Của Riêng Cậu",
    subtitle: "05.12 • Ngày đặc biệt dành cho cậu",
    tagline: "Thế giới nhỏ dành riêng cho cô nàng mít ướt 05/12.",
    birthdayDate: "05/12",
    zodiacName: "Cung Nhân Mã",
    recipientName: "Cậu",
    customBgMusicUrl: ""
  },

  // Danh sách 5 chương cho thanh tiến trình
  chapters: [
    { id: 1, code: "01", name: "Khởi Đầu", emotion: "05/12 • Tò mò", sub: "MỘT NGÀY MỚI" },
    { id: 2, code: "02", name: "Kỷ Niệm Nhỏ", emotion: "Hoài niệm", sub: "BẠN CÒN NHỚ CHỨ?" },
    { id: 3, code: "03", name: "Góc Trò Chơi", emotion: "Vui vẻ", sub: "TRÒ CHƠI & KỶ NIỆM" },
    { id: 4, code: "04", name: "Vườn Hoa Tri Ân", emotion: "Trân trọng", sub: "NGÀN ĐIỀU NHỎ BÉ" },
    { id: 5, code: "05", name: "Chương Mới", emotion: "Lắng đọng", sub: "CÂU CHUYỆN TIẾP THEO" }
  ],

  // --------------------------------------------------------------------------
  // 2. CHƯƠNG 01 — KHỞI ĐẦU (MỞ PHONG BÌ BẰNG Ổ KHÓA 0512)
  // --------------------------------------------------------------------------
  chapter1: {
    badge: "05 . 12 • Ngày của riêng cậu",
    title: "Thế Giới Nhỏ Của Riêng Cậu",
    handwriting: "Viết riêng cho ngày 05/12 của cậu",
    greetingLines: [
      "Hôm nay là sinh nhật cậu rồi, tớ có làm một góc nhỏ này cho cậu.",
      "Chẳng có gì lớn lao đâu, chỉ là vài kỷ niệm tụi mình từng có với nhau, gói gọn lại ở đây."
    ],
    sealText: "05•12",
    envelopeHint: ""
  },

  // --------------------------------------------------------------------------
  // 3. CHƯƠNG 02 — Cậu CÒN NHỚ CHỨ? (ALBUM KỶ NIỆM)
  // --------------------------------------------------------------------------
  chapter2: {
    badge: "CHƯƠNG 02 • NHỮNG KỶ NIỆM NHỎ",
    title: "Cậu Còn Nhớ Chứ?",
    handwriting: "Những điều nhỏ bé đáng nhớ...",
    intro: "Có những chuyện tưởng như rất bình thường lúc đó, nhưng khi nhìn lại mới thấy hóa ra chúng ta đã đi qua nhiều khoảnh khắc hay ho đến vậy.",
    memories: [
      {
        id: "mem-1",
        milestone: "Chương Đầu Tiên",
        date: "Ngày đầu tiên",
        title: "Khởi đầu của những câu chuyện",
        caption: "Những ngày học online ngày dịch chả biết là có học hay không nhưng chỉ biết cười mỗi ngày đến cả khi bị giáo viên nhắc.",
        sticker: "✨",
        tapeColor: "#FFE5A3",
        rotation: -2.5,
        image: "assets/photos/LuoiHoc.jpg"
      },
      {
        id: "mem-2",
        milestone: "Góc Sưu Tầm",
        date: "Một ngày chill chill",
        title: "Hoa tiêu phiên bản mini",
        caption: "Chả biết vì sao cậu lại lấy nhân vật này ra chụp nữa nhưng tớ đoán tớ biết lý do vì sao rồi.",
        sticker: "🍊",
        tapeColor: "#FFBFC4",
        rotation: 2.2,
        image: "assets/photos/Nami.jpg"
      },
      {
        id: "mem-3",
        milestone: "Khoảnh Khắc Khó Đỡ",
        date: "Giấc Ngủ Bất Tận",
        title: "Giờ học ngủ vẫn là nhất",
        caption: "Tưởng đâu cậu vừa bị ai vuốt má không bằng luôn ấy chứ.",
        sticker: "😆",
        tapeColor: "#C9B9F3",
        rotation: -1.8,
        image: "assets/photos/Ngu.jpg"
      },
      {
        id: "mem-4",
        milestone: "Hành Động Ngờ Nghệch",
        date: "Những Biểu Cảm Khó Đỡ",
        title: "Thánh Nhân Đãi Khẻ Khù Khờ",
        caption: "Chả còn nhớ vì sao lại thế này nữa nhưng đôi khi nó lại có cái hay riêng.",
        sticker: "🏹",
        tapeColor: "#A9DDF5",
        rotation: 2.6,
        image: "assets/photos/DanDon.jpg"
      },
      {
        id: "mem-5",
        milestone: "Tâm Trạng Thất Thường",
        date: "Một hôm hơi 'mệt mỏi'",
        title: "Giao diện hờn cả thế giới",
        caption: "Những ngày người mù sờ voi không biết là đang vui hay đang buồn hay đang giận hay đang cười.",
        sticker: "🌷",
        tapeColor: "#FFE5A3",
        rotation: -2.1,
        image: "assets/photos/PhungPhinh.jpg"
      },
      {
        id: "mem-6",
        milestone: "Chế Độ Lười Biếng",
        date: "Con Người Cau Có",
        title: "Lúc nào trông cũng cáu kỉnh",
        caption: "Dáng nằm thì lười biếng tay vuốt điện thoại nhưng mặt thì trông hờn cả thế giới.",
        sticker: "♐",
        tapeColor: "#FFBFC4",
        rotation: 1.9,
        image: "assets/photos/Luoi.jpg"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 4. CHƯƠNG 03 — TRÒ CHƠI NHỎ, KỶ NIỆM LỚN (4 TRÒ CHƠI)
  // --------------------------------------------------------------------------
  chapter3: {
    badge: "CHƯƠNG 03 • GÓC TRÒ CHƠI",
    title: "Trò Chơi Nhỏ, Kỷ Niệm Lớn",
    handwriting: "4 trò chơi nhỏ, 4 ngôi sao kỷ niệm...",
    intro: "Không có đồng hồ đếm ngược hay điểm số đâu. Mỗi trò chơi hoàn thành sẽ thắp sáng một ngôi sao cho bầu trời ở chương cuối!",
    gamesList: [
      {
        id: "game1",
        number: "TRÒ CHƠI 01",
        title: "Ghép Mảnh Ký Ức",
        subtitle: "XẾP HÌNH 9 MẢNH",
        icon: "🧩",
        color: "#A9DDF5",
        desc: "Ghép lại các mảnh bức tranh kỷ niệm bị xáo trộn bằng cách chạm để đổi chỗ hoặc kéo thả.",
        completionQuote: "Có những khoảnh khắc lúc xảy ra chẳng nghĩ gì nhiều, nhưng sau này lại muốn giữ mãi."
      },
      {
        id: "game2",
        number: "TRÒ CHƠI 02",
        title: "Bạn Còn Nhớ Không?",
        subtitle: "LẬT THẺ TÌM 6 CẶP ĐÔI",
        icon: "🃏",
        color: "#FFE5A3",
        desc: "Lật mở các tấm thẻ để tìm 6 cặp đồ vật quen thuộc gắn liền với những kỷ niệm của tụi mình.",
        completionQuote: "Không biết còn nhớ chuyện này không, chứ tôi vẫn nhớ khá rõ đấy!"
      },
      {
        id: "game4",
        number: "TRÒ CHƠI 03",
        title: "Dòng Thời Gian Của Ta",
        subtitle: "SẮP XẾP CỘT MỐC CHUYẾN TÀU",
        icon: "🚂",
        color: "#C9B9F3",
        desc: "Sắp xếp 4 cột mốc vào đúng thứ tự thời gian để đoàn tàu kỷ niệm bắt đầu lăn bánh.",
        completionQuote: "Thời gian cứ thế trôi qua, còn chúng ta thì có thêm thật nhiều chuyện để kể."
      },
      {
        id: "game5",
        number: "TRÒ CHƠI 04",
        title: "Lá Thư Ngày Mai",
        subtitle: "GHÉP LỜI CHÚC GỬI TƯƠNG LAI",
        icon: "✈️",
        color: "#FFBFC4",
        desc: "Chọn những mảnh từ ngữ để hoàn thiện bức thư gửi đến những ngày sắp tới.",
        completionQuote: "Không biết tương lai sẽ có thêm bao nhiêu câu chuyện, nhưng mong rằng chúng ta vẫn sẽ có mặt trong những câu chuyện thú vị nhất của nhau."
      }
    ],

    game1Data: {
      gridSize: 3,
      puzzleImage: "assets/photos/Mall.jpg",
      hintText: "Mẹo: Chạm vào 2 mảnh bất kỳ để đổi chỗ cho nhau (hoặc kéo thả mảnh ghép)!"
    },

    game2Data: {
      pairs: [
        {
          id: "doraemon",
          label: "Tượng",
          svg: `<svg viewBox="0 0 64 64" width="46" height="46" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="52" width="24" height="6" rx="3" fill="#B0BEC5"/>
            <circle cx="32" cy="30" r="19" fill="#4FC3F7" stroke="#2B2D42" stroke-width="2"/>
            <ellipse cx="32" cy="33" rx="15" ry="13.5" fill="#FFFFFF"/>
            <ellipse cx="27" cy="21" rx="4" ry="5" fill="#FFFFFF" stroke="#2B2D42" stroke-width="1.5"/>
            <ellipse cx="37" cy="21" rx="4" ry="5" fill="#FFFFFF" stroke="#2B2D42" stroke-width="1.5"/>
            <circle cx="28" cy="22" r="1.4" fill="#2B2D42"/>
            <circle cx="36" cy="22" r="1.4" fill="#2B2D42"/>
            <circle cx="32" cy="26" r="3.2" fill="#E53935"/>
            <line x1="32" y1="29.5" x2="32" y2="38" stroke="#2B2D42" stroke-width="1.5"/>
            <path d="M23,35 Q32,42 41,35" fill="none" stroke="#2B2D42" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="17" y1="29" x2="25" y2="31" stroke="#2B2D42" stroke-width="1.2"/>
            <line x1="17" y1="34" x2="25" y2="34" stroke="#2B2D42" stroke-width="1.2"/>
            <line x1="47" y1="29" x2="39" y2="31" stroke="#2B2D42" stroke-width="1.2"/>
            <line x1="47" y1="34" x2="39" y2="34" stroke="#2B2D42" stroke-width="1.2"/>
            <rect x="20" y="45" width="24" height="4" rx="2" fill="#E53935"/>
            <circle cx="32" cy="48" r="3.8" fill="#FFD54F" stroke="#2B2D42" stroke-width="1.2"/>
          </svg>`
        },
        {
          id: "scarf",
          label: "Khăn len",
          svg: `<svg viewBox="0 0 64 64" width="46" height="46" xmlns="http://www.w3.org/2000/svg">
            <path d="M16,20 C16,14 48,14 48,20 L48,28 C48,32 16,32 16,28 Z" fill="#64B5F6" stroke="#2B2D42" stroke-width="2"/>
            <path d="M22,27 L22,50 L33,50 L33,27 Z" fill="#81D4FA" stroke="#2B2D42" stroke-width="2"/>
            <path d="M34,26 L38,46 L47,44 L43,25 Z" fill="#4FC3F7" stroke="#2B2D42" stroke-width="2"/>
            <line x1="24" y1="50" x2="24" y2="55" stroke="#64B5F6" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="28" y1="50" x2="28" y2="55" stroke="#64B5F6" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="31" y1="50" x2="31" y2="55" stroke="#64B5F6" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M20,21 L44,21" stroke="#E1F5FE" stroke-width="2" stroke-dasharray="3 3"/>
          </svg>`
        },
        {
          id: "knit-heart",
          label: "Trái tim len",
          svg: `<svg viewBox="0 0 64 64" width="46" height="46" xmlns="http://www.w3.org/2000/svg">
            <path d="M32,53 C18,43 9,33 9,22 C9,14 15,9 22,9 C27,9 30,12 32,16 C34,12 37,9 42,9 C49,9 55,14 55,22 C55,33 46,43 32,53 Z" fill="#E53935" stroke="#2B2D42" stroke-width="2"/>
            <path d="M16,20 Q23,26 28,20 M36,20 Q41,26 48,20 M19,30 Q32,39 45,30 M24,40 Q32,45 40,40" fill="none" stroke="#FFCDD2" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 2"/>
            <circle cx="20" cy="16" r="2.2" fill="#FFEBEE" opacity="0.8"/>
          </svg>`
        },
        {
          id: "shark",
          label: "Cá mập",
          svg: `<svg viewBox="0 0 64 64" width="46" height="46" xmlns="http://www.w3.org/2000/svg">
            <path d="M27,18 L34,8 L38,20 Z" fill="#607D8B" stroke="#2B2D42" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M10,36 C12,24 26,18 42,22 C50,24 55,29 56,34 C51,38 42,41 26,41 C18,41 12,39 10,36 Z" fill="#78909C" stroke="#2B2D42" stroke-width="2"/>
            <path d="M10,36 L4,28 L7,36 L4,44 Z" fill="#607D8B" stroke="#2B2D42" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M24,35 C34,35 45,35 53,33 C50,38 40,41 26,40 Z" fill="#ECEFF1"/>
            <path d="M30,36 L26,45 L35,38 Z" fill="#607D8B" stroke="#2B2D42" stroke-width="1.6"/>
            <circle cx="46" cy="28" r="2.1" fill="#2B2D42"/>
            <circle cx="46.6" cy="27.4" r="0.7" fill="#FFFFFF"/>
            <path d="M44,34 Q48,36 52,33" fill="none" stroke="#2B2D42" stroke-width="1.5" stroke-linecap="round"/>
          </svg>`
        },
        {
          id: "icebear-tee",
          label: "Áo",
          svg: `<svg viewBox="0 0 64 64" width="46" height="46" xmlns="http://www.w3.org/2000/svg">
            <path d="M20,13 L10,20 L15,28 L20,24 L20,52 L44,52 L44,24 L49,28 L54,20 L44,13 L38,16 C35,18 29,18 26,16 Z" fill="#000000ff" stroke="#2B2D42" stroke-width="2" stroke-linejoin="round"/>
            <!-- Gấu trắng Ice Bear dễ thương in trên áo -->
            <circle cx="27" cy="29" r="3" fill="#FFFFFF" stroke="#2B2D42" stroke-width="1.4"/>
            <circle cx="37" cy="29" r="3" fill="#FFFFFF" stroke="#2B2D42" stroke-width="1.4"/>
            <ellipse cx="32" cy="36" rx="9" ry="7.5" fill="#FFFFFF" stroke="#2B2D42" stroke-width="1.6"/>
            <circle cx="28.5" cy="35" r="1.2" fill="#2B2D42"/>
            <circle cx="35.5" cy="35" r="1.2" fill="#2B2D42"/>
            <ellipse cx="32" cy="38" rx="2" ry="1.3" fill="#2B2D42"/>
          </svg>`
        },
        {
          id: "blue-tee",
          label: "Áo phông",
          svg: `<svg viewBox="0 0 64 64" width="46" height="46" xmlns="http://www.w3.org/2000/svg">
            <path d="M20,13 L9,20 L14,29 L20,25 L20,52 L44,52 L44,25 L50,29 L55,20 L44,13 L38,16 C35,18 29,18 26,16 Z" fill="#64B5F6" stroke="#2B2D42" stroke-width="2" stroke-linejoin="round"/>
            <path d="M24,14 C28,18 36,18 40,14" fill="none" stroke="#1E88E5" stroke-width="2"/>
            <circle cx="32" cy="34" r="4" fill="#E3F2FD" opacity="0.65"/>
          </svg>`
        }
      ]
    },

    game4Data: {
      events: [
        {
          order: 1,
          station: "Ga 01 • Khởi Đầu",
          title: "Ngày đầu tiên chuyển xuống ngồi cuối",
          desc: "Lần đầu còn ngại ngùng chỉ biết làm trò để cậu cười.",
          icon: "🌱"
        },
        {
          order: 2,
          station: "Ga 02 • Thân Quen",
          title: "Hành trình kỳ quặc",
          desc: "Lần đầu tiên đi công viên giải trí không biết map nên cậu quyết định dùng Google Dịch để tìm đường.",
          icon: "🗺️"
        },
        {
          order: 3,
          station: "Ga 03 • Đáng Nhớ",
          title: "Một ngày khó khăn",
          desc: "Không phải lựa chọn nào cũng đúng nhưng hãy tiếp tục cố gắng vì lựa chọn đó.",
          icon: "🌧️"
        },
        {
          order: 4,
          station: "Ga 04 • Hiện Tại",
          title: "Hành trình tuổi mới hôm nay",
          desc: "Vẫn ở đây và chuẩn bị viết tiếp những câu chuyện mới.",
          icon: "🎂"
        }
      ]
    },

    game5Data: {
      greeting: "Gửi cậu của ngày mai,",
      prompts: [
        {
          id: "p1",
          prefix: "Tớ mong cậu luôn giữ được",
          options: [
            "sự nhiệt tình của mình",
            "một chút ngốc nghếch đáng yêu",
            "khả năng khiến mọi thứ trở nên thú vị"
          ]
        },
        {
          id: "p2",
          prefix: "Dù cuộc sống có khó khăn hay gặp trở ngại gì thì",
          options: [
            "cậu vẫn luôn vững vàng và mỉm cười thật tươi",
            "hãy nhớ rằng luôn có tớ ở đây lắng nghe cậu",
            "cậu cứ mạnh dạn bước tiếp theo cách của riêng mình"
          ]
        },
        {
          id: "p3",
          prefix: "Và dù bận rộn thế nào, tớ chúc cậu luôn tìm thấy",
          options: [
            "những niềm vui nho nhỏ mỗi ngày",
            "năng lượng tích cực theo cách riêng",
            "những khoảng bình yên thật dễ chịu"
          ]
        }
      ],
      signOff: "Tớ mong chúng ta sẽ còn gặp nhau ở thật nhiều chương tiếp theo nhé!"
    }
  },

  // --------------------------------------------------------------------------
  // 5. CHƯƠNG 04 — VƯỜN HOA TRI ÂN (NGÀN ĐIỀU NHỎ BÉ)
  // --------------------------------------------------------------------------
  chapter5: {
    badge: "CHƯƠNG 04 • VƯỜN HOA TRI ÂN",
    title: "Ngàn Điều Nhỏ Bé",
    handwriting: "Một khu vườn của những điều đáng quý...",
    intro: "Chạm vào từng nụ hoa trong khu vườn để lắng nghe những lời nhắn nhỏ. Khi tất cả cùng nở rộ, một điều đặc biệt sẽ xuất hiện.",
    flowers: [
      {
        id: "fl-1",
        category: "Tính cách",
        flowerType: "daisy",
        color: "#FFE5A3",
        label: "Sự thú vị",
        message: "Cảm ơn vì sự xuất hiện của cậu luôn mang đến một nguồn năng lượng đặc biệt, khiến mọi cuộc trò chuyện bình thường nhất cũng trở nên đáng nhớ."
      },
      {
        id: "fl-2",
        category: "Tính cách",
        flowerType: "tulip",
        color: "#FFBFC4",
        label: "Nét khó hiểu",
        message: "Đôi khi cậu hơi thất thường chút đang cười rồi khóc, đang khóc lại cười, cố nhịn mọi thứ để rồi khóc bất chợt nhưng vì thế mới là cậu."
      },
      {
        id: "fl-3",
        category: "Tính cách",
        flowerType: "cosmos",
        color: "#C9B9F3",
        label: "Trẻ Lớn",
        message: "Cậu là đứa trẻ luôn muốn được quan tâm và sợ một mình nhưng lại luôn cố gắng làm ngưới mạnh mẽ, giả vờ như mình ổn trước khó khăn."
      },
      {
        id: "fl-4",
        category: "Kỷ niệm",
        flowerType: "bluebell",
        color: "#A9DDF5",
        label: "Chuyện cũ",
        message: "Thời gian có thể trôi đi rất nhanh, nhưng những khoảnh thời gian làm vui vẻ vẫn luốn là kỷ niệm đẹp mỗi khi nhớ lại."
      },
      {
        id: "fl-5",
        category: "Kỷ niệm",
        flowerType: "daisy",
        color: "#FFBFC4",
        label: "Ngày bình thường",
        message: "Hóa ra điều khiến một ngày trở nên đặc biệt không nằm ở những điều lớn lao, mà chỉ đơn giản là ngày hôm đó có sự hiện diện của cậu."
      },
      {
        id: "fl-6",
        category: "Kỷ niệm",
        flowerType: "tulip",
        color: "#FFE5A3",
        label: "Chuyện ngớ ngẩn",
        message: "Mong rằng dù sau này có bận rộn đến đâu, chúng ta vẫn sẽ giữ được những khoảng lặng vô tư để kể cho nhau nghe những chuyện vụn vặt không đầu không cuối."
      },
      {
        id: "fl-7",
        category: "Phía trước",
        flowerType: "cosmos",
        color: "#A9DDF5",
        label: "Điều mình thích",
        message: "Chúc cậu luôn đủ dũng cảm và tự do để theo đuổi những điều trái tim mình thực sự rung động, không cần phải vội vàng chạy theo tiêu chuẩn của bất kỳ ai."
      },
      {
        id: "fl-8",
        category: "Phía trước",
        flowerType: "bluebell",
        color: "#C9B9F3",
        label: "Kế hoạch mới",
        message: "Những dự định còn dang dở rồi sẽ có ngày nở hoa; mong mọi nỗ lực thầm lặng của cậu ở hiện tại đều sẽ được đền đáp thật xứng đáng."
      },
      {
        id: "fl-9",
        category: "Phía trước",
        flowerType: "daisy",
        color: "#FFE5A3",
        label: "Mỗi sớm mai",
        message: "Mong rằng mỗi ngày thức dậy, bạn đều tìm thấy một lý do dịu dàng để mỉm cười, để thấy thế giới này vẫn luôn đối xử thật nhẹ nhàng với cậu."
      }
    ],
    grandBloomMessage: "Tất cả những điều nhỏ bé ấy ghép lại tạo nên một người bạn thật sự đáng trân trọng!"
  },

  // --------------------------------------------------------------------------
  // 6. CHƯƠNG 05 — THÊM MỘT CHƯƠNG MỚI (HOÀNG HÔN & LỜI CHÚC CUỐI 05/12)
  // --------------------------------------------------------------------------
  chapter6: {
    badge: "CHƯƠNG 05 • 05.12 • CÂU CHUYỆN TIẾP THEO",
    title: "Thêm Một Chương Mới",
    handwriting: "05/12: Thêm một tuổi mới rồi",
    letterTitle: "Chúc Mừng Sinh Nhật Thảo",
    letterParagraphs: [
      "Vậy là lại đến 05/12. Nghĩ mãi cũng chẳng biết nên chúc cậu điều gì cho thật đặc biệt, vì những lời chúc tốt đẹp chắc cậu cũng đã nhận được rất nhiều rồi.",
      "Thật ra, tớ biết cậu không phải lúc nào cũng ổn như những gì cậu thể hiện ra bên ngoài. Cậu hay suy nghĩ nhiều, đôi khi dễ chạnh lòng, có những chuyện chẳng đáng để bận tâm nhưng vẫn giữ trong lòng rất lâu. Tớ chỉ mong bước sang tuổi mới, cậu sẽ học được cách nhẹ nhàng hơn với chính mình. Không cần lúc nào cũng tỏ ra mạnh mẽ, cũng chẳng cần phải cố gắng làm hài lòng tất cả mọi người. Mệt thì nghỉ, buồn thì cứ buồn, có những chuyện không nhất thiết phải tự mình gồng gánh.",
      "Tớ cũng mong cậu sẽ không cảm thấy mình phải đối mặt với mọi thứ một mình. Nếu có chuyện gì muốn kể, dù vui hay buồn, dù là chuyện lớn lao hay chỉ là vài điều vụn vặt trong ngày, tớ vẫn luôn sẵn lòng lắng nghe. Đôi khi chẳng cần phải tìm cách giải quyết mọi thứ, chỉ cần có một người để chia sẻ cũng đã là điều tốt rồi.",
      "Cảm ơn cậu vì đã tin tưởng và cho tớ cơ hội được biết cả những khía cạnh mà không phải ai cũng nhìn thấy ở cậu. Mong rằng tuổi mới sẽ mang đến cho cậu nhiều niềm vui, những người thật lòng và những ngày bình yên hơn. Mong cậu luôn có đủ can đảm để làm điều mình muốn, đủ kiên nhẫn để đi qua những ngày không như ý và quan trọng nhất là luôn cảm thấy vui vẻ với cuộc sống của mình.",
      "Chúc mừng sinh nhật cậu. Hy vọng sau này, dù mỗi đứa có bận rộn với cuộc sống riêng đến đâu, nhóm mình vẫn sẽ có mặt trong những câu chuyện của nhau, vẫn có thể thoải mái đi chơi với nhau."
    ],
    signOff: "Sinh nhật vui vẻ nhé!",
    footerTag: "Gửi Thảo."
  }
};
