export const depthInteraction = {
  onPointerMove(event) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = event.currentTarget;
    const { left, top, width, height } = target.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    target.style.setProperty('--tilt-x', `${-y * 9}deg`);
    target.style.setProperty('--tilt-y', `${x * 12}deg`);
  },
  onPointerLeave({ currentTarget }) {
    currentTarget.style.removeProperty('--tilt-x');
    currentTarget.style.removeProperty('--tilt-y');
  },
};
