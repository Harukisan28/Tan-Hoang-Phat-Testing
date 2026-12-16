import type { PolicySection } from '../types/site';

/**
 * The policy follows the eight information-security commitments used by the
 * reference site; the contact block on the page pulls the company details from
 * `companyProfile` so there is only one place to update them.
 */
export const privacyPolicy: {
  eyebrow: string;
  title: string;
  lead: string;
  sections: PolicySection[];
  closing: string;
} = {
  eyebrow: 'Pháp lý',
  title: 'Chính sách bảo mật',
  lead: 'Chính sách bảo mật của Tân Hoàng Phát quy định các nguyên tắc bảo đảm an toàn cho dữ liệu, thông tin quan trọng và hệ thống công ty đang vận hành.',
  sections: [
    {
      id: 'muc-dich',
      title: 'Mục đích',
      paragraphs: [
        'Chính sách bảo mật này thiết lập các nguyên tắc và quy định nhằm bảo đảm an toàn, bảo mật cho dữ liệu, thông tin quan trọng và hệ thống của công ty.',
        'Chính sách áp dụng cho toàn bộ nhân viên, đối tác và những cá nhân được cấp quyền truy cập vào hệ thống của Tân Hoàng Phát.',
      ],
    },
    {
      id: 'quan-ly-quyen-truy-cap',
      title: 'Quản lý quyền truy cập',
      paragraphs: [
        'Người dùng chỉ được cấp quyền truy cập phù hợp với vai trò và trách nhiệm của mình. Công ty xác định và theo dõi danh sách quyền truy cập để bảo đảm dữ liệu chỉ được sử dụng bởi những người được phép.',
      ],
    },
    {
      id: 'an-toan-co-so-vat-chat-va-he-thong',
      title: 'An toàn cơ sở vật chất và hệ thống',
      paragraphs: [
        'Các biện pháp an toàn được áp dụng nhằm phòng ngừa truy cập trái phép và tổn thất về mặt vật lý đối với thiết bị, máy móc và hồ sơ của công ty.',
        'Hệ thống được cập nhật bản vá bảo mật và phần mềm phòng chống mã độc để duy trì trạng thái an toàn trong quá trình vận hành.',
      ],
    },
    {
      id: 'giam-sat-va-bao-cao-su-co',
      title: 'Giám sát và báo cáo sự cố',
      paragraphs: [
        'Hoạt động trên hệ thống được ghi nhận và theo dõi nhằm phát hiện các dấu hiệu bất thường và sự cố bảo mật.',
        'Mọi sự cố được báo cáo, điều tra và xử lý kịp thời để hạn chế ảnh hưởng tới dữ liệu và hoạt động sản xuất, kinh doanh.',
      ],
    },
    {
      id: 'sao-luu-va-phuc-hoi-du-lieu',
      title: 'Sao lưu và phục hồi dữ liệu',
      paragraphs: [
        'Dữ liệu quan trọng được sao lưu định kỳ và lưu trữ ở nơi an toàn. Phương án phục hồi sau sự cố được chuẩn bị để khôi phục dữ liệu trong thời gian ngắn nhất.',
      ],
    },
    {
      id: 'dao-tao-va-nang-cao-nhan-thuc',
      title: 'Đào tạo và nâng cao nhận thức',
      paragraphs: [
        'Công ty cung cấp hướng dẫn và đào tạo về an toàn thông tin cho nhân viên và các đối tác có liên quan, giúp hiểu rõ và tuân thủ chính sách này trong công việc hàng ngày.',
      ],
    },
    {
      id: 'tuan-thu-phap-luat',
      title: 'Tuân thủ pháp luật',
      paragraphs: [
        'Chính sách bảo mật này được thực hiện theo các quy định, tiêu chuẩn hiện hành của pháp luật về an toàn thông tin và bảo vệ dữ liệu.',
      ],
    },
    {
      id: 'kiem-tra-va-danh-gia',
      title: 'Kiểm tra và đánh giá',
      paragraphs: [
        'Công ty kiểm tra và đánh giá định kỳ hiệu quả của chính sách bảo mật, từ đó điều chỉnh khi cần thiết để duy trì và nâng cao mức độ an toàn của hệ thống.',
      ],
    },
  ],
  closing:
    'Chính sách bảo mật này là một phần trong cam kết của Tân Hoàng Phát về việc bảo vệ thông tin của khách hàng và bảo đảm hệ thống vận hành an toàn, ổn định.',
};
