import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import Window from "./Window";
import { email, plans } from "./content";

const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

export default function App() {
  const [want, setWant] = useState("");
  const [status, setStatus] = useState("");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!endpoint) {
      const body = [...data].map(([k, v]) => `${k}: ${v}`).join("\n");
      location.href = `mailto:${email}?subject=Website enquiry&body=${encodeURIComponent(body)}`;
      return setStatus("Your email app should open. Press send there to reach us.");
    }
    setStatus("Sending…");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset(); setWant("");
      setStatus("Sent. We’ll reply within one working day.");
    } catch {
      setStatus(`That didn’t send. Please email ${email} instead.`);
    }
  }

  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#" className="font-display text-2xl">Signwright</a>
        <nav className="flex items-center gap-6 font-medium">
          <a href="#designs" className="hidden sm:block">Designs</a>
          <a href="#prices" className="hidden sm:block">Prices</a>
          <a href="#enquire" className="btn">Start a site</a>
        </nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="text-5xl leading-[1.08] md:text-7xl">Your shopfront, open all night.</h1>
            <p className="mt-6 max-w-lg text-xl">We make websites for small businesses and sell them at a fixed price. Buy one off the shelf or have one made.</p>
            <a href="#designs" className="btn mt-8">See the designs</a>
          </div>
          <div className="mx-auto w-full max-w-xs" aria-hidden>
            <div className="h-2 rounded-full bg-ink" />
            <motion.div style={{ originY: 0 }} initial={{ rotate: 9 }} animate={{ rotate: 0 }} transition={{ type: "spring", stiffness: 45, damping: 3 }} whileHover={{ rotate: -4 }}>
              <div className="flex justify-between px-10"><span className="h-14 w-0.5 bg-ink" /><span className="h-14 w-0.5 bg-ink" /></div>
              <div className="rounded-[2rem] bg-pine p-3 shadow-xl">
                <div className="rounded-3xl border-2 border-butter px-6 py-14 text-center font-display text-butter">
                  <p className="text-6xl">Open</p>
                  <p className="mt-3 text-xl text-white">come on in</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        <div className="bg-sky"><Window onChoose={(n) => setWant(`I’d like the ${n} design.`)} /></div>
        <section id="prices" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-4xl md:text-5xl">What it costs</h2>
          <div className="mt-8 border-t-2 border-ink">
            {plans.map((p) => (
              <div key={p.name} className="grid gap-3 border-b-2 border-ink py-8 md:grid-cols-[1fr_1.4fr_auto]">
                <h3 className="text-2xl">{p.name}</h3>
                <p className="max-w-md text-lg">{p.text}</p>
                <p className="md:text-right"><strong className="block text-xl text-tomato">{p.price}</strong>{p.time}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="enquire" className="bg-butter">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
            <div>
              <h2 className="text-4xl md:text-5xl">Tell us about your shop</h2>
              <p className="mt-4 max-w-md text-lg">A few lines is enough. We’ll reply with a price and a start date.</p>
            </div>
            <form onSubmit={send} className="space-y-4">
              <label className="block font-bold">Your name<input name="name" required className="field mt-1 font-normal" /></label>
              <label className="block font-bold">Email<input name="email" type="email" required className="field mt-1 font-normal" /></label>
              <label className="block font-bold">What do you need?<textarea name="message" required rows={4} value={want} onChange={(e) => setWant(e.target.value)} className="field mt-1 font-normal" /></label>
              <button className="btn">Send enquiry</button>
              <p role="status" className="font-medium">{status}</p>
            </form>
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-6xl px-6 py-8">© {new Date().getFullYear()} Signwright</footer>
    </>
  );
}
