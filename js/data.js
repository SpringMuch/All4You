/**
 * ============================================================================
 * A LITTLE WORLD OF US — FILE CẤU HÌNH DỮ LIỆU & NỘI DUNG (js/data.js)
 * ============================================================================
 * Bạn chỉ cần chỉnh sửa nội dung trong file này để cá nhân hóa website:
 * - Thay đổi tên người nhận, lời nhắn, ngày tháng
 * - Thay đổi đường dẫn ảnh (image) trong Chapter 02, Game 01, Chapter 04
 * - Thay đổi câu hỏi & đáp án bí mật trong Chapter 04
 * ============================================================================
 */

// Hàm tạo ảnh minh họa Pastel SVG mặc định (có điểm xuyết chòm sao Nhân Mã ♐ 05/12)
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
    <!-- Chòm sao Nhân Mã (Sagittarius Constellation) mờ nhẹ trên nền trời -->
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
    <text x="72" y="54" font-family="Playfair Display, Georgia, serif" font-size="15" font-weight="bold" fill="#2D3142" opacity="0.55">♐ 05 • 12</text>
    <path d="M60,360 Q180,310 300,350 T540,340 L600,480 L0,480 Z" fill="#ffffff" opacity="0.45"/>
    <circle cx="480" cy="100" r="4" fill="#FFF7E9"/>
    <circle cx="150" cy="180" r="3" fill="#FFF7E9"/>
    <circle cx="420" cy="220" r="3.5" fill="#FFF7E9"/>
    <g transform="translate(300, 200)">
      <circle cx="0" cy="0" r="68" fill="#FFF7E9" opacity="0.88"/>
      <text x="0" y="22" font-size="64" text-anchor="middle">${icon}</text>
    </g>
    <text x="300" y="330" font-family="Playfair Display, Georgia, serif" font-size="26" font-weight="bold" fill="#2D3142" text-anchor="middle">${title}</text>
    <text x="300" y="365" font-family="Be Vietnam Pro, sans-serif" font-size="16" fill="#4F5D75" text-anchor="middle">${subtitle}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

window.WORLD_DATA = {
  // --------------------------------------------------------------------------
  // 1. THÔNG TIN CHUNG (CUNG NHÂN MÃ ♐ - 05/12)
  // --------------------------------------------------------------------------
  meta: {
    siteTitle: "A Little World of Us",
    subtitle: "05.12 • SAGITTARIUS ♐ • 365 DAYS OF STORIES",
    tagline: "Thế giới nhỏ dành riêng cho cô nàng Nhân Mã 05/12.",
    birthdayDate: "05/12",
    zodiacName: "Nhân Mã (Sagittarius ♐)",
    recipientName: "Bạn", // Có thể đổi thành tên/biệt danh của người nhận
    customBgMusicUrl: "", // Để trống sẽ dùng nhạc Piano/Music Box tự động, hoặc điền link file .mp3
  },

  // Danh sách 6 chương cho thanh tiến trình
  chapters: [
    { id: 1, code: "01", name: "The Beginning", emotion: "05/12 • Tò mò", sub: "A NEW DAY" },
    { id: 2, code: "02", name: "Remember When?", emotion: "Hoài niệm", sub: "LITTLE MEMORIES" },
    { id: 3, code: "03", name: "Little Games", emotion: "Vui vẻ", sub: "BIG MEMORIES" },
    { id: 4, code: "04", name: "Only We Know", emotion: "Thân thiết", sub: "OUR LITTLE SECRETS" },
    { id: 5, code: "05", name: "Little Things", emotion: "Trân trọng", sub: "THINGS I APPRECIATE" },
    { id: 6, code: "06", name: "One More Chapter", emotion: "Lắng đọng", sub: "THE NEXT STORY" },
  ],

  // --------------------------------------------------------------------------
  // 2. CHAPTER 01 — THE BEGINNING (MỞ PHONG BÌ)
  // --------------------------------------------------------------------------
  chapter1: {
    badge: "05 . 12 • SAGITTARIUS ♐",
    title: "A Little World of Us",
    handwriting: "Dành cho ngày 05/12 và những vì sao của Nhân Mã...",
    greetingLines: [
      "Hey, hôm nay là 05/12 — có một thế giới nhỏ đặc biệt được mở ra dành riêng cho bạn.",
      "Không có gì quá to tát đâu, chỉ là một chút bất ngờ mang tinh thần tự do, rực rỡ đúng chất Nhân Mã ♐ được gói ghém từ những chuyện đã qua."
    ],
    sealText: "05•12",
    envelopeHint: "✨ Chạm nhẹ vào bức thư Nhân Mã ♐ để mở ra thế giới nhỏ nhé ✨"
  },

  // --------------------------------------------------------------------------
  // 3. CHAPTER 02 — REMEMBER WHEN? (ALBUM SCRAPBOOK KỶ NIỆM)
  // --------------------------------------------------------------------------
  // Mẹo: Bạn có thể thay thuộc tính `image` bằng đường dẫn ảnh thật,
  // ví dụ: image: "assets/photos/anh-1.jpg"
  chapter2: {
    badge: "02 / LITTLE MEMORIES",
    title: "Remember When?",
    handwriting: "Những điều nhỏ bé đáng nhớ...",
    intro: "Có những chuyện tưởng như rất bình thường lúc đó, nhưng khi nhìn lại mới thấy hóa ra chúng ta đã đi qua nhiều khoảnh khắc hay ho đến vậy.",
    memories: [
      {
        id: "mem-1",
        milestone: "The First Chapter",
        date: "Ngày đầu tiên",
        title: "Khởi đầu của những câu chuyện",
        caption: "Hồi mới quen đâu có nghĩ sau này lại nói chuyện hợp và có nhiều thứ để kể với nhau đến thế. Đúng là mọi thứ bắt đầu rất tự nhiên.",
        sticker: "✨",
        tapeColor: "#FFE5A3",
        rotation: -2.5,
        image: createPastelPhotoSVG("#A9DDF5", "#FFF7E9", "🌤️", "The First Chapter", "Nơi những câu chuyện bắt đầu")
      },
      {
        id: "mem-2",
        milestone: "A Random Day",
        date: "Một chiều ngẫu hứng",
        title: "Cuộc hẹn không có kế hoạch",
        caption: "Một ngày bình thường, chẳng chuẩn bị gì nhiều nhưng sau này nghĩ lại vẫn thấy đáng nhớ. Đôi khi những buổi đi chơi ngẫu hứng lại vui nhất.",
        sticker: "🧋",
        tapeColor: "#FFBFC4",
        rotation: 2.2,
        image: createPastelPhotoSVG("#FFE5A3", "#FFBFC4", "☕", "A Random Afternoon", "Ngồi nói đủ thứ chuyện trên đời")
      },
      {
        id: "mem-3",
        milestone: "The Funny Moment",
        date: "Khoảnh khắc khó đỡ",
        title: "Chuyện cười không lối thoát",
        caption: "Không nhớ hôm đó đã nói những gì, chỉ nhớ là đã cười khá nhiều. Có những chuyện kể với người khác chắc chẳng ai hiểu tại sao lại buồn cười đến thế.",
        sticker: "😆",
        tapeColor: "#C9B9F3",
        rotation: -1.8,
        image: createPastelPhotoSVG("#C9B9F3", "#A9DDF5", "🎭", "Unstoppable Laughs", "Chuyện chỉ hai đứa mới hiểu")
      },
      {
        id: "mem-4",
        milestone: "Our Little Adventure",
        date: "Chuyến đi của Nhân Mã ♐",
        title: "Lạc đường cũng thành kỷ niệm",
        caption: "Đi đâu không quan trọng, quan trọng là đi cùng ai và dọc đường có bao nhiêu chuyện dở khóc dở cười để về kể lại.",
        sticker: "🏹",
        tapeColor: "#A9DDF5",
        rotation: 2.6,
        image: createPastelPhotoSVG("#A9DDF5", "#FFE5A3", "🏹", "Sagittarius Spirit", "Một hành trình tự do đầy ắp tiếng cười")
      },
      {
        id: "mem-5",
        milestone: "Quiet Evening",
        date: "Một tối bình yên",
        title: "Những lúc chẳng cần ồn ào",
        caption: "Không phải lúc nào cũng rôm rả, có những hôm chỉ cần ngồi nghe nhạc, ăn món quen thuộc và kể vài chuyện linh tinh là đủ thấy nhẹ đầu.",
        sticker: "🌙",
        tapeColor: "#FFE5A3",
        rotation: -2.1,
        image: createPastelPhotoSVG("#C9B9F3", "#FFBFC4", "🌃", "Peaceful Vibes", "Những cuộc trò chuyện không hồi kết")
      },
      {
        id: "mem-6",
        milestone: "More Stories To Come",
        date: "05/12 • Và còn tiếp nữa...",
        title: "Còn rất nhiều trang giấy trắng",
        caption: "Mỗi tấm ảnh chỉ giữ lại được một góc nhỏ, phần còn lại nằm ở những câu chuyện mà tụi mình sẽ còn tiếp tục viết thêm.",
        sticker: "♐",
        tapeColor: "#FFBFC4",
        rotation: 1.9,
        image: createPastelPhotoSVG("#FFBFC4", "#FFF7E9", "♐", "05.12 • More Stories", "Hành trình tuổi mới vẫn đang tiếp diễn")
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 4. CHAPTER 03 — LITTLE GAMES, BIG MEMORIES (5 MINIGAMES)
  // --------------------------------------------------------------------------
  chapter3: {
    badge: "03 / INTERACTIVE PLAYGROUND",
    title: "Little Games, Big Memories",
    handwriting: "5 trò chơi nhỏ, 5 ngôi sao kỷ niệm...",
    intro: "Không có đồng hồ đếm ngược hay điểm số đâu. Mỗi trò chơi hoàn thành sẽ thắp sáng một ngôi sao cho bầu trời ở chương cuối!",
    gamesList: [
      {
        id: "game1",
        number: "GAME 01",
        title: "The Missing Pieces",
        subtitle: "JIGSAW PUZZLE / GHÉP MẢNH KÝ ỨC",
        icon: "🧩",
        color: "#A9DDF5",
        desc: "Ghép lại các mảnh bức tranh kỷ niệm bị xáo trộn bằng cách chạm hoặc kéo thả.",
        completionQuote: "Có những khoảnh khắc lúc xảy ra chẳng nghĩ gì nhiều, nhưng sau này lại muốn giữ mãi."
      },
      {
        id: "game2",
        number: "GAME 02",
        title: "Do You Remember?",
        subtitle: "MEMORY MATCHING / BẠN CÒN NHỚ KHÔNG?",
        icon: "🃏",
        color: "#FFE5A3",
        desc: "Lật mở các tấm thẻ để tìm 6 cặp biểu tượng quen thuộc gắn liền với những câu chuyện của tụi mình.",
        completionQuote: "Không biết còn nhớ chuyện này không, chứ tôi vẫn nhớ khá rõ đấy!"
      },
      {
        id: "game3",
        number: "GAME 03",
        title: "Find Our Little Things",
        subtitle: "HIDDEN OBJECT / TÌM NHỮNG ĐIỀU QUEN THUỘC",
        icon: "🔍",
        color: "#FFBFC4",
        desc: "Tìm 5 món đồ nhỏ đang ẩn giấu trong căn phòng mộng mơ.",
        completionQuote: "Thật kỳ lạ khi những điều nhỏ bé đôi khi lại là thứ khiến người ta nhớ lâu nhất."
      },
      {
        id: "game4",
        number: "GAME 04",
        title: "Our Timeline",
        subtitle: "TIMELINE SORTING / DÒNG THỜI GIAN CỦA CHÚNG TA",
        icon: "🚂",
        color: "#C9B9F3",
        desc: "Sắp xếp 4 cột mốc vào đúng thứ tự thời gian để đoàn tàu kỷ niệm bắt đầu lăn bánh.",
        completionQuote: "Thời gian cứ thế trôi qua, còn chúng ta thì có thêm thật nhiều chuyện để kể."
      },
      {
        id: "game5",
        number: "GAME 05",
        title: "A Letter for Tomorrow",
        subtitle: "INTERACTIVE LETTER / LÁ THƯ NGÀY MAI",
        icon: "✈️",
        color: "#FFE5A3",
        desc: "Chọn những mảnh từ ngữ để hoàn thiện bức thư gửi đến những ngày sắp tới.",
        completionQuote: "Không biết tương lai sẽ có thêm bao nhiêu câu chuyện, nhưng mong rằng chúng ta vẫn sẽ có mặt trong những câu chuyện thú vị nhất của nhau."
      }
    ],

    // Dữ liệu chi tiết Game 01 (Jigsaw 3x3)
    // Bạn có thể thay puzzleImage bằng đường dẫn ảnh thật nếu muốn
    game1Data: {
      gridSize: 3, // 3x3 = 9 mảnh (tối ưu cho thao tác 1 tay trên điện thoại)
      puzzleImage: createPastelPhotoSVG("#C9B9F3", "#FFBFC4", "♐", "05.12 • Sagittarius", "Mảnh ghép rực rỡ của cung Nhân Mã"),
      hintText: "Mẹo: Chạm vào 2 mảnh bất kỳ để đổi chỗ cho nhau (hoặc kéo thả mảnh ghép)!"
    },

    // Dữ liệu chi tiết Game 02 (Memory Match - 6 cặp = 12 thẻ)
    game2Data: {
      pairs: [
        { id: "sag", icon: "♐", label: "Nhân Mã 05/12" },
        { id: "bow", icon: "🏹", label: "Cung tên sao" },
        { id: "cam", icon: "📷", label: "Máy ảnh" },
        { id: "tea", icon: "🧋", label: "Món quen" },
        { id: "map", icon: "🧭", label: "Chuyến đi" },
        { id: "star", icon: "🌟", label: "Ngôi sao" }
      ]
    },

    // Dữ liệu chi tiết Game 03 (Hidden Object - 5 vật thể ẩn trong bức tranh)
    game3Data: {
      items: [
        {
          id: "camera",
          name: "Máy ảnh",
          icon: "📷",
          x: 20, // Tọa độ % theo chiều ngang
          y: 66, // Tọa độ % theo chiều dọc
          note: "Lưu giữ những bức hình dìm hàng lẫn những khoảnh khắc đẹp nhất!"
        },
        {
          id: "cake",
          name: "Bánh sinh nhật",
          icon: "🎂",
          x: 52,
          y: 72,
          note: "Nhân vật chính của ngày hôm nay đây rồi!"
        },
        {
          id: "flower",
          name: "Bông hoa",
          icon: "🌸",
          x: 82,
          y: 55,
          note: "Một chút sắc màu dịu dàng cho ngày thêm vui."
        },
        {
          id: "ticket",
          name: "Vé xem phim",
          icon: "🎟️",
          x: 34,
          y: 38,
          note: "Những buổi đi chơi quên cả giờ giấc."
        },
        {
          id: "star",
          name: "Ngôi sao",
          icon: "⭐",
          x: 74,
          y: 20,
          note: "Điều ước nhỏ lấp lánh trên bầu trời đêm."
        }
      ]
    },

    // Dữ liệu chi tiết Game 04 (Timeline Sorting - 4 nhà ga theo đúng thứ tự)
    game4Data: {
      events: [
        {
          order: 1,
          station: "Ga 01 • Khởi Đầu",
          title: "Ngày đầu tiên quen nhau",
          desc: "Lần đầu trò chuyện còn hơi khách sáo, chưa biết độ lầy của nhau.",
          icon: "🌱"
        },
        {
          order: 2,
          station: "Ga 02 • Thân Quen",
          title: "Một chuyến đi ngẫu hứng",
          desc: "Bắt đầu rủ rê đi khắp nơi và hợp cạ trong mọi cuộc vui.",
          icon: "🛵"
        },
        {
          order: 3,
          station: "Ga 03 • Đáng Nhớ",
          title: "Một ngày đặc biệt",
          desc: "Cùng trải qua những chuyện không thể nào quên được.",
          icon: "🎡"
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

    // Dữ liệu chi tiết Game 05 (Interactive Letter)
    game5Data: {
      greeting: "Gửi bạn của ngày mai,",
      prompts: [
        {
          id: "p1",
          prefix: "Mong bạn luôn giữ được",
          options: [
            "sự nhiệt tình của mình",
            "một chút ngốc nghếch đáng yêu",
            "khả năng khiến mọi thứ trở nên thú vị"
          ]
        },
        {
          id: "p2",
          prefix: "Hy vọng những ngày sắp tới sẽ có",
          options: [
            "nhiều chuyến đi hơn",
            "nhiều điều mới mẻ",
            "thật nhiều chuyện để kể"
          ]
        },
        {
          id: "p3",
          prefix: "Và dù bận rộn thế nào, chúc bạn luôn tìm thấy",
          options: [
            "những niềm vui nho nhỏ mỗi ngày",
            "năng lượng tích cực theo cách riêng",
            "những khoảng bình yên thật dễ chịu"
          ]
        }
      ],
      signOff: "Hẹn gặp ở thật nhiều chương tiếp theo nhé!"
    }
  },

  // --------------------------------------------------------------------------
  // 5. CHAPTER 04 — THINGS ONLY WE KNOW (NHỮNG BÍ MẬT NHỎ)
  // --------------------------------------------------------------------------
  chapter4: {
    badge: "04 / OUR LITTLE SECRETS",
    title: "Things Only We Know",
    handwriting: "Những chiếc hộp lưu giữ mật mã riêng...",
    intro: "Chạm vào từng chiếc hộp để mở khóa những câu chuyện chỉ người trong cuộc mới hiểu. Đừng lo, luôn có gợi ý nhỏ nếu bạn quên!",
    boxes: [
      {
        id: "box-1",
        title: "Hộp Bí Mật #01",
        subtitle: "Cách gọi nhau",
        icon: "🏷️",
        color: "#A9DDF5",
        question: "Biệt danh hoặc cách gọi quen thuộc nhất mà tụi mình hay dùng để trêu nhau là gì?",
        options: [
          "Bạn thân / Đồng bọn",
          "Người bạn cùng tần số",
          "Chuyên gia tấu hài"
        ],
        // Chấp nhận bất kỳ lựa chọn nào ở trên hoặc từ khóa nhập vào (để người nhận không bao giờ bị kẹt)
        acceptedKeywords: ["bạn", "đồng bọn", "tần số", "tấu hài", "ê", "mày", "bà", "ông"],
        allowAnyOption: true,
        hint: "Chuyện này xảy ra vào những lúc tụi mình hay trêu chọc nhau nhất — chọn đáp án bạn thấy đúng nhất nhé!",
        secretNote: "Dù gọi bằng tên gì thì vẫn là người hiểu rõ mấy trò lầy lội của nhau nhất!",
        secretIcon: "🤭"
      },
      {
        id: "box-2",
        title: "Hộp Bí Mật #02",
        subtitle: "Câu cửa miệng",
        icon: "💬",
        color: "#FFE5A3",
        question: "Câu nói nào được lặp lại nhiều nhất mỗi khi tụi mình chuẩn bị hẹn nhau hoặc tám chuyện?",
        options: [
          "\"Ăn gì cũng được!\" (nhưng hỏi món gì cũng lắc đầu)",
          "\"Đợi xíu đang trên đường rồi!\"",
          "\"Ê nghe kể chuyện này chấn động lắm!\""
        ],
        acceptedKeywords: ["ăn gì", "đợi", "nghe kể", "chấn động", "đi đâu", "tùy"],
        allowAnyOption: true,
        hint: "Câu nói kinh điển lặp đi lặp lại không biết bao nhiêu lần.",
        secretNote: "Nghe quen thuộc đúng không? Lần nào gặp nhau cũng phải tua lại đúng kịch bản này!",
        secretIcon: "🗣️"
      },
      {
        id: "box-3",
        title: "Hộp Bí Mật #03",
        subtitle: "Địa điểm quen",
        icon: "📍",
        color: "#FFBFC4",
        question: "Đâu là kiểu địa điểm gắn với nhiều kỷ niệm và những cuộc trò chuyện dài nhất của tụi mình?",
        options: [
          "Quán nước / quán ăn quen thuộc ngồi hàng giờ",
          "Những cung đường lượn lờ hóng gió",
          "Bất cứ đâu miễn là đi cùng nhau"
        ],
        acceptedKeywords: ["quán", "đường", "cà phê", "trà sữa", "ăn", "cùng nhau"],
        allowAnyOption: true,
        hint: "Nơi mà mỗi lần ghé qua đều tốn cả buổi trời chỉ để nói chuyện.",
        secretNote: "Quán quen hay đường quen thực ra chỉ là cái cớ để có thời gian ngồi kể đủ thứ chuyện trên đời.",
        secretIcon: "🏮"
      },
      {
        id: "box-4",
        title: "Hộp Bí Mật #04",
        subtitle: "Trận cười nhớ đời",
        icon: "😂",
        color: "#C9B9F3",
        question: "Chuyện gì thường khiến cả hai cười mãi không dứt mỗi khi tự nhiên nhớ lại?",
        options: [
          "Một pha xử lý đi vào lòng đất cực kỳ ngớ ngẩn",
          "Một câu nói lỡ miệng không đỡ nổi",
          "Những khoảnh khắc tự nhiên nhìn nhau rồi bật cười"
        ],
        acceptedKeywords: ["cười", "ngớ ngẩn", "lỡ miệng", "nhìn nhau", "hài"],
        allowAnyOption: true,
        hint: "Chuyện này xảy ra vào một ngày mà chắc chúng ta đều không thể quên.",
        secretNote: "Đúng kiểu chuyện kể cho người thứ ba nghe thì chẳng ai hiểu, mà hai đứa nhắc lại là cười đau bụng!",
        secretIcon: "🎉"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 6. CHAPTER 05 — A THOUSAND LITTLE THINGS (KHU VƯỜN HOA TRI ÂN)
  // --------------------------------------------------------------------------
  chapter5: {
    badge: "05 / THINGS I APPRECIATE",
    title: "A Thousand Little Things",
    handwriting: "Một khu vườn của những điều đáng quý...",
    intro: "Chạm vào từng nụ hoa trong khu vườn để lắng nghe những lời nhắn nhỏ. Khi tất cả cùng nở rộ, một điều đặc biệt sẽ xuất hiện.",
    flowers: [
      // Nhóm 1 – Tính cách
      {
        id: "fl-1",
        category: "Tính cách",
        flowerType: "daisy",
        color: "#FFE5A3",
        label: "Sự thú vị",
        message: "Cảm ơn vì vẫn luôn là một người rất thú vị để trò chuyện."
      },
      {
        id: "fl-2",
        category: "Tính cách",
        flowerType: "tulip",
        color: "#FFBFC4",
        label: "Nét khó hiểu",
        message: "Đôi khi hơi khó hiểu thật, nhưng chắc vì thế mà chẳng bao giờ thấy nhàm chán."
      },
      {
        id: "fl-3",
        category: "Tính cách",
        flowerType: "cosmos",
        color: "#C9B9F3",
        label: "Chất riêng",
        message: "Mong bạn luôn giữ được cái tính rất riêng của mình."
      },
      // Nhóm 2 – Kỷ niệm
      {
        id: "fl-4",
        category: "Kỷ niệm",
        flowerType: "bluebell",
        color: "#A9DDF5",
        label: "Chuyện cũ",
        message: "Có những chuyện đã qua khá lâu nhưng nhắc lại vẫn thấy vui."
      },
      {
        id: "fl-5",
        category: "Kỷ niệm",
        flowerType: "daisy",
        color: "#FFBFC4",
        label: "Ngày bình thường",
        message: "Một vài ngày bình thường hóa ra lại trở thành những kỷ niệm rất đặc biệt."
      },
      {
        id: "fl-6",
        category: "Kỷ niệm",
        flowerType: "tulip",
        color: "#FFE5A3",
        label: "Chuyện ngớ ngẩn",
        message: "Mong rằng sau này vẫn còn thật nhiều chuyện ngớ ngẩn để kể cho nhau."
      },
      // Nhóm 3 – Những điều phía trước
      {
        id: "fl-7",
        category: "Phía trước",
        flowerType: "cosmos",
        color: "#A9DDF5",
        label: "Điều mình thích",
        message: "Chúc bạn có thêm nhiều cơ hội để làm những điều mình thích."
      },
      {
        id: "fl-8",
        category: "Phía trước",
        flowerType: "bluebell",
        color: "#C9B9F3",
        label: "Kế hoạch mới",
        message: "Mong những kế hoạch còn dang dở sẽ dần trở thành hiện thực."
      },
      {
        id: "fl-9",
        category: "Phía trước",
        flowerType: "daisy",
        color: "#FFE5A3",
        label: "Mỗi sớm mai",
        message: "Hy vọng những ngày tới sẽ luôn có điều gì đó khiến bạn háo hức thức dậy."
      }
    ],
    grandBloomMessage: "Tất cả những điều nhỏ bé ấy ghép lại tạo nên một người bạn thật sự đáng trân trọng!"
  },

  // --------------------------------------------------------------------------
  // 7. CHAPTER 06 — ONE MORE CHAPTER (HOÀNG HÔN & LỜI CHÚC CUỐI 05/12)
  // --------------------------------------------------------------------------
  chapter6: {
    badge: "06 / 05.12 • THE NEXT STORY ♐",
    title: "One More Chapter",
    handwriting: "05/12 — Another year, another chapter...",
    letterTitle: "Happy 05/12 • Another year, another chapter.",
    letterParagraphs: [
      "Vậy là một mùa 05/12 nữa lại tới, thêm một tuổi mới rồi đấy cô nàng Nhân Mã ♐!",
      "Mong rằng những ngày phía trước sẽ có thật nhiều điều thú vị, nhiều chuyến đi tự do đáng nhớ đúng chất Nhân Mã và những câu chuyện để sau này nhắc lại vẫn phải bật cười.",
      "Chúc bạn luôn giữ được ngọn lửa nhiệt tình, nguồn năng lượng ấm áp, một chút ngốc nghếch và cái tính rất riêng của mình.",
      "À, cảm ơn vì đã xuất hiện trong những năm tháng vừa qua. Hy vọng chúng ta vẫn còn nhiều chương hay ho chưa được viết."
    ],
    signOff: "Happy Birthday 05/12! ♐",
    footerTag: "SAGITTARIUS ♐ • THE STORY DOESN'T END HERE."
  }
};
