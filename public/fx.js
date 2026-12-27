const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// 3D tilt on cards
if (!still && matchMedia('(hover:hover)').matches) document.querySelectorAll('.tilt').forEach(c => {
  c.onpointermove = e => { const r = c.getBoundingClientRect();
    c.style.transform = `perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*12}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*12}deg)`; };
  c.onpointerleave = () => c.style.transform = '';
});
// Rotating 3D code sphere: a scan plane highlights risky patterns
const cv = document.getElementById('sphere');
if (cv) {
  const x = cv.getContext('2d');
  const words = ['API_KEY','eval(','.env','/api/admin','exec(','pickle.loads','id_rsa','SECRET','import','def','return','config.yml','/v1/users','requests','shell=True','.git'];
  const risky = new Set(['API_KEY','eval(','.env','exec(','pickle.loads','id_rsa','SECRET','shell=True']);
  const N = 70, pts = [...Array(N)].map((_, i) => { const y = 1-2*(i+.5)/N, r = Math.sqrt(1-y*y), a = i*2.39996;
    return { p:[Math.cos(a)*r, y, Math.sin(a)*r], w:words[i%words.length] }; });
  let ry = 0, rx = .25, drag = null;
  cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
  cv.onpointerup = cv.onpointercancel = () => drag = null;
  cv.onpointermove = e => { if (!drag) return; ry += (e.clientX-drag[0])*.008; rx += (e.clientY-drag[1])*.008; drag = [e.clientX,e.clientY]; if (still) draw(0); };
  function draw(t) {
    const s = cv.clientWidth, d = devicePixelRatio || 1;
    if (cv.width !== s*d) cv.width = cv.height = s*d;
    x.setTransform(d,0,0,d,0,0); x.clearRect(0,0,s,s);
    const scan = Math.sin(t/1400);
    pts.map(({p:[a,b,c], w}) => {
      const X = a*Math.cos(ry)+c*Math.sin(ry), Z = c*Math.cos(ry)-a*Math.sin(ry);
      return { X, Y:b*Math.cos(rx)-Z*Math.sin(rx), Z:b*Math.sin(rx)+Z*Math.cos(rx), w };
    }).sort((a,b) => a.Z-b.Z).forEach(q => {
      const k = 2.6/(2.6-q.Z), hit = risky.has(q.w) && Math.abs(q.Y-scan) < .25;
      x.globalAlpha = hit ? 1 : .2+(q.Z+1)*.3; x.fillStyle = hit ? '#ffb547' : '#b3adde';
      x.font = `${hit?600:400} ${(hit?14:11)*k}px monospace`; x.textAlign = 'center';
      x.fillText(q.w, s/2+q.X*k*s*.3, s/2+q.Y*k*s*.3);
    });
    x.globalAlpha = .5; x.fillStyle = '#ffb547'; x.fillRect(s*.1, s/2+scan*s*.33, s*.8, 1);
  }
  if (still) draw(0); else (function loop(t){ if (!drag) ry += .003; draw(t); requestAnimationFrame(loop); })(0);
}
