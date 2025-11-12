// ATTENTION : Pour cette démo, les clés sont stockées ici.
// Dans une application de production, elles devraient être sur un serveur backend sécurisé.
const API_KEY = 'neKon9wSHVzNBHEGlI2bkrQ1V7ZnEjNB';
const API_SERVER = 'https://yce-api-01.perfectcorp.com';

/**
 * Étape 1: Demander une URL pour l'upload de l'image.
 */
const getUploadUrl = async () => {
  const endpoint = `${API_SERVER}/s2s/v2.0/file/skin-analysis`;
  const headers = {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  };
  const body = JSON.stringify({
    files: [{}]
  });

  try {
    const response = await fetch(endpoint, { method: 'POST', headers, body });
    if (!response.ok) {
      throw new Error(`Erreur API (getUploadUrl): ${response.statusText}`);
    }
    const data = await response.json();
    // Retourne l'URL d'upload et le file_id
    return data.data.files[0];
  } catch (error) {
    console.error(error);
    throw error;
  }
};

/**
 * Étape 2: Uploader l'image vers l'URL fournie.
 */
const uploadFile = async (uploadUrl, file) => {
  try {
    const response = await fetch(uploadUrl, {
      method: 'PUT',
      headers: { 'Content-Type': file.type },
      body: file,
    });
    if (!response.ok) {
      throw new Error(`Erreur lors de l'upload du fichier: ${response.statusText}`);
    }
    return true;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

/**
 * Étape 3: Démarrer la tâche d'analyse de peau.
 */
const startSkinAnalysis = async (fileId) => {
  const endpoint = `${API_SERVER}/s2s/v2.0/task/skin-analysis`;
  const headers = {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  };
  const body = JSON.stringify({
    src_file_id: fileId,
    // Nous analysons 7 problèmes de peau en qualité standard pour commencer
    dst_actions: [
      "wrinkle",
      "pore",
      "texture",
      "acne",
      "oiliness",
      "redness",
      "eye_bag"
    ]
  });

  try {
    const response = await fetch(endpoint, { method: 'POST', headers, body });
    if (!response.ok) {
      throw new Error(`Erreur API (startSkinAnalysis): ${response.statusText}`);
    }
    const data = await response.json();
    return data.data.task_id;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

/**
 * Étape 4: Vérifier le statut de la tâche jusqu'à sa complétion.
 */
const pollTaskStatus = async (taskId) => {
  const endpoint = `${API_SERVER}/s2s/v2.0/task/skin-analysis/${taskId}`;
  const headers = {
    'Authorization': `Bearer ${API_KEY}`,
  };

  try {
    const response = await fetch(endpoint, { headers });
    if (!response.ok) {
      throw new Error(`Erreur API (pollTaskStatus): ${response.statusText}`);
    }
    const data = await response.json();
    return data.data; // Contient task_status et results si terminé
  } catch (error) {
    console.error(error);
    throw error;
  }
};


// Fonction principale qui orchestre tout le processus
export const performSkinAnalysis = async (file) => {
  try {
    console.log("Étape 1: Obtention de l'URL d'upload...");
    const { requests, file_id } = await getUploadUrl();
    const uploadUrl = requests[0].url;

    console.log("Étape 2: Upload de l'image...");
    await uploadFile(uploadUrl, file);

    console.log("Étape 3: Démarrage de l'analyse...");
    const taskId = await startSkinAnalysis(file_id);
    console.log(`Tâche démarrée avec l'ID: ${taskId}`);

    // Boucle de polling pour vérifier le statut
    let taskData;
    do {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Attendre 5 secondes entre chaque vérification
      console.log("Vérification du statut de la tâche...");
      taskData = await pollTaskStatus(taskId);
      console.log(`Statut actuel: ${taskData.task_status}`);
    } while (taskData.task_status === 'running');

    if (taskData.task_status === 'success') {
      console.log("Analyse terminée avec succès !");
      // Pour l'instant, nous retournons juste les données.
      // Il faudra télécharger et dézipper le résultat.
      return taskData.results;
    } else {
      throw new Error(`L'analyse a échoué avec l'erreur: ${taskData.error_message}`);
    }

  } catch (error) {
    console.error("Une erreur est survenue durant le processus d'analyse de peau:", error);
    throw error;
  }
};
