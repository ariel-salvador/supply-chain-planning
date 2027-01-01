import{s as Ts,d as r,v as E,i as d,a as s,b as c,c as y,h as Ls,e as h,f as Ct,j as H,t as o,g as ce,k as v,l as g,u as l,m as ws,n as Ms,o as Hs,p as Cs,q as Ss,r as he}from"../chunks/scheduler.D28wGGrr.js";import{S as Is,i as As,t as _s,a as Ht,c as Fs,d as Os,m as qs,b as Us,e as zs,g as xs}from"../chunks/index.3rNMAWMp.js";import{e as Rs,s as Gs,Q as Ds,p as Ps,f as M,a as ks,r as ys,b as Qs}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BLkEY9Ln.js";import{w as js}from"../chunks/entry.DsdVV0Mn.js";import{h as vs,p as Ns}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Ws}from"../chunks/stores.9plVYcUn.js";import{Q as Ys}from"../chunks/QueryViewer.-Xh_kivd.js";function Ks(_){let n,p=w.title+"",t;return{c(){n=g("h1"),t=l(p),this.h()},l(i){n=h(i,"H1",{class:!0});var f=H(n);t=o(f,p),f.forEach(r),this.h()},h(){c(n,"class","title")},m(i,f){d(i,n,f),s(n,t)},p:he,d(i){i&&r(n)}}}function Vs(_){return{c(){this.h()},l(n){this.h()},h(){document.title="Evidence"},m:he,p:he,d:he}}function Bs(_){let n,p,t,i,f;return document.title=n=w.title,{c(){p=v(),t=g("meta"),i=v(),f=g("meta"),this.h()},l(u){p=y(u),t=h(u,"META",{property:!0,content:!0}),i=y(u),f=h(u,"META",{name:!0,content:!0}),this.h()},h(){var u,m;c(t,"property","og:title"),c(t,"content",((u=w.og)==null?void 0:u.title)??w.title),c(f,"name","twitter:title"),c(f,"content",((m=w.og)==null?void 0:m.title)??w.title)},m(u,m){d(u,p,m),d(u,t,m),d(u,i,m),d(u,f,m)},p(u,m){m&0&&n!==(n=w.title)&&(document.title=n)},d(u){u&&(r(p),r(t),r(i),r(f))}}}function Xs(_){var f,u;let n,p,t=(w.description||((f=w.og)==null?void 0:f.description))&&Js(),i=((u=w.og)==null?void 0:u.image)&&Zs();return{c(){t&&t.c(),n=v(),i&&i.c(),p=Ct()},l(m){t&&t.l(m),n=y(m),i&&i.l(m),p=Ct()},m(m,b){t&&t.m(m,b),d(m,n,b),i&&i.m(m,b),d(m,p,b)},p(m,b){var O,U;(w.description||(O=w.og)!=null&&O.description)&&t.p(m,b),(U=w.og)!=null&&U.image&&i.p(m,b)},d(m){m&&(r(n),r(p)),t&&t.d(m),i&&i.d(m)}}}function Js(_){let n,p,t,i,f;return{c(){n=g("meta"),p=v(),t=g("meta"),i=v(),f=g("meta"),this.h()},l(u){n=h(u,"META",{name:!0,content:!0}),p=y(u),t=h(u,"META",{property:!0,content:!0}),i=y(u),f=h(u,"META",{name:!0,content:!0}),this.h()},h(){var u,m,b;c(n,"name","description"),c(n,"content",w.description??((u=w.og)==null?void 0:u.description)),c(t,"property","og:description"),c(t,"content",((m=w.og)==null?void 0:m.description)??w.description),c(f,"name","twitter:description"),c(f,"content",((b=w.og)==null?void 0:b.description)??w.description)},m(u,m){d(u,n,m),d(u,p,m),d(u,t,m),d(u,i,m),d(u,f,m)},p:he,d(u){u&&(r(n),r(p),r(t),r(i),r(f))}}}function Zs(_){let n,p,t;return{c(){n=g("meta"),p=v(),t=g("meta"),this.h()},l(i){n=h(i,"META",{property:!0,content:!0}),p=y(i),t=h(i,"META",{name:!0,content:!0}),this.h()},h(){var i,f;c(n,"property","og:image"),c(n,"content",ks((i=w.og)==null?void 0:i.image)),c(t,"name","twitter:image"),c(t,"content",ks((f=w.og)==null?void 0:f.image))},m(i,f){d(i,n,f),d(i,p,f),d(i,t,f)},p:he,d(i){i&&(r(n),r(p),r(t))}}}function bs(_){let n,p;return n=new Ys({props:{queryID:"findings",queryResult:_[0]}}),{c(){zs(n.$$.fragment)},l(t){Us(n.$$.fragment,t)},m(t,i){qs(n,t,i),p=!0},p(t,i){const f={};i&1&&(f.queryResult=t[0]),n.$set(f)},i(t){p||(Ht(n.$$.fragment,t),p=!0)},o(t){_s(n.$$.fragment,t),p=!1},d(t){Os(n,t)}}}function $s(_){let n,p,t,i,f,u,m,b,O=_[1].as_of+"",U,me,_e,I,z='<a href="#sop-summary">S&amp;OP Summary</a>',A,S,T,oe,Q=_[1].otif+"",C,ge,we=_[1].otif_target+"",De,St,ke=_[1].gross_margin+"",Pe,It,ye=_[1].gross_margin_target+"",Qe,At,Ft,te,Ot,ve=_[1].utilization+"",je,qt,Ne,j,us='<a href="#demand-planning">Demand Planning</a>',We,N,F,Ut,be=_[1].forecast_accuracy+"",Ye,zt,Ee=_[1].bias+"",Ke,xt,Te=_[1].least_accurate_customer+"",Ve,Rt,Gt,se,Dt,Le=_[1].launch_lead_weeks+"",Be,Pt,Xe,W,ps='<a href="#supply-planning">Supply Planning</a>',Je,Y,x,Qt,Me=_[1].peak_plan+"",Ze,jt,He=_[1].peak_weighted+"",$e,Nt,Wt,ae,Yt,Ce=_[1].weeks_over_capacity+"",et,Kt,tt,K,ds='<a href="#production-planning">Production Planning</a>',st,V,q,Se=_[1].attainment+"",at,Vt,Ie=_[1].attainment_target+"",rt,Bt,Ae=_[1].top_late_reason+"",ot,Xt,Jt,R,Zt,Fe=_[1].yield_loss_usd+"",lt,$t,Oe=_[1].top_loss_cause+"",nt,es,it,B,fs='<a href="#materials--suppliers">Materials &amp; Suppliers</a>',ct,X,G,ts,qe=_[1].glucose_share+"",mt,ss,Ue=_[1].buying_var_usd+"",_t,as,rs,le,ze=_[1].orders_now+"",ut,os,pt,J,hs='<a href="#inventory--working-capital">Inventory &amp; Working Capital</a>',dt,Z,ne,gs="The bulk-bag SKU needed about 30% more safety stock to hold service (risk pooling).",ls,D,ns,xe=_[1].cash_to_cash+"",ft,is,Re=_[1].cash_to_cash_target+"",ht,cs,k,$=typeof w<"u"&&w.title&&w.hide_title!==!0&&Ks();function Es(e,a){return typeof w<"u"&&w.title?Bs:Vs}let Ge=Es()(_),ee=typeof w=="object"&&Xs(),L=_[0]&&bs(_);return{c(){$&&$.c(),n=v(),Ge.c(),p=g("meta"),t=g("meta"),ee&&ee.c(),i=Ct(),f=v(),L&&L.c(),u=v(),m=g("small"),b=l("Data through "),U=l(O),me=l("."),_e=v(),I=g("h2"),I.innerHTML=z,A=v(),S=g("ul"),T=g("li"),oe=l("On time in full is "),C=l(Q),ge=l(" against a "),De=l(we),St=l(" target; gross margin is "),Pe=l(ke),It=l(" against "),Qe=l(ye),At=l(", held down by bulk and key-account discounts."),Ft=v(),te=g("li"),Ot=l("Fermenters ran at "),je=l(ve),qt=l(" of capacity over the last 12 months: room to grow."),Ne=v(),j=g("h2"),j.innerHTML=us,We=v(),N=g("ul"),F=g("li"),Ut=l("The plan is "),Ye=l(be),zt=l(" accurate with "),Ke=l(Ee),xt=l(" bias; the "),Ve=l(Te),Rt=l(" is the hardest account to forecast."),Gt=v(),se=g("li"),Dt=l("The CRM showed the beverage launch "),Be=l(Le),Pt=l(" weeks before the orders came."),Xe=v(),W=g("h2"),W.innerHTML=ps,Je=v(),Y=g("ul"),x=g("li"),Qt=l("The 2027 plan peaks at "),Ze=l(Me),jt=l(" of fermenter capacity; the weighted pipeline pushes it to "),$e=l(He),Nt=l("."),Wt=v(),ae=g("li"),Yt=l("Weeks over capacity in the near term: "),et=l(Ce),Kt=l(". Move one batch start a week later."),tt=v(),K=g("h2"),K.innerHTML=ds,st=v(),V=g("ul"),q=g("li"),at=l(Se),Vt=l(" of batches started on plan against a "),rt=l(Ie),Bt=l(" target; the most common cause of a late start was "),ot=l(Ae),Xt=l("."),Jt=v(),R=g("li"),Zt=l("Yield loss cost "),lt=l(Fe),$t=l(" in the last 12 months, mostly from "),nt=l(Oe),es=l("."),it=v(),B=g("h2"),B.innerHTML=fs,ct=v(),X=g("ul"),G=g("li"),ts=l("Glucose is "),mt=l(qe),ss=l(" of material spend; nearly all price variance is the corn market (buying added "),_t=l(Ue),as=l(")."),rs=v(),le=g("li"),ut=l(ze),os=l(" materials need ordering now."),pt=v(),J=g("h2"),J.innerHTML=hs,dt=v(),Z=g("ul"),ne=g("li"),ne.textContent=gs,ls=v(),D=g("li"),ns=l("Cash-to-cash is "),ft=l(xe),is=l(" days against a "),ht=l(Re),cs=l("-day target."),this.h()},l(e){$&&$.l(e),n=y(e);const a=Ls("svelte-2igo1p",document.head);Ge.l(a),p=h(a,"META",{name:!0,content:!0}),t=h(a,"META",{name:!0,content:!0}),ee&&ee.l(a),i=Ct(),a.forEach(r),f=y(e),L&&L.l(e),u=y(e),m=h(e,"SMALL",{});var gt=H(m);b=o(gt,"Data through "),U=o(gt,O),me=o(gt,"."),gt.forEach(r),_e=y(e),I=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ce(I)!=="svelte-1rnvsmo"&&(I.innerHTML=z),A=y(e),S=h(e,"UL",{class:!0});var wt=H(S);T=h(wt,"LI",{class:!0});var P=H(T);oe=o(P,"On time in full is "),C=o(P,Q),ge=o(P," against a "),De=o(P,we),St=o(P," target; gross margin is "),Pe=o(P,ke),It=o(P," against "),Qe=o(P,ye),At=o(P,", held down by bulk and key-account discounts."),P.forEach(r),Ft=y(wt),te=h(wt,"LI",{class:!0});var kt=H(te);Ot=o(kt,"Fermenters ran at "),je=o(kt,ve),qt=o(kt," of capacity over the last 12 months: room to grow."),kt.forEach(r),wt.forEach(r),Ne=y(e),j=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ce(j)!=="svelte-1czkd3q"&&(j.innerHTML=us),We=y(e),N=h(e,"UL",{class:!0});var yt=H(N);F=h(yt,"LI",{class:!0});var re=H(F);Ut=o(re,"The plan is "),Ye=o(re,be),zt=o(re," accurate with "),Ke=o(re,Ee),xt=o(re," bias; the "),Ve=o(re,Te),Rt=o(re," is the hardest account to forecast."),re.forEach(r),Gt=y(yt),se=h(yt,"LI",{class:!0});var vt=H(se);Dt=o(vt,"The CRM showed the beverage launch "),Be=o(vt,Le),Pt=o(vt," weeks before the orders came."),vt.forEach(r),yt.forEach(r),Xe=y(e),W=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ce(W)!=="svelte-c0i49a"&&(W.innerHTML=ps),Je=y(e),Y=h(e,"UL",{class:!0});var bt=H(Y);x=h(bt,"LI",{class:!0});var ue=H(x);Qt=o(ue,"The 2027 plan peaks at "),Ze=o(ue,Me),jt=o(ue," of fermenter capacity; the weighted pipeline pushes it to "),$e=o(ue,He),Nt=o(ue,"."),ue.forEach(r),Wt=y(bt),ae=h(bt,"LI",{class:!0});var Et=H(ae);Yt=o(Et,"Weeks over capacity in the near term: "),et=o(Et,Ce),Kt=o(Et,". Move one batch start a week later."),Et.forEach(r),bt.forEach(r),tt=y(e),K=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ce(K)!=="svelte-18hcm4i"&&(K.innerHTML=ds),st=y(e),V=h(e,"UL",{class:!0});var Tt=H(V);q=h(Tt,"LI",{class:!0});var ie=H(q);at=o(ie,Se),Vt=o(ie," of batches started on plan against a "),rt=o(ie,Ie),Bt=o(ie," target; the most common cause of a late start was "),ot=o(ie,Ae),Xt=o(ie,"."),ie.forEach(r),Jt=y(Tt),R=h(Tt,"LI",{class:!0});var pe=H(R);Zt=o(pe,"Yield loss cost "),lt=o(pe,Fe),$t=o(pe," in the last 12 months, mostly from "),nt=o(pe,Oe),es=o(pe,"."),pe.forEach(r),Tt.forEach(r),it=y(e),B=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ce(B)!=="svelte-1xxe2wx"&&(B.innerHTML=fs),ct=y(e),X=h(e,"UL",{class:!0});var Lt=H(X);G=h(Lt,"LI",{class:!0});var de=H(G);ts=o(de,"Glucose is "),mt=o(de,qe),ss=o(de," of material spend; nearly all price variance is the corn market (buying added "),_t=o(de,Ue),as=o(de,")."),de.forEach(r),rs=y(Lt),le=h(Lt,"LI",{class:!0});var ms=H(le);ut=o(ms,ze),os=o(ms," materials need ordering now."),ms.forEach(r),Lt.forEach(r),pt=y(e),J=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ce(J)!=="svelte-1014mwl"&&(J.innerHTML=hs),dt=y(e),Z=h(e,"UL",{class:!0});var Mt=H(Z);ne=h(Mt,"LI",{class:!0,"data-svelte-h":!0}),ce(ne)!=="svelte-16f4upn"&&(ne.textContent=gs),ls=y(Mt),D=h(Mt,"LI",{class:!0});var fe=H(D);ns=o(fe,"Cash-to-cash is "),ft=o(fe,xe),is=o(fe," days against a "),ht=o(fe,Re),cs=o(fe,"-day target."),fe.forEach(r),Mt.forEach(r),this.h()},h(){c(p,"name","twitter:card"),c(p,"content","summary_large_image"),c(t,"name","twitter:site"),c(t,"content","@evidence_dev"),c(I,"class","markdown"),c(I,"id","sop-summary"),c(T,"class","markdown"),c(te,"class","markdown"),c(S,"class","markdown"),c(j,"class","markdown"),c(j,"id","demand-planning"),c(F,"class","markdown"),c(se,"class","markdown"),c(N,"class","markdown"),c(W,"class","markdown"),c(W,"id","supply-planning"),c(x,"class","markdown"),c(ae,"class","markdown"),c(Y,"class","markdown"),c(K,"class","markdown"),c(K,"id","production-planning"),c(q,"class","markdown"),c(R,"class","markdown"),c(V,"class","markdown"),c(B,"class","markdown"),c(B,"id","materials--suppliers"),c(G,"class","markdown"),c(le,"class","markdown"),c(X,"class","markdown"),c(J,"class","markdown"),c(J,"id","inventory--working-capital"),c(ne,"class","markdown"),c(D,"class","markdown"),c(Z,"class","markdown")},m(e,a){$&&$.m(e,a),d(e,n,a),Ge.m(document.head,null),s(document.head,p),s(document.head,t),ee&&ee.m(document.head,null),s(document.head,i),d(e,f,a),L&&L.m(e,a),d(e,u,a),d(e,m,a),s(m,b),s(m,U),s(m,me),d(e,_e,a),d(e,I,a),d(e,A,a),d(e,S,a),s(S,T),s(T,oe),s(T,C),s(T,ge),s(T,De),s(T,St),s(T,Pe),s(T,It),s(T,Qe),s(T,At),s(S,Ft),s(S,te),s(te,Ot),s(te,je),s(te,qt),d(e,Ne,a),d(e,j,a),d(e,We,a),d(e,N,a),s(N,F),s(F,Ut),s(F,Ye),s(F,zt),s(F,Ke),s(F,xt),s(F,Ve),s(F,Rt),s(N,Gt),s(N,se),s(se,Dt),s(se,Be),s(se,Pt),d(e,Xe,a),d(e,W,a),d(e,Je,a),d(e,Y,a),s(Y,x),s(x,Qt),s(x,Ze),s(x,jt),s(x,$e),s(x,Nt),s(Y,Wt),s(Y,ae),s(ae,Yt),s(ae,et),s(ae,Kt),d(e,tt,a),d(e,K,a),d(e,st,a),d(e,V,a),s(V,q),s(q,at),s(q,Vt),s(q,rt),s(q,Bt),s(q,ot),s(q,Xt),s(V,Jt),s(V,R),s(R,Zt),s(R,lt),s(R,$t),s(R,nt),s(R,es),d(e,it,a),d(e,B,a),d(e,ct,a),d(e,X,a),s(X,G),s(G,ts),s(G,mt),s(G,ss),s(G,_t),s(G,as),s(X,rs),s(X,le),s(le,ut),s(le,os),d(e,pt,a),d(e,J,a),d(e,dt,a),d(e,Z,a),s(Z,ne),s(Z,ls),s(Z,D),s(D,ns),s(D,ft),s(D,is),s(D,ht),s(D,cs),k=!0},p(e,[a]){typeof w<"u"&&w.title&&w.hide_title!==!0&&$.p(e,a),Ge.p(e,a),typeof w=="object"&&ee.p(e,a),e[0]?L?(L.p(e,a),a&1&&Ht(L,1)):(L=bs(e),L.c(),Ht(L,1),L.m(u.parentNode,u)):L&&(xs(),_s(L,1,1,()=>{L=null}),Fs()),(!k||a&2)&&O!==(O=e[1].as_of+"")&&E(U,O),(!k||a&2)&&Q!==(Q=e[1].otif+"")&&E(C,Q),(!k||a&2)&&we!==(we=e[1].otif_target+"")&&E(De,we),(!k||a&2)&&ke!==(ke=e[1].gross_margin+"")&&E(Pe,ke),(!k||a&2)&&ye!==(ye=e[1].gross_margin_target+"")&&E(Qe,ye),(!k||a&2)&&ve!==(ve=e[1].utilization+"")&&E(je,ve),(!k||a&2)&&be!==(be=e[1].forecast_accuracy+"")&&E(Ye,be),(!k||a&2)&&Ee!==(Ee=e[1].bias+"")&&E(Ke,Ee),(!k||a&2)&&Te!==(Te=e[1].least_accurate_customer+"")&&E(Ve,Te),(!k||a&2)&&Le!==(Le=e[1].launch_lead_weeks+"")&&E(Be,Le),(!k||a&2)&&Me!==(Me=e[1].peak_plan+"")&&E(Ze,Me),(!k||a&2)&&He!==(He=e[1].peak_weighted+"")&&E($e,He),(!k||a&2)&&Ce!==(Ce=e[1].weeks_over_capacity+"")&&E(et,Ce),(!k||a&2)&&Se!==(Se=e[1].attainment+"")&&E(at,Se),(!k||a&2)&&Ie!==(Ie=e[1].attainment_target+"")&&E(rt,Ie),(!k||a&2)&&Ae!==(Ae=e[1].top_late_reason+"")&&E(ot,Ae),(!k||a&2)&&Fe!==(Fe=e[1].yield_loss_usd+"")&&E(lt,Fe),(!k||a&2)&&Oe!==(Oe=e[1].top_loss_cause+"")&&E(nt,Oe),(!k||a&2)&&qe!==(qe=e[1].glucose_share+"")&&E(mt,qe),(!k||a&2)&&Ue!==(Ue=e[1].buying_var_usd+"")&&E(_t,Ue),(!k||a&2)&&ze!==(ze=e[1].orders_now+"")&&E(ut,ze),(!k||a&2)&&xe!==(xe=e[1].cash_to_cash+"")&&E(ft,xe),(!k||a&2)&&Re!==(Re=e[1].cash_to_cash_target+"")&&E(ht,Re)},i(e){k||(Ht(L),k=!0)},o(e){_s(L),k=!1},d(e){e&&(r(n),r(f),r(u),r(m),r(_e),r(I),r(A),r(S),r(Ne),r(j),r(We),r(N),r(Xe),r(W),r(Je),r(Y),r(tt),r(K),r(st),r(V),r(it),r(B),r(ct),r(X),r(pt),r(J),r(dt),r(Z)),$&&$.d(e),Ge.d(e),r(p),r(t),ee&&ee.d(e),r(i),L&&L.d(e)}}}const w={title:"Analysis notes"};function ea(_,n,p){let t,i,f,u;ws(_,Ws,C=>p(9,f=C)),ws(_,ys,C=>p(15,u=C));let{data:m}=n,{data:b={},customFormattingSettings:O,__db:U,inputs:me}=m;Ms(ys,u="fac15ed44baedbfb39549b94aead4abd",u);let _e=Rs(js(me));Hs(_e.subscribe(C=>me=C)),Cs(Qs,{getCustomFormats:()=>O.customFormats||[]});const I=(C,ge)=>Ns(U.query,C,{query_name:ge});Gs(I),f.params,Ss(()=>!0);let z={initialData:void 0,initialError:void 0},A=vs`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`,S=`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`;b.findings_data&&(b.findings_data instanceof Error?z.initialError=b.findings_data:z.initialData=b.findings_data,b.findings_columns&&(z.knownColumns=b.findings_columns));let T,oe=!1;const Q=Ds.createReactive({callback:C=>{p(0,T=C)},execFn:I},{id:"findings",...z});return Q(S,{noResolve:A,...z}),globalThis[Symbol.for("findings")]={get value(){return T}},_.$$set=C=>{"data"in C&&p(2,m=C.data)},_.$$.update=()=>{_.$$.dirty&4&&p(3,{data:b={},customFormattingSettings:O,__db:U}=m,b),_.$$.dirty&8&&Ps.set(Object.keys(b).length>0),_.$$.dirty&512&&f.params,_.$$.dirty&240&&(A||!oe?A||(Q(S,{noResolve:A,...z}),p(7,oe=!0)):Q(S,{noResolve:A})),_.$$.dirty&1&&p(8,t=(T==null?void 0:T[0])??{}),_.$$.dirty&256&&p(1,i={as_of:M(t.as_of,"mmmm yyyy"),otif:M(t.otif,"pct1"),otif_target:M(t.otif_target,"pct0"),gross_margin:M(t.gross_margin,"pct1"),gross_margin_target:M(t.gross_margin_target,"pct0"),utilization:M(t.utilization,"pct0"),forecast_accuracy:M(t.forecast_accuracy,"pct0"),bias:M(t.bias,"pct1"),launch_lead_weeks:M(t.launch_lead_weeks,"num0"),peak_plan:M(t.peak_plan,"pct0"),peak_weighted:M(t.peak_weighted,"pct0"),weeks_over_capacity:M(t.weeks_over_capacity,"num0"),attainment:M(t.attainment,"pct1"),attainment_target:M(t.attainment_target,"pct0"),yield_loss_usd:M(t.yield_loss_usd,"usd0k"),glucose_share:M(t.glucose_share,"pct0"),buying_var_usd:M(t.buying_var_usd,"usd1k"),orders_now:M(t.orders_now,"num0"),cash_to_cash:M(t.cash_to_cash,"num0"),cash_to_cash_target:M(t.cash_to_cash_target,"num0"),least_accurate_customer:t.least_accurate_customer??"",top_late_reason:t.top_late_reason??"",top_loss_cause:t.top_loss_cause??""})},p(5,A=vs`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`),p(6,S=`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`),[T,i,m,b,z,A,S,oe,t,f]}class ca extends Is{constructor(n){super(),As(this,n,ea,$s,Ts,{data:2})}}export{ca as component};
