import React, { useState, useEffect } from 'react'
import { useWallet } from '@txnlab/use-wallet-react'

const Dashboard: React.FC = () => {
    const { activeAddress } = useWallet()
    const [stats, setStats] = useState({
        totalBills: 7,
        settled: 4,
        pending: 3,
        owedAlgo: 142.5
    })

    const recentBills = [
        { id: 'BILL001', name: 'Amsterdam Trip', category: 'Travel', status: 'settled', amount: 450, token: 'ALGO', progress: 100 },
        { id: 'BILL002', name: 'Netflix Subscription', category: 'Entertainment', status: 'pending', amount: 15, token: 'ALGO', progress: 33 },
        { id: 'BILL003', name: 'Team Lunch', category: 'Food', status: 'partial', amount: 120, token: 'ALGO', progress: 66 },
    ]

    const activities = [
        { icon: '⚡', text: 'Arjun Sharma was sent a payment request for Goa Trip', time: 'Just now' },
        { icon: '✅', text: 'Priya Patel settled Netflix Subscription', time: '3 hours ago' },
        { icon: '📋', text: 'New bill Electricity Bill Q1 created on-chain', time: '1 day ago' },
        { icon: '🔔', text: 'Alert sent to Rahul Nair for Team Dinner', time: '2 days ago' },
    ]

    return (
        <>
            <div className="page-header">
                <div>
                    <div className="page-title">Dashboard</div>
                    <div className="page-subtitle">// real-time settlement overview</div>
                </div>
                <span className="chain-pill">
                    <span className="chain-dot"></span>
                    <span>Testnet</span>
                </span>
            </div>

            <div style={{ padding: '24px' }}>
                {/* STATS GRID */}
                <div className="stats-grid">
                    <div className="stat-card s1">
                        <div className="stat-icon">📊</div>
                        <div className="stat-value">{stats.totalBills}</div>
                        <div className="stat-label">Total Bills</div>
                        <div style={{ fontSize: '11px', marginTop: '8px', fontFamily: 'var(--font-mono)', color: 'var(--success)' }}>↑ +2 this week</div>
                    </div>
                    <div className="stat-card s2">
                        <div className="stat-icon">✅</div>
                        <div className="stat-value">{stats.settled}</div>
                        <div className="stat-label">Settled</div>
                        <div style={{ fontSize: '11px', marginTop: '8px', fontFamily: 'var(--font-mono)', color: 'var(--success)' }}>↑ 57% rate</div>
                    </div>
                    <div className="stat-card s3">
                        <div className="stat-icon">⏳</div>
                        <div className="stat-value">{stats.pending}</div>
                        <div className="stat-label">Pending</div>
                        <div style={{ fontSize: '11px', marginTop: '8px', fontFamily: 'var(--font-mono)', color: 'var(--warning)' }}>⚠ 2 overdue</div>
                    </div>
                    <div className="stat-card s4">
                        <div className="stat-icon">💸</div>
                        <div className="stat-value">{stats.owedAlgo}</div>
                        <div className="stat-label">ALGO Owed</div>
                        <div style={{ fontSize: '11px', marginTop: '8px', fontFamily: 'var(--font-mono)', color: 'var(--danger)' }}>↓ 3 members</div>
                    </div>
                </div>

                {/* RECENT BILLS & ACTIVITY */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '24px' }}>
                    {/* RECENT BILLS */}
                    <div className="card card-glow">
                        <div className="card-header">
                            <div>
                                <div className="card-title">Recent Bills</div>
                            </div>
                            <button className="btn btn-ghost btn-sm">View All</button>
                        </div>

                        {recentBills.map(bill => (
                            <div key={bill.id} style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--gray1)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{bill.name}</div>
                                    <span className="alert-pill" style={{ background: bill.status === 'settled' ? 'rgba(76,255,176,0.1)' : 'rgba(255,207,85,0.1)', color: bill.status === 'settled' ? 'var(--success)' : 'var(--warning)' }}>
                                        {bill.status.toUpperCase()}
                                    </span>
                                </div>
                                <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--lavender)', marginBottom: '8px' }}>
                                    {bill.amount} {bill.token}
                                </div>
                                <div className="bill-progress">
                                    <div className="bill-progress-fill" style={{ width: `${bill.progress}%` }}></div>
                                </div>
                                <div style={{ fontSize: '11px', color: 'var(--gray3)', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
                                    {bill.progress}% completed
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ACTIVITY FEED */}
                    <div className="card card-glow">
                        <div className="card-header">
                            <div className="card-title">On-chain Activity</div>
                            <div className="chain-pill" style={{ fontSize: '9px' }}>
                                <div className="chain-dot"></div>
                                <span>LIVE</span>
                            </div>
                        </div>

                        {activities.map((activity, idx) => (
                            <div key={idx} className="activity-item">
                                <div className="activity-dot" style={{ background: 'rgba(184,169,232,0.15)' }}>
                                    {activity.icon}
                                </div>
                                <div>
                                    <div className="activity-text">{activity.text}</div>
                                    <div className="activity-time">{activity.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* WALLET STATUS */}
                {!activeAddress && (
                    <div style={{ marginTop: '24px', padding: '20px', background: 'rgba(92,74,184,0.1)', border: '1px solid rgba(92,74,184,0.3)', borderRadius: '16px', textAlign: 'center' }}>
                        <div style={{ fontSize: '16px', marginBottom: '12px' }}>🪙 Connect Your Wallet</div>
                        <div style={{ fontSize: '13px', color: 'var(--gray3)', marginBottom: '16px' }}>
                            Connect your Pera Wallet to start settling bills and managing payments on-chain
                        </div>
                        <button className="btn btn-primary">Connect Pera Wallet</button>
                    </div>
                )}
            </div>
        </>
    )
}

export default Dashboard
