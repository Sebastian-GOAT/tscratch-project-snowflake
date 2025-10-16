import { canvas, Engine, Pen, Text } from 'tscratch';

const engine = Engine.init();
engine.setMaxFramesPerSecond(0.001);

// Setup

const pen = new Pen({ size: 4, color: '#40bcff' });

const SCALE = 1.2;
const DETAILS = 4;
const WINGS = 8;

// Watermark
new Text({
    content: 'Made with TScratch',
    x: -canvas.width / 2 + 5,
    y: -canvas.height / 2 + 5,
    align: 'left',
    baseline: 'top'
});

// Logic

snowFlake();

// Helper functions

function snowFlake() {

    // Outer
    for (let i = 0; i < WINGS; i++) {
        wing(170 * SCALE, 1, 0, 0, pen.dir);
        pen.turn(-360 / WINGS);
    }
    // Inner
    for (let i = 0; i < WINGS; i++) {
        wing(80 * SCALE, 1, 0, 0, pen.dir);
        pen.turn(-360 / WINGS);
    }

}

function wing(length: number, depth: number, initX: number, initY: number, initDir: number) {

    if (depth > DETAILS) {
        pen.goTo(initX, initY);
        pen.point(initDir);
        return;
    }

    pen.down();
    
    pen.move(length);
    pen.move(-length / 2);

    pen.up();

    pen.turn(-90);
    wing(length / 2, depth + 1, pen.x, pen.y, pen.dir);
    pen.turn(180);
    wing(length / 2, depth + 1, pen.x, pen.y, pen.dir);

    pen.goTo(initX, initY);
    pen.point(initDir);
}