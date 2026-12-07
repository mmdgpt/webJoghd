import { useEffect, useRef, useState } from 'react';
import { JOGHD_LINKS } from '../data/joghdContent';
import { detectRecommendedPlatform, type DownloadPlatform } from '../utils/calculator';

type ActiveModal = 'pwa' | 'bazaar' | 'myket' | null;

function ArrowLeftCircle() {
  return (
    <span
      aria-hidden="true"
      className="grid h-8 w-8 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-full bg-[#1E2F5A] text-white transition-transform duration-200 group-hover:-translate-x-0.5"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 12H5m7 7-7-7 7-7" />
      </svg>
    </span>
  );
}

export function DownloadSection() {
  const [recommended, setRecommended] = useState<DownloadPlatform | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setRecommended(detectRecommendedPlatform(navigator.userAgent));
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeModal) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeModal]);

  const closeModal = () => setActiveModal(null);

  const cardBase =
    'group relative flex min-h-[56px] sm:min-h-[68px] min-w-0 items-center gap-3 rounded-[24px] border-[1.5px] bg-[#132046] p-3 text-start text-white transition-[transform,background-color,border-color] duration-200 hover:-translate-y-[3px] hover:bg-[#16244A]';

  return (
    <section
      id="download"
      className="landing-section section-download flex flex-col items-center justify-center gap-6 scroll-mt-5"
      aria-labelledby="download-title"
    >
      <h2
        id="download-title"
        data-reveal=""
        className="text-center text-white font-bold text-[clamp(24px,3.2vw,38px)] leading-[1.45] [text-wrap:balance] m-0"
      >
        <span className="block">جغد همه جا هست</span>
        <span className="block">از هر جا راحتی، استخدامش کن!</span>
      </h2>

      <div className="grid w-full max-w-[860px] grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* 1. Direct APK / GitHub Release */}
        <a
          data-reveal="download"
          data-platform="apk"
          href={JOGHD_LINKS.githubReleases}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cardBase} ${
            recommended === 'apk' ? 'border-[#5B3FD6] order-first' : 'border-[#1E2C52]'
          }`}
        >
          <span className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-[18px] bg-white text-[#5B3FD6]">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12M7 10l5 5 5-5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            </svg>
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <strong className="block text-[16px] sm:text-[18px] font-bold leading-[1.5]">
              دانلود مستقیم
            </strong>
            <small className="block text-[12px] sm:text-[13px] font-light leading-[1.6] text-[#8D96B5]">
              فایل APK · اندروید (گیت‌هاب)
            </small>
          </span>
          {recommended === 'apk' && (
            <span className="absolute -top-[11px] start-4 rounded-full bg-[#5B3FD6] px-2.5 py-0.5 text-[12px] font-medium text-white">
              پیشنهاد برای گوشیت
            </span>
          )}
          <ArrowLeftCircle />
        </a>

        {/* 2. CafeBazaar */}
        <button
          type="button"
          data-reveal="download"
          data-platform="bazaar"
          aria-haspopup="dialog"
          onClick={() => setActiveModal('bazaar')}
          className={`${cardBase} border-[#1E2C52]`}
        >
          <span className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-[18px] bg-white">
            <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#1EB35B" />
              <path
                d="M11 16.5C11 13.5 13.5 11 18 11C22.5 11 25 13.5 25 16.5V22.5C25 23.9 23.9 25 22.5 25H13.5C12.1 25 11 23.9 11 22.5V16.5Z"
                fill="white"
              />
              <circle cx="15.5" cy="18" r="1.6" fill="#1EB35B" />
              <circle cx="20.5" cy="18" r="1.6" fill="#1EB35B" />
              <path
                d="M15.5 21.3C16.2 22.1 17 22.5 18 22.5C19 22.5 19.8 22.1 20.5 21.3"
                stroke="#1EB35B"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <strong className="block text-[16px] sm:text-[18px] font-bold leading-[1.5]">
              کافه‌بازار
            </strong>
            <small className="block text-[12px] sm:text-[13px] font-light leading-[1.6] text-[#8D96B5]">
              اندروید
            </small>
          </span>
          <ArrowLeftCircle />
        </button>

        {/* 3. Myket */}
        <button
          type="button"
          data-reveal="download"
          data-platform="myket"
          aria-haspopup="dialog"
          onClick={() => setActiveModal('myket')}
          className={`${cardBase} border-[#1E2C52]`}
        >
          <span className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-[18px] bg-white">
            <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#1E88E5" />
              <path
                d="M10.5 23.5V13.5L15.2 19L18 15.5L20.8 19L25.5 13.5V23.5"
                stroke="white"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <strong className="block text-[16px] sm:text-[18px] font-bold leading-[1.5]">
              مایکت
            </strong>
            <small className="block text-[12px] sm:text-[13px] font-light leading-[1.6] text-[#8D96B5]">
              اندروید
            </small>
          </span>
          <ArrowLeftCircle />
        </button>

        {/* 4. iPhone PWA Guide */}
        <button
          type="button"
          data-reveal="download"
          data-platform="pwa"
          aria-haspopup="dialog"
          onClick={() => setActiveModal('pwa')}
          className={`${cardBase} ${
            recommended === 'pwa' ? 'border-[#5B3FD6] order-first' : 'border-[#1E2C52]'
          }`}
        >
          <span className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-[18px] bg-white text-[#5B3FD6]">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="14" height="20" x="5" y="2" rx="2" />
              <path d="M12 18h.01" />
            </svg>
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <strong className="block text-[16px] sm:text-[18px] font-bold leading-[1.5]">
              نسخه آیفون
            </strong>
            <small className="block text-[12px] sm:text-[13px] font-light leading-[1.6] text-[#8D96B5]">
              از Safari · PWA
            </small>
          </span>
          {recommended === 'pwa' && (
            <span className="absolute -top-[11px] start-4 rounded-full bg-[#5B3FD6] px-2.5 py-0.5 text-[12px] font-medium text-white">
              پیشنهاد برای گوشیت
            </span>
          )}
          <ArrowLeftCircle />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="joghd-dialog"
        aria-labelledby="guide-title"
        aria-describedby="guide-description"
        onCancel={(e) => {
          e.preventDefault();
          closeModal();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeModal();
          }
        }}
      >
        {activeModal === 'pwa' && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 id="guide-title" className="text-[24px] sm:text-[28px] font-bold text-white m-0">
                جغد رو به آیفونت اضافه کن
              </h2>
              <button
                type="button"
                aria-label="بستن راهنمای نصب"
                onClick={closeModal}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1E2F5A] text-white transition-colors hover:bg-[#2C3D70]"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="m6 6 12 12M6 18 18 6" />
                </svg>
              </button>
            </div>
            <p id="guide-description" className="m-0 font-normal text-[#C3CBE3]">
              جغد رو توی <bdi>Safari</bdi> باز کن، بعد:
            </p>
            <ol className="my-5 space-y-3 ps-6 list-decimal font-normal">
              <li>
                دکمهٔ اشتراک‌گذاری <bdi>(Share)</bdi> رو بزن.
              </li>
              <li>
                گزینهٔ <bdi>Add to Home Screen</bdi> رو انتخاب کن.
              </li>
              <li>
                <bdi>Add</bdi> رو بزن؛ جغد آماده‌ست!
              </li>
            </ol>
            <a
              href={JOGHD_LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center rounded-[14px] bg-[#5B3FD6] px-6 text-[16px] font-bold text-white transition-colors hover:bg-[#6A50E0] active:bg-[#4B2FC9]"
            >
              مشاهده پروژه جغد در گیت‌هاب
            </a>
          </div>
        )}

        {(activeModal === 'bazaar' || activeModal === 'myket') && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 id="guide-title" className="text-[24px] sm:text-[28px] font-bold text-white m-0">
                {activeModal === 'bazaar' ? 'انتشار جغد در کافه‌بازار' : 'انتشار جغد در مایکت'}
              </h2>
              <button
                type="button"
                aria-label="بستن پنجره"
                onClick={closeModal}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1E2F5A] text-white transition-colors hover:bg-[#2C3D70]"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="m6 6 12 12M6 18 18 6" />
                </svg>
              </button>
            </div>
            <p id="guide-description" className="mb-5 font-normal text-[#C3CBE3]">
              نسخهٔ رسمی جغد برای {activeModal === 'bazaar' ? 'کافه‌بازار' : 'مایکت'} در حال آماده‌سازی
              و بررسی است. همین الان می‌تونی آخرین نسخهٔ اندروید رو مستقیم از مخزن رسمی گیت‌هاب
              جغد دریافت و نصب کنی.
            </p>
            <a
              href={JOGHD_LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center rounded-[14px] bg-[#5B3FD6] px-6 text-[16px] font-bold text-white transition-colors hover:bg-[#6A50E0] active:bg-[#4B2FC9]"
            >
              دریافت نسخه اندروید از گیت‌هاب
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
