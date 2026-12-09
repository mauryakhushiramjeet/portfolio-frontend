import { imgUrl } from '../store/http'

// Circular profile image; falls back to initials
export default function Avatar({ src, name = '', className = '' }) {
  const initials = name.split(' ').map((w) => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase() || '?'
  return src
    ? <img src={imgUrl(src)} alt={name} className={`rounded-full object-cover ${className}`} />
    : <span className={`flex items-center justify-center rounded-full bg-gradient-to-br from-accent to-indigo-800 font-semibold text-white ${className}`}>{initials}</span>
}
