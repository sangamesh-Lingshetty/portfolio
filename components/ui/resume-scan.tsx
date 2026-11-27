/** Resume cards with the second one glowing violet, and a cyan scan line sweeping every 3.4s. */
export function ResumeScan({ cards = 3 }: { cards?: number }) {
  return (
    <div className="scan" aria-hidden="true">
      {Array.from({ length: cards }, (_, i) => (
        <div key={i} className={`cv${i === 1 ? " hit" : ""}`}>
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      ))}
      <div className="scanline" />
    </div>
  );
}
