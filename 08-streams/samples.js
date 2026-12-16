const fs=require('node:fs/promises');
const path=require('node:path');
module.exports=async function(dir){
 await fs.mkdir(dir,{recursive:true});
 for(const [name,f] of [['tone-a.wav',440],['tone-b.wav',523]]) {
  const size=16000*4*2, b=Buffer.alloc(44+size);
  b.write('RIFF');b.writeUInt32LE(36+size,4);b.write('WAVEfmt ',8);
  b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);
  b.writeUInt32LE(16000,24);b.writeUInt32LE(32000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);
  b.write('data',36);b.writeUInt32LE(size,40);
  for(let i=0;i<size/2;i++) b.writeInt16LE(Math.round(1800*Math.sin(2*Math.PI*f*i/16000)*Math.min(1,i/400,(size/2-i)/400)),44+2*i);
  await fs.writeFile(path.join(dir,name),b);
 }
};
