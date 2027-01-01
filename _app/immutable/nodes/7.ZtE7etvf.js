import{s as pt,d as i,i as c,a as Qe,b as k,c as g,h as yt,e as F,f as Xe,g as V,k as p,l as x,m as rt,n as ht,o as kt,p as bt,q as wt,r as de,j as vt,t as $t,u as Tt}from"../chunks/scheduler.D28wGGrr.js";import{S as Ct,i as Rt,d as $,t as y,a as d,c as xe,m as T,b as C,e as R,g as Ee}from"../chunks/index.3rNMAWMp.js";import{D as st,e as qt,s as Ft,Q as Me,p as xt,C as oe,a as ot,r as nt,b as Et}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.D6-NxySp.js";import{w as Mt}from"../chunks/entry.TPIXv7Vv.js";import{h as Y,p as St}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Lt}from"../chunks/stores.BCiweonq.js";import{Q as Se}from"../chunks/QueryViewer.Cr9NQ4EP.js";import{B as Je}from"../chunks/BarChart.BNU18Oiq.js";import{L as mt}from"../chunks/LineChart.7CW85rYb.js";import{R as Ye}from"../chunks/ReferenceLine.BmaQNDJJ.js";function Dt(l){let a,r=b.title+"",t;return{c(){a=x("h1"),t=Tt(r),this.h()},l(m){a=F(m,"H1",{class:!0});var n=vt(a);t=$t(n,r),n.forEach(i),this.h()},h(){k(a,"class","title")},m(m,n){c(m,a,n),Qe(a,t)},p:de,d(m){m&&i(a)}}}function Ht(l){return{c(){this.h()},l(a){this.h()},h(){document.title="Evidence"},m:de,p:de,d:de}}function At(l){let a,r,t,m,n;return document.title=a=b.title,{c(){r=p(),t=x("meta"),m=p(),n=x("meta"),this.h()},l(s){r=g(s),t=F(s,"META",{property:!0,content:!0}),m=g(s),n=F(s,"META",{name:!0,content:!0}),this.h()},h(){var s,f;k(t,"property","og:title"),k(t,"content",((s=b.og)==null?void 0:s.title)??b.title),k(n,"name","twitter:title"),k(n,"content",((f=b.og)==null?void 0:f.title)??b.title)},m(s,f){c(s,r,f),c(s,t,f),c(s,m,f),c(s,n,f)},p(s,f){f&0&&a!==(a=b.title)&&(document.title=a)},d(s){s&&(i(r),i(t),i(m),i(n))}}}function It(l){var n,s;let a,r,t=(b.description||((n=b.og)==null?void 0:n.description))&&Ut(),m=((s=b.og)==null?void 0:s.image)&&jt();return{c(){t&&t.c(),a=p(),m&&m.c(),r=Xe()},l(f){t&&t.l(f),a=g(f),m&&m.l(f),r=Xe()},m(f,w){t&&t.m(f,w),c(f,a,w),m&&m.m(f,w),c(f,r,w)},p(f,w){var q,E;(b.description||(q=b.og)!=null&&q.description)&&t.p(f,w),(E=b.og)!=null&&E.image&&m.p(f,w)},d(f){f&&(i(a),i(r)),t&&t.d(f),m&&m.d(f)}}}function Ut(l){let a,r,t,m,n;return{c(){a=x("meta"),r=p(),t=x("meta"),m=p(),n=x("meta"),this.h()},l(s){a=F(s,"META",{name:!0,content:!0}),r=g(s),t=F(s,"META",{property:!0,content:!0}),m=g(s),n=F(s,"META",{name:!0,content:!0}),this.h()},h(){var s,f,w;k(a,"name","description"),k(a,"content",b.description??((s=b.og)==null?void 0:s.description)),k(t,"property","og:description"),k(t,"content",((f=b.og)==null?void 0:f.description)??b.description),k(n,"name","twitter:description"),k(n,"content",((w=b.og)==null?void 0:w.description)??b.description)},m(s,f){c(s,a,f),c(s,r,f),c(s,t,f),c(s,m,f),c(s,n,f)},p:de,d(s){s&&(i(a),i(r),i(t),i(m),i(n))}}}function jt(l){let a,r,t;return{c(){a=x("meta"),r=p(),t=x("meta"),this.h()},l(m){a=F(m,"META",{property:!0,content:!0}),r=g(m),t=F(m,"META",{name:!0,content:!0}),this.h()},h(){var m,n;k(a,"property","og:image"),k(a,"content",ot((m=b.og)==null?void 0:m.image)),k(t,"name","twitter:image"),k(t,"content",ot((n=b.og)==null?void 0:n.image))},m(m,n){c(m,a,n),c(m,r,n),c(m,t,n)},p:de,d(m){m&&(i(a),i(r),i(t))}}}function lt(l){let a,r;return a=new Se({props:{queryID:"acc",queryResult:l[0]}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&1&&(n.queryResult=t[0]),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function it(l){let a,r;return a=new Se({props:{queryID:"tsig",queryResult:l[1]}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&2&&(n.queryResult=t[1]),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function ct(l){let a,r;return a=new Se({props:{queryID:"fva_year",queryResult:l[2]}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&4&&(n.queryResult=t[2]),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function _t(l){let a,r;return a=new Se({props:{queryID:"by_lag",queryResult:l[3]}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&8&&(n.queryResult=t[3]),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function ut(l){let a,r;return a=new Se({props:{queryID:"by_customer",queryResult:l[4]}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&16&&(n.queryResult=t[4]),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function ft(l){let a,r;return a=new Se({props:{queryID:"by_sku",queryResult:l[5]}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&32&&(n.queryResult=t[5]),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function dt(l){let a,r;return a=new Se({props:{queryID:"sku_monthly",queryResult:l[6]}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&64&&(n.queryResult=t[6]),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function Nt(l){let a,r;return a=new Ye({props:{data:l[0].slice(0,1),y:"target",label:"Target",color:"warning",lineType:"dashed"}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&1&&(n.data=t[0].slice(0,1)),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function zt(l){let a,r,t,m;return a=new Ye({props:{y:"4",label:"+4: under-forecasting",color:"negative",lineType:"dashed"}}),t=new Ye({props:{y:"-4",label:"−4: over-forecasting",color:"negative",lineType:"dashed"}}),{c(){R(a.$$.fragment),r=p(),R(t.$$.fragment)},l(n){C(a.$$.fragment,n),r=g(n),C(t.$$.fragment,n)},m(n,s){T(a,n,s),c(n,r,s),T(t,n,s),m=!0},p:de,i(n){m||(d(a.$$.fragment,n),d(t.$$.fragment,n),m=!0)},o(n){y(a.$$.fragment,n),y(t.$$.fragment,n),m=!1},d(n){n&&i(r),$(a,n),$(t,n)}}}function Pt(l){let a,r;return a=new Ye({props:{data:l[3].slice(0,1),y:"plan_accuracy",label:"Annual plan",color:"info",lineType:"dashed"}}),{c(){R(a.$$.fragment)},l(t){C(a.$$.fragment,t)},m(t,m){T(a,t,m),r=!0},p(t,m){const n={};m[0]&8&&(n.data=t[3].slice(0,1)),a.$set(n)},i(t){r||(d(a.$$.fragment,t),r=!0)},o(t){y(a.$$.fragment,t),r=!1},d(t){$(a,t)}}}function Ot(l){let a,r,t,m,n,s,f,w,q,E,_,v;return a=new oe({props:{id:"customer",title:"Customer"}}),t=new oe({props:{id:"xyz",title:"Segment"}}),n=new oe({props:{id:"accuracy",fmt:"pct1",title:"Accuracy"}}),f=new oe({props:{id:"bias",fmt:"pct1",title:"Bias"}}),q=new oe({props:{id:"order_variability",fmt:"pct0",title:"Variability"}}),_=new oe({props:{id:"tonnes",fmt:"num0",title:"Orders (t)"}}),{c(){R(a.$$.fragment),r=p(),R(t.$$.fragment),m=p(),R(n.$$.fragment),s=p(),R(f.$$.fragment),w=p(),R(q.$$.fragment),E=p(),R(_.$$.fragment)},l(u){C(a.$$.fragment,u),r=g(u),C(t.$$.fragment,u),m=g(u),C(n.$$.fragment,u),s=g(u),C(f.$$.fragment,u),w=g(u),C(q.$$.fragment,u),E=g(u),C(_.$$.fragment,u)},m(u,M){T(a,u,M),c(u,r,M),T(t,u,M),c(u,m,M),T(n,u,M),c(u,s,M),T(f,u,M),c(u,w,M),T(q,u,M),c(u,E,M),T(_,u,M),v=!0},p:de,i(u){v||(d(a.$$.fragment,u),d(t.$$.fragment,u),d(n.$$.fragment,u),d(f.$$.fragment,u),d(q.$$.fragment,u),d(_.$$.fragment,u),v=!0)},o(u){y(a.$$.fragment,u),y(t.$$.fragment,u),y(n.$$.fragment,u),y(f.$$.fragment,u),y(q.$$.fragment,u),y(_.$$.fragment,u),v=!1},d(u){u&&(i(r),i(m),i(s),i(w),i(E)),$(a,u),$(t,u),$(n,u),$(f,u),$(q,u),$(_,u)}}}function Qt(l){let a,r,t,m,n,s,f,w,q,E;return a=new oe({props:{id:"pack",title:"SKU"}}),t=new oe({props:{id:"mix",title:"Share of orders",fmt:"pct0"}}),n=new oe({props:{id:"accuracy",title:"Accuracy",fmt:"pct1"}}),f=new oe({props:{id:"bias",title:"Bias",fmt:"pct1"}}),q=new oe({props:{id:"tonnes",title:"Orders (t)",fmt:"num0"}}),{c(){R(a.$$.fragment),r=p(),R(t.$$.fragment),m=p(),R(n.$$.fragment),s=p(),R(f.$$.fragment),w=p(),R(q.$$.fragment)},l(_){C(a.$$.fragment,_),r=g(_),C(t.$$.fragment,_),m=g(_),C(n.$$.fragment,_),s=g(_),C(f.$$.fragment,_),w=g(_),C(q.$$.fragment,_)},m(_,v){T(a,_,v),c(_,r,v),T(t,_,v),c(_,m,v),T(n,_,v),c(_,s,v),T(f,_,v),c(_,w,v),T(q,_,v),E=!0},p:de,i(_){E||(d(a.$$.fragment,_),d(t.$$.fragment,_),d(n.$$.fragment,_),d(f.$$.fragment,_),d(q.$$.fragment,_),E=!0)},o(_){y(a.$$.fragment,_),y(t.$$.fragment,_),y(n.$$.fragment,_),y(f.$$.fragment,_),y(q.$$.fragment,_),E=!1},d(_){_&&(i(r),i(m),i(s),i(w)),$(a,_),$(t,_),$(n,_),$(f,_),$(q,_)}}}function Xt(l){let a,r,t,m,n,s,f,w,q,E,_,v,u,M="Detail behind the Demand planning tiles.",ge,B,Le='<a href="#forecast-accuracy-trend">Forecast Accuracy Trend</a>',Z,P,pe="Descriptive · each month and rolling 12 months",ye,G,he,j,ne='<a href="#tracking-signal">Tracking Signal</a>',me,ae,De="Diagnostic · rolling 12 months · outside ±4, re-fit the forecast",ke,z,J,O,He='<a href="#forecast-value-added-fva">Forecast Value Added (FVA)</a>',be,re,le="Diagnostic · the plan vs a statistical forecast (1 month ahead) and two naive forecasts",W,X,we,K,Ae='<a href="#accuracy-by-lag">Accuracy by Lag</a>',ee,Q,ve="Diagnostic · statistical forecast made 1, 2 and 3 months ahead, last 12 months · dashed line = the annual plan",$e,te,Te,N,ie='<a href="#accuracy-by-customer">Accuracy by Customer</a>',ce,se,Ie="Diagnostic · last 12 months · XYZ by order variability",Ce,h,Ue,_e,We='<a href="#accuracy-by-sku">Accuracy by SKU</a>',Ne,Fe,et="Descriptive · orders by SKU and last 12 months' accuracy",ze,Re,Pe,qe,Oe,ue=typeof b<"u"&&b.title&&b.hide_title!==!0&&Dt();function gt(e,o){return typeof b<"u"&&b.title?At:Ht}let je=gt()(l),fe=typeof b=="object"&&It(),S=l[0]&&lt(l),L=l[1]&&it(l),D=l[2]&&ct(l),H=l[3]&&_t(l),A=l[4]&&ut(l),I=l[5]&&ft(l),U=l[6]&&dt(l);return G=new mt({props:{data:l[0],x:"month",y:["accuracy","accuracy_12m"],yFmt:"pct0",yMin:"0.5",colorPalette:["#236aa4","#9ec5e3"],title:"Forecast accuracy vs target",$$slots:{default:[Nt]},$$scope:{ctx:l}}}),z=new mt({props:{data:l[1],x:"month",y:"tracking_signal",yFmt:"num1",colorPalette:["#236aa4"],yMin:"-5",yMax:"5",title:"Tracking signal",$$slots:{default:[zt]},$$scope:{ctx:l}}}),X=new Je({props:{data:l[2],x:"year",y:["our_plan","statistical","same_month_last_year","last_month"],type:"grouped",sort:"false",yFmt:"pct0",yMin:"0.6",colorPalette:["#236aa4","#e8590c","#9ec5e3","#c9d6e3"],title:"Plan vs statistical and naive forecasts"}}),te=new Je({props:{data:l[3],x:"lag",y:"accuracy",yFmt:"pct0",yMin:"0.6",sort:"false",colorPalette:["#e8590c"],title:"Statistical forecast accuracy by lag",$$slots:{default:[Pt]},$$scope:{ctx:l}}}),h=new st({props:{data:l[4],rows:"5",$$slots:{default:[Ot]},$$scope:{ctx:l}}}),Re=new Je({props:{data:l[6],x:"month",y:"orders_t",series:"pack",type:"stacked",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4","#e8590c"],title:"Orders by SKU"}}),qe=new st({props:{data:l[5],rows:"2",$$slots:{default:[Qt]},$$scope:{ctx:l}}}),{c(){ue&&ue.c(),a=p(),je.c(),r=x("meta"),t=x("meta"),fe&&fe.c(),m=Xe(),n=p(),S&&S.c(),s=p(),L&&L.c(),f=p(),D&&D.c(),w=p(),H&&H.c(),q=p(),A&&A.c(),E=p(),I&&I.c(),_=p(),U&&U.c(),v=p(),u=x("small"),u.textContent=M,ge=p(),B=x("h2"),B.innerHTML=Le,Z=p(),P=x("small"),P.textContent=pe,ye=p(),R(G.$$.fragment),he=p(),j=x("h2"),j.innerHTML=ne,me=p(),ae=x("small"),ae.textContent=De,ke=p(),R(z.$$.fragment),J=p(),O=x("h2"),O.innerHTML=He,be=p(),re=x("small"),re.textContent=le,W=p(),R(X.$$.fragment),we=p(),K=x("h2"),K.innerHTML=Ae,ee=p(),Q=x("small"),Q.textContent=ve,$e=p(),R(te.$$.fragment),Te=p(),N=x("h2"),N.innerHTML=ie,ce=p(),se=x("small"),se.textContent=Ie,Ce=p(),R(h.$$.fragment),Ue=p(),_e=x("h2"),_e.innerHTML=We,Ne=p(),Fe=x("small"),Fe.textContent=et,ze=p(),R(Re.$$.fragment),Pe=p(),R(qe.$$.fragment),this.h()},l(e){ue&&ue.l(e),a=g(e);const o=yt("svelte-2igo1p",document.head);je.l(o),r=F(o,"META",{name:!0,content:!0}),t=F(o,"META",{name:!0,content:!0}),fe&&fe.l(o),m=Xe(),o.forEach(i),n=g(e),S&&S.l(e),s=g(e),L&&L.l(e),f=g(e),D&&D.l(e),w=g(e),H&&H.l(e),q=g(e),A&&A.l(e),E=g(e),I&&I.l(e),_=g(e),U&&U.l(e),v=g(e),u=F(e,"SMALL",{"data-svelte-h":!0}),V(u)!=="svelte-1pzrlpr"&&(u.textContent=M),ge=g(e),B=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),V(B)!=="svelte-sw7d6f"&&(B.innerHTML=Le),Z=g(e),P=F(e,"SMALL",{"data-svelte-h":!0}),V(P)!=="svelte-1321wv8"&&(P.textContent=pe),ye=g(e),C(G.$$.fragment,e),he=g(e),j=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),V(j)!=="svelte-biuk9j"&&(j.innerHTML=ne),me=g(e),ae=F(e,"SMALL",{"data-svelte-h":!0}),V(ae)!=="svelte-1giz4or"&&(ae.textContent=De),ke=g(e),C(z.$$.fragment,e),J=g(e),O=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),V(O)!=="svelte-1xal1ko"&&(O.innerHTML=He),be=g(e),re=F(e,"SMALL",{"data-svelte-h":!0}),V(re)!=="svelte-e9xfs5"&&(re.textContent=le),W=g(e),C(X.$$.fragment,e),we=g(e),K=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),V(K)!=="svelte-ei7qvy"&&(K.innerHTML=Ae),ee=g(e),Q=F(e,"SMALL",{"data-svelte-h":!0}),V(Q)!=="svelte-kjr2ew"&&(Q.textContent=ve),$e=g(e),C(te.$$.fragment,e),Te=g(e),N=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),V(N)!=="svelte-1sub00i"&&(N.innerHTML=ie),ce=g(e),se=F(e,"SMALL",{"data-svelte-h":!0}),V(se)!=="svelte-1gbjpl3"&&(se.textContent=Ie),Ce=g(e),C(h.$$.fragment,e),Ue=g(e),_e=F(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),V(_e)!=="svelte-tw1mtp"&&(_e.innerHTML=We),Ne=g(e),Fe=F(e,"SMALL",{"data-svelte-h":!0}),V(Fe)!=="svelte-1ecezz5"&&(Fe.textContent=et),ze=g(e),C(Re.$$.fragment,e),Pe=g(e),C(qe.$$.fragment,e),this.h()},h(){k(r,"name","twitter:card"),k(r,"content","summary_large_image"),k(t,"name","twitter:site"),k(t,"content","@evidence_dev"),k(B,"class","markdown"),k(B,"id","forecast-accuracy-trend"),k(j,"class","markdown"),k(j,"id","tracking-signal"),k(O,"class","markdown"),k(O,"id","forecast-value-added-fva"),k(K,"class","markdown"),k(K,"id","accuracy-by-lag"),k(N,"class","markdown"),k(N,"id","accuracy-by-customer"),k(_e,"class","markdown"),k(_e,"id","accuracy-by-sku")},m(e,o){ue&&ue.m(e,o),c(e,a,o),je.m(document.head,null),Qe(document.head,r),Qe(document.head,t),fe&&fe.m(document.head,null),Qe(document.head,m),c(e,n,o),S&&S.m(e,o),c(e,s,o),L&&L.m(e,o),c(e,f,o),D&&D.m(e,o),c(e,w,o),H&&H.m(e,o),c(e,q,o),A&&A.m(e,o),c(e,E,o),I&&I.m(e,o),c(e,_,o),U&&U.m(e,o),c(e,v,o),c(e,u,o),c(e,ge,o),c(e,B,o),c(e,Z,o),c(e,P,o),c(e,ye,o),T(G,e,o),c(e,he,o),c(e,j,o),c(e,me,o),c(e,ae,o),c(e,ke,o),T(z,e,o),c(e,J,o),c(e,O,o),c(e,be,o),c(e,re,o),c(e,W,o),T(X,e,o),c(e,we,o),c(e,K,o),c(e,ee,o),c(e,Q,o),c(e,$e,o),T(te,e,o),c(e,Te,o),c(e,N,o),c(e,ce,o),c(e,se,o),c(e,Ce,o),T(h,e,o),c(e,Ue,o),c(e,_e,o),c(e,Ne,o),c(e,Fe,o),c(e,ze,o),T(Re,e,o),c(e,Pe,o),T(qe,e,o),Oe=!0},p(e,o){typeof b<"u"&&b.title&&b.hide_title!==!0&&ue.p(e,o),je.p(e,o),typeof b=="object"&&fe.p(e,o),e[0]?S?(S.p(e,o),o[0]&1&&d(S,1)):(S=lt(e),S.c(),d(S,1),S.m(s.parentNode,s)):S&&(Ee(),y(S,1,1,()=>{S=null}),xe()),e[1]?L?(L.p(e,o),o[0]&2&&d(L,1)):(L=it(e),L.c(),d(L,1),L.m(f.parentNode,f)):L&&(Ee(),y(L,1,1,()=>{L=null}),xe()),e[2]?D?(D.p(e,o),o[0]&4&&d(D,1)):(D=ct(e),D.c(),d(D,1),D.m(w.parentNode,w)):D&&(Ee(),y(D,1,1,()=>{D=null}),xe()),e[3]?H?(H.p(e,o),o[0]&8&&d(H,1)):(H=_t(e),H.c(),d(H,1),H.m(q.parentNode,q)):H&&(Ee(),y(H,1,1,()=>{H=null}),xe()),e[4]?A?(A.p(e,o),o[0]&16&&d(A,1)):(A=ut(e),A.c(),d(A,1),A.m(E.parentNode,E)):A&&(Ee(),y(A,1,1,()=>{A=null}),xe()),e[5]?I?(I.p(e,o),o[0]&32&&d(I,1)):(I=ft(e),I.c(),d(I,1),I.m(_.parentNode,_)):I&&(Ee(),y(I,1,1,()=>{I=null}),xe()),e[6]?U?(U.p(e,o),o[0]&64&&d(U,1)):(U=dt(e),U.c(),d(U,1),U.m(v.parentNode,v)):U&&(Ee(),y(U,1,1,()=>{U=null}),xe());const Be={};o[0]&1&&(Be.data=e[0]),o[0]&1|o[1]&8388608&&(Be.$$scope={dirty:o,ctx:e}),G.$set(Be);const Ke={};o[0]&2&&(Ke.data=e[1]),o[1]&8388608&&(Ke.$$scope={dirty:o,ctx:e}),z.$set(Ke);const tt={};o[0]&4&&(tt.data=e[2]),X.$set(tt);const Ve={};o[0]&8&&(Ve.data=e[3]),o[0]&8|o[1]&8388608&&(Ve.$$scope={dirty:o,ctx:e}),te.$set(Ve);const Ze={};o[0]&16&&(Ze.data=e[4]),o[1]&8388608&&(Ze.$$scope={dirty:o,ctx:e}),h.$set(Ze);const at={};o[0]&64&&(at.data=e[6]),Re.$set(at);const Ge={};o[0]&32&&(Ge.data=e[5]),o[1]&8388608&&(Ge.$$scope={dirty:o,ctx:e}),qe.$set(Ge)},i(e){Oe||(d(S),d(L),d(D),d(H),d(A),d(I),d(U),d(G.$$.fragment,e),d(z.$$.fragment,e),d(X.$$.fragment,e),d(te.$$.fragment,e),d(h.$$.fragment,e),d(Re.$$.fragment,e),d(qe.$$.fragment,e),Oe=!0)},o(e){y(S),y(L),y(D),y(H),y(A),y(I),y(U),y(G.$$.fragment,e),y(z.$$.fragment,e),y(X.$$.fragment,e),y(te.$$.fragment,e),y(h.$$.fragment,e),y(Re.$$.fragment,e),y(qe.$$.fragment,e),Oe=!1},d(e){e&&(i(a),i(n),i(s),i(f),i(w),i(q),i(E),i(_),i(v),i(u),i(ge),i(B),i(Z),i(P),i(ye),i(he),i(j),i(me),i(ae),i(ke),i(J),i(O),i(be),i(re),i(W),i(we),i(K),i(ee),i(Q),i($e),i(Te),i(N),i(ce),i(se),i(Ce),i(Ue),i(_e),i(Ne),i(Fe),i(ze),i(Pe)),ue&&ue.d(e),je.d(e),i(r),i(t),fe&&fe.d(e),i(m),S&&S.d(e),L&&L.d(e),D&&D.d(e),H&&H.d(e),A&&A.d(e),I&&I.d(e),U&&U.d(e),$(G,e),$(z,e),$(X,e),$(te,e),$(h,e),$(Re,e),$(qe,e)}}}const b={title:"Forecast accuracy"};function Yt(l,a,r){let t,m;rt(l,Lt,h=>r(37,t=h)),rt(l,nt,h=>r(43,m=h));let{data:n}=a,{data:s={},customFormattingSettings:f,__db:w,inputs:q}=n;ht(nt,m="ffc3c9b767bc64310a3d1b3837f09ffb",m);let E=qt(Mt(q));kt(E.subscribe(h=>q=h)),bt(Et,{getCustomFormats:()=>f.customFormats||[]});const _=(h,Ue)=>St(w.query,h,{query_name:Ue});Ft(_),t.params,wt(()=>!0);let v={initialData:void 0,initialError:void 0},u=Y`with m as (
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
order by month`,M=`with m as (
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
order by month`;s.acc_data&&(s.acc_data instanceof Error?v.initialError=s.acc_data:v.initialData=s.acc_data,s.acc_columns&&(v.knownColumns=s.acc_columns));let ge,B=!1;const Le=Me.createReactive({callback:h=>{r(0,ge=h)},execFn:_},{id:"acc",...v});Le(M,{noResolve:u,...v}),globalThis[Symbol.for("acc")]={get value(){return ge}};let Z={initialData:void 0,initialError:void 0},P=Y`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`,pe=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`;s.tsig_data&&(s.tsig_data instanceof Error?Z.initialError=s.tsig_data:Z.initialData=s.tsig_data,s.tsig_columns&&(Z.knownColumns=s.tsig_columns));let ye,G=!1;const he=Me.createReactive({callback:h=>{r(1,ye=h)},execFn:_},{id:"tsig",...Z});he(pe,{noResolve:P,...Z}),globalThis[Symbol.for("tsig")]={get value(){return ye}};let j={initialData:void 0,initialError:void 0},ne=Y`with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
), stat as (select month, stat_forecast_kg as s from pps.forecast_backtest where lag = 1)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - s)) / sum(a)   as statistical,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m left join stat using (month) where n12 is not null
group by 1 order by 1`,me=`with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
), stat as (select month, stat_forecast_kg as s from pps.forecast_backtest where lag = 1)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - s)) / sum(a)   as statistical,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m left join stat using (month) where n12 is not null
group by 1 order by 1`;s.fva_year_data&&(s.fva_year_data instanceof Error?j.initialError=s.fva_year_data:j.initialData=s.fva_year_data,s.fva_year_columns&&(j.knownColumns=s.fva_year_columns));let ae,De=!1;const ke=Me.createReactive({callback:h=>{r(2,ae=h)},execFn:_},{id:"fva_year",...j});ke(me,{noResolve:ne,...j}),globalThis[Symbol.for("fva_year")]={get value(){return ae}};let z={initialData:void 0,initialError:void 0},J=Y`-- same target months at every lag (last 12 months), so the lags compare like for like
with common as (
    select month from pps.forecast_backtest
    where month > (select max(month) from pps.forecast_backtest) - interval 12 month
    group by 1 having count(distinct lag) = 3
)
select 'Lag ' || cast(lag as integer) as lag, 1 - sum(abs(ordered_kg - stat_forecast_kg)) / sum(ordered_kg) as accuracy,
       (select 1 - sum(abs(ordered_kg - forecast_kg)) / sum(ordered_kg) from pps.demand_monthly
         where month in (select month from common)) as plan_accuracy
from pps.forecast_backtest where month in (select month from common)
group by lag order by lag`,O=`-- same target months at every lag (last 12 months), so the lags compare like for like
with common as (
    select month from pps.forecast_backtest
    where month > (select max(month) from pps.forecast_backtest) - interval 12 month
    group by 1 having count(distinct lag) = 3
)
select 'Lag ' || cast(lag as integer) as lag, 1 - sum(abs(ordered_kg - stat_forecast_kg)) / sum(ordered_kg) as accuracy,
       (select 1 - sum(abs(ordered_kg - forecast_kg)) / sum(ordered_kg) from pps.demand_monthly
         where month in (select month from common)) as plan_accuracy
from pps.forecast_backtest where month in (select month from common)
group by lag order by lag`;s.by_lag_data&&(s.by_lag_data instanceof Error?z.initialError=s.by_lag_data:z.initialData=s.by_lag_data,s.by_lag_columns&&(z.knownColumns=s.by_lag_columns));let He,be=!1;const re=Me.createReactive({callback:h=>{r(3,He=h)},execFn:_},{id:"by_lag",...z});re(O,{noResolve:J,...z}),globalThis[Symbol.for("by_lag")]={get value(){return He}};let le={initialData:void 0,initialError:void 0},W=Y`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`,X=`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`;s.by_customer_data&&(s.by_customer_data instanceof Error?le.initialError=s.by_customer_data:le.initialData=s.by_customer_data,s.by_customer_columns&&(le.knownColumns=s.by_customer_columns));let we,K=!1;const Ae=Me.createReactive({callback:h=>{r(4,we=h)},execFn:_},{id:"by_customer",...le});Ae(X,{noResolve:W,...le}),globalThis[Symbol.for("by_customer")]={get value(){return we}};let ee={initialData:void 0,initialError:void 0},Q=Y`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc`,ve=`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc`;s.by_sku_data&&(s.by_sku_data instanceof Error?ee.initialError=s.by_sku_data:ee.initialData=s.by_sku_data,s.by_sku_columns&&(ee.knownColumns=s.by_sku_columns));let $e,te=!1;const Te=Me.createReactive({callback:h=>{r(5,$e=h)},execFn:_},{id:"by_sku",...ee});Te(ve,{noResolve:Q,...ee}),globalThis[Symbol.for("by_sku")]={get value(){return $e}};let N={initialData:void 0,initialError:void 0},ie=Y`select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack`,ce="select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack";s.sku_monthly_data&&(s.sku_monthly_data instanceof Error?N.initialError=s.sku_monthly_data:N.initialData=s.sku_monthly_data,s.sku_monthly_columns&&(N.knownColumns=s.sku_monthly_columns));let se,Ie=!1;const Ce=Me.createReactive({callback:h=>{r(6,se=h)},execFn:_},{id:"sku_monthly",...N});return Ce(ce,{noResolve:ie,...N}),globalThis[Symbol.for("sku_monthly")]={get value(){return se}},l.$$set=h=>{"data"in h&&r(7,n=h.data)},l.$$.update=()=>{l.$$.dirty[0]&128&&r(8,{data:s={},customFormattingSettings:f,__db:w}=n,s),l.$$.dirty[0]&256&&xt.set(Object.keys(s).length>0),l.$$.dirty[1]&64&&t.params,l.$$.dirty[0]&7680&&(u||!B?u||(Le(M,{noResolve:u,...v}),r(12,B=!0)):Le(M,{noResolve:u})),l.$$.dirty[0]&122880&&(P||!G?P||(he(pe,{noResolve:P,...Z}),r(16,G=!0)):he(pe,{noResolve:P})),l.$$.dirty[0]&1966080&&(ne||!De?ne||(ke(me,{noResolve:ne,...j}),r(20,De=!0)):ke(me,{noResolve:ne})),l.$$.dirty[0]&31457280&&(J||!be?J||(re(O,{noResolve:J,...z}),r(24,be=!0)):re(O,{noResolve:J})),l.$$.dirty[0]&503316480&&(W||!K?W||(Ae(X,{noResolve:W,...le}),r(28,K=!0)):Ae(X,{noResolve:W})),l.$$.dirty[0]&1610612736|l.$$.dirty[1]&3&&(Q||!te?Q||(Te(ve,{noResolve:Q,...ee}),r(32,te=!0)):Te(ve,{noResolve:Q})),l.$$.dirty[1]&60&&(ie||!Ie?ie||(Ce(ce,{noResolve:ie,...N}),r(36,Ie=!0)):Ce(ce,{noResolve:ie}))},r(10,u=Y`with m as (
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
order by month`),r(11,M=`with m as (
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
order by month`),r(14,P=Y`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),r(15,pe=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),r(18,ne=Y`with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
), stat as (select month, stat_forecast_kg as s from pps.forecast_backtest where lag = 1)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - s)) / sum(a)   as statistical,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m left join stat using (month) where n12 is not null
group by 1 order by 1`),r(19,me=`with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
), stat as (select month, stat_forecast_kg as s from pps.forecast_backtest where lag = 1)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - s)) / sum(a)   as statistical,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m left join stat using (month) where n12 is not null
group by 1 order by 1`),r(22,J=Y`-- same target months at every lag (last 12 months), so the lags compare like for like
with common as (
    select month from pps.forecast_backtest
    where month > (select max(month) from pps.forecast_backtest) - interval 12 month
    group by 1 having count(distinct lag) = 3
)
select 'Lag ' || cast(lag as integer) as lag, 1 - sum(abs(ordered_kg - stat_forecast_kg)) / sum(ordered_kg) as accuracy,
       (select 1 - sum(abs(ordered_kg - forecast_kg)) / sum(ordered_kg) from pps.demand_monthly
         where month in (select month from common)) as plan_accuracy
from pps.forecast_backtest where month in (select month from common)
group by lag order by lag`),r(23,O=`-- same target months at every lag (last 12 months), so the lags compare like for like
with common as (
    select month from pps.forecast_backtest
    where month > (select max(month) from pps.forecast_backtest) - interval 12 month
    group by 1 having count(distinct lag) = 3
)
select 'Lag ' || cast(lag as integer) as lag, 1 - sum(abs(ordered_kg - stat_forecast_kg)) / sum(ordered_kg) as accuracy,
       (select 1 - sum(abs(ordered_kg - forecast_kg)) / sum(ordered_kg) from pps.demand_monthly
         where month in (select month from common)) as plan_accuracy
from pps.forecast_backtest where month in (select month from common)
group by lag order by lag`),r(26,W=Y`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`),r(27,X=`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`),r(30,Q=Y`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc`),r(31,ve=`select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc`),r(34,ie=Y`select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack`),r(35,ce="select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack"),[ge,ye,ae,He,we,$e,se,n,s,v,u,M,B,Z,P,pe,G,j,ne,me,De,z,J,O,be,le,W,X,K,ee,Q,ve,te,N,ie,ce,Ie,t]}class sa extends Ct{constructor(a){super(),Rt(this,a,Yt,Xt,pt,{data:7},null,[-1,-1])}}export{sa as component};
