import { useEffect, useMemo, useRef, useState } from 'react';
import {
  WifiOff, ShoppingCart, Package, FileText, BookOpen, Repeat,
  Users, Database, ScanLine, Search, Plus, Minus, Trash2, Check,
  Download, MapPin, MessageCircle, Mail, Menu, X, ArrowRight,
  CheckCircle2, Sparkles, ChevronDown, Monitor, Wheat, Headset, Store, ArrowUpRight,
} from 'lucide-react';

const COMPANY = 'TwinsoftLab';
const DOWNLOAD_URL =
  'https://github.com/salevix/TwinSoft.github.io/releases/download/v0.9.63/Salevix-ONE-Setup-0.9.63-x64.exe';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add('animate-fade-up');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    el.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

const LOGO_SRC = '/WhatsApp_Image_2026-11-29_at_3.35.47_PM.jpeg';

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <img
      src={LOGO_SRC}
      alt="TwinsoftLab"
      className={compact ? 'h-10 w-12 rounded-lg object-cover object-center' : 'h-12 w-36 rounded-lg object-contain'}
    />
  );
}

function Header({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#products', label: 'Products' },
    { href: '#features', label: 'Capabilities' },
    { href: '#businesses', label: 'Industries' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/85 backdrop-blur-md border-b border-ink-100 shadow-soft' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <BrandLogo />
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-600 hover:text-primary-700 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="btn-outline">
            Request a demo
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-ink-700 hover:bg-ink-100"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-100 bg-white">
          <div className="container-x py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-ink-700 hover:bg-primary-50 hover:text-primary-700"
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2">
              Request a demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-tech relative overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container-x relative grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <p className="eyebrow text-accent-300 animate-fade-up">
            <Sparkles size={14} /> SOFTWARE FOR THE WAY YOU WORK
          </p>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-[1.05] text-white animate-fade-up" style={{ animationDelay: '60ms' }}>
            One company.
            <br />
            <span className="text-accent-300">Every business.</span>
          </h1>
          <p className="mt-6 text-lg text-blue-100 leading-relaxed max-w-2xl animate-fade-up" style={{ animationDelay: '120ms' }}>
            TwinsoftLab creates focused software that helps businesses sell, manage, connect and grow — from the shop counter to the grain market.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '180ms' }}>
            <a href="#products" className="btn bg-white text-primary-800 hover:bg-blue-50 hover:-translate-y-0.5">
              Explore our products <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn border border-white/30 text-white hover:bg-white/10">
              Talk to our team
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-blue-100 animate-fade-up" style={{ animationDelay: '240ms' }}>
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent-300" /> Built for real businesses</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent-300" /> Simple to start</span>
          </div>
        </div>
        <div className="relative hidden lg:block animate-float">
          <div className="absolute -inset-8 rounded-[3rem] bg-accent-400/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
            <div className="rounded-[1.5rem] bg-white p-8 min-h-[330px] flex flex-col justify-between">
              <BrandLogo />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-600">Technology with purpose</p>
                <p className="mt-3 font-display text-3xl font-bold text-ink-900">Make work feel simpler.</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">Powerful tools, designed around the people who use them every day.</p>
              </div>
              <div className="flex gap-2">
                <span className="h-2 flex-1 rounded-full bg-primary-600" /><span className="h-2 w-1/3 rounded-full bg-accent-400" /><span className="h-2 w-1/5 rounded-full bg-ink-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const PRODUCTS = [
  { icon: Monitor, image: '/WhatsApp_Image_2026-11-29_at_3.45.33_PM.jpeg', name: 'Salevix ONE', tag: 'Complete ERP', color: 'from-primary-600 to-blue-900', desc: 'Offline-first ERP for shops and supermarkets. Billing, inventory, accounts, staff and reports in one place.', bullets: ['Offline billing & inventory', 'Reports, ledgers & vouchers', 'Windows desktop app'], href: '#preview' },
  { icon: Wheat, image: '/WhatsApp_Image_2026-11-28_at_8.17.45_AM.jpg', name: 'Grainvix', tag: 'Galla Mandi Suite', color: 'from-amber-500 to-orange-700', desc: 'A purpose-built platform for galla mandis to manage arrivals, deals, commission and daily market operations.', bullets: ['Market arrivals & deals', 'Party and commission records', 'Clear daily reporting'], href: '#contact' },
  { icon: Headset, image: '/WhatsApp_Image_2026-11-29_at_3.45.34_PM.jpeg', name: 'Anyvix', tag: 'Remote Support', color: 'from-cyan-500 to-teal-700', desc: 'Secure, simple remote desktop software that helps your team connect, support and solve problems from anywhere.', bullets: ['Fast remote connections', 'Easy support sessions', 'Designed for teams'], href: '#contact' },
  { icon: Store, image: '/WhatsApp_Image_2026-11-27_at_11.31.35_AM.jpg', name: 'Retailvix POS', tag: 'Retail POS', color: 'from-slate-700 to-slate-950', desc: 'A modern point-of-sale experience for growing retail stores that need speed, accuracy and control.', bullets: ['Fast checkout workflows', 'Product and stock control', 'Sales insights at a glance'], href: '#preview' },
];

function Products() {
  const ref = useReveal();
  return (
    <section id="products" className="section bg-ink-50/60 border-y border-ink-100">
      <div className="container-x" ref={ref}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">THE TWINsoftLab PRODUCT FAMILY</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Software with a job to do.</h2>
            <p className="mt-4 text-ink-600">Focused products for different industries, connected by one promise: make complex work feel simple.</p>
          </div>
          <a href="#contact" className="btn-ghost shrink-0">Discuss your needs <ArrowUpRight size={16} /></a>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {PRODUCTS.map((product, i) => (
            <article key={product.name} data-reveal style={{ animationDelay: `${i * 70}ms` }} className="card overflow-hidden group hover:-translate-y-1 transition-all duration-300">
              <div className={`h-2 bg-gradient-to-r ${product.color}`} />
              <div className="h-36 overflow-hidden bg-white flex items-center justify-center border-b border-ink-100">
                {product.image ? (
                  <img src={product.image} alt={`${product.name} logo`} className="h-full w-full object-contain p-5 transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className={`h-full w-full bg-gradient-to-br ${product.color} flex items-center justify-center`}>
                    <div className="flex items-center gap-3 text-white"><Monitor size={34} /><span className="font-display text-2xl font-bold">Salevix ONE</span></div>
                  </div>
                )}
              </div>
              <div className="p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} text-white grid place-items-center shadow-soft`}><product.icon size={23} /></div>
                  <span className="rounded-full bg-ink-100 px-3 py-1 text-xs font-semibold text-ink-600">{product.tag}</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{product.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{product.desc}</p>
                <ul className="mt-5 space-y-2">
                  {product.bullets.map((bullet) => <li key={bullet} className="flex items-center gap-2 text-sm text-ink-700"><CheckCircle2 size={16} className="text-success-600" /> {bullet}</li>)}
                </ul>
                <a href={product.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-700 group-hover:gap-3 transition-all">Explore {product.name} <ArrowRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    'Grocery & Supermarkets', 'Pharmacies', 'Boutiques', 'Wholesale',
    'Electronics', 'Stationery', 'Hotels', 'Beauty & Cosmetics', 'Mall retailers',
  ];
  return (
    <div className="border-y border-ink-100 bg-ink-50/60 py-5 overflow-hidden">
      <div className="flex gap-10 animate-marquee whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="text-sm font-medium text-ink-400 flex items-center gap-2">
            <Sparkles size={14} className="text-primary-400" /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

const FEATURES = [
  { icon: ShoppingCart, title: 'Checkout', desc: 'Scan barcodes, split payments, and hold a sale while you serve the next customer.' },
  { icon: Package, title: 'Inventory', desc: 'Track stock, record damaged or expired items, and adjust quantities after a physical count.' },
  { icon: FileText, title: 'Reports', desc: 'Review sales, expenses and product performance. Export to PDF, Excel or CSV.' },
  { icon: BookOpen, title: 'Ledgers & vouchers', desc: 'Manage customer credit and supplier balances with receipt and payment vouchers.' },
  { icon: Repeat, title: 'Purchases & returns', desc: 'Record supplier purchases and handle sales and purchase returns from one workspace.' },
  { icon: Users, title: 'Staff & backups', desc: 'Set cashier permissions, check opening and closing cash, and back up store data.' },
];

function Features() {
  const ref = useReveal();
  return (
    <section id="features" className="section">
      <div className="container-x" ref={ref}>
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">FROM CHECKOUT TO CLOSING</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">One place to run your shop.</h2>
          <p className="mt-4 text-ink-600">
            Everything your counter needs — billing, inventory, reports and staff — in a single Windows app.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              data-reveal
              style={{ animationDelay: `${i * 60}ms` }}
              className="card p-6 hover:-translate-y-1 hover:border-primary-200 transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 grid place-items-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <f.icon size={22} />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const BUSINESS = [
  { title: 'Grocery & supermarkets', desc: 'Scan barcodes, hold bills and track fast-moving stock.' },
  { title: 'Mall retailers', desc: 'Run checkout and inventory for your individual store.' },
  { title: 'Stationery shops', desc: 'Organize school and office supplies by category and code.' },
  { title: 'Pharmacies & medical stores', desc: 'Track retail stock and review expiry reports.' },
  { title: 'Hotel retail counters', desc: 'Bill merchandise and supplies at a hotel shop or front desk.' },
  { title: 'Boutiques & garments', desc: 'Track apparel prices, stock and returns.' },
  { title: 'Wholesale shops', desc: 'Set wholesale prices and manage supplier balances.' },
  { title: 'Electronics & accessories', desc: 'Find items by code and review sales and returns.' },
  { title: 'Beauty & cosmetics', desc: 'Track inventory, damaged items and popular products.' },
];

function Businesses() {
  const ref = useReveal();
  return (
    <section id="businesses" className="section bg-ink-50/60 border-y border-ink-100">
      <div className="container-x" ref={ref}>
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">BUILT FOR YOUR KIND OF BUSINESS</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">Fits your day-to-day work.</h2>
          <p className="mt-4 text-ink-600">
            From a grocery counter to a wholesale shop, Salevix adapts to how you sell.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUSINESS.map((b, i) => (
            <article
              key={b.title}
              data-reveal
              style={{ animationDelay: `${i * 50}ms` }}
              className="card p-6 hover:-translate-y-1 hover:shadow-glow transition-all duration-300"
            >
              <div className="h-24 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 mb-4 grid place-items-center">
                <Package className="text-primary-600/70" size={28} />
              </div>
              <h3 className="text-lg font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">{b.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Product = { id: number; name: string; price: number; unit: string };
const SAMPLE: Product[] = [
  { id: 1, name: 'Milk 1L', price: 220, unit: 'pack' },
  { id: 2, name: 'Basmati Rice 5kg', price: 1450, unit: 'bag' },
  { id: 3, name: 'Sugar 1kg', price: 160, unit: 'pack' },
  { id: 4, name: 'Tea 950g', price: 1200, unit: 'pack' },
  { id: 5, name: 'Bread loaf', price: 120, unit: 'pc' },
  { id: 6, name: 'Eggs (dozen)', price: 300, unit: 'doz' },
  { id: 7, name: 'Cooking oil 5L', price: 2850, unit: 'btl' },
  { id: 8, name: 'Soap bar', price: 90, unit: 'pc' },
];

function Preview() {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);

  const filtered = useMemo(
    () => SAMPLE.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const total = useMemo(
    () => SAMPLE.reduce((s, p) => s + (cart[p.id] || 0) * p.price, 0),
    [cart]
  );

  const add = (id: number) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const dec = (id: number) =>
    setCart((c) => {
      const n = (c[id] || 0) - 1;
      const { [id]: _, ...rest } = c;
      return n <= 0 ? rest : { ...c, [id]: n };
    });
  const remove = (id: number) =>
    setCart((c) => {
      const { [id]: _, ...rest } = c;
      return rest;
    });

  const checkout = () => {
    if (total === 0) return;
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setCart({});
    }, 2500);
  };

  const cartItems = SAMPLE.filter((p) => cart[p.id]);

  return (
    <section id="preview" className="section">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow"><ScanLine size={14} /> INTERACTIVE PREVIEW</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">Try a sample sale.</h2>
          <p className="mt-4 text-ink-600">
            Add products and complete a practice checkout with sample prices in PKR.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-5 gap-6">
          <div className="card p-6 lg:col-span-3">
            <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
              <Search size={18} className="text-ink-400" /> Products
            </h3>
            <div className="relative mb-4">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try milk or rice"
                className="w-full rounded-xl border border-ink-200 bg-ink-50/50 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary-400 focus:bg-white transition-colors"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {filtered.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-ink-100 p-3 hover:border-primary-200 hover:bg-primary-50/40 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-ink-800">{p.name}</p>
                    <p className="text-xs text-ink-500">PKR {p.price.toLocaleString()} / {p.unit}</p>
                  </div>
                  <button
                    onClick={() => add(p.id)}
                    className="w-8 h-8 rounded-lg bg-primary-600 text-white grid place-items-center hover:bg-primary-700 transition-colors"
                    aria-label={`Add ${p.name}`}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="text-sm text-ink-500 col-span-2 py-6 text-center">No products match your search.</p>
              )}
            </div>
          </div>

          <div className="card p-6 lg:col-span-2 flex flex-col">
            <h3 className="text-base font-semibold mb-4">Current sale</h3>
            <div className="flex-1 min-h-[200px]">
              {cartItems.length === 0 ? (
                <p className="text-sm text-ink-400 py-12 text-center">Your cart is empty. Add a product to begin.</p>
              ) : (
                <ul className="space-y-2">
                  {cartItems.map((p) => (
                    <li key={p.id} className="flex items-center gap-3 rounded-xl border border-ink-100 p-2.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => dec(p.id)}
                          className="w-7 h-7 rounded-md bg-ink-100 text-ink-700 grid place-items-center hover:bg-ink-200"
                          aria-label={`Decrease ${p.name}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">{cart[p.id]}</span>
                        <button
                          onClick={() => add(p.id)}
                          className="w-7 h-7 rounded-md bg-ink-100 text-ink-700 grid place-items-center hover:bg-ink-200"
                          aria-label={`Increase ${p.name}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-ink-500">PKR {p.price.toLocaleString()}</p>
                      </div>
                      <span className="text-sm font-semibold text-ink-800">
                        PKR {(p.price * cart[p.id]).toLocaleString()}
                      </span>
                      <button
                        onClick={() => remove(p.id)}
                        className="text-ink-400 hover:text-error-500"
                        aria-label={`Remove ${p.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-ink-100 flex items-center justify-between">
              <span className="text-sm text-ink-500">Total</span>
              <strong className="text-xl font-bold text-ink-900">PKR {total.toLocaleString()}</strong>
            </div>

            <button
              onClick={checkout}
              disabled={total === 0 || done}
              className="btn-primary mt-4 w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {done ? (
                <><Check size={16} /> Sale completed</>
              ) : (
                <>Complete sample sale</>
              )}
            </button>
            {done && (
              <p className="mt-3 text-sm text-success-600 flex items-center justify-center gap-1.5">
                <CheckCircle2 size={16} /> Sample receipt generated. Thanks for trying the demo!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  { q: 'Can my shop bill without internet?', a: 'Yes. Salevix ONE is designed to run locally on a Windows checkout computer, including during internet outages.' },
  { q: 'Which receipt formats can I use?', a: 'Choose a 58mm or 80mm thermal receipt layout, or an A4 invoice layout in printer settings.' },
  { q: 'Can I back up my shop data?', a: 'Salevix ONE includes local backup and restore options in Settings.' },
  { q: 'How much does it cost?', a: 'Pricing is available by quote. Include your shop type and setup requirements in your inquiry.' },
  { q: 'Which store setup is this edition for?', a: 'This page covers Salevix ONE, the single-counter Windows edition for shops and supermarkets.' },
];

function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="section bg-ink-50/60 border-y border-ink-100">
      <div className="container-x max-w-3xl">
        <p className="eyebrow">QUESTIONS</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold">Before you get started.</h2>
        <div className="mt-8 divide-y divide-ink-100 rounded-2xl border border-ink-100 bg-white shadow-soft overflow-hidden">
          {FAQ.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-ink-50/50 transition-colors"
                >
                  <span className="text-sm md:text-base font-semibold text-ink-900">{f.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-ink-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm text-ink-600 leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [shop, setShop] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const compose = () => {
    const lines = [
      `Shop name: ${shop}`,
      `Contact: ${contact}`,
      message ? `Message: ${message}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const onWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hello TwinsoftLab, I'd like a demo of Salevix ONE.\n\n${compose()}`);
    window.open(`https://wa.me/923219536312?text=${text}`, '_blank');
    setStatus('Opening WhatsApp with your details...');
  };

  const onEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(compose());
    window.open(`mailto:expsolhub@gmail.com?subject=Salevix ONE demo request&body=${body}`, '_blank');
    setStatus('Opening your email app...');
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="eyebrow">DEMO &amp; PRICING</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">See how Salevix fits your shop.</h2>
            <p className="mt-4 text-ink-600">
              Ask about pricing or tell us what you'd like to see in your demo.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 grid place-items-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-900">Service office</p>
                  <p className="text-sm text-ink-600">Sharqi Colony, Vehari, Punjab, Pakistan</p>
                </div>
              </div>
              <a href="https://wa.me/923219536312" className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-success-50 text-success-600 grid place-items-center shrink-0">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-900 group-hover:text-success-700">WhatsApp</p>
                  <p className="text-sm text-ink-600">+92 321 9536312</p>
                </div>
              </a>
              <a href="mailto:expsolhub@gmail.com" className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-accent-50 text-accent-600 grid place-items-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-900 group-hover:text-accent-700">Email</p>
                  <p className="text-sm text-ink-600">expsolhub@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          <form className="card p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-lg font-semibold">Prepare a demo request</h3>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="shop" className="block text-sm font-medium text-ink-700 mb-1.5">Shop name</label>
                <input
                  id="shop"
                  value={shop}
                  onChange={(e) => setShop(e.target.value)}
                  required
                  maxLength={100}
                  autoComplete="organization"
                  className="w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact" className="block text-sm font-medium text-ink-700 mb-1.5">Email or phone</label>
                <input
                  id="contact"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                  maxLength={120}
                  className="w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-ink-700 mb-1.5">
                  What would you like to see? <span className="text-ink-400 font-normal">(optional)</span>
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  maxLength={600}
                  className="w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-colors resize-none"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button type="button" onClick={onWhatsApp} className="btn-primary flex-1">
                  <MessageCircle size={16} /> Open in WhatsApp
                </button>
                <button type="button" onClick={onEmail} className="btn-outline flex-1">
                  <Mail size={16} /> Open in email
                </button>
              </div>
              <p className="text-xs text-ink-500">Review your draft and send it from WhatsApp or your email app.</p>
              {status && (
                <p className="text-sm text-primary-700 flex items-center gap-1.5" role="status">
                  <CheckCircle2 size={16} /> {status}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-ink-50/60">
      <div className="container-x py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5">
          <BrandLogo compact />
        </a>
        <p className="text-sm text-ink-500">
          {COMPANY} builds offline-first software for shops. © {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-5 text-sm">
          <a href="#faq" className="text-ink-600 hover:text-primary-700">FAQ</a>
          <a href="#contact" className="text-ink-600 hover:text-primary-700">Contact</a>
          <a href={DOWNLOAD_URL} className="text-ink-600 hover:text-primary-700">Download</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-white">
      <Header open={menuOpen} setOpen={setMenuOpen} />
      <main>
        <Hero />
        <TrustBar />
        <Products />
        <Features />
        <Businesses />
        <Preview />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
