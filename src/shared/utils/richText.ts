const STARTS_AS_HTML = /^<(p|h[1-6]|ul|ol|blockquote|pre|hr|img|div)\b/i;

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const plainToHtml = (text: string) =>
  text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
    .join("");

export const toRichText = (text?: string | null): string => {
  if (!text?.trim()) return "";
  return STARTS_AS_HTML.test(text.trim()) ? text : plainToHtml(text);
};
