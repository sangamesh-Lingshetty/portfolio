import { deeplockPhone } from "@/content/projects";

/** DeepLock phone mock: Reels toggles off → on on a 4s loop, Shorts on, Messages off. */
export function PhoneMock() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="isl" />
      <div className="scr">
        {deeplockPhone.toggles.map((t) => (
          <div className="row2" key={t.label}>
            {t.label}
            <span className={`sw${t.state === "on" ? " on" : t.state === "animated" ? " anim" : ""}`} />
          </div>
        ))}
        <div className="blk">{deeplockPhone.notice}</div>
      </div>
    </div>
  );
}
