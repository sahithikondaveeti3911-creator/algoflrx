import React, { useState } from 'react'
import { useWallet, WalletId } from '@txnlab/use-wallet-react'
import { useSnackbar } from 'notistack'
import QRCodeScanner from './QRCodeScanner'

interface PeraWalletConnectorProps {
  onConnected?: () => void
  onBack?: () => void
}

const PeraWalletConnector: React.FC<PeraWalletConnectorProps> = ({ onConnected, onBack }) => {
  const { wallets, activeAddress } = useWallet()
  const { enqueueSnackbar } = useSnackbar()
  const [showQRScanner, setShowQRScanner] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)

  const handlePeraWalletConnect = async () => {
    try {
      setIsConnecting(true)

      // Find Pera Wallet from available wallets
      const peraWallet = wallets?.find((w) => w.id === WalletId.PERA)
      if (!peraWallet) {
        enqueueSnackbar('Pera Wallet not available. Please install Pera Wallet extension.', {
          variant: 'error',
        })
        return
      }

      // Attempt to connect
      await peraWallet.connect()

      enqueueSnackbar('Connected to Pera Wallet successfully!', { variant: 'success' })
      onConnected?.()
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Failed to connect to Pera Wallet'
      enqueueSnackbar(`Connection error: ${errorMsg}`, { variant: 'error' })
      console.error('Pera Wallet connection error:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  const handleQRCodeScanned = async (qrData: string) => {
    try {
      // Pera Wallet QR codes contain deep link URLs
      // Format: perawallet://...
      if (qrData.includes('perawallet://')) {
        enqueueSnackbar('QR code detected! Opening Pera Wallet...', { variant: 'info' })

        // Open the Pera Wallet app with the QR data
        window.location.href = qrData

        // Give mobile app time to open
        setTimeout(() => {
          window.location.href = window.location.href
        }, 2000)
      } else {
        enqueueSnackbar('Invalid Pera Wallet QR code', { variant: 'warning' })
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Failed to process QR code'
      enqueueSnackbar(`QR Code error: ${errorMsg}`, { variant: 'error' })
    }
  }

  if (activeAddress) {
    return (
      <div className="card" style={{ marginBottom: '16px' }}>
        <div className="card-header">
          <div className="card-title">✓ Pera Wallet Connected</div>
        </div>
        <div style={{ padding: '16px', fontSize: '13px' }}>
          <div style={{ marginBottom: '8px', color: 'var(--gray3)' }}>Address:</div>
          <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--success)' }}>
            {activeAddress.slice(0, 8)}...{activeAddress.slice(-8)}
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={handlePeraWalletConnect}
          disabled={isConnecting}
        >
          {isConnecting ? (
            <>
              <span>⌛ Connecting...</span>
            </>
          ) : (
            <>
              <span>🅿️ Connect Pera Wallet</span>
            </>
          )}
        </button>

        <div className="divider" style={{ margin: '16px 0' }}></div>

        <button
          className="btn btn-ghost"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => setShowQRScanner(true)}
        >
          📱 Scan QR Code
        </button>
      </div>

      <QRCodeScanner
        isOpen={showQRScanner}
        onClose={() => setShowQRScanner(false)}
        onScan={handleQRCodeScanned}
        onError={(error) => {
          enqueueSnackbar(`Scanner Error: ${error}`, { variant: 'error' })
          setShowQRScanner(false)
        }}
      />
    </>
  )
}

export default PeraWalletConnector
