import{s as st,d as l,i as c,a as Le,b,c as p,h as ot,e as M,f as Ae,g as te,j as g,k as F,l as Ke,m as nt,o as mt,n as lt,p as it,q as ue,r as _t,t as ut,u as ct}from"../chunks/scheduler.Dnia0ceK.js";import{S as ft,i as dt,d as $,t as y,a as d,c as qe,m as T,b as C,e as R,g as Ee}from"../chunks/index.B39gTGF3.js";import{D as Qe,C as re}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BP1DqNmv.js";import{w as pt}from"../chunks/entry.Cvv1I5el.js";import{e as gt,s as yt,Q as xe,p as kt,a as Xe,r as Ye,C as ht}from"../chunks/inferColumnTypes.Bu3IFrkO.js";import{h as W}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as wt}from"../chunks/stores.CO0mvYHX.js";import{Q as Me}from"../chunks/QueryViewer.1Y8E9P0x.js";import{B as Ze}from"../chunks/BarChart.mk2oT_dr.js";import{L as Ve}from"../chunks/LineChart.Dn14N9C5.js";import{R as Be}from"../chunks/ReferenceLine.YWaaaZpd.js";import{p as bt}from"../chunks/profile.BW8tN6E9.js";function vt(i){let r,a=k.title+"",t;return{c(){r=F("h1"),t=ct(a),this.h()},l(n){r=M(n,"H1",{class:!0});var o=_t(r);t=ut(o,a),o.forEach(l),this.h()},h(){b(r,"class","title")},m(n,o){c(n,r,o),Le(r,t)},p:ue,d(n){n&&l(r)}}}function $t(i){return{c(){this.h()},l(r){this.h()},h(){document.title="Evidence"},m:ue,p:ue,d:ue}}function Tt(i){let r,a,t,n,o;return document.title=r=k.title,{c(){a=g(),t=F("meta"),n=g(),o=F("meta"),this.h()},l(s){a=p(s),t=M(s,"META",{property:!0,content:!0}),n=p(s),o=M(s,"META",{name:!0,content:!0}),this.h()},h(){var s,u;b(t,"property","og:title"),b(t,"content",((s=k.og)==null?void 0:s.title)??k.title),b(o,"name","twitter:title"),b(o,"content",((u=k.og)==null?void 0:u.title)??k.title)},m(s,u){c(s,a,u),c(s,t,u),c(s,n,u),c(s,o,u)},p(s,u){u&0&&r!==(r=k.title)&&(document.title=r)},d(s){s&&(l(a),l(t),l(n),l(o))}}}function Ct(i){var o,s;let r,a,t=(k.description||((o=k.og)==null?void 0:o.description))&&Rt(),n=((s=k.og)==null?void 0:s.image)&&qt();return{c(){t&&t.c(),r=g(),n&&n.c(),a=Ae()},l(u){t&&t.l(u),r=p(u),n&&n.l(u),a=Ae()},m(u,h){t&&t.m(u,h),c(u,r,h),n&&n.m(u,h),c(u,a,h)},p(u,h){var v,x;(k.description||(v=k.og)!=null&&v.description)&&t.p(u,h),(x=k.og)!=null&&x.image&&n.p(u,h)},d(u){u&&(l(r),l(a)),t&&t.d(u),n&&n.d(u)}}}function Rt(i){let r,a,t,n,o;return{c(){r=F("meta"),a=g(),t=F("meta"),n=g(),o=F("meta"),this.h()},l(s){r=M(s,"META",{name:!0,content:!0}),a=p(s),t=M(s,"META",{property:!0,content:!0}),n=p(s),o=M(s,"META",{name:!0,content:!0}),this.h()},h(){var s,u,h;b(r,"name","description"),b(r,"content",k.description??((s=k.og)==null?void 0:s.description)),b(t,"property","og:description"),b(t,"content",((u=k.og)==null?void 0:u.description)??k.description),b(o,"name","twitter:description"),b(o,"content",((h=k.og)==null?void 0:h.description)??k.description)},m(s,u){c(s,r,u),c(s,a,u),c(s,t,u),c(s,n,u),c(s,o,u)},p:ue,d(s){s&&(l(r),l(a),l(t),l(n),l(o))}}}function qt(i){let r,a,t;return{c(){r=F("meta"),a=g(),t=F("meta"),this.h()},l(n){r=M(n,"META",{property:!0,content:!0}),a=p(n),t=M(n,"META",{name:!0,content:!0}),this.h()},h(){var n,o;b(r,"property","og:image"),b(r,"content",Xe((n=k.og)==null?void 0:n.image)),b(t,"name","twitter:image"),b(t,"content",Xe((o=k.og)==null?void 0:o.image))},m(n,o){c(n,r,o),c(n,a,o),c(n,t,o)},p:ue,d(n){n&&(l(r),l(a),l(t))}}}function Ge(i){let r,a;return r=new Me({props:{queryID:"acc",queryResult:i[0]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&1&&(o.queryResult=t[0]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function Je(i){let r,a;return r=new Me({props:{queryID:"tsig",queryResult:i[1]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&2&&(o.queryResult=t[1]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function We(i){let r,a;return r=new Me({props:{queryID:"fva_year",queryResult:i[2]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&4&&(o.queryResult=t[2]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function et(i){let r,a;return r=new Me({props:{queryID:"by_customer",queryResult:i[3]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&8&&(o.queryResult=t[3]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function tt(i){let r,a;return r=new Me({props:{queryID:"by_sku",queryResult:i[4]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&16&&(o.queryResult=t[4]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function rt(i){let r,a;return r=new Me({props:{queryID:"sku_monthly",queryResult:i[5]}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&32&&(o.queryResult=t[5]),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function Et(i){let r,a;return r=new Be({props:{data:i[0].slice(0,1),y:"target",label:"Target",color:"warning",lineType:"dashed"}}),{c(){R(r.$$.fragment)},l(t){C(r.$$.fragment,t)},m(t,n){T(r,t,n),a=!0},p(t,n){const o={};n[0]&1&&(o.data=t[0].slice(0,1)),r.$set(o)},i(t){a||(d(r.$$.fragment,t),a=!0)},o(t){y(r.$$.fragment,t),a=!1},d(t){$(r,t)}}}function xt(i){let r,a,t,n;return r=new Be({props:{y:"4",label:"+4: under-forecasting",color:"negative",lineType:"dashed"}}),t=new Be({props:{y:"-4",label:"−4: over-forecasting",color:"negative",lineType:"dashed"}}),{c(){R(r.$$.fragment),a=g(),R(t.$$.fragment)},l(o){C(r.$$.fragment,o),a=p(o),C(t.$$.fragment,o)},m(o,s){T(r,o,s),c(o,a,s),T(t,o,s),n=!0},p:ue,i(o){n||(d(r.$$.fragment,o),d(t.$$.fragment,o),n=!0)},o(o){y(r.$$.fragment,o),y(t.$$.fragment,o),n=!1},d(o){o&&l(a),$(r,o),$(t,o)}}}function Mt(i){let r,a,t,n,o,s,u,h,v,x,_,w;return r=new re({props:{id:"customer",title:"Customer"}}),t=new re({props:{id:"xyz",title:"Segment"}}),o=new re({props:{id:"accuracy",fmt:"pct1",title:"Accuracy"}}),u=new re({props:{id:"bias",fmt:"pct1",title:"Bias"}}),v=new re({props:{id:"order_variability",fmt:"pct0",title:"Variability"}}),_=new re({props:{id:"tonnes",fmt:"num0",title:"Orders (t)"}}),{c(){R(r.$$.fragment),a=g(),R(t.$$.fragment),n=g(),R(o.$$.fragment),s=g(),R(u.$$.fragment),h=g(),R(v.$$.fragment),x=g(),R(_.$$.fragment)},l(f){C(r.$$.fragment,f),a=p(f),C(t.$$.fragment,f),n=p(f),C(o.$$.fragment,f),s=p(f),C(u.$$.fragment,f),h=p(f),C(v.$$.fragment,f),x=p(f),C(_.$$.fragment,f)},m(f,E){T(r,f,E),c(f,a,E),T(t,f,E),c(f,n,E),T(o,f,E),c(f,s,E),T(u,f,E),c(f,h,E),T(v,f,E),c(f,x,E),T(_,f,E),w=!0},p:ue,i(f){w||(d(r.$$.fragment,f),d(t.$$.fragment,f),d(o.$$.fragment,f),d(u.$$.fragment,f),d(v.$$.fragment,f),d(_.$$.fragment,f),w=!0)},o(f){y(r.$$.fragment,f),y(t.$$.fragment,f),y(o.$$.fragment,f),y(u.$$.fragment,f),y(v.$$.fragment,f),y(_.$$.fragment,f),w=!1},d(f){f&&(l(a),l(n),l(s),l(h),l(x)),$(r,f),$(t,f),$(o,f),$(u,f),$(v,f),$(_,f)}}}function Ft(i){let r,a,t,n,o,s,u,h,v,x;return r=new re({props:{id:"pack",title:"SKU"}}),t=new re({props:{id:"mix",title:"Share of orders",fmt:"pct0"}}),o=new re({props:{id:"accuracy",title:"Accuracy",fmt:"pct1"}}),u=new re({props:{id:"bias",title:"Bias",fmt:"pct1"}}),v=new re({props:{id:"tonnes",title:"Orders (t)",fmt:"num0"}}),{c(){R(r.$$.fragment),a=g(),R(t.$$.fragment),n=g(),R(o.$$.fragment),s=g(),R(u.$$.fragment),h=g(),R(v.$$.fragment)},l(_){C(r.$$.fragment,_),a=p(_),C(t.$$.fragment,_),n=p(_),C(o.$$.fragment,_),s=p(_),C(u.$$.fragment,_),h=p(_),C(v.$$.fragment,_)},m(_,w){T(r,_,w),c(_,a,w),T(t,_,w),c(_,n,w),T(o,_,w),c(_,s,w),T(u,_,w),c(_,h,w),T(v,_,w),x=!0},p:ue,i(_){x||(d(r.$$.fragment,_),d(t.$$.fragment,_),d(o.$$.fragment,_),d(u.$$.fragment,_),d(v.$$.fragment,_),x=!0)},o(_){y(r.$$.fragment,_),y(t.$$.fragment,_),y(o.$$.fragment,_),y(u.$$.fragment,_),y(v.$$.fragment,_),x=!1},d(_){_&&(l(a),l(n),l(s),l(h)),$(r,_),$(t,_),$(o,_),$(u,_),$(v,_)}}}function St(i){let r,a,t,n,o,s,u,h,v,x,_,w,f="Detail behind the Demand planning tiles. All on the yearly plan held in the ERP.",E,O,ve='<a href="#accuracy-over-time">Accuracy over time</a>',ce,P,ae="Descriptive · each month and rolling 12 months",se,X,fe,j,oe='<a href="#tracking-signal">Tracking signal</a>',Y,z,$e="Diagnostic · rolling 12 months; outside ±4 the error is one-sided: re-fit the forecast",de,Z,V,U,pe='<a href="#forecast-value-added">Forecast value added</a>',ge,ee,Te="Diagnostic · yearly accuracy of the plan against two naive forecasts",G,N,ne,K,Ce='<a href="#by-customer">By customer</a>',ye,B,me="Diagnostic · last 12 months · XYZ by order variability",le,J,ke,Q,q='<a href="#by-sku">By SKU</a>',Re,be,Oe="Descriptive · orders by pack each month, and the last 12 months' accuracy by SKU · SKU-level accuracy runs a little below the total's",Se,he,De,we,He,ie=typeof k<"u"&&k.title&&k.hide_title!==!0&&vt();function at(e,m){return typeof k<"u"&&k.title?Tt:$t}let Fe=at()(i),_e=typeof k=="object"&&Ct(),S=i[0]&&Ge(i),D=i[1]&&Je(i),H=i[2]&&We(i),L=i[3]&&et(i),A=i[4]&&tt(i),I=i[5]&&rt(i);return X=new Ve({props:{data:i[0],x:"month",y:["accuracy","accuracy_12m"],yFmt:"pct0",yMin:"0.5",colorPalette:["#236aa4","#9ec5e3"],title:"Forecast accuracy vs target",$$slots:{default:[Et]},$$scope:{ctx:i}}}),Z=new Ve({props:{data:i[1],x:"month",y:"tracking_signal",yFmt:"num1",colorPalette:["#236aa4"],yMin:"-5",yMax:"5",title:"Tracking signal",$$slots:{default:[xt]},$$scope:{ctx:i}}}),N=new Ze({props:{data:i[2],x:"year",y:["our_plan","same_month_last_year","last_month"],type:"grouped",sort:"false",yFmt:"pct0",yMin:"0.6",colorPalette:["#236aa4","#9ec5e3","#c9d6e3"],title:"Plan vs naive forecasts"}}),J=new Qe({props:{data:i[3],rows:"5",$$slots:{default:[Mt]},$$scope:{ctx:i}}}),he=new Ze({props:{data:i[5],x:"month",y:"orders_t",series:"pack",type:"stacked",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4","#e8590c"],title:"Orders by SKU"}}),we=new Qe({props:{data:i[4],rows:"2",$$slots:{default:[Ft]},$$scope:{ctx:i}}}),{c(){ie&&ie.c(),r=g(),Fe.c(),a=F("meta"),t=F("meta"),_e&&_e.c(),n=Ae(),o=g(),S&&S.c(),s=g(),D&&D.c(),u=g(),H&&H.c(),h=g(),L&&L.c(),v=g(),A&&A.c(),x=g(),I&&I.c(),_=g(),w=F("small"),w.textContent=f,E=g(),O=F("h2"),O.innerHTML=ve,ce=g(),P=F("small"),P.textContent=ae,se=g(),R(X.$$.fragment),fe=g(),j=F("h2"),j.innerHTML=oe,Y=g(),z=F("small"),z.textContent=$e,de=g(),R(Z.$$.fragment),V=g(),U=F("h2"),U.innerHTML=pe,ge=g(),ee=F("small"),ee.textContent=Te,G=g(),R(N.$$.fragment),ne=g(),K=F("h2"),K.innerHTML=Ce,ye=g(),B=F("small"),B.textContent=me,le=g(),R(J.$$.fragment),ke=g(),Q=F("h2"),Q.innerHTML=q,Re=g(),be=F("small"),be.textContent=Oe,Se=g(),R(he.$$.fragment),De=g(),R(we.$$.fragment),this.h()},l(e){ie&&ie.l(e),r=p(e);const m=ot("svelte-2igo1p",document.head);Fe.l(m),a=M(m,"META",{name:!0,content:!0}),t=M(m,"META",{name:!0,content:!0}),_e&&_e.l(m),n=Ae(),m.forEach(l),o=p(e),S&&S.l(e),s=p(e),D&&D.l(e),u=p(e),H&&H.l(e),h=p(e),L&&L.l(e),v=p(e),A&&A.l(e),x=p(e),I&&I.l(e),_=p(e),w=M(e,"SMALL",{"data-svelte-h":!0}),te(w)!=="svelte-tb3wm3"&&(w.textContent=f),E=p(e),O=M(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(O)!=="svelte-mbs822"&&(O.innerHTML=ve),ce=p(e),P=M(e,"SMALL",{"data-svelte-h":!0}),te(P)!=="svelte-1321wv8"&&(P.textContent=ae),se=p(e),C(X.$$.fragment,e),fe=p(e),j=M(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(j)!=="svelte-bjdxiv"&&(j.innerHTML=oe),Y=p(e),z=M(e,"SMALL",{"data-svelte-h":!0}),te(z)!=="svelte-yvec10"&&(z.textContent=$e),de=p(e),C(Z.$$.fragment,e),V=p(e),U=M(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(U)!=="svelte-m6hs8u"&&(U.innerHTML=pe),ge=p(e),ee=M(e,"SMALL",{"data-svelte-h":!0}),te(ee)!=="svelte-1ts3b3i"&&(ee.textContent=Te),G=p(e),C(N.$$.fragment,e),ne=p(e),K=M(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(K)!=="svelte-6mygz"&&(K.innerHTML=Ce),ye=p(e),B=M(e,"SMALL",{"data-svelte-h":!0}),te(B)!=="svelte-1gbjpl3"&&(B.textContent=me),le=p(e),C(J.$$.fragment,e),ke=p(e),Q=M(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),te(Q)!=="svelte-19pm0kk"&&(Q.innerHTML=q),Re=p(e),be=M(e,"SMALL",{"data-svelte-h":!0}),te(be)!=="svelte-endfd4"&&(be.textContent=Oe),Se=p(e),C(he.$$.fragment,e),De=p(e),C(we.$$.fragment,e),this.h()},h(){b(a,"name","twitter:card"),b(a,"content","summary_large_image"),b(t,"name","twitter:site"),b(t,"content","@evidence_dev"),b(O,"class","markdown"),b(O,"id","accuracy-over-time"),b(j,"class","markdown"),b(j,"id","tracking-signal"),b(U,"class","markdown"),b(U,"id","forecast-value-added"),b(K,"class","markdown"),b(K,"id","by-customer"),b(Q,"class","markdown"),b(Q,"id","by-sku")},m(e,m){ie&&ie.m(e,m),c(e,r,m),Fe.m(document.head,null),Le(document.head,a),Le(document.head,t),_e&&_e.m(document.head,null),Le(document.head,n),c(e,o,m),S&&S.m(e,m),c(e,s,m),D&&D.m(e,m),c(e,u,m),H&&H.m(e,m),c(e,h,m),L&&L.m(e,m),c(e,v,m),A&&A.m(e,m),c(e,x,m),I&&I.m(e,m),c(e,_,m),c(e,w,m),c(e,E,m),c(e,O,m),c(e,ce,m),c(e,P,m),c(e,se,m),T(X,e,m),c(e,fe,m),c(e,j,m),c(e,Y,m),c(e,z,m),c(e,de,m),T(Z,e,m),c(e,V,m),c(e,U,m),c(e,ge,m),c(e,ee,m),c(e,G,m),T(N,e,m),c(e,ne,m),c(e,K,m),c(e,ye,m),c(e,B,m),c(e,le,m),T(J,e,m),c(e,ke,m),c(e,Q,m),c(e,Re,m),c(e,be,m),c(e,Se,m),T(he,e,m),c(e,De,m),T(we,e,m),He=!0},p(e,m){typeof k<"u"&&k.title&&k.hide_title!==!0&&ie.p(e,m),Fe.p(e,m),typeof k=="object"&&_e.p(e,m),e[0]?S?(S.p(e,m),m[0]&1&&d(S,1)):(S=Ge(e),S.c(),d(S,1),S.m(s.parentNode,s)):S&&(Ee(),y(S,1,1,()=>{S=null}),qe()),e[1]?D?(D.p(e,m),m[0]&2&&d(D,1)):(D=Je(e),D.c(),d(D,1),D.m(u.parentNode,u)):D&&(Ee(),y(D,1,1,()=>{D=null}),qe()),e[2]?H?(H.p(e,m),m[0]&4&&d(H,1)):(H=We(e),H.c(),d(H,1),H.m(h.parentNode,h)):H&&(Ee(),y(H,1,1,()=>{H=null}),qe()),e[3]?L?(L.p(e,m),m[0]&8&&d(L,1)):(L=et(e),L.c(),d(L,1),L.m(v.parentNode,v)):L&&(Ee(),y(L,1,1,()=>{L=null}),qe()),e[4]?A?(A.p(e,m),m[0]&16&&d(A,1)):(A=tt(e),A.c(),d(A,1),A.m(x.parentNode,x)):A&&(Ee(),y(A,1,1,()=>{A=null}),qe()),e[5]?I?(I.p(e,m),m[0]&32&&d(I,1)):(I=rt(e),I.c(),d(I,1),I.m(_.parentNode,_)):I&&(Ee(),y(I,1,1,()=>{I=null}),qe());const Ie={};m[0]&1&&(Ie.data=e[0]),m[0]&1|m[1]&131072&&(Ie.$$scope={dirty:m,ctx:e}),X.$set(Ie);const Ue={};m[0]&2&&(Ue.data=e[1]),m[1]&131072&&(Ue.$$scope={dirty:m,ctx:e}),Z.$set(Ue);const je={};m[0]&4&&(je.data=e[2]),N.$set(je);const Ne={};m[0]&8&&(Ne.data=e[3]),m[1]&131072&&(Ne.$$scope={dirty:m,ctx:e}),J.$set(Ne);const ze={};m[0]&32&&(ze.data=e[5]),he.$set(ze);const Pe={};m[0]&16&&(Pe.data=e[4]),m[1]&131072&&(Pe.$$scope={dirty:m,ctx:e}),we.$set(Pe)},i(e){He||(d(S),d(D),d(H),d(L),d(A),d(I),d(X.$$.fragment,e),d(Z.$$.fragment,e),d(N.$$.fragment,e),d(J.$$.fragment,e),d(he.$$.fragment,e),d(we.$$.fragment,e),He=!0)},o(e){y(S),y(D),y(H),y(L),y(A),y(I),y(X.$$.fragment,e),y(Z.$$.fragment,e),y(N.$$.fragment,e),y(J.$$.fragment,e),y(he.$$.fragment,e),y(we.$$.fragment,e),He=!1},d(e){e&&(l(r),l(o),l(s),l(u),l(h),l(v),l(x),l(_),l(w),l(E),l(O),l(ce),l(P),l(se),l(fe),l(j),l(Y),l(z),l(de),l(V),l(U),l(ge),l(ee),l(G),l(ne),l(K),l(ye),l(B),l(le),l(ke),l(Q),l(Re),l(be),l(Se),l(De)),ie&&ie.d(e),Fe.d(e),l(a),l(t),_e&&_e.d(e),l(n),S&&S.d(e),D&&D.d(e),H&&H.d(e),L&&L.d(e),A&&A.d(e),I&&I.d(e),$(X,e),$(Z,e),$(N,e),$(J,e),$(he,e),$(we,e)}}}const k={title:"Forecast accuracy"};function Dt(i,r,a){let t,n;Ke(i,wt,q=>a(32,t=q)),Ke(i,Ye,q=>a(38,n=q));let{data:o}=r,{data:s={},customFormattingSettings:u,__db:h,inputs:v}=o;nt(Ye,n="ffc3c9b767bc64310a3d1b3837f09ffb",n);let x=gt(pt(v));mt(x.subscribe(q=>v=q)),lt(ht,{getCustomFormats:()=>u.customFormats||[]});const _=(q,Re)=>bt(h.query,q,{query_name:Re});yt(_),t.params,it(()=>!0);let w={initialData:void 0,initialError:void 0},f=W`with m as (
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
order by month`;s.acc_data&&(s.acc_data instanceof Error?w.initialError=s.acc_data:w.initialData=s.acc_data,s.acc_columns&&(w.knownColumns=s.acc_columns));let O,ve=!1;const ce=xe.createReactive({callback:q=>{a(0,O=q)},execFn:_},{id:"acc",...w});ce(E,{noResolve:f,...w}),globalThis[Symbol.for("acc")]={get value(){return O}};let P={initialData:void 0,initialError:void 0},ae=W`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`;s.tsig_data&&(s.tsig_data instanceof Error?P.initialError=s.tsig_data:P.initialData=s.tsig_data,s.tsig_columns&&(P.knownColumns=s.tsig_columns));let X,fe=!1;const j=xe.createReactive({callback:q=>{a(1,X=q)},execFn:_},{id:"tsig",...P});j(se,{noResolve:ae,...P}),globalThis[Symbol.for("tsig")]={get value(){return X}};let oe={initialData:void 0,initialError:void 0},Y=W`with m as (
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
group by 1 order by 1`,z=`with m as (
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
group by 1 order by 1`;s.fva_year_data&&(s.fva_year_data instanceof Error?oe.initialError=s.fva_year_data:oe.initialData=s.fva_year_data,s.fva_year_columns&&(oe.knownColumns=s.fva_year_columns));let $e,de=!1;const Z=xe.createReactive({callback:q=>{a(2,$e=q)},execFn:_},{id:"fva_year",...oe});Z(z,{noResolve:Y,...oe}),globalThis[Symbol.for("fva_year")]={get value(){return $e}};let V={initialData:void 0,initialError:void 0},U=W`select customer,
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
group by 1 order by 2 desc`;s.by_customer_data&&(s.by_customer_data instanceof Error?V.initialError=s.by_customer_data:V.initialData=s.by_customer_data,s.by_customer_columns&&(V.knownColumns=s.by_customer_columns));let ge,ee=!1;const Te=xe.createReactive({callback:q=>{a(3,ge=q)},execFn:_},{id:"by_customer",...V});Te(pe,{noResolve:U,...V}),globalThis[Symbol.for("by_customer")]={get value(){return ge}};let G={initialData:void 0,initialError:void 0},N=W`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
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
group by 1 order by tonnes desc`;s.by_sku_data&&(s.by_sku_data instanceof Error?G.initialError=s.by_sku_data:G.initialData=s.by_sku_data,s.by_sku_columns&&(G.knownColumns=s.by_sku_columns));let K,Ce=!1;const ye=xe.createReactive({callback:q=>{a(4,K=q)},execFn:_},{id:"by_sku",...G});ye(ne,{noResolve:N,...G}),globalThis[Symbol.for("by_sku")]={get value(){return K}};let B={initialData:void 0,initialError:void 0},me=W`select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack`,le="select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack";s.sku_monthly_data&&(s.sku_monthly_data instanceof Error?B.initialError=s.sku_monthly_data:B.initialData=s.sku_monthly_data,s.sku_monthly_columns&&(B.knownColumns=s.sku_monthly_columns));let J,ke=!1;const Q=xe.createReactive({callback:q=>{a(5,J=q)},execFn:_},{id:"sku_monthly",...B});return Q(le,{noResolve:me,...B}),globalThis[Symbol.for("sku_monthly")]={get value(){return J}},i.$$set=q=>{"data"in q&&a(6,o=q.data)},i.$$.update=()=>{i.$$.dirty[0]&64&&a(7,{data:s={},customFormattingSettings:u,__db:h}=o,s),i.$$.dirty[0]&128&&kt.set(Object.keys(s).length>0),i.$$.dirty[1]&2&&t.params,i.$$.dirty[0]&3840&&(f||!ve?f||(ce(E,{noResolve:f,...w}),a(11,ve=!0)):ce(E,{noResolve:f})),i.$$.dirty[0]&61440&&(ae||!fe?ae||(j(se,{noResolve:ae,...P}),a(15,fe=!0)):j(se,{noResolve:ae})),i.$$.dirty[0]&983040&&(Y||!de?Y||(Z(z,{noResolve:Y,...oe}),a(19,de=!0)):Z(z,{noResolve:Y})),i.$$.dirty[0]&15728640&&(U||!ee?U||(Te(pe,{noResolve:U,...V}),a(23,ee=!0)):Te(pe,{noResolve:U})),i.$$.dirty[0]&251658240&&(N||!Ce?N||(ye(ne,{noResolve:N,...G}),a(27,Ce=!0)):ye(ne,{noResolve:N})),i.$$.dirty[0]&1879048192|i.$$.dirty[1]&1&&(me||!ke?me||(Q(le,{noResolve:me,...B}),a(31,ke=!0)):Q(le,{noResolve:me}))},a(9,f=W`with m as (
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
order by month) where months_in_window = 12`),a(17,Y=W`with m as (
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
group by 1 order by 1`),a(18,z=`with m as (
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
group by 1 order by 2 desc`),a(25,N=W`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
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
group by 1 order by tonnes desc`),a(29,me=W`select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack`),a(30,le="select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack"),[O,X,$e,ge,K,J,o,s,w,f,E,ve,P,ae,se,fe,oe,Y,z,de,V,U,pe,ee,G,N,ne,Ce,B,me,le,ke,t]}class Xt extends ft{constructor(r){super(),dt(this,r,Dt,St,st,{data:6},null,[-1,-1])}}export{Xt as component};
