import{s as yt,d as c,i as f,a as Ne,b,c as d,h as bt,e as j,f as Ue,g as ee,j as u,k as z,l as rt,m as vt,o as $t,n as gt,p as xt,q as $e,t as Ye,u as Ve,r as Tt}from"../chunks/scheduler.Dnia0ceK.js";import{S as jt,i as zt,d as v,t as h,a as _,c as Ee,m as $,b as g,e as x,g as Re}from"../chunks/index.B39gTGF3.js";import{D as St,C as Ie}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.6swvebp1.js";import{w as Et}from"../chunks/entry.Dd_MUYmd.js";import{e as Rt,s as Pt,Q as Pe,p as Ft,a as it,r as lt,C as Ct}from"../chunks/inferColumnTypes.qWxuCMnj.js";import{h as K}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as qt}from"../chunks/stores.D03UGOQq.js";import{L as ot}from"../chunks/LinkButton.oMZkqEAs.js";import{D as Dt}from"../chunks/Details.BcpdNZe6.js";import{Q as Fe}from"../chunks/QueryViewer.IWmkRbgh.js";import{B as Mt}from"../chunks/BarChart.NLg2P24u.js";import{B as Oe}from"../chunks/BigValue.B4lK1H8F.js";import{L as pt}from"../chunks/LineChart.BwLnOcDF.js";import{R as ct}from"../chunks/ReferenceArea.CCtjrR5k.js";import{R as wt}from"../chunks/ReferenceLine.F86U24jv.js";import{p as Lt}from"../chunks/profile.BW8tN6E9.js";function Ht(p){let a,s=y.title+"",t;return{c(){a=z("h1"),t=Ve(s),this.h()},l(i){a=j(i,"H1",{class:!0});var o=Tt(a);t=Ye(o,s),o.forEach(c),this.h()},h(){b(a,"class","title")},m(i,o){f(i,a,o),Ne(a,t)},p:$e,d(i){i&&c(a)}}}function At(p){return{c(){this.h()},l(a){this.h()},h(){document.title="Evidence"},m:$e,p:$e,d:$e}}function It(p){let a,s,t,i,o;return document.title=a=y.title,{c(){s=u(),t=z("meta"),i=u(),o=z("meta"),this.h()},l(r){s=d(r),t=j(r,"META",{property:!0,content:!0}),i=d(r),o=j(r,"META",{name:!0,content:!0}),this.h()},h(){var r,l;b(t,"property","og:title"),b(t,"content",((r=y.og)==null?void 0:r.title)??y.title),b(o,"name","twitter:title"),b(o,"content",((l=y.og)==null?void 0:l.title)??y.title)},m(r,l){f(r,s,l),f(r,t,l),f(r,i,l),f(r,o,l)},p(r,l){l&0&&a!==(a=y.title)&&(document.title=a)},d(r){r&&(c(s),c(t),c(i),c(o))}}}function Ot(p){var o,r;let a,s,t=(y.description||((o=y.og)==null?void 0:o.description))&&Nt(),i=((r=y.og)==null?void 0:r.image)&&Ut();return{c(){t&&t.c(),a=u(),i&&i.c(),s=Ue()},l(l){t&&t.l(l),a=d(l),i&&i.l(l),s=Ue()},m(l,w){t&&t.m(l,w),f(l,a,w),i&&i.m(l,w),f(l,s,w)},p(l,w){var m,T;(y.description||(m=y.og)!=null&&m.description)&&t.p(l,w),(T=y.og)!=null&&T.image&&i.p(l,w)},d(l){l&&(c(a),c(s)),t&&t.d(l),i&&i.d(l)}}}function Nt(p){let a,s,t,i,o;return{c(){a=z("meta"),s=u(),t=z("meta"),i=u(),o=z("meta"),this.h()},l(r){a=j(r,"META",{name:!0,content:!0}),s=d(r),t=j(r,"META",{property:!0,content:!0}),i=d(r),o=j(r,"META",{name:!0,content:!0}),this.h()},h(){var r,l,w;b(a,"name","description"),b(a,"content",y.description??((r=y.og)==null?void 0:r.description)),b(t,"property","og:description"),b(t,"content",((l=y.og)==null?void 0:l.description)??y.description),b(o,"name","twitter:description"),b(o,"content",((w=y.og)==null?void 0:w.description)??y.description)},m(r,l){f(r,a,l),f(r,s,l),f(r,t,l),f(r,i,l),f(r,o,l)},p:$e,d(r){r&&(c(a),c(s),c(t),c(i),c(o))}}}function Ut(p){let a,s,t;return{c(){a=z("meta"),s=u(),t=z("meta"),this.h()},l(i){a=j(i,"META",{property:!0,content:!0}),s=d(i),t=j(i,"META",{name:!0,content:!0}),this.h()},h(){var i,o;b(a,"property","og:image"),b(a,"content",it((i=y.og)==null?void 0:i.image)),b(t,"name","twitter:image"),b(t,"content",it((o=y.og)==null?void 0:o.image))},m(i,o){f(i,a,o),f(i,s,o),f(i,t,o)},p:$e,d(i){i&&(c(a),c(s),c(t))}}}function ft(p){let a,s;return a=new Fe({props:{queryID:"meta",queryResult:p[0]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const o={};i[0]&1&&(o.queryResult=t[0]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function mt(p){let a,s;return a=new Fe({props:{queryID:"sop",queryResult:p[1]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const o={};i[0]&2&&(o.queryResult=t[1]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function _t(p){let a,s;return a=new Fe({props:{queryID:"load",queryResult:p[2]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const o={};i[0]&4&&(o.queryResult=t[2]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function dt(p){let a,s;return a=new Fe({props:{queryID:"stock",queryResult:p[3]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const o={};i[0]&8&&(o.queryResult=t[3]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ut(p){let a,s;return a=new Fe({props:{queryID:"tiles",queryResult:p[4]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const o={};i[0]&16&&(o.queryResult=t[4]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ht(p){let a,s;return a=new Fe({props:{queryID:"actions",queryResult:p[5]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const o={};i[0]&32&&(o.queryResult=t[5]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Wt(p){let a,s;return a=new wt({props:{data:p[2].slice(0,1),y:"capacity_h",label:"Capacity",color:"warning",lineType:"dashed"}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,i){$(a,t,i),s=!0},p(t,i){const o={};i[0]&4&&(o.data=t[2].slice(0,1)),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Bt(p){let a,s,t,i,o,r;return a=new wt({props:{data:p[3].slice(0,1),y:"safety_stock",label:"Safety stock",color:"negative",lineType:"dashed"}}),t=new ct({props:{data:p[0],xMin:"plan_start",xMax:"dtf_end",label:"Frozen",color:"info"}}),o=new ct({props:{data:p[0],xMin:"dtf_end",xMax:"ptf_end",label:"Slushy",color:"warning"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),i=u(),x(o.$$.fragment)},l(l){g(a.$$.fragment,l),s=d(l),g(t.$$.fragment,l),i=d(l),g(o.$$.fragment,l)},m(l,w){$(a,l,w),f(l,s,w),$(t,l,w),f(l,i,w),$(o,l,w),r=!0},p(l,w){const m={};w[0]&8&&(m.data=l[3].slice(0,1)),a.$set(m);const T={};w[0]&1&&(T.data=l[0]),t.$set(T);const q={};w[0]&1&&(q.data=l[0]),o.$set(q)},i(l){r||(_(a.$$.fragment,l),_(t.$$.fragment,l),_(o.$$.fragment,l),r=!0)},o(l){h(a.$$.fragment,l),h(t.$$.fragment,l),h(o.$$.fragment,l),r=!1},d(l){l&&(c(s),c(i)),v(a,l),v(t,l),v(o,l)}}}function Qt(p){let a,s,t,i,o,r,l,w;return a=new Ie({props:{id:"week",title:"Week",fmt:"d mmm yyyy"}}),t=new Ie({props:{id:"exception",title:"Exception"}}),o=new Ie({props:{id:"detail",title:"Detail"}}),l=new Ie({props:{id:"action",title:"Suggested action"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),i=u(),x(o.$$.fragment),r=u(),x(l.$$.fragment)},l(m){g(a.$$.fragment,m),s=d(m),g(t.$$.fragment,m),i=d(m),g(o.$$.fragment,m),r=d(m),g(l.$$.fragment,m)},m(m,T){$(a,m,T),f(m,s,T),$(t,m,T),f(m,i,T),$(o,m,T),f(m,r,T),$(l,m,T),w=!0},p:$e,i(m){w||(_(a.$$.fragment,m),_(t.$$.fragment,m),_(o.$$.fragment,m),_(l.$$.fragment,m),w=!0)},o(m){h(a.$$.fragment,m),h(t.$$.fragment,m),h(o.$$.fragment,m),h(l.$$.fragment,m),w=!1},d(m){m&&(c(s),c(i),c(r)),v(a,m),v(t,m),v(o,m),v(l,m)}}}function Yt(p){let a;return{c(){a=Ve("Master schedule")},l(s){a=Ye(s,"Master schedule")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Vt(p){let a;return{c(){a=Ve("Scenarios")},l(s){a=Ye(s,"Scenarios")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Gt(p){let a,s='<li class="markdown"><strong class="markdown">Forward plan:</strong> re-run from current ERP stock, open orders and the demand plan through 2027.</li> <li class="markdown"><strong class="markdown">S&amp;OP (chase):</strong> production follows demand plus half a month of cover, up to capacity (3 × 300 m³ fermenters).</li> <li class="markdown"><strong class="markdown">Rough-cut capacity:</strong> fermenter hours needed vs available each week.</li> <li class="markdown"><strong class="markdown">Time fences:</strong> frozen = no changes; slushy = changes need planner approval.</li> <li class="markdown"><strong class="markdown">Projected stock:</strong> on hand + supply − demand (orders only inside the frozen zone, then the greater of forecast and orders).</li>';return{c(){a=z("ul"),a.innerHTML=s,this.h()},l(t){a=j(t,"UL",{class:!0,"data-svelte-h":!0}),ee(a)!=="svelte-1y0sp77"&&(a.innerHTML=s),this.h()},h(){b(a,"class","markdown")},m(t,i){f(t,a,i)},p:$e,d(t){t&&c(a)}}}function Kt(p){let a,s,t,i,o,r,l,w,m,T,q,M,te='<strong class="markdown">Can we make the plan, and where is the constraint?</strong>',ae,X,xe="<small>Forward plan from current ERP stock, orders and the 2027 demand plan</small>",pe,L,W,O,ce,B,fe,H,Q,A,Te='<a href="#demand-production-and-capacity">Demand, production and capacity</a>',me,J,se="Predictive · monthly S&OP plan",Y,N,_e,U,je='<a href="#fermenter-load-vs-capacity">Fermenter load vs capacity</a>',V,I,de="Predictive · next 26 weeks · fermenters are the constraint",ue,G,he,D,ne='<a href="#projected-finished-stock">Projected finished stock</a>',re,Z,ze="Predictive · projected stock vs safety stock",we,k,Se,ie,Ge='<a href="#what-should-the-planner-do">What should the planner do?</a>',qe,ge,Ke="Prescriptive · plan exceptions and suggested actions",De,ke,Me,ye,Le,be,He,ve,Ae,le=typeof y<"u"&&y.title&&y.hide_title!==!0&&Ht();function kt(e,n){return typeof y<"u"&&y.title?It:At}let Ce=kt()(p),oe=typeof y=="object"&&Ot(),S=p[0]&&ft(p),E=p[1]&&mt(p),R=p[2]&&_t(p),P=p[3]&&dt(p),F=p[4]&&ut(p),C=p[5]&&ht(p);return L=new Oe({props:{data:p[4],value:"load_13w",title:"Fermenter load, next 13 weeks",fmt:"pct0",link:"/supply/master-schedule"}}),O=new Oe({props:{data:p[4],value:"peak_month_util",title:"Peak month, 2027",fmt:"pct0",comparison:"peak_month",comparisonTitle:"",link:"/supply/scenarios"}}),B=new Oe({props:{data:p[4],value:"min_stock_t",title:"Lowest projected stock (t)",fmt:"num1",comparison:"min_stock_vs_ss",comparisonTitle:"t above safety stock",comparisonFmt:"num1",link:"/supply/master-schedule"}}),H=new Oe({props:{data:p[4],value:"open_actions",title:"Planner actions",fmt:"num0",link:"/supply/master-schedule"}}),N=new pt({props:{data:p[1],x:"month",y:["demand","production","capacity"],yFmt:"num0",yAxisTitle:"tonnes of powder",colorPalette:["#e8590c","#236aa4","#9aa5b1"],title:"Demand plan vs production plan vs capacity"}}),G=new Mt({props:{data:p[2],x:"week",y:"load_h",series:"status",sort:"false",yAxisTitle:"fermenter hours",colorPalette:["#c92a2a","#236aa4"],title:"Weekly fermenter hours needed",$$slots:{default:[Wt]},$$scope:{ctx:p}}}),k=new pt({props:{data:p[3],x:"week",y:"projected_stock",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4"],title:"Projected powder stock vs safety stock",$$slots:{default:[Bt]},$$scope:{ctx:p}}}),ke=new St({props:{data:p[5],rows:"10",$$slots:{default:[Qt]},$$scope:{ctx:p}}}),ye=new ot({props:{url:"/supply/master-schedule",$$slots:{default:[Yt]},$$scope:{ctx:p}}}),be=new ot({props:{url:"/supply/scenarios",$$slots:{default:[Vt]},$$scope:{ctx:p}}}),ve=new Dt({props:{title:"Definitions",$$slots:{default:[Gt]},$$scope:{ctx:p}}}),{c(){le&&le.c(),a=u(),Ce.c(),s=z("meta"),t=z("meta"),oe&&oe.c(),i=Ue(),o=u(),S&&S.c(),r=u(),E&&E.c(),l=u(),R&&R.c(),w=u(),P&&P.c(),m=u(),F&&F.c(),T=u(),C&&C.c(),q=u(),M=z("p"),M.innerHTML=te,ae=u(),X=z("div"),X.innerHTML=xe,pe=u(),x(L.$$.fragment),W=u(),x(O.$$.fragment),ce=u(),x(B.$$.fragment),fe=u(),x(H.$$.fragment),Q=u(),A=z("h2"),A.innerHTML=Te,me=u(),J=z("small"),J.textContent=se,Y=u(),x(N.$$.fragment),_e=u(),U=z("h2"),U.innerHTML=je,V=u(),I=z("small"),I.textContent=de,ue=u(),x(G.$$.fragment),he=u(),D=z("h2"),D.innerHTML=ne,re=u(),Z=z("small"),Z.textContent=ze,we=u(),x(k.$$.fragment),Se=u(),ie=z("h2"),ie.innerHTML=Ge,qe=u(),ge=z("small"),ge.textContent=Ke,De=u(),x(ke.$$.fragment),Me=u(),x(ye.$$.fragment),Le=u(),x(be.$$.fragment),He=u(),x(ve.$$.fragment),this.h()},l(e){le&&le.l(e),a=d(e);const n=bt("svelte-2igo1p",document.head);Ce.l(n),s=j(n,"META",{name:!0,content:!0}),t=j(n,"META",{name:!0,content:!0}),oe&&oe.l(n),i=Ue(),n.forEach(c),o=d(e),S&&S.l(e),r=d(e),E&&E.l(e),l=d(e),R&&R.l(e),w=d(e),P&&P.l(e),m=d(e),F&&F.l(e),T=d(e),C&&C.l(e),q=d(e),M=j(e,"P",{class:!0,"data-svelte-h":!0}),ee(M)!=="svelte-170lhyi"&&(M.innerHTML=te),ae=d(e),X=j(e,"DIV",{"data-svelte-h":!0}),ee(X)!=="svelte-1uvex23"&&(X.innerHTML=xe),pe=d(e),g(L.$$.fragment,e),W=d(e),g(O.$$.fragment,e),ce=d(e),g(B.$$.fragment,e),fe=d(e),g(H.$$.fragment,e),Q=d(e),A=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ee(A)!=="svelte-1n3fsyr"&&(A.innerHTML=Te),me=d(e),J=j(e,"SMALL",{"data-svelte-h":!0}),ee(J)!=="svelte-1qtcoq0"&&(J.textContent=se),Y=d(e),g(N.$$.fragment,e),_e=d(e),U=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ee(U)!=="svelte-1giirpt"&&(U.innerHTML=je),V=d(e),I=j(e,"SMALL",{"data-svelte-h":!0}),ee(I)!=="svelte-170dn2m"&&(I.textContent=de),ue=d(e),g(G.$$.fragment,e),he=d(e),D=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ee(D)!=="svelte-es97bw"&&(D.innerHTML=ne),re=d(e),Z=j(e,"SMALL",{"data-svelte-h":!0}),ee(Z)!=="svelte-lrs66l"&&(Z.textContent=ze),we=d(e),g(k.$$.fragment,e),Se=d(e),ie=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ee(ie)!=="svelte-qykcyc"&&(ie.innerHTML=Ge),qe=d(e),ge=j(e,"SMALL",{"data-svelte-h":!0}),ee(ge)!=="svelte-1waw3lp"&&(ge.textContent=Ke),De=d(e),g(ke.$$.fragment,e),Me=d(e),g(ye.$$.fragment,e),Le=d(e),g(be.$$.fragment,e),He=d(e),g(ve.$$.fragment,e),this.h()},h(){b(s,"name","twitter:card"),b(s,"content","summary_large_image"),b(t,"name","twitter:site"),b(t,"content","@evidence_dev"),b(M,"class","markdown"),b(A,"class","markdown"),b(A,"id","demand-production-and-capacity"),b(U,"class","markdown"),b(U,"id","fermenter-load-vs-capacity"),b(D,"class","markdown"),b(D,"id","projected-finished-stock"),b(ie,"class","markdown"),b(ie,"id","what-should-the-planner-do")},m(e,n){le&&le.m(e,n),f(e,a,n),Ce.m(document.head,null),Ne(document.head,s),Ne(document.head,t),oe&&oe.m(document.head,null),Ne(document.head,i),f(e,o,n),S&&S.m(e,n),f(e,r,n),E&&E.m(e,n),f(e,l,n),R&&R.m(e,n),f(e,w,n),P&&P.m(e,n),f(e,m,n),F&&F.m(e,n),f(e,T,n),C&&C.m(e,n),f(e,q,n),f(e,M,n),f(e,ae,n),f(e,X,n),f(e,pe,n),$(L,e,n),f(e,W,n),$(O,e,n),f(e,ce,n),$(B,e,n),f(e,fe,n),$(H,e,n),f(e,Q,n),f(e,A,n),f(e,me,n),f(e,J,n),f(e,Y,n),$(N,e,n),f(e,_e,n),f(e,U,n),f(e,V,n),f(e,I,n),f(e,ue,n),$(G,e,n),f(e,he,n),f(e,D,n),f(e,re,n),f(e,Z,n),f(e,we,n),$(k,e,n),f(e,Se,n),f(e,ie,n),f(e,qe,n),f(e,ge,n),f(e,De,n),$(ke,e,n),f(e,Me,n),$(ye,e,n),f(e,Le,n),$(be,e,n),f(e,He,n),$(ve,e,n),Ae=!0},p(e,n){typeof y<"u"&&y.title&&y.hide_title!==!0&&le.p(e,n),Ce.p(e,n),typeof y=="object"&&oe.p(e,n),e[0]?S?(S.p(e,n),n[0]&1&&_(S,1)):(S=ft(e),S.c(),_(S,1),S.m(r.parentNode,r)):S&&(Re(),h(S,1,1,()=>{S=null}),Ee()),e[1]?E?(E.p(e,n),n[0]&2&&_(E,1)):(E=mt(e),E.c(),_(E,1),E.m(l.parentNode,l)):E&&(Re(),h(E,1,1,()=>{E=null}),Ee()),e[2]?R?(R.p(e,n),n[0]&4&&_(R,1)):(R=_t(e),R.c(),_(R,1),R.m(w.parentNode,w)):R&&(Re(),h(R,1,1,()=>{R=null}),Ee()),e[3]?P?(P.p(e,n),n[0]&8&&_(P,1)):(P=dt(e),P.c(),_(P,1),P.m(m.parentNode,m)):P&&(Re(),h(P,1,1,()=>{P=null}),Ee()),e[4]?F?(F.p(e,n),n[0]&16&&_(F,1)):(F=ut(e),F.c(),_(F,1),F.m(T.parentNode,T)):F&&(Re(),h(F,1,1,()=>{F=null}),Ee()),e[5]?C?(C.p(e,n),n[0]&32&&_(C,1)):(C=ht(e),C.c(),_(C,1),C.m(q.parentNode,q)):C&&(Re(),h(C,1,1,()=>{C=null}),Ee());const Xe={};n[0]&16&&(Xe.data=e[4]),L.$set(Xe);const Je={};n[0]&16&&(Je.data=e[4]),O.$set(Je);const Ze={};n[0]&16&&(Ze.data=e[4]),B.$set(Ze);const et={};n[0]&16&&(et.data=e[4]),H.$set(et);const tt={};n[0]&2&&(tt.data=e[1]),N.$set(tt);const We={};n[0]&4&&(We.data=e[2]),n[0]&4|n[1]&131072&&(We.$$scope={dirty:n,ctx:e}),G.$set(We);const Be={};n[0]&8&&(Be.data=e[3]),n[0]&9|n[1]&131072&&(Be.$$scope={dirty:n,ctx:e}),k.$set(Be);const Qe={};n[0]&32&&(Qe.data=e[5]),n[1]&131072&&(Qe.$$scope={dirty:n,ctx:e}),ke.$set(Qe);const at={};n[1]&131072&&(at.$$scope={dirty:n,ctx:e}),ye.$set(at);const st={};n[1]&131072&&(st.$$scope={dirty:n,ctx:e}),be.$set(st);const nt={};n[1]&131072&&(nt.$$scope={dirty:n,ctx:e}),ve.$set(nt)},i(e){Ae||(_(S),_(E),_(R),_(P),_(F),_(C),_(L.$$.fragment,e),_(O.$$.fragment,e),_(B.$$.fragment,e),_(H.$$.fragment,e),_(N.$$.fragment,e),_(G.$$.fragment,e),_(k.$$.fragment,e),_(ke.$$.fragment,e),_(ye.$$.fragment,e),_(be.$$.fragment,e),_(ve.$$.fragment,e),Ae=!0)},o(e){h(S),h(E),h(R),h(P),h(F),h(C),h(L.$$.fragment,e),h(O.$$.fragment,e),h(B.$$.fragment,e),h(H.$$.fragment,e),h(N.$$.fragment,e),h(G.$$.fragment,e),h(k.$$.fragment,e),h(ke.$$.fragment,e),h(ye.$$.fragment,e),h(be.$$.fragment,e),h(ve.$$.fragment,e),Ae=!1},d(e){e&&(c(a),c(o),c(r),c(l),c(w),c(m),c(T),c(q),c(M),c(ae),c(X),c(pe),c(W),c(ce),c(fe),c(Q),c(A),c(me),c(J),c(Y),c(_e),c(U),c(V),c(I),c(ue),c(he),c(D),c(re),c(Z),c(we),c(Se),c(ie),c(qe),c(ge),c(De),c(Me),c(Le),c(He)),le&&le.d(e),Ce.d(e),c(s),c(t),oe&&oe.d(e),c(i),S&&S.d(e),E&&E.d(e),R&&R.d(e),P&&P.d(e),F&&F.d(e),C&&C.d(e),v(L,e),v(O,e),v(B,e),v(H,e),v(N,e),v(G,e),v(k,e),v(ke,e),v(ye,e),v(be,e),v(ve,e)}}}const y={title:"Supply planning"};function Xt(p,a,s){let t,i;rt(p,qt,k=>s(32,t=k)),rt(p,lt,k=>s(38,i=k));let{data:o}=a,{data:r={},customFormattingSettings:l,__db:w,inputs:m}=o;vt(lt,i="7683a547cc0254e9327aada56467b87a",i);let T=Rt(Et(m));$t(T.subscribe(k=>m=k)),gt(Ct,{getCustomFormats:()=>l.customFormats||[]});const q=(k,Se)=>Lt(w.query,k,{query_name:Se});Pt(q),t.params,xt(()=>!0);let M={initialData:void 0,initialError:void 0},te=K`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`,ae=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`;r.meta_data&&(r.meta_data instanceof Error?M.initialError=r.meta_data:M.initialData=r.meta_data,r.meta_columns&&(M.knownColumns=r.meta_columns));let X,xe=!1;const pe=Pe.createReactive({callback:k=>{s(0,X=k)},execFn:q},{id:"meta",...M});pe(ae,{noResolve:te,...M}),globalThis[Symbol.for("meta")]={get value(){return X}};let L={initialData:void 0,initialError:void 0},W=K`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`,O=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`;r.sop_data&&(r.sop_data instanceof Error?L.initialError=r.sop_data:L.initialData=r.sop_data,r.sop_columns&&(L.knownColumns=r.sop_columns));let ce,B=!1;const fe=Pe.createReactive({callback:k=>{s(1,ce=k)},execFn:q},{id:"sop",...L});fe(O,{noResolve:W,...L}),globalThis[Symbol.for("sop")]={get value(){return ce}};let H={initialData:void 0,initialError:void 0},Q=K`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`,A=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`;r.load_data&&(r.load_data instanceof Error?H.initialError=r.load_data:H.initialData=r.load_data,r.load_columns&&(H.knownColumns=r.load_columns));let Te,me=!1;const J=Pe.createReactive({callback:k=>{s(2,Te=k)},execFn:q},{id:"load",...H});J(A,{noResolve:Q,...H}),globalThis[Symbol.for("load")]={get value(){return Te}};let se={initialData:void 0,initialError:void 0},Y=K`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`,N=`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`;r.stock_data&&(r.stock_data instanceof Error?se.initialError=r.stock_data:se.initialData=r.stock_data,r.stock_columns&&(se.knownColumns=r.stock_columns));let _e,U=!1;const je=Pe.createReactive({callback:k=>{s(3,_e=k)},execFn:q},{id:"stock",...se});je(N,{noResolve:Y,...se}),globalThis[Symbol.for("stock")]={get value(){return _e}};let V={initialData:void 0,initialError:void 0},I=K`select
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
order by week`;r.actions_data&&(r.actions_data instanceof Error?D.initialError=r.actions_data:D.initialData=r.actions_data,r.actions_columns&&(D.knownColumns=r.actions_columns));let Z,ze=!1;const we=Pe.createReactive({callback:k=>{s(5,Z=k)},execFn:q},{id:"actions",...D});return we(re,{noResolve:ne,...D}),globalThis[Symbol.for("actions")]={get value(){return Z}},p.$$set=k=>{"data"in k&&s(6,o=k.data)},p.$$.update=()=>{p.$$.dirty[0]&64&&s(7,{data:r={},customFormattingSettings:l,__db:w}=o,r),p.$$.dirty[0]&128&&Ft.set(Object.keys(r).length>0),p.$$.dirty[1]&2&&t.params,p.$$.dirty[0]&3840&&(te||!xe?te||(pe(ae,{noResolve:te,...M}),s(11,xe=!0)):pe(ae,{noResolve:te})),p.$$.dirty[0]&61440&&(W||!B?W||(fe(O,{noResolve:W,...L}),s(15,B=!0)):fe(O,{noResolve:W})),p.$$.dirty[0]&983040&&(Q||!me?Q||(J(A,{noResolve:Q,...H}),s(19,me=!0)):J(A,{noResolve:Q})),p.$$.dirty[0]&15728640&&(Y||!U?Y||(je(N,{noResolve:Y,...se}),s(23,U=!0)):je(N,{noResolve:Y})),p.$$.dirty[0]&251658240&&(I||!G?I||(he(de,{noResolve:I,...V}),s(27,G=!0)):he(de,{noResolve:I})),p.$$.dirty[0]&1879048192|p.$$.dirty[1]&1&&(ne||!ze?ne||(we(re,{noResolve:ne,...D}),s(31,ze=!0)):we(re,{noResolve:ne}))},s(9,te=K`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(10,ae=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(13,W=K`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(14,O=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(17,Q=K`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(18,A=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(21,Y=K`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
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
order by week`),[X,ce,Te,_e,ue,Z,o,r,M,te,ae,xe,L,W,O,B,H,Q,A,me,se,Y,N,U,V,I,de,G,D,ne,re,ze,t]}class ua extends jt{constructor(a){super(),zt(this,a,Xt,Kt,yt,{data:6},null,[-1,-1])}}export{ua as component};
