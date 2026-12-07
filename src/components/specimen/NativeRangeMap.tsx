import { assetPath } from '../../lib/assets'
import { nativeRegions } from '../../data/nativeRegions'
import { useI18n } from '../../lib/i18n'
import type { NativeRegionId } from '../../types'

type NativeRangeMapProps = {
  regionIds: NativeRegionId[]
  caption: string
}

function toPercent(lon: number, lat: number) {
  const latMax = 85
  const latMin = -60
  const x = ((lon + 180) / 360) * 100
  const y = ((latMax - lat) / (latMax - latMin)) * 100
  return {
    left: `${Math.min(98, Math.max(2, x))}%`,
    top: `${Math.min(96, Math.max(4, y))}%`,
  }
}

export function NativeRangeMap({ regionIds, caption }: NativeRangeMapProps) {
  const { localize, t } = useI18n()
  const active = regionIds.map((id) => nativeRegions[id])

  return (
    <figure className="border border-rule bg-paper p-4 md:p-6">
      <div className="relative overflow-hidden bg-[#F5F3EC]">
        <img
          src={assetPath('maps/world-blank.svg')}
          alt=""
          className="block w-full"
          width={1603}
          height={742}
        />
        {active.map((region) => {
          const pos = toPercent(region.lon, region.lat)
          return (
            <span
              key={region.id}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: pos.left, top: pos.top }}
            >
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-forest/20" />
                <span className="absolute inset-2 rounded-full bg-forest/35" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-forest" />
              </span>
              <span className="sr-only">{localize(region.label)}</span>
            </span>
          )
        })}
      </div>
      <figcaption className="mt-4 space-y-2">
        <p className="ff-meta">{caption}</p>
        <ul className="space-y-1 text-sm text-ink-muted">
          {active.map((region) => (
            <li key={region.id}>{localize(region.label)}</li>
          ))}
        </ul>
        <p className="text-xs text-ink-faint">{t('specimen.nativeMapNote')}</p>
      </figcaption>
    </figure>
  )
}
