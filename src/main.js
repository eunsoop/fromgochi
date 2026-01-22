import { init, registerRenderer } from './render/renderer.js';
import { setData } from './store.js';
import { fromingRenderer } from './render/fromingRenderer.js';

setData('froming', { type: 'songtory' });


registerRenderer(fromingRenderer);
init();