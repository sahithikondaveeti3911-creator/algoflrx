# AlgoFlexxx Pera Wallet Integration Setup Script (Windows)
# This script sets up and runs the project with Pera Wallet support

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "AlgoFlexxx Pera Wallet Setup (Windows)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Blue

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion" -ForegroundColor Green
}
catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js v20+ from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Check npm
try {
    $npmVersion = npm --version
    Write-Host "✓ npm $npmVersion" -ForegroundColor Green
}
catch {
    Write-Host "❌ npm is not installed." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Setting up frontend..." -ForegroundColor Blue

# Navigate to frontend directory
Push-Location "projects/Algo_flexxx-frontend"

# Check if node_modules exists
if (Test-Path "node_modules") {
    Write-Host "node_modules already exists" -ForegroundColor Yellow
    $response = Read-Host "Do you want to reinstall dependencies? (y/n)"
    if ($response -eq "y") {
        Remove-Item -Recurse -Force node_modules
        npm install
    }
}
else {
    Write-Host "Installing dependencies..."
    npm install
}

Write-Host "✓ Dependencies installed" -ForegroundColor Green

# Check for .env.local
if (-not (Test-Path ".env.local")) {
    Write-Host "Creating .env.local with default LocalNet configuration..." -ForegroundColor Yellow
    $envContent = @"
VITE_ALGOD_NETWORK=localnet
VITE_ALGOD_SERVER=http://localhost
VITE_ALGOD_PORT=4001
VITE_ALGOD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_KMD_SERVER=http://localhost
VITE_KMD_PORT=4002
VITE_KMD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_KMD_WALLET=unencrypted-default-wallet
VITE_KMD_PASSWORD=
"@
    Set-Content -Path ".env.local" -Value $envContent
    Write-Host "✓ .env.local created" -ForegroundColor Green
    Write-Host "Note: Configured for LocalNet. For TestNet/MainNet, edit .env.local" -ForegroundColor Yellow
}
else {
    Write-Host "✓ .env.local already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "Generating app clients..." -ForegroundColor Blue
npm run generate:app-clients

Pop-Location

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "✓ Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. For LOCAL TESTING:" -ForegroundColor Blue
Write-Host "   In another terminal, start AlgoKit LocalNet:"
Write-Host "   > algokit localnet start"
Write-Host ""
Write-Host "2. For TESTNET TESTING:" -ForegroundColor Blue
Write-Host "   Update .env.local with TestNet settings:"
Write-Host "   - VITE_ALGOD_NETWORK=testnet"
Write-Host "   - VITE_ALGOD_SERVER=https://testnet-api.algonode.cloud"
Write-Host "   Get test ALGO from: https://testnet-dispenser.algorandcommunity.com/"
Write-Host ""
Write-Host "3. To start the development server:" -ForegroundColor Blue
Write-Host "   > npm run dev"
Write-Host ""
Write-Host "4. Open your browser to:" -ForegroundColor Blue
Write-Host "   http://localhost:5173"
Write-Host ""
Write-Host "5. Click 'Connect Wallet' and choose:" -ForegroundColor Blue
Write-Host "   • 'Connect Pera Wallet' (for browser extension or direct connection)"
Write-Host "   • 'Scan QR Code' (for mobile wallet connection)"
Write-Host ""
