import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1, marginTop: '80px', paddingBottom: '40px' }}>
                {children}
            </main>
            <footer style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
                Built with Lazorkit SDK & Solana
            </footer>
        </div>
    );
};

export default Layout;
