export function createInput(canvas) {
  const keys = {};
  const axes = { x: 0, y: 0 };
  let action = false;
  let vehiclePressed = false;

  const gameKeys = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyE', 'KeyV', 'Tab'];

  window.addEventListener('keydown', (e) => {
    if (gameKeys.includes(e.code) || e.key === ' ' || e.code === 'Space' || e.code === 'KeyE' || e.code === 'KeyV' || e.code === 'Tab') {
      e.preventDefault();
    }
    keys[e.code] = true;
    keys[e.key] = true;
    if (e.code === 'Space' || e.key === ' ' || e.code === 'KeyE' || e.key === 'e' || e.key === 'E') {
      action = true;
    }
    if (e.code === 'KeyV' || e.key === 'v' || e.key === 'V' || e.code === 'Tab') {
      vehiclePressed = true;
    }
    updateAxes();
  });

  window.addEventListener('keyup', (e) => {
    if (gameKeys.includes(e.code) || e.key === ' ' || e.code === 'Space' || e.code === 'KeyE' || e.code === 'KeyV' || e.code === 'Tab') {
      e.preventDefault();
    }
    keys[e.code] = false;
    keys[e.key] = false;
    updateAxes();
  });

  function updateAxes() {
    let x = 0;
    let y = 0;
    if (keys['KeyA'] || keys['ArrowLeft'] || keys['a'] || keys['A']) x -= 1;
    if (keys['KeyD'] || keys['ArrowRight'] || keys['d'] || keys['D']) x += 1;
    if (keys['KeyW'] || keys['ArrowUp'] || keys['w'] || keys['W']) y -= 1;
    if (keys['KeyS'] || keys['ArrowDown'] || keys['s'] || keys['S']) y += 1;

    if (x !== 0 && y !== 0) {
      const len = Math.hypot(x, y);
      x /= len;
      y /= len;
    }
    axes.x = x;
    axes.y = y;
  }

  let touchId = null;
  let startX = 0;
  let startY = 0;

  if (canvas) {
    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (touchId === null && e.changedTouches.length > 0) {
        const t = e.changedTouches[0];
        touchId = t.identifier;
        startX = t.clientX;
        startY = t.clientY;
        action = true;
      }
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === touchId) {
          const dx = t.clientX - startX;
          const dy = t.clientY - startY;
          const dist = Math.hypot(dx, dy);
          const maxDist = 60;
          if (dist > 0) {
            axes.x = Math.max(-1, Math.min(1, dx / maxDist));
            axes.y = Math.max(-1, Math.min(1, dy / maxDist));
          }
        }
      }
    }, { passive: false });

    const endTouch = (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchId) {
          touchId = null;
          axes.x = 0;
          axes.y = 0;
        }
      }
    };

    canvas.addEventListener('touchend', endTouch);
    canvas.addEventListener('touchcancel', endTouch);
  }

  return {
    get axes() { return axes; },
    get action() { return action; },
    get vehiclePressed() { return vehiclePressed; },
    consume() {
      action = false;
      vehiclePressed = false;
    }
  };
}
