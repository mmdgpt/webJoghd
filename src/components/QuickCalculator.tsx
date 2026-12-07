import { useRef, useState } from 'react';
import {
  CATEGORY_PLACEHOLDERS,
  computeSummary,
  createInitialRows,
  formatPersianNumber,
  parseAmountInput,
  toPersianDigits,
  type ExpenseRow,
} from '../utils/calculator';

export function QuickCalculator() {
  const [rows, setRows] = useState<ExpenseRow[]>(() => createInitialRows());
  const nextIdRef = useRef(4);
  const placeholderIndexRef = useRef(3);

  const summary = computeSummary(rows);

  const handleLabelChange = (id: string, value: string) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, label: value } : row)),
    );
  };

  const handleAmountChange = (id: string, rawValue: string) => {
    const parsed = parseAmountInput(rawValue);
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (!parsed.valid) {
          return {
            ...row,
            amountInput: rawValue,
            amount: 0,
            hasError: true,
          };
        }
        return {
          ...row,
          amountInput: parsed.formattedInput,
          amount: parsed.amount,
          hasError: false,
        };
      }),
    );
  };

  const handleAddRow = () => {
    const id = `row-${nextIdRef.current}`;
    nextIdRef.current += 1;
    const placeholder =
      CATEGORY_PLACEHOLDERS[placeholderIndexRef.current % CATEGORY_PLACEHOLDERS.length];
    placeholderIndexRef.current += 1;

    setRows((prev) => [
      ...prev,
      {
        id,
        label: '',
        placeholder,
        amountInput: '',
        amount: 0,
        hasError: false,
      },
    ]);
  };

  const handleRemoveRow = (id: string) => {
    setRows((prev) => {
      const next = prev.filter((row) => row.id !== id);
      if (next.length === 0) {
        const freshId = `row-${nextIdRef.current}`;
        nextIdRef.current += 1;
        return [
          {
            id: freshId,
            label: '',
            placeholder: CATEGORY_PLACEHOLDERS[0],
            amountInput: '',
            amount: 0,
            hasError: false,
          },
        ];
      }
      return next;
    });
  };

  return (
    <section
      className="landing-section flex flex-col items-center justify-center gap-[22px]"
      aria-labelledby="calculator-title"
    >
      <div
        data-reveal=""
        className="flex flex-col items-center gap-1.5 text-center"
      >
        <h2
          id="calculator-title"
          className="text-white font-bold text-[clamp(25px,3.6vw,42px)] leading-[1.4] m-0"
        >
          <span className="inline-flex items-center gap-2.5">
            یه حساب سرانگشتی
            <span
              aria-hidden="true"
              className="inline-grid h-[1.15em] w-[1.15em] place-items-center rounded-2xl bg-[#1E2F5A] text-[#B9A9FF]"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="2" width="16" height="20" rx="3" />
                <line x1="8" y1="6" x2="16" y2="6" />
                <line x1="8" y1="11" x2="8.01" y2="11" />
                <line x1="12" y1="11" x2="12.01" y2="11" />
                <line x1="16" y1="11" x2="16.01" y2="11" />
                <line x1="8" y1="15" x2="8.01" y2="15" />
                <line x1="12" y1="15" x2="12.01" y2="15" />
                <line x1="16" y1="15" x2="16.01" y2="15" />
                <line x1="8" y1="19" x2="12" y2="19" />
                <line x1="16" y1="19" x2="16.01" y2="19" />
              </svg>
            </span>
          </span>
        </h2>
        <p className="text-[#C3CBE3] text-[clamp(15px,1.6vw,17px)] font-light leading-[1.8] m-0">
          همین الان سریع حساب کن ببین این ماه چقدر خرج رو دستت مونده.
        </p>
      </div>

      <div
        data-reveal="card"
        className="box-border flex w-full max-w-[720px] flex-col gap-2.5 rounded-[36px] border border-[#26386A] bg-[#16244A] p-[clamp(16px,2.2vw,24px)]"
      >
        <div
          aria-hidden="true"
          className="hidden min-[560px]:grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_44px] gap-2.5 px-1 text-[14px] font-medium text-[#8D96B5]"
        >
          <span>بابت چی؟</span>
          <span>چقدر خرج می‌کنی؟</span>
          <span />
        </div>

        <div className="flex flex-col gap-2.5">
          {rows.map((row, idx) => {
            const rowNumPersian = toPersianDigits(idx + 1);
            const rowLabel = row.label.trim() || row.placeholder;
            return (
              <div
                key={row.id}
                role="group"
                aria-label={`خرج ${rowNumPersian}`}
                className="grid grid-cols-[minmax(0,1fr)_44px] min-[560px]:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_44px] items-center gap-x-2.5 gap-y-2 pb-2 min-[560px]:pb-0 border-b border-[#1E2C52] min-[560px]:border-b-0 last:border-b-0 last:pb-0"
              >
                <input
                  type="text"
                  aria-label={`عنوان خرج ${rowNumPersian}`}
                  maxLength={24}
                  autoComplete="off"
                  value={row.label}
                  placeholder={row.placeholder}
                  onChange={(e) => handleLabelChange(row.id, e.target.value)}
                  className="box-border min-h-[48px] w-full min-w-0 rounded-[16px] border-[1.5px] border-[#26386A] bg-[#0F1A33] px-4 text-[16px] sm:text-[17px] font-medium text-white placeholder:text-[#667399] transition-colors focus:border-[#5B3FD6] focus:outline-none"
                />

                <div
                  className={`col-start-1 min-[560px]:col-start-auto box-border flex min-h-[48px] min-w-0 items-center gap-2 rounded-[16px] border-[1.5px] bg-[#0F1A33] px-3 sm:px-4 transition-colors ${
                    row.hasError
                      ? 'border-[#F87171]'
                      : 'border-[#26386A] focus-within:border-[#5B3FD6]'
                  }`}
                >
                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label={`مبلغ خرج ${rowNumPersian}`}
                    aria-invalid={row.hasError}
                    aria-describedby={summary.hasAnyError ? 'calculator-error' : undefined}
                    autoComplete="off"
                    value={row.amountInput}
                    placeholder="۰"
                    onChange={(e) => handleAmountChange(row.id, e.target.value)}
                    className="w-full min-w-0 flex-1 bg-transparent border-0 text-right text-[17px] font-bold text-white tabular-nums placeholder:text-[#667399] focus:outline-none"
                  />
                  <span className="shrink-0 text-[12px] sm:text-[13px] font-light text-[#8D96B5]">
                    تومان
                  </span>
                </div>

                <button
                  type="button"
                  aria-label={`حذف ردیف ${rowNumPersian} (${rowLabel})`}
                  onClick={() => handleRemoveRow(row.id)}
                  className="row-start-1 col-start-2 min-[560px]:row-start-auto min-[560px]:col-start-auto grid h-[44px] w-[44px] place-items-center rounded-xl text-[#8D96B5] transition-colors hover:bg-[#1E2F5A] hover:text-white"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M18 6 6 18m0-12 12 12" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleAddRow}
          className="inline-flex min-h-[48px] self-start items-center gap-2 rounded-[14px] border-[1.5px] border-dashed border-[#3A4C80] bg-transparent px-[18px] text-[15px] font-medium text-[#B9A9FF] transition-colors hover:bg-[#1E2F5A]"
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          یه خرج دیگه
        </button>

        {summary.hasAnyError && (
          <p
            id="calculator-error"
            role="alert"
            className="text-[14px] sm:text-[15px] font-normal leading-[1.8] text-[#FCA5A5] m-0"
          >
            مبلغ رو با عدد صحیحِ مثبت یا صفر و حداکثر ۱۲ رقم وارد کن.
          </p>
        )}

        <div className="mt-1 flex flex-wrap items-center justify-between gap-3 rounded-[26px] bg-[#5B3FD6] px-5 py-4">
          <div
            className="flex min-w-0 max-w-full flex-col gap-1"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="text-[15px] font-medium text-[#E4DCFF]">جمع خرج ماهانه‌ت</span>
            <strong
              data-testid="calculator-total"
              className="text-[clamp(25px,3vw,38px)] font-bold leading-[1.3] text-white tabular-nums [overflow-wrap:anywhere]"
            >
              {formatPersianNumber(summary.totalToman)} تومان
            </strong>
            <small className="text-[14px] font-light text-[#E4DCFF] tabular-nums">
              {summary.activeCount > 0
                ? `در ${toPersianDigits(summary.activeCount)} دسته · روزی ${formatPersianNumber(summary.dailyAverage)} تومان`
                : 'هنوز مبلغی وارد نشده'}
            </small>
          </div>

          <a
            href="#download"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-[16px] bg-white px-[22px] text-[15px] sm:text-[16px] font-bold text-[#4B2FC9] whitespace-nowrap transition-colors hover:bg-[#EEE9FF]"
          >
            بسپرش به جغد
          </a>
        </div>
      </div>
    </section>
  );
}
