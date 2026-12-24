// One column of the bin list: either the most or least utilised bins.
// Each bin code is prefixed with a zone chip showing the level (L1, L4, Annex).
export default function BinColumn({ variant, bins }) {
  const isMost = variant === 'most'
  const iconLines = isMost
    ? ['23 6 13.5 15.5 8.5 10.5 1 18', '17 6 23 6 23 12']
    : ['23 18 13.5 8.5 8.5 13.5 1 6', '17 18 23 18 23 12']

  const getZoneInfo = (bin) => {
    const prefix = bin[0]
    if (prefix === 'A') return { label: 'L1', color: '#22d3ee' } // Level 1 cyan
    if (prefix === 'D') return { label: 'L4', color: '#f59e0b' } // Level 4 amber
    if (prefix === 'N') return { label: 'AX', color: '#10b981' } // Annex green
    return { label: prefix, color: '#4da3ff' }
  }

  return (
    <div className="bin-column">
      <h4 className={`bin-column-title ${isMost ? 'bin-title-most' : 'bin-title-least'}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign: 'middle', marginRight: '0.5rem' }}>
          <polyline points={iconLines[0]} />
          <polyline points={iconLines[1]} />
        </svg>
        {isMost ? 'Most Utilized' : 'Least Utilized'}
      </h4>
      <div className="bin-items">
        {bins.map((b) => {
          const zone = getZoneInfo(b.bin)
          return (
            <div key={b.bin} className="bin-item">
              <span className="bin-zone-chip" style={{ backgroundColor: zone.color, color: '#0a0e1a' }}>
                {zone.label}
              </span>
              <span className="bin-code">{b.bin}</span>
              <span className="bin-count">{b.used}/{b.max}</span>
              <span className={`bin-util ${isMost ? 'bin-util-high' : 'bin-util-low'}`}>
                {b.utilization.toFixed(1)}%
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
