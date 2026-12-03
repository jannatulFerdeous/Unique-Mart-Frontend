"use client";

import { Fragment, useState } from "react";
import type { ProductDetail } from "@/shared/config/catalog";
import { useGetProductReviewsQuery } from "@/redux/features/review/reviewApi";
import { cn } from "@/shared/utils/cn";
import { product_details_data } from "../config/constants";
import { ProductReviews } from "./ProductReviews";

type Props = {
  productId: string;
  detail?: ProductDetail;
};

export function ProductTabs({ productId, detail }: Props) {
  const { labels } = product_details_data;
  const { data: reviews = [] } = useGetProductReviewsQuery(productId);

  const tabs = product_details_data.tabs.filter((tab) => {
    if (tab.id === "specification") return Boolean(detail?.specs?.length);
    if (tab.id === "description") return Boolean(detail?.richDescription);
    return true;
  });
  const [active, setActive] = useState(tabs[0]?.id ?? "reviews");

  const hasFacts = tabs.some((tab) => tab.id !== "reviews");

  return (
    <div className="mt-14">
      {!hasFacts && <p className="mb-6 text-ink-muted">{labels.noSpecs}</p>}
      <div
        role="tablist"
        aria-label="Product information"
        className="flex gap-6 overflow-x-auto border-b border-line"
      >
        {tabs.map((tab) => {
          const current = tab.id === active;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={current}
              aria-controls={`panel-${tab.id}`}
              tabIndex={current ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={cn(
                "-mb-px shrink-0 border-b-2 px-1 pb-3 font-medium transition-colors",
                current
                  ? "border-tertiary text-tertiary"
                  : "border-transparent text-ink-muted hover:text-ink",
              )}
            >
              {tab.label}
              {tab.id === "reviews" && reviews.length > 0
                ? ` (${reviews.length})`
                : ""}
            </button>
          );
        })}
      </div>

      {active === "specification" && detail?.specs?.length ? (
        <div
          id="panel-specification"
          role="tabpanel"
          aria-labelledby="tab-specification"
          className="mt-6 overflow-x-auto"
        >
          <table className="w-full border-collapse text-left">
            <tbody>
              {detail.specs.map((group) => (
                <Fragment key={group.title}>
                  <tr>
                    <th
                      colSpan={2}
                      scope="colgroup"
                      className="bg-tertiary-soft px-4 py-3 font-bold text-tertiary"
                    >
                      {group.title}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr
                      key={`${group.title}-${row.label}`}
                      className="border-b border-line align-top"
                    >
                      <th
                        scope="row"
                        className="w-2/5 px-4 py-3 font-normal text-ink-muted md:w-1/4"
                      >
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-ink">
                        {row.value.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {active === "description" && detail?.richDescription ? (
        <div
          id="panel-description"
          role="tabpanel"
          aria-labelledby="tab-description"
          className="mt-6"
        >
          <h2 className="font-sans font-bold text-ink">
            {detail.richDescription.title}
          </h2>

          {/* SSLCommerz asks for stock status in the product description. */}
          <p className="mt-3 text-ink-muted">
            {labels.availability}{" "}
            <span
              className={cn(
                "ml-1 inline-block rounded-full px-2.5 py-0.5 text-sm font-bold",
                detail.inStock ? "bg-tertiary-soft text-tertiary" : "bg-danger-soft text-danger",
              )}
            >
              {detail.inStock ? labels.inStock : labels.outOfStock}
            </span>
          </p>

          {/* Sanitised on the server (shared/libs/storefront/description.ts). */}
          <div
            className="rich-text mt-4 leading-[1.85] text-ink-muted"
            dangerouslySetInnerHTML={{ __html: detail.richDescription.html }}
          />
        </div>
      ) : null}

      {active === "reviews" ? (
        <div
          id="panel-reviews"
          role="tabpanel"
          aria-labelledby="tab-reviews"
        >
          <ProductReviews productId={productId} />
        </div>
      ) : null}
    </div>
  );
}
