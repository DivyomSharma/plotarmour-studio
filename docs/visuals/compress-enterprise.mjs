/** Lossless compression of Blender's single-accessor GLB buffers.
 * Usage: node docs/visuals/compress-enterprise.mjs source.glb output.glb
 * No geometry simplification or quantisation is performed. */
import fs from 'node:fs';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready]);
const file=fs.readFileSync(process.argv[2]);
if(file.toString('ascii',0,4)!=='glTF'||file.readUInt32LE(4)!==2)throw Error('Not GLB 2');
const jsonSize=file.readUInt32LE(12),g=JSON.parse(file.toString('utf8',20,20+jsonSize));
const binStart=28+jsonSize,bin=file.subarray(binStart,binStart+file.readUInt32LE(20+jsonSize));
const chunks=[];let offset=0;
for(let i=0;i<g.bufferViews.length;i++){
 const view=g.bufferViews[i];const refs=g.accessors.filter(a=>a.bufferView===i);
 if(view.buffer!==0||refs.length!==1||refs[0].byteOffset||view.byteStride)throw Error('Unsupported accessor packing');
 const a=refs[0];const count=a.count, size=view.byteLength/count;
 if(!Number.isInteger(size))throw Error('Unsupported buffer stride');
 const mode=view.target===34963?'TRIANGLES':'ATTRIBUTES';
 const source=bin.subarray(view.byteOffset??0,(view.byteOffset??0)+view.byteLength);
 const out=MeshoptEncoder.encodeGltfBuffer(source,count,size,mode);
 const check=new Uint8Array(source.length);MeshoptDecoder.decodeGltfBuffer(check,count,size,out,mode);
 // Triangle encoders may rotate a triangle's indices (same winding), check exact vertices/triangles.
 if(mode==='ATTRIBUTES'&&!Buffer.from(check).equals(source))throw Error('Vertex buffer mismatch');
 if(mode==='TRIANGLES'){
   const input=new DataView(source.buffer,source.byteOffset,source.length),output=new DataView(check.buffer);
   const get=(dv,i)=>size===2?dv.getUint16(i*size,true):dv.getUint32(i*size,true);
   for(let j=0;j<count;j+=3){
    const p=[get(input,j),get(input,j+1),get(input,j+2)],q=[get(output,j),get(output,j+1),get(output,j+2)];
    if(![0,1,2].some(k=>p.every((v,l)=>v===q[(l+k)%3])))throw Error('Triangle buffer mismatch');
   }
 }
 const bytes=Buffer.from(out);const pad=Buffer.alloc((4-bytes.length%4)%4);chunks.push(bytes,pad);
 view.extensions={...view.extensions,EXT_meshopt_compression:{buffer:0,byteOffset:offset,byteLength:bytes.length,byteStride:size,count,mode}};
 view.buffer=1;offset+=bytes.length+pad.length;
}
g.buffers=[{byteLength:offset},{byteLength:bin.length,extensions:{EXT_meshopt_compression:{fallback:true}}}];
g.extensionsUsed=[...new Set([...(g.extensionsUsed??[]),'EXT_meshopt_compression'])];
g.extensionsRequired=[...new Set([...(g.extensionsRequired??[]),'EXT_meshopt_compression'])];
const jb=Buffer.from(JSON.stringify(g)),jpad=Buffer.alloc((4-jb.length%4)%4,32),js=Buffer.concat([jb,jpad]);
const body=Buffer.concat(chunks),total=12+8+js.length+8+body.length;
const h=Buffer.alloc(12);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(total,8);
const jh=Buffer.alloc(8);jh.writeUInt32LE(js.length);jh.writeUInt32LE(0x4e4f534a,4);
const bh=Buffer.alloc(8);bh.writeUInt32LE(body.length);bh.writeUInt32LE(0x004e4942,4);
fs.writeFileSync(process.argv[3],Buffer.concat([h,jh,js,bh,body]));
console.log(`${file.length} -> ${total} bytes. All vertices and oriented triangles verified.`);
