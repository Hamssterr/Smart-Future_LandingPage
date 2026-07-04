import { News } from "@/types/news";

export const mockNews: News[] = [
  {
    id: "news-1",
    slug: "apple-intelligence-launch",
    title: "Apple Intelligence mở ra kỷ nguyên mới cho thiết bị cá nhân",
    shortDescription:
      "Hệ thống trí tuệ cá nhân giúp iPhone, iPad và Mac trở nên thông minh, riêng tư và hữu ích hơn.",
    image: "/Image/apple-intelligence.jpg",
    category: "product-launch",
    publishedAt: "2026-07-01T10:00:00Z",
    isLatest: true,
    content: `
      <p>Apple Intelligence đánh dấu một bước tiến lớn trong cách người dùng tương tác với thiết bị cá nhân. Thay vì chỉ thực hiện các thao tác đơn giản, thiết bị có thể hiểu ngữ cảnh, hỗ trợ viết nội dung, tóm tắt thông tin và đề xuất hành động phù hợp.</p>

      <h2>Trí tuệ cá nhân trên thiết bị</h2>
      <p>Điểm nổi bật của Apple Intelligence là khả năng xử lý nhiều tác vụ trực tiếp trên thiết bị, giúp tăng tốc độ phản hồi và bảo vệ quyền riêng tư của người dùng.</p>

      <blockquote>Apple Intelligence không chỉ làm thiết bị thông minh hơn, mà còn giúp trải nghiệm công nghệ trở nên tự nhiên và cá nhân hóa hơn.</blockquote>

      <p>Các tính năng đáng chú ý gồm:</p>
      <ul>
        <li>Hỗ trợ viết, chỉnh sửa và tóm tắt văn bản.</li>
        <li>Tìm kiếm hình ảnh, tài liệu và thông tin nhanh hơn.</li>
        <li>Tích hợp sâu với hệ sinh thái iPhone, iPad và Mac.</li>
      </ul>

      <p>Trong tương lai, các thiết bị cá nhân sẽ không chỉ là công cụ, mà còn trở thành trợ lý thông minh hỗ trợ người dùng trong công việc, học tập và cuộc sống hằng ngày.</p>
    `,
  },
  {
    id: "news-2",
    slug: "summer-sale-2026",
    title: "Summer Sale 2026: Ưu đãi lên đến 40% cho thiết bị Smart Home",
    shortDescription:
      "Cơ hội nâng cấp không gian sống với các thiết bị nhà thông minh, phụ kiện và sản phẩm công nghệ hiện đại.",
    image: "/Image/my-sony.webp",
    category: "promotion",
    publishedAt: "2026-06-28T08:00:00Z",
    isPromotion: true,
    content: `
      <p>Chương trình Summer Sale 2026 mang đến nhiều ưu đãi hấp dẫn cho các dòng thiết bị nhà thông minh, phụ kiện công nghệ và sản phẩm hỗ trợ cuộc sống hiện đại.</p>

      <h2>Nâng cấp không gian sống thông minh</h2>
      <p>Người dùng có thể lựa chọn camera an ninh, loa thông minh, cảm biến, thiết bị điều khiển ánh sáng và nhiều sản phẩm tiện ích khác với mức giá tốt hơn.</p>

      <blockquote>Đây là thời điểm phù hợp để bắt đầu xây dựng hệ sinh thái Smart Home cho gia đình.</blockquote>

      <p>Những nhóm sản phẩm nổi bật trong chương trình:</p>
      <ul>
        <li>Thiết bị nhà thông minh.</li>
        <li>Phụ kiện công nghệ.</li>
        <li>Thiết bị âm thanh và giải trí.</li>
        <li>Sản phẩm bảo mật gia đình.</li>
      </ul>

      <p>Ưu đãi có thể thay đổi theo từng thời điểm, vì vậy khách hàng nên liên hệ tư vấn để được hỗ trợ chọn sản phẩm phù hợp nhất.</p>
    `,
  },
  {
    id: "news-3",
    slug: "future-of-wearables",
    title: "Tương lai của thiết bị đeo: AI đang thay đổi theo dõi sức khỏe",
    shortDescription:
      "Smartwatch và vòng đeo thông minh ngày càng đóng vai trò quan trọng trong việc theo dõi sức khỏe cá nhân.",
    image: "/Image/smart-watch.webp",
    category: "technology",
    publishedAt: "2026-06-25T14:30:00Z",
    content: `
      <p>Thiết bị đeo thông minh đang phát triển mạnh mẽ nhờ sự kết hợp giữa cảm biến hiện đại và trí tuệ nhân tạo. Người dùng không chỉ xem giờ hay nhận thông báo, mà còn có thể theo dõi sức khỏe theo thời gian thực.</p>

      <h2>AI giúp dữ liệu sức khỏe dễ hiểu hơn</h2>
      <p>Thay vì chỉ hiển thị con số, các thiết bị mới có thể phân tích giấc ngủ, nhịp tim, mức độ vận động và đưa ra gợi ý phù hợp với thói quen của từng người.</p>

      <blockquote>Thiết bị đeo thông minh đang dần trở thành người bạn đồng hành trong việc xây dựng lối sống lành mạnh.</blockquote>

      <p>Các xu hướng nổi bật gồm:</p>
      <ul>
        <li>Theo dõi giấc ngủ chi tiết hơn.</li>
        <li>Phân tích nhịp tim và mức độ căng thẳng.</li>
        <li>Gợi ý luyện tập cá nhân hóa.</li>
        <li>Kết nối dữ liệu với điện thoại và ứng dụng sức khỏe.</li>
      </ul>

      <p>Trong thời gian tới, smartwatch và smart band sẽ tiếp tục trở nên nhỏ gọn, chính xác và hữu ích hơn trong đời sống hằng ngày.</p>
    `,
  },
  {
    id: "news-4",
    slug: "ultimate-smart-home-guide",
    title: "Hướng dẫn thiết lập hệ sinh thái Smart Home cho người mới bắt đầu",
    shortDescription:
      "Những bước cơ bản giúp bạn xây dựng không gian sống thông minh, tiện lợi và dễ sử dụng.",
    image: "/Image/my-sony-2.webp",
    category: "guide",
    publishedAt: "2026-06-20T09:15:00Z",
    content: `
      <p>Smart Home không còn là khái niệm xa lạ. Chỉ với một vài thiết bị cơ bản, người dùng đã có thể tự động hóa nhiều hoạt động trong gia đình.</p>

      <h2>Bắt đầu từ nhu cầu thực tế</h2>
      <p>Trước khi mua thiết bị, bạn nên xác định nhu cầu chính: điều khiển ánh sáng, tăng cường an ninh, tiết kiệm điện hay nâng cao trải nghiệm giải trí.</p>

      <blockquote>Một hệ sinh thái Smart Home tốt không nhất thiết phải phức tạp, mà cần phù hợp với thói quen sử dụng của gia đình.</blockquote>

      <p>Các bước gợi ý:</p>
      <ul>
        <li>Chọn nền tảng chính như Apple Home, Google Home hoặc Alexa.</li>
        <li>Bắt đầu với đèn thông minh, ổ cắm thông minh hoặc camera.</li>
        <li>Ưu tiên thiết bị dễ cài đặt và có ứng dụng hỗ trợ tốt.</li>
        <li>Mở rộng dần theo nhu cầu sử dụng.</li>
      </ul>

      <p>Việc xây dựng Smart Home nên được thực hiện từng bước để đảm bảo ổn định, dễ quản lý và tối ưu chi phí.</p>
    `,
  },
  {
    id: "news-5",
    slug: "best-noise-cancelling-headphones",
    title: "Cách chọn tai nghe chống ồn phù hợp cho học tập và làm việc",
    shortDescription:
      "Tai nghe chống ồn giúp tập trung tốt hơn trong môi trường ồn ào, đặc biệt khi học online hoặc làm việc từ xa.",
    image: "/Image/headphone.webp",
    category: "guide",
    publishedAt: "2026-06-18T11:00:00Z",
    content: `
      <p>Tai nghe chống ồn ngày càng phổ biến nhờ khả năng giảm tiếng ồn môi trường, giúp người dùng tập trung hơn khi học tập, làm việc hoặc di chuyển.</p>

      <h2>Những yếu tố cần quan tâm</h2>
      <p>Khi chọn tai nghe, bạn nên xem xét chất lượng chống ồn, độ thoải mái khi đeo lâu, thời lượng pin và khả năng kết nối với nhiều thiết bị.</p>

      <blockquote>Một chiếc tai nghe tốt không chỉ có âm thanh hay, mà còn phải phù hợp với thói quen sử dụng hằng ngày.</blockquote>

      <ul>
        <li>Chọn tai nghe chụp tai nếu cần đeo lâu.</li>
        <li>Chọn tai nghe true wireless nếu ưu tiên sự gọn nhẹ.</li>
        <li>Ưu tiên sản phẩm có micro tốt nếu thường xuyên gọi video.</li>
        <li>Kiểm tra thời lượng pin và khả năng sạc nhanh.</li>
      </ul>

      <p>Các thương hiệu như Sony, Apple, Samsung và Xiaomi đều có nhiều lựa chọn phù hợp với từng phân khúc giá.</p>
    `,
  },
  {
    id: "news-6",
    slug: "smartwatch-buying-guide",
    title:
      "Nên mua smartwatch nào cho nhu cầu sức khỏe, thể thao và công việc?",
    shortDescription:
      "Smartwatch hiện nay không chỉ để xem giờ mà còn hỗ trợ theo dõi sức khỏe, thông báo và luyện tập.",
    image: "/Image/smart-watch.webp",
    category: "guide",
    publishedAt: "2026-06-15T15:20:00Z",
    content: `
      <p>Smartwatch là một trong những thiết bị công nghệ được nhiều người lựa chọn nhờ tính tiện lợi và khả năng hỗ trợ sức khỏe cá nhân.</p>

      <h2>Chọn smartwatch theo hệ sinh thái</h2>
      <p>Nếu bạn dùng iPhone, Apple Watch là lựa chọn tối ưu nhờ khả năng đồng bộ sâu. Nếu dùng Android, các dòng Galaxy Watch, Garmin hoặc Xiaomi Watch có thể phù hợp hơn.</p>

      <blockquote>Chiếc smartwatch phù hợp nhất là chiếc đáp ứng đúng nhu cầu sử dụng, không nhất thiết phải là mẫu đắt nhất.</blockquote>

      <ul>
        <li>Người tập thể thao nên ưu tiên GPS và đo nhịp tim chính xác.</li>
        <li>Người làm việc nhiều nên ưu tiên thông báo, pin và độ thoải mái.</li>
        <li>Người quan tâm sức khỏe nên chọn mẫu có theo dõi giấc ngủ tốt.</li>
        <li>Người thích du lịch nên cân nhắc độ bền và chống nước.</li>
      </ul>

      <p>Trước khi mua, bạn nên xác định rõ nhu cầu chính để chọn thiết bị có mức giá hợp lý.</p>
    `,
  },
  {
    id: "news-7",
    slug: "ai-devices-modern-life",
    title: "Thiết bị AI đang thay đổi cuộc sống hiện đại như thế nào?",
    shortDescription:
      "Từ điện thoại, loa thông minh đến thiết bị gia đình, AI đang giúp công nghệ trở nên gần gũi và hữu ích hơn.",
    image: "/Image/hero-section.png",
    category: "technology",
    publishedAt: "2026-06-12T13:45:00Z",
    content: `
      <p>AI đang xuất hiện trong ngày càng nhiều thiết bị công nghệ, từ điện thoại, laptop, loa thông minh cho đến camera an ninh và thiết bị gia dụng.</p>

      <h2>Công nghệ trở nên chủ động hơn</h2>
      <p>Thay vì chờ người dùng thao tác, thiết bị AI có thể học thói quen, đưa ra đề xuất và tự động hóa một số tác vụ thường ngày.</p>

      <blockquote>AI giúp thiết bị không chỉ thông minh hơn, mà còn hiểu người dùng tốt hơn.</blockquote>

      <ul>
        <li>Điện thoại tối ưu ảnh chụp và hiệu năng.</li>
        <li>Loa thông minh hỗ trợ điều khiển nhà thông minh.</li>
        <li>Camera nhận diện chuyển động và cảnh báo thông minh.</li>
        <li>Laptop hỗ trợ xử lý nội dung và làm việc hiệu quả hơn.</li>
      </ul>

      <p>Trong tương lai, AI sẽ tiếp tục là yếu tố quan trọng tạo nên sự khác biệt giữa các sản phẩm công nghệ.</p>
    `,
  },
  {
    id: "news-8",
    slug: "warranty-service-important",
    title: "Vì sao dịch vụ bảo hành quan trọng khi mua thiết bị công nghệ?",
    shortDescription:
      "Một sản phẩm tốt cần đi kèm chính sách bảo hành rõ ràng và dịch vụ hậu mãi đáng tin cậy.",
    image: "/Image/contact.jpg",
    category: "guide",
    publishedAt: "2026-06-10T10:10:00Z",
    content: `
      <p>Khi mua thiết bị công nghệ, nhiều người thường chú ý đến cấu hình, thiết kế và giá bán. Tuy nhiên, dịch vụ bảo hành cũng là yếu tố rất quan trọng.</p>

      <h2>Bảo hành giúp người dùng yên tâm hơn</h2>
      <p>Một chính sách bảo hành rõ ràng giúp khách hàng được hỗ trợ khi thiết bị gặp lỗi kỹ thuật hoặc cần kiểm tra sau thời gian sử dụng.</p>

      <blockquote>Trải nghiệm mua hàng không kết thúc sau khi thanh toán, mà còn tiếp tục ở dịch vụ hậu mãi.</blockquote>

      <ul>
        <li>Giúp xử lý lỗi sản phẩm nhanh chóng.</li>
        <li>Giảm rủi ro chi phí sửa chữa ngoài ý muốn.</li>
        <li>Tăng độ tin cậy khi mua sản phẩm giá trị cao.</li>
        <li>Đảm bảo linh kiện và quy trình kiểm tra rõ ràng.</li>
      </ul>

      <p>Vì vậy, người dùng nên lựa chọn đơn vị bán hàng có chính sách bảo hành minh bạch và đội ngũ hỗ trợ chuyên nghiệp.</p>
    `,
  },
];
