import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let G,$;
const $V='#VALUE!',$N='#NUM!',$T='TRUE',$F='FALSE',$D='#DIV/0!',$A='#N/A';
const J=c=>({e:c}),K=v=>v&&v.e,N=/^ *([+-]?(\d*\.?\d+)([eE][+-]?\d+)?) *(%?) *$/;
const nt=v=>v+0===v,st=v=>v+''===v,bt=v=>typeof v=='boolean';
const Y=v=>nt(v)?v:v==null?0:K(v)?v:bt(v)?+v:(v=v.match(N))?v[4]=='%'?+v[1]/100:+v[1]:J($V);
const X=v=>st(v)?v:v==null?'':K(v)?v:bt(v)?(v?$T:$F):+v.toPrecision(15)+'';
const B=v=>bt(v)?v:K(v)?v:v==null?false:nt(v)?v!=0:(v=v.toUpperCase())==$T?true:v==$F?false:J($V);
const k=v=>nt(v)?0:st(v)?1:2;
const Q=(a,b)=>{a??=nt(b)?0:st(b)?'':false;b??=nt(a)?0:st(a)?'':false;let d=k(a)-k(b);if(d)return d<0?-1:1;return st(a)?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0};
const g=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const L=q=>{let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const A2=(a,f)=>{let o=[];for(let n of a){let q=g(n),v;if(q){for(v of L(q)){if(K(v))return v;if(nt(v))o.push(v)}}else{if(K(v=Y(e(n))))return v;o.push(v)}}return f(o)};
const U=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x==null||K(x)||k(x)!=k(v))continue;let o=Q(x,v);if(o==0&&!t)return i;if(t){if(t==1?o<=0:o>=0)f=i;else break}}return f};
const W=v=>K(v)?v:Math.trunc(v),Z=x=>isFinite(x)?x:J($N);
const _=(a,l,h)=>a.length<l||a.length>h;
const wn=a=>W(Y(e(a)));
const vr=a=>{let v=e(a[0]);if(K(v))return v;if(v==null)return J($A);let q=g(a[1]);if(!q)return J($V);return[v,q]};
function P(s){let t=[],a,i=0;T.lastIndex=0;while(a=T.exec(s))t.push([...a]);const o=v=>t[i]?.[5]===v,pr=o=>o&&[2,3,3,4,4,5,1,1,1]['&+-*/^=<>'.indexOf(o[0])],q=()=>{let e=t[i++];if(e[1])return[0,+e[1]];if(e[2])return[0,e[2].slice(1,-1).replace(/""/g,'"')];if(e[3]){let[p,h]=e[3].replace(/\$/g,'').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return h?[2,Math.min(p[0],h[0]),Math.min(p[1],h[1]),Math.max(p[0],h[0]),Math.max(p[1],h[1])]:[1,p[0],p[1]]}if(e[4]){let w=e[4].toUpperCase(),a=[];if(!o('('))return w==$T?[0,true]:w==$F?[0,false]:[3,w];for(i++;!o(')');o(',')&&i++)a.push(p(0));i++;return[6,w,a]}return(e=p(0),i++,e)},U2=()=>{if(o('-')||o('+'))return[4,t[i++][5],U2()];let a=q();for(;o('%');i++)a=[5,a];return a},p=m=>{let a=U2(),r;while((r=pr(t[i]?.[5]))>=m)a=[7,t[i++][5],a,p(r+1)];return a};return p(0)}
function h(a,l){if(_(a,1,2))return J($V);let t=X(e(a[0]));if(K(t))return t;let n=a.length==2?wn(a[1]):1;if(K(n))return n;if(n<0)return J($V);return l?t.slice(0,n):n==0?'':t.slice(-n)}
function j(a,k){if(_(a,1,1))return J($V);let n=Y(e(a[0]));if(K(n))return n;n=Math.floor(n);if(n<61||n>2958465)return J($N);let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const F={SUM:a=>A2(a,s=>Z(s.reduce((x,y)=>x+y,0))),AVERAGE:a=>A2(a,s=>s.length?Z(s.reduce((x,y)=>x+y,0)/s.length):J($D)),MIN:a=>A2(a,s=>s.length?Math.min(...s):0),MAX:a=>A2(a,s=>s.length?Math.max(...s):0),COUNT:a=>{let n=0;for(let x of a){let q=g(x);if(q){for(let v of L(q))if(nt(v))n++}else{let v=e(x);if(nt(v))n++;else if(bt(v)||(st(v)&&!K(Y(v))))n++}}return n},IF:a=>{if(_(a,2,3))return J($V);let c=B(e(a[0]));if(K(c))return c;return c?e(a[1]):a.length==3?e(a[2]):false},VLOOKUP:a=>{if(_(a,3,4))return J($V);let z=vr(a);if(K(z))return z;let[v,q]=z;let c=wn(a[2]);if(K(c))return c;let p=a.length==4?B(e(a[3])):true;if(K(p))return p;if(c<1)return J($V);if(c>q[2]-q[0]+1)return J('#REF!');let k=U(v,L([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return J($A);return G(q[0]+c-1,q[1]+k)},INDEX:a=>{if(_(a,2,3))return J($V);let q=g(a[0]);if(!q)return J($V);let r=wn(a[1]);if(K(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(K(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return J($V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return J('#REF!');return G(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(_(a,2,3))return J($V);let z=vr(a);if(K(z))return z;let[v,q]=z;let t=1;if(a.length==3){t=wn(a[2]);if(K(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return J($A);let k=U(v,L(q),t);return k<0?J($A):k+1},CONCAT:a=>{let s='';for(let x of a){let q=g(x);for(let v of q?L(q):[e(x)]){let t=X(v);if(K(t))return t;s+=t}}return s},LEFT:a=>h(a,1),RIGHT:a=>h(a,0),LEN:a=>{if(_(a,1,1))return J($V);let t=X(e(a[0]));return K(t)?t:t.length},DATE:a=>{if(_(a,3,3))return J($V);let p=a.map(wn);for(let v of p)if(K(v))return v;let[y,n,d,s]=p;if(y<1900||y>9999)return J($N);return(s=Date.UTC(y,n-1,d)/864e5+25569)>=61&&s<=2958465?s:J($N)},YEAR:a=>j(a,0),MONTH:a=>j(a,1),DAY:a=>j(a,2)};
function e(n){let k=n[0];if(k<2)return k?G(n[1],n[2]):n[1];if(k==2)return J($V);if(k==3)return J('#NAME?');if(k==4)return n[1]=='+'?e(n[2]):K($=Y(e(n[2])))?$:$==0?0:-$;if(k==5)return K($=Y(e(n[1])))?$:$/100;if(k==6){let z=F[n[1]];return z?z(n[2]):J('#NAME?')}return y(n[1],e(n[2]),e(n[3]))}
function y(o,a,b){let s,t;if(o=='&')return K(s=X(a))?s:K(t=X(b))?t:s+t;if('=<> < > <= >='.includes(o)){if(K(a))return a;if(K(b))return b;let r=Q(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}let x=Y(a);if(K(x))return x;let v=Y(b);if(K(v))return v;if(o=='/')return v==0?J($D):Z(x/v);if(o=='^'){if(x==0)return v==0?J($N):v<0?J($D):0;return($=x**v)!=$?J($N):Z($)}return Z({'+':x+v,'-':x-v,'*':x*v}[o])}
function m(n,s,q){let k=n[0];if(k==1)s.push(n);else if(k==2)q.push(n);else if(k==7)m(n[2],s,q),m(n[3],s,q);else if(k>3&&k<6)m(n[k==4?2:1],s,q);else if(k==6)n[2].forEach(a=>m(a,s,q))}
const f=v=>K(v)?v.e:bt(v)?(v?$T:$F):st(v)?'"'+v+'"':v+'';
function C(t){let M=new Map(),o=[];for(let l of t.split('\n'))if(l){let[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),x={c,r:n,k:r};if(s[0]=='='){x.a=P(s.slice(1));x.f=1;o.push(x)}else x.v=s[0]=="'"?s.slice(1):s==$T?true:s==$F?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(n*32+c,x)}
let F2=[...M.values()].filter(x=>x.f),d=new Map();
for(let x of F2){let s=[],q=[];m(x.a,s,q);d.set(x,F2.filter(y=>s.some(n=>n[1]==y.c&&n[2]==y.r)||q.some(r=>y.c>=r[1]&&y.c<=r[3]&&y.r>=r[2]&&y.r<=r[4])))}
let Ci=new Set();
for(let x of F2){let s=new Set(),q=d.get(x).slice();while(q.length){let v=q.pop();if(v==x){Ci.add(x);break}if(!s.has(v)){s.add(v);q.push(...d.get(v))}}}
G=(c,r)=>{let x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Ci.has(x))return J('#CIRC!');if(x.v===undefined)x.v=e(x.a)??0;return x.v};
return o.map(x=>x.k+'\t'+f(G(x.c,x.r))+'\n').join('')}
for(let id of fs.readdirSync(I).sort()){let o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',C(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
