
(() => {
  const MODEL_URL = './assets/plant-model/model.json';
  const METADATA_URL = './assets/plant-model/metadata.json';

  let model = null;
  let loading = false;

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);
  }

  async function loadPlantModel() {
    if (model) return model;

    if (loading) {
      throw new Error('Model is already loading. Please wait.');
    }

    loading = true;

    try {
      if (!window.tmImage) {
        throw new Error(
          'Teachable Machine library unavailable. Check your internet connection and reload.'
        );
      }

      model = await window.tmImage.load(
        MODEL_URL,
        METADATA_URL
      );

      console.log('HinduKush BioSphere plant model loaded!');
      return model;
    } finally {
      loading = false;
    }
  }

  async function identifyPlant() {
    const input = document.getElementById('plantnet-photo');
    const preview = document.getElementById('plantnet-preview');
    const results = document.getElementById('plantnet-results');

    if (!input || !input.files || !input.files[0]) {
      alert('Please select a plant photograph first.');
      return;
    }

    if (!preview || !preview.complete || !preview.naturalWidth) {
      alert('Please wait for your image preview to load.');
      return;
    }

    if (results) {
      results.innerHTML = `
        <div style="background:#fff;color:#172b22;padding:18px;border-radius:12px;">
          Loading offline plant model...
        </div>
      `;
    }

    try {
      const plantModel = await loadPlantModel();
      const predictions = await plantModel.predict(preview);

      predictions.sort((a, b) => b.probability - a.probability);

      const best = predictions[0];

      if (!best) {
        throw new Error('No predictions were returned.');
      }

      const percentage = (best.probability * 100).toFixed(1);

      if (results) {
        results.innerHTML = `
          <div style="
            background:#ffffff;
            color:#172b22;
            padding:20px;
            border-radius:12px;
            border:1px solid #d5e3d9;
          ">
            <h3 style="color:#173d2b;">Offline Plant Identification</h3>

            <p style="color:#172b22;">
              <strong>Best match:</strong>
              ${escapeHTML(best.className)}
            </p>

            <p style="color:#172b22;">
              <strong>Model confidence:</strong>
              ${percentage}%
            </p>

            <h4 style="color:#173d2b;">Other possible matches</h4>

            ${predictions.map(item => `
              <p style="color:#172b22;">
                ${escapeHTML(item.className)}:
                ${(item.probability * 100).toFixed(1)}%
              </p>
            `).join('')}

            <small style="color:#45594c;">
              Experimental AI prediction. Please verify with field evidence.
            </small>
          </div>
        `;
      }

    } catch (error) {
      console.error('Offline plant model error:', error);

      if (results) {
        results.innerHTML = `
          <div style="background:#ffffff;color:#8b1e1e;padding:16px;border-radius:12px;">
            <strong>Could not run the offline model.</strong>
            <p>${escapeHTML(error.message)}</p>
          </div>
        `;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('plantnet-offline');
    const input = document.getElementById('plantnet-photo');
    const preview = document.getElementById('plantnet-preview');

    if (button) {
      button.addEventListener('click', identifyPlant);
    }

    if (input && preview) {
      input.addEventListener('change', () => {
        const file = input.files && input.files[0];

        if (file) {
          preview.src = URL.createObjectURL(file);
          preview.style.display = 'block';
        }
      });
    }
  });
})();
