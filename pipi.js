// A small, continuous 2.5D character rig. Paths and paint are built once.
window.createPipiPortrait = function (hero, reduced) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const c = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  const fur = c.createRadialGradient(103, 57, 12, 119, 101, 101);
  fur.addColorStop(0, '#e2954e');
  fur.addColorStop(.58, '#b75d2c');
  fur.addColorStop(1, '#632718');
  const silk = c.createLinearGradient(95,155,114,212);
  silk.addColorStop(0, '#64caff');
  silk.addColorStop(.38, '#287bec');
  silk.addColorStop(1, '#14379f');
  const head = new Path2D('M40 91 Q46 44 106 41 L99 33 Q116 31 126 39 Q138 27 152 33 L146 40 Q204 44 216 91 L228 105 L220 106 Q235 116 236 130 L224 127 L234 143 Q222 155 201 156 L207 162 Q130 184 50 162 L56 156 Q34 155 22 143 L32 127 L20 130 Q21 116 36 106 L28 105Z');
  const ear = new Path2D('M-28 8 Q-27 -63 -8 -61 Q10 -59 34 -9Z');
  const inner = new Path2D('M-17 -7 Q-16 -47 -8 -45 Q1 -40 16 -14Z');
  const scarf = new Path2D('M68 155 Q127 171 187 155 Q185 180 137 210 Q128 216 118 209 Q77 183 68 155Z');
  const tail = new Path2D('M0 0 Q44 1 40 -42 Q77 12 10 24Z');
  const smile = new Path2D('M113 137 Q121 144 128 134 Q136 144 143 137 M128 132V135');
  const nose = new Path2D('M115 125 C115 115 141 115 141 125 Q129 144 115 125');
  const wink = new Path2D('M-11 0 Q0 -10 11 0');
  const brow = new Path2D('M-7 0 Q0 -4 7 0');
  const ink = '#321916';
  const sides = [-1,1];
  function paint(path, fill, line = '#622817', width = 3) {
    if (fill) { c.fillStyle = fill; c.fill(path); }
    if (line) { c.lineWidth = width; c.strokeStyle = line; c.stroke(path); }
  }
  function oval(x,y,w,h,fill) {
    c.beginPath();
    c.ellipse(x,y,w,h,0,0,2*Math.PI);
    c.fillStyle = fill;
    c.fill();
  }
  let px = 0, py = 0, yaw = 0, pitch = 0;
  function follow(e) {
    if (reduced) return;
    const r = hero.getBoundingClientRect();
    px = (e.clientX-r.left)*2/r.width-1;
    py = (e.clientY-r.top)*2/r.height-1;
  }
  function center() { px = py = 0; }
  hero.addEventListener('pointermove', follow, { passive:true });
  hero.addEventListener('pointerdown', follow, { passive:true });
  hero.addEventListener('pointerleave', center);
  hero.addEventListener('pointercancel', center);
  hero.addEventListener('pointerup', e => { if (e.pointerType === 'touch') center(); });

  function draw(t, dt, camera, action, gaze) {
    const a = Math.atan2(camera.x,camera.z) - .611;
    const v = .262 - Math.atan2(camera.y,Math.hypot(camera.x,camera.z));
    const ease = reduced ? 1 : 1-Math.exp(-dt*9);
    const tracking = gaze && (gaze.x || gaze.y);
    yaw += (Math.tanh(tracking ? 4*gaze.x : 1.25*px - 1.55*Math.sin(a)) - yaw)*ease;
    pitch += (Math.tanh(tracking ? -3*gaze.y : py - 1.6*v) - pitch)*ease;
    const proud = action === 'e06', snack = action === 'p07';
    const breath = Math.sin(t*2.6);
    c.clearRect(0,0,256,256);
    c.lineJoin = c.lineCap = 'round';
    c.save();
    c.translate(5*yaw, breath*1.7);
    c.save();
    c.translate(165,201);
    c.rotate(.32*Math.sin(t*6));
    paint(tail,'#a95024');
    c.restore();
    oval(128,193,54,47,'#883d21');
    for (const s of sides) {
      oval(128+s*28,230,18,11,'#b65929');
      oval(128+s*44,194,14,22,'#a8542b');
    }
    c.save();
    c.translate(yaw*6,0);
    paint(scarf,silk,'#153675');
    c.font = '900 20px Arial';
    c.textAlign = 'center';
    c.fillStyle = '#fff';
    c.fillText('PP',119,190);
    c.fillStyle = '#ffdf71';
    c.fillText('★',145,190);
    c.restore();
    c.translate(128+8*yaw,106+5*pitch+breath);
    c.rotate(.115*yaw+(proud ? -.15 : .023*Math.sin(t*2)));
    c.translate(-128,-106);
    for (const s of sides) {
      c.save();
      c.translate(128+59*s-9*yaw,74);
      c.scale(-s,action === 'e15' ? .96+.17*Math.sin(t*4) : .91);
      const fold = action === 'e15' ? .49+.48*Math.sin(t*4+.3*s) : 0;
      c.rotate(-fold+.055*Math.sin(t*3+s)+s*yaw*.2);
      paint(ear,'#9d4925');
      paint(inner,'#e78970','#7b321e');
      c.restore();
    }
    paint(head,fur,'#71331d',3);
    c.translate(30*yaw,14*pitch-(proud ? 6 : 0));
    const blink = reduced ? 1 : Math.min(1,Math.abs((t+.9)%4.1-2.05)*10);
    for (const s of sides) {
      c.save();
      c.translate(128+36*s,99);
      c.scale(1-.22*s*yaw,1);
      oval(s*13,20,13,6,'#ed926a');
      c.save();
      c.translate(0,-21+(proud ? s*4 : 0));
      c.rotate(s*.18);
      paint(brow,null,'#77351d',4);
      c.restore();
      if (proud && s === 1) paint(wink,null,ink,5);
      else {
        c.scale(1,Math.max(.075,blink));
        oval(0,0,12,14,ink);
        oval(yaw*3,pitch*3,9,11,'#140f18');
        oval(-3+yaw*4,-5+pitch*3,4.5,4.5,'white');
        oval(4,4,2,2,'#fff1cb');
      }
      c.restore();
    }
    c.translate(yaw*9,pitch*4);
    oval(128,132,37,24,'#ffcd94');
    if (!proud && !snack) {
      oval(128,141,11,12,ink);
      oval(128,148,8,8,'#ff7891');
    }
    paint(smile,null,ink,3);
    paint(nose,ink,ink,2);
    oval(124,122,5,2,'#ac7f66');
    if (snack) {
      c.save();
      c.translate(129,144);
      c.rotate(-.22+.06*breath);
      oval(-14,0,29,6,'#fff0da');
      oval(-42,-5,7,7,'#fff0da');
      oval(-42,5,7,7,'#fff0da');
      oval(25,0,32,19,'#873315');
      oval(26,-1,28,16,'#e87c1e');
      oval(31,-8,13,4,'#ffcc63');
      c.restore();
    }
    c.restore();
    texture.needsUpdate = true;
  }
  return {texture,draw};
};
