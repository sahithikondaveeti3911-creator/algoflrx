import React from 'react'

const Settlement: React.FC = () => {
    const bills = [
        { id: 'BILL002', name: 'Netflix Subscription', status: 'pending', amount: 15, token: 'ALGO', members: [{ name: 'Arjun', paid: false }, { name: 'Priya', paid: true }, { name: 'Rahul', paid: false }] },
        { id: 'BILL003', name: 'Team Lunch', status: 'partial', amount: 120, token: 'ALGO', members: [{ name: 'Arjun', paid: true }, { name: 'Priya', paid: true }, { name: 'Rahul', paid: false }] },
    ]

    const settledBills = [
        { id: 'BILL001', name: 'Amsterdam Trip', amount: 450, token: 'ALGO', members: 3 },
        { id: 'BILL004', name: 'Movie Night', amount: 60, token: 'ALGO', members: 4 },
    ]

    return (
        <>
            <div className="page-header">
                <div>
                    <div className="page-title">Settlement Board</div>
                    <div className="page-subtitle">// on-chain bill settlement status</div>
                </div>
            </div>

            <div style={{ padding: '24px' }}>
                {/* PENDING SETTLEMENTS */}
                {bills.map(bill => (
                    <div key={bill.id} className="card card-glow" style={{ marginBottom: '24px' }}>
                        <div className="card-header">
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                    <span className="alert-pill" style={{ background: 'rgba(255,207,85,0.1)', color: 'var(--warning)' }}>
                                        {bill.status.toUpperCase()}
                                    </span>
                                </div>
                                <div className="card-title">{bill.name}</div>
                                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', marginTop: '2px' }}>
                                    ID: {bill.id}
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700, color: 'var(--lavender)' }}>
                                    {bill.amount} {bill.token}
                                </div>
                            </div>
                        </div>

                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--gray1)' }}>
                                    <th style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', textAlign: 'left', padding: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>MEMBER</th>
                                    <th style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', textAlign: 'left', padding: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>AMOUNT</th>
                                    <th style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', textAlign: 'left', padding: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>STATUS</th>
                                    <th style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', textAlign: 'left', padding: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bill.members.map((member, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid rgba(42,42,58,0.5)' }}>
                                        <td style={{ padding: '14px 8px', fontSize: '13px' }}>{member.name}</td>
                                        <td style={{ padding: '14px 8px', fontSize: '13px', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                                            {(bill.amount / bill.members.length).toFixed(2)} {bill.token}
                                        </td>
                                        <td style={{ padding: '14px 8px' }}>
                                            <span className={`alert-pill ${member.paid ? 'paid' : 'pending'}`}>
                                                {member.paid ? '✓ PAID' : '⏳ PENDING'}
                                            </span>
                                        </td>
                                        <td style={{ padding: '14px 8px' }}>
                                            {!member.paid && (
                                                <button style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', padding: '4px 8px', borderRadius: '6px', background: 'rgba(255,207,85,0.08)', border: '1px solid rgba(255,207,85,0.3)', color: 'var(--warning)', cursor: 'pointer' }}>
                                                    🔔 Remind
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ))}

                {/* SETTLED BILLS */}
                <div className="card card-glow">
                    <div className="card-header">
                        <div className="card-title">✅ Settled Bills</div>
                    </div>

                    {settledBills.map(bill => (
                        <div key={bill.id} className="history-item" style={{ marginBottom: '8px' }}>
                            <div className="history-icon" style={{ background: 'rgba(76,255,176,0.1)' }}>✅</div>
                            <div className="history-info">
                                <div className="history-name">{bill.name}</div>
                                <div className="history-meta">{bill.members} members · All paid</div>
                            </div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '15px', color: 'var(--success)', fontWeight: 700 }}>
                                {bill.amount} {bill.token}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Settlement
