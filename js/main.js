/* ==========================================================================
   VINZ ALILANO PORTFOLIO — MAIN ENTRY SCRIPT
   Coordinates initialization of modular scripts when DOM is ready.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize modular features if their initialization functions are defined
  if (typeof window.initTheme === 'function') {
    window.initTheme();
  }
  
  if (typeof window.initAccordion === 'function') {
    window.initAccordion();
  }
  
  if (typeof window.initCardTilt === 'function') {
    window.initCardTilt();
  }
  
  if (typeof window.initChatbot === 'function') {
    window.initChatbot();
  }
});
