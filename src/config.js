// Edit these before launch. Empty values are hidden in production.
export const COMPANY = {
  name: 'ANA Transportation Inc.',
  usdot: '4302389',
  mc: '1675753',
  phone: '',    // e.g. '(555) 000-0000'
  email: 'anatransportation2024@gmail.com',
  address: {
    street: '9417 Kirkwood Rd, Unit B',
    city: 'Philadelphia',
    state: 'PA',
    postalCode: '19114',
    country: 'US',
  },
  hours: '',    // e.g. 'Mon-Fri 8am-6pm'
}

export function formatCompanyAddress(address = COMPANY.address, { includeCountry = true } = {}) {
  if (!address || !address.street) return ''
  const cityLine = [address.city, [address.state, address.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ')
  const parts = [address.street, cityLine]
  if (includeCountry && address.country) {
    parts.push(address.country === 'US' ? 'United States' : address.country)
  }
  return parts.filter(Boolean).join(', ')
}

export function getCompanyMapsUrl(address = COMPANY.address) {
  const query = formatCompanyAddress(address, { includeCountry: true })
  return query ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` : null
}

// Weekly gross figures reflect loads paying $3.00 per mile (3 RPM).
export const DRIVER = {
  cpm: '$0.75',
  share: '32%',
  monthly: [['Insurance', '$500'], ['ELD', '$150']],
  oneTime: [['Sign-on / sign-in', '$500']],
  gross: {
    team: '$18,000–$20,000',
    solo: '$13,000–$15,000+',
    rate: '$3.00/mi (3 RPM)',
  },
}
export const OWNER = {
  dispatch: '10%',
  freight: 'Street loads, mostly dedicated lanes',
  monthly: [['Insurance', '$500'], ['ELD', '$150']],
  escrow: '$2,500',
}
export const STEPS = [
  ['Choose your opportunity', 'Company driver or owner-operator.'],
  ['Submit your application', 'Fill in the short online form.'],
  ['Speak with the ANA team', 'Ask about terms, costs and loads.'],
  ['Complete onboarding', 'Finish the steps the team gives you.'],
]
