import{s as Os,d as r,v,i as d,a as t,b as i,c as b,h as As,e as h,f as At,j as H,t as o,g as ie,k as y,l as g,u as l,m as Hs,n as Fs,o as Us,p as zs,q as Rs,r as he}from"../chunks/scheduler.D28wGGrr.js";import{S as js,i as Gs,t as bs,a as Ot,c as Ds,d as Ps,m as Qs,b as Bs,e as Ns,g as Ws}from"../chunks/index.3rNMAWMp.js";import{e as Ks,s as Vs,Q as Xs,p as Ys,f as L,a as Cs,r as xs,b as Js}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DRLtBaIJ.js";import{w as Zs}from"../chunks/entry.IIaD_gi-.js";import{h as qs,p as $s}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as ea}from"../chunks/stores.BwnXxWVP.js";import{Q as ta}from"../chunks/QueryViewer.ZocJupZv.js";function sa(c){let n,p=k.title+"",s;return{c(){n=g("h1"),s=l(p),this.h()},l(m){n=h(m,"H1",{class:!0});var f=H(n);s=o(f,p),f.forEach(r),this.h()},h(){i(n,"class","title")},m(m,f){d(m,n,f),t(n,s)},p:he,d(m){m&&r(n)}}}function aa(c){return{c(){this.h()},l(n){this.h()},h(){document.title="Evidence"},m:he,p:he,d:he}}function ra(c){let n,p,s,m,f;return document.title=n=k.title,{c(){p=y(),s=g("meta"),m=y(),f=g("meta"),this.h()},l(u){p=b(u),s=h(u,"META",{property:!0,content:!0}),m=b(u),f=h(u,"META",{name:!0,content:!0}),this.h()},h(){var u,_;i(s,"property","og:title"),i(s,"content",((u=k.og)==null?void 0:u.title)??k.title),i(f,"name","twitter:title"),i(f,"content",((_=k.og)==null?void 0:_.title)??k.title)},m(u,_){d(u,p,_),d(u,s,_),d(u,m,_),d(u,f,_)},p(u,_){_&0&&n!==(n=k.title)&&(document.title=n)},d(u){u&&(r(p),r(s),r(m),r(f))}}}function oa(c){var f,u;let n,p,s=(k.description||((f=k.og)==null?void 0:f.description))&&la(),m=((u=k.og)==null?void 0:u.image)&&na();return{c(){s&&s.c(),n=y(),m&&m.c(),p=At()},l(_){s&&s.l(_),n=b(_),m&&m.l(_),p=At()},m(_,E){s&&s.m(_,E),d(_,n,E),m&&m.m(_,E),d(_,p,E)},p(_,E){var F,z;(k.description||(F=k.og)!=null&&F.description)&&s.p(_,E),(z=k.og)!=null&&z.image&&m.p(_,E)},d(_){_&&(r(n),r(p)),s&&s.d(_),m&&m.d(_)}}}function la(c){let n,p,s,m,f;return{c(){n=g("meta"),p=y(),s=g("meta"),m=y(),f=g("meta"),this.h()},l(u){n=h(u,"META",{name:!0,content:!0}),p=b(u),s=h(u,"META",{property:!0,content:!0}),m=b(u),f=h(u,"META",{name:!0,content:!0}),this.h()},h(){var u,_,E;i(n,"name","description"),i(n,"content",k.description??((u=k.og)==null?void 0:u.description)),i(s,"property","og:description"),i(s,"content",((_=k.og)==null?void 0:_.description)??k.description),i(f,"name","twitter:description"),i(f,"content",((E=k.og)==null?void 0:E.description)??k.description)},m(u,_){d(u,n,_),d(u,p,_),d(u,s,_),d(u,m,_),d(u,f,_)},p:he,d(u){u&&(r(n),r(p),r(s),r(m),r(f))}}}function na(c){let n,p,s;return{c(){n=g("meta"),p=y(),s=g("meta"),this.h()},l(m){n=h(m,"META",{property:!0,content:!0}),p=b(m),s=h(m,"META",{name:!0,content:!0}),this.h()},h(){var m,f;i(n,"property","og:image"),i(n,"content",Cs((m=k.og)==null?void 0:m.image)),i(s,"name","twitter:image"),i(s,"content",Cs((f=k.og)==null?void 0:f.image))},m(m,f){d(m,n,f),d(m,p,f),d(m,s,f)},p:he,d(m){m&&(r(n),r(p),r(s))}}}function Ss(c){let n,p;return n=new ta({props:{queryID:"findings",queryResult:c[0]}}),{c(){Ns(n.$$.fragment)},l(s){Bs(n.$$.fragment,s)},m(s,m){Qs(n,s,m),p=!0},p(s,m){const f={};m&1&&(f.queryResult=s[0]),n.$set(f)},i(s){p||(Ot(n.$$.fragment,s),p=!0)},o(s){bs(n.$$.fragment,s),p=!1},d(s){Ps(n,s)}}}function ma(c){let n,p,s,m,f,u,_,E,F=c[1].as_of+"",z,_e,ue,S,R='<a href="#sop-summary">S&amp;OP Summary</a>',I,x,T,le,P=c[1].otif+"",C,ge,ke=c[1].otif_target+"",Qe,Ft,we=c[1].gross_margin+"",Be,Ut,be=c[1].gross_margin_target+"",Ne,zt,ye=c[1].gm_bulk+"",We,Rt,ve=c[1].gm_bag+"",Ke,jt,Gt,te,Dt,Ee=c[1].utilization+"",Ve,Pt,Xe,Q,ys='<a href="#demand-planning">Demand Planning</a>',Ye,B,O,Qt,Te=c[1].forecast_accuracy+"",Je,Bt,Le=c[1].bias+"",Ze,Nt,Me=c[1].stat_accuracy+"",$e,Wt,Kt,se,Vt,He=c[1].launch_lead_weeks+"",et,Xt,tt,N,vs='<a href="#supply-planning">Supply Planning</a>',st,W,j,Yt,Ce=c[1].peak_plan+"",at,Jt,xe=c[1].peak_weighted+"",rt,Zt,$t,ae,es,qe=c[1].weeks_over_capacity+"",ot,ts,lt,K,Es='<a href="#production-planning">Production Planning</a>',nt,V,U,Se=c[1].attainment+"",mt,ss,Ie=c[1].attainment_target+"",ct,as,Oe=c[1].top_late_reason+"",it,rs,os,A,ls,Ae=c[1].oee+"",_t,ns,Fe=c[1].yield_loss_usd+"",ut,ms,Ue=c[1].top_loss_cause+"",pt,cs,dt,X,Ts='<a href="#materials--suppliers">Materials &amp; Suppliers</a>',ft,Y,G,is,ze=c[1].glucose_share+"",ht,_s,Re=c[1].buying_var_usd+"",gt,us,ps,ne,je=c[1].orders_now+"",kt,ds,wt,J,Ls='<a href="#inventory--working-capital">Inventory &amp; Working Capital</a>',bt,Z,me,Ms="The bulk-bag SKU needed about 30% more safety stock to hold service (risk pooling).",fs,D,hs,Ge=c[1].cash_to_cash+"",yt,gs,De=c[1].cash_to_cash_target+"",vt,ks,w,$=typeof k<"u"&&k.title&&k.hide_title!==!0&&sa();function Is(e,a){return typeof k<"u"&&k.title?ra:aa}let Pe=Is()(c),ee=typeof k=="object"&&oa(),M=c[0]&&Ss(c);return{c(){$&&$.c(),n=y(),Pe.c(),p=g("meta"),s=g("meta"),ee&&ee.c(),m=At(),f=y(),M&&M.c(),u=y(),_=g("small"),E=l("Data through "),z=l(F),_e=l("."),ue=y(),S=g("h2"),S.innerHTML=R,I=y(),x=g("ul"),T=g("li"),le=l("On time in full is "),C=l(P),ge=l(" against a "),Qe=l(ke),Ft=l(" target; gross margin is "),Be=l(we),Ut=l(" against "),Ne=l(be),zt=l(": bulk bags earn "),We=l(ye),Rt=l(" against "),Ke=l(ve),jt=l(" for 25 kg bags."),Gt=y(),te=g("li"),Dt=l("Fermenters ran at "),Ve=l(Ee),Pt=l(" of capacity over the last 12 months: room to grow."),Xe=y(),Q=g("h2"),Q.innerHTML=ys,Ye=y(),B=g("ul"),O=g("li"),Qt=l("The plan is "),Je=l(Te),Bt=l(" accurate with "),Ze=l(Le),Nt=l(" bias; a statistical forecast scored "),$e=l(Me),Wt=l(" over the same months, so the plan adds no value over it."),Kt=y(),se=g("li"),Vt=l("The CRM showed the beverage launch "),et=l(He),Xt=l(" weeks before the orders came."),tt=y(),N=g("h2"),N.innerHTML=vs,st=y(),W=g("ul"),j=g("li"),Yt=l("The 2027 plan peaks at "),at=l(Ce),Jt=l(" of fermenter capacity; the weighted pipeline pushes it to "),rt=l(xe),Zt=l("."),$t=y(),ae=g("li"),es=l("Weeks over capacity in the near term: "),ot=l(qe),ts=l(". Move one batch start a week later."),lt=y(),K=g("h2"),K.innerHTML=Es,nt=y(),V=g("ul"),U=g("li"),mt=l(Se),ss=l(" of batches started on plan against a "),ct=l(Ie),as=l(" target; the most common cause of a late start was "),it=l(Oe),rs=l("."),os=y(),A=g("li"),ls=l("OEE is "),_t=l(Ae),ns=l("; yield loss cost "),ut=l(Fe),ms=l(" in the last 12 months, mostly from "),pt=l(Ue),cs=l("."),dt=y(),X=g("h2"),X.innerHTML=Ts,ft=y(),Y=g("ul"),G=g("li"),is=l("Glucose is "),ht=l(ze),_s=l(" of material spend; nearly all price variance is the corn market (buying added "),gt=l(Re),us=l(")."),ps=y(),ne=g("li"),kt=l(je),ds=l(" materials need ordering now."),wt=y(),J=g("h2"),J.innerHTML=Ls,bt=y(),Z=g("ul"),me=g("li"),me.textContent=Ms,fs=y(),D=g("li"),hs=l("Cash-to-cash is "),yt=l(Ge),gs=l(" days against a "),vt=l(De),ks=l("-day target."),this.h()},l(e){$&&$.l(e),n=b(e);const a=As("svelte-2igo1p",document.head);Pe.l(a),p=h(a,"META",{name:!0,content:!0}),s=h(a,"META",{name:!0,content:!0}),ee&&ee.l(a),m=At(),a.forEach(r),f=b(e),M&&M.l(e),u=b(e),_=h(e,"SMALL",{});var Et=H(_);E=o(Et,"Data through "),z=o(Et,F),_e=o(Et,"."),Et.forEach(r),ue=b(e),S=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(S)!=="svelte-1rnvsmo"&&(S.innerHTML=R),I=b(e),x=h(e,"UL",{class:!0});var Tt=H(x);T=h(Tt,"LI",{class:!0});var q=H(T);le=o(q,"On time in full is "),C=o(q,P),ge=o(q," against a "),Qe=o(q,ke),Ft=o(q," target; gross margin is "),Be=o(q,we),Ut=o(q," against "),Ne=o(q,be),zt=o(q,": bulk bags earn "),We=o(q,ye),Rt=o(q," against "),Ke=o(q,ve),jt=o(q," for 25 kg bags."),q.forEach(r),Gt=b(Tt),te=h(Tt,"LI",{class:!0});var Lt=H(te);Dt=o(Lt,"Fermenters ran at "),Ve=o(Lt,Ee),Pt=o(Lt," of capacity over the last 12 months: room to grow."),Lt.forEach(r),Tt.forEach(r),Xe=b(e),Q=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(Q)!=="svelte-1czkd3q"&&(Q.innerHTML=ys),Ye=b(e),B=h(e,"UL",{class:!0});var Mt=H(B);O=h(Mt,"LI",{class:!0});var re=H(O);Qt=o(re,"The plan is "),Je=o(re,Te),Bt=o(re," accurate with "),Ze=o(re,Le),Nt=o(re," bias; a statistical forecast scored "),$e=o(re,Me),Wt=o(re," over the same months, so the plan adds no value over it."),re.forEach(r),Kt=b(Mt),se=h(Mt,"LI",{class:!0});var Ht=H(se);Vt=o(Ht,"The CRM showed the beverage launch "),et=o(Ht,He),Xt=o(Ht," weeks before the orders came."),Ht.forEach(r),Mt.forEach(r),tt=b(e),N=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(N)!=="svelte-c0i49a"&&(N.innerHTML=vs),st=b(e),W=h(e,"UL",{class:!0});var Ct=H(W);j=h(Ct,"LI",{class:!0});var pe=H(j);Yt=o(pe,"The 2027 plan peaks at "),at=o(pe,Ce),Jt=o(pe," of fermenter capacity; the weighted pipeline pushes it to "),rt=o(pe,xe),Zt=o(pe,"."),pe.forEach(r),$t=b(Ct),ae=h(Ct,"LI",{class:!0});var xt=H(ae);es=o(xt,"Weeks over capacity in the near term: "),ot=o(xt,qe),ts=o(xt,". Move one batch start a week later."),xt.forEach(r),Ct.forEach(r),lt=b(e),K=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(K)!=="svelte-18hcm4i"&&(K.innerHTML=Es),nt=b(e),V=h(e,"UL",{class:!0});var qt=H(V);U=h(qt,"LI",{class:!0});var ce=H(U);mt=o(ce,Se),ss=o(ce," of batches started on plan against a "),ct=o(ce,Ie),as=o(ce," target; the most common cause of a late start was "),it=o(ce,Oe),rs=o(ce,"."),ce.forEach(r),os=b(qt),A=h(qt,"LI",{class:!0});var oe=H(A);ls=o(oe,"OEE is "),_t=o(oe,Ae),ns=o(oe,"; yield loss cost "),ut=o(oe,Fe),ms=o(oe," in the last 12 months, mostly from "),pt=o(oe,Ue),cs=o(oe,"."),oe.forEach(r),qt.forEach(r),dt=b(e),X=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(X)!=="svelte-1xxe2wx"&&(X.innerHTML=Ts),ft=b(e),Y=h(e,"UL",{class:!0});var St=H(Y);G=h(St,"LI",{class:!0});var de=H(G);is=o(de,"Glucose is "),ht=o(de,ze),_s=o(de," of material spend; nearly all price variance is the corn market (buying added "),gt=o(de,Re),us=o(de,")."),de.forEach(r),ps=b(St),ne=h(St,"LI",{class:!0});var ws=H(ne);kt=o(ws,je),ds=o(ws," materials need ordering now."),ws.forEach(r),St.forEach(r),wt=b(e),J=h(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(J)!=="svelte-1014mwl"&&(J.innerHTML=Ls),bt=b(e),Z=h(e,"UL",{class:!0});var It=H(Z);me=h(It,"LI",{class:!0,"data-svelte-h":!0}),ie(me)!=="svelte-16f4upn"&&(me.textContent=Ms),fs=b(It),D=h(It,"LI",{class:!0});var fe=H(D);hs=o(fe,"Cash-to-cash is "),yt=o(fe,Ge),gs=o(fe," days against a "),vt=o(fe,De),ks=o(fe,"-day target."),fe.forEach(r),It.forEach(r),this.h()},h(){i(p,"name","twitter:card"),i(p,"content","summary_large_image"),i(s,"name","twitter:site"),i(s,"content","@evidence_dev"),i(S,"class","markdown"),i(S,"id","sop-summary"),i(T,"class","markdown"),i(te,"class","markdown"),i(x,"class","markdown"),i(Q,"class","markdown"),i(Q,"id","demand-planning"),i(O,"class","markdown"),i(se,"class","markdown"),i(B,"class","markdown"),i(N,"class","markdown"),i(N,"id","supply-planning"),i(j,"class","markdown"),i(ae,"class","markdown"),i(W,"class","markdown"),i(K,"class","markdown"),i(K,"id","production-planning"),i(U,"class","markdown"),i(A,"class","markdown"),i(V,"class","markdown"),i(X,"class","markdown"),i(X,"id","materials--suppliers"),i(G,"class","markdown"),i(ne,"class","markdown"),i(Y,"class","markdown"),i(J,"class","markdown"),i(J,"id","inventory--working-capital"),i(me,"class","markdown"),i(D,"class","markdown"),i(Z,"class","markdown")},m(e,a){$&&$.m(e,a),d(e,n,a),Pe.m(document.head,null),t(document.head,p),t(document.head,s),ee&&ee.m(document.head,null),t(document.head,m),d(e,f,a),M&&M.m(e,a),d(e,u,a),d(e,_,a),t(_,E),t(_,z),t(_,_e),d(e,ue,a),d(e,S,a),d(e,I,a),d(e,x,a),t(x,T),t(T,le),t(T,C),t(T,ge),t(T,Qe),t(T,Ft),t(T,Be),t(T,Ut),t(T,Ne),t(T,zt),t(T,We),t(T,Rt),t(T,Ke),t(T,jt),t(x,Gt),t(x,te),t(te,Dt),t(te,Ve),t(te,Pt),d(e,Xe,a),d(e,Q,a),d(e,Ye,a),d(e,B,a),t(B,O),t(O,Qt),t(O,Je),t(O,Bt),t(O,Ze),t(O,Nt),t(O,$e),t(O,Wt),t(B,Kt),t(B,se),t(se,Vt),t(se,et),t(se,Xt),d(e,tt,a),d(e,N,a),d(e,st,a),d(e,W,a),t(W,j),t(j,Yt),t(j,at),t(j,Jt),t(j,rt),t(j,Zt),t(W,$t),t(W,ae),t(ae,es),t(ae,ot),t(ae,ts),d(e,lt,a),d(e,K,a),d(e,nt,a),d(e,V,a),t(V,U),t(U,mt),t(U,ss),t(U,ct),t(U,as),t(U,it),t(U,rs),t(V,os),t(V,A),t(A,ls),t(A,_t),t(A,ns),t(A,ut),t(A,ms),t(A,pt),t(A,cs),d(e,dt,a),d(e,X,a),d(e,ft,a),d(e,Y,a),t(Y,G),t(G,is),t(G,ht),t(G,_s),t(G,gt),t(G,us),t(Y,ps),t(Y,ne),t(ne,kt),t(ne,ds),d(e,wt,a),d(e,J,a),d(e,bt,a),d(e,Z,a),t(Z,me),t(Z,fs),t(Z,D),t(D,hs),t(D,yt),t(D,gs),t(D,vt),t(D,ks),w=!0},p(e,[a]){typeof k<"u"&&k.title&&k.hide_title!==!0&&$.p(e,a),Pe.p(e,a),typeof k=="object"&&ee.p(e,a),e[0]?M?(M.p(e,a),a&1&&Ot(M,1)):(M=Ss(e),M.c(),Ot(M,1),M.m(u.parentNode,u)):M&&(Ws(),bs(M,1,1,()=>{M=null}),Ds()),(!w||a&2)&&F!==(F=e[1].as_of+"")&&v(z,F),(!w||a&2)&&P!==(P=e[1].otif+"")&&v(C,P),(!w||a&2)&&ke!==(ke=e[1].otif_target+"")&&v(Qe,ke),(!w||a&2)&&we!==(we=e[1].gross_margin+"")&&v(Be,we),(!w||a&2)&&be!==(be=e[1].gross_margin_target+"")&&v(Ne,be),(!w||a&2)&&ye!==(ye=e[1].gm_bulk+"")&&v(We,ye),(!w||a&2)&&ve!==(ve=e[1].gm_bag+"")&&v(Ke,ve),(!w||a&2)&&Ee!==(Ee=e[1].utilization+"")&&v(Ve,Ee),(!w||a&2)&&Te!==(Te=e[1].forecast_accuracy+"")&&v(Je,Te),(!w||a&2)&&Le!==(Le=e[1].bias+"")&&v(Ze,Le),(!w||a&2)&&Me!==(Me=e[1].stat_accuracy+"")&&v($e,Me),(!w||a&2)&&He!==(He=e[1].launch_lead_weeks+"")&&v(et,He),(!w||a&2)&&Ce!==(Ce=e[1].peak_plan+"")&&v(at,Ce),(!w||a&2)&&xe!==(xe=e[1].peak_weighted+"")&&v(rt,xe),(!w||a&2)&&qe!==(qe=e[1].weeks_over_capacity+"")&&v(ot,qe),(!w||a&2)&&Se!==(Se=e[1].attainment+"")&&v(mt,Se),(!w||a&2)&&Ie!==(Ie=e[1].attainment_target+"")&&v(ct,Ie),(!w||a&2)&&Oe!==(Oe=e[1].top_late_reason+"")&&v(it,Oe),(!w||a&2)&&Ae!==(Ae=e[1].oee+"")&&v(_t,Ae),(!w||a&2)&&Fe!==(Fe=e[1].yield_loss_usd+"")&&v(ut,Fe),(!w||a&2)&&Ue!==(Ue=e[1].top_loss_cause+"")&&v(pt,Ue),(!w||a&2)&&ze!==(ze=e[1].glucose_share+"")&&v(ht,ze),(!w||a&2)&&Re!==(Re=e[1].buying_var_usd+"")&&v(gt,Re),(!w||a&2)&&je!==(je=e[1].orders_now+"")&&v(kt,je),(!w||a&2)&&Ge!==(Ge=e[1].cash_to_cash+"")&&v(yt,Ge),(!w||a&2)&&De!==(De=e[1].cash_to_cash_target+"")&&v(vt,De)},i(e){w||(Ot(M),w=!0)},o(e){bs(M),w=!1},d(e){e&&(r(n),r(f),r(u),r(_),r(ue),r(S),r(I),r(x),r(Xe),r(Q),r(Ye),r(B),r(tt),r(N),r(st),r(W),r(lt),r(K),r(nt),r(V),r(dt),r(X),r(ft),r(Y),r(wt),r(J),r(bt),r(Z)),$&&$.d(e),Pe.d(e),r(p),r(s),ee&&ee.d(e),r(m),M&&M.d(e)}}}const k={title:"Analysis notes"};function ca(c,n,p){let s,m,f,u;Hs(c,ea,C=>p(9,f=C)),Hs(c,xs,C=>p(15,u=C));let{data:_}=n,{data:E={},customFormattingSettings:F,__db:z,inputs:_e}=_;Fs(xs,u="fac15ed44baedbfb39549b94aead4abd",u);let ue=Ks(Zs(_e));Us(ue.subscribe(C=>_e=C)),zs(Js,{getCustomFormats:()=>F.customFormats||[]});const S=(C,ge)=>$s(z.query,C,{query_name:ge});Vs(S),f.params,Rs(()=>!0);let R={initialData:void 0,initialError:void 0},I=qs`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`,x=`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`;E.findings_data&&(E.findings_data instanceof Error?R.initialError=E.findings_data:R.initialData=E.findings_data,E.findings_columns&&(R.knownColumns=E.findings_columns));let T,le=!1;const P=Xs.createReactive({callback:C=>{p(0,T=C)},execFn:S},{id:"findings",...R});return P(x,{noResolve:I,...R}),globalThis[Symbol.for("findings")]={get value(){return T}},c.$$set=C=>{"data"in C&&p(2,_=C.data)},c.$$.update=()=>{c.$$.dirty&4&&p(3,{data:E={},customFormattingSettings:F,__db:z}=_,E),c.$$.dirty&8&&Ys.set(Object.keys(E).length>0),c.$$.dirty&512&&f.params,c.$$.dirty&240&&(I||!le?I||(P(x,{noResolve:I,...R}),p(7,le=!0)):P(x,{noResolve:I})),c.$$.dirty&1&&p(8,s=(T==null?void 0:T[0])??{}),c.$$.dirty&256&&p(1,m={as_of:L(s.as_of,"mmmm yyyy"),stat_accuracy:L(s.stat_accuracy,"pct0"),oee:L(s.oee,"pct0"),gm_bag:L(s.gm_bag,"pct0"),gm_bulk:L(s.gm_bulk,"pct0"),otif:L(s.otif,"pct1"),otif_target:L(s.otif_target,"pct0"),gross_margin:L(s.gross_margin,"pct1"),gross_margin_target:L(s.gross_margin_target,"pct0"),utilization:L(s.utilization,"pct0"),forecast_accuracy:L(s.forecast_accuracy,"pct0"),bias:L(s.bias,"pct1"),launch_lead_weeks:L(s.launch_lead_weeks,"num0"),peak_plan:L(s.peak_plan,"pct0"),peak_weighted:L(s.peak_weighted,"pct0"),weeks_over_capacity:L(s.weeks_over_capacity,"num0"),attainment:L(s.attainment,"pct1"),attainment_target:L(s.attainment_target,"pct0"),yield_loss_usd:L(s.yield_loss_usd,"usd0k"),glucose_share:L(s.glucose_share,"pct0"),buying_var_usd:L(s.buying_var_usd,"usd1k"),orders_now:L(s.orders_now,"num0"),cash_to_cash:L(s.cash_to_cash,"num0"),cash_to_cash_target:L(s.cash_to_cash_target,"num0"),least_accurate_customer:s.least_accurate_customer??"",top_late_reason:s.top_late_reason??"",top_loss_cause:s.top_loss_cause??""})},p(5,I=qs`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`),p(6,x=`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`),[T,m,_,E,R,I,x,le,s,f]}class ka extends js{constructor(n){super(),Gs(this,n,ca,ma,Os,{data:2})}}export{ka as component};
