// src/scripts/gsap-utils.js

let gsapPromise = null;

export const waitForGSAP = () => {
  // Si ya tenemos la promesa, la reutilizamos (evita cargar 50 veces)
  if (gsapPromise) return gsapPromise;

  gsapPromise = new Promise((resolve, reject) => {
    // Caso 1: Ya está todo cargado (ideal)
    if (window.gsap?.registerPlugin && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      resolve(window.gsap);
      return;
    }

    // Caso 2: GSAP está cargado pero falta ScrollTrigger → lo cargamos dinámicamente
    if (window.gsap && !window.ScrollTrigger) {
      loadScrollTrigger().then(() => {
        window.gsap.registerPlugin(window.ScrollTrigger);
        resolve(window.gsap);
      }).catch(reject);
      return;
    }

    // Caso 3: Nada cargado aún → cargamos todo en orden
    const gsapScript = document.createElement("script");
    gsapScript.src = "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js";

    gsapScript.onload = () => {
      loadScrollTrigger().then(() => {
        window.gsap.registerPlugin(window.ScrollTrigger);
        resolve(window.gsap);
      }).catch(reject);
    };

    gsapScript.onerror = () => reject(new Error("Failed to load GSAP"));
    document.head.appendChild(gsapScript);
  });

  return gsapPromise;
};

// Helper privado para cargar solo ScrollTrigger
function loadScrollTrigger() {
  return new Promise((resolve, reject) => {
    if (window.ScrollTrigger) {
      resolve();
      return;
    }

    const stScript = document.createElement("script");
    stScript.src = "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js";
    stScript.onload = resolve;
    stScript.onerror = () => reject(new Error("Failed to load ScrollTrigger"));
    document.head.appendChild(stScript);
  });
}