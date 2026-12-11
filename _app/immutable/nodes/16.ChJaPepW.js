import{s as bt,d as c,i as f,a as Ne,b as y,c as d,h as yt,e as j,f as Ue,g as ee,j as u,k as z,l as rt,m as vt,o as $t,n as gt,p as xt,q as $e,t as Qe,u as Ve,r as Tt}from"../chunks/scheduler.CdKTb9HQ.js";import{S as jt,i as zt,d as v,t as h,a as _,c as Ee,m as $,b as g,e as x,g as Re}from"../chunks/index.Dh1cIiXe.js";import{D as St,C as Ie}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BzxPY0T8.js";import{w as Et}from"../chunks/entry.DQ4_0LxK.js";import{e as Rt,s as Pt,Q as Pe,p as Ft,a as it,r as ot,C as Ct}from"../chunks/inferColumnTypes.BlX6cAJe.js";import{h as K}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as qt}from"../chunks/stores.gZ1YKbYi.js";import{L as lt}from"../chunks/LinkButton.CDM6l3hv.js";import{D as Dt}from"../chunks/Details._2epIMmI.js";import{Q as Fe}from"../chunks/getCompletedData.s0XmpXlW.js";import{B as Mt}from"../chunks/BarChart.2EfLwh1t.js";import{B as Oe}from"../chunks/BigValue.Ci2MWB2h.js";import{L as pt}from"../chunks/LineChart.OWlo8AMc.js";import{R as ct}from"../chunks/ReferenceArea.CMNIX6yO.js";import{R as wt}from"../chunks/ReferenceLine.CsJqz9ZI.js";import{p as Lt}from"../chunks/profile.BW8tN6E9.js";function Ht(p){let a,s=b.title+"",t;return{c(){a=z("h1"),t=Ve(s),this.h()},l(i){a=j(i,"H1",{class:!0});var l=Tt(a);t=Qe(l,s),l.forEach(c),this.h()},h(){y(a,"class","title")},m(i,l){f(i,a,l),Ne(a,t)},p:$e,d(i){i&&c(a)}}}function At(p){return{c(){this.h()},l(a){this.h()},h(){document.title="Evidence"},m:$e,p:$e,d:$e}}function It(p){let a,s,t,i,l;return document.title=a=b.title,{c(){s=u(),t=z("meta"),i=u(),l=z("meta"),this.h()},l(r){s=d(r),t=j(r,"META",{property:!0,content:!0}),i=d(r),l=j(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;y(t,"property","og:title"),y(t,"content",((r=b.og)==null?void 0:r.title)??b.title),y(l,"name","twitter:title"),y(l,"content",((o=b.og)==null?void 0:o.title)??b.title)},m(r,o){f(r,s,o),f(r,t,o),f(r,i,o),f(r,l,o)},p(r,o){o&0&&a!==(a=b.title)&&(document.title=a)},d(r){r&&(c(s),c(t),c(i),c(l))}}}function Ot(p){var l,r;let a,s,t=(b.description||((l=b.og)==null?void 0:l.description))&&Nt(),i=((r=b.og)==null?void 0:r.image)&&Ut();return{c(){t&&t.c(),a=u(),i&&i.c(),s=Ue()},l(o){t&&t.l(o),a=d(o),i&&i.l(o),s=Ue()},m(o,w){t&&t.m(o,w),f(o,a,w),i&&i.m(o,w),f(o,s,w)},p(o,w){var m,T;(b.description||(m=b.og)!=null&&m.description)&&t.p(o,w),(T=b.og)!=null&&T.image&&i.p(o,w)},d(o){o&&(c(a),c(s)),t&&t.d(o),i&&i.d(o)}}}function Nt(p){let a,s,t,i,l;return{c(){a=z("meta"),s=u(),t=z("meta"),i=u(),l=z("meta"),this.h()},l(r){a=j(r,"META",{name:!0,content:!0}),s=d(r),t=j(r,"META",{property:!0,content:!0}),i=d(r),l=j(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o,w;y(a,"name","description"),y(a,"content",b.description??((r=b.og)==null?void 0:r.description)),y(t,"property","og:description"),y(t,"content",((o=b.og)==null?void 0:o.description)??b.description),y(l,"name","twitter:description"),y(l,"content",((w=b.og)==null?void 0:w.description)??b.description)},m(r,o){f(r,a,o),f(r,s,o),f(r,t,o),f(r,i,o),f(r,l,o)},p:$e,d(r){r&&(c(a),c(s),c(t),c(i),c(l))}}}function Ut(p){let a,s,t;return{c(){a=z("meta"),s=u(),t=z("meta"),this.h()},l(i){a=j(i,"META",{property:!0,content:!0}),s=d(i),t=j(i,"META",{name:!0,content:!0}),this.h()},h(){var i,l;y(a,"property","og:image"),y(a,"content",it((i=b.og)==null?void 0:i.image)),y(t,"name","twitter:image"),y(t,"content",it((l=b.og)==null?void 0:l.image))},m(i,l){f(i,a,l),f(i,s,l),f(i,t,l)},p:$e,d(i){i&&(c(a),c(s),c(t))}}}function ft(p){let a,s;return a=new Fe({props:{queryID:"meta",queryResult:p[0]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const l={};i[0]&1&&(l.queryResult=t[0]),a.$set(l)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function mt(p){let a,s;return a=new Fe({props:{queryID:"sop",queryResult:p[1]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const l={};i[0]&2&&(l.queryResult=t[1]),a.$set(l)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function _t(p){let a,s;return a=new Fe({props:{queryID:"load",queryResult:p[2]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const l={};i[0]&4&&(l.queryResult=t[2]),a.$set(l)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function dt(p){let a,s;return a=new Fe({props:{queryID:"stock",queryResult:p[3]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const l={};i[0]&8&&(l.queryResult=t[3]),a.$set(l)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ut(p){let a,s;return a=new Fe({props:{queryID:"tiles",queryResult:p[4]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const l={};i[0]&16&&(l.queryResult=t[4]),a.$set(l)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ht(p){let a,s;return a=new Fe({props:{queryID:"actions",queryResult:p[5]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const l={};i[0]&32&&(l.queryResult=t[5]),a.$set(l)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Bt(p){let a,s;return a=new wt({props:{data:p[2].slice(0,1),y:"capacity_h",label:"Capacity",color:"warning",lineType:"dashed"}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const l={};i[0]&4&&(l.data=t[2].slice(0,1)),a.$set(l)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Wt(p){let a,s,t,i,l,r;return a=new wt({props:{data:p[3].slice(0,1),y:"safety_stock",label:"Safety stock",color:"negative",lineType:"dashed"}}),t=new ct({props:{data:p[0],xMin:"plan_start",xMax:"dtf_end",label:"Frozen",color:"info"}}),l=new ct({props:{data:p[0],xMin:"dtf_end",xMax:"ptf_end",label:"Slushy",color:"warning"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),i=u(),x(l.$$.fragment)},l(o){g(a.$$.fragment,o),s=d(o),g(t.$$.fragment,o),i=d(o),g(l.$$.fragment,o)},m(o,w){$(a,o,w),f(o,s,w),$(t,o,w),f(o,i,w),$(l,o,w),r=!0},p(o,w){const m={};w[0]&8&&(m.data=o[3].slice(0,1)),a.$set(m);const T={};w[0]&1&&(T.data=o[0]),t.$set(T);const q={};w[0]&1&&(q.data=o[0]),l.$set(q)},i(o){r||(_(a.$$.fragment,o),_(t.$$.fragment,o),_(l.$$.fragment,o),r=!0)},o(o){h(a.$$.fragment,o),h(t.$$.fragment,o),h(l.$$.fragment,o),r=!1},d(o){o&&(c(s),c(i)),v(a,o),v(t,o),v(l,o)}}}function Yt(p){let a,s,t,i,l,r,o,w;return a=new Ie({props:{id:"week",title:"Week",fmt:"d mmm yyyy"}}),t=new Ie({props:{id:"exception",title:"Exception"}}),l=new Ie({props:{id:"detail",title:"Detail"}}),o=new Ie({props:{id:"action",title:"Suggested action"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),i=u(),x(l.$$.fragment),r=u(),x(o.$$.fragment)},l(m){g(a.$$.fragment,m),s=d(m),g(t.$$.fragment,m),i=d(m),g(l.$$.fragment,m),r=d(m),g(o.$$.fragment,m)},m(m,T){$(a,m,T),f(m,s,T),$(t,m,T),f(m,i,T),$(l,m,T),f(m,r,T),$(o,m,T),w=!0},p:$e,i(m){w||(_(a.$$.fragment,m),_(t.$$.fragment,m),_(l.$$.fragment,m),_(o.$$.fragment,m),w=!0)},o(m){h(a.$$.fragment,m),h(t.$$.fragment,m),h(l.$$.fragment,m),h(o.$$.fragment,m),w=!1},d(m){m&&(c(s),c(i),c(r)),v(a,m),v(t,m),v(l,m),v(o,m)}}}function Qt(p){let a;return{c(){a=Ve("Master schedule: week by week, available-to-promise")},l(s){a=Qe(s,"Master schedule: week by week, available-to-promise")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Vt(p){let a;return{c(){a=Ve("Scenarios: pipeline and a fourth fermenter")},l(s){a=Qe(s,"Scenarios: pipeline and a fourth fermenter")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Gt(p){let a,s=`<li class="markdown"><strong class="markdown">Forward plan:</strong> the engine re-run from the ERP position at the end of the actuals:
stock on hand, open customer and purchase orders, fermented broth waiting for downstream
(a firm powder receipt in week 1), and the ERP demand plan through December 2027.</li> <li class="markdown"><strong class="markdown">S&amp;OP (chase):</strong> monthly production follows demand while keeping half a month of
cover, capped by fermenter capacity (3 × 300 m³, 144 h per batch, 96% uptime).</li> <li class="markdown"><strong class="markdown">Rough-cut capacity:</strong> fermenter hours needed per week for the planned batches vs
hours available. Batches move earlier to smooth peaks; the current week can&#39;t move.</li> <li class="markdown"><strong class="markdown">Time fences:</strong> frozen = inside the demand time fence (customer orders only, no
changes); slushy = inside the planning time fence (changes need a planner&#39;s approval).</li> <li class="markdown"><strong class="markdown">Projected stock:</strong> on hand + firm + planned supply − projected demand: booked orders
only inside the demand time fence, then the greater of forecast and orders.</li>`;return{c(){a=z("ul"),a.innerHTML=s,this.h()},l(t){a=j(t,"UL",{class:!0,"data-svelte-h":!0}),ee(a)!=="svelte-1i8264a"&&(a.innerHTML=s),this.h()},h(){y(a,"class","markdown")},m(t,i){f(t,a,i)},p:$e,d(t){t&&c(a)}}}function Kt(p){let a,s,t,i,l,r,o,w,m,T,q,M,te='<strong class="markdown">Can we make what&#39;s planned over the next 12 months, and where is the constraint?</strong>',ae,X,xe="<small>Forward plan re-run from the ERP: stock on hand, open orders and the FY2027 demand plan · each tile opens its detail</small>",pe,L,B,O,ce,W,fe,H,Y,A,Te='<a href="#demand-production-and-capacity">Demand, production and capacity</a>',me,J,se="Predictive · S&OP by month: the production plan chases the demand plan within fermenter capacity",Q,N,_e,U,je='<a href="#fermenter-load-vs-capacity">Fermenter load vs capacity</a>',V,I,de="Predictive · rough-cut capacity, next 26 weeks: the fermenters are the plant's constraint",ue,G,he,D,ne='<a href="#projected-finished-stock">Projected finished stock</a>',re,Z,ze="Predictive · projected available balance against safety stock · frozen and slushy zones are inside the time fences",we,k,Se,ie,Ge='<a href="#what-should-the-planner-do">What should the planner do?</a>',qe,ge,Ke="Prescriptive · exceptions from the plan and the scenarios, with a suggested action",De,ke,Me,be,Le,ye,He,ve,Ae,oe=typeof b<"u"&&b.title&&b.hide_title!==!0&&Ht();function kt(e,n){return typeof b<"u"&&b.title?It:At}let Ce=kt()(p),le=typeof b=="object"&&Ot(),S=p[0]&&ft(p),E=p[1]&&mt(p),R=p[2]&&_t(p),P=p[3]&&dt(p),F=p[4]&&ut(p),C=p[5]&&ht(p);return L=new Oe({props:{data:p[4],value:"load_13w",title:"Fermenter load, next 13 weeks",fmt:"pct0",link:"/supply/master-schedule"}}),O=new Oe({props:{data:p[4],value:"peak_month_util",title:"Peak month, FY2027",fmt:"pct0",comparison:"peak_month",comparisonTitle:"",link:"/supply/scenarios"}}),W=new Oe({props:{data:p[4],value:"min_stock_t",title:"Lowest projected stock (t)",fmt:"num1",comparison:"min_stock_vs_ss",comparisonTitle:"t above safety stock",comparisonFmt:"num1",link:"/supply/master-schedule"}}),H=new Oe({props:{data:p[4],value:"open_actions",title:"Planner actions",fmt:"num0",link:"/supply/master-schedule"}}),N=new pt({props:{data:p[1],x:"month",y:["demand","production","capacity"],yFmt:"num0",yAxisTitle:"tonnes of powder",colorPalette:["#e8590c","#236aa4","#9aa5b1"],title:"Demand plan vs production plan vs capacity"}}),G=new Mt({props:{data:p[2],x:"week",y:"load_h",series:"status",sort:"false",yAxisTitle:"fermenter hours",colorPalette:["#c92a2a","#236aa4"],title:"Weekly fermenter hours needed",$$slots:{default:[Bt]},$$scope:{ctx:p}}}),k=new pt({props:{data:p[3],x:"week",y:"projected_stock",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4"],title:"Projected powder stock vs safety stock",$$slots:{default:[Wt]},$$scope:{ctx:p}}}),ke=new St({props:{data:p[5],rows:"10",$$slots:{default:[Yt]},$$scope:{ctx:p}}}),be=new lt({props:{url:"/supply/master-schedule",$$slots:{default:[Qt]},$$scope:{ctx:p}}}),ye=new lt({props:{url:"/supply/scenarios",$$slots:{default:[Vt]},$$scope:{ctx:p}}}),ve=new Dt({props:{title:"Definitions",$$slots:{default:[Gt]},$$scope:{ctx:p}}}),{c(){oe&&oe.c(),a=u(),Ce.c(),s=z("meta"),t=z("meta"),le&&le.c(),i=Ue(),l=u(),S&&S.c(),r=u(),E&&E.c(),o=u(),R&&R.c(),w=u(),P&&P.c(),m=u(),F&&F.c(),T=u(),C&&C.c(),q=u(),M=z("p"),M.innerHTML=te,ae=u(),X=z("div"),X.innerHTML=xe,pe=u(),x(L.$$.fragment),B=u(),x(O.$$.fragment),ce=u(),x(W.$$.fragment),fe=u(),x(H.$$.fragment),Y=u(),A=z("h2"),A.innerHTML=Te,me=u(),J=z("small"),J.textContent=se,Q=u(),x(N.$$.fragment),_e=u(),U=z("h2"),U.innerHTML=je,V=u(),I=z("small"),I.textContent=de,ue=u(),x(G.$$.fragment),he=u(),D=z("h2"),D.innerHTML=ne,re=u(),Z=z("small"),Z.textContent=ze,we=u(),x(k.$$.fragment),Se=u(),ie=z("h2"),ie.innerHTML=Ge,qe=u(),ge=z("small"),ge.textContent=Ke,De=u(),x(ke.$$.fragment),Me=u(),x(be.$$.fragment),Le=u(),x(ye.$$.fragment),He=u(),x(ve.$$.fragment),this.h()},l(e){oe&&oe.l(e),a=d(e);const n=yt("svelte-2igo1p",document.head);Ce.l(n),s=j(n,"META",{name:!0,content:!0}),t=j(n,"META",{name:!0,content:!0}),le&&le.l(n),i=Ue(),n.forEach(c),l=d(e),S&&S.l(e),r=d(e),E&&E.l(e),o=d(e),R&&R.l(e),w=d(e),P&&P.l(e),m=d(e),F&&F.l(e),T=d(e),C&&C.l(e),q=d(e),M=j(e,"P",{class:!0,"data-svelte-h":!0}),ee(M)!=="svelte-1tes3a8"&&(M.innerHTML=te),ae=d(e),X=j(e,"DIV",{"data-svelte-h":!0}),ee(X)!=="svelte-142g3f7"&&(X.innerHTML=xe),pe=d(e),g(L.$$.fragment,e),B=d(e),g(O.$$.fragment,e),ce=d(e),g(W.$$.fragment,e),fe=d(e),g(H.$$.fragment,e),Y=d(e),A=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ee(A)!=="svelte-1n3fsyr"&&(A.innerHTML=Te),me=d(e),J=j(e,"SMALL",{"data-svelte-h":!0}),ee(J)!=="svelte-1vhlya3"&&(J.textContent=se),Q=d(e),g(N.$$.fragment,e),_e=d(e),U=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ee(U)!=="svelte-1giirpt"&&(U.innerHTML=je),V=d(e),I=j(e,"SMALL",{"data-svelte-h":!0}),ee(I)!=="svelte-vmjkjh"&&(I.textContent=de),ue=d(e),g(G.$$.fragment,e),he=d(e),D=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ee(D)!=="svelte-es97bw"&&(D.innerHTML=ne),re=d(e),Z=j(e,"SMALL",{"data-svelte-h":!0}),ee(Z)!=="svelte-1qqiumf"&&(Z.textContent=ze),we=d(e),g(k.$$.fragment,e),Se=d(e),ie=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ee(ie)!=="svelte-qykcyc"&&(ie.innerHTML=Ge),qe=d(e),ge=j(e,"SMALL",{"data-svelte-h":!0}),ee(ge)!=="svelte-bgpmsg"&&(ge.textContent=Ke),De=d(e),g(ke.$$.fragment,e),Me=d(e),g(be.$$.fragment,e),Le=d(e),g(ye.$$.fragment,e),He=d(e),g(ve.$$.fragment,e),this.h()},h(){y(s,"name","twitter:card"),y(s,"content","summary_large_image"),y(t,"name","twitter:site"),y(t,"content","@evidence_dev"),y(M,"class","markdown"),y(A,"class","markdown"),y(A,"id","demand-production-and-capacity"),y(U,"class","markdown"),y(U,"id","fermenter-load-vs-capacity"),y(D,"class","markdown"),y(D,"id","projected-finished-stock"),y(ie,"class","markdown"),y(ie,"id","what-should-the-planner-do")},m(e,n){oe&&oe.m(e,n),f(e,a,n),Ce.m(document.head,null),Ne(document.head,s),Ne(document.head,t),le&&le.m(document.head,null),Ne(document.head,i),f(e,l,n),S&&S.m(e,n),f(e,r,n),E&&E.m(e,n),f(e,o,n),R&&R.m(e,n),f(e,w,n),P&&P.m(e,n),f(e,m,n),F&&F.m(e,n),f(e,T,n),C&&C.m(e,n),f(e,q,n),f(e,M,n),f(e,ae,n),f(e,X,n),f(e,pe,n),$(L,e,n),f(e,B,n),$(O,e,n),f(e,ce,n),$(W,e,n),f(e,fe,n),$(H,e,n),f(e,Y,n),f(e,A,n),f(e,me,n),f(e,J,n),f(e,Q,n),$(N,e,n),f(e,_e,n),f(e,U,n),f(e,V,n),f(e,I,n),f(e,ue,n),$(G,e,n),f(e,he,n),f(e,D,n),f(e,re,n),f(e,Z,n),f(e,we,n),$(k,e,n),f(e,Se,n),f(e,ie,n),f(e,qe,n),f(e,ge,n),f(e,De,n),$(ke,e,n),f(e,Me,n),$(be,e,n),f(e,Le,n),$(ye,e,n),f(e,He,n),$(ve,e,n),Ae=!0},p(e,n){typeof b<"u"&&b.title&&b.hide_title!==!0&&oe.p(e,n),Ce.p(e,n),typeof b=="object"&&le.p(e,n),e[0]?S?(S.p(e,n),n[0]&1&&_(S,1)):(S=ft(e),S.c(),_(S,1),S.m(r.parentNode,r)):S&&(Re(),h(S,1,1,()=>{S=null}),Ee()),e[1]?E?(E.p(e,n),n[0]&2&&_(E,1)):(E=mt(e),E.c(),_(E,1),E.m(o.parentNode,o)):E&&(Re(),h(E,1,1,()=>{E=null}),Ee()),e[2]?R?(R.p(e,n),n[0]&4&&_(R,1)):(R=_t(e),R.c(),_(R,1),R.m(w.parentNode,w)):R&&(Re(),h(R,1,1,()=>{R=null}),Ee()),e[3]?P?(P.p(e,n),n[0]&8&&_(P,1)):(P=dt(e),P.c(),_(P,1),P.m(m.parentNode,m)):P&&(Re(),h(P,1,1,()=>{P=null}),Ee()),e[4]?F?(F.p(e,n),n[0]&16&&_(F,1)):(F=ut(e),F.c(),_(F,1),F.m(T.parentNode,T)):F&&(Re(),h(F,1,1,()=>{F=null}),Ee()),e[5]?C?(C.p(e,n),n[0]&32&&_(C,1)):(C=ht(e),C.c(),_(C,1),C.m(q.parentNode,q)):C&&(Re(),h(C,1,1,()=>{C=null}),Ee());const Xe={};n[0]&16&&(Xe.data=e[4]),L.$set(Xe);const Je={};n[0]&16&&(Je.data=e[4]),O.$set(Je);const Ze={};n[0]&16&&(Ze.data=e[4]),W.$set(Ze);const et={};n[0]&16&&(et.data=e[4]),H.$set(et);const tt={};n[0]&2&&(tt.data=e[1]),N.$set(tt);const Be={};n[0]&4&&(Be.data=e[2]),n[0]&4|n[1]&131072&&(Be.$$scope={dirty:n,ctx:e}),G.$set(Be);const We={};n[0]&8&&(We.data=e[3]),n[0]&9|n[1]&131072&&(We.$$scope={dirty:n,ctx:e}),k.$set(We);const Ye={};n[0]&32&&(Ye.data=e[5]),n[1]&131072&&(Ye.$$scope={dirty:n,ctx:e}),ke.$set(Ye);const at={};n[1]&131072&&(at.$$scope={dirty:n,ctx:e}),be.$set(at);const st={};n[1]&131072&&(st.$$scope={dirty:n,ctx:e}),ye.$set(st);const nt={};n[1]&131072&&(nt.$$scope={dirty:n,ctx:e}),ve.$set(nt)},i(e){Ae||(_(S),_(E),_(R),_(P),_(F),_(C),_(L.$$.fragment,e),_(O.$$.fragment,e),_(W.$$.fragment,e),_(H.$$.fragment,e),_(N.$$.fragment,e),_(G.$$.fragment,e),_(k.$$.fragment,e),_(ke.$$.fragment,e),_(be.$$.fragment,e),_(ye.$$.fragment,e),_(ve.$$.fragment,e),Ae=!0)},o(e){h(S),h(E),h(R),h(P),h(F),h(C),h(L.$$.fragment,e),h(O.$$.fragment,e),h(W.$$.fragment,e),h(H.$$.fragment,e),h(N.$$.fragment,e),h(G.$$.fragment,e),h(k.$$.fragment,e),h(ke.$$.fragment,e),h(be.$$.fragment,e),h(ye.$$.fragment,e),h(ve.$$.fragment,e),Ae=!1},d(e){e&&(c(a),c(l),c(r),c(o),c(w),c(m),c(T),c(q),c(M),c(ae),c(X),c(pe),c(B),c(ce),c(fe),c(Y),c(A),c(me),c(J),c(Q),c(_e),c(U),c(V),c(I),c(ue),c(he),c(D),c(re),c(Z),c(we),c(Se),c(ie),c(qe),c(ge),c(De),c(Me),c(Le),c(He)),oe&&oe.d(e),Ce.d(e),c(s),c(t),le&&le.d(e),c(i),S&&S.d(e),E&&E.d(e),R&&R.d(e),P&&P.d(e),F&&F.d(e),C&&C.d(e),v(L,e),v(O,e),v(W,e),v(H,e),v(N,e),v(G,e),v(k,e),v(ke,e),v(be,e),v(ye,e),v(ve,e)}}}const b={title:"Supply planning"};function Xt(p,a,s){let t,i;rt(p,qt,k=>s(32,t=k)),rt(p,ot,k=>s(38,i=k));let{data:l}=a,{data:r={},customFormattingSettings:o,__db:w,inputs:m}=l;vt(ot,i="7683a547cc0254e9327aada56467b87a",i);let T=Rt(Et(m));$t(T.subscribe(k=>m=k)),gt(Ct,{getCustomFormats:()=>o.customFormats||[]});const q=(k,Se)=>Lt(w.query,k,{query_name:Se});Pt(q),t.params,xt(()=>!0);let M={initialData:void 0,initialError:void 0},te=K`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`,ae=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`;r.meta_data&&(r.meta_data instanceof Error?M.initialError=r.meta_data:M.initialData=r.meta_data,r.meta_columns&&(M.knownColumns=r.meta_columns));let X,xe=!1;const pe=Pe.createReactive({callback:k=>{s(0,X=k)},execFn:q},{id:"meta",...M});pe(ae,{noResolve:te,...M}),globalThis[Symbol.for("meta")]={get value(){return X}};let L={initialData:void 0,initialError:void 0},B=K`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`,O=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`;r.sop_data&&(r.sop_data instanceof Error?L.initialError=r.sop_data:L.initialData=r.sop_data,r.sop_columns&&(L.knownColumns=r.sop_columns));let ce,W=!1;const fe=Pe.createReactive({callback:k=>{s(1,ce=k)},execFn:q},{id:"sop",...L});fe(O,{noResolve:B,...L}),globalThis[Symbol.for("sop")]={get value(){return ce}};let H={initialData:void 0,initialError:void 0},Y=K`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`,A=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`;r.load_data&&(r.load_data instanceof Error?H.initialError=r.load_data:H.initialData=r.load_data,r.load_columns&&(H.knownColumns=r.load_columns));let Te,me=!1;const J=Pe.createReactive({callback:k=>{s(2,Te=k)},execFn:q},{id:"load",...H});J(A,{noResolve:Y,...H}),globalThis[Symbol.for("load")]={get value(){return Te}};let se={initialData:void 0,initialError:void 0},Q=K`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`,N=`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`;r.stock_data&&(r.stock_data instanceof Error?se.initialError=r.stock_data:se.initialData=r.stock_data,r.stock_columns&&(se.knownColumns=r.stock_columns));let _e,U=!1;const je=Pe.createReactive({callback:k=>{s(3,_e=k)},execFn:q},{id:"stock",...se});je(N,{noResolve:Q,...se}),globalThis[Symbol.for("stock")]={get value(){return _e}};let V={initialData:void 0,initialError:void 0},I=K`select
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
from (select max(month) as max_month from pps.plan_sop)`,de=`select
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
from (select max(month) as max_month from pps.plan_sop)`;r.tiles_data&&(r.tiles_data instanceof Error?V.initialError=r.tiles_data:V.initialData=r.tiles_data,r.tiles_columns&&(V.knownColumns=r.tiles_columns));let ue,G=!1;const he=Pe.createReactive({callback:k=>{s(4,ue=k)},execFn:q},{id:"tiles",...V});he(de,{noResolve:I,...V}),globalThis[Symbol.for("tiles")]={get value(){return ue}};let D={initialData:void 0,initialError:void 0},ne=K`select week, 'Fermenters over capacity' as exception,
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
order by week`,re=`select week, 'Fermenters over capacity' as exception,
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
order by week`;r.actions_data&&(r.actions_data instanceof Error?D.initialError=r.actions_data:D.initialData=r.actions_data,r.actions_columns&&(D.knownColumns=r.actions_columns));let Z,ze=!1;const we=Pe.createReactive({callback:k=>{s(5,Z=k)},execFn:q},{id:"actions",...D});return we(re,{noResolve:ne,...D}),globalThis[Symbol.for("actions")]={get value(){return Z}},p.$$set=k=>{"data"in k&&s(6,l=k.data)},p.$$.update=()=>{p.$$.dirty[0]&64&&s(7,{data:r={},customFormattingSettings:o,__db:w}=l,r),p.$$.dirty[0]&128&&Ft.set(Object.keys(r).length>0),p.$$.dirty[1]&2&&t.params,p.$$.dirty[0]&3840&&(te||!xe?te||(pe(ae,{noResolve:te,...M}),s(11,xe=!0)):pe(ae,{noResolve:te})),p.$$.dirty[0]&61440&&(B||!W?B||(fe(O,{noResolve:B,...L}),s(15,W=!0)):fe(O,{noResolve:B})),p.$$.dirty[0]&983040&&(Y||!me?Y||(J(A,{noResolve:Y,...H}),s(19,me=!0)):J(A,{noResolve:Y})),p.$$.dirty[0]&15728640&&(Q||!U?Q||(je(N,{noResolve:Q,...se}),s(23,U=!0)):je(N,{noResolve:Q})),p.$$.dirty[0]&251658240&&(I||!G?I||(he(de,{noResolve:I,...V}),s(27,G=!0)):he(de,{noResolve:I})),p.$$.dirty[0]&1879048192|p.$$.dirty[1]&1&&(ne||!ze?ne||(we(re,{noResolve:ne,...D}),s(31,ze=!0)):we(re,{noResolve:ne}))},s(9,te=K`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(10,ae=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(13,B=K`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(14,O=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(17,Y=K`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(18,A=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(21,Q=K`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`),s(22,N=`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`),s(25,I=K`select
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
from (select max(month) as max_month from pps.plan_sop)`),s(26,de=`select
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
from (select max(month) as max_month from pps.plan_sop)`),s(29,ne=K`select week, 'Fermenters over capacity' as exception,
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
order by week`),s(30,re=`select week, 'Fermenters over capacity' as exception,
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
order by week`),[X,ce,Te,_e,ue,Z,l,r,M,te,ae,xe,L,B,O,W,H,Y,A,me,se,Q,N,U,V,I,de,G,D,ne,re,ze,t]}class ua extends jt{constructor(a){super(),zt(this,a,Xt,Kt,bt,{data:6},null,[-1,-1])}}export{ua as component};
