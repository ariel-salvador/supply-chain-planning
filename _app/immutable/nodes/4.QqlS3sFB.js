import{s as It,d as n,v as ye,i,a as d,b as m,c as g,h as Ft,e as _,f as Xe,g as T,j as fe,t as E,k,l as f,u as M,m as xt,n as Pt,o as $t,p as At,q as Ot,r as Ee}from"../chunks/scheduler.D28wGGrr.js";import{S as Dt,i as Ut,d as ve,t as W,a as A,c as Ct,m as xe,b as Ce,e as Te,g as Tt}from"../chunks/index.3rNMAWMp.js";import{e as zt,s as Bt,Q as Et,p as Gt,f as be,a as Mt,r as Ht,b as jt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CutyXMmq.js";import{w as Kt}from"../chunks/entry.gGiMWCg9.js";import{h as Ve,p as Nt}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Qt}from"../chunks/stores.D9Z8TF-f.js";import{Q as Rt}from"../chunks/QueryViewer.CeS_rhlA.js";import{B as We}from"../chunks/BigValue.CBt0evcg.js";function Vt(u){let s,o=h.title+"",t;return{c(){s=f("h1"),t=M(o),this.h()},l(r){s=_(r,"H1",{class:!0});var p=fe(s);t=E(p,o),p.forEach(n),this.h()},h(){m(s,"class","title")},m(r,p){i(r,s,p),d(s,t)},p:Ee,d(r){r&&n(s)}}}function Wt(u){return{c(){this.h()},l(s){this.h()},h(){document.title="Evidence"},m:Ee,p:Ee,d:Ee}}function Xt(u){let s,o,t,r,p;return document.title=s=h.title,{c(){o=k(),t=f("meta"),r=k(),p=f("meta"),this.h()},l(l){o=g(l),t=_(l,"META",{property:!0,content:!0}),r=g(l),p=_(l,"META",{name:!0,content:!0}),this.h()},h(){var l,c;m(t,"property","og:title"),m(t,"content",((l=h.og)==null?void 0:l.title)??h.title),m(p,"name","twitter:title"),m(p,"content",((c=h.og)==null?void 0:c.title)??h.title)},m(l,c){i(l,o,c),i(l,t,c),i(l,r,c),i(l,p,c)},p(l,c){c&0&&s!==(s=h.title)&&(document.title=s)},d(l){l&&(n(o),n(t),n(r),n(p))}}}function Yt(u){var p,l;let s,o,t=(h.description||((p=h.og)==null?void 0:p.description))&&Jt(),r=((l=h.og)==null?void 0:l.image)&&Zt();return{c(){t&&t.c(),s=k(),r&&r.c(),o=Xe()},l(c){t&&t.l(c),s=g(c),r&&r.l(c),o=Xe()},m(c,w){t&&t.m(c,w),i(c,s,w),r&&r.m(c,w),i(c,o,w)},p(c,w){var y,G;(h.description||(y=h.og)!=null&&y.description)&&t.p(c,w),(G=h.og)!=null&&G.image&&r.p(c,w)},d(c){c&&(n(s),n(o)),t&&t.d(c),r&&r.d(c)}}}function Jt(u){let s,o,t,r,p;return{c(){s=f("meta"),o=k(),t=f("meta"),r=k(),p=f("meta"),this.h()},l(l){s=_(l,"META",{name:!0,content:!0}),o=g(l),t=_(l,"META",{property:!0,content:!0}),r=g(l),p=_(l,"META",{name:!0,content:!0}),this.h()},h(){var l,c,w;m(s,"name","description"),m(s,"content",h.description??((l=h.og)==null?void 0:l.description)),m(t,"property","og:description"),m(t,"content",((c=h.og)==null?void 0:c.description)??h.description),m(p,"name","twitter:description"),m(p,"content",((w=h.og)==null?void 0:w.description)??h.description)},m(l,c){i(l,s,c),i(l,o,c),i(l,t,c),i(l,r,c),i(l,p,c)},p:Ee,d(l){l&&(n(s),n(o),n(t),n(r),n(p))}}}function Zt(u){let s,o,t;return{c(){s=f("meta"),o=k(),t=f("meta"),this.h()},l(r){s=_(r,"META",{property:!0,content:!0}),o=g(r),t=_(r,"META",{name:!0,content:!0}),this.h()},h(){var r,p;m(s,"property","og:image"),m(s,"content",Mt((r=h.og)==null?void 0:r.image)),m(t,"name","twitter:image"),m(t,"content",Mt((p=h.og)==null?void 0:p.image))},m(r,p){i(r,s,p),i(r,o,p),i(r,t,p)},p:Ee,d(r){r&&(n(s),n(o),n(t))}}}function Lt(u){let s,o;return s=new Rt({props:{queryID:"findings",queryResult:u[0]}}),{c(){Te(s.$$.fragment)},l(t){Ce(s.$$.fragment,t)},m(t,r){xe(s,t,r),o=!0},p(t,r){const p={};r&1&&(p.queryResult=t[0]),s.$set(p)},i(t){o||(A(s.$$.fragment,t),o=!0)},o(t){W(s.$$.fragment,t),o=!1},d(t){ve(s,t)}}}function St(u){let s,o;return s=new Rt({props:{queryID:"facts",queryResult:u[1]}}),{c(){Te(s.$$.fragment)},l(t){Ce(s.$$.fragment,t)},m(t,r){xe(s,t,r),o=!0},p(t,r){const p={};r&2&&(p.queryResult=t[1]),s.$set(p)},i(t){o||(A(s.$$.fragment,t),o=!0)},o(t){W(s.$$.fragment,t),o=!1},d(t){ve(s,t)}}}function es(u){let s,o,t,r,p,l,c,w,y="<small>Portfolio case study · mock company, real commodity prices</small>",G,O,Me=`A supply chain planning system for a fictional plant that makes whey protein by
fermentation. It runs on an ERP, a planning engine I wrote, and this dashboard.`,he,x,H,D,R,j,I,ie,L,F,S,X='<a href="#planning-process">Planning process</a>',ae,P,C='<thead class="markdown"><tr class="markdown"><th class="markdown">Step</th> <th class="markdown">What it covers</th> <th class="markdown">Key metrics</th></tr></thead> <tbody class="markdown"><tr class="markdown"><td class="markdown">1. <a href="/supply-chain-planning/demand" class="markdown">Demand planning</a></td> <td class="markdown">Demand plan, sales pipeline, forecast accuracy</td> <td class="markdown">Forecast accuracy, bias</td></tr> <tr class="markdown"><td class="markdown">2. <a href="/supply-chain-planning/supply" class="markdown">Supply planning</a></td> <td class="markdown">S&amp;OP, master schedule, capacity, scenarios</td> <td class="markdown">Capacity utilization, ATP</td></tr> <tr class="markdown"><td class="markdown">3. <a href="/supply-chain-planning/production" class="markdown">Production planning</a></td> <td class="markdown">Batches, yield, downtime, schedule attainment</td> <td class="markdown">Schedule attainment, yield</td></tr> <tr class="markdown"><td class="markdown">4. <a href="/supply-chain-planning/materials" class="markdown">Materials &amp; suppliers</a></td> <td class="markdown">Reorder points, purchasing, supplier scorecards, price variance</td> <td class="markdown">Supplier OTIF, PPV</td></tr> <tr class="markdown"><td class="markdown">5. <a href="/supply-chain-planning/inventory" class="markdown">Inventory &amp; working capital</a></td> <td class="markdown">Inventory health, receivables, payables, cash-to-cash</td> <td class="markdown">Days of inventory, cash-to-cash</td></tr> <tr class="markdown"><td class="markdown">6. <a href="/supply-chain-planning/sop" class="markdown">S&amp;OP summary</a></td> <td class="markdown">KPIs vs targets and open exceptions</td> <td class="markdown">OTIF, gross margin</td></tr></tbody>',ge,re,it='Process overview: <a href="/supply-chain-planning/process" class="markdown">Manufacturing process</a>.',Pe,Y,pt='<a href="#system-architecture">System architecture</a>',$e,oe,ut=`<li class="markdown"><strong class="markdown">Planning engine (Python):</strong> S&amp;OP, master schedule, MRP, capacity, purchasing and
sourcing, re-planned from the ERP&#39;s current stock and orders.</li> <li class="markdown"><strong class="markdown">ERP (Odoo):</strong> two SKUs, ten suppliers, five customers and four years of orders,
production, invoices and payments.</li> <li class="markdown"><strong class="markdown">Real-world disruptions:</strong> yield swings, late starts, a contaminated batch, a supplier
outage, a surprise customer launch, an annual shutdown.</li> <li class="markdown"><strong class="markdown">Dashboard (Evidence):</strong> six sections, KPIs on top, detail one click below.</li>`,Ae,J,dt='<a href="#key-findings">Key findings</a>',Oe,q,K,pe,_t="Demand:",Ye,He=u[2].launch_lead_weeks+"",De,Je,ne,ft="Demand planning",Ze,$,ue,ht="Capacity:",et,Le=u[2].peak_plan+"",Ue,tt,Se=u[2].peak_weighted+"",ze,st,le,gt="Scenarios",at,N,de,kt="Price variance:",rt,Re=u[2].buying_var_usd+"",Be,ot,me,wt="Price variance",nt,_e,yt='<strong class="markdown">SKU mix:</strong> the bulk-bag SKU needed about 30% more safety stock to hold service. <a href="/supply-chain-planning/inventory" class="markdown">Inventory</a>',Ge,Z,bt='<a href="#data">Data</a>',je,ce,vt='<li class="markdown"><strong class="markdown">Mock:</strong> the company, customers, suppliers, demand and shop-floor events.</li> <li class="markdown"><strong class="markdown">Real:</strong> commodity prices (FRED, EIA) and process parameters from published studies.</li> <li class="markdown">Every number traces to a cited, estimated or mock source. Commentary: <a href="/supply-chain-planning/analysis" class="markdown">Analysis notes</a>.</li>',Ke,Q,lt,qe=u[2].first_month+"",Ne,mt,Ie=u[2].last_month+"",Qe,ct,V,ee=typeof h<"u"&&h.title&&h.hide_title!==!0&&Vt();function qt(e,a){return typeof h<"u"&&h.title?Xt:Wt}let Fe=qt()(u),te=typeof h=="object"&&Yt(),b=u[0]&&Lt(u),v=u[1]&&St(u);return H=new We({props:{data:u[1],value:"months",title:"Months of history",fmt:"num0"}}),R=new We({props:{data:u[1],value:"revenue_ttm",title:"Revenue, last 12 months",fmt:"usd1m"}}),I=new We({props:{data:u[1],value:"batches",title:"Batches produced",fmt:"num0"}}),L=new We({props:{data:u[1],value:"opportunities",title:"CRM opportunities",fmt:"num0"}}),{c(){ee&&ee.c(),s=k(),Fe.c(),o=f("meta"),t=f("meta"),te&&te.c(),r=Xe(),p=k(),b&&b.c(),l=k(),v&&v.c(),c=k(),w=f("div"),w.innerHTML=y,G=k(),O=f("p"),O.textContent=Me,he=k(),x=f("div"),Te(H.$$.fragment),D=k(),Te(R.$$.fragment),j=k(),Te(I.$$.fragment),ie=k(),Te(L.$$.fragment),F=k(),S=f("h2"),S.innerHTML=X,ae=k(),P=f("table"),P.innerHTML=C,ge=k(),re=f("p"),re.innerHTML=it,Pe=k(),Y=f("h2"),Y.innerHTML=pt,$e=k(),oe=f("ul"),oe.innerHTML=ut,Ae=k(),J=f("h2"),J.innerHTML=dt,Oe=k(),q=f("ul"),K=f("li"),pe=f("strong"),pe.textContent=_t,Ye=M(" the CRM showed a customer launch "),De=M(He),Je=M(" weeks before the orders came. "),ne=f("a"),ne.textContent=ft,Ze=k(),$=f("li"),ue=f("strong"),ue.textContent=ht,et=M(" the 2027 plan peaks at "),Ue=M(Le),tt=M(" of fermenter capacity; the weighted pipeline pushes it to "),ze=M(Se),st=M(". "),le=f("a"),le.textContent=gt,at=k(),N=f("li"),de=f("strong"),de.textContent=kt,rt=M(" nearly all of it is the corn market; buying added "),Be=M(Re),ot=M(". "),me=f("a"),me.textContent=wt,nt=k(),_e=f("li"),_e.innerHTML=yt,Ge=k(),Z=f("h2"),Z.innerHTML=bt,je=k(),ce=f("ul"),ce.innerHTML=vt,Ke=k(),Q=f("small"),lt=M("Data from "),Ne=M(qe),mt=M(" to "),Qe=M(Ie),ct=M(`.
Code and sources: github.com/ariel-salvador/supply-chain-planning.`),this.h()},l(e){ee&&ee.l(e),s=g(e);const a=Ft("svelte-2igo1p",document.head);Fe.l(a),o=_(a,"META",{name:!0,content:!0}),t=_(a,"META",{name:!0,content:!0}),te&&te.l(a),r=Xe(),a.forEach(n),p=g(e),b&&b.l(e),l=g(e),v&&v.l(e),c=g(e),w=_(e,"DIV",{"data-svelte-h":!0}),T(w)!=="svelte-vo3ggx"&&(w.innerHTML=y),G=g(e),O=_(e,"P",{class:!0,"data-svelte-h":!0}),T(O)!=="svelte-9r6k2n"&&(O.textContent=Me),he=g(e),x=_(e,"DIV",{class:!0});var U=fe(x);Ce(H.$$.fragment,U),D=g(U),Ce(R.$$.fragment,U),j=g(U),Ce(I.$$.fragment,U),ie=g(U),Ce(L.$$.fragment,U),U.forEach(n),F=g(e),S=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),T(S)!=="svelte-1ac4vu8"&&(S.innerHTML=X),ae=g(e),P=_(e,"TABLE",{class:!0,"data-svelte-h":!0}),T(P)!=="svelte-z41aa0"&&(P.innerHTML=C),ge=g(e),re=_(e,"P",{class:!0,"data-svelte-h":!0}),T(re)!=="svelte-13vvnm8"&&(re.innerHTML=it),Pe=g(e),Y=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),T(Y)!=="svelte-1g5sco2"&&(Y.innerHTML=pt),$e=g(e),oe=_(e,"UL",{class:!0,"data-svelte-h":!0}),T(oe)!=="svelte-fyugh8"&&(oe.innerHTML=ut),Ae=g(e),J=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),T(J)!=="svelte-47cekx"&&(J.innerHTML=dt),Oe=g(e),q=_(e,"UL",{class:!0});var z=fe(q);K=_(z,"LI",{class:!0});var se=fe(K);pe=_(se,"STRONG",{class:!0,"data-svelte-h":!0}),T(pe)!=="svelte-u6k0or"&&(pe.textContent=_t),Ye=E(se," the CRM showed a customer launch "),De=E(se,He),Je=E(se," weeks before the orders came. "),ne=_(se,"A",{href:!0,class:!0,"data-svelte-h":!0}),T(ne)!=="svelte-s9po3o"&&(ne.textContent=ft),se.forEach(n),Ze=g(z),$=_(z,"LI",{class:!0});var B=fe($);ue=_(B,"STRONG",{class:!0,"data-svelte-h":!0}),T(ue)!=="svelte-1bz0dfu"&&(ue.textContent=ht),et=E(B," the 2027 plan peaks at "),Ue=E(B,Le),tt=E(B," of fermenter capacity; the weighted pipeline pushes it to "),ze=E(B,Se),st=E(B,". "),le=_(B,"A",{href:!0,class:!0,"data-svelte-h":!0}),T(le)!=="svelte-1xpehx"&&(le.textContent=gt),B.forEach(n),at=g(z),N=_(z,"LI",{class:!0});var ke=fe(N);de=_(ke,"STRONG",{class:!0,"data-svelte-h":!0}),T(de)!=="svelte-bgv2y"&&(de.textContent=kt),rt=E(ke," nearly all of it is the corn market; buying added "),Be=E(ke,Re),ot=E(ke,". "),me=_(ke,"A",{href:!0,class:!0,"data-svelte-h":!0}),T(me)!=="svelte-uofnz9"&&(me.textContent=wt),ke.forEach(n),nt=g(z),_e=_(z,"LI",{class:!0,"data-svelte-h":!0}),T(_e)!=="svelte-xfc0y9"&&(_e.innerHTML=yt),z.forEach(n),Ge=g(e),Z=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),T(Z)!=="svelte-1ouuc1c"&&(Z.innerHTML=bt),je=g(e),ce=_(e,"UL",{class:!0,"data-svelte-h":!0}),T(ce)!=="svelte-1gk9dip"&&(ce.innerHTML=vt),Ke=g(e),Q=_(e,"SMALL",{});var we=fe(Q);lt=E(we,"Data from "),Ne=E(we,qe),mt=E(we," to "),Qe=E(we,Ie),ct=E(we,`.
Code and sources: github.com/ariel-salvador/supply-chain-planning.`),we.forEach(n),this.h()},h(){m(o,"name","twitter:card"),m(o,"content","summary_large_image"),m(t,"name","twitter:site"),m(t,"content","@evidence_dev"),m(O,"class","markdown"),m(x,"class","grid grid-cols-2 lg:grid-cols-4"),m(S,"class","markdown"),m(S,"id","planning-process"),m(P,"class","markdown"),m(re,"class","markdown"),m(Y,"class","markdown"),m(Y,"id","system-architecture"),m(oe,"class","markdown"),m(J,"class","markdown"),m(J,"id","key-findings"),m(pe,"class","markdown"),m(ne,"href","/supply-chain-planning/demand"),m(ne,"class","markdown"),m(K,"class","markdown"),m(ue,"class","markdown"),m(le,"href","/supply-chain-planning/supply/scenarios"),m(le,"class","markdown"),m($,"class","markdown"),m(de,"class","markdown"),m(me,"href","/supply-chain-planning/materials/price-variance"),m(me,"class","markdown"),m(N,"class","markdown"),m(_e,"class","markdown"),m(q,"class","markdown"),m(Z,"class","markdown"),m(Z,"id","data"),m(ce,"class","markdown")},m(e,a){ee&&ee.m(e,a),i(e,s,a),Fe.m(document.head,null),d(document.head,o),d(document.head,t),te&&te.m(document.head,null),d(document.head,r),i(e,p,a),b&&b.m(e,a),i(e,l,a),v&&v.m(e,a),i(e,c,a),i(e,w,a),i(e,G,a),i(e,O,a),i(e,he,a),i(e,x,a),xe(H,x,null),d(x,D),xe(R,x,null),d(x,j),xe(I,x,null),d(x,ie),xe(L,x,null),i(e,F,a),i(e,S,a),i(e,ae,a),i(e,P,a),i(e,ge,a),i(e,re,a),i(e,Pe,a),i(e,Y,a),i(e,$e,a),i(e,oe,a),i(e,Ae,a),i(e,J,a),i(e,Oe,a),i(e,q,a),d(q,K),d(K,pe),d(K,Ye),d(K,De),d(K,Je),d(K,ne),d(q,Ze),d(q,$),d($,ue),d($,et),d($,Ue),d($,tt),d($,ze),d($,st),d($,le),d(q,at),d(q,N),d(N,de),d(N,rt),d(N,Be),d(N,ot),d(N,me),d(q,nt),d(q,_e),i(e,Ge,a),i(e,Z,a),i(e,je,a),i(e,ce,a),i(e,Ke,a),i(e,Q,a),d(Q,lt),d(Q,Ne),d(Q,mt),d(Q,Qe),d(Q,ct),V=!0},p(e,[a]){typeof h<"u"&&h.title&&h.hide_title!==!0&&ee.p(e,a),Fe.p(e,a),typeof h=="object"&&te.p(e,a),e[0]?b?(b.p(e,a),a&1&&A(b,1)):(b=Lt(e),b.c(),A(b,1),b.m(l.parentNode,l)):b&&(Tt(),W(b,1,1,()=>{b=null}),Ct()),e[1]?v?(v.p(e,a),a&2&&A(v,1)):(v=St(e),v.c(),A(v,1),v.m(c.parentNode,c)):v&&(Tt(),W(v,1,1,()=>{v=null}),Ct());const U={};a&2&&(U.data=e[1]),H.$set(U);const z={};a&2&&(z.data=e[1]),R.$set(z);const se={};a&2&&(se.data=e[1]),I.$set(se);const B={};a&2&&(B.data=e[1]),L.$set(B),(!V||a&4)&&He!==(He=e[2].launch_lead_weeks+"")&&ye(De,He),(!V||a&4)&&Le!==(Le=e[2].peak_plan+"")&&ye(Ue,Le),(!V||a&4)&&Se!==(Se=e[2].peak_weighted+"")&&ye(ze,Se),(!V||a&4)&&Re!==(Re=e[2].buying_var_usd+"")&&ye(Be,Re),(!V||a&4)&&qe!==(qe=e[2].first_month+"")&&ye(Ne,qe),(!V||a&4)&&Ie!==(Ie=e[2].last_month+"")&&ye(Qe,Ie)},i(e){V||(A(b),A(v),A(H.$$.fragment,e),A(R.$$.fragment,e),A(I.$$.fragment,e),A(L.$$.fragment,e),V=!0)},o(e){W(b),W(v),W(H.$$.fragment,e),W(R.$$.fragment,e),W(I.$$.fragment,e),W(L.$$.fragment,e),V=!1},d(e){e&&(n(s),n(p),n(l),n(c),n(w),n(G),n(O),n(he),n(x),n(F),n(S),n(ae),n(P),n(ge),n(re),n(Pe),n(Y),n($e),n(oe),n(Ae),n(J),n(Oe),n(q),n(Ge),n(Z),n(je),n(ce),n(Ke),n(Q)),ee&&ee.d(e),Fe.d(e),n(o),n(t),te&&te.d(e),n(r),b&&b.d(e),v&&v.d(e),ve(H),ve(R),ve(I),ve(L)}}}const h={title:"End-to-end supply chain planning"};function ts(u,s,o){let t,r,p,l,c;xt(u,Qt,C=>o(15,l=C)),xt(u,Ht,C=>o(21,c=C));let{data:w}=s,{data:y={},customFormattingSettings:G,__db:O,inputs:Me}=w;Pt(Ht,c="6666cd76f96956469e7be39d750cc7d9",c);let he=zt(Kt(Me));$t(he.subscribe(C=>Me=C)),At(jt,{getCustomFormats:()=>G.customFormats||[]});const x=(C,ge)=>Nt(O.query,C,{query_name:ge});Bt(x),l.params,Ot(()=>!0);let H={initialData:void 0,initialError:void 0},D=Ve`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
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
fc12 as (
    select d.month, d.ordered_kg as a, d.forecast_kg as plan, b.stat_forecast_kg as stat
    from pps.demand_monthly d join pps.forecast_backtest b on b.month = d.month and b.lag = 1
    where d.month > (select max(month) from pps.demand_monthly) - interval 12 month
),
oee12 as (select * from pps.oee_base where d > (select max(d) from pps.oee_base where produced > 0) - interval 12 month),
mm4 as (select * from pps.margin_mix where quarter > (select max(quarter) from pps.margin_mix) - interval 12 month),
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
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
    (select month from latest)                                                    as as_of`;y.findings_data&&(y.findings_data instanceof Error?H.initialError=y.findings_data:H.initialData=y.findings_data,y.findings_columns&&(H.knownColumns=y.findings_columns));let j,I=!1;const ie=Et.createReactive({callback:C=>{o(0,j=C)},execFn:x},{id:"findings",...H});ie(R,{noResolve:D,...H}),globalThis[Symbol.for("findings")]={get value(){return j}};let L={initialData:void 0,initialError:void 0},F=Ve`select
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
    (select count(*) from pps.purchase_lines)                                       as po_lines`;y.facts_data&&(y.facts_data instanceof Error?L.initialError=y.facts_data:L.initialData=y.facts_data,y.facts_columns&&(L.knownColumns=y.facts_columns));let X,ae=!1;const P=Et.createReactive({callback:C=>{o(1,X=C)},execFn:x},{id:"facts",...L});return P(S,{noResolve:F,...L}),globalThis[Symbol.for("facts")]={get value(){return X}},u.$$set=C=>{"data"in C&&o(3,w=C.data)},u.$$.update=()=>{u.$$.dirty&8&&o(4,{data:y={},customFormattingSettings:G,__db:O}=w,y),u.$$.dirty&16&&Gt.set(Object.keys(y).length>0),u.$$.dirty&32768&&l.params,u.$$.dirty&480&&(D||!I?D||(ie(R,{noResolve:D,...H}),o(8,I=!0)):ie(R,{noResolve:D})),u.$$.dirty&7680&&(F||!ae?F||(P(S,{noResolve:F,...L}),o(12,ae=!0)):P(S,{noResolve:F})),u.$$.dirty&1&&o(13,t=(j==null?void 0:j[0])??{}),u.$$.dirty&2&&o(14,r=(X==null?void 0:X[0])??{}),u.$$.dirty&24576&&o(2,p={first_month:be(r.first_month,"mmmm yyyy"),last_month:be(r.last_month,"mmmm yyyy"),launch_lead_weeks:be(t.launch_lead_weeks,"num0"),peak_plan:be(t.peak_plan,"pct0"),peak_weighted:be(t.peak_weighted,"pct0"),buying_var_usd:be(t.buying_var_usd,"usd1k")})},o(6,D=Ve`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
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
fc12 as (
    select d.month, d.ordered_kg as a, d.forecast_kg as plan, b.stat_forecast_kg as stat
    from pps.demand_monthly d join pps.forecast_backtest b on b.month = d.month and b.lag = 1
    where d.month > (select max(month) from pps.demand_monthly) - interval 12 month
),
oee12 as (select * from pps.oee_base where d > (select max(d) from pps.oee_base where produced > 0) - interval 12 month),
mm4 as (select * from pps.margin_mix where quarter > (select max(quarter) from pps.margin_mix) - interval 12 month),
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
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
    (select month from latest)                                                    as as_of`),o(10,F=Ve`select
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
    (select count(*) from pps.purchase_lines)                                       as po_lines`),[j,X,p,w,y,H,D,R,I,L,F,S,ae,t,r,l]}class ps extends Dt{constructor(s){super(),Ut(this,s,ts,es,It,{data:3})}}export{ps as component};
