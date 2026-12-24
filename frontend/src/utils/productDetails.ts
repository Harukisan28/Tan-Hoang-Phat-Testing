export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductDetails {
  /** Lines without a "Nhãn: giá trị" shape, shown as a short intro. */
  intro: string[];
  /** "Nhãn: giá trị" lines rendered as a spec table. */
  specs: ProductSpec[];
  /** Note lines such as "Chú ý" or "Lưu ý", rendered after the specs with emphasis. */
  notes: ProductSpec[];
}

const noteLabels = new Set(['chú ý', 'lưu ý', 'ghi chú', 'chú thích']);

/* Tabs separate the two columns of the sheet's spec tables, so they are kept. */
const splitLines = (value: string): string[] => value
  .split(/\r?\n/)
  .map((line) => line.replace(/[^\S\t]+/gu, ' ').trim())
  .filter(Boolean);

/**
 * Reads the sheet `details` cell. A cell may hold several lines shaped
 * "Nhãn: giá trị"; those become specs, while anything else stays as prose.
 */
export function parseProductDetails(details: string): ProductDetails {
  const intro: string[] = [];
  const specs: ProductSpec[] = [];
  const notes: ProductSpec[] = [];

  for (const line of splitLines(details)) {
    // "Hạng mục⇥Thông số": a two-column table row.
    const tableMatch = /^(.{1,60}?)\t+(.+)$/u.exec(line);
    if (tableMatch) {
      const tableLabel = tableMatch[1].trim();
      /* "•⇥Kết cấu…" is a bullet, not a table, so the symbol is dropped. */
      if (/^[^\p{L}\p{N}]+$/u.test(tableLabel)) {
        intro.push(line.replace(/\t+/gu, ' ').slice(tableLabel.length).trim());
        continue;
      }
      specs.push({ label: tableLabel, value: tableMatch[2].trim() });
      continue;
    }

    const match = /^([^:]{2,40}?)\s*:\s*(.*)$/u.exec(line);
    const label = match?.[1]?.trim() ?? '';
    const value = match?.[2]?.trim() ?? '';

    if (label && value) {
      if (noteLabels.has(label.toLocaleLowerCase('vi'))) notes.push({ label, value });
      else specs.push({ label, value });
      continue;
    }

    // "Mã :" with an empty value carries no information, so it is dropped.
    if (label) continue;

    intro.push(line);
  }

  return { intro, specs, notes };
}

export type SummaryLineKind = 'lead' | 'heading' | 'body';

/**
 * The `mô tả` cell is written in Word-style levels: a line typed in capitals is
 * the block's own title (26px), a numbered line ("1. …", "2) …") is a topic
 * (22px), and the rest is body copy (16px). Tab-separated table rows are read
 * by `parseProductDetails` as specs and set one step smaller.
 */
export function classifySummaryLine(line: string): SummaryLineKind {
  const text = line.trim();
  if (!text) return 'body';

  const letters = text.replace(/[^\p{L}]/gu, '');
  /* A line with no words (a phone number and its icon, say) stays body copy. */
  if (letters.length === 0) return 'body';

  if (letters.length >= 8 && letters === letters.toLocaleUpperCase('vi')) return 'lead';

  if (/^\d{1,2}[.)]\s/u.test(text)) return 'heading';

  return 'body';
}

/** One-line summary for cards and page headers when the cell holds specs only. */
export function summarizeProductDetails(details: string, maxLength = 160): string {
  const { intro, specs } = parseProductDetails(details);
  const source = intro.length > 0
    ? intro.join(' ')
    : specs.map((spec) => spec.value).join(' – ');

  const text = (source || details.replace(/\s+/g, ' ').trim());
  if (text.length <= maxLength) return text;

  const cutoff = text.lastIndexOf(' ', maxLength - 1);
  return `${text.slice(0, cutoff > 80 ? cutoff : maxLength - 1).trim()}…`;
}
