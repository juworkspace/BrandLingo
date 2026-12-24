import { useSyncExternalStore } from 'react'

function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function readHash() {
  return window.location.hash
}

export function useHashRoute() {
  return useSyncExternalStore(subscribe, readHash).replace(/^#\/?/, '').split('/').filter(Boolean)
}
