import './style.css'
import { initScrollVideo } from './logic/scrollVideo.js'
import { initGlitchEffects } from './effects/glitchEffects.js'
import { initInteractions } from './logic/uiInteractions.js'
import { initRejectButton } from './components/rejectButton.js'
import { initSideTVs } from './components/sideTVs.js'

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Backgrounds/Infrastructure
  initScrollVideo();
  initSideTVs();

  // Initialize Styles/Effects
  initGlitchEffects();

  // Initialize Interactive Elements
  initInteractions();
  initRejectButton();
});
