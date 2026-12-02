// Minimal UI translation for the direct PDF editor (cute-paw fork).
// Applies i18n/<lang>.json to elements carrying data-i18n, data-i18n-title
// and data-i18n-placeholder attributes. Keys are the last segment of the
// attribute value (e.g. "tools:editPdfText.tipBold" -> "tipBold").
const lang = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
const SUPPORTED = ['ru'];

const short = (key) => key.split('.').pop();

function apply(dict) {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll('[data-i18n-title]')) {
    const v = dict[short(el.dataset.i18nTitle)];
    if (v) el.title = v;
  }
  for (const el of document.querySelectorAll('[data-i18n-placeholder]')) {
    const v = dict[short(el.dataset.i18nPlaceholder)];
    if (v) el.placeholder = v;
  }
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const v = dict[short(el.dataset.i18n)];
    if (!v) continue;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.nodeValue.trim();
      if (text) {
        node.nodeValue = node.nodeValue.replace(text, () => v);
        break;
      }
    }
  }
}

if (SUPPORTED.includes(lang)) {
  fetch(new URL(`./i18n/${lang}.json?v=cp2`, import.meta.url))
    .then((r) => (r.ok ? r.json() : null))
    .then((dict) => dict && apply(dict))
    .catch(() => {});
}
