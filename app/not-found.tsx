import type { Metadata } from "next";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found | Diamond Capital Oasis",
  robots: { index: false, follow: false },
};

const settings = {
  phone: "+968 93837340",
  email: "info@hygienelinkstrading.com",
  whatsapp: "96893837340",
  markets: "OMAN · UAE · QATAR",
  address: "Barka, Sultanate of Oman / Dubai Investment Park 1, Dubai, UAE",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="not-found">
        <div className="shell">
          <span>404</span>
          <p className="eyebrow">PAGE NOT FOUND</p>
          <h1>Let’s get you back to the catalog.</h1>
          <p>
            The page may have moved, but our product ranges and enquiry team are
            ready.
          </p>
          <div>
            <a className="button button--primary" href="/catalog.html">
              Browse products
            </a>
            <a className="button button--outline" href="/contact.html">
              Contact us
            </a>
          </div>
        </div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
