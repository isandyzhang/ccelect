export interface MoldOption {
  a: string;
  b: string;
  model: string;
  weldMetal?: string;
}

interface PowderQuote {
  powderCode: number;
  boxes: number;
}

export type MoldQuoteItem = (Omit<MoldOption, "weldMetal"> | { powderCode: number }) & {
  quantity: number;
};

const storageKey = "ccelect-mold-quote-v1";
const changeEvent = "ccelect:mold-quote-change";
let memoryQuote: MoldQuoteItem[] | undefined;

export const moldQuoteKey = (item: MoldQuoteItem) =>
  "powderCode" in item ? `powder:${item.powderCode}` : JSON.stringify([item.a, item.b, item.model]);

export function isQuoteQuantity(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 1;
}

export function getPowderCode(weldMetal: string | undefined) {
  const match = weldMetal?.match(/^(?:[1-9]\d*x)?([1-9]\d*)$/);
  const code = Number(match?.[1]);

  return isQuoteQuantity(code) ? code : undefined;
}

export function getPowderEstimate(powderCode: number | undefined, packs: number) {

  if (!isQuoteQuantity(powderCode) || !isQuoteQuantity(packs)) return;

  const packsPerBox = powderCode <= 65 ? 20 : 10;

  return { powderCode, boxes: Math.ceil(packs / packsPerBox) };
}

function isQuoteItem(value: unknown): value is MoldQuoteItem {
  if (!value || typeof value !== "object") return false;
  if (!("quantity" in value) || !isQuoteQuantity(value.quantity)) return false;
  if ("powderCode" in value) return isQuoteQuantity(value.powderCode);
  const { a, b, model } = value as Partial<MoldOption>;

  return typeof a === "string" && /^\d+(\.\d+)?$/.test(a) &&
    typeof b === "string" && /^\d+(\.\d+)?$/.test(b) &&
    typeof model === "string" && /^(?:WE|WT|WX|WXL|WP|WL)-\d+\/\d+$/.test(model);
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

export function addToMoldQuote({ a, b, model }: MoldOption, quantity: number, powder?: PowderQuote) {
  const items = readMoldQuote();
  const additions: MoldQuoteItem[] = [{ a, b, model, quantity }];

  if (powder) additions.push({ powderCode: powder.powderCode, quantity: powder.boxes });

  const next = [...items];
  const totals: number[] = [];

  for (const addition of additions) {
    if (!isQuoteItem(addition)) return;
    const key = moldQuoteKey(addition);
    const index = next.findIndex((item) => moldQuoteKey(item) === key);
    const total = (next[index]?.quantity ?? 0) + addition.quantity;

    if (!isQuoteQuantity(total)) return;

    const updated = { ...addition, quantity: total };

    if (index === -1) next.push(updated);
    else next[index] = updated;
    totals.push(total);
  }
  saveMoldQuote(next);
  return totals[0];
}

export function watchMoldQuote(callback: () => void, signal?: AbortSignal) {
  window.addEventListener(changeEvent, callback, { signal });
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) callback();
  }, { signal });
}
