# 🚀 AlgoFlexxx Pera Wallet Integration - Quick Start

## What's New?

✅ **Real Algorand Wallet Support** - Connect using Pera Wallet
✅ **QR Code Scanning** - Connect mobile wallets via camera
✅ **Multi-Network Support** - LocalNet, TestNet, MainNet
✅ **One-Click Connection** - Simple, user-friendly interface

## Installation (Windows)

### Option 1: Automatic Setup (Recommended)

```powershell
# Navigate to project root
cd c:\Users\K SAHITHI\Algo_flexxx

# Run setup script
.\setup-pera.ps1
```

### Option 2: Manual Setup

```powershell
cd projects\Algo_flexxx-frontend
npm install
npm run generate:app-clients
```

## Installation (Mac/Linux)

```bash
cd ~/Algo_flexxx
chmod +x setup-pera.sh
./setup-pera.sh
```

## Running the Project

### 1. Start AlgoKit LocalNet (Optional)
```bash
algokit localnet start
```

### 2. Start Frontend Dev Server
```bash
cd projects/Algo_flexxx-frontend
npm run dev
```

### 3. Open Browser
```
http://localhost:5173
```

### 4. Connect Wallet
- Click **"Connect Wallet"** button
- Choose one of:
  - **Connect Pera Wallet** - Direct browser extension connection
  - **Scan QR Code** - Mobile wallet via camera
  - **Other Providers** - Defly, Exodus, LocalNet wallets

## Wallet Connection Methods

### Desktop Browser Extension
1. Install [Pera Wallet Extension](https://perawallet.app/)
2. Click "Connect Pera Wallet"
3. Approve in extension popup

### Mobile Phone
1. Install Pera Wallet app from App Store or Google Play
2. Click "Scan QR Code"
3. Scan with camera
4. Approve connection

### LocalNet Development
1. Use "LocalNet Wallet" option (no real ALGO needed)
2. Perfect for testing smart contracts locally

## Network Configuration

### LocalNet (Default)
- **Stored in**: `.env.local` (created by setup script)
- **Purpose**: Local testing without spending ALGO
- **Start with**: `algokit localnet start`

### TestNet
1. Update `.env.local`:
   ```
   VITE_ALGOD_NETWORK=testnet
   VITE_ALGOD_SERVER=https://testnet-api.algonode.cloud
   VITE_ALGOD_PORT=443
   ```
2. Get test ALGO: https://testnet-dispenser.algorandcommunity.com/
3. Restart dev server: `npm run dev`

### MainNet
⚠️ **WARNING**: Real ALGO transactions!
1. Update `.env.local`:
   ```
   VITE_ALGOD_NETWORK=mainnet
   VITE_ALGOD_SERVER=https://mainnet-api.algonode.cloud
   VITE_ALGOD_PORT=443
   ```
2. Use real wallet account
3. Restart dev server: `npm run dev`

## File Structure

### New Components
- `src/components/QRCodeScanner.tsx` - QR code camera scanning
- `src/components/PeraWalletConnector.tsx` - Pera Wallet integration
- `src/components/ConnectWallet.tsx` - Updated with new wallet options

### Configuration
- `.env.example` - Environment template (copy to `.env.local`)
- `PERA_WALLET_SETUP.md` - Detailed setup documentation

### Setup Scripts
- `setup-pera.ps1` - Windows automatic setup
- `setup-pera.sh` - Mac/Linux automatic setup

## Troubleshooting

### Issue: "QR Code Scanner Failed"
**Solution:**
- Grant camera permissions when browser asks
- Try another browser (Chrome/Firefox recommended)
- Check `qr-scanner` is installed: `npm list qr-scanner`

### Issue: "Pera Wallet Not Available"
**Solution:**
- Install extension: https://perawallet.app/
- Or install mobile app and scan QR code

### Issue: Network Connection Failed
**Solution:**
- For LocalNet: Run `algokit localnet start`
- For TestNet: Verify `.env.local` has correct URLs
- Check internet connection

### Issue: Blank Wallet List
**Solution:**
- Clear cache: `localStorage.clear()` in browser console
- Reinstall: `rm -rf node_modules && npm install`
- Restart dev server

## Development

### Add New Features
The wallet integration uses:
- `@txnlab/use-wallet-react` - Wallet provider
- `qr-scanner` - QR detection
- `notistack` - Notifications
- `algosdk` - Algorand SDK

### Test on Real Network
```bash
# 1. Update .env.local for TestNet
# 2. Install Pera Wallet
# 3. Get test ALGO from dispenser
# 4. npm run dev
# 5. Test wallet connection
```

## Next Steps

1. ✅ Wallet integration done
2. 📋 Build & deploy smart contracts
3. 💬 Create contract interaction components
4. 🔄 Test transactions with real wallet
5. 🚀 Deploy to production

## Documentation

- [Detailed Setup Guide](./PERA_WALLET_SETUP.md)
- [Pera Wallet Docs](https://docs.perawallet.app/)
- [Algorand Developer Docs](https://developer.algorand.org/)
- [AlgoKit CLI](https://github.com/algorandfoundation/algokit-cli)

## Need Help?

1. Check `.env.local` configuration
2. Verify camera permissions
3. Try LocalNet first
4. Review browser console for errors
5. Check Pera Wallet browser extension version

---

**Ready to go!** 🎉 Your Pera Wallet integration is now live. Start building amazing Algorand apps!
