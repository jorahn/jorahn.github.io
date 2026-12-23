import ComponentManager from './component-manager.js';

// Initialize the component manager when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
  console.log('Initializing ROOK-CLF Demo App');
  
  const componentManager = new ComponentManager();
  await componentManager.init();
  
  // (The old mobile-nav toggle was removed with the old header; the site shell has no hamburger.)
  
  console.log('ROOK-CLF Demo App initialized');
});