import{s as qa,d as c,i,a as Oe,b as h,c as w,h as Ta,e as E,f as ze,g as Te,j as va,k as p,l as F,m as la,n as Ca,o as Ea,p as Fa,q as Da,r as Be,t as $a,u as Ra}from"../chunks/scheduler.D28wGGrr.js";import{S as Ma,i as Ia,d as $,t as d,a as _,c as $e,m as R,b as q,e as T,g as Re}from"../chunks/index.3rNMAWMp.js";import{e as Sa,s as Ha,Q as qe,p as La,a as ma,r as ca,b as Aa}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BC_ZIkAw.js";import{w as Ua}from"../chunks/entry.Bq3NZRip.js";import{h as A,p as Na}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Pa}from"../chunks/stores.BZlE5Jc9.js";import{L as Ba}from"../chunks/LinkButton.sGhLfFMK.js";import{D as Qa}from"../chunks/Details.CyP8_uAj.js";import{Q as Ce}from"../chunks/QueryViewer.CzFuQ8dO.js";import{B as ia}from"../chunks/BarChart.DmqhaVUc.js";import{B as Ye}from"../chunks/BigValue.BqCrhCLH.js";import{L as _a}from"../chunks/LineChart.CziQPjBs.js";import{R as Va}from"../chunks/ReferenceArea.C3guMUAn.js";import{R as Oa}from"../chunks/ReferenceLine.1E3ueh0O.js";function ja(l){let t,r=g.title+"",a;return{c(){t=F("h1"),a=Ra(r),this.h()},l(n){t=E(n,"H1",{class:!0});var m=va(t);a=$a(m,r),m.forEach(c),this.h()},h(){h(t,"class","title")},m(n,m){i(n,t,m),Oe(t,a)},p:Be,d(n){n&&c(t)}}}function xa(l){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:Be,p:Be,d:Be}}function Ga(l){let t,r,a,n,m;return document.title=t=g.title,{c(){r=p(),a=F("meta"),n=p(),m=F("meta"),this.h()},l(s){r=w(s),a=E(s,"META",{property:!0,content:!0}),n=w(s),m=E(s,"META",{name:!0,content:!0}),this.h()},h(){var s,f;h(a,"property","og:title"),h(a,"content",((s=g.og)==null?void 0:s.title)??g.title),h(m,"name","twitter:title"),h(m,"content",((f=g.og)==null?void 0:f.title)??g.title)},m(s,f){i(s,r,f),i(s,a,f),i(s,n,f),i(s,m,f)},p(s,f){f&0&&t!==(t=g.title)&&(document.title=t)},d(s){s&&(c(r),c(a),c(n),c(m))}}}function Wa(l){var m,s;let t,r,a=(g.description||((m=g.og)==null?void 0:m.description))&&Ka(),n=((s=g.og)==null?void 0:s.image)&&Xa();return{c(){a&&a.c(),t=p(),n&&n.c(),r=ze()},l(f){a&&a.l(f),t=w(f),n&&n.l(f),r=ze()},m(f,D){a&&a.m(f,D),i(f,t,D),n&&n.m(f,D),i(f,r,D)},p(f,D){var te,fe;(g.description||(te=g.og)!=null&&te.description)&&a.p(f,D),(fe=g.og)!=null&&fe.image&&n.p(f,D)},d(f){f&&(c(t),c(r)),a&&a.d(f),n&&n.d(f)}}}function Ka(l){let t,r,a,n,m;return{c(){t=F("meta"),r=p(),a=F("meta"),n=p(),m=F("meta"),this.h()},l(s){t=E(s,"META",{name:!0,content:!0}),r=w(s),a=E(s,"META",{property:!0,content:!0}),n=w(s),m=E(s,"META",{name:!0,content:!0}),this.h()},h(){var s,f,D;h(t,"name","description"),h(t,"content",g.description??((s=g.og)==null?void 0:s.description)),h(a,"property","og:description"),h(a,"content",((f=g.og)==null?void 0:f.description)??g.description),h(m,"name","twitter:description"),h(m,"content",((D=g.og)==null?void 0:D.description)??g.description)},m(s,f){i(s,t,f),i(s,r,f),i(s,a,f),i(s,n,f),i(s,m,f)},p:Be,d(s){s&&(c(t),c(r),c(a),c(n),c(m))}}}function Xa(l){let t,r,a;return{c(){t=F("meta"),r=p(),a=F("meta"),this.h()},l(n){t=E(n,"META",{property:!0,content:!0}),r=w(n),a=E(n,"META",{name:!0,content:!0}),this.h()},h(){var n,m;h(t,"property","og:image"),h(t,"content",ma((n=g.og)==null?void 0:n.image)),h(a,"name","twitter:image"),h(a,"content",ma((m=g.og)==null?void 0:m.image))},m(n,m){i(n,t,m),i(n,r,m),i(n,a,m)},p:Be,d(n){n&&(c(t),c(r),c(a))}}}function ua(l){let t,r;return t=new Ce({props:{queryID:"demand",queryResult:l[0]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&1&&(m.queryResult=a[0]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function fa(l){let t,r;return t=new Ce({props:{queryID:"acc",queryResult:l[1]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&2&&(m.queryResult=a[1]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function da(l){let t,r;return t=new Ce({props:{queryID:"tsig",queryResult:l[2]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&4&&(m.queryResult=a[2]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function wa(l){let t,r;return t=new Ce({props:{queryID:"fva_year",queryResult:l[3]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&8&&(m.queryResult=a[3]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function pa(l){let t,r;return t=new Ce({props:{queryID:"tiles",queryResult:l[4]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&16&&(m.queryResult=a[4]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function ga(l){let t,r;return t=new Ce({props:{queryID:"acc_spark",queryResult:l[5]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&32&&(m.queryResult=a[5]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function ha(l){let t,r;return t=new Ce({props:{queryID:"last_q",queryResult:l[6]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&64&&(m.queryResult=a[6]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function ya(l){let t,r;return t=new Ce({props:{queryID:"launch",queryResult:l[7]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&128&&(m.queryResult=a[7]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function ka(l){let t,r;return t=new Ce({props:{queryID:"launch_marks",queryResult:l[8]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&256&&(m.queryResult=a[8]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function ba(l){let t,r;return t=new Ce({props:{queryID:"plan27",queryResult:l[9]}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&512&&(m.queryResult=a[9]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Ya(l){let t,r;return t=new Va({props:{xMin:"2026-05-01",xMax:"2026-06-30",label:"Unforecast launch",color:"warning"}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p:Be,i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function za(l){let t,r;return t=new Oa({props:{data:l[8],x:"week",label:"label",color:"positive",lineType:"dashed"}}),{c(){T(t.$$.fragment)},l(a){q(t.$$.fragment,a)},m(a,n){R(t,a,n),r=!0},p(a,n){const m={};n[0]&256&&(m.data=a[8]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Ja(l){let t;return{c(){t=Ra("Sales pipeline: funnel, win rate, lost reasons")},l(r){t=$a(r,"Sales pipeline: funnel, win rate, lost reasons")},m(r,a){i(r,t,a)},d(r){r&&c(t)}}}function Za(l){let t,r=`<li class="markdown"><strong class="markdown">Forecast accuracy:</strong> 1 − Σ|orders − forecast| ÷ Σ orders (1 − WMAPE), monthly; target 85% [mock].</li> <li class="markdown"><strong class="markdown">Bias:</strong> Σ(forecast − orders) ÷ Σ orders; positive = over-forecast.</li> <li class="markdown"><strong class="markdown">Tracking signal:</strong> Σ(orders − forecast) ÷ mean |orders − forecast|, last 12 months; beyond ±4, re-fit.</li> <li class="markdown"><strong class="markdown">Value added:</strong> plan accuracy minus the naive &quot;same month last year&quot; forecast&#39;s.</li> <li class="markdown"><strong class="markdown">Statistical forecast:</strong> Holt-Winters exponential smoothing (seasonal, damped trend), refit each month on the orders known then.</li> <li class="markdown"><strong class="markdown">Pipeline:</strong> each open deal adds its annual volume ÷ 12 per month after expected close,
weighted by win probability. Renewals are already in the plan.</li>`;return{c(){t=F("ul"),t.innerHTML=r,this.h()},l(a){t=E(a,"UL",{class:!0,"data-svelte-h":!0}),Te(t)!=="svelte-19n6t7p"&&(t.innerHTML=r),this.h()},h(){h(t,"class","markdown")},m(a,n){i(a,t,n)},p:Be,d(a){a&&c(t)}}}function et(l){let t,r,a,n,m,s,f,D,te,fe,U,G,W,re,ye,de,je="<small>Last 12 months · forecast = the annual demand plan</small>",se,C,K,Qe,oe,Ve,P,we,X,Ee,J,xe='<a href="#demand-trend-orders-vs-forecast">Demand Trend: Orders vs Forecast</a>',ne,V,Fe="Descriptive · monthly orders vs plan",De,le,Me,N,ke='<a href="#forecast-vs-actual-by-customer-last-quarter">Forecast vs Actual by Customer, Last Quarter</a>',be,pe,Ge="Diagnostic · last 3 months",Ie,B,me,O,We='<a href="#event-impact-beverage-launch">Event Impact: Beverage Launch</a>',Se,ge,ve="Diagnostic · orders vs plan, with the dates the CRM opened and won the deal",ce,Y,He,Z,Ke='<a href="#2027-demand-plan-and-sales-pipeline">2027 Demand Plan and Sales Pipeline</a>',ie,j,Le="Predictive · 2027 plan plus open CRM deals",Ae,_e,Ue,Q,ue,z,Ne,ee=typeof g<"u"&&g.title&&g.hide_title!==!0&&ja();function Xe(e,o){return typeof g<"u"&&g.title?Ga:xa}let ae=Xe()(l),x=typeof g=="object"&&Wa(),y=l[0]&&ua(l),k=l[1]&&fa(l),b=l[2]&&da(l),u=l[3]&&wa(l),v=l[4]&&pa(l),M=l[5]&&ga(l),I=l[6]&&ha(l),S=l[7]&&ya(l),H=l[8]&&ka(l),L=l[9]&&ba(l);return K=new Ye({props:{data:l[5],value:"accuracy_12m",title:"Forecast accuracy",fmt:"pct1",sparkline:"month",sparklineType:"line",comparison:"accuracy_gap",comparisonTitle:"vs 85% target",comparisonFmt:"pct1",link:"/demand/accuracy"}}),oe=new Ye({props:{data:l[4],value:"bias_12m",title:"Bias (+ = over-forecast)",fmt:"pct1",link:"/demand/accuracy"}}),P=new Ye({props:{data:l[4],value:"tracking_signal",title:"Tracking signal (±4)",fmt:"num1",link:"/demand/accuracy"}}),X=new Ye({props:{data:l[4],value:"fva_latest",title:"Value added vs naive forecast, 2026",fmt:"pct1",link:"/demand/accuracy"}}),le=new _a({props:{data:l[0],x:"month",y:["customer_orders","forecast"],colorPalette:["#236aa4","#e8590c"],yFmt:"num0",yAxisTitle:"kg of powder",title:"Customer orders vs forecast",$$slots:{default:[Ya]},$$scope:{ctx:l}}}),B=new ia({props:{data:l[6],x:"customer",y:["forecast","orders"],type:"grouped",sort:"false",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#e8590c","#236aa4"],title:"Forecast vs orders, tonnes"}}),Y=new _a({props:{data:l[7],x:"week",y:["beverage_orders","beverage_plan"],yFmt:"num0",colorPalette:["#236aa4","#e8590c"],yAxisTitle:"kg of powder",title:"Beverage orders vs plan, weekly",$$slots:{default:[za]},$$scope:{ctx:l}}}),_e=new ia({props:{data:l[9],x:"month",y:["plan","weighted_new_business","if_every_open_deal_wins"],type:"stacked",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4","#e8590c","#f4c7a8"],title:"Plan, weighted pipeline, and the rest of the open pipeline"}}),Q=new Ba({props:{url:"/demand/pipeline",$$slots:{default:[Ja]},$$scope:{ctx:l}}}),z=new Qa({props:{title:"Definitions",$$slots:{default:[Za]},$$scope:{ctx:l}}}),{c(){ee&&ee.c(),t=p(),ae.c(),r=F("meta"),a=F("meta"),x&&x.c(),n=ze(),m=p(),y&&y.c(),s=p(),k&&k.c(),f=p(),b&&b.c(),D=p(),u&&u.c(),te=p(),v&&v.c(),fe=p(),M&&M.c(),U=p(),I&&I.c(),G=p(),S&&S.c(),W=p(),H&&H.c(),re=p(),L&&L.c(),ye=p(),de=F("div"),de.innerHTML=je,se=p(),C=F("div"),T(K.$$.fragment),Qe=p(),T(oe.$$.fragment),Ve=p(),T(P.$$.fragment),we=p(),T(X.$$.fragment),Ee=p(),J=F("h2"),J.innerHTML=xe,ne=p(),V=F("small"),V.textContent=Fe,De=p(),T(le.$$.fragment),Me=p(),N=F("h2"),N.innerHTML=ke,be=p(),pe=F("small"),pe.textContent=Ge,Ie=p(),T(B.$$.fragment),me=p(),O=F("h2"),O.innerHTML=We,Se=p(),ge=F("small"),ge.textContent=ve,ce=p(),T(Y.$$.fragment),He=p(),Z=F("h2"),Z.innerHTML=Ke,ie=p(),j=F("small"),j.textContent=Le,Ae=p(),T(_e.$$.fragment),Ue=p(),T(Q.$$.fragment),ue=p(),T(z.$$.fragment),this.h()},l(e){ee&&ee.l(e),t=w(e);const o=Ta("svelte-2igo1p",document.head);ae.l(o),r=E(o,"META",{name:!0,content:!0}),a=E(o,"META",{name:!0,content:!0}),x&&x.l(o),n=ze(),o.forEach(c),m=w(e),y&&y.l(e),s=w(e),k&&k.l(e),f=w(e),b&&b.l(e),D=w(e),u&&u.l(e),te=w(e),v&&v.l(e),fe=w(e),M&&M.l(e),U=w(e),I&&I.l(e),G=w(e),S&&S.l(e),W=w(e),H&&H.l(e),re=w(e),L&&L.l(e),ye=w(e),de=E(e,"DIV",{"data-svelte-h":!0}),Te(de)!=="svelte-hek6se"&&(de.innerHTML=je),se=w(e),C=E(e,"DIV",{class:!0});var he=va(C);q(K.$$.fragment,he),Qe=w(he),q(oe.$$.fragment,he),Ve=w(he),q(P.$$.fragment,he),we=w(he),q(X.$$.fragment,he),he.forEach(c),Ee=w(e),J=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Te(J)!=="svelte-twpxy3"&&(J.innerHTML=xe),ne=w(e),V=E(e,"SMALL",{"data-svelte-h":!0}),Te(V)!=="svelte-19kctu3"&&(V.textContent=Fe),De=w(e),q(le.$$.fragment,e),Me=w(e),N=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Te(N)!=="svelte-81ybxb"&&(N.innerHTML=ke),be=w(e),pe=E(e,"SMALL",{"data-svelte-h":!0}),Te(pe)!=="svelte-9fq1nq"&&(pe.textContent=Ge),Ie=w(e),q(B.$$.fragment,e),me=w(e),O=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Te(O)!=="svelte-1amx56g"&&(O.innerHTML=We),Se=w(e),ge=E(e,"SMALL",{"data-svelte-h":!0}),Te(ge)!=="svelte-153tv1h"&&(ge.textContent=ve),ce=w(e),q(Y.$$.fragment,e),He=w(e),Z=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Te(Z)!=="svelte-n1wkki"&&(Z.innerHTML=Ke),ie=w(e),j=E(e,"SMALL",{"data-svelte-h":!0}),Te(j)!=="svelte-1g4k1t1"&&(j.textContent=Le),Ae=w(e),q(_e.$$.fragment,e),Ue=w(e),q(Q.$$.fragment,e),ue=w(e),q(z.$$.fragment,e),this.h()},h(){h(r,"name","twitter:card"),h(r,"content","summary_large_image"),h(a,"name","twitter:site"),h(a,"content","@evidence_dev"),h(C,"class","grid grid-cols-2 lg:grid-cols-4"),h(J,"class","markdown"),h(J,"id","demand-trend-orders-vs-forecast"),h(N,"class","markdown"),h(N,"id","forecast-vs-actual-by-customer-last-quarter"),h(O,"class","markdown"),h(O,"id","event-impact-beverage-launch"),h(Z,"class","markdown"),h(Z,"id","2027-demand-plan-and-sales-pipeline")},m(e,o){ee&&ee.m(e,o),i(e,t,o),ae.m(document.head,null),Oe(document.head,r),Oe(document.head,a),x&&x.m(document.head,null),Oe(document.head,n),i(e,m,o),y&&y.m(e,o),i(e,s,o),k&&k.m(e,o),i(e,f,o),b&&b.m(e,o),i(e,D,o),u&&u.m(e,o),i(e,te,o),v&&v.m(e,o),i(e,fe,o),M&&M.m(e,o),i(e,U,o),I&&I.m(e,o),i(e,G,o),S&&S.m(e,o),i(e,W,o),H&&H.m(e,o),i(e,re,o),L&&L.m(e,o),i(e,ye,o),i(e,de,o),i(e,se,o),i(e,C,o),R(K,C,null),Oe(C,Qe),R(oe,C,null),Oe(C,Ve),R(P,C,null),Oe(C,we),R(X,C,null),i(e,Ee,o),i(e,J,o),i(e,ne,o),i(e,V,o),i(e,De,o),R(le,e,o),i(e,Me,o),i(e,N,o),i(e,be,o),i(e,pe,o),i(e,Ie,o),R(B,e,o),i(e,me,o),i(e,O,o),i(e,Se,o),i(e,ge,o),i(e,ce,o),R(Y,e,o),i(e,He,o),i(e,Z,o),i(e,ie,o),i(e,j,o),i(e,Ae,o),R(_e,e,o),i(e,Ue,o),R(Q,e,o),i(e,ue,o),R(z,e,o),Ne=!0},p(e,o){typeof g<"u"&&g.title&&g.hide_title!==!0&&ee.p(e,o),ae.p(e,o),typeof g=="object"&&x.p(e,o),e[0]?y?(y.p(e,o),o[0]&1&&_(y,1)):(y=ua(e),y.c(),_(y,1),y.m(s.parentNode,s)):y&&(Re(),d(y,1,1,()=>{y=null}),$e()),e[1]?k?(k.p(e,o),o[0]&2&&_(k,1)):(k=fa(e),k.c(),_(k,1),k.m(f.parentNode,f)):k&&(Re(),d(k,1,1,()=>{k=null}),$e()),e[2]?b?(b.p(e,o),o[0]&4&&_(b,1)):(b=da(e),b.c(),_(b,1),b.m(D.parentNode,D)):b&&(Re(),d(b,1,1,()=>{b=null}),$e()),e[3]?u?(u.p(e,o),o[0]&8&&_(u,1)):(u=wa(e),u.c(),_(u,1),u.m(te.parentNode,te)):u&&(Re(),d(u,1,1,()=>{u=null}),$e()),e[4]?v?(v.p(e,o),o[0]&16&&_(v,1)):(v=pa(e),v.c(),_(v,1),v.m(fe.parentNode,fe)):v&&(Re(),d(v,1,1,()=>{v=null}),$e()),e[5]?M?(M.p(e,o),o[0]&32&&_(M,1)):(M=ga(e),M.c(),_(M,1),M.m(U.parentNode,U)):M&&(Re(),d(M,1,1,()=>{M=null}),$e()),e[6]?I?(I.p(e,o),o[0]&64&&_(I,1)):(I=ha(e),I.c(),_(I,1),I.m(G.parentNode,G)):I&&(Re(),d(I,1,1,()=>{I=null}),$e()),e[7]?S?(S.p(e,o),o[0]&128&&_(S,1)):(S=ya(e),S.c(),_(S,1),S.m(W.parentNode,W)):S&&(Re(),d(S,1,1,()=>{S=null}),$e()),e[8]?H?(H.p(e,o),o[0]&256&&_(H,1)):(H=ka(e),H.c(),_(H,1),H.m(re.parentNode,re)):H&&(Re(),d(H,1,1,()=>{H=null}),$e()),e[9]?L?(L.p(e,o),o[0]&512&&_(L,1)):(L=ba(e),L.c(),_(L,1),L.m(ye.parentNode,ye)):L&&(Re(),d(L,1,1,()=>{L=null}),$e());const he={};o[0]&32&&(he.data=e[5]),K.$set(he);const ea={};o[0]&16&&(ea.data=e[4]),oe.$set(ea);const aa={};o[0]&16&&(aa.data=e[4]),P.$set(aa);const ta={};o[0]&16&&(ta.data=e[4]),X.$set(ta);const Je={};o[0]&1&&(Je.data=e[0]),o[2]&1024&&(Je.$$scope={dirty:o,ctx:e}),le.$set(Je);const ra={};o[0]&64&&(ra.data=e[6]),B.$set(ra);const Ze={};o[0]&128&&(Ze.data=e[7]),o[0]&256|o[2]&1024&&(Ze.$$scope={dirty:o,ctx:e}),Y.$set(Ze);const sa={};o[0]&512&&(sa.data=e[9]),_e.$set(sa);const oa={};o[2]&1024&&(oa.$$scope={dirty:o,ctx:e}),Q.$set(oa);const na={};o[2]&1024&&(na.$$scope={dirty:o,ctx:e}),z.$set(na)},i(e){Ne||(_(y),_(k),_(b),_(u),_(v),_(M),_(I),_(S),_(H),_(L),_(K.$$.fragment,e),_(oe.$$.fragment,e),_(P.$$.fragment,e),_(X.$$.fragment,e),_(le.$$.fragment,e),_(B.$$.fragment,e),_(Y.$$.fragment,e),_(_e.$$.fragment,e),_(Q.$$.fragment,e),_(z.$$.fragment,e),Ne=!0)},o(e){d(y),d(k),d(b),d(u),d(v),d(M),d(I),d(S),d(H),d(L),d(K.$$.fragment,e),d(oe.$$.fragment,e),d(P.$$.fragment,e),d(X.$$.fragment,e),d(le.$$.fragment,e),d(B.$$.fragment,e),d(Y.$$.fragment,e),d(_e.$$.fragment,e),d(Q.$$.fragment,e),d(z.$$.fragment,e),Ne=!1},d(e){e&&(c(t),c(m),c(s),c(f),c(D),c(te),c(fe),c(U),c(G),c(W),c(re),c(ye),c(de),c(se),c(C),c(Ee),c(J),c(ne),c(V),c(De),c(Me),c(N),c(be),c(pe),c(Ie),c(me),c(O),c(Se),c(ge),c(ce),c(He),c(Z),c(ie),c(j),c(Ae),c(Ue),c(ue)),ee&&ee.d(e),ae.d(e),c(r),c(a),x&&x.d(e),c(n),y&&y.d(e),k&&k.d(e),b&&b.d(e),u&&u.d(e),v&&v.d(e),M&&M.d(e),I&&I.d(e),S&&S.d(e),H&&H.d(e),L&&L.d(e),$(K),$(oe),$(P),$(X),$(le,e),$(B,e),$(Y,e),$(_e,e),$(Q,e),$(z,e)}}}const g={title:"Demand planning"};function at(l,t,r){let a,n;la(l,Pa,u=>r(52,a=u)),la(l,ca,u=>r(58,n=u));let{data:m}=t,{data:s={},customFormattingSettings:f,__db:D,inputs:te}=m;Ca(ca,n="7797578ed5ef89c9801dbada9655ee07",n);let fe=Sa(Ua(te));Ea(fe.subscribe(u=>te=u)),Fa(Aa,{getCustomFormats:()=>f.customFormats||[]});const U=(u,v)=>Na(D.query,u,{query_name:v});Ha(U),a.params,Da(()=>!0);let G={initialData:void 0,initialError:void 0},W=A`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`,re="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly";s.demand_data&&(s.demand_data instanceof Error?G.initialError=s.demand_data:G.initialData=s.demand_data,s.demand_columns&&(G.knownColumns=s.demand_columns));let ye,de=!1;const je=qe.createReactive({callback:u=>{r(0,ye=u)},execFn:U},{id:"demand",...G});je(re,{noResolve:W,...G}),globalThis[Symbol.for("demand")]={get value(){return ye}};let se={initialData:void 0,initialError:void 0},C=A`with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month`,K=`with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month`;s.acc_data&&(s.acc_data instanceof Error?se.initialError=s.acc_data:se.initialData=s.acc_data,s.acc_columns&&(se.knownColumns=s.acc_columns));let Qe,oe=!1;const Ve=qe.createReactive({callback:u=>{r(1,Qe=u)},execFn:U},{id:"acc",...se});Ve(K,{noResolve:C,...se}),globalThis[Symbol.for("acc")]={get value(){return Qe}};let P={initialData:void 0,initialError:void 0},we=A`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12`,X=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12`;s.tsig_data&&(s.tsig_data instanceof Error?P.initialError=s.tsig_data:P.initialData=s.tsig_data,s.tsig_columns&&(P.knownColumns=s.tsig_columns));let Ee,J=!1;const xe=qe.createReactive({callback:u=>{r(2,Ee=u)},execFn:U},{id:"tsig",...P});xe(X,{noResolve:we,...P}),globalThis[Symbol.for("tsig")]={get value(){return Ee}};let ne={initialData:void 0,initialError:void 0},V=A`with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1`,Fe=`with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1`;s.fva_year_data&&(s.fva_year_data instanceof Error?ne.initialError=s.fva_year_data:ne.initialData=s.fva_year_data,s.fva_year_columns&&(ne.knownColumns=s.fva_year_columns));let De,le=!1;const Me=qe.createReactive({callback:u=>{r(3,De=u)},execFn:U},{id:"fva_year",...ne});Me(Fe,{noResolve:V,...ne}),globalThis[Symbol.for("fva_year")]={get value(){return De}};let N={initialData:void 0,initialError:void 0},ke=A`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from (select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12) where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from (with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1) order by year desc limit 1) as fva_latest
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) a order by month desc limit 1`,be=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from (select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12) where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from (with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1) order by year desc limit 1) as fva_latest
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) a order by month desc limit 1`;s.tiles_data&&(s.tiles_data instanceof Error?N.initialError=s.tiles_data:N.initialData=s.tiles_data,s.tiles_columns&&(N.knownColumns=s.tiles_columns));let pe,Ge=!1;const Ie=qe.createReactive({callback:u=>{r(4,pe=u)},execFn:U},{id:"tiles",...N});Ie(be,{noResolve:ke,...N}),globalThis[Symbol.for("tiles")]={get value(){return pe}};let B={initialData:void 0,initialError:void 0},me=A`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12 order by month desc`,O=`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12 order by month desc`;s.acc_spark_data&&(s.acc_spark_data instanceof Error?B.initialError=s.acc_spark_data:B.initialData=s.acc_spark_data,s.acc_spark_columns&&(B.knownColumns=s.acc_spark_columns));let We,Se=!1;const ge=qe.createReactive({callback:u=>{r(5,We=u)},execFn:U},{id:"acc_spark",...B});ge(O,{noResolve:me,...B}),globalThis[Symbol.for("acc_spark")]={get value(){return We}};let ve={initialData:void 0,initialError:void 0},ce=A`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`,Y=`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`;s.last_q_data&&(s.last_q_data instanceof Error?ve.initialError=s.last_q_data:ve.initialData=s.last_q_data,s.last_q_columns&&(ve.knownColumns=s.last_q_columns));let He,Z=!1;const Ke=qe.createReactive({callback:u=>{r(6,He=u)},execFn:U},{id:"last_q",...ve});Ke(Y,{noResolve:ce,...ve}),globalThis[Symbol.for("last_q")]={get value(){return He}};let ie={initialData:void 0,initialError:void 0},j=A`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`,Le="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly";s.launch_data&&(s.launch_data instanceof Error?ie.initialError=s.launch_data:ie.initialData=s.launch_data,s.launch_columns&&(ie.knownColumns=s.launch_columns));let Ae,_e=!1;const Ue=qe.createReactive({callback:u=>{r(7,Ae=u)},execFn:U},{id:"launch",...ie});Ue(Le,{noResolve:j,...ie}),globalThis[Symbol.for("launch")]={get value(){return Ae}};let Q={initialData:void 0,initialError:void 0},ue=A`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`,z=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`;s.launch_marks_data&&(s.launch_marks_data instanceof Error?Q.initialError=s.launch_marks_data:Q.initialData=s.launch_marks_data,s.launch_marks_columns&&(Q.knownColumns=s.launch_marks_columns));let Ne,ee=!1;const Xe=qe.createReactive({callback:u=>{r(8,Ne=u)},execFn:U},{id:"launch_marks",...Q});Xe(z,{noResolve:ue,...Q}),globalThis[Symbol.for("launch_marks")]={get value(){return Ne}};let Pe={initialData:void 0,initialError:void 0},ae=A`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`,x=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`;s.plan27_data&&(s.plan27_data instanceof Error?Pe.initialError=s.plan27_data:Pe.initialData=s.plan27_data,s.plan27_columns&&(Pe.knownColumns=s.plan27_columns));let y,k=!1;const b=qe.createReactive({callback:u=>{r(9,y=u)},execFn:U},{id:"plan27",...Pe});return b(x,{noResolve:ae,...Pe}),globalThis[Symbol.for("plan27")]={get value(){return y}},l.$$set=u=>{"data"in u&&r(10,m=u.data)},l.$$.update=()=>{l.$$.dirty[0]&1024&&r(11,{data:s={},customFormattingSettings:f,__db:D}=m,s),l.$$.dirty[0]&2048&&La.set(Object.keys(s).length>0),l.$$.dirty[1]&2097152&&a.params,l.$$.dirty[0]&61440&&(W||!de?W||(je(re,{noResolve:W,...G}),r(15,de=!0)):je(re,{noResolve:W})),l.$$.dirty[0]&983040&&(C||!oe?C||(Ve(K,{noResolve:C,...se}),r(19,oe=!0)):Ve(K,{noResolve:C})),l.$$.dirty[0]&15728640&&(we||!J?we||(xe(X,{noResolve:we,...P}),r(23,J=!0)):xe(X,{noResolve:we})),l.$$.dirty[0]&251658240&&(V||!le?V||(Me(Fe,{noResolve:V,...ne}),r(27,le=!0)):Me(Fe,{noResolve:V})),l.$$.dirty[0]&1879048192|l.$$.dirty[1]&1&&(ke||!Ge?ke||(Ie(be,{noResolve:ke,...N}),r(31,Ge=!0)):Ie(be,{noResolve:ke})),l.$$.dirty[1]&30&&(me||!Se?me||(ge(O,{noResolve:me,...B}),r(35,Se=!0)):ge(O,{noResolve:me})),l.$$.dirty[1]&480&&(ce||!Z?ce||(Ke(Y,{noResolve:ce,...ve}),r(39,Z=!0)):Ke(Y,{noResolve:ce})),l.$$.dirty[1]&7680&&(j||!_e?j||(Ue(Le,{noResolve:j,...ie}),r(43,_e=!0)):Ue(Le,{noResolve:j})),l.$$.dirty[1]&122880&&(ue||!ee?ue||(Xe(z,{noResolve:ue,...Q}),r(47,ee=!0)):Xe(z,{noResolve:ue})),l.$$.dirty[1]&1966080&&(ae||!k?ae||(b(x,{noResolve:ae,...Pe}),r(51,k=!0)):b(x,{noResolve:ae}))},r(13,W=A`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`),r(14,re="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly"),r(17,C=A`with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month`),r(18,K=`with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month`),r(21,we=A`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12`),r(22,X=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12`),r(25,V=A`with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1`),r(26,Fe=`with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1`),r(29,ke=A`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from (select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12) where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from (with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1) order by year desc limit 1) as fva_latest
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) a order by month desc limit 1`),r(30,be=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from (select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12) where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from (with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1) order by year desc limit 1) as fva_latest
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) a order by month desc limit 1`),r(33,me=A`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12 order by month desc`),r(34,O=`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
from (with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month) where months_in_window = 12 order by month desc`),r(37,ce=A`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`),r(38,Y=`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`),r(41,j=A`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`),r(42,Le="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly"),r(45,ue=A`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),r(46,z=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),r(49,ae=A`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),r(50,x=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),[ye,Qe,Ee,De,pe,We,He,Ae,Ne,y,m,s,G,W,re,de,se,C,K,oe,P,we,X,J,ne,V,Fe,le,N,ke,be,Ge,B,me,O,Se,ve,ce,Y,Z,ie,j,Le,_e,Q,ue,z,ee,Pe,ae,x,k,a]}class pt extends Ma{constructor(t){super(),Ia(this,t,at,et,qa,{data:10},null,[-1,-1,-1])}}export{pt as component};
