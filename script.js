const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const yesStages = document.getElementById("yesStages");
const stageText = document.getElementById("stageText");
const finalMessage = document.getElementById("finalMessage");
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");
// Resize canvas
function resizeCanvas() {
   confettiCanvas.width = window.innerWidth;
   confettiCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
// No button moves away
noBtn.addEventListener("mouseover", () => {
   const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
   const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
   noBtn.style.position = "absolute";
   noBtn.style.left = x + "px";
   noBtn.style.top = y + "px";
});
// No button clicked
noBtn.addEventListener("click", () => {
   message.classList.remove("hidden");
   message.textContent = "Bawalllll";
});
// Yes button clicked -> 3 stages
yesBtn.addEventListener("click", () => {
   yesStages.classList.remove("hidden");
   message.classList.add("hidden");
   yesBtn.disabled = true; // prevent multiple clicks
   noBtn.disabled = true;
   // LOVE MESSAGES for stage 1 & 2
   const stages = [
       " Hoy love na loveee ko ikaww",
       " Thank uuu sa lahat ng eforts mo huhuu",
       " Click yes againnnn"
   ];
   let currentStage = 0;
   function nextStage() {
       if (currentStage < stages.length) {
           stageText.textContent = stages[currentStage];
           console.log(`Stage ${currentStage + 1} shown`);
           currentStage++;
           setTimeout(nextStage, 2000); // 2 sec per stage
       } else {
           // Show final picture and text
           stageText.classList.add("hidden");
           finalMessage.classList.remove("hidden");
           console.log("She said YES! 💖");
           launchConfetti();
       }
   }
   nextStage();
});
// CONFETTI
function launchConfetti() {
   const confettis = [];
   for (let i = 0; i < 150; i++) {
       confettis.push({
           x: Math.random() * window.innerWidth,
           y: Math.random() * window.innerHeight,
           r: Math.random() * 6 + 4,
           d: Math.random() * 150,
           color: `hsl(${Math.random()*360}, 100%, 50%)`,
           tilt: Math.random() * 10 - 10,
       });
   }
   function draw() {
       ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
       confettis.forEach(c => {
           ctx.beginPath();
           ctx.lineWidth = c.r / 2;
           ctx.strokeStyle = c.color;
           ctx.moveTo(c.x + c.tilt + c.r / 4, c.y);
           ctx.lineTo(c.x + c.tilt, c.y + c.r);
           ctx.stroke();
       });
       update();
       requestAnimationFrame(draw);
   }
   function update() {
       confettis.forEach(c => {
           c.y += 2;
           c.x += Math.sin(c.d) * 2;
           c.tilt = Math.sin(c.d) * 15;
           if (c.y > window.innerHeight) {
               c.y = -10;
               c.x = Math.random() * window.innerWidth;
           }
       });
   }
   draw();
}