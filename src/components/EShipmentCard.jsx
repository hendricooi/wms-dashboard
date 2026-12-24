import { safePercent } from '../utils/helpers.js'

// Closed/open split bar plus three stat tiles.
// Values are clamped so the bar and the percentage can never exceed 100%.
export default function EShipmentCard({ eShipment, color }) {
  const total = Math.max(0, eShipment.total)
  const open = Math.min(Math.max(0, eShipment.open), total)
  const closed = Math.min(Math.max(0, eShipment.closed), total)
  const closeRate = Math.min(100, safePercent(closed, total))

  const tiles = [
    { label: 'Total', value: total, color: '#4da3ff' },
    { label: 'Open', value: open, color: '#fbbf24' },
    { label: 'Closed', value: closed, color: '#10b981' },
  ]

  return (
    <div className="inventory-accuracy-card" style={{ '--card-color': color }}>
      <div className="eshipment-head">
        <div className="inventory-header-simple">
          <div className="inventory-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
            </svg>
          </div>
          <div>
            <div className="inventory-card-title">E-Shipment</div>
            <div className="inventory-subtitle">{total} total shipments</div>
          </div>
        </div>
        <div className="eshipment-rate">
          <span className="eshipment-rate-value">{closeRate.toFixed(1)}%</span>
          <span className="eshipment-rate-label">Closed</span>
        </div>
      </div>

      <div className="eshipment-bar" role="img" aria-label={`${closed} closed and ${open} open of ${total}`}>
        <div className="eshipment-bar-closed" style={{ width: `${closeRate}%` }} />
        <div className="eshipment-bar-open" />
      </div>

      <div className="eshipment-tiles">
        {tiles.map((t) => (
          <div key={t.label} className="eshipment-tile" style={{ '--tile-color': t.color }}>
            <div className="eshipment-tile-value">{t.value}</div>
            <div className="eshipment-tile-label">{t.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
