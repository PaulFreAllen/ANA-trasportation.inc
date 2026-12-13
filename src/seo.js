export const SITE_URL = 'https://ana-transportation.us.com'

export const ROUTE_SEO = [
  {
    path: '/',
    slug: '',
    title: 'ANA Transportation | Company Drivers & Owner-Operators',
    description:
      'ANA Transportation Inc. (USDOT 4302389, MC 1675753) is hiring company drivers ($0.75/mile or 32% of gross) and owner-operators (10% dispatch fee) across the US.',
  },
  {
    path: '/about',
    slug: 'about',
    title: 'About | ANA Transportation',
    description:
      'Learn about ANA Transportation Inc. (USDOT 4302389, MC 1675753), a US trucking company with its own dispatch team hiring company drivers and owner-operators.',
  },
  {
    path: '/drivers',
    slug: 'drivers',
    title: 'Company Drivers | ANA Transportation',
    description:
      'Explore company driver pay ($0.75/mile or 32% of gross), solo and team weekly gross at $3.00/mile, monthly insurance and ELD costs, and sign-on fees at ANA Transportation.',
  },
  {
    path: '/owner-operators',
    slug: 'owner-operators',
    title: 'Owner-Operators | ANA Transportation',
    description:
      'Partner with ANA Transportation Inc. as an owner-operator: 10% gross dispatch fee, street loads on mostly dedicated lanes, $500/mo insurance, $150/mo ELD, and $2,500 escrow.',
  },
  {
    path: '/contact',
    slug: 'contact',
    title: 'Contact | ANA Transportation',
    description:
      'Contact the ANA Transportation Inc. team (USDOT 4302389, MC 1675753) with questions about driver pay, owner-operator dispatch terms, costs, or onboarding.',
  },
  {
    path: '/apply',
    slug: 'apply',
    title: 'Apply | ANA Transportation',
    description:
      'Apply online for solo or team company driver or owner-operator opportunities with ANA Transportation Inc. (USDOT 4302389, MC 1675753).',
  },
]

export function getRouteSeo(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return ROUTE_SEO.find(r => r.path === clean) || null
}
