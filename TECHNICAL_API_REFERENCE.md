# 🔌 Pera Wallet Integration - Technical API Reference

## Component APIs

### QRCodeScanner Component

**Location**: `src/components/QRCodeScanner.tsx`

#### Props

```typescript
interface QRCodeScannerProps {
  onScan: (data: string) => void          // Callback when QR code is detected
  onError?: (error: string) => void       // Error handler
  isOpen: boolean                         // Control modal visibility
  onClose: () => void                     // Close handler
}
```

#### Usage Example

```typescript
import QRCodeScanner from './components/QRCodeScanner'

const MyComponent = () => {
  const [showScanner, setShowScanner] = useState(false)

  const handleQRCodeScanned = (qrData: string) => {
    console.log('QR Code Data:', qrData)
    // Process QR code data
  }

  return (
    <>
      <button onClick={() => setShowScanner(true)}>Open Scanner</button>
      <QRCodeScanner
        isOpen={showScanner}
        onClose={() => setShowScanner(false)}
        onScan={handleQRCodeScanned}
        onError={(error) => console.error(error)}
      />
    </>
  )
}
```

#### Features

- ✅ Real-time QR code detection
- ✅ Camera permission handling
- ✅ Device camera detection
- ✅ Responsive modal interface
- ✅ Error recovery

#### Exports

```typescript
export default QRCodeScanner
```

---

### PeraWalletConnector Component

**Location**: `src/components/PeraWalletConnector.tsx`

#### Props

```typescript
interface PeraWalletConnectorProps {
  onConnected?: () => void  // Callback after successful connection
}
```

#### Usage Example

```typescript
import PeraWalletConnector from './components/PeraWalletConnector'

const WalletSection = () => {
  const handleConnected = () => {
    console.log('Wallet connected successfully!')
    // Redirect or update UI
  }

  return (
    <PeraWalletConnector onConnected={handleConnected} />
  )
}
```

#### Features

- ✅ Direct Pera Wallet connection
- ✅ QR code scanner integration
- ✅ Connection status display
- ✅ Error notifications
- ✅ Automatic wallet detection

#### Hooks Used

```typescript
const { wallets, activeAddress } = useWallet()        // from @txnlab/use-wallet-react
const { enqueueSnackbar } = useSnackbar()             // from notistack
```

#### Exports

```typescript
export default PeraWalletConnector
```

---

### ConnectWallet Component (Updated)

**Location**: `src/components/ConnectWallet.tsx`

#### Props

```typescript
interface ConnectWalletInterface {
  openModal: boolean    // Control modal visibility
  closeModal: () => void // Close handler
}
```

#### Structure

```
ConnectWallet Modal
├── Header: "Connect Your Wallet"
├── Body:
│   └── If not connected:
│       ├── Pera Wallet Section (with QR scanning)
│       ├── Other Providers (Defly, Exodus, etc.)
│       └── LocalNet Wallet (KMD)
│   └── If connected:
│       ├── Account Info Display
│       └── Logout Button
└── Footer: Close/Logout buttons
```

#### Changes Made

```diff
+ Imported PeraWalletConnector component
+ Added Pera Wallet as primary connection method
+ Added QR code scanning option
+ Restructured wallet display with visual hierarchy
+ Added clear labeling for wallet types
```

---

## Integration with use-wallet-react

### Available Wallet Providers

```typescript
import { WalletId } from '@txnlab/use-wallet-react'

enum WalletId {
  KMD = 'KMD',           // LocalNet (Key Management Daemon)
  PERA = 'PERA',         // Pera Wallet
  DEFLY = 'DEFLY',       // Defly Wallet
  EXODUS = 'EXODUS',     // Exodus Wallet
  WALLETCONNECT = 'WalletConnect'  // WalletConnect v2
}
```

### useWallet Hook

```typescript
const {
  wallets,              // Array<Wallet> - All available wallets
  activeAddress,        // string | null - Connected account address
  transactionSigner,    // TransactionSigner - For signing transactions
  activeWallet,         // Wallet | null - Currently active wallet
} = useWallet()
```

### Wallet Methods

```typescript
const wallet = wallets.find(w => w.id === WalletId.PERA)

// Connect wallet
await wallet.connect()

// Disconnect wallet
await wallet.disconnect()

// Sign transaction
const signedTxns = await wallet.transactionSigner.signTxns(txns)

// Check if active
if (wallet.isActive) {
  console.log('Wallet is currently connected')
}
```

---

## Environment Configuration

### Variables in `.env.local`

```bash
# Network Selection
VITE_ALGOD_NETWORK          # localnet | testnet | mainnet

# Algod Client Configuration
VITE_ALGOD_SERVER           # Algorand node server URL
VITE_ALGOD_PORT             # Port number (usually 4001)
VITE_ALGOD_TOKEN            # API token

# KMD Configuration (LocalNet only)
VITE_KMD_SERVER             # KMD server URL
VITE_KMD_PORT               # Port number (usually 4002)
VITE_KMD_TOKEN              # KMD token
VITE_KMD_WALLET             # Wallet name
VITE_KMD_PASSWORD           # Wallet password

# Indexer Configuration (Optional)
VITE_INDEXER_SERVER         # Indexer server URL
VITE_INDEXER_PORT           # Port number (usually 8980)
VITE_INDEXER_TOKEN          # Indexer token
```

### Configuration Loading

```typescript
// From src/utils/network/getAlgoClientConfigs.ts
import {
  getAlgodConfigFromViteEnvironment,
  getKmdConfigFromViteEnvironment,
  getIndexerConfigFromViteEnvironment,
} from './utils/network/getAlgoClientConfigs'

const algodConfig = getAlgodConfigFromViteEnvironment()
// Returns: { server, port, token, network }
```

---

## QR Code Data Format

### Pera Wallet QR Code Structure

```
perawallet://deep-link?params=value
```

### Processing QR Codes

```typescript
const handleQRCodeScanned = (qrData: string) => {
  if (qrData.includes('perawallet://')) {
    // Handle Pera Wallet connection
    window.location.href = qrData
  } else {
    // Show error for non-Pera QR codes
    console.warn('Invalid wallet QR code')
  }
}
```

---

## Error Handling

### Notification System (Notistack)

```typescript
import { useSnackbar } from 'notistack'

const { enqueueSnackbar } = useSnackbar()

// Success notification
enqueueSnackbar('Connected to Pera Wallet!', {
  variant: 'success'
})

// Error notification
enqueueSnackbar('Connection failed', {
  variant: 'error'
})

// Info notification
enqueueSnackbar('Processing...', {
  variant: 'info'
})

// Warning notification
enqueueSnackbar('Invalid QR code', {
  variant: 'warning'
})
```

### Try-Catch Pattern

```typescript
try {
  // Attempt connection
  await peraWallet.connect()
  enqueueSnackbar('Connected!', { variant: 'success' })
} catch (error) {
  const errorMsg = error instanceof Error ? error.message : 'Unknown error'
  enqueueSnackbar(`Error: ${errorMsg}`, { variant: 'error' })
}
```

---

## Data Flow Diagram

```
User Interface
    │
    ├─→ ConnectWallet Modal Opens
    │
    ├─→ User selects connection method:
    │
    ├─→ Option 1: "Connect Pera Wallet"
    │   └─→ PeraWalletConnector.handlePeraWalletConnect()
    │       └─→ wallet.connect()
    │           └─→ Pera Extension Pop-up
    │               └─→ User Approval
    │                   └─→ activeAddress updated
    │
    ├─→ Option 2: "Scan QR Code"
    │   └─→ QRCodeScanner opens
    │       └─→ Browser requests camera permission
    │           └─→ QR detection active
    │               └─→ User scans code
    │                   └─→ onScan callback
    │                       └─→ handleQRCodeScanned()
    │                           └─→ Deep link opens Pera wallet
    │                               └─→ Mobile app handles connection
    │
    └─→ Wallet Connected
        └─→ ConnectWallet displays account info
```

---

## Testing Locally

### Test with LocalNet

```bash
# Terminal 1: Start LocalNet
algokit localnet start

# Terminal 2: Start frontend
cd projects/Algo_flexxx-frontend
npm run dev

# Open http://localhost:5173
# Select "LocalNet Wallet"
# Use test account created by AlgoKit
```

### Test with TestNet

```bash
# 1. Update .env.local
VITE_ALGOD_NETWORK=testnet
VITE_ALGOD_SERVER=https://testnet-api.algonode.cloud

# 2. Install Pera Wallet extension

# 3. Get test ALGO
# Visit: https://testnet-dispenser.algorandcommunity.com/

# 4. Restart dev server
npm run dev

# 5. Click "Connect Pera Wallet"
```

---

## Dependencies

```json
{
  "@txnlab/use-wallet-react": "^4.0.0",    // Wallet state management
  "@perawallet/connect": "^1.4.1",         // Pera wallet SDK
  "qr-scanner": "^1.4.2",                  // QR code detection
  "jsqr": "^1.4.0",                        // QR code decoding
  "notistack": "^3.0.1",                   // Notifications
  "react": "^18.2.0",                      // React framework
  "react-dom": "^18.2.0"                   // React DOM
}
```

---

## Performance Considerations

### QR Scanner Performance

- ✅ Throttled to 5 scans per second
- ✅ Proper cleanup on component unmount
- ✅ Camera stops when modal closes
- ✅ Memory efficient video streaming

### Wallet Connection

- ✅ Lazy-loaded wallet providers
- ✅ Connection state cached in localStorage
- ✅ Graceful error recovery
- ✅ Automatic network detection

---

## Security Best Practices

1. **Never Store Private Keys** - All signing done by wallet extension
2. **Use HTTPS** - Always use HTTPS in production
3. **Validate QR Data** - Check for 'perawallet://' prefix
4. **Handle Errors Gracefully** - Don't expose sensitive information
5. **Store Tokens Securely** - Use environment variables, not hardcoded
6. **Clear LocalStorage on Logout** - Proper cleanup of session data

---

## Extending the Integration

### Add New Wallet Provider

```typescript
// In ConnectWallet.tsx
import ANewWallet from './components/ANewWallet'

// Add to component
<div className="bg-base-100 p-4 rounded-lg">
  <h4 className="font-semibold">New Wallet Provider</h4>
  <ANewWallet />
</div>
```

### Create Custom Notification Wrapper

```typescript
// utils/notifications.ts
export const notify = {
  success: (msg: string) =>
    enqueueSnackbar(msg, { variant: 'success' }),
  error: (msg: string) =>
    enqueueSnackbar(msg, { variant: 'error' }),
}
```

---

## Resources

- [Pera Wallet Docs](https://docs.perawallet.app/)
- [use-wallet Documentation](https://github.com/TxnLab/use-wallet)
- [QR Scanner Docs](https://github.com/nimiq/qr-scanner)
- [Notistack Docs](https://notistack.com/)
- [Algorand SDK Docs](https://algoranddev.myalgoexplorer.com/algorand-sdk/)

---

**Last Updated**: April 1, 2026
**Version**: 1.0.0
