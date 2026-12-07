import type { CSSProperties } from 'react';
import { JOGHD_ASSETS } from '../data/joghdContent';
import { OwlArtwork } from './OwlArtwork';

interface StageActor {
  id: string;
  src: string;
  xOffset: string;
  delay: string;
  primary?: boolean;
}

const STAGE_ACTORS: readonly StageActor[] = [
  { id: 'center', src: JOGHD_ASSETS.heroOwl, xOffset: '0%', delay: '0s', primary: true },
  { id: 'left', src: JOGHD_ASSETS.featureSms, xOffset: '-18%', delay: '7s' },
  { id: 'right', src: JOGHD_ASSETS.featureBudget, xOffset: '18%', delay: '14s' },
  { id: 'mid-left', src: JOGHD_ASSETS.featureReminder, xOffset: '-10%', delay: '21s' },
];

export function HeroStage() {
  return (
    <section
      className="landing-section flex flex-col items-center justify-center text-center gap-5 pb-[clamp(20px,3vw,36px)]"
      aria-labelledby="hero-title"
    >
      <div
        className="hero-stage"
        role="img"
        aria-label="نورافکن روی سن می‌چرخد و جغدها یکی‌یکی زیر نور پیدا می‌شوند"
      >
        <div className="stage-platform" aria-hidden="true" />
        <div className="stage-rig" aria-hidden="true">
          <div className="stage-beam" />
          <div className="stage-pool" />
        </div>

        {STAGE_ACTORS.map((actor) => {
          const style = {
            '--stage-x': actor.xOffset,
            '--stage-delay': actor.delay,
          } as CSSProperties;

          return (
            <div
              key={actor.id}
              className={`stage-character ${actor.primary ? 'stage-character-primary' : ''}`}
              style={style}
              aria-hidden="true"
            >
              <OwlArtwork
                src={actor.src}
                alt=""
                loading="eager"
                width={320}
                height={320}
              />
            </div>
          );
        })}
      </div>

      <h1
        id="hero-title"
        className="hero-title-anim relative text-white font-bold whitespace-nowrap text-[clamp(26px,6.5vw,76px)] leading-[1.3] m-0"
      >
        یه{' '}
        <span className="relative inline-block text-[#B9A9FF]">
          جغد
          <svg
            aria-hidden="true"
            viewBox="0 0 200 24"
            preserveAspectRatio="none"
            className="absolute -bottom-[10%] -left-[4%] -right-[4%] w-[108%] h-[0.22em] overflow-visible"
          >
            <path
              className="hero-underline-path"
              d="M4 16 C 50 4, 120 4, 196 14"
              fill="none"
              stroke="#5B3FD6"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
        </span>{' '}
        استخدام کن
      </h1>

      <p className="hero-sub-anim text-[#C3CBE3] max-w-[680px] text-[clamp(16px,2.1vw,22px)] font-medium leading-[1.7] [text-wrap:balance] m-0">
        تا دیگه آخر ماه از دیدن موجودی حسابت غافلگیر نشی.
      </p>
    </section>
  );
}
