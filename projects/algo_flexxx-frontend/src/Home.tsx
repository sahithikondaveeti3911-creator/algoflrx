import { useWallet } from '@txnlab/use-wallet-react'
import React, { useState, useEffect } from 'react'
import ConnectWallet from './components/ConnectWallet'
import Dashboard from './pages/Dashboard'
import Bills from './pages/Bills'
import CreateBill from './pages/CreateBill'
import Members from './pages/Members'
import Payment from './pages/Payment'
import History from './pages/History'
import Settlement from './pages/Settlement'
import './styles/globals.css'

type PageType = 'dashboard' | 'bills' | 'create' | 'members' | 'payment' | 'history' | 'settlement'

interface HomeProps {
  currentNetwork?: 'testnet' | 'mainnet' | 'localnet'
  onNetworkChange?: (network: 'testnet' | 'mainnet' | 'localnet') => void
}

const Home: React.FC<HomeProps> = ({ currentNetwork = 'testnet', onNetworkChange }) => {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard')
  const [openWalletModal, setOpenWalletModal] = useState(false)
  const [network, setNetwork] = useState<'testnet' | 'mainnet' | 'localnet'>(currentNetwork)
  const { activeAddress } = useWallet()

  const switchNetwork = (net: 'testnet' | 'mainnet' | 'localnet') => {
    setNetwork(net)
    onNetworkChange?.(net)
  }

  const pages = {
    dashboard: <Dashboard />,
    bills: <Bills />,
    create: <CreateBill />,
    members: <Members />,
    payment: <Payment />,
    history: <History />,
    settlement: <Settlement />
  }

  const navItems = [
    { id: 'dashboard', icon: '⬡', label: 'Dashboard', section: 'Main' },
    { id: 'bills', icon: '📋', label: 'Bills', section: 'Main', badge: 3 },
    { id: 'create', icon: '＋', label: 'Create Bill', section: 'Main' },
    { id: 'members', icon: '👥', label: 'Members', section: 'Manage' },
    { id: 'payment', icon: '⚡', label: 'Pay Now', section: 'Manage' },
    { id: 'history', icon: '🕐', label: 'History', section: 'Manage' },
    { id: 'settlement', icon: '🔗', label: 'Settlement Board', section: 'On-chain' }
  ]

  const handlePageClick = (pageId: string) => {
    setCurrentPage(pageId as PageType)
  }

  const handleWalletBadgeClick = () => {
    setOpenWalletModal(true)
  }

  return (
    <div className="app-shell">
      {/* SIDEBAR */}
      <nav className="sidebar">
        {/* LOGO */}
        <div className="logo-area">
          <div className="logo">
            ALGOFLEXXX
            <span>SETTLEMENT ENGINE v1.0</span>
          </div>
        </div>

        {/* WALLET BADGE */}
        <div className="wallet-badge" onClick={handleWalletBadgeClick}>
          <div className="wallet-status">
            <div className={`wallet-dot ${activeAddress ? 'connected' : ''}`}></div>
            <span>{activeAddress ? 'Connected' : 'Not Connected'}</span>
          </div>
          <div className="wallet-addr">
            {activeAddress ? `${activeAddress.slice(0, 8)}...${activeAddress.slice(-8)}` : 'Click to connect wallet'}
          </div>
          {activeAddress && <div className="wallet-balance">Connected Account</div>}
        </div>

        {/* NAVIGATION */}
        <div className="nav">
          {['Main', 'Manage', 'On-chain'].map(section => (
            <div key={section}>
              <div className="nav-section-label">{section}</div>
              {navItems
                .filter(item => item.section === section)
                .map(item => (
                  <button
                    key={item.id}
                    className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                    onClick={() => handlePageClick(item.id)}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    {item.label}
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                ))}
            </div>
          ))}
        </div>

        {/* NETWORK SELECTOR */}
        <div className="sidebar-footer">
          <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', marginBottom: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Network
          </div>
          <div className="network-selector">
            {['testnet', 'mainnet', 'localnet'].map(net => (
              <button
                key={net}
                className={`net-btn ${network === net ? 'active' : ''}`}
                onClick={() => switchNetwork(net)}
              >
                {net === 'testnet' ? 'TESTNET' : net === 'mainnet' ? 'MAINNET' : 'LOCAL'}
              </button>
            ))}
          </div>
          <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span className="chain-pill">
              <span className="chain-dot"></span>
              <span>
                {network === 'testnet' ? 'Algorand Testnet' : network === 'mainnet' ? 'Algorand Mainnet' : 'AlgoKit LocalNet'}
              </span>
            </span>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="main">
        <div className="page-content">{pages[currentPage]}</div>
      </main>

      {/* WALLET MODAL */}
      <ConnectWallet openModal={openWalletModal} closeModal={() => setOpenWalletModal(false)} network={network} onNetworkChange={switchNetwork} />
    </div>
  )
}

export default Home
