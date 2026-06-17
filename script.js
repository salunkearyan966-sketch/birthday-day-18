const awards = [

`🏆 BEST SMILE AWARD

Winner:
SHREE ❤️

Because one smile from you can make an ordinary day feel extraordinary.`,

`🌸 MOST BEAUTIFUL SOUL AWARD

Winner:
SHREE ❤️

For spreading kindness, warmth and positivity wherever you go.`,

`❤️ BEST HUMAN AWARD

Winner:
SHREE ❤️

For being genuine, caring and unforgettable.`,

`😆 CUTEST ANGRY PERSON AWARD

Winner:
SHREE ❤️

Even when you're angry, somehow you still manage to be adorable.`,

`👑 LIFETIME HAPPINESS AWARD

Winner:
SHREE ❤️

May happiness, success and beautiful moments always find their way to you.`,

`🎂 HALL OF FAME AWARD

Winner:
SHREE ❤️

Official Birthday Queen 2026 👑

For inspiring 18 days of effort, creativity and surprises. ❤️`
];

function showAward(index){

document.getElementById("awardBox").innerHTML =
awards[index];

for(let i=0;i<25;i++){
createConfetti();
}

}

function createConfetti(){

const item =
document.createElement("div");

item.classList.add("float");

item.innerHTML =
["🏆","❤️","✨","🌸","👑","🎂"][Math.floor(Math.random()*6)];

item.style.left =
Math.random()*100 + "vw";

item.style.animationDuration =
(Math.random()*3+4)+"s";

document.body.appendChild(item);

setTimeout(()=>{
item.remove();
},7000);

}