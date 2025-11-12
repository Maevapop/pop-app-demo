import React from 'react';
import './CameraOverlay.css';

const getStatus = (value) => {
  if (value === 'good') return 'valid';
  if (value === 'ok') return 'ok';
  return 'invalid';
};

const CameraOverlay = ({ faceQuality }) => {
  const checks = [
    { id: 'placement', text: 'Visage bien placé', status: getStatus(faceQuality?.area) },
    { id: 'lighting', text: 'Bon éclairage', status: getStatus(faceQuality?.lighting) },
    { id: 'gaze', text: 'Regardez droit', status: getStatus(faceQuality?.frontal) },
  ];

  return (
    <div className="camera-overlay">
      <div className="overlay-header">
        {checks.map(check => (
          <div key={check.id} className={`check-item ${check.status}`}>
            <div className="check-icon">
              {check.status === 'valid' ? '✓' : '✕'}
            </div>
            <span>{check.text}</span>
          </div>
        ))}
      </div>
      <div className={`face-outline ${faceQuality?.hasFace ? getStatus(faceQuality?.area) : 'invalid'}`}></div>
    </div>
  );
};

export default CameraOverlay;
