import { safePercent } from '../utils/helpers.js'

export default function InventoryAccuracyCard({ sapInventory, warehouseInventory, color }) {
  const totalVariance = sapInventory.reduce((sum, item, idx) => {
    return sum + Math.abs(item.quantity - warehouseInventory[idx].quantity)
  }, 0)

  const totalSAPQty = sapInventory.reduce((sum, item) => sum + item.quantity, 0)
  const accuracy = safePercent(totalSAPQty - totalVariance, totalSAPQty).toFixed(1)

  return (
    <div className="inventory-accuracy-card" style={{ '--card-color': color }}>
      <div className="inventory-header-simple">
        <div className="inventory-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 11l3 3L22 4"/>
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
          </svg>
        </div>
        <div>
          <div className="inventory-card-title">Inventory Accuracy</div>
          <div className="inventory-subtitle">SAP vs Warehouse • {accuracy}%</div>
        </div>
      </div>

      <div className="sap-warehouse-simple">
        <div className="simple-section-label">SAP - Ext Warehouse</div>
        <div className="sap-wh-list">
          {sapInventory.map((sapItem, idx) => {
            const whItem = warehouseInventory[idx]
            const variance = sapItem.quantity - whItem.quantity

            return (
              <div key={sapItem.sku} className="sap-wh-row">
                <span className="sku-label">{sapItem.sku}</span>
                <div className="quantities-row">
                  <span className="qty-simple">SAP: <strong>{sapItem.quantity}</strong></span>
                  <span className="qty-divider">|</span>
                  <span className="qty-simple">WH: <strong>{whItem.quantity}</strong></span>
                  <span className={`variance-simple ${variance > 0 ? 'variance-positive' : variance < 0 ? 'variance-negative' : 'variance-zero'}`}>
                    {variance > 0 ? '+' : ''}{variance}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
