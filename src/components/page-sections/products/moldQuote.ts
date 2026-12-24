import {
  isQuoteQuantity,
  moldQuoteKey,
  readMoldQuote,
  saveMoldQuote,
  watchMoldQuote,
  type MoldQuoteItem,
} from "./moldQuoteStore";

interface QuoteRow {
  element: HTMLLIElement;
  quantity: HTMLInputElement;
}

export function setupMoldQuotePage(root: HTMLElement, signal: AbortSignal) {
  const empty = root.querySelector<HTMLElement>("[data-quote-empty]");
  const list = root.querySelector<HTMLUListElement>("[data-quote-list]");
  const summary = root.querySelector<HTMLElement>("[data-quote-summary]");
  const template = root.querySelector<HTMLTemplateElement>("[data-quote-row]");
  const email = root.querySelector<HTMLAnchorElement>("[data-quote-email]");
  const copy = root.querySelector<HTMLButtonElement>("[data-quote-copy]");
  const line = root.querySelector<HTMLButtonElement>("[data-quote-line]");
  const lineFallback = root.querySelector<HTMLAnchorElement>("[data-quote-line-fallback]");
  const status = root.querySelector<HTMLElement>("[data-quote-status]");
  const preview = root.querySelector<HTMLDetailsElement>("[data-quote-preview]");
  const body = root.querySelector<HTMLTextAreaElement>("[data-quote-body]");
  const recipient = root.dataset.email;

  if (!empty || !list || !summary || !template || !email || !copy || !status || !preview || !body || !recipient) return;

  const rows = new Map<string, QuoteRow>();
  const subject = "W 系列詢價";

  const updateDraft = (message = "") => {
    const items = readMoldQuote();
    let quantitiesValid = true;

    for (const { quantity } of rows.values()) {
      const valid = isQuoteQuantity(quantity.valueAsNumber);

      if (valid) quantity.removeAttribute("aria-invalid");
      else quantity.setAttribute("aria-invalid", "true");
      quantitiesValid &&= valid;
    }

    list.hidden = items.length === 0;
    empty.hidden = !list.hidden;
    summary.hidden = list.hidden;
    summary.textContent = `共 ${items.length} 個品項`;
    preview.hidden = list.hidden || !quantitiesValid;
    copy.disabled = preview.hidden;
    if (line) line.disabled = preview.hidden;
    if (lineFallback) lineFallback.hidden = true;
    status.textContent = quantitiesValid ? message : "請將清單中的數量填為 1 以上的整數。";

    if (preview.hidden) {
      email.removeAttribute("href");
      email.setAttribute("aria-disabled", "true");
      body.value = "";
      return;
    }

    const lines = items.map((item, index) => {
      const detail = "powderCode" in item
        ? `熔粉 #${item.powderCode}｜${item.quantity} 盒`
        : `${item.model}｜A ${item.a} mm²｜B ${item.b} mm²｜${item.quantity} 個`;

      return `${index + 1}. ${detail}`;
    });
    const messageBody = ["您好，想詢價以下 W 系列品項：", "", ...lines, "", "謝謝。"].join("\r\n");

    body.value = messageBody;
    email.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageBody)}`;
    email.removeAttribute("aria-disabled");
  };

  const createRow = (item: MoldQuoteItem, key: string) => {
    const fragment = template.content.cloneNode(true) as DocumentFragment;
    const element = fragment.querySelector<HTMLLIElement>("li");
    const model = fragment.querySelector<HTMLElement>("[data-quote-model]");
    const conductors = fragment.querySelector<HTMLElement>("[data-quote-conductors]");
    const quantity = fragment.querySelector<HTMLInputElement>("[data-quote-row-quantity]");
    const unit = fragment.querySelector<HTMLElement>("[data-quote-unit]");
    const remove = fragment.querySelector<HTMLButtonElement>("[data-quote-remove]");

    if (!element || !model || !conductors || !quantity || !unit || !remove) return;

    const name = "powderCode" in item ? `熔粉 #${item.powderCode}` : item.model;
    const quantityUnit = "powderCode" in item ? "盒" : "個";

    model.textContent = name;
    conductors.textContent = "powderCode" in item ? "整盒詢價" : `導體 A ${item.a} mm²・導體 B ${item.b} mm²`;
    unit.textContent = `數量（${quantityUnit}）`;
    quantity.valueAsNumber = item.quantity;
    quantity.setAttribute("aria-label", `${name} 數量（${quantityUnit}）`);
    remove.setAttribute("aria-label", `刪除 ${name}`);

    quantity.addEventListener("input", () => {
      const value = quantity.valueAsNumber;

      if (!isQuoteQuantity(value)) {
        updateDraft();
        return;
      }
      saveMoldQuote(readMoldQuote().map((entry) =>
        moldQuoteKey(entry) === key ? { ...entry, quantity: value } : entry
      ));
    });

    remove.addEventListener("click", () => {
      const neighbor = element.nextElementSibling ?? element.previousElementSibling;

      saveMoldQuote(readMoldQuote().filter((entry) => moldQuoteKey(entry) !== key));
      updateDraft(`已刪除 ${name}。`);
      (neighbor?.querySelector<HTMLButtonElement>("button") ??
        root.querySelector<HTMLAnchorElement>(".mold-quote__navigation a"))?.focus();
    });

    list.appendChild(fragment);
    rows.set(key, { element, quantity });
  };

  const render = () => {
    const items = readMoldQuote();
    const keys = new Set(items.map(moldQuoteKey));

    for (const [key, row] of rows) {
      if (keys.has(key)) continue;
      row.element.remove();
      rows.delete(key);
    }
    for (const item of items) {
      const key = moldQuoteKey(item);
      const row = rows.get(key);

      if (!row) createRow(item, key);
      else if (row.quantity !== document.activeElement || isQuoteQuantity(row.quantity.valueAsNumber)) {
        if (row.quantity.valueAsNumber !== item.quantity) row.quantity.valueAsNumber = item.quantity;
      }
    }
    updateDraft();
  };

  const copyDraft = async (openLine: boolean) => {
    const content = body.value;

    if (!content || copy.disabled) return;

    try {
      await navigator.clipboard.writeText(content);
    } catch {
      if (signal.aborted || body.value !== content) return;
      preview.open = true;
      body.focus();
      body.select();
      status.textContent = openLine
        ? "請複製已選取的詢價內容，再點「開啟 LINE 聊天」貼上。"
        : "無法自動複製，請複製下方已選取的詢價內容。";
      if (openLine && lineFallback) lineFallback.hidden = false;
      return;
    }

    if (signal.aborted || body.value !== content) return;
    if (lineFallback) lineFallback.hidden = true;
    status.textContent = openLine ? "已複製詢價內容，請到 LINE 聊天貼上。" : "已複製詢價內容。";
    if (openLine && lineFallback) window.location.assign(lineFallback.href);
  };

  copy.addEventListener("click", () => void copyDraft(false), { signal });
  line?.addEventListener("click", () => void copyDraft(true), { signal });

  watchMoldQuote(render, signal);
  render();
}
