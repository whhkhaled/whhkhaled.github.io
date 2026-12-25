function Z(s,N=34e3,A=.7059,w=.75,D=.9559){const n=s.querySelector("img"),i=document.createElement("canvas");i.className="hlq";const e=i.getContext("webgl2",{premultipliedAlpha:!1,antialias:!1,alpha:!1});if(!e||!n)return;const P=!!e.getExtension("EXT_color_buffer_float"),B=e.getExtension("KHR_parallel_shader_compile"),$=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`,G=(t,c)=>{const r=e.createShader(t);return e.shaderSource(r,c),e.compileShader(r),r},q=t=>{const c=e.createProgram();return e.attachShader(c,G(e.VERTEX_SHADER,$)),e.attachShader(c,G(e.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;out vec4 o;`+t)),e.bindAttribLocation(c,0,"a"),e.linkProgram(c),{p:c,u:null}},m=P?["",""]:["-.5","+.5"],T=q(`uniform sampler2D f;uniform vec2 px,m,pm;uniform float asp;
    float H(vec2 q){return texture(f,q).r${m[0]};}
    void main(){vec4 d=texture(f,v);float h=d.r${m[0]},vel=d.g${m[0]};
    float n=(H(v+vec2(px.x,0.))+H(v-vec2(px.x,0.))+H(v+vec2(0.,px.y))+H(v-vec2(0.,px.y)))*.25;
    vel+=(n-h);vel*=.95;h+=vel;h*=.95;
    vec2 k=vec2(asp,1.);float sp=distance(m*k,pm*k),dd=distance(v*k,m*k),R=.0425;
    if(dd<R&&sp>.0001)h+=cos(dd/R*1.5708)*min(sp,.05)*20.;
    o=vec4(h${m[1]},vel${m[1]},0.,1.);}`),E=q(`uniform sampler2D img,f;uniform vec2 sc,px;uniform float tr,tm,asp;
    vec2 cov(vec2 u){return (u-.5)*sc+.5;}
    float H(vec2 q){return texture(f,q).r${m[0]};}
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
      vec3 p=vec3(q,tm*.25);vec4 n0=nz(p);vec4 n1=n0;vec4 n2=nz(p-n0.xyz/16.*1.2475);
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
      o=vec4(col,1.);}`),h=t=>{if(t.u)return!0;if(B&&!e.getProgramParameter(t.p,B.COMPLETION_STATUS_KHR))return!1;if(!e.getProgramParameter(t.p,e.LINK_STATUS))return t.bad=!0,!1;t.u={};const c=e.getProgramParameter(t.p,e.ACTIVE_UNIFORMS);for(let r=0;r<c;r++){const a=e.getActiveUniform(t.p,r).name;t.u[a]=e.getUniformLocation(t.p,a)}return!0},K=e.createVertexArray();e.bindVertexArray(K);const Y=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,Y),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const C=(t,c)=>{const r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),P?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,c,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,c,0,e.RGBA,e.UNSIGNED_BYTE,null);const a=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),P?e.clearColor(0,0,0,1):e.clearColor(.5,.5,0,1),e.clear(e.COLOR_BUFFER_BIT),{t:r,fb:a}};let v=0,f=0,g=null,l=0,d=null,W=1,O=1;const k=()=>{const t=new Image;t.onload=()=>{d=e.createTexture(),e.bindTexture(e.TEXTURE_2D,d),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),W=t.naturalWidth,O=t.naturalHeight,s.classList.add("lq")},t.src=n.currentSrc||n.src};n.complete&&n.naturalWidth?k():n.addEventListener("load",k,{once:!0}),n.after(i),s.closest(".hero");let L=.5,X=.5,S=.5,I=.5;const j=()=>s.getAnimations&&s.getAnimations().find(t=>t.animationName==="hiFade");let p=0,x=0;const J=performance.now();let u=null;const z=()=>((!u||u.playState==="idle")&&(u=j()),u&&u.currentTime!=null?u.currentTime%N/N:0);let V=!1;const Q=()=>{V||!d||!h(T)||!h(E)||(V=!0,requestAnimationFrame(t=>y(t,!0)))},M=()=>{z()>=A-.01&&!document.hidden?requestAnimationFrame(y):(Q(),setTimeout(M,250))},y=(t,c)=>{const r=z();if(!c&&(r<A-.01||document.hidden)){S=L,I=X,setTimeout(M,250);return}if(c||requestAnimationFrame(y),!d||T.bad||E.bad||!h(T)||!h(E))return;const a=1,U=Math.round(i.clientWidth*a),F=Math.round(i.clientHeight*a);if(!U||!F)return;(U!==p||F!==x)&&(p=i.width=U,x=i.height=F,v=480,f=Math.max(120,Math.round(480*F/U)),g=[C(v,f),C(v,f)],l=0);let H=0;r<w+.03?H=1-Math.min(1,Math.max(0,(r-A)/(w+.03-A))):r>D&&(H=(r-D)/(1-D)),e.useProgram(T.p);const R=T.u;e.bindFramebuffer(e.FRAMEBUFFER,g[1-l].fb),e.viewport(0,0,v,f),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,g[l].t),e.uniform1i(R.f,0),e.uniform2f(R.px,1.6/v,1.6/f),e.uniform2f(R.m,L,X),e.uniform2f(R.pm,S,I),e.uniform1f(R.asp,p/x),e.drawArrays(e.TRIANGLE_STRIP,0,4),l=1-l,S=L,I=X,e.useProgram(E.p);const o=E.u;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,p,x),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.uniform1i(o.img,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,g[l].t),e.uniform1i(o.f,1);const _=p/x,b=W/O;e.uniform2f(o.sc,_>b?1:_/b,_>b?b/_:1),e.uniform2f(o.px,1/v,1/f),e.uniform1f(o.tr,H),e.uniform1f(o.tm,(t-J)/1e3),e.uniform1f(o.asp,_),e.drawArrays(e.TRIANGLE_STRIP,0,4)};M()}export{Z as startHeroLiquid};
