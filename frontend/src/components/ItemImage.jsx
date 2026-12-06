import { CATEGORY_ICONS } from '../utils/constants.js'
import { imageSrc } from '../utils/format.js'

/** Item photo, or a quiet category icon when there is none. */
export default function ItemImage({ item, className = '', iconSize = 32 }) {
  const src = imageSrc(item.imageUrl)
  const Icon = CATEGORY_ICONS[item.category] || CATEGORY_ICONS.Other
  return src ? (
    <img src={src} alt={item.itemName} loading="lazy" className={`object-cover ${className}`} />
  ) : (
    <div className={`grid place-items-center bg-sunken text-ink-3 ${className}`} role="img" aria-label={`${item.category} item`}>
      <Icon size={iconSize} strokeWidth={1.5} />
    </div>
  )
}
