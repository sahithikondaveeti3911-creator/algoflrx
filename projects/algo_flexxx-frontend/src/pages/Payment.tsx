import React, { useState } from 'react'

const Payment: React.FC = () => {
    const [amount, setAmount] = useState('0.00')

    return (
        <>
            <div className="page-header">
                <div>
                    <div className="page-title">Pay Now</div>
                    <div className="page-subtitle">// instant on-chain settlement</div>
                </div>
            </div>

            <div style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', maxWidth: '900px' }}>
                    <div className="card" style={{ padding: '28px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                            <div>
                                <div className="card-title">Send Payment</div>
                                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)' }}>Direct ALGO / ASA transfer</div>
                            </div>
                            <div className="chain-pill" style={{ fontSize: '9px' }}>
                                <div className="chain-dot"></div>
                                <span>LIVE</span>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Recipient Wallet Address</label>
                            <input type="text" className="form-input" placeholder="ALGO wallet address (58 chars)..." />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">Amount</label>
                                <input type="number" className="form-input" placeholder="0.000000" value={amount} onChange={e => setAmount(e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Token</label>
                                <select className="form-input">
                                    <option>ALGO</option>
                                    <option>USDC</option>
                                    <option>USDT</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Note</label>
                            <input type="text" className="form-input" placeholder="Payment note (optional)" />
                        </div>

                        <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                            ⚡ Send Payment On-Chain
                        </button>
                    </div>

                    {/* PAYMENT DISPLAY */}
                    <div>
                        <div className="card" style={{ textAlign: 'center', padding: '28px', marginBottom: '16px' }}>
                            <div style={{ fontSize: '16px', marginBottom: '16px' }}>Payment Amount</div>
                            <div style={{ fontSize: '52px', fontWeight: 800, background: 'linear-gradient(135deg, var(--white), var(--lavender))', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' }}>
                                {parseFloat(amount).toFixed(2)}
                            </div>
                            <div style={{ fontSize: '14px', color: 'var(--gray3)', fontFamily: 'var(--font-mono)' }}>ALGO</div>
                        </div>

                        {/* RECENT TRANSACTIONS */}
                        <div className="card">
                            <div className="card-title" style={{ marginBottom: '16px' }}>Recent Transactions</div>

                            <div className="history-item">
                                <div className="history-icon" style={{ background: 'rgba(255,107,138,0.1)' }}>↑</div>
                                <div className="history-info">
                                    <div className="history-name">Payment to Priya Patel</div>
                                    <div className="history-meta">2 hours ago</div>
                                </div>
                                <div className="history-amount debit">-50.00 ALGO</div>
                            </div>

                            <div className="history-item">
                                <div className="history-icon" style={{ background: 'rgba(76,255,176,0.1)' }}>↓</div>
                                <div className="history-info">
                                    <div className="history-name">Received from Arjun</div>
                                    <div className="history-meta">5 hours ago</div>
                                </div>
                                <div className="history-amount credit">+75.00 ALGO</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Payment
