import React from 'react'

const Bills: React.FC = () => {
    const bills = [
        { id: 'BILL001', name: 'Amsterdam Trip', category: 'Travel', status: 'settled', amount: 450, token: 'ALGO', members: 3, progress: 100 },
        { id: 'BILL002', name: 'Netflix Subscription', category: 'Entertainment', status: 'pending', amount: 15, token: 'ALGO', members: 4, progress: 33 },
        { id: 'BILL003', name: 'Team Lunch', category: 'Food', status: 'partial', amount: 120, token: 'ALGO', members: 5, progress: 66 },
        { id: 'BILL004', name: 'Electricity Bill Q1', category: 'Utilities', status: 'overdue', amount: 280, token: 'ALGO', members: 3, progress: 50 },
    ]

    return (
        <>
            <div className="page-header">
                <div>
                    <div className="page-title">Bills</div>
                    <div className="page-subtitle">// all group expenses</div>
                </div>
                <button className="btn btn-primary">+ New Bill</button>
            </div>

            <div style={{ padding: '24px' }}>
                <div className="tabs-bar">
                    <button className="tab-item active">All Bills</button>
                    <button className="tab-item">Pending</button>
                    <button className="tab-item">Settled</button>
                    <button className="tab-item">Overdue</button>
                </div>

                <div className="bills-grid">
                    {bills.map(bill => (
                        <div key={bill.id} className="bill-card" style={{ cursor: 'pointer' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', padding: '4px 10px', borderRadius: '20px', background: 'rgba(78,184,255,0.15)', color: '#4eb8ff' }}>
                                    ✈️ {bill.category.toUpperCase()}
                                </span>
                                <span className="alert-pill" style={{ background: bill.status === 'settled' ? 'rgba(76,255,176,0.1)' : 'rgba(255,207,85,0.1)', color: bill.status === 'settled' ? 'var(--success)' : 'var(--warning)' }}>
                                    {bill.status.toUpperCase()}
                                </span>
                            </div>
                            <div className="bill-name">{bill.name}</div>
                            <div style={{ fontSize: '11px', color: 'var(--gray3)', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>
                                {bill.members} members · {bill.token}
                            </div>
                            <div className="bill-amount">{bill.amount} {bill.token}</div>
                            <div className="bill-progress">
                                <div className="bill-progress-fill" style={{ width: `${bill.progress}%` }}></div>
                            </div>
                            <div style={{ fontSize: '11px', color: 'var(--gray3)', marginTop: '8px', fontFamily: 'var(--font-mono)' }}>
                                {bill.progress}% paid
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Bills
