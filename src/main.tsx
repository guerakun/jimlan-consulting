import { createRoot,hydrateRoot } from 'react-dom/client';
import { App } from './app/App';
import './styles/globals.css';
const root=document.getElementById('root')!;
const app=<App path={window.location.pathname}/>;
if(root.hasChildNodes()) hydrateRoot(root,app); else createRoot(root).render(app);
