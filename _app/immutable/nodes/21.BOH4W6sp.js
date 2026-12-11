import{s as kt,d as c,i as f,a as Te,b as y,c as d,h as bt,e as j,f as Ue,g as oe,j as ut,k as u,l as z,m as st,n as yt,o as vt,p as $t,q as gt,r as ve,t as Ve,u as Ye}from"../chunks/scheduler.D28wGGrr.js";import{S as xt,i as Tt,d as v,t as h,a as _,c as Pe,m as $,b as g,e as x,g as Ee}from"../chunks/index.3rNMAWMp.js";import{D as jt,e as zt,s as St,Q as Re,p as Pt,C as Oe,a as nt,r as rt,b as Et}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.B0_CpCDL.js";import{w as Rt}from"../chunks/entry.Yhv4jCi6.js";import{h as X,p as Ft}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Ct}from"../chunks/stores.4kMAQklM.js";import{L as lt}from"../chunks/LinkButton.D38VSOgu.js";import{D as Dt}from"../chunks/Details.HNz8-GVH.js";import{Q as Fe}from"../chunks/QueryViewer.Bjg_TZzg.js";import{B as qt}from"../chunks/BarChart.De9F69Fs.js";import{B as Ne}from"../chunks/BigValue.t3U1DdF3.js";import{L as ot}from"../chunks/LineChart.gAAEdnNj.js";import{R as it}from"../chunks/ReferenceArea.DgoHT7jg.js";import{R as ht}from"../chunks/ReferenceLine.CQiYNm3d.js";function Mt(p){let a,s=b.title+"",t;return{c(){a=z("h1"),t=Ye(s),this.h()},l(l){a=j(l,"H1",{class:!0});var i=ut(a);t=Ve(i,s),i.forEach(c),this.h()},h(){y(a,"class","title")},m(l,i){f(l,a,i),Te(a,t)},p:ve,d(l){l&&c(a)}}}function At(p){return{c(){this.h()},l(a){this.h()},h(){document.title="Evidence"},m:ve,p:ve,d:ve}}function Lt(p){let a,s,t,l,i;return document.title=a=b.title,{c(){s=u(),t=z("meta"),l=u(),i=z("meta"),this.h()},l(n){s=d(n),t=j(n,"META",{property:!0,content:!0}),l=d(n),i=j(n,"META",{name:!0,content:!0}),this.h()},h(){var n,o;y(t,"property","og:title"),y(t,"content",((n=b.og)==null?void 0:n.title)??b.title),y(i,"name","twitter:title"),y(i,"content",((o=b.og)==null?void 0:o.title)??b.title)},m(n,o){f(n,s,o),f(n,t,o),f(n,l,o),f(n,i,o)},p(n,o){o&0&&a!==(a=b.title)&&(document.title=a)},d(n){n&&(c(s),c(t),c(l),c(i))}}}function Ht(p){var i,n;let a,s,t=(b.description||((i=b.og)==null?void 0:i.description))&&It(),l=((n=b.og)==null?void 0:n.image)&&Ot();return{c(){t&&t.c(),a=u(),l&&l.c(),s=Ue()},l(o){t&&t.l(o),a=d(o),l&&l.l(o),s=Ue()},m(o,w){t&&t.m(o,w),f(o,a,w),l&&l.m(o,w),f(o,s,w)},p(o,w){var m,T;(b.description||(m=b.og)!=null&&m.description)&&t.p(o,w),(T=b.og)!=null&&T.image&&l.p(o,w)},d(o){o&&(c(a),c(s)),t&&t.d(o),l&&l.d(o)}}}function It(p){let a,s,t,l,i;return{c(){a=z("meta"),s=u(),t=z("meta"),l=u(),i=z("meta"),this.h()},l(n){a=j(n,"META",{name:!0,content:!0}),s=d(n),t=j(n,"META",{property:!0,content:!0}),l=d(n),i=j(n,"META",{name:!0,content:!0}),this.h()},h(){var n,o,w;y(a,"name","description"),y(a,"content",b.description??((n=b.og)==null?void 0:n.description)),y(t,"property","og:description"),y(t,"content",((o=b.og)==null?void 0:o.description)??b.description),y(i,"name","twitter:description"),y(i,"content",((w=b.og)==null?void 0:w.description)??b.description)},m(n,o){f(n,a,o),f(n,s,o),f(n,t,o),f(n,l,o),f(n,i,o)},p:ve,d(n){n&&(c(a),c(s),c(t),c(l),c(i))}}}function Ot(p){let a,s,t;return{c(){a=z("meta"),s=u(),t=z("meta"),this.h()},l(l){a=j(l,"META",{property:!0,content:!0}),s=d(l),t=j(l,"META",{name:!0,content:!0}),this.h()},h(){var l,i;y(a,"property","og:image"),y(a,"content",nt((l=b.og)==null?void 0:l.image)),y(t,"name","twitter:image"),y(t,"content",nt((i=b.og)==null?void 0:i.image))},m(l,i){f(l,a,i),f(l,s,i),f(l,t,i)},p:ve,d(l){l&&(c(a),c(s),c(t))}}}function pt(p){let a,s;return a=new Fe({props:{queryID:"meta",queryResult:p[0]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const i={};l[0]&1&&(i.queryResult=t[0]),a.$set(i)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ct(p){let a,s;return a=new Fe({props:{queryID:"sop",queryResult:p[1]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const i={};l[0]&2&&(i.queryResult=t[1]),a.$set(i)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ft(p){let a,s;return a=new Fe({props:{queryID:"load",queryResult:p[2]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const i={};l[0]&4&&(i.queryResult=t[2]),a.$set(i)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function mt(p){let a,s;return a=new Fe({props:{queryID:"stock",queryResult:p[3]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const i={};l[0]&8&&(i.queryResult=t[3]),a.$set(i)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function _t(p){let a,s;return a=new Fe({props:{queryID:"tiles",queryResult:p[4]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const i={};l[0]&16&&(i.queryResult=t[4]),a.$set(i)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function dt(p){let a,s;return a=new Fe({props:{queryID:"actions",queryResult:p[5]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const i={};l[0]&32&&(i.queryResult=t[5]),a.$set(i)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Nt(p){let a,s;return a=new ht({props:{data:p[2].slice(0,1),y:"capacity_h",label:"Capacity",color:"warning",lineType:"dashed"}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const i={};l[0]&4&&(i.data=t[2].slice(0,1)),a.$set(i)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Ut(p){let a,s,t,l,i,n;return a=new ht({props:{data:p[3].slice(0,1),y:"safety_stock",label:"Safety stock",color:"negative",lineType:"dashed"}}),t=new it({props:{data:p[0],xMin:"plan_start",xMax:"dtf_end",label:"Frozen",color:"info"}}),i=new it({props:{data:p[0],xMin:"dtf_end",xMax:"ptf_end",label:"Slushy",color:"warning"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),l=u(),x(i.$$.fragment)},l(o){g(a.$$.fragment,o),s=d(o),g(t.$$.fragment,o),l=d(o),g(i.$$.fragment,o)},m(o,w){$(a,o,w),f(o,s,w),$(t,o,w),f(o,l,w),$(i,o,w),n=!0},p(o,w){const m={};w[0]&8&&(m.data=o[3].slice(0,1)),a.$set(m);const T={};w[0]&1&&(T.data=o[0]),t.$set(T);const D={};w[0]&1&&(D.data=o[0]),i.$set(D)},i(o){n||(_(a.$$.fragment,o),_(t.$$.fragment,o),_(i.$$.fragment,o),n=!0)},o(o){h(a.$$.fragment,o),h(t.$$.fragment,o),h(i.$$.fragment,o),n=!1},d(o){o&&(c(s),c(l)),v(a,o),v(t,o),v(i,o)}}}function Bt(p){let a,s,t,l,i,n,o,w;return a=new Oe({props:{id:"week",title:"Week",fmt:"d mmm yyyy"}}),t=new Oe({props:{id:"exception",title:"Exception"}}),i=new Oe({props:{id:"detail",title:"Detail"}}),o=new Oe({props:{id:"action",title:"Suggested action"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),l=u(),x(i.$$.fragment),n=u(),x(o.$$.fragment)},l(m){g(a.$$.fragment,m),s=d(m),g(t.$$.fragment,m),l=d(m),g(i.$$.fragment,m),n=d(m),g(o.$$.fragment,m)},m(m,T){$(a,m,T),f(m,s,T),$(t,m,T),f(m,l,T),$(i,m,T),f(m,n,T),$(o,m,T),w=!0},p:ve,i(m){w||(_(a.$$.fragment,m),_(t.$$.fragment,m),_(i.$$.fragment,m),_(o.$$.fragment,m),w=!0)},o(m){h(a.$$.fragment,m),h(t.$$.fragment,m),h(i.$$.fragment,m),h(o.$$.fragment,m),w=!1},d(m){m&&(c(s),c(l),c(n)),v(a,m),v(t,m),v(i,m),v(o,m)}}}function Qt(p){let a;return{c(){a=Ye("Master schedule")},l(s){a=Ve(s,"Master schedule")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Wt(p){let a;return{c(){a=Ye("Scenarios")},l(s){a=Ve(s,"Scenarios")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Vt(p){let a,s='<li class="markdown"><strong class="markdown">Forward plan:</strong> re-run from current ERP stock, open orders and the demand plan through 2027.</li> <li class="markdown"><strong class="markdown">S&amp;OP (chase):</strong> production follows demand plus half a month of cover, up to capacity (3 × 300 m³ fermenters).</li> <li class="markdown"><strong class="markdown">Rough-cut capacity:</strong> fermenter hours needed vs available each week.</li> <li class="markdown"><strong class="markdown">Time fences:</strong> frozen = no changes; slushy = changes need planner approval.</li> <li class="markdown"><strong class="markdown">Projected stock:</strong> on hand + supply − demand (orders only inside the frozen zone, then the greater of forecast and orders).</li>';return{c(){a=z("ul"),a.innerHTML=s,this.h()},l(t){a=j(t,"UL",{class:!0,"data-svelte-h":!0}),oe(a)!=="svelte-1y0sp77"&&(a.innerHTML=s),this.h()},h(){y(a,"class","markdown")},m(t,l){f(t,a,l)},p:ve,d(t){t&&c(a)}}}function Yt(p){let a,s,t,l,i,n,o,w,m,T,D,H,ae="<small>Forward plan from current ERP stock, orders and the 2027 demand plan</small>",se,q,Q,$e,A,J,N,ge,W,ce,M,ne='<a href="#sop-plan-demand-production-and-capacity">S&amp;OP Plan: Demand, Production and Capacity</a>',re,Z,je="Predictive · monthly S&OP plan",fe,L,V,I,ze='<a href="#rough-cut-capacity-fermenter-load">Rough-Cut Capacity: Fermenter Load</a>',me,ee,le="Predictive · next 26 weeks · fermenters are the constraint",Y,U,_e,B,Se='<a href="#projected-available-balance">Projected Available Balance</a>',G,O,de="Predictive · projected stock vs safety stock",ue,K,he,k,De='<a href="#planner-action-messages">Planner Action Messages</a>',qe,xe,Ge="Prescriptive · plan exceptions and suggested actions",Me,we,Ae,ke,Le,be,He,ye,Ie,ie=typeof b<"u"&&b.title&&b.hide_title!==!0&&Mt();function wt(e,r){return typeof b<"u"&&b.title?Lt:At}let Ce=wt()(p),pe=typeof b=="object"&&Ht(),S=p[0]&&pt(p),P=p[1]&&ct(p),E=p[2]&&ft(p),R=p[3]&&mt(p),F=p[4]&&_t(p),C=p[5]&&dt(p);return Q=new Ne({props:{data:p[4],value:"load_13w",title:"Fermenter load, next 13 weeks",fmt:"pct0",link:"/supply/master-schedule"}}),A=new Ne({props:{data:p[4],value:"peak_month_util",title:"Peak month, 2027",fmt:"pct0",comparison:"peak_month",comparisonTitle:"",link:"/supply/scenarios"}}),N=new Ne({props:{data:p[4],value:"min_stock_t",title:"Lowest projected stock (t)",fmt:"num1",comparison:"min_stock_vs_ss",comparisonTitle:"t above safety stock",comparisonFmt:"num1",link:"/supply/master-schedule"}}),W=new Ne({props:{data:p[4],value:"open_actions",title:"Planner actions",fmt:"num0",link:"/supply/master-schedule"}}),L=new ot({props:{data:p[1],x:"month",y:["demand","production","capacity"],yFmt:"num0",yAxisTitle:"tonnes of powder",colorPalette:["#e8590c","#236aa4","#9aa5b1"],title:"Demand plan vs production plan vs capacity"}}),U=new qt({props:{data:p[2],x:"week",y:"load_h",series:"status",sort:"false",yAxisTitle:"fermenter hours",colorPalette:["#c92a2a","#236aa4"],title:"Weekly fermenter hours needed",$$slots:{default:[Nt]},$$scope:{ctx:p}}}),K=new ot({props:{data:p[3],x:"week",y:"projected_stock",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4"],title:"Projected powder stock vs safety stock",$$slots:{default:[Ut]},$$scope:{ctx:p}}}),we=new jt({props:{data:p[5],rows:"10",$$slots:{default:[Bt]},$$scope:{ctx:p}}}),ke=new lt({props:{url:"/supply/master-schedule",$$slots:{default:[Qt]},$$scope:{ctx:p}}}),be=new lt({props:{url:"/supply/scenarios",$$slots:{default:[Wt]},$$scope:{ctx:p}}}),ye=new Dt({props:{title:"Definitions",$$slots:{default:[Vt]},$$scope:{ctx:p}}}),{c(){ie&&ie.c(),a=u(),Ce.c(),s=z("meta"),t=z("meta"),pe&&pe.c(),l=Ue(),i=u(),S&&S.c(),n=u(),P&&P.c(),o=u(),E&&E.c(),w=u(),R&&R.c(),m=u(),F&&F.c(),T=u(),C&&C.c(),D=u(),H=z("div"),H.innerHTML=ae,se=u(),q=z("div"),x(Q.$$.fragment),$e=u(),x(A.$$.fragment),J=u(),x(N.$$.fragment),ge=u(),x(W.$$.fragment),ce=u(),M=z("h2"),M.innerHTML=ne,re=u(),Z=z("small"),Z.textContent=je,fe=u(),x(L.$$.fragment),V=u(),I=z("h2"),I.innerHTML=ze,me=u(),ee=z("small"),ee.textContent=le,Y=u(),x(U.$$.fragment),_e=u(),B=z("h2"),B.innerHTML=Se,G=u(),O=z("small"),O.textContent=de,ue=u(),x(K.$$.fragment),he=u(),k=z("h2"),k.innerHTML=De,qe=u(),xe=z("small"),xe.textContent=Ge,Me=u(),x(we.$$.fragment),Ae=u(),x(ke.$$.fragment),Le=u(),x(be.$$.fragment),He=u(),x(ye.$$.fragment),this.h()},l(e){ie&&ie.l(e),a=d(e);const r=bt("svelte-2igo1p",document.head);Ce.l(r),s=j(r,"META",{name:!0,content:!0}),t=j(r,"META",{name:!0,content:!0}),pe&&pe.l(r),l=Ue(),r.forEach(c),i=d(e),S&&S.l(e),n=d(e),P&&P.l(e),o=d(e),E&&E.l(e),w=d(e),R&&R.l(e),m=d(e),F&&F.l(e),T=d(e),C&&C.l(e),D=d(e),H=j(e,"DIV",{"data-svelte-h":!0}),oe(H)!=="svelte-1uvex23"&&(H.innerHTML=ae),se=d(e),q=j(e,"DIV",{class:!0});var te=ut(q);g(Q.$$.fragment,te),$e=d(te),g(A.$$.fragment,te),J=d(te),g(N.$$.fragment,te),ge=d(te),g(W.$$.fragment,te),te.forEach(c),ce=d(e),M=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),oe(M)!=="svelte-1mljkgc"&&(M.innerHTML=ne),re=d(e),Z=j(e,"SMALL",{"data-svelte-h":!0}),oe(Z)!=="svelte-1qtcoq0"&&(Z.textContent=je),fe=d(e),g(L.$$.fragment,e),V=d(e),I=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),oe(I)!=="svelte-bdiksy"&&(I.innerHTML=ze),me=d(e),ee=j(e,"SMALL",{"data-svelte-h":!0}),oe(ee)!=="svelte-170dn2m"&&(ee.textContent=le),Y=d(e),g(U.$$.fragment,e),_e=d(e),B=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),oe(B)!=="svelte-1hdvd51"&&(B.innerHTML=Se),G=d(e),O=j(e,"SMALL",{"data-svelte-h":!0}),oe(O)!=="svelte-lrs66l"&&(O.textContent=de),ue=d(e),g(K.$$.fragment,e),he=d(e),k=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),oe(k)!=="svelte-1wuom1a"&&(k.innerHTML=De),qe=d(e),xe=j(e,"SMALL",{"data-svelte-h":!0}),oe(xe)!=="svelte-1waw3lp"&&(xe.textContent=Ge),Me=d(e),g(we.$$.fragment,e),Ae=d(e),g(ke.$$.fragment,e),Le=d(e),g(be.$$.fragment,e),He=d(e),g(ye.$$.fragment,e),this.h()},h(){y(s,"name","twitter:card"),y(s,"content","summary_large_image"),y(t,"name","twitter:site"),y(t,"content","@evidence_dev"),y(q,"class","grid grid-cols-2 lg:grid-cols-4"),y(M,"class","markdown"),y(M,"id","sop-plan-demand-production-and-capacity"),y(I,"class","markdown"),y(I,"id","rough-cut-capacity-fermenter-load"),y(B,"class","markdown"),y(B,"id","projected-available-balance"),y(k,"class","markdown"),y(k,"id","planner-action-messages")},m(e,r){ie&&ie.m(e,r),f(e,a,r),Ce.m(document.head,null),Te(document.head,s),Te(document.head,t),pe&&pe.m(document.head,null),Te(document.head,l),f(e,i,r),S&&S.m(e,r),f(e,n,r),P&&P.m(e,r),f(e,o,r),E&&E.m(e,r),f(e,w,r),R&&R.m(e,r),f(e,m,r),F&&F.m(e,r),f(e,T,r),C&&C.m(e,r),f(e,D,r),f(e,H,r),f(e,se,r),f(e,q,r),$(Q,q,null),Te(q,$e),$(A,q,null),Te(q,J),$(N,q,null),Te(q,ge),$(W,q,null),f(e,ce,r),f(e,M,r),f(e,re,r),f(e,Z,r),f(e,fe,r),$(L,e,r),f(e,V,r),f(e,I,r),f(e,me,r),f(e,ee,r),f(e,Y,r),$(U,e,r),f(e,_e,r),f(e,B,r),f(e,G,r),f(e,O,r),f(e,ue,r),$(K,e,r),f(e,he,r),f(e,k,r),f(e,qe,r),f(e,xe,r),f(e,Me,r),$(we,e,r),f(e,Ae,r),$(ke,e,r),f(e,Le,r),$(be,e,r),f(e,He,r),$(ye,e,r),Ie=!0},p(e,r){typeof b<"u"&&b.title&&b.hide_title!==!0&&ie.p(e,r),Ce.p(e,r),typeof b=="object"&&pe.p(e,r),e[0]?S?(S.p(e,r),r[0]&1&&_(S,1)):(S=pt(e),S.c(),_(S,1),S.m(n.parentNode,n)):S&&(Ee(),h(S,1,1,()=>{S=null}),Pe()),e[1]?P?(P.p(e,r),r[0]&2&&_(P,1)):(P=ct(e),P.c(),_(P,1),P.m(o.parentNode,o)):P&&(Ee(),h(P,1,1,()=>{P=null}),Pe()),e[2]?E?(E.p(e,r),r[0]&4&&_(E,1)):(E=ft(e),E.c(),_(E,1),E.m(w.parentNode,w)):E&&(Ee(),h(E,1,1,()=>{E=null}),Pe()),e[3]?R?(R.p(e,r),r[0]&8&&_(R,1)):(R=mt(e),R.c(),_(R,1),R.m(m.parentNode,m)):R&&(Ee(),h(R,1,1,()=>{R=null}),Pe()),e[4]?F?(F.p(e,r),r[0]&16&&_(F,1)):(F=_t(e),F.c(),_(F,1),F.m(T.parentNode,T)):F&&(Ee(),h(F,1,1,()=>{F=null}),Pe()),e[5]?C?(C.p(e,r),r[0]&32&&_(C,1)):(C=dt(e),C.c(),_(C,1),C.m(D.parentNode,D)):C&&(Ee(),h(C,1,1,()=>{C=null}),Pe());const te={};r[0]&16&&(te.data=e[4]),Q.$set(te);const Ke={};r[0]&16&&(Ke.data=e[4]),A.$set(Ke);const Xe={};r[0]&16&&(Xe.data=e[4]),N.$set(Xe);const Je={};r[0]&16&&(Je.data=e[4]),W.$set(Je);const Ze={};r[0]&2&&(Ze.data=e[1]),L.$set(Ze);const Be={};r[0]&4&&(Be.data=e[2]),r[0]&4|r[1]&131072&&(Be.$$scope={dirty:r,ctx:e}),U.$set(Be);const Qe={};r[0]&8&&(Qe.data=e[3]),r[0]&9|r[1]&131072&&(Qe.$$scope={dirty:r,ctx:e}),K.$set(Qe);const We={};r[0]&32&&(We.data=e[5]),r[1]&131072&&(We.$$scope={dirty:r,ctx:e}),we.$set(We);const et={};r[1]&131072&&(et.$$scope={dirty:r,ctx:e}),ke.$set(et);const tt={};r[1]&131072&&(tt.$$scope={dirty:r,ctx:e}),be.$set(tt);const at={};r[1]&131072&&(at.$$scope={dirty:r,ctx:e}),ye.$set(at)},i(e){Ie||(_(S),_(P),_(E),_(R),_(F),_(C),_(Q.$$.fragment,e),_(A.$$.fragment,e),_(N.$$.fragment,e),_(W.$$.fragment,e),_(L.$$.fragment,e),_(U.$$.fragment,e),_(K.$$.fragment,e),_(we.$$.fragment,e),_(ke.$$.fragment,e),_(be.$$.fragment,e),_(ye.$$.fragment,e),Ie=!0)},o(e){h(S),h(P),h(E),h(R),h(F),h(C),h(Q.$$.fragment,e),h(A.$$.fragment,e),h(N.$$.fragment,e),h(W.$$.fragment,e),h(L.$$.fragment,e),h(U.$$.fragment,e),h(K.$$.fragment,e),h(we.$$.fragment,e),h(ke.$$.fragment,e),h(be.$$.fragment,e),h(ye.$$.fragment,e),Ie=!1},d(e){e&&(c(a),c(i),c(n),c(o),c(w),c(m),c(T),c(D),c(H),c(se),c(q),c(ce),c(M),c(re),c(Z),c(fe),c(V),c(I),c(me),c(ee),c(Y),c(_e),c(B),c(G),c(O),c(ue),c(he),c(k),c(qe),c(xe),c(Me),c(Ae),c(Le),c(He)),ie&&ie.d(e),Ce.d(e),c(s),c(t),pe&&pe.d(e),c(l),S&&S.d(e),P&&P.d(e),E&&E.d(e),R&&R.d(e),F&&F.d(e),C&&C.d(e),v(Q),v(A),v(N),v(W),v(L,e),v(U,e),v(K,e),v(we,e),v(ke,e),v(be,e),v(ye,e)}}}const b={title:"Supply planning"};function Gt(p,a,s){let t,l;st(p,Ct,k=>s(32,t=k)),st(p,rt,k=>s(38,l=k));let{data:i}=a,{data:n={},customFormattingSettings:o,__db:w,inputs:m}=i;yt(rt,l="7683a547cc0254e9327aada56467b87a",l);let T=zt(Rt(m));vt(T.subscribe(k=>m=k)),$t(Et,{getCustomFormats:()=>o.customFormats||[]});const D=(k,De)=>Ft(w.query,k,{query_name:De});St(D),t.params,gt(()=>!0);let H={initialData:void 0,initialError:void 0},ae=X`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`,se=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`;n.meta_data&&(n.meta_data instanceof Error?H.initialError=n.meta_data:H.initialData=n.meta_data,n.meta_columns&&(H.knownColumns=n.meta_columns));let q,Q=!1;const $e=Re.createReactive({callback:k=>{s(0,q=k)},execFn:D},{id:"meta",...H});$e(se,{noResolve:ae,...H}),globalThis[Symbol.for("meta")]={get value(){return q}};let A={initialData:void 0,initialError:void 0},J=X`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`,N=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`;n.sop_data&&(n.sop_data instanceof Error?A.initialError=n.sop_data:A.initialData=n.sop_data,n.sop_columns&&(A.knownColumns=n.sop_columns));let ge,W=!1;const ce=Re.createReactive({callback:k=>{s(1,ge=k)},execFn:D},{id:"sop",...A});ce(N,{noResolve:J,...A}),globalThis[Symbol.for("sop")]={get value(){return ge}};let M={initialData:void 0,initialError:void 0},ne=X`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`,re=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`;n.load_data&&(n.load_data instanceof Error?M.initialError=n.load_data:M.initialData=n.load_data,n.load_columns&&(M.knownColumns=n.load_columns));let Z,je=!1;const fe=Re.createReactive({callback:k=>{s(2,Z=k)},execFn:D},{id:"load",...M});fe(re,{noResolve:ne,...M}),globalThis[Symbol.for("load")]={get value(){return Z}};let L={initialData:void 0,initialError:void 0},V=X`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`,I=`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`;n.stock_data&&(n.stock_data instanceof Error?L.initialError=n.stock_data:L.initialData=n.stock_data,n.stock_columns&&(L.knownColumns=n.stock_columns));let ze,me=!1;const ee=Re.createReactive({callback:k=>{s(3,ze=k)},execFn:D},{id:"stock",...L});ee(I,{noResolve:V,...L}),globalThis[Symbol.for("stock")]={get value(){return ze}};let le={initialData:void 0,initialError:void 0},Y=X`select
    (select sum(load_h) / sum(capacity_h) from (select * from pps.plan_rccp where version = 'plan' order by week limit 13)) as load_13w,
    (select max(utilization) from pps.plan_sop where year(month) = year(max_month)) as peak_month_util,
    (select strftime(month, '%b %Y') from pps.plan_sop order by utilization desc limit 1) as peak_month,
    (select min(projected_available_balance) / 1000 from pps.plan_mps) as min_stock_t,
    (select (min(projected_available_balance) - max(safety_stock)) / 1000 from pps.plan_mps) as min_stock_vs_ss,
    (select count(*) from (select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week)) as open_actions
from (select max(month) as max_month from pps.plan_sop)`,U=`select
    (select sum(load_h) / sum(capacity_h) from (select * from pps.plan_rccp where version = 'plan' order by week limit 13)) as load_13w,
    (select max(utilization) from pps.plan_sop where year(month) = year(max_month)) as peak_month_util,
    (select strftime(month, '%b %Y') from pps.plan_sop order by utilization desc limit 1) as peak_month,
    (select min(projected_available_balance) / 1000 from pps.plan_mps) as min_stock_t,
    (select (min(projected_available_balance) - max(safety_stock)) / 1000 from pps.plan_mps) as min_stock_vs_ss,
    (select count(*) from (select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week)) as open_actions
from (select max(month) as max_month from pps.plan_sop)`;n.tiles_data&&(n.tiles_data instanceof Error?le.initialError=n.tiles_data:le.initialData=n.tiles_data,n.tiles_columns&&(le.knownColumns=n.tiles_columns));let _e,B=!1;const Se=Re.createReactive({callback:k=>{s(4,_e=k)},execFn:D},{id:"tiles",...le});Se(U,{noResolve:Y,...le}),globalThis[Symbol.for("tiles")]={get value(){return _e}};let G={initialData:void 0,initialError:void 0},O=X`select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week`,de=`select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week`;n.actions_data&&(n.actions_data instanceof Error?G.initialError=n.actions_data:G.initialData=n.actions_data,n.actions_columns&&(G.knownColumns=n.actions_columns));let ue,K=!1;const he=Re.createReactive({callback:k=>{s(5,ue=k)},execFn:D},{id:"actions",...G});return he(de,{noResolve:O,...G}),globalThis[Symbol.for("actions")]={get value(){return ue}},p.$$set=k=>{"data"in k&&s(6,i=k.data)},p.$$.update=()=>{p.$$.dirty[0]&64&&s(7,{data:n={},customFormattingSettings:o,__db:w}=i,n),p.$$.dirty[0]&128&&Pt.set(Object.keys(n).length>0),p.$$.dirty[1]&2&&t.params,p.$$.dirty[0]&3840&&(ae||!Q?ae||($e(se,{noResolve:ae,...H}),s(11,Q=!0)):$e(se,{noResolve:ae})),p.$$.dirty[0]&61440&&(J||!W?J||(ce(N,{noResolve:J,...A}),s(15,W=!0)):ce(N,{noResolve:J})),p.$$.dirty[0]&983040&&(ne||!je?ne||(fe(re,{noResolve:ne,...M}),s(19,je=!0)):fe(re,{noResolve:ne})),p.$$.dirty[0]&15728640&&(V||!me?V||(ee(I,{noResolve:V,...L}),s(23,me=!0)):ee(I,{noResolve:V})),p.$$.dirty[0]&251658240&&(Y||!B?Y||(Se(U,{noResolve:Y,...le}),s(27,B=!0)):Se(U,{noResolve:Y})),p.$$.dirty[0]&1879048192|p.$$.dirty[1]&1&&(O||!K?O||(he(de,{noResolve:O,...G}),s(31,K=!0)):he(de,{noResolve:O}))},s(9,ae=X`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(10,se=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(13,J=X`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(14,N=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(17,ne=X`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(18,re=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(21,V=X`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`),s(22,I=`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`),s(25,Y=X`select
    (select sum(load_h) / sum(capacity_h) from (select * from pps.plan_rccp where version = 'plan' order by week limit 13)) as load_13w,
    (select max(utilization) from pps.plan_sop where year(month) = year(max_month)) as peak_month_util,
    (select strftime(month, '%b %Y') from pps.plan_sop order by utilization desc limit 1) as peak_month,
    (select min(projected_available_balance) / 1000 from pps.plan_mps) as min_stock_t,
    (select (min(projected_available_balance) - max(safety_stock)) / 1000 from pps.plan_mps) as min_stock_vs_ss,
    (select count(*) from (select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week)) as open_actions
from (select max(month) as max_month from pps.plan_sop)`),s(26,U=`select
    (select sum(load_h) / sum(capacity_h) from (select * from pps.plan_rccp where version = 'plan' order by week limit 13)) as load_13w,
    (select max(utilization) from pps.plan_sop where year(month) = year(max_month)) as peak_month_util,
    (select strftime(month, '%b %Y') from pps.plan_sop order by utilization desc limit 1) as peak_month,
    (select min(projected_available_balance) / 1000 from pps.plan_mps) as min_stock_t,
    (select (min(projected_available_balance) - max(safety_stock)) / 1000 from pps.plan_mps) as min_stock_vs_ss,
    (select count(*) from (select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week)) as open_actions
from (select max(month) as max_month from pps.plan_sop)`),s(29,O=X`select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week`),s(30,de=`select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week`),[q,ge,Z,ze,_e,ue,i,n,H,ae,se,Q,A,J,N,W,M,ne,re,je,L,V,I,me,le,Y,U,B,G,O,de,K,t]}class fa extends xt{constructor(a){super(),Tt(this,a,Gt,Yt,kt,{data:6},null,[-1,-1])}}export{fa as component};
