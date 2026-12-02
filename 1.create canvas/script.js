let canvas=document.querySelector("canvas");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let c=canvas.getContext("2d"); //mean passing c variable the ability to draw 2d object also manupilate
c.fillRect(100,100,100,100); //pass 4 variable (x,y,height,width) and they create rectangle box

//lines
c.beginPath()
c.moveTo(200,200)//move the 0,0 co ordinate or the center of x,y
c.lineTo(200,30)// draws a line
c.strokeStyle="red"//colorss it
c.stroke()//show the line

// area/circle
c.beginPath()
c.arc(100,200,30,0,Math.PI*2,false);//(x,y,start angle ,end angle,clock wise or anti? boolean)
c.stroke()

//drawing X and Y axis plotter
let centerX = canvas.width / 2;
let centerY = canvas.height / 2;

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

//using  x y cordinate like math

let scale=20 //scale is used for making graph more look like math graph

function convertX(x) {
    return centerX + x*scale;
}

function convertY(y) {
    return centerY - y*scale;
}
//drawing grid lines

//vertical grid lines
for (let x = 0; x <= canvas.width; x += scale) {

    c.beginPath();

    c.moveTo(x, 0);
    c.lineTo(x, canvas.height);

    c.strokeStyle = "#b6c8cc";
    c.lineWidth = 1;

    c.stroke();
}
//horizontal grid lines

for (let y = 0; y <= canvas.height; y += scale) {

    c.beginPath();

    c.moveTo(0, y);
    c.lineTo(canvas.width, y);

    c.strokeStyle = "#b6c8cc";
    c.lineWidth = 1;

    c.stroke();
}

//practice(draw a circle at center)

c.beginPath()
c.arc(convertX(5),convertY(3),5*scale,0,Math.PI*2);

c.strokeStyle="black";
c.stroke()