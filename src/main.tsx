import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';

// Styles
import "bootstrap-icons/font/bootstrap-icons.css"
import "./styles/main.css";

import App from './app/App.tsx'
import { SnippetProvider } from './contexts/snippet.context.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <SnippetProvider>
        <App />
      </SnippetProvider>
    </BrowserRouter>
  </StrictMode>,
)
