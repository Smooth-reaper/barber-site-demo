import { useEffect, useState, type ReactNode } from 'react'

// Replace these placeholders with the business's verified details before publishing.
const business = '[BUSINESS NAME]'
const town = '[TOWN/CITY]'
const phone = '[PHONE NUMBER]'
const address = '[STREET ADDRESS]'
const whatsappNumber = '27680983658'
const instagramUrl = ''
const facebookUrl = ''
const mapsEmbedUrl = ''
const bookingUrl = `https://wa.me/${whatsappNumber}?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment`
const navigation = ['Home', 'Services', 'Gallery', 'Prices', 'Reviews', 'Hours', 'Contact']
const services = [
  ['Haircuts', 'Classic cuts, clean fades and fresh finishes.', 'Gold barber scissors'],
  ['Beard trims and shaping', 'A neat trim and clean lines for your beard.', 'Gold electric clippers'],
  ['Cut and dye', 'A fresh cut with colour to match your style.', 'Gold hair dye bottle and brush'],
  ['Hair treatments', 'Targeted care for your hair and scalp.', 'Gold treatment jar and comb'],
  ["Kids’ cuts", 'Neat cuts for little ones.', 'Gold scissors and styling comb'],
  ['Braiding and styling', 'Braids and styling tailored to your look.', 'Sculpted gold braid'],
  ['Shave and hot towel', 'A close shave finished with a warm towel.', 'Gold straight razor on a folded towel'],
]
const prices = [['Chiskop', 'R35'], ['Cut only', 'R50'], ['Cut and dye', 'R100']]
const gallery = ['Before · 01', 'After · 01', 'Finished style · 01', 'Before · 02', 'After · 02', 'Finished style · 02']
const openingHours = [
  { label: 'Monday to Friday', start: 8, end: 19, display: '8am – 7pm' },
  { label: 'Saturday and Sunday', start: 8, end: 17, display: '8am – 5pm' },
]
const iconPaths = {
  scissors: <><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="m8.2 8.2 12.3 12.3M8.2 15.8 20.5 3.5M14 10l2 2" /></>,
  whatsapp: <path d="M20.4 3.7A11.7 11.7 0 0 0 2 17.7L.4 23.6l6-1.6a11.7 11.7 0 0 0 14-18.3ZM12.1 21a9.7 9.7 0 0 1-4.9-1.3l-.4-.2-3.6.9 1-3.5-.2-.4A9.7 9.7 0 1 1 12.1 21Zm5.3-7.2c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.2-.7.1-.2.3-.7.9-.9 1.1-.1.2-.3.2-.6.1a8 8 0 0 1-2.3-1.4 8 8 0 0 1-1.6-2c-.2-.3 0-.4.1-.6l.5-.5.3-.5c.1-.2 0-.4 0-.5L9.3 6.6c-.2-.5-.4-.5-.6-.5h-.6c-.2 0-.5.1-.8.4-.2.3-1 1-1 2.5 0 1.4 1 2.8 1.1 3 .2.2 2 3.1 5 4.4l1.7.6c.7.2 1.3.2 1.8.1.5 0 1.7-.7 1.9-1.4.3-.7.3-1.3.2-1.4l-.6-.5Z" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  door: <><path d="M3 21h18M6 21V4h12v17M10 21V7l8-3m-3 10h.1" /></>,
  award: <><circle cx="12" cy="8" r="5" /><path d="m8.5 12-2 9 5.5-3 5.5 3-2-9m-5-4L12 9.5l2-2" /></>,
  shield: <path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Zm-3.5-10 2.5 2.5 4.5-5" />,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m3 17 5-5 4 4 4-5 5 6" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  phone: <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></>,
  facebook: <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-1.5 1.5-1.5H18V2h-3c-3 0-5 2-5 5v2H7v4h3v8" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
}

function Icon({ name, size = 22 }: { name: keyof typeof iconPaths; size?: number }) {
  const filled = name === 'whatsapp'
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{iconPaths[name]}</svg>
}

function Art({ file, alt, fallback, hero = false }: { file: string; alt: string; fallback: keyof typeof iconPaths; hero?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={`${alt} (image unavailable)`} className="grid size-full place-items-center bg-panel text-gold"><Icon name={fallback} size={hero ? 72 : 44} /></div>
    : <img src={`${import.meta.env.BASE_URL}lounge/${file}.webp`} alt={alt} onError={() => setFailed(true)} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} width={hero ? 1460 : 204} height={hero ? 973 : 230} className="size-full object-cover" />
}

function Brand() {
  return <a href="#home" className="inline-flex min-h-11 w-fit items-center gap-3" aria-label={`${business} home`}>
    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/55 text-gold"><Icon name="scissors" size={19} /></span>
    <span className="grid gap-1 leading-none">
      <span className="font-display text-[18px] font-semibold tracking-wide text-gold sm:text-[20px]">{business}</span>
      <span className="text-xs font-medium tracking-[.16em] text-muted">BARBER SHOP &amp; SALON</span>
    </span>
  </a>
}

function BookingLink({ id, children }: { id: string; children: ReactNode }) {
  return <a id={id} href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button button-gold"><Icon name="whatsapp" size={20} />{children}</a>
}

function SectionTitle({ label, title, description, centred = true }: { label: string; title: string; description?: string; centred?: boolean }) {
  return <div className={`mb-8 sm:mb-10 ${centred ? 'text-center' : ''}`}>
    <p className={`eyebrow ${centred ? 'justify-center after:h-px after:w-6 after:bg-gold/60' : ''}`}>{label}</p>
    <h2 className="mt-3 font-display text-4xl leading-[1.13] text-ivory sm:text-5xl">{title}</h2>
    {description && <p className={`mt-4 max-w-xl text-muted ${centred ? 'mx-auto' : ''}`}>{description}</p>}
  </div>
}

function getOpenStatus() {
  const parts = new Intl.DateTimeFormat('en-ZA', { timeZone: 'Africa/Johannesburg', hourCycle: 'h23', hour: '2-digit', weekday: 'short' }).formatToParts(new Date())
  const weekday = parts.find(part => part.type === 'weekday')?.value
  const hour = Number(parts.find(part => part.type === 'hour')?.value)
  const hours = openingHours[weekday === 'Sat' || weekday === 'Sun' ? 1 : 0]
  return hour >= hours.start && hour < hours.end
}

function HoursStatus() {
  const [open, setOpen] = useState(getOpenStatus)
  useEffect(() => {
    const update = () => setOpen(getOpenStatus())
    const timer = window.setInterval(update, 15000)
    window.addEventListener('focus', update)
    return () => { window.clearInterval(timer); window.removeEventListener('focus', update) }
  }, [])
  return <span aria-live="polite" className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${open ? 'border-[#405642] bg-[#1a271b] text-[#bae0b9]' : 'border-line bg-panel text-muted'}`}><span className="size-2 rounded-full bg-current" />{open ? 'Open now' : 'Closed now'}</span>
}

function SocialLink({ url, name }: { url: string; name: 'instagram' | 'facebook' }) {
  const label = name === 'instagram' ? 'Instagram' : 'Facebook'
  return url
    ? <a className="social" href={url} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon name={name} /></a>
    : <span className="inline-flex items-center gap-2 text-sm text-muted"><span className="social"><Icon name={name} /></span>[{label} link]</span>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [current, setCurrent] = useState(() => window.location.hash.slice(1) || 'home')
  useEffect(() => {
    const update = () => setCurrent(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  function navLinks() {
    return navigation.map(item => {
      const id = item.toLowerCase()
      return <a key={item} href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setMenuOpen(false)} className="nav-link">{item}</a>
    })
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="sticky top-0 z-20 border-b border-line bg-ink">
      <div className="shell flex min-h-[76px] items-center justify-between gap-4">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">{navLinks()}</nav>
        <a id="whatsapp-header" href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button button-outline hidden !min-h-11 !px-4 lg:inline-flex" aria-label="Book now on WhatsApp"><Icon name="whatsapp" size={17} /> Book now</a>
        <button id="menu-toggle" type="button" aria-controls="mobile-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)} className="social lg:hidden"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} onKeyDown={event => {
        if (event.key === 'Escape') { setMenuOpen(false); document.getElementById('menu-toggle')?.focus() }
      }} className="absolute inset-x-0 top-full max-h-[70dvh] overflow-y-auto border-b border-line bg-ink px-6 py-2 lg:hidden">{navLinks()}</nav>
    </header>

    <main id="main">
      <section id="home" className="hero relative isolate overflow-hidden border-b border-line bg-[#080808]">
        <div className="hero-art"><Art file="chair" alt="Black leather barber chair with a polished gold frame" fallback="scissors" hero /></div>
        <div className="shell relative grid items-center md:min-h-[550px]">
          <div className="max-w-[640px] pb-5 pt-12 md:py-20">
            <p className="eyebrow">{town}, South Africa</p>
            <h1 className="mt-5 font-display text-[clamp(2.85rem,8.8vw,5.65rem)] leading-[1.01] tracking-[-.048em] text-ivory">Sharp cuts.<br /><em className="font-normal text-gold">Sharper style.</em></h1>
            <p className="mt-5 max-w-[410px] text-base leading-relaxed text-muted sm:text-lg">Precision cuts, fresh styling and a little time to look after yourself.</p>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
              <BookingLink id="whatsapp-hero">Book on WhatsApp</BookingLink>
              <a href="#prices" className="button button-outline">View Prices <Icon name="arrow" size={17} /></a>
            </div>
            <a href="#hours" className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-muted hover:text-gold md:mt-4"><Icon name="clock" size={17} /> See opening hours</a>
          </div>
        </div>
      </section>

      <div className="border-b border-line bg-panel">
        <ul className="shell grid py-3 sm:grid-cols-3 sm:py-0">
          {([['door', 'Walk-ins welcome'], ['award', 'Experienced stylists'], ['shield', 'Clean, hygienic tools']] as const).map(([icon, label], index) => <li key={label} className={`flex min-h-12 items-center justify-center gap-3 font-medium text-ivory sm:min-h-[79px] ${index ? 'border-t border-line sm:border-l sm:border-t-0' : ''}`}><span className="text-gold"><Icon name={icon} /></span>{label}</li>)}
        </ul>
      </div>

      <section id="services" className="section shell">
        <SectionTitle label="The service menu" title="Grooming, done right." description="From a quick trim to a fresh new look, find the service that suits you." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([name, description, alt], index) => <article key={name} className="panel overflow-hidden text-center">
            <div className="tool-art mx-auto aspect-[204/230] w-[110px] sm:w-[130px]"><Art file={`tool-${index}`} alt={alt} fallback="scissors" /></div>
            <div className="px-4 pb-6">
              <h3 className="font-display text-[22px] leading-tight text-ivory">{name}</h3>
              <p className="mt-2 text-muted">{description}</p>
            </div>
          </article>)}
          <div className="panel flex flex-col items-center justify-center gap-3 bg-[#19160f] p-6 text-center">
            <Icon name="scissors" size={28} />
            <p className="font-display text-2xl text-ivory">Time for a fresh cut?</p>
            <a className="button button-outline" href="#prices">See prices <Icon name="arrow" size={16} /></a>
          </div>
        </div>
      </section>

      <section id="prices" className="section border-y border-line bg-panel">
        <div className="shell grid gap-2 md:grid-cols-[.85fr_1.15fr] md:items-center md:gap-12">
          <div><SectionTitle label="Price list" title="Know before you go." description="Prices may change. Message us to confirm." centred={false} /></div>
          <dl className="panel divide-y divide-line bg-ink px-5 sm:px-7">
            {prices.map(([service, price]) => <div key={service} className="flex min-h-[68px] items-baseline gap-3 py-4 sm:gap-5">
              <dt className="text-ivory sm:text-lg">{service}</dt><span aria-hidden="true" className="min-w-3 flex-1 border-b-2 border-dotted border-gold/55" /><dd className="font-display text-2xl text-highlight">{price}</dd>
            </div>)}
          </dl>
        </div>
      </section>

      <section id="gallery" className="section shell">
        <SectionTitle label="The gallery" title="A closer look." description="Before-and-after cuts and finished styles." />
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3 md:gap-4">
          {gallery.map(label => <figure key={label} className="gallery-frame flex aspect-[4/3] flex-col justify-between rounded-xl border border-gold/50 p-3 sm:p-5">
            <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-muted"><span className="text-gold"><Icon name="image" size={28} /></span>Replace with real photos</div>
            <figcaption className="border-t border-line pt-2 text-sm font-medium text-highlight">{label}</figcaption>
          </figure>)}
        </div>
      </section>

      <section id="reviews" className="section border-y border-line bg-panel">
        <div className="shell">
          <SectionTitle label="Client reviews" title="What clients say." description="Reviews on this page come from real customers once added. The cards below are placeholders." />
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map(number => <article key={number} className="panel bg-ink p-6">
              <div className="flex items-center justify-between gap-2"><span aria-hidden="true" className="tracking-[.18em] text-gold">★★★★★</span><span className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">Placeholder</span></div>
              <p className="mt-4 text-ivory">[Verified customer review {number}]</p>
              <p className="mt-5 border-t border-line pt-4 text-sm text-muted">[Customer name {number}]</p>
            </article>)}
          </div>
        </div>
      </section>

      <div className="section shell grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <section id="hours">
          <SectionTitle label="Opening hours" title="Plan your visit." centred={false} />
          <div className="panel p-5 sm:p-7">
            <HoursStatus />
            <dl className="mt-3 divide-y divide-line">
              {openingHours.map(({ label, display }) => <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4"><dt className="text-ivory">{label}</dt><dd className="font-semibold text-highlight">{display}</dd></div>)}
            </dl>
            <p className="mt-2 text-sm text-muted">South African time (SAST)</p>
          </div>
        </section>

        <section id="contact">
          <SectionTitle label="Contact" title="Find us." centred={false} />
          {mapsEmbedUrl ? <iframe className="h-48 w-full rounded-xl border border-line" title={`Google Maps location for ${business}`} src={mapsEmbedUrl} loading="lazy" allowFullScreen /> :
            <div className="map-frame relative isolate grid min-h-44 place-items-center overflow-hidden rounded-xl border border-line text-center">
              <svg aria-hidden="true" viewBox="0 0 600 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full">
                <path fill="none" stroke="#30291d" strokeWidth="2" d="M-10 24 180 48 315-5M-10 80 125 95l100-39L380 77l90-36 150 10M-5 155l142-18 107 8 94 40M80-5 66 108l35 85M205-10l20 66-2 119M399-5l-20 81 39 102M535-3l-18 72 34 115M-30 113l190 6 70-23 82 13 61-8 238 38" />
                <path fill="none" stroke="#403520" strokeWidth="5" d="m-10 191 190-92 115 25L620 68M329-16l-43 56 21 150" />
              </svg>
              <div className="grid justify-items-center gap-2 rounded-lg bg-ink px-4 py-3 text-gold"><Icon name="pin" size={27} /><p className="text-sm text-ivory">[Google Maps embed]</p></div>
            </div>}
          <div className="mt-5 grid gap-3 text-muted">
            <p className="flex items-start gap-3"><span className="text-gold"><Icon name="pin" size={19} /></span><span>{address}, {town}, South Africa</span></p>
            <p className="flex items-start gap-3"><span className="text-gold"><Icon name="phone" size={19} /></span>{phone.startsWith('[') ? phone : <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="min-h-11 underline">{phone}</a>}</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <BookingLink id="whatsapp-contact">Book on WhatsApp</BookingLink><SocialLink name="instagram" url={instagramUrl} /><SocialLink name="facebook" url={facebookUrl} />
          </div>
        </section>
      </div>
    </main>

    <footer className="border-t border-line bg-[#080808] pb-24 pt-8 text-gold">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <Brand />
        <p className="text-sm">Mon–Fri 8am–7pm <span aria-hidden="true">·</span> Sat–Sun 8am–5pm</p>
        <p className="text-sm">Website by [YOUR NAME]</p>
      </div>
    </footer>

    <a href={bookingUrl} id="whatsapp-floating" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="floating-chat">
      <span className="rounded-full border border-gold/45 bg-ink px-3 py-1.5 text-sm font-semibold text-ivory shadow-lg">Chat with us</span>
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gold text-ink shadow-[0_5px_24px_#000a]"><Icon name="whatsapp" size={27} /></span>
    </a>
  </>
}
