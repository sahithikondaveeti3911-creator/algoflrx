# 📁 Project Structure - Pera Wallet Integration

## Complete Directory Tree

```
Algo_flexxx/
│
├── 📄 algo_flexxx.code-workspace          # Workspace configuration
├── 📄 README.md                           # Original README
│
├── 📋 setup-pera.ps1                      # ✨ NEW: Windows setup script
├── 📋 setup-pera.sh                       # ✨ NEW: Mac/Linux setup script
│
├── 📚 PERA_WALLET_QUICK_START.md          # ✨ NEW: Quick start guide
├── 📚 IMPLEMENTATION_SUMMARY.md           # ✨ NEW: Implementation overview
├── 📚 TECHNICAL_API_REFERENCE.md          # ✨ NEW: API documentation
├── 📚 PERA_WALLET_INTEGRATION_CHECKLIST.md # ✨ NEW: Project checklist
│
├── projects/
│   │
│   ├── Algo_flexxx-contracts/
│   │   ├── 📄 poetry.toml
│   │   ├── 📄 pyproject.toml
│   │   ├── 📄 README.md
│   │   └── smart_contracts/
│   │       ├── __init__.py
│   │       ├── __main__.py
│   │       └── algo_flexxx/
│   │           ├── contract.py
│   │           └── deploy_config.py
│   │
│   └── Algo_flexxx-frontend/
│       ├── 📄 package.json                # ✨ UPDATED: Added qr-scanner, jsqr
│       ├── 📄 tsconfig.json
│       ├── 📄 tsconfig.node.json
│       ├── 📄 vite.config.ts
│       ├── 📄 index.html
│       │
│       ├── 📚 PERA_WALLET_SETUP.md        # ✨ NEW: Detailed setup guide
│       ├── 📄 .env.example                # ✨ NEW: Environment template
│       │
│       ├── public/
│       │   ├── index.html
│       │   └── robots.txt
│       │
│       └── src/
│           ├── 📄 App.tsx
│           ├── 📄 Home.tsx
│           ├── 📄 main.tsx
│           ├── 📄 vite-env.d.ts
│           │
│           ├── components/
│           │   ├── 📄 Account.tsx
│           │   ├── 📄 AlgoSplit.tsx
│           │   ├── 📄 AppCalls.tsx
│           │   ├── ✨ ConnectWallet.tsx    # UPDATED: Added Pera integration
│           │   ├── ✨ PeraWalletConnector.tsx # NEW: Pera wallet component
│           │   ├── ✨ QRCodeScanner.tsx   # NEW: QR code scanner
│           │   ├── 📄 ErrorBoundary.tsx
│           │   └── 📄 Transact.tsx
│           │
│           ├── contracts/
│           │   ├── 📄 AlgoFlexxx.ts
│           │   └── 📄 README.md
│           │
│           ├── interfaces/
│           │   └── 📄 network.ts
│           │
│           ├── styles/
│           │   └── 📄 App.css
│           │
│           ├── assets/
│           │   └── (image files)
│           │
│           └── utils/
│               ├── 📄 ellipseAddress.ts
│               └── network/
│                   └── 📄 getAlgoClientConfigs.ts
│
└── (Other root files)
```

## Legend

- 📄 = Regular file
- 📋 = Script file (.ps1, .sh)
- 📚 = Documentation (.md)
- ✨ = New or Updated by Pera Wallet Integration
- └── = Directory structure indicator

## File Classifications

### 🆕 NEW FILES (11 total)

#### Components (3)
1. `src/components/QRCodeScanner.tsx` - QR code scanning
2. `src/components/PeraWalletConnector.tsx` - Pera wallet integration
3. `src/components/ConnectWallet.tsx` - Updated version

#### Documentation (7)
1. `PERA_WALLET_QUICK_START.md` - Quick reference
2. `PERA_WALLET_SETUP.md` - Detailed setup guide
3. `TECHNICAL_API_REFERENCE.md` - API documentation
4. `IMPLEMENTATION_SUMMARY.md` - Implementation overview
5. `PERA_WALLET_INTEGRATION_CHECKLIST.md` - Project checklist
6. `.env.example` - Environment template
7. `setup-pera.ps1` - Windows automation script
8. `setup-pera.sh` - Mac/Linux automation script

#### Configuration (1)
1. `package.json` - Updated with dependencies

### 🔄 MODIFIED FILES (1)

1. `package.json`
   - Added: `qr-scanner@^1.4.2`
   - Added: `jsqr@^1.4.0`

### ✅ VALIDATED FILES

All components pass TypeScript compilation:
- ✅ QRCodeScanner.tsx
- ✅ PeraWalletConnector.tsx
- ✅ ConnectWallet.tsx (updated)

## Size Analysis

### Code Files
```
QRCodeScanner.tsx          ~150 lines
PeraWalletConnector.tsx    ~100 lines
ConnectWallet.tsx          ~110 lines (updated)
─────────────────────────────────────
TOTAL CODE                 ~360 lines
```

### Documentation Files
```
PERA_WALLET_QUICK_START.md          ~200 lines
PERA_WALLET_SETUP.md                ~400 lines
TECHNICAL_API_REFERENCE.md          ~600 lines
IMPLEMENTATION_SUMMARY.md           ~300 lines
PERA_WALLET_INTEGRATION_CHECKLIST.md ~300 lines
.env.example                        ~50 lines
─────────────────────────────────────
TOTAL DOCUMENTATION                ~1,850 lines
```

### Setup Scripts
```
setup-pera.ps1                      ~80 lines
setup-pera.sh                       ~90 lines
─────────────────────────────────────
TOTAL SCRIPTS                       ~170 lines
```

## Import Dependencies

### New Components Import Tree

```
ConnectWallet.tsx
├─ @txnlab/use-wallet-react
│  ├─ useWallet hook
│  ├─ Wallet interface
│  └─ WalletId enum
│
├─ ./Account  (existing)
│
└─ ./PeraWalletConnector
   │
   ├─ @txnlab/use-wallet-react
   │  ├─ useWallet hook
   │  └─ WalletId enum
   │
   ├─ notistack
   │  └─ useSnackbar hook
   │
   └─ ./QRCodeScanner
      │
      ├─ qr-scanner
      │  └─ QrScanner class
      │
      └─ React hooks
         ├─ useState
         ├─ useEffect
         ├─ useRef
         └─ FC type
```

## Configuration File Locations

```
Environment Configuration:
├─ projects/Algo_flexxx-frontend/
│  ├─ .env.local              (CREATE from .env.example)
│  └─ .env.example            (TEMPLATE - NEW)
│
Network Configuration:
├─ src/utils/network/
│  └─ getAlgoClientConfigs.ts (USES: environment variables)
│
App Configuration:
├─ src/App.tsx               (USES: network configuration)
└─ vite.config.ts            (VITE build configuration)
```

## Runtime Behavior Flow

### Application Startup
```
1. npm run dev
   ↓
2. Vite dev server starts
   ↓
3. React loads App.tsx
   ↓
4. WalletManager initializes (from settings)
   ├─ Reads VITE_ALGOD_NETWORK environment
   ├─ Connects to selected network
   └─ Loads available wallets (including Pera)
   ↓
5. Home component renders
   ├─ Shows "Connect Wallet" button
   └─ Renders other app content
   ↓
6. User clicks "Connect Wallet"
   ├─ ConnectWallet modal opens
   ├─ Shows wallet options:
   │  ├─ Pera Wallet (with QR scanning)
   │  ├─ Other providers (Defly, Exodus)
   │  └─ LocalNet Wallet (development)
   ↓
7. User selects connection method
   ├─ Direct: Opens Pera extension
   ├─ QR Code: Opens camera scanner
   └─ Other: Follows provider flow
   ↓
8. Wallet connected
   ├─ Account address stored
   ├─ useWallet hook updated
   └─ User can interact with app
```

## Feature Accessibility Map

### User Features
```
┌─ Connect Wallet Button
│  ├─ Pera Wallet (Direct Connect)
│  │  └─ Browser Extension Required
│  ├─ Scan QR Code
│  │  ├─ Camera Permission Required
│  │  └─ Mobile Pera Wallet App
│  ├─ Defly Wallet
│  ├─ Exodus Wallet
│  └─ LocalNet Wallet
│     └─ AlgoKit LocalNet Required
│
├─ Account Display
│  ├─ Connected Address
│  ├─ Account Balance (via indexer)
│  └─ Disconnect/Logout
│
└─ Network Switching
   ├─ LocalNet (dev)
   ├─ TestNet (testing)
   └─ MainNet (production)
```

## Development Workflow

```
Initial Setup:
. setup-pera.ps1 (Windows) or ./setup-pera.sh (Unix)
    ↓
npm install
    ↓
npm run generate:app-clients
    ↓
Development:
npm run dev
    ↓
Browser: http://localhost:5173
    ↓
Test Wallet Connection
    ↓
Integrate with Smart Contracts
    ↓
Deploy/Test
```

## Production Build Checklist

```
Before Build:
├─ Update .env.local for target network
├─ Ensure all dependencies installed
├─ Run tests if available
└─ Verify TypeScript compilation

Build:
npm run build
    ↓
Outputs:
└─ dist/ (production files)

After Build:
├─ Test in staging environment
├─ Verify wallet connection works
├─ Test QR code scanning
└─ Deploy to production
```

## Debugging File Locations

If you encounter issues, check these files in order:

1. **.env.local** - Environment configuration
   - Path: `projects/Algo_flexxx-frontend/.env.local`
   - Check: Network URLs, tokens, ports

2. **Browser Console** - Runtime errors
   - Open: Right-click → Inspect → Console
   - Look for wallet connection errors

3. **Network Tab** - API calls
   - Open: DevTools → Network
   - Verify Algod requests succeed

4. **React DevTools** - Component state
   - Install React DevTools extension
   - Inspect useWallet hook state

5. **Application Logs** - Terminal output
   - Check npm run dev terminal for errors
   - Look for wallet initialization messages

---

## Quick Reference

### Most Important Files

**For Running:**
- `setup-pera.ps1` or `setup-pera.sh`

**For Configuration:**
- `.env.example` (copy to `.env.local`)

**For Understanding:**
- `PERA_WALLET_QUICK_START.md`
- `TECHNICAL_API_REFERENCE.md`

**For Development:**
- `src/components/PeraWalletConnector.tsx`
- `src/components/QRCodeScanner.tsx`

**For Deployment:**
- `IMPLEMENTATION_SUMMARY.md`

---

**Last Updated**: April 1, 2026
**Version**: 1.0.0
