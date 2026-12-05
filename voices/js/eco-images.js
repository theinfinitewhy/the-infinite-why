// Retain a visible source link if an external image is unavailable.
for (const img of document.querySelectorAll('.eco-figure img, .eco-feature img')) {
  const recover = () => {
    if (img.dataset.fallback) { const fallback = img.dataset.fallback; delete img.dataset.fallback; img.src = fallback; return; }
    img.hidden = true; img.closest('figure')?.classList.add('image-unavailable');
  };
  img.addEventListener('error', recover);
  if (img.complete && !img.naturalWidth) recover();
}
