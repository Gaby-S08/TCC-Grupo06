// Keeps the installed app (standalone window) and the browser tab signed in to
// different accounts: auth storage keys and auth broadcast channels get a
// separate prefix inside the installed app.
const AUTH_PREFIX = "sb-";
const APP_PREFIX = "help-app:";

export function isolatedAuthName(name: string, standalone: boolean): string {
  return standalone && name.startsWith(AUTH_PREFIX) ? APP_PREFIX + name : name;
}

function isStandaloneApp(): boolean {
  try {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.matchMedia("(display-mode: window-controls-overlay)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    );
  } catch {
    return false;
  }
}

function install() {
  if (typeof window === "undefined") return;
  const w = window as Window & { __helpSessionIsolation?: boolean };
  if (w.__helpSessionIsolation || !isStandaloneApp()) return;
  w.__helpSessionIsolation = true;

  const proto = Storage.prototype;
  const { getItem, setItem, removeItem } = proto;
  proto.getItem = function (key: string) {
    return getItem.call(this, isolatedAuthName(String(key), true));
  };
  proto.setItem = function (key: string, value: string) {
    setItem.call(this, isolatedAuthName(String(key), true), value);
  };
  proto.removeItem = function (key: string) {
    removeItem.call(this, isolatedAuthName(String(key), true));
  };

  if (typeof window.BroadcastChannel === "function") {
    const Original = window.BroadcastChannel;
    class IsolatedChannel extends Original {
      constructor(name: string) {
        super(isolatedAuthName(String(name), true));
      }
    }
    window.BroadcastChannel = IsolatedChannel;
  }
}

install();
