import { SupportedWallet, WalletId, WalletManager, WalletProvider } from '@txnlab/use-wallet-react'
import { SnackbarProvider } from 'notistack'
import { useMemo, useState } from 'react'
import Home from './Home'
import { getAlgodConfigFromViteEnvironment, getKmdConfigFromViteEnvironment } from './utils/network/getAlgoClientConfigs'

export default function App() {
  const [networkMode, setNetworkMode] = useState<'testnet' | 'mainnet' | 'localnet'>('testnet')

  const walletManager = useMemo(() => {
    let supportedWallets: SupportedWallet[]
    const networksConfig: any = {}

    // TestNet Configuration
    networksConfig['testnet'] = {
      algod: {
        baseServer: 'https://testnet-api.algonode.cloud',
        port: 443,
        token: '',
      },
    }

    // MainNet Configuration
    networksConfig['mainnet'] = {
      algod: {
        baseServer: 'https://mainnet-api.algonode.cloud',
        port: 443,
        token: '',
      },
    }

    // LocalNet Configuration
    networksConfig['localnet'] = {
      algod: {
        baseServer: 'http://localhost',
        port: 4001,
        token: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      },
    }

    // Wallets differ by network
    if (networkMode === 'localnet') {
      const kmdConfig = getKmdConfigFromViteEnvironment()
      supportedWallets = [
        {
          id: WalletId.KMD,
          options: {
            baseServer: kmdConfig.server,
            token: String(kmdConfig.token),
            port: String(kmdConfig.port),
          },
        },
      ]
    } else {
      // Pera, Defly, Exodus for TestNet/MainNet
      supportedWallets = [
        { id: WalletId.PERA },
        { id: WalletId.DEFLY },
        { id: WalletId.EXODUS },
      ]
    }

    return new WalletManager({
      wallets: supportedWallets,
      defaultNetwork: networkMode,
      networks: networksConfig,
      options: {
        resetNetwork: true,
      },
    })
  }, [networkMode])

  return (
    <SnackbarProvider maxSnack={3}>
      <WalletProvider manager={walletManager}>
        <Home currentNetwork={networkMode} onNetworkChange={setNetworkMode} />
      </WalletProvider>
    </SnackbarProvider>
  )
}
