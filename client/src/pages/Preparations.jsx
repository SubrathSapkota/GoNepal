import { useState } from 'react';
import {
  FileText, Stamp, Backpack, Sun, AlertTriangle, Heart,
  Phone, Globe, ShieldCheck, Mountain, Thermometer, Wallet,
  Plane, Clock, CheckCircle2, ChevronDown, ChevronUp, Camera,
  Utensils, Wifi, BusFront, Zap,
} from 'lucide-react';

/* ─── data ─────────────────────────────────────────────────── */
const SEASONS = [
  {
    name: 'Spring', months: 'March – May', icon: '🌸', color: 'bg-rose-50 border-rose-200 text-rose-800',
    badge: 'bg-rose-100 text-rose-700',
    pros: ['Rhododendrons in full bloom', 'Stable trekking weather', 'Best for Everest Base Camp', 'Wildlife active in Chitwan'],
    cons: ['Busy trails', 'Higher prices', 'Hazy Himalayan views'],
    temp: '10–25°C (valley), 0–10°C (high altitude)',
    ideal: 'Trekking, cultural tours, wildlife safaris',
  },
  {
    name: 'Monsoon', months: 'June – August', icon: '🌧️', color: 'bg-blue-50 border-blue-200 text-blue-800',
    badge: 'bg-blue-100 text-blue-700',
    pros: ['Lush green landscapes', 'Budget-friendly', 'Fewer tourists', 'Upper Mustang open (rain shadow)'],
    cons: ['Heavy rainfall', 'Trail landslides', 'Leeches on lower trails', 'Flights disrupted'],
    temp: '20–30°C (valley), humid',
    ideal: 'Mustang trekking, cultural tours (indoor), budget travel',
  },
  {
    name: 'Autumn', months: 'September – November', icon: '🍂', color: 'bg-amber-50 border-amber-200 text-amber-800',
    badge: 'bg-amber-100 text-amber-700',
    pros: ['Crystal-clear Himalayan views', 'Perfect trekking conditions', 'Festival season (Dashain, Tihar)', 'Stable weather'],
    cons: ['Most crowded & expensive period', 'Book well in advance'],
    temp: '5–22°C (valley), −5 to 10°C (high altitude)',
    ideal: 'All trekking routes, photography, festivals',
  },
  {
    name: 'Winter', months: 'December – February', icon: '❄️', color: 'bg-sky-50 border-sky-200 text-sky-800',
    badge: 'bg-sky-100 text-sky-700',
    pros: ['Clear skies for mountain views', 'Budget travel, fewer crowds', 'Lower altitudes comfortable', 'Pokhara & Chitwan great'],
    cons: ['High passes closed (Thorong La may close)', 'Very cold above 3000m', 'Short daylight hours'],
    temp: '0–15°C (valley), −20°C+ (high altitude)',
    ideal: 'Low altitude trekking, Pokhara, Chitwan, cultural trips',
  },
];

const VISA_STEPS = [
  { title: 'On Arrival at Tribhuvan Airport (TIA)', desc: 'Most nationalities can get a Tourist Visa on arrival in Kathmandu. Fill the form, pay the fee, get your passport stamped — takes ~30 minutes.', tag: 'Recommended' },
  { title: 'Nepal e-Visa (Online)', desc: 'Apply at online.nepalimmigration.gov.np before travelling. Receive approval email, print it, and collect the sticker at the airport counter.', tag: 'Faster Queue' },
  { title: 'Embassy/Consulate', desc: 'Apply at a Nepalese embassy before departure. Required for citizens of countries without on-arrival facilities.', tag: 'Select nationalities' },
];

const VISA_FEES = [
  { days: '15 days', usd: '$30', note: 'Single entry' },
  { days: '30 days', usd: '$50', note: 'Single entry' },
  { days: '90 days', usd: '$125', note: 'Multiple entry' },
];

const DOCUMENTS = [
  { icon: FileText, label: 'Passport', note: 'Valid for at least 6 months beyond travel dates' },
  { icon: Stamp, label: 'Visa / Approval Letter', note: 'Tourist visa, TIMS card, trekking permits if applicable' },
  { icon: FileText, label: 'Travel Insurance Policy', note: 'Covering altitude sickness, emergency evacuation up to 6000m' },
  { icon: Plane, label: 'Return Flight Ticket', note: 'Immigration may ask for proof of departure' },
  { icon: Wallet, label: 'Sufficient Funds Proof', note: 'Cash (NPR/USD), card, or bank statement' },
  { icon: FileText, label: 'Hotel Booking Confirmation', note: 'At least first night booked' },
  { icon: FileText, label: 'TIMS Card', note: 'Required for most trekking routes (get in Kathmandu)' },
  { icon: ShieldCheck, label: 'Emergency Contacts List', note: 'Embassy, insurance hotline, guide contacts' },
];

const TREKKING_PERMITS = [
  { route: 'Everest Base Camp / Sagarmatha NP', permits: ['TIMS Card', 'Sagarmatha NP Entry Permit'], note: 'Get in Kathmandu or Namche Bazaar' },
  { route: 'Annapurna Circuit / ABC / Poon Hill', permits: ['TIMS Card', 'ACAP Permit'], note: 'Get in Pokhara or Kathmandu' },
  { route: 'Langtang Valley', permits: ['TIMS Card', 'Langtang NP Entry Permit'], note: 'Get in Kathmandu' },
  { route: 'Upper Mustang', permits: ['TIMS Card', 'Restricted Area Permit (~$500/10 days)'], note: 'Must have licensed guide' },
];

const PACKING = [
  {
    category: 'Clothing', icon: '👕', items: [
      'Moisture-wicking base layers (2–3 sets)', 'Fleece mid-layer', 'Down jacket (essential above 3500m)',
      'Waterproof/windproof shell jacket', 'Trekking trousers (zip-off recommended)', 'Warm hat & balaclava',
      'Sun hat / cap', 'UV-protection sunglasses', 'Gloves (thin & thick pair)', 'Wool/synthetic hiking socks (4–6 pairs)',
      'Gaiters (optional for snow)', 'Swimwear for hot springs / hotels',
    ],
  },
  {
    category: 'Footwear', icon: '🥾', items: [
      'Waterproof trekking boots (well broken-in)', 'Camp sandals / flip-flops', 'Lightweight trail shoes (optional for lower elevations)',
    ],
  },
  {
    category: 'Gear & Equipment', icon: '🎒', items: [
      '50–70L backpack (trekking)', '20–30L daypack', 'Trekking poles (adjustable)', 'Headlamp + extra batteries',
      'Sleeping bag (rated to −10°C for high altitude)', 'Sleeping bag liner', 'Water purification tablets / filter',
      '2–3 refillable water bottles', 'Dry bags / pack cover', 'Emergency bivouac bag',
    ],
  },
  {
    category: 'Health & Hygiene', icon: '💊', items: [
      'Altitude sickness medication (Diamox — consult doctor)', 'Personal first-aid kit', 'Blister plasters & moleskin',
      'Imodium / anti-diarrheal tablets', 'Oral rehydration salts', 'Ibuprofen & Paracetamol',
      'Sunscreen SPF 50+ (UV is intense at altitude)', 'Lip balm with SPF', 'Insect repellent (DEET)',
      'Hand sanitiser (small bottle)', 'Biodegradable soap/shampoo', 'Toilet paper + lighter (pack out)', 'Feminine hygiene products',
    ],
  },
  {
    category: 'Electronics', icon: '📱', items: [
      'Unlocked phone for local SIM', 'Power bank (10000mAh+)', 'Universal adapter', 'Camera + extra memory cards',
      'Solar charger (for remote treks)', 'Satellite communicator (Garmin inReach — optional)',
    ],
  },
  {
    category: 'Food & Snacks', icon: '🍫', items: [
      'Energy bars / trail mix', 'Instant oats or noodle sachets', 'Electrolyte powder packets',
      'Chocolate / dried fruit', 'Peanut butter sachets',
    ],
  },
];

const HEALTH = [
  { icon: Mountain, title: 'Altitude Sickness (AMS)', color: 'text-red-500 bg-red-50', desc: 'AMS typically starts above 2500m. Symptoms: headache, nausea, dizziness. Follow the "climb high, sleep low" rule. Acclimatize with at least one rest day every 1000m of ascent. Carry Diamox (consult your doctor first) and descend immediately if symptoms worsen.' },
  { icon: Thermometer, title: 'Vaccinations', color: 'text-violet-500 bg-violet-50', desc: 'Recommended: Hepatitis A & B, Typhoid, Tetanus, Rabies, Japanese Encephalitis (if visiting Terai region). Start at least 6–8 weeks before travel. Malaria prophylaxis for Terai/Chitwan in monsoon season.' },
  { icon: Heart, title: 'Travel Insurance', color: 'text-rose-500 bg-rose-50', desc: 'Mandatory for serious trekkers. Policy must cover emergency helicopter evacuation and medical treatment above 5000m. Popular providers: World Nomads, SafetyWing, BUPA. Keep the emergency number offline.' },
  { icon: Utensils, title: 'Food & Water Safety', color: 'text-amber-500 bg-amber-50', desc: 'Avoid raw salads and unpeeled fruit at lower elevations. Drink only boiled, bottled, or filtered water. Dal bhat (lentil soup + rice) is safe, nutritious, and available everywhere. Stick to fresh, hot food.' },
];

const MONEY = [
  { label: 'Currency', value: 'Nepalese Rupee (NPR). $1 ≈ NPR 133 (check current rate).' },
  { label: 'ATMs', value: 'Available in Kathmandu, Pokhara, Namche Bazaar. Bring enough cash for remote treks — no ATMs beyond Namche.' },
  { label: 'Cards', value: 'Visa & Mastercard accepted in hotels and larger restaurants. Remote areas and teahouses are cash-only.' },
  { label: 'Budget', value: 'Budget: $30–50/day. Mid-range: $80–150/day. Luxury: $250+/day (Kathmandu/Pokhara hotels).' },
  { label: 'Tipping', value: '10% at restaurants, NPR 200–500/day for guides, NPR 100–200/day for porters.' },
];

const CONNECTIVITY = [
  { icon: Phone, title: 'Local SIM Card', desc: 'Get Ncell or NTC SIM at TIA airport or Kathmandu markets (~NPR 500 with data). Bring an unlocked phone. 4G available in cities and major trekking towns.', tag: 'Essential' },
  { icon: Wifi, title: 'Wi-Fi', desc: 'Available at most teahouses on Annapurna and Everest routes (often paid). Kathmandu and Pokhara cafes have free Wi-Fi. Expect slow speeds.', tag: 'Limited on trails' },
  { icon: Globe, title: 'Emergency Satellite', desc: 'Rent a Garmin inReach or similar satellite messenger for remote trekking routes. Works everywhere, no cell coverage needed.', tag: 'Highly recommended' },
];

const EMERGENCY = [
  { label: 'Nepal Police', num: '100' },
  { label: 'Nepal Tourism Police', num: '+977-1-4247041' },
  { label: 'CIWEC Hospital (Kathmandu)', num: '+977-1-4435232' },
  { label: 'HAMS Hospital (Kathmandu)', num: '+977-1-4600880' },
  { label: 'Emergency Evacuation (Himalayan Rescue)', num: '+977-1-4440292' },
];

/* ─── components ─────────────────────────────────────────── */
function SectionTitle({ icon: Icon, title, subtitle, color = 'text-sky-500' }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center bg-sky-50 ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800">{title}</h2>
      </div>
      {subtitle && <p className="text-slate-500 text-sm ml-13">{subtitle}</p>}
    </div>
  );
}

function CheckList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="font-semibold text-slate-800 text-sm">{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
      </button>
      {open && <div className="px-5 pb-5 border-t border-slate-50">{children}</div>}
    </div>
  );
}

/* ─── page ───────────────────────────────────────────────── */
export default function Preparations() {
  const [activeSeason, setActiveSeason] = useState(2); // Autumn by default

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      {/* ── Hero ── */}
      <section className="bg-linear-to-br from-slate-900 via-slate-800 to-emerald-950 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-emerald-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <ShieldCheck className="w-4 h-4" /> Nepal Travel Preparation Guide
          </div>
          <h1 className="text-5xl sm:text-6xl font-black leading-tight mb-4">
            Everything you need<br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-sky-400">
              before you arrive
            </span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Visa requirements, essential documents, packing lists, altitude tips, best seasons, and emergency contacts — all in one place.
          </p>
        </div>
      </section>

      {/* ── Quick Nav ── */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 overflow-x-auto no-scrollbar">
          <div className="flex gap-1 py-2 min-w-max">
            {[
              { label: 'Seasons', href: '#seasons' },
              { label: 'Visa', href: '#visa' },
              { label: 'Documents', href: '#documents' },
              { label: 'Packing', href: '#packing' },
              { label: 'Health', href: '#health' },
              { label: 'Money', href: '#money' },
              { label: 'Connectivity', href: '#connectivity' },
              { label: 'Emergency', href: '#emergency' },
            ].map(l => (
              <a key={l.href} href={l.href} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* ── Best Seasons ── */}
        <section id="seasons">
          <SectionTitle icon={Sun} title="Best Time to Visit Nepal" subtitle="Choose the right season for your planned activities." />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {SEASONS.map((s, i) => (
              <button
                key={s.name}
                onClick={() => setActiveSeason(i)}
                className={`text-left p-4 rounded-2xl border-2 transition-all ${
                  activeSeason === i
                    ? s.color + ' border-current shadow-md'
                    : 'bg-white border-slate-100 hover:border-slate-300'
                }`}
              >
                <p className="text-2xl mb-1">{s.icon}</p>
                <p className="font-bold text-slate-800 text-sm">{s.name}</p>
                <p className="text-xs text-slate-500">{s.months}</p>
              </button>
            ))}
          </div>

          {/* Season detail */}
          {(() => {
            const s = SEASONS[activeSeason];
            return (
              <div className={`rounded-2xl border p-6 ${s.color}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="font-bold text-sm mb-3">✅ Pros</p>
                    <CheckList items={s.pros} />
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-3">⚠️ Cons</p>
                    <ul className="space-y-2">
                      {s.cons.map((c, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-4 border-t border-current/20">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-70">Temperature</p>
                    <p className="text-sm font-medium">{s.temp}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-70">Ideal For</p>
                    <p className="text-sm font-medium">{s.ideal}</p>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* ── Visa ── */}
        <section id="visa">
          <SectionTitle icon={Stamp} title="Visa Requirements" subtitle="Nepal offers tourist visas on arrival for most nationalities." />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {VISA_FEES.map(v => (
              <div key={v.days} className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 text-center">
                <p className="text-3xl font-black text-slate-800">{v.usd}</p>
                <p className="font-semibold text-slate-700 mt-1">{v.days}</p>
                <p className="text-xs text-slate-400 mt-0.5">{v.note}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {VISA_STEPS.map((step, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-2xl p-5 flex gap-4">
                <div className="w-8 h-8 bg-linear-to-br from-sky-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0">{i + 1}</div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <p className="font-bold text-slate-800 text-sm">{step.title}</p>
                    <span className="text-[11px] bg-sky-100 text-sky-700 font-semibold px-2 py-0.5 rounded-full">{step.tag}</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              <strong>Indian nationals</strong> do not require a visa. Citizens of some countries (China, etc.) must apply through a Nepalese embassy. Always verify with the <a href="https://www.immigration.gov.np" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Nepal Immigration website</a> before travel.
            </p>
          </div>
        </section>

        {/* ── Documents ── */}
        <section id="documents">
          <SectionTitle icon={FileText} title="Essential Documents" subtitle="Have digital copies saved in cloud and physical copies in a separate bag." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {DOCUMENTS.map(d => (
              <div key={d.label} className="bg-white border border-slate-100 rounded-2xl p-4 flex items-start gap-3">
                <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                  <d.icon className="w-4 h-4 text-slate-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{d.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{d.note}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trekking Permits */}
          <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
            <Mountain className="w-4 h-4 text-sky-500" /> Trekking Permits by Route
          </h3>
          <div className="space-y-3">
            {TREKKING_PERMITS.map(p => (
              <div key={p.route} className="bg-white border border-slate-100 rounded-2xl p-4">
                <p className="font-semibold text-slate-800 text-sm mb-2">{p.route}</p>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {p.permits.map(pm => (
                    <span key={pm} className="text-xs bg-sky-50 text-sky-700 border border-sky-100 px-2.5 py-1 rounded-full font-medium">{pm}</span>
                  ))}
                </div>
                <p className="text-xs text-slate-400">📍 {p.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Packing ── */}
        <section id="packing">
          <SectionTitle icon={Backpack} title="Packing List" subtitle="Comprehensive checklist for trekking and cultural tours in Nepal." />
          <div className="space-y-3">
            {PACKING.map(cat => (
              <Accordion key={cat.category} title={`${cat.icon}  ${cat.category} (${cat.items.length} items)`}>
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6">
                  {cat.items.map((item, i) => (
                    <label key={i} className="flex items-start gap-2 text-sm text-slate-700 cursor-pointer group">
                      <input type="checkbox" className="mt-0.5 accent-sky-500 cursor-pointer shrink-0" />
                      <span className="group-hover:text-slate-900 transition-colors">{item}</span>
                    </label>
                  ))}
                </div>
              </Accordion>
            ))}
          </div>
        </section>

        {/* ── Health & Safety ── */}
        <section id="health">
          <SectionTitle icon={Heart} title="Health & Safety" subtitle="Nepal is generally safe, but preparation is key — especially for altitude." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {HEALTH.map(h => (
              <div key={h.title} className="bg-white border border-slate-100 rounded-2xl p-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${h.color}`}>
                  <h.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{h.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>

          {/* AMS Levels */}
          <div className="mt-6 bg-white border border-slate-100 rounded-2xl p-5">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-red-500" /> Altitude Sickness Quick Reference
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[500px]">
                <thead>
                  <tr className="text-left border-b border-slate-100">
                    <th className="pb-3 font-semibold text-slate-600 pr-4">Level</th>
                    <th className="pb-3 font-semibold text-slate-600 pr-4">Altitude</th>
                    <th className="pb-3 font-semibold text-slate-600 pr-4">Symptoms</th>
                    <th className="pb-3 font-semibold text-slate-600">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { level: 'AMS (Mild)', alt: '2500–3500m', sym: 'Headache, fatigue, nausea', action: 'Rest, hydrate, do not ascend', color: 'text-amber-600' },
                    { level: 'AMS (Moderate)', alt: '3500–5000m', sym: 'Severe headache, vomiting, confusion', action: 'Descend 500–1000m immediately', color: 'text-orange-600' },
                    { level: 'HACE/HAPE', alt: '5000m+', sym: 'Ataxia, inability to walk, fluid in lungs', action: 'Emergency descent + evacuation', color: 'text-red-600' },
                  ].map(r => (
                    <tr key={r.level}>
                      <td className={`py-3 pr-4 font-semibold ${r.color}`}>{r.level}</td>
                      <td className="py-3 pr-4 text-slate-600">{r.alt}</td>
                      <td className="py-3 pr-4 text-slate-600">{r.sym}</td>
                      <td className="py-3 text-slate-600">{r.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── Money ── */}
        <section id="money">
          <SectionTitle icon={Wallet} title="Money & Budget" />
          <div className="bg-white border border-slate-100 rounded-2xl divide-y divide-slate-50">
            {MONEY.map(m => (
              <div key={m.label} className="px-5 py-4 flex gap-4">
                <p className="font-semibold text-slate-700 text-sm w-28 shrink-0">{m.label}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{m.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Connectivity ── */}
        <section id="connectivity">
          <SectionTitle icon={Wifi} title="Connectivity & Communication" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONNECTIVITY.map(c => (
              <div key={c.title} className="bg-white border border-slate-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <c.icon className="w-5 h-5 text-sky-500" />
                  <p className="font-bold text-slate-800 text-sm">{c.title}</p>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mb-3">{c.desc}</p>
                <span className="text-[11px] bg-sky-50 text-sky-700 font-semibold px-2.5 py-1 rounded-full">{c.tag}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
              <p className="font-bold text-slate-700 text-sm mb-3 flex items-center gap-2"><Camera className="w-4 h-4 text-violet-500" />Photography Tips</p>
              <CheckList items={['Carry extra batteries — cold drains them fast', 'Bring lens wipes for dust on mountain routes', 'Golden hour: 6–7am and 4–6pm for best light', 'Drone permits required (CAAN approval)', 'Ask permission before photographing locals or religious sites']} />
            </div>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
              <p className="font-bold text-slate-700 text-sm mb-3 flex items-center gap-2"><BusFront className="w-4 h-4 text-emerald-500" />Transport Tips</p>
              <CheckList items={['Book domestic flights early (Lukla fills up months ahead)', 'Jeep / 4WD for mountain roads', 'Tourist buses are safer than local buses', 'Always confirm road conditions in monsoon season', 'Rickshaws & taxis: negotiate price before riding']} />
            </div>
          </div>
        </section>

        {/* ── Emergency ── */}
        <section id="emergency">
          <SectionTitle icon={Phone} title="Emergency Contacts" subtitle="Save these offline before your trip." color="text-red-500" />
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
            {EMERGENCY.map((e, i) => (
              <div key={e.label} className={`flex items-center justify-between px-5 py-4 ${i < EMERGENCY.length - 1 ? 'border-b border-slate-50' : ''}`}>
                <p className="text-sm font-semibold text-slate-700">{e.label}</p>
                <a href={`tel:${e.num.replace(/[^0-9+]/g, '')}`} className="text-sm font-bold text-sky-600 hover:text-sky-700 transition-colors">
                  {e.num}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-5 bg-red-50 border border-red-200 rounded-2xl p-5">
            <h3 className="font-bold text-red-800 flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5" /> Safety Reminders
            </h3>
            <CheckList items={[
              'Always trek with a licensed, certified guide on restricted routes',
              'Register your trip with your country\'s embassy in Nepal',
              'Share your daily itinerary with someone at home',
              'Keep a physical (printed) copy of emergency contacts',
              'Download offline maps (Maps.me, Gaia GPS) before remote treks',
              'Never trek alone — go with a partner or group',
              'Respect local customs: remove shoes at temples, dress modestly at religious sites',
            ]} />
          </div>
        </section>

      </div>

      {/* ── CTA ── */}
      <section className="bg-linear-to-br from-slate-900 to-emerald-950 text-white py-16 px-4 mt-10">
        <div className="max-w-2xl mx-auto text-center">
          <Mountain className="w-10 h-10 text-emerald-400 mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold mb-3">Ready to plan your trip?</h2>
          <p className="text-slate-300 text-sm mb-6">Use our AI Trip Planner to build a personalized Nepal itinerary based on your budget and travel style.</p>
          <a href="/chat" className="inline-flex items-center gap-2 bg-linear-to-r from-emerald-500 to-sky-500 text-white font-bold px-8 py-3.5 rounded-2xl hover:opacity-90 transition-opacity">
            Start Planning with AI →
          </a>
        </div>
      </section>
    </div>
  );
}
