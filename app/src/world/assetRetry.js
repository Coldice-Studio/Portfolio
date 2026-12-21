import * as THREE from "three";

let installed = false;

/**
 * Transparently adds concurrency throttling (max 6 in-flight requests) and persistent
 * silent per-file automatic retries (until loaded!) to Three.js FileLoader / ImageLoader /
 * ImageBitmapLoader so weak or direct connections to GitHub Pages always recover
 * automatically without ever forcing the user to click Reload.
 */
export function installAssetAutoRetry({ maxConcurrent = 6, maxRetries = Infinity } = {}) {
  if (installed || typeof window === "undefined") return;
  installed = true;

  let active = 0;
  const queue = [];

  const pump = () => {
    while (active < maxConcurrent && queue.length > 0) {
      const job = queue.shift();
      active += 1;
      job(() => {
        active = Math.max(0, active - 1);
        pump();
      });
    }
  };

  const enqueue = (fn) => {
    queue.push(fn);
    pump();
  };

  const shouldWrap = (url) =>
    typeof url === "string" &&
    url.length > 0 &&
    !url.startsWith("data:") &&
    !url.startsWith("blob:");

  const withRetryParam = (url, attempt) => {
    if (attempt <= 0) return url;
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}_r=${attempt}`;
  };

  const scheduleRetry = (fn, attempt) => {
    const delay = Math.min(4500, 800 * attempt) + Math.round(Math.random() * 350);
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      const onOnline = () => {
        window.removeEventListener("online", onOnline);
        setTimeout(fn, 300);
      };
      window.addEventListener("online", onOnline);
      return;
    }
    setTimeout(fn, delay);
  };

  const patchLoader = (LoaderClass) => {
    if (!LoaderClass || !LoaderClass.prototype || !LoaderClass.prototype.load) return;
    const origLoad = LoaderClass.prototype.load;

    LoaderClass.prototype.load = function patchedLoad(url, onLoad, onProgress, onError) {
      if (!shouldWrap(url)) {
        return origLoad.call(this, url, onLoad, onProgress, onError);
      }

      const self = this;
      let attempt = 0;

      const runAttempt = () => {
        enqueue((release) => {
          let settled = false;
          const finish = (cb, arg) => {
            if (settled) return;
            settled = true;
            release();
            if (typeof cb === "function") cb(arg);
          };

          const targetUrl = withRetryParam(url, attempt);
          try {
            origLoad.call(
              self,
              targetUrl,
              (res) => finish(onLoad, res),
              onProgress,
              (err) => {
                if (settled) return;
                settled = true;
                release();
                if (attempt < maxRetries) {
                  attempt += 1;
                  scheduleRetry(runAttempt, attempt);
                } else if (typeof onError === "function") {
                  onError(err);
                }
              }
            );
          } catch (syncErr) {
            if (!settled) {
              settled = true;
              release();
              if (attempt < maxRetries) {
                attempt += 1;
                scheduleRetry(runAttempt, attempt);
              } else if (typeof onError === "function") {
                onError(syncErr);
              }
            }
          }
        });
      };

      runAttempt();
      return undefined;
    };
  };

  patchLoader(THREE.FileLoader);
  patchLoader(THREE.ImageLoader);
  patchLoader(THREE.ImageBitmapLoader);
}
