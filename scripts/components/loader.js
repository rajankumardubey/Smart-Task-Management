export async function loadComponent(selector) {
  const element = document.querySelector(selector);
  if (!element || !element.dataset.source) return;
  
  try {
    const response = await fetch(window.location.origin + '/api/preview-689cce58a678fac25ce40dc7/' + element.dataset.source);
    const html = await response.text();
    element.innerHTML = html;
  } catch (error) {
    console.warn(`Failed to load component: ${element.dataset.source}`, error);
  }
}