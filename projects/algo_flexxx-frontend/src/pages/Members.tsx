import React from 'react'

const Members: React.FC = () => {
    const members = [
        { id: 1, name: 'Arjun Sharma', wallet: 'ARJD...QWER', color: '#8b5cf6', owes: 45, paid: 120, bills: 5 },
        { id: 2, name: 'Priya Patel', wallet: 'PRIY...ASDF', color: '#ec4899', owes: 28, paid: 200, bills: 4 },
        { id: 3, name: 'Rahul Nair', wallet: 'RAHU...ZXCV', color: '#06b6d4', owes: 35, paid: 150, bills: 6 },
    ]

    return (
        <>
            <div className="page-header">
                <div>
                    <div className="page-title">Members</div>
                    <div className="page-subtitle">// your group members directory</div>
                </div>
                <button className="btn btn-primary">+ Add Member</button>
            </div>

            <div style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    {members.map(member => (
                        <div key={member.id} className="card" style={{ textAlign: 'center' }}>
                            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: `${member.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 700, margin: '0 auto 12px', color: member.color }}>
                                {member.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '4px' }}>{member.name}</div>
                            <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', wordBreak: 'break-all', marginBottom: '12px' }}>
                                {member.wallet}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', marginBottom: '14px' }}>
                                <div>
                                    <div style={{ color: 'var(--danger)', fontWeight: 700, fontSize: '14px', marginBottom: '2px' }}>{member.owes} A</div>
                                    <div>Owes</div>
                                </div>
                                <div>
                                    <div style={{ color: 'var(--success)', fontWeight: 700, fontSize: '14px', marginBottom: '2px' }}>{member.paid} A</div>
                                    <div>Paid</div>
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '2px' }}>{member.bills}</div>
                                    <div>Bills</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <button className="btn btn-ghost btn-sm">✏️ Edit</button>
                                <button className="btn btn-ghost btn-sm">⚡ Pay</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Members
