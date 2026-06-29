import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-slate-950 border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="inline-block bg-white/95 px-4 py-2 rounded-2xl hover:bg-white hover:scale-[1.02] shadow-sm transition-all duration-200">
              <Image
                src="/fantasy-logo1.png"
                alt="FantasyApp Logo"
                width={612}
                height={408}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Experience the next generation of fantasy sports. Pick your players, join leagues, and compete against sports fans worldwide on a secure and highly responsive platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-outfit text-sm font-semibold text-slate-200 tracking-wider uppercase mb-4">
              Explore
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#lobby" className="text-sm text-slate-400 hover:text-brand-indigo transition-colors">
                  Match Lobby
                </a>
              </li>
              <li>
                <a href="#features" className="text-sm text-slate-400 hover:text-brand-indigo transition-colors">
                  Platform Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-sm text-slate-400 hover:text-brand-indigo transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" className="text-sm text-slate-400 hover:text-brand-indigo transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Legal / Rules */}
          <div>
            <h3 className="font-outfit text-sm font-semibold text-slate-200 tracking-wider uppercase mb-4">
              Legal & Info
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy-policy" className="text-sm text-slate-400 hover:text-brand-indigo transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="text-sm text-slate-400 hover:text-brand-indigo transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/responsible-gaming" className="text-sm text-slate-400 hover:text-brand-indigo transition-colors">
                  Responsible Gaming
                </Link>
              </li>
              <li>
                <Link href="/fair-play" className="text-sm text-slate-400 hover:text-brand-indigo transition-colors">
                  Fair Play Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Download & Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="font-outfit text-sm font-semibold text-slate-200 tracking-wider uppercase mb-4">
                Support & Contact
              </h3>
              <p className="text-sm text-slate-400 mb-2">Have questions or need assistance?</p>
              <a
                href="https://api.whatsapp.com/send?phone=919571999427"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-brand-indigo hover:text-indigo-400 transition-colors"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.498 1.452 5.42 1.453 5.485 0 9.948-4.467 9.952-9.953.002-2.657-1.03-5.155-2.905-7.03C17.24 1.747 14.74 .713 12.083.713c-5.489 0-9.952 4.467-9.956 9.953-.001 1.996.52 3.949 1.512 5.671l-.991 3.616 3.702-.97L6.647 19.15zM17.433 14.33c-.29-.146-1.722-.85-1.988-.948-.266-.097-.46-.146-.653.146-.193.29-.748.948-.917 1.14-.169.193-.339.219-.63.073-.29-.147-1.222-.45-2.328-1.437-.86-.767-1.442-1.716-1.61-2.007-.17-.29-.018-.447.127-.592.13-.13.29-.339.435-.509.145-.17.194-.29.29-.485.097-.194.048-.364-.024-.509-.073-.146-.653-1.577-.894-2.16-.236-.569-.475-.492-.653-.501-.17-.008-.364-.01-.557-.01-.193 0-.508.073-.773.364-.266.29-1.015.992-1.015 2.418 0 1.425 1.038 2.802 1.183 2.996.145.194 2.041 3.117 4.945 4.37.69.298 1.23.476 1.65.61.693.22 1.324.19 1.823.11.557-.089 1.722-.703 1.964-1.383.242-.68.242-1.262.169-1.383-.072-.12-.266-.193-.556-.339z" />
                </svg>
                +91 9571999427
              </a>
            </div>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-full text-center py-2.5 px-4 rounded-xl border border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-xs font-semibold text-slate-300 transition-all flex items-center justify-center gap-2"
              >
                Get Android App
              </a>
              <a
                href="#"
                className="w-full text-center py-2.5 px-4 rounded-xl border border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-xs font-semibold text-slate-300 transition-all flex items-center justify-center gap-2"
              >
                Get iOS App
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>
            &copy; {currentYear} FantasyApp. All rights reserved. Designed for immersive sports entertainment.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span> Live Platform Status: Healthy
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
