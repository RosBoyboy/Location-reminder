import Link from "next/link";
import { MapPin, Link as LinkIcon, MessageCircle, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-bg-dark)] text-[#A1A1AA] pt-16 pb-8 px-6 border-t border-[#1F1F2E]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Col 1 */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl">
              <MapPin className="text-[var(--color-primary)] h-6 w-6" />
              <span>LocRem</span>
            </Link>
            <p className="text-sm">
              Reminders that know where you are. Stop setting timers for things that depend on location.
            </p>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold mb-2 text-sm uppercase tracking-wide">Product</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <Link href="#features" className="hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#download" className="hover:text-white transition-colors">
                  Download
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold mb-2 text-sm uppercase tracking-wide">Legal & Social</h3>
            <ul className="flex flex-col gap-3 text-sm mb-4">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-[var(--color-primary)] transition-colors" aria-label="Website">
                <LinkIcon className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-[var(--color-primary)] transition-colors" aria-label="Contact">
                <MessageCircle className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-[var(--color-primary)] transition-colors" aria-label="Social">
                <Globe className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1F1F2E] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} LocRem. Built with ❤️ for productivity.</p>
        </div>
      </div>
    </footer>
  );
}