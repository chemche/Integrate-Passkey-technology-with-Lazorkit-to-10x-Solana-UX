import React from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import { useLazorkit } from './lazorkit';

function App() {
  const { isConnected } = useLazorkit();

  return (
    <Layout>
      {isConnected ? <Dashboard /> : <Home />}
    </Layout>
  );
}

export default App;
