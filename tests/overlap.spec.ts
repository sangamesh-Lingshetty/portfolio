import { expect, test } from "@playwright/test";

import { computeOverlap, tzOffsetHours, wrapSegments } from "../lib/overlap";
import { moonPhase } from "../lib/moon";

const cities = [
  { name: "Bengaluru (me)", zone: "Asia/Kolkata", isMe: true },
  { name: "London", zone: "Europe/London" },
  { name: "Berlin", zone: "Europe/Berlin" },
  { name: "New York", zone: "America/New_York" },
  { name: "San Francisco", zone: "America/Los_Angeles" },
  { name: "Singapore", zone: "Asia/Singapore" },
];

const run = (iso: string) =>
  computeOverlap({
    date: new Date(iso),
    cities,
    homeZone: "Asia/Kolkata",
    myHours: [11, 21],
    teamHours: [9, 18],
    thresholds: { good: 4, fair: 2 },
    labels: { shared: (h) => `${h}h shared`, noOverlap: "async", myDay: "10h day" },
  }).map((r) => [r.name, r.label, r.tone]);

test("offsets come from Intl and follow daylight saving", () => {
  expect(tzOffsetHours("Asia/Kolkata", new Date("2026-01-15T12:00:00Z"))).toBe(5.5);
  expect(tzOffsetHours("Europe/London", new Date("2026-01-15T12:00:00Z"))).toBe(0);
  expect(tzOffsetHours("Europe/London", new Date("2026-07-15T12:00:00Z"))).toBe(1);
  expect(tzOffsetHours("America/New_York", new Date("2026-01-15T12:00:00Z"))).toBe(-5);
  expect(tzOffsetHours("America/New_York", new Date("2026-07-15T12:00:00Z"))).toBe(-4);
});

test("blocks that cross midnight split into two segments", () => {
  expect(wrapSegments(19.5, 28.5)).toEqual([
    [19.5, 24],
    [0, 4.5],
  ]);
  expect(wrapSegments(-2.5, 6.5)).toEqual([
    [21.5, 24],
    [0, 6.5],
  ]);
});

test("winter overlap", () => {
  expect(run("2026-01-15T06:30:00Z")).toEqual([
    ["Bengaluru (me)", "10h day", "good"],
    ["London", "6.5h shared", "good"],
    ["Berlin", "7.5h shared", "good"],
    ["New York", "1.5h shared", "low"],
    ["San Francisco", "async", "low"],
    ["Singapore", "4.5h shared", "good"],
  ]);
});

test("summer overlap (DST)", () => {
  expect(run("2026-07-15T06:30:00Z")).toEqual([
    ["Bengaluru (me)", "10h day", "good"],
    ["London", "7.5h shared", "good"],
    ["Berlin", "8.5h shared", "good"],
    ["New York", "2.5h shared", "mid"],
    ["San Francisco", "async", "low"],
    ["Singapore", "4.5h shared", "good"],
  ]);
});

test("moon phase is computed: full moon on 2026-01-03, new moon on 2026-01-18", () => {
  expect(moonPhase(new Date("2026-01-03T12:00:00Z")).name).toBe("full moon");
  expect(moonPhase(new Date("2026-01-18T12:00:00Z")).name).toBe("new moon");
});
