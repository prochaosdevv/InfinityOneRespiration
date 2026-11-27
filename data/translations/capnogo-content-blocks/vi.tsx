import type { ContentBlocksData } from './types'

// Vietnamese translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/vi.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const vi: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Đang chờ cấp bằng sáng chế</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> là một thiết bị chăm sóc sức khỏe để
        dạy, học, hướng dẫn và khám phá hành vi hô hấp từ góc độ sinh lý hô hấp và hành vi.
      </p>
      <p>
        CapnoGO kết hợp sinh lý hô hấp, công nghệ CO₂ và khoa học hành vi để giúp người dùng học
        các hành vi và thói quen thở giúp tối ưu hóa hô hấp và hiệu suất.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> là công nghệ để xác định, điều chỉnh,
        loại bỏ và học các thói quen thở ảnh hưởng trực tiếp đến việc điều hòa khí carbon dioxide
        (CO₂); tức là{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> là tai nghe chăm sóc sức khỏe điện tử,
        cùng với CapnoSensor™, CapnoSoftware™ và CapnoDatabase™, cung cấp phản hồi theo thời gian
        thực để học cách tự điều chỉnh CO₂ và tối ưu hóa hô hấp.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> làm được nhiều hơn nhiều so
        với việc chỉ cung cấp thông tin thú vị và quan trọng về hơi thở của bạn; nó cung cấp các
        giải pháp hành vi theo thời gian thực để tối ưu hóa hô hấp.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Ứng dụng</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO có thể giúp bất kỳ ai</strong> quan tâm
        nghiêm túc đến khoa học hô hấp từ góc độ sinh lý hô hấp và hiệu suất, bao gồm cả người
        dùng chuyên nghiệp và cá nhân. CapnoGO™ được thiết kế để giúp những người có khiếm khuyết
        và triệu chứng từ việc hô hấp bị ảnh hưởng bởi hành vi học các thói quen thở giúp cải
        thiện sức khỏe và tối ưu hóa hiệu suất.
      </p>
      <p>
        <strong className="italic text-gray-900">Các ứng dụng chuyên nghiệp của CapnoGO</strong>,
        nơi các chuyên viên tư vấn cho khách hàng, liên quan đến huấn luyện viên thể thao, huấn
        luyện viên doanh nghiệp, cố vấn, nhân viên cứu hộ, huấn luyện viên thể hình, nhà giáo dục
        sức khỏe, chuyên viên chăm sóc sức khỏe, người cung cấp dịch vụ nhân sinh, chuyên gia sức
        khỏe tâm thần, chuyên viên tư vấn hiệu suất, huấn luyện viên cá nhân, chuyên gia tự lực
        (ví dụ: yoga, thiền) và giáo viên.
      </p>
      <p>
        <strong className="italic text-gray-900">Các ứng dụng cá nhân của CapnoGO</strong>, nơi
        người dùng khám phá hơi thở của chính mình, liên quan đến bất kỳ ai quan tâm đến việc xác
        định và tìm hiểu về hành vi, thói quen và mô hình thở ảnh hưởng đến sức khỏe và hiệu suất
        cá nhân, bao gồm các khiếm khuyết và triệu chứng cụ thể (ví dụ: thiếu tập trung khi làm
        bài kiểm tra).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> là các hệ thống học
        tập về hô hấp. Chúng bao gồm một CapnoHeadset™, một CapnoSensor™, CapnoSoftware™ và
        CapnoDatabase™, cùng nhau cung cấp cho người dùng chương trình học CapnoLearning toàn
        diện để học cách tự điều chỉnh CO₂ nhằm tối ưu hóa hô hấp và hiệu suất.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, cùng với{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> điện tử,{' '}
        <span className="text-red-600">cung cấp</span> công nghệ đột phá sáng tạo (đang chờ cấp
        bằng sáng chế) có thể đeo mọi lúc mọi nơi để học cách tự điều chỉnh hô hấp, bao gồm quan
        sát CO₂, phản hồi sinh học và ghi dữ liệu (ví dụ: trong khi hoạt động thể thao).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> có dạng mô-đun. Nó
        bao gồm 10 mô-đun ứng dụng cụ thể, CapnoModules™, để sử dụng trên máy tính PC và Apple,
        máy tính bảng và điện thoại di động. Người dùng có thể cấu hình hoặc tùy chỉnh
        CapnoSystem riêng theo yêu cầu của họ hoặc mua các System được đề xuất:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (người dùng cá nhân),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (game thủ),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (chuyên viên độc lập),
        Professional (doanh nghiệp) và{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (người dẫn dắt hội thảo).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, với hai mô-đun đám mây của
        nó, bao gồm hai ứng dụng phân tích dữ liệu tuân thủ HIPAA (Mô-đun Reports và Management)
        để tạo, chỉnh sửa và quản lý báo cáo dữ liệu về hô hấp và sinh lý liên quan.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> có thiết kế bắt
        mắt. Đây là thiết bị học tập nâng cao hiệu suất với vẻ ngoài và chức năng tương xứng.
        Thiết bị nhẹ (28g) và thoải mái. Đeo vừa vào tai và ôm quanh phía sau đầu.
      </p>
      <p>
        Thiết bị kết nối với{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> có thể tháo lắp dễ
        dàng (cảm biến CO₂ siêu nhỏ với vi điện tử) kẹp thoải mái vào mũi. Cả hai cùng truyền dữ
        liệu theo thời gian thực để hiển thị và phân tích ngay lập tức trên máy tính, máy tính
        bảng và điện thoại di động, đồng thời thu thập và lưu trữ dữ liệu độc lập với các thiết
        bị bên ngoài để tải lên sau này. CapnoSensor™ này kết nối với CapnoHeadset™ bằng dây dẹt,
        hẹp, linh hoạt và hơi trong suốt thông qua nam châm, và có thể thay thế trong vài giây
        khi cần thiết hoặc mong muốn.
      </p>
      <p>
        Không có vật tư tiêu hao (ví dụ: ống thông mũi), nhưng bạn có thể thay thế CapnoSensor™
        vì bất kỳ lý do gì vào bất cứ lúc nào, ví dụ như gán cho những người cụ thể. Các cảm biến
        này không yêu cầu hiệu chuẩn thủ công về 0. Nước và các hạt bụi không bao giờ là vấn đề.
        Không cần hiệu chuẩn CO₂; nếu nghi ngờ, chỉ cần thay thế CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor là một cảm biến siêu nhỏ dùng một lần. Nếu thiết bị của bạn không được hiệu
        chuẩn hoặc tín hiệu CO₂ đọc không chính xác, hãy vứt bỏ cảm biến và thay thế bằng cái
        khác.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Sử dụng cá nhân</h4>
          <p className="text-sm text-gray-700">
            Bạn có thể sử dụng một cảm biến duy nhất vô thời hạn cho mục đích sử dụng cá nhân.
            Bạn có thể làm sạch cảm biến bằng cồn isopropyl 70%. Sử dụng bình xịt để làm điều
            này. Làm theo hướng dẫn đi kèm với CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Sử dụng chuyên nghiệp</h4>
          <p className="text-sm text-gray-700">
            Giao CapnoSensor™ cho một khách hàng. Đảm bảo họ hiểu rằng nó chỉ dành cho việc sử
            dụng của riêng họ. Bao gồm chi phí trong phí dịch vụ của bạn, hoặc tính phí riêng.
            Đưa hoặc bán nó cho khách hàng của bạn. Viết tên của họ lên túi đi kèm với
            CapnoSensor™. Bạn có thể sử dụng nó vô thời hạn với cùng một khách hàng. KHÔNG sử
            dụng cùng một CapnoSensor™ với nhiều khách hàng.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Bạn có thể mua các gói năm CapnoSensor™ với giá $295.00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> hoạt động trên máy tính PC
          và Apple. Mô-đun App của phần mềm hoạt động trên điện thoại di động (Android và iPhone)
          và máy tính bảng (bao gồm cả iPad).
        </p>
        <p>
          Như đã mô tả ở nơi khác, CapnoSoftware là phần mềm dạng mô-đun. Phần mềm bao gồm các{' '}
          <strong className="italic text-[rgb(77,0,77)]">Mô-đun</strong> ứng dụng tạo thành các
          hệ thống học tập về hô hấp, tức là{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, mà người dùng có
          thể tùy chỉnh hoặc mua theo cấu hình được đề xuất dựa trên sở thích của họ.
        </p>
        <p>
          Bao gồm nhiều màn hình phản hồi tức thời, theo thời gian thực về sinh lý hô hấp, bao
          gồm PCO₂ thô, đồ họa capnogram, CO₂ cuối kỳ thở ra (PetCO₂), nhịp thở, chỉ số capnia
          (chỉ số thiếu hụt CO₂), thở hổn hển, nín thở và các nhịp thở bị gián đoạn.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Quản lý đồng thời tối đa sáu thiết bị CapnoHeadsets™ và HRV độc lập
          </strong>{' '}
          để làm việc nhóm (với Mô-đun Groupwork).{' '}
          <strong className="italic text-gray-900">
            Tự động kết nối với các thiết bị Bluetooth đeo được của bên thứ ba cho HRV, EMG và
            SpO₂,
          </strong>{' '}
          sau đó hiển thị, tích hợp và ghi lại tín hiệu đầu ra của chúng cùng với dữ liệu hô hấp
          CapnoGO™ trực tiếp và đã ghi.
        </p>
        <p>
          <strong className="text-gray-900">TRỢ GIÚP:</strong> Đọc sách{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), xem
          nhiều video hướng dẫn có sẵn trong phần mềm, nghiên cứu hướng dẫn chi tiết, yêu cầu AI
          của chúng tôi trả lời về cách vận hành và các tính năng của phần mềm, và đăng ký các
          dịch vụ hỗ trợ phần mềm có tư vấn trực tiếp của chúng tôi.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> bao gồm hai hệ thống cơ sở dữ
        liệu đám mây toàn diện, tuân thủ HIPAA (loại trừ lẫn nhau):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            <span className="text-[rgb(77,0,77)]">Mô-đun Report</span> cơ bản, dùng để:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• xem báo cáo dữ liệu;</li>
            <li>• chỉnh sửa báo cáo dữ liệu;</li>
            <li>• tải xuống báo cáo; và</li>
            <li>• in báo cáo dữ liệu.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            <span className="text-[rgb(77,0,77)]">Mô-đun Management</span> toàn diện, dùng để:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• tạo, xem, tải xuống, tổng hợp và in báo cáo;</li>
            <li>• quản lý và theo dõi nhiều Trainer và Client của họ;</li>
            <li>• theo dõi nhiều thiết bị và chi tiết hoạt động cho thuê;</li>
            <li>• báo cáo dữ liệu làm việc nhóm;</li>
            <li>• điền, lưu, tải lên, tải xuống và in biểu mẫu phiên làm việc;</li>
            <li>• đăng nhập CLIENT độc lập để truy cập dữ liệu, báo cáo và biểu mẫu;</li>
            <li>• đăng nhập TRAINER độc lập để truy cập dữ liệu, báo cáo và biểu mẫu;</li>
            <li>• công cụ phân tích dữ liệu và tạo báo cáo ngoại tuyến; và</li>
            <li>• nhiều tính năng chỉnh sửa báo cáo dữ liệu.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Tùy chọn CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Cấu hình cơ bản</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              dành cho bất kỳ ai quan tâm đến hơi thở của chính mình — nhận thức về bản thân, tự
              khám phá và tự điều chỉnh hô hấp
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              dành cho game thủ chuyên nghiệp và nghiêm túc — cải thiện hiệu suất: thể chất,
              nhận thức và cảm xúc
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystem được đề xuất</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Hệ thống Advanced</p>
            <p className="text-sm">dành cho chuyên viên độc lập cung cấp dịch vụ học tập về hô hấp cho khách hàng của họ</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Hệ thống Professional</p>
            <p className="text-sm">
              dành cho các doanh nghiệp cung cấp dịch vụ học tập về hô hấp, đồng thời quản lý
              con người, hoạt động và công nghệ
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Hệ thống Group (2 đến 6 thiết bị)</p>
            <p className="text-sm">
              để quan sát đồng thời sinh lý hô hấp của nhiều người chơi trong các tương tác nhóm
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Lưu ý:</strong> Bạn có thể thêm Mô-đun vào bất kỳ hệ thống nào trong số này bất
        cứ lúc nào, ví dụ: Mô-đun Cơ (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced hay Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional dành cho các chuyên viên, Trainer và nhà tư vấn cung cấp dịch
        vụ hô hấp như một phần không thể thiếu trong công việc kinh doanh của họ, ví dụ: tư vấn
        hiệu suất. Nếu bất kỳ số lượng nào trong các đặc điểm/chức năng sau đây đúng với bạn,
        chúng tôi khuyên bạn nên chọn CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Nhiều Thiết bị</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Các Mô-đun Ứng dụng là thành phần của các thiết bị cụ thể. Khi được mua, chúng được gán
        cho các CapnoHeadsets™ cụ thể. Mỗi thiết bị yêu cầu cấu hình Mô-đun riêng.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Nếu bạn quyết định mua thêm thiết bị</strong>, bạn có thể
        chọn thiết lập tài khoản <strong>ĐỘC LẬP</strong> cho từng thiết bị{' '}
        <strong>HOẶC</strong> đưa chúng vào cùng một tài khoản. Nếu bạn đưa chúng vào cùng một
        tài khoản, dữ liệu của tất cả sẽ được quản lý cùng nhau với cùng thông tin đăng nhập. Để
        cấu hình nhiều hệ thống trong cùng một tài khoản, hãy cấu hình mỗi thiết bị CapnoGO với
        ít nhất ba Mô-đun sau:{' '}
        <strong className="italic">Tính năng Nâng cao, Clients và Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Ví dụ, nếu bạn thêm Mô-đun HRV vào một hệ thống CapnoGO, nhưng không thêm vào các hệ
        thống khác, việc làm việc với HRV sẽ chỉ khả dụng khi sử dụng thiết bị đó. Ví dụ, việc
        liên kết hai thiết bị CapnoGO™ được cấu hình dưới dạng Hệ thống Advanced yêu cầu mua hai
        Mô-đun Management, mỗi Mô-đun cho một Hệ thống Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Sản phẩm</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystem™ được cấu hình sẵn được đề xuất:</p>
      <p>Mua một System sẽ bao gồm Mô-đun Tính năng Nâng cao miễn phí.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          Hệ thống Advanced <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          Hệ thống Professional <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          Hệ thống Group <span className="italic">CapnoGO™</span> (2 đến 6 thiết bị):{' '}
          <strong className="text-black">$1,745 mỗi chiếc</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Mô-đun riêng lẻ:</span> <strong className="text-black">$250.00 mỗi mô-đun</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295.00</strong> mỗi gói năm
        </p>
      </div>

      <div className="mt-6">
        <p>
          Bảo hành mở rộng: <strong className="text-black">$145.00</strong>
        </p>
        <p>Phải được mua cùng với CapnoGO™</p>
        <p>Hai năm, hư hỏng do tai nạn</p>
        <p>Không bao gồm CapnoSensor™ dùng một lần</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Đăng ký Hàng năm</h2>

      <p className="font-bold">
        Đăng ký Phần mềm & Đám mây: <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">Bao gồm các dịch vụ sau:</p>
      <p>Hỗ trợ AI</p>
      <p>Cập nhật phần mềm</p>
      <p>Sửa đổi phần mềm</p>
      <p>Tài khoản Đám mây Cơ sở dữ liệu</p>

      <p className="font-bold mt-6">
        Hỗ trợ Kỹ thuật Trực tiếp: <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">Hỗ trợ phần mềm và ứng dụng trực tiếp theo lịch hẹn</p>
      <p>Bao gồm bốn cuộc hẹn</p>
      <p>Dịch vụ này KHÔNG bao gồm tư vấn hô hấp.</p>
    </div>
  ),

  'system-detail': {
    price: 'Giá',
    includes: 'Bao gồm',
  },

  'products-label': 'Sản phẩm',
  'annual-subscriptions-label': 'Đăng ký Hàng năm',
}

export default vi
