const canvas = document.getElementById('screen');
const context = canvas.getContext('2d');

let initialized = false;

const renderers = [];

let tick = 0;
let fps = 60;
let frames = 0;
let lastTime = performance.now();

const renderLoop = () => {
    const now = performance.now();
    frames++;
    context.clearRect(0, 0, canvas.width, canvas.height);

    const currentTick = parseInt(tick);
    renderers.forEach(renderer => {
        renderer(context, currentTick);
    });

    if (now >= lastTime + 1000) {
        fps = Math.round((frames * 1000) / (now - lastTime));
        frames = 0;
        lastTime = now;
        console.log("FPS: " + fps);
    }
    
    tick += 40 / fps;
    if (tick >= 40) tick = 0;

    requestAnimationFrame(renderLoop);
}

export const init = () => {
    if (initialized) return;
    requestAnimationFrame(renderLoop);
    initialized = true;
}

export const registerRenderer = (renderer) => {
    renderers.push(renderer);
}

export const unregisterRenderer = (renderer) => {
    const index = renderers.indexOf(renderer);
    if (index !== -1) {
        renderers.splice(index, 1);
    }
}

export const clearRenderers = () => {
    renderers.length = 0;
}

export default {
    registerRenderer,
    unregisterRenderer,
    clearRenderers
};