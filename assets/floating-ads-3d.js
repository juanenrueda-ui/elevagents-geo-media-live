import * as THREE from './vendor/three.module.min.js';

const BODY={google:'#cfa8ef',meta:'#f0afd6',chatgpt:'#ecebe8'};
const SIZE=2.2,DEPTH=.7,RADIUS=.5,BEVEL=.09;
const MAX_Y=.5,MAX_X=.32,SHIFT=.1,DAMP=6;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

function rounded(w,r){const s=new THREE.Shape(),h=w/2;
  s.moveTo(-h+r,-h);s.lineTo(h-r,-h);s.quadraticCurveTo(h,-h,h,-h+r);s.lineTo(h,h-r);s.quadraticCurveTo(h,h,h-r,h);
  s.lineTo(-h+r,h);s.quadraticCurveTo(-h,h,-h,h-r);s.lineTo(-h,-h+r);s.quadraticCurveTo(-h,-h,-h+r,-h);return s;}

const loader=new THREE.TextureLoader();
const renderer0={capabilities:{getMaxAnisotropy:()=>8}};
document.querySelectorAll('.floating-ads-item').forEach(item=>{
  const holder=item.querySelector('[data-floating-ad]');if(!holder)return;
  const kind=['google','meta','chatgpt'].find(k=>item.classList.contains('floating-ads-'+k));if(!kind)return;
  loader.load(`/assets/clay-${kind}-face.webp?v=2`,tex=>{
    tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=renderer0.capabilities.getMaxAnisotropy();tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;
    const canvas=document.createElement('canvas');canvas.className='floating-ads-canvas';canvas.setAttribute('aria-hidden','true');
    holder.appendChild(canvas);
    const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
    const scene=new THREE.Scene();
    const cam=new THREE.PerspectiveCamera(26,1,.1,50);cam.position.set(0,0,6.2);
    scene.add(new THREE.HemisphereLight('#ffffff','#e6dff0',1.5));
    const key=new THREE.DirectionalLight('#ffffff',1.4);key.position.set(-2,3,4);scene.add(key);
    const block=new THREE.Group();
    const inner=SIZE-2*BEVEL-.06;
    const bodyGeo=new THREE.ExtrudeGeometry(rounded(inner,RADIUS-BEVEL),{depth:DEPTH-2*BEVEL,bevelEnabled:true,bevelThickness:BEVEL,bevelSize:BEVEL,bevelSegments:8,curveSegments:24});
    bodyGeo.translate(0,0,-DEPTH+BEVEL);
    block.add(new THREE.Mesh(bodyGeo,new THREE.MeshStandardMaterial({color:BODY[kind],roughness:.85,metalness:0})));
    const face=new THREE.Mesh(new THREE.PlaneGeometry(SIZE,SIZE),new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false}));
    face.position.z=.005;block.add(face);
    scene.add(block);

    const size=()=>{const w=holder.clientWidth;renderer.setSize(w,w,false);};
    size();
    const cur={x:0,y:0},tgt={x:0,y:0};let raf=0,last=0;
    const frame=now=>{const dt=Math.min(.05,(now-(last||now))/1000);last=now;
      const k=1-Math.exp(-dt*DAMP);cur.x+=(tgt.x-cur.x)*k;cur.y+=(tgt.y-cur.y)*k;
      block.rotation.set(cur.y,cur.x,0);block.position.set(cur.x/MAX_Y*SHIFT,-cur.y/MAX_X*SHIFT,0);renderer.render(scene,cam);
      if(Math.abs(tgt.x-cur.x)+Math.abs(tgt.y-cur.y)>1e-4)raf=requestAnimationFrame(frame);else{raf=0;last=0;}};
    const kick=()=>{if(!raf)raf=requestAnimationFrame(frame);};
    renderer.render(scene,cam);item.classList.add('is-3d');
    new ResizeObserver(()=>{size();renderer.render(scene,cam);}).observe(holder);
    if(reduced)return;
    item.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=holder.getBoundingClientRect();
      const nx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2)),ny=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));
      tgt.x=nx*MAX_Y;tgt.y=ny*MAX_X;kick();});
    const reset=()=>{tgt.x=0;tgt.y=0;kick();};
    item.addEventListener('pointerleave',reset);item.addEventListener('pointercancel',reset);
  });
});
