"use client";

import Rail from "./Rail";
import DesignNav from "./DesignNav";

export const CHAPTERS = [
  { id: "arrival", num: "01", name: "ARRIVAL" },
  { id: "idea", num: "02", name: "THE IDEA" },
  { id: "countdown", num: "03", name: "COUNTDOWN" },
  { id: "location", num: "04", name: "LOCATION" },
  { id: "contact", num: "05", name: "GET IN TOUCH" },
] as const;

export default function DropletTracker() {
  return (
    <>
      <Rail />
      <DesignNav />
    </>
  );
}
