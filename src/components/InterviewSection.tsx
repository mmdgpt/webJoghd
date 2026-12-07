import { JOGHD_ASSETS } from '../data/joghdContent';
import { OwlArtwork } from './OwlArtwork';

export function InterviewSection() {
  return (
    <section
      className="landing-section section-interview grid content-center !max-w-[860px]"
      aria-labelledby="interview-title"
    >
      <div
        data-reveal="card"
        className="rounded-[28px] sm:rounded-[36px] border border-[#26386A] bg-[#16244A] p-[clamp(20px,3vw,32px)]"
      >
        <span className="inline-block rounded-full bg-[#1E2F5A] px-3.5 py-1 text-[14px] font-medium leading-[1.8] text-[#B9A9FF]">
          سؤال مصاحبه
        </span>

        <h2
          id="interview-title"
          className="my-3 mb-4 text-white font-bold text-[clamp(24px,3.2vw,36px)] leading-[1.4]"
        >
          خودت رو <span className="text-[#B9A9FF]">۵ سال</span> دیگه کجا می‌بینی؟
        </h2>

        <div className="grid grid-cols-[56px_minmax(0,1fr)] sm:grid-cols-[64px_minmax(0,1fr)] items-center sm:items-start gap-x-3 sm:gap-x-4 gap-y-2.5 sm:gap-y-1.5">
          <div className="h-[56px] w-[56px] sm:h-[64px] sm:w-[64px] sm:row-span-2 overflow-hidden rounded-full border border-[#2C3D70] bg-[#0F1A33]">
            <OwlArtwork
              src={JOGHD_ASSETS.heroOwl}
              alt="آواتار جغد"
              loading="eager"
              width={88}
              height={88}
              className="h-full w-full object-cover scale-125"
            />
          </div>

          <span className="col-start-2 text-[15px] sm:text-[14px] font-medium leading-[1.8] text-[#B9A9FF]">
            جغد
          </span>

          <div className="col-span-2 sm:col-span-1 sm:col-start-2 min-w-0 text-[clamp(16px,1.7vw,18px)] font-normal leading-[1.85] text-[#C3CBE3]">
            <p className="m-0">
              با توجه به چشم‌های تیز، شب‌زنده‌داری بدون چرت‌زدن و مهارت فوق‌العاده‌م در شکار
              پیامک‌های بانکی و جمع‌کردن حساب‌کتاب، خودم رو در جایگاه مدیر مالی تمام جیب‌ها و
              بودجه‌های شخصی و خانوادگی می‌بینم.
            </p>
            <p className="mt-3 mb-0">
              البته من خیلی به عنوان شغلی اعتقاد ندارم؛ برای من این مهمه که آخر ماه حسابت پر بمونه.
              ولی خب، امیدوارم تا اون موقع ترفیع گرفته باشم و به{' '}
              <strong className="font-bold text-white">شاه‌بوف</strong> تبدیل شده باشم.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
