import React from 'react';
import './App.css';
import Header from './components/Header';
import FeaturedSection from './components/FeaturedSection';
import ContentWithSidebar from './components/ContentWithSidebar';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <FeaturedSection />
      <ContentWithSidebar />
      <Footer />
    </div>
  );
}

export default App;