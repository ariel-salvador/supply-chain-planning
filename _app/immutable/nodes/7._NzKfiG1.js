import{s as st,d as l,i as c,a as Le,b,c as p,h as ot,e as x,f as Ae,g as te,j as g,k as M,l as Xe,m as nt,o as mt,n as lt,p as it,q as _e,r as ut,t as _t,u as ct}from"../chunks/scheduler.Dnia0ceK.js";import{S as ft,i as dt,d as $,t as y,a as d,c as qe,m as T,b as C,e as R,g as Ee}from"../chunks/index.B39gTGF3.js";import{D as Ye,C as re}from"../chunks/VennDiagram.svelte_svelte_type_style_lang._t2btTk7.js";import{w as pt}from"../chunks/entry.qJUZ5Hw4.js";import{e as gt,s as yt,Q as Fe,p as kt,a as Be,r as Ke,C as ht}from"../chunks/inferColumnTypes.CQoAc7yR.js";import{h as W}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as wt}from"../chunks/stores.nSW0KNC0.js";import{Q as xe}from"../chunks/QueryViewer.cecNmMxC.js";import{B as Ve}from"../chunks/BarChart.qGKi0t2W.js";import{L as Ze}from"../chunks/LineChart.CSdV9ofv.js";import{R as Oe}from"../chunks/ReferenceLine.5dJwrgBl.js";import{p as bt}from"../chunks/profile.BW8tN6E9.js";function vt(i){let r,a=k.title+"",t;return{c(){r=M("h1"),t=ct(a),this.h()},l(n){r=x(n,"H1",{class:!0});var o=ut(r);t=_t(o,a),o.forEach(l),this.h()},h(){b(r,"class","title")},m(n,o){c(n,r,o),Le(r,t)},p:_e,d(n){n&&l(r)}}}function $t(i){return{c(){this.h()},l(r){this.h()},h(){document.title="Evidence"},m:_e,p:_e,d:_e}}function Tt(i){let r,a,t,n,o;return document.title=r=k.title,{c(){a=g(),t=M("meta"),n=g(),o=M("meta"),this.h()},l(s){a=p(s),t=x(s,"META",{property:!0,content:!0}),n=p(s),o=x(s,"META",{name:!0,content:!0}),this.h()},h(){var s,_;b(t,"property","og:title"),b(t,"content",((s=k.og)==null?void 0:s.title)??k.title),b(o,"name","twitter:title"),b(o,"content",((_=k.og)==null?void 0:_.title)??k.title)},m(s,_){c(s,a,_),c(s,t,_),c(s,n,_),c(s,o,_)},p(s,_){_&0&&r!==(r=k.title)&&(document.title=r)},d(s){s&&(l(a),l(t),l(n),l(o))}}}function Ct(i){var o,s;let r,a,t=(k.description||((o=k.og)==null?void 0:o.description))&&Rt(),n=((s=k.og)==null?void 0:s.image)&&qt();return{c(){t&&t.c(),r=g(),n&&n.c(),a=Ae()},l(_){t&&t.l(_),r=p(_),n&&n.l(_),a=Ae()},m(_,h){t&&t.m(_,h),c(_,r,h),n&&n.m(_,h),c(_,a,h)},p(_,h){var v,F;(k.description||(v=k.og)!=null&&v.description)&&t.p(_,h),(F=k.og)!=null&&F.image&&n.p(_,h)},d(_){_&&(l(r),l(a)),t&&t.d(_),n&&n.d(_)}}}function Rt(i){let r,a,t,n,o;return{c(){r=M("meta"),a=g(),t=M("meta"),n=g(),o=M("meta"),this.h()},l(s){r=x(s,"META",{name:!0,content:!0}),a=p(s),t=x(s,"META",{property:!0,content:!0}),n=p(s),o=x(s,"META",{name:!0,content:!0}),this.h()},h(){var s,_,h;b(r,"name","description"),b(r,"content",k.description??((s=k.og)==null?void 0:s.description)),b(t,"property","og:description"),b(t,"content",((_=k.og)==null?void 0:_.description)??k.description),b(o,"name","twitter:description"),b(o,"content",((h=k.og)==null?void 0:h.description)??k.description)},m(s,_){c(s,r,_),c(s,a,_),c(s,t,_),c(s,n,_),c(s,o,_)},p:_e,d(s){s&&(l(r),l(a),l(t),l(n),l(o))}}}function qt(i){let r,a,t;return{c(){r=M("meta"),a=g(),t=M("meta"),this.h()},l(n){r=x(n,"META",{property:!0,content:!0}),a=p(n),t=x(n,"META",{name:!0,content:!0}),this.h()},h(){var n,o;b(r,"property","og:image"),b(r,"content",Be((n=k.og)==null?void 0:n.image)),b(t,"name","twitter:image"),b(t,"content",Be((o=k.og)==null?void 0:o.image))},m(n,o){c(n,r,o),c(n,a,o),c(n,t,o)},p:_e,d(n){n&&(l(r),l(a),l(t))}}}function Ge(i){let r,a;return r=new xe({props:{queryID:"acc",queryResult:i[0]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&1&&(o.queryResult=t[0]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function Je(i){let r,a;return r=new xe({props:{queryID:"tsig",queryResult:i[1]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&2&&(o.queryResult=t[1]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function We(i){let r,a;return r=new xe({props:{queryID:"fva_year",queryResult:i[2]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&4&&(o.queryResult=t[2]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function et(i){let r,a;return r=new xe({props:{queryID:"by_customer",queryResult:i[3]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&8&&(o.queryResult=t[3]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function tt(i){let r,a;return r=new xe({props:{queryID:"by_sku",queryResult:i[4]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&16&&(o.queryResult=t[4]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function rt(i){let r,a;return r=new xe({props:{queryID:"sku_monthly",queryResult:i[5]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&32&&(o.queryResult=t[5]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function Et(i){let r,a;return r=new Oe({props:{data:i[0].slice(0,1),y:"target",label:"Target",color:"warning",lineType:"dashed"}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&1&&(o.data=t[0].slice(0,1)),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function Ft(i){let r,a,t,n;return r=new Oe({props:{y:"4",label:"+4: under-forecasting",color:"negative",lineType:"dashed"}}),t=new Oe({props:{y:"-4",label:"−4: over-forecasting",color:"negative",lineType:"dashed"}}),{c(){R(r.$$.fragment),a=g(),R(t.$$.fragment)},l(o){C(r.$$.fragment,o),a=p(o),C(t.$$.fragment,o)},m(o,s){T(r,o,s),c(o,a,s),T(t,o,s),n=!0},p:_e,i(o){n||(d(r.$$.fragment,o),d(t.$$.fragment,o),n=!0)},o(o){y(r.$$.fragment,o),y(t.$$.fragment,o),n=!1},d(o){o&&l(a),$(r,o),$(t,o)}}}function xt(i){let r,a,t,n,o,s,_,h,v,F,u,w;return r=new re({props:{id:"customer",title:"Customer"}}),t=new re({props:{id:"xyz",title:"Segment"}}),o=new re({props:{id:"accuracy",fmt:"pct1",title:"Accuracy"}}),_=new re({props:{id:"bias",fmt:"pct1",title:"Bias"}}),v=new re({props:{id:"order_variability",fmt:"pct0",title:"Variability"}}),u=new re({props:{id:"tonnes",fmt:"num0",title:"Orders (t)"}}),{c(){R(r.$$.fragment),a=g(),R(t.$$.fragment),n=g(),R(o.$$.fragment),s=g(),R(_.$$.fragment),h=g(),R(v.$$.fragment),F=g(),R(u.$$.fragment)},l(f){C(r.$$.fragment,f),a=p(f),C(t.$$.fragment,f),n=p(f),C(o.$$.fragment,f),s=p(f),C(_.$$.fragment,f),h=p(f),C(v.$$.fragment,f),F=p(f),C(u.$$.fragment,f)},m(f,E){T(r,f,E),c(f,a,E),T(t,f,E),c(f,n,E),T(o,f,E),c(f,s,E),T(_,f,E),c(f,h,E),T(v,f,E),c(f,F,E),T(u,f,E),w=!0},p:_e,i(f){w||(d(r.$$.fragment,f),d(t.$$.fragment,f),d(o.$$.fragment,f),d(_.$$.fragment,f),d(v.$$.fragment,f),d(u.$$.fragment,f),w=!0)},o(f){y(r.$$.fragment,f),y(t.$$.fragment,f),y(o.$$.fragment,f),y(_.$$.fragment,f),y(v.$$.fragment,f),y(u.$$.fragment,f),w=!1},d(f){f&&(l(a),l(n),l(s),l(h),l(F)),$(r,f),$(t,f),$(o,f),$(_,f),$(v,f),$(u,f)}}}function Mt(i){let r,a,t,n,o,s,_,h,v,F;return r=new re({props:{id:"pack",title:"SKU"}}),t=new re({props:{id:"mix",title:"Share of orders",fmt:"pct0"}}),o=new re({props:{id:"accuracy",title:"Accuracy",fmt:"pct1"}}),_=new re({props:{id:"bias",title:"Bias",fmt:"pct1"}}),v=new re({props:{id:"tonnes",title:"Orders (t)",fmt:"num0"}}),{c(){R(r.$$.fragment),a=g(),R(t.$$.fragment),n=g(),R(o.$$.fragment),s=g(),R(_.$$.fragment),h=g(),R(v.$$.fragment)},l(u){C(r.$$.fragment,u),a=p(u),C(t.$$.fragment,u),n=p(u),C(o.$$.fragment,u),s=p(u),C(_.$$.fragment,u),h=p(u),C(v.$$.fragment,u)},m(u,w){T(r,u,w),c(u,a,w),T(t,u,w),c(u,n,w),T(o,u,w),c(u,s,w),T(_,u,w),c(u,h,w),T(v,u,w),F=!0},p:_e,i(u){F||(d(r.$$.fragment,u),d(t.$$.fragment,u),d(o.$$.fragment,u),d(_.$$.fragment,u),d(v.$$.fragment,u),F=!0)},o(u){y(r.$$.fragment,u),y(t.$$.fragment,u),y(o.$$.fragment,u),y(_.$$.fragment,u),y(v.$$.fragment,u),F=!1},d(u){u&&(l(a),l(n),l(s),l(h)),$(r,u),$(t,u),$(o,u),$(_,u),$(v,u)}}}function St(i){let r,a,t,n,o,s,_,h,v,F,u,w,f="Detail behind the Demand planning tiles.",E,P,ve='<a href="#forecast-accuracy-trend">Forecast Accuracy Trend</a>',ce,N,ae="Descriptive · each month and rolling 12 months",se,B,fe,j,oe='<a href="#tracking-signal">Tracking Signal</a>',K,Q,$e="Diagnostic · rolling 12 months · outside ±4, re-fit the forecast",de,V,Z,U,pe='<a href="#forecast-value-added-fva">Forecast Value Added (FVA)</a>',ge,ee,Te="Diagnostic · plan accuracy vs two naive forecasts",G,z,ne,X,Ce='<a href="#accuracy-by-customer">Accuracy by Customer</a>',ye,O,me="Diagnostic · last 12 months · XYZ by order variability",le,J,ke,Y,q='<a href="#accuracy-by-sku">Accuracy by SKU</a>',Re,be,Pe="Descriptive · orders by SKU and last 12 months' accuracy",Se,he,De,we,He,ie=typeof k<"u"&&k.title&&k.hide_title!==!0&&vt();function at(e,m){return typeof k<"u"&&k.title?Tt:$t}let Me=at()(i),ue=typeof k=="object"&&Ct(),S=i[0]&&Ge(i),D=i[1]&&Je(i),H=i[2]&&We(i),L=i[3]&&et(i),A=i[4]&&tt(i),I=i[5]&&rt(i);return B=new Ze({props:{data:i[0],x:"month",y:["accuracy","accuracy_12m"],yFmt:"pct0",yMin:"0.5",colorPalette:["#236aa4","#9ec5e3"],title:"Forecast accuracy vs target",$$slots:{default:[Et]},$$scope:{ctx:i}}}),V=new Ze({props:{data:i[1],x:"month",y:"tracking_signal",yFmt:"num1",colorPalette:["#236aa4"],yMin:"-5",yMax:"5",title:"Tracking signal",$$slots:{default:[Ft]},$$scope:{ctx:i}}}),z=new Ve({props:{data:i[2],x:"year",y:["our_plan","same_month_last_year","last_month"],type:"grouped",sort:"false",yFmt:"pct0",yMin:"0.6",colorPalette:["#236aa4","#9ec5e3","#c9d6e3"],title:"Plan vs naive forecasts"}}),J=new Ye({props:{data:i[3],rows:"5",$$slots:{default:[xt]},$$scope:{ctx:i}}}),he=new Ve({props:{data:i[5],x:"month",y:"orders_t",series:"pack",type:"stacked",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4","#e8590c"],title:"Orders by SKU"}}),we=new Ye({props:{data:i[4],rows:"2",$$slots:{default:[Mt]},$$scope:{ctx:i}}}),{c(){ie&&ie.c(),r=g(),Me.c(),a=M("meta"),t=M("meta"),ue&&ue.c(),n=Ae(),o=g(),S&&S.c(),s=g(),D&&D.c(),_=g(),H&&H.c(),h=g(),L&&L.c(),v=g(),A&&A.c(),F=g(),I&&I.c(),u=g(),w=M("small"),w.textContent=f,E=g(),P=M("h2"),P.innerHTML=ve,ce=g(),N=M("small"),N.textContent=ae,se=g(),R(B.$$.fragment),fe=g(),j=M("h2"),j.innerHTML=oe,K=g(),Q=M("small"),Q.textContent=$e,de=g(),R(V.$$.fragment),Z=g(),U=M("h2"),U.innerHTML=pe,ge=g(),ee=M("small"),ee.textContent=Te,G=g(),R(z.$$.fragment),ne=g(),X=M("h2"),X.innerHTML=Ce,ye=g(),O=M("small"),O.textContent=me,le=g(),R(J.$$.fragment),ke=g(),Y=M("h2"),Y.innerHTML=q,Re=g(),be=M("small"),be.textContent=Pe,Se=g(),R(he.$$.fragment),De=g(),R(we.$$.fragment),this.h()},l(e){ie&&ie.l(e),r=p(e);const m=ot("svelte-2igo1p",document.head);Me.l(m),a=x(m,"META",{name:!0,content:!0}),t=x(m,"META",{name:!0,content:!0}),ue&&ue.l(m),n=Ae(),m.forEach(l),o=p(e),S&&S.l(e),s=p(e),D&&D.l(e),_=p(e),H&&H.l(e),h=p(e),L&&L.l(e),v=p(e),A&&A.l(e),F=p(e),I&&I.l(e),u=p(e),w=x(e,"SMALL",{"data-svelte-h":!0}),te(w)!=="svelte-1pzrlpr"&&(w.textContent=f),E=p(e),P=x(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(P)!=="svelte-sw7d6f"&&(P.innerHTML=ve),ce=p(e),N=x(e,"SMALL",{"data-svelte-h":!0}),te(N)!=="svelte-1321wv8"&&(N.textContent=ae),se=p(e),C(B.$$.fragment,e),fe=p(e),j=x(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(j)!=="svelte-biuk9j"&&(j.innerHTML=oe),K=p(e),Q=x(e,"SMALL",{"data-svelte-h":!0}),te(Q)!=="svelte-1giz4or"&&(Q.textContent=$e),de=p(e),C(V.$$.fragment,e),Z=p(e),U=x(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(U)!=="svelte-1xal1ko"&&(U.innerHTML=pe),ge=p(e),ee=x(e,"SMALL",{"data-svelte-h":!0}),te(ee)!=="svelte-zgzbga"&&(ee.textContent=Te),G=p(e),C(z.$$.fragment,e),ne=p(e),X=x(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(X)!=="svelte-1sub00i"&&(X.innerHTML=Ce),ye=p(e),O=x(e,"SMALL",{"data-svelte-h":!0}),te(O)!=="svelte-1gbjpl3"&&(O.textContent=me),le=p(e),C(J.$$.fragment,e),ke=p(e),Y=x(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(Y)!=="svelte-tw1mtp"&&(Y.innerHTML=q),Re=p(e),be=x(e,"SMALL",{"data-svelte-h":!0}),te(be)!=="svelte-1ecezz5"&&(be.textContent=Pe),Se=p(e),C(he.$$.fragment,e),De=p(e),C(we.$$.fragment,e),this.h()},h(){b(a,"name","twitter:card"),b(a,"content","summary_large_image"),b(t,"name","twitter:site"),b(t,"content","@evidence_dev"),b(P,"class","markdown"),b(P,"id","forecast-accuracy-trend"),b(j,"class","markdown"),b(j,"id","tracking-signal"),b(U,"class","markdown"),b(U,"id","forecast-value-added-fva"),b(X,"class","markdown"),b(X,"id","accuracy-by-customer"),b(Y,"class","markdown"),b(Y,"id","accuracy-by-sku")},m(e,m){ie&&ie.m(e,m),c(e,r,m),Me.m(document.head,null),Le(document.head,a),Le(document.head,t),ue&&ue.m(document.head,null),Le(document.head,n),c(e,o,m),S&&S.m(e,m),c(e,s,m),D&&D.m(e,m),c(e,_,m),H&&H.m(e,m),c(e,h,m),L&&L.m(e,m),c(e,v,m),A&&A.m(e,m),c(e,F,m),I&&I.m(e,m),c(e,u,m),c(e,w,m),c(e,E,m),c(e,P,m),c(e,ce,m),c(e,N,m),c(e,se,m),T(B,e,m),c(e,fe,m),c(e,j,m),c(e,K,m),c(e,Q,m),c(e,de,m),T(V,e,m),c(e,Z,m),c(e,U,m),c(e,ge,m),c(e,ee,m),c(e,G,m),T(z,e,m),c(e,ne,m),c(e,X,m),c(e,ye,m),c(e,O,m),c(e,le,m),T(J,e,m),c(e,ke,m),c(e,Y,m),c(e,Re,m),c(e,be,m),c(e,Se,m),T(he,e,m),c(e,De,m),T(we,e,m),He=!0},p(e,m){typeof k<"u"&&k.title&&k.hide_title!==!0&&ie.p(e,m),Me.p(e,m),typeof k=="object"&&ue.p(e,m),e[0]?S?(S.p(e,m),m[0]&1&&d(S,1)):(S=Ge(e),S.c(),d(S,1),S.m(s.parentNode,s)):S&&(Ee(),y(S,1,1,()=>{S=null}),qe()),e[1]?D?(D.p(e,m),m[0]&2&&d(D,1)):(D=Je(e),D.c(),d(D,1),D.m(_.parentNode,_)):D&&(Ee(),y(D,1,1,()=>{D=null}),qe()),e[2]?H?(H.p(e,m),m[0]&4&&d(H,1)):(H=We(e),H.c(),d(H,1),H.m(h.parentNode,h)):H&&(Ee(),y(H,1,1,()=>{H=null}),qe()),e[3]?L?(L.p(e,m),m[0]&8&&d(L,1)):(L=et(e),L.c(),d(L,1),L.m(v.parentNode,v)):L&&(Ee(),y(L,1,1,()=>{L=null}),qe()),e[4]?A?(A.p(e,m),m[0]&16&&d(A,1)):(A=tt(e),A.c(),d(A,1),A.m(F.parentNode,F)):A&&(Ee(),y(A,1,1,()=>{A=null}),qe()),e[5]?I?(I.p(e,m),m[0]&32&&d(I,1)):(I=rt(e),I.c(),d(I,1),I.m(u.parentNode,u)):I&&(Ee(),y(I,1,1,()=>{I=null}),qe());const Ie={};m[0]&1&&(Ie.data=e[0]),m[0]&1|m[1]&131072&&(Ie.$$scope={dirty:m,ctx:e}),B.$set(Ie);const Ue={};m[0]&2&&(Ue.data=e[1]),m[1]&131072&&(Ue.$$scope={dirty:m,ctx:e}),V.$set(Ue);const je={};m[0]&4&&(je.data=e[2]),z.$set(je);const ze={};m[0]&8&&(ze.data=e[3]),m[1]&131072&&(ze.$$scope={dirty:m,ctx:e}),J.$set(ze);const Qe={};m[0]&32&&(Qe.data=e[5]),he.$set(Qe);const Ne={};m[0]&16&&(Ne.data=e[4]),m[1]&131072&&(Ne.$$scope={dirty:m,ctx:e}),we.$set(Ne)},i(e){He||(d(S),d(D),d(H),d(L),d(A),d(I),d(B.$$.fragment,e),d(V.$$.fragment,e),d(z.$$.fragment,e),d(J.$$.fragment,e),d(he.$$.fragment,e),d(we.$$.fragment,e),He=!0)},o(e){y(S),y(D),y(H),y(L),y(A),y(I),y(B.$$.fragment,e),y(V.$$.fragment,e),y(z.$$.fragment,e),y(J.$$.fragment,e),y(he.$$.fragment,e),y(we.$$.fragment,e),He=!1},d(e){e&&(l(r),l(o),l(s),l(_),l(h),l(v),l(F),l(u),l(w),l(E),l(P),l(ce),l(N),l(se),l(fe),l(j),l(K),l(Q),l(de),l(Z),l(U),l(ge),l(ee),l(G),l(ne),l(X),l(ye),l(O),l(le),l(ke),l(Y),l(Re),l(be),l(Se),l(De)),ie&&ie.d(e),Me.d(e),l(a),l(t),ue&&ue.d(e),l(n),S&&S.d(e),D&&D.d(e),H&&H.d(e),L&&L.d(e),A&&A.d(e),I&&I.d(e),$(B,e),$(V,e),$(z,e),$(J,e),$(he,e),$(we,e)}}}const k={title:"Forecast accuracy"};function Dt(i,r,a){let t,n;Xe(i,wt,q=>a(32,t=q)),Xe(i,Ke,q=>a(38,n=q));let{data:o}=r,{data:s={},customFormattingSettings:_,__db:h,inputs:v}=o;nt(Ke,n="ffc3c9b767bc64310a3d1b3837f09ffb",n);let F=gt(pt(v));mt(F.subscribe(q=>v=q)),lt(ht,{getCustomFormats:()=>_.customFormats||[]});const u=(q,Re)=>bt(h.query,q,{query_name:Re});yt(u),t.params,it(()=>!0);let w={initialData:void 0,initialError:void 0},f=W`with m as (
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
order by month`,E=`with m as (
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
order by month`;s.acc_data&&(s.acc_data instanceof Error?w.initialError=s.acc_data:w.initialData=s.acc_data,s.acc_columns&&(w.knownColumns=s.acc_columns));let P,ve=!1;const ce=Fe.createReactive({callback:q=>{a(0,P=q)},execFn:u},{id:"acc",...w});ce(E,{noResolve:f,...w}),globalThis[Symbol.for("acc")]={get value(){return P}};let N={initialData:void 0,initialError:void 0},ae=W`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`,se=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`;s.tsig_data&&(s.tsig_data instanceof Error?N.initialError=s.tsig_data:N.initialData=s.tsig_data,s.tsig_columns&&(N.knownColumns=s.tsig_columns));let B,fe=!1;const j=Fe.createReactive({callback:q=>{a(1,B=q)},execFn:u},{id:"tsig",...N});j(se,{noResolve:ae,...N}),globalThis[Symbol.for("tsig")]={get value(){return B}};let oe={initialData:void 0,initialError:void 0},K=W`with m as (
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
group by 1 order by 1`,Q=`with m as (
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
group by 1 order by 1`;s.fva_year_data&&(s.fva_year_data instanceof Error?oe.initialError=s.fva_year_data:oe.initialData=s.fva_year_data,s.fva_year_columns&&(oe.knownColumns=s.fva_year_columns));let $e,de=!1;const V=Fe.createReactive({callback:q=>{a(2,$e=q)},execFn:u},{id:"fva_year",...oe});V(Q,{noResolve:K,...oe}),globalThis[Symbol.for("fva_year")]={get value(){return $e}};let Z={initialData:void 0,initialError:void 0},U=W`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`,pe=`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`;s.by_customer_data&&(s.by_customer_data instanceof Error?Z.initialError=s.by_customer_data:Z.initialData=s.by_customer_data,s.by_customer_columns&&(Z.knownColumns=s.by_customer_columns));let ge,ee=!1;const Te=Fe.createReactive({callback:q=>{a(3,ge=q)},execFn:u},{id:"by_customer",...Z});Te(pe,{noResolve:U,...Z}),globalThis[Symbol.for("by_customer")]={get value(){return ge}};let G={initialData:void 0,initialError:void 0},z=W`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc`,ne=`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc`;s.by_sku_data&&(s.by_sku_data instanceof Error?G.initialError=s.by_sku_data:G.initialData=s.by_sku_data,s.by_sku_columns&&(G.knownColumns=s.by_sku_columns));let X,Ce=!1;const ye=Fe.createReactive({callback:q=>{a(4,X=q)},execFn:u},{id:"by_sku",...G});ye(ne,{noResolve:z,...G}),globalThis[Symbol.for("by_sku")]={get value(){return X}};let O={initialData:void 0,initialError:void 0},me=W`select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack`,le="select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack";s.sku_monthly_data&&(s.sku_monthly_data instanceof Error?O.initialError=s.sku_monthly_data:O.initialData=s.sku_monthly_data,s.sku_monthly_columns&&(O.knownColumns=s.sku_monthly_columns));let J,ke=!1;const Y=Fe.createReactive({callback:q=>{a(5,J=q)},execFn:u},{id:"sku_monthly",...O});return Y(le,{noResolve:me,...O}),globalThis[Symbol.for("sku_monthly")]={get value(){return J}},i.$$set=q=>{"data"in q&&a(6,o=q.data)},i.$$.update=()=>{i.$$.dirty[0]&64&&a(7,{data:s={},customFormattingSettings:_,__db:h}=o,s),i.$$.dirty[0]&128&&kt.set(Object.keys(s).length>0),i.$$.dirty[1]&2&&t.params,i.$$.dirty[0]&3840&&(f||!ve?f||(ce(E,{noResolve:f,...w}),a(11,ve=!0)):ce(E,{noResolve:f})),i.$$.dirty[0]&61440&&(ae||!fe?ae||(j(se,{noResolve:ae,...N}),a(15,fe=!0)):j(se,{noResolve:ae})),i.$$.dirty[0]&983040&&(K||!de?K||(V(Q,{noResolve:K,...oe}),a(19,de=!0)):V(Q,{noResolve:K})),i.$$.dirty[0]&15728640&&(U||!ee?U||(Te(pe,{noResolve:U,...Z}),a(23,ee=!0)):Te(pe,{noResolve:U})),i.$$.dirty[0]&251658240&&(z||!Ce?z||(ye(ne,{noResolve:z,...G}),a(27,Ce=!0)):ye(ne,{noResolve:z})),i.$$.dirty[0]&1879048192|i.$$.dirty[1]&1&&(me||!ke?me||(Y(le,{noResolve:me,...O}),a(31,ke=!0)):Y(le,{noResolve:me}))},a(9,f=W`with m as (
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
order by month`),a(10,E=`with m as (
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
order by month`),a(13,ae=W`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),a(14,se=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),a(17,K=W`with m as (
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
group by 1 order by 1`),a(18,Q=`with m as (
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
group by 1 order by 1`),a(21,U=W`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`),a(22,pe=`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`),a(25,z=W`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc`),a(26,ne=`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc`),a(29,me=W`select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack`),a(30,le="select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack"),[P,B,$e,ge,X,J,o,s,w,f,E,ve,N,ae,se,fe,oe,K,Q,de,Z,U,pe,ee,G,z,ne,Ce,O,me,le,ke,t]}class Bt extends ft{constructor(r){super(),dt(this,r,Dt,St,st,{data:6},null,[-1,-1])}}export{Bt as component};
