import{s as Zt,G as Xa,l as ya,H as ws,q as Je,I as ca,v as ka,d as f,w as va,x as Ca,y as Ta,i as _,c as h,j as p,f as Vt,Y as ba,Z as Za,a as fa,b as E,h as hs,e as O,g as Le,k as N,m as ps,o as ys,n as bs,p as ks,r as vs,t as Cs,u as Ts}from"../chunks/scheduler.ChytSHg8.js";import{S as Kt,i as xt,d as k,t as d,a as u,m as v,b as C,e as T,g as Ze,c as Ke}from"../chunks/index.BKUYN56O.js";import{p as Fs,c as Ss,g as Fa,d as xe,Z as Ms,e as Ie,t as ua,o as Rs,_ as As,b as Ls,$ as qs,w as _s,Q as Es,R as Ds,V as Ps,x as Hs,D as Is,C as Yt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BikaxvQN.js";import{w as Os}from"../chunks/entry.DVd0n_AL.js";import{Q as je,e as Ns,s as zs,p as Bs,a as Ka,r as xa,C as Gs}from"../chunks/inferColumnTypes.D2VjVWMx.js";import{h as U}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Ws}from"../chunks/stores.DxOpBlyY.js";import{D as Ja}from"../chunks/Details.CUCusPv5.js";import{g as Us,b as js,C as Qs,E as Ys,Q as et}from"../chunks/getCompletedData.CObcCRWh.js";import{B as ia}from"../chunks/BarChart.D625PlUz.js";import{B as gt,R as _a}from"../chunks/ReferenceLine.DCO837oB.js";import{L as ma}from"../chunks/LineChart.CyGs2coZ.js";import{R as Vs}from"../chunks/ReferenceArea.DCb7E6VS.js";import{p as Xs}from"../chunks/profile.BW8tN6E9.js";function Zs(r,t,a){let e,o,l,n,c,g,S,L,F,z,y,D,$,x,Y,J,B,_e,te=Je,fe=()=>(te(),te=ca(o,w=>a(29,_e=w)),o),qe,j=Je,le=()=>(j(),j=ca(e,w=>a(30,qe=w)),e),q;r.$$.on_destroy.push(()=>te()),r.$$.on_destroy.push(()=>j());let Oe=Xa(Fs);ya(r,Oe,w=>a(31,q=w));let ue=Xa(Ss);const{resolveColor:Ue}=Fa();let{y:R=void 0}=t;const Ne=!!R;let{series:V=void 0}=t;const ae=!!V;let{options:ce=void 0}=t,{size:X=void 0}=t,{name:G=void 0}=t,{shape:Q=void 0}=t,{fillColor:P=void 0}=t,{opacity:Ee=.7}=t,{outlineColor:De=void 0}=t,{outlineWidth:se=void 0}=t,oe=35,{scaleTo:re=1}=t,{useTooltip:Z=!1}=t,{tooltipTitle:ne}=t,{seriesOrder:ie=void 0}=t,{seriesLabelFmt:de=void 0}=t,K,H;function Pe(w){const M=w[2];return Math.sqrt(M/$*x)}let ee,ze;return Z&&(ee={tooltip:{formatter:function(M){return K?ne?H=`<span id="tooltip" style='font-weight:600'>${Ie(M.value[3],"0")}</span><br/>
                            ${xe(V)}: <span style='float:right; margin-left: 15px;'>${Ie(M.seriesName)}</span><br/>
                            ${xe(n,S)}: <span style='float:right; margin-left: 15px;'>${Ie(M.value[0],S)}</span><br/>
                            ${xe(typeof R=="object"?M.seriesName:R,L)}: <span style='float:right; margin-left: 15px;'>${Ie(M.value[1],L)}</span><br/>
                            ${xe(X,F)} <span style='font-weight: 400;'> (size)</span>: <span style='float:right; margin-left: 15px;'>${Ie(M.value[2],F)}</span>`:H=`<span id="tooltip" style='font-weight:600'>${Ie(M.seriesName)}</span><br/>
                            ${xe(n,S)}: <span style='float:right; margin-left: 15px;'>${Ie(M.value[0],S)}</span><br/>
                            ${xe(typeof R=="object"?M.seriesName:R,L)}: <span style='float:right; margin-left: 15px;'>${Ie(M.value[1],L)}</span><br/>
                            ${xe(X,F)} <span style='font-weight: 400;'> (size)</span>: <span style='float:right; margin-left: 15px;'>${Ie(M.value[2],F)}</span>`:ne?H=`<span id="tooltip" style='font-weight:600;'>${Ie(M.value[3],"0")}</span><br/>
                            <span style='font-weight: 400;'>${xe(n,S)}:</span> <span style='float:right; margin-left: 15px;'>${Ie(M.value[0],S)}</span><br/>
                            <span style='font-weight: 400;'>${xe(R,L)}:</span> <span style='float:right; margin-left: 15px;'>${Ie(M.value[1],L)}</span><br/>
                            <span style='font-weight: 400;'>${xe(X,F)} <span style='font-weight: 400;'> (size)</span>:</span> <span style='float:right; margin-left: 15px;'>${Ie(M.value[2],F)}</span>`:H=`<span id="tooltip" style='font-weight: 600;'>${xe(n,S)}:</span> <span style='float:right; margin-left: 15px;'>${Ie(M.value[0],S)}</span><br/>
                            <span style='font-weight: 600;'>${xe(R,L)}:</span> <span style='float:right; margin-left: 15px;'>${Ie(M.value[1],L)}</span><br/>
                            <span style='font-weight: 600;'>${xe(X,F)} <span style='font-weight: 400;'> (size)</span>:</span> <span style='float:right; margin-left: 15px;'>${Ie(M.value[2],F)}</span>`,H}}},ze={tooltip:{trigger:"item"}}),ws(()=>{ue.update(w=>(c?(w.yAxis={...w.yAxis,...B.xAxis},w.xAxis={...w.xAxis,...B.yAxis}):(w.yAxis[0]={...w.yAxis[0],...B.yAxis},w.xAxis={...w.xAxis,...B.xAxis}),Z&&(w.tooltip={...w.tooltip,...ze.tooltip}),w))}),r.$$set=w=>{"y"in w&&a(3,R=w.y),"series"in w&&a(4,V=w.series),"options"in w&&a(8,ce=w.options),"size"in w&&a(5,X=w.size),"name"in w&&a(6,G=w.name),"shape"in w&&a(9,Q=w.shape),"fillColor"in w&&a(10,P=w.fillColor),"opacity"in w&&a(11,Ee=w.opacity),"outlineColor"in w&&a(12,De=w.outlineColor),"outlineWidth"in w&&a(13,se=w.outlineWidth),"scaleTo"in w&&a(14,re=w.scaleTo),"useTooltip"in w&&a(15,Z=w.useTooltip),"tooltipTitle"in w&&a(7,ne=w.tooltipTitle),"seriesOrder"in w&&a(16,ie=w.seriesOrder),"seriesLabelFmt"in w&&a(17,de=w.seriesLabelFmt)},r.$$.update=()=>{r.$$.dirty[0]&1024&&le(a(1,e=Ue(P))),r.$$.dirty[0]&4096&&fe(a(0,o=Ue(De))),r.$$.dirty[0]&278528&&a(18,oe=oe*(re/1)),r.$$.dirty[1]&1&&a(27,l=q.data),r.$$.dirty[1]&1&&a(26,n=q.x),r.$$.dirty[1]&1&&a(20,c=q.swapXY),r.$$.dirty[1]&1&&a(21,g=q.xType),r.$$.dirty[1]&1&&(S=q.xFormat),r.$$.dirty[1]&1&&(L=q.yFormat),r.$$.dirty[1]&1&&(F=q.sizeFormat),r.$$.dirty[1]&1&&a(24,z=q.xMismatch),r.$$.dirty[1]&1&&a(23,y=q.columnSummary),r.$$.dirty[0]&8|r.$$.dirty[1]&1&&a(3,R=Ne?R:q.y),r.$$.dirty[0]&16|r.$$.dirty[1]&1&&a(4,V=ae?V:q.series),r.$$.dirty[0]&32|r.$$.dirty[1]&1&&a(5,X=X??q.size),r.$$.dirty[0]&128|r.$$.dirty[1]&1&&a(7,ne=ne??q.tooltipTitle),r.$$.dirty[0]&209715288&&(!V&&typeof R!="object"?(a(6,G=G??xe(R,y[R].title)),K=!1):(a(27,l=Us(l,n,R,V)),K=!0)),r.$$.dirty[0]&134217760&&a(28,D=Ms(l,X)),r.$$.dirty[0]&268435456&&($=D[1]),r.$$.dirty[0]&262144&&(x=Math.pow(oe,2)),r.$$.dirty[0]&1611147776&&a(25,Y={type:"scatter",label:{show:!1},labelLayout:{hideOverlap:!0},emphasis:{focus:"series"},symbolSize(w){return Pe(w)},symbol:Q,itemStyle:{color:qe,opacity:Ee,borderColor:_e,borderWidth:se},...ee}),r.$$.dirty[0]&33554688&&ce&&a(25,Y={...Y,...ce}),r.$$.dirty[0]&261292280&&a(22,J=js(l,n,R,V,c,Y,G,z,y,ie,X,ne,void 0,de)),r.$$.dirty[0]&4194304&&ue.update(w=>(w.series.push(...J),w.legend.data.push(...J.map(M=>M.name.toString())),w)),r.$$.dirty[0]&2097152&&(B={yAxis:{scale:!0,boundaryGap:["1%","1%"]},xAxis:{boundaryGap:[g==="time"?"2%":"1%","2%"]}})},[o,e,Oe,R,V,X,G,ne,ce,Q,P,Ee,De,se,re,Z,ie,de,oe,ee,c,g,J,y,z,Y,n,l,D,_e,qe,q]}class Ks extends Kt{constructor(t){super(),xt(this,t,Zs,null,Zt,{y:3,series:4,options:8,size:5,name:6,shape:9,fillColor:10,opacity:11,outlineColor:12,outlineWidth:13,scaleTo:14,useTooltip:15,tooltipTitle:7,seriesOrder:16,seriesLabelFmt:17},null,[-1,-1])}}function xs(r){let t,a,e;t=new Ks({props:{shape:r[27],fillColor:r[51],opacity:r[28],outlineColor:r[50],outlineWidth:r[29],scaleTo:r[30],useTooltip:r[47],seriesOrder:r[41],seriesLabelFmt:r[43]}});const o=r[56].default,l=ka(o,r,r[57],null);return{c(){T(t.$$.fragment),a=p(),l&&l.c()},l(n){C(t.$$.fragment,n),a=h(n),l&&l.l(n)},m(n,c){v(t,n,c),_(n,a,c),l&&l.m(n,c),e=!0},p(n,c){const g={};c[0]&134217728&&(g.shape=n[27]),c[1]&1048576&&(g.fillColor=n[51]),c[0]&268435456&&(g.opacity=n[28]),c[1]&524288&&(g.outlineColor=n[50]),c[0]&536870912&&(g.outlineWidth=n[29]),c[0]&1073741824&&(g.scaleTo=n[30]),c[1]&65536&&(g.useTooltip=n[47]),c[1]&1024&&(g.seriesOrder=n[41]),c[1]&4096&&(g.seriesLabelFmt=n[43]),t.$set(g),l&&l.p&&(!e||c[1]&67108864)&&va(l,o,n,n[57],e?Ta(o,n[57],c,null):Ca(n[57]),null)},i(n){e||(u(t.$$.fragment,n),u(l,n),e=!0)},o(n){d(t.$$.fragment,n),d(l,n),e=!1},d(n){n&&f(a),k(t,n),l&&l.d(n)}}}function Js(r){let t,a;return t=new Qs({props:{data:r[1],x:r[2],y:r[3],size:r[4],xFmt:r[10],yFmt:r[9],sizeFmt:r[11],tooltipTitle:r[33],series:r[5],xType:r[6],yLog:r[7],yLogBase:r[8],legend:r[14],xAxisTitle:r[15],yAxisTitle:r[16],xGridlines:r[17],yGridlines:r[18],xAxisLabels:r[19],yAxisLabels:r[20],xBaseline:r[21],yBaseline:r[22],xTickMarks:r[23],yTickMarks:r[24],yMin:r[25],yMax:r[26],title:r[12],subtitle:r[13],chartType:$s,bubble:r[46],sort:r[32],chartAreaHeight:r[31],colorPalette:r[49],echartsOptions:r[34],seriesOptions:r[35],printEchartsConfig:r[0],emptySet:r[36],emptyMessage:r[37],renderer:r[38],downloadableData:r[39],downloadableImage:r[40],connectGroup:r[42],seriesColors:r[48],leftPadding:r[44],rightPadding:r[45],$$slots:{default:[xs]},$$scope:{ctx:r}}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&2&&(l.data=e[1]),o[0]&4&&(l.x=e[2]),o[0]&8&&(l.y=e[3]),o[0]&16&&(l.size=e[4]),o[0]&1024&&(l.xFmt=e[10]),o[0]&512&&(l.yFmt=e[9]),o[0]&2048&&(l.sizeFmt=e[11]),o[1]&4&&(l.tooltipTitle=e[33]),o[0]&32&&(l.series=e[5]),o[0]&64&&(l.xType=e[6]),o[0]&128&&(l.yLog=e[7]),o[0]&256&&(l.yLogBase=e[8]),o[0]&16384&&(l.legend=e[14]),o[0]&32768&&(l.xAxisTitle=e[15]),o[0]&65536&&(l.yAxisTitle=e[16]),o[0]&131072&&(l.xGridlines=e[17]),o[0]&262144&&(l.yGridlines=e[18]),o[0]&524288&&(l.xAxisLabels=e[19]),o[0]&1048576&&(l.yAxisLabels=e[20]),o[0]&2097152&&(l.xBaseline=e[21]),o[0]&4194304&&(l.yBaseline=e[22]),o[0]&8388608&&(l.xTickMarks=e[23]),o[0]&16777216&&(l.yTickMarks=e[24]),o[0]&33554432&&(l.yMin=e[25]),o[0]&67108864&&(l.yMax=e[26]),o[0]&4096&&(l.title=e[12]),o[0]&8192&&(l.subtitle=e[13]),o[1]&32768&&(l.bubble=e[46]),o[1]&2&&(l.sort=e[32]),o[1]&1&&(l.chartAreaHeight=e[31]),o[1]&262144&&(l.colorPalette=e[49]),o[1]&8&&(l.echartsOptions=e[34]),o[1]&16&&(l.seriesOptions=e[35]),o[0]&1&&(l.printEchartsConfig=e[0]),o[1]&32&&(l.emptySet=e[36]),o[1]&64&&(l.emptyMessage=e[37]),o[1]&128&&(l.renderer=e[38]),o[1]&256&&(l.downloadableData=e[39]),o[1]&512&&(l.downloadableImage=e[40]),o[1]&2048&&(l.connectGroup=e[42]),o[1]&131072&&(l.seriesColors=e[48]),o[1]&8192&&(l.leftPadding=e[44]),o[1]&16384&&(l.rightPadding=e[45]),o[0]&2013265920|o[1]&68752384&&(l.$$scope={dirty:o,ctx:e}),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}let $s="Bubble Chart";function er(r,t,a){let e,o,l,n,{$$slots:c={},$$scope:g}=t;const{resolveColor:S,resolveColorsObject:L,resolveColorPalette:F}=Fa();let{data:z=void 0}=t,{x:y=void 0}=t,{y:D=void 0}=t,{size:$=void 0}=t,{series:x=void 0}=t,{xType:Y=void 0}=t,{yLog:J=void 0}=t,{yLogBase:B=void 0}=t,{yFmt:_e=void 0}=t,{xFmt:te=void 0}=t,{sizeFmt:fe=void 0}=t,{title:qe=void 0}=t,{subtitle:j=void 0}=t,{legend:le=void 0}=t,{xAxisTitle:q="true"}=t,{yAxisTitle:Oe="true"}=t,{xGridlines:ue=void 0}=t,{yGridlines:Ue=void 0}=t,{xAxisLabels:R=void 0}=t,{yAxisLabels:Ne=void 0}=t,{xBaseline:V=void 0}=t,{yBaseline:ae=void 0}=t,{xTickMarks:ce=void 0}=t,{yTickMarks:X=void 0}=t,{yMin:G=void 0}=t,{yMax:Q=void 0}=t,{shape:P=void 0}=t,{fillColor:Ee=void 0}=t,{opacity:De=void 0}=t,{outlineColor:se=void 0}=t,{outlineWidth:oe=void 0}=t,{scaleTo:re=void 0}=t,{chartAreaHeight:Z=void 0}=t,{sort:ne=void 0}=t,{tooltipTitle:ie=void 0}=t,de=!0,K=!0,{colorPalette:H="default"}=t,{echartsOptions:Pe=void 0}=t,{seriesOptions:ee=void 0}=t,{printEchartsConfig:ze=!1}=t,{emptySet:w=void 0}=t,{emptyMessage:M=void 0}=t,{renderer:He=void 0}=t,{downloadableData:Be=void 0}=t,{downloadableImage:Ge=void 0}=t,{seriesColors:We=void 0}=t,{seriesOrder:ge=void 0}=t,{connectGroup:b=void 0}=t,{seriesLabelFmt:me=void 0}=t,{leftPadding:W=void 0}=t,{rightPadding:tt=void 0}=t;return r.$$set=m=>{"data"in m&&a(1,z=m.data),"x"in m&&a(2,y=m.x),"y"in m&&a(3,D=m.y),"size"in m&&a(4,$=m.size),"series"in m&&a(5,x=m.series),"xType"in m&&a(6,Y=m.xType),"yLog"in m&&a(7,J=m.yLog),"yLogBase"in m&&a(8,B=m.yLogBase),"yFmt"in m&&a(9,_e=m.yFmt),"xFmt"in m&&a(10,te=m.xFmt),"sizeFmt"in m&&a(11,fe=m.sizeFmt),"title"in m&&a(12,qe=m.title),"subtitle"in m&&a(13,j=m.subtitle),"legend"in m&&a(14,le=m.legend),"xAxisTitle"in m&&a(15,q=m.xAxisTitle),"yAxisTitle"in m&&a(16,Oe=m.yAxisTitle),"xGridlines"in m&&a(17,ue=m.xGridlines),"yGridlines"in m&&a(18,Ue=m.yGridlines),"xAxisLabels"in m&&a(19,R=m.xAxisLabels),"yAxisLabels"in m&&a(20,Ne=m.yAxisLabels),"xBaseline"in m&&a(21,V=m.xBaseline),"yBaseline"in m&&a(22,ae=m.yBaseline),"xTickMarks"in m&&a(23,ce=m.xTickMarks),"yTickMarks"in m&&a(24,X=m.yTickMarks),"yMin"in m&&a(25,G=m.yMin),"yMax"in m&&a(26,Q=m.yMax),"shape"in m&&a(27,P=m.shape),"fillColor"in m&&a(52,Ee=m.fillColor),"opacity"in m&&a(28,De=m.opacity),"outlineColor"in m&&a(53,se=m.outlineColor),"outlineWidth"in m&&a(29,oe=m.outlineWidth),"scaleTo"in m&&a(30,re=m.scaleTo),"chartAreaHeight"in m&&a(31,Z=m.chartAreaHeight),"sort"in m&&a(32,ne=m.sort),"tooltipTitle"in m&&a(33,ie=m.tooltipTitle),"colorPalette"in m&&a(54,H=m.colorPalette),"echartsOptions"in m&&a(34,Pe=m.echartsOptions),"seriesOptions"in m&&a(35,ee=m.seriesOptions),"printEchartsConfig"in m&&a(0,ze=m.printEchartsConfig),"emptySet"in m&&a(36,w=m.emptySet),"emptyMessage"in m&&a(37,M=m.emptyMessage),"renderer"in m&&a(38,He=m.renderer),"downloadableData"in m&&a(39,Be=m.downloadableData),"downloadableImage"in m&&a(40,Ge=m.downloadableImage),"seriesColors"in m&&a(55,We=m.seriesColors),"seriesOrder"in m&&a(41,ge=m.seriesOrder),"connectGroup"in m&&a(42,b=m.connectGroup),"seriesLabelFmt"in m&&a(43,me=m.seriesLabelFmt),"leftPadding"in m&&a(44,W=m.leftPadding),"rightPadding"in m&&a(45,tt=m.rightPadding),"$$scope"in m&&a(57,g=m.$$scope)},r.$$.update=()=>{r.$$.dirty[1]&2097152&&a(51,e=S(Ee)),r.$$.dirty[1]&4194304&&a(50,o=S(se)),r.$$.dirty[1]&32768&&a(46,de=ua(de)),r.$$.dirty[1]&65536&&a(47,K=ua(K)),r.$$.dirty[1]&8388608&&a(49,l=F(H)),r.$$.dirty[0]&1&&a(0,ze=ua(ze)),r.$$.dirty[1]&16777216&&a(48,n=L(We))},[ze,z,y,D,$,x,Y,J,B,_e,te,fe,qe,j,le,q,Oe,ue,Ue,R,Ne,V,ae,ce,X,G,Q,P,De,oe,re,Z,ne,ie,Pe,ee,w,M,He,Be,Ge,ge,b,me,W,tt,de,K,n,l,o,e,Ee,se,H,We,c,g]}class tr extends Kt{constructor(t){super(),xt(this,t,er,Js,Zt,{data:1,x:2,y:3,size:4,series:5,xType:6,yLog:7,yLogBase:8,yFmt:9,xFmt:10,sizeFmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,xGridlines:17,yGridlines:18,xAxisLabels:19,yAxisLabels:20,xBaseline:21,yBaseline:22,xTickMarks:23,yTickMarks:24,yMin:25,yMax:26,shape:27,fillColor:52,opacity:28,outlineColor:53,outlineWidth:29,scaleTo:30,chartAreaHeight:31,sort:32,tooltipTitle:33,colorPalette:54,echartsOptions:34,seriesOptions:35,printEchartsConfig:0,emptySet:36,emptyMessage:37,renderer:38,downloadableData:39,downloadableImage:40,seriesColors:55,seriesOrder:41,connectGroup:42,seriesLabelFmt:43,leftPadding:44,rightPadding:45},null,[-1,-1])}}function ar(r){let t,a;return t=new _s({props:{error:r[7],title:"Funnel Chart"}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&128&&(l.error=e[7]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function sr(r){let t,a,e;const o=r[50].default,l=ka(o,r,r[49],null);return a=new Ys({props:{data:r[1],config:r[9],width:r[6],height:r[8],echartsOptions:r[2],printEchartsConfig:r[0],renderer:r[4],connectGroup:r[5],seriesOptions:r[3]}}),{c(){l&&l.c(),t=p(),T(a.$$.fragment)},l(n){l&&l.l(n),t=h(n),C(a.$$.fragment,n)},m(n,c){l&&l.m(n,c),_(n,t,c),v(a,n,c),e=!0},p(n,c){l&&l.p&&(!e||c[1]&262144)&&va(l,o,n,n[49],e?Ta(o,n[49],c,null):Ca(n[49]),null);const g={};c[0]&2&&(g.data=n[1]),c[0]&512&&(g.config=n[9]),c[0]&64&&(g.width=n[6]),c[0]&256&&(g.height=n[8]),c[0]&4&&(g.echartsOptions=n[2]),c[0]&1&&(g.printEchartsConfig=n[0]),c[0]&16&&(g.renderer=n[4]),c[0]&32&&(g.connectGroup=n[5]),c[0]&8&&(g.seriesOptions=n[3]),a.$set(g)},i(n){e||(u(l,n),u(a.$$.fragment,n),e=!0)},o(n){d(l,n),d(a.$$.fragment,n),e=!1},d(n){n&&f(t),l&&l.d(n),k(a,n)}}}function rr(r){let t,a,e,o;const l=[sr,ar],n=[];function c(g,S){return g[7]?1:0}return t=c(r),a=n[t]=l[t](r),{c(){a.c(),e=Vt()},l(g){a.l(g),e=Vt()},m(g,S){n[t].m(g,S),_(g,e,S),o=!0},p(g,S){let L=t;t=c(g),t===L?n[t].p(g,S):(Ze(),d(n[L],1,1,()=>{n[L]=null}),Ke(),a=n[t],a?a.p(g,S):(a=n[t]=l[t](g),a.c()),u(a,1),a.m(e.parentNode,e))},i(g){o||(u(a),o=!0)},o(g){d(a),o=!1},d(g){g&&f(e),n[t].d(g)}}}let nr=0;function lr(r,t,a){let e,o,l,n=Je,c=()=>(n(),n=ca(o,b=>a(47,l=b)),o),g,S=Je,L=()=>(S(),S=ca(e,b=>a(48,g=b)),e);r.$$.on_destroy.push(()=>n()),r.$$.on_destroy.push(()=>S());let{$$slots:F={},$$scope:z}=t;const{resolveColor:y,resolveColorPalette:D}=Fa();let{data:$=void 0}=t,{nameCol:x=void 0}=t,{valueCol:Y=void 0}=t,{valueFmt:J=void 0}=t,{title:B=void 0}=t,{subtitle:_e=void 0}=t,{legend:te=!0}=t,{outlineColor:fe=void 0}=t,{outlineWidth:qe=void 0}=t,{labelPosition:j="inside"}=t,{funnelAlign:le="center"}=t,{funnelSort:q="none"}=t,{colorPalette:Oe="default"}=t,{echartsOptions:ue=void 0}=t,{seriesOptions:Ue=void 0}=t,{printEchartsConfig:R=!1}=t,{renderer:Ne=void 0}=t,{connectGroup:V=void 0}=t,{showPercent:ae=!1}=t,ce,X,G,Q,P,Ee,De,se,oe,re,Z,ne,ie,de,K,H,Pe,ee,ze,w,M,He,Be,Ge,We,ge;return r.$$set=b=>{"data"in b&&a(1,$=b.data),"nameCol"in b&&a(14,x=b.nameCol),"valueCol"in b&&a(15,Y=b.valueCol),"valueFmt"in b&&a(16,J=b.valueFmt),"title"in b&&a(17,B=b.title),"subtitle"in b&&a(18,_e=b.subtitle),"legend"in b&&a(12,te=b.legend),"outlineColor"in b&&a(19,fe=b.outlineColor),"outlineWidth"in b&&a(20,qe=b.outlineWidth),"labelPosition"in b&&a(21,j=b.labelPosition),"funnelAlign"in b&&a(22,le=b.funnelAlign),"funnelSort"in b&&a(23,q=b.funnelSort),"colorPalette"in b&&a(24,Oe=b.colorPalette),"echartsOptions"in b&&a(2,ue=b.echartsOptions),"seriesOptions"in b&&a(3,Ue=b.seriesOptions),"printEchartsConfig"in b&&a(0,R=b.printEchartsConfig),"renderer"in b&&a(4,Ne=b.renderer),"connectGroup"in b&&a(5,V=b.connectGroup),"showPercent"in b&&a(13,ae=b.showPercent),"$$scope"in b&&a(49,z=b.$$scope)},r.$$.update=()=>{var b;if(r.$$.dirty[0]&4096&&a(12,te=te==="true"||te===!0),r.$$.dirty[0]&524288&&L(a(11,e=y(fe))),r.$$.dirty[0]&16777216&&c(a(10,o=D(Oe))),r.$$.dirty[0]&1&&a(0,R=ua(R)),r.$$.dirty[0]&8192&&a(13,ae=ae==="true"||ae===!0),r.$$.dirty[0]&2130178242|r.$$.dirty[1]&262143)try{Rs($,[x,Y]),a(25,ce=As($)),a(45,We=We??xe(Y,ce[x].title)),a(26,X=ce[x].format);let me;J?me=Ls(J,(b=ce[Y].format)==null?void 0:b.valueType):me=ce[Y].format,a(27,G=220),a(28,Q=!!B),a(29,P=!!_e),a(30,Ee=te),a(31,De=15),a(32,se=13),a(33,oe=10*P),a(34,re=Q*De+P*se+oe*Math.max(Q,P)),a(35,Z=(Ee?30:10)+Q*23+(Q?P*25:P*30)),a(36,ne=2),a(37,ie=8),a(38,de=15),a(38,de=de*Ee),a(39,K=7),a(39,K=K*Math.max(Q,P)),a(40,H=re+K),a(41,Pe=H+de+ne),a(42,ee=ie),a(43,ze=G+Pe+ee),a(8,w=ze+"px"),a(6,M="100%"),$.forEach(W=>{(He<W[Y]||!He)&&a(44,He=W[Y])}),a(46,ge={type:"funnel",name:We,left:le==="center"?"10%":"",top:Z,bottom:10,width:"80%",min:nr,max:He,minSize:"30%",maxSize:"90%",gap:2,funnelAlign:le,sort:q,labelLine:{length:10,lineStyle:{width:1,type:"solid"}},label:{show:!0,position:j,formatter(W){let tt;if(ae){const m=$[0][Y],$e=(W.value/m*100).toFixed(2);tt=`${Ie(W.value,me)} (${$e}%)`}else tt=Ie(W.value,me);return tt}},labelLayout:{hideOverlap:!0},emphasis:{focus:"series"},itemStyle:{borderColor:g,borderWidth:qe},tooltip:{formatter(W){return`<span style='font-weight:600;'>${Ie(W.name,X)}</span></br><span>${We}:</span><span style='margin-left: 4px;'> ${W.value}</span>`},extraCssText:"box-shadow: 0 3px 6px rgba(0,0,0,.15); box-shadow: 0 2px 4px rgba(0,0,0,.12); z-index: 1;",order:"valueDesc"},data:$.map(W=>({name:W[x],value:W[Y]}))}),a(9,Ge={title:{text:B,subtext:_e,subtextStyle:{width:M}},tooltip:{trigger:"item"},legend:{show:te,orient:"horizontal",type:"scroll",top:H,padding:[0,0,0,0]},series:[ge],color:l})}catch(me){if(a(7,Be=me.message),console.error(`Error in Funnel Chart: ${Be}`),qs)throw Be}},[R,$,ue,Ue,Ne,V,M,Be,w,Ge,o,e,te,ae,x,Y,J,B,_e,fe,qe,j,le,q,Oe,ce,X,G,Q,P,Ee,De,se,oe,re,Z,ne,ie,de,K,H,Pe,ee,ze,He,We,ge,l,g,z,F]}class or extends Kt{constructor(t){super(),xt(this,t,lr,rr,Zt,{data:1,nameCol:14,valueCol:15,valueFmt:16,title:17,subtitle:18,legend:12,outlineColor:19,outlineWidth:20,labelPosition:21,funnelAlign:22,funnelSort:23,colorPalette:24,echartsOptions:2,seriesOptions:3,printEchartsConfig:0,renderer:4,connectGroup:5,showPercent:13},null,[-1,-1])}}function ir(r){let t;const a=r[5].default,e=ka(a,r,r[6],null);return{c(){e&&e.c()},l(o){e&&e.l(o)},m(o,l){e&&e.m(o,l),t=!0},p(o,l){e&&e.p&&(!t||l&64)&&va(e,a,o,o[6],t?Ta(a,o[6],l,null):Ca(o[6]),null)},i(o){t||(u(e,o),t=!0)},o(o){d(e,o),t=!1},d(o){e&&e.d(o)}}}function mr(r){let t,a;const e=[r[4],{data:je.isQuery(r[9])?Array.from(r[9]):r[9]}];let o={$$slots:{default:[ir]},$$scope:{ctx:r}};for(let l=0;l<e.length;l+=1)o=ba(o,e[l]);return t=new or({props:o}),{c(){T(t.$$.fragment)},l(l){C(t.$$.fragment,l)},m(l,n){v(t,l,n),a=!0},p(l,n){const c=n&528?Ds(e,[n&16&&Ps(l[4]),n&512&&{data:je.isQuery(l[9])?Array.from(l[9]):l[9]}]):{};n&64&&(c.$$scope={dirty:n,ctx:l}),t.$set(c)},i(l){a||(u(t.$$.fragment,l),a=!0)},o(l){d(t.$$.fragment,l),a=!1},d(l){k(t,l)}}}function fr(r){let t,a;return t=new Hs({props:{slot:"empty",emptyMessage:r[2],emptySet:r[1],chartType:ds,isInitial:r[3]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o&4&&(l.emptyMessage=e[2]),o&2&&(l.emptySet=e[1]),o&8&&(l.isInitial=e[3]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function ur(r){let t,a;return t=new _s({props:{slot:"error",title:ds,error:r[9].error.message}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o&512&&(l.error=e[9].error.message),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function cr(r){let t,a;return t=new Es({props:{data:r[0],$$slots:{error:[ur,({loaded:e})=>({9:e}),({loaded:e})=>e?512:0],empty:[fr],default:[mr,({loaded:e})=>({9:e}),({loaded:e})=>e?512:0]},$$scope:{ctx:r}}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,[o]){const l={};o&1&&(l.data=e[0]),o&606&&(l.$$scope={dirty:o,ctx:e}),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}let ds="Funnel Chart";function _r(r,t,a){let e,{$$slots:o={},$$scope:l}=t,{data:n}=t;const c=je.isQuery(n)?n.hash:void 0;let g=(n==null?void 0:n.hash)===c,{emptySet:S=void 0}=t,{emptyMessage:L=void 0}=t;return r.$$set=F=>{a(8,t=ba(ba({},t),Za(F))),"data"in F&&a(0,n=F.data),"emptySet"in F&&a(1,S=F.emptySet),"emptyMessage"in F&&a(2,L=F.emptyMessage),"$$scope"in F&&a(6,l=F.$$scope)},r.$$.update=()=>{r.$$.dirty&1&&a(3,g=(n==null?void 0:n.hash)===c),a(4,e={...Object.fromEntries(Object.entries(t).filter(([,F])=>F!==void 0))})},t=Za(t),[n,S,L,g,e,o,l]}class dr extends Kt{constructor(t){super(),xt(this,t,_r,cr,Zt,{data:0,emptySet:1,emptyMessage:2})}}function gr(r){let t,a=I.title+"",e;return{c(){t=N("h1"),e=Ts(a),this.h()},l(o){t=O(o,"H1",{class:!0});var l=vs(t);e=Cs(l,a),l.forEach(f),this.h()},h(){E(t,"class","title")},m(o,l){_(o,t,l),fa(t,e)},p:Je,d(o){o&&f(t)}}}function wr(r){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:Je,p:Je,d:Je}}function hr(r){let t,a,e,o,l;return document.title=t=I.title,{c(){a=p(),e=N("meta"),o=p(),l=N("meta"),this.h()},l(n){a=h(n),e=O(n,"META",{property:!0,content:!0}),o=h(n),l=O(n,"META",{name:!0,content:!0}),this.h()},h(){var n,c;E(e,"property","og:title"),E(e,"content",((n=I.og)==null?void 0:n.title)??I.title),E(l,"name","twitter:title"),E(l,"content",((c=I.og)==null?void 0:c.title)??I.title)},m(n,c){_(n,a,c),_(n,e,c),_(n,o,c),_(n,l,c)},p(n,c){c&0&&t!==(t=I.title)&&(document.title=t)},d(n){n&&(f(a),f(e),f(o),f(l))}}}function pr(r){var l,n;let t,a,e=(I.description||((l=I.og)==null?void 0:l.description))&&yr(),o=((n=I.og)==null?void 0:n.image)&&br();return{c(){e&&e.c(),t=p(),o&&o.c(),a=Vt()},l(c){e&&e.l(c),t=h(c),o&&o.l(c),a=Vt()},m(c,g){e&&e.m(c,g),_(c,t,g),o&&o.m(c,g),_(c,a,g)},p(c,g){var S,L;(I.description||(S=I.og)!=null&&S.description)&&e.p(c,g),(L=I.og)!=null&&L.image&&o.p(c,g)},d(c){c&&(f(t),f(a)),e&&e.d(c),o&&o.d(c)}}}function yr(r){let t,a,e,o,l;return{c(){t=N("meta"),a=p(),e=N("meta"),o=p(),l=N("meta"),this.h()},l(n){t=O(n,"META",{name:!0,content:!0}),a=h(n),e=O(n,"META",{property:!0,content:!0}),o=h(n),l=O(n,"META",{name:!0,content:!0}),this.h()},h(){var n,c,g;E(t,"name","description"),E(t,"content",I.description??((n=I.og)==null?void 0:n.description)),E(e,"property","og:description"),E(e,"content",((c=I.og)==null?void 0:c.description)??I.description),E(l,"name","twitter:description"),E(l,"content",((g=I.og)==null?void 0:g.description)??I.description)},m(n,c){_(n,t,c),_(n,a,c),_(n,e,c),_(n,o,c),_(n,l,c)},p:Je,d(n){n&&(f(t),f(a),f(e),f(o),f(l))}}}function br(r){let t,a,e;return{c(){t=N("meta"),a=p(),e=N("meta"),this.h()},l(o){t=O(o,"META",{property:!0,content:!0}),a=h(o),e=O(o,"META",{name:!0,content:!0}),this.h()},h(){var o,l;E(t,"property","og:image"),E(t,"content",Ka((o=I.og)==null?void 0:o.image)),E(e,"name","twitter:image"),E(e,"content",Ka((l=I.og)==null?void 0:l.image))},m(o,l){_(o,t,l),_(o,a,l),_(o,e,l)},p:Je,d(o){o&&(f(t),f(a),f(e))}}}function $a(r){let t,a;return t=new et({props:{queryID:"demand",queryResult:r[0]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&1&&(l.queryResult=e[0]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function es(r){let t,a;return t=new et({props:{queryID:"acc",queryResult:r[1]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&2&&(l.queryResult=e[1]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function ts(r){let t,a;return t=new et({props:{queryID:"tsig",queryResult:r[2]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&4&&(l.queryResult=e[2]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function as(r){let t,a;return t=new et({props:{queryID:"fva_year",queryResult:r[3]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&8&&(l.queryResult=e[3]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function ss(r){let t,a;return t=new et({props:{queryID:"tiles",queryResult:r[4]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&16&&(l.queryResult=e[4]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function rs(r){let t,a;return t=new et({props:{queryID:"by_customer",queryResult:r[5]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&32&&(l.queryResult=e[5]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function ns(r){let t,a;return t=new et({props:{queryID:"launch",queryResult:r[6]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&64&&(l.queryResult=e[6]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function ls(r){let t,a;return t=new et({props:{queryID:"launch_marks",queryResult:r[7]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&128&&(l.queryResult=e[7]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function os(r){let t,a;return t=new et({props:{queryID:"plan27",queryResult:r[8]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&256&&(l.queryResult=e[8]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function is(r){let t,a;return t=new et({props:{queryID:"plan27_tiles",queryResult:r[9]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&512&&(l.queryResult=e[9]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function kr(r){let t,a;return t=new Vs({props:{xMin:"2026-05-01",xMax:"2026-06-30",label:"Unforecast launch volume",color:"warning"}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p:Je,i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function vr(r){let t,a;return t=new _a({props:{data:r[1].slice(0,1),y:"target",label:"Target",color:"warning",lineType:"dashed"}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&2&&(l.data=e[1].slice(0,1)),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function Cr(r){let t,a,e,o;return t=new _a({props:{y:"4",label:"+4: under-forecasting",color:"negative",lineType:"dashed"}}),e=new _a({props:{y:"-4",label:"−4: over-forecasting",color:"negative",lineType:"dashed"}}),{c(){T(t.$$.fragment),a=p(),T(e.$$.fragment)},l(l){C(t.$$.fragment,l),a=h(l),C(e.$$.fragment,l)},m(l,n){v(t,l,n),_(l,a,n),v(e,l,n),o=!0},p:Je,i(l){o||(u(t.$$.fragment,l),u(e.$$.fragment,l),o=!0)},o(l){d(t.$$.fragment,l),d(e.$$.fragment,l),o=!1},d(l){l&&f(a),k(t,l),k(e,l)}}}function Tr(r){let t,a,e,o,l,n,c,g,S,L,F,z;return t=new Yt({props:{id:"customer",title:"Customer"}}),e=new Yt({props:{id:"xyz",title:"Segment"}}),l=new Yt({props:{id:"accuracy",fmt:"pct1",title:"Accuracy"}}),c=new Yt({props:{id:"bias",fmt:"pct1",title:"Bias"}}),S=new Yt({props:{id:"order_variability",fmt:"pct0",title:"Variability"}}),F=new Yt({props:{id:"tonnes",fmt:"num0",title:"Orders (t)"}}),{c(){T(t.$$.fragment),a=p(),T(e.$$.fragment),o=p(),T(l.$$.fragment),n=p(),T(c.$$.fragment),g=p(),T(S.$$.fragment),L=p(),T(F.$$.fragment)},l(y){C(t.$$.fragment,y),a=h(y),C(e.$$.fragment,y),o=h(y),C(l.$$.fragment,y),n=h(y),C(c.$$.fragment,y),g=h(y),C(S.$$.fragment,y),L=h(y),C(F.$$.fragment,y)},m(y,D){v(t,y,D),_(y,a,D),v(e,y,D),_(y,o,D),v(l,y,D),_(y,n,D),v(c,y,D),_(y,g,D),v(S,y,D),_(y,L,D),v(F,y,D),z=!0},p:Je,i(y){z||(u(t.$$.fragment,y),u(e.$$.fragment,y),u(l.$$.fragment,y),u(c.$$.fragment,y),u(S.$$.fragment,y),u(F.$$.fragment,y),z=!0)},o(y){d(t.$$.fragment,y),d(e.$$.fragment,y),d(l.$$.fragment,y),d(c.$$.fragment,y),d(S.$$.fragment,y),d(F.$$.fragment,y),z=!1},d(y){y&&(f(a),f(o),f(n),f(g),f(L)),k(t,y),k(e,y),k(l,y),k(c,y),k(S,y),k(F,y)}}}function Fr(r){let t,a;return t=new _a({props:{data:r[7],x:"week",label:"label",color:"positive",lineType:"dashed"}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&128&&(l.data=e[7]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function Sr(r){let t,a=`<li class="markdown"><strong class="markdown">Forecast accuracy:</strong> 1 − Σ|orders − forecast| ÷ Σ orders (1 − WMAPE), monthly, orders
by promised date. Target 85% [mock].</li> <li class="markdown"><strong class="markdown">Bias:</strong> Σ(forecast − orders) ÷ Σ orders; positive = over-forecast.</li> <li class="markdown"><strong class="markdown">Tracking signal:</strong> Σ(orders − forecast) ÷ mean |orders − forecast| over the last 12
months; beyond ±4 the error is one-sided enough to re-fit the forecast.</li> <li class="markdown"><strong class="markdown">Forecast value added:</strong> accuracy of our plan minus a naive forecast&#39;s. Naive: the same
month last year, or last month&#39;s orders. A negative value means the process did worse
than doing nothing.</li> <li class="markdown"><strong class="markdown">XYZ:</strong> coefficient of variation of monthly orders: X below 25%, Y 25–50%, Z above
50% [convention].</li> <li class="markdown"><strong class="markdown">Pipeline in the plan:</strong> each open new-business deal adds its annual volume ÷ 12 per
month from the month after its expected close; weighted by its stage&#39;s win probability.
Renewals are already in the plan.</li>`;return{c(){t=N("ul"),t.innerHTML=a,this.h()},l(e){t=O(e,"UL",{class:!0,"data-svelte-h":!0}),Le(t)!=="svelte-1i02ty0"&&(t.innerHTML=a),this.h()},h(){E(t,"class","markdown")},m(e,o){_(e,t,o)},p:Je,d(e){e&&f(t)}}}function ms(r){let t,a;return t=new et({props:{queryID:"open_funnel",queryResult:r[10]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&1024&&(l.queryResult=e[10]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function fs(r){let t,a;return t=new et({props:{queryID:"reach",queryResult:r[11]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&2048&&(l.queryResult=e[11]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function us(r){let t,a;return t=new et({props:{queryID:"lost",queryResult:r[12]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&4096&&(l.queryResult=e[12]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function cs(r){let t,a;return t=new et({props:{queryID:"pipe_tiles",queryResult:r[13]}}),{c(){T(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,o){v(t,e,o),a=!0},p(e,o){const l={};o[0]&8192&&(l.queryResult=e[13]),t.$set(l)},i(e){a||(u(t.$$.fragment,e),a=!0)},o(e){d(t.$$.fragment,e),a=!1},d(e){k(t,e)}}}function Mr(r){let t,a=`<li class="markdown"><strong class="markdown">Stages:</strong> New (lead logged) → Qualified (need and volume confirmed) → Sampling (sample
shipped, customer trials it in their product) → Proposition (price and supply offer) →
Negotiation (contract terms) → Won. A lost deal keeps the stage it was lost at.</li> <li class="markdown"><strong class="markdown">Win rate:</strong> won ÷ (won + lost) new-business deals. <strong class="markdown">Weighted volume:</strong> expected annual
kg × the stage&#39;s win probability.</li> <li class="markdown">Small accounts won are served through the distributor, so their volume shows up in the
distributor&#39;s orders.</li>`;return{c(){t=N("ul"),t.innerHTML=a,this.h()},l(e){t=O(e,"UL",{class:!0,"data-svelte-h":!0}),Le(t)!=="svelte-1m7vyg"&&(t.innerHTML=a),this.h()},h(){E(t,"class","markdown")},m(e,o){_(e,t,o)},p:Je,d(e){e&&f(t)}}}function Rr(r){let t,a,e,o,l,n,c,g,S,L,F,z,y,D,$,x,Y='<strong class="markdown">How good is our forecast, is it biased, and what does the pipeline add?</strong>',J,B,_e="<small>Descriptive · last 12 whole months · forecast = the yearly demand plan held in the ERP (made each November)</small>",te,fe,qe,j,le,q,Oe,ue,Ue,R,Ne='<a href="#customer-orders-vs-forecast">Customer orders vs forecast</a>',V,ae,ce="Descriptive · monthly",X,G,Q,P,Ee='<a href="#accuracy-and-bias">Accuracy and bias</a>',De,se,oe="Descriptive · monthly accuracy and its rolling 12-month value against the target",re,Z,ne,ie,de="Diagnostic · rolling 12 months; outside ±4 means the forecast is systematically off and needs re-fitting",K,H,Pe,ee,ze='<a href="#does-the-plan-beat-a-naive-forecast">Does the plan beat a naive forecast?</a>',w,M,He="Diagnostic · forecast value added: yearly accuracy of our plan against two naive forecasts",Be,Ge,We,ge,b='<a href="#accuracy-by-customer">Accuracy by customer</a>',me,W,tt="Diagnostic · last 12 months · steadier customers forecast better; XYZ by order variability",m,$e,lt,Qe,wt,at,zt='<a href="#did-the-pipeline-see-the-launch-coming">Did the pipeline see the launch coming?</a>',Tt,Xe,ht="Diagnostic · beverage customer, weekly · the CRM won the launch deal weeks before the orders arrived",pt,ot,Ft,st,yt='<a href="#fy2027-plan-and-the-pipeline">FY2027 plan and the pipeline</a>',it,rt,Bt="<small>Predictive · FY2027 plan (ERP) plus open new business from the CRM, from the month after each deal&#39;s expected close</small>",St,mt,ft,Ye,bt,ut,Mt,ct,_t,Ve,kt,dt,Rt,nt,A='<a href="#sales-pipeline">Sales pipeline</a>',Gt,Wt,Ut,jt,Qt,Ot,Sa="<small>Descriptive · new business only (contract renewals run separately) · CRM in the ERP, mock deals</small>",Jt,At,$t,Lt,ea,qt,ta,Et,aa,Dt,sa,Nt,Ma="Diagnostic · every closed new-business deal, by the furthest stage it reached",ra,Pt,na,Ht,la,It,oa,vt=typeof I<"u"&&I.title&&I.hide_title!==!0&&gr();function gs(s,i){return typeof I<"u"&&I.title?hr:wr}let Xt=gs()(r),Ct=typeof I=="object"&&pr(),we=r[0]&&$a(r),he=r[1]&&es(r),pe=r[2]&&ts(r),ye=r[3]&&as(r),be=r[4]&&ss(r),ke=r[5]&&rs(r),ve=r[6]&&ns(r),Ce=r[7]&&ls(r),Te=r[8]&&os(r),Fe=r[9]&&is(r);fe=new gt({props:{data:r[4],value:"accuracy_12m",title:"Forecast accuracy",fmt:"pct1",comparison:"accuracy_gap",comparisonTitle:"vs target",comparisonFmt:"pct1"}}),j=new gt({props:{data:r[4],value:"bias_12m",title:"Bias (+ = over-forecast)",fmt:"pct1"}}),q=new gt({props:{data:r[4],value:"tracking_signal",title:"Tracking signal (limit ±4)",fmt:"num1"}}),ue=new gt({props:{data:r[4],value:"fva_latest",title:"Value added vs naive (2026)",fmt:"pct1"}}),G=new ma({props:{data:r[0],x:"month",y:["customer_orders","forecast"],colorPalette:["#236aa4","#e8590c"],yFmt:"num0",yAxisTitle:"kg of powder",title:"Monthly customer orders vs forecast",$$slots:{default:[kr]},$$scope:{ctx:r}}}),Z=new ma({props:{data:r[1],x:"month",y:["accuracy","accuracy_12m"],yFmt:"pct0",yMin:"0.5",colorPalette:["#9ec5e3","#236aa4"],title:"Forecast accuracy: each month and rolling 12 months",$$slots:{default:[vr]},$$scope:{ctx:r}}}),H=new ma({props:{data:r[2],x:"month",y:"tracking_signal",yFmt:"num1",colorPalette:["#236aa4"],yMin:"-5",yMax:"5",title:"Tracking signal: running error ÷ average absolute error",$$slots:{default:[Cr]},$$scope:{ctx:r}}}),Ge=new ia({props:{data:r[3],x:"year",y:["our_plan","same_month_last_year","last_month"],type:"grouped",sort:"false",yFmt:"pct0",yMin:"0.6",colorPalette:["#236aa4","#9ec5e3","#c9d6e3"],title:"Accuracy by year: our plan vs naive forecasts"}}),$e=new tr({props:{data:r[5],x:"order_variability",y:"accuracy",size:"tonnes",series:"customer",xFmt:"pct0",yFmt:"pct0",xAxisTitle:"Order variability (CoV of monthly orders)",yAxisTitle:"Accuracy",title:"Accuracy vs order variability, bubble = volume"}}),Qe=new Is({props:{data:r[5],rows:"5",$$slots:{default:[Tr]},$$scope:{ctx:r}}}),ot=new ma({props:{data:r[6],x:"week",y:["beverage_orders","beverage_plan"],yFmt:"num0",colorPalette:["#236aa4","#e8590c"],yAxisTitle:"kg of powder",title:"Beverage orders vs plan, with the CRM launch deal",$$slots:{default:[Fr]},$$scope:{ctx:r}}}),mt=new gt({props:{data:r[9],value:"plan_t",fmt:"num0",title:"FY2027 plan (t)"}}),Ye=new gt({props:{data:r[9],value:"weighted_t",fmt:"num0",title:"+ weighted new business (t)"}}),ut=new gt({props:{data:r[9],value:"weighted_uplift",fmt:"pct1",title:"Weighted uplift on the plan"}}),ct=new gt({props:{data:r[9],value:"all_open_t",fmt:"num0",title:"If every open deal wins (t)"}}),Ve=new ia({props:{data:r[8],x:"month",y:["plan","weighted_new_business","if_every_open_deal_wins"],type:"stacked",yFmt:"num0",yAxisTitle:"tonnes",colorPalette:["#236aa4","#e8590c","#f4c7a8"],title:"FY2027 by month: plan, weighted pipeline, and the rest of the open pipeline"}}),dt=new Ja({props:{title:"Definitions",$$slots:{default:[Sr]},$$scope:{ctx:r}}});let Se=r[10]&&ms(r),Me=r[11]&&fs(r),Re=r[12]&&us(r),Ae=r[13]&&cs(r);return At=new gt({props:{data:r[13],value:"open_deals",title:"Open deals"}}),Lt=new gt({props:{data:r[13],value:"open_tonnes",fmt:"num0",title:"Open volume (t/yr)"}}),qt=new gt({props:{data:r[13],value:"weighted_tonnes",fmt:"num0",title:"Probability-weighted (t/yr)"}}),Et=new gt({props:{data:r[13],value:"win_rate",fmt:"pct0",title:"Win rate (closed deals)"}}),Dt=new dr({props:{data:r[10],nameCol:"stage",valueCol:"deals",showPercent:"true",legend:"false",title:"Open deals by stage"}}),Pt=new ia({props:{data:r[11],x:"stage",y:"share_reached",yFmt:"pct0",sort:"false",colorPalette:["#236aa4"],title:"How far deals get: share of closed deals that reached each stage"}}),Ht=new ia({props:{data:r[12],x:"stage",y:"deals",series:"lost_reason",type:"stacked",sort:"false",title:"Where and why deals are lost"}}),It=new Ja({props:{title:"Definitions",$$slots:{default:[Mr]},$$scope:{ctx:r}}}),{c(){vt&&vt.c(),t=p(),Xt.c(),a=N("meta"),e=N("meta"),Ct&&Ct.c(),o=Vt(),l=p(),we&&we.c(),n=p(),he&&he.c(),c=p(),pe&&pe.c(),g=p(),ye&&ye.c(),S=p(),be&&be.c(),L=p(),ke&&ke.c(),F=p(),ve&&ve.c(),z=p(),Ce&&Ce.c(),y=p(),Te&&Te.c(),D=p(),Fe&&Fe.c(),$=p(),x=N("p"),x.innerHTML=Y,J=p(),B=N("div"),B.innerHTML=_e,te=p(),T(fe.$$.fragment),qe=p(),T(j.$$.fragment),le=p(),T(q.$$.fragment),Oe=p(),T(ue.$$.fragment),Ue=p(),R=N("h2"),R.innerHTML=Ne,V=p(),ae=N("small"),ae.textContent=ce,X=p(),T(G.$$.fragment),Q=p(),P=N("h2"),P.innerHTML=Ee,De=p(),se=N("small"),se.textContent=oe,re=p(),T(Z.$$.fragment),ne=p(),ie=N("small"),ie.textContent=de,K=p(),T(H.$$.fragment),Pe=p(),ee=N("h2"),ee.innerHTML=ze,w=p(),M=N("small"),M.textContent=He,Be=p(),T(Ge.$$.fragment),We=p(),ge=N("h2"),ge.innerHTML=b,me=p(),W=N("small"),W.textContent=tt,m=p(),T($e.$$.fragment),lt=p(),T(Qe.$$.fragment),wt=p(),at=N("h2"),at.innerHTML=zt,Tt=p(),Xe=N("small"),Xe.textContent=ht,pt=p(),T(ot.$$.fragment),Ft=p(),st=N("h2"),st.innerHTML=yt,it=p(),rt=N("div"),rt.innerHTML=Bt,St=p(),T(mt.$$.fragment),ft=p(),T(Ye.$$.fragment),bt=p(),T(ut.$$.fragment),Mt=p(),T(ct.$$.fragment),_t=p(),T(Ve.$$.fragment),kt=p(),T(dt.$$.fragment),Rt=p(),nt=N("h2"),nt.innerHTML=A,Gt=p(),Se&&Se.c(),Wt=p(),Me&&Me.c(),Ut=p(),Re&&Re.c(),jt=p(),Ae&&Ae.c(),Qt=p(),Ot=N("div"),Ot.innerHTML=Sa,Jt=p(),T(At.$$.fragment),$t=p(),T(Lt.$$.fragment),ea=p(),T(qt.$$.fragment),ta=p(),T(Et.$$.fragment),aa=p(),T(Dt.$$.fragment),sa=p(),Nt=N("small"),Nt.textContent=Ma,ra=p(),T(Pt.$$.fragment),na=p(),T(Ht.$$.fragment),la=p(),T(It.$$.fragment),this.h()},l(s){vt&&vt.l(s),t=h(s);const i=hs("svelte-2igo1p",document.head);Xt.l(i),a=O(i,"META",{name:!0,content:!0}),e=O(i,"META",{name:!0,content:!0}),Ct&&Ct.l(i),o=Vt(),i.forEach(f),l=h(s),we&&we.l(s),n=h(s),he&&he.l(s),c=h(s),pe&&pe.l(s),g=h(s),ye&&ye.l(s),S=h(s),be&&be.l(s),L=h(s),ke&&ke.l(s),F=h(s),ve&&ve.l(s),z=h(s),Ce&&Ce.l(s),y=h(s),Te&&Te.l(s),D=h(s),Fe&&Fe.l(s),$=h(s),x=O(s,"P",{class:!0,"data-svelte-h":!0}),Le(x)!=="svelte-1lo29ep"&&(x.innerHTML=Y),J=h(s),B=O(s,"DIV",{"data-svelte-h":!0}),Le(B)!=="svelte-8owtmc"&&(B.innerHTML=_e),te=h(s),C(fe.$$.fragment,s),qe=h(s),C(j.$$.fragment,s),le=h(s),C(q.$$.fragment,s),Oe=h(s),C(ue.$$.fragment,s),Ue=h(s),R=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Le(R)!=="svelte-tk0nyd"&&(R.innerHTML=Ne),V=h(s),ae=O(s,"SMALL",{"data-svelte-h":!0}),Le(ae)!=="svelte-eqsnwo"&&(ae.textContent=ce),X=h(s),C(G.$$.fragment,s),Q=h(s),P=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Le(P)!=="svelte-ps5bqf"&&(P.innerHTML=Ee),De=h(s),se=O(s,"SMALL",{"data-svelte-h":!0}),Le(se)!=="svelte-npr905"&&(se.textContent=oe),re=h(s),C(Z.$$.fragment,s),ne=h(s),ie=O(s,"SMALL",{"data-svelte-h":!0}),Le(ie)!=="svelte-1a032ci"&&(ie.textContent=de),K=h(s),C(H.$$.fragment,s),Pe=h(s),ee=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Le(ee)!=="svelte-1h9q6un"&&(ee.innerHTML=ze),w=h(s),M=O(s,"SMALL",{"data-svelte-h":!0}),Le(M)!=="svelte-s4dcp3"&&(M.textContent=He),Be=h(s),C(Ge.$$.fragment,s),We=h(s),ge=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Le(ge)!=="svelte-s69mlu"&&(ge.innerHTML=b),me=h(s),W=O(s,"SMALL",{"data-svelte-h":!0}),Le(W)!=="svelte-ljgf6p"&&(W.textContent=tt),m=h(s),C($e.$$.fragment,s),lt=h(s),C(Qe.$$.fragment,s),wt=h(s),at=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Le(at)!=="svelte-7rocp1"&&(at.innerHTML=zt),Tt=h(s),Xe=O(s,"SMALL",{"data-svelte-h":!0}),Le(Xe)!=="svelte-t5iwyr"&&(Xe.textContent=ht),pt=h(s),C(ot.$$.fragment,s),Ft=h(s),st=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Le(st)!=="svelte-6s9xof"&&(st.innerHTML=yt),it=h(s),rt=O(s,"DIV",{"data-svelte-h":!0}),Le(rt)!=="svelte-8ja3fx"&&(rt.innerHTML=Bt),St=h(s),C(mt.$$.fragment,s),ft=h(s),C(Ye.$$.fragment,s),bt=h(s),C(ut.$$.fragment,s),Mt=h(s),C(ct.$$.fragment,s),_t=h(s),C(Ve.$$.fragment,s),kt=h(s),C(dt.$$.fragment,s),Rt=h(s),nt=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Le(nt)!=="svelte-qjuxsu"&&(nt.innerHTML=A),Gt=h(s),Se&&Se.l(s),Wt=h(s),Me&&Me.l(s),Ut=h(s),Re&&Re.l(s),jt=h(s),Ae&&Ae.l(s),Qt=h(s),Ot=O(s,"DIV",{"data-svelte-h":!0}),Le(Ot)!=="svelte-31vw4k"&&(Ot.innerHTML=Sa),Jt=h(s),C(At.$$.fragment,s),$t=h(s),C(Lt.$$.fragment,s),ea=h(s),C(qt.$$.fragment,s),ta=h(s),C(Et.$$.fragment,s),aa=h(s),C(Dt.$$.fragment,s),sa=h(s),Nt=O(s,"SMALL",{"data-svelte-h":!0}),Le(Nt)!=="svelte-c2nn08"&&(Nt.textContent=Ma),ra=h(s),C(Pt.$$.fragment,s),na=h(s),C(Ht.$$.fragment,s),la=h(s),C(It.$$.fragment,s),this.h()},h(){E(a,"name","twitter:card"),E(a,"content","summary_large_image"),E(e,"name","twitter:site"),E(e,"content","@evidence_dev"),E(x,"class","markdown"),E(R,"class","markdown"),E(R,"id","customer-orders-vs-forecast"),E(P,"class","markdown"),E(P,"id","accuracy-and-bias"),E(ee,"class","markdown"),E(ee,"id","does-the-plan-beat-a-naive-forecast"),E(ge,"class","markdown"),E(ge,"id","accuracy-by-customer"),E(at,"class","markdown"),E(at,"id","did-the-pipeline-see-the-launch-coming"),E(st,"class","markdown"),E(st,"id","fy2027-plan-and-the-pipeline"),E(nt,"class","markdown"),E(nt,"id","sales-pipeline")},m(s,i){vt&&vt.m(s,i),_(s,t,i),Xt.m(document.head,null),fa(document.head,a),fa(document.head,e),Ct&&Ct.m(document.head,null),fa(document.head,o),_(s,l,i),we&&we.m(s,i),_(s,n,i),he&&he.m(s,i),_(s,c,i),pe&&pe.m(s,i),_(s,g,i),ye&&ye.m(s,i),_(s,S,i),be&&be.m(s,i),_(s,L,i),ke&&ke.m(s,i),_(s,F,i),ve&&ve.m(s,i),_(s,z,i),Ce&&Ce.m(s,i),_(s,y,i),Te&&Te.m(s,i),_(s,D,i),Fe&&Fe.m(s,i),_(s,$,i),_(s,x,i),_(s,J,i),_(s,B,i),_(s,te,i),v(fe,s,i),_(s,qe,i),v(j,s,i),_(s,le,i),v(q,s,i),_(s,Oe,i),v(ue,s,i),_(s,Ue,i),_(s,R,i),_(s,V,i),_(s,ae,i),_(s,X,i),v(G,s,i),_(s,Q,i),_(s,P,i),_(s,De,i),_(s,se,i),_(s,re,i),v(Z,s,i),_(s,ne,i),_(s,ie,i),_(s,K,i),v(H,s,i),_(s,Pe,i),_(s,ee,i),_(s,w,i),_(s,M,i),_(s,Be,i),v(Ge,s,i),_(s,We,i),_(s,ge,i),_(s,me,i),_(s,W,i),_(s,m,i),v($e,s,i),_(s,lt,i),v(Qe,s,i),_(s,wt,i),_(s,at,i),_(s,Tt,i),_(s,Xe,i),_(s,pt,i),v(ot,s,i),_(s,Ft,i),_(s,st,i),_(s,it,i),_(s,rt,i),_(s,St,i),v(mt,s,i),_(s,ft,i),v(Ye,s,i),_(s,bt,i),v(ut,s,i),_(s,Mt,i),v(ct,s,i),_(s,_t,i),v(Ve,s,i),_(s,kt,i),v(dt,s,i),_(s,Rt,i),_(s,nt,i),_(s,Gt,i),Se&&Se.m(s,i),_(s,Wt,i),Me&&Me.m(s,i),_(s,Ut,i),Re&&Re.m(s,i),_(s,jt,i),Ae&&Ae.m(s,i),_(s,Qt,i),_(s,Ot,i),_(s,Jt,i),v(At,s,i),_(s,$t,i),v(Lt,s,i),_(s,ea,i),v(qt,s,i),_(s,ta,i),v(Et,s,i),_(s,aa,i),v(Dt,s,i),_(s,sa,i),_(s,Nt,i),_(s,ra,i),v(Pt,s,i),_(s,na,i),v(Ht,s,i),_(s,la,i),v(It,s,i),oa=!0},p(s,i){typeof I<"u"&&I.title&&I.hide_title!==!0&&vt.p(s,i),Xt.p(s,i),typeof I=="object"&&Ct.p(s,i),s[0]?we?(we.p(s,i),i[0]&1&&u(we,1)):(we=$a(s),we.c(),u(we,1),we.m(n.parentNode,n)):we&&(Ze(),d(we,1,1,()=>{we=null}),Ke()),s[1]?he?(he.p(s,i),i[0]&2&&u(he,1)):(he=es(s),he.c(),u(he,1),he.m(c.parentNode,c)):he&&(Ze(),d(he,1,1,()=>{he=null}),Ke()),s[2]?pe?(pe.p(s,i),i[0]&4&&u(pe,1)):(pe=ts(s),pe.c(),u(pe,1),pe.m(g.parentNode,g)):pe&&(Ze(),d(pe,1,1,()=>{pe=null}),Ke()),s[3]?ye?(ye.p(s,i),i[0]&8&&u(ye,1)):(ye=as(s),ye.c(),u(ye,1),ye.m(S.parentNode,S)):ye&&(Ze(),d(ye,1,1,()=>{ye=null}),Ke()),s[4]?be?(be.p(s,i),i[0]&16&&u(be,1)):(be=ss(s),be.c(),u(be,1),be.m(L.parentNode,L)):be&&(Ze(),d(be,1,1,()=>{be=null}),Ke()),s[5]?ke?(ke.p(s,i),i[0]&32&&u(ke,1)):(ke=rs(s),ke.c(),u(ke,1),ke.m(F.parentNode,F)):ke&&(Ze(),d(ke,1,1,()=>{ke=null}),Ke()),s[6]?ve?(ve.p(s,i),i[0]&64&&u(ve,1)):(ve=ns(s),ve.c(),u(ve,1),ve.m(z.parentNode,z)):ve&&(Ze(),d(ve,1,1,()=>{ve=null}),Ke()),s[7]?Ce?(Ce.p(s,i),i[0]&128&&u(Ce,1)):(Ce=ls(s),Ce.c(),u(Ce,1),Ce.m(y.parentNode,y)):Ce&&(Ze(),d(Ce,1,1,()=>{Ce=null}),Ke()),s[8]?Te?(Te.p(s,i),i[0]&256&&u(Te,1)):(Te=os(s),Te.c(),u(Te,1),Te.m(D.parentNode,D)):Te&&(Ze(),d(Te,1,1,()=>{Te=null}),Ke()),s[9]?Fe?(Fe.p(s,i),i[0]&512&&u(Fe,1)):(Fe=is(s),Fe.c(),u(Fe,1),Fe.m($.parentNode,$)):Fe&&(Ze(),d(Fe,1,1,()=>{Fe=null}),Ke());const Ra={};i[0]&16&&(Ra.data=s[4]),fe.$set(Ra);const Aa={};i[0]&16&&(Aa.data=s[4]),j.$set(Aa);const La={};i[0]&16&&(La.data=s[4]),q.$set(La);const qa={};i[0]&16&&(qa.data=s[4]),ue.$set(qa);const da={};i[0]&1&&(da.data=s[0]),i[3]&8&&(da.$$scope={dirty:i,ctx:s}),G.$set(da);const ga={};i[0]&2&&(ga.data=s[1]),i[0]&2|i[3]&8&&(ga.$$scope={dirty:i,ctx:s}),Z.$set(ga);const wa={};i[0]&4&&(wa.data=s[2]),i[3]&8&&(wa.$$scope={dirty:i,ctx:s}),H.$set(wa);const Ea={};i[0]&8&&(Ea.data=s[3]),Ge.$set(Ea);const Da={};i[0]&32&&(Da.data=s[5]),$e.$set(Da);const ha={};i[0]&32&&(ha.data=s[5]),i[3]&8&&(ha.$$scope={dirty:i,ctx:s}),Qe.$set(ha);const pa={};i[0]&64&&(pa.data=s[6]),i[0]&128|i[3]&8&&(pa.$$scope={dirty:i,ctx:s}),ot.$set(pa);const Pa={};i[0]&512&&(Pa.data=s[9]),mt.$set(Pa);const Ha={};i[0]&512&&(Ha.data=s[9]),Ye.$set(Ha);const Ia={};i[0]&512&&(Ia.data=s[9]),ut.$set(Ia);const Oa={};i[0]&512&&(Oa.data=s[9]),ct.$set(Oa);const Na={};i[0]&256&&(Na.data=s[8]),Ve.$set(Na);const za={};i[3]&8&&(za.$$scope={dirty:i,ctx:s}),dt.$set(za),s[10]?Se?(Se.p(s,i),i[0]&1024&&u(Se,1)):(Se=ms(s),Se.c(),u(Se,1),Se.m(Wt.parentNode,Wt)):Se&&(Ze(),d(Se,1,1,()=>{Se=null}),Ke()),s[11]?Me?(Me.p(s,i),i[0]&2048&&u(Me,1)):(Me=fs(s),Me.c(),u(Me,1),Me.m(Ut.parentNode,Ut)):Me&&(Ze(),d(Me,1,1,()=>{Me=null}),Ke()),s[12]?Re?(Re.p(s,i),i[0]&4096&&u(Re,1)):(Re=us(s),Re.c(),u(Re,1),Re.m(jt.parentNode,jt)):Re&&(Ze(),d(Re,1,1,()=>{Re=null}),Ke()),s[13]?Ae?(Ae.p(s,i),i[0]&8192&&u(Ae,1)):(Ae=cs(s),Ae.c(),u(Ae,1),Ae.m(Qt.parentNode,Qt)):Ae&&(Ze(),d(Ae,1,1,()=>{Ae=null}),Ke());const Ba={};i[0]&8192&&(Ba.data=s[13]),At.$set(Ba);const Ga={};i[0]&8192&&(Ga.data=s[13]),Lt.$set(Ga);const Wa={};i[0]&8192&&(Wa.data=s[13]),qt.$set(Wa);const Ua={};i[0]&8192&&(Ua.data=s[13]),Et.$set(Ua);const ja={};i[0]&1024&&(ja.data=s[10]),Dt.$set(ja);const Qa={};i[0]&2048&&(Qa.data=s[11]),Pt.$set(Qa);const Ya={};i[0]&4096&&(Ya.data=s[12]),Ht.$set(Ya);const Va={};i[3]&8&&(Va.$$scope={dirty:i,ctx:s}),It.$set(Va)},i(s){oa||(u(we),u(he),u(pe),u(ye),u(be),u(ke),u(ve),u(Ce),u(Te),u(Fe),u(fe.$$.fragment,s),u(j.$$.fragment,s),u(q.$$.fragment,s),u(ue.$$.fragment,s),u(G.$$.fragment,s),u(Z.$$.fragment,s),u(H.$$.fragment,s),u(Ge.$$.fragment,s),u($e.$$.fragment,s),u(Qe.$$.fragment,s),u(ot.$$.fragment,s),u(mt.$$.fragment,s),u(Ye.$$.fragment,s),u(ut.$$.fragment,s),u(ct.$$.fragment,s),u(Ve.$$.fragment,s),u(dt.$$.fragment,s),u(Se),u(Me),u(Re),u(Ae),u(At.$$.fragment,s),u(Lt.$$.fragment,s),u(qt.$$.fragment,s),u(Et.$$.fragment,s),u(Dt.$$.fragment,s),u(Pt.$$.fragment,s),u(Ht.$$.fragment,s),u(It.$$.fragment,s),oa=!0)},o(s){d(we),d(he),d(pe),d(ye),d(be),d(ke),d(ve),d(Ce),d(Te),d(Fe),d(fe.$$.fragment,s),d(j.$$.fragment,s),d(q.$$.fragment,s),d(ue.$$.fragment,s),d(G.$$.fragment,s),d(Z.$$.fragment,s),d(H.$$.fragment,s),d(Ge.$$.fragment,s),d($e.$$.fragment,s),d(Qe.$$.fragment,s),d(ot.$$.fragment,s),d(mt.$$.fragment,s),d(Ye.$$.fragment,s),d(ut.$$.fragment,s),d(ct.$$.fragment,s),d(Ve.$$.fragment,s),d(dt.$$.fragment,s),d(Se),d(Me),d(Re),d(Ae),d(At.$$.fragment,s),d(Lt.$$.fragment,s),d(qt.$$.fragment,s),d(Et.$$.fragment,s),d(Dt.$$.fragment,s),d(Pt.$$.fragment,s),d(Ht.$$.fragment,s),d(It.$$.fragment,s),oa=!1},d(s){s&&(f(t),f(l),f(n),f(c),f(g),f(S),f(L),f(F),f(z),f(y),f(D),f($),f(x),f(J),f(B),f(te),f(qe),f(le),f(Oe),f(Ue),f(R),f(V),f(ae),f(X),f(Q),f(P),f(De),f(se),f(re),f(ne),f(ie),f(K),f(Pe),f(ee),f(w),f(M),f(Be),f(We),f(ge),f(me),f(W),f(m),f(lt),f(wt),f(at),f(Tt),f(Xe),f(pt),f(Ft),f(st),f(it),f(rt),f(St),f(ft),f(bt),f(Mt),f(_t),f(kt),f(Rt),f(nt),f(Gt),f(Wt),f(Ut),f(jt),f(Qt),f(Ot),f(Jt),f($t),f(ea),f(ta),f(aa),f(sa),f(Nt),f(ra),f(na),f(la)),vt&&vt.d(s),Xt.d(s),f(a),f(e),Ct&&Ct.d(s),f(o),we&&we.d(s),he&&he.d(s),pe&&pe.d(s),ye&&ye.d(s),be&&be.d(s),ke&&ke.d(s),ve&&ve.d(s),Ce&&Ce.d(s),Te&&Te.d(s),Fe&&Fe.d(s),k(fe,s),k(j,s),k(q,s),k(ue,s),k(G,s),k(Z,s),k(H,s),k(Ge,s),k($e,s),k(Qe,s),k(ot,s),k(mt,s),k(Ye,s),k(ut,s),k(ct,s),k(Ve,s),k(dt,s),Se&&Se.d(s),Me&&Me.d(s),Re&&Re.d(s),Ae&&Ae.d(s),k(At,s),k(Lt,s),k(qt,s),k(Et,s),k(Dt,s),k(Pt,s),k(Ht,s),k(It,s)}}}const I={title:"Demand planning"};function Ar(r,t,a){let e,o;ya(r,Ws,A=>a(72,e=A)),ya(r,xa,A=>a(78,o=A));let{data:l}=t,{data:n={},customFormattingSettings:c,__db:g,inputs:S}=l;ps(xa,o="7797578ed5ef89c9801dbada9655ee07",o);let L=Ns(Os(S));ys(L.subscribe(A=>S=A)),bs(Gs,{getCustomFormats:()=>c.customFormats||[]});const F=(A,Gt)=>Xs(g.query,A,{query_name:Gt});zs(F),e.params,ks(()=>!0);let z={initialData:void 0,initialError:void 0},y=U`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`,D="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly";n.demand_data&&(n.demand_data instanceof Error?z.initialError=n.demand_data:z.initialData=n.demand_data,n.demand_columns&&(z.knownColumns=n.demand_columns));let $,x=!1;const Y=je.createReactive({callback:A=>{a(0,$=A)},execFn:F},{id:"demand",...z});Y(D,{noResolve:y,...z}),globalThis[Symbol.for("demand")]={get value(){return $}};let J={initialData:void 0,initialError:void 0},B=U`with m as (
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
order by month`,_e=`with m as (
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
order by month`;n.acc_data&&(n.acc_data instanceof Error?J.initialError=n.acc_data:J.initialData=n.acc_data,n.acc_columns&&(J.knownColumns=n.acc_columns));let te,fe=!1;const qe=je.createReactive({callback:A=>{a(1,te=A)},execFn:F},{id:"acc",...J});qe(_e,{noResolve:B,...J}),globalThis[Symbol.for("acc")]={get value(){return te}};let j={initialData:void 0,initialError:void 0},le=U`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`,q=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`;n.tsig_data&&(n.tsig_data instanceof Error?j.initialError=n.tsig_data:j.initialData=n.tsig_data,n.tsig_columns&&(j.knownColumns=n.tsig_columns));let Oe,ue=!1;const Ue=je.createReactive({callback:A=>{a(2,Oe=A)},execFn:F},{id:"tsig",...j});Ue(q,{noResolve:le,...j}),globalThis[Symbol.for("tsig")]={get value(){return Oe}};let R={initialData:void 0,initialError:void 0},Ne=U`with m as (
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
group by 1 order by 1`;n.fva_year_data&&(n.fva_year_data instanceof Error?R.initialError=n.fva_year_data:R.initialData=n.fva_year_data,n.fva_year_columns&&(R.knownColumns=n.fva_year_columns));let ae,ce=!1;const X=je.createReactive({callback:A=>{a(3,ae=A)},execFn:F},{id:"fva_year",...R});X(V,{noResolve:Ne,...R}),globalThis[Symbol.for("fva_year")]={get value(){return ae}};let G={initialData:void 0,initialError:void 0},Q=U`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from (select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12) where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from (with m as (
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
group by 1 order by 1) order by year desc limit 1) as fva_latest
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
order by month) a order by month desc limit 1`,P=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from (select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12) where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from (with m as (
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
group by 1 order by 1) order by year desc limit 1) as fva_latest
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
order by month) a order by month desc limit 1`;n.tiles_data&&(n.tiles_data instanceof Error?G.initialError=n.tiles_data:G.initialData=n.tiles_data,n.tiles_columns&&(G.knownColumns=n.tiles_columns));let Ee,De=!1;const se=je.createReactive({callback:A=>{a(4,Ee=A)},execFn:F},{id:"tiles",...G});se(P,{noResolve:Q,...G}),globalThis[Symbol.for("tiles")]={get value(){return Ee}};let oe={initialData:void 0,initialError:void 0},re=U`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`,Z=`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`;n.by_customer_data&&(n.by_customer_data instanceof Error?oe.initialError=n.by_customer_data:oe.initialData=n.by_customer_data,n.by_customer_columns&&(oe.knownColumns=n.by_customer_columns));let ne,ie=!1;const de=je.createReactive({callback:A=>{a(5,ne=A)},execFn:F},{id:"by_customer",...oe});de(Z,{noResolve:re,...oe}),globalThis[Symbol.for("by_customer")]={get value(){return ne}};let K={initialData:void 0,initialError:void 0},H=U`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`,Pe="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly";n.launch_data&&(n.launch_data instanceof Error?K.initialError=n.launch_data:K.initialData=n.launch_data,n.launch_columns&&(K.knownColumns=n.launch_columns));let ee,ze=!1;const w=je.createReactive({callback:A=>{a(6,ee=A)},execFn:F},{id:"launch",...K});w(Pe,{noResolve:H,...K}),globalThis[Symbol.for("launch")]={get value(){return ee}};let M={initialData:void 0,initialError:void 0},He=U`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`,Be=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`;n.launch_marks_data&&(n.launch_marks_data instanceof Error?M.initialError=n.launch_marks_data:M.initialData=n.launch_marks_data,n.launch_marks_columns&&(M.knownColumns=n.launch_marks_columns));let Ge,We=!1;const ge=je.createReactive({callback:A=>{a(7,Ge=A)},execFn:F},{id:"launch_marks",...M});ge(Be,{noResolve:He,...M}),globalThis[Symbol.for("launch_marks")]={get value(){return Ge}};let b={initialData:void 0,initialError:void 0},me=U`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`,W=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`;n.plan27_data&&(n.plan27_data instanceof Error?b.initialError=n.plan27_data:b.initialData=n.plan27_data,n.plan27_columns&&(b.knownColumns=n.plan27_columns));let tt,m=!1;const $e=je.createReactive({callback:A=>{a(8,tt=A)},execFn:F},{id:"plan27",...b});$e(W,{noResolve:me,...b}),globalThis[Symbol.for("plan27")]={get value(){return tt}};let lt={initialData:void 0,initialError:void 0},Qe=U`select sum(plan_kg) / 1000 as plan_t, sum(weighted_new_kg) / 1000 as weighted_t,
       sum(all_open_new_kg) / 1000 as all_open_t,
       sum(weighted_new_kg) / sum(plan_kg) as weighted_uplift
from pps.plan_2027`,wt=`select sum(plan_kg) / 1000 as plan_t, sum(weighted_new_kg) / 1000 as weighted_t,
       sum(all_open_new_kg) / 1000 as all_open_t,
       sum(weighted_new_kg) / sum(plan_kg) as weighted_uplift
from pps.plan_2027`;n.plan27_tiles_data&&(n.plan27_tiles_data instanceof Error?lt.initialError=n.plan27_tiles_data:lt.initialData=n.plan27_tiles_data,n.plan27_tiles_columns&&(lt.knownColumns=n.plan27_tiles_columns));let at,zt=!1;const Tt=je.createReactive({callback:A=>{a(9,at=A)},execFn:F},{id:"plan27_tiles",...lt});Tt(wt,{noResolve:Qe,...lt}),globalThis[Symbol.for("plan27_tiles")]={get value(){return at}};let Xe={initialData:void 0,initialError:void 0},ht=U`select stage_no, stage, count(*) as deals, sum(expected_kg) / 1000 as tonnes, sum(weighted_kg) / 1000 as weighted_tonnes
from pps.pipeline
where deal_type = 'New business' and status = 'open'
group by 1, 2 order by 1`,pt=`select stage_no, stage, count(*) as deals, sum(expected_kg) / 1000 as tonnes, sum(weighted_kg) / 1000 as weighted_tonnes
from pps.pipeline
where deal_type = 'New business' and status = 'open'
group by 1, 2 order by 1`;n.open_funnel_data&&(n.open_funnel_data instanceof Error?Xe.initialError=n.open_funnel_data:Xe.initialData=n.open_funnel_data,n.open_funnel_columns&&(Xe.knownColumns=n.open_funnel_columns));let ot,Ft=!1;const st=je.createReactive({callback:A=>{a(10,ot=A)},execFn:F},{id:"open_funnel",...Xe});st(pt,{noResolve:ht,...Xe}),globalThis[Symbol.for("open_funnel")]={get value(){return ot}};let yt={initialData:void 0,initialError:void 0},it=U`with s as (select * from (values (1, 'New'), (2, 'Qualified'), (3, 'Sampling'), (4, 'Proposition'),
                                 (5, 'Negotiation'), (6, 'Won')) t(stage_no, stage)),
     d as (select stage_no from pps.pipeline where deal_type = 'New business' and status <> 'open')
select s.stage_no, s.stage, count(d.stage_no) as deals,
       count(d.stage_no) / (select count(*) from d) as share_reached
from s left join d on d.stage_no >= s.stage_no
group by 1, 2 order by 1`,rt=`with s as (select * from (values (1, 'New'), (2, 'Qualified'), (3, 'Sampling'), (4, 'Proposition'),
                                 (5, 'Negotiation'), (6, 'Won')) t(stage_no, stage)),
     d as (select stage_no from pps.pipeline where deal_type = 'New business' and status <> 'open')
select s.stage_no, s.stage, count(d.stage_no) as deals,
       count(d.stage_no) / (select count(*) from d) as share_reached
from s left join d on d.stage_no >= s.stage_no
group by 1, 2 order by 1`;n.reach_data&&(n.reach_data instanceof Error?yt.initialError=n.reach_data:yt.initialData=n.reach_data,n.reach_columns&&(yt.knownColumns=n.reach_columns));let Bt,St=!1;const mt=je.createReactive({callback:A=>{a(11,Bt=A)},execFn:F},{id:"reach",...yt});mt(rt,{noResolve:it,...yt}),globalThis[Symbol.for("reach")]={get value(){return Bt}};let ft={initialData:void 0,initialError:void 0},Ye=U`select stage_no, stage, lost_reason, count(*) as deals
from pps.pipeline
where deal_type = 'New business' and status = 'lost'
group by 1, 2, 3 order by 1, 4 desc`,bt=`select stage_no, stage, lost_reason, count(*) as deals
from pps.pipeline
where deal_type = 'New business' and status = 'lost'
group by 1, 2, 3 order by 1, 4 desc`;n.lost_data&&(n.lost_data instanceof Error?ft.initialError=n.lost_data:ft.initialData=n.lost_data,n.lost_columns&&(ft.knownColumns=n.lost_columns));let ut,Mt=!1;const ct=je.createReactive({callback:A=>{a(12,ut=A)},execFn:F},{id:"lost",...ft});ct(bt,{noResolve:Ye,...ft}),globalThis[Symbol.for("lost")]={get value(){return ut}};let _t={initialData:void 0,initialError:void 0},Ve=U`select count(*) filter (where status = 'open') as open_deals,
       sum(expected_kg) filter (where status = 'open') / 1000 as open_tonnes,
       sum(weighted_kg) filter (where status = 'open') / 1000 as weighted_tonnes,
       count(*) filter (where status = 'won') / count(*) filter (where status <> 'open') as win_rate
from pps.pipeline where deal_type = 'New business'`,kt=`select count(*) filter (where status = 'open') as open_deals,
       sum(expected_kg) filter (where status = 'open') / 1000 as open_tonnes,
       sum(weighted_kg) filter (where status = 'open') / 1000 as weighted_tonnes,
       count(*) filter (where status = 'won') / count(*) filter (where status <> 'open') as win_rate
from pps.pipeline where deal_type = 'New business'`;n.pipe_tiles_data&&(n.pipe_tiles_data instanceof Error?_t.initialError=n.pipe_tiles_data:_t.initialData=n.pipe_tiles_data,n.pipe_tiles_columns&&(_t.knownColumns=n.pipe_tiles_columns));let dt,Rt=!1;const nt=je.createReactive({callback:A=>{a(13,dt=A)},execFn:F},{id:"pipe_tiles",..._t});return nt(kt,{noResolve:Ve,..._t}),globalThis[Symbol.for("pipe_tiles")]={get value(){return dt}},r.$$set=A=>{"data"in A&&a(14,l=A.data)},r.$$.update=()=>{r.$$.dirty[0]&16384&&a(15,{data:n={},customFormattingSettings:c,__db:g}=l,n),r.$$.dirty[0]&32768&&Bs.set(Object.keys(n).length>0),r.$$.dirty[2]&1024&&e.params,r.$$.dirty[0]&983040&&(y||!x?y||(Y(D,{noResolve:y,...z}),a(19,x=!0)):Y(D,{noResolve:y})),r.$$.dirty[0]&15728640&&(B||!fe?B||(qe(_e,{noResolve:B,...J}),a(23,fe=!0)):qe(_e,{noResolve:B})),r.$$.dirty[0]&251658240&&(le||!ue?le||(Ue(q,{noResolve:le,...j}),a(27,ue=!0)):Ue(q,{noResolve:le})),r.$$.dirty[0]&1879048192|r.$$.dirty[1]&1&&(Ne||!ce?Ne||(X(V,{noResolve:Ne,...R}),a(31,ce=!0)):X(V,{noResolve:Ne})),r.$$.dirty[1]&30&&(Q||!De?Q||(se(P,{noResolve:Q,...G}),a(35,De=!0)):se(P,{noResolve:Q})),r.$$.dirty[1]&480&&(re||!ie?re||(de(Z,{noResolve:re,...oe}),a(39,ie=!0)):de(Z,{noResolve:re})),r.$$.dirty[1]&7680&&(H||!ze?H||(w(Pe,{noResolve:H,...K}),a(43,ze=!0)):w(Pe,{noResolve:H})),r.$$.dirty[1]&122880&&(He||!We?He||(ge(Be,{noResolve:He,...M}),a(47,We=!0)):ge(Be,{noResolve:He})),r.$$.dirty[1]&1966080&&(me||!m?me||($e(W,{noResolve:me,...b}),a(51,m=!0)):$e(W,{noResolve:me})),r.$$.dirty[1]&31457280&&(Qe||!zt?Qe||(Tt(wt,{noResolve:Qe,...lt}),a(55,zt=!0)):Tt(wt,{noResolve:Qe})),r.$$.dirty[1]&503316480&&(ht||!Ft?ht||(st(pt,{noResolve:ht,...Xe}),a(59,Ft=!0)):st(pt,{noResolve:ht})),r.$$.dirty[1]&1610612736|r.$$.dirty[2]&3&&(it||!St?it||(mt(rt,{noResolve:it,...yt}),a(63,St=!0)):mt(rt,{noResolve:it})),r.$$.dirty[2]&60&&(Ye||!Mt?Ye||(ct(bt,{noResolve:Ye,...ft}),a(67,Mt=!0)):ct(bt,{noResolve:Ye})),r.$$.dirty[2]&960&&(Ve||!Rt?Ve||(nt(kt,{noResolve:Ve,..._t}),a(71,Rt=!0)):nt(kt,{noResolve:Ve}))},a(17,y=U`select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly`),a(18,D="select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly"),a(21,B=U`with m as (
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
order by month`),a(22,_e=`with m as (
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
order by month`),a(25,le=U`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),a(26,q=`select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12`),a(29,Ne=U`with m as (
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
group by 1 order by 1`),a(30,V=`with m as (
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
group by 1 order by 1`),a(33,Q=U`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from (select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12) where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from (with m as (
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
group by 1 order by 1) order by year desc limit 1) as fva_latest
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
order by month) a order by month desc limit 1`),a(34,P=`select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from (select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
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
order by month) where months_in_window = 12) where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from (with m as (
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
group by 1 order by 1) order by year desc limit 1) as fva_latest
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
order by month) a order by month desc limit 1`),a(37,re=U`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`),a(38,Z=`select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc`),a(41,H=U`select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly`),a(42,Pe="select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly"),a(45,He=U`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),a(46,Be=`select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly`),a(49,me=U`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),a(50,W=`select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027`),a(53,Qe=U`select sum(plan_kg) / 1000 as plan_t, sum(weighted_new_kg) / 1000 as weighted_t,
       sum(all_open_new_kg) / 1000 as all_open_t,
       sum(weighted_new_kg) / sum(plan_kg) as weighted_uplift
from pps.plan_2027`),a(54,wt=`select sum(plan_kg) / 1000 as plan_t, sum(weighted_new_kg) / 1000 as weighted_t,
       sum(all_open_new_kg) / 1000 as all_open_t,
       sum(weighted_new_kg) / sum(plan_kg) as weighted_uplift
from pps.plan_2027`),a(57,ht=U`select stage_no, stage, count(*) as deals, sum(expected_kg) / 1000 as tonnes, sum(weighted_kg) / 1000 as weighted_tonnes
from pps.pipeline
where deal_type = 'New business' and status = 'open'
group by 1, 2 order by 1`),a(58,pt=`select stage_no, stage, count(*) as deals, sum(expected_kg) / 1000 as tonnes, sum(weighted_kg) / 1000 as weighted_tonnes
from pps.pipeline
where deal_type = 'New business' and status = 'open'
group by 1, 2 order by 1`),a(61,it=U`with s as (select * from (values (1, 'New'), (2, 'Qualified'), (3, 'Sampling'), (4, 'Proposition'),
                                 (5, 'Negotiation'), (6, 'Won')) t(stage_no, stage)),
     d as (select stage_no from pps.pipeline where deal_type = 'New business' and status <> 'open')
select s.stage_no, s.stage, count(d.stage_no) as deals,
       count(d.stage_no) / (select count(*) from d) as share_reached
from s left join d on d.stage_no >= s.stage_no
group by 1, 2 order by 1`),a(62,rt=`with s as (select * from (values (1, 'New'), (2, 'Qualified'), (3, 'Sampling'), (4, 'Proposition'),
                                 (5, 'Negotiation'), (6, 'Won')) t(stage_no, stage)),
     d as (select stage_no from pps.pipeline where deal_type = 'New business' and status <> 'open')
select s.stage_no, s.stage, count(d.stage_no) as deals,
       count(d.stage_no) / (select count(*) from d) as share_reached
from s left join d on d.stage_no >= s.stage_no
group by 1, 2 order by 1`),a(65,Ye=U`select stage_no, stage, lost_reason, count(*) as deals
from pps.pipeline
where deal_type = 'New business' and status = 'lost'
group by 1, 2, 3 order by 1, 4 desc`),a(66,bt=`select stage_no, stage, lost_reason, count(*) as deals
from pps.pipeline
where deal_type = 'New business' and status = 'lost'
group by 1, 2, 3 order by 1, 4 desc`),a(69,Ve=U`select count(*) filter (where status = 'open') as open_deals,
       sum(expected_kg) filter (where status = 'open') / 1000 as open_tonnes,
       sum(weighted_kg) filter (where status = 'open') / 1000 as weighted_tonnes,
       count(*) filter (where status = 'won') / count(*) filter (where status <> 'open') as win_rate
from pps.pipeline where deal_type = 'New business'`),a(70,kt=`select count(*) filter (where status = 'open') as open_deals,
       sum(expected_kg) filter (where status = 'open') / 1000 as open_tonnes,
       sum(weighted_kg) filter (where status = 'open') / 1000 as weighted_tonnes,
       count(*) filter (where status = 'won') / count(*) filter (where status <> 'open') as win_rate
from pps.pipeline where deal_type = 'New business'`),[$,te,Oe,ae,Ee,ne,ee,Ge,tt,at,ot,Bt,ut,dt,l,n,z,y,D,x,J,B,_e,fe,j,le,q,ue,R,Ne,V,ce,G,Q,P,De,oe,re,Z,ie,K,H,Pe,ze,M,He,Be,We,b,me,W,m,lt,Qe,wt,zt,Xe,ht,pt,Ft,yt,it,rt,St,ft,Ye,bt,Mt,_t,Ve,kt,Rt,e]}class Qr extends Kt{constructor(t){super(),xt(this,t,Ar,Rr,Zt,{data:14},null,[-1,-1,-1,-1])}}export{Qr as component};
