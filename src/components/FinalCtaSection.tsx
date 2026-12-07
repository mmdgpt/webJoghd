import { JOGHD_ASSETS } from '../data/joghdContent';
import { OwlArtwork } from './OwlArtwork';

export function FinalCtaSection() {
  return (
    <section
      className="landing-section section-final grid content-center pt-0"
      aria-labelledby="final-title"
    >
      <div
        data-reveal="final"
        className="final-banner relative flex flex-col items-center gap-4 overflow-hidden rounded-[32px] border border-[#1E2C52] bg-[#132046] px-5 py-[clamp(28px,4vw,44px)] text-center"
      >
        <div
          aria-hidden="true"
          className="final-glow pointer-events-none absolute -top-[260px] left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(91, 63, 214, 0.42) 0%, rgba(91, 63, 214, 0) 65%)',
          }}
        />

        <div className="relative w-[210px] sm:w-[250px] max-w-full">
          <OwlArtwork
            src={JOGHD_ASSETS.finalHandshake}
            alt="دست دادن جغد و کاربر برای شروع همکاری"
            loading="eager"
            width={480}
            height={270}
            className="w-full h-auto handshake-blend owl-bob"
          />
        </div>

        <h2
          id="final-title"
          className="relative text-white font-bold text-[clamp(23px,3.2vw,38px)] leading-[1.4] [text-wrap:balance] m-0"
        >
          فقط یه نصب تا استخدامش فاصله داری!
        </h2>

        <a
          href="#download"
          className="relative inline-flex min-h-[48px] items-center justify-center rounded-[14px] bg-[#5B3FD6] px-6 text-[15px] sm:text-[16px] font-bold text-white whitespace-nowrap transition-colors hover:bg-[#6A50E0] active:bg-[#4B2FC9]"
        >
          نصب و استخدام
        </a>
      </div>
    </section>
  );
}
