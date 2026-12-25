/* Builds realistic people from the packed Microsoft Rocketbox models (MIT license). */
window.Human=(()=>{
const dec=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
let pend=0;const cache={},clips={},texOf=(src,cb)=>{const t=new THREE.Texture(),im=new Image();pend++;im.onload=()=>{t.image=im;t.needsUpdate=true;pend--};im.onerror=()=>{pend--};im.src=src;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
function base(id){if(cache[id])return cache[id];const d=window.PEOPLE[id],g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(dec(d.pos,Float32Array),3));g.setAttribute('normal',new THREE.BufferAttribute(dec(d.nor,Int8Array),3,true));
 g.setAttribute('uv',new THREE.BufferAttribute(dec(d.uv,Float32Array),2));g.setAttribute('skinIndex',new THREE.BufferAttribute(dec(d.si,Uint8Array),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(dec(d.sw,Uint8Array),4,true));
 g.setIndex(new THREE.BufferAttribute(dec(d.ind,Uint16Array),1));
 const mats=d.groups.map((q,k)=>{g.addGroup(q[0],q[1],k);const op=q[2]==='opacity';return new THREE.MeshStandardMaterial({map:texOf(d.tex[q[2]]),roughness:op?.75:q[2]==='head'?.62:.85,metalness:0,transparent:false,alphaTest:op?.42:0,side:op?THREE.DoubleSide:THREE.FrontSide})});
 return cache[id]={d,g,mats}}
function clip(name){if(clips[name])return clips[name];const m=window.MOVES[name];if(!m)return null;const t=new Float32Array(m.n);for(let i=0;i<m.n;i++)t[i]=i*m.dur/(m.n-1);const tr=[];
 for(const b in m.q){const a=dec(m.q[b],Int16Array),v=new Float32Array(a.length);for(let i=0;i<a.length;i++)v[i]=a[i]/32767;tr.push(new THREE.QuaternionKeyframeTrack(b+'.quaternion',t,v))}
 const loco=/walk|run|sick|slow/.test(name),p=new Float32Array(m.n*3);const x0=m.rp[0],z0=m.rp[2];
 for(let i=0;i<m.n;i++){p[i*3]=m.rp[i*3]-x0-(loco?m.dx*i/(m.n-1):0);p[i*3+1]=m.rp[i*3+1];p[i*3+2]=m.rp[i*3+2]-z0-(loco?m.dz*i/(m.n-1):0)}
 const c=new THREE.AnimationClip(name,m.dur,tr);c.userData={p,t,speed:loco?m.dz/100/m.dur:0};clips[name]=c;return c}
function make(id,sex,o={}){const B=base(id),d=B.d,bones=d.bones.map(b=>{const x=new THREE.Bone();x.name=b.n;x.position.fromArray(b.t);x.quaternion.fromArray(b.q);return x});
 let root;d.bones.forEach((b,i)=>{if(b.p<0)root=bones[i];else bones[b.p].add(bones[i])});
 const mesh=new THREE.SkinnedMesh(B.g,B.mats.map(m=>m.clone()));mesh.material.forEach((m,k)=>m.map=B.mats[k].map);
 const inner=new THREE.Group();inner.scale.setScalar(.01*(o.scale||1));const rp=new THREE.Group();rp.applyMatrix4(new THREE.Matrix4().fromArray(d.rootp));rp.add(root);inner.add(rp,mesh);
 mesh.bind(new THREE.Skeleton(d.joints.map(j=>bones[j]),d.inv.map(e=>new THREE.Matrix4().fromArray(e))),new THREE.Matrix4().fromArray(d.bind));
 mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;const group=new THREE.Group();group.add(inner);
 inner.name='body';rp.name='hold';const names=new Set(bones.map(b=>b.name)),mixer=new THREE.AnimationMixer(inner),acts={},hip=root.position.y,fallback={m_sick:'f_sick'};let cur=null;
 const getAct=n=>{let k=sex+'_'+n;if(!window.MOVES[k])k=fallback[k]||(sex==='m'?'f_':'m_')+n;if(!acts[k]){const c=clip(k);const full=new THREE.AnimationClip(k,c.duration,c.tracks.filter(t=>names.has(t.name.split('.')[0])));const s=hip/(sex==='f'?91.94:k[0]==='f'?91.94:90.2+3),p=c.userData.p.slice();
  for(let i=0;i<p.length;i++)p[i]*=s;full.tracks.push(new THREE.VectorKeyframeTrack('Root.position',c.userData.t,p));acts[k]=mixer.clipAction(full);acts[k].speed0=c.userData.speed*s*(o.scale||1)}return acts[k]};
 const H={group,mesh,bones,mixer,root,head:bones[d.bones.findIndex(b=>b.n==='Head')],play(n,fade=.25,once){const a=getAct(n);if(cur===a)return a;a.reset();a.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat);a.clampWhenFinished=!!once;a.setEffectiveWeight(1);a.play();if(cur)a.crossFadeFrom(cur,fade,false);cur=a;H.now=n;return a},
  rate(v){if(cur)cur.timeScale=v},get speed0(){return cur?cur.speed0:0},tick(dt){mixer.update(dt)}};
 H.play('idle',0);mixer.update(Math.random()*2);return H}
const ready=async()=>{while(pend>0)await new Promise(r=>setTimeout(r,40))};return {make,clip,ready}})();
