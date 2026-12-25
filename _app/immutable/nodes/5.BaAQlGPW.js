import{s as Vs,d as l,v as w,i as d,a as t,b as i,c as q,h as Xs,e as g,f as Pt,j as H,t as r,g as ie,k as E,l as k,u as o,m as Qs,n as Ys,o as Js,p as Zs,q as $s,r as he}from"../chunks/scheduler.D28wGGrr.js";import{S as ea,i as ta,t as Fs,a as Dt,c as sa,d as aa,m as ra,b as oa,e as la,g as ma}from"../chunks/index.3rNMAWMp.js";import{e as na,s as ca,Q as ia,p as _a,f as v,a as Ds,r as Ps,b as ua}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BQPpVy24.js";import{w as pa}from"../chunks/entry.o8ZiRBsI.js";import{h as Ns,p as da}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as fa}from"../chunks/stores.91DQiJMk.js";import{Q as ha}from"../chunks/QueryViewer.DK2qEwFw.js";function ga(m){let n,p=b.title+"",s;return{c(){n=k("h1"),s=o(p),this.h()},l(c){n=g(c,"H1",{class:!0});var f=H(n);s=r(f,p),f.forEach(l),this.h()},h(){i(n,"class","title")},m(c,f){d(c,n,f),t(n,s)},p:he,d(c){c&&l(n)}}}function ka(m){return{c(){this.h()},l(n){this.h()},h(){document.title="Evidence"},m:he,p:he,d:he}}function wa(m){let n,p,s,c,f;return document.title=n=b.title,{c(){p=E(),s=k("meta"),c=E(),f=k("meta"),this.h()},l(u){p=q(u),s=g(u,"META",{property:!0,content:!0}),c=q(u),f=g(u,"META",{name:!0,content:!0}),this.h()},h(){var u,_;i(s,"property","og:title"),i(s,"content",((u=b.og)==null?void 0:u.title)??b.title),i(f,"name","twitter:title"),i(f,"content",((_=b.og)==null?void 0:_.title)??b.title)},m(u,_){d(u,p,_),d(u,s,_),d(u,c,_),d(u,f,_)},p(u,_){_&0&&n!==(n=b.title)&&(document.title=n)},d(u){u&&(l(p),l(s),l(c),l(f))}}}function ba(m){var f,u;let n,p,s=(b.description||((f=b.og)==null?void 0:f.description))&&va(),c=((u=b.og)==null?void 0:u.image)&&ya();return{c(){s&&s.c(),n=E(),c&&c.c(),p=Pt()},l(_){s&&s.l(_),n=q(_),c&&c.l(_),p=Pt()},m(_,T){s&&s.m(_,T),d(_,n,T),c&&c.m(_,T),d(_,p,T)},p(_,T){var U,B;(b.description||(U=b.og)!=null&&U.description)&&s.p(_,T),(B=b.og)!=null&&B.image&&c.p(_,T)},d(_){_&&(l(n),l(p)),s&&s.d(_),c&&c.d(_)}}}function va(m){let n,p,s,c,f;return{c(){n=k("meta"),p=E(),s=k("meta"),c=E(),f=k("meta"),this.h()},l(u){n=g(u,"META",{name:!0,content:!0}),p=q(u),s=g(u,"META",{property:!0,content:!0}),c=q(u),f=g(u,"META",{name:!0,content:!0}),this.h()},h(){var u,_,T;i(n,"name","description"),i(n,"content",b.description??((u=b.og)==null?void 0:u.description)),i(s,"property","og:description"),i(s,"content",((_=b.og)==null?void 0:_.description)??b.description),i(f,"name","twitter:description"),i(f,"content",((T=b.og)==null?void 0:T.description)??b.description)},m(u,_){d(u,n,_),d(u,p,_),d(u,s,_),d(u,c,_),d(u,f,_)},p:he,d(u){u&&(l(n),l(p),l(s),l(c),l(f))}}}function ya(m){let n,p,s;return{c(){n=k("meta"),p=E(),s=k("meta"),this.h()},l(c){n=g(c,"META",{property:!0,content:!0}),p=q(c),s=g(c,"META",{name:!0,content:!0}),this.h()},h(){var c,f;i(n,"property","og:image"),i(n,"content",Ds((c=b.og)==null?void 0:c.image)),i(s,"name","twitter:image"),i(s,"content",Ds((f=b.og)==null?void 0:f.image))},m(c,f){d(c,n,f),d(c,p,f),d(c,s,f)},p:he,d(c){c&&(l(n),l(p),l(s))}}}function Ws(m){let n,p;return n=new ha({props:{queryID:"findings",queryResult:m[0]}}),{c(){la(n.$$.fragment)},l(s){oa(n.$$.fragment,s)},m(s,c){ra(n,s,c),p=!0},p(s,c){const f={};c&1&&(f.queryResult=s[0]),n.$set(f)},i(s){p||(Dt(n.$$.fragment,s),p=!0)},o(s){Fs(n.$$.fragment,s),p=!1},d(s){aa(n,s)}}}function qa(m){let n,p,s,c,f,u,_,T,U=m[1].as_of+"",B,_e,ue,O,R='<a href="#sop-summary">S&amp;OP Summary</a>',F,S,y,le,P=m[1].otif+"",x,ge,ke=m[1].otif_target+"",Ve,Nt,we=m[1].gross_margin+"",Xe,Wt,be=m[1].gross_margin_target+"",Ye,Kt,ve=m[1].gm_bulk+"",Je,Vt,ye=m[1].gm_bag+"",Ze,Xt,qe=m[1].gm_actual+"",$e,Yt,Jt,ae,Zt,Ee=m[1].utilization+"",et,$t,tt,N,Us='<a href="#demand-planning">Demand Planning</a>',st,W,M,es,Te=m[1].forecast_accuracy+"",at,ts,Le=m[1].bias+"",rt,ss,He=m[1].acc_bulk+"",ot,as,Me=m[1].acc_bag+"",lt,rs,xe=m[1].stat_accuracy+"",mt,os,Ce=m[1].fva_pts+"",nt,ls,ms,re,ns,Se=m[1].launch_lead_weeks+"",ct,cs,it,K,zs='<a href="#supply-planning">Supply Planning</a>',_t,V,j,is,Ae=m[1].peak_plan+"",ut,_s,Ie=m[1].peak_weighted+"",pt,us,ps,oe,ds,Oe=m[1].weeks_over_capacity+"",dt,fs,ft,X,Bs='<a href="#production-planning">Production Planning</a>',ht,Y,z,Fe=m[1].attainment+"",gt,hs,Ue=m[1].attainment_target+"",kt,gs,ze=m[1].top_late_reason+"",wt,ks,ws,A,bs,Be=m[1].oee+"",bt,vs,Re=m[1].yield_loss_usd+"",vt,ys,je=m[1].top_loss_cause+"",yt,qs,Ge=m[1].right_first_time+"",qt,Es,Et,J,Rs='<a href="#materials--suppliers">Materials &amp; Suppliers</a>',Tt,Z,G,Ts,Qe=m[1].glucose_share+"",Lt,Ls,De=m[1].buying_var_usd+"",Ht,Hs,Ms,me,Pe=m[1].orders_now+"",Mt,xs,xt,$,js='<a href="#inventory--working-capital">Inventory &amp; Working Capital</a>',Ct,ee,ne,Gs="The bulk-bag SKU needed about 30% more safety stock to hold service (risk pooling).",Cs,Q,Ss,Ne=m[1].cash_to_cash+"",St,As,We=m[1].cash_to_cash_target+"",At,Is,h,te=typeof b<"u"&&b.title&&b.hide_title!==!0&&ga();function Ks(e,a){return typeof b<"u"&&b.title?wa:ka}let Ke=Ks()(m),se=typeof b=="object"&&ba(),L=m[0]&&Ws(m);return{c(){te&&te.c(),n=E(),Ke.c(),p=k("meta"),s=k("meta"),se&&se.c(),c=Pt(),f=E(),L&&L.c(),u=E(),_=k("small"),T=o("Data through "),B=o(U),_e=o("."),ue=E(),O=k("h2"),O.innerHTML=R,F=E(),S=k("ul"),y=k("li"),le=o("On time in full is "),x=o(P),ge=o(" against a "),Ve=o(ke),Nt=o(" target; gross margin is "),Xe=o(we),Wt=o(" against "),Ye=o(be),Kt=o(": bulk bags earn "),Je=o(ve),Vt=o(" against "),Ze=o(ye),Xt=o(" for 25 kg bags. At actual cost the margin is "),$e=o(qe),Yt=o("."),Jt=E(),ae=k("li"),Zt=o("Fermenters ran at "),et=o(Ee),$t=o(" of capacity over the last 12 months: room to grow."),tt=E(),N=k("h2"),N.innerHTML=Us,st=E(),W=k("ul"),M=k("li"),es=o("The plan is "),at=o(Te),ts=o(" accurate with "),rt=o(Le),ss=o(" bias ("),ot=o(He),as=o(" for bulk bags, "),lt=o(Me),rs=o(" for 25 kg bags); a statistical forecast scored "),mt=o(xe),os=o(", so the plan adds "),nt=o(Ce),ls=o(" points over it."),ms=E(),re=k("li"),ns=o("The CRM showed the beverage launch "),ct=o(Se),cs=o(" weeks before the orders came."),it=E(),K=k("h2"),K.innerHTML=zs,_t=E(),V=k("ul"),j=k("li"),is=o("The 2027 plan peaks at "),ut=o(Ae),_s=o(" of fermenter capacity; the weighted pipeline pushes it to "),pt=o(Ie),us=o("."),ps=E(),oe=k("li"),ds=o("Weeks over capacity in the near term: "),dt=o(Oe),fs=o(". Move one batch start a week later."),ft=E(),X=k("h2"),X.innerHTML=Bs,ht=E(),Y=k("ul"),z=k("li"),gt=o(Fe),hs=o(" of batches started on plan against a "),kt=o(Ue),gs=o(" target; the most common cause of a late start was "),wt=o(ze),ks=o("."),ws=E(),A=k("li"),bs=o("OEE is "),bt=o(Be),vs=o("; yield loss cost "),vt=o(Re),ys=o(" in the last 12 months, mostly from "),yt=o(je),qs=o(". "),qt=o(Ge),Es=o(" of powder lots passed QA first time."),Et=E(),J=k("h2"),J.innerHTML=Rs,Tt=E(),Z=k("ul"),G=k("li"),Ts=o("Glucose is "),Lt=o(Qe),Ls=o(" of material spend; nearly all price variance is the corn market (buying added "),Ht=o(De),Hs=o(")."),Ms=E(),me=k("li"),Mt=o(Pe),xs=o(" materials need ordering now."),xt=E(),$=k("h2"),$.innerHTML=js,Ct=E(),ee=k("ul"),ne=k("li"),ne.textContent=Gs,Cs=E(),Q=k("li"),Ss=o("Cash-to-cash is "),St=o(Ne),As=o(" days against a "),At=o(We),Is=o("-day target."),this.h()},l(e){te&&te.l(e),n=q(e);const a=Xs("svelte-2igo1p",document.head);Ke.l(a),p=g(a,"META",{name:!0,content:!0}),s=g(a,"META",{name:!0,content:!0}),se&&se.l(a),c=Pt(),a.forEach(l),f=q(e),L&&L.l(e),u=q(e),_=g(e,"SMALL",{});var It=H(_);T=r(It,"Data through "),B=r(It,U),_e=r(It,"."),It.forEach(l),ue=q(e),O=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(O)!=="svelte-1rnvsmo"&&(O.innerHTML=R),F=q(e),S=g(e,"UL",{class:!0});var Ot=H(S);y=g(Ot,"LI",{class:!0});var C=H(y);le=r(C,"On time in full is "),x=r(C,P),ge=r(C," against a "),Ve=r(C,ke),Nt=r(C," target; gross margin is "),Xe=r(C,we),Wt=r(C," against "),Ye=r(C,be),Kt=r(C,": bulk bags earn "),Je=r(C,ve),Vt=r(C," against "),Ze=r(C,ye),Xt=r(C," for 25 kg bags. At actual cost the margin is "),$e=r(C,qe),Yt=r(C,"."),C.forEach(l),Jt=q(Ot),ae=g(Ot,"LI",{class:!0});var Ft=H(ae);Zt=r(Ft,"Fermenters ran at "),et=r(Ft,Ee),$t=r(Ft," of capacity over the last 12 months: room to grow."),Ft.forEach(l),Ot.forEach(l),tt=q(e),N=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(N)!=="svelte-1czkd3q"&&(N.innerHTML=Us),st=q(e),W=g(e,"UL",{class:!0});var Ut=H(W);M=g(Ut,"LI",{class:!0});var I=H(M);es=r(I,"The plan is "),at=r(I,Te),ts=r(I," accurate with "),rt=r(I,Le),ss=r(I," bias ("),ot=r(I,He),as=r(I," for bulk bags, "),lt=r(I,Me),rs=r(I," for 25 kg bags); a statistical forecast scored "),mt=r(I,xe),os=r(I,", so the plan adds "),nt=r(I,Ce),ls=r(I," points over it."),I.forEach(l),ms=q(Ut),re=g(Ut,"LI",{class:!0});var zt=H(re);ns=r(zt,"The CRM showed the beverage launch "),ct=r(zt,Se),cs=r(zt," weeks before the orders came."),zt.forEach(l),Ut.forEach(l),it=q(e),K=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(K)!=="svelte-c0i49a"&&(K.innerHTML=zs),_t=q(e),V=g(e,"UL",{class:!0});var Bt=H(V);j=g(Bt,"LI",{class:!0});var pe=H(j);is=r(pe,"The 2027 plan peaks at "),ut=r(pe,Ae),_s=r(pe," of fermenter capacity; the weighted pipeline pushes it to "),pt=r(pe,Ie),us=r(pe,"."),pe.forEach(l),ps=q(Bt),oe=g(Bt,"LI",{class:!0});var Rt=H(oe);ds=r(Rt,"Weeks over capacity in the near term: "),dt=r(Rt,Oe),fs=r(Rt,". Move one batch start a week later."),Rt.forEach(l),Bt.forEach(l),ft=q(e),X=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(X)!=="svelte-18hcm4i"&&(X.innerHTML=Bs),ht=q(e),Y=g(e,"UL",{class:!0});var jt=H(Y);z=g(jt,"LI",{class:!0});var ce=H(z);gt=r(ce,Fe),hs=r(ce," of batches started on plan against a "),kt=r(ce,Ue),gs=r(ce," target; the most common cause of a late start was "),wt=r(ce,ze),ks=r(ce,"."),ce.forEach(l),ws=q(jt),A=g(jt,"LI",{class:!0});var D=H(A);bs=r(D,"OEE is "),bt=r(D,Be),vs=r(D,"; yield loss cost "),vt=r(D,Re),ys=r(D," in the last 12 months, mostly from "),yt=r(D,je),qs=r(D,". "),qt=r(D,Ge),Es=r(D," of powder lots passed QA first time."),D.forEach(l),jt.forEach(l),Et=q(e),J=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(J)!=="svelte-1xxe2wx"&&(J.innerHTML=Rs),Tt=q(e),Z=g(e,"UL",{class:!0});var Gt=H(Z);G=g(Gt,"LI",{class:!0});var de=H(G);Ts=r(de,"Glucose is "),Lt=r(de,Qe),Ls=r(de," of material spend; nearly all price variance is the corn market (buying added "),Ht=r(de,De),Hs=r(de,")."),de.forEach(l),Ms=q(Gt),me=g(Gt,"LI",{class:!0});var Os=H(me);Mt=r(Os,Pe),xs=r(Os," materials need ordering now."),Os.forEach(l),Gt.forEach(l),xt=q(e),$=g(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie($)!=="svelte-1014mwl"&&($.innerHTML=js),Ct=q(e),ee=g(e,"UL",{class:!0});var Qt=H(ee);ne=g(Qt,"LI",{class:!0,"data-svelte-h":!0}),ie(ne)!=="svelte-16f4upn"&&(ne.textContent=Gs),Cs=q(Qt),Q=g(Qt,"LI",{class:!0});var fe=H(Q);Ss=r(fe,"Cash-to-cash is "),St=r(fe,Ne),As=r(fe," days against a "),At=r(fe,We),Is=r(fe,"-day target."),fe.forEach(l),Qt.forEach(l),this.h()},h(){i(p,"name","twitter:card"),i(p,"content","summary_large_image"),i(s,"name","twitter:site"),i(s,"content","@evidence_dev"),i(O,"class","markdown"),i(O,"id","sop-summary"),i(y,"class","markdown"),i(ae,"class","markdown"),i(S,"class","markdown"),i(N,"class","markdown"),i(N,"id","demand-planning"),i(M,"class","markdown"),i(re,"class","markdown"),i(W,"class","markdown"),i(K,"class","markdown"),i(K,"id","supply-planning"),i(j,"class","markdown"),i(oe,"class","markdown"),i(V,"class","markdown"),i(X,"class","markdown"),i(X,"id","production-planning"),i(z,"class","markdown"),i(A,"class","markdown"),i(Y,"class","markdown"),i(J,"class","markdown"),i(J,"id","materials--suppliers"),i(G,"class","markdown"),i(me,"class","markdown"),i(Z,"class","markdown"),i($,"class","markdown"),i($,"id","inventory--working-capital"),i(ne,"class","markdown"),i(Q,"class","markdown"),i(ee,"class","markdown")},m(e,a){te&&te.m(e,a),d(e,n,a),Ke.m(document.head,null),t(document.head,p),t(document.head,s),se&&se.m(document.head,null),t(document.head,c),d(e,f,a),L&&L.m(e,a),d(e,u,a),d(e,_,a),t(_,T),t(_,B),t(_,_e),d(e,ue,a),d(e,O,a),d(e,F,a),d(e,S,a),t(S,y),t(y,le),t(y,x),t(y,ge),t(y,Ve),t(y,Nt),t(y,Xe),t(y,Wt),t(y,Ye),t(y,Kt),t(y,Je),t(y,Vt),t(y,Ze),t(y,Xt),t(y,$e),t(y,Yt),t(S,Jt),t(S,ae),t(ae,Zt),t(ae,et),t(ae,$t),d(e,tt,a),d(e,N,a),d(e,st,a),d(e,W,a),t(W,M),t(M,es),t(M,at),t(M,ts),t(M,rt),t(M,ss),t(M,ot),t(M,as),t(M,lt),t(M,rs),t(M,mt),t(M,os),t(M,nt),t(M,ls),t(W,ms),t(W,re),t(re,ns),t(re,ct),t(re,cs),d(e,it,a),d(e,K,a),d(e,_t,a),d(e,V,a),t(V,j),t(j,is),t(j,ut),t(j,_s),t(j,pt),t(j,us),t(V,ps),t(V,oe),t(oe,ds),t(oe,dt),t(oe,fs),d(e,ft,a),d(e,X,a),d(e,ht,a),d(e,Y,a),t(Y,z),t(z,gt),t(z,hs),t(z,kt),t(z,gs),t(z,wt),t(z,ks),t(Y,ws),t(Y,A),t(A,bs),t(A,bt),t(A,vs),t(A,vt),t(A,ys),t(A,yt),t(A,qs),t(A,qt),t(A,Es),d(e,Et,a),d(e,J,a),d(e,Tt,a),d(e,Z,a),t(Z,G),t(G,Ts),t(G,Lt),t(G,Ls),t(G,Ht),t(G,Hs),t(Z,Ms),t(Z,me),t(me,Mt),t(me,xs),d(e,xt,a),d(e,$,a),d(e,Ct,a),d(e,ee,a),t(ee,ne),t(ee,Cs),t(ee,Q),t(Q,Ss),t(Q,St),t(Q,As),t(Q,At),t(Q,Is),h=!0},p(e,[a]){typeof b<"u"&&b.title&&b.hide_title!==!0&&te.p(e,a),Ke.p(e,a),typeof b=="object"&&se.p(e,a),e[0]?L?(L.p(e,a),a&1&&Dt(L,1)):(L=Ws(e),L.c(),Dt(L,1),L.m(u.parentNode,u)):L&&(ma(),Fs(L,1,1,()=>{L=null}),sa()),(!h||a&2)&&U!==(U=e[1].as_of+"")&&w(B,U),(!h||a&2)&&P!==(P=e[1].otif+"")&&w(x,P),(!h||a&2)&&ke!==(ke=e[1].otif_target+"")&&w(Ve,ke),(!h||a&2)&&we!==(we=e[1].gross_margin+"")&&w(Xe,we),(!h||a&2)&&be!==(be=e[1].gross_margin_target+"")&&w(Ye,be),(!h||a&2)&&ve!==(ve=e[1].gm_bulk+"")&&w(Je,ve),(!h||a&2)&&ye!==(ye=e[1].gm_bag+"")&&w(Ze,ye),(!h||a&2)&&qe!==(qe=e[1].gm_actual+"")&&w($e,qe),(!h||a&2)&&Ee!==(Ee=e[1].utilization+"")&&w(et,Ee),(!h||a&2)&&Te!==(Te=e[1].forecast_accuracy+"")&&w(at,Te),(!h||a&2)&&Le!==(Le=e[1].bias+"")&&w(rt,Le),(!h||a&2)&&He!==(He=e[1].acc_bulk+"")&&w(ot,He),(!h||a&2)&&Me!==(Me=e[1].acc_bag+"")&&w(lt,Me),(!h||a&2)&&xe!==(xe=e[1].stat_accuracy+"")&&w(mt,xe),(!h||a&2)&&Ce!==(Ce=e[1].fva_pts+"")&&w(nt,Ce),(!h||a&2)&&Se!==(Se=e[1].launch_lead_weeks+"")&&w(ct,Se),(!h||a&2)&&Ae!==(Ae=e[1].peak_plan+"")&&w(ut,Ae),(!h||a&2)&&Ie!==(Ie=e[1].peak_weighted+"")&&w(pt,Ie),(!h||a&2)&&Oe!==(Oe=e[1].weeks_over_capacity+"")&&w(dt,Oe),(!h||a&2)&&Fe!==(Fe=e[1].attainment+"")&&w(gt,Fe),(!h||a&2)&&Ue!==(Ue=e[1].attainment_target+"")&&w(kt,Ue),(!h||a&2)&&ze!==(ze=e[1].top_late_reason+"")&&w(wt,ze),(!h||a&2)&&Be!==(Be=e[1].oee+"")&&w(bt,Be),(!h||a&2)&&Re!==(Re=e[1].yield_loss_usd+"")&&w(vt,Re),(!h||a&2)&&je!==(je=e[1].top_loss_cause+"")&&w(yt,je),(!h||a&2)&&Ge!==(Ge=e[1].right_first_time+"")&&w(qt,Ge),(!h||a&2)&&Qe!==(Qe=e[1].glucose_share+"")&&w(Lt,Qe),(!h||a&2)&&De!==(De=e[1].buying_var_usd+"")&&w(Ht,De),(!h||a&2)&&Pe!==(Pe=e[1].orders_now+"")&&w(Mt,Pe),(!h||a&2)&&Ne!==(Ne=e[1].cash_to_cash+"")&&w(St,Ne),(!h||a&2)&&We!==(We=e[1].cash_to_cash_target+"")&&w(At,We)},i(e){h||(Dt(L),h=!0)},o(e){Fs(L),h=!1},d(e){e&&(l(n),l(f),l(u),l(_),l(ue),l(O),l(F),l(S),l(tt),l(N),l(st),l(W),l(it),l(K),l(_t),l(V),l(ft),l(X),l(ht),l(Y),l(Et),l(J),l(Tt),l(Z),l(xt),l($),l(Ct),l(ee)),te&&te.d(e),Ke.d(e),l(p),l(s),se&&se.d(e),l(c),L&&L.d(e)}}}const b={title:"Analysis notes"};function Ea(m,n,p){let s,c,f,u;Qs(m,fa,x=>p(9,f=x)),Qs(m,Ps,x=>p(15,u=x));let{data:_}=n,{data:T={},customFormattingSettings:U,__db:B,inputs:_e}=_;Ys(Ps,u="fac15ed44baedbfb39549b94aead4abd",u);let ue=na(pa(_e));Js(ue.subscribe(x=>_e=x)),Zs(ua,{getCustomFormats:()=>U.customFormats||[]});const O=(x,ge)=>da(B.query,x,{query_name:ge});ca(O),f.params,$s(()=>!0);let R={initialData:void 0,initialError:void 0},F=Ns`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`;T.findings_data&&(T.findings_data instanceof Error?R.initialError=T.findings_data:R.initialData=T.findings_data,T.findings_columns&&(R.knownColumns=T.findings_columns));let y,le=!1;const P=ia.createReactive({callback:x=>{p(0,y=x)},execFn:O},{id:"findings",...R});return P(S,{noResolve:F,...R}),globalThis[Symbol.for("findings")]={get value(){return y}},m.$$set=x=>{"data"in x&&p(2,_=x.data)},m.$$.update=()=>{m.$$.dirty&4&&p(3,{data:T={},customFormattingSettings:U,__db:B}=_,T),m.$$.dirty&8&&_a.set(Object.keys(T).length>0),m.$$.dirty&512&&f.params,m.$$.dirty&240&&(F||!le?F||(P(S,{noResolve:F,...R}),p(7,le=!0)):P(S,{noResolve:F})),m.$$.dirty&1&&p(8,s=(y==null?void 0:y[0])??{}),m.$$.dirty&256&&p(1,c={as_of:v(s.as_of,"mmmm yyyy"),stat_accuracy:v(s.stat_accuracy,"pct0"),oee:v(s.oee,"pct0"),gm_bag:v(s.gm_bag,"pct0"),gm_bulk:v(s.gm_bulk,"pct0"),otif:v(s.otif,"pct1"),otif_target:v(s.otif_target,"pct0"),gross_margin:v(s.gross_margin,"pct1"),gross_margin_target:v(s.gross_margin_target,"pct0"),utilization:v(s.utilization,"pct0"),forecast_accuracy:v(s.forecast_accuracy,"pct0"),bias:v(s.bias,"pct1"),launch_lead_weeks:v(s.launch_lead_weeks,"num0"),peak_plan:v(s.peak_plan,"pct0"),peak_weighted:v(s.peak_weighted,"pct0"),weeks_over_capacity:v(s.weeks_over_capacity,"num0"),attainment:v(s.attainment,"pct1"),attainment_target:v(s.attainment_target,"pct0"),yield_loss_usd:v(s.yield_loss_usd,"usd0k"),glucose_share:v(s.glucose_share,"pct0"),buying_var_usd:v(s.buying_var_usd,"usd1k"),orders_now:v(s.orders_now,"num0"),cash_to_cash:v(s.cash_to_cash,"num0"),cash_to_cash_target:v(s.cash_to_cash_target,"num0"),least_accurate_customer:s.least_accurate_customer??"",top_late_reason:s.top_late_reason??"",top_loss_cause:s.top_loss_cause??"",gm_actual:v(s.gm_actual,"pct1"),fva_pts:s.stat_accuracy==null?"-":v((s.plan_accuracy_same_months-s.stat_accuracy)*100,"num1"),right_first_time:v(s.right_first_time,"pct0"),qa_retests:v(s.qa_retests,"num0"),acc_bag:v(s.acc_bag,"pct0"),acc_bulk:v(s.acc_bulk,"pct0")})},p(5,F=Ns`-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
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
    (select month from latest)                                                    as as_of`),[y,c,_,T,R,F,S,le,s,f]}class Ia extends ea{constructor(n){super(),ta(this,n,Ea,qa,Vs,{data:2})}}export{Ia as component};
