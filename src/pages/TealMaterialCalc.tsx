import { type ReactNode, useMemo, useState } from 'react';
import { Clipboard, Mail, Plus, Printer, Check, Calculator, PackageCheck, TriangleAlert } from 'lucide-react';

const SUPPLIER = {
  name: 'Richards Building Supply — KC Metro',
  email: 'kcorders@richards-supply.com',
  phone: '816-746-0020',
  priceDate: '06/01/2026',
};

const PRICES = {
  shingles: {
    NOR: { name: 'IKO Nordic', sku: 'NOR', perSquare: 138.75 },
    DYN3: { name: 'IKO Dynasty Class 3', sku: 'DYN3', perSquare: 109.75 },
    M25: { name: 'IKO Marathon Plus AR', sku: 'M25', perSquare: 102.75 },
    CAM30: { name: 'IKO Cambridge', sku: 'CAM30', perSquare: 99.75 },
  },
  hipRidge: { name: 'IKO Hip & Ridge 12', sku: 'IKOHR', uom: 'BDL', price: 66.95 },
  starter: { name: 'IKO Leading Edge Plus (starter)', sku: 'IKOLEOPLUS123', uom: 'BDL', price: 51.75 },
  felt: { name: 'Viking Synthetic Underlayment 10 SQ', sku: 'VSSU', uom: 'ROLL', price: 80.25 },
  iceWater: {
    IKOSS: { name: 'IKO StormShield Ice & Water 2 SQ', sku: 'IKOSS', uom: 'ROLL', price: 69.5 },
    AIWP2: { name: 'ALCO Granulated Ice & Water 2 SQ', sku: 'AIWP2', uom: 'ROLL', price: 69.5 },
  },
  dripEdge: {
    RAMSD: { name: "RAM Style D Drip Edge 10'", sku: 'RAMSD', uom: 'PC', price: 9.1 },
    RAM22: { name: 'RAM 2"x2" Drip Edge 10\'', sku: 'RAM22', uom: 'PC', price: 9.1 },
    RAMGA23: { name: 'RAM 3"x2" Gutter Apron 10\'', sku: 'RAMGA23', uom: 'PC', price: 10.1 },
  },
  valley: {
    RAMWV20: { name: 'RAM 20" x 10\' Painted W-Valley', sku: 'RAMWV20', uom: 'PC', price: 31.7 },
    RAMWV24: { name: 'RAM 24" x 10\' Painted W-Valley', sku: 'RAMWV24', uom: 'PC', price: 41.1 },
  },
  pipeBoot: { name: '4-in-1 Color Match Pipe Boot', sku: 'ABOOT4N1', uom: 'EA', price: 14 },
  turtleVent: { name: 'Lomanco 750 Slant Back Alum Vent', sku: 'LOM750', uom: 'EA', price: 22.05 },
  turbine: { name: 'Lomanco 12" Turbine w/ Cap & Base', sku: 'BIB', uom: 'EA', price: 99 },
  ridgeVent: { name: 'Lomanco OR4 4\' Ridge Vent', sku: 'OVRN', uom: 'EA', price: 15.9 },
  nails: { name: '1-1/4" Coil Roofing Nails', sku: 'CN14', uom: 'BOX', price: 49 },
  caulk: { name: 'OSI Quad Roofing Caulk', sku: 'OSIQ', uom: 'TUBE', price: 9.5 },
  paint: { name: 'Spray Paint (color match)', sku: 'PAINT/GC911', uom: 'CAN', price: 10.5 },
  delivery: {
    none: { name: 'No delivery / will call', price: 0 },
    DEL: { name: 'Rooftop Conveyor Delivery', sku: 'DEL', price: 75 },
    KNUCKLE: { name: 'Knuckle Boom Rooftop Delivery', sku: 'KNUCKLE', price: 125 },
  },
};

const NOT_ON_SHEET = {
  stepFlashing: { name: 'Step Flashing', sku: 'STEP', uom: 'PC', price: 1 },
  headwall: { name: "Headwall Flashing 10'", sku: 'HEADWALL', uom: 'PC', price: 13 },
  stormCollar: { name: 'Storm Collar (furnace cap)', sku: 'STORMCOLLAR', uom: 'EA', price: 0 },
  capNails: { name: 'Plastic Cap Nails', sku: 'CAPNAIL', uom: 'BOX', price: 0 },
};

const LABOR = { crew: "Cesar's crew", perSquare: 130 };
const RULES = {
  bundlesPerSquare: 3,
  hipRidgeLfPerBundle: 36.5,
  iceWaterSqPerRoll: 2,
  feltSqPerRoll: 10,
  valleyLfPerPiece: 10,
  stepFlashingPerLf: 12 / 8,
  headwallLfPerPiece: 10,
  dripEdgeLfPerPiece: 10,
  starterLfPerBundle: 123,
  ridgeVentLfPerPiece: 4,
  iceWaterEaveFt: 6,
  iceWaterValleyFt: 3,
  squaresPerCoilBox: 15,
  squaresPerCapNailBox: 17,
  squaresPerCaulk: 10,
};

const BLANK = {
  customer: '', address: '', jobDate: new Date().toISOString().slice(0, 10), color: '', dripColor: '',
  roofSqFt: '', wastePct: '10', ridgeLf: '', hipLf: '', valleyLf: '', eaveLf: '', rakeLf: '', stepLf: '',
  headwallLf: '', iceWaterOverride: '', pipeBoots: '', furnaceCaps: '', turtleVents: '', turbines: '', ridgeVentLf: '', paint: '2',
};

const up = (value: number) => value > 0 ? Math.ceil(value - 1e-9) : 0;
const num = (value: string | number) => {
  const parsed = Number.parseFloat(String(value));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};
const money = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
type FormState = typeof BLANK;
type Item = { name: string; sku: string; uom?: string; qty: number; unitPrice: number; total: number; note: string; missingPrice: boolean };

function Field({ label, hint, value, onChange, type = 'number', step = 'any', placeholder }: {
  label: string; hint?: string; value: string; onChange: (value: string) => void; type?: string; step?: string; placeholder?: string;
}) {
  return (
    <label className="grid grid-cols-[minmax(0,1fr)_minmax(120px,0.9fr)] items-center gap-3 py-2.5">
      <span className="min-w-0 text-sm font-medium text-charcoal">
        {label}
        {hint && <span className="mt-0.5 block text-xs font-normal leading-snug text-on-surface-variant">{hint}</span>}
      </span>
      <input
        className="min-w-0 rounded border border-surface-variant bg-white px-3 py-2 text-sm text-charcoal outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
        type={type} step={step} min={type === 'number' ? 0 : undefined}
        inputMode={type === 'number' ? 'decimal' : undefined} value={value} placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function Select({ label, value, onChange, options }: {
  label: string; value: string; onChange: (value: string) => void; options: [string, string][];
}) {
  return (
    <label className="grid grid-cols-[minmax(0,1fr)_minmax(120px,0.9fr)] items-center gap-3 py-2.5">
      <span className="text-sm font-medium text-charcoal">{label}</span>
      <select className="min-w-0 rounded border border-surface-variant bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
    </label>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-surface-variant px-5 py-5 first:border-t-0 sm:px-6">
      <h2 className="mb-2 text-xs font-extrabold uppercase tracking-widest text-primary">{title}</h2>
      {children}
    </section>
  );
}

export default function TealMaterialCalc() {
  const [f, setF] = useState<FormState>(BLANK);
  const [shingle, setShingle] = useState('NOR');
  const [iwSku, setIwSku] = useState('IKOSS');
  const [dripSku, setDripSku] = useState('RAMSD');
  const [valleySku, setValleySku] = useState('RAMWV20');
  const [delivery, setDelivery] = useState('DEL');
  const [taxPct, setTaxPct] = useState('8.975');
  const [laborRate, setLaborRate] = useState(String(LABOR.perSquare));
  const [extraPrices, setExtraPrices] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(NOT_ON_SHEET).map(([key, value]) => [key, String(value.price)])),
  );
  const [copied, setCopied] = useState(false);
  const set = (key: keyof FormState) => (value: string) => setF((previous) => ({ ...previous, [key]: value }));

  const calc = useMemo(() => {
    const roofSq = num(f.roofSqFt) / 100;
    const waste = num(f.wastePct) / 100;
    const sqWithWaste = roofSq * (1 + waste);
    const shingleBundles = up(sqWithWaste * RULES.bundlesPerSquare);
    const perimeter = num(f.eaveLf) + num(f.rakeLf);
    const color = f.color ? ` — ${f.color}` : '';
    const dripColor = f.dripColor || f.color;
    const selectedShingle = PRICES.shingles[shingle as keyof typeof PRICES.shingles];
    const lines: Item[] = [];
    const add = (item: { name: string; sku: string; uom?: string }, qty: number, unitPrice: number, note: string, missingPrice = false) => {
      if (qty > 0) lines.push({ ...item, qty, unitPrice, total: qty * unitPrice, note, missingPrice });
    };

    add({ name: selectedShingle.name + color, sku: selectedShingle.sku }, shingleBundles, selectedShingle.perSquare / 3,
      `${roofSq.toFixed(2)} SQ + ${num(f.wastePct)}% waste = ${(shingleBundles / 3).toFixed(2)} SQ`);
    const hr = num(f.hipLf) + num(f.ridgeLf);
    add({ ...PRICES.hipRidge, name: PRICES.hipRidge.name + color }, up(hr / RULES.hipRidgeLfPerBundle), PRICES.hipRidge.price,
      `(${num(f.hipLf)} hip + ${num(f.ridgeLf)} ridge) ÷ 36.5`);
    add(PRICES.starter, up(perimeter / RULES.starterLfPerBundle), PRICES.starter.price,
      `(${num(f.eaveLf)} eave + ${num(f.rakeLf)} rake) ÷ 123`);
    add(PRICES.felt, up(roofSq / RULES.feltSqPerRoll), PRICES.felt.price, `${roofSq.toFixed(2)} SQ ÷ 10`);

    const iwAuto = num(f.eaveLf) * RULES.iceWaterEaveFt + num(f.valleyLf) * RULES.iceWaterValleyFt;
    const iwSqFt = num(f.iceWaterOverride) || iwAuto;
    const selectedIceWater = PRICES.iceWater[iwSku as keyof typeof PRICES.iceWater];
    add(selectedIceWater, up((iwSqFt / 100) / RULES.iceWaterSqPerRoll), selectedIceWater.price,
      num(f.iceWaterOverride) ? `${iwSqFt} sq ft (manual) ÷ 200`
        : `(${num(f.eaveLf)} eave × 6 + ${num(f.valleyLf)} valley × 3) = ${iwSqFt} sq ft ÷ 200`);

    const drip = PRICES.dripEdge[dripSku as keyof typeof PRICES.dripEdge];
    add({ ...drip, name: drip.name + (dripColor ? ` — ${dripColor}` : '') }, up(perimeter / RULES.dripEdgeLfPerPiece), drip.price, `${perimeter} LF ÷ 10`);
    const valley = PRICES.valley[valleySku as keyof typeof PRICES.valley];
    add(valley, up(num(f.valleyLf) / RULES.valleyLfPerPiece), valley.price, `${num(f.valleyLf)} LF ÷ 10`);

    const stepPrice = num(extraPrices.stepFlashing);
    const hasRidgeVent = num(f.ridgeVentLf) > 0;
    add(NOT_ON_SHEET.stepFlashing, up(num(f.stepLf) * RULES.stepFlashingPerLf), stepPrice, `${num(f.stepLf)} LF × 12 ÷ 8`, stepPrice === 0);
    const headwallPrice = num(extraPrices.headwall);
    add(NOT_ON_SHEET.headwall, up(num(f.headwallLf) / RULES.headwallLfPerPiece), headwallPrice, `${num(f.headwallLf)} LF ÷ 10`, headwallPrice === 0);
    add(PRICES.pipeBoot, up(num(f.pipeBoots)), PRICES.pipeBoot.price, 'count');
    const collarPrice = num(extraPrices.stormCollar);
    add(NOT_ON_SHEET.stormCollar, up(num(f.furnaceCaps)), collarPrice, 'count', collarPrice === 0);
    if (!hasRidgeVent) add(PRICES.turtleVent, up(num(f.turtleVents)), PRICES.turtleVent.price, 'count');
    add(PRICES.turbine, up(num(f.turbines)), PRICES.turbine.price, 'count');
    add(PRICES.ridgeVent, up(num(f.ridgeVentLf) / RULES.ridgeVentLfPerPiece), PRICES.ridgeVent.price, `${num(f.ridgeVentLf)} LF ÷ 4`);

    add(PRICES.nails, up(sqWithWaste / RULES.squaresPerCoilBox), PRICES.nails.price, `${sqWithWaste.toFixed(2)} SQ ÷ 15`);
    const capNailPrice = num(extraPrices.capNails);
    add(NOT_ON_SHEET.capNails, up(roofSq / RULES.squaresPerCapNailBox), capNailPrice, `${roofSq.toFixed(2)} SQ ÷ 17`, capNailPrice === 0);
    add(PRICES.caulk, up(roofSq / RULES.squaresPerCaulk), PRICES.caulk.price, `${roofSq.toFixed(2)} SQ ÷ 10`);
    if (roofSq > 0) add({ ...PRICES.paint, name: PRICES.paint.name + (f.color ? ` — ${f.color}` : '') }, up(num(f.paint)), PRICES.paint.price, 'per job');

    const materials = lines.reduce((sum, line) => sum + line.total, 0);
    const selectedDelivery = delivery as keyof typeof PRICES.delivery;
    const del = lines.length ? PRICES.delivery[selectedDelivery] : PRICES.delivery.none;
    const tax = materials * (num(taxPct) / 100);
    const total = materials + tax + del.price;
    const laborSquares = shingleBundles / RULES.bundlesPerSquare;
    const labor = laborSquares * num(laborRate);
    return {
      laborSquares, labor, jobCost: total + labor, lines, roofSq, sqWithWaste, shingleBundles,
      materials, del, tax, total, iwAuto, hasRidgeVent,
      droppedTurtles: hasRidgeVent && num(f.turtleVents) > 0,
      missing: lines.some((line) => line.missingPrice),
    };
  }, [f, shingle, iwSku, dripSku, valleySku, delivery, taxPct, extraPrices, laborRate]);

  const orderText = useMemo(() => {
    const lines = [
      'TEAL ROOFING — MATERIAL ORDER',
      `Customer: ${f.customer || '-'}`,
      `Job address / ship to: ${f.address || '-'}`,
      `Delivery date: ${f.jobDate || '-'}`,
      `Delivery: ${calc.del.name}`,
      `Shingle color: ${f.color || '-'}   Drip edge color: ${f.dripColor || f.color || '-'}`,
      '',
      'QTY  UOM   SKU            ITEM',
      ...calc.lines.map((line) => `${String(line.qty).padEnd(4)} ${String(line.uom || '').padEnd(5)} ${String(line.sku).padEnd(14)} ${line.name}`),
      '',
      `Roof: ${calc.roofSq.toFixed(2)} SQ (${(calc.shingleBundles / 3).toFixed(2)} SQ ordered w/ waste)`,
      '',
      'Thank you — Teal Roofing',
    ];
    return lines.join('\n');
  }, [f, calc]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Copy the order:', orderText);
    }
  };
  const mailto = `mailto:${SUPPLIER.email}?subject=${encodeURIComponent(`Teal Roofing Order — ${f.customer || 'Job'} — ${f.address || ''}`)}&body=${encodeURIComponent(orderText)}`;
  const newJob = () => {
    setF({ ...BLANK, jobDate: new Date().toISOString().slice(0, 10) });
    setCopied(false);
  };

  const inputCard = 'overflow-hidden rounded-lg border border-surface-variant bg-white shadow-sm';
  const button = 'inline-flex min-h-10 items-center justify-center gap-2 rounded px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2';

  return (
    <div className="min-h-screen bg-background pb-16 pt-24 text-charcoal sm:pt-28 print:bg-white print:pt-4">
      <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-8 xl:px-10">
        <header className="mb-7 overflow-hidden rounded-lg bg-primary text-white shadow-sm">
          <div className="grid gap-6 px-5 py-6 sm:px-8 sm:py-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/75"><Calculator size={15} /> Operations tool</p>
              <h1 className="max-w-3xl text-2xl font-extrabold leading-tight sm:text-3xl">Roofing material order</h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85">Build a supplier-ready takeoff and job-cost estimate from roof measurements.</p>
            </div>
            <div className="border-t border-white/20 pt-4 text-sm md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <p className="font-bold">{SUPPLIER.name}</p>
              <p className="mt-1 text-white/80">Pricing effective {SUPPLIER.priceDate}</p>
              <a className="mt-1 inline-block text-white underline decoration-white/50 underline-offset-2 hover:decoration-white" href={`mailto:${SUPPLIER.email}`}>{SUPPLIER.email}</a>
              <p className="text-white/80">{SUPPLIER.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 border-t border-white/15 bg-primary-container/60 px-5 py-2.5 text-xs font-medium text-white/90 sm:px-8">
            <PackageCheck size={15} /> Material quantities update as measurements change
          </div>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(520px,0.95fr)] 2xl:gap-8">
          <div className="space-y-6">
            <div className={inputCard}>
              <Section title="Job details">
                <Field label="Customer" type="text" value={f.customer} onChange={set('customer')} placeholder="Customer name" />
                <Field label="Job address" type="text" value={f.address} onChange={set('address')} placeholder="Ship-to address" />
                <Field label="Delivery date" type="date" value={f.jobDate} onChange={set('jobDate')} />
                <Select label="Shingle" value={shingle} onChange={setShingle} options={Object.entries(PRICES.shingles).map(([key, value]) => [key, `${value.name} (${money(value.perSquare)}/SQ)`])} />
                <Field label="Shingle color" type="text" value={f.color} onChange={set('color')} placeholder="e.g. Charcoal Grey" />
                <Field label="Drip edge color" hint="Leave blank to match shingle" type="text" value={f.dripColor} onChange={set('dripColor')} />
                <Select label="Delivery" value={delivery} onChange={setDelivery} options={Object.entries(PRICES.delivery).map(([key, value]) => [key, `${value.name}${value.price ? ` (${money(value.price)})` : ''}`])} />
              </Section>
              <Section title="Roof measurements">
                <Field label="Roof area (sq ft)" hint="Total roof area, before waste" value={f.roofSqFt} onChange={set('roofSqFt')} placeholder="0" />
                <Field label="Waste %" hint="Use EagleView suggested waste" value={f.wastePct} onChange={set('wastePct')} />
                <div className="grid gap-x-5 sm:grid-cols-2">
                  <Field label="Ridges (LF)" value={f.ridgeLf} onChange={set('ridgeLf')} />
                  <Field label="Hips (LF)" value={f.hipLf} onChange={set('hipLf')} />
                  <Field label="Valleys (LF)" value={f.valleyLf} onChange={set('valleyLf')} />
                  <Field label="Eaves (LF)" value={f.eaveLf} onChange={set('eaveLf')} />
                  <Field label="Rakes (LF)" value={f.rakeLf} onChange={set('rakeLf')} />
                  <Field label="Step flashing (LF)" value={f.stepLf} onChange={set('stepLf')} />
                  <Field label="Headwall flashing (LF)" value={f.headwallLf} onChange={set('headwallLf')} />
                </div>
                <Field label="Ice & water override (sq ft)" hint={`Auto-calculated: eaves × 6 + valleys × 3 = ${calc.iwAuto} sq ft`} value={f.iceWaterOverride} onChange={set('iceWaterOverride')} placeholder="Leave blank for auto" />
              </Section>
              <Section title="Vents & penetrations">
                <div className="grid gap-x-5 sm:grid-cols-2">
                  <Field label="Pipe boots" value={f.pipeBoots} onChange={set('pipeBoots')} />
                  <Field label="Furnace caps" value={f.furnaceCaps} onChange={set('furnaceCaps')} />
                  <Field label="Turtle vents" hint={calc.droppedTurtles ? 'Not included while ridge vent is entered' : undefined} value={f.turtleVents} onChange={set('turtleVents')} />
                  <Field label="Turbines" value={f.turbines} onChange={set('turbines')} />
                  <Field label="Ridge vent (LF)" hint="Any ridge vent drops turtle vents" value={f.ridgeVentLf} onChange={set('ridgeVentLf')} />
                  <Field label="Spray paint cans" value={f.paint} onChange={set('paint')} />
                </div>
              </Section>
              <Section title="Product choices & costs">
                <Select label="Ice & water" value={iwSku} onChange={setIwSku} options={Object.entries(PRICES.iceWater).map(([key, value]) => [key, value.name])} />
                <Select label="Drip edge" value={dripSku} onChange={setDripSku} options={Object.entries(PRICES.dripEdge).map(([key, value]) => [key, value.name])} />
                <Select label="Valley metal" value={valleySku} onChange={setValleySku} options={Object.entries(PRICES.valley).map(([key, value]) => [key, value.name])} />
                <Field label="Sales tax %" hint="KC, MO combined rate" value={taxPct} onChange={setTaxPct} />
                <Field label={`${LABOR.crew} ($/SQ)`} hint="Labor based on shingle bundles ÷ 3" value={laborRate} onChange={setLaborRate} />
                <details className="mt-3 border-t border-surface-variant pt-3">
                  <summary className="cursor-pointer py-2 text-sm font-bold text-charcoal marker:text-primary">Prices not on supplier sheet</summary>
                  <p className="mb-2 text-xs leading-relaxed text-on-surface-variant">Set current prices here. Zero-priced items appear as needing a price when ordered.</p>
                  {Object.entries(NOT_ON_SHEET).map(([key, value]) => (
                    <div key={key}><Field label={`${value.name} ($/${value.uom})`} value={extraPrices[key]} onChange={(next) => setExtraPrices((previous) => ({ ...previous, [key]: next }))} /></div>
                  ))}
                </details>
              </Section>
            </div>
          </div>

          <section id="teal-calc-order" className={`${inputCard} lg:sticky lg:top-24`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-variant px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-primary">Live estimate</p>
                <h2 className="mt-1 text-xl font-extrabold text-charcoal">{f.customer || 'Work order'}</h2>
                {f.address && <p className="mt-0.5 text-sm text-on-surface-variant">{f.address}</p>}
              </div>
              <span className="rounded bg-secondary-container px-2.5 py-1 text-xs font-bold text-primary-container">{calc.shingleBundles} bundles</span>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-surface-dim px-5 py-4 sm:px-6">
              <div><p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Roof area</p><p className="mt-1 text-lg font-extrabold">{calc.roofSq.toFixed(2)} <span className="text-xs font-semibold">SQ</span></p></div>
              <div><p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">With waste</p><p className="mt-1 text-lg font-extrabold">{(calc.shingleBundles / 3).toFixed(2)} <span className="text-xs font-semibold">SQ</span></p></div>
            </div>

            {calc.lines.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <Calculator className="mx-auto text-primary/60" size={30} />
                <p className="mt-3 font-bold">Your takeoff will appear here</p>
                <p className="mt-1 text-sm text-on-surface-variant">Enter roof area or measurements to start building the order.</p>
              </div>
            ) : (
              <>
                <div className="max-h-[62vh] overflow-auto">
                  <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                    <thead className="sticky top-0 bg-white text-[10px] uppercase tracking-wide text-on-surface-variant shadow-[0_1px_0_#e5d9c4]">
                      <tr><th className="px-3 py-2.5 text-right">Qty</th><th className="px-2 py-2.5">UOM</th><th className="px-2 py-2.5">SKU / Item</th><th className="px-2 py-2.5 text-right">Unit</th><th className="px-3 py-2.5 text-right">Total</th></tr>
                    </thead>
                    <tbody>
                      {calc.lines.map((line, index) => (
                        <tr key={`${line.sku}-${index}`} className="border-b border-surface-variant/70 align-top last:border-0">
                          <td className="px-3 py-2.5 text-right font-bold tabular-nums">{line.qty}</td>
                          <td className="px-2 py-2.5 text-on-surface-variant">{line.uom}</td>
                          <td className="max-w-[210px] px-2 py-2.5"><p className="font-semibold text-charcoal">{line.name}</p><p className="mt-0.5 text-[10px] text-on-surface-variant">{line.sku} · {line.note}</p></td>
                          <td className="whitespace-nowrap px-2 py-2.5 text-right">{line.missingPrice ? <span className="font-bold text-amber-700">PRICE NEEDED</span> : money(line.unitPrice)}</td>
                          <td className="whitespace-nowrap px-3 py-2.5 text-right font-semibold tabular-nums">{money(line.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="space-y-2 border-t border-surface-variant px-5 py-4 sm:px-6">
                  <TotalRow label="Materials" value={money(calc.materials)} />
                  <TotalRow label={`Sales tax (${num(taxPct)}%)`} value={money(calc.tax)} />
                  <TotalRow label={calc.del.name} value={money(calc.del.price)} />
                  <TotalRow label="Material order total" value={money(calc.total)} strong />
                  <TotalRow label={`Labor · ${calc.laborSquares.toFixed(2)} SQ × ${money(num(laborRate))}`} value={money(calc.labor)} />
                  <div className="mt-2 flex items-baseline justify-between gap-3 border-t-2 border-primary pt-3 text-primary-container">
                    <span className="font-extrabold">Total job cost</span><span className="text-2xl font-black tabular-nums">{money(calc.jobCost)}</span>
                  </div>
                  {calc.roofSq > 0 && <TotalRow label="Job cost per roof SQ" value={money(calc.jobCost / calc.roofSq)} muted />}
                  {calc.missing && <p className="mt-3 flex gap-2 rounded border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900"><TriangleAlert size={16} className="shrink-0" /> Some items need a price. The total excludes those unpriced items.</p>}
                </div>
              </>
            )}

            <div className="flex flex-wrap gap-2 border-t border-surface-variant bg-surface-dim px-5 py-4 sm:px-6 print:hidden">
              <button type="button" className={`${button} bg-primary text-white hover:bg-primary-container`} onClick={copy}>
                {copied ? <Check size={16} /> : <Clipboard size={16} />}{copied ? 'Copied' : 'Copy order'}
              </button>
              <a className={`${button} border border-primary bg-white text-primary hover:bg-secondary-container`} href={mailto}><Mail size={16} />Email supplier</a>
              <button type="button" className={`${button} border border-surface-variant bg-white text-charcoal hover:bg-surface-dim`} onClick={() => window.print()}><Printer size={16} />Print</button>
              <button type="button" className={`${button} ml-auto border border-surface-variant bg-transparent text-on-surface-variant hover:bg-white`} onClick={newJob}><Plus size={16} />New job</button>
            </div>
          </section>
        </div>
      </div>
      <style>{`@media print { body * { visibility: hidden; } #teal-calc-order, #teal-calc-order * { visibility: visible; } #teal-calc-order { position: absolute !important; inset: 0 auto auto 0; width: 100%; max-height: none; border: 0; box-shadow: none; } #teal-calc-order .max-h-\\[62vh\\] { max-height: none; overflow: visible; } }`}</style>
    </div>
  );
}

function TotalRow({ label, value, strong = false, muted = false }: { label: string; value: string; strong?: boolean; muted?: boolean }) {
  return <div className={`flex justify-between gap-3 text-sm ${strong ? 'border-t border-surface-variant pt-2 font-bold' : ''} ${muted ? 'text-xs text-on-surface-variant' : ''}`}><span>{label}</span><span className="shrink-0 tabular-nums">{value}</span></div>;
}