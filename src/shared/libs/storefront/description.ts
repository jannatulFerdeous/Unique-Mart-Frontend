import "server-only";

import sanitizeHtml from "sanitize-html";
import { toRichText } from "@/shared/utils/richText";

const ALIGNABLE = ["p", "h2", "h3", "h4", "h5"];

const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    ...ALIGNABLE,
    "br", "strong", "b", "em", "i", "u", "s", "mark", "sup", "sub", "code", "pre",
    "ul", "ol", "li", "blockquote", "a", "hr", "img",
  ],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    img: ["src", "alt", "loading", "decoding"],
    ol: ["start"],
    ul: ["data-type"],
    li: ["data-type", "data-checked"],
    ...Object.fromEntries(ALIGNABLE.map((tag) => [tag, ["style"]])),
  },
  allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["https"] },
  transformTags: {
    h1: "h2",
    h6: "h5",
    a: sanitizeHtml.simpleTransform("a", { target: "_blank", rel: "noopener noreferrer nofollow" }),
    img: sanitizeHtml.simpleTransform("img", { loading: "lazy", decoding: "async" }),
  },
  exclusiveFilter: (frame) => frame.tag === "img" && !frame.attribs.src,
};

export const descriptionHtml = (description?: string | null): string => {
  const html = sanitizeHtml(toRichText(description), OPTIONS);
  return html.includes("<img") || html.replace(/<[^>]*>|&nbsp;/g, "").trim() ? html : "";
};
