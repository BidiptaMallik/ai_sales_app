import { useEffect, useMemo, useState } from 'react'
import { getProducts, getStores } from '../api/forecast'
import type { Product, Store } from '../api/types'
import ChatPanel from '../components/ChatPanel'
import TrendBackdrop from '../components/TrendBackdrop'

const TICKER_ITEMS = [
  'REVENUE INSIGHTS',
  'STORE PERFORMANCE',
  'CATEGORY TRENDS',
  'DEMAND SIGNALS',
  'RISK DETECTION',
  'AI SALES COPILOT',
]

function AnalyticsChatPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [stores, setStores] = useState<Store[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [selectedStoreId, setSelectedStoreId] = useState('')

  useEffect(() => {
    Promise.all([getProducts(), getStores()])
      .then(([productList, storeList]) => {
        setProducts(productList)
        setStores(storeList)
      })
      .catch(() => setLoadError('Could not connect to backend.'))
  }, [])

  const categories = useMemo(() => [...new Set(products.map((product) => product.category))], [products])
  const selectedStoreName = stores.find((store) => store.store_id === selectedStoreId)?.store_name ?? ''

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-top-row">
          <div className="header-title-group">
            <span className="header-icon-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <polyline points="8,11 11,8 14,10 17,7" />
              </svg>
            </span>
            <div>
              <h1>Ask Your Data</h1>
              <p className="subtitle">Ask business questions in plain language, answered from real Databricks data</p>
            </div>
          </div>
          <span className="live-pill">
            <span className="live-pill-dot" aria-hidden="true" />
            AI Sales Copilot
          </span>
        </div>

        <div className="header-ticker" aria-hidden="true">
          <div className="header-ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
              <span key={index} className="header-ticker-chip">
                <span className="header-ticker-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <TrendBackdrop />
      </header>

      {loadError && <div className="banner error-banner">{loadError}</div>}

      <div className="analytics-studio">
        <aside className="studio-sidebar">
          {stores.length > 0 && (
            <div className="panel selector">
              <div className="selector-header">
                <h2>Store Context</h2>
                <span className="selector-badge">Filter</span>
              </div>
              <label className={`selector-field ${selectedStoreId ? 'selector-field--active' : ''}`}>
                <span>Store (optional — enables store-specific questions)</span>
                <select value={selectedStoreId} onChange={(event) => setSelectedStoreId(event.target.value)}>
                  <option value="">None selected</option>
                  {stores.map((store) => (
                    <option key={store.store_id} value={store.store_id}>
                      {store.store_name} ({store.city})
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}

          <div className="panel">
            <h2>Sales Copilot Guide</h2>
            <div className="studio-tips">
              <div className="studio-tip-item">
                <span className="studio-tip-dot" aria-hidden="true" />
                <span>Compare category performance &amp; revenue velocity</span>
              </div>
              <div className="studio-tip-item">
                <span className="studio-tip-dot" aria-hidden="true" />
                <span>Spot at-risk SKUs &amp; downward store trends</span>
              </div>
              <div className="studio-tip-item">
                <span className="studio-tip-dot" aria-hidden="true" />
                <span>Filter by a store to unlock localized insights</span>
              </div>
            </div>
          </div>
        </aside>

        <ChatPanel categories={categories} selectedStoreId={selectedStoreId} selectedStoreName={selectedStoreName} />
      </div>
    </div>
  )
}

export default AnalyticsChatPage
