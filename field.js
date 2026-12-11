// Two interwoven bundles, drawn at the element's actual resolution.
const field = document.getElementById('field');
function drawField() {
  const width = field.clientWidth;
  if (!width) return;
  const height = field.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  field.width = Math.round(width * scale);
  field.height = Math.round(height * scale);
  const ctx = field.getContext('2d');
  ctx.scale(scale, scale);
  const light = ctx.createRadialGradient(width*.47,height*.5,0,width*.5,height*.5,width*.64);
  light.addColorStop(0,'#274764');
  light.addColorStop(1,'#0b1c32');
  ctx.fillStyle = light;
  ctx.fillRect(0,0,width,height);
  ctx.strokeStyle = '#ffffff10';
  for(let x=0;x<width;x+=26){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke();}
  for(let y=0;y<height;y+=26){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke();}
  for(let ribbon=0;ribbon<2;ribbon++){
    for(let strand=0;strand<55;strand++){
      const offset = (strand-27)/27;
      ctx.beginPath();
      for(let step=0;step<=260;step++){
        const t=step/260;
        const phase=t*Math.PI*2.15 + ribbon*Math.PI;
        const x=width*(.03+.94*t+.035*Math.cos(phase)*offset);
        const y=height*(.73-.45*t+.17*Math.sin(phase+offset*.72)+offset*.075*Math.cos(phase));
        if(step===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.strokeStyle=ribbon ? 'rgba(255,152,77,.67)' : 'rgba(114,193,255,.72)';
      ctx.lineWidth=.85;ctx.stroke();
    }
  }
}
new ResizeObserver(drawField).observe(field);
