export default function Footer() {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-[#e7e3cf] dark:border-[#3d3a2a] py-16">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="size-6 bg-primary rounded-lg flex items-center justify-center text-background-dark">
              <span className="material-symbols-outlined !text-sm font-bold">
                local_florist
              </span>
            </div>
            <h2 className="text-lg font-extrabold tracking-tight">
              Elysian<span className="text-primary">Hub</span>
            </h2>
          </div>
          <p className="text-sm text-[#9a8d4c] leading-relaxed mb-6">
            Your premier hyperlocal marketplace for everything flowers and
            events. From daily blooms to wedding dreams.
          </p>
          <div className="flex gap-4">
            <a
              className="p-2 bg-[#f3f1e7] dark:bg-[#3d3a2a] rounded-lg hover:text-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">public</span>
            </a>
            <a
              className="p-2 bg-[#f3f1e7] dark:bg-[#3d3a2a] rounded-lg hover:text-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">thumb_up</span>
            </a>
            <a
              className="p-2 bg-[#f3f1e7] dark:bg-[#3d3a2a] rounded-lg hover:text-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">camera_alt</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">Marketplace</h4>
          <ul className="space-y-4 text-sm text-[#9a8d4c]">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Daily Flowers
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Exotic Collections
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Wedding Artisans
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Corporate Gifting
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-sm text-[#9a8d4c]">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Photography
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Event Planning
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Stage Decoration
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Become a Vendor
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-[#9a8d4c]">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                How it Works
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Shipping &amp; Returns
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-6 mt-16 pt-8 border-t border-[#e7e3cf] dark:border-[#3d3a2a] text-center text-xs text-[#9a8d4c]">
        © 2024 Elysian Service &amp; Product Hub. All rights reserved. Elegant
        solutions for your special moments.
      </div>
    </footer>
  );
}
