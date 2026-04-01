import React from 'react'

const History: React.FC = () => {
    const transactions = [
        { id: 1, type: 'sent', note: 'Payment to Priya Patel for Amsterdam Trip', amount: 150, token: 'ALGO', time: '2 hours ago' },
        { id: 2, type: 'received', note: 'Received from Rahul Nair', amount: 75, token: 'ALGO', time: '5 hours ago' },
        { id: 3, type: 'sent', note: 'Netflix Bill Payment', amount: 5, token: 'ALGO', time: '1 day ago' },
        { id: 4, type: 'sent', note: 'Team Lunch Settlement', amount: 40, token: 'ALGO', time: '3 days ago' },
    ]

    return (
        <>
            <div className="page-header">
                <div>
                    <div className="page-title">Transaction History</div>
                    <div className="page-subtitle">// all on-chain transactions</div>
                </div>
            </div>

            <div style={{ padding: '24px' }}>
                <div className="tabs-bar">
                    <button className="tab-item active">All Transactions</button>
                    <button className="tab-item">Sent</button>
                    <button className="tab-item">Received</button>
                </div>

                <div className="card card-glow">
                    {transactions.map(tx => (
                        <div key={tx.id} className="history-item">
                            <div className="history-icon" style={{ background: tx.type === 'sent' ? 'rgba(255,107,138,0.1)' : 'rgba(76,255,176,0.1)' }}>
                                {tx.type === 'sent' ? '↑' : '↓'}
                            </div>
                            <div className="history-info">
                                <div className="history-name">{tx.note}</div>
                                <div className="history-meta">{tx.time}</div>
                            </div>
                            <div className={`history-amount ${tx.type === 'sent' ? 'debit' : 'credit'}`}>
                                {tx.type === 'sent' ? '-' : '+'}{tx.amount} {tx.token}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default History
