import { useEffect, useState } from 'react'
import { getProducts, getStores } from '../api/forecast'
import type { Product, Store } from '../api/types'
import ProductStoreSelector from '../components/ProductStoreSelector'
import ForecastChart from '../components/ForecastChart'
import ExplanationPanel from '../components/ExplanationPanel'
import KPIBar from '../components/KPIBar'
import PipelineControl from '../components/PipelineControl'
import TrendBackdrop from '../components/TrendBackdrop'

const TICKER_ITEMS = [
  'REVENUE VELOCITY',
  'FORECAST HORIZON',
  'STORE CONVERSION',
  'PIPELINE SYNC',
  'DEMAND PULSE',
  'SKU MOMENTUM',
]

function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [stores, setStores] = useState<Store[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)

  const [selectedProductId, setSelectedProductId] = useState('')
  const [selectedStoreId, setSelectedStoreId] = useState('')

  useEffect(() => {
    Promise.all([getProducts(), getStores()])
      .then(([productList, storeList]) => {
        setProducts(productList)
        setStores(storeList)
      })
      .catch(() => setLoadError('Could not connect to backend.'))
  }, [])

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-top-row">
          <div className="header-title-group">
            <span className="header-icon-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3,17 9,11 13,15 21,6" />
                <polyline points="15,6 21,6 21,12" />
              </svg>
            </span>
            <div>
              <h1>Smart Sales Forecaster</h1>
              <p className="subtitle">See what your stores will sell next</p>
            </div>
          </div>
          <span className="live-pill">
            <span className="live-pill-dot" aria-hidden="true" />
            Live Revenue Intelligence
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

      <KPIBar />

      <div className="command-deck">
        <ProductStoreSelector
          products={products}
          stores={stores}
          selectedProductId={selectedProductId}
          selectedStoreId={selectedStoreId}
          onSelectProduct={setSelectedProductId}
          onSelectStore={setSelectedStoreId}
        />

        <PipelineControl />
      </div>

      <div className="dashboard-grid">
        <ForecastChart productId={selectedProductId} storeId={selectedStoreId} />

        {selectedProductId && selectedStoreId ? (
          <ExplanationPanel
            key={`${selectedProductId}-${selectedStoreId}`}
            productId={selectedProductId}
            storeId={selectedStoreId}
          />
        ) : (
          <div className="panel explanation-panel empty-state">
            <p>Select a product and store to explain the forecast.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
