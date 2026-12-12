/** Expand instruction images without changing the original content or its layout. */
export function bindImageViewer(root) {
  const document = root.ownerDocument;
  const viewer = document.createElement('dialog');
  viewer.className = 'instruction-image-viewer';
  viewer.setAttribute('aria-label', 'Expanded image');
  viewer.setAttribute('tabindex', '-1');
  document.body.append(viewer);
  let opener;
  let previousOverflow;
  let motion, closing = false;
  const reducedMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const collapsedTransform = () => {
    const source = opener.getBoundingClientRect(), target = viewer.getBoundingClientRect();
    return `translate(${source.left-target.left}px,${source.top-target.top}px) scale(${source.width/target.width},${source.height/target.height})`;
  };
  const close = () => {
    if (!viewer.open || closing) return;
    if (reducedMotion() || !opener?.isConnected) { viewer.close(); return; }
    closing = true;
    motion?.cancel();
    motion = viewer.animate([{transform:'none',opacity:1},{transform:collapsedTransform(),opacity:0}], {duration:220,easing:'cubic-bezier(.4,0,.8,.2)'});
    motion.finished.then(() => viewer.close()).catch(() => {});
  };

  const enhance = () => {
    root.querySelectorAll('img, svg[role="img"]').forEach(image => {
      if (image.hasAttribute('data-expand-image')) return;
      const description = image.getAttribute('alt') || image.getAttribute('aria-label') || 'instruction image';
      image.setAttribute('data-expand-image', '');
      image.setAttribute('tabindex', '0');
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `Expand image: ${description}`);
      image.setAttribute('aria-haspopup', 'dialog');
    });
  };

  const open = image => {
    if (viewer.open) return;
    opener = image;
    const expanded = image.cloneNode(true);
    expanded.removeAttribute('data-expand-image');
    expanded.removeAttribute('tabindex');
    expanded.removeAttribute('aria-haspopup');
    expanded.removeAttribute('id');
    expanded.setAttribute('role', 'img');
    expanded.setAttribute('aria-label', image.getAttribute('aria-label').replace(/^Expand image: /, ''));
    viewer.replaceChildren(expanded);
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    viewer.showModal();
    viewer.focus();
    closing = false;
    if (!reducedMotion()) motion = viewer.animate([{transform:collapsedTransform(),opacity:.8},{transform:'none',opacity:1}], {duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});
  };
  const click = event => {
    const image = event.target.closest('[data-expand-image]');
    if (image && root.contains(image)) open(image);
  };
  const keydown = event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-expand-image]')) {
      event.preventDefault();
      open(event.target);
    }
  };
  viewer.addEventListener('click', event => {
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
  });
  viewer.addEventListener('cancel', event => { event.preventDefault(); close(); });
  viewer.addEventListener('close', () => {
    motion?.cancel();
    closing = false;
    document.documentElement.style.overflow = previousOverflow;
    viewer.replaceChildren();
    if (opener?.isConnected) opener.focus({preventScroll: true});
  });
  root.addEventListener('click', click);
  root.addEventListener('keydown', keydown);
  const observer = new MutationObserver(enhance);
  observer.observe(root, {childList: true, subtree: true});
  enhance();
  return () => {
    observer.disconnect();
    root.removeEventListener('click', click);
    root.removeEventListener('keydown', keydown);
    if (viewer.open) viewer.close();
    viewer.remove();
  };
}
