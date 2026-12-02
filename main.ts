import fs from"fs";
let M=Math,e=process.env,I=e.MAKEFUN_INPUT_DIR??"/input",O=e.MAKEFUN_OUTPUT_DIR??"/output";
let VE={e:"#VALUE!"},DE={e:"#DIV/0!"},RE={e:"#REF!"},NE={e:"#NAME?"},AE={e:"#N/A"},UE={e:"#NUM!"},CE={e:"#CIRC!"},ie=v=>v&&v.e;
let TR=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z_]\w*)|([<>=]+|[-+*/^&%(),]))/g,
K=s=>s.charCodeAt(0)-64,co=s=>[K(s),+s.slice(1)],
tk=s=>[...s.matchAll(TR)].map(m=>[m[1]?0:m[2]?1:m[3]?2:m[4]?3:4,m[1]?+m[1]:m[2]?m[2].slice(1,-1):m[3]?m[3].replace(/\$/g,""):m[4]||m[5]]);
let ps=s=>{let T=tk(s);let i=0;let io=v=>T[i]?.[1]==v&&T[i][0]==4,P={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
let ex=p=>{let a=pr();while(io("%")){i++;a=[4,a];}while(T[i]&&P[T[i][1]]>=p){let o=T[i++][1];a=[6,o,a,ex(P[o]+1)];}return a;},
pr=()=>{let t=T[i++];if(!t)throw 0;if(t[0]<2)return[0,t[1]];if(t[1]=="-"||t[1]=="+")return[3,t[1],pr()];if(t[0]==2){let p=t[1].split(":"),a=co(p[0]),b=co(p[1]||p[0]);return[1,a[0],a[1],b[0],b[1]];}if(t[0]==3){if(io("(")){i++;let G=[];if(!io(")"))do{G.push(ex(1));}while(io(",")&&i++);if(!io(")"))throw 0;i++;return[5,t[1],G];}if(t[1]=="TRUE"||t[1]=="FALSE")return[0,t[1]=="TRUE"];return[2,t[1]];}if(t[1]=="("){let e=ex(1);if(!io(")"))throw 0;i++;return e;}throw 0;};
return ex(1);};
let NR=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
cf=c=>c[0]=="'"?c.slice(1):c=="TRUE"?true:c=="FALSE"?false:c.trim()&&+c==+c?+c:c;
let sh=C=>{let at={};
for(let[c,r,s]of C){let a=s[0]=="="?ps(s.slice(1)):null;at[r*32+c]={c,r,a,v:a?null:cf(s)};}
let FL=Object.values(at).filter(x=>x.a),nm=(n,o)=>{let k=n[0];if(k==1){for(let g of FL)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g);}else if(k==5)for(let a of n[2])nm(a,o);else for(let a of[n[2],n[3]])a&&nm(a,o);};
for(let x of FL)x.d=[],nm(x.a,x.d);
let rch=(v,t,s)=>v.d.some(w=>w===t||!s.includes(w)&&s.push(w)&&rch(w,t,s));
for(let f of FL)if(rch(f,f,[]))f.a=null,f.v=CE;
let fin=x=>isFinite(x)?x:UE,
cv=(c,r)=>{let x=at[r*32+c];return!x?null:!x.a?x.v:x.v??(x.v=ev(x.a)??0);},
toN=v=>typeof v=="number"?v:v===null?0:ie(v)?v:typeof v=="boolean"?v?1:0:(m=>m?+m[1]/100**!!m[2]:VE)(NR.exec(v)),
toT=v=>typeof v=="string"?v:v===null?"":ie(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":""+(+v.toPrecision(15)),
toB=v=>typeof v=="boolean"?v:ie(v)?v:v===null?false:typeof v=="number"?v!==0:v=="TRUE"?true:v=="FALSE"?false:VE,
rk=v=>v===null?3:ie(v)?4:"numberstringboolean".indexOf(typeof v)/6,
nl=(a,b)=>a===null?typeof b=="number"?0:typeof b=="string"?"":false:a,
od=(a,b)=>{a=nl(a,b);b=nl(b,a);let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;},
cs=q=>{let o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;},
ns=A=>{let o=[];for(let a of A)for(let v of a[0]==1?cs(a):[tn(a)]){if(ie(v))return v;if(typeof v=="number")o.push(v);}return o;},
lk=(v,L,t)=>{let f=-1;for(let[k,x]of L.entries()){if(rk(x)!=rk(v))continue;let o=od(x,v);if(o==0&&t==0)return k;if(t&&t*o>0)break;if(t)f=k;}return f;},
tn=a=>toN(ev(a)),wn=a=>{let v=tn(a);return ie(v)?v:~~v;},
sd=(A,l)=>{if(A.length-1>>1)return VE;let t=toT(ev(A[0]));if(ie(t))return t;let n=A.length==2?wn(A[1]):1;if(ie(n))return n;if(n<0)return VE;return l?t.slice(0,n):n==0?"":t.slice(-n);},
pt=(A,k)=>{if(A.length-1)return VE;let n=tn(A[0]);if(ie(n))return n;n=M.floor(n);return n<61||n>2958465?UE:new Date(864e5*(n-25569)).toISOString().split(/[-T]/)[k]*1;},
rg=a=>a[0]==1?a:0,
ag=(A,k)=>{let x=ns(A);if(ie(x))return x;if(k<2){let s=x.reduce((a,b)=>a+b,0);return k?x.length?fin(s/x.length):DE:fin(s);}return x.length?(k==2?M.min(...x):M.max(...x)):0;},
FN={
SUM:A=>ag(A,0),AVERAGE:A=>ag(A,1),MIN:A=>ag(A,2),MAX:A=>ag(A,3),
COUNT:A=>{let n=0;for(let a of A)for(let v of a[0]==1?cs(a):[ev(a)])n+=typeof v=="number"||a[0]!=1&&(typeof v=="boolean"||typeof v=="string"&&NR.test(v));return n;},
IF:A=>{if(A.length-2>>1)return VE;let c=toB(ev(A[0]));return ie(c)?c:c?ev(A[1]):A.length==3?ev(A[2]):false;},
VLOOKUP:A=>{if(A.length-3>>1)return VE;let v=ev(A[0]);if(ie(v))return v;if(v===null)return AE;let q=rg(A[1]);if(!q)return VE;let c=wn(A[2]);if(ie(c))return c;let ap=A.length==4?toB(ev(A[3])):true;if(ie(ap))return ap;if(c<1)return VE;if(c>q[3]-q[1]+1)return RE;let k=lk(v,cs([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?AE:cv(q[1]+c-1,q[2]+k);},
INDEX:A=>{if(A.length-2>>1)return VE;let q=rg(A[0]);if(!q)return VE;let r=wn(A[1]),c=1;if(ie(r))return r;if(A.length==3){c=wn(A[2]);if(ie(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;return cv(q[1]+c-1,q[2]+r-1);},
MATCH:A=>{if(A.length-2>>1)return VE;let v=ev(A[0]);if(ie(v))return v;if(v===null)return AE;let q=rg(A[1]);if(!q)return VE;let t=1;if(A.length==3){t=wn(A[2]);if(ie(t))return t;t=M.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return AE;let k=lk(v,cs(q),t);return k<0?AE:k+1;},
CONCAT:A=>{let s="";for(let a of A)for(let v of a[0]==1?cs(a):[ev(a)]){let t=toT(v);if(ie(t))return t;s+=t;}return s;},
LEFT:A=>sd(A,1),RIGHT:A=>sd(A,0),
LEN:A=>{if(A.length-1)return VE;let t=toT(ev(A[0]));return ie(t)?t:t.length;},
DATE:A=>{if(A.length-3)return VE;let p=A.map(wn);let e=p.find(ie);if(e)return e;if(p[0]<1900||p[0]>9999)return UE;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:UE;},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)},
ev=n=>{switch(n[0]){
case 0:return n[1];
case 1:return n[1]==n[3]&&n[2]==n[4]?cv(n[1],n[2]):VE;
case 2:return NE;
case 3:{let v=ev(n[2]);if(n[1]=="+")return v;let x=toN(v);return ie(x)?x:-x||0;}
case 4:{let x=tn(n[1]);return ie(x)?x:x/100;}
case 5:return FN[n[1]]?.(n[2])??NE;
case 6:{let a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op=="&"){let s=toT(a);if(ie(s))return s;let t=toT(b);return ie(t)?t:s+t;}
if("^*/+-".includes(op)){let x=toN(a);if(ie(x))return x;let y=toN(b);if(ie(y))return y;
if(op!="/"&&op!="^")return fin(op=="+"?x+y:op=="-"?x-y:x*y);
if(op=="/")return y==0?DE:fin(x/y);
if(x==0)return y==0?UE:y<0?DE:0;
return fin(M.pow(x,y));}
if(ie(a))return a;if(ie(b))return b;let o=od(a,b);return{"=":o==0,"<>":o!=0,"<":o<0,">":o>0,"<=":o<=0,">=":o>=0}[op];}}};
return cv;};
let fv=v=>ie(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?'"'+v+'"':""+v;
for(let id of fs.readdirSync(I)){let C=[];for(let l of fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){if(!l)continue;let p=l.split("\t");C.push([K(p[0]),+p[0].slice(1),p[1],p[0]]);}let s=sh(C);fs.mkdirSync(O+"/"+id,{recursive:true});fs.writeFileSync(O+"/"+id+"/values.txt",C.map(x=>x[2][0]=="="?x[3]+"\t"+fv(s(x[0],x[1]))+"\n":"").join(""));}
