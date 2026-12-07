import { JOGHD_FEATURES } from '../data/joghdContent';
import { OwlArtwork } from './OwlArtwork';

export function FeaturesSection() {
  return (
    <section
      className="landing-section flex flex-col gap-[clamp(14px,2vw,24px)] !max-w-[1000px]"
      aria-labelledby="features-title"
    >
      <h2
        id="features-title"
        data-reveal=""
        className="text-center text-white font-bold text-[clamp(24px,3.2vw,38px)] leading-[1.4] [text-wrap:balance] mb-[clamp(6px,1vw,12px)]"
      >
        چرا باید استخدامش کنی؟
      </h2>

      {JOGHD_FEATURES.map((feature) => (
        <article
          key={feature.id}
          data-reveal="feature"
          className={`feature-card flex flex-col-reverse items-center gap-[clamp(12px,3vw,44px)] p-[clamp(18px,2.6vw,32px)] ${
            feature.reverse ? 'min-[900px]:flex-row-reverse' : 'min-[900px]:flex-row'
          }`}
        >
          <div className="flex flex-1 min-w-0 flex-col gap-2 text-right">
            <h3 className="text-[#B9A9FF] font-bold text-[clamp(22px,3.2vw,36px)] leading-[1.4] [text-wrap:balance] m-0">
              {feature.title}
            </h3>
            <p className="text-[#C3CBE3] max-w-[440px] text-[clamp(15px,1.6vw,18px)] font-normal leading-[1.85] m-0">
              {feature.description}
            </p>
          </div>

          <div className="flex flex-1 min-w-0 justify-center">
            <div className="grid aspect-square w-[min(176px,48vw)] min-[900px]:w-[min(250px,26vw)] place-items-center">
              <OwlArtwork
                src={feature.image}
                alt={feature.imageAlt}
                loading="eager"
                width={320}
                height={320}
                className={`w-full h-full object-contain owl-art-blend ${feature.animationClass}`}
              />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
