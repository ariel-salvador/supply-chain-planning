import{s as $a,d as c,i,a as We,b as h,c as w,h as Ra,e as H,f as Xe,g as Fe,j as p,k as L,l as na,m as qa,o as Ta,n as Ca,p as Ea,q as Pe,t as ba,u as va,r as Fa}from"../chunks/scheduler.Dnia0ceK.js";import{S as Da,i as Ma,d as R,t as d,a as _,c as Te,m as q,b as T,e as C,g as Ce}from"../chunks/index.B39gTGF3.js";import"../chunks/VennDiagram.svelte_svelte_type_style_lang._t2btTk7.js";import{w as Ia}from"../chunks/entry.qJUZ5Hw4.js";import{e as Sa,s as Ha,Q as Ee,p as La,a as la,r as ma,C as Aa}from"../chunks/inferColumnTypes.CQoAc7yR.js";import{h as S}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Ua}from"../chunks/stores.nSW0KNC0.js";import{L as Na}from"../chunks/LinkButton.CRSsSFpY.js";import{D as Pa}from"../chunks/Details.tUGj8T8H.js";import{Q as De}from"../chunks/QueryViewer.cecNmMxC.js";import{B as ca}from"../chunks/BarChart.qGKi0t2W.js";import{B as Ke}from"../chunks/BigValue.D1Zpug3P.js";import{L as ia}from"../chunks/LineChart.CSdV9ofv.js";import{R as Ba}from"../chunks/ReferenceArea.QO5ES-rx.js";import{R as Qa}from"../chunks/ReferenceLine.5dJwrgBl.js";import{p as Va}from"../chunks/profile.BW8tN6E9.js";function Oa(l){let t,r=g.title+"",a;return{c(){t=L("h1"),a=va(r),this.h()},l(n){t=H(n,"H1",{class:!0});var m=Fa(t);a=ba(m,r),m.forEach(c),this.h()},h(){h(t,"class","title")},m(n,m){i(n,t,m),We(t,a)},p:Pe,d(n){n&&c(t)}}}function ja(l){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:Pe,p:Pe,d:Pe}}function xa(l){let t,r,a,n,m;return document.title=t=g.title,{c(){r=p(),a=L("meta"),n=p(),m=L("meta"),this.h()},l(o){r=w(o),a=H(o,"META",{property:!0,content:!0}),n=w(o),m=H(o,"META",{name:!0,content:!0}),this.h()},h(){var o,f;h(a,"property","og:title"),h(a,"content",((o=g.og)==null?void 0:o.title)??g.title),h(m,"name","twitter:title"),h(m,"content",((f=g.og)==null?void 0:f.title)??g.title)},m(o,f){i(o,r,f),i(o,a,f),i(o,n,f),i(o,m,f)},p(o,f){f&0&&t!==(t=g.title)&&(document.title=t)},d(o){o&&(c(r),c(a),c(n),c(m))}}}function Ga(l){var m,o;let t,r,a=(g.description||((m=g.og)==null?void 0:m.description))&&Ka(),n=((o=g.og)==null?void 0:o.image)&&Wa();return{c(){a&&a.c(),t=p(),n&&n.c(),r=Xe()},l(f){a&&a.l(f),t=w(f),n&&n.l(f),r=Xe()},m(f,E){a&&a.m(f,E),i(f,t,E),n&&n.m(f,E),i(f,r,E)},p(f,E){var Z,fe;(g.description||(Z=g.og)!=null&&Z.description)&&a.p(f,E),(fe=g.og)!=null&&fe.image&&n.p(f,E)},d(f){f&&(c(t),c(r)),a&&a.d(f),n&&n.d(f)}}}function Ka(l){let t,r,a,n,m;return{c(){t=L("meta"),r=p(),a=L("meta"),n=p(),m=L("meta"),this.h()},l(o){t=H(o,"META",{name:!0,content:!0}),r=w(o),a=H(o,"META",{property:!0,content:!0}),n=w(o),m=H(o,"META",{name:!0,content:!0}),this.h()},h(){var o,f,E;h(t,"name","description"),h(t,"content",g.description??((o=g.og)==null?void 0:o.description)),h(a,"property","og:description"),h(a,"content",((f=g.og)==null?void 0:f.description)??g.description),h(m,"name","twitter:description"),h(m,"content",((E=g.og)==null?void 0:E.description)??g.description)},m(o,f){i(o,t,f),i(o,r,f),i(o,a,f),i(o,n,f),i(o,m,f)},p:Pe,d(o){o&&(c(t),c(r),c(a),c(n),c(m))}}}function Wa(l){let t,r,a;return{c(){t=L("meta"),r=p(),a=L("meta"),this.h()},l(n){t=H(n,"META",{property:!0,content:!0}),r=w(n),a=H(n,"META",{name:!0,content:!0}),this.h()},h(){var n,m;h(t,"property","og:image"),h(t,"content",la((n=g.og)==null?void 0:n.image)),h(a,"name","twitter:image"),h(a,"content",la((m=g.og)==null?void 0:m.image))},m(n,m){i(n,t,m),i(n,r,m),i(n,a,m)},p:Pe,d(n){n&&(c(t),c(r),c(a))}}}function _a(l){let t,r;return t=new De({props:{queryID:"demand",queryResult:l[0]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&1&&(m.queryResult=a[0]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function ua(l){let t,r;return t=new De({props:{queryID:"acc",queryResult:l[1]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&2&&(m.queryResult=a[1]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function fa(l){let t,r;return t=new De({props:{queryID:"tsig",queryResult:l[2]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&4&&(m.queryResult=a[2]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function da(l){let t,r;return t=new De({props:{queryID:"fva_year",queryResult:l[3]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&8&&(m.queryResult=a[3]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function wa(l){let t,r;return t=new De({props:{queryID:"tiles",queryResult:l[4]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&16&&(m.queryResult=a[4]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function pa(l){let t,r;return t=new De({props:{queryID:"acc_spark",queryResult:l[5]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&32&&(m.queryResult=a[5]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function ga(l){let t,r;return t=new De({props:{queryID:"last_q",queryResult:l[6]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&64&&(m.queryResult=a[6]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function ha(l){let t,r;return t=new De({props:{queryID:"launch",queryResult:l[7]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&128&&(m.queryResult=a[7]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function ya(l){let t,r;return t=new De({props:{queryID:"launch_marks",queryResult:l[8]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&256&&(m.queryResult=a[8]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function ka(l){let t,r;return t=new De({props:{queryID:"plan27",queryResult:l[9]}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&512&&(m.queryResult=a[9]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function Xa(l){let t,r;return t=new Ba({props:{xMin:"2026-05-01",xMax:"2026-06-30",label:"Unforecast launch",color:"warning"}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p:Pe,i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function Ya(l){let t,r;return t=new Qa({props:{data:l[8],x:"week",label:"label",color:"positive",lineType:"dashed"}}),{c(){C(t.$$.fragment)},l(a){T(t.$$.fragment,a)},m(a,n){q(t,a,n),r=!0},p(a,n){const m={};n[0]&256&&(m.data=a[8]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){R(t,a)}}}function za(l){let t;return{c(){t=va("Sales pipeline: funnel, win rate, lost reasons")},l(r){t=ba(r,"Sales pipeline: funnel, win rate, lost reasons")},m(r,a){i(r,t,a)},d(r){r&&c(t)}}}function Ja(l){let t,r=`<li class="markdown"><strong class="markdown">Forecast accuracy:</strong> 1 − Σ|orders − forecast| ÷ Σ orders (1 − WMAPE), monthly; target 85% [mock].</li> <li class="markdown"><strong class="markdown">Bias:</strong> Σ(forecast − orders) ÷ Σ orders; positive = over-forecast.</li> <li class="markdown"><strong class="markdown">Tracking signal:</strong> Σ(orders − forecast) ÷ mean |orders − forecast|, last 12 months; beyond ±4, re-fit.</li> <li class="markdown"><strong class="markdown">Value added:</strong> plan accuracy minus the naive &quot;same month last year&quot; forecast&#39;s.</li> <li class="markdown"><strong class="markdown">Pipeline:</strong> each open deal adds its annual volume ÷ 12 per month after expected close,
weighted by win probability. Renewals are already in the plan.</li>`;return{c(){t=L("ul"),t.innerHTML=r,this.h()},l(a){t=H(a,"UL",{class:!0,"data-svelte-h":!0}),Fe(t)!=="svelte-gxdr8l"&&(t.innerHTML=r),this.h()},h(){h(t,"class","markdown")},m(a,n){i(a,t,n)},p:Pe,d(a){a&&c(t)}}}function Za(l){let t,r,a,n,m,o,f,E,Z,fe,A,x,G,ee,pe,de,Be="<small>Last 12 months · forecast = the annual demand plan</small>",ae,P,ge,te,Me,re,se,B,he,K,Qe='<a href="#demand-trend-orders-vs-forecast">Demand Trend: Orders vs Forecast</a>',Ie,O,ye="Descriptive · monthly orders vs plan",ke,oe,Se,W,be='<a href="#forecast-vs-actual-by-customer-last-quarter">Forecast vs Actual by Customer, Last Quarter</a>',ne,X,Ve="Diagnostic · last 3 months",He,le,me,U,Le='<a href="#event-impact-beverage-launch">Event Impact: Beverage Launch</a>',Ae,we,Oe="Diagnostic · orders vs plan, with the dates the CRM opened and won the deal",ce,Q,ve,Y,je='<a href="#2027-demand-plan-and-sales-pipeline">2027 Demand Plan and Sales Pipeline</a>',Ue,j,$e="Predictive · 2027 plan plus open CRM deals",Re,ie,Ne,_e,ue,V,qe,z=typeof g<"u"&&g.title&&g.hide_title!==!0&&Oa();function xe(e,s){return typeof g<"u"&&g.title?xa:ja}let J=xe()(l),N=typeof g=="object"&&Ga(),y=l[0]&&_a(l),k=l[1]&&ua(l),b=l[2]&&fa(l),v=l[3]&&da(l),u=l[4]&&wa(l),$=l[5]&&pa(l),F=l[6]&&ga(l),D=l[7]&&ha(l),M=l[8]&&ya(l),I=l[9]&&ka(l);return P=new Ke({props:{data:l[5],value:"accuracy_12m",title:"Forecast accuracy",fmt:"pct1",sparkline:"month",sparklineType:"line",comparison:"accuracy_gap",comparisonTitle:"vs 85% target",comparisonFmt:"pct1",link:"/demand/accuracy"}}),te=new Ke({props:{data:l[4],value:"bias_12m",title:"Bias (+ = over-forecast)",fmt:"pct1",link:"/demand/accuracy"}}),re=new Ke({props:{data:l[4],value:"tracking_signal",title:"Tracking signal (±4)",fmt:"num1",link:"/demand/accuracy"}}),B=new Ke({props:{data:l[4],value:"fva_latest",title:"Value added vs naive forecast, 2026",fmt:"pct1",link:"/demand/accuracy"}}),oe=new ia({props:{data:l[0],x:"month",y:["customer_orders","forecast"],colorPalette:["#236aa4","#e8590c"],yFmt:"num0",yAxisTitle:"kg of powder",title:"Customer orders vs forecast",$$slots:{default:[Xa]},$$scope:{ctx:l}}}),le=new ca({props:{data:l[6],x:"customer",y:["forecast","orders"],type:"grouped",sort:"false",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#e8590c","#236aa4"],title:"Forecast vs orders, tonnes"}}),Q=new ia({props:{data:l[7],x:"week",y:["beverage_orders","beverage_plan"],yFmt:"num0",colorPalette:["#236aa4","#e8590c"],yAxisTitle:"kg of powder",title:"Beverage orders vs plan, weekly",$$slots:{default:[Ya]},$$scope:{ctx:l}}}),ie=new ca({props:{data:l[9],x:"month",y:["plan","weighted_new_business","if_every_open_deal_wins"],type:"stacked",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4","#e8590c","#f4c7a8"],title:"Plan, weighted pipeline, and the rest of the open pipeline"}}),_e=new Na({props:{url:"/demand/pipeline",$$slots:{default:[za]},$$scope:{ctx:l}}}),V=new Pa({props:{title:"Definitions",$$slots:{default:[Ja]},$$scope:{ctx:l}}}),{c(){z&&z.c(),t=p(),J.c(),r=L("meta"),a=L("meta"),N&&N.c(),n=Xe(),m=p(),y&&y.c(),o=p(),k&&k.c(),f=p(),b&&b.c(),E=p(),v&&v.c(),Z=p(),u&&u.c(),fe=p(),$&&$.c(),A=p(),F&&F.c(),x=p(),D&&D.c(),G=p(),M&&M.c(),ee=p(),I&&I.c(),pe=p(),de=L("div"),de.innerHTML=Be,ae=p(),C(P.$$.fragment),ge=p(),C(te.$$.fragment),Me=p(),C(re.$$.fragment),se=p(),C(B.$$.fragment),he=p(),K=L("h2"),K.innerHTML=Qe,Ie=p(),O=L("small"),O.textContent=ye,ke=p(),C(oe.$$.fragment),Se=p(),W=L("h2"),W.innerHTML=be,ne=p(),X=L("small"),X.textContent=Ve,He=p(),C(le.$$.fragment),me=p(),U=L("h2"),U.innerHTML=Le,Ae=p(),we=L("small"),we.textContent=Oe,ce=p(),C(Q.$$.fragment),ve=p(),Y=L("h2"),Y.innerHTML=je,Ue=p(),j=L("small"),j.textContent=$e,Re=p(),C(ie.$$.fragment),Ne=p(),C(_e.$$.fragment),ue=p(),C(V.$$.fragment),this.h()},l(e){z&&z.l(e),t=w(e);const s=Ra("svelte-2igo1p",document.head);J.l(s),r=H(s,"META",{name:!0,content:!0}),a=H(s,"META",{name:!0,content:!0}),N&&N.l(s),n=Xe(),s.forEach(c),m=w(e),y&&y.l(e),o=w(e),k&&k.l(e),f=w(e),b&&b.l(e),E=w(e),v&&v.l(e),Z=w(e),u&&u.l(e),fe=w(e),$&&$.l(e),A=w(e),F&&F.l(e),x=w(e),D&&D.l(e),G=w(e),M&&M.l(e),ee=w(e),I&&I.l(e),pe=w(e),de=H(e,"DIV",{"data-svelte-h":!0}),Fe(de)!=="svelte-hek6se"&&(de.innerHTML=Be),ae=w(e),T(P.$$.fragment,e),ge=w(e),T(te.$$.fragment,e),Me=w(e),T(re.$$.fragment,e),se=w(e),T(B.$$.fragment,e),he=w(e),K=H(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Fe(K)!=="svelte-twpxy3"&&(K.innerHTML=Qe),Ie=w(e),O=H(e,"SMALL",{"data-svelte-h":!0}),Fe(O)!=="svelte-19kctu3"&&(O.textContent=ye),ke=w(e),T(oe.$$.fragment,e),Se=w(e),W=H(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Fe(W)!=="svelte-81ybxb"&&(W.innerHTML=be),ne=w(e),X=H(e,"SMALL",{"data-svelte-h":!0}),Fe(X)!=="svelte-9fq1nq"&&(X.textContent=Ve),He=w(e),T(le.$$.fragment,e),me=w(e),U=H(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Fe(U)!=="svelte-1amx56g"&&(U.innerHTML=Le),Ae=w(e),we=H(e,"SMALL",{"data-svelte-h":!0}),Fe(we)!=="svelte-153tv1h"&&(we.textContent=Oe),ce=w(e),T(Q.$$.fragment,e),ve=w(e),Y=H(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Fe(Y)!=="svelte-n1wkki"&&(Y.innerHTML=je),Ue=w(e),j=H(e,"SMALL",{"data-svelte-h":!0}),Fe(j)!=="svelte-1g4k1t1"&&(j.textContent=$e),Re=w(e),T(ie.$$.fragment,e),Ne=w(e),T(_e.$$.fragment,e),ue=w(e),T(V.$$.fragment,e),this.h()},h(){h(r,"name","twitter:card"),h(r,"content","summary_large_image"),h(a,"name","twitter:site"),h(a,"content","@evidence_dev"),h(K,"class","markdown"),h(K,"id","demand-trend-orders-vs-forecast"),h(W,"class","markdown"),h(W,"id","forecast-vs-actual-by-customer-last-quarter"),h(U,"class","markdown"),h(U,"id","event-impact-beverage-launch"),h(Y,"class","markdown"),h(Y,"id","2027-demand-plan-and-sales-pipeline")},m(e,s){z&&z.m(e,s),i(e,t,s),J.m(document.head,null),We(document.head,r),We(document.head,a),N&&N.m(document.head,null),We(document.head,n),i(e,m,s),y&&y.m(e,s),i(e,o,s),k&&k.m(e,s),i(e,f,s),b&&b.m(e,s),i(e,E,s),v&&v.m(e,s),i(e,Z,s),u&&u.m(e,s),i(e,fe,s),$&&$.m(e,s),i(e,A,s),F&&F.m(e,s),i(e,x,s),D&&D.m(e,s),i(e,G,s),M&&M.m(e,s),i(e,ee,s),I&&I.m(e,s),i(e,pe,s),i(e,de,s),i(e,ae,s),q(P,e,s),i(e,ge,s),q(te,e,s),i(e,Me,s),q(re,e,s),i(e,se,s),q(B,e,s),i(e,he,s),i(e,K,s),i(e,Ie,s),i(e,O,s),i(e,ke,s),q(oe,e,s),i(e,Se,s),i(e,W,s),i(e,ne,s),i(e,X,s),i(e,He,s),q(le,e,s),i(e,me,s),i(e,U,s),i(e,Ae,s),i(e,we,s),i(e,ce,s),q(Q,e,s),i(e,ve,s),i(e,Y,s),i(e,Ue,s),i(e,j,s),i(e,Re,s),q(ie,e,s),i(e,Ne,s),q(_e,e,s),i(e,ue,s),q(V,e,s),qe=!0},p(e,s){typeof g<"u"&&g.title&&g.hide_title!==!0&&z.p(e,s),J.p(e,s),typeof g=="object"&&N.p(e,s),e[0]?y?(y.p(e,s),s[0]&1&&_(y,1)):(y=_a(e),y.c(),_(y,1),y.m(o.parentNode,o)):y&&(Ce(),d(y,1,1,()=>{y=null}),Te()),e[1]?k?(k.p(e,s),s[0]&2&&_(k,1)):(k=ua(e),k.c(),_(k,1),k.m(f.parentNode,f)):k&&(Ce(),d(k,1,1,()=>{k=null}),Te()),e[2]?b?(b.p(e,s),s[0]&4&&_(b,1)):(b=fa(e),b.c(),_(b,1),b.m(E.parentNode,E)):b&&(Ce(),d(b,1,1,()=>{b=null}),Te()),e[3]?v?(v.p(e,s),s[0]&8&&_(v,1)):(v=da(e),v.c(),_(v,1),v.m(Z.parentNode,Z)):v&&(Ce(),d(v,1,1,()=>{v=null}),Te()),e[4]?u?(u.p(e,s),s[0]&16&&_(u,1)):(u=wa(e),u.c(),_(u,1),u.m(fe.parentNode,fe)):u&&(Ce(),d(u,1,1,()=>{u=null}),Te()),e[5]?$?($.p(e,s),s[0]&32&&_($,1)):($=pa(e),$.c(),_($,1),$.m(A.parentNode,A)):$&&(Ce(),d($,1,1,()=>{$=null}),Te()),e[6]?F?(F.p(e,s),s[0]&64&&_(F,1)):(F=ga(e),F.c(),_(F,1),F.m(x.parentNode,x)):F&&(Ce(),d(F,1,1,()=>{F=null}),Te()),e[7]?D?(D.p(e,s),s[0]&128&&_(D,1)):(D=ha(e),D.c(),_(D,1),D.m(G.parentNode,G)):D&&(Ce(),d(D,1,1,()=>{D=null}),Te()),e[8]?M?(M.p(e,s),s[0]&256&&_(M,1)):(M=ya(e),M.c(),_(M,1),M.m(ee.parentNode,ee)):M&&(Ce(),d(M,1,1,()=>{M=null}),Te()),e[9]?I?(I.p(e,s),s[0]&512&&_(I,1)):(I=ka(e),I.c(),_(I,1),I.m(pe.parentNode,pe)):I&&(Ce(),d(I,1,1,()=>{I=null}),Te());const Je={};s[0]&32&&(Je.data=e[5]),P.$set(Je);const Ze={};s[0]&16&&(Ze.data=e[4]),te.$set(Ze);const ea={};s[0]&16&&(ea.data=e[4]),re.$set(ea);const aa={};s[0]&16&&(aa.data=e[4]),B.$set(aa);const Ye={};s[0]&1&&(Ye.data=e[0]),s[2]&1024&&(Ye.$$scope={dirty:s,ctx:e}),oe.$set(Ye);const ta={};s[0]&64&&(ta.data=e[6]),le.$set(ta);const ze={};s[0]&128&&(ze.data=e[7]),s[0]&256|s[2]&1024&&(ze.$$scope={dirty:s,ctx:e}),Q.$set(ze);const ra={};s[0]&512&&(ra.data=e[9]),ie.$set(ra);const sa={};s[2]&1024&&(sa.$$scope={dirty:s,ctx:e}),_e.$set(sa);const oa={};s[2]&1024&&(oa.$$scope={dirty:s,ctx:e}),V.$set(oa)},i(e){qe||(_(y),_(k),_(b),_(v),_(u),_($),_(F),_(D),_(M),_(I),_(P.$$.fragment,e),_(te.$$.fragment,e),_(re.$$.fragment,e),_(B.$$.fragment,e),_(oe.$$.fragment,e),_(le.$$.fragment,e),_(Q.$$.fragment,e),_(ie.$$.fragment,e),_(_e.$$.fragment,e),_(V.$$.fragment,e),qe=!0)},o(e){d(y),d(k),d(b),d(v),d(u),d($),d(F),d(D),d(M),d(I),d(P.$$.fragment,e),d(te.$$.fragment,e),d(re.$$.fragment,e),d(B.$$.fragment,e),d(oe.$$.fragment,e),d(le.$$.fragment,e),d(Q.$$.fragment,e),d(ie.$$.fragment,e),d(_e.$$.fragment,e),d(V.$$.fragment,e),qe=!1},d(e){e&&(c(t),c(m),c(o),c(f),c(E),c(Z),c(fe),c(A),c(x),c(G),c(ee),c(pe),c(de),c(ae),c(ge),c(Me),c(se),c(he),c(K),c(Ie),c(O),c(ke),c(Se),c(W),c(ne),c(X),c(He),c(me),c(U),c(Ae),c(we),c(ce),c(ve),c(Y),c(Ue),c(j),c(Re),c(Ne),c(ue)),z&&z.d(e),J.d(e),c(r),c(a),N&&N.d(e),c(n),y&&y.d(e),k&&k.d(e),b&&b.d(e),v&&v.d(e),u&&u.d(e),$&&$.d(e),F&&F.d(e),D&&D.d(e),M&&M.d(e),I&&I.d(e),R(P,e),R(te,e),R(re,e),R(B,e),R(oe,e),R(le,e),R(Q,e),R(ie,e),R(_e,e),R(V,e)}}}const g={title:"Demand planning"};function et(l,t,r){let a,n;na(l,Ua,u=>r(52,a=u)),na(l,ma,u=>r(58,n=u));let{data:m}=t,{data:o={},customFormattingSettings:f,__db:E,inputs:Z}=m;qa(ma,n="7797578ed5ef89c9801dbada9655ee07",n);let fe=Sa(Ia(Z));Ta(fe.subscribe(u=>Z=u)),Ca(Aa,{getCustomFormats:()=>f.customFormats||[]});const A=(u,$)=>Va(E.query,u,{query_name:$});Ha(A),a.params,Ea(()=>!0);let x={initialData:void 0,initialError:void 0},G=S`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`,ee="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly";o.demand_data&&(o.demand_data instanceof Error?x.initialError=o.demand_data:x.initialData=o.demand_data,o.demand_columns&&(x.knownColumns=o.demand_columns));let pe,de=!1;const Be=Ee.createReactive({callback:u=>{r(0,pe=u)},execFn:A},{id:"demand",...x});Be(ee,{noResolve:G,...x}),globalThis[Symbol.for("demand")]={get value(){return pe}};let ae={initialData:void 0,initialError:void 0},P=S`with m as (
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
order by month`,ge=`with m as (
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
order by month`;o.acc_data&&(o.acc_data instanceof Error?ae.initialError=o.acc_data:ae.initialData=o.acc_data,o.acc_columns&&(ae.knownColumns=o.acc_columns));let te,Me=!1;const re=Ee.createReactive({callback:u=>{r(1,te=u)},execFn:A},{id:"acc",...ae});re(ge,{noResolve:P,...ae}),globalThis[Symbol.for("acc")]={get value(){return te}};let se={initialData:void 0,initialError:void 0},B=S`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`,he=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`;o.tsig_data&&(o.tsig_data instanceof Error?se.initialError=o.tsig_data:se.initialData=o.tsig_data,o.tsig_columns&&(se.knownColumns=o.tsig_columns));let K,Qe=!1;const Ie=Ee.createReactive({callback:u=>{r(2,K=u)},execFn:A},{id:"tsig",...se});Ie(he,{noResolve:B,...se}),globalThis[Symbol.for("tsig")]={get value(){return K}};let O={initialData:void 0,initialError:void 0},ye=S`with m as (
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
group by 1 order by 1`,ke=`with m as (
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
group by 1 order by 1`;o.fva_year_data&&(o.fva_year_data instanceof Error?O.initialError=o.fva_year_data:O.initialData=o.fva_year_data,o.fva_year_columns&&(O.knownColumns=o.fva_year_columns));let oe,Se=!1;const W=Ee.createReactive({callback:u=>{r(3,oe=u)},execFn:A},{id:"fva_year",...O});W(ke,{noResolve:ye,...O}),globalThis[Symbol.for("fva_year")]={get value(){return oe}};let be={initialData:void 0,initialError:void 0},ne=S`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`,X=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`;o.tiles_data&&(o.tiles_data instanceof Error?be.initialError=o.tiles_data:be.initialData=o.tiles_data,o.tiles_columns&&(be.knownColumns=o.tiles_columns));let Ve,He=!1;const le=Ee.createReactive({callback:u=>{r(4,Ve=u)},execFn:A},{id:"tiles",...be});le(X,{noResolve:ne,...be}),globalThis[Symbol.for("tiles")]={get value(){return Ve}};let me={initialData:void 0,initialError:void 0},U=S`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`,Le=`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`;o.acc_spark_data&&(o.acc_spark_data instanceof Error?me.initialError=o.acc_spark_data:me.initialData=o.acc_spark_data,o.acc_spark_columns&&(me.knownColumns=o.acc_spark_columns));let Ae,we=!1;const Oe=Ee.createReactive({callback:u=>{r(5,Ae=u)},execFn:A},{id:"acc_spark",...me});Oe(Le,{noResolve:U,...me}),globalThis[Symbol.for("acc_spark")]={get value(){return Ae}};let ce={initialData:void 0,initialError:void 0},Q=S`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`,ve=`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`;o.last_q_data&&(o.last_q_data instanceof Error?ce.initialError=o.last_q_data:ce.initialData=o.last_q_data,o.last_q_columns&&(ce.knownColumns=o.last_q_columns));let Y,je=!1;const Ue=Ee.createReactive({callback:u=>{r(6,Y=u)},execFn:A},{id:"last_q",...ce});Ue(ve,{noResolve:Q,...ce}),globalThis[Symbol.for("last_q")]={get value(){return Y}};let j={initialData:void 0,initialError:void 0},$e=S`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`,Re="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly";o.launch_data&&(o.launch_data instanceof Error?j.initialError=o.launch_data:j.initialData=o.launch_data,o.launch_columns&&(j.knownColumns=o.launch_columns));let ie,Ne=!1;const _e=Ee.createReactive({callback:u=>{r(7,ie=u)},execFn:A},{id:"launch",...j});_e(Re,{noResolve:$e,...j}),globalThis[Symbol.for("launch")]={get value(){return ie}};let ue={initialData:void 0,initialError:void 0},V=S`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`,qe=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`;o.launch_marks_data&&(o.launch_marks_data instanceof Error?ue.initialError=o.launch_marks_data:ue.initialData=o.launch_marks_data,o.launch_marks_columns&&(ue.knownColumns=o.launch_marks_columns));let z,xe=!1;const Ge=Ee.createReactive({callback:u=>{r(8,z=u)},execFn:A},{id:"launch_marks",...ue});Ge(qe,{noResolve:V,...ue}),globalThis[Symbol.for("launch_marks")]={get value(){return z}};let J={initialData:void 0,initialError:void 0},N=S`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`,y=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`;o.plan27_data&&(o.plan27_data instanceof Error?J.initialError=o.plan27_data:J.initialData=o.plan27_data,o.plan27_columns&&(J.knownColumns=o.plan27_columns));let k,b=!1;const v=Ee.createReactive({callback:u=>{r(9,k=u)},execFn:A},{id:"plan27",...J});return v(y,{noResolve:N,...J}),globalThis[Symbol.for("plan27")]={get value(){return k}},l.$$set=u=>{"data"in u&&r(10,m=u.data)},l.$$.update=()=>{l.$$.dirty[0]&1024&&r(11,{data:o={},customFormattingSettings:f,__db:E}=m,o),l.$$.dirty[0]&2048&&La.set(Object.keys(o).length>0),l.$$.dirty[1]&2097152&&a.params,l.$$.dirty[0]&61440&&(G||!de?G||(Be(ee,{noResolve:G,...x}),r(15,de=!0)):Be(ee,{noResolve:G})),l.$$.dirty[0]&983040&&(P||!Me?P||(re(ge,{noResolve:P,...ae}),r(19,Me=!0)):re(ge,{noResolve:P})),l.$$.dirty[0]&15728640&&(B||!Qe?B||(Ie(he,{noResolve:B,...se}),r(23,Qe=!0)):Ie(he,{noResolve:B})),l.$$.dirty[0]&251658240&&(ye||!Se?ye||(W(ke,{noResolve:ye,...O}),r(27,Se=!0)):W(ke,{noResolve:ye})),l.$$.dirty[0]&1879048192|l.$$.dirty[1]&1&&(ne||!He?ne||(le(X,{noResolve:ne,...be}),r(31,He=!0)):le(X,{noResolve:ne})),l.$$.dirty[1]&30&&(U||!we?U||(Oe(Le,{noResolve:U,...me}),r(35,we=!0)):Oe(Le,{noResolve:U})),l.$$.dirty[1]&480&&(Q||!je?Q||(Ue(ve,{noResolve:Q,...ce}),r(39,je=!0)):Ue(ve,{noResolve:Q})),l.$$.dirty[1]&7680&&($e||!Ne?$e||(_e(Re,{noResolve:$e,...j}),r(43,Ne=!0)):_e(Re,{noResolve:$e})),l.$$.dirty[1]&122880&&(V||!xe?V||(Ge(qe,{noResolve:V,...ue}),r(47,xe=!0)):Ge(qe,{noResolve:V})),l.$$.dirty[1]&1966080&&(N||!b?N||(v(y,{noResolve:N,...J}),r(51,b=!0)):v(y,{noResolve:N}))},r(13,G=S`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`),r(14,ee="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly"),r(17,P=S`with m as (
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
order by month`),r(18,ge=`with m as (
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
order by month`),r(21,B=S`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),r(22,he=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),r(25,ye=S`with m as (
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
group by 1 order by 1`),r(26,ke=`with m as (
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
group by 1 order by 1`),r(29,ne=S`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`),r(30,X=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`),r(33,U=S`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`),r(34,Le=`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`),r(37,Q=S`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`),r(38,ve=`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`),r(41,$e=S`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`),r(42,Re="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly"),r(45,V=S`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),r(46,qe=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),r(49,N=S`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),r(50,y=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),[pe,te,K,oe,Ve,Ae,Y,ie,z,k,m,o,x,G,ee,de,ae,P,ge,Me,se,B,he,Qe,O,ye,ke,Se,be,ne,X,He,me,U,Le,we,ce,Q,ve,je,j,$e,Re,Ne,ue,V,qe,xe,J,N,y,b,a]}class gt extends Da{constructor(t){super(),Ma(this,t,et,Za,$a,{data:10},null,[-1,-1,-1])}}export{gt as component};
