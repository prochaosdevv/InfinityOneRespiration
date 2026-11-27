import type { CapnoDataTranslation } from '@/lib/capno-data'

// Vietnamese translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const vi: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Mô-đun Tính năng Nâng cao',
      tagline: 'Bao gồm nhiều tính năng hữu ích, kể cả tethering với người dùng khác.',
      paragraphs: [
        'Ngoài các tính năng tiêu chuẩn của Mô-đun Basic, Mô-đun Tính năng Nâng cao còn cung cấp nhiều tính năng phần mềm bổ sung, bao gồm thêm biểu đồ lịch sử đi kèm màn hình tín hiệu trực tiếp (ví dụ: số nhịp thở mỗi phút và chỉ số capnia), chồng nhiều tín hiệu lên cùng một biểu đồ (ví dụ: PCO₂ với HRV), phản hồi sinh học PetCO₂ động mạch ước tính (PaCO₂), các tùy chọn phản hồi sinh học trực quan thay thế (thay đổi màu tín hiệu và nền), tạo/lưu chuỗi tác vụ tự động (ví dụ: đường cơ sở, yếu tố gây căng thẳng, phục hồi), nhiều chỉ số kỹ thuật số trung bình hoặc trung vị phía trên biểu đồ trực tiếp (Thanh Tên), hiển thị kỹ thuật số các giá trị tín hiệu liên quan phía trên biểu đồ trực tiếp, ví dụ: số nhịp thở mỗi phút (Thanh Bổ sung), tùy chọn "xóa màn hình", các đơn vị đo tín hiệu thay thế (mmHg, kPa, %), định vị trục Y (bên trái hoặc bên phải biểu đồ), hiển thị đường lưới trên biểu đồ (CÓ/KHÔNG), các tùy chọn hiển thị tín hiệu (ví dụ: đường, cột), gán màu tín hiệu, điều khiển ẩn tín hiệu (BẬT, TẮT), các tùy chọn hiển thị ngưỡng (ví dụ: màu sắc và nền), lưu các tùy chọn màn hình khởi động mặc định thay thế, và tethering với các chủ sở hữu CapnoGO™ khác, nghĩa là lưu dữ liệu từ thiết bị của khách hàng vào tài khoản Cloud của người hành nghề.',
      ],
      requires: 'Tethering nghĩa là kết nối CapnoGO™ của bạn với CapnoGO™ của người khác. Yêu cầu Mô-đun Clients.',
    },
    cellphone: {
      name: 'Mô-đun Di động',
      tagline: 'Thực hành CapnoLearning ở bất cứ đâu.',
      paragraphs: [
        'Nhiều người dùng thích làm việc trên máy tính bảng và điện thoại di động hơn là trên máy tính. Làm việc trên máy tính cũng có thể bất tiện hoặc thậm chí không thể thực hiện được. Ứng dụng di động hoạt động với cả Android và iPhone, có thể tải xuống từ Apple App Store hoặc Play Store. Dữ liệu được lưu trữ trong Mô-đun Reports hoặc Mô-đun Management.',
        'Việc theo dõi thời gian thực, phản hồi sinh học và ghi dữ liệu của Mô-đun Di động bao gồm PCO₂ thô (đồ thị capnogram), PetCO₂, chỉ số capnia, số nhịp thở mỗi phút, cũng như dữ liệu sinh lý SpO₂ và HRV từ bên thứ ba (§chỉ khi có Mô-đun HRV§).',
        'Các tính năng của ứng dụng bao gồm luyện tập theo mẫu hô hấp, các quy trình kiểm tra (ví dụ: nhịp thở), các tùy chọn thử thách nhiệm vụ, ghi chú văn bản và âm thanh, chụp màn hình (ảnh chụp nhanh), điều khiển tín hiệu và ngưỡng (ví dụ: chức năng đóng băng), cài đặt phản hồi bằng giọng nói, số liệu kỹ thuật số (ví dụ: SpO₂), lựa chọn Client và Trainer (chỉ khi có Mô-đun Clients và Trainers), và chức năng tải dữ liệu lên từ CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Mô-đun Clients',
      tagline: 'Thu thập dữ liệu khách hàng, ghi chú văn bản, ghi chú âm thanh và ảnh chụp màn hình. Tạo báo cáo.',
      paragraphs: [
        'Những người hành nghề cung cấp dịch vụ đánh giá và học tập về hô hấp chắc chắn sẽ muốn thu thập dữ liệu buổi tập và tạo báo cáo buổi tập cho từng khách hàng cụ thể, hoặc đối với người dùng khác — gia đình, bạn bè và đồng nghiệp. Mô-đun này cung cấp khả năng đó. Nếu không có nó, bạn chỉ có thể ghi dữ liệu và lưu thông tin dưới một tên duy nhất (Self). Bạn có thể tạo và chỉnh sửa Hồ sơ Client, đồng thời lưu dữ liệu thô, ghi chú buổi tập, ảnh chụp màn hình và ghi chú âm thanh trong Mô-đun Reports của CapnoDatabase™. Bạn có thể chọn một Client đã có hoặc tạo Client mới trước hoặc sau khi vào màn hình trực tiếp. Bạn cũng có thể cung cấp cho Client của mình một tài khoản đăng nhập cơ sở dữ liệu riêng để xem dữ liệu và báo cáo của chính họ.',
      ],
    },
    basic: {
      name: 'Mô-đun Máy tính',
      tagline: 'Bao gồm phần mềm PC và Apple, đi kèm với tất cả các CapnoSystem.',
      paragraphs: [
        'Mô-đun Basic bao gồm các quy trình kiểm tra hô hấp, thử thách nhiệm vụ, hiển thị tín hiệu và lịch sử trực tiếp, công cụ quản lý hiển thị, công cụ quản lý màn hình, công cụ quản lý tín hiệu, luyện tập theo mẫu hô hấp, màn hình luyện tập phản hồi sinh học, chụp ảnh màn hình và biểu đồ (ảnh chụp nhanh), ghi chú văn bản trong buổi tập trực tiếp, ghi chú âm thanh trong buổi tập trực tiếp, lưu ghi chú và ảnh chụp nhanh vào thư mục trên màn hình chính (độc lập với việc ghi dữ liệu), phản hồi thính giác, phản hồi bằng giọng nói, giám sát nền (ví dụ: khi bạn đang làm việc trên máy tính), quản lý ngưỡng tín hiệu, chú thích biểu đồ trực tiếp, tích hợp cảm biến SpO₂ Bluetooth của bên thứ ba, tạo nhiều bản ghi dữ liệu trong các buổi tập đã ghi, và nhiều tính năng màn hình cùng hiển thị khác như đóng băng tín hiệu, trục X theo thời gian tuyệt đối so với thời gian đồng hồ, điều chỉnh cỡ chữ, và chuyển đổi giữa PetCO₂ và PaCO₂ ước tính.',
      ],
    },
    esports: {
      name: 'Mô-đun E-sports',
      tagline: 'Theo dõi hơi thở (CO₂) trong những khoảnh khắc thất bại và thành công khi chơi game.\nGhi lại thời gian phản ứng, thời gian tập trung và độ chính xác.',
      paragraphs: [
        'Mô-đun này tích hợp CapnoLearning® với các trò chơi E-sports chuyên nghiệp, bao gồm League of Legends, Counter-Strike 2 và Dota 2. Mô-đun theo dõi CO₂ theo thời gian thực trong khi chơi và xác định các thói quen thở được kích hoạt bởi các sự kiện cụ thể (ví dụ: mất điểm) làm suy giảm nghiêm trọng hô hấp — tức là thở quá mức dẫn đến hạ CO₂ máu (hypocapnia).',
        'Cụ thể, mô-đun đo lường tác động của tình trạng hạ CO₂ máu đối với thời gian phản ứng, thời gian tập trung và độ chính xác tại các thời điểm then chốt trong trò chơi. Sau đó, mô-đun cung cấp cho game thủ các công cụ và bài tập tự động để học cách loại bỏ các thói quen rối loạn chức năng, vô hiệu hóa các yếu tố kích hoạt thói quen, và thiết lập các thói quen mới giúp tối ưu hóa hô hấp và cải thiện hiệu suất.',
        'Ngoài các chỉ số hiệu suất nêu trên, mô-đun cũng có thể cải thiện trí nhớ ngắn hạn và khả năng ra quyết định chiến lược, cũng như giảm lo âu về hiệu suất và các cảm xúc bất lợi khác, ví dụ: sự tức giận do hạ CO₂ máu gây ra.',
      ],
      requires: 'LƯU Ý: Hệ thống CapnoGO™ E-sports cũng bao gồm một phiên bản khóa của Mô-đun Basic; việc sử dụng các Mô-đun bổ sung yêu cầu mua phiên bản mở khóa của Mô-đun Basic (250,00 USD).',
    },
    groupwork: {
      name: 'Mô-đun Groupwork',
      tagline: 'Làm việc đồng thời với tối đa sáu thiết bị CapnoGO,\nbao gồm cả HRV, trong môi trường hội thảo.',
      paragraphs: [
        'Nhiều người hành nghề làm việc với khách hàng theo hình thức nhóm. Trong một số nhóm, các thành viên chia sẻ sinh lý hô hấp cá nhân của mình với nhau và học hỏi lẫn nhau dưới sự hướng dẫn của người hành nghề, ví dụ: nhóm phụ nữ mang thai. Trong các nhóm khác, người hành nghề theo dõi sinh lý của các thành viên khi họ đối mặt với cùng một thử thách hoặc thực hiện cùng một hoạt động, ví dụ: nhân viên cứu hộ và vận động viên. Mô-đun này hỗ trợ quan sát trực tiếp hành vi hô hấp và HRV cho tối đa sáu đối tượng cùng một lúc. Các báo cáo làm việc nhóm độc đáo, bao gồm báo cáo kỹ thuật số và đồ họa, sau đó sẽ có sẵn trong CapnoDatabase™ (Mô-đun Management).',
      ],
      requires: 'Mô-đun này yêu cầu Mô-đun Clients và Management.',
    },
    hrv: {
      name: 'Mô-đun HRV',
      tagline: 'Kết nối CapnoSoftware và Mô-đun Di động của bạn với các thiết bị HRV của bên thứ ba.\nTích hợp HRV trực tiếp với sinh lý hô hấp trực tiếp và báo cáo dữ liệu.',
      paragraphs: [
        'Mọi người trên toàn thế giới đang thực hiện luyện tập HRV, trong đó luyện tập hô hấp là một phần quan trọng, nhằm quản lý căng thẳng và cảm xúc. Mô-đun HRV nhập dữ liệu ECG hoặc PPG từ các nhà sản xuất cảm biến Bluetooth của bên thứ ba, ví dụ: dây đeo Polar (có sẵn trên Amazon), và mở rộng khả năng của CapnoSoftware™ để bao gồm luyện tập phản hồi sinh học HRV toàn diện kết hợp với CapnoLearning®.',
        'Mô-đun này tích hợp các ứng dụng cá nhân và chuyên nghiệp của luyện tập HRV với việc theo dõi PCO₂ trên máy tính, máy tính bảng và điện thoại di động. Các biểu đồ bao gồm nhịp tim theo thời gian thực từng nhịp, biên độ loạn nhịp xoang hô hấp (RSA), lịch sử tín hiệu (truyền trực tiếp giá trị trung bình hoặc trung vị), thời gian khoảng R-R (tachogram), đồ họa FFT (phân tích phổ), các dải tần số riêng lẻ (VLF, LF và HF), và các chỉ số kích hoạt, trương lực phó giao cảm và dự trữ phó giao cảm.',
        'Các màn hình bao gồm nhiều biểu đồ của cùng các tín hiệu này cùng với sinh lý hô hấp, ví dụ: PCO₂ thô và PetCO₂. Ứng dụng Mô-đun Di động cung cấp phiên bản đơn giản hóa của những nội dung trên.',
      ],
      requires: 'Mô-đun này yêu cầu các thiết bị HRV Bluetooth của bên thứ ba, ví dụ: dây đeo Polar (H9 và H10).',
    },
    management: {
      name: 'Mô-đun Management',
      tagline: 'Cung cấp các chức năng quản lý hành nghề toàn diện\nđể cung cấp dịch vụ hô hấp.',
      paragraphs: [
        'Mô-đun Management thay thế Mô-đun Reports và khi kết hợp với các Mô-đun Clients, Trainers và Groupwork, cung cấp khả năng quản lý toàn diện con người, hoạt động và dữ liệu, bao gồm khách hàng, buổi tập, nhiều trainer, nhiều thiết bị, làm việc nhóm, theo dõi thực địa, cho thuê thiết bị, tethering với các thiết bị độc lập, biểu mẫu và việc điền chúng, tổng hợp báo cáo tự động và giao bài tập về nhà.',
        'Các trainer đồng nghiệp có thông tin đăng nhập riêng và có thể theo dõi khách hàng của chính họ, những người cũng có thể đăng nhập để xem dữ liệu buổi tập, báo cáo của người hành nghề và các biểu mẫu đã hoàn thành của họ. ADMIN (chủ sở hữu) có thể theo dõi tất cả trainer, thiết bị, khách hàng và buổi tập. Mô-đun này có thể truy cập được từ cả CapnoSoftware™ trên máy tính và Ứng dụng Di động.',
        'Có rất nhiều báo cáo buổi tập được cấu hình sẵn để lựa chọn, cả cá nhân và nhóm, có thể được cấu hình lại và lưu. Người hành nghề có thể chọn các bản ghi cụ thể và tự động tổng hợp chúng thành một báo cáo toàn diện duy nhất, ví dụ: ghi chú buổi tập và báo cáo, ảnh chụp nhanh buổi tập và báo cáo, biểu mẫu đã hoàn thành, dữ liệu số, biểu đồ và chú thích. Các công cụ tạo báo cáo CapnoDatabase™ trên Cloud CŨNG có thể được sử dụng để tạo các báo cáo tương tự với dữ liệu nằm ngoại tuyến trên máy tính thay vì trong tài khoản Cloud.',
      ],
    },
    muscles: {
      name: 'Mô-đun Cơ bắp (EMG)',
      tagline: 'Tích hợp CapnoSoftware với cảm biến EMG Bluetooth của bên thứ ba.\nQuan sát hoạt động cơ bắp trực tiếp trong quá trình CapnoLearning.',
      paragraphs: [
        'Hầu hết những người hành nghề phản hồi sinh học đều kết hợp luyện tập phản hồi sinh học cơ bắp (EMG, điện cơ đồ) trong khi thực hiện phản hồi sinh học hô hấp với khách hàng của họ. Mô-đun này nhập tối đa bốn tín hiệu EMG cùng lúc từ các nhà sản xuất cảm biến EMG Bluetooth của bên thứ ba.',
        'Mô-đun này mở rộng khả năng của CapnoSoftware™ để bao gồm luyện tập phản hồi sinh học EMG đa kênh, kết hợp với sinh lý hô hấp từ CapnoGO™ và sinh lý HRV từ Mô-đun HRV (nếu có). Mô-đun cung cấp màn hình phản hồi EMG đa biểu đồ, biểu đồ lịch sử EMG và biểu đồ luyện tập EMG trái-phải. Mô-đun cũng mở rộng CapnoDatabase™ để bao gồm báo cáo dữ liệu EMG kết hợp với sinh lý hô hấp (và HRV, nếu có).',
      ],
      requires: 'Cảm biến EMG phải được mua trực tiếp từ nhà sản xuất, ví dụ: ANR tại www.anrcorp.com.',
    },
    practicums: {
      name: 'Mô-đun Practicums',
      tagline: 'Các bài thực hành được giới thiệu trong sách CapnoLearning đã được tự động hóa\ncho việc học cá nhân và bài tập giao cho khách hàng.',
      paragraphs: [
        'Cuốn sách CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) mô tả 14 bài thực hành cho việc đánh giá thói quen hô hấp cả cá nhân và khách hàng, cũng như cho CapnoLearning®. Mô-đun Practicums mang các phiên bản tự động hóa của cả 14 bài thực hành đến CapnoSoftware™ cùng với hướng dẫn từng bước tự động và bảng câu hỏi sau khi thực hành. Do dữ liệu cả bài thực hành và bảng câu hỏi được thu thập qua nhiều buổi tập lặp lại, tiến độ (hoặc sự thiếu tiến độ) được trình bày ở cả định dạng kỹ thuật số và đồ họa.',
        'Có thể truy cập báo cáo cả trong chính phần mềm máy tính lẫn trong Mô-đun Reports và Management của CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Mô-đun Reports',
      tagline: 'Cung cấp báo cáo PDF cho tất cả các CapnoSystem.\nNếu có, Mô-đun Management sẽ thay thế Mô-đun Reports.',
      paragraphs: [
        'Mô-đun Reports bao gồm các báo cáo được cấu hình sẵn có thể tùy chỉnh, lưu dưới dạng tệp PDF và in ra; quyền truy cập vào ghi chú buổi tập, ghi chú âm thanh, ảnh chụp nhanh và bản ghi Zoom; nhiều điều khiển biểu đồ (ví dụ: chú thích, cuộn, thu phóng), xem và in bảng dữ liệu số, liên kết biểu đồ, xem nhiều bản ghi dữ liệu trong các buổi tập cụ thể và phát lại tín hiệu trực tiếp; cũng như ghi chú báo cáo và ảnh chụp nhanh dữ liệu đã ghi để đưa vào báo cáo PDF. Mô-đun này có thể truy cập được từ cả CapnoSoftware™ trên máy tính và ứng dụng di động.',
      ],
    },
    trainers: {
      name: 'Mô-đun Trainers',
      tagline: 'Liên kết người hành nghề và khách hàng của họ,\ntrở thành một phần của CapnoSystem của bạn.',
      paragraphs: [
        'Nhiều người hành nghề làm việc với đồng nghiệp trong cùng một tổ chức, những người có thể đang sử dụng cùng một thiết bị CapnoGO™ hoặc các thiết bị bổ sung thuộc sở hữu của cùng tổ chức đó.',
        'Mô-đun này cung cấp cho nhiều người hành nghề (Trainer) thông tin đăng nhập riêng vào cùng một tài khoản ADMIN (chủ sở hữu) để làm việc với khách hàng của chính họ. Điều này giúp việc theo dõi và xem xét công việc của các người hành nghề đồng nghiệp (trainer) với khách hàng của họ trở nên khả thi, tùy theo yêu cầu/mong muốn của ADMIN.',
      ],
      requires: 'Mô-đun Trainers yêu cầu cả Mô-đun Clients và Mô-đun Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Dành cho bất kỳ ai quan tâm đến hơi thở của chính mình\nnhận thức về hô hấp, tự khám phá và tự điều chỉnh.',
      includes: [
        'CapnoHeadset™ kèm một CapnoSensor™',
        'CapnoSoftware™, Mô-đun Máy tính (phần mềm Apple và/hoặc PC)',
        'CapnoDatabase™, Mô-đun Reports (kèm tài khoản Cloud)',
        'Một năm miễn phí Đăng ký Phần mềm & Cloud ($60,00 sau đó)',
      ],
      subscriptions: ['Đăng ký Phần mềm & Cloud hàng năm: $60,00 (miễn phí năm đầu tiên)'],
    },
    esports: {
      subtitle: 'Dành cho game thủ chuyên nghiệp và nghiêm túc\nCải thiện hiệu suất - thể chất, nhận thức và cảm xúc.',
      includes: [
        'CapnoHeadset™ kèm một CapnoSensor™',
        'CapnoSoftware™, Mô-đun Ứng dụng E-sports (phần mềm Apple và/hoặc PC)',
        'CapnoDatabase™, Mô-đun Reports (Tài khoản Cloud)',
        'Một năm miễn phí Đăng ký Phần mềm & Cloud ($60,00 sau đó)',
      ],
      subscriptions: ['Đăng ký Phần mềm & Cloud hàng năm: $60,00 (miễn phí năm đầu tiên)'],
      note: 'LƯU Ý: khách hàng E-sports mua các mô-đun bổ sung cũng phải mua Mô-đun Basic đã mở khóa.',
    },
    advanced: {
      name: 'Hệ thống CapnoGO™ Advanced',
      subtitle: 'Dành cho những người hành nghề độc lập cung cấp \ndịch vụ học tập hô hấp cho khách hàng.',
      includes: [
        'CapnoGO Basic kèm bốn Mô-đun bổ sung:',
        '— Mô-đun Tính năng Nâng cao (miễn phí)',
        '— Mô-đun Di động',
        '— Mô-đun Clients',
        '— Mô-đun Practicums',
      ],
      subscriptions: ['Đăng ký Phần mềm & Cloud hàng năm: $60,00 (miễn phí năm đầu tiên)'],
    },
    professional: {
      name: 'Hệ thống CapnoGO™ Professional',
      subtitle: 'Dành cho các doanh nghiệp cung cấp dịch vụ học tập hô hấp, \nđồng thời quản lý con người, hoạt động và công nghệ.',
      includes: [
        'CapnoGO Basic kèm bảy Mô-đun và dịch vụ bổ sung:',
        '— Mô-đun Tính năng Nâng cao (miễn phí)',
        '— Mô-đun Di động',
        '— Mô-đun Clients',
        '— Mô-đun HRV',
        '— Mô-đun Practicums',
        '— Mô-đun Management (Cơ sở dữ liệu)',
        '— Mô-đun Trainers',
        '— Bảo hành Mở rộng (hai năm và hư hỏng do tai nạn)',
      ],
      subscriptions: [
        'Đăng ký Phần mềm & Cloud hàng năm: $60,00 (miễn phí năm đầu tiên)',
        'Một năm miễn phí Hỗ trợ Kỹ thuật Trực tiếp — bốn lần hẹn (195,00 USD sau đó)',
      ],
    },
    group: {
      name: 'Hệ thống CapnoGO™ Group',
      subtitle: 'Dành cho việc quan sát đồng thời sinh lý hô hấp\ncủa nhiều người chơi trong các tương tác nhóm.',
      includes: [
        'Mỗi thiết bị bao gồm:',
        'CapnoHeadset™ kèm một CapnoSensor™',
        'CapnoSoftware™, Mô-đun Máy tính + CapnoDatabase™ Mô-đun Reports',
        'Bốn Mô-đun bổ sung, một trong số đó miễn phí:',
        '— Mô-đun Tính năng Nâng cao (miễn phí)',
        '— Mô-đun Clients',
        '— Mô-đun Group',
        '— Mô-đun Management',
      ],
      subscriptions: [
        'Đăng ký Phần mềm & Cloud hàng năm: $60,00 mỗi thiết bị (miễn phí năm đầu tiên)',
        '2 đến 6 thiết bị CapnoGO',
        '2 đến 6 cảm biến Bluetooth HRV (kèm Mô-đun HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Một hệ thống toàn diện để quản lý dịch vụ hô hấp nghe có vẻ lý tưởng đối với chúng tôi.',
    'Chúng tôi dự định sử dụng nhiều thiết bị trong doanh nghiệp của mình, ví dụ: tại một trung tâm thể hình.',
    'Sẽ có nhiều hơn một người hành nghề sử dụng CapnoGO™.',
    'Chúng tôi dự định thu thập dữ liệu tại thực địa, không chỉ tại chỗ.',
    'Khách hàng sẽ cần thông tin đăng nhập riêng để xem dữ liệu và báo cáo của họ.',
    'Chúng tôi dự định cho khách hàng thuê thiết bị CapnoGO™.',
    'Việc tùy chỉnh và tự động hóa báo cáo dữ liệu rất quan trọng đối với chúng tôi.',
    'Điều cần thiết là chúng tôi có thể tạo báo cáo dữ liệu ngoại tuyến, không chỉ trên Cloud.',
    'Các biểu mẫu phỏng vấn tích hợp sẵn cho khách hàng và trainer sẽ hữu ích cho chúng tôi.',
    'Chúng tôi sẽ sử dụng CapnoGO™ cho mục đích nghiên cứu.',
    'Công việc đa phương thức, tức là EMG và HRV, là nền tảng cơ bản cho các dịch vụ của chúng tôi.',
    'Làm việc nhóm với nhiều khách hàng và thiết bị phù hợp với mô hình dịch vụ của chúng tôi.',
  ],
}

export default vi
