import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Batches from './pages/Batches';
import QualityCheck from './pages/QualityCheck';
import Compliance from './pages/Compliance';
import Login from './pages/Login';

const Layout = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = React.useState(true);

  return (
    <div className="flex min-h-screen bg-dark">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden transition-all duration-300">
        <Navbar toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
        <main className="p-4 md:p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (

    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          isAuthenticated ? (
            <Layout>
              <Dashboard />
            </Layout>
          ) : (
            <Navigate to="/login" />
          )
        } />

        <Route path="/inventory" element={
          <Layout>
            <Inventory />
          </Layout>
        } />

        <Route path="/production" element={
          <Layout>
            <Batches />
          </Layout>
        } />

        <Route path="/quality" element={
          <Layout>
            <QualityCheck />
          </Layout>
        } />

        <Route path="/compliance" element={
          <Layout>
            <Compliance />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
