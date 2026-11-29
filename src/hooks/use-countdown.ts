import { useEffect, useState } from "react";

export const LAUNCH = new Date("2027-03-15T10:00:00+05:30").getTime();

export function useCountdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = now === null ? 0 : Math.max(0, LAUNCH - now);
  const pad = (n: number) => String(n).padStart(2, "0");

  return {
    ready: now !== null,
    days: String(Math.floor(diff / 86400000)).padStart(3, "0"),
    hours: pad(Math.floor(diff / 3600000) % 24),
    minutes: pad(Math.floor(diff / 60000) % 60),
    seconds: pad(Math.floor(diff / 1000) % 60),
  };
}
