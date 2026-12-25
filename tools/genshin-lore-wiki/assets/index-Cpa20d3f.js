var av=Object.defineProperty;var iv=(u,a,i)=>a in u?av(u,a,{enumerable:!0,configurable:!0,writable:!0,value:i}):u[a]=i;var Be=(u,a,i)=>iv(u,typeof a!="symbol"?a+"":a,i);(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))c(o);new MutationObserver(o=>{for(const f of o)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&c(h)}).observe(document,{childList:!0,subtree:!0});function i(o){const f={};return o.integrity&&(f.integrity=o.integrity),o.referrerPolicy&&(f.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?f.credentials="include":o.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function c(o){if(o.ep)return;o.ep=!0;const f=i(o);fetch(o.href,f)}})();function ly(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var af={exports:{}},Fi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tp;function sv(){if(Tp)return Fi;Tp=1;var u=Symbol.for("react.transitional.element"),a=Symbol.for("react.fragment");function i(c,o,f){var h=null;if(f!==void 0&&(h=""+f),o.key!==void 0&&(h=""+o.key),"key"in o){f={};for(var m in o)m!=="key"&&(f[m]=o[m])}else f=o;return o=f.ref,{$$typeof:u,type:c,key:h,ref:o!==void 0?o:null,props:f}}return Fi.Fragment=a,Fi.jsx=i,Fi.jsxs=i,Fi}var xp;function uv(){return xp||(xp=1,af.exports=sv()),af.exports}var p=uv(),sf={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ap;function cv(){if(Ap)return ie;Ap=1;var u=Symbol.for("react.transitional.element"),a=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),E=Symbol.for("react.view_transition"),_=Symbol.iterator;function M(w){return w===null||typeof w!="object"?null:(w=_&&w[_]||w["@@iterator"],typeof w=="function"?w:null)}var O={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,L={};function K(w,G,F){this.props=w,this.context=G,this.refs=L,this.updater=F||O}K.prototype.isReactComponent={},K.prototype.setState=function(w,G){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,G,"setState")},K.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function U(){}U.prototype=K.prototype;function Y(w,G,F){this.props=w,this.context=G,this.refs=L,this.updater=F||O}var $=Y.prototype=new U;$.constructor=Y,R($,K.prototype),$.isPureReactComponent=!0;var X=Array.isArray;function H(){}var q={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function re(w,G,F){var P=F.ref;return{$$typeof:u,type:w,key:G,ref:P!==void 0?P:null,props:F}}function _e(w,G){return re(w.type,G,w.props)}function pe(w){return typeof w=="object"&&w!==null&&w.$$typeof===u}function Ae(w){var G={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(F){return G[F]})}var et=/\/+/g;function Ge(w,G){return typeof w=="object"&&w!==null&&w.key!=null?Ae(""+w.key):G.toString(36)}function Q(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(H,H):(w.status="pending",w.then(function(G){w.status==="pending"&&(w.status="fulfilled",w.value=G)},function(G){w.status==="pending"&&(w.status="rejected",w.reason=G)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function te(w,G,F,P,ve){var Se=typeof w;(Se==="undefined"||Se==="boolean")&&(w=null);var ke=!1;if(w===null)ke=!0;else switch(Se){case"bigint":case"string":case"number":ke=!0;break;case"object":switch(w.$$typeof){case u:case a:ke=!0;break;case S:return ke=w._init,te(ke(w._payload),G,F,P,ve)}}if(ke)return ve=ve(w),ke=P===""?"."+Ge(w,0):P,X(ve)?(F="",ke!=null&&(F=ke.replace(et,"$&/")+"/"),te(ve,G,F,"",function(kn){return kn})):ve!=null&&(pe(ve)&&(ve=_e(ve,F+(ve.key==null||w&&w.key===ve.key?"":(""+ve.key).replace(et,"$&/")+"/")+ke)),G.push(ve)),1;ke=0;var I=P===""?".":P+":";if(X(w))for(var ae=0;ae<w.length;ae++)P=w[ae],Se=I+Ge(P,ae),ke+=te(P,G,F,Se,ve);else if(ae=M(w),typeof ae=="function")for(w=ae.call(w),ae=0;!(P=w.next()).done;)P=P.value,Se=I+Ge(P,ae++),ke+=te(P,G,F,Se,ve);else if(Se==="object"){if(typeof w.then=="function")return te(Q(w),G,F,P,ve);throw G=String(w),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.")}return ke}function ne(w,G,F){if(w==null)return w;var P=[],ve=0;return te(w,P,"","",function(Se){return G.call(F,Se,ve++)}),P}function Oe(w){if(w._status===-1){var G=w._result,F=G();F.then(function(P){(w._status===0||w._status===-1)&&(w._status=1,w._result=P,F.status===void 0&&(F.status="fulfilled",F.value=P))},function(P){(w._status===0||w._status===-1)&&(w._status=2,w._result=P,F.status===void 0&&(F.status="rejected",F.reason=P))}),w._status===-1&&(w._status=0,w._result=F)}if(w._status===1)return w._result.default;throw w._result}var be=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var G=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(G))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Ft(w){var G=q.T,F={};F.types=G!==null?G.types:null,q.T=F;try{var P=w(),ve=q.S;ve!==null&&ve(F,P),typeof P=="object"&&P!==null&&typeof P.then=="function"&&P.then(H,be)}catch(Se){be(Se)}finally{G!==null&&F.types!==null&&(G.types=F.types),q.T=G}}function _n(w){var G=q.T;if(G!==null){var F=G.types;F===null?G.types=[w]:F.indexOf(w)===-1&&F.push(w)}else Ft(_n.bind(null,w))}var _l={map:ne,forEach:function(w,G,F){ne(w,function(){G.apply(this,arguments)},F)},count:function(w){var G=0;return ne(w,function(){G++}),G},toArray:function(w){return ne(w,function(G){return G})||[]},only:function(w){if(!pe(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ie.Activity=v,ie.Children=_l,ie.Component=K,ie.Fragment=i,ie.Profiler=o,ie.PureComponent=Y,ie.StrictMode=c,ie.Suspense=y,ie.ViewTransition=E,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,ie.__COMPILER_RUNTIME={__proto__:null,c:function(w){return q.H.useMemoCache(w)}},ie.addTransitionType=_n,ie.cache=function(w){return function(){return w.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(w,G,F){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var P=R({},w.props),ve=w.key;if(G!=null)for(Se in G.key!==void 0&&(ve=""+G.key),G)!ee.call(G,Se)||Se==="key"||Se==="__self"||Se==="__source"||Se==="ref"&&G.ref===void 0||(P[Se]=G[Se]);var Se=arguments.length-2;if(Se===1)P.children=F;else if(1<Se){for(var ke=Array(Se),I=0;I<Se;I++)ke[I]=arguments[I+2];P.children=ke}return re(w.type,ve,P)},ie.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ie.createElement=function(w,G,F){var P,ve={},Se=null;if(G!=null)for(P in G.key!==void 0&&(Se=""+G.key),G)ee.call(G,P)&&P!=="key"&&P!=="__self"&&P!=="__source"&&(ve[P]=G[P]);var ke=arguments.length-2;if(ke===1)ve.children=F;else if(1<ke){for(var I=Array(ke),ae=0;ae<ke;ae++)I[ae]=arguments[ae+2];ve.children=I}if(w&&w.defaultProps)for(P in ke=w.defaultProps,ke)ve[P]===void 0&&(ve[P]=ke[P]);return re(w,Se,ve)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(w){return{$$typeof:m,render:w}},ie.isValidElement=pe,ie.lazy=function(w){return{$$typeof:S,_payload:{_status:-1,_result:w},_init:Oe}},ie.memo=function(w,G){return{$$typeof:g,type:w,compare:G===void 0?null:G}},ie.startTransition=Ft,ie.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},ie.use=function(w){return q.H.use(w)},ie.useActionState=function(w,G,F){return q.H.useActionState(w,G,F)},ie.useCallback=function(w,G){return q.H.useCallback(w,G)},ie.useContext=function(w){return q.H.useContext(w)},ie.useDebugValue=function(){},ie.useDeferredValue=function(w,G){return q.H.useDeferredValue(w,G)},ie.useEffect=function(w,G){return q.H.useEffect(w,G)},ie.useEffectEvent=function(w){return q.H.useEffectEvent(w)},ie.useId=function(){return q.H.useId()},ie.useImperativeHandle=function(w,G,F){return q.H.useImperativeHandle(w,G,F)},ie.useInsertionEffect=function(w,G){return q.H.useInsertionEffect(w,G)},ie.useLayoutEffect=function(w,G){return q.H.useLayoutEffect(w,G)},ie.useMemo=function(w,G){return q.H.useMemo(w,G)},ie.useOptimistic=function(w,G){return q.H.useOptimistic(w,G)},ie.useReducer=function(w,G,F){return q.H.useReducer(w,G,F)},ie.useRef=function(w){return q.H.useRef(w)},ie.useState=function(w){return q.H.useState(w)},ie.useSyncExternalStore=function(w,G,F){return q.H.useSyncExternalStore(w,G,F)},ie.useTransition=function(){return q.H.useTransition()},ie.version="19.3.1",ie}var Op;function Af(){return Op||(Op=1,sf.exports=cv()),sf.exports}var ge=Af();const Sl=ly(ge);var uf={exports:{}},Pi={},cf={exports:{}},rf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function rv(){return zp||(zp=1,(function(u){function a(Q,te){var ne=Q.length;Q.push(te);e:for(;0<ne;){var Oe=ne-1>>>1,be=Q[Oe];if(0<o(be,te))Q[Oe]=te,Q[ne]=be,ne=Oe;else break e}}function i(Q){return Q.length===0?null:Q[0]}function c(Q){if(Q.length===0)return null;var te=Q[0],ne=Q.pop();if(ne!==te){Q[0]=ne;e:for(var Oe=0,be=Q.length,Ft=be>>>1;Oe<Ft;){var _n=2*(Oe+1)-1,_l=Q[_n],w=_n+1,G=Q[w];if(0>o(_l,ne))w<be&&0>o(G,_l)?(Q[Oe]=G,Q[w]=ne,Oe=w):(Q[Oe]=_l,Q[_n]=ne,Oe=_n);else if(w<be&&0>o(G,ne))Q[Oe]=G,Q[w]=ne,Oe=w;else break e}}return te}function o(Q,te){var ne=Q.sortIndex-te.sortIndex;return ne!==0?ne:Q.id-te.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;u.unstable_now=function(){return f.now()}}else{var h=Date,m=h.now();u.unstable_now=function(){return h.now()-m}}var y=[],g=[],S=1,v=null,E=3,_=!1,M=!1,O=!1,R=!1,L=typeof setTimeout=="function"?setTimeout:null,K=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function Y(Q){for(var te=i(g);te!==null;){if(te.callback===null)c(g);else if(te.startTime<=Q)c(g),te.sortIndex=te.expirationTime,a(y,te);else break;te=i(g)}}function $(Q){if(O=!1,Y(Q),!M)if(i(y)!==null)M=!0,X||(X=!0,pe());else{var te=i(g);te!==null&&Ge($,te.startTime-Q)}}var X=!1,H=-1,q=5,ee=-1;function re(){return R?!0:!(u.unstable_now()-ee<q)}function _e(){if(R=!1,X){var Q=u.unstable_now();ee=Q;var te=!0;try{e:{M=!1,O&&(O=!1,K(H),H=-1),_=!0;var ne=E;try{t:{for(Y(Q),v=i(y);v!==null&&!(v.expirationTime>Q&&re());){var Oe=v.callback;if(typeof Oe=="function"){v.callback=null,E=v.priorityLevel;var be=Oe(v.expirationTime<=Q);if(Q=u.unstable_now(),typeof be=="function"){v.callback=be,Y(Q),te=!0;break t}v===i(y)&&c(y),Y(Q)}else c(y);v=i(y)}if(v!==null)te=!0;else{var Ft=i(g);Ft!==null&&Ge($,Ft.startTime-Q),te=!1}}break e}finally{v=null,E=ne,_=!1}te=void 0}}finally{te?pe():X=!1}}}var pe;if(typeof U=="function")pe=function(){U(_e)};else if(typeof MessageChannel<"u"){var Ae=new MessageChannel,et=Ae.port2;Ae.port1.onmessage=_e,pe=function(){et.postMessage(null)}}else pe=function(){L(_e,0)};function Ge(Q,te){H=L(function(){Q(u.unstable_now())},te)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(Q){Q.callback=null},u.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<Q?Math.floor(1e3/Q):5},u.unstable_getCurrentPriorityLevel=function(){return E},u.unstable_next=function(Q){switch(E){case 1:case 2:case 3:var te=3;break;default:te=E}var ne=E;E=te;try{return Q()}finally{E=ne}},u.unstable_requestPaint=function(){R=!0},u.unstable_runWithPriority=function(Q,te){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var ne=E;E=Q;try{return te()}finally{E=ne}},u.unstable_scheduleCallback=function(Q,te,ne){var Oe=u.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?Oe+ne:Oe):ne=Oe,Q){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=ne+be,Q={id:S++,callback:te,priorityLevel:Q,startTime:ne,expirationTime:be,sortIndex:-1},ne>Oe?(Q.sortIndex=ne,a(g,Q),i(y)===null&&Q===i(g)&&(O?(K(H),H=-1):O=!0,Ge($,ne-Oe))):(Q.sortIndex=be,a(y,Q),M||_||(M=!0,X||(X=!0,pe()))),Q},u.unstable_shouldYield=re,u.unstable_wrapCallback=function(Q){var te=E;return function(){var ne=E;E=te;try{return Q.apply(this,arguments)}finally{E=ne}}}})(rf)),rf}var Cp;function ov(){return Cp||(Cp=1,cf.exports=rv()),cf.exports}var of={exports:{}},dt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function fv(){if(jp)return dt;jp=1;var u=Af();function a(S){var v="https://react.dev/errors/"+S;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var E=2;E<arguments.length;E++)v+="&args[]="+encodeURIComponent(arguments[E])}return"Minified React error #"+S+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var c={d:{f:i,r:function(){throw Error(a(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function m(S,v,E){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:_==null?null:_===h?h:""+_,children:S,containerInfo:v,implementation:E}}var y=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(S,v){if(S==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return dt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,dt.browser=function(S){return{$$typeof:f,_reason:S}},dt.createPortal=function(S,v){var E=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(a(299));return m(S,v,null,E)},dt.flushSync=function(S){var v=y.T,E=c.p;try{if(y.T=null,c.p=2,S)return S()}finally{y.T=v,c.p=E,c.d.f()}},dt.preconnect=function(S,v){typeof S=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,c.d.C(S,v))},dt.prefetchDNS=function(S){typeof S=="string"&&c.d.D(S)},dt.preinit=function(S,v){if(typeof S=="string"&&v&&typeof v.as=="string"){var E=v.as,_=g(E,v.crossOrigin),M=typeof v.integrity=="string"?v.integrity:void 0,O=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;E==="style"?c.d.S(S,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:_,integrity:M,fetchPriority:O}):E==="script"&&c.d.X(S,{crossOrigin:_,integrity:M,fetchPriority:O,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},dt.preinitModule=function(S,v){if(typeof S=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var E=g(v.as,v.crossOrigin);c.d.M(S,{crossOrigin:E,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&c.d.M(S)},dt.preload=function(S,v){if(typeof S=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var E=v.as,_=g(E,v.crossOrigin);c.d.L(S,E,{crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},dt.preloadModule=function(S,v){if(typeof S=="string")if(v){var E=g(v.as,v.crossOrigin);c.d.m(S,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:E,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else c.d.m(S)},dt.requestFormReset=function(S){c.d.r(S)},dt.unstable_batchedUpdates=function(S,v){return S(v)},dt.useFormState=function(S,v,E){return y.H.useFormState(S,v,E)},dt.useFormStatus=function(){return y.H.useHostTransitionStatus()},dt.version="19.3.1",dt}var Mp;function hv(){if(Mp)return of.exports;Mp=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(a){console.error(a)}}return u(),of.exports=fv(),of.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rp;function dv(){if(Rp)return Pi;Rp=1;var u=ov(),a=Af(),i=hv();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function h(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function m(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y(e){if(f(e)!==e)throw Error(c(188))}function g(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(c(188));return t!==e?null:e}for(var n=e,l=t;;){var s=n.return;if(s===null)break;var r=s.alternate;if(r===null){if(l=s.return,l!==null){n=l;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===n)return y(s),e;if(r===l)return y(s),t;r=r.sibling}throw Error(c(188))}if(n.return!==l.return)n=s,l=r;else{for(var d=!1,b=s.child;b;){if(b===n){d=!0,n=s,l=r;break}if(b===l){d=!0,l=s,n=r;break}b=b.sibling}if(!d){for(b=r.child;b;){if(b===n){d=!0,n=r,l=s;break}if(b===l){d=!0,l=r,n=s;break}b=b.sibling}if(!d)throw Error(c(189))}}if(n.alternate!==l)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:t}function S(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=S(e),t!==null)return t;e=e.sibling}return null}function v(e,t,n,l,s,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,s,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&v(e.child,t,n,l,s,r))return!0;e=e.sibling}return!1}function E(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function M(e){var t=[null,null],n=E(e);return n===null||O(t,e,n.child,{foundSelf:!1}),t}function O(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&O(e,t,n.child,l))return!0;n=n.sibling}return!1}function R(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var L=null,K=null;function U(e,t,n){return e===n?!0:e===t?(L=e,!0):!1}function Y(e,t,n){return e===n?(K=e,!1):e===t?(K!==null&&(L=e),!0):!1}function $(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function X(e,t,n){for(var l=0,s=e;s;s=n(s))l++;s=0;for(var r=t;r;r=n(r))s++;for(;0<l-s;)e=n(e),l--;for(;0<s-l;)t=n(t),s--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var H=Object.assign,q=Symbol.for("react.element"),ee=Symbol.for("react.transitional.element"),re=Symbol.for("react.portal"),_e=Symbol.for("react.fragment"),pe=Symbol.for("react.strict_mode"),Ae=Symbol.for("react.profiler"),et=Symbol.for("react.consumer"),Ge=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),Oe=Symbol.for("react.memo"),be=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),_n=Symbol.for("react.legacy_hidden"),_l=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),G=Symbol.for("react.recoverable"),F=Symbol.iterator;function P(e){return e===null||typeof e!="object"?null:(e=F&&e[F]||e["@@iterator"],typeof e=="function"?e:null)}var ve=Symbol.for("react.client.reference");function Se(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ve?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case _e:return"Fragment";case Ae:return"Profiler";case pe:return"StrictMode";case te:return"Suspense";case ne:return"SuspenseList";case Ft:return"Activity";case w:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case re:return"Portal";case Ge:return e.displayName||"Context";case et:return(e._context.displayName||"Context")+".Consumer";case Q:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Oe:return t=e.displayName||null,t!==null?t:Se(e.type)||"Memo";case be:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var ke=Array.isArray,I=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,kn={pending:!1,data:null,method:null,action:null},Nc=[],Pl=-1;function cn(e){return{current:e}}function st(e){0>Pl||(e.current=Nc[Pl],Nc[Pl]=null,Pl--)}function De(e,t){Pl++,Nc[Pl]=e.current,e.current=t}var rn=cn(null),ai=cn(null),Vn=cn(null),bs=cn(null);function vs(e,t){switch(De(Vn,t),De(ai,e),De(rn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Bg(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Bg(t),e=Dg(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}st(rn),De(rn,e)}function ea(){st(rn),st(ai),st(Vn)}function _c(e){var t=e.memoizedState;t!==null&&(Ga._currentValue=t.memoizedState,De(bs,e)),t=rn.current;var n=Dg(t,e.type);t!==n&&(De(ai,e),De(rn,n))}function Ss(e){ai.current===e&&(st(rn),st(ai)),bs.current===e&&(st(bs),Ga._currentValue=kn)}var kc,nh;function Qn(e){if(kc===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);kc=t&&t[1]||"",nh=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kc+e+nh}var wc=!1;function Tc(e,t){if(!e||wc)return"";wc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var D=function(){throw Error()};if(Object.defineProperty(D.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(D,[])}catch(V){var T=V}Reflect.construct(e,[],D)}else{try{D.call()}catch(V){T=V}D=!1;try{var C=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),D=!0,new e}finally{D&&(C!==void 0?Object.defineProperty(e.prototype,"props",C):delete e.prototype.props)}}}else{try{throw Error()}catch(V){T=V}(D=e())&&typeof D.catch=="function"&&D.catch(function(){})}}catch(V){if(V&&T&&typeof V.stack=="string")return[V.stack,T.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=l.DetermineComponentFrameRoot(),d=r[0],b=r[1];if(d&&b){var N=d.split(`
`),A=b.split(`
`);for(s=l=0;l<N.length&&!N[l].includes("DetermineComponentFrameRoot");)l++;for(;s<A.length&&!A[s].includes("DetermineComponentFrameRoot");)s++;if(l===N.length||s===A.length)for(l=N.length-1,s=A.length-1;1<=l&&0<=s&&N[l]!==A[s];)s--;for(;1<=l&&0<=s;l--,s--)if(N[l]!==A[s]){if(l!==1||s!==1)do if(l--,s--,0>s||N[l]!==A[s]){var j=`
`+N[l].replace(" at new "," at ");return e.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",e.displayName)),j}while(1<=l&&0<=s);break}}}finally{wc=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Qn(n):""}function c0(e,t){switch(e.tag){case 26:case 27:case 5:return Qn(e.type);case 16:return Qn("Lazy");case 13:return e.child!==t&&t!==null?Qn("Suspense Fallback"):Qn("Suspense");case 19:return Qn("SuspenseList");case 0:case 15:return Tc(e.type,!1);case 11:return Tc(e.type.render,!1);case 1:return Tc(e.type,!0);case 31:return Qn("Activity");case 30:return Qn("ViewTransition");default:return""}}function lh(e){try{var t="",n=null;do t+=c0(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var xc=Object.prototype.hasOwnProperty,Ac=u.unstable_scheduleCallback,Oc=u.unstable_cancelCallback,r0=u.unstable_shouldYield,o0=u.unstable_requestPaint,Ot=u.unstable_now,f0=u.unstable_getCurrentPriorityLevel,ah=u.unstable_ImmediatePriority,ih=u.unstable_UserBlockingPriority,Es=u.unstable_NormalPriority,h0=u.unstable_LowPriority,sh=u.unstable_IdlePriority,d0=u.log,m0=u.unstable_setDisableYieldValue,ii=null,zt=null;function $n(e){if(typeof d0=="function"&&m0(e),zt&&typeof zt.setStrictMode=="function")try{zt.setStrictMode(ii,e)}catch{}}var Ct=Math.clz32?Math.clz32:y0,g0=Math.log,p0=Math.LN2;function y0(e){return e>>>=0,e===0?32:31-(g0(e)/p0|0)|0}var Ns=256,_s=262144,ks=4194304;function kl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ws(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var s=0,r=e.suspendedLanes,d=e.pingedLanes;e=e.warmLanes;var b=l&134217727;return b!==0?(l=b&~r,l!==0?s=kl(l):(d&=b,d!==0?s=kl(d):n||(n=b&~e,n!==0&&(s=kl(n))))):(b=l&~r,b!==0?s=kl(b):d!==0?s=kl(d):n||(n=l&~e,n!==0&&(s=kl(n)))),s===0?0:t!==0&&t!==s&&(t&r)===0&&(r=s&-s,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:s}function si(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function uh(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-Ct(n),s=1<<l;t|=e[l],n&=~s}return t}function b0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ch(){var e=ks;return ks<<=1,(ks&62914560)===0&&(ks=4194304),e}function zc(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ui(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function v0(e,t,n,l,s,r){var d=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var b=e.entanglements,N=e.expirationTimes,A=e.hiddenUpdates;for(n=d&~n;0<n;){var j=31-Ct(n),D=1<<j;b[j]=0,N[j]=-1;var T=A[j];if(T!==null)for(A[j]=null,j=0;j<T.length;j++){var C=T[j];C!==null&&(C.lane&=-536870913)}n&=~D}l!==0&&rh(e,l,0),r!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=r&~(d&~t))}function rh(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Ct(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function oh(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-Ct(n),s=1<<l;s&t|e[l]&t&&(e[l]|=t),n&=~s}}function fh(e,t){var n=t&-t;return n=(n&42)!==0?1:Cc(n),(n&(e.suspendedLanes|t))!==0?0:n}function Cc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function jc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function hh(){var e=ae.p;return e!==0?e:(e=window.event,e===void 0?32:vp(e.type))}function dh(e,t){var n=ae.p;try{return ae.p=e,t()}finally{ae.p=n}}var wn=Math.random().toString(36).slice(2),ut="__reactFiber$"+wn,_t="__reactProps$"+wn,ta="__reactContainer$"+wn,mh="__reactEvents$"+wn,S0="__reactListeners$"+wn,E0="__reactHandles$"+wn,gh="__reactResources$"+wn,ci="__reactMarker$"+wn,Ts="__reactLoad$"+wn;function xs(e){delete e[ut],delete e[_t],delete e[S0],delete e[E0]}function wl(e){var t;if(t=e[ut])return t;for(var n=e.parentNode;n;){if(t=n[ta]||n[ut]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Pg(e);e!==null;){if(n=e[ut])return n;e=Pg(e)}return t}e=n,n=e.parentNode}return null}function na(e){if(e=e[ut]||e[ta]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ri(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function la(e){var t=e[gh];return t||(t=e[gh]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function nt(e){e[ci]=!0}function ph(e){e[Ts]=void 0}var yh=new Set,bh={};function Tl(e,t){aa(e,t),aa(e+"Capture",t)}function aa(e,t){for(bh[e]=t,e=0;e<t.length;e++)yh.add(t[e])}var N0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vh={},Sh={};function _0(e){return xc.call(Sh,e)?!0:xc.call(vh,e)?!1:N0.test(e)?Sh[e]=!0:(vh[e]=!0,!1)}var Ee=!1;function Eh(){var e=Ee;return Ee=!1,e}function As(e,t,n){if(_0(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Os(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Tn(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Nh(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function k0(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var s=l.get,r=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(d){n=""+d,r.call(this,d)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(d){n=""+d},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Mc(e){if(!e._valueTracker){var t=Nh(e)?"checked":"value";e._valueTracker=k0(e,t,""+e[t])}}function _h(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=Nh(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var w0=/[\n"\\]/g;function Ht(e){return e.replace(w0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Rc(e,t,n,l,s,r,d,b){e.name="",d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.type=d:e.removeAttribute("type"),t!=null?d==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jt(t)):e.value!==""+jt(t)&&(e.value=""+jt(t)):d!=="submit"&&d!=="reset"||e.removeAttribute("value"),t!=null?d==="number"&&e.value==t?Bc(e,jt(e.value)):Bc(e,jt(t)):n!=null?Bc(e,jt(n)):l!=null&&e.removeAttribute("value"),s==null&&r!=null&&(e.defaultChecked=!!r),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+jt(b):e.removeAttribute("name")}function kh(e,t,n,l,s,r,d,b){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Mc(e);return}n=n!=null?""+jt(n):"",t=t!=null?""+jt(t):n,b||t===e.value||(e.value=t),e.defaultValue=t}l=l??s,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=b?e.checked:!!l,e.defaultChecked=!!l,d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.name=d),Mc(e)}function Bc(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ia(e,t,n,l){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&l&&(e[n].defaultSelected=!0)}else{for(n=""+jt(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,l&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function wh(e,t,n){if(t!=null&&(t=""+jt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+jt(n):""}function Th(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(c(92));if(ke(l)){if(1<l.length)throw Error(c(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=jt(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),Mc(e)}function sa(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var T0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function xh(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||T0.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Ah(e,t,n){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",Ee=!0);for(var s in t)l=t[s],t.hasOwnProperty(s)&&n[s]!==l&&(xh(e,s,l),Ee=!0)}else for(var r in t)t.hasOwnProperty(r)&&xh(e,r,t[r])}function Dc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var x0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),A0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zs(e){return A0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function on(){}var qc=null;function Lc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ua=null,ca=null;function Oh(e){var t=na(e);if(t&&(e=t.stateNode)){var n=e[_t]||null;e:switch(e=t.stateNode,t.type){case"input":if(Rc(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ht(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var s=l[_t]||null;if(!s)throw Error(c(90));Rc(l,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&_h(l)}break e;case"textarea":wh(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ia(e,!!n.multiple,t,!1)}}}var Uc=!1;function zh(e,t,n){if(Uc)return e(t,n);Uc=!0;try{var l=e(t);return l}finally{if(Uc=!1,(ua!==null||ca!==null)&&(zu(),ua&&(t=ua,e=ca,ca=ua=null,Oh(t),e)))for(t=0;t<e.length;t++)Oh(e[t])}}function oi(e,t){var n=e.stateNode;if(n===null)return null;var l=n[_t]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,t,typeof n));return n}var xn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hc=!1;if(xn)try{var fi={};Object.defineProperty(fi,"passive",{get:function(){Hc=!0}}),window.addEventListener("test",fi,fi),window.removeEventListener("test",fi,fi)}catch{Hc=!1}var Xn=null,Gc=null,Cs=null;function Ch(){if(Cs)return Cs;var e,t=Gc,n=t.length,l,s="value"in Xn?Xn.value:Xn.textContent,r=s.length;for(e=0;e<n&&t[e]===s[e];e++);var d=n-e;for(l=1;l<=d&&t[n-l]===s[r-l];l++);return Cs=s.slice(e,1<l?1-l:void 0)}function js(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ms(){return!0}function jh(){return!1}function pt(e){function t(n,l,s,r,d){this._reactName=n,this._targetInst=s,this.type=l,this.nativeEvent=r,this.target=d,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(n=e[b],this[b]=n?n(r):r[b]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ms:jh,this.isPropagationStopped=jh,this}return H(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ms)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ms)},persist:function(){},isPersistent:Ms}),t}var Zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rs=pt(Zn),hi=H({},Zn,{view:0,detail:0}),O0=pt(hi),Yc,Kc,di,Bs=H({},hi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==di&&(di&&e.type==="mousemove"?(Yc=e.screenX-di.screenX,Kc=e.screenY-di.screenY):Kc=Yc=0,di=e),Yc)},movementY:function(e){return"movementY"in e?e.movementY:Kc}}),Mh=pt(Bs),z0=H({},Bs,{dataTransfer:0}),C0=pt(z0),j0=H({},hi,{relatedTarget:0}),Vc=pt(j0),M0=H({},Zn,{animationName:0,elapsedTime:0,pseudoElement:0}),R0=pt(M0),B0=H({},Zn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),D0=pt(B0),q0=H({},Zn,{data:0}),Rh=pt(q0),L0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},U0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},H0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function G0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=H0[e])?!!t[e]:!1}function Qc(){return G0}var Y0=H({},hi,{key:function(e){if(e.key){var t=L0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=js(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?U0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qc,charCode:function(e){return e.type==="keypress"?js(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?js(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),K0=pt(Y0),V0=H({},Bs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bh=pt(V0),Q0=H({},Zn,{submitter:0}),$0=pt(Q0),X0=H({},hi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qc}),Z0=pt(X0),J0=H({},Zn,{propertyName:0,elapsedTime:0,pseudoElement:0}),I0=pt(J0),W0=H({},Bs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),F0=pt(W0),P0=H({},Zn,{newState:0,oldState:0,source:0}),eb=pt(P0),tb=[9,13,27,32],$c=xn&&"CompositionEvent"in window,mi=null;xn&&"documentMode"in document&&(mi=document.documentMode);var nb=xn&&"TextEvent"in window&&!mi,Dh=xn&&(!$c||mi&&8<mi&&11>=mi),qh=" ",Lh=!1;function Uh(e,t){switch(e){case"keyup":return tb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ra=!1;function lb(e,t){switch(e){case"compositionend":return Hh(t);case"keypress":return t.which!==32?null:(Lh=!0,qh);case"textInput":return e=t.data,e===qh&&Lh?null:e;default:return null}}function ab(e,t){if(ra)return e==="compositionend"||!$c&&Uh(e,t)?(e=Ch(),Cs=Gc=Xn=null,ra=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Dh&&t.locale!=="ko"?null:t.data;default:return null}}var ib={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gh(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!ib[e.type]:t==="textarea"}function Yh(e,t,n,l){ua?ca?ca.push(l):ca=[l]:ua=l,t=Du(t,"onChange"),0<t.length&&(n=new Rs("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var gi=null,pi=null;function sb(e){Og(e,0)}function Ds(e){var t=ri(e);if(_h(t))return e}function Kh(e,t){if(e==="change")return t}var Vh=!1;if(xn){var Xc;if(xn){var Zc="oninput"in document;if(!Zc){var Qh=document.createElement("div");Qh.setAttribute("oninput","return;"),Zc=typeof Qh.oninput=="function"}Xc=Zc}else Xc=!1;Vh=Xc&&(!document.documentMode||9<document.documentMode)}function $h(){gi&&(gi.detachEvent("onpropertychange",Xh),pi=gi=null)}function Xh(e){if(e.propertyName==="value"&&Ds(pi)){var t=[];Yh(t,pi,e,Lc(e)),zh(sb,t)}}function ub(e,t,n){e==="focusin"?($h(),gi=t,pi=n,gi.attachEvent("onpropertychange",Xh)):e==="focusout"&&$h()}function cb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ds(pi)}function rb(e,t){if(e==="click")return Ds(t)}function ob(e,t){if(e==="input"||e==="change")return Ds(t)}function fb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Mt=typeof Object.is=="function"?Object.is:fb;function yi(e,t){if(Mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var s=n[l];if(!xc.call(t,s)||!Mt(e[s],t[s]))return!1}return!0}function Jc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Jh(e,t){var n=Zh(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Zh(n)}}function Ih(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ih(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Wh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Jc(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Jc(e.document)}return t}function Ic(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var hb=xn&&"documentMode"in document&&11>=document.documentMode,oa=null,Wc=null,bi=null,Fc=!1;function Fh(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fc||oa==null||oa!==Jc(l)||(l=oa,"selectionStart"in l&&Ic(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),bi&&yi(bi,l)||(bi=l,l=Du(Wc,"onSelect"),0<l.length&&(t=new Rs("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=oa)))}function xl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var fa={animationend:xl("Animation","AnimationEnd"),animationiteration:xl("Animation","AnimationIteration"),animationstart:xl("Animation","AnimationStart"),transitionrun:xl("Transition","TransitionRun"),transitionstart:xl("Transition","TransitionStart"),transitioncancel:xl("Transition","TransitionCancel"),transitionend:xl("Transition","TransitionEnd")},Pc={},Ph={};xn&&(Ph=document.createElement("div").style,"AnimationEvent"in window||(delete fa.animationend.animation,delete fa.animationiteration.animation,delete fa.animationstart.animation),"TransitionEvent"in window||delete fa.transitionend.transition);function Al(e){if(Pc[e])return Pc[e];if(!fa[e])return e;var t=fa[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ph)return Pc[e]=t[n];return e}var ed=Al("animationend"),td=Al("animationiteration"),nd=Al("animationstart"),db=Al("transitionrun"),mb=Al("transitionstart"),gb=Al("transitioncancel"),ld=Al("transitionend"),ad=new Map,er="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");er.push("scrollEnd");function Pt(e,t){ad.set(e,t),Tl(t,[e])}var pb=0;function An(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ln.identifierPrefix;var n=pb++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function id(e){if(e==null||typeof e=="string")return e;var t=null,n=Ca;if(n!==null)for(var l=0;l<n.length;l++){var s=e[n[l]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function On(e,t){return e=id(e),t=id(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var qs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Gt=[],ha=0,tr=0;function Ls(){for(var e=ha,t=tr=ha=0;t<e;){var n=Gt[t];Gt[t++]=null;var l=Gt[t];Gt[t++]=null;var s=Gt[t];Gt[t++]=null;var r=Gt[t];if(Gt[t++]=null,l!==null&&s!==null){var d=l.pending;d===null?s.next=s:(s.next=d.next,d.next=s),l.pending=s}r!==0&&sd(n,s,r)}}function Us(e,t,n,l){Gt[ha++]=e,Gt[ha++]=t,Gt[ha++]=n,Gt[ha++]=l,tr|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function nr(e,t,n,l){return Us(e,t,n,l),Hs(e)}function Ol(e,t){return Us(e,null,null,t),Hs(e)}function sd(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var s=!1,r=e.return;r!==null;)r.childLanes|=n,l=r.alternate,l!==null&&(l.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(s=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,s&&t!==null&&(s=31-Ct(n),e=r.hiddenUpdates,l=e[s],l===null?e[s]=[t]:l.push(t),t.lane=n|536870912),r):null}function Hs(e){if(50<Hi)throw Hi=0,Ou=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var da={};function yb(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kt(e,t,n,l){return new yb(e,t,n,l)}function lr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function zn(e,t){var n=e.alternate;return n===null?(n=kt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ud(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Gs(e,t,n,l,s,r){var d=0;if(l=e,typeof l=="function")lr(l)&&(d=1);else if(typeof l=="string")d=Q1(e,n,rn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Ft:return e=kt(31,n,t,s),e.elementType=Ft,e.lanes=r,e;case _e:return zl(n.children,s,r,t);case pe:d=8,s|=24;break;case Ae:return e=kt(12,n,t,s|2),e.elementType=Ae,e.lanes=r,e;case te:return e=kt(13,n,t,s),e.elementType=te,e.lanes=r,e;case ne:return e=kt(19,n,t,s),e.elementType=ne,e.lanes=r,e;case _n:case w:return e=s|32,e=kt(30,n,t,e),e.elementType=w,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Ge:d=10;break e;case et:d=9;break e;case Q:d=11;break e;case Oe:d=14;break e;case be:d=16,l=null;break e}d=29,n=Error(c(130,e===null?"null":typeof e,"")),l=null}return t=kt(d,n,t,s),t.elementType=e,t.type=l,t.lanes=r,t}function zl(e,t,n,l){return e=kt(7,e,l,t),e.lanes=n,e}function ar(e,t,n){return e=kt(6,e,null,t),e.lanes=n,e}function cd(e){var t=kt(18,null,null,0);return t.stateNode=e,t}function ir(e,t,n){return t=kt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var rd=new WeakMap;function Yt(e,t){if(typeof e=="object"&&e!==null){var n=rd.get(e);return n!==void 0?n:(t={value:e,source:t,stack:lh(t)},rd.set(e,t),t)}return{value:e,source:t,stack:lh(t)}}var ma=[],ga=0,Ys=null,vi=0,Kt=[],Vt=0,Jn=null,fn=1,hn="";function Cn(e,t){ma[ga++]=vi,ma[ga++]=Ys,Ys=e,vi=t}function od(e,t,n){Kt[Vt++]=fn,Kt[Vt++]=hn,Kt[Vt++]=Jn,Jn=e;var l=fn;e=hn;var s=32-Ct(l)-1;l&=~(1<<s),n+=1;var r=32-Ct(t)+s;if(30<r){var d=s-s%5;r=(l&(1<<d)-1).toString(32),l>>=d,s-=d,fn=1<<32-Ct(t)+s|n<<s|l,hn=r+e}else fn=1<<r|n<<s|l,hn=e}function Ks(e){e.return!==null&&(Cn(e,1),od(e,1,0))}function sr(e){for(;e===Ys;)Ys=ma[--ga],ma[ga]=null,vi=ma[--ga],ma[ga]=null;for(;e===Jn;)Jn=Kt[--Vt],Kt[Vt]=null,hn=Kt[--Vt],Kt[Vt]=null,fn=Kt[--Vt],Kt[Vt]=null}function fd(e,t){Kt[Vt++]=fn,Kt[Vt++]=hn,Kt[Vt++]=Jn,fn=t.id,hn=t.overflow,Jn=e}var lt=null,qe=null,oe=!1,In=null,Qt=!1,ur=Error(c(519));function Wn(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Si(Yt(t,e)),ur}function hd(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[ut]=e,t[_t]=l,n){case"dialog":he("cancel",t),he("close",t);break;case"iframe":case"object":case"embed":he("load",t);break;case"video":case"audio":for(n=0;n<Yi.length;n++)he(Yi[n],t);break;case"source":he("error",t);break;case"img":case"image":case"link":he("error",t),he("load",t);break;case"details":he("toggle",t);break;case"input":he("invalid",t),kh(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":he("invalid",t);break;case"textarea":he("invalid",t),Th(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||Mg(t.textContent,n)?(l.popover!=null&&(he("beforetoggle",t),he("toggle",t)),l.onScroll!=null&&he("scroll",t),l.onScrollEnd!=null&&he("scrollend",t),l.onClick!=null&&(t.onclick=on),t=!0):t=!1,t||Wn(e,!0)}function Vs(e){for(lt=e.return;lt;)switch(lt.tag){case 5:case 31:case 13:Qt=!1;return;case 27:case 3:Qt=!0;return;default:lt=lt.return}}function pa(e){if(e!==lt)return!1;if(!oe)return Vs(e),oe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Lo(e.type,e.memoizedProps)),n=!n),n&&qe&&Wn(e),Vs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));qe=Fg(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));qe=Fg(e)}else t===27?(t=qe,dl(e.type)?(e=Xo,Xo=null,qe=e):qe=t):qe=lt?Xt(e.stateNode.nextSibling):null;return!0}function Cl(){qe=lt=null,oe=!1}function cr(){var e=In;return e!==null&&(xt===null?xt=e:xt.push.apply(xt,e),In=null),e}function Si(e){In===null?In=[e]:In.push(e)}var rr=cn(null),jl=null,jn=null;function Fn(e,t,n){De(rr,t._currentValue),t._currentValue=n}function Mn(e){e._currentValue=rr.current,st(rr)}function Qs(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function or(e,t,n,l){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var r=s.dependencies;if(r!==null){var d=s.child;r=r.firstContext;e:for(;r!==null;){var b=r;r=s;for(var N=0;N<t.length;N++)if(b.context===t[N]){r.lanes|=n,b=r.alternate,b!==null&&(b.lanes|=n),Qs(r.return,n,e),l||(d=null);break e}r=b.next}}else if(s.tag===18){if(d=s.return,d===null)throw Error(c(341));d.lanes|=n,r=d.alternate,r!==null&&(r.lanes|=n),Qs(d,n,e),d=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,d=s.alternate,d!==null&&(d.lanes|=n),Qs(s.return,n,e),d=s.child,d=d!==null?d.sibling:null):d=s.child;if(d!==null)d.return=s;else for(d=s;d!==null;){if(d===e){d=null;break}if(s=d.sibling,s!==null){s.return=d.return,d=s;break}d=d.return}s=d}}function Ml(e,t,n,l){e=null;for(var s=t,r=!1;s!==null;){if(!r){if((s.flags&524288)!==0)r=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var d=s.alternate;if(d===null)throw Error(c(387));if(d=d.memoizedProps,d!==null){var b=s.type;Mt(s.pendingProps.value,d.value)||(e!==null?e.push(b):e=[b])}}else if(s===bs.current){if(d=s.alternate,d===null)throw Error(c(387));d.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Ga):e=[Ga])}s=s.return}return e!==null&&or(t,e,n,l),t.flags|=262144,e!==null}function $s(e){for(e=e.firstContext;e!==null;){if(!Mt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Rl(e){jl=e,jn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ct(e){return dd(jl,e)}function Xs(e,t){return jl===null&&Rl(e),dd(e,t)}function dd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},jn===null){if(e===null)throw Error(c(308));jn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else jn=jn.next=t;return n}var bb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},vb=u.unstable_scheduleCallback,Sb=u.unstable_NormalPriority,Ie={$$typeof:Ge,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fr(){return{controller:new bb,data:new Map,refCount:0}}function Ei(e){e.refCount--,e.refCount===0&&vb(Sb,function(){e.controller.abort()})}function md(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var Ni=null;function Eb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var _i=null,hr=0,Bl=0,ya=null;function Nb(e,t){if(_i===null){var n=_i=[];hr=0,Bl=Oo(),ya={status:"pending",value:void 0,then:function(l){n.push(l)}}}return hr++,t.then(gd,gd),t}function gd(){if(--hr===0&&(Ni=null,_i!==null)){ya!==null&&(ya.status="fulfilled");var e=_i;_i=null,Bl=0,ya=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function _b(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(l.status="rejected",l.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),l}var pd=I.S;I.S=function(e,t){if(cg=Ot(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Nb(e,t),Ni!==null)for(var n=Ba;n!==null;)md(n,Ni),n=n.next;if(n=e.types,n!==null){for(var l=Ba;l!==null;)md(l,n),l=l.next;if(Bl!==0){l=Ni,l===null&&(l=Ni=[]);for(var s=0;s<n.length;s++){var r=n[s];l.indexOf(r)===-1&&l.push(r)}}}pd!==null&&pd(e,t)};var Dl=cn(null);function dr(){var e=Dl.current;return e!==null?e:Re.pooledCache}function Zs(e,t){t===null?De(Dl,Dl.current):De(Dl,t.pool)}function yd(){var e=dr();return e===null?null:{parent:Ie._currentValue,pool:e}}var ba=Error(c(460)),mr=Error(c(474)),Js=Error(c(542)),Is={then:function(){}};function bd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function vd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(on,on),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ed(e),e===void 0&&!("reason"in t)?Error(c(600)):e;default:if(typeof t.status=="string")t.then(on,on);else{if(e=Re,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=l}},function(l){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ed(e),e}throw Ll=t,ba}}function ql(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ll=n,ba):n}}var Ll=null;function Sd(){if(Ll===null)throw Error(c(459));var e=Ll;return Ll=null,e}function Ed(e){if(e===ba||e===Js)throw Error(c(483))}var va=null,ki=0;function Ws(e){var t=ki;return ki+=1,va===null&&(va=[]),vd(va,e,t)}function Pn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Fs(e,t){throw t.$$typeof===q?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Nd(e){function t(x,k){if(e){var z=x.deletions;z===null?(x.deletions=[k],x.flags|=16):z.push(k)}}function n(x,k){if(!e)return null;for(;k!==null;)t(x,k),k=k.sibling;return null}function l(x){for(var k=new Map;x!==null;)x.key===null?k.set(x.index,x):k.set(x.key,x),x=x.sibling;return k}function s(x,k){return x=zn(x,k),x.index=0,x.sibling=null,x}function r(x,k,z){return x.index=z,e?(z=x.alternate,z!==null?(z=z.index,z<k?(x.flags|=2,k):z):(x.flags|=134217730,k)):(x.flags|=1048576,k)}function d(x){return e&&x.alternate===null&&(x.flags|=134217730),x}function b(x,k,z,B){return k===null||k.tag!==6?(k=ar(z,x.mode,B),k.return=x,k):(k=s(k,z),k.return=x,k)}function N(x,k,z,B){var Z=z.type;return Z===_e?(x=j(x,k,z.props.children,B,z.key),Pn(x,z),x):k!==null&&(k.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===be&&ql(Z)===k.type)?(k=s(k,z.props),Pn(k,z),k.return=x,k):(k=Gs(z.type,z.key,z.props,null,x.mode,B),Pn(k,z),k.return=x,k)}function A(x,k,z,B){return k===null||k.tag!==4||k.stateNode.containerInfo!==z.containerInfo||k.stateNode.implementation!==z.implementation?(k=ir(z,x.mode,B),k.return=x,k):(k=s(k,z.children||[]),k.return=x,k)}function j(x,k,z,B,Z){return k===null||k.tag!==7?(k=zl(z,x.mode,B,Z),k.return=x,k):(k=s(k,z),k.return=x,k)}function D(x,k,z){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=ar(""+k,x.mode,z),k.return=x,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case ee:return z=Gs(k.type,k.key,k.props,null,x.mode,z),Pn(z,k),z.return=x,z;case re:return k=ir(k,x.mode,z),k.return=x,k;case be:return k=ql(k),D(x,k,z)}if(ke(k)||P(k))return k=zl(k,x.mode,z,null),k.return=x,k;if(typeof k.then=="function")return D(x,Ws(k),z);if(k.$$typeof===Ge)return D(x,Xs(x,k),z);Fs(x,k)}return null}function T(x,k,z,B){var Z=k!==null?k.key:null;if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return Z!==null?null:b(x,k,""+z,B);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case ee:return z.key===Z?N(x,k,z,B):null;case re:return z.key===Z?A(x,k,z,B):null;case be:return z=ql(z),T(x,k,z,B)}if(ke(z)||P(z))return Z!==null?null:j(x,k,z,B,null);if(typeof z.then=="function")return T(x,k,Ws(z),B);if(z.$$typeof===Ge)return T(x,k,Xs(x,z),B);Fs(x,z)}return null}function C(x,k,z,B,Z){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return x=x.get(z)||null,b(k,x,""+B,Z);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case ee:return x=x.get(B.key===null?z:B.key)||null,N(k,x,B,Z);case re:return x=x.get(B.key===null?z:B.key)||null,A(k,x,B,Z);case be:return B=ql(B),C(x,k,z,B,Z)}if(ke(B)||P(B))return x=x.get(z)||null,j(k,x,B,Z,null);if(typeof B.then=="function")return C(x,k,z,Ws(B),Z);if(B.$$typeof===Ge)return C(x,k,z,Xs(k,B),Z);Fs(k,B)}return null}function V(x,k,z,B){for(var Z=null,me=null,W=k,le=k=0,Pe=null;W!==null&&le<z.length;le++){W.index>le?(Pe=W,W=null):Pe=W.sibling;var ye=T(x,W,z[le],B);if(ye===null){W===null&&(W=Pe);break}e&&W&&ye.alternate===null&&t(x,W),k=r(ye,k,le),me===null?Z=ye:me.sibling=ye,me=ye,W=Pe}if(le===z.length)return n(x,W),oe&&Cn(x,le),Z;if(W===null){for(;le<z.length;le++)W=D(x,z[le],B),W!==null&&(k=r(W,k,le),me===null?Z=W:me.sibling=W,me=W);return oe&&Cn(x,le),Z}for(W=l(W);le<z.length;le++)Pe=C(W,x,le,z[le],B),Pe!==null&&(e&&(ye=Pe.alternate,ye!==null&&W.delete(ye.key===null?le:ye.key)),k=r(Pe,k,le),me===null?Z=Pe:me.sibling=Pe,me=Pe);return e&&W.forEach(function(bl){return t(x,bl)}),oe&&Cn(x,le),Z}function J(x,k,z,B){if(z==null)throw Error(c(151));for(var Z=null,me=null,W=k,le=k=0,Pe=null,ye=z.next();W!==null&&!ye.done;le++,ye=z.next()){W.index>le?(Pe=W,W=null):Pe=W.sibling;var bl=T(x,W,ye.value,B);if(bl===null){W===null&&(W=Pe);break}e&&W&&bl.alternate===null&&t(x,W),k=r(bl,k,le),me===null?Z=bl:me.sibling=bl,me=bl,W=Pe}if(ye.done)return n(x,W),oe&&Cn(x,le),Z;if(W===null){for(;!ye.done;le++,ye=z.next())ye=D(x,ye.value,B),ye!==null&&(k=r(ye,k,le),me===null?Z=ye:me.sibling=ye,me=ye);return oe&&Cn(x,le),Z}for(W=l(W);!ye.done;le++,ye=z.next())ye=C(W,x,le,ye.value,B),ye!==null&&(e&&(Pe=ye.alternate,Pe!==null&&W.delete(Pe.key===null?le:Pe.key)),k=r(ye,k,le),me===null?Z=ye:me.sibling=ye,me=ye);return e&&W.forEach(function(lv){return t(x,lv)}),oe&&Cn(x,le),Z}function ce(x,k,z,B){if(typeof z=="object"&&z!==null&&z.type===_e&&z.key===null&&z.props.ref===void 0&&(z=z.props.children),typeof z=="object"&&z!==null){switch(z.$$typeof){case ee:e:{for(var Z=z.key;k!==null;){if(k.key===Z){if(Z=z.type,Z===_e){if(k.tag===7){n(x,k.sibling),B=s(k,z.props.children),Pn(B,z),B.return=x,x=B;break e}}else if(k.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===be&&ql(Z)===k.type){n(x,k.sibling),B=s(k,z.props),Pn(B,z),B.return=x,x=B;break e}n(x,k);break}else t(x,k);k=k.sibling}z.type===_e?(B=zl(z.props.children,x.mode,B,z.key),Pn(B,z),B.return=x,x=B):(B=Gs(z.type,z.key,z.props,null,x.mode,B),Pn(B,z),B.return=x,x=B)}return d(x);case re:e:{for(Z=z.key;k!==null;){if(k.key===Z)if(k.tag===4&&k.stateNode.containerInfo===z.containerInfo&&k.stateNode.implementation===z.implementation){n(x,k.sibling),B=s(k,z.children||[]),B.return=x,x=B;break e}else{n(x,k);break}else t(x,k);k=k.sibling}B=ir(z,x.mode,B),B.return=x,x=B}return d(x);case be:return z=ql(z),ce(x,k,z,B)}if(ke(z))return V(x,k,z,B);if(P(z)){if(Z=P(z),typeof Z!="function")throw Error(c(150));return z=Z.call(z),J(x,k,z,B)}if(typeof z.then=="function")return ce(x,k,Ws(z),B);if(z.$$typeof===Ge)return ce(x,k,Xs(x,z),B);Fs(x,z)}return typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint"?(z=""+z,k!==null&&k.tag===6?(n(x,k.sibling),B=s(k,z),B.return=x,x=B):(n(x,k),B=ar(z,x.mode,B),B.return=x,x=B),d(x)):n(x,k)}return function(x,k,z,B){try{ki=0;var Z=ce(x,k,z,B);return va=null,Z}catch(W){if(W===ba||W===Js)throw W;var me=kt(29,W,null,x.mode);return me.lanes=B,me.return=x,me}finally{}}}var Ul=Nd(!0),_d=Nd(!1),el=!1;function gr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pr(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function tl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function nl(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(we&2)!==0){var s=l.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),l.pending=t,t=Hs(e),sd(e,null,n),t}return Us(e,l,t,n),Hs(e)}function wi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,oh(e,n)}}function yr(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var s=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var d={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?s=r=d:r=r.next=d,n=n.next}while(n!==null);r===null?s=r=t:r=r.next=t}else s=r=t;n={baseState:l.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var br=!1;function Ti(){if(br){var e=ya;if(e!==null)throw e}}function xi(e,t,n,l){br=!1;var s=e.updateQueue;el=!1;var r=s.firstBaseUpdate,d=s.lastBaseUpdate,b=s.shared.pending;if(b!==null){s.shared.pending=null;var N=b,A=N.next;N.next=null,d===null?r=A:d.next=A,d=N;var j=e.alternate;j!==null&&(j=j.updateQueue,b=j.lastBaseUpdate,b!==d&&(b===null?j.firstBaseUpdate=A:b.next=A,j.lastBaseUpdate=N))}if(r!==null){var D=s.baseState;d=0,j=A=N=null,b=r;do{var T=b.lane&-536870913,C=T!==b.lane;if(C?(de&T)===T:(l&T)===T){T!==0&&T===Bl&&(br=!0),j!==null&&(j=j.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});e:{var V=e,J=b;T=t;var ce=n;switch(J.tag){case 1:if(V=J.payload,typeof V=="function"){D=V.call(ce,D,T);break e}D=V;break e;case 3:V.flags=V.flags&-65537|128;case 0:if(V=J.payload,T=typeof V=="function"?V.call(ce,D,T):V,T==null)break e;D=H({},D,T);break e;case 2:el=!0}}T=b.callback,T!==null&&(e.flags|=64,C&&(e.flags|=8192),C=s.callbacks,C===null?s.callbacks=[T]:C.push(T))}else C={lane:T,tag:b.tag,payload:b.payload,callback:b.callback,next:null},j===null?(A=j=C,N=D):j=j.next=C,d|=T;if(b=b.next,b===null){if(b=s.shared.pending,b===null)break;C=b,b=C.next,C.next=null,s.lastBaseUpdate=C,s.shared.pending=null}}while(!0);j===null&&(N=D),s.baseState=N,s.firstBaseUpdate=A,s.lastBaseUpdate=j,r===null&&(s.shared.lanes=0),rl|=d,e.lanes=d,e.memoizedState=D}}function kd(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function wd(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)kd(n[e],t)}var ll=cn(null),Ps=cn(0);function Td(e,t){e=Ln,De(Ps,e),De(ll,t),Ln=e|t.baseLanes}function vr(){De(Ps,Ln),De(ll,ll.current)}function Sr(){Ln=Ps.current,st(ll),st(Ps)}var rt=cn(null),mt=null;function al(e){var t=e.alternate;De(ot,ot.current&1),De(rt,e),mt===null&&(t===null||ll.current!==null||t.memoizedState!==null)&&(mt=e)}function Er(e){De(ot,ot.current),De(rt,e),mt===null&&(mt=e)}function xd(e){e.tag===22?(De(ot,ot.current),De(rt,e),mt===null&&(mt=e)):il()}function il(){De(ot,ot.current),De(rt,rt.current)}function Rt(e){st(rt),mt===e&&(mt=null),st(ot)}var ot=cn(0);function Ai(e,t){De(rt,rt.current),De(ot,t)}function Nr(e){st(ot),st(rt),mt===e&&(mt=null)}function eu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Qo(n)||$o(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Rn=0,ue=null,Me=null,We=null,tu=!1,Sa=!1,Hl=!1,nu=0,Oi=0,Ea=null,kb=0;function Ve(){throw Error(c(321))}function _r(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mt(e[n],t[n]))return!1;return!0}function kr(e,t,n,l,s,r){return Rn=r,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,I.H=e===null||e.memoizedState===null?om:fm,Hl=!1,r=n(l,s),Hl=!1,Sa&&(r=Od(t,n,l,s)),Ad(e),r}function Ad(e){I.H=ru;var t=Me!==null&&Me.next!==null;if(Rn=0,We=Me=ue=null,tu=!1,Oi=0,Ea=null,t)throw Error(c(300));e===null||Fe||(e=e.dependencies,e!==null&&$s(e)&&(Fe=!0))}function Od(e,t,n,l){ue=e;var s=0;do{if(Sa&&(Ea=null),Oi=0,Sa=!1,25<=s)throw Error(c(301));if(s+=1,We=Me=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}I.H=jb,r=t(n,l)}while(Sa);return r}function wb(){var e=I.H,t=e.useState()[0];return t=typeof t.then=="function"?zi(t):t,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(ue.flags|=1024),t}function wr(){var e=nu!==0;return nu=0,e}function Tr(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function xr(e){if(tu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}tu=!1}Rn=0,We=Me=ue=null,Sa=!1,Oi=nu=0,Ea=null}function yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return We===null?ue.memoizedState=We=e:We=We.next=e,We}function $e(){if(Me===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=We===null?ue.memoizedState:We.next;if(t!==null)We=t,Me=e;else{if(e===null)throw ue.alternate===null?Error(c(467)):Error(c(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},We===null?ue.memoizedState=We=e:We=We.next=e}return We}function lu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zi(e){var t=Oi;return Oi+=1,Ea===null&&(Ea=[]),e=vd(Ea,e,t),t=ue,(We===null?t.memoizedState:We.next)===null&&(t=t.alternate,I.H=t===null||t.memoizedState===null?om:fm),e}function au(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return zi(e);if(e.$$typeof===G)return;if(e.$$typeof===Ge)return ct(e)}throw Error(c(438,String(e)))}function Ar(e){var t=null,n=ue.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=ue.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=lu(),ue.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=_l;return t.index++,n}function Bn(e,t){return typeof t=="function"?t(e):t}function iu(e){var t=$e();return Or(t,Me,e)}function Or(e,t,n){var l=e.queue;if(l===null)throw Error(c(311));l.lastRenderedReducer=n;var s=e.baseQueue,r=l.pending;if(r!==null){if(s!==null){var d=s.next;s.next=r.next,r.next=d}t.baseQueue=s=r,l.pending=null}if(r=e.baseState,s===null)e.memoizedState=r;else{t=s.next;var b=d=null,N=null,A=t,j=!1;do{var D=A.lane&-536870913;if(D!==A.lane?(de&D)===D:(Rn&D)===D){var T=A.revertLane;if(T===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null}),D===Bl&&(j=!0);else if((Rn&T)===T){A=A.next,T===Bl&&(j=!0);continue}else D={lane:0,revertLane:A.revertLane,gesture:null,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},N===null?(b=N=D,d=r):N=N.next=D,ue.lanes|=T,rl|=T;D=A.action,Hl&&n(r,D),r=A.hasEagerState?A.eagerState:n(r,D)}else T={lane:D,revertLane:A.revertLane,gesture:A.gesture,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},N===null?(b=N=T,d=r):N=N.next=T,ue.lanes|=D,rl|=D;A=A.next}while(A!==null&&A!==t);if(N===null?d=r:N.next=b,!Mt(r,e.memoizedState)&&(Fe=!0,j&&(n=ya,n!==null)))throw n;e.memoizedState=r,e.baseState=d,e.baseQueue=N,l.lastRenderedState=r}return s===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function zr(e){var t=$e(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var l=n.dispatch,s=n.pending,r=t.memoizedState;if(s!==null){n.pending=null;var d=s=s.next;do r=e(r,d.action),d=d.next;while(d!==s);Mt(r,t.memoizedState)||(Fe=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,l]}function zd(e,t,n){var l=ue,s=$e(),r=oe;if(r){if(n===void 0)throw Error(c(407));n=n()}else n=t();var d=!Mt((Me||s).memoizedState,n);if(d&&(s.memoizedState=n,Fe=!0),s=s.queue,Mr(Md.bind(null,l,s,e),[e]),e=s.getSnapshot!==t||d||We!==null&&(We.memoizedState.tag&1)!==0,Na(e?9:8,{destroy:void 0},jd.bind(null,l,s,n,t),null),e){if(l.flags|=2048,Re===null)throw Error(c(349));r||(Rn&127)!==0||Cd(l,t,n)}return n}function Cd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ue.updateQueue,t===null?(t=lu(),ue.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function jd(e,t,n,l){t.value=n,t.getSnapshot=l,Rd(t)&&Bd(e)}function Md(e,t,n){return n(function(){Rd(t)&&Bd(e)})}function Rd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mt(e,n)}catch{return!0}}function Bd(e){var t=Ol(e,2);t!==null&&At(t,e,2)}function Cr(e){var t=yt();if(typeof e=="function"){var n=e;if(e=n(),Hl){$n(!0);try{n()}finally{$n(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bn,lastRenderedState:e},t}function Dd(e,t,n,l){return e.baseState=n,Or(e,Me,typeof l=="function"?l:Bn)}function Tb(e,t,n,l,s){if(cu(e))throw Error(c(485));if(e=t.action,e!==null){var r={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(d){r.listeners.push(d)}};I.T!==null?n(!0):r.isTransition=!1,l(r),n=t.pending,n===null?(r.next=t.pending=r,qd(t,r)):(r.next=n.next,t.pending=n.next=r)}}function qd(e,t){var n=t.action,l=t.payload,s=e.state;if(t.isTransition){var r=I.T,d={};d.types=r!==null?r.types:null,I.T=d;try{var b=n(s,l),N=I.S;N!==null&&N(d,b),Ld(e,t,b)}catch(A){jr(e,t,A)}finally{r!==null&&d.types!==null&&(r.types=d.types),I.T=r}}else try{r=n(s,l),Ld(e,t,r)}catch(A){jr(e,t,A)}}function Ld(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){Ud(e,t,l)},function(l){return jr(e,t,l)}):Ud(e,t,n)}function Ud(e,t,n){t.status="fulfilled",t.value=n,Hd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,qd(e,n)))}function jr(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,Hd(t),t=t.next;while(t!==l)}e.action=null}function Hd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Gd(e,t){return t}function Yd(e,t){if(oe){var n=Re.formState;if(n!==null){e:{var l=ue;if(oe){if(qe){t:{for(var s=qe,r=Qt;s.nodeType!==8;){if(!r){s=null;break t}if(s=Xt(s.nextSibling),s===null){s=null;break t}}r=s.data,s=r==="F!"||r==="F"?s:null}if(s){qe=Xt(s.nextSibling),l=s.data==="F!";break e}}Wn(l)}l=!1}l&&(t=n[0])}}return n=yt(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gd,lastRenderedState:t},n.queue=l,n=um.bind(null,ue,l),l.dispatch=n,l=Cr(!1),r=Lr.bind(null,ue,!1,l.queue),l=yt(),s={state:t,dispatch:null,action:e,pending:null},l.queue=s,n=Tb.bind(null,ue,s,r,n),s.dispatch=n,l.memoizedState=e,[t,n,!1]}function Kd(e){var t=$e();return Vd(t,Me,e)}function Vd(e,t,n){if(t=Or(e,t,Gd)[0],e=iu(Bn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=zi(t)}catch(d){throw d===ba?Js:d}else l=t;t=$e();var s=t.queue,r=s.dispatch;return n!==t.memoizedState&&(ue.flags|=2048,Na(9,{destroy:void 0},xb.bind(null,s,n),null)),[l,r,e]}function xb(e,t){e.action=t}function Qd(e){var t=$e(),n=Me;if(n!==null)return Vd(t,n,e);$e(),t=t.memoizedState,n=$e();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function Na(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=ue.updateQueue,t===null&&(t=lu(),ue.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function $d(){return $e().memoizedState}function su(e,t,n,l){var s=yt();ue.flags|=e,s.memoizedState=Na(1|t,{destroy:void 0},n,l===void 0?null:l)}function uu(e,t,n,l){var s=$e();l=l===void 0?null:l;var r=s.memoizedState.inst;Me!==null&&l!==null&&_r(l,Me.memoizedState.deps)?s.memoizedState=Na(t,r,n,l):(ue.flags|=e,s.memoizedState=Na(1|t,r,n,l))}function Xd(e,t){su(8390656,8,e,t)}function Mr(e,t){uu(2048,8,e,t)}function Ab(e){ue.flags|=4;var t=ue.updateQueue;if(t===null)t=lu(),ue.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Zd(e){var t=$e().memoizedState;return Ab({ref:t,nextImpl:e}),function(){if((we&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function Jd(e,t){return uu(4,2,e,t)}function Id(e,t){return uu(4,4,e,t)}function Wd(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Fd(e,t,n){n=n!=null?n.concat([e]):null,uu(4,4,Wd.bind(null,t,e),n)}function Rr(){}function Pd(e,t){var n=$e();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&_r(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function em(e,t){var n=$e();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&_r(t,l[1]))return l[0];if(l=e(),Hl){$n(!0);try{e()}finally{$n(!1)}}return n.memoizedState=[l,t],l}function Br(e,t,n){return n===void 0||(Rn&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=og(),ue.lanes|=e,rl|=e,n)}function tm(e,t,n,l){return Mt(n,t)?n:ll.current!==null?(e=Br(e,n,l),Mt(e,t)||(Fe=!0),e):(Rn&106)===0||(Rn&1073741824)!==0&&(de&261930)===0?(Fe=!0,e.memoizedState=n):(e=og(),ue.lanes|=e,rl|=e,t)}function nm(e,t,n,l,s){var r=ae.p;ae.p=r!==0&&8>r?r:8;var d=I.T,b={};b.types=d!==null?d.types:null,I.T=b,Lr(e,!1,t,n);try{var N=s(),A=I.S;if(A!==null&&A(b,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var j=_b(N,l);Ci(e,t,j,Lt(e))}else Ci(e,t,l,Lt(e))}catch(D){Ci(e,t,{then:function(){},status:"rejected",reason:D},Lt())}finally{ae.p=r,d!==null&&b.types!==null&&(d.types=b.types),I.T=d}}function Ob(){}function Dr(e,t,n,l){if(e.tag!==5)throw Error(c(476));var s=lm(e).queue;nm(e,s,t,kn,n===null?Ob:function(){return am(e),n(l)})}function lm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:kn,baseState:kn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bn,lastRenderedState:kn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function am(e){var t=lm(e);t.next===null&&(t=e.alternate.memoizedState),Ci(e,t.next.queue,{},Lt())}function qr(){return ct(Ga)}function im(){return $e().memoizedState}function sm(){return $e().memoizedState}function zb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Lt();e=tl(n);var l=nl(t,e,n);l!==null&&(At(l,t,n),wi(l,t,n)),t={cache:fr()},e.payload=t;return}t=t.return}}function Cb(e,t,n){var l=Lt();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},cu(e)?cm(t,n):(n=nr(e,t,n,l),n!==null&&(At(n,e,l),rm(n,t,l)))}function um(e,t,n){var l=Lt();Ci(e,t,n,l)}function Ci(e,t,n,l){var s={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(cu(e))cm(t,s);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var d=t.lastRenderedState,b=r(d,n);if(s.hasEagerState=!0,s.eagerState=b,Mt(b,d))return Us(e,t,s,0),Re===null&&Ls(),!1}catch{}finally{}if(n=nr(e,t,s,l),n!==null)return At(n,e,l),rm(n,t,l),!0}return!1}function Lr(e,t,n,l){if(l={lane:2,revertLane:Oo(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},cu(e)){if(t)throw Error(c(479))}else t=nr(e,n,l,2),t!==null&&At(t,e,2)}function cu(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function cm(e,t){Sa=tu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function rm(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,oh(e,n)}}var ru={readContext:ct,use:au,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useLayoutEffect:Ve,useInsertionEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useSyncExternalStore:Ve,useId:Ve,useHostTransitionStatus:Ve,useFormState:Ve,useActionState:Ve,useOptimistic:Ve,useMemoCache:Ve,useCacheRefresh:Ve,useEffectEvent:Ve},om={readContext:ct,use:au,useCallback:function(e,t){return yt().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:Xd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,su(4194308,4,Wd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return su(4194308,4,e,t)},useInsertionEffect:function(e,t){su(4,2,e,t)},useMemo:function(e,t){var n=yt();t=t===void 0?null:t;var l=e();if(Hl){$n(!0);try{e()}finally{$n(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=yt();if(n!==void 0){var s=n(t);if(Hl){$n(!0);try{n(t)}finally{$n(!1)}}}else s=t;return l.memoizedState=l.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},l.queue=e,e=e.dispatch=Cb.bind(null,ue,e),[l.memoizedState,e]},useRef:function(e){var t=yt();return e={current:e},t.memoizedState=e},useState:function(e){e=Cr(e);var t=e.queue,n=um.bind(null,ue,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Rr,useDeferredValue:function(e,t){var n=yt();return Br(n,e,t)},useTransition:function(){var e=Cr(!1);return e=nm.bind(null,ue,e.queue,!0,!1),yt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=ue,s=yt();if(oe){if(n===void 0)throw Error(c(407));n=n()}else{if(n=t(),Re===null)throw Error(c(349));(de&127)!==0||Cd(l,t,n)}s.memoizedState=n;var r={value:n,getSnapshot:t};return s.queue=r,Xd(Md.bind(null,l,r,e),[e]),l.flags|=2048,Na(9,{destroy:void 0},jd.bind(null,l,r,n,t),null),n},useId:function(){var e=yt(),t=Re.identifierPrefix;if(oe){var n=hn,l=fn;n=(l&~(1<<32-Ct(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=nu++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=kb++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:qr,useFormState:Yd,useActionState:Yd,useOptimistic:function(e){var t=yt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Lr.bind(null,ue,!0,n),n.dispatch=t,[e,t]},useMemoCache:Ar,useCacheRefresh:function(){return yt().memoizedState=zb.bind(null,ue)},useEffectEvent:function(e){var t=yt(),n={impl:e};return t.memoizedState=n,function(){if((we&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}},fm={readContext:ct,use:au,useCallback:Pd,useContext:ct,useEffect:Mr,useImperativeHandle:Fd,useInsertionEffect:Jd,useLayoutEffect:Id,useMemo:em,useReducer:iu,useRef:$d,useState:function(){return iu(Bn)},useDebugValue:Rr,useDeferredValue:function(e,t){var n=$e();return tm(n,Me.memoizedState,e,t)},useTransition:function(){var e=iu(Bn)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:zi(e),t]},useSyncExternalStore:zd,useId:im,useHostTransitionStatus:qr,useFormState:Kd,useActionState:Kd,useOptimistic:function(e,t){var n=$e();return Dd(n,Me,e,t)},useMemoCache:Ar,useCacheRefresh:sm,useEffectEvent:Zd},jb={readContext:ct,use:au,useCallback:Pd,useContext:ct,useEffect:Mr,useImperativeHandle:Fd,useInsertionEffect:Jd,useLayoutEffect:Id,useMemo:em,useReducer:zr,useRef:$d,useState:function(){return zr(Bn)},useDebugValue:Rr,useDeferredValue:function(e,t){var n=$e();return Me===null?Br(n,e,t):tm(n,Me.memoizedState,e,t)},useTransition:function(){var e=zr(Bn)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:zi(e),t]},useSyncExternalStore:zd,useId:im,useHostTransitionStatus:qr,useFormState:Qd,useActionState:Qd,useOptimistic:function(e,t){var n=$e();return Me!==null?Dd(n,Me,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Ar,useCacheRefresh:sm,useEffectEvent:Zd};function Ur(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:H({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hr={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=Lt(),s=tl(l);s.payload=t,n!=null&&(s.callback=n),t=nl(e,s,l),t!==null&&(At(t,e,l),wi(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=Lt(),s=tl(l);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=nl(e,s,l),t!==null&&(At(t,e,l),wi(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Lt(),l=tl(n);l.tag=2,t!=null&&(l.callback=t),t=nl(e,l,n),t!==null&&(At(t,e,n),wi(t,e,n))}};function hm(e,t,n,l,s,r,d){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,r,d):t.prototype&&t.prototype.isPureReactComponent?!yi(n,l)||!yi(s,r):!0}function dm(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&Hr.enqueueReplaceState(t,t.state,null)}function Gl(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=H({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function mm(e){qs(e)}function gm(e){console.error(e)}function pm(e){qs(e)}function ou(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function ym(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Gr(e,t,n){return n=tl(n),n.tag=3,n.payload={element:null},n.callback=function(){ou(e,t)},n}function bm(e){return e=tl(e),e.tag=3,e}function vm(e,t,n,l){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var r=l.value;e.payload=function(){return s(r)},e.callback=function(){ym(t,n,l)}}var d=n.stateNode;d!==null&&typeof d.componentDidCatch=="function"&&(e.callback=function(){ym(t,n,l),typeof s!="function"&&(ol===null?ol=new Set([this]):ol.add(this));var b=l.stack;this.componentDidCatch(l.value,{componentStack:b!==null?b:""})})}function Mb(e,t,n,l,s){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&Ml(t,n,s,!0),n=rt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return mt===null?Cu():n.alternate===null&&Qe===0&&(Qe=3),n.flags&=-257,n.flags|=65536,n.lanes=s,l===Is?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),To(e,l,s)),!1;case 22:return n.flags|=65536,l===Is?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),To(e,l,s)),!1}throw Error(c(435,n.tag))}return To(e,l,s),Cu(),!1}if(oe)return t=rt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,l!==ur&&(e=Error(c(422),{cause:l}),Si(Yt(e,n)))):(l!==ur&&(t=Error(c(423),{cause:l}),Si(Yt(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,l=Yt(l,n),s=Gr(e.stateNode,l,s),yr(e,s),Qe!==4&&(Qe=2)),!1;var r=Error(c(520),{cause:l});if(r=Yt(r,n),Ui===null?Ui=[r]:Ui.push(r),Qe!==4&&(Qe=2),t===null)return!0;l=Yt(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Gr(n.stateNode,l,e),yr(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(ol===null||!ol.has(r))))return n.flags|=65536,s&=-s,n.lanes|=s,s=bm(s),vm(s,e,n,l),yr(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Yr=Error(c(461)),Fe=!1;function tt(e,t,n,l){t.child=e===null?_d(t,null,n,l):Ul(t,e.child,n,l)}function Sm(e,t,n,l,s){n=n.render;var r=t.ref;if("ref"in l){var d={};for(var b in l)b!=="ref"&&(d[b]=l[b])}else d=l;return Rl(t),l=kr(e,t,n,d,r,s),b=wr(),e!==null&&!Fe?(Tr(e,t,s),Dn(e,t,s)):(oe&&b&&Ks(t),t.flags|=1,tt(e,t,l,s),t.child)}function Em(e,t,n,l,s){if(e===null){var r=n.type;return typeof r=="function"&&!lr(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Nm(e,t,r,l,s)):(e=Gs(n.type,null,l,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Ir(e,s)){var d=r.memoizedProps;if(n=n.compare,n=n!==null?n:yi,n(d,l)&&e.ref===t.ref)return Dn(e,t,s)}return t.flags|=1,e=zn(r,l),e.ref=t.ref,e.return=t,t.child=e}function Nm(e,t,n,l,s){if(e!==null){var r=e.memoizedProps;if(yi(r,l)&&e.ref===t.ref)if(Fe=!1,t.pendingProps=l=r,Ir(e,s))(e.flags&131072)!==0&&(Fe=!0);else return t.lanes=e.lanes,Dn(e,t,s)}return Kr(e,t,n,l,s)}function _m(e,t,n,l){var s=l.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(l=t.child=e.child,s=0;l!==null;)s=s|l.lanes|l.childLanes,l=l.sibling;l=s&~r}else l=0,t.child=null;return km(e,t,r,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Zs(t,r!==null?r.cachePool:null),r!==null?Td(t,r):vr(),xd(t);else return l=t.lanes=536870912,km(e,t,r!==null?r.baseLanes|n:n,n,l)}else r!==null?(Zs(t,r.cachePool),Td(t,r),il(),t.memoizedState=null):(e!==null&&Zs(t,null),vr(),il());return tt(e,t,s,n),t.child}function ji(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function km(e,t,n,l,s){var r=dr();return r=r===null?null:{parent:Ie._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&Zs(t,null),vr(),xd(t),e!==null&&Ml(e,t,l,!0),t.childLanes=s,null}function fu(e,t){return t=hu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function wm(e,t,n){return Ul(t,e.child,null,n),e=fu(t,t.pendingProps),e.flags|=2,Rt(t),t.memoizedState=null,e}function Rb(e,t,n){var l=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(oe){if(l.mode==="hidden")return e=fu(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ji(null,e);if(Er(t),(e=qe)?(e=Wg(e,Qt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Jn!==null?{id:fn,overflow:hn}:null,retryLane:536870912,hydrationErrors:null},n=cd(e),n.return=t,t.child=n,lt=t,qe=null)):e=null,e===null)throw Wn(t);return t.lanes=536870912,null}return fu(t,l)}var r=e.memoizedState;if(r!==null){var d=r.dehydrated;if(Er(t),s)if(t.flags&256)t.flags&=-257,t=wm(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(Fe||Ml(e,t,n,!1),s=(n&e.childLanes)!==0,Fe||s){if(ll.current===null){if(l=Re,l!==null&&(d=fh(l,n),d!==0&&d!==r.retryLane))throw r.retryLane=d,Ol(e,d),At(l,e,d),Yr;Cu()}t=wm(e,t,n)}else e=r.treeContext,qe=Xt(d.nextSibling),lt=t,oe=!0,In=null,Qt=!1,e!==null&&fd(t,e),t=fu(t,l),t.flags|=134221824;return t}return e=zn(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function _a(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(c(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Kr(e,t,n,l,s){return Rl(t),n=kr(e,t,n,l,void 0,s),l=wr(),e!==null&&!Fe?(Tr(e,t,s),Dn(e,t,s)):(oe&&l&&Ks(t),t.flags|=1,tt(e,t,n,s),t.child)}function Tm(e,t,n,l,s,r){return Rl(t),t.updateQueue=null,n=Od(t,l,n,s),Ad(e),l=wr(),e!==null&&!Fe?(Tr(e,t,r),Dn(e,t,r)):(oe&&l&&Ks(t),t.flags|=1,tt(e,t,n,r),t.child)}function xm(e,t,n,l,s){if(Rl(t),t.stateNode===null){var r=da,d=n.contextType;typeof d=="object"&&d!==null&&(r=ct(d)),r=new n(l,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Hr,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=l,r.state=t.memoizedState,r.refs={},gr(t),d=n.contextType,r.context=typeof d=="object"&&d!==null?ct(d):da,r.state=t.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(Ur(t,n,d,l),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(d=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),d!==r.state&&Hr.enqueueReplaceState(r,r.state,null),xi(t,l,r,s),Ti(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){r=t.stateNode;var b=t.memoizedProps,N=Gl(n,b);r.props=N;var A=r.context,j=n.contextType;d=da,typeof j=="object"&&j!==null&&(d=ct(j));var D=n.getDerivedStateFromProps;j=typeof D=="function"||typeof r.getSnapshotBeforeUpdate=="function",b=t.pendingProps!==b,j||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(b||A!==d)&&dm(t,r,l,d),el=!1;var T=t.memoizedState;r.state=T,xi(t,l,r,s),Ti(),A=t.memoizedState,b||T!==A||el?(typeof D=="function"&&(Ur(t,n,D,l),A=t.memoizedState),(N=el||hm(t,n,N,l,T,A,d))?(j||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=A),r.props=l,r.state=A,r.context=d,l=N):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{r=t.stateNode,pr(e,t),d=t.memoizedProps,j=Gl(n,d),r.props=j,D=t.pendingProps,T=r.context,A=n.contextType,N=da,typeof A=="object"&&A!==null&&(N=ct(A)),b=n.getDerivedStateFromProps,(A=typeof b=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(d!==D||T!==N)&&dm(t,r,l,N),el=!1,T=t.memoizedState,r.state=T,xi(t,l,r,s),Ti();var C=t.memoizedState;d!==D||T!==C||el||e!==null&&e.dependencies!==null&&$s(e.dependencies)?(typeof b=="function"&&(Ur(t,n,b,l),C=t.memoizedState),(j=el||hm(t,n,j,l,T,C,N)||e!==null&&e.dependencies!==null&&$s(e.dependencies))?(A||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(l,C,N),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(l,C,N)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||d===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=C),r.props=l,r.state=C,r.context=N,l=j):(typeof r.componentDidUpdate!="function"||d===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),l=!1)}return r=l,_a(e,t),l=(t.flags&128)!==0,r||l?(r=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&l?(t.child=Ul(t,e.child,null,s),t.child=Ul(t,null,n,s)):tt(e,t,n,s),t.memoizedState=r.state,e=t.child):e=Dn(e,t,s),e}function Am(e,t,n,l){return Cl(),t.flags|=256,tt(e,t,n,l),t.child}var Vr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qr(e){return{baseLanes:e,cachePool:yd()}}function $r(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=qt),e}function Om(e,t,n){var l=t.pendingProps,s=!1,r=(t.flags&128)!==0,d;if((d=r)||(d=e!==null&&e.memoizedState===null?!1:(ot.current&2)!==0),d&&(s=!0,t.flags&=-129),d=(t.flags&32)!==0,t.flags&=-33,e===null){if(oe){if(s?al(t):il(),(e=qe)?(e=Wg(e,Qt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Jn!==null?{id:fn,overflow:hn}:null,retryLane:536870912,hydrationErrors:null},n=cd(e),n.return=t,t.child=n,lt=t,qe=null)):e=null,e===null)throw Wn(t);return $o(e)?t.lanes=32:t.lanes=536870912,null}return r=l.children,l=l.fallback,s?(il(),s=t.mode,r=hu({mode:"hidden",children:r},s),l=zl(l,s,n,null),r.return=t,l.return=t,r.sibling=l,t.child=r,l=t.child,l.memoizedState=Qr(n),l.childLanes=$r(e,d,n),t.memoizedState=Vr,ji(null,l)):(al(t),Xr(t,r))}var b=e.memoizedState;if(b!==null){var N=b.dehydrated;if(N!==null)return Bb(e,t,r,d,l,N,b,n)}return s?(il(),s=l.fallback,r=t.mode,b=e.child,N=b.sibling,l=zn(b,{mode:"hidden",children:l.children}),l.subtreeFlags=b.subtreeFlags&1206910976,N!==null?s=zn(N,s):(s=zl(s,r,n,null),s.flags|=2),s.return=t,l.return=t,l.sibling=s,t.child=l,ji(null,l),l=t.child,s=e.child.memoizedState,s===null?s=Qr(n):(r=s.cachePool,r!==null?(b=Ie._currentValue,r=r.parent!==b?{parent:b,pool:b}:r):r=yd(),s={baseLanes:s.baseLanes|n,cachePool:r}),l.memoizedState=s,l.childLanes=$r(e,d,n),t.memoizedState=Vr,ji(e.child,l)):(al(t),n=e.child,e=n.sibling,n=zn(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(d=t.deletions,d===null?(t.deletions=[e],t.flags|=16):d.push(e)),t.child=n,t.memoizedState=null,n)}function Xr(e,t){return t=hu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function hu(e,t){return e=kt(22,e,null,t),e.lanes=0,e}function du(e,t,n){return Ul(t,e.child,null,n),e=Xr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Bb(e,t,n,l,s,r,d,b){if(n)return t.flags&256?(al(t),t.flags&=-257,du(e,t,b)):t.memoizedState!==null?(il(),t.child=e.child,t.flags|=128,null):(il(),r=s.fallback,d=t.mode,s=hu({mode:"visible",children:s.children},d),r=zl(r,d,b,null),r.flags|=2,s.return=t,r.return=t,s.sibling=r,t.child=s,Ul(t,e.child,null,b),s=t.child,s.memoizedState=Qr(b),s.childLanes=$r(e,l,b),t.memoizedState=Vr,ji(null,s));if(al(t),$o(r)){if(l=r.nextSibling&&r.nextSibling.dataset,l)var N=l.dgst;return l=N,l!==""&&(s=Error(c(419)),s.stack="",s.digest=l,Si({value:s,source:null,stack:null})),du(e,t,b)}if(Fe||Ml(e,t,b,!1),l=(b&e.childLanes)!==0,Fe||l){if(ll.current!==null)return du(e,t,b);if(l=Re,l!==null&&(s=fh(l,b),s!==0&&s!==d.retryLane))throw d.retryLane=s,Ol(e,s),At(l,e,s),Yr;return Qo(r)||Cu(),du(e,t,b)}return Qo(r)?(t.flags|=192,t.child=e.child,null):(e=d.treeContext,qe=Xt(r.nextSibling),lt=t,oe=!0,In=null,Qt=!1,e!==null&&fd(t,e),t=Xr(t,s.children),t.flags|=134221824,t)}function zm(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),Qs(e.return,t,n)}function Cm(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&eu(n)===null&&(t=e),e=e.sibling}return t}function mu(e,t,n,l,s,r){var d=e.memoizedState;d===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:s,treeForkCount:r}:(d.isBackwards=t,d.rendering=null,d.renderingStartTime=0,d.last=l,d.tail=n,d.tailMode=s,d.treeForkCount=r)}function Zr(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Jr(e,t,n){var l=t.pendingProps,s=l.revealOrder,r=l.tail;l=l.children;var d=ot.current;if(t.flags&128)return Ai(t,d),null;var b=(d&2)!==0;if(b?(d=d&1|2,t.flags|=128):d&=1,Ai(t,d),s==="backwards"&&e!==null?(Zr(e),tt(e,t,l,n),Zr(e)):tt(e,t,l,n),l=oe?vi:0,!b&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zm(e,n,t);else if(e.tag===19)zm(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=Cm(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Zr(t)),mu(t,!0,s,null,r,l);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&eu(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}mu(t,!0,n,null,r,l);break;case"together":mu(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=Cm(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),mu(t,!1,s,n,r,l)}return t.child}function jm(e,t,n){var l=t.pendingProps;return Fn(t,t.type,l.value),tt(e,t,l.children,n),t.child}function Dn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),rl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ml(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,n=zn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=zn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ir(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&$s(e)))}function Db(e,t,n){switch(t.tag){case 3:vs(t,t.stateNode.containerInfo),Fn(t,Ie,e.memoizedState.cache),Cl();break;case 27:case 5:_c(t);break;case 4:vs(t,t.stateNode.containerInfo);break;case 10:Fn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Er(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return al(t),t.flags|=128,null;l=Ml(e,t,n,!1);var s=t.child.childLanes;return l||(n&s)!==0?Om(e,t,n):(al(t),e=Dn(e,t,n),e!==null?e.sibling:null)}al(t);break;case 19:if(t.flags&128)return Jr(e,t,n);if(s=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(Ml(e,t,n,!1),l=(n&t.childLanes)!==0),s){if(l)return Jr(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ai(t,ot.current),l)break;return null;case 22:return t.lanes=0,_m(e,t,n,t.pendingProps);case 24:Fn(t,Ie,e.memoizedState.cache)}return Dn(e,t,n)}function Mm(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Fe=!0;else{if(!Ir(e,n)&&(t.flags&128)===0)return Fe=!1,Db(e,t,n);Fe=(e.flags&131072)!==0}else Fe=!1,oe&&(t.flags&1048576)!==0&&od(t,vi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=ql(t.elementType),t.type=e,typeof e=="function")lr(e)?(l=Gl(e,l),t.tag=1,t=xm(null,t,e,l,n)):(t.tag=0,t=Kr(null,t,e,l,n));else{if(e!=null){var s=e.$$typeof;if(s===Q){t.tag=11,t=Sm(null,t,e,l,n);break e}else if(s===Oe){t.tag=14,t=Em(null,t,e,l,n);break e}else if(s===Ge){t.tag=10,t.type=e,t=jm(null,t,n);break e}}throw t=Se(e)||e,Error(c(306,t,""))}}return t;case 0:return Kr(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,s=Gl(l,t.pendingProps),xm(e,t,l,s,n);case 3:e:{if(vs(t,t.stateNode.containerInfo),e===null)throw Error(c(387));l=t.pendingProps;var r=t.memoizedState;s=r.element,pr(e,t),xi(t,l,null,n);var d=t.memoizedState;if(l=d.cache,Fn(t,Ie,l),l!==r.cache&&or(t,[Ie],n,!0),Ti(),l=d.element,r.isDehydrated)if(r={element:l,isDehydrated:!1,cache:d.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Am(e,t,l,n);break e}else if(l!==s){s=Yt(Error(c(424)),t),Si(s),t=Am(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(qe=Xt(e.firstChild),lt=t,oe=!0,In=null,Qt=!0,n=_d(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Cl(),l===s){t=Dn(e,t,n);break e}tt(e,t,l,n)}t=t.child}return t;case 26:return _a(e,t),e===null?(n=ap(t.type,null,t.pendingProps,null))?t.memoizedState=n:oe||(t.stateNode=qg(t.type,t.pendingProps,Vn.current,t)):t.memoizedState=ap(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return _c(t),e===null&&oe&&(l=t.stateNode=ep(t.type,t.pendingProps,Vn.current),lt=t,Qt=!0,s=qe,dl(t.type)?(Xo=s,qe=Xt(l.firstChild)):qe=s),tt(e,t,t.pendingProps.children,n),_a(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&oe&&((s=l=qe)&&(l=z1(l,t.type,t.pendingProps,Qt),l!==null?(t.stateNode=l,lt=t,qe=Xt(l.firstChild),Qt=!1,s=!0):s=!1),s||Wn(t)),_c(t),s=t.type,r=t.pendingProps,d=e!==null?e.memoizedProps:null,l=r.children,Lo(s,r)?l=null:d!==null&&Lo(s,d)&&(t.flags|=32),t.memoizedState!==null&&(s=kr(e,t,wb,null,null,n),Ga._currentValue=s),_a(e,t),tt(e,t,l,n),t.child;case 6:return e===null&&oe&&((e=n=qe)&&(n=C1(n,t.pendingProps,Qt),n!==null?(t.stateNode=n,lt=t,qe=null,e=!0):e=!1),e||Wn(t)),null;case 13:return Om(e,t,n);case 4:return vs(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Ul(t,null,l,n):tt(e,t,l,n),t.child;case 11:return Sm(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,_a(e,t),tt(e,t,l,n),t.child;case 8:return tt(e,t,t.pendingProps.children,n),t.child;case 12:return tt(e,t,t.pendingProps.children,n),t.child;case 10:return jm(e,t,n);case 9:return s=t.type._context,l=t.pendingProps.children,Rl(t),s=ct(s),l=l(s),t.flags|=1,tt(e,t,l,n),t.child;case 14:return Em(e,t,t.type,t.pendingProps,n);case 15:return Nm(e,t,t.type,t.pendingProps,n);case 19:return Jr(e,t,n);case 31:return Rb(e,t,n);case 22:return _m(e,t,n,t.pendingProps);case 24:return Rl(t),l=ct(Ie),e===null?(s=dr(),s===null&&(s=Re,r=fr(),s.pooledCache=r,r.refCount++,r!==null&&(s.pooledCacheLanes|=n),s=r),t.memoizedState={parent:l,cache:s},gr(t),Fn(t,Ie,s)):((e.lanes&n)!==0&&(pr(e,t),xi(t,null,null,n),Ti()),s=e.memoizedState,r=t.memoizedState,s.parent!==l?(s={parent:l,cache:l},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Fn(t,Ie,l)):(l=r.cache,Fn(t,Ie,l),l!==s.cache&&or(t,[Ie],n,!0))),tt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:oe&&Ks(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:_a(e,t),tt(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function qn(e){e.flags|=4}function Wr(e,t,n,l,s){var r;if((r=(e.mode&32)!==0)&&(r=n===null?cp(t,l):cp(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(mg())e.flags|=8192;else throw Ll=Is,mr}else e.flags&=-16777217}function Rm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!rp(t))if(mg())e.flags|=8192;else throw Ll=Is,mr}function gu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ch():536870912,e.lanes|=t,Aa|=t)}function Mi(e,t){if(!oe)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Le(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,l|=s.subtreeFlags&1206910976,l|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,l|=s.subtreeFlags,l|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function qb(e,t,n){var l=t.pendingProps;switch(sr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Le(t),null;case 1:return Le(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Mn(Ie),ea(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(pa(t)?qn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,cr())),Le(t),null;case 26:var s=t.type,r=t.memoizedState;return e===null?(qn(t),r!==null?(Le(t),Rm(t,r)):(Le(t),Wr(t,s,null,l,n))):r?r!==e.memoizedState?(qn(t),Le(t),Rm(t,r)):(Le(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&qn(t),Le(t),Wr(t,s,e,l,n)),null;case 27:if(Ss(t),n=Vn.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&qn(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return Le(t),t.subtreeFlags&=-33554433,null}e=rn.current,pa(t)?hd(t):(e=ep(s,l,n),t.stateNode=e,qn(t))}return Le(t),t.subtreeFlags&=-33554433,null;case 5:if(Ss(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&qn(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return Le(t),t.subtreeFlags&=-33554433,null}if(r=rn.current,pa(t))hd(t);else{var d=Vi(Vn.current);switch(r){case 1:r=d.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:r=d.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":r=d.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":r=d.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":r=d.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof l.is=="string"?d.createElement("select",{is:l.is}):d.createElement("select"),l.multiple?r.multiple=!0:l.size&&(r.size=l.size);break;default:r=typeof l.is=="string"?d.createElement(s,{is:l.is}):d.createElement(s)}}r[ut]=t,r[_t]=l;e:for(d=t.child;d!==null;){if(d.tag===5||d.tag===6)r.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;d=d.return}d.sibling.return=d.return,d=d.sibling}t.stateNode=r;e:switch(ht(r,s,l),s){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&qn(t)}}return Le(t),t.subtreeFlags&=-33554433,Wr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&qn(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(c(166));if(e=Vn.current,pa(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,s=lt,s!==null)switch(s.tag){case 27:case 5:l=s.memoizedProps}e[ut]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||Mg(e.nodeValue,n)),e||Wn(t,!0)}else e=Vi(e).createTextNode(l),e[ut]=t,t.stateNode=e}return Le(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=pa(t),n!==null){if(e===null){if(!l)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[ut]=t}else Cl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),e=!1}else n=cr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Rt(t),t):(Rt(t),null);if((t.flags&128)!==0)throw Error(c(558))}return Le(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=pa(t),l!==null&&l.dehydrated!==null){if(e===null){if(!s)throw Error(c(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(c(317));s[ut]=t}else Cl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),s=!1}else s=cr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(Rt(t),t):(Rt(t),null)}return Rt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,s=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(s=l.alternate.memoizedState.cachePool.pool),r=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(r=l.memoizedState.cachePool.pool),r!==s&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),gu(t,t.updateQueue),Le(t),null);case 4:return ea(),e===null&&Mo(t.stateNode.containerInfo),t.flags|=67108864,Le(t),null;case 10:return Mn(t.type),Le(t),null;case 19:if(Nr(t),l=t.memoizedState,l===null)return Le(t),null;if(s=(t.flags&128)!==0,r=l.rendering,r===null)if(s)Mi(l,!1);else{if(Qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=eu(e),r!==null){for(t.flags|=128,Mi(l,!1),e=r.updateQueue,t.updateQueue=e,gu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ud(n,e),n=n.sibling;return Ai(t,ot.current&1|2),oe&&Cn(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&Ot()>xu&&(t.flags|=128,s=!0,Mi(l,!1),t.lanes=4194304)}else{if(!s)if(e=eu(r),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,gu(t,e),Mi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!r.alternate&&!oe)return Le(t),null}else 2*Ot()-l.renderingStartTime>xu&&n!==536870912&&(t.flags|=128,s=!0,Mi(l,!1),t.lanes=4194304);l.isBackwards?(r.sibling=t.child,t.child=r):(e=l.last,e!==null?e.sibling=r:t.child=r,l.last=r)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Ot(),e.sibling=null,r=ot.current,r=s?r&1|2:r&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||oe?Ai(t,r):(n=r,De(rt,t),De(ot,n),mt===null&&(mt=t)),oe&&Cn(t,l.treeForkCount),e}return Le(t),null;case 22:case 23:return Rt(t),Sr(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Le(t),t.subtreeFlags&6&&(t.flags|=8192)):Le(t),n=t.updateQueue,n!==null&&gu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&st(Dl),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Mn(Ie),Le(t),null;case 25:return null;case 30:return t.flags|=33554432,Le(t),null}throw Error(c(156,t.tag))}function Lb(e,t){switch(sr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Mn(Ie),ea(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ss(t),null;case 31:if(t.memoizedState!==null){if(Rt(t),t.alternate===null)throw Error(c(340));Cl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Rt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));Cl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Nr(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ea(),null;case 10:return Mn(t.type),null;case 22:case 23:return Rt(t),Sr(),e!==null&&st(Dl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Mn(Ie),null;case 25:return null;default:return null}}function Bm(e,t){switch(sr(t),t.tag){case 3:Mn(Ie),ea();break;case 26:case 27:case 5:Ss(t);break;case 4:ea();break;case 31:t.memoizedState!==null&&Rt(t);break;case 13:Rt(t);break;case 19:Nr(t);break;case 10:Mn(t.type);break;case 22:case 23:Rt(t),Sr(),e!==null&&st(Dl);break;case 24:Mn(Ie)}}function Ri(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var s=l.next;n=s;do{if((n.tag&e)===e){l=void 0;var r=n.create,d=n.inst;l=r(),d.destroy=l}n=n.next}while(n!==s)}}catch(b){Ce(t,t.return,b)}}function sl(e,t,n){try{var l=t.updateQueue,s=l!==null?l.lastEffect:null;if(s!==null){var r=s.next;l=r;do{if((l.tag&e)===e){var d=l.inst,b=d.destroy;if(b!==void 0){d.destroy=void 0,s=t;var N=n,A=b;try{A()}catch(j){Ce(s,N,j)}}}l=l.next}while(l!==r)}}catch(j){Ce(t,t.return,j)}}function Dm(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{wd(t,n)}catch(l){Ce(e,e.return,l)}}}function qm(e,t,n){n.props=Gl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){Ce(e,t,l)}}function dn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var s=e.stateNode,r=An(e.memoizedProps,s);(s.ref===null||s.ref.name!==r)&&(s.ref=Vg(r)),l=s.ref;break;case 7:if(e.stateNode===null){var d=new Ut(e);v(e.child,!1,A1,d,void 0,void 0),e.stateNode=d}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(b){Ce(e,t,b)}}function ft(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(s){Ce(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Ce(e,t,s)}else n.current=null}function pu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Ig(e.stateNode,t[n])}function Lm(e){for(var t=e.return;t!==null&&(Pr(t)&&Ig(e.stateNode,t.stateNode),!Fr(t));)t=t.return}function Bi(e){for(var t=e.return;t!==null&&(Pr(t)&&O1(e.stateNode,t.stateNode),!Fr(t));)t=t.return}function Fr(e){return e.tag===5||e.tag===3||e.tag===27}function Pr(e){return e&&e.tag===7&&e.stateNode!==null}function eo(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(s){Ce(e,e.return,s)}}function to(e,t,n){try{var l=e.stateNode;o1(l,e.type,n,t),l[_t]=t}catch(s){Ce(e,e.return,s)}}function Um(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&dl(e.type)||e.tag===4}function no(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Um(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&dl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function lo(e,t,n,l){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=on)),pu(e,l),Ee=!0;else if(s!==4&&(s===27&&(pu(e,l),l=null,dl(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(lo(e,t,n,l),e=e.sibling;e!==null;)lo(e,t,n,l),e=e.sibling}function yu(e,t,n,l){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),pu(e,l),Ee=!0;else if(s!==4&&(s===27&&(pu(e,l),l=null,dl(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(yu(e,t,n,l),e=e.sibling;e!==null;)yu(e,t,n,l),e=e.sibling}function Hm(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);ht(t,l,n),t[ut]=e,t[_t]=n}catch(r){Ce(e,e.return,r)}}var bu=!1,Bt=null;function Gm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(bu=!0)}var mn=null;function Ym(){var e=mn;return mn=null,e}var wt=0;function ka(e,t,n,l,s){return wt=0,Km(e.child,t,n,l,s)}function Km(e,t,n,l,s){for(var r=!1;e!==null;){if(e.tag===5){var d=e.stateNode;if(l!==null){var b=Go(d);l.push(b),b.view&&(r=!0)}else r||Go(d).view&&(r=!0);bu=!0,Yg(d,wt===0?t:t+"_"+wt,n),wt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||Km(e.child,t,n,l,s)&&(r=!0));e=e.sibling}return r}function gn(e,t){for(;e!==null;)e.tag===5?Kg(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||gn(e.child,t)),e=e.sibling}function vu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(vu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(c(544));var n=t.name;t=On(t.default,t.share),t!=="none"&&(ka(e,n,t,null,!1)||gn(e.child,!1))}e=e.sibling}}function ao(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,s=An(l,n),r=On(l.default,n.paired?l.share:l.enter);r!=="none"?ka(e,s,r,null,!1)?(vu(e),n.paired||t||ja(e,l.onEnter)):gn(e.child,!1):vu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ao(e,t),e=e.sibling;else vu(e)}function io(e){if(Bt!==null&&Bt.size!==0){var t=Bt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var s=t.get(l);if(s!==void 0){var r=On(n.default,n.share);if(r!=="none"&&(ka(e,l,r,null,!1)?(r=e.stateNode,s.paired=r,r.paired=s,ja(e,n.onShare)):gn(e.child,!1)),t.delete(l),t.size===0)break}}}io(e)}e=e.sibling}}}function so(e){if(e.tag===30){var t=e.memoizedProps,n=An(t,e.stateNode),l=Bt!==null?Bt.get(n):void 0,s=On(t.default,l!==void 0?t.share:t.exit);s!=="none"&&(ka(e,n,s,null,!1)?l!==void 0?(s=e.stateNode,l.paired=s,s.paired=l,Bt.delete(n),ja(e,t.onShare)):ja(e,t.onExit):gn(e.child,!1)),Bt!==null&&io(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)so(e),e=e.sibling;else Bt!==null&&io(e)}function Vm(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=An(t,e.stateNode);t=On(t.default,t.update),e.flags&=-5,t!=="none"&&ka(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Vm(e);e=e.sibling}}function uo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,gn(e.child,!1))}uo(e)}e=e.sibling}}function Su(e){if(e.tag===30)e.stateNode.paired=null,gn(e.child,!1),uo(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Su(e),e=e.sibling;else uo(e)}function Qm(e){for(e=e.child;e!==null;)e.tag===30?gn(e.child,!1):(e.subtreeFlags&33554432)!==0&&Qm(e),e=e.sibling}function co(e,t,n,l,s,r,d){for(var b=!1;t!==null;){if(t.tag===5){var N=t.stateNode;if(r!==null&&wt<r.length){var A=r[wt],j=Go(N);(A.view||j.view)&&(b=!0);var D;if(D=(e.flags&4)===0)if(j.clip)D=!0;else{D=A.rect;var T=j.rect;D=D.y!==T.y||D.x!==T.x||D.height!==T.height||D.width!==T.width}D&&(e.flags|=4),j.abs?j=!A.abs:(A=A.rect,j=j.rect,j=A.height!==j.height||A.width!==j.width),j&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Yg(N,wt===0?n:n+"_"+wt,s),b&&(e.flags&4)!==0||(mn===null&&(mn=[]),mn.push(N,wt===0?l:l+"_"+wt,t.memoizedProps)),wt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&d?e.flags|=t.flags&32:co(e,t.child,n,l,s,r,d)&&(b=!0));t=t.sibling}return b}function $m(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,s=An(n,l),r=On(n.default,n.update),d;d=e.memoizedState,e.memoizedState=null,l=e;var b=e.child;wt=0,s=co(l,b,s,s,r,d,!1),(e.flags&4)!==0&&s&&ja(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&$m(e);e=e.sibling}}var at=!1,Te=!1,pn=!1,ro=!1,Xm=typeof WeakSet=="function"?WeakSet:Set,it=null,yn=!1,Di=!1,Eu=!1,oo=!1;function Ub(e,t,n){if(e=e.containerInfo,Do=Ya,e=Wh(e),Ic(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var s=l.getSelection&&l.getSelection();if(s&&s.rangeCount!==0){l=s.anchorNode;var r=s.anchorOffset,d=s.focusNode;s=s.focusOffset;try{l.nodeType,d.nodeType}catch{l=null;break e}var b=0,N=-1,A=-1,j=0,D=0,T=e,C=null;t:for(;;){for(var V;T!==l||r!==0&&T.nodeType!==3||(N=b+r),T!==d||s!==0&&T.nodeType!==3||(A=b+s),T.nodeType===3&&(b+=T.nodeValue.length),(V=T.firstChild)!==null;)C=T,T=V;for(;;){if(T===e)break t;if(C===l&&++j===r&&(N=b),C===d&&++D===s&&(A=b),(V=T.nextSibling)!==null)break;T=C,C=T.parentNode}T=V}l=N===-1||A===-1?null:{start:N,end:A}}else l=null}l=l||{start:0,end:0}}else l=null;for(qo={focusedElem:e,selectionRange:l},Ya=!1,n=(n&335544064)===n,it=t,t=n?9270:1024;it!==null;){if(e=it,n&&(l=e.deletions,l!==null))for(r=0;r<l.length;r++)n&&so(l[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&Gm(e),Nu(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&so(l),Nu(n);continue}else if(l!==null&&l.memoizedState!==null){n&&Gm(e),Nu(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,it=l):(n&&Vm(e),Nu(n))}}Bt=null}function Nu(e){for(;it!==null;){var t=it,n=e,l=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&l!==null){n=void 0,s=l.memoizedProps,l=l.memoizedState;var r=t.stateNode;try{var d=Gl(t.type,s);n=r.getSnapshotBeforeUpdate(d,l),r.__reactInternalSnapshotBeforeUpdate=n}catch(b){Ce(t,t.return,b)}}break;case 3:if((s&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)Vo(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Vo(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=An(l.memoizedProps,l.stateNode),s=t.memoizedProps,s=On(s.default,s.update),s!=="none"&&ka(l,n,s,l.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(c(163))}if(l=t.sibling,l!==null){l.return=t.return,it=l;break}it=t.return}}function Zm(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:bn(e,n),l&4&&Ri(5,n);break;case 1:if(bn(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(d){Ce(n,n.return,d)}else{var s=Gl(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(d){Ce(n,n.return,d)}}l&64&&Dm(n),l&512&&dn(n,n.return);break;case 3:if(bn(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{wd(e,t)}catch(d){Ce(n,n.return,d)}}break;case 27:t===null&&l&4&&Hm(n);case 26:case 5:bn(e,n),t===null&&l&4&&eo(n),l&512&&dn(n,n.return);break;case 12:bn(e,n);break;case 31:bn(e,n),l&4&&Fm(e,n);break;case 13:bn(e,n),l&4&&Pm(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Wb.bind(null,n),j1(e,n))));break;case 22:if(l=n.memoizedState!==null||at,!l){var r=t!==null&&t.memoizedState!==null||Te;t=at,s=Te,at=l,(Te=r)&&!s?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),nn(e,n,l)):bn(e,n),at=t,Te=s}break;case 30:bn(e,n),l&512&&dn(n,n.return);break;case 7:l&512&&dn(n,n.return);default:bn(e,n)}}function fo(e,t){for(e=e.child;e!==null;)Jm(e,t),e=e.sibling}function Jm(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var s=e.stateNode,r=e.memoizedProps.style,d=r!=null&&r.hasOwnProperty("display")?r.display:null;s.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(N){Ce(e,e.return,N)}ho(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ee=!0}catch(N){Ce(e,e.return,N)}break;case 18:try{var b=e.stateNode;t?Gg(b,!0):Gg(e.stateNode,!1)}catch(N){Ce(e,e.return,N)}break;case 22:case 23:e.memoizedState===null&&fo(e,t);break;default:fo(e,t)}}function ho(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:Jm(n,l);break e;case 22:n.memoizedState===null&&ho(n,l);break e;default:ho(n,l)}}e=e.sibling}}function Im(e){var t=e.alternate;t!==null&&(e.alternate=null,Im(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xs(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ye=null,Tt=!1;function en(e,t,n){for(n=n.child;n!==null;)Wm(e,t,n),n=n.sibling}function Wm(e,t,n){if(zt&&typeof zt.onCommitFiberUnmount=="function")try{zt.onCommitFiberUnmount(ii,n)}catch{}switch(n.tag){case 26:Te||ft(n,t),en(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Te&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Te||ft(n,t),Bi(n);var l=Ye,s=Tt;dl(n.type)&&(Ye=n.stateNode,Tt=!1),en(e,t,n),tp(n.stateNode,n.type,n.memoizedProps),Ye=l,Tt=s;break;case 5:Te||ft(n,t),Bi(n);case 6:if(n.tag===6&&Bi(n),l=Ye,s=Tt,Ye=null,en(e,t,n),Ye=l,Tt=s,Ye!==null)if(Tt)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(n.stateNode),Ee=!0}catch(r){Ce(n,t,r)}else try{Ye.removeChild(n.stateNode),Ee=!0}catch(r){Ce(n,t,r)}break;case 18:Ye!==null&&(Tt?(e=Ye,Hg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ka(e)):Hg(Ye,n.stateNode));break;case 4:l=Ye,s=Tt,Ye=n.stateNode.containerInfo,Tt=!0,en(e,t,n),Ye=l,Tt=s;break;case 0:case 11:case 14:case 15:sl(2,n,t),Te||sl(4,n,t),en(e,t,n);break;case 1:Te||(ft(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&qm(n,t,l)),en(e,t,n);break;case 21:en(e,t,n);break;case 22:Te=(l=Te)||n.memoizedState!==null,en(e,t,n),Te=l;break;case 30:ft(n,t),en(e,t,n);break;case 7:Te||ft(n,t),en(e,t,n);break;default:en(e,t,n)}}function Fm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ka(e)}catch(n){Ce(t,t.return,n)}}}function Pm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ka(e)}catch(n){Ce(t,t.return,n)}}function Hb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Xm),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Xm),t;default:throw Error(c(435,e.tag))}}function _u(e,t){var n=Hb(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var s=Fb.bind(null,e,l);l.then(s,s)}})}function bt(e,t,n){var l=t.deletions;if(l!==null)for(var s=0;s<l.length;s++){var r=l[s],d=e,b=t,N=b;e:for(;N!==null;){switch(N.tag){case 27:if(dl(N.type)){Ye=N.stateNode,Tt=!1;break e}break;case 5:Ye=N.stateNode,Tt=!1;break e;case 3:case 4:Ye=N.stateNode.containerInfo,Tt=!0;break e}N=N.return}if(Ye===null)throw Error(c(160));Wm(d,b,r),Ye=null,Tt=!1,d=r.alternate,d!==null&&(d.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)eg(t,e,n),t=t.sibling}var tn=null;function eg(e,t,n){var l=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var r=0;r<l.length;r++){var d=l[r];d.ref.impl=d.nextImpl}bt(t,e,n),vt(e),s&4&&(sl(3,e,e.return),Ri(3,e),sl(5,e,e.return));break;case 1:bt(t,e,n),vt(e),s&512&&(Te||l===null||ft(l,l.return)),s&64&&at&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=tn,bt(t,e,n),vt(e),s&512&&(Te||l===null||ft(l,l.return)),s&4)if(s=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(at)e.stateNode=qg(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,s=r.ownerDocument||r;t:switch(t){case"title":l=s.getElementsByTagName("title")[0],(!l||l[ci]||l[ut]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=s.createElement(t),s.head.insertBefore(l,s.querySelector("head > title"))),ht(l,t,n),l[ut]=e,nt(l),t=l;break e;case"link":if(r=up("link","href",s).get(t+(n.href||""))){for(d=0;d<r.length;d++)if(l=r[d],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(d,1);break t}}l=s.createElement(t),ht(l,t,n),s.head.appendChild(l);break;case"meta":if(r=up("meta","content",s).get(t+(n.content||""))){for(d=0;d<r.length;d++)if(l=r[d],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(d,1);break t}}l=s.createElement(t),ht(l,t,n),s.head.appendChild(l);break;default:throw Error(c(468,t))}l[ut]=e,nt(l),t=l}e.stateNode=t}else at||Wo(r,e.type,e.stateNode);else e.stateNode=sp(r,n,e.memoizedProps);else s!==n?(s===null?(t=l.stateNode,t===null||Te||t.parentNode.removeChild(t)):s.count--,n===null?at||Wo(r,e.type,e.stateNode):sp(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&to(e,e.memoizedProps,l.memoizedProps);break;case 27:bt(t,e,n),vt(e),s&512&&(Te||l===null||ft(l,l.return)),l!==null&&s&4&&to(e,e.memoizedProps,l.memoizedProps);break;case 5:if(r=pn,pn=!1,bt(t,e,n),pn=r,vt(e),s&512&&(Te||l===null||ft(l,l.return)),e.flags&32){t=e.stateNode;try{sa(t,""),Ee=!0}catch(j){Ce(e,e.return,j)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,to(e,t,l!==null?l.memoizedProps:t)),s&1024&&(ro=!0);break;case 6:if(bt(t,e,n),vt(e),s&4){if(e.stateNode===null)throw Error(c(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Ee=!0}catch(j){Ce(e,e.return,j)}}break;case 3:if(Ee=!1,Lu=null,r=tn,tn=Qi(t.containerInfo),bt(t,e,n),tn=r,vt(e),s&4&&l!==null&&l.memoizedState.isDehydrated)try{Ka(t.containerInfo)}catch(j){Ce(e,e.return,j)}ro&&(ro=!1,tg(e)),Ee=!1;break;case 4:s=pn,pn=at,l=Eh(),r=tn,tn=Qi(e.stateNode.containerInfo),bt(t,e,n),vt(e),tn=r,Ee&&Di&&(Eu=!0),Ee=l,pn=s;break;case 12:bt(t,e,n),vt(e);break;case 31:bt(t,e,n),vt(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,_u(e,t)));break;case 13:bt(t,e,n),vt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Tu=Ot()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,_u(e,t)));break;case 22:r=e.memoizedState!==null,d=l!==null&&l.memoizedState!==null;var b=at,N=Te,A=pn;at=b||r,pn=A||r,Te=N||d,bt(t,e,n),Te=N,pn=A,at=b,vt(e),s&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||l===null||d||at||Te||(t=d||Te,n=at,l=Te,at=r||at,Te=t,ul(e,2),at=n,Te=l),!r&&pn||fo(e,r)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,_u(e,n))));break;case 19:bt(t,e,n),vt(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,_u(e,t)));break;case 30:s&512&&(Te||l===null||ft(l,l.return)),s=Eh(),r=Di,d=(n&335544064)===n,b=e.memoizedProps,Di=d&&On(b.default,b.update)!=="none",bt(t,e,n),vt(e),d&&l!==null&&Ee&&(e.flags|=4),Di=r,Ee=s;break;case 21:break;case 7:s&512&&(Te||l===null||ft(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:bt(t,e,n),vt(e)}}function vt(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(Um(l)){n=l;break}l=l.return}l=null;for(var s=e.return;s!==null;){if(Pr(s)){var r=s.stateNode;l===null?l=[r]:l.push(r)}if(Fr(s))break;s=s.return}var d=l;if(n==null)throw Error(c(160));switch(n.tag){case 27:var b=n.stateNode,N=no(e);yu(e,N,b,d);break;case 5:var A=n.stateNode;n.flags&32&&(sa(A,""),n.flags&=-33);var j=no(e);yu(e,j,A,d);break;case 3:case 4:var D=n.stateNode.containerInfo,T=no(e);lo(e,T,D,d);break;default:throw Error(c(161))}}catch(C){Ce(e,e.return,C)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function tg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;tg(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ya=!0,t.reset(),Ya=!1),e=e.sibling}}function wa(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ng(t,e),t=t.sibling;else $m(t)}function ng(e,t){var n=e.alternate;if(n===null)ao(e,!1);else switch(e.tag){case 3:if(oo=yn=!1,Ym(),wa(t,e),!yn&&!Eu){if(e=mn,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var s=e[l+1];Kg(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),oo=!0}mn=null;break;case 5:wa(t,e);break;case 4:l=yn,yn=!1,wa(t,e),yn&&(Eu=!0),yn=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?ao(e,!1):wa(t,e));break;case 30:l=yn,s=Ym(),yn=!1,wa(t,e),yn&&(e.flags|=4);var r=e.memoizedProps,d=e.stateNode;t=An(r,d),d=An(n.memoizedProps,d);var b=On(r.default,r.update);b==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,wt=0,t=co(e,n,t,d,b,r,!0),wt!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ja(e,e.memoizedProps.onUpdate),mn=s):s!==null&&(s.push.apply(s,mn),mn=s),yn=(e.flags&32)!==0?!0:l;break;default:wa(t,e)}}function bn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Zm(e,t.alternate,t),t=t.sibling}function ul(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:sl(4,n,n.return),ul(n,l);break;case 1:ft(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&qm(n,n.return,s),ul(n,l);break;case 27:(l&2)!==0&&tp(n.stateNode,n.type,n.memoizedProps);case 5:ft(n,n.return),n.tag!==5&&n.tag!==27||Bi(n),ul(n,l);break;case 6:Bi(n);break;case 26:ft(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||Te||s.parentNode.removeChild(s),ul(n,l);break;case 22:n.memoizedState===null&&ul(n,l);break;case 30:ft(n,n.return),ul(n,l);break;case 7:ft(n,n.return);default:ul(n,l)}e=e.sibling}}function nn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,s=e,r=t,d=r.flags,b=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:nn(s,r,n),Ri(4,r);break;case 1:if(nn(s,r,n),l=r,s=l.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(j){Ce(l,l.return,j)}if(l=r,s=l.updateQueue,s!==null){var N=l.stateNode;try{var A=s.shared.hiddenCallbacks;if(A!==null)for(s.shared.hiddenCallbacks=null,s=0;s<A.length;s++)kd(A[s],N)}catch(j){Ce(l,l.return,j)}}b&&d&64&&Dm(r),dn(r,r.return);break;case 27:(n&2)!==0&&Hm(r);case 5:r.tag!==5&&r.tag!==27||Lm(r),nn(s,r,n),b&&l===null&&d&4&&eo(r),dn(r,r.return);break;case 6:Lm(r);break;case 26:N=r.stateNode,r.memoizedState!==null||N===null||at||Wo(Qi(N.ownerDocument),r.type,N),nn(s,r,n),b&&l===null&&d&4&&eo(r),dn(r,r.return);break;case 12:nn(s,r,n);break;case 31:nn(s,r,n),b&&d&4&&Fm(s,r);break;case 13:nn(s,r,n),b&&d&4&&Pm(s,r);break;case 22:r.memoizedState===null&&nn(s,r,n),dn(r,r.return);break;case 30:nn(s,r,n),dn(r,r.return);break;case 7:dn(r,r.return);default:nn(s,r,n)}t=t.sibling}}function mo(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ei(n))}function go(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ei(e))}function $t(e,t,n,l){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)lg(e,t,n,l),t=t.sibling;else s&&Qm(t)}function lg(e,t,n,l){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Su(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:$t(e,t,n,l),r&2048&&Ri(9,t);break;case 1:$t(e,t,n,l);break;case 3:$t(e,t,n,l),s&&oo&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&Ei(r)));break;case 12:if(r&2048){$t(e,t,n,l),r=t.stateNode;try{var d=t.memoizedProps,b=d.id,N=d.onPostCommit;typeof N=="function"&&N(b,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(A){Ce(t,t.return,A)}}else $t(e,t,n,l);break;case 31:$t(e,t,n,l);break;case 13:$t(e,t,n,l);break;case 23:break;case 22:d=t.stateNode,b=t.alternate,t.memoizedState!==null?(s&&b!==null&&b.memoizedState===null&&Su(b),d._visibility&2?$t(e,t,n,l):qi(e,t)):(s&&b!==null&&b.memoizedState!==null&&Su(t),d._visibility&2?$t(e,t,n,l):(d._visibility|=2,Ta(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),r&2048&&mo(b,t);break;case 24:$t(e,t,n,l),r&2048&&go(t.alternate,t);break;case 30:s&&(r=t.alternate,r!==null&&(gn(r.child,!0),gn(t.child,!0))),$t(e,t,n,l);break;default:$t(e,t,n,l)}}function Ta(e,t,n,l,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,d=t,b=n,N=l,A=d.flags;switch(d.tag){case 0:case 11:case 15:Ta(r,d,b,N,s),Ri(8,d);break;case 23:break;case 22:var j=d.stateNode;d.memoizedState!==null?j._visibility&2?Ta(r,d,b,N,s):qi(r,d):(j._visibility|=2,Ta(r,d,b,N,s)),s&&A&2048&&mo(d.alternate,d);break;case 24:Ta(r,d,b,N,s),s&&A&2048&&go(d.alternate,d);break;default:Ta(r,d,b,N,s)}t=t.sibling}}function qi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,s=l.flags;switch(l.tag){case 22:qi(n,l),s&2048&&mo(l.alternate,l);break;case 24:qi(n,l),s&2048&&go(l.alternate,l);break;default:qi(n,l)}t=t.sibling}}var Yl=8192;function Kl(e,t,n){if(e.subtreeFlags&Yl)for(e=e.child;e!==null;)ag(e,t,n),e=e.sibling}function ag(e,t,n){switch(e.tag){case 26:Kl(e,t,n),e.flags&Yl&&(e.memoizedState!==null?$1(n,tn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&fp(n,e)));break;case 5:Kl(e,t,n),e.flags&Yl&&(e=e.stateNode,(t&335544128)===t&&fp(n,e));break;case 3:case 4:var l=tn;tn=Qi(e.stateNode.containerInfo),Kl(e,t,n),tn=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Yl,Yl=16777216,Kl(e,t,n),Yl=l):Kl(e,t,n));break;case 30:if((e.flags&Yl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var s=e.stateNode;s.paired=null,Bt===null&&(Bt=new Map),Bt.set(l,s)}Kl(e,t,n);break;default:Kl(e,t,n)}}function ig(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Li(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];it=l,ug(l,e)}ig(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)sg(e),e=e.sibling}function sg(e){switch(e.tag){case 0:case 11:case 15:Li(e),e.flags&2048&&sl(9,e,e.return);break;case 3:Li(e);break;case 12:Li(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ku(e)):Li(e);break;default:Li(e)}}function ku(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];it=l,ug(l,e)}ig(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:sl(8,t,t.return),ku(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,ku(t));break;default:ku(t)}e=e.sibling}}function ug(e,t){for(;it!==null;){var n=it;switch(n.tag){case 0:case 11:case 15:sl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Ei(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,it=l;else e:for(n=e;it!==null;){l=it;var s=l.sibling,r=l.return;if(Im(l),l===n){it=null;break e}if(s!==null){s.return=r,it=s;break e}it=r}}}var Gb={getCacheForType:function(e){var t=ct(Ie),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ct(Ie).controller.signal}},Yb=typeof WeakMap=="function"?WeakMap:Map,we=0,Re=null,fe=null,de=0,ze=0,Dt=null,cl=!1,xa=!1,po=!1,Ln=0,Qe=0,rl=0,Vl=0,wu=0,qt=0,Aa=0,Ui=null,xt=null,yo=!1,Tu=0,cg=0,xu=1/0,Au=null,ol=null,Ke=0,ln=null,Ql=null,vn=0,bo=0,vo=null,rg=null,Oa=null,za=null,Ca=null,Hi=0,Ou=null;function Lt(){return(we&2)!==0&&de!==0?de&-de:I.T!==null?Oo():hh()}function og(){if(qt===0)if((de&536870912)===0||oe){var e=_s;_s<<=1,(_s&3932160)===0&&(_s=262144),qt=e}else qt=536870912;return e=rt.current,e!==null&&(e.flags|=32),qt}function ja(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=Vg(An(e.memoizedProps,n))),za===null&&(za=[]),za.push(t.bind(null,l))}}function At(e,t,n){(e===Re&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(Ma(e,0),fl(e,de,qt,!1)),ui(e,n),((we&2)===0||e!==Re)&&(e===Re&&((we&2)===0&&(Vl|=n),Qe===4&&fl(e,de,qt,!1)),Sn(e))}function fg(e,t,n){if((we&6)!==0)throw Error(c(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||si(e,t),s=l?Qb(e,t):Eo(e,t,!0),r=l;do{if(s===0){xa&&!l&&fl(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!Kb(n)){s=Eo(e,t,!1),r=!1;continue}if(s===2){if(r=t,e.errorRecoveryDisabledLanes&r)var d=0;else d=e.pendingLanes&-536870913,d=d!==0?d:d&536870912?536870912:0;if(d!==0){t=d;e:{var b=e;s=Ui;var N=b.current.memoizedState.isDehydrated;if(N&&(Ma(b,d).flags|=256),d=Eo(b,d,!1),d!==2&&d!==6){if(po&&!N){b.errorRecoveryDisabledLanes|=r,Vl|=r,s=4;break e}r=xt,xt=s,r!==null&&(xt===null?xt=r:xt.push.apply(xt,r))}s=d}if(r=!1,s!==2)continue}}if(s===1){Ma(e,0),fl(e,t,0,!0);break}e:{switch(l=e,r=s,r){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:fl(l,t,qt,!cl);break e;case 2:xt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(s=Tu+300-Ot(),10<s)){if(fl(l,t,qt,!cl),ws(l,0,!0)!==0)break e;vn=t,l.timeoutHandle=Ho(hg.bind(null,l,n,xt,Au,yo,t,qt,Vl,Aa,cl,r,"Throttled",-0,0),s);break e}hg(l,n,xt,Au,yo,t,qt,Vl,Aa,cl,r,null,-0,0)}}break}while(!0);Sn(e)}function hg(e,t,n,l,s,r,d,b,N,A,j,D,T,C){e.timeoutHandle=-1;var V=t.subtreeFlags,J=(r&335544064)===r;if(D=null,(J||V&8192||(V&16785408)===16785408)&&(D={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:on},Bt=null,ag(t,r,D),J&&(V=D,J=e.containerInfo,J=(J.nodeType===9?J:J.ownerDocument).__reactViewTransition,J!=null&&(V.count++,V.waitingForViewTransition=!0,V=Zi.bind(V),J.finished.then(V,V))),V=(r&62914560)===r?Tu-Ot():(r&4194048)===r?cg-Ot():0,V=X1(D,V),V!==null)){vn=r,e.cancelPendingCommit=V(Sg.bind(null,e,t,r,n,l,s,d,b,N,A,j,D,null,T,C)),fl(e,r,d,!A);return}Sg(e,t,r,n,l,s,d,b,N,A,j,D)}function Kb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var s=n[l],r=s.getSnapshot;s=s.value;try{if(!Mt(r(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fl(e,t,n,l){t=uh(e,t),t&=~wu,t&=~Vl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var s=t;0<s;){var r=31-Ct(s),d=1<<r;l[r]=-1,s&=~d}n!==0&&rh(e,n,t)}function zu(){return(we&6)===0?(Gi(0),!1):!0}function So(){if(fe!==null){if(ze===0)var e=fe.return;else e=fe,jn=jl=null,xr(e),va=null,ki=0,e=fe;for(;e!==null;)Bm(e.alternate,e),e=e.return;fe=null}}function Ma(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,d1(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),vn=0,So(),Re=e,fe=n=zn(e.current,null),de=t,ze=0,Dt=null,cl=!1,xa=si(e,t),po=!1,Aa=qt=wu=Vl=rl=Qe=0,xt=Ui=null,yo=!1,Ln=uh(e,t),Ls(),n}function dg(e,t){ue=null,I.H=ru,t===ba||t===Js?(t=Sd(),ze=3):t===mr?(t=Sd(),ze=4):ze=t===Yr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Dt=t,fe===null&&(Qe=1,ou(e,Yt(t,e.current)))}function mg(){var e=rt.current;return e===null?!0:(de&4194048)===de?mt===null:(de&62914560)===de||(de&536870912)!==0?e===mt:!1}function gg(){var e=I.H;return I.H=ru,e===null?ru:e}function pg(){var e=I.A;return I.A=Gb,e}function Cu(){Qe=4,cl||(de&4194048)!==de&&rt.current!==null||(xa=!0),(rl&134217727)===0&&(Vl&134217727)===0||Re===null||fl(Re,de,qt,!1)}function Eo(e,t,n){var l=we;we|=2;var s=gg(),r=pg();(Re!==e||de!==t)&&(Au=null,Ma(e,t)),t=!1;var d=Qe;e:do try{if(ze!==0&&fe!==null){var b=fe,N=Dt;switch(ze){case 8:So(),d=6;break e;case 3:case 2:case 9:case 6:rt.current===null&&(t=!0);var A=ze;if(ze=0,Dt=null,Ra(e,b,N,A),n&&xa){d=0;break e}break;default:A=ze,ze=0,Dt=null,Ra(e,b,N,A)}}Vb(),d=Qe;break}catch(j){dg(e,j)}while(!0);return t&&e.shellSuspendCounter++,jn=jl=null,we=l,I.H=s,I.A=r,fe===null&&(Re=null,de=0,Ls()),d}function Vb(){for(;fe!==null;)yg(fe)}function Qb(e,t){var n=we;we|=2;var l=gg(),s=pg();Re!==e||de!==t?(Au=null,xu=Ot()+500,Ma(e,t)):xa=si(e,t);e:do try{if(ze!==0&&fe!==null){t=fe;var r=Dt;t:switch(ze){case 1:ze=0,Dt=null,Ra(e,t,r,1);break;case 2:case 9:if(bd(r)){ze=0,Dt=null,bg(t);break}t=function(){ze!==2&&ze!==9||Re!==e||(ze=7),Sn(e)},r.then(t,t);break e;case 3:ze=7;break e;case 4:ze=5;break e;case 7:bd(r)?(ze=0,Dt=null,bg(t)):(ze=0,Dt=null,Ra(e,t,r,7));break;case 5:var d=null;switch(fe.tag){case 26:d=fe.memoizedState;case 5:case 27:var b=fe;if(d?rp(d):b.stateNode.complete){ze=0,Dt=null;var N=b.sibling;if(N!==null)fe=N;else{var A=b.return;A!==null?(fe=A,ju(A)):fe=null}break t}}ze=0,Dt=null,Ra(e,t,r,5);break;case 6:ze=0,Dt=null,Ra(e,t,r,6);break;case 8:So(),Qe=6;break e;default:throw Error(c(462))}}$b();break}catch(j){dg(e,j)}while(!0);return jn=jl=null,I.H=l,I.A=s,we=n,fe!==null?0:(Re=null,de=0,Ls(),Qe)}function $b(){for(;fe!==null&&!r0();)yg(fe)}function yg(e){var t=Mm(e.alternate,e,Ln);e.memoizedProps=e.pendingProps,t===null?ju(e):fe=t}function bg(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Tm(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=Tm(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:xr(t);var l=t;l===lt&&(oe?(Vs(l),l.tag===5&&l.stateNode!=null&&(qe=l.stateNode)):(Vs(l),oe=!0));default:Bm(n,t),t=fe=ud(t,Ln),t=Mm(n,t,Ln)}e.memoizedProps=e.pendingProps,t===null?ju(e):fe=t}function Ra(e,t,n,l){jn=jl=null,xr(t),va=null,ki=0;var s=t.return;try{if(Mb(e,s,t,n,de)){Qe=1,ou(e,Yt(n,e.current)),fe=null;return}}catch(r){if(s!==null)throw fe=s,r;Qe=1,ou(e,Yt(n,e.current)),fe=null;return}t.flags&32768?(oe||l===1?e=!0:xa||(de&536870912)!==0?e=!1:(cl=e=!0,(l===2||l===9||l===3||l===6)&&(l=rt.current,l!==null&&l.tag===13&&(l.flags|=16384))),vg(t,e)):ju(t)}function ju(e){var t=e;do{if((t.flags&32768)!==0){vg(t,cl);return}e=t.return;var n=qb(t.alternate,t,Ln);if(n!==null){fe=n;return}if(t=t.sibling,t!==null){fe=t;return}fe=t=e}while(t!==null);Qe===0&&(Qe=5)}function vg(e,t){do{var n=Lb(e.alternate,e);if(n!==null){n.flags&=32767,fe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){fe=e;return}fe=e=n}while(e!==null);Qe=6,fe=null}function Sg(e,t,n,l,s,r,d,b,N,A,j,D){e.cancelPendingCommit=null;do Mu();while(Ke!==0);if((we&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));e===Re&&(fe=Re=null,de=0),Ql=t,ln=e,vn=n,vo=s,rg=l,Xb(e,t,n,d,b,N,D)}}function Xb(e,t,n,l,s,r,d){var b=t.lanes|t.childLanes;if(bo=b,b|=tr,v0(e,n,b,l,s,r),za=null,(n&335544064)===n?(Ca=Eb(e),l=10262):(Ca=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Pb(Es,function(){return wo(),null})):(e.callbackNode=null,e.callbackPriority=0),bu=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=I.T,I.T=null,s=ae.p,ae.p=2,r=we,we|=4;try{Ub(e,t,n)}finally{we=r,ae.p=s,I.T=l}}Ke=1,bu?Oa=v1(d,e.containerInfo,Ca,No,_o,Jb,ko,wo,Zb):(No(),_o(),ko())}function Zb(e){if(Ke!==0){var t=ln.onRecoverableError;t(e,{componentStack:null})}}function Jb(){Ke===3&&(Ke=0,ng(Ql,ln),Ke=4)}function No(){if(Ke===1){Ke=0;var e=ln,t=Ql,n=vn,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=I.T,I.T=null;var s=ae.p;ae.p=2;var r=we;we|=4;try{Di=Eu=!1,eg(t,e,n),n=qo;var d=Wh(e.containerInfo),b=n.focusedElem,N=n.selectionRange;if(d!==b&&b&&b.ownerDocument&&Ih(b.ownerDocument.documentElement,b)){if(N!==null&&Ic(b)){var A=N.start,j=N.end;if(j===void 0&&(j=A),"selectionStart"in b)b.selectionStart=A,b.selectionEnd=Math.min(j,b.value.length);else{var D=b.ownerDocument||document,T=D&&D.defaultView||window;if(T.getSelection){var C=T.getSelection(),V=b.textContent.length,J=Math.min(N.start,V),ce=N.end===void 0?J:Math.min(N.end,V);!C.extend&&J>ce&&(d=ce,ce=J,J=d);var x=Jh(b,J),k=Jh(b,ce);if(x&&k&&(C.rangeCount!==1||C.anchorNode!==x.node||C.anchorOffset!==x.offset||C.focusNode!==k.node||C.focusOffset!==k.offset)){var z=D.createRange();z.setStart(x.node,x.offset),C.removeAllRanges(),J>ce?(C.addRange(z),C.extend(k.node,k.offset)):(z.setEnd(k.node,k.offset),C.addRange(z))}}}}for(D=[],C=b;C=C.parentNode;)C.nodeType===1&&D.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<D.length;b++){var B=D[b];B.element.scrollLeft=B.left,B.element.scrollTop=B.top}}Ya=!!Do,qo=Do=null}finally{we=r,ae.p=s,I.T=l}}e.current=t,Ke=2}}function _o(){if(Ke===2){Ke=0;var e=ln,t=Ql,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=I.T,I.T=null;var l=ae.p;ae.p=2;var s=we;we|=4;try{Zm(e,t.alternate,t)}finally{we=s,ae.p=l,I.T=n}}Ke=3}}function ko(){if(Ke===4||Ke===3){Ke=0;var e=Oa;Oa=null,o0();var t=ln,n=Ql,l=vn,s=rg,r=(l&335544064)===l?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Ke=5:(Ke=0,Ql=ln=null,Eg(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(ol=null),jc(l),n=n.stateNode,zt&&typeof zt.onCommitFiberRoot=="function")try{zt.onCommitFiberRoot(ii,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=I.T,r=ae.p,ae.p=2,I.T=null;try{for(var d=t.onRecoverableError,b=0;b<s.length;b++){var N=s[b];d(N.value,{componentStack:N.stack})}}finally{I.T=n,ae.p=r}}if(s=za,d=Ca,Ca=null,s!==null&&(za=null,d===null&&(d=[]),e!==null))for(N=0;N<s.length;N++)n=(0,s[N])(d),n!==void 0&&e.finished.finally(n);(vn&3)!==0&&Mu(),Sn(t),r=t.pendingLanes,(l&261930)!==0&&(r&42)!==0?t===Ou?Hi++:(Hi=0,Ou=t):(Hi=0,Ou=null),Gi(0)}}function Eg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ei(t)))}function Mu(){return Oa!==null&&(Oa.skipTransition(),Oa=null),No(),_o(),ko(),wo()}function wo(){if(Ke!==5)return!1;var e=ln,t=bo;bo=0;var n=jc(vn),l=I.T,s=ae.p;try{ae.p=32>n?32:n,I.T=null,n=vo,vo=null;var r=ln,d=vn;if(Ke=0,Ql=ln=null,vn=0,(we&6)!==0)throw Error(c(331));var b=we;if(we|=4,sg(r.current),lg(r,r.current,d,n),we=b,Gi(0,!1),zt&&typeof zt.onPostCommitFiberRoot=="function")try{zt.onPostCommitFiberRoot(ii,r)}catch{}return!0}finally{ae.p=s,I.T=l,Eg(e,t)}}function Ng(e,t,n){t=Yt(n,t),t=Gr(e.stateNode,t,2),e=nl(e,t,2),e!==null&&(ui(e,2),Sn(e))}function Ce(e,t,n){if(e.tag===3)Ng(e,e,n);else for(;t!==null;){if(t.tag===3){Ng(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ol===null||!ol.has(l))){e=Yt(n,e),n=bm(2),l=nl(t,n,2),l!==null&&(vm(n,l,t,e),ui(l,2),Sn(l));break}}t=t.return}}function To(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new Yb;var s=new Set;l.set(t,s)}else s=l.get(t),s===void 0&&(s=new Set,l.set(t,s));s.has(n)||(po=!0,s.add(n),e=Ib.bind(null,e,t,n),t.then(e,e))}function Ib(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Re===e&&(de&n)===n&&((Qe===4||Qe===3&&(de&62914560)===de&&300>Ot()-Tu)&&(we&2)===0?Ma(e,0):wu|=n,Aa===de&&(Aa=0)),Sn(e)}function _g(e,t){t===0&&(t=ch()),e=Ol(e,t),e!==null&&(ui(e,t),Sn(e))}function Wb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),_g(e,n)}function Fb(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(c(314))}l!==null&&l.delete(t),_g(e,n)}function Pb(e,t){return Ac(e,t)}var Ba=null,Da=null,xo=!1,Ru=!1,Ao=!1,hl=0;function Sn(e){e!==Da&&e.next===null&&(Da===null?Ba=Da=e:Da=Da.next=e),Ru=!0,xo||(xo=!0,t1())}function Gi(e,t){if(!Ao&&Ru){Ao=!0;do for(var n=!1,l=Ba;l!==null;){if(e!==0){var s=l.pendingLanes;if(s===0)var r=0;else{var d=l.suspendedLanes,b=l.pingedLanes;r=(1<<31-Ct(42|e)+1)-1,r&=s&~(d&~b),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,xg(l,r))}else r=de,r=ws(l,l===Re?r:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(r&3)===0||si(l,r)||(n=!0,xg(l,r));l=l.next}while(n);Ao=!1}}function e1(){kg()}function kg(){Ru=xo=!1;var e=0;hl!==0&&h1()&&(e=hl);for(var t=Ot(),n=null,l=Ba;l!==null;){var s=l.next,r=wg(l,t);r===0?(l.next=null,n===null?Ba=s:n.next=s,s===null&&(Da=n)):(n=l,(e!==0||(r&3)!==0)&&(Ru=!0)),l=s}Ke!==0&&Ke!==5||Gi(e),hl!==0&&(hl=0)}function wg(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,s=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var d=31-Ct(r),b=1<<d,N=s[d];N===-1?((b&n)===0||(b&l)!==0)&&(s[d]=b0(b,t)):N<=t&&(e.expiredLanes|=b),r&=~b}if(t=Re,n=de,n=ws(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Oc(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||si(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Oc(l),jc(n)){case 2:case 8:n=ih;break;case 32:n=Es;break;case 268435456:n=sh;break;default:n=Es}return l=Tg.bind(null,e),n=Ac(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Oc(l),e.callbackPriority=2,e.callbackNode=null,2}function Tg(e,t){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Mu()&&e.callbackNode!==n)return null;var l=de;return l=ws(e,e===Re?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(fg(e,l,t),wg(e,Ot()),e.callbackNode!=null&&e.callbackNode===n?Tg.bind(null,e):null)}function xg(e,t){if(Mu())return null;fg(e,t,!0)}function t1(){m1(function(){(we&6)!==0?Ac(ah,e1):kg()})}function Oo(){if(hl===0){var e=Bl;e===0&&(e=Ns,Ns<<=1,(Ns&261888)===0&&(Ns=256)),hl=e}return hl}function Ag(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:zs(e)}function n1(e,t,n,l,s){if(t==="submit"&&n&&n.stateNode===s){var r=Ag((s[_t]||null).action),d=l.submitter;d&&(t=(t=d[_t]||null)?Ag(t.formAction):d.getAttribute("formAction"),t!==null&&(r=t,d=null));var b=new Rs("action","action",null,l,s);e.push({event:b,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(hl!==0){var N=new FormData(s,d);Dr(n,{pending:!0,data:N,method:s.method,action:r},null,N)}}else typeof r=="function"&&(b.preventDefault(),N=new FormData(s,d),Dr(n,{pending:!0,data:N,method:s.method,action:r},r,N))},currentTarget:s}]})}}for(var zo=0;zo<er.length;zo++){var Co=er[zo],l1=Co.toLowerCase(),a1=Co[0].toUpperCase()+Co.slice(1);Pt(l1,"on"+a1)}Pt(ed,"onAnimationEnd"),Pt(td,"onAnimationIteration"),Pt(nd,"onAnimationStart"),Pt("dblclick","onDoubleClick"),Pt("focusin","onFocus"),Pt("focusout","onBlur"),Pt(db,"onTransitionRun"),Pt(mb,"onTransitionStart"),Pt(gb,"onTransitionCancel"),Pt(ld,"onTransitionEnd"),aa("onMouseEnter",["mouseout","mouseover"]),aa("onMouseLeave",["mouseout","mouseover"]),aa("onPointerEnter",["pointerout","pointerover"]),aa("onPointerLeave",["pointerout","pointerover"]),Tl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Tl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Tl("onBeforeInput",["compositionend","keypress","textInput","paste"]),Tl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Tl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Tl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),i1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yi));function Og(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],s=l.event;l=l.listeners;e:{var r=void 0;if(t)for(var d=l.length-1;0<=d;d--){var b=l[d],N=b.instance,A=b.currentTarget;if(b=b.listener,N!==r&&s.isPropagationStopped())break e;r=b,s.currentTarget=A;try{r(s)}catch(j){qs(j)}s.currentTarget=null,r=N}else for(d=0;d<l.length;d++){if(b=l[d],N=b.instance,A=b.currentTarget,b=b.listener,N!==r&&s.isPropagationStopped())break e;r=b,s.currentTarget=A;try{r(s)}catch(j){qs(j)}s.currentTarget=null,r=N}}}}function he(e,t){var n=t[mh];n===void 0&&(n=t[mh]=new Set);var l=e+"__bubble";n.has(l)||(zg(t,e,2,!1),n.add(l))}function jo(e,t,n){var l=0;t&&(l|=4),zg(n,e,l,t)}var Bu="_reactListening"+Math.random().toString(36).slice(2);function Mo(e){if(!e[Bu]){e[Bu]=!0,yh.forEach(function(n){n!=="selectionchange"&&(i1.has(n)||jo(n,!1,e),jo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Bu]||(t[Bu]=!0,jo("selectionchange",!1,t))}}function zg(e,t,n,l){switch(vp(t)){case 2:var s=W1;break;case 8:s=F1;break;default:s=Po}n=s.bind(null,t,n,e),s=void 0,!Hc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),l?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Ro(e,t,n,l,s){var r=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var d=l.tag;if(d===3||d===4){var b=l.stateNode.containerInfo;if(b===s)break;if(d===4)for(d=l.return;d!==null;){var N=d.tag;if((N===3||N===4)&&d.stateNode.containerInfo===s)return;d=d.return}for(;b!==null;){if(d=wl(b),d===null)return;if(N=d.tag,N===5||N===6||N===26||N===27){l=r=d;continue e}b=b.parentNode}}l=l.return}zh(function(){var A=r,j=Lc(n),D=[];e:{var T=ad.get(e);if(T!==void 0){var C=Rs,V=e;switch(e){case"keypress":if(js(n)===0)break e;case"keydown":case"keyup":C=K0;break;case"focusin":V="focus",C=Vc;break;case"focusout":V="blur",C=Vc;break;case"beforeblur":case"afterblur":C=Vc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=Mh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=C0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=Z0;break;case ed:case td:case nd:C=R0;break;case ld:C=I0;break;case"scroll":case"scrollend":C=O0;break;case"wheel":C=F0;break;case"copy":case"cut":case"paste":C=D0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=Bh;break;case"submit":C=$0;break;case"toggle":case"beforetoggle":C=eb}var J=(t&4)!==0,ce=!J&&(e==="scroll"||e==="scrollend"),x=J?T!==null?T+"Capture":null:T;J=[];for(var k=A,z;k!==null;){var B=k;if(z=B.stateNode,B=B.tag,B!==5&&B!==26&&B!==27||z===null||x===null||(B=oi(k,x),B!=null&&J.push(Ki(k,B,z))),ce)break;k=k.return}0<J.length&&(T=new C(T,V,null,n,j),D.push({event:T,listeners:J}))}}if((t&7)===0){e:{if(C=e==="mouseover"||e==="pointerover",T=e==="mouseout"||e==="pointerout",C&&n!==qc&&(V=n.relatedTarget||n.fromElement)&&(wl(V)||V[ta]))break e;(T||C)&&(V=j.window===j?j:(C=j.ownerDocument)?C.defaultView||C.parentWindow:window,T?(C=n.relatedTarget||n.toElement,T=A,C=C?wl(C):null,C!==null&&(ce=f(C),J=C.tag,C!==ce||J!==5&&J!==27&&J!==6)&&(C=null)):(T=null,C=A),T!==C&&(J=Mh,B="onMouseLeave",x="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(J=Bh,B="onPointerLeave",x="onPointerEnter",k="pointer"),ce=T==null?V:ri(T),z=C==null?V:ri(C),V=new J(B,k+"leave",T,n,j),V.target=ce,V.relatedTarget=z,B=null,wl(j)===A&&(J=new J(x,k+"enter",C,n,j),J.target=z,J.relatedTarget=ce,B=J),ce=B,J=T&&C?X(T,C,s1):null,T!==null&&Cg(D,V,T,J,!1),C!==null&&ce!==null&&Cg(D,ce,C,J,!0)))}e:{if(T=A?ri(A):window,C=T.nodeName&&T.nodeName.toLowerCase(),C==="select"||C==="input"&&T.type==="file")var Z=Kh;else if(Gh(T))if(Vh)Z=ob;else{Z=cb;var me=ub}else C=T.nodeName,!C||C.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?A&&Dc(A.elementType)&&(Z=Kh):Z=rb;if(Z&&(Z=Z(e,A))){Yh(D,Z,n,j);break e}me&&me(e,T,A)}switch(me=A?ri(A):window,e){case"focusin":(Gh(me)||me.contentEditable==="true")&&(oa=me,Wc=A,bi=null);break;case"focusout":bi=Wc=oa=null;break;case"mousedown":Fc=!0;break;case"contextmenu":case"mouseup":case"dragend":Fc=!1,Fh(D,n,j);break;case"selectionchange":if(hb)break;case"keydown":case"keyup":Fh(D,n,j)}var W;if($c)e:{switch(e){case"compositionstart":var le="onCompositionStart";break e;case"compositionend":le="onCompositionEnd";break e;case"compositionupdate":le="onCompositionUpdate";break e}le=void 0}else ra?Uh(e,n)&&(le="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(le="onCompositionStart");le&&(Dh&&n.locale!=="ko"&&(ra||le!=="onCompositionStart"?le==="onCompositionEnd"&&ra&&(W=Ch()):(Xn=j,Gc="value"in Xn?Xn.value:Xn.textContent,ra=!0)),me=Du(A,le),0<me.length&&(le=new Rh(le,e,null,n,j),D.push({event:le,listeners:me}),W?le.data=W:(W=Hh(n),W!==null&&(le.data=W)))),(W=nb?lb(e,n):ab(e,n))&&(le=Du(A,"onBeforeInput"),0<le.length&&(me=new Rh("onBeforeInput","beforeinput",null,n,j),D.push({event:me,listeners:le}),me.data=W)),n1(D,e,A,n,j)}Og(D,t)})}function Ki(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Du(e,t){for(var n=t+"Capture",l=[];e!==null;){var s=e,r=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||r===null||(s=oi(e,n),s!=null&&l.unshift(Ki(e,s,r)),s=oi(e,t),s!=null&&l.push(Ki(e,s,r))),e.tag===3)return l;e=e.return}return[]}function s1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Cg(e,t,n,l,s){for(var r=t._reactName,d=[];n!==null&&n!==l;){var b=n,N=b.alternate,A=b.stateNode;if(b=b.tag,N!==null&&N===l)break;b!==5&&b!==26&&b!==27||A===null||(N=A,s?(A=oi(n,r),A!=null&&d.unshift(Ki(n,A,N))):s||(A=oi(n,r),A!=null&&d.push(Ki(n,A,N)))),n=n.return}d.length!==0&&e.push({event:t,listeners:d})}var u1=/\r\n?/g,c1=/\u0000|\uFFFD/g;function jg(e){return(typeof e=="string"?e:""+e).replace(u1,`
`).replace(c1,"")}function Mg(e,t){return t=jg(t),jg(e)===t}function je(e,t,n,l,s,r){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||sa(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&sa(e,""+l);else return;break;case"className":Os(e,"class",l);break;case"tabIndex":Os(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Os(e,n,l);break;case"style":Ah(e,l,r);return;case"data":if(t!=="object"){Os(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=zs(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&je(e,t,"name",s.name,s,null),je(e,t,"formEncType",s.formEncType,s,null),je(e,t,"formMethod",s.formMethod,s,null),je(e,t,"formTarget",s.formTarget,s,null)):(je(e,t,"encType",s.encType,s,null),je(e,t,"method",s.method,s,null),je(e,t,"target",s.target,s,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=zs(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=on);return;case"onScroll":l!=null&&he("scroll",e);return;case"onScrollEnd":l!=null&&he("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(n=l.__html,n!=null){if(s.children!=null)throw Error(c(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=zs(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":he("beforetoggle",e),he("toggle",e),As(e,"popover",l);break;case"xlinkActuate":Tn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Tn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Tn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Tn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Tn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Tn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":As(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=x0.get(n)||n,As(e,n,l);else return}Ee=!0}function Bo(e,t,n,l,s,r){switch(n){case"style":Ah(e,l,r);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(n=l.__html,n!=null){if(s.children!=null)throw Error(c(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")sa(e,l);else if(typeof l=="number"||typeof l=="bigint")sa(e,""+l);else return;break;case"onScroll":l!=null&&he("scroll",e);return;case"onScrollEnd":l!=null&&he("scrollend",e);return;case"onClick":l!=null&&(e.onclick=on);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!bh.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),r=n.slice(2,s?n.length-7:void 0),t=e[_t]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,s),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,l,s);break e}Ee=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):As(e,n,l)}return}Ee=!0}function ht(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":he("error",e),he("load",e);var l=!1,s=!1,r;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case"src":l=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:je(e,t,r,d,n,null)}}s&&je(e,t,"srcSet",n.srcSet,n,null),l&&je(e,t,"src",n.src,n,null);return;case"input":he("invalid",e);var b=r=d=s=null,N=null,A=null;for(l in n)if(n.hasOwnProperty(l)){var j=n[l];if(j!=null)switch(l){case"name":s=j;break;case"type":d=j;break;case"checked":N=j;break;case"defaultChecked":A=j;break;case"value":r=j;break;case"defaultValue":b=j;break;case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(c(137,t));break;default:je(e,t,l,j,n,null)}}kh(e,r,b,N,A,d,s,!1);return;case"select":he("invalid",e),l=d=r=null;for(s in n)if(n.hasOwnProperty(s)&&(b=n[s],b!=null))switch(s){case"value":r=b;break;case"defaultValue":d=b;break;case"multiple":l=b;default:je(e,t,s,b,n,null)}t=r,n=d,e.multiple=!!l,t!=null?ia(e,!!l,t,!1):n!=null&&ia(e,!!l,n,!0);return;case"textarea":he("invalid",e),r=s=l=null;for(d in n)if(n.hasOwnProperty(d)&&(b=n[d],b!=null))switch(d){case"value":l=b;break;case"defaultValue":s=b;break;case"children":r=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(c(91));break;default:je(e,t,d,b,n,null)}Th(e,l,s,r);return;case"option":for(N in n)if(n.hasOwnProperty(N)&&(l=n[N],l!=null))switch(N){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:je(e,t,N,l,n,null)}return;case"dialog":he("beforetoggle",e),he("toggle",e),he("cancel",e),he("close",e);break;case"iframe":case"object":he("load",e);break;case"video":case"audio":for(l=0;l<Yi.length;l++)he(Yi[l],e);break;case"image":he("error",e),he("load",e);break;case"details":he("toggle",e);break;case"embed":case"source":case"link":he("error",e),he("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(A in n)if(n.hasOwnProperty(A)&&(l=n[A],l!=null))switch(A){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:je(e,t,A,l,n,null)}return;default:if(Dc(t)){for(j in n)n.hasOwnProperty(j)&&(l=n[j],l!==void 0&&Bo(e,t,j,l,n,void 0));return}}for(b in n)n.hasOwnProperty(b)&&(l=n[b],l!=null&&je(e,t,b,l,n,null))}var r1={};function o1(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,r=null,d=null,b=null,N=null,A=null,j=null;for(C in n){var D=n[C];if(n.hasOwnProperty(C)&&D!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":N=D;default:l.hasOwnProperty(C)||je(e,t,C,null,l,D)}}for(var T in l){var C=l[T];if(D=n[T],l.hasOwnProperty(T)&&(C!=null||D!=null))switch(T){case"type":C!==D&&(Ee=!0),r=C;break;case"name":C!==D&&(Ee=!0),s=C;break;case"checked":C!==D&&(Ee=!0),A=C;break;case"defaultChecked":C!==D&&(Ee=!0),j=C;break;case"value":C!==D&&(Ee=!0),d=C;break;case"defaultValue":C!==D&&(Ee=!0),b=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(c(137,t));break;default:C!==D&&je(e,t,T,C,l,D)}}Rc(e,d,b,N,A,j,r,s);return;case"select":C=d=b=T=null;for(r in n)if(N=n[r],n.hasOwnProperty(r)&&N!=null)switch(r){case"value":break;case"multiple":C=N;default:l.hasOwnProperty(r)||je(e,t,r,null,l,N)}for(s in l)if(r=l[s],N=n[s],l.hasOwnProperty(s)&&(r!=null||N!=null))switch(s){case"value":r!==N&&(Ee=!0),T=r;break;case"defaultValue":r!==N&&(Ee=!0),b=r;break;case"multiple":r!==N&&(Ee=!0),d=r;default:r!==N&&je(e,t,s,r,l,N)}t=b,n=d,l=C,T!=null?ia(e,!!n,T,!1):!!l!=!!n&&(t!=null?ia(e,!!n,t,!0):ia(e,!!n,n?[]:"",!1));return;case"textarea":C=T=null;for(b in n)if(s=n[b],n.hasOwnProperty(b)&&s!=null&&!l.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:je(e,t,b,null,l,s)}for(d in l)if(s=l[d],r=n[d],l.hasOwnProperty(d)&&(s!=null||r!=null))switch(d){case"value":s!==r&&(Ee=!0),T=s;break;case"defaultValue":s!==r&&(Ee=!0),C=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(c(91));break;default:s!==r&&je(e,t,d,s,l,r)}wh(e,T,C);return;case"option":for(var V in n)if(T=n[V],n.hasOwnProperty(V)&&T!=null&&!l.hasOwnProperty(V))switch(V){case"selected":e.selected=!1;break;default:je(e,t,V,null,l,T)}for(N in l)if(T=l[N],C=n[N],l.hasOwnProperty(N)&&T!==C&&(T!=null||C!=null))switch(N){case"selected":T!==C&&(Ee=!0),e.selected=T&&typeof T!="function"&&typeof T!="symbol";break;default:je(e,t,N,T,l,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in n)T=n[J],n.hasOwnProperty(J)&&T!=null&&!l.hasOwnProperty(J)&&je(e,t,J,null,l,T);for(A in l)if(T=l[A],C=n[A],l.hasOwnProperty(A)&&T!==C&&(T!=null||C!=null))switch(A){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,t));break;default:je(e,t,A,T,l,C)}return;default:if(Dc(t)){for(var ce in n)T=n[ce],n.hasOwnProperty(ce)&&T!==void 0&&!l.hasOwnProperty(ce)&&Bo(e,t,ce,void 0,l,T);for(j in l)T=l[j],C=n[j],!l.hasOwnProperty(j)||T===C||T===void 0&&C===void 0||Bo(e,t,j,T,l,C);return}}for(var x in n)T=n[x],n.hasOwnProperty(x)&&T!=null&&!l.hasOwnProperty(x)&&je(e,t,x,null,l,T);for(D in l)T=l[D],C=n[D],!l.hasOwnProperty(D)||T===C||T==null&&C==null||je(e,t,D,T,l,C)}function Rg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function f1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var s=n[l],r=s.transferSize,d=s.initiatorType,b=s.duration;if(r&&b&&Rg(d)){for(d=0,b=s.responseEnd,l+=1;l<n.length;l++){var N=n[l],A=N.startTime;if(A>b)break;var j=N.transferSize,D=N.initiatorType;j&&Rg(D)&&(N=N.responseEnd,d+=j*(N<b?1:(b-A)/(N-A)))}if(--l,t+=8*(r+d)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Do=null,qo=null;function Vi(e){return e.nodeType===9?e:e.ownerDocument}function Bg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dg(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function qg(e,t,n,l){return n=Vi(n).createElement(e),n[ut]=l,n[_t]=t,ht(n,e,t),nt(n),n}function Lo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Uo=null;function h1(){var e=window.event;return e&&e.type==="popstate"?e===Uo?!1:(Uo=e,!0):(Uo=null,!1)}var Ho=typeof setTimeout=="function"?setTimeout:void 0,d1=typeof clearTimeout=="function"?clearTimeout:void 0,Lg=typeof Promise=="function"?Promise:void 0,Ug=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ho,m1=typeof queueMicrotask=="function"?queueMicrotask:typeof Lg<"u"?function(e){return Lg.resolve(null).then(e).catch(g1)}:Ho;function g1(e){setTimeout(function(){throw e})}function dl(e){return e==="head"}function Hg(e,t){var n=t,l=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(s),Ka(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Zo(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Zo(n);for(var r=n.firstChild;r;){var d=r.nextSibling,b=r.nodeName;r[ci]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=d}}else n==="body"&&Zo(e.ownerDocument.body);n=s}while(n);Ka(t)}function Gg(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function Yg(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var s=l=0;s<t.length;s++){var r=t[s];0<r.width&&0<r.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Kg(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function p1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Go(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return p1(t,n,e)}function y1(e){return e.documentElement.clientHeight}function b1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function v1(e,t,n,l,s,r,d,b,N){var A=t.nodeType===9?t:t.ownerDocument;try{var j=A.startViewTransition({update:function(){var T=A.defaultView,C=T.navigation&&T.navigation.transition,V=A.fonts.status;l();var J=[];if(V==="loaded"&&(y1(A),A.fonts.status==="loading"&&J.push(A.fonts.ready)),V=J.length,e!==null)for(var ce=e.suspenseyImages,x=0,k=0;k<ce.length;k++){var z=ce[k];if(!z.complete){var B=z.getBoundingClientRect();if(0<B.bottom&&0<B.right&&B.top<T.innerHeight&&B.left<T.innerWidth){if(x+=op(z),x>Uu){J.length=V;break}z=new Promise(b1.bind(z)),J.push(z)}}}if(0<J.length)return T=Promise.race([Promise.all(J),new Promise(function(Z){return setTimeout(Z,500)})]).then(s,s),(C?Promise.allSettled([C.finished,T]):T).then(r,r);if(s(),C)return C.finished.then(r,r);r()},types:n});A.__reactViewTransition=j;var D=[];return j.ready.then(function(){for(var T=A.documentElement.getAnimations({subtree:!0}),C=0;C<T.length;C++){var V=T[C],J=V.effect,ce=J.pseudoElement;if(ce!=null&&ce.startsWith("::view-transition")){D.push(V),V=J.getKeyframes();for(var x=ce=void 0,k=!0,z=0;z<V.length;z++){var B=V[z],Z=B.width;if(ce===void 0)ce=Z;else if(ce!==Z){k=!1;break}if(Z=B.height,x===void 0)x=Z;else if(x!==Z){k=!1;break}delete B.width,delete B.height,B.transform==="none"&&delete B.transform}k&&ce!==void 0&&x!==void 0&&(J.setKeyframes(V),k=getComputedStyle(J.target,J.pseudoElement),k.width!==ce||k.height!==x)&&(k=V[0],k.width=ce,k.height=x,k=V[V.length-1],k.width=ce,k.height=x,J.setKeyframes(V))}}d()},function(T){A.__reactViewTransition===j&&(A.__reactViewTransition=null);try{if(typeof T=="object"&&T!==null)switch(T.name){case"InvalidStateError":(T.message==="View transition was skipped because document visibility state is hidden."||T.message==="Skipping view transition because document visibility state has become hidden."||T.message==="Skipping view transition because viewport size changed."||T.message==="Transition was aborted because of invalid state")&&(T=null)}T!==null&&N(T)}finally{l(),s(),d()}}),j.finished.finally(function(){for(var T=0;T<D.length;T++)D[T].cancel();A.__reactViewTransition===j&&(A.__reactViewTransition=null),b()}),j}catch{return l(),s(),d(),null}}function $l(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}$l.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:H({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},$l.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],s=0;s<n.length;s++){var r=n[s].effect;r!==null&&r.target===e&&r.pseudoElement===t&&l.push(n[s])}return l},$l.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Vg(e){return{name:e,group:new $l("group",e),imagePair:new $l("image-pair",e),old:new $l("old",e),new:new $l("new",e)}}function Ut(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ut.prototype.addEventListener=function(e,t,n){var l=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if($g(r,e,t,n)===-1){var d=this,b=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(b=function(N){d.removeEventListener(e,t,n),typeof t=="function"?t.call(this,N):t.handleEvent(N)}),l!==null&&(s=d.removeEventListener.bind(d,e,t,n),l.addEventListener("abort",s,{once:!0}),s=l.removeEventListener.bind(l,"abort",s)),l=qa(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:b,cleanup:s}),v(this._fragmentFiber.child,!1,S1,e,b,l)}this._eventListeners=r}};function S1(e,t,n,l){return R(e).addEventListener(t,n,l),!1}Ut.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=$g(l,e,t,n),t!==-1)){var s=l[t];n=s.attachedListener;var r=s.cleanup;s=qa(s.optionsOrUseCapture),v(this._fragmentFiber.child,!1,E1,e,n,s),l.splice(t,1),r!==null&&r()}};function E1(e,t,n,l){return R(e).removeEventListener(t,n,l),!1}function qa(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Qg(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function $g(e,t,n,l){if(e.length===0)return-1;l=Qg(l);for(var s=0;s<e.length;s++){var r=e[s];if(r.type===t&&r.listener===n&&Qg(r.optionsOrUseCapture)===l)return s}return-1}Ut.prototype.dispatchEvent=function(e){var t=E(this._fragmentFiber);if(t===null)return!0;t=R(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var r=n[s];l.addEventListener(r.type,r.attachedListener,qa(r.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(s=0;s<n.length;s++)r=n[s],l.removeEventListener(r.type,r.attachedListener,qa(r.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Ut.prototype.focus=function(e){v(this._fragmentFiber.child,!0,Xg,e,void 0,void 0)};function Xg(e,t){return e.tag===6?!1:(e=R(e),M1(e,t))}Ut.prototype.focusLast=function(e){var t=[];v(this._fragmentFiber.child,!0,Yo,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Xg(t[n],e);n--);};function Yo(e,t){return t.push(e),!1}Ut.prototype.blur=function(){var e=E(this._fragmentFiber);e!==null&&(e=R(e),e=Vi(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,N1,e,void 0,void 0))};function N1(e,t){return e.tag===6?!1:(e=R(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ut.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,_1,e,void 0,void 0)};function _1(e,t){return e.tag===6||(e=R(e),t.observe(e)),!1}Ut.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),v(this._fragmentFiber.child,!1,k1,e,void 0,void 0);for(var n=t=0;n<an.length;n++){var l=an[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):an[t++]=l}an.length=t}};function k1(e,t){return e.tag===6||(e=R(e),t.unobserve(e)),!1}var an=[],Ko=!1;function w1(e,t,n){an.push({fragmentInstance:e,observer:t,instance:n}),Ko||(Ko=!0,R1(function(){Ko=!1;var l=an;an=[];for(var s=0;s<l.length;s++){var r=l[s];r.observer.unobserve(r.instance)}}))}Ut.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,T1,e,void 0,void 0),e};function T1(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=R(e),t.push.apply(t,e.getClientRects());return!1}Ut.prototype.getRootNode=function(e){var t=E(this._fragmentFiber);return t===null?this:R(t).getRootNode(e)},Ut.prototype.compareDocumentPosition=function(e){var t=E(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];v(this._fragmentFiber.child,!1,Yo,n,void 0,void 0);var l=R(t);if(n.length===0){if(n=l,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=l=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=M(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=R(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=R(n[0]),s=R(n[n.length-1]);var r=_(this._fragmentFiber)?t.parentElement:l;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var d=t.compareDocumentPosition(e),b=s.compareDocumentPosition(e),N=d&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=l&&r&&d&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||r&&s===e||N||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!r&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:d,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||x1(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function x1(e,t,n,l,s){var r=wl(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=s.ownerDocument,s===r||s===r.documentElement||s===r.body;e:{for(r=t,t=E(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=X(n,r,$),t===null?t=!1:(v(t,!0,U,r,n),r=L,L=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===l)&&(t=X(l,r,$),t===null?t=!1:(v(t,!0,Y,r,l),r=L,K=L=null,t=r!==null)),t):!1}function Zg(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ut.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var t=[];v(this._fragmentFiber.child,!1,Yo,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=M(this._fragmentFiber);if(l=n?l[1]||l[0]||E(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=R(l),Zg(e,n);return}if(l=R(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var s=t[l];s.tag===6?(s=R(s),Zg(s,n)):R(s).scrollIntoView(e),l+=n?-1:1}};function A1(e,t){return e=R(e),Jg(e,t),!1}function Jg(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Ig(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var s=n[l];e.addEventListener(s.type,s.attachedListener,qa(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var d=0,b=0;b<an.length;b++){var N=an[b];(N.fragmentInstance!==t||N.observer!==r||N.instance!==e)&&(an[d++]=N)}an.length=d,r.observe(e)}),Jg(e,t))}function O1(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var s=n[l];e.removeEventListener(s.type,s.attachedListener,qa(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?w1(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Vo(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Vo(n),xs(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function z1(e,t,n,l){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[ci])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Xt(e.nextSibling),e===null)break}return null}function C1(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Xt(e.nextSibling),e===null))return null;return e}function Wg(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Xt(e.nextSibling),e===null))return null;return e}function Qo(e){return e.data==="$?"||e.data==="$~"}function $o(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function j1(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Xt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Xo=null;function Fg(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Xt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Pg(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function M1(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function R1(e){Ug(function(){Ug(function(t){return e(t)})})}function ep(e,t,n){switch(t=Vi(n),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function tp(e,t,n){for(var l in n){var s=n[l];n.hasOwnProperty(l)&&s!=null&&je(e,t,l,null,r1,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===on&&(e.onclick=null),xs(e)}function Zo(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xs(e)}var Zt=new Map,np=new Set;function Qi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Un=ae.d;ae.d={f:B1,r:D1,D:q1,C:L1,L:U1,m:H1,X:Y1,S:G1,M:K1};function B1(){var e=Un.f(),t=zu();return e||t}function D1(e){var t=na(e);t!==null&&t.tag===5&&t.type==="form"?am(t):Un.r(e)}var La=typeof document>"u"?null:document;function lp(e,t,n){var l=La;if(l&&typeof t=="string"&&t){var s=Ht(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),np.has(s)||(np.add(s),e={rel:e,crossOrigin:n,href:t},l.querySelector(s)===null&&(t=l.createElement("link"),ht(t,"link",e),nt(t),l.head.appendChild(t)))}}function q1(e){Un.D(e),lp("dns-prefetch",e,null)}function L1(e,t){Un.C(e,t),lp("preconnect",e,t)}function U1(e,t,n){Un.L(e,t,n);var l=La;if(l&&e&&t){var s='link[rel="preload"][as="'+Ht(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ht(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ht(n.imageSizes)+'"]')):s+='[href="'+Ht(e)+'"]';var r=s;switch(t){case"style":r=Ua(e);break;case"script":r=Ha(e)}if(!(Zt.has(r)||(e=H({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Zt.set(r,e),l.querySelector(s)!==null||t==="style"&&l.querySelector($i(r))||t==="script"&&l.querySelector(Xi(r))))){var d=l.createElement("link");ht(d,"link",e),t==="style"&&(d[Ts]=!0,d.onload=d.onerror=function(){ph(d)}),nt(d),l.head.appendChild(d)}}}function H1(e,t){Un.m(e,t);var n=La;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ht(l)+'"][href="'+Ht(e)+'"]',r=s;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ha(e)}if(!Zt.has(r)&&(e=H({rel:"modulepreload",href:e},t),Zt.set(r,e),n.querySelector(s)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Xi(r)))return}l=n.createElement("link"),ht(l,"link",e),nt(l),n.head.appendChild(l)}}}function G1(e,t,n){Un.S(e,t,n);var l=La;if(l&&e){var s=la(l).hoistableStyles,r=Ua(e);t=t||"default";var d=s.get(r);if(!d){var b={loading:0,preload:null};if(d=l.querySelector($i(r)))b.loading=5;else{e=H({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Zt.get(r))&&Jo(e,n);var N=d=l.createElement("link");nt(N),ht(N,"link",e),N._p=new Promise(function(A,j){N.onload=A,N.onerror=j}),N.addEventListener("load",function(){b.loading|=1}),N.addEventListener("error",function(){b.loading|=2}),b.loading|=4,qu(d,t,l)}d={type:"stylesheet",instance:d,count:1,state:b},s.set(r,d)}}}function Y1(e,t){Un.X(e,t);var n=La;if(n&&e){var l=la(n).hoistableScripts,s=Ha(e),r=l.get(s);r||(r=n.querySelector(Xi(s)),r||(e=H({src:e,async:!0},t),(t=Zt.get(s))&&Io(e,t),r=n.createElement("script"),nt(r),ht(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},l.set(s,r))}}function K1(e,t){Un.M(e,t);var n=La;if(n&&e){var l=la(n).hoistableScripts,s=Ha(e),r=l.get(s);r||(r=n.querySelector(Xi(s)),r||(e=H({src:e,async:!0,type:"module"},t),(t=Zt.get(s))&&Io(e,t),r=n.createElement("script"),nt(r),ht(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},l.set(s,r))}}function ap(e,t,n,l){var s=(s=Vn.current)?Qi(s):null;if(!s)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ua(n.href),t=la(s).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ua(n.href);var r=la(s).hoistableStyles,d=r.get(e);if(d||(s=s.ownerDocument||s,d={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,d),(r=s.querySelector($i(e)))?r._p||(d.instance=r,d.state.loading=5):(r=Zt.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Zt.set(e,r)),V1(s,e,r,d.state))),t&&l===null)throw Error(c(528,""));return d}if(t&&l!==null)throw Error(c(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ha(n),t=la(s).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Ua(e){return'href="'+Ht(e)+'"'}function $i(e){return'link[rel="stylesheet"]['+e+"]"}function ip(e){return H({},e,{"data-precedence":e.precedence,precedence:null})}function V1(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Ts]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Ts]=!0,t.onload=t.onerror=ph.bind(null,t),ht(t,"link",n),nt(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Ha(e){return'[src="'+Ht(e)+'"]'}function Xi(e){return"script[async]"+e}function sp(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Ht(n.href)+'"]');if(l)return t.instance=l,nt(l),l;var s=H({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),nt(l),ht(l,"style",s),qu(l,n.precedence,e),t.instance=l;case"stylesheet":s=Ua(n.href);var r=e.querySelector($i(s));if(r)return t.state.loading|=4,t.instance=r,nt(r),r;l=ip(n),(s=Zt.get(s))&&Jo(l,s),r=(e.ownerDocument||e).createElement("link"),nt(r);var d=r;return d._p=new Promise(function(b,N){d.onload=b,d.onerror=N}),ht(r,"link",l),t.state.loading|=4,qu(r,n.precedence,e),t.instance=r;case"script":return r=Ha(n.src),(s=e.querySelector(Xi(r)))?(t.instance=s,nt(s),s):(l=n,(s=Zt.get(r))&&(l=H({},n),Io(l,s)),e=e.ownerDocument||e,s=e.createElement("script"),nt(s),ht(s,"link",l),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,qu(l,n.precedence,e));return t.instance}function qu(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=l.length?l[l.length-1]:null,r=s,d=0;d<l.length;d++){var b=l[d];if(b.dataset.precedence===t)r=b;else if(r!==s)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Jo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Io(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Lu=null;function up(e,t,n){if(Lu===null){var l=new Map,s=Lu=new Map;s.set(n,l)}else s=Lu,l=s.get(n),l||(l=new Map,s.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var r=n[s];if(!(r[ci]||r[ut]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var d=r.getAttribute(t)||"";d=e+d;var b=l.get(d);b?b.push(r):l.set(d,[r])}}return l}function Wo(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Q1(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function cp(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function rp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function op(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function fp(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=op(t),e.suspenseyImages.push(t)),e=Z1.bind(e),t.decode().then(e,e))}function $1(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Ua(l.href),r=t.querySelector($i(s));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Zi.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,nt(r);return}r=t.ownerDocument||t,l=ip(l),(s=Zt.get(s))&&Jo(l,s),r=r.createElement("link"),nt(r);var d=r;d._p=new Promise(function(b,N){d.onload=b,d.onerror=N}),ht(r,"link",l),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Zi.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Uu=0;function X1(e,t){return e.stylesheets&&e.count===0&&Gu(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&Gu(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Uu===0&&(Uu=62500*f1());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Gu(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Uu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(s)}}:null}function hp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Gu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Zi(){this.count--,hp(this)}function Z1(){this.imgCount--,hp(this)}var Hu=null;function Gu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hu=new Map,t.forEach(J1,e),Hu=null,Zi.call(e))}function J1(e,t){if(!(t.state.loading&4)){var n=Hu.get(e);if(n)var l=n.get(null);else{n=new Map,Hu.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<s.length;r++){var d=s[r];(d.nodeName==="LINK"||d.getAttribute("media")!=="not all")&&(n.set(d.dataset.precedence,d),l=d)}l&&n.set(null,l)}s=t.instance,d=s.getAttribute("data-precedence"),r=n.get(d)||l,r===l&&n.set(null,s),n.set(d,s),this.count++,l=Zi.bind(this),s.addEventListener("load",l),s.addEventListener("error",l),r?r.parentNode.insertBefore(s,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Ga={$$typeof:Ge,Provider:null,Consumer:null,_currentValue:kn,_currentValue2:kn,_threadCount:0};function I1(e,t,n,l,s,r,d,b,N){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=zc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zc(0),this.hiddenUpdates=zc(null),this.identifierPrefix=l,this.onUncaughtError=s,this.onCaughtError=r,this.onRecoverableError=d,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function dp(e,t,n,l,s,r,d,b,N,A,j,D){return e=new I1(e,t,n,d,N,A,j,D,b),t=1,r===!0&&(t|=24),r=kt(3,null,null,t),e.current=r,r.stateNode=e,t=fr(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:l,isDehydrated:n,cache:t},gr(r),e}function mp(e){return e?(e=da,e):da}function gp(e,t,n,l,s,r){s=mp(s),l.context===null?l.context=s:l.pendingContext=s,l=tl(t),l.payload={element:n},r=r===void 0?null:r,r!==null&&(l.callback=r),n=nl(e,l,t),n!==null&&(At(n,e,t),wi(n,e,t))}function pp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Fo(e,t){pp(e,t),(e=e.alternate)&&pp(e,t)}function yp(e){if(e.tag===13||e.tag===31){var t=Ol(e,67108864);t!==null&&At(t,e,67108864),Fo(e,67108864)}}function bp(e){if(e.tag===13||e.tag===31){var t=Lt();t=Cc(t);var n=Ol(e,t);n!==null&&At(n,e,t),Fo(e,t)}}var Ya=!0;function W1(e,t,n,l){var s=I.T;I.T=null;var r=ae.p;try{ae.p=2,Po(e,t,n,l)}finally{ae.p=r,I.T=s}}function F1(e,t,n,l){var s=I.T;I.T=null;var r=ae.p;try{ae.p=8,Po(e,t,n,l)}finally{ae.p=r,I.T=s}}function Po(e,t,n,l){if(Ya){var s=ef(l);if(s===null)Ro(e,t,l,Yu,n),Sp(e,l);else if(ev(s,e,t,n,l))l.stopPropagation();else if(Sp(e,l),t&4&&-1<P1.indexOf(e)){for(;s!==null;){var r=na(s);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var d=kl(r.pendingLanes);if(d!==0){var b=r;for(b.pendingLanes|=2,b.entangledLanes|=2;d;){var N=1<<31-Ct(d);b.entanglements[1]|=N,d&=~N}Sn(r),(we&6)===0&&(xu=Ot()+500,Gi(0))}}break;case 31:case 13:b=Ol(r,2),b!==null&&At(b,r,2),zu(),Fo(r,2)}if(r=ef(l),r===null&&Ro(e,t,l,Yu,n),r===s)break;s=r}s!==null&&l.stopPropagation()}else Ro(e,t,l,null,n)}}function ef(e){return e=Lc(e),tf(e)}var Yu=null;function tf(e){if(Yu=null,e=wl(e),e!==null){var t=f(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=h(t),e!==null)return e;e=null}else if(n===31){if(e=m(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Yu=e,null}function vp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(f0()){case ah:return 2;case ih:return 8;case Es:case h0:return 32;case sh:return 268435456;default:return 32}default:return 32}}var nf=!1,ml=null,gl=null,pl=null,Ji=new Map,Ii=new Map,yl=[],P1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sp(e,t){switch(e){case"focusin":case"focusout":ml=null;break;case"dragenter":case"dragleave":gl=null;break;case"mouseover":case"mouseout":pl=null;break;case"pointerover":case"pointerout":Ji.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ii.delete(t.pointerId)}}function Wi(e,t,n,l,s,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:r,targetContainers:[s]},t!==null&&(t=na(t),t!==null&&yp(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function ev(e,t,n,l,s){switch(t){case"focusin":return ml=Wi(ml,e,t,n,l,s),!0;case"dragenter":return gl=Wi(gl,e,t,n,l,s),!0;case"mouseover":return pl=Wi(pl,e,t,n,l,s),!0;case"pointerover":var r=s.pointerId;return Ji.set(r,Wi(Ji.get(r)||null,e,t,n,l,s)),!0;case"gotpointercapture":return r=s.pointerId,Ii.set(r,Wi(Ii.get(r)||null,e,t,n,l,s)),!0}return!1}function Ep(e){var t=wl(e.target);if(t!==null){var n=f(t);if(n!==null){if(t=n.tag,t===13){if(t=h(n),t!==null){e.blockedOn=t,dh(e.priority,function(){bp(n)});return}}else if(t===31){if(t=m(n),t!==null){e.blockedOn=t,dh(e.priority,function(){bp(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ku(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ef(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);qc=l,n.target.dispatchEvent(l),qc=null}else return t=na(n),t!==null&&yp(t),e.blockedOn=n,!1;t.shift()}return!0}function Np(e,t,n){Ku(e)&&n.delete(t)}function tv(){nf=!1,ml!==null&&Ku(ml)&&(ml=null),gl!==null&&Ku(gl)&&(gl=null),pl!==null&&Ku(pl)&&(pl=null),Ji.forEach(Np),Ii.forEach(Np)}function Vu(e,t){e.blockedOn===t&&(e.blockedOn=null,nf||(nf=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,tv)))}var Qu=null;function _p(e){Qu!==e&&(Qu=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){Qu===e&&(Qu=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],s=e[t+2];if(typeof l!="function"){if(tf(l||n)===null)continue;break}var r=na(n);r!==null&&(e.splice(t,3),t-=3,Dr(r,{pending:!0,data:s,method:n.method,action:l},l,s))}}))}function Ka(e){function t(N){return Vu(N,e)}ml!==null&&Vu(ml,e),gl!==null&&Vu(gl,e),pl!==null&&Vu(pl,e),Ji.forEach(t),Ii.forEach(t);for(var n=0;n<yl.length;n++){var l=yl[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<yl.length&&(n=yl[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&yl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var s=n[l],r=n[l+1],d=s[_t]||null;if(typeof r=="function")d||_p(n);else if(d){var b=null;if(r&&r.hasAttribute("formAction")){if(s=r,d=r[_t]||null)b=d.formAction;else if(tf(s)!==null)continue}else b=d.action;typeof b=="function"?n[l+1]=b:(n.splice(l,3),l-=3),_p(n)}}}function kp(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(d){return s=d})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function lf(e){this._internalRoot=e}$u.prototype.render=lf.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var n=t.current,l=Lt();gp(n,l,e,t,null,null)},$u.prototype.unmount=lf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;gp(e.current,2,null,e,null,null),zu(),t[ta]=null}};function $u(e){this._internalRoot=e}$u.prototype.unstable_scheduleHydration=function(e){if(e){var t=hh();e={blockedOn:null,target:e,priority:t};for(var n=0;n<yl.length&&t!==0&&t<yl[n].priority;n++);yl.splice(n,0,e),n===0&&Ep(e)}};var wp=a.version;if(wp!=="19.3.1")throw Error(c(527,wp,"19.3.1"));ae.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=g(t),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var nv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xu.isDisabled&&Xu.supportsFiber)try{ii=Xu.inject(nv),zt=Xu}catch{}}return Pi.createRoot=function(e,t){if(!o(e))throw Error(c(299));var n=!1,l="",s=mm,r=gm,d=pm;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError)),t=dp(e,1,!1,null,null,n,l,null,s,r,d,kp),e[ta]=t.current,Mo(e),new lf(t)},Pi.hydrateRoot=function(e,t,n){if(!o(e))throw Error(c(299));var l=!1,s="",r=mm,d=gm,b=pm,N=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(b=n.onRecoverableError),n.formState!==void 0&&(N=n.formState)),t=dp(e,1,!0,t,n??null,l,s,N,r,d,b,kp),t.context=mp(null),n=t.current,l=Lt(),l=Cc(l),s=tl(l),s.callback=null,nl(n,s,l),n=l,t.current.lanes=n,ui(t,n),Sn(t),e[ta]=t.current,Mo(e),new $u(t)},Pi.version="19.3.1",Pi}var Bp;function mv(){if(Bp)return uf.exports;Bp=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(a){console.error(a)}}return u(),uf.exports=dv(),uf.exports}var gv=mv();const pv=ly(gv),yv=`---
id: furina
title: 芙宁娜
subtitle: 枫丹的「大明星」 · 孤演五百年的「水神」扮演者
englishName: Furina de Fontaine
category: characters
region: 枫丹
era: 五百年前至今
status: 以凡人身份开启新生活（戏剧导演与演员）
aliases:
  - 芙宁娜·德·枫丹
  - 不休独舞的少女
  - 水神（曾扮演）
tags:
  - 枫丹
  - 水神预言
  - 罪人舞步旋
  - 凡人意志
featured: true
summary: 枫丹水神芙卡洛斯分离出神格后留下的「人性与肉身」。为了完成欺骗天理、拯救枫丹人的终极计划，她以凡人之躯孤身扮演高傲华丽的「水神」整整五百年，从未向任何人吐露真相。
quote:
  text: 只要扮演神明直到最后，大家就能得救……对吧？
  source: 芙宁娜 · 第四章·第五幕《罪人舞步旋》
infobox:
  身份: 芙卡洛斯的人性半身 / 现为枫丹知名戏剧导演
  真实本质: 受神格诅咒获得长生的纯粹凡人
  核心事件: [[罪人舞步旋|枫丹大审判]]、[[原始胎海]]预言危机
  神之眼: 水（卸任后在舞台演出中凭自身意志获得，见[[神之眼]]）
  关键羁绊: 芙卡洛斯、[[那维莱特]]、[[旅行者]]、克洛琳德
  初登场: 第四章·第一幕《白露与黑潮的序诗》
quests:
  - name: 第四章·第一至五幕（至《罪人舞步旋》）
    type: 魔神任务
    role: 核心主角
  - name: 司颂之章·第一幕《水的女儿》
    type: 传说任务
    role: 主角（重返舞台与获得神之眼）
references:
  - label: 中文原神Wiki - 芙宁娜
    url: https://wiki.biligame.com/ys/%E8%8A%99%E5%AE%81%E5%A8%9C
  - label: Genshin Impact Wiki - Furina
    url: https://genshin-impact.fandom.com/wiki/Furina
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「镜中人」的约定与五百年独舞

初代水神厄歌莉娅曾私自利用[[原始胎海]]之水将纯水精灵化为人类，因此触怒[[天理与四影|天理]]，招致了「枫丹人终将被海水溶解，唯余水神在神座上哭泣」的绝望预言。

继承神位的二代水神**芙卡洛斯**为了在实现预言表象的同时彻底拯救枫丹人，设计了一场长达五百年的惊天骗局：她将自己的神格与神力剥离并藏于「谕示裁定枢机」之中，而将自己渴望成为人类的肉身与人性留在现世——这便是**芙宁娜**。

镜中的芙卡洛斯向初生的芙宁娜立下诅咒与契约：只要神格仍在，芙宁娜便不会老死，但她必须**扮演一位完美、浮夸、全知全能的水神**，绝不能向世上任何人暴露自己的凡人身份，直到盛大的审判降临。

## 漫长煎熬与终极审判

五百年间，芙宁娜承受了常人难以想象的精神重压：
- 她没有神力，却必须在每次危机中强装镇定，暗中翻遍典籍寻找化解预言的办法；
- 她无法向任何人倾诉，甚至连朝夕相处的[[那维莱特]]与渴望帮助她的[[旅行者]]也必须隐瞒；
- 在[[罪人舞步旋]]的欧庇克莱歌剧院大审判上，面对全枫丹的质疑、与[[原始胎海]]之水直接接触的生死考验，她即便泪流满面、濒临崩溃，依然咬牙守住了最后的秘密。

正是因为她的坚守，天理的预言表象得以维系，芙卡洛斯得以在枢机内积蓄五百年的律偿混能，最终一举摧毁水神神座，将元素大权归还给[[那维莱特]]，令全体枫丹人化作真正的人类，彻底粉碎了灭世预言。

## 卸下重担，真正活着

大审判结束后，芙宁娜告别了沫芒宫，搬入普通公寓，开始以自己的意志生活。在传说任务《水的女儿》中，一度发誓不再登台的她为了拯救剧团而毅然代演《水的女儿》，在聚光灯下唱出了属于自己的心声——并在那一刻，凭借纯粹而炽烈的凡人愿望，获得了属于自己的水元素[[神之眼]]。

> [!LORE]
> [[那维莱特]]在角色语音中对芙宁娜给予了最高规格的礼赞，甚至将其坚韧的灵魂称为值得铭刻于史册的「神圣」。尽管她从未拥有神格，但她以凡人之躯扛起了神明的职责。
`,bv=`---
id: nahida
title: 纳西妲
subtitle: 小吉祥草王 · 尘世七执政「布耶尔」
englishName: Nahida / Buer
category: characters
region: 须弥
era: 五百年前坎瑞亚灾变至今
status: 现世执政（须弥草之神）
aliases:
  - 小吉祥草王
  - 布耶尔
  - 智慧之神
tags:
  - 尘世七执政
  - 须弥
  - 世界树
  - 梦境
featured: true
summary: 须弥的现任草之神，是五百年前大慈树王为净化世界树而折下最纯净的一枝所化。虽遭教令院囚禁于净善宫五百年，却始终以慈悲与好奇凝视人间，最终重掌须弥、守护世界树。
quote:
  text: 梦境是智慧的摇篮，而我愿意倾听每一个孩子的心声。
  source: 纳西妲 · 须弥主线
infobox:
  身份: 小吉祥草王 / 智慧之神（[[尘世七执政]]）
  起源: [[大慈树王]]从[[世界树]]折下的纯净新枝
  核心理念: 智慧、共情与生灵的自主成长
  神之心去向: 与「博士」交易换取关于「虚假之天」与[[降临者]]的情报（见[[神之心]]）
  关键羁绊: [[大慈树王]]、[[旅行者]]、[[流浪者]]、迪娜泽黛
  初登场: 第三章·第二幕《千朵玫瑰带来的黎明》
quests:
  - name: 第三章·第二至五幕《千朵玫瑰带来的黎明》至《虚空鼓动，劫火高扬》
    type: 魔神任务
    role: 核心主角
  - name: 间章·第三幕《倾落伽蓝》
    type: 魔神任务
    role: 关键引导者（庇护与重塑流浪者）
  - name: 智慧主之章·第一至二幕《余温》《归乡》
    type: 传说任务
    role: 主角（阿佩普绿洲与元素生命）
references:
  - label: 中文原神Wiki - 纳西妲
    url: https://wiki.biligame.com/ys/%E7%BA%B3%E8%A5%BF%E5%A6%B2
  - label: Genshin Impact Wiki - Nahida
    url: https://genshin-impact.fandom.com/wiki/Nahida
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 诞生与五百年囚禁

五百年前[[坎瑞亚]]灾变爆发时，[[禁忌知识]]涌入[[世界树]]，导致须弥的前任草神[[大慈树王]]也受到污染。为了彻底根除污染，大慈树王从世界树折下最纯净的一枝，创造了作为自己「轮回」的新生草神——**纳西妲**。

然而，当须弥教令院的贤者们在灾后找到幼小的纳西妲时，失望于她未能立刻展现出前任神明的伟力，遂将她软禁于「净善宫」中长达五百年。贤者们利用[[虚空终端]]垄断知识，甚至暗中联合[[愚人众]]「博士」，企图将[[流浪者|散兵]]改造成人工神明「正机之神」以取代她。

尽管身陷囹圄，纳西妲从未怨恨子民。她通过梦境与虚空连接，默默守护着须弥人（包括身患魔鳞病的少女迪娜泽黛），甚至借用[[凯瑟琳|凯瑟琳（须弥）]]的意识体在暗中行动。

## 净善宫解放与世界树告别

在[[旅行者]]、艾尔海森、赛诺、迪希雅与妮露等人的合力营救下，纳西妲打破了花神诞祭的百余次梦境轮回，粉碎了教令院的造神阴谋。随后，她携[[旅行者]]进入[[世界树]]深处，与[[大慈树王]]最后的残留意识相见。

为了彻底清除世界树中的[[禁忌知识]]，大慈树王请求纳西妲将自己从世界树中彻底抹除。在含泪完成这一抉择后，全提瓦特忘却了大慈树王的存在，世界树将一切历史改写为「小吉祥草王消耗力量变小」。唯有作为[[降临者]]的[[旅行者]]记得真相。

## 智慧之神的决断与「博士」博弈

夺回须弥政权后，纳西妲果断关闭了剥夺人类做梦权利的[[虚空终端]]。面对[[愚人众]]第二席执行官「博士」的威逼，她以毁灭[[神之心]]唤醒沉睡天理作为博弈筹码，成功迫使博士销毁所有切片，并以雷、草两颗神之心换取了关于「提瓦特的星空是虚假的」以及[[降临者]]顺位的绝密情报。

在《倾落伽蓝》中，纳西妲展现出超越偏见的包容与远见：她提前以童话隐喻备份了[[流浪者]]的记忆，在世界树改写后仍协助他找回自我，并将其纳为须弥的「幕后助力」。
`,vv=`---
id: neuvillette
title: 那维莱特
subtitle: 枫丹最高审判官 · 完全之水龙王
englishName: Neuvillette
category: characters
region: 枫丹
era: 远古龙王转世至现世
status: 现世执政（执掌枫丹与完整水元素大权）
aliases:
  - 最高审判官
  - 水龙王
  - 莱维坦（古称关联）
tags:
  - 七大龙王
  - 枫丹
  - 原始胎海
  - 罪人舞步旋
featured: false
summary: 枫丹廷一丝不苟的最高审判官，真实身份是远古七大元素龙王之一「水之龙」的人形转世。在枫丹大审判中从芙卡洛斯手中重获完整的水元素古龙大权，以宽恕与公正守护枫丹。
quote:
  text: 我宣布，你们的罪孽已被赦免。
  source: 那维莱特 · 第四章·第五幕《罪人舞步旋》
infobox:
  身份: 枫丹最高审判官 / 完全之水龙王
  种族本质: 元素龙王（以人形转世）
  核心权能: 完整的水元素古龙大权（脱离神座体系）
  神之心态度: 视[[神之心]]为第三[[降临者]]遗骨与灾厄之源，将其赠予「仆人」
  关键羁绊: 芙卡洛斯、[[芙宁娜]]、美露莘一族、卡萝蕾、[[旅行者]]
  初登场: 第四章·第一幕《白露与黑潮的序诗》
quests:
  - name: 第四章·第一至五幕（至《罪人舞步旋》）
    type: 魔神任务
    role: 核心主角与最终执行者
  - name: 潮涌之章·第一幕《往日留痕》
    type: 传说任务
    role: 主角（美露莘融入人类社会的历史）
references:
  - label: 中文原神Wiki - 那维莱特
    url: https://wiki.biligame.com/ys/%E9%82%A3%E7%BB%B4%E8%8E%B1%E7%89%B9
  - label: Genshin Impact Wiki - Neuvillette
    url: https://genshin-impact.fandom.com/wiki/Neuvillette
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 古龙转世与人类社会

在[[天理与四影|原初之人]]降临之前，提瓦特由七大元素龙王统御，而初代水龙王曾是[[原始胎海]]与万物生命的心脏。原初之人夺取龙王大权并建立[[尘世七执政]]的神座后，水龙王的权能被封印于水神神座之中。

数百年后，新一代水龙王却违背了龙族原本的形态，**以人类男子的形象降生于世**（如[[渊下宫]]预言所言，因为纯血龙蜥已不复存在）。对自身存在意义感到迷茫的他，受二代水神芙卡洛斯之邀来到枫丹廷，担任了长达四百余年的最高审判官。

芙卡洛斯邀请他的真正用意，是希望这位本该仇视篡位者与人类的古龙，能够在漫长的审判与共处中**真正理解并爱上人类**。

## 美露莘的庇护者

在传说任务《往日留痕》中，那维莱特的过往得以揭晓：四百年前，他将诞生于厄里那斯体内的奇异生灵「美露莘」带入枫丹廷，并力排众议赋予她们公民身份。即便挚友卡萝蕾为平息人类偏见而悲壮牺牲，那维莱特仍坚定守护着美露莘与枫丹的律法公正。

## 重获古龙大权与赦免枫丹

在[[罪人舞步旋]]的高潮中，芙卡洛斯以积蓄五百年的律偿混能摧毁了水神神座，将原本属于龙族的**完整水元素大权**物归原主。

重登「完全之龙」之位的那维莱特，不仅拥有了足以对抗吞星之鲸与[[原始胎海]]的至高权柄，更兑现了芙卡洛斯的期许——他选择站在人类这一边，以水龙王的权能改写了全体枫丹人的血液，**宣告赦免了厄歌莉娅与枫丹人的「原罪」**。

> [!LORE]
> 重获完整大权后的那维莱特在角色故事中明确表示，自己已不再是七神秩序的附庸，终有一日他将对窃取龙族权柄的[[天理与四影|天理]]与诸神展开「审判」。不过，对于[[芙宁娜]]与枫丹子民，他选择了永恒的守护。
`,Sv=`---
id: raiden-ei
title: 雷电影
subtitle: 稻妻的雷之神 · 尘世七执政「巴尔泽布」
englishName: Raiden Ei / Beelzebul
category: characters
region: 稻妻
era: 魔神战争至今
status: 现世执政（统御稻妻）
aliases:
  - 巴尔泽布
  - 雷电将军
  - 影
  - 御建鸣神主尊大御所大人
tags:
  - 尘世七执政
  - 稻妻
  - 永恒
  - 坎瑞亚灾变
featured: false
summary: 稻妻的现任雷之神，与已故的双生姐姐雷电真共同统治稻妻的「影武者」。五百年前的坎瑞亚灾变令她痛失姐姐与挚友，从此将意识封入一心净土，试图以绝对静止的「永恒」对抗磨损与失去。
quote:
  text: 唯有永恒，才最接近天理。
  source: 雷电影 · 稻妻主线
infobox:
  身份: 稻妻雷之神（[[尘世七执政]]）
  双生姊妹: 雷电真（初代雷神「巴尔」，已逝）
  核心理念: 永恒（从「静止的永恒」转向「在变化中前行的永恒」）
  造物: [[流浪者|倾奇者（原型人偶）]]、雷电将军人偶
  神之心去向: 早年交予八重神子保管，后被换予[[愚人众]]（见[[神之心]]）
  关键羁绊: 雷电真、八重神子、狐斋宫、御舆千代、笹百合
  初登场: 第二章·第二幕《无念无想，泡影断灭》
quests:
  - name: 第二章·第二至三幕《无念无想，泡影断灭》《千手百眼，天下人间》
    type: 魔神任务
    role: 核心对手与转变者
  - name: 天下人之章·第一幕《泡影照浮世》
    type: 传说任务
    role: 主角
  - name: 天下人之章·第二幕《须臾百梦》
    type: 传说任务
    role: 主角（与过去告别、神樱树真相）
references:
  - label: 中文原神Wiki - 雷电影
    url: https://wiki.biligame.com/ys/%E9%9B%B7%E7%94%B5%E5%B0%86%E5%86%9B
  - label: Genshin Impact Wiki - Raiden Ei
    url: https://genshin-impact.fandom.com/wiki/Raiden_Ei
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 双生魔神与「影武者」

世人皆知稻妻由「雷电将军」统御，却鲜少有人知晓其背后是一对双生魔神——姐姐**雷电真（巴尔）**与妹妹**雷电影（巴尔泽布）**。

魔神战争时期，擅长武艺的影为真扫清一切敌手，甚至不惜自毁肉身以助真登上神座；真则在成为雷神后重塑了影的身躯。二人一明一暗：真以「须臾」之美治理人间，影则化作她的影子守护稻妻，斩杀魔神奥罗巴斯（见[[渊下宫]]）与雷鸟卡帕奇莉（见[[鹤观]]）。

## 五百年前的崩塌与「静止的永恒」

五百年前的[[坎瑞亚]]灾变彻底改变了影的一生。

- 挚友狐斋宫被漆黑污秽吞噬（后化作[[神樱大祓]]中的[[花散里]]）；
- 挚友御舆千代因深渊侵蚀发狂，被影亲手斩断一臂后失踪；
- 最致命的打击是，姐姐雷电真独自瞒着影奔赴坎瑞亚，待影赶到时，真已在怀中消逝。

在目睹了前进带来的毁灭（坎瑞亚的覆灭）与[[磨损]]夺走一切的恐惧后，影决意追求**「绝对静止的永恒」**。她运用坎瑞亚遗留的人偶技术制造了原型人偶（即后来的[[流浪者]]）与最终的「雷电将军」人偶，将自己的意识封入「一心净土」，企图让稻妻永远停留在不再失去的时刻。

## 从「眼狩令」到「须臾百梦」

在[[愚人众]]的暗中推动下，稻妻颁布「眼狩令」与锁国令，强行收缴子民的[[神之眼]]以抹除「可能招致变数的愿望」。在[[旅行者]]与八重神子的努力下，聚集了稻妻众人愿望的「千手百眼神像」震撼了一心净土，令影正视了自己逃避变化的执念。

在传说任务《须臾百梦》中，影在意识空间与代表着过去固执己见的「雷电将军」人偶鏖战五百年，最终赢得胜利。随后，她开启了雷电真留下的梦想一心最终意识空间——原来在五百年前，真借助[[天理与四影|时之执政·伊斯塔露]]的力量种下了神樱树的种子，使其跨越时间在过去便扎根稻妻、净化污秽。

至此，雷电影真正理解了姐姐所言的「永恒」：**并非停滞不前，而是在无尽的须臾与变化中，依然铭记前行的梦想。**
`,Ev=`---
id: traveler
title: 旅行者
subtitle: 跨越星海的第四降临者 · 提瓦特的见证者
englishName: Traveler (Aether / Lumine)
category: characters
region: 提瓦特全域
era: 坎瑞亚灾变前至现世
status: 旅途进行中
aliases:
  - 空
  - 荧
  - 第四降临者
  - 荣誉骑士
  - 初贤
  - 提瓦特的见证者
tags:
  - 降临者
  - 主角
  - 双子
  - 世界树
featured: true
summary: 来自世界之外的双子之一。在五百年前试图离开提瓦特时遭「天理的维系者」阻拦并与血亲失散，沉睡数百年后于蒙德苏醒，与派蒙结伴踏上巡礼七国、探寻世界真相与重逢血亲的旅途。
quote:
  text: 维系者正在死去，创造者尚未到来。但世界不会再度灼烧，因为你将登上「神」之座。
  source: 角色故事 · 介绍文本
infobox:
  身份: 来自世界之外的旅人 / [[降临者|第四降临者]]
  同行者: 派蒙
  关键羁绊: 血亲（深渊王子/公主）、[[戴因斯雷布]]、[[尘世七执政]]
  世界树记录: 无记录（不受[[世界树]]篡改影响）
  初登场: 序章·第一幕《捕风的异乡人》
quests:
  - name: 序章至第五章 全部主线剧情
    type: 魔神任务
    role: 主角与见证者
  - name: 旅人章《我们终将重逢》《回响渊底的安魂曲》《卡利贝尔》《睡前故事》
    type: 魔神任务
    role: 核心当事人
  - name: 森林书、神樱大祓、水仙十字等大型世界任务
    type: 世界任务
    role: 参与者与记录者
references:
  - label: 中文原神Wiki - 旅行者
    url: https://wiki.biligame.com/ys/%E6%97%85%E8%A1%8C%E8%80%85
  - label: Genshin Impact Wiki - Traveler
    url: https://genshin-impact.fandom.com/wiki/Traveler
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 身份与世界观地位

旅行者（双子中的**空**或**荧**）并非诞生于[[提瓦特]]的生灵，而是跨越诸多世界、最终坠落于此的星海旅人。在[[愚人众]]的情报与[[纳西妲]]的考证中，旅行者被明确归类为**第四[[降临者]]**。

作为真正的降临者，旅行者具备两项极其特殊的性质：
1. **独立于[[世界树]]的记忆**：当[[大慈树王]]被彻底抹除、或[[流浪者]]企图自我删除时，全提瓦特的生灵与文献都随之改写，唯有旅行者保留着未被篡改的「真实记忆」。正如[[钟离]]所言，旅行者是能够铭记历史、超越[[磨损]]的「见证者」。
2. **无须[[神之眼]]的元素共鸣**：旅行者仅凭触碰七天神像即可引导元素力，且对[[禁忌知识]]与深渊侵蚀具有罕见的净化与抗性。

> [!LORE]
> 在魔神任务《虚空鼓动，劫火高扬》尾声，[[纳西妲]]指出：旅行者的血亲却被[[世界树]]记录为提瓦特的一员，且其旅程的终点似乎指向[[坎瑞亚]]。这一反常差异成为全剧最核心的悬念之一。

## 剧情经历脉络

### 坠落与分离（五百年前）

双子原本在[[坎瑞亚]]覆灭前夕抵达提瓦特。血亲比旅行者更早苏醒，亲眼目睹了[[坎瑞亚]]的繁华与毁灭。当血亲唤醒旅行者并试图共同离开这个世界时，二人在高天之上遭到「[[天理与四影|天理的维系者]]」（空之执政阿斯莫代）的拦截。旅行者失去原本的力量，被封印并沉睡了约五百年。

### 七国巡礼与世界真相

苏醒后，旅行者在蒙德海边钓起派蒙，开始了以寻找血亲为起点的七国之旅：

- **蒙德与璃月**：协助[[温迪]]平息风魔龙之乱；在璃月见证[[钟离]]通过送仙典仪将神治交棒于人治，并在[[层岩巨渊]]与[[戴因斯雷布]]重逢，首次直面坎瑞亚遗民化作丘丘人的残酷真相。
- **稻妻与须弥**：在稻妻直面[[雷电影]]的「永恒」执念，并见证了[[神樱大祓]]与[[鹤观]]的往昔；在须弥解救[[纳西妲]]、关闭[[虚空终端]]、见证[[大慈树王]]最后的告别，也参与了[[森林书]]中兰那罗关于「记忆与遗忘」的史诗。
- **枫丹与纳塔**：在枫丹卷入「[[原始胎海]]」预言与[[罪人舞步旋]]的终极审判，见证[[芙宁娜]]五百年的孤演与[[那维莱特]]重掌水之大权；随后深入纳塔，与火神及[[卡皮塔诺]]等人共同对抗深渊对夜神之国的侵蚀。

## 与血亲的立场分歧

在《我们终将重逢》与《睡前故事》中，旅行者与已成为「深渊教团」领袖的血亲短暂重逢。血亲并未随旅行者离开，而是留下意味深长的嘱托：「**去走到旅途的终点吧，当你用自己的双眼见证一切，便会理解我的选择。**」

随着旅途深入，旅行者逐渐意识到，自己不仅是寻亲的异乡人，更是被各方势力——包括[[天理与四影|天理]]、[[愚人众]]、深渊教团与[[尘世七执政]]——寄予厚望的「变数」。
`,Nv=`---
id: venti
title: 温迪
subtitle: 蒙德城的吟游诗人 · 尘世七执政「巴巴托斯」
englishName: Venti / Barbatos
category: characters
region: 蒙德
era: 约 2600 年前至今
status: 活跃（以吟游诗人身份游历蒙德）
aliases:
  - 巴巴托斯
  - 风神
  - 卖唱的
  - 风之精灵
tags:
  - 尘世七执政
  - 蒙德
  - 自由
  - 千风
featured: true
summary: 蒙德城中嗜酒爱诗的吟游诗人，真实身份是最初仅为一缕元素精灵、推翻烈风高塔后登上神座的风之神「巴巴托斯」。信奉「由人自主的自由」，是现存最古老的尘世七执政之一。
quote:
  text: 飞翔吧，飞翔吧，就像飞鸟那样。代我看看这个世界，代我飞到高天之上。
  source: 温迪 · 角色故事与《若你困于无风之地》
infobox:
  身份: 吟游诗人 / 风之神（[[尘世七执政]]）
  原初形态: 「千风」中的一缕微小风精灵
  核心理念: 自由（不以神权统治子民）
  神之心去向: 被[[愚人众]]执行官「女士」强行夺走（见[[神之心]]）
  关键羁绊: 无名少年（故友）、特瓦林、[[钟离]]、[[天理与四影|时之执政伊斯塔露]]
  初登场: 序章·第一幕《捕风的异乡人》
quests:
  - name: 序章·第一至三幕《捕风的异乡人》《为了没有眼泪的明天》《巨龙与自由之歌》
    type: 魔神任务
    role: 核心主角
  - name: 歌仙之章·第一幕《若你困于无风之地》
    type: 传说任务
    role: 主角
references:
  - label: 中文原神Wiki - 温迪
    url: https://wiki.biligame.com/ys/%E6%B8%A9%E8%BF%AA
  - label: Genshin Impact Wiki - Venti
    url: https://genshin-impact.fandom.com/wiki/Venti
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 出身与封神之路

在魔神战争时期的旧蒙德，大地被「烈风的魔神」迭卡拉庇安的高塔与狂风笼罩。彼时的巴巴托斯并非强大的魔神，只是「千风」之中一缕微不足道的风精灵。

他在高塔之下结识了一位渴望见到天空与飞鸟的**无名吟游少年**。少年怀抱竖琴，与阿莫斯、红发战士以及风精灵一同发动了反抗高塔暴政的起义。最终迭卡拉庇安陨落，高墙崩塌，但无名少年也在战火中牺牲。

继承了众人祈愿与魔神神力的风精灵登上了神座，成为[[尘世七执政]]之一。他没有选择保留原本的形态，而是化作**无名少年的模样**，以此铭记故友未竟的梦想。

## 治国理念与历史抉择

登上神座后，巴巴托斯以神风削平山岳、吹散冰雪，将蒙德改造为温暖宜居的牧歌之城。然而，为了防止自己成为下一个暴君，他做出了令世人惊叹的决定——**离开蒙德，将国家的命运完全交还给人类**。

- **旧贵族时代（约千年前）**：当劳伦斯家族等旧贵族建立奴隶制、玷污「自由」之名时，巴巴托斯从沉睡中苏醒，暗中协助角斗士温妮莎推翻暴政，促成了西风骑士团的建立。
- **坎瑞亚灾变与杜林之战（五百年前）**：[[坎瑞亚]]灾变期间，炼金巨龙杜林袭击蒙德。温迪唤醒东风之龙特瓦林共同迎敌，最终将杜林葬于龙脊雪山，但特瓦林也因沾染毒血而陷入漫长沉睡。

## 现世剧情与隐秘考据

在[[旅行者]]抵达蒙德时，受深渊教团蛊惑而苏醒的特瓦林化作「风魔龙」。温迪与旅行者、琴、迪卢克携手净化了特瓦林的毒血，却在教堂外遭到[[愚人众]]第八席执行官「女士」的伏击，失去了[[神之心]]。

> [!THEORY]
> 温迪的设定中隐藏着诸多指向提瓦特高层隐秘的线索：他自称诞生于「时间与风的丝线」之中，而蒙德自古便有「风带来故事的种子，时间使之发芽」的谚语，暗示其与[[天理与四影|时之执政·伊斯塔露]]存在深厚渊源。此外，面对「女士」夺取神之心时温迪近乎「克制」的反应，也常被考据者解读为他对天空岛体系的疏离态度。

在传说任务《若你困于无风之地》中，温迪展现了作为风神最温柔的一面：他聆听着假冒冒险家斯坦利内心深处对亡友的愧疚，并以风神之名接引了亡友汉斯·亚齐博尔德的灵魂。
`,_v=`---
id: wanderer
title: 流浪者
subtitle: 无名无姓的浪客 · 曾为愚人众第六席「散兵」
englishName: Wanderer (Scaramouche / Kunikuzushi)
category: characters
region: 须弥
era: 约 400—500 年前至今
status: 现世游历（寄居须弥，协助纳西妲）
aliases:
  - 散兵
  - 国崩
  - 倾奇者
  - 斯卡拉姆齐
  - 阿帽
tags:
  - 愚人众
  - 稻妻
  - 须弥
  - 世界树
featured: false
summary: 雷电影以坎瑞亚人偶技术制造的初代神明容器原型。历经三次刻骨铭心的「背叛」后加入愚人众成为第六席「散兵」，在须弥造神计划败北后试图借世界树抹除自身存在，最终在纳西妲与旅行者的帮助下直面过往、获得新生。
quote:
  text: 无心之人，何必在乎世间的虚名？
  source: 流浪者 · 间章·第三幕《倾落伽蓝》
infobox:
  身份: 须弥因论派客座学者（阿帽）/ 原[[愚人众]]执行官第六席
  创造者: [[雷电影]]
  关键转折: 踏鞴砂悲剧、须弥正机之神战败、[[世界树]]自我抹除事件
  神之眼: 风（直面记忆与罪孽后觉醒，见[[神之眼]]）
  关键羁绊: [[雷电影]]、[[纳西妲]]、丹羽久秀、[[旅行者]]、博士
  初登场: 活动《未归的熄星》（主线初登场于稻妻）
quests:
  - name: 第三章·第三至五幕（须弥主线造神篇）
    type: 魔神任务
    role: 核心反派（正机之神）
  - name: 间章·第三幕《倾落伽蓝》
    type: 魔神任务
    role: 绝对主角（世界树改写与自我重塑）
references:
  - label: 中文原神Wiki - 流浪者
    url: https://wiki.biligame.com/ys/%E6%B5%81%E6%B5%AA%E8%80%85
  - label: Genshin Impact Wiki - Wanderer
    url: https://genshin-impact.fandom.com/wiki/Wanderer
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 人偶的诞生与「三次背叛」

约五百年前，[[雷电影]]为了探索制造永恒容器的技术，造出了第一个原型人偶。然而这个人偶在沉睡中流下了眼泪，影认为他过于脆弱，不忍毁弃，便封印其力量并将其安置于借景之馆。

苏醒后的人偶以「倾奇者」之名走入稻妻踏鞴砂，却在命运与阴谋的捉弄下，体会了彻骨的「三次背叛」：
1. **第一次（神明的抛弃）**：在他眼中，创造者[[雷电影]]因他软弱而将其遗弃。
2. **第二次（挚友的「背叛」）**：踏鞴砂御影炉心事故中，待他如亲人的丹羽久秀实则被[[愚人众]]「博士」暗杀并挖出心脏，博士却伪造了「丹羽畏罪潜逃并遗弃人偶」的假象，令倾奇者彻底心死。
3. **第三次（凡人生命的脆弱）**：他与一名患病小男孩约定相伴，却眼睁睁看着孩童病逝。

心灰意冷的他自名「国崩」，摧毁了雷电五传中的数脉，最终加入[[愚人众]]，成为第六席执行官「散兵」。

## 虚假之天与须弥造神

散兵是最早向[[旅行者]]揭露「**提瓦特的星空是虚假的**」这一惊天秘密的角色之一（《未归的熄星》）。在稻妻夺取雷神[[神之心]]后，他叛离愚人众并与「博士」合作，试图借须弥教令院与[[虚空终端]]之力登上神座，化作「正机之神」以填补内心缺失的「心脏」。

然而，他在[[旅行者]]与[[纳西妲]]的百余次梦境推演中落败，失去了神之心与神位。

## 世界树自我抹除与新生

在魔神任务间章《倾落伽蓝》中，得知踏鞴砂惨剧全是「博士」一手策划的散兵，在绝望与赎罪的冲动下跃入[[世界树]]，试图**抹除「国崩」与「散兵」在历史上的一切痕迹**，以期挽救丹羽与故人。

> [!LORE]
> 《倾落伽蓝》揭示了[[世界树]]改写的铁律：**世界树只能改写记忆与文献记录，却无法改变已经发生的历史事实**（类似于「砸碎的花瓶不会因为忘却砸碎者而复原」）。踏鞴砂的死难者并未复活，只是世人不再记得「散兵」之名，愚人众第六席自此被认为「空缺了数百年」。

抹除记忆后变成纯净浪客的他，在[[旅行者]]与[[纳西妲]]（她提前以「小猫童话」形式绕过世界树机制备份了他的记忆）的引导下，选择主动接纳过去所有的痛苦与罪孽，在刹那间觉醒了风元素[[神之眼]]，并以旅行者赐予的新名字开启了「流浪者」的人生。
`,kv=`---
id: zhongli
title: 钟离
subtitle: 往生堂客卿 · 尘世七执政「摩拉克斯」
englishName: Zhongli / Morax
category: characters
region: 璃月
era: 约 6000 年前至今
status: 隐居人间（已卸任岩之神位）
aliases:
  - 岩王帝君
  - 摩拉克斯
  - 契约之神
  - 武神
  - 历史之神
tags:
  - 尘世七执政
  - 璃月
  - 契约
  - 磨损
featured: true
summary: 璃月港「往生堂」博学儒雅的客卿，真实身份为守护璃月逾三千七百年的岩之神「摩拉克斯」。以「契约」为绝对准则，在送仙典仪后功成身退，将璃月的未来正式交付给人类。
quote:
  text: 欲买桂花同载酒……只可惜故人，何日再见呢？
  source: 钟离 · 角色闲聊语音
infobox:
  身份: 往生堂客卿 / 原岩之神（[[尘世七执政]]）
  核心理念: 契约（食言者当受食岩之罚）
  神之心去向: 以「终结一切契约的契约」交易予冰之女皇（见[[神之心]]）
  关键羁绊: 归终、若陀龙王、魈、萍姥姥、[[温迪]]、[[旅行者]]
  初登场: 第一章·第二幕《辞行久远之躯》
quests:
  - name: 第一章·第二至三幕《辞行久远之躯》《迫近的客星》
    type: 魔神任务
    role: 引导者与幕后布局者
  - name: 古闻之章·第一幕《盐花》
    type: 传说任务
    role: 主角（盐之魔神赫乌莉亚考据）
  - name: 古闻之章·第二幕《匪石》
    type: 传说任务
    role: 主角（若陀龙王与磨损）
references:
  - label: 中文原神Wiki - 钟离
    url: https://wiki.biligame.com/ys/%E9%92%9F%E7%A6%BB
  - label: Genshin Impact Wiki - Zhongli
    url: https://genshin-impact.fandom.com/wiki/Zhongli
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 远古征程与建国史诗

在现存的[[尘世七执政]]中，摩拉克斯是最为古老的一位，其生平跨越了逾六千年的漫长岁月。在魔神战争爆发前，他与尘之魔神「归终」、炉灶之魔神「马克修斯」及众仙人共同在归离原建立城邦，庇护先民。

然而残酷的魔神战争吞噬了归离原，归终战死，摩拉克斯率领子民南迁至天衡山以南，建立了**璃月港**。作为拥有「武神」之名的最强魔神之一，他以岩枪镇压漩涡之魔神奥赛尔于孤云阁，与岩龙王若陀结下千年挚友之契，铸就提瓦特通用货币「摩拉」，并以严明的「契约」秩序维系了璃月三千七百年的繁荣。

## 磨损之痛与「退位」抉择

尽管贵为岩之神，摩拉克斯同样无法逃脱天理施加于长生种的宿命——[[磨损]]。

- 他亲眼目睹挚友若陀龙王因磨损而疯狂，不得不亲手将其封印于伏龙树下；
- 他送别了归终、弥怒、伐难等无数战友与夜叉；
- 他在漫长的时光中感受到属于「神治」的时代终将走向尽头。

因此，在现世的请仙典仪上，钟离与[[愚人众]]执行官「女士」及冰之女皇定下了「终结一切契约的契约」：他假死脱身，默许「公子」释放奥赛尔，以此考验璃月七星、千岩军与仙人是否具备在没有岩王帝君的情况下守护璃月的能力。当人类以群玉阁镇压魔神后，钟离欣慰地交出[[神之心]]，正式开启璃月的「人治时代」。

## 见证者与不可言说的契约

在传说任务《盐花》与《匪石》中，钟离反复强调「历史需要被铭记」。然而，当[[旅行者]]追问五百年前[[坎瑞亚]]灾变的真相时，钟离却表示自己早在一切开始之前便签下了一份契约，**无法吐露关于那场灾变的隐秘**。

> [!LORE]
> 钟离对[[旅行者]]寄予了独特的托付：「你是见证者，只要你记得，提瓦特的历史就不会真正被抹去。」这句话在须弥主线揭露[[世界树]]篡改机制后，显露出惊人的深意——只有身为[[降临者]]的旅行者，才能成为真正的「记录者」。
`,wv=`---
id: descenders
title: 降临者
subtitle: 拥有匹敌世界之意志的外来者 · 超脱世界树与命运之人
englishName: Descenders
category: concepts
region: 提瓦特全域
era: 原初降临至今
status: 现已知共存在四位降临者
aliases:
  - 外来者
  - 超越世界之意志
tags:
  - 世界观核心
  - 旅行者
  - 神之心
  - 水仙十字结社
featured: false
summary: 并非所有来自提瓦特之外的生灵都被称为「降临者」。唯有来自世界之外、且拥有足以「创造、毁灭、维系或保护整个世界」的庞大意志的存在，才配称降临者。他们独立于世界树之外，是唯一能真正改写提瓦特命运的变数。
quote:
  text: 并非所有来自世界之外的存在都是「降临者」……唯有拥有足以匹敌整个世界之「意志」的人，才被称为降临者。
  source: 雷内 · 水仙十字结社研究笔记
infobox:
  第一降临者: [[天理与四影|原初之人「法涅斯」]]（推测）
  第二降临者: 第二王座（引发葬火之战，推测与第一降临者合作或重塑秩序）
  第三降临者: 早已陨落，其遗骨被制成七颗[[神之心]]
  第四降临者: [[旅行者]]（空 / 荧）
  重要例外: 旅行者的血亲被[[世界树]]记录为提瓦特本土存在，不被愚人众归为降临者
references:
  - label: 中文原神Wiki - 降临者
    url: https://wiki.biligame.com/ys/%E9%99%8D%E4%B8%B4%E8%80%85
  - label: Genshin Impact Wiki - Descenders
    url: https://genshin-impact.fandom.com/wiki/Descender
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 概念定义与「意志」的门槛

「降临者」这一绝密概念最初由[[愚人众]]的情报系统提出，并在须弥主线尾声由[[纳西妲]]转述给[[旅行者]]。随后，枫丹的天才学者[[雷内]]在研究笔记中进一步揭示了降临者的核心定义：

**并非仅仅「来自世界之外」就能成为降临者。** 提瓦特历史上曾有诸多来自星海的外来者（例如被坎瑞亚召唤的异界来客、乃至深渊魔兽），但绝大多数都被提瓦特的法则同化或排斥。唯有具备**「足以匹敌整个世界之意志」**的极少数存在，才会被归类为降临者。

## 四位降临者档案

根据目前主线剧情与考据文本的拼图，提瓦特历史上共确认出现过四位降临者：

1. **第一降临者**：普遍考据认为即《[[日月前事]]》中的**「原初之人」法涅斯**（现行[[天理与四影|天理]]秩序的缔造者）。
2. **第二降临者**：在「葬火之年」降临的强大外来者，曾与第一降临者爆发撼动天地的战争。在[[那维莱特]]的角色故事中提到，第一降临者在重伤后与「后来者」一同利用第三降临者的遗骨制造了[[神之心]]。
3. **第三降临者**：身份至今成谜，但其在远古陨落后，**遗骨被分割制成了七颗[[神之心]]**，用以压制和疏导提瓦特的暴烈元素力。
4. **第四降临者**：**[[旅行者]]**。完全不受[[世界树]]记录与篡改，能够铭记[[大慈树王]]与[[流浪者]]的真实历史，也是各方势力寄望于打破既定命运的关键棋子。

> [!THEORY]
> 为何同为星海双子，[[旅行者]]是第四降临者，而其**血亲**却被[[世界树]]清晰记录、甚至在「坎瑞亚旅程」终点留下足迹？主流考据推测，血亲可能在五百年前通过某种仪式（如坎瑞亚的召唤或命运织机）与提瓦特世界产生了深度绑定，或被某种力量「写入」了世界树之中。
`,Tv=`---
id: erosion
title: 磨损
subtitle: 天理施加于长生种的宿命 · 时间对记忆、情感与理智的无情侵蚀
englishName: Erosion
category: concepts
region: 提瓦特全域
era: 伴随时间流逝永存
status: 持续作用于所有魔神、古龙、仙人与不死诅咒者
aliases:
  - 时间的磨损
tags:
  - 世界观核心
  - 钟离
  - 雷电影
  - 戴因斯雷布
featured: false
summary: 提瓦特世界观中天理设定的自然法则之一：凡是拥有漫长寿命的生灵（魔神、元素龙、仙人、乃至身负不死诅咒的坎瑞亚人），都终将在无尽岁月中逐渐忘却珍视之人、丧失自我与理智，最终走向疯狂或虚无。
quote:
  text: 磨损，是世界强加于我的法则。哪怕强如岩王帝君，也无法逃脱。
  source: 钟离 · 古闻之章·第二幕《匪石》
infobox:
  提出者: [[钟离]]（古闻之章第二幕）
  作用对象: 魔神（[[尘世七执政]]）、古龙（如若陀龙王）、仙人、不死诅咒者（[[戴因斯雷布]]）
  对抗方式: 雷电影的「一心净土」、[[戴因斯雷布]]的未知抑制物、将记忆托付给「见证者」[[旅行者]]
  深层意义: 推动钟离退位、雷电影追求永恒、以及诸多长生种悲剧的核心哲学母题
references:
  - label: 中文原神Wiki - 磨损
    url: https://wiki.biligame.com/ys/%E7%A3%A8%E6%8D%9F
  - label: Genshin Impact Wiki - Erosion
    url: https://genshin-impact.fandom.com/wiki/Erosion
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 长生种的终极悲剧

「磨损（Erosion）」首次由[[钟离]]在传说任务《匪石》中正式阐述。对于寿命有限的凡人而言，死亡是人生的终点；但对于活了数千年的魔神与古龙来说，**比死亡更残酷的惩罚是「漫长到足以磨灭一切记忆与初心的永生」**。

随着时间推移，长生种会逐渐忘却挚友的面容、最初的誓言，曾经温柔的守护者会在痛苦与遗忘中扭曲为暴虐的怪物。

## 提瓦特众生的「磨损」群像

「磨损」如同一条暗线，深刻塑造了提瓦特几乎所有长生角色的命运抉择：

- **若陀龙王**：曾与摩拉克斯并肩守护璃月的岩之古龙，因地脉震动与剧烈磨损逐渐遗忘了自己与人类的契约，最终狂暴化，不得不主动请求钟离将自己封印于伏龙树下。
- **[[钟离]]**：亲眼目睹挚友一个个被磨损吞噬后，选择顺应时代、主动退位，并将提瓦特的真实记忆托付给不受磨损影响的异界见证者——[[旅行者]]。
- **[[雷电影]]**：因极度恐惧磨损夺走自己与稻妻的一切，才制造出不受磨损侵蚀的「雷电将军」人偶，并将意识封入一心净土，试图以绝对静止对抗时间。
- **[[戴因斯雷布]]与[[卡皮塔诺]]**：对于身负不死诅咒的纯血[[坎瑞亚]]人而言，磨损是最残忍的酷刑——肉体不会死亡，灵魂却在五百年间一点点崩解。

> [!THEORY]
> 考据普遍认为，「磨损」很可能是[[天理与四影|天理]]为了防止旧时代魔神与古龙永远垄断尘世、确保世界不断新陈代谢而设下的底层安全机制。
`,xv=`---
id: fatui
title: 愚人众
subtitle: 至冬国冰之女皇的直属外交与军事机构 · 向天理举起叛旗的「愚者」
englishName: Fatui
category: concepts
region: 至冬
era: 五百年前坎瑞亚灾变后创立至今
status: 活跃于提瓦特七国，已回收绝大多数神之心
aliases:
  - 愚人众执行官
  - 冰之女皇的使徒
tags:
  - 至冬
  - 神之心
  - 坎瑞亚
  - 愚人众执行官
featured: false
summary: 效忠于至冬国冰之女皇的庞大组织，由十一位实力深不可测的「愚人众执行官」统领。他们以冷酷甚至不择手段的方式在提瓦特七国奔走，核心目标只有一个：集齐全部七颗「神之心」，替冰之女皇向高天之上的天理发起终极反叛。
quote:
  text: 既然神明已不再爱人，那便由我们这些「愚者」，去焚尽旧世界的陈规吧。
  source: 愚人众统括官「丑角」皮耶罗与冬夜愚戏PV
infobox:
  最高领袖: 至冬国 · 冰之女皇
  统括官: 「丑角」皮耶罗（原[[坎瑞亚]]宫廷法师）
  核心战力: 愚人众十一执行官（以意大利即兴喜剧角色命名）
  终极目标: 收集全部七颗[[神之心]]，推翻[[天理与四影|天理]]秩序
  代表人物: [[卡皮塔诺|「队长」卡皮塔诺]]、「博士」多托雷、「仆人」阿蕾奇诺、「公子」达达利亚、[[流浪者|原第六席「散兵」]]
references:
  - label: 中文原神Wiki - 愚人众
    url: https://wiki.biligame.com/ys/%E6%84%9A%E4%BA%BA%E4%BC%97
  - label: Genshin Impact Wiki - Fatui
    url: https://genshin-impact.fandom.com/wiki/Fatui
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 「愚者」之名与坎瑞亚渊源

「愚人众（Fatui）」在拉丁语中意为「愚者」。五百年前[[坎瑞亚]]灾变后，曾试图劝阻坎瑞亚国王却遭无视的宫廷法师**皮耶罗（丑角）**，与同样因灾变而彻底心冷、决意反叛天理的**至冬冰之女皇**一拍即合，共同创立了愚人众。

皮耶罗为组织取名「愚人众」，既是对高天诸神虚伪秩序的辛辣讽刺，也象征着他们愿以凡人、魔物与异端之身，去做一场在神明眼中荒谬绝伦的「弑神之梦」。

## 十一执行官的群像与内部分歧

愚人众的核心由十一位执行官构成，每位执行官皆被冰之女皇赐予强大权能，且在行动上拥有极高自治权，彼此之间甚至常常存在理念冲突：

- **第一席「队长」[[卡皮塔诺]]**：原坎瑞亚天柱骑士瑟雷恩，实力居执行官之首，重荣誉与大义，最终在纳塔以不死之身破局死之执政、守护夜神之国。
- **第二席「博士」多托雷**：曾被须弥教令院逐出的疯狂学者，制造过多个不同年龄段的「切片」，是踏鞴砂悲剧与须弥造神计划的幕后黑手，并曾与[[纳西妲]]交易换取雷、草两颗[[神之心]]。
- **第四席「仆人」阿蕾奇诺**：壁炉之家现任「父亲」，身负坎瑞亚赤月王朝的厄月血脉，在枫丹危机中协助抵御[[原始胎海]]并从[[那维莱特]]手中获赠水神之心。
- **原第六席「散兵」[[流浪者]]**：雷电影制造的人偶，在须弥败北后借[[世界树]]抹除了自身存在，致使愚人众内部记忆认为「第六席已空缺数百年」。
- **第八席「女士」罗莎琳**：原蒙德炎之魔女，夺走[[温迪]]的风神之心并接收[[钟离]]的岩神之心，最终在稻妻御前决斗中败于[[旅行者]]，陨落于[[雷电影]]刀下。

尽管愚人众在各国留下的手段常伴随阴谋、战争与牺牲，但随着剧情步入后期，旅行者也越来越清晰地看到：他们并非纯粹的邪恶反派，而是提瓦特终局棋盘上，**最早敢于正面挑战[[天理与四影|天理]]秩序的反叛力量**。
`,Av=`---
id: forbidden-knowledge
title: 禁忌知识
subtitle: 来自世界之外的深渊信息毒素 · 侵蚀世界树与生灵理智的根源
englishName: Forbidden Knowledge
category: concepts
region: 提瓦特全域
era: 葬火之年首次涌入，赤王时代与五百年前两次爆发
status: 世界树内残留已由纳西妲彻底净化，但世界之外的深渊威胁犹存
aliases:
  - 深渊污染
  - 无留陀（兰那罗称呼）
tags:
  - 世界观核心
  - 深渊
  - 世界树
  - 须弥
featured: false
summary: 源自提瓦特「蛋壳」之外、来自虚界深渊的异质信息与法则。它完全无法被提瓦特的人界秩序与生灵心智所理解，一旦渗入世界树，便会化作死域、魔鳞病、黑泥与疯狂，是数千年来多次险些毁灭提瓦特的终极灾厄。
quote:
  text: 那是不属于这个世界的「知识」，哪怕仅仅是试图去理解它，灵魂就会在痛苦中崩解。
  source: 纳西妲 · 第三章·第五幕《虚空鼓动，劫火高扬》
infobox:
  本质: 来自提瓦特之外（虚界/深渊）的不可兼容信息与法则
  主要表征: 须弥「死域」与「魔鳞病」、[[层岩巨渊]]「黑泥」、兰那罗口中的「无留陀」
  历史爆发: 葬火之战（寒天之钉镇压） → 须弥赤王时代 → 五百年前[[坎瑞亚]]灾变
  根除代价: [[大慈树王]]请求[[纳西妲]]将自身从[[世界树]]彻底抹除
  特殊抗性: [[旅行者]]（身为外来[[降临者]]具备极高抗性与净化能力）
references:
  - label: 中文原神Wiki - 禁忌知识
    url: https://wiki.biligame.com/ys/%E7%A6%81%E5%BF%8C%E7%9F%A5%E8%AF%86
  - label: Genshin Impact Wiki - Forbidden Knowledge
    url: https://genshin-impact.fandom.com/wiki/Forbidden_Knowledge
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 为何「知识」会成为灭世之毒？

在《原神》的世界观中，「禁忌知识」并非指代某几句被官方封杀的秘密，而是指**物理与逻辑底层完全不属于[[提瓦特]]的「世界外信息」**。如果把提瓦特比作一台由[[天理与四影|原初之人]]编写、以[[世界树]]为硬盘运行的精密系统，那么禁忌知识就是一段无法被解析、会令整个系统死机崩溃的致命病毒。

根据草龙王阿佩普的回忆，早在远古龙王共主「尼伯龙根」反抗原初之人时，便曾自世界之外带回漆黑的禁忌之力，最终引发了惨烈的大战，逼迫天空岛向大地投下多枚「寒天之钉」（如[[层岩巨渊]]、龙脊雪山）来强行镇压污染。

## 须弥的两度劫难

禁忌知识在须弥历史上留下过两道最深的伤疤：
1. **赤王时代**：悲痛于花神逝去的赤王阿赫玛尔企图借助禁忌知识打破天理桎梏，却导致沙漠文明陷入疯狂与瘟疫。最终赤王自我牺牲，[[大慈树王]]耗尽力量镇压污染，草龙王阿佩普吞噬赤王残躯后亦饱受禁忌知识折磨数千年（直到[[纳西妲]]传说任务第二幕才得以净化）。
2. **五百年前[[坎瑞亚]]灾变**：坎瑞亚对深渊的失控挖掘令海量禁忌知识直接涌入[[世界树]]根脉。尽管大慈树王拼死压制，但其本人亦遭污染，致使须弥此后五百年持续爆发「死域」与绝症「魔鳞病」。

直到现世，[[纳西妲]]含泪执行了大慈树王的遗愿，将大慈树王的存在从世界树中彻底删除，才终于将潜伏在提瓦特地脉中的禁忌知识彻底清除，魔鳞病与死域随之在一夜之间消散。
`,Ov=`---
id: heavenly-principles
title: 天理与四影
subtitle: 原初之人法涅斯与生、死、时、空四执政 · 提瓦特的最高法则
englishName: The Heavenly Principles & The Four Shades
category: concepts
region: 提瓦特全域
era: 第一降临者降临至今
status: 天理自五百年前坎瑞亚灾变后陷入沉睡；四影各有动向
aliases:
  - 法涅斯
  - 原初的那一位
  - 四执政
  - 天空岛
tags:
  - 世界观核心
  - 降临者
  - 四影
  - 圣遗物考据
featured: true
summary: 提瓦特大陆人界秩序的缔造者与最高统治体系。源自《日月前事》记载的第一降临者「原初之人」法涅斯及其创造的四个发光影子——生之执政纳贝里士、死之执政若娜瓦、时之执政伊斯塔露与空之执政阿斯莫代。
quote:
  text: 原初的那一位，或许就是法涅斯。生着羽翼，头戴王冠，从蛋中出生……他创造了自己发光的四个影子。
  source: 《日月前事》· 衔枝之年
infobox:
  最高主宰: 原初之人「法涅斯」（第一[[降临者]]，对应「理之冠」）
  生之执政: 纳贝里士（Naberius，对应「生之花」，现与「黄金」莱茵多特融合）
  死之执政: 若娜瓦（Ronova，对应「死之羽」，曾与纳塔初代火神交易）
  时之执政: 伊斯塔露（Istaroth，对应「时之沙」，庇护渊下宫与神樱树）
  空之执政: 阿斯莫代（Asmoday，对应「空之杯」，即序章「天理的维系者」）
  现世状态: 天理本人自五百年前[[坎瑞亚]]灾变后陷入沉睡，甚至未对水神神座被毁作出回应
references:
  - label: 中文原神Wiki - 天理
    url: https://wiki.biligame.com/ys/%E5%A4%A9%E7%90%86
  - label: Genshin Impact Wiki - Heavenly Principles
    url: https://genshin-impact.fandom.com/wiki/Heavenly_Principles
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 创世法则与「圣遗物五件套」对应

在[[渊下宫]]出土的禁书《[[日月前事]]》以及后续主线与幕间剧情的印证下，提瓦特最高神权「天理与四影」的架构已清晰浮现。更令人惊叹的是，这五位至高存在与游戏中无处不在的**圣遗物五件套**形成了一一对应：

1. **理之冠 — 原初之人（法涅斯 / 天理）**：第一[[降临者]]，击败七大龙王、以蛋壳隔绝宇宙虚空、建立人界与命运秩序的至高王座。
2. **生之花 — 生之执政·纳贝里士（Naberius）**：掌管创生权能，曾创造初代水神厄歌莉娅以压制[[原始胎海]]。在漫长岁月中，其核心「纳贝里士之心」被[[坎瑞亚]]五罪人之一的「黄金」莱茵多特寻获并吞噬融合，如今二者处于奇特的「一体双魂」共生状态。
3. **死之羽 — 死之执政·若娜瓦（Ronova）**：掌管死亡与终结之法则。她曾在远古协助纳塔初代火神建立「夜神之国」以抵御深渊，也向纯血坎瑞亚人降下不死诅咒；在纳塔终局中，她被[[卡皮塔诺]]巧妙利用规则矛盾破局。
4. **时之沙 — 时之执政·伊斯塔露（Istaroth）**：掌管时间与千风。她是葬火之战后唯一回应[[渊下宫]]祈祷的高天执政，也曾在五百年前协助雷电真跨越时间种下稻妻神樱树（见[[雷电影]]），并与蒙德及[[温迪]]有着千丝万缕的联系。
5. **空之杯 — 空之执政·阿斯莫代（Asmoday）**：即序章开篇在天空拦截[[旅行者]]双子、自称「天理的维系者」的白发神明。

## 沉睡的天理与摇摇欲坠的秩序

据[[纳西妲]]在须弥主线中的推断，自五百年前[[坎瑞亚]]灾变以来，**「天理」本体已陷入长达五百年的沉睡**。在枫丹的[[罪人舞步旋]]中，即便水神芙卡洛斯公然摧毁了象征天理秩序的水神神座、将大权归还古龙[[那维莱特]]，高天之上依然一片死寂。

> [!THEORY]
> 从生之执政被凡人罪人融合、死之执政遭凡人骑士利用规则反制，到冰之女皇率领[[愚人众]]公然收集[[神之心]]反叛高天、深渊教团重织地脉，一切迹象表明：原初之人维持数千年的「方舟秩序」正走向最终的崩解与重构。
`,zv=`---
id: primordial-sea
title: 原始胎海
subtitle: 提瓦特一切生命的摇篮 · 枫丹灭世预言的源头
englishName: Primordial Sea
category: concepts
region: 枫丹
era: 远古龙蜥时代至今
status: 吞星之鲸已被击败，胎海之水危机已由那维莱特化解
aliases:
  - 原始胎海之水
  - 生命之海
tags:
  - 枫丹
  - 罪人舞步旋
  - 那维莱特
  - 水仙十字结社
featured: false
summary: 远古时期孕育了提瓦特所有早期生命的神秘之海，其心脏曾是初代水龙王。初代水神厄歌莉娅曾私自以胎海之水将纯水精灵化为枫丹人，导致枫丹人一旦接触原始胎海之水便会瞬间溶解、回归纯水意识，由此引出了贯穿枫丹五百年的末日预言。
quote:
  text: 枫丹人皆生来有罪……最终，所有人都会溶解在海里，只剩下水神在神座上哭泣。
  source: 枫丹石板预言 · 第四章《罪人舞步旋》
infobox:
  起源: 远古光界提瓦特孕育生命的原初海洋
  原初主宰: 初代水龙王 → 初代水神厄歌莉娅（由生之执政创造） → [[那维莱特]]
  物理位置: 沉眠于枫丹梅洛彼得堡地下深处与裂隙之中
  危险异变: 来自世界之外的「吞星之鲸」以胎海能量为食，引发水位暴涨
  相关事件: [[罪人舞步旋]]、[[水仙的安与水仙十字结社]]
references:
  - label: 中文原神Wiki - 原始胎海
    url: https://wiki.biligame.com/ys/%E5%8E%9F%E5%A7%8B%E8%83%8E%E6%B5%B7
  - label: Genshin Impact Wiki - Primordial Sea
    url: https://genshin-impact.fandom.com/wiki/Primordial_Sea
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 生命之海与枫丹人的「原罪」

在[[天理与四影|原初之人]]降临之前，**原始胎海**覆盖着远古提瓦特，是孕育万物生命的摇篮，初代水龙王则是这片海洋的心脏。原初之人击败龙王后，生之执政·纳贝里士创造出初代水神**厄歌莉娅**作为新的心脏来维系胎海。

然而，厄歌莉娅因怜爱渴望成为人类的眷属「纯水精灵」，私自盗用原始胎海之水创造了**「枫丹人」**。这一未经天空岛许可的创生之举触怒了天理，不仅招致了「枫丹终将被胎海淹没」的预言惩罚，也留下了致命的生理隐患：

**由于枫丹人的本质仍是「由胎海之水维系的拟态人类」，他们一旦接触高浓度的原始胎海之水，肉体就会瞬间崩解，化作纯粹的纯水意识融入胎海之中**——这正是枫丹「少女连环失踪案」与白淞镇惨剧的真相。

## 两条截然不同的救世之路

面对注定吞噬枫丹的原始胎海危机，历史上的两位人物选择了截然不同的应对方式：
- **[[雷内]]与水仙十字结社**：在四百年前推演出末日「世界式」后，企图主动用胎海之水溶解全枫丹人、将所有意识融合为一个足以对抗末日的「人为[[降临者]]」（见[[水仙的安与水仙十字结社]]）。
- **芙卡洛斯与[[芙宁娜]]**：筹谋五百年，以[[芙宁娜]]的孤身扮演欺骗天理，在[[罪人舞步旋]]中摧毁水神神座，将完整水龙大权归还给[[那维莱特]]。重获全权的那维莱特以真正的生命之血改写了全体枫丹人的身体，使他们彻底成为不再畏惧胎海之水的「真正人类」。
`,Cv=`---
id: the-seven
title: 尘世七执政
subtitle: 统御提瓦特七国的神明体系 · 魔神战争的最终胜出者
englishName: The Seven (Archons)
category: concepts
region: 提瓦特全域
era: 魔神战争结束后（约 2000 年前）至今
status: 初代七神仅余风神温迪与岩神钟离；水神神座已被永久摧毁
aliases:
  - 七神
  - 七执政
  - 魔神战争胜出者
tags:
  - 世界观核心
  - 神之心
  - 提瓦特
  - 魔神战争
featured: false
summary: 魔神战争结束后，在天空岛秩序下登上七大元素神座、分别统御提瓦特七国的七位魔神。每位执政皆象征一种人类理想，并曾获赐一颗「神之心」，但如今七神体系正经历前所未有的更迭与瓦解。
quote:
  text: 七神并非完美无瑕的造物主，他们同样在时间的磨损与天理的枷锁中寻找各自的答案。
  source: 提瓦特世界观考据综述
infobox:
  风之执政（自由）: [[温迪|巴巴托斯（温迪）]] — 蒙德（初代现存）
  岩之执政（契约）: [[钟离|摩拉克斯（钟离）]] — 璃月（初代现存，已卸任）
  雷之执政（永恒）: 雷电真 → [[雷电影|巴尔泽布（雷电影）]] — 稻妻
  草之执政（智慧）: [[大慈树王]]（已抹除） → [[纳西妲|布耶尔（纳西妲）]] — 须弥
  水之执政（正义）: 厄歌莉娅 → 芙卡洛斯（神座已毁，现由[[那维莱特]]执掌）— 枫丹
  火之执政（战争）: 希巴拉克 → 历代人类火神 → 玛薇卡 — 纳塔
  冰之执政（爱/未知）: 冰之女皇（正率领[[愚人众]]筹谋反叛天理）— 至冬
references:
  - label: 中文原神Wiki - 尘世七执政
    url: https://wiki.biligame.com/ys/%E5%B0%98%E4%B8%96%E4%B8%83%E6%89%A7%E6%94%BF
  - label: Genshin Impact Wiki - The Seven
    url: https://genshin-impact.fandom.com/wiki/The_Seven
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 体系起源：窃自龙王的七重权柄

根据[[渊下宫]]文献《[[日月前事]]》与[[那维莱特]]的证言，「尘世七执政」并非提瓦特原生的神权体系。在[[天理与四影|原初之人]]击败七大元素龙王后，天空岛将夺取自龙王的七份元素大权铸成七座**「神座」**，并以第三[[降临者]]的遗骨制成七颗[[神之心]]，以此引发了残酷的**魔神战争**。

最终胜出的七位魔神登上神座，成为天空岛在尘世的代理人，以各自代表的理念（自由、契约、永恒、智慧、正义、战争、爱）引导人类文明发展。

## 七神的变迁与去神化浪潮

经过两千余年岁月——尤其是五百年前[[坎瑞亚]]灾变的重创——初代七神如今仅存蒙德的[[温迪]]与璃月的[[钟离]]二人。而在现世的剧情推进中，一条清晰的暗线贯穿七国：**「神治体系的主动退场与对天理的离心」**。

- **蒙德与璃月**：温迪从建国之初便放弃统治，钟离则主动策划送仙典仪，将璃月交还给人类；
- **稻妻与须弥**：[[雷电影]]打破了畏惧天理的「静止永恒」，[[纳西妲]]关闭了[[虚空终端]]并敢于以毁灭神之心威胁唤醒天理；
- **枫丹**：水神芙卡洛斯更是直接以自身神格为代价**彻底摧毁了水神神座**（见[[罪人舞步旋]]），使「七执政」从此在架构上永久残缺了一角；
- **纳塔与至冬**：纳塔的火神之位本就由历代凡人英雄薪火相传；而至冬国的冰之女皇则在五百年前灾变后彻底与天理决裂，集结[[愚人众]]回收全部[[神之心]]，准备向高天发起最终反叛。
`,jv=`---
id: akasha-terminal
title: 虚空终端
subtitle: 须弥的智慧共鸣网络 · 大慈树王的遗产与教令院的枷锁
englishName: Akasha Terminal
category: items
region: 须弥
era: 大慈树王时代创立，现世已由纳西妲永久关闭
status: 已永久停运
aliases:
  - 虚空
  - 阿卡西系统
tags:
  - 须弥
  - 大慈树王
  - 纳西妲
  - 梦境
featured: false
summary: 须弥教令院曾广泛配发给国民的耳戴式信息终端，依托草神之心与世界树算力运行。它最初由大慈树王创立以对抗禁忌知识、共享智慧，却在五百年间被贤者异化为收割人类梦境、垄断知识与推行造神计划的工具。
quote:
  text: 须弥人不做梦——那并不是因为他们足够理智，而是因为他们的梦境被虚空悄然收割了。
  source: 须弥魔神任务第三章·第二幕《千朵玫瑰带来的黎明》
infobox:
  创造者: [[大慈树王]]
  动力核心: 草元素[[神之心]]与[[世界树]]连接
  原初目的: 汇聚全须弥子民的智慧以压制[[禁忌知识]]
  异化用途: 教令院贤者借此分配知识等级、收割国民梦境算力以制造「正机之神」
  终结者: [[纳西妲]]（夺回须弥政权后永久关闭）
quests:
  - name: 第三章·第二至五幕《千朵玫瑰带来的黎明》至《虚空鼓动，劫火高扬》
    type: 魔神任务
    role: 串联「花神诞祭轮回」与「造神阴谋」的核心装置
references:
  - label: 中文原神Wiki - 虚空终端
    url: https://wiki.biligame.com/ys/%E8%99%9A%E7%A9%BA%E7%BB%88%E7%AB%AF
  - label: Genshin Impact Wiki - Akasha Terminal
    url: https://genshin-impact.fandom.com/wiki/Akasha_Terminal
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 从「共享智慧」到「剥夺梦境」

「虚空（Akasha）」源自梵语「阿卡西记录（Akashic Records）」，意为记录宇宙一切知识的以太图书馆。五百年前[[坎瑞亚]]灾变爆发时，[[大慈树王]]为了汇集全须弥人的智慧共同对抗涌入[[世界树]]的[[禁忌知识]]，以草元素[[神之心]]为中枢构建了虚空系统。

大慈树王陨落后，囚禁了[[纳西妲]]的教令院贤者们逐渐将虚空异化为森严的权力机器：
- **知识垄断**：贤者决定每个公民「被允许知道什么」，将艺术、情感与不被认可的研究贬为无用；
- **梦境收割**：为了支撑庞大算力，虚空在须弥人毫无察觉的情况下，夜复一夜地收割了所有成年国民的梦境，致使须弥人普遍误以为「不做梦是成熟与智慧的象征」。

## 花神诞祭轮回与永久关闭

在须弥主线《千朵玫瑰带来的黎明》中，大贤者阿扎尔与[[愚人众]]「博士」更是利用虚空终端将整座须弥城困在了「花神诞祭」的梦境循环之中，企图榨干全城人的精神力来为[[流浪者|散兵]]灌注神明罐装知识。

在[[旅行者]]与众人合力打破轮回、挫败造神阴谋后，重掌大权的[[纳西妲]]做出了一个极其勇敢的决定：**永久关闭虚空终端**。在她看来，即使失去随时随地检索答案的便利，人类也必须重新找回**自主思考、犯错与做梦的权利**。
`,Mv=`---
id: before-sun-and-moon
title: 日月前事
subtitle: 白夜国绝密禁书 · 揭示提瓦特创世与「原初之人」的最高考据原典
englishName: Before Sun and Moon
category: items
region: 古国与秘境
era: 远古白夜国（渊下宫）时期成书
status: 现存副本藏于渊下宫图书馆，由旅行者寻获
aliases:
  - 白夜国馆藏·日月前事
tags:
  - 考据圣经
  - 渊下宫
  - 法涅斯
  - 天理与四影
featured: true
summary: 藏于渊下宫的远古禁书，全书以编年史笔法记录了七国诞生之前的提瓦特创世史——原初之人「法涅斯」降临、创造四影、击败七大龙王、开辟天地与第二王座之战。正是阅读了此书，魔神奥罗巴斯才被天理判处死罪。
quote:
  text: 永恒的王座从天而降，世界由此焕然一新。然后，真正的王——原初的那一位，开始与旧世界的主人们开战。
  source: 《日月前事》· 衔枝之年
infobox:
  出土位置: [[渊下宫]]（白夜国馆藏）
  记录时代: 衔枝之年 → 葬火之年 → 日月元年
  核心内容: 原初之人法涅斯、[[天理与四影]]、七大龙王、第二王座战争
  政治后果: 导致阅读此书的魔神奥罗巴斯遭天空岛宣判死刑
  考据价值: 《原神》全剧情中公认最重要的创世世界观文献
quests:
  - name: 世界任务《龙蛇藏归辑录》
    type: 世界任务
    role: 寻获《日月前事》在内的五本白夜国馆藏
references:
  - label: 中文原神Wiki - 日月前事
    url: https://wiki.biligame.com/ys/%E6%97%A5%E6%9C%88%E5%89%8D%E4%BA%8B
  - label: Genshin Impact Wiki - Before Sun and Moon
    url: https://genshin-impact.fandom.com/wiki/Before_Sun_and_Moon
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 创世编年史的核心记载

在《原神》的文本考据体系中，**《日月前事》**被公认为地位最高的「创世圣经」。由于[[渊下宫]]在远古沉入深海、长期与地表隔绝，这本书侥幸躲过了后续漫长岁月中可能存在的历史清洗，保存了最接近真实的远古记忆。

全书按纪年梳理了提瓦特最古老的五大历史节点：
1. **龙蜥时代**：在人类出现之前，提瓦特由七大恐怖的元素龙王统治。
2. **原初之人降临（第一[[降临者]]）**：「原初的那一位」（书中推测其名为**法涅斯**）生有羽翼、头戴王冠，自世界之外降临。他以蛋壳隔绝宇宙与世界，并创造了**四个发光的影子**（即[[天理与四影|四执政]]）。
3. **四十载龙王之战**：原初之人与四影同七大龙王激战四十年，最终击败旧世界的霸主，平定山海，创造了飞鸟、游鱼、走兽与人类。
4. **衔枝之年（四百载黄金时代）**：人类在大地上建立起统一而繁荣的古文明，直接接受高天诸神与使者的庇佑，不知饥饿与寒冷为何物。
5. **葬火之年（第二王座降临）**：另一个来自世界之外的强大存在「第二王座」降临，与原初之人爆发毁天灭地的战争。天空撕裂、大地崩塌，白夜国（[[渊下宫]]）坠入深海，从此再也无法回到地表。

## 天空岛的禁忌与奥罗巴斯之死

为何一本古籍会成为天空岛绝对禁止流传的「禁书」？

> [!LORE]
> 《日月前事》揭露了天空岛最不愿被尘世子民知晓的两个秘密：其一，**统治提瓦特的「天理」并非世界的原生造物主，而是击败原住民七大龙王的「外来篡位者」**；其二，天理并非不可战胜，第二王座的降临曾重创高天秩序。

当逃入深海的大蛇魔神奥罗巴斯读完《日月前事》后，立刻意识到自己因窥见天机已被天理定罪。他严令海祇岛子民永不得再提此事，并主动奔赴与[[雷电影]]的必死之战，以自身陨落换取了子民的赦免。
`,Rv=`---
id: gnosis
title: 神之心
subtitle: 尘世七执政的权柄信物 · 第三降临者的遗骨
englishName: Gnosis
category: items
region: 提瓦特全域
era: 魔神战争结束后确立至今
status: 绝大多数已落入至冬国冰之女皇与愚人众之手
aliases:
  - 国际象棋棋子（外形特征）
  - 第三降临者遗骨
tags:
  - 尘世七执政
  - 降临者
  - 愚人众
  - 天理
featured: false
summary: 天空岛赐予尘世七执政的高级元素魔力器官，外形呈国际象棋棋子状。在枫丹主线中，丝柯克与那维莱特揭晓了其令人毛骨悚然的真相——七颗神之心竟是由「第三降临者」的遗骨所制。
quote:
  text: 那些被世人奉若至宝的「神之心」，其实不过是第三降临者的遗骨罢了。
  source: 丝柯克 · 第四章·第五幕《罪人舞步旋》
infobox:
  本质: 高级元素共鸣器官 / 第三[[降临者]]遗骨所铸
  持有者: [[尘世七执政]]（原持有者） → 至冬国[[愚人众]]（收集者）
  数量: 共七颗（对应风、岩、雷、草、水、火、冰）
  核心作用: 连接天空岛、大幅增幅元素力、驱动大型神造系统（如[[虚空终端]]）
  相关概念: [[神之眼]]、[[天理与四影]]、[[降临者]]
references:
  - label: 中文原神Wiki - 神之心
    url: https://wiki.biligame.com/ys/%E7%A5%9E%E4%B9%8B%E5%BF%83
  - label: Genshin Impact Wiki - Gnosis
    url: https://genshin-impact.fandom.com/wiki/Gnosis
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 惊天真相：第三降临者的遗骨

在游戏早期，[[温迪]]曾向[[旅行者]]介绍：[[神之眼]]是凡人魔力器官的外置形态，而「神之心」则是[[尘世七执政]]独有的高级内置魔力器官，能够直接与天空岛共鸣。

然而，直到枫丹主线[[罪人舞步旋]]尾声，来自深渊的剑客丝柯克与重获完整古龙大权的[[那维莱特]]才揭露了神之心背后触目惊心的起源：

> [!LORE]
> 远古时期，原初之人与「后来者」（推测为第二王座）共同利用**「第三[[降临者]]」的遗骨**制作了七颗「神之心」，以此作为安抚与驾驭提瓦特暴烈元素力的容器，并将其赐予在魔神战争中胜出的七位执政。

正因如此，丝柯克直言神之心对持有者而言是「招致灾厄之物」；而[[那维莱特]]也在回收水神之心后，毫不犹豫地将其交给了[[愚人众]]执行官「仆人」阿蕾奇诺。

## 七颗神之心的去向追踪

至冬国冰之女皇派遣[[愚人众]]执行官在提瓦特全境回收神之心，意在集齐七颗棋子以对抗[[天理与四影|天理]]的秩序：

- **风神之心（皇后棋子）**：由「女士」在蒙德教堂外强行夺自[[温迪]]。
- **岩神之心（车棋子）**：[[钟离]]在「终结一切契约的契约」中主动交易给冰之女皇。
- **雷神之心**：由八重神子在稻妻交给「散兵」以换取[[旅行者]]性命，后在须弥落入「博士」之手。
- **草神之心**：[[纳西妲]]以雷、草两颗神之心与「博士」交易，换取了销毁切片及「虚假之天」的绝密情报。
- **水神之心**：在水神神座摧毁后，[[那维莱特]]将其赠予「仆人」作为协助应对枫丹危机的酬谢。
- **火神之心**：在纳塔的深渊大战与[[卡皮塔诺]]破局后，火神玛薇卡仍守护着火神之心，后续动向牵动至冬终局。
- **冰神之心**：由至冬国冰之女皇本人持有。

值得注意的是，神明即使交出神之心，也并未丧失原本的魔神伟力（例如[[雷电影]]五百年间从未使用神之心），这进一步印证了神之心更像是「天空岛秩序的枷锁与放大器」，而非神明力量的唯一源泉。
`,Bv=`---
id: sword-of-narzissenkreuz
title: 水仙十字圣剑
subtitle: 贯穿水仙童话的意志之刃 · 理性与执念的结晶
englishName: Sword of Narzissenkreuz
category: items
region: 枫丹
era: 四百年前铸就，现世重铸
status: 由旅行者持有（见证了水仙十字结社的终结）
aliases:
  - 圣剑
  - 理性之剑
tags:
  - 枫丹
  - 水仙十字结社
  - 雷内
  - 降临者
featured: false
summary: 四百年前枫丹水仙十字结社创始人雷内倾注心血铸造的仪式圣剑。它既是童话中勇者讨伐恶龙的象征，也是雷内用来溶解自我、企图剥离世界胎膜与融合全人类意志的关键媒介。
quote:
  text: 圣剑并非用来斩杀恶龙的武器，而是用来斩断「命运」与「自我」的利刃。
  source: 世界任务《水仙的安与水仙十字结社》考据
infobox:
  铸造者: [[雷内]]与水仙十字结社
  核心材质: 凝聚了「理性」「记忆」「愿望」「灵魂」四重象征的秘仪力量
  原定用途: 剥离枫丹人的肉体与意志，对抗[[原始胎海]]末日预言
  最终结局: 被[[旅行者]]重铸，用于唤醒并击败化身纳齐森十字的雷内
  相关人物: [[雷内]]、阿兰·吉约丹、玛丽安、安、西摩尔、卡特皮拉
quests:
  - name: 《水仙的安与水仙十字结社》终章《藻海的寻踪》
    type: 世界任务
    role: 重铸圣剑并终结四百年的水仙执念
    link: narzissenkreuz-questline
references:
  - label: 中文原神Wiki - 水仙十字圣剑
    url: https://wiki.biligame.com/ys/%E6%B0%B4%E4%BB%99%E5%8D%81%E5%AD%97%E5%9C%A3%E5%89%91
  - label: Genshin Impact Wiki - Sword of Narzissenkreuz
    url: https://genshin-impact.fandom.com/wiki/Sword_of_Narzissenkreuz
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 童话与秘仪的双重象征

在枫丹庞大的[[水仙的安与水仙十字结社]]系列世界任务中，「水仙十字圣剑」同时承载着两层截然不同的意象：
- **在纯水精灵「安」的童话里**：它是勇者用来斩杀恶龙「纳齐森十字」、拯救沉睡公主玛丽安的闪耀圣剑；
- **在四百年前的残酷历史中**：它是天才学者[[雷内]]为了实施「人类意志融合计划」、以秘仪锻造出的**「剥离意志之剑」**。

## 圣剑的宿命：从毁灭之刃到告别之剑

雷内曾坚信，唯有借助圣剑将枫丹人从脆弱的肉身与[[原始胎海]]的诅咒中剥离出来，汇聚成足以匹敌[[降临者]]的庞大意志，才能在末日洪水中保存文明。他首先用圣剑溶解了自己，却也因此彻底失去了与挚友阿兰、玛丽安重归于好的可能。

四百年后，在[[旅行者]]、发条机械犬西摩尔、丘丘人外貌的学者卡特皮拉以及纯水精灵安的共同努力下，散落于枫丹高塔与秘境中的圣剑被重新锻造，并在胎海秘境中斩碎了「纳齐森十字」的偏执。

当雷内的意志释怀消散后，圣剑完成了它最后的使命——它不再象征疯狂的救世偏执，而是化作四百年前水仙十字院那群孤儿们关于友情、成长与告别的永恒纪念。
`,Dv=`---
id: vision
title: 神之眼
subtitle: 凡人炽烈愿望的回响 · 登上天空岛的「原神」资格
englishName: Vision
category: items
region: 提瓦特全域
era: 魔神战争后七神秩序确立至今
status: 广泛存在于提瓦特各地区的愿望持有者身上
aliases:
  - 外置魔力器官
  - 「神之目」
tags:
  - 世界观核心
  - 愿望
  - 尘世七执政
  - 原神
featured: false
summary: 提瓦特凡人在愿望达到极致炽烈时获得的元素结晶。世人普遍以为神之眼是七神赐予的恩典，但雷电影与那维莱特的证言揭露了更深层的真相：它是天空岛秩序下「元素权柄碎片」对人类野心与愿望的自动回应。
quote:
  text: 当一个人的愿望强烈到某种程度，神明的视线就会投向他。
  source: 提瓦特民间对神之眼的传统认知
infobox:
  本质: 凡人的外置元素魔力器官 / 成为「原神」的资格凭证
  发放机制: 并非七神主观颁赐，而是[[尘世七执政]]分出部分权能纳入世界规则，自动响应凡人极致愿望
  失去后果: 若被强行剥夺（如稻妻眼狩令），持有者将丧失对应的愿望、野心甚至记忆
  无主状态: 持有者逝去后化为无色空壳，但偶尔会被他人的强烈共鸣重新点亮（如枫原万叶挚友之眼）
  相关条目: [[神之心]]、[[雷电影]]、[[那维莱特]]、[[芙宁娜]]
references:
  - label: 中文原神Wiki - 神之眼
    url: https://wiki.biligame.com/ys/%E7%A5%9E%E4%B9%8B%E7%9C%BC
  - label: Genshin Impact Wiki - Vision
    url: https://genshin-impact.fandom.com/wiki/Vision
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 「原神」之名的由来

在蒙德主线尾声，[[温迪]]首次向[[旅行者]]解释了游戏标题「原神（Genshin / Allogene）」的含义：**凡是拥有神之眼的人，都拥有登上天空岛、迈入神境的资格，被称为「原神」。**

对于普通人而言，神之眼代表着被神明眷顾的荣耀与引导元素力的奇迹；但在深层世界观考据中，神之眼的本质远比「神明恩赐」复杂得多。

## 发放真相：七神并非直接颁赐者

在稻妻实施「眼狩令」期间，世人惊讶地发现提瓦特大陆已长达一年没有出现过新的雷元素神之眼。面对旅行者的疑问，[[雷电影]]在角色语音中给出了石破天惊的回答：**她从未主观决定过要将神之眼赐予谁**——神之眼的降临除了依赖凡人自身的渴望，还存在「另一层不为人知的规则」。

直到枫丹主线后，重获完整古龙大权的[[那维莱特]]在角色故事中彻底揭开了神之眼的发放机制：

> [!LORE]
> 当初原初之人与后来者建立七神秩序时，制定了一项铁律：每位登上神座的执政，都必须将自己所掌管的一部分元素权柄「分割」出来，投入世界运行的底层机制中。每当凡人的愿望足够炽烈、触及天理的回响，系统便会自动从对应的元素权柄碎片中凝结出一枚「神之眼」赠予该凡人。

而在水神神座被摧毁后，不再受天理规则束缚的那维莱特却出于对人类的喜爱，**自愿延续了这一传统**，继续将自己的一部分水元素大权分享给心怀炽烈愿望的凡人——[[芙宁娜]]在舞台上获得的水元素神之眼，便带有那维莱特特有的「龙牙」边饰。

## 愿望的枷锁还是祝福？

稻妻的「眼狩令」残酷地证明了神之眼与灵魂愿望的深度绑定：被强行剥夺神之眼的人会变得麻木、遗忘人生最重要的执念。然而，在[[流浪者]]、[[芙宁娜]]以及枫原万叶的故事中，神之眼也多次成为凡人突破命运桎梏、证明自我意志的璀璨见证。
`,qv=`---
id: enkanomiya
title: 渊下宫
subtitle: 坠入深海的白夜国 · 保存《日月前事》的失落古国
englishName: Enkanomiya (Byakuyakoku)
category: locations
region: 古国与秘境
era: 葬火之年坠落，魔神战争时期子民重返海祇岛
status: 无人居住的深海遗迹
aliases:
  - 白夜国
  - 常世国
tags:
  - 稻妻
  - 古文明
  - 日月前事
  - 奥罗巴斯
featured: false
summary: 位于稻妻海祇岛海渊之下的古老文明遗迹。在远古「葬火之战」中随大地沉入暗无天日的深海，先民在绝望中建造人造太阳「大日御舆」求生，并因魔神奥罗巴斯的到来得以重返地表，其典籍《日月前事》揭示了提瓦特最核心的创世秘辛。
quote:
  text: 太阳的孩子啊，莫要忘记白夜的痛苦，莫要忘记我们曾仰望虚假的日光。
  source: 渊下宫碑文与《白夜国馆藏》
infobox:
  地理位置: 稻妻 · 海祇岛正下方深海裂隙
  核心建筑: 大日御舆（人造太阳，由阿倍良久建造）
  信仰变迁: 原初之人与[[天理与四影|时之执政伊斯塔露]] → 魔神奥罗巴斯
  关键文献: [[日月前事]]（白夜国馆藏）
  相关神明: 奥罗巴斯、[[雷电影]]、伊斯塔露（另见深渊调查者[[渊上]]）
quests:
  - name: 《白夜国晨昏记》系列任务
    type: 世界任务
    role: 解锁并探索渊下宫全貌
references:
  - label: 中文原神Wiki - 渊下宫
    url: https://wiki.biligame.com/ys/%E6%B8%8A%E4%B8%8B%E5%AE%AB
  - label: Genshin Impact Wiki - Enkanomiya
    url: https://genshin-impact.fandom.com/wiki/Enkanomiya
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 沉没之谜与白夜求生

在远古的「统一文明」时期，白夜国原本位于地表。然而随着「第二王座」降临并与[[天理与四影|原初之人]]爆发毁天灭地的「葬火之战」，白夜国整片大地沉入不见天日的深海渊底。

在黑暗与深海龙蜥的威胁下，先民曾向高天祈祷，却唯有**时之执政·伊斯塔露**（常世大神）回应了他们的呼唤。在伊斯塔露的启示下，贤者阿倍良久建造了巨大的人造太阳**「大日御舆」**，以「白夜」与「常夜」的交替驱散龙蜥，维系了白夜国数千年的文明火种。然而，腐朽的贵族却利用幼童傀儡「太阳之子」维持残酷统治，令白夜国陷入漫长的内耗与悲剧。

## 奥罗巴斯与「知罪之死」

魔神战争时期，败北并逃入暗之外海的大蛇魔神**奥罗巴斯**偶然跌入渊下宫，成为白夜国子民的新神明。他击败深海龙蜥，带领渴望阳光的人们登上地表，以自身珊瑚血肉创造了**海祇岛**。

然而，奥罗巴斯在渊下宫中意外读到了禁书《[[日月前事]]》，窥见了天空岛不愿被世人知晓的创世真相——**原初之人同样是外来篡位者**。

> [!LORE]
> 因为知晓了天空岛的禁忌秘密，奥罗巴斯被[[天理与四影|天理]]判处死罪。为了不连累无辜的海祇岛子民，奥罗巴斯主动封锁渊下宫、禁止子民再读古书，并故意发动对鸣神岛的绝望东征，最终死在[[雷电影]]的「无想的一刀」之下，以自身赴死换取了海祇岛子民在稻妻体系下的存续。

## 龙王预言与世界观坐标

渊下宫不仅是《[[日月前事]]》的藏身之所，其文献还记录了另一条震撼后世的预言：由于深海龙蜥不断进化出杂糅其他元素的血脉，**新一代的水之龙王将不再以龙蜥之身降生，而会以「人形」诞生于人类社会**——这一预言最终在枫丹的[[那维莱特]]身上得到了完美应验。
`,Lv=`---
id: irminsul
title: 世界树
subtitle: 提瓦特的银白根脉 · 承载一切历史记忆与地脉的中枢
englishName: Irminsul
category: locations
region: 提瓦特全域
era: 提瓦特人界开辟至今
status: 现由草之神纳西妲守护
aliases:
  - 银白古树
  - 地脉中枢
tags:
  - 世界观核心
  - 须弥
  - 记忆改写
  - 禁忌知识
featured: true
summary: 扎根于提瓦特大地深处的庞大银白古树，是遍布全大陆「地脉」的源头与信息库。它记录着提瓦特诞生以来所有本土生灵的记忆、历史与法则，也是须弥历代草之神权能的根源。
quote:
  text: 世界树记录着提瓦特的一切，但它无法记录来自「世界之外」的你。
  source: 纳西妲 · 第三章·第五幕《虚空鼓动，劫火高扬》
infobox:
  性质: 提瓦特的信息存储中枢与地脉总源头
  守护神明: [[大慈树王]]（前任，已抹除） → [[纳西妲]]（现任）
  核心法则: 改写世界树将同步重写全提瓦特的记忆与文献，但无法改变物理事实
  例外存在: 来自世界之外的[[降临者]]（如[[旅行者]]）不受其记录与篡改影响
  关键事件: [[禁忌知识]]入侵、大慈树王自我抹除、[[流浪者]]自我抹除事件
quests:
  - name: 第三章·第五幕《虚空鼓动，劫火高扬》
    type: 魔神任务
    role: 终章舞台（净化禁忌知识与告别大慈树王）
  - name: 间章·第三幕《倾落伽蓝》
    type: 魔神任务
    role: 核心舞台（验证世界树改写铁律）
references:
  - label: 中文原神Wiki - 世界树
    url: https://wiki.biligame.com/ys/%E4%B8%96%E7%95%8C%E6%A0%91
  - label: Genshin Impact Wiki - Irminsul
    url: https://genshin-impact.fandom.com/wiki/Irminsul
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 地脉的根源与信息库

提瓦特大地之下流淌着由元素力与记忆交织而成的「地脉」，而**世界树（Irminsul）**正是所有地脉汇聚的庞大根系中枢。自[[提瓦特]]人界秩序建立以来，每一个诞生于此的生灵的生平、言语、思想与死后回归大地的残影，都会汇入世界树之中。

须弥的历代草神（[[大慈树王]]与[[纳西妲]]）皆为世界树的化身或折枝，因此能够直接接入世界树查阅全提瓦特的知识，并曾以世界树为算力核心构建了覆盖须弥的[[虚空终端]]。

## 世界树改写的「铁律」与局限

通过须弥主线《虚空鼓动，劫火高扬》与间章《倾落伽蓝》，游戏揭示了关于世界树最震撼的底层规则：

1. **全知同步改写**：一旦某项信息或某个存在从世界树中被彻底删除，全提瓦特所有本土生灵（包括[[尘世七执政]]）的记忆、所有书籍碑文与历史记录都会自动「自洽地」改写以填补逻辑空白。
2. **无法改变既定事实**：正如[[流浪者]]在《倾落伽蓝》中所验证的那样，删除自身存在并不能让已经死去的人复活——「砸碎的花瓶依旧是碎的，只是人们以为它是自己碎裂的」。
3. **隐喻绕过机制**：[[纳西妲]]发现，将真实历史改写成不带原名的「童话故事」（例如以「小猫」代指散兵），可以成功躲过世界树的自动审查与抹除。
4. **[[降临者]]的豁免权**：不属于提瓦特的降临者（如[[旅行者]]）完全独立于世界树之外，因此能够保留未被篡改的真实历史记忆。

> [!THEORY]
> 既然世界树可以无声无息地改写全提瓦特的史书与神明记忆，那么在更遥远的远古时期，提瓦特的历史是否也曾被[[天理与四影|天理]]大规模篡改过？这也是为何《[[日月前事]]》与「童话寓言」在原神考据学中具有极高可信度的根本原因。
`,Uv=`---
id: khaenriah
title: 坎瑞亚
subtitle: 无神庇佑的地下古国 · 五百年前毁灭于灾变的「人类骄傲」
englishName: Khaenri'ah
category: locations
region: 坎瑞亚
era: 远古建国至五百年前黑日王朝覆灭
status: 已覆灭（废墟位于须弥地底深处）
aliases:
  - 无神之国
  - 黑日王朝
  - 赤月王朝（前朝）
tags:
  - 坎瑞亚
  - 坎瑞亚灾变
  - 五罪人
  - 不死诅咒
featured: true
summary: 唯一建立在七神庇护之外、完全依靠人类智慧与耕地机机械科技发展起来的地下古国。五百年前，因黑日王朝过度汲取深渊力量与「五罪人」的背叛引发旷世灾变，最终遭到天理与七神降临覆灭，其遗民分别沦为不死诅咒者与丘丘人。
quote:
  text: 耕耘土地的，并非农具，而是钢铁与鲜血。
  source: 耕地机（遗迹守卫）设定与戴因斯雷布述评
infobox:
  地理位置: [[提瓦特]]地下深处（入口之一位于须弥苍漠囿土）
  历代王朝: 赤月王朝 → 黑日王朝（末代）
  核心科技: 耕地机（遗迹机械）、黑土炼金术、深渊能量研究
  关键人物: [[戴因斯雷布]]、[[卡皮塔诺]]、凯亚（亚尔伯里奇氏族）、阿贝多（莱茵多特造物）、皮耶罗（「丑角」）
  灭国事件: 五百年前「坎瑞亚灾变」
references:
  - label: 中文原神Wiki - 坎瑞亚
    url: https://wiki.biligame.com/ys/%E5%9D%8E%E7%91%9E%E4%BA%9A
  - label: Genshin Impact Wiki - Khaenri'ah
    url: https://genshin-impact.fandom.com/wiki/Khaenri%27ah
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 人类之光：无神之国的崛起

在[[尘世七执政]]分治地表的时代，不愿屈服于神明秩序的人类聚集在地下，建立了名为**坎瑞亚**的强大古国。这里没有神明，没有[[神之眼]]的庇佑，人民依靠「黑土炼金术」与高度发达的自动机械（被称为「耕地机」，即如今遍布提瓦特的遗迹守卫与遗迹巨像）开疆拓土，甚至喊出了「以钢铁与鲜血耕耘大地」的豪言。

坎瑞亚历史上历经**赤月王朝**（与「仆人」阿蕾奇诺的血脉相关）与**黑日王朝**。黑日王朝后期，宫廷痴迷于召唤世界之外的「[[降临者]]」（旅行者的血亲曾被奉为王子/公主）并深入探索深渊禁忌之力。

## 五罪人与五百年前的灾变

五百年前，末代国王伊尔明在疯狂中执意汲取深渊力量；宫廷最杰出的五位人物——**「预言家」维瑟弗尼尔、「黄金」莱茵多特、「极恶骑」苏尔特洛奇、「贤者」海洛塔帝、「猎月人」雷利尔**——瓜分了足以覆灭世界的深渊之力，成为名副其实的**「坎瑞亚五罪人」**。

失控的深渊魔兽（黄金王兽、杜林、厄里那斯、兽境猎犬）与[[禁忌知识]]如潮水般涌出坎瑞亚，席卷整个提瓦特大陆，史称**「坎瑞亚灾变」**。

为阻止世界毁灭，[[天理与四影|天理]]召集[[尘世七执政]]降临坎瑞亚（唯有[[大慈树王]]留守[[世界树]]）。在这场惨烈的战争中：
- 雷电真、大慈树王、初代水神厄歌莉娅相继陨落或付出生命；
- 坎瑞亚彻底覆灭，沦为废墟；
- 天理对坎瑞亚遗民降下双重惩罚：**纯血坎瑞亚人承受「不死诅咒」**（如[[戴因斯雷布]]、[[卡皮塔诺]]、愚人众统括官「丑角」皮耶罗），而**非纯血国民则被转化为丧失理智的「丘丘人」**（见[[层岩巨渊]]）。

## 遗留的火种与现世暗流

尽管亡国五百年，坎瑞亚的幽灵依然深刻支配着提瓦特的现代格局：
- **深渊教团**：由旅行者血亲与克洛伯等遗民创立，致力于以「命运的织机」复国并颠覆天理；
- **[[愚人众]]**：由前坎瑞亚宫廷法师「丑角」皮耶罗担任统括官，第一席执行官正是坎瑞亚天柱骑士[[卡皮塔诺]]；
- **蒙德与须弥**：凯亚身负坎瑞亚摄政王亚尔伯里奇氏族的血脉；阿贝多则是五罪人之一「黄金」莱茵多特的炼金造物。
`,Hv=`---
id: ochkanatlan-and-sacred-mountain
title: 奥奇卡纳塔与远古圣山
subtitle: 灰烬古城与火山腹地的龙众圣殿 · 纳塔上古燃素文明的宏伟骸骨
englishName: Ochkanatlan & Ancient Sacred Mountain
category: locations
region: 纳塔
era: 远古龙众文明至奥奇坎王朝覆灭
status: 已被旅行者与小龙伙伴完整探索，古代秘源机制归于沉寂
aliases:
  - 灰烬之城
  - 天蛇船
  - 图兰大火山圣山
tags:
  - 纳塔
  - 古文明
  - 七大龙王
  - 龙选者的旅迹
featured: false
summary: 纳塔西北部与图兰大火山内部的两大史诗级古文明遗迹。「奥奇卡纳塔」是混血蛇王奥奇坎建立并最终沉沦于灰烬的宏伟都城；而深埋图兰大火山腹地的「远古圣山」，则是更古老的火之龙众文明遗留的议事中心与燃素科技圣殿，见证了提瓦特光界古龙曾达到的惊人文明高度。
quote:
  text: 在人类尚未学会生火的年代，古龙便已在火山之心筑起星辰般璀璨的圣城。
  source: 远古圣山考据综述
infobox:
  地理位置: 纳塔西北部（奥奇卡纳塔）与沃陆之邦图兰大火山内部（远古圣山）
  核心奇观: 高空「天蛇船」、力向逆心、分流识海、审议之庭、秘源龙像
  历史缔造者: 火之古龙「焰主」修库特尔、[[玻娜与盗火贤者|盗火贤者库库尔坎]]、[[奥奇坎]]
  核心任务: [[龙选者的旅迹与远古圣山]]
quests:
  - name: 《流灰之国的迷旅人》
    type: 世界任务
    role: 探索奥奇卡纳塔与高空天蛇船
  - name: 《荒落之城的记述人》
    type: 世界任务
    role: 开启并深入图兰大火山内部的远古圣山
references:
  - label: 中文原神Wiki - 远古圣山
    url: https://wiki.biligame.com/ys/%E8%BF%9C%E5%8F%A4%E5%9C%A3%E5%B1%B1
  - label: Genshin Impact Wiki - Ochkanatlan
    url: https://genshin-impact.fandom.com/wiki/Ochkanatlan
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 奥奇卡纳塔：暴君与灰烬之城

高耸于纳塔西北角、终年笼罩在阴郁烟尘之中的**奥奇卡纳塔**，曾是初代火神希巴拉克逝世后，由半人半龙的「蛇王」[[奥奇坎]]建立的人类圣城。高悬于城市正上方的巨型浮空遗迹**「天蛇船」**，则是借用远古龙众秘源科技打造的空中堡垒。

然而随着奥奇坎因极度恐惧古龙而陷入暴政与疯狂，这座辉煌的都城最终在反抗起义与龙火中化为灰烬废墟，沦为纳塔人谈之色变的禁地，直至数百年前冒险家[[玻娜与盗火贤者|玻娜]]与现世的[[旅行者]]、[[小龙伙伴]]再度踏足。

## 远古圣山：颠覆认知的「古龙高科技文明」

若说奥奇卡纳塔承载着人类反抗古龙的近代史，那么深藏于沃陆之邦「图兰大火山」腹地的**远古圣山**，则彻底颠覆了世人对「远古龙族只是野蛮巨兽」的刻板印象：

> [!LORE]
> 在[[天理与四影|原初之人]]降临之前，由火之龙王「焰主」修库特尔统御的古龙族并非蒙昧野兽，而是建立过高度发达、以「燃素」驱动的**「秘源科技文明」**的智慧种族。远古圣山中的「分流识海」「审议之庭」与巨型「秘源龙像」，正是古龙们进行学术推演、同族议事乃至试图对抗天理与深渊的最高中枢。

正是在这片宏伟而苍凉的龙族文明骸骨深处，[[旅行者]]与[[小龙伙伴]]直面了[[玻娜与盗火贤者|盗火贤者库库尔坎]]遗留万年的试炼，最终彻底化解了「焰主之祝」的宿命，为纳塔绵延数千年的龙族古史画下了壮丽而温柔的句号。
`,Gv=`---
id: teyvat
title: 提瓦特
subtitle: 尘世七国所在的大陆 · 蛋壳之中的人界
englishName: Teyvat
category: locations
region: 提瓦特全域
era: 远古龙蜥时代至今
status: 现世主舞台
aliases:
  - 尘世七国
  - 方舟（希伯来语词源 Tevah）
tags:
  - 世界观核心
  - 七国
  - 虚假之天
  - 光界与人界
featured: true
summary: 《原神》故事展开的核心舞台，由蒙德、璃月、稻妻、须弥、枫丹、纳塔、至冬七国共同构成的大陆。在远古典籍与高层考据中，提瓦特实为原初之人以「蛋壳」隔绝宇宙虚空所开辟的「人界方舟」。
quote:
  text: 提瓦特的星空，是虚假的。
  source: 散兵（《未归的熄星》）与「博士」（须弥主线）
infobox:
  统治体系: [[天理与四影|天空岛]] → [[尘世七执政]]（七国体系）
  三界构成: 光界（元素）、人界（人类与魔神）、虚界（深渊）
  主要国家: 蒙德、璃月、稻妻、须弥、枫丹、纳塔、至冬
  世界之外: 暗之外海（七神庇护之外的荒原）、虚空星海
  核心根脉: [[世界树]]与地脉网络
references:
  - label: 中文原神Wiki - 提瓦特
    url: https://wiki.biligame.com/ys/%E6%8F%90%E7%93%A6%E7%89%B9
  - label: Genshin Impact Wiki - Teyvat
    url: https://genshin-impact.fandom.com/wiki/Teyvat
  - label: 原神世界观整理文档
    url: https://genshinlore.cn/
---

## 词源与「方舟」隐喻

「提瓦特（Teyvat）」源自希伯来语 *Tevah*，意为**「方舟」**。这一命名在《[[日月前事]]》中得到了呼应：原初之人[[天理与四影|法涅斯]]降临后，以蛋壳将这片大地与外界毁灭性的宇宙虚空隔绝开来，构筑起一道保护人类的屏障——这也正是「虚假之天」的本质所在。

## 三界学说：光界、人界与虚界

根据[[渊下宫]]与须弥的古老考据，提瓦特及周边维度由「三界」交织而成：
1. **光界（元素界）**：提瓦特最原初的底色，由狂暴而纯粹的元素力与七大龙王（如[[那维莱特]]的前世）主宰，龙蜥与元素生命皆源自光界。
2. **人界**：由法涅斯击败龙王后开辟的秩序世界，由[[世界树]]与地脉维系生命轮回，人类、魔神与[[尘世七执政]]皆居于此。
3. **虚界（深渊）**：存在于蛋壳之外、与光界和人界皆不相容的漆黑维度，也是[[禁忌知识]]与深渊魔兽的源头。

## 七国秩序与「暗之外海」

魔神战争结束后，提瓦特确立了由风、岩、雷、草、水、火、冰七位神明（[[尘世七执政]]）分别统御的七大国家。而在七国疆域之外的「暗之外海」，则流放着不愿臣服于新秩序的败北魔神与无神之地（例如曾独立于七神之外的[[坎瑞亚]]）。

随着[[愚人众]]筹谋收集全部[[神之心]]、深渊教团编织「命运的织机」、以及第四[[降临者]][[旅行者]]步入终局，这座运行了数千年的「方舟」正面临前所未有的剧变。
`,Yv=`---
id: the-chasm
title: 层岩巨渊
subtitle: 璃月西境深渊矿区 · 镇压深渊的寒天之钉与倒悬古城
englishName: The Chasm
category: locations
region: 璃月
era: 远古寒天之钉坠落至今
status: 地下矿区已解封探索
aliases:
  - 巨渊
  - 天星坠落之地
tags:
  - 璃月
  - 寒天之钉
  - 坎瑞亚
  - 夜叉
featured: false
summary: 位于璃月西部的巨大螺旋矿坑。地表与深邃地下矿区叠加了多重历史伤痕：远古坠落的寒天之钉、倒悬于地底的神秘古城、五百年前坎瑞亚灾变中夜叉浮舍与千岩军的死守，以及化作黑蛇骑士与丘丘人的坎瑞亚遗民归宿。
quote:
  text: 我是坎瑞亚宫廷卫队的一员，我的使命是保护国家与人民……即使已经不再是人。
  source: 哈夫丹 · 第二章·第四幕《回响渊底的安魂曲》
infobox:
  地理位置: 璃月西部边境（毗邻须弥）
  核心异象: 寒天之钉、黑泥（深渊淤泥）、倒悬的无名古城
  关键历史: 远古坠钉、五百年前浮舍与千岩军血战、黑蛇骑士巡守
  相关人物: [[戴因斯雷布]]、哈夫丹、浮舍、[[钟离]]、[[志琼]]
quests:
  - name: 《层岩巨渊深游记》系列任务
    type: 世界任务
    role: 深入地底矿区、净化寒天之钉周围黑泥
  - name: 第二章·第四幕《回响渊底的安魂曲》
    type: 魔神任务（旅人章）
    role: 揭晓丘丘人真相与哈夫丹之死
  - name: 间章·第二幕《危途疑踪》
    type: 魔神任务
    role: 揭晓五百年前夜叉浮舍与伯阳的牺牲
references:
  - label: 中文原神Wiki - 层岩巨渊
    url: https://wiki.biligame.com/ys/%E5%B1%82%E5%B2%A9%E5%B7%A8%E6%B8%8A
  - label: Genshin Impact Wiki - The Chasm
    url: https://genshin-impact.fandom.com/wiki/The_Chasm
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 寒天之钉与倒悬古城

层岩巨渊最底部的巨型水晶柱，正是天空岛在远古时期投下的**「寒天之钉」**之一。考据普遍认为，天空岛投下寒天之钉并非单纯的惩罚，而是为了强行**镇压并修补自地底涌出的深渊污染与[[禁忌知识]]**（与龙脊雪山、[[鹤观]]的坠钉事件遥相呼应）。

在矿区深处，矗立着一座**完全倒悬于洞窟顶部的宏伟古城**。其建筑风格早于七国体系，甚至早于[[坎瑞亚]]，属于远古统一文明的遗存。古城中心的池水具有微弱压制不死诅咒痛苦的奇效，因此五百年来，无数行将消逝的丘丘人会本能地步入层岩巨渊深处，静静等待生命的终点。

## 丘丘人真相与哈夫丹的守望

在魔神任务《回响渊底的安魂曲》中，[[旅行者]]与[[戴因斯雷布]]深入倒悬古城，目睹了令人心碎的真相：
- 深渊教团企图利用古城的净化装置强行解除丘丘人的诅咒，却只会导致他们承受百倍痛苦而灰飞烟灭；
- 守护着丘丘人、用残破躯体挡住装置冲击的「黑蛇骑士」，正是戴因五百年前的副官——**哈夫丹**。即便沦为没有语言的魔物，他依然履行着「保护坎瑞亚人民」的最后命令。

## 五百年前的血战：浮舍与千岩军

在间章《危途疑踪》中，被困于层岩巨渊异空间的旅行者一行人，揭开了五百年前[[坎瑞亚]]灾变波及璃月时的惨烈往事：当漆黑兽潮自层岩巨渊涌出时，雷夜叉**浮舍**与奇门术士**伯阳**、以及整支千岩军毅然步入绝地，以「太威仪盘」将自己与无数魔物一同永久封印在深渊空间之中，换来了璃月港的安宁。
`,Kv=`---
id: tsurumi-island
title: 鹤观
subtitle: 浓雾笼罩的遗忘之岛 · 雷鸟卡帕奇莉与少年阿瑠的千年轮回
englishName: Tsurumi Island
category: locations
region: 稻妻
era: 远古坠钉至魔神战争时期（现已解除轮回）
status: 浓雾已散，往昔灵魂终得安息
aliases:
  - 雾海之岛
tags:
  - 稻妻
  - 寒天之钉
  - 世界任务
  - 雷鸟
featured: false
summary: 稻妻最南端终年被迷雾与雷暴封锁的荒岛。数千年前，岛上先民因误解神意将与雷鸟卡帕奇莉结为挚友的少年「阿瑠」献祭，引发雷鸟降下灭岛天罚，令全岛灵魂陷入日复一日重复祭典的永恒轮回。
quote:
  text: 听好了，阿瑠。不管走多远，我都一定会再为你唱歌的。
  source: 鹤观先民少年阿瑠 · 世界任务《雾海纪行》
infobox:
  地理位置: 稻妻南部外海
  守护神明: 雷鸟「卡帕奇莉」（后被[[雷电影]]斩杀于清籁岛）
  关键人物: 少年[[阿瑠]]、女祭司宇奈、墨田与阿釜
  历史遗迹: 惑饲滩、千来神祠、知比山壁画（远古文明遗迹）
quests:
  - name: 《雾海纪行》四日连环任务
    type: 世界任务
    role: 打破鹤观千年轮回、履行阿瑠与雷鸟的约定
references:
  - label: 中文原神Wiki - 鹤观
    url: https://wiki.biligame.com/ys/%E9%B9%A4%E8%A7%82
  - label: Genshin Impact Wiki - Tsurumi Island
    url: https://genshin-impact.fandom.com/wiki/Tsurumi_Island
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 两代文明与浓雾的起源

鹤观的历史至少叠加了两层文明：
1. **更古老的地下壁画文明**：在知比山与遗迹深处的壁画中，描绘着仰望「三轮明月」与星辰的远古人类，直到某颗来自天穹的「异物」（推测为寒天之钉）坠落，掀起了终年不散的浓雾，第一代文明就此湮灭。
2. **雷鸟信仰的部族文明**：后来迁居于此的新先民在浓雾中艰难求生，偶遇了能够拨开迷雾的巨大雷鸟，遂将其奉为神明，并发展出「黄金祭典」的习俗。

## 阿瑠与卡帕奇莉的悲剧

高傲的雷鸟原本对弱小的人类漠不关心，直到它听见了人类少年**阿瑠**清澈动听的歌声。雷鸟喜爱上了少年的歌，甚至欣然接受了少年为它取的名字——**「卡帕奇莉」**，并与阿瑠约定来年再听他唱歌。

然而，愚昧而恐惧迷雾的部族大祭司（亦是阿瑠的父亲）误以为唯有献上最珍贵的祭品才能取悦神明。在祭典之日，先民们在阿瑠毫无防备的情况下将他残忍献祭，并将他的鲜血盛入高脚杯献给雷鸟。

当卡帕奇莉满怀期待地飞临鹤观，看到的却是空无一人的祭坛与挚友的鲜血。极致的悲痛与愤怒彻底吞噬了雷鸟——它降下毁天灭地的紫雷，一夜之间摧毁了整座鹤观岛，并在临走前降下诅咒，令岛上所有先民的记忆与灵魂被困在「祭典前夕」的地脉异常中，日复一日重复着死亡与遗忘。

愤怒的雷鸟随后飞往清籁岛肆虐，最终被[[雷电影]]斩杀，其怨念化作「雷音权现」，而一缕羽毛则成为圣遗物「如雷的盛怒」的由来。

## 跨越千年的约定

数千年后，受作家墨田委托踏入鹤观的[[旅行者]]，在轮回的迷雾中结识了尚未意识到自己早已死去的阿瑠。旅行者摧毁了维持轮回的四座栖木，将附有雷鸟残魂的「奇特的羽毛」带到清籁岛与鹤观，让阿瑠终于再次为卡帕奇莉唱响了那首跨越千年的歌谣。

歌声落幕，雷鸟的怨念消散，阿瑠与鹤观所有先民的灵魂化作微光升上夜空，结束了长达数千年的悲剧轮回。
`,Vv=`---
id: alain-guillotin
title: 阿兰·吉约丹
subtitle: 枫丹科学院创始人「奇械公」 · 终生以理性对抗宿命的科学巨匠
englishName: Alain Guillotin
category: npcs
region: 枫丹
era: 约 400 年前（坎瑞亚灾变后活跃）
status: 已故（隐居晚年后逝世，留下的机械遗产影响枫丹数百年）
aliases:
  - 奇械公
  - 阿兰
tags:
  - 枫丹
  - 水仙十字结社
  - 枫丹科学院
  - 历史人物
featured: false
summary: 四百年前枫丹历史上最伟大的科学家，枫丹科学院创始人，被尊称为「奇械公」。他是玛丽安·吉约丹的亲兄长、发条机关与荒芒能源体系的奠基人，也是西摩尔的制造者。他与挚友雷内因救世理念分歧而彻底反目，一生背负着失去妹妹的痛楚，最终孤老终生。
quote:
  text: 倘若世界真的注定毁灭，人类也应当凭借自己的理性与双手去面对，而不是交出灵魂。
  source: 阿兰·吉约丹 · 枫丹文献与水仙十字院档案
infobox:
  身份: 枫丹科学院创始人 / 前逐影庭成员 / 「奇械公」
  出身: 水仙十字院孤儿（后被逐影猎人埃马纽埃尔·吉约丹收养）
  伟大成就: 发明荒芒湮灭能源体系、现代发条机关原型、[[西摩尔]]
  核心羁绊: [[安与玛丽安|玛丽安·吉约丹]]（亲妹）、[[雷内]]（昔日挚友兼宿敌）、雅各布、[[卡特皮拉|卡特]]
  相关任务: [[水仙的安与水仙十字结社]]
references:
  - label: 中文原神Wiki - 阿兰·吉约丹
    url: https://wiki.biligame.com/ys/%E9%98%BF%E5%85%B0%C2%B7%E5%90%89%E7%BA%A6%E4%B8%B9
  - label: Genshin Impact Wiki - Alain Guillotin
    url: https://genshin-impact.fandom.com/wiki/Alain_Guillotin
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 理性与神秘学的分道扬镳

阿兰·吉约丹自幼便是百年难遇的机械奇才。在水仙十字院的童年时光里，他与妹妹玛丽安、挚友[[雷内]]和雅各布曾亲密无间。然而，随着[[雷内]]推演出预测枫丹毁灭的「世界式」并逐渐沉迷于深渊血肉与原始胎海的禁忌秘仪，笃信科学、秩序与人类独立意志的阿兰与挚友产生了不可调和的裂痕。

- **[[雷内]]**试图通过溶解肉体、融合全人类意识来创造超越命运的「人为[[降临者]]」；
- **阿兰**则坚信只有依靠脚踏实地的科学与机械技术（他据此研发了驱动整个现代枫丹的荒芒能源与发条机关），才能让人类保有尊严地对抗灾难。

## 痛失挚爱与寂寞晚年

命运给予了这位理性主义者最残酷的打击：在厄里那斯体内清剿水仙十字结社的惨烈冲突中，他最珍爱的妹妹[[安与玛丽安|玛丽安]]「死」于爆炸与深渊魔潮之中（阿兰至死不知妹妹已与院长莉利丝融合并沉睡在安眠处），他为妹妹亲手打造的护卫犬[[西摩尔]]亦不知所踪。

尽管阿兰此后创立了辉煌的枫丹科学院、以「奇械公」之名永载枫丹史册，但他的内心从此彻底封闭。晚年的他辞去一切公职，闭门不出，独自在工坊中潜心打造一件始终未向外人公开的「终极造物」。

> [!THEORY]
> 在枫丹考据圈中，阿兰·吉约丹晚年封闭工坊所制造的「神秘人形机关」，与[[愚人众]]第七席执行官「木偶」桑多涅（及其身旁的巨大发条绅士）存在极高的视觉与技术关联——她甚至可能是阿兰出于对妹妹玛丽安的无尽思念所留下的科技遗绪。
`,Qv=`---
id: ann-and-mary-ann
title: 安与玛丽安
subtitle: 沉眠于童话的融合意识 · 走出「安眠处」的纯水精灵
englishName: Ann & Mary-Ann Guillotin
category: npcs
region: 枫丹
era: 约 400 年前（水仙十字院惨剧）至今
status: 二者皆已走出四百年梦境，与西摩尔共同踏上游历提瓦特的旅途
aliases:
  - 玛丽安·吉约丹
  - 水仙十字的安
  - 莉利丝（融合半身）
tags:
  - 枫丹
  - 水仙十字结社
  - 纯水精灵
  - 世界任务NPC
featured: true
summary: 贯穿枫丹史诗世界任务《水仙的安与水仙十字结社》的核心灵魂人物。四百年前，逐影猎人玛丽安·吉约丹在与结社的厄里那斯冲突中濒死，与水仙十字院纯水精灵院长莉利丝意识融合，遁入童话梦境「安眠处」；数百年后，她对往昔的思念孕育出纯水精灵「安」，最终借旅行者之手打破了漫长梦魇。
quote:
  text: 我既不是阿兰的妹妹玛丽安，也不是温柔的院长莉利丝……但我们都曾深爱过那个夏天的水仙十字院。
  source: 玛丽安 · 《水仙的安》与《藻海的寻踪》
infobox:
  人类原身: 玛丽安·吉约丹（[[阿兰·吉约丹]]之妹，逐影庭猎人）
  融合半身: 莉利丝（原水仙十字院院长，纯水精灵）
  梦境衍生: 纯水精灵「安」（由融合体玛丽安的思念与童话执念孕育而生）
  核心羁绊: [[阿兰·吉约丹]]、[[西摩尔]]、[[雷内]]、[[卡特皮拉]]、[[旅行者]]
  核心任务: [[水仙的安与水仙十字结社]]
quests:
  - name: 《水仙的安》（水仙十字大冒险）
    type: 世界任务
    role: 绝对主角
  - name: 《藻海的寻踪》（水仙十字终章）
    type: 世界任务
    role: 核心见证者与新生者
    link: narzissenkreuz-questline
references:
  - label: 中文原神Wiki - 安
    url: https://wiki.biligame.com/ys/%E5%AE%89
  - label: Genshin Impact Wiki - Mary-Ann
    url: https://genshin-impact.fandom.com/wiki/Mary-Ann
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 水仙十字院的温暖纽带与厄里那斯悲剧

四百年前，**玛丽安·吉约丹**与兄长[[阿兰·吉约丹]]、[[雷内]]、雅各布一同在「水仙十字院」长大。被逐影猎人埃马纽埃尔收养后，开朗温柔的玛丽安成为逐影庭成员，兄长阿兰还为她专门打造了贴身机械狗护卫[[西摩尔]]。

然而，当挚友[[雷内]]与雅各布创立水仙十字结社并走向禁忌实验后，昔日伙伴最终在厄里那斯体内的清剿战役中兵戎相见。剧烈爆炸中，[[西摩尔]]为护主严重损毁，玛丽安也身受致命重伤。

危急关头，一直深爱着孩子们的纯水精灵院长**莉利丝**紧紧拥抱了垂死的玛丽安——二者的意识在绝望与温柔中融为一体，化作了一位既拥有玛丽安记忆、又保有莉利丝纯粹之心的全新存在：**纯水精灵「玛丽安」**。

## 安眠处的梦境与「勇者安」的诞生

无法承受现实中伙伴分崩离析、挚爱逝去的巨大痛苦，融合体玛丽安将自己封闭在由记忆编织的水下秘境**「安眠处」**里，一遍又一遍重复着水仙十字院的童话故事。

在长达四百年的孤寂思念中，玛丽安的愿望竟在无意间孕育出了一个全新的纯水精灵——**「安」**。安最初以为自己是「水仙十字冒险团」的新人勇者，怀揣着「打倒恶龙纳齐森十字、拯救公主玛丽安」的单纯梦想，拉着[[旅行者]]踏上了揭开尘封历史的旅程。

## 走出童话，去往真正的远方

在终章《藻海的寻踪》中，当[[旅行者]]、安、[[西摩尔]]与[[卡特皮拉]]共同重铸[[水仙十字圣剑]]并令[[雷内]]释怀消散后，众人终于推开了「安眠处」紧闭的木门。

面对跨越四百年依然忠心守候的[[西摩尔]]与由自己愿望诞生的「安」，沉眠已久的玛丽安终于含泪接受了过往的离别。她不再执着于停留在过去的水仙童话里，而是牵起安与西摩尔的手，走出秘境，一同踏上了去往提瓦特真实世界的崭新旅途。
`,$v=`---
id: arama
title: 兰罗摩
subtitle: 森林之子 · 化作新「桓摩树」的兰那罗
englishName: Arama
category: npcs
region: 须弥
era: 现世
status: 已化作新的「桓摩树」永驻桓那兰那
aliases:
  - 兰那罗·兰罗摩
  - 那菈法留纳的伙伴
tags:
  - 须弥
  - 森林书
  - 兰那罗
  - 禁忌知识
featured: false
summary: 须弥史诗级世界任务《森林书》的核心主角之一，一只年轻而充满好奇心的兰那罗。为拯救人类女孩拉娜并彻底净化「无留陀」的污染，他最终献出自己全部的记忆，化作新的桓摩树，并化为旅行者记忆中的一粒种子。
quote:
  text: 森林会记住一切。即使兰罗摩忘记了，只要那菈记得，我们就永远在一起。
  source: 兰罗摩 · 世界任务《森林书》终章
infobox:
  身份: 须弥森林精灵「兰那罗」
  起源: 诞生于[[大慈树王]]（草神）的眷属谱系
  核心任务: [[森林书]]
  最终归宿: 献出全部记忆，成长为新的「桓摩树」
  关键羁绊: [[旅行者]]（金色的那菈）、拉娜、兰拉迦、兰穆护昆达
  初登场: 世界任务《森林书·梦中的苗圃》
quests:
  - name: 《森林书》全篇（梦中的苗圃、无忧节、失梦的国土）
    type: 世界任务
    role: 核心同伴与终章献祭者
references:
  - label: 中文原神Wiki - 兰罗摩
    url: https://wiki.biligame.com/ys/%E5%85%B0%E7%BD%97%E6%91%A9
  - label: Genshin Impact Wiki - Arama
    url: https://genshin-impact.fandom.com/wiki/Arama
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 兰那罗的「记忆」法则

在须弥雨林深处，生活着唯有拥有童心的孩子才能看见的森林精灵——**兰那罗**。对于兰那罗而言，**记忆即是力量**。每当他们施展强大的「兰拉迦之力」去治愈森林或抵御灾厄时，都会永久性地消耗掉珍贵的回忆。

兰罗摩是一只充满勇气与善意的年轻兰那罗。为了获取能够治愈人类巡林官拉娜的「桓摩果」，他与被称作「金色的那菈」的[[旅行者]]结伴同行，筹备数百年一度的盛典「无忧节」，并在旅途中收集了无数关于友情、美食与冒险的美好记忆。

## 决战「无留陀的化身」

随着旅途深入，二人抵达了被漆黑灾厄「无留陀」（即[[禁忌知识]]与死域在须弥森林中的显化）侵蚀的「旧桓那兰那」。数百年前，伟大的兰那罗兰穆护昆达曾在此牺牲自己封印死域，而今封印松动，无留陀的化身再度苏醒。

在最终决战中，兰罗摩倾尽自己积攒的所有力量与记忆，为[[旅行者]]构筑护盾、弹奏森林之歌，共同彻底消灭了无留陀的化身。

## 化作新树，永驻梦境

战斗结束后，枯萎的旧桓摩树已无法再结出拯救拉娜的果实。兰罗摩平静地接受了自己的使命——**以自身全部的生命与记忆为养料，成长为新的「桓摩树」**，结出纯净的桓摩果救回了拉娜。

在彻底化为树木前，他与旅行者做了最后的告别，只求「金色的那菈」能将关于自己的记忆带去更远的地方。

> [!LORE]
> 兰罗摩的牺牲与须弥主线中[[大慈树王]]的自我抹除形成了绝妙的互文：二者都以「遗忘自身」换取「世界的生机」，而唯有[[旅行者]]作为异世界的见证者，替他们把「曾存在过的证明」铭记了下来。
`,Xv=`---
id: bona-and-kukulkan
title: 玻娜与盗火贤者
subtitle: 花羽会冒险家的残影与古龙「库库尔坎」 · 奥奇卡纳塔的千年布局
englishName: Bona & Kukulkan (Sage of the Stolen Flame)
category: npcs
region: 纳塔
era: 远古龙众时代至现世
status: 真正的玻娜早已在数百年前牺牲；盗火贤者在远古圣山终局落幕
aliases:
  - 玻娜
  - 盗火贤者
  - 库库尔坎
  - 瓦萨克拉胡巴肯
tags:
  - 纳塔
  - 奥奇卡纳塔
  - 远古圣山
  - 龙选者的旅迹
featured: false
summary: 串联起纳塔《流灰之国的迷旅人》与《荒落之城的记述人》两大史诗世界任务的核心人物组合。玻娜原是数百年前探索奥奇卡纳塔而牺牲的花羽会冒险家少女；而将燃素火种传授给人类的传奇古龙「盗火贤者」库库尔坎，则在现世借玻娜之姿一路引导旅行者与小龙伙伴揭开天蛇船与远古圣山的最终真相。
quote:
  text: 哪怕我早已成为灰烬之城的一缕幻影，我依然想亲眼看一看，天蛇船之上的那片天空。
  source: 玻娜 · 《流灰之国的迷旅人》
infobox:
  玻娜（Bona）: 数百年前花羽会冒险家（继承父志探寻奥奇卡纳塔，最终遇难）
  盗火贤者: 古龙「瓦萨克拉胡巴肯 / 库库尔坎」，盗取燃素火种传予人类
  血缘渊源: 盗火贤者是[[奥奇坎]]之生父，亦为古代龙众最高智者之一
  核心布局: 引导[[旅行者]]与[[小龙伙伴]]获取通牒金盘、开启[[奥奇卡纳塔与远古圣山|远古圣山]]
  核心任务: [[龙选者的旅迹与远古圣山]]
quests:
  - name: 《流灰之国的迷旅人》（奥奇卡纳塔）
    type: 世界任务
    role: 全程同行者与终章身份反转核心
  - name: 《荒落之城的记述人》（远古圣山）
    type: 世界任务
    role: 揭晓盗火贤者万年筹谋与终局抉择
references:
  - label: 中文原神Wiki - 盗火贤者
    url: https://wiki.biligame.com/ys/%E7%9B%97%E7%81%AB%E8%B4%A4%E8%80%85
  - label: Genshin Impact Wiki - Bona
    url: https://genshin-impact.fandom.com/wiki/Bona
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 冒险家「玻娜」的温柔幻影

在《流灰之国的迷旅人》开篇，深入灰烬废墟**[[奥奇卡纳塔与远古圣山|奥奇卡纳塔]]**的[[旅行者]]与[[小龙伙伴]]，结识了爽朗热忱的冒险家少女**玻娜**。她自称为了完成父亲未竟的冒险梦，前来古城寻找传说中的宝物「回还之玉」，并一路陪伴旅行者与化作小龙「绿松石」的[[奥奇坎]]突破重重阻碍，最终登上高悬云端的巨型遗迹**「天蛇船」**。

然而，在旅程的终点，令人心碎的真相悄然降临——**真正的人类少女玻娜早在数百年前的那次探索中便已遇难**。一路上与旅行者并肩谈笑、彼此鼓励的「玻娜」，实则是远古智者借助她残存的记忆与梦想所投影出的引路幻影。即便得知自己早已不在人世，玻娜留下的纯粹愿望依然在最后化作祝福，护送旅行者走向未来。

## 「盗火贤者」库库尔坎的万年算计

隐藏在玻娜幻影与整个纳塔远古史背后的真正操盘手，正是纳塔神话中大名鼎鼎的**「盗火贤者」——古龙瓦萨克拉胡巴肯（库库尔坎）**。

在龙族辉煌的远古纪元，面对外来的[[天理与四影|原初之人]]与深渊侵蚀，库库尔坎敏锐地预见到旧龙众文明终将走向衰亡。他做出了惊世骇俗的抉择：
1. **向人类传火**：他将龙众掌握的「燃素」技艺与文明火种偷偷传授给弱小的人类，因此被人类尊为「盗火贤者」，也被古龙同胞视为叛徒；
2. **缔造混血儿[[奥奇坎]]**：他试图通过创造人龙混血的儿子来架起双界桥梁，却因父子决裂与奥奇坎的堕落而惨痛失败；
3. **布局远古圣山与「龙选者」**：数千年后，他将最后的希望押注在身负「焰主之祝」的[[小龙伙伴]]与[[旅行者]]身上，借「玻娜」之手引导众人拿到通牒金盘、步入图兰大火山深处的[[奥奇卡纳塔与远古圣山|远古圣山]]，亲眼见证龙众与人类究竟该走向毁灭还是新生。

最终，面对旅行者与[[小龙伙伴]]用纯粹羁绊给出的答案，这位筹谋了数千年、冷酷又孤独的古龙贤者，终于放下了背负万年的重担，将纳塔的未来彻底交给了新时代的生灵。
`,Zv=`---
id: capitano
title: 卡皮塔诺
subtitle: 愚人众执行官第一席「队长」 · 坎瑞亚天柱骑士「瑟雷恩」
englishName: Il Capitano (Thrain)
category: npcs
region: 纳塔
era: 五百年前坎瑞亚灾变至今
status: 坐镇纳塔「奥奇坎纳塔」王座，以自身不死之身维系夜神之国地脉
aliases:
  - 队长
  - 瑟雷恩
  - 天柱骑士
  - 愚人众第一席
tags:
  - 愚人众
  - 坎瑞亚
  - 纳塔
  - 不死诅咒
featured: true
summary: 愚人众执行官中实力居首的第一席「队长」，真实身份是五百年前覆灭古国坎瑞亚的传奇英雄「天柱骑士」瑟雷恩。他怀揣着无数战友的亡魂，跨越五百年重返纳塔，最终以自身的不死诅咒破解了死之执政的规则，拯救了夜神之国。
quote:
  text: 哪怕肉身腐朽，骑士的荣耀与战友的归宿，也绝不容亵渎。
  source: 卡皮塔诺 · 纳塔魔神任务第五章
infobox:
  身份: [[愚人众]]执行官第一席「队长」 / 原[[坎瑞亚]]天柱骑士
  本名: 瑟雷恩（Thrain）
  诅咒: 纯血坎瑞亚人的不死诅咒（肉体不断腐朽却永不死亡）
  核心对弈: [[天理与四影|死之执政·若娜瓦]]
  关键羁绊: 玛薇卡（火神）、夜神、坎瑞亚与纳塔战死将士
  初登场: 愚人众冬夜愚戏PV（实机主线登场于纳塔第五章）
quests:
  - name: 第五章·第一至五幕（纳塔主线）
    type: 魔神任务
    role: 核心对手、盟友与终章破局者
references:
  - label: 中文原神Wiki - 卡皮塔诺
    url: https://wiki.biligame.com/ys/%E9%98%9F%E9%95%BF
  - label: Genshin Impact Wiki - Il Capitano
    url: https://genshin-impact.fandom.com/wiki/Il_Capitano
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 身份揭秘：天柱骑士瑟雷恩

在[[愚人众]]十一席执行官中，第一席「队长」卡皮塔诺以绝对的武力、严明的荣誉感与深不可测的威严著称。直到纳塔主线展开，其面具之下隐藏了五百年的真身才得以揭晓：

他并非至冬本土人，而是五百年前[[坎瑞亚]]最负盛名的四大柱石之一——**「天柱骑士」瑟雷恩**。在坎瑞亚灾变爆发时，他曾率领部下逃离沦陷的故土，并一度在纳塔与纳塔战士并肩抵抗深渊入侵。

## 腐朽之躯与千魂之心

与其他纯血坎瑞亚人（如[[戴因斯雷布]]）一样，瑟雷恩同样遭受了[[天理与四影|死之执政·若娜瓦]]降下的**不死诅咒**。五百年来，他的血肉在诅咒中持续腐败，却无法迎来解脱的死亡。

更令人震撼的是，他借助坎瑞亚特制的「心脏装置」，将五百年来在坎瑞亚与纳塔战死、却因地脉崩坏而无处安息的**无数战友的灵魂全部收纳在自己体内**。他忍受着灵魂低语与五百年无法入眠的煎熬，只为替这些亡魂寻得一处可以安眠的归宿。

## 以不死之身破局「死之执政」

在纳塔抵御深渊的终极战役后，火神玛薇卡因动用了来自[[天理与四影|死之执政·若娜瓦]]的力量，必须按照古老契约支付「死亡」的代价；同时，纳塔脆弱的「夜神之国」地脉也面临崩塌危机。

在若娜瓦降临见证死亡的刹那，卡皮塔诺挺身而出，提出了震撼高天的破局方案——**由他来代替玛薇卡支付「死亡」的代价，并与夜神融合以重塑地脉**。

> [!LORE]
> 这是一场极其精妙的规则博弈：若娜瓦既不能违背「索取死亡代价」的契约，又绝不愿撤回施加在坎瑞亚人身上的「不死诅咒」。卡皮塔诺利用这两条神圣法则的根本矛盾，逼迫若娜瓦放弃索命，从而实现了**以永恒不死的生命力为夜神之国供能、同时让体内所有战友的亡魂得以进入地脉安息**的完美结局。

最终，卡皮塔诺端坐于奥奇坎纳塔的王座之上，陷入永恒的沉眠。这位跨越五百年的骑士，用最崇高的牺牲兑现了对战友、对纳塔、也对自己灵魂的最后承诺。
`,Jv=`---
id: cassiodor
title: 卡西奥多
subtitle: 雷穆利亚末代调律师「黄金猎人」 · 寄宿于白猫「小呜斯」的千年守护者
englishName: Cassiodor (Monsieur Os)
category: npcs
region: 枫丹
era: 雷穆利亚帝国时期至今（数千年）
status: 完成终结「福波斯」的千年夙愿，灵魂最终归于安宁
aliases:
  - 小呜斯
  - 呜斯先生
  - 黄金猎人
tags:
  - 枫丹
  - 雷穆利亚
  - 谐律上的咏叙诗
  - 世界任务NPC
featured: false
summary: 枫丹远古帝国「雷穆利亚」的四位大调律师之一，也是《谐律上的咏叙诗》的核心旅伴。帝国覆灭前夕被神王雷穆斯秘密剥离灵魂得以幸存，随后以「黄金猎人」之名抗击疯狂的波爱修斯长达数千年，最终将残存意识寄宿于佩特莉可镇的白猫「小呜斯」体内，带领旅行者终结了失控的大乐章。
quote:
  text: 哪怕身躯早已化作尘土，哪怕只剩下一副猫咪的躯壳，我也必须为那个傲慢而辉煌的旧梦画上休止符。
  source: 卡西奥多（小呜斯） · 世界任务《谐律上的咏叙诗》
infobox:
  身份: 原雷穆利亚大调律师 / 「黄金猎人」 / 白猫「小呜斯」
  故主与宿敌: [[雷穆斯与斯库拉|神王雷穆斯]]（旧主）、波爱修斯（堕落的同僚与宿敌）
  千年误解: 曾长久误以为[[雷穆斯与斯库拉|龙蜥亲王斯库拉]]背叛并毁灭了雷穆利亚
  现世伙伴: [[旅行者]]、派蒙
  核心任务: [[谐律上的咏叙诗]]
quests:
  - name: 《谐律上的咏叙诗》全篇（诡镇之梦、被缚的囚徒、安魂曲）
    type: 世界任务
    role: 全程向导与核心主角
references:
  - label: 中文原神Wiki - 卡西奥多
    url: https://wiki.biligame.com/ys/%E5%8D%A1%E8%A5%BF%E5%A5%A5%E5%A4%9A
  - label: Genshin Impact Wiki - Cassiodor
    url: https://genshin-impact.fandom.com/wiki/Cassiodor
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 从蛮族少年到大调律师

数千年前，在枫丹尚由失落古国「雷穆利亚」统治的时代，出身边陲「蛮族」的少年**卡西奥多**凭借过人的音乐天赋与坚韧心性，获得了神王[[雷穆斯与斯库拉|雷穆斯]]的赏识，被拔擢为帝国四大调律师之一。

当统御帝国命运的巨型交响乐章「福波斯」因吸收过多傲慢与杀戮而逐渐扭曲、走向失控时，清醒过来的神王雷穆斯暗中将最值得信赖的卡西奥多的灵魂从大乐章中剥离并遣离王城——这让卡西奥多成为唯一未随帝国一同沉入海底的调律师。

## 黄金猎人与白猫「小呜斯」

雷穆利亚在海潮中沉没后，拒绝接受亡国现实的首席调律师**波爱修斯**沦为失控乐章的傀儡，企图通过掠夺后世人类的灵魂来复活黄金帝国。为了阻止同僚的疯狂，卡西奥多化身为后世枫丹传说中的**「黄金猎人」**，率领初代逐影猎人（包括最初守护枫丹的人类先民）与波爱修斯展开了跨越数百年的暗战。

随着漫长岁月耗尽了他的魔像之躯，卡西奥多将自己最后残存的灵魂寄宿在了佩特莉可镇一只优雅聪慧的白猫——**「小呜斯（呜斯先生）」**的体内。

## 冰释千年的误解与最终安魂

在[[谐律上的咏叙诗]]中，波爱修斯的乐章再次苏醒并夺走了佩特莉可镇居民的意识。小呜斯引导[[旅行者]]潜入海底「旧日之海」，直面被锁链禁锢千年的水龙蜥亲王[[雷穆斯与斯库拉|斯库拉]]。

因为当年身在王城之外，卡西奥多一直痛恨斯库拉「背信弃义、率军覆灭雷穆利亚」。直到解开封印、亲耳听到斯库拉道出当年与雷穆斯秘密定下的《安魂曲》计划真相后，卡西奥多积压千年的愧疚与怨恨才彻底消散。

最终，他与斯库拉、旅行者并肩击溃了波爱修斯，令失控的黄金大乐章彻底沉寂。心愿已了的卡西奥多将小呜斯的身体归还给平静的小镇生活，自己则微笑着告别了这个不再需要黄金旧梦的新时代。
`,Iv=`---
id: caterpillar
title: 卡特皮拉
subtitle: 梅洛彼得堡的神秘「少年」 · 承载人类记忆的智慧丘丘人
englishName: Caterpillar
category: npcs
region: 枫丹
era: 约 400 年前转化至今
status: 告别水仙十字结社，独自步入未知前路（记忆面临磨损与消散风险）
aliases:
  - 卡特·谢尔比乌斯（前身记忆来源）
  - 毛毛虫
tags:
  - 枫丹
  - 水仙十字结社
  - 丘丘人
  - 世界任务NPC
featured: false
summary: 枫丹世界任务《未完成的喜剧》与《藻海的寻踪》的核心角色。外表是礼貌早熟的梅洛彼得堡小男孩，真实形态却是拥有高度人类智慧与记忆的丘丘风行游侠。他诞生于四百年前雷内挽救病危助手「卡特」的失败深渊实验，在漫长的非人生涯中始终试图成为「真正的人类」。
quote:
  text: 蝴蝶终究会飞走，而哪怕只是一只尚未化茧的毛毛虫，也曾认真地梦想过天空。
  source: 卡特皮拉 · 《未完成的喜剧》与《藻海的寻踪》
infobox:
  本质: 被注入人类记忆的特殊丘丘风行游侠（可幻化为少年形态）
  前身渊源: 卡特·谢尔比乌斯（[[阿兰·吉约丹]]的挚友兼助手）
  创造者: [[雷内]]（纳齐森十字）
  关键羁绊: 小女孩兰诺赫、[[安与玛丽安]]、[[西摩尔]]、[[旅行者]]
  核心任务: [[水仙的安与水仙十字结社]]（《未完成的喜剧》→《藻海的寻踪》）
quests:
  - name: 《未完成的喜剧》系列任务
    type: 世界任务
    role: 核心主角（梅洛彼得堡越狱与护送兰诺赫）
  - name: 《藻海的寻踪》终章
    type: 世界任务
    role: 核心同伴（直面创造者雷内与告别童话）
    link: narzissenkreuz-questline
references:
  - label: 中文原神Wiki - 卡特皮拉
    url: https://wiki.biligame.com/ys/%E5%8D%A1%E7%89%B9%E7%9A%AE%E6%8B%89
  - label: Genshin Impact Wiki - Caterpillar
    url: https://genshin-impact.fandom.com/wiki/Caterpillar
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「卡特」的悲剧与禁忌实验

四百年前，自然哲学学院的助手**卡特·谢尔比乌斯**是[[阿兰·吉约丹]]与[[雷内]]的忠实伙伴，待玛丽安如亲妹妹一般。然而他不幸身患绝症，肉体迅速衰败。

为了挽救好友，[[雷内]]与雅各布冒险对其使用了来自深渊魔兽厄里那斯的禁忌转化实验——结果却酿成了灾难性的失败，卡特在极度痛苦中崩解化作不可名状的漆黑残骸。怀着深重的愧疚与执念，化身「纳齐森十字」的雷内提取了卡特残存的记忆与意志，将其注入了一只丘丘风行游侠的体内，赋予其「卡特皮拉（Caterpillar，毛毛虫）」之名，期盼他有朝一日能如蝴蝶般蜕变。

## 梅洛彼得堡的《未完成的喜剧》

拥有智慧与礼仪、却背负着魔物躯壳的卡特皮拉在枫丹流浪了数百年，一度被囚禁于水下监狱「梅洛彼得堡」。在任务《未完成的喜剧》中，他以早熟冷静的人类少年形象与[[旅行者]]合作，不惜冒着暴露真身的风险，也要将无辜的女孩兰诺赫送回地面与家人团聚。

对他而言，帮助弱小、遵守礼仪与承诺，是他证明「自己内心依然是一个人」的唯一方式。

## 终章的抉择与孤独前行

在终章《藻海的寻踪》中，卡特皮拉与[[安与玛丽安|安]]、[[西摩尔]]、[[旅行者]]携手重铸[[水仙十字圣剑]]，亲手击败了他的创造者——执迷不悟的[[雷内]]。

> [!LORE]
> 任务尾声的隐藏后续中，卡特皮拉向旅行者坦承了一个令人心碎的事实：随着创造者纳齐森十字的消散，维系他人类理智与记忆的力量正在逐渐流逝，他终有一天可能会像其他丘丘人一样彻底迷失自我。为了不伤害新结识的朋友，他谢绝了同行的邀请，独自走向远方，只留下一句温和的道别。
`,Wv=`---
id: dainsleif
title: 戴因斯雷布
subtitle: 拾枝者 · 坎瑞亚末代宫廷卫队长
englishName: Dainsleif
category: npcs
region: 坎瑞亚
era: 五百年前坎瑞亚灾变至今
status: 现世独行（追猎深渊教团）
aliases:
  - 末光之剑
  - 拾枝者
  - 戴因
tags:
  - 坎瑞亚
  - 深渊教团
  - 不死诅咒
  - 旅人章
featured: true
summary: 覆灭古国坎瑞亚的末代宫廷卫队长，曾是旅行者血亲游历提瓦特时的同行旅伴。身负天理降下的「不死诅咒」，五百年来忍受着身体与记忆的双重磨损，孤身追猎深渊教团并守护命运的真相。
quote:
  text: 向我证明吧，证明你比我更适合拯救她。然后，就去重新纺织所有的命运吧。
  source: 戴因斯雷布 · 足迹PV《足迹》
infobox:
  身份: 原[[坎瑞亚]]宫廷卫队长 / 「拾枝者」
  诅咒: 不死诅咒（纯血坎瑞亚人所受之罚）
  兄长: 维瑟弗尼尔（「预言家」，坎瑞亚五罪人之一）
  核心立场: 既不信任[[尘世七执政|神明]]，亦誓死对抗深渊教团
  关键羁绊: [[旅行者]]、旅行者血亲、哈夫丹
  初登场: 世界任务《拾枝者·戴因斯雷布》
quests:
  - name: 第一章·第四幕《我们终将重逢》
    type: 魔神任务（旅人章）
    role: 核心引导者
  - name: 第二章·第四幕《回响渊底的安魂曲》
    type: 魔神任务（旅人章）
    role: 核心主角（层岩巨渊与黑蛇骑士）
  - name: 第三章·第六幕《卡利贝尔》与第四章·第六幕《睡前故事》
    type: 魔神任务（旅人章）
    role: 核心主角（命运的织机与兄长往事）
references:
  - label: 中文原神Wiki - 戴因斯雷布
    url: https://wiki.biligame.com/ys/%E6%88%B4%E5%9B%A0%E6%96%AF%E9%9B%B7%E5%B8%83
  - label: Genshin Impact Wiki - Dainsleif
    url: https://genshin-impact.fandom.com/wiki/Dainsleif
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 身份与坎瑞亚的末日

戴因斯雷布曾是无神之国[[坎瑞亚]]声名显赫的「末光之剑」、黑日王朝最后的宫廷卫队长。在五百年前的灾变前夕，包括其兄长「预言家」维瑟弗尼尔、「黄金」莱茵多特在内的**坎瑞亚五罪人**瓜分了来自世界之外的深渊之力，却在国家覆灭之际袖手旁观，未曾拯救苍生。

灾变降临后，[[天理与四影|天理]]对所有纯血坎瑞亚人降下了残酷的**不死诅咒**：肉体永不死亡，却必须在漫长的岁月中眼睁睁看着灵魂与记忆被[[磨损]]一点点啃噬殆尽。戴因斯雷布正是这一诅咒的承受者，唯有凭借某枚神秘戒指（推测与兄长相关）才得以减缓理智的崩塌。

## 与双子的双重旅途

在[[旅行者]]沉睡的五百年间，戴因斯雷布曾与**旅行者的血亲**一同游历提瓦特七国，亲眼见证了世界的法则与伤痕。然而，二人在旅途终点走向了彻底的决裂：

- 血亲选择成为「深渊教团」的王子/公主，不惜借助深渊之力甚至「命运的织机」企图向天理复仇、复国坎瑞亚；
- 戴因斯雷布虽同样痛恨神明，却深知深渊只会带来更彻底的毁灭，因此踏上了漫长而孤独的「阻止深渊教团」之路。

## 关键剧情与「命运的织机」

在[[层岩巨渊]]的《回响渊底的安魂曲》中，戴因与早已化作黑蛇骑士的旧部哈夫丹重逢，揭示了**丘丘人实为非纯血坎瑞亚遗民所化**的残酷真相，并为了阻止深渊净化装置给丘丘人带来更大痛苦而选择摧毁装置。

在《睡前故事》中，戴因与血亲正面交锋并落败，令深渊教团得以补全「命运的织机」并开始织造全新的地脉。戴因亦向旅行者坦白了兄长维瑟弗尼尔与五罪人的过往，预示着未来在[[提瓦特]]终局中，他与旅行者必将迎来宿命的最终对决。
`,Fv=`---
id: enjou
title: 渊上
subtitle: 化名读经士的深渊咏者 · 追寻提瓦特禁忌古史的「学者」
englishName: Enjou
category: npcs
region: 古国与秘境
era: 现世
status: 活跃于提瓦特多处古文明遗迹（渊下宫、纳塔等）
aliases:
  - 深渊咏者·渊火
  - 读经士渊上
  - 桑吉（纳塔化名关联）
tags:
  - 深渊教团
  - 渊下宫
  - 日月前事
  - 世界任务NPC
featured: false
summary: 隶属于深渊教团的深渊咏者，却极具幽默感与学者气质。他先后化名潜入渊下宫搜寻禁书《日月前事》，又在纳塔等地区的遗迹中现身，是《原神》世界任务中极少数跨越多个国家反复登场、直指世界底层真相的「反派喜剧人」。
quote:
  text: 我只是个平平无奇的读经士罢了……哦顺便一提，我是绝对会背叛你们的哦！
  source: 渊上 · 渊下宫世界任务《白夜国晨昏记》
infobox:
  身份: 深渊教团 · 深渊咏者（渊火）/ 古文献研究员
  核心目标: 搜集[[天理与四影|天理]]隐瞒的远古历史证据（如《[[日月前事]]》）
  出场地域: 稻妻[[渊下宫]]、三界路飨祭、纳塔（基尼奇传说/世界任务线索）
  关键物品: [[日月前事]]
  经典性格: 坦诚自己会背叛、热衷考据、自称对战斗不擅长
quests:
  - name: 《白夜国晨昏记》与《龙蛇藏归辑录》
    type: 世界任务
    role: 关键引导者与最终反派
  - name: 活动《三界路飨祭》及纳塔地区支线登场
    type: 活动 / 支线任务
    role: 情报提供者与暗流观察者
references:
  - label: 中文原神Wiki - 渊上
    url: https://wiki.biligame.com/ys/%E6%B8%8A%E4%B8%8A
  - label: Genshin Impact Wiki - Enjou
    url: https://genshin-impact.fandom.com/wiki/Enjou
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 坦荡的「深渊读经士」

在稻妻[[渊下宫]]的探索任务《白夜国晨昏记》中，[[旅行者]]在大日御舆偶遇了戴着眼镜、彬彬有礼的「学者」渊上。他不仅热心指点旅行者解开白夜国封印，还不止一次用近乎打破第四面墙的语气提醒旅行者提防他。

当封印解除、众人抵达核心区域时，渊上毫不掩饰地现出真身——**深渊教团的「深渊咏者·渊火」**。然而，他既没有对旅行者抱有刻骨仇恨，甚至在战败后还饶有兴致地与旅行者聊起了天理的秘密与白夜国的八卦。

## 寻找《日月前事》的真正动机

渊上潜入[[渊下宫]]的核心任务，是替深渊教团寻找失落的古籍《[[日月前事]]》。据他亲口所言，深渊教团之所以迫切需要这本书，正是为了获取**「证明诸神与天理同样是外来篡位者」的铁证**，从而动摇天空岛的合法性。

> [!LORE]
> 在离去前，渊上留下了一句意味深长的提醒：他半开玩笑地暗示「某一天派蒙或许也会背叛旅行者」。而在后续的《三界路飨祭》以及纳塔版本的支线剧情中，这位热衷于发掘古文明秘史的深渊学者再度现身，成为串联提瓦特各大失落古国考据暗线的标志性角色。
`,Pv=`---
id: fujin
title: 浮锦
subtitle: 沉玉谷锦鲤仙人 · 耗尽仙力调理水土的「祀珑」守护者
englishName: Fujin
category: npcs
region: 璃月
era: 魔神战争时期至今
status: 耗尽仙力化作一尾金鲤，于沉玉谷碧水间静养
aliases:
  - 锦鲤仙人
  - 沉玉仙人
tags:
  - 璃月
  - 沉玉谷
  - 沉玉祝珑
  - 仙人
featured: false
summary: 璃月沉玉谷古老的锦鲤仙人，也是大型世界任务《沉玉祝珑》的核心人物。自魔神战争时期追随古仙药君起，她便与挚友灵渊共同守护沉玉谷。为了拯救因水土失衡而陷入危机的茶乡百姓，她不惜燃尽残存仙力完成「祀珑投水」大祭，最终化作寻常金鲤归隐碧水。
quote:
  text: 水土既安，茶香自远。能再看一眼这般人间烟火，便已足够。
  source: 浮锦 · 世界任务《沉玉祝珑》
infobox:
  身份: 沉玉谷仙人（锦鲤修成仙身）
  故友挚交: 药君（旧主/故友，疑似与白术契约之长生关联）、[[灵渊|灵渊（山主）]]
  核心职责: 维系沉玉谷水脉与「投珑仪式」
  关键人物: [[旅行者]]、小茂、[[灵渊]]
  核心任务: [[沉玉祝珑]]
quests:
  - name: 《沉玉祝珑》系列任务（仙山有茗，名以翘英、采撷掇拾，沉玉浮琼、祀珑在昔，灵锦止水）
    type: 世界任务
    role: 核心引导者与献祭守护者
references:
  - label: 中文原神Wiki - 浮锦
    url: https://wiki.biligame.com/ys/%E6%B5%AE%E9%94%A6
  - label: Genshin Impact Wiki - Fujin
    url: https://genshin-impact.fandom.com/wiki/Fujin
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 沉玉谷的古老誓约

在璃月西北部云雾缭绕的茶乡「沉玉谷」，流传着将美玉祀珑投入碧水的古老祭礼。远在魔神战争时期，沉玉谷曾因战火与魔神陨落而洪水滔天，先民流离失所。彼时，仁慈的锦鲤仙人**浮锦**、蛇仙「药君」与玄文兽之主[[灵渊]]曾共同庇护此地。

战乱平息后，随着魔神时代远去与沉玉谷归入[[钟离|岩王帝君]]治下，药君销声匿迹，[[灵渊]]因对人类失望而退隐深山，唯有**浮锦**选择留下，数千年来以自身仙力暗中梳理水脉、滋养茶田，守护着翘英庄与遗珑埠的世代繁荣。

## 燃尽仙力的最后大祭

然而，长年的损耗与地脉变迁令浮锦的仙力几近枯竭，她甚至无法再自由维持人形，只能借水镜与微弱仙力引导有缘人。在[[沉玉祝珑]]中，当沉玉谷突发类似污秽的「氲气」异变、茶树枯萎、水土失衡时，浮锦求助于[[旅行者]]与翘英庄少年小茂，共同寻回散落的祀珑仙力，筹备重启久违的「祀珑大祭」。

这一举动遭到了昔日挚友[[灵渊]]的激烈阻挠——灵渊深知浮锦若强行完成仪式，将彻底耗尽最后一点仙格与修为，甚至可能魂飞魄散。

## 释怀与归隐碧水

在赤望台的最终对决后，浮锦以温柔而坚定的话语解开了[[灵渊]]积郁千年的心结：人类虽渺小短暂，却依然值得守护。在[[旅行者]]、灵渊与小茂的共同见证下，浮锦顺利完成了调理沉玉谷水土的最后祭礼。

危机解除，仙力尽散的浮锦虽不再拥有呼风唤雨之能，却幸运地保住了性命，化作一尾灵动温润的金红色锦鲤，在沉玉谷澄澈的锦落庭泉水中安然栖息，继续静静守望着人间烟火。
`,eS=`---
id: jeht
title: 婕德
subtitle: 沙漠镀金旅团佣兵 · 寻觅「永恒绿洲」的孤女
englishName: Jeht
category: npcs
region: 须弥
era: 现世
status: 离开塔尼特部族，独自在沙漠中前行
aliases:
  - 塔尼特的猎鹰
tags:
  - 须弥
  - 沙漠
  - 镀金旅团
  - 世界任务NPC
featured: false
summary: 出身须弥沙漠镀金旅团的少女佣兵，也是须弥沙漠系列世界任务《黄金梦乡》与《比勒琪丝的哀歌》的核心主角。历经父亲牺牲、部族背叛与亲手复仇，最终在伤痛中成长为独立坚韧的沙漠行者。
quote:
  text: 哪怕是在最深的黑夜里，我也会记得篝火的温暖……还有你们的名字。
  source: 婕德 · 《比勒琪丝的哀歌》与《已逝去的末日》
infobox:
  身份: 沙漠佣兵 / 原塔尼特部族成员
  父母: 哲伯莱勒（父，已逝）、尤菲（母，已逝）
  同行伙伴: [[旅行者]]、小精灵「奔奔」
  关键地点: 赤王陵、永恒绿洲、塔尼特露营地
  初登场: 世界任务《黄金梦乡》
quests:
  - name: 《黄金梦乡》系列任务
    type: 世界任务
    role: 核心主角（探索赤王陵、父女永别）
  - name: 《比勒琪丝的哀歌》与《仇敌仿佛众水翻腾》
    type: 世界任务
    role: 核心主角（寻觅永恒绿洲与部族覆灭）
references:
  - label: 中文原神Wiki - 婕德
    url: https://wiki.biligame.com/ys/%E5%A9%95%E5%BE%B7
  - label: Genshin Impact Wiki - Jeht
    url: https://genshin-impact.fandom.com/wiki/Jeht
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 黄金梦乡与父女永别

婕德最初与父亲哲伯莱勒受雇于教令院学者提尔扎德，同[[旅行者]]一道深入须弥沙漠腹地的赤王陵遗迹。起初的她直率、莽撞，对父亲隐瞒母亲的往事心存芥蒂，却在共同历险中逐渐理解了父亲深沉的爱。

在赤王陵深处的「黄金梦乡」危机中，学者萨梅尔企图强行重启赤王遗留的意识融合装置。为了阻止灾难并保护女儿与伙伴，哲伯莱勒独自留在装置核心，与早已逝去的妻子尤菲在黄金梦乡中重逢，将最后的遗愿与小机械「奔奔」托付给了婕德。

## 永恒绿洲与塔尼特的背叛

失去双亲后，婕德遵从父亲的遗愿，前往母亲出身的沙漠部族——**塔尼特部族**，并被部族主母芭别尔收为养女与得力刺客。她渴望在部族中找到「家」的归属感，并协助[[旅行者]]唤醒镇灵[[利露帕尔]]，终于抵达了时间静止的**「永恒绿洲」**（详见[[黄金梦乡与比勒琪丝的哀歌]]）——在那里，婕德亲手将父母的遗物安葬在花神沉眠的净土之中。

然而，温柔的表象下藏着残酷的政治阴谋。主母芭别尔与[[愚人众]]勾结，不仅秘密清除部族内的异己（包括曾照顾婕德的长老们），更企图将婕德作为牺牲品陷害至死。

## 仇敌仿佛众水翻腾

看清主母真面目后，被彻底剥夺「家」的婕德与旅行者并肩作战，在血与沙的清算中覆灭了腐朽的塔尼特部族。尽管双手沾满鲜血，她最终在旅行者的陪伴下没有坠入疯狂，而是带着奔奔离开废墟，决定走出属于自己的道路。

> [!LORE]
> 婕德是《原神》中极少数跨越多个大版本连续塑造、拥有完整成长弧光与情感羁绊的非自机 NPC。她的故事深刻折射了须弥雨林与沙漠之间的历史隔阂、赤王文明的余晖，以及普通人在残酷生存法则下的挣扎。
`,tS=`---
id: kazari
title: 花散里
subtitle: 狐面巫女 · 狐斋宫记忆与污秽的凝结体
englishName: Hanachirusato (formerly Kazari)
category: npcs
region: 稻妻
era: 五百年前坎瑞亚灾变至稻妻现世
status: 已消散（完成神樱大祓后化为狐面遗物）
aliases:
  - 狐面巫女
  - 白辰之狐的残影
tags:
  - 稻妻
  - 神樱大祓
  - 世界任务NPC
  - 狐斋宫
featured: true
summary: 稻妻大型世界任务《神樱大祓》的核心引导者。她并非真实的人类巫女，而是五百年前白辰大狐「狐斋宫」被漆黑污秽吞噬后，其残留的思念与记忆附着在神樱污秽上诞生的奇异存在。
quote:
  text: 虽为虚妄，亦是思念。谢谢你，让我看到了如此美丽的结局。
  source: 花散里 · 世界任务《神樱大祓》终章
infobox:
  身份: 巫女形象的记忆残影（本质为神樱污秽凝结）
  起源: 狐斋宫于五百年前[[坎瑞亚]]灾变中消逝前的执念
  核心任务: [[神樱大祓]]
  遗物: 附有记忆的狐狸面具
  关键羁绊: 狐斋宫、[[旅行者]]、五百藏、绀田村先民
  初登场: 世界任务《绀田事话》
quests:
  - name: 《神樱大祓》系列任务（绀田事话、祭神奏上、祓行、影向祓行）
    type: 世界任务
    role: 核心引导者与主角
references:
  - label: 中文原神Wiki - 花散里
    url: https://wiki.biligame.com/ys/%E8%8A%B1%E6%95%A3%E9%87%8C
  - label: Genshin Impact Wiki - Hanachirusato
    url: https://genshin-impact.fandom.com/wiki/Hanachirusato
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 身份之谜：污秽中的思念

在稻妻鸣神岛的荒废神社前，戴着狐狸面具的神秘巫女「花散里」委托[[旅行者]]协助完成每隔六十年一次的「[[神樱大祓]]」仪式，以净化鸣神岛地底不断积聚的漆黑瘴气。

在长达数日的奔波中，花散里始终优雅、博学且熟知稻妻数百年前的旧事——从绀田村古井、镇守之森的狸猫大王五百藏，到荒海废墟与神里屋敷海滩的结界。然而，她却始终不愿摘下面具，也无法亲自进入污秽核心。

直到影向山底部的最终祓除之战落幕，真相才缓缓浮出水面：**花散里本身就是「污秽」的一部分**。

五百年前[[坎瑞亚]]灾变波及稻妻时，备受世人敬爱的白辰血脉大狐「狐斋宫」被深渊漆黑吞噬。在她意识彻底消散前，对稻妻大地与故人的无尽眷恋化作一缕残存的记忆，附着在神樱树根部吸纳的污秽之上，最终在数百年后凝聚成了「花散里」。

## 「自我净化」的悲剧美学

正因她脱胎于污秽，**完成神樱大祓、彻底净化影向山底部的瘴气，就意味着她自己的彻底消散**。

花散里从一开始便知晓自己的宿命，却毫不犹豫地引导旅行者亲手终结自己。她不愿以污秽之躯苟活于世，而是选择替早已逝去的狐斋宫履行最后一次守护鸣神岛的职责。在彻底消散前，她将随身佩戴的狐狸面具留给了旅行者，请求旅行者替她继续看一看如今和平而美丽的稻妻。

> [!LORE]
> 花散里的名字取自《源氏物语》中的「花散里」，意为「橘花飘香、令人追忆往昔的故里」。她虽仅为世界任务中的无配音 NPC，却因极致的克制与温柔，成为《原神》剧情史上最具代表性的世界任务角色之一。
`,nS=`---
id: liloupar
title: 利露帕尔
subtitle: 镇灵之母 · 居尔城复仇史的缔造者与永恒绿洲引路人
englishName: Liloupar
category: npcs
region: 须弥
era: 古赤王与花神时代至今
status: 消耗最后神力抵御镇灵之沙暴，回归镇灵的幽暗深渊
aliases:
  - 魔瓶镇灵
  - 居尔城王后
tags:
  - 须弥
  - 沙漠
  - 比勒琪丝的哀歌
  - 花神
featured: false
summary: 诞生于花神娜布·玛莉卡塔足下清泉与蓝睡莲的古老镇灵，也是《比勒琪丝的哀歌》中引领旅行者与婕德前往永恒绿洲的关键同伴。她既优雅博学又傲慢残酷，亲手策划了三代人覆灭古老沙漠王国「居尔城」的惊天复仇，是须弥沙漠最复杂也最具暗黑史诗感的角色。
quote:
  text: 爱情与背叛皆是烈酒，而复仇，是我为居尔城酿造的最醇厚的佳酿。
  source: 利露帕尔 · 《比勒琪丝的哀歌》与居尔城史诗
infobox:
  身份: 古老镇灵 / 原居尔城王后
  起源: 花神娜布·玛莉卡塔之眷属（生于花神清泉与睡莲）
  历史羁绊: 奥尔玛兹（居尔城初代王者，前夫）、希琳（女儿）、花神、赤王
  现世同伴: [[旅行者]]、[[婕德]]
  核心任务: [[黄金梦乡与比勒琪丝的哀歌]]
quests:
  - name: 《比勒琪丝的哀歌》与《已逝去的末日》
    type: 世界任务
    role: 核心引路人与魔瓶同伴
references:
  - label: 中文原神Wiki - 利露帕尔
    url: https://wiki.biligame.com/ys/%E5%88%A9%E9%9C%B2%E5%B8%95%E5%B0%94
  - label: Genshin Impact Wiki - Liloupar
    url: https://genshin-impact.fandom.com/wiki/Liloupar
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 居尔城的兴盛与三代复仇剧

远在花神陨落、赤王建立沙漠大帝国的年代，出身高贵的镇灵**利露帕尔**爱上了凡人牧羊人奥尔玛兹。凭借她的智慧与镇灵神力，奥尔玛兹在绿洲之上建起了辉煌的**居尔城**，成为一世霸主。

然而，权势迅速腐化了奥尔玛兹的人心。他沉溺于奴隶制与傲慢，不仅背叛了与利露帕尔的誓言，更将镇灵一族视为任意驱使的奴仆与动力能源。面对背叛，利露帕尔没有选择宽恕，而是以极其冷酷而精密的手段编织了一场跨越三代的毁灭棋局：
- 她借子嗣之手毒杀奥尔玛兹；
- 她诱导自己的女儿希琳（镇灵与人类混血）与暴君基斯·帕维兹纠缠，最终释放深渊黑泥与沙暴彻底吞没了整座居尔城；
- 作为代价，利露帕尔的灵魂也被撕裂为七块碎片，被赤王与镇灵的律法封印于魔瓶与沙漠神殿之中长达数千年。

## 现世苏醒与永恒绿洲之旅

在[[黄金梦乡与比勒琪丝的哀歌]]中，[[旅行者]]与[[婕德]]在千壑沙地唤醒了沉睡的魔瓶镇灵利露帕尔。她言辞犀利、带着上古贵族的傲慢与偏见（一度对沙漠民与婕德充满讥讽），却在一路寻回自身灵魂碎片、前往花神沉眠的**「永恒绿洲」**的旅途中，重新审视了凡人短暂却炽热的情感。

在最终抵达永恒绿洲、见证婕德安葬父母遗物后，利露帕尔在后续任务《已逝去的末日》中迎来了自己漫长罪孽的终点——为了彻底平息居尔城遗留的深渊裂缝与狂暴沙尘，她选择主动离开魔瓶、步入幽暗的深渊之口，以自我放逐换取了沙漠片刻的宁静。
`,lS=`---
id: lingyuan
title: 灵渊
subtitle: 沉玉谷「山主」 · 守护故友与山林的玄文兽仙兽
englishName: Lingyuan
category: npcs
region: 璃月
era: 魔神战争时期至今
status: 与浮锦重归于好，在沉玉谷山林与小茂往来
aliases:
  - 山主
  - 阿蓝
  - 蓝色的玄文兽
tags:
  - 璃月
  - 沉玉谷
  - 沉玉祝珑
  - 仙兽
featured: false
summary: 统领沉玉谷山林野兽的玄文兽仙兽「山主」，化名「阿蓝」。因魔神战争时期的伤痛而极度排斥人类，在《沉玉祝珑》中屡次阻挠祀珑仪式，实则只为阻止昔日挚友浮锦为了人类燃尽最后仙力而自我牺牲。
quote:
  text: 那些人类连你们的名字都快忘光了，为什么还要为他们做到这种地步！
  source: 灵渊 · 世界任务《沉玉祝珑》
infobox:
  身份: 沉玉谷玄文兽之主（仙兽「山主」）
  别名: 阿蓝（小茂所取）
  核心羁绊: [[浮锦]]（数千年挚友）、药君（旧主）、小茂、[[旅行者]]
  核心任务: [[沉玉祝珑]]
quests:
  - name: 《沉玉祝珑》系列任务
    type: 世界任务
    role: 核心阻力与最终和解者
references:
  - label: 中文原神Wiki - 灵渊
    url: https://wiki.biligame.com/ys/%E7%81%B5%E6%B8%8A
  - label: Genshin Impact Wiki - Lingyuan
    url: https://genshin-impact.fandom.com/wiki/Lingyuan
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 傲骨与伤痕：为何排斥人类

作为沉玉谷群山间最古老、最强大的玄文兽，**灵渊**被尊称为「山主」。在遥远的魔神战争年代，她曾与[[浮锦]]、药君一同见证了神明陨落、山河破碎以及先民在恐惧中背离旧约的沧桑往事。

与始终温和包容的[[浮锦]]不同，灵渊对寿命短暂、健忘且不断侵占山林的人类抱有深深的戒备与怨怼。数千年来，她远离人烟，独自守护着沉玉谷的野兽与自然法则，甚至一度成为传说中凶猛神秘的「山中异兽」。

## 「阿蓝」与赤望台的真情流露

在[[沉玉祝珑]]剧情前期，灵渊在暗中屡次破坏旅行者与小茂修复祀珑的行动，一度被众人视作引发水土异变的幕后黑手。然而，在赤望台的终极对峙中，她暴怒外表下隐藏的赤诚真心彻底展露——

她并非为了毁灭沉玉谷，而是**无法忍受看到昔日挚友[[浮锦]]为了已经遗忘仙人名号的人类，一步步耗尽仙力走向消逝**。在药君早已离开的漫长岁月里，浮锦是她在这个世界上仅存的故交。

## 跨越千年的和解

经由[[旅行者]]的切磋与[[浮锦]]语重心长的劝解，灵渊终于放下执念，在最后关头与众人合力完成了水土调理，保住了浮锦化作金鲤存续的一线生机。更令人会心一笑的是，面对自幼把她当成毛茸茸大猫「阿蓝」看待的人类少年小茂，这位高傲的「山主」最终也卸下了心防，悄然接纳了这份属于新时代的人兽情谊。
`,aS=`---
id: little-one
title: 小龙伙伴
subtitle: 身负「焰主之祝」的嵴锋龙幼崽 · 陪伴旅人踏遍纳塔的「小家伙」
englishName: Little One (Saurian Companion)
category: npcs
region: 纳塔
era: 现世
status: 解除「焰主之祝」宿命后，告别旅行者踏上属于自己的自由远行
aliases:
  - 小家伙
  - 龙选者
  - 嵴锋龙伙伴
tags:
  - 纳塔
  - 龙选者的旅迹
  - 远古圣山
  - 世界任务NPC
featured: true
summary: 旅行者初入纳塔时收养并亲手命名的嵴锋龙幼崽，也是贯穿整个纳塔跨版本史诗《龙选者的旅迹》的核心旅伴。它天生额带奇异印记「焰主之祝」，一路陪伴旅行者走过六大部族、奥奇卡纳塔与图兰大火山深处的远古圣山，最终在终章《终有独行之日》摆脱宿命枷锁，挥别旅行者走向广阔天地。
quote:
  text: 嗷呜——！（往后，你可自由地去往任何你想去的地方了。）
  source: 《龙选者的旅迹》终章《终有独行之日》
infobox:
  身份: 嵴锋龙幼崽 / 身负「焰主之祝」的龙选者
  同行伙伴: [[旅行者]]、派蒙
  命运牵连: [[奥奇坎]]、[[玻娜与盗火贤者|盗火贤者库库尔坎]]、火之古龙「焰主」修库特尔
  核心舞台: 纳塔全境、[[奥奇卡纳塔与远古圣山]]
  核心任务: [[龙选者的旅迹与远古圣山]]
quests:
  - name: 《龙选者的旅迹》全系列（在应许与遗忘之间、流灰之国的迷旅人、荒落之城的记述人、终有独行之日）
    type: 世界任务
    role: 绝对主角与全程陪伴者
references:
  - label: 中文原神Wiki - 龙选者的旅迹
    url: https://wiki.biligame.com/ys/%E9%BE%99%E9%80%89%E8%80%85%E7%9A%84%E6%97%85%E8%BF%B9
  - label: Genshin Impact Wiki - Little One
    url: https://genshin-impact.fandom.com/wiki/Little_One
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 初遇与「焰主之祝」

踏入纳塔之初，[[旅行者]]在峡谷间救下了一只充满灵性却额带神秘金红色印记的小嵴锋龙，并亲手为它取了独一无二的名字（玩家自定义命名）。

这枚印记并非寻常胎记，而是源自远古火之龙王「焰主」修库特尔的**「焰主之祝」**——受此印记选中的龙众（龙选者）若不能找到解除之法，终将被远古龙众失控的燃素与疯狂意志吞噬，沦为毁灭的容器。为了替小家伙解除隐患，旅行者携它开启了跨越整个纳塔大版本的漫长旅途。

## 踏遍部族、灰烬之城与远古圣山

在数十个大大小小的支线与主线探索中，小家伙不仅展现出贪吃、爱挖宝、重情义的可爱天性，更与旅行者一同经历了撼动纳塔历史的重大冒险：
- 在**回声之子与流泉之众**，它结识了众多人类与龙众朋友，学会了守护弱小；
- 在**[[奥奇卡纳塔与远古圣山|奥奇卡纳塔]]**（《流灰之国的迷旅人》），它与[[玻娜与盗火贤者|玻娜]]和化作小龙「绿松石」的[[奥奇坎]]并肩登上天蛇船，获得了破除命运的关键信物；
- 在图兰大火山深处的**[[奥奇卡纳塔与远古圣山|远古圣山]]**（《荒落之城的记述人》），它直面古龙文明的遗产与[[玻娜与盗火贤者|盗火贤者库库尔坎]]的终极试炼，证明了新时代生灵无需活在远古仇恨与算计之中。

## 《终有独行之日》的温柔告别

当所有远古试炼落幕、「焰主之祝」的宿命隐患被彻底化解后，昔日总躲在旅行者身后探头探脑的小家伙已经悄然长大。

在系列终章《终有独行之日》中，小龙伙伴与旅行者留下了珍贵的合影与纪念礼物，随后迈出坚定的脚步，告别旅行者踏上属于自己的自由远行（达成隐藏成就《往后你可自由地…》）。正如《龙选者的旅迹》最动人的内核所揭示的——**真正的爱与陪伴，不仅是一路同行，更是亲手护送它长出翅膀、目送它自由地飞向远方。**
`,iS=`---
id: nasejuna
title: 那先朱那
subtitle: 矫论团「识主」 · 潜伏于沙漠遗迹的深渊合作者
englishName: Nasejuna
category: npcs
region: 须弥
era: 现世
status: 阴谋败露，在荼泥黑渊遗迹战败后生死未卜
aliases:
  - 矫论团识主
tags:
  - 须弥
  - 善恶的赫瓦雷纳
  - 深渊教团
  - 坎瑞亚
featured: false
summary: 须弥隐秘教派「矫论团」的领袖（识主），也是《善恶的赫瓦雷纳》中的关键反转人物。表面上他博学沉稳、与花灵一族携手应对苍漠囿土的天空异象，暗地里却早已背弃矫论团守望深渊的古训，与深渊教团勾结企图夺取坎瑞亚地下遗迹与灵光的秘密。
quote:
  text: 守望了五百年的废墟与枷锁……难道你们从未想过，门后究竟藏着怎样的真实吗？
  source: 那先朱那 · 世界任务《善恶的赫瓦雷纳》
infobox:
  身份: 矫论团现任「识主」 / 深渊教团合作者
  组织背景: 矫论团（由五百年前留守的[[坎瑞亚]]学者与沙漠先民演化而来的隐秘教团）
  关键舞台: 苍漠囿土、荼泥黑渊、[[坎瑞亚]]地下工场大门
  对立人物: [[斯露莎]]、祖尔宛、[[旅行者]]
  核心任务: [[善恶的赫瓦雷纳]]
quests:
  - name: 《善恶的赫瓦雷纳》全篇
    type: 世界任务
    role: 前期盟友与终章背叛者
references:
  - label: 中文原神Wiki - 那先朱那
    url: https://wiki.biligame.com/ys/%E9%82%A3%E5%85%88%E6%9C%B1%E9%82%A3
  - label: Genshin Impact Wiki - Nasejuna
    url: https://genshin-impact.fandom.com/wiki/Nasejuna
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 矫论团的隐秘传承

在苍漠囿土边缘，活跃着一个远离教令院、世代看守荒漠地底禁地的神秘学者组织——**矫论团**。五百年前[[坎瑞亚]]灾变时，坎瑞亚的「天鹅骑士」与部分学者曾在此与须弥生灵并肩堵住深渊裂口，而矫论团的先祖正是受命看守这片战场与地下通道的后裔。

作为矫论团的「识主」，**那先朱那**通晓古文字与沙漠秘史。在《善恶的赫瓦雷纳》前期，他主动协助[[旅行者]]与[[斯露莎]]解读碑文、收集灵光绝唱，并一路深入地下庞大的坎瑞亚遗迹与机械工场。

## 门后的背叛与深渊暗流

然而，当众人历经千辛万苦抵达荼泥黑渊最深处、直面那扇铭刻着坎瑞亚徽记的巨型青铜大门时，那先朱那彻底撕下了温文尔雅的学者伪装。

与[[渊上]]类似，长期沉溺于远古秘史的那先朱那早已对枯燥的「守望职责」感到绝望，转而与**深渊教团**暗通款曲。他利用旅行者与斯露莎打开了层层机关，召唤深渊使徒企图夺取灵光绝唱并彻底释放深渊之力。

最终，他的野心在[[旅行者]]与觉醒勇气的[[斯露莎]]联手反击下土崩瓦解。那先朱那的堕落，也侧面揭示了深渊教团在提瓦特全境渗透古文明守望者、寻找颠覆[[天理与四影|天理]]钥匙的庞大布局。
`,sS=`---
id: och-kan
title: 奥奇坎
subtitle: 灰烬之城的「蛇王」 · 人龙混血的悲剧暴君与小龙「绿松石」
englishName: Och-Kan
category: npcs
region: 纳塔
era: 纳塔远古纪元至现世（残魂消散）
status: 意识残影在奥奇卡纳塔终章交托信物后安息（若提前完成任务，其魂灵会在纳塔主线现身助阵）
aliases:
  - 蛇王
  - 回天的圣主
  - 绿松石（化作小龙的残识形态）
tags:
  - 纳塔
  - 奥奇卡纳塔
  - 龙选者的旅迹
  - 历史人物
featured: false
summary: 纳塔历史上最具争议与悲剧色彩的传奇人物。他是古龙「盗火贤者」库库尔坎结合人类与古龙血脉创造的半人半龙混血儿，曾追随初代火神希巴拉克推翻古龙暴政，却在建城称王后因极度厌恶自身龙血与恐惧古龙复辟而堕落为疯狂暴君，最终魂灵被困奥奇卡纳塔数百年，化作小龙「绿松石」迎来救赎。
quote:
  text: 我曾以为，只要将一切龙的痕迹焚成灰烬，人类便能真正自由……可到头来，最可悲的怪物却是我自己。
  source: 奥奇坎 · 纳塔世界任务《流灰之国的迷旅人》与古史碑文
infobox:
  身份: 古纳塔「奥奇卡纳塔」缔造者（「蛇王」/「暴君」）
  血脉本质: 半人半龙混血（由古龙与人类灵魂融合所造）
  生父: [[玻娜与盗火贤者|盗火贤者·库库尔坎（瓦萨克拉胡巴肯）]]
  崇拜对象: 初代火神希巴拉克（将人类从古龙统治下解放的英雄）
  现世化身: 绒翼龙形态残识「绿松石」
  核心舞台: [[奥奇卡纳塔与远古圣山]]
quests:
  - name: 《流灰之国的迷旅人》（奥奇卡纳塔全篇）
    type: 世界任务
    role: 核心灵魂人物（以「绿松石」同行并揭开往事）
  - name: 第五章·第五幕《炽烈的还魂诗》（联动彩蛋）
    type: 魔神任务
    role: 远古英灵助阵者（前置完成世界任务触发）
references:
  - label: 中文原神Wiki - 奥奇坎
    url: https://wiki.biligame.com/ys/%E5%A5%A5%E5%A5%87%E5%9D%8E
  - label: Genshin Impact Wiki - Och-Kan
    url: https://genshin-impact.fandom.com/wiki/Och-Kan
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「双界之子」的诞生与自我厌恶

在遥远的纳塔远古时代，当古龙统治着大地、人类饱受奴役之际，古龙中的异类——[[玻娜与盗火贤者|盗火贤者·库库尔坎]]（瓦萨克拉胡巴肯）为了寻找令龙众与人类共存延续的新出路，亲手创造了拥有人龙双重血脉的混血儿**奥奇坎**，对他寄予了「统合双界救世主」的厚望。

然而，命运却走向了最讽刺的反面：奥奇坎痛恨父亲将自己视作冰冷的实验工具，更因从小见识了古龙的傲慢残暴而**对流淌在自己体内的龙族血脉产生了刻骨的自我厌恶**。当凡人英雄**希巴拉克**崛起、斩杀火之古龙并成为初代火神时，奥奇坎成为了希巴拉克最虔诚的追随者。

## 堕落的「蛇王」与灰烬古城

希巴拉克陨落后，接过重任的奥奇坎建立了宏伟的都城——**[[奥奇卡纳塔与远古圣山|奥奇卡纳塔]]**。然而，失去引路人的他逐渐陷入偏执与疯狂：
- 为了彻底杜绝古龙卷土重来，他下令残酷屠杀、奴役甚至改造龙众，严禁人类与龙亲近；
- 他用黄金面具遮掩自己逐渐龙化的面容，以高压铁腕统治古城，从昔日的建国英雄沦为人人畏惧的「暴君蛇王」；
- 最终，不堪压迫的英雄们（包括赤瞳少年等反抗者）起义推翻了他的统治，辉煌的古城化作被浓烟与灰烬笼罩的死城，奥奇坎疯狂的残躯沦为徘徊天际的漆黑恶龙，而他内心残存的一丝清明意识则被封锁在统律核心深处。

## 化作「绿松石」的跨越百年救赎

在世界任务《流灰之国的迷旅人》中，[[旅行者]]、[[小龙伙伴]]与[[玻娜与盗火贤者|玻娜]]解放了被封锁的奥奇坎清明意识——这缕褪去暴戾的残魂化作了一只温和可爱的小绒翼龙**「绿松石」**。

在重新登上天蛇船、亲眼看到新时代的人类（旅行者）与[[小龙伙伴]]之间毫无隔阂的信任与羁绊后，历经百年煎熬的奥奇坎终于释怀了。弥留之际，他将破除「焰主之祝」的关键信物郑重托付给了旅行者。

> [!LORE]
> 如果玩家在推进纳塔魔神任务终章《炽烈的还魂诗》之前完成了《流灰之国的迷旅人》，在深入夜神之国决战深渊的最关键时刻，**化作「绿松石」形态的奥奇坎与玻娜的灵魂**会跨越生死现身，为旅行者献上来自远古的祝福与助力。
`,uS=`---
id: rana
title: 拉娜
subtitle: 维摩庄巡林官 · 觉醒草元素神之眼的「森林书」主角
englishName: Rana
category: npcs
region: 须弥
era: 现世
status: 与兰那罗「兰拉娜」结伴游历提瓦特
aliases:
  - 巡林官拉娜
tags:
  - 须弥
  - 森林书
  - 神之眼
  - 世界任务NPC
featured: false
summary: 须弥维摩庄善良勇敢的巡林官，也是史诗世界任务《森林书》的起因与归宿。她为了保护迷路孩童深入死域并陷入昏迷，引出了旅行者与兰罗摩拯救森林的壮阔冒险；苏醒后的她不仅重新找回童年的兰那罗伙伴，更亲手觉醒了草元素神之眼，踏上属于自己的旅途。
quote:
  text: 我也想成为像你一样的人，带着兰拉娜，一起去看看森林之外更广阔的世界！
  source: 拉娜 · 世界任务《森林书》尾声
infobox:
  身份: 原维摩庄巡林官 / 现自由冒险家
  同行伙伴: 兰那罗「兰拉娜」
  神之眼: 草（在《森林书》终章现场觉醒，见[[神之眼]]）
  关键羁绊: [[旅行者]]、[[兰罗摩]]、兰拉娜、维摩庄孩童
  核心任务: [[森林书]]
quests:
  - name: 《森林书》全篇（林中奇遇、失梦的国土尾声）
    type: 世界任务
    role: 关键触发者与终章觉醒者
references:
  - label: 中文原神Wiki - 拉娜
    url: https://wiki.biligame.com/ys/%E6%8B%89%E5%A8%9C
  - label: Genshin Impact Wiki - Rana
    url: https://genshin-impact.fandom.com/wiki/Rana
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 维摩庄的守护者与死域之劫

在[[旅行者]]初抵须弥雨林时，热心干练的巡林官拉娜是最早伸出援手的朋友之一。她深受维摩庄孩子们喜爱，对雨林中的一草一木怀有深沉的敬意。

为了寻找闯入危险区域的维摩庄女孩优丹，拉娜与旅行者深入被[[禁忌知识]]污染的死域。在击退愚人众间谍阿方索的阴谋后，拉娜因长久暴露在死域侵蚀下陷入昏迷。危急时刻，神秘的绿色结界保护了她——那正是唯有孩童能见的森林精灵「兰那罗」（童年好友兰拉娜）留下的庇护，也由此拉开了整个[[森林书]]史诗的帷幕。

## 桓摩果的救赎与觉醒神之眼

为了唤醒沉睡的拉娜，[[旅行者]]与小兰那罗[[兰罗摩]]踏遍须弥雨林、筹备无忧节并深入旧桓那兰那彻底净化无留陀的化身。最终，[[兰罗摩]]献出自己全部的记忆化作新的桓摩树，结出纯净的「桓摩果」治愈了拉娜。

> [!LORE]
> 苏醒后的拉娜是《原神》中**极少数在剧情画面里当场觉醒[[神之眼]]的非自机 NPC**。当她直面内心「保护森林、铭记挚友并走向世界」的炽烈愿望时，一枚璀璨的草元素神之眼降临在她身前。

随后，拉娜告别了熟悉的维摩庄，与重新记起彼此的兰那罗「兰拉娜」并肩启程，踏上了去往提瓦特各地的冒险之旅。
`,cS=`---
id: rene
title: 雷内
subtitle: 水仙十字结社创始人 · 推演「世界式」的枫丹天才
englishName: Rene de Petrichor
category: npcs
region: 枫丹
era: 约 400 年前（坎瑞亚灾变后）
status: 意识在「水仙的安」终战中释怀消散（本体早已溶解）
aliases:
  - 雷内·德·佩特莉可
  - 水仙十字大师
  - 纳齐森十字（Narzissenkreuz）
tags:
  - 枫丹
  - 水仙十字结社
  - 原始胎海
  - 降临者
featured: false
summary: 四百年前枫丹「水仙十字院」出身的绝世天才。在坎瑞亚灾变余波中，他借助深渊与古文明遗迹推演出枫丹必将沉没的「世界式」，并创立水仙十字结社，试图通过融合全人类意志打造人为「降临者」来拯救世界。
quote:
  text: 如果世界注定在劫难中消解，那么我们就成为超越世界之理的「意志」。
  source: 雷内 · 《水仙的安》与水仙十字结社笔记
infobox:
  身份: 水仙十字结社创始人兼「大师」
  出身: 佩特莉可镇 / 枫丹水仙十字院孤儿
  核心理论: 「世界式」（预测枫丹末日的数学模型）
  关键造物: [[水仙十字圣剑]]、秘仪溶解之术
  关键羁绊: 雅各布、[[阿兰·吉约丹]]、[[安与玛丽安|玛丽安·吉约丹]]、[[卡特皮拉]]、[[旅行者]]
  初登场: 世界任务《水仙十字结社》系列文献与终章《藻海的寻踪》
quests:
  - name: 《水仙的安与水仙十字结社》全系列世界任务
    type: 世界任务
    role: 幕后核心灵魂人物与最终对手
    link: narzissenkreuz-questline
references:
  - label: 中文原神Wiki - 雷内
    url: https://wiki.biligame.com/ys/%E9%9B%B7%E5%86%85
  - label: Genshin Impact Wiki - Rene de Petrichor
    url: https://genshin-impact.fandom.com/wiki/Rene_de_Petrichor
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 水仙十字院的少年与「世界式」

雷内出身于枫丹佩特莉可镇，在五百年前[[坎瑞亚]]灾变引发的动乱中失去父母，与雅各布、阿兰·吉约丹、玛丽安·吉约丹一同在水仙十字院相依为命。

在一次随导师前往须弥沙漠探索[[坎瑞亚]]遗迹的考察中，雷内为了挽救濒死的挚友雅各布，冒险让其吞噬了深渊魔兽厄里那斯的血肉，意外开启了对深渊、[[原始胎海]]与古文明雷穆利亚遗留文献的禁忌研究。

凭借惊人的智慧，雷内结合枫丹地脉与雷穆利亚的「福尔图那」推演出了**「世界式」**——冰冷的计算结果宣告：**枫丹必将在未来遭遇[[原始胎海]]之水的吞噬，一切文明都将归于毁灭。**

## 创立结社与「人为降临者」计划

为了对抗无法逆转的预言，雷内与雅各布创立了秘密组织**「水仙十字结社」**。然而，他与追求理性科技的昔日挚友阿兰·吉约丹在道路上彻底决裂。

雷内从古籍中领悟到：唯有拥有足以抗衡整个世界之意志的「[[降临者]]」，才能改写既定命运。于是，他提出了一个疯狂而悲壮的方案——**以原始胎海之水溶解所有枫丹人的肉体，将全人类的意识融合进一个巨大的、超越个体界限的「意志集合体」之中**，从而在末日洪水来临时存活下来。

为了验证这一理论，雷内率先以身试法，借助[[水仙十字圣剑]]将自己的肉身溶解，把残存的意志化作自称「纳齐森十字（水仙十字）」的巨大纯水意识体，沉睡于胎海秘境之中等待末日降临。

## 百年后的终战与释怀

四百年后，在[[水仙的安与水仙十字结社]]终章《藻海的寻踪》中，苏醒的纳齐森十字企图剥离世界胎膜、启动融合计划，却与[[旅行者]]、西摩尔、安以及卡特皮拉正面交锋。

当旅行者手持重铸的[[水仙十字圣剑]]击败他，并告知他**枫丹的末日预言已被[[芙宁娜]]与[[那维莱特]]成功化解**时，执念深重的雷内终于停下了脚步。得知自己穷尽一生试图拯救的世界已经迎来了黎明，他微笑着放下了作为「救世主」的偏执，将未来的世界托付给后人，平静消散。

> [!LORE]
> 雷内的笔记是《原神》文本中**首次从学术角度正面定义「[[降临者]]」本质**的关键文献——指出并非所有来自世界之外的生灵都是降临者，唯有拥有「足以匹敌整个世界之意志」的存在才配称降临者。
`,rS=`---
id: rukkhadevata
title: 大慈树王
subtitle: 须弥初代草之神 · 已从世界树中被抹除的「世界之光」
englishName: Greater Lord Rukkhadevata
category: npcs
region: 须弥
era: 魔神战争至五百年前坎瑞亚灾变
status: 已彻底从世界树中被抹除（全提瓦特唯余旅行者铭记）
aliases:
  - 初代草神
  - 智慧之主
  - 森林之王
tags:
  - 尘世七执政
  - 须弥
  - 世界树
  - 禁忌知识
featured: false
summary: 须弥曾经的初代草之神，世界树的化身。她创造了雨林、兰那罗与虚空系统，并在赤王时代与坎瑞亚灾变中两次力挽狂澜抵御禁忌知识。最终为了彻底净化世界树，她请求纳西妲将自己的存在从提瓦特的一切记忆中永远抹除。
quote:
  text: 让世界彻底遗忘我。
  source: 大慈树王 · 第三章·第五幕《虚空鼓动，劫火高扬》
infobox:
  身份: 原须弥草之神（[[尘世七执政]]）/ [[世界树]]化身
  三神同盟: 与赤王阿赫玛尔、花神娜布·玛莉卡塔共治古须弥
  造物: 须弥雨林、兰那罗（见[[森林书]]）、[[虚空终端]]
  继承者: [[纳西妲]]（自世界树折下的纯净新枝）
  现世认知: 已被世界树改写，世人认为从始至终仅有小吉祥草王
quests:
  - name: 第三章·第五幕《虚空鼓动，劫火高扬》
    type: 魔神任务
    role: 终章核心（世界树深处的最后告别）
references:
  - label: 中文原神Wiki - 大慈树王
    url: https://wiki.biligame.com/ys/%E5%A4%A7%E6%85%88%E6%A0%91%E7%8E%8B
  - label: Genshin Impact Wiki - Greater Lord Rukkhadevata
    url: https://genshin-impact.fandom.com/wiki/Greater_Lord_Rukkhadevata
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 古须弥三神与雨林创生

在远古的须弥，大慈树王与赤王阿赫玛尔、花神娜布·玛莉卡塔曾是亲密无间的挚友，共同缔造了辉煌的沙漠与绿洲文明。魔神战争后，她成为[[尘世七执政]]中的草之神，以神力开辟了广袤的须弥雨林，创造了守护森林的精灵「兰那罗」（见[[兰罗摩]]与[[森林书]]），并建立了教令院与[[虚空终端]]以庇佑人类求知。

当赤王因悲痛于花神之死、执意引入来自世界之外的[[禁忌知识]]而引发沙漠灾厄时，大慈树王耗尽神力协助赤王建立神庙镇压污染，甚至因此退化为幼童形态。

## 五百年前的最后防线

五百年前[[坎瑞亚]]灾变爆发，大慈树王并未随其他六神前往前线，而是奉命留守须弥——因为当时更为致命的危机正在[[世界树]]深处爆发：海量[[禁忌知识]]涌入世界树根脉，威胁着整个提瓦特的存亡。

虽然她借用全须弥子民在虚空中的智慧勉强压制了污染，但身为世界树化身的大慈树王本人也不可避免地沾染了禁忌知识。只要她的意识尚存，世界树的污染便永无止境，死域与魔鳞病也会不断吞噬须弥。

## 「让世界彻底遗忘我」

深知「自身无法彻底清除自身」这一悖论的大慈树王，在消逝前从世界树折下了最纯净的一枝，创造了作为自己新生的轮回——[[纳西妲]]，并留下最后的意识等待着五百年后的重逢。

在魔神任务《虚空鼓动，劫火高扬》的高潮，[[纳西妲]]与[[旅行者]]步入世界树深处。大慈树王温柔地拥抱了流泪的纳西妲，托付她完成了「彻底抹除大慈树王」的净化。刹那间，魔鳞病与死域彻底消失，而全提瓦特关于「大慈树王」的一切史书、传说与记忆都被世界树无缝改写。

唯有不属于提瓦特的第四[[降临者]]——[[旅行者]]，依然记得这位以彻底遗忘换取世界新生的神明。
`,oS=`---
id: ruu
title: 阿瑠
subtitle: 鹤观先民少年 · 与雷鸟卡帕奇莉缔结千年歌约的献祭者
englishName: Ruu
category: npcs
region: 稻妻
era: 魔神战争时期（灵魂受困千年，现已安息）
status: 灵魂已随鹤观轮回终结而安息（其约定以奇特的羽毛延续）
aliases:
  - 鹤观少年
tags:
  - 稻妻
  - 鹤观
  - 雾海纪行
  - 世界任务NPC
featured: true
summary: 稻妻世界任务《雾海纪行》的核心主角，数千年前生活于鹤观岛的纯真少年。他以清澈的歌声与高傲的雷鸟「卡帕奇莉」成为挚友，却惨遭迷信的父亲与部族当作祭品献祭，引发雷鸟降下灭岛天罚，令全岛陷入数千年重复祭典的浓雾轮回。
quote:
  text: 听好了，卡帕奇莉。不管走多远，我都一定会再为你唱歌的。
  source: 阿瑠 · 世界任务《雾海纪行》
infobox:
  身份: 古[[鹤观]]部族少年（大祭司之子）
  挚友: 雷鸟「卡帕奇莉」（由阿瑠亲自命名）
  关键物品: 奇特的羽毛（雷鸟残魂所化）
  核心舞台: [[鹤观]]、清籁岛
  相关神明: 雷鸟卡帕奇莉、[[雷电影]]
quests:
  - name: 《雾海纪行》四日连环任务（要求特别多的作家、倾听木簧笛的八音曲、雾海与树之祭、日轮与菅名山）
    type: 世界任务
    role: 核心主角
references:
  - label: 中文原神Wiki - 阿瑠
    url: https://wiki.biligame.com/ys/%E9%98%BF%E7%91%A0
  - label: Genshin Impact Wiki - Ruu
    url: https://genshin-impact.fandom.com/wiki/Ruu
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 迷雾中的歌声与「卡帕奇莉」

数千年前，生活在终年浓雾笼罩的[[鹤观]]岛上的先民们，将能够拨开迷雾的巨型雷鸟奉为神明。雷鸟原本漠视弱小的人类，却被年幼的部落少年**阿瑠**纯净动听的歌声深深打动。

阿瑠并不畏惧雷鸟的威严，不仅亲昵地为它取名「卡帕奇莉」，更与它定下约定：等来年祭典到来时，还要再为它唱响新的歌谣。这是这只孤独的魔神级雷鸟漫长生命中，唯一珍视过的温柔羁绊。

## 黄金祭典的血色误解

然而，在迷雾重压下陷入偏执的部落大祭司（也是阿瑠的亲生父亲），坚信只有献上神明最喜爱的存在才能换来永恒的晴空。在祭典当天，毫无防备的阿瑠被父亲亲手杀害，鲜血盛满金杯献上了祭坛。

满怀期待前来听歌的卡帕奇莉，看到的却是挚友冰冷的遗骸。悲愤交加的雷鸟降下灭世紫雷，彻底摧毁了鹤观文明，并诅咒岛上所有灵魂困在「祭典前夕」的地脉异常中无限轮回——每一天，阿瑠都会满怀喜悦地筹备祭典，然后在忘却与悲剧中迎接毁灭。

## 带着羽毛看世界

数千年后，踏入鹤观的[[旅行者]]打破了四座维持轮回的栖木。即便逐渐意识到自己早已死去、挚友也已陨落，阿瑠依然没有怨恨任何人，他唯一的心愿只是履行当年未竟的歌约。

旅行者将承载着雷鸟残魂的「奇特的羽毛」带到卡帕奇莉陨落之地——清籁岛，随后回到鹤观。在清澈的歌声中，雷鸟跨越千年的怒火终于平息，浓雾散去，阿瑠微笑着向旅行者道别，恳请旅行者带着羽毛替他去看看鹤观之外的广阔世界。

> [!LORE]
> 阿瑠与[[花散里]]、[[兰罗摩]]、[[婕德]]并称为《原神》最具感染力的世界任务角色群像。圣遗物套装「如雷的盛怒」的文案，早在开服 1.0 版本便已悄然埋下了阿瑠与雷鸟的全部悲剧伏笔。
`,fS=`---
id: scylla-and-remus
title: 雷穆斯与斯库拉
subtitle: 雷穆利亚神王与水龙蜥亲王 · 跨越种族与千年的《安魂曲》密约
englishName: Remus & Scylla
category: npcs
region: 枫丹
era: 远古雷穆利亚帝国时期（斯库拉现世重获自由）
status: 雷穆斯随帝国覆灭而逝；斯库拉已获解放，回归旧日之海
aliases:
  - 神王雷穆斯
  - 龙蜥亲王斯库拉
  - 绿洲的歌者
tags:
  - 枫丹
  - 雷穆利亚
  - 谐律上的咏叙诗
  - 魔神
featured: false
summary: 枫丹远古文明「雷穆利亚」的核心双雄：来自须弥的魔神神王「雷穆斯」与统御原海龙蜥的亲王「斯库拉」。二人本是大战三十日夜的死敌，却因音乐与反抗既定命运的理想惺惺相惜；当大乐章「福波斯」失控时，二人共同定下以《安魂曲》摧毁帝国的秘密计划，却因波爱修斯的背叛酿成千年悲剧。
quote:
  text: 朋友啊，若我的乐章终究变成了囚禁世人的枷锁，便由你来奏响最后的《安魂曲》吧。
  source: 雷穆斯致斯库拉 · 《谐律上的咏叙诗》追忆
infobox:
  神王雷穆斯: 原须弥魔神（「绿洲的歌者」），雷穆利亚帝国缔造者
  亲王斯库拉: 远古水龙蜥一族统帅，曾看守[[原始胎海]]与初代水神厄歌莉娅
  核心造物: 「福波斯」（大乐章）与不朽魔像躯壳
  关键盟友与宿敌: [[卡西奥多]]（调律师）、波爱修斯（背叛者）
  核心任务: [[谐律上的咏叙诗]]
quests:
  - name: 《谐律上的咏叙诗》全篇（被缚的囚徒、安魂曲）
    type: 世界任务
    role: 历史核心主角与终战关键助力
references:
  - label: 中文原神Wiki - 雷穆斯
    url: https://wiki.biligame.com/ys/%E9%9B%B7%E7%A9%86%E6%96%AF
  - label: Genshin Impact Wiki - Scylla
    url: https://genshin-impact.fandom.com/wiki/Scylla
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 三十日夜的激战与音乐之契

在枫丹廷建立之前的远古时期，不愿卷入沙漠残酷争斗的魔神**雷穆斯**离开须弥，乘着大船「法图纳号」抵达枫丹高海，创立了辉煌的**雷穆利亚帝国**。

为了帮助凡人摆脱脆弱的命运与注定的沉没预言，雷穆斯孤身潜入幽暗的[[原始胎海]]监牢，与镇守此地的水龙蜥霸主**斯库拉**激战了整整三十个日夜。精疲力竭之际，雷穆斯没有继续挥动武器，而是以直击灵魂的乐章向斯库拉诉说了「以和谐之乐改写命运」的宏愿。

骄傲的龙蜥亲王被魔神的理想打动，二人化敌为友。斯库拉带领雷穆斯见到了被囚禁的初代水神厄歌莉娅，使雷穆斯得以求取「灵露」，为雷穆利亚人铸就摆脱肉体腐朽的不朽魔像之躯，并以先知西比尔为核打造了统御全国的巨型交响乐系统——**「福波斯」**。

## 失控的黄金梦与《安魂曲》密谋

然而，雷穆斯低估了人性深处的傲慢与贪欲。随着雷穆利亚不断对外扩张，「福波斯」吸收了亿万国民的狂妄与怨恨，竟然反客为主地扭曲成了冷酷暴虐的集体意志，强行同化所有人的自由思想。

幡然醒悟的雷穆斯意识到自己亲手铸成了比命运更可怕的牢笼。他秘密找到挚友**斯库拉**，谱写了能够摧毁福波斯的终末乐章——**《安魂曲》**，托付斯库拉率领龙蜥大军「进攻」黄金大宫，与自己里应外合销毁大乐章、归还国民自由的灵魂。

## 千年枷锁与终获自由

令人扼腕的是，这一计划被早已沦为福波斯狂热傀儡的首席调律师**波爱修斯**识破。波爱修斯假意投降，暗中设局以三条神力锁链将斯库拉死死禁锢于切萨勒姆宫，彻底阻断了援军之路。孤立无援的雷穆斯最终随崩溃的黄金大宫与海潮一同覆灭，而斯库拉不仅蒙受了千年「叛徒」骂名，更在黑暗海底被囚禁至现世。

直到数千年后，在[[旅行者]]与[[卡西奥多|小呜斯]]的帮助下，三条锁链被一一斩断。重获自由的斯库拉向卡西奥多洗刷了千年的冤屈，并与旅行者一同冲破黄金大宫，彻底击败波爱修斯，为昔日挚友雷穆斯奏响了迟到数千年的真正《安魂曲》。
`,hS=`---
id: seymour
title: 西摩尔
subtitle: 483 型多功能思考机械犬 · 跨越四百年寻主的忠实守卫
englishName: Seymour
category: npcs
region: 枫丹
era: 约 400 年前制造至今
status: 已与玛丽安、安重逢，一同游历提瓦特大陆
aliases:
  - 483型发条机械犬
  - 玛丽安的护卫
tags:
  - 枫丹
  - 水仙十字结社
  - 机械生命
  - 世界任务NPC
featured: false
summary: 四百年前枫丹「奇械公」阿兰·吉约丹亲手打造的初代多功能发条机械犬，核心指令是「保护并陪伴玛丽安·吉约丹」。在厄里那斯大爆炸中受损沉睡数百年，被美露莘玛梅赫救起并由旅行者修复后，执着踏上了寻找主人玛丽安的跨越世纪之旅。
quote:
  text: 逻辑模块检索完毕。西摩尔的最高优先级指令从未改变：保护玛丽安·吉约丹小姐，并祝她拥有美好的一天。
  source: 西摩尔 · 《古老的颜色》与《藻海的寻踪》
infobox:
  身份: 第一代自主思考发条机关（原型机械犬）
  制造者: [[阿兰·吉约丹]]（奇械公）
  首位主人: [[安与玛丽安|玛丽安·吉约丹]]
  重启恩人: 美露莘玛梅赫、[[旅行者]]
  核心任务: [[水仙的安与水仙十字结社]]（《古老的颜色》→《藻海的寻踪》）
quests:
  - name: 《古老的颜色》系列任务
    type: 世界任务
    role: 核心同伴（海沫村与厄里那斯复苏）
  - name: 《藻海的寻踪》终章
    type: 世界任务
    role: 核心同伴（与玛丽安跨越四百年重逢）
    link: narzissenkreuz-questline
references:
  - label: 中文原神Wiki - 西摩尔
    url: https://wiki.biligame.com/ys/%E8%A5%BF%E6%91%A9%E5%B0%94
  - label: Genshin Impact Wiki - Seymour
    url: https://genshin-impact.fandom.com/wiki/Seymour
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 奇械公赠予妹妹的守护者

四百年前，天才科学家[[阿兰·吉约丹]]因担忧加入逐影庭的妹妹玛丽安遭遇危险，倾注心血打造了一台拥有自主语言模块与思考能力的原型发条机械犬——**西摩尔**。它说话总是彬彬有礼、带有一丝严谨可爱的机械腔，最高逻辑指令便是竭尽所能保护玛丽安的安全。

在厄里那斯体内爆发的逐影庭与水仙十字结社惨烈冲突中，西摩尔为抵挡爆炸冲击而严重受损、遗失了核心驱动零件，随后在暗流中漂流，陷入长达四百年的停机沉睡。

## 海沫村的重启与跨越世纪的重逢

数百年后，善良的美露莘画家玛梅赫在废墟中捡到了破损的西摩尔，将它带回海沫村细心照料。在《古老的颜色》中，[[旅行者]]替西摩尔寻回发条核心并彻底修复了它的逻辑模块。虽然关于厄里那斯爆炸的记忆支离破碎，但西摩尔依然死死记着一个名字——**「玛丽安·吉约丹」**。

为了寻找下落不明的主人，西摩尔告别了海沫村与玛梅赫，在水仙十字结社遗迹与纯水精灵[[安与玛丽安|安]]、[[卡特皮拉]]和[[旅行者]]汇合。当终章的木门在「安眠处」推开，西摩尔终于再次见到了以纯水精灵之姿存续的玛丽安。

尽管面前的玛丽安已不再是当年的人类少女，西摩尔在经过短暂的逻辑运算后，依然坚定地向她行礼致意——随后陪伴着玛丽安与安，一起踏上了告别过去、周游提瓦特的温暖旅途。
`,dS=`---
id: sorush
title: 斯露莎
subtitle: 甘露花海的「勇者」花灵 · 承继神鸟西摩格遗志的灵光使者
englishName: Sorush
category: npcs
region: 须弥
era: 现世
status: 成为被承认的「勇者」，守护甘露花海与苍漠囿土
aliases:
  - 勇者斯露莎
  - 斯露莎大人
tags:
  - 须弥
  - 善恶的赫瓦雷纳
  - 花灵
  - 世界任务NPC
featured: false
summary: 诞生于甘露花海的花灵，神鸟西摩格与前代草神慈悲的遗嗣，也是大型世界任务《善恶的赫瓦雷纳》的核心搭档。起初傲慢自矜、总把旅行者称为「仆从」，但在对抗荼泥黑渊深渊污秽与识破那先朱那阴谋的试炼中，成长为真正配得上「双角花冠」的勇敢守护者。
quote:
  text: 听好了，无翼的凡人！只有真正的勇者，才配托起「赫瓦雷纳」的荣光！
  source: 斯露莎 · 世界任务《善恶的赫瓦雷纳》
infobox:
  身份: 甘露花海花灵 / 新一代「勇者」（戴冠者）
  起源: 花神甘露与神鸟「西摩格」遗留灵光所化
  长辈与故交: 祖尔宛（花灵长者）、米希尔、拉沙鲁
  现世搭档: [[旅行者]]
  核心任务: [[善恶的赫瓦雷纳]]
quests:
  - name: 《善恶的赫瓦雷纳》全篇（彼时漫天异彩、锋刃林游增记、如是灵光悉示现、蒂尔·亚什特的赞歌）
    type: 世界任务
    role: 核心搭档与主角
references:
  - label: 中文原神Wiki - 斯露莎
    url: https://wiki.biligame.com/ys/%E6%96%AF%E9%9C%B2%E8%8E%8E
  - label: Genshin Impact Wiki - Sorush
    url: https://genshin-impact.fandom.com/wiki/Sorush
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 傲娇花灵与「双角花冠」的执念

在须弥西北边境的「苍漠囿土」与「甘露花海」，生活着诞生于五百年前[[坎瑞亚]]灾变余波中的灵光精灵——**花灵**。当年初代水神厄歌莉娅陨落于此、化作甘露花海，[[大慈树王]]与神鸟「西摩格」饮下甘露并撕裂自身化作万千灵光，才将荼泥黑渊喷涌的深渊污秽镇压于地下。

**斯露莎**是年轻花灵中最具野心也最心高气傲的一位。她渴望戴上象征最高荣誉的「双角花冠」、成为拯救花海的「勇者」，却因缺乏历练而常常显得急躁傲慢，初遇[[旅行者]]时甚至理直气壮地将旅行者称作自己的「仆从」。

## 穿过黑渊，褪去浮华的成长

在花灵长者祖尔宛的指引下，斯露莎与[[旅行者]]深入荒石苍漠、探索埋藏着[[坎瑞亚]]遗迹的地下工场，寻回失落的「灵光绝唱」并敲响五座古老的「俱利鼓」。

当矫论团识主[[那先朱那]]露出与深渊教团勾结的真面目、荼泥黑渊的污秽封印面临彻底崩毁的生死关头，曾经只在乎虚名与夸赞的斯露莎毫不犹豫地挺身而出。她以微小之躯承载起「赫瓦雷纳」的炽烈灵光，飞越深渊裂隙，完成了净化「灵谷木」与重铸封印的仪式。

最终，经历过真正恐惧与牺牲的斯露莎褪去了浮躁，获得了长老祖尔宛与万千花灵的认可，真正成为了守护甘露花海的「勇者」——而她与旅行者之间的称呼，也早已化作了彼此最信赖的战友。
`,mS=`---
id: zhiqiong
title: 志琼
subtitle: 层岩巨渊测绘冒险家 · 没有神之眼的执着探索者
englishName: Zhiqiong
category: npcs
region: 璃月
era: 现世
status: 下落不明（留下一封告別信后独自深入层岩巨渊最深处）
aliases:
  - 层岩测绘员
tags:
  - 璃月
  - 层岩巨渊
  - 世界任务NPC
  - 凡人意志
featured: false
summary: 璃月冒险家协会的普通冒险家，也是大型世界任务《层岩巨渊深游记》的核心同伴。她没有神之眼，身体因长期接触深渊黑泥而日渐衰弱，却始终执着于亲手绘出完整的地下地图，试图证明凡人也能在神明主导的世界里留下属于自己的足迹。
quote:
  text: 如果连我们这些没有神之眼的凡人，都不去走一走那些未知的路，那地图上的空白又该由谁来填满呢？
  source: 志琼 · 世界任务《层岩巨渊深游记》
infobox:
  身份: 璃月冒险家协会成员 / 层岩巨渊勘探队测绘员
  神之眼: 无（对神明偏爱少数人怀有复杂不甘）
  核心舞台: [[层岩巨渊]]地下矿区
  同行伙伴: [[旅行者]]、瑾武、海迪夫、克里托夫
  遗留物品: 详细标注的层岩巨渊地下矿区地图与告别信
quests:
  - name: 《层岩巨渊深游记》系列任务
    type: 世界任务
    role: 核心同伴与地图绘制者
  - name: 《勇气的余晖》后续任务
    type: 世界任务
    role: 失踪线索核心人物
references:
  - label: 中文原神Wiki - 志琼
    url: https://wiki.biligame.com/ys/%E5%BF%97%E7%90%BC
  - label: Genshin Impact Wiki - Zhiqiong
    url: https://genshin-impact.fandom.com/wiki/Zhiqiong
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「没有神之眼的凡人」之呐喊

在[[层岩巨渊]]地下矿区解封之初，冒险家志琼随总务司勘探队深入不见天日的地底，负责测绘从未被完整记录的深渊矿道。与拥有[[神之眼]]的强者和受人敬仰的仙人不同，志琼只是千千万万普通凡人中的一员——这也造就了她内心最深处的执念。

在她看来，神明将力量与荣耀赐予少数被选中的人，让普通人的努力显得渺小而徒劳。因此，志琼极度渴望通过「亲手探索未知之地、留下前人未见的地图」，证明**哪怕不被神明注视的凡人，也能凭血肉之躯与勇气在世界上刻下永恒的印记**。

## 深入绝地与《勇气的余晖》

随着勘探队不断下潜，志琼因长期暴露在[[层岩巨渊]]底部的深渊「黑泥」与寒天之钉异象之中，身体出现了严重的侵蚀与眩晕症状。尽管[[旅行者]]、瑾武与众队友反复劝阻她返回地表休养，志琼却始终不愿放弃近在咫尺的未知深渊。

在净化寒天之钉危机后，志琼在后续任务《勇气的余晖》中做出了令人唏嘘的决定——她趁众人不备，独自背起行囊踏向更加幽深的未知矿洞，只留下了一张绘至最后一刻的地图与一封写给[[旅行者]]的信。

> [!LORE]
> 志琼在《原神》玩家群体中引发了关于「凡人尊严与无畏冒险」的广泛讨论。与自机角色获得[[神之眼]]的高光不同，志琼代表了提瓦特世界观里「无神之眼普通人」对宿命的倔强抗争，其至今未明的下落也成为层岩巨渊最令人牵挂的留白。
`,gS=`---
id: aranyaka
title: 森林书
subtitle: 须弥雨林史诗级世界任务 · 关于记忆、梦境与「森林会记住一切」
englishName: Aranyaka
category: quests
region: 须弥
era: 现世（串联五百年前坎瑞亚灾变与旧桓那兰那往事）
status: 已完结
aliases:
  - 森林书·梦中的苗圃
  - 兰那罗之歌
tags:
  - 须弥
  - 世界任务
  - 兰罗摩
  - 禁忌知识
featured: false
summary: 须弥雨林规模最为宏大的史诗级世界任务系列。旅行者为了拯救陷入昏迷的巡林官拉娜，走进只有孩子与纯真之人才能踏足的「兰那罗」世界，与兰罗摩一同筹备无忧节、深入失梦的国土击败无留陀化身，最终见证兰罗摩化作新桓摩树的温柔献祭。
quote:
  text: 森林会记住一切。
  source: 《森林书》核心主题句
infobox:
  任务类型: 史诗级连环世界任务（四大部分）
  核心人物: [[兰罗摩]]、[[旅行者]]（金色的那菈）、[[拉娜]]、兰拉迦、兰穆护昆达
  主要舞台: 维摩庄、桓那兰那（梦境与现实）、水天丛林、旧桓那兰那（失梦的国土）
  世界观关联: 兰那罗源自[[大慈树王]]；「无留陀」即[[禁忌知识]]与死域；「金色的那菈」亦暗指五百年前曾到访此地的旅行者血亲
references:
  - label: 中文原神Wiki - 森林书
    url: https://wiki.biligame.com/ys/%E6%A3%AE%E6%9E%97%E4%B9%A6
  - label: Genshin Impact Wiki - Aranyaka
    url: https://genshin-impact.fandom.com/wiki/Aranyaka
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 剧情结构与「两位金色的那菈」

《森林书》以一本可翻阅、随任务推进不断增补插画与诗句的实体书卷为载体，讲述了须弥雨林深处森林精灵「兰那罗」的古老传说。

当巡林官拉娜在保护维摩庄孩童时被死域重创，陷入昏迷，[[旅行者]]结识了善良勇敢的小兰那罗[[兰罗摩]]。为了求得能够治愈拉娜的「桓摩果」，旅行者踏遍须弥雨林的每一片树冠、水天丛林与地底遗迹，帮助散落各地的兰那罗完成心愿，促成了数百年一度的盛典「无忧节」。

> [!LORE]
> 细心的玩家会在兰那罗的歌谣与回忆中发现一条震撼的伏笔：五百年前[[坎瑞亚]]灾变前后，曾有一位名为**「那菈法留纳」**的金发旅人来到须弥，与兰那罗并肩对抗死域、结下深厚情谊——那位故人正是**[[旅行者]]的血亲**。而在须弥主线删除[[大慈树王]]后，《森林书》的文本也会随之发生细微的世界树同步改写。

## 失梦的国土与新桓摩树

在终章《失梦的国土》中，旅行者与[[兰罗摩]]踏入被漆黑灾厄「无留陀」（即[[禁忌知识]]的显化）吞噬的旧桓那兰那废墟，彻底击败了无留陀的化身。

为了结出拯救拉娜的桓摩果，[[兰罗摩]]献出自己旅途中收获的全部记忆与生命，化作新的「桓摩树」扎根于桓那兰那。苏醒后的拉娜告别了维摩庄，与兰那罗兰拉娜结伴踏上探索提瓦特的新旅途，而《森林书》也以最温柔的方式告诉每一位旅人：**只要彼此铭记，离别便不是终点。**
`,pS=`---
id: between-pledge-and-forgottance
title: 龙选者的旅迹与远古圣山
subtitle: 纳塔跨版本史诗世界任务群 · 从初遇小龙伙伴到《终有独行之日》
englishName: Chronicle of the Little One & Ancient Sacred Mountain
category: quests
region: 纳塔
era: 现世（深度串联古龙文明、希巴拉克与奥奇坎远古史诗）
status: 已完结
aliases:
  - 龙选者的旅迹
  - 在应许与遗忘之间
  - 流灰之国的迷旅人
  - 荒落之城的记述人
  - 终有独行之日
tags:
  - 纳塔
  - 世界任务
  - 小龙伙伴
  - 奥奇坎
featured: true
summary: 贯穿整个纳塔大版本（5.0 至 5.5）的超大型连环世界任务群。以旅行者收养身负「焰主之祝」的嵴锋龙幼崽为起点，串联起《在应许与遗忘之间》《流灰之国的迷旅人》（奥奇卡纳塔）与《荒落之城的记述人》（远古圣山）三大史诗篇章，最终在催泪终章《终有独行之日》目送小龙伙伴摆脱宿命、自由远行。
quote:
  text: 龙选者的旅途走到了终点，但属于你的自由冒险，此刻才刚刚开始。
  source: 《终有独行之日》终章评述
infobox:
  任务类型: 跨多版本超长史诗世界任务群
  四大主干篇章: 《在应许与遗忘之间》→《流灰之国的迷旅人》→《荒落之城的记述人》→《终有独行之日》
  核心人物: [[小龙伙伴]]、[[旅行者]]、[[奥奇坎]]、[[玻娜与盗火贤者]]
  主要舞台: 纳塔六大部族、[[奥奇卡纳塔与远古圣山]]（天蛇船、图兰大火山内部）
  世界观核心: 火之古龙「焰主」与远古龙众文明、燃素科技起源、人与龙的千年纠葛与最终和解
references:
  - label: 中文原神Wiki - 龙选者的旅迹
    url: https://wiki.biligame.com/ys/%E9%BE%99%E9%80%89%E8%80%85%E7%9A%84%E6%97%85%E8%BF%B9
  - label: Genshin Impact Wiki - In the Footsteps of the Chosen of Dragons
    url: https://genshin-impact.fandom.com/wiki/In_the_Footsteps_of_the_Chosen_of_Dragons
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 四大史诗篇章的宏大闭环

不同于以往单一版本的开图任务，纳塔的大型世界任务以**[[小龙伙伴]]（小家伙）**为情感红线，横跨整个纳塔旅程构建了一部关于「成长、历史和解与放手」的宏大长卷：

1. **序幕 · 《在应许与遗忘之间》**：[[旅行者]]初遇并命名了额带「焰主之祝」印记的嵴锋龙幼崽，在探索纳塔古老遗迹与试炼的过程中，初次得知这枚远古龙王印记背后隐藏的致命隐患，决心带它踏上寻找解除之法的旅程。
2. **中篇 · 《流灰之国的迷旅人》**：旅人一行踏入被灰烬封锁的禁城**[[奥奇卡纳塔与远古圣山|奥奇卡纳塔]]**，与花羽会少女[[玻娜与盗火贤者|玻娜]]和化作小龙「绿松石」的[[奥奇坎]]残魂同行，共同突破恶龙封锁登上高空「天蛇船」。在此揭开了玻娜早已逝去、一切皆由[[玻娜与盗火贤者|盗火贤者库库尔坎]]暗中引导的震撼反转，并从释怀的奥奇坎手中接过通牒金盘。
3. **高潮 · 《荒落之城的记述人》**：众人深入图兰大火山腹地，首次揭开了震撼人心的地下奇观——**[[奥奇卡纳塔与远古圣山|远古圣山]]**。在古代龙众的议事厅、审议之庭与秘源龙像遗迹中，直面远古火龙文明的辉煌与悲凉，彻底化解了「焰主之祝」潜伏万年的毁灭危机。
4. **终章 · 《终有独行之日》**：在走完纳塔各地十余段温馨的陪伴小故事并揭开圣山终极秘密后，小龙伙伴终于成长为能够独当一面的自由生灵。它为旅行者留下满载回忆的礼物与合影，迎着纳塔的风告别旅伴，奔赴属于自己的广阔天地。

## 与纳塔主线的交织

该系列任务不仅补完了纳塔从「古龙燃素文明」到「希巴拉克建国」再到「暴君奥奇坎覆灭」的完整上古断代史，更与纳塔魔神任务终章《炽烈的还魂诗》形成深度联动——提前完成《流灰之国的迷旅人》的玩家，将在夜神之国决战中迎来玻娜与「绿松石」奥奇坎的跨越生死驰援。
`,yS=`---
id: canticles-of-harmony
title: 谐律上的咏叙诗
subtitle: 枫丹旧日之海大型世界任务 · 黄金帝国雷穆利亚的挽歌与千年和解
englishName: Canticles of Harmony
category: quests
region: 枫丹
era: 现世（深度重现远古雷穆利亚帝国覆灭史）
status: 已完结
aliases:
  - 旧日之海开图任务
  - 雷穆利亚世界任务
tags:
  - 枫丹
  - 世界任务
  - 雷穆利亚
  - 卡西奥多
featured: false
summary: 枫丹南部诺思托伊区与海底「旧日之海」的大型世界任务线。由佩特莉可镇居民意识突遭古老乐章篡改而起，旅行者在寄宿于白猫「小呜斯」体内的末代调律师卡西奥多引领下，潜入沉没千年的黄金帝国雷穆利亚遗迹，解救被囚禁的龙蜥亲王斯库拉，并最终击败妄图复活旧帝国的波爱修斯。
quote:
  text: 辉煌的帝国终会沉入海底，但为了自由与尊严奏响的音符，永远不会消逝。
  source: 《谐律上的咏叙诗》终章主题评述
infobox:
  任务类型: 大型区域开图世界任务（四幕）
  核心人物: [[卡西奥多|卡西奥多（小呜斯）]]、[[雷穆斯与斯库拉|雷穆斯与斯库拉]]、波爱修斯、[[旅行者]]
  主要舞台: 佩特莉可镇、褪色古堡、旧日之海、切萨勒姆宫、黄金大宫
  世界观核心: 枫丹建国前的古魔神文明、与[[原始胎海]]及初代水神厄歌莉娅的历史渊源、自由意志与「福尔图那（命运）」的对抗
references:
  - label: 中文原神Wiki - 谐律上的咏叙诗
    url: https://wiki.biligame.com/ys/%E8%B0%90%E5%BE%8B%E4%B8%8A%E7%9A%84%E5%92%8F%E5%8F%99%E8%AF%97
  - label: Genshin Impact Wiki - Canticles of Harmony
    url: https://genshin-impact.fandom.com/wiki/Canticles_of_Harmony
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 诡镇之梦与沉没的旧日之海

故事始于枫丹宁静的佩特莉可镇——这座小镇不仅是[[雷内]]的故乡，更坐落在远古失落帝国**「雷穆利亚」**沉没之地的上方。某日，小镇居民突然集体神情恍惚，竟自称是数千年前的雷穆利亚公民。

[[旅行者]]在古堡遗址结识了会说人话的神秘白猫「小呜斯」（实为雷穆利亚末代调律师[[卡西奥多]]），得知是沉睡海底的失控大乐章「福波斯」与首席调律师**波爱修斯**再度苏醒，企图夺取现世之人的灵魂重塑黄金帝国。

## 黄金旧梦的崩塌与跨越千年的《安魂曲》

随小呜斯潜入壮阔梦幻的**「旧日之海」**后，旅行者穿行于巨大的竖琴水道、白石废墟与宏伟的黄金大宫之间，逐步拼凑出雷穆利亚的悲剧全貌：
- **[[雷穆斯与斯库拉|神王雷穆斯]]**最初出于仁慈，借初代水神厄歌莉娅的灵露打造了不朽魔像之躯与交响乐章「福波斯」，却目睹其堕落为吞噬人类自由意志的怪物；
- 雷穆斯与挚友**[[雷穆斯与斯库拉|水龙蜥亲王斯库拉]]**秘密定下《安魂曲》自毁计划，却惨遭波爱修斯出卖；
- 在解开禁锢斯库拉的三条锁链、化解[[卡西奥多]]与斯库拉长达千年的误解后，众人于黄金大宫击溃化作魔像怪物的波爱修斯，奏响了真正的终末《安魂曲》。

佩特莉可镇居民的意识得以归位，而那座曾试图以完美乐章对抗命运、却最终溺毙于傲慢之中的黄金帝国，也在温柔的旋律中迎来了真正的安眠。
`,bS=`---
id: chenyu-blessings
title: 沉玉祝珑
subtitle: 璃月沉玉谷大型世界任务 · 仙人与茶乡跨越千年的契约与和解
englishName: Chenyu's Blessings of Sunken Jade
category: quests
region: 璃月
era: 现世（回溯魔神战争时期沉玉谷古史）
status: 已完结
aliases:
  - 沉玉谷开图任务
  - 祀珑在昔，灵锦止水
tags:
  - 璃月
  - 世界任务
  - 浮锦
  - 灵渊
featured: false
summary: 璃月北部茶乡「沉玉谷」的大型世界任务线。旅行者因翘英庄茶水品质异变而卷入古老的「祀珑投水」秘仪，结识了锦鲤仙人浮锦、少年小茂与玄文兽山主灵渊，在化解水土危机的同时，见证了一段仙人与凡人、挚友与挚友之间跨越千年的温柔和解。
quote:
  text: 碧水载玉，群山听茶。凡人虽逝如朝露，仙缘却长存山水之间。
  source: 《沉玉祝珑》剧情意象综述
infobox:
  任务类型: 大型区域开图世界任务（三幕）
  核心人物: [[浮锦]]、[[灵渊]]、小茂、[[旅行者]]、药君（历史追忆）
  主要舞台: 翘英庄、遗珑埠、锦落庭、赤望台、悬练山
  文化母题: 投珑仪式、璃月茶文化、仙人退隐与人治传承
references:
  - label: 中文原神Wiki - 沉玉祝珑
    url: https://wiki.biligame.com/ys/%E6%B2%89%E7%8E%89%E7%A5%9D%E7%8F%91
  - label: Genshin Impact Wiki - Chenyu's Blessings of Sunken Jade
    url: https://genshin-impact.fandom.com/wiki/Chenyu%27s_Blessings_of_Sunken_Jade
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 茶乡异变与「投珑」古礼

位于璃月与枫丹交界处的**沉玉谷**，自古以甘冽泉水与极品仙茶闻名。然而在现世，翘英庄的茶叶品质突然莫名下降，山野间更是弥漫起侵蚀生机的「氲气」。

在翘英庄少年小茂的引荐下，[[旅行者]]感应到了沉睡于水脉中的锦鲤仙人[[浮锦]]的呼唤。浮锦告知众人，沉玉谷千年来赖以风调雨顺的「祀珑」水土阵法已经松动，唯有重新汇聚散落于群山间的仙力、重启「祀珑大祭」，方能挽救沉玉谷的生机。

## 挚友的反目与赤望台决战

在筹备仪式的旅途中，众人屡次遭到神秘强敌——玄文兽「山主」[[灵渊]]的阻挠。随着药君旧事与古玉秘史的揭晓，真相终于浮出水面：灵渊并非恶意作祟，而是不忍眼睁睁看着昔日挚友[[浮锦]]为了忘恩健忘的人类燃尽最后一点仙力。

在赤望台的最终一战后，浮锦的真诚与小茂对「阿蓝」毫不设防的信赖彻底融化了灵渊千年的心冰。众人携手完成大祭，沉玉谷水脉重归清澈，耗尽仙力的浮锦化作一尾金鲤安居碧水之中，而沉玉谷的人与仙也迎来了更加平等、温暖的新篇章。
`,vS=`---
id: golden-slumber-bilqis
title: 黄金梦乡与比勒琪丝的哀歌
subtitle: 须弥沙漠双部曲史诗 · 赤王陵秘史、永恒绿洲与少女婕德的血色成长
englishName: Golden Slumber & The Dirge of Bilqis
category: quests
region: 须弥
era: 现世（深度回溯赤王、花神与居尔城古史）
status: 已完结
aliases:
  - 黄金梦乡
  - 比勒琪丝的哀歌
  - 仇敌仿佛众水翻腾
tags:
  - 须弥
  - 世界任务
  - 婕德
  - 利露帕尔
featured: true
summary: 须弥沙漠地区跨越多个版本的史诗级世界任务双部曲（含终章《仇敌仿佛众水翻腾》）。以沙漠佣兵少女婕德的命运为主线，前半段揭开赤王陵「黄金梦乡」的宏大构想与哲伯莱勒之死，后半段借镇灵利露帕尔之手寻访花神沉眠的「永恒绿洲」，并在塔尼特部族的背叛与清算中画下悲壮句点。
quote:
  text: 沙海吞没了无数骄傲的王冠，唯有篝火旁的约定，曾在黑夜中真实地温暖过我们。
  source: 须弥沙漠系列世界任务评述
infobox:
  任务类型: 跨版本史诗级连环世界任务
  三部曲构成: 《黄金梦乡》 → 《比勒琪丝的哀歌》 → 《仇敌仿佛众水翻腾》
  核心人物: [[婕德]]、哲伯莱勒、[[利露帕尔]]、芭别尔、提尔扎德、奔奔、[[旅行者]]
  主要舞台: 阿如村、赤王陵、千壑沙地、永恒绿洲、居尔城遗迹、塔尼特露营地
  世界观核心: 赤王「黄金梦乡」意识融合构想、花神陨落之地、居尔城三代覆灭史
references:
  - label: 中文原神Wiki - 黄金梦乡
    url: https://wiki.biligame.com/ys/%E9%BB%84%E9%87%91%E6%A2%A6%E4%B9%A1
  - label: 中文原神Wiki - 比勒琪丝的哀歌
    url: https://wiki.biligame.com/ys/%E6%AF%94%E5%8B%92%E7%90%AA%E4%B8%9D%E7%9A%84%E5%93%80%E6%AD%8C
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 上篇：《黄金梦乡》——赤王的狂想与父爱

在《黄金梦乡》中，[[旅行者]]受教令院学者提尔扎德雇佣，与镀金旅团父女哲伯莱勒、[[婕德]]以及神秘机械精灵「奔奔」一道深入赤王陵腹地。

随着层层圣显厅与元能机关被开启，赤王阿赫玛尔当年最疯狂的梦想重见天日：他试图构建一个消除一切阶层、痛苦与死亡的集体意识乌托邦——**「黄金梦乡」**。学者萨梅尔企图强行启动装置吞噬众人，危急时刻，哲伯莱勒毅然步入核心装置阻止失控，与早已逝去的妻子尤菲在黄金梦乡中重逢，留给了女儿婕德无尽的思念与成长的起点。

## 下篇：《比勒琪丝的哀歌》——镇灵、绿洲与部族清算

痛失双亲的[[婕德]]投奔母亲故乡「塔尼特部族」，并同旅行者唤醒了花神之血孕育的古老镇灵[[利露帕尔]]。在穿越千壑沙地、拼凑出居尔城残酷的复仇古史后，众人终于抵达了时间永恒凝固的奇迹之地——**「永恒绿洲」**。这里正是花神娜布·玛莉卡塔沉眠的陵寝，也是赤王与[[大慈树王]]昔日同盟最后的见证。婕德在此安葬了父母的遗物。

然而，在随后的终章《仇敌仿佛众水翻腾》中，塔尼特主母芭别尔与[[愚人众]]勾结、企图借刀杀死婕德的阴谋彻底暴露。被剥夺一切归宿的婕德在血火之中覆灭了腐朽的塔尼特部族，最终告别过往，带着奔奔独自走向辽阔沙海。

> [!LORE]
> 该系列任务在叙事调性上极具冷峻的现实主义与古典悲剧色彩，毫不避讳部族政治的倾轧、复仇的残酷与普通人的无力，是《原神》沙漠区域世界观构建的最高峰之一。
`,SS=`---
id: khvarena-of-good-and-evil
title: 善恶的赫瓦雷纳
subtitle: 须弥苍漠囿土大型世界任务 · 甘露花海、神鸟遗嗣与坎瑞亚地底巨门
englishName: Khvarena of Good and Evil
category: quests
region: 须弥
era: 现世（衔接五百年前坎瑞亚灾变前线战场）
status: 已完结
aliases:
  - 苍漠囿土开图任务
  - 甘露花海任务
tags:
  - 须弥
  - 世界任务
  - 斯露莎
  - 坎瑞亚
featured: false
summary: 须弥西北部苍漠囿土与甘露花海的大型世界任务线。旅行者与高傲的花灵斯露莎同行，在净化荼泥黑渊深渊污秽的旅途中，不仅见证了花灵一族的牺牲与成长，更首次在游戏地图中直抵通往地下古国「坎瑞亚」的宏伟青铜大门。
quote:
  text: 灵光不灭，黑渊终将归于沉寂；即使微小如花灵，也能照亮苍茫大漠的裂痕。
  source: 《善恶的赫瓦雷纳》剧情综述
infobox:
  任务类型: 大型区域开图世界任务
  核心人物: [[斯露莎]]、祖尔宛、[[那先朱那]]、[[旅行者]]
  主要舞台: 荒石苍漠、甘露花海、荼泥黑渊、[[坎瑞亚]]地下工场与巨门
  世界观核心: 初代水神厄歌莉娅陨落之处、[[坎瑞亚]]天鹅骑士抗击深渊旧址、深渊教团渗透
references:
  - label: 中文原神Wiki - 善恶的赫瓦雷纳
    url: https://wiki.biligame.com/ys/%E5%96%84%E6%81%B6%E7%9A%84%E8%B5%AB%E7%93%A6%E9%9B%B7%E7%BA%B3
  - label: Genshin Impact Wiki - Khvarena of Good and Evil
    url: https://genshin-impact.fandom.com/wiki/Khvarena_of_Good_and_Evil
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 五百年前的灾变前线与初代水神之墓

苍漠囿土并非普通的荒漠——五百年前[[坎瑞亚]]灾变爆发时，这里正是漆黑魔潮自地下冲出地表的最前线之一。

在这场惨烈战役中：
- 初代水神**厄歌莉娅**在此陨落，其残躯化作净化污秽的「甘露花海」；
- [[大慈树王]]借花神之力与神鸟「西摩格」的牺牲，创造出承载灵光的「花灵」一族（见[[斯露莎]]）与「灵谷木」，将巨大的深渊裂隙「荼泥黑渊」封锁于地下；
- 坎瑞亚的「天鹅骑士」与残存军人也曾在此与须弥人并肩作战，留下了巨大的机械巨像与深埋地底的能源工场。

## 灵光绝唱与通往坎瑞亚的巨门

五百年后，荼泥黑渊封印松动，天际浮现出不祥的灰紫漩涡。[[旅行者]]与渴望成为「勇者」的花灵[[斯露莎]]、矫论团识主[[那先朱那]]一同踏上寻回「灵光绝唱」、敲响「俱利鼓」的旅程。

随着众人深入地下坎瑞亚遗迹、识破[[那先朱那]]勾结深渊教团的背叛阴谋，[[斯露莎]]以真正的勇气托起「赫瓦雷纳」灵光，成功重铸了荼泥黑渊的封印。

> [!LORE]
> 在任务探索的最深处，玩家可以亲眼见到一扇紧闭的、气势恢宏的巨型青铜大门（触发成就《放弃一切希望吧，踏入此门者》）——考据界普遍确认，这扇门正是**提瓦特地表直通覆灭古国[[坎瑞亚]]的真正入口之一**。
`,ES=`---
id: masquerade-of-the-guilty
title: 罪人舞步旋
subtitle: 枫丹魔神任务第四章·第五幕 · 欺骗天理的五百年大审判
englishName: Masquerade of the Guilty
category: quests
region: 枫丹
era: 现世（终结五百年前的水神预言）
status: 已完结
aliases:
  - 枫丹大审判
  - 第四章第五幕
tags:
  - 枫丹
  - 魔神任务
  - 芙宁娜
  - 那维莱特
featured: true
summary: 《原神》第四章·第五幕魔神任务，也是枫丹主线的高潮与终章。面对原始胎海暴涨与灭世预言的最后期限，旅行者与众人被迫在欧庇克莱歌剧院审判「水神芙宁娜」，由此揭开了芙卡洛斯分离神格、让凡人芙宁娜孤身扮演水神五百年，并最终摧毁水神神座、归还水龙王大权的惊天计划。
quote:
  text: 欺骗自己的同时，也欺骗了「天理」——这就是我为枫丹献上的，最盛大的歌剧。
  source: 芙卡洛斯 · 第四章·第五幕《罪人舞步旋》
infobox:
  任务类型: 魔神任务（主线核心高潮）
  核心人物: [[芙宁娜]]、芙卡洛斯、[[那维莱特]]、[[旅行者]]、娜维娅、克洛琳德、丝柯克
  核心舞台: 欧庇克莱歌剧院、白淞镇、[[原始胎海]]深处
  历史转折: 永久摧毁水之神座、[[那维莱特]]重登完全之水龙王、揭晓[[神之心]]为第三[[降临者]]遗骨
references:
  - label: 中文原神Wiki - 罪人舞步旋
    url: https://wiki.biligame.com/ys/%E7%BD%AA%E4%BA%BA%E8%88%9E%E6%AD%A5%E6%97%8B
  - label: Genshin Impact Wiki - Masquerade of the Guilty
    url: https://genshin-impact.fandom.com/wiki/Masquerade_of_the_Guilty
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 迫近的末日与歌剧院审判

随着白淞镇被突如其来的[[原始胎海]]之水吞没、无数居民在眼前溶解，枫丹流传了五百年的灭世石板预言正式进入倒计时。面对始终守口如瓶、却又拿不出救世方案的水神，[[旅行者]]、娜维娅、林尼与[[那维莱特]]被迫设下了一场「剧场陷阱」——**以「伪装神明」之罪，在欧庇克莱歌剧院公开审判[[芙宁娜]]**。

在全枫丹观众的注视下，芙宁娜被逼至绝境。即便被迫伸手触碰足以令枫丹人溶解的稀释胎海之水、即便众叛亲离泪流满面，她依然死死守住了「我是水神」的谎言。最终，谕示裁定枢机宣判了惊天动地的死刑判决：

> **「水神，有罪，判处死刑。」**

## 芙卡洛斯的绝唱与神座崩毁

枢机宣判的并非芙宁娜，而是隐藏在枢机内部五百年的真正水神神格——**芙卡洛斯**。

在歌剧院的异空间内，芙卡洛斯向[[那维莱特]]和盘托出了自己耗时五百年的宏伟计策：
1. 天理写下的预言在「表象」上不可违背，因此她必须让「水神孤坐神座哭泣、海水淹没枫丹」的画面如期发生；
2. 她将肉身与人性分离成为凡人[[芙宁娜]]，令其以五百年的极致孤独扮演水神，以此麻痹天理的注视；
3. 自己则藏身谕示裁定枢机中积蓄五百年的律偿混能，只为在最后关头一举**处决作为「水神」的自己，彻底摧毁水之神座**。

在最后一段优雅而悲壮的独舞后，巨剑落下，芙卡洛斯微笑着消逝。被天空岛窃取了数千年的水元素大权瞬间回归[[那维莱特]]体内。

## 赦免与新世界观拼图

重登「完全之水龙王」的[[那维莱特]]当场赦免了枫丹人的原罪，将所有枫丹人化作真正的血肉人类；随后与[[旅行者]]合力击败吞星之鲸。尽管洪水依旧淹没了枫丹廷、[[芙宁娜]]依旧在神座上哭泣，预言的每一幅画面都分毫不差地实现了——**却无一人因此溶解**。

尾声中，吞星之鲸的饲养者「极恶骑」苏尔特洛奇的弟子**丝柯克**现身，首次揭晓了「[[神之心]]实为第三[[降临者]]遗骨」的震撼真相，将《原神》的宏观世界观推向了全新的高度。
`,NS=`---
id: narzissenkreuz-questline
title: 水仙的安与水仙十字结社
subtitle: 枫丹史诗级多线世界任务 · 四百年前的孤儿院、童话与「世界式」
englishName: Narzissenkreuz Questline
category: quests
region: 枫丹
era: 现世（深度串联四百年前水仙十字院秘史）
status: 已完结
aliases:
  - 水仙的安
  - 古老的颜色
  - 未完成的喜剧
  - 藻海的寻踪
tags:
  - 枫丹
  - 世界任务
  - 雷内
  - 降临者
featured: true
summary: 枫丹篇幅最宏大、叙事结构最精巧的多线交叉世界任务群，由《水仙的安》《古老的颜色》《未完成的喜剧》三条支线最终汇流于终章《藻海的寻踪》。它以纯水精灵安的「勇者救公主」童话为表，剥开了四百年前水仙十字院四位孤儿分道扬镳、试图以「人为降临者」对抗原始胎海末日预言的悲壮史诗。
quote:
  text: 故事总有落幕的一天，但离开童话之后，我们依然可以一起去看外面的世界。
  source: 《藻海的寻踪》终章 · 安、西摩尔与玛丽安的告别
infobox:
  任务类型: 多线交汇史诗级世界任务群
  四部曲构成: 《水仙的安》+《古老的颜色》+《未完成的喜剧》→《藻海的寻踪》
  核心人物: [[雷内]]、雅各布、[[阿兰·吉约丹]]、[[安与玛丽安]]、[[西摩尔]]、[[卡特皮拉]]
  关键物品: [[水仙十字圣剑]]
  世界观核心: 首次从理论层面定义[[降临者]]；揭示枫丹四百年前对抗[[原始胎海]]预言的另一条路线
references:
  - label: 中文原神Wiki - 水仙十字结社
    url: https://wiki.biligame.com/ys/%E6%B0%B4%E4%BB%99%E5%8D%81%E5%AD%97%E7%BB%93%E7%A4%BE
  - label: Genshin Impact Wiki - Narzissenkreuz Ordo
    url: https://genshin-impact.fandom.com/wiki/Narzissenkreuz_Ordo
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 三条支线的精巧汇流

《水仙的安与水仙十字结社》被公认为《原神》世界任务叙事设计的巅峰之作。它在枫丹广袤的水下与陆地铺开了三条看似独立、实则互为表里的线索：

1. **《水仙的安》**：纯水精灵「安」自称水仙十字冒险团成员，邀请[[旅行者]]帮助她拯救沉睡在秘境中的「公主玛丽安」。随着轮回般的冒险层层剥离，人们震惊地发现：安与冒险团的伙伴们，其实是水仙十字院前院长莉莉丝与玛丽安·吉约丹在惨剧发生时意识融合后、于孤寂梦境中诞生的纯水幻想。
2. **《古老的颜色》**：在厄里那斯体内的海沫村，旅行者结识了美露莘玛梅赫与失去主人的发条机械犬**西摩尔**，并遭遇了企图唤醒厄里那斯的神秘人雅各布——西摩尔正是四百年前阿兰为妹妹玛丽安打造的贴身护卫。
3. **《未完成的喜剧》**：在梅洛彼得堡，旅行者协助拥有人类智慧的丘丘人**卡特皮拉**救出小女孩兰诺赫。而卡特皮拉的真实身份，竟是四百年前[[雷内]]为了挽救垂死学徒卡特而用深渊秘术制造的失败实验体。

## 终章《藻海的寻踪》与四百年和解

三条线索最终在终章《藻海的寻踪》中汇聚于「水仙十字结社」与伊黎耶的格式塔高塔。旅行者与安、西摩尔、卡特皮拉携手重铸了[[水仙十字圣剑]]，直面已化作「纳齐森十字」的[[雷内]]。

在击败纳齐森十字后，旅行者向这位固执了四百年的天才宣告：枫丹的[[原始胎海]]预言已经被[[芙宁娜]]与[[那维莱特]]化解，世界不需要靠溶解人类来拯救。雷内终于释怀消散；而秘境中沉睡四百年的玛丽安也终于走出了童话的囚笼，与安和西摩尔一同踏上了游历真正提瓦特大陆的旅程。
`,_S=`---
id: sacred-sakura-cleansing
title: 神樱大祓
subtitle: 稻妻鸣神岛大型世界任务 · 跨越五百年的污秽净化与狐面告别
englishName: Sacred Sakura Cleansing Ritual
category: quests
region: 稻妻
era: 现世（回溯五百年前坎瑞亚灾变）
status: 已完结
aliases:
  - 影向祓行
  - 绀田事话
tags:
  - 稻妻
  - 世界任务
  - 花散里
  - 狐斋宫
featured: false
summary: 稻妻最具代表性的大型世界任务线。旅行者在戴着狐狸面具的神秘巫女「花散里」的指引下，走遍鸣神岛各处古结界，最终深入影向山底部的神樱树根脉，净化了五百年前坎瑞亚灾变遗留的深渊污秽，并送别了身为狐斋宫执念残影的花散里。
quote:
  text: 待到樱花再度盛开时，这片土地便不再有漆黑的阴霾。
  source: 《神樱大祓》剧情总结
infobox:
  任务类型: 大型连环世界任务
  核心人物: [[花散里]]、[[旅行者]]、狐斋宫（追忆）、五百藏
  主要舞台: 绀田村、荒废神社、镇守之森、荒海、影向山底部裂隙
  历史背景: 五百年前[[坎瑞亚]]灾变波及稻妻，雷电真种下神樱树、狐斋宫被漆黑吞噬
  关键遗物: 花散里的狐狸面具
references:
  - label: 中文原神Wiki - 神樱大祓
    url: https://wiki.biligame.com/ys/%E7%A5%9E%E6%A8%B1%E5%A4%A7%E7%A5%93
  - label: Genshin Impact Wiki - Sacred Sakura Cleansing Ritual
    url: https://genshin-impact.fandom.com/wiki/Sacred_Sakura_Cleansing_Ritual
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 剧情脉络与五百年前的伏笔

《神樱大祓》是许多玩家首次深刻感受到《原神》世界任务叙事深度的里程碑篇章。任务始于鸣神岛绀田村外的天狐雕像——戴着狐狸面具的巫女[[花散里]]委托[[旅行者]]重启中断已久的「神樱大祓」，以清除神樱树根脉中不断淤积的漆黑「瘴晦瘤」。

在破除绀田村井底、镇守之森（说服五百藏）、荒海废墟、神里屋敷海滩与影向山五处结界的过程中，旅行者逐渐拼凑出稻妻五百年前的惨痛历史：
- [[坎瑞亚]]灾变降临时，深渊魔物袭击稻妻，[[雷电影]]的挚友、白辰大狐**狐斋宫**为了守护鸣神岛而被漆黑吞噬；
- 雷电真借助[[天理与四影|时之执政·伊斯塔露]]之力种下的**神樱树**，数百年来一直在地底默默吸纳、过滤着全岛的深渊污秽；
- 每隔六十年，便需由巫女主持大祓仪式，将根脉中凝结的污秽彻底祓除。

## 终章：影向祓行与虚妄之思念

当旅行者深入影向山底部、击败巨大的「瘴晦瘤」后，[[花散里]]终于道出了自己隐藏一路的秘密——**她并非生人，而是狐斋宫消逝前对这片土地的眷恋与记忆，附着在神樱污秽上诞生的奇异投影**。

污秽既已净化，花散里也迎来了必然的消散。她微笑着摘下狐狸面具交予旅行者，请旅行者替自己继续见证未来美丽的稻妻。这场没有配音、却静谧而震撼的告别，成为了提瓦特世界任务史上的经典名场面。
`;function Of(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var Fl=Of();function ay(u){Fl=u}var ss={exec:()=>null};function xe(u,a=""){let i=typeof u=="string"?u:u.source;const c={replace:(o,f)=>{let h=typeof f=="string"?f:f.source;return h=h.replace(Et.caret,"$1"),i=i.replace(o,h),c},getRegex:()=>new RegExp(i,a)};return c}var Et={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:u=>new RegExp(`^( {0,3}${u})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}#`),htmlBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}<(?:[a-z].*>|!--)`,"i")},kS=/^(?:[ \t]*(?:\n|$))+/,wS=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,TS=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,hs=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,xS=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,zf=/(?:[*+-]|\d{1,9}[.)])/,iy=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,sy=xe(iy).replace(/bull/g,zf).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),AS=xe(iy).replace(/bull/g,zf).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Cf=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,OS=/^[^\n]+/,jf=/(?!\s*\])(?:\\.|[^\[\]\\])+/,zS=xe(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",jf).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),CS=xe(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,zf).getRegex(),oc="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Mf=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,jS=xe("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Mf).replace("tag",oc).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),uy=xe(Cf).replace("hr",hs).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",oc).getRegex(),MS=xe(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",uy).getRegex(),Rf={blockquote:MS,code:wS,def:zS,fences:TS,heading:xS,hr:hs,html:jS,lheading:sy,list:CS,newline:kS,paragraph:uy,table:ss,text:OS},Dp=xe("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",hs).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",oc).getRegex(),RS={...Rf,lheading:AS,table:Dp,paragraph:xe(Cf).replace("hr",hs).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Dp).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",oc).getRegex()},BS={...Rf,html:xe(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Mf).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:ss,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:xe(Cf).replace("hr",hs).replace("heading",` *#{1,6} *[^
]`).replace("lheading",sy).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},DS=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,qS=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,cy=/^( {2,}|\\)\n(?!\s*$)/,LS=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,fc=/[\p{P}\p{S}]/u,Bf=/[\s\p{P}\p{S}]/u,ry=/[^\s\p{P}\p{S}]/u,US=xe(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Bf).getRegex(),oy=/(?!~)[\p{P}\p{S}]/u,HS=/(?!~)[\s\p{P}\p{S}]/u,GS=/(?:[^\s\p{P}\p{S}]|~)/u,YS=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,fy=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,KS=xe(fy,"u").replace(/punct/g,fc).getRegex(),VS=xe(fy,"u").replace(/punct/g,oy).getRegex(),hy="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",QS=xe(hy,"gu").replace(/notPunctSpace/g,ry).replace(/punctSpace/g,Bf).replace(/punct/g,fc).getRegex(),$S=xe(hy,"gu").replace(/notPunctSpace/g,GS).replace(/punctSpace/g,HS).replace(/punct/g,oy).getRegex(),XS=xe("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,ry).replace(/punctSpace/g,Bf).replace(/punct/g,fc).getRegex(),ZS=xe(/\\(punct)/,"gu").replace(/punct/g,fc).getRegex(),JS=xe(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),IS=xe(Mf).replace("(?:-->|$)","-->").getRegex(),WS=xe("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",IS).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),ac=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,FS=xe(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",ac).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),dy=xe(/^!?\[(label)\]\[(ref)\]/).replace("label",ac).replace("ref",jf).getRegex(),my=xe(/^!?\[(ref)\](?:\[\])?/).replace("ref",jf).getRegex(),PS=xe("reflink|nolink(?!\\()","g").replace("reflink",dy).replace("nolink",my).getRegex(),Df={_backpedal:ss,anyPunctuation:ZS,autolink:JS,blockSkip:YS,br:cy,code:qS,del:ss,emStrongLDelim:KS,emStrongRDelimAst:QS,emStrongRDelimUnd:XS,escape:DS,link:FS,nolink:my,punctuation:US,reflink:dy,reflinkSearch:PS,tag:WS,text:LS,url:ss},e2={...Df,link:xe(/^!?\[(label)\]\((.*?)\)/).replace("label",ac).getRegex(),reflink:xe(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",ac).getRegex()},vf={...Df,emStrongRDelimAst:$S,emStrongLDelim:VS,url:xe(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},t2={...vf,br:xe(cy).replace("{2,}","*").getRegex(),text:xe(vf.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Zu={normal:Rf,gfm:RS,pedantic:BS},es={normal:Df,gfm:vf,breaks:t2,pedantic:e2},n2={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},qp=u=>n2[u];function En(u,a){if(a){if(Et.escapeTest.test(u))return u.replace(Et.escapeReplace,qp)}else if(Et.escapeTestNoEncode.test(u))return u.replace(Et.escapeReplaceNoEncode,qp);return u}function Lp(u){try{u=encodeURI(u).replace(Et.percentDecode,"%")}catch{return null}return u}function Up(u,a){var f;const i=u.replace(Et.findPipe,(h,m,y)=>{let g=!1,S=m;for(;--S>=0&&y[S]==="\\";)g=!g;return g?"|":" |"}),c=i.split(Et.splitPipe);let o=0;if(c[0].trim()||c.shift(),c.length>0&&!((f=c.at(-1))!=null&&f.trim())&&c.pop(),a)if(c.length>a)c.splice(a);else for(;c.length<a;)c.push("");for(;o<c.length;o++)c[o]=c[o].trim().replace(Et.slashPipe,"|");return c}function ts(u,a,i){const c=u.length;if(c===0)return"";let o=0;for(;o<c&&u.charAt(c-o-1)===a;)o++;return u.slice(0,c-o)}function l2(u,a){if(u.indexOf(a[1])===-1)return-1;let i=0;for(let c=0;c<u.length;c++)if(u[c]==="\\")c++;else if(u[c]===a[0])i++;else if(u[c]===a[1]&&(i--,i<0))return c;return i>0?-2:-1}function Hp(u,a,i,c,o){const f=a.href,h=a.title||null,m=u[1].replace(o.other.outputLinkReplace,"$1");c.state.inLink=!0;const y={type:u[0].charAt(0)==="!"?"image":"link",raw:i,href:f,title:h,text:m,tokens:c.inlineTokens(m)};return c.state.inLink=!1,y}function a2(u,a,i){const c=u.match(i.other.indentCodeCompensation);if(c===null)return a;const o=c[1];return a.split(`
`).map(f=>{const h=f.match(i.other.beginningSpace);if(h===null)return f;const[m]=h;return m.length>=o.length?f.slice(o.length):f}).join(`
`)}var ic=class{constructor(u){Be(this,"options");Be(this,"rules");Be(this,"lexer");this.options=u||Fl}space(u){const a=this.rules.block.newline.exec(u);if(a&&a[0].length>0)return{type:"space",raw:a[0]}}code(u){const a=this.rules.block.code.exec(u);if(a){const i=a[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:a[0],codeBlockStyle:"indented",text:this.options.pedantic?i:ts(i,`
`)}}}fences(u){const a=this.rules.block.fences.exec(u);if(a){const i=a[0],c=a2(i,a[3]||"",this.rules);return{type:"code",raw:i,lang:a[2]?a[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):a[2],text:c}}}heading(u){const a=this.rules.block.heading.exec(u);if(a){let i=a[2].trim();if(this.rules.other.endingHash.test(i)){const c=ts(i,"#");(this.options.pedantic||!c||this.rules.other.endingSpaceChar.test(c))&&(i=c.trim())}return{type:"heading",raw:a[0],depth:a[1].length,text:i,tokens:this.lexer.inline(i)}}}hr(u){const a=this.rules.block.hr.exec(u);if(a)return{type:"hr",raw:ts(a[0],`
`)}}blockquote(u){const a=this.rules.block.blockquote.exec(u);if(a){let i=ts(a[0],`
`).split(`
`),c="",o="";const f=[];for(;i.length>0;){let h=!1;const m=[];let y;for(y=0;y<i.length;y++)if(this.rules.other.blockquoteStart.test(i[y]))m.push(i[y]),h=!0;else if(!h)m.push(i[y]);else break;i=i.slice(y);const g=m.join(`
`),S=g.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");c=c?`${c}
${g}`:g,o=o?`${o}
${S}`:S;const v=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(S,f,!0),this.lexer.state.top=v,i.length===0)break;const E=f.at(-1);if((E==null?void 0:E.type)==="code")break;if((E==null?void 0:E.type)==="blockquote"){const _=E,M=_.raw+`
`+i.join(`
`),O=this.blockquote(M);f[f.length-1]=O,c=c.substring(0,c.length-_.raw.length)+O.raw,o=o.substring(0,o.length-_.text.length)+O.text;break}else if((E==null?void 0:E.type)==="list"){const _=E,M=_.raw+`
`+i.join(`
`),O=this.list(M);f[f.length-1]=O,c=c.substring(0,c.length-E.raw.length)+O.raw,o=o.substring(0,o.length-_.raw.length)+O.raw,i=M.substring(f.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:c,tokens:f,text:o}}}list(u){let a=this.rules.block.list.exec(u);if(a){let i=a[1].trim();const c=i.length>1,o={type:"list",raw:"",ordered:c,start:c?+i.slice(0,-1):"",loose:!1,items:[]};i=c?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=c?i:"[*+-]");const f=this.rules.other.listItemRegex(i);let h=!1;for(;u;){let y=!1,g="",S="";if(!(a=f.exec(u))||this.rules.block.hr.test(u))break;g=a[0],u=u.substring(g.length);let v=a[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,L=>" ".repeat(3*L.length)),E=u.split(`
`,1)[0],_=!v.trim(),M=0;if(this.options.pedantic?(M=2,S=v.trimStart()):_?M=a[1].length+1:(M=a[2].search(this.rules.other.nonSpaceChar),M=M>4?1:M,S=v.slice(M),M+=a[1].length),_&&this.rules.other.blankLine.test(E)&&(g+=E+`
`,u=u.substring(E.length+1),y=!0),!y){const L=this.rules.other.nextBulletRegex(M),K=this.rules.other.hrRegex(M),U=this.rules.other.fencesBeginRegex(M),Y=this.rules.other.headingBeginRegex(M),$=this.rules.other.htmlBeginRegex(M);for(;u;){const X=u.split(`
`,1)[0];let H;if(E=X,this.options.pedantic?(E=E.replace(this.rules.other.listReplaceNesting,"  "),H=E):H=E.replace(this.rules.other.tabCharGlobal,"    "),U.test(E)||Y.test(E)||$.test(E)||L.test(E)||K.test(E))break;if(H.search(this.rules.other.nonSpaceChar)>=M||!E.trim())S+=`
`+H.slice(M);else{if(_||v.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||U.test(v)||Y.test(v)||K.test(v))break;S+=`
`+E}!_&&!E.trim()&&(_=!0),g+=X+`
`,u=u.substring(X.length+1),v=H.slice(M)}}o.loose||(h?o.loose=!0:this.rules.other.doubleBlankLine.test(g)&&(h=!0));let O=null,R;this.options.gfm&&(O=this.rules.other.listIsTask.exec(S),O&&(R=O[0]!=="[ ] ",S=S.replace(this.rules.other.listReplaceTask,""))),o.items.push({type:"list_item",raw:g,task:!!O,checked:R,loose:!1,text:S,tokens:[]}),o.raw+=g}const m=o.items.at(-1);if(m)m.raw=m.raw.trimEnd(),m.text=m.text.trimEnd();else return;o.raw=o.raw.trimEnd();for(let y=0;y<o.items.length;y++)if(this.lexer.state.top=!1,o.items[y].tokens=this.lexer.blockTokens(o.items[y].text,[]),!o.loose){const g=o.items[y].tokens.filter(v=>v.type==="space"),S=g.length>0&&g.some(v=>this.rules.other.anyLine.test(v.raw));o.loose=S}if(o.loose)for(let y=0;y<o.items.length;y++)o.items[y].loose=!0;return o}}html(u){const a=this.rules.block.html.exec(u);if(a)return{type:"html",block:!0,raw:a[0],pre:a[1]==="pre"||a[1]==="script"||a[1]==="style",text:a[0]}}def(u){const a=this.rules.block.def.exec(u);if(a){const i=a[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),c=a[2]?a[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",o=a[3]?a[3].substring(1,a[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):a[3];return{type:"def",tag:i,raw:a[0],href:c,title:o}}}table(u){var h;const a=this.rules.block.table.exec(u);if(!a||!this.rules.other.tableDelimiter.test(a[2]))return;const i=Up(a[1]),c=a[2].replace(this.rules.other.tableAlignChars,"").split("|"),o=(h=a[3])!=null&&h.trim()?a[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],f={type:"table",raw:a[0],header:[],align:[],rows:[]};if(i.length===c.length){for(const m of c)this.rules.other.tableAlignRight.test(m)?f.align.push("right"):this.rules.other.tableAlignCenter.test(m)?f.align.push("center"):this.rules.other.tableAlignLeft.test(m)?f.align.push("left"):f.align.push(null);for(let m=0;m<i.length;m++)f.header.push({text:i[m],tokens:this.lexer.inline(i[m]),header:!0,align:f.align[m]});for(const m of o)f.rows.push(Up(m,f.header.length).map((y,g)=>({text:y,tokens:this.lexer.inline(y),header:!1,align:f.align[g]})));return f}}lheading(u){const a=this.rules.block.lheading.exec(u);if(a)return{type:"heading",raw:a[0],depth:a[2].charAt(0)==="="?1:2,text:a[1],tokens:this.lexer.inline(a[1])}}paragraph(u){const a=this.rules.block.paragraph.exec(u);if(a){const i=a[1].charAt(a[1].length-1)===`
`?a[1].slice(0,-1):a[1];return{type:"paragraph",raw:a[0],text:i,tokens:this.lexer.inline(i)}}}text(u){const a=this.rules.block.text.exec(u);if(a)return{type:"text",raw:a[0],text:a[0],tokens:this.lexer.inline(a[0])}}escape(u){const a=this.rules.inline.escape.exec(u);if(a)return{type:"escape",raw:a[0],text:a[1]}}tag(u){const a=this.rules.inline.tag.exec(u);if(a)return!this.lexer.state.inLink&&this.rules.other.startATag.test(a[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(a[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(a[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(a[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:a[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:a[0]}}link(u){const a=this.rules.inline.link.exec(u);if(a){const i=a[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(i)){if(!this.rules.other.endAngleBracket.test(i))return;const f=ts(i.slice(0,-1),"\\");if((i.length-f.length)%2===0)return}else{const f=l2(a[2],"()");if(f===-2)return;if(f>-1){const m=(a[0].indexOf("!")===0?5:4)+a[1].length+f;a[2]=a[2].substring(0,f),a[0]=a[0].substring(0,m).trim(),a[3]=""}}let c=a[2],o="";if(this.options.pedantic){const f=this.rules.other.pedanticHrefTitle.exec(c);f&&(c=f[1],o=f[3])}else o=a[3]?a[3].slice(1,-1):"";return c=c.trim(),this.rules.other.startAngleBracket.test(c)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(i)?c=c.slice(1):c=c.slice(1,-1)),Hp(a,{href:c&&c.replace(this.rules.inline.anyPunctuation,"$1"),title:o&&o.replace(this.rules.inline.anyPunctuation,"$1")},a[0],this.lexer,this.rules)}}reflink(u,a){let i;if((i=this.rules.inline.reflink.exec(u))||(i=this.rules.inline.nolink.exec(u))){const c=(i[2]||i[1]).replace(this.rules.other.multipleSpaceGlobal," "),o=a[c.toLowerCase()];if(!o){const f=i[0].charAt(0);return{type:"text",raw:f,text:f}}return Hp(i,o,i[0],this.lexer,this.rules)}}emStrong(u,a,i=""){let c=this.rules.inline.emStrongLDelim.exec(u);if(!c||c[3]&&i.match(this.rules.other.unicodeAlphaNumeric))return;if(!(c[1]||c[2]||"")||!i||this.rules.inline.punctuation.exec(i)){const f=[...c[0]].length-1;let h,m,y=f,g=0;const S=c[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(S.lastIndex=0,a=a.slice(-1*u.length+f);(c=S.exec(a))!=null;){if(h=c[1]||c[2]||c[3]||c[4]||c[5]||c[6],!h)continue;if(m=[...h].length,c[3]||c[4]){y+=m;continue}else if((c[5]||c[6])&&f%3&&!((f+m)%3)){g+=m;continue}if(y-=m,y>0)continue;m=Math.min(m,m+y+g);const v=[...c[0]][0].length,E=u.slice(0,f+c.index+v+m);if(Math.min(f,m)%2){const M=E.slice(1,-1);return{type:"em",raw:E,text:M,tokens:this.lexer.inlineTokens(M)}}const _=E.slice(2,-2);return{type:"strong",raw:E,text:_,tokens:this.lexer.inlineTokens(_)}}}}codespan(u){const a=this.rules.inline.code.exec(u);if(a){let i=a[2].replace(this.rules.other.newLineCharGlobal," ");const c=this.rules.other.nonSpaceChar.test(i),o=this.rules.other.startingSpaceChar.test(i)&&this.rules.other.endingSpaceChar.test(i);return c&&o&&(i=i.substring(1,i.length-1)),{type:"codespan",raw:a[0],text:i}}}br(u){const a=this.rules.inline.br.exec(u);if(a)return{type:"br",raw:a[0]}}del(u){const a=this.rules.inline.del.exec(u);if(a)return{type:"del",raw:a[0],text:a[2],tokens:this.lexer.inlineTokens(a[2])}}autolink(u){const a=this.rules.inline.autolink.exec(u);if(a){let i,c;return a[2]==="@"?(i=a[1],c="mailto:"+i):(i=a[1],c=i),{type:"link",raw:a[0],text:i,href:c,tokens:[{type:"text",raw:i,text:i}]}}}url(u){var i;let a;if(a=this.rules.inline.url.exec(u)){let c,o;if(a[2]==="@")c=a[0],o="mailto:"+c;else{let f;do f=a[0],a[0]=((i=this.rules.inline._backpedal.exec(a[0]))==null?void 0:i[0])??"";while(f!==a[0]);c=a[0],a[1]==="www."?o="http://"+a[0]:o=a[0]}return{type:"link",raw:a[0],text:c,href:o,tokens:[{type:"text",raw:c,text:c}]}}}inlineText(u){const a=this.rules.inline.text.exec(u);if(a){const i=this.lexer.state.inRawBlock;return{type:"text",raw:a[0],text:a[0],escaped:i}}}},Hn=class Sf{constructor(a){Be(this,"tokens");Be(this,"options");Be(this,"state");Be(this,"tokenizer");Be(this,"inlineQueue");this.tokens=[],this.tokens.links=Object.create(null),this.options=a||Fl,this.options.tokenizer=this.options.tokenizer||new ic,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const i={other:Et,block:Zu.normal,inline:es.normal};this.options.pedantic?(i.block=Zu.pedantic,i.inline=es.pedantic):this.options.gfm&&(i.block=Zu.gfm,this.options.breaks?i.inline=es.breaks:i.inline=es.gfm),this.tokenizer.rules=i}static get rules(){return{block:Zu,inline:es}}static lex(a,i){return new Sf(i).lex(a)}static lexInline(a,i){return new Sf(i).inlineTokens(a)}lex(a){a=a.replace(Et.carriageReturn,`
`),this.blockTokens(a,this.tokens);for(let i=0;i<this.inlineQueue.length;i++){const c=this.inlineQueue[i];this.inlineTokens(c.src,c.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(a,i=[],c=!1){var o,f,h;for(this.options.pedantic&&(a=a.replace(Et.tabCharGlobal,"    ").replace(Et.spaceLine,""));a;){let m;if((f=(o=this.options.extensions)==null?void 0:o.block)!=null&&f.some(g=>(m=g.call({lexer:this},a,i))?(a=a.substring(m.raw.length),i.push(m),!0):!1))continue;if(m=this.tokenizer.space(a)){a=a.substring(m.raw.length);const g=i.at(-1);m.raw.length===1&&g!==void 0?g.raw+=`
`:i.push(m);continue}if(m=this.tokenizer.code(a)){a=a.substring(m.raw.length);const g=i.at(-1);(g==null?void 0:g.type)==="paragraph"||(g==null?void 0:g.type)==="text"?(g.raw+=`
`+m.raw,g.text+=`
`+m.text,this.inlineQueue.at(-1).src=g.text):i.push(m);continue}if(m=this.tokenizer.fences(a)){a=a.substring(m.raw.length),i.push(m);continue}if(m=this.tokenizer.heading(a)){a=a.substring(m.raw.length),i.push(m);continue}if(m=this.tokenizer.hr(a)){a=a.substring(m.raw.length),i.push(m);continue}if(m=this.tokenizer.blockquote(a)){a=a.substring(m.raw.length),i.push(m);continue}if(m=this.tokenizer.list(a)){a=a.substring(m.raw.length),i.push(m);continue}if(m=this.tokenizer.html(a)){a=a.substring(m.raw.length),i.push(m);continue}if(m=this.tokenizer.def(a)){a=a.substring(m.raw.length);const g=i.at(-1);(g==null?void 0:g.type)==="paragraph"||(g==null?void 0:g.type)==="text"?(g.raw+=`
`+m.raw,g.text+=`
`+m.raw,this.inlineQueue.at(-1).src=g.text):this.tokens.links[m.tag]||(this.tokens.links[m.tag]={href:m.href,title:m.title});continue}if(m=this.tokenizer.table(a)){a=a.substring(m.raw.length),i.push(m);continue}if(m=this.tokenizer.lheading(a)){a=a.substring(m.raw.length),i.push(m);continue}let y=a;if((h=this.options.extensions)!=null&&h.startBlock){let g=1/0;const S=a.slice(1);let v;this.options.extensions.startBlock.forEach(E=>{v=E.call({lexer:this},S),typeof v=="number"&&v>=0&&(g=Math.min(g,v))}),g<1/0&&g>=0&&(y=a.substring(0,g+1))}if(this.state.top&&(m=this.tokenizer.paragraph(y))){const g=i.at(-1);c&&(g==null?void 0:g.type)==="paragraph"?(g.raw+=`
`+m.raw,g.text+=`
`+m.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=g.text):i.push(m),c=y.length!==a.length,a=a.substring(m.raw.length);continue}if(m=this.tokenizer.text(a)){a=a.substring(m.raw.length);const g=i.at(-1);(g==null?void 0:g.type)==="text"?(g.raw+=`
`+m.raw,g.text+=`
`+m.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=g.text):i.push(m);continue}if(a){const g="Infinite loop on byte: "+a.charCodeAt(0);if(this.options.silent){console.error(g);break}else throw new Error(g)}}return this.state.top=!0,i}inline(a,i=[]){return this.inlineQueue.push({src:a,tokens:i}),i}inlineTokens(a,i=[]){var m,y,g;let c=a,o=null;if(this.tokens.links){const S=Object.keys(this.tokens.links);if(S.length>0)for(;(o=this.tokenizer.rules.inline.reflinkSearch.exec(c))!=null;)S.includes(o[0].slice(o[0].lastIndexOf("[")+1,-1))&&(c=c.slice(0,o.index)+"["+"a".repeat(o[0].length-2)+"]"+c.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(o=this.tokenizer.rules.inline.anyPunctuation.exec(c))!=null;)c=c.slice(0,o.index)+"++"+c.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(o=this.tokenizer.rules.inline.blockSkip.exec(c))!=null;)c=c.slice(0,o.index)+"["+"a".repeat(o[0].length-2)+"]"+c.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let f=!1,h="";for(;a;){f||(h=""),f=!1;let S;if((y=(m=this.options.extensions)==null?void 0:m.inline)!=null&&y.some(E=>(S=E.call({lexer:this},a,i))?(a=a.substring(S.raw.length),i.push(S),!0):!1))continue;if(S=this.tokenizer.escape(a)){a=a.substring(S.raw.length),i.push(S);continue}if(S=this.tokenizer.tag(a)){a=a.substring(S.raw.length),i.push(S);continue}if(S=this.tokenizer.link(a)){a=a.substring(S.raw.length),i.push(S);continue}if(S=this.tokenizer.reflink(a,this.tokens.links)){a=a.substring(S.raw.length);const E=i.at(-1);S.type==="text"&&(E==null?void 0:E.type)==="text"?(E.raw+=S.raw,E.text+=S.text):i.push(S);continue}if(S=this.tokenizer.emStrong(a,c,h)){a=a.substring(S.raw.length),i.push(S);continue}if(S=this.tokenizer.codespan(a)){a=a.substring(S.raw.length),i.push(S);continue}if(S=this.tokenizer.br(a)){a=a.substring(S.raw.length),i.push(S);continue}if(S=this.tokenizer.del(a)){a=a.substring(S.raw.length),i.push(S);continue}if(S=this.tokenizer.autolink(a)){a=a.substring(S.raw.length),i.push(S);continue}if(!this.state.inLink&&(S=this.tokenizer.url(a))){a=a.substring(S.raw.length),i.push(S);continue}let v=a;if((g=this.options.extensions)!=null&&g.startInline){let E=1/0;const _=a.slice(1);let M;this.options.extensions.startInline.forEach(O=>{M=O.call({lexer:this},_),typeof M=="number"&&M>=0&&(E=Math.min(E,M))}),E<1/0&&E>=0&&(v=a.substring(0,E+1))}if(S=this.tokenizer.inlineText(v)){a=a.substring(S.raw.length),S.raw.slice(-1)!=="_"&&(h=S.raw.slice(-1)),f=!0;const E=i.at(-1);(E==null?void 0:E.type)==="text"?(E.raw+=S.raw,E.text+=S.text):i.push(S);continue}if(a){const E="Infinite loop on byte: "+a.charCodeAt(0);if(this.options.silent){console.error(E);break}else throw new Error(E)}}return i}},sc=class{constructor(u){Be(this,"options");Be(this,"parser");this.options=u||Fl}space(u){return""}code({text:u,lang:a,escaped:i}){var f;const c=(f=(a||"").match(Et.notSpaceStart))==null?void 0:f[0],o=u.replace(Et.endingNewline,"")+`
`;return c?'<pre><code class="language-'+En(c)+'">'+(i?o:En(o,!0))+`</code></pre>
`:"<pre><code>"+(i?o:En(o,!0))+`</code></pre>
`}blockquote({tokens:u}){return`<blockquote>
${this.parser.parse(u)}</blockquote>
`}html({text:u}){return u}heading({tokens:u,depth:a}){return`<h${a}>${this.parser.parseInline(u)}</h${a}>
`}hr(u){return`<hr>
`}list(u){const a=u.ordered,i=u.start;let c="";for(let h=0;h<u.items.length;h++){const m=u.items[h];c+=this.listitem(m)}const o=a?"ol":"ul",f=a&&i!==1?' start="'+i+'"':"";return"<"+o+f+`>
`+c+"</"+o+`>
`}listitem(u){var i;let a="";if(u.task){const c=this.checkbox({checked:!!u.checked});u.loose?((i=u.tokens[0])==null?void 0:i.type)==="paragraph"?(u.tokens[0].text=c+" "+u.tokens[0].text,u.tokens[0].tokens&&u.tokens[0].tokens.length>0&&u.tokens[0].tokens[0].type==="text"&&(u.tokens[0].tokens[0].text=c+" "+En(u.tokens[0].tokens[0].text),u.tokens[0].tokens[0].escaped=!0)):u.tokens.unshift({type:"text",raw:c+" ",text:c+" ",escaped:!0}):a+=c+" "}return a+=this.parser.parse(u.tokens,!!u.loose),`<li>${a}</li>
`}checkbox({checked:u}){return"<input "+(u?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:u}){return`<p>${this.parser.parseInline(u)}</p>
`}table(u){let a="",i="";for(let o=0;o<u.header.length;o++)i+=this.tablecell(u.header[o]);a+=this.tablerow({text:i});let c="";for(let o=0;o<u.rows.length;o++){const f=u.rows[o];i="";for(let h=0;h<f.length;h++)i+=this.tablecell(f[h]);c+=this.tablerow({text:i})}return c&&(c=`<tbody>${c}</tbody>`),`<table>
<thead>
`+a+`</thead>
`+c+`</table>
`}tablerow({text:u}){return`<tr>
${u}</tr>
`}tablecell(u){const a=this.parser.parseInline(u.tokens),i=u.header?"th":"td";return(u.align?`<${i} align="${u.align}">`:`<${i}>`)+a+`</${i}>
`}strong({tokens:u}){return`<strong>${this.parser.parseInline(u)}</strong>`}em({tokens:u}){return`<em>${this.parser.parseInline(u)}</em>`}codespan({text:u}){return`<code>${En(u,!0)}</code>`}br(u){return"<br>"}del({tokens:u}){return`<del>${this.parser.parseInline(u)}</del>`}link({href:u,title:a,tokens:i}){const c=this.parser.parseInline(i),o=Lp(u);if(o===null)return c;u=o;let f='<a href="'+u+'"';return a&&(f+=' title="'+En(a)+'"'),f+=">"+c+"</a>",f}image({href:u,title:a,text:i,tokens:c}){c&&(i=this.parser.parseInline(c,this.parser.textRenderer));const o=Lp(u);if(o===null)return En(i);u=o;let f=`<img src="${u}" alt="${i}"`;return a&&(f+=` title="${En(a)}"`),f+=">",f}text(u){return"tokens"in u&&u.tokens?this.parser.parseInline(u.tokens):"escaped"in u&&u.escaped?u.text:En(u.text)}},qf=class{strong({text:u}){return u}em({text:u}){return u}codespan({text:u}){return u}del({text:u}){return u}html({text:u}){return u}text({text:u}){return u}link({text:u}){return""+u}image({text:u}){return""+u}br(){return""}},Gn=class Ef{constructor(a){Be(this,"options");Be(this,"renderer");Be(this,"textRenderer");this.options=a||Fl,this.options.renderer=this.options.renderer||new sc,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new qf}static parse(a,i){return new Ef(i).parse(a)}static parseInline(a,i){return new Ef(i).parseInline(a)}parse(a,i=!0){var o,f;let c="";for(let h=0;h<a.length;h++){const m=a[h];if((f=(o=this.options.extensions)==null?void 0:o.renderers)!=null&&f[m.type]){const g=m,S=this.options.extensions.renderers[g.type].call({parser:this},g);if(S!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(g.type)){c+=S||"";continue}}const y=m;switch(y.type){case"space":{c+=this.renderer.space(y);continue}case"hr":{c+=this.renderer.hr(y);continue}case"heading":{c+=this.renderer.heading(y);continue}case"code":{c+=this.renderer.code(y);continue}case"table":{c+=this.renderer.table(y);continue}case"blockquote":{c+=this.renderer.blockquote(y);continue}case"list":{c+=this.renderer.list(y);continue}case"html":{c+=this.renderer.html(y);continue}case"paragraph":{c+=this.renderer.paragraph(y);continue}case"text":{let g=y,S=this.renderer.text(g);for(;h+1<a.length&&a[h+1].type==="text";)g=a[++h],S+=`
`+this.renderer.text(g);i?c+=this.renderer.paragraph({type:"paragraph",raw:S,text:S,tokens:[{type:"text",raw:S,text:S,escaped:!0}]}):c+=S;continue}default:{const g='Token with "'+y.type+'" type was not found.';if(this.options.silent)return console.error(g),"";throw new Error(g)}}}return c}parseInline(a,i=this.renderer){var o,f;let c="";for(let h=0;h<a.length;h++){const m=a[h];if((f=(o=this.options.extensions)==null?void 0:o.renderers)!=null&&f[m.type]){const g=this.options.extensions.renderers[m.type].call({parser:this},m);if(g!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(m.type)){c+=g||"";continue}}const y=m;switch(y.type){case"escape":{c+=i.text(y);break}case"html":{c+=i.html(y);break}case"link":{c+=i.link(y);break}case"image":{c+=i.image(y);break}case"strong":{c+=i.strong(y);break}case"em":{c+=i.em(y);break}case"codespan":{c+=i.codespan(y);break}case"br":{c+=i.br(y);break}case"del":{c+=i.del(y);break}case"text":{c+=i.text(y);break}default:{const g='Token with "'+y.type+'" type was not found.';if(this.options.silent)return console.error(g),"";throw new Error(g)}}}return c}},bf,ec=(bf=class{constructor(u){Be(this,"options");Be(this,"block");this.options=u||Fl}preprocess(u){return u}postprocess(u){return u}processAllTokens(u){return u}provideLexer(){return this.block?Hn.lex:Hn.lexInline}provideParser(){return this.block?Gn.parse:Gn.parseInline}},Be(bf,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens"])),bf),i2=class{constructor(...u){Be(this,"defaults",Of());Be(this,"options",this.setOptions);Be(this,"parse",this.parseMarkdown(!0));Be(this,"parseInline",this.parseMarkdown(!1));Be(this,"Parser",Gn);Be(this,"Renderer",sc);Be(this,"TextRenderer",qf);Be(this,"Lexer",Hn);Be(this,"Tokenizer",ic);Be(this,"Hooks",ec);this.use(...u)}walkTokens(u,a){var c,o;let i=[];for(const f of u)switch(i=i.concat(a.call(this,f)),f.type){case"table":{const h=f;for(const m of h.header)i=i.concat(this.walkTokens(m.tokens,a));for(const m of h.rows)for(const y of m)i=i.concat(this.walkTokens(y.tokens,a));break}case"list":{const h=f;i=i.concat(this.walkTokens(h.items,a));break}default:{const h=f;(o=(c=this.defaults.extensions)==null?void 0:c.childTokens)!=null&&o[h.type]?this.defaults.extensions.childTokens[h.type].forEach(m=>{const y=h[m].flat(1/0);i=i.concat(this.walkTokens(y,a))}):h.tokens&&(i=i.concat(this.walkTokens(h.tokens,a)))}}return i}use(...u){const a=this.defaults.extensions||{renderers:{},childTokens:{}};return u.forEach(i=>{const c={...i};if(c.async=this.defaults.async||c.async||!1,i.extensions&&(i.extensions.forEach(o=>{if(!o.name)throw new Error("extension name required");if("renderer"in o){const f=a.renderers[o.name];f?a.renderers[o.name]=function(...h){let m=o.renderer.apply(this,h);return m===!1&&(m=f.apply(this,h)),m}:a.renderers[o.name]=o.renderer}if("tokenizer"in o){if(!o.level||o.level!=="block"&&o.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const f=a[o.level];f?f.unshift(o.tokenizer):a[o.level]=[o.tokenizer],o.start&&(o.level==="block"?a.startBlock?a.startBlock.push(o.start):a.startBlock=[o.start]:o.level==="inline"&&(a.startInline?a.startInline.push(o.start):a.startInline=[o.start]))}"childTokens"in o&&o.childTokens&&(a.childTokens[o.name]=o.childTokens)}),c.extensions=a),i.renderer){const o=this.defaults.renderer||new sc(this.defaults);for(const f in i.renderer){if(!(f in o))throw new Error(`renderer '${f}' does not exist`);if(["options","parser"].includes(f))continue;const h=f,m=i.renderer[h],y=o[h];o[h]=(...g)=>{let S=m.apply(o,g);return S===!1&&(S=y.apply(o,g)),S||""}}c.renderer=o}if(i.tokenizer){const o=this.defaults.tokenizer||new ic(this.defaults);for(const f in i.tokenizer){if(!(f in o))throw new Error(`tokenizer '${f}' does not exist`);if(["options","rules","lexer"].includes(f))continue;const h=f,m=i.tokenizer[h],y=o[h];o[h]=(...g)=>{let S=m.apply(o,g);return S===!1&&(S=y.apply(o,g)),S}}c.tokenizer=o}if(i.hooks){const o=this.defaults.hooks||new ec;for(const f in i.hooks){if(!(f in o))throw new Error(`hook '${f}' does not exist`);if(["options","block"].includes(f))continue;const h=f,m=i.hooks[h],y=o[h];ec.passThroughHooks.has(f)?o[h]=g=>{if(this.defaults.async)return Promise.resolve(m.call(o,g)).then(v=>y.call(o,v));const S=m.call(o,g);return y.call(o,S)}:o[h]=(...g)=>{let S=m.apply(o,g);return S===!1&&(S=y.apply(o,g)),S}}c.hooks=o}if(i.walkTokens){const o=this.defaults.walkTokens,f=i.walkTokens;c.walkTokens=function(h){let m=[];return m.push(f.call(this,h)),o&&(m=m.concat(o.call(this,h))),m}}this.defaults={...this.defaults,...c}}),this}setOptions(u){return this.defaults={...this.defaults,...u},this}lexer(u,a){return Hn.lex(u,a??this.defaults)}parser(u,a){return Gn.parse(u,a??this.defaults)}parseMarkdown(u){return(i,c)=>{const o={...c},f={...this.defaults,...o},h=this.onError(!!f.silent,!!f.async);if(this.defaults.async===!0&&o.async===!1)return h(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof i>"u"||i===null)return h(new Error("marked(): input parameter is undefined or null"));if(typeof i!="string")return h(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(i)+", string expected"));f.hooks&&(f.hooks.options=f,f.hooks.block=u);const m=f.hooks?f.hooks.provideLexer():u?Hn.lex:Hn.lexInline,y=f.hooks?f.hooks.provideParser():u?Gn.parse:Gn.parseInline;if(f.async)return Promise.resolve(f.hooks?f.hooks.preprocess(i):i).then(g=>m(g,f)).then(g=>f.hooks?f.hooks.processAllTokens(g):g).then(g=>f.walkTokens?Promise.all(this.walkTokens(g,f.walkTokens)).then(()=>g):g).then(g=>y(g,f)).then(g=>f.hooks?f.hooks.postprocess(g):g).catch(h);try{f.hooks&&(i=f.hooks.preprocess(i));let g=m(i,f);f.hooks&&(g=f.hooks.processAllTokens(g)),f.walkTokens&&this.walkTokens(g,f.walkTokens);let S=y(g,f);return f.hooks&&(S=f.hooks.postprocess(S)),S}catch(g){return h(g)}}}onError(u,a){return i=>{if(i.message+=`
Please report this to https://github.com/markedjs/marked.`,u){const c="<p>An error occurred:</p><pre>"+En(i.message+"",!0)+"</pre>";return a?Promise.resolve(c):c}if(a)return Promise.reject(i);throw i}}},Il=new i2;function Ne(u,a){return Il.parse(u,a)}Ne.options=Ne.setOptions=function(u){return Il.setOptions(u),Ne.defaults=Il.defaults,ay(Ne.defaults),Ne};Ne.getDefaults=Of;Ne.defaults=Fl;Ne.use=function(...u){return Il.use(...u),Ne.defaults=Il.defaults,ay(Ne.defaults),Ne};Ne.walkTokens=function(u,a){return Il.walkTokens(u,a)};Ne.parseInline=Il.parseInline;Ne.Parser=Gn;Ne.parser=Gn.parse;Ne.Renderer=sc;Ne.TextRenderer=qf;Ne.Lexer=Hn;Ne.lexer=Hn.lex;Ne.Tokenizer=ic;Ne.Hooks=ec;Ne.parse=Ne;Ne.options;Ne.setOptions;Ne.use;Ne.walkTokens;Ne.parseInline;Gn.parse;Hn.lex;const Lf=Symbol.for("yaml.alias"),Nf=Symbol.for("yaml.document"),Nl=Symbol.for("yaml.map"),gy=Symbol.for("yaml.pair"),Nn=Symbol.for("yaml.scalar"),Pa=Symbol.for("yaml.seq"),Wt=Symbol.for("yaml.node.type"),ei=u=>!!u&&typeof u=="object"&&u[Wt]===Lf,hc=u=>!!u&&typeof u=="object"&&u[Wt]===Nf,ds=u=>!!u&&typeof u=="object"&&u[Wt]===Nl,Je=u=>!!u&&typeof u=="object"&&u[Wt]===gy,Ue=u=>!!u&&typeof u=="object"&&u[Wt]===Nn,ms=u=>!!u&&typeof u=="object"&&u[Wt]===Pa;function Xe(u){if(u&&typeof u=="object")switch(u[Wt]){case Nl:case Pa:return!0}return!1}function Ze(u){if(u&&typeof u=="object")switch(u[Wt]){case Lf:case Nl:case Nn:case Pa:return!0}return!1}const py=u=>(Ue(u)||Xe(u))&&!!u.anchor,Xl=Symbol("break visit"),s2=Symbol("skip children"),us=Symbol("remove node");function ti(u,a){const i=u2(a);hc(u)?$a(null,u.contents,i,Object.freeze([u]))===us&&(u.contents=null):$a(null,u,i,Object.freeze([]))}ti.BREAK=Xl;ti.SKIP=s2;ti.REMOVE=us;function $a(u,a,i,c){const o=c2(u,a,i,c);if(Ze(o)||Je(o))return r2(u,c,o),$a(u,o,i,c);if(typeof o!="symbol"){if(Xe(a)){c=Object.freeze(c.concat(a));for(let f=0;f<a.items.length;++f){const h=$a(f,a.items[f],i,c);if(typeof h=="number")f=h-1;else{if(h===Xl)return Xl;h===us&&(a.items.splice(f,1),f-=1)}}}else if(Je(a)){c=Object.freeze(c.concat(a));const f=$a("key",a.key,i,c);if(f===Xl)return Xl;f===us&&(a.key=null);const h=$a("value",a.value,i,c);if(h===Xl)return Xl;h===us&&(a.value=null)}}return o}function u2(u){return typeof u=="object"&&(u.Collection||u.Node||u.Value)?Object.assign({Alias:u.Node,Map:u.Node,Scalar:u.Node,Seq:u.Node},u.Value&&{Map:u.Value,Scalar:u.Value,Seq:u.Value},u.Collection&&{Map:u.Collection,Seq:u.Collection},u):u}function c2(u,a,i,c){var o,f,h,m,y;if(typeof i=="function")return i(u,a,c);if(ds(a))return(o=i.Map)==null?void 0:o.call(i,u,a,c);if(ms(a))return(f=i.Seq)==null?void 0:f.call(i,u,a,c);if(Je(a))return(h=i.Pair)==null?void 0:h.call(i,u,a,c);if(Ue(a))return(m=i.Scalar)==null?void 0:m.call(i,u,a,c);if(ei(a))return(y=i.Alias)==null?void 0:y.call(i,u,a,c)}function r2(u,a,i){const c=a[a.length-1];if(Xe(c))c.items[u]=i;else if(Je(c))u==="key"?c.key=i:c.value=i;else if(hc(c))c.contents=i;else{const o=ei(c)?"alias":"scalar";throw new Error(`Cannot replace node with ${o} parent`)}}const o2={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},f2=u=>u.replace(/[!,[\]{}]/g,a=>o2[a]);class St{constructor(a,i){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},St.defaultYaml,a),this.tags=Object.assign({},St.defaultTags,i)}clone(){const a=new St(this.yaml,this.tags);return a.docStart=this.docStart,a}atDocument(){const a=new St(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:St.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},St.defaultTags);break}return a}add(a,i){this.atNextDocument&&(this.yaml={explicit:St.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},St.defaultTags),this.atNextDocument=!1);const c=a.trim().split(/[ \t]+/),o=c.shift();switch(o){case"%TAG":{if(c.length!==2&&(i(0,"%TAG directive should contain exactly two parts"),c.length<2))return!1;const[f,h]=c;return this.tags[f]=h,!0}case"%YAML":{if(this.yaml.explicit=!0,c.length!==1)return i(0,"%YAML directive should contain exactly one part"),!1;const[f]=c;if(f==="1.1"||f==="1.2")return this.yaml.version=f,!0;{const h=/^\d+\.\d+$/.test(f);return i(6,`Unsupported YAML version ${f}`,h),!1}}default:return i(0,`Unknown directive ${o}`,!0),!1}}tagName(a,i){if(a==="!")return"!";if(a[0]!=="!")return i(`Not a valid tag: ${a}`),null;if(a[1]==="<"){const h=a.slice(2,-1);return h==="!"||h==="!!"?(i(`Verbatim tags aren't resolved, so ${a} is invalid.`),null):(a[a.length-1]!==">"&&i("Verbatim tags must end with a >"),h)}const[,c,o]=a.match(/^(.*!)([^!]*)$/s);o||i(`The ${a} tag has no suffix`);const f=this.tags[c];if(f)try{return f+decodeURIComponent(o)}catch(h){return i(String(h)),null}return c==="!"?a:(i(`Could not resolve tag: ${a}`),null)}tagString(a){for(const[i,c]of Object.entries(this.tags))if(a.startsWith(c))return i+f2(a.substring(c.length));return a[0]==="!"?a:`!<${a}>`}toString(a){const i=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],c=Object.entries(this.tags);let o;if(a&&c.length>0&&Ze(a.contents)){const f={};ti(a.contents,(h,m)=>{Ze(m)&&m.tag&&(f[m.tag]=!0)}),o=Object.keys(f)}else o=[];for(const[f,h]of c)f==="!!"&&h==="tag:yaml.org,2002:"||(!a||o.some(m=>m.startsWith(h)))&&i.push(`%TAG ${f} ${h}`);return i.join(`
`)}}St.defaultYaml={explicit:!1,version:"1.2"};St.defaultTags={"!!":"tag:yaml.org,2002:"};function yy(u){if(/[\x00-\x19\s,[\]{}]/.test(u)){const i=`Anchor must not contain whitespace or control characters: ${JSON.stringify(u)}`;throw new Error(i)}return!0}function by(u){const a=new Set;return ti(u,{Value(i,c){c.anchor&&a.add(c.anchor)}}),a}function vy(u,a){for(let i=1;;++i){const c=`${u}${i}`;if(!a.has(c))return c}}function h2(u,a){const i=[],c=new Map;let o=null;return{onAnchor:f=>{i.push(f),o??(o=by(u));const h=vy(a,o);return o.add(h),h},setAnchors:()=>{for(const f of i){const h=c.get(f);if(typeof h=="object"&&h.anchor&&(Ue(h.node)||Xe(h.node)))h.node.anchor=h.anchor;else{const m=new Error("Failed to resolve repeated object (this should not happen)");throw m.source=f,m}}},sourceObjects:c}}function Xa(u,a,i,c){if(c&&typeof c=="object")if(Array.isArray(c))for(let o=0,f=c.length;o<f;++o){const h=c[o],m=Xa(u,c,String(o),h);m===void 0?delete c[o]:m!==h&&(c[o]=m)}else if(c instanceof Map)for(const o of Array.from(c.keys())){const f=c.get(o),h=Xa(u,c,o,f);h===void 0?c.delete(o):h!==f&&c.set(o,h)}else if(c instanceof Set)for(const o of Array.from(c)){const f=Xa(u,c,o,o);f===void 0?c.delete(o):f!==o&&(c.delete(o),c.add(f))}else for(const[o,f]of Object.entries(c)){const h=Xa(u,c,o,f);h===void 0?delete c[o]:h!==f&&(c[o]=h)}return u.call(a,i,c)}function It(u,a,i){if(Array.isArray(u))return u.map((c,o)=>It(c,String(o),i));if(u&&typeof u.toJSON=="function"){if(!i||!py(u))return u.toJSON(a,i);const c={aliasCount:0,count:1,res:void 0};i.anchors.set(u,c),i.onCreate=f=>{c.res=f,delete i.onCreate};const o=u.toJSON(a,i);return i.onCreate&&i.onCreate(o),o}return typeof u=="bigint"&&!(i!=null&&i.keep)?Number(u):u}class Uf{constructor(a){Object.defineProperty(this,Wt,{value:a})}clone(){const a=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(a.range=this.range.slice()),a}toJS(a,{mapAsMap:i,maxAliasCount:c,onAnchor:o,reviver:f}={}){if(!hc(a))throw new TypeError("A document argument is required");const h={anchors:new Map,doc:a,keep:!0,mapAsMap:i===!0,mapKeyWarned:!1,maxAliasCount:typeof c=="number"?c:100},m=It(this,"",h);if(typeof o=="function")for(const{count:y,res:g}of h.anchors.values())o(g,y);return typeof f=="function"?Xa(f,{"":m},"",m):m}}class Hf extends Uf{constructor(a){super(Lf),this.source=a,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(a,i){if((i==null?void 0:i.maxAliasCount)===0)throw new ReferenceError("Alias resolution is disabled");let c;i!=null&&i.aliasResolveCache?c=i.aliasResolveCache:(c=[],ti(a,{Node:(f,h)=>{(ei(h)||py(h))&&c.push(h)}}),i&&(i.aliasResolveCache=c));let o;for(const f of c){if(f===this)break;f.anchor===this.source&&(o=f)}if(o&&i){const{anchors:f,doc:h,maxAliasCount:m}=i;let y=f.get(o);if(y||(It(o,null,i),y=f.get(o)),(y==null?void 0:y.res)===void 0){const g="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(g)}if(m>=0&&(y.count+=1,y.aliasCount===0&&(y.aliasCount=tc(h,o,f)),y.count*y.aliasCount>m)){const g="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(g)}}return o}toJSON(a,i){if(!i)return{source:this.source};const c=this.resolve(i.doc,i);if(!c){const o=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(o)}return i.anchors.get(c).res}toString(a,i,c){const o=`*${this.source}`;if(a){if(yy(this.source),a.options.verifyAliasOrder&&!a.anchors.has(this.source)){const f=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(f)}if(a.implicitKey)return`${o} `}return o}}function tc(u,a,i){if(ei(a)){const c=a.resolve(u),o=i&&c&&i.get(c);return o?o.count*o.aliasCount:0}else if(Xe(a)){let c=0;for(const o of a.items){const f=tc(u,o,i);f>c&&(c=f)}return c}else if(Je(a)){const c=tc(u,a.key,i),o=tc(u,a.value,i);return Math.max(c,o)}return 1}const Sy=u=>!u||typeof u!="function"&&typeof u!="object";class se extends Uf{constructor(a){super(Nn),this.value=a}toJSON(a,i){return i!=null&&i.keep?this.value:It(this.value,a,i)}toString(){return String(this.value)}}se.BLOCK_FOLDED="BLOCK_FOLDED";se.BLOCK_LITERAL="BLOCK_LITERAL";se.PLAIN="PLAIN";se.QUOTE_DOUBLE="QUOTE_DOUBLE";se.QUOTE_SINGLE="QUOTE_SINGLE";const d2="tag:yaml.org,2002:";function m2(u,a,i){if(a){const c=i.filter(f=>f.tag===a),o=c.find(f=>!f.format)??c[0];if(!o)throw new Error(`Tag ${a} not found`);return o}return i.find(c=>{var o;return((o=c.identify)==null?void 0:o.call(c,u))&&!c.format})}function rs(u,a,i){var v,E,_;if(hc(u)&&(u=u.contents),Ze(u))return u;if(Je(u)){const M=(E=(v=i.schema[Nl]).createNode)==null?void 0:E.call(v,i.schema,null,i);return M.items.push(u),M}(u instanceof String||u instanceof Number||u instanceof Boolean||typeof BigInt<"u"&&u instanceof BigInt)&&(u=u.valueOf());const{aliasDuplicateObjects:c,onAnchor:o,onTagObj:f,schema:h,sourceObjects:m}=i;let y;if(c&&u&&typeof u=="object"){if(y=m.get(u),y)return y.anchor??(y.anchor=o(u)),new Hf(y.anchor);y={anchor:null,node:null},m.set(u,y)}a!=null&&a.startsWith("!!")&&(a=d2+a.slice(2));let g=m2(u,a,h.tags);if(!g){if(u&&typeof u.toJSON=="function"&&(u=u.toJSON()),!u||typeof u!="object"){const M=new se(u);return y&&(y.node=M),M}g=u instanceof Map?h[Nl]:Symbol.iterator in Object(u)?h[Pa]:h[Nl]}f&&(f(g),delete i.onTagObj);const S=g!=null&&g.createNode?g.createNode(i.schema,u,i):typeof((_=g==null?void 0:g.nodeClass)==null?void 0:_.from)=="function"?g.nodeClass.from(i.schema,u,i):new se(u);return a?S.tag=a:g.default||(S.tag=g.tag),y&&(y.node=S),S}function uc(u,a,i){let c=i;for(let o=a.length-1;o>=0;--o){const f=a[o];if(typeof f=="number"&&Number.isInteger(f)&&f>=0){const h=[];h[f]=c,c=h}else c=new Map([[f,c]])}return rs(c,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:u,sourceObjects:new Map})}const as=u=>u==null||typeof u=="object"&&!!u[Symbol.iterator]().next().done;class Ey extends Uf{constructor(a,i){super(a),Object.defineProperty(this,"schema",{value:i,configurable:!0,enumerable:!1,writable:!0})}clone(a){const i=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return a&&(i.schema=a),i.items=i.items.map(c=>Ze(c)||Je(c)?c.clone(a):c),this.range&&(i.range=this.range.slice()),i}addIn(a,i){if(as(a))this.add(i);else{const[c,...o]=a,f=this.get(c,!0);if(Xe(f))f.addIn(o,i);else if(f===void 0&&this.schema)this.set(c,uc(this.schema,o,i));else throw new Error(`Expected YAML collection at ${c}. Remaining path: ${o}`)}}deleteIn(a){const[i,...c]=a;if(c.length===0)return this.delete(i);const o=this.get(i,!0);if(Xe(o))return o.deleteIn(c);throw new Error(`Expected YAML collection at ${i}. Remaining path: ${c}`)}getIn(a,i){const[c,...o]=a,f=this.get(c,!0);return o.length===0?!i&&Ue(f)?f.value:f:Xe(f)?f.getIn(o,i):void 0}hasAllNullValues(a){return this.items.every(i=>{if(!Je(i))return!1;const c=i.value;return c==null||a&&Ue(c)&&c.value==null&&!c.commentBefore&&!c.comment&&!c.tag})}hasIn(a){const[i,...c]=a;if(c.length===0)return this.has(i);const o=this.get(i,!0);return Xe(o)?o.hasIn(c):!1}setIn(a,i){const[c,...o]=a;if(o.length===0)this.set(c,i);else{const f=this.get(c,!0);if(Xe(f))f.setIn(o,i);else if(f===void 0&&this.schema)this.set(c,uc(this.schema,o,i));else throw new Error(`Expected YAML collection at ${c}. Remaining path: ${o}`)}}}const g2=u=>u.replace(/^(?!$)(?: $)?/gm,"#");function Yn(u,a){return/^\n+$/.test(u)?u.substring(1):a?u.replace(/^(?! *$)/gm,a):u}const Zl=(u,a,i)=>u.endsWith(`
`)?Yn(i,a):i.includes(`
`)?`
`+Yn(i,a):(u.endsWith(" ")?"":" ")+i,Ny="flow",_f="block",nc="quoted";function dc(u,a,i="flow",{indentAtStart:c,lineWidth:o=80,minContentWidth:f=20,onFold:h,onOverflow:m}={}){if(!o||o<0)return u;o<f&&(f=0);const y=Math.max(1+f,1+o-a.length);if(u.length<=y)return u;const g=[],S={};let v=o-a.length;typeof c=="number"&&(c>o-Math.max(2,f)?g.push(0):v=o-c);let E,_,M=!1,O=-1,R=-1,L=-1;i===_f&&(O=Gp(u,O,a.length),O!==-1&&(v=O+y));for(let U;U=u[O+=1];){if(i===nc&&U==="\\"){switch(R=O,u[O+1]){case"x":O+=3;break;case"u":O+=5;break;case"U":O+=9;break;default:O+=1}L=O}if(U===`
`)i===_f&&(O=Gp(u,O,a.length)),v=O+a.length+y,E=void 0;else{if(U===" "&&_&&_!==" "&&_!==`
`&&_!=="	"){const Y=u[O+1];Y&&Y!==" "&&Y!==`
`&&Y!=="	"&&(E=O)}if(O>=v)if(E)g.push(E),v=E+y,E=void 0;else if(i===nc){for(;_===" "||_==="	";)_=U,U=u[O+=1],M=!0;const Y=O>L+1?O-2:R-1;if(S[Y])return u;g.push(Y),S[Y]=!0,v=Y+y,E=void 0}else M=!0}_=U}if(M&&m&&m(),g.length===0)return u;h&&h();let K=u.slice(0,g[0]);for(let U=0;U<g.length;++U){const Y=g[U],$=g[U+1]||u.length;Y===0?K=`
${a}${u.slice(0,$)}`:(i===nc&&S[Y]&&(K+=`${u[Y]}\\`),K+=`
${a}${u.slice(Y+1,$)}`)}return K}function Gp(u,a,i){let c=a,o=a+1,f=u[o];for(;f===" "||f==="	";)if(a<o+i)f=u[++a];else{do f=u[++a];while(f&&f!==`
`);c=a,o=a+1,f=u[o]}return c}const mc=(u,a)=>({indentAtStart:a?u.indent.length:u.indentAtStart,lineWidth:u.options.lineWidth,minContentWidth:u.options.minContentWidth}),gc=u=>/^(%|---|\.\.\.)/m.test(u);function p2(u,a,i){if(!a||a<0)return!1;const c=a-i,o=u.length;if(o<=c)return!1;for(let f=0,h=0;f<o;++f)if(u[f]===`
`){if(f-h>c)return!0;if(h=f+1,o-h<=c)return!1}return!0}function cs(u,a){const i=JSON.stringify(u);if(a.options.doubleQuotedAsJSON)return i;const{implicitKey:c}=a,o=a.options.doubleQuotedMinMultiLineLength,f=a.indent||(gc(u)?"  ":"");let h="",m=0;for(let y=0,g=i[y];g;g=i[++y])if(g===" "&&i[y+1]==="\\"&&i[y+2]==="n"&&(h+=i.slice(m,y)+"\\ ",y+=1,m=y,g="\\"),g==="\\")switch(i[y+1]){case"u":{h+=i.slice(m,y);const S=i.substr(y+2,4);switch(S){case"0000":h+="\\0";break;case"0007":h+="\\a";break;case"000b":h+="\\v";break;case"001b":h+="\\e";break;case"0085":h+="\\N";break;case"00a0":h+="\\_";break;case"2028":h+="\\L";break;case"2029":h+="\\P";break;default:S.substr(0,2)==="00"?h+="\\x"+S.substr(2):h+=i.substr(y,6)}y+=5,m=y+1}break;case"n":if(c||i[y+2]==='"'||i.length<o)y+=1;else{for(h+=i.slice(m,y)+`

`;i[y+2]==="\\"&&i[y+3]==="n"&&i[y+4]!=='"';)h+=`
`,y+=2;h+=f,i[y+2]===" "&&(h+="\\"),y+=1,m=y+1}break;default:y+=1}return h=m?h+i.slice(m):i,c?h:dc(h,f,nc,mc(a,!1))}function kf(u,a){if(a.options.singleQuote===!1||a.implicitKey&&u.includes(`
`)||/[ \t]\n|\n[ \t]/.test(u))return cs(u,a);const i=a.indent||(gc(u)?"  ":""),c="'"+u.replace(/'/g,"''").replace(/\n+/g,`$&
${i}`)+"'";return a.implicitKey?c:dc(c,i,Ny,mc(a,!1))}function Za(u,a){const{singleQuote:i}=a.options;let c;if(i===!1)c=cs;else{const o=u.includes('"'),f=u.includes("'");o&&!f?c=kf:f&&!o?c=cs:c=i?kf:cs}return c(u,a)}let wf;try{wf=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{wf=/\n+(?!\n|$)/g}function lc({comment:u,type:a,value:i},c,o,f){const{blockQuote:h,commentString:m,lineWidth:y}=c.options;if(!h||/\n[\t ]+$/.test(i))return Za(i,c);const g=c.indent||(c.forceBlockIndent||gc(i)?"  ":""),S=h==="literal"?!0:h==="folded"||a===se.BLOCK_FOLDED?!1:a===se.BLOCK_LITERAL?!0:!p2(i,y,g.length);if(!i)return S?`|
`:`>
`;let v,E;for(E=i.length;E>0;--E){const $=i[E-1];if($!==`
`&&$!=="	"&&$!==" ")break}let _=i.substring(E);const M=_.indexOf(`
`);M===-1?v="-":i===_||M!==_.length-1?(v="+",f&&f()):v="",_&&(i=i.slice(0,-_.length),_[_.length-1]===`
`&&(_=_.slice(0,-1)),_=_.replace(wf,`$&${g}`));let O=!1,R,L=-1;for(R=0;R<i.length;++R){const $=i[R];if($===" ")O=!0;else if($===`
`)L=R;else break}let K=i.substring(0,L<R?L+1:R);K&&(i=i.substring(K.length),K=K.replace(/\n+/g,`$&${g}`));let Y=(O?g?"2":"1":"")+v;if(u&&(Y+=" "+m(u.replace(/ ?[\r\n]+/g," ")),o&&o()),!S){const $=i.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${g}`);let X=!1;const H=mc(c,!0);h!=="folded"&&a!==se.BLOCK_FOLDED&&(H.onOverflow=()=>{X=!0});const q=dc(`${K}${$}${_}`,g,_f,H);if(!X)return`>${Y}
${g}${q}`}return i=i.replace(/\n+/g,`$&${g}`),`|${Y}
${g}${K}${i}${_}`}function y2(u,a,i,c){const{type:o,value:f}=u,{actualString:h,implicitKey:m,indent:y,indentStep:g,inFlow:S}=a;if(m&&f.includes(`
`)||S&&/[[\]{},]/.test(f))return Za(f,a);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(f))return m||S||!f.includes(`
`)?Za(f,a):lc(u,a,i,c);if(!m&&!S&&o!==se.PLAIN&&f.includes(`
`))return lc(u,a,i,c);if(gc(f)){if(y==="")return a.forceBlockIndent=!0,lc(u,a,i,c);if(m&&y===g)return Za(f,a)}const v=f.replace(/\n+/g,`$&
${y}`);if(h){const E=O=>{var R;return O.default&&O.tag!=="tag:yaml.org,2002:str"&&((R=O.test)==null?void 0:R.test(v))},{compat:_,tags:M}=a.doc.schema;if(M.some(E)||_!=null&&_.some(E))return Za(f,a)}return m?v:dc(v,y,Ny,mc(a,!1))}function Gf(u,a,i,c){const{implicitKey:o,inFlow:f}=a,h=typeof u.value=="string"?u:Object.assign({},u,{value:String(u.value)});let{type:m}=u;m!==se.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(h.value)&&(m=se.QUOTE_DOUBLE);const y=S=>{switch(S){case se.BLOCK_FOLDED:case se.BLOCK_LITERAL:return o||f?Za(h.value,a):lc(h,a,i,c);case se.QUOTE_DOUBLE:return cs(h.value,a);case se.QUOTE_SINGLE:return kf(h.value,a);case se.PLAIN:return y2(h,a,i,c);default:return null}};let g=y(m);if(g===null){const{defaultKeyType:S,defaultStringType:v}=a.options,E=o&&S||v;if(g=y(E),g===null)throw new Error(`Unsupported default string type ${E}`)}return g}function _y(u,a){const i=Object.assign({blockQuote:!0,commentString:g2,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},u.schema.toStringOptions,a);let c;switch(i.collectionStyle){case"block":c=!1;break;case"flow":c=!0;break;default:c=null}return{anchors:new Set,doc:u,flowCollectionPadding:i.flowCollectionPadding?" ":"",indent:"",indentStep:typeof i.indent=="number"?" ".repeat(i.indent):"  ",inFlow:c,options:i}}function b2(u,a){var o;if(a.tag){const f=u.filter(h=>h.tag===a.tag);if(f.length>0)return f.find(h=>h.format===a.format)??f[0]}let i,c;if(Ue(a)){c=a.value;let f=u.filter(h=>{var m;return(m=h.identify)==null?void 0:m.call(h,c)});if(f.length>1){const h=f.filter(m=>m.test);h.length>0&&(f=h)}i=f.find(h=>h.format===a.format)??f.find(h=>!h.format)}else c=a,i=u.find(f=>f.nodeClass&&c instanceof f.nodeClass);if(!i){const f=((o=c==null?void 0:c.constructor)==null?void 0:o.name)??(c===null?"null":typeof c);throw new Error(`Tag not resolved for ${f} value`)}return i}function v2(u,a,{anchors:i,doc:c}){if(!c.directives)return"";const o=[],f=(Ue(u)||Xe(u))&&u.anchor;f&&yy(f)&&(i.add(f),o.push(`&${f}`));const h=u.tag??(a.default?null:a.tag);return h&&o.push(c.directives.tagString(h)),o.join(" ")}function Wa(u,a,i,c){var y;if(Je(u))return u.toString(a,i,c);if(ei(u)){if(a.doc.directives)return u.toString(a);if((y=a.resolvedAliases)!=null&&y.has(u))throw new TypeError("Cannot stringify circular structure without alias nodes");a.resolvedAliases?a.resolvedAliases.add(u):a.resolvedAliases=new Set([u]),u=u.resolve(a.doc)}let o;const f=Ze(u)?u:a.doc.createNode(u,{onTagObj:g=>o=g});o??(o=b2(a.doc.schema.tags,f));const h=v2(f,o,a);h.length>0&&(a.indentAtStart=(a.indentAtStart??0)+h.length+1);const m=typeof o.stringify=="function"?o.stringify(f,a,i,c):Ue(f)?Gf(f,a,i,c):f.toString(a,i,c);return h?Ue(f)||m[0]==="{"||m[0]==="["?`${h} ${m}`:`${h}
${a.indent}${m}`:m}function S2({key:u,value:a},i,c,o){const{allNullValues:f,doc:h,indent:m,indentStep:y,options:{commentString:g,indentSeq:S,simpleKeys:v}}=i;let E=Ze(u)&&u.comment||null;if(v){if(E)throw new Error("With simple keys, key nodes cannot have comments");if(Xe(u)||!Ze(u)&&typeof u=="object"){const H="With simple keys, collection cannot be used as a key value";throw new Error(H)}}let _=!v&&(!u||E&&a==null&&!i.inFlow||Xe(u)||(Ue(u)?u.type===se.BLOCK_FOLDED||u.type===se.BLOCK_LITERAL:typeof u=="object"));i=Object.assign({},i,{allNullValues:!1,implicitKey:!_&&(v||!f),indent:m+y});let M=!1,O=!1,R=Wa(u,i,()=>M=!0,()=>O=!0);if(!_&&!i.inFlow&&R.length>1024){if(v)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");_=!0}if(i.inFlow){if(f||a==null)return M&&c&&c(),R===""?"?":_?`? ${R}`:R}else if(f&&!v||a==null&&_)return R=`? ${R}`,E&&!M?R+=Zl(R,i.indent,g(E)):O&&o&&o(),R;M&&(E=null),_?(E&&(R+=Zl(R,i.indent,g(E))),R=`? ${R}
${m}:`):(R=`${R}:`,E&&(R+=Zl(R,i.indent,g(E))));let L,K,U;Ze(a)?(L=!!a.spaceBefore,K=a.commentBefore,U=a.comment):(L=!1,K=null,U=null,a&&typeof a=="object"&&(a=h.createNode(a))),i.implicitKey=!1,!_&&!E&&Ue(a)&&(i.indentAtStart=R.length+1),O=!1,!S&&y.length>=2&&!i.inFlow&&!_&&ms(a)&&!a.flow&&!a.tag&&!a.anchor&&(i.indent=i.indent.substring(2));let Y=!1;const $=Wa(a,i,()=>Y=!0,()=>O=!0);let X=" ";if(E||L||K){if(X=L?`
`:"",K){const H=g(K);X+=`
${Yn(H,i.indent)}`}$===""&&!i.inFlow?X===`
`&&U&&(X=`

`):X+=`
${i.indent}`}else if(!_&&Xe(a)){const H=$[0],q=$.indexOf(`
`),ee=q!==-1,re=i.inFlow??a.flow??a.items.length===0;if(ee||!re){let _e=!1;if(ee&&(H==="&"||H==="!")){let pe=$.indexOf(" ");H==="&"&&pe!==-1&&pe<q&&$[pe+1]==="!"&&(pe=$.indexOf(" ",pe+1)),(pe===-1||q<pe)&&(_e=!0)}_e||(X=`
${i.indent}`)}}else($===""||$[0]===`
`)&&(X="");return R+=X+$,i.inFlow?Y&&c&&c():U&&!Y?R+=Zl(R,i.indent,g(U)):O&&o&&o(),R}function ky(u,a){(u==="debug"||u==="warn")&&console.warn(a)}const Ju="<<",Kn={identify:u=>u===Ju||typeof u=="symbol"&&u.description===Ju,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new se(Symbol(Ju)),{addToJSMap:wy}),stringify:()=>Ju},E2=(u,a)=>(Kn.identify(a)||Ue(a)&&(!a.type||a.type===se.PLAIN)&&Kn.identify(a.value))&&(u==null?void 0:u.doc.schema.tags.some(i=>i.tag===Kn.tag&&i.default));function wy(u,a,i){const c=Ty(u,i);if(ms(c))for(const o of c.items)ff(u,a,o);else if(Array.isArray(c))for(const o of c)ff(u,a,o);else ff(u,a,c)}function ff(u,a,i){const c=Ty(u,i);if(!ds(c))throw new Error("Merge sources must be maps or map aliases");const o=c.toJSON(null,u,Map);for(const[f,h]of o)a instanceof Map?a.has(f)||a.set(f,h):a instanceof Set?a.add(f):Object.prototype.hasOwnProperty.call(a,f)||Object.defineProperty(a,f,{value:h,writable:!0,enumerable:!0,configurable:!0});return a}function Ty(u,a){return u&&ei(a)?a.resolve(u.doc,u):a}function xy(u,a,{key:i,value:c}){if(Ze(i)&&i.addToJSMap)i.addToJSMap(u,a,c);else if(E2(u,i))wy(u,a,c);else{const o=It(i,"",u);if(a instanceof Map)a.set(o,It(c,o,u));else if(a instanceof Set)a.add(o);else{const f=N2(i,o,u),h=It(c,f,u);f in a?Object.defineProperty(a,f,{value:h,writable:!0,enumerable:!0,configurable:!0}):a[f]=h}}return a}function N2(u,a,i){if(a===null)return"";if(typeof a!="object")return String(a);if(Ze(u)&&(i!=null&&i.doc)){const c=_y(i.doc,{});c.anchors=new Set;for(const f of i.anchors.keys())c.anchors.add(f.anchor);c.inFlow=!0,c.inStringifyKey=!0;const o=u.toString(c);if(!i.mapKeyWarned){let f=JSON.stringify(o);f.length>40&&(f=f.substring(0,36)+'..."'),ky(i.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${f}. Set mapAsMap: true to use object keys.`),i.mapKeyWarned=!0}return o}return JSON.stringify(a)}function Yf(u,a,i){const c=rs(u,void 0,i),o=rs(a,void 0,i);return new Nt(c,o)}class Nt{constructor(a,i=null){Object.defineProperty(this,Wt,{value:gy}),this.key=a,this.value=i}clone(a){let{key:i,value:c}=this;return Ze(i)&&(i=i.clone(a)),Ze(c)&&(c=c.clone(a)),new Nt(i,c)}toJSON(a,i){const c=i!=null&&i.mapAsMap?new Map:{};return xy(i,c,this)}toString(a,i,c){return a!=null&&a.doc?S2(this,a,i,c):JSON.stringify(this)}}function Ay(u,a,i){return(a.inFlow??u.flow?k2:_2)(u,a,i)}function _2({comment:u,items:a},i,{blockItemPrefix:c,flowChars:o,itemIndent:f,onChompKeep:h,onComment:m}){const{indent:y,options:{commentString:g}}=i,S=Object.assign({},i,{indent:f,type:null});let v=!1;const E=[];for(let M=0;M<a.length;++M){const O=a[M];let R=null;if(Ze(O))!v&&O.spaceBefore&&E.push(""),cc(i,E,O.commentBefore,v),O.comment&&(R=O.comment);else if(Je(O)){const K=Ze(O.key)?O.key:null;K&&(!v&&K.spaceBefore&&E.push(""),cc(i,E,K.commentBefore,v))}v=!1;let L=Wa(O,S,()=>R=null,()=>v=!0);R&&(L+=Zl(L,f,g(R))),v&&R&&(v=!1),E.push(c+L)}let _;if(E.length===0)_=o.start+o.end;else{_=E[0];for(let M=1;M<E.length;++M){const O=E[M];_+=O?`
${y}${O}`:`
`}}return u?(_+=`
`+Yn(g(u),y),m&&m()):v&&h&&h(),_}function k2({items:u},a,{flowChars:i,itemIndent:c}){const{indent:o,indentStep:f,flowCollectionPadding:h,options:{commentString:m}}=a;c+=f;const y=Object.assign({},a,{indent:c,inFlow:!0,type:null});let g=!1,S=0;const v=[];for(let M=0;M<u.length;++M){const O=u[M];let R=null;if(Ze(O))O.spaceBefore&&v.push(""),cc(a,v,O.commentBefore,!1),O.comment&&(R=O.comment);else if(Je(O)){const K=Ze(O.key)?O.key:null;K&&(K.spaceBefore&&v.push(""),cc(a,v,K.commentBefore,!1),K.comment&&(g=!0));const U=Ze(O.value)?O.value:null;U?(U.comment&&(R=U.comment),U.commentBefore&&(g=!0)):O.value==null&&(K!=null&&K.comment)&&(R=K.comment)}R&&(g=!0);let L=Wa(O,y,()=>R=null);g||(g=v.length>S||L.includes(`
`)),M<u.length-1?L+=",":a.options.trailingComma&&(a.options.lineWidth>0&&(g||(g=v.reduce((K,U)=>K+U.length+2,2)+(L.length+2)>a.options.lineWidth)),g&&(L+=",")),R&&(L+=Zl(L,c,m(R))),v.push(L),S=v.length}const{start:E,end:_}=i;if(v.length===0)return E+_;if(!g){const M=v.reduce((O,R)=>O+R.length+2,2);g=a.options.lineWidth>0&&M>a.options.lineWidth}if(g){let M=E;for(const O of v)M+=O?`
${f}${o}${O}`:`
`;return`${M}
${o}${_}`}else return`${E}${h}${v.join(" ")}${h}${_}`}function cc({indent:u,options:{commentString:a}},i,c,o){if(c&&o&&(c=c.replace(/^\n+/,"")),c){const f=Yn(a(c),u);i.push(f.trimStart())}}function Jl(u,a){const i=Ue(a)?a.value:a;for(const c of u)if(Je(c)&&(c.key===a||c.key===i||Ue(c.key)&&c.key.value===i))return c}class Jt extends Ey{static get tagName(){return"tag:yaml.org,2002:map"}constructor(a){super(Nl,a),this.items=[]}static from(a,i,c){const{keepUndefined:o,replacer:f}=c,h=new this(a),m=(y,g)=>{if(typeof f=="function")g=f.call(i,y,g);else if(Array.isArray(f)&&!f.includes(y))return;(g!==void 0||o)&&h.items.push(Yf(y,g,c))};if(i instanceof Map)for(const[y,g]of i)m(y,g);else if(i&&typeof i=="object")for(const y of Object.keys(i))m(y,i[y]);return typeof a.sortMapEntries=="function"&&h.items.sort(a.sortMapEntries),h}add(a,i){var h;let c;Je(a)?c=a:!a||typeof a!="object"||!("key"in a)?c=new Nt(a,a==null?void 0:a.value):c=new Nt(a.key,a.value);const o=Jl(this.items,c.key),f=(h=this.schema)==null?void 0:h.sortMapEntries;if(o){if(!i)throw new Error(`Key ${c.key} already set`);Ue(o.value)&&Sy(c.value)?o.value.value=c.value:o.value=c.value}else if(f){const m=this.items.findIndex(y=>f(c,y)<0);m===-1?this.items.push(c):this.items.splice(m,0,c)}else this.items.push(c)}delete(a){const i=Jl(this.items,a);return i?this.items.splice(this.items.indexOf(i),1).length>0:!1}get(a,i){const c=Jl(this.items,a),o=c==null?void 0:c.value;return(!i&&Ue(o)?o.value:o)??void 0}has(a){return!!Jl(this.items,a)}set(a,i){this.add(new Nt(a,i),!0)}toJSON(a,i,c){const o=c?new c:i!=null&&i.mapAsMap?new Map:{};i!=null&&i.onCreate&&i.onCreate(o);for(const f of this.items)xy(i,o,f);return o}toString(a,i,c){if(!a)return JSON.stringify(this);for(const o of this.items)if(!Je(o))throw new Error(`Map items must all be pairs; found ${JSON.stringify(o)} instead`);return!a.allNullValues&&this.hasAllNullValues(!1)&&(a=Object.assign({},a,{allNullValues:!0})),Ay(this,a,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:a.indent||"",onChompKeep:c,onComment:i})}}const ni={collection:"map",default:!0,nodeClass:Jt,tag:"tag:yaml.org,2002:map",resolve(u,a){return ds(u)||a("Expected a mapping for this tag"),u},createNode:(u,a,i)=>Jt.from(u,a,i)};class Wl extends Ey{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(a){super(Pa,a),this.items=[]}add(a){this.items.push(a)}delete(a){const i=Iu(a);return typeof i!="number"?!1:this.items.splice(i,1).length>0}get(a,i){const c=Iu(a);if(typeof c!="number")return;const o=this.items[c];return!i&&Ue(o)?o.value:o}has(a){const i=Iu(a);return typeof i=="number"&&i<this.items.length}set(a,i){const c=Iu(a);if(typeof c!="number")throw new Error(`Expected a valid index, not ${a}.`);const o=this.items[c];Ue(o)&&Sy(i)?o.value=i:this.items[c]=i}toJSON(a,i){const c=[];i!=null&&i.onCreate&&i.onCreate(c);let o=0;for(const f of this.items)c.push(It(f,String(o++),i));return c}toString(a,i,c){return a?Ay(this,a,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(a.indent||"")+"  ",onChompKeep:c,onComment:i}):JSON.stringify(this)}static from(a,i,c){const{replacer:o}=c,f=new this(a);if(i&&Symbol.iterator in Object(i)){let h=0;for(let m of i){if(typeof o=="function"){const y=i instanceof Set?m:String(h++);m=o.call(i,y,m)}f.items.push(rs(m,void 0,c))}}return f}}function Iu(u){let a=Ue(u)?u.value:u;return a&&typeof a=="string"&&(a=Number(a)),typeof a=="number"&&Number.isInteger(a)&&a>=0?a:null}const li={collection:"seq",default:!0,nodeClass:Wl,tag:"tag:yaml.org,2002:seq",resolve(u,a){return ms(u)||a("Expected a sequence for this tag"),u},createNode:(u,a,i)=>Wl.from(u,a,i)},pc={identify:u=>typeof u=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:u=>u,stringify(u,a,i,c){return a=Object.assign({actualString:!0},a),Gf(u,a,i,c)}},yc={identify:u=>u==null,createNode:()=>new se(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new se(null),stringify:({source:u},a)=>typeof u=="string"&&yc.test.test(u)?u:a.options.nullStr},Kf={identify:u=>typeof u=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:u=>new se(u[0]==="t"||u[0]==="T"),stringify({source:u,value:a},i){if(u&&Kf.test.test(u)){const c=u[0]==="t"||u[0]==="T";if(a===c)return u}return a?i.options.trueStr:i.options.falseStr}};function un({format:u,minFractionDigits:a,tag:i,value:c}){if(typeof c=="bigint")return String(c);const o=typeof c=="number"?c:Number(c);if(!isFinite(o))return isNaN(o)?".nan":o<0?"-.inf":".inf";let f=Object.is(c,-0)?"-0":JSON.stringify(c);if(!u&&a&&(!i||i==="tag:yaml.org,2002:float")&&/^-?\d/.test(f)&&!f.includes("e")){let h=f.indexOf(".");h<0&&(h=f.length,f+=".");let m=a-(f.length-h-1);for(;m-- >0;)f+="0"}return f}const Oy={identify:u=>typeof u=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:u=>u.slice(-3).toLowerCase()==="nan"?NaN:u[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:un},zy={identify:u=>typeof u=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:u=>parseFloat(u),stringify(u){const a=Number(u.value);return isFinite(a)?a.toExponential():un(u)}},Cy={identify:u=>typeof u=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(u){const a=new se(parseFloat(u)),i=u.indexOf(".");return i!==-1&&u[u.length-1]==="0"&&(a.minFractionDigits=u.length-i-1),a},stringify:un},bc=u=>typeof u=="bigint"||Number.isInteger(u),Vf=(u,a,i,{intAsBigInt:c})=>c?BigInt(u):parseInt(u.substring(a),i);function jy(u,a,i){const{value:c}=u;return bc(c)&&c>=0?i+c.toString(a):un(u)}const My={identify:u=>bc(u)&&u>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(u,a,i)=>Vf(u,2,8,i),stringify:u=>jy(u,8,"0o")},Ry={identify:bc,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(u,a,i)=>Vf(u,0,10,i),stringify:un},By={identify:u=>bc(u)&&u>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(u,a,i)=>Vf(u,2,16,i),stringify:u=>jy(u,16,"0x")},w2=[ni,li,pc,yc,Kf,My,Ry,By,Oy,zy,Cy];function Yp(u){return typeof u=="bigint"||Number.isInteger(u)}const Wu=({value:u})=>JSON.stringify(u),T2=[{identify:u=>typeof u=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:u=>u,stringify:Wu},{identify:u=>u==null,createNode:()=>new se(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Wu},{identify:u=>typeof u=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:u=>u==="true",stringify:Wu},{identify:Yp,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(u,a,{intAsBigInt:i})=>i?BigInt(u):parseInt(u,10),stringify:({value:u})=>Yp(u)?u.toString():JSON.stringify(u)},{identify:u=>typeof u=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:u=>parseFloat(u),stringify:Wu}],x2={default:!0,tag:"",test:/^/,resolve(u,a){return a(`Unresolved plain scalar ${JSON.stringify(u)}`),u}},A2=[ni,li].concat(T2,x2),Qf={identify:u=>u instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(u,a){if(typeof atob=="function"){const i=atob(u.replace(/[\n\r]/g,"")),c=new Uint8Array(i.length);for(let o=0;o<i.length;++o)c[o]=i.charCodeAt(o);return c}else return a("This environment does not support reading binary tags; either Buffer or atob is required"),u},stringify({comment:u,type:a,value:i},c,o,f){if(!i)return"";const h=i;let m;if(typeof btoa=="function"){let y="";for(let g=0;g<h.length;++g)y+=String.fromCharCode(h[g]);m=btoa(y)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(a??(a=se.BLOCK_LITERAL),a!==se.QUOTE_DOUBLE){const y=Math.max(c.options.lineWidth-c.indent.length,c.options.minContentWidth),g=Math.ceil(m.length/y),S=new Array(g);for(let v=0,E=0;v<g;++v,E+=y)S[v]=m.substr(E,y);m=S.join(a===se.BLOCK_LITERAL?`
`:" ")}return Gf({comment:u,type:a,value:m},c,o,f)}};function Dy(u,a){if(ms(u))for(let i=0;i<u.items.length;++i){let c=u.items[i];if(!Je(c)){if(ds(c)){c.items.length>1&&a("Each pair must have its own sequence indicator");const o=c.items[0]||new Nt(new se(null));if(c.commentBefore&&(o.key.commentBefore=o.key.commentBefore?`${c.commentBefore}
${o.key.commentBefore}`:c.commentBefore),c.comment){const f=o.value??o.key;f.comment=f.comment?`${c.comment}
${f.comment}`:c.comment}c=o}u.items[i]=Je(c)?c:new Nt(c)}}else a("Expected a sequence for this tag");return u}function qy(u,a,i){const{replacer:c}=i,o=new Wl(u);o.tag="tag:yaml.org,2002:pairs";let f=0;if(a&&Symbol.iterator in Object(a))for(let h of a){typeof c=="function"&&(h=c.call(a,String(f++),h));let m,y;if(Array.isArray(h))if(h.length===2)m=h[0],y=h[1];else throw new TypeError(`Expected [key, value] tuple: ${h}`);else if(h&&h instanceof Object){const g=Object.keys(h);if(g.length===1)m=g[0],y=h[m];else throw new TypeError(`Expected tuple with one key, not ${g.length} keys`)}else m=h;o.items.push(Yf(m,y,i))}return o}const $f={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Dy,createNode:qy};class Ja extends Wl{constructor(){super(),this.add=Jt.prototype.add.bind(this),this.delete=Jt.prototype.delete.bind(this),this.get=Jt.prototype.get.bind(this),this.has=Jt.prototype.has.bind(this),this.set=Jt.prototype.set.bind(this),this.tag=Ja.tag}toJSON(a,i){if(!i)return super.toJSON(a);const c=new Map;i!=null&&i.onCreate&&i.onCreate(c);for(const o of this.items){let f,h;if(Je(o)?(f=It(o.key,"",i),h=It(o.value,f,i)):f=It(o,"",i),c.has(f))throw new Error("Ordered maps must not include duplicate keys");c.set(f,h)}return c}static from(a,i,c){const o=qy(a,i,c),f=new this;return f.items=o.items,f}}Ja.tag="tag:yaml.org,2002:omap";const Xf={collection:"seq",identify:u=>u instanceof Map,nodeClass:Ja,default:!1,tag:"tag:yaml.org,2002:omap",resolve(u,a){const i=Dy(u,a),c=[];for(const{key:o}of i.items)Ue(o)&&(c.includes(o.value)?a(`Ordered maps must not include duplicate keys: ${o.value}`):c.push(o.value));return Object.assign(new Ja,i)},createNode:(u,a,i)=>Ja.from(u,a,i)};function Ly({value:u,source:a},i){return a&&(u?Uy:Hy).test.test(a)?a:u?i.options.trueStr:i.options.falseStr}const Uy={identify:u=>u===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new se(!0),stringify:Ly},Hy={identify:u=>u===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new se(!1),stringify:Ly},O2={identify:u=>typeof u=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:u=>u.slice(-3).toLowerCase()==="nan"?NaN:u[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:un},z2={identify:u=>typeof u=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:u=>parseFloat(u.replace(/_/g,"")),stringify(u){const a=Number(u.value);return isFinite(a)?a.toExponential():un(u)}},C2={identify:u=>typeof u=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(u){const a=new se(parseFloat(u.replace(/_/g,""))),i=u.indexOf(".");if(i!==-1){const c=u.substring(i+1).replace(/_/g,"");c[c.length-1]==="0"&&(a.minFractionDigits=c.length)}return a},stringify:un},gs=u=>typeof u=="bigint"||Number.isInteger(u);function vc(u,a,i,{intAsBigInt:c}){const o=u[0];if((o==="-"||o==="+")&&(a+=1),u=u.substring(a).replace(/_/g,""),c){switch(i){case 2:u=`0b${u}`;break;case 8:u=`0o${u}`;break;case 16:u=`0x${u}`;break}const h=BigInt(u);return o==="-"?BigInt(-1)*h:h}const f=parseInt(u,i);return o==="-"?-1*f:f}function Zf(u,a,i){const{value:c}=u;if(gs(c)){const o=c.toString(a);return c<0?"-"+i+o.substr(1):i+o}return un(u)}const j2={identify:gs,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(u,a,i)=>vc(u,2,2,i),stringify:u=>Zf(u,2,"0b")},M2={identify:gs,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(u,a,i)=>vc(u,1,8,i),stringify:u=>Zf(u,8,"0")},R2={identify:gs,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(u,a,i)=>vc(u,0,10,i),stringify:un},B2={identify:gs,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(u,a,i)=>vc(u,2,16,i),stringify:u=>Zf(u,16,"0x")};class Ia extends Jt{constructor(a){super(a),this.tag=Ia.tag}add(a){let i;Je(a)?i=a:a&&typeof a=="object"&&"key"in a&&"value"in a&&a.value===null?i=new Nt(a.key,null):i=new Nt(a,null),Jl(this.items,i.key)||this.items.push(i)}get(a,i){const c=Jl(this.items,a);return!i&&Je(c)?Ue(c.key)?c.key.value:c.key:c}set(a,i){if(typeof i!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof i}`);const c=Jl(this.items,a);c&&!i?this.items.splice(this.items.indexOf(c),1):!c&&i&&this.items.push(new Nt(a))}toJSON(a,i){return super.toJSON(a,i,Set)}toString(a,i,c){if(!a)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},a,{allNullValues:!0}),i,c);throw new Error("Set items must all have null values")}static from(a,i,c){const{replacer:o}=c,f=new this(a);if(i&&Symbol.iterator in Object(i))for(let h of i)typeof o=="function"&&(h=o.call(i,h,h)),f.items.push(Yf(h,null,c));return f}}Ia.tag="tag:yaml.org,2002:set";const Jf={collection:"map",identify:u=>u instanceof Set,nodeClass:Ia,default:!1,tag:"tag:yaml.org,2002:set",createNode:(u,a,i)=>Ia.from(u,a,i),resolve(u,a){if(ds(u)){if(u.hasAllNullValues(!0))return Object.assign(new Ia,u);a("Set items must all have null values")}else a("Expected a mapping for this tag");return u}};function If(u,a){const i=u[0],c=i==="-"||i==="+"?u.substring(1):u,o=h=>a?BigInt(h):Number(h),f=c.replace(/_/g,"").split(":").reduce((h,m)=>h*o(60)+o(m),o(0));return i==="-"?o(-1)*f:f}function Gy(u){let{value:a}=u,i=h=>h;if(typeof a=="bigint")i=h=>BigInt(h);else if(isNaN(a)||!isFinite(a))return un(u);let c="";a<0&&(c="-",a*=i(-1));const o=i(60),f=[a%o];return a<60?f.unshift(0):(a=(a-f[0])/o,f.unshift(a%o),a>=60&&(a=(a-f[0])/o,f.unshift(a))),c+f.map(h=>String(h).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}const Yy={identify:u=>typeof u=="bigint"||Number.isInteger(u),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(u,a,{intAsBigInt:i})=>If(u,i),stringify:Gy},Ky={identify:u=>typeof u=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:u=>If(u,!1),stringify:Gy},Sc={identify:u=>u instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(u){const a=u.match(Sc.test);if(!a)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");const[,i,c,o,f,h,m]=a.map(Number),y=a[7]?Number((a[7]+"00").substr(1,3)):0;let g=Date.UTC(i,c-1,o,f||0,h||0,m||0,y);const S=a[8];if(S&&S!=="Z"){let v=If(S,!1);Math.abs(v)<30&&(v*=60),g-=6e4*v}return new Date(g)},stringify:({value:u})=>(u==null?void 0:u.toISOString().replace(/(T00:00:00)?\.000Z$/,""))??""},Kp=[ni,li,pc,yc,Uy,Hy,j2,M2,R2,B2,O2,z2,C2,Qf,Kn,Xf,$f,Jf,Yy,Ky,Sc],Vp=new Map([["core",w2],["failsafe",[ni,li,pc]],["json",A2],["yaml11",Kp],["yaml-1.1",Kp]]),Qp={binary:Qf,bool:Kf,float:Cy,floatExp:zy,floatNaN:Oy,floatTime:Ky,int:Ry,intHex:By,intOct:My,intTime:Yy,map:ni,merge:Kn,null:yc,omap:Xf,pairs:$f,seq:li,set:Jf,timestamp:Sc},D2={"tag:yaml.org,2002:binary":Qf,"tag:yaml.org,2002:merge":Kn,"tag:yaml.org,2002:omap":Xf,"tag:yaml.org,2002:pairs":$f,"tag:yaml.org,2002:set":Jf,"tag:yaml.org,2002:timestamp":Sc};function hf(u,a,i){const c=Vp.get(a);if(c&&!u)return i&&!c.includes(Kn)?c.concat(Kn):c.slice();let o=c;if(!o)if(Array.isArray(u))o=[];else{const f=Array.from(Vp.keys()).filter(h=>h!=="yaml11").map(h=>JSON.stringify(h)).join(", ");throw new Error(`Unknown schema "${a}"; use one of ${f} or define customTags array`)}if(Array.isArray(u))for(const f of u)o=o.concat(f);else typeof u=="function"&&(o=u(o.slice()));return i&&(o=o.concat(Kn)),o.reduce((f,h)=>{const m=typeof h=="string"?Qp[h]:h;if(!m){const y=JSON.stringify(h),g=Object.keys(Qp).map(S=>JSON.stringify(S)).join(", ");throw new Error(`Unknown custom tag ${y}; use one of ${g}`)}return f.includes(m)||f.push(m),f},[])}const q2=(u,a)=>u.key<a.key?-1:u.key>a.key?1:0;class Wf{constructor({compat:a,customTags:i,merge:c,resolveKnownTags:o,schema:f,sortMapEntries:h,toStringDefaults:m}){this.compat=Array.isArray(a)?hf(a,"compat"):a?hf(null,a):null,this.name=typeof f=="string"&&f||"core",this.knownTags=o?D2:{},this.tags=hf(i,this.name,c),this.toStringOptions=m??null,Object.defineProperty(this,Nl,{value:ni}),Object.defineProperty(this,Nn,{value:pc}),Object.defineProperty(this,Pa,{value:li}),this.sortMapEntries=typeof h=="function"?h:h===!0?q2:null}clone(){const a=Object.create(Wf.prototype,Object.getOwnPropertyDescriptors(this));return a.tags=this.tags.slice(),a}}function L2(u,a){var y;const i=[];let c=a.directives===!0;if(a.directives!==!1&&u.directives){const g=u.directives.toString(u);g?(i.push(g),c=!0):u.directives.docStart&&(c=!0)}c&&i.push("---");const o=_y(u,a),{commentString:f}=o.options;if(u.commentBefore){i.length!==1&&i.unshift("");const g=f(u.commentBefore);i.unshift(Yn(g,""))}let h=!1,m=null;if(u.contents){if(Ze(u.contents)){if(u.contents.spaceBefore&&c&&i.push(""),u.contents.commentBefore){const v=f(u.contents.commentBefore);i.push(Yn(v,""))}o.forceBlockIndent=!!u.comment,m=u.contents.comment}const g=m?void 0:()=>h=!0;let S=Wa(u.contents,o,()=>m=null,g);m&&(S+=Zl(S,"",f(m))),(S[0]==="|"||S[0]===">")&&i[i.length-1]==="---"?i[i.length-1]=`--- ${S}`:i.push(S)}else i.push(Wa(u.contents,o));if((y=u.directives)!=null&&y.docEnd)if(u.comment){const g=f(u.comment);g.includes(`
`)?(i.push("..."),i.push(Yn(g,""))):i.push(`... ${g}`)}else i.push("...");else{let g=u.comment;g&&h&&(g=g.replace(/^\n+/,"")),g&&((!h||m)&&i[i.length-1]!==""&&i.push(""),i.push(Yn(f(g),"")))}return i.join(`
`)+`
`}class Ec{constructor(a,i,c){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Wt,{value:Nf});let o=null;typeof i=="function"||Array.isArray(i)?o=i:c===void 0&&i&&(c=i,i=void 0);const f=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},c);this.options=f;let{version:h}=f;c!=null&&c._directives?(this.directives=c._directives.atDocument(),this.directives.yaml.explicit&&(h=this.directives.yaml.version)):this.directives=new St({version:h}),this.setSchema(h,c),this.contents=a===void 0?null:this.createNode(a,o,c)}clone(){const a=Object.create(Ec.prototype,{[Wt]:{value:Nf}});return a.commentBefore=this.commentBefore,a.comment=this.comment,a.errors=this.errors.slice(),a.warnings=this.warnings.slice(),a.options=Object.assign({},this.options),this.directives&&(a.directives=this.directives.clone()),a.schema=this.schema.clone(),a.contents=Ze(this.contents)?this.contents.clone(a.schema):this.contents,this.range&&(a.range=this.range.slice()),a}add(a){Va(this.contents)&&this.contents.add(a)}addIn(a,i){Va(this.contents)&&this.contents.addIn(a,i)}createAlias(a,i){if(!a.anchor){const c=by(this);a.anchor=!i||c.has(i)?vy(i||"a",c):i}return new Hf(a.anchor)}createNode(a,i,c){let o;if(typeof i=="function")a=i.call({"":a},"",a),o=i;else if(Array.isArray(i)){const R=K=>typeof K=="number"||K instanceof String||K instanceof Number,L=i.filter(R).map(String);L.length>0&&(i=i.concat(L)),o=i}else c===void 0&&i&&(c=i,i=void 0);const{aliasDuplicateObjects:f,anchorPrefix:h,flow:m,keepUndefined:y,onTagObj:g,tag:S}=c??{},{onAnchor:v,setAnchors:E,sourceObjects:_}=h2(this,h||"a"),M={aliasDuplicateObjects:f??!0,keepUndefined:y??!1,onAnchor:v,onTagObj:g,replacer:o,schema:this.schema,sourceObjects:_},O=rs(a,S,M);return m&&Xe(O)&&(O.flow=!0),E(),O}createPair(a,i,c={}){const o=this.createNode(a,null,c),f=this.createNode(i,null,c);return new Nt(o,f)}delete(a){return Va(this.contents)?this.contents.delete(a):!1}deleteIn(a){return as(a)?this.contents==null?!1:(this.contents=null,!0):Va(this.contents)?this.contents.deleteIn(a):!1}get(a,i){return Xe(this.contents)?this.contents.get(a,i):void 0}getIn(a,i){return as(a)?!i&&Ue(this.contents)?this.contents.value:this.contents:Xe(this.contents)?this.contents.getIn(a,i):void 0}has(a){return Xe(this.contents)?this.contents.has(a):!1}hasIn(a){return as(a)?this.contents!==void 0:Xe(this.contents)?this.contents.hasIn(a):!1}set(a,i){this.contents==null?this.contents=uc(this.schema,[a],i):Va(this.contents)&&this.contents.set(a,i)}setIn(a,i){as(a)?this.contents=i:this.contents==null?this.contents=uc(this.schema,Array.from(a),i):Va(this.contents)&&this.contents.setIn(a,i)}setSchema(a,i={}){typeof a=="number"&&(a=String(a));let c;switch(a){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new St({version:"1.1"}),c={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=a:this.directives=new St({version:a}),c={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,c=null;break;default:{const o=JSON.stringify(a);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${o}`)}}if(i.schema instanceof Object)this.schema=i.schema;else if(c)this.schema=new Wf(Object.assign(c,i));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:a,jsonArg:i,mapAsMap:c,maxAliasCount:o,onAnchor:f,reviver:h}={}){const m={anchors:new Map,doc:this,keep:!a,mapAsMap:c===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},y=It(this.contents,i??"",m);if(typeof f=="function")for(const{count:g,res:S}of m.anchors.values())f(S,g);return typeof h=="function"?Xa(h,{"":y},"",y):y}toJSON(a,i){return this.toJS({json:!0,jsonArg:a,mapAsMap:!1,onAnchor:i})}toString(a={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in a&&(!Number.isInteger(a.indent)||Number(a.indent)<=0)){const i=JSON.stringify(a.indent);throw new Error(`"indent" option must be a positive integer, not ${i}`)}return L2(this,a)}}function Va(u){if(Xe(u))return!0;throw new Error("Expected a YAML collection as document contents")}class Vy extends Error{constructor(a,i,c,o){super(),this.name=a,this.code=c,this.message=o,this.pos=i}}class is extends Vy{constructor(a,i,c){super("YAMLParseError",a,i,c)}}class U2 extends Vy{constructor(a,i,c){super("YAMLWarning",a,i,c)}}const $p=(u,a)=>i=>{if(i.pos[0]===-1)return;i.linePos=i.pos.map(m=>a.linePos(m));const{line:c,col:o}=i.linePos[0];i.message+=` at line ${c}, column ${o}`;let f=o-1,h=u.substring(a.lineStarts[c-1],a.lineStarts[c]).replace(/[\n\r]+$/,"");if(f>=60&&h.length>80){const m=Math.min(f-39,h.length-79);h="…"+h.substring(m),f-=m-1}if(h.length>80&&(h=h.substring(0,79)+"…"),c>1&&/^ *$/.test(h.substring(0,f))){let m=u.substring(a.lineStarts[c-2],a.lineStarts[c-1]);m.length>80&&(m=m.substring(0,79)+`…
`),h=m+h}if(/[^ ]/.test(h)){let m=1;const y=i.linePos[1];(y==null?void 0:y.line)===c&&y.col>o&&(m=Math.max(1,Math.min(y.col-o,80-f)));const g=" ".repeat(f)+"^".repeat(m);i.message+=`:

${h}
${g}
`}};function Fa(u,{flow:a,indicator:i,next:c,offset:o,onError:f,parentIndent:h,startOnNewline:m}){let y=!1,g=m,S=m,v="",E="",_=!1,M=!1,O=null,R=null,L=null,K=null,U=null,Y=null,$=null;for(const q of u)switch(M&&(q.type!=="space"&&q.type!=="newline"&&q.type!=="comma"&&f(q.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),M=!1),O&&(g&&q.type!=="comment"&&q.type!=="newline"&&f(O,"TAB_AS_INDENT","Tabs are not allowed as indentation"),O=null),q.type){case"space":!a&&(i!=="doc-start"||(c==null?void 0:c.type)!=="flow-collection")&&q.source.includes("	")&&(O=q),S=!0;break;case"comment":{S||f(q,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const ee=q.source.substring(1)||" ";v?v+=E+ee:v=ee,E="",g=!1;break}case"newline":g?v?v+=q.source:(!Y||i!=="seq-item-ind")&&(y=!0):E+=q.source,g=!0,_=!0,(R||L)&&(K=q),S=!0;break;case"anchor":R&&f(q,"MULTIPLE_ANCHORS","A node can have at most one anchor"),q.source.endsWith(":")&&f(q.offset+q.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),R=q,$??($=q.offset),g=!1,S=!1,M=!0;break;case"tag":{L&&f(q,"MULTIPLE_TAGS","A node can have at most one tag"),L=q,$??($=q.offset),g=!1,S=!1,M=!0;break}case i:(R||L)&&f(q,"BAD_PROP_ORDER",`Anchors and tags must be after the ${q.source} indicator`),Y&&f(q,"UNEXPECTED_TOKEN",`Unexpected ${q.source} in ${a??"collection"}`),Y=q,g=i==="seq-item-ind"||i==="explicit-key-ind",S=!1;break;case"comma":if(a){U&&f(q,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`),U=q,g=!1,S=!1;break}default:f(q,"UNEXPECTED_TOKEN",`Unexpected ${q.type} token`),g=!1,S=!1}const X=u[u.length-1],H=X?X.offset+X.source.length:o;return M&&c&&c.type!=="space"&&c.type!=="newline"&&c.type!=="comma"&&(c.type!=="scalar"||c.source!=="")&&f(c.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),O&&(g&&O.indent<=h||(c==null?void 0:c.type)==="block-map"||(c==null?void 0:c.type)==="block-seq")&&f(O,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:U,found:Y,spaceBefore:y,comment:v,hasNewline:_,anchor:R,tag:L,newlineAfterProp:K,end:H,start:$??H}}function os(u){if(!u)return null;switch(u.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(u.source.includes(`
`))return!0;if(u.end){for(const a of u.end)if(a.type==="newline")return!0}return!1;case"flow-collection":for(const a of u.items){for(const i of a.start)if(i.type==="newline")return!0;if(a.sep){for(const i of a.sep)if(i.type==="newline")return!0}if(os(a.key)||os(a.value))return!0}return!1;default:return!0}}function Tf(u,a,i){if((a==null?void 0:a.type)==="flow-collection"){const c=a.end[0];c.indent===u&&(c.source==="]"||c.source==="}")&&os(a)&&i(c,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Qy(u,a,i){const{uniqueKeys:c}=u.options;if(c===!1)return!1;const o=typeof c=="function"?c:(f,h)=>f===h||Ue(f)&&Ue(h)&&f.value===h.value;return a.some(f=>o(f.key,i))}const Xp="All mapping items must start at the same column";function H2({composeNode:u,composeEmptyNode:a},i,c,o,f){var S;const h=(f==null?void 0:f.nodeClass)??Jt,m=new h(i.schema);i.atRoot&&(i.atRoot=!1);let y=c.offset,g=null;for(const v of c.items){const{start:E,key:_,sep:M,value:O}=v,R=Fa(E,{indicator:"explicit-key-ind",next:_??(M==null?void 0:M[0]),offset:y,onError:o,parentIndent:c.indent,startOnNewline:!0}),L=!R.found;if(L){if(_&&(_.type==="block-seq"?o(y,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in _&&_.indent!==c.indent&&o(y,"BAD_INDENT",Xp)),!R.anchor&&!R.tag&&!M){g=R.end,R.comment&&(m.comment?m.comment+=`
`+R.comment:m.comment=R.comment);continue}(R.newlineAfterProp||os(_))&&o(_??E[E.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else((S=R.found)==null?void 0:S.indent)!==c.indent&&o(y,"BAD_INDENT",Xp);i.atKey=!0;const K=R.end,U=_?u(i,_,R,o):a(i,K,E,null,R,o);i.schema.compat&&Tf(c.indent,_,o),i.atKey=!1,Qy(i,m.items,U)&&o(K,"DUPLICATE_KEY","Map keys must be unique");const Y=Fa(M??[],{indicator:"map-value-ind",next:O,offset:U.range[2],onError:o,parentIndent:c.indent,startOnNewline:!_||_.type==="block-scalar"});if(y=Y.end,Y.found){L&&((O==null?void 0:O.type)==="block-map"&&!Y.hasNewline&&o(y,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),i.options.strict&&R.start<Y.found.offset-1024&&o(U.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));const $=O?u(i,O,Y,o):a(i,y,M,null,Y,o);i.schema.compat&&Tf(c.indent,O,o),y=$.range[2];const X=new Nt(U,$);i.options.keepSourceTokens&&(X.srcToken=v),m.items.push(X)}else{L&&o(U.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),Y.comment&&(U.comment?U.comment+=`
`+Y.comment:U.comment=Y.comment);const $=new Nt(U);i.options.keepSourceTokens&&($.srcToken=v),m.items.push($)}}return g&&g<y&&o(g,"IMPOSSIBLE","Map comment with trailing content"),m.range=[c.offset,y,g??y],m}function G2({composeNode:u,composeEmptyNode:a},i,c,o,f){const h=(f==null?void 0:f.nodeClass)??Wl,m=new h(i.schema);i.atRoot&&(i.atRoot=!1),i.atKey&&(i.atKey=!1);let y=c.offset,g=null;for(const{start:S,value:v}of c.items){const E=Fa(S,{indicator:"seq-item-ind",next:v,offset:y,onError:o,parentIndent:c.indent,startOnNewline:!0});if(!E.found)if(E.anchor||E.tag||v)(v==null?void 0:v.type)==="block-seq"?o(E.end,"BAD_INDENT","All sequence items must start at the same column"):o(y,"MISSING_CHAR","Sequence item without - indicator");else{g=E.end,E.comment&&(m.comment=E.comment);continue}const _=v?u(i,v,E,o):a(i,E.end,S,null,E,o);i.schema.compat&&Tf(c.indent,v,o),y=_.range[2],m.items.push(_)}return m.range=[c.offset,y,g??y],m}function ps(u,a,i,c){let o="";if(u){let f=!1,h="";for(const m of u){const{source:y,type:g}=m;switch(g){case"space":f=!0;break;case"comment":{i&&!f&&c(m,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const S=y.substring(1)||" ";o?o+=h+S:o=S,h="";break}case"newline":o&&(h+=y),f=!0;break;default:c(m,"UNEXPECTED_TOKEN",`Unexpected ${g} at node end`)}a+=y.length}}return{comment:o,offset:a}}const df="Block collections are not allowed within flow collections",mf=u=>u&&(u.type==="block-map"||u.type==="block-seq");function Y2({composeNode:u,composeEmptyNode:a},i,c,o,f){var R;const h=c.start.source==="{",m=h?"flow map":"flow sequence",y=(f==null?void 0:f.nodeClass)??(h?Jt:Wl),g=new y(i.schema);g.flow=!0;const S=i.atRoot;S&&(i.atRoot=!1),i.atKey&&(i.atKey=!1);let v=c.offset+c.start.source.length;for(let L=0;L<c.items.length;++L){const K=c.items[L],{start:U,key:Y,sep:$,value:X}=K,H=Fa(U,{flow:m,indicator:"explicit-key-ind",next:Y??($==null?void 0:$[0]),offset:v,onError:o,parentIndent:c.indent,startOnNewline:!1});if(!H.found){if(!H.anchor&&!H.tag&&!$&&!X){L===0&&H.comma?o(H.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${m}`):L<c.items.length-1&&o(H.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${m}`),H.comment&&(g.comment?g.comment+=`
`+H.comment:g.comment=H.comment),v=H.end;continue}!h&&i.options.strict&&os(Y)&&o(Y,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(L===0)H.comma&&o(H.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${m}`);else if(H.comma||o(H.start,"MISSING_CHAR",`Missing , between ${m} items`),H.comment){let q="";e:for(const ee of U)switch(ee.type){case"comma":case"space":break;case"comment":q=ee.source.substring(1);break e;default:break e}if(q){let ee=g.items[g.items.length-1];Je(ee)&&(ee=ee.value??ee.key),ee.comment?ee.comment+=`
`+q:ee.comment=q,H.comment=H.comment.substring(q.length+1)}}if(!h&&!$&&!H.found){const q=X?u(i,X,H,o):a(i,H.end,$,null,H,o);g.items.push(q),v=q.range[2],mf(X)&&o(q.range,"BLOCK_IN_FLOW",df)}else{i.atKey=!0;const q=H.end,ee=Y?u(i,Y,H,o):a(i,q,U,null,H,o);mf(Y)&&o(ee.range,"BLOCK_IN_FLOW",df),i.atKey=!1;const re=Fa($??[],{flow:m,indicator:"map-value-ind",next:X,offset:ee.range[2],onError:o,parentIndent:c.indent,startOnNewline:!1});if(re.found){if(!h&&!H.found&&i.options.strict){if($)for(const Ae of $){if(Ae===re.found)break;if(Ae.type==="newline"){o(Ae,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}H.start<re.found.offset-1024&&o(re.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else X&&("source"in X&&((R=X.source)==null?void 0:R[0])===":"?o(X,"MISSING_CHAR",`Missing space after : in ${m}`):o(re.start,"MISSING_CHAR",`Missing , or : between ${m} items`));const _e=X?u(i,X,re,o):re.found?a(i,re.end,$,null,re,o):null;_e?mf(X)&&o(_e.range,"BLOCK_IN_FLOW",df):re.comment&&(ee.comment?ee.comment+=`
`+re.comment:ee.comment=re.comment);const pe=new Nt(ee,_e);if(i.options.keepSourceTokens&&(pe.srcToken=K),h){const Ae=g;Qy(i,Ae.items,ee)&&o(q,"DUPLICATE_KEY","Map keys must be unique"),Ae.items.push(pe)}else{const Ae=new Jt(i.schema);Ae.flow=!0,Ae.items.push(pe);const et=(_e??ee).range;Ae.range=[ee.range[0],et[1],et[2]],g.items.push(Ae)}v=_e?_e.range[2]:re.end}}const E=h?"}":"]",[_,...M]=c.end;let O=v;if((_==null?void 0:_.source)===E)O=_.offset+_.source.length;else{const L=m[0].toUpperCase()+m.substring(1),K=S?`${L} must end with a ${E}`:`${L} in block collection must be sufficiently indented and end with a ${E}`;o(v,S?"MISSING_CHAR":"BAD_INDENT",K),_&&_.source.length!==1&&M.unshift(_)}if(M.length>0){const L=ps(M,O,i.options.strict,o);L.comment&&(g.comment?g.comment+=`
`+L.comment:g.comment=L.comment),g.range=[c.offset,O,L.offset]}else g.range=[c.offset,O,O];return g}function gf(u,a,i,c,o,f){const h=i.type==="block-map"?H2(u,a,i,c,f):i.type==="block-seq"?G2(u,a,i,c,f):Y2(u,a,i,c,f),m=h.constructor;return o==="!"||o===m.tagName?(h.tag=m.tagName,h):(o&&(h.tag=o),h)}function K2(u,a,i,c,o){var E;const f=c.tag,h=f?a.directives.tagName(f.source,_=>o(f,"TAG_RESOLVE_FAILED",_)):null;if(i.type==="block-seq"){const{anchor:_,newlineAfterProp:M}=c,O=_&&f?_.offset>f.offset?_:f:_??f;O&&(!M||M.offset<O.offset)&&o(O,"MISSING_CHAR","Missing newline after block sequence props")}const m=i.type==="block-map"?"map":i.type==="block-seq"?"seq":i.start.source==="{"?"map":"seq";if(!f||!h||h==="!"||h===Jt.tagName&&m==="map"||h===Wl.tagName&&m==="seq")return gf(u,a,i,o,h);let y=a.schema.tags.find(_=>_.tag===h&&_.collection===m);if(!y){const _=a.schema.knownTags[h];if((_==null?void 0:_.collection)===m)a.schema.tags.push(Object.assign({},_,{default:!1})),y=_;else return _?o(f,"BAD_COLLECTION_TYPE",`${_.tag} used for ${m} collection, but expects ${_.collection??"scalar"}`,!0):o(f,"TAG_RESOLVE_FAILED",`Unresolved tag: ${h}`,!0),gf(u,a,i,o,h)}const g=gf(u,a,i,o,h,y),S=((E=y.resolve)==null?void 0:E.call(y,g,_=>o(f,"TAG_RESOLVE_FAILED",_),a.options))??g,v=Ze(S)?S:new se(S);return v.range=g.range,v.tag=h,y!=null&&y.format&&(v.format=y.format),v}function V2(u,a,i){const c=a.offset,o=Q2(a,u.options.strict,i);if(!o)return{value:"",type:null,comment:"",range:[c,c,c]};const f=o.mode===">"?se.BLOCK_FOLDED:se.BLOCK_LITERAL,h=a.source?$2(a.source):[];let m=h.length;for(let O=h.length-1;O>=0;--O){const R=h[O][1];if(R===""||R==="\r")m=O;else break}if(m===0){const O=o.chomp==="+"&&h.length>0?`
`.repeat(Math.max(1,h.length-1)):"";let R=c+o.length;return a.source&&(R+=a.source.length),{value:O,type:f,comment:o.comment,range:[c,R,R]}}let y=a.indent+o.indent,g=a.offset+o.length,S=0;for(let O=0;O<m;++O){const[R,L]=h[O];if(L===""||L==="\r")o.indent===0&&R.length>y&&(y=R.length);else{R.length<y&&i(g+R.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),o.indent===0&&(y=R.length),S=O,y===0&&!u.atRoot&&i(g,"BAD_INDENT","Block scalar values in collections must be indented");break}g+=R.length+L.length+1}for(let O=h.length-1;O>=m;--O)h[O][0].length>y&&(m=O+1);let v="",E="",_=!1;for(let O=0;O<S;++O)v+=h[O][0].slice(y)+`
`;for(let O=S;O<m;++O){let[R,L]=h[O];g+=R.length+L.length+1;const K=L[L.length-1]==="\r";if(K&&(L=L.slice(0,-1)),L&&R.length<y){const Y=`Block scalar lines must not be less indented than their ${o.indent?"explicit indentation indicator":"first line"}`;i(g-L.length-(K?2:1),"BAD_INDENT",Y),R=""}f===se.BLOCK_LITERAL?(v+=E+R.slice(y)+L,E=`
`):R.length>y||L[0]==="	"?(E===" "?E=`
`:!_&&E===`
`&&(E=`

`),v+=E+R.slice(y)+L,E=`
`,_=!0):L===""?E===`
`?v+=`
`:E=`
`:(v+=E+L,E=" ",_=!1)}switch(o.chomp){case"-":break;case"+":for(let O=m;O<h.length;++O)v+=`
`+h[O][0].slice(y);v[v.length-1]!==`
`&&(v+=`
`);break;default:v+=`
`}const M=c+o.length+a.source.length;return{value:v,type:f,comment:o.comment,range:[c,M,M]}}function Q2({offset:u,props:a},i,c){if(a[0].type!=="block-scalar-header")return c(a[0],"IMPOSSIBLE","Block scalar header not found"),null;const{source:o}=a[0],f=o[0];let h=0,m="",y=-1;for(let E=1;E<o.length;++E){const _=o[E];if(!m&&(_==="-"||_==="+"))m=_;else{const M=Number(_);!h&&M?h=M:y===-1&&(y=u+E)}}y!==-1&&c(y,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${o}`);let g=!1,S="",v=o.length;for(let E=1;E<a.length;++E){const _=a[E];switch(_.type){case"space":g=!0;case"newline":v+=_.source.length;break;case"comment":i&&!g&&c(_,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),v+=_.source.length,S=_.source.substring(1);break;case"error":c(_,"UNEXPECTED_TOKEN",_.message),v+=_.source.length;break;default:{const M=`Unexpected token in block scalar header: ${_.type}`;c(_,"UNEXPECTED_TOKEN",M);const O=_.source;O&&typeof O=="string"&&(v+=O.length)}}}return{mode:f,indent:h,chomp:m,comment:S,length:v}}function $2(u){const a=u.split(/\n( *)/),i=a[0],c=i.match(/^( *)/),f=[c!=null&&c[1]?[c[1],i.slice(c[1].length)]:["",i]];for(let h=1;h<a.length;h+=2)f.push([a[h],a[h+1]]);return f}function X2(u,a,i){const{offset:c,type:o,source:f,end:h}=u;let m,y;const g=(E,_,M)=>i(c+E,_,M);switch(o){case"scalar":m=se.PLAIN,y=Z2(f,g);break;case"single-quoted-scalar":m=se.QUOTE_SINGLE,y=J2(f,g);break;case"double-quoted-scalar":m=se.QUOTE_DOUBLE,y=I2(f,g);break;default:return i(u,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${o}`),{value:"",type:null,comment:"",range:[c,c+f.length,c+f.length]}}const S=c+f.length,v=ps(h,S,a,i);return{value:y,type:m,comment:v.comment,range:[c,S,v.offset]}}function Z2(u,a){let i="";switch(u[0]){case"	":i="a tab character";break;case",":i="flow indicator character ,";break;case"%":i="directive indicator character %";break;case"|":case">":{i=`block scalar indicator ${u[0]}`;break}case"@":case"`":{i=`reserved character ${u[0]}`;break}}return i&&a(0,"BAD_SCALAR_START",`Plain value cannot start with ${i}`),$y(u)}function J2(u,a){return(u[u.length-1]!=="'"||u.length===1)&&a(u.length,"MISSING_CHAR","Missing closing 'quote"),$y(u.slice(1,-1)).replace(/''/g,"'")}function $y(u){const a=/(.*?)\r?\n/sy;let i=a.exec(u);if(!i)return u;let c,o;try{c=new RegExp("(?<![ 	])[ 	]+$"),o=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{c=/[ \t]+$/,o=/^[ \t]+|[ \t]+$/g}let f=i[1].replace(c,""),h=" ",m=a.lastIndex;for(;i=a.exec(u);){const g=i[1].replace(o,"");g===""?h===`
`?f+=h:h=`
`:(f+=h+g,h=" "),m=a.lastIndex}const y=/[ \t]*(.*)/sy;return y.lastIndex=m,i=y.exec(u),f+h+((i==null?void 0:i[1])??"")}function I2(u,a){let i="";for(let c=1;c<u.length-1;++c){const o=u[c];if(!(o==="\r"&&u[c+1]===`
`))if(o===`
`){const{fold:f,offset:h}=W2(u,c);i+=f,c=h}else if(o==="\\"){let f=u[++c];const h=F2[f];if(h)i+=h;else if(f===`
`)for(f=u[c+1];f===" "||f==="	";)f=u[++c+1];else if(f==="\r"&&u[c+1]===`
`)for(f=u[++c+1];f===" "||f==="	";)f=u[++c+1];else if(f==="x"||f==="u"||f==="U"){const m=f==="x"?2:f==="u"?4:8;i+=P2(u,c+1,m,a),c+=m}else{const m=u.substr(c-1,2);a(c-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${m}`),i+=m}}else if(o===" "||o==="	"){const f=c;let h=u[c+1];for(;h===" "||h==="	";)h=u[++c+1];h!==`
`&&!(h==="\r"&&u[c+2]===`
`)&&(i+=c>f?u.slice(f,c+1):o)}else i+=o}return(u[u.length-1]!=='"'||u.length===1)&&a(u.length,"MISSING_CHAR",'Missing closing "quote'),i}function W2(u,a){let i="",c=u[a+1];for(;(c===" "||c==="	"||c===`
`||c==="\r")&&!(c==="\r"&&u[a+2]!==`
`);)c===`
`&&(i+=`
`),a+=1,c=u[a+1];return i||(i=" "),{fold:i,offset:a}}const F2={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"",_:" ",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function P2(u,a,i,c){const o=u.substr(a,i),h=o.length===i&&/^[0-9a-fA-F]+$/.test(o)?parseInt(o,16):NaN;try{return String.fromCodePoint(h)}catch{const m=u.substr(a-2,i+2);return c(a-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${m}`),m}}function Xy(u,a,i,c){const{value:o,type:f,comment:h,range:m}=a.type==="block-scalar"?V2(u,a,c):X2(a,u.options.strict,c),y=i?u.directives.tagName(i.source,v=>c(i,"TAG_RESOLVE_FAILED",v)):null;let g;u.options.stringKeys&&u.atKey?g=u.schema[Nn]:y?g=eE(u.schema,o,y,i,c):a.type==="scalar"?g=tE(u,o,a,c):g=u.schema[Nn];let S;try{const v=g.resolve(o,E=>c(i??a,"TAG_RESOLVE_FAILED",E),u.options);S=Ue(v)?v:new se(v)}catch(v){const E=v instanceof Error?v.message:String(v);c(i??a,"TAG_RESOLVE_FAILED",E),S=new se(o)}return S.range=m,S.source=o,f&&(S.type=f),y&&(S.tag=y),g.format&&(S.format=g.format),h&&(S.comment=h),S}function eE(u,a,i,c,o){var m;if(i==="!")return u[Nn];const f=[];for(const y of u.tags)if(!y.collection&&y.tag===i)if(y.default&&y.test)f.push(y);else return y;for(const y of f)if((m=y.test)!=null&&m.test(a))return y;const h=u.knownTags[i];return h&&!h.collection?(u.tags.push(Object.assign({},h,{default:!1,test:void 0})),h):(o(c,"TAG_RESOLVE_FAILED",`Unresolved tag: ${i}`,i!=="tag:yaml.org,2002:str"),u[Nn])}function tE({atKey:u,directives:a,schema:i},c,o,f){const h=i.tags.find(m=>{var y;return(m.default===!0||u&&m.default==="key")&&((y=m.test)==null?void 0:y.test(c))})||i[Nn];if(i.compat){const m=i.compat.find(y=>{var g;return y.default&&((g=y.test)==null?void 0:g.test(c))})??i[Nn];if(h.tag!==m.tag){const y=a.tagString(h.tag),g=a.tagString(m.tag),S=`Value may be parsed as either ${y} or ${g}`;f(o,"TAG_RESOLVE_FAILED",S,!0)}}return h}function nE(u,a,i){if(a){i??(i=a.length);for(let c=i-1;c>=0;--c){let o=a[c];switch(o.type){case"space":case"comment":case"newline":u-=o.source.length;continue}for(o=a[++c];(o==null?void 0:o.type)==="space";)u+=o.source.length,o=a[++c];break}}return u}const lE={composeNode:Zy,composeEmptyNode:Ff};function Zy(u,a,i,c){const o=u.atKey,{spaceBefore:f,comment:h,anchor:m,tag:y}=i;let g,S=!0;switch(a.type){case"alias":g=aE(u,a,c),(m||y)&&c(a,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":g=Xy(u,a,y,c),m&&(g.anchor=m.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{g=K2(lE,u,a,i,c),m&&(g.anchor=m.source.substring(1))}catch(v){const E=v instanceof Error?v.message:String(v);c(a,"RESOURCE_EXHAUSTION",E)}break;default:{const v=a.type==="error"?a.message:`Unsupported token (type: ${a.type})`;c(a,"UNEXPECTED_TOKEN",v),S=!1}}return g??(g=Ff(u,a.offset,void 0,null,i,c)),m&&g.anchor===""&&c(m,"BAD_ALIAS","Anchor cannot be an empty string"),o&&u.options.stringKeys&&(!Ue(g)||typeof g.value!="string"||g.tag&&g.tag!=="tag:yaml.org,2002:str")&&c(y??a,"NON_STRING_KEY","With stringKeys, all keys must be strings"),f&&(g.spaceBefore=!0),h&&(a.type==="scalar"&&a.source===""?g.comment=h:g.commentBefore=h),u.options.keepSourceTokens&&S&&(g.srcToken=a),g}function Ff(u,a,i,c,{spaceBefore:o,comment:f,anchor:h,tag:m,end:y},g){const S={type:"scalar",offset:nE(a,i,c),indent:-1,source:""},v=Xy(u,S,m,g);return h&&(v.anchor=h.source.substring(1),v.anchor===""&&g(h,"BAD_ALIAS","Anchor cannot be an empty string")),o&&(v.spaceBefore=!0),f&&(v.comment=f,v.range[2]=y),v}function aE({options:u},{offset:a,source:i,end:c},o){const f=new Hf(i.substring(1));f.source===""&&o(a,"BAD_ALIAS","Alias cannot be an empty string"),f.source.endsWith(":")&&o(a+i.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);const h=a+i.length,m=ps(c,h,u.strict,o);return f.range=[a,h,m.offset],m.comment&&(f.comment=m.comment),f}function iE(u,a,{offset:i,start:c,value:o,end:f},h){const m=Object.assign({_directives:a},u),y=new Ec(void 0,m),g={atKey:!1,atRoot:!0,directives:y.directives,options:y.options,schema:y.schema},S=Fa(c,{indicator:"doc-start",next:o??(f==null?void 0:f[0]),offset:i,onError:h,parentIndent:0,startOnNewline:!0});S.found&&(y.directives.docStart=!0,o&&(o.type==="block-map"||o.type==="block-seq")&&!S.hasNewline&&h(S.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),y.contents=o?Zy(g,o,S,h):Ff(g,S.end,c,null,S,h);const v=y.contents.range[2],E=ps(f,v,!1,h);return E.comment&&(y.comment=E.comment),y.range=[i,v,E.offset],y}function ns(u){if(typeof u=="number")return[u,u+1];if(Array.isArray(u))return u.length===2?u:[u[0],u[1]];const{offset:a,source:i}=u;return[a,a+(typeof i=="string"?i.length:1)]}function Zp(u){var o;let a="",i=!1,c=!1;for(let f=0;f<u.length;++f){const h=u[f];switch(h[0]){case"#":a+=(a===""?"":c?`

`:`
`)+(h.substring(1)||" "),i=!0,c=!1;break;case"%":((o=u[f+1])==null?void 0:o[0])!=="#"&&(f+=1),i=!1;break;default:i||(c=!0),i=!1}}return{comment:a,afterEmptyLine:c}}class sE{constructor(a={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(i,c,o,f)=>{const h=ns(i);f?this.warnings.push(new U2(h,c,o)):this.errors.push(new is(h,c,o))},this.directives=new St({version:a.version||"1.2"}),this.options=a}decorate(a,i){const{comment:c,afterEmptyLine:o}=Zp(this.prelude);if(c){const f=a.contents;if(i)a.comment=a.comment?`${a.comment}
${c}`:c;else if(o||a.directives.docStart||!f)a.commentBefore=c;else if(Xe(f)&&!f.flow&&f.items.length>0){let h=f.items[0];Je(h)&&(h=h.key);const m=h.commentBefore;h.commentBefore=m?`${c}
${m}`:c}else{const h=f.commentBefore;f.commentBefore=h?`${c}
${h}`:c}}if(i){for(let f=0;f<this.errors.length;++f)a.errors.push(this.errors[f]);for(let f=0;f<this.warnings.length;++f)a.warnings.push(this.warnings[f])}else a.errors=this.errors,a.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Zp(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(a,i=!1,c=-1){for(const o of a)yield*this.next(o);yield*this.end(i,c)}*next(a){switch(a.type){case"directive":this.directives.add(a.source,(i,c,o)=>{const f=ns(a);f[0]+=i,this.onError(f,"BAD_DIRECTIVE",c,o)}),this.prelude.push(a.source),this.atDirectives=!0;break;case"document":{const i=iE(this.options,this.directives,a,this.onError);this.atDirectives&&!i.directives.docStart&&this.onError(a,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(i,!1),this.doc&&(yield this.doc),this.doc=i,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(a.source);break;case"error":{const i=a.source?`${a.message}: ${JSON.stringify(a.source)}`:a.message,c=new is(ns(a),"UNEXPECTED_TOKEN",i);this.atDirectives||!this.doc?this.errors.push(c):this.doc.errors.push(c);break}case"doc-end":{if(!this.doc){const c="Unexpected doc-end without preceding document";this.errors.push(new is(ns(a),"UNEXPECTED_TOKEN",c));break}this.doc.directives.docEnd=!0;const i=ps(a.end,a.offset+a.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),i.comment){const c=this.doc.comment;this.doc.comment=c?`${c}
${i.comment}`:i.comment}this.doc.range[2]=i.offset;break}default:this.errors.push(new is(ns(a),"UNEXPECTED_TOKEN",`Unsupported token ${a.type}`))}}*end(a=!1,i=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(a){const c=Object.assign({_directives:this.directives},this.options),o=new Ec(void 0,c);this.atDirectives&&this.onError(i,"MISSING_CHAR","Missing directives-end indicator line"),o.range=[0,i,i],this.decorate(o,!1),yield o}}}const Jy="\uFEFF",Iy="",Wy="",xf="";function uE(u){switch(u){case Jy:return"byte-order-mark";case Iy:return"doc-mode";case Wy:return"flow-error-end";case xf:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(u[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function sn(u){switch(u){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}const Jp=new Set("0123456789ABCDEFabcdef"),cE=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Fu=new Set(",[]{}"),rE=new Set(` ,[]{}
\r	`),pf=u=>!u||rE.has(u);class oE{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(a,i=!1){if(a){if(typeof a!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+a:a,this.lineEndPos=null}this.atEnd=!i;let c=this.next??"stream";for(;c&&(i||this.hasChars(1));)c=yield*this.parseNext(c)}atLineEnd(){let a=this.pos,i=this.buffer[a];for(;i===" "||i==="	";)i=this.buffer[++a];return!i||i==="#"||i===`
`?!0:i==="\r"?this.buffer[a+1]===`
`:!1}charAt(a){return this.buffer[this.pos+a]}continueScalar(a){let i=this.buffer[a];if(this.indentNext>0){let c=0;for(;i===" ";)i=this.buffer[++c+a];if(i==="\r"){const o=this.buffer[c+a+1];if(o===`
`||!o&&!this.atEnd)return a+c+1}return i===`
`||c>=this.indentNext||!i&&!this.atEnd?a+c:-1}if(i==="-"||i==="."){const c=this.buffer.substr(a,3);if((c==="---"||c==="...")&&sn(this.buffer[a+3]))return-1}return a}getLine(){let a=this.lineEndPos;return(typeof a!="number"||a!==-1&&a<this.pos)&&(a=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=a),a===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[a-1]==="\r"&&(a-=1),this.buffer.substring(this.pos,a))}hasChars(a){return this.pos+a<=this.buffer.length}setNext(a){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=a,null}peek(a){return this.buffer.substr(this.pos,a)}*parseNext(a){switch(a){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let a=this.getLine();if(a===null)return this.setNext("stream");if(a[0]===Jy&&(yield*this.pushCount(1),a=a.substring(1)),a[0]==="%"){let i=a.length,c=a.indexOf("#");for(;c!==-1;){const f=a[c-1];if(f===" "||f==="	"){i=c-1;break}else c=a.indexOf("#",c+1)}for(;;){const f=a[i-1];if(f===" "||f==="	")i-=1;else break}const o=(yield*this.pushCount(i))+(yield*this.pushSpaces(!0));return yield*this.pushCount(a.length-o),this.pushNewline(),"stream"}if(this.atLineEnd()){const i=yield*this.pushSpaces(!0);return yield*this.pushCount(a.length-i),yield*this.pushNewline(),"stream"}return yield Iy,yield*this.parseLineStart()}*parseLineStart(){const a=this.charAt(0);if(!a&&!this.atEnd)return this.setNext("line-start");if(a==="-"||a==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");const i=this.peek(3);if((i==="---"||i==="...")&&sn(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,i==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!sn(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){const[a,i]=this.peek(2);if(!i&&!this.atEnd)return this.setNext("block-start");if((a==="-"||a==="?"||a===":")&&sn(i)){const c=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=c,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);const a=this.getLine();if(a===null)return this.setNext("doc");let i=yield*this.pushIndicators();switch(a[i]){case"#":yield*this.pushCount(a.length-i);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(pf),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return i+=yield*this.parseBlockScalarHeader(),i+=yield*this.pushSpaces(!0),yield*this.pushCount(a.length-i),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let a,i,c=-1;do a=yield*this.pushNewline(),a>0?(i=yield*this.pushSpaces(!1),this.indentValue=c=i):i=0,i+=yield*this.pushSpaces(!0);while(a+i>0);const o=this.getLine();if(o===null)return this.setNext("flow");if((c!==-1&&c<this.indentNext&&o[0]!=="#"||c===0&&(o.startsWith("---")||o.startsWith("..."))&&sn(o[3]))&&!(c===this.indentNext-1&&this.flowLevel===1&&(o[0]==="]"||o[0]==="}")))return this.flowLevel=0,yield Wy,yield*this.parseLineStart();let f=0;for(;o[f]===",";)f+=yield*this.pushCount(1),f+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(f+=yield*this.pushIndicators(),o[f]){case void 0:return"flow";case"#":return yield*this.pushCount(o.length-f),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(pf),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{const h=this.charAt(1);if(this.flowKey||sn(h)||h===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){const a=this.charAt(0);let i=this.buffer.indexOf(a,this.pos+1);if(a==="'")for(;i!==-1&&this.buffer[i+1]==="'";)i=this.buffer.indexOf("'",i+2);else for(;i!==-1;){let f=0;for(;this.buffer[i-1-f]==="\\";)f+=1;if(f%2===0)break;i=this.buffer.indexOf('"',i+1)}const c=this.buffer.substring(0,i);let o=c.indexOf(`
`,this.pos);if(o!==-1){for(;o!==-1;){const f=this.continueScalar(o+1);if(f===-1)break;o=c.indexOf(`
`,f)}o!==-1&&(i=o-(c[o-1]==="\r"?2:1))}if(i===-1){if(!this.atEnd)return this.setNext("quoted-scalar");i=this.buffer.length}return yield*this.pushToIndex(i+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let a=this.pos;for(;;){const i=this.buffer[++a];if(i==="+")this.blockScalarKeep=!0;else if(i>"0"&&i<="9")this.blockScalarIndent=Number(i)-1;else if(i!=="-")break}return yield*this.pushUntil(i=>sn(i)||i==="#")}*parseBlockScalar(){let a=this.pos-1,i=0,c;e:for(let f=this.pos;c=this.buffer[f];++f)switch(c){case" ":i+=1;break;case`
`:a=f,i=0;break;case"\r":{const h=this.buffer[f+1];if(!h&&!this.atEnd)return this.setNext("block-scalar");if(h===`
`)break}default:break e}if(!c&&!this.atEnd)return this.setNext("block-scalar");if(i>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=i:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{const f=this.continueScalar(a+1);if(f===-1)break;a=this.buffer.indexOf(`
`,f)}while(a!==-1);if(a===-1){if(!this.atEnd)return this.setNext("block-scalar");a=this.buffer.length}}let o=a+1;for(c=this.buffer[o];c===" ";)c=this.buffer[++o];if(c==="	"){for(;c==="	"||c===" "||c==="\r"||c===`
`;)c=this.buffer[++o];a=o-1}else if(!this.blockScalarKeep)do{let f=a-1,h=this.buffer[f];h==="\r"&&(h=this.buffer[--f]);const m=f;for(;h===" ";)h=this.buffer[--f];if(h===`
`&&f>=this.pos&&f+1+i>m)a=f;else break}while(!0);return yield xf,yield*this.pushToIndex(a+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){const a=this.flowLevel>0;let i=this.pos-1,c=this.pos-1,o;for(;o=this.buffer[++c];)if(o===":"){const f=this.buffer[c+1];if(sn(f)||a&&Fu.has(f))break;i=c}else if(sn(o)){let f=this.buffer[c+1];if(o==="\r"&&(f===`
`?(c+=1,o=`
`,f=this.buffer[c+1]):i=c),f==="#"||a&&Fu.has(f))break;if(o===`
`){const h=this.continueScalar(c+1);if(h===-1)break;c=Math.max(c,h-2)}}else{if(a&&Fu.has(o))break;i=c}return!o&&!this.atEnd?this.setNext("plain-scalar"):(yield xf,yield*this.pushToIndex(i+1,!0),a?"flow":"doc")}*pushCount(a){return a>0?(yield this.buffer.substr(this.pos,a),this.pos+=a,a):0}*pushToIndex(a,i){const c=this.buffer.slice(this.pos,a);return c?(yield c,this.pos+=c.length,c.length):(i&&(yield""),0)}*pushIndicators(){let a=0;e:for(;;){switch(this.charAt(0)){case"!":a+=yield*this.pushTag(),a+=yield*this.pushSpaces(!0);continue e;case"&":a+=yield*this.pushUntil(pf),a+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{const i=this.flowLevel>0,c=this.charAt(1);if(sn(c)||i&&Fu.has(c)){i?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,a+=yield*this.pushCount(1),a+=yield*this.pushSpaces(!0);continue e}}}break e}return a}*pushTag(){if(this.charAt(1)==="<"){let a=this.pos+2,i=this.buffer[a];for(;!sn(i)&&i!==">";)i=this.buffer[++a];return yield*this.pushToIndex(i===">"?a+1:a,!1)}else{let a=this.pos+1,i=this.buffer[a];for(;i;)if(cE.has(i))i=this.buffer[++a];else if(i==="%"&&Jp.has(this.buffer[a+1])&&Jp.has(this.buffer[a+2]))i=this.buffer[a+=3];else break;return yield*this.pushToIndex(a,!1)}}*pushNewline(){const a=this.buffer[this.pos];return a===`
`?yield*this.pushCount(1):a==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(a){let i=this.pos-1,c;do c=this.buffer[++i];while(c===" "||a&&c==="	");const o=i-this.pos;return o>0&&(yield this.buffer.substr(this.pos,o),this.pos=i),o}*pushUntil(a){let i=this.pos,c=this.buffer[i];for(;!a(c);)c=this.buffer[++i];return yield*this.pushToIndex(i,!1)}}class fE{constructor(){this.lineStarts=[],this.addNewLine=a=>this.lineStarts.push(a),this.linePos=a=>{let i=0,c=this.lineStarts.length;for(;i<c;){const f=i+c>>1;this.lineStarts[f]<a?i=f+1:c=f}if(this.lineStarts[i]===a)return{line:i+1,col:1};if(i===0)return{line:0,col:a};const o=this.lineStarts[i-1];return{line:i,col:a-o+1}}}}function vl(u,a){for(let i=0;i<u.length;++i)if(u[i].type===a)return!0;return!1}function Ip(u){for(let a=0;a<u.length;++a)switch(u[a].type){case"space":case"comment":case"newline":break;default:return a}return-1}function Fy(u){switch(u==null?void 0:u.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Pu(u){switch(u.type){case"document":return u.start;case"block-map":{const a=u.items[u.items.length-1];return a.sep??a.start}case"block-seq":return u.items[u.items.length-1].start;default:return[]}}function Qa(u){var i;if(u.length===0)return[];let a=u.length;e:for(;--a>=0;)switch(u[a].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;((i=u[++a])==null?void 0:i.type)==="space";);return u.splice(a,u.length)}function rc(u,a){if(a.length<1e5)Array.prototype.push.apply(u,a);else for(let i=0;i<a.length;++i)u.push(a[i])}function Wp(u){if(u.start.type==="flow-seq-start")for(const a of u.items)a.sep&&!a.value&&!vl(a.start,"explicit-key-ind")&&!vl(a.sep,"map-value-ind")&&(a.key&&(a.value=a.key),delete a.key,Fy(a.value)?a.value.end?rc(a.value.end,a.sep):a.value.end=a.sep:rc(a.start,a.sep),delete a.sep)}class hE{constructor(a){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new oE,this.onNewLine=a}*parse(a,i=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(const c of this.lexer.lex(a,i))yield*this.next(c);i||(yield*this.end())}*next(a){if(this.source=a,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=a.length;return}const i=uE(a);if(i)if(i==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=i,yield*this.step(),i){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+a.length);break;case"space":this.atNewLine&&a[0]===" "&&(this.indent+=a.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=a.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=a.length}else{const c=`Not a YAML token: ${a}`;yield*this.pop({type:"error",offset:this.offset,message:c,source:a}),this.offset+=a.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){const a=this.peek(1);if(this.type==="doc-end"&&(a==null?void 0:a.type)!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!a)return yield*this.stream();switch(a.type){case"document":return yield*this.document(a);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(a);case"block-scalar":return yield*this.blockScalar(a);case"block-map":return yield*this.blockMap(a);case"block-seq":return yield*this.blockSequence(a);case"flow-collection":return yield*this.flowCollection(a);case"doc-end":return yield*this.documentEnd(a)}yield*this.pop()}peek(a){return this.stack[this.stack.length-a]}*pop(a){const i=a??this.stack.pop();if(!i)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield i;else{const c=this.peek(1);switch(i.type==="block-scalar"?i.indent="indent"in c?c.indent:0:i.type==="flow-collection"&&c.type==="document"&&(i.indent=0),i.type==="flow-collection"&&Wp(i),c.type){case"document":c.value=i;break;case"block-scalar":c.props.push(i);break;case"block-map":{const o=c.items[c.items.length-1];if(o.value){c.items.push({start:[],key:i,sep:[]}),this.onKeyLine=!0;return}else if(o.sep)o.value=i;else{Object.assign(o,{key:i,sep:[]}),this.onKeyLine=!o.explicitKey;return}break}case"block-seq":{const o=c.items[c.items.length-1];o.value?c.items.push({start:[],value:i}):o.value=i;break}case"flow-collection":{const o=c.items[c.items.length-1];!o||o.value?c.items.push({start:[],key:i,sep:[]}):o.sep?o.value=i:Object.assign(o,{key:i,sep:[]});return}default:yield*this.pop(),yield*this.pop(i)}if((c.type==="document"||c.type==="block-map"||c.type==="block-seq")&&(i.type==="block-map"||i.type==="block-seq")){const o=i.items[i.items.length-1];o&&!o.sep&&!o.value&&o.start.length>0&&Ip(o.start)===-1&&(i.indent===0||o.start.every(f=>f.type!=="comment"||f.indent<i.indent))&&(c.type==="document"?c.end=o.start:c.items.push({start:o.start}),i.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{const a={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&a.start.push(this.sourceToken),this.stack.push(a);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(a){if(a.value)return yield*this.lineEnd(a);switch(this.type){case"doc-start":{Ip(a.start)!==-1?(yield*this.pop(),yield*this.step()):a.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":a.start.push(this.sourceToken);return}const i=this.startBlockValue(a);i?this.stack.push(i):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(a){if(this.type==="map-value-ind"){const i=Pu(this.peek(2)),c=Qa(i);let o;a.end?(o=a.end,o.push(this.sourceToken),delete a.end):o=[this.sourceToken];const f={type:"block-map",offset:a.offset,indent:a.indent,items:[{start:c,key:a,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=f}else yield*this.lineEnd(a)}*blockScalar(a){switch(this.type){case"space":case"comment":case"newline":a.props.push(this.sourceToken);return;case"scalar":if(a.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let i=this.source.indexOf(`
`)+1;for(;i!==0;)this.onNewLine(this.offset+i),i=this.source.indexOf(`
`,i)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(a){var c;const i=a.items[a.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,i.value){const o="end"in i.value?i.value.end:void 0,f=Array.isArray(o)?o[o.length-1]:void 0;(f==null?void 0:f.type)==="comment"?o==null||o.push(this.sourceToken):a.items.push({start:[this.sourceToken]})}else i.sep?i.sep.push(this.sourceToken):i.start.push(this.sourceToken);return;case"space":case"comment":if(i.value)a.items.push({start:[this.sourceToken]});else if(i.sep)i.sep.push(this.sourceToken);else{if(this.atIndentedComment(i.start,a.indent)){const o=a.items[a.items.length-2],f=(c=o==null?void 0:o.value)==null?void 0:c.end;if(Array.isArray(f)){rc(f,i.start),f.push(this.sourceToken),a.items.pop();return}}i.start.push(this.sourceToken)}return}if(this.indent>=a.indent){const o=!this.onKeyLine&&this.indent===a.indent,f=o&&(i.sep||i.explicitKey)&&this.type!=="seq-item-ind";let h=[];if(f&&i.sep&&!i.value){const m=[];for(let y=0;y<i.sep.length;++y){const g=i.sep[y];switch(g.type){case"newline":m.push(y);break;case"space":break;case"comment":g.indent>a.indent&&(m.length=0);break;default:m.length=0}}m.length>=2&&(h=i.sep.splice(m[1]))}switch(this.type){case"anchor":case"tag":f||i.value?(h.push(this.sourceToken),a.items.push({start:h}),this.onKeyLine=!0):i.sep?i.sep.push(this.sourceToken):i.start.push(this.sourceToken);return;case"explicit-key-ind":!i.sep&&!i.explicitKey?(i.start.push(this.sourceToken),i.explicitKey=!0):f||i.value?(h.push(this.sourceToken),a.items.push({start:h,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(i.explicitKey)if(i.sep)if(i.value)a.items.push({start:[],key:null,sep:[this.sourceToken]});else if(vl(i.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:h,key:null,sep:[this.sourceToken]}]});else if(Fy(i.key)&&!vl(i.sep,"newline")){const m=Qa(i.start),y=i.key,g=i.sep;g.push(this.sourceToken),delete i.key,delete i.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:m,key:y,sep:g}]})}else h.length>0?i.sep=i.sep.concat(h,this.sourceToken):i.sep.push(this.sourceToken);else if(vl(i.start,"newline"))Object.assign(i,{key:null,sep:[this.sourceToken]});else{const m=Qa(i.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:m,key:null,sep:[this.sourceToken]}]})}else i.sep?i.value||f?a.items.push({start:h,key:null,sep:[this.sourceToken]}):vl(i.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):i.sep.push(this.sourceToken):Object.assign(i,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const m=this.flowScalar(this.type);f||i.value?(a.items.push({start:h,key:m,sep:[]}),this.onKeyLine=!0):i.sep?this.stack.push(m):(Object.assign(i,{key:m,sep:[]}),this.onKeyLine=!0);return}default:{const m=this.startBlockValue(a);if(m){if(m.type==="block-seq"){if(!i.explicitKey&&i.sep&&!vl(i.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&a.items.push({start:h});this.stack.push(m);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(a){var c;const i=a.items[a.items.length-1];switch(this.type){case"newline":if(i.value){const o="end"in i.value?i.value.end:void 0,f=Array.isArray(o)?o[o.length-1]:void 0;(f==null?void 0:f.type)==="comment"?o==null||o.push(this.sourceToken):a.items.push({start:[this.sourceToken]})}else i.start.push(this.sourceToken);return;case"space":case"comment":if(i.value)a.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(i.start,a.indent)){const o=a.items[a.items.length-2],f=(c=o==null?void 0:o.value)==null?void 0:c.end;if(Array.isArray(f)){rc(f,i.start),f.push(this.sourceToken),a.items.pop();return}}i.start.push(this.sourceToken)}return;case"anchor":case"tag":if(i.value||this.indent<=a.indent)break;i.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==a.indent)break;i.value||vl(i.start,"seq-item-ind")?a.items.push({start:[this.sourceToken]}):i.start.push(this.sourceToken);return}if(this.indent>a.indent){const o=this.startBlockValue(a);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(a){const i=a.items[a.items.length-1];if(this.type==="flow-error-end"){let c;do yield*this.pop(),c=this.peek(1);while((c==null?void 0:c.type)==="flow-collection")}else if(a.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!i||i.sep?a.items.push({start:[this.sourceToken]}):i.start.push(this.sourceToken);return;case"map-value-ind":!i||i.value?a.items.push({start:[],key:null,sep:[this.sourceToken]}):i.sep?i.sep.push(this.sourceToken):Object.assign(i,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!i||i.value?a.items.push({start:[this.sourceToken]}):i.sep?i.sep.push(this.sourceToken):i.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const o=this.flowScalar(this.type);!i||i.value?a.items.push({start:[],key:o,sep:[]}):i.sep?this.stack.push(o):Object.assign(i,{key:o,sep:[]});return}case"flow-map-end":case"flow-seq-end":a.end.push(this.sourceToken);return}const c=this.startBlockValue(a);c?this.stack.push(c):(yield*this.pop(),yield*this.step())}else{const c=this.peek(2);if(c.type==="block-map"&&(this.type==="map-value-ind"&&c.indent===a.indent||this.type==="newline"&&!c.items[c.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&c.type!=="flow-collection"){const o=Pu(c),f=Qa(o);Wp(a);const h=a.end.splice(1,a.end.length);h.push(this.sourceToken);const m={type:"block-map",offset:a.offset,indent:a.indent,items:[{start:f,key:a,sep:h}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=m}else yield*this.lineEnd(a)}}flowScalar(a){if(this.onNewLine){let i=this.source.indexOf(`
`)+1;for(;i!==0;)this.onNewLine(this.offset+i),i=this.source.indexOf(`
`,i)+1}return{type:a,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(a){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;const i=Pu(a),c=Qa(i);return c.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:c,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;const i=Pu(a),c=Qa(i);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:c,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(a,i){return this.type!=="comment"||this.indent<=i?!1:a.every(c=>c.type==="newline"||c.type==="space")}*documentEnd(a){this.type!=="doc-mode"&&(a.end?a.end.push(this.sourceToken):a.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(a){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:a.end?a.end.push(this.sourceToken):a.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}}function dE(u){const a=u.prettyErrors!==!1;return{lineCounter:u.lineCounter||a&&new fE||null,prettyErrors:a}}function mE(u,a={}){const{lineCounter:i,prettyErrors:c}=dE(a),o=new hE(i==null?void 0:i.addNewLine),f=new sE(a);let h=null;for(const m of f.compose(o.parse(u),!0,u.length))if(!h)h=m;else if(h.options.logLevel!=="silent"){h.errors.push(new is(m.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return c&&i&&(h.errors.forEach($p(u,i)),h.warnings.forEach($p(u,i))),h}function gE(u,a,i){let c;const o=mE(u,i);if(!o)return null;if(o.warnings.forEach(f=>ky(o.options.logLevel,f)),o.errors.length>0){if(o.options.logLevel!=="silent")throw o.errors[0];o.errors=[]}return o.toJS(Object.assign({reviver:c},i))}const pE=Object.assign({"../../content/entries/characters/furina.md":yv,"../../content/entries/characters/nahida.md":bv,"../../content/entries/characters/neuvillette.md":vv,"../../content/entries/characters/raiden-ei.md":Sv,"../../content/entries/characters/traveler.md":Ev,"../../content/entries/characters/venti.md":Nv,"../../content/entries/characters/wanderer.md":_v,"../../content/entries/characters/zhongli.md":kv,"../../content/entries/concepts/descenders.md":wv,"../../content/entries/concepts/erosion.md":Tv,"../../content/entries/concepts/fatui.md":xv,"../../content/entries/concepts/forbidden-knowledge.md":Av,"../../content/entries/concepts/heavenly-principles.md":Ov,"../../content/entries/concepts/primordial-sea.md":zv,"../../content/entries/concepts/the-seven.md":Cv,"../../content/entries/items/akasha-terminal.md":jv,"../../content/entries/items/before-sun-and-moon.md":Mv,"../../content/entries/items/gnosis.md":Rv,"../../content/entries/items/sword-of-narzissenkreuz.md":Bv,"../../content/entries/items/vision.md":Dv,"../../content/entries/locations/enkanomiya.md":qv,"../../content/entries/locations/irminsul.md":Lv,"../../content/entries/locations/khaenriah.md":Uv,"../../content/entries/locations/ochkanatlan-and-sacred-mountain.md":Hv,"../../content/entries/locations/teyvat.md":Gv,"../../content/entries/locations/the-chasm.md":Yv,"../../content/entries/locations/tsurumi-island.md":Kv,"../../content/entries/npcs/alain-guillotin.md":Vv,"../../content/entries/npcs/ann-and-mary-ann.md":Qv,"../../content/entries/npcs/arama.md":$v,"../../content/entries/npcs/bona-and-kukulkan.md":Xv,"../../content/entries/npcs/capitano.md":Zv,"../../content/entries/npcs/cassiodor.md":Jv,"../../content/entries/npcs/caterpillar.md":Iv,"../../content/entries/npcs/dainsleif.md":Wv,"../../content/entries/npcs/enjou.md":Fv,"../../content/entries/npcs/fujin.md":Pv,"../../content/entries/npcs/jeht.md":eS,"../../content/entries/npcs/kazari.md":tS,"../../content/entries/npcs/liloupar.md":nS,"../../content/entries/npcs/lingyuan.md":lS,"../../content/entries/npcs/little-one.md":aS,"../../content/entries/npcs/nasejuna.md":iS,"../../content/entries/npcs/och-kan.md":sS,"../../content/entries/npcs/rana.md":uS,"../../content/entries/npcs/rene.md":cS,"../../content/entries/npcs/rukkhadevata.md":rS,"../../content/entries/npcs/ruu.md":oS,"../../content/entries/npcs/scylla-and-remus.md":fS,"../../content/entries/npcs/seymour.md":hS,"../../content/entries/npcs/sorush.md":dS,"../../content/entries/npcs/zhiqiong.md":mS,"../../content/entries/quests/aranyaka.md":gS,"../../content/entries/quests/between-pledge-and-forgottance.md":pS,"../../content/entries/quests/canticles-of-harmony.md":yS,"../../content/entries/quests/chenyu-blessings.md":bS,"../../content/entries/quests/golden-slumber-bilqis.md":vS,"../../content/entries/quests/khvarena-of-good-and-evil.md":SS,"../../content/entries/quests/masquerade-of-the-guilty.md":ES,"../../content/entries/quests/narzissenkreuz-questline.md":NS,"../../content/entries/quests/sacred-sakura-cleansing.md":_S});function yE(u,a){const i=u.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!i)throw new Error(`Missing YAML frontmatter in ${a}`);const c=i[1].replace(/^(\s*[^:\n#]+:\s*)(\[\[.+)$/gm,(h,m,y)=>`${m}${JSON.stringify(y.trim())}`),o=gE(c),f=i[2].trim();return{frontmatter:o,body:f}}function Fp(u){return u.trim().toLowerCase().replace(/[^\u4e00-\u9fa5a-z0-9\s-]/g,"").replace(/\s+/g,"-")}function El(u){return u.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let yf=null;function bE(){const u=Object.entries(pE).map(([g,S])=>yE(S,g)),a=new Map;for(const{frontmatter:g}of u)if(a.set(g.id.toLowerCase(),g.id),a.set(g.title.toLowerCase(),g.id),g.englishName&&a.set(g.englishName.toLowerCase(),g.id),g.aliases)for(const S of g.aliases)a.has(S.toLowerCase())||a.set(S.toLowerCase(),g.id);const i=g=>{const S=g.trim().toLowerCase();return a.get(S)},c=[],o=new Map;for(const{frontmatter:g,body:S}of u){const v=new Set,E=new Set,_=[],M=/^(#{2,3})\s+(.+)$/gm;let O;for(;(O=M.exec(S))!==null;){const $=O[1].length,X=O[2].replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/[*_`]/g,"").trim();_.push({id:Fp(X),text:X,level:$})}const R=S.replace(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g,($,X,H)=>{const q=X.trim(),ee=(H||X).trim(),re=i(q);return re?(re!==g.id&&v.add(re),`<a href="#/entry/${encodeURIComponent(re)}" class="wiki-link" data-wiki-id="${El(re)}">${El(ee)}</a>`):(E.add(q),`<span class="wiki-link-missing" title="待补完词条：${El(q)}">${El(ee)}</span>`)}).replace(/\*\*([^*\n]+?)\*\*/g,"<strong>$1</strong>");if(g.infobox)for(const $ of Object.values(g.infobox)){const X=/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g;let H;for(;(H=X.exec($))!==null;){const q=i(H[1]);q&&q!==g.id&&v.add(q)}}const L=new Ne.Renderer;L.heading=({tokens:$,depth:X})=>{const H=Ne.Parser.parseInline($),q=H.replace(/<[^>]+>/g,"").trim(),ee=Fp(q);return`<h${X} id="${ee}" class="wiki-heading wiki-h${X}">${H}</h${X}>`},L.blockquote=({tokens:$})=>{const X=Ne.Parser.parse($),H=X.match(/^<p>\[!(LORE|THEORY|SPOILER|QUOTE)\]\s*([\s\S]*?)<\/p>([\s\S]*)$/i);if(H){const q=H[1].toLowerCase(),ee={lore:"典籍与文本实证",theory:"考据推测",spoiler:"关键剧情剧透",quote:"原典摘录"},re=H[2].trim(),_e=H[3].trim();return`<div class="wiki-callout wiki-callout-${q}">
          <div class="wiki-callout-title">${ee[q]||q}</div>
          <div class="wiki-callout-body">${re?`<p>${re}</p>`:""}${_e}</div>
        </div>`}return`<blockquote class="wiki-blockquote">${X}</blockquote>`};const K=Ne.parse(R,{renderer:L,gfm:!0,breaks:!1}),U=S.replace(/\s+/g,"").length,Y={...g,body:S,html:K,headings:_,outgoingLinks:Array.from(v),unresolvedLinks:Array.from(E),backlinks:[],wordCount:U};c.push(Y),o.set(Y.id,Y)}for(const g of c)for(const S of g.outgoingLinks){const v=o.get(S);v&&!v.backlinks.includes(g.id)&&v.backlinks.push(g.id)}c.sort((g,S)=>g.title.localeCompare(S.title,"zh-CN"));const f=new Set,h=[],m=new Map;for(const g of c)for(const S of g.outgoingLinks){const v=g.id<S?`${g.id}::${S}`:`${S}::${g.id}`;f.has(v)||(f.add(v),h.push({source:g.id,target:S}),m.set(g.id,(m.get(g.id)||0)+1),m.set(S,(m.get(S)||0)+1))}const y=c.map(g=>({id:g.id,title:g.title,category:g.category,degree:m.get(g.id)||0}));return{entries:c,byId:o,lookupMap:a,graph:{nodes:y,edges:h}}}function Pf(){return yf||(yf=bE()),yf}function vE(u){const a=Pf();return u.replace(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g,(i,c,o)=>{const f=c.trim(),h=(o||c).trim(),m=a.lookupMap.get(f.toLowerCase());return m?`<a href="#/entry/${encodeURIComponent(m)}" class="wiki-link" data-wiki-id="${El(m)}">${El(h)}</a>`:`<span class="wiki-link-missing" title="待补完词条：${El(f)}">${El(h)}</span>`})}function SE(u){var o,f,h,m,y;const a=Pf(),i=u.trim().toLowerCase();if(!i)return[];const c=[];for(const g of a.entries){let S=0;g.title.toLowerCase()===i?S+=100:g.title.toLowerCase().includes(i)&&(S+=60),(o=g.englishName)!=null&&o.toLowerCase().includes(i)&&(S+=45),(f=g.subtitle)!=null&&f.toLowerCase().includes(i)&&(S+=35),(h=g.aliases)!=null&&h.some(v=>v.toLowerCase()===i)?S+=80:(m=g.aliases)!=null&&m.some(v=>v.toLowerCase().includes(i))&&(S+=40),(y=g.tags)!=null&&y.some(v=>v.toLowerCase().includes(i))&&(S+=30),g.region.toLowerCase().includes(i)&&(S+=20),g.summary.toLowerCase().includes(i)&&(S+=18),g.body.toLowerCase().includes(i)&&(S+=8),S>0&&c.push({entry:g,score:S})}return c.sort((g,S)=>S.score-g.score),c.map(g=>g.entry)}/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=u=>u.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),NE=u=>u.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,i,c)=>c?c.toUpperCase():i.toLowerCase()),Pp=u=>{const a=NE(u);return a.charAt(0).toUpperCase()+a.slice(1)},Py=(...u)=>u.filter((a,i,c)=>!!a&&a.trim()!==""&&c.indexOf(a)===i).join(" ").trim(),_E=u=>{for(const a in u)if(a.startsWith("aria-")||a==="role"||a==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var kE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=ge.forwardRef(({color:u="currentColor",size:a=24,strokeWidth:i=2,absoluteStrokeWidth:c,className:o="",children:f,iconNode:h,...m},y)=>ge.createElement("svg",{ref:y,...kE,width:a,height:a,stroke:u,strokeWidth:c?Number(i)*24/Number(a):i,className:Py("lucide",o),...!f&&!_E(m)&&{"aria-hidden":"true"},...m},[...h.map(([g,S])=>ge.createElement(g,S)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=(u,a)=>{const i=ge.forwardRef(({className:c,...o},f)=>ge.createElement(wE,{ref:f,iconNode:a,className:Py(`lucide-${EE(Pp(u))}`,`lucide-${u}`,c),...o}));return i.displayName=Pp(u),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],fs=He("arrow-right",TE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],AE=He("arrow-up-right",xE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OE=[["path",{d:"M10 2v8l3-3 3 3V2",key:"sqw3rj"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}]],zE=He("book-marked",OE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],e0=He("book-open",CE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]],t0=He("bookmark",jE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ls=He("chevron-right",ME);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],n0=He("clock",RE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BE=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],l0=He("compass",BE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],eh=He("external-link",DE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],LE=He("funnel",qE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UE=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],HE=He("git-branch",UE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],YE=He("house",GE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],VE=He("link-2",KE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QE=[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]],$E=He("list",QE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],ZE=He("map-pin",XE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JE=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],IE=He("menu",JE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WE=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],FE=He("moon",WE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],a0=He("network",PE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eN=[["path",{d:"M15 12h-5",key:"r7krc0"}],["path",{d:"M15 8h-5",key:"1khuty"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4",key:"zz82l3"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",key:"1ph1d7"}]],i0=He("scroll-text",eN);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tN=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],th=He("search",tN);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nN=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],lN=He("shuffle",nN);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aN=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],iN=He("sparkles",aN);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sN=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],uN=He("sun",sN);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cN=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],rN=He("user-check",cN);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oN=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],fN=He("users",oN);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hN=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],s0=He("x",hN),ys=[{id:"characters",label:"自机角色",english:"Playable Characters",description:"聚焦身份背景、人物弧光、出场任务与命运抉择，不涉及战斗数值与技能倍率。",accent:"#c89b3c",accentBg:"rgba(200, 155, 60, 0.14)"},{id:"npcs",label:"剧情人物与历史角色",english:"Story NPCs & Figures",description:"世界任务、传说任务与古史典籍中令人难忘的关键人物、神明与历史见证者。",accent:"#5b8fd9",accentBg:"rgba(91, 143, 217, 0.14)"},{id:"locations",label:"提瓦特区域与古国",english:"Regions & Ancient Realms",description:"七国风土、失落古国、地底秘境与支撑整个世界记忆的根脉所在。",accent:"#4ea885",accentBg:"rgba(78, 168, 133, 0.14)"},{id:"items",label:"重要物品与典籍",english:"Key Artifacts & Texts",description:"牵动世界格局的神造之物、禁忌典籍、圣剑与跨越时代的考据文献。",accent:"#b86fd1",accentBg:"rgba(184, 111, 209, 0.14)"},{id:"concepts",label:"世界观与剧情概念",english:"Worldbuilding & Concepts",description:"天理、四影、降临者、磨损、禁忌知识与原始胎海等底层世界法则。",accent:"#d96b6b",accentBg:"rgba(217, 107, 107, 0.14)"},{id:"quests",label:"重要任务线",english:"Major Storylines",description:"串联起提瓦特核心真相的魔神任务与史诗级大型世界任务剧情梳理。",accent:"#d9914e",accentBg:"rgba(217, 145, 78, 0.14)"}],gt=ys.reduce((u,a)=>(u[a.id]=a,u),{}),dN=["提瓦特全域","蒙德","璃月","稻妻","须弥","枫丹","纳塔","至冬","坎瑞亚","古国与秘境"],u0=[{name:"中文原神 Wiki (BWIKI)",url:"https://wiki.biligame.com/ys/%E9%A6%96%E9%A1%B5",desc:"最全面的中文资料、角色故事与编年史共创库"},{name:"Genshin Impact Wiki (Fandom)",url:"https://genshin-impact.fandom.com/wiki/Genshin_Impact_Wiki",desc:"详尽的英文 Lore 考据、词源分析与跨语言对照"},{name:"原神文本库 (hzpdesk)",url:"https://search.hzpdesk.com/",desc:"全量对话、书籍、圣遗物与武器文本全文检索"},{name:"原神世界观整理文档",url:"https://genshinlore.cn/",desc:"系统化的提瓦特世界观框架与核心设定整理"}],mN={characters:p.jsx(fN,{size:16}),npcs:p.jsx(rN,{size:16}),locations:p.jsx(ZE,{size:16}),items:p.jsx(iN,{size:16}),concepts:p.jsx(l0,{size:16}),quests:p.jsx(i0,{size:16})},gN=({route:u,entries:a,bookmarks:i,byId:c,onNavigate:o,mobileOpen:f,onCloseMobile:h})=>{const m=Sl.useMemo(()=>{const g={};for(const S of a)g[S.category]=(g[S.category]||0)+1;return g},[a]),y=g=>{o(g),h()};return p.jsxs(p.Fragment,{children:[f&&p.jsx("div",{className:"sidebar-backdrop",onClick:h}),p.jsxs("aside",{className:`wiki-sidebar ${f?"open":""}`,children:[p.jsxs("div",{className:"sidebar-brand",children:[p.jsxs("button",{className:"brand-button",onClick:()=>y({view:"home"}),children:[p.jsx("div",{className:"brand-emblem",children:"✦"}),p.jsxs("div",{className:"brand-text",children:[p.jsx("span",{className:"brand-title",children:"世界树档案库"}),p.jsx("span",{className:"brand-sub",children:"IRMINSUL LORE WIKI"})]})]}),p.jsx("button",{className:"mobile-close-btn",onClick:h,"aria-label":"关闭侧边栏",children:p.jsx(s0,{size:18})})]}),p.jsxs("div",{className:"sidebar-scroll",children:[p.jsxs("div",{className:"sidebar-section",children:[p.jsx("div",{className:"sidebar-section-title",children:"档案导航"}),p.jsxs("button",{className:`sidebar-item ${u.view==="home"?"active":""}`,onClick:()=>y({view:"home"}),children:[p.jsx(YE,{size:16}),p.jsx("span",{children:"档案库首页"})]}),p.jsxs("button",{className:`sidebar-item ${u.view==="category"&&u.category==="all"?"active":""}`,onClick:()=>y({view:"category",category:"all"}),children:[p.jsx(e0,{size:16}),p.jsx("span",{children:"全部词条索引"}),p.jsx("span",{className:"sidebar-count",children:a.length})]}),p.jsxs("button",{className:`sidebar-item ${u.view==="timeline"?"active":""}`,onClick:()=>y({view:"timeline"}),children:[p.jsx(n0,{size:16}),p.jsx("span",{children:"提瓦特编年史"})]}),p.jsxs("button",{className:`sidebar-item ${u.view==="graph"?"active":""}`,onClick:()=>y({view:"graph"}),children:[p.jsx(a0,{size:16}),p.jsx("span",{children:"世界树关联图谱"})]})]}),p.jsxs("div",{className:"sidebar-section",children:[p.jsx("div",{className:"sidebar-section-title",children:"六大剧情分类"}),ys.map(g=>{const S=u.view==="category"&&u.category===g.id;return p.jsxs("button",{className:`sidebar-item ${S?"active":""}`,onClick:()=>y({view:"category",category:g.id}),children:[p.jsx("span",{style:{color:g.accent,display:"flex"},children:mN[g.id]}),p.jsx("span",{children:g.label}),p.jsx("span",{className:"sidebar-count",children:m[g.id]||0})]},g.id)})]}),i.length>0&&p.jsxs("div",{className:"sidebar-section",children:[p.jsx("div",{className:"sidebar-section-title",children:"收藏档案"}),i.map(g=>{const S=c.get(g);if(!S)return null;const v=u.view==="entry"&&u.id===g;return p.jsxs("button",{className:`sidebar-item ${v?"active":""}`,onClick:()=>y({view:"entry",id:g}),children:[p.jsx(t0,{size:14,className:"bookmark-icon-filled"}),p.jsx("span",{className:"truncate",children:S.title})]},g)})]}),p.jsxs("div",{className:"sidebar-section",children:[p.jsx("div",{className:"sidebar-section-title",children:"外部考据参考"}),u0.map(g=>p.jsxs("a",{href:g.url,target:"_blank",rel:"noopener noreferrer",className:"sidebar-ext-link",title:g.desc,children:[p.jsx("span",{className:"truncate",children:g.name}),p.jsx(eh,{size:12})]},g.url))]})]})]})]})},pN=({route:u,currentEntry:a,theme:i,onToggleTheme:c,onOpenSearch:o,onOpenMobileMenu:f,onRandomEntry:h,onNavigate:m})=>p.jsxs("header",{className:"wiki-topbar",children:[p.jsxs("div",{className:"topbar-left",children:[p.jsx("a",{className:"topbar-tools-link",href:"/tools/",title:"返回工具",children:"← Tools"}),p.jsx("button",{className:"icon-btn mobile-menu-btn",onClick:f,"aria-label":"打开菜单",children:p.jsx(IE,{size:20})}),p.jsxs("nav",{className:"topbar-breadcrumbs","aria-label":"面包屑导航",children:[p.jsx("button",{className:"crumb-link",onClick:()=>m({view:"home"}),children:"世界树档案库"}),u.view==="category"&&p.jsxs(p.Fragment,{children:[p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("span",{className:"crumb-current",children:u.category==="all"?"全部词条索引":gt[u.category].label})]}),u.view==="timeline"&&p.jsxs(p.Fragment,{children:[p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("span",{className:"crumb-current",children:"提瓦特编年史"})]}),u.view==="graph"&&p.jsxs(p.Fragment,{children:[p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("span",{className:"crumb-current",children:"世界树关联图谱"})]}),u.view==="entry"&&a&&p.jsxs(p.Fragment,{children:[p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("button",{className:"crumb-link",onClick:()=>m({view:"category",category:a.category}),children:gt[a.category].label}),p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("span",{className:"crumb-current",children:a.title})]})]})]}),p.jsxs("div",{className:"topbar-right",children:[p.jsxs("button",{className:"search-trigger",onClick:o,children:[p.jsx(th,{size:15}),p.jsx("span",{className:"search-trigger-text",children:"搜索角色、古国、概念、典籍…"}),p.jsx("kbd",{className:"search-kbd",children:"⌘K"})]}),p.jsx("button",{className:"icon-btn",onClick:h,title:"随机查阅词条","aria-label":"随机查阅词条",children:p.jsx(lN,{size:17})}),p.jsx("button",{className:"icon-btn",onClick:c,title:i==="light"?"切换至世界树星海（深色）":"切换至典籍羊皮纸（浅色）","aria-label":"切换主题",children:i==="light"?p.jsx(FE,{size:17}):p.jsx(uN,{size:17})})]})]}),yN=({open:u,entries:a,onClose:i,onSelectEntry:c})=>{const[o,f]=ge.useState(""),[h,m]=ge.useState(0),y=ge.useRef(null),g=Sl.useMemo(()=>o.trim()?SE(o).slice(0,12):a.filter(v=>v.featured).slice(0,8),[o,a]);if(ge.useEffect(()=>{u&&(f(""),m(0),setTimeout(()=>{var v;return(v=y.current)==null?void 0:v.focus()},20))},[u]),ge.useEffect(()=>{m(0)},[o]),!u)return null;const S=v=>{v.key==="Escape"?i():v.key==="ArrowDown"?(v.preventDefault(),m(E=>Math.min(E+1,Math.max(g.length-1,0)))):v.key==="ArrowUp"?(v.preventDefault(),m(E=>Math.max(E-1,0))):v.key==="Enter"&&g[h]&&(v.preventDefault(),c(g[h].id),i())};return p.jsx("div",{className:"modal-overlay",onClick:i,children:p.jsxs("div",{className:"search-modal",onClick:v=>v.stopPropagation(),onKeyDown:S,children:[p.jsxs("div",{className:"search-modal-header",children:[p.jsx(th,{size:18,className:"search-modal-icon"}),p.jsx("input",{ref:y,type:"text",className:"search-modal-input",placeholder:"输入词条名、别名（如 摩拉克斯 / 法涅斯 / 坎瑞亚 / 森林书）…",value:o,onChange:v=>f(v.target.value)}),o&&p.jsx("button",{className:"icon-btn-sm",onClick:()=>f(""),children:p.jsx(s0,{size:15})}),p.jsx("button",{className:"icon-btn-sm",onClick:i,"aria-label":"关闭搜索",children:p.jsx("span",{className:"esc-badge",children:"ESC"})})]}),p.jsxs("div",{className:"search-modal-body",children:[p.jsx("div",{className:"search-section-label",children:o.trim()?`匹配结果（${g.length}）`:"推荐查阅词条"}),g.length===0?p.jsxs("div",{className:"search-empty",children:["未在世界树档案中找到与「",o,"」相关的词条。"]}):p.jsx("div",{className:"search-results-list",children:g.map((v,E)=>{const _=gt[v.category];return p.jsxs("button",{className:`search-result-item ${E===h?"active":""}`,onMouseEnter:()=>m(E),onClick:()=>{c(v.id),i()},children:[p.jsxs("div",{className:"search-result-main",children:[p.jsxs("div",{className:"search-result-title-row",children:[p.jsx("span",{className:"search-result-title",children:v.title}),p.jsx("span",{className:"mini-cat-pill",style:{color:_.accent,background:_.accentBg},children:_.label}),p.jsx("span",{className:"mini-region-pill",children:v.region})]}),p.jsx("p",{className:"search-result-summary",children:v.summary})]}),p.jsx(fs,{size:15,className:"search-result-arrow"})]},v.id)})})]})]})})},bN=({entries:u,edgeCount:a,onNavigate:i,onOpenSearch:c})=>{const o=u.filter(h=>h.featured).slice(0,6),f=Sl.useMemo(()=>{const h={};for(const m of u)h[m.category]=(h[m.category]||0)+1;return h},[u]);return p.jsxs("div",{className:"home-container",children:[p.jsxs("section",{className:"hero-banner",children:[p.jsx("div",{className:"hero-ornament",children:"✦ IRMINSUL ARCHIVE · TEYVAT LORE WIKI ✦"}),p.jsx("h1",{className:"hero-title",children:"世界树档案库"}),p.jsx("p",{className:"hero-desc",children:"面向《原神》剧情与世界观考据的专题维基。这里不讨论伤害倍率与配队数值，只记录提瓦特大陆的身份秘辛、古国兴衰、世界任务羁绊与跨越千年的命运织网。"}),p.jsxs("div",{className:"hero-actions",children:[p.jsxs("button",{className:"hero-search-btn",onClick:c,children:[p.jsx(th,{size:17}),p.jsx("span",{children:"检索世界树：尝试搜索「法涅斯」「坎瑞亚」「水仙十字」「花散里」…"})]}),p.jsxs("div",{className:"hero-quick-btns",children:[p.jsxs("button",{className:"secondary-btn",onClick:()=>i({view:"timeline"}),children:[p.jsx(n0,{size:16}),p.jsx("span",{children:"提瓦特编年史"})]}),p.jsxs("button",{className:"secondary-btn",onClick:()=>i({view:"graph"}),children:[p.jsx(a0,{size:16}),p.jsx("span",{children:"世界树关联图谱"})]})]})]}),p.jsxs("div",{className:"hero-metrics",children:[p.jsxs("div",{className:"metric-item",children:[p.jsx("span",{className:"metric-num",children:u.length}),p.jsx("span",{className:"metric-label",children:"收录剧情词条"})]}),p.jsx("div",{className:"metric-divider"}),p.jsxs("div",{className:"metric-item",children:[p.jsx("span",{className:"metric-num",children:a}),p.jsx("span",{className:"metric-label",children:"词条交叉脉络"})]}),p.jsx("div",{className:"metric-divider"}),p.jsxs("div",{className:"metric-item",children:[p.jsx("span",{className:"metric-num",children:"6"}),p.jsx("span",{className:"metric-label",children:"核心剧情专题"})]})]})]}),p.jsxs("section",{className:"home-section",children:[p.jsxs("div",{className:"home-section-head",children:[p.jsxs("div",{children:[p.jsx("h2",{className:"home-section-title",children:"核心推荐档案"}),p.jsx("p",{className:"home-section-sub",children:"理解提瓦特世界观与主线剧情的关键入口"})]}),p.jsxs("button",{className:"text-link-btn",onClick:()=>i({view:"category",category:"all"}),children:[p.jsx("span",{children:"浏览全部词条"}),p.jsx(fs,{size:15})]})]}),p.jsx("div",{className:"featured-grid",children:o.map(h=>{const m=gt[h.category];return p.jsxs("button",{className:"entry-card",onClick:()=>i({view:"entry",id:h.id}),children:[p.jsxs("div",{className:"entry-card-top",children:[p.jsx("span",{className:"mini-cat-pill",style:{color:m.accent,background:m.accentBg},children:m.label}),p.jsx("span",{className:"mini-region-pill",children:h.region})]}),p.jsx("h3",{className:"entry-card-title",children:h.title}),h.subtitle&&p.jsx("div",{className:"entry-card-sub",children:h.subtitle}),p.jsx("p",{className:"entry-card-summary",children:h.summary}),p.jsxs("div",{className:"entry-card-footer",children:[p.jsxs("span",{children:[h.outgoingLinks.length+h.backlinks.length," 条脉络关联"]}),p.jsx(fs,{size:14})]})]},h.id)})})]}),p.jsxs("section",{className:"home-section",children:[p.jsx("div",{className:"home-section-head",children:p.jsxs("div",{children:[p.jsx("h2",{className:"home-section-title",children:"六大剧情门类"}),p.jsx("p",{className:"home-section-sub",children:"按角色、人物、区域、典籍、设定与任务线分类探索"})]})}),p.jsx("div",{className:"category-grid",children:ys.map(h=>p.jsxs("button",{className:"category-card",onClick:()=>i({view:"category",category:h.id}),style:{borderTopColor:h.accent},children:[p.jsxs("div",{className:"category-card-head",children:[p.jsx("span",{className:"category-card-title",children:h.label}),p.jsxs("span",{className:"category-card-count",style:{color:h.accent,background:h.accentBg},children:[f[h.id]||0," 篇"]})]}),p.jsx("div",{className:"category-card-en",children:h.english}),p.jsx("p",{className:"category-card-desc",children:h.description})]},h.id))})]}),p.jsxs("section",{className:"home-two-col",children:[p.jsxs("div",{className:"guide-box",children:[p.jsxs("div",{className:"guide-box-title",children:[p.jsx(l0,{size:18}),p.jsx("span",{children:"考据导览 · 推荐阅读路线"})]}),p.jsxs("div",{className:"reading-routes",children:[p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线一：世界底层真相"}),p.jsx("div",{className:"route-chain",children:[{id:"before-sun-and-moon",label:"日月前事"},{id:"heavenly-principles",label:"天理与四影"},{id:"descenders",label:"降临者"},{id:"irminsul",label:"世界树"}].map((h,m)=>p.jsxs(Sl.Fragment,{children:[m>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]}),p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线二：五百年前坎瑞亚灾变"}),p.jsx("div",{className:"route-chain",children:[{id:"khaenriah",label:"坎瑞亚"},{id:"dainsleif",label:"戴因斯雷布"},{id:"rukkhadevata",label:"大慈树王"},{id:"capitano",label:"卡皮塔诺"}].map((h,m)=>p.jsxs(Sl.Fragment,{children:[m>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]}),p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线三：枫丹预言与水仙十字"}),p.jsx("div",{className:"route-chain",children:[{id:"primordial-sea",label:"原始胎海"},{id:"furina",label:"芙宁娜"},{id:"rene",label:"雷内"},{id:"ann-and-mary-ann",label:"安与玛丽安"}].map((h,m)=>p.jsxs(Sl.Fragment,{children:[m>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]}),p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线四：大型世界任务经典群像"}),p.jsx("div",{className:"route-chain",children:[{id:"kazari",label:"花散里"},{id:"ruu",label:"阿瑠"},{id:"jeht",label:"婕德"},{id:"cassiodor",label:"卡西奥多"},{id:"little-one",label:"小龙伙伴"}].map((h,m)=>p.jsxs(Sl.Fragment,{children:[m>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]})]})]}),p.jsxs("div",{className:"guide-box",children:[p.jsxs("div",{className:"guide-box-title",children:[p.jsx(e0,{size:18}),p.jsx("span",{children:"考据参考数据库"})]}),p.jsx("div",{className:"ext-sources-list",children:u0.map(h=>p.jsx("a",{href:h.url,target:"_blank",rel:"noopener noreferrer",className:"ext-source-card",children:p.jsxs("div",{children:[p.jsxs("div",{className:"ext-source-name",children:[h.name," ",p.jsx(eh,{size:12})]}),p.jsx("div",{className:"ext-source-desc",children:h.desc})]})},h.url))})]})]})]})},ey=({entry:u,onWikiLinkClick:a,onWikiLinkHover:i})=>{const c=gt[u.category],o=m=>{const y=m.target.closest("a.wiki-link");if(y){m.preventDefault();const g=y.getAttribute("data-wiki-id");g&&a(g)}},f=m=>{const y=m.target.closest("a.wiki-link");if(y){const g=y.getAttribute("data-wiki-id");i(g,m)}},h=m=>{m.target.closest("a.wiki-link")&&i(null)};return p.jsxs("aside",{className:"wiki-infobox",onClick:o,onMouseOver:f,onMouseOut:h,children:[p.jsxs("div",{className:"infobox-header",style:{borderTopColor:c.accent},children:[p.jsxs("div",{className:"infobox-cat",style:{color:c.accent},children:[c.label," · ",c.english]}),p.jsx("h2",{className:"infobox-title",children:u.title}),u.englishName&&p.jsx("div",{className:"infobox-english",children:u.englishName})]}),p.jsxs("div",{className:"infobox-rows",children:[p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:"所属区域"}),p.jsx("div",{className:"infobox-value",children:u.region})]}),u.era&&p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:"活跃纪元"}),p.jsx("div",{className:"infobox-value",children:u.era})]}),u.status&&p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:"当前状态"}),p.jsx("div",{className:"infobox-value",children:u.status})]}),u.aliases&&u.aliases.length>0&&p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:"别称 / 称号"}),p.jsx("div",{className:"infobox-value",children:u.aliases.join("、")})]}),u.infobox&&Object.entries(u.infobox).map(([m,y])=>p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:m}),p.jsx("div",{className:"infobox-value",dangerouslySetInnerHTML:{__html:vE(y)}})]},m))]}),u.tags&&u.tags.length>0&&p.jsx("div",{className:"infobox-tags",children:u.tags.map(m=>p.jsxs("span",{className:"infobox-tag",children:["#",m]},m))})]})},vN=({headings:u})=>{if(u.length===0)return null;const a=i=>{const c=document.getElementById(i);c&&c.scrollIntoView({behavior:"smooth",block:"start"})};return p.jsxs("nav",{className:"wiki-toc","aria-label":"目录",children:[p.jsxs("div",{className:"toc-header",children:[p.jsx($E,{size:14}),p.jsx("span",{children:"条目目录"})]}),p.jsx("ul",{className:"toc-list",children:u.map(i=>p.jsx("li",{className:`toc-item toc-level-${i.level}`,children:p.jsx("button",{onClick:()=>a(i.id),children:i.text})},i.id))})]})},SN=({entry:u,byId:a,isBookmarked:i,onToggleBookmark:c,onNavigateEntry:o,onWikiLinkHover:f})=>{const h=gt[u.category],m=E=>{const _=E.target.closest("a.wiki-link");if(_){E.preventDefault();const M=_.getAttribute("data-wiki-id");M&&(f(null),o(M))}},y=E=>{const _=E.target.closest("a.wiki-link");if(_){const M=_.getAttribute("data-wiki-id");f(M,E)}},g=E=>{E.target.closest("a.wiki-link")&&f(null)},S=u.outgoingLinks.map(E=>a.get(E)).filter(E=>!!E),v=u.backlinks.map(E=>a.get(E)).filter(E=>!!E);return p.jsxs("article",{className:"article-layout",children:[p.jsxs("div",{className:"article-main",children:[p.jsxs("header",{className:"article-header",children:[p.jsxs("div",{className:"article-badges",children:[p.jsx("span",{className:"cat-badge",style:{color:h.accent,background:h.accentBg},children:h.label}),p.jsx("span",{className:"meta-badge",children:u.region}),u.era&&p.jsx("span",{className:"meta-badge",children:u.era})]}),p.jsxs("div",{className:"article-title-row",children:[p.jsxs("div",{children:[p.jsx("h1",{className:"article-title",children:u.title}),u.subtitle&&p.jsx("p",{className:"article-subtitle",children:u.subtitle})]}),p.jsxs("button",{className:`bookmark-btn ${i?"active":""}`,onClick:()=>c(u.id),title:i?"取消收藏":"收藏此档案",children:[p.jsx(t0,{size:16,fill:i?"currentColor":"none"}),p.jsx("span",{children:i?"已收藏":"收藏"})]})]}),p.jsxs("div",{className:"article-stats",children:[p.jsxs("span",{children:["约 ",u.wordCount," 字"]}),p.jsx("span",{children:"·"}),p.jsxs("span",{children:["关联词条 ",S.length]}),p.jsx("span",{children:"·"}),p.jsxs("span",{children:["被引用 ",v.length]})]})]}),u.quote&&p.jsxs("figure",{className:"article-lead-quote",children:[p.jsxs("blockquote",{children:["「",u.quote.text,"」"]}),p.jsxs("figcaption",{children:["—— ",u.quote.source]})]}),p.jsx("div",{className:"article-summary-box",children:u.summary}),p.jsx("div",{className:"mobile-infobox-slot",children:p.jsx(ey,{entry:u,onWikiLinkClick:o,onWikiLinkHover:f})}),p.jsx("div",{className:"wiki-prose",onClick:m,onMouseOver:y,onMouseOut:g,dangerouslySetInnerHTML:{__html:u.html}}),u.quests&&u.quests.length>0&&p.jsxs("section",{className:"article-section-card",children:[p.jsxs("h2",{className:"section-card-title",children:[p.jsx(i0,{size:18}),p.jsx("span",{children:"出场任务与关键剧情节点"})]}),p.jsx("div",{className:"quest-table",children:u.quests.map((E,_)=>p.jsxs("div",{className:"quest-row",children:[p.jsx("span",{className:"quest-type-pill",children:E.type}),p.jsx("div",{className:"quest-name",children:E.link&&a.has(E.link)?p.jsx("button",{className:"inline-link-btn",onClick:()=>o(E.link),children:E.name}):E.name}),E.role&&p.jsx("div",{className:"quest-role",children:E.role})]},_))})]}),p.jsxs("section",{className:"article-section-card",children:[p.jsxs("h2",{className:"section-card-title",children:[p.jsx(HE,{size:18}),p.jsx("span",{children:"世界树脉络 · 词条关联"})]}),p.jsxs("div",{className:"connections-grid",children:[p.jsxs("div",{children:[p.jsxs("h3",{className:"connections-sub",children:[p.jsx(VE,{size:14})," 本词条提及（",S.length,"）"]}),S.length===0?p.jsx("p",{className:"connections-empty",children:"暂无内部引用"}):p.jsx("div",{className:"connection-chips",children:S.map(E=>{const _=gt[E.category];return p.jsxs("button",{className:"connection-chip",onClick:()=>o(E.id),children:[p.jsx("span",{className:"chip-dot",style:{background:_.accent}}),p.jsx("span",{children:E.title})]},E.id)})})]}),p.jsxs("div",{children:[p.jsxs("h3",{className:"connections-sub",children:[p.jsx(AE,{size:14})," 反向引用 · 提及此词条（",v.length,"）"]}),v.length===0?p.jsx("p",{className:"connections-empty",children:"暂无其他词条引用"}):p.jsx("div",{className:"connection-chips",children:v.map(E=>{const _=gt[E.category];return p.jsxs("button",{className:"connection-chip",onClick:()=>o(E.id),children:[p.jsx("span",{className:"chip-dot",style:{background:_.accent}}),p.jsx("span",{children:E.title})]},E.id)})})]})]})]}),u.references&&u.references.length>0&&p.jsxs("section",{className:"article-section-card",children:[p.jsxs("h2",{className:"section-card-title",children:[p.jsx(zE,{size:18}),p.jsx("span",{children:"考据来源与延伸阅读"})]}),p.jsx("ul",{className:"ref-list",children:u.references.map((E,_)=>p.jsx("li",{children:p.jsxs("a",{href:E.url,target:"_blank",rel:"noopener noreferrer",className:"ref-link",children:[p.jsx("span",{children:E.label}),p.jsx(eh,{size:13})]})},_))})]})]}),p.jsxs("div",{className:"article-rail",children:[p.jsx(ey,{entry:u,onWikiLinkClick:o,onWikiLinkHover:f}),p.jsx(vN,{headings:u.headings})]})]})},EN=({category:u,entries:a,onSelectCategory:i,onSelectEntry:c})=>{const[o,f]=ge.useState("all"),[h,m]=ge.useState(""),y=ge.useMemo(()=>a.filter(S=>{var v,E;if(u!=="all"&&S.category!==u||o!=="all"&&S.region!==o)return!1;if(h.trim()){const _=h.trim().toLowerCase();if(!(S.title.toLowerCase().includes(_)||S.summary.toLowerCase().includes(_)||((v=S.aliases)==null?void 0:v.some(O=>O.toLowerCase().includes(_)))||((E=S.tags)==null?void 0:E.some(O=>O.toLowerCase().includes(_)))))return!1}return!0}),[a,u,o,h]),g=u==="all"?null:gt[u];return p.jsxs("div",{className:"page-container",children:[p.jsxs("header",{className:"page-header",children:[p.jsx("h1",{className:"page-title",children:g?g.label:"全部词条索引"}),p.jsx("p",{className:"page-desc",children:g?g.description:"浏览世界树档案库收录的所有原神剧情向词条，可按分类与提瓦特区域自由筛选。"})]}),p.jsxs("div",{className:"filter-panel",children:[p.jsx("div",{className:"filter-row",children:p.jsxs("div",{className:"filter-pills",children:[p.jsxs("button",{className:`filter-pill ${u==="all"?"active":""}`,onClick:()=>i("all"),children:["全部 (",a.length,")"]}),ys.map(S=>p.jsx("button",{className:`filter-pill ${u===S.id?"active":""}`,onClick:()=>i(S.id),children:S.label},S.id))]})}),p.jsxs("div",{className:"filter-row filter-row-secondary",children:[p.jsxs("div",{className:"filter-region-wrap",children:[p.jsx(LE,{size:14}),p.jsx("span",{children:"区域筛选："}),p.jsxs("select",{className:"region-select",value:o,onChange:S=>f(S.target.value),children:[p.jsx("option",{value:"all",children:"全部区域"}),dN.map(S=>p.jsx("option",{value:S,children:S},S))]})]}),p.jsx("input",{type:"text",className:"inline-filter-input",placeholder:"在当前列表中筛选…",value:h,onChange:S=>m(S.target.value)})]})]}),y.length===0?p.jsx("div",{className:"empty-state",children:"当前筛选条件下暂无词条。"}):p.jsx("div",{className:"featured-grid",children:y.map(S=>{const v=gt[S.category];return p.jsxs("button",{className:"entry-card",onClick:()=>c(S.id),children:[p.jsxs("div",{className:"entry-card-top",children:[p.jsx("span",{className:"mini-cat-pill",style:{color:v.accent,background:v.accentBg},children:v.label}),p.jsx("span",{className:"mini-region-pill",children:S.region})]}),p.jsx("h3",{className:"entry-card-title",children:S.title}),S.subtitle&&p.jsx("div",{className:"entry-card-sub",children:S.subtitle}),p.jsx("p",{className:"entry-card-summary",children:S.summary}),p.jsxs("div",{className:"entry-card-footer",children:[p.jsxs("span",{children:["引用 ",S.outgoingLinks.length," · 被引 ",S.backlinks.length]}),p.jsx(fs,{size:14})]})]},S.id)})})]})},ty=[{id:"primordial-era",era:"第一纪 · 龙蜥时代",periodLabel:"远古之前",title:"七大龙王统治原初提瓦特",summary:"在人类与天空岛出现之前，提瓦特由光界元素力主宰。七大元素龙王与龙族共主统治着大地与原始胎海，元素力以纯粹而狂暴的形式奔涌。",relatedEntries:["teyvat","primordial-sea","neuvillette","before-sun-and-moon","ochkanatlan-and-sacred-mountain","bona-and-kukulkan"],region:"提瓦特全域"},{id:"phanes-arrival",era:"第二纪 · 原初降临",periodLabel:"衔枝之年",title:"第一降临者「法涅斯」降临与天地重塑",summary:"原初之人「法涅斯」自世界之外降临，创造发光的四影（生、死、时、空四执政），与七大龙王鏖战四十年并夺取元素大权。随后开辟人界、分隔天地与蛋壳之外的虚空，并创造人类。",relatedEntries:["heavenly-principles","descenders","before-sun-and-moon","irminsul"],region:"提瓦特全域"},{id:"second-who-came",era:"第三纪 · 葬火之战",periodLabel:"葬火之年",title:"第二王座降临、古国沉沦与寒天之钉",summary:"外来的「第二王座」与原初之人爆发惨烈战争，天空与大地撕裂，白夜国（渊下宫）坠入深海。为镇压涌入提瓦特的禁忌知识与深渊污染，天空岛向层岩巨渊、雪山、鹤观等地投下寒天之钉。",relatedEntries:["enkanomiya","the-chasm","tsurumi-island","forbidden-knowledge"],region:"古国与秘境"},{id:"archon-war",era:"第四纪 · 魔神战争",periodLabel:"约 3700—2000 年前",title:"魔神混战与尘世七执政确立",summary:"天空岛以七个神座与神之心为引，引发席卷提瓦特的魔神战争。摩拉克斯平定璃月、巴巴托斯推翻烈风高塔、雷电双子守护稻妻、大慈树王与赤王及花神共治须弥。最终七神体系确立，未能胜出的魔神或陨落或遁入暗之外海。",relatedEntries:["the-seven","gnosis","zhongli","venti","raiden-ei","rukkhadevata","scylla-and-remus","ruu","och-kan"],region:"提瓦特全域"},{id:"cataclysm",era:"第五纪 · 坎瑞亚灾变",periodLabel:"约 500 年前",title:"无神之国覆灭、漆黑兽潮与众神陨落",summary:"坎瑞亚深渊研究失控，漆黑灾厄席卷七国。雷电真、大慈树王、初代水神厄歌莉娅相继陨落或付出终极代价；大慈树王以世界树为代偿留下纳西妲；坎瑞亚遗民身负不死或丘丘人诅咒；旅行者双子在逃离提瓦特时被天理的维系者阻拦。",relatedEntries:["khaenriah","dainsleif","rukkhadevata","raiden-ei","sacred-sakura-cleansing","capitano"],region:"坎瑞亚"},{id:"narzissenkreuz-era",era:"第五纪后期 · 枫丹秘史",periodLabel:"约 400 年前",title:"水仙十字院与「世界式」预言危机",summary:"在坎瑞亚灾变余波中成长起来的孤儿雷内、雅各布、阿兰与玛丽安分道扬镳。雷内推演出吞噬枫丹的末日「世界式」，创立水仙十字结社试图以融合意志对抗原始胎海之灾，最终铸就水仙十字圣剑与漫长的水仙童话。",relatedEntries:["rene","sword-of-narzissenkreuz","narzissenkreuz-questline","primordial-sea"],region:"枫丹"},{id:"traveler-awakens",era:"第六纪 · 现世篇章",periodLabel:"当前纪元",title:"第四降临者苏醒与七国巡礼",summary:"沉睡五百年的旅行者在蒙德海滩苏醒，与派蒙结伴踏上寻找血亲的旅途。从蒙德风魔龙事件、璃月送仙典仪、稻妻眼狩令、须弥删除大慈树王与世界树改写，到枫丹欺骗天理的「水神审判」与纳塔对抗深渊的决战，提瓦特的命运齿轮再次剧烈转动。",relatedEntries:["traveler","nahida","furina","masquerade-of-the-guilty","wanderer","fatui"],region:"提瓦特全域"}],NN=({byId:u,onSelectEntry:a})=>p.jsxs("div",{className:"page-container",children:[p.jsxs("header",{className:"page-header",children:[p.jsx("h1",{className:"page-title",children:"提瓦特编年史"}),p.jsx("p",{className:"page-desc",children:"从龙蜥统治的远古光界，到原初之人法涅斯降临、葬火之战、魔神战争、五百年前坎瑞亚灾变与现世七国巡礼。点击任意关联词条即可深入考据详情。"})]}),p.jsx("div",{className:"timeline-list",children:ty.map((i,c)=>p.jsxs("div",{className:"timeline-item",children:[p.jsxs("div",{className:"timeline-marker",children:[p.jsx("div",{className:"timeline-dot",children:c+1}),c<ty.length-1&&p.jsx("div",{className:"timeline-line"})]}),p.jsxs("div",{className:"timeline-card",children:[p.jsxs("div",{className:"timeline-meta",children:[p.jsx("span",{className:"timeline-era",children:i.era}),p.jsx("span",{className:"timeline-period",children:i.periodLabel}),i.region&&p.jsx("span",{className:"mini-region-pill",children:i.region})]}),p.jsx("h2",{className:"timeline-title",children:i.title}),p.jsx("p",{className:"timeline-summary",children:i.summary}),p.jsx("div",{className:"connection-chips",children:i.relatedEntries.map(o=>{const f=u.get(o);if(!f)return null;const h=gt[f.category];return p.jsxs("button",{className:"connection-chip",onClick:()=>a(o),children:[p.jsx("span",{className:"chip-dot",style:{background:h.accent}}),p.jsx("span",{children:f.title})]},o)})})]})]},i.id))})]}),_N=({nodes:u,edges:a,byId:i,onSelectEntry:c})=>{const[o,f]=ge.useState(null),[h,m]=ge.useState(null),[y,g]=ge.useState("all"),S=h||o,v=ge.useMemo(()=>{const K=y==="all"?u:u.filter(q=>q.category===y),U=new Set(K.map(q=>q.id)),Y=a.filter(q=>U.has(q.source)&&U.has(q.target)),$=[...K].sort((q,ee)=>ee.degree-q.degree),X=new Map,H=["concepts","characters","npcs","locations","items","quests"];if(y!=="all"){const q=$.length,ee=Math.min(Math.ceil(q*.35),8);$.forEach((re,_e)=>{const pe=_e<ee,Ae=pe?_e:_e-ee,et=Math.max(pe?ee:q-ee,1),Ge=Ae/et*Math.PI*2-Math.PI/2,Q=pe?175:340,te=pe?140:265;X.set(re.id,{x:540+Math.cos(Ge)*Q,y:370+Math.sin(Ge)*te})})}else{const q=$.slice(0,6),ee=$.slice(6);q.forEach((pe,Ae)=>{const et=Ae/q.length*Math.PI*2-Math.PI/2;X.set(pe.id,{x:540+Math.cos(et)*115,y:370+Math.sin(et)*88})});const re=Math.max(ee.length,1);let _e=-Math.PI/2;for(const pe of H){const Ae=ee.filter(Q=>Q.category===pe);if(Ae.length===0)continue;const et=Ae.length/re*Math.PI*2,Ge=[{rx:225,ry:170},{rx:335,ry:248},{rx:445,ry:318}];Ae.forEach((Q,te)=>{const ne=Ge[te%Ge.length],Oe=(te+.5)/Ae.length,be=_e+Oe*et*.92+et*.04;X.set(Q.id,{x:540+Math.cos(be)*ne.rx,y:370+Math.sin(be)*ne.ry})}),_e+=et}}return{width:1080,height:740,visibleNodes:K,visibleEdges:Y,posMap:X}},[u,a,y]),E=ge.useMemo(()=>{if(!S)return null;const M=new Set([S]);for(const O of v.visibleEdges)O.source===S&&M.add(O.target),O.target===S&&M.add(O.source);return M},[S,v.visibleEdges]),_=o?i.get(o):null;return p.jsxs("div",{className:"page-container",children:[p.jsxs("header",{className:"page-header",children:[p.jsx("h1",{className:"page-title",children:"世界树关联图谱"}),p.jsx("p",{className:"page-desc",children:"可视化呈现所有剧情词条之间的引用脉络。悬停节点可高亮直接关联的词条，点击节点查看档案摘要并直接跳转阅读。"})]}),p.jsxs("div",{className:"graph-toolbar",children:[p.jsxs("button",{className:`filter-pill ${y==="all"?"active":""}`,onClick:()=>g("all"),children:["全部星图 (",u.length,")"]}),ys.map(M=>p.jsxs("button",{className:`filter-pill ${y===M.id?"active":""}`,onClick:()=>g(M.id),children:[p.jsx("span",{className:"chip-dot",style:{background:M.accent}}),p.jsx("span",{children:M.label})]},M.id))]}),p.jsxs("div",{className:"graph-layout",children:[p.jsx("div",{className:"graph-canvas-wrap",children:p.jsxs("svg",{viewBox:`0 0 ${v.width} ${v.height}`,className:"graph-svg",onClick:()=>f(null),children:[p.jsx("ellipse",{cx:v.width/2,cy:v.height/2,rx:115,ry:88,className:"graph-ring"}),p.jsx("ellipse",{cx:v.width/2,cy:v.height/2,rx:225,ry:170,className:"graph-ring"}),p.jsx("ellipse",{cx:v.width/2,cy:v.height/2,rx:335,ry:248,className:"graph-ring"}),p.jsx("ellipse",{cx:v.width/2,cy:v.height/2,rx:445,ry:318,className:"graph-ring"}),v.visibleEdges.map((M,O)=>{const R=v.posMap.get(M.source),L=v.posMap.get(M.target);if(!R||!L)return null;const K=S&&(M.source===S||M.target===S),U=S&&!K;return p.jsx("line",{x1:R.x,y1:R.y,x2:L.x,y2:L.y,className:`graph-edge ${K?"highlighted":""} ${U?"dimmed":""}`},O)}),v.visibleNodes.map(M=>{const O=v.posMap.get(M.id);if(!O)return null;const R=gt[M.category],L=Math.min(7+M.degree*.85,16),K=o===M.id,U=E&&!E.has(M.id);return p.jsxs("g",{transform:`translate(${O.x}, ${O.y})`,className:`graph-node ${U?"dimmed":""} ${K?"selected":""}`,onMouseEnter:()=>m(M.id),onMouseLeave:()=>m(null),onClick:Y=>{Y.stopPropagation(),f(M.id)},children:[p.jsx("circle",{r:L+4,fill:R.accent,opacity:K?.28:.12}),p.jsx("circle",{r:L,fill:R.accent,stroke:"var(--bg-surface)",strokeWidth:2}),p.jsx("text",{y:L+14,textAnchor:"middle",className:"graph-label",children:M.title})]},M.id)})]})}),p.jsx("aside",{className:"graph-inspector",children:_?p.jsxs(p.Fragment,{children:[p.jsxs("div",{className:"entry-card-top",children:[p.jsx("span",{className:"mini-cat-pill",style:{color:gt[_.category].accent,background:gt[_.category].accentBg},children:gt[_.category].label}),p.jsx("span",{className:"mini-region-pill",children:_.region})]}),p.jsx("h2",{className:"inspector-title",children:_.title}),_.subtitle&&p.jsx("div",{className:"inspector-sub",children:_.subtitle}),p.jsx("p",{className:"inspector-summary",children:_.summary}),p.jsxs("div",{className:"inspector-stats",children:[p.jsxs("span",{children:["主动引用：",_.outgoingLinks.length]}),p.jsxs("span",{children:["反向引用：",_.backlinks.length]})]}),p.jsxs("button",{className:"primary-btn",onClick:()=>c(_.id),children:[p.jsx("span",{children:"阅读完整词条"}),p.jsx(fs,{size:15})]})]}):p.jsxs("div",{className:"inspector-empty",children:[p.jsx("div",{className:"inspector-empty-icon",children:"✦"}),p.jsx("h3",{children:"点击星图中的任意节点"}),p.jsx("p",{children:"节点大小代表该词条在世界树中的关联密集度。选中节点可查看档案梗概并一键跳转。"})]})})]})]})},kN=({entry:u,position:a})=>{if(!u||!a)return null;const i=gt[u.category],c=Math.min(Math.max(a.x+12,16),window.innerWidth-340),o=Math.min(a.y+18,window.innerHeight-210);return p.jsxs("div",{className:"wiki-hover-card",style:{left:c,top:o},children:[p.jsxs("div",{className:"hover-card-meta",children:[p.jsx("span",{className:"mini-cat-pill",style:{color:i.accent,background:i.accentBg},children:i.label}),p.jsx("span",{className:"mini-region-pill",children:u.region})]}),p.jsx("div",{className:"hover-card-title",children:u.title}),u.subtitle&&p.jsx("div",{className:"hover-card-subtitle",children:u.subtitle}),p.jsx("p",{className:"hover-card-summary",children:u.summary})]})};function ny(){const u=window.location.hash.replace(/^#/,"");if(!u||u==="/"||u==="")return{view:"home"};const a=u.match(/^\/entry\/(.+)$/);if(a)return{view:"entry",id:decodeURIComponent(a[1])};const i=u.match(/^\/category\/(.+)$/);return i?{view:"category",category:i[1]}:u==="/timeline"?{view:"timeline"}:u==="/graph"?{view:"graph"}:{view:"home"}}function wN(u){switch(u.view){case"home":return"#/";case"entry":return`#/entry/${encodeURIComponent(u.id)}`;case"category":return`#/category/${u.category}`;case"timeline":return"#/timeline";case"graph":return"#/graph"}}function TN(){const u=ge.useMemo(()=>Pf(),[]),[a,i]=ge.useState(()=>ny()),[c,o]=ge.useState(()=>localStorage.getItem("genshin-wiki-theme")==="dark"?"dark":"light"),[f,h]=ge.useState(()=>{try{const U=localStorage.getItem("genshin-wiki-bookmarks");return U?JSON.parse(U):[]}catch{return[]}}),[m,y]=ge.useState(!1),[g,S]=ge.useState(!1),[v,E]=ge.useState({id:null,pos:null});ge.useEffect(()=>{document.documentElement.setAttribute("data-theme",c),localStorage.setItem("genshin-wiki-theme",c)},[c]),ge.useEffect(()=>{localStorage.setItem("genshin-wiki-bookmarks",JSON.stringify(f))},[f]),ge.useEffect(()=>{const U=()=>{i(ny()),E({id:null,pos:null})};return window.addEventListener("hashchange",U),()=>window.removeEventListener("hashchange",U)},[]),ge.useEffect(()=>{window.scrollTo({top:0,behavior:"auto"})},[a]),ge.useEffect(()=>{const U=Y=>{(Y.metaKey||Y.ctrlKey)&&Y.key.toLowerCase()==="k"&&(Y.preventDefault(),y($=>!$))};return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)},[]);const _=ge.useCallback(U=>{const Y=wN(U);window.location.hash!==Y?window.location.hash=Y:(i(U),window.scrollTo({top:0,behavior:"smooth"})),E({id:null,pos:null})},[]),M=ge.useCallback(U=>{h(Y=>Y.includes(U)?Y.filter($=>$!==U):[U,...Y])},[]),O=ge.useCallback(()=>{if(u.entries.length===0)return;const U=u.entries[Math.floor(Math.random()*u.entries.length)];_({view:"entry",id:U.id})},[u.entries,_]),R=ge.useCallback((U,Y)=>{if(!U||!Y){E({id:null,pos:null});return}E({id:U,pos:{x:Y.clientX,y:Y.clientY}})},[]),L=a.view==="entry"?u.byId.get(a.id):void 0,K=v.id&&u.byId.get(v.id)||null;return p.jsxs("div",{className:"wiki-shell",children:[p.jsx(gN,{route:a,entries:u.entries,bookmarks:f,byId:u.byId,onNavigate:_,mobileOpen:g,onCloseMobile:()=>S(!1)}),p.jsxs("div",{className:"wiki-main-column",children:[p.jsx(pN,{route:a,currentEntry:L,theme:c,onToggleTheme:()=>o(U=>U==="light"?"dark":"light"),onOpenSearch:()=>y(!0),onOpenMobileMenu:()=>S(!0),onRandomEntry:O,onNavigate:_}),p.jsxs("main",{className:"wiki-content",children:[a.view==="home"&&p.jsx(bN,{entries:u.entries,edgeCount:u.graph.edges.length,onNavigate:_,onOpenSearch:()=>y(!0)}),a.view==="category"&&p.jsx(EN,{category:a.category,entries:u.entries,onSelectCategory:U=>_({view:"category",category:U}),onSelectEntry:U=>_({view:"entry",id:U})}),a.view==="timeline"&&p.jsx(NN,{byId:u.byId,onSelectEntry:U=>_({view:"entry",id:U})}),a.view==="graph"&&p.jsx(_N,{nodes:u.graph.nodes,edges:u.graph.edges,byId:u.byId,onSelectEntry:U=>_({view:"entry",id:U})}),a.view==="entry"&&(L?p.jsx(SN,{entry:L,byId:u.byId,isBookmarked:f.includes(L.id),onToggleBookmark:M,onNavigateEntry:U=>_({view:"entry",id:U}),onWikiLinkHover:R}):p.jsx("div",{className:"page-container",children:p.jsxs("div",{className:"empty-state",children:[p.jsx("h2",{children:"未找到该词条档案"}),p.jsxs("p",{children:["世界树中尚未记录编号为「",a.id,"」的词条。"]}),p.jsx("button",{className:"primary-btn",onClick:()=>_({view:"home"}),children:"返回档案库首页"})]})}))]})]}),p.jsx(yN,{open:m,entries:u.entries,onClose:()=>y(!1),onSelectEntry:U=>_({view:"entry",id:U})}),p.jsx(kN,{entry:K,position:v.pos})]})}pv.createRoot(document.getElementById("root")).render(p.jsx(Sl.StrictMode,{children:p.jsx(TN,{})}));
