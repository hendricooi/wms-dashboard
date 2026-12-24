# WMS Dashboard

Warehouse management dashboard for TF-AMD Bayan Lepas, built with React 19 and Vite.

It shows:
- Pallet utilisation by level (Level 1, Level 4, Annex), with per-bin drill-down
- Inbound (GR), transfer and outbound (issuing) activity, split into day and night shifts
- Inventory accuracy (SAP vs external warehouse), cycle count status and e-shipment status
- Temperature and humidity

> **Note:** The data is currently randomly generated (`src/data/mockData.js`) and refreshes every 30 seconds. Replace `generateMockData` with a real data source when one is available.

## Getting started

```bash
npm install
npm run dev       # dev server on http://localhost:5173 (also reachable on your network)
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # lint with oxlint
```

## Project structure

```
src/
├── App.jsx                        Layout and data refresh
├── main.jsx                       Entry point
├── components/                    Dashboard cards
│   ├── PalletUtilisationCard.jsx
│   ├── BinColumn.jsx
│   ├── TransactionCard.jsx
│   ├── InventoryAccuracyCard.jsx
│   ├── CycleCountCard.jsx
│   └── EShipmentCard.jsx
├── data/mockData.js               Mock data generator
├── utils/helpers.js               Percentage and bin-sorting helpers
├── assets/                        Inbound, transfer and outbound icons
└── App.css, index.css             Styles
```
