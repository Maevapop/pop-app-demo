import React, { useState, useEffect, useRef } from 'react';
import { performSkinAnalysis } from '../services/youcam';
import CameraOverlay from '../components/CameraOverlay'; // We might not need this with UI mode, but let's keep it for now

const FaceScan = () => {
  const [image, setImage] = useState(null); // Stores the base64 image from the camera
  const [analysisResult, setAnalysisResult] = useState(null);
  const [status, setStatus] = useState('initializing'); // initializing, preview, captured, loading, success, error
  const [error, setError] = useState(null);
  const [faceQuality, setFaceQuality] = useState(null);
  const ymkContainerRef = useRef(null);

  // Function to initialize the YMK Camera Kit
  const initializeYMK = () => {
    if (window.YMK) {
      console.log("Initializing YMK...");
      YMK.init({
        width: 320,
        height: 400,
        language: "enu",
        moduleMode: "ui", // Use the built-in UI
        container: ymkContainerRef.current,
      });

      // Add event listeners
      YMK.addEventListener("faceQualityChanged", (quality) => {
        setFaceQuality(quality);
      });

      YMK.addEventListener("skinAnalysisDetectionCaptured", (capturedImage) => {
        console.log("Image captured!");
        setImage(capturedImage);
        setStatus('captured');
        YMK.close();
      });
      
      YMK.addEventListener("cameraOpened", () => {
        console.log("Camera opened, status set to preview.");
        setStatus('preview');
      });

      YMK.addEventListener("cameraFailed", () => {
        setError("Impossible d'accéder à la caméra. Veuillez vérifier les autorisations de votre navigateur.");
        setStatus('error');
      });

      YMK.openSkincareCamera();
    }
  };

  useEffect(() => {
    // Load the SDK script
    const script = document.createElement('script');
    script.src = 'https://plugins-media.makeupar.com/v1.0-skincare-camera-kit/sdk.js';
    script.async = true;
    script.onload = () => {
      console.log("YMK SDK script loaded.");
      window.ymkAsyncInit = initializeYMK;
    };
    document.body.appendChild(script);

    return () => {
      // Cleanup
      if (window.YMK) {
        YMK.close();
      }
      document.body.removeChild(script);
    };
  }, []);

  const handleRetake = () => {
    setImage(null);
    setAnalysisResult(null);
    setStatus('initializing');
    setError(null);
    // Re-initialize YMK
    setTimeout(initializeYMK, 100);
  };

  const handleScan = async () => {
    if (!image) {
      alert('Veuillez prendre une photo.');
      return;
    }

    setStatus('loading');
    setError(null);
    setAnalysisResult(null);

    try {
      // Convert base64 data URL to Blob for the analysis function
      const fetchRes = await fetch(image);
      const blob = await fetchRes.blob();
      
      const result = await performSkinAnalysis(blob);
      setAnalysisResult(result);
      setStatus('success');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h2>Étape 2: Scan du visage</h2>
      <p>{status === 'captured' ? "Validez la photo ou reprenez-en une autre." : "Placez votre visage dans le cadre."}</p>
      
      <div ref={ymkContainerRef} style={{
        width: '320px',
        height: '400px',
        border: '2px dashed #ccc',
        margin: '20px auto',
        position: 'relative',
        backgroundColor: '#000',
        display: image ? 'none' : 'block' // Hide camera view when image is captured
      }}>
        {/* YMK UI will be injected here */}
      </div>

      {image && (
        <div style={{ width: '320px', height: '400px', margin: '20px auto' }}>
          <img 
            src={image} 
            alt="Aperçu" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </div>
      )}
      
      {status === 'error' && (
         <div style={{ color: 'red', marginTop: '20px' }}>
          <p>{error}</p>
        </div>
      )}

      {status === 'captured' && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
          <button onClick={handleRetake} disabled={status === 'loading'}>
            Reprendre
          </button>
          <button onClick={handleScan} disabled={status === 'loading'}>
            {status === 'loading' ? 'Analyse en cours...' : 'Démarrer le scan'}
          </button>
        </div>
      )}

      {status === 'success' && (
        <div style={{ marginTop: '20px', textAlign: 'left', maxWidth: '600px', margin: '20px auto' }}>
          <h3>Résultats de l'analyse :</h3>
          <pre style={{ background: '#f0f0f0', padding: '10px', borderRadius: '5px', whiteSpace: 'pre-wrap' }}>
            {JSON.stringify(analysisResult, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default FaceScan;
