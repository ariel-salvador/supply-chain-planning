import{s as Ft,d as n,v as ye,i as m,a as d,b as c,c as g,h as Pt,e as _,f as Xe,g as T,j as fe,t as E,k as w,l as f,u as M,m as xt,n as $t,o as At,p as Ot,q as Dt,r as Ee}from"../chunks/scheduler.D28wGGrr.js";import{S as qt,i as Ut,d as be,t as W,a as O,c as Ct,m as xe,b as Ce,e as Te,g as Tt}from"../chunks/index.3rNMAWMp.js";import{e as zt,s as Gt,Q as Et,p as Kt,f as ve,a as Mt,r as Ht,b as Nt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.B0_CpCDL.js";import{w as Bt}from"../chunks/entry.Yhv4jCi6.js";import{h as je,p as Qt}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Vt}from"../chunks/stores.4kMAQklM.js";import{Q as Rt}from"../chunks/QueryViewer.Bjg_TZzg.js";import{B as We}from"../chunks/BigValue.t3U1DdF3.js";function jt(u){let s,o=h.title+"",t;return{c(){s=f("h1"),t=M(o),this.h()},l(r){s=_(r,"H1",{class:!0});var p=fe(s);t=E(p,o),p.forEach(n),this.h()},h(){c(s,"class","title")},m(r,p){m(r,s,p),d(s,t)},p:Ee,d(r){r&&n(s)}}}function Wt(u){return{c(){this.h()},l(s){this.h()},h(){document.title="Evidence"},m:Ee,p:Ee,d:Ee}}function Xt(u){let s,o,t,r,p;return document.title=s=h.title,{c(){o=w(),t=f("meta"),r=w(),p=f("meta"),this.h()},l(l){o=g(l),t=_(l,"META",{property:!0,content:!0}),r=g(l),p=_(l,"META",{name:!0,content:!0}),this.h()},h(){var l,i;c(t,"property","og:title"),c(t,"content",((l=h.og)==null?void 0:l.title)??h.title),c(p,"name","twitter:title"),c(p,"content",((i=h.og)==null?void 0:i.title)??h.title)},m(l,i){m(l,o,i),m(l,t,i),m(l,r,i),m(l,p,i)},p(l,i){i&0&&s!==(s=h.title)&&(document.title=s)},d(l){l&&(n(o),n(t),n(r),n(p))}}}function Yt(u){var p,l;let s,o,t=(h.description||((p=h.og)==null?void 0:p.description))&&Jt(),r=((l=h.og)==null?void 0:l.image)&&Zt();return{c(){t&&t.c(),s=w(),r&&r.c(),o=Xe()},l(i){t&&t.l(i),s=g(i),r&&r.l(i),o=Xe()},m(i,k){t&&t.m(i,k),m(i,s,k),r&&r.m(i,k),m(i,o,k)},p(i,k){var y,K;(h.description||(y=h.og)!=null&&y.description)&&t.p(i,k),(K=h.og)!=null&&K.image&&r.p(i,k)},d(i){i&&(n(s),n(o)),t&&t.d(i),r&&r.d(i)}}}function Jt(u){let s,o,t,r,p;return{c(){s=f("meta"),o=w(),t=f("meta"),r=w(),p=f("meta"),this.h()},l(l){s=_(l,"META",{name:!0,content:!0}),o=g(l),t=_(l,"META",{property:!0,content:!0}),r=g(l),p=_(l,"META",{name:!0,content:!0}),this.h()},h(){var l,i,k;c(s,"name","description"),c(s,"content",h.description??((l=h.og)==null?void 0:l.description)),c(t,"property","og:description"),c(t,"content",((i=h.og)==null?void 0:i.description)??h.description),c(p,"name","twitter:description"),c(p,"content",((k=h.og)==null?void 0:k.description)??h.description)},m(l,i){m(l,s,i),m(l,o,i),m(l,t,i),m(l,r,i),m(l,p,i)},p:Ee,d(l){l&&(n(s),n(o),n(t),n(r),n(p))}}}function Zt(u){let s,o,t;return{c(){s=f("meta"),o=w(),t=f("meta"),this.h()},l(r){s=_(r,"META",{property:!0,content:!0}),o=g(r),t=_(r,"META",{name:!0,content:!0}),this.h()},h(){var r,p;c(s,"property","og:image"),c(s,"content",Mt((r=h.og)==null?void 0:r.image)),c(t,"name","twitter:image"),c(t,"content",Mt((p=h.og)==null?void 0:p.image))},m(r,p){m(r,s,p),m(r,o,p),m(r,t,p)},p:Ee,d(r){r&&(n(s),n(o),n(t))}}}function Lt(u){let s,o;return s=new Rt({props:{queryID:"findings",queryResult:u[0]}}),{c(){Te(s.$$.fragment)},l(t){Ce(s.$$.fragment,t)},m(t,r){xe(s,t,r),o=!0},p(t,r){const p={};r&1&&(p.queryResult=t[0]),s.$set(p)},i(t){o||(O(s.$$.fragment,t),o=!0)},o(t){W(s.$$.fragment,t),o=!1},d(t){be(s,t)}}}function St(u){let s,o;return s=new Rt({props:{queryID:"facts",queryResult:u[1]}}),{c(){Te(s.$$.fragment)},l(t){Ce(s.$$.fragment,t)},m(t,r){xe(s,t,r),o=!0},p(t,r){const p={};r&2&&(p.queryResult=t[1]),s.$set(p)},i(t){o||(O(s.$$.fragment,t),o=!0)},o(t){W(s.$$.fragment,t),o=!1},d(t){be(s,t)}}}function es(u){let s,o,t,r,p,l,i,k,y="<small>Portfolio case study · mock company, real commodity prices</small>",K,D,Me=`A supply chain planning system for a fictional plant that makes whey protein by
fermentation. It runs on an ERP, a planning engine I wrote, and this dashboard.`,he,x,H,q,R,N,F,me,L,P,S,X='<a href="#planning-process">Planning process</a>',ae,$,C='<thead class="markdown"><tr class="markdown"><th class="markdown">Step</th> <th class="markdown">What it covers</th> <th class="markdown">Key metrics</th></tr></thead> <tbody class="markdown"><tr class="markdown"><td class="markdown">1. <a href="/supply-chain-planning/demand" class="markdown">Demand planning</a></td> <td class="markdown">Demand plan, sales pipeline, forecast accuracy</td> <td class="markdown">Forecast accuracy, bias</td></tr> <tr class="markdown"><td class="markdown">2. <a href="/supply-chain-planning/supply" class="markdown">Supply planning</a></td> <td class="markdown">S&amp;OP, master schedule, capacity, scenarios</td> <td class="markdown">Capacity utilization, ATP</td></tr> <tr class="markdown"><td class="markdown">3. <a href="/supply-chain-planning/production" class="markdown">Production planning</a></td> <td class="markdown">Batches, yield, downtime, schedule attainment</td> <td class="markdown">Schedule attainment, yield</td></tr> <tr class="markdown"><td class="markdown">4. <a href="/supply-chain-planning/materials" class="markdown">Materials &amp; suppliers</a></td> <td class="markdown">Reorder points, purchasing, supplier scorecards, price variance</td> <td class="markdown">Supplier OTIF, PPV</td></tr> <tr class="markdown"><td class="markdown">5. <a href="/supply-chain-planning/inventory" class="markdown">Inventory &amp; working capital</a></td> <td class="markdown">Inventory health, receivables, payables, cash-to-cash</td> <td class="markdown">Days of inventory, cash-to-cash</td></tr> <tr class="markdown"><td class="markdown">6. <a href="/supply-chain-planning/sop" class="markdown">S&amp;OP summary</a></td> <td class="markdown">KPIs vs targets and open exceptions</td> <td class="markdown">OTIF, gross margin</td></tr></tbody>',ge,re,mt='Process overview: <a href="/supply-chain-planning/process" class="markdown">Manufacturing process</a>.',$e,Y,pt='<a href="#system-architecture">System architecture</a>',Ae,oe,ut=`<li class="markdown"><strong class="markdown">Planning engine (Python):</strong> S&amp;OP, master schedule, MRP, capacity, purchasing and
sourcing, re-planned from the ERP&#39;s current stock and orders.</li> <li class="markdown"><strong class="markdown">ERP (Odoo):</strong> two SKUs, ten suppliers, five customers and four years of orders,
production, invoices and payments.</li> <li class="markdown"><strong class="markdown">Real-world disruptions:</strong> yield swings, late starts, a contaminated batch, a supplier
outage, a surprise customer launch, an annual shutdown.</li> <li class="markdown"><strong class="markdown">Dashboard (Evidence):</strong> six sections, KPIs on top, detail one click below.</li>`,Oe,J,dt='<a href="#key-findings">Key findings</a>',De,I,B,pe,_t="Demand:",Ye,He=u[2].launch_lead_weeks+"",qe,Je,ne,ft="Demand planning",Ze,A,ue,ht="Capacity:",et,Le=u[2].peak_plan+"",Ue,tt,Se=u[2].peak_weighted+"",ze,st,le,gt="Scenarios",at,Q,de,wt="Price variance:",rt,Re=u[2].buying_var_usd+"",Ge,ot,ce,kt="Price variance",nt,_e,yt='<strong class="markdown">SKU mix:</strong> the bulk-bag SKU needed about 30% more safety stock to hold service. <a href="/supply-chain-planning/inventory" class="markdown">Inventory</a>',Ke,Z,vt='<a href="#data">Data</a>',Ne,ie,bt='<li class="markdown"><strong class="markdown">Mock:</strong> the company, customers, suppliers, demand and shop-floor events.</li> <li class="markdown"><strong class="markdown">Real:</strong> commodity prices (FRED, EIA) and process parameters from published studies.</li> <li class="markdown">Every number traces to a cited, estimated or mock source. Commentary: <a href="/supply-chain-planning/analysis" class="markdown">Analysis notes</a>.</li>',Be,V,lt,Ie=u[2].first_month+"",Qe,ct,Fe=u[2].last_month+"",Ve,it,j,ee=typeof h<"u"&&h.title&&h.hide_title!==!0&&jt();function It(e,a){return typeof h<"u"&&h.title?Xt:Wt}let Pe=It()(u),te=typeof h=="object"&&Yt(),v=u[0]&&Lt(u),b=u[1]&&St(u);return H=new We({props:{data:u[1],value:"months",title:"Months of history",fmt:"num0"}}),R=new We({props:{data:u[1],value:"revenue_ttm",title:"Revenue, last 12 months",fmt:"usd1m"}}),F=new We({props:{data:u[1],value:"batches",title:"Batches produced",fmt:"num0"}}),L=new We({props:{data:u[1],value:"opportunities",title:"CRM opportunities",fmt:"num0"}}),{c(){ee&&ee.c(),s=w(),Pe.c(),o=f("meta"),t=f("meta"),te&&te.c(),r=Xe(),p=w(),v&&v.c(),l=w(),b&&b.c(),i=w(),k=f("div"),k.innerHTML=y,K=w(),D=f("p"),D.textContent=Me,he=w(),x=f("div"),Te(H.$$.fragment),q=w(),Te(R.$$.fragment),N=w(),Te(F.$$.fragment),me=w(),Te(L.$$.fragment),P=w(),S=f("h2"),S.innerHTML=X,ae=w(),$=f("table"),$.innerHTML=C,ge=w(),re=f("p"),re.innerHTML=mt,$e=w(),Y=f("h2"),Y.innerHTML=pt,Ae=w(),oe=f("ul"),oe.innerHTML=ut,Oe=w(),J=f("h2"),J.innerHTML=dt,De=w(),I=f("ul"),B=f("li"),pe=f("strong"),pe.textContent=_t,Ye=M(" the CRM showed a customer launch "),qe=M(He),Je=M(" weeks before the orders came. "),ne=f("a"),ne.textContent=ft,Ze=w(),A=f("li"),ue=f("strong"),ue.textContent=ht,et=M(" the 2027 plan peaks at "),Ue=M(Le),tt=M(" of fermenter capacity; the weighted pipeline pushes it to "),ze=M(Se),st=M(". "),le=f("a"),le.textContent=gt,at=w(),Q=f("li"),de=f("strong"),de.textContent=wt,rt=M(" nearly all of it is the corn market; buying added "),Ge=M(Re),ot=M(". "),ce=f("a"),ce.textContent=kt,nt=w(),_e=f("li"),_e.innerHTML=yt,Ke=w(),Z=f("h2"),Z.innerHTML=vt,Ne=w(),ie=f("ul"),ie.innerHTML=bt,Be=w(),V=f("small"),lt=M("Data from "),Qe=M(Ie),ct=M(" to "),Ve=M(Fe),it=M(`.
Code and sources: github.com/ariel-salvador/supply-chain-planning.`),this.h()},l(e){ee&&ee.l(e),s=g(e);const a=Pt("svelte-2igo1p",document.head);Pe.l(a),o=_(a,"META",{name:!0,content:!0}),t=_(a,"META",{name:!0,content:!0}),te&&te.l(a),r=Xe(),a.forEach(n),p=g(e),v&&v.l(e),l=g(e),b&&b.l(e),i=g(e),k=_(e,"DIV",{"data-svelte-h":!0}),T(k)!=="svelte-vo3ggx"&&(k.innerHTML=y),K=g(e),D=_(e,"P",{class:!0,"data-svelte-h":!0}),T(D)!=="svelte-9r6k2n"&&(D.textContent=Me),he=g(e),x=_(e,"DIV",{class:!0});var U=fe(x);Ce(H.$$.fragment,U),q=g(U),Ce(R.$$.fragment,U),N=g(U),Ce(F.$$.fragment,U),me=g(U),Ce(L.$$.fragment,U),U.forEach(n),P=g(e),S=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),T(S)!=="svelte-1ac4vu8"&&(S.innerHTML=X),ae=g(e),$=_(e,"TABLE",{class:!0,"data-svelte-h":!0}),T($)!=="svelte-z41aa0"&&($.innerHTML=C),ge=g(e),re=_(e,"P",{class:!0,"data-svelte-h":!0}),T(re)!=="svelte-13vvnm8"&&(re.innerHTML=mt),$e=g(e),Y=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),T(Y)!=="svelte-1g5sco2"&&(Y.innerHTML=pt),Ae=g(e),oe=_(e,"UL",{class:!0,"data-svelte-h":!0}),T(oe)!=="svelte-fyugh8"&&(oe.innerHTML=ut),Oe=g(e),J=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),T(J)!=="svelte-47cekx"&&(J.innerHTML=dt),De=g(e),I=_(e,"UL",{class:!0});var z=fe(I);B=_(z,"LI",{class:!0});var se=fe(B);pe=_(se,"STRONG",{class:!0,"data-svelte-h":!0}),T(pe)!=="svelte-u6k0or"&&(pe.textContent=_t),Ye=E(se," the CRM showed a customer launch "),qe=E(se,He),Je=E(se," weeks before the orders came. "),ne=_(se,"A",{href:!0,class:!0,"data-svelte-h":!0}),T(ne)!=="svelte-s9po3o"&&(ne.textContent=ft),se.forEach(n),Ze=g(z),A=_(z,"LI",{class:!0});var G=fe(A);ue=_(G,"STRONG",{class:!0,"data-svelte-h":!0}),T(ue)!=="svelte-1bz0dfu"&&(ue.textContent=ht),et=E(G," the 2027 plan peaks at "),Ue=E(G,Le),tt=E(G," of fermenter capacity; the weighted pipeline pushes it to "),ze=E(G,Se),st=E(G,". "),le=_(G,"A",{href:!0,class:!0,"data-svelte-h":!0}),T(le)!=="svelte-1xpehx"&&(le.textContent=gt),G.forEach(n),at=g(z),Q=_(z,"LI",{class:!0});var we=fe(Q);de=_(we,"STRONG",{class:!0,"data-svelte-h":!0}),T(de)!=="svelte-bgv2y"&&(de.textContent=wt),rt=E(we," nearly all of it is the corn market; buying added "),Ge=E(we,Re),ot=E(we,". "),ce=_(we,"A",{href:!0,class:!0,"data-svelte-h":!0}),T(ce)!=="svelte-uofnz9"&&(ce.textContent=kt),we.forEach(n),nt=g(z),_e=_(z,"LI",{class:!0,"data-svelte-h":!0}),T(_e)!=="svelte-xfc0y9"&&(_e.innerHTML=yt),z.forEach(n),Ke=g(e),Z=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),T(Z)!=="svelte-1ouuc1c"&&(Z.innerHTML=vt),Ne=g(e),ie=_(e,"UL",{class:!0,"data-svelte-h":!0}),T(ie)!=="svelte-1gk9dip"&&(ie.innerHTML=bt),Be=g(e),V=_(e,"SMALL",{});var ke=fe(V);lt=E(ke,"Data from "),Qe=E(ke,Ie),ct=E(ke," to "),Ve=E(ke,Fe),it=E(ke,`.
Code and sources: github.com/ariel-salvador/supply-chain-planning.`),ke.forEach(n),this.h()},h(){c(o,"name","twitter:card"),c(o,"content","summary_large_image"),c(t,"name","twitter:site"),c(t,"content","@evidence_dev"),c(D,"class","markdown"),c(x,"class","grid grid-cols-2 lg:grid-cols-4"),c(S,"class","markdown"),c(S,"id","planning-process"),c($,"class","markdown"),c(re,"class","markdown"),c(Y,"class","markdown"),c(Y,"id","system-architecture"),c(oe,"class","markdown"),c(J,"class","markdown"),c(J,"id","key-findings"),c(pe,"class","markdown"),c(ne,"href","/supply-chain-planning/demand"),c(ne,"class","markdown"),c(B,"class","markdown"),c(ue,"class","markdown"),c(le,"href","/supply-chain-planning/supply/scenarios"),c(le,"class","markdown"),c(A,"class","markdown"),c(de,"class","markdown"),c(ce,"href","/supply-chain-planning/materials/price-variance"),c(ce,"class","markdown"),c(Q,"class","markdown"),c(_e,"class","markdown"),c(I,"class","markdown"),c(Z,"class","markdown"),c(Z,"id","data"),c(ie,"class","markdown")},m(e,a){ee&&ee.m(e,a),m(e,s,a),Pe.m(document.head,null),d(document.head,o),d(document.head,t),te&&te.m(document.head,null),d(document.head,r),m(e,p,a),v&&v.m(e,a),m(e,l,a),b&&b.m(e,a),m(e,i,a),m(e,k,a),m(e,K,a),m(e,D,a),m(e,he,a),m(e,x,a),xe(H,x,null),d(x,q),xe(R,x,null),d(x,N),xe(F,x,null),d(x,me),xe(L,x,null),m(e,P,a),m(e,S,a),m(e,ae,a),m(e,$,a),m(e,ge,a),m(e,re,a),m(e,$e,a),m(e,Y,a),m(e,Ae,a),m(e,oe,a),m(e,Oe,a),m(e,J,a),m(e,De,a),m(e,I,a),d(I,B),d(B,pe),d(B,Ye),d(B,qe),d(B,Je),d(B,ne),d(I,Ze),d(I,A),d(A,ue),d(A,et),d(A,Ue),d(A,tt),d(A,ze),d(A,st),d(A,le),d(I,at),d(I,Q),d(Q,de),d(Q,rt),d(Q,Ge),d(Q,ot),d(Q,ce),d(I,nt),d(I,_e),m(e,Ke,a),m(e,Z,a),m(e,Ne,a),m(e,ie,a),m(e,Be,a),m(e,V,a),d(V,lt),d(V,Qe),d(V,ct),d(V,Ve),d(V,it),j=!0},p(e,[a]){typeof h<"u"&&h.title&&h.hide_title!==!0&&ee.p(e,a),Pe.p(e,a),typeof h=="object"&&te.p(e,a),e[0]?v?(v.p(e,a),a&1&&O(v,1)):(v=Lt(e),v.c(),O(v,1),v.m(l.parentNode,l)):v&&(Tt(),W(v,1,1,()=>{v=null}),Ct()),e[1]?b?(b.p(e,a),a&2&&O(b,1)):(b=St(e),b.c(),O(b,1),b.m(i.parentNode,i)):b&&(Tt(),W(b,1,1,()=>{b=null}),Ct());const U={};a&2&&(U.data=e[1]),H.$set(U);const z={};a&2&&(z.data=e[1]),R.$set(z);const se={};a&2&&(se.data=e[1]),F.$set(se);const G={};a&2&&(G.data=e[1]),L.$set(G),(!j||a&4)&&He!==(He=e[2].launch_lead_weeks+"")&&ye(qe,He),(!j||a&4)&&Le!==(Le=e[2].peak_plan+"")&&ye(Ue,Le),(!j||a&4)&&Se!==(Se=e[2].peak_weighted+"")&&ye(ze,Se),(!j||a&4)&&Re!==(Re=e[2].buying_var_usd+"")&&ye(Ge,Re),(!j||a&4)&&Ie!==(Ie=e[2].first_month+"")&&ye(Qe,Ie),(!j||a&4)&&Fe!==(Fe=e[2].last_month+"")&&ye(Ve,Fe)},i(e){j||(O(v),O(b),O(H.$$.fragment,e),O(R.$$.fragment,e),O(F.$$.fragment,e),O(L.$$.fragment,e),j=!0)},o(e){W(v),W(b),W(H.$$.fragment,e),W(R.$$.fragment,e),W(F.$$.fragment,e),W(L.$$.fragment,e),j=!1},d(e){e&&(n(s),n(p),n(l),n(i),n(k),n(K),n(D),n(he),n(x),n(P),n(S),n(ae),n($),n(ge),n(re),n($e),n(Y),n(Ae),n(oe),n(Oe),n(J),n(De),n(I),n(Ke),n(Z),n(Ne),n(ie),n(Be),n(V)),ee&&ee.d(e),Pe.d(e),n(o),n(t),te&&te.d(e),n(r),v&&v.d(e),b&&b.d(e),be(H),be(R),be(F),be(L)}}}const h={title:"End-to-end supply chain planning"};function ts(u,s,o){let t,r,p,l,i;xt(u,Vt,C=>o(15,l=C)),xt(u,Ht,C=>o(21,i=C));let{data:k}=s,{data:y={},customFormattingSettings:K,__db:D,inputs:Me}=k;$t(Ht,i="6666cd76f96956469e7be39d750cc7d9",i);let he=zt(Bt(Me));At(he.subscribe(C=>Me=C)),Ot(Nt,{getCustomFormats:()=>K.customFormats||[]});const x=(C,ge)=>Qt(D.query,C,{query_name:ge});Gt(x),l.params,Dt(()=>!0);let H={initialData:void 0,initialError:void 0},q=je`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select lower(issue) from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    (select month from latest)                                                    as as_of`,R=`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select lower(issue) from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    (select month from latest)                                                    as as_of`;y.findings_data&&(y.findings_data instanceof Error?H.initialError=y.findings_data:H.initialData=y.findings_data,y.findings_columns&&(H.knownColumns=y.findings_columns));let N,F=!1;const me=Et.createReactive({callback:C=>{o(0,N=C)},execFn:x},{id:"findings",...H});me(R,{noResolve:q,...H}),globalThis[Symbol.for("findings")]={get value(){return N}};let L={initialData:void 0,initialError:void 0},P=je`select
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
    (select count(*) from pps.purchase_lines)                                       as po_lines`;y.facts_data&&(y.facts_data instanceof Error?L.initialError=y.facts_data:L.initialData=y.facts_data,y.facts_columns&&(L.knownColumns=y.facts_columns));let X,ae=!1;const $=Et.createReactive({callback:C=>{o(1,X=C)},execFn:x},{id:"facts",...L});return $(S,{noResolve:P,...L}),globalThis[Symbol.for("facts")]={get value(){return X}},u.$$set=C=>{"data"in C&&o(3,k=C.data)},u.$$.update=()=>{u.$$.dirty&8&&o(4,{data:y={},customFormattingSettings:K,__db:D}=k,y),u.$$.dirty&16&&Kt.set(Object.keys(y).length>0),u.$$.dirty&32768&&l.params,u.$$.dirty&480&&(q||!F?q||(me(R,{noResolve:q,...H}),o(8,F=!0)):me(R,{noResolve:q})),u.$$.dirty&7680&&(P||!ae?P||($(S,{noResolve:P,...L}),o(12,ae=!0)):$(S,{noResolve:P})),u.$$.dirty&1&&o(13,t=(N==null?void 0:N[0])??{}),u.$$.dirty&2&&o(14,r=(X==null?void 0:X[0])??{}),u.$$.dirty&24576&&o(2,p={first_month:ve(r.first_month,"mmmm yyyy"),last_month:ve(r.last_month,"mmmm yyyy"),launch_lead_weeks:ve(t.launch_lead_weeks,"num0"),peak_plan:ve(t.peak_plan,"pct0"),peak_weighted:ve(t.peak_weighted,"pct0"),buying_var_usd:ve(t.buying_var_usd,"usd1k")})},o(6,q=je`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select lower(issue) from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    (select month from latest)                                                    as as_of`),o(7,R=`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select lower(issue) from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    (select month from latest)                                                    as as_of`),o(10,P=je`select
    (select count(*) from pps.sop_monthly)                                          as months,
    (select min(month) from pps.sop_monthly)                                        as first_month,
    (select max(month) from pps.sop_monthly)                                        as last_month,
    (select revenue_ttm_usd from pps.kpis)                                          as revenue_ttm,
    (select count(*) from pps.production_batches where step = 'Fermentation')       as batches,
    (select count(*) from pps.pipeline)                                             as opportunities,
    (select count(*) from pps.purchase_lines)                                       as po_lines`),o(11,S=`select
    (select count(*) from pps.sop_monthly)                                          as months,
    (select min(month) from pps.sop_monthly)                                        as first_month,
    (select max(month) from pps.sop_monthly)                                        as last_month,
    (select revenue_ttm_usd from pps.kpis)                                          as revenue_ttm,
    (select count(*) from pps.production_batches where step = 'Fermentation')       as batches,
    (select count(*) from pps.pipeline)                                             as opportunities,
    (select count(*) from pps.purchase_lines)                                       as po_lines`),[N,X,p,k,y,H,q,R,F,L,P,S,ae,t,r,l]}class ps extends qt{constructor(s){super(),Ut(this,s,ts,es,Ft,{data:3})}}export{ps as component};
