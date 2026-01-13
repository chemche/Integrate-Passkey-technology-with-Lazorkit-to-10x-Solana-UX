import React from 'react';

const Button = ({ children, onClick, isLoading, variant = 'primary', className = '', ...props }) => {
    return (
        <button
            className={`btn-${variant} ${className} ${isLoading ? 'loading' : ''}`}
            onClick={onClick}
            disabled={isLoading}
            {...props}
            style={{ opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
            {isLoading && (
                <span className="spinner" style={{
                    width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite'
                }} />
            )}
            {children}
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </button>
    );
};

export default Button;
