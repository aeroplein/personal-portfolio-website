import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Articles used to live at /#/journal/<slug>; keep those shared links working.
const oldArticleLink = /^#\/journal\/([^/]+)$/.exec(window.location.hash);

if (oldArticleLink) {
  window.location.replace(`/journal/${oldArticleLink[1]}`);
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
