// MP3をつくる係（画面を止めないよう別に動かす）
importScripts('lame.js');
let enc,ch,out=[];
const i16=f=>{const o=new Int16Array(f.length);for(let i=0;i<f.length;i++){const v=Math.max(-1,Math.min(1,f[i]));o[i]=v<0?v*32768:v*32767}return o};
const keep=b=>{if(b.length)out.push(new Uint8Array(b))};
onmessage=({data:d})=>{
 try{
  if(d.start){ch=d.ch;out=[];enc=new lamejs.Mp3Encoder(ch,d.rate,ch>1?192:128);return postMessage({ok:1})}
  if(d.pcm){const p=d.pcm.map(i16),N=1152;for(let i=0;i<p[0].length;i+=N)keep(ch>1?enc.encodeBuffer(p[0].subarray(i,i+N),p[1].subarray(i,i+N)):enc.encodeBuffer(p[0].subarray(i,i+N)));return postMessage({ok:1})}
  keep(enc.flush());const blob=new Blob(out,{type:'audio/mpeg'});out=[];postMessage({blob});
 }catch(e){postMessage({err:String(e)})}
};
