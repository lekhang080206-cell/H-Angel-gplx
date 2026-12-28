/**
 * CẤU HÌNH TRANG WEB HÀ ANGEL (THU HÀ 1992)
 * Chỉ cần sửa file này để cập nhật bảng giá, số điện thoại, TikTok hoặc FAQ.
 */
window.SITE_CONFIG = {
  brand: {
    name: "Hà Angel",
    fullName: "Thu Hà 1992",
    tagline: "Chuyên gia dịch vụ Giấy phép lái xe",
    location: "TP. Hồ Chí Minh",
    phoneRaw: "0939951939",
    phoneDisplay: "0939 951 939",
    zaloUrl: "https://zalo.me/0939951939",
    tiktokHandle: "@haangel012",
    tiktokUrl: "https://www.tiktok.com/@haangel012?_r=1&_t=ZS-9Cc9dh3dIWr"
  },

  servicesNew: [
    {
      id: "xe-may",
      badge: "TP.HCM",
      category: "Hỗ trợ thi mới",
      title: "Bằng lái xe máy",
      subtitle: "Hỗ trợ đăng ký thi mới khu vực TP.HCM",
      price: "1.400.000đ – 1.800.000đ",
      note: "Chi phí cụ thể tùy theo gói và lịch thi thực tế.",
      conditions: [
        "Hỗ trợ tại TP. Hồ Chí Minh",
        "Tư vấn chuẩn bị hồ sơ đầy đủ trước ngày thi",
        "Báo giá rõ ràng trước khi nhận hồ sơ"
      ],
      message: "Chào chị Hà, em muốn tư vấn thi mới bằng lái xe máy tại TP.HCM."
    },
    {
      id: "oto-b",
      badge: "Phổ biến",
      category: "Hỗ trợ thi mới",
      title: "Ô tô hạng B",
      subtitle: "Số sàn & Số tự động (TP.HCM)",
      price: "22.000.000đ",
      note: "Áp dụng cho cả hạng B số sàn và số tự động.",
      conditions: [
        "Khu vực TP. Hồ Chí Minh",
        "Lựa chọn số sàn hoặc số tự động",
        "Hướng dẫn lộ trình hồ sơ rõ ràng từ đầu"
      ],
      message: "Chào chị Hà, em muốn tư vấn thi mới bằng ô tô hạng B tại TP.HCM."
    },
    {
      id: "oto-c",
      badge: "Chuyên nghiệp",
      category: "Hỗ trợ thi mới",
      title: "Ô tô hạng C",
      subtitle: "Số sàn & Số tự động (TP.HCM)",
      price: "24.000.000đ",
      note: "Áp dụng cho cả hạng C số sàn và số tự động.",
      conditions: [
        "Khu vực TP. Hồ Chí Minh",
        "Lựa chọn số sàn hoặc số tự động",
        "Đồng hành tư vấn hồ sơ đến khi có bằng"
      ],
      message: "Chào chị Hà, em muốn tư vấn thi mới bằng ô tô hạng C tại TP.HCM."
    }
  ],

  servicesReissue: [
    {
      id: "cap-lai-a",
      badge: "Cấp lại",
      category: "Cấp lại / Tra cứu",
      title: "Cấp lại bằng lái A",
      subtitle: "Dành cho trường hợp mất hoặc hư hỏng bằng xe máy",
      price: "1.400.000đ",
      note: "Nhắn Zalo để kiểm tra thông tin gốc trước khi làm hồ sơ.",
      conditions: [
        "Hỗ trợ kiểm tra tình trạng hồ sơ nhanh",
        "Nếu quên số GPLX có thể chọn thêm gói tra cứu 400.000đ"
      ],
      message: "Chào chị Hà, em muốn tư vấn cấp lại bằng lái xe máy hạng A."
    },
    {
      id: "tra-cuu-so",
      badge: "Nhanh gọn",
      category: "Cấp lại / Tra cứu",
      title: "Tra cứu số GPLX",
      subtitle: "Tìm lại số giấy phép lái xe bị mất thông tin",
      price: "400.000đ",
      note: "Phù hợp cho khách mất bằng và không còn nhớ số GPLX cũ.",
      conditions: [
        "Cần cung cấp thông tin cá nhân để kiểm tra",
        "Làm cơ sở tiếp tục thủ tục cấp lại hoặc thi phục hồi"
      ],
      message: "Chào chị Hà, em cần tra cứu số GPLX (phí 400.000đ)."
    },
    {
      id: "cap-lai-oto",
      badge: "Có điều kiện",
      category: "Cấp lại / Tra cứu",
      title: "Cấp lại bằng ô tô",
      subtitle: "Trọn bộ thủ tục cấp lại bằng lái ô tô",
      price: "1.500.000đ / bộ",
      note: "Kiểm tra đủ điều kiện trước khi tiến hành.",
      conditions: [
        "Bằng lái phải còn hạn sử dụng",
        "Có tài khoản VNeID mức 1 trở lên"
      ],
      message: "Chào chị Hà, em muốn tư vấn cấp lại bằng ô tô (bằng còn hạn và có VNeID mức 1+)."
    }
  ],

  diagnostics: [
    {
      id: "mat-bang",
      shortLabel: "Mất bằng lái",
      icon: "shield-alert",
      tag: "Cấp lại GPLX",
      title: "Hướng xử lý khi bị mất bằng lái",
      summary: "Tùy hạng bằng xe máy hay ô tô và tình trạng hạn sử dụng, chị Hà sẽ tư vấn đúng gói phù hợp.",
      bullets: [
        "Bằng xe máy hạng A: Hỗ trợ cấp lại với chi phí 1.400.000đ.",
        "Bằng ô tô: Hỗ trợ cấp lại 1.500.000đ/bộ (yêu cầu bằng còn hạn sử dụng và VNeID mức 1 trở lên).",
        "Nếu không nhớ số GPLX cũ: Có thể hỗ trợ tra cứu số GPLX với phí 400.000đ."
      ],
      ctaLabel: "Nhắn Zalo xử lý mất bằng",
      zaloMessage: "Chào chị Hà, em bị mất bằng lái xe, nhờ chị kiểm tra hướng cấp lại giúp em."
    },
    {
      id: "sai-ngay-sinh",
      shortLabel: "Sai ngày sinh",
      icon: "calendar-x",
      tag: "Kiểm tra hồ sơ riêng",
      title: "Sai ngày tháng năm sinh trên GPLX",
      summary: "Trường hợp sai thông tin ngày tháng năm sinh cần đối chiếu hồ sơ cụ thể trước khi xử lý.",
      bullets: [
        "Vui lòng nhắn trực tiếp qua Zalo 0939 951 939 để chị Hà kiểm tra chi tiết.",
        "Gửi kèm mô tả ngắn về phần thông tin bị sai để được phản hồi nhanh và chính xác.",
        "Không tự ý làm hồ sơ khi chưa kiểm tra dữ liệu gốc."
      ],
      ctaLabel: "Nhắn Zalo kiểm tra sai thông tin",
      zaloMessage: "Chào chị Hà, bằng lái của em bị sai ngày tháng năm sinh, nhờ chị kiểm tra giúp em."
    },
    {
      id: "het-han-duoi-1",
      shortLabel: "Hết hạn < 1 năm",
      icon: "clock",
      tag: "Thi phục hồi lý thuyết",
      title: "Bằng lái hết hạn dưới 1 năm",
      summary: "Khi GPLX quá hạn dưới 1 năm, bạn cần đăng ký thi phục hồi phần lý thuyết.",
      bullets: [
        "Nội dung phục hồi: Thi lại 600 câu lý thuyết.",
        "Không cần làm lại toàn bộ như trường hợp quá hạn trên 1 năm.",
        "Nhắn Zalo để được kiểm tra thời điểm hết hạn chính xác và hướng dẫn lịch thi."
      ],
      ctaLabel: "Đăng ký thi phục hồi qua Zalo",
      zaloMessage: "Chào chị Hà, bằng lái của em hết hạn dưới 1 năm, nhờ chị tư vấn thi phục hồi 600 câu lý thuyết."
    },
    {
      id: "het-han-tren-1",
      shortLabel: "Hết hạn > 1 năm",
      icon: "alert-triangle",
      tag: "Thi lại lý thuyết & đường trường",
      title: "Bằng lái hết hạn trên 1 năm",
      summary: "Với GPLX đã hết hạn trên 1 năm, quy trình phục hồi yêu cầu thi lại cả phần lý thuyết và thực hành.",
      bullets: [
        "Nội dung thi phục hồi: Thi lại lý thuyết và đường trường.",
        "Nên nhắn Zalo gửi ngày hết hạn trên bằng để chị Hà kiểm tra hồ sơ trước.",
        "Tư vấn rõ lộ trình ôn tập, lịch thi và các giấy tờ cần chuẩn bị."
      ],
      ctaLabel: "Nhắn Zalo tư vấn hết hạn > 1 năm",
      zaloMessage: "Chào chị Hà, bằng lái của em đã hết hạn trên 1 năm, nhờ chị tư vấn thi lại lý thuyết và đường trường."
    },
    {
      id: "tim-so-gplx",
      shortLabel: "Quên / Tìm số GPLX",
      icon: "search",
      tag: "Tra cứu nhanh",
      title: "Cần tra cứu lại số GPLX cũ",
      summary: "Dịch vụ tra cứu số giấy phép lái xe giúp bạn có đủ thông tin để cấp lại hoặc đăng ký thi phục hồi.",
      bullets: [
        "Chi phí tra cứu số GPLX: 400.000đ.",
        "Phù hợp khi mất bằng gốc và không còn lưu ảnh hay số bằng cũ.",
        "Nhắn Zalo để cung cấp thông tin cơ bản và nhận hỗ trợ trực tiếp."
      ],
      ctaLabel: "Tra cứu số GPLX qua Zalo",
      zaloMessage: "Chào chị Hà, em không nhớ số GPLX cũ, nhờ chị hỗ trợ tra cứu (400.000đ)."
    },
    {
      id: "truong-hop-khac",
      shortLabel: "Trường hợp khác",
      icon: "message-circle",
      tag: "Tư vấn 1–1",
      title: "Các tình huống hồ sơ khác",
      summary: "Nếu tình trạng của bạn không nằm trong các mục phổ biến trên, hãy nhắn trực tiếp để chị Hà kiểm tra riêng.",
      bullets: [
        "Chuyển thẳng Zalo 0939 951 939 để được tư vấn 1–1 chính xác nhất.",
        "Mọi thắc mắc ngoài phạm vi bảng giá niêm yết đều được kiểm tra thực tế trước khi báo phí.",
        "Không phát sinh chi phí tư vấn ban đầu."
      ],
      ctaLabel: "Chuyển Zalo trao đổi trực tiếp",
      zaloMessage: "Chào chị Hà, em có trường hợp bằng lái riêng cần chị kiểm tra và tư vấn giúp em."
    }
  ],

  steps: [
    {
      num: "01",
      title: "Gửi tình trạng hồ sơ",
      desc: "Chọn nhanh tình trạng bên trên hoặc nhắn Zalo 0939 951 939 mô tả ngắn nhu cầu thi mới, cấp lại hay tra cứu số GPLX."
    },
    {
      num: "02",
      title: "Kiểm tra & báo đúng chi phí",
      desc: "Thu Hà kiểm tra điều kiện thực tế (hạn bằng, VNeID mức 1+, ngày sinh, hạng bằng) và báo rõ chi phí, giấy tờ cần chuẩn bị."
    },
    {
      num: "03",
      title: "Đồng hành hoàn tất thủ tục",
      desc: "Hướng dẫn chi tiết từng bước đăng ký, lịch thi hoặc cấp lại minh bạch cho đến khi bạn nhận được kết quả."
    }
  ],

  faqs: [
    {
      q: "Cấp lại bằng lái ô tô 1.500.000đ/bộ cần điều kiện gì?",
      a: "Bạn cần đảm bảo hai điều kiện cơ bản: bằng lái ô tô vẫn còn hạn sử dụng và đã có tài khoản VNeID mức 1 trở lên. Nếu bằng đã hết hạn, vui lòng nhắn Zalo 0939 951 939 để kiểm tra hướng thi phục hồi."
    },
    {
      q: "Bằng lái xe hết hạn thì xử lý thế nào?",
      a: "Tùy mốc thời gian hết hạn: nếu hết hạn dưới 1 năm sẽ đăng ký thi phục hồi 600 câu lý thuyết; nếu hết hạn trên 1 năm sẽ thi lại lý thuyết và đường trường."
    },
    {
      q: "Mất bằng lái và không nhớ số GPLX cũ thì có làm lại được không?",
      a: "Có thể hỗ trợ tra cứu số GPLX với chi phí 400.000đ để làm cơ sở tiếp tục thủ tục cấp lại bằng A (1.400.000đ) hoặc ô tô (1.500.000đ/bộ khi đủ điều kiện)."
    },
    {
      q: "Bằng lái bị sai ngày tháng năm sinh có xử lý được không?",
      a: "Trường hợp sai ngày tháng năm sinh cần kiểm tra hồ sơ thực tế. Bạn vui lòng nhắn trực tiếp qua Zalo 0939 951 939 để Thu Hà đối chiếu và hướng dẫn cụ thể."
    },
    {
      q: "Chi phí thi mới tại TP.HCM là bao nhiêu?",
      a: "Xe máy: 1.400.000đ – 1.800.000đ. Ô tô hạng B (số sàn và số tự động): 22.000.000đ. Ô tô hạng C (số sàn và số tự động): 24.000.000đ. Chi phí được báo rõ trước khi nhận hồ sơ."
    },
    {
      q: "Bấm nút Zalo từ TikTok có mở trực tiếp được không?",
      a: "Trang web hỗ trợ cả nút mở trực tiếp Zalo (zalo.me/0939951939), nút gọi nhanh và nút sao chép số 0939 951 939 chỉ với một chạm — hoạt động ổn định cả trong trình duyệt nội bộ của TikTok."
    }
  ]
};
