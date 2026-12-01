import {
  ArrowUpRight,
  Mail,
  Send,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#F8F6FF] px-5 pb-5 pt-10 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl overflow-hidden rounded-t-[35px] bg-[#211B35] px-7 py-12 text-white md:px-12 lg:px-16">

        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-center">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#BCA8FF] text-xl font-bold text-[#211B35]">
              D
            </div>

            <span className="text-2xl font-bold">
              The Daily<span className="text-[#BCA8FF]"> Journal.</span>
            </span>
          </a>

          <div className="flex flex-wrap gap-6 text-sm text-gray-300">
            <a href="#home" className="transition hover:text-[#BCA8FF]">
              Home
            </a>
            <a href="#about" className="transition hover:text-[#BCA8FF]">
              About
            </a>
            <a href="#blog" className="transition hover:text-[#BCA8FF]">
              Articles
            </a>
            <a href="#categories" className="transition hover:text-[#BCA8FF]">
              Categories
            </a>
            <a href="#contact" className="transition hover:text-[#BCA8FF]">
              Contact
            </a>
          </div>

        

        </div>

        <div className="grid gap-12 py-12 md:grid-cols-2 lg:grid-cols-3">

          <div>
            <h3 className="mb-6 inline-block rounded-md bg-[#BCA8FF] px-3 py-2 font-bold text-[#211B35]">
              Get in Touch
            </h3>

            <div className="space-y-5 text-sm text-gray-300">
              <p className="flex items-center gap-3">
                <Mail size={18} className="text-[#BCA8FF]" />
                hello@dailyjournal.com
              </p>

              <p className="leading-7">
                Have a story idea or want to collaborate?
                We would love to hear from you.
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-6 inline-block rounded-md bg-[#BCA8FF] px-3 py-2 font-bold text-[#211B35]">
              Explore
            </h3>

            <div className="space-y-4 text-sm text-gray-300">
              <a href="#blog" className="block hover:text-[#BCA8FF]">
                Latest Stories
              </a>
              <a href="#categories" className="block hover:text-[#BCA8FF]">
                Lifestyle
              </a>
              <a href="#categories" className="block hover:text-[#BCA8FF]">
                Technology
              </a>
              <a href="#categories" className="block hover:text-[#BCA8FF]">
                Travel
              </a>
              <a href="#categories" className="block hover:text-[#BCA8FF]">
                Creativity
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-6 inline-block rounded-md bg-[#BCA8FF] px-3 py-2 font-bold text-[#211B35]">
              Newsletter
            </h3>

            <p className="mb-5 text-sm leading-7 text-gray-300">
              Subscribe to receive fresh stories, interesting
              ideas, and updates directly in your inbox.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing!");
                e.target.reset();
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white outline-none placeholder:text-gray-400 focus:border-[#BCA8FF]"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex items-center justify-center rounded-full bg-[#BCA8FF] px-5 py-3 text-[#211B35] transition hover:bg-white"
              >
                <Send size={19} />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-gray-400 md:flex-row md:items-center">
          <p>© 2026 The Daily Journal. All Rights Reserved.</p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-[#BCA8FF]">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#BCA8FF]">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}