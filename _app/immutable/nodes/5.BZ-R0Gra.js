import{s as Zs,d as l,v as w,i as d,a as t,b as _,c as q,h as $s,e as g,f as Wt,j as H,t as a,g as fe,k as E,l as k,u as r,m as Ks,n as ea,o as ta,p as sa,q as aa,r as he}from"../chunks/scheduler.D28wGGrr.js";import{S as ra,i as oa,t as js,a as Kt,c as la,d as ma,m as na,b as ca,e as _a,g as ia}from"../chunks/index.3rNMAWMp.js";import{e as ua,s as pa,Q as da,p as fa,f as b,a as Ws,r as Vs,b as ha}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BC_ZIkAw.js";import{w as ga}from"../chunks/entry.Bq3NZRip.js";import{h as Xs,p as ka}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as wa}from"../chunks/stores.BZlE5Jc9.js";import{Q as ba}from"../chunks/QueryViewer.CzFuQ8dO.js";function ya(m){let n,p=y.title+"",s;return{c(){n=k("h1"),s=r(p),this.h()},l(c){n=g(c,"H1",{class:!0});var f=H(n);s=a(f,p),f.forEach(l),this.h()},h(){_(n,"class","title")},m(c,f){d(c,n,f),t(n,s)},p:he,d(c){c&&l(n)}}}function va(m){return{c(){this.h()},l(n){this.h()},h(){document.title="Evidence"},m:he,p:he,d:he}}function qa(m){let n,p,s,c,f;return document.title=n=y.title,{c(){p=E(),s=k("meta"),c=E(),f=k("meta"),this.h()},l(u){p=q(u),s=g(u,"META",{property:!0,content:!0}),c=q(u),f=g(u,"META",{name:!0,content:!0}),this.h()},h(){var u,i;_(s,"property","og:title"),_(s,"content",((u=y.og)==null?void 0:u.title)??y.title),_(f,"name","twitter:title"),_(f,"content",((i=y.og)==null?void 0:i.title)??y.title)},m(u,i){d(u,p,i),d(u,s,i),d(u,c,i),d(u,f,i)},p(u,i){i&0&&n!==(n=y.title)&&(document.title=n)},d(u){u&&(l(p),l(s),l(c),l(f))}}}function Ea(m){var f,u;let n,p,s=(y.description||((f=y.og)==null?void 0:f.description))&&La(),c=((u=y.og)==null?void 0:u.image)&&Ta();return{c(){s&&s.c(),n=E(),c&&c.c(),p=Wt()},l(i){s&&s.l(i),n=q(i),c&&c.l(i),p=Wt()},m(i,L){s&&s.m(i,L),d(i,n,L),c&&c.m(i,L),d(i,p,L)},p(i,L){var U,B;(y.description||(U=y.og)!=null&&U.description)&&s.p(i,L),(B=y.og)!=null&&B.image&&c.p(i,L)},d(i){i&&(l(n),l(p)),s&&s.d(i),c&&c.d(i)}}}function La(m){let n,p,s,c,f;return{c(){n=k("meta"),p=E(),s=k("meta"),c=E(),f=k("meta"),this.h()},l(u){n=g(u,"META",{name:!0,content:!0}),p=q(u),s=g(u,"META",{property:!0,content:!0}),c=q(u),f=g(u,"META",{name:!0,content:!0}),this.h()},h(){var u,i,L;_(n,"name","description"),_(n,"content",y.description??((u=y.og)==null?void 0:u.description)),_(s,"property","og:description"),_(s,"content",((i=y.og)==null?void 0:i.description)??y.description),_(f,"name","twitter:description"),_(f,"content",((L=y.og)==null?void 0:L.description)??y.description)},m(u,i){d(u,n,i),d(u,p,i),d(u,s,i),d(u,c,i),d(u,f,i)},p:he,d(u){u&&(l(n),l(p),l(s),l(c),l(f))}}}function Ta(m){let n,p,s;return{c(){n=k("meta"),p=E(),s=k("meta"),this.h()},l(c){n=g(c,"META",{property:!0,content:!0}),p=q(c),s=g(c,"META",{name:!0,content:!0}),this.h()},h(){var c,f;_(n,"property","og:image"),_(n,"content",Ws((c=y.og)==null?void 0:c.image)),_(s,"name","twitter:image"),_(s,"content",Ws((f=y.og)==null?void 0:f.image))},m(c,f){d(c,n,f),d(c,p,f),d(c,s,f)},p:he,d(c){c&&(l(n),l(p),l(s))}}}function Ys(m){let n,p;return n=new ba({props:{queryID:"findings",queryResult:m[0]}}),{c(){_a(n.$$.fragment)},l(s){ca(n.$$.fragment,s)},m(s,c){na(n,s,c),p=!0},p(s,c){const f={};c&1&&(f.queryResult=s[0]),n.$set(f)},i(s){p||(Kt(n.$$.fragment,s),p=!0)},o(s){js(n.$$.fragment,s),p=!1},d(s){ma(n,s)}}}function Ha(m){let n,p,s,c,f,u,i,L,U=m[1].as_of+"",B,_e,ie,O,R='<a href="#sop-summary">S&amp;OP Summary</a>',F,x,v,me,P=m[1].otif+"",S,ge,ke=m[1].otif_target+"",Xe,Vt,we=m[1].gross_margin+"",Ye,Xt,be=m[1].gross_margin_target+"",Je,Yt,ye=m[1].gm_bulk+"",Ze,Jt,ve=m[1].gm_bag+"",$e,Zt,qe=m[1].gm_actual+"",et,$t,es,ae,ts,Ee=m[1].utilization+"",tt,ss,st,N,Gs='<a href="#demand-planning">Demand Planning</a>',at,K,M,as,Le=m[1].forecast_accuracy+"",rt,rs,Te=m[1].bias+"",ot,os,He=m[1].acc_bulk+"",lt,ls,Me=m[1].acc_bag+"",mt,ms,Se=m[1].stat_accuracy+"",nt,ns,Ce=m[1].fva_pts+"",ct,cs,_s,re,is,xe=m[1].launch_lead_weeks+"",_t,us,it,W,Qs='<a href="#supply-planning">Supply Planning</a>',ut,V,j,ps,Ae=m[1].peak_plan+"",pt,ds,Ie=m[1].peak_weighted+"",dt,fs,hs,oe,gs,Oe=m[1].weeks_over_capacity+"",ft,ks,ht,X,Ds='<a href="#production-planning">Production Planning</a>',gt,Y,z,Fe=m[1].attainment+"",kt,ws,Ue=m[1].attainment_target+"",wt,bs,ze=m[1].top_late_reason+"",bt,ys,vs,A,qs,Be=m[1].oee+"",yt,Es,Re=m[1].yield_loss_usd+"",vt,Ls,je=m[1].top_loss_cause+"",qt,Ts,Ge=m[1].right_first_time+"",Et,Hs,Lt,J,Ps='<a href="#materials--suppliers">Materials &amp; Suppliers</a>',Tt,Z,G,Ms,Qe=m[1].glucose_share+"",Ht,Ss,De=m[1].buying_var_usd+"",Mt,Cs,xs,ne,Pe=m[1].orders_now+"",St,As,Ct,$,Ns='<a href="#inventory--working-capital">Inventory &amp; Working Capital</a>',xt,ee,le,Is,Ne=m[1].ss_pooling_uplift+"",At,Os,Fs,Q,Us,Ke=m[1].cash_to_cash+"",It,zs,We=m[1].cash_to_cash_target+"",Ot,Bs,h,te=typeof y<"u"&&y.title&&y.hide_title!==!0&&ya();function Js(e,o){return typeof y<"u"&&y.title?qa:va}let Ve=Js()(m),se=typeof y=="object"&&Ea(),T=m[0]&&Ys(m);return{c(){te&&te.c(),n=E(),Ve.c(),p=k("meta"),s=k("meta"),se&&se.c(),c=Wt(),f=E(),T&&T.c(),u=E(),i=k("small"),L=r("Data through "),B=r(U),_e=r("."),ie=E(),O=k("h2"),O.innerHTML=R,F=E(),x=k("ul"),v=k("li"),me=r("On time in full is "),S=r(P),ge=r(" against a "),Xe=r(ke),Vt=r(" target; gross margin is "),Ye=r(we),Xt=r(" against "),Je=r(be),Yt=r(": bulk bags earn "),Ze=r(ye),Jt=r(" against "),$e=r(ve),Zt=r(" for 25 kg bags. At actual cost the margin is "),et=r(qe),$t=r("."),es=E(),ae=k("li"),ts=r("Fermenters ran at "),tt=r(Ee),ss=r(" of capacity over the last 12 months: room to grow."),st=E(),N=k("h2"),N.innerHTML=Gs,at=E(),K=k("ul"),M=k("li"),as=r("The plan is "),rt=r(Le),rs=r(" accurate with "),ot=r(Te),os=r(" bias ("),lt=r(He),ls=r(" for bulk bags, "),mt=r(Me),ms=r(" for 25 kg bags); a statistical forecast scored "),nt=r(Se),ns=r(", so the plan adds "),ct=r(Ce),cs=r(" points over it."),_s=E(),re=k("li"),is=r("The CRM showed the beverage launch "),_t=r(xe),us=r(" weeks before the orders came."),it=E(),W=k("h2"),W.innerHTML=Qs,ut=E(),V=k("ul"),j=k("li"),ps=r("The 2027 plan peaks at "),pt=r(Ae),ds=r(" of fermenter capacity; the weighted pipeline pushes it to "),dt=r(Ie),fs=r("."),hs=E(),oe=k("li"),gs=r("Weeks over capacity in the near term: "),ft=r(Oe),ks=r(". Move one batch start a week later."),ht=E(),X=k("h2"),X.innerHTML=Ds,gt=E(),Y=k("ul"),z=k("li"),kt=r(Fe),ws=r(" of batches started on plan against a "),wt=r(Ue),bs=r(" target; the most common cause of a late start was "),bt=r(ze),ys=r("."),vs=E(),A=k("li"),qs=r("OEE is "),yt=r(Be),Es=r("; yield loss cost "),vt=r(Re),Ls=r(" in the last 12 months, mostly from "),qt=r(je),Ts=r(". "),Et=r(Ge),Hs=r(" of powder lots passed QA first time."),Lt=E(),J=k("h2"),J.innerHTML=Ps,Tt=E(),Z=k("ul"),G=k("li"),Ms=r("Glucose is "),Ht=r(Qe),Ss=r(" of material spend; nearly all price variance is the corn market (buying added "),Mt=r(De),Cs=r(")."),xs=E(),ne=k("li"),St=r(Pe),As=r(" materials need ordering now."),Ct=E(),$=k("h2"),$.innerHTML=Ns,xt=E(),ee=k("ul"),le=k("li"),Is=r("Splitting the powder into two SKUs took "),At=r(Ne),Os=r(" more safety stock to hold service (risk pooling)."),Fs=E(),Q=k("li"),Us=r("Cash-to-cash is "),It=r(Ke),zs=r(" days against a "),Ot=r(We),Bs=r("-day target."),this.h()},l(e){te&&te.l(e),n=q(e);const o=$s("svelte-2igo1p",document.head);Ve.l(o),p=g(o,"META",{name:!0,content:!0}),s=g(o,"META",{name:!0,content:!0}),se&&se.l(o),c=Wt(),o.forEach(l),f=q(e),T&&T.l(e),u=q(e),i=g(e,"SMALL",{});var Ft=H(i);L=a(Ft,"Data through "),B=a(Ft,U),_e=a(Ft,"."),Ft.forEach(l),ie=q(e),O=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),fe(O)!=="svelte-1rnvsmo"&&(O.innerHTML=R),F=q(e),x=g(e,"UL",{class:!0});var Ut=H(x);v=g(Ut,"LI",{class:!0});var C=H(v);me=a(C,"On time in full is "),S=a(C,P),ge=a(C," against a "),Xe=a(C,ke),Vt=a(C," target; gross margin is "),Ye=a(C,we),Xt=a(C," against "),Je=a(C,be),Yt=a(C,": bulk bags earn "),Ze=a(C,ye),Jt=a(C," against "),$e=a(C,ve),Zt=a(C," for 25 kg bags. At actual cost the margin is "),et=a(C,qe),$t=a(C,"."),C.forEach(l),es=q(Ut),ae=g(Ut,"LI",{class:!0});var zt=H(ae);ts=a(zt,"Fermenters ran at "),tt=a(zt,Ee),ss=a(zt," of capacity over the last 12 months: room to grow."),zt.forEach(l),Ut.forEach(l),st=q(e),N=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),fe(N)!=="svelte-1czkd3q"&&(N.innerHTML=Gs),at=q(e),K=g(e,"UL",{class:!0});var Bt=H(K);M=g(Bt,"LI",{class:!0});var I=H(M);as=a(I,"The plan is "),rt=a(I,Le),rs=a(I," accurate with "),ot=a(I,Te),os=a(I," bias ("),lt=a(I,He),ls=a(I," for bulk bags, "),mt=a(I,Me),ms=a(I," for 25 kg bags); a statistical forecast scored "),nt=a(I,Se),ns=a(I,", so the plan adds "),ct=a(I,Ce),cs=a(I," points over it."),I.forEach(l),_s=q(Bt),re=g(Bt,"LI",{class:!0});var Rt=H(re);is=a(Rt,"The CRM showed the beverage launch "),_t=a(Rt,xe),us=a(Rt," weeks before the orders came."),Rt.forEach(l),Bt.forEach(l),it=q(e),W=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),fe(W)!=="svelte-c0i49a"&&(W.innerHTML=Qs),ut=q(e),V=g(e,"UL",{class:!0});var jt=H(V);j=g(jt,"LI",{class:!0});var ue=H(j);ps=a(ue,"The 2027 plan peaks at "),pt=a(ue,Ae),ds=a(ue," of fermenter capacity; the weighted pipeline pushes it to "),dt=a(ue,Ie),fs=a(ue,"."),ue.forEach(l),hs=q(jt),oe=g(jt,"LI",{class:!0});var Gt=H(oe);gs=a(Gt,"Weeks over capacity in the near term: "),ft=a(Gt,Oe),ks=a(Gt,". Move one batch start a week later."),Gt.forEach(l),jt.forEach(l),ht=q(e),X=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),fe(X)!=="svelte-18hcm4i"&&(X.innerHTML=Ds),gt=q(e),Y=g(e,"UL",{class:!0});var Qt=H(Y);z=g(Qt,"LI",{class:!0});var ce=H(z);kt=a(ce,Fe),ws=a(ce," of batches started on plan against a "),wt=a(ce,Ue),bs=a(ce," target; the most common cause of a late start was "),bt=a(ce,ze),ys=a(ce,"."),ce.forEach(l),vs=q(Qt),A=g(Qt,"LI",{class:!0});var D=H(A);qs=a(D,"OEE is "),yt=a(D,Be),Es=a(D,"; yield loss cost "),vt=a(D,Re),Ls=a(D," in the last 12 months, mostly from "),qt=a(D,je),Ts=a(D,". "),Et=a(D,Ge),Hs=a(D," of powder lots passed QA first time."),D.forEach(l),Qt.forEach(l),Lt=q(e),J=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),fe(J)!=="svelte-1xxe2wx"&&(J.innerHTML=Ps),Tt=q(e),Z=g(e,"UL",{class:!0});var Dt=H(Z);G=g(Dt,"LI",{class:!0});var pe=H(G);Ms=a(pe,"Glucose is "),Ht=a(pe,Qe),Ss=a(pe," of material spend; nearly all price variance is the corn market (buying added "),Mt=a(pe,De),Cs=a(pe,")."),pe.forEach(l),xs=q(Dt),ne=g(Dt,"LI",{class:!0});var Rs=H(ne);St=a(Rs,Pe),As=a(Rs," materials need ordering now."),Rs.forEach(l),Dt.forEach(l),Ct=q(e),$=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),fe($)!=="svelte-1014mwl"&&($.innerHTML=Ns),xt=q(e),ee=g(e,"UL",{class:!0});var Pt=H(ee);le=g(Pt,"LI",{class:!0});var Nt=H(le);Is=a(Nt,"Splitting the powder into two SKUs took "),At=a(Nt,Ne),Os=a(Nt," more safety stock to hold service (risk pooling)."),Nt.forEach(l),Fs=q(Pt),Q=g(Pt,"LI",{class:!0});var de=H(Q);Us=a(de,"Cash-to-cash is "),It=a(de,Ke),zs=a(de," days against a "),Ot=a(de,We),Bs=a(de,"-day target."),de.forEach(l),Pt.forEach(l),this.h()},h(){_(p,"name","twitter:card"),_(p,"content","summary_large_image"),_(s,"name","twitter:site"),_(s,"content","@evidence_dev"),_(O,"class","markdown"),_(O,"id","sop-summary"),_(v,"class","markdown"),_(ae,"class","markdown"),_(x,"class","markdown"),_(N,"class","markdown"),_(N,"id","demand-planning"),_(M,"class","markdown"),_(re,"class","markdown"),_(K,"class","markdown"),_(W,"class","markdown"),_(W,"id","supply-planning"),_(j,"class","markdown"),_(oe,"class","markdown"),_(V,"class","markdown"),_(X,"class","markdown"),_(X,"id","production-planning"),_(z,"class","markdown"),_(A,"class","markdown"),_(Y,"class","markdown"),_(J,"class","markdown"),_(J,"id","materials--suppliers"),_(G,"class","markdown"),_(ne,"class","markdown"),_(Z,"class","markdown"),_($,"class","markdown"),_($,"id","inventory--working-capital"),_(le,"class","markdown"),_(Q,"class","markdown"),_(ee,"class","markdown")},m(e,o){te&&te.m(e,o),d(e,n,o),Ve.m(document.head,null),t(document.head,p),t(document.head,s),se&&se.m(document.head,null),t(document.head,c),d(e,f,o),T&&T.m(e,o),d(e,u,o),d(e,i,o),t(i,L),t(i,B),t(i,_e),d(e,ie,o),d(e,O,o),d(e,F,o),d(e,x,o),t(x,v),t(v,me),t(v,S),t(v,ge),t(v,Xe),t(v,Vt),t(v,Ye),t(v,Xt),t(v,Je),t(v,Yt),t(v,Ze),t(v,Jt),t(v,$e),t(v,Zt),t(v,et),t(v,$t),t(x,es),t(x,ae),t(ae,ts),t(ae,tt),t(ae,ss),d(e,st,o),d(e,N,o),d(e,at,o),d(e,K,o),t(K,M),t(M,as),t(M,rt),t(M,rs),t(M,ot),t(M,os),t(M,lt),t(M,ls),t(M,mt),t(M,ms),t(M,nt),t(M,ns),t(M,ct),t(M,cs),t(K,_s),t(K,re),t(re,is),t(re,_t),t(re,us),d(e,it,o),d(e,W,o),d(e,ut,o),d(e,V,o),t(V,j),t(j,ps),t(j,pt),t(j,ds),t(j,dt),t(j,fs),t(V,hs),t(V,oe),t(oe,gs),t(oe,ft),t(oe,ks),d(e,ht,o),d(e,X,o),d(e,gt,o),d(e,Y,o),t(Y,z),t(z,kt),t(z,ws),t(z,wt),t(z,bs),t(z,bt),t(z,ys),t(Y,vs),t(Y,A),t(A,qs),t(A,yt),t(A,Es),t(A,vt),t(A,Ls),t(A,qt),t(A,Ts),t(A,Et),t(A,Hs),d(e,Lt,o),d(e,J,o),d(e,Tt,o),d(e,Z,o),t(Z,G),t(G,Ms),t(G,Ht),t(G,Ss),t(G,Mt),t(G,Cs),t(Z,xs),t(Z,ne),t(ne,St),t(ne,As),d(e,Ct,o),d(e,$,o),d(e,xt,o),d(e,ee,o),t(ee,le),t(le,Is),t(le,At),t(le,Os),t(ee,Fs),t(ee,Q),t(Q,Us),t(Q,It),t(Q,zs),t(Q,Ot),t(Q,Bs),h=!0},p(e,[o]){typeof y<"u"&&y.title&&y.hide_title!==!0&&te.p(e,o),Ve.p(e,o),typeof y=="object"&&se.p(e,o),e[0]?T?(T.p(e,o),o&1&&Kt(T,1)):(T=Ys(e),T.c(),Kt(T,1),T.m(u.parentNode,u)):T&&(ia(),js(T,1,1,()=>{T=null}),la()),(!h||o&2)&&U!==(U=e[1].as_of+"")&&w(B,U),(!h||o&2)&&P!==(P=e[1].otif+"")&&w(S,P),(!h||o&2)&&ke!==(ke=e[1].otif_target+"")&&w(Xe,ke),(!h||o&2)&&we!==(we=e[1].gross_margin+"")&&w(Ye,we),(!h||o&2)&&be!==(be=e[1].gross_margin_target+"")&&w(Je,be),(!h||o&2)&&ye!==(ye=e[1].gm_bulk+"")&&w(Ze,ye),(!h||o&2)&&ve!==(ve=e[1].gm_bag+"")&&w($e,ve),(!h||o&2)&&qe!==(qe=e[1].gm_actual+"")&&w(et,qe),(!h||o&2)&&Ee!==(Ee=e[1].utilization+"")&&w(tt,Ee),(!h||o&2)&&Le!==(Le=e[1].forecast_accuracy+"")&&w(rt,Le),(!h||o&2)&&Te!==(Te=e[1].bias+"")&&w(ot,Te),(!h||o&2)&&He!==(He=e[1].acc_bulk+"")&&w(lt,He),(!h||o&2)&&Me!==(Me=e[1].acc_bag+"")&&w(mt,Me),(!h||o&2)&&Se!==(Se=e[1].stat_accuracy+"")&&w(nt,Se),(!h||o&2)&&Ce!==(Ce=e[1].fva_pts+"")&&w(ct,Ce),(!h||o&2)&&xe!==(xe=e[1].launch_lead_weeks+"")&&w(_t,xe),(!h||o&2)&&Ae!==(Ae=e[1].peak_plan+"")&&w(pt,Ae),(!h||o&2)&&Ie!==(Ie=e[1].peak_weighted+"")&&w(dt,Ie),(!h||o&2)&&Oe!==(Oe=e[1].weeks_over_capacity+"")&&w(ft,Oe),(!h||o&2)&&Fe!==(Fe=e[1].attainment+"")&&w(kt,Fe),(!h||o&2)&&Ue!==(Ue=e[1].attainment_target+"")&&w(wt,Ue),(!h||o&2)&&ze!==(ze=e[1].top_late_reason+"")&&w(bt,ze),(!h||o&2)&&Be!==(Be=e[1].oee+"")&&w(yt,Be),(!h||o&2)&&Re!==(Re=e[1].yield_loss_usd+"")&&w(vt,Re),(!h||o&2)&&je!==(je=e[1].top_loss_cause+"")&&w(qt,je),(!h||o&2)&&Ge!==(Ge=e[1].right_first_time+"")&&w(Et,Ge),(!h||o&2)&&Qe!==(Qe=e[1].glucose_share+"")&&w(Ht,Qe),(!h||o&2)&&De!==(De=e[1].buying_var_usd+"")&&w(Mt,De),(!h||o&2)&&Pe!==(Pe=e[1].orders_now+"")&&w(St,Pe),(!h||o&2)&&Ne!==(Ne=e[1].ss_pooling_uplift+"")&&w(At,Ne),(!h||o&2)&&Ke!==(Ke=e[1].cash_to_cash+"")&&w(It,Ke),(!h||o&2)&&We!==(We=e[1].cash_to_cash_target+"")&&w(Ot,We)},i(e){h||(Kt(T),h=!0)},o(e){js(T),h=!1},d(e){e&&(l(n),l(f),l(u),l(i),l(ie),l(O),l(F),l(x),l(st),l(N),l(at),l(K),l(it),l(W),l(ut),l(V),l(ht),l(X),l(gt),l(Y),l(Lt),l(J),l(Tt),l(Z),l(Ct),l($),l(xt),l(ee)),te&&te.d(e),Ve.d(e),l(p),l(s),se&&se.d(e),l(c),T&&T.d(e)}}}const y={title:"Analysis notes"};function Ma(m,n,p){let s,c,f,u;Ks(m,wa,S=>p(9,f=S)),Ks(m,Vs,S=>p(15,u=S));let{data:i}=n,{data:L={},customFormattingSettings:U,__db:B,inputs:_e}=i;ea(Vs,u="fac15ed44baedbfb39549b94aead4abd",u);let ie=ua(ga(_e));ta(ie.subscribe(S=>_e=S)),sa(ha,{getCustomFormats:()=>U.customFormats||[]});const O=(S,ge)=>ka(B.query,S,{query_name:ge});pa(O),f.params,aa(()=>!0);let R={initialData:void 0,initialError:void 0},F=Xs`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`;L.findings_data&&(L.findings_data instanceof Error?R.initialError=L.findings_data:R.initialData=L.findings_data,L.findings_columns&&(R.knownColumns=L.findings_columns));let v,me=!1;const P=da.createReactive({callback:S=>{p(0,v=S)},execFn:O},{id:"findings",...R});return P(x,{noResolve:F,...R}),globalThis[Symbol.for("findings")]={get value(){return v}},m.$$set=S=>{"data"in S&&p(2,i=S.data)},m.$$.update=()=>{m.$$.dirty&4&&p(3,{data:L={},customFormattingSettings:U,__db:B}=i,L),m.$$.dirty&8&&fa.set(Object.keys(L).length>0),m.$$.dirty&512&&f.params,m.$$.dirty&240&&(F||!me?F||(P(x,{noResolve:F,...R}),p(7,me=!0)):P(x,{noResolve:F})),m.$$.dirty&1&&p(8,s=(v==null?void 0:v[0])??{}),m.$$.dirty&256&&p(1,c={as_of:b(s.as_of,"mmmm yyyy"),stat_accuracy:b(s.stat_accuracy,"pct0"),oee:b(s.oee,"pct0"),gm_bag:b(s.gm_bag,"pct0"),gm_bulk:b(s.gm_bulk,"pct0"),otif:b(s.otif,"pct1"),otif_target:b(s.otif_target,"pct0"),gross_margin:b(s.gross_margin,"pct1"),gross_margin_target:b(s.gross_margin_target,"pct0"),utilization:b(s.utilization,"pct0"),forecast_accuracy:b(s.forecast_accuracy,"pct0"),bias:b(s.bias,"pct1"),launch_lead_weeks:b(s.launch_lead_weeks,"num0"),peak_plan:b(s.peak_plan,"pct0"),peak_weighted:b(s.peak_weighted,"pct0"),weeks_over_capacity:b(s.weeks_over_capacity,"num0"),attainment:b(s.attainment,"pct1"),attainment_target:b(s.attainment_target,"pct0"),yield_loss_usd:b(s.yield_loss_usd,"usd0k"),glucose_share:b(s.glucose_share,"pct0"),buying_var_usd:b(s.buying_var_usd,"usd1k"),orders_now:b(s.orders_now,"num0"),cash_to_cash:b(s.cash_to_cash,"num0"),cash_to_cash_target:b(s.cash_to_cash_target,"num0"),least_accurate_customer:s.least_accurate_customer??"",top_late_reason:s.top_late_reason??"",top_loss_cause:s.top_loss_cause??"",gm_actual:b(s.gm_actual,"pct1"),fva_pts:s.stat_accuracy==null?"-":b((s.plan_accuracy_same_months-s.stat_accuracy)*100,"num1"),right_first_time:b(s.right_first_time,"pct0"),qa_retests:b(s.qa_retests,"num0"),acc_bag:b(s.acc_bag,"pct0"),acc_bulk:b(s.acc_bulk,"pct0"),ss_pooling_uplift:b(s.ss_pooling_uplift,"pct0")})},p(5,F=Xs`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`),[v,c,i,L,R,F,x,me,s,f]}class za extends ra{constructor(n){super(),oa(this,n,Ma,Ha,Zs,{data:2})}}export{za as component};
