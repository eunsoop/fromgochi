import { getData } from "../store.js";
import { Asset } from "../assets.js";
import { Animator, Animation } from "../animator/animator.js";

const animator = new Animator();

animator.addAnimation(new Animation(Asset.getOrLoad('/assets/'+getData('froming').type+'.png'), {
    frameDuration: 10,
    width: 55,
    height: 56,
    frames: [
        { x: 0, y: 0 },
        { x: 55, y: 0 },
        { x: 55*2, y: 0 },
    ],
}, { x: 0, y: 0, z: 0 }));

/**
 * Render froming
 * @param {CanvasRenderingContext2D} ctx 
 * @param {Number} tick 
 */
export const fromingRenderer = (ctx, tick) => {
    animator.tick(tick);
    animator.draw(ctx);
    // TODO: Implement the rendering logic for "froming"
    // ctx.drawImage(image, 0, 0, 57, 56, parseInt(ctx.canvas.width / 2 - 57/2), parseInt(ctx.canvas.height / 2 - 56/2)+(tick>20), 57, 56);
    console.log("Rendering froming at tick:", tick);
}