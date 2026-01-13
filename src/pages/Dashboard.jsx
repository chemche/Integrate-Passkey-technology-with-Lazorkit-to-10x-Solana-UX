import React, { useState } from 'react';
import { useLazorkit } from '../lazorkit';
import Button from '../components/Button';

const Dashboard = () => {
    const { user, sendTransaction } = useLazorkit();
    const [txnHash, setTxnHash] = useState(null);
    const [isSending, setIsSending] = useState(false);

    const handleSend = async () => {
        setIsSending(true);
        setTxnHash(null);
        try {
            const { signature } = await sendTransaction(1.5);
            setTxnHash(signature);
        } catch (e) {
            console.error(e);
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="container" style={{ paddingTop: '40px' }}>
            <div className="glass-panel animate-fade-in" style={{
                maxWidth: '600px', margin: '0 auto', padding: '40px', textAlign: 'center'
            }}>
                <div style={{ marginBottom: '30px' }}>
                    <div style={{
                        width: '80px', height: '80px', background: 'var(--gradient-main)', borderRadius: '50%',
                        margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '2rem'
                    }}>
                        🦄
                    </div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Your Smart Wallet</h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', fontFamily: 'monospace' }}>
                        {user.address}
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
                    {/* In a real app, fetch balance via connection.getBalance(user.address) */}
                    <StatBox label="Balance" value={`${user.balance} SOL`} />
                    <StatBox label="Network" value="Solana Devnet" />
                </div>

                <div style={{ borderTop: '1px solid hsla(0,0%,100%,0.1)', paddingTop: '30px' }}>
                    <h3 style={{ marginBottom: '20px' }}>Gasless Transaction Demo</h3>

                    <Button
                        onClick={handleSend}
                        isLoading={isSending}
                        style={{ width: '100%', justifyContent: 'center', marginBottom: '20px' }}
                    >
                        Send 1.5 SOL (No Gas Fee)
                    </Button>

                    {txnHash && (
                        <div className="animate-fade-in" style={{
                            background: 'hsla(145, 60%, 20%, 0.4)', border: '1px solid hsla(145, 60%, 50%, 0.3)',
                            padding: '16px', borderRadius: '12px', color: 'hsl(145, 80%, 70%)', fontSize: '0.9rem'
                        }}>
                            ✅ Transaction Successful! <br />
                            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>Sig: {txnHash}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const StatBox = ({ label, value }) => (
    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px' }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '5px' }}>{label}</div>
        <div style={{ fontSize: '1.4rem', fontWeight: 600 }}>{value}</div>
    </div>
);

export default Dashboard;
