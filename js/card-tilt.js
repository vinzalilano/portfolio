/* ==========================================================================
   3. 3D HOLOGRAM ACCESSCARD TILT EFFECT
   ========================================================================== */
window.initCardTilt = function() {
  const accessCard = document.getElementById('devs-access-card');

  if (accessCard) {
    accessCard.addEventListener('mousemove', (e) => {
      const cardRect = accessCard.getBoundingClientRect();
      
      // Mouse X / Y coordinates relative to the card boundaries
      const mouseX = e.clientX - cardRect.left;
      const mouseY = e.clientY - cardRect.top;
      
      // Convert positions to percentages (0% to 100%) for glare reflection gradient
      const percentX = (mouseX / cardRect.width) * 100;
      const percentY = (mouseY / cardRect.height) * 100;
      
      // Calculate angle offset relative to the absolute center of card (-0.5 to 0.5)
      const centerOffsetX = (mouseX / cardRect.width) - 0.5;
      const centerOffsetY = (mouseY / cardRect.height) - 0.5;
      
      // Determine degrees of rotation (Max 14 degrees)
      const maxTilt = 14;
      const tiltX = centerOffsetX * maxTilt; // Left/Right tilt
      const tiltY = centerOffsetY * maxTilt; // Up/Down tilt
      
      // Apply custom inline style coordinates for the shiny glare radial background
      accessCard.style.setProperty('--mouse-x', `${percentX}%`);
      accessCard.style.setProperty('--mouse-y', `${percentY}%`);
      
      // Trigger 3D Perspective Rotation transform styles
      // Note: rotating around Y-axis is triggered by X coordinate offset, and vice-versa
      accessCard.style.transform = `rotateX(${-tiltY}deg) rotateY(${tiltX}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    // Reset rotation styles on mouse leave
    accessCard.addEventListener('mouseleave', () => {
      accessCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      accessCard.style.setProperty('--mouse-x', '50%');
      accessCard.style.setProperty('--mouse-y', '50%');
    });
  }
};
