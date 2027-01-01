import{s as Ne,d as l,i as u,a as he,b as y,c as d,h as Pe,e as E,f as be,g as W,j as p,k as R,l as qe,m as je,o as ze,n as Qe,p as Ue,q as ne,r as Xe,t as Ye,u as Be}from"../chunks/scheduler.DUZ7NkH-.js";import{S as Oe,i as Ze,d as x,t as h,a as g,c as ge,m as D,b as L,e as H,g as ye}from"../chunks/index.6mO2oaJE.js";import{D as Ve,C as ue}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.6Tw4165o.js";import{w as Ge}from"../chunks/entry.DpBo3pno.js";import{e as Ke,s as Je,Q as we,p as We,a as Fe,r as xe,C as et}from"../chunks/inferColumnTypes.QG4_TvtT.js";import{h as oe}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as tt}from"../chunks/stores.D3pflitP.js";import{Q as ve}from"../chunks/getCompletedData.BHAhTAO_.js";import{B as rt}from"../chunks/BarChart.Dy15LZbs.js";import{L as De}from"../chunks/LineChart.Pw0yn5_a.js";import{R as Ce}from"../chunks/ReferenceLine.CSSsekfq.js";import{p as at}from"../chunks/profile.BW8tN6E9.js";function st(_){let r,a=f.title+"",e;return{c(){r=R("h1"),e=Be(a),this.h()},l(n){r=E(n,"H1",{class:!0});var o=Xe(r);e=Ye(o,a),o.forEach(l),this.h()},h(){y(r,"class","title")},m(n,o){u(n,r,o),he(r,e)},p:ne,d(n){n&&l(r)}}}function ot(_){return{c(){this.h()},l(r){this.h()},h(){document.title="Evidence"},m:ne,p:ne,d:ne}}function nt(_){let r,a,e,n,o;return document.title=r=f.title,{c(){a=p(),e=R("meta"),n=p(),o=R("meta"),this.h()},l(s){a=d(s),e=E(s,"META",{property:!0,content:!0}),n=d(s),o=E(s,"META",{name:!0,content:!0}),this.h()},h(){var s,c;y(e,"property","og:title"),y(e,"content",((s=f.og)==null?void 0:s.title)??f.title),y(o,"name","twitter:title"),y(o,"content",((c=f.og)==null?void 0:c.title)??f.title)},m(s,c){u(s,a,c),u(s,e,c),u(s,n,c),u(s,o,c)},p(s,c){c&0&&r!==(r=f.title)&&(document.title=r)},d(s){s&&(l(a),l(e),l(n),l(o))}}}function mt(_){var o,s;let r,a,e=(f.description||((o=f.og)==null?void 0:o.description))&&it(),n=((s=f.og)==null?void 0:s.image)&&lt();return{c(){e&&e.c(),r=p(),n&&n.c(),a=be()},l(c){e&&e.l(c),r=d(c),n&&n.l(c),a=be()},m(c,w){e&&e.m(c,w),u(c,r,w),n&&n.m(c,w),u(c,a,w)},p(c,w){var v,q;(f.description||(v=f.og)!=null&&v.description)&&e.p(c,w),(q=f.og)!=null&&q.image&&n.p(c,w)},d(c){c&&(l(r),l(a)),e&&e.d(c),n&&n.d(c)}}}function it(_){let r,a,e,n,o;return{c(){r=R("meta"),a=p(),e=R("meta"),n=p(),o=R("meta"),this.h()},l(s){r=E(s,"META",{name:!0,content:!0}),a=d(s),e=E(s,"META",{property:!0,content:!0}),n=d(s),o=E(s,"META",{name:!0,content:!0}),this.h()},h(){var s,c,w;y(r,"name","description"),y(r,"content",f.description??((s=f.og)==null?void 0:s.description)),y(e,"property","og:description"),y(e,"content",((c=f.og)==null?void 0:c.description)??f.description),y(o,"name","twitter:description"),y(o,"content",((w=f.og)==null?void 0:w.description)??f.description)},m(s,c){u(s,r,c),u(s,a,c),u(s,e,c),u(s,n,c),u(s,o,c)},p:ne,d(s){s&&(l(r),l(a),l(e),l(n),l(o))}}}function lt(_){let r,a,e;return{c(){r=R("meta"),a=p(),e=R("meta"),this.h()},l(n){r=E(n,"META",{property:!0,content:!0}),a=d(n),e=E(n,"META",{name:!0,content:!0}),this.h()},h(){var n,o;y(r,"property","og:image"),y(r,"content",Fe((n=f.og)==null?void 0:n.image)),y(e,"name","twitter:image"),y(e,"content",Fe((o=f.og)==null?void 0:o.image))},m(n,o){u(n,r,o),u(n,a,o),u(n,e,o)},p:ne,d(n){n&&(l(r),l(a),l(e))}}}function Le(_){let r,a;return r=new ve({props:{queryID:"acc",queryResult:_[0]}}),{c(){H(r.$$.fragment)},l(e){L(r.$$.fragment,e)},m(e,n){D(r,e,n),a=!0},p(e,n){const o={};n[0]&1&&(o.queryResult=e[0]),r.$set(o)},i(e){a||(g(r.$$.fragment,e),a=!0)},o(e){h(r.$$.fragment,e),a=!1},d(e){x(r,e)}}}function He(_){let r,a;return r=new ve({props:{queryID:"tsig",queryResult:_[1]}}),{c(){H(r.$$.fragment)},l(e){L(r.$$.fragment,e)},m(e,n){D(r,e,n),a=!0},p(e,n){const o={};n[0]&2&&(o.queryResult=e[1]),r.$set(o)},i(e){a||(g(r.$$.fragment,e),a=!0)},o(e){h(r.$$.fragment,e),a=!1},d(e){x(r,e)}}}function Se(_){let r,a;return r=new ve({props:{queryID:"fva_year",queryResult:_[2]}}),{c(){H(r.$$.fragment)},l(e){L(r.$$.fragment,e)},m(e,n){D(r,e,n),a=!0},p(e,n){const o={};n[0]&4&&(o.queryResult=e[2]),r.$set(o)},i(e){a||(g(r.$$.fragment,e),a=!0)},o(e){h(r.$$.fragment,e),a=!1},d(e){x(r,e)}}}function Ae(_){let r,a;return r=new ve({props:{queryID:"by_customer",queryResult:_[3]}}),{c(){H(r.$$.fragment)},l(e){L(r.$$.fragment,e)},m(e,n){D(r,e,n),a=!0},p(e,n){const o={};n[0]&8&&(o.queryResult=e[3]),r.$set(o)},i(e){a||(g(r.$$.fragment,e),a=!0)},o(e){h(r.$$.fragment,e),a=!1},d(e){x(r,e)}}}function ct(_){let r,a;return r=new Ce({props:{data:_[0].slice(0,1),y:"target",label:"Target",color:"warning",lineType:"dashed"}}),{c(){H(r.$$.fragment)},l(e){L(r.$$.fragment,e)},m(e,n){D(r,e,n),a=!0},p(e,n){const o={};n[0]&1&&(o.data=e[0].slice(0,1)),r.$set(o)},i(e){a||(g(r.$$.fragment,e),a=!0)},o(e){h(r.$$.fragment,e),a=!1},d(e){x(r,e)}}}function ut(_){let r,a,e,n;return r=new Ce({props:{y:"4",label:"+4: under-forecasting",color:"negative",lineType:"dashed"}}),e=new Ce({props:{y:"-4",label:"−4: over-forecasting",color:"negative",lineType:"dashed"}}),{c(){H(r.$$.fragment),a=p(),H(e.$$.fragment)},l(o){L(r.$$.fragment,o),a=d(o),L(e.$$.fragment,o)},m(o,s){D(r,o,s),u(o,a,s),D(e,o,s),n=!0},p:ne,i(o){n||(g(r.$$.fragment,o),g(e.$$.fragment,o),n=!0)},o(o){h(r.$$.fragment,o),h(e.$$.fragment,o),n=!1},d(o){o&&l(a),x(r,o),x(e,o)}}}function _t(_){let r,a,e,n,o,s,c,w,v,q,S,F;return r=new ue({props:{id:"customer",title:"Customer"}}),e=new ue({props:{id:"xyz",title:"Segment"}}),o=new ue({props:{id:"accuracy",fmt:"pct1",title:"Accuracy"}}),c=new ue({props:{id:"bias",fmt:"pct1",title:"Bias"}}),v=new ue({props:{id:"order_variability",fmt:"pct0",title:"Variability"}}),S=new ue({props:{id:"tonnes",fmt:"num0",title:"Orders (t)"}}),{c(){H(r.$$.fragment),a=p(),H(e.$$.fragment),n=p(),H(o.$$.fragment),s=p(),H(c.$$.fragment),w=p(),H(v.$$.fragment),q=p(),H(S.$$.fragment)},l(i){L(r.$$.fragment,i),a=d(i),L(e.$$.fragment,i),n=d(i),L(o.$$.fragment,i),s=d(i),L(c.$$.fragment,i),w=d(i),L(v.$$.fragment,i),q=d(i),L(S.$$.fragment,i)},m(i,k){D(r,i,k),u(i,a,k),D(e,i,k),u(i,n,k),D(o,i,k),u(i,s,k),D(c,i,k),u(i,w,k),D(v,i,k),u(i,q,k),D(S,i,k),F=!0},p:ne,i(i){F||(g(r.$$.fragment,i),g(e.$$.fragment,i),g(o.$$.fragment,i),g(c.$$.fragment,i),g(v.$$.fragment,i),g(S.$$.fragment,i),F=!0)},o(i){h(r.$$.fragment,i),h(e.$$.fragment,i),h(o.$$.fragment,i),h(c.$$.fragment,i),h(v.$$.fragment,i),h(S.$$.fragment,i),F=!1},d(i){i&&(l(a),l(n),l(s),l(w),l(q)),x(r,i),x(e,i),x(o,i),x(c,i),x(v,i),x(S,i)}}}function ft(_){let r,a,e,n,o,s,c,w,v,q,S="Detail behind the Demand planning tiles. All on the yearly plan held in the ERP.",F,i,k='<a href="#accuracy-over-time">Accuracy over time</a>',ee,Y,ie="Descriptive · each month and rolling 12 months",z,A,O,N,le='<a href="#tracking-signal">Tracking signal</a>',te,I,Z="Diagnostic · rolling 12 months; outside ±4 the error is one-sided: re-fit the forecast",V,Q,re,P,G='<a href="#forecast-value-added">Forecast value added</a>',U,j,ce="Diagnostic · yearly accuracy of the plan against two naive forecasts",ae,X,b,B,Me='<a href="#by-customer">By customer</a>',fe,me,Ee="Diagnostic · last 12 months · XYZ by order variability",de,se,pe,K=typeof f<"u"&&f.title&&f.hide_title!==!0&&st();function Ie(t,m){return typeof f<"u"&&f.title?nt:ot}let _e=Ie()(_),J=typeof f=="object"&&mt(),$=_[0]&&Le(_),T=_[1]&&He(_),C=_[2]&&Se(_),M=_[3]&&Ae(_);return A=new De({props:{data:_[0],x:"month",y:["accuracy","accuracy_12m"],yFmt:"pct0",yMin:"0.5",colorPalette:["#236aa4","#9ec5e3"],title:"Forecast accuracy vs target",$$slots:{default:[ct]},$$scope:{ctx:_}}}),Q=new De({props:{data:_[1],x:"month",y:"tracking_signal",yFmt:"num1",colorPalette:["#236aa4"],yMin:"-5",yMax:"5",title:"Tracking signal",$$slots:{default:[ut]},$$scope:{ctx:_}}}),X=new rt({props:{data:_[2],x:"year",y:["our_plan","same_month_last_year","last_month"],type:"grouped",sort:"false",yFmt:"pct0",yMin:"0.6",colorPalette:["#236aa4","#9ec5e3","#c9d6e3"],title:"Plan vs naive forecasts"}}),se=new Ve({props:{data:_[3],rows:"5",$$slots:{default:[_t]},$$scope:{ctx:_}}}),{c(){K&&K.c(),r=p(),_e.c(),a=R("meta"),e=R("meta"),J&&J.c(),n=be(),o=p(),$&&$.c(),s=p(),T&&T.c(),c=p(),C&&C.c(),w=p(),M&&M.c(),v=p(),q=R("small"),q.textContent=S,F=p(),i=R("h2"),i.innerHTML=k,ee=p(),Y=R("small"),Y.textContent=ie,z=p(),H(A.$$.fragment),O=p(),N=R("h2"),N.innerHTML=le,te=p(),I=R("small"),I.textContent=Z,V=p(),H(Q.$$.fragment),re=p(),P=R("h2"),P.innerHTML=G,U=p(),j=R("small"),j.textContent=ce,ae=p(),H(X.$$.fragment),b=p(),B=R("h2"),B.innerHTML=Me,fe=p(),me=R("small"),me.textContent=Ee,de=p(),H(se.$$.fragment),this.h()},l(t){K&&K.l(t),r=d(t);const m=Pe("svelte-2igo1p",document.head);_e.l(m),a=E(m,"META",{name:!0,content:!0}),e=E(m,"META",{name:!0,content:!0}),J&&J.l(m),n=be(),m.forEach(l),o=d(t),$&&$.l(t),s=d(t),T&&T.l(t),c=d(t),C&&C.l(t),w=d(t),M&&M.l(t),v=d(t),q=E(t,"SMALL",{"data-svelte-h":!0}),W(q)!=="svelte-tb3wm3"&&(q.textContent=S),F=d(t),i=E(t,"H2",{class:!0,id:!0,"data-svelte-h":!0}),W(i)!=="svelte-mbs822"&&(i.innerHTML=k),ee=d(t),Y=E(t,"SMALL",{"data-svelte-h":!0}),W(Y)!=="svelte-1321wv8"&&(Y.textContent=ie),z=d(t),L(A.$$.fragment,t),O=d(t),N=E(t,"H2",{class:!0,id:!0,"data-svelte-h":!0}),W(N)!=="svelte-bjdxiv"&&(N.innerHTML=le),te=d(t),I=E(t,"SMALL",{"data-svelte-h":!0}),W(I)!=="svelte-yvec10"&&(I.textContent=Z),V=d(t),L(Q.$$.fragment,t),re=d(t),P=E(t,"H2",{class:!0,id:!0,"data-svelte-h":!0}),W(P)!=="svelte-m6hs8u"&&(P.innerHTML=G),U=d(t),j=E(t,"SMALL",{"data-svelte-h":!0}),W(j)!=="svelte-1ts3b3i"&&(j.textContent=ce),ae=d(t),L(X.$$.fragment,t),b=d(t),B=E(t,"H2",{class:!0,id:!0,"data-svelte-h":!0}),W(B)!=="svelte-6mygz"&&(B.innerHTML=Me),fe=d(t),me=E(t,"SMALL",{"data-svelte-h":!0}),W(me)!=="svelte-1gbjpl3"&&(me.textContent=Ee),de=d(t),L(se.$$.fragment,t),this.h()},h(){y(a,"name","twitter:card"),y(a,"content","summary_large_image"),y(e,"name","twitter:site"),y(e,"content","@evidence_dev"),y(i,"class","markdown"),y(i,"id","accuracy-over-time"),y(N,"class","markdown"),y(N,"id","tracking-signal"),y(P,"class","markdown"),y(P,"id","forecast-value-added"),y(B,"class","markdown"),y(B,"id","by-customer")},m(t,m){K&&K.m(t,m),u(t,r,m),_e.m(document.head,null),he(document.head,a),he(document.head,e),J&&J.m(document.head,null),he(document.head,n),u(t,o,m),$&&$.m(t,m),u(t,s,m),T&&T.m(t,m),u(t,c,m),C&&C.m(t,m),u(t,w,m),M&&M.m(t,m),u(t,v,m),u(t,q,m),u(t,F,m),u(t,i,m),u(t,ee,m),u(t,Y,m),u(t,z,m),D(A,t,m),u(t,O,m),u(t,N,m),u(t,te,m),u(t,I,m),u(t,V,m),D(Q,t,m),u(t,re,m),u(t,P,m),u(t,U,m),u(t,j,m),u(t,ae,m),D(X,t,m),u(t,b,m),u(t,B,m),u(t,fe,m),u(t,me,m),u(t,de,m),D(se,t,m),pe=!0},p(t,m){typeof f<"u"&&f.title&&f.hide_title!==!0&&K.p(t,m),_e.p(t,m),typeof f=="object"&&J.p(t,m),t[0]?$?($.p(t,m),m[0]&1&&g($,1)):($=Le(t),$.c(),g($,1),$.m(s.parentNode,s)):$&&(ye(),h($,1,1,()=>{$=null}),ge()),t[1]?T?(T.p(t,m),m[0]&2&&g(T,1)):(T=He(t),T.c(),g(T,1),T.m(c.parentNode,c)):T&&(ye(),h(T,1,1,()=>{T=null}),ge()),t[2]?C?(C.p(t,m),m[0]&4&&g(C,1)):(C=Se(t),C.c(),g(C,1),C.m(w.parentNode,w)):C&&(ye(),h(C,1,1,()=>{C=null}),ge()),t[3]?M?(M.p(t,m),m[0]&8&&g(M,1)):(M=Ae(t),M.c(),g(M,1),M.m(v.parentNode,v)):M&&(ye(),h(M,1,1,()=>{M=null}),ge());const ke={};m[0]&1&&(ke.data=t[0]),m[0]&1|m[1]&32&&(ke.$$scope={dirty:m,ctx:t}),A.$set(ke);const $e={};m[0]&2&&($e.data=t[1]),m[1]&32&&($e.$$scope={dirty:m,ctx:t}),Q.$set($e);const Re={};m[0]&4&&(Re.data=t[2]),X.$set(Re);const Te={};m[0]&8&&(Te.data=t[3]),m[1]&32&&(Te.$$scope={dirty:m,ctx:t}),se.$set(Te)},i(t){pe||(g($),g(T),g(C),g(M),g(A.$$.fragment,t),g(Q.$$.fragment,t),g(X.$$.fragment,t),g(se.$$.fragment,t),pe=!0)},o(t){h($),h(T),h(C),h(M),h(A.$$.fragment,t),h(Q.$$.fragment,t),h(X.$$.fragment,t),h(se.$$.fragment,t),pe=!1},d(t){t&&(l(r),l(o),l(s),l(c),l(w),l(v),l(q),l(F),l(i),l(ee),l(Y),l(z),l(O),l(N),l(te),l(I),l(V),l(re),l(P),l(U),l(j),l(ae),l(b),l(B),l(fe),l(me),l(de)),K&&K.d(t),_e.d(t),l(a),l(e),J&&J.d(t),l(n),$&&$.d(t),T&&T.d(t),C&&C.d(t),M&&M.d(t),x(A,t),x(Q,t),x(X,t),x(se,t)}}}const f={title:"Forecast accuracy"};function dt(_,r,a){let e,n;qe(_,tt,b=>a(22,e=b)),qe(_,xe,b=>a(28,n=b));let{data:o}=r,{data:s={},customFormattingSettings:c,__db:w,inputs:v}=o;je(xe,n="ffc3c9b767bc64310a3d1b3837f09ffb",n);let q=Ke(Ge(v));ze(q.subscribe(b=>v=b)),Qe(et,{getCustomFormats:()=>c.customFormats||[]});const S=(b,B)=>at(w.query,b,{query_name:B});Je(S),e.params,Ue(()=>!0);let F={initialData:void 0,initialError:void 0},i=oe`with m as (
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
order by month`,k=`with m as (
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
order by month`;s.acc_data&&(s.acc_data instanceof Error?F.initialError=s.acc_data:F.initialData=s.acc_data,s.acc_columns&&(F.knownColumns=s.acc_columns));let ee,Y=!1;const ie=we.createReactive({callback:b=>{a(0,ee=b)},execFn:S},{id:"acc",...F});ie(k,{noResolve:i,...F}),globalThis[Symbol.for("acc")]={get value(){return ee}};let z={initialData:void 0,initialError:void 0},A=oe`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`,O=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`;s.tsig_data&&(s.tsig_data instanceof Error?z.initialError=s.tsig_data:z.initialData=s.tsig_data,s.tsig_columns&&(z.knownColumns=s.tsig_columns));let N,le=!1;const te=we.createReactive({callback:b=>{a(1,N=b)},execFn:S},{id:"tsig",...z});te(O,{noResolve:A,...z}),globalThis[Symbol.for("tsig")]={get value(){return N}};let I={initialData:void 0,initialError:void 0},Z=oe`with m as (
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
group by 1 order by 1`,V=`with m as (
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
group by 1 order by 1`;s.fva_year_data&&(s.fva_year_data instanceof Error?I.initialError=s.fva_year_data:I.initialData=s.fva_year_data,s.fva_year_columns&&(I.knownColumns=s.fva_year_columns));let Q,re=!1;const P=we.createReactive({callback:b=>{a(2,Q=b)},execFn:S},{id:"fva_year",...I});P(V,{noResolve:Z,...I}),globalThis[Symbol.for("fva_year")]={get value(){return Q}};let G={initialData:void 0,initialError:void 0},U=oe`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`,j=`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`;s.by_customer_data&&(s.by_customer_data instanceof Error?G.initialError=s.by_customer_data:G.initialData=s.by_customer_data,s.by_customer_columns&&(G.knownColumns=s.by_customer_columns));let ce,ae=!1;const X=we.createReactive({callback:b=>{a(3,ce=b)},execFn:S},{id:"by_customer",...G});return X(j,{noResolve:U,...G}),globalThis[Symbol.for("by_customer")]={get value(){return ce}},_.$$set=b=>{"data"in b&&a(4,o=b.data)},_.$$.update=()=>{_.$$.dirty[0]&16&&a(5,{data:s={},customFormattingSettings:c,__db:w}=o,s),_.$$.dirty[0]&32&&We.set(Object.keys(s).length>0),_.$$.dirty[0]&4194304&&e.params,_.$$.dirty[0]&960&&(i||!Y?i||(ie(k,{noResolve:i,...F}),a(9,Y=!0)):ie(k,{noResolve:i})),_.$$.dirty[0]&15360&&(A||!le?A||(te(O,{noResolve:A,...z}),a(13,le=!0)):te(O,{noResolve:A})),_.$$.dirty[0]&245760&&(Z||!re?Z||(P(V,{noResolve:Z,...I}),a(17,re=!0)):P(V,{noResolve:Z})),_.$$.dirty[0]&3932160&&(U||!ae?U||(X(j,{noResolve:U,...G}),a(21,ae=!0)):X(j,{noResolve:U}))},a(7,i=oe`with m as (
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
order by month`),a(8,k=`with m as (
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
order by month`),a(11,A=oe`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),a(12,O=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),a(15,Z=oe`with m as (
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
group by 1 order by 1`),a(16,V=`with m as (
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
group by 1 order by 1`),a(19,U=oe`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`),a(20,j=`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`),[ee,N,Q,ce,o,s,F,i,k,Y,z,A,O,le,I,Z,V,re,G,U,j,ae,e]}class Rt extends Oe{constructor(r){super(),Ze(this,r,dt,ft,Ne,{data:4},null,[-1,-1])}}export{Rt as component};
