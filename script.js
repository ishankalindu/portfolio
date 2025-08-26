// Fade-in animation trigger
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = 1;
    el.style.transform = 'none';
  });

  // Floating accent circle animation
  const accent = document.createElement('div');
  accent.style.position = 'fixed';
  accent.style.top = '10%';
  accent.style.right = '10%';
  accent.style.width = '60px';
  accent.style.height = '60px';
  accent.style.borderRadius = '50%';
  accent.style.background = 'radial-gradient(circle at 30% 30%, #00ffe7 80%, transparent 100%)';
  accent.style.boxShadow = '0 0 40px 10px #00ffe7aa';
  accent.style.zIndex = '100';
  accent.style.pointerEvents = 'none';
  accent.style.animation = 'float 4s ease-in-out infinite';
  document.body.appendChild(accent);
});

// Floating animation keyframes (inject into stylesheet)
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `@keyframes float { 0% { transform: translateY(0); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0); } }`;
document.head.appendChild(styleSheet); 