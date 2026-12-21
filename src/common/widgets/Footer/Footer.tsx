import Image from "next/image";
import paymentChannels from "@/images/brand/sslcommerz-payment-channels.png";
import payWith from "@/images/brand/sslcommerz-pay-with.png";
import { footerColumns } from "@/shared/config/footer";
import { company, site } from "@/shared/config/site";
import { CallButton } from "./components/CallButton";
import { FooterColumn } from "./components/FooterColumn";
import { Newsletter } from "./components/Newsletter";

const PAYMENT_ALT =
  "Pay with cards (Visa, Mastercard, American Express, UnionPay, Diners Club, DBBL Nexus), mobile banking (bKash, Nagad, Rocket, Upay and more), internet banking and e-wallets. Verified by SSLCommerz.";

export function Footer() {
  return (
    <footer className="bg-inverse-deep pt-10 pb-4 text-ink-inverse">
      <div className="container-page">
        <div className="lg:flex lg:flex-row-reverse lg:justify-between lg:gap-4">
          <Newsletter />

          <div className="grid gap-4 md:grid-cols-3 lg:flex-1">
            {footerColumns.map((column, index) => (
              <FooterColumn
                key={column.title}
                {...column}
                lead={index === 0 ? <CallButton /> : null}
              />
            ))}
          </div>
        </div>

        {/* SSLCommerz requires the trade license number and its payment banner
            here; the registered address is the shop address already shown in
            the newsletter column. */}
        <div className="flex flex-col items-center gap-1 pt-6 text-center text-sm md:flex-row md:justify-between md:gap-4 md:text-left">
          <p className="font-medium">
            Copyright @ {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-ink-inverse-muted">Trade License No. {company.tradeLicense}</p>
        </div>

        {/* SSLCommerz's own banners: the wide strip from tablets up, and on
            phones the grouped panel, whose logos stay readable when narrow. */}
        <div className="mt-4 overflow-hidden rounded-control bg-surface">
          <Image
            src={payWith}
            alt={PAYMENT_ALT}
            sizes="(min-width: 1280px) 1250px, 100vw"
            className="hidden h-auto w-full md:block"
          />
          <Image
            src={paymentChannels}
            alt={PAYMENT_ALT}
            sizes="100vw"
            className="h-auto w-full md:hidden"
          />
        </div>
      </div>
    </footer>
  );
}
