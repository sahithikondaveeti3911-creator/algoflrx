#!/bin/bash
# AlgoFlexxx Pera Wallet Integration Setup Script
# This script sets up and runs the project with Pera Wallet support

set -e

echo "========================================"
echo "AlgoFlexxx Pera Wallet Setup"
echo "========================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "${BLUE}Checking prerequisites...${NC}"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v20+ from https://nodejs.org"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node --version)${NC}"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi
echo -e "${GREEN}✓ npm $(npm --version)${NC}"

echo ""
echo -e "${BLUE}Setting up frontend...${NC}"

# Navigate to frontend directory
cd projects/Algo_flexxx-frontend

# Check if node_modules exists
if [ -d "node_modules" ]; then
    echo -e "${YELLOW}node_modules already exists${NC}"
    read -p "Do you want to reinstall dependencies? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        rm -rf node_modules
        npm install
    fi
else
    echo "Installing dependencies..."
    npm install
fi

echo -e "${GREEN}✓ Dependencies installed${NC}"

# Check for .env.local
if [ ! -f ".env.local" ]; then
    echo -e "${YELLOW}Creating .env.local with default LocalNet configuration...${NC}"
    cat > .env.local << 'EOF'
VITE_ALGOD_NETWORK=localnet
VITE_ALGOD_SERVER=http://localhost
VITE_ALGOD_PORT=4001
VITE_ALGOD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_KMD_SERVER=http://localhost
VITE_KMD_PORT=4002
VITE_KMD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_KMD_WALLET=unencrypted-default-wallet
VITE_KMD_PASSWORD=
EOF
    echo -e "${GREEN}✓ .env.local created${NC}"
    echo -e "${YELLOW}Note: Configured for LocalNet. For TestNet/MainNet, edit .env.local${NC}"
else
    echo -e "${GREEN}✓ .env.local already exists${NC}"
fi

echo ""
echo -e "${BLUE}Generating app clients...${NC}"
npm run generate:app-clients

echo ""
echo -e "${GREEN}========================================"
echo "✓ Setup Complete!"
echo "========================================${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo ""
echo -e "${BLUE}1. For LOCAL TESTING:${NC}"
echo "   In another terminal, start AlgoKit LocalNet:"
echo "   $ algokit localnet start"
echo ""
echo -e "${BLUE}2. For TESTNET TESTING:${NC}"
echo "   Update .env.local with TestNet settings:"
echo "   - VITE_ALGOD_NETWORK=testnet"
echo "   - VITE_ALGOD_SERVER=https://testnet-api.algonode.cloud"
echo "   Get test ALGO from: https://testnet-dispenser.algorandcommunity.com/"
echo ""
echo -e "${BLUE}3. To start the development server:${NC}"
echo "   $ npm run dev"
echo ""
echo -e "${BLUE}4. Open your browser to:${NC}"
echo "   http://localhost:5173"
echo ""
echo -e "${BLUE}5. Click 'Connect Wallet' and choose:${NC}"
echo "   • 'Connect Pera Wallet' (for browser extension or direct connection)"
echo "   • 'Scan QR Code' (for mobile wallet connection)"
echo ""
