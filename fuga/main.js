const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LIGHTS=[
  {id:'sunny',name:'晴天の昼',short:'晴天',file:'data/rural_asphalt_road_1k.b64.txt',exp:.95,ground:'#4a4a48',dot:'#8fc3e8',sun:{I:7.5,color:'#fff1dc'},bg:'images/sunny_4k.jpg',note:'直射日光。光る所と影の差がはっきり出ます'},
  {id:'overcast',name:'曇り',short:'曇り',file:'data/overcast_soil_puresky_1k.b64.txt',exp:1.15,ground:'#5a5c5e',dot:'#b9bec4',note:'やわらかい光。塗装そのものの色に近い見え方です'},
  {id:'sunset',name:'夕日',short:'夕日',file:'data/kiara_8_sunset_1k.b64.txt',exp:1,ground:'#3d3229',dot:'#f0a35c',sun:{I:3.2,color:'#ffb77a'},note:'低い太陽。暖かい色が乗ります'},
  {id:'night',name:'夜の街',short:'夜',file:'data/cobblestone_street_night_1k.b64.txt',exp:.62,ground:'#221d18',dot:'#e7b36a',note:'街の明かりだけ。映り込みが主役になります',lamps:1,blur:.12,back:.55},
  {id:'lampNa',name:'深夜・街灯（オレンジ）',short:'街灯 橙',file:'data/cobblestone_street_night_1k.b64.txt',exp:1,ground:'#3a3632',dot:'#ff9a3c',note:'真っ暗な中、上からオレンジの街灯が1本だけ当たります',night:{bg:'#040507',envK:.10,color:'#ffae5c',I:110},lamps:1},
  {id:'lampLed',name:'深夜・街灯（白色LED）',short:'街灯 白',file:'data/cobblestone_street_night_1k.b64.txt',exp:1,ground:'#36383b',dot:'#dfe8ff',note:'真っ暗な中、上から白い街灯が1本だけ当たります',night:{bg:'#040507',envK:.10,color:'#eef3ff',I:110},lamps:1},
  {id:'studio',name:'スタジオ',short:'スタジオ',file:'data/studio_small_03_1k.b64.txt',exp:1,ground:'#34363a',dot:'#f2f2f2',note:'白い大きな照明。カタログ写真に近い見え方です'}
];
// ラッピング・PPF（A3 のビューアーと同じ一覧）
const WRAPS=[
  ['indigo','ロイヤルインディゴ（ラッピング）','ロイヤルインディゴ','#3a2f9a',[.105,.068,.50],[.026,.014,.115],[.004,.002,.018],.9,.30,.01],
  ['bluevelvet','Blue Velvet（カラーPPF）','Blue Velvet','#0d1433',[.009,.012,.040],[.003,.004,.013],[.001,.001,.003],.6,.30,.006,1],
  ['dreamturq','Dream Turquoise Green（カメレオンPPF）','Dream Turquoise','linear-gradient(135deg,#bdbcc8 35%,#5fe0a8)',[.44,.42,.50],[.30,.44,.40],[.03,.52,.26],.85,.30,.006,1,[.35,1,.6]],
  ['montego','Montego Blue（カラーPPF）','Montego Blue','#1f2a47',[.028,.045,.12],[.008,.012,.032],[.0015,.002,.005],.75,.30,.006,1,[.45,.6,1]],
  ['tempoteal','Tempo Teal（カラーPPF）','Tempo Teal','#2ab0c4',[.022,.47,.60],[.010,.24,.33],[.003,.055,.080],.12,.30,.008],
  ['eucalyptus','Eucalyptus Blue（カラーPPF）','Eucalyptus Blue','#6d8c9c',[.13,.20,.25],[.058,.095,.13],[.018,.030,.042],.08,.35,.008],
  ['racinggreen','Martin Racing Green（カラーPPF）','Racing Green','#1f6e52',[.028,.25,.14],[.0075,.10,.054],[.0018,.023,.014],.85,.30,.006,1,[.6,1,.8]],
  ['chambp','Chameleon Blue Purple（カメレオンPPF）','Blue Purple','linear-gradient(135deg,#8a5ac8 40%,#2f6fd8)',[.26,.09,.58],[.08,.06,.48],[.01,.12,.62],.85,.28,.006,1,[.7,.6,1]],
  ['chamtp','Chameleon Tiffany Pink（カメレオンPPF）','Tiffany Pink','linear-gradient(135deg,#8fd8c8 50%,#e8a0c0)',[.27,.69,.58],[.15,.53,.43],[.45,.26,.38],.45,.30,.006,1,[1,.55,.75]],
  ['iridemerald','Iridescent Emerald Green（カメレオンPPF）','Irid. Emerald','linear-gradient(135deg,#9aa840 45%,#1e4a40)',[.33,.39,.05],[.10,.14,.016],[.013,.069,.05],.85,.30,.006,1,[1,.85,.3]],
  ['silkash','Silk Ash Matte Grey（TeckWrap）','Silk Ash','#3a3b3d',[.065,.066,.068],[.032,.033,.035],[.012,.013,.015],.55,.55,.6],
  ['satinsapphire','Matte Satin Sapphire（ALUKO）','Satin Sapphire','#1f4fd0',[.03,.15,.78],[.006,.04,.40],[.002,.012,.12],.9,.38,.45],
  ['mystgreen','Matte Mystical Green（ALUKO）','Mystical Green','#2d3631',[.036,.047,.041],[.015,.020,.017],[.005,.007,.006],.6,.5,.6],
  ['mattegoldblue','Matte Chameleon Gold Blue（ALUKO）','Matte Gold Blue','linear-gradient(135deg,#f0e6c0 40%,#b8cce8)',[.75,.71,.52],[.62,.68,.66],[.42,.56,.76],.5,.45,.5],
  ['cherrysteel','Cherry Steel（TeckWrap カメレオン）','Cherry Steel','linear-gradient(135deg,#c8c8cc 40%,#d890a8)',[.56,.55,.58],[.46,.38,.42],[.45,.19,.28],.95,.22,.01],
  ['phantompurple','Phantom Purple（TeckWrap カメレオン）','Phantom Purple','linear-gradient(135deg,#a040b0 30%,#1a0a20)',[.30,.04,.32],[.06,.012,.08],[.012,.004,.018],.9,.25,.01],
  ['tw_noble','Gloss Noble Green（TeckWrap CPX502）','Noble Green','#1f9a50',[.0137,.3231,.0802],[.0045,.0297,.0174],[.0011,.0071,.0042],.85,.28,.006],
  ['m3_brg','Gloss British Racing Green（3M PWF-GP276）','3M BRG','#1d5a3e',[.0295,.2454,.1156],[.0092,.0767,.0361],[.0022,.0184,.0087],.85,.28,.006],
  ['m3_verde','Gloss Verde Antico（3M PWF-GP256）','Verde Antico','#7d7046',[.4922,.3889,.147],[.1538,.1215,.0459],[.0369,.0292,.011],.85,.28,.006],
  ['tw_pine','Gloss Deep Pine（TeckWrap CPX434）','Deep Pine','#3d4a2a',[.112,.1643,.0556],[.035,.0514,.0174],[.0084,.0123,.0042],.85,.28,.006],
  ['tw_pewter','Satin Pewter Silver（TeckWrap CPX464M）','Satin Pewter','#7a7b7d',[.4671,.4754,.4922],[.146,.1486,.1538],[.035,.0357,.0369],.85,.45,.45],
  ['tw_cobalt','Gloss Cobalt Blue（TeckWrap CPX430）','Cobalt Blue','#163a7a',[.0193,.1015,.4671],[.006,.0317,.146],[.0014,.0076,.035],.85,.28,.006],
  ['xp_yellow','XPEL COLOR Yellow','XPEL Yellow','#f2b51e',[.8879,.4621,.013],[.7281,.3789,.0106],[.444,.231,.0065],.05,.3,.006],
  ['tw_mercury','Gloss Mercury Silver（TeckWrap CPX428）','Mercury Silver','#b0afab',[1,1,.9774],[.3256,.3215,.3054],[.0781,.0772,.0733],.85,.28,.006],
  ['tw_bronze','Satin Bronze Dust（TeckWrap CPX475M）','Bronze Dust','#4a3a22',[.1643,.1015,.0384],[.0514,.0317,.012],[.0123,.0076,.0029],.85,.45,.45],
  ['m3_umbra','Gloss Umbra Rosso（3M PWF-GP263）','Umbra Rosso','#6e0d14',[.3742,.0097,.0168],[.1169,.003,.0052],[.0281,.0007,.0013],.85,.28,.006]
];
const mk=a=>({id:a[0],name:a[1],short:a[2],dot:a[3],face:a[4],mid:a[5],flop:a[6],metal:a[7],rough:a[8],cc:a[9],glit:a[10]||0,gc:a[11],spec:a[12]??1});
const STOCK=CFG.colors.map(mk),PAINTS=[...STOCK,...WRAPS.map(mk)];
// ---------- 描画の土台 ----------
const stage=$('stage'),renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),SMALL=Math.min(innerWidth,innerHeight)<700;
renderer.setPixelRatio(Math.min(devicePixelRatio,SMALL?1.5:2));
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.physicallyCorrectLights=true;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
stage.appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.backgroundBlurriness=.35;
const camera=new THREE.PerspectiveCamera(32,1,.1,200),controls=new THREE.OrbitControls(camera,renderer.domElement);
Object.assign(controls,{enableDamping:true,dampingFactor:.08,minDistance:.5,maxDistance:14,maxPolarAngle:Math.PI*.495,autoRotate:true,autoRotateSpeed:.8,enableZoom:false,enablePan:true,screenSpacePanning:true});
const HOME=new THREE.Vector3(0,.6,0);controls.target.copy(HOME);
let carRoot=null;
const pmrem=new THREE.PMREMGenerator(renderer);
const spot=new THREE.SpotLight(0xffffff,0,0,.62,.75,2);spot.position.set(2,5.4,1.2);spot.target.position.set(0,.35,.2);spot.castShadow=true;spot.shadow.mapSize.set(2048,2048);spot.shadow.bias=-.0004;spot.shadow.normalBias=.02;spot.shadow.camera.near=1;spot.shadow.camera.far=14;scene.add(spot,spot.target);
const sun=new THREE.DirectionalLight(0xffffff,0);sun.castShadow=true;sun.shadow.mapSize.set(SMALL?2048:4096,SMALL?2048:4096);sun.shadow.bias=-.0003;sun.shadow.normalBias=.012;sun.shadow.radius=2.5;Object.assign(sun.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4,near:1,far:24});sun.visible=false;scene.add(sun);
// 車内を持ち上げる弱い補助光（影なし・車内視点のときだけ）
const cabL=new THREE.PointLight('#fff6ea',0,2.6,1.6);cabL.position.set(0,1.18,-.1);scene.add(cabL);
// 背景写真を地面に投影して、車を実際の路面に置く
const DOME={value:null};
const dome=new THREE.Mesh(new THREE.SphereGeometry(90,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{map:DOME},
 vertexShader:'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
 fragmentShader:`uniform sampler2D map;varying vec3 vW;
void main(){vec3 o=cameraPosition,d=normalize(vW-o);const float R=45.;const float H=1.6;
 float b=dot(o,d),t=-b+sqrt(max(b*b-dot(o,o)+R*R,0.));if(d.y<0.){float g=-o.y/d.y;if(g>0.)t=min(t,g);}
 vec3 q=normalize(o+d*t-vec3(0.,H,0.));
 vec2 uv=vec2(atan(q.z,q.x)*.15915494+.5,asin(clamp(q.y,-1.,1.))*.31830989+.5);
 vec3 c=texture2D(map,uv).rgb;gl_FragColor=vec4(c*c*6.,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`}));dome.renderOrder=-1;dome.frustumCulled=false;dome.visible=false;scene.add(dome);
const catcher=new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.ShadowMaterial({opacity:.72}));catcher.rotation.x=-Math.PI/2;catcher.position.y=.002;catcher.receiveShadow=true;catcher.visible=false;scene.add(catcher);
function radial(st){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);st.forEach(s=>r.addColorStop(s[0],s[1]));g.fillStyle=r;g.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)}
const groundMat=new THREE.MeshStandardMaterial({color:0x4a4a48,roughness:.92,metalness:0,transparent:true,alphaMap:radial([[0,'#fff'],[.55,'#fff'],[1,'#000']]),depthWrite:false});
const ground=new THREE.Mesh(new THREE.CircleGeometry(9,64),groundMat);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(CFG.floor[0],CFG.floor[1]),new THREE.MeshBasicMaterial({color:0,alphaMap:new THREE.TextureLoader().load('images/floor.jpg'),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.003;shadow.renderOrder=1;scene.add(shadow);
function sunDir(d){let best=-1,bi=0;const D=d.data,n=d.width*d.height;for(let i=0;i<n;i++){const v=THREE.DataUtils.fromHalfFloat(D[i*4])+THREE.DataUtils.fromHalfFloat(D[i*4+1]);if(v>best){best=v;bi=i}}
  const u=(bi%d.width+.5)/d.width,v=1-(Math.floor(bi/d.width)+.5)/d.height,th=(u-.5)*2*Math.PI,ph=(v-.5)*Math.PI;return new THREE.Vector3(Math.cos(ph)*Math.cos(th),Math.sin(ph),Math.cos(ph)*Math.sin(th))}
let ENVK=1;
function applyEnvK(){if(!carRoot)return;carRoot.traverse(o=>{if(!o.isMesh)return;const m=o.material,u=m.userData;if(u.e0===undefined)u.e0=m.envMapIntensity===undefined?1:m.envMapIntensity;m.envMapIntensity=u.e0*ENVK});groundMat.envMapIntensity=ENVK}
const dirty=()=>{renderer.shadowMap.needsUpdate=true};
// ---------- 塗装 ----------
const makeU=()=>({cFace:{value:new THREE.Vector3()},cMid:{value:new THREE.Vector3()},cFlop:{value:new THREE.Vector3()},uGlit:{value:0},uGC:{value:new THREE.Vector3(.06,.32,1)}});
const applyU=(U,Q)=>{U.cFace.value.set(...Q.face);U.cMid.value.set(...Q.mid);U.cFlop.value.set(...Q.flop);U.uGlit.value=Q.glit?1:0;U.uGC.value.set(...(Q.gc||[.06,.32,1]))};
const PU=makeU(),paintMats=[];let curPaint=STOCK.find(p=>p.id===CFG.color)||STOCK[0],bodyMatte=false;
const matte=m=>{m.roughness=Math.max(m.roughness,.45);if(m.clearcoat>0)m.clearcoatRoughness=Math.max(m.clearcoatRoughness,.45);return m};
function paintM(U=PU,Q=curPaint){
  const m=P([1,1,1],Q.metal,Q.rough,cc(1,Q.cc));m.specularIntensity=Q.spec??1;m.userData.paint=1;if(CFG.paintTone)vivid(m,CFG.paintTone);if(U===PU){paintMats.push(m);if(bodyMatte)matte(m)}
  return patch(world(m),'paint',sh=>{Object.assign(sh.uniforms,U);head(sh,'','uniform vec3 cFace;uniform vec3 cMid;uniform vec3 cFlop;uniform float uGlit;uniform vec3 uGC;');
    frag(sh,'normal_fragment_maps',`{float q=clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.);float t=pow(1.-q,1.25);vec3 pc=t<.4?mix(cFace,cMid,t/.4):mix(cMid,cFlop,(t-.4)/.6);
if(metalnessFactor>.2){vec3 g=vWp*900.;float k=1.-smoothstep(.5,1.5,length(fwidth(g)));if(k>.01)pc*=1.+(h13(floor(g))-.5)*.9*k;}
if(!gl_FrontFacing)pc=vec3(.006);diffuseColor.rgb=pc;}`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <output_fragment>',`if(uGlit>.5){vec3 gq=vWp*520.;float gk=1.-smoothstep(.5,1.6,length(fwidth(gq)));vec3 gc=floor(gq);float h=h13(gc);if(gk>.01&&h>.945){vec3 rw=vec3(fract(h*91.7),fract(h*53.3),fract(h*17.1))-.5;vec3 rd=normalize(normalize(normal)*1.1+mat3(viewMatrix)*rw*1.6);outgoingLight+=uGC*pow(max(dot(rd,normalize(vViewPosition)),0.),48.)*3.4*gk;}}
#include <output_fragment>`)});
}
const carbon=gl=>patch(world(P([1,1,1],0,gl?.32:.55,{...cc(gl?.55:0,.05),envMapIntensity:.5})),'carbon',sh=>{head(sh,'varying vec3 vCN;','varying vec3 vCN;');sh.vertexShader=sh.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvCN=normalize(mat3(modelMatrix)*objectNormal);');
  frag(sh,'color_fragment',`{vec3 n=abs(normalize(vCN));vec2 uv;vec3 tA,tB;if(n.y>n.x&&n.y>n.z){uv=vWp.xz;tA=vec3(1.,0.,0.);tB=vec3(0.,0.,1.);}else if(n.x>n.z){uv=vWp.zy;tA=vec3(0.,0.,1.);tB=vec3(0.,1.,0.);}else{uv=vWp.xy;tA=vec3(1.,0.,0.);tB=vec3(0.,1.,0.);}
uv/=.006;vec2 c=floor(uv),q=fract(uv);bool hor=mod(c.x+c.y,4.)<2.;vec3 V=normalize(cameraPosition-vWp);float an=abs(dot(V,hor?tA:tB)),fib=.72+.28*sin((hor?q.y:q.x)*3.14159),lum=mix(.008,.055,an)*fib,aa=clamp(max(fwidth(uv.x),fwidth(uv.y))*1.2-.4,0.,1.);diffuseColor.rgb=vec3(.96,1.,1.06)*mix(lum,.024,aa);}`)});
function setPaint(id){const Q=PAINTS.find(p=>p.id===id);if(!Q)return;curPaint=Q;applyU(PU,Q);paintMats.forEach(m=>{m.metalness=Q.metal;m.roughness=Q.rough;m.specularIntensity=Q.spec??1;m.clearcoat=1;m.clearcoatRoughness=Q.cc;if(bodyMatte||m.userData.matte)matte(m)});$('paints').querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))}
// ---------- 部品ごとの色 ----------
const mix=['conic-gradient(#8a8d91,#2ab0c4,#3a2f9a,#8a8d91)'],BODY={id:'body',name:'ボディと同じ色',short:'ボディ同色',dot:mix[0]};
const FIN=[{id:'silver',name:'クローム',short:'クローム',dot:'linear-gradient(135deg,#f4f4f5,#9b9ea3)'},{id:'dark',name:'ダーククローム',short:'ダーククローム',dot:'linear-gradient(135deg,#6a6d72,#26282b)'},{id:'gloss',name:'グロスブラック',short:'艶黒',dot:'#050506'},{id:'satin',name:'艶消しブラック',short:'艶消し黒',dot:'#1a1b1d'},{id:'carbon_g',name:'カーボン調（艶あり）',short:'カーボン艶あり',dot:'repeating-linear-gradient(45deg,#0b0b0c 0 3px,#3a3b3e 3px 6px)'},{id:'carbon_m',name:'カーボン調（艶消し）',short:'カーボン艶消し',dot:'repeating-linear-gradient(45deg,#151516 0 3px,#2a2a2c 3px 6px)'},{id:'copper',name:'マットカッパー',short:'カッパー',dot:'#b0603a'},{id:'red',name:'レッド',short:'レッド',dot:'#c3121a'}];
const PO=PAINTS.map(p=>({id:'p:'+p.id,name:p.name,short:p.short,dot:p.dot}));
const PANELS=CFG.panels.map(a=>({id:a[0],name:a[1],mats:['PAINT_'+a[0]],panel:1,cur:'body',mesh:[],matte:false}));
const SMALLS=CFG.parts.map(a=>({id:a[0],name:a[1],mats:a[2],std:a[3],only:a[4],cur:'std',mesh:[],matte:false}));
let curYear=CFG.years?CFG.years.find(y=>y.id===CFG.year):null;
const DET=[...PANELS,...SMALLS],DC={};let curPan=null,curDet=SMALLS[0],panMode='all';
const stdOf=d=>(curYear&&curYear.std&&curYear.std[d.id])||d.std;   // 標準の仕上げが年式で違う部品は年式側の名前を使う
const opts=d=>[...(d.std?[{id:'std',name:stdOf(d)[0]+'（標準）',short:stdOf(d)[0],dot:stdOf(d)[1]}]:[]),d.panel?{...BODY,name:'車体全体と同じ',short:'全体と同じ'}:BODY,...FIN,...PO];
function detMat(d,o){
  const id=d.cur;if(id==='std'&&!d.matte)return o.userData.src;
  const k=(id==='std'?o.userData.src.uuid:id)+(d.matte?'|m':'')+(d.panel?'|p':'');if(DC[k])return DC[k];let m;
  if(id==='std'&&o.userData.src.userData.paint)m=paintM(PU,curPaint);else if(id==='std'){const a=o.userData.src;m=P([1,1,1],a.metalness,a.roughness,cc(a.clearcoat||0,a.clearcoatRoughness||0));m.color.copy(a.color)}
  else if(id==='silver')m=P([.80,.81,.82],1,.08);else if(id==='dark')m=P([.105,.108,.115],1,.10);else if(id==='red')m=P([.50,.008,.012],0,.30,cc(1,.04));
  else if(id==='carbon_g'||id==='carbon_m')m=carbon(id==='carbon_g');else if(id==='gloss')m=P([.006,.006,.007],0,.08,cc());else if(id==='satin')m=P([.013,.013,.014],0,.5);else if(id==='copper')m=P([.50,.22,.11],.75,.42);
  else if(id==='body')m=paintM(PU,curPaint);else{const Q=PAINTS.find(p=>'p:'+p.id===id),U=makeU();applyU(U,Q);m=paintM(U,Q)}
  if(d.matte){m.userData.matte=1;matte(m)}return DC[k]=ao(m);
}
function setDet(d,id,mt){if(id)d.cur=id;if(mt!==undefined)d.matte=mt;if(id||mt!==undefined)d.frz=null;d.mesh.forEach(o=>o.material=detMat(d,o));if(d===curDet)markDet($('detRow'),d);if(d===curPan)markDet($('panRow'),d);applyEnvK()}
function markDet(row,d){row.querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===d.cur));row.querySelectorAll('[data-fin]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.fin==='matte')===d.matte))}
const chip=o=>`<button class="chip" data-id="${o.id}" aria-pressed="false"><span class="dot" style="background:${o.dot}"></span><span class="lf">${esc(o.name)}</span><span class="ls">${esc(o.short||o.name)}</span></button>`;
const finB='<button class="chip type" data-fin="std">標準の仕上げ</button><button class="chip type" data-fin="matte">マットPPF</button><span class="sep"></span>';
function fillDet(row,part,d){part.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===(d?d.id:panMode)));if(!d)return;row.innerHTML=finB+opts(d).map(chip).join('');row.scrollLeft=0;markDet(row,d)}
// 塗る範囲。all＝全部 / rest＝色を変えたパネルと部品は今の色のまま残す
function freeze(){const id='p:'+curPaint.id;SMALLS.forEach(d=>{if(d.cur!=='body')return;const m=d.matte;setDet(d,id,m||bodyMatte);d.frz={m}})}
function thaw(){SMALLS.forEach(d=>{if(d.frz)setDet(d,'body',d.frz.m)})}
function paintBody(id){if(panMode==='rest')freeze();else{thaw();PANELS.forEach(d=>setDet(d,'body',false))}setPaint(id)}
function finishBody(on){if(panMode==='rest')freeze();else{thaw();PANELS.forEach(d=>setDet(d,null,d.cur==='body'?false:on))}bodyMatte=on;setPaint(curPaint.id);$('paints').querySelectorAll('[data-fin]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.fin==='matte')===on))}
const partB=L=>L.map(d=>`<button data-p="${d.id}">${esc(d.name)}</button>`).join('');
$('detPart').innerHTML=partB(SMALLS)+'<span class="sep"></span><button data-reset="1">部品をすべて標準に戻す</button>';
$('panPart').innerHTML='<button data-p="all">車体全体</button><button data-p="rest">パーツ以外全体</button>'+partB(PANELS)+'<span class="sep"></span><button data-reset="1">パネルをすべて全体の色に戻す</button>';
const showPan=()=>{$('paints').hidden=!!curPan;$('panRow').hidden=!curPan};
const on=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b)fn(b)});
on('detPart',b=>{if(b.dataset.reset)return SMALLS.forEach(d=>setDet(d,'std',false));curDet=SMALLS.find(d=>d.id===b.dataset.p);fillDet($('detRow'),$('detPart'),curDet)});
on('panPart',b=>{if(b.dataset.reset)return PANELS.forEach(d=>setDet(d,'body',false));curPan=PANELS.find(d=>d.id===b.dataset.p)||null;if(!curPan)panMode=b.dataset.p;fillDet($('panRow'),$('panPart'),curPan);showPan()});
const rowClick=g=>b=>{if(b.dataset.fin)setDet(g(),null,b.dataset.fin==='matte');else if(b.dataset.id)setDet(g(),b.dataset.id)};
on('detRow',rowClick(()=>curDet));on('panRow',rowClick(()=>curPan));
// 純正色は、その年式で選べた色を先に、ほかの年式の色を後に並べる
let ownPaint=false;
function fillPaints(y){const has=p=>!y||!y.colors||y.colors.includes(p.id),A=STOCK.filter(has),B=STOCK.filter(p=>!has(p)),sep='<span class="sep"></span>',lab=s=>`<span class="lab">${s}</span>`,row=$('paints');
  row.innerHTML=finB+lab(y&&y.colors?(CFG.colLab||['この年式の純正色'])[0]:'純正色')+A.map(chip).join('')+(B.length?sep+lab((CFG.colLab||[0,'ほかの年式の純正色'])[1])+B.map(chip).join(''):'')+sep+lab('ラッピング・PPF')+PO.slice(STOCK.length).map(o=>chip({...o,id:o.id.slice(2)})).join('');
  row.scrollLeft=0;row.querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===curPaint.id));row.querySelectorAll('[data-fin]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.fin==='matte')===bodyMatte))}
fillPaints(curYear);
on('paints',b=>{if(b.dataset.fin)finishBody(b.dataset.fin==='matte');else if(b.dataset.id){ownPaint=true;paintBody(b.dataset.id)}});
fillDet($('detRow'),$('detPart'),curDet);fillDet($('panRow'),$('panPart'),null);
// ---------- 年式とホイール ----------
const NODES={},WH={type:null,color:'std'},WCOL=[{id:'std',name:'標準の色',short:'標準',dot:CFG.wheelDot||'#a9acb0'},{id:'silver',name:'シルバー',short:'シルバー',dot:'#c9cbce',c:[.56,.57,.58],m:.9,r:.28},{id:'gun',name:'ガンメタ',short:'ガンメタ',dot:'#3a3d42',c:[.115,.118,.125],m:.9,r:.34},{id:'bronze',name:'ブロンズ',short:'ブロンズ',dot:'#8a6a3c',c:[.42,.30,.14],m:1,r:.32},{id:'black',name:'マットブラック',short:'ブラック',dot:'#141416',c:[.03,.03,.032],m:.3,r:.55},{id:'white',name:'ホワイト',short:'ホワイト',dot:'#e8e8e6',c:[.80,.80,.79],m:0,r:.35}],WM={};
const wheelG=t=>{const w=CFG.wheels.find(w=>w[0]===t);return(w&&w[2])||['wh_'+t]};   // その型で出すグループ。タイヤなどを型どうしで共有する車は CFG.wheels の3つ目に書く
// 選べる装備（CFG.opts）を持つ車では、グループ名の「:」より後ろが印の組（+ でつなぐ）。仕様の印（tags）と選んだ状態の印（show）に全部あれば見せる
const OPTS=CFG.opts||[],OPT={},OWN={},stOf=(k,v)=>OPTS.find(o=>o.id===k).states.find(q=>q.id===v),chosen=()=>OPTS.filter(o=>OPT[o.id]).map(o=>stOf(o.id,OPT[o.id]));let LIFT=0;
const AO2=[];   // 動く部品の位置で陰が変わる面: [ふだんの陰, CFG.ao2 の印があるときの陰]
function showGroups(){const wg=wheelG(WH.type),T=new Set([...((curYear&&curYear.tags)||[]),...chosen().flatMap(q=>q.show)]),has=m=>m.split('+').every(t=>T.has(t));
  for(const g in NODES){const[b,m]=g.split(':');let v=true;if(g.startsWith('wh_'))v=wg.includes(b)&&(!m||has(m));else if(m)v=(!!curYear&&!!curYear.show&&curYear.show.includes(g))||has(m);NODES[g].forEach(o=>o.visible=v)}AO2.forEach(o=>o.geometry.setAttribute('_ao',o.userData.ao2[T.has(CFG.ao2)?1:0]));dirty()}
// 車高の違う仕様: 車輪とブレーキ（axle）はそのまま、ほかを lift だけ持ち上げる。rear は後輪をさらに内へ寄せる量
function seatCar(y){LIFT=y.lift||0;const r=y.rear||0;for(const g in NODES)NODES[g].forEach(o=>{const u=o.userData,p=u.p0=u.p0||o.position.clone();o.position.copy(p);if(!/^(wh_|axle)/.test(g))o.position.y+=LIFT;else if(r&&p.z<0)o.position.x-=Math.sign(p.x)*r})}
function setWheel(t,c){if(t)WH.type=t;if(c)WH.color=c;const W=WCOL.find(w=>w.id===WH.color);
  if(carRoot)carRoot.traverse(o=>{if(!o.isMesh||!o.userData.rim)return;o.material=WH.color==='std'?o.userData.src:(WM[W.id]=WM[W.id]||ao(P(W.c,W.m,W.r,cc(W.id==='black'?0:.5,.08))))});
  showGroups();$('wheelRow').querySelectorAll('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===WH.type));$('wheelRow').querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===WH.color));applyEnvK()}
$('wheelRow').innerHTML=CFG.wheels.map(w=>`<button class="chip type" data-type="${w[0]}">${esc(w[1])}</button>`).join('')+'<span class="sep"></span>'+WCOL.map(chip).join('');
on('wheelRow',b=>b.dataset.type?setWheel(b.dataset.type):setWheel(null,b.dataset.id));
// 年式で仕上げが変わる材質（ライトの内枠・銀の帯・濃いガラスなど）を差し替える
const matOf=n=>n==='PAINT'?(DC.body0=DC.body0||ao(paintM())):mat(n);
function yearMats(y){if(!carRoot)return;const R=Object.assign({},...chosen().map(q=>q.mats||{}),y.mats||{});carRoot.traverse(o=>{const n=o.userData.mn;if(!n||n.startsWith('PAINT'))return;const[b,g]=n.split('#'),q=g&&R[n]?R[n]:R[b]?R[b]+(g&&R[b]!=='PAINT'?'#'+g:''):n,s=matOf(q);if(o.userData.src!==s)o.material=o.userData.src=s});DET.forEach(d=>setDet(d))}
// 時期（era）を持つ車は「時期」と「グレード」の2段で選ぶ。時期を替えたときは、同じグレードがあればそれを、なければその時期の代表（def）を選ぶ
const ERA=CFG.years&&CFG.years.some(y=>y.era)?[...new Set(CFG.years.map(y=>y.era))]:null,inEra=e=>CFG.years.filter(y=>y.era===e),yChip=y=>`<button class="chip" data-id="${y.id}"><span class="dot" style="background:${y.dot}"></span><span class="lf">${esc(y.tab)}</span><span class="ls">${esc(y.short)}</span></button>`;let curEra=null;
const reveal=row=>{const b=row.querySelector('[aria-pressed=true]');if(!b||!row.clientWidth)return;const l=b.offsetLeft-row.offsetLeft,w=row.clientWidth;if(row.offsetParent&&getComputedStyle(row).position!=='static'){const x=b.offsetLeft;if(x<row.scrollLeft+8||x+b.offsetWidth>row.scrollLeft+w-8)row.scrollLeft=x-(w-b.offsetWidth)/2}else if(l<row.scrollLeft||l+b.offsetWidth>row.scrollLeft+w)row.scrollLeft=l-(w-b.offsetWidth)/2};   // 選んだ物が列の外なら見える所へ寄せる
function markYear(y){const yr=$('yearRow'),gr=$('gradeRow');if(!ERA){yr.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===y.id));return}
  if(y.era!==curEra){curEra=y.era;gr.innerHTML=inEra(y.era).map(yChip).join('');gr.scrollLeft=0}
  yr.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.era===y.era));gr.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===y.id));reveal(yr);reveal(gr)}
// ---------- 選べる装備（内装・サンルーフなど）。自分で選んだものは、グレードを替えても、そこにあれば引き継ぐ ----------
let curOpt=null,optMsg='';const optL=(y,k)=>(y&&y.opts&&y.opts[k])||[],RULE=CFG.optRule||[];   // RULE: 同時に選べない組 [[種類,状態],[種類,状態],理由]
function pickOpts(y){OPTS.forEach(o=>{const L=optL(y,o.id);OPT[o.id]=L.includes(OWN[o.id])?OWN[o.id]:L[0]});RULE.forEach(([a,b])=>{if(OPT[a[0]]===a[1]&&OPT[b[0]]===b[1])OPT[b[0]]=optL(y,b[0])[0]});optMsg='';fillOpts()}
function setOpt(k,v){if(!optL(curYear,k).includes(v))return;OPT[k]=OWN[k]=v;optMsg='';
  RULE.forEach(([a,b,why])=>{if(OPT[a[0]]===a[1]&&OPT[b[0]]===b[1]){const o=k===a[0]?b:a;OPT[o[0]]=OWN[o[0]]=optL(curYear,o[0]).find(q=>q!==o[1]);optMsg=why+'「'+stOf(o[0],OPT[o[0]]).name+'」に替えました。'}});
  yearMats(curYear);setWheel();fillOpts();setLamps(lampsOn)}
function fillOpts(){if(!OPTS.length)return;const y=curYear,L=OPTS.filter(o=>optL(y,o.id).length>(o.eq?0:1)&&(o.always||optL(y,o.id).length>1));if(!L.includes(curOpt))curOpt=L[0];const pr=$('optPart'),rw=$('optRow'),px=pr.scrollLeft;
  pr.innerHTML=L.map(o=>`<button data-p="${o.id}" aria-pressed="${o===curOpt}">${esc(o.name)}：${esc(stOf(o.id,OPT[o.id]).short)}</button>`).join('');pr.scrollLeft=px;if(!curOpt)return;
  const A=optL(y,curOpt.id),n=(y.nstd&&y.nstd[curOpt.id])||1,k=A.map(v=>stOf(curOpt.id,v)),same=rw.dataset.k===curOpt.id+A.join();
  if(!same){rw.innerHTML=k.map((q,i)=>chip({...q,name:q.name+(curOpt.eq?i<n?'（標準）':'（注文装備）':'')})).join('');rw.scrollLeft=0;rw.dataset.k=curOpt.id+A.join()}
  rw.querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===OPT[curOpt.id]));$('optNote').textContent=optMsg||stOf(curOpt.id,OPT[curOpt.id]).note||'';reveal(pr);reveal(rw)}
if(OPTS.length){on('optPart',b=>{curOpt=OPTS.find(o=>o.id===b.dataset.p);optMsg='';fillOpts()});on('optRow',b=>setOpt(curOpt.id,b.dataset.id))}
function setYear(id,first){const y=CFG.years.find(y=>y.id===id);curYear=y;markYear(y);
  $('yearNote').innerHTML=`<div><b>${esc(y.name)}</b><p>${esc(y.sum)}</p></div><ul>${y.pts.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;pickOpts(y);yearMats(y);if(carRoot)seatCar(y);if(y.wheel!==WH.type)WH.color='std';setWheel(y.wheel);
  // 自分で選んだ色は、その年式にもあれば（またはラッピングなら）引き継ぐ。なければその年式の代表色にする
  const keep=ownPaint&&(!y.colors||y.colors.includes(curPaint.id)||!STOCK.includes(curPaint));if(y.color&&!keep){ownPaint=false;paintBody(y.color)}fillPaints(y);if(OPTS.length&&carRoot){const see=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};$('detPart').querySelectorAll('[data-p]').forEach(b=>{const d=SMALLS.find(q=>q.id===b.dataset.p);b.disabled=!d.mesh.some(see)});if(!curDet.mesh.some(see))curDet=SMALLS.find(d=>d.mesh.some(see))||curDet}fillDet($('detRow'),$('detPart'),curDet);setLamps(lampsOn);
  if(location.hash!=='#'+id&&!first)try{history.replaceState(null,'','#'+id)}catch(e){}resize()}
if(CFG.years){$('yearRow').innerHTML=ERA?ERA.map(e=>`<button class="chip type" data-era="${esc(e)}"><span class="lf">${esc(e)}</span><span class="ls">${esc((CFG.eras||{})[e]||e)}</span></button>`).join(''):CFG.years.map(yChip).join('');
  on('yearRow',b=>{if(!ERA)return setYear(b.dataset.id);const L=inEra(b.dataset.era);setYear((L.find(y=>y.tab===curYear.tab)||L.find(y=>y.def)||L[0]).id)});if(ERA)on('gradeRow',b=>setYear(b.dataset.id))}
// ---------- 視点 ----------
let fitK=1,cab=null;const spin=$('spin');
const stopSpin=()=>{controls.autoRotate=false;spin.setAttribute('aria-pressed','false')};
function goView(k){leaveCab();const p=CFG.views[k].map(v=>v*fitK);camera.position.set(...p);controls.target.copy(HOME);controls.update()}
// 車内は、座った位置から首を振るように見回す
function look(){const c=Math.cos(cab.pitch);const[x,y0,z]=cab.eye,y=y0+LIFT;camera.position.set(x,y,z);camera.lookAt(x+Math.sin(cab.yaw)*c,y+Math.sin(cab.pitch),z+Math.cos(cab.yaw)*c)}
function goCab(i){const s=CFG.cabin[i];if(!carRoot)return;stopSpin();const [x,y,z]=s.at,[a,b,c]=s.to,d=Math.hypot(a-x,b-y,c-z);cab={i,eye:[x,y,z],yaw:Math.atan2(a-x,c-z),pitch:Math.asin((b-y)/d),fov:s.fov};controls.enabled=false;camera.near=.02;cabL.intensity=1.5*(ENVK<1?.12:1);$('cabRow').hidden=false;$('cabRow').querySelectorAll('[data-i]').forEach((q,j)=>q.setAttribute('aria-pressed',j===i));$('v-cabin').setAttribute('aria-pressed','true');document.body.classList.add('incab');resize()}
function leaveCab(){if(!cab)return;cab=null;controls.enabled=true;camera.near=.1;cabL.intensity=0;$('cabRow').hidden=true;$('cabRow').querySelector('[data-opt]')?.setAttribute('aria-pressed','false');$('v-cabin').setAttribute('aria-pressed','false');document.body.classList.remove('incab','cabopt');resize()}
$('cabRow').innerHTML='<span class="lab">見る場所</span>'+CFG.cabin.map((s,i)=>`<button data-i="${i}">${esc(s.name)}</button>`).join('')+(OPTS.length?'<button data-opt="1" aria-pressed="false">内装を替える</button>':'')+'<button data-out="1">外へ戻る</button>';on('cabRow',b=>{if(b.dataset.opt){b.setAttribute('aria-pressed',document.body.classList.toggle('cabopt'));fillOpts();return resize()}b.dataset.out?goView('front'):goCab(+b.dataset.i)});
['front','side','rear'].forEach(k=>$('v-'+k).onclick=()=>goView(k));$('v-cabin').onclick=()=>cab?goView('front'):goCab(0);
spin.onclick=()=>{leaveCab();controls.autoRotate=!controls.autoRotate;spin.setAttribute('aria-pressed',controls.autoRotate)};
let lampsOn=false;function setLamps(v){lampsOn=v;$('lampB').setAttribute('aria-pressed',v);LAMPS.forEach(([m,a,b])=>m.emissiveIntensity=v?b:a)}$('lampB').onclick=()=>setLamps(!lampsOn);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)stopSpin();
// 操作パネルを一度だけ組み直す（iPhone で最初の表示のまま触ると横スクロールが効かないことがあるため）。横の位置は保つ
function relayer(){document.querySelectorAll('.top,.bottom').forEach(e=>{const L=[...e.querySelectorAll('.row,.tabs,.views')].map(r=>[r,r.scrollLeft]);e.style.display='none';void e.offsetHeight;e.style.display='';L.forEach(([r,x])=>r.scrollLeft=x)})}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>relayer());
// ---------- 読み込み ----------
const bar=$('loadBar'),loadText=$('loadText');
async function getText(u,prog){const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);if(!r.body||!prog)return r.text();const rd=r.body.getReader(),a=[];for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);prog(value.length)}return new TextDecoder().decode(await new Blob(a).arrayBuffer())}
const b64=t=>{const s=atob(t.trim()),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
async function loadModel(){let got=0,txt='';for(const f of CFG.model)txt+=(await getText(f,n=>{got+=n;const k=Math.min(1,got/CFG.bytes);bar.style.width=(k*92).toFixed(1)+'%';loadText.textContent=`モデルを読み込み中… ${(got/1e6).toFixed(1)} / ${(CFG.bytes/1e6).toFixed(1)} MB`})).trim();
  if(!self.DecompressionStream)throw new Error('このブラウザは古いため3Dを表示できません。「レンダー画像」はご覧いただけます。');
  const glb=await new Response(new Blob([b64(txt)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return new Promise((ok,ng)=>new THREE.GLTFLoader().parse(glb,'',ok,ng))}
loadModel().then(g=>{
  const car=g.scene,by={};DET.forEach(d=>d.mats.forEach(m=>by[m]=d));
  car.traverse(o=>{let q=o;while(q&&!q.userData.g)q=q.parent;const G=q?q.userData.g:'base';if(o.userData.g)(NODES[G]=NODES[G]||[]).push(o);if(!o.isMesh)return;
    const ga=o.geometry.attributes;if(ga._ao2){o.userData.ao2=[ga._ao,ga._ao2];o.geometry.deleteAttribute('_ao2');AO2.push(o)}
    const mn=o.material.name,gl=!!GLASS[mn.split('#')[0]];o.material=mn.startsWith('PAINT')?ao(DC.body0=DC.body0||paintM()):mat(mn);o.userData.src=o.material;o.userData.mn=mn;const clr=!gl&&o.material.transparent;o.castShadow=!gl&&!clr;o.receiveShadow=!gl;if(gl)o.renderOrder=2;if(clr)o.renderOrder=1;
    if(CFG.rim.includes(mn)&&G.startsWith('wh_'))o.userData.rim=1;const d=by[mn];if(d&&!(d.only&&!d.only.test(G)))d.mesh.push(o)});
  carRoot=car;scene.add(car);DET.forEach(d=>setDet(d));setPaint(curPaint.id);
  if(CFG.years){const h=location.hash.slice(1);setYear(CFG.years.some(y=>y.id===h)?h:CFG.year,true)}else setWheel(CFG.wheels[0][0]);
  setLamps(lampsOn);applyEnvK();dirty();$('load').hidden=true;relayer();window.__ready=1;
}).catch(e=>{loadText.textContent='読み込みに失敗しました';$('err').textContent=String(e&&e.message||e)});
const cache={},rgbe=new THREE.RGBELoader(),lightsEl=$('lights'),note=$('lightNote');lightsEl.innerHTML=LIGHTS.map(chip).join('');
function setLight(id){const L=LIGHTS.find(l=>l.id===id);if(!L)return;lightsEl.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));note.textContent=L.note;
  const cur=()=>lightsEl.querySelector('[aria-pressed=true]')?.dataset.id===id;
  const apply=t=>{scene.environment=t.env;renderer.toneMappingExposure=(CFG.exp&&CFG.exp[L.id])||L.exp;groundMat.color.set(L.ground);
    if(L.night){scene.background=new THREE.Color(L.night.bg);ENVK=L.night.envK;spot.color.set(L.night.color);spot.intensity=L.night.I;shadow.material.opacity=.35}else{scene.background=t.tex;ENVK=1;scene.backgroundBlurriness=L.blur??.35;scene.backgroundIntensity=L.back??1;spot.intensity=0;shadow.material.opacity=L.sun?.85:1}
    const show=!!(L.bg&&t.bg);dome.visible=catcher.visible=show;ground.visible=!show;if(show){DOME.value=t.bg;scene.background=null}
    sun.visible=!!L.sun;if(L.sun){sun.color.set(L.sun.color);sun.intensity=L.sun.I;sun.position.copy(t.dir).multiplyScalar(12)}spot.visible=!!L.night;setLamps(!!L.lamps);applyEnvK();if(cab)cabL.intensity=1.5*(ENVK<1?.12:1);dirty()};
  if(cache[id])return apply(cache[id]);note.textContent='照明を読み込み中…';
  getText(L.file).then(t=>{const d=rgbe.parse(b64(t).buffer),dir=L.sun?sunDir(d):null;
    if(L.sun){const top=THREE.DataUtils.toHalfFloat(6);for(let i=0;i<d.data.length;i++)if(i%4!==3&&d.data[i]>top)d.data[i]=top}   // 太陽は別の光で再現するので、環境側は上限を付ける
    const tx=new THREE.DataTexture(d.data,d.width,d.height,THREE.RGBAFormat,d.type);Object.assign(tx,{encoding:THREE.LinearEncoding,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false,flipY:true,needsUpdate:true,mapping:THREE.EquirectangularReflectionMapping});
    cache[id]={tex:tx,env:pmrem.fromEquirectangular(tx).texture,dir};
    if(L.bg)new THREE.TextureLoader().load(L.bg,b=>{b.minFilter=THREE.LinearFilter;b.generateMipmaps=false;b.wrapS=THREE.RepeatWrapping;cache[id].bg=b;if(cur())apply(cache[id])});
    if(cur()){apply(cache[id]);note.textContent=L.note}}).catch(()=>{note.textContent='照明の読み込みに失敗しました'})}
on('lights',b=>setLight(b.dataset.id));setLight('sunny');setPaint(curPaint.id);
// ---------- 操作パネル ----------
const TABS=[...(!CFG.years?[]:!ERA?[['yearRow','年式','yearNote']]:ERA.length<2?[['gradeRow','グレード','yearNote']]:[['yearRow','年式・グレード','gradeRow','yearNote']]),...(OPTS.length?[['optPart','内装・装備','optRow','optNote']]:[]),['paints','ボディ','panPart','panRow'],['detRow','部品の色','detPart'],['wheelRow','ホイール'],['lights','照明','lightNote']],tabsEl=$('tabs');
tabsEl.innerHTML=TABS.map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join('');
const openTab=k=>{TABS.forEach(t=>t.forEach((id,i)=>{if(i!==1)$(id).hidden=t[0]!==k}));if(k==='paints')showPan();tabsEl.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k))};
on('tabs',b=>openTab(b.dataset.t));openTab(TABS[0][0]);
const topEl=document.querySelector('.top'),botEl=$('bottomPanel');let first=true;
function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);const a=w/h;camera.aspect=a;
  if(cab){camera.fov=a<1?Math.min(88,cab.fov*1.35):cab.fov;camera.clearViewOffset();camera.updateProjectionMatrix();look();return}
  camera.fov=w<600?40:32;const avail=Math.max(h*.35,h-topEl.offsetHeight-botEl.offsetHeight),k=(a<1.25?Math.min(2.35,1.25/a*1.05):1)*Math.min(1.7,Math.max(1,h/avail*.66));
  if(k!==fitK){camera.position.multiplyScalar(k/fitK);fitK=k}controls.maxDistance=14*fitK;camera.setViewOffset(w,h,0,Math.max(0,Math.round((botEl.offsetHeight-topEl.offsetHeight)/2)),w,h);camera.updateProjectionMatrix();if(first){first=false;goView('front')}}
const pb=$('panel');pb.onclick=()=>{const c=document.body.classList.toggle('collapsed');pb.setAttribute('aria-expanded',!c);pb.querySelector('.lf').textContent=c?'パネルを開く':'パネルを閉じる';pb.querySelector('.ls').textContent=c?'開く':'閉じる';resize()};
// カーソル（ピンチの中点）に向かって拡大縮小
const ray=new THREE.Raycaster(),pl=new THREE.Plane(),tv=new THREE.Vector3(),cv=renderer.domElement;
function zoomAt(cx,cy,s0){
  if(cab){cab.fov=THREE.MathUtils.clamp(cab.fov*s0,16,82);return resize()}
  const r=cv.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1),camera);let p=null;
  if(carRoot){const vis=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true},h=ray.intersectObject(carRoot,true).find(x=>vis(x.object));if(h)p=h.point.clone()}
  if(!p){camera.getWorldDirection(tv);pl.setFromNormalAndCoplanarPoint(tv,controls.target);p=ray.ray.intersectPlane(pl,new THREE.Vector3())||controls.target.clone()}
  const d=camera.position.distanceTo(controls.target),nd=THREE.MathUtils.clamp(d*s0,controls.minDistance*1.01,controls.maxDistance),s=nd/d;if(Math.abs(s-1)<1e-4)return;if(s>1)p.lerp(HOME,.5);
  camera.position.sub(p).multiplyScalar(s).add(p);controls.target.sub(p).multiplyScalar(s).add(p);
  if(s>1&&nd>controls.maxDistance*.6){const o=controls.target.clone();controls.target.lerp(HOME,.25);camera.position.add(controls.target.clone().sub(o))}
  const t=controls.target,k=THREE.MathUtils.clamp;t.set(k(t.x,-2.2,2.2),k(t.y,.1,1.5),k(t.z,-2.8,2.8));controls.update()}
cv.addEventListener('wheel',e=>{e.preventDefault();if(controls.autoRotate)stopSpin();zoomAt(e.clientX,e.clientY,Math.exp(e.deltaY*(e.deltaMode===1?.05:.0015)))},{passive:false});
const pts=new Map();let pinch=0;
cv.addEventListener('pointerdown',e=>{if(controls.autoRotate)stopSpin();pts.set(e.pointerId,[e.clientX,e.clientY]);if(cab)try{cv.setPointerCapture(e.pointerId)}catch(x){}pinch=0});
cv.addEventListener('pointermove',e=>{const q=pts.get(e.pointerId);if(!q)return;const dx=e.clientX-q[0],dy=e.clientY-q[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2){const[a,b]=[...pts.values()],dd=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,pinch/dd);pinch=dd}
  else if(cab&&pts.size===1){const s=cab.fov/50*.0042;cab.yaw+=dx*s;cab.pitch=THREE.MathUtils.clamp(cab.pitch+dy*s,-1.35,1.1);look()}});
for(const n of['pointerup','pointercancel','lostpointercapture'])addEventListener(n,e=>{pts.delete(e.pointerId);pinch=0},true);
// ---------- レンダー画像 ----------
const gal=$('gal'),track=$('track'),shots=$('shots'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,S=CFG.shots;
shots.onclick=()=>{if(!track.childElementCount)track.innerHTML=S.map((a,i)=>`<figure><img src="images/${a[0]}.jpg" alt="${esc(a[1])}" ${i>1?'loading="lazy"':''}><figcaption>${esc(a[1])}（${i+1}/${S.length}）</figcaption></figure>`).join('');gal.hidden=false;track.focus()};
const closeGal=()=>{gal.hidden=true;shots.focus()},step=d=>{const n=Math.max(0,Math.min(S.length-1,Math.round(track.scrollLeft/track.clientWidth)+d));track.scrollTo({left:n*track.clientWidth,behavior:calm?'auto':'smooth'})};
$('g-prev').onclick=()=>step(-1);$('g-next').onclick=()=>step(1);$('g-close').onclick=closeGal;
addEventListener('keydown',e=>{if(gal.hidden)return;if(e.key==='Escape')closeGal();else if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}else if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
// ---------- ボタン列の横移動 ----------
// 指で払ったとき、まず端末の標準スクロールに任せる。始まらなければ（iPhone で最初に開いた直後に起きる）自前で動かす。マウスはドラッグと縦ホイールで動かせる
function dragX(el){
  let x0=0,y0=0,s0=0,t0=0,xl=0,tl=0,v=0,n=0,st=0,raf=0,late=0,block=false;   // st 0=様子見 1=標準に任せる 2=自前で動かす
  const over=()=>el.scrollWidth>el.clientWidth+1,still=()=>Math.abs(el.scrollLeft-s0)<=1;
  const begin=(e,t)=>{cancelAnimationFrame(raf);clearTimeout(late);x0=xl=e.clientX;y0=e.clientY;t0=tl=t;s0=el.scrollLeft;v=0;n=0;st=over()?0:1;block=false};
  const speed=(x,t)=>{const dt=Math.max(1,t-tl);v=.7*(x-xl)/dt+.3*v;xl=x;tl=t};
  const take=x=>{st=2;x0=x;s0=el.scrollLeft;block=true;el.classList.add('dragging')};
  const glide=()=>{if(calm)return;let p=el.scrollLeft,last=performance.now();const f=now=>{const dt=Math.min(40,now-last);last=now;v*=Math.exp(-dt/325);p-=v*dt;el.scrollLeft=p;if(Math.abs(v)>.02&&p>0&&p<el.scrollWidth-el.clientWidth)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  const end=t=>{el.classList.remove('dragging');const own=st===2,quick=st===0&&Math.abs(xl-x0)>14;st=1;if(own){if(t-tl<90)glide()}else if(quick)late=setTimeout(()=>{if(still()){el.scrollLeft=s0-(xl-x0);glide()}},70)};   // 素早く払っただけで標準スクロールが動かなかった場合
  el.addEventListener('touchstart',e=>{if(e.touches.length===1)begin(e.touches[0],e.timeStamp);else st=1},{passive:true});
  el.addEventListener('touchmove',e=>{if(st===1)return;const p=e.touches[0],dx=p.clientX-x0,dy=p.clientY-y0;speed(p.clientX,e.timeStamp);
    if(st===0){n++;if(!still()||(n<4&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx))){st=1;return}if(n<5||Math.abs(dx)<20||e.timeStamp-t0<80)return;take(p.clientX)}
    if(e.cancelable)e.preventDefault();el.scrollLeft=s0-(p.clientX-x0)},{passive:false});
  el.addEventListener('touchend',e=>end(e.timeStamp));el.addEventListener('touchcancel',()=>{el.classList.remove('dragging');st=1});
  el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)begin(e,e.timeStamp)});
  el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!(e.buttons&1)||st===1)return;speed(e.clientX,e.timeStamp);if(st===0){if(Math.abs(e.clientX-x0)<6)return;take(e.clientX);try{el.setPointerCapture(e.pointerId)}catch(x){}}el.scrollLeft=s0-(e.clientX-x0)});
  el.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&st===2)end(e.timeStamp)});
  el.addEventListener('click',e=>{if(block){block=false;e.stopPropagation();e.preventDefault()}},true);   // 払った指を離しただけでは選ばない
  el.addEventListener('wheel',e=>{if(!over()||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;e.preventDefault();cancelAnimationFrame(raf);el.scrollLeft+=e.deltaY*(e.deltaMode===1?24:1)},{passive:false});
}
document.querySelectorAll('.row,.tabs,.views').forEach(dragX);
const ro=new ResizeObserver(resize);[topEl,stage,botEl].forEach(e=>ro.observe(e));resize();
renderer.setAnimationLoop(()=>{if(!gal.hidden)return;if(!cab)controls.update();renderer.render(scene,camera)});
window.__v={setOpt,OPT,goView,goCab,setLight,setPaint,paintBody,setYear:CFG.years?setYear:null,setWheel,setLamps,camera,controls,renderer,scene,openTab,stopSpin,NODES,DET,setDet,THREE};
