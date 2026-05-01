import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';

// Pages
import Dashboard from './pages/Dashboard';
import DIDs from './pages/DIDs';
import Credentials from './pages/Credentials';
import IssueVC from './pages/IssueVC';
import Verify from './pages/Verify';
import Connections from './pages/Connections';
import OOB from './pages/OOB';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="flex bg-background-light dark:bg-background-dark min-h-screen text-appleGrey-700 dark:text-appleGrey-100 transition-colors duration-500 ease-out-expo overflow-hidden">
        {/* Subtle background glow */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-appleBlue-light/5 dark:bg-appleBlue-dark/5 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-purple-500/5 blur-[100px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 h-screen">
          <TopBar />
          <main className="flex-1 overflow-y-auto relative scroll-smooth">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dids" element={<DIDs />} />
              <Route path="/credentials" element={<Credentials />} />
              <Route path="/issue" element={<IssueVC />} />
              <Route path="/verify" element={<Verify />} />
              <Route path="/connections" element={<Connections />} />
              <Route path="/oob" element={<OOB />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
