import {
  ArrowUpRight,
  BookOpen,
  Lightbulb,
  PenLine,
  Sparkles,
} from "lucide-react";

export default function TrialSection() {
  return (
    <section
      id="about"
      className="bg-[#F8F6FF] px-5 py-20 md:px-12 lg:px-20"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] bg-[#211B35] px-7 py-14 md:px-14 lg:px-20">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#7654D6]/30 blur-3xl" />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-[#D8CCFF]">
              <Sparkles size={16} />
              Welcome to our community
            </span>

            <h2 className="mt-7 font-serif text-4xl font-bold leading-tight text-white md:text-5xl">
              Every great idea
              <span className="text-[#BCA8FF]"> starts with a story.</span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-300">
              We believe that words can inspire, knowledge can
              transform, and stories can bring people together.
              Explore different perspectives and discover something
              new every day.
            </p>

            <a
              href="#blog"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#BCA8FF] px-7 py-4 font-bold text-[#211B35] transition hover:bg-white"
            >
              Start Reading
              <ArrowUpRight size={19} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-[#7654D6] p-7 text-white">
              <BookOpen size={32} />
              <h3 className="mt-8 text-2xl font-bold">Explore</h3>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Discover new topics and ideas.
              </p>
            </div>

            <div className="mt-10 rounded-3xl bg-[#EEE9FC] p-7 text-[#211B35]">
              <Lightbulb size={32} />
              <h3 className="mt-8 text-2xl font-bold">Learn</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Find knowledge worth sharing.
              </p>
            </div>

            <div className="rounded-3xl bg-[#E8A838] p-7 text-[#211B35]">
              <PenLine size={32} />
              <h3 className="mt-8 text-2xl font-bold">Create</h3>
              <p className="mt-2 text-sm leading-6 text-[#211B35]/70">
                Turn your thoughts into stories.
              </p>
            </div>

            <div className="mt-10 rounded-3xl border border-white/20 bg-white/10 p-7 text-white">
              <Sparkles size={32} />
              <h3 className="mt-8 text-2xl font-bold">Inspire</h3>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Share ideas with the world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}