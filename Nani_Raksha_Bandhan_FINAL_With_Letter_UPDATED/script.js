window.addEventListener("load",()=>setTimeout(()=>document.querySelector(".loader").classList.add("hide"),900));

const cursor=document.querySelector(".cursor-glow");
window.addEventListener("mousemove",e=>{cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px"});

const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>obs.observe(e));

document.getElementById("openBtn").onclick=()=>document.getElementById("letter").scrollIntoView({behavior:"smooth"});

function photo(input){
 const card=input.parentElement,img=card.querySelector("img"),txt=card.querySelector("span");
 if(input.files[0]){img.src=URL.createObjectURL(input.files[0]);img.style.display="block";txt.style.display="none";card.style.paddingBottom="12px"}
}

function showPopup(icon,title,text){
 document.getElementById("popIcon").textContent=icon;document.getElementById("popTitle").textContent=title;document.getElementById("popText").textContent=text;
 document.getElementById("popup").classList.add("show");
}
function closePopup(){document.getElementById("popup").classList.remove("show")}
document.getElementById("popup").addEventListener("click",e=>{if(e.target.id==="popup")closePopup()});

function celebrate(){
 for(let i=0;i<180;i++){
  let c=document.createElement("i");c.className="confetti";c.style.left=Math.random()*100+"vw";c.style.background=`hsl(${Math.random()*360},85%,70%)`;c.style.animationDelay=Math.random()*1.5+"s";c.style.transform=`rotate(${Math.random()*360}deg)`;document.body.appendChild(c);setTimeout(()=>c.remove(),5000);
 }
 for(let i=0;i<35;i++){
  let h=document.createElement("i");h.className="heart-float";h.textContent=["❤️","💜","💗","🌸","✨"][Math.floor(Math.random()*5)];h.style.left=Math.random()*100+"vw";h.style.fontSize=15+Math.random()*35+"px";h.style.animationDelay=Math.random()*1.5+"s";document.body.appendChild(h);setTimeout(()=>h.remove(),5000)
 }
 const t=document.getElementById("toast");t.textContent="Nani, you are loved more than you know. ❤️";t.style.display="block";setTimeout(()=>t.style.display="none",4500)
}

let audio=new Audio();let playing=false;
document.getElementById("musicBtn").onclick=()=>{
 if(!audio.src){alert("Add your own licensed music file as music.mp3 in this folder, then it will play here.");return}
 playing?audio.pause():audio.play();playing=!playing;document.querySelector("#musicBtn span").textContent=playing?"Pause":"Music"
};
