export function AboutSection() {
  return (
    <section
      className="landing-section section-about flex items-center"
      aria-labelledby="about-title"
    >
      <div
        data-reveal="intro"
        className="mx-auto flex w-full max-w-[820px] min-w-0 flex-col items-start gap-2.5 text-right"
      >
        <h2
          id="about-title"
          className="text-white font-bold text-[clamp(25px,3.45vw,40px)] leading-[1.4] m-0"
        >
          <span className="text-[#B9A9FF]">جغد</span> کیه و چیکار می‌کنه؟
        </h2>

        <p className="text-[#C3CBE3] text-[clamp(15px,1.6vw,17px)] font-normal leading-[1.9] m-0">
          همه‌مون جغد رو می‌شناسیم؛ پرنده‌ای که وقتی بقیه خوابن، با چشم‌های تیزش بیداره و کوچیک‌ترین
          تکونی تو تاریکی از زیر نظرش درنمی‌ره. شاید این دقیقاً همون چیزیه که ما آدم‌ها وسط
          مشغله‌های روزمره کم داریم؛ مخصوصاً وقتی پای خرج‌و‌مخارج وسطه. وقتی چند تا خرید ریز
          روزانه و پیامک بانکی روی هم جمع می‌شه، قسط و قبض‌ها از یادمون می‌ره و آخر ماه تعجب می‌کنیم
          که پولمون دقیقاً کجا رفت.{' '}
          <strong className="font-bold text-white">ولی جغد پلک نمی‌زنه.</strong> برای همین «جغد»
          رو ساختیم؛ اپلیکیشنی که پیامک‌های بانکی، بودجه ماهانه، خرج‌های گروهی و یادآور قبض‌ها رو
          زیر نظر می‌گیره تا هیچ ریالی بی‌حساب نره.
        </p>
      </div>
    </section>
  );
}
