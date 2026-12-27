import type { ProductionStep, SalesStep } from '../types/site';

/*
 * The two process diagrams shown on the introduction page, under the business
 * areas. The wording follows the company brochure so both stay identical.
 */

export const productionSteps: ProductionStep[] = [
  { title: 'Nhận thông tin yêu cầu từ khách hàng' },
  { title: 'Tư vấn giải pháp phù hợp mục đích thực tế cho từng khách hàng' },
  { title: 'Hỗ trợ lên ý tưởng gia công chi tiết' },
  { title: 'Tính toán và lên báo giá gia công theo yêu cầu' },
  { title: 'Tiến hành gia công theo phương án đã chốt của khách hàng' },
  { title: 'Kiểm tra sản phẩm sau khi gia công' },
  { title: 'Hỗ trợ hàn, cắt lắp ráp theo yêu cầu của khách tại xưởng' },
  { title: 'Bàn giao, hỗ trợ bảo hành và chăm sóc sau bán hàng' },
];

export const salesSteps: SalesStep[] = [
  { step: 'Bước 1', title: 'Chuẩn bị tài liệu', icon: 'documents' },
  { step: 'Bước 2', title: 'Tìm kiếm khách hàng tiềm năng', icon: 'prospect' },
  { step: 'Bước 3', title: 'Tiếp cận khách hàng', icon: 'approach' },
  { step: 'Bước 4', title: 'Giới thiệu, trình bày sản phẩm, dịch vụ', icon: 'presentation' },
  { step: 'Bước 5', title: 'Báo giá và thuyết phục khách hàng', icon: 'quote' },
  { step: 'Bước 6', title: 'Chốt đơn hàng, tiến hành sản xuất', icon: 'close' },
  { step: 'Bước 7', title: 'Chăm sóc khách hàng sau bán hàng', icon: 'care' },
];
