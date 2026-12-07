import { useEffect, useState } from 'react';

function normalize(p: string) {
  const clean = p.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function usePath() {
  const [path, setPath] = useState(() => normalize(window.location.pathname));
  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  return path;
}

export function navigateTo(to: string) {
  const [pathPart, hashPart] = to.split('#');
  const target = normalize(pathPart || window.location.pathname);
  if (target !== normalize(window.location.pathname)) {
    window.history.pushState({}, '', target);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  requestAnimationFrame(() => {
    if (hashPart) {
      const el = document.getElementById(hashPart);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  });
}
