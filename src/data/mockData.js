const BIN_CAPACITY = 50

function generateMockBins(prefix, rows, cols) {
  const bins = []
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      const rowCode = `${prefix}${String(r).padStart(2, '0')}`
      const bin = `${rowCode}-${String(c).padStart(2, '0')}`
      const used = Math.floor(Math.random() * (BIN_CAPACITY + 1))
      bins.push({
        bin,
        used,
        max: BIN_CAPACITY,
        utilization: Math.round((used / BIN_CAPACITY) * 100 * 10) / 10,
      })
    }
  }
  return bins
}

// Average utilisation of a set of bins (0 when the set is empty).
const average = (bins) =>
  bins.length > 0 ? bins.reduce((sum, b) => sum + b.utilization, 0) / bins.length : 0

// TODO: replace with a real data source once one is available.
export const generateMockData = () => {
  const level1Bins = generateMockBins('A', 10, 5)
  const level4Bins = generateMockBins('D', 8, 5)
  const annexBins = generateMockBins('X', 6, 4)

  const level1 = average(level1Bins)
  const level4 = average(level4Bins)
  const annex = average(annexBins)

  // Inventory comparison (SAP vs external warehouse)
  const skus = ['ESTO', 'ESTO2']
  const sapInventory = skus.map((sku) => ({
    sku,
    quantity: Math.floor(Math.random() * 500) + 100,
  }))

  const warehouseInventory = sapInventory.map((item) => ({
    sku: item.sku,
    quantity: item.quantity + Math.floor(Math.random() * 21) - 10, // -10 to +10 variance
  }))

  const cycleCountTotal = 60
  // Counted is capped at the total so "Not Yet" can never be negative.
  const cycleCountCounted = Math.min(cycleCountTotal, Math.floor(Math.random() * 20) + 45)
  const cycleCountNotYetCounted = Math.max(0, cycleCountTotal - cycleCountCounted)

  // 3 random bin locations for the latest cycle counts
  const levels = ['A', 'D', 'X']
  const latestBins = Array.from({ length: 3 }, () => {
    const randomLevel = levels[Math.floor(Math.random() * levels.length)]
    const randomRow = String(Math.floor(Math.random() * 10) + 1).padStart(2, '0')
    const randomCol = String(Math.floor(Math.random() * 5) + 1).padStart(2, '0')
    return `${randomLevel}${randomRow}-${randomCol}`
  })

  // Closed is derived from total and open, so the e-shipment numbers always reconcile.
  const eShipmentTotal = Math.floor(Math.random() * 50) + 100
  const eShipmentOpen = Math.floor(Math.random() * 20) + 10

  return {
    palletUtilisation: {
      total: (level1 + level4 + annex) / 3,
      level1,
      level4,
      annex,
      binLocations: {
        level1: level1Bins,
        level4: level4Bins,
        annex: annexBins,
      },
    },
    tempRH: {
      temperature: Math.round((Math.random() * 8 + 18) * 10) / 10,
      humidity: Math.round(Math.random() * 30 + 35),
    },
    inbound: {
      total: Math.floor(Math.random() * 150) + 50,
      day: Math.floor(Math.random() * 80) + 30,
      night: Math.floor(Math.random() * 70) + 20,
    },
    transfer: {
      total: Math.floor(Math.random() * 120) + 40,
      day: Math.floor(Math.random() * 70) + 20,
      night: Math.floor(Math.random() * 50) + 15,
    },
    outbound: {
      total: Math.floor(Math.random() * 200) + 80,
      day: Math.floor(Math.random() * 120) + 40,
      night: Math.floor(Math.random() * 80) + 30,
    },
    sapInventory,
    warehouseInventory,
    cycleCount: {
      total: cycleCountTotal,
      counted: cycleCountCounted,
      notYetCounted: cycleCountNotYetCounted,
      latestBins,
    },
    eShipment: {
      total: eShipmentTotal,
      open: eShipmentOpen,
      // Capped at the total, so closed can never be above 100%.
      closed: Math.min(eShipmentTotal, Math.max(0, eShipmentTotal - eShipmentOpen)),
    },
  }
}
