import { useState } from 'react';
import { Check, ChevronDown, ExternalLink } from 'lucide-react';
import { materialReferences, productOrderNotes } from '../data/siteData';
import type { InoxProduct, RouteHref } from '../types/site';
import { parseDetailBlocks } from '../utils/productDetails';
import { InoxProductCard } from '../components/cards/InoxProductCard';
import { ButtonLink } from '../components/ui/ButtonLink';
import { PageHero } from '../components/sections/PageHero';
import { ProductGallery } from '../components/product/ProductGallery';
import styles from './ProductDetailPage.module.css';

interface ProductDetailPageProps {
  product: InoxProduct;
  /** Other products of the same category, shown under the description. */
  relatedProducts: InoxProduct[];
  onNavigate: (href: RouteHref) => void;
}

/** Lines a description may show before it is folded behind "Xem thêm". */
const summaryVisibleLines = 10;

export function ProductDetailPage({ product, relatedProducts, onNavigate }: ProductDetailPageProps) {
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  /*
   * The `details` cell keeps the line breaks typed in the sheet, so it is read
   * as ordered blocks as well: bullets stay a list, "Nhãn: giá trị" rows stay a
   * table and everything else keeps its own paragraph.
   */
  const detailBlocks = parseDetailBlocks(product.description);
  /*
   * The `mô tả` cell is read as ordered blocks, so a spec table stays inside the
   * section it belongs to instead of being collected at the end of the block.
   */
  const summaryBlocks = product.summary ? parseDetailBlocks(product.summary) : [];
  const summaryLineCount = summaryBlocks.reduce((total, block) => {
    if (block.kind === 'list') return total + block.items.length;
    if (block.kind === 'table') return total + block.rows.length;
    return total + 1;
  }, 0);
  const canFoldSummary = summaryLineCount > summaryVisibleLines;

  return (
    <>
      <PageHero
        currentLabel={product.category}
        parents={[{ label: 'Sản phẩm', href: '/san-pham' }]}
        onNavigate={onNavigate}
        className={styles.compactHero}
      />

      <section className={`${styles.detailSection} section`} aria-labelledby="product-detail-title">
        <div className="container">
          <div className={styles.detailGrid}>
            <ProductGallery
              images={product.imageUrls?.length ? product.imageUrls : [product.imageUrl]}
              alt={product.imageAlt}
              credit={product.imageCredit}
            />
            <div className={styles.productCopy}>
              {/* The path above already names the category, so the name stands alone. */}
              <h1 id="product-detail-title">{product.title}</h1>
              {detailBlocks.length > 0 && (
                <div className={styles.detailCopy}>
                  {detailBlocks.map((block, index) => {
                    if (block.kind === 'list') {
                      return (
                        <ul className={styles.detailList} key={`detail-list-${index}`}>
                          {block.items.map((item, itemIndex) => (
                            <li key={`detail-item-${index}-${itemIndex}`}>{item}</li>
                          ))}
                        </ul>
                      );
                    }

                    if (block.kind === 'table') {
                      return (
                        <dl className={styles.specs} key={`detail-table-${index}`}>
                          {/* Sheet cells can repeat a label, so the row index keeps keys unique. */}
                          {block.rows.map((row, rowIndex) => (
                            <div
                              key={`detail-row-${index}-${rowIndex}`}
                              className={`${styles.specRow} ${row.isNote ? styles.specRowNote : ''}`.trim()}
                            >
                              <dt>{row.label}</dt>
                              <dd>{row.value}</dd>
                            </div>
                          ))}
                        </dl>
                      );
                    }

                    return (
                      <p
                        className={block.kind === 'heading' ? styles.detailHeading : undefined}
                        key={`detail-line-${index}`}
                      >
                        {block.text}
                      </p>
                    );
                  })}
                </div>
              )}
              {product.highlights && product.highlights.length > 0 && (
                <ul className={styles.highlights}>
                  {product.highlights.map((highlight) => (
                    <li key={highlight}><Check aria-hidden="true" size={17} /><span>{highlight}</span></li>
                  ))}
                </ul>
              )}
              <ul className={styles.orderNotes} aria-label="Thông tin liên hệ đặt hàng">
                {productOrderNotes.map((note) => (
                  <li key={note.label}>
                    <span className={styles.orderCheck} aria-hidden="true"><Check size={11} strokeWidth={3.5} /></span>
                    <span>{note.label}: {note.value}</span>
                  </li>
                ))}
              </ul>

              <ButtonLink href="/lien-he" onNavigate={onNavigate}>Tư vấn sản phẩm</ButtonLink>
            </div>
          </div>

          {/* The sheet's `mô tả` sits under both the photo and the specs. */}
          {summaryBlocks.length > 0 && (
            <section className={styles.summaryBlock} aria-labelledby="product-summary-title">
              <h2 id="product-summary-title" className={styles.summaryTitle}>Mô tả</h2>

              <div
                id="product-summary-content"
                className={`${styles.summaryContent} ${canFoldSummary && !isSummaryOpen ? styles.summaryFolded : ''}`.trim()}
              >
                {summaryBlocks.map((block, index) => {
                  if (block.kind === 'list') {
                    return (
                      <ul className={styles.summaryList} key={`summary-list-${index}`}>
                        {block.items.map((item, itemIndex) => (
                          <li key={`summary-item-${index}-${itemIndex}`}>{item}</li>
                        ))}
                      </ul>
                    );
                  }

                  if (block.kind === 'table') {
                    return (
                      <dl className={`${styles.specs} ${styles.summarySpecs}`} key={`summary-table-${index}`}>
                        {block.rows.map((row, rowIndex) => (
                          <div key={`summary-row-${index}-${rowIndex}`} className={styles.specRow}>
                            <dt>{row.label}</dt>
                            <dd>{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    );
                  }

                  const lineClass = block.kind === 'lead'
                    ? styles.summaryLead
                    : block.kind === 'heading'
                      ? styles.summaryHeading
                      : styles.summaryLine;

                  return <p className={lineClass} key={`summary-line-${index}`}>{block.text}</p>;
                })}
              </div>

              {canFoldSummary && (
                <button
                  type="button"
                  className={styles.summaryToggle}
                  aria-expanded={isSummaryOpen}
                  aria-controls="product-summary-content"
                  onClick={() => setIsSummaryOpen((open) => !open)}
                >
                  {isSummaryOpen ? 'Thu gọn' : 'Xem thêm'}
                  <ChevronDown
                    aria-hidden="true"
                    size={16}
                    className={isSummaryOpen ? styles.summaryToggleOpen : ''}
                  />
                </button>
              )}
            </section>
          )}
        </div>
      </section>

      {/* The catalogue neighbours, so a visitor landing from search can keep browsing. */}
      {relatedProducts.length > 0 && (
        <section className={`${styles.relatedSection} section`} aria-labelledby="product-related-title">
          <div className="container">
            <h2 id="product-related-title" className={styles.relatedTitle}>Sản phẩm liên quan</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((item) => (
                <InoxProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {(Boolean(product.useCases?.length) || product.showMaterialReferences) && (
        <section className={`${styles.usesSection} section section--tint`} aria-label="Thông tin bổ sung về sản phẩm">
          <div className="container">
            {product.useCases && product.useCases.length > 0 && (
              <div className={styles.usesGrid}>
                <div>
                  <p className="eyebrow">Gợi ý sử dụng</p>
                  <h2 id="product-uses-title" className="section-heading">Lựa chọn theo không gian và nhu cầu thực tế.</h2>
                  <p className="body-copy">Các gợi ý dưới đây là những không gian thường gặp, không phải danh sách công trình hay cam kết ứng dụng riêng của Tân Hoàng Phát.</p>
                </div>
                <ul className={styles.useCases}>
                  {product.useCases.map((useCase) => <li key={useCase}>{useCase}</li>)}
                </ul>
              </div>
            )}
            {product.showMaterialReferences && (
              <div className={styles.references}>
                <h3>Tham khảo về đặc tính vật liệu inox</h3>
                <p>Đặc tính vệ sinh phụ thuộc vào thiết kế bề mặt, gia công, chủng loại vật liệu và quy trình bảo dưỡng. Inox không có tác dụng kháng khuẩn chủ động.</p>
                <ul>
                  {materialReferences.map((reference) => (
                    <li key={reference.url}>
                      <a href={reference.url} target="_blank" rel="noreferrer">
                        {reference.title}<ExternalLink aria-hidden="true" size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
