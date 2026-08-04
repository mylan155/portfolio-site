// Gently draw nearby bubbles toward the cursor without capturing pointer input.
const bubbles = [...document.querySelectorAll(".bubble")];
const motionIsReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const hasCoarsePointer = window.matchMedia("(pointer: coarse)");

if (bubbles.length && !motionIsReduced.matches && !hasCoarsePointer.matches) {
  let frameId;
  let pointerX;
  let pointerY;

  const updateBubbles = () => {
    bubbles.forEach((bubble) => {
      const depth = Number(bubble.dataset.depth) || 0.5;
      const previousX = Number(bubble.dataset.shiftX) || 0;
      const previousY = Number(bubble.dataset.shiftY) || 0;
      const bounds = bubble.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2 - previousX;
      const centerY = bounds.top + bounds.height / 2 - previousY;
      const distanceX = pointerX - centerX;
      const distanceY = pointerY - centerY;
      const distance = Math.hypot(distanceX, distanceY);
      const interactionRadius = 240;
      const proximity = Math.max(0, 1 - distance / interactionRadius);
      const followStrength = 0.55 * depth * proximity * proximity;
      const shiftX = distanceX * followStrength;
      const shiftY = distanceY * followStrength;

      bubble.dataset.shiftX = shiftX;
      bubble.dataset.shiftY = shiftY;
      bubble.style.setProperty("--shift-x", `${shiftX}px`);
      bubble.style.setProperty("--shift-y", `${shiftY}px`);
    });

    frameId = undefined;
  };

  const queueUpdate = () => {
    if (!frameId) {
      frameId = window.requestAnimationFrame(updateBubbles);
    }
  };

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    queueUpdate();
  });

  document.documentElement.addEventListener("pointerleave", () => {
    if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = undefined;
    }

    bubbles.forEach((bubble) => {
      bubble.dataset.shiftX = 0;
      bubble.dataset.shiftY = 0;
      bubble.style.setProperty("--shift-x", "0px");
      bubble.style.setProperty("--shift-y", "0px");
    });
  });
}
