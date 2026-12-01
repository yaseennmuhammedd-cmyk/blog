import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Articles", "#blog"],
    ["Categories", "#categories"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="absolute left-0 top-0 z-50 w-full px-4 py-5 md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-gray-100 bg-white/95 px-6 py-4 shadow-sm backdrop-blur-lg">

        <a href="#home" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7654D6] text-xl font-bold text-white">
            D
          </div>
          <span className="text-xl font-bold tracking-tight text-[#211B35]">
            The Daily<span className="text-[#7654D6]"> Journal.</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-sm font-semibold text-[#211B35] transition hover:text-[#7654D6]"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#blog"
          className="hidden items-center gap-2 rounded-full bg-[#7654D6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6040BE] lg:flex"
        >
          Explore Blog
          <ArrowUpRight size={17} />
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-full bg-[#EEE9FC] p-3 text-[#7654D6] lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-3 max-w-7xl rounded-3xl bg-white p-6 shadow-xl lg:hidden">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-gray-100 py-4 font-semibold text-[#211B35] hover:text-[#7654D6]"
            >
              {name}
            </a>
          ))}

          <a
            href="#blog"
            onClick={() => setOpen(false)}
            className="mt-5 flex justify-center rounded-full bg-[#7654D6] px-5 py-3 font-semibold text-white"
          >
            Explore Blog
          </a>
        </div>
      )}
    </nav>
  );
}