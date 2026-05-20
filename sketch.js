let isOn = false; // משתנה ששומר אם הפנס דלוק או כבוי

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.style('position', 'fixed');
    canvas.style('top', '0');
    canvas.style('left', '0');
    canvas.style('pointer-events', 'none');
    canvas.style('z-index', '9999');
    clear(); 
}

function draw() {
    clear(); 

    // רק אם המצב הוא "דלוק", נצייר את הפנס
    if (isOn) {
        let ctx = canvas.getContext('2d');
        
        let innerRadius = 60;  
        let outerRadius = 250; 

        let gradient = ctx.createRadialGradient(mouseX, mouseY, innerRadius, mouseX, mouseY, outerRadius);
        
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0.01)'); 
        gradient.addColorStop(1, 'rgba(0, 0, 0, 1)');    

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
    }
}

// הפונקציה הזו רצה פעם אחת בכל לחיצת עכבר
function mousePressed() {
    isOn = !isOn; // הופך את המצב: אם היה false הופך ל-true, ולהפך
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}