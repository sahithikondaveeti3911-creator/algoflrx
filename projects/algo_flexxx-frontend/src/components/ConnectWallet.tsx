import { useWallet, Wallet, WalletId } from '@txnlab/use-wallet-react'
import React, { useState } from 'react'
import Account from './Account'
import PeraWalletConnector from './PeraWalletConnector'
import QRCodeScanner from './QRCodeScanner'

interface ConnectWalletProps {
  openModal: boolean
  closeModal: () => void
  network?: string
  onNetworkChange?: (network: string) => void
}

const ConnectWallet = ({ openModal, closeModal, network = 'testnet', onNetworkChange }: ConnectWalletProps) => {
  const { wallets, activeAddress } = useWallet()
  const [showQRScanner, setShowQRScanner] = useState(false)
  const [step, setStep] = useState(1) // 1: wallet selection, 2: QR scanning, 3: connected

  const handleQRScanned = (data: string) => {
    setShowQRScanner(false)
  }

  const handleNetworkSwitch = (net: string) => {
    onNetworkChange?.(net)
  }

  return (
    <div className={`modal-overlay ${openModal ? 'open' : ''}`}>
      <div className="modal">
        {/* CLOSE BUTTON */}
        <button className="modal-close" onClick={closeModal}>✕</button>

        {/* STEP 1: WALLET SELECTION */}
        {step === 1 && !activeAddress && (
          <>
            <div className="modal-title">Connect Wallet</div>
            <div className="modal-sub">Choose your wallet provider</div>

            {/* PERA WALLET - RECOMMENDED */}
            <div className="wallet-option" style={{ gridColumn: '1/-1' }} onClick={() => { setStep(2) }}>
              <div className="wallet-option-icon">🅿️</div>
              <div>
                <div className="wallet-option-name">Pera Wallet</div>
                <div className="wallet-option-sub">Official Algorand app · Real wallet access</div>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: '10px', fontFamily: 'var(--font-mono)', background: 'rgba(76,255,176,0.1)', padding: '4px 8px', borderRadius: '6px', color: 'var(--success)' }}>
                ✓ RECOMMENDED
              </span>
            </div>

            <div style={{ margin: '16px 0', padding: '8px', textAlign: 'center', fontSize: '11px', color: 'var(--gray3)', fontFamily: 'var(--font-mono)' }}>
              OR
            </div>

            {/* OTHER WALLETS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
              {wallets?.map((wallet) => (
                <div
                  key={`provider-${wallet.id}`}
                  className="wallet-option"
                  onClick={() => wallet.connect()}
                >
                  <div className="wallet-option-icon">
                    {wallet.id === WalletId.DEFLY && '⚡'}
                    {wallet.id === WalletId.EXODUS && '📱'}
                    {wallet.id === WalletId.KMD && '🔐'}
                  </div>
                  <div>
                    <div className="wallet-option-name">
                      {wallet.id === WalletId.DEFLY && 'Defly Wallet'}
                      {wallet.id === WalletId.EXODUS && 'Exodus Wallet'}
                      {wallet.id === WalletId.KMD && 'KMD (LocalNet)'}
                    </div>
                    <div className="wallet-option-sub">
                      {wallet.id === WalletId.DEFLY && 'Browser extension'}
                      {wallet.id === WalletId.EXODUS && 'Desktop & Mobile'}
                      {wallet.id === WalletId.KMD && 'Local development'}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* NETWORK SELECTOR */}
            <div className="divider" style={{ marginTop: '20px' }}></div>
            <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', marginBottom: '12px', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Network
            </div>
            <div className="network-selector">
              {['testnet', 'mainnet', 'localnet'].map(net => (
                <button
                  key={net}
                  className={`net-btn ${network === net ? 'active' : ''}`}
                  onClick={() => handleNetworkSwitch(net)}
                >
                  {net === 'testnet' ? 'TESTNET' : net === 'mainnet' ? 'MAINNET' : 'LOCAL'}
                </button>
              ))}
            </div>
          </>
        )}

        {/* STEP 2: PERA CONNECTION */}
        {step === 2 && !activeAddress && (
          <>
            <div className="modal-title">Connect Pera Wallet</div>
            <div className="modal-sub">Choose connection method</div>

            {/* PERA DIRECT */}
            <PeraWalletConnector
              onConnected={() => { setStep(3); closeModal(); }}
              onBack={() => setStep(1)}
            />

            <div style={{ margin: '16px 0', padding: '8px', textAlign: 'center', fontSize: '11px', color: 'var(--gray3)', fontFamily: 'var(--font-mono)' }}>
              OR
            </div>

            {/* QR CODE SCANNING */}
            <div onClick={() => setShowQRScanner(!showQRScanner)} className="wallet-option">
              <div className="wallet-option-icon">📱</div>
              <div>
                <div className="wallet-option-name">Scan QR Code</div>
                <div className="wallet-option-sub">Connect via camera scan</div>
              </div>
            </div>

            {showQRScanner && (
              <>
                <div style={{ margin: '16px 0', padding: '16px', background: 'var(--black3)', borderRadius: '12px', border: '1px solid var(--gray1)' }}>
                  <QRCodeScanner
                    isOpen={showQRScanner}
                    onClose={() => setShowQRScanner(false)}
                    onScan={handleQRScanned}
                    onError={(err) => console.error('QR Scanner error:', err)}
                  />
                </div>
              </>
            )}

            <button
              className="btn btn-ghost"
              style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
              onClick={() => setStep(1)}
            >
              ← Back
            </button>
          </>
        )}

        {/* STEP 3: CONNECTED */}
        {step === 3 && activeAddress && (
          <>
            <div className="modal-title">✅ Wallet Connected!</div>
            <div className="modal-sub">Your wallet is ready to use</div>
            <Account />
            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
              onClick={closeModal}
            >
              Start Using AlgoFlexxx
            </button>
          </>
        )}

        {/* ALREADY CONNECTED */}
        {activeAddress && step !== 3 && (
          <>
            <div className="modal-title">✅ Connected Account</div>
            <div className="modal-sub">Your wallet is active</div>
            <Account />
            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
              onClick={closeModal}
            >
              Close
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default ConnectWallet
