import { icon } from './instructions.js?v=0.3.29';

export const sessionDuration = 600;

export const sessionStates = ['connecting', 'connected', 'disconnected', 'expired'];

export function createSession({state = 'connecting', remaining = sessionDuration} = {}) {
  const seconds = Number.isFinite(remaining) ? Math.min(sessionDuration, Math.max(0, Math.floor(remaining))) : sessionDuration;
  const validState = sessionStates.includes(state) ? state : 'connecting';
  return {
    state: validState === 'connected' && seconds === 0 ? 'expired' : validState,
    remaining: validState === 'expired' ? 0 : seconds
  };
}

/** Every page load starts a new timer; explicit simulation fixtures can shorten it. */
export function startSession({state = 'connecting', requestedSeconds} = {}) {
  const remaining = Number.isFinite(requestedSeconds) && requestedSeconds >= 0
    ? requestedSeconds
    : sessionDuration;
  return createSession({state, remaining});
}

export function transitionSession(session, event, elapsed = 1) {
  if (session.state === 'expired') return session;
  if (event === 'expire') return {...session, state: 'expired', remaining: 0};
  if (event === 'tick') {
    if (session.state !== 'connected') return session;
    const seconds = Number.isFinite(elapsed) ? Math.max(0, Math.floor(elapsed)) : 0;
    return createSession({state: 'connected', remaining: session.remaining - seconds});
  }
  const nextState = {connect: 'connecting', connected: 'connected', disconnect: 'disconnected'}[event];
  return nextState ? createSession({...session, state: nextState}) : session;
}

export function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

export function sessionStatus(session) {
  const labels = {connecting: 'Connecting...', connected: formatTime(session.remaining), disconnected: 'Disconnected', expired: 'Session Expired'};
  const symbol = ['disconnected', 'expired'].includes(session.state)
    ? icon('status-warning')
    : `<span class="session-symbol ${session.state === 'connecting' ? 'session-spinner' : session.state === 'expired' ? 'session-ring' : 'session-dot'}" aria-hidden="true"></span>`;
  return `<span class="session-status" data-state="${session.state}" role="${session.state === 'connected' ? 'timer' : 'status'}" aria-live="${session.state === 'connected' ? 'off' : 'polite'}"${session.state === 'connected' ? ' aria-label="Connected"' : ''}><span class="session-readout">${symbol}<span data-session-time>${labels[session.state]}</span></span><button type="button" class="session-restart" aria-label="Restart lab" title="Restart lab">${icon('restart')}</button></span>`;
}

/** Clear only this lab's saved work, and discard status simulation overrides. */
export function resetSavedLab(storage, href) {
  storage.removeItem('oreilly-labs-prototype-v2');
  storage.removeItem('oreilly-labs-prototype-v1');
  const url = new URL(href);
  url.searchParams.delete('status');
  url.searchParams.delete('seconds');
  return url.href;
}
