import * as THREE from "three";

let installed = false;

/**
 * Transparently adds concurrency throttling (max 6 in-flight requests) and silent per-file
 * automatic retries (up to 3 retries with backoff) to Three.js FileLoader / ImageLoader /
 * ImageBitmapLoader so weak or direct connections to GitHub Pages recover automatically
 * without forcing the user to click Reload!
 */
export function installAssetAutoRetry({ maxConcurrent = 6, maxRetries = 3 } = {}) {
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
                  const delay = 800 * attempt + Math.round(Math.random() * 300);
                  setTimeout(runAttempt, delay);
                } else if (typeof onError === "function") {
                  onError(err);
                }
              }
            );
          } catch (syncErr) {
            if (!settled) {
              settled = true;
              release();
              if (typeof onError === "function") onError(syncErr);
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
