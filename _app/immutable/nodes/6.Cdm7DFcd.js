import{s as qa,z as Ma,d as i,A as Da,B as Ia,C as Ha,b as h,i as c,a as Qe,e as k,r as Xe,k as v,c as w,h as Sa,f as Ze,g as pe,j as p,l as _a,m as La,o as Aa,n as Na,p as Pa,q as ze,t as Ta,u as Ea}from"../chunks/scheduler.Cli7f6C2.js";import{S as Ca,i as Fa,t as d,a as _,d as q,c as $e,m as T,b as E,e as C,g as Re}from"../chunks/index.DXAbMEj1.js";import"../chunks/VennDiagram.svelte_svelte_type_style_lang.Dtb5JNJi.js";import{w as Ua}from"../chunks/entry.Bk1h3XtJ.js";import{a as ea,e as Ba,s as Va,Q as qe,p as ja,r as ua,C as za}from"../chunks/inferColumnTypes.0Mzm1MhU.js";import{h as P}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Qa}from"../chunks/stores.BiVyeWI7.js";import{D as Oa}from"../chunks/Details.CMBoLoUo.js";import{Q as Te}from"../chunks/getCompletedData.BCyJIb2q.js";import{B as fa}from"../chunks/BarChart.DGKS1t7a.js";import{B as Je}from"../chunks/BigValue.CCz_aXPI.js";import{L as da}from"../chunks/LineChart.BuAb7nTf.js";import{R as xa}from"../chunks/ReferenceArea.Xyf-54xS.js";import{R as Ya}from"../chunks/ReferenceLine.C_0_seLz.js";import{p as Ga}from"../chunks/profile.BW8tN6E9.js";function Ka(l){let t,r,a,n,m,s;const f=l[2].default,g=Ma(f,l,l[1],null);return{c(){t=v("div"),r=v("a"),a=v("div"),n=v("span"),g&&g.c(),this.h()},l(b){t=k(b,"DIV",{class:!0});var M=Xe(t);r=k(M,"A",{href:!0,class:!0});var F=Xe(r);a=k(F,"DIV",{});var U=Xe(a);n=k(U,"SPAN",{});var B=Xe(n);g&&g.l(B),B.forEach(i),U.forEach(i),F.forEach(i),M.forEach(i),this.h()},h(){h(r,"href",m=ea(l[0])),h(r,"class","rounded-md shadow-sm overflow-auto h-8 border flex items-center py-1 font-medium px-3 text-xs truncate border-base-300 hover:bg-base-200 focus:z-10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-base-300 z-0 bg-base-100"),h(t,"class","inline-flex w-fit max-w-full flex-col mt-2 mb-4 ml-0 mr-2")},m(b,M){c(b,t,M),Qe(t,r),Qe(r,a),Qe(a,n),g&&g.m(n,null),s=!0},p(b,[M]){g&&g.p&&(!s||M&2)&&Da(g,f,b,b[1],s?Ha(f,b[1],M,null):Ia(b[1]),null),(!s||M&1&&m!==(m=ea(b[0])))&&h(r,"href",m)},i(b){s||(_(g,b),s=!0)},o(b){d(g,b),s=!1},d(b){b&&i(t),g&&g.d(b)}}}function Wa(l,t,r){let{$$slots:a={},$$scope:n}=t,{url:m}=t;return l.$$set=s=>{"url"in s&&r(0,m=s.url),"$$scope"in s&&r(1,n=s.$$scope)},[m,n,a]}class Xa extends Ca{constructor(t){super(),Fa(this,t,Wa,Ka,qa,{url:0})}}function Ja(l){let t,r=y.title+"",a;return{c(){t=v("h1"),a=Ea(r),this.h()},l(n){t=k(n,"H1",{class:!0});var m=Xe(t);a=Ta(m,r),m.forEach(i),this.h()},h(){h(t,"class","title")},m(n,m){c(n,t,m),Qe(t,a)},p:ze,d(n){n&&i(t)}}}function Za(l){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ze,p:ze,d:ze}}function et(l){let t,r,a,n,m;return document.title=t=y.title,{c(){r=p(),a=v("meta"),n=p(),m=v("meta"),this.h()},l(s){r=w(s),a=k(s,"META",{property:!0,content:!0}),n=w(s),m=k(s,"META",{name:!0,content:!0}),this.h()},h(){var s,f;h(a,"property","og:title"),h(a,"content",((s=y.og)==null?void 0:s.title)??y.title),h(m,"name","twitter:title"),h(m,"content",((f=y.og)==null?void 0:f.title)??y.title)},m(s,f){c(s,r,f),c(s,a,f),c(s,n,f),c(s,m,f)},p(s,f){f&0&&t!==(t=y.title)&&(document.title=t)},d(s){s&&(i(r),i(a),i(n),i(m))}}}function at(l){var m,s;let t,r,a=(y.description||((m=y.og)==null?void 0:m.description))&&tt(),n=((s=y.og)==null?void 0:s.image)&&rt();return{c(){a&&a.c(),t=p(),n&&n.c(),r=Ze()},l(f){a&&a.l(f),t=w(f),n&&n.l(f),r=Ze()},m(f,g){a&&a.m(f,g),c(f,t,g),n&&n.m(f,g),c(f,r,g)},p(f,g){var b,M;(y.description||(b=y.og)!=null&&b.description)&&a.p(f,g),(M=y.og)!=null&&M.image&&n.p(f,g)},d(f){f&&(i(t),i(r)),a&&a.d(f),n&&n.d(f)}}}function tt(l){let t,r,a,n,m;return{c(){t=v("meta"),r=p(),a=v("meta"),n=p(),m=v("meta"),this.h()},l(s){t=k(s,"META",{name:!0,content:!0}),r=w(s),a=k(s,"META",{property:!0,content:!0}),n=w(s),m=k(s,"META",{name:!0,content:!0}),this.h()},h(){var s,f,g;h(t,"name","description"),h(t,"content",y.description??((s=y.og)==null?void 0:s.description)),h(a,"property","og:description"),h(a,"content",((f=y.og)==null?void 0:f.description)??y.description),h(m,"name","twitter:description"),h(m,"content",((g=y.og)==null?void 0:g.description)??y.description)},m(s,f){c(s,t,f),c(s,r,f),c(s,a,f),c(s,n,f),c(s,m,f)},p:ze,d(s){s&&(i(t),i(r),i(a),i(n),i(m))}}}function rt(l){let t,r,a;return{c(){t=v("meta"),r=p(),a=v("meta"),this.h()},l(n){t=k(n,"META",{property:!0,content:!0}),r=w(n),a=k(n,"META",{name:!0,content:!0}),this.h()},h(){var n,m;h(t,"property","og:image"),h(t,"content",ea((n=y.og)==null?void 0:n.image)),h(a,"name","twitter:image"),h(a,"content",ea((m=y.og)==null?void 0:m.image))},m(n,m){c(n,t,m),c(n,r,m),c(n,a,m)},p:ze,d(n){n&&(i(t),i(r),i(a))}}}function wa(l){let t,r;return t=new Te({props:{queryID:"demand",queryResult:l[0]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&1&&(m.queryResult=a[0]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function pa(l){let t,r;return t=new Te({props:{queryID:"acc",queryResult:l[1]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&2&&(m.queryResult=a[1]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function ga(l){let t,r;return t=new Te({props:{queryID:"tsig",queryResult:l[2]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&4&&(m.queryResult=a[2]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function ha(l){let t,r;return t=new Te({props:{queryID:"fva_year",queryResult:l[3]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&8&&(m.queryResult=a[3]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function ya(l){let t,r;return t=new Te({props:{queryID:"tiles",queryResult:l[4]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&16&&(m.queryResult=a[4]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function ba(l){let t,r;return t=new Te({props:{queryID:"acc_spark",queryResult:l[5]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&32&&(m.queryResult=a[5]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function ka(l){let t,r;return t=new Te({props:{queryID:"last_q",queryResult:l[6]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&64&&(m.queryResult=a[6]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function va(l){let t,r;return t=new Te({props:{queryID:"launch",queryResult:l[7]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&128&&(m.queryResult=a[7]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function $a(l){let t,r;return t=new Te({props:{queryID:"launch_marks",queryResult:l[8]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&256&&(m.queryResult=a[8]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function Ra(l){let t,r;return t=new Te({props:{queryID:"plan27",queryResult:l[9]}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&512&&(m.queryResult=a[9]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function st(l){let t,r;return t=new xa({props:{xMin:"2026-05-01",xMax:"2026-06-30",label:"Unforecast launch",color:"warning"}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p:ze,i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function ot(l){let t,r;return t=new Ya({props:{data:l[8],x:"week",label:"label",color:"positive",lineType:"dashed"}}),{c(){C(t.$$.fragment)},l(a){E(t.$$.fragment,a)},m(a,n){T(t,a,n),r=!0},p(a,n){const m={};n[0]&256&&(m.data=a[8]),t.$set(m)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){d(t.$$.fragment,a),r=!1},d(a){q(t,a)}}}function nt(l){let t;return{c(){t=Ea("Sales pipeline: funnel, win rate, lost reasons")},l(r){t=Ta(r,"Sales pipeline: funnel, win rate, lost reasons")},m(r,a){c(r,t,a)},d(r){r&&i(t)}}}function lt(l){let t,r=`<li class="markdown"><strong class="markdown">Forecast accuracy:</strong> 1 − Σ|orders − forecast| ÷ Σ orders (1 − WMAPE), monthly; target 85% [mock].</li> <li class="markdown"><strong class="markdown">Bias:</strong> Σ(forecast − orders) ÷ Σ orders; positive = over-forecast.</li> <li class="markdown"><strong class="markdown">Tracking signal:</strong> Σ(orders − forecast) ÷ mean |orders − forecast|, last 12 months; beyond ±4, re-fit.</li> <li class="markdown"><strong class="markdown">Value added:</strong> plan accuracy minus the naive &quot;same month last year&quot; forecast&#39;s.</li> <li class="markdown"><strong class="markdown">Pipeline:</strong> each open new-business deal adds annual volume ÷ 12 per month from the month after its
expected close; weighted by its stage&#39;s win probability. Renewals are already in the plan.</li>`;return{c(){t=v("ul"),t.innerHTML=r,this.h()},l(a){t=k(a,"UL",{class:!0,"data-svelte-h":!0}),pe(t)!=="svelte-9mz2pe"&&(t.innerHTML=r),this.h()},h(){h(t,"class","markdown")},m(a,n){c(a,t,n)},p:ze,d(a){a&&i(t)}}}function mt(l){let t,r,a,n,m,s,f,g,b,M,F,U,B,ae,ge,te,Oe='<strong class="markdown">How good is our forecast, who drives the misses, and what is coming?</strong>',re,Y,Fe="<small>Last 12 whole months · forecast = the yearly demand plan in the ERP · each tile opens its detail</small>",Me,se,De,Q,oe,W,Ie,ne,He,V,he='<a href="#demand-trend">Demand trend</a>',ye,fe,xe="Descriptive · monthly orders (by promised date) vs the plan",Se,O,le,G,Ye='<a href="#last-quarter-forecast-vs-orders-by-customer">Last quarter: forecast vs orders by customer</a>',Le,de,be="Diagnostic · demand review · last 3 whole months · bias = (forecast − orders) ÷ orders",me,X,Ae,Z,Ge='<a href="#event-impact-the-beverage-launch">Event impact: the beverage launch</a>',ie,K,Ne="Diagnostic · lift over the plan, with the dates the CRM opened and won the deal",Pe,ce,Ue,j,ke='<a href="#fy2027-plan-and-pipeline">FY2027: plan and pipeline</a>',ve,we,Ke="Predictive · FY2027 plan (ERP) plus open new business from the CRM",Be,x,_e,J,Ve,ue,je,z=typeof y<"u"&&y.title&&y.hide_title!==!0&&Ja();function Ee(e,o){return typeof y<"u"&&y.title?et:Za}let Ce=Ee()(l),ee=typeof y=="object"&&at(),$=l[0]&&wa(l),u=l[1]&&pa(l),R=l[2]&&ga(l),D=l[3]&&ha(l),I=l[4]&&ya(l),H=l[5]&&ba(l),S=l[6]&&ka(l),L=l[7]&&va(l),A=l[8]&&$a(l),N=l[9]&&Ra(l);return se=new Je({props:{data:l[5],value:"accuracy_12m",title:"Forecast accuracy",fmt:"pct1",sparkline:"month",sparklineType:"line",comparison:"accuracy_gap",comparisonTitle:"vs 85% target",comparisonFmt:"pct1",link:"/demand/accuracy"}}),Q=new Je({props:{data:l[4],value:"bias_12m",title:"Bias (+ = over-forecast)",fmt:"pct1",link:"/demand/accuracy"}}),W=new Je({props:{data:l[4],value:"tracking_signal",title:"Tracking signal (±4)",fmt:"num1",link:"/demand/accuracy"}}),ne=new Je({props:{data:l[4],value:"fva_latest",title:"Value added vs naive, 2026",fmt:"pct1",link:"/demand/accuracy"}}),O=new da({props:{data:l[0],x:"month",y:["customer_orders","forecast"],colorPalette:["#236aa4","#e8590c"],yFmt:"num0",yAxisTitle:"kg of powder",title:"Customer orders vs forecast",$$slots:{default:[st]},$$scope:{ctx:l}}}),X=new fa({props:{data:l[6],x:"customer",y:["forecast","orders"],type:"grouped",sort:"false",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#e8590c","#236aa4"],title:"Forecast vs orders, tonnes"}}),ce=new da({props:{data:l[7],x:"week",y:["beverage_orders","beverage_plan"],yFmt:"num0",colorPalette:["#236aa4","#e8590c"],yAxisTitle:"kg of powder",title:"Beverage orders vs plan, weekly",$$slots:{default:[ot]},$$scope:{ctx:l}}}),x=new fa({props:{data:l[9],x:"month",y:["plan","weighted_new_business","if_every_open_deal_wins"],type:"stacked",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4","#e8590c","#f4c7a8"],title:"Plan, weighted pipeline, and the rest of the open pipeline"}}),J=new Xa({props:{url:"/demand/pipeline",$$slots:{default:[nt]},$$scope:{ctx:l}}}),ue=new Oa({props:{title:"Definitions",$$slots:{default:[lt]},$$scope:{ctx:l}}}),{c(){z&&z.c(),t=p(),Ce.c(),r=v("meta"),a=v("meta"),ee&&ee.c(),n=Ze(),m=p(),$&&$.c(),s=p(),u&&u.c(),f=p(),R&&R.c(),g=p(),D&&D.c(),b=p(),I&&I.c(),M=p(),H&&H.c(),F=p(),S&&S.c(),U=p(),L&&L.c(),B=p(),A&&A.c(),ae=p(),N&&N.c(),ge=p(),te=v("p"),te.innerHTML=Oe,re=p(),Y=v("div"),Y.innerHTML=Fe,Me=p(),C(se.$$.fragment),De=p(),C(Q.$$.fragment),oe=p(),C(W.$$.fragment),Ie=p(),C(ne.$$.fragment),He=p(),V=v("h2"),V.innerHTML=he,ye=p(),fe=v("small"),fe.textContent=xe,Se=p(),C(O.$$.fragment),le=p(),G=v("h2"),G.innerHTML=Ye,Le=p(),de=v("small"),de.textContent=be,me=p(),C(X.$$.fragment),Ae=p(),Z=v("h2"),Z.innerHTML=Ge,ie=p(),K=v("small"),K.textContent=Ne,Pe=p(),C(ce.$$.fragment),Ue=p(),j=v("h2"),j.innerHTML=ke,ve=p(),we=v("small"),we.textContent=Ke,Be=p(),C(x.$$.fragment),_e=p(),C(J.$$.fragment),Ve=p(),C(ue.$$.fragment),this.h()},l(e){z&&z.l(e),t=w(e);const o=Sa("svelte-2igo1p",document.head);Ce.l(o),r=k(o,"META",{name:!0,content:!0}),a=k(o,"META",{name:!0,content:!0}),ee&&ee.l(o),n=Ze(),o.forEach(i),m=w(e),$&&$.l(e),s=w(e),u&&u.l(e),f=w(e),R&&R.l(e),g=w(e),D&&D.l(e),b=w(e),I&&I.l(e),M=w(e),H&&H.l(e),F=w(e),S&&S.l(e),U=w(e),L&&L.l(e),B=w(e),A&&A.l(e),ae=w(e),N&&N.l(e),ge=w(e),te=k(e,"P",{class:!0,"data-svelte-h":!0}),pe(te)!=="svelte-8ofm7i"&&(te.innerHTML=Oe),re=w(e),Y=k(e,"DIV",{"data-svelte-h":!0}),pe(Y)!=="svelte-6b9q9j"&&(Y.innerHTML=Fe),Me=w(e),E(se.$$.fragment,e),De=w(e),E(Q.$$.fragment,e),oe=w(e),E(W.$$.fragment,e),Ie=w(e),E(ne.$$.fragment,e),He=w(e),V=k(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),pe(V)!=="svelte-13zzuks"&&(V.innerHTML=he),ye=w(e),fe=k(e,"SMALL",{"data-svelte-h":!0}),pe(fe)!=="svelte-1w3vobb"&&(fe.textContent=xe),Se=w(e),E(O.$$.fragment,e),le=w(e),G=k(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),pe(G)!=="svelte-1jle0q4"&&(G.innerHTML=Ye),Le=w(e),de=k(e,"SMALL",{"data-svelte-h":!0}),pe(de)!=="svelte-1t3ate5"&&(de.textContent=be),me=w(e),E(X.$$.fragment,e),Ae=w(e),Z=k(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),pe(Z)!=="svelte-11pqr7j"&&(Z.innerHTML=Ge),ie=w(e),K=k(e,"SMALL",{"data-svelte-h":!0}),pe(K)!=="svelte-ryx0fz"&&(K.textContent=Ne),Pe=w(e),E(ce.$$.fragment,e),Ue=w(e),j=k(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),pe(j)!=="svelte-5w88g2"&&(j.innerHTML=ke),ve=w(e),we=k(e,"SMALL",{"data-svelte-h":!0}),pe(we)!=="svelte-ex17fk"&&(we.textContent=Ke),Be=w(e),E(x.$$.fragment,e),_e=w(e),E(J.$$.fragment,e),Ve=w(e),E(ue.$$.fragment,e),this.h()},h(){h(r,"name","twitter:card"),h(r,"content","summary_large_image"),h(a,"name","twitter:site"),h(a,"content","@evidence_dev"),h(te,"class","markdown"),h(V,"class","markdown"),h(V,"id","demand-trend"),h(G,"class","markdown"),h(G,"id","last-quarter-forecast-vs-orders-by-customer"),h(Z,"class","markdown"),h(Z,"id","event-impact-the-beverage-launch"),h(j,"class","markdown"),h(j,"id","fy2027-plan-and-pipeline")},m(e,o){z&&z.m(e,o),c(e,t,o),Ce.m(document.head,null),Qe(document.head,r),Qe(document.head,a),ee&&ee.m(document.head,null),Qe(document.head,n),c(e,m,o),$&&$.m(e,o),c(e,s,o),u&&u.m(e,o),c(e,f,o),R&&R.m(e,o),c(e,g,o),D&&D.m(e,o),c(e,b,o),I&&I.m(e,o),c(e,M,o),H&&H.m(e,o),c(e,F,o),S&&S.m(e,o),c(e,U,o),L&&L.m(e,o),c(e,B,o),A&&A.m(e,o),c(e,ae,o),N&&N.m(e,o),c(e,ge,o),c(e,te,o),c(e,re,o),c(e,Y,o),c(e,Me,o),T(se,e,o),c(e,De,o),T(Q,e,o),c(e,oe,o),T(W,e,o),c(e,Ie,o),T(ne,e,o),c(e,He,o),c(e,V,o),c(e,ye,o),c(e,fe,o),c(e,Se,o),T(O,e,o),c(e,le,o),c(e,G,o),c(e,Le,o),c(e,de,o),c(e,me,o),T(X,e,o),c(e,Ae,o),c(e,Z,o),c(e,ie,o),c(e,K,o),c(e,Pe,o),T(ce,e,o),c(e,Ue,o),c(e,j,o),c(e,ve,o),c(e,we,o),c(e,Be,o),T(x,e,o),c(e,_e,o),T(J,e,o),c(e,Ve,o),T(ue,e,o),je=!0},p(e,o){typeof y<"u"&&y.title&&y.hide_title!==!0&&z.p(e,o),Ce.p(e,o),typeof y=="object"&&ee.p(e,o),e[0]?$?($.p(e,o),o[0]&1&&_($,1)):($=wa(e),$.c(),_($,1),$.m(s.parentNode,s)):$&&(Re(),d($,1,1,()=>{$=null}),$e()),e[1]?u?(u.p(e,o),o[0]&2&&_(u,1)):(u=pa(e),u.c(),_(u,1),u.m(f.parentNode,f)):u&&(Re(),d(u,1,1,()=>{u=null}),$e()),e[2]?R?(R.p(e,o),o[0]&4&&_(R,1)):(R=ga(e),R.c(),_(R,1),R.m(g.parentNode,g)):R&&(Re(),d(R,1,1,()=>{R=null}),$e()),e[3]?D?(D.p(e,o),o[0]&8&&_(D,1)):(D=ha(e),D.c(),_(D,1),D.m(b.parentNode,b)):D&&(Re(),d(D,1,1,()=>{D=null}),$e()),e[4]?I?(I.p(e,o),o[0]&16&&_(I,1)):(I=ya(e),I.c(),_(I,1),I.m(M.parentNode,M)):I&&(Re(),d(I,1,1,()=>{I=null}),$e()),e[5]?H?(H.p(e,o),o[0]&32&&_(H,1)):(H=ba(e),H.c(),_(H,1),H.m(F.parentNode,F)):H&&(Re(),d(H,1,1,()=>{H=null}),$e()),e[6]?S?(S.p(e,o),o[0]&64&&_(S,1)):(S=ka(e),S.c(),_(S,1),S.m(U.parentNode,U)):S&&(Re(),d(S,1,1,()=>{S=null}),$e()),e[7]?L?(L.p(e,o),o[0]&128&&_(L,1)):(L=va(e),L.c(),_(L,1),L.m(B.parentNode,B)):L&&(Re(),d(L,1,1,()=>{L=null}),$e()),e[8]?A?(A.p(e,o),o[0]&256&&_(A,1)):(A=$a(e),A.c(),_(A,1),A.m(ae.parentNode,ae)):A&&(Re(),d(A,1,1,()=>{A=null}),$e()),e[9]?N?(N.p(e,o),o[0]&512&&_(N,1)):(N=Ra(e),N.c(),_(N,1),N.m(ge.parentNode,ge)):N&&(Re(),d(N,1,1,()=>{N=null}),$e());const ra={};o[0]&32&&(ra.data=e[5]),se.$set(ra);const sa={};o[0]&16&&(sa.data=e[4]),Q.$set(sa);const oa={};o[0]&16&&(oa.data=e[4]),W.$set(oa);const na={};o[0]&16&&(na.data=e[4]),ne.$set(na);const aa={};o[0]&1&&(aa.data=e[0]),o[2]&1024&&(aa.$$scope={dirty:o,ctx:e}),O.$set(aa);const la={};o[0]&64&&(la.data=e[6]),X.$set(la);const ta={};o[0]&128&&(ta.data=e[7]),o[0]&256|o[2]&1024&&(ta.$$scope={dirty:o,ctx:e}),ce.$set(ta);const ma={};o[0]&512&&(ma.data=e[9]),x.$set(ma);const ia={};o[2]&1024&&(ia.$$scope={dirty:o,ctx:e}),J.$set(ia);const ca={};o[2]&1024&&(ca.$$scope={dirty:o,ctx:e}),ue.$set(ca)},i(e){je||(_($),_(u),_(R),_(D),_(I),_(H),_(S),_(L),_(A),_(N),_(se.$$.fragment,e),_(Q.$$.fragment,e),_(W.$$.fragment,e),_(ne.$$.fragment,e),_(O.$$.fragment,e),_(X.$$.fragment,e),_(ce.$$.fragment,e),_(x.$$.fragment,e),_(J.$$.fragment,e),_(ue.$$.fragment,e),je=!0)},o(e){d($),d(u),d(R),d(D),d(I),d(H),d(S),d(L),d(A),d(N),d(se.$$.fragment,e),d(Q.$$.fragment,e),d(W.$$.fragment,e),d(ne.$$.fragment,e),d(O.$$.fragment,e),d(X.$$.fragment,e),d(ce.$$.fragment,e),d(x.$$.fragment,e),d(J.$$.fragment,e),d(ue.$$.fragment,e),je=!1},d(e){e&&(i(t),i(m),i(s),i(f),i(g),i(b),i(M),i(F),i(U),i(B),i(ae),i(ge),i(te),i(re),i(Y),i(Me),i(De),i(oe),i(Ie),i(He),i(V),i(ye),i(fe),i(Se),i(le),i(G),i(Le),i(de),i(me),i(Ae),i(Z),i(ie),i(K),i(Pe),i(Ue),i(j),i(ve),i(we),i(Be),i(_e),i(Ve)),z&&z.d(e),Ce.d(e),i(r),i(a),ee&&ee.d(e),i(n),$&&$.d(e),u&&u.d(e),R&&R.d(e),D&&D.d(e),I&&I.d(e),H&&H.d(e),S&&S.d(e),L&&L.d(e),A&&A.d(e),N&&N.d(e),q(se,e),q(Q,e),q(W,e),q(ne,e),q(O,e),q(X,e),q(ce,e),q(x,e),q(J,e),q(ue,e)}}}const y={title:"Demand planning"};function it(l,t,r){let a,n;_a(l,Qa,u=>r(52,a=u)),_a(l,ua,u=>r(58,n=u));let{data:m}=t,{data:s={},customFormattingSettings:f,__db:g,inputs:b}=m;La(ua,n="7797578ed5ef89c9801dbada9655ee07",n);let M=Ba(Ua(b));Aa(M.subscribe(u=>b=u)),Na(za,{getCustomFormats:()=>f.customFormats||[]});const F=(u,R)=>Ga(g.query,u,{query_name:R});Va(F),a.params,Pa(()=>!0);let U={initialData:void 0,initialError:void 0},B=P`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`,ae="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly";s.demand_data&&(s.demand_data instanceof Error?U.initialError=s.demand_data:U.initialData=s.demand_data,s.demand_columns&&(U.knownColumns=s.demand_columns));let ge,te=!1;const Oe=qe.createReactive({callback:u=>{r(0,ge=u)},execFn:F},{id:"demand",...U});Oe(ae,{noResolve:B,...U}),globalThis[Symbol.for("demand")]={get value(){return ge}};let re={initialData:void 0,initialError:void 0},Y=P`with m as (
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
order by month`;s.acc_data&&(s.acc_data instanceof Error?re.initialError=s.acc_data:re.initialData=s.acc_data,s.acc_columns&&(re.knownColumns=s.acc_columns));let Me,se=!1;const De=qe.createReactive({callback:u=>{r(1,Me=u)},execFn:F},{id:"acc",...re});De(Fe,{noResolve:Y,...re}),globalThis[Symbol.for("acc")]={get value(){return Me}};let Q={initialData:void 0,initialError:void 0},oe=P`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`,W=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`;s.tsig_data&&(s.tsig_data instanceof Error?Q.initialError=s.tsig_data:Q.initialData=s.tsig_data,s.tsig_columns&&(Q.knownColumns=s.tsig_columns));let Ie,ne=!1;const He=qe.createReactive({callback:u=>{r(2,Ie=u)},execFn:F},{id:"tsig",...Q});He(W,{noResolve:oe,...Q}),globalThis[Symbol.for("tsig")]={get value(){return Ie}};let V={initialData:void 0,initialError:void 0},he=P`with m as (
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
group by 1 order by 1`;s.fva_year_data&&(s.fva_year_data instanceof Error?V.initialError=s.fva_year_data:V.initialData=s.fva_year_data,s.fva_year_columns&&(V.knownColumns=s.fva_year_columns));let fe,xe=!1;const Se=qe.createReactive({callback:u=>{r(3,fe=u)},execFn:F},{id:"fva_year",...V});Se(ye,{noResolve:he,...V}),globalThis[Symbol.for("fva_year")]={get value(){return fe}};let O={initialData:void 0,initialError:void 0},le=P`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`,G=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`;s.tiles_data&&(s.tiles_data instanceof Error?O.initialError=s.tiles_data:O.initialData=s.tiles_data,s.tiles_columns&&(O.knownColumns=s.tiles_columns));let Ye,Le=!1;const de=qe.createReactive({callback:u=>{r(4,Ye=u)},execFn:F},{id:"tiles",...O});de(G,{noResolve:le,...O}),globalThis[Symbol.for("tiles")]={get value(){return Ye}};let be={initialData:void 0,initialError:void 0},me=P`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`,X=`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`;s.acc_spark_data&&(s.acc_spark_data instanceof Error?be.initialError=s.acc_spark_data:be.initialData=s.acc_spark_data,s.acc_spark_columns&&(be.knownColumns=s.acc_spark_columns));let Ae,Z=!1;const Ge=qe.createReactive({callback:u=>{r(5,Ae=u)},execFn:F},{id:"acc_spark",...be});Ge(X,{noResolve:me,...be}),globalThis[Symbol.for("acc_spark")]={get value(){return Ae}};let ie={initialData:void 0,initialError:void 0},K=P`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`,Ne=`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`;s.last_q_data&&(s.last_q_data instanceof Error?ie.initialError=s.last_q_data:ie.initialData=s.last_q_data,s.last_q_columns&&(ie.knownColumns=s.last_q_columns));let Pe,ce=!1;const Ue=qe.createReactive({callback:u=>{r(6,Pe=u)},execFn:F},{id:"last_q",...ie});Ue(Ne,{noResolve:K,...ie}),globalThis[Symbol.for("last_q")]={get value(){return Pe}};let j={initialData:void 0,initialError:void 0},ke=P`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`,ve="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly";s.launch_data&&(s.launch_data instanceof Error?j.initialError=s.launch_data:j.initialData=s.launch_data,s.launch_columns&&(j.knownColumns=s.launch_columns));let we,Ke=!1;const Be=qe.createReactive({callback:u=>{r(7,we=u)},execFn:F},{id:"launch",...j});Be(ve,{noResolve:ke,...j}),globalThis[Symbol.for("launch")]={get value(){return we}};let x={initialData:void 0,initialError:void 0},_e=P`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`,J=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`;s.launch_marks_data&&(s.launch_marks_data instanceof Error?x.initialError=s.launch_marks_data:x.initialData=s.launch_marks_data,s.launch_marks_columns&&(x.knownColumns=s.launch_marks_columns));let Ve,ue=!1;const je=qe.createReactive({callback:u=>{r(8,Ve=u)},execFn:F},{id:"launch_marks",...x});je(J,{noResolve:_e,...x}),globalThis[Symbol.for("launch_marks")]={get value(){return Ve}};let z={initialData:void 0,initialError:void 0},Ee=P`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`,We=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`;s.plan27_data&&(s.plan27_data instanceof Error?z.initialError=s.plan27_data:z.initialData=s.plan27_data,s.plan27_columns&&(z.knownColumns=s.plan27_columns));let Ce,ee=!1;const $=qe.createReactive({callback:u=>{r(9,Ce=u)},execFn:F},{id:"plan27",...z});return $(We,{noResolve:Ee,...z}),globalThis[Symbol.for("plan27")]={get value(){return Ce}},l.$$set=u=>{"data"in u&&r(10,m=u.data)},l.$$.update=()=>{l.$$.dirty[0]&1024&&r(11,{data:s={},customFormattingSettings:f,__db:g}=m,s),l.$$.dirty[0]&2048&&ja.set(Object.keys(s).length>0),l.$$.dirty[1]&2097152&&a.params,l.$$.dirty[0]&61440&&(B||!te?B||(Oe(ae,{noResolve:B,...U}),r(15,te=!0)):Oe(ae,{noResolve:B})),l.$$.dirty[0]&983040&&(Y||!se?Y||(De(Fe,{noResolve:Y,...re}),r(19,se=!0)):De(Fe,{noResolve:Y})),l.$$.dirty[0]&15728640&&(oe||!ne?oe||(He(W,{noResolve:oe,...Q}),r(23,ne=!0)):He(W,{noResolve:oe})),l.$$.dirty[0]&251658240&&(he||!xe?he||(Se(ye,{noResolve:he,...V}),r(27,xe=!0)):Se(ye,{noResolve:he})),l.$$.dirty[0]&1879048192|l.$$.dirty[1]&1&&(le||!Le?le||(de(G,{noResolve:le,...O}),r(31,Le=!0)):de(G,{noResolve:le})),l.$$.dirty[1]&30&&(me||!Z?me||(Ge(X,{noResolve:me,...be}),r(35,Z=!0)):Ge(X,{noResolve:me})),l.$$.dirty[1]&480&&(K||!ce?K||(Ue(Ne,{noResolve:K,...ie}),r(39,ce=!0)):Ue(Ne,{noResolve:K})),l.$$.dirty[1]&7680&&(ke||!Ke?ke||(Be(ve,{noResolve:ke,...j}),r(43,Ke=!0)):Be(ve,{noResolve:ke})),l.$$.dirty[1]&122880&&(_e||!ue?_e||(je(J,{noResolve:_e,...x}),r(47,ue=!0)):je(J,{noResolve:_e})),l.$$.dirty[1]&1966080&&(Ee||!ee?Ee||($(We,{noResolve:Ee,...z}),r(51,ee=!0)):$(We,{noResolve:Ee}))},r(13,B=P`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`),r(14,ae="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly"),r(17,Y=P`with m as (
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
order by month`),r(21,oe=P`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),r(22,W=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),r(25,he=P`with m as (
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
group by 1 order by 1`),r(29,le=P`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`),r(30,G=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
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
order by month) a order by month desc limit 1`),r(33,me=P`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`),r(34,X=`select month, accuracy_12m, accuracy_12m - target as accuracy_gap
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
order by month) where months_in_window = 12 order by month desc`),r(37,K=P`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`),r(38,Ne=`select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc`),r(41,ke=P`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`),r(42,ve="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly"),r(45,_e=P`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),r(46,J=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),r(49,Ee=P`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),r(50,We=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),[ge,Me,Ie,fe,Ye,Ae,Pe,we,Ve,Ce,m,s,U,B,ae,te,re,Y,Fe,se,Q,oe,W,ne,V,he,ye,xe,O,le,G,Le,be,me,X,Z,ie,K,Ne,ce,j,ke,ve,Ke,x,_e,J,ue,z,Ee,We,ee,a]}class qt extends Ca{constructor(t){super(),Fa(this,t,it,mt,qa,{data:10},null,[-1,-1,-1])}}export{qt as component};
