(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function p(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var y=(e,t,n)=>t+(n-t)*e(),b=e=>e()<.5?-1:1,x=Math.PI*2,i=e=>440*2**((e-69)/12),a=(e,t,n)=>{let r=new Float32Array(Math.ceil(e*t));for(let t=0;t<r.length;t++)r[t]=n(t/e,t);return r},o=(e,t=1)=>{let n=e.reduce((e,t)=>Math.max(e,Math.abs(t)),1e-6);return e.map(e=>e/n*t)},s=(e,t)=>{let n=1-Math.exp(-x*t/e),r=0;return e=>r+=n*(e-r)},c=(e,t)=>{let n=s(e,t);return e=>e-n(e)};function l(e,t,n){let r=p(n),i=s(e,3800),l=c(e,180);return o(a(e,t,e=>l(i(r()*2-1))*Math.exp(-e*5.5/t)*Math.min(1,e*90)),.5)}var u=.4,d=2.4,f=[-1,1],e=e=>{let t=new Float32Array(2049);for(let n=0;n<t.length;n++)t[n]=e(n/1024-1);return t},m=e(e=>Math.tanh(26*e+.35)-Math.tanh(.35)),h=e(e=>Math.tanh(5*e)),g=class{ctx;drums;hall;noise;bell;strings=new Map;constructor(e){this.ctx=e;let t=function(e){let t=p(77),n=()=>t()*2-1,r=(e,t)=>Math.tanh(e*t)/Math.tanh(t),i=c(e,2500),l=c(e,1400),u=s(e,7500),d=c(e,7e3),f=c(e,3200),m=0,h=0,g=[317,421,533,709,947,1231].map(e=>e*4.1),_=[212,341,577,843,1290,2113,3077];return{kick:o(a(e,.34,t=>(m+=x*(47+190*Math.exp(-t*48))/e,r(Math.sin(m)*Math.exp(-t*11),2.6)*Math.min(1,(.34-t)*40)+(i(n())*1.3+Math.sin(x*3400*t)*.5)*Math.exp(-t*95)))),snare:o(a(e,.3,e=>{let t=(Math.sin(x*188*e+2*Math.exp(-e*60))+.6*Math.sin(x*331*e))*Math.exp(-e*26),i=u(l(n()))*(Math.exp(-e*17)+(e>.011&&e<.03?.6:0));return r(t*.8+i*1.1,2.2)})),hat:o(a(e,.09,e=>d(n()+g.reduce((t,n)=>t+Math.sign(Math.sin(x*n*e)),0)*.16)*Math.exp(-e*62))),metal:o(a(e,.5,e=>r(_.reduce((t,n,r)=>t+Math.sin(x*n*e+1.6*Math.sin(x*n*1.41*e)*Math.exp(-e*20))*Math.exp(-e*(9+r*3)),0)/3+n()*Math.exp(-e*150),1.8))),tom:o(a(e,.45,t=>(h+=x*(74+70*Math.exp(-t*22))/e,r(Math.sin(h)*Math.exp(-t*9)+n()*Math.exp(-t*90)*.3,1.8)))),crash:o(a(e,2.2,e=>f(n()+g.reduce((t,n,r)=>t+Math.sin(x*n*(.71+r*.07)*e),0)*.12)*(Math.exp(-e*2.4)+.8*Math.exp(-e*22))))}}(e.sampleRate);this.drums=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,this.buffer(t)])),this.hall=this.buffer(l(e.sampleRate,1.7,1),l(e.sampleRate,1.7,2)),this.noise=this.buffer(function(e,t){let n=p(5);return a(e,t,()=>n()*2-1)}(e.sampleRate,2)),this.bell=this.buffer(function(e){let t=p(9),n=i(50),r=s(e,3e3),c=[[.5,.7,.8],[1,1,1.1],[1.19,.8,1.4],[1.5,.45,2],[2,.9,1.7],[2.51,.35,3],[2.74,.3,3.2],[3.76,.3,4.5],[4.07,.25,5],[5.4,.18,8]];return o(a(e,4,e=>(c.reduce((t,[r,i,a])=>t+i*Math.sin(x*n*r*e)*Math.exp(-e*a),0)+r(t()*2-1)*4*Math.exp(-e*60))*Math.min(1,(4-e)*5)))}(e.sampleRate))}buffer(...e){let t=this.ctx.createBuffer(e.length,e[0].length,this.ctx.sampleRate);return e.forEach((e,n)=>t.copyToChannel(e,n)),t}string(e,t,n){let r=`${e}${t}${n}`,a=this.strings.get(r);return a||this.strings.set(r,a=this.buffer(function(e,t,n,r,i){let a=p(i),c=new Float32Array(Math.ceil(e*n)),l=r?1500:5200,u=1-Math.exp(-x*l/e),d=x*t/e,f=Math.atan2((1-u)*Math.sin(d),1-(1-u)*Math.cos(d))/d,m=e/t-f,h=Math.floor(m),g=m-h,_=new Float32Array(h+2),v=s(e,r?2600:6500),y=Math.floor(h*.13);for(let e=0;e<=h;e++)_[e]=v(a()*2-1);let b=10**(-3/(t*(r?.32:4.5))),S=0;for(let e=0;e<c.length;e++){let t=e>=h?c[e-h]:_[e]-(e>=y?_[e-y]:0),n=e>h?c[e-h-1]:e===h?0:t;S+=u*(t+(n-t)*g-S),c[e]=e<h?t:S*b}return o(c)}(this.ctx.sampleRate,i(e),t?u:d,t,e*7+n))),a}rehearse(e){for(let t of e)for(let e=0;e<=12;e++)for(let n of f){this.string(t+e,!0,n),this.string(t+e+7,!0,n);for(let r of[0,7,12])this.string(t+e+r,!1,n)}}},_=class{ctx;samples;beat;out;kit;hallIn;echo;pump;guitars;bassIn;bassOut;leadIn;choirIn;organIn;organOut;pipes;constructor(e,t,n){this.ctx=e,this.samples=t,this.beat=n,this.out=e.createGain();let r=e.createDynamicsCompressor();r.threshold.value=-16,r.ratio.value=3,r.attack.value=.012,r.release.value=.14,r.knee.value=8,r.connect(this.out);let i=(t,n=r)=>{let i=e.createGain();return i.gain.value=t,i.connect(n),i},a=e.createConvolver();a.normalize=!0,a.buffer=t.hall,a.connect(i(.8)),this.hallIn=e.createGain(),this.hallIn.connect(a),this.kit=i(.9),this.pump=i(1);let o=e.createDelay(1),s=e.createGain(),c=this.filter(`lowpass`,2600);o.delayTime.value=n*.75,s.gain.value=.38,this.echo=e.createGain(),this.echo.connect(o),o.connect(c),c.connect(s),s.connect(o),c.connect(this.pump),this.guitars=f.map(e=>this.amplifier(e,i(.25))),this.bassIn=e.createGain(),this.bassOut=this.level(.25),this.chain(this.bassIn,this.shaper(h),this.filter(`lowpass`,2e3),this.filter(`highpass`,34),this.bassOut,this.pump),this.leadIn=e.createGain();let l=this.level(.11);this.chain(this.leadIn,this.shaper(h),this.filter(`highpass`,260),this.filter(`peaking`,1900,1,5),this.filter(`lowpass`,6500),l,this.pump),l.connect(this.echo),l.connect(this.hallIn),this.choirIn=e.createGain();let u=this.level(2.6);[[620,1,7],[1080,.6,9],[2500,.28,10],[3300,.16,10],[260,.5,2]].forEach(([e,t,n])=>this.chain(this.choirIn,this.filter(`bandpass`,e,n),this.level(t),u)),u.connect(this.pump);let d=this.level(.9);u.connect(d),d.connect(this.hallIn),this.pipes=e.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.8,.45,.6,.1,.35,0,.3])),this.organIn=e.createGain(),this.organOut=this.level(0),this.chain(this.organIn,this.shaper(h),this.filter(`highpass`,140),this.filter(`lowpass`,4500),this.organOut,this.pump);let p=this.level(.7);this.organOut.connect(p),p.connect(this.hallIn)}filter(e,t,n=.7,r=0){let i=this.ctx.createBiquadFilter();return i.type=e,i.frequency.value=t,i.Q.value=n,i.gain.value=r,i}level(e){let t=this.ctx.createGain();return t.gain.value=e,t}shaper(e){let t=this.ctx.createWaveShaper();return t.curve=e,t.oversample=`4x`,t}chain(...e){e.reduce((e,t)=>e.connect(t))}amplifier(e,t){let n=this.ctx.createGain(),r=this.level(0),i=this.ctx.createStereoPanner();return i.pan.value=e*.85,this.chain(n,this.filter(`highpass`,95),this.filter(`peaking`,750,.8,7),this.shaper(m),r,this.filter(`highpass`,70),this.filter(`peaking`,130,1,7),this.filter(`peaking`,430,1,-6),this.filter(`peaking`,e<0?2300:2700,1.3,3),this.filter(`lowpass`,5200,.9),this.filter(`lowpass`,6e3,.6),i,t),{input:n,gate:r}}play(e,t,n){`drum`in e?this.drum(e.drum,t,e.vol):this.voice(e.voice,e.note,t,e.steps*n,e.vol)}stab(e,t){this.drum(`kick`,t,1),this.drum(`crash`,t,1),this.drum(`tom`,t,1),this.drum(`metal`,t,.7),this.voice(`ring`,e,t,1.9,1),this.voice(`bass`,e,t,1.9,1),this.voice(`choir`,e+24,t,1.6,1)}drum(e,t,n){let r={kick:1.25,snare:.7,hat:.6,metal:.24,tom:.6,crash:.5}[e]*n,i=this.ctx.createBufferSource(),a=this.level(r),o=this.ctx.createStereoPanner();if(i.buffer=this.samples.drums[e],i.playbackRate.value=e===`kick`?1:.985+Math.random()*.03,o.pan.value={kick:0,snare:0,hat:.35,metal:-.45,tom:.15,crash:-.25}[e],this.chain(i,a,o,this.kit),e===`snare`||e===`metal`||e===`tom`){let t=this.level(e===`metal`?.8:.35);a.connect(t),t.connect(this.hallIn)}e===`kick`&&(this.pump.gain.setValueAtTime(1-.5*n,t),this.pump.gain.linearRampToValueAtTime(1,t+.13)),i.start(t)}voice(e,t,n,r,i){e===`chug`||e===`ring`?this.guitar(t,n,r,i,e===`chug`):e===`bass`?this.bass(t,n,r,i):e===`lead`?this.lead(t,n,r,i):e===`arp`?this.arp(t,n,r,i):e===`choir`?this.choir(t,n,r,i):e===`organ`?this.organ(t,n,r,i):e===`bell`?this.bell(t,n,i):e===`drone`?this.drone(t,n,r,i):this.rise(t,n,r,i)}guitar(e,t,n,r,i){this.guitars.forEach(({input:a,gate:o},s)=>{let c=t+(s?.004:0),l=c+(i?n*.82:n-.012);o.gain.setValueAtTime(r*(i?1:.8),c),o.gain.setTargetAtTime(0,l,i?.006:.012),(i?[[0,1],[7,.5]]:[[0,1],[7,.8],[12,.6]]).forEach(([t,n],r)=>{let o=this.ctx.createBufferSource(),u=this.level(n*.6);o.buffer=this.samples.string(e+t,i,f[s]),o.detune.value=(s?5:-4)+Math.random()*3,o.connect(u).connect(a),o.start(c+(i?0:r*.003)),o.stop(l+.06)})})}oscillator(e,t,n,r,i,a=1,o=0){let s=this.ctx.createOscillator(),c=this.level(a);return s.type=e,s.frequency.value=t,s.detune.value=o,s.connect(c).connect(i),s.start(n),s.stop(r),s}envelope(e,t,n,r,i){let a=this.level(0),o=Math.min(r,t*.8);return a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+o),a.gain.setValueAtTime(n,e+t),a.gain.linearRampToValueAtTime(0,e+t+i),a}bass(e,t,n,r){this.bassOut.gain.setValueAtTime(.25*r*(n>.8?.55:1),t);let a=t+n*.95+.03,o=this.envelope(t,n*.95,.55,.004,.02),s=this.filter(`lowpass`,900,3);s.frequency.setValueAtTime(1500,t),s.frequency.exponentialRampToValueAtTime(420,t+Math.min(n,.25)),this.chain(s,o,this.bassIn),this.oscillator(`sawtooth`,i(e),t,a,s,.6),this.oscillator(`square`,i(e+12),t,a,s,.25,6),this.oscillator(`sine`,i(e),t,a,o,.9)}lead(e,t,n,r){let a=t+n+.06,o=this.envelope(t,n,r*.5,.005,.04),s=this.filter(`lowpass`,1500,7);s.frequency.setValueAtTime(500,t),s.frequency.exponentialRampToValueAtTime(3400,t+.05),s.frequency.exponentialRampToValueAtTime(900,t+Math.max(.12,n)),this.chain(s,o,this.leadIn);let c=this.ctx.createGain();c.gain.value=1400,c.connect(s.detune),this.oscillator(`triangle`,3/this.beat,t,a,c);for(let[n,r,o]of[[0,-9,.5],[0,8,.5],[-12,0,.5],[12,4,.2]]){let c=this.oscillator(`sawtooth`,i(e+n),t,a,s,o,r);c.frequency.setValueAtTime(i(e+n-1),t),c.frequency.exponentialRampToValueAtTime(i(e+n),t+.04)}}arp(e,t,n,r){let a=Math.max(.09,n*.8),o=this.envelope(t,a*.3,r*.085,.002,a),s=this.filter(`lowpass`,2600,5),c=this.ctx.createStereoPanner(),l=1700+1100*Math.sin(t*.55);s.frequency.setValueAtTime(l*1.6,t),s.frequency.exponentialRampToValueAtTime(l*.4,t+a),c.pan.value=Math.sin(t*2.1)*.5,this.chain(s,o,c,this.pump),o.connect(this.echo),this.oscillator(`square`,i(e),t,t+a*1.35,s,.6),this.oscillator(`sawtooth`,i(e),t,t+a*1.35,s,.5,9)}choir(e,t,n,r){let a=n<.6,o=this.envelope(t,n*(a?.85:.95),r*.15,a?.025:.16,a?.08:.35),s=t+n+.4;o.connect(this.choirIn);for(let n of[-12,0,7,12])for(let r of[-13,11]){let a=this.oscillator(`sawtooth`,i(e+n),t,s,o,n===12?.25:.5,r+Math.random()*6-3);this.oscillator(`sine`,4.8+Math.random(),t,s,this.vibrato(a))}}organ(e,t,n,r){let a=n>.5,o=t+n+.08,s=this.envelope(t,n*.94,a?.13:.2,.008,.05);this.organOut.gain.setValueAtTime(.12*r,t),s.connect(this.organIn);for(let n of a?[-12,0,7,12]:[0,12]){let r=this.ctx.createOscillator();r.setPeriodicWave(this.pipes),r.frequency.value=i(e+n),r.detune.value=n?4:-4,r.connect(s),r.start(t),r.stop(o)}}bell(e,t,n){let r=this.ctx.createBufferSource(),i=this.level(n*.56),a=this.level(.5);r.buffer=this.samples.bell,r.playbackRate.value=2**((e-50)/12),r.connect(i).connect(this.kit),i.connect(a).connect(this.hallIn),r.start(t)}vibrato(e){let t=this.level(12);return t.connect(e.detune),t}drone(e,t,n,r){let a=this.filter(`lowpass`,420,4),o=this.envelope(t,n,r*.12,.6,.6),s=t+n+.6,c=this.level(1100);this.chain(a,o,this.pump),o.connect(this.hallIn),c.connect(a.detune),this.oscillator(`sine`,.21,t,s,c);for(let[n,r]of[[0,-7],[0,7],[-12,0],[6,3]])this.oscillator(`sawtooth`,i(e+n),t,s,a,n===6?.18:.55,r)}rise(e,t,n,r){let a=this.level(0),o=this.filter(`bandpass`,300,1.6),s=this.ctx.createBufferSource(),c=t+n;a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(r*.2,c-.03),a.gain.linearRampToValueAtTime(0,c),o.frequency.setValueAtTime(250,t),o.frequency.exponentialRampToValueAtTime(6500,c),s.buffer=this.samples.noise,s.loop=!0,s.connect(o).connect(a).connect(this.pump),s.start(t),s.stop(c),a.connect(this.hallIn);let l=this.oscillator(`sawtooth`,i(e),t,c,a,.12);l.frequency.setValueAtTime(i(e),t),l.frequency.exponentialRampToValueAtTime(i(e+24),c)}},v=e=>e.sections.reduce((e,t)=>e+t.bars,0),t=[`00.00.00.0.06-5-`,`00.00.00.0.01---`,`00.00.00.0.06-5-`,`00.00.00.03-1-0-`],n=[`0.000.000.003-1-`,`0.000.000.006-5-`,`0.000.000.008-7-`,`1-1-0.000.00c-b-`],r=[`0-------0..00.1-`,`0-----00.0..6-5-`,`0-------0..00.3-`,`1-------0.0.00.0`],S=[`....X.......X...`],C=[`........X.......`,`........X.....o.`],w=[`x.o.x.o.x.o.x.o.`],T=[`xoxoxoxoxoxoxoxo`],E={name:`Menu`,bpm:124,root:28,loopFrom:2,sections:[{bars:4,drone:!0,kick:[`x..x............`],metal:[`................`,`............o...`]},{bars:4,drone:!0,rise:!0,kick:[`x..x............`,`x..x....x..x....`,`x...x...x...x...`,`x.x.x.x.x...`.padEnd(16,`.`)],arp:[`0.0.0.1.0.0.6.5.`,`0.0.0.1.0.0.6.5.`,`0010001000600050`,`001000100060....`],snare:[`................`,`................`,`o.o.o.o.o.o.x.x.`,`oxoxxxxxXXXX....`]},{bars:8,riff:t,kick:`riff`,snare:S,hat:w,fill:!0},{bars:8,riff:t,kick:`riff`,snare:S,hat:T,metal:[`......x.......x.`],fill:!0,lead:[`0--.....0--.6-5-`,`1--.....1--.....`,`0--.....0--.6-5-`,`3--.3--.1--.0---`]},{bars:8,riff:n,kick:`riff`,snare:S,hat:w,arp:[`0c7c0c7c0c7c3c1c`,`0c7c0c7c0c7c6c5c`,`0c7c0c7c0c7c8c7c`,`1c8c1c8c0c7ccbcb`],fill:!0},{bars:8,riff:n,kick:`riff`,snare:S,hat:T,metal:[`..x...x...x...x.`],choir:[`0-..0-..0-..3-1-`,`0-..0-..0-..6-5-`,`0-..0-..0-..8-7-`,`1---....0-0-c---`],arp:[`0c7c0c7c0c7c3c1c`,`0c7c0c7c0c7c6c5c`,`0c7c0c7c0c7c8c7c`,`1c8c1c8c0c7ccbcb`],fill:!0},{bars:8,riff:t,kick:`riff`,snare:S,hat:T,metal:[`x..x..x..x..x.x.`],choir:[`0---------------`,`1---------------`,`0---------------`,`3-------1-------`],lead:[`0-0-..0-0-..6-5-`,`1-1-..1-1-..0-..`,`0-0-..0-0-..6-5-`,`8-7-6-5-3-1-0---`],fill:!0},{bars:12,drone:!0,bass:[`0---------------`,`0---------------`,`1---------------`,`0-------6-------`],kick:[`x..x............`],metal:[`........o.......`,`............x...`],choir:[`0---------------`,`3---------------`,`1---------------`,`6-------5-------`],arp:[`0.7.0.7.0.7.3.1.`,`0.7.0.7.0.7.3.1.`,`1.8.1.8.1.8.3.1.`,`0.6.0.6.0.5.3.1.`]},{bars:7,drone:!0,rise:!0,riff:[`00.00.00.0.0....`],arp:[`0010001000600050`],hat:w,kick:[`x...x...x...x...`],choir:[`0-..............`,`0-......0-......`],snare:[`....o.......o...`,`....o.......o...`,`..o...o...o...o.`,`..o...o...o...o.`,`o.o.o.o.o.o.o.o.`,`x.x.x.x.x.x.x.x.`,`xxxxxxxxXXXXXXXX`]},{bars:1,choir:[`........0-0-1---`]},{bars:8,riff:r,kick:[`x.......x..xx...`,`x.....xx.x......`,`x.......x..xx...`,`x.......x.x.xx.x`],snare:C,hat:[`x...x...x...x...`],metal:[`....x.......x...`],tom:[`..............xx`],fill:!0},{bars:8,riff:r,kick:`riff`,snare:C,hat:w,metal:[`x..x..x...x..x..`],choir:[`0-------0-----1-`,`0-----------6-5-`,`0-------0-----3-`,`1---------------`],lead:[`0-------........`,`......0-0-..6-5-`,`0-------........`,`1-1-1-1-0-0-0-0-`],fill:!0},{bars:8,riff:n,kick:[`xxxxxxxxxxxxxxxx`],snare:S,hat:w,metal:[`..x...x...x...x.`],choir:[`0---------------`,`0-----------6-5-`,`0-----------8-7-`,`1-------0---c---`],lead:[`0-..0-..0-..3-1-`,`0-..0-..0-..6-5-`,`0-..0-..0-..8-7-`,`1-1-0-0-0-0-c---`],fill:!0}]},D={name:`A Entrada da Aldeia`,bpm:112,root:30,loopFrom:0,intro:{bars:4,drone:!0,kick:[`x..x....x..x....`],metal:[`............o...`]},sections:[{bars:8,riff:[`0.0.00.00.0.3-1-`,`0.0.00.00.0.6---`,`0.0.00.00.0.3-1-`,`0.0.00.08-7-3-1-`],kick:[`x...x..xx...x...`,`x...x..xx...x.x.`],snare:[`....X..o.o..X...`,`....X..o.o..X.oo`],hat:w,metal:[`......x.......x.`],fill:!0,arp:[`0.0.7.0.0.7.3.1.`,`0.0.7.0.0.7.6.6.`],lead:[`................`,`........6---5---`,`................`,`........8-7-3-1-`],choir:[`0---------------`,`0-------6-------`,`0---------------`,`3-------1-------`]},{bars:8,riff:[`0---0.0.0.003-3-`,`1---1.1.0.00....`,`0---0.0.0.006-5-`,`3-3-1-1-0-------`],kick:[`x...x.x.x.xxx...`],snare:S,hat:T,metal:[`..x...x...x...x.`],fill:!0,arp:[`0070007000703010`,`1181118110811010`],lead:[`0-------..3-3-..`,`1-------........`,`0-------..6-5-..`,`3-3-1-1-0-------`],choir:[`0-..0-..0-..3---`,`1---....0-------`,`0-..0-..0-..6-5-`,`3---1---0-------`]}],calm:{bars:4,vol:.55,drone:!0,bass:[`0---------------`,`0---------------`,`3---------------`,`1---------------`],kick:[`x..x............`],metal:[`................`,`............o...`],arp:[`0...7...3...1...`,`0...7...6...5...`,`3...a...7...6...`,`1...8...3...1...`]}},O=[`0.00.00.0.003-1-`,`0.00.00.0.006-7-`,`0.00.00.0.003-1-`,`8-7-6-3-0.001---`],k=[`0-0.3-0.6-0.5-0.`,`0-0.3-0.8-7-6-5-`,`0-0.3-0.6-0.5-0.`,`1-1.1-1.0.000000`],A=[`07c7037c07c7a7c7`,`07c7036c07c7867c`,`07c7037c07c7a7c7`,`18d8148d18d8b8d8`],j={name:`A Praça`,bpm:132,root:29,loopFrom:0,layers:{arp:2},intro:{bars:4,drone:!0,kick:[`x...x...x...x...`],arp:[`0...7...3...7...`,`0.7.3.7.0.7.6.7.`]},sections:[{bars:8,riff:O,kick:[`x..xx..xx..xx.x.`],snare:S,hat:[`..x...x...x...x.`],metal:[`...x......x..x..`],arp:A,fill:!0,lead:[`0--.3--.6--.5--.`,`................`,`0--.3--.8--.7--.`,`c---b---8---7---`],choir:[`0---------------`,`6-------7-------`,`0---------------`,`8-------1-------`]},{bars:8,riff:k,kick:[`x...x...x...x.xx`],snare:[`....X.......X..o`],hat:T,metal:[`..x...x...x...x.`],arp:A,fill:!0,lead:[`0-0-..3-3-..6---`,`5---3---8-7-6-5-`,`0-0-..3-3-..6---`,`1-1-1-1-0-------`],choir:[`0-..3-..6-..5-..`,`0-..3-..8---5---`,`0-..3-..6-..5-..`,`1-------0-------`]}],calm:{bars:4,vol:.55,drone:!0,bass:[`0---------------`,`0---------------`,`8---------------`,`1---------------`],kick:[`x...............`],arp:[`0.7.c.7.3.7.c.7.`,`0.7.c.7.6.7.c.7.`,`8.c.f.c.b.c.f.c.`,`1.8.d.8.4.8.d.8.`]}},M=[`0-------..0.1---`,`0-------..0.6-5-`,`0-----0.3---1---`,`0-------......00`],N=[`0.0.0.001---0.00`,`0.0.0.006---5---`,`0.0.0.003---1---`,`0-------7---6---`],ee=[`0...............`,`................`,`3...............`,`1.......0.......`],te={name:`O Cemitério`,bpm:84,root:26,loopFrom:0,intro:{bars:4,drone:!0,kick:[`x..x............`],bell:[`0...............`]},sections:[{bars:4,riff:M,bell:ee,kick:[`x.......x.x.....`,`x.......x.x.x.x.`],snare:C,hat:[`x...x...x...x...`],metal:[`....x.......x...`],tom:[`..............xx`],fill:!0,arp:[`0.3.7.c.7.3.0.7.`,`0.3.6.c.6.5.3.1.`],lead:[`0-------7-------`,`6-------5-------`,`3-------5-------`,`1---------------`],choir:[`0---------------`,`0-----------6-5-`,`0-------3---1---`,`0---------------`]},{bars:4,riff:N,bell:ee,kick:`riff`,snare:C,hat:w,metal:[`..x...x...x...x.`],fill:!0,arp:[`0.3.7.c.7.3.0.7.`,`0.3.6.c.6.5.3.1.`],lead:[`c-------b-------`,`a-------8-------`,`7-------6-------`,`3-------1-------`],choir:[`0-------1-------`,`0-------6---5---`,`0-------3---1---`,`0-------7---6---`]}],calm:{bars:4,vol:.55,drone:!0,bass:[`0---------------`,`0---------------`,`3---------------`,`1---------------`],bell:ee,kick:[`x..x............`],arp:[`0...3...7...3...`,`0...3...6...5...`,`3...7...a...7...`,`1...5...8...5...`]}},ne={name:`A Igreja`,bpm:150,root:31,loopFrom:0,intro:{bars:4,drone:!0,organ:[`0---------------`,`1---------------`],kick:[`x..x....x..x....`]},sections:[{bars:8,riff:[`0000001-0000003-`,`0000006-5-3-1-0.`,`000000001-1-3-3-`,`8-7-5-3-1-1-0000`],organ:[`0-------3-------`,`6-------5-------`,`0-------8-------`,`8---5---1---0---`],kick:[`x.xxx.xxx.xxx.xx`],snare:S,hat:w,metal:[`......x.......x.`],fill:!0,arp:[`0.c.7.c.3.c.7.c.`,`6.c.5.c.3.c.1.c.`],lead:[`................`,`6---5---3---1---`,`................`,`8-7-5-3-1---0---`],choir:[`0---------------`,`6-------5-------`,`0-------8-------`,`8---5---1---0---`]},{bars:8,riff:[`0---3---5---6---`,`8---7---3---1---`,`0---3---5---8---`,`c---b---8---7---`],organ:[`c.7.a.7.c.8.d.a.`,`f.c.e.a.a.7.8.5.`,`c.7.a.7.c.8.f.c.`,`f.c.e.b.f.c.e.a.`],bass:[`0.003.335.556.66`,`8.887.773.331.11`,`0.003.335.558.88`,`c.ccb.bb8.887.77`],kick:[`xxxxxxxxxxxxxxxx`],snare:S,hat:w,metal:[`..x...x...x...x.`],fill:!0,arp:[`0c7c0c7c0c8c0c7c`],lead:[`c-------f-------`,`c---a-------8---`,`c-------c---f---`,`f---e---c---a---`],choir:[`0---3---5---6---`,`8---7---3---1---`,`0---3---5---8---`,`c---b---8---7---`]}],calm:{bars:4,vol:.55,drone:!0,organ:[`0---------------`,`3-------1-------`,`0---------------`,`6-------5-------`],bass:[`0---------------`,`3-------1-------`,`0---------------`,`6-------5-------`],kick:[`x..x............`]}},re={name:`Os Portões do Castelo`,bpm:120,root:27,loopFrom:1,intro:{bars:4,drone:!0,kick:[`x..x....x..x....`],bell:[`0...............`,`................`],choir:[`0---------------`,`1---------------`]},sections:[{bars:6,drone:!0,rise:!0,riff:[`0.....0.....0.0.`,`0.....0.....1---`],kick:[`x.....x.....x.x.`,`x.....x.x...x.xx`],tom:[`..........x...xx`],hat:w,metal:[`....x.......x...`],bell:[`0...............`,`................`],arp:[`0.0.1.0.0.0.6.5.`],lead:[`................`,`0-------1-------`],choir:[`0---------------`,`1---------------`]},{bars:8,riff:[`0-0.00.06-5-3-1-`,`0-0.00.01---0.00`,`0-0.00.08-7-6-5-`,`3---1---0.0.0000`],bell:[`0...............`,`................`],kick:`riff`,snare:S,hat:T,metal:[`..x...x...x...x.`],fill:!0,arp:[`0c7c0c7c6c5c3c1c`,`0c7c0c7c1c1c0c7c`],lead:[`0-------6-5-3-1-`,`0-------1-------`,`0-------8-7-6-5-`,`3---1---0-------`],choir:[`0-------6-------`,`0-------1-------`,`0-------8-------`,`3---1---0-------`]},{bars:8,riff:[`0.00.00.00.00.00`,`1-------0.00.000`,`0.00.00.00.06-5-`,`3---6---5---1---`],organ:[`0---------------`,`1---------------`,`0---------------`,`3---6---5---1---`],kick:`riff`,snare:S,hat:w,metal:[`x..x..x..x..x.x.`],fill:!0,arp:[`0070007000703010`,`1181118100700070`,`0070007000706050`,`33a366d655c51181`],lead:[`0-..0-..0-..0-..`,`1-------0-------`,`0-..0-..0-..6-5-`,`3---6---5---1---`],choir:[`0-..0-..0-..0-..`,`1-------0-------`,`0-..0-..0-..6-5-`,`3---6---5---1---`]}],calm:{bars:4,vol:.55,drone:!0,bell:ee,organ:[`0---------------`,`0---------------`,`3---------------`,`1---------------`],bass:[`0---------------`,`0---------------`,`3---------------`,`1---------------`],choir:[`0---------------`,`................`,`3---------------`,`1---------------`],kick:[`x..x............`]}},ie={name:`Lorde Vampiro`,bpm:138,root:26,loopFrom:0,sections:[{bars:8,riff:[`0--0--1-0--0--3-`,`0--0--1-6---5---`,`0--0--1-0--0--8-`,`7---6---1---0-00`],bell:[`0...............`,`................`],kick:[`x.xx.xx.x.xx.xx.`],snare:S,hat:w,metal:[`......x.......x.`],fill:!0,choir:[`0-..0-1-0-..0-3-`,`0-..0-1-6---5---`,`0-..0-1-0-..0-8-`,`7---6---1---0---`],lead:[`................`,`0-------6---5---`,`................`,`7---6---1---0---`]},{bars:8,riff:[`0.0000.00000.000`,`1-------1-0-1-3-`,`0.0000.00000.000`,`6-------5-------`],organ:[`0---------------`,`1---------------`,`0---------------`,`6-------5-------`],kick:`riff`,snare:S,hat:T,metal:[`..x...x...x...x.`],fill:!0,choir:[`0---------------`,`1---------------`,`c---------------`,`6-------5-------`],arp:[`0c7c0c6c0c5c0c1c`]}]},ae=[D,j,te,ne,re],oe=e=>ae[e],se=`....X..x..xxXxXX`,ce=`......x..x....x.`,le={kick:`xx.xxx.xxx.xxx.x`,snare:`..X...X...X...X.`,hat:`xoxoxoxoxoxoxoxo`},ue=(e,t)=>e?.[t%e.length];function de(e,t){if(!e||e[t]===`.`||e[t]===`-`)return null;let n=1;for(;e[t+n]===`-`;)n++;return{semi:parseInt(e[t],16),steps:n,held:n>1}}var fe=(e,t)=>({X:1,x:.8,o:.35})[e?.[t]??`.`]??0;function pe(e,t,n,r,i=5,a=!1){let o=[],s=t.vol??1,c=(e,t)=>{t&&o.push({drum:e,vol:t*s})},l=(e,t,n,r=1)=>o.push({voice:e,note:t,steps:n,vol:r*s}),u=de(ue(t.riff,n),r),d=t.fill&&n===t.bars-1,f=a&&!!t.snare;c(`kick`,f?fe(le.kick,r):t.kick===`riff`?u?u.held&&r%4?0:.8:0:fe(ue(t.kick,n),r)),c(`snare`,fe(d?se:f?le.snare:ue(t.snare,n),r)),c(`tom`,fe(d?ce:ue(t.tom,n),r)),r===0&&t.riff&&(n===0||i>=5&&n%4==0)&&c(`crash`,n===0?1:.6);let p=t.bass?de(ue(t.bass,n),r):u;p&&l(`bass`,e.root+p.semi,p.steps),r===0&&t.drone&&n%2==0&&l(`drone`,e.root+12,Math.min(2,t.bars-n)*16),r===0&&t.rise&&n===0&&l(`rise`,e.root+24,t.bars*16);let m=t.riff?i:5;if(m>=2&&(c(`hat`,fe(f?le.hat:ue(t.hat,n),r)),c(`metal`,fe(ue(t.metal,n),r)),u)){let t=u.held&&m>=3;l(t?`ring`:`chug`,e.root+u.semi,t?u.steps:1,m>=3?1:.7)}let h=m>=(e.layers?.lead??4)?de(ue(t.lead,n),r):null,g=m>=(e.layers?.arp??4)?de(ue(t.arp,n),r):null;h&&l(`lead`,e.root+24+h.semi,h.steps),g&&l(`arp`,e.root+36+g.semi,g.steps);let _=de(ue(t.organ,n),r),v=de(ue(t.bell,n),r);_&&l(`organ`,e.root+24+_.semi,_.steps),v&&l(`bell`,e.root+24+v.semi,v.steps);let y=m>=5?de(ue(t.choir,n),r):null;return y&&l(`choir`,e.root+24+y.semi,y.steps),o}var me=class{level=1;rush=!1;floor=1;peak=1;falling=!1;reset(){this.level=this.floor=this.peak=1,this.falling=this.rush=!1}shot(e){this.falling=!e&&this.level>1}kill(e){this.falling=!1,this.level=Math.max(this.level,e,Math.min(this.level+1,this.peak)),this.peak=Math.max(this.peak,this.level)}hurt(){this.falling=!1,this.level=this.peak=this.floor}finish(){this.rush=!0,this.falling=!1,this.level=this.floor=this.peak=5}bar(){this.falling&&(this.level=Math.max(this.floor,this.level-1),this.level===this.floor&&(this.falling=!1,this.peak=this.floor))}},he=.2,ge=2e4,_e=[.72,.8,.9,.95,1],ve=class{ctx;samples;take;playing=`none`;round=oe(0);intensity=new me;wanted=1;away=!1;slow=!1;muffler;distance;ducker;constructor(e,t){this.ctx=e,this.samples=new g(e),this.samples.rehearse([E.root,...new Set([0,1,2,3,4].map(e=>oe(e).root)),ie.root]),this.muffler=e.createBiquadFilter(),this.muffler.type=`lowpass`,this.muffler.frequency.value=ge,this.muffler.Q.value=.5,this.distance=e.createGain(),this.ducker=e.createGain(),this.muffler.connect(this.distance).connect(this.ducker).connect(t)}menu(){this.bullet(!1),this.playing!==`menu`&&(this.playing=`menu`,this.start(E,.05))}cue(e,t){this.bullet(!1),this.playing=`round`,this.round=oe(e),this.intensity.reset(),this.start(this.only(this.round.intro),.02),this.take.band.play({voice:`rise`,note:this.round.root+24,steps:1,vol:1},this.ctx.currentTime+.02,t)}drop(){this.start(this.round,.01,`round`)}lordArrives(){this.start(ie,.6,`lord`)}lordFalls(){this.take?.part===`lord`&&(this.start(this.round,.3,`round`),this.take.step=v({...this.round,sections:this.round.sections.slice(0,this.round.loopFrom)})*16)}rush(){this.intensity.rush||this.intensity.finish()}finale(){this.start(this.only(this.round.calm),2.2),this.take.band.stab(this.round.root,this.ctx.currentTime+.02)}only(e){return{...this.round,sections:[e],loopFrom:0}}start(e,t,n=`scene`){this.cut();let r=new _(this.ctx,this.samples,60/e.bpm);r.out.connect(this.muffler),this.take={song:e,band:r,part:n,step:0,next:this.ctx.currentTime+t}}cut(){let e=this.take?.band.out;e&&(this.take=void 0,e.gain.setTargetAtTime(0,this.ctx.currentTime,.012),setTimeout(()=>e.disconnect(),300))}shot(e){this.intensity.shot(e)}kill(e){this.intensity.kill(e)}hurt(){if(this.intensity.hurt(),this.away)return;let e=this.muffler.frequency,t=this.ctx.currentTime;e.cancelScheduledValues(t),e.setValueAtTime(260,t),e.setValueAtTime(260,t+.35),e.exponentialRampToValueAtTime(ge,t+1.1)}duck(e=.5,t=.12){let n=this.ducker.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(e,r,.008),n.setTargetAtTime(1,r+t,.12)}bullet(e){e!==this.slow&&(this.slow=e,this.away||this.muffle(e?.04:.12))}muffle(e){let t=this.ctx.currentTime,n=this.muffler.frequency;n.cancelScheduledValues(t),n.setTargetAtTime(this.away?420:this.slow?520:ge,t,e)}pause(e){this.away=e;let t=this.ctx.currentTime;this.muffle(.05),this.distance.gain.setTargetAtTime(e?.6:1,t,.05)}update(){let e=this.take,t=this.ctx.currentTime;if(!e)return;let n=(e=>60/e.bpm/4)(e.song);for(;e.next<t-.02;)e.next+=n,e.step++;for(;e.next<t+he;)this.write(e,n),e.next+=n,e.step++}write(e,t){let{section:n,bar:r,s:i}=function(e,t){let n=Math.floor(t/16),r=v(e),i=e.sections.slice(0,e.loopFrom).reduce((e,t)=>e+t.bars,0);n>=r&&(n=i+(n-r)%(r-i));let a=0;for(;n>=e.sections[a].bars;)n-=e.sections[a++].bars;return{section:e.sections[a],bar:n,s:t%16}}(e.song,e.step),a=this.intensity;i===0&&e.step>0&&!this.away&&a.bar(),(i%4==0||a.level<this.wanted||e.step===0)&&(this.wanted=a.level);let o=e.part===`round`?this.wanted:5,s=_e[o-1],c=pe(e.song,n,r,i,o,e.part!==`scene`&&a.rush);for(let n of c)e.band.play({...n,vol:n.vol*s},Math.max(e.next,this.ctx.currentTime),t)}get position(){return{song:this.take?`${this.playing}:${this.take.song.name}`:``,bar:Math.floor((this.take?.step??0)/16),level:this.wanted}}},ye=`revolver.shotgun.sniper.reload_revolver.reload_shotgun.reload_sniper.bolt.click.vampire1.vampire2.vampire3.lunge1.lunge2.die1.die2.die3.hit1.hit2.ghost1.ghost2.ghost3.bride1.bride2.bride3.boss_roar.boss_hit.thunder.step1.step2.hurt.whoosh.rain`.split(`.`),be={revolver:.273,shotgun:.138,sniper:0},xe=class{ctx=new AudioContext;sfx=this.ctx.createGain();music=this.ctx.createGain();wind=this.ctx.createGain();buffers=new Map;noise;rain;world=this.ctx.createGain();score=new ve(this.ctx,this.music);constructor(){let e=this.ctx.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=8,e.connect(this.ctx.destination),this.sfx.connect(this.world).connect(e),this.music.connect(e),this.noise=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate);let t=this.noise.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;this.blow()}async load(){await Promise.all(ye.map(async e=>{try{let t=await fetch(`./assets/sounds/${e}.mp3`);this.buffers.set(e,await this.ctx.decodeAudioData(await t.arrayBuffer()))}catch(t){console.warn(`som em falta:`,e,t)}}))}resume(){this.ctx.resume()}suspend(){this.ctx.suspend()}pause(e){this.world.gain.setTargetAtTime(+!e,this.ctx.currentTime,.02),this.score.pause(e)}update(){this.ctx.state===`running`&&this.score.update()}volumes(e,t){this.sfx.gain.value=e*e,this.music.gain.value=t*t*.8,this.wind.gain.value=.16}play(e,{vol:t=1,rate:n=1,pan:r=0,vary:i=.06,at:a=0,from:o=0}={}){let s=this.buffers.get(e);if(!s||this.ctx.state!==`running`)return;let c=this.ctx.createBufferSource(),l=this.ctx.createGain(),u=this.ctx.createStereoPanner();c.buffer=s,c.playbackRate.value=n*(1+(Math.random()*2-1)*i),l.gain.value=t,u.pan.value=Math.max(-1,Math.min(1,r)),c.connect(l).connect(u).connect(this.sfx),c.start(this.ctx.currentTime+a,o)}any(e,t){this.play(e[Math.random()*e.length|0],t)}shot(e){this.play(e,{vol:e===`revolver`?.8:1,from:be[e]}),e!==`revolver`&&this.score.duck(),e===`sniper`&&this.play(`bolt`,{vol:.5,at:.5})}shoulder(){this.play(`whoosh`,{vol:.16,rate:2.2}),this.play(`click`,{vol:.16,rate:.75,at:.09})}reload(e){this.play(`reload_${e}`,{vol:.7,vary:.02})}footstep(){this.any([`step1`,`step2`],{vol:.35,rate:.8})}monster(e,t,n){let r={vol:t,pan:n};e===`vampire`?this.any([`vampire1`,`vampire2`,`vampire3`],{...r,rate:.85}):e===`lunge`?(this.any([`lunge1`,`lunge2`],r),this.score.duck(.55,.25)):e===`ghost`?this.any([`ghost1`,`ghost2`,`ghost3`],{...r,vol:t*.8}):e===`bride`?this.any([`bride1`,`bride2`,`bride3`],{...r,vol:t*.55,rate:1.1}):e===`roar`?(this.play(`boss_roar`,{...r,vol:1}),this.score.duck(.45,.7)):e===`whoosh`?this.play(`whoosh`,{...r,vol:t*.6}):this.squeak(t,n)}wounded(e){e?this.play(`boss_hit`,{vol:.6}):this.any([`hit1`,`hit2`],{vol:.28})}death(e){e?this.squeak(1,0):this.any([`die1`,`die2`,`die3`],{vol:.8,rate:.9})}hit(e){let t=this.ctx.currentTime+.03,n=e===`kill`?3:2.6;this.tap(t,e===`head`?1.4:1,n),e===`kill`&&this.tap(t+.075,.6,n*1.3)}tap(e,t,n){if(this.ctx.state!==`running`)return;let r=this.ctx.createBufferSource(),i=this.ctx.createBiquadFilter(),a=this.ctx.createGain();r.buffer=this.noise,i.type=`bandpass`,i.frequency.value=3e3*t,i.Q.value=2.5,a.gain.setValueAtTime(1.6*n,e),a.gain.exponentialRampToValueAtTime(.001,e+.04),r.connect(i).connect(a).connect(this.sfx),r.start(e,Math.random()),r.stop(e+.05),this.tone(1900*t,e,.05,.3*n,`triangle`,this.sfx),this.tone(2870*t,e,.035,.16*n,`square`,this.sfx)}squeak(e,t){let n=this.ctx.currentTime;for(let r=0;r<3;r++)this.tone(3400+Math.random()*1400,n+r*.07,.05,.05*e,`square`,this.sfx,-1500,t)}bell(e=.5,t=50){let n=this.ctx.currentTime,r=i(t);[[.5,1,5],[1,.8,4],[1.19,.6,3],[1.5,.35,2.2],[2,.5,2.4],[2.74,.25,1.4],[3.76,.15,.9]].forEach(([t,i,a])=>this.tone(r*2*t,n,a,i*e*.22,`sine`,this.sfx))}tick(e=!1){this.tone(e?880:520,this.ctx.currentTime,.09,.16,`square`,this.sfx)}bullet(e){let t=this.ctx.currentTime;this.score.bullet(e),this.play(`whoosh`,{vol:.9,rate:e?.45:.8,vary:0}),this.tone(e?200:60,t,e?.9:.4,.4,`sine`,this.sfx,e?-155:160),this.tone(e?620:150,t,e?.8:.35,.07,`sawtooth`,this.sfx,e?-540:500)}heartbeat(){let e=this.ctx.currentTime;this.tone(95,e,.16,.45,`sine`,this.sfx,-45),this.tone(80,e+.17,.2,.32,`sine`,this.sfx,-40)}combo(e){let t=this.ctx.currentTime;[62,65,69,74].forEach((n,r)=>this.tone(i(n+e),t+r*.05,.18,.07,`triangle`,this.sfx))}tone(e,t,n,r,i,a,o=0,s=0){if(this.ctx.state!==`running`)return;let c=this.ctx.createOscillator(),l=this.ctx.createGain(),u=this.ctx.createStereoPanner();c.type=i,c.frequency.setValueAtTime(e,t),o&&c.frequency.linearRampToValueAtTime(Math.max(30,e+o),t+n),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(r,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+n),u.pan.value=s,c.connect(l).connect(u).connect(a),c.start(t),c.stop(t+n+.02)}storm(e){if(e===!!this.rain)return;if(this.rain){this.rain.node.stop(),this.rain=void 0;return}let t=this.buffers.get(`rain`);if(!t)return;let n=this.ctx.createBufferSource(),r=this.ctx.createGain();n.buffer=t,n.loop=!0,r.gain.value=.5,n.connect(r).connect(this.sfx),n.start(),this.rain={node:n,gain:r}}thunder(){this.play(`thunder`,{vol:.75,at:.25,vary:.15})}blow(){let e=this.ctx.createBufferSource(),t=this.ctx.createBiquadFilter(),n=this.ctx.createOscillator(),r=this.ctx.createGain();e.buffer=this.noise,e.loop=!0,t.type=`bandpass`,t.frequency.value=420,t.Q.value=2.2,n.frequency.value=.09,r.gain.value=240,n.connect(r).connect(t.frequency),e.connect(t).connect(this.wind).connect(this.sfx),e.start(),n.start()}},Se=`attached`,Ce=1e3,we=1001,Te=1002,P=1003,Ee=1004,et=1005,tt=1006,nt=1007,rt=1008,it=1009,F=1010,at=1011,ot=1012,I=1013,st=1014,L=1015,ct=1016,lt=1017,ut=1018,dt=1020,ft=35902,pt=35899,mt=1021,ht=1022,gt=1023,_t=1026,vt=1027,yt=1028,bt=1029,xt=1030,St=1031,Ct=1033,wt=33776,Tt=33777,Et=33778,en=33779,tn=35840,nn=35841,rn=35842,an=35843,on=36196,sn=37492,cn=37496,ln=37488,un=37489,dn=37490,fn=37491,pn=37808,mn=37809,hn=37810,gn=37811,_n=37812,vn=37813,yn=37814,bn=37815,xn=37816,Sn=37817,Cn=37818,wn=37819,Tn=37820,En=37821,er=36492,tr=36494,nr=36495,rr=36283,ir=36284,ar=36285,or=36286,sr=2200,cr=2201,lr=2202,ur=2300,dr=2301,fr=2302,pr=2303,mr=2400,hr=2401,gr=2402,_r=2500,vr=2501,yr=3200,br=`srgb`,xr=`srgb-linear`,Sr=`linear`,Cr=`srgb`,wr=7680,Tr=35044,Er=35048,ei=2e3;function ti(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ni={};function ri(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ii(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=ii(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=ii(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ai(...e){let t=e.join(` `);t in ni||(ni[t]=!0,R(...e))}var oi={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ci=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),li=1234567,ui=Math.PI/180,di=180/Math.PI;function fi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ci[e&255]+ci[e>>8&255]+ci[e>>16&255]+ci[e>>24&255]+`-`+ci[t&255]+ci[t>>8&255]+`-`+ci[t>>16&15|64]+ci[t>>24&255]+`-`+ci[n&63|128]+ci[n>>8&255]+`-`+ci[n>>16&255]+ci[n>>24&255]+ci[r&255]+ci[r>>8&255]+ci[r>>16&255]+ci[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function pi(e,t){return(e%t+t)%t}function mi(e,t,n){return(1-n)*e+n*t}function hi(e){return 2**Math.floor(Math.log2(e))}function gi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _i(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V={DEG2RAD:ui,RAD2DEG:di,generateUUID:fi,clamp:B,euclideanModulo:pi,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mi,damp:function(e,t,n,r){return mi(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pi(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(li=e);let t=li+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ui},radToDeg:function(e){return e*di},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:hi,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vi,denormalize:_i},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bi.copy(this).projectOnVector(e),this.sub(bi)}reflect(e){return this.sub(bi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bi=new U,xi=new yi,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ai(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Si.makeScale(e,t)),this}rotate(e){return ai(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Si.makeRotation(-e)),this}translate(e,t){return ai(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Si.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Si=new W,Ci=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wi=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ti=function(){let e={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ei(e.r),e.g=Ei(e.g),e.b=Ei(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ea(e.r),e.g=ea(e.g),e.b=ea(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Sr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xr]:{primaries:t,whitePoint:r,transfer:Sr,toXYZ:Ci,fromXYZ:wi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:br},outputColorSpaceConfig:{drawingBufferColorSpace:br}},[br]:{primaries:t,whitePoint:r,transfer:Cr,toXYZ:Ci,fromXYZ:wi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:br}}}),e}();function Ei(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ea(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ta,na=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ta===void 0&&(ta=ti(`canvas`)),ta.width=e.width,ta.height=e.height;let t=ta.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ti(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ei(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ei(t[e]/255)*255):t[e]=Ei(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ra=0,ia=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(aa(r[t].image)):e.push(aa(r[t]))}else e=aa(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function aa(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?na.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var oa=0,sa=new U,ca=class e extends si{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=we,i=we,a=tt,o=rt,s=gt,c=it,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=fi(),this.name=``,this.source=new ia(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sa).x}get height(){return this.source.getSize(sa).y}get depth(){return this.source.getSize(sa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ce:e.x-=Math.floor(e.x);break;case we:e.x=e.x<0?0:1;break;case Te:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ce:e.y-=Math.floor(e.y);break;case we:e.y=e.y<0?0:1;break;case Te:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ca.DEFAULT_IMAGE=null,ca.DEFAULT_MAPPING=300,ca.DEFAULT_ANISOTROPY=1;var la=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new la(0,0,e,t),this.scissorTest=!1,this.viewport=new la(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ca({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ia(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},da=class extends ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends ca{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=we,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pa=class extends da{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new fa(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},ma=class extends ca{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=we,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ha.setFromMatrixColumn(e,0).length(),i=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_a,e,va)}lookAt(e,t,n){let r=this.elements;return xa.subVectors(e,t),xa.lengthSq()===0&&(xa.z=1),xa.normalize(),ya.crossVectors(n,xa),ya.lengthSq()===0&&(Math.abs(n.z)===1?xa.x+=1e-4:xa.z+=1e-4,xa.normalize(),ya.crossVectors(n,xa)),ya.normalize(),ba.crossVectors(xa,ya),r[0]=ya.x,r[4]=ba.x,r[8]=xa.x,r[1]=ya.y,r[5]=ba.y,r[9]=xa.y,r[2]=ya.z,r[6]=ba.z,r[10]=xa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ha.set(r[0],r[1],r[2]).length(),o=ha.set(r[4],r[5],r[6]).length(),s=ha.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ga.copy(this);let c=1/a,l=1/o,u=1/s;return ga.elements[0]*=c,ga.elements[1]*=c,ga.elements[2]*=c,ga.elements[4]*=l,ga.elements[5]*=l,ga.elements[6]*=l,ga.elements[8]*=u,ga.elements[9]*=u,ga.elements[10]*=u,t.setFromRotationMatrix(ga),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ei,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ei,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ha=new U,ga=new G,_a=new U(0,0,0),va=new U(1,1,1),ya=new U,ba=new U,xa=new U,Sa=new G,Ca=new yi,wa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wa.DEFAULT_ORDER=`XYZ`;var Ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ea=0,eo=new U,to=new yi,no=new G,ro=new U,io=new U,ao=new U,oo=new yi,so=new U(1,0,0),co=new U(0,1,0),lo=new U(0,0,1),uo={type:`added`},fo={type:`removed`},po={type:`childadded`,child:null},mo={type:`childremoved`,child:null},ho=!0,go=!0,_o=class e extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=fi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new wa,r=new yi,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=ho,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(so,e)}rotateY(e){return this.rotateOnAxis(co,e)}rotateZ(e){return this.rotateOnAxis(lo,e)}translateOnAxis(e,t){return eo.copy(e).applyQuaternion(this.quaternion),this.position.add(eo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(so,e)}translateY(e){return this.translateOnAxis(co,e)}translateZ(e){return this.translateOnAxis(lo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(no.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?no.lookAt(io,ro,this.up):no.lookAt(ro,io,this.up),this.quaternion.setFromRotationMatrix(no),r&&(no.extractRotation(r.matrixWorld),to.setFromRotationMatrix(no),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uo),po.child=e,this.dispatchEvent(po),po.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fo),mo.child=e,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),no.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),no.multiply(e.parent.matrixWorld)),e.applyMatrix4(no),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uo),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,ao),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,oo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ho}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ho=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),go=e}};_o.DEFAULT_UP=new U(0,1,0);var vo=class extends _o{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yo={type:`move`},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},So={h:0,s:0,l:0},Co={h:0,s:0,l:0};function wo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=br){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ti.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ti.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ti.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ti.workingColorSpace){if(e=pi(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wo(i,r,e+1/3),this.g=wo(i,r,e),this.b=wo(i,r,e-1/3)}return Ti.colorSpaceToWorking(this,r),this}setStyle(e,t=br){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=br){let n=xo[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=br){return Ti.workingToColorSpace(To.copy(this),e),Math.round(B(To.r*255,0,255))*65536+Math.round(B(To.g*255,0,255))*256+Math.round(B(To.b*255,0,255))}getHexString(e=br){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ti.workingColorSpace){Ti.workingToColorSpace(To.copy(this),t);let n=To.r,r=To.g,i=To.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ti.workingColorSpace){return Ti.workingToColorSpace(To.copy(this),t),e.r=To.r,e.g=To.g,e.b=To.b,e}getStyle(e=br){Ti.workingToColorSpace(To.copy(this),e);let t=To.r,n=To.g,r=To.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(So),this.setHSL(So.h+e,So.s+t,So.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(So),e.getHSL(Co),So.s===0&&(So.h=Co.h),Co.s===0&&(Co.h=So.h);let n=mi(So.h,Co.h,t),r=mi(So.s,Co.s,t),i=mi(So.l,Co.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},To=new K;K.NAMES=xo;var Eo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},es=class extends _o{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wa,this.environmentIntensity=1,this.environmentRotation=new wa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ts=new U,ns=new U,rs=new U,is=new U,as=new U,os=new U,ss=new U,cs=new U,ls=new U,us=new U,ds=new la,fs=new la,ps=new la,ms=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ts.subVectors(e,t),r.cross(ts);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ts.subVectors(r,t),ns.subVectors(n,t),rs.subVectors(e,t);let a=ts.dot(ts),o=ts.dot(ns),s=ts.dot(rs),c=ns.dot(ns),l=ns.dot(rs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,is)!==null&&is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,is)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,is.x),s.addScaledVector(a,is.y),s.addScaledVector(o,is.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ds.setScalar(0),fs.setScalar(0),ps.setScalar(0),ds.fromBufferAttribute(e,t),fs.fromBufferAttribute(e,n),ps.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ds,i.x),a.addScaledVector(fs,i.y),a.addScaledVector(ps,i.z),a}static isFrontFacing(e,t,n,r){return ts.subVectors(n,t),ns.subVectors(e,t),ts.cross(ns).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ts.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),ts.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;as.subVectors(r,n),os.subVectors(i,n),cs.subVectors(e,n);let s=as.dot(cs),c=os.dot(cs);if(s<=0&&c<=0)return t.copy(n);ls.subVectors(e,r);let l=as.dot(ls),u=os.dot(ls);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(as,a);us.subVectors(e,i);let f=as.dot(us),p=os.dot(us);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(os,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ss.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ss,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hs=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_s.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_s.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_s.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_s):_s.fromBufferAttribute(r,t),_s.applyMatrix4(e.matrixWorld),this.expandByPoint(_s);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vs.copy(e.boundingBox)),vs.applyMatrix4(e.matrixWorld),this.union(vs)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_s),_s.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ts),Es.subVectors(this.max,Ts),ys.subVectors(e.a,Ts),bs.subVectors(e.b,Ts),xs.subVectors(e.c,Ts),!rc(nc,ys,bs,xs,Es)))return!1;Ss.subVectors(bs,ys),Cs.subVectors(xs,bs),ws.subVectors(ys,xs);let t=[0,-Ss.z,Ss.y,0,-Cs.z,Cs.y,0,-ws.z,ws.y,Ss.z,0,-Ss.x,Cs.z,0,-Cs.x,ws.z,0,-ws.x,-Ss.y,Ss.x,0,-Cs.y,Cs.x,0,-ws.y,ws.x,0];return rc(t,ys,bs,xs,Es)?(ec.crossVectors(Ss,Cs),t=[ec.x,ec.y,ec.z],rc(t,ys,bs,xs,Es)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_s).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_s).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gs=[new U,new U,new U,new U,new U,new U,new U,new U],_s=new U,vs=new hs,ys=new U,bs=new U,xs=new U,Ss=new U,Cs=new U,ws=new U,Ts=new U,Es=new U,ec=new U,tc=new U,nc=[1,0,0,0,1,0,0,0,1];function rc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tc.fromArray(e,a);let o=i.x*Math.abs(tc.x)+i.y*Math.abs(tc.y)+i.z*Math.abs(tc.z),s=t.dot(tc),c=n.dot(tc),l=r.dot(tc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ic=new U,ac=new H,oc=0,sc=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tr,this.updateRanges=[],this.gpuType=L,this.version=0,this._normalizationScale=e===void 0?void 0:gi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXYZ(t,ic.x,ic.y,ic.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix4(e),this.setXYZ(t,ic.x,ic.y,ic.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyNormalMatrix(e),this.setXYZ(t,ic.x,ic.y,ic.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.transformDirection(e),this.setXYZ(t,ic.x,ic.y,ic.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_i(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vi(e,this.array):Math.round(e*t)}},cc=class extends sc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lc=class extends sc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends sc{constructor(e,t,n){super(new Float32Array(e),t,n)}},uc=new hs,dc=new U,fc=new U,pc=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dc.subVectors(e,this.center);let t=dc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dc.copy(e.center).add(fc)),this.expandByPoint(dc.copy(e.center).sub(fc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mc=0,hc=new G,gc=new _o,_c=new U,vc=new hs,yc=new hs,bc=new U,xc=new U,Sc=new U,Cc=class e extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=fi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?lc:cc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hc.makeRotationFromQuaternion(e),this.applyMatrix4(hc),this}rotateX(e){return hc.makeRotationX(e),this.applyMatrix4(hc),this}rotateY(e){return hc.makeRotationY(e),this.applyMatrix4(hc),this}rotateZ(e){return hc.makeRotationZ(e),this.applyMatrix4(hc),this}translate(e,t,n){return hc.makeTranslation(e,t,n),this.applyMatrix4(hc),this}scale(e,t,n){return hc.makeScale(e,t,n),this.applyMatrix4(hc),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_c).negate(),this.translate(_c.x,_c.y,_c.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vc.setFromBufferAttribute(n),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,vc.min),Sc.addVectors(this.boundingBox.max,vc.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(Sc)):(this.boundingBox.expandByPoint(vc.min),this.boundingBox.expandByPoint(vc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(vc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yc.setFromBufferAttribute(n),this.morphTargetsRelative?(xc.addVectors(vc.min,yc.min),Sc.addVectors(vc.max,yc.max),vc.expandByPoint(xc),vc.expandByPoint(Sc)):(vc.expandByPoint(yc.min),vc.expandByPoint(yc.max))}vc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bc.fromBufferAttribute(a,t),o&&(_c.fromBufferAttribute(e,t),bc.add(_c)),r=Math.max(r,n.distanceToSquared(bc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new sc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new sc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bc.fromBufferAttribute(e,t),bc.normalize(),e.setXYZ(t,bc.x,bc.y,bc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sc(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Tr,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=fi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ec=new U,el=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gi(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix4(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.applyNormalMatrix(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.transformDirection(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ri(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new sc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ri(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_i(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vi(e,this.data.array):Math.round(e*t)}},tl=new U,nl=new U,rl=new W,il=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=tl.subVectors(n,t).cross(nl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(tl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rl.getNormalMatrix(e),r=this.coplanarPoint(tl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},al=0,ol=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=fi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new il().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},sl=class extends ol{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cl,ll=new U,ul=new U,dl=new U,fl=new H,pl=new H,ml=new G,hl=new U,gl=new U,_l=new U,vl=new H,yl=new H,bl=new H,xl=class extends _o{constructor(e=new sl){if(super(),this.isSprite=!0,this.type=`Sprite`,cl===void 0){cl=new Cc;let e=new wc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);cl.setIndex([0,1,2,0,2,3]),cl.setAttribute(`position`,new el(e,3,0,!1)),cl.setAttribute(`uv`,new el(e,2,3,!1))}this.geometry=cl,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ul.setFromMatrixScale(this.matrixWorld),ml.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),dl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ul.multiplyScalar(-dl.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Sl(hl.set(-.5,-.5,0),dl,a,ul,r,i),Sl(gl.set(.5,-.5,0),dl,a,ul,r,i),Sl(_l.set(.5,.5,0),dl,a,ul,r,i),vl.set(0,0),yl.set(1,0),bl.set(1,1);let o=e.ray.intersectTriangle(hl,gl,_l,!1,ll);if(o===null&&(Sl(gl.set(-.5,.5,0),dl,a,ul,r,i),yl.set(0,1),(o=e.ray.intersectTriangle(hl,_l,gl,!1,ll))===null))return;let s=e.ray.origin.distanceTo(ll);s<e.near||s>e.far||t.push({distance:s,point:ll.clone(),uv:ms.getInterpolation(ll,hl,gl,_l,vl,yl,bl,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Sl(e,t,n,r,i,a){fl.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?pl.copy(fl):(pl.x=a*fl.x-i*fl.y,pl.y=i*fl.x+a*fl.y),e.copy(t),e.x+=pl.x,e.y+=pl.y,e.applyMatrix4(ml)}var Cl=new U,wl=new U,Tl=new U,El=new U,eu=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cl.copy(this.origin).addScaledVector(this.direction,t),Cl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wl.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),El.copy(this.origin).sub(wl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Tl),o=El.dot(this.direction),s=-El.dot(Tl),c=El.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wl).addScaledVector(Tl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Cl.subVectors(e.center,this.origin);let n=Cl.dot(this.direction),r=Cl.dot(Cl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tu=class extends ol{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nu=new G,ru=new eu,iu=new pc,au=new U,ou=new U,su=new U,cu=new U,lu=new U,uu=new U,du=new U,fu=new H,pu=new H,mu=new H,hu=new la,gu=new la,_u=new U,vu=new U,yu=class extends _o{constructor(e=new Cc,t=new tu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hu.fromBufferAttribute(a[e],t),o?gu.addScaledVector(hu,r):gu.addScaledVector(hu.sub(n),r))}n.add(gu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(i),ru.copy(e.ray).recast(e.near),iu.containsPoint(ru.origin)===!1&&(ru.intersectSphere(iu,au)===null||ru.origin.distanceToSquared(au)>(e.far-e.near)**2)||(nu.copy(i).invert(),ru.copy(e.ray).applyMatrix4(nu),(n.boundingBox===null||ru.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ru)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=bu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=bu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=bu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=bu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ou),e.getVertexAttribute(`position`,c,su),e.getVertexAttribute(`position`,l,cu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vu.copy(s),vu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vu);return c<n.near||c>n.far?null:{distance:c,point:vu.clone(),object:e}}(e,t,n,r,ou,su,cu,_u);if(u){let t=new U;ms.getBarycoord(_u,ou,su,cu,t),i&&(e.getVertexAttribute(`uv`,s,fu),e.getVertexAttribute(`uv`,c,pu),e.getVertexAttribute(`uv`,l,mu),u.uv=new H().addScaledVector(fu,t.x).addScaledVector(pu,t.y).addScaledVector(mu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fu),e.getVertexAttribute(`uv1`,c,pu),e.getVertexAttribute(`uv1`,l,mu),u.uv1=new H().addScaledVector(fu,t.x).addScaledVector(pu,t.y).addScaledVector(mu,t.z)),o&&(e.getVertexAttribute(`normal`,s,lu),e.getVertexAttribute(`normal`,c,uu),e.getVertexAttribute(`normal`,l,du),u.normal=new U().addScaledVector(lu,t.x).addScaledVector(uu,t.y).addScaledVector(du,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};ms.getNormal(ou,su,cu,n.normal),u.face=n,u.barycoord=t}return u}var xu=new la,Su=new la,Cu=new la,wu=new la,Tu=new la,Eu=new U,ed=new pc,td=new G,nd=new eu,rd=class extends yu{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=Se,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hs),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Eu),this.boundingBox.expandByPoint(Eu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Eu),this.boundingSphere.expandByPoint(Eu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ed.copy(this.boundingSphere),ed.applyMatrix4(r),e.ray.intersectsSphere(ed)!==!1&&(td.copy(r).invert(),nd.copy(e.ray).applyMatrix4(td),this.boundingBox===null||nd.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,nd))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Tu.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Tu),n.x=Tu.x,n.y=Tu.y,n.z=Tu.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new la,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Su.fromBufferAttribute(r.attributes.skinIndex,e),Cu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(xu.copy(t),t.set(0,0,0,0)):(xu.set(t.x,t.y,t.z,1),t.set(0,0,0)),xu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Cu.getComponent(e);if(r!==0){let i=Su.getComponent(e);wu.copy(xu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(wu,r)}}return t.isVector4&&(t.w=xu.w),t.applyMatrix4(this.bindMatrixInverse)}},id=class extends _o{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ad=class extends ca{constructor(e=null,t=1,n=1,r,i,a,o,s,c=P,l=P,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},od=new G,sd=new G,cd=class e{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:sd;od.multiplyMatrices(i,t[r]),od.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ad(t,e,e,gt,L);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new id),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ld=class extends sc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ud=new G,dd=new G,fd=[],pd=new hs,md=new G,hd=new yu,gd=new pc,_d=class extends yu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ld(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,md)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ud),pd.copy(e.boundingBox).applyMatrix4(ud),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ud),gd.copy(e.boundingSphere).applyMatrix4(ud),this.boundingSphere.union(gd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hd.geometry=this.geometry,hd.material=this.material,hd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gd.copy(this.boundingSphere),gd.applyMatrix4(n),e.ray.intersectsSphere(gd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ud),dd.multiplyMatrices(n,ud),hd.matrixWorld=dd,hd.raycast(e,fd);for(let e=0,n=fd.length;e<n;e++){let n=fd[e];n.instanceId=i,n.object=this,t.push(n)}fd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ld(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ad(new Float32Array(r*this.count),r,this.count,yt,L));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vd=new pc,yd=new H(.5,.5),bd=new U,xd=class{constructor(e=new il,t=new il,n=new il,r=new il,i=new il,a=new il){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vd)}intersectsSprite(e){return vd.center.set(0,0,0),vd.radius=.7071067811865476+yd.distanceTo(e.center),vd.applyMatrix4(e.matrixWorld),this.intersectsSphere(vd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bd.x=r.normal.x>0?e.max.x:e.min.x,bd.y=r.normal.y>0?e.max.y:e.min.y,bd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new G,Cd=class e{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xd),n[e].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},wd=class extends ol{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Td=new U,Ed=new U,ef=new G,tf=new eu,nf=new pc,rf=new U,af=new U,of=class extends _o{constructor(e=new Cc,t=new wd){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Td.fromBufferAttribute(t,e-1),Ed.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Td.distanceTo(Ed);e.setAttribute(`lineDistance`,new q(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nf.copy(n.boundingSphere),nf.applyMatrix4(r),nf.radius+=i,e.ray.intersectsSphere(nf)===!1)return;ef.copy(r).invert(),tf.copy(e.ray).applyMatrix4(ef);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=sf(this,e,tf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=sf(this,e,tf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=sf(this,e,tf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=sf(this,e,tf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Td.fromBufferAttribute(s,i),Ed.fromBufferAttribute(s,a),n.distanceSqToSegment(Td,Ed,rf,af)>r)return;rf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(rf);if(!(c<t.near||c>t.far))return{distance:c,point:af.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var cf=new U,lf=new U,uf=class extends of{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)cf.fromBufferAttribute(t,e),lf.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+cf.distanceTo(lf);e.setAttribute(`lineDistance`,new q(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},df=class extends of{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ff=class extends ol{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pf=new G,mf=new eu,hf=new pc,gf=new U,_f=class extends _o{constructor(e=new Cc,t=new ff){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hf.copy(n.boundingSphere),hf.applyMatrix4(r),hf.radius+=i,e.ray.intersectsSphere(hf)===!1)return;pf.copy(r).invert(),mf.copy(e.ray).applyMatrix4(pf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gf.fromBufferAttribute(l,n),vf(gf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gf.fromBufferAttribute(l,a),vf(gf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vf(e,t,n,r,i,a,o){let s=mf.distanceSqToPoint(e);if(s<n){let n=new U;mf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yf=class extends ca{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bf=class extends ca{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xf=class extends ca{constructor(e,t,n=st,r,i,a,o=P,s=P,c,l=_t,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ia(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sf=class extends xf{constructor(e,t=st,n=301,r,i,a=P,o=P,s,c=_t){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cf=class extends ca{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wf=class e extends Cc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tf=class e extends Cc{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new q(o,3)),this.setAttribute(`normal`,new q(s,3)),this.setAttribute(`uv`,new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ef=class e extends Cc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ep=class e extends Cc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tp=class e extends ep{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},np=class e extends Cc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},rp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ip=class extends rp{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ap=class extends ip{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function op(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var sp=new U,cp=new U,lp=new op,up=new op,dp=new op,fp=class extends rp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(cp.subVectors(n[0],n[1]).add(n[0]),s=cp);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(sp.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=sp),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),lp.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),up.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),dp.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(lp.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),up.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),dp.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(lp.calc(o),up.calc(o),dp.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function mp(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function hp(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var gp=class extends rp{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(hp(e,n.x,r.x,i.x,a.x),hp(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_p=class extends rp{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(hp(e,n.x,r.x,i.x,a.x),hp(e,n.y,r.y,i.y,a.y),hp(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vp=class extends rp{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yp=class extends rp{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bp=class extends rp{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(mp(e,n.x,r.x,i.x),mp(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xp=class extends rp{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(mp(e,n.x,r.x,i.x),mp(e,n.y,r.y,i.y),mp(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sp=class extends rp{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(pp(a,o.x,s.x,c.x,l.x),pp(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Cp=Object.freeze({__proto__:null,ArcCurve:ap,CatmullRomCurve3:fp,CubicBezierCurve:gp,CubicBezierCurve3:_p,EllipseCurve:ip,LineCurve:vp,LineCurve3:yp,QuadraticBezierCurve:bp,QuadraticBezierCurve3:xp,SplineCurve:Sp}),wp=class extends rp{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Cp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Cp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Tp=class extends wp{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vp(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new bp(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new gp(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Sp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ip(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ep=class extends Tp{constructor(e){super(e),this.uuid=fi(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Tp().fromJSON(n))}return this}};function em(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=tm(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=tm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(fm(o))}i.sort(cm);for(let e=0;e<i.length;e++)n=lm(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return rm(a,o,n,s,c,l,0),o}function tm(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cm(i/r|0,e[i],e[i+1],a);return a&&_m(a,a.next)&&(wm(a),a=a.next),a}function nm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(_m(n,n.next)||gm(n.prev,n,n.next)===0)){if(wm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function rm(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=dm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?am(e,r,i,a):im(e))t.push(c.i,e.i,l.i),wm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=om(nm(e),t),rm(e,t,n,r,i,a,2)):o===2&&sm(e,t,n,r,i,a):rm(nm(e),t,n,r,i,a,1);break}}}function im(e){let t=e.prev,n=e.next;if(gm(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&mm(r,o,i,s,a,c,p.x,p.y)&&gm(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function am(e,t,n,r){let i=e.prev,a=e.next;if(gm(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=dm(f,p,t,n,r),_=dm(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mm(o,l,s,u,c,d,v.x,v.y)&&gm(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mm(o,l,s,u,c,d,y.x,y.y)&&gm(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mm(o,l,s,u,c,d,v.x,v.y)&&gm(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mm(o,l,s,u,c,d,y.x,y.y)&&gm(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function om(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_m(r,i)&&vm(r,n,n.next,i)&&xm(r,i)&&xm(i,r)&&(t.push(r.i,n.i,i.i),wm(n),wm(n.next),n=e=i),n=n.next}while(n!==e);return nm(n)}function sm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hm(o,e)){let s=Sm(o,e);o=nm(o,o.next),s=nm(s,s.next),rm(o,t,n,r,i,a,0),rm(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function cm(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function lm(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_m(e,n))return n;do{if(_m(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&um(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Sm(n,e);return nm(r,r.next),nm(n,n.next)}function um(e,t){return gm(e.prev,e,t.prev)<0&&gm(t.next,e,e.next)<0}function dm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function fm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function mm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pm(e,t,n,r,i,a,o,s)}function hm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(xm(e,t)&&xm(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(gm(e.prev,e,t.prev)||gm(e,t.prev,t))||_m(e,t)&&gm(e.prev,e,e.next)>0&&gm(t.prev,t,t.next)>0)}function gm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _m(e,t){return e.x===t.x&&e.y===t.y}function vm(e,t,n,r){let i=bm(gm(e,t,n)),a=bm(gm(e,t,r)),o=bm(gm(n,r,e)),s=bm(gm(n,r,t));return!!(i!==a&&o!==s||i===0&&ym(e,n,t)||a===0&&ym(e,r,t)||o===0&&ym(n,e,r)||s===0&&ym(n,t,r))}function ym(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function bm(e){return e>0?1:e<0?-1:0}function xm(e,t){return gm(e.prev,e,e.next)<0?gm(e,t,e.next)>=0&&gm(e,e.prev,t)>=0:gm(e,t,e.prev)<0||gm(e,e.next,t)<0}function Sm(e,t){let n=Tm(e.i,e.x,e.y),r=Tm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cm(e,t,n,r){let i=Tm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Tm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Em=class{static triangulate(e,t,n=2){return em(e,t,n)}},eh=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];th(e),nh(n,e);let a=e.length;t.forEach(th);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,nh(n,t[e]);let o=Em.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function th(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function nh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var rh=class e extends np{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ih=class e extends Cc{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`uv`,new q(o,2)),this.setAttribute(`normal`,new q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ah=class e extends Cc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},oh=class e extends Cc{constructor(e=new Ep([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new q(r,3)),this.setAttribute(`normal`,new q(i,3)),this.setAttribute(`uv`,new q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;eh.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];eh.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=eh.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},sh=class e extends Cc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ch=class e extends Cc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lh=class e extends Cc{constructor(e=new xp(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Cp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function uh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fh(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function dh(e){let t={};for(let n=0;n<e.length;n++){let r=uh(e[n]);for(let e in r)t[e]=r[e]}return t}function fh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ph(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ti.workingColorSpace}var mh={clone:uh,merge:dh},hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_h=class extends ol{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hh,this.fragmentShader=gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uh(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new la().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vh=class extends _h{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yh=class extends ol{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bh=class extends yh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return B(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xh=class extends ol{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sh=class extends ol{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ch(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Th(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function Eh(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var eg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tg=class extends eg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mr,endingEnd:mr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hr:i=e,o=2*t-n;break;case gr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case hr:a=e,s=2*n-t;break;case gr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ng=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rg=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ig=class extends eg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sg(n,t,g,y,r);i[p]=ag(x,o,_,b,m)}return i}};function ag(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function og(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ag(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=og(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ch(t,this.TimeBufferType),this.values=Ch(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ch(e.times,Array),values:Ch(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wh(e.settings)&&(n.settings={inTangents:Ch(e.settings.inTangents,Array),outTangents:Ch(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ng(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ig(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case fr:t=this.InterpolantFactoryMethodSmooth;break;case pr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return fr;case this.InterpolantFactoryMethodBezier:return pr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wh(this.settings)&&(lg(this.settings.inTangents,e),lg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wh(this.settings)&&(ug(this.settings.inTangents,e),ug(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===fr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ug(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cg.prototype.ValueTypeName=``,cg.prototype.TimeBufferType=Float32Array,cg.prototype.ValueBufferType=Float32Array,cg.prototype.DefaultInterpolation=dr;var dg=class extends cg{constructor(e,t,n){super(e,t,n)}};dg.prototype.ValueTypeName=`bool`,dg.prototype.ValueBufferType=Array,dg.prototype.DefaultInterpolation=ur,dg.prototype.InterpolantFactoryMethodLinear=void 0,dg.prototype.InterpolantFactoryMethodSmooth=void 0;var fg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};fg.prototype.ValueTypeName=`color`;var pg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};pg.prototype.ValueTypeName=`number`;var mg=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yi.slerpFlat(i,0,a,c-o,a,c,s);return i}},hg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mg(this.times,this.values,this.getValueSize(),e)}};hg.prototype.ValueTypeName=`quaternion`,hg.prototype.InterpolantFactoryMethodSmooth=void 0;var gg=class extends cg{constructor(e,t,n){super(e,t,n)}};gg.prototype.ValueTypeName=`string`,gg.prototype.ValueBufferType=Array,gg.prototype.DefaultInterpolation=ur,gg.prototype.InterpolantFactoryMethodLinear=void 0,gg.prototype.InterpolantFactoryMethodSmooth=void 0;var _g=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};_g.prototype.ValueTypeName=`vector`;var vg=class{constructor(e=``,t=-1,n=[],r=_r){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(yg(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(cg.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Th(o);o=Eh(o,1,c),s=Eh(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new pg(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function yg(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return pg;case`vector`:case`vector2`:case`vector3`:case`vector4`:return _g;case`color`:return fg;case`quaternion`:return hg;case`bool`:case`boolean`:return dg;case`string`:return gg}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),wh(e.settings)&&(n.settings={inTangents:Ch(e.settings.inTangents,Float32Array),outTangents:Ch(e.settings.outTangents,Float32Array)}),n}var bg={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(xg(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!xg(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function xg(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Sg=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Cg=class{constructor(e){this.manager=e===void 0?Sg:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cg.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var wg={},Tg=class extends Error{constructor(e,t){super(e),this.response=t}},Eg=class extends Cg{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=bg.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(wg[e]!==void 0){wg[e].push({onLoad:t,onProgress:n,onError:r});return}wg[e]=[],wg[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&R(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=wg[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Tg(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{bg.add(`file:${e}`,t);let n=wg[e];delete wg[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=wg[e];if(n===void 0)throw this.manager.itemError(e),t;delete wg[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},e_=new WeakMap,t_=class extends Cg{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bg.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=e_.get(a);e===void 0&&(e=[],e_.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ti(`img`);function s(){l(),t&&t(this);let n=e_.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}e_.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),bg.remove(`image:${e}`);let n=e_.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}e_.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bg.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},n_=class extends Cg{constructor(e){super(e)}load(e,t,n,r){let i=new ca,a=new t_(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},r_=class extends _o{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},i_=class extends r_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_o.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},a_=new G,o_=new U,s_=new U,c_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=it,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xd,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new la(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;o_.setFromMatrixPosition(e.matrixWorld),t.position.copy(o_),s_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){a_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(a_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(a_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},l_=new U,u_=new yi,d_=new U,f_=class extends _o{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(l_,u_,d_),d_.x===1&&d_.y===1&&d_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(l_,u_,d_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(l_,u_,d_),d_.x===1&&d_.y===1&&d_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(l_,u_,d_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},p_=new U,m_=new H,h_=new H,g_=class extends f_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=di*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ui*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return di*2*Math.atan(Math.tan(ui*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){p_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(p_.x,p_.y).multiplyScalar(-e/p_.z),p_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(p_.x,p_.y).multiplyScalar(-e/p_.z)}getViewSize(e,t){return this.getViewBounds(e,m_,h_),t.subVectors(h_,m_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ui*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},__=class extends c_{constructor(){super(new g_(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=di*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},v_=class extends r_{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(_o.DEFAULT_UP),this.updateMatrix(),this.target=new _o,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new __}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},y_=class extends c_{constructor(){super(new g_(90,1,.5,500)),this.isPointLightShadow=!0}},b_=class extends r_{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new y_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},x_=class extends f_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},S_=class extends c_{constructor(){super(new x_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},C_=class extends r_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_o.DEFAULT_UP),this.updateMatrix(),this.target=new _o,this.shadow=new S_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},w_=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},T_=class extends Cc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},E_=new WeakMap,e1=class extends Cg{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&R(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&R(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bg.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{E_.has(a)===!0?(r&&r(E_.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return bg.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),E_.set(s,t),bg.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});bg.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},t1=-90,n1=1,r1=class extends _o{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new g_(t1,n1,e,t);r.layers=this.layers,this.add(r);let i=new g_(t1,n1,e,t);i.layers=this.layers,this.add(i);let a=new g_(t1,n1,e,t);a.layers=this.layers,this.add(a);let o=new g_(t1,n1,e,t);o.layers=this.layers,this.add(o);let s=new g_(t1,n1,e,t);s.layers=this.layers,this.add(s);let c=new g_(t1,n1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},i1=class extends g_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},a1=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){yi.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;yi.multiplyQuaternionsFlat(e,a,e,t,e,n),yi.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},o1=RegExp(`[\\[\\]\\.:\\/]`,`g`),s1=`[^\\[\\]\\.:\\/]`,c1=`((?:WC+[\\/:])*)`.replace(`WC`,s1),l1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,s1),u1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,s1),d1=RegExp(`^`+c1+`([^\\[\\]:\\/]+)?`+l1+u1+`$`),f1=[`material`,`materials`,`bones`,`map`],p1=[`__proto__`,`constructor`,`prototype`],m1=class{constructor(e,t,n){let r=n||h1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},h1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(o1,``)}static parseTrackName(e){let t=d1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);f1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(p1.includes(r)||p1.includes(n.objectIndex)||p1.includes(i)||p1.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};h1.Composite=m1,h1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},h1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},h1.prototype.GetterByBindingType=[h1.prototype._getValue_direct,h1.prototype._getValue_array,h1.prototype._getValue_arrayElement,h1.prototype._getValue_toArray],h1.prototype.SetterByBindingTypeAndVersioning=[[h1.prototype._setValue_direct,h1.prototype._setValue_direct_setNeedsUpdate,h1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[h1.prototype._setValue_array,h1.prototype._setValue_array_setNeedsUpdate,h1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[h1.prototype._setValue_arrayElement,h1.prototype._setValue_arrayElement_setNeedsUpdate,h1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[h1.prototype._setValue_fromArray,h1.prototype._setValue_fromArray_setNeedsUpdate,h1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g1=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:mr,endingEnd:mr};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=cr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case vr:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case _r:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===lr;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=hr,r.endingEnd=hr):(r.endingStart=e?this.zeroSlopeAtStart?hr:mr:gr,r.endingEnd=t?this.zeroSlopeAtEnd?hr:mr:gr),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},_1=new Float32Array(1),v1=class extends si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new a1(h1.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ng(new Float32Array(2),new Float32Array(2),1,_1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?vg.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?_r:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new g1(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?vg.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},y1=new G,b1=class{constructor(e,t,n=0,r=1/0){this.ray=new eu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return y1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(y1),this}intersectObject(e,t=!0,n=[]){return S1(e,this,n,t),n.sort(x1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)S1(e[r],this,n,t);return n.sort(x1),n}};function x1(e,t){return e.distance-t.distance}function S1(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)S1(r[e],t,n,!0)}}function C1(e,t,n,r){let i=function(e){switch(e){case it:case F:return{byteLength:1,components:1};case ot:case at:case ct:return{byteLength:2,components:1};case lt:case ut:return{byteLength:2,components:4};case st:case I:case L:return{byteLength:4,components:1};case ft:case pt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case mt:return e*t;case yt:case bt:return e*t/i.components*i.byteLength;case xt:case St:return e*t*2/i.components*i.byteLength;case ht:return e*t*3/i.components*i.byteLength;case gt:case Ct:return e*t*4/i.components*i.byteLength;case wt:case Tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Et:case en:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nn:case an:return Math.max(e,16)*Math.max(t,8)/4;case tn:case rn:return Math.max(e,8)*Math.max(t,8)/2;case on:case sn:case ln:case un:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cn:case dn:case fn:case pn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Sn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Cn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Tn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case En:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case er:case tr:case nr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rr:case ir:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ar:case or:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function w1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function T1(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},E1=class extends da{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wf(5,5,5),i=new _h({name:`CubemapFromEquirect`,uniforms:uh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new yu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=tt),new r1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},e0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new r1(1,10,null),this._boxMesh=new yu(new wf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function t0(e,t,n){return new E1(e,{minFilter:rt,generateMipmaps:t,type:ct,colorSpace:xr,depthBuffer:n})}function n0(e,t,n){return new _h({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function r0(e){return n0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function i0(e){return n0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a0=256,o0=256,s0=512,c0=class{constructor(e){this._cubeMapGenerator=new e0(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hi(6/i),16),a0),o=Math.min(2*a,o0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=t0(a,!1,!1),n.texture.minFilter=tt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=n0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hi(n),o0),s0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=t0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},l0={basic:{uniforms:dh([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:dh([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:dh([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:dh([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:dh([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new K(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:dh([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:dh([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:dh([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:dh([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:dh([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:dh([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:dh([Y.common,Y.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:dh([Y.lights,Y.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};l0.physical={uniforms:dh([l0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var u0={r:0,b:0,g:0},d0=new G,f0=new W;f0.set(-1,0,0,0,1,0,0,0,1);function p0(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new c0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(u0,ph(e)),n.buffers.color.setClear(u0.r,u0.g,u0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new yu(new wf(1,1,1),new _h({name:`BackgroundCubeMaterial`,uniforms:uh(l0.backgroundCube.uniforms),vertexShader:l0.backgroundCube.vertexShader,fragmentShader:l0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(f0),l.material.toneMapped=Ti.getTransfer(i.colorSpace)!==Cr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new yu(new ah(2,2),new _h({name:`BackgroundMaterial`,uniforms:uh(l0.background.uniforms),vertexShader:l0.background.vertexShader,fragmentShader:l0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ti.getTransfer(i.colorSpace)!==Cr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function m0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function h0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function g0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function _0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new il,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var v0=256,y0=3,b0=20,x0=256,S0=16,C0=3,w0=new U,T0=new K,E0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new e0(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=w0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(T0));let h=new r1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(v0,hi(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?v0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=t0(e,!1,!1),n=Math.log2(e)-y0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=t0(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=n0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/S0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-C0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(x0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ev(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new E0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new E0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new E1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function tv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ai(`WebGLRenderer: `+e+` extension not supported.`),t}}}function nv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lc:cc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function rv(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function iv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function av(e,t,n){let r=new WeakMap,i=new la;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fa(h,p,m,u);g.type=L,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ov(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var sv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function cv(e,t,n,r,i,a){let o=new da(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cc;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new vh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new yu(u,d),p=new x_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new da(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}),c=new da(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xf(t,n),a===!0&&(l.format=vt,l.type=dt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ti.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=sv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var lv=new ca,uv=new xf(1,1),dv=new Sf(1),fv=new fa,pv=new ma,mv=new yf,hv=[],gv=[],_v=new Float32Array(16),vv=new Float32Array(9),yv=new Float32Array(4);function bv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hv[i];if(a===void 0&&(a=new Float32Array(i),hv[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cv(e,t){let n=gv[t];n===void 0&&(n=new Int32Array(t),gv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xv(n,t))return;e.uniform2fv(this.addr,t),Sv(n,t)}}function Ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xv(n,t))return;e.uniform3fv(this.addr,t),Sv(n,t)}}function ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xv(n,t))return;e.uniform4fv(this.addr,t),Sv(n,t)}}function ty(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sv(n,t)}else{if(xv(n,r))return;yv.set(r),e.uniformMatrix2fv(this.addr,!1,yv),Sv(n,r)}}function ny(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sv(n,t)}else{if(xv(n,r))return;vv.set(r),e.uniformMatrix3fv(this.addr,!1,vv),Sv(n,r)}}function ry(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sv(n,t)}else{if(xv(n,r))return;_v.set(r),e.uniformMatrix4fv(this.addr,!1,_v),Sv(n,r)}}function iy(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ay(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xv(n,t))return;e.uniform2iv(this.addr,t),Sv(n,t)}}function oy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xv(n,t))return;e.uniform3iv(this.addr,t),Sv(n,t)}}function sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xv(n,t))return;e.uniform4iv(this.addr,t),Sv(n,t)}}function cy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xv(n,t))return;e.uniform2uiv(this.addr,t),Sv(n,t)}}function uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xv(n,t))return;e.uniform3uiv(this.addr,t),Sv(n,t)}}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xv(n,t))return;e.uniform4uiv(this.addr,t),Sv(n,t)}}function fy(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function py(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?fy(uv):lv,n.setTexture2D(t||a,i)}function my(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pv,i)}function hy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?fy(dv):mv,n.setTextureCube(t||a,i)}function gy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fv,i)}function _y(e,t){e.uniform1fv(this.addr,t)}function vy(e,t){let n=bv(t,this.size,2);e.uniform2fv(this.addr,n)}function yy(e,t){let n=bv(t,this.size,3);e.uniform3fv(this.addr,n)}function by(e,t){let n=bv(t,this.size,4);e.uniform4fv(this.addr,n)}function xy(e,t){let n=bv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sy(e,t){let n=bv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cy(e,t){let n=bv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wy(e,t){e.uniform1iv(this.addr,t)}function Ty(e,t){e.uniform2iv(this.addr,t)}function Ey(e,t){e.uniform3iv(this.addr,t)}function e2(e,t){e.uniform4iv(this.addr,t)}function t2(e,t){e.uniform1uiv(this.addr,t)}function n2(e,t){e.uniform2uiv(this.addr,t)}function r2(e,t){e.uniform3uiv(this.addr,t)}function i2(e,t){e.uniform4uiv(this.addr,t)}function a2(e,t,n){let r=this.cache,i=t.length,a=Cv(n,i),o;xv(r,a)||(e.uniform1iv(this.addr,a),Sv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?fy(uv):lv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function o2(e,t,n){let r=this.cache,i=t.length,a=Cv(n,i);xv(r,a)||(e.uniform1iv(this.addr,a),Sv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pv,a[e])}function s2(e,t,n){let r=this.cache,i=t.length,a=Cv(n,i),o;xv(r,a)||(e.uniform1iv(this.addr,a),Sv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?fy(dv):mv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function c2(e,t,n){let r=this.cache,i=t.length,a=Cv(n,i);xv(r,a)||(e.uniform1iv(this.addr,a),Sv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fv,a[e])}var l2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return wv;case 35664:return Tv;case 35665:return Ev;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return ry;case 5124:case 35670:return iy;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return sy;case 5125:return cy;case 36294:return ly;case 36295:return uy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return gy}}(t.type)}},u2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return _y;case 35664:return vy;case 35665:return yy;case 35666:return by;case 35674:return xy;case 35675:return Sy;case 35676:return Cy;case 5124:case 35670:return wy;case 35667:case 35671:return Ty;case 35668:case 35672:return Ey;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return r2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return c2}}(t.type)}},d2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},f2=/(\w+)(\])?(\[|\.)?/g;function p2(e,t){e.seq.push(t),e.map[t.id]=t}function m2(e,t,n){let r=e.name,i=r.length;for(f2.lastIndex=0;;){let a=f2.exec(r),o=f2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){p2(n,l===void 0?new l2(s,e,t):new u2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new d2(s),p2(n,e)),n=e}}}var h2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);m2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function g2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _2=37297,v2=0,y2=new W;function b2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var x2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},S2=new U;function C2(e){return e!==``}function w2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function T2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function e4(e){return e.replace(E2,t4)}function t4(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return e4(n)}var n4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r4(e){return e.replace(n4,i4)}function i4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function a4(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var o4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},s4={302:`ENVMAP_MODE_REFRACTION`},c4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function l4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return o4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:s4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:c4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(C2).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C2).join(`
`)).length>0&&(g+=`
`)):(h=[a4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(C2).join(`
`),g=[a4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=x2[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){Ti._getMatrix(y2,Ti.workingColorSpace,e);let t=`mat3( ${y2.elements.map(e=>e.toFixed(4))} )`;switch(Ti.getTransfer(e)){case Sr:return[t,`LinearTransferOETF`];case Cr:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Ti.getLuminanceCoefficients(S2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${S2.x.toFixed(4)}, ${S2.y.toFixed(4)}, ${S2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(C2).join(`
`)),o=e4(o),o=w2(o,n),o=T2(o,n),s=e4(s),s=w2(s,n),s=T2(s,n),o=r4(o),s=r4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=g2(i,i.VERTEX_SHADER,v),x=g2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=b2(i,b,`vertex`),n=b2(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new h2(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=v2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var u4=0,d4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new f4(e),t.set(e,n)),n}},f4=class{constructor(e){this.id=u4++,this.code=e,this.usedTimes=0}};function p4(e,t,n,r,i,a){let o=new Ta,s=new d4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=l0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,P=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,tt=ye&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,F=be&&!!i.transmissionMap,at=be&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,L=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ti.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ut.length-1:null,envMapSize:ie?ut[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:P,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:be,transmissionMap:F,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:L,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:F&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Ti.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Ti.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=l0[t];n=mh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new l4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function m4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function h4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||h4),r.length>1&&r.sort(t||g4),i.length>1&&i.sort(t||g4)}}}function v4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _4,e.set(t,[i])):n>=r.length?(i=new _4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function y4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var b4=0;function x4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function S4(e){let t=new y4,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(x4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=b4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function C4(e){let t=new S4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function w4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new C4(e),t.set(n,[a])):r>=i.length?(a=new C4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var T4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e3=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],t3=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],n3=new G,r3=new U,i3=new U;function a3(e,t,n){let r=new xd,i=new H,a=new H,o=new la,s=new xh,c=new Sh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new _h({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:T4,fragmentShader:E4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cc;m.setAttribute(`position`,new sc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new yu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new da(i.x,i.y,{format:xt,type:ct,minFilter:tt,magFilter:tt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xf(i.x,i.y,L),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_t,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P}else l.isPointLight?(d.map=new E1(i.x),d.map.depthTexture=new Sf(i.x,st)):(d.map=new da(i.x,i.y),d.map.depthTexture=new xf(i.x,i.y,st)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_t,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=tt,d.map.depthTexture.magFilter=tt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),r3.setFromMatrixPosition(l.matrixWorld),e.position.copy(r3),i3.copy(e.position),i3.add(e3[t]),e.up.copy(t3[t]),e.lookAt(i3),e.updateMatrixWorld(),n.makeTranslation(-r3.x,-r3.y,-r3.z),n3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(n3,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new da(i.x,i.y,{format:xt,type:ct}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function o3(e,t){let n=new function(){let t=!1,n=new la,r=null,i=new la(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=oi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new la().fromArray(te),ie=new la().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function s3(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ti(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Sr:Ti.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ti.getPrimaries(Ti.workingColorSpace),r=o.colorSpace===``?null:Ti.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[Ce]:e.REPEAT,[we]:e.CLAMP_TO_EDGE,[Te]:e.MIRRORED_REPEAT},ne={[P]:e.NEAREST,[Ee]:e.NEAREST_MIPMAP_NEAREST,[et]:e.NEAREST_MIPMAP_LINEAR,[tt]:e.LINEAR,[nt]:e.LINEAR_MIPMAP_NEAREST,[rt]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ai(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=P,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Ee:P),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ti.getPrimaries(Ti.workingColorSpace),r=o.colorSpace===``?null:Ti.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===vt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=C1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=C1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ti.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function c3(e,t){return{convert:function(n,r=``){let i,a=Ti.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var l3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,d3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _h({vertexShader:l3,fragmentShader:u3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yu(new ah(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f3=class extends si{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new d3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new g_;T.viewport=new la;let E=new g_;E.viewport=new la;let D=[T,E],O=new i1,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vt:_t,a=_.stencil?dt:st);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new da(d.textureWidth,d.textureHeight,{format:gt,type:it,depthTexture:new xf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new da(f.framebufferWidth,f.framebufferHeight,{format:gt,type:it,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=di*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new w1;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new g_,o.layers.enable(n),o.viewport=new la,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Cf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},p3=new G,m3=new W;m3.set(-1,0,0,0,1,0,0,0,1);function h3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(p3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(m3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ph(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function g3(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),v3=null,y3=class{constructor(e={}){let{canvas:t=function(){let e=ti(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=it}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ct,St,bt]),g=new Set([it,st,ot,dt,lt,ut]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=br;let j=0,M=0,N=null,ee=-1,te=null,ne=new la,re=new la,ie=null,ae=new K(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new la(0,0,se,ce),pe=new la(0,0,se,ce),me=!1,he=new xd,ge=new Cd,_e=!1,ve=!1,ye=new G,be=new U,xe=new la,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Te(){return N===null?le:1}let P=n;function Ee(e,n){return t.getContext(e,n)}let et,nt,F,at,I,L,ft,pt,mt,ht,gt,_t,vt,yt,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),P===null){let t=`webgl2`;if((P=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function sn(){et=new tv(P),et.init(),rn=new c3(P,et),nt=new g0(P,et,e,rn),F=new o3(P,et),nt.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),at=new iv(P),I=new m4,L=new s3(P,et,F,I,nt,rn,at),ft=new ev(T),pt=new T1(P),an=new m0(P,pt),mt=new nv(P,pt,at,an),ht=new ov(P,mt,pt,an,at),en=new av(P,nt,L),wt=new _0(I),gt=new p4(T,ft,et,nt,an,wt),_t=new h3(T,I),vt=new v4,yt=new w4(et),Et=new p0(T,ft,F,ht,p,s),Tt=new a3(T,ht,nt),on=new g3(P,at,nt,F),tn=new h0(P,et,at),nn=new rv(P,et,at),at.programs=gt.programs,T.capabilities=nt,T.extensions=et,T.properties=I,T.renderLists=vt,T.shadowMap=Tt,T.state=F,T.info=at}m!==1009&&(w=new cv(m,t.width,t.height,o,r,i));let cn=new f3(T,P);function ln(e){e.preventDefault(),ri(`WebGLRenderer: Context Lost.`),E=!0}function un(){ri(`WebGLRenderer: Context Restored.`),E=!1;let e=at.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),at.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function pn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=cn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){cn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(Te()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),vt.dispose(),yt.dispose(),L.dispose(),I.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),an.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ti.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===ee;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(v3===null&&(v3=new ad(_3,16,16,xt,ct),v3.name=`DFG_LUT`,v3.minFilter=tt,v3.magFilter=tt,v3.wrapS=we,v3.wrapT=we,v3.generateMipmaps=!1,v3.needsUpdate=!0),v3)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&_t.refreshFogUniforms(j,a),_t.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}h2.upload(P,Tn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(h2.upload(P,Tn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=pt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Te()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=yt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=wt.init(this.clippingPlanes,ve))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new w1;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=ht.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new da(1,1,{generateMipmaps:!0,type:e?ct:it,minFilter:rt,samples:Math.max(4,nt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ti.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&wt.setGlobalState(T.clippingPlanes,r),xn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=gt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=h2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=yt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,ei,t.reversedDepth),ve=this.localClippingEnabled,_e=wt.init(this.clippingPlanes,ve),b=vt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Ce=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),_e===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);Ce&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),Ce&&Et.render(e),yn(b,e,t)}N!==null&&M===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).round(),re.copy(pe).multiplyScalar(le).round(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,F.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ti._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ti._getUnpackColorSpace()}};function b3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Cc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=x3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=x3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function x3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?L:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new sc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function S3(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var C3=[`stone`,`cobble`,`wood`,`plaster`,`slate`,`cloth`,`leather`,`felt`,`skin`,`hair`,`metal`,`bone`,`mud`,`grass`,`bark`,`membrane`,`masonry`],w3=e=>C3.indexOf(e),T3={stone:{tile:1.3,rough:.82,metal:0,bump:1,tone:1},cobble:{tile:2.6,rough:.62,metal:0,bump:1.25,tone:1},wood:{tile:.9,rough:.78,metal:0,bump:.9,tone:1},plaster:{tile:2.4,rough:.92,metal:0,bump:.7,tone:1},slate:{tile:1.1,rough:.6,metal:0,bump:.8,tone:1},cloth:{tile:.16,rough:.9,metal:0,bump:.35,tone:.7},leather:{tile:.3,rough:.56,metal:0,bump:.34,tone:.9},felt:{tile:.22,rough:.95,metal:0,bump:.3,tone:.7},skin:{tile:.16,rough:.58,metal:0,bump:.22,tone:.55},hair:{tile:.14,rough:.66,metal:0,bump:.8,tone:1},metal:{tile:.3,rough:.34,metal:.85,bump:.25,tone:.8},bone:{tile:.5,rough:.66,metal:0,bump:.6,tone:.9},mud:{tile:3.1,rough:.72,metal:0,bump:1.1,tone:1},grass:{tile:1.9,rough:.9,metal:0,bump:1,tone:1},bark:{tile:.9,rough:.9,metal:0,bump:1.2,tone:1},membrane:{tile:.7,rough:.6,metal:0,bump:.6,tone:1},masonry:{tile:2.6,rough:.84,metal:0,bump:1.2,tone:1}},E3=[`tile`,`rough`,`metal`,`bump`,`tone`].map(e=>`const float K_${e.toUpperCase()}[${C3.length}] = float[${C3.length}](${(e=>C3.map(t=>T3[t][e].toFixed(3)).join(`, `))(e)});`).join(`
`),e6=512,t6=new pa(e6,e6,C3.length,{depthBuffer:!1,wrapS:Ce,wrapT:Ce,minFilter:rt,magFilter:tt,generateMipmaps:!0,anisotropy:4}),n6={value:t6.texture},r6={value:0},i6={horizon:{value:new K},moonDir:{value:new U(0,1,0)},wet:{value:0}},a6=(e=0xff5a1a)=>({glow:{value:0},flash:{value:0},dissolve:{value:0},ember:{value:new K(e)},sway:{value:1},drag:{value:new U}}),o6=a6(),s6=J.lights_fragment_begin.replaceAll(/RE_Direct\( ?directLight[^;]*;/g,e=>`if (directLight.visible && directLight.color.r + directLight.color.g + directLight.color.b > 0.002) { ${e} }`);function c6(e={}){let t=e.lay??`wrap`,n=t===`cut`||!!e.layers,r=!!e.cloth,i=new yh({color:e.color??0xffffff,vertexColors:e.vertexColors??!1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1,side:e.side??0,transparent:e.opacity!==void 0,opacity:e.opacity??1,depthWrite:e.opacity===void 0,fog:e.fog??!0,roughness:e.rough??1,metalness:1}),a=e.fx??o6;return i.defines={...i.defines,...t===`cut`&&{CUT:``},...t===`ground`&&{GROUND:``},...t===`wrap`&&{WRAP:``},...n&&{LAYERS:``},...r&&{CLOTH:``},...e.fx&&{ALIVE:``},...e.grime&&{GRIME:``},...e.veil&&{VEIL:``}},i.onBeforeCompile=t=>{Object.assign(t.uniforms,{uGrain:n6,uTime:r6,uHorizon:i6.horizon,uMoonDir:i6.moonDir,uWet:i6.wet,uLayer:{value:w3(e.kind??`stone`)},uUnder:{value:w3(e.under??`mud`)},uUnderColor:{value:new K(e.underColor??0xffffff)},uScale:{value:e.scale??1},uGrime:{value:e.grime??0},uGlow:a.glow,uFlash:a.flash,uDissolve:a.dissolve,uEmber:a.ember,uSway:a.sway,uDrag:a.drag}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        ${E3}
        varying vec3 vWorld; flat varying vec4 vKind; flat varying vec2 vKind2;
        uniform float uTime, uLayer;
        #ifdef WRAP
          varying vec3 vObj, vObjN; uniform float uScale;
        #else
          varying vec2 vM;
        #endif
        #ifdef LAYERS
          attribute float aLayer;
        #endif
        #ifdef CUT
          attribute vec3 aSmooth, aEdge, aCave; varying vec3 vSmooth, vEdge, vCave;
        #endif
        #ifdef GROUND
          attribute float aMix; varying float vMix;
        #endif
        #ifdef CLOTH
          attribute vec3 aSway; uniform float uSway; uniform vec3 uDrag;
        #endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          #ifdef LAYERS
            float ly = aLayer;
          #else
            float ly = uLayer;
          #endif
          int li = int(ly + 0.5);
          vKind = vec4(ly, K_TILE[li], K_ROUGH[li], K_METAL[li]); vKind2 = vec2(K_BUMP[li], K_TONE[li]);
        }
        #ifdef WRAP
          vObj = position * uScale; vObjN = normal;
        #else
          vM = uv;
        #endif
        #ifdef CUT
          vEdge = aEdge; vCave = aCave; vSmooth = aSmooth;
          #ifdef USE_INSTANCING
            vSmooth = mat3(instanceMatrix) * vSmooth;
          #endif
          vSmooth = normalMatrix * vSmooth;
        #endif
        #ifdef GROUND
          vMix = aMix;
        #endif
        #ifdef CLOTH
        {
          float w = aSway.x, ph = aSway.y * 6.2831 + aSway.z;
          transformed.z -= w * uSway * (0.55 + 0.3 * sin(uTime * 4.1 + ph) + 0.15 * sin(uTime * 7.3 + ph * 2.3));
          transformed.x += w * uSway * 0.35 * sin(uTime * 3.1 + ph * 1.7);
          transformed -= w * uDrag;
        }
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
        { vec4 wp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
          #endif
          vWorld = (modelMatrix * wp).xyz; }`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        precision highp sampler2DArray;
        #define MEMBRANE ${w3(`membrane`).toFixed(1)}
        ${E3}
        varying vec3 vWorld; flat varying vec4 vKind; flat varying vec2 vKind2;
        uniform sampler2DArray uGrain; uniform vec3 uHorizon, uMoonDir; uniform float uWet;
        #ifdef WRAP
          varying vec3 vObj, vObjN;
        #else
          varying vec2 vM;
        #endif
        #ifdef CUT
          varying vec3 vSmooth, vEdge, vCave;
        #endif
        #ifdef GROUND
          varying float vMix; uniform float uUnder; uniform vec3 uUnderColor;
        #endif
        #ifdef GRIME
          uniform float uGrime;
        #endif
        #ifdef ALIVE
          uniform float uGlow, uFlash, uDissolve; uniform vec3 uEmber;
          float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
          float n3(vec3 p){ vec3 i = floor(p), f = p - i; f = f*f*(3.0-2.0*f);
            return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y),
              mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
        #endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float tone, high, wearE = 0.0, damp_ = uWet; vec2 dH; float kRough = vKind.z, kMetal = vKind.w;
        #ifdef WRAP
          vec3 tw = abs(normalize(vObjN)); tw = pow(tw, vec3(5.0)); tw /= tw.x + tw.y + tw.z;
          vec3 tp = vObj / vKind.y;
          vec4 gx = texture(uGrain, vec3(tp.zy, vKind.x)), gy = texture(uGrain, vec3(tp.xz, vKind.x)), gz = texture(uGrain, vec3(tp.xy, vKind.x));
          vec3 slope = (vec3(0.0, gx.g, gx.r) - vec3(0.0, 0.5, 0.5)) * tw.x + (vec3(gy.r, 0.0, gy.g) - vec3(0.5, 0.0, 0.5)) * tw.y + (vec3(gz.rg, 0.0) - vec3(0.5, 0.5, 0.0)) * tw.z;
          dH = vec2(dot(slope, dFdx(vObj)), dot(slope, dFdy(vObj))) * 4.0 * vKind2.x;
          vec4 gg = gx * tw.x + gy * tw.y + gz * tw.z; tone = gg.b; high = gg.a;
        #else
          vec4 gg = texture(uGrain, vec3(vM / vKind.y, vKind.x)); tone = gg.b; high = gg.a;
          vec2 slope = gg.rg - 0.5;
          float bump = vKind2.x;
          #ifdef GROUND
            int ui = int(uUnder + 0.5);
            vec2 um = vWorld.xz / K_TILE[ui]; vec4 gu = texture(uGrain, vec3(um, uUnder));
            // Repeats give themselves away over a field: a slow second reading breaks them up.
            float wide = texture(uGrain, vec3(vWorld.xz * 0.031, uUnder)).a, wide2 = texture(uGrain, vec3(vWorld.zx * 0.011 + 0.3, uUnder)).a;
            float k = smoothstep(-0.16, 0.16, vMix - 0.5 + (high - gu.a) * 0.42 + (wide - 0.5) * 0.5);
            vec2 su = (gu.rg - 0.5) * K_BUMP[ui] * (1.0 - k); slope *= k; tone = mix(gu.b, tone, k); high = mix(gu.a, high, k);
            kRough = mix(K_ROUGH[ui], kRough, k);
            diffuseColor.rgb = mix(uUnderColor, diffuseColor.rgb, k) * (0.72 + 0.56 * mix(wide, wide2, 0.5));
            // Water stands in the hollows.
            float pool = smoothstep(0.2, 0.06, high + (wide2 - 0.35) * 0.55 + vMix * 0.16 - uWet * 0.22);
            kRough = mix(kRough, 0.13, pool); bump *= 1.0 - pool * 0.9; su *= 1.0 - pool * 0.9; diffuseColor.rgb *= 1.0 - pool * 0.62;
          #endif
          dH = vec2(dot(slope, dFdx(vM)), dot(slope, dFdy(vM))) * 4.0 * bump;
          #ifdef GROUND
            dH += vec2(dot(su, dFdx(vWorld.xz)), dot(su, dFdy(vWorld.xz))) * 4.0;
          #endif
        #endif
        #ifdef CUT
          float px = length(fwidth(vM));
          float ed = min(vEdge.x, min(vEdge.y, vEdge.z)), ca = min(vCave.x, min(vCave.y, vCave.z));
          // Edges are rounded and rubbed bare; corners that look inwards gather dirt.
          float wide_ = 0.02 + high * 0.022; wearE = smoothstep(wide_, 0.0, ed) * smoothstep(0.05, 0.008, px);
          tone = tone * (1.0 - 0.42 * smoothstep(0.16, 0.0, ca)) + wearE * 0.13;
        #endif
        tone = mix(0.5, tone, vKind2.y);
        diffuseColor.rgb *= 0.28 + tone * 1.44;
        #ifdef GRIME
          float foot = smoothstep(1.7, 0.0, vWorld.y + (high - 0.5) * 1.6) * uGrime;
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.4, 0.36, 0.3), foot);
        #endif
        float flat_ = smoothstep(0.2, 0.9, abs(normalize(cross(dFdx(vWorld), dFdy(vWorld))).y));
        damp_ *= 0.55 + 0.45 * flat_;
        diffuseColor.rgb *= 1.0 - 0.3 * damp_ * (1.0 - kMetal);
        kRough = clamp(kRough + (0.5 - tone) * 0.35, 0.08, 1.0) * (1.0 - 0.55 * damp_);
        #ifdef ALIVE
          float gone = 1.0;
          if (uDissolve > 0.0) {
            #ifdef WRAP
              vec3 dp = vObj;
            #else
              vec3 dp = vec3(vM, 0.0);
            #endif
            gone = n3(dp * 9.0) * 0.55 + n3(dp * 23.0 + 4.0) * 0.3 + n3(dp * 60.0) * 0.15;
            gone = smoothstep(0.16, 0.84, gone);
            if (gone < uDissolve) discard;
          }
        #endif`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(roughness * kRough, 0.06, 1.0);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metalness * kMetal;`).replace(`#include <normal_fragment_maps>`,`
        #ifdef CUT
          normal = normalize(mix(normal, normalize(vSmooth) * faceDirection, wearE * 0.85));
        #endif
        {
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
          float det = dot(sx, r1) * faceDirection;
          vec3 grad = sign(det) * (dH.x * r1 + dH.y * r2);
          normal = normalize(abs(det) * normal - grad);
        }`).replace(`#include <lights_fragment_begin>`,s6).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          // The sky's own gleam on leather, metal and wet stone: what an environment map would give, for free.
          vec3 V = normalize(vViewPosition), R = inverseTransformDirection(reflect(-V, normal), viewMatrix);
          float fr = pow(1.0 - saturate(dot(normal, V)), 4.0), gloss = 1.0 - roughnessFactor;
          vec3 f0 = mix(vec3(0.04), diffuseColor.rgb, metalnessFactor);
          vec3 skyGlow = uHorizon * (0.35 + 1.3 * smoothstep(-0.25, 0.5, R.y)) + vec3(0.02);
          #ifdef LAYERS
            // Light shines through a wing's thin skin, most of all against the moon.
            if (abs(vKind.x - MEMBRANE) < 0.5) { float through = 0.2 + 1.5 * pow(max(dot(-inverseTransformDirection(V, viewMatrix), uMoonDir), 0.0), 2.0); reflectedLight.indirectDiffuse += diffuseColor.rgb * (uHorizon * 1.5 + vec3(0.1, 0.03, 0.02)) * vec3(1.6, 0.75, 0.6) * through * tone * 2.0; }
          #endif
          reflectedLight.indirectSpecular += skyGlow * (f0 + (1.0 - f0) * fr * 0.55) * gloss * gloss * 2.4;
        }`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
        gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(24.0)); // a glint must not blow up the halos
        #ifdef VEIL
          float edge_ = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
          gl_FragColor.a *= clamp(0.3 + 0.85 * pow(edge_, 1.6) + (tone - 0.5) * 0.5, 0.0, 1.0);
          gl_FragColor.rgb *= 0.55 + 2.1 * pow(edge_, 2.2);
        #endif
        #ifdef ALIVE
          float rim = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
          gl_FragColor.rgb += uGlow * vec3(1.5, 0.06, 0.03) * (0.25 + 1.15 * rim * rim);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.6, 1.3, 1.1), uFlash * 0.8);
          if (uDissolve > 0.0) gl_FragColor.rgb += uEmber * 3.2 * smoothstep(uDissolve + 0.1, uDissolve, gone);
        #endif`).replace(`#include <fog_fragment>`,`
        #ifdef USE_FOG
        {
          // Thicker near the ground, and lit from the moon's side.
          vec3 way = normalize(vWorld - cameraPosition);
          float d = vFogDepth * fogDensity * (0.86 + 0.42 * exp(-max(vWorld.y, 0.0) * 0.45));
          vec3 haze = mix(fogColor, uHorizon * 1.15, 0.6 * pow(max(dot(way, uMoonDir), 0.0), 3.0));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, 1.0 - exp(-d * d));
        }
        #endif`)},i.customProgramCacheKey=()=>`surface`,i}function l6(e){let t=new Map,n=new Map,r=e.clone();return u6(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function u6(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)u6(e.children[r],t.children[r],n)}var d6=class extends Cg{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new _6(e)}),this.register(function(e){return new v6(e)}),this.register(function(e){return new y6(e)}),this.register(function(e){return new tb(e)}),this.register(function(e){return new nb(e)}),this.register(function(e){return new rb(e)}),this.register(function(e){return new x6(e)}),this.register(function(e){return new S6(e)}),this.register(function(e){return new C6(e)}),this.register(function(e){return new w6(e)}),this.register(function(e){return new g6(e)}),this.register(function(e){return new T6(e)}),this.register(function(e){return new b6(e)}),this.register(function(e){return new eb(e)}),this.register(function(e){return new E6(e)}),this.register(function(e){return new m6(e)}),this.register(function(e){return new ib(e,X.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ib(e,X.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new ab(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=w_.extractUrlBase(e);a=w_.resolveURL(t,this.path)}else a=w_.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Eg(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===ob){try{a[X.KHR_BINARY_GLTF]=new lb(e)}catch(e){r&&r(e);return}i=JSON.parse(a[X.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new o8(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case X.KHR_MATERIALS_UNLIT:a[t]=new h6;break;case X.KHR_DRACO_MESH_COMPRESSION:a[t]=new ub(i,this.dracoLoader);break;case X.KHR_TEXTURE_TRANSFORM:a[t]=new db;break;case X.KHR_MESH_QUANTIZATION:a[t]=new fb;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function f6(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function p6(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var X={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},m6=class{constructor(e){this.parser=e,this.name=X.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],xr);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new C_(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new b_(s),o.distance=c;break;case`spot`:o=new v_(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),e8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},h6=class{constructor(){this.name=X.KHR_MATERIALS_UNLIT}getMaterialType(){return tu}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],xr),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,br))}return Promise.all(r)}},g6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},v6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},y6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_DISPERSION}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},b6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},x6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_SHEEN}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],xr)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,br)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},S6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},C6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_VOLUME}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],xr),Promise.all(r)}},w6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_IOR}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},T6=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_SPECULAR}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],xr),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,br)),Promise.all(r)}},E6=class{constructor(e){this.parser=e,this.name=X.EXT_MATERIALS_BUMP}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},eb=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:bh}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},tb=class{constructor(e){this.parser=e,this.name=X.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},nb=class{constructor(e){this.parser=e,this.name=X.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},rb=class{constructor(e){this.parser=e,this.name=X.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ib=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},ab=class{constructor(e){this.name=X.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==gb.TRIANGLES&&e.mode!==gb.TRIANGLE_STRIP&&e.mode!==gb.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new G,n=new U,a=new yi,s=new U(1,1,1),c=new _d(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new ld(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Cc,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new ld(t.array,t.itemSize,t.normalized))}_o.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},ob=`glTF`,sb=12,cb={JSON:0x4e4f534a,BIN:5130562},lb=class{constructor(e){this.name=X.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,sb),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ob)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-sb,i=new DataView(e,sb),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===cb.JSON){let r=new Uint8Array(e,sb+a,t);this.content=n.decode(r)}else if(r===cb.BIN){let n=sb+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},ub=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=X.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=xb[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=xb[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=_b[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,xr,n)})})}},db=class{constructor(){this.name=X.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},fb=class{constructor(){this.name=X.KHR_MESH_QUANTIZATION}},pb=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},mb=new yi,hb=class extends pb{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return mb.fromArray(i).normalize().toArray(i),i}},gb={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_b={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vb={9728:P,9729:tt,9984:Ee,9985:nt,9986:et,9987:rt},yb={33071:we,33648:Te,10497:Ce},bb={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xb={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Sb={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Cb={CUBICSPLINE:void 0,LINEAR:dr,STEP:ur},wb={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Tb(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new yh({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Eb(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function e8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function t8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function n8(e){let t,n=e.extensions&&e.extensions[X.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+r8(n.attributes):e.indices+`:`+r8(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+r8(e.targets[n]);return t}function r8(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function i8(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var a8=new G,o8=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f6,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new n_(this.options.manager):new e1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Eg(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Eb(i,a,r),e8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[X.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(w_.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=bb[r.type],t=_b[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new sc(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=bb[r.type],o=_b[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new wc(f,u/s),t.cache.add(n,c)),p=new el(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new sc(f,a,d);if(r.sparse!==void 0){let t=bb.SCALAR,n=_b[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new sc(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=vb[n.magFilter]||1006,t.minFilter=vb[n.minFilter]||1008,t.wrapS=yb[n.wrapS]||1e3,t.wrapT=yb[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ca(e);t.needsUpdate=!0,n(t)}),t.load(w_.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),e8(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[X.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[X.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[X.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ff,ol.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new wd,ol.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return yh}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[X.KHR_MATERIALS_UNLIT]){let e=r[X.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],xr),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,br)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||wb.OPAQUE;if(l===wb.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===wb.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==tu&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==tu&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==tu){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],xr)}return i.emissiveTexture!==void 0&&a!==tu&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,br)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),e8(n,i),t.associations.set(n,{materials:e}),i.extensions&&Eb(r,n,i),n})}createUniqueName(e){let t=h1.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[X.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return s8(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=n8(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[X.KHR_DRACO_MESH_COMPRESSION]?i(o):s8(new Cc,o,t),o.mode===gb.TRIANGLE_STRIP?e=e.then(e=>S3(e,1)):o.mode===gb.TRIANGLE_FAN&&(e=e.then(e=>S3(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Tb(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===gb.TRIANGLES||u.mode===gb.TRIANGLE_STRIP||u.mode===gb.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new rd(l,f):new yu(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===gb.LINES)d=new uf(l,f);else if(u.mode===gb.LINE_STRIP)d=new of(l,f);else if(u.mode===gb.LINE_LOOP)d=new df(l,f);else if(u.mode===gb.POINTS)d=new _f(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&t8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),e8(d,i),u.extensions&&Eb(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Eb(r,c[0],i),c[0];let l=new vo;i.extensions&&Eb(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new g_(V.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new x_(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),e8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new G;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new cd(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new vg(i,void 0,l);return e8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,a8)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new id:t.length>1?new vo:t.length===1?t[0]:new _o)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),e8(o,i),i.extensions&&Eb(n,o,i),i.matrix!==void 0){let e=new G;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new vo;n.name&&(i.name=r.createUniqueName(n.name)),e8(i,n),n.extensions&&Eb(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(l6(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ol||e instanceof ca)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(Sb[i.path]===Sb.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),Sb[i.path]){case Sb.weights:c=pg;break;case Sb.rotation:c=hg;break;case Sb.translation:case Sb.scale:c=_g;break;default:c=n.itemSize===1?pg:_g}let u=r.interpolation===void 0?dr:Cb[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Sb[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=i8(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof hg?hb:pb)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function s8(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=xb[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Ti.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ti.workingColorSpace}" not supported.`),e8(e,t),function(e,t,n){let r=t.attributes,i=new hs;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=i8(_b[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=i8(_b[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new pc;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var c8=9,l8=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function u8(e,t){let n=e.attributes.position,r=e.index,i=r?r.count:n.count,a=i/3,o=e=>r?r.getX(e):e;e.computeBoundingBox();let s=e.boundingBox.getSize(new U),c=Math.max(s.x,s.y,s.z)*2e-5||1e-6,l=new Map,u=new Int32Array(i),d=[],f=new Float32Array(i*3);for(let e=0;e<i;e++){let t=o(e),r=n.getX(t),i=n.getY(t),a=n.getZ(t),s=`${Math.round(r/c)},${Math.round(i/c)},${Math.round(a/c)}`,p=l.get(s);p===void 0&&(p=l.size,l.set(s,p),d.push(r,i,a)),u[e]=p,f[e*3]=r,f[e*3+1]=i,f[e*3+2]=a}let p=l.size,m=Int32Array.from({length:p},(e,t)=>t),h=e=>{for(;m[e]!==e;)e=m[e]=m[m[e]];return e};for(let e=0;e<a;e++){let t=h(u[e*3]);m[h(u[e*3+1])]=t,m[h(u[e*3+2])]=t}let g=new Float32Array(a*3),_=new Float32Array(a),v=new U,y=new U,b=new U,x=new U,S=new U,C=new U,w=Array.from({length:p},()=>[]),T=new Map,E=(e,t)=>e<t?e*p+t:t*p+e;for(let e=0;e<a;e++){x.fromArray(f,e*9),S.fromArray(f,e*9+3),C.fromArray(f,e*9+6),b.crossVectors(v.subVectors(S,x),y.subVectors(C,x)),_[e]=b.length(),b.normalize().toArray(g,e*3);for(let t=0;t<3;t++){w[u[e*3+t]].push(e);let n=E(u[e*3+t],u[e*3+(t+1)%3]),r=T.get(n);r?r.push(e):T.set(n,[e])}}let D=Math.cos(V.degToRad(t.crease??28)),O=t.wear??1,k=(e,t)=>g[e*3]*g[t*3]+g[e*3+1]*g[t*3+1]+g[e*3+2]*g[t*3+2],A=new Map;for(let e=0;e<p;e++){let t=h(e),n=A.get(t);n||A.set(t,n=new Float64Array(10));let r=d[e*3],i=d[e*3+1],a=d[e*3+2];n[0]++,n[1]+=r,n[2]+=i,n[3]+=a,n[4]+=r*r,n[5]+=i*i,n[6]+=a*a,n[7]+=r*i,n[8]+=r*a,n[9]+=i*a}let j=new Map;for(let[e,t]of A){let n=t[0],r=t[1]/n,i=t[2]/n,a=t[3]/n,o=t[4]/n-r*r,s=t[5]/n-i*i,c=t[6]/n-a*a,l=t[7]/n-r*i,u=t[8]/n-r*a,d=t[9]/n-i*a,f=new U(.31+o,.43+s,.27+c).normalize();for(let e=0;e<24;e++){if(f.set(o*f.x+l*f.y+u*f.z,l*f.x+s*f.y+d*f.z,u*f.x+d*f.y+c*f.z),f.lengthSq()<1e-20){f.set(0,1,0);break}f.normalize()}j.set(e,f)}let M={normal:new Float32Array(i*3),uv:new Float32Array(i*2),color:new Float32Array(i*3),aSmooth:new Float32Array(i*3),aEdge:new Float32Array(i*3),aCave:new Float32Array(i*3),aLayer:new Float32Array(i)},N=new U,ee=new U,te=new K,ne=new U(0,1,0),re=new U;for(let e=0;e<a;e++){let n=h(u[e*3]),r=l8(n+.5);b.fromArray(g,e*3),t.color(e,te);let i=typeof t.kind==`string`?t.kind:t.kind(te),a=w3(i),o=t.vary??.3,s=1+(r-.5)*o,c=(l8(n+9.1)-.5)*o*.22;te.setRGB(te.r*s*(1+c),te.g*s,te.b*s*(1-c)),N.copy(i===`wood`||i===`bark`||i===`metal`?j.get(n):ne),N.addScaledVector(b,-N.dot(b)),N.lengthSq()<.06&&(N.set(0,0,1).addScaledVector(b,-b.z),N.lengthSq()<.06&&N.set(1,0,0).addScaledVector(b,-b.x)),N.normalize(),ee.crossVectors(N,b);let l=i===`masonry`?0:r*7.3,d=i===`masonry`?0:l8(n+3.3)*5.9;x.fromArray(f,e*9),S.fromArray(f,e*9+3),C.fromArray(f,e*9+6);let p=[x,S,C];for(let t=0;t<3;t++){let n=e*3+t,r=u[n],i=p[t],o=0,s=0,c=0,f=0,m=0,h=0;for(let t of w[r]){let n=_[t]||1e-9;o+=g[t*3]*n,s+=g[t*3+1]*n,c+=g[t*3+2]*n,k(t,e)>=D&&(f+=g[t*3]*n,m+=g[t*3+1]*n,h+=g[t*3+2]*n)}re.set(f,m,h),(re.lengthSq()>1e-20?re.normalize():re.copy(b)).toArray(M.normal,n*3),re.set(o,s,c),(re.lengthSq()>1e-20?re.normalize():re.copy(b)).toArray(M.aSmooth,n*3),M.uv[n*2]=i.dot(ee)+l,M.uv[n*2+1]=i.dot(N)+d,te.toArray(M.color,n*3),M.aLayer[n]=a}for(let t=0;t<3;t++){let n=(t+1)%3,r=(t+2)%3,i=T.get(E(u[e*3+n],u[e*3+r])),a=0;if(i.length===2){let t=i[0]===e?i[1]:i[0];if(t!==e&&k(t,e)<D){let i=0;for(let a=0;a<3;a++){let o=u[t*3+a];o!==u[e*3+n]&&o!==u[e*3+r]&&(i=t*3+a)}a=re.fromArray(f,i*3).sub(p[n]).dot(b)<0?1:-1}}let o=v.subVectors(p[r],p[n]).length(),s=o>1e-9?_[e]/o:0;for(let n=0;n<3;n++){let r=n===t?s:0;M.aEdge[(e*3+n)*3+t]=a>0&&O>0?r/O:c8,M.aCave[(e*3+n)*3+t]=a<0?r:c8}}}let ie=new Cc;ie.setAttribute(`position`,new sc(f,3)),ie.setAttribute(`normal`,new sc(M.normal,3)),ie.setAttribute(`uv`,new sc(M.uv,2)),ie.setAttribute(`color`,new sc(M.color,3));for(let e of[`aSmooth`,`aEdge`,`aCave`])ie.setAttribute(e,new sc(M[e],3));return ie.setAttribute(`aLayer`,new sc(M.aLayer,1)),ie}function d8(e,t,n,r={}){let i=new K(n);return u8(e,{kind:t,color:(e,t)=>t.copy(i),...r})}var f8=`./assets/models/`,p8=[`gravestone`,`grave_A`,`grave_B`,`gravemarker_A`,`gravemarker_B`,`crypt`,`coffin`,`fence`,`fence_broken`,`fence_pillar`,`arch`,`post_lantern`,`post_skull`,`shrine_candles`,`skull`,`ribcage`,`pillar`],m8=[`man`,`woman`,`bat`,`revolver`,`shotgun`,`sniper`,`houseA`,`houseB`,`houseC`,`inn`,`stable`,`church`,`castle`];async function h8(e){let t=new d6,n=[...m8.map(e=>[e,`${f8}${e}.glb`]),...p8.map(e=>[e,`${f8}graveyard/${e}.gltf`])],r=0,i=await Promise.all(n.map(async([i,a])=>{let o=await t.loadAsync(a);return e(++r/n.length),[i,o]}));return Object.fromEntries(i)}function g8(e){let t=e.image,n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`,{willReadFrequently:!0});r.drawImage(t,0,0);let{data:i}=r.getImageData(0,0,n.width,n.height);return(e,t,r)=>{let a=Math.min(n.width-1,Math.floor((e-Math.floor(e))*n.width)),o=(Math.min(n.height-1,Math.floor((t-Math.floor(t))*n.height))*n.width+a)*4;r.setRGB(i[o]/255,i[o+1]/255,i[o+2]/255,br)}}var _8={h:0,s:0,l:0};function v8(e,t){return/Wood/.test(e)?`wood`:/Roof/.test(e)?`slate`:/Plaster|Beige/.test(e)?`plaster`:/Metal/.test(e)?`metal`:(t.getHSL(_8),_8.s>.2&&_8.h>.02&&_8.h<.14&&_8.l<.5?`wood`:`stone`)}function y8(e,t={}){e.scene.updateMatrixWorld(!0);let n=new hs().setFromObject(e.scene,!0),r=n.getSize(new U),i=t.height?t.height/r.y:t.length?t.length/Math.max(r.x,r.y,r.z):1,a=n.getCenter(new U),o=new G().makeScale(i,i,i).multiply(new G().makeTranslation(-a.x,t.length?-a.y:-n.min.y,-a.z)),s=[];return e.scene.traverse(e=>{if(!(e instanceof yu))return;let n=e.material,r=e.geometry.clone();r.applyMatrix4(e.matrixWorld).applyMatrix4(o);let i=n.color.clone();t.tint?.(n.name,i);let a=n.map?g8(n.map):void 0,{uv:c}=r.attributes,{index:l}=r,u=t.emissive?.(n.name),d=u8(r,{kind:e=>(t.kind??v8)(n.name,e),vary:t.vary,crease:t.crease,wear:t.wear,color:(e,t)=>{if(!a){t.copy(i);return}let n=[0,1,2].map(t=>l?l.getX(e*3+t):e*3+t);a((c.getX(n[0])+c.getX(n[1])+c.getX(n[2]))/3,(c.getY(n[0])+c.getY(n[1])+c.getY(n[2]))/3,t),t.multiply(i)}});s.push({geometry:d,name:n.name,material:c6({lay:`cut`,vertexColors:!0,fog:t.fog,grime:t.grime,emissive:u?.[0],emissiveIntensity:u?.[1],side:n.side})})}),s}function b8(e){let t=new vo;for(let n of e){let e=new yu(n.geometry,n.material);e.castShadow=e.receiveShadow=!0,t.add(e)}return t}function x8(e,t){let n=new vo;if(!t.length)return n;for(let r of e){let e=new _d(r.geometry,r.material,t.length);t.forEach((t,n)=>e.setMatrixAt(n,t)),e.castShadow=e.receiveShadow=!0,e.computeBoundingSphere(),n.add(e)}return n}var S8=new wa,C8=new yi,w8=new U,T8=new U;function E8(e,t,n,r=0,i=1,a=0,o=0){return new G().compose(w8.set(e,t,n),C8.setFromEuler(S8.set(a,r,o,`YXZ`)),T8.setScalar(i))}function ex(e,t,n,r=()=>0,i=72){let a=e.attributes.position,o=e.attributes.skinIndex,s=e.attributes.skinWeight,c=tx(e);e.computeBoundingBox();let l=e.boundingBox.getSize(new U),u=Math.max(l.x,l.y,l.z)*1e-5,d=(e,t)=>`${Math.round(e.getX(t)/u)},${Math.round(e.getY(t)/u)},${Math.round(e.getZ(t)/u)}`,f=new Map,p=new U,m=new U,h=new U;for(let e of t){let t=e.attributes.position,n=tx(e);for(let e=0;e<n.count;e+=3){let r=[n.getX(e),n.getX(e+1),n.getX(e+2)];p.fromBufferAttribute(t,r[0]),m.fromBufferAttribute(t,r[1]),h.fromBufferAttribute(t,r[2]);let i=new U().crossVectors(m.sub(p),h.sub(p));for(let e of r){let n=d(t,e),r=f.get(n);r?r.push(i):f.set(n,[i])}}}let g=[],_=new Map,v=Math.cos(V.degToRad(i)),y=[];for(let e=0;e<c.count;e+=3){let t=[c.getX(e),c.getX(e+1),c.getX(e+2)];p.fromBufferAttribute(a,t[0]),m.fromBufferAttribute(a,t[1]),h.fromBufferAttribute(a,t[2]);let n=new U().crossVectors(m.sub(p),h.sub(p));if(n.lengthSq()===0)continue;let i=n.clone().normalize(),l=r(t[0],t[1],t[2]);for(let e of t){let t=d(a,e),n=new U;for(let e of f.get(t)){let t=e.length();t>0&&e.dot(i)/t>=v&&n.add(e)}n.normalize();let r=_.get(t)??[],c=r.find(e=>g[e].tag===l&&g[e].n.dot(n)>.995);if(c===void 0){c=g.length,r.push(c),_.set(t,r);let i=new Map;for(let t=0;t<4;t++){let n=s.getComponent(e,t);if(n>0){let r=o.getComponent(e,t);i.set(r,(i.get(r)??0)+n)}}g.push({tag:l,p:new U().fromBufferAttribute(a,e),n,w:i})}y.push(c)}}let b=(e,t)=>{let n=e.p.clone().add(t.p).multiplyScalar(.5),r=-n.clone().sub(e.p).dot(e.n),i=-n.clone().sub(t.p).dot(t.n),a=new Map(e.w);for(let[e,n]of t.w)a.set(e,(a.get(e)??0)+n);return{tag:e.tag,p:n.addScaledVector(e.n,r*.36).addScaledVector(t.n,i*.36),n:e.n.clone().add(t.n).normalize(),w:a}};for(let e=0;e<n;e++){let e=new Map,t=[],n=g.length,r=(t,r)=>{let i=t<r?t*n+r:r*n+t,a=e.get(i);return a===void 0&&(a=g.length,e.set(i,a),g.push(b(g[Math.min(t,r)],g[Math.max(t,r)]))),a};for(let e=0;e<y.length;e+=3){let[n,i,a]=[y[e],y[e+1],y[e+2]],o=r(n,i),s=r(i,a),c=r(a,n);t.push(n,o,c,o,i,s,c,s,a,o,s,c)}y=t}let x=new Float32Array(g.length*3),S=new Float32Array(g.length*3),C=new Uint16Array(g.length*4),w=new Float32Array(g.length*4);g.forEach((e,t)=>{e.p.toArray(x,t*3),e.n.toArray(S,t*3);let n=[...e.w].sort((e,t)=>t[1]-e[1]).slice(0,4),r=n.reduce((e,t)=>e+t[1],0);n.forEach(([e,n],i)=>{C[t*4+i]=e,w[t*4+i]=n/r})});let T=new Cc;return T.setAttribute(`position`,new sc(x,3)),T.setAttribute(`normal`,new sc(S,3)),T.setAttribute(`skinIndex`,new sc(C,4)),T.setAttribute(`skinWeight`,new sc(w,4)),T.setIndex(y),{geo:T,tags:g.map(e=>e.tag)}}function tx(e){return e.index??new sc(Uint32Array.from({length:e.attributes.position.count},(e,t)=>t),1)}var nx=class{height;root=new vo;bones={};mixer;actions=new Map;playing;clean=new Map;constructor(e,t,n,r){this.height=r;let i=l6(e.scene);i.scale.multiplyScalar(r/t.height),this.root.add(i);let a=c6({vertexColors:!0,layers:!0,scale:t.unit*(r/t.height),fx:n});i.traverse(e=>{e instanceof id&&(this.bones[e.name]=e,this.clean.set(e,{q:e.quaternion.clone(),p:e.position.clone()})),e instanceof rd&&(e.geometry=t.map.get(e.name),e.material=a,e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1)}),this.mixer=new v1(i);for(let t of e.animations)this.actions.set(t.name.split(`|`).pop().replace(`Man_`,``),this.mixer.clipAction(t))}play(e,{fade:t=.15,speed:n=1,once:r=!1,from:i=0}={}){let a=this.actions.get(e);a.timeScale=n,(a!==this.playing||r)&&(a.reset(),a.time=i,a.setLoop(r?sr:cr,1/0),a.clampWhenFinished=r,a.fadeIn(t).play(),this.playing&&this.playing!==a&&this.playing.fadeOut(t),this.playing=a)}stop(){this.mixer.stopAllAction(),this.playing=void 0}update(e){for(let[e,{q:t,p:n}]of this.clean)e.quaternion.copy(t),e.position.copy(n);this.mixer.update(e);for(let[e,{q:t,p:n}]of this.clean)t.copy(e.quaternion),n.copy(e.position)}place(e){return this.root.updateMatrixWorld(!0),this.root.worldToLocal(new U().setFromMatrixPosition(this.bones[e].matrixWorld))}spine(){let e=[`Body`,`Hips`,`Abdomen`,`Torso`],t=[],n=new U,r=this.root.matrixWorld.clone().invert();this.root.traverse(i=>{if(!(i instanceof rd))return;let{position:a,skinIndex:o,skinWeight:s}=i.geometry.attributes,c=i.skeleton.bones.map(t=>e.indexOf(t.name));for(let e=0;e<a.count;e++){let a=[0,0,0,0],l=0;for(let t=0;t<4;t++){let n=c[o.getComponent(e,t)];n>=0&&(a[n]+=s.getComponent(e,t),l+=s.getComponent(e,t))}if(l<.9)continue;let u=t[Math.round(i.getVertexPosition(e,n).applyMatrix4(i.matrixWorld).applyMatrix4(r).y/.02)]??=[0,0,0,0];for(let e=0;e<4;e++)u[e]+=a[e]}});let i=Object.keys(t).map(Number),a=i[0],o=i.at(-1);return{bones:e.map(e=>this.bones[e]),at:e=>{let n=[0,0,0,0];for(let r=-3;r<=3;r++){let i=t[V.clamp(Math.round(e/.02)+r,a,o)];if(!i)continue;let s=i[0]+i[1]+i[2]+i[3];for(let e=0;e<4;e++)n[e]+=i[e]/s}let r=n[0]+n[1]+n[2]+n[3];return n.map(e=>e/r)}}}attach(e,t,n){this.root.updateMatrixWorld(!0);let r=this.bones[e],i=new vo,a=new G().copy(this.root.matrixWorld).invert().multiply(r.matrixWorld),o=new U,s=new yi,c=new U;a.decompose(o,s,c);let l=new G().makeTranslation(o.x+n.x,o.y+n.y,o.z+n.z);i.matrix.copy(a.clone().invert().multiply(l)),i.matrix.decompose(i.position,i.quaternion,i.scale),i.add(t),r.add(i)}},rx=new WeakMap;function ix(e,t){let n=rx.get(e)??new Map;rx.set(e,n);let r=n.get(t);if(r)return r;let i=[],a=new Map;e.scene.updateMatrixWorld(!0),e.scene.traverse(e=>{e instanceof rd&&i.push(e)});for(let e of i){let n=e.material,r=n.map?g8(n.map):void 0,{uv:o}=e.geometry.attributes,s=new K,{geo:c,tags:l}=ex(e.geometry,i.map(e=>e.geometry),t,r&&((e,t,n)=>(r((o.getX(e)+o.getX(t)+o.getX(n))/3,(o.getY(e)+o.getY(t)+o.getY(n))/3,s),s.getHex()))),{skinIndex:u,skinWeight:d}=c.attributes,f=new Float32Array(u.count*3),p=[];for(let t=0;t<u.count;t++){(r?s.setHex(l[t]):s.copy(n.color)).toArray(f,t*3);let i=0,a=0;for(let e=0;e<4;e++){let n=d.getComponent(t,e);n>i&&(i=n,a=u.getComponent(t,e))}p.push(e.skeleton.bones[a].name)}a.set(e.name,{geo:c,bones:p,original:f,material:n.name,world:e.matrixWorld.clone()})}return n.set(t,a),a}function ax(e,t,n,r,i,a){let o=l6(e.scene),s=new v1(o),c=o.getObjectByName(t);s.clipAction(e.animations.find(e=>/(^|[|_])(Idle|Flying)$/.test(e.name))).play(),s.update(0),o.updateMatrixWorld(!0);let l=new Map(c.skeleton.bones.map(e=>[e.name,new U().setFromMatrixPosition(e.matrixWorld).multiplyScalar(i)])),u=e=>l.get(e),d=c.skeleton.bones.map((e,t)=>new G().multiplyMatrices(e.matrixWorld,c.skeleton.boneInverses[t]).multiply(c.bindMatrix)),{position:f,normal:p,skinIndex:m,skinWeight:h}=n.attributes,g=new U,_=new U,v=new G,y=new Uint8Array(f.count);for(let e=0;e<f.count;e++){v.elements.fill(0);for(let t=0;t<4;t++){let n=h.getComponent(e,t);if(n){let r=d[m.getComponent(e,t)].elements;for(let e=0;e<16;e++)v.elements[e]+=r[e]*n}}g.fromBufferAttribute(f,e).applyMatrix4(v).multiplyScalar(i),_.copy(g),a(g,r.bones[e],u,r.material),g.distanceToSquared(_)<1e-10||(y[e]=1,g.divideScalar(i).applyMatrix4(v.invert()),f.setXYZ(e,g.x,g.y,g.z))}let b=n.index,x=new Map,S=new U,C=new U,w=new U,T=n.boundingSphere?.radius??(n.computeBoundingSphere(),n.boundingSphere.radius),E=e=>`${Math.round(f.getX(e)/T*1e5)},${Math.round(f.getY(e)/T*1e5)},${Math.round(f.getZ(e)/T*1e5)}`,D=new Uint8Array(f.count);for(let e=0;e<b.count;e+=3){let t=[b.getX(e),b.getX(e+1),b.getX(e+2)];if(!t.some(e=>y[e]))continue;S.fromBufferAttribute(f,t[0]),C.fromBufferAttribute(f,t[1]).sub(S),w.fromBufferAttribute(f,t[2]).sub(S);let n=new U().crossVectors(C,w);for(let e of t){D[e]=1;let t=x.get(E(e));t?t.push(n):x.set(E(e),[n])}}for(let e=0;e<f.count;e++)if(D[e]){_.fromBufferAttribute(p,e),g.set(0,0,0);for(let t of x.get(E(e)))t.dot(_)>t.length()*.3&&g.add(t);g.lengthSq()>0&&(g.normalize(),p.setXYZ(e,g.x,g.y,g.z))}}function ox(e,t,n={}){e.scene.updateMatrixWorld(!0);let r=new hs().setFromObject(e.scene,!0),i=r.max.y-r.min.y,a=(n.tall??1)/i,o=new Map,s=new K,c=new K,l=1;for(let[r,i]of ix(e,n.levels??1)){let u=i.geo.clone(),d=i.bones.length,f=new Float32Array(d*3),p=new Float32Array(d);for(let e=0;e<d;e++){let[n,r]=t(i.bones[e],s.fromArray(i.original,e*3),i.material);c.set(n).toArray(f,e*3),p[e]=w3(r)}n.sculpt&&ax(e,r,u,i,a,n.sculpt),u.setAttribute(`color`,new sc(f,3)),u.setAttribute(`aLayer`,new sc(p,1)),o.set(r,u),l=i.world.getMaxScaleOnAxis()}return{map:o,height:i,unit:l}}var sx=new U,cx=new U,lx=new U,ux=new U,dx=new U,fx=new yi,px=new yi,mx=new yi,hx=new U,gx=new U;function _x(e,t){e.parent.matrixWorld.decompose(gx,mx,hx),e.matrixWorld.decompose(gx,px,hx),e.quaternion.copy(mx.invert().multiply(t).multiply(px)),e.updateMatrixWorld(!0)}function vx(e,t,n){ux.setFromMatrixPosition(e.matrixWorld),dx.setFromMatrixPosition(t.matrixWorld).sub(ux).normalize(),_x(e,fx.setFromUnitVectors(dx,hx.copy(n).sub(ux).normalize().clone()))}function yx(e,t,n,r,i){sx.setFromMatrixPosition(e.matrixWorld),cx.setFromMatrixPosition(t.matrixWorld),lx.setFromMatrixPosition(n.matrixWorld);let a=sx.distanceTo(cx),o=cx.distanceTo(lx),s=r.clone().sub(sx),c=Math.min(s.length(),(a+o)*.995);s.normalize();let l=(a*a-o*o+c*c)/(2*c),u=Math.sqrt(Math.max(0,a*a-l*l)),d=i.clone().addScaledVector(s,-i.dot(s)).normalize(),f=sx.clone().addScaledVector(s,l).addScaledVector(d,u),p=sx.clone().addScaledVector(s,c);vx(e,t,f),vx(t,n,p)}function bx(e,t,n){let r=t*(e.cols??12),i=Math.sin(r*.63+1.3)*.9+n*.5*Math.sin(r*1.1);return 1+(e.fold??1)*((.02+.07*n)*Math.cos(r*Math.PI+i)+.03*n*Math.sin(r*1.37+n*2.6)+.006*Math.sin(n*21+r*2.2)*(1-n))}function xx(e,t,n){let{rings:r,neck:i}=e.bodice,a=V.clamp(n,0,1)*(r.length-1),o=Math.min(r.length-2,Math.floor(a)),s=a-o,[c,l,u,d,f,p]=r[o].map((e,t)=>{let n=r[Math.max(0,o-1)][t],i=r[o+1][t],a=r[Math.min(r.length-1,o+2)][t];return e+.5*s*(i-n+s*(2*n-5*e+4*i-a+s*(3*(e-i)+a-n)))}),m=(t-.5)*(e.arc-2*i(c)),h=Math.sin(m),g=Math.cos(m),_=2/p,v=(e.lap??0)*(t-.5),y=1+(bx(e,t,0)-1)*(1-V.smoothstep(n,0,.6));return new U(Math.sign(h)*Math.abs(h)**_*(l*y+v),c,f-Math.sign(g)*Math.abs(g)**_*((g>0?d:u)*y+v))}function Sx(e,t,n,r,i,a){if(n<0){let o=xx(e,t,-n),s=.004;if(r){let i=xx(e,t+s,-n).sub(xx(e,t-s,-n)),a=xx(e,t,s-n).sub(xx(e,t,-n-s));o.addScaledVector(a.cross(i).normalize(),r)}i.push(o.x,o.y,o.z),a.push(0,t,0);return}if(e.form){let{at:o,normal:s,cols:c,rows:l,ground:u}=e.form,d=V.clamp(t,0,1)*c,f=n*l,p=Math.min(c-1,Math.floor(d)),m=Math.min(l-1,Math.floor(f)),h=m*(c+1)+p,g=d-p,_=f-m,v=e=>{let t=0;for(let[n,i]of[[h,(1-g)*(1-_)],[h+1,g*(1-_)],[h+c+1,(1-g)*_],[h+c+2,g*_]])t+=(o[n*3+e]+s[n*3+e]*r)*i;return t},y=v(1);i.push(v(0),y,v(2)),a.push((e.sway??.16)*.25*n*n*V.smoothstep(y-u,.03,.25),t,n*2.5);return}let{lerp:o,smoothstep:s}=V,c=(e.rows??6)*3,l=t*(e.cols??12),u=e.hem?s(n,e.hem.from,e.hem.to):0,d=(t-.5)*o(e.arc,e.hem?.arc??0,u)+o(e.offset??0,e.hem?.offset??0,u),f=r+(e.lap??0)*(t-.5),p=o(e.r0[0],e.r1[0],n),m=o(e.r0[1],e.r1[1],n),h=bx(e,t,n),g=e.vent&&n>e.vent.from?(n-e.vent.from)/(1-e.vent.from):0,_=g&&Math.sign(t-.5)*.5*e.vent.gap*g*Math.exp(-Math.abs(t-.5)*22),v=(.5+.5*Math.sin(l*2.57+.4))**2*.75+(.5+.5*Math.sin(l*7.9))*.25,y=(e.ragged??0)*v*V.smoothstep(n,1-3.2/c,1);i.push(Math.sin(d)*(p*h+f)+_,-n*e.length+y,-Math.cos(d)*(m*h+f)),a.push((e.sway??.16)*n*n,t+(t>.5?.12*g:0),n*2.5)}function Cx(e){let t=e.fine??1,n=Math.round((e.cols??12)*4*t),r=Math.round((e.rows??6)*3*t),i=e.bodice?.rows??0,a=[],o=[],s=[],c=(e,t)=>(e+i)*(n+1)+t,l=n/2,u=[];for(let t=-i;t<=r;t++)for(let s=0;s<=n;s++)Sx(e,s/n,t<0?t/i:t/r,0,a,o);if(e.vent){for(let t=0;t<=r;t++)if(t/r>e.vent.from){let n=c(t,l)*3,i=n=>{let i=[],a=[];return Sx(e,n,t/r,0,i,a),[i,a]},[s,d]=i(.499999),[f,p]=i(.500001);s.forEach((e,t)=>{a[n+t]=e,o[n+t]=d[t]}),u[t]=a.length/3,a.push(...f),o.push(...p)}}for(let e=-i;e<r;e++)for(let t=0;t<n;t++){let n=t===l&&u[e]||c(e,t),r=t===l&&u[e+1]||c(e+1,t);s.push(n,c(e,t+1),r,c(e,t+1),c(e+1,t+1),r)}let d=new Cc;return d.setAttribute(`position`,new q(a,3)),d.setAttribute(`aSway`,new q(o,3)),d.setIndex(s),d.computeVertexNormals(),d}function wx(e,t,n,r=10,i=16){let a=[],o=[],s=[];for(let c=0;c<=i;c++)for(let l=0;l<=r;l++)if(Sx(e,...t(l/r,c/i),n(l/r,c/i),a,o),c<i&&l<r){let e=c*(r+1)+l;s.push(e,e+1,e+r+1,e+1,e+r+2,e+r+1)}let c=new Cc;return c.setAttribute(`position`,new q(a,3)),c.setAttribute(`aSway`,new q(o,3)),c.setIndex(s),c.computeVertexNormals(),c}function Tx(e,t,n,r=0){let i=[];return Sx(e,t,n,r,i,[]),new U(...i)}function Ex(e,t,n,r=.004,i=24){let a=[],o=[],s=[],c=n/e.length,l=n/(e.arc*(e.r0[0]+e.r1[0])*.5),u=i*(t.length-1);for(let n=0;n<=u;n++){let d=Math.min(t.length-2,Math.floor(n/i)),f=n/i-d,[p,m]=t[d],[h,g]=t[d+1],_=p+(h-p)*f,v=m+(g-m)*f,y=Math.abs(h-p)*e.arc*e.r1[0]>Math.abs(g-m)*e.length;for(let[t,n]of[[-.5,6e-4],[-.3,1],[.3,1],[.5,6e-4]])Sx(e,y?_:_+t*l,y?V.clamp(v+t*c,0,1):v,n===1?r:n,a,o);if(n<u)for(let e=0;e<3;e++){let t=n*4+e;y?s.push(t,t+4,t+1,t+1,t+4,t+5):s.push(t,t+1,t+4,t+1,t+5,t+4)}}let d=new Cc;return d.setAttribute(`position`,new q(a,3)),d.setAttribute(`aSway`,new q(o,3)),d.setIndex(s),d.computeVertexNormals(),d}function e5(e,t,n){let r=new vo,i=b3(e),a=(e,t)=>{let n=new yu(e,t);n.castShadow=!0,n.frustumCulled=!1,r.add(n)};return a(i,c6({vertexColors:!0,layers:!0,fx:t,cloth:!0,side:n===void 0?2:0})),n!==void 0&&a(e[0],c6({color:n,kind:`cloth`,fx:t,cloth:!0,side:1})),r}function t5(e,t,n,r,i=`cloth`){let a=new yu(e,c6({color:t,kind:i,fx:n,emissive:r?.[0],emissiveIntensity:r?.[1]}));return a.castShadow=!0,a.frustumCulled=!1,a}var n5={revolver:{mag:6,cooldown:.3,reload:.94,pellets:1,spread:0,damage:1,farDamage:1,falloff:[0,1],pierce:!1,kick:.6},shotgun:{mag:2,cooldown:.38,reload:1.02,pellets:10,spread:.075,damage:.5,farDamage:.1,falloff:[9,22],pierce:!1,kick:1.3},sniper:{mag:5,cooldown:1.05,reload:1.5,pellets:1,spread:0,damage:4,farDamage:4,falloff:[0,1],pierce:!0,kick:1.5}},r5=[`revolver`,`shotgun`,`sniper`],i5={bat:{hp:.05,points:50},ghost:{hp:2,points:150},vampire:{hp:2,points:200},bride:{hp:3,points:300},boss:{hp:28.8,points:2e3}},a5={headMultiplier:2,farMultiplier:1.5,farDistance:16,killsPerComboLevel:3,maxCombo:5,hurtPenalty:100,bossPointsPerDamage:50},o5=[{min:2,name:`D`},{min:4,name:`C`},{min:6,name:`B`},{min:8,name:`A`},{min:10,name:`S`}],s5={eager:{vampire:.85,ghost:.9,bride:.9},tries:2,maxWarnings:2,minGap:.5,grace:1.2},c5={pace:.8},l5={enter:.14,leave:.12,fov:13,opens:.2,push:1.2,drag:.012,settle:13,recoil:{degrees:1,rise:.05,recover:.2}},u5={seconds:3,pace:.05,clock:1/3,recover:.25,haste:1.5,bossDamage:.5},d5=[0,5500,13500,25e3,4e4],f5=[{counts:{flocks:4,ghost:0,vampire:8,bride:0},speed:.9,blowEvery:3},{counts:{flocks:4,ghost:7,vampire:7,bride:0},speed:1,blowEvery:2.6},{counts:{flocks:4,ghost:5,vampire:8,bride:4},speed:1.05,blowEvery:2.3},{counts:{flocks:5,ghost:5,vampire:8,bride:6},speed:1.22,blowEvery:2},{counts:{flocks:5,ghost:3,vampire:7,bride:4},speed:1.15,blowEvery:2,bossAt:12}],p5=class{kind;root=new vo;fx;spheres=[];hp=0;alive=!1;active=!1;windup=-1;mark=new U;age=0;tries=0;dying=-1;deathTime=.9;constructor(e,t){this.kind=e,this.fx=a6(t),this.root.visible=!1}spawn(e){this.hp=i5[this.kind].hp,this.alive=this.active=this.root.visible=!0,this.age=0,this.windup=-1,this.dying=-1,this.tries=s5.tries,this.fx.glow.value=this.fx.flash.value=this.fx.dissolve.value=0,this.enter(e),this.placeSpheres()}update(e,t,n=1){if(!this.active)return;if(this.fx.flash.value=Math.max(0,this.fx.flash.value-e*9),this.dying>=0){this.dying+=e;let n=this.dying/this.deathTime;this.fx.glow.value=0,this.fx.dissolve.value=Math.min(1.01,n*n*1.05),this.die(e,n,t),n>=1&&this.retire();return}let r=e*n;if(this.age+=r,this.windup>=0){this.windup+=r;let e=Math.min(1,+this.windup);this.fx.glow.value=(.35+.65*e)*(.6+.4*Math.sin(this.windup*(12+e*20)))}else this.fx.glow.value=Math.max(0,this.fx.glow.value-e*5);this.think(r,t),this.root.updateMatrixWorld(!0),this.placeSpheres()}get solid(){return this.alive}get warning(){return this.alive&&this.windup>=0}provoke(e){return!1}wound(e,t,n){this.hp-=e,this.fx.flash.value=.85;let r=this.windup>=0;return this.windup=-1,this.hp<=1e-6?(this.kill(n),!0):(this.flinch(t,r,n),!1)}kill(e){this.alive&&(this.alive=!1,this.dying=0,this.fall(e))}retire(){this.alive=this.active=this.root.visible=!1}dismiss(){this.alive&&(this.alive=!1,this.windup=-1,this.dying=0)}flinch(e,t,n){}fall(e){}die(e,t,n){}spot(e,t,n,r=0){return e.road.clone().addScaledVector(e.fwd,t).addScaledVector(e.right,n).setY(r)}before(e,t,n,r=0){return e.hunter.clone().addScaledVector(e.fwd,t).addScaledVector(e.right,n).setY(r)}launch(e){this.mark.copy(e.hunter).sub(e.road),this.tries--}atMark(e,t,n,r=0){return e.road.clone().add(this.mark).addScaledVector(e.fwd,t).addScaledVector(e.right,n).setY(r)}face(e,t,n=9){let r=Math.atan2(e.x-this.root.position.x,e.z-this.root.position.z),i=Math.atan2(Math.sin(r-this.root.rotation.y),Math.cos(r-this.root.rotation.y));this.root.rotation.y+=i*Math.min(1,t*n)}glide(e,t,n){let r=e.clone().sub(this.root.position),i=r.length();return i>1e-4&&this.root.position.addScaledVector(r,Math.min(1,n*t/i)),Math.max(0,i-n*t)}},{lerp:m5,smoothstep:h5,degToRad:g5}=V,_5=class e{bins=[];tris;static BIN=.02;constructor(t,n,r=1){let i=[],a=new U,o=t.root.matrixWorld.clone();t.root.updateMatrixWorld(!0),o.copy(t.root.matrixWorld).invert(),t.root.traverse(t=>{if(!(t instanceof rd))return;let{position:s,skinIndex:c,skinWeight:l}=t.geometry.attributes,u=[],d=[];for(let e=0;e<s.count;e++){t.getVertexPosition(e,a).applyMatrix4(t.matrixWorld).applyMatrix4(o).divideScalar(r),u.push(a.x,a.y,a.z);let i=0,s=0;for(let t=0;t<4;t++){let n=l.getComponent(e,t);n>i&&(i=n,s=c.getComponent(e,t))}d.push(n.test(t.skeleton.bones[s].name))}let f=t.geometry.index;for(let t=0;t<f.count;t+=3){let n=[f.getX(t),f.getX(t+1),f.getX(t+2)];if(!n.some(e=>d[e]))continue;let r=i.length/9,a=n.map(e=>u[e*3+1]);for(let e of n)i.push(u[e*3],u[e*3+1],u[e*3+2]);for(let t=Math.floor(Math.min(...a)/e.BIN);t<=Math.floor(Math.max(...a)/e.BIN);t++)t>=0&&(this.bins[t]??=[]).push(r)}}),this.tris=new Float32Array(i)}radius(t,n,r=0,i=0){let a=Math.sin(g5(t)),o=Math.cos(g5(t)),s=this.tris,c=0;for(let t of this.bins[Math.floor(n/e.BIN)]??[]){let e=t*9,l=[],u=[],d=[];for(let t=0;t<3;t++){let c=s[e+t*3]-i,f=s[e+t*3+2]-r;l.push(c*o-f*a),u.push(c*a+f*o),d.push(s[e+t*3+1]-n)}let f=(l[1]-l[0])*(d[2]-d[0])-(l[2]-l[0])*(d[1]-d[0]);if(Math.abs(f)<1e-12)continue;let p=(-l[0]*(d[2]-d[0])+d[0]*(l[2]-l[0]))/f,m=(-d[0]*(l[1]-l[0])+l[0]*(d[1]-d[0]))/f;p<-1e-4||m<-1e-4||p+m>1.0002||(c=Math.max(c,u[0]+p*(u[1]-u[0])+m*(u[2]-u[0])))}return c}};function v5(e,t){let n=t.cols??16,r=t.rows??8,i=t.axis??0,a=t.axisX??0,o=[],s=[],c=typeof t.out==`number`?()=>t.out:t.out;for(let l=0;l<=n;l++){let u=l/n,d=m5(t.from,t.to,u),f=g5(d),p=0;for(let m=0;m<=r;m++){let h=m/r,g=m5(t.top(d,u),t.bottom(d,u),h),_=t.on?t.on(d,g):e.radius(d,g,i,a),v=p&&(!_||t.hold!==void 0&&_<p*(1-t.hold))?p*(1-(t.hold??.1)*.35):_;p=v;let y=v+(!t.loose&&(l===0||l===n||m===0||m===r)?.0015:c(u,h));if(o.push(a+Math.sin(f)*y,g,i+Math.cos(f)*y),l<n&&m<r){let e=l*(r+1)+m;s.push(e,e+1,e+r+1,e+1,e+r+2,e+r+1)}}}let l=new Cc;return l.setAttribute(`position`,new q(o,3)),l.setIndex(s),l.computeVertexNormals(),l}function y5(e,t,n=t,r=6,i=e.length*3){let a=new fp(e.map(e=>new U(...e))),o=new lh(a,i,1,r,!1),s=o.attributes.position,c=new U,l=new U;for(let e=0;e<=i;e++){a.getPointAt(e/i,c);let o=m5(t,n,e/i);for(let t=0;t<=r;t++){let n=e*(r+1)+t;l.fromBufferAttribute(s,n).sub(c).multiplyScalar(o).add(c),s.setXYZ(n,l.x,l.y,l.z)}}return o.computeVertexNormals(),o}function b5(e,t,n){return new sh(e,10,5,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1).applyQuaternion(new yi().setFromUnitVectors(new U(0,1,0),n.clone().normalize())).translate(t.x,t.y,t.z)}function x5(e,t,n){let r=[];for(let n=0;n<=20;n++){let i=n/20*Math.PI*2,a=Math.cos(i),o=Math.sin(i),s=1/Math.max(Math.abs(a),Math.abs(o))**.75;r.push([a*s*e/2,o*s*t/2,0])}return b3([y5(r,n,n,6,40),y5([[-e*.5,0,n],[0,0,n*1.6],[e*.5,0,n]],n*.6)].map(C5))}function S5(e){let t=[],n=[];return[-1.5,-.5,.5,1.5].forEach((r,i)=>{let a=e.length*[.8,.96,1,.9][i],o=r*e.thick*1.95,s=[[0,.012,o]],c=.12,l=0,u=.012,d=o,f=r*(e.spread??.06);for(let t of[.42,.33,.25])c+=e.curl*.5,l-=e.side*Math.sin(c)*a*t,u-=Math.cos(c)*a*t,d+=f*a*t,s.push([l,u,d]);if(t.push(y5(s,e.thick,e.thick*.62,7,9),new sh(e.thick*.62,7,5).translate(l,u,d)),t.push(new sh(e.thick*1.08,7,5).translate(s[1][0],s[1][1],s[1][2])),e.claw){let t=c+.35;n.push(y5([[l,u,d],[l-e.side*Math.sin(c)*e.claw*.5,u-Math.cos(c)*e.claw*.5,d],[l-e.side*Math.sin(t)*e.claw,u-Math.cos(t)*e.claw,d]],e.thick*.5,8e-4,6,6))}}),{flesh:b3(t.map(C5)),claws:n.length?b3(n.map(C5)):null}}function C5(e){for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&t!==`aSway`&&e.deleteAttribute(t);return e.index||e.setIndex(Array.from({length:e.attributes.position.count},(e,t)=>t)),e}function Z(e,t,n,r){C5(e);let i=e.attributes.position.count,a=new K,o=new U,s=new Float32Array(i*3);for(let t=0;t<i;t++)a.set(n),r?.(o.fromBufferAttribute(e.attributes.position,t),a),a.toArray(s,t*3);return e.setAttribute(`color`,new sc(s,3)),e.setAttribute(`aLayer`,new sc(new Float32Array(i).fill(w3(t)),1)),e}var w5=class{body;bones=[];legs=[];constructor(e){this.body=e;for(let t of[`R`,`L`]){let n=[`UpperLeg`,`LowerLeg`,`Foot`].map(n=>e.bones[n+t]),[r,i,a]=[`UpperLeg`,`LowerLeg`,`Foot`].map(n=>e.place(n+t)),o=[new id,new id];o[0].position.copy(r),o[1].position.copy(i),e.root.add(...o),this.bones.push(...o),this.legs.push({side:t===`L`?1:-1,joints:n,parts:o,rest:[i.clone().sub(r).normalize(),a.clone().sub(i).setZ(0).normalize()]})}}update(){let{root:e}=this.body;for(let{side:t,joints:n,parts:r,rest:i}of this.legs){let a=n.map(t=>e.worldToLocal(new U().setFromMatrixPosition(t.matrixWorld)));r.forEach((e,n)=>{let o=a[n+1].clone().sub(a[n]).normalize();o.z=Math.max(o.z,i[n].z),o.x=t*Math.max(o.x*t,i[n].x*t),e.quaternion.setFromUnitVectors(i[n],o.normalize()),e.position.copy(n?r[0].position.clone().addScaledVector(i[0].clone().applyQuaternion(r[0].quaternion),a[1].distanceTo(a[0])):a[0])})}}},T5=class{body;fx;scale;waist;pieces=new Map;bent=[];constructor(e,t,n=1,r){this.body=e,this.fx=t,this.scale=n,this.waist=r}add(e,t,n,r,i=[0,0,0],a){Z(t,n,r,a).translate(...i);let o=this.pieces.get(e);return o?o.push(t):this.pieces.set(e,[t]),this}fit(e,t,n,r){let i=this.body.place(e).divideScalar(this.scale);return this.add(e,t,n,r,[-i.x,-i.y,-i.z])}bend(e,t,n,r){return this.bent.push(Z(e,t,n,r)),this}flaps;bones;rig(e,t,n=!1){if(!this.bones){let{bones:e,at:t}=this.body.spine();this.waist!==void 0&&(this.flaps=new w5(this.body),this.body.root.updateMatrixWorld(!0));let n=new cd([...e,...this.flaps?.bones??[]]);this.bones={skeleton:n,at:t,belt:this.body.place(`Hips`).y+(this.waist??.13),hip:this.body.place(`UpperLegL`).y,knee:this.body.place(`LowerLegL`).y,home:this.body.root.matrixWorld.clone()}}let{skeleton:r,at:i,belt:a,hip:o,knee:s,home:c}=this.bones,{position:l,aSway:u}=e.attributes,d=l.count;if(!e.attributes.skinIndex){let t=new Uint16Array(d*4),r=new Float32Array(d*4);for(let e=0;e<d;e++){let c=l.getY(e),d=h5(c,a+.03,a+.2),f=i(c).map((e,t)=>e*d+(t===1?1-d:0));for(let n=0;n<4;n++)t[e*4+n]=n,r[e*4+n]=f[n];if(!n||c>o+.1)continue;let p=l.getX(e),m=l.getZ(e),h=h5(m/Math.hypot(p,m),-.35,.45),g=h5(s+.1-c,0,.2),_=.9*h*h5(o+.1-c,0,.24),v=u.getY(e)>.5?6:4;t.set([0,1,v,v+1],e*4),r.set([0,1-_,_*(1-g),_*g],e*4)}e.setAttribute(`skinIndex`,new sc(t,4)),e.setAttribute(`skinWeight`,new sc(r,4))}let f=new rd(e,t);return f.castShadow=!0,f.frustumCulled=!1,f.bind(r,c),f}coat(e,t,n){let r=new vo,i={fx:this.fx,cloth:!0};return r.add(this.rig(b3(e),c6({...i,vertexColors:!0,layers:!0,side:0}),n),this.rig(e[0],c6({...i,color:t,kind:`cloth`,side:1}),n)),r}update(){this.flaps?.update()}sew(){if(this.bent.length){let e=this.rig(b3(this.bent),c6({vertexColors:!0,layers:!0,fx:this.fx,side:2}));this.body.root.add(e),this.body.root.updateMatrixWorld(!0),this.bent.length=0}for(let[e,t]of this.pieces){let n=new yu(b3(t),c6({vertexColors:!0,layers:!0,fx:this.fx,side:2}));n.castShadow=!0,n.frustumCulled=!1,n.scale.setScalar(this.scale),this.body.attach(e,n,new U)}this.pieces.clear()}};function E5(e,t=32,n=0,r=Math.PI*2,i){let a=new ih(new Sp(e.map(e=>new H(...e))).getPoints(e.length*3),t,n,r);if(i){let e=a.attributes.position,t=new U;for(let n=0;n<e.count;n++)t.fromBufferAttribute(e,n),i(t,Math.atan2(t.x,t.z)),e.setXYZ(n,t.x,t.y,t.z)}return a.computeVertexNormals(),a}function e7(e){let t=[],n=[],r=[],i=e.wave??0,a=i?14:9,o=t=>{let n=Math.sin(t*91.7+(e.seed??1)*13.1)*43758.5;return n-Math.floor(n)};for(let s=0;s<e.count;s++){let c=((s+o(s)*.8)/e.count-.5)*e.arc,l=m5(e.length[0],e.length[1],o(s+40)),u=s%3*.006+o(s+80)*.006,d=o(s+120)*6.28,f=t.length/3;for(let o=0;o<=a;o++){let p=o/a,m=c+Math.sin(p*4.4+d)*.07*p+i*Math.sin(p*11+d)*Math.min(1,p*2.5),h=e.width*(.5+.9*Math.sin(Math.min(1,p*1.5+.25)*Math.PI*.5))*(1-p**3)+8e-4,g=u+Math.sin(p*6+d)*.006*p+i*.09*Math.cos(p*11+d)*Math.min(1,p*2),_=m5(e.r0[0],e.r1[0],p)+g,v=m5(e.r0[1],e.r1[1],p)+g;for(let r of[-1,0,1]){let i=m+r*h/_,a=r?0:h*.55;t.push(Math.sin(i)*(_+a),-p*l,-Math.cos(i)*(v+a)),n.push(e.sway*p*p,s/e.count,p*2.5)}if(o<a)for(let e of[0,1]){let t=f+o*3+e;r.push(t,t+1,t+3,t+1,t+4,t+3)}}}let s=new Cc;return s.setAttribute(`position`,new q(t,3)),s.setAttribute(`aSway`,new q(n,3)),s.setIndex(r),s.computeVertexNormals(),s}function t7(e,t){let{x:n,y:r,z:i}=e;for(let{at:a,r:o,push:s,both:c}of t)for(let t of c?[1,-1]:[1]){let c=((n-a[0]*t)/o[0])**2+((r-a[1])/o[1])**2+((i-a[2])/o[2])**2;if(c>7)continue;let l=Math.exp(-c);e.x+=s[0]*t*l,e.y+=s[1]*l,e.z+=s[2]*l}}var n7=5125184,r7=7028542;function i7(e,t,n){if(!/Head|Face|Nose/.test(t))return;let r=n(`Head`);e.sub(r),t7(e,[{at:[.07,.108,.1],r:[.05,.02,.06],push:[-.006,-.014,.02],both:!0},{at:[0,.03,.14],r:[.035,.02,.05],push:[0,.004,.018]},{at:[.06,.015,.1],r:[.03,.025,.05],push:[-.012,0,-.006],both:!0}]),e.add(r)}var a7=new WeakMap,o7;function s7(e){if(o7)return o7;let t=new _5(e,/Body|Neck|Head|Face/),n=new Map,r=p(88),i=(i,a,o,s,c)=>{let l=[],u=[],d=[],f=e.place(i),p=new K;for(let e=0;e<s;e++){let e=y(r,-180,180),n=y(r,a,o),s=t.radius(e,n,.03);if(s<.03)continue;let m=V.degToRad(e),h=c*y(r,.6,1.3),g=h*.2,_=y(r,-.35,.35),v=l.length/3,b=(e,t,r)=>{let i=m+(e+_*t)/Math.max(s,.05),a=s-.006+r;l.push(Math.sin(i)*a-f.x,n-t-f.y,Math.cos(i)*a+.03-f.z)};b(-g,0,0),b(g,0,0),b(0,h*.5,h*.42),b(0,h,h*.5),u.push(v,v+2,v+1,v,v+3,v+2,v+1,v+2,v+3),p.setHex(Math.abs(e)<50&&i===`Body`?r7:n7).multiplyScalar(y(r,.55,1.35));for(let e of[.6,.6,1,1.5])d.push(p.r*e,p.g*e,p.b*e)}let m=new Cc;m.setAttribute(`position`,new q(l,3)),m.setIndex(u),m.computeVertexNormals(),Z(m,`hair`,n7),m.setAttribute(`color`,new q(d,3)),n.set(i,m)};i(`Body`,.15,.4,340,.05),i(`Head`,.41,.62,340,.032);let a=[-1,1].map(e=>Z(y5([[e*.022,.008,.155],[e*.022,-.014,.158],[e*.02,-.034,.15]],.0055,6e-4,6,6),`bone`,0xe9dfc6));return n.set(`Head`,b3([n.get(`Head`),...a])),o7=n}var c7=class e extends p5{body;vel=new U;phase=0;turnAt=1;center=new U;static flock={side:1,ahead:14,y:5};constructor(e,t){super(`bat`),this.body=new nx(e.bat,t,this.fx,.78),this.body.play(`Bat_Flying`),this.body.update(0);let n=c6({vertexColors:!0,layers:!0,side:2,fx:this.fx});for(let[e,t]of s7(this.body)){let r=new yu(t,n);r.frustumCulled=!1,this.body.attach(e,r,new U)}let r=new Set(s7(this.body).values());this.body.root.traverse(e=>{if(!(e instanceof yu)||e instanceof rd||r.has(e.geometry))return;let t=e.material.name===`Eyes`;e.geometry=function(e){let t=a7.get(e);if(t)return t;let n=e.clone(),r=n.attributes.position,i=[-1,1].map(e=>{let t=new hs,n=new U;for(let i=0;i<r.count;i++)Math.sign(n.fromBufferAttribute(r,i).x)===e&&t.expandByPoint(n);return t.getCenter(new U)});for(let e=0;e<r.count;e++){let t=i[+(r.getX(e)>0)];r.setXYZ(e,t.x+(r.getX(e)-t.x)*.7,t.y+(r.getY(e)-t.y)*.62,t.z+(r.getZ(e)-t.z)*.7)}return a7.set(e,n),n}(e.geometry),e.material=c6(t?{color:5900292,kind:`skin`,fx:this.fx,emissive:0xff2408,emissiveIntensity:1.1}:{color:1838868,kind:`leather`,fx:this.fx})}),this.root.add(this.body.root),this.deathTime=.7,this.spheres.push({center:this.center,radius:.5,zone:`body`})}static newFlock(t){e.flock={side:b(t.rng),ahead:y(t.rng,10,20),y:y(t.rng,3.2,6)}}enter(t){let n=e.flock;this.root.position.copy(this.spot(t,n.ahead+y(t.rng,-2,2),n.side*y(t.rng,13,18),n.y+y(t.rng,-1,1))),this.vel.copy(t.right).multiplyScalar(-n.side*y(t.rng,5,6.8)*t.speed).addScaledVector(t.fwd,y(t.rng,-.6,1.8)),this.phase=t.rng()*6,this.turnAt=y(t.rng,1.6,2.6),this.body.root.rotation.set(0,0,0),this.body.stop(),this.body.play(`Bat_Flying`,{speed:2.4,from:t.rng()}),t.rng()<.5&&t.sound(`bat`,this.root.position)}think(e,t){if(this.age>this.turnAt){if(this.turnAt+=y(t.rng,.9,1.7),this.age<4.5){let e=this.root.position.clone().sub(t.hunter).dot(t.right),n=Math.abs(e)>7?-Math.sign(e):b(t.rng);this.vel.copy(t.right).multiplyScalar(n*y(t.rng,4.5,6.5)*t.speed).addScaledVector(t.fwd,y(t.rng,-.5,2.5)),this.vel.y=y(t.rng,-1,1.6),t.sound(`bat`,this.root.position)}else this.vel.y=6}this.phase+=e*9;let n=this.root.position;n.addScaledVector(this.vel,e),n.y=Math.max(1.8,n.y+Math.sin(this.phase)*e*2.2),this.face(n.clone().add(this.vel),e,10),this.body.update(e),this.age>6.5&&this.retire()}placeSpheres(){this.center.copy(this.root.position).y+=.36}fall(e){e.burst(`blood`,this.center,8),this.vel.multiplyScalar(.4).y=1.5}die(e){this.vel.y-=14*e,this.root.position.addScaledVector(this.vel,e),this.body.root.rotation.z+=e*11}},{lerp:l7}=V;function u7(e,t,n,r,i=8,a=9){let o=[],s=[];for(let c=0;c<=i;c++)for(let l=0;l<=a;l++){let u=c/i,d=l/a,f=Math.sin(u*Math.PI),p=d*(1-n*f*d),m=e(p),h=t(p),g=l===a?.02*Math.sin(c*7.3+n*90):0;if(o.push(l7(m[0],h[0],u)*(1-g),l7(m[1],h[1],u)*(1-g),-r*f*(.35+.65*d)+.006*Math.sin(d*9+u*14)),c<i&&l<a){let e=c*(a+1)+l;s.push(e,e+1,e+a+1,e+1,e+a+2,e+a+1)}}let c=new Cc;return c.setAttribute(`position`,new q(o,3)),c.setIndex(s),c.computeVertexNormals(),c}function d7(e,t,n){let r=[.42,.24],i=new K(t),a=i.clone().multiplyScalar(.5),o=new K,s=(...e)=>t=>{let n=Math.min(e.length-2,Math.floor(t*(e.length-1))),r=t*(e.length-1)-n;return[l7(e[n][0],e[n+1][0],r),l7(e[n][1],e[n+1][1],r)]},c=e=>(t,n)=>{let r=Math.hypot(t.x-e[0],t.y-e[1])/.6;n.multiplyScalar(.72+.5*Math.min(1,r)).lerp(o.setHex(8006178),.25*Math.min(1,r*r))},l=t=>{let r=new yu(b3(t.map(e=>(e.deleteAttribute(`uv`),e))).scale(e,e,e),c6({vertexColors:!0,layers:!0,side:2,fx:n}));return r.castShadow=!0,r.frustumCulled=!1,r},u=(e,t,n,r=10)=>Z(y5(e,t,n,6,r),`leather`,a),d=(e,t,n)=>Z(C5(new sh(n,8,6).translate(e,t,0)),`leather`,a),f=new vo,p=new vo,m=c([.1,.1]),h=s([0,0],[.2,.135],r),g=e=>[l7(0,.4,e),-.3-.06*(1-e)+.085*Math.sin(e*Math.PI)],_=u7(e=>{let t=h(0),n=g(0);return[l7(t[0],n[0],e),l7(t[1],n[1],e)]},e=>{let t=h(.5),n=g(.5);return[l7(t[0],n[0],e),l7(t[1],n[1],e)]},.08,.02),v=u7(e=>{let t=h(.5),n=g(.5);return[l7(t[0],n[0],e),l7(t[1],n[1],e)]},e=>{let t=h(1),n=g(1);return[l7(t[0],n[0],e),l7(t[1],n[1],e)]},.08,.025);f.add(l([Z(_,`membrane`,i,m),Z(v,`membrane`,i,m),u([[0,0,0],[.11,.055,.004],[.24,.155,.004],[.42,.24,0]],.019,.011,14),u([[.05,.03,.004],[.14,.09,.012],[.25,.16,.004]],.012,.008),u([[.2,.13,0],[.205,-.02,-.008],[.2,-.235,0]],.005,.002),d(0,0,.024),d(.215,.145,.0155)])),p.position.set(r[0]*e,r[1]*e,0);let y=[[.62,.08],[.545,-.17],[.4,-.42],[.2,-.49],[-.02,-.54]],b=[],x=(e,t)=>n=>{let r=(t-1.2)*-.035*Math.sin(n*Math.PI),i=Math.hypot(...e);return[e[0]*n-e[1]/i*r,e[1]*n+e[0]/i*r]};return y.forEach((e,t)=>{let n=x(e,t),r=e=>[...n(e),.002];b.push(u([r(0),r(.33),r(.66),r(1)],t?.0085:.011,.0018,12),d(...n(.36),.0095),d(...n(.68),.0068)),t<y.length-1&&b.push(Z(u7(n,x(y[t+1],t+1),.16,.022),`membrane`,i,c([0,0])))}),b.push(d(0,0,.0165),Z(y5([[0,0,0],[-.012,.045,.012],[.002,.082,.03],[.022,.09,.045]],.0105,.001,7,9),`bone`,2761244)),p.add(l(b)),f.add(p),{root:f,tip:p}}var f7=[7019792,985869,0xb9a779],p7=0xb4c6c6,m7=0xb4b0a6,h7=9406587,g7=new K(4865328),_7=new K(4852234);function v7(e,t,n){let r=/^Left/.test(t)?`Left`:`Right`;if(/HandIndex[1-4]/.test(t)){let t=n(`${r}HandIndex1`);e.set(V.lerp(t.x,e.x,.5),V.lerp(t.y+.01,e.y,.1),V.lerp(t.z,e.z,.7));return}if(!/Head|Neck/.test(t))return;let i=n(`Head`);e.sub(i),t7(e,[{at:[.034,.098,.1],r:[.021,.013,.035],push:[0,0,-.011],both:!0},{at:[.032,.12,.105],r:[.03,.009,.03],push:[0,-.002,.007],both:!0},{at:[.058,.062,.07],r:[.02,.014,.04],push:[.006,.002,.006],both:!0},{at:[.05,.025,.08],r:[.022,.022,.045],push:[-.011,0,-.008],both:!0},{at:[0,.055,.12],r:[.009,.018,.03],push:[0,0,.006]},{at:[0,-.008,.1],r:[.02,.014,.04],push:[0,-.005,.006]}]),e.add(i)}var y7=class extends p5{body;wings=[];back=new vo;tilt=new vo;head=new U;chest=new U;hips=new U;state=`fly`;t=0;side=1;radius=6;height=6;ahead=16;attackAt=3;leaveAt=8;from=new U;last=new U;constructor(e,t){super(`bride`),this.body=new nx(e.woman,t,this.fx,1.74),this.body.play(`Idle`),this.body.update(0),function(e,t){let n=(e,t,n)=>new U(e,t,n),{smoothstep:r}=V,i=new T5(e,t),a=new _5(e,/Spine|Hips|Neck|Shoulder/),o=(e,t)=>(n,i)=>i.lerp(g7,r(-n.y+.07*Math.sin(n.x*23)+.05*Math.sin(n.z*31),e,t)*.75).lerp(_7,n.z>0?.55*(1-r(Math.hypot(n.x-.05+.03*Math.sin(n.y*21),(n.y+.12)*.4),.02,.15)):0),s={arc:Math.PI*2,r0:[.16,.13],r1:[.42,.4],length:1.15,ragged:.4,sway:.5,cols:18,rows:7},c={arc:4.9,r0:[.172,.142],r1:[.43,.42],length:.86,ragged:.3,sway:.36,cols:15,rows:5,fold:1.3},l={arc:5.3,r0:[.18,.15],r1:[.3,.3],length:.4,ragged:.2,sway:.13,cols:17,rows:3,fold:1.5},u=(e,t,n)=>Z(Ex(e,[[.006,t],[.994,t]],n,.005,70),`felt`,0xc7c0b0);e.attach(`Hips`,e5([Z(Cx(s),`cloth`,m7,o(.55,1.1)),Z(Cx(c),`cloth`,h7,o(.5,.9)),Z(Cx(l),`cloth`,m7,o(.9,1.4)),u(c,.6,.03),u(c,.66,.008),u(l,.45,.022)],t),n(0,.12,0)),i.fit(`Spine1`,v5(a,{from:-180,to:180,top:e=>1.285+.03*Math.exp(-(((Math.abs(e)-32)/20)**2)),bottom:e=>.95-.06*Math.exp(-((e/26)**2)),out:.011,cols:56,rows:14,loose:!0}),`cloth`,h7);for(let e of[-64,-40,-17,17,40,64])i.fit(`Spine1`,v5(a,{from:e-1.6,to:e+1.6,top:()=>1.28,bottom:()=>.97,out:.0165,cols:2,rows:14}),`cloth`,0xaaa497);for(let e=0;e<6;e++){let t=1.24-e*.05,n=a.radius(180,t)+.016;for(let e of[-1,1])i.fit(`Spine1`,y5([[-.028*e,t,-n],[0,t-.024,-n-.006],[.028*e,t-.048,-n]],.0026,.0026,5),`leather`,3813416)}let d=Cx({arc:Math.PI*2,r0:[.168,.118],r1:[.212,.172],length:.1,ragged:.045,cols:24,rows:2,fold:1.8});d.deleteAttribute(`aSway`),i.fit(`Spine2`,d.translate(0,1.325,0),`cloth`,m7),i.add(`Neck`,E5([[.052,-.008],[.056,-.006],[.056,.006],[.052,.008]],28).scale(1,1,1.05),`cloth`,1182736,[0,.045,.012]),i.add(`Neck`,b5(.013,n(0,0,0),n(0,0,1)),`metal`,9053216,[0,.036,.075]);for(let a of[`Left`,`Right`]){let s=a===`Left`?1:-1,c=e.place(`${a}ForeArm`),l=e.place(`${a}Hand`).sub(c),u={arc:5.6,r0:[.052,.052],r1:[.125,.115],length:.3,ragged:.17,sway:.1,cols:10,rows:3,fold:1.4};e.attach(`${a}ForeArm`,e5([Z(Cx(u),`cloth`,m7,o(.2,.5)),Z(Ex(u,[[.01,.04],[.99,.04]],.016,.004,30),`felt`,0xc7c0b0)],t),n(l.x*.1,.02,l.z*.1));let d=S5({side:s,curl:.45,length:.108,thick:.0088,claw:.05,spread:.3});i.add(`${a}HandIndex1`,d.flesh,`skin`,0xa4b6b6,[0,.012,0],(e,t)=>t.lerp(_7,r(-e.y,.06,.14)*.6)),i.add(`${a}HandIndex1`,d.claws,`bone`,2825244,[0,.012,0])}e.attach(`Head`,e5([Z(Cx({arc:3.6,r0:[.1,.11],r1:[.23,.18],length:.52,ragged:.16,sway:.28,cols:12,rows:4}),`hair`,0x9a9a9a),Z(e7({count:38,arc:4,r0:[.108,.118],r1:[.25,.205],length:[.4,.66],width:.019,sway:.3}),`hair`,0xffffff)],t),n(0,.19,-.01));for(let e=0;e<11;e++){let t=(e-5)*.4,n=.028+.006*Math.sin(e*5),r=[Math.sin(t)*.112,.2-.03*Math.cos(t)+.006*Math.sin(e*3),Math.cos(t)*.118+.012],a=E5([[.001,0],[.6,.12],[.95,.5],[.72,.85],[.5,.6],[.3,.9],[.05,.7]],9,0,Math.PI*2,(t,n)=>{let r=1+.2*Math.sin(n*5+e);t.x*=r,t.z*=r});i.add(`Head`,a.scale(n,n,n).rotateX(1.1).rotateY(t),`cloth`,e%3?4856348:2890264,r)}let f=new _5(e,/Head/),p=e.place(`Head`),m=p.z+.01,h=(e,t,n)=>{let r=V.degToRad(e),i=f.radius(e,p.y+t,m,p.x)+n;return[Math.sin(r)*i,t,Math.cos(r)*i+m-p.z]};for(let r of[1,-1]){i.add(`Head`,new sh(1,14,8).scale(.021,.014,.006).rotateY(r*.3).rotateZ(r*.2),`skin`,2363412,h(r*18,.098,-.0045)),e.attach(`Head`,t5(new sh(1,12,8).scale(.0115,.0068,.006).rotateY(r*.3).rotateZ(r*.24),0xff3010,t,[0xff2408,3.4],`skin`),n(...h(r*18,.098,-.003)));let a=h(r*7,.018,.002);i.add(`Head`,y5([a,[a[0],a[1]-.011,a[2]+.002],[a[0],a[1]-.021,a[2]]],.0033,5e-4),`bone`,0xe9dfc6)}i.add(`Head`,v5(f,{from:-13,to:13,top:e=>p.y+.024+.003*Math.cos(e*.24)-.0016*Math.cos(e*.5),bottom:e=>p.y+.021-.013*Math.cos(e/13*1.5),out:.0035,cols:16,rows:5,axis:m,axisX:p.x}),`skin`,4852754,[-p.x,-p.y,-p.z]),i.add(`Head`,y5([h(10,.014,.002),h(11,-.002,.002),h(10.5,-.02,.0015)],.002,.001),`metal`,6030857),i.sew()}(this.body,this.fx);for(let e of[-1,1]){let t=d7(1.75,7164760,this.fx);t.root.scale.x=e,this.wings.push(t),this.back.add(t.root)}this.back.position.set(0,1.32,-.12),this.tilt.add(this.body.root,this.back),this.tilt.children.forEach(e=>{--e.position.y}),this.tilt.position.y=1,this.root.add(this.tilt),this.spheres.push({center:this.head,radius:.23,zone:`head`},{center:this.chest,radius:.4,zone:`body`},{center:this.hips,radius:.38,zone:`body`}),this.deathTime=1.1}set hair(e){this.body.bones.Head.traverse(t=>{t instanceof yu&&t.geometry.attributes.aSway&&t.material.color.set(f7[e])})}enter(e){this.side=b(e.rng),this.radius=y(e.rng,5,8),this.height=y(e.rng,4.5,7.5),this.ahead=y(e.rng,13,19),this.attackAt=e.rng()<s5.eager.bride?y(e.rng,2.6,4):99,this.leaveAt=8,this.root.position.copy(this.spot(e,this.ahead+10,this.side*16,this.height+7)),this.last.copy(this.root.position),this.state=`fly`,this.t=0,e.sound(`bride`,this.root.position)}think(e,t){this.t+=e;let n=this.root.position,r=.95,i=7;switch(this.state){case`fly`:{let r=this.age*.95*t.speed*this.side,i=this.spot(t,this.ahead+Math.sin(r*2)*3,Math.cos(r)*this.radius*this.side,this.height+Math.sin(this.age*1.6)*1.2);n.lerp(i,1-Math.exp(-e*2.2)),this.face(n.clone().add(n.clone().sub(this.last).setY(0)).addScaledVector(t.fwd,-.02),e,5),this.tries>0&&this.age>this.attackAt&&t.mayAttack()?this.threaten(t):this.age>this.leaveAt&&this.leave(t);break}case`hover`:r=.15,i=12,n.lerp(this.before(t,8.5,this.lane,2.9),1-Math.exp(-e*4)),this.face(t.hunter,e),this.windup>=1&&(this.windup=-1,this.state=`dive`,this.t=0,this.launch(t),this.from.copy(n),t.sound(`lunge`,n));break;case`dive`:{r=1.35,i=0;let e=Math.min(1,this.t/.5);n.lerpVectors(this.from,this.atMark(t,1,.1,.7),e*e),e>=1&&(t.strike(this)!==`hit`&&this.tries>0?this.regroup():this.leave(t));break}case`reel`:r=-.35,i=15,n.addScaledVector(t.fwd,e*4).y+=e*2.5,this.t>.5&&(this.state=`fly`,this.attackAt=this.age+2.2);break;case`leave`:i=11,n.addScaledVector(t.fwd,e*9).addScaledVector(t.right,this.side*e*6).y+=e*9,this.t>1.6&&this.retire()}this.last.lerp(n,.5),this.tilt.rotation.x=V.damp(this.tilt.rotation.x,r,7,e);let a=i?Math.sin(this.age*i):-.9;this.wings.forEach((e,t)=>{let n=t?1:-1;e.root.rotation.set(0,n*(i?.25:.9),n*(.2+a*.6)),e.tip.rotation.z=-.15+a*.45}),this.body.update(e),this.arms()}lane=0;arms(){let{bones:e}=this.body;this.root.updateMatrixWorld(!0);let t=new U(0,0,1).transformDirection(this.tilt.matrixWorld),n=new U(0,1,0).transformDirection(this.tilt.matrixWorld),r=new U().crossVectors(t,n),i=this.state===`hover`||this.state===`dive`;for(let[a,o]of[[`Right`,1],[`Left`,-1]]){let s=new U().setFromMatrixPosition(e.Spine2.matrixWorld).addScaledVector(n,i?.38:.12).addScaledVector(t,.4).addScaledVector(r,o*(i?.34:.42));yx(e[`${a}Arm`],e[`${a}ForeArm`],e[`${a}Hand`],s,r.clone().multiplyScalar(o).addScaledVector(n,-.6))}}provoke(e){return this.state!==`fly`||this.age<1.2||this.tries<=0?!1:(this.threaten(e),!0)}threaten(e){this.state=`hover`,this.t=0,this.windup=0,this.lane=y(e.rng,0,4),e.sound(`bride`,this.root.position)}regroup(){this.state=`reel`,this.t=0,this.leaveAt=this.age+7}leave(e){this.state=`leave`,this.t=0,this.windup=-1,e.sound(`bride`,this.root.position)}flinch(e,t,n){n.burst(`blood`,this.chest,7),(this.state===`dive`||t)&&(this.state=`reel`,this.t=0)}fall(e){e.burst(`blood`,this.chest,10),e.burst(`ash`,this.chest,24),this.from.set(0,2.2,0)}die(e){this.from.y-=13*e,this.root.position.y=Math.max(.1,this.root.position.y+this.from.y*e),this.tilt.rotation.x+=e*2.6,this.root.rotation.y+=e*4,this.wings.forEach((e,t)=>{e.root.rotation.z=(t?1:-1)*1.1}),this.body.update(e)}placeSpheres(){let{bones:e}=this.body;this.head.setFromMatrixPosition(e.Head.matrixWorld).lerp(this.hips.setFromMatrixPosition(e.HeadTop_End.matrixWorld),.45),this.chest.setFromMatrixPosition(e.Spine1.matrixWorld),this.hips.setFromMatrixPosition(e.Hips.matrixWorld)}},b7=.5,x7=1.9,S7=.45,C7=.5,w7=7316390,T7;function E7(e){let t=S5({side:e,curl:.55,length:.2,thick:.0092,claw:.055,spread:.45}),n=0xb4dcd0,r=[Z(t.flesh.translate(0,-.55,0),`bone`,n),Z(t.claws.translate(0,-.55,0),`bone`,6131592)];for(let e of[-1,1])r.push(Z(y5([[0,-.1,e*.013],[0,-.3,e*.02],[0,-.46,e*.012]],.0095,.0115,7,8),`bone`,n));for(let e of[-1.5,-.5,.5,1.5])r.push(Z(y5([[0,-.47,e*.008],[0,-.545,e*.0175]],.0078,.0085,6,4),`bone`,n));return r.push(Z(y5([[0,-.48,.016],[-e*.01,-.53,.045],[-e*.02,-.585,.058],[-e*.035,-.64,.055]],.0088,.002,7,9),`bone`,n)),b3(r)}var e9=class extends p5{head=new U;chest=new U;mats=[];arms=[];seen=0;cycle=0;t=0;attacks=!1;lunging=-1;from=new U;lane=0;constructor(){super(`ghost`,6750192);let e=(e,t)=>(this.mats.push({m:e,full:t}),e),t=(t,n,r,i,a,o)=>{let s=e(c6({color:i,kind:`cloth`,fx:this.fx,cloth:!0,side:2,opacity:1,emissive:1923686,emissiveIntensity:.7,veil:!0}),a),c=new yu(Cx(t),s);return c.position.set(0,n,r),c.frustumCulled=!1,c.renderOrder=o,c},n=(t,n)=>{let r=e(c6({vertexColors:!0,layers:!0,fx:this.fx,opacity:1,side:2,emissive:3119762,emissiveIntensity:n}),1.25);r.depthWrite=!0;let i=new yu(t,r);return i.frustumCulled=!1,i},{skull:r,hand:i}=T7??={skull:function(){let{smoothstep:e,lerp:t}=V,n=new U,r=new U,i=[],a=(e,t)=>{let r=e.attributes.position;for(let e=0;e<r.count;e++)t(n.fromBufferAttribute(r,e)),r.setXYZ(e,n.x,n.y,n.z);return e.computeVertexNormals(),e};i.push(Z(a(new sh(1,52,40),n=>{r.copy(n),n.set(n.x*.126,n.y*(n.y>0?.142:.13),n.z*.145);let i=e(-r.y,.15,.8),a=Math.max(.12,Math.hypot(r.x,r.z)),o=t(1,a**-.62,i);n.x*=o,n.z*=o,n.x*=t(1,.56,i),r.z>0?n.z=t(n.z,.116*(r.z/a)**.5*Math.min(1,a*2.4),i*.9):n.z*=t(1,.55,i),t7(n,[{at:[.052,.026,.125],r:[.045,.015,.04],push:[0,0,.014],both:!0},{at:[.118,-.005,.05],r:[.03,.05,.05],push:[-.016,0,0],both:!0},{at:[.084,-.05,.085],r:[.032,.016,.045],push:[.014,0,.016],both:!0},{at:[.07,-.098,.07],r:[.03,.026,.05],push:[-.02,0,-.016],both:!0},{at:[.052,-.012,.13],r:[.027,.024,.06],push:[0,0,-.07],both:!0},{at:[0,-.066,.135],r:[.013,.021,.05],push:[0,0,-.045]},{at:[0,-.02,.14],r:[.01,.02,.03],push:[0,0,.01]}])}),`bone`,0xbfe0d6,(t,n)=>{let r=Math.abs(t.x),i=e(t.z,0,.03),a=(1-e(Math.hypot((r-.052)/.036,(t.y+.014)/.034),.6,1.2))*i,o=(1-e(Math.hypot(r/.019,(t.y+.066)/.026),.5,1.15))*i;n.multiplyScalar(1-.93*Math.max(a,o)).multiplyScalar(.72+.28*e(t.y,-.14,.02))}));let o=a(y5([[-.086,-.075,.005],[-.084,-.15,.022],[-.062,-.192,.07],[-.024,-.205,.106],[0,-.207,.112],[.024,-.205,.106],[.062,-.192,.07],[.084,-.15,.022],[.086,-.075,.005]],.0155,.0155,9,44),n=>{let r=e(-n.y,.15,.19);n.y=t(n.y,-.197+(n.y+.197)*1.75,r),n.x*=1-.1*(1-r)});i.push(Z(o,`bone`,0xbfe0d6,(e,t)=>t.multiplyScalar(.8+e.z)));for(let[e,t,n,r]of[[-.131,10,0,.011],[-.186,9,.002,.0095]])for(let a=0;a<t;a++){let o=((a+.5)/t-.5)*2.3,s=1-.25*Math.abs(o);(t!==10||a!==7)&&i.push(Z(new Tf(.0062*s,r*s,2,6).translate(Math.sin(o)*.055,e,.05+Math.cos(o)*(.057+n)),`bone`,0xd9dcc0))}return b3(i)}(),hand:[1,-1].map(E7)},a=n(r,.2);a.position.set(0,1.76,.1),this.root.add(a);for(let t of[-1,1]){let n=new yu(new sh(.0105,10,8),e(c6({color:6750192,kind:`skin`,fx:this.fx,opacity:1,emissive:8388592,emissiveIntensity:2.6}),1.3));n.position.set(t*.05,1.746,.175),this.root.add(n)}this.root.add(t({arc:Math.PI*2,r0:[.14,.11],r1:[.36,.32],length:1.2,ragged:.4,sway:.3,cols:13,rows:6},1.6,0,5212816,1,1)),this.root.add(t({arc:Math.PI*2,r0:[.16,.13],r1:[.5,.42],length:1.45,ragged:.45,sway:.4,cols:18,rows:7},1.62,0,w7,.95,2)),this.root.add(t({arc:5.2,r0:[.12,.1],r1:[.4,.3],length:.5,ragged:.16,sway:.08,cols:14,rows:4,fold:1.5},1.68,0,w7,1,3)),this.root.add(t({arc:3.9,r0:[.1,.12],r1:[.235,.22],length:.52,ragged:.06,sway:.02,cols:12,rows:4,fold:.8},1.98,.02,8829370,1.1,4)),[1,-1].forEach((e,r)=>{let a=new vo,o=n(i[r],.35);a.add(o,t({arc:5.6,r0:[.05,.05],r1:[.14,.13],length:.55,ragged:.24,sway:.08,cols:9,rows:3,fold:1.4},0,0,w7,1,3)),a.position.set(e*-.24,1.5,.05),this.arms.push(a),this.root.add(a)}),this.spheres.push({center:this.head,radius:.25,zone:`head`},{center:this.chest,radius:.45,zone:`body`}),this.deathTime=1}get solid(){return this.alive&&this.seen>.45}enter(e){this.cycle=0,this.t=0,this.seen=0,this.lunging=-1,this.attacks=e.rng()<s5.eager.ghost,this.relocate(e),e.sound(`ghost`,this.root.position)}relocate(e){this.root.position.copy(this.spot(e,y(e.rng,8,19),b(e.rng)*y(e.rng,.5,6),y(e.rng,.3,1.4))),this.from.copy(this.root.position)}think(e,t){let n=t.speed;this.t+=e,this.face(t.hunter,e);let r=this.root.position;if(this.lunging>=0){if(this.lunging+=e*1.8,r.lerpVectors(this.from,this.atMark(t,.9,0,.2),this.lunging**2),this.lunging>=1){let e=t.strike(this);if(t.burst(`smoke`,this.chest,10),e===`hit`){this.retire();return}this.lunging=-1,this.t=2.4,this.attacks=this.tries>0,this.cycle=this.attacks?0:2}}else if(this.windup>=0)this.seen=1,r.lerp(this.before(t,6.5,this.lane,.4),1-Math.exp(-e*6)),this.windup>=1&&(this.windup=-1,this.attacks=!1,this.lunging=0,this.launch(t),this.from.copy(r),t.sound(`lunge`,r));else if(r.x+=Math.sin(this.age*1.7)*e*.7*n,r.y=Math.max(.2,r.y+Math.sin(this.age*2.6)*e*.5),this.t<b7)this.seen=this.t/b7;else if(this.t<2.4)this.seen=1,this.attacks&&this.cycle>=1&&t.mayAttack()&&this.threaten(t);else if(this.t<2.85)this.seen=1-(this.t-b7-x7)/S7;else if(this.seen=0,this.t>2.85+C7/n){if(this.t=0,++this.cycle>=3){this.retire();return}this.relocate(t)}this.look(this.seen);let i=this.windup>=0||this.lunging>=0?1.9:.9+Math.sin(this.age*2)*.25;this.arms.forEach((t,n)=>{t.rotation.x=V.damp(t.rotation.x,-i,7,e),t.rotation.z=(n?1:-1)*.25})}provoke(e){return this.windup>=0||this.lunging>=0||this.tries<=0||this.t<b7||this.t>2.4?!1:(this.threaten(e),!0)}threaten(e){this.windup=0,this.lane=y(e.rng,.2,3.6),e.sound(`ghost`,this.root.position)}look(e){let t=.9+.1*Math.sin(r6.value*31);for(let{m:n,full:r}of this.mats)n.opacity=Math.min(1,e*.78*r)*t,n.visible=e>.02}flinch(e,t,n){t&&(this.attacks=!1,this.t=2.4),n.burst(`smoke`,this.chest,5)}fall(e){e.burst(`smoke`,this.chest,16),e.sound(`ghost`,this.root.position)}die(e){this.look(1),this.root.position.y+=e*1.4,this.root.rotation.y+=e*5}placeSpheres(){let e=this.root.position;this.head.set(e.x,e.y+1.76,e.z),this.chest.set(e.x,e.y+1.15,e.z)}};function t9(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=i.height=e,n(i.getContext(`2d`),p(t));let a=new bf(i);return a.wrapS=a.wrapT=Ce,a.colorSpace=br,r&&(a.magFilter=P),a.anisotropy=4,a}var n9=()=>t9(64,2,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.4,`rgba(255,255,255,.45)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)},!1),r9=.155,i9=.0145,a9=34,o9=3.4,s9=6,c9=class{root=new vo;smoke=new vo;ember;tip=new _o;at=new U;constructor(e){let t=(e,t,n)=>new ep(t,t,e,16).rotateX(Math.PI/2).translate(0,0,n),n=t5(t(.016,i9*1.08,r9),4198408,e,[0xff5a14,3]);this.ember=n.material,this.tip.position.z=.165,this.root.add(t5(t(r9,i9,r9/2),9065008,e,[9062946,.25]),t5(t(.016,i9*1.12,.045),0xb08a3a,e),n,this.tip);let r=n9();for(let e=0;e<a9;e++)this.smoke.add(new xl(new sl({map:r,color:0xa79a94,transparent:!0,depthWrite:!1})))}set visible(e){this.root.visible=this.smoke.visible=e}update(e){let t=r6.value,n=Math.max(0,Math.sin(t%s9/s9*Math.PI*2))**3;this.ember.emissiveIntensity=2.2+n*4+Math.sin(t*9)*.25,this.tip.getWorldPosition(this.at),this.smoke.children.forEach((n,r)=>{let i=(t/o9+r/a9)%1,a=i*o9,o=i*.07;n.position.copy(this.at).addScaledVector(e,a*i),n.position.x+=Math.sin(a*2.1+r*.9)*o,n.position.y+=a*.17,n.position.z+=Math.cos(a*1.7+r*1.3)*o,this.smoke.worldToLocal(n.position),n.scale.setScalar(.035+i*.16),n.material.opacity=.3*Math.min(1,i*8)*(1-i)**1.5})}},l9=new U(0,1,0),{damp:u9,lerp:d9,clamp:f9,smoothstep:p9}=V,m9=.62,h9=.78,g9=.787,_9=.43;function v9(e){let t=f9((e-.5)/3,0,1),n=d9(.62,.4,t);return{duty:n,period:Math.min(d9(1.1,.58,t),m9/(Math.max(e,.1)*n))}}var y9=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),b9=class{at=new U;yaw=0;lift=0;air=-1;landed=!1;from=new U;fromYaw=0;placed=!1;last=0;place(e,t){this.at.copy(e),this.yaw=t,this.air=-1,this.lift=0,this.placed=!0}update(e,t,n,r,i,a){this.landed=!1;let o=Math.hypot(t.x-this.at.x,t.z-this.at.z);if(!this.placed||this.air<0&&o>1.3)return this.place(t,n),!1;let{duty:s,period:c}=v9(r.length()),l=!1;if(this.air<0){let e=i===null?a&&(o>.1||Math.abs(y9(this.yaw,n))>.4):i>=s&&this.last<s;l=!e&&(a&&o>.4||o>.5),(e||l)&&(this.air=0,this.from.copy(this.at),this.fromYaw=this.yaw)}if(this.last=i??0,this.air<0)return!1;let u=i===null?.26:c*(1-s);this.air=Math.min(1,this.air+e/u);let d=r.clone().multiplyScalar((1-this.air)*u+(i===null?0:c*s*.5)),f=t.clone().add(d),p=this.air,m=p*p*(3-2*p);return this.lift=Math.sin(p*Math.PI)*f9(.035+this.from.distanceTo(f)*.1,.04,.15),this.at.lerpVectors(this.from,f,m),this.yaw=this.fromYaw+y9(this.fromYaw,n)*m,p>=1&&(this.air=-1,this.lift=0,this.landed=!0),l&&i!==null}},x9=class{root;phase=0;moving=0;height=0;landed=!1;swing=0;rock=0;lean=new U;going=!1;crouch=0;sink=0;time=0;lastVelocity=new U;push=new U;feet;constructor(e,t){this.root=t,t.updateMatrixWorld(!0),this.feet=[[`L`,1,0],[`R`,-1,.5]].map(([t,n,r])=>{let i=e[`Foot${t}`],a=e[`LowerLeg${t}`],o=new _o;return a.add(o),o.position.copy(a.worldToLocal(new U().setFromMatrixPosition(i.matrixWorld))),{bone:i,upper:e[`UpperLeg${t}`],lower:a,end:o,side:n,offset:r,foot:new b9,heel:0,stray:0,start:new U}})}update(e,t){let n=t.dodge>0?0:t.velocity.length();this.time+=e,this.moving=u9(this.moving,p9(n,.15,1.3),10,e),this.landed=!1,n>.25&&!this.going&&(this.phase=(1+v9(n).duty-.02-this.feet.reduce((e,n)=>e.foot.at.dot(t.velocity)<n.foot.at.dot(t.velocity)?e:n).offset)%1),this.going=n>.25,this.going&&(this.phase=(this.phase+e/v9(n).period)%1),this.crouch=u9(this.crouch,t.dodge>0?Math.sin(Math.min(1,t.dodge*1.25)*Math.PI)*.24:0,t.dodge>0?26:9,e);let r=Math.min(.46,Math.max(...this.feet.map(e=>e.foot.air<0?e.stray:0)));this.sink=u9(this.sink,t.dodge>0?.03:g9-Math.sqrt(h9*h9-r*r),26,e),this.swing=u9(this.swing,Math.sin(this.phase*Math.PI*2)*.1*this.moving,20,e),this.rock=u9(this.rock,Math.sin(this.phase*Math.PI*2+.4)*this.moving,20,e),this.height=-.012-this.sink-this.crouch+Math.sin(this.time*1.5)*.003,e>0&&this.push.lerp(t.velocity.clone().sub(this.lastVelocity).divideScalar(e),1-Math.exp(-e*12)),this.lastVelocity.copy(t.velocity);let i=t.dodge>0?t.dodgeWay.clone().multiplyScalar(Math.sin(t.dodge*Math.PI)*.36):t.velocity.clone().multiplyScalar(.02).addScaledVector(this.push,.009).clampLength(0,.17);this.lean.lerp(i,1-Math.exp(-e*(t.dodge>0?22:9)))}plant(e,t){let n=t.velocity.length(),r=t.velocity.clone().setY(0),i=new U(Math.sin(t.facing),0,Math.cos(t.facing)),a=new U(i.z,0,-i.x),o=1-this.moving;for(let s of this.feet){let c=this.root.position.clone().setY(.021).addScaledVector(a,s.side*d9(.12,.155,o)).addScaledVector(i,.02+s.side*.13*o),l=t.facing+s.side*d9(.08,s.side<0?.5:.1,o),u=0;if(t.dodge>0){let e=s.side*t.dodgeWay.dot(a)>=0,n=Math.sin(Math.min(1,t.dodge*(e?1.15:1))*Math.PI);c.addScaledVector(t.dodgeWay,(e?.36:-.34)*n),s.foot.place(c.lerp(this.root.position.clone().add(s.start),1-p9(t.dodge,0,.5)),l),s.foot.lift=(e?.13:.05)*n,u=e?-.2*n:.6*n}else{s.start.copy(s.foot.at).sub(this.root.position),s.foot.update(e,c,l,r,n>.25?(this.phase+s.offset)%1:null,this.feet.every(e=>e===s||e.foot.air<0))&&(this.phase=(1+v9(n).duty-s.offset)%1),s.foot.landed&&n>.5&&(this.landed=!0);let t=c.clone().sub(s.foot.at).dot(i),a=s.foot.air;u=a<0?p9(t,.12,.36)*.5:.45*(1-a)**2*p9(t,0,.3)-.3*a*p9(-t,0,.3)}s.stray=t.dodge>0?0:Math.hypot(c.x-s.foot.at.x,c.z-s.foot.at.z),s.heel=u9(s.heel,u,24,e),c.copy(s.foot.at),c.y=.021+s.foot.lift+Math.max(0,Math.sin(s.heel))*.13,this.pin(s,c,i.clone().addScaledVector(a,s.side*.25),s.foot.yaw,s.heel)}}kneel(e){let t=new U(Math.sin(e),0,Math.cos(e)),n=new U(t.z,0,-t.x);this.landed=!1;for(let r of this.feet){let i=r.side>0,a=this.root.position.clone().setY(i?.021:.15).addScaledVector(n,r.side*(i?.17:.13)).addScaledVector(t,i?.3:-.5),o=i?t.clone().addScaledVector(n,.2).setY(1):t.clone().setY(-1);this.pin(r,a,o,e+(i?.15:0),i?0:1.05)}}pin(e,t,n,r,i){yx(e.upper,e.lower,e.end,t,n);let a=e.bone.parent;e.bone.position.copy(a.worldToLocal(new U().setFromMatrixPosition(e.end.matrixWorld))),e.bone.updateMatrixWorld(!0);let o=new U(Math.cos(r),0,-Math.sin(r));_x(e.bone,new yi().setFromAxisAngle(o,i).multiply(new yi().setFromAxisAngle(l9,r)).multiply(this.root.quaternion.clone().invert()))}},S9=130,C9=5,w9=.0016,T9=.012;function E9(e,t,n,r=.1){let{smoothstep:i}=V,a=Cx({...e,bodice:void 0,vent:void 0}),o=a.attributes.position,s=o.count,c=Float32Array.from(o.array),l=e.fine??1,u=Math.round((e.cols??12)*4*l),d=Math.round((e.rows??6)*3*l),f=u+1,p=Math.ceil(d*r)*f,m=[],h=[],g=[],_=(e,t,n)=>{m.push(e,t),h.push(Math.hypot(c[e*3]-c[t*3],c[e*3+1]-c[t*3+1],c[e*3+2]-c[t*3+2])),g.push(n)};for(let e=0;e<=d;e++)for(let t=0;t<=u;t++){let n=e*f+t;t<u&&_(n,n+1,.9),e<d&&_(n,n+f,1),t<u&&e<d&&(_(n,n+f+1,.35),_(n+1,n+f,.35)),t+2<=u&&_(n,n+2,.18),e+2<=d&&_(n,n+f*2,.3)}let v=Uint32Array.from(m,e=>e*3),y=Float32Array.from(h),b=Float32Array.from(g),x=p*3;for(let t=x;t<s*3;t+=3){let n=Math.floor(t/3/f)/d,a=Math.hypot(c[t],c[t+2]),o=V.lerp(a,a+e.length*.45*n,i(n,r,.4));c[t]*=o/a,c[t+2]*=o/a,c[t+1]*=.28}let S=c.slice(),C=new Float64Array(t.length*9);t.forEach(({from:e,to:t,r0:n,r1:r},i)=>{let a=t.clone().sub(e);C.set([e.x,e.y,e.z,a.x,a.y,a.z,a.lengthSq()||1,n+T9,r+T9],i*9)});for(let e=0;e<S9;e++){let t=e<S9*.7?.9:.8;for(let e=x;e<s*3;e++){let n=(c[e]-S[e])*t;S[e]=c[e],c[e]+=n-(e%3==1?w9:0)}for(let e=0;e<C9;e++){for(let e=0;e<b.length;e++){let t=v[e*2],n=v[e*2+1],r=t<x?0:1,i=n<x?0:1;if(!(r+i))continue;let a=c[n]-c[t],o=c[n+1]-c[t+1],s=c[n+2]-c[t+2],l=Math.sqrt(a*a+o*o+s*s)||1e-6,u=(l-y[e])/l*b[e]/(r+i);c[t]+=a*u*r,c[t+1]+=o*u*r,c[t+2]+=s*u*r,c[n]-=a*u*i,c[n+1]-=o*u*i,c[n+2]-=s*u*i}for(let e=x;e<s*3;e+=3){for(let t=0;t<C.length;t+=9){let n=C[t+3],r=C[t+4],i=C[t+5],a=C[t+7],o=C[t+8],s=c[e]-C[t],l=c[e+1]-C[t+1],u=c[e+2]-C[t+2],d=Math.min(1,Math.max(0,(s*n+l*r+u*i)/C[t+6])),f=s-n*d,p=l-r*d,m=u-i*d,h=a+(o-a)*d,g=f*f+p*p+m*m;if(g>=h*h)continue;let _=Math.sqrt(g)||1e-6,v=(h-_)/_;c[e]+=f*v,c[e+1]+=p*v,c[e+2]+=m*v}c[e+1]<n+T9&&(c[e+1]=n+T9,c[e]+=(S[e]-c[e])*.15,c[e+2]+=(S[e+2]-c[e+2])*.15)}}}return o.array.set(c),a.computeVertexNormals(),{...e,form:{at:c,normal:a.attributes.normal.array,cols:u,rows:d,ground:n}}}var eS=3090726,tS=1972760,nS=1775896,rS=2364684,iS=2102286,aS=1776158,oS=1315088,sS=9277590,cS=7039592,lS=1710106,uS=new K(4865070),dS=new U(0,1,0),fS=1.84,pS=-.043,mS=new U(0,.258,pS),hS=[.166,.131],gS=.235,_S={arc:6.64,r0:hS,r1:[.37,.35],length:1.058,ragged:.014,sway:.13,cols:16,rows:9,lap:.009,hem:{arc:5.5,from:.12,to:.6},vent:{from:.36,gap:.05},bodice:{rows:24,neck:e=>.62*V.clamp((e-gS)/.25,0,1)**.75,rings:[[0,...hS,hS[1],0,2],[.09,.178,.147,.134,0,2.15],[.2,.198,.163,.142,-.001,2.35],[.31,.212,.168,.145,-.002,2.5],[.41,.214,.16,.142,-.004,2.55],[.475,.212,.142,.13,-.008,2.5],[.515,.186,.118,.112,-.012,2.3],[.54,.128,.098,.096,-.016,2.1],[.555,.092,.085,.085,-.02,2]]}},vS=.5+Math.PI/_S.arc;function yS(e,t,n){if(/Palm|MiddleHand|Fingers|Thumb/.test(t)){let r=n(`Palm${t.at(-1)}`),i=n(`Fingers${t.at(-1)}`).sub(r),a=V.clamp(e.clone().sub(r).dot(i)/i.lengthSq(),0,.9);e.lerp(r.clone().addScaledVector(i,a),.72);return}let r=/^(Upper|Lower)Arm([LR])$/.exec(t);if(r){let i=n(t),a=n(r[1]===`Upper`?`LowerArm${r[2]}`:`Palm${r[2]}`).clone().sub(i),o=V.clamp(e.clone().sub(i).dot(a)/a.lengthSq(),0,1);e.lerp(i.clone().addScaledVector(a,o),r[1]===`Upper`?.75:.55);return}if(/Torso|Shoulder/.test(t)&&e.y>1.16){let t=n(`UpperArmL`),r=V.smoothstep(e.y,1.16,1.28),i=Math.abs(e.x),a=V.smoothstep(i,.08,.15)*r;e.x=Math.sign(e.x)*(i-Math.max(0,i-.09)*.75*r),e.z+=(t.z-.02-e.z)*.6*a,e.y+=(t.y-.03-e.y)*.5*a}if(e.z<-.085&&e.y>.7&&e.y<1.15&&!/Arm|Hand|Palm|Thumb/.test(t)&&(e.z=-.085+(e.z+.085)*.25),/Torso|Abdomen|Hips|Body|UpperLeg/.test(t)){let{smoothstep:t}=V,n=1-.33*t(e.y,.8,.95)*(1-t(e.y,1.12,1.34));e.x*=n,e.z=.02+(e.z-.02)*n}if(!/Head/.test(t))return;let i=n(`Head`);e.sub(i),t7(e,[{at:[.036,.116,.1],r:[.03,.012,.04],push:[0,-.002,.008],both:!0},{at:[.058,.062,.08],r:[.022,.016,.04],push:[.005,.001,.005],both:!0},{at:[.052,.022,.08],r:[.02,.02,.04],push:[-.007,0,-.005],both:!0},{at:[0,.062,.125],r:[.012,.022,.03],push:[0,0,.007]}]),e.add(i)}var bS=class{root;guns;muzzle=new U;body;fx=a6();held=new vo;kick=0;flinch=0;jolt=0;aim=new U(0,0,1);weapon=`revolver`;legs=0;gait;dodgeWay=new U;coat;spread;overcoat;clothes;cigar;constructor(e){let t=ox(e.man,(e,t,n)=>n===`Hair`?[rS,`hair`]:n===`Eyes`?[657930,`leather`]:/Palm|Hand|Finger|Thumb/.test(e)?[lS,`leather`]:/Arm|Shoulder/.test(e)?[eS,`leather`]:/Foot/.test(e)?[789518,`leather`]:/Leg|Hips/.test(e)?[1315349,`leather`]:n===`Shirt`?[eS,`leather`]:n===`Skin`&&/Head|Neck/.test(e)?[t.clone().multiplyScalar(.85),`skin`]:[eS,`leather`],{levels:2,tall:fS,sculpt:yS});this.body=new nx(e.man,t,this.fx,fS),this.root=this.body.root,this.body.play(`Idle`),this.body.update(0),this.dress(),this.gait=new x9(this.body.bones,this.root),this.guns=function(e){let t=(t,n,r,i,a,o)=>{let s=b8(y8(e[t],{length:n,vary:.12,wear:.16,kind:(e,n)=>e===`Wood`||t!==`revolver`&&n.r>n.b*1.35?`wood`:`metal`,tint:(e,n)=>{t!==`revolver`&&n.set(8215624)}}));return s.rotation.copy(r),s.position.set(...i),{root:new vo().add(s),muzzle:new U(...a),foreGrip:new U(...o)}},n=new wa(0,Math.PI,-Math.PI/2,`YXZ`);return{revolver:t(`revolver`,.36,new wa(0,-Math.PI/2,0),[0,.03,.125],[0,.075,.31],[-.02,-.02,.01]),shotgun:t(`shotgun`,1.08,n,[0,-.01,.225],[0,.07,.765],[0,0,.42]),sniper:t(`sniper`,1.2,n,[0,-.01,.2],[0,.06,.8],[0,0,.36])}}(e);for(let e of Object.values(this.guns))this.held.add(e.root);this.hold(`revolver`)}get gun(){return this.held}dress(){let{body:e,fx:t}=this,n=(e,t,n)=>new U(e,t,n),r=new T5(e,t,1,mS.y),i=new _5(e,/Torso|Abdomen|Hips|Body|Neck|Shoulder/),a=(e,t)=>{e.y+=(Math.abs(e.x)/.3)**2*.055-(Math.abs(e.z)/.3)**2*.035+(Math.hypot(e.x,e.z)/.3)**3*(.006*Math.sin(t*3+1)+.004*Math.sin(t*7))},o=e=>{let t=V.smoothstep(e.y,.05,.16),n=V.smoothstep(e.z,-.02,.1);e.x*=1-.3*t*n,e.y-=.036*Math.exp(-((e.x/.032)**2))*V.smoothstep(e.y,.12,.155),e.y+=.008*n*t},s=new yi().setFromAxisAngle(n(1,0,0),.1),c=[0,.225,.015],l=(e,t,n,i)=>r.add(`Head`,e.applyQuaternion(s),t,n,c,i);l(E5([[.128,.004],[.17,.007],[.22,.008],[.27,.008],[.295,.006],[.3,0],[.295,-.005],[.27,-.005],[.2,-.004],[.128,-.004]],72,0,Math.PI*2,a),`felt`,nS,(e,t)=>t.lerp(new K(4932668),V.smoothstep(Math.hypot(e.x,e.z),.25,.302)*.55));for(let e of[.301,.284])l(E5([[e-.003,.004],[e,.0095],[e+.0025,.002],[e,-.0075]],72,0,Math.PI*2,a),`leather`,e>.3?2827037:1052432);l(E5([[.143,0],[.141,.035],[.134,.08],[.122,.125],[.104,.15],[.07,.163],[.03,.164],[5e-4,.163]],56,0,Math.PI*2,o),`felt`,nS,(e,t)=>t.lerp(new K(4472375),V.smoothstep(e.y,.11,.17)*.5)),l(E5([[.145,.003],[.1485,.01],[.1475,.036],[.143,.043]],48),`leather`,4276287),l(x5(.034,.036,.003).rotateY(Math.PI/2).translate(.149,.023,0),`metal`,sS),e.attach(`Head`,e5([Z(Cx({arc:3.5,r0:[.1,.118],r1:[.15,.158],length:.27,ragged:.08,sway:.03,cols:14,rows:4}),`hair`,1510664),Z(e7({count:42,arc:4.1,r0:[.108,.124],r1:[.166,.178],length:[.25,.37],width:.018,sway:.03,wave:.085}),`hair`,rS),Z(e7({count:19,arc:3.8,r0:[.118,.134],r1:[.178,.192],length:[.19,.33],width:.013,sway:.035,seed:5,wave:.1}),`hair`,3350548)],t),n(0,.2,.015));let u=[0,.092,.133];for(let i of[-1,1]){let a=(e,t,n)=>r.add(`Head`,e.translate(i*.039,0,0),t,n,u);a(new sh(.034,20,8,0,Math.PI*2,0,Math.PI/2).scale(1,.18,1).rotateX(Math.PI/2),`metal`,328967),a(new ch(.034,.0032,8,32).translate(0,0,.002),`metal`,0x9a9da6),r.add(`Head`,y5([[i*.073,.004,0],[i*.084,.008,-.02],[i*.09,.008,-.09],[i*.088,-.006,-.125]],.0028),`metal`,8224904,u);let o=t5(new Tf(.0022,.014,2,6).rotateZ(.6),0x9fb0c8,t,[0x9fb0c8,.6],`metal`);e.attach(`Head`,o,n(i*.039-.01,.105,.1395))}r.add(`Head`,y5([[-.008,.004,.002],[0,.011,.006],[.008,.004,.002]],.0026),`metal`,0x9a9da6,u),this.beard(r);let d=e=>1.27+.16*Math.cos(V.degToRad(e))**2,f=e.place(`Hips`).y+mS.y,p=e.place(`Hips`).z+pS,m=e=>{let t=V.degToRad(e),n=Math.sin(t)/hS[0],r=Math.cos(t)/hS[1],i=p/hS[1],a=n*n+r*r;return(r*i+Math.sqrt(r*r*i*i-a*(i*i-1)))/a},h=(e,t)=>{let n=Math.max(.01,d(e)-f);return Math.max(i.radius(e,t),V.lerp(i.radius(e,d(e)),m(e),V.clamp((d(e)-t)/n,0,1)))},g=(e,t,n)=>{let r=V.degToRad(e),i=h((e+360)%360,t)+n;return[Math.sin(r)*i,t,Math.cos(r)*i]};r.bend(v5(i,{from:-44,to:44,top:()=>1.47,bottom:()=>1.16,on:(e,t)=>h((e+360)%360,t),out:.004,cols:24,rows:12,loose:!0}),`cloth`,aS),r.add(`Neck`,E5([[.1,-.075],[.087,-.045],[.08,-.01],[.079,.03],[.083,.045],[.091,.04],[.093,.02],[.092,-.012],[.086,-.022]],136,0,Math.PI*2,(e,t)=>{let n=1+.016*Math.cos(t*34);e.x*=n,e.z*=n}),`cloth`,aS,[0,0,.004]);for(let e of[-1,1])r.bend(y5([g(e*34,1.45,.012),g(e*22,1.39,.011),g(e*9,1.335,.011),g(0,1.312,.012)],.0022,.0022,5,18),`metal`,sS);let[,_,v]=g(0,1.285,.014),y=(e,t,n)=>r.bend(new wf(e,t,.005).translate(0,_+n,v),`metal`,0xa9a294);y(.0085,.056,0),y(.034,.0085,.011),r.add(`Torso`,E5([[.155,-.1],[.136,-.06],[.124,-.015],[.126,.03],[.142,.07],[.163,.092],[.169,.088],[.162,.06],[.146,.02],[.14,-.02]],52,Math.PI*.24,Math.PI*1.52,(e,t)=>{let n=V.smoothstep(Math.cos(t),.1,.75),r=V.smoothstep(e.y,-.02,.09),i=1+.1*n*r;e.x*=i,e.z*=.86*i,e.y-=r*(.05*n+.008)}),`leather`,tS,[0,.335,.02]);let b=e.place(`Hips`).add(mS),{smoothstep:x,degToRad:S}=V;this.overcoat=e=>{let t=(t,n)=>((e,t,n)=>t.lerp(uS,x(n+.06*Math.sin(e.x*31)+.04*Math.sin(e.z*47),.66,1.05)*.6))(t,n,e.form&&t.y<0?Math.hypot(t.x,t.z)*.95:-t.y/e.length),n=(n,r,i,a=.004,o=30)=>Z(Ex(e,n,r,a,e.form?o*2:o),`leather`,i,t),i=e.form?void 0:e.vent,a=[Z(Cx(e),`leather`,eS,t),...(i?[[.004,.4995],[.5005,.996]]:[[.004,.996]]).map(([e,t])=>n([[e,.965],[t,.965]],.034,2564640,.005,i?60:110)),...[.011,.989].map(e=>n([[e,-.5],[e,0],[e,.97]],.03,2564640)),n([[.5,-.95],[.5,0],[.5,e.vent.from]],.009,1052173,.003),...[.385,.615].map(e=>n([[e,-.9],[.5+(e-.5)*.72,0],[e,.35],[e,.94]],.008,1183759,.003)),...i?[.489,.511].map(e=>n([[e,i.from],[e,.985]],.03,tS,.005)):[n([[.494,e.vent.from],[.494,.99]],.05,tS,.011),n([[.507,e.vent.from],[.507,.99]],.007,526086,.013)],...[[.17,.27],[.73,.83]].map(([e,t])=>n([[e,.21],[t,.225]],.07,tS,.011,16)),...[1,-1].map(t=>Z(wx(e,(e=>(t,n)=>{let r=-.97+n*.53,i=.105*x(1-n,0,.62)*(1-.25*x(1-n,.72,1));return[e>0?1-(1-t)*i+.003:t*i-.003,r]})(t),(e=>t=>.005+.009*Math.sin(Math.PI*(.12+.8*(e>0?1-t:t))))(t),10,20),`leather`,tS))];for(let e of a)e.translate(b.x,b.y,b.z);return r.coat(a,1512474,!e.form)},this.coat=this.overcoat(_S),e.root.add(this.coat);for(let e of[-.34,-.25,-.16,.085]){let t=Tx(_S,vS,e,.003).add(b),n=Tx(_S,vS,e,.02).add(b).sub(t);r.bend(b5(.0115,t,n),`metal`,4868686),r.bend(b5(.005,t.addScaledVector(n.normalize(),.0045),n),`metal`,1908e3)}this.cigar=new c9(t),this.cigar.root.rotation.set(-.12,.5,0,`YXZ`),e.attach(`Head`,this.cigar.root,n(.026,.012,.118)),this.root.add(this.cigar.smoke),this.kneeling=!1;let[C,w]=[hS[0]+.0125,hS[1]+.0115],T=w/C,E=[0,mS.y,pS],D=(e,t,n,r=0,i=Math.PI*2)=>E5([[C+e,-t/2],[C+e+n,-t/2+.003],[C+e+n,t/2-.003],[C+e,t/2]],Math.ceil(i*11),r,i).scale(1,1,T),O=(e,t,n,r)=>{let i=S(t);return e.rotateY(Math.atan2(Math.sin(i)*T,Math.cos(i))).translate(Math.sin(i)*(C+r),n,Math.cos(i)*(C+r)*T)};r.add(`Hips`,D(0,.05,.005),`leather`,oS,E);for(let e=0;e<360;e+=4)for(let t of[-.0185,.0185])r.add(`Hips`,O(new wf(.0075,.0014,.0012),e,t,.0052),`cloth`,4866104,E);for(let e of[62,118,180,-118,-62])r.add(`Hips`,O(new wf(.017,.068,.005),e,0,.0075),`leather`,eS,E);r.add(`Hips`,D(.0052,.044,.004,.06,.72),`leather`,oS,E),r.add(`Hips`,O(new wf(.013,.057,.005),27,0,.0115),`leather`,tS,E);for(let e of[13,19,33])r.add(`Hips`,O(new ep(.0028,.0028,.001,8).rotateX(Math.PI/2),e,0,.0096),`leather`,262915,E);r.add(`Hips`,O(x5(.058,.06,.0046),0,0,.011),`metal`,cS,E);for(let t of[1,-1]){let i=t>0?`L`:`R`,a=e.place(`Palm${i}`).sub(e.place(`LowerArm${i}`)),o=e=>[a.x*e,a.y*e,a.z*e];r.add(`LowerArm${i}`,E5([[.041,-.05],[.049,-.056],[.057,-.045],[.06,.03],[.055,.04],[.044,.036]],24),`leather`,tS,o(.84)),r.add(`LowerArm${i}`,E5([[.0585,-.012],[.063,-.009],[.063,.009],[.0585,.012]],24),`leather`,oS,o(.84)),r.add(`LowerArm${i}`,x5(.022,.026,.0026).rotateY(t*Math.PI/2).translate(t*.063,0,0),`metal`,sS,o(.84));let s=e.place(`LowerArm${i}`).sub(e.place(`UpperArm${i}`)),c=(e,t,n,i,a,o)=>r.add(e,y5([n,(n+i)/2,i].map(e=>[t.x*e,t.y*e,t.z*e]),a,o,16,10),`leather`,eS);c(`UpperArm${i}`,s,0,1,.071,.049),r.add(`UpperArm${i}`,new sh(.071,24,18),`leather`,eS),c(`LowerArm${i}`,a,0,.75,.049,.047),r.add(`LowerArm${i}`,new sh(.049,18,14),`leather`,eS);let l=e.place(`UpperArm${i}`).sub(e.place(`Torso`)),u=new yi().setFromUnitVectors(n(0,0,1),n(t,.12,.1).normalize());r.add(`Torso`,new ch(.0715,.0075,8,40).applyQuaternion(u),`leather`,tS,[l.x+t*.012,l.y,l.z]);let d=e.place(`Fingers${i}`).sub(e.place(`Palm${i}`)),f=d.length()/2,p=e=>r.add(`Palm${i}`,e.applyQuaternion(new yi().setFromUnitVectors(n(0,-1,0),d.clone().normalize())),`leather`,lS);p(E5([[5e-4,-f*2-.016],[.034,-f*2-.012],[.044,-f*2+.012],[.043,-f*1.2],[.034,-f*.5],[.032,.02]],24).scale(.5,1,1)),p(y5([[0,-f*.5,.018],[-t*.008,-f*1.05,.045],[-t*.022,-f*1.6,.055],[-t*.034,-f*2.05,.05]],.0165,.0105,9,12)),p(new sh(.0105,9,7).translate(-t*.034,-f*2.05,.05)),r.add(`Fingers${i}`,S5({side:t,curl:1.15,length:.088,thick:.0125,spread:.02}).flesh,`leather`,lS,[0,.012,0]);let m=e.place(`LowerLeg${i}`),h=new _5(e,RegExp(`LowerLeg${i}|Foot${i}`)),g=m.x+t*.012;r.fit(`LowerLeg${i}`,v5(h,{from:-180,to:180,top:()=>.435,bottom:()=>.34,out:(e,t)=>.011+.009*t,cols:28,rows:4,axis:.05,axisX:g,loose:!0}),`leather`,2300436);for(let e of[.33,.17])r.fit(`LowerLeg${i}`,v5(h,{from:-180,to:180,top:()=>e+.014,bottom:()=>e-.014,out:.009,cols:28,rows:2,axis:e>.2?.03:0,axisX:g+t*.01,loose:!0}),`leather`,1183502)}r.sew(),this.clothes=r}kneelingCoat(){let{body:e,root:t}=this,n=(e,t,n)=>new U(e,t,n);t.updateMatrixWorld(!0);let r=e.place(`Hips`).add(mS),i=t=>e.place(t).sub(r),a=[{from:n(-.05,-.2,0),to:n(.05,-.2,0),r0:.12,r1:.12},{from:n(0,-.2,0),to:n(0,-.08,0),r0:.12,r1:.11}];for(let e of[`L`,`R`]){let t=i(`UpperLeg${e}`),r=i(`LowerLeg${e}`),o=i(`Foot${e}`),s=o.clone().add(e===`R`?n(0,-.1,.05):n(0,-.03,.14)),c=o.clone().add(e===`R`?n(0,.01,-.06):n(0,-.03,-.04));a.push({from:t,to:r,r0:.1,r1:.085},{from:r,to:o,r0:.1,r1:.072},{from:c,to:s,r0:.05,r1:.05})}return this.overcoat(E9({..._S,hem:{arc:4.5,offset:-.5,from:.1,to:.4},r1:[.5,.58],length:.93,fine:1.25},a,.004-r.y-t.position.y))}beard(e){let{lerp:t,smoothstep:n}=V,r=new _5(this.body,/Head/),i=this.body.place(`Head`),a=i.z+.02,o=(t,n,o,s,c,l,u,d=!1)=>e.fit(`Head`,v5(r,{from:t,to:n,cols:o,rows:s,axis:a,hold:.2,loose:d,top:e=>i.y+c(Math.abs(e)),bottom:e=>i.y+l(Math.abs(e))+(d?0:.0015*Math.sin(e*1.3)),out:(e,t)=>d?.002+u*Math.sin(t*Math.PI)**.6*Math.sin(e*Math.PI)**.5:u*(.8+.2*Math.sin(e*61+t*9))}),`hair`,iS);o(-94,94,60,9,e=>e<13?.004:t(.03,.075,n(e,34,90)),e=>t(-.054,.002,n(e,14,94)),.012),o(-26,26,40,8,e=>.04-e*3e-4,e=>.019-e*7e-4,.011,!0)}hold(e){this.weapon=e;for(let[t,n]of Object.entries(this.guns))n.root.visible=t===e}recoil(e){this.kick=Math.min(1.6,this.kick+e)}hurt(){this.flinch=1}dodge(e){this.dodgeWay.copy(e)}get stepped(){return this.gait.landed}get bob(){return this.gait.height}set kneeling(e){this.coat.visible=!e,this.cigar.visible=e,this.spread&&(this.spread.visible=e)}get eyepiece(){return this.held.localToWorld(new U(0,.1,.02))}set visible(e){this.root.visible=e,this.held.visible=e}rest(e,t){let{bones:n}=this.body,r=r6.value,i=(e,t)=>new yi().setFromAxisAngle(e,t);this.kick=this.flinch=this.jolt=0,this.kneeling=!0,this.fx.flash.value=0,this.fx.sway.value=.55,this.fx.drag.value.set(0,0,0),this.body.play(`Idle`,{fade:0,speed:0});let a=t.clone().sub(this.root.position),o=Math.atan2(a.x,a.z)+.45;this.root.rotation.set(0,o,0),this.root.position.y=-_9,this.body.update(e),this.root.updateMatrixWorld(!0);let s=new U(Math.sin(o),0,Math.cos(o)),c=new U().crossVectors(s,dS),l=Math.sin(r*1.5)*.012;_x(n.Torso,i(c,-.14+l)),_x(n.Head,i(dS,.3).multiply(i(c,.22-l))),this.gait.kneel(o),this.spread||(this.spread=this.kneelingCoat(),this.root.add(this.spread));let u=this.root.position.clone().setY(0),d=dS.clone().addScaledVector(s,-.2).addScaledVector(c,.05).normalize(),f=new U().crossVectors(s,d).normalize(),p=new U().crossVectors(d,f);this.held.position.copy(u).addScaledVector(s,.62).addScaledVector(c,.02).addScaledVector(d,.39),this.held.quaternion.setFromRotationMatrix(new G().makeBasis(f,p,d)),this.held.updateMatrixWorld(!0),yx(n.UpperArmR,n.LowerArmR,n.PalmR,this.held.localToWorld(new U(0,0,.3)).addScaledVector(c,.05).addScaledVector(s,-.03),new U(0,-1,0).addScaledVector(c,.8));let m=new U().setFromMatrixPosition(n.LowerLegL.matrixWorld);yx(n.UpperArmL,n.LowerArmL,n.PalmL,m.addScaledVector(dS,.06).addScaledVector(s,-.04),new U(0,-1,0).addScaledVector(c,-.7)),this.root.updateMatrixWorld(!0),this.cigar.update(c.multiplyScalar(-.05))}update(e,t){this.kneeling=!1,this.kick*=Math.exp(-e*11),this.flinch=Math.max(0,this.flinch-e*2.6),this.jolt=V.damp(this.jolt,this.flinch,16,e),this.fx.flash.value=this.flinch>.8?.6:0;let n=t.velocity.length();this.fx.sway.value=.4+Math.min(.8,n*.22);let{bones:r}=this.body,i=this.root.position.clone().setY(1.42),a=t.target.clone().sub(i).normalize();this.aim.lerp(a,1-Math.exp(-e*24)).normalize();let o=Math.atan2(this.aim.x,this.aim.z),s=Math.atan2(Math.sin(o-t.heading),Math.cos(o-t.heading)),c=s*.8;if(n>.3&&t.dodge<=0){let e=Math.atan2(t.velocity.x,t.velocity.z)-o,r=Math.atan2(Math.sin(e),Math.cos(e)),i=Math.abs(r)>1.75?r-Math.sign(r)*Math.PI:r;c=s+V.clamp(i,-1.2,1.2)*.38*Math.min(1,n/2)}this.legs=V.damp(this.legs,c,8,e);let l={velocity:t.velocity,facing:t.heading+this.legs,dodge:t.dodge,dodgeWay:this.dodgeWay};this.gait.update(e,l),this.body.play(`Idle`,{fade:.2,speed:.6}),this.body.update(e);let u=l.facing+this.gait.swing,{lean:d}=this.gait,f=new yi;d.lengthSq()>1e-8&&f.setFromAxisAngle(new U().crossVectors(dS,d).normalize(),d.length()),this.root.quaternion.setFromAxisAngle(dS,u).premultiply(f),this.root.position.y=this.gait.height;let p=t.velocity.clone().clampLength(0,5).multiplyScalar(.6).applyQuaternion(this.root.quaternion.clone().invert());this.fx.drag.value.lerp(p,1-Math.exp(-e*7)),this.root.updateMatrixWorld(!0);let m=this.weapon!==`revolver`,h=Math.atan2(Math.sin(o-u),Math.cos(o-u))-(m?.5:.12),g=Math.asin(V.clamp(this.aim.y,-.9,.9)),_=new U().crossVectors(this.aim,dS).normalize(),v=Math.sin(r6.value*1.6)*.01;_x(r.Abdomen,new yi().setFromAxisAngle(dS,h*.4)),_x(r.Torso,new yi().setFromAxisAngle(dS,h*.6).multiply(new yi().setFromAxisAngle(_,g*.45-this.jolt*.45-.06+v)).multiply(new yi().setFromAxisAngle(this.aim,this.gait.rock*.035))),_x(r.Head,f.clone().invert().slerp(new yi,.25)),_x(r.Head,new yi().setFromAxisAngle(_,g*.35-(m?.1:.03)).multiply(new yi().setFromAxisAngle(dS,m?.42:.1)));let y=new U().setFromMatrixPosition(r.UpperArmR.matrixWorld),b=new U().crossVectors(_,this.aim),x=Math.sin(Math.min(1,t.reload*1.02)*Math.PI)*.9+t.swap,S=y.clone().addScaledVector(this.aim,(m?.27:.45)-this.kick*.07).addScaledVector(_,m?0:-.03).addScaledVector(b,(m?-.03:.02)+t.focus*.035+t.scope*.07-x*.13+v*.5).addScaledVector(_,this.gait.rock*.014*(1-t.focus*.8)).addScaledVector(b,Math.cos(this.gait.phase*Math.PI*4-.5)*.008*this.gait.moving*(1-t.focus*.8));this.held.position.copy(S),this.held.quaternion.setFromRotationMatrix(new G().makeBasis(_.clone().negate(),b,this.aim)),this.held.rotateX(-this.kick*.2+x*.55),this.held.updateMatrixWorld(!0);let C=this.guns[this.weapon],w=new U(0,-1,0);yx(r.UpperArmR,r.LowerArmR,r.PalmR,S.clone().addScaledVector(this.aim,-.05),w.clone().addScaledVector(_,.7));let T=C.foreGrip.clone(),E=this.held.localToWorld(T);if(t.reload>0){let e=this.held.localToWorld(new U(-.05,-.03,C.foreGrip.z*.25)),n=new U().setFromMatrixPosition(r.Hips.matrixWorld).addScaledVector(_,-.24).addScaledVector(this.aim,.12).add(new U(0,.08,0)),i=[E.clone(),e,n,e,n,e,E.clone()],a=Math.min(.9999,t.reload)*(i.length-1),o=Math.floor(a);E.lerpVectors(i[o],i[o+1],V.smootherstep(a-o,0,1))}yx(r.UpperArmL,r.LowerArmL,r.PalmL,E,w.clone().addScaledVector(_,-.6)),this.gait.plant(e,l),this.clothes.update(),this.muzzle.copy(C.muzzle).applyMatrix4(this.held.matrixWorld)}},xS=[{vest:5902100,coat:1381146,cape:1052180,lining:8130324,hair:854540},{vest:2766160,coat:1776162,cape:1447455,lining:4399210,hair:9274744}],SS={vest:9179158,coat:789005,cape:657418,lining:0xb01016,hair:526090};function CS(e,t){return ox(e.man,(e,n,r)=>r===`Hair`?[t.hair,`hair`]:r===`Eyes`&&/Head/.test(e)?[1313291,`skin`]:/Head|Neck/.test(e)||/Palm|Hand|Finger|Thumb/.test(e)?[0xa3aba3,`skin`]:/Arm|Shoulder/.test(e)?[t.coat,`cloth`]:/Foot/.test(e)?[723468,`leather`]:/Leg|Hips/.test(e)?[1315351,`cloth`]:r===`Shirt`?[t.coat,`cloth`]:r===`Pants`?[1315351,`cloth`]:[0xa3aba3,`skin`],{levels:2,tall:1.86,sculpt:wS})}function wS(e,t,n){if(function(e,t,n){let r=t.at(-1);if(/Fingers/.test(t)){let r=n(t);return e.set(m5(r.x,e.x,.5),m5(r.y+.012,e.y,.12),m5(r.z,e.z,.72)),!0}return/MiddleHand/.test(t)?(e.z=m5(n(`Fingers${r}`).z,e.z,.82),!0):!1}(e,t,n)||!/Head|Neck/.test(t))return;let r=n(`Head`);e.sub(r),t7(e,[{at:[.03,.113,.105],r:[.03,.011,.035],push:[0,-.005,.014],both:!0},{at:[.038,.09,.105],r:[.02,.012,.03],push:[0,0,-.011],both:!0},{at:[.06,.064,.08],r:[.02,.014,.035],push:[.01,.003,.01],both:!0},{at:[.052,.02,.08],r:[.022,.024,.045],push:[-.014,0,-.01],both:!0},{at:[0,.072,.125],r:[.01,.024,.03],push:[0,0,.011]},{at:[0,.046,.13],r:[.012,.01,.03],push:[0,-.005,.008]},{at:[.013,.03,.12],r:[.01,.012,.03],push:[.002,.002,-.004],both:!0},{at:[0,-.022,.105],r:[.022,.016,.04],push:[0,-.007,.01]},{at:[.05,-.012,.06],r:[.026,.022,.05],push:[-.01,0,0],both:!0}]),e.add(r)}function TS(e,t,n,r=1){let i=(e,t,n)=>new U(e*r,t*r,n*r),a=e=>(e.scale.multiplyScalar(r),e),o=new T5(e,n,r),s=new _5(e,/Torso|Abdomen|Hips|Neck|Shoulder/,r),{smoothstep:c,lerp:l}=V,u=(e,t)=>new U(0,e,s.radius(0,e)+t),d=new K(t.lining).multiplyScalar(.3),f=t===SS,p=9405554,m=0xa87f35,h=new K(4850952),g={arc:3.1,r0:[.2,.13],r1:[.52,.4],length:1.25,ragged:.16,sway:.42,cols:12,rows:9},_=(e,t)=>t.lerp(new K(3813931),c(-e.y+.05*Math.sin(e.x*29),.85,1.25)*.6);e.attach(`Torso`,a(e5([Z(Cx(g),`cloth`,t.cape,_),...[.012,.988].map(e=>Z(Ex(g,[[e,0],[e,.93]],.03,.004,40),`cloth`,t.lining)),Z(Ex(g,[[.005,.8],[.995,.8]],f?.03:.016,.004,90),f?`metal`:`cloth`,f?m:t.lining,_),Z(Ex(g,[[.005,.825],[.995,.825]],.006,.004,90),`cloth`,t.lining,_)],n,d)),i(0,.35,0));let v=(e,t)=>{let n=Math.abs(Math.PI-Math.abs(t))/(Math.PI*.58);e.y*=.86+.34*n**2.5},y=[[.118,0],[.128,.05],[.158,.12],[.205,.195],[.236,.25]],b=y.map(([e,t])=>[e+.005,t]),x=[0,-.055,-.02];o.add(`Neck`,E5(y,44,Math.PI*.42,Math.PI*1.16,v),`cloth`,t.lining,x),o.add(`Neck`,E5(b,44,Math.PI*.42,Math.PI*1.16,v),`cloth`,t.cape,x);let S=Array.from({length:25},(e,t)=>{let n=Math.PI*(.42+1.16*t/24),r=new U(Math.sin(n)*.2385,.25,Math.cos(n)*.2385);return v(r,Math.atan2(r.x,r.z)),[r.x,r.y,r.z]});o.add(`Neck`,y5(S,.004,.004,6,60),`metal`,m,x);let C=new _5(e,/Neck|Torso|Shoulder|Head/,r),w=e.place(`Neck`).z/r+.012,[T,E,D]=[0,90,180].map(e=>C.radius(e,1.56,w)),O=(T+D)/2;o.fit(`Neck`,E5([[1.02,1.49],[1.24,1.505],[1.27,1.519],[1.16,1.529],[1.25,1.541],[1.23,1.556],[1.13,1.565],[1.18,1.576],[1.05,1.586]],36).scale(E,1,O).translate(0,0,w+T-O),`cloth`,p),o.fit(`Torso`,v5(s,{from:-26,to:26,top:()=>1.5,bottom:()=>1.22,out:.005,cols:16,rows:10}),`cloth`,p);for(let e=0;e<3;e++){let t=u(1.475-e*.055,.004),n=Cx({arc:2.5,r0:[.016,.01],r1:[.052-e*.006,.026],length:.085,ragged:.012,cols:7,rows:2,fold:2.2,offset:Math.PI});n.deleteAttribute(`aSway`),o.fit(`Torso`,n.translate(0,t.y,t.z),`cloth`,p)}o.fit(`Torso`,v5(s,{from:-66,to:66,top:e=>l(1.28,1.46,Math.min(1,Math.abs(e)/24)),bottom:e=>.9-.05*Math.exp(-(((Math.abs(e)-11)/8)**2)),out:.013,cols:40,rows:18}),`cloth`,t.vest);for(let e=0;e<6;e++)o.fit(`Torso`,b5(.0085,u(1.25-e*.06,.013),new U(0,0,1)),`metal`,m);o.fit(`Torso`,y5([[-.005,1.04,s.radius(0,1.04)+.016],[.045,1.005,s.radius(18,1)+.012],[.09,1.03,s.radius(38,1.03)*.82+.014]],.0026),`metal`,m);for(let e of[-1,1]){o.fit(`Torso`,v5(s,{from:e*34,to:e*98,top:()=>1.49,bottom:(e,t)=>l(.97,.88,t),out:.021,cols:20,rows:16}),`cloth`,t.coat),o.fit(`Torso`,v5(s,{top:()=>1.49,bottom:()=>1.03,cols:10,rows:14,from:e*27,to:e*60,bottom:(e,t)=>l(1.02,1.17,t),out:(e,t)=>.03+.008*Math.sin(t*Math.PI)*(1-e)}),`cloth`,new K(t.coat).multiplyScalar(1.5));let n=[1.48,1.36,1.24,1.12,1.03].map(t=>{let n=e*.48,r=s.radius(e*27.5,t)+.008;return[Math.sin(n)*r,t,Math.cos(n)*r]});o.fit(`Torso`,y5(n,.0035),`cloth`,t.lining)}let k={arc:3.7,r0:[.175,.145],r1:[.27,.27],length:.6,ragged:.07,sway:.16,cols:11,rows:5};e.attach(`Hips`,a(e5([Z(Cx(k),`cloth`,t.coat),Z(Ex(k,[[.5,.05],[.5,1]],.02,.005),`cloth`,328709),...[.012,.988].map(e=>Z(Ex(k,[[e,0],[e,.95]],.018),`cloth`,t.lining))],n,d)),i(0,.17,0)),o.add(`Hips`,E5([[.174,-.02],[.184,-.014],[.184,.014],[.174,.02]],40).scale(1,1,.8),`leather`,789003,[0,.165,0]);let A=[-1,1].map(e=>{let t=31*e,n=s.radius(t,1.45)+.035,r=V.degToRad(t);return new U(Math.sin(r)*n,1.45,Math.cos(r)*n)});for(let e of A)o.fit(`Torso`,b5(.021,e,new U(e.x,.02,e.z*1.6)),`metal`,m),o.fit(`Torso`,b5(.01,e.clone().setZ(e.z+.009),new U(0,0,1)),`metal`,t.lining);for(let e of[.035,.06]){let t=u(1.45-e,.045);o.fit(`Torso`,y5([[A[0].x,A[0].y,A[0].z],[A[0].x*.5,1.45-e*.8,t.z],[0,t.y,t.z],[A[1].x*.5,1.45-e*.8,t.z],[A[1].x,A[1].y,A[1].z]],.0032),`metal`,m)}let j=new _5(e,/Head/,r),M=e.place(`Head`).divideScalar(r),N=M.y,ee=M.z+.02,te=(e,t,n)=>{let r=function(e,t,n,r,i){let a=e.radius(t,n,r)+i,o=g5(t);return[Math.sin(o)*a,n,r+Math.cos(o)*a]}(j,e,N+t,ee,n);return[r[0],t,r[2]-M.z]};for(let s of[1,-1]){let l=s>0?`L`:`R`,u=e.place(`Palm${l}`).sub(e.place(`LowerArm${l}`)).divideScalar(r),d=e=>[u.x*e,u.y*e,u.z*e];o.add(`LowerArm${l}`,E5([[.04,-.06],[.05,-.066],[.06,-.05],[.062,.035],[.056,.044],[.042,.04]],24),`cloth`,t.coat,d(.82)),o.add(`LowerArm${l}`,E5([[.0615,.03],[.065,.034],[.0635,.042],[.057,.046]],24),`cloth`,t.lining,d(.82));let f=Cx({arc:Math.PI*2,r0:[.036,.036],r1:[.058,.058],length:.06,ragged:.018,cols:12,rows:2,fold:2});f.deleteAttribute(`aSway`),o.add(`LowerArm${l}`,f,`cloth`,p,[u.x*1.02,u.y*1.02,u.z*1.02]);let m=S5({side:s,curl:.5,length:.125,thick:.0108,claw:.055,spread:.3});o.add(`Fingers${l}`,m.flesh,`skin`,9936791,[0,.014,0],(e,t)=>t.lerp(h,c(-e.y,.07,.16)*.55)),o.add(`Fingers${l}`,m.claws,`bone`,2826524,[0,.014,0]),o.add(`Thumb2${l}`,y5([[0,.01,0],[0,-.03,.012],[-s*.006,-.06,.012],[-s*.016,-.085,.004]],.011,.0012,7),`bone`,4865590);let g=new _5(e,RegExp(`LowerLeg${l}|Foot${l}`),r),_=e.place(`LowerLeg${l}`).divideScalar(r);o.fit(`LowerLeg${l}`,v5(g,{from:-180,to:180,top:e=>.44+.02*Math.cos(V.degToRad(e)),bottom:()=>.37,out:.012,cols:28,rows:3,axis:.05,axisX:_.x+s*.012,loose:!0}),`leather`,1051918),o.add(`Head`,new sh(1,12,9).scale(.008,.034,.018).rotateX(-.35).rotateZ(-s*.28),`skin`,0xa3aba3,[s*.09,.083,.012]),o.add(`Head`,new tp(.0125,.06,9).scale(.5,1,1).rotateX(-.5).rotateZ(-s*.38),`skin`,0xa3aba3,[s*.1035,.122,-.006]);let v=te(s*20,.0925,-.0035);e.attach(`Head`,a(t5(new sh(1,12,8).scale(.0115,.0055,.006).rotateY(s*.3).rotateZ(s*.28),0xff3010,n,[0xff2408,3.2],`skin`)),i(...v)),o.add(`Head`,new sh(1,14,8).scale(.021,.0125,.006).rotateY(s*.3).rotateZ(s*.25),`skin`,2757140,te(s*20,.0925,-.0042));let y=te(s*8.5,.022,.0045);o.add(`Head`,y5([y,[y[0],y[1]-.013,y[2]+.002],[y[0]*.96,y[1]-.027,y[2]-.0015]],.0042,5e-4),`bone`,0xe9dfc6)}o.fit(`Head`,v5(j,{from:-15,to:15,top:e=>N+.0205+.003*Math.cos(e*.1),bottom:e=>N+.02-.019*Math.cos(e/15*1.5),out:.0035,cols:20,rows:5,axis:ee,loose:!0}),`skin`,1901831);for(let e of[-4.9,-2.45,0,2.45,4.9])o.add(`Head`,new Tf(.0021,.003,2,6).rotateY(V.degToRad(e)),`bone`,0xa8987a,te(e,.0185,.0036));if(o.add(`Head`,y5([te(11,.008,.003),te(12,-.01,.0025),te(11.5,-.03,.002)],.0022,.0012),`metal`,6030857),f){let t=u(1.4,.05),i=[0,t.y,t.z];o.fit(`Torso`,E5([[.001,.008],[.03,.01],[.04,.006],[.043,0]],32,0,Math.PI*2,(e,t)=>{let n=1+.13*Math.cos(t*8);e.x*=n,e.z*=n}).rotateX(Math.PI/2).translate(...i),`metal`,m),o.fit(`Torso`,E5([[.022,.008],[.026,.014],[.03,.008]],28).rotateX(Math.PI/2).translate(...i),`metal`,0xd0a24a),e.attach(`Torso`,a(t5(new sh(.022,16,10).scale(1,1,.55),0xa00a12,n,[0xff1a14,.9],`metal`)),new U(0,t.y,t.z+.009).multiplyScalar(r).sub(e.place(`Torso`)));for(let e=0;e<5;e++)for(let t of[-1,1])for(let n of[13,24]){let r=1.27-e*.07-(n>20?.03:0),i=s.radius(t*n,r)+.0145,a=V.degToRad(t*n),c=new U(Math.sin(a)*i,r,Math.cos(a)*i);o.fit(`Torso`,b5(.0052,c,new U(c.x,0,c.z)).scale(1,1,1),`metal`,m)}for(let t of[-1,1]){let n=t>0?`L`:`R`,i=Array.from({length:15},(e,n)=>{let r=1.45-n*.036,i=t*(41+5*Math.sin(n*1.57)),a=s.radius(i,r)+.034,o=V.degToRad(i);return[Math.sin(o)*a,r,Math.cos(o)*a]});o.fit(`Torso`,y5(i,.0028,.0028,5,56),`metal`,m);let a=e.place(`Palm${n}`).sub(e.place(`LowerArm${n}`)).divideScalar(r),c=(e,t)=>o.add(`LowerArm${n}`,E5([[t,-.004],[t+.004,0],[t,.004]],26),`metal`,m,[a.x*e,a.y*e,a.z*e]);c(.99,.0615),c(.9,.0605),c(.72,.058);let l=new sh(1,20,8,0,Math.PI*2,0,Math.PI/2).scale(.083,.036,.08),u=e.place(`UpperArm${n}`).divideScalar(r).add(new U(t*.012,.058,0)),d=e=>e.rotateZ(-t*.3).translate(u.x,u.y,u.z);o.fit(`Shoulder${n}`,d(l),`metal`,m);for(let e=0;e<22;e++){let t=e/22*Math.PI*2,r=Math.sin(t)*.081,i=Math.cos(t)*.078;o.fit(`Shoulder${n}`,d(y5([[r,.002,i],[r*1.08,-.018,i*1.08],[r*1.1,-.042,i*1.1]],.0052,.0044,5,4)),`metal`,9071148)}for(let e of[-.5,.5])o.add(`Fingers${n}`,new ch(.0125,.0032,6,14).rotateX(Math.PI/2).translate(0,-.014,e*.021),`metal`,e>0?0xd0a24a:0xa9adb4)}}o.sew()}var ES=24,eC=11,tC=2,nC=class extends p5{body;head=new U;chest=new U;hips=new U;legs=new U;plan=`stalk`;state=`run`;t=0;lane=0;side=1;leaveAt=9;a0=new U;a1=new U;constructor(e,t,n){super(`vampire`),this.body=new nx(e.man,t,this.fx,1.86),this.body.play(`Idle`),this.body.update(0),TS(this.body,n,this.fx),this.root.add(this.body.root),this.spheres.push({center:this.head,radius:.21,zone:`head`},{center:this.chest,radius:.34,zone:`body`},{center:this.hips,radius:.3,zone:`body`},{center:this.legs,radius:.3,zone:`body`})}enter(e){this.body.stop(),this.body.root.rotation.set(0,0,0),this.side=b(e.rng),this.lane=y(e.rng,.2,3.2),this.plan=e.rng()<s5.eager.vampire?`stalk`:`cross`,this.leaveAt=9;let t=e.perches.filter(t=>{let n=t.clone().sub(e.hunter),r=n.dot(e.fwd);return r>9&&r<24&&Math.abs(n.dot(e.right))<r*.85}),n=e.rng();e.round===2&&n<.6?(this.root.position.copy(this.spot(e,y(e.rng,10,16),this.side*y(e.rng,2.5,6),-1.9)),e.burst(`dirt`,this.root.position.clone().setY(.1),12),this.go(`rise`,`Idle`,1)):t.length&&n<.5?(this.root.position.copy(((e,t)=>t[Math.floor(e()*t.length)])(e.rng,t)),this.go(`perch`,`Idle`,1)):(this.root.position.copy(this.spot(e,y(e.rng,17,25),this.side*y(e.rng,6,9))),this.go(`run`,`Run`,1.25*e.speed)),this.root.lookAt(e.hunter.x,this.root.position.y,e.hunter.z),e.rng()<.7&&e.sound(`vampire`,this.root.position)}go(e,t,n=1,r=!1){this.state=e,this.t=0,this.body.play(t,{speed:n,once:r})}leap(e){this.a0.copy(this.root.position),this.a1.copy(e),this.go(`leap`,`Jump`,.9,!0)}think(e,t){this.t+=e;let n=this.root.position,r=5.4*t.speed;switch(this.state){case`rise`:n.y=Math.min(0,n.y+e*2.5),this.face(t.hunter,e),n.y>=0&&this.go(`run`,`Run`,1.25*t.speed);break;case`perch`:this.face(t.hunter,e),this.t>.85&&(t.sound(`whoosh`,n),this.leap(this.spot(t,y(t.rng,8,12),y(t.rng,-3,3))));break;case`leap`:{let e=Math.min(1,this.t/.8);n.lerpVectors(this.a0,this.a1,e),n.y=V.lerp(this.a0.y,0,e*e)+Math.sin(e*Math.PI)*1.6,e>=1&&(t.burst(`dirt`,n,6),this.go(`run`,`Run`,1.25*t.speed));break}case`run`:{let n=this.plan===`cross`?this.spot(t,11+this.lane,-this.side*11):this.before(t,4.3,this.lane+Math.sin(this.age*3.1)*1.6),i=this.glide(n,e,r);this.face(n,e),this.plan===`cross`?i<.5&&this.flee(t):i<.8&&(this.tries>0&&t.mayAttack()?this.menace(t):this.age>this.leaveAt-2?this.flee(t):this.go(`menace`,`Idle`,1.5)),this.age>this.leaveAt&&this.flee(t);break}case`menace`:{let r=this.before(t,4.3,this.lane),i=this.glide(r,e,this.windup<0?3.2:eC);this.face(t.hunter,e),this.windup>=0&&this.body.play(i>.5?`Run`:`Idle`,{speed:i>.5?1.9:2.2}),this.windup<0?this.tries>0&&t.mayAttack()?this.menace(t):this.t>3.5&&this.flee(t):this.windup>=1&&i<tC&&(this.windup=-1,this.a0.copy(n),this.launch(t),t.sound(`lunge`,n),this.go(`lunge`,`Punch`,1.5,!0));break}case`lunge`:{let e=Math.min(1,this.t/.42);n.lerpVectors(this.a0,this.atMark(t,1.1,.1),e*e),e>=1&&(t.strike(this)!==`hit`&&this.tries>0?this.regroup(t):this.flee(t));break}case`stagger`:n.addScaledVector(t.fwd,e*2.6*Math.max(0,1-this.t*2.2)),this.t>.42&&this.go(`run`,`Run`,1.25*t.speed);break;case`flee`:n.addScaledVector(this.a1,e*9),n.y+=e*(3+this.t*12),this.fx.dissolve.value=Math.min(1,this.t/.7),this.t>.7&&this.retire()}this.body.update(e),this.state!==`flee`&&this.state!==`perch`&&this.claws()}provoke(e){return this.windup>=0||this.tries<=0||this.state!==`run`&&this.state!==`menace`||this.root.position.distanceTo(e.hunter)>ES?!1:(this.plan=`stalk`,this.menace(e),!0)}regroup(e){this.plan=`stalk`,this.leaveAt=this.age+8,this.lane=y(e.rng,.2,3.2),e.sound(`whoosh`,this.root.position),this.leap(this.before(e,y(e.rng,8,11),y(e.rng,-2,3)))}menace(e){this.go(`menace`,`Idle`,2.2),this.windup=0,e.sound(`vampire`,this.root.position)}flee(e){this.go(`flee`,`Jump`,1.4,!0),this.windup=-1,this.a1.copy(e.fwd).multiplyScalar(.7).addScaledVector(e.right,this.side*.7),e.burst(`smoke`,this.chest,10),e.sound(`whoosh`,this.root.position)}claws(){let{bones:e}=this.body,t=this.windup>=0?1.95+Math.sin(this.age*26)*.03:this.state===`lunge`?1.5:1.3;this.root.updateMatrixWorld(!0);let n=new U(0,0,1).applyQuaternion(this.root.quaternion),r=new U().crossVectors(n,new U(0,1,0)),i=new U(0,-1,0);for(let[a,o]of[[`R`,1],[`L`,-1]]){let s=this.root.position.clone().addScaledVector(n,.42).addScaledVector(r,o*(this.windup>=0?.52:.27));s.y+=t+Math.sin(this.age*9+o)*.06,yx(e[`UpperArm${a}`],e[`LowerArm${a}`],e[`Palm${a}`],s,i.clone().addScaledVector(r,o))}}flinch(e,t,n){n.burst(`blood`,this.chest,7),this.state!==`flee`&&(this.root.position.y>.2&&this.state!==`rise`||(this.root.position.y=0,this.go(`stagger`,`Idle`,1)))}fall(e){e.burst(`blood`,this.chest,12),e.burst(`ash`,this.chest,26),this.body.play(`Death`,{once:!0,speed:1.7})}die(e,t,n){this.body.update(e),this.root.position.y=Math.max(0,this.root.position.y-e*7),n.rng()<e*22&&n.burst(`ember`,this.root.position.clone().add(new U(0,.6,0)),2)}placeSpheres(){let{bones:e}=this.body;this.head.setFromMatrixPosition(e.Head.matrixWorld).y+=.12,this.chest.setFromMatrixPosition(e.Torso.matrixWorld).y+=.12,this.hips.setFromMatrixPosition(e.Hips.matrixWorld),this.legs.copy(this.root.position).y+=.42}},rC=1.42,iC=class extends p5{body;wings=[];head=new U;chest=new U;hips=new U;legs=new U;state=`arrive`;t=0;until=1;spread=0;from=new U;to=new U;sinceAttack=0;constructor(e,t){super(`boss`),this.body=new nx(e.man,t,this.fx,1.86*rC),this.body.play(`Idle`),this.body.update(0),TS(this.body,SS,this.fx,rC),this.root.add(this.body.root);let n=new vo;n.position.set(0,1.42*rC,-.2);for(let e of[-1,1]){let t=d7(2.7,3806232,this.fx);t.root.scale.x=e,this.wings.push(t),n.add(t.root)}this.root.add(n),this.spheres.push({center:this.head,radius:.3,zone:`head`},{center:this.chest,radius:.5,zone:`body`},{center:this.hips,radius:.42,zone:`body`},{center:this.legs,radius:.42,zone:`body`}),this.deathTime=2.4}get solid(){return this.alive&&this.state!==`mist`}enter(e){this.root.position.copy(this.spot(e,15,0,9)),this.root.lookAt(e.hunter.x,9,e.hunter.z),this.state=`arrive`,this.t=0,this.sinceAttack=0,this.body.stop(),this.body.play(`Idle`),e.sound(`roar`,this.root.position),e.burst(`smoke`,this.root.position,30)}think(e,t){this.t+=e,this.sinceAttack+=e;let n=this.root.position,r=.25;switch(this.state){case`arrive`:r=1,n.y=V.damp(n.y,.5,2.6,e),this.t>1.5&&this.stand(t);break;case`stand`:n.x+=Math.sin(this.age*2.3)*e*1.3,n.y=.5+Math.sin(this.age*2)*.2,this.glide(this.spot(t,Math.max(9,n.clone().sub(t.road).dot(t.fwd)),n.clone().sub(t.road).dot(t.right),n.y),e,3),this.t>this.until&&(this.sinceAttack>2.6&&t.mayAttack()?this.threaten(t):this.vanish(t));break;case`mist`:{let r=Math.min(1,this.t/.55);n.lerpVectors(this.from,this.to,r*r*(3-2*r)),this.fx.dissolve.value=Math.sin(r*Math.PI)*.85,t.rng()<e*40&&t.burst(`smoke`,this.chest,2),r>=1&&(this.fx.dissolve.value=0,this.stand(t));break}case`windup`:r=1,this.glide(this.before(t,7.5,.9,.7),e,7),this.windup>=1&&(this.windup=-1,this.state=`lunge`,this.t=0,this.launch(t),this.from.copy(n),t.sound(`lunge`,n));break;case`lunge`:{let e=Math.min(1,this.t/.46);n.lerpVectors(this.from,this.atMark(t,1.6,.2,.1),e*e),e>=1&&(t.strike(this)===`exposed`?(this.state=`reel`,this.t=0):this.vanish(t));break}case`reel`:n.addScaledVector(t.fwd,e*5*Math.max(0,1-this.t*2)),this.t>.55&&this.vanish(t)}this.face(t.hunter,e),this.spread=V.damp(this.spread,r,7,e),this.wings.forEach((e,t)=>{let n=t?1:-1,r=Math.sin(this.age*5)*.12;e.root.rotation.set(0,n*(1.15-this.spread*.95),n*(-.5+this.spread*.75+r)),e.tip.rotation.z=-1.1+this.spread*1.1+r}),this.body.update(e),this.arms()}stand(e){this.state=`stand`,this.t=0,this.until=y(e.rng,.9,1.5)}threaten(e){this.state=`windup`,this.t=0,this.windup=0,this.sinceAttack=0,e.sound(`roar`,this.root.position)}vanish(e){this.state=`mist`,this.t=0,this.windup=-1,this.from.copy(this.root.position),this.to.copy(this.spot(e,y(e.rng,9,17),b(e.rng)*y(e.rng,1,5.5),.5)),e.burst(`smoke`,this.chest,14),e.sound(`whoosh`,this.root.position)}arms(){let{bones:e}=this.body,t=this.state===`windup`||this.state===`arrive`;this.root.updateMatrixWorld(!0);let n=new U(0,0,1).applyQuaternion(this.root.quaternion),r=new U().crossVectors(n,new U(0,1,0));for(let[i,a]of[[`R`,1],[`L`,-1]]){let o=this.root.position.clone().addScaledVector(n,.45).addScaledVector(r,a*(t?.95:.55));o.y+=(t?2.05:1.35)*rC*.95+Math.sin(this.age*4+a)*.05,yx(e[`UpperArm${i}`],e[`LowerArm${i}`],e[`Palm${i}`],o,new U(0,-1,0).addScaledVector(r,a))}}flinch(e,t,n){n.burst(`blood`,this.chest,6),(t||this.state===`lunge`)&&(this.state=`reel`,this.t=0)}fall(e){e.sound(`roar`,this.root.position),e.burst(`ash`,this.chest,60),e.burst(`ember`,this.chest,40),this.body.play(`Death`,{once:!0,speed:.8})}die(e,t,n){this.body.update(e),this.root.position.y=Math.max(0,this.root.position.y-e),this.wings.forEach((e,n)=>{e.root.rotation.z=(n?1:-1)*(.3-t*1.4)}),n.rng()<e*40&&n.burst(`ember`,this.root.position.clone().add(new U(0,1,0)),3)}placeSpheres(){let{bones:e}=this.body;this.head.setFromMatrixPosition(e.Head.matrixWorld).y+=.17,this.chest.setFromMatrixPosition(e.Torso.matrixWorld).y+=.17,this.hips.setFromMatrixPosition(e.Hips.matrixWorld),this.legs.copy(this.root.position).y+=.6}},aC=.28,oC=class{current=`revolver`;ammo;endless=!1;cooldown=0;reloadLeft=0;switchLeft=0;constructor(){this.ammo={revolver:n5.revolver.mag,shotgun:n5.shotgun.mag,sniper:n5.sniper.mag}}get spec(){return n5[this.current]}get reloading(){return this.reloadLeft>0}get reloadProgress(){return this.reloading?1-this.reloadLeft/this.spec.reload:0}get switchProgress(){return this.switchLeft/aC}get dry(){return this.ammo[this.current]<=0&&!this.reloading&&this.switchLeft<=0&&this.cooldown<=this.spec.cooldown-.3}update(e){this.cooldown=Math.max(0,this.cooldown-e),this.switchLeft=Math.max(0,this.switchLeft-e),this.reloadLeft>0&&(this.reloadLeft-=e,this.reloadLeft<=0&&(this.reloadLeft=0,this.ammo[this.current]=this.spec.mag))}trigger(){return this.reloading||this.cooldown>0||this.switchLeft>0?`busy`:this.ammo[this.current]<=0?`empty`:(this.endless||this.ammo[this.current]--,this.cooldown=this.spec.cooldown,`fired`)}reload(){return this.reloading||this.switchLeft>0||this.ammo[this.current]===this.spec.mag?!1:(this.reloadLeft=this.spec.reload,!0)}select(e){return e!==this.current&&(this.current=e,this.reloadLeft=0,this.cooldown=0,this.switchLeft=aC,!0)}cycle(e){let t=r5.length;return this.select(r5[(r5.indexOf(this.current)+e+t)%t])}unleash(){this.fill(),this.reloadLeft=0,this.endless=!0}leash(){this.endless=!1}fill(){for(let e of r5)this.ammo[e]=n5[e].mag}refill(){this.fill(),this.leash(),this.cooldown=this.reloadLeft=this.switchLeft=0}};function sC(e,t){let{damage:n,farDamage:r,falloff:[i,a]}=n5[e],o=Math.min(1,Math.max(0,(t-i)/(a-i)));return n+(r-n)*o}var cC=.6,lC=class{last=-1/0;every=3;reset(e){this.last=-1/0,this.every=e}warned(e){this.last=e}allowed(e,t){return t<s5.maxWarnings&&e-this.last>this.every*s5.minGap&&30-e>1+cC}overdue(e,t){return e>s5.grace&&this.allowed(e,t)&&e-this.last>=this.every}},uC=class{left=0;recovering=0;get active(){return this.left>0}get remaining(){return this.left/u5.seconds}get pace(){return this.active?u5.pace:1-(1-u5.pace)*(this.recovering/u5.recover)}get clock(){return this.active?u5.clock:1-(1-u5.clock)*(this.recovering/u5.recover)}start(){this.left=u5.seconds,this.recovering=0}reset(){this.left=this.recovering=0}update(e){return this.active?(this.left=Math.max(0,this.left-e),this.left>1e-6?!1:(this.left=0,this.recovering=u5.recover,!0)):(this.recovering=Math.max(0,this.recovering-e),!1)}},dC={speed:3.3,left:2.5,right:1.9,ahead:2.6,behind:1.6,dodgeSpeed:8.6,dodgeTime:.36,safeTime:.46,reflexTime:.6,dodgeEvery:.85},fC=class{side=0;ahead=0;vSide=0;vAhead=0;since=1/0;flown=1/0;dir={side:0,ahead:0};get dodging(){return this.since<dC.dodgeTime}get safe(){return this.flown<dC.safeTime}get reflex(){return this.flown<dC.reflexTime}get dodgeProgress(){return this.dodging?this.since/dC.dodgeTime:0}get readiness(){return Math.min(1,this.since/dC.dodgeEvery)}get dodgeSide(){return this.dir.side}get dodgeAhead(){return this.dir.ahead}reset(){this.side=this.ahead=this.vSide=this.vAhead=0,this.since=this.flown=1/0}dodge(e){if(this.readiness<1)return!1;let{side:t,ahead:n}=e;!t&&!n&&(t=dC.right-this.side>this.side+dC.left?1:-1);let r=Math.hypot(t,n);return this.dir={side:t/r,ahead:n/r},this.since=this.flown=0,!0}update(e,t,n=1,r=1){this.since+=e,this.flown+=e*r;let i=Math.max(1,Math.hypot(t.side,t.ahead));if(this.dodging){let e=dC.dodgeSpeed*(1-.55*this.dodgeProgress);this.vSide=this.dir.side*e,this.vAhead=this.dir.ahead*e}else{let r=1-Math.exp(-e*11),a=dC.speed*n;this.vSide+=(t.side/i*a-this.vSide)*r,this.vAhead+=(t.ahead/i*a-this.vAhead)*r}this.side=Math.min(dC.right,Math.max(-dC.left,this.side+this.vSide*e)),this.ahead=Math.min(dC.ahead,Math.max(-dC.behind,this.ahead+this.vAhead*e))}},pC={pt:`Português`,en:`English`},mC={lang:`pt`,code:`pt-PT`,thousands:`\xA0`,rounds:[`A Entrada da Aldeia`,`A Praça`,`O Cemitério`,`A Igreja`,`Os Portões do Castelo`],ranks:[`Camponês`,`Aprendiz`,`Caçador`,`Exterminador`,`Lenda`],weapons:{revolver:`Revólver`,shotgun:`Shotgun`,sniper:`Sniper`},boss:`Lorde Vampiro`,nobody:`Caçador`,actions:{forward:`Avançar`,back:`Recuar`,left:`Esquerda`,right:`Direita`,dodge:`Esquivar`,fire:`Disparar`,aim:`Apontar`,reload:`Recarregar`,weapon1:`Revólver`,weapon2:`Shotgun`,weapon3:`Sniper`,next:`Arma seguinte`,previous:`Arma anterior`,fps:`Mostrar FPS`},keys:{Mouse0:`Botão esquerdo`,Mouse1:`Botão do meio`,Mouse2:`Botão direito`,Mouse3:`Botão lateral 1`,Mouse4:`Botão lateral 2`,WheelUp:`Roda para cima`,WheelDown:`Roda para baixo`,Space:`Espaço`,Backspace:`Apagar`,ArrowUp:`Seta cima`,ArrowDown:`Seta baixo`,ArrowLeft:`Seta esquerda`,ArrowRight:`Seta direita`},hud:{points:`Pontos`,record:e=>`Recorde ${e}`,round:(e,t)=>`Ronda ${e} de ${t}`,reloading:`A recarregar`,hits:e=>e===1?`acerto`:`acertos`,head:`cabeça`,far:`longe`,bossDown:`O Lorde caiu!`,dodged:`Esquivaste!`,hurt:`Atingido!`,roundOver:`Fim da ronda`,scored:e=>`${e} pontos`},back:`Voltar`,loading:`A acordar os mortos…`,failure:{title:`O jogo não conseguiu arrancar`,advice:`Confirma que usas o Chrome atualizado e com aceleração gráfica ligada, e recarrega a página.`},enter:{start:`Clica para começar`,sound:`Joga com som, de preferência com auscultadores.`},menu:{intro:`Cinco rondas de trinta segundos, da aldeia aos portões do castelo. Mata tudo o que não devia estar vivo.`,play:`Jogar`,records:`Recordes`,options:`Opções`,controls:`Controlos`,help:`Como jogar`,best:(e,t,n)=>`Melhor total: ${e}, ${t}, por ${n}`},records:{title:`Recordes`,hunts:`As dez melhores caçadas`,rounds:`Melhor de cada ronda`,columns:[`Nome`,`Pontos`,`Título`,`Precisão`,`Mortes`,`Cabeça`,`Combo`],erase:`Apagar recordes`,sure:`Apagar tudo?`},help:{move:`Mover e apontar`,moveText:(e,t)=>`A estrada leva-te sozinho. Com ${e} andas de lado, para a frente e para trás, sempre virado para a mira. Apontar com ${t} aproxima a vista e abranda um pouco o mundo.`,score:`Pontuar`,scoreText:`Tiro na cabeça vale o dobro. Alvo distante vale mais metade. Cada 3 mortes sem falhar um tiro sobem o multiplicador, até x5.`,combo:`Combo`,tier:(e,t)=>`${e} aos ${t}`,comboText:e=>`Conta os tiros certeiros seguidos: ${e}. Um tiro falhado ou um golpe sofrido acaba com ele.`,defend:`Defender`,defendText:(e,t,n,r)=>`Um monstro a brilhar a vermelho vai atacar. Acerta-lhe para cancelar o golpe, ou esquiva-te com ${e} quando ele saltar. Se te atingir, perdes ${t} pontos, o multiplicador e o combo. Uma esquiva a tempo dá ${n} segundos de ${r}: os inimigos quase param, andas mais depressa e não gastas balas.`},controls:{pick:`Escolhe uma ação e prime a tecla ou o botão que queres.`,look:`Mirar`,mouse:`Rato`,pause:`Pausa`,reset:`Repor controlos`,wasReset:`Controlos originais repostos.`,press:`Prime…`,waiting:e=>`Nova tecla para "${e}". Esc cancela.`,refused:(e,t)=>`Não dá para usar ${e} em "${t}". Escolhe outra.`,swapped:(e,t,n)=>`${e} já era de "${t}", que passou para ${n}.`,done:(e,t)=>`"${t}" passou para ${e}.`},options:{language:`Idioma / Language`,sfx:`Efeitos`,music:`Música`,mouse:`Rato`,quality:`Qualidade`,high:`Alta`,medium:`Média`,low:`Baixa`,retro:`Filtro Retro`,fps:`Mostrar FPS`},pause:{title:`Pausa`,resume:`Continuar`,quit:`Desistir da caçada`},results:{round:e=>`Ronda ${e}`,newRecord:`Novo recorde da ronda!`,record:e=>`Recorde da ronda: ${e}`,kills:`Mortes`,heads:`Tiros na cabeça`,accuracy:`Precisão`,combo:`Melhor combo`,multiplier:`Multiplicador`,hurts:`Golpes sofridos`,total:`Total até agora`,upNext:e=>`A seguir: ${e}`,next:`Ronda seguinte`,final:`Classificação final`},final:{over:`A caçada terminou. O teu título:`,first:`Novo recorde absoluto! Escreve o teu nome:`,place:e=>`Ficaste em ${e}.º lugar! Escreve o teu nome:`,best:e=>`Melhor total: ${e}`,name:`O teu nome`,save:`Guardar`,summary:`Mortes e precisão`,again:`Caçar outra vez`,menu:`Menu`}},hC={pt:mC,en:{lang:`en`,code:`en`,thousands:`,`,rounds:[`The Village Gate`,`The Square`,`The Graveyard`,`The Church`,`The Castle Gates`],ranks:[`Peasant`,`Apprentice`,`Hunter`,`Slayer`,`Legend`],weapons:{revolver:`Revolver`,shotgun:`Shotgun`,sniper:`Sniper`},boss:`Vampire Lord`,nobody:`Hunter`,actions:{forward:`Forward`,back:`Back`,left:`Left`,right:`Right`,dodge:`Dodge`,fire:`Fire`,aim:`Aim`,reload:`Reload`,weapon1:`Revolver`,weapon2:`Shotgun`,weapon3:`Sniper`,next:`Next weapon`,previous:`Previous weapon`,fps:`Show FPS`},keys:{Mouse0:`Left button`,Mouse1:`Middle button`,Mouse2:`Right button`,Mouse3:`Side button 1`,Mouse4:`Side button 2`,WheelUp:`Wheel up`,WheelDown:`Wheel down`,Space:`Space`,Backspace:`Backspace`,ArrowUp:`Up arrow`,ArrowDown:`Down arrow`,ArrowLeft:`Left arrow`,ArrowRight:`Right arrow`},hud:{points:`Points`,record:e=>`Record ${e}`,round:(e,t)=>`Round ${e} of ${t}`,reloading:`Reloading`,hits:e=>e===1?`hit`:`hits`,head:`headshot`,far:`long range`,bossDown:`The Lord has fallen!`,dodged:`Dodged!`,hurt:`Hit!`,roundOver:`Round over`,scored:e=>`${e} points`},back:`Back`,loading:`Waking the dead…`,failure:{title:`The game could not start`,advice:`Make sure Chrome is up to date and has graphics acceleration turned on, then reload the page.`},enter:{start:`Click to start`,sound:`Play with sound, ideally with headphones.`},menu:{intro:`Five rounds of thirty seconds, from the village to the castle gates. Kill everything that should not be alive.`,play:`Play`,records:`Records`,options:`Options`,controls:`Controls`,help:`How to play`,best:(e,t,n)=>`Best total: ${e}, ${t}, by ${n}`},records:{title:`Records`,hunts:`The ten best hunts`,rounds:`Best of each round`,columns:[`Name`,`Points`,`Rank`,`Accuracy`,`Kills`,`Heads`,`Combo`],erase:`Erase records`,sure:`Erase everything?`},help:{move:`Moving and aiming`,moveText:(e,t)=>`The road carries you along. Use ${e} to step sideways, forward and back, always facing your aim. Aiming with ${t} brings the view closer and slows the world a little.`,score:`Scoring`,scoreText:`Headshots are worth double. Distant targets are worth half as much again. Every 3 kills without a miss raise the multiplier, up to x5.`,combo:`Combo`,tier:(e,t)=>`${e} at ${t}`,comboText:e=>`Counts your hits in a row: ${e}. A missed shot or a blow taken ends it.`,defend:`Defending`,defendText:(e,t,n,r)=>`A monster glowing red is about to attack. Shoot it to cancel the blow, or dodge with ${e} when it leaps. If it hits you, you lose ${t} points, the multiplier and the combo. A well-timed dodge gives ${n} seconds of ${r}: enemies almost stop, you move faster and spend no bullets.`},controls:{pick:`Choose an action, then press the key or button you want.`,look:`Look`,mouse:`Mouse`,pause:`Pause`,reset:`Reset controls`,wasReset:`Original controls restored.`,press:`Press…`,waiting:e=>`New key for "${e}". Esc cancels.`,refused:(e,t)=>`${e} can't be used for "${t}". Choose another.`,swapped:(e,t,n)=>`${e} belonged to "${t}", which is now on ${n}.`,done:(e,t)=>`"${t}" is now on ${e}.`},options:{language:`Idioma / Language`,sfx:`Effects`,music:`Music`,mouse:`Mouse`,quality:`Quality`,high:`High`,medium:`Medium`,low:`Low`,retro:`Retro Filter`,fps:`Show FPS`},pause:{title:`Paused`,resume:`Resume`,quit:`Abandon the hunt`},results:{round:e=>`Round ${e}`,newRecord:`New round record!`,record:e=>`Round record: ${e}`,kills:`Kills`,heads:`Headshots`,accuracy:`Accuracy`,combo:`Best combo`,multiplier:`Multiplier`,hurts:`Blows taken`,total:`Total so far`,upNext:e=>`Up next: ${e}`,next:`Next round`,final:`Final standing`},final:{over:`The hunt is over. Your rank:`,first:`New all-time record! Enter your name:`,place:e=>`You came ${e}${e===1?`st`:e===2?`nd`:e===3?`rd`:`th`}! Enter your name:`,best:e=>`Best total: ${e}`,name:`Your name`,save:`Save`,summary:`Kills and accuracy`,again:`Hunt again`,menu:`Menu`}}},Q=mC,gC=[`forward`,`back`,`left`,`right`,`dodge`,`fire`,`aim`,`reload`,`weapon1`,`weapon2`,`weapon3`,`next`,`previous`,`fps`],_C=()=>({forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,dodge:`Shift`,fire:`Mouse0`,aim:`Mouse2`,reload:`KeyR`,weapon1:`Digit1`,weapon2:`Digit2`,weapon3:`Digit3`,next:`WheelDown`,previous:`WheelUp`,fps:`KeyP`}),vC=e=>e.replace(/^(Shift|Alt)(Left|Right)$/,`$1`),yC=[`forward`,`back`,`left`,`right`,`aim`],bC=(e,t)=>!(!t||/^(Escape|Control|Meta|OS|F\d+$|ContextMenu|Unidentified)/.test(t))&&(!t.startsWith(`Wheel`)||!yC.includes(e));function xC(e,t,n){if(!bC(t,n))return null;let r=gC.find(r=>r!==t&&e[r]===n);return r&&!bC(r,e[t])?null:{...e,...r?{[r]:e[t]}:{},[t]:n}}var SC=[`KeyP`,`KeyO`,`KeyI`,`KeyU`,`KeyY`,`KeyL`,`KeyK`,`KeyJ`,`KeyH`,`KeyM`,`KeyN`,`KeyB`,`KeyV`,`KeyG`,`KeyT`];function CC(e){let t=_C();if(!e||typeof e!=`object`)return t;for(let n of gC){let r=e[n];typeof r==`string`&&bC(n,r)&&(t[n]=r)}return e.fps===void 0&&(t.fps=SC.find(e=>gC.every(n=>n===`fps`||t[n]!==e))),new Set(Object.values(t)).size===gC.length?t:_C()}var wC={ControlLeft:`Ctrl`,ControlRight:`Ctrl`,MetaLeft:`Cmd`,MetaRight:`Cmd`,CapsLock:`Caps Lock`};function TC(e){return[...e.replace(/[\s\p{Cc}]+/gu,` `).trim()].slice(0,20).join(``).trimEnd()}function EC(e,t){e.name=TC(t)}function ew(e,t,n,r){if(!(t>0))return null;let i=e.findIndex(e=>e.points<t),a=i<0?e.length:i;if(a>=10)return null;let o=r?{name:``,points:t,stats:r}:{name:``,points:t};return EC(o,n),e.splice(a,0,o),e.length=Math.min(e.length,10),o}function tw(e){let{accuracy:t,kills:n,heads:r,combo:i}=e??{};if([t,n,r,i].every(e=>Number.isFinite(e)&&e>=0))return{accuracy:Math.min(1,t),kills:Math.round(n),heads:Math.round(r),combo:Math.round(i)}}function nw(e){let t=[];for(let n of Array.isArray(e)?e:[])Number.isFinite(n?.points)&&ew(t,n.points,typeof n.name==`string`&&n.name!==`Caçador`?n.name:``,tw(n.stats));return t}var rw=`the-hunt:v1`,iw=()=>({rounds:[,,,,,].fill(0),board:[],name:``,sfx:.8,music:.6,sensitivity:1,binds:_C(),quality:`medium`,retro:!1,fps:!1,lang:null}),aw=(e,t,n=1/0)=>typeof e==`number`&&Number.isFinite(e)&&e>=0?Math.min(e,n):t;function ow(e){let t=iw();try{let n=JSON.parse(e??`null`);return!n||typeof n!=`object`?t:{rounds:t.rounds.map((e,t)=>aw(n.rounds?.[t],0)),board:nw(n.board??[{points:n.total}]),name:typeof n.name==`string`?TC(n.name):``,sfx:aw(n.sfx,t.sfx,1),music:aw(n.music,t.music,1),sensitivity:Math.max(.2,aw(n.sensitivity,t.sensitivity,3)),binds:CC(n.binds),quality:n.quality===`high`||n.quality===`low`?n.quality:t.quality,retro:n.retro===!0,fps:n.fps===!0,lang:n.lang===`pt`||n.lang===`en`?n.lang:null}}catch{return t}}function sw(e){try{localStorage.setItem(rw,JSON.stringify(e))}catch{}}var cw=.4,lw=27,uw=.4,dw=(e,t,n)=>Math.min(n,Math.max(t,e)),fw=class{raise=0;lag={x:0,y:0};from=0;to=0;spent=0;sinceShot=1/0;update(e,t){let n=+!!t,r=n!==this.to,i=this.raise<.3;r&&(this.to=n,this.from=this.raise,this.spent=0),this.spent+=e;let a=(t?l5.enter:l5.leave)*Math.abs(n-this.from);this.raise=this.spent>=a?n:this.from+(n-this.from)*Math.sin(this.spent/a*Math.PI/2),this.sinceShot+=e;let o=Math.exp(-e*l5.settle);return this.lag.x*=o,this.lag.y*=o,r&&t&&i}look(e,t){this.lag.x=dw(this.lag.x-e*l5.drag,-1,1),this.lag.y=dw(this.lag.y-t*l5.drag,-1,1)}fire(){this.sinceShot=0}get recoil(){let e=this.sinceShot,{rise:t,recover:n}=l5.recoil;return e<t?Math.sin(e/t*Math.PI/2):e<t+n?1-(e=>e*e*(3-2*e))((e-t)/n):0}get lens(){return dw((this.raise-l5.opens)/(1-l5.opens),0,1)}fov(e){let t=e=>Math.log(Math.tan(e*Math.PI/360));return Math.atan(Math.exp(t(e)+(t(l5.fov)-t(e))*this.raise))*360/Math.PI}reset(){this.raise=this.from=this.to=this.spent=this.lag.x=this.lag.y=0,this.sinceShot=1/0}},pw=[`body`,`head`,`kill`],mw=class{points=0;shots=0;hits=0;kills=0;heads=0;hurts=0;bestCombo=1;chain=0;bestChain=0;streak=0;get combo(){return Math.min(a5.maxCombo,1+Math.floor(this.streak/a5.killsPerComboLevel))}get comboProgress(){return this.combo>=a5.maxCombo?1:this.streak%a5.killsPerComboLevel/a5.killsPerComboLevel}get chainProgress(){let e=o5.findIndex(e=>this.chain<e.min);if(e<0)return 1;let t=o5[e-1]?.min??0;return(this.chain-t)/(o5[e].min-t)}get accuracy(){return this.shots===0?0:this.hits/this.shots}shot(e){this.shots++,e?(this.hits++,this.bestChain=Math.max(this.bestChain,++this.chain)):this.streak=this.chain=0}kill({base:e,head:t,distance:n,flat:r}){let i=n>=a5.farDistance,a=this.combo,o=r?e:Math.round(e*(t?a5.headMultiplier:1)*(i?a5.farMultiplier:1)*a);return this.points+=o,this.kills++,t&&this.heads++,this.streak++,this.bestCombo=Math.max(this.bestCombo,this.combo),{points:o,head:t,far:i,combo:a}}wound(e){let t=Math.max(10,Math.round(e*a5.bossPointsPerDamage));return this.points+=t,t}hurt(){let e=Math.min(this.points,a5.hurtPenalty);return this.points-=e,this.streak=this.chain=0,this.hurts++,e}};function hw(e){return[...o5].reverse().find(t=>e>=t.min)?.name??null}function gw(e){let t=t=>e.reduce((e,n)=>e+t(n),0),n=t(e=>e.shots);return{accuracy:n?t(e=>e.hits)/n:0,kills:t(e=>e.kills),heads:t(e=>e.heads),combo:Math.max(0,...e.map(e=>e.bestChain))}}var _w=`
  float h2(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float n2(vec2 p){ vec2 i = floor(p), f = p - i; f = f*f*(3.0-2.0*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
  float fbm2(vec2 p){ return n2(p) * 0.55 + n2(p * 2.1 + 7.3) * 0.29 + n2(p * 4.3 + 3.1) * 0.16; }`,vw={transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205},yw=900,bw={blood:{colors:[9045256,0xb30d0d,5898756],size:[.05,.13],speed:3.4,up:1.6,gravity:11,life:[.5,1],drag:.6,bright:1.6},ash:{colors:[3814964,5919824,1907226,0xff6a20],size:[.05,.12],speed:1.5,up:1.1,gravity:-.6,life:[.8,1.9],drag:1.6,bright:1.3},smoke:{colors:[0x9fd8d6,5999248,8025224,3947080],size:[.1,.24],speed:1.7,up:.7,gravity:-.8,life:[.5,1.1],drag:2.4,bright:.8},dirt:{colors:[4864552,3023640,6113844],size:[.05,.13],speed:2.4,up:3,gravity:11,life:[.5,.9],drag:.4,bright:1},ember:{colors:[0xff7a1a,0xffb648,0xe03808],size:[.03,.08],speed:1,up:1.6,gravity:-1.4,life:[.7,1.5],drag:1,bright:3}},xw={blood:0,ash:1,smoke:2,dirt:3,ember:4},Sw=class{mesh;pos=new Float32Array(yw*4);vel=new Float32Array(yw*4);tint=new Float32Array(yw*4);gone=new Float32Array(yw).fill(1);life=new Float32Array(yw);span=new Float32Array(yw);size=new Float32Array(yw);look=Array(yw).fill(bw.ash);next=0;live=[];c=new K;constructor(){let e=new T_,t=new ah(2,2);e.setAttribute(`position`,t.attributes.position),e.setIndex(t.index),e.instanceCount=yw;for(let[t,n,r]of[[`aPos`,this.pos,4],[`aVel`,this.vel,4],[`aTint`,this.tint,4],[`aGone`,this.gone,1]]){let i=new ld(n,r);i.setUsage(Er),e.setAttribute(t,i),this.live.push(i)}this.mesh=new yu(e,new _h({...vw,side:2,fog:!0,uniforms:mh.clone(Y.fog),vertexShader:`
        attribute vec4 aPos, aVel, aTint; attribute float aGone;
        varying vec2 vUv; varying vec4 vTint; varying vec3 vInfo; varying float vFar;
        void main(){
          vUv = position.xy; vTint = aTint; vInfo = vec3(aVel.w, aGone, 0.0); vFar = 1.0;
          if (aPos.w <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          int kind = int(aVel.w + 0.5); float r = aPos.w * 0.5, turn = aTint.w * 6.28;
          vec4 v = viewMatrix * vec4(aPos.xyz, 1.0);
          if (kind == 0 && aPos.y < 0.035) { // spilt: a flat stain
            vInfo.z = 1.0; float cs = cos(turn), sn = sin(turn); vec2 q = mat2(cs, sn, -sn, cs) * position.xy * r * vec2(2.3, 1.6);
            v = viewMatrix * vec4(aPos.x + q.x, 0.085, aPos.z + q.y, 1.0);
          } else if (kind == 0 || kind == 4) { // stretched along its flight
            vec2 way = (viewMatrix * vec4(aVel.xyz, 0.0)).xy; float fast = length(way); way = fast > 0.01 ? way / fast : vec2(0.0, 1.0);
            float fat = kind == 0 ? r * 0.72 : r * 1.9;
            v.xy += vec2(way.y, -way.x) * position.x * fat + way * position.y * fat * (1.0 + min(fast, 7.0) * (kind == 0 ? 0.3 : 0.12));
          } else {
            turn += aGone * (kind == 2 ? 1.3 : 9.0) * (aTint.w - 0.5) * 2.0;
            float grow = kind == 2 ? r * (2.3 + 2.6 * sqrt(aGone)) : r * 1.25; float cs = cos(turn), sn = sin(turn);
            vec2 q = position.xy * grow; if (kind != 2) q.y *= 0.35 + 0.65 * abs(cos(aGone * 11.0 + turn));
            v.xy += mat2(cs, sn, -sn, cs) * q;
          }
          vFar = -v.z; gl_Position = projectionMatrix * v;
        }`,fragmentShader:`
        varying vec2 vUv; varying vec4 vTint; varying vec3 vInfo; varying float vFar; uniform vec3 fogColor; uniform float fogDensity;
        ${_w}
        void main(){
          float d = length(vUv), ang = atan(vUv.y, vUv.x), s = vTint.w * 40.0, fade = smoothstep(1.0, 0.72, vInfo.y); int kind = int(vInfo.x + 0.5);
          vec3 c = vTint.rgb; float a;
          if (kind == 0) {
            if (vInfo.z > 0.5) { float edge = 0.62 + 0.3 * n2(vec2(ang * 1.3 + s, s)) ; a = smoothstep(edge, edge - 0.14, d) * 0.9; c *= 0.5 + 0.3 * n2(vUv * 3.0 + s); }
            else { // a drop: round in front, thin behind, with a gleam on it
              float w = 0.92 - 0.5 * smoothstep(0.2, -1.0, vUv.y); float q = length(vec2(vUv.x / w, vUv.y)); a = smoothstep(1.0, 0.8, q);
              c *= 0.45 + 0.75 * sqrt(max(0.0, 1.0 - q * q)); c += vec3(0.85, 0.6, 0.55) * smoothstep(0.34, 0.1, length(vUv - vec2(-0.22, 0.34)));
            }
          } else if (kind == 2) {
            float body = fbm2(vUv * 1.5 + s + vInfo.y * 0.8), ring = smoothstep(1.0, 0.1, d + (body - 0.5) * 0.9);
            a = ring * ring * (0.25 + 0.75 * body) * 0.62 * smoothstep(0.0, 0.08, vInfo.y) * (1.0 - vInfo.y); c *= 0.75 + 0.5 * (vUv.y * 0.5 + body - 0.5); fade = smoothstep(0.5, 2.2, vFar);
          } else if (kind == 4) {
            float core = smoothstep(0.42, 0.1, d), halo = pow(max(0.0, 1.0 - d), 2.5);
            gl_FragColor = vec4(c * (core * 1.3 + halo * 0.5) * fade, 0.0); return;
          } else { // flakes of ash and clods of earth, torn all round
            float edge = 0.58 + 0.42 * n2(vec2(cos(ang), sin(ang)) * 1.9 + s); a = smoothstep(edge, edge - 0.12, d);
            c *= 0.65 + 0.7 * n2(vUv * 2.6 + s); if (c.r > 0.7) { c *= 1.6; a *= 0.9; }
          }
          a *= fade; if (a < 0.004) discard;
          float f = vFar * fogDensity; gl_FragColor = vec4(mix(c, fogColor, 1.0 - exp(-f * f)) * a, a);
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=13}burst(e,t,n=10){let r=bw[e],i=Math.random;for(let a=0;a<n;a++){let n=this.next=(this.next+1)%yw,a=i()*6.283,o=i()*2-1,s=Math.sqrt(1-o*o),c=r.speed*(.3+i());this.pos.set([t.x+(i()-.5)*.35,t.y+(i()-.5)*.5,t.z+(i()-.5)*.35,0],n*4),this.vel.set([Math.cos(a)*s*c,o*c+r.up,Math.sin(a)*s*c,xw[e]],n*4),this.life[n]=this.span[n]=r.life[0]+i()*(r.life[1]-r.life[0]),this.size[n]=r.size[0]+i()*(r.size[1]-r.size[0]),this.look[n]=r,this.c.set(r.colors[i()*r.colors.length|0]).multiplyScalar(r.bright),this.tint.set([this.c.r,this.c.g,this.c.b,i()],n*4)}}update(e){let{pos:t,vel:n,life:r}=this,i=!1;for(let a=0;a<yw;a++){if(r[a]<=0)continue;i=!0,r[a]-=e;let o=this.look[a],s=a*4,c=Math.exp(-o.drag*e);n[s]*=c,n[s+2]*=c,n[s+1]=n[s+1]*c-o.gravity*e,t[s]+=n[s]*e,t[s+1]+=n[s+1]*e,t[s+2]+=n[s+2]*e,t[s+1]<.03&&o.gravity>0&&(t[s+1]=.03,n[s]=n[s+1]=n[s+2]=0),t[s+3]=r[a]<=0?0:this.size[a],this.gone[a]=1-Math.max(0,r[a])/this.span[a]}if(this.mesh.visible=i,i)for(let e of this.live)e.needsUpdate=!0}},Cw=class{root=new vo;light=new b_(0xffb060,0,16,1.4);flash;trails=[];heat=0;constructor(){this.flash=new yu(new ah(.95,.95),new _h({...vw,side:2,uniforms:{uHeat:{value:1},uSeed:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv; uniform float uHeat, uSeed; ${_w}
        void main(){ float d = length(vUv), a = atan(vUv.y, vUv.x); vec2 way = vec2(cos(a), sin(a));
          float tongue = pow(n2(way * 2.3 + uSeed), 1.6) * 0.95 + pow(abs(cos(a * 2.5 + uSeed)), 14.0) * 0.4, reach_ = 0.2 + tongue * 0.72;
          float body = smoothstep(reach_, 0.04, d + (fbm2(vUv * 4.0 + uSeed) - 0.5) * 0.22), core = smoothstep(0.3, 0.0, d);
          gl_FragColor = vec4((vec3(3.4, 1.15, 0.22) * body + vec3(4.0, 3.1, 1.7) * core) * uHeat + vec3(0.5, 0.2, 0.05) * pow(max(0.0, 1.0 - d), 2.0) * uHeat, body * 0.35); }`})),this.flash.renderOrder=14,this.flash.visible=!1,this.root.add(this.light,this.flash);let e=new ep(1,.35,1,8,1,!0).rotateX(Math.PI/2).translate(0,0,.5);for(let t=0;t<24;t++){let t=new yu(e,new tu({color:new K(2.4,1.7,.8),transparent:!0,depthWrite:!1,fog:!1,blending:2}));t.visible=!1,t.frustumCulled=!1,this.trails.push({line:t,life:0}),this.root.add(t)}}fire(e,t,n){this.heat=1,this.flash.material.uniforms.uSeed.value=Math.random()*50,this.flash.position.copy(e),this.flash.quaternion.copy(t.quaternion),this.flash.rotateZ(Math.random()*6),this.flash.scale.setScalar(.7+n*.7),this.light.position.copy(e),this.light.position.y+=.3}trail(e,t,n){let r=this.trails.reduce((e,t)=>t.life<e.life?t:e);r.life=1,r.line.visible=!0,r.line.position.copy(e),r.line.lookAt(t),r.line.scale.set(n,n,e.distanceTo(t))}update(e){this.heat=Math.max(0,this.heat-e*13),this.flash.visible=this.heat>.25,this.flash.material.uniforms.uHeat.value=.4+.6*this.heat,this.light.intensity=this.heat*60;for(let t of this.trails)t.life<=0||(t.life-=e*9,t.line.visible=t.life>0,t.line.material.opacity=Math.max(0,t.life)*.7)}},ww=new eu,Tw=new U;function Ew(e,t,n=220){let r=e.direction.y<-.001?Math.min(n,-e.origin.y/e.direction.y):n;for(let n of t.blockers)ww.copy(e).applyMatrix4(n.inverse),n.box.containsPoint(ww.origin)||ww.intersectBox(n.box,Tw)&&(r=Math.min(r,Tw.distanceTo(ww.origin)));return r}var eT=[5,6.5,4.5,6.5,4,3.5];function tT(e){let t=0;for(let n=0;n<eT.length;n++){let r=t+eT[n];if(e<r)return n%2==1?0:Math.max(0,Math.min(1,(e-t)/.5,(r-e)/.5));t=r}return 0}var nT=1/60,rT=[0];for(let e=1;e<=30/nT;e++)rT.push(rT[e-1]+tT((e-.5)*nT)*nT);var iT=rT[rT.length-1],aT=new fp([[0,6],[0,0],[1.5,-14],[-1,-28],[-3.5,-42],[-1,-56],[4.5,-70],[3.5,-84],[-4,-98],[-7,-112],[-3,-126],[0,-140],[0,-154]].map(([e,t])=>new U(e,0,t)),!1,`centripetal`);aT.arcLengthDivisions=600;var oT=aT.getLength(),sT=6/oT,cT=1-14/oT;function lT(e){let t=Math.min(1,Math.max(0,e)),n=aT.getPointAt(t),r=aT.getTangentAt(t).add(aT.getTangentAt(Math.min(1,t+.02))).add(aT.getTangentAt(Math.min(1,t+.04))).setY(0).normalize();return{pos:n,fwd:r,right:new U(-r.z,0,r.x),yaw:Math.atan2(r.x,r.z)}}var uT=(e,t)=>lT(sT+(cT-sT)*((e+function(e){let t=Math.max(0,Math.min(30,e))/nT,n=Math.min(rT.length-2,Math.floor(t));return(rT[n]+(rT[n+1]-rT[n])*(t-n))/iT}(t))/5)),dT=e=>lT(sT+(cT-sT)*(e/5)),fT=aT.getSpacedPoints(240);function pT(e,t){let n=1/0;for(let r of fT)n=Math.min(n,(r.x-e)**2+(r.z-t)**2);return Math.sqrt(n)}var mT=.5,hT=1,gT=class{fps=0;frames=0;elapsed=0;tick(e){e>0&&(e>hT?this.frames=this.elapsed=0:(this.frames++,this.elapsed+=e,this.elapsed<mT||(this.fps=Math.round(this.frames/this.elapsed),this.frames=this.elapsed=0)))}},$=e=>document.querySelector(e),_T=e=>String(Math.round(e)).replace(/\B(?=(\d{3})+$)/g,Q.thousands),vT=e=>Q.ranks[function(e){return Math.max(0,d5.filter(t=>e>=t).length-1)}(e)],yT=e=>`${Math.round(e*100)}%`,bT=e=>{let t=hw(e);return`${e}${t?` <kbd>${t}</kbd>`:``}`},xT=class{hud=$(`#hud`);screen=$(`#screen`);last=new Map;warnings=[];layout;stopCapture;constructor(){navigator.keyboard?.getLayoutMap?.().then(e=>{this.layout=e}).catch(()=>{})}key(e){return function(e,t){return Q.keys[e]??wC[e]??t?.get(e)?.toUpperCase()??e.replace(/^Key|^Digit/,``).replace(/^Numpad/,`Num `)}(e,this.layout)}keys(e){let t=[e.weapon1,e.weapon2,e.weapon3];document.querySelectorAll(`#slots li`).forEach((e,n)=>{e.textContent=`${this.key(t[n])} ${Q.weapons[r5[n]]}`}),$(`#dodge`).textContent=`${this.key(e.dodge)} ${Q.actions.dodge}`}translate(){document.documentElement.lang=Q.code,$(`#points-label`).textContent=Q.hud.points,$(`#boss-name`).textContent=Q.boss,this.last.clear()}on(e,t,n){this.last.get(e)!==t&&(this.last.set(e,t),n(t))}fps(e,t){this.on(`fpsOn`,e&&t>0,e=>{$(`#fps`).hidden=!e}),e&&this.on(`fps`,t,e=>{let t=$(`#fps`);t.textContent=`${e} FPS`,t.className=e>=55?`good`:e>=30?`slow`:`bad`})}showHud(e){this.hud.hidden=!e,document.body.classList.toggle(`playing`,e)}update(e){this.on(`points`,e.score.points,e=>{$(`#points`).textContent=_T(e)}),this.on(`record`,e.record,e=>{$(`#record`).textContent=e?Q.hud.record(_T(e)):``}),this.on(`combo`,e.score.combo,e=>{$(`#combo-level`).textContent=`x${e}`,$(`#combo`).classList.toggle(`hot`,e>1)}),this.on(`comboBar`,e.score.comboProgress,e=>{$(`#combo-bar u`).style.transform=`scaleX(${e})`}),this.on(`chain`,e.score.chain,t=>this.chain(t,e.score.chainProgress)),this.on(`time`,Math.ceil(e.timeLeft),e=>{$(`#time`).textContent=String(e),$(`#clock`).classList.toggle(`rush`,e<=10)}),this.on(`round`,e.round,e=>{$(`#round-no`).textContent=Q.hud.round(e+1,5)}),this.on(`ammo`,`${e.weapon}${e.ammo}`,()=>{$(`#ammo`).className=e.weapon,$(`#ammo`).innerHTML=Array.from({length:n5[e.weapon].mag},(t,n)=>`<i class="${n<e.ammo?``:`spent`}"></i>`).join(``),$(`#weapon-name`).textContent=Q.weapons[e.weapon],document.querySelectorAll(`#slots li`).forEach((t,n)=>t.classList.toggle(`on`,r5[n]===e.weapon)),this.last.delete(`reloading`)}),this.on(`reloading`,e.reloading,t=>{$(`#ammo`).classList.toggle(`reloading`,t),$(`#weapon-name`).textContent=t?Q.hud.reloading:Q.weapons[e.weapon]}),this.on(`boss`,e.boss,e=>{$(`#boss`).hidden=e===null,e!==null&&($(`#boss u`).style.transform=`scaleX(${Math.max(0,e)})`)}),this.on(`dodge`,e.dodge,e=>{$(`#dodge`).classList.toggle(`on`,e)}),this.on(`bulletOn`,e.bullet>0,e=>{this.hud.classList.toggle(`bullet`,e)}),this.on(`bullet`,e.bullet,e=>{$(`#bullet-bar u`).style.transform=`scaleX(${e})`}),this.on(`cross`,e.weapon,e=>{$(`#crosshair`).className=e})}chain(e,t){let n=$(`#chain`),r=$(`#chain-tier`),i=hw(e)??``;if(e)n.getAnimations().forEach(e=>e.cancel()),n.classList.add(`on`),$(`#chain-count`).textContent=String(e),$(`#chain-label`).textContent=Q.hud.hits(e),$(`#chain-bar u`).style.transform=`scaleX(${t})`,$(`#chain-count`).animate([{scale:1.45},{scale:1}],{duration:180,easing:`ease-out`}),r.textContent!==i&&(r.textContent=i,n.dataset.tier=i,i&&r.animate([{scale:2.4,opacity:0},{scale:.88,opacity:1,offset:.6},{scale:1}],{duration:340,easing:`ease-out`}));else{if(!n.classList.contains(`on`))return;n.classList.remove(`on`),n.animate([{opacity:1,color:`var(--blood)`},{opacity:1,color:`var(--blood)`,translate:`0 6px`,offset:.35},{opacity:0,color:`var(--blood)`,translate:`0 60px`}],{duration:600,easing:`ease-in`})}}crosshair(e,t){$(`#crosshair`).style.transform=`translate(${(e+1)/2*innerWidth}px, ${(1-t)/2*innerHeight}px)`}scope(e,t,n,r){if(this.on(`scope`,e>0,e=>{$(`#scope`).hidden=!e}),this.on(`ticks`,Math.max(0,1-e*2.5),e=>{$(`#crosshair`).style.setProperty(`--ticks`,String(e))}),e<=0)return;let i=e=>({x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight}),a=e=>Math.max(-.7,Math.min(.7,e)),o=i({x:a(t.x),y:a(t.y)}),s=i(n),c=1-(1-e)**3,l=innerHeight/100,{style:u}=$(`#scope`),d=(e,t,n=`px`)=>u.setProperty(e,`${t.toFixed(3)}${n}`);d(`--x`,o.x+(s.x-o.x)*c+r.x*l*1.8),d(`--y`,o.y+(s.y-o.y)*c+r.y*l*1.8),d(`--r`,(4+32.5*e)*l),d(`--cx`,s.x),d(`--cy`,s.y),d(`--ring`,Math.min(1,e*5),``),d(`--dark`,Math.min(1,e*1.25)**2,``)}hit(e){let t=$(`#hit-marker`),n=e===`kill`?1.5:1;t.getAnimations().forEach(e=>e.cancel()),t.className=e,t.animate([{scale:n*1.5,opacity:1},{scale:n,opacity:1,offset:.25},{scale:n,opacity:1,offset:.65},{scale:n,opacity:0}],{duration:e===`kill`?350:200})}popup(e,t,n,r=``){let i=document.createElement(`b`);i.textContent=n,i.className=r,i.style.left=`${Math.min(92,Math.max(8,(e+1)*50))}%`,i.style.top=`${Math.min(80,Math.max(16,(1-t)*50))}%`,i.addEventListener(`animationend`,()=>i.remove()),$(`#popups`).append(i)}warn(e){for(;this.warnings.length<e.length;){let e=document.createElement(`b`);e.textContent=`!`,$(`#warnings`).append(e),this.warnings.push(e)}this.warnings.forEach((t,n)=>{t.hidden=n>=e.length,e[n]&&(t.style.left=`${(Math.max(-.94,Math.min(.94,e[n].x))+1)*50}%`,t.style.top=`${(1-Math.max(-.8,Math.min(.72,e[n].y)))*50}%`)})}banner(e,t=``){$(`#banner h2`).textContent=e,$(`#banner p`).textContent=t,$(`#banner`).classList.toggle(`on`,!!e)}clearHud(){$(`#hit-marker`).getAnimations().forEach(e=>e.cancel()),$(`#popups`).replaceChildren(),this.warn([]),this.banner(``),$(`#chain`).classList.remove(`on`),this.last.clear()}show(e,t,n={}){this.stopCapture?.(),this.screen.classList.toggle(`full`,t),this.screen.innerHTML=`<section>${e}</section>`,this.screen.scrollTop=0,this.screen.querySelectorAll(`[data-do]`).forEach(e=>e.addEventListener(`click`,()=>n[e.dataset.do]?.())),this.screen.querySelector(`button.main`)?.focus({preventScroll:!0})}hide(){this.screen.replaceChildren()}loading(e){document.querySelector(`#load`)||this.show(`<h1>The Hunt</h1><p>${Q.loading}</p><div id="load"><u></u></div>`,!0),$(`#load u`).style.width=yT(e)}failure(e){this.show(`<h2>${Q.failure.title}</h2><p id="why"></p><p>${Q.failure.advice}</p>`,!0),$(`#why`).textContent=e}enter(e){this.show(`<h1>The Hunt</h1><nav><button class="main">${Q.enter.start}</button></nav><p>${Q.enter.sound}</p>`,!0),this.screen.addEventListener(`click`,e,{once:!0})}menu(e,t){let n=e.board[0],r=Q.menu;this.show(`<h1>The Hunt</h1>
      <p>${r.intro}</p>
      <nav><button class="main" data-do="play">${r.play}</button><button data-do="records">${r.records}</button><button data-do="options">${r.options}</button><button data-do="controls">${r.controls}</button><button data-do="help">${r.help}</button></nav>
      ${n?`<p>${r.best(`<kbd>${_T(n.points)}</kbd>`,vT(n.points),`<bdi></bdi>`)}</p>`:``}`,!1,{...t}),n&&(this.screen.querySelector(`bdi`).textContent=n.name||Q.nobody)}records(e,t,n=null){let r=Q.records,i=Array.from({length:10},(t,r)=>{let i=e.board[r],a=i?.stats,o=a?[yT(a.accuracy),a.kills,a.heads,bT(a.combo)]:[,,,,].fill(i?`—`:``);return`<tr class="${i&&i===n?`mine`:``}"><th>${r+1}.</th><td><bdi>—</bdi></td><td>${i?_T(i.points):``}</td><td>${i?vT(i.points):``}</td>${o.map(e=>`<td>${e}</td>`).join(``)}</tr>`}),a=t.clear&&(e.board.length>0||e.rounds.some(e=>e>0));this.show(`<h2>${r.title}</h2><div><h3>${r.hunts}</h3><table class="board">
      <thead><tr><th></th>${r.columns.map(e=>`<th>${e}</th>`).join(``)}</tr></thead><tbody>${i.join(``)}</tbody></table></div>
      <div><h3>${r.rounds}</h3><ol class="rounds">${Q.rounds.map((t,n)=>`<li>${n+1}. ${t}<b>${_T(e.rounds[n])}</b></li>`).join(``)}</ol></div>
      <nav class="row"><button class="main" data-do="back">${Q.back}</button>${a?`<button data-do="clear">${r.erase}</button>`:``}</nav>`,!0,{back:t.back,clear:()=>{o.classList.contains(`sure`)?t.clear?.():s(!0)}}),this.screen.querySelector(`section`).classList.add(`widest`),this.screen.querySelectorAll(`.board bdi`).forEach((t,n)=>{e.board[n]&&(t.textContent=e.board[n].name||Q.nobody)});let o=this.screen.querySelector(`[data-do="clear"]`),s=e=>{o.classList.toggle(`sure`,e),o.textContent=e?r.sure:r.erase};o?.addEventListener(`blur`,()=>s(!1))}help(e,t){let n=t=>`<kbd>${this.key(e[t])}</kbd>`,r=Q.help,i=[n(`forward`),n(`left`),n(`back`),n(`right`)].join(` `),a=o5.map(e=>r.tier(`<kbd>${e.name}</kbd>`,e.min)).join(`, `);this.show(`<h2>${Q.menu.help}</h2>
      <div><h3>${r.move}</h3><p>${r.moveText(i,n(`aim`))}</p></div>
      <div><h3>${r.score}</h3><p>${r.scoreText}</p></div>
      <div><h3>${r.combo}</h3><p>${r.comboText(a)}</p></div>
      <div><h3>${r.defend}</h3><p>${r.defendText(n(`dodge`),a5.hurtPenalty,u5.seconds,`<kbd>Bullet Time</kbd>`)}</p></div>
      <nav><button class="main" data-do="back">${Q.back}</button></nav>`,!1,{back:t}),this.screen.querySelector(`section`).classList.add(`wide`)}controls(e,t,n,r=Q.controls.pick){let i=Q.controls,a=Q.actions,o=r=>this.controls(e,t,n,r);this.show(`<h2>${Q.menu.controls}</h2><p id="note"></p>
      <div class="binds">${gC.map(e=>`<button data-bind="${e}"><span>${a[e]}</span><kbd></kbd></button>`).join(``)}
      <div class="fixed"><span>${i.look}</span><kbd>${i.mouse}</kbd></div><div class="fixed"><span>${i.pause}</span><kbd>Esc</kbd></div></div>
      <nav class="row"><button class="main" data-do="back">${Q.back}</button><button data-do="reset">${i.reset}</button></nav>`,!1,{back:n,reset:()=>{e.binds=_C(),t(),o(i.wasReset)}}),this.screen.querySelector(`section`).classList.add(`wide`),$(`#note`).textContent=r,this.screen.querySelectorAll(`[data-bind]`).forEach(n=>{let r=n.dataset.bind;n.querySelector(`kbd`).textContent=this.key(e.binds[r]),n.addEventListener(`click`,()=>{this.stopCapture?.(),n.classList.add(`waiting`),n.querySelector(`kbd`).textContent=i.press,$(`#note`).textContent=i.waiting(a[r]),this.capture(n=>{if(n===`Escape`)return o();let s=xC(e.binds,r,n);if(!s)return o(i.refused(this.key(n),a[r]));let c=gC.find(t=>t!==r&&s[t]!==e.binds[t]);e.binds=s,t(),o(c?i.swapped(this.key(n),a[c],this.key(s[c])):i.done(this.key(n),a[r]))})})})}capture(e){let t=(t,n)=>{t.preventDefault(),t.stopImmediatePropagation(),a(),e(n)},n=e=>t(e,vC(e.code)),r=e=>{t(e,`Mouse${e.button}`);let n=e=>{e.preventDefault(),e.stopImmediatePropagation()};addEventListener(`click`,n,!0),addEventListener(`mouseup`,()=>setTimeout(()=>removeEventListener(`click`,n,!0)),{once:!0,capture:!0})},i=e=>{let n=e.deltaY||e.deltaX;n&&t(e,n>0?`WheelDown`:`WheelUp`)},a=()=>{removeEventListener(`keydown`,n,!0),removeEventListener(`mousedown`,r,!0),removeEventListener(`wheel`,i,!0),this.stopCapture=void 0};addEventListener(`keydown`,n,!0),addEventListener(`mousedown`,r,!0),addEventListener(`wheel`,i,{capture:!0,passive:!1}),this.stopCapture=a}options(e,t,n,r){let i=Q.options,a=(t,n,r,i)=>`<label>${n}<input type="range" data-key="${t}" min="${r}" max="${i}" step="0.05" value="${e[t]}"><output>${yT(e[t])}</output></label>`;this.show(`<h2>${Q.menu.options}</h2>
      <label>${i.language}<select data-pick="lang">${Object.entries(pC).map(([e,t])=>`<option value="${e}" lang="${e}">${t}</option>`).join(``)}</select></label>
      ${a(`sfx`,i.sfx,0,1)}${a(`music`,i.music,0,1)}${a(`sensitivity`,i.mouse,.2,3)}
      <label>${i.quality}<select data-pick="quality"><option value="high">${i.high}</option><option value="medium">${i.medium}</option><option value="low">${i.low}</option></select></label>
      <label>${i.retro}<input type="checkbox" data-pick="retro"></label>
      <label>${i.fps}<input type="checkbox" data-pick="fps"></label><nav><button class="main" data-do="back">${Q.back}</button></nav>`,!1,{back:r});let o=$(`[data-pick="lang"]`);o.value=Q.lang,o.addEventListener(`change`,()=>{e.lang=o.value,n(),this.options(e,t,n,r),$(`[data-pick="lang"]`).focus({preventScroll:!0})}),this.screen.querySelectorAll(`input[data-key]`).forEach(n=>n.addEventListener(`input`,()=>{e[n.dataset.key]=Number(n.value),n.nextElementSibling.value=yT(Number(n.value)),t()}));let s=$(`[data-pick="quality"]`),c=$(`[data-pick="retro"]`),l=$(`[data-pick="fps"]`);s.value=e.quality,c.checked=e.retro,l.checked=e.fps,s.addEventListener(`change`,()=>{e.quality=s.value,t()}),c.addEventListener(`change`,()=>{e.retro=c.checked,t()}),l.addEventListener(`change`,()=>{e.fps=l.checked,t()})}pause(e){this.show(`<h2>${Q.pause.title}</h2><nav><button class="main" data-do="resume">${Q.pause.resume}</button><button data-do="options">${Q.menu.options}</button><button data-do="controls">${Q.menu.controls}</button><button data-do="quit">${Q.pause.quit}</button></nav>`,!0,{...e})}results(e,t,n,r,i){let a=t.points>n,o=Q.results,s=Q.rounds[e+1],c=[[o.kills,t.kills],[o.heads,t.heads],[o.accuracy,yT(t.accuracy)],[o.combo,bT(t.bestChain)],[o.multiplier,`x${t.bestCombo}`],[o.hurts,t.hurts],[o.total,_T(r)]];this.show(`<div><h3>${o.round(e+1)}</h3><h2>${Q.rounds[e]}</h2></div><div class="big">${_T(t.points)}</div>
      <p class="${a?`new`:``}">${a?o.newRecord:o.record(_T(n))}</p>
      <dl>${c.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}</dl>
      ${s?`<p>${o.upNext(`<kbd>${s}</kbd>`)}</p>`:``}
      <nav><button class="main" data-do="next">${s?o.next:o.final}</button></nav>`,!0,{next:i})}final(e,t,n,r,i,a){let o=gw(e),s=Q.final,c=i?r.board.indexOf(i)+1:0;if(this.show(`<div class="halves"><div><div><h3>${s.over}</h3><div class="rank">${vT(t)}</div></div><div class="big">${_T(t)}</div></div>
      <table>${e.map((e,t)=>`<tr><th>${t+1}. ${Q.rounds[t]}</th><td>${_T(e.points)}</td></tr>`).join(``)}
      <tr><th>${s.summary}</th><td>${o.kills}, ${yT(o.accuracy)}</td></tr></table></div>
      <p class="${i?`new`:``}">${c===1?s.first:i?s.place(c):s.best(_T(n))}</p>
      ${i?`<form><input id="name" aria-label="${s.name}" type="text" maxlength="20" placeholder="${Q.nobody}" autocomplete="off" spellcheck="false"><button class="main">${s.save}</button></form>`:``}
      <nav class="row"><button class="${i?``:`main`}" data-do="again">${s.again}</button>${i?``:`<button data-do="records">${Q.menu.records}</button>`}<button data-do="menu">${s.menu}</button></nav>`,!0,{again:a.again,menu:a.menu,records:a.records}),this.screen.querySelector(`section`).classList.add(`widest`),!i)return;let l=$(`#name`);l.value=r.name,l.addEventListener(`input`,()=>a.name(l.value)),this.screen.querySelector(`form`).addEventListener(`submit`,e=>{e.preventDefault(),a.records()}),l.focus({preventScroll:!0}),l.select()}},ST=3,CT=1.7,wT=1.3,TT=.75,ET=.92,eE=[-.24,.78],tE=new U(0,1,0),{damp:nE,lerp:rE}=V,iE=class{stage;sound;ui;saved;arsenal=new oC;enemies=[];phase=`menu`;paused=!1;round=0;time=0;score=new mw;scores=[];aim={yaw:0,pitch:.04};focusing=!1;steer={side:0,ahead:0};feet=new fC;bullet=new uC;hunter;particles=new Sw;gunFx=new Cw;fill=new b_(0x9fb4e8,9,9,1.2);queue=[];spot=uT(0,0);stand=new U;velocity=new U;chase=new H;wait=0;focus=0;shoulder=0;scope=new fw;wide=58;cross=new U;shake=0;hurt=0;blows=new lC;lastTick=-1;nextBeat=0;arena;constructor(e,t,n,r,i){this.stage=e,this.sound=n,this.ui=r,this.saved=i,this.hunter=new bS(t);let a=function(e){return ox(e.bat,(e,t,n)=>{if(n===`Nose`)return[3807003,`leather`];let r=t.clone().lerp(new K(7031390),.75);return n===`Black`?[/Wing/.test(e)?6962248:5909554,`membrane`]:/Wing[2-4]/.test(e)?[r.multiplyScalar(.9),`membrane`]:[n===`Belly`?7027260:r.multiplyScalar(.55),`felt`]},{levels:1,tall:.78,sculpt:i7})}(t),o=xS.map(e=>CS(t,e)),s=function(e){return f7.map(t=>ox(e.woman,(e,n)=>{let{r,g:i,b:a}=n,o=Math.max(r,i,a);if(/Head|Neck|Shoulder|Spine2/.test(e)){if(o<.12)return[1838352,`skin`];if(i>.42&&a<i*.55&&r<i*1.7)return[t,`hair`];if(/Head|Neck/.test(e))return[p7,`skin`]}return/Hand|ForeArm|Foot|Toe/.test(e)?[p7,`skin`]:a>r*1.3||r>i*2?[/Arm/.test(e)?0xa9a59c:0xb8b4ab,`cloth`]:[p7,`skin`]},{levels:1,tall:1.74,sculpt:v7}))}(t);for(let e=0;e<12;e++)this.enemies.push(new c7(t,a));for(let e=0;e<5;e++)this.enemies.push(new e9);for(let e=0;e<7;e++)this.enemies.push(new nC(t,o[e%2],xS[e%2]));for(let e=0;e<5;e++){let n=new y7(t,s[e%3]);n.hair=e%3,this.enemies.push(n)}this.enemies.push(new iC(t,CS(t,SS))),e.scene.add(this.hunter.root,this.hunter.gun,this.particles.mesh,this.gunFx.root,this.fill,...this.enemies.map(e=>e.root)),e.onThunder=()=>{this.phase!==`menu`&&!this.paused&&n.thunder()},this.arena={hunter:this.stand,road:this.spot.pos,fwd:this.spot.fwd,right:this.spot.right,round:0,speed:1,rng:Math.random,perches:e.village.perches,mayAttack:()=>{let e=this.canThreaten&&this.blows.allowed(this.time,this.glowing);return e&&this.warned(),e},strike:e=>this.struck(e),sound:(t,r)=>{let i=r.clone().project(e.camera);n.monster(t,V.clamp(1.25-r.distanceTo(this.arena.hunter)/32,.25,1),V.clamp(i.x*.7,-1,1))},burst:(e,t,n)=>this.particles.burst(e,t,n)}}warmUp(){this.enemies.forEach((e,t)=>{e.root.visible=!0,e.root.position.copy(this.spot.pos).addScaledVector(this.spot.fwd,8+t%6)}),this.stage.update(0,this.spot.pos),this.placeCamera(1),this.stage.render(),this.enemies.forEach(e=>e.retire())}toMenu(){this.phase=`menu`,this.paused=!1,this.time=0,this.bullet.reset(),this.scope.reset(),this.enemies.forEach(e=>e.retire()),this.stage.setMood(4),this.sound.storm(!1),this.sound.score.menu(),this.feet.reset(),this.setSpot(uT(4,12)),this.arsenal.refill(),this.arsenal.current=`shotgun`,this.hunter.hold(`shotgun`),this.hunter.visible=!0,this.ui.showHud(!1)}newHunt(){this.scores=[],this.arsenal.current=`revolver`,this.startRound(0)}startRound(e,t=Math.random()*2**32>>>0){let n=p(t);this.round=e,this.time=0,this.wait=ST,this.phase=`countdown`,this.score=new mw,this.bullet.reset(),this.scope.reset(),this.queue=function(e,t){let{counts:n,bossAt:r}=f5[e],i=[...Array(n.ghost).fill(`ghost`),...Array(n.vampire).fill(`vampire`),...Array(n.bride).fill(`bride`)];for(let e=i.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}let a=Array.from(i.keys()),o=Array.from({length:n.flocks},()=>a.splice(Math.floor(t()*a.length),1)[0]);for(let e of o.sort((e,t)=>t-e))i.splice(e+1,0,`bat`);let s=(lw-cw)/i.length,c=i.map((e,n)=>({kind:e,t:n===0?cw:cw+s*(n+y(t,0,uw))}));return r!==void 0&&c.push({t:r,kind:`boss`}),c.sort((e,t)=>e.t-t.t)}(e,n),this.arsenal.refill(),this.hunter.hold(this.arsenal.current),this.aim.yaw=0,this.aim.pitch=.04,this.focusing=!1,this.blows.reset(f5[e].blowEvery),this.lastTick=-1,this.hurt=0,this.enemies.forEach(e=>e.retire()),this.feet.reset(),this.chase.set(0,0),this.velocity.set(0,0,0),this.setSpot(uT(e,0)),Object.assign(this.arena,{round:e,speed:f5[e].speed,rng:n}),this.stage.setMood(e),this.sound.storm(e===3),this.sound.score.cue(e,ST),this.sound.bell(.5),this.ui.clearHud(),this.ui.hide(),this.ui.showHud(!0)}finishRound(){this.phase=`between`,this.scores[this.round]=this.score;let e=this.saved.rounds[this.round],t=this.scores.reduce((e,t)=>e+t.points,0);this.saved.rounds[this.round]=Math.max(e,this.score.points);let n=this.saved.board[0]?.points??0,r=this.round+1===5,i=r?ew(this.saved.board,t,this.saved.name,gw(this.scores)):null;sw(this.saved),this.sound.storm(!1),this.ui.showHud(!1),this.onRest?.(),this.ui.results(this.round,this.score,e,t,()=>{if(!r){this.onAction?.(),this.startRound(this.round+1);return}let e=()=>this.ui.final(this.scores,t,n,this.saved,i,{again:()=>{this.onAction?.(),this.newHunt()},menu:()=>this.onMenu?.(),records:()=>this.ui.records(this.saved,{back:e},i),name:e=>{i&&(EC(i,e),this.saved.name=TC(e),sw(this.saved))}});e()})}onRest;onAction;onMenu;get inAction(){return!this.paused&&(this.phase===`countdown`||this.phase===`playing`||this.phase===`bell`)}get sighting(){return this.focusing&&this.inAction&&this.arsenal.current===`sniper`&&!this.arsenal.reloading&&this.arsenal.switchProgress<=0}get scoped(){return this.scope.raise>.7}look(e,t){let n=.0017*this.saved.sensitivity*(this.stage.camera.fov/58)**.8;this.aim.yaw=V.clamp(this.aim.yaw-e*n,-.92,ET),this.aim.pitch=V.clamp(this.aim.pitch-t*n,...eE),this.scope.look(e,t)}selectWeapon(e){this.arsenal.select(r5[e])&&this.drawn()}cycleWeapon(e){this.arsenal.cycle(e)&&this.drawn()}drawn(){this.hunter.hold(this.arsenal.current),this.sound.play(`click`,{vol:.5})}dodge(){this.inAction&&this.phase!==`countdown`&&this.feet.dodge(this.localSteer())&&(this.hunter.dodge(this.spot.right.clone().multiplyScalar(this.feet.dodgeSide).addScaledVector(this.spot.fwd,this.feet.dodgeAhead)),this.sound.play(`whoosh`,{vol:.7,rate:1.25}),this.sound.footstep(),this.particles.burst(`dirt`,this.stand.clone().setY(.1),8))}localSteer(){let e=this.aim.yaw*.6,t=Math.cos(e),n=Math.sin(e),{side:r,ahead:i}=this.steer;return{side:r*t-i*n,ahead:r*n+i*t}}reload(){this.arsenal.reload()&&this.sound.reload(this.arsenal.current)}get aimDirection(){return this.direction(this.aim.yaw,this.aim.pitch)}direction(e,t){let n=this.spot.yaw+e;return new U(Math.sin(n)*Math.cos(t),Math.sin(t),Math.cos(n)*Math.cos(t))}fire(){if(this.phase!==`playing`||this.paused)return;let e=this.arsenal.trigger();if(e===`empty`&&(this.sound.play(`click`),this.reload()),e!==`fired`)return;let t=this.arsenal.current,n=n5[t],{camera:r,village:i}=this.stage;this.sound.shot(t),this.hunter.recoil(n.kick),t===`sniper`&&this.scope.fire(),this.shake=Math.min(1,this.shake+n.kick*.35),this.scoped||this.gunFx.fire(this.hunter.muzzle,r,n.kick);let a=new Map,o=this.aimDirection,s=new U().crossVectors(o,tE).normalize(),c=new U().crossVectors(s,o),l=n.spread*(1-.35*this.focus);for(let e=0;e<n.pellets;e++){let u=Math.random()*Math.PI*2,d=Math.sqrt((e+.4)/n.pellets)*l,f=new eu(r.position.clone(),o.clone().addScaledVector(s,Math.cos(u)*d).addScaledVector(c,Math.sin(u)*d).normalize()),p=Ew(f,i),m=this.enemies.filter(e=>e.solid).flatMap(e=>{let t=sE(f,e);return t&&t.t<p?[{enemy:e,...t}]:[]}).sort((e,t)=>e.t-t.t).slice(0,n.pierce?99:1);for(let e of m){let n=f.at(e.t,new U),r=a.get(e.enemy)??{damage:0,head:0,at:n},i=sC(t,n.distanceTo(this.arena.hunter))*(e.zone===`head`?2:1);r.damage+=i,e.zone===`head`&&(r.head+=i),a.set(e.enemy,r)}let h=f.at(m.length&&!n.pierce?m[0].t:p,new U);!m.length&&p<60&&this.particles.burst(`dirt`,h,3),this.scoped||this.gunFx.trail(this.hunter.muzzle,h,t===`sniper`?.02:.011)}let u=this.score.combo;this.score.shot(a.size>0),this.sound.score.shot(a.size>0);let d=(e=>pw[Math.max(...e.map(e=>pw.indexOf(e)))]??null)([...a].map(([e,t])=>this.wound(e,t.damage,t.head>t.damage/2,t.at)));d&&(this.ui.hit(d),this.sound.hit(d)),this.score.combo>u&&this.sound.combo(this.score.combo)}wound(e,t,n,r){let i=e.kind===`boss`;i&&this.bullet.active&&(t*=u5.bossDamage);let a=Math.min(t,e.hp),o=r.clone().project(this.stage.camera);o.y+=.25;let s=e.wound(t,n?`head`:`body`,this.arena);if(i){let e=this.score.wound(a);s||this.ui.popup(o.x,o.y,`+${e}`,`small`)}if(!s)return this.sound.wounded(i),n?`head`:`body`;let c=this.score.kill({base:i5[e.kind].points,head:n&&!i,distance:r.distanceTo(this.arena.hunter),flat:i});this.sound.death(e.kind===`bat`),this.sound.score.kill(this.score.combo);let l=[c.head&&Q.hud.head,c.far&&Q.hud.far].filter(Boolean).join(`, `);return this.ui.popup(o.x,o.y,`+${_T(c.points)}${l?` ${l}`:``}`,c.head||i?`head`:``),i&&(this.ui.popup(0,.35,Q.hud.bossDown,`head`),this.sound.score.lordFalls()),`kill`}get glowing(){return this.enemies.filter(e=>e.warning).length}get canThreaten(){return this.phase===`playing`&&!this.bullet.active}warned(){this.blows.warned(this.time),this.sound.score.duck(.6,.35)}direct(){if(!this.canThreaten||!this.blows.overdue(this.time,this.glowing))return;let e=e=>e.root.position.distanceTo(this.stand);this.enemies.filter(e=>e.alive).sort((t,n)=>e(t)-e(n)).some(e=>e.provoke(this.arena))&&this.warned()}struck(e){if(this.phase!==`playing`||this.bullet.active)return`missed`;let t=this.stand.clone().sub(this.spot.pos).sub(e.mark).setY(0).length();if(this.feet.safe||t>wT)return this.ui.popup(-.15,.05,Q.hud.dodged,`head`),this.feet.reflex?(this.bullet.start(),this.arsenal.unleash(),this.sound.bullet(!0),this.nextBeat=TT,`exposed`):`missed`;let n=this.score.hurt();return this.hurt=1,this.shake=1,this.hunter.hurt(),this.sound.score.hurt(),this.sound.play(`hurt`),this.sound.play(`hit2`,{rate:.7,vol:.7}),this.ui.popup(-.15,.05,n?`-${n}`:Q.hud.hurt,`bad`),`hit`}get calm(){return 1-(1-c5.pace)*this.focus}get pace(){return Math.min(this.bullet.pace,this.calm)}update(e){if(this.sound.update(),this.paused)return;this.arsenal.update(e),this.bullet.update(e)&&(this.arsenal.leash(),this.sound.bullet(!1)),this.bullet.active&&(this.nextBeat-=e)<=0&&(this.nextBeat+=TT,this.sound.heartbeat()),this.phase===`countdown`?this.countDown(e):this.phase===`playing`?this.play(e*Math.min(this.bullet.clock,this.calm)):this.phase===`bell`&&(this.wait-=e)<=0&&this.finishRound(),this.walk(e),this.direct();let t=this.pace;for(let n of this.enemies)n.update(e,this.arena,t);this.hurt=Math.max(0,this.hurt-e*1.7),this.shake=Math.max(0,this.shake-e*5),this.focus=nE(this.focus,this.focusing&&this.inAction?1:0,16,e),this.shoulder=nE(this.shoulder,this.focusing&&this.inAction&&this.arsenal.current!==`sniper`?1:0,16,e),this.scope.update(e,this.sighting)&&this.sound.shoulder();let n=this.stage.screen.uniforms;n.uHurt.value=this.hurt,n.uGrey.value=this.phase===`between`?.8:0,n.uBullet.value=nE(n.uBullet.value,+!!this.bullet.active,14,e),this.hunter.root.position.copy(this.stand),this.placeCamera(e);let r=this.stage.camera.position,i=this.aimDirection;this.hunter.visible=!this.scoped,this.phase===`menu`?this.hunter.rest(e,this.stage.village.castle.middle):this.hunter.update(e,{target:r.clone().addScaledVector(i,22),heading:this.spot.yaw,velocity:this.velocity,dodge:this.feet.dodgeProgress,focus:this.focus,scope:this.scope.raise,reload:this.arsenal.reloadProgress,swap:this.arsenal.switchProgress}),this.hunter.stepped&&this.sound.footstep(),this.particles.update(e*Math.max(.3,t)),this.gunFx.update(e),this.stage.update(e*t,this.spot.pos),this.phase!==`menu`&&this.phase!==`between`&&this.drawHud()}countDown(e){this.wait-=e;let t=Math.ceil(this.wait);t!==this.lastTick&&(this.lastTick=t,t>0&&(this.caption(),this.sound.tick())),this.wait<=0&&(this.phase=`playing`,this.sound.score.drop(),this.sound.tick(!0),this.ui.banner(``),this.lastTick=-1)}play(e){for(this.arsenal.dry&&this.reload(),this.time=Math.min(30,this.time+e),this.setSpot(uT(this.round,this.time));this.queue.length&&this.queue[0].t<=this.time;){let e=this.queue[0];if(!this.release(e.kind)){e.t=this.time+.2,this.queue.sort((e,t)=>e.t-t.t);break}this.queue.shift()}let t=Math.ceil(30-this.time);t<=10&&t!==this.lastTick&&(this.lastTick=t,this.sound.score.rush(),t>0&&t<=5&&this.sound.tick()),this.time>=30&&(this.phase=`bell`,this.wait=CT,this.focusing=!1,this.enemies.forEach(e=>e.dismiss()),this.sound.bell(.8),this.sound.score.finale(),this.caption())}caption(){this.phase===`countdown`?this.ui.banner(Q.rounds[this.round],String(Math.ceil(this.wait))):this.phase===`bell`&&this.ui.banner(Q.hud.roundOver,Q.hud.scored(_T(this.score.points)))}translate(){this.phase!==`menu`&&(this.caption(),this.drawHud())}release(e){let t=this.enemies.filter(t=>t.kind===e&&!t.active),n=e===`bat`?3:1;if(t.length<n)return!1;e===`bat`&&c7.newFlock(this.arena),e===`boss`&&this.sound.score.lordArrives();for(let e=0;e<n;e++)t.splice(Math.floor(this.arena.rng()*t.length),1)[0].spawn(this.arena);return!0}setSpot(e){this.spot=e,this.stand.copy(e.pos).addScaledVector(e.right,this.feet.side).addScaledVector(e.fwd,this.feet.ahead),Object.assign(this.arena,{road:e.pos,fwd:e.fwd,right:e.right})}walk(e){(this.phase===`countdown`||this.phase===`playing`||this.phase===`bell`)&&this.feet.update(e,this.localSteer(),this.bullet.active?u5.haste:1,this.calm),this.setSpot(this.spot);let t=this.stand.clone().sub(this.lastStand);e>0&&t.length()<1?this.velocity.lerp(t.divideScalar(e),1-Math.exp(-e*16)):this.velocity.set(0,0,0),this.lastStand.copy(this.stand),this.chase.x=nE(this.chase.x,this.feet.side,17,e),this.chase.y=nE(this.chase.y,this.feet.ahead,9,e)}lastStand=new U;placeCamera(e){let{camera:t}=this.stage,n=this.spot.pos.clone();if(this.phase===`menu`){t.fov=this.wide=46,t.updateProjectionMatrix(),t.position.copy(n).addScaledVector(this.spot.fwd,-3).addScaledVector(this.spot.right,-1.4).setY(.62),t.lookAt(n.clone().addScaledVector(this.spot.fwd,10).addScaledVector(this.spot.right,-1.95).setY(2.6)),this.fill.position.copy(n).addScaledVector(this.spot.fwd,-.2).addScaledVector(this.spot.right,-2.9).setY(1.7);return}n.addScaledVector(this.spot.right,this.chase.x).addScaledVector(this.spot.fwd,this.chase.y);let r=this.shoulder,{raise:i}=this.scope,a=.6+.25*r,o=this.aim.yaw*a,s=this.aim.pitch*a;this.wide=nE(this.wide,58-17*r,18,e||1),t.fov=this.scope.fov(this.wide),t.updateProjectionMatrix();let c=this.direction(o,s),l=new U().crossVectors(c,tE).normalize(),u=Math.max(0,this.aim.yaw-o)*1.3*V.clamp(1.6-this.chase.x,0,1),d=1.95-.75*r,f=.66-.14*r+u;t.position.copy(n).addScaledVector(l,f).addScaledVector(c.clone().setY(0).normalize(),-d),t.position.y=1.74-s*d*.55+(this.hunter.bob+.05)*.45,t.position.addScaledVector(this.aimDirection,l5.push*i),c.copy(this.direction(rE(o,this.aim.yaw,i),rE(s,this.aim.pitch,i))),l.crossVectors(c,tE).normalize(),i>0&&(t.lookAt(t.position.clone().add(c)),t.updateMatrixWorld(!0),this.cross.copy(t.position).add(this.aimDirection).project(t),c.addScaledVector(new U().crossVectors(l,c),Math.tan(V.degToRad(l5.recoil.degrees))*this.scope.recoil*i));let p=this.shake*this.shake*rE(.018,.004,i);t.lookAt(t.position.clone().add(c).addScaledVector(l,(Math.random()-.5)*p).addScaledVector(tE,(Math.random()-.2)*p)),t.updateMatrixWorld(!0),this.fill.position.copy(t.position).addScaledVector(l,.7).setY(2.6)}drawHud(){let{camera:e}=this.stage,t=this.enemies.find(e=>e.kind===`boss`);this.ui.update({score:this.score,record:this.saved.rounds[this.round],timeLeft:30-this.time,round:this.round,weapon:this.arsenal.current,ammo:this.arsenal.ammo[this.arsenal.current],reloading:this.arsenal.reloading,boss:t.alive?t.hp/i5.boss.hp:null,dodge:this.feet.readiness>=1,bullet:this.bullet.remaining});let n=e.position.clone().add(this.aimDirection).project(e);this.ui.crosshair(n.x,n.y);let{raise:r,lens:i,lag:a,recoil:o}=this.scope,s=r>0&&r<1?this.hunter.eyepiece.project(e):this.cross;this.ui.scope(i,s,this.cross,{x:a.x,y:a.y-o}),this.ui.warn(this.enemies.filter(e=>e.warning).map(t=>{let n=t.spheres[0].center.clone();n.y+=.55;let r=n.project(e);return r.z>1?{x:-Math.sign(r.x),y:0}:{x:r.x,y:r.y}}))}},aE=new pc,oE=new U;function sE(e,t){let n=null;for(let r of t.spheres){if(aE.set(r.center,r.radius+e.origin.distanceTo(r.center)*.005),!e.intersectSphere(aE,oE))continue;let t=oE.distanceTo(e.origin);(!n||r.zone===`head`||n.zone!==`head`&&t<n.t)&&(n={t,zone:r.zone})}return n}var cE=14.5,lE=12.5,uE=12,dE=.5,fE=class{scale=1;samples=[];calm=0;patience=2;raised=1/0;reset(){this.scale=1,this.samples=[],this.calm=0,this.patience=2,this.raised=1/0}update(e,t){if(e<=0||e>.25)return this.samples=[],this.scale;this.raised+=e;let n=e*1e3>20;if(this.samples.push(n?Math.max(t??0,18):t??uE),this.samples.length<12)return this.scale;let r=this.samples.sort((e,t)=>e-t)[8];return this.samples=[],r>cE?(this.raised<4&&(this.patience=Math.min(60,this.patience*2.5)),this.scale=Math.max(dE,this.scale*Math.max(.75,Math.sqrt(lE/r))),this.calm=0):r<=uE&&this.scale<1?(this.calm+=e*12,this.calm>=this.patience&&(this.scale=Math.min(1,this.scale+.05),this.calm=0,this.raised=0)):this.calm=0,this.scale}},pE={high:{lines:1440,samples:4,bloom:!0,shadow:2048,soft:2.2},medium:{lines:1080,samples:4,bloom:!0,shadow:2048,soft:1.6},low:{lines:720,samples:2,bloom:!1,shadow:1024,soft:1}},mE=340,hE=4,gE={type:pt,format:ht},_E=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,vE=class{renderer;governor=new fE;target;glows=[];scene=new es;camera=new x_(-1,1,1,-1,0,1);quad;finish;down;up;size={w:1,h:1};window={w:1,h:1};quality=`medium`;retro=!1;timer=null;gpu=null;constructor(e){this.renderer=e;let t=(e,t,n={})=>new _h({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:_E,fragmentShader:t,...n});this.target=this.makeTarget(4);for(let e=0;e<hE;e++)this.glows.push(new da(4,4,{...gE,depthBuffer:!1}));this.down=t({tMap:{value:null},uTexel:{value:new H},uScale:{value:new H(1,1)},uFirst:{value:0}},`
      varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uTexel, uScale; uniform float uFirst;
      vec3 tap(vec2 o){ vec3 c = texture2D(tMap, min(vUv * uScale + o * uTexel, uScale - uTexel)).rgb;
        if (uFirst > 0.5) { float l = max(c.r, max(c.g, c.b)); c = min(c, vec3(9.0)) * smoothstep(0.85, 2.4, l) / (1.0 + l * 0.12); } return c; }
      void main(){ vec3 c = tap(vec2(0.0)) * 0.28;
        c += (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))) * 0.12;
        c += (tap(vec2(-2.0, 0.0)) + tap(vec2(2.0, 0.0)) + tap(vec2(0.0, -2.0)) + tap(vec2(0.0, 2.0))) * 0.06;
        gl_FragColor = vec4(c, 1.0); }`),this.up=t({tMap:{value:null},uTexel:{value:new H},uScale:{value:new H(1,1)}},`
      varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uTexel, uScale;
      vec3 tap(vec2 o){ return texture2D(tMap, min(vUv * uScale + o * uTexel, uScale - uTexel)).rgb; }
      void main(){ vec3 c = tap(vec2(0.0)) * 0.25 + (tap(vec2(-1.0, 0.0)) + tap(vec2(1.0, 0.0)) + tap(vec2(0.0, -1.0)) + tap(vec2(0.0, 1.0))) * 0.125
        + (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))) * 0.0625; gl_FragColor = vec4(c, 1.0); }`,{blending:5,blendSrc:201,blendDst:201,blendEquation:100,transparent:!0}),this.finish=t({tScene:{value:null},tGlow:{value:null},uSize:{value:new H},uScale:{value:new H(1,1)},uGlowScale:{value:new H(1,1)},uHurt:{value:0},uFlash:{value:0},uExposure:{value:1},uGrey:{value:0},uBullet:{value:0},uRetro:{value:0},uBloom:{value:1},uSeed:{value:0}},`
      varying vec2 vUv; uniform sampler2D tScene, tGlow; uniform vec2 uSize, uScale, uGlowScale;
      uniform float uHurt, uFlash, uExposure, uGrey, uBullet, uRetro, uBloom, uSeed;
      float bayer(vec2 p){
        p = floor(mod(p, 4.0)); vec2 a = mod(p, 2.0), b = floor(p / 2.0);
        float l = 2.0 * mod(a.x + a.y, 2.0) + a.y, h = 2.0 * mod(b.x + b.y, 2.0) + b.y;
        return (4.0 * l + h + 0.5) / 16.0;
      }
      float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float luma(vec3 c){ return dot(c, vec3(0.3, 0.6, 0.1)); }
      void main(){
        vec2 uv = vUv * uScale; vec3 c = texture2D(tScene, uv).rgb;
        if (uRetro < 0.5 && uScale.x < 0.995) { // win back the edges lost to a smaller picture
          vec2 t = 1.0 / uSize; vec3 n = (texture2D(tScene, uv + vec2(t.x, 0.0)).rgb + texture2D(tScene, uv - vec2(t.x, 0.0)).rgb + texture2D(tScene, uv + vec2(0.0, t.y)).rgb + texture2D(tScene, uv - vec2(0.0, t.y)).rgb) * 0.25;
          c = max(c + clamp(c - n, -0.12, 0.12) * 0.55, 0.0);
        }
        if (uBloom > 0.0) c += texture2D(tGlow, vUv * uGlowScale).rgb * 0.13 * uBloom;
        c *= uExposure;
        vec2 q = vUv - 0.5; float edge = dot(q, q);
        c *= 1.0 - edge * 1.1;
        c = c * (1.0 + c * 0.12) / (1.0 + c * 0.75);
        c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
        if (uRetro < 0.5) { // the blacks sink and lose their colour, the lights keep theirs
          float l = luma(c); c = mix(vec3(l), c, mix(0.72, 1.04, smoothstep(0.05, 0.5, l)));
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.28);
        }
        c = mix(c, c * vec3(1.5, 0.25, 0.2) + vec3(0.25, 0.0, 0.0), uHurt * (0.35 + edge * 1.6));
        // Bullet time: slightly colder and paler, except for blood, fire and warnings.
        vec3 cold = mix(vec3(luma(c)), c, 0.45) * vec3(0.8, 1.02, 1.3) + vec3(0.0, 0.05, 0.14) * edge;
        c = mix(c, mix(cold, c, clamp((c.r - max(c.g, c.b)) * 3.0, 0.0, 1.0)), uBullet);
        c += uFlash;
        c = mix(c, vec3(luma(c)) * vec3(0.75, 0.72, 0.8), uGrey);
        if (uRetro > 0.5) c = floor(c * 22.0 + bayer(vUv * uSize)) / 22.0;
        else c += (hash(gl_FragCoord.xy + uSeed) - 0.5) * 0.016; // film grain, which also hides banding in the fog
        gl_FragColor = vec4(c, 1.0);
      }`),this.quad=new yu(new ah(2,2),this.finish),this.quad.frustumCulled=!1,this.scene.add(this.quad);let n=e.getContext(),r=n.getExtension(`EXT_disjoint_timer_query_webgl2`);r&&(this.timer={ext:r,gl:n,waiting:[]})}get uniforms(){return this.finish.uniforms}get level(){return pE[this.quality]}makeTarget(e){return new da(4,4,{...gE,samples:e})}configure(e,t){this.quality=e,this.retro=t;let n=t?0:this.level.samples;this.target.samples!==n&&(this.target.dispose(),this.target=this.makeTarget(n)),this.target.texture.minFilter=this.target.texture.magFilter=t?P:tt,this.target.texture.needsUpdate=!1,this.uniforms.uRetro.value=+!!t,this.renderer.domElement.classList.toggle(`retro`,t),this.governor.reset(),this.resize(this.window.w,this.window.h)}resize(e,t){this.window={w:e,h:t};let n=Math.round(Math.min(this.retro?mE:this.level.lines,t*(this.retro?1:devicePixelRatio||1))),r=Math.round(n*e/t);this.size={w:r,h:n},this.target.dispose(),this.target.setSize(r,n),this.glows.forEach((e,t)=>e.setSize(Math.max(2,r>>t+2),Math.max(2,n>>t+2))),this.uniforms.uSize.value.set(r,n),this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1)}render(e,t,n=0){let r=this.renderer,i=this.startTimer(),a=this.retro?1:this.governor.update(n,this.gpu),o=Math.round(this.size.w*a),s=Math.round(this.size.h*a);this.target.viewport.set(0,0,o,s),this.target.scissor.set(0,0,o,s),this.target.scissorTest=a<1,r.setRenderTarget(this.target),r.render(e,t);let c=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1;let l=!this.retro&&this.level.bloom;this.uniforms.uBloom.value=+!!l,l&&this.halos(o/this.size.w,s/this.size.h);let u=this.uniforms;u.tScene.value=this.target.texture,u.tGlow.value=this.glows[0].texture,u.uScale.value.set(o/this.size.w,s/this.size.h),u.uSeed.value=(u.uSeed.value+17.13)%509,this.draw(this.finish,null),r.shadowMap.autoUpdate=c,i&&this.timer.gl.endQuery(this.timer.ext.TIME_ELAPSED_EXT)}draw(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.camera)}halos(e,t){let{down:n,up:r,glows:i}=this,a=this.renderer.autoClear;n.uniforms.uScale.value.set(e,t);for(let e=0;e<hE;e++){let t=e?i[e-1]:this.target;n.uniforms.tMap.value=t.texture,n.uniforms.uTexel.value.set((e?1:2)/t.width,(e?1:2)/t.height),n.uniforms.uFirst.value=+!e,this.draw(n,i[e]),n.uniforms.uScale.value.set(1,1)}this.renderer.autoClear=!1;for(let e=3;e>0;e--)r.uniforms.tMap.value=i[e].texture,r.uniforms.uTexel.value.set(1/i[e].width,1/i[e].height),this.draw(r,i[e-1]);this.renderer.autoClear=a}startTimer(){if(!this.timer)return!1;let{ext:e,gl:t,waiting:n}=this.timer;for(;n.length&&t.getQueryParameter(n[0],t.QUERY_RESULT_AVAILABLE);){let r=n.shift();t.getParameter(e.GPU_DISJOINT_EXT)||(this.gpu=t.getQueryParameter(r,t.QUERY_RESULT)/1e6),t.deleteQuery(r)}if(n.length>4)return!1;let r=t.createQuery();return t.beginQuery(e.TIME_ELAPSED_EXT,r),n.push(r),!0}},yE=(e,t,n,r,i,a,o,s,c,l=!1)=>({top:new K(e),horizon:new K(t),fog:new K(n),density:r,moon:new K(i),moonlight:a,ambient:o,clouds:s,storm:l,exposure:c}),bE=[yE(395800,2832981,1911360,.017,0xc4d6ff,2.6,1.15,.45,1.25),yE(461586,3622730,2898749,.031,0xb9d6cf,1.9,1.3,.7,1.25),yE(1180682,6037282,3479067,.021,0xff7a5a,2.6,1.15,.55,1.3),yE(329485,2765122,1843760,.022,0x9db4e6,1.8,1.2,.95,1.3,!0),yE(1835781,0x9a2a14,4854800,.017,0xff5530,3,1.2,.75,1.25)],xE=class{mesh;moonDir=new U(.42,.42,-.8).normalize();constructor(){this.mesh=new yu(new sh(420,24,16),new _h({side:1,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new K},uHorizon:{value:new K},uMoon:{value:new K},uMoonDir:{value:this.moonDir},uClouds:{value:.5},uTime:r6,uBolt:{value:0}},vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        varying vec3 vDir; uniform vec3 uTop, uHorizon, uMoon, uMoonDir; uniform float uClouds, uTime, uBolt;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n(p); p = mat2(1.6, 1.3, -1.3, 1.6) * p; a *= 0.5; } return s; }
        void main(){
          vec3 d = normalize(vDir); float up = max(d.y, 0.0);
          vec3 c = mix(uHorizon, uTop, pow(smoothstep(0.0, 0.6, up), 0.6));
          vec2 sp = vec2(atan(d.x, d.z) * 120.0, d.y * 120.0), st = floor(sp), so = vec2(h(st + 9.0), h(st + 5.0)) * 0.7 + 0.15;
          c += step(0.988, h(st)) * smoothstep(0.1, 0.5, up) * smoothstep(0.14, 0.0, length(fract(sp) - so)) * (0.15 + 0.75 * h(st + 3.0)) * (0.85 + 0.15 * sin(uTime * 3.0 + h(st) * 400.0));
          float m = dot(d, uMoonDir);
          float disc = smoothstep(0.99535, 0.99555, m);
          vec2 face = (d.xy - uMoonDir.xy) * 34.0;
          if (disc > 0.0) { float seas = smoothstep(0.42, 0.72, fbm(face * 0.9 + 4.0)), limb = smoothstep(0.9953, 0.9985, m);
          c = mix(c, uMoon * (1.12 - 0.5 * seas - 0.16 * fbm(face * 5.0)) * (0.72 + 0.32 * limb), disc); }
          c += uMoon * (pow(max(m, 0.0), 260.0) * 0.45 + pow(max(m, 0.0), 24.0) * 0.16);
          vec2 cp = d.xz / (up + 0.18) * 1.3 + vec2(uTime * 0.012, uTime * 0.006);
          float cl = smoothstep(1.0 - uClouds, 1.25 - uClouds * 0.6, fbm(cp) * 1.35) * smoothstep(0.02, 0.2, up);
          vec3 cloud = mix(uTop * 0.7, uHorizon * 1.1 + uMoon * 0.12 * pow(max(m, 0.0), 6.0), 0.55);
          c = mix(c, cloud, cl * 0.85);
          c += uBolt * vec3(0.55, 0.62, 0.8) * (0.35 + cl);
          gl_FragColor = vec4(c, 1.0);
        }`})),this.mesh.renderOrder=10,this.mesh.frustumCulled=!1}apply(e){let t=this.mesh.material.uniforms;t.uTop.value.copy(e.top),t.uHorizon.value.copy(e.horizon),t.uMoon.value.copy(e.moon),t.uClouds.value=e.clouds}set bolt(e){this.mesh.material.uniforms.uBolt.value=e}},SE=5981233,CE=5918789,wE=3486255,TE=class{r;parts=[];constructor(e){this.r=e}add(e,t,n,r){return this.parts.push(d8(e,t,n,{vary:.5,crease:r})),this}plank(e,t,n,r,i=[0,0,0],a=SE){let o=new wf(e,t,n,e>.5?3:1,t>.5?3:1,n>.5?3:1),s=o.attributes.position,c=this.r()*9;for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),i=e=>Math.sin(t*5.1+n*4.3+r*6.7+c+e)*.011;s.setXYZ(e,t+i(0),n+i(2),r+i(4))}return this.add(o.applyMatrix4(new G().makeRotationFromEuler(new wa(...i)).setPosition(...r)),`wood`,a)}done(){return b3(this.parts)}};function EE(e,t,n,r=.52){let i=new G().makeRotationFromEuler(new wa(...n)).setPosition(...t),a=(t,n,r,a)=>e.add(t.applyMatrix4(i),n,r,a);for(let e=0;e<8;e++)a(new ch(r,.042,5,3,Math.PI/4-.02).scale(1,1,.9).rotateZ(e*Math.PI/4),`wood`,SE,50);a(new ep(r+.05,r+.05,.05,28,1,!0).rotateX(Math.PI/2),`metal`,wE,40);for(let e=0;e<8;e++)a(new wf(.045,r*.92,.036).translate(0,r*.5,0).rotateZ(e*Math.PI/4+.2),`wood`,CE);a(new ep(.085,.085,.2,10).rotateX(Math.PI/2),`wood`,SE,45),a(new ep(.06,.07,.24,10).rotateX(Math.PI/2),`metal`,wE,45)}var eD={barrel:function(e){let t=new TE(e),n=e=>.3+.07*Math.cos((e/.92*2-1)*1.35);for(let r=0;r<14;r++){let i=r/14*Math.PI*2+.012,a=(r+1)/14*Math.PI*2-.012,o=[],s=[],c=.92-e()*.012;for(let e=0;e<=6;e++){let t=e/6*c;for(let[e,r]of[[i,0],[a,0],[a,-.025],[i,-.025]])o.push(Math.sin(e)*(n(t)+r),t,Math.cos(e)*(n(t)+r))}for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t,r=e*4+(t+1)%4;s.push(n,r,n+4,r,r+4,n+4)}s.push(24,25,26,24,26,27);let l=new Cc;l.setAttribute(`position`,new q(o,3)),l.setIndex(s),t.add(l,`wood`,SE)}t.add(new ep(n(.92)-.02,n(.92)-.02,.02,14).translate(0,.87,0),`wood`,4863782);for(let e of[.1,.3,.63,.83])t.add(new ep(n(e+.02)+.008,n(e-.02)+.008,.042,22,1,!0).translate(0,e,0),`metal`,wE,40);return t.done()},crate:function(e){let t=new TE(e);for(let[n,r]of[[0,.72],[Math.PI/2,.72],[Math.PI,.72],[-Math.PI/2,.72]])for(let i=0;i<4;i++){if(e()<.06)continue;let a=new U(0,.1+i*.172,.348).applyAxisAngle(new U(0,1,0),n);t.plank(r,.155,.022,[a.x,a.y,a.z],[0,n,y(e,-.015,.015)])}for(let e of[-1,1])for(let n of[-1,1])t.plank(.065,.72,.065,[e*.36,.36,n*.36],[0,0,0],CE);for(let n=0;n<4;n++)t.plank(.165,.022,.72,[-.26+n*.178,.7,0],[y(e,-.02,.02),0,0]);for(let e of[-1,1])t.plank(.06,.92,.02,[0,.36,e*.372],[0,0,.82*e],CE);return t.done()},cart:function(e){let t=new TE(e),n=new G().makeRotationZ(-.2).setPosition(0,.62,0),r=new U,i=(e,t,i)=>(r.set(e,t,i).applyMatrix4(n),[r.x,r.y,r.z]);for(let n=0;n<7;n++)t.plank(.16,.035,2.1+y(e,-.12,.05),i(-.54+n*.18,0,0),[0,0,-.2+y(e,-.02,.02)]);for(let n of[-.62,.62]){for(let r=0;r<3;r++)n>0&&r===2||t.plank(.03,.15,2.05,i(n,.12+r*.17,0),[0,0,-.2+y(e,-.04,.04)]);for(let e of[-.9,0,.9])t.plank(.06,.56,.07,i(n*1.05,.26,e),[0,0,-.2],CE);t.plank(.075,.075,3.3,i(n*.72,-.07,.75),[.05,0,-.2],CE)}for(let n=0;n<3;n++)t.plank(1.2,.15,.03,i(0,.12+n*.17,-1.03),[0,0,-.2+y(e,-.05,.05)]);return t.plank(1.66,.09,.09,i(0,-.14,-.15),[0,0,-.2],CE),EE(t,i(-.84,-.06,-.15),[0,Math.PI/2,0]),EE(t,[1.25,.2,.5],[1.22,0,.5]),t.add(new rh(.5,2).scale(1.05,.5,1.35).translate(-.05,.86,-.3),`grass`,9073728,80),t.done()},woodpile:function(e){let t=new TE(e);for(let n=0;n<5;n++)for(let r=0;r<9-n;r++){let i=y(e,.075,.1),a=y(e,.72,.9),o=e()<.45,s=new ep(i,i*.94,a,9,1,!1,0,o?Math.PI:Math.PI*2).rotateX(Math.PI/2).rotateZ(e()*6.28).translate(-.76+r*.19+n*.095+y(e,-.015,.015),.09+n*.155,y(e,-.05,.05));t.add(s,e()<.3?`wood`:`bark`,e()<.3?9071176:5719866,42)}for(let e of[-.95,.95])t.plank(.07,1.1,.07,[e,.5,0],[0,0,e*.05],CE);return t.done()},sacks:function(e){let t=new TE(e),n=(e,n,r,i,a,o)=>{let s=new sh(.3,18,14),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=Math.atan2(c.getZ(e),c.getX(e)),n=c.getY(e)/.3,r=V.smoothstep(n,.62,.9),i=(1+.05*Math.sin(t*5+n*4+o*9)+.03*Math.sin(t*11+o))*(1-r*.55)*(n<-.5?1.12:1);c.setXYZ(e,c.getX(e)*i,Math.max(-.24,c.getY(e)*1.15)+r*.1,c.getZ(e)*i*.82)}t.add(s.translate(0,.24,0).scale(o,o,o).rotateZ(i).rotateY(a).translate(e,n,r),`cloth`,8022092,80),t.add(new ch(.115*o,.014,5,14).rotateX(Math.PI/2).translate(0,.52*o,0).rotateZ(i).rotateY(a).translate(e,n,r),`cloth`,3812380,60)};return n(0,0,0,.05,.4,1.1),n(.55,0,.08,-.16,2,.95),n(.26,.05,.42,1.2,1.1,1),t.done()},rails:function(e){let t=new TE(e);for(let n of[-1.2,0,1.2])t.plank(.11,1.25,.11,[n,.52,0],[y(e,-.08,.08),e(),y(e,-.08,.08)],CE);return t.plank(2.6,.11,.045,[0,.86,.06],[0,0,y(e,-.05,.05)],CE),t.plank(1.45,.11,.045,[-.55,.46,.06],[0,0,y(e,-.07,.07)],CE),t.plank(1.2,.1,.045,[.75,.25,.1],[0,0,.42],CE),t.done()},mound:function(e){let t=new TE(e),n=new sh(1,26,12,0,Math.PI*2,0,Math.PI/2).scale(.55,.3,1.05),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e),a=1+.09*Math.sin(t*9+i*5)+.06*Math.sin(i*13-t*7);r.setXYZ(e,t*a,n*a,i*a)}t.add(n,`mud`,5521967,80);for(let n=0;n<16;n++){let n=e()*6.28,r=y(e,.5,1.05),i=y(e,.04,.1);t.add(new rh(i,1).scale(1.2,.7,1).translate(Math.sin(n)*r*.62,i*.4,Math.cos(n)*r*1.1),`mud`,4864554,60)}let i=new G().makeRotationFromEuler(new wa(.16,.5,-.22)).setPosition(.12,.16,-.35),a=(e,n,r)=>t.add(e.applyMatrix4(i),n,r,50);return a(new ep(.019,.022,.95,9).translate(0,.66,0),`wood`,CE),a(new ep(.017,.017,.2,8).rotateZ(Math.PI/2).translate(0,1.14,0),`wood`,SE),a(new wf(.21,.3,.014,3,3,1).translate(0,.08,0),`metal`,wE),a(new ep(.027,.034,.16,9).translate(0,.26,0),`metal`,wE),t.done()},urn:function(e){let t=new TE(e),n=new ih([[.001,0],[.15,0],[.15,.04],[.07,.09],[.1,.15],[.21,.32],[.235,.47],[.19,.58],[.135,.63],[.13,.7],[.19,.74],[.175,.75],[.11,.68]].map(([e,t])=>new H(e,t)),24);t.add(n.rotateZ(1.36).rotateY(.5).translate(.2,.2,0),`stone`,8025709,44);for(let n=0;n<6;n++)t.add(new ch(.18,.02,5,4,y(e,.3,.7)).rotateX(Math.PI/2+y(e,-.2,.2)).rotateY(e()*6).translate(-.55+y(e,-.2,.2),.02,y(e,-.25,.25)),`stone`,7696746,50);return t.done()},stakes:function(e){let t=new TE(e);t.add(new ep(.062,.07,2.1,10).rotateZ(Math.PI/2).translate(0,.52,0),`bark`,5719866,50);for(let n=0;n<7;n++){let r=-.9+n*.3+y(e,-.04,.04),i=(n%2?1:-1)*y(e,.62,.8),a=y(e,1.2,1.45),o=new G().makeRotationX(i).setPosition(r,.52,0);t.add(new ep(.041,.047,a,8).translate(0,a*.06,0).applyMatrix4(o),`bark`,5917242,50),t.add(new tp(.041,.2,8).translate(0,a*.56+.1,0).applyMatrix4(o),`wood`,0x9a7a55,50),t.add(new ch(.07,.014,5,10).rotateY(.8).translate(r,.53,0),`cloth`,6968886,70)}return t.done()},bench:function(e){let t=new TE(e);for(let e of[-.13,.06])t.plank(1.7,.05,.17,[0,.38,e],[0,0,.19]);return t.plank(.07,.56,.34,[.62,.24,-.03],[0,0,.05],CE),t.plank(.07,.24,.34,[-.66,.11,-.03],[0,0,.1],CE),t.plank(.06,.3,.32,[-1.05,.04,.3],[0,.7,1.5],CE),t.done()}},tD=[[`barrel`,.2,-4.9,.3],[`barrel`,.222,-5.25,1.4,.92],[`crate`,.43,-5,.25],[`sacks`,.465,-4.8,.7],[`woodpile`,.25,5.2,-1.45],[`barrel`,.47,5.1,2,1.04],[`crate`,.5,5.3,.9],[`crate`,.496,5.25,.5,.72],[`cart`,.57,-5.4,2.7],[`rails`,.06,-4.6,1.5],[`rails`,.06,4.7,1.62],[`rails`,.14,5,1.5],[`woodpile`,.8,-5.3,1.6],[`sacks`,.76,5,2.4],[`barrel`,.73,5.2,.2],[`barrel`,.86,-5,1,.95,1.5],[`crate`,.89,-5.2,.35],[`woodpile`,1.05,5.3,-1.6],[`rails`,1.14,-5.2,1.7],[`barrel`,1.1,5,.6],[`cart`,1.24,7.6,.4],[`crate`,1.3,-7.9,.5],[`barrel`,1.315,-8.1,1.2],[`sacks`,1.27,-7.7,2.1],[`bench`,1.42,-8,1.5],[`barrel`,1.55,7.9,.4],[`crate`,1.58,8.1,1.1],[`woodpile`,1.72,7.3,-1.5],[`rails`,1.8,-6.5,1.4],[`bench`,1.84,5.6,-1.4],[`rails`,1.93,-4.8,1.55],[`barrel`,1.97,4.9,.9],[`mound`,2.26,4.7,.25],[`mound`,2.47,-4.9,-.2],[`urn`,2.36,3.4,.8],[`mound`,2.63,4.8,.1],[`urn`,2.66,-3.5,2.2],[`bench`,2.58,-4.6,1.5],[`mound`,2.9,-4.8,.3],[`urn`,2.94,3.5,4],[`cart`,3.15,5.3,.3],[`rails`,3.24,-4.7,1.6],[`barrel`,3.38,-4.8,.7],[`sacks`,3.62,-4.8,1],[`woodpile`,3.68,5,-1.5],[`crate`,3.9,-4.9,.4],[`barrel`,3.93,-5,1.2,.95,1.5],[`stakes`,4.1,5.2,.4],[`stakes`,4.33,-5.3,-.3],[`urn`,4.3,5.1,.6],[`stakes`,4.62,5.4,.25],[`cart`,4.58,-5.7,2.8],[`stakes`,4.84,-5.4,-.4],[`urn`,4.9,5,3],[`stakes`,5.12,5.3,.35]];function nD(e){let t=[],n=[],r=[],i=[];for(let a=0;a<7;a++){let a=e()*6.28,o=e()*.09,s=y(e,.14,.34),c=y(e,.05,.2),l=y(e,.008,.015),u=Math.cos(a)*o,d=Math.sin(a)*o,f=-Math.sin(a)*l,p=Math.cos(a)*l,m=t.length/3,h=e=>[u+Math.cos(a)*c*e*e,d+Math.sin(a)*c*e*e];for(let[e,n]of[[0,1],[.55,.8]]){let[r,i]=h(e);t.push(r-f*n,s*e,i-p*n,r+f*n,s*e,i+p*n)}let[g,_]=h(1);t.push(g,s,_);for(let e of[0,0,.55,.55,1])n.push(Math.cos(a)*.35,.94,Math.sin(a)*.35),r.push(.05*e*e,a/6.28,0);i.push(m,m+1,m+2,m+1,m+3,m+2,m+2,m+3,m+4)}let a=new Cc;return a.setAttribute(`position`,new q(t,3)),a.setAttribute(`normal`,new q(n,3)),a.setAttribute(`aSway`,new q(r,3)),a.setIndex(i)}var rD=(e,t)=>{/Roof/.test(e)?t.lerp(new K(1910579),.72):/Plaster|Beige/.test(e)?t.multiply(new K(.55,.52,.5)):t.multiply(new K(.7,.68,.72))},iD=4667953,aD=4736047,oD=8156780,sD=e=>/Windows/.test(e)?[0xff8a2a,1.5]:void 0,cD=()=>`bone`,lD=(e,t)=>{let n=v8(e,t);return n===`stone`?t.getHSL(dD).l<.05?`wood`:`masonry`:n},uD=(e,t)=>t.getHSL(dD).l>.3?`bone`:dD.s<.15?`metal`:`wood`,dD={h:0,s:0,l:0};function fD(e,t,n={}){return y8(e[t],{grime:.6,tint:(e,t)=>t.multiplyScalar(.72),...n})}function pD(e){let t=new hs;for(let n of e)n.geometry.computeBoundingBox(),t.union(n.geometry.boundingBox);return t}var mD=e=>2.75+Math.exp(-(((e-6-42)/11)**2))*5.5;function hD(e,t){let n=p(e),r=[],i=[],a=[],o=new U(1,0,0),s=new U(0,0,1),c=new U,l=new U,u=new U,d=(e,t,n,d,f=0)=>{let p=r.length/3,m=e.length;e.forEach((h,g)=>{u.copy(e[Math.min(m-1,g+1)]).sub(e[Math.max(0,g-1)]).normalize(),c.crossVectors(Math.abs(u.x)<.9?o:s,u).normalize(),l.crossVectors(u,c);let _=g/(m-1),v=V.lerp(t,n,_**.8)*(1+f*Math.exp(-_*9))*(1+.07*Math.sin(g*2.7+t*50));for(let e=0;e<d;e++){let t=e/d*Math.PI*2,n=Math.cos(t),a=Math.sin(t),o=1+(d>5?.12*Math.sin(t*3+g*.7):0);for(let e of[`x`,`y`,`z`])r.push(h[e]+(c[e]*n+l[e]*a)*v*o),i.push(c[e]*n+l[e]*a)}if(g<m-1)for(let e=0;e<d;e++){let t=p+g*d+e,n=p+g*d+(e+1)%d;a.push(t,n,t+d,n,n+d,t+d)}})},f=(e,r,i,a,o,s)=>{let c=[e.clone()],l=r.clone(),u=e.clone(),p=o===3?.2:.34;for(let e=0;e<s;e++)l.add(new U(y(n,-p,p),y(n,-.1,.24),y(n,-p,p))).normalize(),u.addScaledVector(l,i/s),c.push(u.clone());if(d(c,a,a*(o?.34:.15),o===3?t?9:5:o===2?t?6:4:3,o===3?.9:.25),!o||!t&&o===1)return;let m=o===3?7:o===2?5:3;for(let e=0;e<m;e++){let l=o===3?.38+.6*(e+n()*.6)/m:.25+.75*(e+n()*.5)/m,u=Math.min(s-1,Math.floor(l*s)),d=c[u].clone().lerp(c[u+1],l*s-u),p=e*2.4+n(),h=new U(Math.cos(p),y(n,.1,.75),Math.sin(p)).addScaledVector(r,.35).normalize();f(d,h,i*y(n,.4,.62)*(1.15-l*.45),a*(1-l*.66)*.55,o-1,o===3?t?6:4:3)}};if(f(new U(0,-.15,0),new U(0,1,0),5.4,.31,3,t?10:6),t)for(let e=0;e<5;e++){let t=e*1.256+n()*.5,r=y(n,.7,1.15),i=(e,n)=>new U(Math.cos(t+e*.3)*e,n,Math.sin(t+e*.3)*e);d([i(.1,.42),i(.32,.17),i(r*.65,.04),i(r,-.08)],.15,.03,5)}let m=new Cc;return m.setAttribute(`position`,new q(r,3)),m.setAttribute(`normal`,new q(i,3)),m.setIndex(a),m}var gD=5,_D=class{scene=new es;camera=new g_(58,1,.08,500);renderer;screen;village;onThunder;sky=new xE;moon=new C_(0xffffff,1);ambient=new i_(0xffffff,2236962,1);lamps=[];mist=[];rain;mood=bE[0];bolt=0;nextBolt=4;rng=p(31);constructor(e,t){this.renderer=new y3({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.screen=new vE(this.renderer),function(e){let t=new _h({depthTest:!1,depthWrite:!1,uniforms:{uLayer:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      varying vec2 vUv; uniform int uLayer;
      float h1(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      vec2 h2(vec2 p){ return vec2(h1(p + 17.3), h1(p * 1.7 + 51.9)); }
      // Every noise takes its period in cells, so the tile closes on itself.
      float vn(vec2 p, vec2 per){ vec2 i = floor(p), f = p - i; f = f*f*f*(f*(f*6.0-15.0)+10.0);
        #define H(o) h1(mod(i + o, per))
        return mix(mix(H(vec2(0,0)), H(vec2(1,0)), f.x), mix(H(vec2(0,1)), H(vec2(1,1)), f.x), f.y); }
      float fbm(vec2 uv, vec2 per, int oct){ float a = 0.5, s = 0.0, n = 0.0; for (int i = 0; i < oct; i++) { s += a * vn(uv * per + float(i) * 7.0, per); n += a; per *= 2.0; a *= 0.5; } return s / n; }
      // x: distance to the cell border, y: a number of the cell, z: distance to its centre.
      vec3 cells(vec2 uv, vec2 per, float jitter){ vec2 p = uv * per, i = floor(p), f = p - i; float d1 = 9.0, d2 = 9.0, id = 0.0;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(x, y), c = mod(i + o, per); vec2 r = o + 0.5 + (h2(c) - 0.5) * jitter - f; float d = length(r);
          if (d < d1) { d2 = d1; d1 = d; id = h1(c + 3.1); } else if (d < d2) d2 = d; }
        return vec3(d2 - d1, id, d1); }
      float ridge(float n, float w){ return smoothstep(w, 0.0, abs(n - 0.5)); }

      /** x: height, y: paint around 0.5. */
      vec2 surface(vec2 uv){
        vec2 wob = vec2(fbm(uv, vec2(5.0), 3), fbm(uv + 0.37, vec2(5.0), 3)) - 0.5;
        if (uLayer == 0) { // stone: chipped, pitted, a few cracks
          float big = fbm(uv, vec2(4.0), 6), fine = fbm(uv, vec2(40.0), 3);
          vec3 c = cells(uv + wob * 0.16, vec2(4.0), 1.0);
          float crack = smoothstep(0.05, 0.0, c.x) * smoothstep(0.42, 0.62, fbm(uv + 0.5, vec2(3.0), 3));
          vec3 pc = cells(uv, vec2(24.0), 1.0); float pit = smoothstep(0.34, 0.12, pc.z) * step(0.72, pc.y);
          return vec2(big * 0.045 + fine * 0.012 - crack * 0.016 - pit * 0.007, 0.5 + (big - 0.5) * 0.55 + (fine - 0.5) * 0.3 - crack * 0.24 - pit * 0.1);
        }
        if (uLayer == 1) { // cobbles: worn domes in uneven rows, dirt in the joints
          float rows = 9.0, cols = 6.0; vec2 p = uv + wob * 0.022; float r = floor(p.y * rows), shift = h1(vec2(mod(r, rows), 4.0));
          float x = p.x * cols + shift; float c = floor(x); float seed = h1(vec2(mod(c, cols), mod(r, rows) + 20.0));
          vec2 f = vec2(x - c, p.y * rows - r) - 0.5; f.x *= 1.0 + (seed - 0.5) * 0.16; f.y *= 1.0 + (seed - 0.5) * 0.14;
          vec2 q = abs(f) * vec2(1.5, 1.0) - vec2(0.75, 0.5) + 0.2; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.2;
          float fine = fbm(uv, vec2(26.0), 4), dome = smoothstep(-0.02, -0.26, d);
          float top = smoothstep(0.0, 0.8, dome) * (0.72 + seed * 0.28);
          return vec2(top * 0.03 + fine * 0.007 * dome + fbm(uv, vec2(60.0), 2) * 0.004, mix(0.13 + fine * 0.16, 0.34 + seed * 0.3 + (fine - 0.5) * 0.4, smoothstep(0.0, 0.5, dome)));
        }
        if (uLayer == 2) { // wood: grain along V, splits, knots
          float warp = (fbm(uv, vec2(3.0, 2.0), 3) - 0.5) * 0.11;
          vec3 k = cells(uv, vec2(3.0, 2.0), 0.9); float knot = smoothstep(0.17, 0.0, k.z) * step(0.68, k.y);
          vec2 q = vec2(uv.x + warp + knot * 0.02, uv.y);
          float fib = fbm(q, vec2(38.0, 2.0), 4), ring = fbm(q, vec2(11.0, 1.0), 3);
          float split = smoothstep(0.075, 0.0, abs(vn(vec2(q.x * 15.0, q.y * 2.0), vec2(15.0, 2.0)) - 0.5)) * smoothstep(0.5, 0.72, vn(uv * vec2(9.0, 3.0) + 5.0, vec2(9.0, 3.0)));
          return vec2(fib * 0.018 + ring * 0.014 - split * 0.018 - knot * 0.008, 0.5 + (fib - 0.5) * 0.75 + (ring - 0.5) * 0.5 - split * 0.32 - knot * 0.22);
        }
        if (uLayer == 3) { // plaster: trowelled, stained, flaking
          float big = fbm(uv, vec2(3.0), 6), trowel = fbm(uv + wob * 0.1, vec2(9.0, 16.0), 4);
          vec3 c = cells(uv + wob * 0.2, vec2(3.0), 1.0); float crack = smoothstep(0.022, 0.0, c.x) * smoothstep(0.45, 0.6, fbm(uv + 0.2, vec2(4.0), 3));
          float gone = smoothstep(0.6, 0.63, fbm(uv + 0.71, vec2(4.0), 5));
          float run = fbm(uv, vec2(22.0, 2.0), 3);
          return vec2(trowel * 0.026 - crack * 0.014 - gone * 0.016, 0.5 + (big - 0.5) * 0.6 + (trowel - 0.5) * 0.22 + (run - 0.5) * 0.28 - crack * 0.2 - gone * (0.14 + 0.1 * vn(uv * 44.0, vec2(44.0))));
        }
        if (uLayer == 4) { // slate and shingle: split layers running down
          float lay = fbm(uv + wob * 0.06, vec2(16.0, 3.0), 4), big = fbm(uv, vec2(4.0), 4), step2 = floor(lay * 7.0) / 7.0;
          float moss = smoothstep(0.55, 0.72, fbm(uv + 0.13, vec2(5.0), 5));
          return vec2(mix(lay, step2, 0.5) * 0.024 + moss * 0.008, 0.5 + (lay - 0.5) * 0.6 + (big - 0.5) * 0.5 + moss * 0.12);
        }
        if (uLayer == 5) { // cloth: a visible weave, slightly uneven
          vec2 p = uv * 34.0; float a = sin(p.x * 6.2832), b = sin(p.y * 6.2832); float over = step(0.5, fract((floor(p.x) + floor(p.y)) * 0.5));
          float w = mix(0.5 + 0.5 * b, 0.5 + 0.5 * a, over), big = fbm(uv, vec2(5.0), 4);
          return vec2(w * 0.006 + big * 0.02, 0.5 + (w - 0.5) * 0.16 + (big - 0.5) * 0.5);
        }
        if (uLayer == 6) { // leather: fine pebbling, creases, scuffs
          vec3 a = cells(uv + wob * 0.03, vec2(84.0), 0.9); float crease = ridge(fbm(uv + wob * 0.2, vec2(6.0, 9.0), 4), 0.05) * smoothstep(0.4, 0.65, fbm(uv + 0.8, vec2(4.0), 3)), big = fbm(uv, vec2(4.0), 5), scuff = smoothstep(0.58, 0.8, fbm(uv + 0.3, vec2(7.0, 9.0), 5));
          return vec2(smoothstep(0.0, 0.3, a.x) * 0.0012 - crease * 0.004 + big * 0.035, 0.45 + (big - 0.5) * 0.5 - crease * 0.1 + scuff * 0.2);
        }
        if (uLayer == 7) { float n = fbm(uv, vec2(30.0), 4), big = fbm(uv, vec2(3.0), 4); return vec2(n * 0.012 + big * 0.02, 0.5 + (n - 0.5) * 0.5 + (big - 0.5) * 0.45); } // felt
        if (uLayer == 8) { // skin: pores, blotches, a vein or two
          float pore = cells(uv, vec2(44.0), 0.9).z, big = fbm(uv, vec2(4.0), 5), vein = ridge(fbm(uv + wob * 0.1, vec2(3.0), 3), 0.018);
          return vec2(smoothstep(0.0, 0.5, pore) * 0.003 + big * 0.02 + vein * 0.002, 0.5 + (big - 0.5) * 0.6 - vein * 0.1 - smoothstep(0.25, 0.0, pore) * 0.07);
        }
        if (uLayer == 9) { float warp = (fbm(uv, vec2(3.0, 1.0), 3) - 0.5) * 0.14; float n = fbm(vec2(uv.x + warp, uv.y), vec2(34.0, 1.0), 4), lock = fbm(vec2(uv.x + warp, uv.y), vec2(7.0, 1.0), 2); // hair
          return vec2(n * 0.014 + lock * 0.03, 0.5 + (n - 0.5) * 0.9 + (lock - 0.5) * 0.7); }
        if (uLayer == 10) { float s = fbm(uv + wob * 0.03, vec2(4.0, 60.0), 3), big = fbm(uv, vec2(5.0), 5), rust = smoothstep(0.58, 0.75, big); // metal
          return vec2(s * 0.003 + big * 0.01, 0.52 + (s - 0.5) * 0.35 + (big - 0.5) * 0.4 - rust * 0.14); }
        if (uLayer == 11) { float big = fbm(uv, vec2(5.0), 6); vec3 c = cells(uv + wob * 0.24, vec2(4.0), 1.0); float crack = smoothstep(0.025, 0.0, c.x) * step(0.5, fbm(uv + 0.6, vec2(4.0), 2)); // bone
          return vec2(big * 0.03 - crack * 0.01, 0.5 + (big - 0.5) * 0.8 - crack * 0.26); }
        if (uLayer == 12) { // mud: lumps, smooth hollows where water stands, pebbles
          float big = fbm(uv, vec2(5.0), 6), fine = fbm(uv, vec2(30.0), 4); vec3 c = cells(uv, vec2(22.0), 1.0); float peb = smoothstep(0.34, 0.12, c.z) * step(0.8, c.y);
          float h = smoothstep(0.3, 0.72, big);
          return vec2(h * 0.07 + fine * 0.014 * h + peb * 0.014, 0.36 + h * 0.18 + (fine - 0.5) * 0.3 + peb * 0.16);
        }
        if (uLayer == 13) { // dead grass, trodden flat: short strokes in every direction
          float s = 0.0, t = 0.0, big = fbm(uv, vec2(5.0), 4);
          for (int k = 0; k < 4; k++) { float a = float(k); vec2 per = vec2(k % 2 == 0 ? 30.0 : 7.0, k % 2 == 0 ? 7.0 : 30.0); vec2 q = uv + wob * (0.12 + a * 0.05); float n = vn(q * per + a * 9.0, per); float m = smoothstep(0.58, 0.78, n) * (0.6 + 0.1 * a); if (m > s) { s = m; t = h1(vec2(a, 3.0)); } }
          return vec2(s * 0.022 + big * 0.04, 0.34 + s * (0.2 + 0.16 * t) + (big - 0.5) * 0.35 + (fbm(uv, vec2(50.0), 2) - 0.5) * 0.2);
        }
        if (uLayer == 15) { // wing: forking veins under thin, creased skin
          float big = fbm(uv, vec2(4.0), 5), crease = fbm(uv + wob * 0.1, vec2(6.0, 34.0), 4);
          float v1 = smoothstep(0.05, 0.0, cells(uv + wob * 0.3, vec2(3.0), 1.0).x), v2 = smoothstep(0.06, 0.0, cells(uv + wob * 0.2 + 0.4, vec2(9.0), 1.0).x) * smoothstep(0.35, 0.6, big);
          float vein = max(v1, v2 * 0.6);
          return vec2(vein * 0.012 + crease * 0.012 + big * 0.02, 0.56 + (big - 0.5) * 0.5 + (crease - 0.5) * 0.3 - vein * 0.34);
        }
        if (uLayer == 16) { // masonry: dressed blocks in courses of uneven length, weathered joints, stains running down
          float rows = 7.0; vec2 p = uv + wob * 0.008; float r = floor(p.y * rows), cols = 4.0, x = p.x * cols + h1(vec2(mod(r, rows), 2.0)), c0 = floor(x); float seed = h1(vec2(mod(c0, cols), mod(r, rows) + 9.0));
          vec2 f = vec2(x - c0, fract(p.y * rows)); float cut = 0.5 + (seed - 0.5) * 0.5, two = step(0.45, h1(vec2(mod(c0, cols) + 3.0, mod(r, rows))));
          float dx = min(f.x, 1.0 - f.x); if (two > 0.5) { dx = min(dx, abs(f.x - cut)); seed = fract(seed + 0.37 * step(cut, f.x)); }
          float d = min(dx * rows / cols * 1.0, min(f.y, 1.0 - f.y)), fine = fbm(uv, vec2(34.0), 4), big = fbm(uv, vec2(4.0), 5), chip = (fbm(uv, vec2(17.0), 3) - 0.5) * 0.16;
          float face = smoothstep(0.025, 0.11, d + chip), run = fbm(uv, vec2(18.0, 1.0), 3), gone = step(0.955, seed);
          return vec2(face * (0.022 + seed * 0.012 - gone * 0.03) + fine * 0.012 + big * 0.012, mix(0.2 + fine * 0.12, 0.36 + seed * 0.24 + (fine - 0.5) * 0.35 + (big - 0.5) * 0.3, face) - (run - 0.45) * 0.24 - gone * 0.16);
        }
        float n = fbm(uv + wob * 0.05, vec2(13.0, 3.0), 5); vec3 c = cells(uv + wob * 0.1, vec2(9.0, 4.0), 1.0); // bark
        float plate = smoothstep(0.0, 0.24, c.x);
        return vec2(plate * 0.026 + n * 0.02, 0.26 + plate * 0.2 + (n - 0.5) * 0.6);
      }
      void main(){
        const float E = 1.0 / ${e6}.0;
        vec2 s = surface(vUv); vec2 d = (vec2(surface(vUv + vec2(E, 0.0)).x, surface(vUv + vec2(0.0, E)).x) - s.x) / E;
        gl_FragColor = vec4(clamp(d * 0.25, -0.5, 0.5) + 0.5, clamp(s.y, 0.0, 1.0), clamp(s.x * 11.0, 0.0, 1.0));
      }`}),n=new yu(new ah(2,2),t),r=new f_;n.frustumCulled=!1,t6.texture.generateMipmaps=!1,C3.forEach((i,a)=>{t.uniforms.uLayer.value=a,a===C3.length-1&&(t6.texture.generateMipmaps=!0),e.setRenderTarget(t6,a),e.render(n,r)}),e.setRenderTarget(null),n.geometry.dispose(),t.dispose()}(this.renderer),i6.moonDir.value.copy(this.sky.moonDir),this.scene.fog=new Eo(0,.02),this.village=function(e){let t=new vo,n=p(1897),r=[],i=[],a=[],o=(e,t)=>r.push({inverse:e.clone().invert(),box:t});t.add(function(){let e=new ah(260,330,130,165).rotateX(-Math.PI/2).translate(0,0,-90),t=e.attributes.position,n=e.attributes.uv,r=new Float32Array(t.count);for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getZ(e),o=pT(i,a),s=V.smoothstep(o,12,40),c=Math.sin(i*.21)*Math.cos(a*.17)+Math.sin(i*.09+a*.13);t.setY(e,-.04+s*(c*1.1+(o-12)*.05)),n.setXY(e,i,a),r[e]=V.smoothstep(o,2.4,6.5)*.9}e.setAttribute(`aMix`,new sc(r,1)),e.computeVertexNormals();let i=new yu(e,c6({lay:`ground`,kind:`grass`,color:aD,under:`mud`,underColor:iD}));return i.receiveShadow=!0,i}(),function(){let e=[],t=[],n=[],r=[],i=p(77);for(let a=0;a<=320;a++){let o=lT(a/320),s=a/320*oT,c=mD(s)+y(i,-.1,.1);for(let i=0;i<=12;i++){let l=i/12*2-1;if(t.push(o.pos.x+o.right.x*l*c,-.01*l*l-Math.abs(l)**6*.022,o.pos.z+o.right.z*l*c),n.push(l*c,s),e.push(V.smoothstep(c-Math.abs(l)*c,0,1)*1.15-.1),a<320&&i<12){let e=a*13+i,t=e+12+1;r.push(e,e+1,t,t,e+1,t+1)}}}let a=new Cc;a.setAttribute(`position`,new q(t,3)),a.setAttribute(`uv`,new q(n,2)),a.setAttribute(`aMix`,new q(e,1)),a.setIndex(r),a.computeVertexNormals();let o=new yu(a,c6({lay:`ground`,kind:`cobble`,color:oD,under:`mud`,underColor:iD}));return o.receiveShadow=!0,o}());let s={houseA:{h:9.4,dark:!1},houseB:{h:9,dark:!0},houseC:{h:4.3,dark:!0},inn:{h:8.6,dark:!1},stable:{h:6.6,dark:!0}},c={};for(let t of Object.keys(s)){let n=y8(e[t],{height:s[t].h,grime:.8,tint:rD,emissive:s[t].dark?e=>/Windows/.test(e)?[658708,1]:void 0:sD});c[t]={parts:n,at:[],box:pD(n)}}let l=(e,t,r,a)=>{let s=dT(t),{box:l,at:u}=c[e],d=r*(a+(l.max.z-l.min.z)/2),f=Math.atan2(-r*s.right.x,-r*s.right.z)+y(n,-.12,.12),p=E8(s.pos.x+s.right.x*d,-.05,s.pos.z+s.right.z*d,f,1,y(n,-.03,.03),y(n,-.04,.04));u.push(p),o(p,l.clone().expandByVector(new U(-.35,0,-.35))),e!==`stable`&&i.push(new U(0,l.max.y*(e===`houseC`?1:.72),l.max.z*.8).applyMatrix4(p))};l(`houseA`,.3,-1,5.6),l(`houseC`,.34,1,6),l(`houseB`,.62,1,5.8),l(`stable`,.7,-1,6.4),l(`houseA`,.95,1,6),l(`houseB`,1,-1,5.8),l(`inn`,1.32,1,9.5),l(`houseA`,1.36,-1,9),l(`houseB`,1.62,-1,9.5),l(`houseA`,1.68,1,9),l(`houseC`,1.86,-1,7.5),l(`houseB`,1.95,1,7),l(`houseA`,2.12,-1,8.5),l(`houseB`,3.12,-1,8),l(`houseC`,3.4,-1,7.5),l(`houseA`,3.72,1,8.5),l(`houseB`,3.85,-1,8);for(let e of Object.keys(c))t.add(x8(c[e].parts,c[e].at));{let n=y8(e.church,{height:24,grime:.7,kind:lD,tint:(e,t)=>t.multiply(new K(.5,.5,.56))}),r=dT(3.55),a=pD(n),s=E8(r.pos.x+r.right.x*15,0,r.pos.z+r.right.z*15,Math.atan2(-r.right.x,-r.right.z)+.35),c=b8(n);c.applyMatrix4(s),t.add(c),o(s,new hs(new U(a.min.x+1,0,a.min.z+1),new U(a.max.x-1,11,a.max.z-2))),i.push(new U(0,10,a.max.z*.4).applyMatrix4(s))}let u=(t,n)=>fD(e,t,n),d={gravestone:[],grave_A:[],grave_B:[],gravemarker_A:[],gravemarker_B:[]},f=Object.keys(d);for(let e=2.18;e<3.02;e+=.075)for(let t of[-1,1])for(let r=0;r<5;r++){if(n()<.16||t<0&&e<2.32)continue;let i=dT(e+y(n,-.015,.015)),a=t*(3.7+r*2.5+y(n,-.4,.4)),o=i.pos.x+i.right.x*a,s=i.pos.z+i.right.z*a;d[f[Math.floor(n()*f.length)]].push(E8(o,-.05,s,i.yaw+Math.PI+y(n,-.3,.3),y(n,.55,.8),y(n,-.16,.1),y(n,-.12,.12)))}for(let e of f)t.add(x8(u(e),d[e]));let m=(e,t,n=0,r=1,i=0)=>{let a=dT(e);return E8(a.pos.x+a.right.x*t,i,a.pos.z+a.right.z*t,a.yaw+n,r)},h=[m(2.45,15.5,-Math.PI/2,.75),m(2.62,-14.5,Math.PI/2,.8),m(2.95,16,-Math.PI/2,.7)];t.add(x8(u(`crypt`,{kind:lD,tint:(e,t)=>t.multiplyScalar(.55)}),h)),h.forEach(e=>o(e,new hs(new U(-2.6,0,-3.6),new U(2.6,6.5,3.6))));let g=[],_=[];for(let e=2.08;e<3.06;e+=.125)for(let t of[-1,1])(n()<.3?_:g).push(m(e,t*19.5,Math.PI/2,.9));t.add(x8(u(`fence`),g),x8(u(`fence_broken`),_)),t.add(x8(u(`arch`),[m(.12,0,0,1.7),m(2.06,0,0,1.6),m(3.06,0,0,1.6),m(4.12,0,0,1.9)])),t.add(x8(u(`coffin`),[m(2.3,3.3,.5,.65),m(2.72,-3.4,-.8,.65),m(1.55,5.6,1.2,.65),m(3.3,5,.3,.65)])),t.add(x8(u(`ribcage`,{kind:cD,crease:60}),[m(2.5,-2.9,.4,.6),m(3.62,-3.4,1.4,.6),m(4.5,3.6,2,.7)])),t.add(x8(u(`skull`,{kind:cD,crease:60}),Array.from({length:16},()=>m(y(n,2.2,4.9),b(n)*y(n,2.6,5),n()*6,y(n,.25,.4)))));let v=[],x=(e,t,n=4.3)=>{let r=m(e,t*n,t>0?-Math.PI/2:Math.PI/2,.95);v.push(r),a.push({pos:new U(0,2.02,.46).applyMatrix4(r),power:1})};[.22,.5,.82,1.12,1.9,2.2,2.55,2.85,3.2,3.5,3.8].forEach((e,t)=>x(e,t%2?1:-1)),t.add(x8(u(`post_lantern`,{emissive:()=>[0xffffff,0]}),v));let S=a.map(e=>({base:e.pos.clone().setY(e.pos.y-.13),size:[.16,.27],glow:.85})),C=[m(2.4,-3.2,1.4,.8),m(2.78,3.1,-1.4,.8),m(3.45,4.6,-1.5,.9)];t.add(x8(u(`shrine_candles`),C)),C.forEach(e=>a.push({pos:new U(0,1.8,0).applyMatrix4(e),power:.55}));let w=[];for(let[e,t]of[[1.25,-5.2],[1.42,5.4],[1.6,-5.4],[1.74,5],[4.2,-4.2],[4.2,4.2],[4.45,-4.6],[4.45,4.6],[4.7,-5],[4.7,5],[4.97,-5.4],[4.97,5.4],[5.2,-4.6],[5.2,4.6]])w.push(m(e,t));t.add(x8([{name:`bowl`,geometry:function(){let e=p(9),t=new TE(e),n=new ih([[.03,1.06],[.16,1.08],[.29,1.17],[.37,1.3],[.405,1.41],[.44,1.43],[.44,1.455],[.395,1.45],[.34,1.32],[.001,1.28]].map(([e,t])=>new H(e,t)),26),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e),a=Math.atan2(t,i),o=1+.014*Math.sin(a*9+n*21)+.009*Math.sin(a*17-n*33);r.setXYZ(e,t*o,n,i*o)}t.add(n,`metal`,3814706,40);for(let e=0;e<3;e++){let n=e*Math.PI*2/3,r=new fp([[.3,1.2],[.25,.85],[.2,.5],[.3,.16],[.42,.02],[.49,.05]].map(([e,t])=>new U(e,t,0)));t.add(new lh(r,16,.029,7).rotateY(n),`metal`,3485741,50),t.add(new sh(.035,8,6).translate(.37,1.2,0).rotateY(n),`metal`,wE,60)}t.add(new ch(.205,.016,6,24).rotateX(Math.PI/2).translate(0,.52,0),`metal`,wE,50);for(let n=0;n<16;n++){let n=e()*6.28,r=Math.sqrt(e())*.3;t.add(new rh(y(e,.05,.085),0).translate(Math.sin(n)*r,1.33+(.3-r)*.25,Math.cos(n)*r),`stone`,1709074,20)}return t.done()}(),material:c6({lay:`cut`,vertexColors:!0})}],w)),w.forEach(e=>a.push({pos:new U(0,1.55,0).applyMatrix4(e),power:1.5}));for(let e of w)S.push({base:new U(0,1.33,0).applyMatrix4(e),size:[.95,1.3]});t.add(function(e){let t=e.flatMap(e=>e.glow?[{...e,glass:0},{...e,glass:e.glow}]:[{...e,glass:0}]),n=new T_,r=new ah(1,1);n.setAttribute(`position`,r.attributes.position),n.setAttribute(`uv`,r.attributes.uv),n.setIndex(r.index),n.setAttribute(`aBase`,new ld(new Float32Array(t.flatMap(e=>[e.base.x,e.base.y,e.base.z,e.glass])),4)),n.setAttribute(`aSize`,new ld(new Float32Array(t.flatMap((e,t)=>[...e.size,t*7.31%19])),3)),n.instanceCount=t.length;let i=new yu(n,new _h({...vw,side:2,uniforms:{uTime:r6},vertexShader:`
      attribute vec4 aBase; attribute vec3 aSize; varying vec2 vUv; varying vec2 vSeed; varying float vFar;
      void main(){
        vUv = uv; vSeed = vec2(aSize.z, aBase.w);
        vec3 to = cameraPosition - aBase.xyz; vFar = length(to);
        vec3 side = normalize(vec3(to.z, 0.0, -to.x)), up = vec3(0.0, 1.0, 0.0), p = aBase.xyz;
        if (aBase.w > 0.0) { up = normalize(cross(to, side)); p += (side * position.x + up * position.y) * aBase.w + normalize(to) * 0.1 + vec3(0.0, aSize.y * 0.45, 0.0); }
        else p += side * position.x * aSize.x * 1.5 + up * (position.y + 0.42) * aSize.y * 1.35;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv; varying vec2 vSeed; varying float vFar; uniform float uTime;
      ${_w}
      void main(){
        float t = uTime, s = vSeed.x; float haze = exp(-vFar * 0.006);
        if (vSeed.y > 0.0) { float d = length(vUv - 0.5) * 2.0, g = pow(max(0.0, 1.0 - d), 2.2); gl_FragColor = vec4(vec3(1.5, 0.62, 0.17) * g * haze * (0.9 + 0.1 * sin(t * 11.0 + s)), 0.0); return; }
        float y = vUv.y, x = (vUv.x - 0.5) * 2.0;
        // The higher, the more the air tears at it.
        float pull = fbm2(vec2(x * 1.3 + s, y * 1.5 - t * 1.6)) - 0.5, lick = fbm2(vec2(x * 3.4 + s * 3.0, y * 2.3 - t * 2.7)) - 0.5;
        x += pull * y * 1.25 + sin(t * 2.3 + s) * 0.1 * y * y;
        float tall = 0.84 + 0.16 * sin(t * 5.1 + s * 5.0) * sin(t * 3.3 + s), k = y / tall;
        float wide = 0.56 * pow(max(k + 0.05, 0.0), 0.38) * pow(max(1.0 - k, 0.0), 0.72) + 0.02;
        float body = 1.0 - abs(x) / wide + lick * (0.5 + 1.9 * k);
        float a = smoothstep(0.0, 0.34, body) * smoothstep(0.0, 0.05, y), heat = clamp(body * (1.18 - k * 0.85), 0.0, 1.25);
        vec3 c = mix(vec3(0.75, 0.06, 0.01), vec3(2.3, 0.62, 0.07), smoothstep(0.05, 0.42, heat));
        c = mix(c, vec3(3.4, 1.85, 0.5), smoothstep(0.38, 0.8, heat)); c = mix(c, vec3(3.6, 2.9, 1.5), smoothstep(0.85, 1.15, heat));
        // A spark or two.
        vec2 q = vec2(vUv.x * 7.0 + sin(y * 6.0 + t * 1.7 + s) * 0.5, y * 5.0 - t * 2.6), id = floor(q); float h = h2(id + s);
        float spark = step(0.9, h) * smoothstep(0.13, 0.0, length(fract(q) - 0.5 - (h - 0.95) * 4.0)) * smoothstep(1.0, 0.5, y) * smoothstep(0.1, 0.35, y) * smoothstep(0.5, 0.3, abs(vUv.x - 0.5));
        gl_FragColor = vec4((c * a + vec3(3.5, 1.3, 0.25) * spark) * haze, a * 0.72);
      }`}));return i.frustumCulled=!1,i.renderOrder=11,i}(S));{let e=dT(1.5),n=new vo,r=new yu(function(){let e=p(5),t=new TE(e),n=(n,r,i,a,o,s,c)=>{let l=[],u=[],d=()=>y(e,-.014,.014),f=a*y(e,.94,1);for(let e=0;e<=3;e++){let t=n+(e/3-.5)*r;for(let[e,n]of[[s,i],[s+d(),i+f],[o,i+f+d()*.5],[o,i]])l.push(Math.sin(t)*e,n,Math.cos(t)*e)}for(let e=0;e<3;e++)for(let t=0;t<4;t++){let n=e*4+t,r=e*4+(t+1)%4;u.push(n,n+4,r,r,n+4,r+4)}u.push(0,1,2,0,2,3,12,14,13,12,15,14);let p=new Cc;p.setAttribute(`position`,new q(l,3)),p.setIndex(u),t.add(p,`stone`,c,24)};for(let t=0;t<4;t++)for(let r=0;r<15;r++)n((r+t%2*.5+y(e,-.06,.06))/15*Math.PI*2,Math.PI*2/15*.96,t*.235,.228,.98,1.19-t*.018+y(e,-.02,.02),7170662);for(let t=0;t<12;t++)n(t/12*Math.PI*2,Math.PI*2/12*.965,.94,.17,.92,1.28+y(e,-.02,.02),8091503);for(let e of[-1,1])t.plank(.15,2.45,.15,[e*1.08,2.05,0],[0,0,e*.01],CE),t.plank(.09,.75,.09,[e*.98,2.85,.34],[.8,0,0],CE),t.plank(.09,.75,.09,[e*.98,2.85,-.34],[-.8,0,0],CE);for(let n of[-1,1])for(let r=0;r<6;r++)for(let i=0;i<11;i++){if(e()<.05)continue;let a=.1+r*.19;t.plank(.235,.022,.3,[-1.27+i*.254+r%2*.1,3.48-a*.64+y(e,0,.012),n*a*.8],[n*(.68-.07),y(e,-.03,.03),0],e()<.3?4931639:4142124)}t.plank(2.8,.1,.1,[0,3.5,0],[0,0,0],CE),t.add(new ep(.075,.075,1.95,12).rotateZ(Math.PI/2).translate(0,2.25,0),`wood`,SE,45);for(let e=0;e<9;e++)t.add(new ch(.088,.016,6,14).rotateY(Math.PI/2).translate(-.14+e*.033,2.25,0),`cloth`,8021312,70);t.add(new ep(.015,.015,.72,7).translate(.02,1.86,.085),`cloth`,8021312,70),t.add(new ep(.02,.02,.3,8).rotateZ(Math.PI/2).translate(1.26,2.25,0),`metal`,wE,45),t.add(new ep(.02,.02,.34,8).translate(1.4,2.1,0),`metal`,wE,45),t.add(new ep(.026,.026,.2,8).rotateZ(Math.PI/2).translate(1.48,1.94,0),`wood`,SE,45),t.add(new ih([[.001,0],[.12,0],[.155,.27],[.14,.27],[.11,.03]].map(([e,t])=>new H(e,t)),14).translate(.02,1.16,.085),`wood`,SE,40);for(let e of[1.2,1.37])t.add(new ep(e>1.3?.156:.134,e>1.3?.152:.13,.028,16,1,!0).translate(.02,e,.085),`metal`,wE,40);return t.add(new ch(.15,.008,5,12,Math.PI).translate(.02,1.42,.085),`metal`,wE,60),t.done()}(),c6({lay:`cut`,vertexColors:!0,grime:.6}));r.castShadow=r.receiveShadow=!0,n.add(r,new yu(new Ef(1,20).rotateX(-Math.PI/2).translate(0,.7,0),new tu({color:131844}))),n.scale.setScalar(1.05),n.position.copy(e.pos).addScaledVector(e.right,-4.8),n.rotation.y=e.yaw+.4,t.add(n)}let T=[],E=[];for(let e=4.18;e<5.4;e+=.13)for(let t of[-1,1])T.push(m(e+.05,t*3.6,t>0?-Math.PI/2:Math.PI/2,y(n,.8,.95))),E.push(m(e,t*7.5,0,y(n,1.2,1.7)));t.add(x8(u(`post_skull`,{kind:uD,crease:60}),T),x8(u(`pillar`),E));let D=new U;t.add(function(e){let t=new vo,n=c6({lay:`cut`,vertexColors:!0,grime:.45}),r=new Map;for(let[t,n,i,a,o=1,s=0]of tD){let c=e(n,i,a,o);s&&c.multiply(new G().makeRotationX(s).setPosition(0,.34,-.4));let l=r.get(t);l?l.push(c):r.set(t,[c])}for(let[e,i]of r)t.add(x8([{name:e,geometry:eD[e](p(e.length*31+7)),material:n}],i));return t}((e,t,n,r)=>m(e,t,n,r)));let O=function(e,t){let n=new vo,r=p(613),i=[nD(r),nD(r),nD(r)],a=c6({kind:`grass`,color:0xffffff,cloth:!0,side:2}),o=new Ef(.05,5).scale(.62,1,1).rotateX(-Math.PI/2),s=o.attributes.position;for(let e=0;e<s.count;e++)s.setY(e,Math.abs(s.getX(e))*.5);o.computeVertexNormals();let c=c6({kind:`skin`,color:0xffffff,side:2}),l=d8(new rh(.1,1).scale(1.2,.65,1),`stone`,7038300,{crease:20}),u=c6({lay:`cut`,vertexColors:!0}),d=new K,f=(i,a,o,s,c,l,u)=>{let f=[],p=[];for(let n=0;n<o*6&&f.length<o;n++){let n=y(r,-24,24),i=s-r()*21.5,a=pT(n,i)-t(n,i);if(a<c||a>l||e(n,i))continue;let o=u(n,i,a);o&&(f.push(o[0]),p.push(o[1]))}let m=new _d(i,a,Math.max(1,f.length));m.count=f.length,f.forEach((e,t)=>{m.setMatrixAt(t,e),m.setColorAt(t,d.setHex(p[t]).multiplyScalar(y(r,.75,1.25)))}),m.receiveShadow=!0,m.computeBoundingSphere(),m.userData.z=s-10.75,n.add(m)},m=(e,t)=>Math.sin(e*.9+1.7)*Math.cos(t*.7)+Math.sin(e*.37-t*.51);for(let e=0;e<8;e++){let t=10-e*172/8;for(let e of i)f(e,a,190,t,.15,13,(e,t,n)=>m(e,t)+r()*1.4<.35-Math.min(.5,n*.1)?null:[E8(e,-.03,t,r()*6.28,y(r,.75,1.5)),r()<.35?7036984:4869162]);f(o,c,170,t,-2.4,9,(e,t)=>[E8(e,.012,t,r()*6.28,y(r,.6,1.3),y(r,-.25,.25),y(r,-.25,.25)),[4860950,5913884,3482392][Math.floor(r()*3)]]),f(l,u,70,t,-.5,10,(e,t)=>[E8(e,0,t,r()*6.28,y(r,.3,1.15)),0xffffff])}return n}((e,t)=>r.some(n=>n.box.containsPoint(D.set(e,1,t).applyMatrix4(n.inverse))),(e,t)=>mD(6-t));return t.add(O),t.add(function(e,t){let n=[11,23,42,58],r=[...n.map(e=>hD(e,!1)),...n.map(e=>hD(e,!0))],i=r.map(()=>[]),a=c6({kind:`bark`,color:3879472}),o=new U;for(let r=0;r<1500&&i.reduce((e,t)=>e+t.length,0)<230;r++){let a=y(e,-75,75),s=y(e,-160,14),c=pT(a,s);c<8.5||c<21&&e()<.72||s<-62&&s>-92&&c<21||t.some(e=>e.box.distanceToPoint(o.set(a,1,s).applyMatrix4(e.inverse))<2)||i[r%n.length+(c<24?n.length:0)].push(E8(a,0,s,e()*6.28,y(e,.8,1.7),y(e,-.08,.08),y(e,-.08,.08)))}let s=new vo;return r.forEach((e,t)=>{i[t].length&&s.add(x8([{name:`tree`,geometry:e,material:a}],i[t]))}),s}(n,r)),{root:t,verge:O,blockers:r,perches:i,fires:a,castle:function(e,t){let n=y8(e.castle,{height:46,fog:!1,wear:0,kind:lD});for(let e of n){let t=e.geometry.attributes.uv;for(let e=0;e<t.array.length;e++)t.array[e]*=.3}let r=pD(n),i=b8(n);i.position.set(0,7,-190-r.max.z),i.traverse(e=>{e.castShadow=e.receiveShadow=!1}),t.add(i);let a=new yu(new ep(60,68,11,34,4).translate(0,1.7,0),c6({kind:`mud`,color:2762276,scale:.2,fog:!1}));a.position.set(0,0,i.position.z);let o=a.geometry.attributes.position,s=p(4);for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e),r=o.getZ(e),i=e=>Math.sin(t*1.7+n*2.3+r*1.1+e)*2.2;n<7&&o.setXYZ(e,t+i(0),n+i(2)*.3,r+i(4))}a.geometry.computeVertexNormals(),t.add(a);let c=new vo;c.add(b8(y8(e.arch,{height:9.5,tint:(e,t)=>t.multiplyScalar(.6)})));let l=c6({kind:`metal`,color:1841692}),u=[-3,-2,-1,0,1,2,3].map(e=>new ep(.1,.1,7.6-Math.abs(e)*.55,9).translate(e*.85,3.6-Math.abs(e)*.27,0));for(let e of[1.2,3,4.8])u.push(new wf(5.8,.2,.16).translate(0,e,0));c.add(new yu(b3(u),l));let d=new yu(new ah(6.4,7.4).translate(0,3.7,-.6),new tu({color:328195}));c.add(d),c.position.set(0,-.2,-160),t.add(c),i.updateMatrixWorld(!0);let f=new b1,m=[],h=r.max.x-r.min.x;for(let e=0;e<90&&m.length<26;e++){f.set(new U(r.min.x+h*s(),12+s()*34,-170),new U(0,0,-1));let e=f.intersectObject(i,!0)[0];e?.face&&Math.abs(e.face.normal.z)>.6&&m.push(E8(e.point.x,e.point.y,e.point.z+.08,0,y(s,.8,1.2)))}let g=new _d(function(){let e=e=>{let t=new Ep;return t.moveTo(-.17,-.75),t.lineTo(.17,-.75),t.lineTo(.17,.25),t.quadraticCurveTo(.16,.5,0,.66),t.quadraticCurveTo(-.16,.5,-.17,.25),t.closePath(),new oh(t,6).translate(e,0,0)};return b3([e(-.22),e(.22),new Ef(.11,12).translate(0,.78,0)])}(),new tu({color:new K(2.4,.75,.2),fog:!1}),Math.max(1,m.length));m.forEach((e,t)=>g.setMatrixAt(t,e)),g.count=m.length,g.frustumCulled=!1,t.add(g);let _=[...n.map(e=>e.material),a.material];return{middle:new U(0,i.position.y+r.max.y/2,i.position.z),setMood(e){for(let t of _)t.emissive.copy(e),t.emissiveIntensity=.2,t.color.set(t===a.material?4866623:9275536)}}}(e,t)}}(t),this.moon.castShadow=!0,this.moon.shadow.mapSize.set(2048,2048),Object.assign(this.moon.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:90}),this.moon.shadow.bias=-6e-4,this.moon.shadow.normalBias=.03,this.scene.add(this.village.root,this.sky.mesh,this.moon,this.moon.target,this.ambient);for(let e=0;e<gD;e++){let e=new b_(0xff8a3a,0,13,1.6);this.lamps.push(e),this.scene.add(e)}let n=n9();for(let e=0;e<26;e++){let e=new xl(new sl({map:n,transparent:!0,depthWrite:!1,opacity:.16,fog:!1}));e.scale.set(y(this.rng,9,17),y(this.rng,2.4,4.6),1),e.userData={a:this.rng()*6.28,d:y(this.rng,6,30),v:y(this.rng,.1,.4),y:y(this.rng,.2,1.3)},this.mist.push(e),this.scene.add(e)}this.rain=this.buildRain(),this.scene.add(this.rain),this.setMood(0)}setMood(e){let t=this.mood=bE[e];this.sky.apply(t);let n=this.scene.fog;n.color.copy(t.fog),n.density=t.density,this.moon.color.copy(t.moon),this.moon.intensity=t.moonlight,this.ambient.color.copy(t.horizon).lerp(new K(0xffffff),.35),this.ambient.groundColor.copy(t.fog),this.ambient.intensity=t.ambient,this.screen.uniforms.uExposure.value=t.exposure,i6.horizon.value.copy(t.horizon),i6.wet.value=t.storm?1:.12,this.village.castle.setMood(t.horizon);for(let e of this.mist)e.material.color.copy(t.fog).multiplyScalar(1.7),e.material.opacity=.05+t.density*4;this.rain.visible=t.storm,this.bolt=0,this.nextBolt=2.5}resize(e,t){this.screen.resize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}update(e,t){r6.value+=e;let n=r6.value;this.sky.mesh.position.copy(this.camera.position),this.moon.target.position.copy(t),this.moon.position.copy(t).addScaledVector(this.sky.moonDir,45);let r=this.village.fires.map(e=>({f:e,d:e.pos.distanceToSquared(t)+(e.pos.z>t.z+3?90:0)})).sort((e,t)=>e.d-t.d);this.lamps.forEach((e,t)=>{let{f:i,d:a}=r[t];e.position.copy(i.pos);let o=.85+.15*Math.sin(n*11+i.pos.x*9)+.1*Math.sin(n*23+i.pos.z);e.intensity=26*i.power*o*V.clamp(2.2-Math.sqrt(a)/16,0,1)});for(let e of this.village.verge.children)e.visible=t.z-e.userData.z<50;for(let n of this.mist){let r=n.userData;r.a+=r.v*e/r.d,n.position.set(t.x+Math.sin(r.a)*r.d,r.y,t.z-6+Math.cos(r.a)*r.d)}this.mood.storm&&(this.nextBolt-=e,this.nextBolt<=0&&(this.bolt=1,this.nextBolt=y(this.rng,3.5,7.5),this.onThunder?.()),this.rain.position.set(this.camera.position.x,-(n*17%10),this.camera.position.z)),this.bolt=Math.max(0,this.bolt-e*2.4);let i=this.bolt>0?this.bolt*(.6+.4*Math.sign(Math.sin(n*60))):0;this.sky.bolt=i,this.moon.intensity=this.mood.moonlight+i*5}render(e=0){this.screen.render(this.scene,this.camera,e)}configure(e,t){this.screen.configure(e,t);let{shadow:n,soft:r}=this.screen.level,i=this.moon.shadow;i.radius=t?0:r,i.mapSize.x!==n&&(i.mapSize.set(n,n),i.map?.dispose(),i.map=null)}buildRain(){return function(e){let t=[],n=[],r=[];e.forEach(([e,i,a],o)=>{let s=.006+.005*(o*.618%1),c=.55+.35*(o*.377%1),l=o*4;t.push(e-s,i,a,e+s,i,a,e-s+.04,i+c,a,e+s+.04,i+c,a),n.push(-1,0,1,0,-1,1,1,1),r.push(l,l+1,l+2,l+1,l+3,l+2)});let i=new Cc;i.setAttribute(`position`,new q(t,3)),i.setAttribute(`aEdge`,new q(n,2)),i.setIndex(r);let a=new yu(i,new _h({...vw,side:2,vertexShader:`attribute vec2 aEdge; varying vec2 vE; varying float vD; void main(){ vE = aEdge; vec4 p = modelViewMatrix * vec4(position, 1.0); vD = -p.z; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec2 vE; varying float vD; void main(){ float a = (1.0 - vE.x * vE.x) * smoothstep(0.0, 0.25, vE.y) * smoothstep(1.0, 0.6, vE.y) * smoothstep(0.6, 2.5, vD) * 0.34; gl_FragColor = vec4(vec3(0.36, 0.44, 0.6) * a, a * 0.5); }`}));return a.frustumCulled=!1,a.renderOrder=12,a}(Array.from({length:1100},()=>[y(this.rng,-16,16),y(this.rng,0,20),y(this.rng,-22,6)]))}},vD=document.querySelector(`#view`),yD=new xT;(async function(){let e=function(){try{return ow(localStorage.getItem(rw))}catch{return iw()}}(),t=()=>{(function(e){Q=hC[e]})(e.lang??(e=>/^pt\b/i.test(e)?`pt`:`en`)(navigator.language)),yD.translate()};t(),yD.loading(0);let n=new xe,[r]=await Promise.all([h8(e=>yD.loading(e*.9)),n.load(),document.fonts.load(`40px "Jersey 10"`),document.fonts.load(`40px "Pirata One"`)]),i=new _D(vD,r),a=()=>i.resize(innerWidth,innerHeight);i.configure(e.quality,e.retro),addEventListener(`resize`,a),a();let o=new iE(i,r,n,yD,e);n.volumes(e.sfx,e.music),o.warmUp();let s=()=>document.pointerLockElement===vD,c=async(e=4)=>{if(!s())try{await vD.requestPointerLock()}catch{e>0&&o.inAction&&setTimeout(()=>void c(e-1),450)}};document.addEventListener(`pointerlockchange`,()=>{!s()&&o.inAction&&g()});let l=new Set,u=()=>{let t=e.binds,n=e=>+!!l.has(e);o.steer={side:n(t.right)-n(t.left),ahead:n(t.forward)-n(t.back)},o.focusing=l.has(t.aim)},d=t=>{let n=gC.find(n=>e.binds[n]===t);return n?(t.startsWith(`Wheel`)||(l.add(t),u()),n===`fire`?o.fire():n===`reload`?o.reload():n===`dodge`?o.dodge():n===`next`?o.cycleWeapon(1):n===`previous`?o.cycleWeapon(-1):n===`fps`?(e.fps=!e.fps,sw(e)):n.startsWith(`weapon`)&&o.selectWeapon(Number(n.at(-1))-1),!0):!1},f=e=>{l.delete(e)&&u()},p=()=>{i.configure(e.quality,e.retro),n.volumes(e.sfx,e.music),yD.keys(e.binds),sw(e)},m=n=>yD.options(e,p,()=>{t(),yD.keys(e.binds),o.translate(),sw(e)},n),h=()=>{l.clear(),u(),yD.keys(e.binds),o.toMenu();let t=()=>yD.records(e,{back:r,clear:()=>{e.board=[],e.rounds.fill(0),sw(e),t()}}),r=()=>yD.menu(e,{play:()=>{n.resume(),c(),o.newHunt()},records:t,options:()=>m(r),controls:()=>yD.controls(e,p,r),help:()=>yD.help(e.binds,r)});r()},g=()=>{if(!o.inAction)return;l.clear(),u(),o.paused=!0,n.pause(!0),document.body.classList.remove(`playing`),document.exitPointerLock();let t=()=>yD.pause({resume:()=>{yD.hide(),o.paused=!1,document.body.classList.add(`playing`),n.pause(!1),c()},options:()=>m(t),controls:()=>yD.controls(e,p,t),quit:()=>{n.pause(!1),h()}});t()};o.onRest=()=>document.exitPointerLock(),o.onAction=()=>void c(),o.onMenu=h,addEventListener(`mousemove`,e=>{o.inAction&&o.look(e.movementX,e.movementY)}),addEventListener(`mousedown`,e=>{n.resume(),o.inAction&&(s()||c(0),d(`Mouse${e.button}`)&&e.preventDefault())}),addEventListener(`mouseup`,e=>{e.button>2&&e.preventDefault(),f(`Mouse${e.button}`)}),addEventListener(`contextmenu`,e=>e.preventDefault());let _=0;addEventListener(`wheel`,e=>{let t=e.deltaY||e.deltaX;!o.inAction||Math.abs(t)<4||e.timeStamp-_<180||(_=e.timeStamp,d(t>0?`WheelDown`:`WheelUp`))},{passive:!0}),addEventListener(`keydown`,e=>{if(!o.inAction)return;if(e.code===`Escape`){g();return}if(e.metaKey||e.ctrlKey)return;let t=vC(e.code);(e.repeat?l.has(t):d(t))&&e.preventDefault()}),addEventListener(`keyup`,e=>f(vC(e.code))),addEventListener(`blur`,g),document.addEventListener(`visibilitychange`,()=>{document.hidden?(g(),n.suspend()):v&&n.resume()});let v=!1;yD.enter(()=>{v=!0,n.resume(),h()});let y=new gT,b=performance.now();i.renderer.setAnimationLoop(t=>{y.tick((t-b)/1e3),yD.fps(e.fps,y.fps);let n=Math.min(.05,Math.max(0,(t-b)/1e3));b=t,o.update(n),i.render(n)})})().catch(e=>{console.error(e),yD.failure(e instanceof Error?e.message:String(e))});