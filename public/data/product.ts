import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "iphone-17-pro-max",
    slug: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    shortDescription:
      "Chiếc iPhone tối thượng với thiết kế titan mới, chip A19 Pro và hệ thống camera đột phá.",
    description:
      "Trải nghiệm tương lai của điện thoại thông minh cùng iPhone 17 Pro Max. Được chế tác từ titan chuẩn hàng không vũ trụ, đây là mẫu iPhone Pro nhẹ và mạnh mẽ nhất. Chip A19 Pro mang lại hiệu năng vượt trội, trong khi hệ thống camera 48MP mới giúp ghi lại những bức ảnh và video không gian ấn tượng.",
    brandId: "apple",
    category: "smartphones",
    price: 29990000,
    originalPrice: 32490000,
    rating: 5.0,
    reviewCount: 3450,
    image: "/Image/product/iphone-17-pro-max.jpg",
    gallery: [
      "/Image/product/iphone-17-pro-max-2.webp",
      "/Image/product/iphone-17-pro-max-3.webp",
      "/Image/product/iphone-17-pro-max-4.webp",
    ],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "6.9-inch Super Retina XDR OLED" },
      { label: "Processor", value: "A19 Pro chip (3nm)" },
      { label: "Camera", value: "48MP Main, 12MP Ultra Wide, 12MP Telephoto" },
      { label: "Battery", value: "Up to 33 hours video playback" },
      { label: "Material", value: "Aerospace-grade titanium" },
      { label: "Operating System", value: "iOS 19" },
    ],
    features: [
      {
        title: "Chip A19 Pro",
        description:
          "Kiến trúc 3nm thế hệ mới mang lại hiệu năng đồ họa mạnh mẽ và khả năng tiết kiệm điện vượt trội.",
      },
      {
        title: "Thiết kế Titan",
        description:
          "Khung titan chuẩn hàng không vũ trụ vừa bền bỉ vừa nhẹ với lớp hoàn thiện cao cấp.",
      },
      {
        title: "Hệ thống camera Pro",
        description:
          "Camera chính 48MP tiên tiến với cảm biến mới cho khả năng chụp thiếu sáng vượt trội.",
      },
      {
        title: "Nút Tác vụ",
        description:
          "Truy cập nhanh vào tính năng yêu thích chỉ với thao tác nhấn và giữ.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "iphone-17",
    slug: "iphone-17",
    name: "iPhone 17",
    shortDescription:
      "iPhone thế hệ mới với chip A19, camera cải tiến và thời lượng pin dùng cả ngày.",
    description:
      "iPhone 17 mang đến thiết kế nhôm tinh tế, chip A19 mạnh mẽ, màn hình sáng hơn và khả năng chụp ảnh được nâng cấp cho nhu cầu sử dụng hằng ngày.",
    brandId: "apple",
    category: "smartphones",
    price: 22490000,
    originalPrice: 24990000,
    rating: 4.9,
    reviewCount: 2780,
    image: "/Image/product/iphone-17.jpg",
    gallery: [
      "/Image/product/iphone-17-2.webp",
      "/Image/product/iphone-17-3.webp",
      "/Image/product/iphone-17-4.jpg",
    ],
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    specifications: [
      { label: "Display", value: "6.3-inch Super Retina XDR OLED" },
      { label: "Processor", value: "A19 chip" },
      { label: "Camera", value: "48MP Main, 12MP Ultra Wide" },
      { label: "Battery", value: "Up to 28 hours video playback" },
      { label: "Material", value: "Aluminum and glass design" },
      { label: "Operating System", value: "iOS 19" },
    ],
    features: [
      {
        title: "Chip A19",
        description:
          "Hiệu năng nhanh và tiết kiệm năng lượng, phù hợp cho chơi game, học tập và làm việc.",
      },
      {
        title: "Camera kép tiên tiến",
        description:
          "Chụp ảnh sắc nét và quay video điện ảnh trong nhiều điều kiện ánh sáng khác nhau.",
      },
      {
        title: "Màn hình sáng hơn",
        description:
          "Cải thiện khả năng hiển thị ngoài trời với độ sáng được nâng cấp.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "iphone-17e",
    slug: "iphone-17e",
    name: "iPhone 17e",
    shortDescription:
      "Mẫu iPhone giá dễ tiếp cận với chip A18 mạnh mẽ và thiết kế hiện đại.",
    description:
      "iPhone 17e mang lại giá trị sử dụng cao với thiết kế cao cấp, chip A18 và hiệu năng ổn định cho cả ngày dài.",
    brandId: "apple",
    category: "smartphones",
    price: 17490000,
    rating: 4.7,
    reviewCount: 1540,
    image: "/Image/product/iphone-17e.png",
    gallery: [
      "/Image/product/iphone-17e-2.webp",
      "/Image/product/iphone-17e-3.webp",
    ],
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    specifications: [
      { label: "Display", value: "6.1-inch Super Retina XDR OLED" },
      { label: "Processor", value: "A18 chip" },
      { label: "Camera", value: "48MP Main Camera" },
      { label: "Battery", value: "Up to 26 hours video playback" },
      { label: "Material", value: "Aluminum design" },
      { label: "Operating System", value: "iOS 19" },
    ],
    features: [
      {
        title: "Hiệu năng A18",
        description: "Mang lại trải nghiệm đa nhiệm và chơi game mượt mà.",
      },
      {
        title: "Camera 48MP",
        description:
          "Dễ dàng chụp những bức ảnh có độ phân giải cao và chi tiết tốt.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "iphone-16-pro-max",
    slug: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    shortDescription:
      "Mẫu iPhone 16 cao cấp nhất với thiết kế titan và hiệu năng A18 Pro mạnh mẽ.",
    description:
      "Được tạo ra cho người dùng chuyên nghiệp, iPhone 16 Pro Max kết hợp thân máy titan cao cấp, hệ thống camera tiên tiến và hiệu năng mạnh mẽ cho công việc lẫn giải trí.",
    brandId: "apple",
    category: "smartphones",
    price: 27490000,
    originalPrice: 29990000,
    rating: 4.9,
    reviewCount: 4980,
    image: "/Image/product/iphone-16-pro-max.png",
    gallery: [
      "/Image/product/iphone-16-pro-max-2.webp",
      "/Image/product/iphone-16-pro-max-3.webp",
    ],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "6.9-inch Super Retina XDR OLED" },
      { label: "Processor", value: "A18 Pro chip" },
      { label: "Camera", value: "48MP Main, 48MP Ultra Wide, 12MP Telephoto" },
      { label: "Battery", value: "Up to 32 hours video playback" },
      { label: "Material", value: "Titanium" },
      { label: "Operating System", value: "iOS 18" },
    ],
    features: [],
    createdAt: "2025-09-20T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "iphone-16",
    slug: "iphone-16",
    name: "iPhone 16",
    shortDescription:
      "Chiếc iPhone mạnh mẽ cho hằng ngày với chip A18 và nút Camera Control.",
    description:
      "iPhone 16 kết hợp thiết kế thanh lịch, hiệu năng mạnh mẽ và hệ thống camera linh hoạt, phù hợp cho học tập, làm việc và giải trí.",
    brandId: "apple",
    category: "smartphones",
    price: 19990000,
    originalPrice: 22490000,
    rating: 4.8,
    reviewCount: 3250,
    image: "/Image/product/iphone-16.webp",
    gallery: [
      "/Image/product/iphone-16-2.webp",
      "/Image/product/iphone-16-3.webp",
    ],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "6.1-inch Super Retina XDR OLED" },
      { label: "Processor", value: "A18 chip" },
      { label: "Camera", value: "48MP Main, 12MP Ultra Wide" },
      { label: "Battery", value: "Up to 27 hours video playback" },
      { label: "Operating System", value: "iOS 18" },
    ],
    features: [],
    createdAt: "2025-09-20T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "samsung-galaxy-s26-ultra-5g",
    slug: "samsung-galaxy-s26-ultra-5g",
    name: "Samsung Galaxy S26 Ultra 5G",
    shortDescription:
      "Mẫu Galaxy cao cấp với màn hình lớn, hiệu năng mạnh mẽ và hệ thống camera AI tiên tiến.",
    description:
      "Samsung Galaxy S26 Ultra 5G được thiết kế dành cho người dùng cần hiệu năng hàng đầu, khả năng chụp ảnh chuyên nghiệp, các tính năng Galaxy AI và màn hình lớn phục vụ công việc, chơi game và sáng tạo.",
    brandId: "samsung",
    category: "smartphones",
    price: 32490000,
    originalPrice: 34990000,
    rating: 4.9,
    reviewCount: 2860,
    image: "/Image/product/samsung-galaxy-s26-ultra-5g.webp",
    gallery: ["/Image/product/samsung-galaxy-s26-ultra-5g-2.webp"],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    specifications: [
      { label: "Display", value: "6.9-inch Dynamic AMOLED 2X" },
      {
        label: "Processor",
        value: "Snapdragon 8 Elite / Exynos flagship chip",
      },
      { label: "Camera", value: "200MP Main, Ultra Wide, Telephoto system" },
      { label: "Battery", value: "5000mAh with fast charging" },
      { label: "Connectivity", value: "5G, Wi-Fi 7, Bluetooth 5.4" },
      { label: "Operating System", value: "Android 16 with One UI" },
    ],
    features: [
      {
        title: "Trải nghiệm Galaxy AI",
        description:
          "Các công cụ AI thông minh hỗ trợ chỉnh sửa ảnh, tóm tắt ghi chú, dịch thuật và nâng cao năng suất.",
      },
      {
        title: "Camera chuyên nghiệp 200MP",
        description:
          "Chụp ảnh sắc nét, chi tiết cao với khả năng zoom nâng cao và xử lý thiếu sáng tốt hơn.",
      },
      {
        title: "Bút S Pen tiện lợi",
        description:
          "Bút S Pen tích hợp giúp ghi chú, phác thảo ý tưởng và chỉnh sửa tài liệu dễ dàng.",
      },
      {
        title: "Hiệu năng Ultra",
        description:
          "Bộ xử lý cao cấp mang lại trải nghiệm chơi game mượt mà, đa nhiệm nhanh và tiết kiệm năng lượng.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "samsung-galaxy-a17",
    slug: "samsung-galaxy-a17",
    name: "Samsung Galaxy A17",
    shortDescription:
      "Điện thoại Galaxy giá dễ tiếp cận với màn hình lớn, pin lâu và hiệu năng ổn định.",
    description:
      "Samsung Galaxy A17 phù hợp cho người dùng cần một chiếc smartphone đáng tin cậy để lướt web, nhắn tin, giải trí và chụp ảnh hằng ngày với mức giá hợp lý.",
    brandId: "samsung",
    category: "smartphones",
    price: 5690000,
    originalPrice: 6990000,
    rating: 4.5,
    reviewCount: 1320,
    image: "/Image/product/samsung-galaxy-a17.jpg",
    gallery: ["/Image/product/samsung-galaxy-a17-2.webp"],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "6.6-inch FHD+ display" },
      { label: "Processor", value: "Efficient octa-core processor" },
      { label: "Camera", value: "50MP Main Camera" },
      { label: "Battery", value: "5000mAh battery" },
      { label: "Storage", value: "128GB storage" },
      { label: "Operating System", value: "Android 16 with One UI" },
    ],
    features: [
      {
        title: "Màn hình lớn",
        description:
          "Thoải mái xem video, lướt mạng xã hội và duyệt web trên màn hình FHD+ rộng rãi.",
      },
      {
        title: "Pin dùng cả ngày",
        description:
          "Viên pin 5000mAh đáp ứng tốt nhu cầu sử dụng từ sáng đến tối.",
      },
      {
        title: "Camera chính 50MP",
        description:
          "Chụp ảnh hằng ngày rõ nét với camera chính có độ phân giải cao.",
      },
      {
        title: "Giá trị tốt",
        description:
          "Một chiếc Galaxy thực dụng với đầy đủ tính năng cần thiết ở mức giá hợp lý.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "samsung-galaxy-s26-5g",
    slug: "samsung-galaxy-s26-5g",
    name: "Samsung Galaxy S26 5G",
    shortDescription:
      "Mẫu Galaxy flagship nhỏ gọn với Galaxy AI, màn hình mượt và hiệu năng 5G mạnh mẽ.",
    description:
      "Samsung Galaxy S26 5G mang hiệu năng flagship vào một thiết kế gọn gàng, kết hợp màn hình AMOLED sáng đẹp, camera tiên tiến, công cụ Galaxy AI và kết nối 5G tốc độ cao.",
    brandId: "samsung",
    category: "smartphones",
    price: 22490000,
    originalPrice: 24990000,
    rating: 4.8,
    reviewCount: 2140,
    image: "/Image/product/samsung-galaxy-s26-5g.jpg",
    gallery: ["/Image/product/samsung-galaxy-s26-5g-2.webp"],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "6.3-inch Dynamic AMOLED 2X" },
      { label: "Processor", value: "Flagship Galaxy processor" },
      { label: "Camera", value: "50MP Main, Ultra Wide, Telephoto" },
      { label: "Battery", value: "All-day battery with fast charging" },
      { label: "Connectivity", value: "5G, Wi-Fi 7, Bluetooth 5.4" },
      { label: "Operating System", value: "Android 16 with One UI" },
    ],
    features: [
      {
        title: "Công cụ Galaxy AI",
        description:
          "Hỗ trợ dịch thuật, tìm kiếm, chỉnh sửa ảnh và nâng cao năng suất làm việc.",
      },
      {
        title: "Camera flagship",
        description:
          "Ghi lại ảnh sắc nét và video mượt mà với hệ thống ba camera linh hoạt.",
      },
      {
        title: "Màn hình AMOLED mượt",
        description:
          "Màn hình sáng, màu sắc sống động giúp thao tác cuộn, xem phim và chơi game mượt mà hơn.",
      },
      {
        title: "Hiệu năng 5G nhanh",
        description:
          "Tải xuống nhanh, chơi game online ổn định và xem nội dung trực tuyến mượt mà.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "samsung-galaxy-a57-5g",
    slug: "samsung-galaxy-a57-5g",
    name: "Samsung Galaxy A57 5G",
    shortDescription:
      "Điện thoại 5G tầm trung với màn hình cao cấp, pin tốt và camera linh hoạt.",
    description:
      "Samsung Galaxy A57 5G là lựa chọn cân bằng cho người dùng muốn kết nối nhanh, màn hình AMOLED mượt, hiệu năng ổn định và camera đủ tốt cho nhu cầu hằng ngày mà không cần chi phí flagship.",
    brandId: "samsung",
    category: "smartphones",
    price: 12490000,
    originalPrice: 13690000,
    rating: 4.7,
    reviewCount: 1680,
    image: "/Image/product/samsung-galaxy-a57-5g.webp",
    gallery: ["/Image/product/samsung-galaxy-a57-5g-2.webp"],
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "6.7-inch Super AMOLED 120Hz" },
      { label: "Processor", value: "Efficient 5G octa-core processor" },
      { label: "Camera", value: "50MP Main, Ultra Wide, Macro" },
      { label: "Battery", value: "5000mAh with fast charging" },
      { label: "Connectivity", value: "5G, Wi-Fi, Bluetooth" },
      { label: "Operating System", value: "Android 16 with One UI" },
    ],
    features: [
      {
        title: "Kết nối 5G",
        description:
          "Xem phim, tải dữ liệu và lướt web nhanh hơn với hỗ trợ mạng 5G.",
      },
      {
        title: "Màn hình AMOLED 120Hz",
        description:
          "Trải nghiệm cuộn mượt hơn và màu sắc sống động trên màn hình AMOLED sáng đẹp.",
      },
      {
        title: "Camera đáng tin cậy",
        description:
          "Dễ dàng chụp ảnh thường ngày, ảnh góc rộng và cận cảnh chi tiết.",
      },
      {
        title: "Pin dùng cả ngày",
        description:
          "Viên pin 5000mAh cung cấp năng lượng ổn định cho công việc và giải trí.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "xiaomi-14t-pro",
    slug: "xiaomi-14t-pro",
    name: "Xiaomi 14T Pro",
    shortDescription:
      "Mẫu flagship hiệu năng cao với camera Leica chuyên nghiệp, sạc siêu nhanh và màn hình 144Hz cao cấp.",
    description:
      "Xiaomi 14T Pro được trang bị vi xử lý MediaTek Dimensity 9300+, hệ thống camera Leica cao cấp và công nghệ sạc HyperCharge 120W. Đây là lựa chọn lý tưởng cho người dùng yêu thích nhiếp ảnh, chơi game và hiệu năng hàng đầu.",
    brandId: "xiaomi",
    category: "smartphones",
    price: 19990000,
    originalPrice: 22490000,
    rating: 4.8,
    reviewCount: 2340,
    image: "/Image/product/xiaomi-14t-pro.png",
    gallery: ["/Image/product/xiaomi-14t-pro-2.webp"],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "6.67-inch AMOLED 144Hz" },
      { label: "Processor", value: "MediaTek Dimensity 9300+" },
      { label: "Camera", value: "50MP Main, 50MP Telephoto, 12MP Ultra Wide" },
      { label: "Battery", value: "5000mAh with 120W HyperCharge" },
      { label: "Storage", value: "12GB RAM + 512GB UFS 4.0" },
      { label: "Operating System", value: "Android 14 HyperOS" },
    ],
    features: [
      {
        title: "Camera Leica chuyên nghiệp",
        description:
          "Hệ thống camera Leica mang lại màu sắc chân thực, khả năng chụp chân dung và ảnh đêm ấn tượng.",
      },
      {
        title: "Sạc HyperCharge 120W",
        description:
          "Sạc đầy pin chỉ trong thời gian ngắn, giúp bạn luôn sẵn sàng cho cả ngày sử dụng.",
      },
      {
        title: "Hiệu năng Dimensity 9300+",
        description:
          "Xử lý mượt mà mọi tác vụ từ chơi game đồ họa cao đến chỉnh sửa video chuyên nghiệp.",
      },
      {
        title: "Màn hình AMOLED 144Hz",
        description:
          "Mang lại trải nghiệm cuộn, chơi game và xem phim cực kỳ mượt mà và sống động.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "xiaomi-17t-pro",
    slug: "xiaomi-17t-pro",
    name: "Xiaomi 17T Pro",
    shortDescription:
      "Flagship mới nhất của Xiaomi với camera Leica telephoto 5x, pin 7000mAh và hiệu năng đỉnh cao.",
    description:
      "Xiaomi 17T Pro hướng đến người dùng yêu thích hiệu năng mạnh mẽ, thời lượng pin vượt trội và khả năng nhiếp ảnh chuyên nghiệp với hệ thống camera Leica mới nhất.",
    brandId: "xiaomi",
    category: "smartphones",
    price: 24990000,
    originalPrice: 27490000,
    rating: 4.9,
    reviewCount: 1280,
    image: "/Image/product/xiaomi-17t-pro.jpg",
    gallery: ["/Image/product/xiaomi-17t-pro-2.webp"],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: false,
    specifications: [
      { label: "Display", value: "6.83-inch AMOLED 144Hz" },
      { label: "Processor", value: "MediaTek Dimensity 9500" },
      {
        label: "Camera",
        value: "50MP Main, 50MP Leica 5x Telephoto, 12MP Ultra Wide",
      },
      { label: "Battery", value: "7000mAh with 100W HyperCharge" },
      { label: "Storage", value: "12GB RAM + 512GB UFS 4.1" },
      { label: "Operating System", value: "Android 16 HyperOS" },
    ],
    features: [
      {
        title: "Camera Leica Telephoto 5x",
        description:
          "Ống kính Leica zoom quang học 5x cho khả năng chụp chân dung và ảnh từ xa cực kỳ ấn tượng.",
      },
      {
        title: "Pin 7000mAh thế hệ mới",
        description:
          "Dung lượng pin lớn cho thời gian sử dụng lên đến hai ngày với công nghệ pin silicon-carbon.",
      },
      {
        title: "Dimensity 9500 mạnh mẽ",
        description:
          "Con chip flagship mới nhất mang lại hiệu năng vượt trội cho gaming và AI.",
      },
      {
        title: "Màn hình Vision Care 144Hz",
        description:
          "Màn hình AMOLED cao cấp với tần số quét 144Hz và công nghệ bảo vệ mắt thế hệ mới.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "huawei-mate-x7",
    slug: "huawei-mate-x7",
    name: "Huawei Mate X7",
    shortDescription:
      "Điện thoại gập cao cấp với màn hình kép OLED, camera XMAGE chuyên nghiệp và thiết kế siêu mỏng.",
    description:
      "Huawei Mate X7 là mẫu điện thoại màn hình gập cao cấp mới nhất của Huawei với thiết kế siêu mỏng, màn hình OLED LTPO kép và hệ thống camera XMAGE hàng đầu. Thiết bị hướng đến người dùng yêu thích công nghệ màn hình gập, đa nhiệm và nhiếp ảnh chuyên nghiệp.",
    brandId: "huawei",
    category: "smartphones",
    price: 62490000,
    originalPrice: 67490000,
    rating: 4.9,
    reviewCount: 860,
    image: "/Image/product/huawei-mate-x7.jpg",
    gallery: ["/Image/product/huawei-mate-x7-2.webp"],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    specifications: [
      {
        label: "Display",
        value: "8.0-inch Foldable LTPO OLED + 6.49-inch Cover OLED",
      },
      { label: "Processor", value: "Kirin 9030 Pro" },
      {
        label: "Camera",
        value: "50MP Main, 40MP Ultra Wide, 50MP Telephoto Macro",
      },
      { label: "Battery", value: "5600mAh with 66W Fast Charging" },
      { label: "Storage", value: "16GB RAM + 512GB Storage" },
      { label: "Operating System", value: "EMUI 15 / HarmonyOS" },
    ],
    features: [
      {
        title: "Thiết kế màn hình gập siêu mỏng",
        description:
          "Thiết kế chỉ khoảng 4.5mm khi mở ra, mang đến trải nghiệm cầm nắm cao cấp và hiện đại.",
      },
      {
        title: "Màn hình LTPO OLED kép",
        description:
          "Màn hình ngoài 6.49 inch và màn hình chính 8 inch đều hỗ trợ tần số quét thích ứng 120Hz.",
      },
      {
        title: "Hệ thống camera XMAGE",
        description:
          "Camera chính khẩu độ biến thiên cùng ống kính tele và góc siêu rộng cho khả năng chụp ảnh hàng đầu.",
      },
      {
        title: "Khả năng đa nhiệm vượt trội",
        description:
          "Tận dụng màn hình lớn để làm việc với nhiều ứng dụng cùng lúc như trên máy tính bảng.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "huawei-p60-pro",
    slug: "huawei-p60-pro",
    name: "Huawei P60 Pro",
    shortDescription:
      "Flagship nhiếp ảnh với camera XMAGE khẩu độ biến thiên và thiết kế cong bốn cạnh cao cấp.",
    description:
      "Huawei P60 Pro là mẫu flagship nổi bật của Huawei với hệ thống camera XMAGE mạnh mẽ, thiết kế sang trọng và khả năng chụp ảnh hàng đầu trong nhiều điều kiện ánh sáng khác nhau.",
    brandId: "huawei",
    category: "smartphones",
    price: 24990000,
    originalPrice: 27490000,
    rating: 4.8,
    reviewCount: 2140,
    image: "/Image/product/huawei-p60-pro.jpg",
    gallery: ["/Image/product/huawei-p60-pro-2.webp"],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    specifications: [
      { label: "Display", value: "6.67-inch LTPO OLED 120Hz" },
      { label: "Processor", value: "Snapdragon 8+ Gen 1 4G" },
      { label: "Camera", value: "48MP Main, 48MP Telephoto, 13MP Ultra Wide" },
      { label: "Battery", value: "4815mAh with 88W Fast Charging" },
      { label: "Storage", value: "12GB RAM + 512GB Storage" },
      { label: "Operating System", value: "EMUI 13.1" },
    ],
    features: [
      {
        title: "Camera khẩu độ biến thiên",
        description:
          "Khẩu độ vật lý thay đổi giúp tối ưu chất lượng ảnh trong cả điều kiện thiếu sáng và ngoài trời.",
      },
      {
        title: "Công nghệ Huawei XMAGE",
        description:
          "Mang đến màu sắc tự nhiên, chi tiết cao và khả năng chụp chân dung ấn tượng.",
      },
      {
        title: "Màn hình LTPO OLED 120Hz",
        description:
          "Hiển thị sắc nét với khả năng thay đổi tần số quét thông minh giúp tiết kiệm pin.",
      },
      {
        title: "Thiết kế cao cấp",
        description:
          "Thiết kế cong bốn cạnh sang trọng kết hợp khả năng chống nước và chống bụi chuẩn IP68.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "airpods-4",
    slug: "airpods-4",
    name: "Tai nghe Bluetooth Apple AirPods 4",
    shortDescription:
      "Tai nghe không dây thế hệ mới với chip H2, âm thanh không gian và khả năng kết nối liền mạch với hệ sinh thái Apple.",
    description:
      "AirPods 4 mang đến thiết kế mới thoải mái hơn khi đeo, chất lượng âm thanh được cải thiện đáng kể nhờ chip H2 và hỗ trợ âm thanh không gian cá nhân hóa. Đây là lựa chọn lý tưởng cho người dùng iPhone, iPad và MacBook muốn trải nghiệm kết nối nhanh chóng và ổn định.",
    brandId: "apple",
    category: "accessories",
    price: 3690000,
    originalPrice: 4490000,
    rating: 4.8,
    reviewCount: 12500,
    image: "/Image/product/airpods-4.webp",
    gallery: ["/Image/product/airpods-4-2.webp"],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      { label: "Chip", value: "Apple H2" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Battery", value: "Up to 30 hours with charging case" },
      { label: "Charging", value: "USB-C" },
      { label: "Water Resistance", value: "IP54" },
      { label: "Compatibility", value: "iPhone, iPad, Mac, Apple Watch" },
    ],
    features: [
      {
        title: "Chip Apple H2",
        description:
          "Mang lại chất lượng âm thanh tốt hơn, giảm tiếng ồn khi gọi điện và kết nối ổn định hơn.",
      },
      {
        title: "Âm thanh không gian",
        description:
          "Hỗ trợ Spatial Audio với khả năng theo dõi chuyển động đầu cho trải nghiệm sống động.",
      },
      {
        title: "Thiết kế mới thoải mái hơn",
        description:
          "Kiểu dáng được tinh chỉnh giúp đeo lâu vẫn dễ chịu và chắc chắn hơn.",
      },
      {
        title: "Kháng bụi và nước IP54",
        description:
          "Phù hợp cho việc tập luyện thể thao và sử dụng hằng ngày ngoài trời.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "airpods-pro-3-2025-type-c",
    slug: "airpods-pro-3-2025-type-c",
    name: "Tai nghe Bluetooth Apple AirPods Pro 3 2025 Type-C",
    shortDescription:
      "Tai nghe chống ồn cao cấp với chip H3, âm thanh chuyên nghiệp và hộp sạc USB-C mới.",
    description:
      "AirPods Pro 3 là thế hệ tai nghe cao cấp nhất của Apple với khả năng chống ồn chủ động mạnh mẽ, âm thanh chất lượng cao và nhiều tính năng thông minh dành riêng cho hệ sinh thái Apple.",
    brandId: "apple",
    category: "accessories",
    price: 6190000,
    originalPrice: 6990000,
    rating: 4.9,
    reviewCount: 5200,
    image: "/Image/product/airpods-pro-3-2025.webp",
    gallery: ["/Image/product/airpods-pro-3-2025-2.webp"],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: false,
    specifications: [
      { label: "Chip", value: "Apple H3" },
      { label: "Connectivity", value: "Bluetooth 5.4" },
      { label: "Battery", value: "Up to 36 hours with charging case" },
      { label: "Charging", value: "USB-C and Wireless Charging" },
      { label: "Water Resistance", value: "IP54" },
      { label: "Compatibility", value: "iPhone, iPad, Mac, Apple Watch" },
    ],
    features: [
      {
        title: "Chống ồn chủ động thế hệ mới",
        description:
          "Giảm tiếng ồn môi trường hiệu quả hơn, mang lại trải nghiệm nghe tập trung hơn.",
      },
      {
        title: "Âm thanh cao cấp",
        description:
          "Âm bass sâu hơn, âm trung rõ ràng và âm cao chi tiết hơn.",
      },
      {
        title: "Âm thanh không gian cá nhân hóa",
        description:
          "Tạo cảm giác âm thanh đa chiều như đang ở trong rạp chiếu phim.",
      },
      {
        title: "Hộp sạc USB-C",
        description:
          "Hỗ trợ sạc nhanh và tương thích với hệ sinh thái thiết bị hiện đại.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "apple-earpods-lightning",
    slug: "apple-earpods-lightning",
    name: "Tai nghe Apple EarPods Lightning",
    shortDescription:
      "Tai nghe có dây chính hãng Apple với cổng Lightning và chất lượng âm thanh ổn định.",
    description:
      "EarPods Lightning là lựa chọn phù hợp cho người dùng iPhone muốn trải nghiệm âm thanh ổn định, độ trễ thấp và không cần sạc pin như tai nghe không dây.",
    brandId: "apple",
    category: "accessories",
    price: 490000,
    originalPrice: 590000,
    rating: 4.7,
    reviewCount: 21000,
    image: "/Image/product/apple-earpods-lightning.webp",
    gallery: ["/Image/product/apple-earpods-lightning-2.jpg"],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Connector", value: "Lightning" },
      { label: "Microphone", value: "Built-in microphone" },
      { label: "Controls", value: "Volume, Call, Media Control" },
      { label: "Compatibility", value: "iPhone and iPad with Lightning port" },
      { label: "Audio", value: "High-quality stereo sound" },
      { label: "Cable Length", value: "1.2m" },
    ],
    features: [
      {
        title: "Kết nối Lightning",
        description:
          "Cắm trực tiếp vào iPhone hoặc iPad mà không cần bộ chuyển đổi.",
      },
      {
        title: "Độ trễ cực thấp",
        description: "Phù hợp cho chơi game, xem phim và gọi điện trực tiếp.",
      },
      {
        title: "Micro tích hợp",
        description: "Hỗ trợ đàm thoại rõ ràng và sử dụng Siri nhanh chóng.",
      },
      {
        title: "Thiết kế EarPods quen thuộc",
        description:
          "Mang lại cảm giác đeo thoải mái và phù hợp với nhiều người dùng.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "sony-wh-1000xm6",
    slug: "sony-wh-1000xm6",
    name: "Tai nghe Bluetooth chụp tai Sony WH-1000XM6",
    shortDescription:
      "Tai nghe chống ồn cao cấp với công nghệ ANC hàng đầu, âm thanh Hi-Res và thời lượng pin lên đến 30 giờ.",
    description:
      "Sony WH-1000XM6 là thế hệ tai nghe chống ồn mới nhất của Sony, được trang bị bộ xử lý QN3 mới cùng hệ thống 12 microphone giúp nâng tầm khả năng chống ồn chủ động. Đây là lựa chọn lý tưởng cho người dùng yêu thích âm nhạc, làm việc và du lịch thường xuyên.",
    brandId: "sony",
    category: "accessories",
    price: 9990000,
    originalPrice: 11190000,
    rating: 4.9,
    reviewCount: 4800,
    image: "/Image/product/sony-wh-1000xm6.jpg",
    gallery: ["/Image/product/sony-wh-1000xm6-2.webp"],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      { label: "Driver", value: "30mm Dynamic Driver" },
      { label: "Connectivity", value: "Bluetooth 5.3, Multipoint" },
      { label: "Battery", value: "Up to 30 hours with ANC" },
      { label: "Charging", value: "USB-C Fast Charging" },
      { label: "Audio Codec", value: "SBC, AAC, LDAC, LC3" },
      { label: "Weight", value: "254g" },
    ],
    features: [
      {
        title: "Chống ồn hàng đầu ngành",
        description:
          "Bộ xử lý QN3 kết hợp cùng 12 microphone mang lại khả năng chống ồn vượt trội trong mọi môi trường.",
      },
      {
        title: "Âm thanh Hi-Res Audio",
        description:
          "Hỗ trợ LDAC và DSEE Extreme giúp tái tạo âm thanh chi tiết và sống động hơn.",
      },
      {
        title: "Pin lên đến 30 giờ",
        description:
          "Thoải mái sử dụng cả ngày dài với thời lượng pin ấn tượng ngay cả khi bật chống ồn.",
      },
      {
        title: "Thiết kế gập linh hoạt",
        description:
          "Tai nghe có thể gập gọn, dễ dàng mang theo khi đi làm hoặc du lịch.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "sony-wf-1000xm6",
    slug: "sony-wf-1000xm6",
    name: "Tai nghe Sony không dây chống ồn WF-1000XM6",
    shortDescription:
      "Tai nghe True Wireless cao cấp với chống ồn chủ động, âm thanh Hi-Res và thiết kế nhỏ gọn.",
    description:
      "Sony WF-1000XM6 mang đến trải nghiệm âm thanh cao cấp trong một thiết kế nhỏ gọn. Với khả năng chống ồn chủ động thế hệ mới và hỗ trợ âm thanh độ phân giải cao, đây là lựa chọn hàng đầu cho người dùng yêu cầu chất lượng âm thanh và tính di động.",
    brandId: "sony",
    category: "accessories",
    price: 7490000,
    originalPrice: 8690000,
    rating: 4.8,
    reviewCount: 2100,
    image: "/Image/product/sony-wf-1000xm6.webp",
    gallery: ["/Image/product/sony-wf-1000xm6-2.webp"],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    specifications: [
      { label: "Driver", value: "Dynamic Driver X" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Battery", value: "Up to 12 hours, 36 hours with case" },
      { label: "Charging", value: "USB-C and Wireless Charging" },
      { label: "Water Resistance", value: "IPX4" },
      { label: "Audio Codec", value: "SBC, AAC, LDAC, LC3" },
    ],
    features: [
      {
        title: "Chống ồn chủ động thông minh",
        description:
          "Tự động điều chỉnh mức chống ồn phù hợp với môi trường xung quanh để mang lại trải nghiệm nghe tối ưu.",
      },
      {
        title: "Âm thanh độ phân giải cao",
        description:
          "Hỗ trợ LDAC và công nghệ xử lý âm thanh tiên tiến giúp tái tạo âm nhạc chi tiết hơn.",
      },
      {
        title: "Thiết kế nhỏ gọn và thoải mái",
        description:
          "Phù hợp cho việc sử dụng hằng ngày, tập luyện hoặc di chuyển liên tục.",
      },
      {
        title: "Thời lượng pin dài",
        description:
          "Nghe nhạc liên tục nhiều giờ và mở rộng đáng kể thời gian sử dụng với hộp sạc đi kèm.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "xiaomi-redmi-buds-6-play",
    slug: "xiaomi-redmi-buds-6-play",
    name: "Tai nghe Bluetooth True Wireless Xiaomi Redmi Buds 6 Play",
    shortDescription:
      "Tai nghe không dây nhỏ gọn với âm thanh mạnh mẽ, pin lên đến 36 giờ và công nghệ khử tiếng ồn AI khi đàm thoại.",
    description:
      "Redmi Buds 6 Play là lựa chọn lý tưởng cho người dùng cần một mẫu tai nghe giá tốt nhưng vẫn đảm bảo chất lượng âm thanh ổn định, thời lượng pin dài và kết nối nhanh chóng với điện thoại và máy tính bảng.",
    brandId: "xiaomi",
    category: "accessories",
    price: 390000,
    originalPrice: 490000,
    rating: 4.8,
    reviewCount: 15000,
    image: "/Image/product/xiaomi-redmi-buds-6-play.webp",
    gallery: ["/Image/product/xiaomi-redmi-buds-6-play-2.webp"],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: false,
    specifications: [
      { label: "Driver", value: "10mm Dynamic Driver" },
      { label: "Connectivity", value: "Bluetooth 5.4" },
      { label: "Battery", value: "Up to 36 hours with charging case" },
      { label: "Charging", value: "USB-C" },
      { label: "Water Resistance", value: "IPX4" },
      { label: "Weight", value: "3.6g per earbud" },
    ],
    features: [
      {
        title: "Driver động 10mm",
        description:
          "Mang lại âm bass mạnh mẽ và âm thanh cân bằng cho nhu cầu giải trí hằng ngày.",
      },
      {
        title: "Khử tiếng ồn AI khi gọi điện",
        description:
          "Giúp giọng nói rõ ràng hơn trong môi trường nhiều tiếng ồn xung quanh.",
      },
      {
        title: "Pin lên đến 36 giờ",
        description:
          "Sử dụng liên tục nhiều ngày với hộp sạc đi kèm mà không cần sạc thường xuyên.",
      },
      {
        title: "Bluetooth 5.4",
        description:
          "Kết nối ổn định hơn, độ trễ thấp hơn và tiết kiệm năng lượng hơn.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "xiaomi-redmi-buds-6",
    slug: "xiaomi-redmi-buds-6",
    name: "Tai nghe không dây Xiaomi Redmi Buds 6",
    shortDescription:
      "Tai nghe chống ồn chủ động với hệ thống driver kép, âm thanh Hi-Res và thời lượng pin lên đến 42 giờ.",
    description:
      "Redmi Buds 6 được trang bị công nghệ chống ồn chủ động Hybrid ANC lên đến 49dB cùng hệ thống driver kép cho chất lượng âm thanh vượt trội. Đây là lựa chọn phù hợp cho người dùng yêu cầu trải nghiệm nghe nhạc và đàm thoại cao cấp.",
    brandId: "xiaomi",
    category: "accessories",
    price: 1190000,
    originalPrice: 1490000,
    rating: 4.7,
    reviewCount: 1700,
    image: "/Image/product/xiaomi-redmi-buds-6.webp",
    gallery: ["/Image/product/xiaomi-redmi-buds-6-2.png"],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      {
        label: "Driver",
        value: "12.4mm Titanium + 5.5mm Piezoelectric Driver",
      },
      { label: "Connectivity", value: "Bluetooth 5.4" },
      { label: "Battery", value: "Up to 42 hours with charging case" },
      { label: "Charging", value: "USB-C" },
      { label: "Noise Cancellation", value: "49dB Hybrid ANC" },
      { label: "Audio Codec", value: "SBC, AAC, LC3" },
    ],
    features: [
      {
        title: "Chống ồn Hybrid ANC 49dB",
        description:
          "Giảm tới gần như toàn bộ tiếng ồn môi trường giúp tập trung hơn khi nghe nhạc hoặc làm việc.",
      },
      {
        title: "Hệ thống driver kép",
        description:
          "Driver titan 12.4mm kết hợp driver piezoelectric 5.5mm cho âm bass mạnh và âm cao chi tiết.",
      },
      {
        title: "Âm thanh không gian",
        description:
          "Mang lại trải nghiệm âm thanh 360 độ sống động khi xem phim và chơi game.",
      },
      {
        title: "Pin lên đến 42 giờ",
        description:
          "Đáp ứng nhu cầu sử dụng dài ngày với thời lượng pin ấn tượng cùng hộp sạc.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "huawei-freebuds-pro-5",
    slug: "huawei-freebuds-pro-5",
    name: "Tai nghe không dây Huawei FreeBuds Pro 5",
    shortDescription:
      "Tai nghe flagship của Huawei với chống ồn AI kép, âm thanh Hi-Res và khả năng truyền tải âm thanh lossless.",
    description:
      "Huawei FreeBuds Pro 5 mang đến trải nghiệm âm thanh cao cấp với hệ thống driver kép mới, công nghệ chống ồn thông minh Dual-Engine AI và khả năng truyền tải âm thanh chất lượng cao. Đây là lựa chọn lý tưởng cho người dùng yêu cầu chất lượng âm thanh, đàm thoại và khả năng chống ồn hàng đầu.",
    brandId: "huawei",
    category: "accessories",
    price: 4490000,
    originalPrice: 4990000,
    rating: 4.8,
    reviewCount: 396,
    image: "/Image/product/huawei-freebuds-pro-5.webp",
    gallery: ["/Image/product/huawei-freebuds-pro-5-2.png"],
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      {
        label: "Driver",
        value: "11mm Dual-Magnet Driver + Micro Planar Driver",
      },
      { label: "Connectivity", value: "Bluetooth 6.0" },
      { label: "Battery", value: "Up to 38 hours with charging case" },
      { label: "Charging", value: "USB-C and Wireless Charging" },
      { label: "Water Resistance", value: "IP57 (earbuds), IP54 (case)" },
      { label: "Audio Codec", value: "SBC, AAC, LDAC, L2HC 4.0" },
    ],
    features: [
      {
        title: "Chống ồn AI kép thế hệ mới",
        description:
          "Công nghệ Dual-Engine AI ANC tự động điều chỉnh mức chống ồn theo môi trường xung quanh để mang lại trải nghiệm nghe tối ưu.",
      },
      {
        title: "Hệ thống driver kép cao cấp",
        description:
          "Driver nam châm kép kết hợp màng loa micro planar giúp tái tạo âm bass mạnh mẽ và âm cao chi tiết.",
      },
      {
        title: "Âm thanh lossless 2.3 Mbps",
        description:
          "Hỗ trợ truyền tải âm thanh chất lượng cao với độ chi tiết vượt trội trên các thiết bị Huawei tương thích.",
      },
      {
        title: "Đàm thoại rõ ràng trong môi trường ồn",
        description:
          "Hệ thống microphone AI giúp lọc tiếng ồn và tiếng gió hiệu quả khi gọi điện.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "samsung-galaxy-buds-4",
    slug: "samsung-galaxy-buds-4",
    name: "Tai nghe Samsung Galaxy Buds 4",
    shortDescription:
      "Tai nghe không dây cao cấp với Galaxy AI, chống ồn chủ động thông minh và âm thanh Hi-Fi sống động.",
    description:
      "Samsung Galaxy Buds 4 mang đến trải nghiệm âm thanh thế hệ mới với công nghệ Galaxy AI, khả năng chống ồn chủ động thông minh và thiết kế nhỏ gọn, thoải mái khi đeo trong thời gian dài. Đây là lựa chọn lý tưởng cho người dùng hệ sinh thái Samsung Galaxy.",
    brandId: "samsung",
    category: "accessories",
    price: 4490000,
    originalPrice: 4990000,
    rating: 4.8,
    reviewCount: 2450,
    image: "/Image/product/samsung-galaxy-buds-4.webp",
    gallery: ["/Image/product/samsung-galaxy-buds-4-2.webp"],
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Driver", value: "Dual Dynamic Driver" },
      { label: "Connectivity", value: "Bluetooth 5.4" },
      { label: "Battery", value: "Up to 35 hours with charging case" },
      { label: "Charging", value: "USB-C and Wireless Charging" },
      { label: "Noise Cancellation", value: "Adaptive ANC" },
      { label: "Audio Codec", value: "SBC, AAC, SSC HiFi" },
    ],
    features: [
      {
        title: "Galaxy AI thông minh",
        description:
          "Hỗ trợ dịch trực tiếp, tối ưu giọng nói và cải thiện trải nghiệm sử dụng trong hệ sinh thái Galaxy.",
      },
      {
        title: "Chống ồn thích ứng",
        description:
          "Tự động điều chỉnh mức chống ồn dựa trên môi trường xung quanh để mang lại trải nghiệm nghe tốt nhất.",
      },
      {
        title: "Âm thanh Hi-Fi sống động",
        description:
          "Hệ thống driver kép mang lại âm bass sâu, âm trung rõ ràng và âm cao chi tiết.",
      },
      {
        title: "Kết nối liền mạch Galaxy",
        description:
          "Chuyển đổi nhanh giữa điện thoại, máy tính bảng và laptop Samsung Galaxy.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "samsung-galaxy-buds-core-anc",
    slug: "samsung-galaxy-buds-core-anc",
    name: "Tai nghe Bluetooth Samsung Galaxy Buds Core (ANC)",
    shortDescription:
      "Tai nghe chống ồn giá tốt với thời lượng pin dài và chất lượng đàm thoại rõ ràng.",
    description:
      "Samsung Galaxy Buds Core là mẫu tai nghe không dây hướng đến người dùng phổ thông với khả năng chống ồn chủ động, âm thanh cân bằng và thời lượng pin đủ dùng cho cả ngày làm việc và giải trí.",
    brandId: "samsung",
    category: "accessories",
    price: 1490000,
    originalPrice: 1990000,
    rating: 4.6,
    reviewCount: 1380,
    image: "/Image/product/samsung-galaxy-buds-core-anc.webp",
    gallery: ["/Image/product/samsung-galaxy-buds-core-anc-2.webp"],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      { label: "Driver", value: "10mm Dynamic Driver" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Battery", value: "Up to 30 hours with charging case" },
      { label: "Charging", value: "USB-C" },
      { label: "Noise Cancellation", value: "Active Noise Cancellation" },
      { label: "Water Resistance", value: "IP54" },
    ],
    features: [
      {
        title: "Chống ồn chủ động ANC",
        description:
          "Giảm tiếng ồn môi trường hiệu quả để tập trung hơn khi nghe nhạc hoặc học tập.",
      },
      {
        title: "Pin sử dụng cả ngày",
        description:
          "Thời lượng pin dài giúp bạn thoải mái sử dụng trong nhiều giờ liên tục.",
      },
      {
        title: "Đàm thoại rõ ràng",
        description:
          "Hệ thống microphone kép giúp nâng cao chất lượng cuộc gọi ngay cả trong môi trường ồn ào.",
      },
      {
        title: "Thiết kế nhỏ gọn",
        description:
          "Kiểu dáng nhẹ và vừa vặn giúp đeo thoải mái trong thời gian dài.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "apple-watch-series-11-42mm-gps-aluminum-sport-band-sm",
    slug: "apple-watch-series-11-42mm-gps-aluminum-sport-band-sm",
    name: "Apple Watch Series 11 42mm (GPS) Viền Nhôm Dây Cao Su Size S/M",
    shortDescription:
      "Đồng hồ thông minh thế hệ mới với màn hình Always-On Retina, theo dõi sức khỏe toàn diện và thời lượng pin cả ngày.",
    description:
      "Apple Watch Series 11 mang đến trải nghiệm theo dõi sức khỏe, luyện tập và kết nối thông minh vượt trội. Phiên bản 42mm với viền nhôm nhẹ, dây cao su Sport Band và khả năng theo dõi sức khỏe nâng cao là lựa chọn phù hợp cho người dùng yêu thích sự tiện lợi và phong cách năng động.",
    brandId: "apple",
    category: "wearables",
    price: 11190000,
    originalPrice: 12490000,
    rating: 4.9,
    reviewCount: 12000,
    image:
      "/Image/product/apple-watch-series-11-42mm-gps-aluminum-sport-band-sm.webp",
    gallery: [
      "/Image/product/apple-watch-series-11-42mm-gps-aluminum-sport-band-sm-2.webp",
    ],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "42mm LTPO OLED Always-On Retina Display" },
      { label: "Processor", value: "Apple S10 SiP" },
      { label: "Connectivity", value: "GPS, Bluetooth 5.3, Wi-Fi" },
      { label: "Battery", value: "Up to 24 hours" },
      { label: "Material", value: "Aluminum Case with Sport Band" },
      { label: "Operating System", value: "watchOS 12" },
    ],
    features: [
      {
        title: "Màn hình Always-On Retina",
        description:
          "Màn hình LTPO OLED luôn hiển thị với độ sáng lên tới 2000 nits giúp dễ dàng quan sát ngoài trời.",
      },
      {
        title: "Theo dõi sức khỏe toàn diện",
        description:
          "Hỗ trợ theo dõi nhịp tim, giấc ngủ, nhiệt độ cổ tay và nhiều chỉ số sức khỏe quan trọng khác.",
      },
      {
        title: "Pin sử dụng cả ngày",
        description:
          "Thời lượng pin lên đến 24 giờ đáp ứng tốt nhu cầu sử dụng hàng ngày.",
      },
      {
        title: "Thiết kế nhẹ và bền bỉ",
        description:
          "Khung nhôm cao cấp kết hợp dây Sport Band mang lại cảm giác thoải mái khi đeo lâu dài.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "apple-watch-ultra-3-49mm-5g-titanium-sport-band-sm",
    slug: "apple-watch-ultra-3-49mm-5g-titanium-sport-band-sm",
    name: "Apple Watch Ultra 3 49mm (5G) Viền Titan Dây Cao Su Size S/M",
    shortDescription:
      "Chiếc Apple Watch mạnh mẽ nhất dành cho thể thao, phiêu lưu và các hoạt động ngoài trời chuyên nghiệp.",
    description:
      "Apple Watch Ultra 3 được thiết kế dành cho vận động viên, người yêu thích khám phá và các hoạt động ngoài trời. Với khung titan 49mm, màn hình siêu sáng, GPS chính xác cao và kết nối 5G, đây là chiếc Apple Watch cao cấp nhất hiện nay.",
    brandId: "apple",
    category: "wearables",
    price: 24990000,
    originalPrice: 27490000,
    rating: 4.9,
    reviewCount: 3300,
    image:
      "/Image/product/apple-watch-ultra-3-49mm-5g-titanium-sport-band-sm.webp",
    gallery: [
      "/Image/product/apple-watch-ultra-3-49mm-5g-titanium-sport-band-sm-2.webp",
    ],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "49mm LTPO3 Always-On Retina Display" },
      { label: "Processor", value: "Apple S10 SiP" },
      {
        label: "Connectivity",
        value: "5G, GPS + Cellular, Bluetooth 5.3, Wi-Fi",
      },
      { label: "Battery", value: "Up to 72 hours in Low Power Mode" },
      { label: "Material", value: "Grade 5 Titanium with Sapphire Crystal" },
      { label: "Operating System", value: "watchOS 12" },
    ],
    features: [
      {
        title: "Thiết kế Titan siêu bền",
        description:
          "Khung titan cấp 5 kết hợp kính sapphire mang lại độ bền vượt trội trong môi trường khắc nghiệt.",
      },
      {
        title: "Màn hình siêu sáng 3000 nits",
        description:
          "Hiển thị rõ ràng ngay cả dưới ánh nắng mạnh hoặc trong điều kiện ngoài trời.",
      },
      {
        title: "Định vị và kết nối chuyên nghiệp",
        description:
          "Hỗ trợ GPS đa băng tần, kết nối Cellular và liên lạc vệ tinh cho các hoạt động khám phá.",
      },
      {
        title: "Thời lượng pin vượt trội",
        description:
          "Pin có thể kéo dài nhiều ngày, phù hợp cho các chuyến đi dài và hoạt động thể thao liên tục.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "garmin-forerunner-70",
    slug: "garmin-forerunner-70",
    name: "Đồng hồ thông minh Garmin Forerunner 70",
    shortDescription:
      "Đồng hồ GPS thông minh dành cho người chạy bộ với các tính năng luyện tập chuyên sâu và thời lượng pin ấn tượng.",
    description:
      "Garmin Forerunner 70 được thiết kế dành riêng cho người yêu thích chạy bộ và luyện tập thể thao. Thiết bị cung cấp khả năng theo dõi sức khỏe toàn diện, GPS chính xác cao và nhiều bài tập được cá nhân hóa giúp cải thiện hiệu suất luyện tập.",
    brandId: "garmin",
    category: "wearables",
    price: 8690000,
    originalPrice: 9990000,
    rating: 4.8,
    reviewCount: 1860,
    image: "/Image/product/garmin-forerunner-70.webp",
    gallery: ["/Image/product/garmin-forerunner-70-2.png"],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: false,
    specifications: [
      { label: "Display", value: "1.3-inch AMOLED Display" },
      { label: "Connectivity", value: "Bluetooth, GPS, GLONASS, Galileo" },
      { label: "Battery", value: "Up to 15 days smartwatch mode" },
      { label: "Water Resistance", value: "5 ATM" },
      { label: "Sensors", value: "Heart Rate, SpO2, Sleep Tracking" },
      { label: "Operating System", value: "Garmin OS" },
    ],
    features: [
      {
        title: "Huấn luyện chạy bộ thông minh",
        description:
          "Cung cấp các bài tập và kế hoạch luyện tập được cá nhân hóa theo mục tiêu của bạn.",
      },
      {
        title: "GPS đa băng tần chính xác",
        description:
          "Theo dõi quãng đường và vị trí chính xác hơn trong môi trường đô thị hoặc rừng núi.",
      },
      {
        title: "Theo dõi sức khỏe toàn diện",
        description:
          "Giám sát nhịp tim, giấc ngủ, mức độ căng thẳng và độ bão hòa oxy trong máu.",
      },
      {
        title: "Pin dài ngày",
        description:
          "Thời lượng pin lên đến 15 ngày ở chế độ đồng hồ thông minh.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "garmin-forerunner-55",
    slug: "garmin-forerunner-55",
    name: "Đồng hồ thông minh Garmin Forerunner 55",
    shortDescription:
      "Đồng hồ chạy bộ GPS nhỏ gọn với các tính năng huấn luyện và theo dõi sức khỏe cơ bản.",
    description:
      "Garmin Forerunner 55 là lựa chọn tuyệt vời cho người mới bắt đầu chạy bộ hoặc tập luyện thể thao. Thiết bị hỗ trợ GPS tích hợp, theo dõi sức khỏe và nhiều công cụ luyện tập hữu ích giúp bạn duy trì động lực mỗi ngày.",
    brandId: "garmin",
    category: "wearables",
    price: 4990000,
    originalPrice: 6190000,
    rating: 4.7,
    reviewCount: 5420,
    image: "/Image/product/garmin-forerunner-55.jpg",
    gallery: ["/Image/product/garmin-forerunner-55-2.jpg"],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "1.04-inch Color Display" },
      { label: "Connectivity", value: "Bluetooth, GPS, GLONASS, Galileo" },
      { label: "Battery", value: "Up to 14 days smartwatch mode" },
      { label: "Water Resistance", value: "5 ATM" },
      { label: "Sensors", value: "Heart Rate, Sleep Tracking" },
      { label: "Operating System", value: "Garmin OS" },
    ],
    features: [
      {
        title: "Huấn luyện hàng ngày",
        description:
          "Đề xuất bài tập phù hợp dựa trên lịch sử luyện tập và thể trạng của bạn.",
      },
      {
        title: "GPS tích hợp",
        description:
          "Theo dõi chính xác tốc độ, khoảng cách và lộ trình chạy mà không cần điện thoại.",
      },
      {
        title: "Theo dõi sức khỏe 24/7",
        description:
          "Giám sát nhịp tim, mức năng lượng cơ thể và chất lượng giấc ngủ.",
      },
      {
        title: "Thiết kế nhẹ và thoải mái",
        description:
          "Trọng lượng nhẹ giúp đeo dễ chịu trong suốt quá trình tập luyện và sinh hoạt hằng ngày.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "huawei-band-10",
    slug: "huawei-band-10",
    name: "Vòng đeo tay thông minh Huawei Band 10",
    shortDescription:
      "Vòng đeo tay thông minh mỏng nhẹ với khả năng theo dõi sức khỏe toàn diện và thời lượng pin lên đến 14 ngày.",
    description:
      "Huawei Band 10 là lựa chọn lý tưởng cho người dùng muốn theo dõi sức khỏe và luyện tập hằng ngày với mức giá hợp lý. Thiết bị sở hữu màn hình AMOLED sắc nét, trọng lượng nhẹ và hàng loạt tính năng theo dõi sức khỏe thông minh.",
    brandId: "huawei",
    category: "wearables",
    price: 890000,
    originalPrice: 990000,
    rating: 4.8,
    reviewCount: 28000,
    image: "/Image/product/huawei-band-10.webp",
    gallery: ["/Image/product/huawei-band-10-2.png"],
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    specifications: [
      { label: "Display", value: "1.47-inch AMOLED Display" },
      { label: "Connectivity", value: "Bluetooth 5.0" },
      { label: "Battery", value: "Up to 14 days battery life" },
      { label: "Water Resistance", value: "5 ATM" },
      {
        label: "Sensors",
        value: "Heart Rate, SpO2, Sleep Tracking, Stress Monitoring",
      },
      { label: "Compatibility", value: "Android and iOS" },
    ],
    features: [
      {
        title: "Thiết kế siêu nhẹ",
        description:
          "Trọng lượng chỉ khoảng 15g giúp đeo thoải mái suốt cả ngày mà gần như không cảm nhận được.",
      },
      {
        title: "Theo dõi sức khỏe 24/7",
        description:
          "Theo dõi nhịp tim, nồng độ oxy trong máu, giấc ngủ và mức độ căng thẳng liên tục.",
      },
      {
        title: "Pin lên đến 14 ngày",
        description:
          "Thoải mái sử dụng trong nhiều ngày mà không cần sạc thường xuyên.",
      },
      {
        title: "Hơn 100 chế độ luyện tập",
        description:
          "Hỗ trợ theo dõi đa dạng hoạt động thể thao từ chạy bộ đến bơi lội.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "huawei-watch-fit-5-pro",
    slug: "huawei-watch-fit-5-pro",
    name: "Đồng hồ thông minh Huawei Watch Fit 5 Pro",
    shortDescription:
      "Đồng hồ thông minh cao cấp với màn hình LTPO AMOLED siêu sáng, GPS chính xác và các tính năng sức khỏe chuyên sâu.",
    description:
      "Huawei Watch Fit 5 Pro được thiết kế dành cho người dùng yêu thích thể thao và theo dõi sức khỏe chuyên nghiệp. Thiết bị sở hữu thiết kế cao cấp, màn hình siêu sáng và hệ thống cảm biến sức khỏe thế hệ mới.",
    brandId: "huawei",
    category: "wearables",
    price: 6190000,
    originalPrice: 6990000,
    rating: 4.8,
    reviewCount: 1500,
    image: "/Image/product/huawei-watch-fit-5-pro.webp",
    gallery: ["/Image/product/huawei-watch-fit-5-pro-2.webp"],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "1.92-inch LTPO AMOLED Display" },
      { label: "Connectivity", value: "Bluetooth, GPS, NFC" },
      { label: "Battery", value: "Up to 10 days battery life" },
      { label: "Water Resistance", value: "5 ATM + IP68" },
      { label: "Sensors", value: "Heart Rate, ECG, SpO2, Sleep Tracking" },
      { label: "Operating System", value: "HarmonyOS" },
    ],
    features: [
      {
        title: "Màn hình LTPO AMOLED 3000 nits",
        description:
          "Hiển thị rõ ràng ngay cả dưới ánh nắng mạnh với độ sáng lên tới 3000 nits.",
      },
      {
        title: "Theo dõi sức khỏe chuyên sâu",
        description:
          "Hỗ trợ ECG, theo dõi giấc ngủ, nhịp tim, SpO2 và nhiều chỉ số sức khỏe nâng cao.",
      },
      {
        title: "GPS chính xác cao",
        description:
          "Hệ thống định vị thế hệ mới giúp theo dõi quãng đường và hoạt động ngoài trời chính xác hơn.",
      },
      {
        title: "Thiết kế cao cấp",
        description:
          "Khung nhôm cao cấp kết hợp mặt kính sapphire mang lại độ bền và vẻ ngoài sang trọng.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "oppo-find-x9s",
    slug: "oppo-find-x9s",
    name: "OPPO Find X9s",
    shortDescription:
      "Flagship nhỏ gọn với camera Hasselblad, pin siêu lớn và hiệu năng hàng đầu.",
    description:
      "OPPO Find X9s được thiết kế dành cho người dùng yêu thích nhiếp ảnh di động và hiệu năng mạnh mẽ. Máy sở hữu hệ thống camera Hasselblad chuyên nghiệp, chip Dimensity 9500s mới nhất cùng viên pin dung lượng lớn nhưng vẫn giữ được thiết kế mỏng nhẹ cao cấp.",
    brandId: "oppo",
    category: "smartphones",
    price: 24990000,
    originalPrice: 27490000,
    rating: 4.9,
    reviewCount: 193,
    image: "/Image/product/oppo-find-x9s.jpg",
    gallery: ["/Image/product/oppo-find-x9s-2.jpg"],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    specifications: [
      { label: "Display", value: "6.59-inch AMOLED 120Hz" },
      { label: "Processor", value: "MediaTek Dimensity 9500s" },
      { label: "Camera", value: "50MP Main, 50MP Ultra Wide, 50MP Telephoto" },
      { label: "Battery", value: "7025mAh with 80W SUPERVOOC" },
      { label: "Storage", value: "12GB RAM + 512GB Storage" },
      { label: "Operating System", value: "Android 16 with ColorOS 16" },
    ],
    features: [
      {
        title: "Camera Hasselblad chuyên nghiệp",
        description:
          "Hệ thống ba camera 50MP đồng phát triển cùng Hasselblad mang lại màu sắc chân thực và khả năng chụp chân dung ấn tượng.",
      },
      {
        title: "Pin dung lượng cực lớn",
        description:
          "Viên pin 7025mAh cho thời lượng sử dụng kéo dài nhiều ngày với công nghệ pin silicon-carbon mới.",
      },
      {
        title: "Hiệu năng Dimensity 9500s",
        description:
          "Con chip flagship mới nhất mang lại trải nghiệm chơi game và đa nhiệm mượt mà.",
      },
      {
        title: "Quay video Dolby Vision 4K",
        description:
          "Hỗ trợ quay video 4K 60fps Dolby Vision với chất lượng hình ảnh chuyên nghiệp.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },

  {
    id: "oppo-reno15-f-5g",
    slug: "oppo-reno15-f-5g",
    name: "OPPO Reno15 F 5G",
    shortDescription:
      "Điện thoại 5G dành cho người yêu thích sáng tạo nội dung với camera selfie chất lượng cao và màn hình AMOLED 120Hz.",
    description:
      "OPPO Reno15 F 5G hướng đến người dùng trẻ yêu thích chụp ảnh, quay video và sáng tạo nội dung. Thiết bị sở hữu thiết kế thời trang, camera selfie độ phân giải cao cùng hiệu năng ổn định cho nhu cầu sử dụng hằng ngày.",
    brandId: "oppo",
    category: "smartphones",
    price: 9990000,
    originalPrice: 11190000,
    rating: 4.8,
    reviewCount: 545,
    image: "/Image/product/oppo-reno15-f-5g.jpg",
    gallery: ["/Image/product/oppo-reno15-f-5g-2.webp"],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    specifications: [
      { label: "Display", value: "6.57-inch AMOLED 120Hz" },
      { label: "Processor", value: "Qualcomm Snapdragon 6 Gen 1" },
      { label: "Camera", value: "50MP Main, 8MP Ultra Wide, 2MP Macro" },
      { label: "Front Camera", value: "50MP Selfie Camera" },
      { label: "Battery", value: "6500mAh with 80W SUPERVOOC" },
      { label: "Operating System", value: "Android 16 with ColorOS 16" },
    ],
    features: [
      {
        title: "Camera selfie 50MP",
        description:
          "Camera trước độ phân giải cao cho hình ảnh sắc nét và khả năng quay video chất lượng cao.",
      },
      {
        title: "Màn hình AMOLED 120Hz",
        description:
          "Mang lại trải nghiệm cuộn mượt mà và màu sắc sống động khi xem phim hoặc chơi game.",
      },
      {
        title: "Sạc nhanh 80W SUPERVOOC",
        description:
          "Rút ngắn đáng kể thời gian sạc để bạn nhanh chóng quay trở lại công việc và giải trí.",
      },
      {
        title: "Thiết kế thời trang",
        description:
          "Kiểu dáng mỏng nhẹ với nhiều tùy chọn màu sắc phù hợp với người dùng trẻ.",
      },
    ],
    createdAt: "2026-07-03T00:00:00Z",
    updatedAt: "2026-07-03T00:00:00Z",
  },
];
