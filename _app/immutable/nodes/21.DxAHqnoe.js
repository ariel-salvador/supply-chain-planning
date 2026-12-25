import{s as ht,d as c,i as f,a as Ie,b,c as d,h as wt,e as F,f as Oe,g as oe,j as u,k as C,l as at,m as kt,o as bt,n as yt,p as vt,q as $e,t as Qe,u as We,r as $t}from"../chunks/scheduler.Dnia0ceK.js";import{S as gt,i as xt,d as v,t as h,a as _,c as Se,m as $,b as g,e as x,g as Pe}from"../chunks/index.B39gTGF3.js";import{D as Tt,C as Le}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BwI1jNnN.js";import{w as jt}from"../chunks/entry.Bj-qqeuu.js";import{e as zt,s as St,Q as Re,p as Pt,a as st,r as nt,C as Rt}from"../chunks/inferColumnTypes.BXZ_4mad.js";import{h as Z}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Et}from"../chunks/stores.UfGwp2Th.js";import{L as rt}from"../chunks/LinkButton.BeYOm2ob.js";import{D as Ft}from"../chunks/Details.DcpCWjQa.js";import{Q as Ee}from"../chunks/QueryViewer.CZVufiey.js";import{B as Ct}from"../chunks/BarChart.DfpfAx6V.js";import{B as He}from"../chunks/BigValue.dan1RG7H.js";import{L as lt}from"../chunks/LineChart.CAuQjCyu.js";import{R as it}from"../chunks/ReferenceArea.D0D0Mxcv.js";import{R as dt}from"../chunks/ReferenceLine.CcF662Yh.js";import{p as qt}from"../chunks/profile.BW8tN6E9.js";function Dt(p){let a,s=k.title+"",t;return{c(){a=C("h1"),t=We(s),this.h()},l(l){a=F(l,"H1",{class:!0});var o=$t(a);t=Qe(o,s),o.forEach(c),this.h()},h(){b(a,"class","title")},m(l,o){f(l,a,o),Ie(a,t)},p:$e,d(l){l&&c(a)}}}function Mt(p){return{c(){this.h()},l(a){this.h()},h(){document.title="Evidence"},m:$e,p:$e,d:$e}}function At(p){let a,s,t,l,o;return document.title=a=k.title,{c(){s=u(),t=C("meta"),l=u(),o=C("meta"),this.h()},l(r){s=d(r),t=F(r,"META",{property:!0,content:!0}),l=d(r),o=F(r,"META",{name:!0,content:!0}),this.h()},h(){var r,i;b(t,"property","og:title"),b(t,"content",((r=k.og)==null?void 0:r.title)??k.title),b(o,"name","twitter:title"),b(o,"content",((i=k.og)==null?void 0:i.title)??k.title)},m(r,i){f(r,s,i),f(r,t,i),f(r,l,i),f(r,o,i)},p(r,i){i&0&&a!==(a=k.title)&&(document.title=a)},d(r){r&&(c(s),c(t),c(l),c(o))}}}function Lt(p){var o,r;let a,s,t=(k.description||((o=k.og)==null?void 0:o.description))&&Ht(),l=((r=k.og)==null?void 0:r.image)&&It();return{c(){t&&t.c(),a=u(),l&&l.c(),s=Oe()},l(i){t&&t.l(i),a=d(i),l&&l.l(i),s=Oe()},m(i,w){t&&t.m(i,w),f(i,a,w),l&&l.m(i,w),f(i,s,w)},p(i,w){var m,T;(k.description||(m=k.og)!=null&&m.description)&&t.p(i,w),(T=k.og)!=null&&T.image&&l.p(i,w)},d(i){i&&(c(a),c(s)),t&&t.d(i),l&&l.d(i)}}}function Ht(p){let a,s,t,l,o;return{c(){a=C("meta"),s=u(),t=C("meta"),l=u(),o=C("meta"),this.h()},l(r){a=F(r,"META",{name:!0,content:!0}),s=d(r),t=F(r,"META",{property:!0,content:!0}),l=d(r),o=F(r,"META",{name:!0,content:!0}),this.h()},h(){var r,i,w;b(a,"name","description"),b(a,"content",k.description??((r=k.og)==null?void 0:r.description)),b(t,"property","og:description"),b(t,"content",((i=k.og)==null?void 0:i.description)??k.description),b(o,"name","twitter:description"),b(o,"content",((w=k.og)==null?void 0:w.description)??k.description)},m(r,i){f(r,a,i),f(r,s,i),f(r,t,i),f(r,l,i),f(r,o,i)},p:$e,d(r){r&&(c(a),c(s),c(t),c(l),c(o))}}}function It(p){let a,s,t;return{c(){a=C("meta"),s=u(),t=C("meta"),this.h()},l(l){a=F(l,"META",{property:!0,content:!0}),s=d(l),t=F(l,"META",{name:!0,content:!0}),this.h()},h(){var l,o;b(a,"property","og:image"),b(a,"content",st((l=k.og)==null?void 0:l.image)),b(t,"name","twitter:image"),b(t,"content",st((o=k.og)==null?void 0:o.image))},m(l,o){f(l,a,o),f(l,s,o),f(l,t,o)},p:$e,d(l){l&&(c(a),c(s),c(t))}}}function ot(p){let a,s;return a=new Ee({props:{queryID:"meta",queryResult:p[0]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const o={};l[0]&1&&(o.queryResult=t[0]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function pt(p){let a,s;return a=new Ee({props:{queryID:"sop",queryResult:p[1]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const o={};l[0]&2&&(o.queryResult=t[1]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ct(p){let a,s;return a=new Ee({props:{queryID:"load",queryResult:p[2]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const o={};l[0]&4&&(o.queryResult=t[2]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function ft(p){let a,s;return a=new Ee({props:{queryID:"stock",queryResult:p[3]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const o={};l[0]&8&&(o.queryResult=t[3]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function mt(p){let a,s;return a=new Ee({props:{queryID:"tiles",queryResult:p[4]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const o={};l[0]&16&&(o.queryResult=t[4]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function _t(p){let a,s;return a=new Ee({props:{queryID:"actions",queryResult:p[5]}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const o={};l[0]&32&&(o.queryResult=t[5]),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Ot(p){let a,s;return a=new dt({props:{data:p[2].slice(0,1),y:"capacity_h",label:"Capacity",color:"warning",lineType:"dashed"}}),{c(){x(a.$$.fragment)},l(t){g(a.$$.fragment,t)},m(t,l){$(a,t,l),s=!0},p(t,l){const o={};l[0]&4&&(o.data=t[2].slice(0,1)),a.$set(o)},i(t){s||(_(a.$$.fragment,t),s=!0)},o(t){h(a.$$.fragment,t),s=!1},d(t){v(a,t)}}}function Nt(p){let a,s,t,l,o,r;return a=new dt({props:{data:p[3].slice(0,1),y:"safety_stock",label:"Safety stock",color:"negative",lineType:"dashed"}}),t=new it({props:{data:p[0],xMin:"plan_start",xMax:"dtf_end",label:"Frozen",color:"info"}}),o=new it({props:{data:p[0],xMin:"dtf_end",xMax:"ptf_end",label:"Slushy",color:"warning"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),l=u(),x(o.$$.fragment)},l(i){g(a.$$.fragment,i),s=d(i),g(t.$$.fragment,i),l=d(i),g(o.$$.fragment,i)},m(i,w){$(a,i,w),f(i,s,w),$(t,i,w),f(i,l,w),$(o,i,w),r=!0},p(i,w){const m={};w[0]&8&&(m.data=i[3].slice(0,1)),a.$set(m);const T={};w[0]&1&&(T.data=i[0]),t.$set(T);const q={};w[0]&1&&(q.data=i[0]),o.$set(q)},i(i){r||(_(a.$$.fragment,i),_(t.$$.fragment,i),_(o.$$.fragment,i),r=!0)},o(i){h(a.$$.fragment,i),h(t.$$.fragment,i),h(o.$$.fragment,i),r=!1},d(i){i&&(c(s),c(l)),v(a,i),v(t,i),v(o,i)}}}function Ut(p){let a,s,t,l,o,r,i,w;return a=new Le({props:{id:"week",title:"Week",fmt:"d mmm yyyy"}}),t=new Le({props:{id:"exception",title:"Exception"}}),o=new Le({props:{id:"detail",title:"Detail"}}),i=new Le({props:{id:"action",title:"Suggested action"}}),{c(){x(a.$$.fragment),s=u(),x(t.$$.fragment),l=u(),x(o.$$.fragment),r=u(),x(i.$$.fragment)},l(m){g(a.$$.fragment,m),s=d(m),g(t.$$.fragment,m),l=d(m),g(o.$$.fragment,m),r=d(m),g(i.$$.fragment,m)},m(m,T){$(a,m,T),f(m,s,T),$(t,m,T),f(m,l,T),$(o,m,T),f(m,r,T),$(i,m,T),w=!0},p:$e,i(m){w||(_(a.$$.fragment,m),_(t.$$.fragment,m),_(o.$$.fragment,m),_(i.$$.fragment,m),w=!0)},o(m){h(a.$$.fragment,m),h(t.$$.fragment,m),h(o.$$.fragment,m),h(i.$$.fragment,m),w=!1},d(m){m&&(c(s),c(l),c(r)),v(a,m),v(t,m),v(o,m),v(i,m)}}}function Bt(p){let a;return{c(){a=We("Master schedule")},l(s){a=Qe(s,"Master schedule")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Qt(p){let a;return{c(){a=We("Scenarios")},l(s){a=Qe(s,"Scenarios")},m(s,t){f(s,a,t)},d(s){s&&c(a)}}}function Wt(p){let a,s='<li class="markdown"><strong class="markdown">Forward plan:</strong> re-run from current ERP stock, open orders and the demand plan through 2027.</li> <li class="markdown"><strong class="markdown">S&amp;OP (chase):</strong> production follows demand plus half a month of cover, up to capacity (3 × 300 m³ fermenters).</li> <li class="markdown"><strong class="markdown">Rough-cut capacity:</strong> fermenter hours needed vs available each week.</li> <li class="markdown"><strong class="markdown">Time fences:</strong> frozen = no changes; slushy = changes need planner approval.</li> <li class="markdown"><strong class="markdown">Projected stock:</strong> on hand + supply − demand (orders only inside the frozen zone, then the greater of forecast and orders).</li>';return{c(){a=C("ul"),a.innerHTML=s,this.h()},l(t){a=F(t,"UL",{class:!0,"data-svelte-h":!0}),oe(a)!=="svelte-1y0sp77"&&(a.innerHTML=s),this.h()},h(){b(a,"class","markdown")},m(t,l){f(t,a,l)},p:$e,d(t){t&&c(a)}}}function Yt(p){let a,s,t,l,o,r,i,w,m,T,q,L,te="<small>Forward plan from current ERP stock, orders and the 2027 demand plan</small>",ae,B,fe,Q,W,M,se,Y,me,I,ne='<a href="#sop-plan-demand-production-and-capacity">S&amp;OP Plan: Demand, Production and Capacity</a>',V,O,xe="Predictive · monthly S&OP plan",_e,G,K,D,de='<a href="#rough-cut-capacity-fermenter-load">Rough-Cut Capacity: Fermenter Load</a>',ue,ee,Te="Predictive · next 26 weeks · fermenters are the constraint",X,A,re,N,je='<a href="#projected-available-balance">Projected Available Balance</a>',he,H,le="Predictive · projected stock vs safety stock",ie,J,we,U,y='<a href="#planner-action-messages">Planner Action Messages</a>',ze,ge,Ye="Prescriptive · plan exceptions and suggested actions",Ce,ke,qe,be,De,ye,Me,ve,Ae,pe=typeof k<"u"&&k.title&&k.hide_title!==!0&&Dt();function ut(e,n){return typeof k<"u"&&k.title?At:Mt}let Fe=ut()(p),ce=typeof k=="object"&&Lt(),j=p[0]&&ot(p),z=p[1]&&pt(p),S=p[2]&&ct(p),P=p[3]&&ft(p),R=p[4]&&mt(p),E=p[5]&&_t(p);return B=new He({props:{data:p[4],value:"load_13w",title:"Fermenter load, next 13 weeks",fmt:"pct0",link:"/supply/master-schedule"}}),Q=new He({props:{data:p[4],value:"peak_month_util",title:"Peak month, 2027",fmt:"pct0",comparison:"peak_month",comparisonTitle:"",link:"/supply/scenarios"}}),M=new He({props:{data:p[4],value:"min_stock_t",title:"Lowest projected stock (t)",fmt:"num1",comparison:"min_stock_vs_ss",comparisonTitle:"t above safety stock",comparisonFmt:"num1",link:"/supply/master-schedule"}}),Y=new He({props:{data:p[4],value:"open_actions",title:"Planner actions",fmt:"num0",link:"/supply/master-schedule"}}),G=new lt({props:{data:p[1],x:"month",y:["demand","production","capacity"],yFmt:"num0",yAxisTitle:"tonnes of powder",colorPalette:["#e8590c","#236aa4","#9aa5b1"],title:"Demand plan vs production plan vs capacity"}}),A=new Ct({props:{data:p[2],x:"week",y:"load_h",series:"status",sort:"false",yAxisTitle:"fermenter hours",colorPalette:["#c92a2a","#236aa4"],title:"Weekly fermenter hours needed",$$slots:{default:[Ot]},$$scope:{ctx:p}}}),J=new lt({props:{data:p[3],x:"week",y:"projected_stock",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4"],title:"Projected powder stock vs safety stock",$$slots:{default:[Nt]},$$scope:{ctx:p}}}),ke=new Tt({props:{data:p[5],rows:"10",$$slots:{default:[Ut]},$$scope:{ctx:p}}}),be=new rt({props:{url:"/supply/master-schedule",$$slots:{default:[Bt]},$$scope:{ctx:p}}}),ye=new rt({props:{url:"/supply/scenarios",$$slots:{default:[Qt]},$$scope:{ctx:p}}}),ve=new Ft({props:{title:"Definitions",$$slots:{default:[Wt]},$$scope:{ctx:p}}}),{c(){pe&&pe.c(),a=u(),Fe.c(),s=C("meta"),t=C("meta"),ce&&ce.c(),l=Oe(),o=u(),j&&j.c(),r=u(),z&&z.c(),i=u(),S&&S.c(),w=u(),P&&P.c(),m=u(),R&&R.c(),T=u(),E&&E.c(),q=u(),L=C("div"),L.innerHTML=te,ae=u(),x(B.$$.fragment),fe=u(),x(Q.$$.fragment),W=u(),x(M.$$.fragment),se=u(),x(Y.$$.fragment),me=u(),I=C("h2"),I.innerHTML=ne,V=u(),O=C("small"),O.textContent=xe,_e=u(),x(G.$$.fragment),K=u(),D=C("h2"),D.innerHTML=de,ue=u(),ee=C("small"),ee.textContent=Te,X=u(),x(A.$$.fragment),re=u(),N=C("h2"),N.innerHTML=je,he=u(),H=C("small"),H.textContent=le,ie=u(),x(J.$$.fragment),we=u(),U=C("h2"),U.innerHTML=y,ze=u(),ge=C("small"),ge.textContent=Ye,Ce=u(),x(ke.$$.fragment),qe=u(),x(be.$$.fragment),De=u(),x(ye.$$.fragment),Me=u(),x(ve.$$.fragment),this.h()},l(e){pe&&pe.l(e),a=d(e);const n=wt("svelte-2igo1p",document.head);Fe.l(n),s=F(n,"META",{name:!0,content:!0}),t=F(n,"META",{name:!0,content:!0}),ce&&ce.l(n),l=Oe(),n.forEach(c),o=d(e),j&&j.l(e),r=d(e),z&&z.l(e),i=d(e),S&&S.l(e),w=d(e),P&&P.l(e),m=d(e),R&&R.l(e),T=d(e),E&&E.l(e),q=d(e),L=F(e,"DIV",{"data-svelte-h":!0}),oe(L)!=="svelte-1uvex23"&&(L.innerHTML=te),ae=d(e),g(B.$$.fragment,e),fe=d(e),g(Q.$$.fragment,e),W=d(e),g(M.$$.fragment,e),se=d(e),g(Y.$$.fragment,e),me=d(e),I=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),oe(I)!=="svelte-1mljkgc"&&(I.innerHTML=ne),V=d(e),O=F(e,"SMALL",{"data-svelte-h":!0}),oe(O)!=="svelte-1qtcoq0"&&(O.textContent=xe),_e=d(e),g(G.$$.fragment,e),K=d(e),D=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),oe(D)!=="svelte-bdiksy"&&(D.innerHTML=de),ue=d(e),ee=F(e,"SMALL",{"data-svelte-h":!0}),oe(ee)!=="svelte-170dn2m"&&(ee.textContent=Te),X=d(e),g(A.$$.fragment,e),re=d(e),N=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),oe(N)!=="svelte-1hdvd51"&&(N.innerHTML=je),he=d(e),H=F(e,"SMALL",{"data-svelte-h":!0}),oe(H)!=="svelte-lrs66l"&&(H.textContent=le),ie=d(e),g(J.$$.fragment,e),we=d(e),U=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),oe(U)!=="svelte-1wuom1a"&&(U.innerHTML=y),ze=d(e),ge=F(e,"SMALL",{"data-svelte-h":!0}),oe(ge)!=="svelte-1waw3lp"&&(ge.textContent=Ye),Ce=d(e),g(ke.$$.fragment,e),qe=d(e),g(be.$$.fragment,e),De=d(e),g(ye.$$.fragment,e),Me=d(e),g(ve.$$.fragment,e),this.h()},h(){b(s,"name","twitter:card"),b(s,"content","summary_large_image"),b(t,"name","twitter:site"),b(t,"content","@evidence_dev"),b(I,"class","markdown"),b(I,"id","sop-plan-demand-production-and-capacity"),b(D,"class","markdown"),b(D,"id","rough-cut-capacity-fermenter-load"),b(N,"class","markdown"),b(N,"id","projected-available-balance"),b(U,"class","markdown"),b(U,"id","planner-action-messages")},m(e,n){pe&&pe.m(e,n),f(e,a,n),Fe.m(document.head,null),Ie(document.head,s),Ie(document.head,t),ce&&ce.m(document.head,null),Ie(document.head,l),f(e,o,n),j&&j.m(e,n),f(e,r,n),z&&z.m(e,n),f(e,i,n),S&&S.m(e,n),f(e,w,n),P&&P.m(e,n),f(e,m,n),R&&R.m(e,n),f(e,T,n),E&&E.m(e,n),f(e,q,n),f(e,L,n),f(e,ae,n),$(B,e,n),f(e,fe,n),$(Q,e,n),f(e,W,n),$(M,e,n),f(e,se,n),$(Y,e,n),f(e,me,n),f(e,I,n),f(e,V,n),f(e,O,n),f(e,_e,n),$(G,e,n),f(e,K,n),f(e,D,n),f(e,ue,n),f(e,ee,n),f(e,X,n),$(A,e,n),f(e,re,n),f(e,N,n),f(e,he,n),f(e,H,n),f(e,ie,n),$(J,e,n),f(e,we,n),f(e,U,n),f(e,ze,n),f(e,ge,n),f(e,Ce,n),$(ke,e,n),f(e,qe,n),$(be,e,n),f(e,De,n),$(ye,e,n),f(e,Me,n),$(ve,e,n),Ae=!0},p(e,n){typeof k<"u"&&k.title&&k.hide_title!==!0&&pe.p(e,n),Fe.p(e,n),typeof k=="object"&&ce.p(e,n),e[0]?j?(j.p(e,n),n[0]&1&&_(j,1)):(j=ot(e),j.c(),_(j,1),j.m(r.parentNode,r)):j&&(Pe(),h(j,1,1,()=>{j=null}),Se()),e[1]?z?(z.p(e,n),n[0]&2&&_(z,1)):(z=pt(e),z.c(),_(z,1),z.m(i.parentNode,i)):z&&(Pe(),h(z,1,1,()=>{z=null}),Se()),e[2]?S?(S.p(e,n),n[0]&4&&_(S,1)):(S=ct(e),S.c(),_(S,1),S.m(w.parentNode,w)):S&&(Pe(),h(S,1,1,()=>{S=null}),Se()),e[3]?P?(P.p(e,n),n[0]&8&&_(P,1)):(P=ft(e),P.c(),_(P,1),P.m(m.parentNode,m)):P&&(Pe(),h(P,1,1,()=>{P=null}),Se()),e[4]?R?(R.p(e,n),n[0]&16&&_(R,1)):(R=mt(e),R.c(),_(R,1),R.m(T.parentNode,T)):R&&(Pe(),h(R,1,1,()=>{R=null}),Se()),e[5]?E?(E.p(e,n),n[0]&32&&_(E,1)):(E=_t(e),E.c(),_(E,1),E.m(q.parentNode,q)):E&&(Pe(),h(E,1,1,()=>{E=null}),Se());const Ve={};n[0]&16&&(Ve.data=e[4]),B.$set(Ve);const Ge={};n[0]&16&&(Ge.data=e[4]),Q.$set(Ge);const Ke={};n[0]&16&&(Ke.data=e[4]),M.$set(Ke);const Xe={};n[0]&16&&(Xe.data=e[4]),Y.$set(Xe);const Je={};n[0]&2&&(Je.data=e[1]),G.$set(Je);const Ne={};n[0]&4&&(Ne.data=e[2]),n[0]&4|n[1]&131072&&(Ne.$$scope={dirty:n,ctx:e}),A.$set(Ne);const Ue={};n[0]&8&&(Ue.data=e[3]),n[0]&9|n[1]&131072&&(Ue.$$scope={dirty:n,ctx:e}),J.$set(Ue);const Be={};n[0]&32&&(Be.data=e[5]),n[1]&131072&&(Be.$$scope={dirty:n,ctx:e}),ke.$set(Be);const Ze={};n[1]&131072&&(Ze.$$scope={dirty:n,ctx:e}),be.$set(Ze);const et={};n[1]&131072&&(et.$$scope={dirty:n,ctx:e}),ye.$set(et);const tt={};n[1]&131072&&(tt.$$scope={dirty:n,ctx:e}),ve.$set(tt)},i(e){Ae||(_(j),_(z),_(S),_(P),_(R),_(E),_(B.$$.fragment,e),_(Q.$$.fragment,e),_(M.$$.fragment,e),_(Y.$$.fragment,e),_(G.$$.fragment,e),_(A.$$.fragment,e),_(J.$$.fragment,e),_(ke.$$.fragment,e),_(be.$$.fragment,e),_(ye.$$.fragment,e),_(ve.$$.fragment,e),Ae=!0)},o(e){h(j),h(z),h(S),h(P),h(R),h(E),h(B.$$.fragment,e),h(Q.$$.fragment,e),h(M.$$.fragment,e),h(Y.$$.fragment,e),h(G.$$.fragment,e),h(A.$$.fragment,e),h(J.$$.fragment,e),h(ke.$$.fragment,e),h(be.$$.fragment,e),h(ye.$$.fragment,e),h(ve.$$.fragment,e),Ae=!1},d(e){e&&(c(a),c(o),c(r),c(i),c(w),c(m),c(T),c(q),c(L),c(ae),c(fe),c(W),c(se),c(me),c(I),c(V),c(O),c(_e),c(K),c(D),c(ue),c(ee),c(X),c(re),c(N),c(he),c(H),c(ie),c(we),c(U),c(ze),c(ge),c(Ce),c(qe),c(De),c(Me)),pe&&pe.d(e),Fe.d(e),c(s),c(t),ce&&ce.d(e),c(l),j&&j.d(e),z&&z.d(e),S&&S.d(e),P&&P.d(e),R&&R.d(e),E&&E.d(e),v(B,e),v(Q,e),v(M,e),v(Y,e),v(G,e),v(A,e),v(J,e),v(ke,e),v(be,e),v(ye,e),v(ve,e)}}}const k={title:"Supply planning"};function Vt(p,a,s){let t,l;at(p,Et,y=>s(32,t=y)),at(p,nt,y=>s(38,l=y));let{data:o}=a,{data:r={},customFormattingSettings:i,__db:w,inputs:m}=o;kt(nt,l="7683a547cc0254e9327aada56467b87a",l);let T=zt(jt(m));bt(T.subscribe(y=>m=y)),yt(Rt,{getCustomFormats:()=>i.customFormats||[]});const q=(y,ze)=>qt(w.query,y,{query_name:ze});St(q),t.params,vt(()=>!0);let L={initialData:void 0,initialError:void 0},te=Z`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`,ae=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`;r.meta_data&&(r.meta_data instanceof Error?L.initialError=r.meta_data:L.initialData=r.meta_data,r.meta_columns&&(L.knownColumns=r.meta_columns));let B,fe=!1;const Q=Re.createReactive({callback:y=>{s(0,B=y)},execFn:q},{id:"meta",...L});Q(ae,{noResolve:te,...L}),globalThis[Symbol.for("meta")]={get value(){return B}};let W={initialData:void 0,initialError:void 0},M=Z`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`,se=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`;r.sop_data&&(r.sop_data instanceof Error?W.initialError=r.sop_data:W.initialData=r.sop_data,r.sop_columns&&(W.knownColumns=r.sop_columns));let Y,me=!1;const I=Re.createReactive({callback:y=>{s(1,Y=y)},execFn:q},{id:"sop",...W});I(se,{noResolve:M,...W}),globalThis[Symbol.for("sop")]={get value(){return Y}};let ne={initialData:void 0,initialError:void 0},V=Z`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`,O=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`;r.load_data&&(r.load_data instanceof Error?ne.initialError=r.load_data:ne.initialData=r.load_data,r.load_columns&&(ne.knownColumns=r.load_columns));let xe,_e=!1;const G=Re.createReactive({callback:y=>{s(2,xe=y)},execFn:q},{id:"load",...ne});G(O,{noResolve:V,...ne}),globalThis[Symbol.for("load")]={get value(){return xe}};let K={initialData:void 0,initialError:void 0},D=Z`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`,de=`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`;r.stock_data&&(r.stock_data instanceof Error?K.initialError=r.stock_data:K.initialData=r.stock_data,r.stock_columns&&(K.knownColumns=r.stock_columns));let ue,ee=!1;const Te=Re.createReactive({callback:y=>{s(3,ue=y)},execFn:q},{id:"stock",...K});Te(de,{noResolve:D,...K}),globalThis[Symbol.for("stock")]={get value(){return ue}};let X={initialData:void 0,initialError:void 0},A=Z`select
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
from (select max(month) as max_month from pps.plan_sop)`,re=`select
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
from (select max(month) as max_month from pps.plan_sop)`;r.tiles_data&&(r.tiles_data instanceof Error?X.initialError=r.tiles_data:X.initialData=r.tiles_data,r.tiles_columns&&(X.knownColumns=r.tiles_columns));let N,je=!1;const he=Re.createReactive({callback:y=>{s(4,N=y)},execFn:q},{id:"tiles",...X});he(re,{noResolve:A,...X}),globalThis[Symbol.for("tiles")]={get value(){return N}};let H={initialData:void 0,initialError:void 0},le=Z`select week, 'Fermenters over capacity' as exception,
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
order by week`,ie=`select week, 'Fermenters over capacity' as exception,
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
order by week`;r.actions_data&&(r.actions_data instanceof Error?H.initialError=r.actions_data:H.initialData=r.actions_data,r.actions_columns&&(H.knownColumns=r.actions_columns));let J,we=!1;const U=Re.createReactive({callback:y=>{s(5,J=y)},execFn:q},{id:"actions",...H});return U(ie,{noResolve:le,...H}),globalThis[Symbol.for("actions")]={get value(){return J}},p.$$set=y=>{"data"in y&&s(6,o=y.data)},p.$$.update=()=>{p.$$.dirty[0]&64&&s(7,{data:r={},customFormattingSettings:i,__db:w}=o,r),p.$$.dirty[0]&128&&Pt.set(Object.keys(r).length>0),p.$$.dirty[1]&2&&t.params,p.$$.dirty[0]&3840&&(te||!fe?te||(Q(ae,{noResolve:te,...L}),s(11,fe=!0)):Q(ae,{noResolve:te})),p.$$.dirty[0]&61440&&(M||!me?M||(I(se,{noResolve:M,...W}),s(15,me=!0)):I(se,{noResolve:M})),p.$$.dirty[0]&983040&&(V||!_e?V||(G(O,{noResolve:V,...ne}),s(19,_e=!0)):G(O,{noResolve:V})),p.$$.dirty[0]&15728640&&(D||!ee?D||(Te(de,{noResolve:D,...K}),s(23,ee=!0)):Te(de,{noResolve:D})),p.$$.dirty[0]&251658240&&(A||!je?A||(he(re,{noResolve:A,...X}),s(27,je=!0)):he(re,{noResolve:A})),p.$$.dirty[0]&1879048192|p.$$.dirty[1]&1&&(le||!we?le||(U(ie,{noResolve:le,...H}),s(31,we=!0)):U(ie,{noResolve:le}))},s(9,te=Z`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(10,ae=`select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta`),s(13,M=Z`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(14,se=`select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)`),s(17,V=Z`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(18,O=`select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week`),s(21,D=Z`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`),s(22,de=`select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week`),s(25,A=Z`select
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
from (select max(month) as max_month from pps.plan_sop)`),s(26,re=`select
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
from (select max(month) as max_month from pps.plan_sop)`),s(29,le=Z`select week, 'Fermenters over capacity' as exception,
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
order by week`),s(30,ie=`select week, 'Fermenters over capacity' as exception,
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
order by week`),[B,Y,xe,ue,N,J,o,r,L,te,ae,fe,W,M,se,me,ne,V,O,_e,K,D,de,ee,X,A,re,je,H,le,ie,we,t]}class ma extends gt{constructor(a){super(),xt(this,a,Vt,Yt,ht,{data:6},null,[-1,-1])}}export{ma as component};
