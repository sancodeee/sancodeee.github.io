"use strict";

// Render the 128 x 115 transparent pull-cord sprite at 6x for sharp portraits.
// Keep the original choreography coordinates and crop to the navigation button.
function createLampRenderer(canvas, sheet) {
  const left=112,top=18,width=128,height=115,resolution=6;
  const F=119,X=176,Y=56;
  canvas.width=width*resolution;
  canvas.height=height*resolution;
  const g=canvas.getContext('2d');
  g.scale(resolution,resolution);
  g.translate(-left,-top);
  const actor=makeActor();

  /* Native portrait cels from the supplied sticker sheet. Keep one uniform
     scale per expression and anchor the jaw to the top of the hoodie. */
  function makeActor() {
    const edge='#100e15',skin='#ffc69f',tan='#e49a75',ear='#c57756';
    const hoodie={black:'#17151e',shadow:'#25232d',hood:'#35333e',light:'#484550'};
    const pajamas={black:'#242747',shadow:'#464695',hood:'#6868cb',light:'#aaa2fc'};
    const rim='#888296';
    const poses={
      smile:[0,208],laugh:[1,237],surprise:[2,206],wink:[3,219]
    };
    // The cap follows the portrait, while the tassel lags behind the jump.
    function nightcap(ctx,p) {
      const block=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
      ctx.save();
      ctx.translate(0,-48);
      ctx.rotate(.14);
      const bob=R(2*sin(p.time/265)+4*p.reach);
      const rows=[[-27,4],[-35,10],[-39,15],[-41,19],[-42,22],[-43,24],[-43,26],[-42,27],[-41,28]];
      for(let i=0;i<rows.length;i++){
        const [x,r]=rows[i],y=i*3-23;
        block(x-2,y-2,r-x+4,7,edge);
      }
      for(let i=0;i<rows.length;i++){
        const [x,r]=rows[i],y=i*3-23;
        block(x,y,r-x,3,'#7775de');
        block(x,y,Math.min(15,r-x),3,'#494998');
        block(r-7,y,6,3,'#a3a5ff');
      }
      block(-13,-18,7,3,'#fff0a4');block(-16,-15,6,9,'#fff0a4');
      block(-13,-9,8,5,'#fff0a4');block(-6,-10,4,4,'#fff0a4');
      block(8,-10,4,4,'#fff0a4');
      block(-43,1,10,10+bob,edge);block(-41,1,6,9+bob,'#494998');
      block(-31,-2,63,14,edge);block(-28,0,57,9,'#fff4da');
      block(-28,7,57,3,'#c4c7f4');
      for(let x=-23;x<28;x+=10)block(x,2,2,5,'#dbdaf9');
      ctx.translate(-38,14+bob);
      block(-9,-6,18,12,edge);block(-6,-9,12,18,edge);
      block(-7,-4,14,8,'#fff4da');block(-4,-7,8,14,'#fff4da');block(-4,4,8,3,'#c4c7f4');
      ctx.restore();
    }
    function face(ctx,p) {
      const pose=p.shocked?'surprise':(p.grin||p.clap>=0)?'laugh':p.blink?'smile':p.look?'wink':'smile';
      const [cell,h]=poses[pose];
      const scale=59/h;
      ctx.save();
      ctx.translate(-2,-68);
      if(p.drowsy){
        ctx.translate(3*p.nod,8*p.nod);
        ctx.rotate(.32*p.nod-.08*p.reach);
      }
      if(p.look&&!p.skid)ctx.rotate(-.17);
      if(p.wave)ctx.rotate(-.07*p.wave);
      if(p.yawn)ctx.rotate(-.23*p.yawn);
      ctx.imageSmoothingEnabled=true;
      ctx.imageSmoothingQuality='high';
      ctx.drawImage(sheet,256*cell,0,256,272,-112*scale,-262*scale,256*scale,272*scale);
      if(p.drowsy){
        // Relax the smiling sticker's eyes and mouth inside the original frames.
        for(const [x,y] of [[-2,-22],[13,-20]]){
          ctx.fillStyle=skin;ctx.fillRect(x-5,y-3,10,6);
          ctx.fillStyle=edge;ctx.fillRect(x-4,y,8,2);
          ctx.fillRect(x-4,y-1,2,1);
          if(p.peek)ctx.fillRect(x+1,y+1,3,2);
        }
        ctx.fillStyle=skin;ctx.fillRect(-1,-10,11,8);
        ctx.fillStyle='#713832';ctx.fillRect(1,-7,6,2);
      }
      if(p.late)nightcap(ctx,p);
      if(p.yawn>.25){
        const h=round(4*p.yawn);
        ctx.fillStyle=skin;ctx.fillRect(-4,-12,19,8);
        ctx.fillStyle='#662332';ctx.fillRect(1,-10-h,10,2*h);
        ctx.fillRect(3,-11-h,6,2*h+2);
        ctx.fillStyle='#f17971';ctx.fillRect(3,-13+h,6,3);
      }
      ctx.restore();
    }
    const {round,abs,min,max,sin,PI}=Math;
    const mix=(a,b,t)=>a+(b-a)*t;

    return function paintActor(ctx,p,night) {
      const {x,y,step,crouch,reach,clap,angle,blink,eyesOnly,skid}=p;
      const {black,shadow,hood,light}=p.late?pajamas:hoodie;
      const squat=round(crouch*10+p.tuck*6);
      const lean=round(3*reach-4*crouch);
      const bob=squat;
      const glint=night?'#77738b':'#534e5a';
      const pale='#fff6e2';
      const standing=!p.flip&&!reach&&!skid;

      function box(x,y,w,h,color){
        ctx.fillStyle=color;
        ctx.fillRect(round(x),round(y),w,h);
      }
      // Rounded caps on the pixel grid, with a taper toward the wrist or ankle.
      function stroke(a,b,from,to,color){
        const dx=b[0]-a[0],dy=b[1]-a[1];
        const count=max(1,Math.ceil(max(abs(dx),abs(dy))));
        for(let k=0;k<=count;k++){
          const t=k/count,w=round(mix(from,to,t)),i=round(a[0]+dx*t)-(w>>1),j=round(a[1]+dy*t)-(w>>1);
          const cut=round(w*.24);
          if(w<5){box(i,j,w,w,color);continue}
          box(i+cut,j,w-2*cut,w,color);
          box(i,j+cut,w,w-2*cut,color);
          box(i+1,j+1,w-2,w-2,color);
        }
      }
      function line(x,y,u,v,w,color){stroke([x,y],[u,v],w,w,color)}

      ctx.save();
      ctx.translate(round(x*3),round(y*3));
      if(angle){ctx.translate(0,-18);ctx.rotate(angle);ctx.translate(0,18)}
      if(p.spin||p.tilt){
        ctx.translate(0,-54);ctx.rotate(p.spin+p.tilt);ctx.translate(0,54);
      }
      if(p.flip)ctx.scale(-1,1);
      if(eyesOnly){
        // Only the glint of the glasses is left while he sneaks back.
        box(-1,-93,9,4,edge);
        for(const i of [-8,14]){
          if(blink){
            box(i-9,-93,19,6,edge);box(i-7,-92,15,3,pale);
          }else{
            stroke([i,-93],[i,-89],20,20,edge);
            stroke([i,-93],[i,-89],15,15,'#fffde2');
            const pupil=i-3+3*p.gaze;
            box(pupil,-97,7,12,edge);box(pupil+1,-96,3,4,'white');
          }
        }
        ctx.restore();return
      }

      function sneaker(x,y,back){
        // The bottom of the outsole sits on the roof's top row.
        ctx.save();ctx.translate(round(x),round(y));
        if(back)ctx.scale(-1,1);
        box(-8,-11,14,11,edge);box(5,-8,4,8,edge);box(9,-6,3,6,edge);
        box(-6,-9,10,6,'#48475b');box(-6,-8,3,4,'#778097');
        box(1,-7,6,3,'#b3adab');box(6,-5,4,2,pale);
        box(-6,-4,16,2,pale);box(-6,-3,4,1,'#c5c2c5');
        box(1,-8,3,1,pale);box(3,-6,3,1,pale);
        ctx.restore();
      }

      function leg(side){
        const near=side<0,stride=step*side;
        const lift=round(min(13,max(0,-stride*2.8)))+(skid&&!near?12:0)+round(16*p.tuck+6*(p.strain||0));
        const foot=side*11+round(stride*1.75-7*p.tuck-7*(p.strain||0));
        const hip=[lean+side*8,-35+squat];
        const knee=[side*10+round(stride*.65+crouch*8+lift*.53+6*p.tuck),-21+round(squat*.45-lift*.48)];
        const ankle=[foot,-9-lift];
        const cloth=p.late?(near?hood:shadow):(near?'#363849':'#282938');
        stroke(hip,knee,18,16,edge);stroke(knee,ankle,16,14,edge);
        stroke(hip,knee,13,11,cloth);stroke(knee,ankle,11,9,cloth);
        line(hip[0]-4,hip[1]+4,knee[0]-3,knee[1],2,near?'#515269':'#414158');
        line(knee[0]-4,knee[1]+2,knee[0]+1,knee[1],2,black);
        if(p.late)box(foot-6,-16-lift,12,5,'#ced3ff');
        box(foot-6,-13-lift,12,3,black);
        sneaker(foot,-lift,near&&standing);
      }
      leg(1);leg(-1);

      ctx.save();ctx.translate(lean,bob);

      function fist(x,y,front){
        ctx.save();ctx.translate(round(x),round(y));if(front)ctx.scale(-1,1);
        box(-5,-6,10,12,edge);box(-7,-4,14,8,edge);
        box(-4,-4,8,8,tan);box(-5,-3,10,5,skin);box(-3,-4,6,3,skin);
        box(-5,1,3,2,tan);box(-2,0,1,2,ear);box(1,-3,3,2,'#ffe3c8');
        ctx.restore();
      }
      function sleeve(front) {
        const shoulder=[front?mix(-14,-6,reach):14,-59];
        const walk=step*(front?1:-1)*(1-reach);
        let hand=[(front?-21:23)+walk*2.6,-34-abs(walk)*1.4];
        let elbow=[(front?-23:22)+walk,-46-abs(walk)*.8];
        if(crouch>0){
          hand[0]-=crouch*6;hand[1]-=crouch*6;
          elbow[0]-=crouch*4;elbow[1]-=crouch*3;
        }
        if(reach){
          // Lift in an arc, then keep the grip fixed on the pull ring.
          const arc=sin(PI*reach);
          hand=[mix(hand[0],(front?41:45)-lean,reach)+arc*(front?16:7),
                mix(hand[1],(front?-90:-105)-bob,reach)+arc*8];
          elbow=[mix(elbow[0],front?18:33,reach)+arc*5,
                 mix(elbow[1],front?-62:-77,reach)+arc*6];
        }
        if(front&&p.solo){
          const out=reach*p.solo;
          hand=[mix(hand[0],-42,out),mix(hand[1],-49,out)];
          elbow=[mix(elbow[0],-29,out),mix(elbow[1],-50,out)];
        }
        function poseArm(weight,hx,hy,ex,ey){
          hand=[mix(hand[0],hx,weight),mix(hand[1],hy,weight)];
          elbow=[mix(elbow[0],ex,weight),mix(elbow[1],ey,weight)];
        }
        if(p.drowsy){
          if(front)poseArm(1,-22,-29,-23,-43);
          else{
            poseArm(1,22,-30,23,-43);
            poseArm(reach,45-lean,-105-bob+3*p.pull,33,-75+2*p.pull);
          }
        }
        if(p.tuck)poseArm(p.tuck,front?13:17,-30,front?-9:21,-39);
        if(p.spread)poseArm(p.spread,front?-45:45,front?-64:-71,front?-29:29,-60);
        if(p.wave&&!front)poseArm(p.wave,36,-87,31,-65);
        if(clap>=0){
          hand=[front?8+13*clap:39-9*clap,-54+clap*2];
          elbow=front?[-7,-45]:[23,-46];
        }
        if(p.yawn){
          if(front)poseArm(p.yawn,3,-72,-18,-52);
          else poseArm(p.yawn,20,-29,24,-44);
        }
        if(p.cup)poseArm(p.cup,front?3:31,-47-18*p.sip,front?-15:27,-43);
        if(skid){hand=front?[-31,-67]:[26,-44];elbow=front?[-26,-50]:[21,-54]}
        const len=max(1,Math.hypot(hand[0]-elbow[0],hand[1]-elbow[1]));
        const cuff=hand.map((v,i)=>mix(v,elbow[i],min(.7,8/len)));
        if(night){
          stroke(shoulder,elbow,19,17,glint);stroke(elbow,cuff,17,14,glint);
        }
        stroke(shoulder,elbow,17,16,edge);stroke(elbow,cuff,16,14,edge);
        stroke(shoulder,elbow,12,11,front?hood:shadow);stroke(elbow,cuff,11,9,front?hood:shadow);
        line(shoulder[0]-3,shoulder[1]-3,elbow[0]-3,elbow[1]-1,2,front?'#565260':light);
        line(elbow[0]-3,elbow[1]+2,elbow[0]+1,elbow[1],2,black);
        stroke(cuff,cuff,11,11,black);
        if(!front&&p.wave>.55){
          const [x,y]=hand;
          for(const side of [-1,1]){
            const tx=x+side*6;
            line(x+side*2,y-2,tx,y-11,6,edge);
            line(x+side*2,y-2,tx,y-11,3,skin);
          }
        }
        if(p.late)stroke(cuff,cuff,9,9,pale);
        if(front&&p.cup){
          ctx.save();ctx.translate(round(hand[0]+13),round(hand[1]-3));
          ctx.scale(p.cup,p.cup);
          ctx.rotate(-.18*p.sip);
          box(9,-7,11,15,edge);box(10,-4,7,9,pale);box(10,-2,4,5,black);
          box(-13,-12,26,24,edge);box(-10,-9,20,18,pale);box(-9,-9,18,4,'#713f26');
          box(-6,-2,5,5,'#dd4454');box(1,-2,5,5,'#dd4454');box(-4,1,8,4,'#dd4454');box(-2,5,4,2,'#dd4454');
          for(let j=0;j<2;j++)for(let i=0;i<6;i++){
            const dx=round(sin(i*1.1+p.time/95+j)*2);
            box(7+j*7+dx,-16-i*3,3,4,night?'#ffe6bc':'#9f715c');
          }
          ctx.restore();
        }
        fist(...hand,front);
      }
      sleeve(false);
      // Ribbed hem, side folds and a hood that follows the shoulders.
      stroke([0,-53],[0,-48],39,36,edge);
      box(-17,-49,35,17,edge);
      box(-15,-60,30,23,shadow);box(-12,-58,26,19,hood);
      box(-15,-37,31,3,black);box(-11,-37,22,1,light);
      line(-12,-43,-6,-48,2,black);line(-11,-41,-5,-46,2,light);
      line(11,-47,15,-43,2,black);
      stroke([-17,-67],[-5,-58],17,12,edge);
      stroke([-17,-68],[-5,-60],11,7,light);
      stroke([-14,-65],[-3,-59],9,6,shadow);
      stroke([15,-66],[6,-59],13,9,edge);
      line(15,-66,5,-60,5,light);
      box(-8,-76,20,14,edge);box(-5,-73,15,8,ear);box(-3,-69,12,5,tan);
      line(-9,-66,3,-60,4,edge);line(3,-60,13,-65,4,edge);
      line(-10,-65,1,-59,2,light);line(6,-59,15,-64,2,light);
      box(3,-59,3,22,edge);box(3,-56,2,4,'#b3aebb');
      for(const i of [-4,10]){box(i,-59,2,10,black);box(i,-50,2,3,'#bbb8bb')}
      if(p.late){
        line(-13,-67,3,-55,4,pale);line(3,-55,14,-67,4,pale);
        for(const y of [-50,-42])box(1,y,4,4,'#ffe591');
        box(-13,-48,9,8,shadow);box(-13,-48,9,2,pale);
      }
      face(ctx,p);
      sleeve(true);
      ctx.restore();ctx.restore();
    }
  }

  const {round:R,floor:I,min,max,sin,cos,PI,abs}=Math;
  const ink='#11162c',shoe='#f9f8dc',lime='#c7fc72';
  function rect(x,y,w,h,c) {
    if(w<=0||h<=0)return;
    g.fillStyle=c;g.fillRect(R(x),R(y),R(w),R(h));
  }
  function line(x,y,u,v,c,w=1) {
    const n=max(1,Math.ceil(max(abs(x-u),abs(y-v))));
    for(let i=0;i<=n;i++) rect(x+(u-x)*i/n-I(w/2),y+(v-y)*i/n-I(w/2),w,w,c);
  }
  function oval(x,y,a,b,c) {
    for(let i=-b;i<=b;i++){let k=R(a*Math.sqrt(1-(i/(b+.25))**2));rect(x-k,y+i,2*k+1,1,c)}
  }
  function halo(x,y,r,c) {
    const h=g.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,c);h.addColorStop(1,c.slice(0,7)+'00');rect(x-r,y-r,2*r,2*r,h);
  }
  function star(x,y,c,s=2) {
    rect(x-s,y,2*s+1,1,c);rect(x,y-s,1,2*s+1,c);if(s>2)rect(x-1,y-1,3,3,c);
  }
  function sleepingCat(p,day){
    const t=p.time,breath=sin(t/200),coat='#1c1c35',fur='#404067';
    const lift=pulse(t,0,165,p.duration-190,p.duration);
    g.save();g.globalAlpha=lift;g.translate(205,F+R((1-lift)*14));
    // Curled tail, two tucked paws and a gently rising back.
    const back=-6-R(breath);
    oval(2,back,12,7,day?ink:'#9494ca');oval(2,back,11,6,coat);
    oval(3,back-2,7,3,fur);
    for(let j=0;j<3;j++)rect(j*4-2,back-5,2,3,coat);
    oval(-7,-6,8,6,day?ink:'#9494ca');oval(-7,-6,7,5,coat);
    for(const x of [-14,-4]){
      const h=x===-14?R(arc((t-630)/170)*3):0;
      for(let i=0;i<5;i++)rect(x+(x===-14?0:4-i),-14+i+h,1+i,1,coat);
      rect(x+2,-11+h,1,2,'#f2ad95');
    }
    for(const x of [-12,-7]){rect(x,-6,3,1,'#ffe486');rect(x-1,-7,1,1,'#ffe486')}
    rect(-9,-4,2,1,'#ef9983');
    rect(-13,-2,4,2,shoe);rect(-7,-2,4,2,shoe);
    line(12,back,10,-2,coat,5);line(10,-2,0,-2,coat,4);
    line(10,-3,1,-3,fur,2);rect(-1,-4,3,3,shoe);
    for(let i=0;i<2;i++){
      const u=(t/1140+i*.5)%1,w=3+R(u*3);
      const x=-10+R(13*u),y=-17-R(17*u),c=day?'#504c9e':'#d1d7ff';
      g.globalAlpha=lift*sin(PI*u);
      rect(x,y,w+1,1,c);line(x+w,y,x,y+w,c);rect(x,y+w,w+1,1,c);
    }
    g.restore();
  }

  function cat(clock,p){
    const {time:t,egg,change,off,duration}=p;
    const coat='#17172e',patch='#373657',gold='#ffdc6b';
    const miss=egg==='miss',trip=egg==='trip';
    const onJump=!off?arc((change-15)/305):0;
    const bat=miss?arc((t-208)/300):0;
    const swipe=miss?pulse(t,238,328,376,480):0;
    const visit=trip?pulse(t,936,1120,1480,1700):0;
    const nuzzle=trip?pulse(t,1100,1200,1415,1510):0;
    const entrance=pulse(t,0,180,duration-196,duration);
    const leap=trip?arc((t-936)/184)+arc((t-1480)/220):0;
    const lift=R(11*onJump+16*bat+8*leap+5*sin(PI*entrance));
    const startX=215;
    const x=R(mix(250,startX,entrance)-bat*6-onJump*2-(startX-212)*visit);
    const y=F-1-lift;
    const dip=R(miss?arc((t-120)/90)*3:0);
    const paw=max(swipe,onJump);
    const headX=x-2-R(3*nuzzle+swipe);
    const z=y-11+dip-R(2*paw)+R(nuzzle*(1.6+1.5*sin((t-1120)/38)));
    const alert=trip&&t>745&&t<1045;
    const eyesClosed=nuzzle>.4||(!lift&&!alert&&clock%3430<130);
    oval(x+3,F-1,13-R(lift*.29),1,'#15192a69');
    // Sweep from the base outward, leaving a curl at the tip.
    for(let i=0;i<=14;i++){
      const u=i/14;
      const tx=x+4+12*u+2*sin(clock/370+u*4)*u;
      const ty=y-3-u*u*(9+3*sin(clock/460))+2*bat*u;
      rect(tx,ty,3,3,coat);
      if(i===14)rect(tx,ty,2,1,patch);
    }
    oval(x+1,y-5,6,5,coat);
    rect(x-6,y-1,13,2,coat);
    rect(x-5,y,3,1,shoe);rect(x+1,y,2,1,shoe);
    if(paw>.05){
      const px=x-6-R(8*paw),py=y-4-R(12*paw);
      line(x-2,y-4,px,py,coat,4);
      rect(px-2,py-2,4,3,shoe);
      rect(px-1,py-1,1,1,'#ed9489');
    }
    line(x-1,y-4,headX,z,coat,6);
    oval(headX,z,7,5,coat);
    const twitch=clock%2700<125||bat>.45||alert?1:0;
    for(let i=0;i<5;i++){
      rect(headX-6,z-8+i+twitch,i+1,1,coat);
      rect(headX+6-i,z-8+i,i+1,1,coat);
    }
    rect(headX-5,z-6+twitch,1,2,'#de9989');
    rect(headX+5,z-6,1,2,'#de9989');
    rect(headX-2,z-5,5,1,patch);
    for(const j of [-5,0]){
      if(eyesClosed)rect(headX+j,z+1,3,1,gold);
      else{
        rect(headX+j,z-(paw>.4?1:0),2,3,gold);
        rect(headX+j,z+1,1,1,ink);
      }
    }
    rect(headX-2,z+2,1,1,'#f39a83');
    rect(headX-1,z+5,4,1,lime);rect(headX-1,z+6,2,2,'#ffbf51');
    if(alert){
      rect(x+6,z-15,2,6,gold);rect(x+6,z-7,2,2,gold);
    }
    // The first jump misses. Bat a spark along a high arc to the hero.
    if(miss&&t>=273&&t<800){
      const u=clamp((t-350)/310);
      const departure=startX-21;
      for(let i=5;i>=0;i--){
        const v=u-i*.043;
        if(v<0)continue;
        const sx=mix(departure,149,v),sy=mix(81,90,v)-19*arc(v);
        if(i){
          if(u<1)rect(sx,sy,i<3?2:1,1,i<3?'#ffce58':'#ffdfa0');
        }else{
          const size=clamp((t-273)/77)*(1-clamp((t-660)/140));
          halo(sx,sy,11*size+.1,'#ffca40ad');
          star(sx,sy,'#ffca3a',R(size*4));
          star(sx,sy,'#fffade',R(size*2));
        }
      }
      if(t>=660)for(let i=0;i<6;i++){
        const v=(t-660)/140,a=i*PI/3;
        star(149+(6+12*v)*cos(a),90+(6+12*v)*sin(a),'#fff391',R(2-2*v));
      }
    }
    // After the tumble, touch noses and send a tiny heart up.
    if(trip&&t>=1140&&t<1660){
      const u=clamp((t-1140)/520);
      const hx=206+R(2*sin(PI*u)),hy=89-R(15*u);
      if(u<.16||u>.87)star(hx,hy,'#ff9eae',1);
      else{
        rect(hx-3,hy-2,3,2,ink);rect(hx+1,hy-2,3,2,ink);
        rect(hx-4,hy-1,9,4,ink);
        for(let i=0;i<4;i++){
          rect(hx-3+i,hy+2+i,7-i*2,1,ink);
          rect(hx-3+i,hy+1+i,7-i*2,1,'#ff4967');
        }
        rect(hx-3,hy,7,1,'#ff4967');
        rect(hx-2,hy-1,2,1,'#ff6378');rect(hx+1,hy-1,2,1,'#ff6378');
        rect(hx-2,hy,1,1,'#ffe1df');
      }
    }
  }
  function lamp(on,y,x){
    const metal=on?'#5d3927':'#282139',cord=on?'#693f24':'#ffc366';
    line(X,top,x,y-4,metal,3);line(X,top,x,y-4,cord);
    for(let i=36;i<y-3;i+=4)rect(X+(x-X)*(i-top)/(y-top),i,1,1,'#fff8b0');
    oval(x,y,4,4,ink);oval(x,y,3,3,'#ffc24c');rect(x-2,y-2,3,1,'#fff8ad');rect(x-1,y-1,3,3,metal);
  }
  const clamp=t=>max(0,min(1,t)),mix=(a,b,u)=>a+(b-a)*clamp(u);
  const ease=t=>.5-.5*cos(PI*clamp(t));
  const arc=t=>4*clamp(t)*(1-clamp(t));
  const range=(t,a,b)=>clamp((t-a)/(b-a));
  const pulse=(t,a,b,c,d)=>ease(range(t,a,b))-ease(range(t,c,d));
  const delay=egg=>egg==='miss'?495:0;
  const trigger=(egg,off=false)=>off?415:480+delay(egg);
  const duration=(egg,off=false,late=false)=>late&&!egg?2385:egg==='trip'?2180:egg==='miss'?2050:off?1590:1550;

  // Track the approach, catch and release on one timeline so the hand stays
  // on the moving ring, even when playback speed changes.
  function sample(time,egg,off,variant,late){
    const t=time-delay(egg),miss=egg==='miss',trip=egg==='trip';
    const p={time,egg,off,variant,late,duration:duration(egg,off,late),change:time-trigger(egg,off),
      x:143,y:F,step:0,crouch:0,reach:0,look:1,clap:-1,angle:0,flip:false,
      blink:false,shocked:false,eyesOnly:false,skid:false,ropeX:X,ropeY:Y,
      cloud:0,tilt:0,spin:0,tuck:0,wave:0,spread:0,solo:0,gaze:0,fade:1};
    const takeoff=off?160:185,catchAt=off?315:365,release=off?480:550;
    if(late&&!egg){
      // The long cord comes down to his hand. Feet never leave the floor.
      const click=trigger(egg,off),s=t-click;
      p.drowsy=true;p.look=0;p.x=X-15;
      p.reach=pulse(s,-300,-82,106,486);
      p.pull=9*pulse(s,-82,106,106,465);
      p.ropeY=F-35+p.pull;
      p.peek=s>-190&&s<5;
      const slump=ease(range(s,90,480));
      const nod=ease(range(s,1250,1640));
      const wake=off?0:.62*ease(range(s,1650,1830));
      p.crouch=.59*(1-p.reach)+.3*slump+.63*(nod-wake);
      p.nod=.8*(1-p.reach)+.23*slump+.34*(nod-wake);
      if(!off&&variant){
        p.cup=pulse(s,435,690,1310,1580);
        p.sip=pulse(s,700,1040,1160,1460);
        p.nod-=.62*p.sip;
      }else{
        p.yawn=pulse(s,490,920,1110,1440);
        p.nod-=1.03*p.yawn;
        p.crouch-=.51*p.yawn;
      }
      p.nod+=.06*sin(t/154);
    }else if(miss&&time<680){
      const q=range(time,120,410);
      p.x=143+13*ease(q)-7*ease(range(time,410,545));p.y=F-17*arc(q);
      p.crouch=1.3*pulse(time,0,73,95,143)+.9*arc((time-410)/122)+1.6*ease(range(time,550,680));
      p.reach=pulse(time,125,234,270,405);p.step=4*sin(PI*q);
      p.shocked=time>210;p.sweat=time>295&&time<614;
      p.tilt=-.13*sin(q*PI)+.22*arc((time-410)/142);
      p.charge=range(time,605,680);
      p.cloud=time<410?range(time,120,290):range(time,410,570);
    }else if(t<takeoff){
      const q=t/takeoff;
      if(off){
        // A light-footed approach with one arm already stretching up.
        p.x=143+11*ease(q);p.y=F-3*sin(q*PI);
        p.step=4*sin(q*PI);p.tilt=-.14*sin(PI*q);p.crouch=.82*ease(range(q,.55,1));
        p.solo=1;p.reach=.26*ease(q);
      }else{
        p.x=143-6*arc(q/.5)+6*ease(range(q,.26,1));
        p.step=4*sin(q*PI*2);p.y=F-abs(p.step)*.56;
        p.crouch=1.18*ease(range(q,.5,1));p.tilt=.15*sin(q*PI);
        p.dash=q;
      }
    }else if(t<catchAt){
      const q=range(t,takeoff,catchAt);
      p.x=mix(off?154:149,161,q*(2-q));
      p.crouch=(miss?1.6:off ? .82:1.18)*(1-range(q,0,.23));
      p.y=F-28*q*(2-q);
      p.solo=off?1:0;p.reach=mix(off ? .26:0,1,ease(q/.86));
      p.tilt=(off?-.15:.17)*sin(q*PI);p.step=5*sin(q*PI)+2*q;
      p.cloud=range(q,0,.93);p.charge=miss?1-q:0;
    }else if(t<release){
      const q=range(t,catchAt,release);
      const swing=off?-4:7;
      p.ropeX=X+swing*sin(PI*q*.82);
      p.ropeY=Y+14*ease(q);
      p.x=p.ropeX-15;p.y=p.ropeY+35;
      p.reach=1;p.solo=off?1:0;
      p.step=2+3.2*sin(q*PI);p.blink=q>.48;p.strain=sin(q*PI);
    }else{
      const s=t-release,u=s/1000;
      const swing=off?-4:7,dx=swing*sin(PI*.82),start=161+dx;
      p.ropeY=Y+14*cos(u*31)*Math.exp(-u*8);
      p.ropeX=X+(dx*cos(u*23)-swing*1.45*sin(u*23))*Math.exp(-u*5);
      p.look=0;
      if(trip){
        if(t<710){
          const q=range(s,0,170);p.x=mix(start,163,ease(q));p.y=105+14*q*q;
          p.reach=1-ease(q);p.solo=1;p.step=2*(1-q);p.crouch=.75*arc((t-650)/100);
        }else if(t<955){
          const q=range(t,710,955);
          p.x=163+9*q;p.y=F-6*q-5*arc(q);
          p.angle=PI/2*ease(q);p.skid=true;p.shocked=true;p.step=4*sin(PI*q);
          p.slip=q;
        }else if(t<1530){
          const q=range(t,955,1110);
          p.x=172;p.y=F-6-3*arc(q);p.angle=PI/2-.2*sin(PI*q);
          p.skid=true;p.shocked=t<1200;p.grin=t>=1200;p.cloud=q;
          p.stars=t<1220?t-955:0;
        }else if(t<1790){
          const q=range(t,1530,1790);p.x=172-7*q;p.angle=PI/2*(1-ease(q));
          p.y=F-6*(1-q)-11*arc(q);p.tuck=sin(PI*q);p.wave=sin(PI*q);
          p.grin=true;p.crouch=.85*ease(range(q,.77,1));
        }else{
          const q=range(t,1790,2120);p.x=165-22*ease(q);
          p.step=4*sin(q*PI*4);p.y=F-abs(p.step)*.62;
          p.crouch=.85*(1-ease(q*6));p.flip=q>.04&&q<.93;p.look=1;
        }
      }else if(!off){
        // The spring sends him back over his heels; rotate around the hips,
        // not the planted feet. The second take opens into a split jump.
        const q=range(s,0,470),land=1020;
        p.x=mix(start,143,q);p.y=mix(105,F,q)-(variant&&!miss?15:20)*arc(q);
        p.reach=1-ease(q*5);p.step=2*(1-q);
        if(variant&&!miss){
          p.spread=pulse(q,.05,.35,.76,.98);p.step+=5*p.spread;p.tilt=-.24*p.spread;
          p.grin=q>.25&&q<.85;
        }else{
          p.spin=-2*PI*ease(range(q,.06,.96));
          p.tuck=pulse(q,.06,.3,.64,.94);p.blink=q>.24&&q<.76;
          p.spread=.75*arc((q-.73)/.27);
        }
        if(t>=land){
          p.spin=0;p.cloud=range(t,land,land+176);
          p.crouch=1.3*arc((t-land)/135);p.blink=t<land+98;
          if(miss||variant){
            if(t>1140&&t<1460){p.clap=abs(sin(PI*(t-1140)/160));p.spark=p.clap>.8}
          }else{
            p.wave=pulse(t,1120,1210,1400,1510);p.victory=p.wave>.6;p.look=1;
            p.y-=4*arc((t-1130)/194);p.grin=t>1175&&t<1360;
          }
        }else p.vault=q;
      }else{
        // One-handed night pull, then ride the star or vanish into stardust.
        const q=range(s,0,218);
        p.solo=1;p.x=mix(start,171,ease(q));p.y=105+14*q*q;
        p.step=2+3*sin(PI*q);p.reach=1-ease(q);p.spread=.84*arc(q);
        p.tilt=.18*sin(q*PI);
        if(s>=218){
          const v=range(s,218,745);p.step=0;p.x=mix(171,143,ease(v));
          p.crouch=arc((s-218)/105);
          if(variant){
            p.ride=v;p.spread=.9*arc(v);p.tilt=-.28*arc(v);
            p.y=F-21*arc(v);p.look=1;p.step=3*arc(v);
            p.crouch+=arc((s-745)/105);p.cloud=range(s,745,920);
            p.grin=s>837&&s<1012;
          }else{
            p.eyesOnly=s>=282&&s<854;
            p.gaze=sin(v*PI*2);p.y=F-9*arc(v);
            p.blink=(s>353&&s<423)||(s>662&&s<733);
            p.poof=s<600?(s-242)/298:(s-803)/264;
            if(s>=854){
              p.y=F-6*arc((s-854)/155);p.spread=arc((s-854)/155);
              p.crouch=arc((s-1009)/95);p.look=1;
            }
          }
        }
      }
    }
    const exit=range(time,p.duration-(p.drowsy?330:148),p.duration),enter=1-range(time,0,p.drowsy?215:105);
    p.y+=51*(exit*exit+enter*enter);
    p.fade=1-max(enter,exit);
    return p;
  }

  function burst(x,y,q,n,radius,palette){
    if(q<0||q>=1)return;
    const r=1-(1-q)**2;
    for(let i=0;i<n;i++){
      const a=2*PI*i/n+.28,dist=(.62+.38*(i%3)/2)*radius*r;
      const u=x+dist*cos(a),v=y+dist*sin(a)+q*q*radius*.26;
      const c=palette[i%palette.length];
      if(i%3===1)star(u,v,c,R(3*(1-q)));
      else line(u,v,u+cos(a)*(1-q)*5,v+sin(a)*(1-q)*5,c,q>.45?1:2);
    }
  }
  const dawn=['#ffbc45','#fffde0','#fffabe','#aff861'];
  const dusk=['#f4efff','#ffe58a','#9cdcfe','#b6aafc'];
  function shootingStar(x,y,q){
    const rows=['.....#.....','....###....','....###....','###########','.#########.','..#######..','..#######..','..###.###..','.##.....##.'];
    g.save();
    g.translate(R(x),R(y));g.scale(q,q);halo(0,0,18,'#ffd64696');
    for(let k=0;k<2;k++)for(let j=0;j<rows.length;j++)for(let i=0;i<11;i++){
      if(rows[j][i]!== '#')continue;
      if(!k)rect(2*i-12,2*j-10,6,6,'#a9602e');
      else rect(2*i-10,2*j-8,2,2,j<4?'#fff59a':'#ffc63d');
    }
    rect(-4,-2,2,4,ink);rect(4,-2,2,4,ink);g.restore();
  }

  function trails(p,day){
    const {x,y,change,time}=p;
    if(p.dash>0&&p.dash<1){
      for(let i=0;i<3;i++)rect(x-13-i*3,F-7-i*5,2+8*arc(p.dash),1,'#b9d6ffba');
    }
    if(change>=0&&change<330){
      const q=change/330;
      halo(160,36,36*(1-q)+1,day?'#fff79dde':'#abc5fe91');
      if(!p.drowsy)burst(X,Y+11,q,13,29,day?dawn:dusk);
    }
    if(p.charge>0){
      halo(x,y-18,21,'#ffe95693');
      for(let i=0;i<7;i++){
        const v=(i/7+time/230)%1;
        rect(x+(i%2?1:-1)*(9+i%4),y-v*33,1,3,dawn[i%4]);
      }
    }
    if(p.vault>0&&p.vault<1){
      // Follow the shoe around the turn rather than drawing a fixed ring.
      for(let i=13;i>=0;i--){
        const v=p.vault-.015*i;
        if(v<=0)continue;
        const a=-2*PI*ease(range(v,.06,.96));
        const u=mix(165,143,v),b=mix(105,F,v)-18-(p.variant?15:20)*arc(v);
        const xx=u-(p.variant?-9:17*sin(a)),yy=b+(p.variant?5:17*cos(a));
        if(i%4===0)star(xx,yy,'#fffdef',1);
        else rect(xx,yy,i>7?1:2,2,i>7?'#faffcf':'#ffc34c');
      }
    }
    if(p.ride>0&&p.ride<1){
      const v=p.ride;
      for(let j=0;j<3;j++){
        for(let i=1;i<28;i++){
          const u=v-i*.017;
          if(u<=0)break;
          const xx=mix(171,143,ease(u))+i*.7,yy=F-21*arc(u)+2+j*2;
          if(i%7===0)star(xx,yy,dusk[j],1);
          else if(i<17)rect(xx,yy,2,1,dusk[j]);
        }
      }
      const size=min(1,arc(v)*1.45);
      shootingStar(x,y+4*size,size);
    }
    if(p.eyesOnly)halo(x+1,y-30,14,'#161637df');
    if(p.poof>=0&&p.poof<1){
      const q=p.poof;
      for(let i=0;i<8;i++){
        const a=i*PI/4+.2,d=q*20;
        const xx=x+cos(a)*d,yy=y-20+sin(a)*d;
        oval(xx,yy,1+R(7*(1-q)),1+R(6*(1-q)),i%2?'#655b98':'#9284c5');
      }
      burst(x,y-21,q,14,28,dusk);
    }
    if(p.slip>0){
      for(let j=0;j<3;j++)line(x-10-j*3,F-2-j*3,x-5,F-3-j*3,'#ffee98');
    }
    if(p.cloud>0&&p.cloud<1)for(let i of [-1,1])for(let j=0;j<3;j++){
      const k=p.cloud;rect(x+i*(6+13*k+j*2),F-2-R((j+2)*sin(k*PI)),k<.8?3:1,1+j%2,day?'#fffbd0':'#c4caf4');
    }
  }

  function draw({day,clock=0,elapsed=-1,egg='',off=false,variant=false,late=false}){
    g.clearRect(left,top,width,height);
    if(elapsed<0)return;
    const p=sample(elapsed,egg,off,variant,late);
    g.save();
    g.imageSmoothingEnabled=false;
    g.beginPath();g.rect(left,top,width,F+1-top);g.clip();
    const grow=min(clamp(elapsed/135),clamp((p.duration-elapsed)/155));
    p.ropeY=top+(p.ropeY-top)*grow;
    rect(172-43*grow,F,86*grow,1,day?'#376d3777':'#b7f78688');
    lamp(day,p.ropeY,p.ropeX);
    trails(p,day);
    if(egg)cat(clock,p);
    else if(late)sleepingCat(p,day);
    g.save();g.globalAlpha=p.fade;g.scale(1/3,1/3);actor(g,p,!day);g.restore();
    if(p.drowsy&&p.change>1320){
      const u=range(p.change,1320,1980),x=R(p.x-19-5*u),y=R(F-36-u*13);
      const c=day?'#514f94':'#ced3ff';
      g.save();g.globalAlpha=sin(PI*u)*p.fade;
      rect(x,y,6,1,c);line(x+5,y,x,y+5,c);rect(x,y+5,6,1,c);g.restore();
    }
    if(p.sweat){
      rect(p.x-19,p.y-42,4,7,ink);rect(p.x-18,p.y-41,2,5,'#ffe955');rect(p.x-19,p.y-34,4,4,ink);rect(p.x-18,p.y-33,2,2,'#ffe955');
      rect(p.x-14,p.y-31,3,4,'#65e4ff');rect(p.x-13,p.y-33,1,5,'#f0ffff');
    }
    if(p.victory){star(p.x+19,p.y-38,'#ffad30',3);star(p.x+15,p.y-43,'#fff',2)}
    if(p.spark){star(p.x+17,p.y-19,'#fff891',3);star(p.x+19,p.y-10,'#fff',2)}
    if(p.stars)for(let j=0;j<3;j++){
      const a=p.stars/83+j*PI*2/3;
      star(p.x+26+cos(a)*10,F-28+sin(a)*3,j?'#ffe475':'#fff8c2',j===1?3:2);
    }
    g.restore();
  }
  return {draw,trigger,duration};
}
