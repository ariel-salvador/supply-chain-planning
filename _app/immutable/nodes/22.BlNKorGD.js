import{s as kt,d as c,i as f,a as Te,b as y,c as d,h as bt,e as j,f as Ue,g as ie,j as ut,k as u,l as z,m as st,n as yt,o as vt,p as $t,q as gt,r as ve,t as Ve,u as Ye}from"../chunks/scheduler.D28wGGrr.js";import{S as xt,i as Tt,d as v,t as h,a as _,c as Ee,m as $,b as g,e as x,g as Re}from"../chunks/index.3rNMAWMp.js";import{D as jt,e as zt,s as Pt,Q as Me,p as Et,C as Oe,a as nt,r as lt,b as Rt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CutyXMmq.js";import{w as Mt}from"../chunks/entry.gGiMWCg9.js";import{h as X,p as Ft}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as St}from"../chunks/stores.D9Z8TF-f.js";import{L as ot}from"../chunks/LinkButton.DsQ3FGkG.js";import{D as Ct}from"../chunks/Details.BUrJb_xe.js";import{Q as Fe}from"../chunks/QueryViewer.CeS_rhlA.js";import{B as Dt}from"../chunks/BarChart.D-oNCzTj.js";import{B as Ne}from"../chunks/BigValue.CBt0evcg.js";import{L as it}from"../chunks/LineChart.4PTZzLpQ.js";import{R as rt}from"../chunks/ReferenceArea.B4iEZKK2.js";import{R as ht}from"../chunks/ReferenceLine.Ck3MDgFe.js";function qt(p){let a,s=b.title+"",t;return{c(){a=z("h1"),t=Ye(s),this.h()},l(o){a=j(o,"H1",{class:!0});var r=ut(a);t=Ve(r,s),r.forEach(c),this.h()},h(){y(a,"class","title")},m(o,r){f(o,a,r),Te(a,t)},p:ve,d(o){o&&c(a)}}}function At(p){return{c(){this.h()},l(a){this.h()},h(){document.title="Evidence"},m:ve,p:ve,d:ve}}function Lt(p){let a,s,t,o,r;return document.title=a=b.title,{c(){s=u(),t=z("meta"),o=u(),r=z("meta"),this.h()},l(n){s=d(n),t=j(n,"META",{property:!0,content:!0}),o=d(n),r=j(n,"META",{name:!0,content:!0}),this.h()},h(){var n,i;y(t,"property","og:title"),y(t,"content",((n=b.og)==null?void 0:n.title)??b.title),y(r,"name","twitter:title"),y(r,"content",((i=b.og)==null?void 0:i.title)??b.title)},m(n,i){f(n,s,i),f(n,t,i),f(n,o,i),f(n,r,i)},p(n,i){i&0&&a!==(a=b.title)&&(document.title=a)},d(n){n&&(c(s),c(t),c(o),c(r))}}}function Ht(p){var r,n;let a,s,t=(b.description||((r=b.og)==null?void 0:r.description))&&It(),o=((n=b.og)==null?void 0:n.image)&&Ot();return{c(){t&&t.c(),a=u(),o&&o.c(),s=Ue()},l(i){t&&t.l(i),a=d(i),o&&o.l(i),s=Ue()},m(i,w){t&&t.m(i,w),f(i,a,w),o&&o.m(i,w),f(i,s,w)},p(i,w){var m,T;(b.description||(m=b.og)!=null&&m.description)&&t.p(i,w),(T=b.og)!=null&&T.image&&o.p(i,w)},d(i){i&&(c(a),c(s)),t&&t.d(i),o&&o.d(i)}}}function It(p){let a,s,t,o,r;return{c(){a=z("meta"),s=u(),t=z("meta"),o=u(),r=z("meta"),this.h()},l(n){a=j(n,"META",{name:!0,content:!0}),s=d(n),t=j(n,"META",{property:!0,content:!0}),o=d(n),r=j(n,"META",{name:!0,content:!0}),this.h()},h(){var n,i,w;y(a,"name","description"),y(a,"content",b.description??((n=b.og)==null?void 0:n.description)),y(t,"property","og:description"),y(t,"content",((i=b.og)==null?void 0:i.description)??b.description),y(r,"name","twitter:description"),y(r,"content",((w=b.og)==null?void 0:w.description)??b.description)},m(n,i){f(n,a,i),f(n,s,i),f(n,t,i),f(n,o,i),f(n,r,i)},p:ve,d(n){n&&(c(a),c(s),c(t),c(o),c(r))}}}function Ot(p){let a,s,t;return{c(){a=z("meta"),s=u(),t=z("meta"),this.h()},l(o){a=j(o,"META",{property:!0,content:!0}),s=d(o),t=j(o,"META",{name:!0,content:!0}),this.h()},h(){var o,r;y(a,"property","og:image"),y(a,"content",nt((o=b.og)==null?void 0:o.image)),y(t,"name","twitter:image"),y(t,"content",nt((r=b.og)==null?void 0:r.image))},m(o,r){f(o,a,r),f(o,s,r),f(o,t,r)},p:ve,d(o){o&&(c(a),c(s),c(t))}}}function pt(p){let a,s;return a=new Fe({props:{queryID:"meta",queryResult:p[0]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,o){$(a,t,o),s=!0},p(t,o){const r={};o[0]&1&&(r.queryResult=t[0]),a.$set(r)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ct(p){let a,s;return a=new Fe({props:{queryID:"sop",queryResult:p[1]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,o){$(a,t,o),s=!0},p(t,o){const r={};o[0]&2&&(r.queryResult=t[1]),a.$set(r)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ft(p){let a,s;return a=new Fe({props:{queryID:"load",queryResult:p[2]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,o){$(a,t,o),s=!0},p(t,o){const r={};o[0]&4&&(r.queryResult=t[2]),a.$set(r)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function mt(p){let a,s;return a=new Fe({props:{queryID:"stock",queryResult:p[3]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,o){$(a,t,o),s=!0},p(t,o){const r={};o[0]&8&&(r.queryResult=t[3]),a.$set(r)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function _t(p){let a,s;return a=new Fe({props:{queryID:"tiles",queryResult:p[4]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,o){$(a,t,o),s=!0},p(t,o){const r={};o[0]&16&&(r.queryResult=t[4]),a.$set(r)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function dt(p){let a,s;return a=new Fe({props:{queryID:"actions",queryResult:p[5]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,o){$(a,t,o),s=!0},p(t,o){const r={};o[0]&32&&(r.queryResult=t[5]),a.$set(r)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Nt(p){let a,s;return a=new ht({props:{data:p[2].slice(0,1),y:"capacity_h",label:"Capacity",color:"warning",lineType:"dashed"}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,o){$(a,t,o),s=!0},p(t,o){const r={};o[0]&4&&(r.data=t[2].slice(0,1)),a.$set(r)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Ut(p){let a,s,t,o,r,n;return a=new ht({props:{data:p[3].slice(0,1),y:"safety_stock",label:"Safety stock",color:"negative",lineType:"dashed"}}),t=new rt({props:{data:p[0],xMin:"plan_start",xMax:"dtf_end",label:"Frozen",color:"info"}}),r=new rt({props:{data:p[0],xMin:"dtf_end",xMax:"ptf_end",label:"Slushy",color:"warning"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),o=u(),x(r.$$.fragment)},l(i){g(a.$$.fragment,i),s=d(i),g(t.$$.fragment,i),o=d(i),g(r.$$.fragment,i)},m(i,w){$(a,i,w),f(i,s,w),$(t,i,w),f(i,o,w),$(r,i,w),n=!0},p(i,w){const m={};w[0]&8&&(m.data=i[3].slice(0,1)),a.$set(m);const T={};w[0]&1&&(T.data=i[0]),t.$set(T);const C={};w[0]&1&&(C.data=i[0]),r.$set(C)},i(i){n||(_(a.$$.fragment,i),_(t.$$.fragment,i),_(r.$$.fragment,i),n=!0)},o(i){h(a.$$.fragment,i),h(t.$$.fragment,i),h(r.$$.fragment,i),n=!1},d(i){i&&(c(s),c(o)),v(a,i),v(t,i),v(r,i)}}}function Bt(p){let a,s,t,o,r,n,i,w;return a=new Oe({props:{id:"week",title:"Week",fmt:"d mmm yyyy"}}),t=new Oe({props:{id:"exception",title:"Exception"}}),r=new Oe({props:{id:"detail",title:"Detail"}}),i=new Oe({props:{id:"action",title:"Suggested action"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),o=u(),x(r.$$.fragment),n=u(),x(i.$$.fragment)},l(m){g(a.$$.fragment,m),s=d(m),g(t.$$.fragment,m),o=d(m),g(r.$$.fragment,m),n=d(m),g(i.$$.fragment,m)},m(m,T){$(a,m,T),f(m,s,T),$(t,m,T),f(m,o,T),$(r,m,T),f(m,n,T),$(i,m,T),w=!0},p:ve,i(m){w||(_(a.$$.fragment,m),_(t.$$.fragment,m),_(r.$$.fragment,m),_(i.$$.fragment,m),w=!0)},o(m){h(a.$$.fragment,m),h(t.$$.fragment,m),h(r.$$.fragment,m),h(i.$$.fragment,m),w=!1},d(m){m&&(c(s),c(o),c(n)),v(a,m),v(t,m),v(r,m),v(i,m)}}}function Qt(p){let a;return{c(){a=Ye("Master schedule")},l(s){a=Ve(s,"Master schedule")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Wt(p){let a;return{c(){a=Ye("Scenarios")},l(s){a=Ve(s,"Scenarios")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Vt(p){let a,s='<li class="markdown"><strong class="markdown">Forward plan:</strong> re-run from current ERP stock, open orders and the demand plan through 2027.</li> <li class="markdown"><strong class="markdown">S&amp;OP (chase):</strong> production follows demand plus half a month of cover, up to capacity (3 × 300 m³ fermenters).</li> <li class="markdown"><strong class="markdown">Rough-cut capacity:</strong> fermenter hours needed vs available each week.</li> <li class="markdown"><strong class="markdown">Time fences:</strong> frozen = no changes; slushy = changes need planner approval.</li> <li class="markdown"><strong class="markdown">Projected stock:</strong> on hand + supply − demand (orders only inside the frozen zone, then the greater of forecast and orders).</li>';return{c(){a=z("ul"),a.innerHTML=s,this.h()},l(t){a=j(t,"UL",{class:!0,"data-svelte-h":!0}),ie(a)!=="svelte-1y0sp77"&&(a.innerHTML=s),this.h()},h(){y(a,"class","markdown")},m(t,o){f(t,a,o)},p:ve,d(t){t&&c(a)}}}function Yt(p){let a,s,t,o,r,n,i,w,m,T,C,H,ae="<small>Forward plan from current ERP stock, orders and the 2027 demand plan</small>",se,D,Q,$e,A,J,N,ge,W,ce,q,ne='<a href="#sop-plan-demand-production-and-capacity">S&amp;OP Plan: Demand, Production and Capacity</a>',le,Z,je="Predictive · monthly S&OP plan",fe,L,V,I,ze='<a href="#rough-cut-capacity-fermenter-load">Rough-Cut Capacity: Fermenter Load</a>',me,ee,oe="Predictive · next 26 weeks · fermenters are the constraint",Y,U,_e,B,Pe='<a href="#projected-available-balance">Projected Available Balance</a>',G,O,de="Predictive · projected stock vs safety stock",ue,K,he,k,Ce='<a href="#planner-action-messages">Planner Action Messages</a>',De,xe,Ge="Prescriptive · plan exceptions and suggested actions",qe,we,Ae,ke,Le,be,He,ye,Ie,re=typeof b<"u"&&b.title&&b.hide_title!==!0&&qt();function wt(e,l){return typeof b<"u"&&b.title?Lt:At}let Se=wt()(p),pe=typeof b=="object"&&Ht(),P=p[0]&&pt(p),E=p[1]&&ct(p),R=p[2]&&ft(p),M=p[3]&&mt(p),F=p[4]&&_t(p),S=p[5]&&dt(p);return Q=new Ne({props:{data:p[4],value:"load_13w",title:"Fermenter load, next 13 weeks",fmt:"pct0",link:"/supply/master-schedule"}}),A=new Ne({props:{data:p[4],value:"peak_month_util",title:"Peak month, 2027",fmt:"pct0",comparison:"peak_month",comparisonTitle:"",link:"/supply/scenarios"}}),N=new Ne({props:{data:p[4],value:"min_stock_t",title:"Lowest projected stock (t)",fmt:"num1",comparison:"min_stock_vs_ss",comparisonTitle:"t above safety stock",comparisonFmt:"num1",link:"/supply/master-schedule"}}),W=new Ne({props:{data:p[4],value:"open_actions",title:"Planner actions",fmt:"num0",link:"/supply/master-schedule"}}),L=new it({props:{data:p[1],x:"month",y:["demand","production","capacity"],yFmt:"num0",yAxisTitle:"tonnes of powder",colorPalette:["#e8590c","#236aa4","#9aa5b1"],title:"Demand plan vs production plan vs capacity"}}),U=new Dt({props:{data:p[2],x:"week",y:"load_h",series:"status",sort:"false",yAxisTitle:"fermenter hours",colorPalette:["#c92a2a","#236aa4"],title:"Weekly fermenter hours needed",$$slots:{default:[Nt]},$$scope:{ctx:p}}}),K=new it({props:{data:p[3],x:"week",y:"projected_stock",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4"],title:"Projected powder stock vs safety stock",$$slots:{default:[Ut]},$$scope:{ctx:p}}}),we=new jt({props:{data:p[5],rows:"10",$$slots:{default:[Bt]},$$scope:{ctx:p}}}),ke=new ot({props:{url:"/supply/master-schedule",$$slots:{default:[Qt]},$$scope:{ctx:p}}}),be=new ot({props:{url:"/supply/scenarios",$$slots:{default:[Wt]},$$scope:{ctx:p}}}),ye=new Ct({props:{title:"Definitions",$$slots:{default:[Vt]},$$scope:{ctx:p}}}),{c(){re&&re.c(),a=u(),Se.c(),s=z("meta"),t=z("meta"),pe&&pe.c(),o=Ue(),r=u(),P&&P.c(),n=u(),E&&E.c(),i=u(),R&&R.c(),w=u(),M&&M.c(),m=u(),F&&F.c(),T=u(),S&&S.c(),C=u(),H=z("div"),H.innerHTML=ae,se=u(),D=z("div"),x(Q.$$.fragment),$e=u(),x(A.$$.fragment),J=u(),x(N.$$.fragment),ge=u(),x(W.$$.fragment),ce=u(),q=z("h2"),q.innerHTML=ne,le=u(),Z=z("small"),Z.textContent=je,fe=u(),x(L.$$.fragment),V=u(),I=z("h2"),I.innerHTML=ze,me=u(),ee=z("small"),ee.textContent=oe,Y=u(),x(U.$$.fragment),_e=u(),B=z("h2"),B.innerHTML=Pe,G=u(),O=z("small"),O.textContent=de,ue=u(),x(K.$$.fragment),he=u(),k=z("h2"),k.innerHTML=Ce,De=u(),xe=z("small"),xe.textContent=Ge,qe=u(),x(we.$$.fragment),Ae=u(),x(ke.$$.fragment),Le=u(),x(be.$$.fragment),He=u(),x(ye.$$.fragment),this.h()},l(e){re&&re.l(e),a=d(e);const l=bt("svelte-2igo1p",document.head);Se.l(l),s=j(l,"META",{name:!0,content:!0}),t=j(l,"META",{name:!0,content:!0}),pe&&pe.l(l),o=Ue(),l.forEach(c),r=d(e),P&&P.l(e),n=d(e),E&&E.l(e),i=d(e),R&&R.l(e),w=d(e),M&&M.l(e),m=d(e),F&&F.l(e),T=d(e),S&&S.l(e),C=d(e),H=j(e,"DIV",{"data-svelte-h":!0}),ie(H)!=="svelte-1uvex23"&&(H.innerHTML=ae),se=d(e),D=j(e,"DIV",{class:!0});var te=ut(D);g(Q.$$.fragment,te),$e=d(te),g(A.$$.fragment,te),J=d(te),g(N.$$.fragment,te),ge=d(te),g(W.$$.fragment,te),te.forEach(c),ce=d(e),q=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(q)!=="svelte-1mljkgc"&&(q.innerHTML=ne),le=d(e),Z=j(e,"SMALL",{"data-svelte-h":!0}),ie(Z)!=="svelte-1qtcoq0"&&(Z.textContent=je),fe=d(e),g(L.$$.fragment,e),V=d(e),I=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(I)!=="svelte-bdiksy"&&(I.innerHTML=ze),me=d(e),ee=j(e,"SMALL",{"data-svelte-h":!0}),ie(ee)!=="svelte-170dn2m"&&(ee.textContent=oe),Y=d(e),g(U.$$.fragment,e),_e=d(e),B=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(B)!=="svelte-1hdvd51"&&(B.innerHTML=Pe),G=d(e),O=j(e,"SMALL",{"data-svelte-h":!0}),ie(O)!=="svelte-lrs66l"&&(O.textContent=de),ue=d(e),g(K.$$.fragment,e),he=d(e),k=j(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(k)!=="svelte-1wuom1a"&&(k.innerHTML=Ce),De=d(e),xe=j(e,"SMALL",{"data-svelte-h":!0}),ie(xe)!=="svelte-1waw3lp"&&(xe.textContent=Ge),qe=d(e),g(we.$$.fragment,e),Ae=d(e),g(ke.$$.fragment,e),Le=d(e),g(be.$$.fragment,e),He=d(e),g(ye.$$.fragment,e),this.h()},h(){y(s,"name","twitter:card"),y(s,"content","summary_large_image"),y(t,"name","twitter:site"),y(t,"content","@evidence_dev"),y(D,"class","grid grid-cols-2 lg:grid-cols-4"),y(q,"class","markdown"),y(q,"id","sop-plan-demand-production-and-capacity"),y(I,"class","markdown"),y(I,"id","rough-cut-capacity-fermenter-load"),y(B,"class","markdown"),y(B,"id","projected-available-balance"),y(k,"class","markdown"),y(k,"id","planner-action-messages")},m(e,l){re&&re.m(e,l),f(e,a,l),Se.m(document.head,null),Te(document.head,s),Te(document.head,t),pe&&pe.m(document.head,null),Te(document.head,o),f(e,r,l),P&&P.m(e,l),f(e,n,l),E&&E.m(e,l),f(e,i,l),R&&R.m(e,l),f(e,w,l),M&&M.m(e,l),f(e,m,l),F&&F.m(e,l),f(e,T,l),S&&S.m(e,l),f(e,C,l),f(e,H,l),f(e,se,l),f(e,D,l),$(Q,D,null),Te(D,$e),$(A,D,null),Te(D,J),$(N,D,null),Te(D,ge),$(W,D,null),f(e,ce,l),f(e,q,l),f(e,le,l),f(e,Z,l),f(e,fe,l),$(L,e,l),f(e,V,l),f(e,I,l),f(e,me,l),f(e,ee,l),f(e,Y,l),$(U,e,l),f(e,_e,l),f(e,B,l),f(e,G,l),f(e,O,l),f(e,ue,l),$(K,e,l),f(e,he,l),f(e,k,l),f(e,De,l),f(e,xe,l),f(e,qe,l),$(we,e,l),f(e,Ae,l),$(ke,e,l),f(e,Le,l),$(be,e,l),f(e,He,l),$(ye,e,l),Ie=!0},p(e,l){typeof b<"u"&&b.title&&b.hide_title!==!0&&re.p(e,l),Se.p(e,l),typeof b=="object"&&pe.p(e,l),e[0]?P?(P.p(e,l),l[0]&1&&_(P,1)):(P=pt(e),P.c(),_(P,1),P.m(n.parentNode,n)):P&&(Re(),h(P,1,1,()=>{P=null}),Ee()),e[1]?E?(E.p(e,l),l[0]&2&&_(E,1)):(E=ct(e),E.c(),_(E,1),E.m(i.parentNode,i)):E&&(Re(),h(E,1,1,()=>{E=null}),Ee()),e[2]?R?(R.p(e,l),l[0]&4&&_(R,1)):(R=ft(e),R.c(),_(R,1),R.m(w.parentNode,w)):R&&(Re(),h(R,1,1,()=>{R=null}),Ee()),e[3]?M?(M.p(e,l),l[0]&8&&_(M,1)):(M=mt(e),M.c(),_(M,1),M.m(m.parentNode,m)):M&&(Re(),h(M,1,1,()=>{M=null}),Ee()),e[4]?F?(F.p(e,l),l[0]&16&&_(F,1)):(F=_t(e),F.c(),_(F,1),F.m(T.parentNode,T)):F&&(Re(),h(F,1,1,()=>{F=null}),Ee()),e[5]?S?(S.p(e,l),l[0]&32&&_(S,1)):(S=dt(e),S.c(),_(S,1),S.m(C.parentNode,C)):S&&(Re(),h(S,1,1,()=>{S=null}),Ee());const te={};l[0]&16&&(te.data=e[4]),Q.$set(te);const Ke={};l[0]&16&&(Ke.data=e[4]),A.$set(Ke);const Xe={};l[0]&16&&(Xe.data=e[4]),N.$set(Xe);const Je={};l[0]&16&&(Je.data=e[4]),W.$set(Je);const Ze={};l[0]&2&&(Ze.data=e[1]),L.$set(Ze);const Be={};l[0]&4&&(Be.data=e[2]),l[0]&4|l[1]&131072&&(Be.$$scope={dirty:l,ctx:e}),U.$set(Be);const Qe={};l[0]&8&&(Qe.data=e[3]),l[0]&9|l[1]&131072&&(Qe.$$scope={dirty:l,ctx:e}),K.$set(Qe);const We={};l[0]&32&&(We.data=e[5]),l[1]&131072&&(We.$$scope={dirty:l,ctx:e}),we.$set(We);const et={};l[1]&131072&&(et.$$scope={dirty:l,ctx:e}),ke.$set(et);const tt={};l[1]&131072&&(tt.$$scope={dirty:l,ctx:e}),be.$set(tt);const at={};l[1]&131072&&(at.$$scope={dirty:l,ctx:e}),ye.$set(at)},i(e){Ie||(_(P),_(E),_(R),_(M),_(F),_(S),_(Q.$$.fragment,e),_(A.$$.fragment,e),_(N.$$.fragment,e),_(W.$$.fragment,e),_(L.$$.fragment,e),_(U.$$.fragment,e),_(K.$$.fragment,e),_(we.$$.fragment,e),_(ke.$$.fragment,e),_(be.$$.fragment,e),_(ye.$$.fragment,e),Ie=!0)},o(e){h(P),h(E),h(R),h(M),h(F),h(S),h(Q.$$.fragment,e),h(A.$$.fragment,e),h(N.$$.fragment,e),h(W.$$.fragment,e),h(L.$$.fragment,e),h(U.$$.fragment,e),h(K.$$.fragment,e),h(we.$$.fragment,e),h(ke.$$.fragment,e),h(be.$$.fragment,e),h(ye.$$.fragment,e),Ie=!1},d(e){e&&(c(a),c(r),c(n),c(i),c(w),c(m),c(T),c(C),c(H),c(se),c(D),c(ce),c(q),c(le),c(Z),c(fe),c(V),c(I),c(me),c(ee),c(Y),c(_e),c(B),c(G),c(O),c(ue),c(he),c(k),c(De),c(xe),c(qe),c(Ae),c(Le),c(He)),re&&re.d(e),Se.d(e),c(s),c(t),pe&&pe.d(e),c(o),P&&P.d(e),E&&E.d(e),R&&R.d(e),M&&M.d(e),F&&F.d(e),S&&S.d(e),v(Q),v(A),v(N),v(W),v(L,e),v(U,e),v(K,e),v(we,e),v(ke,e),v(be,e),v(ye,e)}}}const b={title:"Supply planning"};function Gt(p,a,s){let t,o;st(p,St,k=>s(32,t=k)),st(p,lt,k=>s(38,o=k));let{data:r}=a,{data:n={},customFormattingSettings:i,__db:w,inputs:m}=r;yt(lt,o="7683a547cc0254e9327aada56467b87a",o);let T=zt(Mt(m));vt(T.subscribe(k=>m=k)),$t(Rt,{getCustomFormats:()=>i.customFormats||[]});const C=(k,Ce)=>Ft(w.query,k,{query_name:Ce});Pt(C),t.params,gt(()=>!0);let H={initialData:void 0,initialError:void 0},ae=X`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`,se=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`;n.meta_data&&(n.meta_data instanceof Error?H.initialError=n.meta_data:H.initialData=n.meta_data,n.meta_columns&&(H.knownColumns=n.meta_columns));let D,Q=!1;const $e=Me.createReactive({callback:k=>{s(0,D=k)},execFn:C},{id:"meta",...H});$e(se,{noResolve:ae,...H}),globalThis[Symbol.for("meta")]={get value(){return D}};let A={initialData:void 0,initialError:void 0},J=X`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`,N=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`;n.sop_data&&(n.sop_data instanceof Error?A.initialError=n.sop_data:A.initialData=n.sop_data,n.sop_columns&&(A.knownColumns=n.sop_columns));let ge,W=!1;const ce=Me.createReactive({callback:k=>{s(1,ge=k)},execFn:C},{id:"sop",...A});ce(N,{noResolve:J,...A}),globalThis[Symbol.for("sop")]={get value(){return ge}};let q={initialData:void 0,initialError:void 0},ne=X`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`,le=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`;n.load_data&&(n.load_data instanceof Error?q.initialError=n.load_data:q.initialData=n.load_data,n.load_columns&&(q.knownColumns=n.load_columns));let Z,je=!1;const fe=Me.createReactive({callback:k=>{s(2,Z=k)},execFn:C},{id:"load",...q});fe(le,{noResolve:ne,...q}),globalThis[Symbol.for("load")]={get value(){return Z}};let L={initialData:void 0,initialError:void 0},V=X`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`,I=`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`;n.stock_data&&(n.stock_data instanceof Error?L.initialError=n.stock_data:L.initialData=n.stock_data,n.stock_columns&&(L.knownColumns=n.stock_columns));let ze,me=!1;const ee=Me.createReactive({callback:k=>{s(3,ze=k)},execFn:C},{id:"stock",...L});ee(I,{noResolve:V,...L}),globalThis[Symbol.for("stock")]={get value(){return ze}};let oe={initialData:void 0,initialError:void 0},Y=X`select
    (select sum(load_h) / sum(capacity_h) from (select * from pps.plan_rccp where version = 'plan' order by week limit 13)) as load_13w,
    (select max(utilization) from pps.plan_sop where year(month) = year(max_month)) as peak_month_util,
    (select strftime(month, '%b %Y') from pps.plan_sop order by utilization desc limit 1) as peak_month,
    (select min(projected_available_balance) / 1000 from pps.plan_mps) as min_stock_t,
    (select (min(projected_available_balance) - max(safety_stock)) / 1000 from pps.plan_mps) as min_stock_vs_ss,
    (select count(*) from (select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Move one batch start to the following week; stock dips into safety stock briefly' as action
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
       'Decide on a fourth fermenter before late-2027 deals close'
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
       'Move one batch start to the following week; stock dips into safety stock briefly' as action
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
       'Decide on a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week)) as open_actions
from (select max(month) as max_month from pps.plan_sop)`;n.tiles_data&&(n.tiles_data instanceof Error?oe.initialError=n.tiles_data:oe.initialData=n.tiles_data,n.tiles_columns&&(oe.knownColumns=n.tiles_columns));let _e,B=!1;const Pe=Me.createReactive({callback:k=>{s(4,_e=k)},execFn:C},{id:"tiles",...oe});Pe(U,{noResolve:Y,...oe}),globalThis[Symbol.for("tiles")]={get value(){return _e}};let G={initialData:void 0,initialError:void 0},O=X`select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Move one batch start to the following week; stock dips into safety stock briefly' as action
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
       'Decide on a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week`,de=`select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Move one batch start to the following week; stock dips into safety stock briefly' as action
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
       'Decide on a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week`;n.actions_data&&(n.actions_data instanceof Error?G.initialError=n.actions_data:G.initialData=n.actions_data,n.actions_columns&&(G.knownColumns=n.actions_columns));let ue,K=!1;const he=Me.createReactive({callback:k=>{s(5,ue=k)},execFn:C},{id:"actions",...G});return he(de,{noResolve:O,...G}),globalThis[Symbol.for("actions")]={get value(){return ue}},p.$$set=k=>{"data"in k&&s(6,r=k.data)},p.$$.update=()=>{p.$$.dirty[0]&64&&s(7,{data:n={},customFormattingSettings:i,__db:w}=r,n),p.$$.dirty[0]&128&&Et.set(Object.keys(n).length>0),p.$$.dirty[1]&2&&t.params,p.$$.dirty[0]&3840&&(ae||!Q?ae||($e(se,{noResolve:ae,...H}),s(11,Q=!0)):$e(se,{noResolve:ae})),p.$$.dirty[0]&61440&&(J||!W?J||(ce(N,{noResolve:J,...A}),s(15,W=!0)):ce(N,{noResolve:J})),p.$$.dirty[0]&983040&&(ne||!je?ne||(fe(le,{noResolve:ne,...q}),s(19,je=!0)):fe(le,{noResolve:ne})),p.$$.dirty[0]&15728640&&(V||!me?V||(ee(I,{noResolve:V,...L}),s(23,me=!0)):ee(I,{noResolve:V})),p.$$.dirty[0]&251658240&&(Y||!B?Y||(Pe(U,{noResolve:Y,...oe}),s(27,B=!0)):Pe(U,{noResolve:Y})),p.$$.dirty[0]&1879048192|p.$$.dirty[1]&1&&(O||!K?O||(he(de,{noResolve:O,...G}),s(31,K=!0)):he(de,{noResolve:O}))},s(9,ae=X`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(10,se=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(13,J=X`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(14,N=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(17,ne=X`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(18,le=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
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
       'Move one batch start to the following week; stock dips into safety stock briefly' as action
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
       'Decide on a fourth fermenter before late-2027 deals close'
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
       'Move one batch start to the following week; stock dips into safety stock briefly' as action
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
       'Decide on a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week)) as open_actions
from (select max(month) as max_month from pps.plan_sop)`),s(29,O=X`select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Move one batch start to the following week; stock dips into safety stock briefly' as action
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
       'Decide on a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week`),s(30,de=`select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Move one batch start to the following week; stock dips into safety stock briefly' as action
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
       'Decide on a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week`),[D,ge,Z,ze,_e,ue,r,n,H,ae,se,Q,A,J,N,W,q,ne,le,je,L,V,I,me,oe,Y,U,B,G,O,de,K,t]}class fa extends xt{constructor(a){super(),Tt(this,a,Gt,Yt,kt,{data:6},null,[-1,-1])}}export{fa as component};
