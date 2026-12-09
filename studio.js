// Product illustrations are built from hollow profiles. Each studio has an independent clock.
(() => {
  const tau = Math.PI * 2;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const arabic = document.documentElement.lang === 'ar';
  const studios = [];
  const mix = (a,b,t) => a+(b-a)*t;
  function model(kind) {
    const faces = [], round = ['round','elbow','connector'].includes(kind);
    const sides = round ? 36 : 4;
    const count = kind === 'elbow' ? 16 : kind==='connector' ? 18 : 8;
    function vertex(t,j,radius) {
      const a = tau*j/sides + (round ? 0 : Math.PI/4);
      let u = Math.cos(a)*radius, z = Math.sin(a)*radius;
      if (!round) { u *= 1.38; z *= 1.04; }
      if(kind==='elbow'){
        const b = -0.7+t*1.75;
        return [(1.45+u)*Math.sin(b),(1.45+u)*Math.cos(b)-1.25,z];
      }
      return [(t-.5)*(kind==='grille'?.35:kind==='damper'?.95:2.4),u,z];
    }
    function face(points, tone, inside=false) {
      const [a,b,c]=points, e=b.map((v,i)=>v-a[i]), f=c.map((v,i)=>v-a[i]);
      const n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];
      const l=Math.hypot(...n)||1;
      faces.push({points, normal:n.map(v=>v/l),tone,inside});
    }
    for(let i=0;i<count;i++) {
      const t=i/count,s=(i+1)/count;
      const radius=k=> k===0||k===count?1.075:kind==='connector'?(k%2?.92:1.03):1;
      for(let j=0;j<sides;j++){
        face([vertex(t,j,radius(i)),vertex(t,j+1,radius(i)),vertex(s,j+1,radius(i+1)),vertex(s,j,radius(i+1))],kind==='connector'&&i>2&&i<count-3?-.39:(i%4===0?.035:0));
        face([vertex(t,j,.94),vertex(s,j,.94),vertex(s,j+1,.94),vertex(t,j+1,.94)],-.2,true);
        if(i===0||i===count-1) {
          const end=i===0?0:1;
          face([vertex(end,j,1.075),vertex(end,j+1,1.075),vertex(end,j+1,.94),vertex(end,j,.94)],.22);
        }
      }
    }
    if(['damper','grille'].includes(kind)){
      const blades=kind==='grille'?10:5;
      for(let j=0;j<blades;j++){const z=mix(-.65,.65,(j+.5)/blades);face([[-.18,-.90,z],[.2,-.90,z+.085],[.2,.90,z+.085],[-.18,.90,z]],.14);}
    }
    return faces;
  }
  function paint(s) {
    const w=s.canvas.width,h=s.canvas.height;
    if(!w||!h)return;
    const angle=s.phase*tau+.76+s.offset, c=Math.cos(angle), d=Math.sin(angle);
    const bend=.41+s.tilt, v=Math.cos(bend), u=Math.sin(bend);
    function rotate([x,y,z]){const side=x*c-y*d, depth=x*d+y*c;return[side,-z*v+depth*u,z*u+depth*v];}
    const scale=Math.min(w*.235,h*.29), rise=Math.sin(s.phase*tau)*h*.012;
    const ctx=s.ctx;ctx.clearRect(0,0,w,h);
    const polygons=s.faces.map(f=>{const p=f.points.map(rotate), n=rotate(f.normal);
      const light=Math.abs(-.36*n[0]-.8*n[1]+.47*n[2]);
      const value=Math.max(28,Math.min(240,64+light*100+Math.pow(light,7)*55+f.tone*150-(f.inside?20:0)));
      return {p,depth:p.reduce((sum,a)=>sum+a[2],0)/p.length,color:'rgb('+[value-6,value+4,value+7].map(Math.round).join(',')+')'};
    }).sort((a,b)=>a.depth-b.depth);
    ctx.lineWidth=.7;
    for(const f of polygons){ctx.beginPath();f.p.forEach(([x,y],i)=>ctx[i?'lineTo':'moveTo'](w/2+x*scale,h/2+y*scale+rise));ctx.closePath();ctx.fillStyle=ctx.strokeStyle=f.color;ctx.fill();ctx.stroke();}
  }
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){const s=studios.find(s=>s.el===entry.target);if(s){s.visible=entry.isIntersecting;s.last=0;}}schedule();});
  let raf=0;
  function schedule(){if(!raf&&!document.hidden&&studios.some(s=>s.visible&&s.playing&&!s.drag))raf=requestAnimationFrame(tick);}
  function tick(now){raf=0;for(const s of studios){if(!s.visible||!s.playing||s.drag)continue;if(!s.last)s.last=now;const dt=now-s.last;if(dt<40)continue;s.phase=(s.phase+Math.min(dt,100)/16000)%1;s.last=now;paint(s);}schedule();}
  document.querySelectorAll('.studio').forEach(el=>{
    const canvas=el.querySelector('canvas'),btn=el.querySelector('button'),ctx=canvas.getContext('2d');if(!ctx)return;
    const s={el,canvas,ctx,faces:model(el.dataset.model),phase:0,offset:0,tilt:0,last:0,visible:false,playing:!reduced.matches,drag:null};studios.push(s);
    function label(){btn.textContent=s.playing?(arabic?'Ⅱ  إيقاف الدوران':'Ⅱ  Pause rotation'):(arabic?'▷  تشغيل الدوران':'▷  Rotate');btn.setAttribute('aria-pressed',String(s.playing));}
    function resize(){const box=el.getBoundingClientRect();if(!box.width)return;const ratio=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(box.width*ratio);canvas.height=Math.round(box.height*ratio);paint(s);el.querySelector('img').style.visibility='hidden';}
    btn.hidden=false;label();new ResizeObserver(resize).observe(el);observer.observe(el);
    btn.onclick=()=>{s.playing=!s.playing;s.last=0;label();schedule();};
    reduced.addEventListener('change',()=>{s.playing=!reduced.matches;s.last=0;label();schedule();});
    canvas.onpointerdown=e=>{s.drag=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);};
    canvas.onpointermove=e=>{if(!s.drag||s.drag[0]!==e.pointerId)return;s.offset+=(e.clientX-s.drag[1])*.015;s.tilt=Math.max(-.65,Math.min(.65,s.tilt+(e.clientY-s.drag[2])*.006));s.drag=[e.pointerId,e.clientX,e.clientY];paint(s);};
    canvas.onlostpointercapture=()=>{s.drag=null;s.last=0;schedule();};
  });
  document.addEventListener('visibilitychange',()=>{studios.forEach(s=>s.last=0);schedule();});
})();
