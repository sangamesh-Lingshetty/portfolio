import type { Metadata } from "next";

import { Audiences } from "@/components/home/audiences";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { How } from "@/components/home/how";
import { Process } from "@/components/home/process";
import { Stack } from "@/components/home/stack";
import { TimeZones } from "@/components/home/timezones";
import { Work } from "@/components/home/work";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main" className="view">
      <Hero />
      <Stack />
      <Audiences />
      <Work />
      <Experience />
      <How />
      <TimeZones />
      <Process />
      <Contact />
    </main>
  );
}
