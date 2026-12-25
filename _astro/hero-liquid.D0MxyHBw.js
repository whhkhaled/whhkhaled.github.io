function $(E,S=34e3,U=.7059,M=.75,F=.9559){const o=E.querySelector("img"),n=document.createElement("canvas");n.className="hlq";const e=n.getContext("webgl2",{premultipliedAlpha:!1,antialias:!1,alpha:!1});if(!e||!o)return;const D=!!e.getExtension("EXT_color_buffer_float"),z=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`,N=(r,t)=>{const c=e.createShader(r);return e.shaderSource(c,t),e.compileShader(c),c},w=r=>{const t=e.createProgram();if(e.attachShader(t,N(e.VERTEX_SHADER,z)),e.attachShader(t,N(e.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;out vec4 o;`+r)),e.bindAttribLocation(t,0,"a"),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;const c={},i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;a++){const v=e.getActiveUniform(t,a).name;c[v]=e.getUniformLocation(t,v)}return{p:t,u:c}},f=D?["",""]:["-.5","+.5"],b=w(`uniform sampler2D f;uniform vec2 px,m,pm;uniform float asp;
    float H(vec2 q){return texture(f,q).r${f[0]};}
    void main(){vec4 d=texture(f,v);float h=d.r${f[0]},vel=d.g${f[0]};
    float n=(H(v+vec2(px.x,0.))+H(v-vec2(px.x,0.))+H(v+vec2(0.,px.y))+H(v-vec2(0.,px.y)))*.25;
    vel+=(n-h);vel*=.95;h+=vel;h*=.95;
    vec2 k=vec2(asp,1.);float sp=distance(m*k,pm*k),dd=distance(v*k,m*k),R=.0425;
    if(dd<R&&sp>.0001)h+=cos(dd/R*1.5708)*min(sp,.05)*20.;
    o=vec4(h${f[1]},vel${f[1]},0.,1.);}`),X=w(`uniform sampler2D img,f;uniform vec2 sc,px;uniform float tr,tm,asp;
    vec2 cov(vec2 u){return (u-.5)*sc+.5;}
    float H(vec2 q){return texture(f,q).r${f[0]};}
    vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.+2.*fract(sin(p)*43758.5453);}
    float gn(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
      return mix(mix(mix(dot(h3(i),f),dot(h3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
                 mix(mix(dot(h3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}
    vec4 nz(vec3 p){float e=.08,c=gn(p);return vec4((gn(p+vec3(e,0,0))-c)/e,(gn(p+vec3(0,e,0))-c)/e,(gn(p+vec3(0,0,e))-c)/e,c*1.8);}
    void main(){
      float st=3.6*px.x;
      float l=H(v-vec2(st,0.)),r=H(v+vec2(st,0.)),t=H(v-vec2(0.,st)),b=H(v+vec2(0.,st));
      vec3 N=normalize(vec3((r-l)*7.8,-(b-t)*7.8,-1.));
      vec2 rf=refract(vec3(0,0,1),N,1./1.333).xy*.42*.06;
      vec2 w=vec2(sin(v.y*9.+tm*1.7)+.55*sin(v.y*23.-tm*2.6)+.3*sin((v.x+v.y)*31.+tm*3.1),.6*cos(v.x*7.-tm*1.3)+.35*sin(v.x*19.+tm*2.2))*tr*tr*.05;
      vec2 c0=vec2(.144,.962);float md=max(0.,1.-distance(v,c0)*4.*.19);
      vec2 q=(v-c0)*vec2(asp,1.);float a=.1187;q=mat2(cos(a),-sin(a),sin(a),cos(a))*q*7.136;
      vec3 p=vec3(q,tm*.25);vec4 n0=nz(p);vec4 n1=nz(p-n0.xyz/32.*1.2475);vec4 n2=nz(p-n1.xyz/16.*1.2475);
      float bal=.5+.5*n1.w,nv=pow(clamp(.5+.5*n2.w,0.,1.),2.),val=mix(0.,nv+.2*(1.-nv),bal*md);
      vec2 u=v+rf+w+n0.xy*md*.0025;
      float k=clamp(length(rf)*40.+length(w)*12.,0.,1.);vec2 ca=(rf+w)*.25*k+rf*.2;
      vec3 col=vec3(texture(img,cov(u-ca)).r,mix(texture(img,cov(u)).g,texture(img,cov(u-ca)).g,.3),texture(img,cov(u+ca)).b);
      vec3 L=normalize(vec3(2.,2.,3.)-vec3(v*2.-1.,0.)),V=normalize(vec3(0.,0.,2.)-vec3(v*2.-1.,0.));
      float spec=pow(max(dot(V,reflect(-L,N)),0.),128.)*2.4,dif=max(dot(N,L),0.);
      float shd=mix(1.,dot(N,normalize(vec3(2.,-2.,3.)-vec3(v*2.-1.,0.)))+1.,.21);
      vec3 lc=vec3(0.,.427,.827);float on=clamp(length(vec2(r-l,b-t))*60.,0.,1.);
      col=col-(1.-shd)*lc*on+(dif+spec)*lc*.21*on;
      vec3 cc=vec3(.42,.824,1.)*val;col=mix(col,1.-(1.-col)*(1.-cc),.74);
      o=vec4(col,1.);}`);if(!b||!X)return;const k=e.createVertexArray();e.bindVertexArray(k);const O=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,O),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const y=(r,t)=>{const c=e.createTexture();e.bindTexture(e.TEXTURE_2D,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),D?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,r,t,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA,r,t,0,e.RGBA,e.UNSIGNED_BYTE,null);const i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c,0),D?e.clearColor(0,0,0,1):e.clearColor(.5,.5,0,1),e.clear(e.COLOR_BUFFER_BIT),{t:c,fb:i}};let l=0,u=0,p=null,s=0,_=null,B=1,H=1;const G=()=>{const r=new Image;r.onload=()=>{_=e.createTexture(),e.bindTexture(e.TEXTURE_2D,_),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),B=r.naturalWidth,H=r.naturalHeight,E.classList.add("lq")},r.src=o.currentSrc||o.src};o.complete&&o.naturalWidth?G():o.addEventListener("load",G,{once:!0}),o.after(n);const q=E.closest(".hero");let h=.5,A=.5,L=.5,P=.5;const C=(r,t)=>{const c=n.getBoundingClientRect();c.width&&(h=(r-c.left)/c.width,A=1-(t-c.top)/c.height)};q.addEventListener("pointermove",r=>C(r.clientX,r.clientY),{passive:!0}),q.addEventListener("touchmove",r=>{const t=r.touches[0];t&&C(t.clientX,t.clientY)},{passive:!0});const V=()=>E.getAnimations&&E.getAnimations().find(r=>r.animationName==="hiFade");let T=0,d=0;const Y=performance.now(),W=r=>{requestAnimationFrame(W);const t=V(),c=t&&t.currentTime!=null?t.currentTime%S/S:0;if(c<U-.005||!_||document.hidden){L=h,P=A;return}const i=Math.min(devicePixelRatio||1,1.5),a=Math.round(n.clientWidth*i),v=Math.round(n.clientHeight*i);if(!a||!v)return;(a!==T||v!==d)&&(T=n.width=a,d=n.height=v,l=480,u=Math.max(120,Math.round(480*v/a)),p=[y(l,u),y(l,u)],s=0);let I=0;c<M+.03?I=1-Math.min(1,Math.max(0,(c-U)/(M+.03-U))):c>F&&(I=(c-F)/(1-F)),e.useProgram(b.p);const x=b.u;e.bindFramebuffer(e.FRAMEBUFFER,p[1-s].fb),e.viewport(0,0,l,u),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,p[s].t),e.uniform1i(x.f,0),e.uniform2f(x.px,1.6/l,1.6/u),e.uniform2f(x.m,h,A),e.uniform2f(x.pm,L,P),e.uniform1f(x.asp,T/d),e.drawArrays(e.TRIANGLE_STRIP,0,4),s=1-s,L=h,P=A,e.useProgram(X.p);const m=X.u;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,T,d),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,_),e.uniform1i(m.img,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,p[s].t),e.uniform1i(m.f,1);const R=T/d,g=B/H;e.uniform2f(m.sc,R>g?1:R/g,R>g?g/R:1),e.uniform2f(m.px,1/l,1/u),e.uniform1f(m.tr,I),e.uniform1f(m.tm,(r-Y)/1e3),e.uniform1f(m.asp,R),e.drawArrays(e.TRIANGLE_STRIP,0,4)};requestAnimationFrame(W)}export{$ as startHeroLiquid};
