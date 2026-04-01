import React, { useState } from 'react'

const CreateBill: React.FC = () => {
    const [billName, setBillName] = useState('')
    const [amount, setAmount] = useState('')

    return (
        <>
            <div className="page-header">
                <div>
                    <div className="page-title">Create Bill</div>
                    <div className="page-subtitle">// split a new expense on-chain</div>
                </div>
            </div>

            <div style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                    <div>
                        {/* BILL DETAILS */}
                        <div className="card card-glow" style={{ marginBottom: '16px' }}>
                            <div className="card-header" style={{ marginBottom: '16px' }}>
                                <div className="card-title">Bill Details</div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Bill Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="e.g. Team Lunch at Waterfront"
                                    value={billName}
                                    onChange={e => setBillName(e.target.value)}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Category</label>
                                    <select className="form-input">
                                        <option>🍽 Food & Dining</option>
                                        <option>✈️ Travel & Transport</option>
                                        <option>🎬 Entertainment</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Token Type</label>
                                    <select className="form-input">
                                        <option>ALGO</option>
                                        <option>USDC</option>
                                        <option>USDT</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Total Amount</label>
                                    <input
                                        type="number"
                                        className="form-input"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={e => setAmount(e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Due Date</label>
                                    <input type="date" className="form-input" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea className="form-input" placeholder="Add context about this expense..." />
                            </div>
                        </div>

                        {/* MEMBERS & SHARES */}
                        <div className="card card-glow">
                            <div className="card-header">
                                <div className="card-title">Members & Share Allocation</div>
                                <button className="btn btn-ghost btn-sm">+ Add Member</button>
                            </div>

                            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--gray3)', fontSize: '13px' }}>
                                No members added yet. Click "+ Add Member" above.
                            </div>

                            <div style={{ background: 'var(--black3)', border: '1px solid var(--gray2)', borderRadius: '10px', padding: '14px', marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--gray3)', marginBottom: '4px' }}>TOTAL SHARE ALLOCATED</div>
                                    <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--warning)' }}>0%</div>
                                </div>
                                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--warning)' }}>⚠ Add members</div>
                            </div>
                        </div>
                    </div>

                    {/* PREVIEW */}
                    <div>
                        <div className="card card-glow" style={{ marginBottom: '16px' }}>
                            <div className="card-title" style={{ marginBottom: '16px' }}>Bill Preview</div>
                            <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--gray3)' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
                                <div style={{ fontSize: '13px' }}>Fill in details to preview</div>
                            </div>
                        </div>

                        <button className="btn btn-primary btn-lg">⚡ Create Bill On-Chain</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CreateBill
