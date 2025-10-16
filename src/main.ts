import { canvas, Engine, Pen, Text } from 'tscratch';

const engine = Engine.init();

// Setup

const pen = new Pen({ size: 4 });

const details = 4;
const wings = 8;

// Watermark
new Text({
    content: 'Made with TScratch',
    x: -canvas.width / 2 + 5,
    y: -canvas.height / 2 + 5,
    align: 'left',
    baseline: 'top'
});

// Loop

engine.loop = () => {

    pen.ereaseAll();
    snowFlake(wings);

};

function snowFlake(wings: number) {

    // Outer
    for (let i = 0; i < wings; i++) {
        wing(170, 1, 0, 0, pen.dir);
        pen.turn(-360 / wings);
    }
    // Inner
    for (let i = 0; i < wings; i++) {
        wing(80, 1, 0, 0, pen.dir);
        pen.turn(-360 / wings);
    }

}

function wing(length: number, depth: number, initX: number, initY: number, initDir: number) {

    if (depth > details) {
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