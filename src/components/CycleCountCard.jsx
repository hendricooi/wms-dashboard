import { safePercent } from '../utils/helpers.js'

export default function CycleCountCard({ cycleCount, color }) {
  const percentage = safePercent(
    cycleCount.counted,
    cycleCount.counted + cycleCount.notYetCounted,
  ).toFixed(1)

  return (
    <div className="inventory-accuracy-card" style={{ '--card-color': color }}>
      <div className="inventory-header-simple">
        <div className="inventory-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
            <path d="M9 12l2 2 4-4"/>
          </svg>
        </div>
        <div>
          <div className="inventory-card-title">Cycle Count Status</div>
          <div className="inventory-subtitle">{percentage}% Complete</div>
        </div>
      </div>

      <div className="cycle-stats-container">
        <div className="cycle-stats-row">
          <div className="cycle-stat-simple">
            <div className="cycle-stat-num" style={{ color: '#10b981' }}>{cycleCount.counted}</div>
            <div className="cycle-stat-text">Counted</div>
          </div>
          <div className="cycle-divider-vert"></div>
          <div className="cycle-stat-simple">
            <div className="cycle-stat-num" style={{ color: '#ef4444' }}>{Math.max(0, cycleCount.notYetCounted)}</div>
            <div className="cycle-stat-text">Not Yet</div>
          </div>
        </div>
        <div className="latest-bins-row">
          <span className="latest-label">Latest:</span>
          {cycleCount.latestBins.map((bin, idx) => (
            <span key={idx} className="bin-tag">{bin}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
