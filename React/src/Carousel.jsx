export default function Carousel({ canGoPrev, canGoNext, onPrev, onNext }) {
  const control = "absolute top-1/2 -translate-y-1/2 z-10 bg-white text-slate-900 p-2 rounded-full shadow-md ring-1 ring-gray-300 hover:bg-emerald-50 disabled:opacity-35 disabled:cursor-not-allowed";
  return (
    <>
      <button type="button" aria-label="Previous project" className={`${control} left-0`} onClick={onPrev} disabled={!canGoPrev}>
        <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button type="button" aria-label="Next project" className={`${control} right-0`} onClick={onNext} disabled={!canGoNext}>
        <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </>
  );
}
