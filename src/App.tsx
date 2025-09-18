import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { initializeDatabase } from './lib/database';
import { initializeMockApi } from './lib/mockApi';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import { JobDetail } from './components/jobs/JobDetail';
import Candidates from './pages/Candidates';
import Assessments from './pages/Assessments';
import Settings from './pages/Settings';
import Layout from './components/layout/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Correct place to call useEffect
  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initializeDatabase();
        await initializeMockApi();
        
        // Check authentication status (in a real app, this would check tokens, etc.)
        const authStatus = localStorage.getItem('isAuthenticated');
        setIsAuthenticated(authStatus === 'true');
      } catch (error) {
        console.error('Error initializing app:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    initializeApp();
  }, []);

  const handleLogin = () => {
    console.log('handleLogin called - setting authentication to true');
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
    console.log('Authentication state updated, localStorage set');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading TalentFlow...</p>
        </div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:jobId" element={<JobDetail />} />
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/candidates/:candidateId" element={<div>Candidate Detail - Coming Soon</div>} />
            <Route path="/assessments" element={<Assessments />} />
            <Route path="/assessments/:assessmentId" element={<Assessments />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
    </QueryClientProvider>
  );
}

export default App;
