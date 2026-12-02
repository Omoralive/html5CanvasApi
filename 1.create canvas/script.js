let canvas = document.querySelector("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let c = canvas.getContext("2d"); //mean passing c variable the ability to draw 2d object also manupilate

//drawing X and Y axis plotter
let centerX = canvas.width / 2;
let centerY = canvas.height / 2;

//using x y cordinate like math
let scale = 40; //scale is used for making graph more look like math graph

function convertX(x) {
    return centerX + x * scale;
}

function convertY(y) {
    return centerY - y * scale;
}

//drawing grid lines
c.strokeStyle = "#b6c8cc";
c.lineWidth = 1;

//vertical grid lines (right side)
for (let x = centerX; x <= canvas.width; x += scale) {

    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, canvas.height);
    c.stroke();
}

//vertical grid lines (left side)
for (let x = centerX - scale; x >= 0; x -= scale) {

    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, canvas.height);
    c.stroke();
}

//horizontal grid lines (bottom side)
for (let y = centerY; y <= canvas.height; y += scale) {

    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(canvas.width, y);
    c.stroke();
}

//horizontal grid lines (top side)
for (let y = centerY - scale; y >= 0; y -= scale) {

    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(canvas.width, y);
    c.stroke();
}

//drawing X and Y axis

// X-axis
c.beginPath();
c.moveTo(0, centerY);
c.lineTo(canvas.width, centerY);

// Y-axis
c.moveTo(centerX, 0);
c.lineTo(centerX, canvas.height);

c.strokeStyle = "black";
c.lineWidth = 2;
c.stroke();

//giving co ordinates number
c.fillStyle = "black";
c.font = "14px Arial";
c.textAlign = "center";

// X-axis labels
let maxX = Math.floor(centerX / scale);

for (let x = -maxX; x <= maxX; x++) {

    let canvasX = convertX(x);

    c.fillText(x, canvasX, centerY + 20); //display co ordinates number

}

// Y-axis labels
let maxY = Math.floor(centerY / scale);

for (let y = -maxY; y <= maxY; y++) {

    let canvasY = convertY(y);

    c.fillText(y, centerX + 15, canvasY);

}
//{practice}
// //practice(draw a circle at center)
// c.beginPath();
// c.arc(convertX(5), convertY(3), 5 * scale, 0, Math.PI * 2);

// c.strokeStyle = "black";
// c.lineWidth = 2;
// c.stroke();

// //lines
// c.beginPath();
// c.moveTo(200, 200); //move the 0,0 co ordinate or the center of x,y
// c.lineTo(200, 30); // draws a line
// c.strokeStyle = "red"; //colorss it
// c.stroke(); //show the line

// plot point

function plotPoint(x,y){
    c.beginPath();
    c.arc(convertX(x),convertY(y),4, 0, Math.PI * 2);
    c.fillStyle="red"
    c.fill();
    c.stroke();
}

//{practice}
// plotPoint(2, 3);
// plotPoint(-4, 2);
// plotPoint(3, -5);

// // area/circle
// c.beginPath();
// c.arc(100, 200, 30, 0, Math.PI * 2, false); //(x,y,start angle ,end angle, clock wise or anti? boolean)
// c.stroke();

// c.fillRect(100, 100, 100, 100); //pass 4 variable (x,y,width,height) and they create rectangle box

//connection two dot(2,3)(5,6)

plotPoint(2,3);
plotPoint(5,6);

c.beginPath();

c.moveTo(convertX(2),convertY(3));
c.lineTo(convertX(5),convertY(6));

c.strokeStyle="blue";
c.lineWidth=2;

c.stroke();

//{practice}
// plotPoint(-3,-2);
// plotPoint(-1,3);
// plotPoint(2,1);
// plotPoint(5,4);

// c.moveTo(convertX(-3),convertY(-2));
// c.lineTo(convertX(-1),convertY(3));
// c.lineTo(convertX(2),convertY(1));
// c.lineTo(convertX(5),convertY(4));

// c.strokeStyle="blue";
// c.lineWidth=2;

// c.stroke();

//drawing a graph using math equation y=x^2

c.beginPath();

for (let i = 0; i <= 60; i++) {
    let x = -3 + i * 0.1;
    let y = x * x;

    if (i === 0) {
        c.moveTo(convertX(x), convertY(y));
    } else {
        c.lineTo(convertX(x), convertY(y));
    }
}

c.strokeStyle="blue";
c.lineWidth=2;
c.stroke();