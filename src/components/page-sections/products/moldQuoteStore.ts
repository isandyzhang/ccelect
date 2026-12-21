export interface MoldOption {
  a: string;
  b: string;
  model: string;
}

export interface MoldQuoteItem extends MoldOption {
  quantity: number;
}

const storageKey = "ccelect-mold-quote-v1";
const changeEvent = "ccelect:mold-quote-change";
let memoryQuote: MoldQuoteItem[] | undefined;

export const moldQuoteKey = ({ a, b, model }: MoldOption) => JSON.stringify([a, b, model]);

export function isQuoteQuantity(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 1;
}

function isQuoteItem(value: unknown): value is MoldQuoteItem {
  if (!value || typeof value !== "object") return false;
  const { a, b, model, quantity } = value as Partial<MoldQuoteItem>;
  return typeof a === "string" && /^\d+(\.\d+)?$/.test(a) &&
    typeof b === "string" && /^\d+(\.\d+)?$/.test(b) &&
    typeof model === "string" && /^(?:WE|WT|WX|WXL|WP|WL)-\d+\/\d+$/.test(model) &&
    isQuoteQuantity(quantity);
}

export function readMoldQuote(): MoldQuoteItem[] {
  if (memoryQuote) return memoryQuote;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isQuoteItem) : [];
  } catch {
    return [];
  }
}

export function saveMoldQuote(items: MoldQuoteItem[]) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
    memoryQuote = undefined;
  } catch {
    memoryQuote = items;
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function addToMoldQuote(option: MoldOption, quantity: number) {
  const items = readMoldQuote();
  const key = moldQuoteKey(option);
  const existing = items.find((item) => moldQuoteKey(item) === key);
  const total = (existing?.quantity ?? 0) + quantity;
  if (!isQuoteQuantity(quantity) || !isQuoteQuantity(total)) return;

  const next = existing
    ? items.map((item) => item === existing ? { ...item, quantity: total } : item)
    : [...items, { ...option, quantity }];
  saveMoldQuote(next);
  return total;
}

export function watchMoldQuote(callback: () => void, signal?: AbortSignal) {
  window.addEventListener(changeEvent, callback, { signal });
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) callback();
  }, { signal });
}
