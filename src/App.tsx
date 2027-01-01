import { Fragment, type CSSProperties } from "react";
import { Icon } from "./components/Icon";
import { links, profile } from "./profile";

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`;

const App = () => (
  <main className="halftone flex min-h-dvh flex-col overflow-hidden">
    <div className="relative flex flex-1 flex-col lg:grid lg:grid-cols-[3fr_2fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:px-[4vw]">
      <h1 className="balloon relative z-10 mx-3.5 mt-3 border-[5px] border-ink bg-balloon px-6 py-5 text-[clamp(2.25rem,min(13vw,9svh),6rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-ink [text-wrap:balance] lg:row-start-2 lg:mx-0 lg:mt-0 lg:px-12 lg:py-10 lg:text-[clamp(4rem,min(6.6vw,13svh),6rem)]">
        {profile.hook.split(" ").map((word, i) => (
          <Fragment key={i}>
            <span className="word inline-block" style={{ animationDelay: `${1500 + i * 90}ms` }}>
              {word}
            </span>{" "}
            {word.endsWith("?") && <br />}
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

      <p className="signature absolute bottom-[clamp(1.5rem,7svh-1rem,5rem)] left-5 z-10 -rotate-[5deg] font-signature text-[clamp(2.25rem,12vw,5.5rem)] leading-[0.95] text-button lg:static lg:row-start-3 lg:mt-8 lg:justify-self-start lg:text-[clamp(3.5rem,5vw,5rem)]">
        {profile.firstName} <br className="lg:hidden" />
        {profile.lastName}
      </p>

      <div className="relative min-h-24 flex-1 lg:col-start-2 lg:row-span-4 lg:row-start-1">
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

    <div className="panel relative z-10 bg-button px-5 pt-1 text-ink lg:grid lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-x-12 lg:px-[4vw]">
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
        <p className="text-2xl font-extrabold leading-tight tracking-[-0.01em] lg:text-4xl">{profile.role}</p>
        <p className="mt-1 max-w-2xl text-pretty text-base font-medium leading-snug min-[375px]:text-lg lg:text-xl">{profile.offer}</p>
      </div>

      <div className="mt-2 lg:mt-0">
        <a
          href={mailto}
          className="icon-link flex h-12 items-center justify-center gap-3 rounded-full border-[3px] border-ink bg-ink text-2xl font-bold text-white transition-colors duration-150 hover:bg-balloon hover:text-ink active:bg-balloon active:text-ink"
        >
          {profile.reply}
          <Icon name="send" className="size-6" />
        </a>
        <nav aria-label="Links" className="mt-1.5">
          <ul className="flex justify-between">
            {links.map((link, i) => (
              <li key={link.label} style={{ "--i": i } as CSSProperties}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 text-sm font-semibold leading-tight"
                >
                  <Icon name={link.icon} className="icon size-7" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <footer className="-mx-5 mt-1.5 flex items-center justify-center gap-3 whitespace-nowrap bg-cobalt py-px text-xs font-semibold leading-none text-white lg:col-span-full lg:-mx-[4vw] lg:mt-2 lg:gap-6 lg:text-sm lg:leading-none">
        <p>{profile.motto}</p>
        <p className="flex items-center gap-1.5">
          <span className="live size-1.5 rounded-full bg-white" aria-hidden="true" />
          {profile.status}
        </p>
      </footer>
    </div>
  </main>
);

export default App;
