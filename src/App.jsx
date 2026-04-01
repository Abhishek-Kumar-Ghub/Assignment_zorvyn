import React from 'react';
import { Layout } from './components/layout/Layout';
import { useAppStore } from './store/useAppStore';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Insights from './components/insights';

function App() {
  const { activeView } = useAppStore();

  const renderView = () => {
    switch (activeView) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Transactions':
        return <Transactions />;
      case 'Insights':
        return <Insights />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
}

export default App;
