import { asset } from '../data/portfolio'

export function BrandIcon({ name, size }: { name: string; size: number }) {
  return <svg width={size} height={size} aria-hidden="true" fill="currentColor">
    <use href={`${asset('images/brand-icons.svg')}?v=2#${name}`} />
  </svg>
}
