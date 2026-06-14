/* ==========================================================================
   2. MILESTONE / AWARD ACCORDION DROPDOWN
   ========================================================================== */
window.initAccordion = function() {
  const accordionTrigger = document.getElementById('accordion-trigger');
  if (!accordionTrigger) return;
  
  const accordionParent = accordionTrigger.closest('.achievement-dropdown');
  if (!accordionParent) return;

  accordionTrigger.addEventListener('click', () => {
    accordionParent.classList.toggle('is-open');
  });
};
