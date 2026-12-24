import { safePercent } from '../utils/helpers.js'

const DONUT_PATH = 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831'

export default function TransactionCard({ title, icon, data, color, type }) {
  const total = data.day + data.night
  const dayPercentage = safePercent(data.day, total)
  const nightPercentage = safePercent(data.night, total)

  return (
    <div className="transaction-card" style={{ '--card-color': color }} data-type={type}>
      <div className="transaction-header">
        <span className="transaction-icon">{icon}</span>
        <h3>{title}</h3>
      </div>

      <div className="transaction-content">
        <div className="transaction-total">
          <svg className="transaction-donut" viewBox="0 0 36 36">
            <path
              className="donut-ring"
              d={DONUT_PATH}
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="3"
            />
            <path
              className="donut-segment donut-day"
              d={DONUT_PATH}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="3"
              strokeDasharray={`${dayPercentage} ${100 - dayPercentage}`}
              strokeDashoffset="25"
            />
            <path
              className="donut-segment donut-night"
              d={DONUT_PATH}
              fill="none"
              stroke="#6366f1"
              strokeWidth="3"
              strokeDasharray={`${nightPercentage} ${100 - nightPercentage}`}
              strokeDashoffset={`${25 - dayPercentage}`}
            />
            <text x="18" y="18" textAnchor="middle" dominantBaseline="middle" fill="var(--card-color)" fontSize="8" fontWeight="700" writingMode="vertical-rl">
              {total.toLocaleString()}
            </text>
          </svg>
        </div>

        <div className="transaction-shifts">
          <div className="shift-item shift-day">
            <span className="shift-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </span>
            <span className="shift-name">Day</span>
            <div className="shift-bar-container">
              <div className="shift-bar" style={{ width: `${dayPercentage}%`, background: color }}></div>
            </div>
            <span className="shift-value">{data.day.toLocaleString()}</span>
            <span className="shift-percentage">{dayPercentage.toFixed(1)}%</span>
          </div>

          <div className="shift-item shift-night">
            <span className="shift-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </span>
            <span className="shift-name">Night</span>
            <div className="shift-bar-container">
              <div className="shift-bar" style={{ width: `${nightPercentage}%`, background: color }}></div>
            </div>
            <span className="shift-value">{data.night.toLocaleString()}</span>
            <span className="shift-percentage">{nightPercentage.toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
