import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronDown,
  Globe,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useTheme } from "./ThemeContext";
import { COMPANY, PRODUCTS } from "../data/siteData";

interface SiteLayoutProps {
  pageTitle: string;
  theme?: "dark" | "light";
  children: ReactNode;
}

export function SiteLayout({
  pageTitle,
  theme = "light",
  children,
}: SiteLayoutProps) {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { theme: colorMode, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  useEffect(() => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
    if (hash) {
      const targetId = hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setProductsMenuOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsMenuOpen(false);
      }
    };
    const handleScroll = () => {
      setProductsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleAnchorNav = (sectionId: string) => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
    if (pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const isEnterpriseCanvas = theme === "dark";
  const toggleLabel =
    colorMode === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-200 ${
        isEnterpriseCanvas
          ? "enterprise-canvas text-[#0C243B] dark:text-[#F8FAFC]"
          : "bg-[#F8FBFE] text-[#102F4C] dark:bg-[#040B18] dark:text-[#F8FAFC]"
      }`}
    >
      {/* Sticky Full-Width Enterprise Header */}
      <header className="sticky top-0 z-50 border-b border-[#DCE3EB] bg-white/95 backdrop-blur-md transition-colors duration-200 dark:border-[#1E2D42] dark:bg-[#0B1320]/95">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="flex h-[64px] items-center justify-between gap-4 sm:gap-6">
            {/* Left: TwinSoft Lab vector mark + wordmark */}
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:rounded-sm"
              aria-label="TwinSoft Lab home"
            >
              <BrandMark variant="default" className="h-[28px] w-auto shrink-0 sm:h-[30px]" />
              <span className="text-[19px] leading-none tracking-[-0.03em] text-[#0F2236] dark:text-[#F1F5F9]">
                <strong className="font-bold">TwinSoft</strong>{" "}
                <span className="font-normal text-[#4A6073] dark:text-[#CBD5E1]">Lab</span>
              </span>
            </Link>

            {/* Center links */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 lg:flex xl:gap-9"
            >
              {/* Products dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setProductsMenuOpen((prev) => !prev)}
                  aria-expanded={productsMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1.5 text-[14px] font-medium text-[#3D5266] transition-colors hover:text-[#0F2236] dark:text-[#CBD5E1] dark:hover:text-white"
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#5B7083] transition-transform duration-150 dark:text-[#94A3B8] ${
                      productsMenuOpen ? "rotate-180 text-[#123457] dark:text-[#5EC1DF]" : ""
                    }`}
                  />
                </button>

                {productsMenuOpen && (
                  <div
                    role="menu"
                    aria-label="TwinSoft Lab products"
                    className="absolute top-[calc(100%+14px)] left-0 w-[332px] rounded-lg border border-[#DCE3EB] bg-white p-2 shadow-[0_18px_42px_-18px_rgba(15,34,54,0.2)] dark:border-[#24344B] dark:bg-[#101B2C] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
                  >
                    {PRODUCTS.map((product) => (
                      <Link
                        key={product.slug}
                        role="menuitem"
                        to={`/products/${product.slug}`}
                        onClick={() => setProductsMenuOpen(false)}
                        className="group flex items-center justify-between gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[#F5F7FA] dark:hover:bg-[#16243A]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#DCE3EB] bg-white p-1.5 dark:border-[#263850] dark:bg-white">
                            <img
                              src={product.logoMarkUrl}
                              alt=""
                              className="h-full w-full object-contain"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-semibold text-[#0F2236] dark:text-[#F1F5F9]">
                              {product.name}
                            </p>
                            <p className="truncate text-[12px] text-[#5B7083] dark:text-[#94A3B8]">
                              {product.label}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#123457] dark:text-[#64748B] dark:group-hover:text-[#5EC1DF]" />
                      </Link>
                    ))}
                    <div className="mt-1.5 border-t border-[#E6ECF2] pt-1.5 dark:border-[#1E2D42]">
                      <Link
                        role="menuitem"
                        to="/products"
                        onClick={() => setProductsMenuOpen(false)}
                        className="flex items-center justify-between rounded-md px-3 py-2 text-[12.5px] font-semibold text-[#123457] transition-colors hover:bg-[#F5F7FA] dark:text-[#5EC1DF] dark:hover:bg-[#16243A]"
                      >
                        <span>Compare all five products</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleAnchorNav("solutions")}
                className="shrink-0 whitespace-nowrap py-1.5 text-[14px] font-medium text-[#334155] transition-colors hover:text-[#0C243B] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
              >
                Solutions
              </button>

              <button
                type="button"
                onClick={() => handleAnchorNav("enterprise")}
                className="shrink-0 whitespace-nowrap py-1.5 text-[14px] font-medium text-[#334155] transition-colors hover:text-[#0C243B] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
              >
                Enterprise
              </button>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap py-1.5 text-[14px] font-medium transition-colors ${
                    isActive
                      ? "text-[#0284C7] dark:text-[#38BDF8]"
                      : "text-[#334155] hover:text-[#0C243B] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
                  }`
                }
              >
                About
              </NavLink>

              <NavLink
                to="/careers"
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap py-1.5 text-[14px] font-medium transition-colors ${
                    isActive
                      ? "text-[#0284C7] dark:text-[#38BDF8]"
                      : "text-[#334155] hover:text-[#0C243B] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
                  }`
                }
              >
                Careers
              </NavLink>
            </nav>

            {/* Right: Theme switch + EN + Contact primary button */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={toggleLabel}
                title={toggleLabel}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D6E1EA] bg-[#F4F8FC] text-[#334155] transition-colors hover:border-[#0284C7]/40 hover:bg-[#E7F4F8] hover:text-[#0C243B] dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-[#CBD5E1] dark:hover:border-[#38BDF8]/40 dark:hover:bg-white/[0.08] dark:hover:text-[#F8FAFC]"
              >
                {colorMode === "dark" ? (
                  <Sun className="h-4 w-4 text-[#FBBF24]" />
                ) : (
                  <Moon className="h-4 w-4 text-[#1E3B52]" />
                )}
              </button>

              <span
                className="hidden text-[12px] font-medium tracking-[0.06em] text-[#64748B] dark:text-[#94A3B8] sm:inline-block"
                aria-label="Language: English"
              >
                EN
              </span>

              <Link
                to="/contact"
                className="btn-primary-glow hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-4 py-2 text-[13.5px] font-semibold sm:inline-flex"
              >
                <span>Contact</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6E1EA] bg-[#F4F8FC] text-[#0C243B] transition-colors hover:bg-[#E7F4F8] dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-[#F8FAFC] dark:hover:bg-white/[0.08] lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Navigation */}
          {mobileOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="border-t border-[#E2E8F0] py-3 dark:border-white/[0.08] lg:hidden"
            >
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                aria-expanded={mobileProductsOpen}
                className="flex min-h-[44px] w-full items-center justify-between border-b border-[#E2E8F0] text-[15px] font-medium text-[#0C243B] dark:border-white/[0.06] dark:text-[#E2E8F0]"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#64748B] transition-transform dark:text-[#94A3B8] ${
                    mobileProductsOpen ? "rotate-180 text-[#0284C7] dark:text-[#38BDF8]" : ""
                  }`}
                />
              </button>
              {mobileProductsOpen && (
                <div className="space-y-1 border-b border-[#E2E8F0] py-2 pl-2 dark:border-[#1E2D42]">
                  {PRODUCTS.map((product) => (
                    <Link
                      key={product.slug}
                      to={`/products/${product.slug}`}
                      className="flex min-h-[40px] items-center justify-between rounded-md px-2 text-[14px] text-[#3D5266] hover:bg-[#F5F7FA] hover:text-[#0F2236] dark:text-[#CBD5E1] dark:hover:bg-[#16243A] dark:hover:text-white"
                    >
                      <span className="flex items-center gap-2.5">
                        <img
                          src={product.logoMarkUrl}
                          alt=""
                          className="h-5 w-5 rounded bg-white p-0.5 object-contain"
                        />
                        <span>{product.name}</span>
                      </span>
                      <span className="text-[12px] text-[#5B7083]">{product.label}</span>
                    </Link>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => handleAnchorNav("solutions")}
                className="flex min-h-[44px] w-full items-center border-b border-[#E2E8F0] text-[15px] font-medium text-[#0C243B] dark:border-white/[0.06] dark:text-[#E2E8F0]"
              >
                Solutions
              </button>
              <button
                type="button"
                onClick={() => handleAnchorNav("enterprise")}
                className="flex min-h-[44px] w-full items-center border-b border-[#E2E8F0] text-[15px] font-medium text-[#0C243B] dark:border-white/[0.06] dark:text-[#E2E8F0]"
              >
                Enterprise
              </button>
              <Link
                to="/about"
                className="flex min-h-[44px] items-center border-b border-[#E2E8F0] text-[15px] font-medium text-[#0C243B] dark:border-white/[0.06] dark:text-[#E2E8F0]"
              >
                About
              </Link>
              <Link
                to="/careers"
                className="flex min-h-[44px] items-center border-b border-[#E2E8F0] text-[15px] font-medium text-[#0C243B] dark:border-white/[0.06] dark:text-[#E2E8F0]"
              >
                Careers
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-h-[44px] w-full items-center justify-between border-b border-[#E2E8F0] text-[15px] font-medium text-[#0C243B] dark:border-white/[0.06] dark:text-[#E2E8F0]"
              >
                <span>Appearance</span>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-[#0284C7] dark:text-[#38BDF8]">
                  {colorMode === "dark" ? (
                    <>
                      <Sun className="h-4 w-4 text-[#FBBF24]" />
                      <span>Dark</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-[#1E3B52]" />
                      <span>Light</span>
                    </>
                  )}
                </span>
              </button>
              <Link
                to="/contact"
                className="btn-primary-glow mt-4 mb-1 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 text-[14px] font-semibold"
              >
                <span>Contact</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* 11. Global 5-Column Footer */}
      <footer className="border-t border-[#DCE3EB] bg-[#F5F7FA] text-[#0F2236] transition-colors duration-200 dark:border-[#1E2D42] dark:bg-[#080F18] dark:text-[#F1F5F9]">
        <div className="mx-auto w-full max-w-[1320px] px-5 pt-16 pb-10 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] lg:gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <BrandMark variant="default" className="h-[26px] w-auto" />
                <span className="text-[18px] leading-none tracking-[-0.03em] text-[#0F2236] dark:text-[#F1F5F9]">
                  <strong className="font-bold">TwinSoft</strong>{" "}
                  <span className="font-normal text-[#4A6073] dark:text-[#CBD5E1]">Lab</span>
                </span>
              </Link>
              <p className="mt-4 max-w-[260px] text-[13.5px] leading-6 text-[#4A6073] dark:text-[#94A3B8]">
                Practical desktop and operations software for retail shops,
                grain markets, pesticide stores, and support teams.
              </p>
              <p className="mt-3 text-[13px] font-medium text-[#3D5266] dark:text-[#CBD5E1]">
                {COMPANY.officeCity}
              </p>
            </div>

            {/* Products */}
            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5B7083]">
                Products
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {PRODUCTS.map((product) => (
                  <li key={product.slug}>
                    <Link
                      to={`/products/${product.slug}`}
                      className="text-[#3D5266] transition-colors hover:text-[#123457] dark:text-[#CBD5E1] dark:hover:text-[#5EC1DF]"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link to="/about" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/contact?topic=Product+inquiry" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    Partners
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Resources
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link to="/products" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link to="/trust" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    System Status
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Legal
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link to="/info/privacy" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/info/terms" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="/trust" className="text-[#334155] transition-colors hover:text-[#0284C7] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Authentic Product Family Strip (Inspired by Enterprise Reference Footer) */}
          <div className="mt-12 flex flex-col gap-5 border-t border-[#D6E1EA] pt-8 dark:border-white/[0.08] lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B7083] dark:text-[#94A3B8]">
                Our Software
              </span>
              {PRODUCTS.map((product) => (
                <Link
                  key={product.slug}
                  to={`/products/${product.slug}`}
                  className="inline-flex items-center gap-2 rounded-md border border-[#D6E1EA] bg-white px-2.5 py-1.5 text-[12px] font-semibold text-[#0F2236] transition-colors hover:border-[#205F92] dark:border-white/15 dark:bg-white dark:text-[#0F2236] dark:hover:border-[#5EC1DF]"
                >
                  <img
                    src={product.logoMarkUrl}
                    alt={`${product.name} logo`}
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                  <span className="whitespace-nowrap">{product.name}</span>
                </Link>
              ))}
            </div>
            <p className="text-[12px] text-[#5B7083] dark:text-[#94A3B8] lg:text-right">
              {COMPANY.officeAddress}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#D6E1EA] pt-6 text-[13px] text-[#64748B] dark:border-white/[0.08] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 TwinSoft Lab. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a
                href={`mailto:${COMPANY.email}`}
                aria-label="Email TwinSoft Lab"
                className="text-[#64748B] transition-colors hover:text-[#0284C7] dark:hover:text-[#38BDF8]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Contact TwinSoft Lab"
                className="text-[#64748B] transition-colors hover:text-[#0284C7] dark:hover:text-[#38BDF8]"
              >
                <MessageSquare className="h-4 w-4" />
              </Link>
              <Link
                to="/"
                aria-label="TwinSoft Lab website"
                className="text-[#64748B] transition-colors hover:text-[#0284C7] dark:hover:text-[#38BDF8]"
              >
                <Globe className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
