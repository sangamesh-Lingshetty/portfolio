"use client";

import { profile } from "@/content/profile";
import { cities, overlapCopy, teamHours } from "@/content/timezones";
import { computeOverlap, dayPercent, localTime, type Segment } from "@/lib/overlap";
import { useIsClient, useMinuteClock, useVisitorZone } from "@/lib/hooks";

const HOME_ALIASES = new Set([profile.timezone.iana, "Asia/Calcutta"]);

/** "America/Los_Angeles" → "Los Angeles". */
const cityFromZone = (zone: string) => zone.split("/").pop()?.replace(/_/g, " ") ?? zone;

const segStyle = (s: Segment, delay: number) => ({
  left: `${(s[0] / 24) * 100}%`,
  width: `${((s[1] - s[0]) / 24) * 100}%`,
  animationDelay: `${delay.toFixed(2)}s`,
});

/**
 * Live overlap rows on a Bengaluru (IST) day. Offsets come from Intl for the
 * current date (DST-safe) and refresh every minute. The first render uses the
 * build time so it matches the static HTML; live times appear after hydration.
 * Extra: the visitor's own time zone is detected and shown as a highlighted row.
 */
export function OverlapTable({ serverTime }: { serverTime: number }) {
  const now = useMinuteClock(serverTime);
  const client = useIsClient();
  const visitorZone = useVisitorZone();
  const date = new Date(now);

  const known = cities.some((c) => c.zone === visitorZone);
  const addYou = Boolean(visitorZone && !known && !HOME_ALIASES.has(visitorZone));
  const list = addYou
    ? [cities[0], { name: `You, ${cityFromZone(visitorZone as string)}`, zone: visitorZone as string }, ...cities.slice(1)]
    : cities;

  const rows = computeOverlap({
    date,
    cities: list,
    homeZone: profile.timezone.iana,
    myHours: profile.workHours,
    teamHours,
    thresholds: overlapCopy.thresholds,
    labels: { shared: overlapCopy.shared, noOverlap: overlapCopy.noOverlap, myDay: overlapCopy.myDay },
  });
  const nowPct = dayPercent(profile.timezone.iana, date);

  return (
    <>
      <div className="tzh">
        <span>{overlapCopy.cardHeader}</span>
        <span>{client ? `${overlapCopy.nowLabel} ${localTime(profile.timezone.iana, date)}` : ""}</span>
      </div>
      <div>
        {rows.map((row, idx) => {
          const isYou = row.zone === visitorZone && !row.isMe;
          return (
            <div className={`tzr${isYou ? " you" : ""}`} key={`${row.zone}-${row.name}`}>
              <div className="nm">
                <b>{isYou && known ? `${row.name} (you)` : row.name}</b>
                <span>{client ? localTime(row.zone, date) : " "}</span>
              </div>
              <div className="track" aria-hidden="true">
                {row.isMe ? (
                  <span className="seg me" style={segStyle(row.work[0], idx * 0.08)} />
                ) : (
                  <>
                    {row.work.map((s, k) => (
                      <span className="seg work" key={`w${k}`} style={segStyle(s, idx * 0.08)} />
                    ))}
                    {row.shared.map((s, k) => (
                      <span className="seg ov" key={`o${k}`} style={segStyle(s, idx * 0.08 + 0.5)} />
                    ))}
                  </>
                )}
                {client ? <span className="nowl" style={{ left: `${nowPct}%` }} /> : null}
              </div>
              <span className={`ovh ${row.tone}`}>{row.label}</span>
            </div>
          );
        })}
      </div>
      <div className="axis" aria-hidden="true">
        <span />
        <div>
          <span>00</span>
          <span>06</span>
          <span>12</span>
          <span>18</span>
          <span>24</span>
        </div>
        <span />
      </div>
    </>
  );
}
