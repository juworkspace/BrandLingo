import { brandLogoIds } from '../data/brandLogos'

const logos = new Set<string>(brandLogoIds)

export function BrandLogo({ brand }: { brand: string }) {
  const id = brand.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '').replace(/\s+/g, '-')
  if (!logos.has(id)) return null
  return <img className="brand-logo" data-brand={id} src={`${import.meta.env.BASE_URL}images/brands/${id}.png`} alt="" width={44} height={25} decoding="async" />
}
