import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { getPageMeta, renderHead } from './seo';

export { pagePaths, SITE_URL } from './seo';

export function render(path: string) {
  return {
    head: renderHead(getPageMeta(path)),
    html: renderToString(
      <StrictMode>
        <App path={path} />
      </StrictMode>,
    ),
  };
}
