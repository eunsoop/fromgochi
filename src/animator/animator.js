export class Animator {
    constructor() {
        this.animations = [];
    }

    addAnimation(animation) {
        this.animations.push(animation);
        this.animations.sort((a, b) => a.data.getZ() - b.data.getZ());
    }

    removeAnimation(animation) {
        const index = this.animations.indexOf(animation);
        if (index !== -1) {
            this.animations.splice(index, 1);
        }
    }

    clearAnimations() {
        this.animations.length = 0;
    }

    tick(tick) {
        this.animations.forEach(animation => {
            animation.tick(tick);
        });
    }

    draw(ctx) {
        this.animations.forEach(animation => {
            animation.draw(ctx, animation.getX(), animation.getY());
        });
    }
}

export class Animation {
    constructor(asset, data, coordinates) {
        this.asset = asset;
        this.data = data;
        this.coordinates = coordinates;
        this.state = 0;
    }

    getZ() {
        return this.coordinates.z;
    }

    getX() {
        return this.coordinates.x;
    }

    getY() {
        return this.coordinates.y;
    }

    tick(tick) {
        const currentState = Math.floor(tick / this.data.frameDuration) % this.data.frames.length;
        if (currentState !== this.state) {
            this.state = currentState;
            if (this.data.onFrameChange) this.data.onFrameChange(this.state);
        }
    }

    draw(ctx, x, y) {
        const frame = this.data.frames[this.state];
        console.log("Drawing frame:", frame, "at position:", x, y);
        ctx.drawImage(
            this.asset.getImage(),
            frame.x, frame.y, this.data.width, this.data.height,
            x, y, this.data.width, this.data.height
        );
    }
}