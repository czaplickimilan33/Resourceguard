"use client";

import { motion, useReducedMotion } from "motion/react";
import { ChevronRight, PhoneCall, Siren, Wind, WifiOff } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import AnimatedBackground from "@/components/ui/AnimatedBackground";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <section id="start" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <AnimatedBackground />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        {/* Copy */}
        <div>
          <motion.div {...fadeUp(0)}>
            <Badge>Darmowe · bez konta · działa offline</Badge>
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            Nie wiesz, co teraz zrobić?{" "}
            <span className="bg-gradient-to-r from-accent to-mint bg-clip-text text-transparent">
              Zacznij od jednego kroku.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-mut"
          >
            Wybierz sytuację, w której jesteś, a dostaniesz trzy krótkie kroki
            zamiast ściany tekstu. Do tego prowadzony oddech i numery
            całodobowych linii wsparcia. Wszystko na tej jednej stronie.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-wrap gap-3">
            <Button href="#crisis-mode" size="lg">
              Potrzebuję pomocy teraz
            </Button>
            <Button href="#breathing" variant="secondary" size="lg">
              Uspokój oddech
              <ChevronRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Button>
          </motion.div>

          <motion.p {...fadeUp(0.4)} className="mt-5 text-xs text-mut">
            Ta strona nie zastępuje pomocy medycznej, psychologicznej ani służb
            ratunkowych.
          </motion.p>
        </div>

        {/* Szybki dostęp — realne numery, nie makieta */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="rounded-3xl border border-white/10 bg-card-deep/80 p-5 shadow-2xl backdrop-blur">
            <p className="text-xs font-medium uppercase tracking-wider text-mut">
              Zadzwoń teraz
            </p>

            <a
              href="tel:112"
              className="mt-3 flex items-center gap-3 rounded-2xl border border-warn/25 bg-warn/8 p-4 transition-colors hover:border-warn/45"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warn/15 text-warn">
                <Siren className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold text-ink">112</span>
                <span className="block text-[11px] leading-snug text-mut">
                  Zagrożenie życia lub zdrowia
                </span>
              </span>
            </a>

            <a
              href="tel:116111"
              className="mt-2.5 flex items-center gap-3 rounded-2xl border border-mint/20 bg-mint/8 p-4 transition-colors hover:border-mint/40"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint/15 text-mint">
                <PhoneCall className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold text-ink">
                  116 111
                </span>
                <span className="block text-[11px] leading-snug text-mut">
                  Dzieci i młodzież · 24/7 · bezpłatny
                </span>
              </span>
            </a>

            <a
              href="tel:116123"
              className="mt-2.5 flex items-center gap-3 rounded-2xl border border-white/8 bg-card p-4 transition-colors hover:border-white/20"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-mut">
                <PhoneCall className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold text-ink">
                  116 123
                </span>
                <span className="block text-[11px] leading-snug text-mut">
                  Dorośli w kryzysie · 24/7 · bezpłatny
                </span>
              </span>
            </a>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href="#breathing"
                className="flex items-center gap-2 rounded-xl border border-white/8 bg-card p-3 text-xs text-mut transition-colors hover:border-accent/30 hover:text-ink"
              >
                <Wind className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                Oddech 4–6
              </a>
              <span className="flex items-center gap-2 rounded-xl border border-white/8 bg-card p-3 text-xs text-mut">
                <WifiOff className="h-4 w-4 shrink-0 text-mut" aria-hidden />
                Działa offline
              </span>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-mut">
              Połączenia z numerami alarmowymi i liniami wsparcia działają bez
              internetu.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
