// Golfed for tie-break size; see REPORT.md.
import{readdirSync as rd,readFileSync as rf,mkdirSync as mk,writeFileSync as wf}
from'node:fs';
const ab=Math.abs,mn=Math.min,mx=Math.max,lg=Math.log,ep=Math.exp,I8=Int8Array,F6=Float64Array,I3=Int32Array,U8=Uint8Array;
import{join}
from'node:path';
const U=0,F=1,E=2;
const NEG=-1e9;
function zP(tx){const ln=tx.trim().split('\n');
const[W,H]=ln[0].split(' ').map(Number);
const cl=(l)=>(l.trim()==='0'?[]:l.trim().split(/\s+/).map(Number));
return{W,H,rows:ln.slice(1,1+H).map(cl),cols:ln.slice(1+H,1+H+W).map(cl)};
}
function zL(cs,cl,ot,za){const L=cs.length,k=cl.length;
const{zv,zw,zx,zy}=za;
zv[0]=0;
zw[0]=0;
for(let i=0;i<L;i++){zv[i+1]=zv[i]+(cs[i]===E?1:0);zw[i+1]=zw[i]+(cs[i]===F?1:0);}const ne=(a,b)=>zv[b]-zv[a]===0;
const nf=(a,b)=>zw[b]-zw[a]===0;
const W1=L+1,W2=L+2;
for(let i=0;i<=L;i++)zx[i]=nf(0,i)?1:0;
for(let j=1;j<=k;j++){const len=cl[j-1],bs=j*W1,pv=(j-1)*W1;for(let i=1;i<=L;i++){let ok=zx[bs+i-1]===1&&cs[i-1]!==F;const s=i-len;if(!ok&&s>=0&&ne(s,i)){if(j===1)ok=zx[s]===1;else ok=s>=1&&cs[s-1]!==F&&zx[pv+s-1]===1;}zx[bs+i]=ok?1:0;}}if(zx[k*W1+L]!==1)return false;
for(let i=0;i<=L;i++)zy[k*W2+i]=nf(i,L)?1:0;
for(let j=k-1;j>=0;j--){const len=cl[j],bs=j*W2,nx=(j+1)*W2;for(let i=L-1;i>=0;i--){let ok=cs[i]!==F&&zy[bs+i+1]===1;const e=i+len;if(!ok&&e<=L&&ne(i,e)){if(j===k-1)ok=zy[k*W2+e]===1;else ok=e<L&&cs[e]!==F&&zy[nx+e+1]===1;}zy[bs+i]=ok?1:0;}}const zz=za.zz,zA=za.zA;
zz.fill(0);
zA.fill(0);
for(let c=0;c<L;c++){if(cs[c]===F)continue;for(let j=0;j<=k;j++){if(zx[j*W1+c]===1&&zy[j*W2+c+1]===1){zz[c]=1;break;}}}for(let j=0;j<k;j++){const len=cl[j];for(let s=0;s+len<=L;s++){if(!ne(s,s+len))continue;const left=j===0?zx[s]===1:s>=1&&cs[s-1]!==F&&zx[j*W1+s-1]===1;if(!left)continue;const e=s+len;const right=j===k-1?zy[k*W2+e]===1:e<L&&cs[e]!==F&&zy[(j+1)*W2+e+1]===1;if(!right)continue;zA[s]++;zA[e]--;}}let ru=0;
for(let c=0;c<L;c++){ru+=zA[c];const f=ru>0,e=zz[c]===1;if(!f&&!e)return false;ot[c]=f&&e?U:f?F:E;}return true;
}
function zS(mL,mK){return{zv:new I3(mL+1),zw:new I3(mL+1),zx:new U8((mK+1)*(mL+1)),zy:new U8((mK+1)*(mL+2)),zz:new U8(mL),zA:new I3(mL+1),};
}
function zR(p,grid,ctx,dr=-1,dc=-1){const{W,H}=p,{za,zc,zd,ze,zf}=ctx;
const zg=ctx.zg,zh=ctx.zh;
zg.fill(0);
zh.fill(0);
if(dr<0){zg.fill(1);zh.fill(1);}else{zg[dr]=1;zh[dc]=1;}for(let more=true;more;){more=false;for(let y=0;y<H;y++){if(!zg[y])continue;zg[y]=0;let unk=0;for(let x=0;x<W;x++){zc[x]=grid[y*W+x];if(zc[x]===U)unk++;}if(unk===0)continue;if(++ctx.zs>ctx.zt)return'K';if(!zL(zc,p.rows[y],zd,za))return'C';for(let x=0;x<W;x++){if(zd[x]!==zc[x]){grid[y*W+x]=zd[x];zh[x]=1;more=true;}}}for(let x=0;x<W;x++){if(!zh[x])continue;zh[x]=0;let unk=0;for(let y=0;y<H;y++){ze[y]=grid[y*W+x];if(ze[y]===U)unk++;}if(unk===0)continue;if(++ctx.zs>ctx.zt)return'K';if(!zL(ze,p.cols[x],zf,za))return'C';for(let y=0;y<H;y++){if(zf[y]!==ze[y]){grid[y*W+x]=zf[y];zg[y]=1;more=true;}}}}for(let i=0;i<grid.length;i++)if(grid[i]===U)return'K';
return zV(p,grid)?'S':'C';
}
function zV(p,grid){const{W,H}=p;
const sm=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
for(let y=0;y<H;y++)if(!sm(zC(grid,y*W,W),p.rows[y]))return false;
for(let x=0;x<W;x++){const cs=[];for(let y=0;y<H;y++)cs.push(grid[y*W+x]);if(!sm(zC(cs,0,H),p.cols[x]))return false;}return true;
}
function zC(cs,off,n){const ot=[];
let ru=0;
for(let i=0;i<n;i++){if(cs[off+i]===F)ru++;else if(ru>0){ot.push(ru);ru=0;}}if(ru>0)ot.push(ru);
return ot;
}
function zB(p,grid,ctx){const{W,H}=p;
let r=zR(p,grid,ctx);
if(r!=='K')return r;
for(let moved=true;moved;){moved=false;for(let cell=0;cell<grid.length;cell++){if(grid[cell]!==U)continue;const gA=grid.slice();gA[cell]=F;const a=zR(p,gA,ctx,(cell/p.W)|0,cell%p.W);if(a==='S'){grid.set(gA);return'S';}const gB=grid.slice();gB[cell]=E;const b=zR(p,gB,ctx,(cell/p.W)|0,cell%p.W);if(b==='S'&&a==='C'){grid.set(gB);return'S';}if(a==='C'&&b==='C')return'C';if(ctx.zs>ctx.zt)return'K';if(a==='C'){grid.set(gB);moved=true;continue;}if(b==='C'){grid.set(gA);moved=true;continue;}let ch=false;for(let i=0;i<grid.length;i++){if(grid[i]===U&&gA[i]!==U&&gA[i]===gB[i]){grid[i]=gA[i];ch=true;}}if(ch){moved=true;const r2=zR(p,grid,ctx);if(r2!=='K')return r2;}}}return'K';
}
function zM(cl,lm,kn,zb){const L=lm.length,k=cl.length;
const{zB,zC,zw,zx,zy,zK}=zb;
for(let c=0;c<L;c++){if(kn[c]===F){zB[c]=NEG;zC[c]=0;}else if(kn[c]===E){zB[c]=0;zC[c]=NEG;}else{zB[c]=0;zC[c]=lm[c];}}zw[0]=0;
for(let c=0;c<L;c++)zw[c+1]=zw[c]+zC[c];
const bw=(s,e)=>zw[e]-zw[s];
const le=(a,b)=>{if(a<=NEG/2)return b;if(b<=NEG/2)return a;const m=a>b?a:b;return m+lg(ep(a-m)+ep(b-m));};
const W1=L+1,W2=L+2;
zx.fill(NEG);
zx[0]=0;
for(let i=1;i<=L;i++)zx[i]=zx[i-1]+zB[i-1];
for(let j=1;j<=k;j++){const len=cl[j-1],bs=j*W1,pv=(j-1)*W1;for(let i=1;i<=L;i++){let v=zx[bs+i-1]+zB[i-1];const s=i-len;if(s>=0){let t;if(j===1)t=zx[s]+bw(s,i);else if(s>=1)t=zx[pv+s-1]+zB[s-1]+bw(s,i);else t=NEG;v=le(v,t);}zx[bs+i]=v;}}zy.fill(NEG);
zy[k*W2+L]=0;
for(let i=L-1;i>=0;i--)zy[k*W2+i]=zy[k*W2+i+1]+zB[i];
for(let j=k-1;j>=0;j--){const len=cl[j],bs=j*W2,nx=(j+1)*W2;for(let i=L-1;i>=0;i--){let v=zy[bs+i+1]+zB[i];const e=i+len;if(e<=L){let t;if(j===k-1)t=zy[k*W2+e]+bw(i,e);else if(e<L)t=zy[nx+e+1]+zB[e]+bw(i,e);else t=NEG;v=le(v,t);}zy[bs+i]=v;}}for(let c=0;c<L;c++){if(kn[c]!==U){zK[c]=0;continue;}let lE=NEG,lF=NEG;for(let j=0;j<=k;j++){const a=zx[j*W1+c],b=zy[j*W2+c+1];if(a>NEG/2&&b>NEG/2)lE=le(lE,a+b);}for(let j=0;j<k;j++){const len=cl[j];for(let s=mx(0,c-len+1);s<=mn(c,L-len);s++){const e=s+len;let pe,sf;if(j===0)pe=zx[s];else{if(s<1)continue;const a=zx[j*W1+s-1];if(a<=NEG/2)continue;pe=a+zB[s-1];}if(j===k-1)sf=zy[k*W2+e];else{if(e>=L)continue;const b=zy[(j+1)*W2+e+1];if(b<=NEG/2)continue;sf=b+zB[e];}if(pe<=NEG/2||sf<=NEG/2)continue;lF=le(lF,pe+bw(s,e)+sf);}}zK[c]=(lF-lE)-lm[c];}return zK;
}
function zW(mL,mK){return{zB:new F6(mL),zC:new F6(mL),zw:new F6(mL+1),zx:new F6((mK+1)*(mL+1)),zy:new F6((mK+1)*(mL+2)),zK:new F6(mL),};
}
function zE(p,grid,sw,ctx){const{W,H}=p;
const{zi,zj,zk,zl,zm,zn,zb,zE:bel}=ctx;
zi.fill(0);
zj.fill(0);
for(let s=0;s<sw;s++){for(let y=0;y<H;y++){for(let x=0;x<W;x++){zk[x]=zj[y*W+x];zm[x]=grid[y*W+x];}const m=zM(p.rows[y],zk,zm,zb);for(let x=0;x<W;x++)zi[y*W+x]=m[x];ctx.zs+=10;if(ctx.zs>ctx.zt)return bel;}for(let x=0;x<W;x++){for(let y=0;y<H;y++){zl[y]=zi[y*W+x];zn[y]=grid[y*W+x];}const m=zM(p.cols[x],zl,zn,zb);for(let y=0;y<H;y++)zj[y*W+x]=m[y];ctx.zs+=10;if(ctx.zs>ctx.zt)return bel;}}for(let i=0;i<bel.length;i++)bel[i]=zi[i]+zj[i];
return bel;
}
function zN(p,grid,ctx){const{W,H}=p;
const{zk,zl,zm,zn,zb,zp}=ctx;
zp.fill(0);
for(let y=0;y<H;y++){for(let x=0;x<W;x++){zk[x]=0;zm[x]=grid[y*W+x];}const m=zM(p.rows[y],zk,zm,zb);for(let x=0;x<W;x++)ctx.zq[y*W+x]=m[x];ctx.zs+=2;}for(let x=0;x<W;x++){for(let y=0;y<H;y++){zl[y]=0;zn[y]=grid[y*W+x];}const m=zM(p.cols[x],zl,zn,zb);for(let y=0;y<H;y++)ctx.zr[y*W+x]=m[y];ctx.zs+=2;}for(let i=0;i<zp.length;i++){const r=ctx.zq[i],c=ctx.zr[i];if(r===0||c===0){zp[i]=0;continue;}if((r>0)!==(c>0)){zp[i]=0;continue;}const m=mn(ab(r),ab(c));zp[i]=r>0?m:-m;}return zp;
}
function zD(p,grid,ctx,ps,cp){let{sw,th,gp,mr}=ps;
let rn=0,rs=0;
let pu=-1,sr=0;
for(;;){rn++;if(cp)cp.push(grid.slice());const st=zR(p,grid,ctx);{const un=zU(grid);if(pu>=0&&un<pu){if(pu-un<40&&un>300){sr++;if(sr>=2)return'T';}else sr=0;}else if(un>=pu&&pu>=0)sr=0;pu=un;}if(st==='C'){if(cp&&cp.length>=2&&rs<3){rs++;grid.set(cp[cp.length-2]);cp.length=cp.length-2;th+=1.5;continue;}return'C';}if(st!=='K')return st;const md=ps.md||'zb';const bel=md==='zN'?zN(p,grid,ctx):zE(p,grid,sw,ctx);if(ctx.zs>ctx.zt)return'P';const t=th;const cd=[];for(let i=0;i<grid.length;i++){if(grid[i]===U&&ab(bel[i])>t)cd.push([ab(bel[i]),bel[i],i]);}cd.sort((a,b)=>b[0]-a[0]);if(cd.length===0)return'T';let fixed=0;for(let gi=0;gi<cd.length;gi+=gp){const grp=cd.slice(gi,gi+gp);const s1=grid.slice();for(const[,b,i]of grp)grid[i]=b>0?F:E;const r=zR(p,grid,ctx);if(r==='S')return'S';if(r==='C'){grid.set(s1);for(const[,b,i]of grp){if(grid[i]!==U)continue;const s2=grid.slice();grid[i]=b>0?F:E;const r2=zR(p,grid,ctx,(i/p.W)|0,i%p.W);if(r2==='S')return'S';if(r2==='C'){grid.set(s2);}else fixed++;}}else fixed+=grp.length;if(ctx.zs>ctx.zt)return'P';}if(fixed===0)return'T';if(rn>=mr)return'P';}}
function zF(p,grid,ctx,mN){const sn=ctx.zu;
let ex=true;
function dfs(g,dp,order,op,ch){ctx.zu++;if(ctx.zu-sn>mN||ctx.zs>ctx.zt){ex=false;return null;}const r=zR(p,g,ctx,ch<0?-1:(ch/p.W)|0,ch<0?-1:ch%p.W);if(r==='S')return g;if(r==='C')return null;if(!order||op>=order.length){order=[];for(let i=0;i<g.length;i++)if(g[i]===U)order.push([0,1,i]);op=0;if(order.length===0)return null;}let cell=-1,val=F;while(op<order.length){const[,b,i]=order[op++];if(g[i]===U){cell=i;val=b>=0?F:E;break;}}if(cell<0)return null;for(const v of[val,val===F?E:F]){const g2=g.slice();g2[cell]=v;const s=dfs(g2,dp+1,order,op,cell);if(s)return s;if(ctx.zu-sn>mN||ctx.zs>ctx.zt){ex=false;return null;}}return null;}const b0=zE(p,grid,8,ctx);
const o0=[];
for(let i=0;i<grid.length;i++)if(grid[i]===U)o0.push([ab(b0[i]),b0[i],i]);
o0.sort((a,b)=>b[0]-a[0]);
const sol=dfs(grid,0,o0,0,-1);
if(sol)return{status:'S',grid:sol};
return{status:ex?'U':'G'};
}
const DEC_A={sw:15,th:2.0,gp:25,mr:25}
;
const DEC_B={sw:8,th:3.0,gp:10,mr:25}
;
const DEC_W={sw:8,th:2.0,gp:25,mr:25,md:'zN'}
;
const NODES_DFS=4000;
function zJ(p,grid,ctx,mN){const unk=zU(grid);
if(unk===0)return{status:'T',grid};
if(unk<=120){const pr=zB(p,grid,ctx);if(pr==='S')return{status:'S',grid};if(pr==='C')return{status:'U',grid};}const f=zF(p,grid,ctx,mN);
return f.status==='S'?{status:'S',grid:f.grid}:{status:f.status,grid};
}
function zY(p,ctx){const{W,H}=p;
const tryDec=(ps,zu,useCheckpoints)=>{const grid=new I8(W*H);const st=zD(p,grid,ctx,ps,useCheckpoints?[]:null);if(st==='S')return{grid,solved:true};if(st==='T'){const f=zJ(p,grid,ctx,zu);if(f.status==='S')return{grid:f.grid,solved:true};return{grid,solved:false};}return{grid,solved:false};};
const tryWitnessDfs=()=>{if(ctx.zs>ctx.zt)return null;const grid=new I8(W*H);const st=zD(p,grid,ctx,DEC_W,null);if(st==='S')return grid;const pr=zR(p,grid,ctx);if(pr==='S')return grid;if(pr==='C')return null;const f=zF(p,grid,ctx,NODES_DFS);return f.status==='S'?f.grid:null;};
const gA=tryDec(DEC_A,8000,true);
if(gA.solved)return gA.grid;
const w=tryWitnessDfs();
if(w)return w;
const gB=tryDec(DEC_B,3000,false);
if(gB.solved)return gB.grid;
return gB.grid;
}
function zU(grid){let n=0;
for(let i=0;i<grid.length;i++)if(grid[i]===U)n++;
return n;
}
function zX(p){const mL=mx(p.W,p.H);
let mK=0;
for(const c of[...p.rows,...p.cols])if(c.length>mK)mK=c.length;
return{za:zS(mL,mK),zb:zW(mL,mK),zc:new I8(p.W),zd:new I8(p.W),ze:new I8(p.H),zf:new I8(p.H),zg:new U8(p.H),zh:new U8(p.W),zi:new F6(p.W*p.H),zj:new F6(p.W*p.H),zk:new F6(p.W),zl:new F6(p.H),zm:new I8(p.W),zn:new I8(p.H),zE:new F6(p.W*p.H),zp:new F6(p.W*p.H),zq:new F6(p.W*p.H),zr:new F6(p.W*p.H),zs:0,zt:4000000,zu:0,};
}
const IN=process.env.MAKEFUN_INPUT_DIR??'/input';
const OUT=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let gb=2000000;
function zG(p,grid){const ot=[];
for(let y=0;y<p.H;y++){let row='';for(let x=0;x<p.W;x++)row+=grid[y*p.W+x]===F?'#':'.';ot.push(row);}return ot.join('\n')+'\n';
}
for(const id of rd(IN).sort()){const p=zP(rf(join(IN,id,'puzzle.txt'),'utf8'));
const ctx=zX(p);
ctx.zt=mx(20000,mn(250000,gb));
const grid=zY(p,ctx);
gb-=ctx.zs;
mk(join(OUT,id),{recursive:true});
wf(join(OUT,id,'solution.txt'),zG(p,grid));
}
