export const JOGHD_ASSETS = {
  heroOwl: '/src/assets/images/hero_owl_stage_1796544320461.jpg',
  featureSms: '/src/assets/images/feature_owl_sms_1796544323400.jpg',
  featureBudget: '/src/assets/images/feature_owl_budget_1796544321272.jpg',
  featureGroup: '/src/assets/images/feature_owl_group_1796544328527.jpg',
  featureReminder: '/src/assets/images/feature_owl_reminder_1796544324327.jpg',
  finalHandshake: '/src/assets/images/final_owl_handshake_1796544329407.jpg',
} as const;

export const JOGHD_LINKS = {
  githubRepo: 'https://github.com/mmdgpt/Joghd',
  githubReleases: 'https://github.com/mmdgpt/Joghd/releases',
} as const;

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  animationClass: 'owl-sway' | 'owl-float-soft' | 'owl-bob';
  reverse: boolean;
}

export const JOGHD_FEATURES: readonly FeatureItem[] = [
  {
    id: 'bank-sms',
    title: 'پیامک‌های بانکی رو خودش شکار می‌کنه',
    description:
      'پیامک واریز و برداشت بیش از ۳۰ بانک ایرانی رو حتی وقتی برنامه بسته‌ست شناسایی می‌کنه و بدون قاطی‌کردن رمز پویا، آمادهٔ ثبت نگه می‌داره.',
    image: JOGHD_ASSETS.featureSms,
    imageAlt: 'جغد با گوشی و کارت‌های بانکی در حال ثبت خودکار پیامک بانکی',
    animationClass: 'owl-float-soft',
    reverse: false,
  },
  {
    id: 'budget-receipt',
    title: 'بودجه ماهت رو زیر ذره‌بین می‌گیره',
    description:
      'برای هر دسته سقف بودجه می‌ذاری، میانگین خرج روزانه و درصد مصرف رو می‌بینی و آخر ماه رسید ماهانه و گزارش PDF تحویل می‌گیری.',
    image: JOGHD_ASSETS.featureBudget,
    imageAlt: 'جغد با ذره‌بین در حال بررسی رسید خرید و بودجه ماهانه',
    animationClass: 'owl-sway',
    reverse: true,
  },
  {
    id: 'shared-groups',
    title: 'دخل‌وخرج جمعی رو یک‌جا نگه می‌داره',
    description:
      'برای خانواده، هم‌اتاقی‌ها یا سفر گروه مشترک می‌سازه و با یه کد دعوت همه رو اضافه می‌کنه تا هزینه‌ها و بودجه گروه لحظه‌ای همگام بشه.',
    image: JOGHD_ASSETS.featureGroup,
    imageAlt: 'جغد پشت میز چوبی با صندلی‌های رنگی برای مدیریت خرج گروهی',
    animationClass: 'owl-sway',
    reverse: false,
  },
  {
    id: 'smart-reminders',
    title: 'قبض و قسط رو سر وقت یادت میندازه',
    description:
      'برای اجاره خانه، قسط وام، شارژ ساختمان و قبض‌ها یادآور ماهانه یا تاریخ‌دار تنظیم می‌کنه تا سر ساعت خبرت کنه و با یه ضربه ثبتش کنه.',
    image: JOGHD_ASSETS.featureReminder,
    imageAlt: 'جغد با گوشی و زنگوله اعلان یادآور قبض و قسط',
    animationClass: 'owl-bob',
    reverse: true,
  },
];
