"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import clsx from "clsx";
import SectionHeader from "@/components/ui/SectionHeader";

const INHALE = 4;
const EXHALE = 6;
const CYCLE = INHALE + EXHALE;

type Phase = "wdech" | "wydech";

export default function BreathingSection() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startedAt = useRef<number | null>(null);
  const offset = useRef(0);
  const frame = useRef<number | null>(null);

  const tick = useCallback(() => {
    if (startedAt.current !== null) {
      setElapsed(offset.current + (performance.now() - startedAt.current) / 1000);
    }
    frame.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!running) return;
    startedAt.current = performance.now();
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      if (startedAt.current !== null) {
        offset.current += (performance.now() - startedAt.current) / 1000;
        startedAt.current = null;
      }
    };
  }, [running, tick]);

  function reset() {
    setRunning(false);
    offset.current = 0;
    setElapsed(0);
  }

  const inCycle = elapsed % CYCLE;
  const phase: Phase = inCycle < INHALE ? "wdech" : "wydech";
  const remaining =
    phase === "wdech"
      ? Math.ceil(INHALE - inCycle)
      : Math.ceil(CYCLE - inCycle);
  const cycles = Math.floor(elapsed / CYCLE);

  // 0 → 1 podczas wdechu, 1 → 0 podczas wydechu
  const progress =
    phase === "wdech"
      ? inCycle / INHALE
      : 1 - (inCycle - INHALE) / EXHALE;
  const scale = 0.55 + progress * 0.45;

  return (
    <section
      id="breathing"
      className="border-y border-white/5 bg-night-2 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Oddech"
          title="Wolniejszy wydech niż wdech."
          description="Przy wydechu serce zwalnia — dlatego wydech jest tu dłuższy niż wdech. Nie musisz nic liczyć, wystarczy podążać za kółkiem. Jeśli nie zadziała, to nie znaczy, że robisz coś źle."
        />

        <div className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-white/8 bg-card-deep p-8 sm:p-10">
          <div className="relative flex h-56 w-56 items-center justify-center">
            <span
              aria-hidden
              className={clsx(
                "absolute h-full w-full rounded-full border",
                phase === "wdech"
                  ? "border-accent/30 bg-accent/8"
                  : "border-mint/30 bg-mint/8"
              )}
              style={{
                transform: `scale(${running ? scale : 0.55})`,
                transition: running
                  ? "transform 120ms linear, background-color 400ms ease"
                  : "transform 500ms ease",
              }}
            />
            <div className="relative text-center">
              <p
                className={clsx(
                  "text-sm font-medium tracking-wide transition-colors",
                  phase === "wdech" ? "text-accent" : "text-mint"
                )}
                aria-live="polite"
              >
                {running ? phase : "gotowy?"}
              </p>
              <p className="mt-1 text-5xl font-semibold tabular-nums text-ink">
                {running ? remaining : CYCLE}
              </p>
              <p className="mt-1 text-xs text-mut">
                {running ? "sekundy" : "sekund na cykl"}
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-night transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {running ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden />
                  Zatrzymaj
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden />
                  {elapsed > 0 ? "Wznów" : "Zacznij"}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-mut transition-colors hover:border-white/20 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Od nowa
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-mut">
            {cycles > 0
              ? `Ukończone cykle: ${cycles}. Rób tyle, ile potrzebujesz.`
              : "Wdech przez 4 sekundy, wydech przez 6. Rób tyle cykli, ile potrzebujesz."}
          </p>
        </div>

        <p className="mx-auto mt-6 max-w-md text-center text-xs leading-relaxed text-mut">
          Jeśli od wolnego oddychania zrobi Ci się słabo lub kręci Ci się w
          głowie — przerwij i oddychaj normalnie. To ćwiczenie ma pomagać, a nie
          być kolejną rzeczą do zaliczenia.
        </p>
      </div>
    </section>
  );
}
