const go=document.getElementById("go"),stage=document.getElementById("stage"),tree=document.getElementById("tree"),hearts=document.getElementById("hearts"),sparkles=document.getElementById("sparkles");
go.addEventListener("click",()=>{stage.classList.add("started");tree.classList.add("grown");makeCanopy();setTimeout(makeBurst,2600);});
function makeCanopy(){// Heart-shaped filled canopy, centered over branches
 const colors=["#e96b9d","#f39aab","#f5bd52","#e98579","#d9588b"];
 for(let i=0;i<390;i++){
  let x,y;do{ x=Math.random()*2-1;y=Math.random()*2-1;}while(Math.pow(x*x+y*y-1,3)-x*x*y*y*y>0);
  const el=document.createElementNS("http://www.w3.org/2000/svg","text");
  el.textContent=Math.random()>.3?"♥":"❤";el.setAttribute("x",400+x*250);el.setAttribute("y",270-y*210);
  el.setAttribute("font-size",13+Math.random()*20);el.setAttribute("fill",colors[Math.floor(Math.random()*colors.length)]);
  el.setAttribute("class","heart");el.style.animationDelay=(.7+Math.random()*3)+"s,"+(Math.random()*3)+"s";el.style.filter="drop-shadow(0 2px 3px #c16a8040)";hearts.appendChild(el);
 }
}
function makeBurst(){for(let i=0;i<45;i++){const s=document.createElement("span");s.textContent="✦";s.style.cssText=`position:absolute;left:${48+Math.random()*8}%;top:${35+Math.random()*12}%;color:${Math.random()>.5?"#f5bd52":"#ec6b9e"};font-size:${12+Math.random()*20}px;--dx:${(Math.random()-.5)*350}px;--dy:${(Math.random()-.5)*250}px;`;s.className="burst";sparkles.appendChild(s);}}
