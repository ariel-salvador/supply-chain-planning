import{s as Bt,d as o,v as ke,i,a as u,b as l,c as g,h as zt,e as d,f as tt,g as C,j as ue,t as x,k,l as f,u as q,m as Lt,n as Gt,o as Kt,p as Nt,q as jt,r as He}from"../chunks/scheduler.D28wGGrr.js";import{S as Qt,i as Vt,d as Ce,t as X,a as $,c as Rt,m as Te,b as Ee,e as Me,g as It}from"../chunks/index.3rNMAWMp.js";import{e as Wt,s as Xt,Q as At,p as Yt,f as we,a as Ft,r as Pt,b as Jt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BC_ZIkAw.js";import{w as Zt}from"../chunks/entry.Bq3NZRip.js";import{h as Ze,p as es}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as ts}from"../chunks/stores.BZlE5Jc9.js";import{Q as Dt}from"../chunks/QueryViewer.CzFuQ8dO.js";import{B as et}from"../chunks/BigValue.BqCrhCLH.js";function ss(_){let s,n=h.title+"",t;return{c(){s=f("h1"),t=q(n),this.h()},l(r){s=d(r,"H1",{class:!0});var p=ue(s);t=x(p,n),p.forEach(o),this.h()},h(){l(s,"class","title")},m(r,p){i(r,s,p),u(s,t)},p:He,d(r){r&&o(s)}}}function as(_){return{c(){this.h()},l(s){this.h()},h(){document.title="Evidence"},m:He,p:He,d:He}}function rs(_){let s,n,t,r,p;return document.title=s=h.title,{c(){n=k(),t=f("meta"),r=k(),p=f("meta"),this.h()},l(m){n=g(m),t=d(m,"META",{property:!0,content:!0}),r=g(m),p=d(m,"META",{name:!0,content:!0}),this.h()},h(){var m,c;l(t,"property","og:title"),l(t,"content",((m=h.og)==null?void 0:m.title)??h.title),l(p,"name","twitter:title"),l(p,"content",((c=h.og)==null?void 0:c.title)??h.title)},m(m,c){i(m,n,c),i(m,t,c),i(m,r,c),i(m,p,c)},p(m,c){c&0&&s!==(s=h.title)&&(document.title=s)},d(m){m&&(o(n),o(t),o(r),o(p))}}}function os(_){var p,m;let s,n,t=(h.description||((p=h.og)==null?void 0:p.description))&&ns(),r=((m=h.og)==null?void 0:m.image)&&ls();return{c(){t&&t.c(),s=k(),r&&r.c(),n=tt()},l(c){t&&t.l(c),s=g(c),r&&r.l(c),n=tt()},m(c,w){t&&t.m(c,w),i(c,s,w),r&&r.m(c,w),i(c,n,w)},p(c,w){var y,K;(h.description||(y=h.og)!=null&&y.description)&&t.p(c,w),(K=h.og)!=null&&K.image&&r.p(c,w)},d(c){c&&(o(s),o(n)),t&&t.d(c),r&&r.d(c)}}}function ns(_){let s,n,t,r,p;return{c(){s=f("meta"),n=k(),t=f("meta"),r=k(),p=f("meta"),this.h()},l(m){s=d(m,"META",{name:!0,content:!0}),n=g(m),t=d(m,"META",{property:!0,content:!0}),r=g(m),p=d(m,"META",{name:!0,content:!0}),this.h()},h(){var m,c,w;l(s,"name","description"),l(s,"content",h.description??((m=h.og)==null?void 0:m.description)),l(t,"property","og:description"),l(t,"content",((c=h.og)==null?void 0:c.description)??h.description),l(p,"name","twitter:description"),l(p,"content",((w=h.og)==null?void 0:w.description)??h.description)},m(m,c){i(m,s,c),i(m,n,c),i(m,t,c),i(m,r,c),i(m,p,c)},p:He,d(m){m&&(o(s),o(n),o(t),o(r),o(p))}}}function ls(_){let s,n,t;return{c(){s=f("meta"),n=k(),t=f("meta"),this.h()},l(r){s=d(r,"META",{property:!0,content:!0}),n=g(r),t=d(r,"META",{name:!0,content:!0}),this.h()},h(){var r,p;l(s,"property","og:image"),l(s,"content",Ft((r=h.og)==null?void 0:r.image)),l(t,"name","twitter:image"),l(t,"content",Ft((p=h.og)==null?void 0:p.image))},m(r,p){i(r,s,p),i(r,n,p),i(r,t,p)},p:He,d(r){r&&(o(s),o(n),o(t))}}}function $t(_){let s,n;return s=new Dt({props:{queryID:"findings",queryResult:_[0]}}),{c(){Me(s.$$.fragment)},l(t){Ee(s.$$.fragment,t)},m(t,r){Te(s,t,r),n=!0},p(t,r){const p={};r&1&&(p.queryResult=t[0]),s.$set(p)},i(t){n||($(s.$$.fragment,t),n=!0)},o(t){X(s.$$.fragment,t),n=!1},d(t){Ce(s,t)}}}function Ot(_){let s,n;return s=new Dt({props:{queryID:"facts",queryResult:_[1]}}),{c(){Me(s.$$.fragment)},l(t){Ee(s.$$.fragment,t)},m(t,r){Te(s,t,r),n=!0},p(t,r){const p={};r&2&&(p.queryResult=t[1]),s.$set(p)},i(t){n||($(s.$$.fragment,t),n=!0)},o(t){X(s.$$.fragment,t),n=!1},d(t){Ce(s,t)}}}function ms(_){let s,n,t,r,p,m,c,w,y="<small>Portfolio case study · mock company, real commodity prices</small>",K,O,Se=`A supply chain planning system for a fictional plant that makes whey protein by
fermentation. It runs on an ERP, a planning engine I wrote, and this dashboard.`,ye,T,M,D,L,N,I,_e,H,A,S,Y='<a href="#planning-process">Planning process</a>',re,F,E='<thead class="markdown"><tr class="markdown"><th class="markdown">Step</th> <th class="markdown">What it covers</th> <th class="markdown">Key metrics</th></tr></thead> <tbody class="markdown"><tr class="markdown"><td class="markdown">1. <a href="/supply-chain-planning/demand" class="markdown">Demand planning</a></td> <td class="markdown">Demand plan, sales pipeline, forecast accuracy</td> <td class="markdown">Forecast accuracy, bias</td></tr> <tr class="markdown"><td class="markdown">2. <a href="/supply-chain-planning/supply" class="markdown">Supply planning</a></td> <td class="markdown">S&amp;OP, master schedule, capacity, scenarios</td> <td class="markdown">Capacity utilization, ATP</td></tr> <tr class="markdown"><td class="markdown">3. <a href="/supply-chain-planning/production" class="markdown">Production planning</a></td> <td class="markdown">Batches, yield, downtime, schedule attainment</td> <td class="markdown">Schedule attainment, yield</td></tr> <tr class="markdown"><td class="markdown">4. <a href="/supply-chain-planning/materials" class="markdown">Materials &amp; suppliers</a></td> <td class="markdown">Reorder points, purchasing, supplier scorecards, price variance</td> <td class="markdown">Supplier OTIF, PPV</td></tr> <tr class="markdown"><td class="markdown">5. <a href="/supply-chain-planning/inventory" class="markdown">Inventory &amp; working capital</a></td> <td class="markdown">Inventory health, receivables, payables, cash-to-cash</td> <td class="markdown">Days of inventory, cash-to-cash</td></tr> <tr class="markdown"><td class="markdown">6. <a href="/supply-chain-planning/sop" class="markdown">S&amp;OP summary</a></td> <td class="markdown">KPIs vs targets and open exceptions</td> <td class="markdown">OTIF, gross margin</td></tr></tbody>',be,oe,gt='Process overview: <a href="/supply-chain-planning/process" class="markdown">Manufacturing process</a>.',De,J,kt='<a href="#system-architecture">System architecture</a>',Ue,ne,wt=`<li class="markdown"><strong class="markdown">Planning engine (Python):</strong> S&amp;OP, master schedule, MRP, capacity, purchasing and
sourcing, re-planned from the ERP&#39;s current stock and orders.</li> <li class="markdown"><strong class="markdown">ERP (Odoo):</strong> two SKUs, ten suppliers, five customers and four years of orders,
production, invoices and payments.</li> <li class="markdown"><strong class="markdown">Real-world disruptions:</strong> yield swings, late starts, a contaminated batch, a supplier
outage, a surprise customer launch, an annual shutdown.</li> <li class="markdown"><strong class="markdown">Dashboard (Evidence):</strong> six sections, KPIs on top, detail one click below.</li>`,Be,Z,yt='<a href="#key-findings">Key findings</a>',ze,R,j,de,bt="Demand:",st,Le=_[2].launch_lead_weeks+"",Ge,at,le,vt="Demand planning",rt,P,fe,xt="Capacity:",ot,Re=_[2].peak_plan+"",Ke,nt,Ie=_[2].peak_weighted+"",Ne,lt,me,qt="Scenarios",mt,Q,he,Ct="Price variance:",ct,Ae=_[2].buying_var_usd+"",je,it,ce,Tt="Price variance",pt,V,ge,Et="SKU mix:",ut,Fe=_[2].ss_pooling_uplift+"",Qe,_t,ie,Mt="Inventory",Ve,ee,Ht='<a href="#data">Data</a>',We,pe,St='<li class="markdown"><strong class="markdown">Mock:</strong> the company, customers, suppliers, demand and shop-floor events.</li> <li class="markdown"><strong class="markdown">Real:</strong> commodity prices (FRED, EIA) and process parameters from published studies.</li> <li class="markdown">Every number traces to a cited, estimated or mock source. Commentary: <a href="/supply-chain-planning/analysis" class="markdown">Analysis notes</a>.</li>',Xe,W,dt,Pe=_[2].first_month+"",Ye,ft,$e=_[2].last_month+"",Je,ht,U,te=typeof h<"u"&&h.title&&h.hide_title!==!0&&ss();function Ut(e,a){return typeof h<"u"&&h.title?rs:as}let Oe=Ut()(_),se=typeof h=="object"&&os(),b=_[0]&&$t(_),v=_[1]&&Ot(_);return M=new et({props:{data:_[1],value:"months",title:"Months of history",fmt:"num0"}}),L=new et({props:{data:_[1],value:"revenue_ttm",title:"Revenue, last 12 months",fmt:"usd1m"}}),I=new et({props:{data:_[1],value:"batches",title:"Batches produced",fmt:"num0"}}),H=new et({props:{data:_[1],value:"opportunities",title:"CRM opportunities",fmt:"num0"}}),{c(){te&&te.c(),s=k(),Oe.c(),n=f("meta"),t=f("meta"),se&&se.c(),r=tt(),p=k(),b&&b.c(),m=k(),v&&v.c(),c=k(),w=f("div"),w.innerHTML=y,K=k(),O=f("p"),O.textContent=Se,ye=k(),T=f("div"),Me(M.$$.fragment),D=k(),Me(L.$$.fragment),N=k(),Me(I.$$.fragment),_e=k(),Me(H.$$.fragment),A=k(),S=f("h2"),S.innerHTML=Y,re=k(),F=f("table"),F.innerHTML=E,be=k(),oe=f("p"),oe.innerHTML=gt,De=k(),J=f("h2"),J.innerHTML=kt,Ue=k(),ne=f("ul"),ne.innerHTML=wt,Be=k(),Z=f("h2"),Z.innerHTML=yt,ze=k(),R=f("ul"),j=f("li"),de=f("strong"),de.textContent=bt,st=q(" the CRM showed a customer launch "),Ge=q(Le),at=q(" weeks before the orders came. "),le=f("a"),le.textContent=vt,rt=k(),P=f("li"),fe=f("strong"),fe.textContent=xt,ot=q(" the 2027 plan peaks at "),Ke=q(Re),nt=q(" of fermenter capacity; the weighted pipeline pushes it to "),Ne=q(Ie),lt=q(". "),me=f("a"),me.textContent=qt,mt=k(),Q=f("li"),he=f("strong"),he.textContent=Ct,ct=q(" nearly all of it is the corn market; buying added "),je=q(Ae),it=q(". "),ce=f("a"),ce.textContent=Tt,pt=k(),V=f("li"),ge=f("strong"),ge.textContent=Et,ut=q(" splitting the powder into two SKUs took "),Qe=q(Fe),_t=q(" more safety stock to hold service. "),ie=f("a"),ie.textContent=Mt,Ve=k(),ee=f("h2"),ee.innerHTML=Ht,We=k(),pe=f("ul"),pe.innerHTML=St,Xe=k(),W=f("small"),dt=q("Data from "),Ye=q(Pe),ft=q(" to "),Je=q($e),ht=q(`.
Code and sources: github.com/ariel-salvador/supply-chain-planning.`),this.h()},l(e){te&&te.l(e),s=g(e);const a=zt("svelte-2igo1p",document.head);Oe.l(a),n=d(a,"META",{name:!0,content:!0}),t=d(a,"META",{name:!0,content:!0}),se&&se.l(a),r=tt(),a.forEach(o),p=g(e),b&&b.l(e),m=g(e),v&&v.l(e),c=g(e),w=d(e,"DIV",{"data-svelte-h":!0}),C(w)!=="svelte-vo3ggx"&&(w.innerHTML=y),K=g(e),O=d(e,"P",{class:!0,"data-svelte-h":!0}),C(O)!=="svelte-9r6k2n"&&(O.textContent=Se),ye=g(e),T=d(e,"DIV",{class:!0});var B=ue(T);Ee(M.$$.fragment,B),D=g(B),Ee(L.$$.fragment,B),N=g(B),Ee(I.$$.fragment,B),_e=g(B),Ee(H.$$.fragment,B),B.forEach(o),A=g(e),S=d(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(S)!=="svelte-1ac4vu8"&&(S.innerHTML=Y),re=g(e),F=d(e,"TABLE",{class:!0,"data-svelte-h":!0}),C(F)!=="svelte-z41aa0"&&(F.innerHTML=E),be=g(e),oe=d(e,"P",{class:!0,"data-svelte-h":!0}),C(oe)!=="svelte-13vvnm8"&&(oe.innerHTML=gt),De=g(e),J=d(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(J)!=="svelte-1g5sco2"&&(J.innerHTML=kt),Ue=g(e),ne=d(e,"UL",{class:!0,"data-svelte-h":!0}),C(ne)!=="svelte-fyugh8"&&(ne.innerHTML=wt),Be=g(e),Z=d(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(Z)!=="svelte-47cekx"&&(Z.innerHTML=yt),ze=g(e),R=d(e,"UL",{class:!0});var z=ue(R);j=d(z,"LI",{class:!0});var ae=ue(j);de=d(ae,"STRONG",{class:!0,"data-svelte-h":!0}),C(de)!=="svelte-u6k0or"&&(de.textContent=bt),st=x(ae," the CRM showed a customer launch "),Ge=x(ae,Le),at=x(ae," weeks before the orders came. "),le=d(ae,"A",{href:!0,class:!0,"data-svelte-h":!0}),C(le)!=="svelte-s9po3o"&&(le.textContent=vt),ae.forEach(o),rt=g(z),P=d(z,"LI",{class:!0});var G=ue(P);fe=d(G,"STRONG",{class:!0,"data-svelte-h":!0}),C(fe)!=="svelte-1bz0dfu"&&(fe.textContent=xt),ot=x(G," the 2027 plan peaks at "),Ke=x(G,Re),nt=x(G," of fermenter capacity; the weighted pipeline pushes it to "),Ne=x(G,Ie),lt=x(G,". "),me=d(G,"A",{href:!0,class:!0,"data-svelte-h":!0}),C(me)!=="svelte-1xpehx"&&(me.textContent=qt),G.forEach(o),mt=g(z),Q=d(z,"LI",{class:!0});var ve=ue(Q);he=d(ve,"STRONG",{class:!0,"data-svelte-h":!0}),C(he)!=="svelte-bgv2y"&&(he.textContent=Ct),ct=x(ve," nearly all of it is the corn market; buying added "),je=x(ve,Ae),it=x(ve,". "),ce=d(ve,"A",{href:!0,class:!0,"data-svelte-h":!0}),C(ce)!=="svelte-uofnz9"&&(ce.textContent=Tt),ve.forEach(o),pt=g(z),V=d(z,"LI",{class:!0});var xe=ue(V);ge=d(xe,"STRONG",{class:!0,"data-svelte-h":!0}),C(ge)!=="svelte-8u2rpz"&&(ge.textContent=Et),ut=x(xe," splitting the powder into two SKUs took "),Qe=x(xe,Fe),_t=x(xe," more safety stock to hold service. "),ie=d(xe,"A",{href:!0,class:!0,"data-svelte-h":!0}),C(ie)!=="svelte-hol3vp"&&(ie.textContent=Mt),xe.forEach(o),z.forEach(o),Ve=g(e),ee=d(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(ee)!=="svelte-1ouuc1c"&&(ee.innerHTML=Ht),We=g(e),pe=d(e,"UL",{class:!0,"data-svelte-h":!0}),C(pe)!=="svelte-1gk9dip"&&(pe.innerHTML=St),Xe=g(e),W=d(e,"SMALL",{});var qe=ue(W);dt=x(qe,"Data from "),Ye=x(qe,Pe),ft=x(qe," to "),Je=x(qe,$e),ht=x(qe,`.
Code and sources: github.com/ariel-salvador/supply-chain-planning.`),qe.forEach(o),this.h()},h(){l(n,"name","twitter:card"),l(n,"content","summary_large_image"),l(t,"name","twitter:site"),l(t,"content","@evidence_dev"),l(O,"class","markdown"),l(T,"class","grid grid-cols-2 lg:grid-cols-4"),l(S,"class","markdown"),l(S,"id","planning-process"),l(F,"class","markdown"),l(oe,"class","markdown"),l(J,"class","markdown"),l(J,"id","system-architecture"),l(ne,"class","markdown"),l(Z,"class","markdown"),l(Z,"id","key-findings"),l(de,"class","markdown"),l(le,"href","/supply-chain-planning/demand"),l(le,"class","markdown"),l(j,"class","markdown"),l(fe,"class","markdown"),l(me,"href","/supply-chain-planning/supply/scenarios"),l(me,"class","markdown"),l(P,"class","markdown"),l(he,"class","markdown"),l(ce,"href","/supply-chain-planning/materials/price-variance"),l(ce,"class","markdown"),l(Q,"class","markdown"),l(ge,"class","markdown"),l(ie,"href","/supply-chain-planning/inventory"),l(ie,"class","markdown"),l(V,"class","markdown"),l(R,"class","markdown"),l(ee,"class","markdown"),l(ee,"id","data"),l(pe,"class","markdown")},m(e,a){te&&te.m(e,a),i(e,s,a),Oe.m(document.head,null),u(document.head,n),u(document.head,t),se&&se.m(document.head,null),u(document.head,r),i(e,p,a),b&&b.m(e,a),i(e,m,a),v&&v.m(e,a),i(e,c,a),i(e,w,a),i(e,K,a),i(e,O,a),i(e,ye,a),i(e,T,a),Te(M,T,null),u(T,D),Te(L,T,null),u(T,N),Te(I,T,null),u(T,_e),Te(H,T,null),i(e,A,a),i(e,S,a),i(e,re,a),i(e,F,a),i(e,be,a),i(e,oe,a),i(e,De,a),i(e,J,a),i(e,Ue,a),i(e,ne,a),i(e,Be,a),i(e,Z,a),i(e,ze,a),i(e,R,a),u(R,j),u(j,de),u(j,st),u(j,Ge),u(j,at),u(j,le),u(R,rt),u(R,P),u(P,fe),u(P,ot),u(P,Ke),u(P,nt),u(P,Ne),u(P,lt),u(P,me),u(R,mt),u(R,Q),u(Q,he),u(Q,ct),u(Q,je),u(Q,it),u(Q,ce),u(R,pt),u(R,V),u(V,ge),u(V,ut),u(V,Qe),u(V,_t),u(V,ie),i(e,Ve,a),i(e,ee,a),i(e,We,a),i(e,pe,a),i(e,Xe,a),i(e,W,a),u(W,dt),u(W,Ye),u(W,ft),u(W,Je),u(W,ht),U=!0},p(e,[a]){typeof h<"u"&&h.title&&h.hide_title!==!0&&te.p(e,a),Oe.p(e,a),typeof h=="object"&&se.p(e,a),e[0]?b?(b.p(e,a),a&1&&$(b,1)):(b=$t(e),b.c(),$(b,1),b.m(m.parentNode,m)):b&&(It(),X(b,1,1,()=>{b=null}),Rt()),e[1]?v?(v.p(e,a),a&2&&$(v,1)):(v=Ot(e),v.c(),$(v,1),v.m(c.parentNode,c)):v&&(It(),X(v,1,1,()=>{v=null}),Rt());const B={};a&2&&(B.data=e[1]),M.$set(B);const z={};a&2&&(z.data=e[1]),L.$set(z);const ae={};a&2&&(ae.data=e[1]),I.$set(ae);const G={};a&2&&(G.data=e[1]),H.$set(G),(!U||a&4)&&Le!==(Le=e[2].launch_lead_weeks+"")&&ke(Ge,Le),(!U||a&4)&&Re!==(Re=e[2].peak_plan+"")&&ke(Ke,Re),(!U||a&4)&&Ie!==(Ie=e[2].peak_weighted+"")&&ke(Ne,Ie),(!U||a&4)&&Ae!==(Ae=e[2].buying_var_usd+"")&&ke(je,Ae),(!U||a&4)&&Fe!==(Fe=e[2].ss_pooling_uplift+"")&&ke(Qe,Fe),(!U||a&4)&&Pe!==(Pe=e[2].first_month+"")&&ke(Ye,Pe),(!U||a&4)&&$e!==($e=e[2].last_month+"")&&ke(Je,$e)},i(e){U||($(b),$(v),$(M.$$.fragment,e),$(L.$$.fragment,e),$(I.$$.fragment,e),$(H.$$.fragment,e),U=!0)},o(e){X(b),X(v),X(M.$$.fragment,e),X(L.$$.fragment,e),X(I.$$.fragment,e),X(H.$$.fragment,e),U=!1},d(e){e&&(o(s),o(p),o(m),o(c),o(w),o(K),o(O),o(ye),o(T),o(A),o(S),o(re),o(F),o(be),o(oe),o(De),o(J),o(Ue),o(ne),o(Be),o(Z),o(ze),o(R),o(Ve),o(ee),o(We),o(pe),o(Xe),o(W)),te&&te.d(e),Oe.d(e),o(n),o(t),se&&se.d(e),o(r),b&&b.d(e),v&&v.d(e),Ce(M),Ce(L),Ce(I),Ce(H)}}}const h={title:"End-to-end supply chain planning"};function cs(_,s,n){let t,r,p,m,c;Lt(_,ts,E=>n(15,m=E)),Lt(_,Pt,E=>n(21,c=E));let{data:w}=s,{data:y={},customFormattingSettings:K,__db:O,inputs:Se}=w;Gt(Pt,c="6666cd76f96956469e7be39d750cc7d9",c);let ye=Wt(Zt(Se));Kt(ye.subscribe(E=>Se=E)),Nt(Jt,{getCustomFormats:()=>K.customFormats||[]});const T=(E,be)=>es(O.query,E,{query_name:be});Xt(T),m.params,jt(()=>!0);let M={initialData:void 0,initialError:void 0},D=Ze`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
-- the text never drifts from the charts. Same definitions as each section's tiles.
with sop12 as (select * from pps.sop_monthly order by month desc limit 12),
dm12 as (select * from pps.demand_monthly order by month desc limit 12),
ferm12 as (
    select * from pps.production_batches
    where step = 'Fermentation'
      and date_start > (select max(date_start) from pps.production_batches) - interval 12 month
),
prod12 as (
    select * from pps.production_monthly
    where month > (select max(month) from pps.production_monthly) - interval 12 month
),
cust as (
    select customer, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy
    from pps.demand_customer_monthly
    where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
    group by 1
),
launch as (
    select max(deal_won) as won,
           min(week) filter (where week > deal_won and ordered_kg > plan_kg * 1.2) as surge
    from pps.launch_weekly
),
scen as (
    select scenario_no, max(utilization) as peak from pps.plan_scenarios
    where year(month) = (select max(year(month)) from pps.plan_scenarios) group by 1
),
lines12 as (
    select * from pps.purchase_lines
    where date_order > (select max(date_order) from pps.purchase_lines) - interval 12 month
),
latest as (select * from pps.sop_monthly order by month desc limit 1),
fc12 as (
    select d.month, d.ordered_kg as a, d.forecast_kg as plan, b.stat_forecast_kg as stat
    from pps.demand_monthly d join pps.forecast_backtest b on b.month = d.month and b.lag = 1
    where d.month > (select max(month) from pps.demand_monthly) - interval 12 month
),
oee12 as (select * from pps.oee_base where d > (select max(d) from pps.oee_base where produced > 0) - interval 12 month),
mm4 as (select * from pps.margin_mix where quarter > (select max(quarter) from pps.margin_mix) - interval 12 month),
ma4 as (select * from pps.margin_actual where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month),
qa12 as (select * from pps.qa_release where date_finished > (select max(date_finished) from pps.qa_release) - interval 12 month),
sku12 as (select * from pps.demand_sku_monthly where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month),
t as (select * from pps.targets)
select
    (select otif_ttm from pps.kpis)                                              as otif,
    (select target from t where kpi = 'otif')                                     as otif_target,
    1 - (select sum(cogs_usd) / sum(revenue_usd) from sop12)                      as gross_margin,
    (select target from t where kpi = 'gross_margin')                             as gross_margin_target,
    (select sum(batches_started) / sum(capacity_batches) from prod12)             as utilization,
    1 - (select sum(abs_error_kg) / sum(ordered_kg) from sop12)                   as forecast_accuracy,
    (select sum(forecast_kg - ordered_kg) / sum(ordered_kg) from dm12)            as bias,
    (select lower(customer) from cust order by accuracy limit 1)                         as least_accurate_customer,
    (select date_diff('week', won, surge) from launch)                            as launch_lead_weeks,
    (select peak from scen where scenario_no = (select min(scenario_no) from scen)) as peak_plan,
    (select peak from scen where scenario_no = (select min(scenario_no) + 1 from scen)) as peak_weighted,
    (select count(*) from pps.plan_rccp where version = 'plan' and overloaded)    as weeks_over_capacity,
    (select count(*) filter (where on_plan) / count(*) from ferm12)               as attainment,
    (select target from t where kpi = 'schedule_attainment')                      as attainment_target,
    (select sum(lost_usd) from ferm12)                                            as yield_loss_usd,
    (select lower(late_reason) from ferm12 where late_reason <> ''
      group by 1 order by count(*) desc, 1 limit 1)                               as top_late_reason,
    (select replace(lower(issue), 'ph ', 'pH ') from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
    (select 1 - sum(actual_cogs_usd) / sum(revenue_usd) from ma4)                  as gm_actual,
    (select avg(right_first_time::int) from qa12)                                  as right_first_time,
    (select count(*) filter (where not right_first_time) from qa12)                as qa_retests,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = '25 kg bag') as acc_bag,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = 'Bulk bag')  as acc_bulk,
    (select sku_safety_stock_kg / pooled_safety_stock_kg - 1 from pps.plan_meta)  as ss_pooling_uplift,
    (select month from latest)                                                    as as_of`,L=`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
-- the text never drifts from the charts. Same definitions as each section's tiles.
with sop12 as (select * from pps.sop_monthly order by month desc limit 12),
dm12 as (select * from pps.demand_monthly order by month desc limit 12),
ferm12 as (
    select * from pps.production_batches
    where step = 'Fermentation'
      and date_start > (select max(date_start) from pps.production_batches) - interval 12 month
),
prod12 as (
    select * from pps.production_monthly
    where month > (select max(month) from pps.production_monthly) - interval 12 month
),
cust as (
    select customer, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy
    from pps.demand_customer_monthly
    where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
    group by 1
),
launch as (
    select max(deal_won) as won,
           min(week) filter (where week > deal_won and ordered_kg > plan_kg * 1.2) as surge
    from pps.launch_weekly
),
scen as (
    select scenario_no, max(utilization) as peak from pps.plan_scenarios
    where year(month) = (select max(year(month)) from pps.plan_scenarios) group by 1
),
lines12 as (
    select * from pps.purchase_lines
    where date_order > (select max(date_order) from pps.purchase_lines) - interval 12 month
),
latest as (select * from pps.sop_monthly order by month desc limit 1),
fc12 as (
    select d.month, d.ordered_kg as a, d.forecast_kg as plan, b.stat_forecast_kg as stat
    from pps.demand_monthly d join pps.forecast_backtest b on b.month = d.month and b.lag = 1
    where d.month > (select max(month) from pps.demand_monthly) - interval 12 month
),
oee12 as (select * from pps.oee_base where d > (select max(d) from pps.oee_base where produced > 0) - interval 12 month),
mm4 as (select * from pps.margin_mix where quarter > (select max(quarter) from pps.margin_mix) - interval 12 month),
ma4 as (select * from pps.margin_actual where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month),
qa12 as (select * from pps.qa_release where date_finished > (select max(date_finished) from pps.qa_release) - interval 12 month),
sku12 as (select * from pps.demand_sku_monthly where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month),
t as (select * from pps.targets)
select
    (select otif_ttm from pps.kpis)                                              as otif,
    (select target from t where kpi = 'otif')                                     as otif_target,
    1 - (select sum(cogs_usd) / sum(revenue_usd) from sop12)                      as gross_margin,
    (select target from t where kpi = 'gross_margin')                             as gross_margin_target,
    (select sum(batches_started) / sum(capacity_batches) from prod12)             as utilization,
    1 - (select sum(abs_error_kg) / sum(ordered_kg) from sop12)                   as forecast_accuracy,
    (select sum(forecast_kg - ordered_kg) / sum(ordered_kg) from dm12)            as bias,
    (select lower(customer) from cust order by accuracy limit 1)                         as least_accurate_customer,
    (select date_diff('week', won, surge) from launch)                            as launch_lead_weeks,
    (select peak from scen where scenario_no = (select min(scenario_no) from scen)) as peak_plan,
    (select peak from scen where scenario_no = (select min(scenario_no) + 1 from scen)) as peak_weighted,
    (select count(*) from pps.plan_rccp where version = 'plan' and overloaded)    as weeks_over_capacity,
    (select count(*) filter (where on_plan) / count(*) from ferm12)               as attainment,
    (select target from t where kpi = 'schedule_attainment')                      as attainment_target,
    (select sum(lost_usd) from ferm12)                                            as yield_loss_usd,
    (select lower(late_reason) from ferm12 where late_reason <> ''
      group by 1 order by count(*) desc, 1 limit 1)                               as top_late_reason,
    (select replace(lower(issue), 'ph ', 'pH ') from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
    (select 1 - sum(actual_cogs_usd) / sum(revenue_usd) from ma4)                  as gm_actual,
    (select avg(right_first_time::int) from qa12)                                  as right_first_time,
    (select count(*) filter (where not right_first_time) from qa12)                as qa_retests,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = '25 kg bag') as acc_bag,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = 'Bulk bag')  as acc_bulk,
    (select sku_safety_stock_kg / pooled_safety_stock_kg - 1 from pps.plan_meta)  as ss_pooling_uplift,
    (select month from latest)                                                    as as_of`;y.findings_data&&(y.findings_data instanceof Error?M.initialError=y.findings_data:M.initialData=y.findings_data,y.findings_columns&&(M.knownColumns=y.findings_columns));let N,I=!1;const _e=At.createReactive({callback:E=>{n(0,N=E)},execFn:T},{id:"findings",...M});_e(L,{noResolve:D,...M}),globalThis[Symbol.for("findings")]={get value(){return N}};let H={initialData:void 0,initialError:void 0},A=Ze`select
    (select count(*) from pps.sop_monthly)                                          as months,
    (select min(month) from pps.sop_monthly)                                        as first_month,
    (select max(month) from pps.sop_monthly)                                        as last_month,
    (select revenue_ttm_usd from pps.kpis)                                          as revenue_ttm,
    (select count(*) from pps.production_batches where step = 'Fermentation')       as batches,
    (select count(*) from pps.pipeline)                                             as opportunities,
    (select count(*) from pps.purchase_lines)                                       as po_lines`,S=`select
    (select count(*) from pps.sop_monthly)                                          as months,
    (select min(month) from pps.sop_monthly)                                        as first_month,
    (select max(month) from pps.sop_monthly)                                        as last_month,
    (select revenue_ttm_usd from pps.kpis)                                          as revenue_ttm,
    (select count(*) from pps.production_batches where step = 'Fermentation')       as batches,
    (select count(*) from pps.pipeline)                                             as opportunities,
    (select count(*) from pps.purchase_lines)                                       as po_lines`;y.facts_data&&(y.facts_data instanceof Error?H.initialError=y.facts_data:H.initialData=y.facts_data,y.facts_columns&&(H.knownColumns=y.facts_columns));let Y,re=!1;const F=At.createReactive({callback:E=>{n(1,Y=E)},execFn:T},{id:"facts",...H});return F(S,{noResolve:A,...H}),globalThis[Symbol.for("facts")]={get value(){return Y}},_.$$set=E=>{"data"in E&&n(3,w=E.data)},_.$$.update=()=>{_.$$.dirty&8&&n(4,{data:y={},customFormattingSettings:K,__db:O}=w,y),_.$$.dirty&16&&Yt.set(Object.keys(y).length>0),_.$$.dirty&32768&&m.params,_.$$.dirty&480&&(D||!I?D||(_e(L,{noResolve:D,...M}),n(8,I=!0)):_e(L,{noResolve:D})),_.$$.dirty&7680&&(A||!re?A||(F(S,{noResolve:A,...H}),n(12,re=!0)):F(S,{noResolve:A})),_.$$.dirty&1&&n(13,t=(N==null?void 0:N[0])??{}),_.$$.dirty&2&&n(14,r=(Y==null?void 0:Y[0])??{}),_.$$.dirty&24576&&n(2,p={first_month:we(r.first_month,"mmmm yyyy"),last_month:we(r.last_month,"mmmm yyyy"),launch_lead_weeks:we(t.launch_lead_weeks,"num0"),peak_plan:we(t.peak_plan,"pct0"),peak_weighted:we(t.peak_weighted,"pct0"),buying_var_usd:we(t.buying_var_usd,"usd1k"),ss_pooling_uplift:we(t.ss_pooling_uplift,"pct0")})},n(6,D=Ze`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
-- the text never drifts from the charts. Same definitions as each section's tiles.
with sop12 as (select * from pps.sop_monthly order by month desc limit 12),
dm12 as (select * from pps.demand_monthly order by month desc limit 12),
ferm12 as (
    select * from pps.production_batches
    where step = 'Fermentation'
      and date_start > (select max(date_start) from pps.production_batches) - interval 12 month
),
prod12 as (
    select * from pps.production_monthly
    where month > (select max(month) from pps.production_monthly) - interval 12 month
),
cust as (
    select customer, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy
    from pps.demand_customer_monthly
    where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
    group by 1
),
launch as (
    select max(deal_won) as won,
           min(week) filter (where week > deal_won and ordered_kg > plan_kg * 1.2) as surge
    from pps.launch_weekly
),
scen as (
    select scenario_no, max(utilization) as peak from pps.plan_scenarios
    where year(month) = (select max(year(month)) from pps.plan_scenarios) group by 1
),
lines12 as (
    select * from pps.purchase_lines
    where date_order > (select max(date_order) from pps.purchase_lines) - interval 12 month
),
latest as (select * from pps.sop_monthly order by month desc limit 1),
fc12 as (
    select d.month, d.ordered_kg as a, d.forecast_kg as plan, b.stat_forecast_kg as stat
    from pps.demand_monthly d join pps.forecast_backtest b on b.month = d.month and b.lag = 1
    where d.month > (select max(month) from pps.demand_monthly) - interval 12 month
),
oee12 as (select * from pps.oee_base where d > (select max(d) from pps.oee_base where produced > 0) - interval 12 month),
mm4 as (select * from pps.margin_mix where quarter > (select max(quarter) from pps.margin_mix) - interval 12 month),
ma4 as (select * from pps.margin_actual where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month),
qa12 as (select * from pps.qa_release where date_finished > (select max(date_finished) from pps.qa_release) - interval 12 month),
sku12 as (select * from pps.demand_sku_monthly where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month),
t as (select * from pps.targets)
select
    (select otif_ttm from pps.kpis)                                              as otif,
    (select target from t where kpi = 'otif')                                     as otif_target,
    1 - (select sum(cogs_usd) / sum(revenue_usd) from sop12)                      as gross_margin,
    (select target from t where kpi = 'gross_margin')                             as gross_margin_target,
    (select sum(batches_started) / sum(capacity_batches) from prod12)             as utilization,
    1 - (select sum(abs_error_kg) / sum(ordered_kg) from sop12)                   as forecast_accuracy,
    (select sum(forecast_kg - ordered_kg) / sum(ordered_kg) from dm12)            as bias,
    (select lower(customer) from cust order by accuracy limit 1)                         as least_accurate_customer,
    (select date_diff('week', won, surge) from launch)                            as launch_lead_weeks,
    (select peak from scen where scenario_no = (select min(scenario_no) from scen)) as peak_plan,
    (select peak from scen where scenario_no = (select min(scenario_no) + 1 from scen)) as peak_weighted,
    (select count(*) from pps.plan_rccp where version = 'plan' and overloaded)    as weeks_over_capacity,
    (select count(*) filter (where on_plan) / count(*) from ferm12)               as attainment,
    (select target from t where kpi = 'schedule_attainment')                      as attainment_target,
    (select sum(lost_usd) from ferm12)                                            as yield_loss_usd,
    (select lower(late_reason) from ferm12 where late_reason <> ''
      group by 1 order by count(*) desc, 1 limit 1)                               as top_late_reason,
    (select replace(lower(issue), 'ph ', 'pH ') from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
    (select 1 - sum(actual_cogs_usd) / sum(revenue_usd) from ma4)                  as gm_actual,
    (select avg(right_first_time::int) from qa12)                                  as right_first_time,
    (select count(*) filter (where not right_first_time) from qa12)                as qa_retests,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = '25 kg bag') as acc_bag,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = 'Bulk bag')  as acc_bulk,
    (select sku_safety_stock_kg / pooled_safety_stock_kg - 1 from pps.plan_meta)  as ss_pooling_uplift,
    (select month from latest)                                                    as as_of`),n(7,L=`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
-- the text never drifts from the charts. Same definitions as each section's tiles.
with sop12 as (select * from pps.sop_monthly order by month desc limit 12),
dm12 as (select * from pps.demand_monthly order by month desc limit 12),
ferm12 as (
    select * from pps.production_batches
    where step = 'Fermentation'
      and date_start > (select max(date_start) from pps.production_batches) - interval 12 month
),
prod12 as (
    select * from pps.production_monthly
    where month > (select max(month) from pps.production_monthly) - interval 12 month
),
cust as (
    select customer, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy
    from pps.demand_customer_monthly
    where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
    group by 1
),
launch as (
    select max(deal_won) as won,
           min(week) filter (where week > deal_won and ordered_kg > plan_kg * 1.2) as surge
    from pps.launch_weekly
),
scen as (
    select scenario_no, max(utilization) as peak from pps.plan_scenarios
    where year(month) = (select max(year(month)) from pps.plan_scenarios) group by 1
),
lines12 as (
    select * from pps.purchase_lines
    where date_order > (select max(date_order) from pps.purchase_lines) - interval 12 month
),
latest as (select * from pps.sop_monthly order by month desc limit 1),
fc12 as (
    select d.month, d.ordered_kg as a, d.forecast_kg as plan, b.stat_forecast_kg as stat
    from pps.demand_monthly d join pps.forecast_backtest b on b.month = d.month and b.lag = 1
    where d.month > (select max(month) from pps.demand_monthly) - interval 12 month
),
oee12 as (select * from pps.oee_base where d > (select max(d) from pps.oee_base where produced > 0) - interval 12 month),
mm4 as (select * from pps.margin_mix where quarter > (select max(quarter) from pps.margin_mix) - interval 12 month),
ma4 as (select * from pps.margin_actual where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month),
qa12 as (select * from pps.qa_release where date_finished > (select max(date_finished) from pps.qa_release) - interval 12 month),
sku12 as (select * from pps.demand_sku_monthly where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month),
t as (select * from pps.targets)
select
    (select otif_ttm from pps.kpis)                                              as otif,
    (select target from t where kpi = 'otif')                                     as otif_target,
    1 - (select sum(cogs_usd) / sum(revenue_usd) from sop12)                      as gross_margin,
    (select target from t where kpi = 'gross_margin')                             as gross_margin_target,
    (select sum(batches_started) / sum(capacity_batches) from prod12)             as utilization,
    1 - (select sum(abs_error_kg) / sum(ordered_kg) from sop12)                   as forecast_accuracy,
    (select sum(forecast_kg - ordered_kg) / sum(ordered_kg) from dm12)            as bias,
    (select lower(customer) from cust order by accuracy limit 1)                         as least_accurate_customer,
    (select date_diff('week', won, surge) from launch)                            as launch_lead_weeks,
    (select peak from scen where scenario_no = (select min(scenario_no) from scen)) as peak_plan,
    (select peak from scen where scenario_no = (select min(scenario_no) + 1 from scen)) as peak_weighted,
    (select count(*) from pps.plan_rccp where version = 'plan' and overloaded)    as weeks_over_capacity,
    (select count(*) filter (where on_plan) / count(*) from ferm12)               as attainment,
    (select target from t where kpi = 'schedule_attainment')                      as attainment_target,
    (select sum(lost_usd) from ferm12)                                            as yield_loss_usd,
    (select lower(late_reason) from ferm12 where late_reason <> ''
      group by 1 order by count(*) desc, 1 limit 1)                               as top_late_reason,
    (select replace(lower(issue), 'ph ', 'pH ') from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
    (select 1 - sum(actual_cogs_usd) / sum(revenue_usd) from ma4)                  as gm_actual,
    (select avg(right_first_time::int) from qa12)                                  as right_first_time,
    (select count(*) filter (where not right_first_time) from qa12)                as qa_retests,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = '25 kg bag') as acc_bag,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = 'Bulk bag')  as acc_bulk,
    (select sku_safety_stock_kg / pooled_safety_stock_kg - 1 from pps.plan_meta)  as ss_pooling_uplift,
    (select month from latest)                                                    as as_of`),n(10,A=Ze`select
    (select count(*) from pps.sop_monthly)                                          as months,
    (select min(month) from pps.sop_monthly)                                        as first_month,
    (select max(month) from pps.sop_monthly)                                        as last_month,
    (select revenue_ttm_usd from pps.kpis)                                          as revenue_ttm,
    (select count(*) from pps.production_batches where step = 'Fermentation')       as batches,
    (select count(*) from pps.pipeline)                                             as opportunities,
    (select count(*) from pps.purchase_lines)                                       as po_lines`),n(11,S=`select
    (select count(*) from pps.sop_monthly)                                          as months,
    (select min(month) from pps.sop_monthly)                                        as first_month,
    (select max(month) from pps.sop_monthly)                                        as last_month,
    (select revenue_ttm_usd from pps.kpis)                                          as revenue_ttm,
    (select count(*) from pps.production_batches where step = 'Fermentation')       as batches,
    (select count(*) from pps.pipeline)                                             as opportunities,
    (select count(*) from pps.purchase_lines)                                       as po_lines`),[N,Y,p,w,y,M,D,L,I,H,A,S,re,t,r,m]}class ws extends Qt{constructor(s){super(),Vt(this,s,cs,ms,Bt,{data:3})}}export{ws as component};
