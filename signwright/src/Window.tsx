import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { designs } from "./content";

export default function Window({ onChoose }: { onChoose: (name: string) => void }) {
  const [i, setI] = useState(0);
  const d = designs[i];
  return (
    <section id="designs" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-4xl md:text-5xl">In the shop window</h2>
      <p className="mt-4 max-w-xl text-lg">Try a design on. Each one is ready to carry your business name.</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {designs.map((x, n) => (
          <button key={x.name} onClick={() => setI(n)} aria-pressed={n === i} className="relative px-4 py-2 font-medium">
            {n === i && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-butter" />}
            <span className="relative">{x.name}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 overflow-hidden rounded-t-2xl border-2 border-ink bg-white">
        <div className="flex gap-1.5 border-b-2 border-ink p-3">
          {[0, 1, 2].map((n) => <span key={n} className="h-3 w-3 rounded-full border border-ink" />)}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={d.name} initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}
            style={{ background: d.bg, color: d.fg }} className="flex min-h-[22rem] flex-col justify-between p-6 md:p-12">
            <strong className="font-display text-xl">{d.name}</strong>
            <p className="my-10 max-w-lg font-display text-4xl md:text-6xl">{d.head}</p>
            <ul className="grid gap-2 sm:grid-cols-3">
              {d.items.map((t) => <li key={t} className="border-t-2 border-current pt-2 font-bold">{t}</li>)}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-b-2xl border-2 border-t-0 border-ink p-5">
        <p className="text-lg">{d.trade}, <strong>{d.price}</strong> once-off</p>
        <a href="#enquire" onClick={() => onChoose(d.name)} className="btn">Ask for this design</a>
      </div>
    </section>
  );
}
