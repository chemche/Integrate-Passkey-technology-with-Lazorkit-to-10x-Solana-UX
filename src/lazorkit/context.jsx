import React, { createContext, useState, useEffect, useCallback } from 'react';

const LazorkitContext = createContext(null);

export const LazorkitProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock checking local storage on mount
  // In a real app, Lazorkit SDK auto-reconnects if the session is valid.
  useEffect(() => {
    const savedUser = localStorage.getItem('lazorkit_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsConnected(true);
    }
  }, []);

  /**
   * Connects the user using Passkey authentication.
   * In a real implementation, this would trigger the WebAuthn modal.
   */
  const connect = useCallback(async () => {
    setIsLoading(true);
    // Simulate Passkey biometric delay (e.g. FaceID scan)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock user data returned from the SDK after successful auth
    const mockUser = {
      address: 'lz7x...9s2k', // Mock smart wallet address
      shortAddress: 'lz7x...9s2k',
      balance: 10.5,
    };

    setUser(mockUser);
    setIsConnected(true);
    localStorage.setItem('lazorkit_user', JSON.stringify(mockUser));
    setIsLoading(false);
  }, []);

  /**
   * Disconnects the user and clears the session.
   */
  const disconnect = useCallback(() => {
    setUser(null);
    setIsConnected(false);
    localStorage.removeItem('lazorkit_user');
  }, []);

  /**
   * Sends a gasless transaction via the Paymaster.
   * @param {number} amount - The amount of SOL to send.
   * @returns {Promise<{signature: string}>} - The transaction signature.
   */
  const sendTransaction = useCallback(async (amount) => {
    // Simulate Gasless transaction logic
    // Real SDK: await lazorkit.sendTransaction({ to: ..., amount: ... }, { paymaster: true });
    console.log(`Sending ${amount} SOL gasless...`);
    await new Promise(resolve => setTimeout(resolve, 2000));
    return { signature: '5xSig...mock...gasless' };
  }, []);

  return (
    <LazorkitContext.Provider value={{
      user,
      isConnected,
      isLoading,
      connect,
      disconnect,
      sendTransaction
    }}>
      {children}
    </LazorkitContext.Provider>
  );
};

export default LazorkitContext;
