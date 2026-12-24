import BinColumn from './BinColumn.jsx'
import { topAndBottom } from '../utils/helpers.js'

// Pallet levels shown on the card. `key` is the field name in the data.
const LEVELS = [
  { key: 'level1', label: 'Level 1', barClass: 'level-1' },
  { key: 'level4', label: 'Level 4', barClass: 'level-4' },
  { key: 'annex', label: 'Annex', barClass: 'level-annex' },
]

export default function PalletUtilisationCard({ data, selectedLevel, onSelectLevel }) {
  const allBins = LEVELS.flatMap(({ key }) => data.binLocations[key])
  const overall = topAndBottom(allBins)

  const selected = LEVELS.find((level) => level.key === selectedLevel)
  const selectedBins = selected ? topAndBottom(data.binLocations[selected.key]) : null

  // Calculate bin status breakdown for the selected level
  const getBinStatus = (bins) => {
    const empty = bins.filter(b => b.used === 0).length
    const full = bins.filter(b => b.used === b.max).length
    const partial = bins.length - empty - full
    const total = bins.length
    return {
      empty: { count: empty, percent: (empty / total) * 100 },
      partial: { count: partial, percent: (partial / total) * 100 },
      full: { count: full, percent: (full / total) * 100 },
    }
  }

  const selectedLevelStatus = selected ? getBinStatus(data.binLocations[selected.key]) : null

  return (
    <div className="pallet-card">
      <h2 className="section-title">
        <span className="section-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
            <line x1="12" y1="22.08" x2="12" y2="12"/>
          </svg>
        </span>
        Pallet Utilisation
      </h2>

      {!selected && (
        <>
          <div className="pallet-total">
            <div className="pallet-total-label">Total Utilisation</div>
            <div className="pallet-total-value">{data.total.toFixed(1)}%</div>
            <div className="pallet-progress-bar">
              <div
                className="pallet-progress-fill"
                style={{ width: `${data.total}%` }}
              />
            </div>
          </div>

          <div className="pallet-levels">
            {LEVELS.map(({ key, label, barClass }) => (
              <button
                key={key}
                type="button"
                className="pallet-level-item"
                onClick={() => onSelectLevel(key)}
              >
                <div className="level-header">
                  <span className="level-name">{label}</span>
                  <span className="level-value">{data[key].toFixed(1)}%</span>
                </div>
                <div className="level-bar">
                  <div
                    className={`level-bar-fill ${barClass}`}
                    style={{ width: `${data[key]}%` }}
                  />
                </div>
              </button>
            ))}
          </div>

          <div className="bin-columns">
            <BinColumn variant="most" bins={overall.most} />
            <BinColumn variant="least" bins={overall.least} />
          </div>
        </>
      )}

      {selected && selectedBins && (
        <div className="bin-detail-view">
          <div className="bin-detail-header">
            <h3>{selected.label}</h3>
            <button
              type="button"
              className="bin-back-btn"
              onClick={() => onSelectLevel(null)}
            >
              ← Back
            </button>
          </div>

          <div className="bin-detail-stats">
            <div className="bin-stat-card">
              <div className="bin-stat-label">Utilization</div>
              <div className="bin-stat-value">{data[selected.key].toFixed(1)}%</div>
            </div>
          </div>

          {selectedLevelStatus && (
            <div className="bin-status-card">
              <div className="bin-status-label">Bin status</div>
              <div className="bin-status-bar">
                <div
                  className="bin-status-segment bin-status-empty"
                  style={{ width: `${selectedLevelStatus.empty.percent}%` }}
                >
                  {selectedLevelStatus.empty.percent >= 10 && `${Math.round(selectedLevelStatus.empty.percent)}%`}
                </div>
                <div
                  className="bin-status-segment bin-status-partial"
                  style={{ width: `${selectedLevelStatus.partial.percent}%` }}
                >
                  {selectedLevelStatus.partial.percent >= 10 && `${Math.round(selectedLevelStatus.partial.percent)}%`}
                </div>
                <div
                  className="bin-status-segment bin-status-full"
                  style={{ width: `${selectedLevelStatus.full.percent}%` }}
                >
                  {selectedLevelStatus.full.percent >= 10 && `${Math.round(selectedLevelStatus.full.percent)}%`}
                </div>
              </div>
              <div className="bin-status-legend">
                <div className="bin-status-legend-item">
                  <div className="bin-status-legend-dot bin-status-empty"></div>
                  <span>Empty</span>
                </div>
                <div className="bin-status-legend-item">
                  <div className="bin-status-legend-dot bin-status-partial"></div>
                  <span>Partial</span>
                </div>
                <div className="bin-status-legend-item">
                  <div className="bin-status-legend-dot bin-status-full"></div>
                  <span>Full</span>
                </div>
              </div>
            </div>
          )}

          <div className="bin-columns">
            <BinColumn variant="most" bins={selectedBins.most} />
            <BinColumn variant="least" bins={selectedBins.least} />
          </div>
        </div>
      )}
    </div>
  )
}
