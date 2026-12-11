// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change the name, contact details, prices.
//  Everything on the site reads from here.
// ─────────────────────────────────────────────────────────────

export const site = {
  brand: 'Venus Web Studio',      // brand / business name
  owner: 'Venu',                 // your name, used in "Hi, I'm ..."
  tagline: 'Websites that bring you customers.',
  city: 'Hyderabad, India',

  // Contact details
  email: 'bukkavenugopalreddy306@gmail.com',
  phone: '+91 99664 79469',
  whatsapp: '919966479469',      // digits only, with country code (used for wa.me link)
  github: 'https://github.com/venu12333',
  linkedin: '',                  // optional
  instagram: '',                 // optional

  showPrices: false,             // set true to show the package prices below
}

export const whatsappLink = (text = `Hi ${site.owner}, I'd like a website.`) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const industries = [
  {
    key: 'doctors',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=70',
    title: 'Doctors & Clinics',
    icon: 'Stethoscope',
    blurb: 'Let patients find you, see your timings and book an appointment straight from Google.',
    features: ['Appointment booking form', 'Doctor profile & qualifications', 'Services & treatments', 'Clinic location on Google Maps'],
    demo: '/demo/clinic',
  },
  {
    key: 'real-estate',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=70',
    title: 'Real Estate',
    icon: 'Building2',
    blurb: 'Show every property with photos, price and location, and collect enquiries round the clock.',
    features: ['Property listings with filters', 'Photo galleries', 'Site-visit enquiry form', 'Project & amenities pages'],
    demo: '/demo/real-estate',
  },
  {
    key: 'restaurants',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=70',
    title: 'Restaurants & Cafés',
    icon: 'UtensilsCrossed',
    blurb: 'A mouth-watering menu, table reservations and one-tap ordering on WhatsApp.',
    features: ['Digital menu with prices', 'Table reservations', 'WhatsApp ordering', 'Offers & events'],
    demo: '/demo/restaurant',
  },
  {
    key: 'business',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=70',
    title: 'Shops & Local Business',
    icon: 'Store',
    blurb: 'Salons, gyms, tutors, boutiques: a professional site that makes you look as good as you are.',
    features: ['Services & price list', 'Photo gallery', 'Customer enquiries', 'Google Business setup'],
    demo: null,
  },
]

export const projects = [
  {
    title: 'Dr. Kiranmai Reddy, Gynaecologist',
    type: 'Client project · Healthcare',
    url: 'https://drkiranmaireddy.com',
    image: '/work/drkiranmaireddy.jpg',
    description:
      'Website for an obstetrician & gynaecologist in Hyderabad: doctor profile, services, appointment requests, Google Maps and SEO so patients find her on Google.',
    tags: ['WordPress', 'SEO', 'Appointment form', 'Mobile-first'],
  },
  {
    title: 'CareWell Clinic',
    type: 'Live demo · Healthcare',
    url: '/demo/clinic',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=70',
    description: 'A complete multi-speciality clinic site with doctors, services, timings and an appointment form.',
    tags: ['React', 'Booking', 'Responsive'],
  },
  {
    title: 'GreenNest Realty',
    type: 'Live demo · Real estate',
    url: '/demo/real-estate',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=70',
    description: 'Property listings with live filters by type, budget and location, plus a site-visit enquiry form.',
    tags: ['React', 'Filters', 'Lead capture'],
  },
  {
    title: 'Spice Route Kitchen',
    type: 'Live demo · Restaurant',
    url: '/demo/restaurant',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=70',
    description: 'A restaurant site with a tabbed menu, WhatsApp ordering and table reservations.',
    tags: ['React', 'Menu', 'WhatsApp order'],
  },
]

export const features = [
  { icon: 'Smartphone', title: 'Mobile-first', text: 'Most of your customers are on phones. Every site looks perfect on any screen.' },
  { icon: 'Zap', title: 'Fast loading', text: 'Optimised images and clean code so pages open in a second, not ten.' },
  { icon: 'Search', title: 'Full SEO', text: 'Complete on-page SEO, sitemap, Search Console, Google Maps and Google Business Profile, so customers find you on Google.' },
  { icon: 'MessageCircle', title: 'WhatsApp built in', text: 'One tap and customers are chatting with you. No missed leads.' },
  { icon: 'ShieldCheck', title: 'Secure (HTTPS)', text: 'SSL certificate and safe forms, so visitors trust your site.' },
  { icon: 'Code2', title: 'Custom-coded', text: 'Every site is coded from scratch for your business. No cheap templates, no page limits.' },
]

export const process = [
  { title: 'Talk', text: 'A quick call to understand your business, customers and goals.' },
  { title: 'Design', text: 'I show you the look and layout first. Nothing is built until you like it.' },
  { title: 'Build', text: 'Your site is built, filled with your content and tested on every device.' },
  { title: 'Launch', text: 'Domain, hosting, SSL and Google set up. Your site goes live.' },
  { title: 'Support', text: 'Free maintenance & support after launch for changes and fixes.' },
]

// One all-inclusive package (prices are hidden for now: see showPrices above).
export const plan = {
  name: 'Complete Website Package',
  price: '',                     // e.g. '₹14,999' (shown only when showPrices is true)
  for: 'Everything your business needs to get customers online',
  features: [
    'Unlimited pages',
    '100% custom-coded design (no templates)',
    'Full SEO setup (on-page SEO, sitemap, Google Search Console)',
    'Google Business Profile & Google Maps',
    'Mobile-friendly & fast loading',
    'WhatsApp & call buttons',
    'Booking / enquiry forms',
    'Listings, menu or catalogue pages',
    'SSL security (HTTPS)',
    'Domain & hosting setup',
    'Free maintenance & support',
  ],
}

export const faqs = [
  { q: 'How long does a website take?', a: 'A one-page site takes about 3–5 days. A full business site usually takes 1–2 weeks, depending on how quickly the content (text and photos) is ready.' },
  { q: 'Do I need to buy a domain and hosting?', a: 'I can handle it for you. A .com or .in domain costs roughly ₹800–1,200 a year, and I’ll suggest the cheapest reliable hosting for your needs.' },
  { q: 'Can I update the website myself?', a: 'You don’t need to. Maintenance & support are free: just send me the changes on WhatsApp and I’ll update the site for you.' },
  { q: 'Will my website show up on Google?', a: 'Yes. Every site comes with full SEO: page titles and descriptions, a sitemap, Google Search Console and a properly set up Google Business Profile, which matters most for local businesses.' },
  { q: 'I don’t have photos or text. Can you help?', a: 'Yes. I can write the content with you and suggest good-quality images. For doctors, I keep the content within medical advertising guidelines.' },
]
