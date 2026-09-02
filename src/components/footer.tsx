export default function Footer() {
  return (
    <footer className="w-full px-[20px] py-12 lg:px-[32px] lg:py-16 border-t border-[var(--theme-card-border)] bg-[var(--theme-bg)] text-[var(--theme-text)]">
      
      {/* =====================================================
          FOOTER GRID
      ===================================================== */}
      <div className="grid grid-cols-2 md:grid-cols-12 gap-y-12 gap-x-6 text-[13px] md:text-[14px] font-medium">
        
        {/* Brand & Copyright */}
        <div className="col-span-2 md:col-span-6 flex flex-col justify-between h-full">
          <div className="text-[24px] md:text-[32px] font-bold tracking-[-0.04em] uppercase mb-8 md:mb-0">
            OSSY
          </div>
          <div className="opacity-50">
            © {new Date().getFullYear()} OSSY Studio. All rights reserved.
          </div>
        </div>

        {/* Social Links */}
        <div className="col-span-1 md:col-span-3 flex flex-col gap-4">
          <span className="opacity-40 mb-1 uppercase text-[11px] tracking-[0.04em]">
            Socials
          </span>
          <a href="#" className="transition-opacity duration-300 hover:opacity-60">Twitter / X</a>
          <a href="#" className="transition-opacity duration-300 hover:opacity-60">LinkedIn</a>
          <a href="#" className="transition-opacity duration-300 hover:opacity-60">Instagram</a>
          <a href="#" className="transition-opacity duration-300 hover:opacity-60">Read.cv</a>
        </div>

        {/* Navigation / Legal */}
        <div className="col-span-1 md:col-span-3 flex flex-col gap-4">
          <span className="opacity-40 mb-1 uppercase text-[11px] tracking-[0.04em]">
            Company
          </span>
          <a href="/projects" className="transition-opacity duration-300 hover:opacity-60">Projects</a>
          <a href="/services" className="transition-opacity duration-300 hover:opacity-60">Services</a>
          <a href="/contact" className="transition-opacity duration-300 hover:opacity-60">Contact</a>
          <a href="/privacy" className="transition-opacity duration-300 hover:opacity-60 mt-4 opacity-50">Privacy Policy</a>
        </div>

      </div>

    </footer>
  );
}