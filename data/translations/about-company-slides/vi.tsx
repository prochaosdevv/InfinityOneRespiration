import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const vi: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Sứ mệnh của Công ty',
    answer:
      'Sứ mệnh của chúng tôi là kết hợp sinh lý học, tâm lý học và công nghệ để tạo ra những công cụ học tập mạnh mẽ giúp nhận diện thói quen thở tốt và xấu, giúp học cách từ bỏ những thói quen xấu làm suy giảm năng lực thể chất và tinh thần, và giúp hình thành những thói quen mới thúc đẩy sức khỏe và hiệu suất.',
  },
  founded: {
    question: 'Công ty chúng tôi được thành lập khi nào?',
    answer:
      'Better Physiology, Ltd. được thành lập vào tháng 5 năm 2000 tại Colorado. Hiện nay đây là một công ty tư nhân đăng ký tại bang Wyoming, thuộc sở hữu của 52 cổ đông đến từ khắp nơi trên thế giới, tất cả đều đồng hành cùng sứ mệnh quan trọng của Công ty.',
  },
  why: {
    question: 'Vì sao chúng tôi thành lập Công ty?',
    answer:
      'Công ty được thành lập dựa trên các số liệu thống kê cho thấy hàng triệu người trên khắp thế giới đang chịu đựng những triệu chứng và khiếm khuyết sâu sắc nhưng ít được thấu hiểu, xuất phát từ những thói quen thở rối loạn đã hình thành theo thời gian. Đáng tiếc, các thói quen này hiếm khi được các chuyên gia nhận diện đúng, tác động của chúng thường bị quy nhầm cho những nguyên nhân khác, và các giải pháp đưa ra thường mang tính kê đơn, chỉ tập trung vào triệu chứng thay vì nguyên nhân gốc rễ.',
  },
  product: {
    question: 'Sản phẩm của chúng tôi là gì?',
    answer:
      'Chúng tôi đã tạo ra CapnoTrainer® và phiên bản mới nhất của nó, CapnoGO, để nhận diện, khám phá và từ bỏ các thói quen thở rối loạn, đồng thời học những thói quen mới giúp tối ưu hóa hô hấp dựa trên các nguyên tắc của phân tích hành vi.',
  },
  customers: {
    question: 'Khách hàng của chúng tôi là ai?',
    answer:
      'Người dùng bao gồm (1) những cá nhân quan tâm đến việc tìm hiểu thói quen thở của chính mình và ảnh hưởng của chúng đến sức khỏe cũng như hiệu suất cá nhân; (2) các chuyên gia thuộc nhiều lĩnh vực y tế, dịch vụ con người và huấn luyện hiệu suất; và (3) các tổ chức như câu lạc bộ thể thao, phòng khám, công ty tư vấn, tập đoàn lớn, các tổ chức ứng cứu khẩn cấp (ví dụ như cảnh sát), trung tâm thể hình, cơ quan chính phủ, bệnh viện, các tổ chức quân sự, phòng khám tư nhân, trường học, đại học và trung tâm yoga.',
  },
  'customer-locations': {
    question: 'Khách hàng của chúng tôi ở đâu?',
    answer:
      'Khách hàng của chúng tôi đến từ hơn 60 quốc gia, trải rộng trên mọi châu lục (kể cả châu Nam Cực), và hoạt động trong nhiều lĩnh vực y tế, dịch vụ con người và huấn luyện hiệu suất khác nhau.',
  },
  distributors: {
    question: 'Các nhà phân phối của chúng tôi ở đâu?',
    answer:
      'Các nhà phân phối của chúng tôi có mặt tại châu Á, châu Úc, châu Âu, Bắc Mỹ và Nam Mỹ, một số trong đó còn cung cấp đào tạo và chuyên môn về phân tích hành vi thở và CapnoLearning®.',
  },
}

export default vi
