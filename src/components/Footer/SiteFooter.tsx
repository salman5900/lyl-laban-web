import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import brandLogo from '@plates/brand-logo.webp';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';

export function SiteFooter() {
  const primaryBranch = BRAND.branches[0];
  const quickWhatsappHref = buildWhatsAppUrl(
    `Hi ${BRAND.name}, I would like help with store timings and placing an order.`
  );

  return (
    <footer className="bg-[#351C14] text-[#F7F8E9] pt-16 md:pt-20 pb-10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#F7F8E9]/14">
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-[#F7F8E9] p-2.5 shrink-0">
              <img
                src={brandLogo}
                alt="Lyl Laban emblem"
                className="h-14 w-auto object-contain"
              />
            </div>
            <div>
              <p className="font-display-anton text-[clamp(2.75rem,6vw,5rem)] leading-[0.85] text-[#F7F8E9]">
                LYL LABAN
              </p>
              <p className="mt-1.5 text-sm sm:text-base text-[#F7F8E9]/78 font-medium">
                {BRAND.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/desserts"
              className="btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full bg-[#F7F8E9] px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#351C14]"
            >
              <span>BROWSE DESSERTS</span>
            </Link>
            <Link
              to="/contact"
              className="btn-liquid [--btn-liquid-bg:#F7F8E9] [--btn-liquid-ink:#351C14] inline-flex items-center gap-2 rounded-full border border-[#F7F8E9]/35 px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9] hover:border-[#F7F8E9]"
            >
              <span>CONTACT &amp; CATERING</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-[#F7F8E9]/14">
          <div>
            <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#F7F8E9]/65 mb-4">
              Dessert Menu
            </h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/desserts" className="hover:text-[#9FC7F5] transition-colors">
                  All Desserts &amp; Treats
                </Link>
              </li>
              <li>
                <Link to="/desserts?series=salankatiya" className="hover:text-[#9FC7F5] transition-colors">
                  Salankatiya Bowls
                </Link>
              </li>
              <li>
                <Link to="/desserts?series=louah" className="hover:text-[#9FC7F5] transition-colors">
                  Louah Strawberry Bowls
                </Link>
              </li>
              <li>
                <Link to="/desserts?series=koshari" className="hover:text-[#9FC7F5] transition-colors">
                  Kunafa Koshari Cups
                </Link>
              </li>
              <li>
                <Link to="/desserts?series=fazea" className="hover:text-[#9FC7F5] transition-colors">
                  Fazea &amp; Hebba Cakes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#F7F8E9]/65 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-[#9FC7F5] transition-colors">
                  Home Showcase
                </Link>
              </li>
              <li>
                <Link to="/juices" className="hover:text-[#9FC7F5] transition-colors">
                  Juices &amp; Shakes (Preview)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#9FC7F5] transition-colors">
                  About Our Kashta Craft
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#9FC7F5] transition-colors">
                  Inquiry &amp; Catering Desk
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#F7F8E9]/65 mb-4">
              Kitchen Details
            </h3>
            <div className="space-y-3 text-sm text-[#F7F8E9]/82">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#7AB5F5]" />
                <span>
                  <strong className="block text-[#F7F8E9]">{primaryBranch.title}</strong>
                  {primaryBranch.address}
                </span>
              </p>
              <p className="text-xs text-[#F7F8E9]/72 tabular-nums">
                {primaryBranch.hours}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#F7F8E9]/65 mb-4">
              Direct Channels
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={quickWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#F7F8E9] hover:text-[#9FC7F5] transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#7AB5F5]" />
                <span className="tabular-nums">{BRAND.whatsappDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 text-[#F7F8E9]/85 hover:text-[#9FC7F5] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#7AB5F5]" />
                <span>{BRAND.email}</span>
              </a>
              <p className="text-xs text-[#F7F8E9]/68 pt-1">
                Preview concierge desk — message us directly on WhatsApp or email for store launches and events.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F8E9]/72">
          <div className="flex items-center gap-3">
            <FssaiVegMark size="sm" />
            <span className="font-semibold tracking-[0.04em] uppercase">{BRAND.fssaiPromise}</span>
          </div>
          <p>© {new Date().getFullYear()} {BRAND.name}. All brand names, menu pricing (₹), and visuals styled for MVP showcase.</p>
        </div>
      </div>
    </footer>
  );
}
