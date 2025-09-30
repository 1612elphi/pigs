export default function StatusBar({ status, timeText }) {
  return (
    <header className="flex items-center justify-between px-5 pt-5">
      <div className="uppercase tracking-[0.18em] text-[12px] text-white/70">
        {status || (
          <>
            Pushed{" "}
            <span className="text-white font-semibold font-mono tabular-nums">
              0
            </span>{" "}
            to stack
          </>
        )}
      </div>
      <div className="font-mono tabular-nums text-[12px] text-white/70">
        {new Date().toISOString().split('T')[0]}{" "}
        <span className="font-bold text-white">{timeText}</span>
      </div>
    </header>
  );
}
