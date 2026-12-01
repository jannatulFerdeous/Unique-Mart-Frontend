import Image from "next/image";
import paymentMethods from "@/images/brand/payment-methods.png";
import { footerColumns } from "@/shared/config/footer";
import { company, site } from "@/shared/config/site";
import { CallButton } from "./components/CallButton";
import { FooterColumn } from "./components/FooterColumn";
import { Newsletter } from "./components/Newsletter";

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

        {/* Copyright on the left, the payment methods banner on the right;
            stacked on phones. SSLCommerz requires the trade license number and
            its payment banner here; the registered address is the shop address
            already shown in the newsletter column. */}
        <div className="flex flex-col items-center gap-4 pt-6 md:flex-row md:justify-between">
          <div className="min-w-0 text-center md:text-left">
            <p className="text-sm font-medium">
              Copyright @ {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p className="mt-1 text-sm text-ink-inverse-muted">
              Trade License No. {company.tradeLicense}
            </p>
          </div>
          <Image
            src={paymentMethods}
            alt="Payment methods: American Express, bKash, DBBL, Diners Club, Mastercard, Nagad, Tap, Upay, Visa and OK Wallet, through SSLCommerz"
            sizes="(min-width: 768px) 400px, 100vw"
            className="h-auto w-full md:w-100 md:max-w-[46%]"
          />
        </div>
      </div>
    </footer>
  );
}
