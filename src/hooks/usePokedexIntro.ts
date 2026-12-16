import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "pokedex-intro-seen";
const CHANGE_EVENT = "pokedex-intro-seen-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function persistIntroSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    return;
  }
}

function getSnapshot() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return true;
  }
}

function getServerSnapshot() {
  return true;
}

export function usePokedexIntro() {
  const hasSeenIntro = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const markIntroAsSeen = useCallback(() => {
    persistIntroSeen();
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { hasSeenIntro, markIntroAsSeen };
}
