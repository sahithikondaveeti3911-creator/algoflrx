import { algo, AlgorandClient } from '@algorandfoundation/algokit-utils'
import algosdk from 'algosdk'
import { useWallet } from '@txnlab/use-wallet-react'
import { useSnackbar } from 'notistack'
import { useEffect, useMemo, useState } from 'react'
import { getAlgodConfigFromViteEnvironment, getIndexerConfigFromViteEnvironment } from '../utils/network/getAlgoClientConfigs'

type BillStatus = 'open' | 'settled'
type SplitStatus = 'pending' | 'paid'

interface Bill {
    id: string
    creatorAddress: string
    totalAmount: number
    assetId: number
    status: BillStatus
    createdAt: string
}

interface SplitRequest {
    id: string
    billId: string
    debtorAddress: string
    percent: number
    amountOwed: number
    status: SplitStatus
    txId?: string
}

interface MemberRow {
    address: string
    percent: number
}

const BILL_KEY = 'AlgoSplit:bills'
const REQUEST_KEY = 'AlgoSplit:requests'

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

const parseStorage = <T,>(key: string, fallback: T): T => {
    if (typeof window === 'undefined') return fallback
    try {
        const raw = window.localStorage.getItem(key)
        if (!raw) return fallback
        return JSON.parse(raw) as T
    } catch {
        return fallback
    }
}

const persistStorage = <T,>(key: string, value: T) => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(key, JSON.stringify(value))
}

const encodeNote = (value: string) => {
    const bytes = new TextEncoder().encode(value)
    let binary = ''
    for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i])
    }
    return btoa(binary)
}

const AlgoSplit = () => {
    const { activeAddress, transactionSigner } = useWallet()
    const { enqueueSnackbar } = useSnackbar()

    const [creatorAddress] = useState<string>(() => activeAddress ?? '')
    const [totalAmount, setTotalAmount] = useState<string>('0')
    const [assetId, setAssetId] = useState<string>('0')
    const [memberRows, setMemberRows] = useState<MemberRow[]>([{ address: '', percent: 0 }])
    const [bills, setBills] = useState<Bill[]>(() => parseStorage<Bill[]>(BILL_KEY, []))
    const [viewMode, setViewMode] = useState<'create' | 'dashboard'>('dashboard')

    const [splitRequests, setSplitRequests] = useState<SplitRequest[]>(() => parseStorage<SplitRequest[]>(REQUEST_KEY, []))
    const [loading, setLoading] = useState<boolean>(false)

    const algodConfig = getAlgodConfigFromViteEnvironment()
    const indexerConfig = getIndexerConfigFromViteEnvironment()

    const algorand = useMemo(() => {
        try {
            return AlgorandClient.fromConfig({ algodConfig, indexerConfig })
        } catch {
            return null
        }
    }, [algodConfig, indexerConfig])

    useEffect(() => {
        persistStorage(BILL_KEY, bills)
    }, [bills])

    useEffect(() => {
        persistStorage(REQUEST_KEY, splitRequests)
    }, [splitRequests])

    const myBills = bills.filter((b) => b.creatorAddress === activeAddress)
    const mySplitRequests = splitRequests.filter((r) => r.debtorAddress === activeAddress)

    const addMemberRow = () => setMemberRows((prev) => [...prev, { address: '', percent: 0 }])

    const updateMemberRow = (index: number, newRow: MemberRow) => {
        setMemberRows((prev) => {
            const next = [...prev]
            next[index] = newRow
            return next
        })
    }

    const removeMemberRow = (index: number) => {
        setMemberRows((prev) => prev.filter((_, i) => i !== index))
    }

    const createBill = async () => {
        if (!activeAddress) {
            enqueueSnackbar('Connect wallet before creating a split bill', { variant: 'warning' })
            return
        }

        const amount = Number(totalAmount)
        const asset = Number(assetId)
        if (Number.isNaN(amount) || amount <= 0) {
            enqueueSnackbar('Total amount must be greater than 0', { variant: 'error' })
            return
        }

        const validMembers = memberRows.filter((m) => m.address.trim().length === 58 && m.percent > 0)
        const fullDistribution = validMembers.reduce((sum, m) => sum + m.percent, 0)

        if (fullDistribution !== 100) {
            enqueueSnackbar('Member percentages must sum to 100%', { variant: 'error' })
            return
        }

        const id = createId()
        const bill: Bill = {
            id,
            creatorAddress: activeAddress,
            totalAmount: amount,
            assetId: asset,
            status: 'open',
            createdAt: new Date().toISOString(),
        }

        const requests: SplitRequest[] = validMembers.map((member) => ({
            id: createId(),
            billId: id,
            debtorAddress: member.address.trim(),
            percent: member.percent,
            amountOwed: Number((amount * (member.percent / 100)).toFixed(6)),
            status: 'pending',
        }))

        setBills((prev) => [...prev, bill])
        setSplitRequests((prev) => [...prev, ...requests])
        setMemberRows([{ address: '', percent: 0 }])
        setTotalAmount('0')
        setAssetId('0')
        setViewMode('dashboard')
        enqueueSnackbar('Bill created. Debtors can now pay.', { variant: 'success' })
    }

    const paySplit = async (request: SplitRequest, bill: Bill) => {
        if (!transactionSigner || !activeAddress || !algorand) {
            enqueueSnackbar('Wallet is not connected', { variant: 'warning' })
            return
        }

        if (activeAddress !== request.debtorAddress) {
            enqueueSnackbar(`Switch to ${request.debtorAddress} to pay this share`, { variant: 'info' })
            return
        }

        setLoading(true)

        try {
            const noteContents = `algo-split-bill:${bill.id}`
            const noteEncoded = new TextEncoder().encode(noteContents)
            const amountMicroAlgos = algo(request.amountOwed)

            if (bill.assetId === 0) {
                await algorand.send.payment({
                    signer: transactionSigner,
                    sender: request.debtorAddress,
                    receiver: bill.creatorAddress,
                    amount: amountMicroAlgos,
                    note: noteEncoded,
                })
            } else {
                await algorand.send.assetTransfer({
                    signer: transactionSigner,
                    sender: request.debtorAddress,
                    receiver: bill.creatorAddress,
                    assetId: BigInt(bill.assetId),
                    amount: BigInt(Math.floor(request.amountOwed)),
                    note: noteEncoded,
                })
            }

            enqueueSnackbar('Payment submitted. Verifying on-chain...', { variant: 'info' })
            await verifyRequest(request, bill)
        } catch (error) {
            enqueueSnackbar(`Payment failed: ${(error as Error).message}`, { variant: 'error' })
        } finally {
            setLoading(false)
        }
    }

    const verifyRequest = async (request: SplitRequest, bill: Bill) => {
        if (!algorand) {
            enqueueSnackbar('Algorand client not initialized', { variant: 'error' })
            return
        }

        const notePrefix = encodeNote(`algo-split-bill:${bill.id}`)
        const indexer = new algosdk.Indexer((indexerConfig.token as unknown as string) ?? '', indexerConfig.server, indexerConfig.port)

        let search = indexer.searchForTransactions().address(bill.creatorAddress).notePrefix(notePrefix)
        if (bill.assetId !== 0) {
            search = search.assetID(BigInt(bill.assetId)).txType('axfer')
        } else {
            search = search.txType('pay')
        }

        const response = await search.limit(100).do()
        const tx = (response.transactions ?? []).find((transaction: any) => {
            const sameSender = transaction.sender === request.debtorAddress
            const sameReceiver = transaction.receiver === bill.creatorAddress

            if (bill.assetId === 0) {
                return sameSender && sameReceiver && Number(transaction.amount) === Number(algo(request.amountOwed))
            }

            const assetTransfer = transaction['asset-transfer-transaction']
            return (
                sameSender &&
                sameReceiver &&
                assetTransfer?.['asset-id'] === bill.assetId &&
                Number(assetTransfer?.amount) === Math.floor(request.amountOwed)
            )
        })

        if (!tx) {
            enqueueSnackbar('Payment record not found yet on indexer. Please retry after a few seconds.', { variant: 'info' })
            return
        }

        setSplitRequests((prev) =>
            prev.map((r) =>
                r.id === request.id
                    ? {
                        ...r,
                        status: 'paid',
                        txId: tx.id,
                    }
                    : r,
            ),
        )

        setBills((prev) =>
            prev.map((b) => {
                if (b.id !== bill.id) return b
                const unsettled = splitRequests.filter((r) => r.billId === bill.id && r.id !== request.id && r.status !== 'paid')
                return { ...b, status: unsettled.length === 0 ? 'settled' : b.status }
            }),
        )

        enqueueSnackbar('Payment verified on-chain and marked as paid.', { variant: 'success' })
    }

    const verifyAllVisible = async () => {
        const actions = splitRequests
            .filter((x) => x.status === 'pending')
            .map(async (r) => {
                const bill = bills.find((b) => b.id === r.billId)
                if (!bill) return
                await verifyRequest(r, bill)
            })
        await Promise.all(actions)
    }

    const totalInProgress = splitRequests.filter((r) => r.status === 'pending').length

    return (
        <div className="w-full">
            {/* Tab Navigation */}
            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setViewMode('dashboard')}
                    className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 ${viewMode === 'dashboard'
                            ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-white shadow-lg shadow-cyan-500/50'
                            : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 border border-slate-600'
                        }`}
                >
                    📊 Dashboard
                </button>
                <button
                    onClick={() => setViewMode('create')}
                    className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 ${viewMode === 'create'
                            ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/50'
                            : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 border border-slate-600'
                        }`}
                >
                    ➕ Create Bill
                </button>
            </div>

            {viewMode === 'create' && (
                <div className="backdrop-blur-md bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-purple-500/30 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                        Create a New Split Bill
                    </h3>

                    <div className="space-y-6">
                        {/* Amount and Asset */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">Total Amount</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.000001"
                                    className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-purple-400/30 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-all"
                                    value={totalAmount}
                                    placeholder="0.00"
                                    onChange={(e) => setTotalAmount(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">Asset ID</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-purple-400/30 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-all"
                                    value={assetId}
                                    placeholder="0 for ALGO"
                                    onChange={(e) => setAssetId(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Members Section */}
                        <div>
                            <h4 className="text-lg font-bold text-gray-100 mb-4">Members & Shares</h4>
                            <div className="space-y-3 mb-4">
                                {memberRows.map((row, idx) => (
                                    <div className="grid grid-cols-[1fr_120px_50px] gap-3" key={idx}>
                                        <input
                                            type="text"
                                            className="px-4 py-2 rounded-lg bg-slate-700/50 border border-cyan-400/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all text-sm"
                                            placeholder="Wallet address"
                                            value={row.address}
                                            onChange={(e) => updateMemberRow(idx, { ...row, address: e.target.value })}
                                        />
                                        <input
                                            type="number"
                                            className="px-4 py-2 rounded-lg bg-slate-700/50 border border-cyan-400/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all text-sm"
                                            placeholder="Share %"
                                            min={0}
                                            max={100}
                                            value={row.percent}
                                            onChange={(e) => updateMemberRow(idx, { ...row, percent: Number(e.target.value) })}
                                        />
                                        <button
                                            type="button"
                                            className="px-3 py-2 rounded-lg bg-red-600/80 hover:bg-red-600 text-white font-bold transition-all text-sm"
                                            onClick={() => removeMemberRow(idx)}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <button
                                className="px-4 py-2 rounded-lg bg-cyan-600/80 hover:bg-cyan-600 text-white font-semibold transition-all text-sm"
                                onClick={addMemberRow}
                            >
                                + Add Member
                            </button>
                        </div>

                        <button
                            className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold text-lg hover:from-purple-600 hover:to-pink-700 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/75 transition-all duration-300 hover:scale-105"
                            onClick={createBill}
                        >
                            Create Bill 🚀
                        </button>
                    </div>
                </div>
            )}

            {viewMode === 'dashboard' && (
                <div className="space-y-6">
                    {/* Stats Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="backdrop-blur-md bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-cyan-400/30 rounded-xl p-4">
                            <p className="text-gray-400 text-sm mb-1">Your Bills Created</p>
                            <p className="text-3xl font-bold text-cyan-300">{myBills.length}</p>
                        </div>
                        <div className="backdrop-blur-md bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-4">
                            <p className="text-gray-400 text-sm mb-1">Pending Payments</p>
                            <p className="text-3xl font-bold text-purple-300">{mySplitRequests.filter(r => r.status === 'pending').length}</p>
                        </div>
                        <div className="backdrop-blur-md bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-400/30 rounded-xl p-4">
                            <p className="text-gray-400 text-sm mb-1">Total Owed</p>
                            <p className="text-3xl font-bold text-amber-300">{mySplitRequests.reduce((sum, r) => sum + (r.status === 'pending' ? r.amountOwed : 0), 0).toFixed(2)}</p>
                        </div>
                    </div>

                    {/* Your Bills */}
                    {myBills.length > 0 && (
                        <div>
                            <h4 className="text-xl font-bold text-gray-100 mb-4">📋 Your Bills</h4>
                            <div className="space-y-4">
                                {myBills.map((bill) => {
                                    const billRequests = splitRequests.filter((r) => r.billId === bill.id)
                                    const paid = billRequests.filter((r) => r.status === 'paid').length
                                    const pct = billRequests.length > 0 ? Math.round((paid / billRequests.length) * 100) : 0

                                    const statusColor =
                                        bill.status === 'settled'
                                            ? 'from-green-500/20 to-emerald-500/20 border-green-400/30'
                                            : 'from-blue-500/20 to-cyan-500/20 border-blue-400/30'
                                    const statusBadge =
                                        bill.status === 'settled'
                                            ? '✅ Settled'
                                            : `⏳ ${pct}% Complete`

                                    return (
                                        <div
                                            key={bill.id}
                                            className={`backdrop-blur-md bg-gradient-to-br ${statusColor} border rounded-xl p-5 hover:shadow-lg hover:shadow-blue-500/20 transition-all`}
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h5 className="font-bold text-white mb-1">Bill #{bill.id.slice(-6)}</h5>
                                                    <p className="text-sm text-gray-400">{new Date(bill.createdAt).toLocaleDateString()}</p>
                                                </div>
                                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-gray-200">
                                                    {statusBadge}
                                                </span>
                                            </div>

                                            <div className="mb-3">
                                                <p className="text-2xl font-bold text-white">
                                                    {bill.totalAmount} <span className="text-sm text-gray-400">{bill.assetId === 0 ? 'ALGO' : `ASA ${bill.assetId}`}</span>
                                                </p>
                                                <div className="w-full bg-slate-700/50 rounded-full h-2 mt-2">
                                                    <div
                                                        className="bg-gradient-to-r from-cyan-400 to-blue-600 h-2 rounded-full transition-all duration-500"
                                                        style={{ width: `${pct}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                {billRequests.map((request) => (
                                                    <div className="flex justify-between items-center text-sm" key={request.id}>
                                                        <div>
                                                            <p className="text-gray-300">{request.debtorAddress.slice(0, 12)}...</p>
                                                            <p className="text-xs text-gray-500">
                                                                {request.amountOwed} {bill.assetId === 0 ? 'ALGO' : `ASA`} ({request.percent}%)
                                                            </p>
                                                        </div>
                                                        <div className="flex gap-2 items-center">
                                                            <span
                                                                className={`px-2 py-1 rounded text-xs font-bold ${request.status === 'paid'
                                                                        ? 'bg-green-600/80 text-white'
                                                                        : 'bg-yellow-600/80 text-white'
                                                                    }`}
                                                            >
                                                                {request.status === 'paid' ? '✓ Paid' : 'Pending'}
                                                            </span>
                                                            {request.status === 'pending' && activeAddress === bill.creatorAddress && (
                                                                <button
                                                                    className="px-2 py-1 rounded text-xs bg-cyan-600/80 hover:bg-cyan-600 text-white font-bold"
                                                                    onClick={() => verifyRequest(request, bill)}
                                                                >
                                                                    Verify
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}

                    {/* Your Debts */}
                    {mySplitRequests.length > 0 && (
                        <div>
                            <h4 className="text-xl font-bold text-gray-100 mb-4">💳 Your Debts</h4>
                            <div className="space-y-4">
                                {mySplitRequests.map((request) => {
                                    const bill = bills.find((b) => b.id === request.billId)
                                    if (!bill) return null

                                    return (
                                        <div
                                            key={request.id}
                                            className={`backdrop-blur-md bg-gradient-to-br ${request.status === 'paid'
                                                    ? 'from-green-500/20 to-emerald-500/20 border-green-400/30'
                                                    : 'from-pink-500/20 to-rose-500/20 border-pink-400/30'
                                                } border rounded-xl p-5 hover:shadow-lg transition-all`}
                                        >
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h5 className="font-bold text-white mb-1">Bill #{bill.id.slice(-6)}</h5>
                                                    <p className="text-2xl font-bold text-gray-100 mb-1">
                                                        {request.amountOwed} <span className="text-sm text-gray-400">{bill.assetId === 0 ? 'ALGO' : `ASA`}</span>
                                                    </p>
                                                    <p className="text-sm text-gray-400">Creator: {bill.creatorAddress.slice(0, 12)}...</p>
                                                </div>
                                                <div className="text-right">
                                                    <span
                                                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${request.status === 'paid'
                                                                ? 'bg-green-600/80 text-white'
                                                                : 'bg-yellow-600/80 text-white'
                                                            }`}
                                                    >
                                                        {request.status === 'paid' ? '✓ Paid' : 'Pending'}
                                                    </span>
                                                    {request.status === 'pending' && (
                                                        <button
                                                            className="block w-full mt-2 px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold hover:from-pink-600 hover:to-rose-700 shadow-lg shadow-pink-500/50 hover:shadow-pink-500/75 transition-all duration-300 hover:scale-105 disabled:opacity-50"
                                                            onClick={() => paySplit(request, bill)}
                                                            disabled={loading}
                                                        >
                                                            {loading ? '⏳ Processing' : '💰 Pay Now'}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}

                    {myBills.length === 0 && mySplitRequests.length === 0 && (
                        <div className="backdrop-blur-md bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-600/50 rounded-xl p-12 text-center">
                            <p className="text-4xl mb-4">🎉</p>
                            <p className="text-gray-300 text-lg">No bills yet! Create your first split bill to get started.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default AlgoSplit
