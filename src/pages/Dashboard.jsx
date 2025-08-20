import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendUp, 
  TrendDown, 
  Wallet, 
  Lightning, 
  Eye,
  EyeSlash,
  Plus,
  Minus,
  ArrowUp,
  ArrowDown,
  Circle,
  Play,
  Pause
} from '@phosphor-icons/react'
import './Dashboard.css'

const Dashboard = () => {
  const [balance, setBalance] = useState(50000)
  const [hideBalance, setHideBalance] = useState(false)
  const [selectedCrypto, setSelectedCrypto] = useState('BTC')
  const [isTrading, setIsTrading] = useState(false)
  const [trades, setTrades] = useState([])
  const [portfolio, setPortfolio] = useState({
    BTC: { amount: 0.5, value: 32500 },
    ETH: { amount: 2.3, value: 5750 },
    ADA: { amount: 1000, value: 450 }
  })

  // Mock crypto data with real-time simulation
  const [cryptoData, setCryptoData] = useState({
    BTC: { 
      price: 65000, 
      change: 2.45, 
      volume: '28.5B',
      high: 66200,
      low: 63800,
      chart: Array.from({length: 24}, (_, i) => 65000 + Math.sin(i/4) * 1000 + Math.random() * 500)
    },
    ETH: { 
      price: 2500, 
      change: -1.23, 
      volume: '15.2B',
      high: 2580,
      low: 2450,
      chart: Array.from({length: 24}, (_, i) => 2500 + Math.sin(i/3) * 100 + Math.random() * 50)
    },
    ADA: { 
      price: 0.45, 
      change: 5.67, 
      volume: '2.1B',
      high: 0.47,
      low: 0.42,
      chart: Array.from({length: 24}, (_, i) => 0.45 + Math.sin(i/5) * 0.02 + Math.random() * 0.01)
    },
    SOL: { 
      price: 145, 
      change: 3.21, 
      volume: '5.8B',
      high: 148,
      low: 140,
      chart: Array.from({length: 24}, (_, i) => 145 + Math.sin(i/4) * 5 + Math.random() * 3)
    }
  })

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCryptoData(prev => {
        const updated = { ...prev }
        Object.keys(updated).forEach(crypto => {
          const change = (Math.random() - 0.5) * 0.02 // ±1% change
          updated[crypto].price *= (1 + change)
          updated[crypto].change = ((updated[crypto].price / prev[crypto].price - 1) * 100)
          
          // Update chart data
          updated[crypto].chart = [...updated[crypto].chart.slice(1), updated[crypto].price]
        })
        return updated
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const executeTrade = (type, amount) => {
    const currentPrice = cryptoData[selectedCrypto].price
    const tradeValue = amount * currentPrice
    
    if (type === 'buy' && tradeValue <= balance) {
      setBalance(prev => prev - tradeValue)
      setPortfolio(prev => ({
        ...prev,
        [selectedCrypto]: {
          amount: (prev[selectedCrypto]?.amount || 0) + amount,
          value: (prev[selectedCrypto]?.value || 0) + tradeValue
        }
      }))
      
      setTrades(prev => [{
        id: Date.now(),
        type: 'buy',
        crypto: selectedCrypto,
        amount,
        price: currentPrice,
        value: tradeValue,
        timestamp: new Date().toLocaleTimeString()
      }, ...prev].slice(0, 10))
    } else if (type === 'sell' && portfolio[selectedCrypto]?.amount >= amount) {
      setBalance(prev => prev + tradeValue)
      setPortfolio(prev => ({
        ...prev,
        [selectedCrypto]: {
          amount: prev[selectedCrypto].amount - amount,
          value: prev[selectedCrypto].value - tradeValue
        }
      }))
      
      setTrades(prev => [{
        id: Date.now(),
        type: 'sell',
        crypto: selectedCrypto,
        amount,
        price: currentPrice,
        value: tradeValue,
        timestamp: new Date().toLocaleTimeString()
      }, ...prev].slice(0, 10))
    }
  }

  const totalPortfolioValue = Object.values(portfolio).reduce((sum, asset) => sum + asset.value, 0) + balance

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Trading Dashboard</h1>
          <div className="ai-status">
            <Lightning size={20} />
            <span>AI Trading Active</span>
            <div className="status-indicator active"></div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Portfolio Overview */}
        <motion.div 
          className="dashboard-card portfolio-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="card-header">
            <h3>Portfolio Overview</h3>
            <button 
              className="hide-balance-btn"
              onClick={() => setHideBalance(!hideBalance)}
            >
              {hideBalance ? <EyeSlash size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <div className="portfolio-stats">
            <div className="stat-item">
              <span className="stat-label">Total Balance</span>
              <span className="stat-value">
                {hideBalance ? '••••••' : `$${totalPortfolioValue.toLocaleString()}`}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Available Cash</span>
              <span className="stat-value">
                {hideBalance ? '••••••' : `$${balance.toLocaleString()}`}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Today's P&L</span>
              <span className="stat-value positive">+$2,847.32</span>
            </div>
          </div>
        </motion.div>

        {/* Crypto Market */}
        <motion.div 
          className="dashboard-card market-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="card-header">
            <h3>Market Overview</h3>
          </div>
          <div className="crypto-list">
            {Object.entries(cryptoData).map(([symbol, data]) => (
              <div 
                key={symbol}
                className={`crypto-item ${selectedCrypto === symbol ? 'selected' : ''}`}
                onClick={() => setSelectedCrypto(symbol)}
              >
                <div className="crypto-info">
                  <div className="crypto-symbol">{symbol}</div>
                  <div className="crypto-price">${data.price.toFixed(symbol === 'ADA' ? 4 : 0)}</div>
                </div>
                <div className={`crypto-change ${data.change >= 0 ? 'positive' : 'negative'}`}>
                  {data.change >= 0 ? <TrendUp size={16} /> : <TrendDown size={16} />}
                  {Math.abs(data.change).toFixed(2)}%
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trading Interface */}
        <motion.div 
          className="dashboard-card trading-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="card-header">
            <h3>Trade {selectedCrypto}</h3>
            <div className="trading-controls">
              <button 
                className={`ai-toggle ${isTrading ? 'active' : ''}`}
                onClick={() => setIsTrading(!isTrading)}
              >
                {isTrading ? <Pause size={16} /> : <Play size={16} />}
                AI {isTrading ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
          
          <div className="price-display">
            <div className="current-price">
              ${cryptoData[selectedCrypto].price.toFixed(selectedCrypto === 'ADA' ? 4 : 0)}
            </div>
            <div className={`price-change ${cryptoData[selectedCrypto].change >= 0 ? 'positive' : 'negative'}`}>
              {cryptoData[selectedCrypto].change >= 0 ? '+' : ''}{cryptoData[selectedCrypto].change.toFixed(2)}%
            </div>
          </div>

          <div className="trading-buttons">
            <button 
              className="trade-btn buy-btn"
              onClick={() => executeTrade('buy', 0.1)}
            >
              <ArrowUp size={20} />
              Buy {selectedCrypto}
            </button>
            <button 
              className="trade-btn sell-btn"
              onClick={() => executeTrade('sell', 0.1)}
              disabled={!portfolio[selectedCrypto]?.amount}
            >
              <ArrowDown size={20} />
              Sell {selectedCrypto}
            </button>
          </div>

          <div className="quick-amounts">
            <span>Quick Buy:</span>
            <div className="amount-buttons">
              <button onClick={() => executeTrade('buy', 0.01)}>$100</button>
              <button onClick={() => executeTrade('buy', 0.05)}>$500</button>
              <button onClick={() => executeTrade('buy', 0.1)}>$1000</button>
            </div>
          </div>
        </motion.div>

        {/* Chart */}
        <motion.div 
          className="dashboard-card chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="card-header">
            <h3>{selectedCrypto} Price Chart</h3>
          </div>
          <div className="chart-container">
            <div className="chart">
              <svg width="100%" height="200" viewBox="0 0 400 200">
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                
                {/* Chart line */}
                <polyline
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  points={cryptoData[selectedCrypto].chart.map((price, index) => {
                    const x = (index / (cryptoData[selectedCrypto].chart.length - 1)) * 400
                    const minPrice = Math.min(...cryptoData[selectedCrypto].chart)
                    const maxPrice = Math.max(...cryptoData[selectedCrypto].chart)
                    const y = 180 - ((price - minPrice) / (maxPrice - minPrice)) * 160
                    return `${x},${y}`
                  }).join(' ')}
                />
                
                {/* Chart area fill */}
                <polygon
                  fill="url(#chartGradient)"
                  points={`0,180 ${cryptoData[selectedCrypto].chart.map((price, index) => {
                    const x = (index / (cryptoData[selectedCrypto].chart.length - 1)) * 400
                    const minPrice = Math.min(...cryptoData[selectedCrypto].chart)
                    const maxPrice = Math.max(...cryptoData[selectedCrypto].chart)
                    const y = 180 - ((price - minPrice) / (maxPrice - minPrice)) * 160
                    return `${x},${y}`
                  }).join(' ')} 400,180`}
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Holdings */}
        <motion.div 
          className="dashboard-card holdings-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="card-header">
            <h3>Your Holdings</h3>
          </div>
          <div className="holdings-list">
            {Object.entries(portfolio).map(([symbol, data]) => (
              data.amount > 0 && (
                <div key={symbol} className="holding-item">
                  <div className="holding-info">
                    <span className="holding-symbol">{symbol}</span>
                    <span className="holding-amount">{data.amount.toFixed(4)}</span>
                  </div>
                  <div className="holding-value">
                    ${data.value.toLocaleString()}
                  </div>
                </div>
              )
            ))}
          </div>
        </motion.div>

        {/* Recent Trades */}
        <motion.div 
          className="dashboard-card trades-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="card-header">
            <h3>Recent Trades</h3>
          </div>
          <div className="trades-list">
            {trades.length === 0 ? (
              <div className="no-trades">No trades yet. Start trading to see your history!</div>
            ) : (
              trades.map(trade => (
                <div key={trade.id} className="trade-item">
                  <div className="trade-info">
                    <span className={`trade-type ${trade.type}`}>
                      {trade.type.toUpperCase()} {trade.crypto}
                    </span>
                    <span className="trade-amount">{trade.amount.toFixed(4)}</span>
                  </div>
                  <div className="trade-details">
                    <span className="trade-value">${trade.value.toLocaleString()}</span>
                    <span className="trade-time">{trade.timestamp}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
