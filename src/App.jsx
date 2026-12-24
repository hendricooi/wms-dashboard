import { useState, useEffect } from 'react'
import './App.css'
import inboundIcon from './assets/inbound.png'
import transferIcon from './assets/transfer.png'
import outboundIcon from './assets/outbound.png'
import { generateMockData } from './data/mockData.js'
import PalletUtilisationCard from './components/PalletUtilisationCard.jsx'
import TransactionCard from './components/TransactionCard.jsx'
import InventoryAccuracyCard from './components/InventoryAccuracyCard.jsx'
import CycleCountCard from './components/CycleCountCard.jsx'
import EShipmentCard from './components/EShipmentCard.jsx'

const REFRESH_INTERVAL_MS = 30000
const ICON_STYLE = { width: '90px', height: '48px', filter: 'brightness(0) invert(1)', objectFit: 'contain' }

function App() {
  // Lazy initialiser: generate the mock data once, not on every render.
  const [data, setData] = useState(() => generateMockData())
  const [selectedLevel, setSelectedLevel] = useState(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateMockData())
    }, REFRESH_INTERVAL_MS)

    return () => clearInterval(interval)
  }, [])

  // Scale the fixed 1920x1080 canvas to fit the window (letterboxed, never cropped).
  useEffect(() => {
    const fit = () => {
      const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080)
      document.documentElement.style.setProperty('--scale', scale)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const today = new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const currentTime = new Date().toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-title">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.6))' }}>
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <h1>
            WMS <span className="dashboard-title-highlight">DASHBOARD</span>
          </h1>
          <span className="dashboard-location">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            TF-AMD BAYAN LEPAS
          </span>
        </div>
        <div className="dashboard-info">
          <div className="dashboard-datetime">
            <span className="dashboard-date">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              {today}
            </span>
            <span className="dashboard-time">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              {currentTime}
            </span>
          </div>
          <div className="dashboard-tempRH">
            <div className="tempRH-item">
              <span className="tempRH-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
                </svg>
              </span>
              <span className="tempRH-label">Temp</span>
              <span className="tempRH-value">{data.tempRH.temperature}°C</span>
            </div>
            <div className="tempRH-divider" />
            <div className="tempRH-item">
              <span className="tempRH-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                </svg>
              </span>
              <span className="tempRH-label">RH</span>
              <span className="tempRH-value">{data.tempRH.humidity}%</span>
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="main-grid">
          <div className="pallet-section">
            <PalletUtilisationCard
              data={data.palletUtilisation}
              selectedLevel={selectedLevel}
              onSelectLevel={setSelectedLevel}
            />
          </div>

          <div className="transactions-section">
            <TransactionCard
              title="Inbound (GR)"
              icon={<img src={inboundIcon} alt="inbound" style={ICON_STYLE} />}
              data={data.inbound}
              color="#22d3ee"
              type="inbound"
            />
            <TransactionCard
              title="Transfer"
              icon={<img src={transferIcon} alt="transfer" style={ICON_STYLE} />}
              data={data.transfer}
              color="#a78bfa"
              type="transfer"
            />
            <TransactionCard
              title="Outbound (Issuing)"
              icon={<img src={outboundIcon} alt="outbound" style={ICON_STYLE} />}
              data={data.outbound}
              color="#10b981"
              type="outbound"
            />
          </div>
        </div>

        <div className="metrics-row">
          <InventoryAccuracyCard
            sapInventory={data.sapInventory}
            warehouseInventory={data.warehouseInventory}
            color="#22d3ee"
          />
          <CycleCountCard
            cycleCount={data.cycleCount}
            color="#10b981"
          />
          <EShipmentCard
            eShipment={data.eShipment}
            color="#f59e0b"
          />
        </div>
      </main>

      <footer className="dashboard-footer">
        <span className="footer-tagline">
          SMART WAREHOUSE • REAL-TIME TRACKING • OPTIMIZED OPERATIONS
        </span>
      </footer>
    </div>
  )
}

export default App
