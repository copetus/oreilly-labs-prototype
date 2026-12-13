export const defaultTaskFeedback = Object.freeze({
  direction: 'down', wipeMs: 300, holdMs: 20, fadeMs: 1080, easing: 'linear',
  startColor: '#ef5b5b', startOpacity: 33,
  middleColor: '#f58b8b', middleOpacity: 0, middleStop: 76,
  endColor: '#ffb5b5', endOpacity: 26
});

export function feedbackGradient(settings) {
  const color = (hex, opacity) => `${hex}${Math.round(opacity / 100 * 255).toString(16).padStart(2, '0')}`;
  return `linear-gradient(to ${settings.direction === 'down' ? 'bottom' : 'top'}, ${color(settings.startColor, settings.startOpacity)} 0%, ${color(settings.middleColor, settings.middleOpacity)} ${settings.middleStop}%, ${color(settings.endColor, settings.endOpacity)} 100%)`;
}

export function playTaskFeedback(element, settings = defaultTaskFeedback) {
  element.style.background = feedbackGradient(settings);
  const duration = settings.wipeMs + settings.holdMs + settings.fadeMs;
  return element.animate([
    {clipPath: settings.direction === 'down' ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)', opacity: 1},
    {clipPath: 'inset(0 0 0 0)', opacity: 1, offset: settings.wipeMs / duration},
    {clipPath: 'inset(0 0 0 0)', opacity: 1, offset: (settings.wipeMs + settings.holdMs) / duration},
    {clipPath: 'inset(0 0 0 0)', opacity: 0}
  ], {duration, easing: settings.easing});
}
