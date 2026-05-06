import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import History from './pages/History';

function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'upload' | 'history'>('dashboard');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'upload' && <Upload onUploadSuccess={() => setCurrentPage('history')} />}
        {currentPage === 'history' && <History />}
      </main>
    </div>
  );
}

export default App;
