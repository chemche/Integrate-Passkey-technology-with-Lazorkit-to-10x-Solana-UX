import React from 'react';
import { useLazorkit } from '../lazorkit';
import Button from '../components/Button';

const Home = () => {
    const { connect, isLoading } = useLazorkit();

    return (
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
            <div className="animate-fade-in">
                <h1 style={{
                    fontSize: '4rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem',
                    letterSpacing: '-2px'
                }}>
                    {/* Customization Note: Edit your project branding here */}
                    The Future of <br />
                    <span className="text-gradient">Solana Wallets</span> is Here
                </h1>
                <p style={{
                    fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem'
                }}>
                    No seed phrases. No gas fees. <br /> Just seamless, biometric-secured transactions with Lazorkit SDK.
                </p>

                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <Button onClick={connect} isLoading={isLoading} style={{ padding: '16px 48px', fontSize: '1.2rem' }}>
                        Get Started with Passkey
                    </Button>
                    <a href="https://github.com/lazorkit/lazorkit" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                        <Button variant="secondary" style={{
                            background: 'transparent', border: '1px solid var(--color-text-muted)', padding: '16px 32px', fontSize: '1.2rem'
                        }}>
                            View Docs
                        </Button>
                    </a>
                </div>

                <div style={{ marginTop: '5rem', display: 'flex', gap: '40px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <FeatureCard title="Biometric Security" icon="👆" desc="Login with FaceID or TouchID." />
                    <FeatureCard title="Gasless Transactions" icon="⛽" desc="Users never worry about SOL fees." />
                    <FeatureCard title="Smart Accounts" icon="🧠" desc="Programmable on-chain logic." />
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ title, icon, desc }) => (
    <div className="glass-panel" style={{ padding: '24px', width: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
        <div style={{ fontSize: '2.5rem' }}>{icon}</div>
        <h3 style={{ fontWeight: 600 }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{desc}</p>
    </div>
);

export default Home;
