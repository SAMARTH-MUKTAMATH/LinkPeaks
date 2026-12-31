import { Fragment } from "react";
import { Icon } from "./components/Icon";
import { links, profile } from "./profile";

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`;

const App = () => (
  <main className="halftone flex min-h-svh flex-col overflow-hidden">
    <div className="relative flex flex-1 flex-col lg:grid lg:grid-cols-[3fr_2fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:px-[4vw]">
      <h1 className="balloon relative z-10 mx-3.5 mt-3 border-[5px] border-ink bg-balloon px-6 py-5 text-[clamp(2.75rem,min(21vw,14svh-2rem),6rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-ink [text-wrap:balance] lg:row-start-2 lg:mx-0 lg:mt-0 lg:px-12 lg:py-10 lg:text-[clamp(4rem,min(6.6vw,14svh),6rem)]">
        {profile.hook.split(" ").map((word, i) => (
          <Fragment key={i}>
            <span className="word inline-block" style={{ animationDelay: `${1500 + i * 90}ms` }}>
              {word}
            </span>{" "}
          </Fragment>
        ))}
        <span className="dots absolute inset-0 flex items-center justify-center gap-[0.22em] opacity-0" aria-hidden="true">
          <i className="size-[0.42em] rounded-full bg-ink" />
          <i className="size-[0.42em] rounded-full bg-ink" />
          <i className="size-[0.42em] rounded-full bg-ink" />
        </span>
        <svg
          viewBox="0 0 90 84"
          className="absolute left-full top-1/2 -ml-1 hidden w-24 -rotate-90 -scale-x-100 lg:block"
          aria-hidden="true"
        >
          <path d="M6 2 L84 80 L58 2" className="fill-balloon stroke-ink" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      </h1>

      <p className="signature absolute bottom-[clamp(2.25rem,6svh,5rem)] left-5 z-10 -rotate-[5deg] font-signature text-[clamp(2.25rem,12vw,5.5rem)] leading-[0.95] text-button lg:static lg:row-start-3 lg:mt-8 lg:justify-self-start lg:text-[clamp(3.5rem,5vw,5rem)]">
        {profile.firstName} <br className="lg:hidden" />
        {profile.lastName}
      </p>

      <div className="relative min-h-28 flex-1 lg:col-start-2 lg:row-span-4 lg:row-start-1">
        <div className="stage absolute inset-0">
          <img
            src="/avatar.webp"
            alt="Illustration of Samarth laughing in sunglasses"
            width={357}
            height={376}
            className="speaker absolute bottom-0 right-0 h-auto"
          />
          <svg viewBox="0 0 90 84" preserveAspectRatio="none" className="tail absolute lg:hidden" aria-hidden="true">
            <path
              d="M6 2 L84 80 L58 2"
              className="fill-balloon stroke-ink"
              strokeWidth="5"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>
    </div>

    <div className="panel relative z-10 bg-button px-5 pb-4 pt-2 text-ink lg:grid lg:grid-cols-[3fr_2fr] lg:items-center lg:px-[4vw] lg:pb-8 lg:pt-3">
      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-full -mb-px h-6 w-full lg:h-12"
        aria-hidden="true"
      >
        <path d="M-2 10 V7.5 L102 1.5 V10 Z" className="fill-button" />
        <path d="M-2 7.5 L102 1.5" className="stroke-ink" strokeWidth="5" vectorEffect="non-scaling-stroke" />
      </svg>

      <div>
        <p className="text-[clamp(1.25rem,6vw,1.5rem)] font-extrabold leading-tight tracking-[-0.01em] lg:text-4xl">{profile.role}</p>
        <p className="text-balance text-lg font-medium leading-snug lg:text-xl">{profile.offer}</p>
      </div>

      <div className="mt-3 lg:mt-0">
        <a
          href={mailto}
          className="flex h-16 items-center justify-center gap-3 rounded-full bg-ink text-2xl font-bold text-white transition-colors duration-150 hover:bg-cobalt active:bg-cobalt"
        >
          {profile.reply}
          <Icon name="send" className="size-6" />
        </a>
        <nav aria-label="Links" className="mt-2.5">
          <ul className="flex justify-between">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-14 flex-col items-center gap-1 text-sm font-semibold"
                >
                  <span className="grid size-12 place-items-center rounded-full border-[3px] border-ink bg-white transition-colors group-hover:bg-ink group-hover:text-white group-active:bg-ink group-active:text-white">
                    <Icon name={link.icon} className="size-6" />
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  </main>
);

export default App;
