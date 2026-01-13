import { useContext } from 'react';
import LazorkitContext from './context';

export const useLazorkit = () => {
    const context = useContext(LazorkitContext);
    if (!context) {
        throw new Error('useLazorkit must be used within a LazorkitProvider');
    }
    return context;
};
