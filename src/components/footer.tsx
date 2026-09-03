export default function Footer() {
  return (
    <footer className="w-full px-[20px] py-12 lg:px-[32px] lg:py-16 border-t border-[var(--theme-card-border)] bg-[var(--theme-bg)] text-[var(--theme-text)]">

      {/* Upgraded grid container to strictly font-bold */}
      <div className="grid grid-cols-2 md:grid-cols-12 gap-y-12 gap-x-6 text-[13px] md:text-[14px] font-bold">
        
        <div className="col-span-2 md:col-span-6 flex flex-col justify-between h-full">
          <div className="text-[24px] md:text-[32px] font-bold tracking-[-0.04em] uppercase mb-8 md:mb-0">
            OSSY
          </div>
          {/* Removed opacity-50, now pure solid text */}
          <div>
            © {new Date().getFullYear()} OSSY Studio. All rights reserved.
          </div>
        </div>

        <div className="col-span-1 md:col-span-3 flex flex-col gap-4">
          {/* Removed opacity-40 */}
          <span className="mb-1 uppercase text-[11px] tracking-[0.04em]">
            Socials
          </span>
          {/* Removed transition and hover opacities to maintain the solid black rule */}
          <a href="#">Twitter / X</a>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
          <a href="#">Read.cv</a>
        </div>

        <div className="col-span-1 md:col-span-3 flex flex-col gap-4">
          {/* Removed opacity-40 */}
          <span className="mb-1 uppercase text-[11px] tracking-[0.04em]">
            Company
          </span>
          {/* Removed transition and hover opacities */}
          <a href="/projects">Projects</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
          {/* Removed mt-4 opacity-50 and hover fades */}
          <a href="/privacy" className="mt-4">Privacy Policy</a>
        </div>

      </div>

    </footer>
  );
}