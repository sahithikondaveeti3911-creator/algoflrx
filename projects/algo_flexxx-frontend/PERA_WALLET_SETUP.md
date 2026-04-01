# Pera Wallet Integration Guide

This guide will help you set up and run AlgoFlexxx with real Algorand wallet support using Pera Wallet and QR code scanning.

## Overview

The integration includes:
- ✅ Pera Wallet connection (real Algorand accounts)
- ✅ QR code scanner for mobile wallet connection
- ✅ Support for LocalNet (development), TestNet, and MainNet
- ✅ Automatic wallet detection and connection

## Prerequisites

1. **Node.js** (v20+)
2. **npm** (v9+)
3. **Pera Wallet** (Mobile app or Browser extension)
   - Download from: https://perawallet.app
4. **Algorand CLI (AlgoKit)**
   - Install from: https://developer.algorand.org/docs/get-started/algokit/

## Setup Instructions

### Step 1: Install Dependencies

Navigate to the frontend directory and install packages:

```bash
cd projects/Algo_flexxx-frontend
npm install
```

This will install:
- `qr-scanner` - For QR code scanning capability
- `jsqr` - QR code decoding library

### Step 2: Configure Environment Variables

Create a `.env.local` file in the frontend directory:

```bash
# For LocalNet (Development)
VITE_ALGOD_NETWORK=localnet
VITE_ALGOD_SERVER=http://localhost
VITE_ALGOD_PORT=4001
VITE_ALGOD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_KMD_SERVER=http://localhost
VITE_KMD_PORT=4002
VITE_KMD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_KMD_WALLET=unencrypted-default-wallet
VITE_KMD_PASSWORD=

# For TestNet (Real Accounts)
# VITE_ALGOD_NETWORK=testnet
# VITE_ALGOD_SERVER=https://testnet-api.algonode.cloud
# VITE_ALGOD_PORT=443
# VITE_ALGOD_TOKEN=

# For MainNet (Real Accounts)
# VITE_ALGOD_NETWORK=mainnet
# VITE_ALGOD_SERVER=https://mainnet-api.algonode.cloud
# VITE_ALGOD_PORT=443
# VITE_ALGOD_TOKEN=
```

### Step 3: Run AlgoKit LocalNet (Optional - for local testing)

In the root directory:

```bash
# Start LocalNet
algokit localnet start

# In another terminal, build contracts
cd projects/Algo_flexxx-contracts
algokit project run build
```

### Step 4: Start the Frontend Development Server

```bash
cd projects/Algo_flexxx-frontend

# Install dependencies
npm install

# Generate app clients
npm run generate:app-clients

# Start dev server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Using Pera Wallet Connection

### Method 1: Direct Connection (Desktop/Browser)

1. Click "Connect Wallet" button
2. Select "Connect Pera Wallet"
3. Pera Wallet browser extension will pop up
4. Approve the connection request
5. You're connected!

### Method 2: QR Code Scanning (Mobile)

1. Click "Connect Wallet" button
2. Click "Scan QR Code"
3. Point your device camera at a Pera Wallet QR code
4. The app will automatically open Pera Wallet on mobile
5. Approve the connection request

### Method 3: Other Wallets

The app also supports:
- **Defly Wallet** - https://www.deflyapp.com/
- **Exodus Wallet** - https://www.exodus.com/
- **LocalNet Wallet** (KMD) - For local development

## Testing with Different Networks

### LocalNet (Development)
```bash
# Use local test accounts
# No real ALGO needed
# Perfect for development and testing
```

### TestNet (Testing with Real Accounts)
1. Switch `VITE_ALGOD_NETWORK` to `testnet`
2. Get test ALGO from: https://testnet-dispenser.algorandcommunity.com/
3. Use your real Pera Wallet account
4. Restart dev server: `npm run dev`

### MainNet (Production)
1. Switch `VITE_ALGOD_NETWORK` to `mainnet`
2. ⚠️ **WARNING**: Real ALGO transactions will occur
3. Use your real Pera Wallet account
4. Restart dev server: `npm run dev`

## Troubleshooting

### "Pera Wallet not available"
- **Desktop**: Install Pera Wallet browser extension
- **Mobile**: Install Pera Wallet app and open through deep link

### QR Code Scanner Not Working
- Ensure camera permissions are granted
- Try with a different browser (Chrome/Firefox work best)
- Check that `qr-scanner` package is properly installed

### Connection Timeout
- Verify Algod server is running: `curl http://localhost:4001/health`
- Check environment variables are correctly set
- Ensure network is reachable

### Wallet List Empty
- Clear browser cache: `localStorage.clear()`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Restart dev server

## Project Structure

```
src/
├── components/
│   ├── ConnectWallet.tsx          # Main wallet connection UI
│   ├── PeraWalletConnector.tsx    # Pera-specific integration
│   ├── QRCodeScanner.tsx          # QR code scanning
│   ├── Account.tsx                # Account display
│   └── ...
├── utils/
│   └── network/
│       └── getAlgoClientConfigs.ts # Network configuration
└── interfaces/
    └── network.ts                 # Network type definitions
```

## Next Steps

1. ✅ Set up wallet connection
2. 🔄 Build and test smart contracts
3. 🚀 Deploy contracts to chosen network
4. 💰 Execute transactions through connected wallet

## Resources

- [Pera Wallet Documentation](https://docs.perawallet.app/)
- [Algorand Developer Docs](https://developer.algorand.org/)
- [AlgoKit Documentation](https://github.com/algorandfoundation/algokit-cli)
- [use-wallet Documentation](https://github.com/TxnLab/use-wallet)

## Support

For issues or questions:
1. Check Pera Wallet troubleshooting
2. Review AlgoKit documentation
3. Check browser console for detailed errors
4. Test with LocalNet first before moving to TestNet/MainNet
