import Link from "next/link";
import { footerQuickLinks, footerResourceLinks } from "@/lib/data";

export const Footer = () => {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-900 py-14 text-neutral-300">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="text-xl font-semibold tracking-tight text-white">
              BOCRA
            </span>
            <p className="max-w-xs text-sm leading-6 text-neutral-400">
              Botswana Communications Regulatory Authority. Regulating the communications sector for a connected and digitally driven society.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {footerQuickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Resources</h3>
            <ul className="flex flex-col gap-2">
              {footerResourceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Contact Us</h3>
            <ul className="flex flex-col gap-3 text-sm text-neutral-400">
              <li>
                <span className="block font-medium text-neutral-300">
                  Address
                </span>
                <span>
                  Plot 50671 Independence Avenue
                  <br />
                  Gaborone, Botswana
                </span>
              </li>

              <li>
                <span className="block font-medium text-neutral-300">
                  Phone
                </span>
                <span>+267 395 7755</span>
              </li>

              <li>
                <span className="block font-medium text-neutral-300">
                  Email
                </span>
                <a
                  href="mailto:info@bocra.org.bw"
                  className="hover:text-white transition-colors"
                >
                  info@bocra.org.bw
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-6 md:flex-row">
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} Botswana Communications Regulatory Authority. All Rights Reserved.
          </p>
          <p className="text-xs text-neutral-500">
            Remastered for excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};
