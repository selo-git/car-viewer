// 材質: Blender で作った材質（matlib.py）を three.js に移植したもの。名前で引く
const C=(r,g,b)=>new THREE.Color(r,g,b);
const P=(c,m,ro,o)=>new THREE.MeshPhysicalMaterial({color:C(...c),metalness:m,roughness:ro,...o});
const cc=(k=1,r=.03)=>({clearcoat:k,clearcoatRoughness:r});
// シェーダーへの追加は順番に積み、組み合わせごとに別のプログラムにする
function patch(m,key,fn){
  const u=m.userData;u.fns=[...(u.fns||[]),fn];u.key=(u.key||'')+'|'+key;
  m.onBeforeCompile=sh=>u.fns.forEach(f=>f(sh));m.customProgramCacheKey=()=>u.key;return m;
}
const frag=(sh,at,code)=>{sh.fragmentShader=sh.fragmentShader.replace('#include <'+at+'>','#include <'+at+'>\n'+code)};
const head=(sh,v,f)=>{if(v)sh.vertexShader=v+'\n'+sh.vertexShader;if(f)sh.fragmentShader=f+'\n'+sh.fragmentShader};
const vert=(sh,code)=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+code)};
// 頂点に焼き込んだ遮蔽（AO）を、環境光の拡散と反射に掛ける
function ao(m){
  if(m.userData.ao)return m;m.userData.ao=1;m.side=THREE.DoubleSide;
  return patch(m,'ao',sh=>{head(sh,'attribute float _ao;varying float vAO;','varying float vAO;');vert(sh,'vAO=_ao;');
    frag(sh,'aomap_fragment',`{float sa=clamp(vAO*1.7,0.,1.);reflectedLight.indirectDiffuse*=vAO;reflectedLight.indirectSpecular*=sa;
#ifdef USE_CLEARCOAT
clearcoatSpecular*=sa;
#endif
}`)});
}
const world=m=>m.userData.wp?m:(m.userData.wp=1,patch(m,'wp',sh=>{head(sh,'varying vec3 vWp;',`varying vec3 vWp;
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 bumpN(vec3 n,vec3 vp,float h){vec3 a=dFdx(vp),b=dFdy(vp),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);if(abs(d)<1e-14)return n;vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
float fadeN(vec3 q){return 1.-smoothstep(.35,1.1,length(fwidth(q)));}`);vert(sh,'vWp=(modelMatrix*vec4(transformed,1.)).xyz;')}));
const f=n=>Number(n).toFixed(6);
// 革・シボ・布: 細かい凹凸を計算で足す（遠くではちらつかないように消える）
const grain=(m,sc,h,vary=.12)=>patch(world(m),`g${sc},${h},${vary}`,sh=>frag(sh,'normal_fragment_maps',`{vec3 q=vWp*${f(sc)};float k=fadeN(q);if(k>.01){float a=vn(q),b=vn(q*2.1+7.);normal=bumpN(normal,-vViewPosition,(a*.65+b*.35)*${f(h)}*k);diffuseColor.rgb*=1.+(a-.5)*${f(vary)}*2.*k;}}`));
// 木目の向き: 省略=横, z=前後, c=面の傾きに沿う（前へ行くほど・上へ行くほど進む）
const WAX={z:'vWp.zyx',c:'vec3((vWp.z+vWp.y)*.7071,vWp.x,0.)'};
const wood=(m,a,b,c,ax='')=>patch(world(m),`w${a}${b}${c}${ax}`,sh=>frag(sh,'color_fragment',`{vec3 q=vWp*vec3(9.,60.,60.);vec3 d=vec3(vn(vWp*vec3(65.,430.,430.)*.35),vn(vWp*vec3(60.,400.,400.)*.35+9.),vn(vWp*vec3(60.,400.,400.)*.35+21.));q+=d*2.2;float n=vn(q)*.5+vn(q*2.1)*.27+vn(q*4.3)*.15+vn(q*8.7)*.08;float t=clamp((n-.28)/.44,0.,1.);
vec3 A=vec3(${a.map(f)}),B=vec3(${b.map(f)}),Q=vec3(${c.map(f)});vec3 w=t<.52?mix(A,B,t/.52):mix(B,Q,(t-.52)/.48);vec3 p=vWp*vec3(30.,1500.,1500.);float pk=1.-smoothstep(.4,1.4,length(fwidth(p)));w*=1.-.32*pk*smoothstep(.5,.75,vn(p));diffuseColor.rgb=w;}`.replace(/vWp/g,WAX[ax]||'vWp')));
const uvv=m=>m.userData.uvv?m:(m.userData.uvv=1,patch(m,'uvv',sh=>{head(sh,'varying vec2 vTu;','varying vec2 vTu;');vert(sh,'vTu=uv;')}));
const stitch=m=>patch(uvv(m),'st',sh=>frag(sh,'clipping_planes_fragment','{float a=abs(fract(vTu.y)-.5);if(a>.40||abs(vTu.x)>.46)discard;}'));
// 縫い目2: 実物の寸法の糸（u 1=1.47mm, 1針 4.6mm）。両端の細い丸い粒と黒い針穴。遠くでは1本の線に溶ける
const stitch2=m=>patch(uvv(world(m)),'st2',sh=>{
  frag(sh,'clipping_planes_fragment',`float stY=abs(fract(vTu.y)-.5)*4.6,stX=abs(vTu.x)*1.47,stF=smoothstep(.25,.8,fwidth(vTu.y)),stP=fwidth(vTu.x)*1.47,stR=max(mix(.70*sqrt(max(0.,1.-pow(stY/1.95,3.5))),.60,stF),.5*min(stP,2.));if(stX>stR&&(stF>.5||length(vec2(stX,2.3-stY))>.42))discard;`);
  frag(sh,'color_fragment','if(stX>stR)diffuseColor.rgb*=.12;');
  frag(sh,'normal_fragment_maps','{float k=1.-smoothstep(.15,.7,stP);if(k>.01&&stX<stR)normal=bumpN(normal,-vViewPosition,sqrt(max(0.,stR*stR-stX*stX))*.0008*k);}');});
// 穴あきの板・網: 千鳥の穴。ax='uv' か、面を見る向き（three の軸 x,y,z）。k=長さ1あたりの穴の数, r=穴の半径÷間隔, c=穴の色, h=縁の丸みの深さ
const holes=(m,ax,k,r,c,h=.0004)=>patch(world(ax=='uv'?uvv(m):m),`ho${ax}${k}${r}${c}${h}`,sh=>{
  frag(sh,'color_fragment',`vec2 hoQ=${{uv:'vTu',x:'vWp.zy',y:'vWp.xz',z:'vWp.xy'}[ax]}*${f(k)};const vec2 hoS=vec2(1.,1.7320508);float hoD=min(length((fract(hoQ/hoS)-.5)*hoS),length((fract(hoQ/hoS+.5)-.5)*hoS)),hoW=length(fwidth(hoQ)),hoF=smoothstep(.40,1.,hoW),hoM=smoothstep(${f(r)}-.07-hoW*.4,${f(r)}+.07+hoW*.4,hoD);diffuseColor.rgb=mix(vec3(${c.map(f)}),diffuseColor.rgb,mix(hoM,${f(1-3.6276*r*r)},hoF));`);
  frag(sh,'normal_fragment_maps',`if(hoF<.99)normal=bumpN(normal,-vViewPosition,hoM*${f(h)}*(1.-hoF));`);});
const texl=new THREE.TextureLoader(),TX={};
function tex(u,srgb=true){if(TX[u])return TX[u];const t=texl.load(u);t.flipY=false;if(srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return TX[u]=t}
// 生のUVで敷き詰める絵。k=UV 1 の中で繰り返す回数
const TR={};function texR(u,k,srgb){const q=u+k;if(TR[q])return TR[q];const t=texl.load(u);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(k,k);if(srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return TR[q]=t}
// 銀粉本木目: こげ茶の木地に、木目の溝へ入れた銀粉が細い筋で光る。遠くでは平均の色に溶ける
const silverwood=(m,a,b,g,ax='')=>patch(world(m),`sw${a}${b}${g}${ax}`,sh=>{frag(sh,'color_fragment',`{vec3 d=vec3(vn(vWp*5.),vn(vWp*5.+9.),vn(vWp*5.+21.))*.020;vec3 q=vWp+d;float n1=vn(q*vec3(4.,130.,130.))*.5+vn(q*vec3(8.,290.,290.))*.5;vec3 p1=q*vec3(9.,480.,480.);float k1=1.-smoothstep(.5,1.7,length(fwidth(p1)));float n2=vn(p1);vec3 p2=q*vec3(14.,900.,900.);float k2=1.-smoothstep(.45,1.5,length(fwidth(p2)));float n3=vn(p2)*.65+vn(p2*2.1+5.)*.35;float w=mix(.06,smoothstep(.58,.76,n3),k2)*mix(.3,1.,smoothstep(.34,.64,n1))+.22*k1*smoothstep(.70,.86,n2);n1=mix(n1,n2,.35*k1);vec3 A=vec3(${a.map(f)}),B=vec3(${b.map(f)}),Q=vec3(${g.map(f)});diffuseColor.rgb=mix(mix(A,B,smoothstep(.32,.68,n1)),Q,w*.85);}`.replace(/vWp/g,WAX[ax]||'vWp'))});
const tyre=(m,u='images/tyre.jpg')=>{const t=tex(u,false);t.wrapS=t.wrapT=THREE.RepeatWrapping;return patch(uvv(world(m)),'ty',sh=>{sh.uniforms.uT={value:t};head(sh,'','uniform sampler2D uT;');frag(sh,'normal_fragment_maps','if(vTu.y<1.5){float b=texture2D(uT,vec2(vTu.x,1.-vTu.y)).r;normal=bumpN(normal,-vViewPosition,b*.0017);diffuseColor.rgb+=.0035*smoothstep(.5,.85,b);}else{diffuseColor.rgb*=1.9;roughnessFactor=.9;}')})};
const radiator=m=>patch(world(m),'rad',sh=>frag(sh,'color_fragment','{float s=sin(vWp.y*2600.)+.5*sin(vWp.x*1500.);diffuseColor.rgb=vec3(mix(.002,.022,clamp(s/3.+.5,0.,1.)));}'));
const disc=m=>patch(m,'disc',sh=>{head(sh,'varying float vRr;','varying float vRr;');vert(sh,'vRr=0.;')});
const prism=(m,sc,h)=>patch(world(m),`pr${sc}`,sh=>frag(sh,'normal_fragment_maps',`{vec3 q=vWp*${f(sc)};float k=1.-smoothstep(.5,1.6,length(fwidth(q)));vec3 u=abs(fract(q)-.5);normal=bumpN(normal,-vViewPosition,(u.x+u.y+u.z)*${f(h)}*k);}`));
const pict=(u,em,dim=1,o={})=>new THREE.MeshPhysicalMaterial({map:tex(u),color:C(dim,dim,dim),metalness:0,roughness:.42,emissive:C(1,1,1),emissiveMap:tex(u),emissiveIntensity:em,...o});
// ガラス: 正面は透け、斜めほど映り込む。top=[高さ下,上] で上部の遮光帯
function glassM(op,c,top){
  const m=new THREE.MeshPhysicalMaterial({color:C(...c),metalness:0,roughness:.02,transparent:true,depthWrite:false,premultipliedAlpha:true});
  patch(world(m),'gl'+(top?1:0),sh=>{sh.uniforms.uOp={value:op};head(sh,'','uniform float uOp;');
    frag(sh,'output_fragment',`{float F=.04+.96*pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),5.);float o=uOp;${top?`o=mix(o,.72,smoothstep(${f(top[0])},${f(top[1])},vWp.y));`:''}gl_FragColor.a=o+(1.-o)*F;}`);
    frag(sh,'aomap_fragment','reflectedLight.directSpecular*=.25;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <premultiplied_alpha_fragment>','');
    frag(sh,'normal_fragment_maps','if(dot(normal,vViewPosition)<0.)normal=-normal;')});
  m.userData.glass=1;return m;
}
const GLASS={GLASS_CLEAR:()=>glassM(.12,[.004,.006,.005]),GLASS_FRONT:()=>glassM(.12,[.004,.007,.006],[1.30,1.375]),GLASS_PRIVACY:()=>glassM(.84,[.003,.0035,.0035]),LENS_CLEAR:()=>glassM(.02,[0,0,0]),LENS_SMOKE:()=>glassM(.22,[.004,.004,.0045]),LENS_RIBBED:()=>glassM(.10,[.02,.02,.021]),TAIL_LENS:()=>glassM(.46,[.055,.0012,.001]),LENS_RED:()=>glassM(.55,[.12,.002,.0015]),LENS_AMBER:()=>glassM(.42,[.30,.075,.003]),SCREEN_GLASS:()=>glassM(.03,[0,0,0])};
// 塗装だけ、色味を保つ変換（Khronos PBR Neutral と同じ式）で表示する。k=明るさの倍率。鮮やかな黄色などが白っぽくなるのを防ぐ
const vivid=(m,k)=>patch(m,'vv'+k,sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <tonemapping_fragment>',`#ifdef TONE_MAPPING
{vec3 c=gl_FragColor.rgb*toneMappingExposure*${f(k)};float x=min(c.r,min(c.g,c.b));c-=x<.08?x-6.25*x*x:.04;float p=max(c.r,max(c.g,c.b));if(p>.76){float n=1.-.0576/(p+.24-.76);c*=n/p;c=mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}gl_FragColor.rgb=c;}
#endif`)});
const LAMPS=[];const lamp=(m,off,on)=>{m.emissiveIntensity=off;LAMPS.push([m,off,on]);return m};
const E=(c,e,i,ro=.3,o)=>P(c,0,ro,{emissive:C(...e),emissiveIntensity:i,...o});
const DEF={
 CHROME:()=>P([.80,.81,.82],1,.05),ROOF_MOULD:()=>P([.012,.012,.013],0,.22,cc(.6)),BLACK_GLOSS:()=>P([.0045,.0045,.005],0,.09,cc()),BLACK_SATIN:()=>P([.013,.013,.014],0,.42),BLACK_PLASTIC:()=>grain(P([.018,.018,.019],0,.62),900,.0002),RUBBER:()=>P([.012,.012,.012],0,.66),VOID:()=>P([.002,.002,.002],0,1,{envMapIntensity:0}),UNDERBODY:()=>P([.006,.006,.006],0,.95,{envMapIntensity:.4}),BARE_METAL:()=>P([.45,.45,.46],1,.35),MIRROR:()=>P([.88,.90,.91],1,0),CERAMIC:()=>P([.004,.004,.0045],0,.12,cc(.6)),RADAR:()=>P([.006,.006,.007],0,.10,cc()),RADIATOR:()=>radiator(P([.01,.01,.01],.4,.6)),
 LENS_BALL:()=>lamp(E([.010,.012,.016],[.95,.97,1],0,.03,cc(1,0)),0,5.5),LAMP_CHROME:()=>P([.80,.81,.82],1,.07),LAMP_SILVER:()=>P([.56,.57,.58],1,.24),LAMP_BLACK:()=>P([.012,.012,.013],0,.18,cc(.7)),LAMP_SMOKE:()=>P([.10,.10,.104],1,.17,cc(.6)),LAMP_METAL:()=>P([.55,.55,.55],1,.3),LAMP_BULB:()=>lamp(E([.72,.74,.76],[1,.95,.86],0,.08,cc()),0,6),
 LIGHT_GUIDE:()=>lamp(E([.75,.78,.80],[.93,.97,1],.55,.15,cc()),.55,4.2),LED_CHIP:()=>lamp(E([.75,.62,.28],[1,.95,.86],0,.2),0,3),HEAD_REFLEX:()=>prism(P([.60,.61,.62],1,.14),260,.0012),AMBER_LENS:()=>prism(P([.62,.17,.010],0,.10,cc()),170,.0010),RIB_LENS:()=>prism(P([.62,.63,.64],.75,.14,cc()),150,.0012),
 TAIL_GUIDE:()=>lamp(E([.50,.016,.013],[1,.03,.022],.30,.16,cc()),.30,2.6),TAIL_HOUSING:()=>P([.24,.030,.026],.55,.24,cc(.5)),TAIL_LED:()=>lamp(E([.62,.05,.04],[1,.05,.03],.25,.3),.25,2.6),TAIL_AMBER:()=>E([.45,.14,.01],[1,.42,.03],.16,.1,cc()),REFLEX_SIDE:()=>P([.055,.0035,.0035],.3,.15,cc()),REFLEX_LENS:()=>prism(P([.20,.004,.004],0,.10,cc()),215,.0012),REFLEX_BACK:()=>P([.40,.02,.018],.5,.16,cc()),RED_LENS:()=>P([.20,.008,.006],0,.15,cc()),TAIL_RED:()=>lamp(patch(prism(E([.42,.010,.009],[1,.03,.02],.10,.10,cc()),190,.0011),'tr',()=>{}),.10,2.4),
 EXHAUST_TIP:()=>P([.66,.66,.67],1,.10),EXHAUST_PIPE:()=>P([.16,.15,.14],1,.5),
 RIM:()=>P([.44,.45,.47],1,.17,cc(.8,.02)),RIM_SILVER:()=>P([.50,.51,.52],.92,.27,cc(.7,.03)),CAP_CHROME:()=>P([.75,.76,.77],1,.07),LUG:()=>P([.36,.36,.38],1,.18,cc(.3)),CALIPER:()=>P([.34,.345,.35],.8,.42),DISC_HAT:()=>P([.22,.215,.21],.9,.55),DISC_FACE:()=>P([.40,.395,.385],1,.30),TYRE:()=>tyre(P([.0085,.0086,.0089],0,.68,{envMapIntensity:.6})),TYRE15:()=>tyre(P([.0085,.0086,.0089],0,.68,{envMapIntensity:.6}),'images/tyre15.jpg'),TYRE20:()=>tyre(P([.0085,.0086,.0089],0,.68,{envMapIntensity:.6}),'images/tyre20.jpg'),
 PLATE:()=>new THREE.MeshPhysicalMaterial({map:tex('images/plate.jpg'),roughness:.36}),BOLT:()=>P([.7,.7,.7],1,.25),
 L_SEAT:()=>grain(P(IN.lea,0,.44),620,.00016),L_TRIM:()=>grain(P(IN.trim,0,.50),760,.00012),L_WHEEL:()=>grain(P([.015,.015,.0155],0,.40),800,.0001),L_SHIFT:()=>grain(P([.015,.015,.0155],0,.42),800,.0001),D_SOFT:()=>grain(P(IN.soft,0,.60),700,.00016),P_WHEEL:()=>grain(P([.018,.018,.0185],0,.52),760,.00011),
 P_BLACK:()=>P([.017,.017,.0175],0,.54),SW_BLACK:()=>P([.0175,.0175,.0182],0,.44),GAUGE_HUB:()=>P([.008,.008,.0085],0,.3,cc(.3)),P_LIGHT:()=>P(IN.light,0,.60),HEADLINER:()=>P(IN.roof,0,.95),CARPET:()=>grain(P(IN.carpet,0,1),420,.0005,.35),CARPET_MAT:()=>grain(P(IN.carpet.map(x=>x*1.25),0,1),340,.0005,.35),SHELF:()=>P(IN.carpet.map(x=>x*1.6),0,1),FABRIC:()=>grain(P(IN.fab||[.02,.02,.021],0,.95),520,.0003,.30),FABRIC2:()=>grain(P(IN.fab2||[.035,.035,.037],0,.95),260,.0004,.45),
 SILVER:()=>P([.52,.525,.53],.92,.30,cc(.25,.15)),METAL_PAINT:()=>P([.20,.205,.215],.75,.36,cc(.3,.15)),CHROME_SATIN:()=>P([.72,.72,.73],1,.17),ALU_BALL:()=>P([.70,.705,.71],1,.16),ALU_PEDAL:()=>P([.62,.625,.63],1,.30),LENS_LAMP:()=>P([.74,.74,.71],0,.22,cc(.6)),RED_BTN:()=>P([.42,.012,.010],0,.35,cc(.3)),HMSL:()=>lamp(E([.24,.008,.006],[1,.02,.01],0,.12),0,2.2),BELT:()=>P([.016,.016,.0165],0,.62),GRILLE_BLK:()=>P([.014,.014,.015],0,.55),GRILLE_LIGHT:()=>P(IN.light.map(x=>x*.78),0,.6),STITCH:()=>stitch(P(IN.stitch||[.24,.235,.22],0,.6)),WOOD:()=>wood(P([1,1,1],.1,.34,cc(1,.02)),[.0135,.0036,.0019],[.060,.0148,.0056],[.115,.0345,.0125]),
 CLOCK_FACE:()=>P([.68,.70,.69],.35,.30,cc(.3)),CLOCK_HAND:()=>P([.05,.05,.055],1,.22),NEEDLE:()=>E([.85,.85,.85],[1,.98,.95],.5,.35),NEEDLE_RED:()=>E([.75,.05,.02],[1,.10,.03],.8,.35),
 LABEL:()=>new THREE.MeshPhysicalMaterial({map:tex('images/labels.png'),transparent:true,depthWrite:false,roughness:.45,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,emissive:C(1,1,1),emissiveMap:tex('images/labels.png'),emissiveIntensity:.06})
};
for(const k of['tach','speedo','temp','fuel'])DEF['DIAL_'+k]=()=>pict(`images/${k}.jpg`,.36,.8);
DEF.SCR_INFO=()=>pict('images/info.jpg',.65,.25,{roughness:.12,...cc(.6)});DEF.SCR_NAVI=()=>pict('images/navi.jpg',.52,.20,{roughness:.1,...cc(.8)});
// 座席の織物（UV は長さ[m]×32 で渡す）。grid=升目が互い違いに並ぶ柄、rib=細い横うね。遠くでは平均の色に溶ける
const cloth=(m,kind,lo,hi,c)=>patch(uvv(m),`cl${kind}${lo}${hi}${c}`,sh=>frag(sh,'color_fragment',`{vec2 q=vTu/32.;float w=length(fwidth(q))/${f(c)};float k=1.-smoothstep(.25,.9,w);
${kind==='grid'?`float s=sin(q.x*3.14159/${f(c)})*sin(q.y*3.14159/${f(c)});float m=mix(.5,smoothstep(-.30,.30,s),k);float th=1.-smoothstep(.25,.9,length(fwidth(q))/.0012);diffuseColor.rgb=mix(vec3(${lo.map(f)}),vec3(${hi.map(f)}),m)*(1.+th*.35*(abs(sin((s>0.?q.y:q.x)*3.14159/.00115))-.64));`
:`float r=abs(sin(q.y*3.14159/${f(c)}));diffuseColor.rgb=mix(vec3(${lo.map(f)}),vec3(${hi.map(f)}),mix(.62,smoothstep(.10,.80,r),k));`}}`));
// 車種ごとの追加（config.js の mats / glass / pics）。mats: [色,金属,粗さ,{cc:[強さ,粗さ],grain:[細かさ,深さ,むら],prism:[細かさ,深さ],em:[色,強さ],lamp:[消灯,点灯],stitch:1か2,holes:[向き,1あたりの数,穴の半径÷間隔,穴の色,深さ],cloth:[種類,暗,明,間隔],env:反射の強さ,map:[色の倍率の絵,法線の絵,繰り返し,法線の強さ],label:1（文字の一覧の絵を、色を掛けて貼る）,amap:透ける形の絵,alpha:濃さ,wood:[暗,中,明],silverwood:[地,筋目,銀],axis:木目の向き（'z'=前後, 'c'=面の傾きに沿う。省略=横）}]
// glass: [濃さ,色,[遮光帯の下端,上端]か null,[点灯色,消灯時,点灯時]]
for(const n in CFG.glass||{})GLASS[n]=()=>{const[o,c,top,l]=CFG.glass[n],m=glassM(o,c,top);if(l){m.emissive=C(...l[0]);lamp(m,l[1],l[2])}return m};
for(const n in CFG.mats||{})DEF[n]=()=>{const[c,me,ro,o={}]=CFG.mats[n];let m=P(c,me,ro,{...(o.cc?cc(...o.cc):{}),...(o.em?{emissive:C(...o.em[0]),emissiveIntensity:o.em[1]}:{}),...(o.env!==undefined?{envMapIntensity:o.env}:{}),...(o.spec!==undefined?{specularIntensity:o.spec}:{})});
  if(o.map){const[u,nu,k,z=1]=o.map;m.map=texR(u,k);if(nu){m.normalMap=texR(nu,k);m.normalScale=new THREE.Vector2(z,z)}}if(o.label){m.map=tex('images/labels.png');m.transparent=true;m.depthWrite=false;m.polygonOffset=true;m.polygonOffsetFactor=m.polygonOffsetUnits=-1}if(o.amap){m.alphaMap=tex(o.amap,false);m.transparent=true;m.depthWrite=false}if(o.alpha){m.transparent=true;m.opacity=o.alpha;m.depthWrite=false}if(o.wood)m=wood(m,...o.wood,o.axis);if(o.silverwood)m=silverwood(m,...o.silverwood,o.axis);
  if(o.grain)m=grain(m,...o.grain);if(o.prism)m=prism(m,...o.prism);if(o.stitch)m=o.stitch==2?stitch2(m):stitch(m);if(o.holes)m=holes(m,...o.holes);if(o.cloth)m=cloth(m,...o.cloth);if(o.lamp)m=lamp(m,...o.lamp);return m};
// pics: [絵, 光る部分の絵（省略=同じ絵）, 光の強さ, 絵の明るさ, 粗さ, 金属, つや]
for(const n in CFG.pics||{})DEF[n]=()=>{const[u,e,i,d,r,me=0,k=0]=CFG.pics[n];return new THREE.MeshPhysicalMaterial({map:tex(u),color:C(d,d,d),metalness:me,roughness:r,emissive:C(1,1,1),emissiveMap:tex(e||u),emissiveIntensity:i,...(k?cc(k):{})})};
const MC={};
const mat=q=>{const n=q.split('#')[0];return MC[q]=MC[q]||(GLASS[n]?GLASS[n]():ao((DEF[n]||(()=>{console.warn('材質なし',n);return P([.02,.02,.021],0,.5)}))()))};
