/**
 * The eight supply groups shown on the homepage, one full row of four per two
 * rows. Each tile links to the catalogue category whose name contains every
 * keyword, compared without diacritics or letter case; a tile with no matching
 * category shows the "đang cập nhật" state on the products page.
 */
export interface SupplyCategory {
  title: string;
  /** File name inside `public/assets`. */
  image: string;
  matchKeywords: string[];
}

export const supplyCategories: SupplyCategory[] = [
  {
    /* Aluminium profiles and their fittings are one group, shown with the fittings photo. */
    title: 'Nhôm định hình',
    image: 'assets/supply-phu-kien-nhom.jpg',
    matchKeywords: ['nhôm định hình'],
  },
  {
    title: 'Bàn thao tác, bàn inox',
    image: 'assets/supply-ban-thao-tac.jpg',
    matchKeywords: ['bàn thao tác'],
  },
  {
    title: 'Băng tải công nghiệp',
    image: 'assets/supply-bang-tai.jpg',
    matchKeywords: ['băng tải'],
  },
  {
    title: 'Xe đẩy công nghiệp',
    image: 'assets/supply-xe-day.jpg',
    matchKeywords: ['xe đẩy'],
  },
  {
    title: 'Tủ điện công nghiệp',
    image: 'assets/supply-tu-dien.jpg',
    matchKeywords: ['tủ điện'],
  },
  {
    title: 'Cơ khí môi trường',
    image: 'assets/supply-co-khi-moi-truong.jpg',
    matchKeywords: ['cơ khí môi trường'],
  },
  {
    title: 'Thiết bị tự động hoá',
    image: 'assets/supply-thiet-bi-tu-dong-hoa.jpg',
    matchKeywords: ['tự động hoá', 'tự động hóa'],
  },
  {
    title: 'Giải pháp và thiết bị lọc, tái chế dung dịch công nghiệp',
    image: 'assets/supply-loc-tai-che-dung-dich.png',
    matchKeywords: ['lọc'],
  },
];
