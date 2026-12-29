(function(){
var PH=['بحبك يا ملك','انتي حياتي كلها','يا قلب بابا','انتي أحلى حاجة في حياتي','يا كتكوتي','يا راس القنفذ','انتي كل حاجة','هعوضك عن أي حاجة','عايز عيال منك','يا أم ليلى','وعد السنة','يا عصفورتي الصغيرة','بحبك في كل حاجة','بحب صوتك','بحب غيرتك','بحب اهتمامك','مميزة في كل حاجة','هتغير وأكون أحسن','هفتخر بيكي طول عمري','انتي الدنيا كلها'];
var NAME='ملك',DEC=240;
var cv=document.getElementById('c'),x=cv.getContext('2d'),cnt=document.getElementById('cnt'),hint=document.getElementById('hint'),fin=document.getElementById('fin');
var W,H,P=[],ripples=[],shoots=[],lit=0,done=false,mt=0,nextShoot=2;
function size(){var D=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cv.style.width=W+'px';cv.style.height=H+'px';x.setTransform(D,0,0,D,0,0)}
function build(){P=[];var top=110,w=[],i,k,tries,nx,ny,ok;
 for(i=0;i<PH.length;i++){for(tries=0;tries<80;tries++){nx=.08+Math.random()*.84;ny=(top+Math.random()*(H-top-90))/H;ok=true;for(k=0;k<w.length;k++){var dx=(nx-w[k][0])*W,dy=(ny-w[k][1])*H;if(dx*dx+dy*dy<3600){ok=false;break}}if(ok)break}
  w.push([nx,ny]);P.push({nx:nx,ny:ny,r:4.2+Math.random()*2,wish:true,lit:false,ph:Math.random()*6.28,p:PH[i],tx:0,ty:0,lt:0})}
 for(i=0;i<DEC;i++)P.push({nx:Math.random(),ny:Math.random(),r:.6+Math.random()*1.2,wish:false,ph:Math.random()*6.28,tx:0,ty:0});
 lit=0;done=false;cnt.textContent='0 / '+PH.length;fin.hidden=true;hint.style.display=''}
function targets(){var off=document.createElement('canvas');off.width=W;off.height=H;var o=off.getContext('2d');
 var fs=Math.min(H*.36,W*.6);o.font='700 '+fs+'px Amiri,"Noto Naskh Arabic",serif';o.direction='rtl';var w=o.measureText(NAME).width;if(w>W*.78){fs*=W*.78/w;o.font='700 '+fs+'px Amiri,"Noto Naskh Arabic",serif'}
 o.fillStyle='#fff';o.textAlign='center';o.textBaseline='middle';o.fillText(NAME,W/2,H*.42);
 var d=o.getImageData(0,0,W,H).data,s=Math.max(3,Math.round(fs/20)),pts;
 for(;;){pts=[];for(var yy=0;yy<H;yy+=s)for(var xx=0;xx<W;xx+=s){if(d[(yy*W+xx)*4+3]>128)pts.push([xx,yy])}if(pts.length>=P.length||s<=2)break;s--}
 for(var i=pts.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=pts[i];pts[i]=pts[j];pts[j]=t}
 if(!pts.length)pts=[[W/2,H*.42]];
 P.forEach(function(p,k){var q=pts[k%pts.length];p.tx=q[0]+(k>=pts.length?(Math.random()-.5)*s:0);p.ty=q[1]+(k>=pts.length?(Math.random()-.5)*s:0)})}
function startMorph(){var go=function(){targets();done=true;mt=performance.now()/1000;hint.style.display='none';setTimeout(function(){fin.hidden=false},3200)};
 if(document.fonts&&document.fonts.load){document.fonts.load('700 100px Amiri',NAME).then(go,go)}else go()}
function say(p,px,py){var e=document.createElement('div');e.className='ph';e.textContent=p.p;e.style.left=Math.max(90,Math.min(W-90,px))+'px';e.style.top=Math.max(130,py-40)+'px';document.body.appendChild(e);setTimeout(function(){e.remove()},3300)}
function pos(p,t,e){var bx=p.nx*W+Math.sin(t*.3+p.ph)*3,by=p.ny*H+Math.cos(t*.27+p.ph)*3;return[bx+(p.tx-bx)*e,by+(p.ty-by)*e]}
function ease(u){u=Math.max(0,Math.min(1,u));return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2}
cv.addEventListener('pointerdown',function(ev){if(done)return;var t=performance.now()/1000,best=null,bd=1e9;
 P.forEach(function(p){if(!p.wish)return;var q=pos(p,t,0),dx=ev.clientX-q[0],dy=ev.clientY-q[1],dd=dx*dx+dy*dy;if(dd<bd){bd=dd;best=p}});
 if(!best||bd>40*40)return;var q=pos(best,t,0);
 if(!best.lit){best.lit=true;best.lt=t;lit++;cnt.textContent=lit+' / '+PH.length;hint.style.display='none';ripples.push({x:q[0],y:q[1],t:t});if(lit===PH.length)setTimeout(startMorph,1500)}
 else ripples.push({x:q[0],y:q[1],t:t});
 say(best,q[0],q[1])});
function glow(px,py,r,c1,c2){var g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,6.2832);x.fill()}
function spark(px,py,r,a){x.strokeStyle='rgba(255,240,200,'+a+')';x.lineWidth=1.2;x.beginPath();x.moveTo(px-r,py);x.lineTo(px+r,py);x.moveTo(px,py-r);x.lineTo(px,py+r);x.stroke()}
function frame(){var t=performance.now()/1000,e=done?ease((t-mt)/3.2):0;x.clearRect(0,0,W,H);
 P.forEach(function(p){var q=pos(p,t,e),px=q[0],py=q[1],tw=.55+.45*Math.sin(t*(1+p.ph%2)+p.ph);
  if(p.wish){
   if(p.lit||done){var age=Math.min(1,(t-p.lt)*2),R=p.r*(done?7:6)*(.8+.2*tw);glow(px,py,R,'rgba(255,217,138,'+(.9*Math.max(age,done?1:0))+')','rgba(255,143,171,0)');x.fillStyle='#fff';x.beginPath();x.arc(px,py,p.r*.8,0,6.2832);x.fill();spark(px,py,p.r*4.2*tw,.9)}
   else{glow(px,py,p.r*5+3*Math.sin(t*2+p.ph),'rgba(190,210,255,.75)','rgba(120,150,255,0)');x.fillStyle='#fff';x.beginPath();x.arc(px,py,p.r*.75,0,6.2832);x.fill()}
  }else{
   var a=tw*.9;if(e>0){glow(px,py,p.r*(3+e*4),'rgba(255,200,225,'+(.8*e*(.6+.4*tw))+')','rgba(255,143,171,0)')}
   x.fillStyle='rgba(255,255,255,'+Math.min(1,a+e*.3)+')';x.beginPath();x.arc(px,py,p.r*(1+e*.5),0,6.2832);x.fill()}
 });
 ripples=ripples.filter(function(r){return t-r.t<1.2});
 ripples.forEach(function(r){var u=(t-r.t)/1.2;x.strokeStyle='rgba(255,217,138,'+(1-u)+')';x.lineWidth=2;x.beginPath();x.arc(r.x,r.y,10+u*60,0,6.2832);x.stroke()});
 if(t>nextShoot){nextShoot=t+3+Math.random()*4;shoots.push({x:Math.random()*W,y:Math.random()*H*.4,t:t,vx:260+Math.random()*180,vy:120+Math.random()*80})}
 shoots=shoots.filter(function(s){return t-s.t<.9});
 shoots.forEach(function(s){var u=t-s.t,sx=s.x+s.vx*u,sy=s.y+s.vy*u,g=x.createLinearGradient(sx,sy,sx-s.vx*.18,sy-s.vy*.18);g.addColorStop(0,'rgba(255,255,255,'+(1-u/.9)+')');g.addColorStop(1,'rgba(255,255,255,0)');x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx-s.vx*.18,sy-s.vy*.18);x.stroke()});
 requestAnimationFrame(frame)}
document.getElementById('re').onclick=function(){build()};
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();if(done)targets()},150)});
size();build();frame();
})();
