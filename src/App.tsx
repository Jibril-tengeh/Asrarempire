/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import UserHome from './pages/UserHome';
import PostDetail from './pages/PostDetail';

function UserLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <Header />
      <main className="max-w-4xl mx-auto p-4 md:p-6 mt-4 md:mt-6">
        <Routes>
          <Route path="/" element={<UserHome />} />
          <Route path="/post/:id" element={<PostDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <UserLayout />
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}
