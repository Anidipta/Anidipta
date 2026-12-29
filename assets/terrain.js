
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
function terrain(){
 const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(devicePixelRatio,2);
 canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
 const {sin,cos,exp}=Math;
 for(let x=16;x<w;x+=36)for(let y=16;y<h;y+=36){ctx.fillStyle='#86dec33a';ctx.fillRect(x,y,1.4,1.4)}
 function point(i,j){
 const x=i/150,z=j/98,g=(a,b,c,d)=>exp(-(((x-a)/c)**2+((z-b)/d)**2));
 let v=.61*g(.69,.32,.139,.23)+.32*g(.94,.45,.15,.22)+.23*g(.41,.59,.17,.23)+.21*g(.79,.84,.18,.21);
 v+=.048*sin(x*18+z*6)+.031*cos(x*29-z*13)+.013*sin(x*55+z*8)+.008*sin(x*80+z*18);
 return [x*w,(.62+.55*z-v)*h]
 }
 for(let j=0;j<=98;j++){
 let row=new Path2D();for(let i=0;i<=150;i++)row.lineTo(...point(i,j));
 ctx.strokeStyle='rgba(132,255,207,'+(.42+.21*cos(j*.13))+')';ctx.lineWidth=.85;ctx.stroke(row);
 row.lineTo(w,h*2);row.lineTo(0,h*2);row.closePath();ctx.fillStyle='#06433f';ctx.fill(row);
 if(j<98){ctx.beginPath();for(let i=0;i<=150;i+=2){ctx.moveTo(...point(i,j));ctx.lineTo(...point(i,j+1))}ctx.strokeStyle='#6bffcf52';ctx.lineWidth=.6;ctx.stroke()}
 }
}
new ResizeObserver(terrain).observe(canvas);
