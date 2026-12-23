import { createRoot } from 'react-dom/client';
import { App } from './App';
import { readKinds } from './tools';
import './workspace.css';

const root = document.getElementById('root')!;
const kinds = readKinds(root);
document.title = 'Your workspace, CyberSec Toolkit';
createRoot(root).render(<App kinds={kinds} />);
