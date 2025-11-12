import React from 'react';
import './HomePage.css';

const HomePage = ({ onStartClick }) => {
  return (
    <div className="home-container">
      <h1>Bienvenue sur POP</h1>
      <p>Votre assistant personnel pour un diagnostic de peau intelligent.</p>
      <button className="start-button" onClick={onStartClick}>Démarrer mon check-up IA</button>
    </div>
  );
};

export default HomePage;
