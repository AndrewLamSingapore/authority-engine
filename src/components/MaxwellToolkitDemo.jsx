import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Code2, GitBranch, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const REPOSITORY_URL = 'https://github.com/AndrewLamSingapore/maxwell-operations-toolkit';

// These teaching assumptions mirror config/demo_policy.json in the Python project.
// They are invented examples, NOT Maxwell commercial rates or measured productivity.
const DEMO = Object.freeze({
  cartonsPerWorkerHour: 70,
  setupWorkerHours: 0.75,
  additionalSkuFactor: 0.01,
  specialHandlingMultiplier: 1.25,
  hourIncrement: 0.5,
});

function readWholeNumber(value, limit) {
  if (!/^\d+$/.test(String(value))) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= 1 && parsed <= limit ? parsed : null;
}

function DemoInput({ id, label, value, max, onChange }) {
  return (
    <label htmlFor={id} className="grid gap-2 text-sm font-semibold text-slate-300">
      {label}
      <input
        id={id}
        type="number"
        min="1"
        max={max}
        step="1"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-300/70 focus:ring-2 focus:ring-emerald-300/20"
      />
    </label>
  );
}

export default function MaxwellToolkitDemo() {
  const [operation, setOperation] = useState('unstuff');
  const [size, setSize] = useState('40ft');
  const [cartons, setCartons] = useState('800');
  const [skus, setSkus] = useState('20');
  const [crew, setCrew] = useState('4');
  const [specialHandling, setSpecialHandling] = useState(false);

  const result = useMemo(() => {
    const cartonCount = readWholeNumber(cartons, 100000);
    const skuCount = readWholeNumber(skus, 100000);
    const crewCount = readWholeNumber(crew, 100);
    if (!cartonCount || !skuCount || !crewCount || skuCount > cartonCount) return null;

    const skuFactor = 1 + (skuCount - 1) * DEMO.additionalSkuFactor;
    const handlingFactor = specialHandling ? DEMO.specialHandlingMultiplier : 1;
    const workerHours = DEMO.setupWorkerHours + (cartonCount / DEMO.cartonsPerWorkerHour) * skuFactor * handlingFactor;
    const plannedHoursPerWorker = Math.ceil((workerHours / crewCount) / DEMO.hourIncrement) * DEMO.hourIncrement;

    return {
      workerHours: workerHours.toFixed(1),
      hoursPerWorker: plannedHoursPerWorker.toFixed(1),
      billableWorkerHours: (plannedHoursPerWorker * crewCount).toFixed(1),
    };
  }, [cartons, skus, crew, specialHandling]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.07]" aria-labelledby="maxwell-toolkit-heading">
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="eyebrow">Maxwell Operations Toolkit · Milestone 1</div>
          <h2 id="maxwell-toolkit-heading" className="mt-4 text-4xl sm:text-5xl font-black tracking-[-0.04em] text-white">Learning Python. Building practical tools.</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">Our first open-source learning prototype turns container job inputs into an explainable workload estimate. Explore a browser demonstration here, or review the full Python code and tests on GitHub.</p>
        </div>
        <a href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer" className="ghost-button inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold">
          <GitBranch className="h-5 w-5" aria-hidden="true" /> View Python project <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <div className="signal-card rounded-[2rem] p-6 sm:p-8">
          <div className="flex items-center gap-3 text-emerald-200"><Calculator className="h-6 w-6" aria-hidden="true" /><h3 className="text-xl font-bold">Try the workload demonstration</h3></div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <label htmlFor="toolkit-operation" className="grid gap-2 text-sm font-semibold text-slate-300">
              Operation
              <select id="toolkit-operation" value={operation} onChange={(event) => setOperation(event.target.value)} className="rounded-xl border border-white/15 bg-[#0e1a16] px-4 py-3 text-base text-white focus:border-emerald-300/70">
                <option value="stuff">Stuffing</option><option value="unstuff">Unstuffing</option>
              </select>
            </label>
            <label htmlFor="toolkit-size" className="grid gap-2 text-sm font-semibold text-slate-300">
              Container size
              <select id="toolkit-size" value={size} onChange={(event) => setSize(event.target.value)} className="rounded-xl border border-white/15 bg-[#0e1a16] px-4 py-3 text-base text-white focus:border-emerald-300/70">
                <option value="20ft">20ft</option><option value="40ft">40ft</option>
              </select>
            </label>
            <DemoInput id="toolkit-cartons" label="Cartons" value={cartons} max="100000" onChange={setCartons} />
            <DemoInput id="toolkit-skus" label="Distinct SKUs" value={skus} max="100000" onChange={setSkus} />
            <DemoInput id="toolkit-crew" label="Crew members" value={crew} max="100" onChange={setCrew} />
            <label className="flex items-center gap-3 self-end rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3.5 text-sm font-semibold text-slate-300">
              <input type="checkbox" checked={specialHandling} onChange={(event) => setSpecialHandling(event.target.checked)} className="h-5 w-5 accent-emerald-400" />
              Special handling example
            </label>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-slate-500">Use positive whole numbers: 1–100,000 cartons/SKUs and 1–100 crew members. SKU count must not exceed carton count.</p>
        </div>

        <div className="rounded-[2rem] border border-emerald-300/20 bg-gradient-to-br from-emerald-400/[0.1] to-[#07100e] p-6 sm:p-8" aria-live="polite">
          <div className="flex items-center gap-3 text-amber-300"><Code2 className="h-6 w-6" aria-hidden="true" /><h3 className="text-xl font-bold">Illustrative result</h3></div>
          <p className="mt-4 text-sm text-slate-400">{operation === 'stuff' ? 'Stuffing' : 'Unstuffing'} · {size} · invented throughput assumptions</p>
          {result ? (
            <div className="mt-8 space-y-5">
              <div><div className="text-xs font-bold uppercase tracking-[.15em] text-slate-400">Estimated total worker-hours</div><div className="mt-1 text-5xl font-black text-white">{result.workerHours}</div></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-black/20 p-4"><div className="text-2xl font-bold text-emerald-200">{result.hoursPerWorker}</div><div className="mt-1 text-xs text-slate-400">Planned hours per worker</div></div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-4"><div className="text-2xl font-bold text-emerald-200">{result.billableWorkerHours}</div><div className="mt-1 text-xs text-slate-400">Rounded crew hours</div></div>
              </div>
            </div>
          ) : <p className="mt-8 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-5 text-sm text-amber-200">Enter valid quantities to calculate the example workload. SKU count cannot exceed carton count.</p>}
          <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-6"><ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" /><p className="text-xs leading-relaxed text-slate-300">Teaching demonstration only. This model uses invented productivity assumptions and does not calculate actual Maxwell prices, job commitments or quotations. Inputs stay in your browser.</p></div>
          <Link to="/contact?source=maxwell-toolkit" className="mt-6 premium-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold">Request an actual service quotation <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
