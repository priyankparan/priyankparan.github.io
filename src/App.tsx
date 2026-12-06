import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { HeroGraphic } from './components/HeroGraphic';
import { ContactForm } from './components/ContactForm';

const STRUCTURE_SECTIONS = [
  {
    index: '01.',
    title: 'Modular React Architecture',
    summary:
      'Organized with Vite, React 19, and strict TypeScript so new pages, components, and state modules drop in cleanly.',
  },
  {
    index: '02.',
    title: 'Responsive Editorial Grid',
    summary:
      'Built on Tailwind CSS with balanced type scale, consistent container padding, and full desktop-to-mobile support.',
  },
  {
    index: '03.',
    title: 'Accessible Interactive Controls',
    summary:
      'Semantic navigation, keyboard focus states, and client-side form validation wired end-to-end out of the box.',
  },
];

export default function App() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const focusContactSection = () => {
    const section = document.getElementById('contact');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 250);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#141413]">
      <Header onContactClick={focusContactSection} />

      <main className="flex-1">
        <section
          id="overview"
          className="mx-auto max-w-6xl px-6 pt-16 pb-20 lg:pt-24 lg:pb-28"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#52524E]">
                React · TypeScript · Tailwind CSS
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold tracking-tight text-[#141413] leading-[1.08] text-balance">
                A clean foundation for your website.
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#52524E]">
                The application workspace is configured and running. Use this
                starting layout to add pages, connect data, or reshape the
                design around your content.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <button
                  type="button"
                  onClick={focusContactSection}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
                >
                  <span>Start a Message</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#structure"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-[#141413] underline-offset-4 hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                >
                  Explore Structure
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroGraphic />
            </div>
          </div>
        </section>

        <section
          id="structure"
          className="border-t border-[#E5E4DF] bg-[#F3F2EE]/60"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413] text-balance">
                Built for straightforward customization
              </h2>
              <p className="text-base leading-relaxed text-[#52524E]">
                Every piece of this starter is intentionally lean so you can
                extend or replace sections without fighting boilerplate.
              </p>
            </div>

            <div className="mt-12 divide-y divide-[#E5E4DF] border-t border-b border-[#E5E4DF]">
              {STRUCTURE_SECTIONS.map((item) => (
                <div
                  key={item.index}
                  className="grid gap-3 py-8 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-sm tabular-nums text-[#6B6961]">
                      {item.index}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-[#141413]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-base leading-relaxed text-[#52524E]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413] text-balance">
                Send a note
              </h2>
              <p className="text-base leading-relaxed text-[#52524E]">
                Test the interactive form validation or use this section as your
                site&apos;s inquiry and contact entry point.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ContactForm nameInputRef={nameInputRef} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E4DF] bg-[#FAF9F7]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[#141413]">Website</p>
          <div className="flex items-center gap-6 text-sm text-[#52524E]">
            <a href="#overview" className="hover:text-[#141413] transition-colors">
              Overview
            </a>
            <a href="#structure" className="hover:text-[#141413] transition-colors">
              Structure
            </a>
            <a href="#contact" className="hover:text-[#141413] transition-colors">
              Contact
            </a>
            <span className="tabular-nums text-[#6B6961]">© 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
