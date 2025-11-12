import React, { useState } from 'react';
import './IdentificationForm.css';

const IdentificationForm = ({ onFormSubmit }) => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userId = crypto.randomUUID();
    const userData = {
      id: userId,
      ...formData,
    };
    localStorage.setItem('userData', JSON.stringify(userData));
    console.log('Données sauvegardées:', userData);
    alert('Vos informations ont été enregistrées !');
    onFormSubmit();
  };

  return (
    <div className="form-container">
      <h2>Étape 1: Identification</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nom">Nom</label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="prenom">Prénom</label>
          <input
            type="text"
            id="prenom"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Adresse e-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="submit-button">Valider</button>
      </form>
    </div>
  );
};

export default IdentificationForm;
