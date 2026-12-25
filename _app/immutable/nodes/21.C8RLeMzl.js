import{s as Ee,d as _,i as c,a as ce,b as h,c as p,h as Re,e as N,f as de,g as me,k as g,l as P,m as ke,n as Fe,o as De,p as Se,q as xe,r as se,j as He,t as Ie,u as Le}from"../chunks/scheduler.D28wGGrr.js";import{S as Ge,i as Ue,d as C,t as v,a as f,c as le,m as T,b as A,e as M,g as oe}from"../chunks/index.3rNMAWMp.js";import{D as qe,e as Ne,s as Pe,Q as _e,p as Qe,C as Q,a as we,r as he,b as Be}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BC_ZIkAw.js";import{w as Oe}from"../chunks/entry.Bq3NZRip.js";import{h as ue,p as je}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Ye}from"../chunks/stores.BZlE5Jc9.js";import{D as Ke}from"../chunks/Details.CyP8_uAj.js";import{Q as fe}from"../chunks/QueryViewer.CzFuQ8dO.js";import{B as Ve}from"../chunks/BarChart.DmqhaVUc.js";import{L as ze}from"../chunks/LineChart.CziQPjBs.js";function Xe(d){let t,r=b.title+"",e;return{c(){t=P("h1"),e=Le(r),this.h()},l(u){t=N(u,"H1",{class:!0});var m=He(t);e=Ie(m,r),m.forEach(_),this.h()},h(){h(t,"class","title")},m(u,m){c(u,t,m),ce(t,e)},p:se,d(u){u&&_(t)}}}function Je(d){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:se,p:se,d:se}}function We(d){let t,r,e,u,m;return document.title=t=b.title,{c(){r=g(),e=P("meta"),u=g(),m=P("meta"),this.h()},l(a){r=p(a),e=N(a,"META",{property:!0,content:!0}),u=p(a),m=N(a,"META",{name:!0,content:!0}),this.h()},h(){var a,l;h(e,"property","og:title"),h(e,"content",((a=b.og)==null?void 0:a.title)??b.title),h(m,"name","twitter:title"),h(m,"content",((l=b.og)==null?void 0:l.title)??b.title)},m(a,l){c(a,r,l),c(a,e,l),c(a,u,l),c(a,m,l)},p(a,l){l&0&&t!==(t=b.title)&&(document.title=t)},d(a){a&&(_(r),_(e),_(u),_(m))}}}function Ze(d){var m,a;let t,r,e=(b.description||((m=b.og)==null?void 0:m.description))&&es(),u=((a=b.og)==null?void 0:a.image)&&ss();return{c(){e&&e.c(),t=g(),u&&u.c(),r=de()},l(l){e&&e.l(l),t=p(l),u&&u.l(l),r=de()},m(l,$){e&&e.m(l,$),c(l,t,$),u&&u.m(l,$),c(l,r,$)},p(l,$){var y,E;(b.description||(y=b.og)!=null&&y.description)&&e.p(l,$),(E=b.og)!=null&&E.image&&u.p(l,$)},d(l){l&&(_(t),_(r)),e&&e.d(l),u&&u.d(l)}}}function es(d){let t,r,e,u,m;return{c(){t=P("meta"),r=g(),e=P("meta"),u=g(),m=P("meta"),this.h()},l(a){t=N(a,"META",{name:!0,content:!0}),r=p(a),e=N(a,"META",{property:!0,content:!0}),u=p(a),m=N(a,"META",{name:!0,content:!0}),this.h()},h(){var a,l,$;h(t,"name","description"),h(t,"content",b.description??((a=b.og)==null?void 0:a.description)),h(e,"property","og:description"),h(e,"content",((l=b.og)==null?void 0:l.description)??b.description),h(m,"name","twitter:description"),h(m,"content",(($=b.og)==null?void 0:$.description)??b.description)},m(a,l){c(a,t,l),c(a,r,l),c(a,e,l),c(a,u,l),c(a,m,l)},p:se,d(a){a&&(_(t),_(r),_(e),_(u),_(m))}}}function ss(d){let t,r,e;return{c(){t=P("meta"),r=g(),e=P("meta"),this.h()},l(u){t=N(u,"META",{property:!0,content:!0}),r=p(u),e=N(u,"META",{name:!0,content:!0}),this.h()},h(){var u,m;h(t,"property","og:image"),h(t,"content",we((u=b.og)==null?void 0:u.image)),h(e,"name","twitter:image"),h(e,"content",we((m=b.og)==null?void 0:m.image))},m(u,m){c(u,t,m),c(u,r,m),c(u,e,m)},p:se,d(u){u&&(_(t),_(r),_(e))}}}function Ce(d){let t,r;return t=new fe({props:{queryID:"by_customer",queryResult:d[0]}}),{c(){M(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,u){T(t,e,u),r=!0},p(e,u){const m={};u[0]&1&&(m.queryResult=e[0]),t.$set(m)},i(e){r||(f(t.$$.fragment,e),r=!0)},o(e){v(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Te(d){let t,r;return t=new fe({props:{queryID:"by_customer_long",queryResult:d[1]}}),{c(){M(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,u){T(t,e,u),r=!0},p(e,u){const m={};u[0]&2&&(m.queryResult=e[1]),t.$set(m)},i(e){r||(f(t.$$.fragment,e),r=!0)},o(e){v(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Ae(d){let t,r;return t=new fe({props:{queryID:"margin_q",queryResult:d[2]}}),{c(){M(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,u){T(t,e,u),r=!0},p(e,u){const m={};u[0]&4&&(m.queryResult=e[2]),t.$set(m)},i(e){r||(f(t.$$.fragment,e),r=!0)},o(e){v(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Me(d){let t,r;return t=new fe({props:{queryID:"bridge",queryResult:d[3]}}),{c(){M(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,u){T(t,e,u),r=!0},p(e,u){const m={};u[0]&8&&(m.queryResult=e[3]),t.$set(m)},i(e){r||(f(t.$$.fragment,e),r=!0)},o(e){v(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function ts(d){let t,r,e,u,m,a,l,$,y,E,w,R,n,q,I,L;return t=new Q({props:{id:"customer",title:"Customer"}}),e=new Q({props:{id:"sku",title:"SKU"}}),m=new Q({props:{id:"tonnes",title:"Tonnes",fmt:"num0"}}),l=new Q({props:{id:"revenue_usd",title:"Revenue",fmt:"usd1m"}}),y=new Q({props:{id:"price_per_kg",title:"Price ($/kg)",fmt:"usd2"}}),w=new Q({props:{id:"off_list",title:"Below list",fmt:"pct1"}}),n=new Q({props:{id:"margin_standard",title:"Margin (standard)",fmt:"pct1"}}),I=new Q({props:{id:"margin_actual",title:"Margin (actual)",fmt:"pct1"}}),{c(){M(t.$$.fragment),r=g(),M(e.$$.fragment),u=g(),M(m.$$.fragment),a=g(),M(l.$$.fragment),$=g(),M(y.$$.fragment),E=g(),M(w.$$.fragment),R=g(),M(n.$$.fragment),q=g(),M(I.$$.fragment)},l(i){A(t.$$.fragment,i),r=p(i),A(e.$$.fragment,i),u=p(i),A(m.$$.fragment,i),a=p(i),A(l.$$.fragment,i),$=p(i),A(y.$$.fragment,i),E=p(i),A(w.$$.fragment,i),R=p(i),A(n.$$.fragment,i),q=p(i),A(I.$$.fragment,i)},m(i,k){T(t,i,k),c(i,r,k),T(e,i,k),c(i,u,k),T(m,i,k),c(i,a,k),T(l,i,k),c(i,$,k),T(y,i,k),c(i,E,k),T(w,i,k),c(i,R,k),T(n,i,k),c(i,q,k),T(I,i,k),L=!0},p:se,i(i){L||(f(t.$$.fragment,i),f(e.$$.fragment,i),f(m.$$.fragment,i),f(l.$$.fragment,i),f(y.$$.fragment,i),f(w.$$.fragment,i),f(n.$$.fragment,i),f(I.$$.fragment,i),L=!0)},o(i){v(t.$$.fragment,i),v(e.$$.fragment,i),v(m.$$.fragment,i),v(l.$$.fragment,i),v(y.$$.fragment,i),v(w.$$.fragment,i),v(n.$$.fragment,i),v(I.$$.fragment,i),L=!1},d(i){i&&(_(r),_(u),_(a),_($),_(E),_(R),_(q)),C(t,i),C(e,i),C(m,i),C(l,i),C(y,i),C(w,i),C(n,i),C(I,i)}}}function rs(d){let t,r,e,u,m,a,l,$,y,E,w,R;return t=new Q({props:{id:"year",title:"Year"}}),e=new Q({props:{id:"revenue_usd",title:"Revenue",fmt:"usd1m"}}),m=new Q({props:{id:"margin_standard",title:"Margin at standard",fmt:"pct1"}}),l=new Q({props:{id:"ppv_pts",title:"Price variance",fmt:"pct1"}}),y=new Q({props:{id:"yield_pts",title:"Yield variance",fmt:"pct1"}}),w=new Q({props:{id:"margin_actual",title:"Margin at actual",fmt:"pct1"}}),{c(){M(t.$$.fragment),r=g(),M(e.$$.fragment),u=g(),M(m.$$.fragment),a=g(),M(l.$$.fragment),$=g(),M(y.$$.fragment),E=g(),M(w.$$.fragment)},l(n){A(t.$$.fragment,n),r=p(n),A(e.$$.fragment,n),u=p(n),A(m.$$.fragment,n),a=p(n),A(l.$$.fragment,n),$=p(n),A(y.$$.fragment,n),E=p(n),A(w.$$.fragment,n)},m(n,q){T(t,n,q),c(n,r,q),T(e,n,q),c(n,u,q),T(m,n,q),c(n,a,q),T(l,n,q),c(n,$,q),T(y,n,q),c(n,E,q),T(w,n,q),R=!0},p:se,i(n){R||(f(t.$$.fragment,n),f(e.$$.fragment,n),f(m.$$.fragment,n),f(l.$$.fragment,n),f(y.$$.fragment,n),f(w.$$.fragment,n),R=!0)},o(n){v(t.$$.fragment,n),v(e.$$.fragment,n),v(m.$$.fragment,n),v(l.$$.fragment,n),v(y.$$.fragment,n),v(w.$$.fragment,n),R=!1},d(n){n&&(_(r),_(u),_(a),_($),_(E)),C(t,n),C(e,n),C(m,n),C(l,n),C(y,n),C(w,n)}}}function as(d){let t,r=`<li class="markdown"><strong class="markdown">Gross margin at standard:</strong> revenue − kg delivered × the SKU&#39;s standard cost for the year.</li> <li class="markdown"><strong class="markdown">Gross margin at actual:</strong> also takes off the quarter&#39;s purchase price variance and
fermentation yield variance, spread over its shipments by kg.</li> <li class="markdown"><strong class="markdown">Price variance:</strong> (price paid − standard) × kg received. The table shows each
variance&#39;s effect on margin: positive adds margin.</li> <li class="markdown"><strong class="markdown">Yield variance:</strong> (standard − actual batch output) × standard cost; a scrapped batch counts whole.</li> <li class="markdown"><strong class="markdown">Below list:</strong> how far the average price sits under the 25 kg bag list price on the
order date: bulk-bag, account and volume discounts, and contract prices set months earlier.</li> <li class="markdown"><strong class="markdown">Contracts:</strong> four customers hold a yearly price, renewing in different months; the
distributor buys at the current list price. Orders of 5 t or more earn a volume discount [mock].</li>`;return{c(){t=P("ul"),t.innerHTML=r,this.h()},l(e){t=N(e,"UL",{class:!0,"data-svelte-h":!0}),me(t)!=="svelte-1sx9lb7"&&(t.innerHTML=r),this.h()},h(){h(t,"class","markdown")},m(e,u){c(e,t,u)},p:se,d(e){e&&_(t)}}}function us(d){let t,r,e,u,m,a,l,$,y,E,w="Gross margin by customer at standard and actual cost. Freight and other cost to serve aren't modeled.",R,n,q='<a href="#gross-margin-by-customer">Gross Margin by Customer</a>',I,L,i="Descriptive · last four quarters",k,G,J,Y,te,B,W='<a href="#gross-margin-standard-vs-actual-cost">Gross Margin: Standard vs Actual Cost</a>',K,O,ne="Diagnostic · by quarter · actual = standard + price and yield variances",re,V,z,U,Z,X,ae,j=typeof b<"u"&&b.title&&b.hide_title!==!0&&Xe();function F(s,o){return typeof b<"u"&&b.title?We:Je}let ie=F()(d),ee=typeof b=="object"&&Ze(),D=d[0]&&Ce(d),S=d[1]&&Te(d),x=d[2]&&Ae(d),H=d[3]&&Me(d);return G=new Ve({props:{data:d[1],x:"customer",y:"gross_margin",series:"basis",type:"grouped",sort:"false",yFmt:"pct0",colorPalette:["#236aa4","#e8590c"],title:"Gross margin by customer"}}),Y=new qe({props:{data:d[0],$$slots:{default:[ts]},$$scope:{ctx:d}}}),V=new ze({props:{data:d[2],x:"quarter",y:"gross_margin",series:"basis",yFmt:"pct0",yMin:"0.15",colorPalette:["#e8590c","#236aa4"],title:"Gross margin, standard vs actual cost"}}),U=new qe({props:{data:d[3],$$slots:{default:[rs]},$$scope:{ctx:d}}}),X=new Ke({props:{title:"Definitions",$$slots:{default:[as]},$$scope:{ctx:d}}}),{c(){j&&j.c(),t=g(),ie.c(),r=P("meta"),e=P("meta"),ee&&ee.c(),u=de(),m=g(),D&&D.c(),a=g(),S&&S.c(),l=g(),x&&x.c(),$=g(),H&&H.c(),y=g(),E=P("small"),E.textContent=w,R=g(),n=P("h2"),n.innerHTML=q,I=g(),L=P("small"),L.textContent=i,k=g(),M(G.$$.fragment),J=g(),M(Y.$$.fragment),te=g(),B=P("h2"),B.innerHTML=W,K=g(),O=P("small"),O.textContent=ne,re=g(),M(V.$$.fragment),z=g(),M(U.$$.fragment),Z=g(),M(X.$$.fragment),this.h()},l(s){j&&j.l(s),t=p(s);const o=Re("svelte-2igo1p",document.head);ie.l(o),r=N(o,"META",{name:!0,content:!0}),e=N(o,"META",{name:!0,content:!0}),ee&&ee.l(o),u=de(),o.forEach(_),m=p(s),D&&D.l(s),a=p(s),S&&S.l(s),l=p(s),x&&x.l(s),$=p(s),H&&H.l(s),y=p(s),E=N(s,"SMALL",{"data-svelte-h":!0}),me(E)!=="svelte-1uweeht"&&(E.textContent=w),R=p(s),n=N(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),me(n)!=="svelte-1u9p13f"&&(n.innerHTML=q),I=p(s),L=N(s,"SMALL",{"data-svelte-h":!0}),me(L)!=="svelte-xqe0zk"&&(L.textContent=i),k=p(s),A(G.$$.fragment,s),J=p(s),A(Y.$$.fragment,s),te=p(s),B=N(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),me(B)!=="svelte-151ct"&&(B.innerHTML=W),K=p(s),O=N(s,"SMALL",{"data-svelte-h":!0}),me(O)!=="svelte-lfstrm"&&(O.textContent=ne),re=p(s),A(V.$$.fragment,s),z=p(s),A(U.$$.fragment,s),Z=p(s),A(X.$$.fragment,s),this.h()},h(){h(r,"name","twitter:card"),h(r,"content","summary_large_image"),h(e,"name","twitter:site"),h(e,"content","@evidence_dev"),h(n,"class","markdown"),h(n,"id","gross-margin-by-customer"),h(B,"class","markdown"),h(B,"id","gross-margin-standard-vs-actual-cost")},m(s,o){j&&j.m(s,o),c(s,t,o),ie.m(document.head,null),ce(document.head,r),ce(document.head,e),ee&&ee.m(document.head,null),ce(document.head,u),c(s,m,o),D&&D.m(s,o),c(s,a,o),S&&S.m(s,o),c(s,l,o),x&&x.m(s,o),c(s,$,o),H&&H.m(s,o),c(s,y,o),c(s,E,o),c(s,R,o),c(s,n,o),c(s,I,o),c(s,L,o),c(s,k,o),T(G,s,o),c(s,J,o),T(Y,s,o),c(s,te,o),c(s,B,o),c(s,K,o),c(s,O,o),c(s,re,o),T(V,s,o),c(s,z,o),T(U,s,o),c(s,Z,o),T(X,s,o),ae=!0},p(s,o){typeof b<"u"&&b.title&&b.hide_title!==!0&&j.p(s,o),ie.p(s,o),typeof b=="object"&&ee.p(s,o),s[0]?D?(D.p(s,o),o[0]&1&&f(D,1)):(D=Ce(s),D.c(),f(D,1),D.m(a.parentNode,a)):D&&(oe(),v(D,1,1,()=>{D=null}),le()),s[1]?S?(S.p(s,o),o[0]&2&&f(S,1)):(S=Te(s),S.c(),f(S,1),S.m(l.parentNode,l)):S&&(oe(),v(S,1,1,()=>{S=null}),le()),s[2]?x?(x.p(s,o),o[0]&4&&f(x,1)):(x=Ae(s),x.c(),f(x,1),x.m($.parentNode,$)):x&&(oe(),v(x,1,1,()=>{x=null}),le()),s[3]?H?(H.p(s,o),o[0]&8&&f(H,1)):(H=Me(s),H.c(),f(H,1),H.m(y.parentNode,y)):H&&(oe(),v(H,1,1,()=>{H=null}),le());const be={};o[0]&2&&(be.data=s[1]),G.$set(be);const pe={};o[0]&1&&(pe.data=s[0]),o[1]&32&&(pe.$$scope={dirty:o,ctx:s}),Y.$set(pe);const $e={};o[0]&4&&($e.data=s[2]),V.$set($e);const ge={};o[0]&8&&(ge.data=s[3]),o[1]&32&&(ge.$$scope={dirty:o,ctx:s}),U.$set(ge);const ye={};o[1]&32&&(ye.$$scope={dirty:o,ctx:s}),X.$set(ye)},i(s){ae||(f(D),f(S),f(x),f(H),f(G.$$.fragment,s),f(Y.$$.fragment,s),f(V.$$.fragment,s),f(U.$$.fragment,s),f(X.$$.fragment,s),ae=!0)},o(s){v(D),v(S),v(x),v(H),v(G.$$.fragment,s),v(Y.$$.fragment,s),v(V.$$.fragment,s),v(U.$$.fragment,s),v(X.$$.fragment,s),ae=!1},d(s){s&&(_(t),_(m),_(a),_(l),_($),_(y),_(E),_(R),_(n),_(I),_(L),_(k),_(J),_(te),_(B),_(K),_(O),_(re),_(z),_(Z)),j&&j.d(s),ie.d(s),_(r),_(e),ee&&ee.d(s),_(u),D&&D.d(s),S&&S.d(s),x&&x.d(s),H&&H.d(s),C(G,s),C(Y,s),C(V,s),C(U,s),C(X,s)}}}const b={title:"Customer profitability"};function ns(d,t,r){let e,u;ke(d,Ye,F=>r(22,e=F)),ke(d,he,F=>r(28,u=F));let{data:m}=t,{data:a={},customFormattingSettings:l,__db:$,inputs:y}=m;Fe(he,u="8e01f071000d2b6039c1d1714c5131a9",u);let E=Ne(Oe(y));De(E.subscribe(F=>y=F)),Se(Be,{getCustomFormats:()=>l.customFormats||[]});const w=(F,ve)=>je($.query,F,{query_name:ve});Pe(w),e.params,xe(()=>!0);let R={initialData:void 0,initialError:void 0},n=ue`-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc`,q=`-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc`;a.by_customer_data&&(a.by_customer_data instanceof Error?R.initialError=a.by_customer_data:R.initialData=a.by_customer_data,a.by_customer_columns&&(R.knownColumns=a.by_customer_columns));let I,L=!1;const i=_e.createReactive({callback:F=>{r(0,I=F)},execFn:w},{id:"by_customer",...R});i(q,{noResolve:n,...R}),globalThis[Symbol.for("by_customer")]={get value(){return I}};let k={initialData:void 0,initialError:void 0},G=ue`select customer, 'At standard cost' as basis, margin_standard as gross_margin from (-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc)
union all
select customer, 'At actual cost', margin_actual from (-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc)`,J=`select customer, 'At standard cost' as basis, margin_standard as gross_margin from (-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc)
union all
select customer, 'At actual cost', margin_actual from (-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc)`;a.by_customer_long_data&&(a.by_customer_long_data instanceof Error?k.initialError=a.by_customer_long_data:k.initialData=a.by_customer_long_data,a.by_customer_long_columns&&(k.knownColumns=a.by_customer_long_columns));let Y,te=!1;const B=_e.createReactive({callback:F=>{r(1,Y=F)},execFn:w},{id:"by_customer_long",...k});B(J,{noResolve:G,...k}),globalThis[Symbol.for("by_customer_long")]={get value(){return Y}};let W={initialData:void 0,initialError:void 0},K=ue`select quarter, 'At standard cost' as basis, 1 - sum(std_cogs_usd) / sum(revenue_usd) as gross_margin
from pps.margin_actual group by 1
union all
select quarter, 'At actual cost', 1 - sum(actual_cogs_usd) / sum(revenue_usd) from pps.margin_actual group by 1
order by 1, 2`,O=`select quarter, 'At standard cost' as basis, 1 - sum(std_cogs_usd) / sum(revenue_usd) as gross_margin
from pps.margin_actual group by 1
union all
select quarter, 'At actual cost', 1 - sum(actual_cogs_usd) / sum(revenue_usd) from pps.margin_actual group by 1
order by 1, 2`;a.margin_q_data&&(a.margin_q_data instanceof Error?W.initialError=a.margin_q_data:W.initialData=a.margin_q_data,a.margin_q_columns&&(W.knownColumns=a.margin_q_columns));let ne,re=!1;const V=_e.createReactive({callback:F=>{r(2,ne=F)},execFn:w},{id:"margin_q",...W});V(O,{noResolve:K,...W}),globalThis[Symbol.for("margin_q")]={get value(){return ne}};let z={initialData:void 0,initialError:void 0},U=ue`select cast(year(quarter) as varchar)                  as year,
       sum(revenue_usd)                                as revenue_usd,
       1 - sum(std_cogs_usd) / sum(revenue_usd)        as margin_standard,
       -sum(ppv_usd) / sum(revenue_usd)                as ppv_pts,
       -sum(yield_var_usd) / sum(revenue_usd)          as yield_pts,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)     as margin_actual
from pps.margin_actual group by 1 order by 1`,Z=`select cast(year(quarter) as varchar)                  as year,
       sum(revenue_usd)                                as revenue_usd,
       1 - sum(std_cogs_usd) / sum(revenue_usd)        as margin_standard,
       -sum(ppv_usd) / sum(revenue_usd)                as ppv_pts,
       -sum(yield_var_usd) / sum(revenue_usd)          as yield_pts,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)     as margin_actual
from pps.margin_actual group by 1 order by 1`;a.bridge_data&&(a.bridge_data instanceof Error?z.initialError=a.bridge_data:z.initialData=a.bridge_data,a.bridge_columns&&(z.knownColumns=a.bridge_columns));let X,ae=!1;const j=_e.createReactive({callback:F=>{r(3,X=F)},execFn:w},{id:"bridge",...z});return j(Z,{noResolve:U,...z}),globalThis[Symbol.for("bridge")]={get value(){return X}},d.$$set=F=>{"data"in F&&r(4,m=F.data)},d.$$.update=()=>{d.$$.dirty[0]&16&&r(5,{data:a={},customFormattingSettings:l,__db:$}=m,a),d.$$.dirty[0]&32&&Qe.set(Object.keys(a).length>0),d.$$.dirty[0]&4194304&&e.params,d.$$.dirty[0]&960&&(n||!L?n||(i(q,{noResolve:n,...R}),r(9,L=!0)):i(q,{noResolve:n})),d.$$.dirty[0]&15360&&(G||!te?G||(B(J,{noResolve:G,...k}),r(13,te=!0)):B(J,{noResolve:G})),d.$$.dirty[0]&245760&&(K||!re?K||(V(O,{noResolve:K,...W}),r(17,re=!0)):V(O,{noResolve:K})),d.$$.dirty[0]&3932160&&(U||!ae?U||(j(Z,{noResolve:U,...z}),r(21,ae=!0)):j(Z,{noResolve:U}))},r(7,n=ue`-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc`),r(8,q=`-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc`),r(11,G=ue`select customer, 'At standard cost' as basis, margin_standard as gross_margin from (-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc)
union all
select customer, 'At actual cost', margin_actual from (-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc)`),r(12,J=`select customer, 'At standard cost' as basis, margin_standard as gross_margin from (-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc)
union all
select customer, 'At actual cost', margin_actual from (-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc)`),r(15,K=ue`select quarter, 'At standard cost' as basis, 1 - sum(std_cogs_usd) / sum(revenue_usd) as gross_margin
from pps.margin_actual group by 1
union all
select quarter, 'At actual cost', 1 - sum(actual_cogs_usd) / sum(revenue_usd) from pps.margin_actual group by 1
order by 1, 2`),r(16,O=`select quarter, 'At standard cost' as basis, 1 - sum(std_cogs_usd) / sum(revenue_usd) as gross_margin
from pps.margin_actual group by 1
union all
select quarter, 'At actual cost', 1 - sum(actual_cogs_usd) / sum(revenue_usd) from pps.margin_actual group by 1
order by 1, 2`),r(19,U=ue`select cast(year(quarter) as varchar)                  as year,
       sum(revenue_usd)                                as revenue_usd,
       1 - sum(std_cogs_usd) / sum(revenue_usd)        as margin_standard,
       -sum(ppv_usd) / sum(revenue_usd)                as ppv_pts,
       -sum(yield_var_usd) / sum(revenue_usd)          as yield_pts,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)     as margin_actual
from pps.margin_actual group by 1 order by 1`),r(20,Z=`select cast(year(quarter) as varchar)                  as year,
       sum(revenue_usd)                                as revenue_usd,
       1 - sum(std_cogs_usd) / sum(revenue_usd)        as margin_standard,
       -sum(ppv_usd) / sum(revenue_usd)                as ppv_pts,
       -sum(yield_var_usd) / sum(revenue_usd)          as yield_pts,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)     as margin_actual
from pps.margin_actual group by 1 order by 1`),[I,Y,ne,X,m,a,R,n,q,L,k,G,J,te,W,K,O,re,z,U,Z,ae,e]}class vs extends Ge{constructor(t){super(),Ue(this,t,ns,us,Ee,{data:4},null,[-1,-1])}}export{vs as component};
