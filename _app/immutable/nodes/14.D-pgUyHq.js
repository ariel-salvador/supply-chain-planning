import{s as Oe,d as m,i as c,a as _e,b as $,c as f,h as Ae,e as F,f as fe,g as ne,j as h,k as N,l as ke,m as Fe,o as Ne,n as He,p as Ue,q as ie,r as Re,t as Ge,u as De}from"../chunks/scheduler.DUZ7NkH-.js";import{S as Ie,i as Pe,d as H,t as b,a as _,c as ue,m as U,b as R,e as G,g as ce}from"../chunks/index.6mO2oaJE.js";import{D as je,C as se}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.C0ZUm9Yy.js";import{w as xe}from"../chunks/entry.DwrSTu0u.js";import{e as Qe,s as We,Q as de,p as Be,a as Ce,r as Se,C as Ke}from"../chunks/inferColumnTypes.DKBMlAX_.js";import{h as ae}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Ve}from"../chunks/stores.DlSVcnTw.js";import{Q as he}from"../chunks/getCompletedData.2JoRfRcI.js";import{B as Je}from"../chunks/BarChart.CLUCeM-B.js";import{B as ye}from"../chunks/BigValue.BsQ2QEFq.js";import{p as ze}from"../chunks/profile.BW8tN6E9.js";function Xe(u){let r,s=d.title+"",t;return{c(){r=N("h1"),t=De(s),this.h()},l(i){r=F(i,"H1",{class:!0});var o=Re(r);t=Ge(o,s),o.forEach(m),this.h()},h(){$(r,"class","title")},m(i,o){c(i,r,o),_e(r,t)},p:ie,d(i){i&&m(r)}}}function Ye(u){return{c(){this.h()},l(r){this.h()},h(){document.title="Evidence"},m:ie,p:ie,d:ie}}function Ze(u){let r,s,t,i,o;return document.title=r=d.title,{c(){s=h(),t=N("meta"),i=h(),o=N("meta"),this.h()},l(a){s=f(a),t=F(a,"META",{property:!0,content:!0}),i=f(a),o=F(a,"META",{name:!0,content:!0}),this.h()},h(){var a,n;$(t,"property","og:title"),$(t,"content",((a=d.og)==null?void 0:a.title)??d.title),$(o,"name","twitter:title"),$(o,"content",((n=d.og)==null?void 0:n.title)??d.title)},m(a,n){c(a,s,n),c(a,t,n),c(a,i,n),c(a,o,n)},p(a,n){n&0&&r!==(r=d.title)&&(document.title=r)},d(a){a&&(m(s),m(t),m(i),m(o))}}}function et(u){var o,a;let r,s,t=(d.description||((o=d.og)==null?void 0:o.description))&&tt(),i=((a=d.og)==null?void 0:a.image)&&rt();return{c(){t&&t.c(),r=h(),i&&i.c(),s=fe()},l(n){t&&t.l(n),r=f(n),i&&i.l(n),s=fe()},m(n,g){t&&t.m(n,g),c(n,r,g),i&&i.m(n,g),c(n,s,g)},p(n,g){var k,M;(d.description||(k=d.og)!=null&&k.description)&&t.p(n,g),(M=d.og)!=null&&M.image&&i.p(n,g)},d(n){n&&(m(r),m(s)),t&&t.d(n),i&&i.d(n)}}}function tt(u){let r,s,t,i,o;return{c(){r=N("meta"),s=h(),t=N("meta"),i=h(),o=N("meta"),this.h()},l(a){r=F(a,"META",{name:!0,content:!0}),s=f(a),t=F(a,"META",{property:!0,content:!0}),i=f(a),o=F(a,"META",{name:!0,content:!0}),this.h()},h(){var a,n,g;$(r,"name","description"),$(r,"content",d.description??((a=d.og)==null?void 0:a.description)),$(t,"property","og:description"),$(t,"content",((n=d.og)==null?void 0:n.description)??d.description),$(o,"name","twitter:description"),$(o,"content",((g=d.og)==null?void 0:g.description)??d.description)},m(a,n){c(a,r,n),c(a,s,n),c(a,t,n),c(a,i,n),c(a,o,n)},p:ie,d(a){a&&(m(r),m(s),m(t),m(i),m(o))}}}function rt(u){let r,s,t;return{c(){r=N("meta"),s=h(),t=N("meta"),this.h()},l(i){r=F(i,"META",{property:!0,content:!0}),s=f(i),t=F(i,"META",{name:!0,content:!0}),this.h()},h(){var i,o;$(r,"property","og:image"),$(r,"content",Ce((i=d.og)==null?void 0:i.image)),$(t,"name","twitter:image"),$(t,"content",Ce((o=d.og)==null?void 0:o.image))},m(i,o){c(i,r,o),c(i,s,o),c(i,t,o)},p:ie,d(i){i&&(m(r),m(s),m(t))}}}function Ee(u){let r,s;return r=new he({props:{queryID:"lines",queryResult:u[0]}}),{c(){G(r.$$.fragment)},l(t){R(r.$$.fragment,t)},m(t,i){U(r,t,i),s=!0},p(t,i){const o={};i[0]&1&&(o.queryResult=t[0]),r.$set(o)},i(t){s||(_(r.$$.fragment,t),s=!0)},o(t){b(r.$$.fragment,t),s=!1},d(t){H(r,t)}}}function qe(u){let r,s;return r=new he({props:{queryID:"by_material",queryResult:u[1]}}),{c(){G(r.$$.fragment)},l(t){R(r.$$.fragment,t)},m(t,i){U(r,t,i),s=!0},p(t,i){const o={};i[0]&2&&(o.queryResult=t[1]),r.$set(o)},i(t){s||(_(r.$$.fragment,t),s=!0)},o(t){b(r.$$.fragment,t),s=!1},d(t){H(r,t)}}}function Me(u){let r,s;return r=new he({props:{queryID:"outage",queryResult:u[2]}}),{c(){G(r.$$.fragment)},l(t){R(r.$$.fragment,t)},m(t,i){U(r,t,i),s=!0},p(t,i){const o={};i[0]&4&&(o.queryResult=t[2]),r.$set(o)},i(t){s||(_(r.$$.fragment,t),s=!0)},o(t){b(r.$$.fragment,t),s=!1},d(t){H(r,t)}}}function Te(u){let r,s;return r=new he({props:{queryID:"outage_total",queryResult:u[3]}}),{c(){G(r.$$.fragment)},l(t){R(r.$$.fragment,t)},m(t,i){U(r,t,i),s=!0},p(t,i){const o={};i[0]&8&&(o.queryResult=t[3]),r.$set(o)},i(t){s||(_(r.$$.fragment,t),s=!0)},o(t){b(r.$$.fragment,t),s=!1},d(t){H(r,t)}}}function at(u){let r,s,t,i,o,a,n,g,k,M,L,T,y,I;return r=new se({props:{id:"order_ref",title:"PO"}}),t=new se({props:{id:"supplier",title:"Supplier"}}),o=new se({props:{id:"date_order",title:"Ordered",fmt:"d mmm yyyy"}}),n=new se({props:{id:"qty_received",title:"kg",fmt:"num0"}}),k=new se({props:{id:"price_unit",title:"Paid $/kg",fmt:"$0.000"}}),L=new se({props:{id:"preferred_price",title:"Mill's last $/kg",fmt:"$0.000"}}),y=new se({props:{id:"premium_usd",title:"Premium",fmt:"usd0"}}),{c(){G(r.$$.fragment),s=h(),G(t.$$.fragment),i=h(),G(o.$$.fragment),a=h(),G(n.$$.fragment),g=h(),G(k.$$.fragment),M=h(),G(L.$$.fragment),T=h(),G(y.$$.fragment)},l(l){R(r.$$.fragment,l),s=f(l),R(t.$$.fragment,l),i=f(l),R(o.$$.fragment,l),a=f(l),R(n.$$.fragment,l),g=f(l),R(k.$$.fragment,l),M=f(l),R(L.$$.fragment,l),T=f(l),R(y.$$.fragment,l)},m(l,v){U(r,l,v),c(l,s,v),U(t,l,v),c(l,i,v),U(o,l,v),c(l,a,v),U(n,l,v),c(l,g,v),U(k,l,v),c(l,M,v),U(L,l,v),c(l,T,v),U(y,l,v),I=!0},p:ie,i(l){I||(_(r.$$.fragment,l),_(t.$$.fragment,l),_(o.$$.fragment,l),_(n.$$.fragment,l),_(k.$$.fragment,l),_(L.$$.fragment,l),_(y.$$.fragment,l),I=!0)},o(l){b(r.$$.fragment,l),b(t.$$.fragment,l),b(o.$$.fragment,l),b(n.$$.fragment,l),b(k.$$.fragment,l),b(L.$$.fragment,l),b(y.$$.fragment,l),I=!1},d(l){l&&(m(s),m(i),m(a),m(g),m(M),m(T)),H(r,l),H(t,l),H(o,l),H(n,l),H(k,l),H(L,l),H(y,l)}}}function st(u){let r,s,t,i,o,a,n,g,k,M,L="Detail behind Materials planning: purchase price variance = (price paid − standard cost) × quantity received. Standards are set each January from December's market prices, so variance shows how markets moved during the year.",T,y,I='<a href="#which-materials-drive-the-variance">Which materials drive the variance?</a>',l,v,le="Diagnostic · by year · glucose follows the corn index; nitrogen chemicals the fertilizer producer price index",j,O,V,P,oe='<a href="#what-did-the-august-2025-glucose-outage-cost">What did the August 2025 glucose outage cost?</a>',ee,D,J="Diagnostic · the backup's price against what the preferred mill was charging at the time",z,x,te,Q,W,A,X,B,re,K,w="Against the yearly standard the emergency buys even look favorable, because corn had fallen below the January standard; the premium over the mill's price is the real cost.",pe,Y=typeof d<"u"&&d.title&&d.hide_title!==!0&&Xe();function Le(e,p){return typeof d<"u"&&d.title?Ze:Ye}let me=Le()(u),Z=typeof d=="object"&&et(),C=u[0]&&Ee(u),S=u[1]&&qe(u),E=u[2]&&Me(u),q=u[3]&&Te(u);return O=new Je({props:{data:u[1],x:"year",y:"ppv_usd",series:"material",type:"stacked",sort:"false",yFmt:"usd0k",colorPalette:["#236aa4","#e8590c","#45a1bf","#8dacbf","#9aa5b1","#c9d6e3"],title:"Price variance by material group and year"}}),x=new ye({props:{data:u[3],value:"premium_usd",title:"Premium paid to the backup",fmt:"usd0k"}}),Q=new ye({props:{data:u[3],value:"ppv_usd",title:"Variance vs standard",fmt:"usd0k"}}),A=new ye({props:{data:u[3],value:"kg",title:"Glucose bought in the outage (kg)",fmt:"num0"}}),B=new je({props:{data:u[2],$$slots:{default:[at]},$$scope:{ctx:u}}}),{c(){Y&&Y.c(),r=h(),me.c(),s=N("meta"),t=N("meta"),Z&&Z.c(),i=fe(),o=h(),C&&C.c(),a=h(),S&&S.c(),n=h(),E&&E.c(),g=h(),q&&q.c(),k=h(),M=N("small"),M.textContent=L,T=h(),y=N("h2"),y.innerHTML=I,l=h(),v=N("small"),v.textContent=le,j=h(),G(O.$$.fragment),V=h(),P=N("h2"),P.innerHTML=oe,ee=h(),D=N("small"),D.textContent=J,z=h(),G(x.$$.fragment),te=h(),G(Q.$$.fragment),W=h(),G(A.$$.fragment),X=h(),G(B.$$.fragment),re=h(),K=N("small"),K.textContent=w,this.h()},l(e){Y&&Y.l(e),r=f(e);const p=Ae("svelte-2igo1p",document.head);me.l(p),s=F(p,"META",{name:!0,content:!0}),t=F(p,"META",{name:!0,content:!0}),Z&&Z.l(p),i=fe(),p.forEach(m),o=f(e),C&&C.l(e),a=f(e),S&&S.l(e),n=f(e),E&&E.l(e),g=f(e),q&&q.l(e),k=f(e),M=F(e,"SMALL",{"data-svelte-h":!0}),ne(M)!=="svelte-112g0o9"&&(M.textContent=L),T=f(e),y=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ne(y)!=="svelte-91ggow"&&(y.innerHTML=I),l=f(e),v=F(e,"SMALL",{"data-svelte-h":!0}),ne(v)!=="svelte-ikuc0u"&&(v.textContent=le),j=f(e),R(O.$$.fragment,e),V=f(e),P=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ne(P)!=="svelte-aidwjf"&&(P.innerHTML=oe),ee=f(e),D=F(e,"SMALL",{"data-svelte-h":!0}),ne(D)!=="svelte-ea2ciy"&&(D.textContent=J),z=f(e),R(x.$$.fragment,e),te=f(e),R(Q.$$.fragment,e),W=f(e),R(A.$$.fragment,e),X=f(e),R(B.$$.fragment,e),re=f(e),K=F(e,"SMALL",{"data-svelte-h":!0}),ne(K)!=="svelte-lunxn4"&&(K.textContent=w),this.h()},h(){$(s,"name","twitter:card"),$(s,"content","summary_large_image"),$(t,"name","twitter:site"),$(t,"content","@evidence_dev"),$(y,"class","markdown"),$(y,"id","which-materials-drive-the-variance"),$(P,"class","markdown"),$(P,"id","what-did-the-august-2025-glucose-outage-cost")},m(e,p){Y&&Y.m(e,p),c(e,r,p),me.m(document.head,null),_e(document.head,s),_e(document.head,t),Z&&Z.m(document.head,null),_e(document.head,i),c(e,o,p),C&&C.m(e,p),c(e,a,p),S&&S.m(e,p),c(e,n,p),E&&E.m(e,p),c(e,g,p),q&&q.m(e,p),c(e,k,p),c(e,M,p),c(e,T,p),c(e,y,p),c(e,l,p),c(e,v,p),c(e,j,p),U(O,e,p),c(e,V,p),c(e,P,p),c(e,ee,p),c(e,D,p),c(e,z,p),U(x,e,p),c(e,te,p),U(Q,e,p),c(e,W,p),U(A,e,p),c(e,X,p),U(B,e,p),c(e,re,p),c(e,K,p),pe=!0},p(e,p){typeof d<"u"&&d.title&&d.hide_title!==!0&&Y.p(e,p),me.p(e,p),typeof d=="object"&&Z.p(e,p),e[0]?C?(C.p(e,p),p[0]&1&&_(C,1)):(C=Ee(e),C.c(),_(C,1),C.m(a.parentNode,a)):C&&(ce(),b(C,1,1,()=>{C=null}),ue()),e[1]?S?(S.p(e,p),p[0]&2&&_(S,1)):(S=qe(e),S.c(),_(S,1),S.m(n.parentNode,n)):S&&(ce(),b(S,1,1,()=>{S=null}),ue()),e[2]?E?(E.p(e,p),p[0]&4&&_(E,1)):(E=Me(e),E.c(),_(E,1),E.m(g.parentNode,g)):E&&(ce(),b(E,1,1,()=>{E=null}),ue()),e[3]?q?(q.p(e,p),p[0]&8&&_(q,1)):(q=Te(e),q.c(),_(q,1),q.m(k.parentNode,k)):q&&(ce(),b(q,1,1,()=>{q=null}),ue());const ve={};p[0]&2&&(ve.data=e[1]),O.$set(ve);const be={};p[0]&8&&(be.data=e[3]),x.$set(be);const $e={};p[0]&8&&($e.data=e[3]),Q.$set($e);const we={};p[0]&8&&(we.data=e[3]),A.$set(we);const ge={};p[0]&4&&(ge.data=e[2]),p[1]&32&&(ge.$$scope={dirty:p,ctx:e}),B.$set(ge)},i(e){pe||(_(C),_(S),_(E),_(q),_(O.$$.fragment,e),_(x.$$.fragment,e),_(Q.$$.fragment,e),_(A.$$.fragment,e),_(B.$$.fragment,e),pe=!0)},o(e){b(C),b(S),b(E),b(q),b(O.$$.fragment,e),b(x.$$.fragment,e),b(Q.$$.fragment,e),b(A.$$.fragment,e),b(B.$$.fragment,e),pe=!1},d(e){e&&(m(r),m(o),m(a),m(n),m(g),m(k),m(M),m(T),m(y),m(l),m(v),m(j),m(V),m(P),m(ee),m(D),m(z),m(te),m(W),m(X),m(re),m(K)),Y&&Y.d(e),me.d(e),m(s),m(t),Z&&Z.d(e),m(i),C&&C.d(e),S&&S.d(e),E&&E.d(e),q&&q.d(e),H(O,e),H(x,e),H(Q,e),H(A,e),H(B,e)}}}const d={title:"Price variance"};function it(u,r,s){let t,i;ke(u,Ve,w=>s(22,t=w)),ke(u,Se,w=>s(28,i=w));let{data:o}=r,{data:a={},customFormattingSettings:n,__db:g,inputs:k}=o;Fe(Se,i="acf56da3c60bb60df47a7e151f0af748",i);let M=Qe(xe(k));Ne(M.subscribe(w=>k=w)),He(Ke,{getCustomFormats:()=>n.customFormats||[]});const L=(w,pe)=>ze(g.query,w,{query_name:pe});We(L),t.params,Ue(()=>!0);let T={initialData:void 0,initialError:void 0},y=ae`select * from pps.purchase_lines`,I="select * from pps.purchase_lines";a.lines_data&&(a.lines_data instanceof Error?T.initialError=a.lines_data:T.initialData=a.lines_data,a.lines_columns&&(T.knownColumns=a.lines_columns));let l,v=!1;const le=de.createReactive({callback:w=>{s(0,l=w)},execFn:L},{id:"lines",...T});le(I,{noResolve:y,...T}),globalThis[Symbol.for("lines")]={get value(){return l}};let j={initialData:void 0,initialError:void 0},O=ae`select cast(year(date_order) as varchar) as year,
       case when product_code = 'GLUCOSE' then 'Glucose (corn index)'
            when product_code in ('NH3', 'AMSULF', 'KPHOS', 'MGSULF', 'CACL2', 'SO2') then 'Nutrients and salts'
            when product_code in ('CSL', 'ANTIFOAM', 'TWEEN80') then 'Media additives'
            when product_code in ('NAOH', 'HNO3') then 'Cleaning chemicals'
            when product_code like '%-SET' then 'Membranes and cloths'
            else 'Packaging' end as material, sum(ppv_usd) as ppv_usd
from (select * from pps.purchase_lines) group by 1, 2 order by 1, 3 desc`,V=`select cast(year(date_order) as varchar) as year,
       case when product_code = 'GLUCOSE' then 'Glucose (corn index)'
            when product_code in ('NH3', 'AMSULF', 'KPHOS', 'MGSULF', 'CACL2', 'SO2') then 'Nutrients and salts'
            when product_code in ('CSL', 'ANTIFOAM', 'TWEEN80') then 'Media additives'
            when product_code in ('NAOH', 'HNO3') then 'Cleaning chemicals'
            when product_code like '%-SET' then 'Membranes and cloths'
            else 'Packaging' end as material, sum(ppv_usd) as ppv_usd
from (select * from pps.purchase_lines) group by 1, 2 order by 1, 3 desc`;a.by_material_data&&(a.by_material_data instanceof Error?j.initialError=a.by_material_data:j.initialData=a.by_material_data,a.by_material_columns&&(j.knownColumns=a.by_material_columns));let P,oe=!1;const ee=de.createReactive({callback:w=>{s(1,P=w)},execFn:L},{id:"by_material",...j});ee(V,{noResolve:O,...j}),globalThis[Symbol.for("by_material")]={get value(){return P}};let D={initialData:void 0,initialError:void 0},J=ae`-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from (select * from pps.purchase_lines)
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from (select * from pps.purchase_lines) where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order`,z=`-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from (select * from pps.purchase_lines)
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from (select * from pps.purchase_lines) where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order`;a.outage_data&&(a.outage_data instanceof Error?D.initialError=a.outage_data:D.initialData=a.outage_data,a.outage_columns&&(D.knownColumns=a.outage_columns));let x,te=!1;const Q=de.createReactive({callback:w=>{s(2,x=w)},execFn:L},{id:"outage",...D});Q(z,{noResolve:J,...D}),globalThis[Symbol.for("outage")]={get value(){return x}};let W={initialData:void 0,initialError:void 0},A=ae`select sum(premium_usd) as premium_usd, sum(qty_received) as kg, sum(ppv_usd) as ppv_usd from (-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from (select * from pps.purchase_lines)
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from (select * from pps.purchase_lines) where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order)`,X=`select sum(premium_usd) as premium_usd, sum(qty_received) as kg, sum(ppv_usd) as ppv_usd from (-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from (select * from pps.purchase_lines)
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from (select * from pps.purchase_lines) where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order)`;a.outage_total_data&&(a.outage_total_data instanceof Error?W.initialError=a.outage_total_data:W.initialData=a.outage_total_data,a.outage_total_columns&&(W.knownColumns=a.outage_total_columns));let B,re=!1;const K=de.createReactive({callback:w=>{s(3,B=w)},execFn:L},{id:"outage_total",...W});return K(X,{noResolve:A,...W}),globalThis[Symbol.for("outage_total")]={get value(){return B}},u.$$set=w=>{"data"in w&&s(4,o=w.data)},u.$$.update=()=>{u.$$.dirty[0]&16&&s(5,{data:a={},customFormattingSettings:n,__db:g}=o,a),u.$$.dirty[0]&32&&Be.set(Object.keys(a).length>0),u.$$.dirty[0]&4194304&&t.params,u.$$.dirty[0]&960&&(y||!v?y||(le(I,{noResolve:y,...T}),s(9,v=!0)):le(I,{noResolve:y})),u.$$.dirty[0]&15360&&(O||!oe?O||(ee(V,{noResolve:O,...j}),s(13,oe=!0)):ee(V,{noResolve:O})),u.$$.dirty[0]&245760&&(J||!te?J||(Q(z,{noResolve:J,...D}),s(17,te=!0)):Q(z,{noResolve:J})),u.$$.dirty[0]&3932160&&(A||!re?A||(K(X,{noResolve:A,...W}),s(21,re=!0)):K(X,{noResolve:A}))},s(7,y=ae`select * from pps.purchase_lines`),s(8,I="select * from pps.purchase_lines"),s(11,O=ae`select cast(year(date_order) as varchar) as year,
       case when product_code = 'GLUCOSE' then 'Glucose (corn index)'
            when product_code in ('NH3', 'AMSULF', 'KPHOS', 'MGSULF', 'CACL2', 'SO2') then 'Nutrients and salts'
            when product_code in ('CSL', 'ANTIFOAM', 'TWEEN80') then 'Media additives'
            when product_code in ('NAOH', 'HNO3') then 'Cleaning chemicals'
            when product_code like '%-SET' then 'Membranes and cloths'
            else 'Packaging' end as material, sum(ppv_usd) as ppv_usd
from (select * from pps.purchase_lines) group by 1, 2 order by 1, 3 desc`),s(12,V=`select cast(year(date_order) as varchar) as year,
       case when product_code = 'GLUCOSE' then 'Glucose (corn index)'
            when product_code in ('NH3', 'AMSULF', 'KPHOS', 'MGSULF', 'CACL2', 'SO2') then 'Nutrients and salts'
            when product_code in ('CSL', 'ANTIFOAM', 'TWEEN80') then 'Media additives'
            when product_code in ('NAOH', 'HNO3') then 'Cleaning chemicals'
            when product_code like '%-SET' then 'Membranes and cloths'
            else 'Packaging' end as material, sum(ppv_usd) as ppv_usd
from (select * from pps.purchase_lines) group by 1, 2 order by 1, 3 desc`),s(15,J=ae`-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from (select * from pps.purchase_lines)
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from (select * from pps.purchase_lines) where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order`),s(16,z=`-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from (select * from pps.purchase_lines)
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from (select * from pps.purchase_lines) where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order`),s(19,A=ae`select sum(premium_usd) as premium_usd, sum(qty_received) as kg, sum(ppv_usd) as ppv_usd from (-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from (select * from pps.purchase_lines)
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from (select * from pps.purchase_lines) where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order)`),s(20,X=`select sum(premium_usd) as premium_usd, sum(qty_received) as kg, sum(ppv_usd) as ppv_usd from (-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from (select * from pps.purchase_lines)
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from (select * from pps.purchase_lines) where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order)`),[l,P,x,B,o,a,T,y,I,v,j,O,V,oe,D,J,z,te,W,A,X,re,t]}class yt extends Ie{constructor(r){super(),Pe(this,r,it,st,Oe,{data:4},null,[-1,-1])}}export{yt as component};
