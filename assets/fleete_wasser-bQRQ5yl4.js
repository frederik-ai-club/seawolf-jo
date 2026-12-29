import{a as ae,R as O,q as ne,r as ie,k as Re,L as Y,b as V,V as J,S as se,W as X,Z as le,X as Se,Y as oe,$ as ue,e as ee,a0 as ce,a1 as he,C as fe,a2 as Me,a3 as Fe,a4 as me,a5 as de,a6 as Ee,Q as Le,M as De,K as Ae,a7 as He,a8 as Te}from"./index-tvDrcBxg.js";import{f as Q}from"./fleete_maske-Bm350bNs.js";const G=640,A=320,P=12,_=(u,e,r)=>Math.min(r,Math.max(e,u)),ve=(u,e,r)=>{const n=_((r-u)/(e-u),0,1);return n*n*(3-2*n)},pe=u=>()=>{u=u+1831565813|0;let e=Math.imul(u^u>>>15,1|u);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},qe=[[0,1],[.98,.84],[2.05,.55]],re=3;function*Be(u=512,e=3300,r=29){const n=new Uint8Array(u*u*4),a=pe(r),s=u/re;for(let t=0;t<n.length;t+=4)n[t]=178,n[t+1]=138,n[t+2]=255;let i=performance.now();for(let t=0;t<e;t++){!(t&7)&&performance.now()-i>4&&(yield,i=performance.now());const l=255*(1-(t+.5)/e),m=a(),v=m>.78,S=m<.14,x=(v?.075+.045*a():S?.075+.035*a():.05+.04*a())*s,w=(v?.5:S?.075:.3+.1*a())*x,E=a()*6.2832,c=Math.cos(E),p=Math.sin(E),o=a()*u,h=a()*u,d=.62+.38*a(),b=a(),k=255*(b<.42?.58+.2*a():b<.68?.32+.2*a():b<.88?.2*a():.86+.14*a()),R=.1+.2*a(),y=Math.ceil(x*.5)+1,z=x*.5+.5;for(let W=-y;W<=y;W++)for(let F=-y;F<=y;F++){const L=Math.floor(o)+F,g=Math.floor(h)+W,f=L+.5-o,K=g+.5-h,M=f*c+K*p,D=K*c-f*p;let H;if(Math.abs(M)>z||Math.abs(D)>w+.8)continue;if(v){const j=Math.abs(Math.atan2(D,M));let Z=.4;for(const[Ke,We]of qe)Z=Math.max(Z,.4+(We-.4)*(1-Math.abs(j-Ke)/.46));H=Math.min(Math.hypot(M,D)-x*.5*Z,M<0?Math.abs(D)-.35:9)}else{const j=M/x+.5;j<=0||j>=1?H=1:H=Math.abs(D)-w*Math.sin(Math.PI*Math.pow(j,.72))*(1-.18*j)}const q=_(.5-H,0,1);if(q<=0)continue;const B=((g%u+u)%u*u+(L%u+u)%u)*4,ke=_(1.1-Math.abs(D)*1.4,0,1),ze=255*_(d*(1+(D>0?R:-R))*(1-.3*ke),0,1),N=1-q;n[B]=n[B]*N+ze*q,n[B+1]=n[B+1]*N+k*q,n[B+2]=n[B+2]*N+l*q,n[B+3]=255*(q+n[B+3]/255*N)}}return n}const _e=5,Ge=[[3,7,.5],[7,13,.32],[17,23,.2],[41,47,.13],[89,97,.09]];function*Ce(u=256,e=10,r=11){const n=new Uint8Array(u*u*4),a=new Float32Array(u*u),s=pe(r),i=[];let t=performance.now();const l=()=>performance.now()-t>4;for(const[c,p,o]of Ge){const h=Float32Array.from({length:c*p},s),d=new Float32Array(u*u);i.push(d);for(let b=0;b<u;b++){const k=(b+.5)/u*p,R=Math.floor(k),y=k-R,z=y*y*(3-2*y),W=R*c,F=(R+1)%p*c;for(let L=0;L<u;L++){const g=(L+.5)/u*c,f=Math.floor(g),K=g-f,M=K*K*(3-2*K),D=(f+1)%c,H=h[W+f]+(h[W+D]-h[W+f])*M,q=h[F+f]+(h[F+D]-h[F+f])*M;a[b*u+L]+=o*(d[b*u+L]=H+(q-H)*z)}}l()&&(yield,t=performance.now())}const m=_e/e,v=new Float32Array(e*e),S=new Float32Array(e*e),x=new Int32Array(e*e),w=c=>_(Math.round(127.5+85*m*(c-e*Math.round(c/e))),0,255);for(let c=0;c<e*e;c++)v[c]=.08+.84*s(),S[c]=.08+.84*s(),s(),x[c]=c;for(let c=0;c<e;c++)for(let p=0;p<e;p++)s()<.34&&(x[c*e+p]=x[s()<.5?c*e+(p+1)%e:(c+1)%e*e+p]);for(let c=0;c<u;c++){l()&&(yield,t=performance.now());for(let p=0;p<u;p++){const o=c*u+p,h=(p+.5)/u*e+(i[2][o]-.5)*.34+(i[3][o]-.5)*.13,d=(c+.5)/u*e+(i[1][o]-.5)*.3+(i[4][o]-.5)*.1,b=Math.floor(h),k=Math.floor(d);let R=9,y=0,z=0,W=0,F=9;for(let g=-1;g<=1;g++)for(let f=-1;f<=1;f++){const K=(k+g+e)%e*e+(b+f+e)%e,M=b+f+v[K]-h,D=k+g+S[K]-d,H=M*M+D*D;H<R&&(R=H,y=M,z=D,W=K)}const L=x[W];for(let g=-2;g<=2;g++)for(let f=-2;f<=2;f++){const K=(k+g+e)%e*e+(b+f+e)%e;if(x[K]===L)continue;const M=b+f+v[K]-h,D=k+g+S[K]-d,H=M-y,q=D-z,B=((y+M)*H+(z+D)*q)/(2*Math.sqrt(H*H+q*q));B<F&&(F=B)}n[o*4]=w(L%e+.5-(p+.5)/u*e),n[o*4+1]=255*_(F*m/.25,0,1),n[o*4+3]=w(Math.floor(L/e)+.5-(c+.5)/u*e)}}yield;const E=new Uint32Array(2048);for(let c=0;c<a.length;c++)E[a[c]*1600|0]++;for(let c=1;c<2048;c++)E[c]+=E[c-1];for(let c=0;c<a.length;c++)n[c*4+2]=255*E[a[c]*1600|0]/a.length;return n}class Ue{constructor(){const e=(a,s,i)=>{const t=new Re(s,a,a);return t.wrapS=t.wrapT=i,t.magFilter=Y,t.minFilter=Y,t.needsUpdate=!0,t};this.mittel=e(1,new Uint8Array([90,30,0,0]),ie),this.karte=null,this.bahn=[];const r=e(1,new Uint8Array([178,138,255,0]),O),n=e(1,new Uint8Array([128,0,128,128]),O);this.u={uKwDecke:{value:this.mittel},uKwDeckeR:{value:new ae(0,0,0,0)},uKwDeckeW:{value:new ae(0,0,0,0)},uKwLaub:{value:r},uKwEis:{value:n}},this.winter=null,this.neu=e,this.bereit=Promise.all([this._kachel(Be(512),512,"uKwLaub"),this._kachel(Ce(256),256,"uKwEis")])}async _kachel(e,r,n){let a;do a=e.next(),a.done||await new Promise(i=>setTimeout(i));while(!a.done);const s=this.neu(r,a.value,O);return s.minFilter=ne,s.generateMipmaps=!0,s.anisotropy=4,this.u[n].value=s,s}update(e,r,n,a,s,i,t){const l=r.winter?1:0,m=this.u;if(this.winter=this.winter===null?l:this.winter+_(l-this.winter,-e/2,e/2),m.uKwDeckeW.value.set(r.art==="fleet"&&!r.karte?0:1-this.winter,r.art==="fleet"&&!r.karte?0:this.winter,Math.cos(i)*s*.03%re,Math.sin(i)*s*.03%re),r.karte){const v=Math.hypot(n-this.mx,a-this.mz),S=this.F!==r.karte||v>250;S||v>120?this.setze(r.karte,n,a,S):this.lauf&&this._weiter(1)}t&&this.winter>0&&this._merke(n,a)}_merke(e,r){const n=this.bahn,a=n[n.length-1],s=a?Math.hypot(e-a[0],r-a[1]):99;if(s<1.2||(n.push([e,r,s<15]),n.length>700&&(n.splice(0,200),n[0][2]=!1),s>=15||!this.karte))return;let i=0;for(const[l,m]of[[0,0],[4,0],[-4,0],[0,4],[0,-4]]){const v=this._stelle(e+l,r+m);v>=0&&(i=Math.max(i,this.karte.image.data[v+1]))}const t=this._stelle(e,r);i>6&&t>=0&&this.karte.image.data[t+2]<204&&(this._ritze(a,n[n.length-1]),this.karte.needsUpdate=!0)}_stelle(e,r){const n=this.u.uKwDeckeR.value,a=Math.floor((e-n.x)*n.z*A),s=Math.floor((r-n.y)*n.z*A);return a<0||s<0||a>=A||s>=A?-1:(s*A+a)*4}_ritze(e,r){const n=this.karte.image.data,a=this.u.uKwDeckeR.value,s=A/G,i=r[0]-e[0],t=r[1]-e[1],l=i*i+t*t,m=w=>_(Math.floor(w),0,A-1),v=m((Math.max(e[0],r[0])+7-a.x)*s),S=m((Math.max(e[1],r[1])+7-a.y)*s),x=m((Math.min(e[0],r[0])-7-a.x)*s);if(!(Math.max(e[0],r[0])<a.x||Math.max(e[1],r[1])<a.y||Math.min(e[0],r[0])>a.x+G||Math.min(e[1],r[1])>a.y+G))for(let w=m((Math.min(e[1],r[1])-7-a.y)*s);w<=S;w++)for(let E=x;E<=v;E++){const c=a.x+(E+.5)/s-e[0],p=a.y+(w+.5)/s-e[1],o=l?_((c*i+p*t)/l,0,1):0,h=255*(1-Math.hypot(c-o*i,p-o*t)/P),d=(w*A+E)*4+3;h>n[d]&&(n[d]=h)}}breite(e,r){var l;if(!(this.winter>0))return 0;const n=(l=this.karte)==null?void 0:l.image.data;let a=30,s=0,i=0;if(this.u.uKwDeckeR.value.w>.5&&n){const m=this._stelle(e,r);if(m<0)return 0;a=n[m+1],s=n[m+2],i=n[m+3]}const t=a/255*8*this.winter;return t<=.05||(1-s/255)*P<4.4||(1-i/255)*P<1.6?0:t*(1.35+.4*ve(1.2,4,t))+1.6}setze(e,r,n,a=!0){this.F=e,this.mx=Math.round(r/40)*40,this.mz=Math.round(n/40)*40,this.lauf=this._zeichne(e,this.mx,this.mz),this._weiter(a?1e9:1)}_weiter(e){const r=performance.now()+e;for(;this.lauf;)if(this.lauf.next().done)this.lauf=null;else if(performance.now()>=r)return}*_zeichne(e,r,n){const a=r-G/2,s=n-G/2,i=this.blatt??(this.blatt=Object.assign(document.createElement("canvas"),{width:A,height:A})),t=this.stift??(this.stift=i.getContext("2d",{willReadFrequently:!0})),l=A/G,m=G*.72,v=()=>t.getImageData(0,0,1,1);t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.fillStyle="#000",t.fillRect(0,0,A,A),t.setTransform(l,0,0,l,-a*l,-s*l),t.lineCap=t.lineJoin="round";const S=e.netz.kanten.filter(o=>{const h=o.punkte;for(let d=0;d<h.length;d+=2)if(Math.abs(h[d]-r)<m+80&&Math.abs(h[d+1]-n)<m+80)return!0;return!1}),x=(o,h)=>{let d=1e9,b=null;for(const k of S){const R=k.punkte;for(let y=2;y<R.length;y+=2){const z=R[y-2],W=R[y-1],F=R[y]-z,L=R[y+1]-W,g=F*F+L*L,f=g?_(((o-z)*F+(h-W)*L)/g,0,1):0,K=(o-z-f*F)**2+(h-W-f*L)**2;K<d&&(d=K,b=k)}}return{d:Math.sqrt(d),k:b}},w=(o,h,d)=>{t.beginPath(),t.moveTo(o[0],o[1]);for(let b=2;b<o.length;b+=2)t.lineTo(o[b],o[b+1]);t.lineWidth=h,t.strokeStyle=d,t.stroke()};if(this.gradF!==e){this.gradF=e;const o=this.grad=new Map;for(const h of e.netz.kanten)for(const d of[h.a,h.b])o.set(d,(o.get(d)??0)+1)}yield,t.globalCompositeOperation="lighten";let E=0;for(const o of e.uferBei(r,n,m)){if(o.art==="ponton")continue;const h=o.punkte,d=(h.length>>2)*2,{d:b,k}=x(h[d],h[d+1]),R=(k==null?void 0:k.name)??"",y=(k==null?void 0:k.gruppe)??"",z=/teich|parksee|-see$/i.test(R),W=/^(Außen|Binnen)alster/.test(R),F=o.art==="natur"||o.art==="bohlen",L=(y==="elbe"?.05:o.haus?.08:F?o.art==="natur"?.62:.52:.14)*(W?.7:1),g=y==="elbe"?0:z?7.4:W?1.5:y==="stadt"?.5:(F?.95:.6)+3.4*ve(13,26,b);if(w(h,22,`rgb(${Math.round(L*255)},${Math.round(Math.min(g,g>2.4?g-4:9)/8*255)},0)`),g>2.4)for(let f=.5;f<g+1;f++)w(h,2*(7+g-Math.min(f,g)),`rgb(0,${Math.round(Math.min(f,g)/8*255)},0)`);++E%5||(v(),yield)}v(),yield,t.globalCompositeOperation="lighter";const c=(o,h,d,b)=>{t.fillStyle=`rgb(${b},0,0)`,t.beginPath(),t.arc(o,h,d,0,6.2832),t.fill()};E=0;for(let o=0;o<e.baeume.length;o+=3){const h=e.baeume[o],d=e.baeume[o+1];Math.abs(h-r)<340&&Math.abs(d-n)<340&&(c(h,d,7.5,22),c(h,d,5,26),++E%60||(v(),yield))}for(const o of S)if(o.gruppe!=="elbe"){for(const[h,d]of[[o.a,0],[o.b,o.punkte.length-2]])if(this.grad.get(h)===1)for(const b of[16,11,7])c(o.punkte[d],o.punkte[d+1],b,34)}v(),yield,t.globalCompositeOperation="lighten";for(let o=1;o<=P;o++){for(const h of S)w(h.punkte,2*(P-o)+1,`rgb(0,0,${Math.round(255*(o-.5)/P)})`);v(),yield}const p=new Uint8Array(t.getImageData(0,0,A,A).data.buffer);for(let o=3;o<p.length;o+=4)p[o]=0;this.karte?(this.karte.image.data=p,this.karte.needsUpdate=!0):this.karte=this.neu(A,p,ie),this.u.uKwDecke.value=this.karte,this.u.uKwDeckeR.value.set(a,s,1/G,1),this.bahn.forEach((o,h)=>{o[2]&&this._ritze(this.bahn[h-1],o)})}}const je=`
uniform sampler2D uKwDecke, uKwLaub, uKwEis; uniform vec4 uKwDeckeR, uKwDeckeW;    // Ecke x0, z0, 1/Kante, Karte da · Laub, Eis, Drift x, z
vec4 deckeLesen(vec2 p) {
  if (uKwDeckeR.w < 0.5) return textureLod(uKwDecke, vec2(0.5), 0.0);
  vec2 q = (p - uKwDeckeR.xy) * uKwDeckeR.z, r = abs(q - 0.5); return textureLod(uKwDecke, q, 0.0) * (1.0 - smoothstep(0.46, 0.495, max(r.x, r.y)));
}
float eisLos(vec2 z) { uvec2 v = uvec2(ivec2(z)) * uvec2(1597334677u, 3812015801u); return float(((v.x ^ v.y) * 1597334677u) >> 8) / 16777215.0; }      // Zufall je Scholle aus der Nummer ihres Feldes
vec3 blattFarbe(float t) {                                                // braun, orange, gelb, gelbgrün
  vec3 c = mix(vec3(0.105, 0.052, 0.022), vec3(0.36, 0.125, 0.020), smoothstep(0.08, 0.34, t));
  c = mix(c, vec3(0.56, 0.35, 0.042), smoothstep(0.42, 0.66, t)); return mix(c, vec3(0.235, 0.255, 0.045), smoothstep(0.80, 0.95, t));
}
`,be=`
#ifndef FLEET_MASKE
#define FLEET_MASKE
uniform highp sampler2D uFleetMaske; uniform vec4 uFleetRahmen;           // Ecke x0, z0, 1/640, an
bool fleetDa(vec2 xz) { vec2 q = abs((xz - uFleetRahmen.xy) * uFleetRahmen.z - 0.5); return uFleetRahmen.w > 0.5 && max(q.x, q.y) < 0.498; }
// Abstand zur Wasserkante m (−8 … 8, Wasser positiv), Unterseite der Brücke über dem Wasser m (0 = keine), Haus 0 … 1, halbe Breite des Gewässers m
vec4 fleetLesen(vec2 xz) { vec4 k = textureLod(uFleetMaske, (xz - uFleetRahmen.xy) * uFleetRahmen.z, 0.0); return vec4(k.r * 16.0 - 8.0, k.g * 12.75, k.b, k.a * 60.0); }
#endif
`,Xe=Ae+`
#ifndef FLEETE_LICHTFLECKEN
#define FLEETE_LICHTFLECKEN
float fleeteLicht(vec3 ort, float h, float zeit) {                        // zwei feste Größen, nach der Höhe gemischt: Mauern und Unterseiten zeigen dasselbe Netz ohne Streifen
  float hoch = smoothstep(0.3, 4.5, h), a = kaustik((ort.xz + vec2(0.8, 0.6) * ort.y) * 0.62, zeit * 0.60), b = kaustik((ort.zx + vec2(0.8, -0.6) * ort.y) * 0.27 + 3.1, zeit * 0.42 + 1.7);
  return min(mix(a * (0.35 + 0.65 * b), b, hoch), 3.0) * exp(-0.16 * max(h, 0.0)) * smoothstep(0.0, 0.35, h);
}
#endif
`,I=5,Ve=`
precision highp sampler2D;
uniform sampler2D uAlt; uniform vec4 uForm;                               // Punkte, Punktabstand m, Zeitschritt s, Dämpfung 1/s
uniform vec4 uFenster;                                                    // Mitte x, z, Kante m, Rückwurf der Ufer
uniform vec2 uVersatz; uniform float uA[${I}];
uniform vec4 uBoot[4], uRumpf[4]; uniform int uBoote;                     // x, z, cos, sin · halbe Länge, halbe Breite, Tiefgang m, Schub
${be}
layout(location = 0) out vec4 aus;
float ab(vec2 p) { return fleetLesen(p).x; }
void main() {
  vec2 uv = gl_FragCoord.xy / uForm.x, p = uFenster.xy + (uv - 0.5) * uFenster.z, q = uv + uVersatz; float rueck = 1.0;
  if (fleetDa(p)) {
    float d = ab(p);
    if (d < 0.0) {
      if (d < -7.0) { aus = vec4(0.0); return; }
      vec2 g = vec2(ab(p + vec2(1.0, 0.0)) - ab(p - vec2(1.0, 0.0)), ab(p + vec2(0.0, 1.0)) - ab(p - vec2(0.0, 1.0)));
      g *= -2.0 * d / max(length(g), 1e-3); p += g; q += g / uFenster.z; rueck = uFenster.w;
    }
  }
  if (max(abs(q.x - 0.5), abs(q.y - 0.5)) > 0.5) { aus = vec4(0.0); return; }
  vec4 m = textureLod(uAlt, q, 0.0); float A = 0.0, s = 1.0 / uForm.x, w = uForm.y, zaeh = 0.0;
  for (int j = 0; j < ${I}; j++) {
    float l = float(j); vec2 e = vec2(s, 0.0);
    vec2 r = textureLod(uAlt, q + e, l).rg + textureLod(uAlt, q - e, l).rg + textureLod(uAlt, q + e.yx, l).rg + textureLod(uAlt, q - e.yx, l).rg;
    A += uA[j] * (4.0 * (j == 0 ? m.r : textureLod(uAlt, q, l).r) - r.x) / (w * w);
    if (j == 0) zaeh = r.y - 4.0 * m.g;
    s *= 2.0; w *= 2.0;
  }
  float v = (m.g - uForm.z * A + 0.012 * zaeh) * exp(-uForm.z * uForm.w), h = m.b + uForm.z * v, tief = 0.0, wirbel = m.a * exp(-uForm.z * 0.42);
  for (int i = 0; i < 4; i++) {
    if (i >= uBoote) break;
    vec2 o = p - uBoot[i].xy; o = vec2(o.x * uBoot[i].z - o.y * uBoot[i].w, -o.x * uBoot[i].w - o.y * uBoot[i].z);          // voraus, quer
    vec4 R = uRumpf[i]; float x = o.x / R.x, breit = R.y * (1.0 - 0.75 * smoothstep(0.25, 1.0, x)), y = abs(o.y) / max(breit, 0.3);
    tief += R.z * (1.0 - smoothstep(0.62, 1.12, abs(x))) * (1.0 - smoothstep(0.45, 1.25, y));
    vec2 k = vec2(o.x + R.x + 0.5, o.y); wirbel = max(wirbel, R.w * exp(-dot(k * vec2(0.9, 1.5), k * vec2(0.9, 1.5))));
  }
  float rand = 1.0 - smoothstep(0.42, 0.495, max(abs(uv.x - 0.5), abs(uv.y - 0.5))), halt = mix(0.90, 1.0, rand) * rueck;
  v *= halt; h *= halt;
  aus = vec4(h + tief, v, h, wirbel * rand);
}`,Pe=`
uniform highp sampler2D uAlt; uniform vec4 uForm;
layout(location = 0) out vec4 aus;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy), e = ivec2(1, 0), g = ivec2(uForm.x) - 1; vec4 m = texelFetch(uAlt, t, 0);
  #define H(o) texelFetch(uAlt, clamp(t + (o), ivec2(0), g), 0).r
  aus = vec4(m.r, vec2(H(e) - H(-e), H(e.yx) - H(-e.yx)) / (2.0 * uForm.y), m.a);
}`;function Ie(u,e=2.5){const r=[],n=i=>Math.abs(i)<1e-6?1:Math.sin(i)/i;for(let i=90;i>4*u;i*=.9)r.push(2*Math.PI/i);const a=r.map(i=>Array.from({length:I},(t,l)=>{const m=2**l*u,v=i*m/2;return 4*Math.sin(v)**2/m/m*n(v)*(l?n(v)**2:1)/(9.81*i*Math.tanh(i*e))})),s=Array(I).fill(3);for(let i=0;i<700;i++)for(let t=0;t<I;t++){let l=0,m=0;for(const v of a){let S=1;for(let x=0;x<I;x++)x!==t&&(S-=v[x]*s[x]);l+=S*v[t],m+=v[t]*v[t]}s[t]=Math.max(0,l/m)}return s}const U=2.4,$e=`
uniform vec4 uForm; uniform float uZeit;                                  // Punkte, Punktabstand m, Regen 0 … 1, Flocken 0 … 1 · Zeit s
layout(location = 0) out vec4 aus;                                        // Steigung x, z, ihr Quadrat, Weiß
uvec2 streu(uvec2 v) { v = v * 1664525u + 1013904223u; v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= v >> 16u; v.x += v.y * 1664525u; v.y += v.x * 1664525u; return v ^ (v >> 16u); }
vec2 los(ivec2 z, uint n) { return vec2(streu(uvec2(z) * uvec2(7u, 13u) + uvec2(n * 37u + 11u, n * 101u + 5u))) / 4294967295.0; }
vec3 s = vec3(0.0);
// in jeder Zelle ein Tropfen nach dem anderen; der Ring bleibt in seiner Zelle, so genügt eine Zelle je Punkt. weit: größter Halbmesser m
void ringe(vec2 q, int Z, float um, uint art, float weit, float stark) {
  float c = ${U.toFixed(1)} / float(Z); vec2 g = q * float(Z) + um, z = floor(g); ivec2 r = ivec2(mod(z, float(Z))); vec2 h0 = los(r, art); if (h0.x > uForm.z) return;
  float ta = uZeit * (1.2 + 0.9 * h0.y) + h0.x * 17.0, nr = floor(ta), al = ta - nr; vec2 h = los(r, art + 9u + uint(nr));
  float gross = 0.35 + 0.65 * fract(h.x * 7.3 + h.y * 3.1), lam = max(0.013 + 0.010 * al, 2.4 * uForm.y), frei = max(0.0, 1.0 - 2.0 * (weit * gross + lam) / c); vec2 a = (g - z - 0.5 - (h - 0.5) * frei) * c;
  float ab = length(a), x = ab - al * weit * gross, hu = (x + 0.45 * lam) / (0.85 * lam), rest = 1.0 - al;
  s.xy += a / max(ab, 1e-3) * sin(x * 6.2832 / lam) * exp(-hu * hu) * stark * (0.5 + 0.5 * gross) * pow(rest, 1.4) * smoothstep(0.0, 0.07, al);
  float k = max(0.0055, 0.8 * uForm.y); s.z = max(s.z, exp(-ab * ab / (k * k)) * (1.0 - smoothstep(0.03, 0.13, al)) * smoothstep(0.45, 1.0, gross));
}
void flocken(vec2 q, int Z, float um, uint art) {
  float c = ${U.toFixed(1)} / float(Z); vec2 g = q * float(Z) + um, z = floor(g); ivec2 r = ivec2(mod(z, float(Z))); vec2 h0 = los(r, art); if (h0.x > uForm.w) return;
  float ta = uZeit * (0.30 + 0.25 * h0.y) + h0.x * 17.0, nr = floor(ta), al = ta - nr; vec2 h = los(r, art + 9u + uint(nr)); float gr = fract(h.x * 7.3 + h.y * 3.1), R = max((0.0035 + 0.0050 * gr * gr) * (1.0 - 0.55 * al), 0.62 * uForm.y);
  float ab = length((g - z - 0.5 - (h - 0.5) * (1.0 - 2.6 * R / c)) * c); s.z = max(s.z, (0.35 + 0.65 * gr) * (1.0 - smoothstep(0.45 * R, 1.25 * R, ab)) * smoothstep(0.0, 0.02, al) * (1.0 - smoothstep(0.15, 0.80, al)));
}
void main() {
  vec2 q = gl_FragCoord.xy / uForm.x;
  if (uForm.z > 0.0) { ringe(q, 14, 0.0, 1u, 0.050, 0.95); ringe(q, 13, 0.5, 2u, 0.055, 0.95); ringe(q, 8, 0.25, 3u, 0.095, 0.85); ringe(q, 7, 0.75, 4u, 0.105, 0.85); ringe(q, 5, 0.4, 5u, 0.170, 0.70); }
  if (uForm.w > 0.0) { flocken(q, 14, 0.0, 41u); flocken(q, 11, 0.5, 42u); flocken(q, 7, 0.3, 43u); }
  aus = vec4(s.xy, dot(s.xy, s.xy), s.z);
}`,ye=`
uniform vec4 uKwEbene; uniform float uKwHoehe;                            // Ort des Boots x, z, Gefälle x, z · Wasserhöhe dort
uniform sampler2D uKwWelle; uniform vec4 uKwWelleR;                       // Bootswellen: Mitte x, z, 1/Kante, an
uniform vec4 uKwZeit;                                                     // Zeit s, Weg der Böen m, Schwappen an der Wand m, Regen 0 … 1
uniform vec4 uKwHeck;                                                     // Boot x, z, cos, sin (weit weg, wenn keins da ist)
uniform sampler2D uWRausch;
${be}
`,Oe=u=>`
#define FELDER ${u.toFixed(1)}
#include <common>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
attribute vec4 aFeld;                                                     // Ecke x, z, Kantenlänge, Reichweite der Stufe
uniform vec4 uWYacht, uWNah; uniform float uWPegel, uKwHub;                // … Heben des Boots m
varying vec3 vWelt; varying float vDach;                                  // Anteil des Himmels, den eine Brücke nimmt
${ye}
void main() {
  float zelle = aFeld.z / FELDER; vec2 raster = floor(aFeld.xy / zelle + 0.5) + position.xz * FELDER, p = raster * zelle;      // ganze Zahlen mal Feldgröße: Nachbarblöcke treffen sich auf das letzte Bit, sonst blitzt der Himmel durch die Fugen
  float d = distance(cameraPosition, vec3(p.x, uWPegel, p.y));
  vec2 r = p - uWYacht.xy, vs = vec2(r.x * uWYacht.z - r.y * uWYacht.w, -r.x * uWYacht.w - r.y * uWYacht.z);      // Stufen genau wie bei der See (dasselbe Netz)
  float nah = min(d, max(length(vec2(max(abs(vs.x - uWNah.x) - uWNah.y, 0.0), vs.y)) - uWNah.z, 0.0) + uWNah.w), m = clamp((nah / aFeld.w - 0.875) / 0.115, 0.0, 1.0);
  p = (raster - fract(position.xz * FELDER * 0.5) * 2.0 * m) * zelle;
  float fern = zelle * (1.0 + m); vec2 o = p - uKwEbene.xy, q = (p - uKwWelleR.xy) * uKwWelleR.z;
  float h = uKwHoehe + dot(o, uKwEbene.zw) - dot(o, o) / 12756000.0;      // Tangente am Boot und Krümmung der Erde
  float rand = 1.0 - smoothstep(0.40, 0.47, max(abs(q.x), abs(q.y)));
  // am Rumpf liegt die Fläche so hoch wie das Boot selbst: Die Kante zwischen Boot und Wasser (src/boot_tender.js) schneidet sonst durch die Wellen. Das Bild der Wellen macht die Steigung im FS
  vec2 bo = p - uKwHeck.xy; bo = vec2(bo.x * uKwHeck.z - bo.y * uKwHeck.w, bo.x * uKwHeck.w + bo.y * uKwHeck.z); float beim = 1.0 - smoothstep(2.8, 5.5, length(vec2(max(abs(bo.x + 0.8) - 2.6, 0.0), bo.y)));
  h += uKwHub * beim; if (uKwWelleR.w * rand * (1.0 - beim) > 0.0 && fern < 3.0) h += textureLod(uKwWelle, q + 0.5, 0.0).r * uKwWelleR.w * rand * (1.0 - beim) * (1.0 - smoothstep(1.2, 3.0, fern));
  vDach = 0.0;
  if (fleetDa(p)) {
    vec4 k = fleetLesen(p); float n = textureLod(uWRausch, p / 23.0, 0.0).r;
    h += uKwZeit.z * exp(-max(k.x, 0.0) * 0.8) * (sin(uKwZeit.x * 1.9 + n * 21.0) + 0.6 * sin(uKwZeit.x * 3.1 + n * 37.0)) * (1.0 - smoothstep(1.2, 3.0, fern));
    if (d < 260.0) { for (int i = 0; i < 6; i++) { float w = 1.0472 * float(i); vDach += smoothstep(0.02, 0.5, fleetLesen(p + (i < 3 ? 1.6 : 4.2) * vec2(cos(w * 2.0 + 0.4), sin(w * 2.0 + 0.4))).y); } vDach /= 6.0; }
  }
  vWelt = vec3(p.x, h, p.y);
  vec4 mvPosition = viewMatrix * vec4(vWelt, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
  #include <fog_vertex>
}`,Ne=(u,e)=>`
#define GUETE ${u}
#include <common>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
${e}
uniform highp sampler2DArray uWK;                                         // Wellenkacheln der See: Steigung x, z, Summe der Quadrate, Spritzer der Regentropfen
uniform sampler2D uWSchaum, uWSpiegel, uWWeite, uMaske, uKwRegen;
uniform vec4 uRahmen; uniform float uMaskeAn;                             // Wasserkarte des Spiels, außerhalb des Fensters
uniform vec4 uWD[3];                                                      // Lage der Kacheln
uniform mat4 uWSpiegelM; uniform vec4 uWSpiegelD, uWBild;
uniform vec3 uWSonne, uWSonneE, uWHimmelE; uniform vec4 uWKoerper;
#define FEUER 5
uniform vec4 uWFeuer[FEUER]; uniform vec3 uWFeuerF[FEUER]; uniform float uWFeuerZ;
uniform float uKwStaerke;                                                 // Deckkraft beim Überblenden zur See
uniform vec3 uKwNorm;                                                     // bringt die mittlere und die kleine Kachel auf Streuung 1 · Anteil der langen Wellen (offene Alster, Hafen)
uniform vec4 uKwEng, uKwWeit;                                             // Steigung (Streuung): ruhig mittel, ruhig fein, Bö mittel, Bö fein · im engen und im weiten Wasser
uniform vec4 uKwBoe;                                                      // Wind cos, sin, Anteil der Böen eng, weit
uniform vec3 uKwFarbe, uKwKoerper, uKwTrueb;                              // Rückstrahlung des Wassers (Schaum), beim jetzigen Licht, Schwächung je Meter
uniform sampler2D uKwTier; uniform vec4 uKwTierR;                         // Wellen der Vögel: RG Steigung x, z · Mitte x, z, 1/Kante, an
uniform vec4 uKwLampe; uniform vec3 uKwLampeF;                            // Topplicht des Boots: Ort x, y, z, Größe m · Licht (0 = aus)
uniform vec3 uKwHeckF;                                                    // Licht der beiden Scheinwerfer unter dem Heck (0 = aus)
uniform vec2 uKwFall;                                                     // fällt etwas (Regen, Schnee)? · wie weiß die Spritzer oder Flocken sind
uniform vec2 uKwDunkel;                                                   // 0 am Tag … 1 in der Dämmerung, 0 … 1 in der Nacht: das Auge stellt sich ein, nahes Wasser bleibt lesbar statt schwarz
varying vec3 vWelt; varying float vDach;
${ye}
${je}
vec2 lage(vec4 d, vec2 p) { return vec2(d.x * p.x + d.y * p.y, d.x * p.y - d.y * p.x) * d.z + d.w; }
#define SCHRAEG(v) vec2(0.8 * (v).x + 0.6 * (v).y, 0.8 * (v).y - 0.6 * (v).x)
#define GERADE(v) vec2(0.8 * (v).x - 0.6 * (v).y, 0.8 * (v).y + 0.6 * (v).x)
vec2 dreh(vec4 d, vec2 s) { return vec2(d.x * s.x - d.y * s.y, d.y * s.x + d.x * s.y); }
// Eine Lage der Wellenkacheln. Vergrößert kubisch gemittelt: Glitzern und Spiegelbild zeigen sonst die Punkte der Kachel als Rauten
vec4 lies(vec2 q, vec2 dx, vec2 dy, float lage) {
  float n = float(textureSize(uWK, 0).x), l = 0.5 * log2(max(dot(dx, dx), dot(dy, dy)) * n * n + 1e-9), nah = 1.0 - smoothstep(-2.4, -1.4, l); vec4 k = vec4(0.0);
  if (nah < 1.0) k = textureGrad(uWK, vec3(q, lage), dx, dy) * (1.0 - nah);
  if (nah > 0.0) {
    vec2 t = q * n - 0.5, i = floor(t), f = t - i, w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3, a = w0 + w1, b = w2 + w3, u = (i - 0.5 + w1 / a) / n, v = (i + 1.5 + w3 / b) / n;
    k += nah * ((textureLod(uWK, vec3(u, lage), 0.0) * a.x + textureLod(uWK, vec3(v.x, u.y, lage), 0.0) * b.x) * a.y + (textureLod(uWK, vec3(u.x, v.y, lage), 0.0) * a.x + textureLod(uWK, vec3(v, lage), 0.0) * b.x) * b.y);
  }
  return k;
}
vec3 glitzern(vec2 s, float v, vec3 V, vec3 H, float nenner) {            // wie in der See (Cox und Munk)
  vec2 d = -H.xz / H.y - s; float f = 1.0 - max(dot(V, H), 0.0), f2 = f * f;
  return uWSonneE * PI * (0.02 + 0.98 * f2 * f2 * f) * exp(-min(dot(d, d) / v, 60.0)) / (PI * v) / (4.0 * nenner * H.y * H.y * H.y * H.y);
}
vec4 rippel(vec2 q, vec2 dx, vec2 dy, float j) {                          // die kleine Kachel, je Stufe j doppelt so groß und jedes zweite Mal quer gelegt
  float m = 5.3 * exp2(-j); if (mod(j, 2.0) > 0.5) return textureGrad(uWK, vec3(q * m + j * 0.37, 2.0), dx * m, dy * m);
  vec4 k = textureGrad(uWK, vec3(vec2(-q.y, q.x) * m + j * 0.37, 2.0), vec2(-dx.y, dx.x) * m, vec2(-dy.y, dy.x) * m); return vec4(k.y, -k.x, k.zw);
}
vec4 welleWeich(vec2 q, float n) {                                        // kubisch gemittelt: Spiegelbilder zeigen sonst die Punkte der Karte als Knicke
  vec2 t = q * n - 0.5, i = floor(t), f = t - i, w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3, a = w0 + w1, b = w2 + w3;
  vec2 u = (i - 0.5 + w1 / a) / n, v = (i + 1.5 + w3 / b) / n;
  return (textureLod(uKwWelle, u, 0.0) * a.x + textureLod(uKwWelle, vec2(v.x, u.y), 0.0) * b.x) * a.y + (textureLod(uKwWelle, vec2(u.x, v.y), 0.0) * a.x + textureLod(uKwWelle, v, 0.0) * b.x) * b.y;
}
void main() {
  #include <logdepthbuf_fragment>
  vec2 p = vWelt.xz; vec4 K = vec4(8.0, 0.0, 0.0, 60.0);
  if (fleetDa(p)) K = fleetLesen(p);
  else if (uMaskeAn > 0.5) { vec2 q = vec2((-p.x - uRahmen.x) / uRahmen.z, (p.y - uRahmen.y) / uRahmen.w); if (all(greaterThan(q, vec2(0.0))) && all(lessThan(q, vec2(1.0))) && textureLod(uMaske, q, 0.0).r < 0.25) K.x = -8.0; }
  if (K.x < -0.8) discard;                                                // endet 0,8 m hinter der Kante, im Inneren der Mauer
  vec3 zk = cameraPosition - vWelt; float dist = length(zk); vec3 V = zk / dist;
  float vh = max(length(V.xz), 1e-4), tanA = max(V.y, 3e-4) / vh; vec2 vq = V.xz / vh;
  float fuss = uWBild.x * dist, lang = fuss / max(V.y, 0.015), weit = smoothstep(16.0, 55.0, K.w) * smoothstep(0.7, 1.7, K.x), ab = max(K.x, 0.0);      // an der Kante mischt sich in Kanal A die Landseite
  vec2 px = dFdx(p), py = dFdy(p); float punkt = sqrt(fuss * lang);      // ein Bildpunkt auf dem Wasser

  // Wind: matte Flecken, 10 bis 60 m groß, ziehen über das Wasser; im Schutz der Ufer stirbt er
  vec2 pw = vec2(uKwBoe.x * p.x + uKwBoe.y * p.y, uKwBoe.x * p.y - uKwBoe.y * p.x); float lm = log2(max(1e-3, mix(fuss, lang, 0.4)));
  float n1 = textureLod(uWRausch, vec2(pw.x - uKwZeit.y, pw.y) / vec2(157.0, 83.0), max(0.0, lm + 0.7)).r, n2 = textureLod(uWRausch, vec2(pw.x - uKwZeit.y * 1.3, pw.y) / vec2(41.0, 23.0) + 0.37, max(0.0, lm + 2.6)).r;
  float teil = mix(uKwBoe.z, uKwBoe.w, weit), boe = smoothstep(1.0 - teil - 0.13, 1.0 - teil + 0.13, n1 + (n2 - 0.5) * 0.42) * mix(smoothstep(0.2, 3.5, ab), 1.0, weit) * (1.0 - 0.9 * vDach);

  // Bootswellen
  vec4 welle = vec4(0.0); vec2 bq = (p - uKwWelleR.xy) * uKwWelleR.z; float br = uKwWelleR.w * (1.0 - smoothstep(0.40, 0.47, max(abs(bq.x), abs(bq.y))));
  if (br > 0.0) {
    float n = float(textureSize(uKwWelle, 0).x), l = log2(max(1e-3, mix(fuss, lang, 0.5) * uKwWelleR.z * n));
    welle = (l < 0.0 ? welleWeich(bq + 0.5, n) : textureLod(uKwWelle, bq + 0.5, l)) * br;
  }
  if (uKwTierR.w > 0.0) {                                                 // Schwäne und Enten ziehen ihr eigenes kleines V
    vec2 tq = (p - uKwTierR.xy) * uKwTierR.z; float tr = 1.0 - smoothstep(0.42, 0.495, max(abs(tq.x), abs(tq.y)));
    if (tr > 0.0) welle.yz += textureLod(uKwTier, tq + 0.5, max(0.0, log2(max(1e-3, mix(fuss, lang, 0.35) * uKwTierR.z * float(textureSize(uKwTier, 0).x))))).rg * tr;
  }

  // Was auf dem Wasser liegt: im Winter Randeis, nie in der Fahrrinne, im Herbst Laub unter den Bäumen, an den Wänden und in den Ecken
  float laub = 0.0, eis = 0.0, schnee = 0.0, saum = 0.0, korn = 0.5; vec4 blatt = vec4(0.0);
  if (uKwDeckeW.x + uKwDeckeW.y > 0.004) {
    float nl = max(0.0, log2(max(1e-3, lang * 6.9))); vec4 D = deckeLesen(p), n = textureLod(uWRausch, SCHRAEG(p) / 37.0, nl);
    float br = D.g * 8.0 * uKwDeckeW.y, dl = D.r * uKwDeckeW.x;
    if (br > 0.05) {
      // Jede Scholle liegt ganz da oder gar nicht: gefragt wird an ihrer Mitte (E.r und E.a zeigen dorthin), weit weg am Bildpunkt selbst. Zum offenen Wasser hin werden sie kleiner und lockerer
      vec4 E = textureGrad(uKwEis, p / 5.0, px / 5.0, py / 5.0); float w = 0.008 + 0.6 * punkt, grob = smoothstep(0.05, 0.30, punkt); vec2 m = p + (E.ra * 3.0 - 1.5) * (1.0 - grob);
      vec4 M = deckeLesen(m), nm = textureLod(uWRausch, SCHRAEG(m) / 37.0, nl); float bm = M.g * 8.0 * uKwDeckeW.y, los = mix(eisLos(floor(m * 2.0)), 0.5, grob);
      // m bis zum Rand des Eises: im Kanal nur stellenweise, in Teichen fast überall; einzelne Plättchen treiben weiter draußen
      float rand = bm * mix(2.9 * nm.r - 1.55, 2.1 * nm.r - 0.35, smoothstep(1.2, 4.0, bm)) + (nm.b - 0.5) * 0.7 - (fleetDa(m) ? max(fleetLesen(m).x, 0.0) : ab), lose = rand + (los - 0.5) * 1.6 + (1.0 + 0.4 * bm) * smoothstep(0.90, 1.0, los) * smoothstep(-2.6, -0.6, rand);
      // frei bleiben die Fahrrinne (ausgefranst, nie schmaler als 8,6 m), das Boot und der Weg, den es sich gebrochen hat
      vec2 o = m - uKwHeck.xy; o = vec2(o.x * uKwHeck.z - o.y * uKwHeck.w, -o.x * uKwHeck.w - o.y * uKwHeck.z);
      float frei = min((1.0 - M.b) * 12.0 - 5.0 - 2.6 * nm.b - los, min((1.0 - M.a) * 12.0, length(vec2(max(abs(o.x + 3.0) - 5.6, 0.0), o.y))) - 2.0 - 0.7 * los), e = min(lose, frei), fest = smoothstep(1.5, 2.8, e);
      e = min(e, E.g * 0.25 - mix(0.030 + 0.25 * (1.0 - smoothstep(0.0, 0.9, e)), -0.012, fest) + 3.0 * smoothstep(0.75, 0.95, fest));
      eis = smoothstep(-w, w, e); saum = eis * (0.35 + 0.65 * E.b) * (1.0 - smoothstep(0.006 + w, 0.035 + 2.0 * w, e)); saum = max(saum, eis * 0.30 * E.b * (1.0 - smoothstep(0.003 + w, 0.010 + 2.0 * w, E.g * 0.25)));                                  // heller Bruchrand, im festen Eis feine Risse
      schnee = eis * smoothstep(0.43, 0.60, 0.34 * n.g + 0.12 * n.b + 0.26 * E.b + 0.18 * los + 0.09 * fest * smoothstep(0.1, max(br * 0.8, 0.8), rand)); korn = E.b;      // verweht: dazwischen bleibt blankes, dunkles Eis
    }
    if (dl > 0.01) {
      float nah = exp(-ab * (0.5 + 1.8 * n.r)); dl *= (0.10 + 1.25 * nah) * smoothstep(0.28, 0.70, 0.5 * n.g + 0.3 * n.b + 0.2 * n.a + 0.30 * nah) + 0.018; dl *= 1.0 - 0.70 * D.b;
      blatt = textureGrad(uKwLaub, (p - uKwDeckeW.zw) / 3.0 + welle.yz * 0.05, px / 3.0, py / 3.0);
      laub = mix(blatt.a * smoothstep(-0.012, 0.012, dl - blatt.b), 1.0 - exp(-0.84 * dl), smoothstep(0.012, 0.045, punkt));                                   // weit weg nur noch die mittlere Deckung
    }
  }

  // Steigung und die Streuung, die in den Mip-Stufen verschwindet
  #define STREU(k) max((k).z - dot((k).xy, (k).xy), 0.0)
  vec4 rau = mix(uKwEng, uKwWeit, weit); vec2 f = mix(rau.xy, rau.zw, boe) * uKwNorm.xy;
  // hinter der Düse kräuselt es sich lange nach, in Schlieren: rau, wo das Wasser aufquillt, glatt daneben
  float kraus = 0.0; if (welle.a > 0.002) { float sch = textureLod(uWRausch, p / 7.3, max(0.0, lm + 5.1)).g; kraus = min(1.0, 1.25 * sqrt(welle.a) * smoothstep(0.002, 0.03, welle.a)); f = mix(f, vec2(0.034, 0.120) * uKwNorm.xy * (0.22 + 1.0 * smoothstep(0.25, 0.72, 0.65 * sch + 0.35 * n2)), kraus); }
  f.y *= 1.0 - 0.85 * uKwZeit.w;                                          // Regen schlägt das feine Gekräusel nieder
  // Im Kanal kurze Wellen (0,3 bis 3 m), auf offenem Wasser dieselben Kacheln groß; dazwischen beide gemischt
  #define QUER(v) vec2(-(v).y, (v).x)
  #define ROH(d, v) (vec2((d).x * (v).x + (d).y * (v).y, (d).x * (v).y - (d).y * (v).x) * (d).z)
  vec2 q1 = lage(uWD[1], p), q2 = lage(uWD[2], p), x1 = ROH(uWD[1], px), y1 = ROH(uWD[1], py), x2 = ROH(uWD[2], px), y2 = ROH(uWD[2], py), s = vec2(0.0); float v = 2e-6 + 0.0009 * boe * boe * (0.4 + weit), offenesW = weit * uKwNorm.z;
  for (int i = 0; i < 2; i++) {
    float w = i == 0 ? 1.0 - offenesW : offenesW; if (w <= 0.0) continue; vec3 m = i == 0 ? vec3(1.75, 1.27, 1.55) : vec3(0.83, 0.59, 1.0);
    vec4 a = lies(q1 * m.x, x1 * m.x, y1 * m.x, 1.0), b = lies(QUER(q1) * m.y + 0.37, QUER(x1) * m.y, QUER(y1) * m.y, 1.0), c = lies(q2 * m.z, x2 * m.z, y2 * m.z, 2.0);
    s += w * (dreh(uWD[1], a.xy * 0.72 + vec2(b.y, -b.x) * 0.69) * f.x + dreh(uWD[2], c.xy) * f.y); v += w * ((STREU(a) * 0.52 + STREU(b) * 0.48) * f.x * f.x + STREU(c) * f.y * f.y);
  }
  float fein = f.y * max(0.40 * boe, 0.55 * kraus); if (fuss < 0.02 && fein > 0.0) { vec4 c = lies(QUER(q2) * 5.3, QUER(x2) * 5.3, QUER(y2) * 5.3, 2.0); s += fein * (1.0 - smoothstep(0.008, 0.02, fuss)) * dreh(uWD[2], vec2(c.y, -c.x)); }      // ganz nah: die feinsten Rippeln in der Bö und hinter der Düse
  float spritz = 0.0;
  if (uKwFall.x > 0.0) {                                                  // Regenringe in echter Größe oder Flocken, die auf dem Wasser landen
    vec2 rx = px / ${U.toFixed(1)}, ry = py / ${U.toFixed(1)}; vec4 r = textureGrad(uKwRegen, p / ${U.toFixed(1)}, rx, ry), r2 = textureGrad(uKwRegen, SCHRAEG(p) / ${U.toFixed(1)} + 0.41, SCHRAEG(rx), SCHRAEG(ry)); float a = uKwZeit.w * (1.0 - vDach);
    s += (r.xy + GERADE(r2.xy)) * a; v += (STREU(r) + STREU(r2)) * a * a; spritz = max(r.w, r2.w) * (1.0 - vDach);
  }
  s += welle.yz;
  s *= 1.0 - 0.97 * eis; v = mix(v, 2.6e-4, eis);
  float ue = dot(s, vq) - tanA * 0.92; if (ue > 0.0) s -= vq * ue * 1.6;                                            // abgewandte Flächen liegen hinter ihrem Kamm
  float sig = sqrt(0.5 * v + 1e-7); vec2 se = s - vq * (0.5 * v / (tanA + 0.8 * sig)) + uKwEbene.zw;
  vec3 N = normalize(vec3(-se.x, 1.0, -se.y));
  float c = clamp(dot(N, V), 0.0, 1.0), f1 = 1.0 - c, f5 = f1 * f1 * f1 * f1 * f1, Fz = (0.034 * uKwDunkel.x + 0.046 * uKwDunkel.y) * (1.0 - f5), F = mix(0.02, 0.99, f5) + Fz;      // Fz: im Dunkeln angehoben, damit nah am Boot Zeichnung bleibt

  // Himmel, davor das Spiegelbild der Szene
  #define STRAHL(st) reflect(-V, normalize(vec3(-(st).x, 1.0, -(st).y)))
  vec3 R = STRAHL(se); R.y = abs(R.y) + 0.004;
  vec3 spiegel = himmelFarbe(normalize(R), log2(1.3 + 2.9 * sig / uWBild.z)), unten = vec3(0.0); float verdeckt = 0.0;
  #if GUETE > 0
  if (uWSpiegelD.x > 0.0) {
    #define ORT(c) (0.998 - abs(0.998 - (0.002 + abs((c).xy / max((c).w, 0.02) - 0.002))))
    #define KARTE(c, l) textureLod(uWWeite, ORT(c), l).rg
    #define WEITE(k) max(dist * (k).g / max((k).r * cp.w, 1e-7) - dist, 0.02)
    vec3 Rm = R; Rm.y = max(Rm.y, 0.01); vec4 cp = uWSpiegelM * vec4(vWelt, 1.0), cr = uWSpiegelM * vec4(Rm, 0.0); cr.w = max(cr.w, 0.02);
    vec2 w0 = KARTE(cp, 0.0), w1 = KARTE(cp, uWSpiegelD.y - 0.5) + 0.25 * KARTE(cr, uWSpiegelD.y - 0.5) + vec2(1e-5, 2e-2);      // wo nichts steht, liegt alles weit weg (2 km): Lampen vor freiem Himmel
    float t = mix(WEITE(w1), WEITE(w0), smoothstep(0.0, 0.8, w0.g)); w0 = KARTE(cp + cr * t, 0.7);
    t = min(mix(t, WEITE(w0), 0.8 * smoothstep(0.0, 0.8, w0.g)), 6000.0);
    // Streuung als Fußabdruck: längs zur Sicht lang, quer schmal; das macht aus Lampen lange Streifen (die Grafikkarte tastet entlang der langen Seite ab)
    float b = max(sig, 0.0012); vec3 Rl = STRAHL(se + vq * b), Rq = STRAHL(se + vec2(-vq.y, vq.x) * b);
    vec2 o0 = ORT(cp + uWSpiegelM * vec4(Rm * t, 0.0)), dl = (uWSpiegelM * vec4((Rl - R) * t, 0.0)).xy / max((cp + cr * t).w, 0.02), dq = (uWSpiegelM * vec4((Rq - R) * t, 0.0)).xy / max((cp + cr * t).w, 0.02);
    vec2 pixel = 1.35 / vec2(textureSize(uWSpiegel, 0)); dq = normalize(dq + vec2(1e-6, 0.0)) * max(length(dq) * 2.2, pixel.x); float ll = max(length(dl), pixel.y * 0.45); dl = normalize(dl + vec2(0.0, 1e-7)) * ll;
    #define BILD(o, w) textureGrad(uWSpiegel, 0.998 - abs(0.998 - (0.002 + abs(o0 + dl * (o) - 0.002))), dq, dl * (w))
    #if GUETE > 1
    vec4 bild = 0.27 * (BILD(-1.25, 1.5) + BILD(1.25, 1.5)) + 0.46 * BILD(0.0, 1.5);
    #else
    vec4 bild = 0.5 * (BILD(-0.75, 2.2) + BILD(0.75, 2.2));
    #endif
    // wenige steilere Flächen ziehen helle Lichter weit nach unten: ein zweiter, langer Abdruck
    bild = mix(bild, BILD(1.5, 9.0), 0.20);
    verdeckt = clamp(bild.a, 0.0, 1.0); spiegel = spiegel * (1.0 - verdeckt) + bild.rgb;
    // an der Mauer: der gebrochene Strahl trifft die Wand unter Wasser, ihre Farbe steht im Spiegelbild in gleicher Höhe darüber
    if (K.x < 1.4 && dist < 60.0) {
      vec2 e = vec2(0.8, 0.0), g = vec2(fleetLesen(p + e).x - fleetLesen(p - e).x, fleetLesen(p + e.yx).x - fleetLesen(p - e.yx).x); g /= max(length(g), 1e-3);
      vec3 T = refract(-V, N, 0.75); float zu = -dot(T.xz, g);
      if (zu > 0.05) { float l = max(K.x, 0.0) / zu, h = -T.y * l; vec4 w = textureLod(uWSpiegel, ORT(uWSpiegelM * vec4(p.x + T.x * l, uKwHoehe + dot(p - uKwEbene.xy, uKwEbene.zw) + h, p.y + T.z * l, 1.0)), 0.5); unten = w.rgb * vec3(0.52, 0.55, 0.42) * exp(-uKwTrueb * (l + h)); }
    }
  }
  #endif

  // der angehobene Teil geht durch das braune Wasser und verliert das Blau (warme Lichter bleiben, wie sie sind): braunschwarz statt blauschwarz
  float hl = dot(spiegel, vec3(0.2126, 0.7152, 0.0722)); spiegel += (vec3(max(spiegel.r, hl * 1.12), spiegel.g, min(spiegel.b, hl * 0.72)) - spiegel) * Fz / F;

  // Sonnenglitzern
  vec3 H = normalize(V + uWSonne), glanz = vec3(0.0); float nenner = max(V.y, 0.0) + 0.55 * sig + 0.01;
  if (uWSonne.y > -0.02 && uWKoerper.w > 0.0 && H.y > 0.05) {
    // nah und von oben funkelt sie auf Rippeln, die immer ein paar Bildpunkte groß sind (zwei Größen, weich gewechselt); weit weg bleibt es bei der Streuung
    float funk = (1.0 - smoothstep(0.06, 0.25, fuss)) * smoothstep(0.05, 0.35, V.y) * (1.0 - eis), vg = v + mix(6e-5, 1.6e-5, funk); vec2 sg = s, hs = -H.xz / H.y - s;
    if (funk > 0.0 && dot(hs, hs) < 7.5 * vg + 0.003) {
      float lv = max(0.0, log2(fuss / 0.006)), j = floor(lv), t = lv - j, a = 0.017 * funk * uKwNorm.y / sqrt(t * t + (1.0 - t) * (1.0 - t)); vec4 c = rippel(q2, x2, y2, j), d = rippel(q2, x2, y2, j + 1.0);
      sg += dreh(uWD[2], mix(c.xy, d.xy, t)) * a; vg += (STREU(c) * (1.0 - t) * (1.0 - t) + STREU(d) * t * t) * a * a; hs = -H.xz / H.y - sg;
    }
    if (dot(hs, hs) < 7.5 * vg) {
      glanz = min(glitzern(sg, vg, V, H, nenner), vec3(40.0)) * uWKoerper.w * (1.0 - vDach) * smoothstep(-0.02, 0.03, uWSonne.y);
      #if GUETE > 0
      if (uWSpiegelD.x > 0.0) {                                           // steht etwas vor der Sonne? wie in der See
        vec4 cw = uWSpiegelM * vec4(vWelt, 1.0), cs = uWSpiegelM * vec4(uWSonne, 0.0); float davor = 0.0, ts = 9.0;
        for (int i = 0; i < 6; i++) {
          vec4 q = cw + cs * ts; vec2 o = q.xy / max(q.w, 0.02);
          if (q.w > 0.02 && o.x > 0.0 && o.x < 1.0 && o.y > 0.0 && o.y < 1.0) { vec2 k = textureLod(uWWeite, o, 1.0).rg; float dz = k.g / max(k.r * q.w, 1e-7); davor = max(davor, k.g * smoothstep(0.42, 0.60, dz) * (1.0 - smoothstep(1.8, 2.6, dz))); }
          ts *= 2.3;
        }
        glanz *= 1.0 - smoothstep(0.2, 0.7, davor);
      }
      #endif
    }
  }
  if (uWFeuerZ > 0.5) {                                                   // Feuerwerk wie in der See
    float nf = max(V.y, 0.0) + 0.55 * sig + 0.01; vec3 fs = vec3(0.0);
    for (int i = 0; i < FEUER; i++) {
      vec3 zu = uWFeuer[i].xyz - vWelt; float df = max(length(zu), 1.0), wr = uWFeuer[i].w / df; vec3 Hf = normalize(V + zu / df); float hy = max(Hf.y, 0.05), hy2 = hy * hy;
      vec2 d2 = -Hf.xz / hy - s; float vf = v + 0.25 * wr * wr + 1e-4, fr = 1.0 - max(dot(V, Hf), 0.0), fr2 = fr * fr;
      fs += uWFeuerF[i] * wr * wr * (0.02 + 0.98 * fr2 * fr2 * fr) * exp(-min(dot(d2, d2) / vf, 60.0)) / (vf * 4.0 * nf * hy2 * hy2);
    }
    glanz += min(fs, vec3(24.0)) * (1.0 - verdeckt) * (1.0 - 0.9 * vDach);
  }

  // Topplicht des Boots: sein Licht läuft auf den kleinen Wellen nach hinten aus und liegt auf Schaum, Eis und Laub
  vec3 schein = vec3(0.0);
  if (uKwLampeF.x > 0.0) {
    vec3 zu = uKwLampe.xyz - vWelt; float d2 = dot(zu, zu);
    if (d2 < 1600.0) {
      float df = sqrt(d2 + 0.01), wr = uKwLampe.w / df; vec3 E = uKwLampeF * (1.0 - smoothstep(500.0, 1600.0, d2)) / (d2 + 0.12), Hf = normalize(V + zu / df); float hy = max(Hf.y, 0.05), hy2 = hy * hy;
      vec2 a = -Hf.xz / hy - s; float vf = 0.4 * v + 0.25 * wr * wr + 1e-5, fr = 1.0 - max(dot(V, Hf), 0.0), fr2 = fr * fr; schein = E * max(zu.y, 0.0) / df;
      glanz += min(E * 0.12 * (0.02 + 0.98 * fr2 * fr2 * fr) * exp(-min(dot(a, a) / vf, 60.0)) / (vf * 4.0 * nenner * hy2 * hy2), vec3(2.2)) * (1.0 - eis);
    }
  }

  // Scheinwerfer unter dem Heck: das Wasser leuchtet von innen, die Wellen brechen den Schein, Blasen fangen ihn. Das dunkle Wasser verschluckt ihn nach gut einem Meter
  vec3 innen = vec3(0.0);
  if (uKwHeckF.y > 0.0) {
    vec2 o = p - uKwHeck.xy - s * 0.35; o = vec2(o.x * uKwHeck.z - o.y * uKwHeck.w + 2.50, -o.x * uKwHeck.w - o.y * uKwHeck.z); float d2 = dot(o, o);
    if (d2 < 64.0) {
      for (int i = 0; i < 2; i++) { vec2 d = vec2(o.x, o.y + (i == 0 ? -0.46 : 0.46)); float r = length(d * vec2(0.42, 1.0)); innen += (0.30 * exp(-3.0 * r) + 0.006 * exp(-0.9 * r)) * mix(vec3(1.0), vec3(1.6, 1.0, 0.62), min(1.0, 0.45 * r)) * (0.18 + 0.82 * smoothstep(0.35, -0.9, d.x)); }
      innen *= uKwHeckF * (0.55 + 1.0 * kraus) * (1.0 - smoothstep(20.0, 64.0, d2)); schein += innen * 0.8;
    }
  }

  // Wasserkörper: fast nichts kommt zurück; unter Brücken noch weniger
  float hoch = max(uWSonne.y, 0.0), offen = 1.0 - 0.88 * vDach, flanke = clamp(1.0 - mix(7.0, 3.5, weit) * dot(s, uWSonne.xz / max(length(uWSonne.xz), 1e-3)), 0.45, 1.9); vec3 ein = (uWSonneE * hoch * 0.5 + uWHimmelE) * offen * flanke * mix(0.45, 1.0, smoothstep(0.0, 1.6, ab)), licht = (uWSonneE * hoch + uWHimmelE) * offen + schein;
  vec3 koerper = uKwKoerper * ein * (0.85 + 0.35 * V.y) + unten + innen;
  vec3 farbe = koerper * (1.0 - F) + spiegel * F + glanz;

  // Randeis: trüb und glatt, darauf Schnee, der zum Rand hin dünn wird
  if (eis > 0.0) {
    vec3 c = (koerper + licht * vec3(0.050, 0.060, 0.066)) * (1.0 - F) + spiegel * F * 0.9 + licht * 0.20 * saum;
    farbe = mix(farbe, mix(c, licht * vec3(0.80, 0.83, 0.88) * (0.86 + 0.20 * korn), 0.95 * schnee), eis);
  }
  // Laub: nass, matt, mit einem Rest vom Himmel
  if (laub > 0.0) farbe = mix(farbe, ((uWSonneE * hoch * 0.6 + uWHimmelE) * offen + schein) * blattFarbe(blatt.g) * (0.35 + 0.85 * blatt.r) + spiegel * F * 0.35, laub);

  // aufgewühltes Wasser hinter der Düse: wenig Schaum, der schnell zerfällt
  if (welle.a > 0.02) {
    // dieselbe Spitze aus Stegen und Maschen wie im Kielwasser der See, nur kleiner und dünner; darunter Milch aus feinsten Blasen
    float a2 = welle.a * welle.a, wt = mix(0.12, 0.40, smoothstep(0.008, 0.10, punkt)); vec2 g1 = p + welle.yz * 0.10;
    vec4 fa = textureGrad(uWSchaum, g1 / 2.4, px / 2.4, py / 2.4), fb = textureGrad(uWSchaum, SCHRAEG(g1) / 0.93, SCHRAEG(px) / 0.93, SCHRAEG(py) / 0.93); float schwelle = fa.r * 0.62 + fb.r * 0.38, ho = fa.b * 0.6 + fb.b * 0.4;
    farbe = mix(farbe, licht * (uKwFarbe * 2.0 + 0.030), 0.62 * a2);
    farbe = mix(farbe, licht * vec3(0.60, 0.58, 0.52) * (0.60 + 0.55 * ho), 0.66 * smoothstep(schwelle - wt, schwelle + wt, 0.56 * a2) * smoothstep(0.0, 0.10, a2));
  }
  farbe = mix(farbe, 0.85 * licht, spritz * uKwFall.y);
  gl_FragColor = vec4(clamp(farbe, vec3(0.0), vec3(400.0)), uKwStaerke);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,we={kanal:{farbe:[.034,.0212,.0088],dunkel:[.225,.11,.024],trueb:[2.6,3.7,7],eng:[.0085,.0025,.014,.05],weit:[.0135,.007,.024,.06],boen:[.27,.36],schwapp:.007,lang:0},fleet:{farbe:[.06,.052,.037],dunkel:[.19,.118,.04],trueb:[3.6,4.2,5.8],eng:[.0125,.006,.02,.062],weit:[.036,.036,.055,.1],boen:[.28,.5],schwapp:.012,lang:1},weite:{farbe:[.0245,.0235,.0155],dunkel:[.16,.1,.029],trueb:[2.4,2.8,4.6],eng:[.014,.008,.022,.06],weit:[.034,.034,.05,.095],boen:[.3,.5],schwapp:.01,lang:1}},xe={mac:{N:384,kante:100,spiegel:.62,spiegelMax:1900,aniso:16},handy:{N:256,kante:84,spiegel:.56,spiegelMax:1e3,aniso:8},tv:{N:128,kante:70,spiegel:0,spiegelMax:0,aniso:1}},Qe={vor:-2.415,quer:-.541,hoch:1.32,farbe:[1,.84,.62],gross:.05,staerke:.55},te=1/60,ge=15,Ye=[0,.02,.03],C=(u,e,r)=>Math.min(r,Math.max(e,u)),$=(u,e,r)=>{const n=C((r-u)/(e-u),0,1);return n*n*(3-2*n)},T=(u=0,e=0,r=0,n=0)=>new ae(u,e,r,n);class et{constructor(e){this.see=e;const r=e.g;e.renderer;const n=this.masse=xe[e.stufe]??xe.mac;this.eigen={uFleetMaske:Q.uFleetMaske,uFleetRahmen:Q.uFleetRahmen,uKwStaerke:{value:0},uKwNorm:{value:new V(1,1,0)},uKwEng:{value:T()},uKwWeit:{value:T()},uKwBoe:{value:T(1,0,.2,.4)},uKwFarbe:{value:new V},uKwKoerper:{value:new V},uKwTrueb:{value:new V},uKwDunkel:{value:new J},uKwEbene:{value:T()},uKwHoehe:{value:0},uKwZeit:{value:T()},uKwWelle:{value:null},uKwWelleR:{value:T(0,0,1/n.kante,0)},uKwRegen:{value:null},uKwFall:{value:new J},uKwTier:{value:null},uKwTierR:{value:T(0,0,1/32,0)},uKwLampe:{value:T(0,0,0,.12)},uKwLampeF:{value:new V},uKwHeck:{value:T(1e6,1e6,1,0)},uKwHub:{value:0},uKwHeckF:{value:new V},...(this.decke=new Ue).u},this.stoff=new se({name:"Kanalwasser",vertexShader:Oe(16),fragmentShader:Ne(r.glsl,e.himmelGlsl),uniforms:{...e.u,...this.eigen},fog:!0,blending:ue,blendSrc:oe,blendDst:Se,blendSrcAlpha:le,blendDstAlpha:X}),this.netz=new ee(e.netz.geometry,this.stoff),this.netz.name="Kanalwasser",this.netz.frustumCulled=!1,this.netz.raycast=()=>{},this.netz.renderOrder=.5,this.netz.visible=!1,e.gruppe.add(this.netz);const a=()=>new ce(n.N,n.N,{type:he,depthBuffer:!1,generateMipmaps:!0,minFilter:ne,magFilter:Y});this.stand=[a(),a()],this.karte=a(),this.karte.texture.anisotropy=4,this.eigen.uKwWelle.value=this.karte.texture;const s=n.kante/n.N,i={value:T(n.N,s,te,.1)},t=(m,v)=>new se({glslVersion:Te,vertexShader:He,fragmentShader:m,uniforms:v,depthTest:!1,depthWrite:!1});this.wStoff=t(Ve,{uAlt:{value:null},uForm:i,uFenster:{value:T(0,0,n.kante,.93)},uVersatz:{value:new J},uA:{value:Ie(s)},uBoot:{value:Array.from({length:4},()=>T())},uRumpf:{value:Array.from({length:4},()=>T())},uBoote:{value:0},uFleetMaske:Q.uFleetMaske,uFleetRahmen:Q.uFleetRahmen}),this.nStoff=t(Pe,{uAlt:{value:null},uForm:i});const l=e.stufe==="mac"?512:e.stufe==="tv"?192:384;this.regenZiel=new ce(l,l,{type:he,depthBuffer:!1,generateMipmaps:!0,minFilter:ne,magFilter:Y,wrapS:O,wrapT:O,anisotropy:4}),this.eigen.uKwRegen.value=this.regenZiel.texture,this.rStoff=t($e,{uForm:{value:T(l,U/l,0,0)},uZeit:{value:0}}),this.rest=0,this.wach=0,this.mitte=null,this.weg=0,this.jetzt=null,this.klar=new fe,this.bereit=Promise.all([this.vorwaermen(),this.decke.bereit]).then(()=>this)}async vorwaermen(){const e=this.see,r=e.renderer,n=new Me,a=this.netz.visible;n.fog=new Fe(0,1e-4);const s=new ee(e.netz.geometry,this.stoff);s.frustumCulled=!1,n.add(s);const i=[this.wStoff,this.nStoff,this.rStoff].map(t=>{const l=new ee(e.blatt.geometry,t);return l.frustumCulled=!1,l});n.add(...i);try{await r.compileAsync(n,e.blattKamera)}catch{}return this.netz.visible=a,this}soll(e){return this.see.kanalWunsch.staerke>=1?Ye[e]/Math.sqrt(this.see.kacheln[e].varS||1):null}update(e,r,n,a){const s=this.see,i=s.u,t=this.eigen,l=n[0],m=(l==null?void 0:l.x)??r.position.x,v=(l==null?void 0:l.z)??r.position.z;this.staerke=a.staerke;const S=a.staerke>0;if(this.netz.visible=S,!S){this.jetzt=null;return}const x=we[this._art(a,m,v)]??we.kanal,w=this.jetzt??(this.jetzt=structuredClone(x)),E=1-Math.exp(-e/1.6),c=(f,K)=>{for(let M=0;M<f.length;M++)f[M]+=(K[M]-f[M])*E};for(const f of["farbe","dunkel","trueb","eng","weit","boen"])c(w[f],x[f]);w.schwapp+=(x.schwapp-w.schwapp)*E,w.lang+=(x.lang-w.lang)*E,t.uKwFarbe.value.fromArray(w.farbe),t.uKwTrueb.value.fromArray(w.trueb),t.uKwEng.value.fromArray(w.eng),t.uKwWeit.value.fromArray(w.weit);const p=f=>.2126*f.x+.7152*f.y+.0722*f.z,o=p(i.uWHimmelE.value),h=o+p(i.uWSonneE.value)*Math.max(0,i.uWSonne.value.y);t.uKwDunkel.value.set(1-$(.1,.9,h),1-$(.03,.075,o));const d=Math.pow(C(Math.log2(.9/Math.max(.001,h))/3.39,0,1),1.4),b=1+.35*t.uKwDunkel.value.y;t.uKwKoerper.value.fromArray(w.farbe.map((f,K)=>(f+(w.dunkel[K]-f)*d)*b));const k=s.w.regen,R=C(s.w.wind/5.5,.35,1.8);this.weg+=e*(.5+.9*R),t.uKwBoe.value.set(Math.cos(s.psi),Math.sin(s.psi),C(w.boen[0]*(.4+.6*R)+.25*k,0,.9),C(w.boen[1]*(.4+.6*R)+.25*k,0,.9));const y=f=>{const K=s.kacheln[f],M=K.staerke*Math.sqrt(K.varS||0);return M>1e-5?1/M:0};t.uKwNorm.value.set(y(1),y(2),w.lang),t.uKwZeit.value.set(s.zeit%3600,this.weg%1e5,w.schwapp,Math.min(1,k*2)),t.uKwHoehe.value=s.gruppe.position.y,t.uKwEbene.value.set(m,v,-2*m/12756e3,-2*v/12756e3),this.decke.update(e,a,m,v,this.weg,s.psi,!!l),t.uKwStaerke.value=a.staerke,this.stoff.blending=a.staerke<1?me:ue,this.wellen(e,n);const z=s.tierW;z!=null&&z.textur?(t.uKwTier.value=z.textur,t.uKwTierR.value.copy(z.rahmen)):t.uKwTierR.value.w=0;const W=a.lampe===void 0?Qe:a.lampe,F=W&&l?$(.8,.97,t.uKwDunkel.value.x)*(W.staerke??1):0;if(t.uKwLampeF.value.set(0,0,0),F>0){const f=Math.cos(l.kurs),K=Math.sin(l.kurs);t.uKwLampe.value.set(l.x+f*W.vor+K*W.quer,t.uKwHoehe.value+W.hoch,l.z-K*W.vor+f*W.quer,W.gross),t.uKwLampeF.value.fromArray(W.farbe).multiplyScalar(F)}const L=a.heck!==!0||!l?0:i.uWLampe.value.w;t.uKwHeckF.value.set(i.uWLampe.value.x,i.uWLampe.value.y,i.uWLampe.value.z).multiplyScalar(L),l?t.uKwHeck.value.set(l.x,l.z,Math.cos(l.kurs),Math.sin(l.kurs)):t.uKwHeck.value.set(1e6,1e6,1,0),t.uKwHub.value=l?this.hoehe(l.x,l.z):0;const g=k>0?0:C(a.schneefall??(a.winter?.26:0),0,1);if(t.uKwFall.value.set(k+g>0?1:0,k>0?.3*Math.min(1,k*2):.72),k>0||g>0&&(this.halb=!this.halb)){const f=s.renderer,K=f.getRenderTarget(),M=this.rStoff.uniforms;M.uForm.value.z=k,M.uForm.value.w=g,M.uZeit.value=s.zeit%1e3,s.blatt.material=this.rStoff,f.setRenderTarget(this.regenZiel),f.render(s.blattSzene,s.blattKamera),f.setRenderTarget(K)}}wellen(e,r){const n=r[0],a=this.see.renderer,s=this.eigen,i=this.wStoff.uniforms,t=this.masse,l=t.kante/t.N;if(!n){s.uKwWelleR.value.w=0;return}const m=l*16,v=Math.cos(n.kurs),S=Math.sin(n.kurs),x=Math.round((n.x-v*ge)/m)*m,w=Math.round((n.z+S*ge)/m)*m,E=Math.abs(n.v??0);this.wach=E>.25?60:Math.max(0,this.wach-e);const c=a.getRenderTarget(),p=a.autoClear,o=a.getClearAlpha();if(a.getClearColor(this.klar),!this.mitte||Math.hypot(x-this.mitte.x,w-this.mitte.z)>t.kante*.5){a.setClearColor(0,0);for(const d of[...this.stand,this.karte])a.setRenderTarget(d),a.clear(!0,!1,!1);a.setClearColor(this.klar,o),this.mitte={x,z:w},this.rest=0,this.neu=!0,this.vorher=null}this.rest+=e;let h=this.wach>0?Math.min(4,Math.floor(this.rest/te)):0;if(this.rest=h>=4?0:this.rest-h*te,this.wach<=0&&(this.rest=0),h>0){const d=this.vorher??new Map,b=new Map,k=r.filter(y=>Math.hypot(y.x-x,y.z-w)<t.kante*.5).slice(0,4);i.uBoote.value=k.length,a.autoClear=!1;const R=this.see;for(let y=1;y<=h;y++)k.forEach((z,W)=>{const F=d.get(z.id)??z,L=y/h,g=(z.laenge??5.4)/2,f=z.halbeBreite??1.1,K=Math.abs(z.v??0);i.uBoot.value[W].set(F.x+(z.x-F.x)*L,F.z+(z.z-F.z)*L,Math.cos(z.kurs),Math.sin(z.kurs)),i.uRumpf.value[W].set(g,f*.92,(.018+.062*$(.4,3.2,K))*Math.min(1.6,Math.sqrt(g/2.7)),.95*$(.8,4.5,K)),b.set(z.id,{x:z.x,z:z.z})}),i.uFenster.value.x=x,i.uFenster.value.y=w,i.uVersatz.value.set((x-this.mitte.x)/t.kante,(w-this.mitte.z)/t.kante),this.mitte={x,z:w},i.uAlt.value=this.stand[0].texture,R.blatt.material=this.wStoff,a.setRenderTarget(this.stand[1]),a.render(R.blattSzene,R.blattKamera),this.stand.reverse();this.vorher=b,this.nStoff.uniforms.uAlt.value=this.stand[0].texture,R.blatt.material=this.nStoff,a.setRenderTarget(this.karte),a.render(R.blattSzene,R.blattKamera),s.uKwWelleR.value.set(x,w,1/t.kante,1),a.autoClear=p}else this.vorher||(this.vorher=new Map(r.map(d=>[d.id,{x:d.x,z:d.z}])));a.setRenderTarget(c)}lichter(e,r){const n=this.licht??(this.licht=new Map),a=performance.now();r&&!(a<this.lichtBis)&&(this.lichtBis=a+2e3,n.clear(),e.traverse(s=>{if(s.material)for(const i of Array.isArray(s.material)?s.material:[s.material])i.blending===de&&!n.has(i)&&(i.blendSrc=i.premultipliedAlpha?X:oe,i.blendDst=i.blendDstAlpha=X,i.blendSrcAlpha=le,i.blendEquation=Ee,i.blendEquationAlpha=null,n.set(i,i.isPointsMaterial&&!i.toneMapped?new fe:null))}));for(const[s,i]of n)s.blending=r?me:de,i&&(r?(i.copy(s.color),s.color.multiplyScalar(3)):s.color.copy(i))}_art(e,r,n){if(e.art!=="kanal"||!e.karte)return e.art;const a=this.ort??(this.ort={x:1e9,z:1e9,weite:!1});if(Math.hypot(r-a.x,n-a.z)>30){a.x=r,a.z=n;const s=Math.abs(e.karte.abstandUfer(r,n))<39.9?null:e.karte.naechstePosition(r,n);a.weite=!!s&&/^(Außen|Binnen)alster/.test(e.karte.netz.kanten[s.kante].name??"")}return a.weite?"weite":e.art}eisBreite(e,r){return this.staerke>0?this.decke.breite(e,r):0}leeren(){this.mitte=null,this.eigen.uKwWelleR.value.w=0}ebene(e){const r=this.eigen.uKwEbene.value,n=this.eigen.uKwHoehe.value,a=this.spiegelEbene??(this.spiegelEbene={spiegel:new De,schnitt:new Le,y:0,hoch:1}),s=Math.hypot(r.z,1,r.w),i=-r.z/s,t=1/s,l=-r.w/s,m=-(i*r.x+t*n+l*r.y);a.spiegel.set(1-2*i*i,-2*i*t,-2*i*l,-2*m*i,-2*i*t,1-2*t*t,-2*t*l,-2*m*t,-2*i*l,-2*t*l,1-2*l*l,-2*m*l,0,0,0,1),a.schnitt.setComponents(i,t,l,m+.12*t);const v=e.matrixWorld.elements,S=e.projectionMatrix.elements;a.y=n+r.z*(v[12]-r.x)+r.w*(v[14]-r.y);const x=v[1],w=v[5],E=v[9];if(a.hoch=1,w>.15){const c=p=>S[5]*(E-x*(p+S[8])/S[0])/w-S[9];a.hoch=C(.5+.5*Math.max(c(-1),c(1))+.07,.05,1)}return a}hoehe(e,r){const n=this.see.zeit;return .006*Math.sin(1.7*n+.31*e+.22*r)+.004*Math.sin(2.6*n-.44*r+.17*e)}}export{we as KANAL_ARTEN,et as Kanalwasser,Xe as LICHTFLECKEN_GLSL,Ie as gewichte};
