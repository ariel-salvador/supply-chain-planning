import{s as Ta,d as c,i,a as Xe,b as h,c as w,h as Ca,e as R,f as Je,g as pe,j as p,k as T,l as ca,m as Ea,o as Fa,n as Ma,p as Da,q as Ve,t as qa,u as Ra,r as Ia}from"../chunks/scheduler.Dnia0ceK.js";import{S as Ha,i as Sa,d as b,t as d,a as _,c as $e,m as v,b as $,e as q,g as qe}from"../chunks/index.B39gTGF3.js";import"../chunks/VennDiagram.svelte_svelte_type_style_lang.6swvebp1.js";import{w as La}from"../chunks/entry.Dd_MUYmd.js";import{e as Aa,s as Ua,Q as Re,p as Na,a as ia,r as _a,C as Pa}from"../chunks/inferColumnTypes.qWxuCMnj.js";import{h as L}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Ba}from"../chunks/stores.D03UGOQq.js";import{L as ja}from"../chunks/LinkButton.oMZkqEAs.js";import{D as Qa}from"../chunks/Details.BcpdNZe6.js";import{Q as Te}from"../chunks/QueryViewer.IWmkRbgh.js";import{B as ua}from"../chunks/BarChart.NLg2P24u.js";import{B as We}from"../chunks/BigValue.B4lK1H8F.js";import{L as fa}from"../chunks/LineChart.BwLnOcDF.js";import{R as Va}from"../chunks/ReferenceArea.CCtjrR5k.js";import{R as Oa}from"../chunks/ReferenceLine.F86U24jv.js";import{p as za}from"../chunks/profile.BW8tN6E9.js";function Ga(l){let t,r=g.title+"",a;return{c(){t=T("h1"),a=Ra(r),this.h()},l(n){t=R(n,"H1",{class:!0});var m=Ia(t);a=qa(m,r),m.forEach(c),this.h()},h(){h(t,"class","title")},m(n,m){i(n,t,m),Xe(t,a)},p:Ve,d(n){n&&c(t)}}}function Ya(l){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:Ve,p:Ve,d:Ve}}function xa(l){let t,r,a,n,m;return document.title=t=g.title,{c(){r=p(),a=T("meta"),n=p(),m=T("meta"),this.h()},l(o){r=w(o),a=R(o,"META",{property:!0,content:!0}),n=w(o),m=R(o,"META",{name:!0,content:!0}),this.h()},h(){var o,f;h(a,"property","og:title"),h(a,"content",((o=g.og)==null?void 0:o.title)??g.title),h(m,"name","twitter:title"),h(m,"content",((f=g.og)==null?void 0:f.title)??g.title)},m(o,f){i(o,r,f),i(o,a,f),i(o,n,f),i(o,m,f)},p(o,f){f&0&&t!==(t=g.title)&&(document.title=t)},d(o){o&&(c(r),c(a),c(n),c(m))}}}function Ka(l){var m,o;let t,r,a=(g.description||((m=g.og)==null?void 0:m.description))&&Wa(),n=((o=g.og)==null?void 0:o.image)&&Xa();return{c(){a&&a.c(),t=p(),n&&n.c(),r=Je()},l(f){a&&a.l(f),t=w(f),n&&n.l(f),r=Je()},m(f,C){a&&a.m(f,C),i(f,t,C),n&&n.m(f,C),i(f,r,C)},p(f,C){var Z,ue;(g.description||(Z=g.og)!=null&&Z.description)&&a.p(f,C),(ue=g.og)!=null&&ue.image&&n.p(f,C)},d(f){f&&(c(t),c(r)),a&&a.d(f),n&&n.d(f)}}}function Wa(l){let t,r,a,n,m;return{c(){t=T("meta"),r=p(),a=T("meta"),n=p(),m=T("meta"),this.h()},l(o){t=R(o,"META",{name:!0,content:!0}),r=w(o),a=R(o,"META",{property:!0,content:!0}),n=w(o),m=R(o,"META",{name:!0,content:!0}),this.h()},h(){var o,f,C;h(t,"name","description"),h(t,"content",g.description??((o=g.og)==null?void 0:o.description)),h(a,"property","og:description"),h(a,"content",((f=g.og)==null?void 0:f.description)??g.description),h(m,"name","twitter:description"),h(m,"content",((C=g.og)==null?void 0:C.description)??g.description)},m(o,f){i(o,t,f),i(o,r,f),i(o,a,f),i(o,n,f),i(o,m,f)},p:Ve,d(o){o&&(c(t),c(r),c(a),c(n),c(m))}}}function Xa(l){let t,r,a;return{c(){t=T("meta"),r=p(),a=T("meta"),this.h()},l(n){t=R(n,"META",{property:!0,content:!0}),r=w(n),a=R(n,"META",{name:!0,content:!0}),this.h()},h(){var n,m;h(t,"property","og:image"),h(t,"content",ia((n=g.og)==null?void 0:n.image)),h(a,"name","twitter:image"),h(a,"content",ia((m=g.og)==null?void 0:m.image))},m(n,m){i(n,t,m),i(n,r,m),i(n,a,m)},p:Ve,d(n){n&&(c(t),c(r),c(a))}}}function da(l){let t,r;return t=new Te({props:{queryID:"demand",queryResult:l[0]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&1&&(m.queryResult=a[0]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function wa(l){let t,r;return t=new Te({props:{queryID:"acc",queryResult:l[1]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&2&&(m.queryResult=a[1]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function pa(l){let t,r;return t=new Te({props:{queryID:"tsig",queryResult:l[2]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&4&&(m.queryResult=a[2]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function ga(l){let t,r;return t=new Te({props:{queryID:"fva_year",queryResult:l[3]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&8&&(m.queryResult=a[3]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function ha(l){let t,r;return t=new Te({props:{queryID:"tiles",queryResult:l[4]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&16&&(m.queryResult=a[4]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function ya(l){let t,r;return t=new Te({props:{queryID:"acc_spark",queryResult:l[5]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&32&&(m.queryResult=a[5]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function ka(l){let t,r;return t=new Te({props:{queryID:"last_q",queryResult:l[6]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&64&&(m.queryResult=a[6]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function ba(l){let t,r;return t=new Te({props:{queryID:"launch",queryResult:l[7]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&128&&(m.queryResult=a[7]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function va(l){let t,r;return t=new Te({props:{queryID:"launch_marks",queryResult:l[8]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&256&&(m.queryResult=a[8]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function $a(l){let t,r;return t=new Te({props:{queryID:"plan27",queryResult:l[9]}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&512&&(m.queryResult=a[9]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function Ja(l){let t,r;return t=new Va({props:{xMin:"2026-05-01",xMax:"2026-06-30",label:"Unforecast launch",color:"warning"}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p:Ve,i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function Za(l){let t,r;return t=new Oa({props:{data:l[8],x:"week",label:"label",color:"positive",lineType:"dashed"}}),{c(){q(t.$$.fragment)},l(a){$(t.$$.fragment,a)},m(a,n){v(t,a,n),r=!0},p(a,n){const m={};n[0]&256&&(m.data=a[8]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){b(t,a)}}}function et(l){let t;return{c(){t=Ra("Sales pipeline: funnel, win rate, lost reasons")},l(r){t=qa(r,"Sales pipeline: funnel, win rate, lost reasons")},m(r,a){i(r,t,a)},d(r){r&&c(t)}}}function at(l){let t,r=`<li class="markdown"><strong class="markdown">Forecast accuracy:</strong> 1 − Σ|orders − forecast| ÷ Σ orders (1 − WMAPE), monthly; target 85% [mock].</li> <li class="markdown"><strong class="markdown">Bias:</strong> Σ(forecast − orders) ÷ Σ orders; positive = over-forecast.</li> <li class="markdown"><strong class="markdown">Tracking signal:</strong> Σ(orders − forecast) ÷ mean |orders − forecast|, last 12 months; beyond ±4, re-fit.</li> <li class="markdown"><strong class="markdown">Value added:</strong> plan accuracy minus the naive &quot;same month last year&quot; forecast&#39;s.</li> <li class="markdown"><strong class="markdown">Pipeline:</strong> each open deal adds its annual volume ÷ 12 per month after expected close,
weighted by win probability. Renewals are already in the plan.</li>`;return{c(){t=T("ul"),t.innerHTML=r,this.h()},l(a){t=R(a,"UL",{class:!0,"data-svelte-h":!0}),pe(t)!=="svelte-gxdr8l"&&(t.innerHTML=r),this.h()},h(){h(t,"class","markdown")},m(a,n){i(a,t,n)},p:Ve,d(a){a&&c(t)}}}function tt(l){let t,r,a,n,m,o,f,C,Z,ue,A,G,Y,ee,ge,ae,Oe='<strong class="markdown">How good is the forecast, and what is coming?</strong>',te,V,Fe="<small>Last 12 months · forecast = the annual demand plan</small>",Me,re,De,B,se,x,Ie,oe,He,U,he='<a href="#demand-trend">Demand trend</a>',ye,fe,ze="Descriptive · monthly orders vs plan",Se,j,ne,O,Ge='<a href="#last-quarter-forecast-vs-orders-by-customer">Last quarter: forecast vs orders by customer</a>',Le,de,ke="Diagnostic · last 3 months",le,K,Ae,X,Ye='<a href="#event-impact-the-beverage-launch">Event impact: the beverage launch</a>',me,z,Ue="Diagnostic · orders vs plan, with the dates the CRM opened and won the deal",Ne,ce,Pe,N,be='<a href="#fy2027-plan-and-pipeline">FY2027: plan and pipeline</a>',ve,we,xe="Predictive · 2027 plan plus open CRM deals",Be,Q,ie,W,je,_e,Qe,P=typeof g<"u"&&g.title&&g.hide_title!==!0&&Ga();function Ce(e,s){return typeof g<"u"&&g.title?xa:Ya}let Ee=Ce()(l),J=typeof g=="object"&&Ka(),y=l[0]&&da(l),u=l[1]&&wa(l),k=l[2]&&pa(l),E=l[3]&&ga(l),F=l[4]&&ha(l),M=l[5]&&ya(l),D=l[6]&&ka(l),I=l[7]&&ba(l),H=l[8]&&va(l),S=l[9]&&$a(l);return re=new We({props:{data:l[5],value:"accuracy_12m",title:"Forecast accuracy",fmt:"pct1",sparkline:"month",sparklineType:"line",comparison:"accuracy_gap",comparisonTitle:"vs 85% target",comparisonFmt:"pct1",link:"/demand/accuracy"}}),B=new We({props:{data:l[4],value:"bias_12m",title:"Bias (+ = over-forecast)",fmt:"pct1",link:"/demand/accuracy"}}),x=new We({props:{data:l[4],value:"tracking_signal",title:"Tracking signal (±4)",fmt:"num1",link:"/demand/accuracy"}}),oe=new We({props:{data:l[4],value:"fva_latest",title:"Value added vs naive forecast, 2026",fmt:"pct1",link:"/demand/accuracy"}}),j=new fa({props:{data:l[0],x:"month",y:["customer_orders","forecast"],colorPalette:["#236aa4","#e8590c"],yFmt:"num0",yAxisTitle:"kg of powder",title:"Customer orders vs forecast",$$slots:{default:[Ja]},$$scope:{ctx:l}}}),K=new ua({props:{data:l[6],x:"customer",y:["forecast","orders"],type:"grouped",sort:"false",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#e8590c","#236aa4"],title:"Forecast vs orders, tonnes"}}),ce=new fa({props:{data:l[7],x:"week",y:["beverage_orders","beverage_plan"],yFmt:"num0",colorPalette:["#236aa4","#e8590c"],yAxisTitle:"kg of powder",title:"Beverage orders vs plan, weekly",$$slots:{default:[Za]},$$scope:{ctx:l}}}),Q=new ua({props:{data:l[9],x:"month",y:["plan","weighted_new_business","if_every_open_deal_wins"],type:"stacked",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4","#e8590c","#f4c7a8"],title:"Plan, weighted pipeline, and the rest of the open pipeline"}}),W=new ja({props:{url:"/demand/pipeline",$$slots:{default:[et]},$$scope:{ctx:l}}}),_e=new Qa({props:{title:"Definitions",$$slots:{default:[at]},$$scope:{ctx:l}}}),{c(){P&&P.c(),t=p(),Ee.c(),r=T("meta"),a=T("meta"),J&&J.c(),n=Je(),m=p(),y&&y.c(),o=p(),u&&u.c(),f=p(),k&&k.c(),C=p(),E&&E.c(),Z=p(),F&&F.c(),ue=p(),M&&M.c(),A=p(),D&&D.c(),G=p(),I&&I.c(),Y=p(),H&&H.c(),ee=p(),S&&S.c(),ge=p(),ae=T("p"),ae.innerHTML=Oe,te=p(),V=T("div"),V.innerHTML=Fe,Me=p(),q(re.$$.fragment),De=p(),q(B.$$.fragment),se=p(),q(x.$$.fragment),Ie=p(),q(oe.$$.fragment),He=p(),U=T("h2"),U.innerHTML=he,ye=p(),fe=T("small"),fe.textContent=ze,Se=p(),q(j.$$.fragment),ne=p(),O=T("h2"),O.innerHTML=Ge,Le=p(),de=T("small"),de.textContent=ke,le=p(),q(K.$$.fragment),Ae=p(),X=T("h2"),X.innerHTML=Ye,me=p(),z=T("small"),z.textContent=Ue,Ne=p(),q(ce.$$.fragment),Pe=p(),N=T("h2"),N.innerHTML=be,ve=p(),we=T("small"),we.textContent=xe,Be=p(),q(Q.$$.fragment),ie=p(),q(W.$$.fragment),je=p(),q(_e.$$.fragment),this.h()},l(e){P&&P.l(e),t=w(e);const s=Ca("svelte-2igo1p",document.head);Ee.l(s),r=R(s,"META",{name:!0,content:!0}),a=R(s,"META",{name:!0,content:!0}),J&&J.l(s),n=Je(),s.forEach(c),m=w(e),y&&y.l(e),o=w(e),u&&u.l(e),f=w(e),k&&k.l(e),C=w(e),E&&E.l(e),Z=w(e),F&&F.l(e),ue=w(e),M&&M.l(e),A=w(e),D&&D.l(e),G=w(e),I&&I.l(e),Y=w(e),H&&H.l(e),ee=w(e),S&&S.l(e),ge=w(e),ae=R(e,"P",{class:!0,"data-svelte-h":!0}),pe(ae)!=="svelte-18h1joh"&&(ae.innerHTML=Oe),te=w(e),V=R(e,"DIV",{"data-svelte-h":!0}),pe(V)!=="svelte-hek6se"&&(V.innerHTML=Fe),Me=w(e),$(re.$$.fragment,e),De=w(e),$(B.$$.fragment,e),se=w(e),$(x.$$.fragment,e),Ie=w(e),$(oe.$$.fragment,e),He=w(e),U=R(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),pe(U)!=="svelte-13zzuks"&&(U.innerHTML=he),ye=w(e),fe=R(e,"SMALL",{"data-svelte-h":!0}),pe(fe)!=="svelte-19kctu3"&&(fe.textContent=ze),Se=w(e),$(j.$$.fragment,e),ne=w(e),O=R(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),pe(O)!=="svelte-1jle0q4"&&(O.innerHTML=Ge),Le=w(e),de=R(e,"SMALL",{"data-svelte-h":!0}),pe(de)!=="svelte-9fq1nq"&&(de.textContent=ke),le=w(e),$(K.$$.fragment,e),Ae=w(e),X=R(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),pe(X)!=="svelte-11pqr7j"&&(X.innerHTML=Ye),me=w(e),z=R(e,"SMALL",{"data-svelte-h":!0}),pe(z)!=="svelte-153tv1h"&&(z.textContent=Ue),Ne=w(e),$(ce.$$.fragment,e),Pe=w(e),N=R(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),pe(N)!=="svelte-5w88g2"&&(N.innerHTML=be),ve=w(e),we=R(e,"SMALL",{"data-svelte-h":!0}),pe(we)!=="svelte-1g4k1t1"&&(we.textContent=xe),Be=w(e),$(Q.$$.fragment,e),ie=w(e),$(W.$$.fragment,e),je=w(e),$(_e.$$.fragment,e),this.h()},h(){h(r,"name","twitter:card"),h(r,"content","summary_large_image"),h(a,"name","twitter:site"),h(a,"content","@evidence_dev"),h(ae,"class","markdown"),h(U,"class","markdown"),h(U,"id","demand-trend"),h(O,"class","markdown"),h(O,"id","last-quarter-forecast-vs-orders-by-customer"),h(X,"class","markdown"),h(X,"id","event-impact-the-beverage-launch"),h(N,"class","markdown"),h(N,"id","fy2027-plan-and-pipeline")},m(e,s){P&&P.m(e,s),i(e,t,s),Ee.m(document.head,null),Xe(document.head,r),Xe(document.head,a),J&&J.m(document.head,null),Xe(document.head,n),i(e,m,s),y&&y.m(e,s),i(e,o,s),u&&u.m(e,s),i(e,f,s),k&&k.m(e,s),i(e,C,s),E&&E.m(e,s),i(e,Z,s),F&&F.m(e,s),i(e,ue,s),M&&M.m(e,s),i(e,A,s),D&&D.m(e,s),i(e,G,s),I&&I.m(e,s),i(e,Y,s),H&&H.m(e,s),i(e,ee,s),S&&S.m(e,s),i(e,ge,s),i(e,ae,s),i(e,te,s),i(e,V,s),i(e,Me,s),v(re,e,s),i(e,De,s),v(B,e,s),i(e,se,s),v(x,e,s),i(e,Ie,s),v(oe,e,s),i(e,He,s),i(e,U,s),i(e,ye,s),i(e,fe,s),i(e,Se,s),v(j,e,s),i(e,ne,s),i(e,O,s),i(e,Le,s),i(e,de,s),i(e,le,s),v(K,e,s),i(e,Ae,s),i(e,X,s),i(e,me,s),i(e,z,s),i(e,Ne,s),v(ce,e,s),i(e,Pe,s),i(e,N,s),i(e,ve,s),i(e,we,s),i(e,Be,s),v(Q,e,s),i(e,ie,s),v(W,e,s),i(e,je,s),v(_e,e,s),Qe=!0},p(e,s){typeof g<"u"&&g.title&&g.hide_title!==!0&&P.p(e,s),Ee.p(e,s),typeof g=="object"&&J.p(e,s),e[0]?y?(y.p(e,s),s[0]&1&&_(y,1)):(y=da(e),y.c(),_(y,1),y.m(o.parentNode,o)):y&&(qe(),d(y,1,1,()=>{y=null}),$e()),e[1]?u?(u.p(e,s),s[0]&2&&_(u,1)):(u=wa(e),u.c(),_(u,1),u.m(f.parentNode,f)):u&&(qe(),d(u,1,1,()=>{u=null}),$e()),e[2]?k?(k.p(e,s),s[0]&4&&_(k,1)):(k=pa(e),k.c(),_(k,1),k.m(C.parentNode,C)):k&&(qe(),d(k,1,1,()=>{k=null}),$e()),e[3]?E?(E.p(e,s),s[0]&8&&_(E,1)):(E=ga(e),E.c(),_(E,1),E.m(Z.parentNode,Z)):E&&(qe(),d(E,1,1,()=>{E=null}),$e()),e[4]?F?(F.p(e,s),s[0]&16&&_(F,1)):(F=ha(e),F.c(),_(F,1),F.m(ue.parentNode,ue)):F&&(qe(),d(F,1,1,()=>{F=null}),$e()),e[5]?M?(M.p(e,s),s[0]&32&&_(M,1)):(M=ya(e),M.c(),_(M,1),M.m(A.parentNode,A)):M&&(qe(),d(M,1,1,()=>{M=null}),$e()),e[6]?D?(D.p(e,s),s[0]&64&&_(D,1)):(D=ka(e),D.c(),_(D,1),D.m(G.parentNode,G)):D&&(qe(),d(D,1,1,()=>{D=null}),$e()),e[7]?I?(I.p(e,s),s[0]&128&&_(I,1)):(I=ba(e),I.c(),_(I,1),I.m(Y.parentNode,Y)):I&&(qe(),d(I,1,1,()=>{I=null}),$e()),e[8]?H?(H.p(e,s),s[0]&256&&_(H,1)):(H=va(e),H.c(),_(H,1),H.m(ee.parentNode,ee)):H&&(qe(),d(H,1,1,()=>{H=null}),$e()),e[9]?S?(S.p(e,s),s[0]&512&&_(S,1)):(S=$a(e),S.c(),_(S,1),S.m(ge.parentNode,ge)):S&&(qe(),d(S,1,1,()=>{S=null}),$e());const aa={};s[0]&32&&(aa.data=e[5]),re.$set(aa);const ta={};s[0]&16&&(ta.data=e[4]),B.$set(ta);const ra={};s[0]&16&&(ra.data=e[4]),x.$set(ra);const sa={};s[0]&16&&(sa.data=e[4]),oe.$set(sa);const Ze={};s[0]&1&&(Ze.data=e[0]),s[2]&1024&&(Ze.$$scope={dirty:s,ctx:e}),j.$set(Ze);const oa={};s[0]&64&&(oa.data=e[6]),K.$set(oa);const ea={};s[0]&128&&(ea.data=e[7]),s[0]&256|s[2]&1024&&(ea.$$scope={dirty:s,ctx:e}),ce.$set(ea);const na={};s[0]&512&&(na.data=e[9]),Q.$set(na);const la={};s[2]&1024&&(la.$$scope={dirty:s,ctx:e}),W.$set(la);const ma={};s[2]&1024&&(ma.$$scope={dirty:s,ctx:e}),_e.$set(ma)},i(e){Qe||(_(y),_(u),_(k),_(E),_(F),_(M),_(D),_(I),_(H),_(S),_(re.$$.fragment,e),_(B.$$.fragment,e),_(x.$$.fragment,e),_(oe.$$.fragment,e),_(j.$$.fragment,e),_(K.$$.fragment,e),_(ce.$$.fragment,e),_(Q.$$.fragment,e),_(W.$$.fragment,e),_(_e.$$.fragment,e),Qe=!0)},o(e){d(y),d(u),d(k),d(E),d(F),d(M),d(D),d(I),d(H),d(S),d(re.$$.fragment,e),d(B.$$.fragment,e),d(x.$$.fragment,e),d(oe.$$.fragment,e),d(j.$$.fragment,e),d(K.$$.fragment,e),d(ce.$$.fragment,e),d(Q.$$.fragment,e),d(W.$$.fragment,e),d(_e.$$.fragment,e),Qe=!1},d(e){e&&(c(t),c(m),c(o),c(f),c(C),c(Z),c(ue),c(A),c(G),c(Y),c(ee),c(ge),c(ae),c(te),c(V),c(Me),c(De),c(se),c(Ie),c(He),c(U),c(ye),c(fe),c(Se),c(ne),c(O),c(Le),c(de),c(le),c(Ae),c(X),c(me),c(z),c(Ne),c(Pe),c(N),c(ve),c(we),c(Be),c(ie),c(je)),P&&P.d(e),Ee.d(e),c(r),c(a),J&&J.d(e),c(n),y&&y.d(e),u&&u.d(e),k&&k.d(e),E&&E.d(e),F&&F.d(e),M&&M.d(e),D&&D.d(e),I&&I.d(e),H&&H.d(e),S&&S.d(e),b(re,e),b(B,e),b(x,e),b(oe,e),b(j,e),b(K,e),b(ce,e),b(Q,e),b(W,e),b(_e,e)}}}const g={title:"Demand planning"};function rt(l,t,r){let a,n;ca(l,Ba,u=>r(52,a=u)),ca(l,_a,u=>r(58,n=u));let{data:m}=t,{data:o={},customFormattingSettings:f,__db:C,inputs:Z}=m;Ea(_a,n="7797578ed5ef89c9801dbada9655ee07",n);let ue=Aa(La(Z));Fa(ue.subscribe(u=>Z=u)),Ma(Pa,{getCustomFormats:()=>f.customFormats||[]});const A=(u,k)=>za(C.query,u,{query_name:k});Ua(A),a.params,Da(()=>!0);let G={initialData:void 0,initialError:void 0},Y=L`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`,ee="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly";o.demand_data&&(o.demand_data instanceof Error?G.initialError=o.demand_data:G.initialData=o.demand_data,o.demand_columns&&(G.knownColumns=o.demand_columns));let ge,ae=!1;const Oe=Re.createReactive({callback:u=>{r(0,ge=u)},execFn:A},{id:"demand",...G});Oe(ee,{noResolve:Y,...G}),globalThis[Symbol.for("demand")]={get value(){return ge}};let te={initialData:void 0,initialError:void 0},V=L`with m as (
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
order by month`,Fe=`with m as (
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
order by month`;o.acc_data&&(o.acc_data instanceof Error?te.initialError=o.acc_data:te.initialData=o.acc_data,o.acc_columns&&(te.knownColumns=o.acc_columns));let Me,re=!1;const De=Re.createReactive({callback:u=>{r(1,Me=u)},execFn:A},{id:"acc",...te});De(Fe,{noResolve:V,...te}),globalThis[Symbol.for("acc")]={get value(){return Me}};let B={initialData:void 0,initialError:void 0},se=L`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`,x=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`;o.tsig_data&&(o.tsig_data instanceof Error?B.initialError=o.tsig_data:B.initialData=o.tsig_data,o.tsig_columns&&(B.knownColumns=o.tsig_columns));let Ie,oe=!1;const He=Re.createReactive({callback:u=>{r(2,Ie=u)},execFn:A},{id:"tsig",...B});He(x,{noResolve:se,...B}),globalThis[Symbol.for("tsig")]={get value(){return Ie}};let U={initialData:void 0,initialError:void 0},he=L`with m as (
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
group by 1 order by 1`,ye=`with m as (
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
group by 1 order by 1`;o.fva_year_data&&(o.fva_year_data instanceof Error?U.initialError=o.fva_year_data:U.initialData=o.fva_year_data,o.fva_year_columns&&(U.knownColumns=o.fva_year_columns));let fe,ze=!1;const Se=Re.createReactive({callback:u=>{r(3,fe=u)},execFn:A},{id:"fva_year",...U});Se(ye,{noResolve:he,...U}),globalThis[Symbol.for("fva_year")]={get value(){return fe}};let j={initialData:void 0,initialError:void 0},ne=L`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`,O=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`;o.tiles_data&&(o.tiles_data instanceof Error?j.initialError=o.tiles_data:j.initialData=o.tiles_data,o.tiles_columns&&(j.knownColumns=o.tiles_columns));let Ge,Le=!1;const de=Re.createReactive({callback:u=>{r(4,Ge=u)},execFn:A},{id:"tiles",...j});de(O,{noResolve:ne,...j}),globalThis[Symbol.for("tiles")]={get value(){return Ge}};let ke={initialData:void 0,initialError:void 0},le=L`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`,K=`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`;o.acc_spark_data&&(o.acc_spark_data instanceof Error?ke.initialError=o.acc_spark_data:ke.initialData=o.acc_spark_data,o.acc_spark_columns&&(ke.knownColumns=o.acc_spark_columns));let Ae,X=!1;const Ye=Re.createReactive({callback:u=>{r(5,Ae=u)},execFn:A},{id:"acc_spark",...ke});Ye(K,{noResolve:le,...ke}),globalThis[Symbol.for("acc_spark")]={get value(){return Ae}};let me={initialData:void 0,initialError:void 0},z=L`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`,Ue=`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`;o.last_q_data&&(o.last_q_data instanceof Error?me.initialError=o.last_q_data:me.initialData=o.last_q_data,o.last_q_columns&&(me.knownColumns=o.last_q_columns));let Ne,ce=!1;const Pe=Re.createReactive({callback:u=>{r(6,Ne=u)},execFn:A},{id:"last_q",...me});Pe(Ue,{noResolve:z,...me}),globalThis[Symbol.for("last_q")]={get value(){return Ne}};let N={initialData:void 0,initialError:void 0},be=L`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`,ve="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly";o.launch_data&&(o.launch_data instanceof Error?N.initialError=o.launch_data:N.initialData=o.launch_data,o.launch_columns&&(N.knownColumns=o.launch_columns));let we,xe=!1;const Be=Re.createReactive({callback:u=>{r(7,we=u)},execFn:A},{id:"launch",...N});Be(ve,{noResolve:be,...N}),globalThis[Symbol.for("launch")]={get value(){return we}};let Q={initialData:void 0,initialError:void 0},ie=L`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`,W=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`;o.launch_marks_data&&(o.launch_marks_data instanceof Error?Q.initialError=o.launch_marks_data:Q.initialData=o.launch_marks_data,o.launch_marks_columns&&(Q.knownColumns=o.launch_marks_columns));let je,_e=!1;const Qe=Re.createReactive({callback:u=>{r(8,je=u)},execFn:A},{id:"launch_marks",...Q});Qe(W,{noResolve:ie,...Q}),globalThis[Symbol.for("launch_marks")]={get value(){return je}};let P={initialData:void 0,initialError:void 0},Ce=L`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`,Ke=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`;o.plan27_data&&(o.plan27_data instanceof Error?P.initialError=o.plan27_data:P.initialData=o.plan27_data,o.plan27_columns&&(P.knownColumns=o.plan27_columns));let Ee,J=!1;const y=Re.createReactive({callback:u=>{r(9,Ee=u)},execFn:A},{id:"plan27",...P});return y(Ke,{noResolve:Ce,...P}),globalThis[Symbol.for("plan27")]={get value(){return Ee}},l.$$set=u=>{"data"in u&&r(10,m=u.data)},l.$$.update=()=>{l.$$.dirty[0]&1024&&r(11,{data:o={},customFormattingSettings:f,__db:C}=m,o),l.$$.dirty[0]&2048&&Na.set(Object.keys(o).length>0),l.$$.dirty[1]&2097152&&a.params,l.$$.dirty[0]&61440&&(Y||!ae?Y||(Oe(ee,{noResolve:Y,...G}),r(15,ae=!0)):Oe(ee,{noResolve:Y})),l.$$.dirty[0]&983040&&(V||!re?V||(De(Fe,{noResolve:V,...te}),r(19,re=!0)):De(Fe,{noResolve:V})),l.$$.dirty[0]&15728640&&(se||!oe?se||(He(x,{noResolve:se,...B}),r(23,oe=!0)):He(x,{noResolve:se})),l.$$.dirty[0]&251658240&&(he||!ze?he||(Se(ye,{noResolve:he,...U}),r(27,ze=!0)):Se(ye,{noResolve:he})),l.$$.dirty[0]&1879048192|l.$$.dirty[1]&1&&(ne||!Le?ne||(de(O,{noResolve:ne,...j}),r(31,Le=!0)):de(O,{noResolve:ne})),l.$$.dirty[1]&30&&(le||!X?le||(Ye(K,{noResolve:le,...ke}),r(35,X=!0)):Ye(K,{noResolve:le})),l.$$.dirty[1]&480&&(z||!ce?z||(Pe(Ue,{noResolve:z,...me}),r(39,ce=!0)):Pe(Ue,{noResolve:z})),l.$$.dirty[1]&7680&&(be||!xe?be||(Be(ve,{noResolve:be,...N}),r(43,xe=!0)):Be(ve,{noResolve:be})),l.$$.dirty[1]&122880&&(ie||!_e?ie||(Qe(W,{noResolve:ie,...Q}),r(47,_e=!0)):Qe(W,{noResolve:ie})),l.$$.dirty[1]&1966080&&(Ce||!J?Ce||(y(Ke,{noResolve:Ce,...P}),r(51,J=!0)):y(Ke,{noResolve:Ce}))},r(13,Y=L`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`),r(14,ee="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly"),r(17,V=L`with m as (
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
order by month`),r(18,Fe=`with m as (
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
order by month`),r(21,se=L`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),r(22,x=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),r(25,he=L`with m as (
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
group by 1 order by 1`),r(26,ye=`with m as (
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
group by 1 order by 1`),r(29,ne=L`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`),r(30,O=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`),r(33,le=L`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`),r(34,K=`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`),r(37,z=L`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`),r(38,Ue=`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`),r(41,be=L`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`),r(42,ve="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly"),r(45,ie=L`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),r(46,W=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),r(49,Ce=L`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),r(50,Ke=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),[ge,Me,Ie,fe,Ge,Ae,Ne,we,je,Ee,m,o,G,Y,ee,ae,te,V,Fe,re,B,se,x,oe,U,he,ye,ze,j,ne,O,Le,ke,le,K,X,me,z,Ue,ce,N,be,ve,xe,Q,ie,W,_e,P,Ce,Ke,J,a]}class kt extends Ha{constructor(t){super(),Sa(this,t,rt,tt,Ta,{data:10},null,[-1,-1,-1])}}export{kt as component};
