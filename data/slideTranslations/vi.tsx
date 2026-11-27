import type { SlideData } from '../slides'

// Vietnamese slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const vi: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> có thiết kế bắt mắt. Đây là thiết bị học tập nâng cao hiệu suất với vẻ ngoài và chức năng tương xứng. Thiết bị nhẹ (28g) và thoải mái. Đeo vừa vào tai và ôm quanh phía sau đầu.</p>
        <p>Thiết bị kết nối với <strong className="text-brand">CapnoSensor™</strong> có thể tháo lắp dễ dàng (cảm biến CO₂ siêu nhỏ với vi điện tử) kẹp thoải mái vào mũi. Cả hai cùng truyền dữ liệu theo thời gian thực để hiển thị và phân tích ngay lập tức trên máy tính, máy tính bảng và điện thoại di động, đồng thời <em><strong>thu thập và lưu trữ dữ liệu độc lập với các thiết bị bên ngoài để tải lên sau này.</strong></em> CapnoSensor™ này kết nối với CapnoHeadset™ bằng dây dẹt, hẹp, linh hoạt và hơi trong suốt thông qua nam châm, và có thể thay thế trong vài giây khi cần thiết hoặc mong muốn.</p>
        <p>Không có vật tư tiêu hao (ví dụ: ống thông mũi), nhưng bạn có thể thay thế CapnoSensor™ vì bất kỳ lý do gì vào bất cứ lúc nào, ví dụ như gán cho những người cụ thể. Các cảm biến này không yêu cầu hiệu chuẩn thủ công về 0. Nước và các hạt bụi không bao giờ là vấn đề. Không cần hiệu chuẩn CO₂; nếu nghi ngờ, chỉ cần thay thế CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ hoạt động trên máy tính PC và Apple. Mô-đun App của phần mềm hoạt động trên điện thoại di động (Android và iPhone) và máy tính bảng (bao gồm cả iPad).</p>
        <p>Như đã mô tả ở nơi khác, CapnoSoftware là phần mềm dạng mô-đun. Phần mềm bao gồm các <strong className="text-brand">MÔ-ĐUN</strong> ứng dụng tạo thành các hệ thống học tập về hô hấp, tức là <strong className="text-brand">CapnoSystem</strong>, mà người dùng có thể tùy chỉnh hoặc mua theo cấu hình được đề xuất dựa trên sở thích của họ.</p>
        <p>Bao gồm nhiều màn hình phản hồi tức thời, theo thời gian thực về sinh lý hô hấp, bao gồm PCO₂ thô, đồ họa capnogram, CO₂ cuối kỳ thở ra (PetCO₂), nhịp thở, chỉ số capnia (chỉ số thiếu hụt CO₂), thở hổn hển, nín thở và các nhịp thở bị gián đoạn.</p>
        <p><em><strong>Quản lý đồng thời tối đa sáu thiết bị CapnoHeadset™ và HRV độc lập</strong></em> để làm việc nhóm (với Mô-đun Groupwork).</p>
        <p><em><strong>Tự động kết nối với các thiết bị Bluetooth đeo được của bên thứ ba</strong></em> cho HRV, EMG và SpO₂, sau đó hiển thị, tích hợp và ghi lại tín hiệu đầu ra của chúng cùng với dữ liệu hô hấp CapnoGO™ trực tiếp và đã ghi.</p>
        <p><strong>TRỢ GIÚP:</strong> Đọc sách <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), xem nhiều video hướng dẫn có sẵn trong phần mềm, nghiên cứu hướng dẫn chi tiết, yêu cầu AI của chúng tôi trả lời về cách vận hành và các tính năng của phần mềm, và đăng ký các dịch vụ hỗ trợ phần mềm có tư vấn trực tiếp của chúng tôi.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ bao gồm hai hệ thống cơ sở dữ liệu đám mây toàn diện, tuân thủ HIPAA (loại trừ lẫn nhau):</p>
        <p><strong>(1) Mô-đun Report cơ bản, dùng để:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>xem báo cáo dữ liệu</li>
          <li>chỉnh sửa báo cáo dữ liệu</li>
          <li>tải xuống báo cáo</li>
          <li>in báo cáo dữ liệu</li>
        </ul>
        <p><strong>(2) Mô-đun Management toàn diện, dùng để:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>tạo, xem, tải xuống, tổng hợp và in báo cáo</li>
          <li>quản lý và theo dõi nhiều Trainer và Client của họ</li>
          <li>theo dõi nhiều thiết bị và chi tiết hoạt động cho thuê</li>
          <li>báo cáo dữ liệu làm việc nhóm</li>
          <li>điền, lưu, tải lên, tải xuống và in biểu mẫu phiên làm việc</li>
          <li>đăng nhập CLIENT độc lập để truy cập dữ liệu, báo cáo và biểu mẫu</li>
          <li>đăng nhập TRAINER độc lập để truy cập dữ liệu, báo cáo và biểu mẫu</li>
          <li>công cụ phân tích dữ liệu và tạo báo cáo ngoại tuyến</li>
          <li>nhiều tính năng chỉnh sửa báo cáo dữ liệu</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Mô-đun Cơ bản',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Bao gồm phần mềm cho PC và Apple, và đi kèm với tất cả các CapnoSystem.</p>
        <p>Mô-đun Cơ bản bao gồm các giao thức kiểm tra hô hấp, thử thách nhiệm vụ, hiển thị tín hiệu và lịch sử trực tiếp, công cụ quản lý hiển thị, công cụ quản lý màn hình, công cụ quản lý tín hiệu, luyện tập theo mẫu thở, màn hình luyện tập phản hồi sinh học, chụp hình ảnh màn hình và biểu đồ (ảnh chụp nhanh), ghi chú văn bản trong phiên trực tiếp, ghi chú âm thanh trong phiên trực tiếp, lưu ghi chú và ảnh chụp nhanh vào thư mục trên máy tính để bàn (độc lập với việc ghi dữ liệu), phản hồi thính giác, phản hồi bằng lời nói, giám sát nền (ví dụ: khi làm việc trên máy tính), quản lý ngưỡng tín hiệu, chú thích biểu đồ trực tiếp, tích hợp cảm biến SpO₂ Bluetooth của bên thứ ba, tạo nhiều bản ghi dữ liệu trong các phiên đã ghi, và nhiều tính năng màn hình và hiển thị khác như đóng băng tín hiệu, trục X theo thời gian tuyệt đối so với thời gian đồng hồ, điều chỉnh cỡ chữ và chuyển đổi giữa PetCO₂ và PaCO₂ ước tính.</p>
      </div>
    ),
  },
  13: {
    title: 'Mô-đun Tính năng Nâng cao',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Bao gồm nhiều tính năng hữu ích, bao gồm ghép nối (tethering) với người dùng khác.</p>
        <p>Ngoài các tính năng tiêu chuẩn của Mô-đun Cơ bản, Mô-đun Tính năng Nâng cao cung cấp nhiều tính năng phần mềm bổ sung, bao gồm thêm biểu đồ lịch sử kèm theo vào màn hình tín hiệu trực tiếp (ví dụ: nhịp thở mỗi phút và chỉ số capnia), chồng nhiều tín hiệu trên cùng một biểu đồ (ví dụ: PCO₂ với HRV), phản hồi sinh học PetCO₂ động mạch ước tính (PaCO₂), các tùy chọn phản hồi sinh học trực quan thay thế (thay đổi màu tín hiệu và nền), tạo/lưu các chuỗi nhiệm vụ tự động (ví dụ: đường cơ sở, yếu tố gây căng thẳng, phục hồi), nhiều màn hình kỹ thuật số về giá trị trung bình hoặc trung vị phía trên biểu đồ trực tiếp (Thanh Tên), trình bày kỹ thuật số các giá trị tín hiệu liên quan phía trên biểu đồ trực tiếp, ví dụ: nhịp thở mỗi phút (Thanh Hệ quả), tùy chọn "xóa màn hình", các đơn vị đo tín hiệu thay thế (mmHg, kPa, %), định vị trục Y (bên trái hoặc bên phải biểu đồ), hiển thị đường lưới trên biểu đồ (CÓ/KHÔNG), các tùy chọn hiển thị tín hiệu (ví dụ: đường thẳng, thanh), gán màu tín hiệu, kiểm soát ẩn tín hiệu (BẬT, TẮT), các tùy chọn hiển thị ngưỡng (ví dụ: màu sắc và nền), lưu các tùy chọn màn hình ban đầu mặc định thay thế, <strong>và ghép nối (tethering) với các chủ sở hữu CapnoGO™ khác</strong>, tức là lưu dữ liệu đến từ thiết bị của khách hàng vào tài khoản đám mây của chuyên viên.</p>
        <p className="italic font-semibold">Ghép nối (Tethering) có nghĩa là liên kết CapnoGO™ của bạn với CapnoGO™ của người khác. Yêu cầu Mô-đun Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Mô-đun Điện thoại Di động',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Thực hành CapnoLearning ngoài thực địa.</p>
        <p>Có nhiều người dùng thích làm việc trên máy tính bảng và điện thoại di động hơn là trên máy tính của họ. Làm việc trên máy tính cũng có thể bất tiện hoặc thậm chí là không thể. Ứng dụng điện thoại di động hoạt động với cả Android và iPhone và có thể tải xuống từ Apple App Store hoặc Play Store. Dữ liệu được lưu trữ trong Mô-đun Report hoặc Mô-đun Management.</p>
        <p>Giám sát theo thời gian thực, phản hồi sinh học và ghi dữ liệu của Mô-đun Điện thoại Di động bao gồm PCO₂ thô (capnogram), PetCO₂, chỉ số capnia, nhịp thở mỗi phút, và sinh lý SpO₂ và HRV của bên thứ ba <b>(chỉ với Mô-đun HRV)</b>.
        </p>
        <p>
           Các tính năng của ứng dụng bao gồm luyện tập theo mẫu thở, các giao thức kiểm tra (ví dụ: nhịp thở), các tùy chọn thử thách nhiệm vụ, ghi chú văn bản và âm thanh, chụp màn hình (ảnh chụp nhanh), điều khiển tín hiệu và ngưỡng (ví dụ: chức năng đóng băng), cài đặt phản hồi bằng lời nói, số liệu kỹ thuật số (ví dụ: SpO₂), lựa chọn Client và Trainer (chỉ với Mô-đun Clients và Trainers), và chức năng tải dữ liệu lên từ CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Mô-đun Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Thu thập dữ liệu khách hàng, ghi chú văn bản, ghi chú âm thanh và ảnh chụp nhanh. Tạo báo cáo.</p>
        <p>Các chuyên viên cung cấp dịch vụ đánh giá và học tập về hô hấp chắc chắn sẽ muốn thu thập dữ liệu phiên làm việc và tạo báo cáo phiên làm việc cho khách hàng cụ thể, hoặc trong trường hợp người dùng khác — gia đình, bạn bè và đồng nghiệp. Mô-đun này cung cấp khả năng này. Nếu không có nó, bạn chỉ có thể ghi dữ liệu và lưu thông tin dưới một tên duy nhất (Self).</p>
        <p>Bạn có thể tạo và chỉnh sửa Hồ sơ Client và lưu dữ liệu thô, ghi chú phiên làm việc, ảnh chụp màn hình và ghi chú âm thanh trong Mô-đun Report CapnoDatabase™ của bạn. Bạn có thể chọn một Client hiện có hoặc tạo một Client mới trước hoặc sau khi vào màn hình trực tiếp. Bạn cũng có thể cung cấp cho Client của mình một tài khoản đăng nhập cơ sở dữ liệu riêng để xem dữ liệu và báo cáo của chính họ.</p>
      </div>
    ),
  },
  16: {
    title: 'Mô-đun E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Theo dõi hô hấp (CO₂) tại những thời điểm thất bại và thành công khi chơi game. Ghi lại thời gian phản ứng, thời gian chú ý và độ chính xác.</p>
        <p>Mô-đun tích hợp CapnoLearning® với các trò chơi thể thao điện tử chuyên nghiệp, bao gồm <em>League of Legends</em>, <em>Counter-Strike 2</em> và <em>Dota 2</em>. Mô-đun theo dõi CO₂ theo thời gian thực trong khi chơi và xác định các thói quen thở được kích hoạt bởi các sự kiện cụ thể (ví dụ: mất điểm) làm ảnh hưởng nghiêm trọng đến hô hấp — tức là tăng thông khí dẫn đến giảm CO₂ máu.</p>
        <p>Cụ thể, mô-đun đo lường tác động của việc giảm CO₂ máu đối với thời gian phản ứng, thời gian chú ý và độ chính xác tại các điểm quan trọng trong trò chơi. Sau đó, mô-đun cung cấp cho game thủ các công cụ và bài tập tự động để học cách loại bỏ các thói quen rối loạn chức năng, vô hiệu hóa các yếu tố kích hoạt thói quen, và thiết lập các thói quen mới giúp tối ưu hóa hô hấp và cải thiện hiệu suất.</p>
        <p>Bên cạnh các phép đo hiệu suất được liệt kê ở trên, nó cũng có thể cải thiện trí nhớ ngắn hạn và ra quyết định chiến lược, cũng như giảm lo lắng về hiệu suất và các cảm xúc gây ảnh hưởng khác, ví dụ: tức giận do giảm CO₂ máu gây ra.</p>
        <p className="font-semibold italic text-gray-600">LƯU Ý: Hệ thống CapnoGO™ E-sports cũng bao gồm phiên bản khóa của Mô-đun Cơ bản; sử dụng các Mô-đun bổ sung yêu cầu mua phiên bản mở khóa của Mô-đun Cơ bản (250,00 đô la).</p>
      </div>
    ),
  },
  17: {
    title: 'Mô-đun Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Làm việc đồng thời với tối đa sáu thiết bị CapnoGO, bao gồm HRV, trong môi trường hội thảo.</p>
        <p>Nhiều chuyên viên làm việc với khách hàng trong các nhóm. Trong một số nhóm, các thành viên chia sẻ sinh lý hô hấp cá nhân của họ với nhau và học hỏi lẫn nhau dưới sự hướng dẫn của một chuyên viên, ví dụ: phụ nữ mang thai. Trong các nhóm khác, các chuyên viên giám sát sinh lý của các thành viên khi họ đối mặt với cùng một thử thách hoặc thực hiện cùng một hoạt động, ví dụ: nhân viên ứng cứu đầu tiên và vận động viên. Mô-đun này cho phép quan sát trực tiếp hành vi thở và HRV của tối đa sáu đối tượng cùng một lúc. Các báo cáo làm việc nhóm độc đáo, cả kỹ thuật số và đồ họa, sau đó có sẵn trong CapnoDatabase™ (Mô-đun Management).</p>
        <p className="italic font-semibold">Mô-đun này yêu cầu Mô-đun Clients và Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Mô-đun HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kết nối CapnoSoftware và Mô-đun Điện thoại Di động của bạn với các thiết bị HRV của bên thứ ba. Tích hợp HRV trực tiếp với sinh lý hô hấp trực tiếp và báo cáo dữ liệu.</p>
        <p>Mọi người trên toàn thế giới đang thực hiện luyện tập HRV, trong đó luyện tập hô hấp là một phần quan trọng, để quản lý căng thẳng và cảm xúc. Mô-đun HRV nhập dữ liệu ECG hoặc PPG từ các nhà sản xuất cảm biến Bluetooth của bên thứ ba, ví dụ: dây đai Polar (có sẵn trên Amazon), và mở rộng khả năng của CapnoSoftware™ để bao gồm luyện tập phản hồi sinh học HRV toàn diện kết hợp với CapnoLearning®.</p>
        <p>Nó tích hợp các ứng dụng cá nhân và chuyên nghiệp của luyện tập HRV với giám sát PCO₂ trên máy tính, máy tính bảng và điện thoại di động. Các biểu đồ bao gồm nhịp tim theo thời gian thực từng nhịp, biên độ loạn nhịp xoang hô hấp (RSA), lịch sử tín hiệu (truyền trực tiếp giá trị trung bình hoặc trung vị), thời gian khoảng R-R (tachogram), đồ họa FFT (phân tích phổ), các dải tần số riêng lẻ (VLF, LF và HF), và các chỉ số kích hoạt, trương lực phó giao cảm và dự trữ phó giao cảm.</p>
        <p>Màn hình bao gồm nhiều biểu đồ của các tín hiệu này cùng với sinh lý hô hấp, ví dụ: PCO₂ thô và PetCO₂. Ứng dụng Mô-đun Điện thoại Di động cung cấp phiên bản đơn giản hóa của những gì đã nêu trên.</p>
        <p className="italic font-semibold">Mô-đun này yêu cầu các thiết bị Bluetooth HRV của bên thứ ba, ví dụ: dây đai Polar (H9 và H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Mô-đun Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Cung cấp các chức năng quản lý hoạt động toàn diện để cung cấp dịch vụ hô hấp.</p>
        <p>Mô-đun Management thay thế Mô-đun Reports và khi kết hợp với các Mô-đun Client, Trainer và Groupwork sẽ cung cấp quản lý toàn diện về con người, hoạt động và dữ liệu, bao gồm khách hàng, phiên làm việc, nhiều Trainer, nhiều thiết bị, làm việc nhóm, theo dõi tại hiện trường, cho thuê thiết bị, ghép nối với các thiết bị độc lập, biểu mẫu và việc hoàn thành chúng, tổng hợp báo cáo tự động và giao bài tập về nhà.</p>
        <p>Các Trainer đồng nghiệp có tài khoản đăng nhập riêng của họ và có thể theo dõi khách hàng của chính họ, những người cũng có thể đăng nhập để xem dữ liệu phiên làm việc, báo cáo của chuyên viên và biểu mẫu đã hoàn thành của chính họ. ADMIN (chủ sở hữu) có thể theo dõi tất cả các Trainer, thiết bị, khách hàng và phiên làm việc. Mô-đun này có thể truy cập từ cả CapnoSoftware™ trên máy tính và Ứng dụng Điện thoại Di động.</p>
        <p>Có nhiều báo cáo phiên làm việc được cấu hình sẵn để lựa chọn, cả cá nhân và nhóm, có thể được cấu hình lại và lưu. Các chuyên viên có thể chọn các bản ghi cụ thể và tự động tổng hợp chúng thành một báo cáo toàn diện duy nhất, ví dụ: ghi chú phiên làm việc và báo cáo, ảnh chụp nhanh phiên làm việc và báo cáo, biểu mẫu đã hoàn thành, dữ liệu số, biểu đồ và chú thích.</p>
        <p>Các công cụ tạo báo cáo CapnoDatabase™ trên đám mây <strong>cũng có thể được sử dụng để tạo các báo cáo tương tự với dữ liệu nằm ngoại tuyến trên máy tính</strong> thay vì tài khoản đám mây.</p>
      </div>
    ),
  },
  20: {
    title: 'Mô-đun Cơ (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Tích hợp CapnoSoftware với cảm biến EMG Bluetooth của bên thứ ba. Quan sát hoạt động cơ trực tiếp trong khi luyện tập CapnoLearning.</p>
        <p>Hầu hết các chuyên viên phản hồi sinh học đều kết hợp luyện tập phản hồi sinh học cơ (EMG, điện cơ đồ) trong khi thực hiện phản hồi sinh học hô hấp với khách hàng của họ. Mô-đun này nhập tối đa bốn tín hiệu EMG cùng một lúc từ các nhà sản xuất cảm biến EMG Bluetooth của bên thứ ba.</p>
        <p>Mô-đun này mở rộng khả năng của CapnoSoftware™ để bao gồm luyện tập phản hồi sinh học EMG đa kênh, kết hợp với sinh lý hô hấp của CapnoGO™ và sinh lý HRV của Mô-đun HRV (nếu có). Nó cung cấp màn hình phản hồi EMG đa biểu đồ, biểu đồ lịch sử EMG và biểu đồ luyện tập EMG trái-phải. Mô-đun cũng mở rộng CapnoDatabase™ để bao gồm báo cáo dữ liệu EMG kết hợp với sinh lý hô hấp (và HRV, nếu có).</p>
        <p className="italic font-semibold">Cảm biến EMG phải được mua trực tiếp từ nhà sản xuất, ví dụ: ANR tại <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Mô-đun Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Các bài thực hành được trình bày trong sách CapnoLearning được tự động hóa để học tập cá nhân và bài tập về nhà cho khách hàng.</p>
        <p>Sách <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) mô tả 14 bài thực hành (practicums) cho cả đánh giá thói quen thở của bản thân và khách hàng, và cho CapnoLearning®. Mô-đun Practicums mang các phiên bản tự động của tất cả 14 bài thực hành đến CapnoSoftware™ cùng với hướng dẫn từng bước tự động và bảng câu hỏi sau bài thực hành. Khi dữ liệu của cả bài thực hành và bảng câu hỏi được thu thập qua các phiên làm việc lặp lại, tiến trình (hoặc thiếu tiến trình) được trình bày ở cả định dạng kỹ thuật số và đồ họa.</p>
        <p>Báo cáo có thể được truy cập cả trong chính phần mềm máy tính và trong Mô-đun Report và Management của CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Mô-đun Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Cung cấp báo cáo PDF cho tất cả các CapnoSystem. Nếu có, Mô-đun Management sẽ thay thế Mô-đun Reports.</p>
        <p>Mô-đun Reports bao gồm các báo cáo được cấu hình sẵn có thể tùy chỉnh, lưu dưới dạng tệp PDF và in ra; truy cập ghi chú phiên làm việc, ghi chú âm thanh, ảnh chụp nhanh và bản ghi Zoom; nhiều điều khiển biểu đồ (ví dụ: chú thích, cuộn, thu phóng), xem và in bảng dữ liệu số, liên kết biểu đồ, xem nhiều bản ghi dữ liệu trong các phiên làm việc cụ thể và phát lại tín hiệu trực tiếp; và ghi chú báo cáo và ảnh chụp nhanh dữ liệu đã ghi để đưa vào báo cáo PDF. Mô-đun này có thể truy cập từ cả CapnoSoftware™ trên máy tính và ứng dụng điện thoại di động.</p>
      </div>
    ),
  },
  23: {
    title: 'Mô-đun Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kết nối các chuyên viên và khách hàng của họ, những người trở thành một phần của CapnoSystem của bạn.</p>
        <p>Nhiều chuyên viên làm việc với đồng nghiệp trong cùng một tổ chức, những người có thể sử dụng cùng một thiết bị CapnoGO™ hoặc các thiết bị bổ sung thuộc sở hữu của cùng một tổ chức.</p>
        <p>Mô-đun này cung cấp cho nhiều chuyên viên (Trainer) tài khoản đăng nhập riêng của họ vào cùng một tài khoản ADMIN (chủ sở hữu) để làm việc với khách hàng của chính họ. Điều này giúp có thể theo dõi và xem xét công việc của các chuyên viên đồng nghiệp (Trainer) với khách hàng của họ, theo yêu cầu/mong muốn của ADMIN.</p>
        <p className="italic font-semibold">Mô-đun Trainers yêu cầu cả Mô-đun Clients và Mô-đun Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">dành cho bất kỳ ai quan tâm đến hơi thở của chính mình<br />nhận thức về bản thân, tự khám phá và tự điều chỉnh hô hấp</p>
        <div>
          <p className="font-bold underline mb-2">BAO GỒM:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ với một CapnoSensor™</li>
            <li>CapnoSoftware™, Mô-đun Computer (phần mềm Apple và/hoặc PC)</li>
            <li>CapnoDatabase™, Mô-đun Report (kèm tài khoản đám mây)</li>
            <li>Một năm đăng ký Phần mềm & Đám mây miễn phí</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Giá: $995.00</p> */}
          <p className="text-gray-500 text-xs">Đăng ký Phần mềm & Đám mây hàng năm: $60.00 (miễn phí năm đầu tiên)</p>
          <p className="text-gray-500 text-xs">(sửa đổi, cập nhật, tài khoản đám mây)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">dành cho game thủ chuyên nghiệp và nghiêm túc<br />Cải thiện hiệu suất - thể chất, nhận thức và cảm xúc</p>
        <div>
          <p className="font-bold underline mb-2">BAO GỒM:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ với một CapnoSensor™</li>
            <li>CapnoSoftware™, Mô-đun Ứng dụng E-sports (phần mềm Apple và/hoặc PC)</li>
            <li>CapnoDatabase™, Mô-đun Report (Tài khoản Đám mây)</li>
            <li>Một năm đăng ký Phần mềm & Đám mây miễn phí</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">LƯU Ý: khách hàng E-sports mua thêm mô-đun cũng phải mua Mô-đun Cơ bản đã mở khóa.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Giá: $995.00</p> */}
          <p className="text-gray-500 text-xs">Đăng ký Phần mềm & Đám mây hàng năm: $60.00 (miễn phí năm đầu tiên)</p>
          <p className="text-gray-500 text-xs">(sửa đổi, cập nhật, tài khoản đám mây)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Hệ thống Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">dành cho chuyên viên độc lập cung cấp<br />dịch vụ học tập về hô hấp cho khách hàng của họ</p>
        <div>
          <p className="font-bold underline mb-2">BAO GỒM:</p>
          <p>CapnoGO Basic kèm</p>
          <p className="font-bold italic mt-1">Bốn Mô-đun bổ sung</p>
          <ul className="space-y-1 mt-1">
            <li>Mô-đun Tính năng Nâng cao (miễn phí)</li>
            <li>Mô-đun Điện thoại Di động</li>
            <li>Mô-đun Clients</li>
            <li>Mô-đun Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Giá: $1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Hệ thống Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">dành cho các doanh nghiệp cung cấp dịch vụ học tập về hô hấp,<br />đồng thời quản lý con người, hoạt động và công nghệ</p>
        <div>
          <p className="font-bold underline mb-2">BAO GỒM:</p>
          <p>CapnoGO Basic kèm</p>
          <p className="font-bold italic mt-1">BẢY Mô-đun bổ sung kèm dịch vụ bổ sung</p>
          <ul className="space-y-1 mt-1">
            <li>Mô-đun Tính năng Nâng cao (miễn phí)</li>
            <li>Mô-đun Điện thoại Di động</li>
            <li>Mô-đun Clients</li>
            <li>Mô-đun HRV</li>
            <li>Mô-đun Practicums</li>
            <li>Mô-đun Management (Cơ sở dữ liệu)</li>
            <li>Mô-đun Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Bảo hành mở rộng (hai năm, bao gồm hư hỏng do tai nạn)</li>
            <li>Một năm Hỗ trợ Kỹ thuật Trực tiếp miễn phí - bốn cuộc hẹn (sau đó $195.00)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Giá: $2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Nên chọn CapnoSystem™ nào — Advanced hay Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional dành cho các chuyên viên, Trainer và nhà tư vấn cung cấp dịch vụ hô hấp như một phần không thể thiếu trong công việc kinh doanh của họ, ví dụ: tư vấn hiệu suất. Nếu <strong>bất kỳ số lượng nào</strong> trong các đặc điểm/chức năng sau đây đúng với bạn, chúng tôi khuyên bạn nên chọn CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Một hệ thống toàn diện để quản lý dịch vụ hô hấp nghe có vẻ lý tưởng với chúng tôi.',
            'Chúng tôi dự định sử dụng nhiều thiết bị trong hoạt động kinh doanh của mình, ví dụ: tại một trung tâm thể dục.',
            'Nhiều hơn một chuyên viên sẽ sử dụng CapnoGO™.',
            'Chúng tôi dự định thu thập dữ liệu tại hiện trường, không chỉ tại chỗ.',
            'Khách hàng sẽ cần tài khoản đăng nhập riêng để xem dữ liệu và báo cáo của họ.',
            'Chúng tôi dự định cho khách hàng thuê thiết bị CapnoGO™.',
            'Việc tùy chỉnh và tự động hóa báo cáo dữ liệu rất quan trọng với chúng tôi.',
            'Điều cần thiết là chúng tôi có thể tạo báo cáo dữ liệu ngoại tuyến, không chỉ trên đám mây.',
            'Biểu mẫu phỏng vấn tích hợp sẵn cho khách hàng và Trainer sẽ hữu ích cho chúng tôi.',
            'Chúng tôi sẽ sử dụng CapnoGO™ cho mục đích nghiên cứu.',
            'Công việc đa phương thức, tức là EMG và HRV, là nền tảng cho dịch vụ của chúng tôi.',
            'Làm việc nhóm với nhiều khách hàng và thiết bị phù hợp với mô hình dịch vụ của chúng tôi.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-brand flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  30: {
    title: 'CapnoGO™ Hệ thống Group',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">để quan sát đồng thời sinh lý hô hấp<br />của nhiều người chơi trong các tương tác nhóm</p>
        <div>
          <p className="font-bold underline mb-2">BAO GỒM:</p>
          <p>CapnoGO Basic kèm</p>
          <p className="font-bold italic mt-1">Bốn Mô-đun bổ sung</p>
          <ul className="space-y-1 mt-1">
            <li>Mô-đun Tính năng Nâng cao (miễn phí)</li>
            <li>Mô-đun Clients</li>
            <li>Mô-đun Group</li>
            <li>Mô-đun Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Giá: $1,745.00, cho mỗi CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">cho mỗi CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 đến 6 thiết bị CapnoGO</p>
          <p className="text-gray-500 text-xs">2 đến 6 cảm biến Bluetooth HRV (kèm Mô-đun HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Giới thiệu về CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor là một cảm biến siêu nhỏ dùng một lần. Nếu thiết bị của bạn không được hiệu chuẩn hoặc tín hiệu CO₂ đọc không chính xác, hãy vứt bỏ cảm biến và thay thế bằng cái khác.</p>
        <p><strong>Sử dụng cá nhân:</strong> Bạn có thể sử dụng một cảm biến duy nhất vô thời hạn cho mục đích sử dụng cá nhân. Bạn có thể làm sạch cảm biến bằng cồn isopropyl 70%. Sử dụng bình xịt để làm điều này. Làm theo hướng dẫn đi kèm với CapnoSensor™.</p>
        <p><strong>Sử dụng chuyên nghiệp:</strong> Giao CapnoSensor™ cho một khách hàng. Đảm bảo họ hiểu rằng nó chỉ dành cho việc sử dụng của riêng họ. Bao gồm chi phí trong phí dịch vụ của bạn, hoặc tính phí riêng. Đưa hoặc bán nó cho khách hàng của bạn. Viết tên của họ lên túi đi kèm với CapnoSensor™. Bạn có thể sử dụng nó vô thời hạn với cùng một khách hàng. KHÔNG sử dụng cùng một CapnoSensor™ với nhiều khách hàng.</p>
        {/* <p className="font-semibold text-brand">Bạn có thể mua các gói năm CapnoSensor™ với giá $295.00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Nhiều Thiết bị',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Các Mô-đun Ứng dụng là thành phần của các thiết bị cụ thể. Khi được mua, chúng được gán cho các CapnoHeadset™ cụ thể. Mỗi thiết bị yêu cầu cấu hình Mô-đun riêng.</p>
        <p><em><strong>Nếu bạn quyết định mua thêm thiết bị</strong></em>, bạn có thể chọn thiết lập tài khoản <strong>ĐỘC LẬP</strong> cho từng thiết bị <strong>HOẶC</strong> đưa chúng vào cùng một tài khoản. Nếu bạn đưa chúng vào cùng một tài khoản, dữ liệu của tất cả sẽ được quản lý cùng nhau với cùng thông tin đăng nhập. Để cấu hình nhiều hệ thống trong cùng một tài khoản, hãy cấu hình mỗi thiết bị CapnoGO với ít nhất ba Mô-đun sau: Tính năng Nâng cao, Clients và Management.</p>
        <p>Ví dụ, nếu bạn thêm Mô-đun HRV vào một hệ thống CapnoGO, nhưng không thêm vào các hệ thống khác, việc làm việc với HRV sẽ chỉ khả dụng khi sử dụng thiết bị đó. Ví dụ, việc liên kết hai thiết bị CapnoGO™ được cấu hình dưới dạng Hệ thống Advanced yêu cầu mua hai Mô-đun Management, mỗi Mô-đun cho một Hệ thống Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'Đăng ký Hàng năm',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Đăng ký Phần mềm & Đám mây: $60.00</p>
          <p className="italic mb-2">Bao gồm các dịch vụ sau:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Hỗ trợ AI</li>
            <li>Cập nhật phần mềm</li>
            <li>Sửa đổi phần mềm</li>
            <li>Tài khoản Đám mây Cơ sở dữ liệu</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Hỗ trợ Kỹ thuật Trực tiếp: $195.00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Hỗ trợ phần mềm và ứng dụng trực tiếp theo lịch hẹn</li>
            <li>Bao gồm bốn cuộc hẹn</li>
            <li className="text-red-600 font-medium">Dịch vụ này KHÔNG bao gồm tư vấn hô hấp.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Bảo hành mở rộng',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">NÂNG CẤP</p>
          <ul className="space-y-1">
            <li>Nâng cấp từ Basic lên Advanced: $750.00</li>
            <li>Nâng cấp từ Basic lên Professional: $1,500</li>
            <li>Nâng cấp từ Advanced lên Professional: $750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Gói Năm: $295.00 ($59.00 mỗi cái)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">BẢO HÀNH MỞ RỘNG</p> */}
          <ul className="space-y-1">
            <li>Phải được mua cùng với CapnoGO™</li>
            <li>Hai năm, $145.00</li>
            <li>Hư hỏng do tai nạn</li>
            <li>Không bao gồm CapnoSensor™ dùng một lần</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default vi
