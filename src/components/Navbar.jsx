import React from 'react';
import { useLazorkit } from '../lazorkit';
import Button from './Button';

const Navbar = () => {
    const { user, connect, disconnect, isLoading, isConnected } = useLazorkit();

    return (
        <nav style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
            padding: '20px 0'
        }}>
            <div className="container glass-panel" style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 24px', marginTop: '10px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        width: '32px', height: '32px', background: 'var(--gradient-main)',
                        borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 'bold', fontSize: '20px'
                    }}>L</div>
                    <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.5px' }}>LAZORKIT</span>
                </div>

                {isConnected ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                            {user.shortAddress}
                        </span>
                        <Button onClick={disconnect} variant="primary" style={{ background: 'rgba(255,255,255,0.1)', fontSize: '0.9rem', padding: '8px 16px' }}>
                            Disconnect
                        </Button>
                    </div>
                ) : (
                    <Button onClick={connect} isLoading={isLoading}>
                        Connect with Passkey
                    </Button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
