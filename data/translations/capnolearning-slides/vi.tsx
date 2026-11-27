import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Tiêu hóa', 'buồn nôn, nôn mửa, co thắt, đầy hơi'],
  ['Thần kinh tự chủ - căng thẳng', 'mệt mỏi cấp tính, mệt mỏi mạn tính, đau đầu, đau cơ, suy nhược'],
  ['Tim mạch', 'hồi hộp, nhịp tim nhanh, loạn nhịp tim, triệu chứng giống đau thắt ngực, bất thường điện tâm đồ'],
  ['Nhận thức', 'giảm chú ý, khó khăn trong học tập, suy giảm trí nhớ, sương mù não, khó suy nghĩ'],
  ['Ý thức', 'phân ly, thay đổi trạng thái ý thức, chóng mặt, ngất xỉu, lú lẫn, ảo giác'],
  ['Cảm xúc', 'lo âu, tức giận, sợ hãi, hoảng loạn, ám ảnh sợ, e ngại, lo lắng, dễ khóc, tâm trạng u uất'],
  ['Vận động', 'giảm khả năng phối hợp, chậm phản xạ, mất thăng bằng, suy giảm khả năng phán đoán tri giác'],
  ['Hiệu suất', 'ngưng thở khi ngủ, mất ngủ, lo âu, khả năng hình dung trước, tập trung, sức bền, chức năng cơ, mệt mỏi, đau nhức'],
  ['Ngoại biên', 'ngứa ran, tê, run rẩy, co giật, ớn lạnh, cảm giác lạnh, đổ mồ hôi'],
  ['Tâm lý', 'thay đổi về tính cách, lòng tự trọng, trí nhớ, cảm xúc, tư duy'],
  ['Hô hấp', 'khó thở, tăng sức cản đường thở, co thắt phế quản, triệu chứng giống hen suyễn'],
  ['Giác quan', 'mờ mắt, âm thanh nghe như xa xăm, giảm ngưỡng đau, giảm khả năng thích nghi, khô miệng'],
  ['Cơ xương', 'co cứng cơ, tăng phản xạ, co thắt, suy nhược, mệt mỏi, đau, khó nuốt'],
  ['Cơ trơn', 'co mạch não, mạch vành, phế quản, ruột, mắt, tạng và bánh nhau'],
]

const vi: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Hành Vi Hô Hấp',
    body: (
      <TextSlide
        title="Hành Vi Hô Hấp"
        paragraphs={[
          'Hơi thở là một chủ đề lớn hơn nhiều so với những gì bạn từng tưởng tượng. Nó không chỉ đơn thuần là cơ chế đơn giản, có thể tốt hoặc chưa tốt, ví dụ như thở bằng cơ hoành hay không. Nó cũng không chỉ đơn giản là việc hít vào oxy và thở ra khí carbon dioxide. Nếu chỉ tập trung vào các kỹ thuật thở để cảm thấy dễ chịu hơn, ví dụ như thở chậm để thư giãn, chúng ta sẽ bỏ lỡ vai trò to lớn của hơi thở như một hành vi ảnh hưởng đến sức khỏe và hiệu suất.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Thói Quen Hô Hấp',
    body: (
      <TextSlide
        title="Thói Quen Hô Hấp"
        italicBody
        citation="journal"
        paragraphs={[
          'Tất cả chúng ta đều có những thói quen hô hấp, một số trong đó có thể làm suy giảm chức năng hô hấp, khi cơ chế thở trở nên mất cân đối với hóa học hô hấp. Ảnh hưởng của chúng lên sinh lý học có thể rất sâu sắc, dẫn đến các triệu chứng thể chất suy nhược, thay đổi tâm lý và suy giảm hiệu suất. Đáng tiếc là những thói quen làm suy giảm hô hấp hiếm khi được nhận diện, ảnh hưởng của chúng thường bị quy nhầm cho các nguyên nhân khác, và giải pháp cho chúng thường mang tính kê đơn, tập trung vào triệu chứng thay vì nguyên nhân, ví dụ như các kỹ thuật thư giãn. Hiểu hơi thở như một hành vi chịu sự chi phối của cả các nguyên tắc sinh lý học lẫn hành vi giúp nhìn nhận đúng đắn những thiếu sót này và đưa ra giải pháp dựa trên phân tích hành vi hô hấp.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Thói Quen Tốt, Xấu',
    body: (
      <TextSlide
        title="Thói Quen Tốt, Xấu"
        italicBody
        citation="book"
        paragraphs={[
          'Hơi thở là một hành vi và được thúc đẩy về mặt tâm lý, chứ không chỉ về mặt thể chất. Điều này có nghĩa là tất cả chúng ta đều học được các thói quen hô hấp, cả xấu lẫn tốt. Hơi thở tốt tối ưu hóa chức năng hô hấp và cân bằng sinh lý acid-base. Nó đòi hỏi sự điều chỉnh phản xạ chính xác của CO₂ trong máu (và ở những nơi khác) để điều hòa độ pH cơ thể theo từng khoảnh khắc. Thói quen hô hấp xấu làm suy yếu sinh lý này và có thể âm thầm gây ra những hậu quả suy nhược, ví dụ như một cơn hoảng loạn. Thói quen hô hấp tốt có thể tối ưu hóa sinh lý này và nâng cao sức khỏe cũng như hiệu suất, cả ngay lập tức lẫn về lâu dài, ví dụ như một buổi thuyết trình trước công chúng thành công.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Hô Hấp Bị Suy Giảm',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hô Hấp Bị Suy Giảm</h2>
        <div className="space-y-4">
          <p>
            Số liệu thống kê cho thấy hàng chục triệu người trên toàn thế giới đang phải chịu đựng những triệu
            chứng và thiếu hụt sâu sắc, thường bị hiểu lầm, xuất phát từ những thói quen hô hấp làm suy giảm
            chức năng hô hấp.
          </p>
          <p>
            Sự suy giảm này chủ yếu là kết quả của{' '}
            <strong className="italic text-[rgb(77,0,77)]">hạ CO₂ máu do hành vi</strong>, tình trạng thiếu hụt
            khí carbon dioxide (CO₂) gây ra bởi các thói quen hô hấp theo vòng luẩn quẩn.
          </p>
          <p>
            Dữ liệu khảo sát cho thấy nó chiếm tới 60% các ca xe cứu thương xuất phát tại các thành phố lớn của
            Hoa Kỳ và là nguyên nhân của các triệu chứng, thiếu hụt không giải thích được ở tới 25% dân số Hoa Kỳ.
          </p>
          <p>
            Đáng tiếc là các thói quen này hiếm khi được các chuyên gia nhận diện, ảnh hưởng của chúng thường bị
            quy nhầm cho các nguyên nhân khác, và giải pháp cho chúng phần lớn mang tính kê đơn, tập trung vào
            triệu chứng hơn là nguyên nhân.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Hạ CO₂ Máu Do Hành Vi',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hạ CO₂ Máu Do Hành Vi</h2>
        <p className="font-bold text-gray-900 mb-3">Tác Động Đến Sức Khỏe Và Hiệu Suất</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: 'Tâm Sinh Lý Học Hô Hấp',
    body: (
      <TextSlide
        title="Tâm Sinh Lý Học Hô Hấp"
        italicBody
        citation="journal"
        paragraphs={[
          'Mối quan hệ giữa hơi thở chủ động và hô hấp phản xạ, giữa cơ chế và hóa học, không thể được thấu hiểu trọn vẹn nếu không hiểu bản chất tâm lý của chính sinh lý học. Hơi thở, cũng như bất kỳ hành vi nào khác, được thúc đẩy bởi động lực và thay đổi tùy theo kết quả của nó. Hơi thở không đơn thuần là một quá trình tự động vô thức của sinh lý học có thể được điều khiển một cách có ý thức nhân danh việc tự trợ giúp bản thân. Trên thực tế, nó còn ý nghĩa hơn thế rất nhiều. Việc điều khiển sinh lý hô hấp với mục đích tốt đẹp mà không quan tâm đến bản chất tâm lý của nó sẽ không thể hiện được đầy đủ sự phong phú và phức tạp của hơi thở.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Hơi Thở Chủ Động & Hô Hấp Phản Xạ',
    body: (
      <TextSlide
        title="Hơi Thở Chủ Động & Hô Hấp Phản Xạ"
        italicBody
        citation="book"
        paragraphs={[
          'Hơi thở chủ động và hô hấp phản xạ không phải là một. Hơi thở chủ động là hành vi. Hô hấp phản xạ mang tính phản xạ tự động. Các thói quen hô hấp hoạt động dựa trên tác nhân kích hoạt, động lực và kết quả tâm lý của chúng. Khi những thói quen này không phù hợp với hóa học hô hấp, rắc rối sẽ xuất hiện - và không ít. Thói quen của bạn đang giúp ích hay đang chống lại bạn? Chúng ảnh hưởng đến bạn như thế nào? Bạn có thể làm gì với điều đó? Đáng tiếc là có rất nhiều hiểu lầm về mối quan hệ giữa hơi thở chủ động và hô hấp phản xạ, dẫn đến những kỹ thuật tự trợ giúp về hô hấp bị định hướng sai được thực hành ở khắp mọi nơi.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Phân Tích Hành Vi Hô Hấp',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Phân Tích Hành Vi Hô Hấp</h2>
        <p>
          <strong className="italic text-gray-900">Phân tích hành vi hô hấp</strong> kết hợp sinh lý học, tâm lý
          học và công nghệ để tạo ra những công cụ mạnh mẽ nhằm nhận diện các thói quen hô hấp tốt và xấu, học
          cách loại bỏ những thói quen làm suy giảm năng lực thể chất và tinh thần, cũng như học các thói quen
          hô hấp mới thúc đẩy sức khỏe và hiệu suất. Hiểu hơi thở như một hành vi chính là điều làm cho tất cả
          những điều này trở nên khả thi.
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          <strong className="italic text-gray-900">CapnoLearning</strong> tích hợp các nguyên tắc phân tích
          hành vi hô hấp với phản hồi sinh học CO₂ để nhận diện, điều chỉnh, quản lý, loại bỏ và học các thói
          quen hô hấp{' '}
          <strong className="italic text-gray-900">ảnh hưởng đến hô hấp</strong>. Nó cung cấp các giải pháp
          hành vi để học các thói quen hô hấp tự điều chỉnh, giúp giải quyết vấn đề hô hấp, hạ CO₂ máu do hành
          vi và tác động của chúng đến việc tối ưu hóa hô hấp và hiệu suất.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Đào Tạo',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Đào Tạo</h2>

        <h4 className="font-bold text-gray-900 mb-3">Ứng Dụng Cá Nhân</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Sách:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Phiên bản PDF được cung cấp kèm theo CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Phần mềm:</strong> Mô-đun CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, một trong 10 mô-đun có sẵn để mua từ Better
            Physiology Ltd.{' '}
            <strong className="text-gray-900">Hãy sử dụng Mô-đun này kết hợp với sách.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Khóa học học thuật:</strong>{' '}
            <em>CapnoLearning®</em>, một khóa học trực tuyến tự động do Professional School of Behavioral Health
            Sciences cung cấp.{' '}
            <strong className="text-gray-900">
              Truy cập{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              để đăng ký.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Ứng Dụng Chuyên Nghiệp</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Chứng chỉ:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, do Professional School of Behavioral
            Health Sciences cung cấp.{' '}
            <strong className="text-gray-900">
              Truy cập{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              để đăng ký.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Bằng chuyên môn:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, do Professional School of Behavioral Health Sciences cung cấp.{' '}
            <strong className="text-gray-900">
              Truy cập{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              để tìm hiểu thêm.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default vi
