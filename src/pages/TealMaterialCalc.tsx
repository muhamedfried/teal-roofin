import { type ReactNode, useMemo, useState } from 'react';
import { Clipboard, Mail, Plus, Download, Check, Calculator, PackageCheck, TriangleAlert, ChevronDown, FileText } from 'lucide-react';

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
const GUTTER_PRICES = {
  '5': { removal: 1, gutterInstall: 6.25, downspoutInstall: 5.5, elbows: 5.95, miters: 5.5, endCaps: 5.5 },
  '6': { removal: 1, gutterInstall: 7.25, downspoutInstall: 6.5, elbows: 6.5, miters: 6.5, endCaps: 6.5 },
};
type GutterSize = keyof typeof GUTTER_PRICES;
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
const STEEP_FEES = [
  { pitch: '7/12', rate: 10, field: 'pitch7Squares' },
  { pitch: '8/12', rate: 20, field: 'pitch8Squares' },
  { pitch: '9/12', rate: 30, field: 'pitch9Squares' },
  { pitch: '10/12', rate: 40, field: 'pitch10Squares' },
  { pitch: '11/12', rate: 50, field: 'pitch11Squares' },
  { pitch: '12/12', rate: 60, field: 'pitch12Squares' },
] as const;

const EMPTY_FORM = {
  customer: '', address: '', jobDate: new Date().toISOString().slice(0, 10), color: '', dripColor: '',
  roofSquares: '', wastePct: '10', ridgeLf: '', hipLf: '', valleyLf: '', eaveLf: '', rakeLf: '', stepLf: '',
  headwallLf: '', iceWaterOverride: '', pipeBoots: '', furnaceCaps: '', turtleVents: '', turbines: '', ridgeVentLf: '',
  pitch7Squares: '', pitch8Squares: '', pitch9Squares: '', pitch10Squares: '', pitch11Squares: '', pitch12Squares: '',
  gutterRemovalLf: '', gutterLf: '', downspoutFt: '', gutterElbows: '', gutterMiters: '', gutterEndCaps: '',
};
const BLANK = EMPTY_FORM;
const DEFAULT_SCOPE_NOTES = [
  'Remove existing shingles down to deck.',
  'Re-nail any loose wood. If bad or rotten wood is discovered, it will be replaced at a price of $100 per sheet.',
  'Install 3” of IKO ice and water shield at all eaves, rakes, and valleys.',
  'Install TopShield Biofelt 30 synthetic underlayment to keep roof dry.',
  'Install IKO Leading Starter Strip Shingles along all eaves, rake edges, and valleys.',
  'Install IKO Nordic Class 4 Shingles per specifications using 1 1/4” roofing nails.',
  'Install IKO Hip & Ridge Class 4 Shingles.',
  'Install new ridge vent.',
  'Install new pipe and chimney flashings.',
  'Clean up all job-related debris.',
  'Provide a 5-year workmanship warranty.',
  'Our crews are licensed and insured.',
  'Crews will maintain safety requirements throughout the construction process.',
].join('\n');

const up = (value: number) => value > 0 ? Math.ceil(value - 1e-9) : 0;
const num = (value: string | number) => {
  const parsed = Number.parseFloat(String(value));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};
const roundMoney = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const money = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
type FormState = typeof BLANK;
type Item = { name: string; sku: string; uom?: string; qty: number; unitPrice: number; total: number; sellUnitPrice: number; sellTotal: number; note: string; missingPrice: boolean };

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
  const [gutterSize, setGutterSize] = useState<GutterSize>('5');
  const [iwSku, setIwSku] = useState('IKOSS');
  const [dripSku, setDripSku] = useState('RAMSD');
  const [valleySku, setValleySku] = useState('RAMWV20');
  const [delivery, setDelivery] = useState('DEL');
  const [taxPct, setTaxPct] = useState('8.975');
  const [profitMarginPct, setProfitMarginPct] = useState('50');
  const [laborRate, setLaborRate] = useState(String(LABOR.perSquare));
  const [extraPrices, setExtraPrices] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(NOT_ON_SHEET).map(([key, value]) => [key, String(value.price)])),
  );
  const [copied, setCopied] = useState(false);
  const [scopeNotes, setScopeNotes] = useState(DEFAULT_SCOPE_NOTES);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfError, setPdfError] = useState('');
  const set = (key: keyof FormState) => (value: string) => setF((previous) => ({ ...previous, [key]: value }));

  const calc = useMemo(() => {
    const roofSq = num(f.roofSquares);
    const waste = num(f.wastePct) / 100;
    const sqWithWaste = roofSq * (1 + waste);
    const shingleBundles = up(sqWithWaste * RULES.bundlesPerSquare);
    const steepSections = STEEP_FEES.map(({ pitch, rate, field }) => ({
      pitch,
      rate,
      squares: num(f[field]),
      total: roundMoney(num(f[field]) * rate),
    })).filter((section) => section.squares > 0);
    const steepFeeTotal = roundMoney(steepSections.reduce((sum, section) => sum + section.total, 0));
    const perimeter = num(f.eaveLf) + num(f.rakeLf);
    const color = f.color ? ` — ${f.color}` : '';
    const dripColor = f.dripColor || f.color;
    const marginPercent = Math.min(Math.max(num(profitMarginPct), 0), 90);
    const sellPriceFactor = 1 / (1 - marginPercent / 100);
    const selectedGutterPrices = GUTTER_PRICES[gutterSize];
    const gutterSections = [
      { name: 'Removal of Existing Gutters', quantity: num(f.gutterRemovalLf), unit: 'LF', rate: selectedGutterPrices.removal },
      { name: `Installation of ${gutterSize}" Aluminum Seamless Gutters`, quantity: num(f.gutterLf), unit: 'LF', rate: selectedGutterPrices.gutterInstall },
      { name: `Installation of ${gutterSize === '5' ? '2x3' : '3x4'} Downspout`, quantity: num(f.downspoutFt), unit: 'FT', rate: selectedGutterPrices.downspoutInstall },
      { name: 'A/B Elbows', quantity: num(f.gutterElbows), unit: 'EA', rate: selectedGutterPrices.elbows },
      { name: 'Inside/Outside Miter', quantity: num(f.gutterMiters), unit: 'EA', rate: selectedGutterPrices.miters },
      { name: 'End Caps', quantity: num(f.gutterEndCaps), unit: 'EA', rate: selectedGutterPrices.endCaps },
    ].filter((section) => section.quantity > 0).map((section) => {
      const cost = roundMoney(section.quantity * section.rate);
      return {
        ...section,
        cost,
        sellTotal: roundMoney(cost * sellPriceFactor),
      };
    });
    const selectedShingle = PRICES.shingles[shingle as keyof typeof PRICES.shingles];
    const calculatedCostLines: Omit<Item, 'sellUnitPrice' | 'sellTotal'>[] = [];
    const add = (item: { name: string; sku: string; uom?: string }, qty: number, unitPrice: number, note: string, missingPrice = false) => {
      if (qty > 0) {
        const roundedUnitPrice = roundMoney(unitPrice);
        calculatedCostLines.push({ ...item, qty, unitPrice: roundedUnitPrice, total: roundMoney(qty * roundedUnitPrice), note, missingPrice });
      }
    };

    add({ name: selectedShingle.name + color, sku: selectedShingle.sku }, shingleBundles, selectedShingle.perSquare / RULES.bundlesPerSquare,
      `${RULES.bundlesPerSquare} bundles/SQ × ${roofSq.toFixed(2)} SQ + ${num(f.wastePct)}% waste = ${shingleBundles} bundles`);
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

    const gutterCost = roundMoney(gutterSections.reduce((sum, section) => sum + section.cost, 0));
    const gutterSellTotal = roundMoney(gutterSections.reduce((sum, section) => sum + section.sellTotal, 0));
    const materialCost = roundMoney(calculatedCostLines.reduce((sum, line) => sum + line.total, 0));
    const lines: Item[] = calculatedCostLines.map((line) => ({
      ...line,
      sellUnitPrice: roundMoney(line.unitPrice * sellPriceFactor),
      sellTotal: roundMoney(line.total * sellPriceFactor),
    }));
    const materials = roundMoney(lines.reduce((sum, line) => sum + line.sellTotal, 0));
    const selectedDelivery = delivery as keyof typeof PRICES.delivery;
    const del = lines.length ? PRICES.delivery[selectedDelivery] : PRICES.delivery.none;
    const tax = roundMoney((materials + gutterSellTotal) * (num(taxPct) / 100));
    const deliveryPrice = roundMoney(del.price * sellPriceFactor);
    const laborSquares = shingleBundles / RULES.bundlesPerSquare;
    const laborCost = roundMoney(laborSquares * num(laborRate));
    const labor = roundMoney(laborCost * sellPriceFactor);
    const estimateSubtotal = roundMoney(materials + gutterSellTotal + tax + deliveryPrice);
    return {
      laborSquares, labor, laborCost, gutterSections, gutterCost, gutterSellTotal,
      steepSections, steepFeeTotal, jobCost: roundMoney(estimateSubtotal + labor + steepFeeTotal), lines, roofSq, sqWithWaste, shingleBundles,
      materialCost, materials, del, deliveryPrice, tax, total: estimateSubtotal, marginPercent,
      grossProfit: roundMoney(materials + gutterSellTotal + deliveryPrice + labor + steepFeeTotal - materialCost - gutterCost - del.price - laborCost),
      iwAuto, hasRidgeVent,
      droppedTurtles: hasRidgeVent && num(f.turtleVents) > 0,
      missing: lines.some((line) => line.missingPrice),
    };
  }, [f, shingle, gutterSize, iwSku, dripSku, valleySku, delivery, taxPct, profitMarginPct, extraPrices, laborRate]);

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
      `Roof: ${calc.roofSq.toFixed(2)} SQ (${(calc.shingleBundles / RULES.bundlesPerSquare).toFixed(2)} SQ ordered w/ waste; ${calc.shingleBundles} bundles)`,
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
  const emailSubject = `Teal Roofing Estimate — ${f.customer || 'Job'} — ${f.address || ''}`;
  const emailBody = `Hello,\n\nPlease find the roofing estimate attached for ${f.customer || 'the customer'}${f.address ? ` at ${f.address}` : ''}.\n\n${orderText}\n\nThank you,\nTeal Roofing`;
  const mailto = `mailto:${SUPPLIER.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  const loadSample = () => {
    setF({
      ...EMPTY_FORM,
      customer: 'Pauline Orwa',
      address: '7101 East 102nd Street, Kansas City, MO 64134-2004',
      jobDate: new Date().toISOString().slice(0, 10),
      roofSquares: '25.19',
      wastePct: '10',
      ridgeLf: '50',
      valleyLf: '30',
      eaveLf: '140',
      rakeLf: '200',
      stepLf: '78.67',
      headwallLf: '30',
      iceWaterOverride: '1000',
      pipeBoots: '1',
      ridgeVentLf: '12',
    });
    setShingle('NOR');
    setGutterSize('5');
    setIwSku('IKOSS');
    setDripSku('RAMSD');
    setValleySku('RAMWV20');
    setDelivery('none');
    setTaxPct('0');
    setProfitMarginPct('50');
    setLaborRate(String(LABOR.perSquare));
    setExtraPrices({ stepFlashing: '0.99', headwall: '17.25', stormCollar: '0', capNails: '45' });
    setScopeNotes(DEFAULT_SCOPE_NOTES);
    setPdfError('');
  };
  const handlePdfAction = async (sendToSupplier = false) => {
    setDownloadingPdf(true);
    setPdfError('');
    try {
      const [{ jsPDF }, { default: autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')]);
      const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 42;
      const response = await fetch('/logo.png');
      let companyTextX = margin;
      if (response.ok) {
        const logoBlob = await response.blob();
        const logoData = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Could not read the logo'));
          reader.readAsDataURL(logoBlob);
        });
        const logoSize = doc.getImageProperties(logoData);
        const logoScale = Math.min(150 / logoSize.width, 52 / logoSize.height);
        const logoWidth = logoSize.width * logoScale;
        const logoHeight = logoSize.height * logoScale;
        doc.addImage(logoData, 'PNG', margin, 34, logoWidth, logoHeight, undefined, 'FAST');
        companyTextX = margin + logoWidth + 12;
      }

      doc.setTextColor(36, 45, 39);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.text('Teal Roofing', companyTextX, 49);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text('6706 NW Lawson Ln, Parkville, MO 64152', companyTextX, 64);
      doc.text('(816) 500-7797  |  aiden@teal-roofing.com', companyTextX, 77);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(40, 77, 60);
      doc.text('ROOFING ESTIMATE', pageWidth - margin, 48, { align: 'right' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(90, 98, 92);
      doc.text(`Prepared ${new Date().toLocaleDateString('en-US')}`, pageWidth - margin, 64, { align: 'right' });
      doc.setDrawColor(218, 222, 218);
      doc.line(margin, 96, pageWidth - margin, 96);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(40, 77, 60);
      doc.text('PREPARED FOR', margin, 115);
      doc.setFontSize(15);
      doc.setTextColor(36, 45, 39);
      doc.text(f.customer || 'Customer', margin, 135);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(75, 82, 77);
      doc.text(f.address || 'Job address not provided', margin, 151);
      doc.setFontSize(8);
      doc.setTextColor(90, 98, 92);
      doc.text(`Delivery date: ${f.jobDate || '-'}`, pageWidth - margin, 123, { align: 'right' });
      doc.text(`Shingle: ${PRICES.shingles[shingle as keyof typeof PRICES.shingles].name}${f.color ? ` - ${f.color}` : ''}`, pageWidth - margin, 139, { align: 'right' });
      doc.setDrawColor(218, 222, 218);
      doc.line(margin, 164, pageWidth - margin, 164);

      doc.setFillColor(40, 77, 60);
      doc.rect(margin, 176, pageWidth - margin * 2, 28, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text('IKO Nordic main roof', margin + 12, 194);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(40, 77, 60);
      doc.text('SCOPE OF WORK', margin, 222);
      doc.setDrawColor(218, 222, 218);
      doc.line(margin, 228, pageWidth - margin, 228);
      const scopeStartY = 243;
      const scopeLines = scopeNotes.split(/\r?\n/).map((note) => note.trim()).filter(Boolean);
      const scopeColumns = [scopeLines.slice(0, Math.ceil(scopeLines.length / 2)), scopeLines.slice(Math.ceil(scopeLines.length / 2))];
      const scopeColumnWidth = (pageWidth - margin * 2 - 22) / 2;
      const drawScopeColumn = (notes: string[], x: number) => {
        let y = scopeStartY;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(45, 50, 46);
        notes.forEach((note) => {
          const noteLines = doc.splitTextToSize(note, scopeColumnWidth - 12) as string[];
          doc.setFillColor(40, 77, 60);
          doc.circle(x + 2, y - 2, 1.4, 'F');
          noteLines.forEach((noteLine) => {
            doc.text(noteLine, x + 9, y);
            y += 10;
          });
          y += 4;
        });
        return y;
      };
      const leftScopeEnd = drawScopeColumn(scopeColumns[0], margin);
      const rightScopeEnd = drawScopeColumn(scopeColumns[1], margin + scopeColumnWidth + 22);
      doc.setDrawColor(226, 229, 226);
      doc.line(margin + scopeColumnWidth + 11, scopeStartY - 8, margin + scopeColumnWidth + 11, Math.max(leftScopeEnd, rightScopeEnd) - 4);
      let tableStartY = Math.max(leftScopeEnd, rightScopeEnd) + 8;

      autoTable(doc, {
        startY: tableStartY,
        margin: { left: margin, right: margin },
        head: [['UOM', 'SKU', 'Item', 'Qty']],
        body: calc.lines.map((line) => [
          line.uom || '-',
          line.sku,
          line.name,
          String(line.qty),
        ]),
        styles: { font: 'helvetica', fontSize: 8, cellPadding: 5, textColor: [45, 50, 46], lineColor: [226, 229, 226], lineWidth: 0.4 },
        headStyles: { fillColor: [40, 77, 60], textColor: [255, 255, 255], fontStyle: 'bold' },
        columnStyles: {
          0: { cellWidth: 48 },
          1: { cellWidth: 78 },
          3: { halign: 'right', cellWidth: 54 },
        },
        didDrawPage: () => {
          const page = doc.getNumberOfPages();
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8);
          doc.setTextColor(115, 120, 115);
          doc.text(`Teal Roofing  ·  Page ${page}`, pageWidth - margin, pageHeight - 20, { align: 'right' });
        },
      });

      let summaryY = (doc as typeof doc & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 196;
      if (calc.steepSections.length > 0) {
        if (summaryY > pageHeight - 360) {
          doc.addPage();
          summaryY = margin;
        }
        autoTable(doc, {
          startY: summaryY + 10,
          margin: { left: margin, right: margin },
          head: [['Pitch', 'Squares']],
          body: calc.steepSections.map((section) => [
            section.pitch,
            `${section.squares} SQ`,
          ]),
          styles: { font: 'helvetica', fontSize: 8, cellPadding: 5, textColor: [45, 50, 46], lineColor: [226, 229, 226], lineWidth: 0.4 },
          headStyles: { fillColor: [40, 77, 60], textColor: [255, 255, 255], fontStyle: 'bold' },
          columnStyles: {
            1: { halign: 'right' },
          },
          didDrawPage: () => {
            const page = doc.getNumberOfPages();
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            doc.setTextColor(115, 120, 115);
            doc.text(`Teal Roofing  ·  Page ${page}`, pageWidth - margin, pageHeight - 20, { align: 'right' });
          },
        });
        summaryY = (doc as typeof doc & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? summaryY;
      }
      if (calc.gutterSections.length > 0) {
        if (summaryY > pageHeight - 360) {
          doc.addPage();
          summaryY = margin;
        }
        autoTable(doc, {
          startY: summaryY + 10,
          margin: { left: margin, right: margin },
          head: [['Gutter work', 'Quantity']],
          body: calc.gutterSections.map((section) => [
            section.name,
            `${section.quantity} ${section.unit}`,
          ]),
          styles: { font: 'helvetica', fontSize: 8, cellPadding: 5, textColor: [45, 50, 46], lineColor: [226, 229, 226], lineWidth: 0.4 },
          headStyles: { fillColor: [40, 77, 60], textColor: [255, 255, 255], fontStyle: 'bold' },
          columnStyles: {
            1: { halign: 'right' },
          },
          didDrawPage: () => {
            const page = doc.getNumberOfPages();
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            doc.setTextColor(115, 120, 115);
            doc.text(`Teal Roofing  ·  Page ${page}`, pageWidth - margin, pageHeight - 20, { align: 'right' });
          },
        });
        summaryY = (doc as typeof doc & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? summaryY;
      }
      if (summaryY > pageHeight - 260) {
        doc.addPage();
        summaryY = margin;
      }
      const gutterTax = roundMoney(calc.gutterSellTotal * (num(taxPct) / 100));
      const gutterEstimateTotal = roundMoney(calc.gutterSellTotal + gutterTax);
      const roofingTotal = roundMoney(calc.jobCost - gutterEstimateTotal);
      const estimateBreakdown = [
        { label: 'Gutter estimate total (incl. tax)', value: money(gutterEstimateTotal) },
        { label: 'Roofing total', value: money(roofingTotal) },
      ];
      summaryY += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(45, 50, 46);
      estimateBreakdown.forEach(({ label, value }, index) => {
        const rowY = summaryY + 12 + index * 14;
        doc.text(label, pageWidth - margin - 190, rowY);
        doc.text(value, pageWidth - margin, rowY, { align: 'right' });
      });
      summaryY += estimateBreakdown.length * 14 + 16;
      doc.setDrawColor(40, 77, 60);
      doc.setLineWidth(1.2);
      doc.line(pageWidth - margin - 190, summaryY - 7, pageWidth - margin, summaryY - 7);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(40, 77, 60);
      doc.text('Estimated Job Price', pageWidth - margin - 190, summaryY + 12);
      doc.text(money(calc.jobCost), pageWidth - margin, summaryY + 12, { align: 'right' });

      const signatureLineY = summaryY + 66;
      const signatureWidth = 316;
      const dateX = margin + 350;
      const dateWidth = pageWidth - margin - dateX;
      const signatureRows = [
        { y: signatureLineY, label: 'Company Authorized Signature' },
        { y: signatureLineY + 58, label: 'Customer Signature' },
      ];
      doc.setDrawColor(90, 98, 92);
      doc.setLineWidth(0.7);
      signatureRows.forEach(({ y, label }) => {
        doc.line(margin, y, margin + signatureWidth, y);
        doc.line(dateX, y, dateX + dateWidth, y);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(90, 98, 92);
        doc.text(label, margin, y + 13);
        doc.text('Date', dateX, y + 13);
      });

      const filename = `${(f.customer || 'roofing-estimate').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')}-${f.jobDate || 'estimate'}.pdf`;
      const pdfFile = new File([doc.output('blob')], filename, { type: 'application/pdf' });
      const supportsFileShare = typeof navigator.share === 'function'
        && typeof navigator.canShare === 'function'
        && navigator.canShare({ files: [pdfFile] });

      if (sendToSupplier && supportsFileShare) {
        await navigator.share({ files: [pdfFile], title: emailSubject, text: emailBody });
      } else {
        doc.save(filename);
        if (sendToSupplier) {
          setPdfError('The PDF was downloaded. Attach it to the prefilled supplier email to finish.');
          window.location.href = mailto;
        }
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setPdfError('Could not create the PDF. Please try again.');
    } finally {
      setDownloadingPdf(false);
    }
  };
  const newJob = () => {
    setF({ ...EMPTY_FORM, jobDate: new Date().toISOString().slice(0, 10) });
    setGutterSize('5');
    setDelivery('DEL');
    setTaxPct('8.975');
    setExtraPrices(Object.fromEntries(Object.entries(NOT_ON_SHEET).map(([key, value]) => [key, String(value.price)])));
    setCopied(false);
  };

  const inputCard = 'overflow-hidden rounded-lg border border-surface-variant bg-white shadow-sm';
  const button = 'inline-flex min-h-10 items-center justify-center gap-2 rounded px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2';

  return (
    <div className="min-h-screen bg-background pb-16 pt-24 text-charcoal sm:pt-28 print:bg-white print:pt-4">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 xl:px-10">
        <header className="mb-6 border-b border-surface-variant pb-5">
          <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary"><Calculator size={15} /> Estimate workspace</p>
              <h1 className="max-w-3xl text-2xl font-extrabold leading-tight text-charcoal sm:text-3xl">Roofing estimate builder</h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-surface-variant">Enter job measurements, review the live price, and prepare the customer estimate.</p>
            </div>
            <section className="grid gap-x-6 gap-y-1 rounded-md border border-surface-variant bg-white px-4 py-3 text-sm sm:grid-cols-2 md:min-w-[460px]">
              <p className="font-bold text-charcoal">{SUPPLIER.name}</p>
              <p className="text-on-surface-variant sm:text-right">Pricing effective {SUPPLIER.priceDate}</p>
              <a className="text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary" href={`mailto:${SUPPLIER.email}`}>{SUPPLIER.email}</a>
              <p className="text-on-surface-variant sm:text-right">{SUPPLIER.phone}</p>
            </section>
          </div>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(360px,0.82fr)_minmax(0,1.18fr)] 2xl:gap-7">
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
                <Field label="Roof area (SQ)" hint="Enter total roof squares before waste (1 SQ = 100 sq ft)" value={f.roofSquares} onChange={set('roofSquares')} placeholder="0" />
                <Field label="Waste %" hint="Applied after 3 bundles per SQ; bundle quantity rounds up to whole bundles" value={f.wastePct} onChange={set('wastePct')} />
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
              <Section title="Gutters & downspouts">
                <Select
                  label="Gutter size"
                  value={gutterSize}
                  onChange={(value) => setGutterSize(value === '6' ? '6' : '5')}
                  options={[
                    ['5', '5" gutters / 2x3 downspouts'],
                    ['6', '6" gutters / 3x4 downspouts'],
                  ]}
                />
                <p className="mb-2 text-xs leading-relaxed text-on-surface-variant">
                  These are base prices; your existing profit-margin setting and sales tax are applied.
                  <span className="mt-1 block">
                    Removal {money(GUTTER_PRICES[gutterSize].removal)}/LF · Gutter install {money(GUTTER_PRICES[gutterSize].gutterInstall)}/LF ·
                    Downspout install {money(GUTTER_PRICES[gutterSize].downspoutInstall)}/FT · Elbows {money(GUTTER_PRICES[gutterSize].elbows)}/EA ·
                    Miters {money(GUTTER_PRICES[gutterSize].miters)}/EA · End caps {money(GUTTER_PRICES[gutterSize].endCaps)}/EA
                  </span>
                </p>
                <div className="grid gap-x-5 sm:grid-cols-2">
                  <Field label="Removal of existing gutters (LF)" value={f.gutterRemovalLf} onChange={set('gutterRemovalLf')} placeholder="0" />
                  <Field label="Gutter length (LF)" value={f.gutterLf} onChange={set('gutterLf')} placeholder="0" />
                  <Field label="Downspout length (FT)" value={f.downspoutFt} onChange={set('downspoutFt')} placeholder="0" />
                  <Field label="A/B elbows (EA)" value={f.gutterElbows} onChange={set('gutterElbows')} placeholder="0" />
                  <Field label="Inside/outside miters (EA)" value={f.gutterMiters} onChange={set('gutterMiters')} placeholder="0" />
                  <Field label="End caps (EA)" value={f.gutterEndCaps} onChange={set('gutterEndCaps')} placeholder="0" />
                </div>
              </Section>
              <Section title="Steep pitch sections">
                <p className="mb-2 text-xs leading-relaxed text-on-surface-variant">Enter squares for each pitch. The fee is added per square at the listed rate.</p>
                <div className="grid gap-x-5 sm:grid-cols-2">
                  {STEEP_FEES.map(({ pitch, rate, field }) => (
                    <div key={pitch}><Field label={`${pitch} pitch ($${rate}/SQ)`} value={f[field]} onChange={set(field)} placeholder="0" /></div>
                  ))}
                </div>
              </Section>
              <Section title="Vents & penetrations">
                <div className="grid gap-x-5 sm:grid-cols-2">
                  <Field label="Pipe boots" value={f.pipeBoots} onChange={set('pipeBoots')} />
                  <Field label="Furnace caps" value={f.furnaceCaps} onChange={set('furnaceCaps')} />
                  <Field label="Turtle vents" hint={calc.droppedTurtles ? 'Not included while ridge vent is entered' : undefined} value={f.turtleVents} onChange={set('turtleVents')} />
                  <Field label="Turbines" value={f.turbines} onChange={set('turbines')} />
                  <Field label="Ridge vent (LF)" hint="Any ridge vent drops turtle vents" value={f.ridgeVentLf} onChange={set('ridgeVentLf')} />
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
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-primary"><PackageCheck size={14} /> Live estimate</p>
                <h2 className="mt-1 text-lg font-extrabold text-charcoal sm:text-xl">{f.customer || 'New roofing job'}</h2>
                {f.address && <p className="mt-0.5 text-sm text-on-surface-variant">{f.address}</p>}
              </div>
              <span className="rounded bg-secondary-container px-2.5 py-1 text-xs font-bold text-primary-container">{calc.shingleBundles} bundles</span>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-surface-dim px-5 py-4 sm:px-6">
              <div><p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Roof area</p><p className="mt-1 text-lg font-extrabold">{calc.roofSq.toFixed(2)} <span className="text-xs font-semibold">SQ</span></p></div>
              <div><p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">With waste</p><p className="mt-1 text-lg font-extrabold">{(calc.shingleBundles / RULES.bundlesPerSquare).toFixed(2)} <span className="text-xs font-semibold">SQ</span></p></div>
            </div>

            <details className="border-b border-surface-variant">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-sm font-bold text-charcoal marker:hidden sm:px-6 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2"><FileText size={16} className="text-primary" />Scope of work</span>
                <span className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
                  {scopeNotes.split(/\r?\n/).filter((note) => note.trim()).length} points <ChevronDown size={16} />
                </span>
              </summary>
              <label className="grid gap-1.5 px-5 pb-4 sm:px-6">
                <span className="sr-only">Edit scope of work points</span>
                <textarea
                  className="min-h-32 w-full resize-y rounded border border-surface-variant bg-white px-3 py-2.5 text-sm leading-relaxed text-charcoal outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  value={scopeNotes}
                  onChange={(event) => setScopeNotes(event.target.value)}
                  aria-label="Editable scope of work points"
                />
                <span className="text-xs text-on-surface-variant">One point per line. Included in the downloaded PDF.</span>
              </label>
            </details>

            <section className="border-b border-surface-variant bg-surface-dim px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <label htmlFor="profit-margin-range" className="text-sm font-extrabold text-charcoal">Profit margin</label>
                  <p className="mt-0.5 text-xs text-on-surface-variant">Applied to roofing and gutter costs: sell price = cost ÷ (1 − margin).</p>
                </div>
                <label className="flex h-10 items-center overflow-hidden rounded border border-surface-variant bg-white focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
                  <input
                    aria-label="Profit margin percentage"
                    className="w-14 bg-transparent py-2 pl-2 text-right text-sm font-bold tabular-nums text-charcoal outline-none"
                    type="number"
                    min="0"
                    max="90"
                    step="1"
                    value={profitMarginPct}
                    onChange={(event) => setProfitMarginPct(event.target.value)}
                  />
                  <span className="pr-2 text-sm font-bold text-on-surface-variant">%</span>
                </label>
              </div>
              <input
                id="profit-margin-range"
                aria-label="Adjust profit margin"
                className="mt-4 h-2 w-full cursor-pointer accent-primary"
                type="range"
                min="0"
                max="90"
                step="1"
                value={Math.min(num(profitMarginPct), 90)}
                onChange={(event) => setProfitMarginPct(event.target.value)}
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium tabular-nums text-on-surface-variant">
                <span>0%</span><span>{calc.marginPercent}% margin</span><span>90%</span>
              </div>
            </section>

            {calc.lines.length === 0 && calc.gutterSections.length === 0 && calc.steepSections.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <Calculator className="mx-auto text-primary/60" size={30} />
                <p className="mt-3 font-bold">Your takeoff will appear here</p>
                <p className="mt-1 text-sm text-on-surface-variant">Enter roof area or measurements to start building the order.</p>
              </div>
            ) : (
              <>
                {calc.lines.length > 0 && (
                  <div className="max-h-[55vh] overflow-auto">
                    <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                      <thead className="sticky top-0 bg-white text-[10px] uppercase tracking-wide text-on-surface-variant shadow-[0_1px_0_#e5d9c4]">
                        <tr><th className="px-3 py-2.5 text-right">Qty</th><th className="px-2 py-2.5">UOM</th><th className="px-2 py-2.5">SKU / Item</th><th className="px-2 py-2.5 text-right">Unit cost / sell</th><th className="px-3 py-2.5 text-right">Sell total</th></tr>
                      </thead>
                      <tbody>
                        {calc.lines.map((line, index) => (
                          <tr key={`${line.sku}-${index}`} className="border-b border-surface-variant/70 align-top last:border-0">
                            <td className="px-3 py-2.5 text-right font-bold tabular-nums">{line.qty}</td>
                            <td className="px-2 py-2.5 text-on-surface-variant">{line.uom}</td>
                            <td className="max-w-[210px] px-2 py-2.5"><p className="font-semibold text-charcoal">{line.name}</p><p className="mt-0.5 text-[10px] text-on-surface-variant">{line.sku} · {line.note}</p></td>
                            <td className="whitespace-nowrap px-2 py-2.5 text-right tabular-nums">
                              {line.missingPrice ? <span className="font-bold text-amber-700">PRICE NEEDED</span> : <><span className="block text-[10px] text-on-surface-variant">Cost {money(line.unitPrice)}</span><span className="font-semibold text-charcoal">Sell {money(line.sellUnitPrice)}</span></>}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2.5 text-right font-semibold tabular-nums">{money(line.sellTotal)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {(calc.steepSections.length > 0 || calc.gutterSections.length > 0) && (
                  <section className="border-y border-surface-variant bg-surface-dim/40 px-5 py-4 sm:px-6">
                    <div className={`grid gap-3 ${calc.steepSections.length > 0 && calc.gutterSections.length > 0 ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
                      {calc.gutterSections.length > 0 && (
                        <div className="min-w-0 rounded-md border border-surface-variant bg-white p-3">
                          <h3 className="text-sm font-extrabold text-charcoal">Gutter estimate</h3>
                          <p className="mt-1 text-xs text-on-surface-variant">Your {calc.marginPercent}% margin is applied; tax is added separately.</p>
                          <div className="mt-2 space-y-2">
                            {calc.gutterSections.map((section) => (
                              <div key={section.name}>
                                <TotalRow label={`${section.name} · ${section.quantity} ${section.unit}`} value={money(section.sellTotal)} />
                                <p className="mt-0.5 text-xs text-on-surface-variant">{money(section.rate)}/{section.unit} base cost</p>
                              </div>
                            ))}
                            <TotalRow label="Gutter estimate total" value={money(calc.gutterSellTotal)} strong />
                          </div>
                        </div>
                      )}
                      {calc.steepSections.length > 0 && (
                        <div className="min-w-0 rounded-md border border-surface-variant bg-white p-3">
                          <h3 className="text-sm font-extrabold text-charcoal">Steep pitch estimate fee</h3>
                          <div className="mt-2 space-y-2">
                            {calc.steepSections.map((section) => (
                              <div key={section.pitch}>
                                <TotalRow label={`${section.pitch} pitch · ${section.squares} SQ`} value={money(section.total)} />
                              </div>
                            ))}
                            <TotalRow label="Steep pitch estimate fee" value={money(calc.steepFeeTotal)} strong />
                          </div>
                        </div>
                      )}
                    </div>
                  </section>
                )}
                <div className="border-t border-surface-variant px-5 py-4 sm:px-6">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 text-sm font-bold text-charcoal marker:hidden [&::-webkit-details-marker]:hidden">
                      <span>Cost and margin breakdown</span><ChevronDown size={16} className="text-on-surface-variant transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="space-y-2 pb-3 pt-3">
                      <TotalRow label="Materials cost" value={money(calc.materialCost)} muted />
                      <TotalRow label="Materials sale price" value={money(calc.materials)} />
                      <TotalRow label="Gutter services cost" value={money(calc.gutterCost)} muted />
                      <TotalRow label="Gutter estimate price (with margin)" value={money(calc.gutterSellTotal)} />
                      <TotalRow label={`Sales tax (${num(taxPct)}%)`} value={money(calc.tax)} />
                      <TotalRow label={calc.del.name} value={money(calc.deliveryPrice)} />
                      <TotalRow label="Materials, gutters & delivery total" value={money(calc.total)} strong />
                      <TotalRow label="Labor cost" value={money(calc.laborCost)} muted />
                      <TotalRow label={`Labor sale price · ${calc.laborSquares.toFixed(2)} SQ`} value={money(calc.labor)} />
                      {calc.steepFeeTotal > 0 && <TotalRow label="Steep pitch estimate fee" value={money(calc.steepFeeTotal)} />}
                    </div>
                  </details>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="min-w-0 rounded-md border border-surface-variant bg-surface-dim px-3 py-3">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-on-surface-variant">Gross profit · before tax</p>
                      <p className="mt-1 truncate text-base font-extrabold tabular-nums text-charcoal sm:text-lg">{money(calc.grossProfit)}</p>
                    </div>
                    <div className="min-w-0 rounded-md bg-primary px-3 py-3 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-white/75">Estimated job price</p>
                      <p className="mt-1 truncate text-base font-black tabular-nums sm:text-lg">{money(calc.jobCost)}</p>
                    </div>
                  </div>
                  {calc.roofSq > 0 && <TotalRow label="Estimated price per roof SQ" value={money(calc.jobCost / calc.roofSq)} muted />}
                  {calc.missing && <p className="mt-3 flex gap-2 rounded border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900"><TriangleAlert size={16} className="shrink-0" /> Some roofing items need a price. The total excludes those unpriced amounts.</p>}
                </div>
              </>
            )}

            <div className="flex flex-wrap gap-2 border-t border-surface-variant bg-surface-dim px-5 py-4 sm:px-6 print:hidden">
              <button type="button" className={`${button} bg-primary text-white hover:bg-primary-container`} onClick={() => handlePdfAction()} disabled={downloadingPdf}>
                {downloadingPdf ? <Check size={16} /> : <Download size={16} />}{downloadingPdf ? 'Preparing PDF' : 'Download PDF'}
              </button>
              <button type="button" className={`${button} border border-surface-variant bg-white text-charcoal hover:bg-surface-dim`} onClick={copy}>
                {copied ? <Check size={16} /> : <Clipboard size={16} />}{copied ? 'Copied' : 'Copy order'}
              </button>
              <button type="button" className={`${button} border border-surface-variant bg-white text-charcoal hover:bg-surface-dim`} onClick={() => handlePdfAction(true)} disabled={downloadingPdf}>
                <Mail size={16} />Email supplier
              </button>
              <button type="button" className={`${button} border border-surface-variant bg-white text-charcoal hover:bg-surface-dim`} onClick={loadSample}><FileText size={16} />Load sample</button>
              <button type="button" className={`${button} ml-auto border border-surface-variant bg-transparent text-on-surface-variant hover:bg-white`} onClick={newJob}><Plus size={16} />New job</button>
            </div>
            {pdfError && <p role="alert" className="border-t border-red-200 bg-red-50 px-5 py-3 text-sm text-red-800 sm:px-6">{pdfError}</p>}
          </section>
        </div>
      </div>
    </div>
  );
}

function TotalRow({ label, value, strong = false, muted = false }: { label: string; value: string; strong?: boolean; muted?: boolean }) {
  return <div className={`flex justify-between gap-3 text-sm ${strong ? 'border-t border-surface-variant pt-2 font-bold' : ''} ${muted ? 'text-xs text-on-surface-variant' : ''}`}><span>{label}</span><span className="shrink-0 tabular-nums">{value}</span></div>;
}