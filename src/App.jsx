import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import IdentificationForm from './pages/IdentificationForm';
import FaceScan from './pages/FaceScan';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="App">
      {currentPage === 'home' && <HomePage onStartClick={() => navigate('form')} />}
      {currentPage === 'form' && <IdentificationForm onFormSubmit={() => navigate('scan')} />}
      {currentPage === 'scan' && <FaceScan />}
    </div>
  );
}

export default App;
