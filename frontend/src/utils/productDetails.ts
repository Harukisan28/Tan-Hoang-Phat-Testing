export interface ProductSpec {
  label: string;
  value: string;
  /** A "Chú ý / Lưu ý" row, which the detail page sets in green. */
  isNote?: boolean;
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
      /* "•⇥Kết cấu…" is a bullet, so it stays a line of its own with its marker. */
      if (/^[^\p{L}\p{N}]+$/u.test(tableLabel)) {
        intro.push(line.replace(/\t+/gu, ' ').trim());
        continue;
      }
      specs.push({ label: tableLabel, value: tableMatch[2].trim() });
      continue;
    }

    /* A bulleted line is prose, even when it contains a colon. */
    if (/^[•·▪◦*+\-–]\s+/u.test(line)) {
      intro.push(line);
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

export type DetailBlock =
  | { kind: 'lead'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'body'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; rows: ProductSpec[] };

/** ", -, •, +" and friends, when they open a line. */
const bulletPattern = /^[•·▪◦*+\-–]\s+/u;

/**
 * Reads a `mô tả` cell into ordered blocks, so a spec table stays under the
 * section heading it belongs to.
 *
 * A line is a table row when it holds two columns (a Tab, or "Nhãn: giá trị"),
 * a list item when it opens with a bullet, and prose otherwise. A bullet that
 * ends in a colon ("+ Ứng dụng thực tế:") is a sub-heading rather than an item.
 */
export function parseDetailBlocks(value: string): DetailBlock[] {
  const blocks: DetailBlock[] = [];

  const pushRow = (label: string, rowValue: string) => {
    const row: ProductSpec = noteLabels.has(label.toLocaleLowerCase('vi'))
      ? { label, value: rowValue, isNote: true }
      : { label, value: rowValue };

    const last = blocks[blocks.length - 1];
    if (last && last.kind === 'table') last.rows.push(row);
    else blocks.push({ kind: 'table', rows: [row] });
  };

  const pushItem = (text: string) => {
    const last = blocks[blocks.length - 1];

    if (/:\s*$/u.test(text)) {
      blocks.push({ kind: 'heading', text: text.replace(/:\s*$/u, '') });
      return;
    }

    if (last && last.kind === 'list') last.items.push(text);
    else blocks.push({ kind: 'list', items: [text] });
  };

  for (const rawLine of splitLines(value)) {
    const line = rawLine.trim();
    const isBullet = bulletPattern.test(line);

    if (!isBullet) {
      const tableMatch = /^([^\t]{1,60}?)\t+(.+)$/u.exec(line);
      if (tableMatch) {
        pushRow(tableMatch[1].trim(), tableMatch[2].trim());
        continue;
      }

      const match = /^([^:]{2,40}?)\s*:\s*(.*)$/u.exec(line);
      const colonLabel = match?.[1]?.trim() ?? '';
      const colonValue = match?.[2]?.trim() ?? '';

      if (colonLabel && colonValue) {
        pushRow(colonLabel, colonValue);
        continue;
      }

      // "Mã :" with an empty value carries no information.
      if (colonLabel) continue;
    }

    if (isBullet) {
      const item = line.replace(bulletPattern, '').replace(/\t+/gu, ' ').trim();
      if (item) pushItem(item);
      continue;
    }

    blocks.push({ kind: classifySummaryLine(line), text: line });
  }

  return blocks;
}

/** One-line summary for cards and page headers when the cell holds specs only. */
export function summarizeProductDetails(details: string, maxLength = 160): string {
  const { intro, specs } = parseProductDetails(details);
  /* Card copy is one flat line, so the sheet's bullet markers are dropped. */
  const source = intro.length > 0
    ? intro.map((line) => line.replace(bulletPattern, '').trim()).filter(Boolean).join(' ')
    : specs.map((spec) => spec.value).join(' – ');

  const text = (source || details.replace(/\s+/g, ' ').trim());
  if (text.length <= maxLength) return text;

  const cutoff = text.lastIndexOf(' ', maxLength - 1);
  return `${text.slice(0, cutoff > 80 ? cutoff : maxLength - 1).trim()}…`;
}
