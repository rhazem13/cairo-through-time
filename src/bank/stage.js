/** Puts painted layers together and gives them a river: everything above the waterline is mirrored in moving water. */
const VS = `#version 300 es
in vec2 a; out vec2 v; uniform vec4 r; void main(){ v=a; gl_Position=vec4(r.xy+a*r.zw,0.,1.); }`;
const LAYER = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D t; uniform float f; void main(){ o=texture(t,vec2(v.x,1.-v.y))*f; }`;
const RIVER = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D t0,t1,b0,b1; uniform vec2 size,sun0,sun1,cut; uniform float line,time; uniform vec3 deep0,deep1,shine0,shine1; uniform vec4 br;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
/* cut: how far the next era has come in, and from which side (1 left, -1 right) */
float era(vec2 p){ if(cut.x<=0.) return 0.; if(cut.x>=1.) return 1.; float x=cut.y>0.?p.x:1.-p.x; x+=(n(vec2(p.x*3.,p.y*5.)+time*.12)-.5)*.16; float e=mix(-.32,1.32,cut.x); return 1.-smoothstep(e-.22,e+.22,x); }
vec3 bank(vec2 p,float m){ return m<=0.?texture(t0,p).rgb:m>=1.?texture(t1,p).rgb:mix(texture(t0,p).rgb,texture(t1,p).rgb,m); }
vec4 boat(vec2 p,float m){ vec2 q=(p-br.xy)/br.zw; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) return vec4(0); q.y=1.-q.y; return mix(texture(b0,q),texture(b1,q),m); }
void main(){ vec2 p=v; vec3 c; float asp=size.x/size.y, m=era(p); vec3 deep=mix(deep0,deep1,m), shine=mix(shine0,shine1,m); vec2 sun=mix(sun0,sun1,m);
 if(p.y>=line) c=bank(p,m);
 else { float d=(line-p.y)/line, z=1./(d*1.05+.05); vec2 w=vec2(p.x*asp*z*7.,z*15.);
  float a=n(vec2(w.x*.55,w.y*1.5+time*.55)), e=n(vec2(w.x*1.5+time*.2,w.y*3.1-time*.8)); float k=(a-.5)*.65+(e-.5)*.35;
  vec2 q=vec2(p.x+k*.016*(d+.1),line+(line-p.y)*1.12+k*.085*(d+.03)); c=bank(vec2(q.x,min(q.y,.995)),m);
  c=mix(c*vec3(.86,.9,.95),deep,.2+.5*d); float s=smoothstep(.6,.74,a*.6+e*.5); c=mix(c,shine,s*(.1+.3*(1.-d))*.8);
  float path=exp(-pow((p.x-sun.x)*asp/(.07+d*.3),2.)); c+=shine*path*smoothstep(.55,.7,a*.5+e*.55)*.85; c=mix(c,deep*.6,smoothstep(.985,1.,p.y/line)*.35);
  vec2 bm=vec2(p.x+k*.016,2.*br.y+br.w*.17-p.y+k*.03); vec4 g=boat(bm,m); if(p.y<br.y+br.w*.09) c=mix(c,g.rgb/max(g.a,.001)*.55+deep*.25,g.a*.5*smoothstep(0.,.1,p.y)); }
 c=mix(c,mix(shine0,shine1,.5),m*(1.-m)*.9);
 vec4 q=boat(p,m); c=q.rgb+c*(1.-q.a);
 float g=h(gl_FragCoord.xy+fract(time)*91.)-.5; c+=g*.018; vec2 u=p-.5; c*=1.-dot(u,u)*.26; o=vec4(c,1); }`;
export class Stage {
  constructor(canvas) {
    const g = this.g = canvas.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' }); if (!g) throw Error('no webgl2'); this.canvas = canvas;
    const make = f => { const p = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, f]].forEach(([k, s]) => { const x = g.createShader(k); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); g.attachShader(p, x); }); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(p, i).name; u[n] = g.getUniformLocation(p, n); } return { p, u }; };
    this.layer = make(LAYER); this.river = make(RIVER); const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); this.out = [0, 1].map(() => ({ fb: g.createFramebuffer(), tx: g.createTexture() }));
  }
  load(canvas) { const g = this.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, canvas); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); return t; }
  drop(t) { this.g.deleteTexture(t); }
  size(w, h) { const g = this.g; this.canvas.width = w; this.canvas.height = h; for (const { fb, tx } of this.out) { g.bindTexture(g.TEXTURE_2D, tx); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(([k, v]) => g.texParameteri(g.TEXTURE_2D, k, v)); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tx, 0); } }
  /** a and b: { quads: [{tex, x, y, w, h}], deep, shine, sun, boat }, in shares of the screen, y upwards. b comes in over a as cut grows. */
  draw(a, b, { cut = 0, from = 1, line, time, boat }) {
    const g = this.g, { width: w, height: h } = this.canvas, two = b && cut > 0; g.viewport(0, 0, w, h); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.useProgram(this.layer.p); g.activeTexture(g.TEXTURE0);
    [a, two && b].forEach((s, i) => { if (!s) return; g.bindFramebuffer(g.FRAMEBUFFER, this.out[i].fb); for (const q of s.quads) { if (q.x > 1 || q.x + q.w < 0) continue; g.bindTexture(g.TEXTURE_2D, q.tex); g.uniform1f(this.layer.u.f, 1); g.uniform4f(this.layer.u.r, q.x * 2 - 1, q.y * 2 - 1, q.w * 2, q.h * 2); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); } });
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.disable(g.BLEND); const { p, u } = this.river, B = two ? b : a; g.useProgram(p); [this.out[0].tx, this.out[two ? 1 : 0].tx, a.boat, B.boat].forEach((t, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(u[['t0', 't1', 'b0', 'b1'][i]], i); });
    g.uniform2f(u.size, w, h); g.uniform1f(u.line, line); g.uniform1f(u.time, time); g.uniform2f(u.cut, two ? cut : 0, from); g.uniform3fv(u.deep0, a.deep); g.uniform3fv(u.deep1, B.deep); g.uniform3fv(u.shine0, a.shine); g.uniform3fv(u.shine1, B.shine); g.uniform2fv(u.sun0, a.sun); g.uniform2fv(u.sun1, B.sun); g.uniform4f(u.br, boat.x, boat.y, boat.w, boat.h); g.uniform4f(u.r, -1, -1, 2, 2); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  }
}
