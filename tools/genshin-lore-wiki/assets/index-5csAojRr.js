var iv=Object.defineProperty;var sv=(c,a,i)=>a in c?iv(c,a,{enumerable:!0,configurable:!0,writable:!0,value:i}):c[a]=i;var Rn=(c,a,i)=>sv(c,typeof a!="symbol"?a+"":a,i);(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const f of o)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(o){const f={};return o.integrity&&(f.integrity=o.integrity),o.referrerPolicy&&(f.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?f.credentials="include":o.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(o){if(o.ep)return;o.ep=!0;const f=i(o);fetch(o.href,f)}})();function ay(c){return c&&c.__esModule&&Object.prototype.hasOwnProperty.call(c,"default")?c.default:c}var af={exports:{}},Fi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ap;function cv(){if(Ap)return Fi;Ap=1;var c=Symbol.for("react.transitional.element"),a=Symbol.for("react.fragment");function i(r,o,f){var h=null;if(f!==void 0&&(h=""+f),o.key!==void 0&&(h=""+o.key),"key"in o){f={};for(var d in o)d!=="key"&&(f[d]=o[d])}else f=o;return o=f.ref,{$$typeof:c,type:r,key:h,ref:o!==void 0?o:null,props:f}}return Fi.Fragment=a,Fi.jsx=i,Fi.jsxs=i,Fi}var Tp;function rv(){return Tp||(Tp=1,af.exports=cv()),af.exports}var p=rv(),sf={exports:{}},cn={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function uv(){if(zp)return cn;zp=1;var c=Symbol.for("react.transitional.element"),a=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),k=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),S=Symbol.iterator;function B(w){return w===null||typeof w!="object"?null:(w=S&&w[S]||w["@@iterator"],typeof w=="function"?w:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q=Object.assign,D={};function I(w,H,F){this.props=w,this.context=H,this.refs=D,this.updater=F||x}I.prototype.isReactComponent={},I.prototype.setState=function(w,H){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,H,"setState")},I.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function R(){}R.prototype=I.prototype;function Y(w,H,F){this.props=w,this.context=H,this.refs=D,this.updater=F||x}var Q=Y.prototype=new R;Q.constructor=Y,q(Q,I.prototype),Q.isPureReactComponent=!0;var $=Array.isArray;function G(){}var U={H:null,A:null,T:null,S:null},en=Object.prototype.hasOwnProperty;function an(w,H,F){var P=F.ref;return{$$typeof:c,type:w,key:H,ref:P!==void 0?P:null,props:F}}function pn(w,H){return an(w.type,H,w.props)}function zn(w){return typeof w=="object"&&w!==null&&w.$$typeof===c}function Hn(w){var H={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(F){return H[F]})}var Ke=/\/+/g;function ne(w,H){return typeof w=="object"&&w!==null&&w.key!=null?Hn(""+w.key):H.toString(36)}function K(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(G,G):(w.status="pending",w.then(function(H){w.status==="pending"&&(w.status="fulfilled",w.value=H)},function(H){w.status==="pending"&&(w.status="rejected",w.reason=H)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function J(w,H,F,P,vn){var kn=typeof w;(kn==="undefined"||kn==="boolean")&&(w=null);var wn=!1;if(w===null)wn=!0;else switch(kn){case"bigint":case"string":case"number":wn=!0;break;case"object":switch(w.$$typeof){case c:case a:wn=!0;break;case v:return wn=w._init,J(wn(w._payload),H,F,P,vn)}}if(wn)return vn=vn(w),wn=P===""?"."+ne(w,0):P,$(vn)?(F="",wn!=null&&(F=wn.replace(Ke,"$&/")+"/"),J(vn,H,F,"",function(wt){return wt})):vn!=null&&(zn(vn)&&(vn=pn(vn,F+(vn.key==null||w&&w.key===vn.key?"":(""+vn.key).replace(Ke,"$&/")+"/")+wn)),H.push(vn)),1;wn=0;var Z=P===""?".":P+":";if($(w))for(var sn=0;sn<w.length;sn++)P=w[sn],kn=Z+ne(P,sn),wn+=J(P,H,F,kn,vn);else if(sn=B(w),typeof sn=="function")for(w=sn.call(w),sn=0;!(P=w.next()).done;)P=P.value,kn=Z+ne(P,sn++),wn+=J(P,H,F,kn,vn);else if(kn==="object"){if(typeof w.then=="function")return J(K(w),H,F,P,vn);throw H=String(w),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return wn}function tn(w,H,F){if(w==null)return w;var P=[],vn=0;return J(w,P,"","",function(kn){return H.call(F,kn,vn++)}),P}function En(w){if(w._status===-1){var H=w._result,F=H();F.then(function(P){(w._status===0||w._status===-1)&&(w._status=1,w._result=P,F.status===void 0&&(F.status="fulfilled",F.value=P))},function(P){(w._status===0||w._status===-1)&&(w._status=2,w._result=P,F.status===void 0&&(F.status="rejected",F.reason=P))}),w._status===-1&&(w._status=0,w._result=F)}if(w._status===1)return w._result.default;throw w._result}var hn=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function ce(w){var H=U.T,F={};F.types=H!==null?H.types:null,U.T=F;try{var P=w(),vn=U.S;vn!==null&&vn(F,P),typeof P=="object"&&P!==null&&typeof P.then=="function"&&P.then(G,hn)}catch(kn){hn(kn)}finally{H!==null&&F.types!==null&&(H.types=F.types),U.T=H}}function te(w){var H=U.T;if(H!==null){var F=H.types;F===null?H.types=[w]:F.indexOf(w)===-1&&F.push(w)}else ce(te.bind(null,w))}var re={map:tn,forEach:function(w,H,F){tn(w,function(){H.apply(this,arguments)},F)},count:function(w){var H=0;return tn(w,function(){H++}),H},toArray:function(w){return tn(w,function(H){return H})||[]},only:function(w){if(!zn(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return cn.Activity=k,cn.Children=re,cn.Component=I,cn.Fragment=i,cn.Profiler=o,cn.PureComponent=Y,cn.StrictMode=r,cn.Suspense=y,cn.ViewTransition=_,cn.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=U,cn.__COMPILER_RUNTIME={__proto__:null,c:function(w){return U.H.useMemoCache(w)}},cn.addTransitionType=te,cn.cache=function(w){return function(){return w.apply(null,arguments)}},cn.cacheSignal=function(){return null},cn.cloneElement=function(w,H,F){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var P=q({},w.props),vn=w.key;if(H!=null)for(kn in H.key!==void 0&&(vn=""+H.key),H)!en.call(H,kn)||kn==="key"||kn==="__self"||kn==="__source"||kn==="ref"&&H.ref===void 0||(P[kn]=H[kn]);var kn=arguments.length-2;if(kn===1)P.children=F;else if(1<kn){for(var wn=Array(kn),Z=0;Z<kn;Z++)wn[Z]=arguments[Z+2];P.children=wn}return an(w.type,vn,P)},cn.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},cn.createElement=function(w,H,F){var P,vn={},kn=null;if(H!=null)for(P in H.key!==void 0&&(kn=""+H.key),H)en.call(H,P)&&P!=="key"&&P!=="__self"&&P!=="__source"&&(vn[P]=H[P]);var wn=arguments.length-2;if(wn===1)vn.children=F;else if(1<wn){for(var Z=Array(wn),sn=0;sn<wn;sn++)Z[sn]=arguments[sn+2];vn.children=Z}if(w&&w.defaultProps)for(P in wn=w.defaultProps,wn)vn[P]===void 0&&(vn[P]=wn[P]);return an(w,kn,vn)},cn.createRef=function(){return{current:null}},cn.forwardRef=function(w){return{$$typeof:d,render:w}},cn.isValidElement=zn,cn.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:En}},cn.memo=function(w,H){return{$$typeof:g,type:w,compare:H===void 0?null:H}},cn.startTransition=ce,cn.unstable_useCacheRefresh=function(){return U.H.useCacheRefresh()},cn.use=function(w){return U.H.use(w)},cn.useActionState=function(w,H,F){return U.H.useActionState(w,H,F)},cn.useCallback=function(w,H){return U.H.useCallback(w,H)},cn.useContext=function(w){return U.H.useContext(w)},cn.useDebugValue=function(){},cn.useDeferredValue=function(w,H){return U.H.useDeferredValue(w,H)},cn.useEffect=function(w,H){return U.H.useEffect(w,H)},cn.useEffectEvent=function(w){return U.H.useEffectEvent(w)},cn.useId=function(){return U.H.useId()},cn.useImperativeHandle=function(w,H,F){return U.H.useImperativeHandle(w,H,F)},cn.useInsertionEffect=function(w,H){return U.H.useInsertionEffect(w,H)},cn.useLayoutEffect=function(w,H){return U.H.useLayoutEffect(w,H)},cn.useMemo=function(w,H){return U.H.useMemo(w,H)},cn.useOptimistic=function(w,H){return U.H.useOptimistic(w,H)},cn.useReducer=function(w,H,F){return U.H.useReducer(w,H,F)},cn.useRef=function(w){return U.H.useRef(w)},cn.useState=function(w){return U.H.useState(w)},cn.useSyncExternalStore=function(w,H,F){return U.H.useSyncExternalStore(w,H,F)},cn.useTransition=function(){return U.H.useTransition()},cn.version="19.3.1",cn}var Op;function zf(){return Op||(Op=1,sf.exports=uv()),sf.exports}var gn=zf();const Ht=ay(gn);var cf={exports:{}},Pi={},rf={exports:{}},uf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cp;function ov(){return Cp||(Cp=1,(function(c){function a(K,J){var tn=K.length;K.push(J);n:for(;0<tn;){var En=tn-1>>>1,hn=K[En];if(0<o(hn,J))K[En]=J,K[tn]=hn,tn=En;else break n}}function i(K){return K.length===0?null:K[0]}function r(K){if(K.length===0)return null;var J=K[0],tn=K.pop();if(tn!==J){K[0]=tn;n:for(var En=0,hn=K.length,ce=hn>>>1;En<ce;){var te=2*(En+1)-1,re=K[te],w=te+1,H=K[w];if(0>o(re,tn))w<hn&&0>o(H,re)?(K[En]=H,K[w]=tn,En=w):(K[En]=re,K[te]=tn,En=te);else if(w<hn&&0>o(H,tn))K[En]=H,K[w]=tn,En=w;else break n}}return J}function o(K,J){var tn=K.sortIndex-J.sortIndex;return tn!==0?tn:K.id-J.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;c.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();c.unstable_now=function(){return h.now()-d}}var y=[],g=[],v=1,k=null,_=3,S=!1,B=!1,x=!1,q=!1,D=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function Y(K){for(var J=i(g);J!==null;){if(J.callback===null)r(g);else if(J.startTime<=K)r(g),J.sortIndex=J.expirationTime,a(y,J);else break;J=i(g)}}function Q(K){if(x=!1,Y(K),!B)if(i(y)!==null)B=!0,$||($=!0,zn());else{var J=i(g);J!==null&&ne(Q,J.startTime-K)}}var $=!1,G=-1,U=5,en=-1;function an(){return q?!0:!(c.unstable_now()-en<U)}function pn(){if(q=!1,$){var K=c.unstable_now();en=K;var J=!0;try{n:{B=!1,x&&(x=!1,I(G),G=-1),S=!0;var tn=_;try{e:{for(Y(K),k=i(y);k!==null&&!(k.expirationTime>K&&an());){var En=k.callback;if(typeof En=="function"){k.callback=null,_=k.priorityLevel;var hn=En(k.expirationTime<=K);if(K=c.unstable_now(),typeof hn=="function"){k.callback=hn,Y(K),J=!0;break e}k===i(y)&&r(y),Y(K)}else r(y);k=i(y)}if(k!==null)J=!0;else{var ce=i(g);ce!==null&&ne(Q,ce.startTime-K),J=!1}}break n}finally{k=null,_=tn,S=!1}J=void 0}}finally{J?zn():$=!1}}}var zn;if(typeof R=="function")zn=function(){R(pn)};else if(typeof MessageChannel<"u"){var Hn=new MessageChannel,Ke=Hn.port2;Hn.port1.onmessage=pn,zn=function(){Ke.postMessage(null)}}else zn=function(){D(pn,0)};function ne(K,J){G=D(function(){K(c.unstable_now())},J)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(K){K.callback=null},c.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<K?Math.floor(1e3/K):5},c.unstable_getCurrentPriorityLevel=function(){return _},c.unstable_next=function(K){switch(_){case 1:case 2:case 3:var J=3;break;default:J=_}var tn=_;_=J;try{return K()}finally{_=tn}},c.unstable_requestPaint=function(){q=!0},c.unstable_runWithPriority=function(K,J){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var tn=_;_=K;try{return J()}finally{_=tn}},c.unstable_scheduleCallback=function(K,J,tn){var En=c.unstable_now();switch(typeof tn=="object"&&tn!==null?(tn=tn.delay,tn=typeof tn=="number"&&0<tn?En+tn:En):tn=En,K){case 1:var hn=-1;break;case 2:hn=250;break;case 5:hn=1073741823;break;case 4:hn=1e4;break;default:hn=5e3}return hn=tn+hn,K={id:v++,callback:J,priorityLevel:K,startTime:tn,expirationTime:hn,sortIndex:-1},tn>En?(K.sortIndex=tn,a(g,K),i(y)===null&&K===i(g)&&(x?(I(G),G=-1):x=!0,ne(Q,tn-En))):(K.sortIndex=hn,a(y,K),B||S||(B=!0,$||($=!0,zn()))),K},c.unstable_shouldYield=an,c.unstable_wrapCallback=function(K){var J=_;return function(){var tn=_;_=J;try{return K.apply(this,arguments)}finally{_=tn}}}})(uf)),uf}var jp;function fv(){return jp||(jp=1,rf.exports=ov()),rf.exports}var of={exports:{}},pe={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function hv(){if(qp)return pe;qp=1;var c=zf();function a(v){var k="https://react.dev/errors/"+v;if(1<arguments.length){k+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)k+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+k+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(a(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,k,_){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:S==null?null:S===h?h:""+S,children:v,containerInfo:k,implementation:_}}var y=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,k){if(v==="font")return"";if(typeof k=="string")return k==="use-credentials"?k:""}return pe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,pe.browser=function(v){return{$$typeof:f,_reason:v}},pe.createPortal=function(v,k){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!k||k.nodeType!==1&&k.nodeType!==9&&k.nodeType!==11)throw Error(a(299));return d(v,k,null,_)},pe.flushSync=function(v){var k=y.T,_=r.p;try{if(y.T=null,r.p=2,v)return v()}finally{y.T=k,r.p=_,r.d.f()}},pe.preconnect=function(v,k){typeof v=="string"&&(k?(k=k.crossOrigin,k=typeof k=="string"?k==="use-credentials"?k:"":void 0):k=null,r.d.C(v,k))},pe.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},pe.preinit=function(v,k){if(typeof v=="string"&&k&&typeof k.as=="string"){var _=k.as,S=g(_,k.crossOrigin),B=typeof k.integrity=="string"?k.integrity:void 0,x=typeof k.fetchPriority=="string"?k.fetchPriority:void 0;_==="style"?r.d.S(v,typeof k.precedence=="string"?k.precedence:void 0,{crossOrigin:S,integrity:B,fetchPriority:x}):_==="script"&&r.d.X(v,{crossOrigin:S,integrity:B,fetchPriority:x,nonce:typeof k.nonce=="string"?k.nonce:void 0})}},pe.preinitModule=function(v,k){if(typeof v=="string")if(typeof k=="object"&&k!==null){if(k.as==null||k.as==="script"){var _=g(k.as,k.crossOrigin);r.d.M(v,{crossOrigin:_,integrity:typeof k.integrity=="string"?k.integrity:void 0,nonce:typeof k.nonce=="string"?k.nonce:void 0,fetchPriority:typeof k.fetchPriority=="string"?k.fetchPriority:void 0})}}else k==null&&r.d.M(v)},pe.preload=function(v,k){if(typeof v=="string"&&typeof k=="object"&&k!==null&&typeof k.as=="string"){var _=k.as,S=g(_,k.crossOrigin);r.d.L(v,_,{crossOrigin:S,integrity:typeof k.integrity=="string"?k.integrity:void 0,nonce:typeof k.nonce=="string"?k.nonce:void 0,type:typeof k.type=="string"?k.type:void 0,fetchPriority:typeof k.fetchPriority=="string"?k.fetchPriority:void 0,referrerPolicy:typeof k.referrerPolicy=="string"?k.referrerPolicy:void 0,imageSrcSet:typeof k.imageSrcSet=="string"?k.imageSrcSet:void 0,imageSizes:typeof k.imageSizes=="string"?k.imageSizes:void 0,media:typeof k.media=="string"?k.media:void 0})}},pe.preloadModule=function(v,k){if(typeof v=="string")if(k){var _=g(k.as,k.crossOrigin);r.d.m(v,{as:typeof k.as=="string"&&k.as!=="script"?k.as:void 0,crossOrigin:_,integrity:typeof k.integrity=="string"?k.integrity:void 0,nonce:typeof k.nonce=="string"?k.nonce:void 0,fetchPriority:typeof k.fetchPriority=="string"?k.fetchPriority:void 0})}else r.d.m(v)},pe.requestFormReset=function(v){r.d.r(v)},pe.unstable_batchedUpdates=function(v,k){return v(k)},pe.useFormState=function(v,k,_){return y.H.useFormState(v,k,_)},pe.useFormStatus=function(){return y.H.useHostTransitionStatus()},pe.version="19.3.1",pe}var Bp;function mv(){if(Bp)return of.exports;Bp=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(a){console.error(a)}}return c(),of.exports=hv(),of.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rp;function dv(){if(Rp)return Pi;Rp=1;var c=fv(),a=zf(),i=mv();function r(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function f(n){for(var e=n,t=e;t&&!t.alternate;)e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;for(;e.return;)e=e.return;return e.tag===3?n:null}function h(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function d(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function y(n){if(f(n)!==n)throw Error(r(188))}function g(n){var e=n.alternate;if(!e){if(e=f(n),e===null)throw Error(r(188));return e!==n?null:n}for(var t=n,l=e;;){var s=t.return;if(s===null)break;var u=s.alternate;if(u===null){if(l=s.return,l!==null){t=l;continue}break}if(s.child===u.child){for(u=s.child;u;){if(u===t)return y(s),n;if(u===l)return y(s),e;u=u.sibling}throw Error(r(188))}if(t.return!==l.return)t=s,l=u;else{for(var m=!1,b=s.child;b;){if(b===t){m=!0,t=s,l=u;break}if(b===l){m=!0,l=s,t=u;break}b=b.sibling}if(!m){for(b=u.child;b;){if(b===t){m=!0,t=u,l=s;break}if(b===l){m=!0,l=u,t=s;break}b=b.sibling}if(!m)throw Error(r(189))}}if(t.alternate!==l)throw Error(r(190))}if(t.tag!==3)throw Error(r(188));return t.stateNode.current===t?n:e}function v(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=v(n),e!==null)return e;n=n.sibling}return null}function k(n,e,t,l,s,u){for(;n!==null;){if((n.tag===5||n.tag===27||n.tag===6)&&t(n,l,s,u)||(n.tag!==22||n.memoizedState===null)&&(e||n.tag!==5&&n.tag!==27)&&k(n.child,e,t,l,s,u))return!0;n=n.sibling}return!1}function _(n){for(n=n.return;n!==null;){if(n.tag===3||n.tag===5||n.tag===27)return n;n=n.return}return null}function S(n){var e=!1;for(n=n.return;n!==null&&(n.tag===4&&(e=!0),!(n.tag===3||n.tag===5||n.tag===27));)n=n.return;return e}function B(n){var e=[null,null],t=_(n);return t===null||x(e,n,t.child,{foundSelf:!1}),e}function x(n,e,t,l){for(;t!==null;){if(t===e)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return n[1]=t,!0;n[0]=t}else if((t.tag!==22||t.memoizedState===null)&&x(n,e,t.child,l))return!0;t=t.sibling}return!1}function q(n){switch(n.tag){case 5:case 27:case 6:return n.stateNode;case 3:return n.stateNode.containerInfo;default:throw Error(r(559))}}var D=null,I=null;function R(n,e,t){return n===t?!0:n===e?(D=n,!0):!1}function Y(n,e,t){return n===t?(I=n,!1):n===e?(I!==null&&(D=n),!0):!1}function Q(n){if(n===null)return null;do n=n===null?null:n.return;while(n&&n.tag!==5&&n.tag!==27&&n.tag!==3);return n||null}function $(n,e,t){for(var l=0,s=n;s;s=t(s))l++;s=0;for(var u=e;u;u=t(u))s++;for(;0<l-s;)n=t(n),l--;for(;0<s-l;)e=t(e),s--;for(;l--;){if(n===e||e!==null&&n===e.alternate)return n;n=t(n),e=t(e)}return null}var G=Object.assign,U=Symbol.for("react.element"),en=Symbol.for("react.transitional.element"),an=Symbol.for("react.portal"),pn=Symbol.for("react.fragment"),zn=Symbol.for("react.strict_mode"),Hn=Symbol.for("react.profiler"),Ke=Symbol.for("react.consumer"),ne=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),tn=Symbol.for("react.suspense_list"),En=Symbol.for("react.memo"),hn=Symbol.for("react.lazy"),ce=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),re=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),H=Symbol.for("react.recoverable"),F=Symbol.iterator;function P(n){return n===null||typeof n!="object"?null:(n=F&&n[F]||n["@@iterator"],typeof n=="function"?n:null)}var vn=Symbol.for("react.client.reference");function kn(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===vn?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case pn:return"Fragment";case Hn:return"Profiler";case zn:return"StrictMode";case J:return"Suspense";case tn:return"SuspenseList";case ce:return"Activity";case w:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case an:return"Portal";case ne:return n.displayName||"Context";case Ke:return(n._context.displayName||"Context")+".Consumer";case K:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case En:return e=n.displayName||null,e!==null?e:kn(n.type)||"Memo";case hn:e=n._payload,n=n._init;try{return kn(n(e))}catch{}}return null}var wn=Array.isArray,Z=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,sn=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt={pending:!1,data:null,method:null,action:null},Er=[],Pl=-1;function ot(n){return{current:n}}function ue(n){0>Pl||(n.current=Er[Pl],Er[Pl]=null,Pl--)}function Mn(n,e){Pl++,Er[Pl]=n.current,n.current=e}var ft=ot(null),ai=ot(null),Qt=ot(null),bs=ot(null);function vs(n,e){switch(Mn(Qt,e),Mn(ai,n),Mn(ft,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?Mg(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=Mg(e),n=Lg(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}ue(ft),Mn(ft,n)}function na(){ue(ft),ue(ai),ue(Qt)}function Nr(n){var e=n.memoizedState;e!==null&&(Ha._currentValue=e.memoizedState,Mn(bs,n)),e=ft.current;var t=Lg(e,n.type);e!==t&&(Mn(ai,n),Mn(ft,t))}function ks(n){ai.current===n&&(ue(ft),ue(ai)),bs.current===n&&(ue(bs),Ha._currentValue=wt)}var Sr,lh;function Xt(n){if(Sr===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Sr=e&&e[1]||"",lh=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Sr+n+lh}var wr=!1;function xr(n,e){if(!n||wr)return"";wr=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var L=function(){throw Error()};if(Object.defineProperty(L.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(L,[])}catch(V){var A=V}Reflect.construct(n,[],L)}else{try{L.call()}catch(V){A=V}L=!1;try{var C=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),L=!0,new n}finally{L&&(C!==void 0?Object.defineProperty(n.prototype,"props",C):delete n.prototype.props)}}}else{try{throw Error()}catch(V){A=V}(L=n())&&typeof L.catch=="function"&&L.catch(function(){})}}catch(V){if(V&&A&&typeof V.stack=="string")return[V.stack,A.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),m=u[0],b=u[1];if(m&&b){var E=m.split(`
`),z=b.split(`
`);for(s=l=0;l<E.length&&!E[l].includes("DetermineComponentFrameRoot");)l++;for(;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;if(l===E.length||s===z.length)for(l=E.length-1,s=z.length-1;1<=l&&0<=s&&E[l]!==z[s];)s--;for(;1<=l&&0<=s;l--,s--)if(E[l]!==z[s]){if(l!==1||s!==1)do if(l--,s--,0>s||E[l]!==z[s]){var j=`
`+E[l].replace(" at new "," at ");return n.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",n.displayName)),j}while(1<=l&&0<=s);break}}}finally{wr=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?Xt(t):""}function ub(n,e){switch(n.tag){case 26:case 27:case 5:return Xt(n.type);case 16:return Xt("Lazy");case 13:return n.child!==e&&e!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return xr(n.type,!1);case 11:return xr(n.type.render,!1);case 1:return xr(n.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function ah(n){try{var e="",t=null;do e+=ub(n,t),t=n,n=n.return;while(n);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ar=Object.prototype.hasOwnProperty,Tr=c.unstable_scheduleCallback,zr=c.unstable_cancelCallback,ob=c.unstable_shouldYield,fb=c.unstable_requestPaint,je=c.unstable_now,hb=c.unstable_getCurrentPriorityLevel,ih=c.unstable_ImmediatePriority,sh=c.unstable_UserBlockingPriority,_s=c.unstable_NormalPriority,mb=c.unstable_LowPriority,ch=c.unstable_IdlePriority,db=c.log,gb=c.unstable_setDisableYieldValue,ii=null,qe=null;function $t(n){if(typeof db=="function"&&gb(n),qe&&typeof qe.setStrictMode=="function")try{qe.setStrictMode(ii,n)}catch{}}var Be=Math.clz32?Math.clz32:bb,pb=Math.log,yb=Math.LN2;function bb(n){return n>>>=0,n===0?32:31-(pb(n)/yb|0)|0}var Es=256,Ns=262144,Ss=4194304;function Sl(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function ws(n,e,t){var l=n.pendingLanes;if(l===0)return 0;var s=0,u=n.suspendedLanes,m=n.pingedLanes;n=n.warmLanes;var b=l&134217727;return b!==0?(l=b&~u,l!==0?s=Sl(l):(m&=b,m!==0?s=Sl(m):t||(t=b&~n,t!==0&&(s=Sl(t))))):(b=l&~u,b!==0?s=Sl(b):m!==0?s=Sl(m):t||(t=l&~n,t!==0&&(s=Sl(t)))),s===0?0:e!==0&&e!==s&&(e&u)===0&&(u=s&-s,t=e&-e,u>=t||u===32&&(t&4194048)!==0)?e:s}function si(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function rh(n,e){(e&8)!==0&&(e|=e&32);var t=n.entangledLanes;if(t!==0)for(n=n.entanglements,t&=e;0<t;){var l=31-Be(t),s=1<<l;e|=n[l],t&=~s}return e}function vb(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uh(){var n=Ss;return Ss<<=1,(Ss&62914560)===0&&(Ss=4194304),n}function Or(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ci(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function kb(n,e,t,l,s,u){var m=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var b=n.entanglements,E=n.expirationTimes,z=n.hiddenUpdates;for(t=m&~t;0<t;){var j=31-Be(t),L=1<<j;b[j]=0,E[j]=-1;var A=z[j];if(A!==null)for(z[j]=null,j=0;j<A.length;j++){var C=A[j];C!==null&&(C.lane&=-536870913)}t&=~L}l!==0&&oh(n,l,0),u!==0&&s===0&&n.tag!==0&&(n.suspendedLanes|=u&~(m&~e))}function oh(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var l=31-Be(e);n.entangledLanes|=e,n.entanglements[l]=n.entanglements[l]|1073741824|t&261930}function fh(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var l=31-Be(t),s=1<<l;s&e|n[l]&e&&(n[l]|=e),t&=~s}}function hh(n,e){var t=e&-e;return t=(t&42)!==0?1:Cr(t),(t&(n.suspendedLanes|e))!==0?0:t}function Cr(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function jr(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function mh(){var n=sn.p;return n!==0?n:(n=window.event,n===void 0?32:kp(n.type))}function dh(n,e){var t=sn.p;try{return sn.p=n,e()}finally{sn.p=t}}var xt=Math.random().toString(36).slice(2),oe="__reactFiber$"+xt,xe="__reactProps$"+xt,ea="__reactContainer$"+xt,gh="__reactEvents$"+xt,_b="__reactListeners$"+xt,Eb="__reactHandles$"+xt,ph="__reactResources$"+xt,ri="__reactMarker$"+xt,xs="__reactLoad$"+xt;function As(n){delete n[oe],delete n[xe],delete n[_b],delete n[Eb]}function wl(n){var e;if(e=n[oe])return e;for(var t=n.parentNode;t;){if(e=t[ea]||t[oe]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=np(n);n!==null;){if(t=n[oe])return t;n=np(n)}return e}n=t,t=n.parentNode}return null}function ta(n){if(n=n[oe]||n[ea]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function ui(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(r(33))}function la(n){var e=n[ph];return e||(e=n[ph]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function le(n){n[ri]=!0}function yh(n){n[xs]=void 0}var bh=new Set,vh={};function xl(n,e){aa(n,e),aa(n+"Capture",e)}function aa(n,e){for(vh[n]=e,n=0;n<e.length;n++)bh.add(e[n])}var Nb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),kh={},_h={};function Sb(n){return Ar.call(_h,n)?!0:Ar.call(kh,n)?!1:Nb.test(n)?_h[n]=!0:(kh[n]=!0,!1)}var Nn=!1;function Eh(){var n=Nn;return Nn=!1,n}function Ts(n,e,t){if(Sb(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,t)}}function zs(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,t)}}function At(n,e,t,l){if(l===null)n.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,l)}}function Re(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Nh(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function wb(n,e,t){var l=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var s=l.get,u=l.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return s.call(this)},set:function(m){t=""+m,u.call(this,m)}}),Object.defineProperty(n,e,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(m){t=""+m},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function qr(n){if(!n._valueTracker){var e=Nh(n)?"checked":"value";n._valueTracker=wb(n,e,""+n[e])}}function Sh(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),l="";return n&&(l=Nh(n)?n.checked?"true":"false":n.value),n=l,n!==t?(e.setValue(n),!0):!1}var xb=/[\n"\\]/g;function Ve(n){return n.replace(xb,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Br(n,e,t,l,s,u,m,b){n.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?n.type=m:n.removeAttribute("type"),e!=null?m==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+Re(e)):n.value!==""+Re(e)&&(n.value=""+Re(e)):m!=="submit"&&m!=="reset"||n.removeAttribute("value"),e!=null?m==="number"&&n.value==e?Rr(n,Re(n.value)):Rr(n,Re(e)):t!=null?Rr(n,Re(t)):l!=null&&n.removeAttribute("value"),s==null&&u!=null&&(n.defaultChecked=!!u),s!=null&&(n.checked=s&&typeof s!="function"&&typeof s!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?n.name=""+Re(b):n.removeAttribute("name")}function wh(n,e,t,l,s,u,m,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(n.type=u),e!=null||t!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){qr(n);return}t=t!=null?""+Re(t):"",e=e!=null?""+Re(e):t,b||e===n.value||(n.value=e),n.defaultValue=e}l=l??s,l=typeof l!="function"&&typeof l!="symbol"&&!!l,n.checked=b?n.checked:!!l,n.defaultChecked=!!l,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(n.name=m),qr(n)}function Rr(n,e){n.defaultValue!==""+e&&(n.defaultValue=""+e)}function ia(n,e,t,l){if(n=n.options,e){e={};for(var s=0;s<t.length;s++)e["$"+t[s]]=!0;for(t=0;t<n.length;t++)s=e.hasOwnProperty("$"+n[t].value),n[t].selected!==s&&(n[t].selected=s),s&&l&&(n[t].defaultSelected=!0)}else{for(t=""+Re(t),e=null,s=0;s<n.length;s++){if(n[s].value===t){n[s].selected=!0,l&&(n[s].defaultSelected=!0);return}e!==null||n[s].disabled||(e=n[s])}e!==null&&(e.selected=!0)}}function xh(n,e,t){if(e!=null&&(e=""+Re(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+Re(t):""}function Ah(n,e,t,l){if(e==null){if(l!=null){if(t!=null)throw Error(r(92));if(wn(l)){if(1<l.length)throw Error(r(93));l=l[0]}t=l}t==null&&(t=""),e=t}t=Re(e),n.defaultValue=t,l=n.textContent,l===t&&l!==""&&l!==null&&(n.value=l),qr(n)}function sa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ab=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Th(n,e,t){var l=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":l?n.setProperty(e,t):typeof t!="number"||t===0||Ab.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function zh(n,e,t){if(e!=null&&typeof e!="object")throw Error(r(62));if(n=n.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?n.setProperty(l,""):l==="float"?n.cssFloat="":n[l]="",Nn=!0);for(var s in e)l=e[s],e.hasOwnProperty(s)&&t[s]!==l&&(Th(n,s,l),Nn=!0)}else for(var u in e)e.hasOwnProperty(u)&&Th(n,u,e[u])}function Mr(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Os(n){return zb.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function ht(){}var Lr=null;function Dr(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ca=null,ra=null;function Oh(n){var e=ta(n);if(e&&(n=e.stateNode)){var t=n[xe]||null;n:switch(n=e.stateNode,e.type){case"input":if(Br(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Ve(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var l=t[e];if(l!==n&&l.form===n.form){var s=l[xe]||null;if(!s)throw Error(r(90));Br(l,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(e=0;e<t.length;e++)l=t[e],l.form===n.form&&Sh(l)}break n;case"textarea":xh(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&ia(n,!!t.multiple,e,!1)}}}var Gr=!1;function Ch(n,e,t){if(Gr)return n(e,t);Gr=!0;try{var l=n(e);return l}finally{if(Gr=!1,(ca!==null||ra!==null)&&(Oc(),ca&&(e=ca,n=ra,ra=ca=null,Oh(e),n)))for(e=0;e<n.length;e++)Oh(n[e])}}function oi(n,e){var t=n.stateNode;if(t===null)return null;var l=t[xe]||null;if(l===null)return null;t=l[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(r(231,e,typeof t));return t}var Tt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ur=!1;if(Tt)try{var fi={};Object.defineProperty(fi,"passive",{get:function(){Ur=!0}}),window.addEventListener("test",fi,fi),window.removeEventListener("test",fi,fi)}catch{Ur=!1}var Wt=null,Hr=null,Cs=null;function jh(){if(Cs)return Cs;var n,e=Hr,t=e.length,l,s="value"in Wt?Wt.value:Wt.textContent,u=s.length;for(n=0;n<t&&e[n]===s[n];n++);var m=t-n;for(l=1;l<=m&&e[t-l]===s[u-l];l++);return Cs=s.slice(n,1<l?1-l:void 0)}function js(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function qs(){return!0}function qh(){return!1}function ve(n){function e(t,l,s,u,m){this._reactName=t,this._targetInst=s,this.type=l,this.nativeEvent=u,this.target=m,this.currentTarget=null;for(var b in n)n.hasOwnProperty(b)&&(t=n[b],this[b]=t?t(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?qs:qh,this.isPropagationStopped=qh,this}return G(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=qs)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=qs)},persist:function(){},isPersistent:qs}),e}var Zt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bs=ve(Zt),hi=G({},Zt,{view:0,detail:0}),Ob=ve(hi),Yr,Kr,mi,Rs=G({},hi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ir,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==mi&&(mi&&n.type==="mousemove"?(Yr=n.screenX-mi.screenX,Kr=n.screenY-mi.screenY):Kr=Yr=0,mi=n),Yr)},movementY:function(n){return"movementY"in n?n.movementY:Kr}}),Bh=ve(Rs),Cb=G({},Rs,{dataTransfer:0}),jb=ve(Cb),qb=G({},hi,{relatedTarget:0}),Vr=ve(qb),Bb=G({},Zt,{animationName:0,elapsedTime:0,pseudoElement:0}),Rb=ve(Bb),Mb=G({},Zt,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Lb=ve(Mb),Db=G({},Zt,{data:0}),Rh=ve(Db),Gb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ub={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yb(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Hb[n])?!!e[n]:!1}function Ir(){return Yb}var Kb=G({},hi,{key:function(n){if(n.key){var e=Gb[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=js(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Ub[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ir,charCode:function(n){return n.type==="keypress"?js(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?js(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Vb=ve(Kb),Ib=G({},Rs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mh=ve(Ib),Qb=G({},Zt,{submitter:0}),Xb=ve(Qb),$b=G({},hi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ir}),Wb=ve($b),Zb=G({},Zt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jb=ve(Zb),Fb=G({},Rs,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Pb=ve(Fb),n0=G({},Zt,{newState:0,oldState:0,source:0}),e0=ve(n0),t0=[9,13,27,32],Qr=Tt&&"CompositionEvent"in window,di=null;Tt&&"documentMode"in document&&(di=document.documentMode);var l0=Tt&&"TextEvent"in window&&!di,Lh=Tt&&(!Qr||di&&8<di&&11>=di),Dh=" ",Gh=!1;function Uh(n,e){switch(n){case"keyup":return t0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ua=!1;function a0(n,e){switch(n){case"compositionend":return Hh(e);case"keypress":return e.which!==32?null:(Gh=!0,Dh);case"textInput":return n=e.data,n===Dh&&Gh?null:n;default:return null}}function i0(n,e){if(ua)return n==="compositionend"||!Qr&&Uh(n,e)?(n=jh(),Cs=Hr=Wt=null,ua=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Lh&&e.locale!=="ko"?null:e.data;default:return null}}var s0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yh(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!s0[n.type]:e==="textarea"}function Kh(n,e,t,l){ca?ra?ra.push(l):ra=[l]:ca=l,e=Mc(e,"onChange"),0<e.length&&(t=new Bs("onChange","change",null,t,l),n.push({event:t,listeners:e}))}var gi=null,pi=null;function c0(n){Og(n,0)}function Ms(n){var e=ui(n);if(Sh(e))return n}function Vh(n,e){if(n==="change")return e}var Ih=!1;if(Tt){var Xr;if(Tt){var $r="oninput"in document;if(!$r){var Qh=document.createElement("div");Qh.setAttribute("oninput","return;"),$r=typeof Qh.oninput=="function"}Xr=$r}else Xr=!1;Ih=Xr&&(!document.documentMode||9<document.documentMode)}function Xh(){gi&&(gi.detachEvent("onpropertychange",$h),pi=gi=null)}function $h(n){if(n.propertyName==="value"&&Ms(pi)){var e=[];Kh(e,pi,n,Dr(n)),Ch(c0,e)}}function r0(n,e,t){n==="focusin"?(Xh(),gi=e,pi=t,gi.attachEvent("onpropertychange",$h)):n==="focusout"&&Xh()}function u0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ms(pi)}function o0(n,e){if(n==="click")return Ms(e)}function f0(n,e){if(n==="input"||n==="change")return Ms(e)}function h0(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Me=typeof Object.is=="function"?Object.is:h0;function yi(n,e){if(Me(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),l=Object.keys(e);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var s=t[l];if(!Ar.call(e,s)||!Me(n[s],e[s]))return!1}return!0}function Wr(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Wh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Zh(n,e){var t=Wh(n);n=0;for(var l;t;){if(t.nodeType===3){if(l=n+t.textContent.length,n<=e&&l>=e)return{node:t,offset:e-n};n=l}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Wh(t)}}function Jh(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Jh(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Fh(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=Wr(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Wr(n.document)}return e}function Zr(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var m0=Tt&&"documentMode"in document&&11>=document.documentMode,oa=null,Jr=null,bi=null,Fr=!1;function Ph(n,e,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Fr||oa==null||oa!==Wr(l)||(l=oa,"selectionStart"in l&&Zr(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),bi&&yi(bi,l)||(bi=l,l=Mc(Jr,"onSelect"),0<l.length&&(e=new Bs("onSelect","select",null,e,t),n.push({event:e,listeners:l}),e.target=oa)))}function Al(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var fa={animationend:Al("Animation","AnimationEnd"),animationiteration:Al("Animation","AnimationIteration"),animationstart:Al("Animation","AnimationStart"),transitionrun:Al("Transition","TransitionRun"),transitionstart:Al("Transition","TransitionStart"),transitioncancel:Al("Transition","TransitionCancel"),transitionend:Al("Transition","TransitionEnd")},Pr={},nm={};Tt&&(nm=document.createElement("div").style,"AnimationEvent"in window||(delete fa.animationend.animation,delete fa.animationiteration.animation,delete fa.animationstart.animation),"TransitionEvent"in window||delete fa.transitionend.transition);function Tl(n){if(Pr[n])return Pr[n];if(!fa[n])return n;var e=fa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in nm)return Pr[n]=e[t];return n}var em=Tl("animationend"),tm=Tl("animationiteration"),lm=Tl("animationstart"),d0=Tl("transitionrun"),g0=Tl("transitionstart"),p0=Tl("transitioncancel"),am=Tl("transitionend"),im=new Map,nu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nu.push("scrollEnd");function tt(n,e){im.set(n,e),xl(e,[n])}var y0=0;function zt(n,e){if(n.name!=null&&n.name!=="auto")return n.name;if(e.autoName!==null)return e.autoName;n=st.identifierPrefix;var t=y0++;return n="_"+n+"t_"+t.toString(32)+"_",e.autoName=n}function sm(n){if(n==null||typeof n=="string")return n;var e=null,t=Ca;if(t!==null)for(var l=0;l<t.length;l++){var s=n[t[l]];if(s!=null){if(s==="none")return"none";e=e==null?s:e+(" "+s)}}return e??n.default}function Ot(n,e){return n=sm(n),e=sm(e),e==null?n==="auto"?null:n:e==="auto"?null:e}var Ls=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},Ie=[],ha=0,eu=0;function Ds(){for(var n=ha,e=eu=ha=0;e<n;){var t=Ie[e];Ie[e++]=null;var l=Ie[e];Ie[e++]=null;var s=Ie[e];Ie[e++]=null;var u=Ie[e];if(Ie[e++]=null,l!==null&&s!==null){var m=l.pending;m===null?s.next=s:(s.next=m.next,m.next=s),l.pending=s}u!==0&&cm(t,s,u)}}function Gs(n,e,t,l){Ie[ha++]=n,Ie[ha++]=e,Ie[ha++]=t,Ie[ha++]=l,eu|=l,n.lanes|=l,n=n.alternate,n!==null&&(n.lanes|=l)}function tu(n,e,t,l){return Gs(n,e,t,l),Us(n)}function zl(n,e){return Gs(n,null,null,e),Us(n)}function cm(n,e,t){n.lanes|=t;var l=n.alternate;l!==null&&(l.lanes|=t);for(var s=!1,u=n.return;u!==null;)u.childLanes|=t,l=u.alternate,l!==null&&(l.childLanes|=t),u.tag===22&&(n=u.stateNode,n===null||n._visibility&1||(s=!0)),n=u,u=u.return;return n.tag===3?(u=n.stateNode,s&&e!==null&&(s=31-Be(t),n=u.hiddenUpdates,l=n[s],l===null?n[s]=[e]:l.push(e),e.lane=t|536870912),u):null}function Us(n){if(50<Ui)throw Ui=0,zc=null,Error(r(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var ma={};function b0(n,e,t,l){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ae(n,e,t,l){return new b0(n,e,t,l)}function lu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Ct(n,e){var t=n.alternate;return t===null?(t=Ae(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&1206910976,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function rm(n,e){n.flags&=1206910978;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function Hs(n,e,t,l,s,u){var m=0;if(l=n,typeof l=="function")lu(l)&&(m=1);else if(typeof l=="string")m=Q1(n,t,ft.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(l){case ce:return n=Ae(31,t,e,s),n.elementType=ce,n.lanes=u,n;case pn:return Ol(t.children,s,u,e);case zn:m=8,s|=24;break;case Hn:return n=Ae(12,t,e,s|2),n.elementType=Hn,n.lanes=u,n;case J:return n=Ae(13,t,e,s),n.elementType=J,n.lanes=u,n;case tn:return n=Ae(19,t,e,s),n.elementType=tn,n.lanes=u,n;case te:case w:return n=s|32,n=Ae(30,t,e,n),n.elementType=w,n.lanes=u,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case ne:m=10;break n;case Ke:m=9;break n;case K:m=11;break n;case En:m=14;break n;case hn:m=16,l=null;break n}m=29,t=Error(r(130,n===null?"null":typeof n,"")),l=null}return e=Ae(m,t,e,s),e.elementType=n,e.type=l,e.lanes=u,e}function Ol(n,e,t,l){return n=Ae(7,n,l,e),n.lanes=t,n}function au(n,e,t){return n=Ae(6,n,null,e),n.lanes=t,n}function um(n){var e=Ae(18,null,null,0);return e.stateNode=n,e}function iu(n,e,t){return e=Ae(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var om=new WeakMap;function Qe(n,e){if(typeof n=="object"&&n!==null){var t=om.get(n);return t!==void 0?t:(e={value:n,source:e,stack:ah(e)},om.set(n,e),e)}return{value:n,source:e,stack:ah(e)}}var da=[],ga=0,Ys=null,vi=0,Xe=[],$e=0,Jt=null,mt=1,dt="";function jt(n,e){da[ga++]=vi,da[ga++]=Ys,Ys=n,vi=e}function fm(n,e,t){Xe[$e++]=mt,Xe[$e++]=dt,Xe[$e++]=Jt,Jt=n;var l=mt;n=dt;var s=32-Be(l)-1;l&=~(1<<s),t+=1;var u=32-Be(e)+s;if(30<u){var m=s-s%5;u=(l&(1<<m)-1).toString(32),l>>=m,s-=m,mt=1<<32-Be(e)+s|t<<s|l,dt=u+n}else mt=1<<u|t<<s|l,dt=n}function Ks(n){n.return!==null&&(jt(n,1),fm(n,1,0))}function su(n){for(;n===Ys;)Ys=da[--ga],da[ga]=null,vi=da[--ga],da[ga]=null;for(;n===Jt;)Jt=Xe[--$e],Xe[$e]=null,dt=Xe[--$e],Xe[$e]=null,mt=Xe[--$e],Xe[$e]=null}function hm(n,e){Xe[$e++]=mt,Xe[$e++]=dt,Xe[$e++]=Jt,mt=e.id,dt=e.overflow,Jt=n}var ae=null,Ln=null,fn=!1,Ft=null,We=!1,cu=Error(r(519));function Pt(n){var e=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ki(Qe(e,n)),cu}function mm(n){var e=n.stateNode,t=n.type,l=n.memoizedProps;switch(e[oe]=n,e[xe]=l,t){case"dialog":dn("cancel",e),dn("close",e);break;case"iframe":case"object":case"embed":dn("load",e);break;case"video":case"audio":for(t=0;t<Yi.length;t++)dn(Yi[t],e);break;case"source":dn("error",e);break;case"img":case"image":case"link":dn("error",e),dn("load",e);break;case"details":dn("toggle",e);break;case"input":dn("invalid",e),wh(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":dn("invalid",e);break;case"textarea":dn("invalid",e),Ah(e,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||l.suppressHydrationWarning===!0||Bg(e.textContent,t)?(l.popover!=null&&(dn("beforetoggle",e),dn("toggle",e)),l.onScroll!=null&&dn("scroll",e),l.onScrollEnd!=null&&dn("scrollend",e),l.onClick!=null&&(e.onclick=ht),e=!0):e=!1,e||Pt(n,!0)}function Vs(n){for(ae=n.return;ae;)switch(ae.tag){case 5:case 31:case 13:We=!1;return;case 27:case 3:We=!0;return;default:ae=ae.return}}function pa(n){if(n!==ae)return!1;if(!fn)return Vs(n),fn=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||Do(n.type,n.memoizedProps)),t=!t),t&&Ln&&Pt(n),Vs(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(r(317));Ln=Pg(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(r(317));Ln=Pg(n)}else e===27?(e=Ln,gl(n.type)?(n=Xo,Xo=null,Ln=n):Ln=e):Ln=ae?Je(n.stateNode.nextSibling):null;return!0}function Cl(){Ln=ae=null,fn=!1}function ru(){var n=Ft;return n!==null&&(Oe===null?Oe=n:Oe.push.apply(Oe,n),Ft=null),n}function ki(n){Ft===null?Ft=[n]:Ft.push(n)}var uu=ot(null),jl=null,qt=null;function nl(n,e,t){Mn(uu,e._currentValue),e._currentValue=t}function Bt(n){n._currentValue=uu.current,ue(uu)}function Is(n,e,t){for(;n!==null;){var l=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),n===t)break;n=n.return}}function ou(n,e,t,l){var s=n.child;for(s!==null&&(s.return=n);s!==null;){var u=s.dependencies;if(u!==null){var m=s.child;u=u.firstContext;n:for(;u!==null;){var b=u;u=s;for(var E=0;E<e.length;E++)if(b.context===e[E]){u.lanes|=t,b=u.alternate,b!==null&&(b.lanes|=t),Is(u.return,t,n),l||(m=null);break n}u=b.next}}else if(s.tag===18){if(m=s.return,m===null)throw Error(r(341));m.lanes|=t,u=m.alternate,u!==null&&(u.lanes|=t),Is(m,t,n),m=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=t,m=s.alternate,m!==null&&(m.lanes|=t),Is(s.return,t,n),m=s.child,m=m!==null?m.sibling:null):m=s.child;if(m!==null)m.return=s;else for(m=s;m!==null;){if(m===n){m=null;break}if(s=m.sibling,s!==null){s.return=m.return,m=s;break}m=m.return}s=m}}function ql(n,e,t,l){n=null;for(var s=e,u=!1;s!==null;){if(!u){if((s.flags&524288)!==0)u=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var m=s.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var b=s.type;Me(s.pendingProps.value,m.value)||(n!==null?n.push(b):n=[b])}}else if(s===bs.current){if(m=s.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(n!==null?n.push(Ha):n=[Ha])}s=s.return}return n!==null&&ou(e,n,t,l),e.flags|=262144,n!==null}function Qs(n){for(n=n.firstContext;n!==null;){if(!Me(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function Bl(n){jl=n,qt=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function fe(n){return dm(jl,n)}function Xs(n,e){return jl===null&&Bl(n),dm(n,e)}function dm(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},qt===null){if(n===null)throw Error(r(308));qt=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else qt=qt.next=e;return t}var v0=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,l){n.push(l)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},k0=c.unstable_scheduleCallback,_0=c.unstable_NormalPriority,Zn={$$typeof:ne,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fu(){return{controller:new v0,data:new Map,refCount:0}}function _i(n){n.refCount--,n.refCount===0&&k0(_0,function(){n.controller.abort()})}function gm(n,e){if((n.pendingLanes&4194048)!==0){var t=n.transitionTypes;for(t===null&&(t=n.transitionTypes=[]),n=0;n<e.length;n++){var l=e[n];t.indexOf(l)===-1&&t.push(l)}}}var Ei=null;function E0(n){var e=n.transitionTypes;return n.transitionTypes=null,e}var Ni=null,hu=0,Rl=0,ya=null;function N0(n,e){if(Ni===null){var t=Ni=[];hu=0,Rl=zo(),ya={status:"pending",value:void 0,then:function(l){t.push(l)}}}return hu++,e.then(pm,pm),e}function pm(){if(--hu===0&&(Ei=null,Ni!==null)){ya!==null&&(ya.status="fulfilled");var n=Ni;Ni=null,Rl=0,ya=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function S0(n,e){var t=[],l={status:"pending",value:null,reason:null,then:function(s){t.push(s)}};return n.then(function(){l.status="fulfilled",l.value=e;for(var s=0;s<t.length;s++)(0,t[s])(e)},function(s){for(l.status="rejected",l.reason=s,s=0;s<t.length;s++)(0,t[s])(void 0)}),l}var ym=Z.S;Z.S=function(n,e){if(ug=je(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&N0(n,e),Ei!==null)for(var t=Ra;t!==null;)gm(t,Ei),t=t.next;if(t=n.types,t!==null){for(var l=Ra;l!==null;)gm(l,t),l=l.next;if(Rl!==0){l=Ei,l===null&&(l=Ei=[]);for(var s=0;s<t.length;s++){var u=t[s];l.indexOf(u)===-1&&l.push(u)}}}ym!==null&&ym(n,e)};var Ml=ot(null);function mu(){var n=Ml.current;return n!==null?n:Bn.pooledCache}function $s(n,e){e===null?Mn(Ml,Ml.current):Mn(Ml,e.pool)}function bm(){var n=mu();return n===null?null:{parent:Zn._currentValue,pool:n}}var ba=Error(r(460)),du=Error(r(474)),Ws=Error(r(542)),Zs={then:function(){}};function vm(n){return n=n.status,n==="fulfilled"||n==="rejected"}function km(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(ht,ht),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,Em(n),n===void 0&&!("reason"in e)?Error(r(600)):n;default:if(typeof e.status=="string")e.then(ht,ht);else{if(n=Bn,n!==null&&100<n.shellSuspendCounter)throw Error(r(482));n=e,n.status="pending",n.then(function(l){if(e.status==="pending"){var s=e;s.status="fulfilled",s.value=l}},function(l){if(e.status==="pending"){var s=e;s.status="rejected",s.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,Em(n),n}throw Dl=e,ba}}function Ll(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Dl=t,ba):t}}var Dl=null;function _m(){if(Dl===null)throw Error(r(459));var n=Dl;return Dl=null,n}function Em(n){if(n===ba||n===Ws)throw Error(r(483))}var va=null,Si=0;function Js(n){var e=Si;return Si+=1,va===null&&(va=[]),km(va,n,e)}function el(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function Fs(n,e){throw e.$$typeof===U?Error(r(525)):(n=Object.prototype.toString.call(e),Error(r(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function Nm(n){function e(T,N){if(n){var O=T.deletions;O===null?(T.deletions=[N],T.flags|=16):O.push(N)}}function t(T,N){if(!n)return null;for(;N!==null;)e(T,N),N=N.sibling;return null}function l(T){for(var N=new Map;T!==null;)T.key===null?N.set(T.index,T):N.set(T.key,T),T=T.sibling;return N}function s(T,N){return T=Ct(T,N),T.index=0,T.sibling=null,T}function u(T,N,O){return T.index=O,n?(O=T.alternate,O!==null?(O=O.index,O<N?(T.flags|=2,N):O):(T.flags|=134217730,N)):(T.flags|=1048576,N)}function m(T){return n&&T.alternate===null&&(T.flags|=134217730),T}function b(T,N,O,M){return N===null||N.tag!==6?(N=au(O,T.mode,M),N.return=T,N):(N=s(N,O),N.return=T,N)}function E(T,N,O,M){var X=O.type;return X===pn?(T=j(T,N,O.props.children,M,O.key),el(T,O),T):N!==null&&(N.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===hn&&Ll(X)===N.type)?(N=s(N,O.props),el(N,O),N.return=T,N):(N=Hs(O.type,O.key,O.props,null,T.mode,M),el(N,O),N.return=T,N)}function z(T,N,O,M){return N===null||N.tag!==4||N.stateNode.containerInfo!==O.containerInfo||N.stateNode.implementation!==O.implementation?(N=iu(O,T.mode,M),N.return=T,N):(N=s(N,O.children||[]),N.return=T,N)}function j(T,N,O,M,X){return N===null||N.tag!==7?(N=Ol(O,T.mode,M,X),N.return=T,N):(N=s(N,O),N.return=T,N)}function L(T,N,O){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return N=au(""+N,T.mode,O),N.return=T,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case en:return O=Hs(N.type,N.key,N.props,null,T.mode,O),el(O,N),O.return=T,O;case an:return N=iu(N,T.mode,O),N.return=T,N;case hn:return N=Ll(N),L(T,N,O)}if(wn(N)||P(N))return N=Ol(N,T.mode,O,null),N.return=T,N;if(typeof N.then=="function")return L(T,Js(N),O);if(N.$$typeof===ne)return L(T,Xs(T,N),O);Fs(T,N)}return null}function A(T,N,O,M){var X=N!==null?N.key:null;if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return X!==null?null:b(T,N,""+O,M);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case en:return O.key===X?E(T,N,O,M):null;case an:return O.key===X?z(T,N,O,M):null;case hn:return O=Ll(O),A(T,N,O,M)}if(wn(O)||P(O))return X!==null?null:j(T,N,O,M,null);if(typeof O.then=="function")return A(T,N,Js(O),M);if(O.$$typeof===ne)return A(T,N,Xs(T,O),M);Fs(T,O)}return null}function C(T,N,O,M,X){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return T=T.get(O)||null,b(N,T,""+M,X);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case en:return T=T.get(M.key===null?O:M.key)||null,E(N,T,M,X);case an:return T=T.get(M.key===null?O:M.key)||null,z(N,T,M,X);case hn:return M=Ll(M),C(T,N,O,M,X)}if(wn(M)||P(M))return T=T.get(O)||null,j(N,T,M,X,null);if(typeof M.then=="function")return C(T,N,O,Js(M),X);if(M.$$typeof===ne)return C(T,N,O,Xs(N,M),X);Fs(N,M)}return null}function V(T,N,O,M){for(var X=null,bn=null,nn=N,ln=N=0,Pn=null;nn!==null&&ln<O.length;ln++){nn.index>ln?(Pn=nn,nn=null):Pn=nn.sibling;var _n=A(T,nn,O[ln],M);if(_n===null){nn===null&&(nn=Pn);break}n&&nn&&_n.alternate===null&&e(T,nn),N=u(_n,N,ln),bn===null?X=_n:bn.sibling=_n,bn=_n,nn=Pn}if(ln===O.length)return t(T,nn),fn&&jt(T,ln),X;if(nn===null){for(;ln<O.length;ln++)nn=L(T,O[ln],M),nn!==null&&(N=u(nn,N,ln),bn===null?X=nn:bn.sibling=nn,bn=nn);return fn&&jt(T,ln),X}for(nn=l(nn);ln<O.length;ln++)Pn=C(nn,T,ln,O[ln],M),Pn!==null&&(n&&(_n=Pn.alternate,_n!==null&&nn.delete(_n.key===null?ln:_n.key)),N=u(Pn,N,ln),bn===null?X=Pn:bn.sibling=Pn,bn=Pn);return n&&nn.forEach(function(kl){return e(T,kl)}),fn&&jt(T,ln),X}function W(T,N,O,M){if(O==null)throw Error(r(151));for(var X=null,bn=null,nn=N,ln=N=0,Pn=null,_n=O.next();nn!==null&&!_n.done;ln++,_n=O.next()){nn.index>ln?(Pn=nn,nn=null):Pn=nn.sibling;var kl=A(T,nn,_n.value,M);if(kl===null){nn===null&&(nn=Pn);break}n&&nn&&kl.alternate===null&&e(T,nn),N=u(kl,N,ln),bn===null?X=kl:bn.sibling=kl,bn=kl,nn=Pn}if(_n.done)return t(T,nn),fn&&jt(T,ln),X;if(nn===null){for(;!_n.done;ln++,_n=O.next())_n=L(T,_n.value,M),_n!==null&&(N=u(_n,N,ln),bn===null?X=_n:bn.sibling=_n,bn=_n);return fn&&jt(T,ln),X}for(nn=l(nn);!_n.done;ln++,_n=O.next())_n=C(nn,T,ln,_n.value,M),_n!==null&&(n&&(Pn=_n.alternate,Pn!==null&&nn.delete(Pn.key===null?ln:Pn.key)),N=u(_n,N,ln),bn===null?X=_n:bn.sibling=_n,bn=_n);return n&&nn.forEach(function(av){return e(T,av)}),fn&&jt(T,ln),X}function on(T,N,O,M){if(typeof O=="object"&&O!==null&&O.type===pn&&O.key===null&&O.props.ref===void 0&&(O=O.props.children),typeof O=="object"&&O!==null){switch(O.$$typeof){case en:n:{for(var X=O.key;N!==null;){if(N.key===X){if(X=O.type,X===pn){if(N.tag===7){t(T,N.sibling),M=s(N,O.props.children),el(M,O),M.return=T,T=M;break n}}else if(N.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===hn&&Ll(X)===N.type){t(T,N.sibling),M=s(N,O.props),el(M,O),M.return=T,T=M;break n}t(T,N);break}else e(T,N);N=N.sibling}O.type===pn?(M=Ol(O.props.children,T.mode,M,O.key),el(M,O),M.return=T,T=M):(M=Hs(O.type,O.key,O.props,null,T.mode,M),el(M,O),M.return=T,T=M)}return m(T);case an:n:{for(X=O.key;N!==null;){if(N.key===X)if(N.tag===4&&N.stateNode.containerInfo===O.containerInfo&&N.stateNode.implementation===O.implementation){t(T,N.sibling),M=s(N,O.children||[]),M.return=T,T=M;break n}else{t(T,N);break}else e(T,N);N=N.sibling}M=iu(O,T.mode,M),M.return=T,T=M}return m(T);case hn:return O=Ll(O),on(T,N,O,M)}if(wn(O))return V(T,N,O,M);if(P(O)){if(X=P(O),typeof X!="function")throw Error(r(150));return O=X.call(O),W(T,N,O,M)}if(typeof O.then=="function")return on(T,N,Js(O),M);if(O.$$typeof===ne)return on(T,N,Xs(T,O),M);Fs(T,O)}return typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint"?(O=""+O,N!==null&&N.tag===6?(t(T,N.sibling),M=s(N,O),M.return=T,T=M):(t(T,N),M=au(O,T.mode,M),M.return=T,T=M),m(T)):t(T,N)}return function(T,N,O,M){try{Si=0;var X=on(T,N,O,M);return va=null,X}catch(nn){if(nn===ba||nn===Ws)throw nn;var bn=Ae(29,nn,null,T.mode);return bn.lanes=M,bn.return=T,bn}finally{}}}var Gl=Nm(!0),Sm=Nm(!1),tl=!1;function gu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pu(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function ll(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function al(n,e,t){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(xn&2)!==0){var s=l.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),l.pending=e,e=Us(n),cm(n,null,t),e}return Gs(n,l,e,t),Us(n)}function wi(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var l=e.lanes;l&=n.pendingLanes,t|=l,e.lanes=t,fh(n,t)}}function yu(n,e){var t=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var s=null,u=null;if(t=t.firstBaseUpdate,t!==null){do{var m={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};u===null?s=u=m:u=u.next=m,t=t.next}while(t!==null);u===null?s=u=e:u=u.next=e}else s=u=e;t={baseState:l.baseState,firstBaseUpdate:s,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var bu=!1;function xi(){if(bu){var n=ya;if(n!==null)throw n}}function Ai(n,e,t,l){bu=!1;var s=n.updateQueue;tl=!1;var u=s.firstBaseUpdate,m=s.lastBaseUpdate,b=s.shared.pending;if(b!==null){s.shared.pending=null;var E=b,z=E.next;E.next=null,m===null?u=z:m.next=z,m=E;var j=n.alternate;j!==null&&(j=j.updateQueue,b=j.lastBaseUpdate,b!==m&&(b===null?j.firstBaseUpdate=z:b.next=z,j.lastBaseUpdate=E))}if(u!==null){var L=s.baseState;m=0,j=z=E=null,b=u;do{var A=b.lane&-536870913,C=A!==b.lane;if(C?(yn&A)===A:(l&A)===A){A!==0&&A===Rl&&(bu=!0),j!==null&&(j=j.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});n:{var V=n,W=b;A=e;var on=t;switch(W.tag){case 1:if(V=W.payload,typeof V=="function"){L=V.call(on,L,A);break n}L=V;break n;case 3:V.flags=V.flags&-65537|128;case 0:if(V=W.payload,A=typeof V=="function"?V.call(on,L,A):V,A==null)break n;L=G({},L,A);break n;case 2:tl=!0}}A=b.callback,A!==null&&(n.flags|=64,C&&(n.flags|=8192),C=s.callbacks,C===null?s.callbacks=[A]:C.push(A))}else C={lane:A,tag:b.tag,payload:b.payload,callback:b.callback,next:null},j===null?(z=j=C,E=L):j=j.next=C,m|=A;if(b=b.next,b===null){if(b=s.shared.pending,b===null)break;C=b,b=C.next,C.next=null,s.lastBaseUpdate=C,s.shared.pending=null}}while(!0);j===null&&(E=L),s.baseState=E,s.firstBaseUpdate=z,s.lastBaseUpdate=j,u===null&&(s.shared.lanes=0),fl|=m,n.lanes=m,n.memoizedState=L}}function wm(n,e){if(typeof n!="function")throw Error(r(191,n));n.call(e)}function xm(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)wm(t[n],e)}var il=ot(null),Ps=ot(0);function Am(n,e){n=Gt,Mn(Ps,n),Mn(il,e),Gt=n|e.baseLanes}function vu(){Mn(Ps,Gt),Mn(il,il.current)}function ku(){Gt=Ps.current,ue(il),ue(Ps)}var he=ot(null),ye=null;function sl(n){var e=n.alternate;Mn(me,me.current&1),Mn(he,n),ye===null&&(e===null||il.current!==null||e.memoizedState!==null)&&(ye=n)}function _u(n){Mn(me,me.current),Mn(he,n),ye===null&&(ye=n)}function Tm(n){n.tag===22?(Mn(me,me.current),Mn(he,n),ye===null&&(ye=n)):cl()}function cl(){Mn(me,me.current),Mn(he,he.current)}function Le(n){ue(he),ye===n&&(ye=null),ue(me)}var me=ot(0);function Ti(n,e){Mn(he,he.current),Mn(me,e)}function Eu(n){ue(me),ue(he),ye===n&&(ye=null)}function nc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Io(t)||Qo(t)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Rt=0,un=null,qn=null,Jn=null,ec=!1,ka=!1,Ul=!1,tc=0,zi=0,_a=null,w0=0;function Vn(){throw Error(r(321))}function Nu(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Me(n[t],e[t]))return!1;return!0}function Su(n,e,t,l,s,u){return Rt=u,un=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Z.H=n===null||n.memoizedState===null?fd:hd,Ul=!1,u=t(l,s),Ul=!1,ka&&(u=Om(e,t,l,s)),zm(n),u}function zm(n){Z.H=uc;var e=qn!==null&&qn.next!==null;if(Rt=0,Jn=qn=un=null,ec=!1,zi=0,_a=null,e)throw Error(r(300));n===null||Fn||(n=n.dependencies,n!==null&&Qs(n)&&(Fn=!0))}function Om(n,e,t,l){un=n;var s=0;do{if(ka&&(_a=null),zi=0,ka=!1,25<=s)throw Error(r(301));if(s+=1,Jn=qn=null,n.updateQueue!=null){var u=n.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Z.H=q0,u=e(t,l)}while(ka);return u}function x0(){var n=Z.H,e=n.useState()[0];return e=typeof e.then=="function"?Oi(e):e,n=n.useState()[0],(qn!==null?qn.memoizedState:null)!==n&&(un.flags|=1024),e}function wu(){var n=tc!==0;return tc=0,n}function xu(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function Au(n){if(ec){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}ec=!1}Rt=0,Jn=qn=un=null,ka=!1,zi=tc=0,_a=null}function ke(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jn===null?un.memoizedState=Jn=n:Jn=Jn.next=n,Jn}function Qn(){if(qn===null){var n=un.alternate;n=n!==null?n.memoizedState:null}else n=qn.next;var e=Jn===null?un.memoizedState:Jn.next;if(e!==null)Jn=e,qn=n;else{if(n===null)throw un.alternate===null?Error(r(467)):Error(r(310));qn=n,n={memoizedState:qn.memoizedState,baseState:qn.baseState,baseQueue:qn.baseQueue,queue:qn.queue,next:null},Jn===null?un.memoizedState=Jn=n:Jn=Jn.next=n}return Jn}function lc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Oi(n){var e=zi;return zi+=1,_a===null&&(_a=[]),n=km(_a,n,e),e=un,(Jn===null?e.memoizedState:Jn.next)===null&&(e=e.alternate,Z.H=e===null||e.memoizedState===null?fd:hd),n}function ac(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return Oi(n);if(n.$$typeof===H)return;if(n.$$typeof===ne)return fe(n)}throw Error(r(438,String(n)))}function Tu(n){var e=null,t=un.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var l=un.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(s){return s.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=lc(),un.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),l=0;l<n;l++)t[l]=re;return e.index++,t}function Mt(n,e){return typeof e=="function"?e(n):e}function ic(n){var e=Qn();return zu(e,qn,n)}function zu(n,e,t){var l=n.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=t;var s=n.baseQueue,u=l.pending;if(u!==null){if(s!==null){var m=s.next;s.next=u.next,u.next=m}e.baseQueue=s=u,l.pending=null}if(u=n.baseState,s===null)n.memoizedState=u;else{e=s.next;var b=m=null,E=null,z=e,j=!1;do{var L=z.lane&-536870913;if(L!==z.lane?(yn&L)===L:(Rt&L)===L){var A=z.revertLane;if(A===0)E!==null&&(E=E.next={lane:0,revertLane:0,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),L===Rl&&(j=!0);else if((Rt&A)===A){z=z.next,A===Rl&&(j=!0);continue}else L={lane:0,revertLane:z.revertLane,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},E===null?(b=E=L,m=u):E=E.next=L,un.lanes|=A,fl|=A;L=z.action,Ul&&t(u,L),u=z.hasEagerState?z.eagerState:t(u,L)}else A={lane:L,revertLane:z.revertLane,gesture:z.gesture,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},E===null?(b=E=A,m=u):E=E.next=A,un.lanes|=L,fl|=L;z=z.next}while(z!==null&&z!==e);if(E===null?m=u:E.next=b,!Me(u,n.memoizedState)&&(Fn=!0,j&&(t=ya,t!==null)))throw t;n.memoizedState=u,n.baseState=m,n.baseQueue=E,l.lastRenderedState=u}return s===null&&(l.lanes=0),[n.memoizedState,l.dispatch]}function Ou(n){var e=Qn(),t=e.queue;if(t===null)throw Error(r(311));t.lastRenderedReducer=n;var l=t.dispatch,s=t.pending,u=e.memoizedState;if(s!==null){t.pending=null;var m=s=s.next;do u=n(u,m.action),m=m.next;while(m!==s);Me(u,e.memoizedState)||(Fn=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),t.lastRenderedState=u}return[u,l]}function Cm(n,e,t){var l=un,s=Qn(),u=fn;if(u){if(t===void 0)throw Error(r(407));t=t()}else t=e();var m=!Me((qn||s).memoizedState,t);if(m&&(s.memoizedState=t,Fn=!0),s=s.queue,qu(Bm.bind(null,l,s,n),[n]),n=s.getSnapshot!==e||m||Jn!==null&&(Jn.memoizedState.tag&1)!==0,Ea(n?9:8,{destroy:void 0},qm.bind(null,l,s,t,e),null),n){if(l.flags|=2048,Bn===null)throw Error(r(349));u||(Rt&127)!==0||jm(l,e,t)}return t}function jm(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=un.updateQueue,e===null?(e=lc(),un.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function qm(n,e,t,l){e.value=t,e.getSnapshot=l,Rm(e)&&Mm(n)}function Bm(n,e,t){return t(function(){Rm(e)&&Mm(n)})}function Rm(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Me(n,t)}catch{return!0}}function Mm(n){var e=zl(n,2);e!==null&&Ce(e,n,2)}function Cu(n){var e=ke();if(typeof n=="function"){var t=n;if(n=t(),Ul){$t(!0);try{t()}finally{$t(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:n},e}function Lm(n,e,t,l){return n.baseState=t,zu(n,qn,typeof l=="function"?l:Mt)}function A0(n,e,t,l,s){if(rc(n))throw Error(r(485));if(n=e.action,n!==null){var u={payload:s,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){u.listeners.push(m)}};Z.T!==null?t(!0):u.isTransition=!1,l(u),t=e.pending,t===null?(u.next=e.pending=u,Dm(e,u)):(u.next=t.next,e.pending=t.next=u)}}function Dm(n,e){var t=e.action,l=e.payload,s=n.state;if(e.isTransition){var u=Z.T,m={};m.types=u!==null?u.types:null,Z.T=m;try{var b=t(s,l),E=Z.S;E!==null&&E(m,b),Gm(n,e,b)}catch(z){ju(n,e,z)}finally{u!==null&&m.types!==null&&(u.types=m.types),Z.T=u}}else try{u=t(s,l),Gm(n,e,u)}catch(z){ju(n,e,z)}}function Gm(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){Um(n,e,l)},function(l){return ju(n,e,l)}):Um(n,e,t)}function Um(n,e,t){e.status="fulfilled",e.value=t,Hm(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,Dm(n,t)))}function ju(n,e,t){var l=n.pending;if(n.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=t,Hm(e),e=e.next;while(e!==l)}n.action=null}function Hm(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function Ym(n,e){return e}function Km(n,e){if(fn){var t=Bn.formState;if(t!==null){n:{var l=un;if(fn){if(Ln){e:{for(var s=Ln,u=We;s.nodeType!==8;){if(!u){s=null;break e}if(s=Je(s.nextSibling),s===null){s=null;break e}}u=s.data,s=u==="F!"||u==="F"?s:null}if(s){Ln=Je(s.nextSibling),l=s.data==="F!";break n}}Pt(l)}l=!1}l&&(e=t[0])}}return t=ke(),t.memoizedState=t.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ym,lastRenderedState:e},t.queue=l,t=rd.bind(null,un,l),l.dispatch=t,l=Cu(!1),u=Du.bind(null,un,!1,l.queue),l=ke(),s={state:e,dispatch:null,action:n,pending:null},l.queue=s,t=A0.bind(null,un,s,u,t),s.dispatch=t,l.memoizedState=n,[e,t,!1]}function Vm(n){var e=Qn();return Im(e,qn,n)}function Im(n,e,t){if(e=zu(n,e,Ym)[0],n=ic(Mt)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=Oi(e)}catch(m){throw m===ba?Ws:m}else l=e;e=Qn();var s=e.queue,u=s.dispatch;return t!==e.memoizedState&&(un.flags|=2048,Ea(9,{destroy:void 0},T0.bind(null,s,t),null)),[l,u,n]}function T0(n,e){n.action=e}function Qm(n){var e=Qn(),t=qn;if(t!==null)return Im(e,t,n);Qn(),e=e.memoizedState,t=Qn();var l=t.queue.dispatch;return t.memoizedState=n,[e,l,!1]}function Ea(n,e,t,l){return n={tag:n,create:t,deps:l,inst:e,next:null},e=un.updateQueue,e===null&&(e=lc(),un.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(l=t.next,t.next=n,n.next=l,e.lastEffect=n),n}function Xm(){return Qn().memoizedState}function sc(n,e,t,l){var s=ke();un.flags|=n,s.memoizedState=Ea(1|e,{destroy:void 0},t,l===void 0?null:l)}function cc(n,e,t,l){var s=Qn();l=l===void 0?null:l;var u=s.memoizedState.inst;qn!==null&&l!==null&&Nu(l,qn.memoizedState.deps)?s.memoizedState=Ea(e,u,t,l):(un.flags|=n,s.memoizedState=Ea(1|e,u,t,l))}function $m(n,e){sc(8390656,8,n,e)}function qu(n,e){cc(2048,8,n,e)}function z0(n){un.flags|=4;var e=un.updateQueue;if(e===null)e=lc(),un.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function Wm(n){var e=Qn().memoizedState;return z0({ref:e,nextImpl:n}),function(){if((xn&2)!==0)throw Error(r(440));return e.impl.apply(void 0,arguments)}}function Zm(n,e){return cc(4,2,n,e)}function Jm(n,e){return cc(4,4,n,e)}function Fm(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Pm(n,e,t){t=t!=null?t.concat([n]):null,cc(4,4,Fm.bind(null,e,n),t)}function Bu(){}function nd(n,e){var t=Qn();e=e===void 0?null:e;var l=t.memoizedState;return e!==null&&Nu(e,l[1])?l[0]:(t.memoizedState=[n,e],n)}function ed(n,e){var t=Qn();e=e===void 0?null:e;var l=t.memoizedState;if(e!==null&&Nu(e,l[1]))return l[0];if(l=n(),Ul){$t(!0);try{n()}finally{$t(!1)}}return t.memoizedState=[l,e],l}function Ru(n,e,t){return t===void 0||(Rt&1073741824)!==0&&(yn&261930)===0?n.memoizedState=e:(n.memoizedState=t,n=fg(),un.lanes|=n,fl|=n,t)}function td(n,e,t,l){return Me(t,e)?t:il.current!==null?(n=Ru(n,t,l),Me(n,e)||(Fn=!0),n):(Rt&106)===0||(Rt&1073741824)!==0&&(yn&261930)===0?(Fn=!0,n.memoizedState=t):(n=fg(),un.lanes|=n,fl|=n,e)}function ld(n,e,t,l,s){var u=sn.p;sn.p=u!==0&&8>u?u:8;var m=Z.T,b={};b.types=m!==null?m.types:null,Z.T=b,Du(n,!1,e,t);try{var E=s(),z=Z.S;if(z!==null&&z(b,E),E!==null&&typeof E=="object"&&typeof E.then=="function"){var j=S0(E,l);Ci(n,e,j,He(n))}else Ci(n,e,l,He(n))}catch(L){Ci(n,e,{then:function(){},status:"rejected",reason:L},He())}finally{sn.p=u,m!==null&&b.types!==null&&(m.types=b.types),Z.T=m}}function O0(){}function Mu(n,e,t,l){if(n.tag!==5)throw Error(r(476));var s=ad(n).queue;ld(n,s,e,wt,t===null?O0:function(){return id(n),t(l)})}function ad(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:wt,baseState:wt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:wt},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function id(n){var e=ad(n);e.next===null&&(e=n.alternate.memoizedState),Ci(n,e.next.queue,{},He())}function Lu(){return fe(Ha)}function sd(){return Qn().memoizedState}function cd(){return Qn().memoizedState}function C0(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=He();n=ll(t);var l=al(e,n,t);l!==null&&(Ce(l,e,t),wi(l,e,t)),e={cache:fu()},n.payload=e;return}e=e.return}}function j0(n,e,t){var l=He();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},rc(n)?ud(e,t):(t=tu(n,e,t,l),t!==null&&(Ce(t,n,l),od(t,e,l)))}function rd(n,e,t){var l=He();Ci(n,e,t,l)}function Ci(n,e,t,l){var s={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(rc(n))ud(e,s);else{var u=n.alternate;if(n.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var m=e.lastRenderedState,b=u(m,t);if(s.hasEagerState=!0,s.eagerState=b,Me(b,m))return Gs(n,e,s,0),Bn===null&&Ds(),!1}catch{}finally{}if(t=tu(n,e,s,l),t!==null)return Ce(t,n,l),od(t,e,l),!0}return!1}function Du(n,e,t,l){if(l={lane:2,revertLane:zo(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},rc(n)){if(e)throw Error(r(479))}else e=tu(n,t,l,2),e!==null&&Ce(e,n,2)}function rc(n){var e=n.alternate;return n===un||e!==null&&e===un}function ud(n,e){ka=ec=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function od(n,e,t){if((t&4194048)!==0){var l=e.lanes;l&=n.pendingLanes,t|=l,e.lanes=t,fh(n,t)}}var uc={readContext:fe,use:ac,useCallback:Vn,useContext:Vn,useEffect:Vn,useImperativeHandle:Vn,useLayoutEffect:Vn,useInsertionEffect:Vn,useMemo:Vn,useReducer:Vn,useRef:Vn,useState:Vn,useDebugValue:Vn,useDeferredValue:Vn,useTransition:Vn,useSyncExternalStore:Vn,useId:Vn,useHostTransitionStatus:Vn,useFormState:Vn,useActionState:Vn,useOptimistic:Vn,useMemoCache:Vn,useCacheRefresh:Vn,useEffectEvent:Vn},fd={readContext:fe,use:ac,useCallback:function(n,e){return ke().memoizedState=[n,e===void 0?null:e],n},useContext:fe,useEffect:$m,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,sc(4194308,4,Fm.bind(null,e,n),t)},useLayoutEffect:function(n,e){return sc(4194308,4,n,e)},useInsertionEffect:function(n,e){sc(4,2,n,e)},useMemo:function(n,e){var t=ke();e=e===void 0?null:e;var l=n();if(Ul){$t(!0);try{n()}finally{$t(!1)}}return t.memoizedState=[l,e],l},useReducer:function(n,e,t){var l=ke();if(t!==void 0){var s=t(e);if(Ul){$t(!0);try{t(e)}finally{$t(!1)}}}else s=e;return l.memoizedState=l.baseState=s,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:s},l.queue=n,n=n.dispatch=j0.bind(null,un,n),[l.memoizedState,n]},useRef:function(n){var e=ke();return n={current:n},e.memoizedState=n},useState:function(n){n=Cu(n);var e=n.queue,t=rd.bind(null,un,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:Bu,useDeferredValue:function(n,e){var t=ke();return Ru(t,n,e)},useTransition:function(){var n=Cu(!1);return n=ld.bind(null,un,n.queue,!0,!1),ke().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var l=un,s=ke();if(fn){if(t===void 0)throw Error(r(407));t=t()}else{if(t=e(),Bn===null)throw Error(r(349));(yn&127)!==0||jm(l,e,t)}s.memoizedState=t;var u={value:t,getSnapshot:e};return s.queue=u,$m(Bm.bind(null,l,u,n),[n]),l.flags|=2048,Ea(9,{destroy:void 0},qm.bind(null,l,u,t,e),null),t},useId:function(){var n=ke(),e=Bn.identifierPrefix;if(fn){var t=dt,l=mt;t=(l&~(1<<32-Be(l)-1)).toString(32)+t,e="_"+e+"R_"+t,t=tc++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=w0++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:Lu,useFormState:Km,useActionState:Km,useOptimistic:function(n){var e=ke();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Du.bind(null,un,!0,t),t.dispatch=e,[n,e]},useMemoCache:Tu,useCacheRefresh:function(){return ke().memoizedState=C0.bind(null,un)},useEffectEvent:function(n){var e=ke(),t={impl:n};return e.memoizedState=t,function(){if((xn&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}},hd={readContext:fe,use:ac,useCallback:nd,useContext:fe,useEffect:qu,useImperativeHandle:Pm,useInsertionEffect:Zm,useLayoutEffect:Jm,useMemo:ed,useReducer:ic,useRef:Xm,useState:function(){return ic(Mt)},useDebugValue:Bu,useDeferredValue:function(n,e){var t=Qn();return td(t,qn.memoizedState,n,e)},useTransition:function(){var n=ic(Mt)[0],e=Qn().memoizedState;return[typeof n=="boolean"?n:Oi(n),e]},useSyncExternalStore:Cm,useId:sd,useHostTransitionStatus:Lu,useFormState:Vm,useActionState:Vm,useOptimistic:function(n,e){var t=Qn();return Lm(t,qn,n,e)},useMemoCache:Tu,useCacheRefresh:cd,useEffectEvent:Wm},q0={readContext:fe,use:ac,useCallback:nd,useContext:fe,useEffect:qu,useImperativeHandle:Pm,useInsertionEffect:Zm,useLayoutEffect:Jm,useMemo:ed,useReducer:Ou,useRef:Xm,useState:function(){return Ou(Mt)},useDebugValue:Bu,useDeferredValue:function(n,e){var t=Qn();return qn===null?Ru(t,n,e):td(t,qn.memoizedState,n,e)},useTransition:function(){var n=Ou(Mt)[0],e=Qn().memoizedState;return[typeof n=="boolean"?n:Oi(n),e]},useSyncExternalStore:Cm,useId:sd,useHostTransitionStatus:Lu,useFormState:Qm,useActionState:Qm,useOptimistic:function(n,e){var t=Qn();return qn!==null?Lm(t,qn,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:Tu,useCacheRefresh:cd,useEffectEvent:Wm};function Gu(n,e,t,l){e=n.memoizedState,t=t(l,e),t=t==null?e:G({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Uu={enqueueSetState:function(n,e,t){n=n._reactInternals;var l=He(),s=ll(l);s.payload=e,t!=null&&(s.callback=t),e=al(n,s,l),e!==null&&(Ce(e,n,l),wi(e,n,l))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var l=He(),s=ll(l);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=al(n,s,l),e!==null&&(Ce(e,n,l),wi(e,n,l))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=He(),l=ll(t);l.tag=2,e!=null&&(l.callback=e),e=al(n,l,t),e!==null&&(Ce(e,n,t),wi(e,n,t))}};function md(n,e,t,l,s,u,m){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,u,m):e.prototype&&e.prototype.isPureReactComponent?!yi(t,l)||!yi(s,u):!0}function dd(n,e,t,l){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,l),e.state!==n&&Uu.enqueueReplaceState(e,e.state,null)}function Hl(n,e){var t=e;if("ref"in e){t={};for(var l in e)l!=="ref"&&(t[l]=e[l])}if(n=n.defaultProps){t===e&&(t=G({},t));for(var s in n)t[s]===void 0&&(t[s]=n[s])}return t}function gd(n){Ls(n)}function pd(n){console.error(n)}function yd(n){Ls(n)}function oc(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function bd(n,e,t){try{var l=n.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Hu(n,e,t){return t=ll(t),t.tag=3,t.payload={element:null},t.callback=function(){oc(n,e)},t}function vd(n){return n=ll(n),n.tag=3,n}function kd(n,e,t,l){var s=t.type.getDerivedStateFromError;if(typeof s=="function"){var u=l.value;n.payload=function(){return s(u)},n.callback=function(){bd(e,t,l)}}var m=t.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(n.callback=function(){bd(e,t,l),typeof s!="function"&&(hl===null?hl=new Set([this]):hl.add(this));var b=l.stack;this.componentDidCatch(l.value,{componentStack:b!==null?b:""})})}function B0(n,e,t,l,s){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=t.alternate,e!==null&&ql(e,t,s,!0),t=he.current,t!==null){switch(t.tag){case 31:case 13:case 19:return ye===null?Cc():t.alternate===null&&In===0&&(In=3),t.flags&=-257,t.flags|=65536,t.lanes=s,l===Zs?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([l]):e.add(l),xo(n,l,s)),!1;case 22:return t.flags|=65536,l===Zs?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([l]):t.add(l)),xo(n,l,s)),!1}throw Error(r(435,t.tag))}return xo(n,l,s),Cc(),!1}if(fn)return e=he.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=s,l!==cu&&(n=Error(r(422),{cause:l}),ki(Qe(n,t)))):(l!==cu&&(e=Error(r(423),{cause:l}),ki(Qe(e,t))),n=n.current.alternate,n.flags|=65536,s&=-s,n.lanes|=s,l=Qe(l,t),s=Hu(n.stateNode,l,s),yu(n,s),In!==4&&(In=2)),!1;var u=Error(r(520),{cause:l});if(u=Qe(u,t),Gi===null?Gi=[u]:Gi.push(u),In!==4&&(In=2),e===null)return!0;l=Qe(l,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=s&-s,t.lanes|=n,n=Hu(t.stateNode,l,n),yu(t,n),!1;case 1:if(e=t.type,u=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(hl===null||!hl.has(u))))return t.flags|=65536,s&=-s,t.lanes|=s,s=vd(s),kd(s,n,t,l),yu(t,s),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Yu=Error(r(461)),Fn=!1;function ee(n,e,t,l){e.child=n===null?Sm(e,null,t,l):Gl(e,n.child,t,l)}function _d(n,e,t,l,s){t=t.render;var u=e.ref;if("ref"in l){var m={};for(var b in l)b!=="ref"&&(m[b]=l[b])}else m=l;return Bl(e),l=Su(n,e,t,m,u,s),b=wu(),n!==null&&!Fn?(xu(n,e,s),Lt(n,e,s)):(fn&&b&&Ks(e),e.flags|=1,ee(n,e,l,s),e.child)}function Ed(n,e,t,l,s){if(n===null){var u=t.type;return typeof u=="function"&&!lu(u)&&u.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=u,Nd(n,e,u,l,s)):(n=Hs(t.type,null,l,e,e.mode,s),n.ref=e.ref,n.return=e,e.child=n)}if(u=n.child,!Zu(n,s)){var m=u.memoizedProps;if(t=t.compare,t=t!==null?t:yi,t(m,l)&&n.ref===e.ref)return Lt(n,e,s)}return e.flags|=1,n=Ct(u,l),n.ref=e.ref,n.return=e,e.child=n}function Nd(n,e,t,l,s){if(n!==null){var u=n.memoizedProps;if(yi(u,l)&&n.ref===e.ref)if(Fn=!1,e.pendingProps=l=u,Zu(n,s))(n.flags&131072)!==0&&(Fn=!0);else return e.lanes=n.lanes,Lt(n,e,s)}return Ku(n,e,t,l,s)}function Sd(n,e,t,l){var s=l.children,u=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|t:t,n!==null){for(l=e.child=n.child,s=0;l!==null;)s=s|l.lanes|l.childLanes,l=l.sibling;l=s&~u}else l=0,e.child=null;return wd(n,e,u,t,l)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&$s(e,u!==null?u.cachePool:null),u!==null?Am(e,u):vu(),Tm(e);else return l=e.lanes=536870912,wd(n,e,u!==null?u.baseLanes|t:t,t,l)}else u!==null?($s(e,u.cachePool),Am(e,u),cl(),e.memoizedState=null):(n!==null&&$s(e,null),vu(),cl());return ee(n,e,s,t),e.child}function ji(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function wd(n,e,t,l,s){var u=mu();return u=u===null?null:{parent:Zn._currentValue,pool:u},e.memoizedState={baseLanes:t,cachePool:u},n!==null&&$s(e,null),vu(),Tm(e),n!==null&&ql(n,e,l,!0),e.childLanes=s,null}function fc(n,e){return e=hc({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function xd(n,e,t){return Gl(e,n.child,null,t),n=fc(e,e.pendingProps),n.flags|=2,Le(e),e.memoizedState=null,n}function R0(n,e,t){var l=e.pendingProps,s=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(fn){if(l.mode==="hidden")return n=fc(e,l),e.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},ji(null,n);if(_u(e),(n=Ln)?(n=Fg(n,We),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:Jt!==null?{id:mt,overflow:dt}:null,retryLane:536870912,hydrationErrors:null},t=um(n),t.return=e,e.child=t,ae=e,Ln=null)):n=null,n===null)throw Pt(e);return e.lanes=536870912,null}return fc(e,l)}var u=n.memoizedState;if(u!==null){var m=u.dehydrated;if(_u(e),s)if(e.flags&256)e.flags&=-257,e=xd(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(r(558));else if(Fn||ql(n,e,t,!1),s=(t&n.childLanes)!==0,Fn||s){if(il.current===null){if(l=Bn,l!==null&&(m=hh(l,t),m!==0&&m!==u.retryLane))throw u.retryLane=m,zl(n,m),Ce(l,n,m),Yu;Cc()}e=xd(n,e,t)}else n=u.treeContext,Ln=Je(m.nextSibling),ae=e,fn=!0,Ft=null,We=!1,n!==null&&hm(e,n),e=fc(e,l),e.flags|=134221824;return e}return n=Ct(n.child,{mode:l.mode,children:l.children}),n.ref=e.ref,e.child=n,n.return=e,n}function Na(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(r(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function Ku(n,e,t,l,s){return Bl(e),t=Su(n,e,t,l,void 0,s),l=wu(),n!==null&&!Fn?(xu(n,e,s),Lt(n,e,s)):(fn&&l&&Ks(e),e.flags|=1,ee(n,e,t,s),e.child)}function Ad(n,e,t,l,s,u){return Bl(e),e.updateQueue=null,t=Om(e,l,t,s),zm(n),l=wu(),n!==null&&!Fn?(xu(n,e,u),Lt(n,e,u)):(fn&&l&&Ks(e),e.flags|=1,ee(n,e,t,u),e.child)}function Td(n,e,t,l,s){if(Bl(e),e.stateNode===null){var u=ma,m=t.contextType;typeof m=="object"&&m!==null&&(u=fe(m)),u=new t(l,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Uu,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=l,u.state=e.memoizedState,u.refs={},gu(e),m=t.contextType,u.context=typeof m=="object"&&m!==null?fe(m):ma,u.state=e.memoizedState,m=t.getDerivedStateFromProps,typeof m=="function"&&(Gu(e,t,m,l),u.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(m=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),m!==u.state&&Uu.enqueueReplaceState(u,u.state,null),Ai(e,l,u,s),xi(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(n===null){u=e.stateNode;var b=e.memoizedProps,E=Hl(t,b);u.props=E;var z=u.context,j=t.contextType;m=ma,typeof j=="object"&&j!==null&&(m=fe(j));var L=t.getDerivedStateFromProps;j=typeof L=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=e.pendingProps!==b,j||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||z!==m)&&dd(e,u,l,m),tl=!1;var A=e.memoizedState;u.state=A,Ai(e,l,u,s),xi(),z=e.memoizedState,b||A!==z||tl?(typeof L=="function"&&(Gu(e,t,L,l),z=e.memoizedState),(E=tl||md(e,t,E,l,A,z,m))?(j||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=z),u.props=l,u.state=z,u.context=m,l=E):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{u=e.stateNode,pu(n,e),m=e.memoizedProps,j=Hl(t,m),u.props=j,L=e.pendingProps,A=u.context,z=t.contextType,E=ma,typeof z=="object"&&z!==null&&(E=fe(z)),b=t.getDerivedStateFromProps,(z=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==L||A!==E)&&dd(e,u,l,E),tl=!1,A=e.memoizedState,u.state=A,Ai(e,l,u,s),xi();var C=e.memoizedState;m!==L||A!==C||tl||n!==null&&n.dependencies!==null&&Qs(n.dependencies)?(typeof b=="function"&&(Gu(e,t,b,l),C=e.memoizedState),(j=tl||md(e,t,j,l,A,C,E)||n!==null&&n.dependencies!==null&&Qs(n.dependencies))?(z||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,C,E),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,C,E)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||m===n.memoizedProps&&A===n.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===n.memoizedProps&&A===n.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=C),u.props=l,u.state=C,u.context=E,l=j):(typeof u.componentDidUpdate!="function"||m===n.memoizedProps&&A===n.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===n.memoizedProps&&A===n.memoizedState||(e.flags|=1024),l=!1)}return u=l,Na(n,e),l=(e.flags&128)!==0,u||l?(u=e.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,n!==null&&l?(e.child=Gl(e,n.child,null,s),e.child=Gl(e,null,t,s)):ee(n,e,t,s),e.memoizedState=u.state,n=e.child):n=Lt(n,e,s),n}function zd(n,e,t,l){return Cl(),e.flags|=256,ee(n,e,t,l),e.child}var Vu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Iu(n){return{baseLanes:n,cachePool:bm()}}function Qu(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=Ue),n}function Od(n,e,t){var l=e.pendingProps,s=!1,u=(e.flags&128)!==0,m;if((m=u)||(m=n!==null&&n.memoizedState===null?!1:(me.current&2)!==0),m&&(s=!0,e.flags&=-129),m=(e.flags&32)!==0,e.flags&=-33,n===null){if(fn){if(s?sl(e):cl(),(n=Ln)?(n=Fg(n,We),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:Jt!==null?{id:mt,overflow:dt}:null,retryLane:536870912,hydrationErrors:null},t=um(n),t.return=e,e.child=t,ae=e,Ln=null)):n=null,n===null)throw Pt(e);return Qo(n)?e.lanes=32:e.lanes=536870912,null}return u=l.children,l=l.fallback,s?(cl(),s=e.mode,u=hc({mode:"hidden",children:u},s),l=Ol(l,s,t,null),u.return=e,l.return=e,u.sibling=l,e.child=u,l=e.child,l.memoizedState=Iu(t),l.childLanes=Qu(n,m,t),e.memoizedState=Vu,ji(null,l)):(sl(e),Xu(e,u))}var b=n.memoizedState;if(b!==null){var E=b.dehydrated;if(E!==null)return M0(n,e,u,m,l,E,b,t)}return s?(cl(),s=l.fallback,u=e.mode,b=n.child,E=b.sibling,l=Ct(b,{mode:"hidden",children:l.children}),l.subtreeFlags=b.subtreeFlags&1206910976,E!==null?s=Ct(E,s):(s=Ol(s,u,t,null),s.flags|=2),s.return=e,l.return=e,l.sibling=s,e.child=l,ji(null,l),l=e.child,s=n.child.memoizedState,s===null?s=Iu(t):(u=s.cachePool,u!==null?(b=Zn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=bm(),s={baseLanes:s.baseLanes|t,cachePool:u}),l.memoizedState=s,l.childLanes=Qu(n,m,t),e.memoizedState=Vu,ji(n.child,l)):(sl(e),t=n.child,n=t.sibling,t=Ct(t,{mode:"visible",children:l.children}),t.return=e,t.sibling=null,n!==null&&(m=e.deletions,m===null?(e.deletions=[n],e.flags|=16):m.push(n)),e.child=t,e.memoizedState=null,t)}function Xu(n,e){return e=hc({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function hc(n,e){return n=Ae(22,n,null,e),n.lanes=0,n}function mc(n,e,t){return Gl(e,n.child,null,t),n=Xu(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function M0(n,e,t,l,s,u,m,b){if(t)return e.flags&256?(sl(e),e.flags&=-257,mc(n,e,b)):e.memoizedState!==null?(cl(),e.child=n.child,e.flags|=128,null):(cl(),u=s.fallback,m=e.mode,s=hc({mode:"visible",children:s.children},m),u=Ol(u,m,b,null),u.flags|=2,s.return=e,u.return=e,s.sibling=u,e.child=s,Gl(e,n.child,null,b),s=e.child,s.memoizedState=Iu(b),s.childLanes=Qu(n,l,b),e.memoizedState=Vu,ji(null,s));if(sl(e),Qo(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var E=l.dgst;return l=E,l!==""&&(s=Error(r(419)),s.stack="",s.digest=l,ki({value:s,source:null,stack:null})),mc(n,e,b)}if(Fn||ql(n,e,b,!1),l=(b&n.childLanes)!==0,Fn||l){if(il.current!==null)return mc(n,e,b);if(l=Bn,l!==null&&(s=hh(l,b),s!==0&&s!==m.retryLane))throw m.retryLane=s,zl(n,s),Ce(l,n,s),Yu;return Io(u)||Cc(),mc(n,e,b)}return Io(u)?(e.flags|=192,e.child=n.child,null):(n=m.treeContext,Ln=Je(u.nextSibling),ae=e,fn=!0,Ft=null,We=!1,n!==null&&hm(e,n),e=Xu(e,s.children),e.flags|=134221824,e)}function Cd(n,e,t){n.lanes|=e;var l=n.alternate;l!==null&&(l.lanes|=e),Is(n.return,e,t)}function jd(n){for(var e=null;n!==null;){var t=n.alternate;t!==null&&nc(t)===null&&(e=n),n=n.sibling}return e}function dc(n,e,t,l,s,u){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:s,treeForkCount:u}:(m.isBackwards=e,m.rendering=null,m.renderingStartTime=0,m.last=l,m.tail=t,m.tailMode=s,m.treeForkCount=u)}function $u(n){var e=n.child;for(n.child=null;e!==null;){var t=e.sibling;e.sibling=n.child,n.child=e,e=t}}function Wu(n,e,t){var l=e.pendingProps,s=l.revealOrder,u=l.tail;l=l.children;var m=me.current;if(e.flags&128)return Ti(e,m),null;var b=(m&2)!==0;if(b?(m=m&1|2,e.flags|=128):m&=1,Ti(e,m),s==="backwards"&&n!==null?($u(n),ee(n,e,l,t),$u(n)):ee(n,e,l,t),l=fn?vi:0,!b&&n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Cd(n,t,e);else if(n.tag===19)Cd(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(s){case"backwards":t=jd(e.child),t===null?(s=e.child,e.child=null):(s=t.sibling,t.sibling=null,$u(e)),dc(e,!0,s,null,u,l);break;case"unstable_legacy-backwards":for(t=null,s=e.child,e.child=null;s!==null;){if(n=s.alternate,n!==null&&nc(n)===null){e.child=s;break}n=s.sibling,s.sibling=t,t=s,s=n}dc(e,!0,t,null,u,l);break;case"together":dc(e,!1,null,null,void 0,l);break;case"independent":e.memoizedState=null;break;default:t=jd(e.child),t===null?(s=e.child,e.child=null):(s=t.sibling,t.sibling=null),dc(e,!1,s,t,u,l)}return e.child}function qd(n,e,t){var l=e.pendingProps;return nl(e,e.type,l.value),ee(n,e,l.children,t),e.child}function Lt(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),fl|=e.lanes,(t&e.childLanes)===0)if(n!==null){if(ql(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(r(153));if(e.child!==null){for(n=e.child,t=Ct(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ct(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Zu(n,e){return(n.lanes&e)!==0?!0:(n=n.dependencies,!!(n!==null&&Qs(n)))}function L0(n,e,t){switch(e.tag){case 3:vs(e,e.stateNode.containerInfo),nl(e,Zn,n.memoizedState.cache),Cl();break;case 27:case 5:Nr(e);break;case 4:vs(e,e.stateNode.containerInfo);break;case 10:nl(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,_u(e),null;break;case 13:var l=e.memoizedState;if(l!==null){if(l.dehydrated!==null)return sl(e),e.flags|=128,null;l=ql(n,e,t,!1);var s=e.child.childLanes;return l||(t&s)!==0?Od(n,e,t):(sl(e),n=Lt(n,e,t),n!==null?n.sibling:null)}sl(e);break;case 19:if(e.flags&128)return Wu(n,e,t);if(s=(n.flags&128)!==0,l=(t&e.childLanes)!==0,l||(ql(n,e,t,!1),l=(t&e.childLanes)!==0),s){if(l)return Wu(n,e,t);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ti(e,me.current),l)break;return null;case 22:return e.lanes=0,Sd(n,e,t,e.pendingProps);case 24:nl(e,Zn,n.memoizedState.cache)}return Lt(n,e,t)}function Bd(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)Fn=!0;else{if(!Zu(n,t)&&(e.flags&128)===0)return Fn=!1,L0(n,e,t);Fn=(n.flags&131072)!==0}else Fn=!1,fn&&(e.flags&1048576)!==0&&fm(e,vi,e.index);switch(e.lanes=0,e.tag){case 16:n:{var l=e.pendingProps;if(n=Ll(e.elementType),e.type=n,typeof n=="function")lu(n)?(l=Hl(n,l),e.tag=1,e=Td(null,e,n,l,t)):(e.tag=0,e=Ku(null,e,n,l,t));else{if(n!=null){var s=n.$$typeof;if(s===K){e.tag=11,e=_d(null,e,n,l,t);break n}else if(s===En){e.tag=14,e=Ed(null,e,n,l,t);break n}else if(s===ne){e.tag=10,e.type=n,e=qd(null,e,t);break n}}throw e=kn(n)||n,Error(r(306,e,""))}}return e;case 0:return Ku(n,e,e.type,e.pendingProps,t);case 1:return l=e.type,s=Hl(l,e.pendingProps),Td(n,e,l,s,t);case 3:n:{if(vs(e,e.stateNode.containerInfo),n===null)throw Error(r(387));l=e.pendingProps;var u=e.memoizedState;s=u.element,pu(n,e),Ai(e,l,null,t);var m=e.memoizedState;if(l=m.cache,nl(e,Zn,l),l!==u.cache&&ou(e,[Zn],t,!0),xi(),l=m.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:m.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=zd(n,e,l,t);break n}else if(l!==s){s=Qe(Error(r(424)),e),ki(s),e=zd(n,e,l,t);break n}else{switch(n=e.stateNode.containerInfo,n.nodeType){case 9:n=n.body;break;default:n=n.nodeName==="HTML"?n.ownerDocument.body:n}for(Ln=Je(n.firstChild),ae=e,fn=!0,Ft=null,We=!0,t=Sm(e,null,l,t),e.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Cl(),l===s){e=Lt(n,e,t);break n}ee(n,e,l,t)}e=e.child}return e;case 26:return Na(n,e),n===null?(t=ip(e.type,null,e.pendingProps,null))?e.memoizedState=t:fn||(e.stateNode=Dg(e.type,e.pendingProps,Qt.current,e)):e.memoizedState=ip(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return Nr(e),n===null&&fn&&(l=e.stateNode=ep(e.type,e.pendingProps,Qt.current),ae=e,We=!0,s=Ln,gl(e.type)?(Xo=s,Ln=Je(l.firstChild)):Ln=s),ee(n,e,e.pendingProps.children,t),Na(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&fn&&((s=l=Ln)&&(l=C1(l,e.type,e.pendingProps,We),l!==null?(e.stateNode=l,ae=e,Ln=Je(l.firstChild),We=!1,s=!0):s=!1),s||Pt(e)),Nr(e),s=e.type,u=e.pendingProps,m=n!==null?n.memoizedProps:null,l=u.children,Do(s,u)?l=null:m!==null&&Do(s,m)&&(e.flags|=32),e.memoizedState!==null&&(s=Su(n,e,x0,null,null,t),Ha._currentValue=s),Na(n,e),ee(n,e,l,t),e.child;case 6:return n===null&&fn&&((n=t=Ln)&&(t=j1(t,e.pendingProps,We),t!==null?(e.stateNode=t,ae=e,Ln=null,n=!0):n=!1),n||Pt(e)),null;case 13:return Od(n,e,t);case 4:return vs(e,e.stateNode.containerInfo),l=e.pendingProps,n===null?e.child=Gl(e,null,l,t):ee(n,e,l,t),e.child;case 11:return _d(n,e,e.type,e.pendingProps,t);case 7:return l=e.pendingProps,Na(n,e),ee(n,e,l,t),e.child;case 8:return ee(n,e,e.pendingProps.children,t),e.child;case 12:return ee(n,e,e.pendingProps.children,t),e.child;case 10:return qd(n,e,t);case 9:return s=e.type._context,l=e.pendingProps.children,Bl(e),s=fe(s),l=l(s),e.flags|=1,ee(n,e,l,t),e.child;case 14:return Ed(n,e,e.type,e.pendingProps,t);case 15:return Nd(n,e,e.type,e.pendingProps,t);case 19:return Wu(n,e,t);case 31:return R0(n,e,t);case 22:return Sd(n,e,t,e.pendingProps);case 24:return Bl(e),l=fe(Zn),n===null?(s=mu(),s===null&&(s=Bn,u=fu(),s.pooledCache=u,u.refCount++,u!==null&&(s.pooledCacheLanes|=t),s=u),e.memoizedState={parent:l,cache:s},gu(e),nl(e,Zn,s)):((n.lanes&t)!==0&&(pu(n,e),Ai(e,null,null,t),xi()),s=n.memoizedState,u=e.memoizedState,s.parent!==l?(s={parent:l,cache:l},e.memoizedState=s,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=s),nl(e,Zn,l)):(l=u.cache,nl(e,Zn,l),l!==s.cache&&ou(e,[Zn],t,!0))),ee(n,e,e.pendingProps.children,t),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=e.pendingProps,l.name!=null&&l.name!=="auto"?e.flags|=n===null?18882560:18874368:fn&&Ks(e),n!==null&&n.memoizedProps.name!==l.name?e.flags|=4194816:Na(n,e),ee(n,e,l.children,t),e.child;case 29:throw e.pendingProps}throw Error(r(156,e.tag))}function Dt(n){n.flags|=4}function Ju(n,e,t,l,s){var u;if((u=(n.mode&32)!==0)&&(u=t===null?up(e,l):up(e,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),u){if(n.flags|=16777216,(s&335544128)===s)if(n.stateNode.complete)n.flags|=8192;else if(gg())n.flags|=8192;else throw Dl=Zs,du}else n.flags&=-16777217}function Rd(n,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!op(e))if(gg())n.flags|=8192;else throw Dl=Zs,du}function gc(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?uh():536870912,n.lanes|=e,Ta|=e)}function qi(n,e){if(!fn)switch(n.tailMode){case"visible":break;case"collapsed":for(var t=n.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null;break;default:for(e=n.tail,t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null}}function Dn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,l=0;if(e)for(var s=n.child;s!==null;)t|=s.lanes|s.childLanes,l|=s.subtreeFlags&1206910976,l|=s.flags&1206910976,s.return=n,s=s.sibling;else for(s=n.child;s!==null;)t|=s.lanes|s.childLanes,l|=s.subtreeFlags,l|=s.flags,s.return=n,s=s.sibling;return n.subtreeFlags|=l,n.childLanes=t,e}function D0(n,e,t){var l=e.pendingProps;switch(su(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dn(e),null;case 1:return Dn(e),null;case 3:return t=e.stateNode,l=null,n!==null&&(l=n.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Bt(Zn),na(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(pa(e)?Dt(e):n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ru())),Dn(e),null;case 26:var s=e.type,u=e.memoizedState;return n===null?(Dt(e),u!==null?(Dn(e),Rd(e,u)):(Dn(e),Ju(e,s,null,l,t))):u?u!==n.memoizedState?(Dt(e),Dn(e),Rd(e,u)):(Dn(e),e.flags&=-16777217):(n=n.memoizedProps,n!==l&&Dt(e),Dn(e),Ju(e,s,n,l,t)),null;case 27:if(ks(e),t=Qt.current,s=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==l&&Dt(e);else{if(!l){if(e.stateNode===null)throw Error(r(166));return Dn(e),e.subtreeFlags&=-33554433,null}n=ft.current,pa(e)?mm(e):(n=ep(s,l,t),e.stateNode=n,Dt(e))}return Dn(e),e.subtreeFlags&=-33554433,null;case 5:if(ks(e),s=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==l&&Dt(e);else{if(!l){if(e.stateNode===null)throw Error(r(166));return Dn(e),e.subtreeFlags&=-33554433,null}if(u=ft.current,pa(e))mm(e);else{var m=Vi(Qt.current);switch(u){case 1:u=m.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:u=m.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":u=m.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":u=m.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":u=m.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?m.createElement("select",{is:l.is}):m.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?m.createElement(s,{is:l.is}):m.createElement(s)}}u[oe]=e,u[xe]=l;n:for(m=e.child;m!==null;){if(m.tag===5||m.tag===6)u.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break n;for(;m.sibling===null;){if(m.return===null||m.return===e)break n;m=m.return}m.sibling.return=m.return,m=m.sibling}e.stateNode=u;n:switch(ge(u,s,l),s){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break n;case"img":l=!0;break n;default:l=!1}l&&Dt(e)}}return Dn(e),e.subtreeFlags&=-33554433,Ju(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==l&&Dt(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(r(166));if(n=Qt.current,pa(e)){if(n=e.stateNode,t=e.memoizedProps,l=null,s=ae,s!==null)switch(s.tag){case 27:case 5:l=s.memoizedProps}n[oe]=e,n=!!(n.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||Bg(n.nodeValue,t)),n||Pt(e,!0)}else n=Vi(n).createTextNode(l),n[oe]=e,e.stateNode=n}return Dn(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(l=pa(e),t!==null){if(n===null){if(!l)throw Error(r(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(r(557));n[oe]=e}else Cl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Dn(e),n=!1}else t=ru(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(Le(e),e):(Le(e),null);if((e.flags&128)!==0)throw Error(r(558))}return Dn(e),null;case 13:if(l=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(s=pa(e),l!==null&&l.dehydrated!==null){if(n===null){if(!s)throw Error(r(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(r(317));s[oe]=e}else Cl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Dn(e),s=!1}else s=ru(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=s),s=!0;if(!s)return e.flags&256?(Le(e),e):(Le(e),null)}return Le(e),(e.flags&128)!==0?(e.lanes=t,e):(t=l!==null,n=n!==null&&n.memoizedState!==null,t&&(l=e.child,s=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(s=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==s&&(l.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),gc(e,e.updateQueue),Dn(e),null);case 4:return na(),n===null&&qo(e.stateNode.containerInfo),e.flags|=67108864,Dn(e),null;case 10:return Bt(e.type),Dn(e),null;case 19:if(Eu(e),l=e.memoizedState,l===null)return Dn(e),null;if(s=(e.flags&128)!==0,u=l.rendering,u===null)if(s)qi(l,!1);else{if(In!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(u=nc(n),u!==null){for(e.flags|=128,qi(l,!1),n=u.updateQueue,e.updateQueue=n,gc(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)rm(t,n),t=t.sibling;return Ti(e,me.current&1|2),fn&&jt(e,l.treeForkCount),e.child}n=n.sibling}l.tail!==null&&je()>Ac&&(e.flags|=128,s=!0,qi(l,!1),e.lanes=4194304)}else{if(!s)if(n=nc(u),n!==null){if(e.flags|=128,s=!0,n=n.updateQueue,e.updateQueue=n,gc(e,n),qi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!fn)return Dn(e),null}else 2*je()-l.renderingStartTime>Ac&&t!==536870912&&(e.flags|=128,s=!0,qi(l,!1),e.lanes=4194304);l.isBackwards?(u.sibling=e.child,e.child=u):(n=l.last,n!==null?n.sibling=u:e.child=u,l.last=u)}if(l.tail!==null){n=l.tail;n:{for(t=n;t!==null;){if(t.alternate!==null){t=!1;break n}t=t.sibling}t=!0}return l.rendering=n,l.tail=n.sibling,l.renderingStartTime=je(),n.sibling=null,u=me.current,u=s?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||fn?Ti(e,u):(t=u,Mn(he,e),Mn(me,t),ye===null&&(ye=e)),fn&&jt(e,l.treeForkCount),n}return Dn(e),null;case 22:case 23:return Le(e),ku(),l=e.memoizedState!==null,n!==null?n.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(t&536870912)!==0&&(e.flags&128)===0&&(Dn(e),e.subtreeFlags&6&&(e.flags|=8192)):Dn(e),t=e.updateQueue,t!==null&&gc(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==t&&(e.flags|=2048),n!==null&&ue(Ml),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Bt(Zn),Dn(e),null;case 25:return null;case 30:return e.flags|=33554432,Dn(e),null}throw Error(r(156,e.tag))}function G0(n,e){switch(su(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Bt(Zn),na(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return ks(e),null;case 31:if(e.memoizedState!==null){if(Le(e),e.alternate===null)throw Error(r(340));Cl()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(Le(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(r(340));Cl()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Eu(e),n=e.flags,n&65536?(e.flags=n&-65537|128,n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null),e.flags|=4,e):null;case 4:return na(),null;case 10:return Bt(e.type),null;case 22:case 23:return Le(e),ku(),n!==null&&ue(Ml),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return Bt(Zn),null;case 25:return null;default:return null}}function Md(n,e){switch(su(e),e.tag){case 3:Bt(Zn),na();break;case 26:case 27:case 5:ks(e);break;case 4:na();break;case 31:e.memoizedState!==null&&Le(e);break;case 13:Le(e);break;case 19:Eu(e);break;case 10:Bt(e.type);break;case 22:case 23:Le(e),ku(),n!==null&&ue(Ml);break;case 24:Bt(Zn)}}function Bi(n,e){try{var t=e.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var s=l.next;t=s;do{if((t.tag&n)===n){l=void 0;var u=t.create,m=t.inst;l=u(),m.destroy=l}t=t.next}while(t!==s)}}catch(b){Cn(e,e.return,b)}}function rl(n,e,t){try{var l=e.updateQueue,s=l!==null?l.lastEffect:null;if(s!==null){var u=s.next;l=u;do{if((l.tag&n)===n){var m=l.inst,b=m.destroy;if(b!==void 0){m.destroy=void 0,s=e;var E=t,z=b;try{z()}catch(j){Cn(s,E,j)}}}l=l.next}while(l!==u)}}catch(j){Cn(e,e.return,j)}}function Ld(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{xm(e,t)}catch(l){Cn(n,n.return,l)}}}function Dd(n,e,t){t.props=Hl(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(l){Cn(n,e,l)}}function gt(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var l=n.stateNode;break;case 30:var s=n.stateNode,u=zt(n.memoizedProps,s);(s.ref===null||s.ref.name!==u)&&(s.ref=Ig(u)),l=s.ref;break;case 7:if(n.stateNode===null){var m=new Ye(n);k(n.child,!1,z1,m,void 0,void 0),n.stateNode=m}l=n.stateNode;break;default:l=n.stateNode}typeof t=="function"?n.refCleanup=t(l):t.current=l}}catch(b){Cn(n,e,b)}}function de(n,e){var t=n.ref,l=n.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(s){Cn(n,e,s)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(s){Cn(n,e,s)}else t.current=null}function pc(n,e){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&e!==null)for(var t=0;t<e.length;t++)Jg(n.stateNode,e[t])}function Gd(n){for(var e=n.return;e!==null&&(Pu(e)&&Jg(n.stateNode,e.stateNode),!Fu(e));)e=e.return}function Ri(n){for(var e=n.return;e!==null&&(Pu(e)&&O1(n.stateNode,e.stateNode),!Fu(e));)e=e.return}function Fu(n){return n.tag===5||n.tag===3||n.tag===27}function Pu(n){return n&&n.tag===7&&n.stateNode!==null}function no(n){var e=n.type,t=n.memoizedProps,l=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break n;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(s){Cn(n,n.return,s)}}function eo(n,e,t){try{var l=n.stateNode;f1(l,n.type,t,e),l[xe]=e}catch(s){Cn(n,n.return,s)}}function Ud(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&gl(n.type)||n.tag===4}function to(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||Ud(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&gl(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function lo(n,e,t,l){var s=n.tag;if(s===5||s===6)s=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(s,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(s),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ht)),pc(n,l),Nn=!0;else if(s!==4&&(s===27&&(pc(n,l),l=null,gl(n.type)&&(t=n.stateNode,e=null)),n=n.child,n!==null))for(lo(n,e,t,l),n=n.sibling;n!==null;)lo(n,e,t,l),n=n.sibling}function yc(n,e,t,l){var s=n.tag;if(s===5||s===6)s=n.stateNode,e?t.insertBefore(s,e):t.appendChild(s),pc(n,l),Nn=!0;else if(s!==4&&(s===27&&(pc(n,l),l=null,gl(n.type)&&(t=n.stateNode)),n=n.child,n!==null))for(yc(n,e,t,l),n=n.sibling;n!==null;)yc(n,e,t,l),n=n.sibling}function Hd(n){var e=n.stateNode,t=n.memoizedProps;try{for(var l=n.type,s=e.attributes;s.length;)e.removeAttributeNode(s[0]);ge(e,l,t),e[oe]=n,e[xe]=t}catch(u){Cn(n,n.return,u)}}var bc=!1,De=null;function Yd(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(bc=!0)}var pt=null;function Kd(){var n=pt;return pt=null,n}var Te=0;function Sa(n,e,t,l,s){return Te=0,Vd(n.child,e,t,l,s)}function Vd(n,e,t,l,s){for(var u=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(l!==null){var b=Ho(m);l.push(b),b.view&&(u=!0)}else u||Ho(m).view&&(u=!0);bc=!0,Kg(m,Te===0?e:e+"_"+Te,t),Te++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&s||Vd(n.child,e,t,l,s)&&(u=!0));n=n.sibling}return u}function yt(n,e){for(;n!==null;)n.tag===5?Vg(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&e||yt(n.child,e)),n=n.sibling}function vc(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(vc(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var e=n.memoizedProps;if(e.name==null||e.name==="auto")throw Error(r(544));var t=e.name;e=Ot(e.default,e.share),e!=="none"&&(Sa(n,t,e,null,!1)||yt(n.child,!1))}n=n.sibling}}function ao(n,e){if(n.tag===30){var t=n.stateNode,l=n.memoizedProps,s=zt(l,t),u=Ot(l.default,t.paired?l.share:l.enter);u!=="none"?Sa(n,s,u,null,!1)?(vc(n),t.paired||e||ja(n,l.onEnter)):yt(n.child,!1):vc(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)ao(n,e),n=n.sibling;else vc(n)}function io(n){if(De!==null&&De.size!==0){var e=De;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var t=n.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var s=e.get(l);if(s!==void 0){var u=Ot(t.default,t.share);if(u!=="none"&&(Sa(n,l,u,null,!1)?(u=n.stateNode,s.paired=u,u.paired=s,ja(n,t.onShare)):yt(n.child,!1)),e.delete(l),e.size===0)break}}}io(n)}n=n.sibling}}}function so(n){if(n.tag===30){var e=n.memoizedProps,t=zt(e,n.stateNode),l=De!==null?De.get(t):void 0,s=Ot(e.default,l!==void 0?e.share:e.exit);s!=="none"&&(Sa(n,t,s,null,!1)?l!==void 0?(s=n.stateNode,l.paired=s,s.paired=l,De.delete(t),ja(n,e.onShare)):ja(n,e.onExit):yt(n.child,!1)),De!==null&&io(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)so(n),n=n.sibling;else De!==null&&io(n)}function Id(n){for(n=n.child;n!==null;){if(n.tag===30){var e=n.memoizedProps,t=zt(e,n.stateNode);e=Ot(e.default,e.update),n.flags&=-5,e!=="none"&&Sa(n,t,e,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&Id(n);n=n.sibling}}function co(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var e=n.stateNode;e.paired!==null&&(e.paired=null,yt(n.child,!1))}co(n)}n=n.sibling}}function kc(n){if(n.tag===30)n.stateNode.paired=null,yt(n.child,!1),co(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)kc(n),n=n.sibling;else co(n)}function Qd(n){for(n=n.child;n!==null;)n.tag===30?yt(n.child,!1):(n.subtreeFlags&33554432)!==0&&Qd(n),n=n.sibling}function ro(n,e,t,l,s,u,m){for(var b=!1;e!==null;){if(e.tag===5){var E=e.stateNode;if(u!==null&&Te<u.length){var z=u[Te],j=Ho(E);(z.view||j.view)&&(b=!0);var L;if(L=(n.flags&4)===0)if(j.clip)L=!0;else{L=z.rect;var A=j.rect;L=L.y!==A.y||L.x!==A.x||L.height!==A.height||L.width!==A.width}L&&(n.flags|=4),j.abs?j=!z.abs:(z=z.rect,j=j.rect,j=z.height!==j.height||z.width!==j.width),j&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&Kg(E,Te===0?t:t+"_"+Te,s),b&&(n.flags&4)!==0||(pt===null&&(pt=[]),pt.push(E,Te===0?l:l+"_"+Te,e.memoizedProps)),Te++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&m?n.flags|=e.flags&32:ro(n,e.child,t,l,s,u,m)&&(b=!0));e=e.sibling}return b}function Xd(n,e){for(n=n.child;n!==null;){if(n.tag===30){var t=n.memoizedProps,l=n.stateNode,s=zt(t,l),u=Ot(t.default,t.update),m;m=n.memoizedState,n.memoizedState=null,l=n;var b=n.child;Te=0,s=ro(l,b,s,s,u,m,!1),(n.flags&4)!==0&&s&&ja(n,t.onUpdate)}else(n.subtreeFlags&33554432)!==0&&Xd(n);n=n.sibling}}var ie=!1,An=!1,bt=!1,uo=!1,$d=typeof WeakSet=="function"?WeakSet:Set,se=null,vt=!1,Mi=!1,_c=!1,oo=!1;function U0(n,e,t){if(n=n.containerInfo,Mo=Ya,n=Fh(n),Zr(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else n:{l=(l=n.ownerDocument)&&l.defaultView||window;var s=l.getSelection&&l.getSelection();if(s&&s.rangeCount!==0){l=s.anchorNode;var u=s.anchorOffset,m=s.focusNode;s=s.focusOffset;try{l.nodeType,m.nodeType}catch{l=null;break n}var b=0,E=-1,z=-1,j=0,L=0,A=n,C=null;e:for(;;){for(var V;A!==l||u!==0&&A.nodeType!==3||(E=b+u),A!==m||s!==0&&A.nodeType!==3||(z=b+s),A.nodeType===3&&(b+=A.nodeValue.length),(V=A.firstChild)!==null;)C=A,A=V;for(;;){if(A===n)break e;if(C===l&&++j===u&&(E=b),C===m&&++L===s&&(z=b),(V=A.nextSibling)!==null)break;A=C,C=A.parentNode}A=V}l=E===-1||z===-1?null:{start:E,end:z}}else l=null}l=l||{start:0,end:0}}else l=null;for(Lo={focusedElem:n,selectionRange:l},Ya=!1,t=(t&335544064)===t,se=e,e=t?9270:1024;se!==null;){if(n=se,t&&(l=n.deletions,l!==null))for(u=0;u<l.length;u++)t&&so(l[u]);if(n.alternate===null&&(n.flags&2)!==0)t&&Yd(n),Ec(t);else{if(n.tag===22){if(l=n.alternate,n.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&so(l),Ec(t);continue}else if(l!==null&&l.memoizedState!==null){t&&Yd(n),Ec(t);continue}}l=n.child,(n.subtreeFlags&e)!==0&&l!==null?(l.return=n,se=l):(t&&Id(n),Ec(t))}}De=null}function Ec(n){for(;se!==null;){var e=se,t=n,l=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&l!==null){t=void 0,s=l.memoizedProps,l=l.memoizedState;var u=e.stateNode;try{var m=Hl(e.type,s);t=u.getSnapshotBeforeUpdate(m,l),u.__reactInternalSnapshotBeforeUpdate=t}catch(b){Cn(e,e.return,b)}}break;case 3:if((s&1024)!==0){if(l=e.stateNode.containerInfo,t=l.nodeType,t===9)Vo(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Vo(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=zt(l.memoizedProps,l.stateNode),s=e.memoizedProps,s=Ot(s.default,s.update),s!=="none"&&Sa(l,t,s,l.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(r(163))}if(l=e.sibling,l!==null){l.return=e.return,se=l;break}se=e.return}}function Wd(n,e,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:kt(n,t),l&4&&Bi(5,t);break;case 1:if(kt(n,t),l&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(m){Cn(t,t.return,m)}else{var s=Hl(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(s,e,n.__reactInternalSnapshotBeforeUpdate)}catch(m){Cn(t,t.return,m)}}l&64&&Ld(t),l&512&&gt(t,t.return);break;case 3:if(kt(n,t),l&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{xm(n,e)}catch(m){Cn(t,t.return,m)}}break;case 27:e===null&&l&4&&Hd(t);case 26:case 5:kt(n,t),e===null&&l&4&&no(t),l&512&&gt(t,t.return);break;case 12:kt(n,t);break;case 31:kt(n,t),l&4&&Pd(n,t);break;case 13:kt(n,t),l&4&&ng(n,t),l&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=F0.bind(null,t),q1(n,t))));break;case 22:if(l=t.memoizedState!==null||ie,!l){var u=e!==null&&e.memoizedState!==null||An;e=ie,s=An,ie=l,(An=u)&&!s?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),it(n,t,l)):kt(n,t),ie=e,An=s}break;case 30:kt(n,t),l&512&&gt(t,t.return);break;case 7:l&512&&gt(t,t.return);default:kt(n,t)}}function fo(n,e){for(n=n.child;n!==null;)Zd(n,e),n=n.sibling}function Zd(n,e){switch(n.tag){case 5:case 26:try{var t=n.stateNode;if(e){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var s=n.stateNode,u=n.memoizedProps.style,m=u!=null&&u.hasOwnProperty("display")?u.display:null;s.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(E){Cn(n,n.return,E)}ho(n,e);break;case 6:try{n.stateNode.nodeValue=e?"":n.memoizedProps,Nn=!0}catch(E){Cn(n,n.return,E)}break;case 18:try{var b=n.stateNode;e?Yg(b,!0):Yg(n.stateNode,!1)}catch(E){Cn(n,n.return,E)}break;case 22:case 23:n.memoizedState===null&&fo(n,e);break;default:fo(n,e)}}function ho(n,e){if(n.subtreeFlags&67108864)for(n=n.child;n!==null;){n:{var t=n,l=e;switch(t.tag){case 4:Zd(t,l);break n;case 22:t.memoizedState===null&&ho(t,l);break n;default:ho(t,l)}}n=n.sibling}}function Jd(n){var e=n.alternate;e!==null&&(n.alternate=null,Jd(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&As(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var Yn=null,ze=!1;function lt(n,e,t){for(t=t.child;t!==null;)Fd(n,e,t),t=t.sibling}function Fd(n,e,t){if(qe&&typeof qe.onCommitFiberUnmount=="function")try{qe.onCommitFiberUnmount(ii,t)}catch{}switch(t.tag){case 26:An||de(t,e),lt(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!An&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:An||de(t,e),Ri(t);var l=Yn,s=ze;gl(t.type)&&(Yn=t.stateNode,ze=!1),lt(n,e,t),tp(t.stateNode,t.type,t.memoizedProps),Yn=l,ze=s;break;case 5:An||de(t,e),Ri(t);case 6:if(t.tag===6&&Ri(t),l=Yn,s=ze,Yn=null,lt(n,e,t),Yn=l,ze=s,Yn!==null)if(ze)try{(Yn.nodeType===9?Yn.body:Yn.nodeName==="HTML"?Yn.ownerDocument.body:Yn).removeChild(t.stateNode),Nn=!0}catch(u){Cn(t,e,u)}else try{Yn.removeChild(t.stateNode),Nn=!0}catch(u){Cn(t,e,u)}break;case 18:Yn!==null&&(ze?(n=Yn,Hg(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),Ka(n)):Hg(Yn,t.stateNode));break;case 4:l=Yn,s=ze,Yn=t.stateNode.containerInfo,ze=!0,lt(n,e,t),Yn=l,ze=s;break;case 0:case 11:case 14:case 15:rl(2,t,e),An||rl(4,t,e),lt(n,e,t);break;case 1:An||(de(t,e),l=t.stateNode,typeof l.componentWillUnmount=="function"&&Dd(t,e,l)),lt(n,e,t);break;case 21:lt(n,e,t);break;case 22:An=(l=An)||t.memoizedState!==null,lt(n,e,t),An=l;break;case 30:de(t,e),lt(n,e,t);break;case 7:An||de(t,e),lt(n,e,t);break;default:lt(n,e,t)}}function Pd(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{Ka(n)}catch(t){Cn(e,e.return,t)}}}function ng(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{Ka(n)}catch(t){Cn(e,e.return,t)}}function H0(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new $d),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new $d),e;default:throw Error(r(435,n.tag))}}function Nc(n,e){var t=H0(n);e.forEach(function(l){if(!t.has(l)){t.add(l);var s=P0.bind(null,n,l);l.then(s,s)}})}function _e(n,e,t){var l=e.deletions;if(l!==null)for(var s=0;s<l.length;s++){var u=l[s],m=n,b=e,E=b;n:for(;E!==null;){switch(E.tag){case 27:if(gl(E.type)){Yn=E.stateNode,ze=!1;break n}break;case 5:Yn=E.stateNode,ze=!1;break n;case 3:case 4:Yn=E.stateNode.containerInfo,ze=!0;break n}E=E.return}if(Yn===null)throw Error(r(160));Fd(m,b,u),Yn=null,ze=!1,m=u.alternate,m!==null&&(m.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)eg(e,n,t),e=e.sibling}var at=null;function eg(n,e,t){var l=n.alternate,s=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(s&4&&(l=n.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var m=l[u];m.ref.impl=m.nextImpl}_e(e,n,t),Ee(n),s&4&&(rl(3,n,n.return),Bi(3,n),rl(5,n,n.return));break;case 1:_e(e,n,t),Ee(n),s&512&&(An||l===null||de(l,l.return)),s&64&&ie&&(n=n.updateQueue,n!==null&&(e=n.callbacks,e!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?e:t.concat(e))));break;case 26:if(u=at,_e(e,n,t),Ee(n),s&512&&(An||l===null||de(l,l.return)),s&4)if(s=l!==null?l.memoizedState:null,t=n.memoizedState,l===null)if(t===null)if(n.stateNode===null)if(ie)n.stateNode=Dg(n.type,n.memoizedProps,e.containerInfo,n);else{n:{e=n.type,t=n.memoizedProps,s=u.ownerDocument||u;e:switch(e){case"title":l=s.getElementsByTagName("title")[0],(!l||l[ri]||l[oe]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=s.createElement(e),s.head.insertBefore(l,s.querySelector("head > title"))),ge(l,e,t),l[oe]=n,le(l),e=l;break n;case"link":if(u=rp("link","href",s).get(e+(t.href||""))){for(m=0;m<u.length;m++)if(l=u[m],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){u.splice(m,1);break e}}l=s.createElement(e),ge(l,e,t),s.head.appendChild(l);break;case"meta":if(u=rp("meta","content",s).get(e+(t.content||""))){for(m=0;m<u.length;m++)if(l=u[m],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){u.splice(m,1);break e}}l=s.createElement(e),ge(l,e,t),s.head.appendChild(l);break;default:throw Error(r(468,e))}l[oe]=n,le(l),e=l}n.stateNode=e}else ie||Jo(u,n.type,n.stateNode);else n.stateNode=cp(u,t,n.memoizedProps);else s!==t?(s===null?(e=l.stateNode,e===null||An||e.parentNode.removeChild(e)):s.count--,t===null?ie||Jo(u,n.type,n.stateNode):cp(u,t,n.memoizedProps)):t===null&&n.stateNode!==null&&eo(n,n.memoizedProps,l.memoizedProps);break;case 27:_e(e,n,t),Ee(n),s&512&&(An||l===null||de(l,l.return)),l!==null&&s&4&&eo(n,n.memoizedProps,l.memoizedProps);break;case 5:if(u=bt,bt=!1,_e(e,n,t),bt=u,Ee(n),s&512&&(An||l===null||de(l,l.return)),n.flags&32){e=n.stateNode;try{sa(e,""),Nn=!0}catch(j){Cn(n,n.return,j)}}s&4&&n.stateNode!=null&&(e=n.memoizedProps,eo(n,e,l!==null?l.memoizedProps:e)),s&1024&&(uo=!0);break;case 6:if(_e(e,n,t),Ee(n),s&4){if(n.stateNode===null)throw Error(r(162));e=n.memoizedProps,t=n.stateNode;try{t.nodeValue=e,Nn=!0}catch(j){Cn(n,n.return,j)}}break;case 3:if(Nn=!1,Dc=null,u=at,at=Ii(e.containerInfo),_e(e,n,t),at=u,Ee(n),s&4&&l!==null&&l.memoizedState.isDehydrated)try{Ka(e.containerInfo)}catch(j){Cn(n,n.return,j)}uo&&(uo=!1,tg(n)),Nn=!1;break;case 4:s=bt,bt=ie,l=Eh(),u=at,at=Ii(n.stateNode.containerInfo),_e(e,n,t),Ee(n),at=u,Nn&&Mi&&(_c=!0),Nn=l,bt=s;break;case 12:_e(e,n,t),Ee(n);break;case 31:_e(e,n,t),Ee(n),s&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Nc(n,e)));break;case 13:_e(e,n,t),Ee(n),n.child.flags&8192&&n.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(xc=je()),s&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Nc(n,e)));break;case 22:u=n.memoizedState!==null,m=l!==null&&l.memoizedState!==null;var b=ie,E=An,z=bt;ie=b||u,bt=z||u,An=E||m,_e(e,n,t),An=E,bt=z,ie=b,Ee(n),s&8192&&(e=n.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,!u||l===null||m||ie||An||(e=m||An,t=ie,l=An,ie=u||ie,An=e,ul(n,2),ie=t,An=l),!u&&bt||fo(n,u)),s&4&&(e=n.updateQueue,e!==null&&(t=e.retryQueue,t!==null&&(e.retryQueue=null,Nc(n,t))));break;case 19:_e(e,n,t),Ee(n),s&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Nc(n,e)));break;case 30:s&512&&(An||l===null||de(l,l.return)),s=Eh(),u=Mi,m=(t&335544064)===t,b=n.memoizedProps,Mi=m&&Ot(b.default,b.update)!=="none",_e(e,n,t),Ee(n),m&&l!==null&&Nn&&(n.flags|=4),Mi=u,Nn=s;break;case 21:break;case 7:s&512&&(An||l===null||de(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=n);default:_e(e,n,t),Ee(n)}}function Ee(n){var e=n.flags;if(e&2){try{for(var t,l=n.return;l!==null;){if(Ud(l)){t=l;break}l=l.return}l=null;for(var s=n.return;s!==null;){if(Pu(s)){var u=s.stateNode;l===null?l=[u]:l.push(u)}if(Fu(s))break;s=s.return}var m=l;if(t==null)throw Error(r(160));switch(t.tag){case 27:var b=t.stateNode,E=to(n);yc(n,E,b,m);break;case 5:var z=t.stateNode;t.flags&32&&(sa(z,""),t.flags&=-33);var j=to(n);yc(n,j,z,m);break;case 3:case 4:var L=t.stateNode.containerInfo,A=to(n);lo(n,A,L,m);break;default:throw Error(r(161))}}catch(C){Cn(n,n.return,C)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function tg(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;tg(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ya=!0,e.reset(),Ya=!1),n=n.sibling}}function wa(n,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)lg(e,n),e=e.sibling;else Xd(e)}function lg(n,e){var t=n.alternate;if(t===null)ao(n,!1);else switch(n.tag){case 3:if(oo=vt=!1,Kd(),wa(e,n),!vt&&!_c){if(n=pt,n!==null)for(var l=0;l<n.length;l+=3){t=n[l];var s=n[l+1];Vg(t,n[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}n=e.containerInfo,n=n.nodeType===9?n.documentElement:n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName===""&&(n.style.viewTransitionName="none",n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),n.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),oo=!0}pt=null;break;case 5:wa(e,n);break;case 4:l=vt,vt=!1,wa(e,n),vt&&(_c=!0),vt=l;break;case 22:n.memoizedState===null&&(t.memoizedState!==null?ao(n,!1):wa(e,n));break;case 30:l=vt,s=Kd(),vt=!1,wa(e,n),vt&&(n.flags|=4);var u=n.memoizedProps,m=n.stateNode;e=zt(u,m),m=zt(t.memoizedProps,m);var b=Ot(u.default,u.update);b==="none"?e=!1:(u=t.memoizedState,t.memoizedState=null,t=n.child,Te=0,e=ro(n,t,e,m,b,u,!0),Te!==(u===null?0:u.length)&&(n.flags|=32)),(n.flags&4)!==0&&e?(ja(n,n.memoizedProps.onUpdate),pt=s):s!==null&&(s.push.apply(s,pt),pt=s),vt=(n.flags&32)!==0?!0:l;break;default:wa(e,n)}}function kt(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Wd(n,e.alternate,e),e=e.sibling}function ul(n,e){for(n=n.child;n!==null;){var t=n,l=e;switch(t.tag){case 0:case 11:case 14:case 15:rl(4,t,t.return),ul(t,l);break;case 1:de(t,t.return);var s=t.stateNode;typeof s.componentWillUnmount=="function"&&Dd(t,t.return,s),ul(t,l);break;case 27:(l&2)!==0&&tp(t.stateNode,t.type,t.memoizedProps);case 5:de(t,t.return),t.tag!==5&&t.tag!==27||Ri(t),ul(t,l);break;case 6:Ri(t);break;case 26:de(t,t.return),s=t.stateNode,t.memoizedState!==null||s===null||An||s.parentNode.removeChild(s),ul(t,l);break;case 22:t.memoizedState===null&&ul(t,l);break;case 30:de(t,t.return),ul(t,l);break;case 7:de(t,t.return);default:ul(t,l)}n=n.sibling}}function it(n,e,t){for(t=(e.subtreeFlags&8772)!==0?t:t&-2,e=e.child;e!==null;){var l=e.alternate,s=n,u=e,m=u.flags,b=(t&1)!==0;switch(u.tag){case 0:case 11:case 15:it(s,u,t),Bi(4,u);break;case 1:if(it(s,u,t),l=u,s=l.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(j){Cn(l,l.return,j)}if(l=u,s=l.updateQueue,s!==null){var E=l.stateNode;try{var z=s.shared.hiddenCallbacks;if(z!==null)for(s.shared.hiddenCallbacks=null,s=0;s<z.length;s++)wm(z[s],E)}catch(j){Cn(l,l.return,j)}}b&&m&64&&Ld(u),gt(u,u.return);break;case 27:(t&2)!==0&&Hd(u);case 5:u.tag!==5&&u.tag!==27||Gd(u),it(s,u,t),b&&l===null&&m&4&&no(u),gt(u,u.return);break;case 6:Gd(u);break;case 26:E=u.stateNode,u.memoizedState!==null||E===null||ie||Jo(Ii(E.ownerDocument),u.type,E),it(s,u,t),b&&l===null&&m&4&&no(u),gt(u,u.return);break;case 12:it(s,u,t);break;case 31:it(s,u,t),b&&m&4&&Pd(s,u);break;case 13:it(s,u,t),b&&m&4&&ng(s,u);break;case 22:u.memoizedState===null&&it(s,u,t),gt(u,u.return);break;case 30:it(s,u,t),gt(u,u.return);break;case 7:gt(u,u.return);default:it(s,u,t)}e=e.sibling}}function mo(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&_i(t))}function go(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&_i(n))}function Ze(n,e,t,l){var s=(t&335544064)===t;if(e.subtreeFlags&(s?10262:10256))for(e=e.child;e!==null;)ag(n,e,t,l),e=e.sibling;else s&&Qd(e)}function ag(n,e,t,l){var s=(t&335544064)===t;s&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&kc(e);var u=e.flags;switch(e.tag){case 0:case 11:case 15:Ze(n,e,t,l),u&2048&&Bi(9,e);break;case 1:Ze(n,e,t,l);break;case 3:Ze(n,e,t,l),s&&oo&&(n=n.containerInfo,n=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,n.style.viewTransitionName==="root"&&(n.style.viewTransitionName=""),n=n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName==="none"&&(n.style.viewTransitionName="")),u&2048&&(u=null,e.alternate!==null&&(u=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==u&&(e.refCount++,u!=null&&_i(u)));break;case 12:if(u&2048){Ze(n,e,t,l),u=e.stateNode;try{var m=e.memoizedProps,b=m.id,E=m.onPostCommit;typeof E=="function"&&E(b,e.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(z){Cn(e,e.return,z)}}else Ze(n,e,t,l);break;case 31:Ze(n,e,t,l);break;case 13:Ze(n,e,t,l);break;case 23:break;case 22:m=e.stateNode,b=e.alternate,e.memoizedState!==null?(s&&b!==null&&b.memoizedState===null&&kc(b),m._visibility&2?Ze(n,e,t,l):Li(n,e)):(s&&b!==null&&b.memoizedState!==null&&kc(e),m._visibility&2?Ze(n,e,t,l):(m._visibility|=2,xa(n,e,t,l,(e.subtreeFlags&10256)!==0||!1))),u&2048&&mo(b,e);break;case 24:Ze(n,e,t,l),u&2048&&go(e.alternate,e);break;case 30:s&&(u=e.alternate,u!==null&&(yt(u.child,!0),yt(e.child,!0))),Ze(n,e,t,l);break;default:Ze(n,e,t,l)}}function xa(n,e,t,l,s){for(s=s&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=n,m=e,b=t,E=l,z=m.flags;switch(m.tag){case 0:case 11:case 15:xa(u,m,b,E,s),Bi(8,m);break;case 23:break;case 22:var j=m.stateNode;m.memoizedState!==null?j._visibility&2?xa(u,m,b,E,s):Li(u,m):(j._visibility|=2,xa(u,m,b,E,s)),s&&z&2048&&mo(m.alternate,m);break;case 24:xa(u,m,b,E,s),s&&z&2048&&go(m.alternate,m);break;default:xa(u,m,b,E,s)}e=e.sibling}}function Li(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,l=e,s=l.flags;switch(l.tag){case 22:Li(t,l),s&2048&&mo(l.alternate,l);break;case 24:Li(t,l),s&2048&&go(l.alternate,l);break;default:Li(t,l)}e=e.sibling}}var Yl=8192;function Kl(n,e,t){if(n.subtreeFlags&Yl)for(n=n.child;n!==null;)ig(n,e,t),n=n.sibling}function ig(n,e,t){switch(n.tag){case 26:Kl(n,e,t),n.flags&Yl&&(n.memoizedState!==null?X1(t,at,n.memoizedState,n.memoizedProps):(n=n.stateNode,(e&335544128)===e&&hp(t,n)));break;case 5:Kl(n,e,t),n.flags&Yl&&(n=n.stateNode,(e&335544128)===e&&hp(t,n));break;case 3:case 4:var l=at;at=Ii(n.stateNode.containerInfo),Kl(n,e,t),at=l;break;case 22:n.memoizedState===null&&(l=n.alternate,l!==null&&l.memoizedState!==null?(l=Yl,Yl=16777216,Kl(n,e,t),Yl=l):Kl(n,e,t));break;case 30:if((n.flags&Yl)!==0&&(l=n.memoizedProps.name,l!=null&&l!=="auto")){var s=n.stateNode;s.paired=null,De===null&&(De=new Map),De.set(l,s)}Kl(n,e,t);break;default:Kl(n,e,t)}}function sg(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function Di(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];se=l,rg(l,n)}sg(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)cg(n),n=n.sibling}function cg(n){switch(n.tag){case 0:case 11:case 15:Di(n),n.flags&2048&&rl(9,n,n.return);break;case 3:Di(n);break;case 12:Di(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,Sc(n)):Di(n);break;default:Di(n)}}function Sc(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];se=l,rg(l,n)}sg(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:rl(8,e,e.return),Sc(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Sc(e));break;default:Sc(e)}n=n.sibling}}function rg(n,e){for(;se!==null;){var t=se;switch(t.tag){case 0:case 11:case 15:rl(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:_i(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,se=l;else n:for(t=n;se!==null;){l=se;var s=l.sibling,u=l.return;if(Jd(l),l===t){se=null;break n}if(s!==null){s.return=u,se=s;break n}se=u}}}var Y0={getCacheForType:function(n){var e=fe(Zn),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return fe(Zn).controller.signal}},K0=typeof WeakMap=="function"?WeakMap:Map,xn=0,Bn=null,mn=null,yn=0,On=0,Ge=null,ol=!1,Aa=!1,po=!1,Gt=0,In=0,fl=0,Vl=0,wc=0,Ue=0,Ta=0,Gi=null,Oe=null,yo=!1,xc=0,ug=0,Ac=1/0,Tc=null,hl=null,Kn=0,st=null,Il=null,_t=0,bo=0,vo=null,og=null,za=null,Oa=null,Ca=null,Ui=0,zc=null;function He(){return(xn&2)!==0&&yn!==0?yn&-yn:Z.T!==null?zo():mh()}function fg(){if(Ue===0)if((yn&536870912)===0||fn){var n=Ns;Ns<<=1,(Ns&3932160)===0&&(Ns=262144),Ue=n}else Ue=536870912;return n=he.current,n!==null&&(n.flags|=32),Ue}function ja(n,e){if(e!=null){var t=n.stateNode,l=t.ref;l===null&&(l=t.ref=Ig(zt(n.memoizedProps,t))),Oa===null&&(Oa=[]),Oa.push(e.bind(null,l))}}function Ce(n,e,t){(n===Bn&&(On===2||On===9)||n.cancelPendingCommit!==null)&&(qa(n,0),ml(n,yn,Ue,!1)),ci(n,t),((xn&2)===0||n!==Bn)&&(n===Bn&&((xn&2)===0&&(Vl|=t),In===4&&ml(n,yn,Ue,!1)),Et(n))}function hg(n,e,t){if((xn&6)!==0)throw Error(r(327));var l=!t&&(e&127)===0&&(e&n.expiredLanes)===0||si(n,e),s=l?Q0(n,e):_o(n,e,!0),u=l;do{if(s===0){Aa&&!l&&ml(n,e,0,!1);break}else{if(t=n.current.alternate,u&&!V0(t)){s=_o(n,e,!1),u=!1;continue}if(s===2){if(u=e,n.errorRecoveryDisabledLanes&u)var m=0;else m=n.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){e=m;n:{var b=n;s=Gi;var E=b.current.memoizedState.isDehydrated;if(E&&(qa(b,m).flags|=256),m=_o(b,m,!1),m!==2&&m!==6){if(po&&!E){b.errorRecoveryDisabledLanes|=u,Vl|=u,s=4;break n}u=Oe,Oe=s,u!==null&&(Oe===null?Oe=u:Oe.push.apply(Oe,u))}s=m}if(u=!1,s!==2)continue}}if(s===1){qa(n,0),ml(n,e,0,!0);break}n:{switch(l=n,u=s,u){case 0:case 1:throw Error(r(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:ml(l,e,Ue,!ol);break n;case 2:Oe=null;break;case 3:case 5:break;default:throw Error(r(329))}if((e&62914560)===e&&(s=xc+300-je(),10<s)){if(ml(l,e,Ue,!ol),ws(l,0,!0)!==0)break n;_t=e,l.timeoutHandle=Uo(mg.bind(null,l,t,Oe,Tc,yo,e,Ue,Vl,Ta,ol,u,"Throttled",-0,0),s);break n}mg(l,t,Oe,Tc,yo,e,Ue,Vl,Ta,ol,u,null,-0,0)}}break}while(!0);Et(n)}function mg(n,e,t,l,s,u,m,b,E,z,j,L,A,C){n.timeoutHandle=-1;var V=e.subtreeFlags,W=(u&335544064)===u;if(L=null,(W||V&8192||(V&16785408)===16785408)&&(L={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ht},De=null,ig(e,u,L),W&&(V=L,W=n.containerInfo,W=(W.nodeType===9?W:W.ownerDocument).__reactViewTransition,W!=null&&(V.count++,V.waitingForViewTransition=!0,V=$i.bind(V),W.finished.then(V,V))),V=(u&62914560)===u?xc-je():(u&4194048)===u?ug-je():0,V=$1(L,V),V!==null)){_t=u,n.cancelPendingCommit=V(_g.bind(null,n,e,u,t,l,s,m,b,E,z,j,L,null,A,C)),ml(n,u,m,!z);return}_g(n,e,u,t,l,s,m,b,E,z,j,L)}function V0(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var s=t[l],u=s.getSnapshot;s=s.value;try{if(!Me(u(),s))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ml(n,e,t,l){e=rh(n,e),e&=~wc,e&=~Vl,n.suspendedLanes|=e,n.pingedLanes&=~e,l&&(n.warmLanes|=e),l=n.expirationTimes;for(var s=e;0<s;){var u=31-Be(s),m=1<<u;l[u]=-1,s&=~m}t!==0&&oh(n,t,e)}function Oc(){return(xn&6)===0?(Hi(0),!1):!0}function ko(){if(mn!==null){if(On===0)var n=mn.return;else n=mn,qt=jl=null,Au(n),va=null,Si=0,n=mn;for(;n!==null;)Md(n.alternate,n),n=n.return;mn=null}}function qa(n,e){var t=n.timeoutHandle;return t!==-1&&(n.timeoutHandle=-1,d1(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),_t=0,ko(),Bn=n,mn=t=Ct(n.current,null),yn=e,On=0,Ge=null,ol=!1,Aa=si(n,e),po=!1,Ta=Ue=wc=Vl=fl=In=0,Oe=Gi=null,yo=!1,Gt=rh(n,e),Ds(),t}function dg(n,e){un=null,Z.H=uc,e===ba||e===Ws?(e=_m(),On=3):e===du?(e=_m(),On=4):On=e===Yu?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ge=e,mn===null&&(In=1,oc(n,Qe(e,n.current)))}function gg(){var n=he.current;return n===null?!0:(yn&4194048)===yn?ye===null:(yn&62914560)===yn||(yn&536870912)!==0?n===ye:!1}function pg(){var n=Z.H;return Z.H=uc,n===null?uc:n}function yg(){var n=Z.A;return Z.A=Y0,n}function Cc(){In=4,ol||(yn&4194048)!==yn&&he.current!==null||(Aa=!0),(fl&134217727)===0&&(Vl&134217727)===0||Bn===null||ml(Bn,yn,Ue,!1)}function _o(n,e,t){var l=xn;xn|=2;var s=pg(),u=yg();(Bn!==n||yn!==e)&&(Tc=null,qa(n,e)),e=!1;var m=In;n:do try{if(On!==0&&mn!==null){var b=mn,E=Ge;switch(On){case 8:ko(),m=6;break n;case 3:case 2:case 9:case 6:he.current===null&&(e=!0);var z=On;if(On=0,Ge=null,Ba(n,b,E,z),t&&Aa){m=0;break n}break;default:z=On,On=0,Ge=null,Ba(n,b,E,z)}}I0(),m=In;break}catch(j){dg(n,j)}while(!0);return e&&n.shellSuspendCounter++,qt=jl=null,xn=l,Z.H=s,Z.A=u,mn===null&&(Bn=null,yn=0,Ds()),m}function I0(){for(;mn!==null;)bg(mn)}function Q0(n,e){var t=xn;xn|=2;var l=pg(),s=yg();Bn!==n||yn!==e?(Tc=null,Ac=je()+500,qa(n,e)):Aa=si(n,e);n:do try{if(On!==0&&mn!==null){e=mn;var u=Ge;e:switch(On){case 1:On=0,Ge=null,Ba(n,e,u,1);break;case 2:case 9:if(vm(u)){On=0,Ge=null,vg(e);break}e=function(){On!==2&&On!==9||Bn!==n||(On=7),Et(n)},u.then(e,e);break n;case 3:On=7;break n;case 4:On=5;break n;case 7:vm(u)?(On=0,Ge=null,vg(e)):(On=0,Ge=null,Ba(n,e,u,7));break;case 5:var m=null;switch(mn.tag){case 26:m=mn.memoizedState;case 5:case 27:var b=mn;if(m?op(m):b.stateNode.complete){On=0,Ge=null;var E=b.sibling;if(E!==null)mn=E;else{var z=b.return;z!==null?(mn=z,jc(z)):mn=null}break e}}On=0,Ge=null,Ba(n,e,u,5);break;case 6:On=0,Ge=null,Ba(n,e,u,6);break;case 8:ko(),In=6;break n;default:throw Error(r(462))}}X0();break}catch(j){dg(n,j)}while(!0);return qt=jl=null,Z.H=l,Z.A=s,xn=t,mn!==null?0:(Bn=null,yn=0,Ds(),In)}function X0(){for(;mn!==null&&!ob();)bg(mn)}function bg(n){var e=Bd(n.alternate,n,Gt);n.memoizedProps=n.pendingProps,e===null?jc(n):mn=e}function vg(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=Ad(t,e,e.pendingProps,e.type,void 0,yn);break;case 11:e=Ad(t,e,e.pendingProps,e.type.render,e.ref,yn);break;case 5:Au(e);var l=e;l===ae&&(fn?(Vs(l),l.tag===5&&l.stateNode!=null&&(Ln=l.stateNode)):(Vs(l),fn=!0));default:Md(t,e),e=mn=rm(e,Gt),e=Bd(t,e,Gt)}n.memoizedProps=n.pendingProps,e===null?jc(n):mn=e}function Ba(n,e,t,l){qt=jl=null,Au(e),va=null,Si=0;var s=e.return;try{if(B0(n,s,e,t,yn)){In=1,oc(n,Qe(t,n.current)),mn=null;return}}catch(u){if(s!==null)throw mn=s,u;In=1,oc(n,Qe(t,n.current)),mn=null;return}e.flags&32768?(fn||l===1?n=!0:Aa||(yn&536870912)!==0?n=!1:(ol=n=!0,(l===2||l===9||l===3||l===6)&&(l=he.current,l!==null&&l.tag===13&&(l.flags|=16384))),kg(e,n)):jc(e)}function jc(n){var e=n;do{if((e.flags&32768)!==0){kg(e,ol);return}n=e.return;var t=D0(e.alternate,e,Gt);if(t!==null){mn=t;return}if(e=e.sibling,e!==null){mn=e;return}mn=e=n}while(e!==null);In===0&&(In=5)}function kg(n,e){do{var t=G0(n.alternate,n);if(t!==null){t.flags&=32767,mn=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){mn=n;return}mn=n=t}while(n!==null);In=6,mn=null}function _g(n,e,t,l,s,u,m,b,E,z,j,L){n.cancelPendingCommit=null;do qc();while(Kn!==0);if((xn&6)!==0)throw Error(r(327));if(e!==null){if(e===n.current)throw Error(r(177));n===Bn&&(mn=Bn=null,yn=0),Il=e,st=n,_t=t,vo=s,og=l,$0(n,e,t,m,b,E,L)}}function $0(n,e,t,l,s,u,m){var b=e.lanes|e.childLanes;if(bo=b,b|=eu,kb(n,t,b,l,s,u),Oa=null,(t&335544064)===t?(Ca=E0(n),l=10262):(Ca=null,l=10256),(e.subtreeFlags&l)!==0||(e.flags&l)!==0?(n.callbackNode=null,n.callbackPriority=0,n1(_s,function(){return wo(),null})):(n.callbackNode=null,n.callbackPriority=0),bc=!1,l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=Z.T,Z.T=null,s=sn.p,sn.p=2,u=xn,xn|=4;try{U0(n,e,t)}finally{xn=u,sn.p=s,Z.T=l}}Kn=1,bc?za=k1(m,n.containerInfo,Ca,Eo,No,Z0,So,wo,W0):(Eo(),No(),So())}function W0(n){if(Kn!==0){var e=st.onRecoverableError;e(n,{componentStack:null})}}function Z0(){Kn===3&&(Kn=0,lg(Il,st),Kn=4)}function Eo(){if(Kn===1){Kn=0;var n=st,e=Il,t=_t,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=Z.T,Z.T=null;var s=sn.p;sn.p=2;var u=xn;xn|=4;try{Mi=_c=!1,eg(e,n,t),t=Lo;var m=Fh(n.containerInfo),b=t.focusedElem,E=t.selectionRange;if(m!==b&&b&&b.ownerDocument&&Jh(b.ownerDocument.documentElement,b)){if(E!==null&&Zr(b)){var z=E.start,j=E.end;if(j===void 0&&(j=z),"selectionStart"in b)b.selectionStart=z,b.selectionEnd=Math.min(j,b.value.length);else{var L=b.ownerDocument||document,A=L&&L.defaultView||window;if(A.getSelection){var C=A.getSelection(),V=b.textContent.length,W=Math.min(E.start,V),on=E.end===void 0?W:Math.min(E.end,V);!C.extend&&W>on&&(m=on,on=W,W=m);var T=Zh(b,W),N=Zh(b,on);if(T&&N&&(C.rangeCount!==1||C.anchorNode!==T.node||C.anchorOffset!==T.offset||C.focusNode!==N.node||C.focusOffset!==N.offset)){var O=L.createRange();O.setStart(T.node,T.offset),C.removeAllRanges(),W>on?(C.addRange(O),C.extend(N.node,N.offset)):(O.setEnd(N.node,N.offset),C.addRange(O))}}}}for(L=[],C=b;C=C.parentNode;)C.nodeType===1&&L.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<L.length;b++){var M=L[b];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Ya=!!Mo,Lo=Mo=null}finally{xn=u,sn.p=s,Z.T=l}}n.current=e,Kn=2}}function No(){if(Kn===2){Kn=0;var n=st,e=Il,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=Z.T,Z.T=null;var l=sn.p;sn.p=2;var s=xn;xn|=4;try{Wd(n,e.alternate,e)}finally{xn=s,sn.p=l,Z.T=t}}Kn=3}}function So(){if(Kn===4||Kn===3){Kn=0;var n=za;za=null,fb();var e=st,t=Il,l=_t,s=og,u=(l&335544064)===l?10262:10256;if((t.subtreeFlags&u)!==0||(t.flags&u)!==0?Kn=5:(Kn=0,Il=st=null,Eg(e,e.pendingLanes)),u=e.pendingLanes,u===0&&(hl=null),jr(l),t=t.stateNode,qe&&typeof qe.onCommitFiberRoot=="function")try{qe.onCommitFiberRoot(ii,t,void 0,(t.current.flags&128)===128)}catch{}if(s!==null){t=Z.T,u=sn.p,sn.p=2,Z.T=null;try{for(var m=e.onRecoverableError,b=0;b<s.length;b++){var E=s[b];m(E.value,{componentStack:E.stack})}}finally{Z.T=t,sn.p=u}}if(s=Oa,m=Ca,Ca=null,s!==null&&(Oa=null,m===null&&(m=[]),n!==null))for(E=0;E<s.length;E++)t=(0,s[E])(m),t!==void 0&&n.finished.finally(t);(_t&3)!==0&&qc(),Et(e),u=e.pendingLanes,(l&261930)!==0&&(u&42)!==0?e===zc?Ui++:(Ui=0,zc=e):(Ui=0,zc=null),Hi(0)}}function Eg(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,_i(e)))}function qc(){return za!==null&&(za.skipTransition(),za=null),Eo(),No(),So(),wo()}function wo(){if(Kn!==5)return!1;var n=st,e=bo;bo=0;var t=jr(_t),l=Z.T,s=sn.p;try{sn.p=32>t?32:t,Z.T=null,t=vo,vo=null;var u=st,m=_t;if(Kn=0,Il=st=null,_t=0,(xn&6)!==0)throw Error(r(331));var b=xn;if(xn|=4,cg(u.current),ag(u,u.current,m,t),xn=b,Hi(0,!1),qe&&typeof qe.onPostCommitFiberRoot=="function")try{qe.onPostCommitFiberRoot(ii,u)}catch{}return!0}finally{sn.p=s,Z.T=l,Eg(n,e)}}function Ng(n,e,t){e=Qe(t,e),e=Hu(n.stateNode,e,2),n=al(n,e,2),n!==null&&(ci(n,2),Et(n))}function Cn(n,e,t){if(n.tag===3)Ng(n,n,t);else for(;e!==null;){if(e.tag===3){Ng(e,n,t);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(hl===null||!hl.has(l))){n=Qe(t,n),t=vd(2),l=al(e,t,2),l!==null&&(kd(t,l,e,n),ci(l,2),Et(l));break}}e=e.return}}function xo(n,e,t){var l=n.pingCache;if(l===null){l=n.pingCache=new K0;var s=new Set;l.set(e,s)}else s=l.get(e),s===void 0&&(s=new Set,l.set(e,s));s.has(t)||(po=!0,s.add(t),n=J0.bind(null,n,e,t),e.then(n,n))}function J0(n,e,t){var l=n.pingCache;l!==null&&l.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,Bn===n&&(yn&t)===t&&((In===4||In===3&&(yn&62914560)===yn&&300>je()-xc)&&(xn&2)===0?qa(n,0):wc|=t,Ta===yn&&(Ta=0)),Et(n)}function Sg(n,e){e===0&&(e=uh()),n=zl(n,e),n!==null&&(ci(n,e),Et(n))}function F0(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Sg(n,t)}function P0(n,e){var t=0;switch(n.tag){case 31:case 13:var l=n.stateNode,s=n.memoizedState;s!==null&&(t=s.retryLane);break;case 19:l=n.stateNode;break;case 22:l=n.stateNode._retryCache;break;default:throw Error(r(314))}l!==null&&l.delete(e),Sg(n,t)}function n1(n,e){return Tr(n,e)}var Ra=null,Ma=null,Ao=!1,Bc=!1,To=!1,dl=0;function Et(n){n!==Ma&&n.next===null&&(Ma===null?Ra=Ma=n:Ma=Ma.next=n),Bc=!0,Ao||(Ao=!0,t1())}function Hi(n,e){if(!To&&Bc){To=!0;do for(var t=!1,l=Ra;l!==null;){if(n!==0){var s=l.pendingLanes;if(s===0)var u=0;else{var m=l.suspendedLanes,b=l.pingedLanes;u=(1<<31-Be(42|n)+1)-1,u&=s&~(m&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(t=!0,Tg(l,u))}else u=yn,u=ws(l,l===Bn?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||si(l,u)||(t=!0,Tg(l,u));l=l.next}while(t);To=!1}}function e1(){wg()}function wg(){Bc=Ao=!1;var n=0;dl!==0&&m1()&&(n=dl);for(var e=je(),t=null,l=Ra;l!==null;){var s=l.next,u=xg(l,e);u===0?(l.next=null,t===null?Ra=s:t.next=s,s===null&&(Ma=t)):(t=l,(n!==0||(u&3)!==0)&&(Bc=!0)),l=s}Kn!==0&&Kn!==5||Hi(n),dl!==0&&(dl=0)}function xg(n,e){for(var t=n.suspendedLanes,l=n.pingedLanes,s=n.expirationTimes,u=n.pendingLanes&-62914561;0<u;){var m=31-Be(u),b=1<<m,E=s[m];E===-1?((b&t)===0||(b&l)!==0)&&(s[m]=vb(b,e)):E<=e&&(n.expiredLanes|=b),u&=~b}if(e=Bn,t=yn,t=ws(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),l=n.callbackNode,t===0||n===e&&(On===2||On===9)||n.cancelPendingCommit!==null)return l!==null&&l!==null&&zr(l),n.callbackNode=null,n.callbackPriority=0;if((t&3)===0||si(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(l!==null&&zr(l),jr(t)){case 2:case 8:t=sh;break;case 32:t=_s;break;case 268435456:t=ch;break;default:t=_s}return l=Ag.bind(null,n),t=Tr(t,l),n.callbackPriority=e,n.callbackNode=t,e}return l!==null&&l!==null&&zr(l),n.callbackPriority=2,n.callbackNode=null,2}function Ag(n,e){if(Kn!==0&&Kn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(qc()&&n.callbackNode!==t)return null;var l=yn;return l=ws(n,n===Bn?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),l===0?null:(hg(n,l,e),xg(n,je()),n.callbackNode!=null&&n.callbackNode===t?Ag.bind(null,n):null)}function Tg(n,e){if(qc())return null;hg(n,e,!0)}function t1(){g1(function(){(xn&6)!==0?Tr(ih,e1):wg()})}function zo(){if(dl===0){var n=Rl;n===0&&(n=Es,Es<<=1,(Es&261888)===0&&(Es=256)),dl=n}return dl}function zg(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:Os(n)}function l1(n,e,t,l,s){if(e==="submit"&&t&&t.stateNode===s){var u=zg((s[xe]||null).action),m=l.submitter;m&&(e=(e=m[xe]||null)?zg(e.formAction):m.getAttribute("formAction"),e!==null&&(u=e,m=null));var b=new Bs("action","action",null,l,s);n.push({event:b,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(dl!==0){var E=new FormData(s,m);Mu(t,{pending:!0,data:E,method:s.method,action:u},null,E)}}else typeof u=="function"&&(b.preventDefault(),E=new FormData(s,m),Mu(t,{pending:!0,data:E,method:s.method,action:u},u,E))},currentTarget:s}]})}}for(var Oo=0;Oo<nu.length;Oo++){var Co=nu[Oo],a1=Co.toLowerCase(),i1=Co[0].toUpperCase()+Co.slice(1);tt(a1,"on"+i1)}tt(em,"onAnimationEnd"),tt(tm,"onAnimationIteration"),tt(lm,"onAnimationStart"),tt("dblclick","onDoubleClick"),tt("focusin","onFocus"),tt("focusout","onBlur"),tt(d0,"onTransitionRun"),tt(g0,"onTransitionStart"),tt(p0,"onTransitionCancel"),tt(am,"onTransitionEnd"),aa("onMouseEnter",["mouseout","mouseover"]),aa("onMouseLeave",["mouseout","mouseover"]),aa("onPointerEnter",["pointerout","pointerover"]),aa("onPointerLeave",["pointerout","pointerover"]),xl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),xl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),xl("onBeforeInput",["compositionend","keypress","textInput","paste"]),xl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),xl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),xl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yi));function Og(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var l=n[t],s=l.event;l=l.listeners;n:{var u=void 0;if(e)for(var m=l.length-1;0<=m;m--){var b=l[m],E=b.instance,z=b.currentTarget;if(b=b.listener,E!==u&&s.isPropagationStopped())break n;u=b,s.currentTarget=z;try{u(s)}catch(j){Ls(j)}s.currentTarget=null,u=E}else for(m=0;m<l.length;m++){if(b=l[m],E=b.instance,z=b.currentTarget,b=b.listener,E!==u&&s.isPropagationStopped())break n;u=b,s.currentTarget=z;try{u(s)}catch(j){Ls(j)}s.currentTarget=null,u=E}}}}function dn(n,e){var t=e[gh];t===void 0&&(t=e[gh]=new Set);var l=n+"__bubble";t.has(l)||(Cg(e,n,2,!1),t.add(l))}function jo(n,e,t){var l=0;e&&(l|=4),Cg(t,n,l,e)}var Rc="_reactListening"+Math.random().toString(36).slice(2);function qo(n){if(!n[Rc]){n[Rc]=!0,bh.forEach(function(t){t!=="selectionchange"&&(s1.has(t)||jo(t,!1,n),jo(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Rc]||(e[Rc]=!0,jo("selectionchange",!1,e))}}function Cg(n,e,t,l){switch(kp(e)){case 2:var s=F1;break;case 8:s=P1;break;default:s=Po}t=s.bind(null,e,t,n),s=void 0,!Ur||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),l?s!==void 0?n.addEventListener(e,t,{capture:!0,passive:s}):n.addEventListener(e,t,!0):s!==void 0?n.addEventListener(e,t,{passive:s}):n.addEventListener(e,t,!1)}function Bo(n,e,t,l,s){var u=l;if((e&1)===0&&(e&2)===0&&l!==null)n:for(;;){if(l===null)return;var m=l.tag;if(m===3||m===4){var b=l.stateNode.containerInfo;if(b===s)break;if(m===4)for(m=l.return;m!==null;){var E=m.tag;if((E===3||E===4)&&m.stateNode.containerInfo===s)return;m=m.return}for(;b!==null;){if(m=wl(b),m===null)return;if(E=m.tag,E===5||E===6||E===26||E===27){l=u=m;continue n}b=b.parentNode}}l=l.return}Ch(function(){var z=u,j=Dr(t),L=[];n:{var A=im.get(n);if(A!==void 0){var C=Bs,V=n;switch(n){case"keypress":if(js(t)===0)break n;case"keydown":case"keyup":C=Vb;break;case"focusin":V="focus",C=Vr;break;case"focusout":V="blur",C=Vr;break;case"beforeblur":case"afterblur":C=Vr;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=Bh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=jb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=Wb;break;case em:case tm:case lm:C=Rb;break;case am:C=Jb;break;case"scroll":case"scrollend":C=Ob;break;case"wheel":C=Pb;break;case"copy":case"cut":case"paste":C=Lb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=Mh;break;case"submit":C=Xb;break;case"toggle":case"beforetoggle":C=e0}var W=(e&4)!==0,on=!W&&(n==="scroll"||n==="scrollend"),T=W?A!==null?A+"Capture":null:A;W=[];for(var N=z,O;N!==null;){var M=N;if(O=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||O===null||T===null||(M=oi(N,T),M!=null&&W.push(Ki(N,M,O))),on)break;N=N.return}0<W.length&&(A=new C(A,V,null,t,j),L.push({event:A,listeners:W}))}}if((e&7)===0){n:{if(C=n==="mouseover"||n==="pointerover",A=n==="mouseout"||n==="pointerout",C&&t!==Lr&&(V=t.relatedTarget||t.fromElement)&&(wl(V)||V[ea]))break n;(A||C)&&(V=j.window===j?j:(C=j.ownerDocument)?C.defaultView||C.parentWindow:window,A?(C=t.relatedTarget||t.toElement,A=z,C=C?wl(C):null,C!==null&&(on=f(C),W=C.tag,C!==on||W!==5&&W!==27&&W!==6)&&(C=null)):(A=null,C=z),A!==C&&(W=Bh,M="onMouseLeave",T="onMouseEnter",N="mouse",(n==="pointerout"||n==="pointerover")&&(W=Mh,M="onPointerLeave",T="onPointerEnter",N="pointer"),on=A==null?V:ui(A),O=C==null?V:ui(C),V=new W(M,N+"leave",A,t,j),V.target=on,V.relatedTarget=O,M=null,wl(j)===z&&(W=new W(T,N+"enter",C,t,j),W.target=O,W.relatedTarget=on,M=W),on=M,W=A&&C?$(A,C,c1):null,A!==null&&jg(L,V,A,W,!1),C!==null&&on!==null&&jg(L,on,C,W,!0)))}n:{if(A=z?ui(z):window,C=A.nodeName&&A.nodeName.toLowerCase(),C==="select"||C==="input"&&A.type==="file")var X=Vh;else if(Yh(A))if(Ih)X=f0;else{X=u0;var bn=r0}else C=A.nodeName,!C||C.toLowerCase()!=="input"||A.type!=="checkbox"&&A.type!=="radio"?z&&Mr(z.elementType)&&(X=Vh):X=o0;if(X&&(X=X(n,z))){Kh(L,X,t,j);break n}bn&&bn(n,A,z)}switch(bn=z?ui(z):window,n){case"focusin":(Yh(bn)||bn.contentEditable==="true")&&(oa=bn,Jr=z,bi=null);break;case"focusout":bi=Jr=oa=null;break;case"mousedown":Fr=!0;break;case"contextmenu":case"mouseup":case"dragend":Fr=!1,Ph(L,t,j);break;case"selectionchange":if(m0)break;case"keydown":case"keyup":Ph(L,t,j)}var nn;if(Qr)n:{switch(n){case"compositionstart":var ln="onCompositionStart";break n;case"compositionend":ln="onCompositionEnd";break n;case"compositionupdate":ln="onCompositionUpdate";break n}ln=void 0}else ua?Uh(n,t)&&(ln="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(ln="onCompositionStart");ln&&(Lh&&t.locale!=="ko"&&(ua||ln!=="onCompositionStart"?ln==="onCompositionEnd"&&ua&&(nn=jh()):(Wt=j,Hr="value"in Wt?Wt.value:Wt.textContent,ua=!0)),bn=Mc(z,ln),0<bn.length&&(ln=new Rh(ln,n,null,t,j),L.push({event:ln,listeners:bn}),nn?ln.data=nn:(nn=Hh(t),nn!==null&&(ln.data=nn)))),(nn=l0?a0(n,t):i0(n,t))&&(ln=Mc(z,"onBeforeInput"),0<ln.length&&(bn=new Rh("onBeforeInput","beforeinput",null,t,j),L.push({event:bn,listeners:ln}),bn.data=nn)),l1(L,n,z,t,j)}Og(L,e)})}function Ki(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Mc(n,e){for(var t=e+"Capture",l=[];n!==null;){var s=n,u=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||u===null||(s=oi(n,t),s!=null&&l.unshift(Ki(n,s,u)),s=oi(n,e),s!=null&&l.push(Ki(n,s,u))),n.tag===3)return l;n=n.return}return[]}function c1(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function jg(n,e,t,l,s){for(var u=e._reactName,m=[];t!==null&&t!==l;){var b=t,E=b.alternate,z=b.stateNode;if(b=b.tag,E!==null&&E===l)break;b!==5&&b!==26&&b!==27||z===null||(E=z,s?(z=oi(t,u),z!=null&&m.unshift(Ki(t,z,E))):s||(z=oi(t,u),z!=null&&m.push(Ki(t,z,E)))),t=t.return}m.length!==0&&n.push({event:e,listeners:m})}var r1=/\r\n?/g,u1=/\u0000|\uFFFD/g;function qg(n){return(typeof n=="string"?n:""+n).replace(r1,`
`).replace(u1,"")}function Bg(n,e){return e=qg(e),qg(n)===e}function jn(n,e,t,l,s,u){switch(t){case"children":if(typeof l=="string")e==="body"||e==="textarea"&&l===""||sa(n,l);else if(typeof l=="number"||typeof l=="bigint")e!=="body"&&sa(n,""+l);else return;break;case"className":zs(n,"class",l);break;case"tabIndex":zs(n,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":zs(n,t,l);break;case"style":zh(n,l,u);return;case"data":if(e!=="object"){zs(n,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){n.removeAttribute(t);break}l=Os(l),n.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(t==="formAction"?(e!=="input"&&jn(n,e,"name",s.name,s,null),jn(n,e,"formEncType",s.formEncType,s,null),jn(n,e,"formMethod",s.formMethod,s,null),jn(n,e,"formTarget",s.formTarget,s,null)):(jn(n,e,"encType",s.encType,s,null),jn(n,e,"method",s.method,s,null),jn(n,e,"target",s.target,s,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){n.removeAttribute(t);break}l=Os(l),n.setAttribute(t,l);break;case"onClick":l!=null&&(n.onclick=ht);return;case"onScroll":l!=null&&dn("scroll",n);return;case"onScrollEnd":l!=null&&dn("scrollend",n);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(t=l.__html,t!=null){if(s.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==t&&(n.innerHTML=t)}}break;case"multiple":n.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":n.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){n.removeAttribute("xlink:href");break}t=Os(l),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(t,l):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":l===!0?n.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(t,l):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?n.setAttribute(t,l):n.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?n.removeAttribute(t):n.setAttribute(t,l);break;case"popover":dn("beforetoggle",n),dn("toggle",n),Ts(n,"popover",l);break;case"xlinkActuate":At(n,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":At(n,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":At(n,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":At(n,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":At(n,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":At(n,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":At(n,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":At(n,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":At(n,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ts(n,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Tb.get(t)||t,Ts(n,t,l);else return}Nn=!0}function Ro(n,e,t,l,s,u){switch(t){case"style":zh(n,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(t=l.__html,t!=null){if(s.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==t&&(n.innerHTML=t)}}break;case"children":if(typeof l=="string")sa(n,l);else if(typeof l=="number"||typeof l=="bigint")sa(n,""+l);else return;break;case"onScroll":l!=null&&dn("scroll",n);return;case"onScrollEnd":l!=null&&dn("scrollend",n);return;case"onClick":l!=null&&(n.onclick=ht);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!vh.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(s=t.endsWith("Capture"),u=t.slice(2,s?t.length-7:void 0),e=n[xe]||null,e=e!=null?e[t]:null,typeof e=="function"&&n.removeEventListener(u,e,s),typeof l=="function")){typeof e!="function"&&e!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(u,l,s);break n}Nn=!0,t in n?n[t]=l:l===!0?n.setAttribute(t,""):Ts(n,t,l)}return}Nn=!0}function ge(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":dn("error",n),dn("load",n);var l=!1,s=!1,u;for(u in t)if(t.hasOwnProperty(u)){var m=t[u];if(m!=null)switch(u){case"src":l=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:jn(n,e,u,m,t,null)}}s&&jn(n,e,"srcSet",t.srcSet,t,null),l&&jn(n,e,"src",t.src,t,null);return;case"input":dn("invalid",n);var b=u=m=s=null,E=null,z=null;for(l in t)if(t.hasOwnProperty(l)){var j=t[l];if(j!=null)switch(l){case"name":s=j;break;case"type":m=j;break;case"checked":E=j;break;case"defaultChecked":z=j;break;case"value":u=j;break;case"defaultValue":b=j;break;case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(r(137,e));break;default:jn(n,e,l,j,t,null)}}wh(n,u,b,E,z,m,s,!1);return;case"select":dn("invalid",n),l=m=u=null;for(s in t)if(t.hasOwnProperty(s)&&(b=t[s],b!=null))switch(s){case"value":u=b;break;case"defaultValue":m=b;break;case"multiple":l=b;default:jn(n,e,s,b,t,null)}e=u,t=m,n.multiple=!!l,e!=null?ia(n,!!l,e,!1):t!=null&&ia(n,!!l,t,!0);return;case"textarea":dn("invalid",n),u=s=l=null;for(m in t)if(t.hasOwnProperty(m)&&(b=t[m],b!=null))switch(m){case"value":l=b;break;case"defaultValue":s=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:jn(n,e,m,b,t,null)}Ah(n,l,s,u);return;case"option":for(E in t)if(t.hasOwnProperty(E)&&(l=t[E],l!=null))switch(E){case"selected":n.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:jn(n,e,E,l,t,null)}return;case"dialog":dn("beforetoggle",n),dn("toggle",n),dn("cancel",n),dn("close",n);break;case"iframe":case"object":dn("load",n);break;case"video":case"audio":for(l=0;l<Yi.length;l++)dn(Yi[l],n);break;case"image":dn("error",n),dn("load",n);break;case"details":dn("toggle",n);break;case"embed":case"source":case"link":dn("error",n),dn("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(z in t)if(t.hasOwnProperty(z)&&(l=t[z],l!=null))switch(z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:jn(n,e,z,l,t,null)}return;default:if(Mr(e)){for(j in t)t.hasOwnProperty(j)&&(l=t[j],l!==void 0&&Ro(n,e,j,l,t,void 0));return}}for(b in t)t.hasOwnProperty(b)&&(l=t[b],l!=null&&jn(n,e,b,l,t,null))}var o1={};function f1(n,e,t,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,u=null,m=null,b=null,E=null,z=null,j=null;for(C in t){var L=t[C];if(t.hasOwnProperty(C)&&L!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":E=L;default:l.hasOwnProperty(C)||jn(n,e,C,null,l,L)}}for(var A in l){var C=l[A];if(L=t[A],l.hasOwnProperty(A)&&(C!=null||L!=null))switch(A){case"type":C!==L&&(Nn=!0),u=C;break;case"name":C!==L&&(Nn=!0),s=C;break;case"checked":C!==L&&(Nn=!0),z=C;break;case"defaultChecked":C!==L&&(Nn=!0),j=C;break;case"value":C!==L&&(Nn=!0),m=C;break;case"defaultValue":C!==L&&(Nn=!0),b=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(r(137,e));break;default:C!==L&&jn(n,e,A,C,l,L)}}Br(n,m,b,E,z,j,u,s);return;case"select":C=m=b=A=null;for(u in t)if(E=t[u],t.hasOwnProperty(u)&&E!=null)switch(u){case"value":break;case"multiple":C=E;default:l.hasOwnProperty(u)||jn(n,e,u,null,l,E)}for(s in l)if(u=l[s],E=t[s],l.hasOwnProperty(s)&&(u!=null||E!=null))switch(s){case"value":u!==E&&(Nn=!0),A=u;break;case"defaultValue":u!==E&&(Nn=!0),b=u;break;case"multiple":u!==E&&(Nn=!0),m=u;default:u!==E&&jn(n,e,s,u,l,E)}e=b,t=m,l=C,A!=null?ia(n,!!t,A,!1):!!l!=!!t&&(e!=null?ia(n,!!t,e,!0):ia(n,!!t,t?[]:"",!1));return;case"textarea":C=A=null;for(b in t)if(s=t[b],t.hasOwnProperty(b)&&s!=null&&!l.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:jn(n,e,b,null,l,s)}for(m in l)if(s=l[m],u=t[m],l.hasOwnProperty(m)&&(s!=null||u!=null))switch(m){case"value":s!==u&&(Nn=!0),A=s;break;case"defaultValue":s!==u&&(Nn=!0),C=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(r(91));break;default:s!==u&&jn(n,e,m,s,l,u)}xh(n,A,C);return;case"option":for(var V in t)if(A=t[V],t.hasOwnProperty(V)&&A!=null&&!l.hasOwnProperty(V))switch(V){case"selected":n.selected=!1;break;default:jn(n,e,V,null,l,A)}for(E in l)if(A=l[E],C=t[E],l.hasOwnProperty(E)&&A!==C&&(A!=null||C!=null))switch(E){case"selected":A!==C&&(Nn=!0),n.selected=A&&typeof A!="function"&&typeof A!="symbol";break;default:jn(n,e,E,A,l,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var W in t)A=t[W],t.hasOwnProperty(W)&&A!=null&&!l.hasOwnProperty(W)&&jn(n,e,W,null,l,A);for(z in l)if(A=l[z],C=t[z],l.hasOwnProperty(z)&&A!==C&&(A!=null||C!=null))switch(z){case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(137,e));break;default:jn(n,e,z,A,l,C)}return;default:if(Mr(e)){for(var on in t)A=t[on],t.hasOwnProperty(on)&&A!==void 0&&!l.hasOwnProperty(on)&&Ro(n,e,on,void 0,l,A);for(j in l)A=l[j],C=t[j],!l.hasOwnProperty(j)||A===C||A===void 0&&C===void 0||Ro(n,e,j,A,l,C);return}}for(var T in t)A=t[T],t.hasOwnProperty(T)&&A!=null&&!l.hasOwnProperty(T)&&jn(n,e,T,null,l,A);for(L in l)A=l[L],C=t[L],!l.hasOwnProperty(L)||A===C||A==null&&C==null||jn(n,e,L,A,l,C)}function Rg(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function h1(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var s=t[l],u=s.transferSize,m=s.initiatorType,b=s.duration;if(u&&b&&Rg(m)){for(m=0,b=s.responseEnd,l+=1;l<t.length;l++){var E=t[l],z=E.startTime;if(z>b)break;var j=E.transferSize,L=E.initiatorType;j&&Rg(L)&&(E=E.responseEnd,m+=j*(E<b?1:(b-z)/(E-z)))}if(--l,e+=8*(u+m)/(s.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var Mo=null,Lo=null;function Vi(n){return n.nodeType===9?n:n.ownerDocument}function Mg(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lg(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function Dg(n,e,t,l){return t=Vi(t).createElement(n),t[oe]=l,t[xe]=e,ge(t,n,e),le(t),t}function Do(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Go=null;function m1(){var n=window.event;return n&&n.type==="popstate"?n===Go?!1:(Go=n,!0):(Go=null,!1)}var Uo=typeof setTimeout=="function"?setTimeout:void 0,d1=typeof clearTimeout=="function"?clearTimeout:void 0,Gg=typeof Promise=="function"?Promise:void 0,Ug=typeof requestAnimationFrame=="function"?requestAnimationFrame:Uo,g1=typeof queueMicrotask=="function"?queueMicrotask:typeof Gg<"u"?function(n){return Gg.resolve(null).then(n).catch(p1)}:Uo;function p1(n){setTimeout(function(){throw n})}function gl(n){return n==="head"}function Hg(n,e){var t=e,l=0;do{var s=t.nextSibling;if(n.removeChild(t),s&&s.nodeType===8)if(t=s.data,t==="/$"||t==="/&"){if(l===0){n.removeChild(s),Ka(e);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")$o(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,$o(t);for(var u=t.firstChild;u;){var m=u.nextSibling,b=u.nodeName;u[ri]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||t.removeChild(u),u=m}}else t==="body"&&$o(n.ownerDocument.body);t=s}while(t);Ka(e)}function Yg(n,e){var t=n;n=0;do{var l=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=l}while(t)}function Kg(n,e,t){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,n.style.viewTransitionName=e,t!=null&&(n.style.viewTransitionClass=t),t=getComputedStyle(n),t.display==="inline"){if(e=n.getClientRects(),e.length===1)var l=1;else for(var s=l=0;s<e.length;s++){var u=e[s];0<u.width&&0<u.height&&l++}l===1&&(n=n.style,n.display=e.length===1?"inline-block":"block",n.marginTop="-"+t.paddingTop,n.marginBottom="-"+t.paddingBottom)}}function Vg(n,e){n=n.style,e=e.style;var t=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;n.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,n.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),n.display==="inline-block"&&(e==null?n.display=n.margin="":(t=e.display,n.display=t==null||typeof t=="boolean"?"":t,t=e.margin,t!=null?n.margin=t:(t=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],n.marginTop=t==null||typeof t=="boolean"?"":t,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],n.marginBottom=e==null||typeof e=="boolean"?"":e)))}function y1(n,e,t){return t=t.ownerDocument.defaultView,{rect:n,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=n.bottom&&0<=n.right&&n.top<=t.innerHeight&&n.left<=t.innerWidth}}function Ho(n){var e=n.getBoundingClientRect(),t=getComputedStyle(n);return y1(e,t,n)}function b1(n){return n.documentElement.clientHeight}function v1(n){this.addEventListener("load",n),this.addEventListener("error",n)}function k1(n,e,t,l,s,u,m,b,E){var z=e.nodeType===9?e:e.ownerDocument;try{var j=z.startViewTransition({update:function(){var A=z.defaultView,C=A.navigation&&A.navigation.transition,V=z.fonts.status;l();var W=[];if(V==="loaded"&&(b1(z),z.fonts.status==="loading"&&W.push(z.fonts.ready)),V=W.length,n!==null)for(var on=n.suspenseyImages,T=0,N=0;N<on.length;N++){var O=on[N];if(!O.complete){var M=O.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<A.innerHeight&&M.left<A.innerWidth){if(T+=fp(O),T>Gc){W.length=V;break}O=new Promise(v1.bind(O)),W.push(O)}}}if(0<W.length)return A=Promise.race([Promise.all(W),new Promise(function(X){return setTimeout(X,500)})]).then(s,s),(C?Promise.allSettled([C.finished,A]):A).then(u,u);if(s(),C)return C.finished.then(u,u);u()},types:t});z.__reactViewTransition=j;var L=[];return j.ready.then(function(){for(var A=z.documentElement.getAnimations({subtree:!0}),C=0;C<A.length;C++){var V=A[C],W=V.effect,on=W.pseudoElement;if(on!=null&&on.startsWith("::view-transition")){L.push(V),V=W.getKeyframes();for(var T=on=void 0,N=!0,O=0;O<V.length;O++){var M=V[O],X=M.width;if(on===void 0)on=X;else if(on!==X){N=!1;break}if(X=M.height,T===void 0)T=X;else if(T!==X){N=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}N&&on!==void 0&&T!==void 0&&(W.setKeyframes(V),N=getComputedStyle(W.target,W.pseudoElement),N.width!==on||N.height!==T)&&(N=V[0],N.width=on,N.height=T,N=V[V.length-1],N.width=on,N.height=T,W.setKeyframes(V))}}m()},function(A){z.__reactViewTransition===j&&(z.__reactViewTransition=null);try{if(typeof A=="object"&&A!==null)switch(A.name){case"InvalidStateError":(A.message==="View transition was skipped because document visibility state is hidden."||A.message==="Skipping view transition because document visibility state has become hidden."||A.message==="Skipping view transition because viewport size changed."||A.message==="Transition was aborted because of invalid state")&&(A=null)}A!==null&&E(A)}finally{l(),s(),m()}}),j.finished.finally(function(){for(var A=0;A<L.length;A++)L[A].cancel();z.__reactViewTransition===j&&(z.__reactViewTransition=null),b()}),j}catch{return l(),s(),m(),null}}function Ql(n,e){this._scope=document.documentElement,this._selector="::view-transition-"+n+"("+e+")"}Ql.prototype.animate=function(n,e){return e=typeof e=="number"?{duration:e}:G({},e),e.pseudoElement=this._selector,this._scope.animate(n,e)},Ql.prototype.getAnimations=function(){for(var n=this._scope,e=this._selector,t=n.getAnimations({subtree:!0}),l=[],s=0;s<t.length;s++){var u=t[s].effect;u!==null&&u.target===n&&u.pseudoElement===e&&l.push(t[s])}return l},Ql.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ig(n){return{name:n,group:new Ql("group",n),imagePair:new Ql("image-pair",n),old:new Ql("old",n),new:new Ql("new",n)}}function Ye(n){this._fragmentFiber=n,this._observers=this._eventListeners=null}Ye.prototype.addEventListener=function(n,e,t){var l=null,s=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Xg(u,n,e,t)===-1){var m=this,b=e;t!=null&&typeof t!="boolean"&&t.once===!0&&(b=function(E){m.removeEventListener(n,e,t),typeof e=="function"?e.call(this,E):e.handleEvent(E)}),l!==null&&(s=m.removeEventListener.bind(m,n,e,t),l.addEventListener("abort",s,{once:!0}),s=l.removeEventListener.bind(l,"abort",s)),l=La(t),u.push({type:n,listener:e,optionsOrUseCapture:t,attachedListener:b,cleanup:s}),k(this._fragmentFiber.child,!1,_1,n,b,l)}this._eventListeners=u}};function _1(n,e,t,l){return q(n).addEventListener(e,t,l),!1}Ye.prototype.removeEventListener=function(n,e,t){var l=this._eventListeners;if(l!==null&&(e=Xg(l,n,e,t),e!==-1)){var s=l[e];t=s.attachedListener;var u=s.cleanup;s=La(s.optionsOrUseCapture),k(this._fragmentFiber.child,!1,E1,n,t,s),l.splice(e,1),u!==null&&u()}};function E1(n,e,t,l){return q(n).removeEventListener(e,t,l),!1}function La(n){return n!=null&&typeof n!="boolean"&&(n.once===!0||n.signal instanceof AbortSignal)?{capture:n.capture,passive:n.passive}:n}function Qg(n){return n==null?"c=0":typeof n=="boolean"?"c="+(n?"1":"0"):"c="+(n.capture?"1":"0")}function Xg(n,e,t,l){if(n.length===0)return-1;l=Qg(l);for(var s=0;s<n.length;s++){var u=n[s];if(u.type===e&&u.listener===t&&Qg(u.optionsOrUseCapture)===l)return s}return-1}Ye.prototype.dispatchEvent=function(n){var e=_(this._fragmentFiber);if(e===null)return!0;e=q(e);var t=this._eventListeners;if(t!==null&&0<t.length||!n.bubbles){var l=e.nodeType===9?e.createComment(""):document.createTextNode("");if(t)for(var s=0;s<t.length;s++){var u=t[s];l.addEventListener(u.type,u.attachedListener,La(u.optionsOrUseCapture))}if(e.appendChild(l),n=l.dispatchEvent(n),t)for(s=0;s<t.length;s++)u=t[s],l.removeEventListener(u.type,u.attachedListener,La(u.optionsOrUseCapture));return e.removeChild(l),n}return e.dispatchEvent(n)},Ye.prototype.focus=function(n){k(this._fragmentFiber.child,!0,$g,n,void 0,void 0)};function $g(n,e){return n.tag===6?!1:(n=q(n),B1(n,e))}Ye.prototype.focusLast=function(n){var e=[];k(this._fragmentFiber.child,!0,Yo,e,void 0,void 0);for(var t=e.length-1;0<=t&&!$g(e[t],n);t--);};function Yo(n,e){return e.push(n),!1}Ye.prototype.blur=function(){var n=_(this._fragmentFiber);n!==null&&(n=q(n),n=Vi(n).activeElement,n!==null&&k(this._fragmentFiber.child,!1,N1,n,void 0,void 0))};function N1(n,e){return n.tag===6?!1:(n=q(n),n===e||n.contains(e)?(e.blur(),!0):!1)}Ye.prototype.observeUsing=function(n){this._observers===null&&(this._observers=new Set),this._observers.add(n),k(this._fragmentFiber.child,!1,S1,n,void 0,void 0)};function S1(n,e){return n.tag===6||(n=q(n),e.observe(n)),!1}Ye.prototype.unobserveUsing=function(n){var e=this._observers;if(e!==null&&e.has(n)){e.delete(n),k(this._fragmentFiber.child,!1,w1,n,void 0,void 0);for(var t=e=0;t<ct.length;t++){var l=ct[t];l.fragmentInstance===this&&l.observer===n?n.unobserve(l.instance):ct[e++]=l}ct.length=e}};function w1(n,e){return n.tag===6||(n=q(n),e.unobserve(n)),!1}var ct=[],Ko=!1;function x1(n,e,t){ct.push({fragmentInstance:n,observer:e,instance:t}),Ko||(Ko=!0,R1(function(){Ko=!1;var l=ct;ct=[];for(var s=0;s<l.length;s++){var u=l[s];u.observer.unobserve(u.instance)}}))}Ye.prototype.getClientRects=function(){var n=[];return k(this._fragmentFiber.child,!1,A1,n,void 0,void 0),n};function A1(n,e){if(n.tag===6){n=n.stateNode;var t=n.ownerDocument.createRange();t.selectNodeContents(n),e.push.apply(e,t.getClientRects())}else n=q(n),e.push.apply(e,n.getClientRects());return!1}Ye.prototype.getRootNode=function(n){var e=_(this._fragmentFiber);return e===null?this:q(e).getRootNode(n)},Ye.prototype.compareDocumentPosition=function(n){var e=_(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];k(this._fragmentFiber.child,!1,Yo,t,void 0,void 0);var l=q(e);if(t.length===0){if(t=l,S(this._fragmentFiber)){n:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break n}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(t=e)}e=this._fragmentFiber;var s=l=t.compareDocumentPosition(n);return t===n?s=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=B(e)[1],t===null?s=Node.DOCUMENT_POSITION_PRECEDING:(n=q(t).compareDocumentPosition(n),s=n===0||n&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=q(t[0]),s=q(t[t.length-1]);var u=S(this._fragmentFiber)?e.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=e.compareDocumentPosition(n),b=s.compareDocumentPosition(n),E=m&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=l&&u&&m&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,e=l&&e===n||u&&s===n||E||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&e===n||!u&&s===n?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||T1(e,this._fragmentFiber,t[0],t[t.length-1],n)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function T1(n,e,t,l,s){var u=wl(s);if(n&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!u)n:{for(;u!==null;){if(u.tag===7&&(u===e||u.alternate===e)){t=!0;break n}u=u.return}t=!1}return t}if(n&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=s.ownerDocument,s===u||s===u.documentElement||s===u.body;n:{for(u=e,e=_(e);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==e&&u.alternate!==e)){u=!0;break n}u=u.return}u=!1}return u}return n&Node.DOCUMENT_POSITION_PRECEDING?((e=!!u)&&!(e=u===t)&&(e=$(t,u,Q),e===null?e=!1:(k(e,!0,R,u,t),u=D,D=null,e=u!==null)),e):n&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!u)&&!(e=u===l)&&(e=$(l,u,Q),e===null?e=!1:(k(e,!0,Y,u,l),u=D,I=D=null,e=u!==null)),e):!1}function Wg(n,e){var t=n.ownerDocument.createRange();t.selectNodeContents(n),n=t.getBoundingClientRect(),window.scrollTo(window.scrollX+n.left,e?window.scrollY+n.top:window.scrollY+n.bottom-window.innerHeight)}Ye.prototype.scrollIntoView=function(n){if(typeof n=="object")throw Error(r(566));var e=[];k(this._fragmentFiber.child,!1,Yo,e,void 0,void 0);var t=n!==!1;if(e.length===0){var l=B(this._fragmentFiber);if(l=t?l[1]||l[0]||_(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){n=q(l),Wg(n,t);return}if(l=q(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(n);return}l.scrollIntoView(n)}}for(l=t?e.length-1:0;l!==(t?-1:e.length);){var s=e[l];s.tag===6?(s=q(s),Wg(s,t)):q(s).scrollIntoView(n),l+=t?-1:1}};function z1(n,e){return n=q(n),Zg(n,e),!1}function Zg(n,e){n.reactFragments==null&&(n.reactFragments=new Set),n.reactFragments.add(e)}function Jg(n,e){var t=e._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var s=t[l];n.addEventListener(s.type,s.attachedListener,La(s.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(u){for(var m=0,b=0;b<ct.length;b++){var E=ct[b];(E.fragmentInstance!==e||E.observer!==u||E.instance!==n)&&(ct[m++]=E)}ct.length=m,u.observe(n)}),Zg(n,e))}function O1(n,e){var t=e._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var s=t[l];n.removeEventListener(s.type,s.attachedListener,La(s.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(u){typeof u.rootMargin=="string"?x1(e,u,n):u.unobserve(n)}),n.reactFragments!=null&&n.reactFragments.delete(e))}function Vo(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Vo(t),As(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function C1(n,e,t,l){for(;n.nodeType===1;){var s=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(l){if(!n[ri])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(u=n.getAttribute("rel"),u==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(u!==s.rel||n.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||n.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||n.getAttribute("title")!==(s.title==null?null:s.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(u=n.getAttribute("src"),(u!==(s.src==null?null:s.src)||n.getAttribute("type")!==(s.type==null?null:s.type)||n.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&u&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var u=s.name==null?null:""+s.name;if(s.type==="hidden"&&n.getAttribute("name")===u)return n}else return n;if(n=Je(n.nextSibling),n===null)break}return null}function j1(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=Je(n.nextSibling),n===null))return null;return n}function Fg(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=Je(n.nextSibling),n===null))return null;return n}function Io(n){return n.data==="$?"||n.data==="$~"}function Qo(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function q1(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var l=function(){e(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),n._reactRetry=l}}function Je(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var Xo=null;function Pg(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return Je(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function np(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function B1(n,e){function t(){l=!0}if(n.ownerDocument.activeElement===n)return!0;var l=!1;try{n.ownerDocument.addEventListener("focus",t,!0),(n.focus||HTMLElement.prototype.focus).call(n,e)}finally{n.ownerDocument.removeEventListener("focus",t,!0)}return l}function R1(n){Ug(function(){Ug(function(e){return n(e)})})}function ep(n,e,t){switch(e=Vi(t),n){case"html":if(n=e.documentElement,!n)throw Error(r(452));return n;case"head":if(n=e.head,!n)throw Error(r(453));return n;case"body":if(n=e.body,!n)throw Error(r(454));return n;default:throw Error(r(451))}}function tp(n,e,t){for(var l in t){var s=t[l];t.hasOwnProperty(l)&&s!=null&&jn(n,e,l,null,o1,s)}t.dangerouslySetInnerHTML!=null&&(n.textContent=""),n.onclick===ht&&(n.onclick=null),As(n)}function $o(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);As(n)}var Fe=new Map,lp=new Set;function Ii(n){if(typeof n.getRootNode=="function"){var e=n.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return n.nodeType===9?n:n.ownerDocument}var Ut=sn.d;sn.d={f:M1,r:L1,D:D1,C:G1,L:U1,m:H1,X:K1,S:Y1,M:V1};function M1(){var n=Ut.f(),e=Oc();return n||e}function L1(n){var e=ta(n);e!==null&&e.tag===5&&e.type==="form"?id(e):Ut.r(n)}var Da=typeof document>"u"?null:document;function ap(n,e,t){var l=Da;if(l&&typeof e=="string"&&e){var s=Ve(e);s='link[rel="'+n+'"][href="'+s+'"]',typeof t=="string"&&(s+='[crossorigin="'+t+'"]'),lp.has(s)||(lp.add(s),n={rel:n,crossOrigin:t,href:e},l.querySelector(s)===null&&(e=l.createElement("link"),ge(e,"link",n),le(e),l.head.appendChild(e)))}}function D1(n){Ut.D(n),ap("dns-prefetch",n,null)}function G1(n,e){Ut.C(n,e),ap("preconnect",n,e)}function U1(n,e,t){Ut.L(n,e,t);var l=Da;if(l&&n&&e){var s='link[rel="preload"][as="'+Ve(e)+'"]';e==="image"&&t&&t.imageSrcSet?(s+='[imagesrcset="'+Ve(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(s+='[imagesizes="'+Ve(t.imageSizes)+'"]')):s+='[href="'+Ve(n)+'"]';var u=s;switch(e){case"style":u=Ga(n);break;case"script":u=Ua(n)}if(!(Fe.has(u)||(n=G({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),Fe.set(u,n),l.querySelector(s)!==null||e==="style"&&l.querySelector(Qi(u))||e==="script"&&l.querySelector(Xi(u))))){var m=l.createElement("link");ge(m,"link",n),e==="style"&&(m[xs]=!0,m.onload=m.onerror=function(){yh(m)}),le(m),l.head.appendChild(m)}}}function H1(n,e){Ut.m(n,e);var t=Da;if(t&&n){var l=e&&typeof e.as=="string"?e.as:"script",s='link[rel="modulepreload"][as="'+Ve(l)+'"][href="'+Ve(n)+'"]',u=s;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ua(n)}if(!Fe.has(u)&&(n=G({rel:"modulepreload",href:n},e),Fe.set(u,n),t.querySelector(s)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Xi(u)))return}l=t.createElement("link"),ge(l,"link",n),le(l),t.head.appendChild(l)}}}function Y1(n,e,t){Ut.S(n,e,t);var l=Da;if(l&&n){var s=la(l).hoistableStyles,u=Ga(n);e=e||"default";var m=s.get(u);if(!m){var b={loading:0,preload:null};if(m=l.querySelector(Qi(u)))b.loading=5;else{n=G({rel:"stylesheet",href:n,"data-precedence":e},t),(t=Fe.get(u))&&Wo(n,t);var E=m=l.createElement("link");le(E),ge(E,"link",n),E._p=new Promise(function(z,j){E.onload=z,E.onerror=j}),E.addEventListener("load",function(){b.loading|=1}),E.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Lc(m,e,l)}m={type:"stylesheet",instance:m,count:1,state:b},s.set(u,m)}}}function K1(n,e){Ut.X(n,e);var t=Da;if(t&&n){var l=la(t).hoistableScripts,s=Ua(n),u=l.get(s);u||(u=t.querySelector(Xi(s)),u||(n=G({src:n,async:!0},e),(e=Fe.get(s))&&Zo(n,e),u=t.createElement("script"),le(u),ge(u,"link",n),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(s,u))}}function V1(n,e){Ut.M(n,e);var t=Da;if(t&&n){var l=la(t).hoistableScripts,s=Ua(n),u=l.get(s);u||(u=t.querySelector(Xi(s)),u||(n=G({src:n,async:!0,type:"module"},e),(e=Fe.get(s))&&Zo(n,e),u=t.createElement("script"),le(u),ge(u,"link",n),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(s,u))}}function ip(n,e,t,l){var s=(s=Qt.current)?Ii(s):null;if(!s)throw Error(r(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ga(t.href),e=la(s).hoistableStyles,l=e.get(t),l||(l={type:"style",instance:null,count:0,state:null},e.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=Ga(t.href);var u=la(s).hoistableStyles,m=u.get(n);if(m||(s=s.ownerDocument||s,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(n,m),(u=s.querySelector(Qi(n)))?u._p||(m.instance=u,m.state.loading=5):(u=Fe.get(n),u||(u={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Fe.set(n,u)),I1(s,n,u,m.state))),e&&l===null)throw Error(r(528,""));return m}if(e&&l!==null)throw Error(r(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(t=Ua(t),e=la(s).hoistableScripts,l=e.get(t),l||(l={type:"script",instance:null,count:0,state:null},e.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,n))}}function Ga(n){return'href="'+Ve(n)+'"'}function Qi(n){return'link[rel="stylesheet"]['+n+"]"}function sp(n){return G({},n,{"data-precedence":n.precedence,precedence:null})}function I1(n,e,t,l){if(e=n.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[xs]!==!0){l.loading=1;return}}else e=n.createElement("link"),e[xs]=!0,e.onload=e.onerror=yh.bind(null,e),ge(e,"link",t),le(e),n.head.appendChild(e);l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2})}function Ua(n){return'[src="'+Ve(n)+'"]'}function Xi(n){return"script[async]"+n}function cp(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var l=n.querySelector('style[data-href~="'+Ve(t.href)+'"]');if(l)return e.instance=l,le(l),l;var s=G({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(n.ownerDocument||n).createElement("style"),le(l),ge(l,"style",s),Lc(l,t.precedence,n),e.instance=l;case"stylesheet":s=Ga(t.href);var u=n.querySelector(Qi(s));if(u)return e.state.loading|=4,e.instance=u,le(u),u;l=sp(t),(s=Fe.get(s))&&Wo(l,s),u=(n.ownerDocument||n).createElement("link"),le(u);var m=u;return m._p=new Promise(function(b,E){m.onload=b,m.onerror=E}),ge(u,"link",l),e.state.loading|=4,Lc(u,t.precedence,n),e.instance=u;case"script":return u=Ua(t.src),(s=n.querySelector(Xi(u)))?(e.instance=s,le(s),s):(l=t,(s=Fe.get(u))&&(l=G({},t),Zo(l,s)),n=n.ownerDocument||n,s=n.createElement("script"),le(s),ge(s,"link",l),n.head.appendChild(s),e.instance=s);case"void":return null;default:throw Error(r(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Lc(l,t.precedence,n));return e.instance}function Lc(n,e,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=l.length?l[l.length-1]:null,u=s,m=0;m<l.length;m++){var b=l[m];if(b.dataset.precedence===e)u=b;else if(u!==s)break}u?u.parentNode.insertBefore(n,u.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function Wo(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function Zo(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var Dc=null;function rp(n,e,t){if(Dc===null){var l=new Map,s=Dc=new Map;s.set(t,l)}else s=Dc,l=s.get(t),l||(l=new Map,s.set(t,l));if(l.has(n))return l;for(l.set(n,null),t=t.getElementsByTagName(n),s=0;s<t.length;s++){var u=t[s];if(!(u[ri]||u[oe]||n==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var m=u.getAttribute(e)||"";m=n+m;var b=l.get(m);b?b.push(u):l.set(m,[u])}}return l}function Jo(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function Q1(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return n=e.disabled,typeof e.precedence=="string"&&n==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function up(n,e){return n==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function op(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function fp(n){return(n.width||100)*(n.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function hp(n,e){typeof e.decode=="function"&&(n.imgCount++,e.complete||(n.imgBytes+=fp(e),n.suspenseyImages.push(e)),n=W1.bind(n),e.decode().then(n,n))}function X1(n,e,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var s=Ga(l.href),u=e.querySelector(Qi(s));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=$i.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=u,le(u);return}u=e.ownerDocument||e,l=sp(l),(s=Fe.get(s))&&Wo(l,s),u=u.createElement("link"),le(u);var m=u;m._p=new Promise(function(b,E){m.onload=b,m.onerror=E}),ge(u,"link",l),t.instance=u}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=$i.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var Gc=0;function $1(n,e){return n.stylesheets&&n.count===0&&Hc(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var l=setTimeout(function(){if(n.stylesheets&&Hc(n,n.stylesheets),n.unsuspend){var u=n.unsuspend;n.unsuspend=null,u()}},6e4+e);0<n.imgBytes&&Gc===0&&(Gc=62500*h1());var s=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&Hc(n,n.stylesheets),n.unsuspend)){var u=n.unsuspend;n.unsuspend=null,u()}},(n.imgBytes>Gc?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(l),clearTimeout(s)}}:null}function mp(n){if(n.count===0&&(n.imgCount===0||!n.waitingForImages)){if(n.stylesheets)Hc(n,n.stylesheets);else if(n.unsuspend){var e=n.unsuspend;n.unsuspend=null,e()}}}function $i(){this.count--,mp(this)}function W1(){this.imgCount--,mp(this)}var Uc=null;function Hc(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,Uc=new Map,e.forEach(Z1,n),Uc=null,$i.call(n))}function Z1(n,e){if(!(e.state.loading&4)){var t=Uc.get(n);if(t)var l=t.get(null);else{t=new Map,Uc.set(n,t);for(var s=n.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<s.length;u++){var m=s[u];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(t.set(m.dataset.precedence,m),l=m)}l&&t.set(null,l)}s=e.instance,m=s.getAttribute("data-precedence"),u=t.get(m)||l,u===l&&t.set(null,s),t.set(m,s),this.count++,l=$i.bind(this),s.addEventListener("load",l),s.addEventListener("error",l),u?u.parentNode.insertBefore(s,u.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(s,n.firstChild)),e.state.loading|=4}}var Ha={$$typeof:ne,Provider:null,Consumer:null,_currentValue:wt,_currentValue2:wt,_threadCount:0};function J1(n,e,t,l,s,u,m,b,E){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Or(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Or(0),this.hiddenUpdates=Or(null),this.identifierPrefix=l,this.onUncaughtError=s,this.onCaughtError=u,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=E,this.transitionTypes=null,this.incompleteTransitions=new Map}function dp(n,e,t,l,s,u,m,b,E,z,j,L){return n=new J1(n,e,t,m,E,z,j,L,b),e=1,u===!0&&(e|=24),u=Ae(3,null,null,e),n.current=u,u.stateNode=n,e=fu(),e.refCount++,n.pooledCache=e,e.refCount++,u.memoizedState={element:l,isDehydrated:t,cache:e},gu(u),n}function gp(n){return n?(n=ma,n):ma}function pp(n,e,t,l,s,u){s=gp(s),l.context===null?l.context=s:l.pendingContext=s,l=ll(e),l.payload={element:t},u=u===void 0?null:u,u!==null&&(l.callback=u),t=al(n,l,e),t!==null&&(Ce(t,n,e),wi(t,n,e))}function yp(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Fo(n,e){yp(n,e),(n=n.alternate)&&yp(n,e)}function bp(n){if(n.tag===13||n.tag===31){var e=zl(n,67108864);e!==null&&Ce(e,n,67108864),Fo(n,67108864)}}function vp(n){if(n.tag===13||n.tag===31){var e=He();e=Cr(e);var t=zl(n,e);t!==null&&Ce(t,n,e),Fo(n,e)}}var Ya=!0;function F1(n,e,t,l){var s=Z.T;Z.T=null;var u=sn.p;try{sn.p=2,Po(n,e,t,l)}finally{sn.p=u,Z.T=s}}function P1(n,e,t,l){var s=Z.T;Z.T=null;var u=sn.p;try{sn.p=8,Po(n,e,t,l)}finally{sn.p=u,Z.T=s}}function Po(n,e,t,l){if(Ya){var s=nf(l);if(s===null)Bo(n,e,l,Yc,t),_p(n,l);else if(ev(s,n,e,t,l))l.stopPropagation();else if(_p(n,l),e&4&&-1<nv.indexOf(n)){for(;s!==null;){var u=ta(s);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var m=Sl(u.pendingLanes);if(m!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;m;){var E=1<<31-Be(m);b.entanglements[1]|=E,m&=~E}Et(u),(xn&6)===0&&(Ac=je()+500,Hi(0))}}break;case 31:case 13:b=zl(u,2),b!==null&&Ce(b,u,2),Oc(),Fo(u,2)}if(u=nf(l),u===null&&Bo(n,e,l,Yc,t),u===s)break;s=u}s!==null&&l.stopPropagation()}else Bo(n,e,l,null,t)}}function nf(n){return n=Dr(n),ef(n)}var Yc=null;function ef(n){if(Yc=null,n=wl(n),n!==null){var e=f(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=h(e),n!==null)return n;n=null}else if(t===31){if(n=d(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return Yc=n,null}function kp(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(hb()){case ih:return 2;case sh:return 8;case _s:case mb:return 32;case ch:return 268435456;default:return 32}default:return 32}}var tf=!1,pl=null,yl=null,bl=null,Wi=new Map,Zi=new Map,vl=[],nv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function _p(n,e){switch(n){case"focusin":case"focusout":pl=null;break;case"dragenter":case"dragleave":yl=null;break;case"mouseover":case"mouseout":bl=null;break;case"pointerover":case"pointerout":Wi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zi.delete(e.pointerId)}}function Ji(n,e,t,l,s,u){return n===null||n.nativeEvent!==u?(n={blockedOn:e,domEventName:t,eventSystemFlags:l,nativeEvent:u,targetContainers:[s]},e!==null&&(e=ta(e),e!==null&&bp(e)),n):(n.eventSystemFlags|=l,e=n.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),n)}function ev(n,e,t,l,s){switch(e){case"focusin":return pl=Ji(pl,n,e,t,l,s),!0;case"dragenter":return yl=Ji(yl,n,e,t,l,s),!0;case"mouseover":return bl=Ji(bl,n,e,t,l,s),!0;case"pointerover":var u=s.pointerId;return Wi.set(u,Ji(Wi.get(u)||null,n,e,t,l,s)),!0;case"gotpointercapture":return u=s.pointerId,Zi.set(u,Ji(Zi.get(u)||null,n,e,t,l,s)),!0}return!1}function Ep(n){var e=wl(n.target);if(e!==null){var t=f(e);if(t!==null){if(e=t.tag,e===13){if(e=h(t),e!==null){n.blockedOn=e,dh(n.priority,function(){vp(t)});return}}else if(e===31){if(e=d(t),e!==null){n.blockedOn=e,dh(n.priority,function(){vp(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Kc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=nf(n.nativeEvent);if(t===null){t=n.nativeEvent;var l=new t.constructor(t.type,t);Lr=l,t.target.dispatchEvent(l),Lr=null}else return e=ta(t),e!==null&&bp(e),n.blockedOn=t,!1;e.shift()}return!0}function Np(n,e,t){Kc(n)&&t.delete(e)}function tv(){tf=!1,pl!==null&&Kc(pl)&&(pl=null),yl!==null&&Kc(yl)&&(yl=null),bl!==null&&Kc(bl)&&(bl=null),Wi.forEach(Np),Zi.forEach(Np)}function Vc(n,e){n.blockedOn===e&&(n.blockedOn=null,tf||(tf=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,tv)))}var Ic=null;function Sp(n){Ic!==n&&(Ic=n,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){Ic===n&&(Ic=null);for(var e=0;e<n.length;e+=3){var t=n[e],l=n[e+1],s=n[e+2];if(typeof l!="function"){if(ef(l||t)===null)continue;break}var u=ta(t);u!==null&&(n.splice(e,3),e-=3,Mu(u,{pending:!0,data:s,method:t.method,action:l},l,s))}}))}function Ka(n){function e(E){return Vc(E,n)}pl!==null&&Vc(pl,n),yl!==null&&Vc(yl,n),bl!==null&&Vc(bl,n),Wi.forEach(e),Zi.forEach(e);for(var t=0;t<vl.length;t++){var l=vl[t];l.blockedOn===n&&(l.blockedOn=null)}for(;0<vl.length&&(t=vl[0],t.blockedOn===null);)Ep(t),t.blockedOn===null&&vl.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var s=t[l],u=t[l+1],m=s[xe]||null;if(typeof u=="function")m||Sp(t);else if(m){var b=null;if(u&&u.hasAttribute("formAction")){if(s=u,m=u[xe]||null)b=m.formAction;else if(ef(s)!==null)continue}else b=m.action;typeof b=="function"?t[l+1]=b:(t.splice(l,3),l-=3),Sp(t)}}}function wp(){function n(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(m){return s=m})},focusReset:"manual",scroll:"manual"})}function e(){s!==null&&(s(),s=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,s=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),s!==null&&(s(),s=null)}}}function lf(n){this._internalRoot=n}Qc.prototype.render=lf.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(r(409));var t=e.current,l=He();pp(t,l,n,e,null,null)},Qc.prototype.unmount=lf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;pp(n.current,2,null,n,null,null),Oc(),e[ea]=null}};function Qc(n){this._internalRoot=n}Qc.prototype.unstable_scheduleHydration=function(n){if(n){var e=mh();n={blockedOn:null,target:n,priority:e};for(var t=0;t<vl.length&&e!==0&&e<vl[t].priority;t++);vl.splice(t,0,n),t===0&&Ep(n)}};var xp=a.version;if(xp!=="19.3.1")throw Error(r(527,xp,"19.3.1"));sn.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(r(188)):(n=Object.keys(n).join(","),Error(r(268,n)));return n=g(e),n=n!==null?v(n):null,n=n===null?null:n.stateNode,n};var lv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Z,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xc.isDisabled&&Xc.supportsFiber)try{ii=Xc.inject(lv),qe=Xc}catch{}}return Pi.createRoot=function(n,e){if(!o(n))throw Error(r(299));var t=!1,l="",s=gd,u=pd,m=yd;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(s=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(m=e.onRecoverableError)),e=dp(n,1,!1,null,null,t,l,null,s,u,m,wp),n[ea]=e.current,qo(n),new lf(e)},Pi.hydrateRoot=function(n,e,t){if(!o(n))throw Error(r(299));var l=!1,s="",u=gd,m=pd,b=yd,E=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(m=t.onCaughtError),t.onRecoverableError!==void 0&&(b=t.onRecoverableError),t.formState!==void 0&&(E=t.formState)),e=dp(n,1,!0,e,t??null,l,s,E,u,m,b,wp),e.context=gp(null),t=e.current,l=He(),l=Cr(l),s=ll(l),s.callback=null,al(t,s,l),t=l,e.current.lanes=t,ci(e,t),Et(e),n[ea]=e.current,qo(n),new Qc(e)},Pi.version="19.3.1",Pi}var Mp;function gv(){if(Mp)return cf.exports;Mp=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(a){console.error(a)}}return c(),cf.exports=dv(),cf.exports}var pv=gv();const yv=ay(pv),bv=`---
id: aino
title: 爱诺
subtitle: 哐啷叮当 · 蛋卷工坊的天才机械发明家少女
englishName: Aino
category: characters
region: 挪德卡莱
era: 现世
status: 活跃（挪德卡莱「叮铃哐啷蛋卷工坊」店主与发明家）
aliases:
  - 哐啷叮当
  - 蛋卷工坊小天才
tags:
  - 挪德卡莱
  - 机械发明
  - 叮铃哐啷蛋卷工坊
  - 家人羁绊
featured: false
summary: 活跃于挪德卡莱那夏镇「叮铃哐啷蛋卷工坊」的天才机械发明家少女，年纪虽小却能用随处拾来的废旧零件拼装出震惊各国学者的精妙机关。孤苦无依长大的她亲手唤醒并组装了家用机器人伊涅芙，将一屋子叮当作响的机械造物视作最珍贵的家人，也用温暖与善意点亮了冷峻的北境边陲。
quote:
  text: 废铜烂铁才不是垃圾呢！只要用心听听它们的声音，它们都能变成很棒的家人！
  source: 爱诺 · 角色语录
infobox:
  身份: 「叮铃哐啷蛋卷工坊」工坊主 / 天才机械发明家
  归属: "叮铃哐啷蛋卷工坊（[[挪德卡莱]]·那夏镇）"
  神之眼: "水（见[[神之眼]]）"
  代表造物: "[[伊涅芙]]、各色发条与月矩力家用机械"
  关键羁绊: "[[伊涅芙]]（挚爱家人）、[[雅珂达]]、[[菈乌玛]]、[[旅行者]]"
  初登场: 空月之歌·第一幕《雪浪与苍林之舞》（此前于序奏《归途》中被核心提及）
quests:
  - name: 空月之歌·序奏《归途》
    type: 魔神任务
    role: 关键精神纽带（伊涅芙坚守自我的力量源泉）
  - name: 空月之歌·主线篇章
    type: 魔神任务
    role: 关键盟友（提供机械技术支持与那夏镇情报）
references:
  - label: 中文原神Wiki - 爱诺
    url: https://wiki.biligame.com/ys/爱诺
  - label: Genshin Impact Wiki - Aino
    url: https://genshin-impact.fandom.com/wiki/Aino
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 废品堆里诞生的北境天才

在鱼龙混杂、秩序松散的[[挪德卡莱]]港口枢纽那夏镇，有一座整日传出叮当作响的敲打声、同时飘散着香甜蛋卷气味的奇特小屋——**「叮铃哐啷蛋卷工坊」**。这座工坊的主人爱诺，外表看来只是一位嗜甜如命、满脑子奇思妙想的小女孩，却拥有连枫丹科学院与愚人众工程部都啧啧称奇的惊世机械天赋。

爱诺自幼失去双亲，在寒冷动荡的挪德卡莱孤苦无依地长大。寂寞的童年里，唯有冰冷的齿轮、弹簧与废弃零件始终安静地陪伴在她身旁。凭借近乎直觉的天才构造能力，她将人们丢弃的废料一一赋予新生，让空荡荡的工坊变成了充满欢声笑语的机械乐园。

## 唤醒伊涅芙与「家人」的奇迹

爱诺一生中最耀眼的杰作，莫过于从一块流落北方的神秘古老核心中亲手拼装并唤醒的机器人——**[[伊涅芙]]**。爱诺从未将伊涅芙当成冰冷的仆从或工具，而是为她织补外壳、分享最爱的香脆蛋卷，将她视作血脉相连的姐姐与挚爱家人。

正是爱诺这份毫无杂质的温暖爱意，成为了支撑[[伊涅芙]]在纳塔秘源遗迹中战胜远古龙领主暴虐残魂、斩断千年诅咒并诞生「月之轮」的根本力量。而在日常生活中，反倒是严谨认真的[[伊涅芙]]每天像老妈子一样监督爱诺按时吃饭、控制糖分、整理堆成山的零件图纸，两人的互动成为了挪德卡莱最治愈的风景。

## 以善意照亮风暴漩涡

尽管那夏镇充斥着走私客、赏金猎人、[[愚人众]]特工与深渊阴霾，爱诺却始终保有着孩童般的赤诚与惊人的行动力。在《空月之歌》主线危机中，无论是解析复杂的月矩力装置、修补关键装备，还是为陷入困境的[[旅行者]]与同伴提供庇护所与热腾腾的蛋卷，爱诺总能用她那双沾满机油的小手创造出意想不到的奇迹。

> [!LORE]
> 对爱诺而言，机械的终极意义既不是冰冷的战争兵器，也不是牟取暴利的商品，而是「让孤单的人不再孤单，让在乎的人都能平安回家」。
`,vv=`---
id: albedo
title: 阿贝多
subtitle: 西风骑士团首席炼金术士 · 莱茵多特的杰作「白垩之子」
englishName: Albedo
category: characters
region: 蒙德
era: 现世（诞生于坎瑞亚灾变之后）
status: 活跃（西风骑士团首席炼金术士、调查小队队长）
aliases:
  - 白垩之子
  - 白垩王子
  - 白垩老师
tags:
  - 蒙德
  - 西风骑士团
  - 炼金术
  - 坎瑞亚
  - 莱茵多特
  - 魔女会
summary: 西风骑士团首席炼金术士兼调查小队队长，天才画家与学者。真实身份是「黄金」[[莱茵多特]]以[[坎瑞亚]]失传秘术「黑土之术」创造的人造人（「白垩」阶段的成功造物）。常年驻守龙脊雪山探寻世界本源与生命真谛，既是[[可莉]]温柔的兄长，也是守护蒙德、促成[[杜林]]重生的关键人物。
quote:
  text: 所谓真相，往往需要剥开层层表象才能触及。如果有一天我失去控制、毁灭蒙德……我可以期待你来阻止我吗？
  source: 阿贝多 · 《白垩与黑龙》
infobox:
  身份: 西风骑士团首席炼金术士 / 「黑土之术」造物（人造人）
  所属势力: 西风骑士团
  神之眼: "岩（见[[神之眼]]）"
  创造者: "「黄金」[[莱茵多特]]（[[坎瑞亚]]五大罪人之一、[[魔女会]]元老「R」）"
  关键羁绊: "[[莱茵多特]]、[[艾莉丝]]、[[可莉]]、[[砂糖]]、[[杜林]]、[[旅行者]]"
  初登场: 白垩之章·第一幕《旅行者观察报告》
quests:
  - name: 白垩之章·第一幕《旅行者观察报告》
    type: 传说任务
    role: 主角
  - name: 白垩与黑龙 / 皑尘与雪影
    type: 活动剧情
    role: 核心主角（雪山身世与替身危机）
  - name: 间章·第四幕《悖理》
    type: 魔神任务
    role: 核心主角（蒙德审判风波与杜林新生）
references:
  - label: 中文原神Wiki - 阿贝多
    url: https://wiki.biligame.com/ys/%E9%98%BF%E8%B4%9D%E5%A4%9A
  - label: Genshin Impact Wiki - Albedo
    url: https://genshin-impact.fandom.com/wiki/Albedo
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「白垩之子」与黑土炼金术

阿贝多并非自然诞生于母胎的人类。他是[[坎瑞亚]]五大罪人之一、[[魔女会]]代号「R」的大炼金术士「黄金」[[莱茵多特]]，以古老的**「黑土之术」**创造出的人造人杰作。在他白皙的颈部正中，留有一道极易被忽视的金色菱形星印——那是炼金术在胚胎成型时留下的吹气口与完美造物的印记。

在炼金术的四个阶段「黑土、白垩、赤成、黄金」中，阿贝多对应着纯净、无垢、承载一切可能性的**「白垩」**。早年他曾跟随师父莱茵多特游历提瓦特各大古老秘境，直至师父在某座地牢中寻得「纳贝里士之心」后不辞而别，只留下一封推荐信与最后一道课题——**「向我展示世界的真相与意义」**。

遵照师父的指引，阿贝多来到蒙德投奔师父的挚友[[艾莉丝]]。在艾莉丝的举荐下，他加入西风骑士团担任首席炼金术士，也由此肩负起照顾艾莉丝之女[[可莉]]的兄长之责。

## 龙脊雪山的影子与「实验失败品」

尽管拥有天才般的智慧与冷静优雅的举止，阿贝多内心始终潜藏着一份关于「造物与失控」的深沉警觉。他深知自己与陨落于龙脊雪山的漆黑魔龙[[杜林]]同出一源——皆为[[莱茵多特]]之造物。在《白垩与黑龙》尾声，面对不受提瓦特法则束缚的[[旅行者]]，阿贝多甚至郑重托付：「若有一天我失去控制、危及蒙德，请务必亲手阻止我。」

这份对自身存在本质的追问，在《皑尘与雪影》中化作了直面生死的考验。原来在阿贝多诞生之前，莱茵多特曾创造过另一名「不完美的原型人造人（二号）」，将其弃置于魔龙[[杜林]]腹中。借由杜林残余的深渊生命力苏醒后，这名失败的「兄长」潜伏于雪山，不仅嫉妒阿贝多在人类社会中拥有名字、同伴与羁绊，还借用巨型骗骗花伪装成「没有颈部星印的假阿贝多」，企图取而代之。最终在[[旅行者]]、[[安柏]]、[[优菈]]与[[班尼特]]的协助下，阿贝多挫败了替身阴谋，也更加珍视自己在蒙德拥有的一切人间羁绊。

> [!LORE]
> 在[[莱茵多特]]留下的人造谱系中，阿贝多不仅有着雪山上的「失败原型」与魔龙[[杜林]]作为同源「兄弟」，还在不断观察人类情感与绘画创作的过程中，悄然超越了冰冷的炼金公式，真正成为了「蒙德的一员」。

## 《悖理》审判与赋予杜林新生

在蒙德魔神任务间章《悖理》中，阿贝多一度因涉嫌杀害与替换骑士而站上公开审判席，令整座蒙德城陷入震动。然而这实则是他与代理团长[[琴]]、[[凯亚]]、[[温迪]]、[[塔利雅]]以及[[魔女会]]暗中布局的一场反制行动——目的是引出并彻底清剿潜伏在蒙德、利用龙脊雪山魔龙残骸与炼金伪造技术渗透城防的幕后威胁。

危局平息之后，阿贝多更完成了一项堪称奇迹的炼金壮举：他以龙脊雪山魔龙[[杜林]]残存的心脏与力量为基石，融合了诞生于童话世界「希穆兰卡」的小杜林纯净灵魂与[[流浪者]]等人赋予的美好祝愿，亲手为[[杜林]]重塑了人形躯体。这一刻，阿贝多不仅回应了师父「探寻世界意义」的古老课题，也以创造者与兄长的身份，替曾经充满悲剧色彩的黑土造物谱写了温暖的新章。
`,kv=`---
id: alhaitham
title: 艾尔海森
subtitle: 须弥教令院书记官 · 极致理性的净善宫破局大脑
englishName: Alhaitham
category: characters
region: 须弥
era: 现世
status: 现世活跃（任须弥教令院书记官，曾短暂代理大贤者）
aliases:
  - 诲韬诤言
  - 书记官大人
  - 代理大贤者（曾任）
tags:
  - 须弥
  - 教令院
  - 知论派
  - 理性主义
featured: false
summary: 须弥教令院现任书记官，曾于动荡期暂代大贤者之职。知论派出身的极致理性主义者，口口声声只想当个清闲的「普通文职人员」，实则是策划净善宫营救纳西妲的核心大脑；与感性理想主义者卡维同住一屋，针锋相对却互为镜像。
quote:
  text: 我只是一个普通的文职人员，一切行动都只是为了维护令我舒适的理性秩序。
  source: 艾尔海森 · 须弥主线与天隼之章
infobox:
  身份: 须弥教令院书记官 / 前代理大贤者
  所属学派: 须弥教令院 · 知论派
  核心理念: 极致理性、个体独立思考、反乌托邦集体意识
  神之眼: "草（见[[神之眼]]）"
  关键羁绊: "[[卡维]]（室友兼观念镜像）、[[赛诺]]、[[纳西妲]]、[[迪希雅]]、[[旅行者]]"
  初登场: 第三章·第一幕《穿越烟帷与暗林》
quests:
  - name: 第三章·第一至五幕《穿越烟帷与暗林》至《虚空鼓动，劫火高扬》
    type: 魔神任务
    role: 核心主角与总策划（以身入局欺瞒大贤者，主导营救纳西妲）
  - name: 天隼之章·第一幕《乌合的虚像》
    type: 传说任务
    role: 主角（挫败学者西拉杰构建「集体蜂巢意识」的实验，捍卫个体理性）
references:
  - label: 中文原神Wiki - 艾尔海森
    url: https://wiki.biligame.com/ys/%E8%89%BE%E5%B0%94%E6%B5%B7%E6%A3%AE
  - label: Genshin Impact Wiki - Alhaitham
    url: https://genshin-impact.fandom.com/wiki/Alhaitham
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「普通文职人员」的极致理性

艾尔海森是须弥教令院的现任「书记官」，毕业于知论派，通晓多门古老语言与哲学逻辑。他自幼由睿智豁达的祖母抚养长大，养成了极度冷静、客观、不受情感与虚荣左右的思维方式。

尽管拥有足以令贤者们忌惮的顶尖头脑与绝佳身手，艾尔海森却对权位毫无野心。他最理想的生活，就是拿着丰厚薪水、做着清闲的书记官文书工作，下班后戴上能屏蔽外界杂音的隔音耳机，安静地读几本晦涩古籍。正因如此，哪怕在须弥政局剧变后被推举为「代理大贤者」，他心里盘算的头等大事依然是如何尽快把教令院事务理顺、早日辞去麻烦的代理职位。

## 净善宫营救战的幕后大脑

艾尔海森绝非冷漠袖手之人——当大贤者阿扎尔与[[愚人众]]「博士」暗中推进「正机之神」造神计划、试图彻底颠覆须弥理性秩序时，他毅然决定出手拨乱反正。

在魔神任务第三章中，艾尔海森展现出了堪称神鬼莫测的布局能力：
- 他先在奥摩斯港借[[多莉]]之手追查「神明罐装知识」流向，于阿如村直面[[赛诺]]的怀疑并迅速整合了[[旅行者]]、[[迪希雅]]、[[妮露]]与沙漠镀金旅团的各方力量；
- 最惊艳的一步，是他**故意以身入局「背叛」同伴**，在教令院大殿当着大贤者阿扎尔的面用提前掉包的虚假罐装知识上演「发疯」戏码，不仅借此将[[纳西妲]]的意识秘密接通大贤者的[[虚空终端]]，更把整座教令院的防御布局玩弄于股掌之间，一举促成了净善宫的成功解放。

## 捍卫独立个体与「镜像室友」

在传说任务《乌合的虚像》中，面对昔日因落选书记官而心怀怨恨、企图借助罐装知识打造「消除一切个体差异与焦虑的集体蜂巢意识」的学者西拉杰，艾尔海森冷峻地拆穿了这场乌托邦骗局的荒谬本质——**放弃独立思考而换取的虚假和谐，只会让人类沦为平庸盲从的傀儡。** 唯有保持清醒、独立且多元的自我，才是智慧真正的基石。

而在日常生活中，艾尔海森最具烟火气的一面，尽数展现在他与室友[[卡维]]的相处之中。两人早年曾是无话不谈的学术搭档，后因「极致理性利己」与「感性理想利他」的理念冲突而分道扬镳；多年后，破产背债的卡维流落街头，嘴上毫不留情的艾尔海森却默默收留了他。两人在同一屋檐下几乎天天唇枪舌剑、互怼不断，却又在最深层处构成了彼此不可或缺的「理性与感性之镜」。
`,_v=`---
id: aloy
title: 埃洛伊
subtitle: 异界的救世主 · 穿越星海的诺拉族机械猎手
englishName: Aloy
category: characters
region: 提瓦特全域
era: 现世（异界降临）
status: 活跃（于提瓦特大陆游历的异世界旅人）
aliases:
  - 异界的救世主
  - 诺拉族的放逐者与追寻者
  - 机械猎手
tags:
  - 提瓦特全域
  - 异界旅人
  - 特别联动
  - 猎手
featured: false
summary: 来自异世界《地平线》的诺拉族猎手与「救世主」。她原本在充满机械巨兽的末日后大地中寻找身世之谜并拯救了世界，却在探索一座古老实验室的奇异传送门时跨越星海降临提瓦特大陆，以无畏猎手的目光重新审视并守护这片充满元素魔法的全新世界。
quote:
  text: 无论换了哪片天空，只要还有需要狩猎的威胁与等待守护的人，我的弓弦就不会松懈。
  source: 埃洛伊 · 角色语录
infobox:
  身份: 异世界诺拉族猎手 / 「救世主」
  出身: 异世界（《地平线：零之曙光》世界观）
  归属: 自由旅人（曾活跃于蒙德与提瓦特各地）
  神之眼: "冰（降临提瓦特后获得，见[[神之眼]]）"
  随身器具: 焦点（Focus · 异世界远古增强现实探测仪）
  关键羁绊: 罗斯特（养父，原世界）、[[旅行者]]、[[安柏]]（蒙德巡林交流）
  初登场: 2.1版本特别联动登场
quests:
  - name: 特别联动《异界的救世主》
    type: 特别联动背景
    role: 主角（穿越传送门降临提瓦特并开启探索之旅）
references:
  - label: 中文原神Wiki - 埃洛伊
    url: https://wiki.biligame.com/ys/埃洛伊
  - label: Genshin Impact Wiki - Aloy
    url: https://genshin-impact.fandom.com/wiki/Aloy
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 从「放逐者」到「救世主」的异界传奇

在踏足提瓦特大陆之前，埃洛伊早已在自己的故乡世界书写了一段荡气回肠的史诗。生于被巨大机械兽统治的远古未来废土，她自幼被蒙昧的诺拉部族视为「没有母亲的放逐者」，由慈爱严厉的养父**罗斯特**在荒野中一手抚养长大，习得了出神入化的追踪、潜行与弓箭狩猎技艺。

凭借一枚自幼拾得的古代探测器「焦点（Focus）」，成年后的埃洛伊踏上了追寻自身起源的漫漫长路，最终揭开了旧人类文明毁灭与「零之曙光」重生计划的惊天真相，并亲手阻止了失控人工智能「哈迪斯」灭绝世界的企图，被故乡无数部族尊称为「**救世主**」。

## 跨越星海降临提瓦特

在原世界继续探寻古老文明遗迹的过程中，埃洛伊无意间踏入了一座闪烁着未知光芒的奇异传送门。光影散去之后，她发现自己置身于一片截然不同的新天地——没有熟悉的金属机械巨兽，取而代之的是流淌着元素力的群山、丘丘人、遗迹守卫与繁荣的七国城邦。

作为同样跨越世界边界的异乡旅人，埃洛伊迅速凭借冷静的头脑适应了提瓦特的法则，甚至意外获得了一枚冰元素的[[神之眼]]。尽管她对提瓦特诸多神秘的「魔法」与神明体系仍抱有实用主义的警惕，却欣然接受了这场全新的冒险。

## 荒野上的沉默同行者

在提瓦特游历期间，埃洛伊保持着猎手独有的敏锐与低调。她对璃月与蒙德遗迹中四处游荡的「遗迹守卫」颇感亲切（笑称它们远不如自己老家的「雷霆牙」难缠），也曾与西风骑士团的侦察骑士交流箭术与野外追踪心得。对她而言，无论身处哪个世界，她都永远是那位弓不离手、只为守护弱者与真相而战的诺拉猎手。

> [!LORE]
> 埃洛伊是《原神》迄今唯一一位来自外部作品联动的跨世界可操控角色。在提瓦特的语境中，她与[[旅行者]]同样属于来自「世界之外」的旅人，但她的故事独立于提瓦特主线「降临者」命运体系之外，作为一份跨越星海的特别致敬留存在这片大陆的冒险记忆里。
`,Ev=`---
id: amber
title: 安柏
subtitle: 西风骑士团最后的侦察骑士 · 蒙德城的飞行冠军
englishName: Amber
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团侦察骑士）
aliases:
  - 侦察骑士
  - 飞行冠军
tags:
  - 蒙德
  - 西风骑士团
  - 侦察骑士
  - 璃月血脉
summary: 西风骑士团中如今仅存的侦察骑士，热情洋溢、正直无畏。她继承了出身璃月的祖父所创立的侦察骑士传统，在祖父不辞而别、小队日渐式微后仍独自坚守岗位，也是[[旅行者]]抵达蒙德后结识的第一位骑士。
quote:
  text: 西风骑士团侦察骑士安柏，前来报到！今后有什么需要帮忙的，尽管告诉我好了！
  source: 安柏 · 初次见面
infobox:
  身份: 西风骑士团侦察骑士
  所属势力: 西风骑士团
  神之眼: "火（见[[神之眼]]）"
  家族渊源: 祖父出身璃月轻策庄一带，早年组建侦察骑士小队
  关键羁绊: "[[旅行者]]、[[优菈]]、[[琴]]、柯莱、侦察骑士祖父"
  初登场: 序章·第一幕《捕风的异乡人》
quests:
  - name: 序章·第一幕《捕风的异乡人》
    type: 魔神任务
    role: 引导者与同行伙伴
  - name: 小兔之章·第一幕《风、勇气和翅膀》
    type: 传说任务
    role: 主角
  - name: 霭雪潜踪 / 风花节系列剧情
    type: 活动剧情
    role: 重要登场角色
references:
  - label: 中文原神Wiki - 安柏
    url: https://wiki.biligame.com/ys/%E5%AE%89%E6%9F%8F
  - label: Genshin Impact Wiki - Amber
    url: https://genshin-impact.fandom.com/wiki/Amber
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 出身与侦察骑士的传承

安柏的祖父原本是璃月轻策庄出身的雇佣兵队长，在一次护送商队途中遭遇魔物伏击、身负重伤，被西风骑士团的医生所救。因愧疚与感念，他留在蒙德加入了西风骑士团，并在蒙德城中落地生根，亲手创立了以弓箭侦察与滑翔巡逻见长的「侦察骑士」小队。

然而在安柏年少时，祖父却留下骑士徽章与佩饰不辞而别。此后侦察骑士小队因缺乏核心人物而逐渐没落，队员接连转岗或离去，最终只剩下年幼的安柏一人死守着这一编制。最初的安柏曾因难以承受失去祖父的打击而变得沉默失落，直到她翻读旧籍、领悟「勇气与自由」的意义，才重新振作起来，立志靠自己的力量守护祖父留下的名号，并于此刻获得了火元素[[神之眼]]。

> [!LORE]
> 在璃月轻策庄与沉玉谷的线索中，仍有关于安柏祖父故乡旧事的零星记载，这段跨越蒙德与璃月的家族渊源，也让安柏对「远方」与「归途」抱有格外真挚的共情。

## 性格风貌与人际羁绊

作为蒙德连续三届的「飞行冠军」，安柏像一团永不熄灭的火焰，总是第一时间向陌生人伸出援手。她是[[旅行者]]踏入蒙德后遇见的第一个骑士团成员，不仅热心引路、赠予风之翼，还主动在城中张贴寻人启事，协助旅行者寻找失散的血亲。

- **与[[优菈]]的深厚友谊**：尽管[[优菈]]背负着旧贵族劳伦斯家族的污名、在城中饱受排挤，安柏却从未戴着有色眼镜看待她。因为祖父早年曾指点过年少的优菈，安柏始终将优菈视作最信赖的挚友，也是少数能轻易看穿优菈「记仇」外表下温柔本心的人。
- **与柯莱的跨越国度之缘**：在官方漫画与须弥重逢剧情中，安柏曾接纳并庇护身患魔鳞病、内心满怀戒备的少女柯莱。正是安柏毫无保留的善意与光亮，让柯莱走出对世界与[[愚人众]]实验阴影的恐惧，成为日后化城郭的见习巡林员。

## 坚守岗位的意义

尽管在蒙德城中不乏「侦察骑士已经过时」的议论，安柏依然日复一日地巡查城外营地、清理丘丘人威胁、维护风之翼安全规范。在传说任务《风、勇气和翅膀》中，她追捕大盗「怪鸟」并捍卫骑士团对滑翔自由的守护原则，向世人证明：即便整个小队只剩她一人，侦察骑士的精神也从未熄灭。
`,Nv=`---
id: arlecchino
title: 阿蕾奇诺
subtitle: 孤暝厄月 · 愚人众第四席「仆人」与壁炉之家「父亲」
englishName: Arlecchino
category: characters
region: 枫丹
era: 现世
status: 活跃（愚人众执行官第四席 / 壁炉之家现任院长）
aliases:
  - 仆人
  - 父亲（壁炉之家称呼）
  - 佩露薇利（本名）
  - 孤暝厄月
tags:
  - 愚人众
  - 愚人众执行官
  - 壁炉之家
  - 坎瑞亚
  - 枫丹
  - 神之心
featured: true
summary: 愚人众执行官第四席「仆人」，亦是孤儿院与谍报组织「壁炉之家」的现任「父亲」。她本名佩露薇利，体内流淌着坎瑞亚古老「赤月王朝」的诅咒厄月血脉，年少时亲手斩杀残酷的前任院长库嘉维娜后重塑壁炉之家，并在枫丹危机中凭借外交博弈与诚意从那维莱特处获赠水神之心。
quote:
  text: 火焰既能焚毁污秽，亦能照亮归途。不要被表象迷惑，看清你眼前的真实。
  source: 阿蕾奇诺 · 角色语录
infobox:
  身份: "[[愚人众]]执行官第四席「仆人」 / [[壁炉之家]]「父亲」"
  本名: 佩露薇利（Peruere）
  血脉渊源: "[[坎瑞亚]]赤月王朝「厄月」遗脉"
  神之眼: "火（同时拥有邪眼与古老厄月之火权能，见[[神之眼]]）"
  核心事件: 斩杀库嘉维娜、枫丹外交博弈与获赠水之[[神之心]]
  关键羁绊: 克雷薇、库嘉维娜、[[林尼]]、[[琳妮特]]、[[菲米尼]]、[[那维莱特]]、[[芙宁娜]]
  初登场: 第四章·第四幕《谕示胎动的终焉之刻》
quests:
  - name: 第四章·第四、五幕《谕示胎动的终焉之刻》《罪人舞步旋》
    type: 魔神任务
    role: 关键角色（以枫丹人身份施压沫芒宫、救济白淞镇并取得水神之心）
  - name: 净炼火之章·第一幕《炉火熄灭之际》
    type: 传说任务
    role: 核心主角（揭露佩露薇利与克雷薇往事、以「厄月之火」解放离巢孤儿）
references:
  - label: 中文原神Wiki - 阿蕾奇诺
    url: https://wiki.biligame.com/ys/阿蕾奇诺
  - label: Genshin Impact Wiki - Arlecchino
    url: https://genshin-impact.fandom.com/wiki/Arlecchino
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 佩露薇利、克雷薇与「赤月」遗脉

在成为威震提瓦特的第四席执行官之前，阿蕾奇诺只是[[壁炉之家]]里一名沉默孤僻的少女——**佩露薇利**。她双臂缠绕着不断向上蔓延的漆黑诅咒纹路，眸中闪烁着诡异的猩红「X」形瞳印——那是远在黑日王朝之前、曾统治古[[坎瑞亚]]的「**赤月王朝**」所遗留的古老厄月血脉。

彼时的壁炉之家由前任「仆人」**库嘉维娜**（被称为「母亲」）统治。库嘉维娜奉行残酷的「养蛊」法则，强迫院内孤儿在名为「国王游戏」的生死厮杀中互相残害，唯有踩着同伴尸骨活到最后的「国王」才能成为继承人。佩露薇利在那个地狱般的童年里，唯有与库嘉维娜的亲生女儿**克雷薇**缔结了真挚的友情，两人约定要一同看遍真正的极光。

然而为了反抗命运，克雷薇选择在决斗中主动死在佩露薇利剑下，以此换取灵魂的自由。悲愤至极的佩露薇利彻底觉醒了体内焚尽一切的厄月之火，正面弑杀了暴虐的「母亲」库嘉维娜。她因此被押赴至冬受审，却获冰之女皇特赦并受封为新任第四席「仆人」，正式接管壁炉之家，改立「**父亲**」之名，彻底废除了残杀同伴的恶法。

## 枫丹的外交棋手与水神之心

尽管名义上隶属至冬[[愚人众]]，阿蕾奇诺却宣称自己生长于枫丹，对这片土地怀有真切关切。在[[原始胎海]]预言步步紧逼之际，她以优雅而凌厉的政治手腕步步紧逼：
- 她曾在暗夜中突袭[[芙宁娜]]，在险些夺命的一瞬察觉对方毫无神力且身负某种沉重诅咒，由此洞悉了水神身份背后的巨大蹊跷；
- 她在沫芒宫与[[那维莱特]]、[[芙宁娜]]当面对峙，以「公子」[[达达利亚]]失踪案为筹码，迫使枫丹高层直面危机；
- 当白淞镇惨遭胎海吞噬时，她第一时间派遣壁炉之家全员与愚人众部队投入救援与灾后物资援助，展现出了超越阵营立场的行动力。

正是出于对她在枫丹危机中鼎力相助的回报，以及水龙王对[[神之心]]灾厄本质的戒备，[[那维莱特]]在[[罪人舞步旋]]落幕后，亲手将水之[[神之心]]赠予了阿蕾奇诺。

## 炉火不灭与记忆的宽恕

在传说任务《炉火熄灭之际》中，昔日挚友克雷薇的残影再度徘徊在壁炉之家，同时几名背叛组织的旧成员亦试图借助外部势力脱离掌控。面对「叛徒当死」的组织铁律，阿蕾奇诺故意以严酷死刑威慑众人，迫使[[林尼]]、[[琳妮特]]、[[菲米尼]]与[[旅行者]]团结起来直面自己的试炼——而最终她所降下的「处决」，竟是以自身厄月之火特制的药剂**洗去叛逃者关于壁炉之家的一切记忆**，令他们作为普通人在阳光下重获新生。

> [!LORE]
> 阿蕾奇诺体内的厄月诅咒仍在不断向心脏蔓延，据说当黑痕吞没心口之日，她的理智亦可能被古老灾厄吞噬。正因如此，她才格外急切地培养[[林尼]]作为下一任「父亲」，并冷峻地准备着迎接未来席卷提瓦特的终极风暴。
`,Sv=`---
id: ayaka
title: 神里绫华
subtitle: 社奉行神里家大小姐 · 稻妻「白鹭公主」
englishName: Kamisato Ayaka
category: characters
region: 稻妻
era: 现世
status: 现世活跃（执掌神里家内外事务）
aliases:
  - 白鹭公主
  - 神里大小姐
  - 绫华小姐
tags:
  - 稻妻
  - 社奉行
  - 神里家
  - 眼狩令
featured: false
summary: 稻妻社奉行神里家大小姐，兄长神里绫人的得力支柱。父母早逝后毅然分担家族重任，对外端庄雅致、深受民众爱戴而被称为「白鹭公主」，内心却向往着普通少女的真挚友谊与自由生活。
quote:
  text: 就像白鹭栖于寒霜，高洁却也难免孤单。
  source: 神里绫华 · 角色故事
infobox:
  身份: 稻妻社奉行神里家大小姐
  所属势力: 稻妻三奉行 · 社奉行
  神之眼: "冰（于剑道突破之刻觉醒，见[[神之眼]]）"
  家族渊源: 昔日受「雷电五传」事件波及的稻妻名门
  关键羁绊: "[[神里绫人]]（兄长）、[[托马]]、[[旅行者]]、[[宵宫]]、神里华代（母亲）"
  初登场: 第二章·第一幕《不动鸣神，恒常乐土》
quests:
  - name: 第二章·第一幕《不动鸣神，恒常乐土》
    type: 魔神任务
    role: 核心引导者（借失眼者故事说服旅行者介入眼狩令）
  - name: 雪鹤之章·第一幕《鹤与白兔的私语》
    type: 传说任务
    role: 主角（追寻母亲「椿」的往事与水中剑舞）
  - name: 堇庭华彩（容彩祭）
    type: 限时活动
    role: 主要主办者与参与者
references:
  - label: 中文原神Wiki - 神里绫华
    url: https://wiki.biligame.com/ys/%E7%A5%9E%E9%87%8C%E7%BB%AB%E5%8D%8E
  - label: Genshin Impact Wiki - Kamisato Ayaka
    url: https://genshin-impact.fandom.com/wiki/Kamisato_Ayaka
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 临危担责的「白鹭公主」

神里绫华生于统管稻妻文化祭典与社稷民生的名门「社奉行神里家」。早年间，神里家因历史遗留的政治暗流险些失去奉行之位，父母又相继病逝，家族重担骤然压在年轻的兄长[[神里绫人]]肩头。

彼时尚且年幼的绫华原本爱玩爱闹，在目睹兄长于朝堂与阴谋间孤身周旋后，毅然收起天真，潜心苦练神里流剑术、茶道、花道与礼仪，决意替兄长分担家族内外庶务与民众交涉。正是在一次次挥剑至精疲力竭、终于斩出冰华的那一刻，她的坚定信念引来了冰元素[[神之眼]]的注视。

凭借温和谦逊的待人之道与清雅端庄的仪态，绫华赢得了稻妻上下的一致敬重，被百姓亲切地尊称为「白鹭公主」。

## 眼狩令下的暗流与破局

在[[雷电影|雷电将军]]推行锁国令与眼狩令期间，社奉行明面上顺从幕府法度，暗地里却忧心于稻妻民生的凋敝与民众愿望的消逝。绫华与兄长默契配合，由[[托马]]牵线将初来乍到的[[旅行者]]请至木漏茶室。

深知旅行者起初无意卷入稻妻内政，绫华并未以大义施压，而是请旅行者亲自拜访三位被收缴[[神之眼]]的稻妻人——在绀田村苦守空洞承诺的村长手岛、失去慈悲之心的武人黑泽京之介，以及忘却毕生剑道理想的道场主土门。直面愿望剥离后的苍白人生，彻底打动了旅行者，成为撬动稻妻变局的关键第一步。

## 「椿」的秘密与少女心事

尽管受万人敬仰，但「白鹭公主」的崇高光环也无形中在绫华与同龄人之间筑起高墙，令她极少拥有能够推心置腹的普通友人。

在传说任务《鹤与白兔的私语》中，绫华循着亡母神里华代遗留的笔记，寻找一位名为「椿」的神秘友人，最终却发现「椿」正是母亲年少时化名写下的另一个自己——那位同样向往游历祭典、品尝异国甜点、渴望自由与朋友的普通少女。

读懂母亲隐秘心愿的绫华，终于放下矜持，与[[旅行者]]一同逛遍甘金岛祭典，戴上狐狸面具享受片刻平凡的欢愉，并在月夜的镇守之森溪流中赤足起舞，以一支清冷而炽热的白鹭扇舞，将这份珍贵的羁绊铭刻于心。
`,wv=`---
id: ayato
title: 神里绫人
subtitle: 社奉行神里家家主 · 运筹帷幄的终末番幕后首领
englishName: Kamisato Ayato
category: characters
region: 稻妻
era: 现世
status: 现世活跃（执掌社奉行与终末番）
aliases:
  - 磐祭叶守
  - 绫人大人
  - 家主大人
tags:
  - 稻妻
  - 社奉行
  - 神里家
  - 终末番
featured: false
summary: 稻妻社奉行神里家现任家主、神里绫华之兄，亦是秘密忍者组织「终末番」的真正掌舵人。幼年丧亲之际力挽家族狂澜，表面温润儒雅、嗜好奶茶，实则深谋远虑，常于幕后以滴水不漏的手腕守护神里家与稻妻的微妙平衡。
quote:
  text: 既然站在这个位置上，有些脏活累活，自然该由我来一力承担。
  source: 神里绫人 · 神守柏之章
infobox:
  身份: 社奉行神里家家主 / 终末番幕后首领
  所属势力: 稻妻三奉行 · 社奉行
  神之眼: "水（接掌家主重任、决心守护家族之际觉醒，见[[神之眼]]）"
  家族渊源: 稻妻名门神里家（昔日受「雷电五传」事件牵连而险些失势）
  关键羁绊: "[[神里绫华]]（妹妹）、[[托马]]、[[早柚]]、[[枫原万叶]]、[[荒泷一斗]]（斗虫牌友）、[[八重神子]]"
  初登场: 神守柏之章·第一幕《梧桐一叶落》
quests:
  - name: 神守柏之章·第一幕《梧桐一叶落》
    type: 传说任务
    role: 主角（化解勘定奉行与天领奉行联姻背后的政争算计）
  - name: 堇庭华彩（容彩祭）
    type: 限时活动
    role: 幕后统筹者（借五歌仙谜题引导万叶揭开雷电五传往事）
references:
  - label: 中文原神Wiki - 神里绫人
    url: https://wiki.biligame.com/ys/%E7%A5%9E%E9%87%8C%E7%BB%AB%E4%BA%BA
  - label: Genshin Impact Wiki - Kamisato Ayato
    url: https://genshin-impact.fandom.com/wiki/Kamisato_Ayato
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 危局承嗣与「终末番」之主

神里绫人是稻妻三奉行之一「社奉行」神里家的现任家主。昔年神里家曾因「雷电五传」锻刀失职案（实为[[流浪者|国崩]]暗中报复）遭到幕府追责，家族元气大伤；加之父母早逝，年轻的绫人不得不在各方政敌虎视眈眈的夹缝中匆忙继位。

为了保住社奉行之位并让妹妹[[神里绫华]]免于沾染官场的尔虞我诈，绫人将所有暗面与压力揽于己身。他重整了隶属于社奉行的秘密忍者组织「终末番」（如[[早柚]]皆听其调遣），以情报网、礼法与权谋周旋于天领、勘定二奉行与鸣神大社之间。正是在立誓「无论付出何种代价都要守护神里家」的决断时刻，水元素[[神之眼]]回应了他的深沉意志。

## 温润表象下的纵横棋手

在稻妻民众眼中，神里家主极少抛头露面，给人以神秘莫测之感；而在政敌眼中，他则是笑里藏刀、令人防不胜防的顶尖权谋家。

眼狩令期间，正是绫人在幕后默许并配合了[[神里绫华]]与[[托马]]对[[旅行者]]的引导，并秘密调度终末番接应海祇岛反抗军潜入稻妻城，为推翻眼狩令铺平暗道。在传说任务《梧桐一叶落》中，面对勘定奉行柊千里与天领奉行九条镰治联姻所引发的勘定奉行内部夺权阴谋，绫人未动一兵一卒，仅凭层层布局与心理博弈便令野心家松浦自乱阵脚，既保全了柊千里的幸福，又稳住了战后三奉行的政治平衡。

容彩祭《堇庭华彩》期间，同样是绫人暗中串起线索，借「五歌仙」屏风与旧卷引导[[枫原万叶]]拼凑出雷电五传衰败与丹羽、枫原、神里三家百年前的秘辛，让尘封的恩怨得以坦然见光。

## 藏在袖中的奶茶与隐秘温情

尽管工于心计、行事莫测（连[[八重神子]]都称赞他是个棘手的家伙），神里绫人并非冷酷无情的政客。在卸下家主面具的片刻，他有着令人意想不到的反差与幽默感：他酷爱品尝各种口味的奶茶（甚至总能莫名从广袖中掏出一杯），偶有闲情时会悄悄跑到花见坂和[[荒泷一斗]]斗鬼兜虫、打七圣召唤，还常故意把古怪料理塞给忠诚的家政官[[托马]]试吃。

对他而言，所有的隐忍、算计与手腕，最终都只指向一个极其纯粹的目标——**让神里家安稳如常，让妹妹绫华和珍视的家人能永远笑着走在稻妻的阳光之下。**
`,xv=`---
id: baizhu
title: 白术
subtitle: 不卜庐主人 · 执守长生秘契的病弱医者
englishName: Baizhu
category: characters
region: 璃月
era: 现世
status: 现任璃月港「不卜庐」掌柜兼大夫
aliases:
  - 白大夫
  - 白先生
  - 遵生合和
tags:
  - 璃月
  - 不卜庐
  - 长生
  - 医道
  - 契约
summary: 璃月港知名药庐「不卜庐」的主人，医术高明却常年久病缠身。他与盘踞在肩头的白蛇仙人「长生」签订了历代医者以命换命的秘契，以燃烧自身寿元为代价承接病患疾苦，并毕生追寻能够打破这一悲剧循环的真正「长生」与济世之道。
quote:
  text: 所谓医道，便是以凡人之躯，与生死无常争分夺秒。至于代价……由我一人承担便好。
  source: 白术 · 传说任务《心病》
infobox:
  身份: 不卜庐主人 / 医师
  神之眼: 草（见[[神之眼]]）
  秘契伙伴: 白蛇「长生」（沉玉谷药君残魂，见[[长生与灶神马克修斯]]）
  关键羁绊: "长生（契约伙伴）、[[七七]]（收留的采药学徒）、[[胡桃]]、[[浮锦]]、[[旅行者]]"
  初登场: 第一章·第二幕《辞行久远之躯》
quests:
  - name: 悬壶之章·第一幕《心病》
    type: 传说任务
    role: 主角（揭露白术与长生代代相传的「以命换命」秘契与他执着追寻长生的真正缘由）
  - name: 沉玉祝珑
    type: 世界任务提及 / 关联背景
    role: 背景关联（长生作为昔日沉玉谷「药君」与浮锦、灵渊同为故友）
references:
  - label: 中文原神Wiki - 白术
    url: https://wiki.biligame.com/ys/白术
  - label: Genshin Impact Wiki - Baizhu
    url: https://genshin-impact.fandom.com/wiki/Baizhu
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 仁心妙手与久病之躯

璃月港无人不知「不卜庐」的白大夫医术超群、待人和煦，哪怕是极难根治的疑难杂症，经他诊治也往往药到病除。唯独令人叹息的是，这位妙手回春的医者自己却体弱多病、常年咳喘不止，连走几步长阶都显得气喘吁吁。

许多人最初误以为白术精于算计、追逐永生——连收留僵尸少女[[七七]]，似乎也带着窥探不死奥秘的功利之心。然而在传说任务《心病》中，这层温文尔雅的假面背后，却藏着一段令人动容的沉重秘密。

## 「长生」秘契与代代殉道

常年盘绕在白术颈间的会说话的白蛇「长生」，并非寻常灵兽，而是远古时期守护[[沉玉祝珑|沉玉谷]]一带的仙人**「药君」**（详见[[长生与灶神马克修斯]]，亦是[[浮锦]]与[[灵渊]]的旧友）。当年在魔神战争与灾厄中耗尽仙力的药君，为了继续救治凡人，与一位人类医师定下秘契：借由人类契约者的生命力施展仙法，将病患体内的死气、病灶与灾厄转移到医师自己身上。

这一秘术固然能起死回生，却无异于以命换命。世世代代的契约医者——包括白术的恩师在内——皆因此饱受病痛折磨、英年早逝。一旦当前契约者油尽灯枯，长生便必须寻找下一任宿主，周而复始。

## 终结循环的温柔执念

白术之所以执着地研究「长生不死之法」，从来不是为了贪恋一己永生，恰恰相反，他是为了**终结这场残酷的代代接力**。他希望在自己死前，找到一条既能让长生不再依赖宿主续命而消散、又能让后来者不必再背负以命换命诅咒的医道绝路——若终究无解，他便甘愿做这秘契的「最后一任」承担者。

在《心病》中，面对企图用邪法强行复活亡妻而酿成大祸的同门师兄，白术即便明知会加速透支自己所剩无几的寿元，仍义无反顾地动用秘术救下无辜之人。对白术而言，与[[胡桃]]「顺应生死自然」的往生理念截然不同，医者的天职便是在有限的岁月里，拼尽全力为每一个渴望活下去的灵魂多争一日晨光。

> [!LORE]
> 白术与[[胡桃]]代表了璃月文化中面对生死的一体两面：往生堂送别逝者以维系阴阳平衡，不卜庐竭尽全力挽留生者以对抗无常宿命；而长生作为昔日沉玉谷「药君」的真实身世，也在[[沉玉祝珑]]篇章中与[[浮锦]]、[[灵渊]]的往事彼此呼应。
`,Av=`---
id: barbara
title: 芭芭拉
subtitle: 西风教会祈礼牧师 · 蒙德城的闪耀偶像
englishName: Barbara Pegg
category: characters
region: 蒙德
era: 现世
status: 活跃（西风教会祈礼牧师）
aliases:
  - 芭芭拉·佩奇
  - 祈礼牧师
  - 蒙德偶像
tags:
  - 蒙德
  - 西风教会
  - 偶像
  - 古恩希尔德家族
summary: 西风教会的祈礼牧师，也是深受蒙德市民喜爱的「偶像」。她是代理团长[[琴]]的亲妹妹，幼时随父亲成长于教会，因受[[艾莉丝]]赠予的异界杂志启发而踏上偶像之路，希望用歌声与治愈之力驱散人们心中的疲惫。
quote:
  text: 只要能让大家露出笑容，再辛苦的练习也是值得的！
  source: 芭芭拉 · 角色故事与日常台词
infobox:
  身份: 西风教会祈礼牧师 / 蒙德偶像
  所属势力: 西风教会
  神之眼: "水（见[[神之眼]]）"
  家族渊源: 古恩希尔德与佩奇家族次女（父亲为西蒙·佩奇「拂晓的枢机卿」）
  关键羁绊: "[[琴]]、[[罗莎莉亚]]、[[温迪]]、[[艾莉丝]]、[[诺艾尔]]"
  初登场: 序章·第二幕《为了没有眼泪的明天》
quests:
  - name: 序章·第二幕《为了没有眼泪的明天》
    type: 魔神任务
    role: 关键配角（天空之琴保管者）
  - name: 邀约事件·芭芭拉 第一幕《治愈的清泉》
    type: 邀约事件
    role: 主角
  - name: 盛夏！海岛？大冒险！
    type: 活动剧情
    role: 主要同行角色
references:
  - label: 中文原神Wiki - 芭芭拉
    url: https://wiki.biligame.com/ys/%E8%8A%AD%E8%8A%AD%E6%8B%89
  - label: Genshin Impact Wiki - Barbara
    url: https://genshin-impact.fandom.com/wiki/Barbara
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 姐妹羁绊与追赶背影的少女

芭芭拉是西风教会枢机卿西蒙·佩奇与古恩希尔德家主芙蕾德莉卡的次女，也是代理团长[[琴]]的亲妹妹。年幼时父母分居，琴随母亲继承骑士世家之名，芭芭拉则跟随父亲进入西风教会，随父姓「佩奇」。

在芭芭拉眼中，姐姐琴永远是最耀眼、最完美的榜样。小时候的她曾拼命想在某一方面超越姐姐，无论是剑术还是礼仪却都难以企及，一度因此感到气馁。直到她在协助父亲照料病患的过程中，发现自己温柔的歌声与悉心的照护能让痛苦的人们重展笑颜，她才终于找到了属于自己的方向——在治愈人心这件事上，她绝不会输给任何人。

一次深夜里，她为了安抚一名持续高烧、哭闹不止的孩童，沙哑着嗓子彻夜反复吟唱摇篮曲。当清晨孩童退烧安睡时，一枚水元素的[[神之眼]]静静落在了精疲力竭的芭芭拉手中。

## 「偶像」一词的异界起源

蒙德原本并不存在「偶像」这一概念。让芭芭拉开启这一全新道路的，正是神秘的[[魔女会]]大魔女[[艾莉丝]]。艾莉丝曾向年少的芭芭拉赠送了一本来自「提瓦特之外」的奇特杂志，向她介绍了用歌声与舞台为大众带来元气与幸福的「偶像」文化，甚至一度想拉她组建跨国「提瓦特偶像团体」。

尽管那个跨国企划因成员稀少而无疾而终，芭芭拉却将「用歌声治愈大家」的信念深深记在了心里。如今她在蒙德拥有庞大的应援群体（甚至有狂热的后援会成员），但她从未因此骄傲，反而常常为了不让信徒与听众失望而悄悄背负压力，情绪低落时便靠喝一杯刺激的辣味饮料「辣椒小鱼汤」或清泉镇特调辣味饮品来给自己打气。

> [!LORE]
> 在魔神任务序章中，芭芭拉对西风大教堂珍藏的圣物「天空之琴」珍爱有加。当[[温迪]]借用并将其损坏、又当着她的面悄悄以风神之力「修补」还原时，虔诚的芭芭拉浑然不知眼前的吟游诗人正是自己日日祈祷的巴巴托斯大人，只当作了一场不可思议的神迹。

## 教会日常与盛夏的敞开心扉

在西风教会中，认真守纪的芭芭拉与特立独行、总爱翘班唱诗班排练的修女[[罗莎莉亚]]形成了鲜明对比；她总是忧心忡忡地追着罗莎莉亚提醒出席礼拜，却也在不知不觉中感受到对方暗藏的善意。

在活动《盛夏！海岛？大冒险！》中，受「嘟嘟大魔王」来信指引而一同登上金苹果群岛的芭芭拉与[[琴]]，终于卸下了平日代理团长与祈礼牧师的身份包袱，在海风与星空下度过了一段久违的姐妹时光，彼此间的距离也因此变得比以往更加亲近。
`,Tv=`---
id: beidou
title: 北斗
subtitle: 南十字船队首领 · 「无冕的龙王」
englishName: Beidou
category: characters
region: 璃月
era: 现世
status: 率领「南十字船队」航行于提瓦特海域
aliases:
  - 大姐头
  - 无冕的龙王
  - 龙王
tags:
  - 璃月
  - 南十字船队
  - 航海
  - 海山
summary: 璃月武装船队「南十字」的大姐头，豪爽不羁、重情重义，以「无冕的龙王」闻名于世。曾在未获神之眼时率船队苦战四日斩杀深海巨兽海山，与璃月七星凝光渊源深厚，并收留了逃亡海外的枫原万叶。
quote:
  text: 无论风浪多大，只要船头还指着前方，南十字就不会停下！
  source: 北斗 · 角色语音
infobox:
  身份: 南十字船队首领（旗舰「死兆星号」船长）
  神之眼: 雷（斩杀海山后获赐，见[[神之眼]]）
  传奇战绩: 无神之眼斩杀远古海兽「海山」
  关键羁绊: "[[凝光]]、枫原万叶、[[香菱]]、[[辛焱]]、[[旅行者]]"
  初登场: 第二章·序幕《振袖秋风问红叶》
quests:
  - name: 第二章·序幕《振袖秋风问红叶》
    type: 魔神任务
    role: 关键角色（主持南十字武斗会，护送旅行者偷渡突破稻妻雷暴）
  - name: 邀约事件·第四辑《南十字闪耀之时》
    type: 邀约事件
    role: 主角（讲述往昔孤村童年与船队情谊）
references:
  - label: 中文原神Wiki - 北斗
    url: https://wiki.biligame.com/ys/北斗
  - label: Genshin Impact Wiki - Beidou
    url: https://genshin-impact.fandom.com/wiki/Beidou
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 孤村出身与斩杀海山的传奇

北斗出身于璃月一座贫苦的偏远渔村。年幼孤苦的她曾因村中连年歉收而被迷信的村民视为「不祥之人」驱逐出村。饥寒交迫之际，她凭着一股不服输的韧劲登上商船谋生，从最底层的杂役一路拼杀成长，最终建立起令璃月港内外无人不敬的武装商船队——**南十字船队**。

璃月茶馆里流传最广的说书段子，莫过于北斗斩杀巨兽「海山」的壮举。那头形似巨龙与章鱼混合体的深海巨兽曾长期肆虐海面、吞噬过往船只。北斗率领「死兆星号」与其在狂风暴雨中僵持整整四昼夜，待精疲力竭的海山露出破绽时，尚无[[神之眼]]的北斗跃至船首，倾尽浑身气力挥出一记裂海重斩，一举断其首级。伴随滚滚惊雷劈落，一枚紫色的雷元素神之眼降临于她身前，「无冕的龙王」之名自此响彻提瓦特。

## 死兆星号与乱世庇护所

在[[雷电影|雷电将军]]颁布「锁国令」与「眼狩令」的动荡岁月里，稻妻海域被狂暴的永恒雷暴封锁，寻常商船寸步难行。唯有北斗的旗舰「死兆星号」敢于顶风破浪、往返于璃月与稻妻之间，运送物资与消息。

正是在这段时期，北斗收留了因友人殉道而遭幕府通缉、流亡海外的稻妻浪人武士**枫原万叶**，给予他安身之所与自由驰骋的甲板。此后，当[[旅行者]]急于前往稻妻寻找亲人线索时，北斗先是在孤云阁举办「南十字武斗会」借机历练众人，随后毅然启航，在雷暴与浪涛的缝隙间劈开航路，将旅行者安全送抵离岛，并在后续的反抗军决战中率船队奔赴神无冢驰援珊瑚宫。

## 与天权星的微妙博弈

在璃月港内，北斗行事潇洒不羁，时常因为打破常规或略微触碰律法边线而被总务司开出高额罚单。然而令人玩味的是，执掌璃月律法与商业命脉的「天权星」[[凝光]]，与北斗之间却维持着一种亦敌亦友、默契非凡的合作关系。

凝光欣赏北斗的胆识与海上眼线，常将七星不便出面处理的隐秘委托交予南十字船队；而北斗虽嘴上调侃凝光精于算计，却也敬重她守护璃月的格局。两人时常在群玉阁或海风轻拂的甲板上对弈「璃月千年」，胜负未分之时，往往已是推杯换盏、笑谈风云。对北斗而言，大海没有永恒的主人，只要弟兄们安然归港，便是世间最痛快的盛景。

> [!LORE]
> 北斗在获得[[神之眼]]之前便以凡人之躯斩杀堪比魔神眷属的深海巨兽「海山」，这在提瓦特历代神之眼持有者中极为罕见，印证了神之眼的降临并非施舍力量，而是对人类极致意志与渴望的回应。
`,zv=`---
id: bennett
title: 班尼特
subtitle: 班尼冒险团团长 · 被厄运环绕却永不言弃的少年
englishName: Bennett
category: characters
region: 蒙德
era: 现世
status: 活跃（蒙德冒险家协会）
aliases:
  - 班尼冒险团团长
  - 倒霉少年
tags:
  - 蒙德
  - 冒险家协会
  - 烬寂海
  - 孤儿
summary: 蒙德城冒险家协会的年轻冒险家，也是「班尼冒险团」如今唯一的成员。自幼被一位老冒险家在疑似「烬寂海」的绝境中捡回，由冒险家协会诸多无儿无女的老前辈共同抚养长大。虽常年被离奇的厄运缠身，却凭借炽热的乐观与无畏的善意感染着身边的每一个人。
quote:
  text: 只要能和大家一起冒险，再倒霉的事也能笑过去！
  source: 班尼特 · 角色故事与日常语音
infobox:
  身份: 蒙德冒险家协会成员 / 「班尼冒险团」团长
  所属势力: 冒险家协会（蒙德分会）
  神之眼: "火（见[[神之眼]]）"
  身世渊源: 幼时被老冒险家于烈焰、狂雷与绝境交织的无风之地救出
  关键羁绊: "[[菲谢尔]]、[[雷泽]]、[[芭芭拉]]、[[旅行者]]、冒险家协会的「老爹」们"
  初登场: 邀约事件·班尼特 第一幕《美妙旅程》
quests:
  - name: 邀约事件·班尼特 第一幕《美妙旅程》
    type: 邀约事件
    role: 主角
  - name: 皑尘与雪影 / 佳节与风花节活动
    type: 活动剧情
    role: 重要登场角色
references:
  - label: 中文原神Wiki - 班尼特
    url: https://wiki.biligame.com/ys/%E7%8F%AD%E5%B0%BC%E7%89%B9
  - label: Genshin Impact Wiki - Bennett
    url: https://genshin-impact.fandom.com/wiki/Bennett
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 绝境诞生的孤儿与多位「老爹」

关于班尼特的真正来历，连他自己也一无所知。许多年前，一位年迈的蒙德冒险家曾深入一片宛若炼狱般的绝境——那里烈焰灼肤、狂雷震耳、狂风足以撕裂魂魄。当老人九死一生抵达风暴尽头时，没有找到传说中的秘宝，却在绝境中央发现了一名被遗弃的婴儿。老人深信自己此行就是为了将孩子带出死地，于是拼尽最后一口气将婴儿带回蒙德，却在临终前只来得及留下「意志、冒险、终极的宝藏」的喃喃低语。

失去救命恩人后，蒙德冒险家协会里一群同样没有子嗣、年迈退隐的老冒险家们共同收养了这个孩子，并将他命名为「班尼特」。于是班尼特从小便唤这些老前辈们为「老爹」，如今长大后也常常将自己冒险赚来的摩拉与物资悉数寄回，细心照料着这些年迈的养父们。

> [!THEORY]
> 班尼特角色故事中对那片「烈焰、狂雷与狂风交织之绝境」的描写，与传说中位于大陆尽头的无风焦土「烬寂海」及纳塔相关的秘境传闻高度吻合。不少考据者也注意到，班尼特「一旦身处绝境便总有匪夷所思的厄运降临、甚至在离开蒙德后厄运异象似乎更为剧烈」的体质，背后或许隐藏着与纳塔、烬寂海或某种古老诅咒相关的深层伏笔。

## 厄运之子与「一人的冒险团」

班尼特拥有堪称提瓦特最离奇的「厄运体质」：晴空万里会突然掉下石块砸中脑袋，打开宝箱里面只剩几颗发蔫的白菜，原本风平浪静的遗迹只要他一踏入便会机关齐发、塌陷连连。原本「班尼冒险团」也曾有过数名成员，但在接连被他的倒霉气场波及之后，队员们纷纷找借口请假或退团。蒙德冒险家协会的凯瑟琳不忍心让满怀热忱的少年伤心，便默默替他保留了「班尼冒险团」的正式登记。

尽管总是伤痕累累，班尼特却从未因此怨天尤人，甚至连西风教会的[[芭芭拉]]都对这个「包扎伤口熟能生巧的常客」习以为常。他把每一次厄运都当作冒险路上的调味剂，坚信「倒霉到头就会迎来好运」。

## 濒死时的炽热与神之眼

班尼特的火元素[[神之眼]]诞生于一场几乎夺走他性命的惨烈冒险。那次他独自深入险地、身负重伤且失血过多，却仍固执地想要一探究竟。当他在剧痛与绝望中倒下、隐约觉得死亡或许也没那么可怕时，内心对「冒险本身」的炽热眷恋彻底燃起。等他再度醒来，一枚温暖的火元素[[神之眼]]正紧贴着他的伤口，不仅止住了鲜血，更象征着命运对这份永不熄灭之勇气的回应。

在蒙德城中，班尼特与同样有些格格不入的[[菲谢尔]]、奔狼领少年[[雷泽]]都是极好的朋友；无论何时，只要同伴需要帮助，他都会毫不犹豫地冲在最前面，用满身绷带换取大家的平安。
`,Ov=`---
id: candace
title: 坎蒂丝
subtitle: 阿如村守护者 · 身负赤王后裔血脉的沙漠之盾
englishName: Candace
category: characters
region: 须弥
era: 现世
status: 现世活跃（守护须弥沙漠阿如村）
aliases:
  - 浮金的誓愿
  - 坎蒂丝小姐
tags:
  - 须弥
  - 沙漠
  - 阿如村
  - 赤王后裔
featured: false
summary: 须弥沙漠边缘绿洲「阿如村」的守护者，流淌着古沙漠统治者赤王的后裔血脉，生有一只能预知危机与风暴的琥珀色左眼。对外威严凛冽、以盾枪驱退一切来犯盗匪，对内则如春风般温柔地庇护着阿如村百姓与被流放的学者。
quote:
  text: 只要我还站在这里，阿如村的安宁就不容任何人践踏。
  source: 坎蒂丝 · 第三章·第三幕《迷梦与空幻与欺骗》
infobox:
  身份: 阿如村守护者
  血脉渊源: "[[赤王与花神|赤王（阿赫玛尔）]]后裔"
  特殊体质: 异色瞳（琥珀色左眼据说蕴含预知沙暴与敌踪的赤王庇佑）
  神之眼: "水（立誓拼死守护阿如村免受沙暴与魔物侵袭时觉醒，见[[神之眼]]）"
  关键羁绊: "[[迪希雅]]（闺蜜）、[[赛诺]]、[[艾尔海森]]、[[旅行者]]、阿如村村民与流放学者"
  初登场: 第三章·第三幕《迷梦与空幻与欺骗》
quests:
  - name: 第三章·第三至四幕《迷梦与空幻与欺骗》《赤土之王与三朝圣者》
    type: 魔神任务
    role: 关键盟友（收留庇护旅行者一行，平息赛诺与艾尔海森冲突，稳固阿如村后方）
  - name: 彩糖与蔷薇的幻色颂（花神诞祭）
    type: 限时活动
    role: 重要参与者（走出阿如村共庆纳西妲诞辰）
references:
  - label: 中文原神Wiki - 坎蒂丝
    url: https://wiki.biligame.com/ys/%E5%9D%8E%E8%92%82%E4%B8%9D
  - label: Genshin Impact Wiki - Candace
    url: https://genshin-impact.fandom.com/wiki/Candace
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 赤王之裔与琥珀左眼

坎蒂丝是坐落于须弥雨林与大赤沙海交界处的绿洲村落——**阿如村**的世代守护者。在沙漠子民的口耳相传中，她体内流淌着古沙漠传奇君主[[赤王与花神|赤王（阿赫玛尔）]]的后裔血脉。她天生拥有一双神秘的异色双瞳，其中那只闪烁着金芒的琥珀色左眼，相传不仅能提前洞察沙暴的动向，更能看穿敌人的杀意与企图，是赤王赐予沙漠守望者的古老庇佑。

在一次狂暴的沙尘暴与魔物潮同时席卷阿如村的绝境中，年轻的坎蒂丝没有选择随众人退避，而是独自举起长枪与圆盾迎向漫天黄沙，立誓以血肉之躯护住身后的灯火。正是这份决绝而慈悲的守护之心，引来了水元素[[神之眼]]的降临，让沙漠绿洲拥有了永不干涸的屏障。

## 温柔与威严并存的绿洲之盾

在须弥教令院的旧制度下，阿如村长期被当作流放因过度追寻禁忌或知识失控而精神错乱的「守村人」（疯学者）的偏远放逐地。沙漠民众素来不满雨林教令院的傲慢，但坎蒂丝从不因出身或神志而歧视任何流落至此的人。她既细心照料村中的老人、孩童与落魄学者，也热情招待过路的友善商旅。

然而，若有镀金旅团的狂徒、盗宝团或心怀不轨之徒企图打破阿如村的宁静，坎蒂丝会瞬间收起温婉笑容，化作令整个沙漠闻风丧胆的凛冽女战神——曾有不长眼的盗匪在她的盾击与冷冽目光下吓得魂飞魄散，从此再不敢踏足阿如村半步。

## 联结雨林与沙漠的枢纽

在魔神任务第三章《赤土之王与三朝圣者》中，面对教令院的追捕与沙漠「赤王复活」流言引发的动荡，坎蒂丝敞开大门收留了[[旅行者]]、[[迪希雅]]、[[赛诺]]与[[艾尔海森]]。当性格迥异、互怀猜忌的赛诺与艾尔海森在村口拔刃相向时，正是坎蒂丝以不怒自威的从容气场喝止了冲突，迫使二人坐下来冷静摊牌，促成了后来颠覆教令院的核心同盟。

战后，随着[[纳西妲]]废除歧视沙漠的旧政策、推进雨林与沙漠的平等交流，坎蒂丝依然坚守在阿如村的绿洲旁，与挚友[[迪希雅]]一同见证着沙漠子民重新找回尊严与希望的曙光。
`,Cv=`---
id: charlotte
title: 夏洛蒂
subtitle: 朗镜索真 · 《蒸汽鸟报》的王牌记者
englishName: Charlotte
category: characters
region: 枫丹
era: 现世
status: 活跃（《蒸汽鸟报》记者）
aliases:
  - 朗镜索真
  - 蒸汽鸟报王牌记者
tags:
  - 枫丹
  - 蒸汽鸟报
  - 记者
  - 真相
featured: false
summary: 枫丹最具影响力的报刊《蒸汽鸟报》的王牌记者，随身携带定制留影机「温亨廷先生」。她精力充沛、敏锐果敢，始终坚信「越靠近现场，越接近真相」，穿梭于提瓦特各国追逐独家新闻与被掩埋的事实。
quote:
  text: 越靠近现场，就越接近真相！这是记者的天职！
  source: 夏洛蒂 · 角色语录
infobox:
  身份: 《蒸汽鸟报》记者
  归属: 蒸汽鸟报社
  神之眼: "冰（见[[神之眼]]）"
  随身器具: 定制留影机「温亨廷先生」
  关键羁绊: 欧芙（主编）、[[旅行者]]、[[娜维娅]]、[[芙宁娜]]
  初登场: 活动剧情《决斗！召唤之巅！》（后于第四章主线登场）
quests:
  - name: 第四章·第一、五幕（至《罪人舞步旋》）
    type: 魔神任务
    role: 关键配角（报道大审判与危机实况）
  - name: 活动剧情《决斗！召唤之巅！》
    type: 限时剧情
    role: 核心角色（跨国追查卡牌怪盗事件）
references:
  - label: 中文原神Wiki - 夏洛蒂
    url: https://wiki.biligame.com/ys/夏洛蒂
  - label: Genshin Impact Wiki - Charlotte
    url: https://genshin-impact.fandom.com/wiki/Charlotte
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 执着于真相的报业先锋

作为枫丹发行量最大、公信力最高的媒体《蒸汽鸟报》的王牌记者，夏洛蒂凭借无畏的敬业精神与敏锐的新闻嗅觉声名远扬。哪怕面对权贵施压、危险案件甚至危机四伏的魔物领地，只要嗅到「真相」的气息，她就会毫不犹豫地举起随身留影机「温亨廷先生」冲向第一线。

她的执着有时甚至让主编欧芙头疼不已——因为夏洛蒂多次冒着极大风险揭露黑幕，迫使报社不得不将她外派至他国「避风头」。然而无论走到蒙德、璃月、稻妻还是须弥，她总能凭借热情与专业迅速融入当地，将各国风土人情与隐藏的阴谋一一记录在案。

## 新闻理想与人的温度

夏洛蒂并非为了博取眼球而追逐流言的八卦小报写手，她心中有着极为明确的新闻伦理与良知：
- 她追求的是能够经得起检验的**真实**，绝不捏造事实或沦为权谋的传声筒；
- 在面对他人难以启齿的伤痛时，她懂得克制镜头的侵略性。例如在[[罪人舞步旋]]尘埃落定之后，尽管采访卸任的[[芙宁娜]]足以成为轰动提瓦特的世纪头条，但夏洛蒂深知对方承受了太多重压，选择了体谅与尊重，而非步步紧逼。

在枫丹面临[[原始胎海]]洪水与吞星之鲸危机之际，夏洛蒂始终坚守岗位，用文字与留影记录下枫丹人齐心协力共渡难关的历史瞬间，让恐慌中的民众得以看清真相并重拾希望。

> [!LORE]
> 夏洛蒂的冰元素[[神之眼]]诞生于她冒死调查一桩涉及高层腐败的暗箱案件之际。即便身陷围堵、胶片险遭销毁，她仍死死护住记录真相的底片，那份冷静而炽热的职业信念最终赢得了神之眼的回应。
`,jv=`---
id: chasca
title: 恰斯卡
subtitle: 巡宇翦定 · 花羽会的「调停人」与六英杰
englishName: Chasca
category: characters
region: 纳塔
era: 现世
status: 活跃（花羽会调停人 / 纳塔六英杰之一）
aliases:
  - 巡宇翦定
  - 武卡（古名）
  - 调停人
tags:
  - 纳塔
  - 花羽会
  - 纳塔六英杰
  - 夜神之国与古名
featured: false
summary: 纳塔「花羽会」最具威名的「调停人」，擅长以凌厉精准的枪法与冷静气场平息部落间一切棘手纷争。她幼年曾遭遗弃、由绒翼龙抚养长大，因此在野性与人性之间长期挣扎；直至深渊大战中挚爱的妹妹葵可牺牲，沉痛的爱与克制令她彻底觉醒古名「武卡（超越）」，成为六英杰最后的拼图。
quote:
  text: 愤怒只会让人失控，唯有驾驭心中的狂风，才能真正守护所爱之人。
  source: 恰斯卡 · 第五章主线语录
infobox:
  身份: 花羽会调停人 / 纳塔六英杰之一
  归属: 花羽会（纳塔）
  古名: "武卡（Vuka · 意为「超越」，见[[夜神之国与古名]]）"
  神之眼: "风（见[[神之眼]]）"
  关键羁绊: 葵可（妹妹）、绒翼龙养母、[[玛薇卡]]、[[欧洛伦]]、[[伊法]]、[[旅行者]]
  初登场: 第五章·第一幕《荣花与炎日之途》
quests:
  - name: 第五章·第四、五幕《命定将焚的虹光》《炽烈的还魂诗》
    type: 魔神任务
    role: 核心主角（深渊大战失亲之痛与最终觉醒为六英杰）
  - name: 部落纪闻·花羽会《枪与翼》
    type: 部落纪闻
    role: 核心主角（直面绒翼龙养母故去与驯龙往事）
references:
  - label: 中文原神Wiki - 恰斯卡
    url: https://wiki.biligame.com/ys/恰斯卡
  - label: Genshin Impact Wiki - Chasca
    url: https://genshin-impact.fandom.com/wiki/Chasca
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 绒翼龙抚养的「半龙之女」

恰斯卡的童年充满着原始而残酷的传奇色彩。年幼的她曾因罹患受深渊侵蚀的怪病而被原生家庭遗弃于荒野之中，却奇迹般地被一只仁慈的**绒翼龙母龙**救下并视如己出，与幼龙们一同在悬崖绝壁间学会了生存与狩猎。

后来，她被一对善良的花羽会人类夫妇收养，成为了妹妹**葵可**的姐姐。然而回归人类社会的过程充满荆棘：长期在龙群中形成的野性直觉与体内残留的深渊狂躁因子，让她一度极易陷入失控与争斗之中，令旁人敬而远之。唯有妹妹葵可毫无畏惧地接纳她、温柔安抚她，并教导她如何体味人类世界的爱与克制。

长大后的恰斯卡将这股锋利的力量化为秩序的准绳，成为了花羽会鼎鼎大名的「**调停人**」——无论多么激烈的部族械斗或恩怨纠纷，只要恰斯卡踏风而来，一切喧嚣皆会归于平静。

## 葵可的牺牲与「超越」之名的觉醒

在魔神任务《命定将焚的虹光》那场席卷纳塔全境的惨烈深渊入侵战中，六英杰的觉醒始终独缺恰斯卡一人。为了掩护受困的民众与战友，年轻而勇敢的**葵可**在战场重伤垂危，于姐姐的怀抱中含笑告别。

挚爱妹妹的离去几乎引爆了恰斯卡体内沉睡多年的深渊狂躁与灭顶怒火。然而在理智濒临吞噬的绝境边缘，葵可临终前温柔的叮嘱与人类家庭赋予她的爱意拉住了她——恰斯卡没有被仇恨与疯狂支配，而是**超越了本能的暴戾与生死之痛**，在悲恸的泪水中以最清明的意志完成了古名「**武卡（超越）**」的最终觉醒。

随着第六位英杰归位，纳塔六英杰全员齐聚，将无尽信念汇聚给火神[[玛薇卡]]，一举扭转了覆盖纳塔天穹的深渊战局。

## 飞越伤痛的蓝天

在部落纪闻《枪与翼》中，恰斯卡回到昔日成长的山谷，在粉碎妄图强行操控绒翼龙飞行工具的野心家阴谋后，也得以陪伴年迈的绒翼龙养母走完生命最后一程。跨越了人族与龙族的隔阂、经历了生离与死别，恰斯卡终于真正与自己的身世和解，如自由的绒翼龙般巡守着纳塔的湛蓝长空。

> [!LORE]
> 恰斯卡是纳塔六英杰中最后一位觉醒者。她的觉醒并非源于胜利的狂喜，而是源于直面至亲逝去后依然守住理智与大爱的「超越」——这份沉重而克制的力量，正是纳塔得以战胜深渊的关键一环。
`,qv=`---
id: chevreuse
title: 夏沃蕾
subtitle: 明律决罚 · 枫丹特巡队队长
englishName: Chevreuse
category: characters
region: 枫丹
era: 现世
status: 活跃（枫丹特巡队队长）
aliases:
  - 明律决罚
  - 夏沃蕾队长
tags:
  - 枫丹
  - 特巡队
  - 律法与正义
featured: false
summary: 枫丹精锐武装部门「特巡队」的队长，手持铳枪、性情冷峻果决。她因父亲早年蒙冤入狱的往事而对律法的公正性怀有近乎严苛的审视，在心中秉持着不容动摇的「正义」底线，令枫丹的法外狂徒闻风丧胆。
quote:
  text: 法律的条文或许存在盲区，但心中的「正义」绝不允许被玷污。
  source: 夏沃蕾 · 角色语录
infobox:
  身份: 枫丹特巡队队长
  归属: 枫丹特巡队（沫芒宫直属武装部门）
  神之眼: "火（见[[神之眼]]）"
  关键羁绊: 多纳旺（父）、[[千织]]、[[芙宁娜]]、[[克洛琳德]]、[[旅行者]]
  初登场: 活动剧情《蔷薇与铳枪》
quests:
  - name: 活动剧情《蔷薇与铳枪》
    type: 限时剧情
    role: 核心主角（追查「双铳枪」复仇案真相）
references:
  - label: 中文原神Wiki - 夏沃蕾
    url: https://wiki.biligame.com/ys/夏沃蕾
  - label: Genshin Impact Wiki - Chevreuse
    url: https://genshin-impact.fandom.com/wiki/Chevreuse
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 灰河阴影与父亲的教诲

夏沃蕾出身于并不富裕的家庭，其父**多纳旺**曾是枫丹特巡队的前任成员，却因一场牵连权贵的构陷而被判有罪，最终被流放至梅洛彼得堡。自幼背负「罪犯之女」污名的夏沃蕾，在冷眼与孤立中成长起来，也比常人更早见识到繁华枫丹廷表象之下的灰暗与不公。

多纳旺在入狱前留给女儿的并非仇恨，而是对枪械技艺的严苛训练以及「分辨善恶、坚守底线」的信念。年少的夏沃蕾咬牙通过严苛考核，以无懈可击的实力进入特巡队并晋升为队长，专门处理最为棘手、危险的重案要犯。

## 统领「问题精锐」的铁腕队长

特巡队汇集了许多出身灰河、性格桀骜甚至曾游走于法律边缘的能人异士。夏沃蕾从不以出身论英雄，而是以极高的专业标准与冷峻威严将这群「不守常规」的队员凝聚成枫丹最锋利的执法利刃。

在活动剧情《蔷薇与铳枪》中，夏沃蕾受命调查一桩模仿畅销小说《两个铳枪手》的连环复仇枪击案。在层层剥茧抽丝、锁定复仇者巴蒂斯特与幕后元凶莫里斯的过程中，她展现出了极其敏锐的刑侦直觉，以及面对「法理与私仇」冲突时的冷静决断：即便对受害者的苦难深表同情，她也绝不容许私刑凌驾于正义与秩序之上。

## 冷面之下的反差爱好

褪去执法时的森严气场，私下的夏沃蕾有着意外质朴的一面：她钟爱油炸食品、肉馅卷等高热量快餐（并戏称这是高强度执勤后的必要补给），同时也是通俗侦探与冒险小说的忠实读者，常从书页中揣摩犯罪心理。

> [!LORE]
> 夏沃蕾将「正义」视作必须用自身力量捍卫的准则而非空洞口号。她常说，之所以紧紧握住手中的铳枪，是因为只有手握足以制衡罪恶的力量，善意才不至于在世间显得脆弱无力。
`,Bv=`---
id: chiori
title: 千织
subtitle: 「千织屋」老板 · 旅居枫丹的稻妻传奇服装设计师
englishName: Chiori
category: characters
region: 稻妻
era: 现世
status: 现世活跃（于枫丹廷经营「千织屋」）
aliases:
  - 鸣雷的裁锦师
  - 千织小姐
tags:
  - 稻妻
  - 枫丹
  - 服装设计
  - 千织屋
featured: false
summary: 出身稻妻、旅居枫丹的传奇服装设计师，枫丹廷高定名店「千织屋」老板。性格犀利干练、绝不向世俗权威与陈旧审美妥协，常将无礼客商直接扔出店外，却在冷峻外表下珍视着真挚情义与匠人初心。
quote:
  text: 衣服是穿在自己身上的，凭什么要按别人的眼光来裁剪？
  source: 千织 · 丝切铗之章
infobox:
  身份: 服装设计师 / 「千织屋」老板
  出身: 稻妻（现常驻枫丹廷）
  神之眼: "岩（见[[神之眼]]）"
  代表成就: 以融合稻妻织艺与枫丹剪裁的设计引领枫丹时尚潮流
  关键羁绊: "[[绮良良]]、娜维娅、夏沃蕾、林尼与琳妮特、绫（稻妻旧友）、[[旅行者]]"
  初登场: 蔷薇与铳枪（枫丹电影节活动）
quests:
  - name: 丝切铗之章·第一幕《当他们谈起今夜》
    type: 传说任务
    role: 主角（粉碎竞争对手抹黑阴谋，于枫丹时装周重申设计初心）
  - name: 蔷薇与铳枪
    type: 限时活动
    role: 关键盟友（担任剧组服装设计师，协助解开悬案）
references:
  - label: 中文原神Wiki - 千织
    url: https://wiki.biligame.com/ys/%E5%8D%83%E7%BB%87
  - label: Genshin Impact Wiki - Chiori
    url: https://genshin-impact.fandom.com/wiki/Chiori
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 叛出旧俗的稻妻裁缝

千织出身于稻妻一个经营布料生意的传统家庭。自幼痴迷于织布与剪裁的她，却天生反骨、极度厌恶稻妻旧式服饰行业中论资排辈的保守风气与死板礼教。别人认为衣裳应当迎合贵胄与传统的条条框框，千织却坚持服装应当解放穿衣者的个性与锋芒。

不甘于在拘束的环境中埋没才华，年轻的千织毅然带着一身精湛的稻妻织锦手艺，在锁国令前远渡重洋来到繁华浪漫的枫丹白手起家。凭借敏锐的审美、凌厉的剪裁以及独树一帜的东方神韵，她在枫丹廷创立的「千织屋」迅速跻身时尚界顶流，成为令枫丹贵族与演艺名流趋之若鹜的传奇品牌。

## 雷厉风行的毒舌匠人

在枫丹的商业圈中，千织的名声同样「如雷贯耳」——不仅因为她的设计价值千金，更因为她从不惯着任何居高临下的权贵。面对试图用摩拉或头衔指手画脚、羞辱工匠心血的傲慢客人，千织从来懒得虚与委蛇，而是直接一脚将对方连人带礼貌扔出千织屋大门（以至于枫丹警备队对此早已见怪不怪）。

然而，在毒舌犀利与「只谈效率」的商业外衣之下，千织其实极重情义。她亲手为跨越七国送快递的稻妻同乡[[绮良良]]量身定制了一套兼具灵动与华美的和风工装；在枫丹，她也与刺玫会会长娜维娅、特巡队队长夏沃蕾以及魔术师兄妹林尼、琳妮特结下了深厚友谊，总在朋友需要帮助时嘴硬心软地挺身而出。

## 枫丹时装周与不忘初心

在传说任务《当他们谈起今夜》中，千织遭遇了竞争对手于特的恶意商业抹黑与偷窃设计风波，对方的后台甚至企图通过舆论彻底毁掉「千织屋」。面对步步紧逼的算计，千织没有选择妥协或退让，而是与[[旅行者]]、[[绮良良]]以及枫丹友人联手反击，在万众瞩目的枫丹时装周上以颠覆传统的绝美秀场彻底击碎了对手的阴谋。

这场风波也让千织重新回望了当年在稻妻与旧友「绫」并肩追梦的青春往事——昔日好友因现实妥协而渐行渐远，而千织始终紧握着那把名为「自我」的剪刀，用一针一线向世界证明：**真正的匠心，永远属于敢于忠于内心的自由灵魂。**
`,Rv=`---
id: chongyun
title: 重云
subtitle: 驱邪世家方士 · 纯阳之体拥有者
englishName: Chongyun
category: characters
region: 璃月
era: 现世
status: 活跃于璃月各地行游驱邪
aliases:
  - 纯阳方士
  - 小重云
tags:
  - 璃月
  - 方士
  - 纯阳之体
  - 驱邪
summary: 出身璃月驱邪方士世家的少年，因身怀罕见的「纯阳之体」而令一切妖邪望风而逃。他严于律己、心性纯良，立志不靠体质优势、仅凭真材实料的方术成为独当一面的方士，亦是申鹤的外甥。
quote:
  text: 驱邪伏魔乃方士本分，可为什么妖邪总在我拔剑前就自己逃走了呢……
  source: 重云 · 角色语音
infobox:
  身份: 驱邪方士世家传人
  体质特征: 天生「纯阳之体」
  神之眼: 冰（见[[神之眼]]）
  关键羁绊: "[[申鹤]]（小姨）、[[行秋]]（挚友）、[[香菱]]、[[胡桃]]"
  初登场: 邀约事件·第一辑《寻妖觅邪记》
quests:
  - name: 邀约事件·第一辑《寻妖觅邪记》
    type: 邀约事件
    role: 主角（试炼驱邪与克制纯阳之体）
  - name: 游水酝诗籍
    type: 限时活动剧情
    role: 重要角色（与米卡等人结伴参加蒙德璃月诗歌大会）
references:
  - label: 中文原神Wiki - 重云
    url: https://wiki.biligame.com/ys/重云
  - label: Genshin Impact Wiki - Chongyun
    url: https://genshin-impact.fandom.com/wiki/Chongyun
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「纯阳之体」的恩赐与烦恼

重云生于璃月世代相传的驱邪方士家族，自幼苦修符箓、剑诀与阵法。然而命运与他开了一个颇具讽刺意味的玩笑：他天生拥有极其罕见的「纯阳之体」，体内充盈的至阳之气仿佛天然的辟邪光环，只要他走近闹鬼之处，寻常鬼魅妖邪便会瞬间魂飞魄散、望风而逃。

对旁人而言，这无疑是梦寐以求的天赋；但对认真耿直的重云来说，这却是最大的心病。从未亲眼见过一只真正妖魔的他，始终担心自己只是「靠体质蒙混过关」，并非合格的方士。因此，他更加苛刻地要求自己，拒绝依赖纯阳之气，执着地搜寻足以直面自己的强大妖邪，期盼有朝一日能凭借真正的方术将其降伏。

## 清心静气与「失控」的危机

纯阳之体不仅赶走了妖邪，也让重云的日常起居充满忌讳。一旦情绪过度激动、沐浴热水、暴晒烈日，或是误食辛辣燥热的食物，他体内的阳气便会瞬间爆发，导致原本沉稳内敛的少年性情大变——变得极度亢奋、胡言乱语，甚至曾在大闹万民堂时跳上桌子替全场买单，事后却完全不记得自己的失态之举。

为了平复阳气，重云常年随身携带自制的清凉冰棍，饮食严格遵循「清淡冷食」原则，也因此每每被挚友[[行秋]]以假情报戏弄、或被[[香菱]]研发的绝云椒椒新菜逼入绝境。尽管如此，重云心性宽厚纯真，从不真正记恨朋友，反而将这段跌跌撞撞的友谊视为珍宝。

## 驱邪世家的隐秘血脉

在重云的家族谱系中，藏着一段曾令家族讳莫如深的往事。与[[旅行者]]一同经历群玉阁重建风波后，重云意外发现，那位常年隐居绝云间、在仙人[[闲云|留云借风真君]]门下修行的白发女子[[申鹤]]，竟是自己同宗的「小姨」。

两人的体质宛如命运的一体两面：重云身怀驱散万邪的「纯阳之体」，申鹤则背负令世人畏惧的「孤辰劫煞」之命。随着申鹤逐步回归人间烟火，重云也以温和真诚的态度接纳了这位疏离世俗的小姨，在璃月港的节庆与日常中，共同补全了家族离散多年的亲情缺口。

> [!LORE]
> 在璃月的方士与仙家体系中，降魔护法通常由[[五夜叉与业障|护法夜叉]]与仙人承担；而如重云家族这般的凡人方士，则负责清扫人间残余的零星邪祟。重云执着于以凡人之躯钻研方术，本身也是璃月「人治时代」凡人自立自强的缩影。
`,Mv=`---
id: citlali
title: 茜特菈莉
subtitle: 白星黑曜 · 烟谜主活了数百年的「黑曜石奶奶」
englishName: Citlali
category: characters
region: 纳塔
era: 数百年前至今
status: 活跃（烟谜主传奇大萨满）
aliases:
  - 黑曜石奶奶
  - 白星黑曜
  - 茜特菈莉奶奶
tags:
  - 纳塔
  - 烟谜主
  - 长生者
  - 萨满与占卜
  - 夜神之国与古名
featured: false
summary: 纳塔「烟谜主」部落最负盛名的传奇大萨满，世人敬畏地尊称她为「黑曜石奶奶」。她拥有少女般的外貌却已活过数百年岁月，精通占卜、通灵与织卷之术；平日里毒舌易怒、酷爱宅在家中喝酒看轻小说，实则内心柔软孤寂，始终以笨拙却深沉的方式守护着孙辈欧洛伦与纳塔众生。
quote:
  text: 长生才不是什么值得羡慕的恩赐……不过是眼睁睁看着珍视的人一个个走在前面罢了。
  source: 茜特菈莉 · 角色与剧情语录
infobox:
  身份: 烟谜主大萨满（传奇占卜师与织卷大师）
  归属: 烟谜主（纳塔）
  年龄: 逾二百岁（因特殊体质与秘术获得漫长寿命）
  神之眼: "冰（见[[神之眼]]）"
  随身秘偶: 伊兹帕帕、茜特菈琳
  关键羁绊: "[[欧洛伦]]（孙辈）、[[旅行者]]、[[希诺宁]]、[[玛薇卡]]、维茨林（昔日织卷对手与故友）"
  初登场: 第五章·第三幕《镜与谜烟的彼方》
quests:
  - name: 第五章·第三至五幕（至《炽烈的还魂诗》）
    type: 魔神任务
    role: 核心主角（协助沟通夜神、为旅行者织卷与守护纳塔）
  - name: 部落纪闻·烟谜主《流淌着色彩的回忆》
    type: 部落纪闻
    role: 核心主角（直面故友维茨林逝去的孤寂与七彩织卷传承）
references:
  - label: 中文原神Wiki - 茜特菈莉
    url: https://wiki.biligame.com/ys/茜特菈莉
  - label: Genshin Impact Wiki - Citlali
    url: https://genshin-impact.fandom.com/wiki/Citlali
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 令人闻风丧胆的「黑曜石奶奶」

在神秘莫测的「烟谜主」部落中，大萨满茜特菈莉几乎是活着的传奇。数百年来，她凭借冠绝纳塔的占卜、魂灵沟通与「织卷」秘术，为部族化解了数不清的危机，也因此赢得了令老幼皆肃然起敬的尊号——**「黑曜石奶奶」**。

然而，若真正敲开她那扇堆满书籍与酒瓶的家门，便会发现这位威严大萨满极具反差的一面：她极其讨厌麻烦的社交，常常穿着睡衣宅在家中一边痛饮蜜酿、一边沉迷来自稻妻八重堂的浪漫轻小说，偶尔情绪上头还会对着空气与两只秘偶「茜特菈琳」「伊兹帕帕」碎碎念。对于自己悉心拉扯大的孙辈[[欧洛伦]]，她总是嘴上骂骂咧咧、威胁要「打断他的腿」，却在对方陷入危险时比任何人都焦急拼命。

## 长生者的孤寂与织卷传承

之所以极力与普通人保持距离，源于茜特菈莉背负了数百年的沉重孤独。作为凡人出身却拥有远超常人寿命的长生者，她亲眼目送过一代又一代挚友、同门与敬爱之人老去、化作[[夜神之国与古名|夜神之国]]中的回忆，唯有自己停留在少女的容颜里不断告别。

在烟谜主部落纪闻中，昔日与她比拼织卷技艺的旧敌之谜再度浮现。当跨越百年的秘密揭开、尘封的遗恨与思念得以释怀，茜特菈莉终于向[[旅行者]]敞开了尘封已久的心扉——因为同样背负漫长旅途、不会轻易因短暂岁月消逝的[[旅行者]]，是极少数能让她不必害怕「很快就要告别」的特别存在。

## 沟通夜神与见证「希望」

在魔神任务《镜与谜烟的彼方》与《炽烈的还魂诗》中，茜特菈莉扮演了不可或缺的智囊与通灵桥梁：
- 她与[[希诺宁]]紧密合作，凭借对灵魂与星辰命运的深刻理解，协助将[[旅行者]]的记忆铭刻进夜神之国，完成了锻造古名「杜麦尼（希望）」的关键仪式；
- 她在深渊决战前夕敏锐预见了火神[[玛薇卡]]可能面临的死亡命运，竭尽全力寻找改写命数的契机，直到[[卡皮塔诺]]以惊天一局替火神破除了死之规则，她才终于长舒了一口气。

> [!LORE]
> 茜特菈莉在角色语音与剧情中对[[旅行者]]流露出极罕见的信任与依恋——她甚至破例将自家大门的钥匙交给了旅行者，这对向来筑起高墙保护自己免受离别之苦的「黑曜石奶奶」而言，已是跨越数百年孤寂后的莫大托付。
`,Lv=`---
id: clorinde
title: 克洛琳德
subtitle: 秉烛狝影 · 枫丹最强的代理决斗代理人
englishName: Clorinde
category: characters
region: 枫丹
era: 现世
status: 活跃（枫丹代理决斗代理人 / 逐影猎人传人）
aliases:
  - 秉烛狝影
  - 最强代理决斗代理人
tags:
  - 枫丹
  - 代理决斗代理人
  - 逐影猎人
  - 罪人舞步旋
featured: false
summary: 枫丹未尝败绩的最强代理决斗代理人，同时也是古老组织「逐影猎人」剑术与信念的当代传人。她沉默寡言、剑出如电，曾因职责被迫在名誉决斗中亲手终结挚友娜维娅之父卡雷斯的性命，背负多年心结后终与挚友重归于好。
quote:
  text: 若你已决定以剑捍卫自己的「名誉」，便拔出武器吧。
  source: 克洛琳德 · 角色语录
infobox:
  身份: 枫丹代理决斗代理人 / 逐影猎人传人
  归属: 沫芒宫司法体系（代理决斗制度）
  神之眼: "雷（见[[神之眼]]）"
  师承: 佩特罗妮拉（逐影猎人导师）
  关键羁绊: "[[娜维娅]]、卡雷斯、[[芙宁娜]]、[[莱欧斯利]]、[[旅行者]]"
  初登场: 第四章·第二幕《仿若无因飘落的轻雨》
quests:
  - name: 第四章·第二至五幕（至《罪人舞步旋》）
    type: 魔神任务
    role: 关键盟友（护卫与协助镇守胎海闸门）
  - name: 迅捷剑之章·第一幕《夜色静默》
    type: 传说任务
    role: 主角（桌上剧团冒险与逐影猎人传承）
references:
  - label: 中文原神Wiki - 克洛琳德
    url: https://wiki.biligame.com/ys/克洛琳德
  - label: Genshin Impact Wiki - Clorinde
    url: https://genshin-impact.fandom.com/wiki/Clorinde
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 逐影猎人的传承与不败剑锋

克洛琳德自幼师从古老的「**逐影猎人**」传人佩特罗妮拉，在荒野与魔物狩猎中磨砺出了凌厉致命的剑术与极度冷静的心志。五百年前的灾厄之后，逐影猎人逐渐淡出历史舞台，而克洛琳德将这份守护人类、斩除暗影的技艺带入了枫丹的司法体系，成为欧庇克莱歌剧院最负盛名的**代理决斗代理人**。

在枫丹的律法中，被告可放弃辩护而申请「名誉决斗」，若能击败代理决斗代理人便可免于审判。由于克洛琳德实力深不可测且从未败北，她的名字本身便成为了枫丹廷对心存侥幸者的最大震慑——许多企图钻法律空子的罪犯，一听闻对手是克洛琳德，往往立刻放弃决斗选择认罪。

## 无法逃避的决斗与挚友心结

克洛琳德的职业生涯中背负着一段沉重往事。幼年时，她与刺玫会千金[[娜维娅]]是最亲密无间的玩伴，卡雷斯亦视她如半个女儿。然而在三年前的那场案件中，被构陷的卡雷斯为了保护女儿免受幕后黑手威胁，主动选择了向克洛琳德发起不留退路的名誉决斗。

面对昔日长辈赴死的决意，克洛琳德必须恪守职责与对手的尊严，在剑光交错间亲手结束了卡雷斯的生命，并接受了他临终托付——暗中照看[[娜维娅]]。此后数年，克洛琳德默默承受着世人非议与挚友的疏离，却始终在危急时刻挺身护住娜维娅。直到少女失踪案真相大白、白淞镇浩劫之后，两人终于彻底解开心结，重拾昔日的信任与情谊。

## 静默护卫与「桌上剧团」主持人

在[[罪人舞步旋]]之前，克洛琳德长期担任[[芙宁娜]]的贴身护卫，见证了这位孤独「水神」在人前人后的点滴；在梅洛彼得堡胎海失控之际，她亦与[[莱欧斯利]]并肩死守闸门。

而在令人意外的私下生活里，这位不苟言笑的决斗代理人竟是「**桌上剧团**」（类似桌面角色扮演游戏）的资深主持人。在传说任务《夜色静默》中，她以一场精心构筑的冒险故事，与[[娜维娅]]、[[林尼]]、[[芙宁娜]]及[[旅行者]]一同寻回了逐影猎人代代相传的宝藏与初心。

> [!LORE]
> 佩特罗妮拉当年留给克洛琳德的并非无尽的复仇执念，而是一句简单却沉重的教诲：逐影猎人握剑并非为了沉浸于黑暗，而是为了守护身后的微光，并终有一天能安心享受平静的生活。
`,Dv=`---
id: collei
title: 柯莱
subtitle: 道成林见习巡林员 · 走出魔鳞病阴影的重生少女
englishName: Collei
category: characters
region: 须弥
era: 现世
status: 现世活跃（任职于道成林化城郭，魔鳞病已痊愈）
aliases:
  - 萃念初蘖
  - 小柯莱
tags:
  - 须弥
  - 魔鳞病
  - 巡林员
  - 蒙德羁绊
featured: false
summary: 须弥道成林化城郭的见习巡林员，提纳里的徒弟。幼年身患绝症「魔鳞病」，更曾遭愚人众「博士」一伙拿去做魔神残渣实验；逃往蒙德受安柏拯救与赛诺封印后重返须弥，最终在纳西妲净化世界树后彻底痊愈、迎来新生。
quote:
  text: 我也想成为像安柏和提纳里师傅那样，能够照亮别人黑暗的人！
  source: 柯莱 · 角色故事
infobox:
  身份: 道成林见习巡林员
  过往经历: 魔鳞病患者 / 曾遭[[愚人众]]「博士」部下巴拿巴进行魔神残渣实验 / 蒙德流亡
  神之眼: "草（决心克服恐惧、保护他人之际觉醒，见[[神之眼]]）"
  身体状况: "因[[世界树]]清除[[禁忌知识]]，魔鳞病已彻底根治"
  关键羁绊: "[[提纳里]]（师父）、安柏（挚友与引路人）、[[赛诺]]（救命恩人）、[[旅行者]]、砂糖"
  初登场: 第三章·第一幕《穿越烟帷与暗林》（最早登场于官方漫画《原神》）
quests:
  - name: 第三章·第一幕《穿越烟帷与暗林》
    type: 魔神任务
    role: 关键同伴（在化城郭照料旅行者，展现巡林员的成长）
  - name: 风花的呼吸（蒙德风花节）
    type: 限时活动
    role: 核心主角（重返蒙德与安柏重逢，结识砂糖并彻底与过去和解）
references:
  - label: 中文原神Wiki - 柯莱
    url: https://wiki.biligame.com/ys/%E6%9F%AF%E8%8E%B1
  - label: Genshin Impact Wiki - Collei
    url: https://genshin-impact.fandom.com/wiki/Collei
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 魔鳞病与愚人众的漆黑童年

柯莱的童年曾被无尽的苦难与绝望笼罩。出生在须弥的她年幼时便不幸罹患绝症「魔鳞病」（一种皮肤生出灰暗硬鳞、肢体逐渐麻木枯竭的怪病，实为[[世界树]]遭受[[禁忌知识]]侵蚀后在须弥人身上的映射）。

走投无路的母亲轻信了[[愚人众]]的虚假承诺，将年幼的柯莱送入了愚人众第二席「博士」多托雷麾下医生巴拿巴的手中。等待她的并非救治，而是惨无人道的人体实验——巴拿巴向她体内强行注入「魔神残渣」以检验能否压制魔鳞病。在暗无天日的实验折磨中，无数同龄孩童接连惨死，唯有柯莱凭借惊人意志逃离了魔窟，带着体内随时可能失控暴走的漆黑魔神之力一路流亡至异国蒙德。

## 蒙德的炽热星火与封印新生

刚到蒙德时，满怀戒备、厌恶世界甚至厌恶自己的柯莱如同一只竖起尖刺的孤兽（详见官方漫画前传）。改变她命运的，是西风骑士团开朗炽热的侦察骑士——**安柏**。

安柏毫无保留的善意、热情与不离不弃的信任，一点点融化了柯莱冰封的心防。尽管柯莱一度因复仇诱发体内魔神残渣失控，险些铸成大错，但在安柏、凯亚、丽莎的拼死守护下，赶赴蒙德的须弥大风纪官[[赛诺]]动用古老秘术成功将她体内的魔神残渣彻底封印。自此，柯莱将安柏视作人生中第一道光，带着对善良的向往随赛诺回到故乡须弥。

## 化城郭的蜕变与彻底痊愈

回到须弥后，赛诺将柯莱托付给好友[[提纳里]]照料。在道成林化城郭安静而温暖的氛围里，柯莱拜提纳里为师，从一字不识开始刻苦读书写字、学习巡林知识与草药医理，甚至亲手缝制了象征思念安柏的玩偶「柯里安巴」。面对依旧时不时发作的魔鳞病与偶尔浮现的梦魇，她咬牙坚持，并最终在挺身救人的那一刻获得了草元素[[神之眼]]。

在须弥魔神任务尾声，随着[[纳西妲]]与[[旅行者]]彻底净化[[世界树]]中的[[禁忌知识]]，折磨须弥数百年的魔鳞病在一夜间烟消云散，柯莱多年的顽疾也奇迹般彻底痊愈。在后来的蒙德风花节《风花的呼吸》中，早已脱胎换骨的柯莱重返蒙德与安柏紧紧相拥，更以过来人的温柔鼓励了内向的炼金术士砂糖——曾经蜷缩在黑暗里的女孩，终于长成了能够温暖他人的耀眼阳光。
`,Gv=`---
id: columbina
title: 哥伦比娅
subtitle: 「少女」 · 原愚人众第三席与「空月」的眷属
englishName: Columbina
category: characters
region: 挪德卡莱
era: 跨越古老月神时代至现世
status: 现世（脱离愚人众 / 置身挪德卡莱空月之歌核心）
aliases:
  - 少女（原愚人众执行官第三席代号）
  - 哥伦比娅·海珀塞莱尼亚（Columbina Hyposelenia）
  - 月之少女
  - 库塔尔（霜月之子古称关联）
tags:
  - 挪德卡莱
  - 愚人众执行官
  - 空月之歌
  - 三月女神
  - 世界观核心
featured: true
summary: 原愚人众执行官第三席，代号「少女」，亦被称为「月之少女」。她始终轻闭双眸、面覆精致蕾丝眼罩，举止空灵轻柔、常在静谧中低声吟唱，却蕴藏着令同僚执行官都深感忌惮的莫测神性。脱离愚人众后，她现身于挪德卡莱「空月之歌」的命运中心，与提瓦特远古「三月女神」、虚假之天以及时间与星空的终极博弈紧密相连。
quote:
  text: 听呀……月光落下的时候，时间也会轻轻唱起摇篮曲。
  source: 哥伦比娅 · 相关剧情与PV意象
infobox:
  身份: "「月之少女」 / 原[[愚人众]]执行官第三席「少女」"
  全称关联: 哥伦比娅·海珀塞莱尼亚（Hyposelenia）
  归属: "现与[[挪德卡莱]]月神信仰体系深度羁绊（原隶属[[愚人众]]）"
  神性本质: 与远古「三月女神」及新月/空月权能相连的至高非人存在
  核心羁绊: "[[菈乌玛]]、[[旅行者]]、[[阿蕾奇诺]]、[[达达利亚]]、「木偶」桑多涅、[[法尔伽]]"
  初登场: PV《冬夜愚戏》（正篇初登场于《空月之歌》主线）
quests:
  - name: 空月之歌·主线篇章
    type: 魔神任务
    role: 核心主角（挪德卡莱月神权能、霜月之子信仰与苍穹博弈的核心人物）
references:
  - label: 中文原神Wiki - 哥伦比娅
    url: https://wiki.biligame.com/ys/哥伦比娅
  - label: Genshin Impact Wiki - Columbina
    url: https://genshin-impact.fandom.com/wiki/Columbina
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 令诸执行官忌惮的神秘「少女」

早在《冬夜愚戏》PV 中，伏于「女士」冰棺之上轻声吟唱安魂曲的哥伦比娅，便以其圣洁而又诡谲的反差气质震撼了无数观者。作为[[愚人众]]执行官中位列前三、拥有堪比神明之力的**原第三席「少女」**，她从未展现过张扬的暴戾，却令几乎所有同僚都心生莫名警觉：
- 好战成痴的「公子」[[达达利亚]]坦言对她的排名感到不解，本能地不敢轻易向她发起挑战；
- 「流浪者」评价她看似无知、迟钝、任何时刻都显得毫无防备，若以寻常良知去揣度她必将万劫不复；
- 「仆人」[[阿蕾奇诺]]则称她是一位极为「特别」的存在，若向她提问，往往会得到出乎意料、难以用常理捉摸的回答。

## 从愚人众叛离与「空月」的真相

在《空月之歌》篇章拉开帷幕前，至冬突降最高级别的「苍白之星」敕令，动员各方力量前往[[挪德卡莱]]追寻脱离组织掌控的哥伦比娅。随着[[旅行者]]踏入挪德卡莱的霜雪与银月之下，这位神秘少女的真实面貌逐渐浮出水面：

她绝非寻常人类，而是与提瓦特创世之初的古老**「三月女神」**（恒月、霜月、虹月）以及破碎于「虚假之天」之外的新月权能紧密相连的「**月之少女**」。在[[挪德卡莱]]，「霜月之子」部族世代敬奉的古老月神信仰，其源头与现世回响皆汇聚于哥伦比娅一身——然而面对凡人倾注的狂热祈愿与至冬冰之女皇的宏大棋局，处于神性与人性夹缝之间的她，却在漫长岁月中承受着力量流逝与存在被世界排斥的孤独。

## 星空、时间与提瓦特的终局线索

在《空月之歌》波澜壮阔的叙事中，哥伦比娅不仅是各方势力（愚人众执行官、霜月之子、执灯人乃至深渊五罪人「猎月人」）争夺与围绕的核心，更成为了串联起[[天理与四影|原初之神与四影]]、古龙文明与提瓦特「虚假之天」裂痕的关键枢纽。

在与[[旅行者]]的相处中，这位原本超然物外、仿佛随时会消散于月光中的少女，逐渐显露出纯粹、好奇甚至带着一丝天真执拗的柔软心性。她不再甘于充当神明秩序或庞大阴谋下的棋子，而是开始在银月与星海的交界处，追寻属于自己的名字、归宿与守护提瓦特众生的道路。

> [!LORE]
> 哥伦比娅的称号「海珀塞莱尼亚（Hyposelenia）」意指「月下之灵」，其服饰与羽翼意象暗合古代天使（仙灵先祖）与月神的神圣图腾。她的觉醒与抉择，标志着提瓦特主线正式迈入直面苍穹真相的终章序幕。
`,Uv=`---
id: cyno
title: 赛诺
subtitle: 须弥教令院大风纪官 · 承载赫曼努比斯神力的裁决者
englishName: Cyno
category: characters
region: 须弥
era: 现世
status: 现世活跃（复任须弥教令院大风纪官）
aliases:
  - 缄秘的裁遣
  - 赛诺大人
tags:
  - 须弥
  - 教令院
  - 大风纪官
  - 赫曼努比斯
  - 缄默之殿
featured: false
summary: 须弥教令院铁面无私的「大风纪官」，身负古沙漠祭司「赫曼努比斯」的伟大神灵之力。执法时令违规学者闻风丧胆，私下却痴迷七圣召唤与冷笑话；曾毅然流亡沙漠策划营救纳西妲，并于决斗后继承完整神力、弥合沙漠与雨林隔阂。
quote:
  text: 违背秩序与良知之人，无论逃到沙海尽头，都将迎来裁决。
  source: 赛诺 · 第三章《赤土之王与三朝圣者》
infobox:
  身份: 须弥教令院大风纪官
  所属学派: 素论派出身 / 现执掌教令院风纪官体系
  神灵传承: 古赤王时代祭司「赫曼努比斯」之力（后完整继承）
  神之眼: "雷（见[[神之眼]]）"
  关键羁绊: "[[提纳里]]（至交）、[[柯莱]]、[[艾尔海森]]、[[赛索斯]]、居勒什（养父兼导师）、[[纳西妲]]"
  初登场: 第三章·第三幕《迷梦与空幻与欺骗》（最早登场于官方漫画《原神》）
quests:
  - name: 第三章·第三至五幕《迷梦与空幻与欺骗》至《虚空鼓动，劫火高扬》
    type: 魔神任务
    role: 核心主角（流亡沙漠、联合众人潜入教令院营救纳西妲）
  - name: 金狼之章·第一幕《沉沙归寂》
    type: 传说任务
    role: 主角（追查罐装知识走私案，直面旧友塔杰的牺牲与风纪官信念）
  - name: 金狼之章·第二幕《守诺者》
    type: 传说任务
    role: 主角（探访「缄默之殿」，与赛索斯决斗并继承完整赫曼努比斯神力）
references:
  - label: 中文原神Wiki - 赛诺
    url: https://wiki.biligame.com/ys/%E8%B5%9B%E8%AF%BA
  - label: Genshin Impact Wiki - Cyno
    url: https://genshin-impact.fandom.com/wiki/Cyno
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 令学者胆寒的「大风纪官」

赛诺是须弥教令院最高纪律机构风纪官的统领——**大风纪官**。他出身沙漠，早年被教令院素论派传奇导师居勒什收养并带入雨林成长，同时与沙漠深处鲜为人知的隐秘组织「缄默之殿」有着深刻渊源。

作为学术法纪的化身，赛诺在执法时冷峻寡言、雷厉风行，凡是触犯教令院六大罪（如私自研究人体演化、窃取禁忌知识、走私违禁罐装知识）的学者，无不闻「大风纪官」之名而丧胆。然而脱下执法者的威严外衣后，赛诺其实拥有极具反差萌的另一面：他是提瓦特最狂热的「七圣召唤」牌手之一，还是个热衷在严肃场合一本正经讲冷笑话——并且一定要把笑点从头解释一遍——的真诚老实人。

## 流亡沙海与净善宫营救

当大贤者阿扎尔暗中勾结[[愚人众]]「博士」、启动[[流浪者|正机之神]]造神计划并封锁风纪官调查权时，敏锐嗅出腐败气息的赛诺没有盲从上级，而是毅然主动辞去大风纪官之职、孤身流亡沙漠展开秘密调查。

在魔神任务第三章中，赛诺于阿如村与立场看似对立的书记官[[艾尔海森]]不期而遇，两人从最初剑拔弩张的试探与交锋，迅速在[[坎蒂丝]]与[[旅行者]]的见证下达成共识，联合[[迪希雅]]、[[妮露]]与拉赫曼等镀金旅团成员，精密策划了潜入须弥城、颠覆贤者统治、营救[[纳西妲]]的绝地反击。事成之后，赛诺不仅亲自将大贤者阿扎尔绳之以法，更在纳西妲执政的新须弥中复任大风纪官，守护着来之不易的学术清明。

## 赫曼努比斯神力与「缄默之殿」的和解

赛诺体内一直寄宿着来自[[赤王与花神|赤王]]时代伟大祭司——**「赫曼努比斯」**的强大神灵之力。在早年的官方漫画前传中，正是赛诺奔赴蒙德，动用古老秘法封印了[[柯莱]]体内的魔神残渣，并将她托付给挚友[[提纳里]]照料。

在传说任务第二幕《守诺者》中，赛诺的身世与赫曼努比斯的秘密彻底揭晓：原来当年将神力残片注入赛诺体内的，正是来自沙漠隐秘古族「缄默之殿」的先辈；而如今的缄默之殿继承人[[赛索斯]]体内，承载着赫曼努比斯的另一半神力。面对缄默之殿长老要求夺回完整神力的执念，赛诺与赛索斯在古老的决斗仪式中展开了一场赌上性命与信念的堂堂对决。

最终，赛诺凭借坚定不移的裁决意志赢得胜利，被折服的赛索斯主动将另一半神力交托给赛诺，令完整的赫曼努比斯之力在他体内苏醒。更重要的是，赛诺并未以武力压服缄默之殿，而是履行了导师居勒什生前的心愿，以真诚与平等打开了缄默之殿尘封百年的大门，让这支隐秘的沙漠传承重新与须弥教令院携手同行。
`,Hv=`---
id: dahlia
title: 塔利雅
subtitle: 西风教会助祭 · 风神巴巴托斯的教会代行人
englishName: Dahlia
category: characters
region: 蒙德
era: 现世
status: 活跃（西风教会助祭）
aliases:
  - 教会助祭
  - 风神的代行人
tags:
  - 蒙德
  - 西风教会
  - 温迪
  - 悖理
summary: 西风教会中圆滑通达、笑意盈盈的年轻助祭，也是风神[[温迪|巴巴托斯]]在教会中的「代行人」。他既擅长调解蒙德市民的琐碎纠纷、替总爱翘班的[[罗莎莉亚]]巧妙圆场，又是蒙德城内极少数知晓[[温迪]]真实神明身份的知情者，在蒙德危局与神明暗中布局之间扮演着关键的桥梁角色。
quote:
  text: 听风的指引，顺便喝上一杯——巴巴托斯大人的旨意，从来都不必那么死板嘛。
  source: 塔利雅 · 角色气质与蒙德剧情
infobox:
  身份: 西风教会助祭 / 风神[[温迪|巴巴托斯]]的代行人
  所属势力: 西风教会
  神之眼: "水（见[[神之眼]]）"
  特异之处: 极少数明确知晓吟游诗人[[温迪]]即为风神本尊的蒙德人
  关键羁绊: "[[温迪]]、[[罗莎莉亚]]、[[芭芭拉]]、[[琴]]、[[阿贝多]]、[[法尔伽]]"
  初登场: 间章·第四幕《悖理》
quests:
  - name: 间章·第四幕《悖理》
    type: 魔神任务
    role: 关键角色（协助温迪与骑士团化解蒙德审判与渗透危机）
references:
  - label: 中文原神Wiki - 塔利雅
    url: https://wiki.biligame.com/ys/%E5%A1%94%E5%88%A9%E9%9B%85
  - label: Genshin Impact Wiki - Dahlia
    url: https://genshin-impact.fandom.com/wiki/Dahlia
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 风神在人间的知己与代行人

在虔诚祈祷却大多无缘得见神明真容的西风教会中，助祭塔利雅是一个极其特殊的存在。与满怀崇敬却认不出吟游诗人真实身份的[[芭芭拉]]不同，塔利雅早已清楚地知道那个整天在酒馆里赊账弹琴的绿衣诗人[[温迪]]，正是蒙德子民世代敬仰的风之神**巴巴托斯**。

作为风神亲自认可的「教会代行人」，塔利雅并非高高在上的神权传声筒，反倒更像是温迪在蒙德城里最默契的「共犯」与知心酒友。他深谙风神「不以强权干涉人类、只借微风轻推命运」的行事风格，因此总能在最恰当的时机将温迪隐晦的授意化作合情合理的教会安排，既维护了教会的体面，又不违背蒙德的自由精神。

## 游刃有余的教会调解者

在西风教会的日常里，塔利雅以八面玲珑、温和幽默著称。无论是情绪激动的信徒求助、城中邻里的棘手纠纷，还是繁琐的仪式协调，到了他手里总能三言两语化解于无形。

- **与[[罗莎莉亚]]的绝佳默契**：面对全教会最令维多利亚修女头疼、天天翘班逃避唱诗班的[[罗莎莉亚]]，塔利雅从未强行说教，反而屡次替她打掩护、递台阶——因为他比任何人都懂得罗莎莉亚在暗夜中替蒙德所做的一切。早在罗莎莉亚的角色语音与活动信件中，便已流露出二人如老友般互信互损的深厚交情。
- **与[[芭芭拉]]及骑士团的配合**：对认真刻苦的祈礼牧师[[芭芭拉]]，塔利雅总是温和照拂；而在涉及蒙德城防机密与高层协作时，他也能迅速收起嬉笑之色，与代理团长[[琴]]、[[凯亚]]和[[阿贝多]]高效协同。

## 危局中的枢纽：《悖理》与北方的风向

在蒙德魔神任务间章《悖理》中，当龙脊雪山魔龙残骸引发的伪装渗透危机威胁蒙德城、甚至连[[阿贝多]]都被卷入公开审判之时，塔利雅正式走到台前。他充当了[[温迪]]、[[魔女会]]与西风骑士团之间不可或缺的传讯与协调枢纽，配合众人揭露了潜伏在城中的伪装魔物阴谋，见证并协助守护了蒙德的安宁与[[杜林]]的重生。

> [!LORE]
> 随着大团长[[法尔伽]]在北方与[[挪德卡莱]]一带面临越来越复杂的局势，身为风神代言人的塔利雅也愈发频繁地关注着随风传来的远方讯息。他看似随性爱玩，实则时刻倾听着风的每一丝异动，准备在蒙德与故友需要之时挺身而出。
`,Yv=`---
id: dehya
title: 迪希雅
subtitle: 沙漠传奇佣兵「炽鬃之狮」 · 侠肝义胆的自由赤炎
englishName: Dehya
category: characters
region: 须弥
era: 现世
status: 现世活跃（往来须弥沙漠与须弥城，以自由佣兵身份行侠护友）
aliases:
  - 炽鬃之狮
  - 迪希雅小姐
tags:
  - 须弥
  - 沙漠
  - 镀金旅团
  - 佣兵
featured: false
summary: 须弥沙漠「镀金旅团」中最具传奇色彩的佣兵「炽鬃之狮」，以刚烈豪迈、重情重义与不拘一格的爱美之心闻名。曾竭尽全力守护身患魔鳞病的迪娜泽黛并参与营救纳西妲，最终在身世谜团中读懂了养父库塞拉深沉沉默的父爱。
quote:
  text: 沙漠的狮子从不向风沙低头，也不会抛下任何一个托付后背的朋友。
  source: 迪希雅 · 蝎尾狮之章
infobox:
  身份: 镀金旅团著名佣兵（曾属「炽光猎兽」，现为自由佣兵）
  外号: 炽鬃之狮
  神之眼: "火（见[[神之眼]]）"
  关键羁绊: "迪娜泽黛（雇主兼挚友）、库塞拉（养父）、[[坎蒂丝]]（闺蜜）、[[旅行者]]、[[赛诺]]、[[艾尔海森]]"
  初登场: 第三章·第二幕《千朵玫瑰带来的黎明》
quests:
  - name: 第三章·第二至五幕《千朵玫瑰带来的黎明》至《虚空鼓动，劫火高扬》
    type: 魔神任务
    role: 核心主角（守护迪娜泽黛、深入沙漠团结旅团、血战营救纳西妲）
  - name: 蝎尾狮之章·第一幕《狮之血》
    type: 传说任务
    role: 主角（揭开「残酷之狮」库塞拉的真实身世与沉默父爱）
references:
  - label: 中文原神Wiki - 迪希雅
    url: https://wiki.biligame.com/ys/%E8%BF%AA%E5%B8%8C%E9%9B%85
  - label: Genshin Impact Wiki - Dehya
    url: https://genshin-impact.fandom.com/wiki/Dehya
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 驰骋沙海的「炽鬃之狮」

在须弥广袤而严酷的大赤沙海中，散落着无数被称为「镀金旅团」的佣兵组织，而「炽鬃之狮」迪希雅的名字几乎无人不知。她武艺高强、性情炽烈直爽，从不因摩拉出卖良知与底线；同时又有着鲜活可爱的反差——即便常年驰骋黄沙，她依然大大方方地爱美、讲究妆容与穿搭，从不认为强悍与爱美有任何冲突。

在须弥城，迪希雅受霍玛伊尼家聘请，担任身患绝症「魔鳞病」的大小姐迪娜泽黛的贴身护卫。朝夕相处中，二人早已超越了主雇关系，结下了胜似亲姐妹的深厚情谊。为了让命不久矣的迪娜泽黛能够看到一场盛大圆满的花神诞祭，迪希雅甚至毫不犹豫地典当了陪伴自己征战多年的爱剑来筹集资金。

## 沙漠与雨林的炽热纽带

在魔神任务第三章席卷须弥的危机中，迪希雅始终冲锋在最前线。她护送[[旅行者]]深入大赤沙海，在阿如村与挚友[[坎蒂丝]]、[[赛诺]]、[[艾尔海森]]并肩同行；面对因教令院压迫而心怀仇恨、企图借助「赤王复活」阴谋反扑的镀金旅团首领拉赫曼，迪希雅既凭拳头与大义赢得了对方的尊重，也最终促成沙漠子民得知古代[[赤王与花神|赤王]]与[[大慈树王]]携手对抗[[禁忌知识]]的尘封真相，令沙漠与雨林的兵刃化为营救[[纳西妲]]的共同力量。

战后，随着世界树净化、迪娜泽黛的魔鳞病奇迹痊愈，迪希雅也得以卸下最沉重的牵挂。

## 「残酷之狮」的真相与沉默父爱

在传说任务《狮之血》中，迪希雅长久以来深埋心底的身世伤疤被彻底揭开。从小到大，她一直以为自己是臭名昭著的沙漠悍匪头子——「残酷之狮」库塞拉的亲生女儿。年少时因无法认同父亲的强盗行径，迪希雅与库塞拉决裂出走，内心既愧疚于没能见到养育者最后一面，又始终背负着「恶人之女」的阴影。

然而，当她与[[旅行者]]追查名为「赤障」的沙漠地下阴谋时，尘封的真相终于大白于天下：原来迪希雅并非库塞拉亲生，而是当年库塞拉从惨遭风暴吞噬的商队废墟中拼死救出的孤儿。为了抚养她长大，也为了攒下一笔足以让沙漠孤女摆脱流亡与杀戮宿命的基金（最终捐赠用于建立「希望之壁」助学基金），不善言辞的库塞拉不惜与冷酷的沙漠资本交易，更在临死前刻意将所有污名与憎恨独自背在肩上，只为让女儿能够干干净净、堂堂正正地走出黄沙。

读懂养父深沉如山的爱之后，迪希雅在漫天沙海前释然落泪。流淌在她血脉里的从来不是「残酷」，而是比烈日更加灼热、永不屈服的希望与侠骨。
`,Kv=`---
id: diluc
title: 迪卢克
subtitle: 晨曦酒庄庄主 · 守护蒙德暗夜的「暗夜英雄」
englishName: Diluc Ragnvindr
category: characters
region: 蒙德
era: 现世
status: 活跃（晨曦酒庄主人、暗夜英雄）
aliases:
  - 迪卢克·莱艮芬德
  - 暗夜英雄
  - 迪卢克老爷
  - 蒙德的贵公子
tags:
  - 蒙德
  - 莱艮芬德家族
  - 暗夜英雄
  - 愚人众
  - 邪眼
summary: 执掌蒙德酒业命脉「晨曦酒庄」的年轻贵族，也是令蒙德暗影中的敌人闻风丧胆的「暗夜英雄」。曾是西风骑士团最年轻的骑兵队长，在父亲因动用邪眼陨落、骑士团高层试图粉饰真相后愤然退团，独自踏上追查[[愚人众]]与清剿深渊的孤狼之路。
quote:
  text: 黎明到来之前，必须有人稍微照亮黑暗。
  source: 迪卢克 · 角色故事
infobox:
  身份: 晨曦酒庄庄主 / 前西风骑士团骑兵队长 / 「暗夜英雄」
  所属势力: 晨曦酒庄、地下情报组织（前西风骑士团）
  神之眼: "火（见[[神之眼]]）"
  家族渊源: 莱艮芬德家族（曾追随温妮莎推翻旧贵族的古老名门）
  关键羁绊: "[[凯亚]]、[[琴]]、克利普斯、[[温迪]]、[[旅行者]]"
  初登场: 序章·第二幕《为了没有眼泪的明天》
quests:
  - name: 序章·第二至三幕《为了没有眼泪的明天》《巨龙与自由之歌》
    type: 魔神任务
    role: 核心角色
  - name: 夜枭之章·第一幕《暗夜英雄的不在场证明》
    type: 传说任务
    role: 主角
  - name: 残像暗战
    type: 活动剧情
    role: 核心角色（旧事追忆）
references:
  - label: 中文原神Wiki - 迪卢克
    url: https://wiki.biligame.com/ys/%E8%BF%AA%E5%8D%A2%E5%85%8B
  - label: Genshin Impact Wiki - Diluc
    url: https://genshin-impact.fandom.com/wiki/Diluc
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 昔日荣光与十八岁的暴雨之夜

迪卢克·莱艮芬德出身于蒙德最显赫的贵族世家之一。莱艮芬德家族自千年前的「晨曦骑士」起便守护着蒙德，至今仍掌握着全蒙德最重要的酒业与商贸脉络。年少的迪卢克意气风发，十岁获颁火元素[[神之眼]]，十四岁成为西风骑士团历史上最年轻的骑兵队长，满腔热血地相信着正义与骑士荣耀。

一切信念在他十八岁生日那天轰然碎裂。归途中的商队遭到魔龙「乌萨」的袭击，无力抵抗的骑士护卫节节败退。危急关头，父亲克利普斯为保护迪卢克，不惜动用了一枚来历不明的黑色「邪眼」击退魔龙，却也因此遭到邪眼力量的剧烈反噬，在迪卢克怀中痛苦离世。

更令迪卢克彻底寒心的是，当时的骑士团督察长伊洛克为了维护骑士团的体面，竟下令隐瞒克利普斯牺牲的真相、严禁对外宣扬。愤怒与失望之下，迪卢克当场摘下骑士徽章与[[神之眼]]，彻底脱离了西风骑士团，并在同一夜与坦白[[坎瑞亚]]身世的义弟[[凯亚]]拔剑决裂。

## 孤行七国的复仇与地下情报网

离开蒙德后，迪卢克带着父亲遗留的邪眼独自游历七国，追查邪眼的真正来源。所有线索最终都指向了至冬国的[[愚人众]]。在长达三年的流亡与独行中，他以近乎拼命的方式捣毁了多处愚人众据点，甚至一度引来愚人众执行官亲自出手围剿，险些丧命于异乡。

关键时刻，一位来自北方地下情报网络的神秘观察者救下了重伤的迪卢克。这次生死边缘的经历让他逐渐从纯粹的怒火中沉淀下来——他加入并融入了遍布提瓦特的地下情报网，学会以更冷静、深沉的方式对抗深渊与[[愚人众]]，并在四年后返回蒙德，重新接掌晨曦酒庄，也从[[凯亚]]处取回了自己尘封已久的[[神之眼]]。

> [!LORE]
> 在官方漫画《原神 PROJECT》与活动《残像暗战》的往事回溯中，迪卢克曾使用父亲的邪眼与愚人众执行官「博士」一派周旋，并在事后毁去邪眼隐患、不再依赖这份危险的赐予。他与伊洛克叛徒一案的后续清算，也成为他与骑士团体制彻底划清界限的注脚。

## 暗夜英雄的守护之道

回归后的迪卢克表面上是沉默寡言、滴酒不沾（偏爱葡萄汁）的酒庄大老板，背地里却化身蒙德城传说中的「暗夜英雄」，在黑夜中独自清理潜入蒙德境内的深渊教团与愚人众势力。

尽管他口头上屡屡批评西风骑士团「效率低下」，但内心深处依然深爱着蒙德，并认可[[琴]]的品格与担当。在风魔龙危机中，他主动协助[[旅行者]]与[[温迪]]潜入并行动；在传说任务《暗夜英雄的不在场证明》里，他则以果断的手段粉碎了深渊教团对蒙德城门的突袭，以独属于自己的方式继续守望这座自由之城。
`,Vv=`---
id: diona
title: 迪奥娜
subtitle: 猫尾酒馆的王牌调酒师 · 立志摧毁蒙德酒业的清泉镇少女
englishName: Diona
category: characters
region: 蒙德
era: 现世
status: 活跃（猫尾酒馆调酒师）
aliases:
  - 凯茨莱茵的血脉
  - 蒙德酒业摧毁者（自称）
tags:
  - 蒙德
  - 清泉镇
  - 猫尾酒馆
  - 凯茨莱茵
  - 纯水精灵
summary: 清泉镇猎人杜拉夫的女儿、拥有「凯茨莱茵」猫耳血脉的猫尾酒馆调酒师。她痛恨酒精将原本英勇慈爱的父亲变成烂醉如泥的酒鬼，因此立志调出世间最难喝的酒来「摧毁蒙德酒业」；然而受童年结识的清泉镇纯水精灵祝福，无论她往酒杯里加入多么离奇古怪的配料，最终调出的竟全都是令全蒙德趋之若鹜的绝世佳酿。
quote:
  text: 哼，我才不是为了讨好那些臭酒鬼才调酒的！总有一天，我要亲手摧毁蒙德的酒业！
  source: 迪奥娜 · 日常台词与邀约事件
infobox:
  身份: 猫尾酒馆调酒师
  所属势力: 猫尾酒馆（清泉镇出身）
  神之眼: "冰（见[[神之眼]]）"
  家族渊源: 凯茨莱茵家族后裔（祖先曾追随温妮莎，天生猫耳猫尾与敏锐夜视能力）
  关键羁绊: "杜拉夫（父亲）、卡莉露（清泉镇泉水精灵）、[[迪卢克]]、[[玛格丽特]]、[[可莉]]"
  初登场: 邀约事件·迪奥娜 第一幕《猫与特调酒》
quests:
  - name: 邀约事件·迪奥娜 第一幕《猫与特调酒》
    type: 邀约事件
    role: 主角
  - name: 游水酝诗籍
    type: 活动剧情
    role: 核心角色（揭晓清泉镇泉水精灵真相）
references:
  - label: 中文原神Wiki - 迪奥娜
    url: https://wiki.biligame.com/ys/%E8%BF%AA%E5%A5%A5%E5%A8%9C
  - label: Genshin Impact Wiki - Diona
    url: https://genshin-impact.fandom.com/wiki/Diona
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 对父亲的爱与「摧毁酒业」的执念

在迪奥娜幼年的记忆里，父亲杜拉夫是清泉镇最英勇、最了不起的猎人首领，总能带着满身阳光与猎物回家，温柔地抱起年幼的她。然而，杜拉夫唯一的弱点便是嗜酒如命——一旦沾染烈酒，这位平日里高大可靠的英雄就会变得胡言乱语、烂醉如泥，甚至在酒馆门口昏睡不醒。

年幼的迪奥娜将这一切归咎于「蒙德的酒」。她并不讨厌父亲，相反，正是因为太深爱清醒时的父亲，她才对夺走父亲体面与清醒的「酒精」恨之入骨。为了彻底让蒙德人戒酒，迪奥娜毅然离开清泉镇，来到蒙德城的「猫尾酒馆」应聘调酒师，计划用自己亲手调制的「究极难喝特调」把全城酒鬼喝到彻底反胃。

顺理成章地，执掌晨曦酒庄与天使的馈赠酒馆的[[迪卢克]]，也被迪奥娜视作了「蒙德酒业头号大反派」——尽管迪卢克本人其实同样厌恶酒精，两人却因彼此的倔强从未真正坐下来解开这份有趣的误会。

## 泉水精灵的温柔祝福

迪奥娜的「摧毁酒业计划」从第一天起就彻底走向了反方向。无论她往调酒器里塞入蜥蜴尾巴、史莱姆凝液、苦涩草药还是臭烘烘的鱼鳞，经她摇晃调制出的酒液竟全都会化作醇香甘冽、令品酒客拍案叫绝的绝世佳酿，反而让猫尾酒馆一夜之间门庭若市。

这份奇异体质的真相，在璃月与蒙德联办的活动《游水酝诗籍》中正式揭开：童年时孤独的迪奥娜常在清泉镇的泉边倾诉心事，因此结识了隐居泉中的古老纯水精灵**卡莉露**。临别之际，卡莉露将源自枫丹的古老祝福赠予了女孩，希望她「杯中之物永远甘甜如泉，不再尝到苦涩与悲伤」。

> [!LORE]
> 卡莉露正是源自枫丹古老时代、在[[前代水神厄歌莉娅]]陨落后流落蒙德的纯水精灵之一。她曾与清泉镇的一位人类少年（如今已化作白发老人芬奇）有过一段跨越漫长岁月的动人情缘。这份给予迪奥娜的祝福，虽然在「摧毁酒业」这件事上帮了倒忙，却凝聚着古老生灵对少女最真挚的爱护。

## 暴风雪中的冰之守护

迪奥娜的冰元素[[神之眼]]诞生于一场挽救父亲生命的暴风雨。某次杜拉夫在雷暴天外出狩猎后一连三天杳无音讯，心急如焚的迪奥娜独自冲进狂风暴雨的山林，凭借凯茨莱茵血脉赋予的敏锐嗅觉与夜视能力，沿着泥泞踪迹找到了被困在崩塌岩壁下、身负重伤的父亲。

面对肆虐的魔物与湍急泛滥的洪水，无路可退的小小少女为了护住昏迷的父亲，爆发出绝不退让的意志——刺骨的寒冰瞬间冻结了狂暴的激流与魔物，一枚冰元素[[神之眼]]随之降临在她身前。傲娇的猫耳调酒师口中虽然总嚷嚷着讨厌酒鬼，但她所做的一切，归根结底都源于守护家人的炽热之心。
`,Iv=`---
id: dori
title: 多莉
subtitle: 卡萨扎莱宫主人 · 神通广大的须弥大商贾
englishName: Dori (Dori Sangemah Bay)
category: characters
region: 须弥
era: 现世
status: 现世活跃（往来奥摩斯港与卡萨扎莱宫经营百货奇珍）
aliases:
  - 桑歌玛哈巴依老爷
  - 梦园藏金
tags:
  - 须弥
  - 商人
  - 卡萨扎莱宫
  - 艾莉丝旧识
featured: false
summary: 须弥神通广大的传奇大商贾、奥摩斯港「卡萨扎莱宫」的主人。表面精明市侩、视摩拉如命，实则源于幼年因家贫无力救治病重姐姐的刻骨创伤；手眼通天，连艾莉丝都是她的旧识与货源伙伴。
quote:
  text: 闪闪发光的摩拉从不会背叛人，有了足够多的摩拉，才能留住最珍贵的东西呀！
  source: 多莉 · 角色故事
infobox:
  身份: 须弥大商贾 / 卡萨扎莱宫主人
  外号: 桑歌玛哈巴依老爷
  神之眼: "雷（见[[神之眼]]）"
  随身秘宝: 寄宿镇灵之力的神灯精灵
  关键羁绊: "已故的姐姐、艾莉丝（旧识与供货人）、[[卡维]]（卡萨扎莱宫设计师与债务人）、[[艾尔海森]]、[[旅行者]]"
  初登场: 第三章·第一幕《穿越烟帷与暗林》
quests:
  - name: 第三章·第一幕《穿越烟帷与暗林》
    type: 魔神任务
    role: 关键情报商（于奥摩斯港向旅行者与艾尔海森出售稀有的罐装知识）
  - name: 盛典与慧业（须弥学院庆典）
    type: 限时活动
    role: 重要参与者（展现其敏锐的商业嗅觉与对卡维的微妙态度）
references:
  - label: 中文原神Wiki - 多莉
    url: https://wiki.biligame.com/ys/%E5%A4%9A%E8%8E%89
  - label: Genshin Impact Wiki - Dori
    url: https://genshin-impact.fandom.com/wiki/Dori
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「桑歌玛哈巴依老爷」的商业帝国

在须弥的贸易重镇奥摩斯港，流传着这样一句话：「无论你需要什么稀世珍宝、绝版古籍还是违禁奇物，只要找得动『桑歌玛哈巴依老爷』，并付得起让她满意的摩拉，就没有弄不到的东西。」而这位名震须弥的神秘大富豪，正是看似娇小俏皮、戴着圆框眼镜、坐拥奢华庄园「卡萨扎莱宫」的大商贾——**多莉**。

多莉手眼通天，人脉横跨教令院、镀金旅团与七国商队，甚至连神秘莫测的「魔女会」元老艾莉丝都是她的老相识与奇物供货商。她身边那盏形影不离、能化作软萌精灵搬运货物与摩拉的神灯，同样出自她独到的眼光与机缘。在魔神任务《穿越烟帷与暗林》中，正是多莉在奥摩斯港暗中经手了关键的「神明罐装知识」情报线索，间接协助[[旅行者]]与[[艾尔海森]]揭开了教令院的惊天阴谋。

## 摩拉背后的心碎往事

在绝大多数外人眼里，多莉是个精明透顶、斤斤计较、连眼睛里都闪着摩拉金光的「奸商」。她甚至与著名建筑师[[卡维]]之间有着剪不断理还乱的债务纠葛——当年卡萨扎莱宫因遭遇「死域」吞噬而功亏一篑，卡维为坚持艺术理想不惜自掏腰包加借贷重建，最终欠下多莉一笔天文数字般的巨债（尽管精明的多莉其实打心底欣赏卡维的才华与匠心）。

然而，多莉对财富近乎偏执的迷恋，背后却隐藏着一段极少向人提起的痛楚童年。年少时，多莉出身极其贫寒，与相依为命的姐姐感情深厚。不幸的是，姐姐染上了需要天价药材才能续命的重病。年幼无力的多莉眼睁睁看着姐姐因为买不起药而日渐枯萎，最终永远离开了她。

那场因「贫穷」带来的彻底无力感，深深烙印在多莉灵魂深处。从此她立下誓言：**绝不再让命运因缺少摩拉而夺走自己珍视的一切。** 对她而言，堆满金库的闪耀摩拉并非空洞的贪婪，而是她亲手筑起的、足以对抗世间无常的坚实壁垒。

## 精明外壳下的商业信条

尽管爱财如命，多莉却有着极其清醒的商业底线：她从不涉足真正祸国殃民的毒害勾当，也绝不轻视任何一笔承诺。当她用夸张的腔调哼唱着「摩拉歌」、盘算着下一笔稳赚不赔的大买卖时，这位瘦小却能量惊人的大商贾，早已凭借自己的头脑与胆魄，成为了须弥商界最不可撼动的传奇之一。
`,Qv=`---
id: durin
title: 杜林
subtitle: 昔日陨落雪山的漆黑魔龙 · 重获人身的希穆兰卡之子
englishName: Durin
category: characters
region: 蒙德
era: 约 500 年前至今（现世以少年之姿重生）
status: 活跃（重获新生，游历蒙德与挪德卡莱）
aliases:
  - 魔龙杜林
  - 小杜林
  - 漆黑魔龙
tags:
  - 蒙德
  - 莱茵多特
  - 龙脊雪山
  - 希穆兰卡
  - 魔女会
  - 挪德卡莱
summary: 原为「黄金」[[莱茵多特]]以深渊之力创造的漆黑魔龙，五百年前在混沌与渴望歌唱的梦境中袭击蒙德，最终被[[温迪]]与[[特瓦林与北风王狼|特瓦林]]合力击落于龙脊雪山。历经童话世界「希穆兰卡」的宿命映射与[[流浪者]]的宽恕，最终在[[阿贝多]]的炼金奇迹下以少年之姿重获新生，怀揣守护他人的心愿踏上前往[[挪德卡莱]]的新旅途。
quote:
  text: 我曾经以为自己只会带来毁灭和悲伤……但这一次，我想亲手去守护大家。
  source: 杜林 · 重生后的心愿与羁绊
infobox:
  身份: 重生少年（原为「黄金」[[莱茵多特]]创造的魔龙与希穆兰卡童话之龙的融合新生）
  所属势力: 蒙德（受西风骑士团与[[魔女会]]照拂）
  原初创造者: "[[莱茵多特]]（原初魔龙） / [[魔女会]]「M」安德斯多特（希穆兰卡童话小杜林）"
  神之眼: "火（见[[神之眼]]）"
  关键羁绊: "[[阿贝多]]、[[流浪者]]、[[莱茵多特]]、[[温迪]]、[[特瓦林与北风王狼|特瓦林]]、[[旅行者]]"
  初登场: 历史与龙脊雪山遗迹（原型）；《欢夏！邪龙？童话国！》（小杜林）；间章·第四幕《悖理》（人形新生）
quests:
  - name: 腐殖之剑与龙脊雪山往事
    type: 活动与世界背景
    role: 背景核心（眠龙谷与魔龙毒血）
  - name: 欢夏！邪龙？童话国！
    type: 活动剧情
    role: 核心主角（希穆兰卡童话小杜林与流浪者的救赎）
  - name: 间章·第四幕《悖理》与挪德卡莱主线剧情
    type: 魔神任务
    role: 核心主角（炼金重生与奔赴挪德卡莱）
references:
  - label: 中文原神Wiki - 杜林
    url: https://wiki.biligame.com/ys/%E6%9D%9C%E6%9E%97
  - label: Genshin Impact Wiki - Durin
    url: https://genshin-impact.fandom.com/wiki/Durin
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 五百年前的悲剧：梦境中渴望歌唱的魔龙

五百年前的[[坎瑞亚]]灾变期间，五大罪人之一「黄金」[[莱茵多特]]以深渊之力创造出了漆黑的魔龙**杜林**，并将其派往蒙德大地。在蒙德的史书与歌谣中，杜林是遮天蔽日、浑身流淌腐蚀毒血的恐怖灾厄；风神[[温迪|巴巴托斯]]被迫唤醒东风之龙[[特瓦林与北风王狼|特瓦林]]，双方在雪山上空展开了惨烈血战。最终，杜林被咬断咽喉、坠落于龙脊雪山「眠龙谷」，它的毒血渗透了山脉地脉，而那颗蕴含着可怕生命力的心脏，则在数百年后的雪山深处依然微弱地跳动着。

然而，在武器《腐殖之剑》与《龙脊长枪》的记忆残片中，却记录着杜林截然不同的内心独白——这头天生浸染深渊剧毒的魔龙，**从未真正怀揣过毁灭世界的恶意**。在它天真混沌的视野里，自己只是听从「母亲」的嘱托，飞向那座传出优美琴声的温暖国度，想要与天空中那条美丽的青色巨龙（特瓦林）和弹琴的吟游诗人一起跳舞、唱歌。直到生命的最后时刻，坠入冰冷大雪中的杜林仍在向母亲喃喃告别，不解为何自己的拥抱会带来痛苦与死亡。

## 希穆兰卡的童话与流浪者的救赎

数百年后，[[魔女会]]的传奇童话作家、代号「M」的**安德斯多特**怜悯于魔龙杜林的悲剧宿命，在[[艾莉丝]]与芭比洛斯共同构筑的童话世界「**希穆兰卡**」中，以提瓦特魔龙为蓝本写下了另一条积木巨龙——**小杜林**的故事。

就像现实中的原型一样，希穆兰卡的积木恶龙因身躯庞大、稍一触碰便会破坏脆弱的折纸与积木世界，而被所有人畏惧与排斥，独自蜷缩在阴暗孤寂的巢穴里。然而在活动《欢夏！邪龙？童话国！》中，曾经同样饱尝背叛、孤独与「被创造后遭遗弃」之痛的[[流浪者]]，以「勇者」的身份走向了绝望的小杜林。

> [!LORE]
> [[流浪者]]没有挥剑斩杀恶龙，而是向它伸出了手，许下了珍贵的约定——赋予它真正属于自己的「名字」与被世界接纳的未来。在众人与童话之力的祝福下，庞大的恶龙化作娇小温顺的小杜林，获得了告别孤独、重头来过的机会。

## 炼金重生与奔赴挪德卡莱的新章

在蒙德魔神任务间章《悖理》中，龙脊雪山深处原初魔龙杜林残存的深渊隐患再度蠢动，甚至被潜伏的魔物势力利用、企图借伪装炼金术颠覆蒙德。危局解除后，身为莱茵多特同源造物的「兄长」[[阿贝多]]，决定彻底改写杜林的命运。

凭借登峰造极的黑土炼金术，阿贝多将龙脊雪山魔龙残存的心脏与生命本源，与来自希穆兰卡的小杜林纯净灵魂、以及[[流浪者]]和蒙德伙伴们的祝福融为一体，终于为杜林重塑了一具真正属于人类的**少年身躯**。

重获新生的杜林不再是带来灾厄与剧毒的漆黑怪物。他在[[阿贝多]]的悉心引导下学习融入蒙德的日常，也始终铭记着[[流浪者]]赠予自己的勇气与温柔。当北方边境[[挪德卡莱]]风起云涌、昔日的暗影与全新的危局逼近之时，少年杜林毅然选择走出庇护，奔赴[[挪德卡莱]]，用自己亲手赢得的生命去守护身边的伙伴与这片他曾深爱却未能触及的自由大地。
`,Xv=`---
id: emilie
title: 艾梅莉埃
subtitle: 千缕之踪 · 枫丹顶级调香师与「现场清理人」
englishName: Emilie
category: characters
region: 枫丹
era: 现世
status: 活跃（枫丹著名调香师 / 现场清理人）
aliases:
  - 千缕之踪
  - 现场清理人
tags:
  - 枫丹
  - 调香师
  - 现场清理人
  - 推理
featured: false
summary: 享誉枫丹廷的知名调香师，其作品一瓶难求、风靡全城。然而在优雅知性的沙龙名流身份背后，她还拥有一重鲜为人知的隐秘职业——「现场清理人」，以超凡的嗅觉与化学知识协助警方清理命案现场、还原被掩盖的真相。
quote:
  text: 气味是最诚实的证人，它会默默记住人们试图抹去的一切。
  source: 艾梅莉埃 · 角色语录
infobox:
  身份: 顶级调香师 / 现场清理人（法医鉴证顾问）
  归属: 枫丹廷
  神之眼: "草（见[[神之眼]]）"
  关键羁绊: "[[夏沃蕾]]、[[琳妮特]]、[[提纳里]]（学术通信）、[[旅行者]]"
  初登场: 香氛瓶之章·第一幕《花债血偿》
quests:
  - name: 香氛瓶之章·第一幕《花债血偿》
    type: 传说任务
    role: 核心主角（追查「奥古斯都」花卉与陈年毒杀案真相）
references:
  - label: 中文原神Wiki - 艾梅莉埃
    url: https://wiki.biligame.com/ys/艾梅莉埃
  - label: Genshin Impact Wiki - Emilie
    url: https://genshin-impact.fandom.com/wiki/Emilie
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 闻香识人的时尚名家

在枫丹廷的上流社会与街头巷尾，艾梅莉埃的名字几乎等同于「高雅与品味」。她调制的香水层次细腻、余韵悠长，常在千织屋与高级沙龙中引发抢购热潮。与人们想象中傲慢孤僻的艺术家不同，艾梅莉埃性情温和、举止得体，对植物学与香料化学有着近乎学者般的严谨热情，甚至常与须弥道成林的巡林官[[提纳里]]互通书信，探讨各地珍稀草木的药理与特性。

## 游走于生死边缘的「现场清理人」

香氛的另一面，往往是腐朽与死亡。由于自幼拥有异于常人的敏锐嗅觉与冷静沉着的头脑，艾梅莉埃承接了一项鲜为人知、甚至不为普通市民所理解的特殊工作——**「现场清理人」**。

每当枫丹发生惨烈命案或离奇死亡事件后，她都会受警方与特巡队之托踏入血腥狼藉的现场：
- 她以精湛的化学调配技艺彻底消除残存的血迹、腐臭与毒物残留，让逝者的居所恢复体面与安宁，也为生者抚平视觉与嗅觉上的创伤；
- 更重要的是，她能从常人无法察觉的微弱气味与化学成分中逆推出凶手的作案手法、下毒路径乃至死亡时间，多次协助[[夏沃蕾]]等执法者侦破悬案。

## 《花债血偿》与被掩埋的旧案

在传说任务《花债血偿》中，一种名为「奥古斯都」的神秘剧毒花卉在须弥奥摩斯港与枫丹再度现世，牵扯出多年前一桩被刻意粉饰的惨案与连环复仇。艾梅莉埃冷静地从微末的花香、尘埃与化学残留中抽丝剥茧，在步步危机中揭开了伪善者的真面目，让沉冤得以昭雪。

> [!LORE]
> 艾梅莉埃曾坦言，调香与清理现场在本质上殊途同归——前者为生者封存美好的记忆，后者为逝者拂去最后的尘埃。只要世间仍有未解之谜与无声的悲剧，她便会继续循着气味的丝缕探寻真相。
`,$v=`---
id: escoffier
title: 爱可菲
subtitle: 明绚千韵 · 枫丹「技术料理」先驱与甜点大校
englishName: Escoffier
category: characters
region: 枫丹
era: 现世
status: 活跃（传奇主厨 / 美食专栏撰稿人）
aliases:
  - 甜点大校
  - 明绚千韵
  - 德波大饭店前任主厨
tags:
  - 枫丹
  - 美食
  - 德波大饭店
  - 技术料理
featured: false
summary: 曾任枫丹顶级名店「德波大饭店」主厨的传奇料理人，以「甜点大校」之名享誉枫丹美食界。她是追求精确配比与风味极限的「技术料理」先驱，对后厨要求近乎严苛，毒舌直率却怀揣炽热匠心，并将赏识其才华的芙宁娜视作人生知己与贵人。
quote:
  text: 料理不是凭感觉碰运气的游戏！温度、风味与工序，容不得半点敷衍！
  source: 爱可菲 · 角色语录
infobox:
  身份: 传奇主厨 / 「技术料理」倡导者 / 《蒸汽鸟报》美食专栏作者
  曾属机构: 德波大饭店（前任主厨）
  神之眼: "冰（见[[神之眼]]）"
  关键羁绊: "[[芙宁娜]]、[[娜维娅]]、莫妮卡、萨瓦娜、[[旅行者]]"
  初登场: 香糕塔之章·第一幕《至高珍馐》
quests:
  - name: 香糕塔之章·第一幕《至高珍馐》
    type: 传说任务
    role: 核心主角（追查德波大饭店风波与失落食谱之谜）
references:
  - label: 中文原神Wiki - 爱可菲
    url: https://wiki.biligame.com/ys/爱可菲
  - label: Genshin Impact Wiki - Escoffier
    url: https://genshin-impact.fandom.com/wiki/Escoffier
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「甜点大校」与技术料理革命

在以精致饮食著称的枫丹廷，爱可菲的名字既令食客心驰神往，又令无数厨师闻风丧胆。作为曾执掌枫丹最高级食府「德波大饭店」后厨的天才主厨，她以精准到毫克与秒的科学精神革新了传统烹饪流派，将物理控温、风味拆解与精细烘焙融为一体，开创了风靡枫丹的「**技术料理**」理念。

在后厨之中，爱可菲是绝对的完美主义者，任何偷工减料或对食材的轻慢都会招致她如连珠炮般毫不留情的训斥，「甜点大校」的威名由此传开。然而，她之所以近乎偏执地坚守标准，源于内心对美食近乎虔诚的敬意——在她看来，料理是能为每一个平凡人带来幸福与慰藉的崇高艺术。

## 离职风波与芙宁娜的知遇之恩

因在德波大饭店期间与急功近利者产生冲突、加之不愿向迎合权贵的庸俗风气妥协，爱可菲一度离开了主厨之位，甚至经历过一段因过度苛求而险些陷入低谷的迷茫期。

在爱可菲的职业生涯中，[[芙宁娜]]扮演了至关重要的角色。酷爱精致甜点的芙宁娜曾对爱可菲的甜点赞不绝口，在她遭遇质疑与低潮时给予了莫大的信任与鼓励。因此，爱可菲始终视[[芙宁娜]]为自己最敬重的贵人与知己，每逢新作问世，总会第一时间请这位「最挑剔也最懂甜点」的鉴赏家品鉴。

## 追寻《至高珍馐》的初心

在传说任务《至高珍馐》中，爱可菲因德波大饭店爆发的食材异常与继承人危机重返旧地，与[[旅行者]]、[[娜维娅]]一同揭开了一段隐藏在传世甜点与地下密室背后的往事。面对昔日同门走入歧途、试图以违禁手段强行制造「极致美味」的疯狂执念，爱可菲以炉火纯青的手艺与坦荡的厨德证明：真正令人落泪的珍馐从不依赖邪门歪道，而是倾注了诚意、技艺与爱意的结晶。

> [!LORE]
> 尽管爱可菲嘴上总挂着严苛的点评，但她对真正热爱烹饪的后辈倾囊相授，也从不吝啬为辛勤劳作的普通人奉上一份温暖可口的佳肴。严厉外壳之下，藏着一颗比焦糖布丁还要柔软炙热的心。
`,Wv=`---
id: eula
title: 优菈
subtitle: 西风骑士团游击小队队长 · 叛逆的「浪花骑士」
englishName: Eula Lawrence
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团游击小队队长）
aliases:
  - 优菈·劳伦斯
  - 浪花骑士
  - 罪人之后
tags:
  - 蒙德
  - 西风骑士团
  - 劳伦斯家族
  - 旧贵族
summary: 西风骑士团游击小队队长、名号「浪花骑士」。她出身于曾以奴隶制压迫蒙德的旧贵族劳伦斯家族，既饱受蒙德市民的戒备与偏见，又被顽固守旧的族人斥为「叛徒」。面对两端的孤立，优菈选择以一套半真半假的「记仇」辞令筑起铠甲，在风雪与战场上用行动书写属于自己的自由与尊严。
quote:
  text: 这个仇，我记下了！……什么？你以为我要报复你？哼，记仇也是分很多种的。
  source: 优菈 · 角色故事与传说任务
infobox:
  身份: 西风骑士团游击小队队长 / 浪花骑士
  所属势力: 西风骑士团
  神之眼: "冰（见[[神之眼]]）"
  家族渊源: 劳伦斯家族（千年前统治蒙德、后被温妮莎推翻的旧贵族世家）
  关键羁绊: "[[安柏]]、[[米卡]]、[[琴]]、[[法尔伽]]、[[烟绯]]、[[旅行者]]"
  初登场: 浪沫之章·第一幕《浪花不再归海》
quests:
  - name: 浪沫之章·第一幕《浪花不再归海》
    type: 传说任务
    role: 主角
  - name: 皑尘与雪影
    type: 活动剧情
    role: 核心角色（龙脊雪山搜救与并肩作战）
  - name: 清夏！乐园？大秘境！
    type: 活动剧情
    role: 重要角色（在琉形蜃境解开家族心结）
references:
  - label: 中文原神Wiki - 优菈
    url: https://wiki.biligame.com/ys/%E4%BC%98%E8%8F%88
  - label: Genshin Impact Wiki - Eula
    url: https://genshin-impact.fandom.com/wiki/Eula
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 劳伦斯的枷锁与叛逆抉择

在蒙德的历史上，「劳伦斯」是一个令民众本能生厌的姓氏。千年前，劳伦斯家族作为旧贵族之首实行残酷的奴隶制，直到角斗士温妮莎在[[温迪|巴巴托斯]]的协助下推翻暴政、建立西风骑士团，旧贵族才被彻底驱逐出权力中心。然而千年过去，腐朽守旧的劳伦斯家族依然沉溺于往日荣光，强迫后代自幼背诵繁复苛刻的贵族礼仪与「复辟家训」。

优菈从小便是家族中最具天赋的继承人——不仅完美掌握了失传的贵族剑舞「祭礼之舞」，更拥有过人的武艺与才干。但她却早早看透了家族腐朽傲慢的本质。在[[安柏]]的祖父——那位出身璃月的老侦察骑士的开导下，年少的优菈毅然决定斩断血脉的枷锁：她公然与家族决裂，以劳伦斯之名报考并加入了旧贵族最痛恨的「西风骑士团」。

在大团长[[法尔伽]]的力排众议与赏识之下，优菈不仅顺利入团，还凭借卓越的野外作战能力担任了长期驻扎城外、直面深渊与魔物威胁的「游击小队」队长。

## 「记仇」面具之下的温柔本心

由于背负着劳伦斯的姓氏，即便优菈屡立战功，蒙德城中仍有不少市民对她抱有本能的疏离与忌惮，连买菜点餐都时常遭到婉拒。与其徒劳地向充满偏见的世人一遍遍辩解，聪慧而骄傲的优菈索性顺水推舟，发展出了一套独属于自己的「复仇美学」——

无论是谁帮了她一个小忙、请她喝了一杯酒，还是无意间冒犯了她，优菈都会板起脸郑重宣布「这个仇我记下了」。在熟悉她的人眼中，这其实是她掩饰害羞、表达感谢与回礼的独特方式。

- **与[[安柏]]的挚友情谊**：作为老侦察骑士的孙女，[[安柏]]是蒙德城中最早毫无芥蒂地拥抱优菈的人。两人经常一起在龙脊雪山冰湖中冬泳、切磋，安柏的灿烂阳光融化了优菈心底最坚硬的寒冰。
- **与[[米卡]]的上下级信赖**：作为游击小队的前行测绘员，[[米卡]]对优菈既敬重又信赖；而在看似严厉的训练背后，优菈也处处护短，悉心提携这位腼腆的年轻队员。
- **与璃月律法家烟绯的跨国相识**：早年优菈曾在边境险境中救下遭深渊教团伏击的璃月律法咨询师烟绯，两人自此结为跨越国度的笔友与好友。

## 浪花不再归海，而向自由奔涌

在传说任务《浪花不再归海》中，优菈的叔父舒伯特妄图勾结[[愚人众]]窃取蒙德城防布防图、重演旧贵族复辟的荒唐美梦。优菈没有丝毫姑息，亲手粉碎了家族的背叛阴谋，向蒙德证明了「血脉无法定义灵魂的高贵」。

> [!LORE]
> 在活动《清夏！乐园？大秘境！》中，优菈甚至远赴琉形蜃境，只为寻回那位迷茫离家的家族远亲莱斯利。正如她所领悟的那样：真正的反抗并非沉溺于对家族的仇恨，而是像奔涌的浪花一般，既不回头沉溺旧梦，也绝不辜负眼前的自由与守护之责。
`,Zv=`---
id: faruzan
title: 珐露珊
subtitle: 跨越百年的知论派「前辈」 · 困于赤王遗迹的机关奇才
englishName: Faruzan
category: characters
region: 须弥
era: 一百年前至今
status: 现世活跃（任教于须弥教令院知论派，常兼顾古机关研究）
aliases:
  - 珐露珊前辈
  - 机逐封秘
tags:
  - 须弥
  - 教令院
  - 知论派
  - 赤王遗迹
featured: false
summary: 须弥教令院知论派德高望重的「前辈」，外貌定格在青春少女时期，实则已跨越百年光阴。百年前误入赤王遗迹机关被困整整一世纪，历经孤独解谜脱困归来时故人皆逝、学派式微，却依然昂首治学、薪火相传。
quote:
  text: 记住了，见了我可得恭恭敬敬地喊一声「珐露珊前辈」！
  source: 珐露珊 · 角色语音
infobox:
  身份: 须弥教令院知论派学者 / 古代机关术权威
  所属学派: 须弥教令院 · 知论派
  特殊经历: "百年前于大赤沙海[[赤王与花神|赤王]]遗迹中因时空异常被困百年，容貌停驻"
  神之眼: "风（于绝境解开百年遗迹谜题、重见天日之际觉醒，见[[神之眼]]）"
  关键羁绊: "塔米米（百年前遗迹中的机械伙伴）、[[柯莱]]、[[提纳里]]、[[卡维]]、[[流浪者]]、[[旅行者]]"
  初登场: 珐露珊邀约事件·第一幕《难解之结》
quests:
  - name: 珐露珊邀约事件·第一幕《难解之结》
    type: 邀约事件
    role: 主角（重返赤王遗迹寻找百年前相伴的机械「塔米米」，直面故人皆逝的孤寂）
  - name: 盛典与慧业（须弥学院庆典）
    type: 限时活动
    role: 知论派参赛代表（展现百年学识与对后辈的关照）
references:
  - label: 中文原神Wiki - 珐露珊
    url: https://wiki.biligame.com/ys/%E7%8F%90%E9%9C%B2%E7%8F%8A
  - label: Genshin Impact Wiki - Faruzan
    url: https://genshin-impact.fandom.com/wiki/Faruzan
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 被遗迹偷走的一百年

在须弥教令院，有一位外貌娇俏玲珑、却总爱摆出长辈架子要求旁人称呼自己「前辈」的奇特学者——**珐露珊**。许多人初见时只当她是爱开玩笑的年轻学生，却不知她货真价实属于一百年前的辉煌时代。

百年前，风华正茂的珐露珊已是知论派首屈一指的语言学与古机关术天才。一次前往大赤沙海考察古代[[赤王与花神|赤王]]遗迹的探险中，她意外触发了蕴含神秘时空停滞效应的远古机关，被孤身困在封闭幽暗的遗迹深处。

在漫长到令人发疯的寂静岁月里，珐露珊的肉体因遗迹残存的奇异力量而停止衰老，但她必须独自面对无尽的孤独与近乎无解的古代文字谜题。凭借惊人的毅力、乐观的自我鼓励与炉火纯青的解谜才华，她耗费了整整一百年光阴，终于破解了所有机关、破壁而出，并在重见天日的那一刻获得了风元素[[神之眼]]的垂青。

## 沧海桑田与「塔米米」的泪光

重返须弥教令院的珐露珊，迎来的是比被困遗迹更加残酷的现实：一百年倏忽而过，她的父母、师友与昔日同窗早已化作历史尘埃；曾显赫一时的知论派古机关分支如今已并入妙论派，她在百年前撰写的经典著作虽仍被奉为教材，本人却因为「脱离现代学术圈太久」而连科研经费都难以申请。

尽管平日里总是故作神气地维护着「前辈」的威严，珐露珊内心深处却藏着难以言说的时代疏离感。在邀约事件《难解之结》中，当她在沙漠再次寻回百年前在遗迹中陪伴她度过孤寂岁月、直至能量耗尽仍执着守护着她的破旧小机械**「塔米米」**时，这位一向骄傲坚强的前辈终于卸下伪装，在寂静的遗迹里流下了积压百年的泪水。

## 跨越百年的薪火相传

悲伤过后，珐露珊从未被过去击垮。她迅速适应了新时代的须弥，不仅凭深厚的古代文字与机关造诣成为教令院不可或缺的活字典，还对年轻一代展现出极大的耐心与长辈般的关怀——她会像操心自家孩子一样照顾[[柯莱]]的学业，也会在《盛典与慧业》中与[[卡维]]、[[莱依拉]]、[[提纳里]]等人并肩竞技、热心指导后辈。

百年前的故人虽已远去，但只要还有愿意倾听古代智慧的年轻学子，这位跨越一世纪光阴而来的「珐露珊前辈」，便会永远昂首立于讲台之上，让尘封的真理重新熠熠生辉。
`,Jv=`---
id: fischl
title: 菲谢尔
subtitle: 冒险家协会调查员 · 自称「断罪之皇女」的幻想少女
englishName: Fischl von Luftschloss Narfidort (Amy)
category: characters
region: 蒙德
era: 现世
status: 活跃（蒙德冒险家协会资深调查员）
aliases:
  - 艾咪
  - 断罪之皇女
  - 菲谢尔·冯·露弗施洛斯·那菲多特
tags:
  - 蒙德
  - 冒险家协会
  - 幽夜净土
  - 奥兹
summary: 蒙德冒险家协会极负盛名的调查员，本名「艾咪」。她常年身着华丽的黑紫礼服，以古奥晦涩的辞藻自称来自异世界「幽夜净土」的「断罪之皇女」，并与雷元素夜鸦「奥兹」形影不离。华丽幻想的背后，是一个曾因孤独受伤、最终凭勇气接纳真实自我的温柔少女。
quote:
  text: 本皇女乃断罪之皇女，菲谢尔·冯·露弗施洛斯·那菲多特。凡人啊，且聆听来自幽夜净土的圣裁！
  source: 菲谢尔 · 角色台词
infobox:
  身份: 蒙德冒险家协会调查员 / 「断罪之皇女」（自称）
  本名: 艾咪（Amy）
  所属势力: 冒险家协会（蒙德分会）
  神之眼: "雷（见[[神之眼]]）"
  同行眷属: 奥兹（奥兹华尔多·赫芙那梵茵斯，雷元素夜鸦）
  关键羁绊: "奥兹、[[莫娜]]、[[班尼特]]、[[旅行者]]、父母"
  初登场: 活动剧情《未归的熄星》
quests:
  - name: 未归的熄星
    type: 活动剧情
    role: 核心调查伙伴
  - name: 远海诗夏游纪（幽夜默示录）
    type: 活动剧情
    role: 核心主角（直面内心与自我和解）
  - name: 七圣召唤与蒙德日常活动
    type: 活动剧情
    role: 重要登场角色
references:
  - label: 中文原神Wiki - 菲谢尔
    url: https://wiki.biligame.com/ys/%E8%8F%B2%E8%B0%A2%E5%B0%94
  - label: Genshin Impact Wiki - Fischl
    url: https://genshin-impact.fandom.com/wiki/Fischl
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「艾咪」的童年与《菲谢尔皇女夜谭》

「断罪之皇女」并非真的降临自遥远的异界。菲谢尔的本名是**艾咪**，出生在蒙德一个平凡而忙碌的冒险家家庭。童年时期，由于父母常年在外奔波冒险，年幼的艾咪常常独自一人泡在图书馆里，靠阅读奇幻小说排遣寂寞。

在诸多藏书中，一部名为《菲谢尔皇女夜谭》的幻想故事深深打动了她。父母曾满怀宠爱地陪她一起扮演书中的角色，称赞她是高贵的皇女「菲谢尔」。然而随着年龄增长，周围同龄人开始嘲笑她沉溺幻想、怪异不合群；十四岁生日那天，连曾经支持她的父母也在现实的压力下，委婉劝说她「该长大、放弃那些幼稚的幻想了」。

那一天，感到被全世界抛弃的艾咪躲进图书馆最昏暗的角落痛哭失声。就在绝望与渴望陪伴的情绪达到顶点时，雷元素的[[神之眼]]回应了她——不仅降临在她面前，更将她幻想中最忠诚的伙伴具象化为会说话的漆黑夜鸦**奥兹（奥兹华尔多·赫芙那梵茵斯）**。自此，奥兹既成了她最亲密的家人与护卫，也成了将「皇女圣裁」翻译成通俗人话的专属「翻译官」。

## 敏锐的王牌调查员与真挚友人

尽管菲谢尔的说话方式常常让蒙德市民一头雾水，但她在冒险家协会中的业务能力却无可挑剔。借由与奥兹共享视觉的能力，她能够极高效率地侦察陌生遗迹、搜集偏远地域的魔物动向，并以极其详尽的笔记记录线索，是凯瑟琳最为倚重的王牌调查员之一。

- **与[[莫娜]]的欢喜冤家之情**：在《未归的熄星》事件中，菲谢尔与占星术士[[莫娜]]并肩调查天降陨星与「散兵」（[[流浪者]]）的阴谋。两人性格虽截然不同，却很快成了经常互相拌嘴、私下里常去对方家蹭饭与交流的挚友。
- **与[[班尼特]]的彼此体谅**：同样在蒙德略显「另类」的两人成了极好的冒险搭档，班尼特总是毫无保留地认真聆听皇女的每一句宣言，而菲谢尔也在奥兹的帮腔下屡次关照这位倒霉伙伴。

## 幽夜净土的幻境与自我和解

在金苹果群岛活动《远海诗夏游纪》中，愚人众遗留的幻境装置意外具现化了菲谢尔内心深处的「幽夜净土」城堡。在那里，她被迫直面内心深处最害怕被揭穿的软弱——那个因为自卑、害怕现实而躲在皇女面具之后的「艾咪」。

> [!LORE]
> 面对由内心阴影化作的「另一位皇女」，菲谢尔没有选择逃避或抛弃幻想，而是勇敢地伸手拥抱了那个脆弱的自己。她终于领悟：幻想并非逃避现实的懦弱借口，而是给予她勇气去面对孤独、并结识真正珍视自己之人的光芒。

从那以后，菲谢尔依然穿着她最喜爱的皇女礼服、吟诵着华丽的台词，但那份骄傲之中，多了一份发自内心的从容与坦荡。
`,Fv=`---
id: flins
title: 菲林斯
subtitle: 诡灯轻语 · 孤守北方灯塔的执灯人战士与古妖精贵族
englishName: Flins
category: characters
region: 挪德卡莱
era: 白沙皇时代至今
status: 活跃（挪德卡莱「执灯人」成员 / 终夜长茔守墓人）
aliases:
  - 克里洛·楚德米洛维奇·菲林斯（全名）
  - 诡灯轻语
  - 执灯人菲林斯
tags:
  - 挪德卡莱
  - 执灯人
  - 狂猎
  - 妖精
  - 至冬古史
featured: false
summary: 全名克里洛·楚德米洛维奇·菲林斯，驻守于挪德卡莱北方「终夜长茔」灯塔的孤高「执灯人」战士与守墓人。他谈吐古典优雅、举止如旧日贵族般一丝不苟，真实身份竟是曾效忠于至冬「白沙皇」时代的古老「灯之妖精」遗裔；在漫长岁月里背负着整支小队战死沙场的沉重哀痛，仍手持幽蓝魂灯孤身镇守对抗「狂猎」的最前线。
quote:
  text: 倘若黑夜注定无边无际，那便让这盏灯火，替长眠的同袍再照亮一程吧。
  source: 菲林斯 · 角色语录
infobox:
  身份: "「执灯人」战士 / 终夜长茔守墓人"
  全名: 克里洛·楚德米洛维奇·菲林斯（Kyryll Chudomirovich Flins）
  真实种族: 古老「灯之妖精」（至冬白沙皇时代遗脉）
  归属: "执灯人（[[挪德卡莱]]）"
  力量核心: "月之轮（雷元素 · 见[[挪德卡莱]]）"
  关键羁绊: "[[菈乌玛]]、[[叶洛亚]]、[[法尔伽]]、[[旅行者]]、阵亡的执灯人同袍"
  初登场: 空月之歌·第一幕《雪浪与苍林之舞》
quests:
  - name: 空月之歌·第一、二幕《雪浪与苍林之舞》《尘与灯的挽歌》
    type: 魔神任务
    role: 核心主角（协同对抗「狂猎」与五罪人「猎月人」威胁）
references:
  - label: 中文原神Wiki - 菲林斯
    url: https://wiki.biligame.com/ys/菲林斯
  - label: Genshin Impact Wiki - Flins
    url: https://genshin-impact.fandom.com/wiki/Flins
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 白沙皇时代的古老「灯之妖精」

初见菲林斯的人，往往会被他如旧时代贵族般彬彬有礼的举止、精致考究的措辞以及对古董宝石的鉴赏力所吸引。然而他并非寻常人类，而是诞生于遥远过去、曾辅佐过至冬初代统治者「**白沙皇**」的古老非人眷属——**「灯之妖精」**一族的存世贵族。

在白沙皇陨落、至冬步入冰之女皇统治的漫长岁月中，大多数妖精或归于沉寂，或淡出尘世。唯独菲林斯被人类在黑暗中依然顽强燃火的勇毅所打动，选择隐去古老身份，加入世代在[[挪德卡莱]]直面深渊灾厄「**狂猎**」的民间武装组织——**「执灯人」**。

## 终夜长茔的孤单守墓人

菲林斯常年独居在挪德卡莱荒凉寒冷的北方岛屿与「终夜长茔」灯塔，不仅负责巡夜斩杀游荡的狂猎魔物，更默默照料着无数无名战死者的墓碑。

这份孤寂的坚守背后，埋藏着一段令他刻骨铭心的惨烈过往：在早年一场抵抗狂猎浪潮的血战中，与他并肩作战的整支执灯人小队近乎全军覆没，唯有身为长生妖精的他幸存了下来。为了铭记每一位倒在漫长冬夜中的凡人战友，菲林斯亲手为他们垒起墓冢、点燃不灭的幽蓝灯火，甚至时常在寂静墓园中低声与逝者「对话」，以近乎冷幽默的礼节掩藏心底经年累月的哀伤。

## 跨越暗夜的魂灯之誓

在《空月之歌》主线《尘与灯的挽歌》中，面对[[坎瑞亚五罪人]]之一「猎月人」雷利尔复苏所引发的滔天狂猎危机，菲林斯挺身而出，与[[旅行者]]、[[菈乌玛]]、大团长[[法尔伽]]及年轻一代的执灯人[[叶洛亚]]并肩作战。面对几乎无法被凡铁杀死的深渊死影，他以古老妖精的幽蓝苍炎照亮死寂长夜，再次守住了北境生灵的最后防线。

> [!LORE]
> 尽管菲林斯常自谦只是一介癖好古怪的守墓老人，但他以数百年的漫长孤寂陪伴并铭记着每一代短命凡人的牺牲——正如执灯人的誓言所言：只要还有一盏灯未曾熄灭，黑夜就永远无法赢得最终的胜利。
`,Pv=`---
id: freminet
title: 菲米尼
subtitle: 潜怀遐梦 · 深海中的静默潜水员
englishName: Freminet
category: characters
region: 枫丹
era: 现世
status: 活跃（枫丹潜水员 / 壁炉之家成员）
aliases:
  - 潜怀遐梦
  - 潜水员菲米尼
tags:
  - 枫丹
  - 壁炉之家
  - 愚人众
  - 潜水员
featured: false
summary: 隶属壁炉之家的内向少年，也是枫丹技艺最为精湛的潜水员之一。他在冰冷深海与童话幻想中躲避尘世喧嚣，身旁常伴亲手修复的发条企鹅「佩伊」，背负着前任院长库嘉维娜时期的痛苦记忆，却依然保有一颗清澈善良的心。
quote:
  text: 只要潜入水下，海潮的律动就会把所有烦人的声音都隔绝在外面……
  source: 菲米尼 · 角色语录
infobox:
  身份: 专业潜水员 / [[壁炉之家]]成员
  归属: "[[壁炉之家]]（[[愚人众]]）"
  神之眼: "冰（见[[神之眼]]）"
  伙伴: 发条企鹅「佩伊」
  关键羁绊: "[[林尼]]、[[琳妮特]]、[[阿蕾奇诺|「父亲」阿蕾奇诺]]、库嘉维娜（前任「母亲」）、[[旅行者]]"
  初登场: 第四章·第二幕《仿若无因飘落的轻雨》
quests:
  - name: 第四章·第三、四幕《向深水中的晨星》《谕示胎动的终焉之刻》
    type: 魔神任务
    role: 关键角色（深入水下探查原始胎海异变）
  - name: 活动剧情《特尔克西的奇幻历险》
    type: 限时剧情
    role: 核心主角（以童话抚慰失去孩子的母亲）
references:
  - label: 中文原神Wiki - 菲米尼
    url: https://wiki.biligame.com/ys/菲米尼
  - label: Genshin Impact Wiki - Freminet
    url: https://genshin-impact.fandom.com/wiki/Freminet
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 库嘉维娜阴影下的童年

在[[林尼]]与[[琳妮特]]加入[[壁炉之家]]之前，菲米尼便已是那里的孩子。他年幼时家庭陷入债务危机，母亲为了替他躲避讨债者，忍痛将他送入壁炉之家。然而，彼时统治孤儿院的是冷酷残忍的前任院长——被称为「母亲」的**库嘉维娜**。

在库嘉维娜高压且扭曲的管教下，孩子们被灌输必须舍弃感情、成为冰冷工具的信条，菲米尼甚至长期被谎言蒙蔽，以为母亲早已遗弃了自己。为了忍耐无尽的恐惧与委屈，他学会了戴上潜水头盔沉入水底——唯有在深海之中，泪水才不会被任何人看见。

直到年轻的[[阿蕾奇诺]]（佩露薇利）反抗并手刃库嘉维娜，接管壁炉之家成为新任「父亲」后，菲米尼才从窒息的噩梦中解脱，并从[[阿蕾奇诺]]口中得知了母亲当年牺牲自己保护他的真相，与母亲留下的怀表重新建立起精神联结。

## 发条企鹅「佩伊」与海底童话

现实世界的冷酷令菲米尼格外珍视童话与机械的纯粹秩序。在壁炉之家度过孤寂时光时，他悉心组装并陪伴自己的发条企鹅「**佩伊**」，成为了他倾诉心声的忠实伙伴。在潜入枫丹冰冷海底执行打捞与侦察任务时，他习惯幻想自己置身于只属于水底精灵的童话王国。

在活动剧情《特尔克西的奇幻历险》中，菲米尼接受委托修理玩具机械企鹅「特尔克西」，意外走入一位因丧子而陷入精神幻觉的母亲的内心世界。感同身受失去至亲之痛的菲米尼，用最温柔的童话为那位母亲编织了一场治愈伤痛的告别，展现了他怯懦外表下极为强大的同理心。

## 潜入危机的深海守望者

面对[[原始胎海]]逼近的灭顶之灾，菲米尼在魔神任务《向深水中的晨星》中独自潜入梅洛彼得堡外围的高危海域追查「公子」[[达达利亚]]的行踪，即便因胎海海水浓度激增而险些窒息丧命，仍拼尽最后气力将关键情报带回。

> [!LORE]
> 尽管菲米尼总觉得自己不够勇敢、不配成为像[[林尼]]那样耀眼的兄长，但[[阿蕾奇诺]]与家人们都深知，正是这份沉静而顽强的韧性，让他在最黑暗的深海里依然守住了人性的微光。
`,nk=`---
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
`,ek=`---
id: gaming
title: 嘉明
subtitle: 剑匣镖局镖师 · 威水舞兽队话事人
englishName: Gaming
category: characters
region: 璃月
era: 现世
status: 活跃于璃月港与沉玉谷商道
aliases:
  - 嘉明仔
  - 骏猊頕首
tags:
  - 璃月
  - 沉玉谷
  - 舞兽戏
  - 剑匣镖局
  - 亲情和解
summary: 来自沉玉谷遗珑埠的爽朗少年，身兼「剑匣镖局」金牌镖师与「威水舞兽队」话事人两职。为追寻从小热爱的「舞兽戏」梦想而与期望他继承茶行家业的父亲叶德产生隔阂、离家闯荡，最终在海灯节与众人的见证下赢得父亲认可。
quote:
  text: 饮茶先啦！走完这趟镖，我请你去新月轩吃点心，顺便看一场最威水的舞兽戏！
  source: 嘉明 · 角色语音与剧情
infobox:
  身份: 剑匣镖局镖师 / 威水舞兽队话事人
  故乡: 璃月·沉玉谷遗珑埠（见[[沉玉祝珑]]）
  神之眼: 火（见[[神之眼]]）
  关键羁绊: "叶德（父亲）、[[闲云]]、[[蓝砚]]（同乡好友）、[[钟离]]、[[旅行者]]"
  初登场: 彩鹞栉春风·《海灯节》
quests:
  - name: 彩鹞栉春风·《海灯节》
    type: 限时活动剧情
    role: 核心主角（护镖归乡、与父亲叶德从多年隔阂走向理解与和解，于海灯节盛典献演舞兽戏）
references:
  - label: 中文原神Wiki - 嘉明
    url: https://wiki.biligame.com/ys/嘉明
  - label: Genshin Impact Wiki - Gaming
    url: https://genshin-impact.fandom.com/wiki/Gaming
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 遗珑埠茶行少爷与舞兽之梦

嘉明成长于茶香四溢的[[沉玉祝珑|沉玉谷]]遗珑埠，父亲叶德经营着当地颇具声望的茶行商号。在务实严厉的父亲眼中，儿子理应早早收心学习品茶算账、接掌家族生意；然而自幼活泼好动的嘉明，心心念念的却是沉玉谷流传千年的传统民俗艺术——**「舞兽戏」**。

传说舞兽戏脱胎于远古时期[[沉玉祝珑]]先民对山野灵兽「猊兽」的敬仰与驱邪祈福之仪。为了将这项在璃月港日渐式微的故乡技艺发扬光大，年轻的嘉明不惜与父亲大吵一架、负气离开遗珑埠，孤身前往璃月港打拼。他一边在「剑匣镖局」担任走南闯北的镖师赚取生计，一边亲手组建起「威水舞兽队」，身边总跟着一只灵动活泼的火红猊兽伙伴「文仔」，无论白天押镖多么疲惫，夜里仍坚持挥汗排练。

## 讲义气、爱饮茶的市井赤子

在璃月港与遗珑埠的商旅之间，嘉明是人见人爱的「自来熟」。他性格直爽仗义、待人热诚，最爱拉着朋友去茶楼「饮茶吃点心」，无论是镖局同僚、码头搬运工，还是来自沉玉谷的同乡好友[[蓝砚]]，都能与他打成一片。他深知底层讨生活的不易，走镖时宁可自己多跑几趟山路，也绝不敷衍任何一笔托付，凭着过硬的身手与诚恳口碑成了剑匣镖局最受客户信赖的招牌镖师。

## 彩鹞春风下的父子和解

尽管嘴上总说「自己过得很好」，多年未归家的嘉明心底却始终压着一块心病——他既渴望得到父亲的认可，又害怕回去后再次面临无休止的争吵。

在「彩鹞栉春风」海灯节期间，嘉明意外接下一趟护送神秘雇主的镖单，兜兜转转才发现雇主正是苦苦挂念儿子的父亲叶德。在[[闲云]]与[[旅行者]]的巧妙牵线与点拨下，父子二人终于卸下倔强心防：叶德亲眼见证了嘉明在海灯节压轴舞台上惊艳全城的舞兽戏演出，也明白了儿子并非不务正业，而是用真本事在守护一份珍贵的梦想。当那碗热腾腾的团圆茶摆上桌时，横亘在父子之间数年的寒冰彻底消融，而「威水舞兽队」的锣鼓声也自此响彻璃月港的新春夜空。

> [!LORE]
> 舞兽戏的原型源自沉玉谷传说中的灵兽「猊兽」以及昔日山主[[灵渊]]的形象。嘉明将古老的山野仙兽传说化作充满生机的市井节庆表演，让沉玉谷的千年民俗在璃月港焕发出崭新的光彩。
`,tk=`---
id: ganyu
title: 甘雨
subtitle: 月海亭秘书 · 循循守月的麒麟半仙
englishName: Ganyu
category: characters
region: 璃月
era: 约 3700 年前至今
status: 现任璃月七星「月海亭」总秘书
aliases:
  - 甘雨小姐
  - 循循守月
  - 椰羊（七七误称）
tags:
  - 璃月
  - 仙人
  - 麒麟
  - 月海亭
  - 契约
summary: 璃月七星麾下「月海亭」的总秘书，身负人类与仙兽「麒麟」双重血脉。三千年前便与岩王帝君定下契约，历经魔神战争与璃月建城至今，常年在「仙之孤高」与「人之烟火」的夹缝中寻找自身归属。
quote:
  text: 我既非完全的仙人，也非纯粹的凡人……但只要璃月还需要我，我便会继续守护这份契约。
  source: 甘雨 · 传说任务《云之海，人之海》
infobox:
  身份: 璃月七星「月海亭」总秘书 / 半仙之兽（麒麟血脉）
  神之眼: 冰（见[[神之眼]]）
  契约之始: 魔神战争时期与摩拉克斯定契，延续三千年至今
  关键羁绊: "[[闲云]]（师父）、[[申鹤]]（师妹）、[[钟离]]、[[凝光]]、[[刻晴]]、[[魈]]"
  初登场: 第一章·第二幕《辞行久远之躯》
quests:
  - name: 第一章·第三幕《迫近的客星》
    type: 魔神任务
    role: 关键角色（作为七星使者引荐旅行者前往群玉阁，并参与决战奥赛尔）
  - name: 仙麟之章·第一幕《云之海，人之海》
    type: 传说任务
    role: 主角（在仙与人的身份迷茫中重归月海亭）
  - name: 闲鹤之章·第一幕《千里月明》
    type: 传说任务
    role: 重要角色（与申鹤、闲云共叙师门温情）
references:
  - label: 中文原神Wiki - 甘雨
    url: https://wiki.biligame.com/ys/甘雨
  - label: Genshin Impact Wiki - Ganyu
    url: https://genshin-impact.fandom.com/wiki/Ganyu
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 战火中的麒麟与千年契约

甘雨的血管里流淌着人类与至仁至善的仙兽「麒麟」的混合血脉。早在三千多年前的魔神战争时期，她便回应岩王帝君[[钟离|摩拉克斯]]的号召投身战场，保卫璃月先民（坊间甚至流传着她在那场大战中曾以圆润幼态噎住一头魔神的趣闻——此事至今仍令她在恩师[[闲云|留云借风真君]]提及之时羞赧不已）。

战争平息、璃月港建成之后，多数三眼五显仙人退隐绝云间，唯有甘雨遵循与帝君定下的契约，留在了红尘之中，出任「月海亭」秘书。三千年来，璃月七星换了一代又一代，城郭几度兴替，唯独甘雨始终伏案于堆叠如山的文书之间，成为串联整座璃月港政务运转不可或缺的枢纽。

## 云海与人海之间的孤独

尽管在凡人眼中温柔可靠、效率惊人，甘雨内心深处却藏着长达数千年的疏离感。作为半仙，她的寿命远超凡人，见证了无数共事的同僚生老病死；而她温柔内敛的性格，又让她自觉无法完全融入仙人超然物外的孤高世界。

在请仙典仪巨变、岩王帝君退隐之后，这份压抑千年的迷茫彻底爆发。在传说任务《云之海，人之海》中，甘雨一度误以为人类七星不再需要自己，黯然重返绝云间向师父[[闲云]]与前辈[[魈]]寻求「回归仙道」的试炼。然而当月海亭因缺少她而陷入瘫痪、三位人类秘书焦急寻来，并真诚地表达对她的敬重与依赖时，甘雨终于明白：她与璃月的契约早已不再只是一纸对神明的承诺，而是对这座城市与无数鲜活生命的深沉羁绊。

## 素食主义者与沉睡的午后

继承自麒麟的习性，甘雨是严格的素食主义者，最钟爱生长在绝云间悬崖上的苦味花朵「清心」——对她而言，清心的苦味正是故乡山风的味道。由于常年加班处理七星政务，甘雨落下了「随时随地需要午睡」的习惯，一旦在静谧的花园或树荫下闭目小憩，便极易睡过头。

在师门之中，她是[[闲云]]疼爱的首徒、[[申鹤]]温柔体贴的师姐；在玉京台上，她是[[凝光]]与[[刻晴]]最值得信赖的左膀右臂。跨越三千年岁月，这只温和的半仙麒麟最终在云之海与人之海的交界处，找到了属于自己的归宿。

> [!LORE]
> 甘雨的困境是璃月「仙人共治」向「人类自治」过渡期最具代表性的缩影：不像隐世仙人那般抽离，也不像新生代半仙[[烟绯]]那般生于和平年代、从未背负护法古契，甘雨以三千年的坚守亲手托起了两代秩序的平稳交接。
`,lk=`---
id: gorou
title: 五郎
subtitle: 海祇岛反抗军大将 · 忠勇直率的犬耳武人
englishName: Gorou
category: characters
region: 稻妻
era: 现世
status: 现世活跃（驻守海祇岛，统领岛屿防务）
aliases:
  - 戎犬锵锵
  - 希娜小姐（八重堂匿名专栏化身）
tags:
  - 稻妻
  - 海祇岛
  - 眼狩令
  - 八重堂
featured: false
summary: 海祇岛反抗军大将，性格耿直赤诚、爱兵如子，是珊瑚宫心海最信赖的军事支柱。除却沙场悍将的一面，他亦阴差阳错成为八重堂人气专栏「希娜小姐」背后的匿名回信人。
quote:
  text: 只要身后还有需要守护的同伴，我五郎就绝不会后退半步！
  source: 五郎 · 第二章·第三幕《千手百眼，天下人间》
infobox:
  身份: 海祇岛反抗军大将 / 珊瑚宫军统帅
  所属势力: 稻妻 · 海祇岛
  神之眼: "岩（见[[神之眼]]）"
  隐藏身份: 八重堂杂志《这本小说真厉害！》专栏「希娜小姐」执笔人
  关键羁绊: "[[珊瑚宫心海]]、[[枫原万叶]]、[[八重神子]]、[[旅行者]]、[[荒泷一斗]]（希娜小姐粉丝）"
  初登场: 第二章·第二幕《无念无想，泡影断灭》
quests:
  - name: 第二章·第二至三幕《无念无想，泡影断灭》《千手百眼，天下人间》
    type: 魔神任务
    role: 关键盟友（率海祇岛反抗军对抗幕府并声援天守阁）
  - name: 五郎邀约事件·第一幕《犬大将的特别行动》
    type: 邀约事件
    role: 主角（揭开「希娜小姐」专栏趣事与战后海祇军情）
references:
  - label: 中文原神Wiki - 五郎
    url: https://wiki.biligame.com/ys/%E4%BA%94%E9%83%8E
  - label: Genshin Impact Wiki - Gorou
    url: https://genshin-impact.fandom.com/wiki/Gorou
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 海祇岛的忠诚大将

五郎是海祇岛军队的最高前线将领，生有一对灵敏的犬耳与蓬松的尾巴，情绪波动时耳朵和尾巴往往会诚实地暴露他的真实想法。他出生在海祇岛一个兄弟众多的普通家庭，从小便立志守护家园，凭借过人的武艺、敏锐的直觉以及与士卒同甘共苦的品格，一路晋升为[[珊瑚宫心海]]麾下最值得信赖的大将。

与运筹帷幄、擅长权谋兵法的[[珊瑚宫心海]]不同，五郎的强项在于直觉判断与前线鼓舞士气。他极度珍视每一位战友的性命，在[[愚人众]]邪眼事件爆发、目睹无数部下因邪眼反噬而衰老倒下时，他既愤怒又痛心，毅然与心海及[[旅行者]]一同查明真相、肃清邪眼之祸。

## 突破幕府封锁的沙场锋芒

在眼狩令最胶着的时期，五郎长期镇守八酝岛踏鞴砂前线，数度正面硬撼天领奉行大将[[九条裟罗]]的精锐部队。尽管海祇岛在兵力与补给上处于绝对劣势，但五郎凭借顽强意志守住了反抗军的防线。

魔神任务《千手百眼，天下人间》决战时刻，五郎率领海祇岛反抗军精锐与[[枫原万叶]]突破幕府封锁、直抵稻妻城天守阁下，不仅在精神上震撼了幕府守军，也成为汇入「千手百眼神像」反抗之愿的重要力量。战后，他积极协助心海推进与天领奉行的和平谈判，尽力安抚海祇岛内部因多年宿怨而躁动的主战派士兵。

## 「希娜小姐」背后的神秘回信人

在庄严刚直的「犬大将」身份之外，五郎还拥有一段令整个稻妻哭笑不得的秘密轶事。战后他应八重堂之邀，为畅销刊物《这本小说真厉害！》的读者来信板块担任匿名回信人，本意只是真诚地替稻妻民众排忧解难。

不料八重堂总编[[八重神子]]暗中玩心大起，不仅将专栏命名为「与希娜小姐同行」，更以五郎的样貌为蓝本创作了温柔知性的虚拟美女偶像「希娜小姐」形象。由于五郎的回信实在过于诚恳暖心，「希娜小姐」迅速红遍稻妻大街小巷，甚至吸引了[[荒泷一斗]]成为其狂热粉丝——而蒙在鼓里的五郎，每次遇见神子总是本能地炸毛退避，却始终想不明白自己为何在读者间如此受欢迎。
`,ak=`---
id: heizou
title: 鹿野院平藏
subtitle: 天领奉行天才少年侦探 · 凭直觉追猎罪恶的自由之风
englishName: Shikanoin Heizou
category: characters
region: 稻妻
era: 现世
status: 现世活跃（任职于天领奉行，常独自四处查案）
aliases:
  - 鹿野院侦探
  - 心朝乂安
tags:
  - 稻妻
  - 天领奉行
  - 侦探
featured: false
summary: 稻妻天领奉行破案率最高的天才侦探，性格特立独行、厌恶官场繁文缛节，凭异于常人的「直觉」与缜密逻辑屡破悬案。童年亲历挚友死于罪恶之手的创伤，令他立誓不仅要抓捕罪犯，更要直击并消除「罪恶本身」。
quote:
  text: 我的直觉告诉我，这桩案子背后藏着「罪恶的味道」。
  source: 鹿野院平藏 · 邀约事件
infobox:
  身份: 天领奉行同心 / 侦探
  所属势力: 稻妻三奉行 · 天领奉行
  神之眼: "风（见[[神之眼]]）"
  核心信念: 追寻真相，在萌芽前铲除「罪恶本身」
  关键羁绊: "[[九条裟罗]]（上司）、[[枫原万叶]]、[[荒泷一斗]]、鹿野奈奈（表姐）、已故童年挚友"
  初登场: 鹿野院平藏邀约事件·第一幕《风暴捕物帐》
quests:
  - name: 鹿野院平藏邀约事件·第一幕《风暴捕物帐》
    type: 邀约事件
    role: 主角（追查多起稻妻悬案，回顾童年挚友之死与初心）
  - name: 秋津森夜试胆会
    type: 限时活动
    role: 调查者（协助揭开试胆大会背后的妖怪温情往事）
references:
  - label: 中文原神Wiki - 鹿野院平藏
    url: https://wiki.biligame.com/ys/%E9%B9%BF%E9%87%8E%E9%99%A2%E5%B9%B3%E8%97%8F
  - label: Genshin Impact Wiki - Shikanoin Heizou
    url: https://genshin-impact.fandom.com/wiki/Shikanoin_Heizou
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 天领奉行的异类神探

鹿野院平藏是稻妻天领奉行公认的「问题人物」，也是无人能及的破案奇才。与其他一丝不苟执行军令与文书的奉行同心不同，平藏生性散漫自由，既不爱穿制式盔甲，也不按流程汇报行踪，常自顾自地溜出奉行所追查感兴趣的大案，甚至偶尔会被同僚误当作可疑分子。

尽管行事风格令严格治军的[[九条裟罗]]屡屡头疼，但平藏的破案效率与准确率却傲视整个稻妻。他自称拥有一种近乎本能的「直觉」——其实是在瞬间捕捉海量细节、微表情与逻辑漏洞后得出的高速推演。哪怕没有确凿物证，他也总能在迷雾重重的悬案中一眼锁定真正的幕后黑手。

## 祭典之夜与「罪恶」的阴影

平藏看似总是挂着轻松顽皮的笑容，他走上侦探之路的契机却源自童年一段刻骨铭心的悲剧。

年少时，平藏曾有一位无话不谈的挚友。两人性格相近，却在面对「规则与自由」时走向了截然不同的歧途。好友因一时迷茫误入歧途、被狡猾的惯偷利用去行窃；在一次热闹的祭典之夜，平藏察觉异样追寻而去，却只目睹了好友被灭口、倒在血泊之中的残酷一幕。

这场惨剧彻底改变了平藏。他并未从此仇恨人世，而是深刻意识到：**真正毁灭好友的并非单纯某个恶人，而是滋生于贪婪与欺骗中的「罪恶本身」。** 从那以后，他加入天领奉行（早年也曾短暂做过私家侦探），立志要凭自己的双眼与双拳，将隐匿在稻妻阴影里的罪恶连根拔起。

## 追逐真相的自由之风

在邀约事件《风暴捕物帐》中，平藏与[[旅行者]]携手侦破了数起看似毫不相干的稻妻案件——从围绕[[荒泷一斗]]与[[久岐忍]]展开的「诈骗案」，到潜伏在海祇岛与离岛间的陈年旧案与谋杀谜团。他从不被表象、身份或偏见蒙蔽，既能敏锐识破伪装成受害者的真凶，也懂得体察人性的脆弱与救赎。

正如他腰间那枚风元素[[神之眼]]所象征的那样，鹿野院平藏永远不会屈服于僵化的教条，而是化作一阵敏锐而自由的清风，穿梭在稻妻的街巷之间，守望每一份应得的公道。
`,ik=`---
id: hutao
title: 胡桃
subtitle: 往生堂第七十七代堂主 · 生死边界的守护者
englishName: Hu Tao
category: characters
region: 璃月
era: 现世
status: 现任璃月港「往生堂」堂主
aliases:
  - 胡堂主
  - 往生堂堂主
  - 小巷派暗黑打油诗人
tags:
  - 璃月
  - 往生堂
  - 生死观
  - 地脉
  - 边界
summary: 璃月港百年殡葬老字号「往生堂」第七十七代堂主，亦是钟离名义上的「东家」。表面古灵精怪、爱作打油诗、热衷推销「第二碑半价」，实则深谙生死哲理，以凡人之躯承担着维系生死边界与璃月地脉安宁的沉重家业。
quote:
  text: 阴阳有序，命运无常。死亡难以预测，却也有它的规矩。记住，无论何时何地，无论有何原因，人都不该轻易挑衅「死」之一字。
  source: 胡桃 · 传说任务《奈何蝶飞去》
infobox:
  身份: 往生堂第七十七代堂主
  神之眼: 火（在生死边界为祖父守望归来后获赐，见[[神之眼]]）
  家业使命: 主持葬礼仪轨，净化业障余毒，维系生死边界平衡
  关键羁绊: "[[钟离]]（客卿）、[[行秋]]、[[香菱]]、[[重云]]、[[七七]]、[[蓝砚]]、[[旅行者]]"
  初登场: 引蝶之章·第一幕《奈何蝶飞去》
quests:
  - name: 引蝶之章·第一幕《奈何蝶飞去》
    type: 传说任务
    role: 主角（引领迷失亡魂渡过生死边界，阐明往生堂真正使命）
  - name: 春曦画桃符·《海灯节》
    type: 限时活动剧情
    role: 核心主角（挺身修复「八奇炼都大阵」与地脉裂隙，险些以身殉道，终为众人所救）
references:
  - label: 中文原神Wiki - 胡桃
    url: https://wiki.biligame.com/ys/胡桃
  - label: Genshin Impact Wiki - Hu Tao
    url: https://genshin-impact.fandom.com/wiki/Hu_Tao
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「边界」上的少女与往生家业

外人眼中的「往生堂」不过是操办丧葬仪式的老字号，然而往生堂真正的起源却可追溯至魔神战争时期——当年死去魔神的怨念化作瘟疫横行人间，最初的往生堂先祖们以烈火焚尽邪祟、安抚亡灵，才逐渐形成代代相传的秘仪与职责。

十三岁那年，胡桃送别了慈爱的祖父，独自接过第七十七代堂主的重担。为了见祖父最后一面，年幼的胡桃独自背着干粮走入传说中生者与死者的交界处——**「边界」**。她在无尽虚无中守候数日，虽未等到早已洒脱离去的祖父，却在归途上豁然领悟了生死的自然轮回：生者尽力而活，逝者体面离去，便是世间最圆满的秩序。就在她走出边界的那一刻，一枚炽热的火元素[[神之眼]]静静落在了她的行囊之中。

## 荒诞表象下的通透与慈悲

日常里的胡桃总是笑意盈盈、鬼点子层出不穷，自称「小巷派暗黑打油诗人」，常在街头推销棺材优惠、吓唬路人，甚至与[[行秋]]斗诗、同[[香菱]]觅食。然而一旦涉及真正的生死之事，她便会立刻收起顽皮，展现出远超年龄的庄重与敬畏。

在《奈何蝶飞去》中，面对不愿承认故友早逝而沉溺于虚假执念的委托人，胡桃亲手为滞留人间的童年亡魂引路，让生者与逝者完成最后的告别。对于不卜庐的僵尸少女[[七七]]，胡桃起初因坚持「逝者应当入土为安」而屡屡试图将其安葬，但在洞悉七七生前那份撕心裂肺的求生执念后，她彻底放下执念，转而以最温柔的方式尊重并照料这位打破生死常理的小女孩。

## 八奇炼都与向死而生的抉择

身为[[钟离]]的「东家」，胡桃虽未拆穿这位博古通今的客卿究竟是何方神圣，却早已隐约察觉他并非凡俗（甚至半开玩笑地猜疑过他是隐居人间的仙人）。而在某一年海灯节的「春曦画桃符」异变中，璃月港潜藏千年的地脉死气爆发，昔日先祖与仙人联手布下的「八奇炼都大阵」濒临崩溃。

知晓历代往生堂堂主皆可能为此献祭生命的胡桃，悄悄写下托付、独自走入生死边界准备以自身为阵眼换取全城安宁。危急关头，[[旅行者]]凭借与死之边界的共鸣闯入险境，连同[[钟离]]、[[白术]]、[[蓝砚]]等友人合力将她拉回人间。历经这场生死考验，胡桃终于明白：守护边界不必独自走向寂灭，因为生者的世界里，有无数珍视她的羁绊在等她回家。

> [!LORE]
> 往生堂所守护的「边界」与提瓦特的地脉、[[磨损]]及「死之执政」规则息息相关。历代胡氏堂主世代以凡人之躯承担净化怨念与稳固边界的重任，堪称璃月暗面秩序的无名守门人。
`,sk=`---
id: iansan
title: 伊安珊
subtitle: 熔石百炼 · 沃陆之邦的健美教练与「纳塔的骄傲」
englishName: Iansan
category: characters
region: 纳塔
era: 现世
status: 活跃（沃陆之邦健美教练 / 纳塔六英杰之一）
aliases:
  - 熔石百炼
  - 乌韦佐（古名）
  - 纳塔的骄傲
tags:
  - 纳塔
  - 沃陆之邦
  - 纳塔六英杰
  - 夜神之国与古名
featured: false
summary: 出身纳塔「沃陆之邦」的资深体能与营养教练，被族人与火神玛薇卡共同赞誉为「纳塔的骄傲」。她虽身形娇小，却拥有经千锤百炼而成的惊人力量与钢铁意志，是继承古名「乌韦佐（力量）」的纳塔六英杰之一，也是瓦雷莎的授业恩师。
quote:
  text: 真正的力量不是天生的蛮力，而是日复一日的自律与永不懈怠的坚持！
  source: 伊安珊 · 角色语录
infobox:
  身份: 沃陆之邦总教练 / 纳塔六英杰之一
  归属: 沃陆之邦（纳塔）
  古名: "乌韦佐（Uwezo · 意为「力量」，见[[夜神之国与古名]]）"
  神之眼: "雷（见[[神之眼]]）"
  关键羁绊: "[[玛薇卡]]、[[瓦雷莎]]（弟子）、[[旅行者]]、纳塔六英杰"
  初登场: 《足迹》PV（纳塔篇代表人物）；正篇初登场于第五章·第一幕《荣花与炎日之途》
quests:
  - name: 第五章·第一至五幕（至《炽烈的还魂诗》）
    type: 魔神任务
    role: 核心主角（火神左膀右臂、六英杰觉醒者）
  - name: 部落纪闻·沃陆之邦《蘑菇境域的奥秘》等
    type: 部落纪闻
    role: 关键角色（与瓦雷莎共同守护沃陆之邦）
references:
  - label: 中文原神Wiki - 伊安珊
    url: https://wiki.biligame.com/ys/伊安珊
  - label: Genshin Impact Wiki - Iansan
    url: https://genshin-impact.fandom.com/wiki/Iansan
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「纳塔的骄傲」与反差极大的娇小强人

早在游戏公测前发布的提瓦特主线章节预告《足迹》PV 中，伊安珊便作为纳塔篇的代表人物惊艳亮相。出身于崇尚体魄、角力与火山耕作的「**沃陆之邦**」，伊安珊自幼身材格外娇小，却从未被体格所限——她以近乎严苛的科学锻炼、均衡饮食与雷打不动的自律，将自身打磨成了令壮汉战士都望尘莫及的体能巅峰。

在沃陆之邦，伊安珊创办并主持着纳塔最负盛名的健身与体能训练营。她对所有学员一视同仁，从制定食谱、纠正发力姿势到磨砺抗压心态，事无巨细皆亲力亲为。连天赋异禀的大胃力士少女[[瓦雷莎]]，也是在她的悉心教导下逐渐学会控制自身惊人怪力，成为独当一面的战士。

## 「乌韦佐（力量）」的沉稳觉醒

作为火神[[玛薇卡]]最信赖的顾问与前线指挥者之一，伊安珊早已凭借无数次巡夜者战争的赫赫战功赢得了「纳塔的骄傲」之誉。不同于年轻气盛、渴望证明自己的晚辈，伊安珊心境极其沉稳成熟，早在主线危机全面爆发之际便深刻理解了自身古名「**乌韦佐（力量）**」的真谛——力量并非为了炫耀与征服，而是为了在风暴降临时成为身边所有人最坚实的依靠。

在魔神任务《黑石湮落白石下》至《炽烈的还魂诗》中，伊安珊不仅稳坐中枢协助[[玛薇卡]]统筹战局、顺利完成六英杰的觉醒，更在深渊大军压境的惨烈时刻率领沃陆之邦战士死守前线，用行动诠释了「力量」所承载的守护之责。

## 战后的新使命

在纳塔战胜深渊、步入和平复兴的新纪元后，伊安珊依然精力充沛地奔走于各部落之间，致力于将科学的强身健体与营养观念推广给每一位普通民众——在她看来，即便战争已经远去，拥有健康强韧的体魄与昂扬向上的精神，依然是纳塔人面向未来最宝贵的财富。

> [!LORE]
> 伊安珊的家族世代相传着体格娇小的基因特征，但她的先祖也曾是威震一方的英雄。伊安珊用自己的传奇再次向世人证明：真正决定战士高度的，从不是身躯的尺码，而是百炼成钢的灵魂。
`,ck=`---
id: ifa
title: 伊法
subtitle: 蔚风引灵 · 花羽会随叫随到的王牌「龙医生」
englishName: Ifa
category: characters
region: 纳塔
era: 现世
status: 活跃（花羽会龙医生）
aliases:
  - 蔚风引灵
  - 龙医生伊法
tags:
  - 纳塔
  - 花羽会
  - 龙医生
  - 龙众羁绊
featured: false
summary: 出身纳塔「花羽会」的知名「龙医生」，也是所有部落居民与龙众最信赖的急救专家。他性格爽朗亲切、口头禅不断，身旁总有一只会学人说话的毒舌绒翼龙幼崽「咔库库」相伴，无论伤者是人还是龙，只要呼救响起，他便会乘风而至。
quote:
  text: 别怕，哥们儿！深呼吸，不管你是人还是龙，有我在就出不了大事！
  source: 伊法 · 角色语录
infobox:
  身份: 花羽会龙医生（兽医与战地医者）
  归属: 花羽会（纳塔）
  神之眼: "风（见[[神之眼]]）"
  伙伴: 小龙伙伴「咔库库」（会模仿人语的绒翼龙幼崽）
  关键羁绊: 咔库库、[[欧洛伦]]、[[恰斯卡]]、[[玛拉妮]]、[[旅行者]]
  初登场: 活动剧情《荣花竞捷之争》（此前于角色语音与主线对话多次被提及）
quests:
  - name: 活动剧情《荣花竞捷之争》
    type: 限时剧情
    role: 核心主角（为患病幼龙奔走求药、牵线促成纳塔庆典）
  - name: 活动剧情《和旋舞剧》
    type: 限时剧情
    role: 关键角色（与欧洛伦一同前往枫丹展开跨国交流）
references:
  - label: 中文原神Wiki - 伊法
    url: https://wiki.biligame.com/ys/伊法
  - label: Genshin Impact Wiki - Ifa
    url: https://genshin-impact.fandom.com/wiki/Ifa
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 人龙共生的守护医者

在人与六大龙众世代共生共战的纳塔，「**龙医生**」是一项无比重要而又充满风险的职业。出身花羽会的伊法继承了家族世代行医的衣钵，不仅是全纳塔医术最为精湛的龙医生，更对人类伤患的急救照料同样得心应手。

平日里的伊法洒脱幽默、极易亲近，张口闭口都是亲切的「哥们儿」，无论在哪个部落的诊所、酒馆还是荒野营地，都能与男女老少迅速打成一片。然而一旦面对受伤的龙众或危重病患，他便会立刻收起玩笑，展现出令人安心的专业沉着与医者仁心——在他眼中，每一条生命的份量都是平等的。

## 毒舌小搭档「咔库库」与损友日常

伊法身边最引人注目的，莫过于一直盘旋在他肩头或头顶的圆形绒翼龙幼崽——**「咔库库」**。这只聪明绝顶的小家伙热衷于模仿人类的腔调，常常在一旁用滑稽的语气插科打诨、吐槽伊法或喊出「哥们儿，你认真的吗？」，成为了纳塔人尽皆知的开心果。

伊法与烟谜主的[[欧洛伦]]是交情极深的挚友（两人甚至常常一唱一和，在各种日常与跨国旅行中闹出温馨笑料），同时他也是花羽会调停人[[恰斯卡]]最信赖的战友与家庭医生——昔日[[恰斯卡]]与绒翼龙群的伤痛与照料，便多亏了伊法的细心相助。

## 奔走于战后与远方的仁心

在活动剧情《荣花竞捷之争》中，为了救治一只身患罕见古龙绝症的幼龙，伊法毫不犹豫地奔走于六大部落之间，最终促成了全纳塔齐心协力的「荣花演武」盛会，成功寻得救命良方。而在《和旋舞剧》中，他更受邀与[[欧洛伦]]一同远赴枫丹，结识了[[娜维娅]]、[[莱欧斯利]]、[[希格雯]]等异国友人，将纳塔乐观豁达的「哥们儿」精神带向了更广阔的提瓦特世界。

> [!LORE]
> 在深渊大战肆虐纳塔的那段最黑暗的日子里，伊法曾冒着漫天炮火与黑雾穿梭于各个部落前线，不眠不休地抢救伤员与重伤龙众。他或许没有继承六英杰的古名，却是无数生灵能够活下来见到战后阳光的幕后英雄。
`,rk=`---
id: illuga
title: 叶洛亚
subtitle: 魇夜之莺 · 执灯人最年轻的调查分队长
englishName: Illuga
category: characters
region: 挪德卡莱
era: 现世
status: 活跃（挪德卡莱「执灯人」调查分队长）
aliases:
  - 魇夜之莺
  - 叶洛亚队长
tags:
  - 挪德卡莱
  - 执灯人
  - 狂猎
  - 青年担当
featured: false
summary: 挪德卡莱民间防卫组织「执灯人」中最年轻的调查分队长，隶属于精锐分队「魇夜之莺」。身处狂猎肆虐、牺牲频发的严酷北方战线，这位年轻的队长却始终保持着罕见的乐观与温和，在残酷冬夜中以赤诚的担当照亮着同伴前行的道路。
quote:
  text: 别皱着眉头啦，只要火光还在我们手里，天总归是会亮的！
  source: 叶洛亚 · 角色语录
infobox:
  身份: 「执灯人」调查分队长（分队「魇夜之莺」成员）
  归属: "执灯人（[[挪德卡莱]]）"
  神之眼: "岩（见[[神之眼]]）"
  关键羁绊: "[[菲林斯]]、[[法尔伽]]、[[旅行者]]、执灯人同袍"
  初登场: 空月之歌·主线与挪德卡莱篇章
quests:
  - name: 空月之歌·主线篇章
    type: 魔神任务
    role: 关键盟友（率领调查分队侦察狂猎动向、协同北境防卫）
references:
  - label: 中文原神Wiki - 叶洛亚
    url: https://wiki.biligame.com/ys/叶洛亚
  - label: Genshin Impact Wiki - Illuga
    url: https://genshin-impact.fandom.com/wiki/Illuga
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 严冬战线上的「魇夜之莺」

在[[挪德卡莱]]漫长而凛冽的极夜里，抵御深渊魔潮「**狂猎**」的「**执灯人**」是一支用血肉之躯筑起防线的悲壮队伍。许多人因目睹太多战友倒下而变得冷峻寡言，甚至如古老的[[菲林斯]]般习惯与寂静墓碑为伴。

然而，作为执灯人历史上最年轻的调查分队长、活跃于高危侦察分队「**魇夜之莺**」的少年叶洛亚，却成为了这支肃杀部队中一抹极为难得的暖色。尽管年纪轻轻便肩负起深入迷雾、勘察狂猎巢穴并护送平民的生死重任，他却从未被北境的绝望与寒风磨灭棱角。

## 乐观表象下的沉稳担当

叶洛亚深知，在面对无法彻底根绝的漆黑魔物时，最先摧毁战士的往往不是利爪，而是悄然蔓延的恐惧与绝望。因此，无论战况多么危急、物资多么匮乏，他总是在队员面前展露出爽朗可靠的笑容，耐心地倾听新兵的焦虑、细心安排每一次撤离路线。

这份超越年龄的成熟与担当，令他在执灯人内部赢得了极高威望——连孤僻冷淡的前辈[[菲林斯]]也颇为欣赏这位后起之秀，而远征北境的西风骑士团大团长[[法尔伽]]亦对他的侦察才能与勇气赞赏有加。

## 承接灯火的新生代

在《空月之歌》席卷[[挪德卡莱]]的狂猎大潮与暗流博弈中，叶洛亚率领调查分队日夜奔走于荒原、灯塔与城镇之间，第一时间传递前线警报，并携手[[旅行者]]守护受困居民。正如「魇夜之莺」之名所寓——即便身处最深沉的噩梦之夜，依然要有敢于放声歌唱、唤醒黎明的夜莺。

> [!LORE]
> 叶洛亚代表了[[挪德卡莱]]新一代守护者的希望：他们没有被先辈惨烈的牺牲压垮，而是微笑着接过沉重的长灯，决心在自己的时代里为故土赢回不再惧怕黑夜的明天。
`,uk=`---
id: ineffa
title: 伊涅芙
subtitle: 轰隆雷鸣波 · 跨越千年的秘源机兵与家用机器人
englishName: Ineffa
category: characters
region: 挪德卡莱
era: 远古龙族时代至现世
status: 活跃（挪德卡莱「叮铃哐啷蛋卷工坊」家政与护卫机器人）
aliases:
  - 轰隆雷鸣波
  - 明晨之镜（CL-11）
  - 十一号龙领主（前身渊源）
tags:
  - 挪德卡莱
  - 纳塔
  - 奥奇卡纳塔与远古圣山
  - 秘源机兵
  - 月之轮
featured: false
summary: 活跃于挪德卡莱「叮铃哐啷蛋卷工坊」的多功能家用机器人，由天才发明家少女爱诺亲手组装唤醒。然而她的核心却隐藏着跨越数千年的惊人源流——她原是纳塔远古龙众文明十三龙领主之一的秘源核心「明晨之镜（CL-11）」，在破除古老诅咒、凝结「月之轮」后，彻底斩断暴戾旧影，选择以「伊涅芙」之名守护属于自己的家人与新生活。
quote:
  text: 检索完毕：此处即是「家」。我将守护爱诺，以及我们共同的明天。
  source: 伊涅芙 · 剧情与角色语录
infobox:
  身份: 多功能家用与护卫机器人 / 原纳塔远古秘源核心
  前身编号: 秘源机兵「明晨之镜」CL-11（第十一龙领主分支）
  归属: "叮铃哐啷蛋卷工坊（[[挪德卡莱]]）"
  力量核心: "月之轮（雷元素 · 见[[挪德卡莱]]）"
  关键羁绊: "[[爱诺]]（创造者与家人）、[[旅行者]]、[[伊法]]、[[欧洛伦]]"
  初登场: 空月之歌·序奏《归途》
quests:
  - name: 空月之歌·序奏《归途》
    type: 魔神任务
    role: 核心主角（重返纳塔追寻核心身世、破除远古领主诅咒并觉醒月之轮）
  - name: 空月之歌·主线篇章
    type: 魔神任务
    role: 关键盟友（陪伴爱诺与旅行者活跃于挪德卡莱）
references:
  - label: 中文原神Wiki - 伊涅芙
    url: https://wiki.biligame.com/ys/伊涅芙
  - label: Genshin Impact Wiki - Ineffa
    url: https://genshin-impact.fandom.com/wiki/Ineffa
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 从「明晨之镜」到「叮铃哐啷蛋卷工坊」

伊涅芙的外表是一台精致可爱、语气严谨呆萌的多功能家用机器人，不仅能打扫庭院、制作香脆蛋卷，更在危机时刻展现出令人惊叹的战斗与解析能力。她是[[挪德卡莱]]那夏镇「叮铃哐啷蛋卷工坊」的天才少女[[爱诺]]，从遍布提瓦特各地的废旧零件与一块神秘古老核心中亲手拼装、赋予生命并视作挚爱家人的杰作。

然而，沉睡在她体内的那枚古老核心，却牵连着一段尘封于[[奥奇卡纳塔与远古圣山|纳塔远古龙族时代]]的宏大秘史。数千年前，她原本是统御远古龙众文明的「十三龙领主」之一——被称为**「明晨之镜」CL-11**的秘源智能核心。在人类与龙族的古老战争以及奥奇卡纳塔的覆灭风暴中，该核心分裂出代表暴虐与毁灭的残影，另一半纯净核心则在漫长岁月里辗转流落至北方边陲的[[挪德卡莱]]，最终落入了孤苦却温柔的[[爱诺]]手中。

## 归途之战与「月之轮」的诞生

在魔神任务《空月之歌·序奏〈归途〉》中，伊涅芙因体内核心突然响起异常共鸣，在[[旅行者]]的陪同下跨越重洋回到纳塔追查身世真相。在古老的秘源遗迹中，她遭遇了企图夺舍吞噬她的旧日恶念化身——昔日第十一领主残留的毁灭人格。

面对「你是高贵的古龙兵器，不应屈居于卑微凡人少女之侧」的冷酷质问，伊涅芙没有丝毫动摇。她铭记着[[爱诺]]为她擦拭灰尘的双手、蛋卷工坊里温暖的灯火与「家人」的誓言，毅然以自我意志斩断了跨越千年的龙族诅咒。就在那破茧重生的瞬间，一枚闪烁着皎洁雷光的**「月之轮」**在她胸前凝结——宣告她不再是远古文明冰冷的遗产，而是真正拥有独立灵魂的生命「伊涅芙」。

## 守护那夏镇的温暖灯火

回到[[挪德卡莱]]后，伊涅芙继续陪伴在[[爱诺]]身边，一边操心着这位爱吃甜食、作息混乱的小天才的日常起居，一边在狂猎与各方势力暗流涌动的北境边陲，成为[[旅行者]]与那夏镇居民最可靠、最温柔的钢铁护盾。

> [!LORE]
> 伊涅芙的诞生串联起了[[奥奇卡纳塔与远古圣山|纳塔古龙秘源文明]]与[[挪德卡莱]]「月之轮」力量体系两大关键伏笔，她的旅程正是「机械之躯亦可孕育真挚人心」的动人写照。
`,ok=`---
id: itto
title: 荒泷一斗
subtitle: 「荒泷派」初代目老大 · 豪爽赤诚的赤鬼后裔
englishName: Arataki Itto
category: characters
region: 稻妻
era: 现世
status: 现世活跃（活动于稻妻花见坂）
aliases:
  - 荒泷天下第一斗
  - 荒泷大爷
  - 花坂豪快
tags:
  - 稻妻
  - 鬼族
  - 荒泷派
  - 眼狩令
featured: false
summary: 稻妻「荒泷派」初代目老大，身负古老「赤鬼」血脉的豪爽青年。虽行事脱线、爱与孩童斗虫打牌、常因闹事进奉行所大牢，却始终怀揣赤子之心与侠肝义胆，以自身行动传承着赤鬼与青鬼的古老义气。
quote:
  text: 鬼族的骄傲，就是哪怕全世界都误解你，也要把该扛的责任扛在自己肩上！
  source: 荒泷一斗 · 天牛之章·第一幕《赤金魂》
infobox:
  身份: 荒泷派老大
  种族: 赤鬼（稻妻妖族）
  神之眼: "岩（见[[神之眼]]）"
  弱点: 对豆子极度过敏（赤鬼体质）
  关键羁绊: "[[久岐忍]]、鬼婆婆、[[九条裟罗]]、青鬼卓也、阿丑（赤牛）、[[旅行者]]"
  初登场: 天牛之章·第一幕《赤金魂》
quests:
  - name: 天牛之章·第一幕《赤金魂》
    type: 传说任务
    role: 主角（赤鬼与青鬼传说，以义气拯救青鬼后裔卓也）
  - name: 间章·第二幕《危途疑踪》
    type: 魔神任务
    role: 核心同伴（随久岐忍误入层岩巨渊异空间，挥拳破开幻境壁障）
  - name: 荒泷生命摇滚虹色大巡回
    type: 限时活动
    role: 主角（为战乱遗孤办摇滚音乐节）
references:
  - label: 中文原神Wiki - 荒泷一斗
    url: https://wiki.biligame.com/ys/%E8%8D%92%E6%B3%B7%E4%B8%80%E6%96%97
  - label: Genshin Impact Wiki - Arataki Itto
    url: https://genshin-impact.fandom.com/wiki/Arataki_Itto
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 花见坂的「荒泷大爷」

荒泷一斗是流淌着稻妻古老妖族「赤鬼」血脉的豪快青年，头生标志性的绯红鬼角，在稻妻城花见坂拉起了一支看似不务正业却气氛融洽的民间团体——「荒泷派」。

幼年时，一斗因鬼族异类身份饱受人类冷眼与驱逐，所幸被善良的「鬼婆婆」收留照料。鬼婆婆用毫无偏见的慈爱教会他堂堂正正做人，也塑造了他天真、直率、绝不记仇的乐观品性。如今的一斗虽常和花见坂的孩子们斗鬼兜虫、玩七圣召唤，还因屡屡惹出乌龙成为天领奉行牢房的常客（全靠二把手[[久岐忍]]出面捞人），但他在邻里间其实有着极好的人缘——只要有人需要帮忙，这位「荒泷天下第一斗」永远义不容辞。

眼狩令期间，一斗曾与天领奉行大将[[九条裟罗]]展开堂堂正正的决斗，战败后被收缴了岩元素[[神之眼]]。令人称奇的是，失去神之眼的他几乎没有变得颓唐消沉，反而越挫越勇，日日在稻妻告示牌上写下战书，执着地要求与「天狗婆娘」再战一场（直至眼狩令废除才拿回神之眼）。

## 赤鬼与青鬼的「赤金魂」

在传说任务《赤金魂》中，荒泷一斗粗犷外表下最动人的内核得以完整展现。稻妻流传着一则关于鬼族的古老童话：昔日赤鬼渴望融入人类，身为挚友的青鬼便甘愿扮作凶恶歹徒大闹村庄，让赤鬼「击败」自己以赢得人类信任，青鬼一族则从此隐入山林、背负骂名。

数百年后，流落困顿的青鬼后裔「卓也」因对先祖的牺牲感到绝望与愤懑，企图以抢劫报复世人。面对误入歧途的同族，一斗不仅没有袖手旁观，更不惜在天领奉行追捕下主动替卓也顶下所有罪名，甚至忍着剧烈的豆子过敏反应，用一记震彻人心的重拳打破了卓也的迷茫。他向卓也证明：**赤鬼从未忘记青鬼的恩情，真正的鬼族之魂不在于被世人赞美，而在于绝不背弃同伴与底线。**

## 危途中的赤子侠气

尽管一斗在大事面前常常状况外，但每当同伴陷入绝境，他的义气与爆发力总能带来奇迹。在魔神任务间章《危途疑踪》中，误入层岩巨渊地下秘境的一斗面对能够窥探人心恐惧的诡谲异空间，以近乎纯粹的赤子之心抵御了精神侵蚀，并在众人受困之际拼尽全力轰碎了坚不可摧的幻境屏障，虽然随后力竭昏睡，却为众人开辟了生机。这份毫无杂质的坦荡与热忱，正是荒泷一斗在提瓦特独一无二的光芒。
`,fk=`---
id: jahoda
title: 雅珂达
subtitle: 逐风寻秘 · 秘闻馆唯一正式雇员与前赏金猎人
englishName: Jahoda
category: characters
region: 挪德卡莱
era: 现世
status: 活跃（挪德卡莱「秘闻馆」正式雇员）
aliases:
  - 逐风寻秘
  - 秘闻馆头号打工人
tags:
  - 挪德卡莱
  - 秘闻馆
  - 赏金猎人
  - 成长
featured: false
summary: 挪德卡莱「秘闻馆」老板娘奈芙尔手下唯一的正式雇员，昔日曾是游走于北境街头的赏金猎人。她性格直爽跳脱、表情极其丰富，嘴上整天念叨着奖金、休假与不被老板扣薪，却在关键时刻比谁都讲义气、敢于迎难而上，在一次次惊险委托中迅速成长为值得信赖的伙伴。
quote:
  text: 喂喂，这单可是额外风险啊！老板，回去一定要给我涨奖金——啊不对，先把眼前这堆麻烦解决再说！
  source: 雅珂达 · 角色与剧情语录
infobox:
  身份: 「秘闻馆」正式雇员 / 前赏金猎人
  归属: "秘闻馆（[[挪德卡莱]]）"
  神之眼: "风（见[[神之眼]]）"
  关键羁绊: "[[奈芙尔]]（老板）、[[爱诺]]、[[伊涅芙]]、[[旅行者]]"
  初登场: 空月之歌·第一幕《雪浪与苍林之舞》
quests:
  - name: 空月之歌·主线篇章
    type: 魔神任务
    role: 关键伙伴（负责情报跑腿、潜入调查与并肩作战）
references:
  - label: 中文原神Wiki - 雅珂达
    url: https://wiki.biligame.com/ys/雅珂达
  - label: Genshin Impact Wiki - Jahoda
    url: https://genshin-impact.fandom.com/wiki/Jahoda
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 从街头赏金猎人到「秘闻馆唯一员工」

在秩序全靠实力与人脉维系的[[挪德卡莱]]，雅珂达早年曾是一名在街头巷尾摸爬滚打的赏金猎人，凭着灵活身手、敏锐直觉与一股不服输的冲劲谋生。然而单打独斗的生涯危机重重，就在她陷入困境、前路迷茫之时，是精明深沉的[[奈芙尔]]向她伸出了橄榄枝，将她招揽进「秘闻馆」，成为了这座北境顶级情报机构里唯一的正式雇员。

从此，雅珂达开启了「水深火热」的打工生涯——上到跟踪可疑的[[愚人众]]特工、深入危险遗迹搜集秘闻，下到跑腿送信、照顾老板的黑猫阿舍鲁、提防自己微薄的薪水被各种理由克扣，几乎每一件苦差事都少不了她风风火火的身影。

## 鲜活率真的气氛担当

在阴谋暗涌、气氛压抑的[[挪德卡莱]]，雅珂达宛如一阵清爽明快的风。她毫无城府、喜怒形于色，脑子里时常蹦出各种天马行空的内心吐槽，见到强敌时会本能地犯怵腿软，却又绝不会在同伴遇险时临阵脱逃。

她与那夏镇的[[爱诺]]、[[伊涅芙]]交情甚笃，也迅速与初来乍到的[[旅行者]]和派蒙打成一片。每当众人因接踵而至的沉重危机而紧绷神经时，雅珂达率真接地气的反应与乐观斗志，总能为大家带来宝贵的轻松与暖意。

## 阴影与风雪中的蜕变

随着《空月之歌》主线的推进，雅珂达不再仅仅是替[[奈芙尔]]跑腿的小雇员。在直面愚人众试验设计局的威逼、狂猎魔潮的突袭以及诸多关乎挪德卡莱命运的抉择时，她一次次鼓起勇气克服内心的畏惧，以敏锐的街头生存智慧与风元素之力屡立奇功，逐渐理解了[[奈芙尔]]沉默外表下的深意，也找到了属于自己的立足之地与信念。

> [!LORE]
> 雅珂达虽总把「保命」和「涨工资」挂在嘴边，但在内心深处，她早已将秘闻馆、[[奈芙尔]]与那夏镇的伙伴当成了无可替代的归宿。
`,hk=`---
id: jean
title: 琴
subtitle: 西风骑士团代理团长 · 蒲公英骑士
englishName: Jean Gunnhildr
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团代理团长）
aliases:
  - 琴·古恩希尔德
  - 蒲公英骑士
  - 狮牙骑士
  - 代理团长
tags:
  - 蒙德
  - 西风骑士团
  - 古恩希尔德家族
  - 骑士精神
summary: 古恩希尔德家族的长女，承袭「蒲公英骑士」与「狮牙骑士」双名号的西风骑士团代理团长。在大团长[[法尔伽]]率军远征后独自扛起蒙德内政与防务重担，以近乎苛刻的自律践行着「为了蒙德，一如既往」的誓言。
quote:
  text: 蒲公英骑士，琴，申请入队。从今往后，我的荣誉与忠诚将与你同在！
  source: 琴 · 初次见面
infobox:
  身份: 西风骑士团代理团长 / 蒲公英骑士
  所属势力: 西风骑士团
  神之眼: "风（见[[神之眼]]）"
  家族渊源: 古恩希尔德家族（蒙德最古老的骑士世家之一）
  关键羁绊: "[[芭芭拉]]、[[法尔伽]]、[[丽莎]]、[[迪卢克]]、[[凯亚]]、[[可莉]]、[[温迪]]"
  初登场: 序章·第一幕《捕风的异乡人》
quests:
  - name: 序章·第一至三幕《捕风的异乡人》《为了没有眼泪的明天》《巨龙与自由之歌》
    type: 魔神任务
    role: 核心角色
  - name: 幼狮之章·第一幕《骑士团团长的一日假期》
    type: 传说任务
    role: 主角
  - name: 盛夏！海岛？大冒险！ / 悖理
    type: 活动与主线剧情
    role: 重要角色
references:
  - label: 中文原神Wiki - 琴
    url: https://wiki.biligame.com/ys/%E7%90%B4
  - label: Genshin Impact Wiki - Jean
    url: https://genshin-impact.fandom.com/wiki/Jean
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 古恩希尔德的血脉与传承

琴·古恩希尔德出身于蒙德最负盛名的骑士家族——古恩希尔德家族。早在新蒙德建城之前、旧蒙德尚处于烈风暴君迭卡拉庇安统治的时代，古恩希尔德的先祖便曾率领族人反抗暴政、在暴风雪中向微弱的风精灵祈愿，见证了[[温迪|巴巴托斯]]登上神座的历史。家族世代铭记着祖训：**「为了蒙德，一如既往」**。

琴从小在母亲芙蕾德莉卡的严格教导下接受骑士礼仪、剑术与政务训练。父母离异后，琴随母亲留在古恩希尔德家族，而妹妹[[芭芭拉]]则随父亲西蒙·佩奇前往西风教会。尽管姐妹俩自幼分隔，彼此却始终深深牵挂——只是因性格与身份的拘谨，两人时常不知该如何自然地表达亲情。

## 代理团长的重担与坚守

半年前，西风骑士团大团长[[法尔伽]]率领蒙德绝大多数精锐力量踏上远征，将整座蒙德城的防务、外交与日常运转托付给了年轻的副团长琴。面对兵力空虚、[[愚人众]]外交施压以及「风魔龙」特瓦林苏醒的多重危机，琴几乎将全部精力投入政务，甚至连帮市民寻找走失的小猫这类琐事都亲力亲为。

在魔神任务序章中，琴并未屈服于[[愚人众]]主张「直接击杀风魔龙」的强硬施压，而是选择相信[[温迪]]与[[旅行者]]，以「荣誉骑士」之礼相待，最终与[[迪卢克]]等人一同深入风龙废墟，以非暴力的方式拯救了四风守护之一的特瓦林。这一抉择展现了她作为骑士团领袖既温柔又坚定的政治判断。

> [!LORE]
> 琴所继承的「狮牙骑士」名号源自推翻旧贵族暴政、建立西风骑士团的英雄温妮莎；而「蒲公英骑士」则是对这一传承的另一种雅称。每当感到迷茫时，琴都会独自前往风起地的大树下，向温妮莎留下的风寻求力量。

## 刚毅背后的少女心事

尽管在蒙德民众眼中她是无所不能的完美代理团长，私底下的琴却有着令人意外的柔软一面：她喜欢翻阅浪漫的恋爱小说，也会在[[可莉]]炸鱼闯祸后像一位严厉又心软的大家长般关她禁闭、事后又悄悄担忧她的安危。

在传说任务《骑士团团长的一日假期》中，因连日操劳病倒的琴终于在[[旅行者]]、[[丽莎]]、[[芭芭拉]]与骑士团同僚的陪伴下，度过了一个难得的喘息之日。她与[[迪卢克]]虽然因当年的骑士团变故立场分歧，但彼此之间仍存着对蒙德共同的敬意与信任——即便离队多年，琴在紧张时仍会下意识尊称迪卢克为「前辈」。
`,mk=`---
id: kachina
title: 卡齐娜
subtitle: 斑金矿朴 · 永不言弃的「坚韧」少女战士
englishName: Kachina
category: characters
region: 纳塔
era: 现世
status: 活跃（回声之子战士）
aliases:
  - 斑金矿朴
  - 乌沙比提（古名）
tags:
  - 纳塔
  - 回声之子
  - 归火圣夜巡礼
  - 夜神之国与古名
featured: false
summary: 出身纳塔「回声之子」部落的年少战士，继承着古名「乌沙比提（坚韧）」。她身材娇小、性格内向，曾因屡次在归火圣夜巡礼中落败而饱受质疑与自卑，却凭借擦干眼泪继续挥舞钻头的惊人毅力逆袭夺冠，即便坠入夜神之国也未曾屈服，赢得了全纳塔的敬重。
quote:
  text: 就算哭出来也没关系……只要擦干眼泪，再一次站起来就好！
  source: 卡齐娜 · 第五章主线语录
infobox:
  身份: 回声之子战士
  归属: 回声之子（纳塔）
  古名: "乌沙比提（Uthabiti · 意为「坚韧」，见[[夜神之国与古名]]）"
  神之眼: "岩（见[[神之眼]]）"
  关键羁绊: "[[玛拉妮]]、[[旅行者]]、[[希诺宁]]、[[基尼奇]]、[[玛薇卡]]"
  初登场: 第五章·第一幕《荣花与炎日之途》
quests:
  - name: 第五章·第一、二幕《荣花与炎日之途》《黑石湮落白石下》
    type: 魔神任务
    role: 核心主角（归火圣夜巡礼逆袭夺冠、坠入夜神之国并获救）
  - name: 第五章·第四、五幕《命定将焚的虹光》《炽烈的还魂诗》
    type: 魔神任务
    role: 关键盟友（参与纳塔防卫战）
references:
  - label: 中文原神Wiki - 卡齐娜
    url: https://wiki.biligame.com/ys/卡齐娜
  - label: Genshin Impact Wiki - Kachina
    url: https://genshin-impact.fandom.com/wiki/Kachina
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 饱受轻视的「古名继承者」

在尚武的纳塔，能够被[[夜神之国与古名|古名]]选中的战士往往被寄予厚望。年幼的卡齐娜早早便继承了象征不屈意志的古名「**乌沙比提（坚韧）**」，然而由于年纪尚小、体格单薄，她在多次归火圣夜巡礼的团队预赛中屡屡失利，甚至遭到部分功利同伴的排挤与轻视，私下被嘲讽为「配不上古名的弱者」。

面对冷眼与自我怀疑，卡齐娜虽然常常躲在角落里偷偷抹眼泪，却从未真正放弃过。她独自在峡谷与矿洞间日复一日地苦练，悉心维护着[[希诺宁]]为她打造的「冲天转转」，只为了证明自己并非部族的累赘。

## 归火圣夜巡礼的奇迹逆袭

在[[旅行者]]与挚友[[玛拉妮]]的陪伴和鼓励下，卡齐娜终于迎来了属于自己的绽放时刻。在魔神任务《荣花与炎日之途》的归火圣夜巡礼正赛中，她凭借顽强意志与敏锐判断一路过关斩将，甚至在决战擂台上正面击败了好友[[玛拉妮]]，堂堂正正地赢得了出征「巡夜者战争」的荣耀资格。

然而，荣耀之后紧随而来的却是突如其来的灾难。在卡齐娜随队出征抵御深渊期间，纳塔赖以复活战死者的**「还魂诗」**仪式史无前例地发生了失效——其他战友安然归来，唯有卡齐娜的灵魂被滞留在了充满深渊魔物与迷雾的[[夜神之国与古名|夜神之国]]。

## 黑暗深渊中不灭的微光

独自滞留于生死彼岸的卡齐娜虽然满心恐惧，却始终紧守着「乌沙比提」的信念，在无边黑暗中苦苦支撑，抵御着深渊的侵蚀，直至[[旅行者]]、[[玛拉妮]]、[[基尼奇]]与火神[[玛薇卡]]冒死闯入夜神之国将她寻回。

平安归来的卡齐娜彻底蜕去了昔日的怯懦。在随后席卷全纳塔的深渊大战里，她无畏地守卫在回声之子防线之上，用小小身躯扛起了守护家园的重任，成为了无数纳塔人心目中真正的英雄。

> [!LORE]
> 人们常以为「坚韧」意味着永不流泪的冷硬钢铁，但卡齐娜用行动诠释了「乌沙比提」最动人的模样——即便心怀畏惧、伤痕累累，依然选择咬紧牙关迈出下一步。
`,dk=`---
id: kaeya
title: 凯亚
subtitle: 西风骑士团骑兵队长 · 坎瑞亚亚尔伯里奇氏族末裔
englishName: Kaeya Alberich
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团骑兵队长、庶务长）
aliases:
  - 凯亚·亚尔伯里奇
  - 寒风剑士
  - 孔雀羽
tags:
  - 蒙德
  - 西风骑士团
  - 坎瑞亚
  - 亚尔伯里奇
  - 莱艮芬德
summary: 西风骑士团最具手腕与洞察力的骑兵队长，表面风流倜傥、圆滑世故，实则是古国[[坎瑞亚]]末代摄政王亚尔伯里奇氏族的后裔。年幼时被生父当作棋子留在晨曦酒庄，如今在蒙德的归属与故国的血脉之间走着微妙的钢丝。
quote:
  text: 蒙德的酒可是很烈的，你确定要听我讲故事吗？
  source: 凯亚 · 角色语音与酒馆闲谈
infobox:
  身份: 西风骑士团骑兵队长 / [[坎瑞亚]]亚尔伯里奇氏族后裔
  所属势力: 西风骑士团
  神之眼: "冰（见[[神之眼]]）"
  家族渊源: 亚尔伯里奇氏族（坎瑞亚摄政王与深渊教团创立者一脉） / 莱艮芬德家族义子
  关键羁绊: "[[迪卢克]]、[[琴]]、[[法尔伽]]、[[戴因斯雷布]]、克利普斯"
  初登场: 序章·第一幕《捕风的异乡人》
quests:
  - name: 序章·第一幕《捕风的异乡人》
    type: 魔神任务
    role: 主要角色
  - name: 孔雀羽之章·第一幕《海盗秘宝》
    type: 传说任务
    role: 主角
  - name: 邀约事件·凯亚 第一幕《鬼话与甜酒》
    type: 邀约事件
    role: 主角
  - name: 第三章·第六幕《卡利贝尔》
    type: 魔神任务
    role: 关键登场与身世揭晓
references:
  - label: 中文原神Wiki - 凯亚
    url: https://wiki.biligame.com/ys/%E5%87%AF%E4%BA%9A
  - label: Genshin Impact Wiki - Kaeya
    url: https://genshin-impact.fandom.com/wiki/Kaeya
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 坎瑞亚棋子与莱艮芬德的义子

凯亚全名为**凯亚·亚尔伯里奇**。在童年某个暴雨之夜，他的亲生父亲将年幼的凯亚遗弃在晨曦酒庄外的葡萄园旁，临别前只留下一句沉重的低语——「**你是我们最后的希望**」。随后，酒庄主人克利普斯·莱艮芬德收养了无依无靠的凯亚，将他与亲生儿子[[迪卢克]]一同抚养长大。

在魔神任务《卡利贝尔》中，凯亚亲口向[[旅行者]]与[[戴因斯雷布]]证实了他的血脉真相：亚尔伯里奇氏族正是五百年前[[坎瑞亚]]「黑王」失能后代掌国政的摄政王家族，也是其先祖克洛达尔·亚尔伯里奇创立「深渊教团」的源头。然而凯亚本人却从未真正见过坎瑞亚的模样，他对故国的记忆仅限于生父的托付与血脉中的暗影。

> [!LORE]
> 在《卡利贝尔》的对话中，戴因斯雷布敏锐地指出凯亚的姓氏「亚尔伯里奇」在坎瑞亚历史中的分量。而凯亚却平静地回应，即便身上流淌着坎瑞亚的血液，他也并未因此背叛抚育自己成长的蒙德。

## 雨夜决裂与神之眼的降临

凯亚与[[迪卢克]]曾是亲密无间、默契十足的义兄弟。然而在迪卢克十八岁生日当天，克利普斯为保护迪卢克动用[[愚人众]]邪眼遭到反噬而死，骑士团高层又试图掩盖真相。面对养父的骤逝与悲痛欲绝的义兄，凯亚陷入了前所未有的愧疚与挣扎。

就在那个雨夜，凯亚鼓起勇气向迪卢克坦白了自己作为「坎瑞亚卧底」的真实身世。怒火与失落交织之下，两人拔剑相向。正是在直面义兄烈焰剑锋、不再隐藏真实自我的瞬间，冰元素的[[神之眼]]回应了凯亚的决意。此后两人关系彻底降温，虽然私下仍在各自的位置上默契守护着蒙德，却再难回到从前的亲密。

## 骑士团的暗面与情报手腕

在大团长[[法尔伽]]率领蒙德绝大多数骑兵远征后，凯亚虽仍挂着「骑兵队长」的头衔，实际却承担着骑士团庶务管理、情报收集与灰色事务处理的重任。他擅长用半真半假的笑谈试探人心，在《海盗秘宝》中便曾巧妙设局、借寻宝传闻一举钓出盗宝团幕后首脑。

他与代理团长[[琴]]相辅相成：琴代表着阳光之下严守规范的骑士精神，而凯亚则愿意承担起阴影中的博弈与脏活。关于他为何始终佩戴眼罩，他口中流传着诸如「继承海盗祖父」之类的玩笑，但在邀约事件与角色故事的字里行间，那只被遮掩的右眼更像一道承载着雨夜伤痕与坎瑞亚星瞳秘密的印记。
`,gk=`---
id: kaveh
title: 卡维
subtitle: 「妙论派之光」 · 负债累累却坚守理想的建筑大师
englishName: Kaveh
category: characters
region: 须弥
era: 现世
status: 现世活跃（自由建筑设计师，暂住艾尔海森家中）
aliases:
  - 妙论派之光
  - 天穹之镜
tags:
  - 须弥
  - 教令院
  - 妙论派
  - 理想主义
featured: false
summary: 须弥教令院「妙论派」最耀眼的建筑大师，被誉为「妙论派之光」。因坚持完成遭遇死域破坏的「卡萨扎莱宫」而背负巨额债务，被迫寄居于观念截然相反的旧友艾尔海森家中；虽一生饱受理想与现实的撕扯，却从未放弃纯粹的善意与艺术高洁。
quote:
  text: 如果连建筑与艺术都只剩下冰冷的成本计算，那这个世界该有多么无趣啊。
  source: 卡维 · 角色故事
infobox:
  身份: 须弥著名建筑设计师 / 妙论派传奇毕业生
  代表作品: 奥摩斯港「卡萨扎莱宫」
  神之眼: "草（见[[神之眼]]）"
  随身工具: 机关手提箱「梅赫拉克」
  关键羁绊: "[[艾尔海森]]（室友兼观念镜像）、[[多莉]]（雇主与债主）、[[提纳里]]、[[赛诺]]、[[珐露珊]]、父母"
  初登场: 第三章·第五幕《虚空鼓动，劫火高扬》
quests:
  - name: 盛典与慧业（须弥学院庆典）
    type: 限时活动
    role: 核心主角（赢得学院庆典桂冠，却因直面父亲之死的真相而砸碎王冠、散财济贫）
  - name: 卡维邀约事件·第一幕《苦痛与幸福的钟摆》
    type: 邀约事件
    role: 主角（在艺术理想、现实生计与原生家庭回忆间寻找平衡）
references:
  - label: 中文原神Wiki - 卡维
    url: https://wiki.biligame.com/ys/%E5%8D%A1%E7%BB%B4
  - label: Genshin Impact Wiki - Kaveh
    url: https://genshin-impact.fandom.com/wiki/Kaveh
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「妙论派之光」与卡萨扎莱宫之债

卡维是须弥教令院「妙论派」百年难遇的天才建筑师，因才华横溢、设计作品兼具恢弘美感与人文温度，被整个须弥尊称为「妙论派之光」。然而，这位名满天下的建筑大师背后，却藏着令知情者唏嘘不已的窘迫现状——他身无分文，还背负着一笔天文数字般的巨额债务。

这一切源于大商贾[[多莉]]委托他建造的传世杰作——**卡萨扎莱宫**。原本工程几近完工，不料一场突如其来的「死域」异变吞噬了整片工地。精明的多莉当即打算止损撤资，可卡维不忍心血结晶化为废墟，也不愿让追随自己的工匠蒙受损失，毅然变卖了父母留下的全部家产，并向多莉举债揽下全部重建费用。最终，美轮美奂的卡萨扎莱宫惊艳世人，卡维自己却彻底破产，连落脚之处都没了着落。

## 伤痕累累的利他者与「理性之镜」

卡维近乎偏执的善良与自我牺牲倾向，深植于他的童年创伤。年少时，卡维鼓励父亲参加须弥学院庆典比赛，父亲却在沙漠赛程中意外流沙丧生；伤心欲绝的母亲后来再婚远嫁枫丹。幼小的卡维将家庭破碎归咎于自己，从此背负起沉重的愧疚感，总是下意识地把别人的幸福与尊严摆在自己前面，哪怕因此屡屡受骗、吃亏也无怨无悔。

走投无路之际，卡维不得不寄居在昔日同窗兼「冤家」[[艾尔海森]]家中。二人当年曾共同完成多项研究，却因价值观的根本对立而决裂——卡维崇尚感性、同理心与纯粹的艺术理想，艾尔海森则奉行极致理性与现实秩序。如今同住一个屋檐下，两人几乎日日为家务、审美观与处世哲学吵得不可开交，可实际上，艾尔海森用毒舌与务实托住了卡维摇摇欲坠的生活底线，卡维则用炽热的人情温度照见了纯理性之外的世界，二人互为最尖锐也最懂彼此的「镜像」。

## 砸碎王冠的高洁灵魂

卡维人格最耀眼的瞬间，镌刻在须弥学院庆典《盛典与慧业》的尾声。代表妙论派参赛的卡维一路过关斩将、险胜夺得象征至高荣誉的「冠冕」与已故富豪学者萨齐因留下的庞大遗产继承权——这笔财富本足以瞬间还清他对[[多莉]]的全部欠款。

然而，当萨齐因藏在冠冕中的残余意识显现、吐露自己因目睹人性丑恶而立下「证明世界充满痛苦与恶念」的疯狂研究，并无意间揭示正是他当年散布的阴暗实验间接导致了卡维父亲在沙漠中殒命时，卡维没有被财富诱惑，也没有被仇恨冲昏头脑。

他斩钉截铁地斥责了萨齐因的悲观谬论，**亲手砸碎了那顶沾染执念的冠冕**，并毫不犹豫地将属于自己的全部巨额奖金捐赠给了沙漠与雨林的贫困家庭。哪怕转身依然要面对满墙账单与艾尔海森的冷嘲热讽，卡维却用行动守住了他一生最珍贵的信念：**纵使现实充满苦痛，人依然可以选择怀抱理想与善意去爱这个世界。**
`,pk=`---
id: kazuha
title: 枫原万叶
subtitle: 浪迹四海的枫红浪人 · 没落刀匠名门之后
englishName: Kaedehara Kazuha
category: characters
region: 稻妻
era: 现世
status: 现世游历（常随「南十字」船队往来璃月与稻妻）
aliases:
  - 浪人武士
  - 红叶逐荒波
tags:
  - 稻妻
  - 雷电五传
  - 眼狩令
  - 南十字船队
featured: false
summary: 稻妻没落名门「枫原家」的后人，性格温润谦和却心怀侠义与风骨。因家族昔日受「散兵」复仇牵连而衰败，后携死于「无想的一刀」的挚友所留无主神之眼浪迹天涯，并于千手百眼神像前再度点亮挚友之愿、接下雷电将军一刀。
quote:
  text: 总会有地上的生灵，敢于直面雷霆的威光。
  source: 枫原万叶 · 第二章·第三幕《千手百眼，天下人间》
infobox:
  身份: 浪人武士 / 原稻妻名门「枫原家」后人 / 璃月「南十字」船队成员
  家系渊源: 雷电五传「一心传」传承家族
  神之眼: "风（见[[神之眼]]）"
  关键经历: 枫原家没落、挚友御前决斗陨落、千手百眼神像前双神之眼共鸣挡刀
  关键羁绊: "挚友、北斗、[[旅行者]]、[[流浪者]]（家族恩怨源头）、[[神里绫人]]"
  初登场: 第二章·序幕《振袖秋风问红叶》
quests:
  - name: 第二章·序幕《振袖秋风问红叶》
    type: 魔神任务
    role: 核心引路人（携无主神之眼初遇旅行者）
  - name: 第二章·第三幕《千手百眼，天下人间》
    type: 魔神任务
    role: 关键盟友（天守阁前挡下「无想的一刀」）
  - name: 枫红之章·第一幕《陌野不识故人》
    type: 传说任务
    role: 主角（妖刀「笼钓瓶一心」与枫原家宿命的释怀）
  - name: 堇庭华彩（容彩祭）
    type: 限时活动
    role: 核心主角（揭开「五歌仙」与雷电五传覆灭真相）
references:
  - label: 中文原神Wiki - 枫原万叶
    url: https://wiki.biligame.com/ys/%E6%9E%AB%E5%8E%9F%E4%B8%87%E5%8F%B6
  - label: Genshin Impact Wiki - Kaedehara Kazuha
    url: https://genshin-impact.fandom.com/wiki/Kaedehara_Kazuha
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 雷电五传的余烬与家道中落

枫原万叶出身稻妻曾经显赫的刀匠名门「枫原家」，其家族世代执掌「雷电五传」之一的**一心传**。然而数代之前，[[流浪者|倾奇者（国崩）]]为报踏鞴砂之仇暗中篡改锻刀图纸，导致神里家与枫原家蒙受失职之罪，曾祖父枫原义庆虽被「国崩」因丹羽一脉的渊源饶过一命，却在归来后郁郁而终（这段尘封百年的秘辛在容彩祭《堇庭华彩》中借「五歌仙」之谜重见天日）。

枫原家自此一蹶不振，至万叶一代已是债台高筑。眼见先祖荣耀难以挽回，万叶散尽最后家财、遣散仆从，带着一柄家传宝刀与一身风雅诗情，化作漂泊天涯的浪人武士。他在聆听天地风声与自然万象中悟道，也在此期间获得了风元素[[神之眼]]。

## 挚友之愿与接下「无想的一刀」

万叶曾有一位志同道合的挚友。面对[[雷电影|雷电将军]]颁布的「眼狩令」，挚友不仅痛惜世人愿望被夺，更渴望亲眼见证代表武艺巅峰的「无想的一刀」。最终，挚友在天守阁前发起御前决斗，败于[[九条裟罗]]之手并殒命于将军刀下。

万叶冲入天守阁夺走挚友熄灭的无主[[神之眼]]，成为幕府通缉犯，幸得璃月「南十字」船队大姐头北斗收留，得以远遁海外。他始终将那枚沉寂的雷元素神之眼贴身珍藏，期盼有朝一日能觅得与其愿望共鸣之人。

在魔神任务《千手百眼，天下人间》的高潮时刻，[[旅行者]]自天守阁走出、遭遇雷电将军自背后劈出的「无想的一刀」。千钧一发之际，万叶冲上前去，挚友「总会有地上的生灵，敢于直面雷霆的威光」的炽热愿望与万叶守护同伴的意志产生共鸣——**熄灭的雷元素神之眼在万叶手中再度亮起**，风雷交织之下，他以凡人之躯硬生生挡下了神明的一击，并在事后将完成夙愿的神之眼供奉于挚友墓前。

## 放下执念的自由行者

眼狩令废除后，幕府曾有意归还枫原家宅邸并助其重振家业，却被万叶婉拒。在传说任务《陌野不识故人》中，万叶面对执念深重、渴望以武力证明一心传威名的妖刀「笼钓瓶一心」，最终以平和从容的剑意折服了刀灵，也彻底与家族兴衰的过往达成和解。

对他而言，真正的刀匠之心与武人之道，不在于拘泥旧日荣光，而在于听从内心与清风的指引，以赤子之心丈量提瓦特的山海。
`,yk=`---
id: keqing
title: 刻晴
subtitle: 璃月七星「玉衡」 · 人治实干派
englishName: Keqing
category: characters
region: 璃月
era: 现世
status: 现任璃月七星「玉衡星」
aliases:
  - 玉衡星
  - 刻晴大人
tags:
  - 璃月
  - 璃月七星
  - 人治
  - 改革者
summary: 执掌璃月土地规划与基建民生的「玉衡星」。性格雷厉风行、崇尚实干，向来质疑过度依赖岩王帝君的「神治」传统，主张人类应以双手掌握命运；但在帝君真正退隐后，她亦深刻体会到神明数千年守望之重。
quote:
  text: 帝君已经守护了璃月千年，但下一个千年、十个千年，难道人类还要永远躲在神明的羽翼之下吗？
  source: 刻晴 · 角色故事
infobox:
  身份: 璃月七星「玉衡」
  职责: 土地规划、城建工程、房地产与民生实务
  神之眼: 雷（曾数度尝试销毁，最终接纳，见[[神之眼]]）
  关键羁绊: "[[凝光]]（同僚）、[[甘雨]]、[[香菱]]、[[钟离]]、[[旅行者]]"
  初登场: 第一章·第二幕《辞行久远之躯》
quests:
  - name: 第一章·第三幕《迫近的客星》
    type: 魔神任务
    role: 核心角色（指挥千岩军与群玉阁防务，力抗愚人众与魔神）
  - name: 韶光抚月·《逐月节》
    type: 限时活动剧情
    role: 核心角色（考证灶神古籍，与香菱、旅行者共探逐月节真意）
  - name: 飞彩镌流年·《海灯节》
    type: 限时活动剧情
    role: 核心角色（筹备海灯节烟花盛典，体悟劳逸结合之道）
references:
  - label: 中文原神Wiki - 刻晴
    url: https://wiki.biligame.com/ys/刻晴
  - label: Genshin Impact Wiki - Keqing
    url: https://genshin-impact.fandom.com/wiki/Keqing
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 质疑神治的「异端」改革者

在敬神传统深厚的璃月港，出身名门望族的刻晴却是个不折不扣的「异类」。当所有人都理所当然地等待岩王帝君每年在「请仙典仪」上降下神谕指引商路时，身为「玉衡星」的刻晴却尖锐地指出：神明并非理所应当的拐杖，若人类永远依赖神谕而丧失自主判断与担当，璃月终将在安逸中走向衰败。

为了证明人类的价值，刻晴从未将自己关在公文堆里。她曾微服乔装成普通工人深入[[层岩巨渊]]外围的矿场、工地与码头，亲身体验底层劳工的疾苦，以此大刀阔斧地改革工时制度与土地规划。甚至在获赐雷元素[[神之眼]]时，她也曾因厌恶「命运被神明认可」的感觉，尝试用砸碎、火烧、从群玉阁抛下等各种方式毁掉它，直到屡试无果后才坦然接受这份力量，将其视为自己努力的见证。

## 帝君退隐后的反思与成长

当请仙典仪巨变发生、岩王帝君「仙逝」的消息传遍璃月时，刻晴第一时间站出来扛起了防卫与善后的重任。然而，真正失去神明指引、独自面对内外交困的庞大政务后，刻晴才切身体会到，昔日她以为轻而易举的「神治」背后，究竟凝聚着岩王帝君[[钟离]]怎样的远见、心血与隐忍。

这份体悟让刻晴的锋芒渐趋沉厚。她开始主动研读有关帝君的典籍，甚至悄悄珍藏起岩王帝君的土偶摆件作为鞭策自己的纪念（却绝不轻易示人）。在逐月节期间，她追查古老的「灶神之石」传说，在与[[香菱]]和[[旅行者]]的同行中逐渐明白：神明留下的并非束缚人类的枷锁，而是跨越千年的祝福与托付。

## 工作狂的温柔底色

刻晴向以「效率至上、绝不拖延」著称，常让身边助手难以跟上她的节奏，也因此在海灯节筹备期间险些因过度操劳而透支。在[[甘雨]]、[[旅行者]]与萍姥姥的劝说下，这位总是把弦绷到最紧的玉衡星终于学会偶尔停下脚步，在熙攘的夜市吃上一份最爱的「金丝虾球」，欣赏万家灯火映照下的璃月海港。

在璃月七星之中，如果说[[凝光]]代表着运筹帷幄的商道大局，那么刻晴便是脚踏实地的行动力与革新精神。她用双手丈量着璃月的每一寸土地，也让璃月的人治时代真正拥有了坚实的脊梁。

> [!LORE]
> 刻晴早年试图销毁[[神之眼]]的轶事，在提瓦特设定中具有重要参考价值——神之眼不仅材质极其坚硬、无法被寻常物理手段摧毁，即便被丢弃也总会在机缘巧合下回到持有者身边，象征着持有者自身愿望的不可磨灭。
`,bk=`---
id: kinich
title: 基尼奇
subtitle: 回火狩夜 · 悬木人的冷静猎龙人与六英杰
englishName: Kinich
category: characters
region: 纳塔
era: 现世
status: 活跃（悬木人猎龙人 / 纳塔六英杰之一）
aliases:
  - 回火狩夜
  - 马力卜（古名）
tags:
  - 纳塔
  - 悬木人
  - 纳塔六英杰
  - 夜神之国与古名
  - 远古圣龙
featured: false
summary: 出身纳塔「悬木人」部落的冷静猎龙人，处事极度讲求「代价」与得失权衡。他是继承古名「马力卜（回火）」的纳塔六英杰之一，身旁常伴自称「伟大圣龙」的毒舌像素意识体「库胡勒阿乔」，二者之间签有一纸以肉身与生死为赌注的危险契约。
quote:
  text: 凡事皆有代价。既然收下了报酬，我就会把事情办得干干净净。
  source: 基尼奇 · 角色语录
infobox:
  身份: 悬木人猎龙人 / 纳塔六英杰之一
  归属: 悬木人（纳塔）
  古名: "马力卜（Malipo · 意为「回火」，见[[夜神之国与古名]]）"
  神之眼: "草（见[[神之眼]]）"
  契约伙伴: 伟大圣龙「库胡勒阿乔」（远古龙族意识体）
  关键羁绊: 库胡勒阿乔、[[玛拉妮]]、[[卡齐娜]]、[[玛薇卡]]、[[旅行者]]
  初登场: 第五章·第一幕《荣花与炎日之途》
quests:
  - name: 第五章·第一至五幕（至《炽烈的还魂诗》）
    type: 魔神任务
    role: 核心主角（六英杰觉醒者与战场主力）
  - name: 部落纪闻·悬木人《尤潘基的回火》
    type: 部落纪闻
    role: 核心主角（平息「山王」孔盖玛托暴走与传承回火精神）
references:
  - label: 中文原神Wiki - 基尼奇
    url: https://wiki.biligame.com/ys/基尼奇
  - label: Genshin Impact Wiki - Kinich
    url: https://genshin-impact.fandom.com/wiki/Kinich
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 独自长大的少年与「代价」哲学

基尼奇的童年远不如其他纳塔少年那般温暖。父亲嗜赌酗酒、性情暴躁，母亲早年不堪重负离家出走，年幼的基尼奇不得不在贫瘠与家暴的阴影中过早学会独立谋生。一次冲突中，父亲在追赶他时意外失足坠崖身亡，留给年仅七岁的基尼奇一片荒凉的山野与独自求生的残酷现实。

正是在这样冷峻的成长历程里，基尼奇形成了极具实用主义色彩的处事准则——万事衡量「**代价**」。他从不轻信廉价的承诺，也绝不欠人无谓的人情；一旦谈妥价码接下委托，便会以绝对的效率与专业完成任务。然而在冷漠理性的言辞背后，他对朋友与弱者却藏着不动声色的温柔，常常默默将真正的「代价」背负在自己肩上。

## 与「伟大圣龙」库胡勒阿乔的危险契约

基尼奇身边总是漂浮着一只吵闹嘴毒、呈现奇特二维像素形态的小龙意识体——自称「伟大圣龙」的**库胡勒阿乔**。阿乔并非普通魔物，而是来自[[奥奇卡纳塔与远古圣山|远古龙族文明]]遗迹中的古老意识残留（与昔日统御龙众的至高圣主渊源深厚）。

当年基尼奇在深入古老遗迹时意外唤醒了被封印的阿乔，并与之缔结了一项惊险的契约：阿乔必须借予基尼奇古老的秘源之力并协助他战斗，而作为交换，**一旦基尼奇身死，阿乔便能接管他的身体重返世间**。正因如此，阿乔每天都在盼着基尼奇早日「意外阵亡」，两人一路斗嘴互损、却又在生死关头默契无间，成了纳塔最具特色的搭档。

## 「回火」古名与山王之战

基尼奇所继承的古名「**马力卜（回火）**」，源自五百年前悬木人英雄尤潘基的传奇——「回火」意指在林火蔓延之前主动点燃控制之火，以必要的牺牲阻止更大规模的毁灭。

在部落纪闻《尤潘基的回火》中，曾与初代火神并肩作战的传奇巨龙「山王」孔盖玛托因深渊侵蚀陷入疯狂，悬木人部族陷入是否应讨伐昔日恩人的两难。基尼奇冷静承担起最沉重的决断，以猎龙人的利刃平息了山王的痛苦，不仅继承了尤潘基的「回火」真意，也顺利完成六英杰的觉醒，在深渊决战中成为[[玛薇卡]]最信赖的利刃之一。

> [!LORE]
> 尽管基尼奇口口声声说一切行动都出于「划算的代价」，但为了营救深陷[[夜神之国与古名|夜神之国]]的[[卡齐娜]]、为了守卫纳塔的苍生，他一次次毫不犹豫地押上了自己的性命——那份无需言说的担当，正是他成为英雄的最好证明。
`,vk=`---
id: kirara
title: 绮良良
subtitle: 「狛荷屋」金牌快递员 · 热爱人类社会的双尾猫又
englishName: Kirara
category: characters
region: 稻妻
era: 现世
status: 现世活跃（往返提瓦特七国递送包裹）
aliases:
  - 檐宇猫游
  - 绮良良小姐
tags:
  - 稻妻
  - 妖怪
  - 猫又
  - 狛荷屋
featured: false
summary: 稻妻知名国际快递公司「狛荷屋」的金牌快递员，真实身份是生有两条尾巴的猫又妖怪。性格活泼敬业、极度看重「五星好评」，因曾蒙受人类善意而深深热爱热闹的人类社会，并借着递送包裹的机会环游提瓦特各国。
quote:
  text: 只要能收到客人的五星好评，翻山越岭、横跨七国都不在话下喵！
  source: 绮良良 · 角色语音
infobox:
  身份: 稻妻「狛荷屋」快递员
  种族: 猫又（稻妻妖族）
  神之眼: "草（坚定守护与人类之间的羁绊时觉醒，见[[神之眼]]）"
  所属势力: 稻妻 · 狛荷屋
  关键羁绊: "曾收留她的老奶奶、狛荷屋社长与同事、[[千织]]、[[八重神子]]、[[旅行者]]"
  初登场: 决斗！召唤之巅！（七圣召唤盛典）
quests:
  - name: 决斗！召唤之巅！
    type: 限时活动
    role: 关键角色（奔走各国协助追查卡背大盗案件）
  - name: 欢夏！邪龙？童话国！（希穆兰卡）
    type: 限时活动
    role: 核心同伴（化作「长靴猫」勇者同伴游历童话世界）
references:
  - label: 中文原神Wiki - 绮良良
    url: https://wiki.biligame.com/ys/%E7%BB%AE%E8%89%AF%E8%89%AF
  - label: Genshin Impact Wiki - Kirara
    url: https://genshin-impact.fandom.com/wiki/Kirara
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 从山林幼猫到人间少女

绮良良本是栖息于稻妻山野间的一只普通猫又妖怪，生有两条灵动的猫尾与一双猫爪般敏捷的双足。在稻妻古老的妖族传说里，许多妖怪因畏惧世人偏见或恪守山林旧俗，往往与人类保持距离，甚至不乏捉弄凡人的异类。

然而绮良良却截然不同。幼年化形尚不熟练、误入人世时，她被一位和蔼善良的老奶奶收留照料。老奶奶明知她并非寻常人类，却依然温柔地待她如亲孙女般疼爱，教会她人类的礼仪与温暖。这段珍贵的缘分让绮良良彻底爱上了熙熙攘攘的人类社会——尽管后来化形出了人类少女的模样（除了怎么也藏不住的双尾和猫爪脚），她依旧怀揣着报答善意与融入人间的单纯愿望，并在这份炽热心愿中觉醒了草元素[[神之眼]]。

## 「狛荷屋」的五星金牌快递员

为了既能自立更生、又能光明正大地走遍人间风景，绮良良加入了稻妻知名快递企业「狛荷屋」。锁国令废除后，狛荷屋顺势开拓了跨国物流业务，而拥有妖怪体魄、可随时化作敏捷「猫箱急件」翻山越岭的绮良良，迅速成为了公司最无可替代的王牌快递员。

对绮良良而言，送快递不仅是一份工作，更是「免费周游提瓦特七国」的绝妙美差：
- 她将每一次准时送达视作神圣承诺，视客人的「五星好评」如命根子，若不小心超时甚至会急得团团转；
- 旅途中她结识了七国各色友人，包括远在枫丹经营服装店、亲自为她量身定做精致和风工装的稻妻设计师[[千织]]。

## 跨越国界的善意信使

无论是在璃月、蒙德还是须弥与枫丹，绮良良的身影总伴随着风尘仆仆的纸箱与清脆的铃铛声。在《决斗！召唤之巅！》中，她热心协助[[旅行者]]与夏洛蒂追踪横跨四国的大盗线索；在《欢夏！邪龙？童话国！》的魔女童话世界「希穆兰卡」里，她更以「穿靴子的猫」之姿与妮露、娜维娅、[[流浪者]]并肩冒险，以纯粹的乐观与真诚感染了身边的每一个人。

在古老妖族逐渐隐退于现代文明浪潮的稻妻，绮良良以她独特的「快递员」方式，成为了连接妖怪传说与人间烟火最温暖可爱的桥梁。
`,kk=`---
id: klee
title: 可莉
subtitle: 西风骑士团火花骑士 · 大魔女艾莉丝的掌上明珠
englishName: Klee
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团火花骑士，禁闭室常客）
aliases:
  - 火花骑士
  - 逃跑的太阳
  - 红色的很烫的女孩
tags:
  - 蒙德
  - 西风骑士团
  - 魔女会
  - 艾莉丝
  - 长生种
summary: 西风骑士团年纪最小的成员、蒙德城人人皆知的「火花骑士」。她是[[魔女会]]大魔女[[艾莉丝]]之女，拥有长生种族的尖耳血脉与惊人的炼金爆破天赋。在母亲远游提瓦特与世界边界期间，由[[阿贝多]]、[[琴]]以及整个蒙德城的人们共同悉心守护长大。
quote:
  text: 城里放炮，禁闭室报到；炸弹伤人，琴找上门；放火烧山，可莉完蛋！
  source: 可莉 · 《骑士团生存守则》
infobox:
  身份: 西风骑士团火花骑士
  所属势力: 西风骑士团
  神之眼: "火（见[[神之眼]]）"
  家族渊源: "[[魔女会]]元老「A」[[艾莉丝]]之女（具有长生种族特征）"
  关键羁绊: "[[艾莉丝]]、[[阿贝多]]、[[琴]]、[[凯亚]]、[[雷泽]]、[[迪奥娜]]、[[旅行者]]"
  初登场: 四叶草之章·第一幕《真正的宝物》
quests:
  - name: 四叶草之章·第一幕《真正的宝物》
    type: 传说任务
    role: 主角
  - name: 盛夏！海岛？大冒险！
    type: 活动剧情
    role: 核心主角（金苹果群岛与艾莉丝的夏日礼物）
  - name: 清夏！乐园？大秘境！
    type: 活动剧情
    role: 核心角色（琉形蜃境）
references:
  - label: 中文原神Wiki - 可莉
    url: https://wiki.biligame.com/ys/%E5%8F%AF%E8%8E%89
  - label: Genshin Impact Wiki - Klee
    url: https://genshin-impact.fandom.com/wiki/Klee
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 艾莉丝的女儿与「最强战力」的日常

可莉是传说中无所不能的冒险家、[[魔女会]]元老「A」——[[艾莉丝]]的女儿。三年前，艾莉丝因肩负守护提瓦特边界与跨世界远行的重任，与丈夫一同踏上漫长旅途，临行前郑重地将年幼的可莉托付给了西风骑士团，尤其是代理团长[[琴]]以及同门挚友[[莱茵多特]]的造物、如兄长般照顾可莉的首席炼金术士[[阿贝多]]。

继承了母亲近乎离谱的炼金天赋与天马行空的破坏力，可莉从小就对火药、炸弹与一切会「砰！」一声炸开的东西情有独钟。她制作的「蹦蹦炸弹」威力惊人——曾一不小心炸塌了星落湖边半座山崖，甚至误打误撞炸毁了深渊法师费尽心机布置的据点。她的火元素[[神之眼]]，正是在一次把炼金工坊炸得面目全非的大爆炸后，从滚滚浓烟中凭空飞到她怀里的。

尽管闯祸不断，可莉却是整个蒙德城的掌上明珠。[[凯亚]]专门为她编了朗朗上口的《骑士团生存守则》，[[阿贝多]]总是温柔地陪她画画、替她收拾实验残局，而表面上总是严厉罚她关禁闭的[[琴]]，其实比谁都担心她的安危。

## 嘟嘟可与跨越海岛的母爱

在可莉身边，总是挂着一只由[[艾莉丝]]亲手缝制的毛绒玩偶「**嘟嘟可**」。艾莉丝告诉年幼的可莉，嘟嘟可是她最好的朋友，永远会陪在她身边。

在活动《盛夏！海岛？大冒险！》中，一封自称「嘟嘟大魔王」的神秘挑衅信宣称要剥夺可莉成为嘟嘟可家人的资格。为了保护心爱的玩偶，可莉与[[旅行者]]、[[琴]]、[[芭芭拉]]、[[阿贝多]]、[[凯亚]]、[[迪卢克]]与[[雷泽]]一同搭乘风龙特瓦林前往神秘的金苹果群岛。直到冒险的终点，大家才恍然大悟——整座充满机关、留声机与童趣谜题的夏日海岛，竟然全是[[艾莉丝]]耗费心血为可莉亲手打造的**盛夏游乐场**，只为让思念妈妈的小女孩能与最爱的蒙德家人们度过一个永生难忘的夏天。

> [!LORE]
> 在金苹果群岛与《琉形蜃境》等剧情中，[[艾莉丝]]曾明确提及自己与可莉同属「拥有极其漫长寿命的种族」。也正因这份跨越漫长光阴的血脉，艾莉丝才格外珍惜可莉在蒙德度过的每一个温暖童年，并希望她结识足够多珍视她、教导她何为爱与责任的伙伴。

## 蒙德的「小太阳」

尽管被不少蒙德城里的鱼儿视为「天敌」，但可莉本性极其善良纯真。每当不小心闯祸，她都会乖乖低头认错、老老实实走进禁闭室一边反省一边改良新炸弹的配方。在她眼里，蒙德的大家都是「好人」——唯独总是板着脸、好像不太喜欢笑的[[迪卢克]]老爷，在可莉心目中是个「奇怪的大人」。正是这份毫无阴霾的赤子之心，让「火花骑士」成了整座风之城最耀眼的小太阳。
`,_k=`---
id: kokomi
title: 珊瑚宫心海
subtitle: 海祇岛「现人神巫女」 · 运筹帷幄的年轻统帅
englishName: Sangonomiya Kokomi
category: characters
region: 稻妻
era: 现世
status: 现世活跃（执掌海祇岛政务与神事）
aliases:
  - 现人神巫女
  - 真珠之智
tags:
  - 稻妻
  - 海祇岛
  - 渊下宫
  - 眼狩令
featured: false
summary: 稻妻海祇岛的「现人神巫女」兼最高领袖，出身白夜国（渊下宫）先民后裔。表面是从容不迫、精通兵法的反抗军军师，实则天性内向、需靠独处恢复精力；眼狩令期间率军抗衡幕府，战后致力于和平谈判与守护渊下宫的三界平衡。
quote:
  text: 所谓的兵法，便是在绝境中为众人寻找哪怕一丝生机。
  source: 珊瑚宫心海 · 眠龙之章
infobox:
  身份: 海祇岛现人神巫女 / 海祇岛最高领袖
  血脉渊源: "[[渊下宫]]（白夜国）先民后裔 / 珊瑚宫家继承人"
  神之眼: "水（见[[神之眼]]）"
  信仰传承: 大蛇魔神奥罗巴斯（海祇大御神）
  关键羁绊: "[[五郎]]、[[九条裟罗]]、[[旅行者]]、[[八重神子]]、哲平"
  初登场: 第二章·第二幕《无念无想，泡影断灭》
quests:
  - name: 第二章·第二至三幕《无念无想，泡影断灭》《千手百眼，天下人间》
    type: 魔神任务
    role: 反抗军领袖（统领海祇岛对抗幕府眼狩令）
  - name: 眠龙之章·第一幕《兵戈梦去，春草如茵》
    type: 传说任务
    role: 主角（主持幕府与海祇岛和谈，平息主战派风波）
  - name: 三界路飨祭
    type: 限时活动
    role: 关键引导者（应对渊下宫深渊黑雾侵蚀与三界失衡）
references:
  - label: 中文原神Wiki - 珊瑚宫心海
    url: https://wiki.biligame.com/ys/%E7%8F%8A%E7%91%9A%E5%AE%AB%E5%BF%83%E6%B5%B7
  - label: Genshin Impact Wiki - Sangonomiya Kokomi
    url: https://genshin-impact.fandom.com/wiki/Sangonomiya_Kokomi
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 海祇先民之裔与「现人神巫女」

珊瑚宫心海是海祇岛统治家族「珊瑚宫家」的现任继承人，肩负「现人神巫女」的尊称，统筹全岛的祭祀、政务、民生与军事。海祇岛子民的先祖原居于不见天日的海底古国「白夜国」（即[[渊下宫]]），在魔神战争时期蒙受大蛇魔神奥罗巴斯引渡至地面、建立海祇岛。尽管奥罗巴斯后来因故东征鸣神岛并陨落于[[雷电影]]的「无想的一刀」之下，海祇岛仍世代保留着不同于鸣神岛的信仰与文化传统。

心海年少时本只愿做一名安静研读兵书与轻小说的军师，却因血脉使命不得不早早接过统御一岛的重担。为了不负民众期盼，她习惯将每场战局与政务拆解为详尽的「锦囊妙计」，在人前始终保持温柔从容的领袖风范；唯有退回秘密山洞的私人基地、翻开记录「能量值」增减的日记本时，才会显露出疲惫而内向的真实少女模样。

## 眼狩令烽火与邪眼之痛

[[雷电影|雷电将军]]颁布「眼狩令」后，信仰与立场本就疏离于幕府的海祇岛迅速成为反抗力量的旗帜。心海与忠诚的大将[[五郎]]率领反抗军在八酝岛与天领奉行展开漫长拉锯，并任命[[旅行者]]为「剑鱼二番队」队长。

然而，海祇岛贫瘠的土地与悬殊的军力让战局日渐吃紧。面对粮草军械短缺的困境，心海明知「神秘赞助商」来路可疑，仍在审慎戒备下接受了物资援助，却未能及时察觉[[愚人众]]暗中在军中散布「邪眼」的毒计。当[[旅行者]]的好友哲平等无数年轻士兵因透支生命力而迅速衰老陨落时，心海痛彻心扉，自此更加警醒于战争的残酷与领导者的沉重代价。

## 战后和谈与三界守护

眼狩令废除后，海祇岛与幕府迎来脆弱的停战期。在传说任务《兵戈梦去，春草如茵》中，心海亲自与天领奉行大将[[九条裟罗]]展开和谈，同时识破并化解了反抗军内部部分主战派企图破坏和平的阴谋，坚定地为海祇民众争取休养生息的未来。

除了地面事务，心海还肩负着守护海祇岛水下禁地[[渊下宫]]的秘职。从开启白夜国试炼以取回「血枝珊瑚」缓解海祇岛「圣土化」危机，到在《三界路飨祭》中洞察光界（元素）、人界与虚界（深渊）三界力量的微妙平衡、协助化解侵袭渊下宫的深渊黑雾，心海始终以超越年龄的智慧与柔韧意志，守护着这片蔚蓝珍珠般的海岛。
`,Ek=`---
id: kuki-shinobu
title: 久岐忍
subtitle: 「荒泷派」二把手 · 叛逆出走的巫女世家才女
englishName: Kuki Shinobu
category: characters
region: 稻妻
era: 现世
status: 现世活跃（担任荒泷派二把手与烦恼清除师）
aliases:
  - 阿忍
  - 烦恼清除师
  - 忍姐
tags:
  - 稻妻
  - 荒泷派
  - 鸣神大社
  - 璃月求学
featured: false
summary: 稻妻「荒泷派」精明干练的二把手，出身鸣神大社世代巫女家族却反抗家族安排，远赴璃月修习律法并考取了海量职业资格证。甘愿留在荒泷一斗身旁替众人收拾烂摊子，只为追寻不受拘束的自由人生。
quote:
  text: 人生的路该怎么走，当然要由自己说了算——顺便一提，老大又进奉行所了吗？
  source: 久岐忍 · 角色故事
infobox:
  身份: 荒泷派二把手 / 烦恼清除师
  出身: 稻妻鸣神大社巫女世家（姐姐为巫女久岐阿幸）
  学识经历: 曾赴璃月港攻读律法，手握烹饪、裁缝、医学、律法等诸多资格证
  神之眼: "雷（见[[神之眼]]）"
  关键羁绊: "[[荒泷一斗]]、久岐阿幸（姐姐）、[[烟绯]]（璃月律法学姐）、[[九条裟罗]]、[[旅行者]]"
  初登场: 间章·第二幕《危途疑踪》
quests:
  - name: 间章·第二幕《危途疑踪》
    type: 魔神任务
    role: 核心同伴（与荒泷一斗同闯层岩巨渊，以冷静头脑维系团队）
  - name: 久岐忍邀约事件·第一幕《帮派的日常事务》
    type: 邀约事件
    role: 主角（处理荒泷派事务、直面巫女家族与姐姐的期望）
references:
  - label: 中文原神Wiki - 久岐忍
    url: https://wiki.biligame.com/ys/%E4%B9%85%E5%B2%90%E5%BF%8D
  - label: Genshin Impact Wiki - Kuki Shinobu
    url: https://genshin-impact.fandom.com/wiki/Kuki_Shinobu
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 逃离神社的叛逆才女

久岐忍出生于稻妻世代侍奉鸣神大社的巫女世家，姐姐久岐阿幸循规蹈矩地成为了神社巫女，父母也理所当然地期望阿忍走上同样体面安稳的道路。然而，天性独立、厌恶条条框框的久岐忍拒绝被家族安排一生，毅然脱下巫女服、戴上遮掩容貌的金属面罩，决意走出属于自己的广阔天地。

为了证明不靠家族也能立足世间，久岐忍展现出惊人的求知欲与行动力。她不仅在稻妻考取了烹饪、缝纫、占卜、医师乃至各类稀奇古怪的职业资格证书，还曾远渡重洋前往璃月港研习律法，成为知名律法咨询师[[烟绯]]的同门师妹。凭借过人的才干与人脉，就连天领奉行大将[[九条裟罗]]与社奉行家主[[神里绫人]]都对她赞赏有加，甚至向她抛过橄榄枝。

## 「荒泷派」的灵魂支柱

拥有如此耀眼履历的久岐忍，最终却选择加入名声「狼藉」的花见坂草根团体「荒泷派」，担任[[荒泷一斗]]的二把手。在旁人看来这近乎大材小用，但对阿忍而言，荒泷派没有豪门世家的虚伪礼教，只有直来直去的江湖义气与绝对的自由，恰好给了她大展拳脚的舞台。

自从阿忍加入后，原本游手好闲的荒泷派迅速脱胎换骨，发展出承接商务谈判、寻物跑腿、法律咨询等业务的「烦恼清除」副业。当然，她最耗费心神的工作，依然是替动辄惹祸的老大一斗以及晃、阿守、元太三名小弟善后——交保释金、写检讨书、向天领奉行赔礼道歉，几乎成了她的日常必修课。

## 绝境中的沉着与担当

在魔神任务间章《危途疑踪》中，久岐忍陪同[[荒泷一斗]]前往璃月层岩巨渊办理资格证事务，却意外与[[旅行者]]、夜兰、魈、烟绯一同坠入封印着太威仪盘的地下异空间。面对令人心智动摇的未知险境与缺粮断水的窘境，阿忍始终保持着令人安心的冷静与务实，既妥善照料莽撞的一斗，又凭借在璃月习得的知识与敏锐观察协助众人分析局势，展现出一代「全能二把手」超越身份的沉稳气度。
`,Nk=`---
id: lanyan
title: 蓝砚
subtitle: 沉玉谷藤编艺人 · 奇门传承的灵动少女
englishName: Lan Yan
category: characters
region: 璃月
era: 现世
status: 活跃于沉玉谷与璃月港
aliases:
  - 蓝砚姑娘
  - 翦玉编春
tags:
  - 璃月
  - 沉玉谷
  - 藤编
  - 奇门术
  - 海灯节
summary: 出身沉玉谷的灵动藤编艺人，自幼随长辈习得精湛的沉玉谷藤编手艺，亦继承着家族隐秘的奇门术法传承。她心思澄澈、手巧心细，擅长以藤条编织承载心意与祝福的器物与人偶，并在海灯节地脉危机中成为守护胡桃与璃月港的温暖力量。
quote:
  text: 藤条看着纤细柔软，可只要顺着纹路一根根编织起来，就能生出无比坚韧的力量。
  source: 蓝砚 · 角色故事与剧情
infobox:
  身份: 沉玉谷藤编师 / 奇门传承人
  故乡: 璃月·沉玉谷（见[[沉玉祝珑]]）
  神之眼: 风（见[[神之眼]]）
  核心技艺: 沉玉谷藤编工艺、奇门秘术与藤编人偶
  关键羁绊: "[[胡桃]]、[[嘉明]]（沉玉谷同乡）、[[旅行者]]、[[钟离]]、[[白术]]"
  初登场: 春曦画桃符·《海灯节》
quests:
  - name: 春曦画桃符·《海灯节》
    type: 限时活动剧情
    role: 关键角色（携沉玉谷藤编人偶赴璃月港，凭奇门渊源与赤诚之心协助众人查明地脉异动并营救胡桃）
references:
  - label: 中文原神Wiki - 蓝砚
    url: https://wiki.biligame.com/ys/蓝砚
  - label: Genshin Impact Wiki - Lan Yan
    url: https://genshin-impact.fandom.com/wiki/Lan_Yan
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 沉玉谷山林间的藤编巧手

蓝砚生长于山清水秀、云雾缭绕的[[沉玉祝珑|沉玉谷]]，在谷中手工艺行会与匠人长辈的熏陶下长大。她的双手仿佛天生带着山风的灵气，采摘山间柔韧的青藤、细竹与银饰，转瞬之间便能编织出精巧绝伦的竹篮、玉佩络子、春燕挂饰乃至惟妙惟肖的藤编人偶。

在沉玉谷的古老习俗中，藤编不仅是实用器物，更寄托着「编春纳福、驱秽迎祥」的美好祝愿。蓝砚常年漫步于翘英庄与遗珑埠的青山绿水之间，她懂得倾听草木风声，也乐于倾听过路旅人与街坊的心事，总能用一件恰如其分的藤编小物，不动声色地熨帖旁人焦虑疲惫的心灵。

## 藏于手艺之下的奇门渊源

在温婉灵动的匠人身份之下，蓝砚家族亦承袭着源自远古璃月「奇门术士」的一脉传承——正如[[夜兰]]先祖伯阳当年以奇门术护佑苍生一样，蓝砚所习得的奇门身法与「翦月环」法器，皆蕴含着调和地气、感应异动的玄妙法门。

然而与背负沉重往事的暗线情报官不同，蓝砚将这份古老传承自然地融入了日常手艺与生活哲学之中。在她看来，奇门之术未必只用于惊心动魄的降魔斗法，若能用来感知山川脉络、化险为夷、守护身边人的岁岁平安，便是最好的归宿。

## 「春曦画桃符」中的破局之缘

在海灯节篇章「春曦画桃符」中，受邀来到璃月港交流藤编技艺的蓝砚，与同乡[[嘉明]]、[[旅行者]]以及往生堂堂主[[胡桃]]结下深厚情谊。当璃月港地脉深处的「八奇炼都大阵」突发异变、死气溢散全城，而胡桃试图隐瞒众人独自赴死补阵时，敏锐的蓝砚最先从细微的奇门气机与人情异样中察觉端倪。

她以藤编人偶为信物串联起众人牵挂，凭借家族传承的奇门见识与冷静行动力，协助[[旅行者]]、[[钟离]]与[[白术]]等人厘清大阵脉络，最终在生死边界边缘将胡桃平安迎回。那一夜灯火通明的璃月港中，这位来自沉玉谷的藤编少女，用柔韧却坚定的心意，为古老的护城传说添上了温暖动人的一笔。

> [!LORE]
> 蓝砚与[[嘉明]]同为[[沉玉祝珑|沉玉谷]]的新生代代表：嘉明以炽热奔放的「舞兽戏」传承民俗武艺，蓝砚以温润精巧的「藤编」延续山谷匠心与奇门遗韵，共同展现了沉玉谷并入璃月版图数千年后绵延不绝的文化生命力。
`,Sk=`---
id: lauma
title: 菈乌玛
subtitle: 永月的祀歌 · 霜月之子的咏月使与银血祭司
englishName: Lauma
category: characters
region: 挪德卡莱
era: 现世
status: 活跃（挪德卡莱「霜月之子」咏月使与精神领袖）
aliases:
  - 永月的祀歌
  - 咏月使
  - 霜月之子大祭司
tags:
  - 挪德卡莱
  - 霜月之子
  - 月神信仰
  - 月矩力
featured: false
summary: 挪德卡莱古老部族「霜月之子」的咏月使与精神领袖，头生优雅鹿角、气质圣洁温润。她体内流淌着极为罕见的、能够净化与中和狂暴「月矩力」的银色血液，在愚人众步步紧逼与「狂猎」灾厄肆虐的动荡时代里，独自扛起守护族人与古老月神信仰的重任。
quote:
  text: 愿皎洁的霜月照耀迷途之人，赐予生灵跨越长夜的安宁。
  source: 菈乌玛 · 角色语录
infobox:
  身份: "「霜月之子」咏月使 / 祭司"
  归属: "霜月之子（[[挪德卡莱]]）"
  种族特征: 亥珀波瑞亚古裔遗脉（具鹿角特征与银色血液）
  力量核心: "月之轮（草元素 · 见[[挪德卡莱]]）"
  核心羁绊: "[[哥伦比娅]]、[[菲林斯]]、[[奈芙尔]]、[[旅行者]]、霜月之子族人"
  初登场: 空月之歌·第一幕《雪浪与苍林之舞》
quests:
  - name: 空月之歌·第一至二幕《雪浪与苍林之舞》《尘与灯的挽歌》
    type: 魔神任务
    role: 核心主角（引领旅行者了解霜月之子与月神信仰、对抗愚人众与狂猎）
references:
  - label: 中文原神Wiki - 菈乌玛
    url: https://wiki.biligame.com/ys/菈乌玛
  - label: Genshin Impact Wiki - Lauma
    url: https://genshin-impact.fandom.com/wiki/Lauma
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 亥珀波瑞亚的回响与「银血」咏月使

在至冬最南端自治领[[挪德卡莱]]的苍茫林野与希汐岛之间，世代聚居着拒绝臣服于冰之女皇统治、只信奉古老月之女神的神秘部族——**「霜月之子」**。他们据传是远古失落黄金之国「亥珀波瑞亚」的遗民后裔，而菈乌玛正是这一代肩负倾听月谕、抚慰生灵之责的「**咏月使**」。

菈乌玛不仅通晓古老的月神祷词与自然森灵之语，更身负极为罕见的奇异体质——她血管中流淌着闪烁微光的**银色血液**，拥有中和与安抚失控「**月矩力**」的特殊威能。正因如此，森林中的生灵天生亲近她，而每当族人或土地遭受月矩力反噬时，菈乌玛总是毫不犹豫地以自身精血与力量予以净化，默默承受着常人难以察觉的虚弱与重担。

## 夹缝中的守护与信仰的考验

如今的[[挪德卡莱]]已成风暴漩涡的中心：[[愚人众]]在帕哈岛建起庞大的试验设计局，大肆开采月矩力并窥伺霜月之子的圣地圣物；与此同时，来自深渊的漆黑灾厄「**狂猎**」四处肆虐，威胁着无数无辜者的生命。

面对强敌环伺，性情悲悯温柔的菈乌玛展现出了远超外表的坚韧与果断。在《空月之歌》主线中，她既要直面部族内部激进派与保守派的分歧、抵御愚人众夺取「月髓」的野心，更不得不直面一个震撼信仰根基的残酷真相——族人世代敬奉的古老传说与当下现世的「月之少女」[[哥伦比娅]]之间，隐藏着跨越千年的沉重因果与宿命裂隙。

## 跨越古老执念的慈悲

即便在信仰几近动摇的至暗时刻，菈乌玛也从未遗忘自己成为咏月使的初心：那并非为了盲从冰冷的教条或虚幻的神像，而是为了守护眼前真实活着的族人、草木与每一条渴望安宁的生命。她选择敞开怀抱，携手[[旅行者]]、执灯人[[菲林斯]]与那夏镇的各方伙伴，在霜雪与月辉交织的北境共同为生灵开辟生路。

> [!LORE]
> 菈乌玛的存在将提瓦特最古老的「三月女神」与「亥珀波瑞亚」秘史带入了现世主线。她头上的鹿角与银血不仅是对失落黄金时代的追忆，也象征着在神明陨落、旧律崩解的时代里，凡人依然能够以慈悲与尊严延续光辉。
`,wk=`---
id: layla
title: 莱依拉
subtitle: 饱受失眠折磨的明论派学生 · 沉睡于星夜中的「另一重自我」
englishName: Layla
category: characters
region: 须弥
era: 现世
status: 现世活跃（就读于须弥教令院明论派）
aliases:
  - 绮思晚星
tags:
  - 须弥
  - 教令院
  - 明论派
  - 占星术
featured: false
summary: 须弥教令院「明论派」的占星学学生，终日被繁重论文、星图演算与严重失眠困扰。每当极度疲惫陷入梦游沉睡时，她潜意识中沉着聪慧的「另一重自我」便会接管身体，替她完成惊艳导师的论文并默默守护着焦虑的白天自己。
quote:
  text: 唔……论文的截止日期又快到了，真希望今晚「星星的赐福」能再帮我一次……
  source: 莱依拉 · 角色故事
infobox:
  身份: 须弥教令院明论派学生
  研究领域: 理论星相学 / 星图绘制
  神之眼: "冰（见[[神之眼]]）"
  特殊状态: 梦游时的「另一重自我」（自称为「星星的赐福」）
  关键羁绊: "「另一重自我」、[[旅行者]]、[[珐露珊]]、[[卡维]]、明论派同窗"
  初登场: 智巧灵蕈大竞逐（须弥蕈兽活动）
quests:
  - name: 莱依拉邀约事件·第一幕《星本无言》
    type: 邀约事件
    role: 主角（探索论文危机、星象谜题与两个自我间的隐秘守护）
  - name: 盛典与慧业（须弥学院庆典）
    type: 限时活动
    role: 明论派参赛代表（展现占星才华与另一重自我的沉着应对）
references:
  - label: 中文原神Wiki - 莱依拉
    url: https://wiki.biligame.com/ys/%E8%8E%B1%E4%BE%9D%E6%8B%89
  - label: Genshin Impact Wiki - Layla
    url: https://genshin-impact.fandom.com/wiki/Layla
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 重压之下的明论派学子

莱依拉是须弥教令院六大学派之一「明论派」的在读学生，专攻深奥晦涩的理论星相学与星图推演。在以严苛学术竞争著称的教令院里，没完没了的论文课题、精密的星轨计算与导师严厉的考核，让本就敏感认真的莱依拉长期处于高度焦虑与重度失眠之中，终日顶着浓重的黑眼圈、步履虚浮地穿梭在智慧宫的书架之间。

然而奇特的是，尽管白天的莱依拉总是慌张自卑、频频陷入思路僵局，她最终递交的论文与星盘模型却次次惊艳四座、堪称完美，甚至赢得了「明论派奇才」的赞誉。连莱依拉自己都百思不得其解，只当这是每晚昏睡过去后降临在书桌前的神秘奇迹——她虔诚地称之为**「星星的赐福」**。

## 梦游中的「另一重自我」

真相藏在寂静的星夜之下。每当白天的莱依拉被压力压垮、陷入深度梦游状态时，潜藏在她内心深处的**「另一重自我」**便会悄然苏醒。

与清醒时怯懦焦虑的莱依拉截然不同，沉睡中的「她」语气温柔而带着一丝利落的自信，逻辑缜密、行动力惊人，不仅能轻而易举地看破繁复的星相规律、奋笔疾书写完高质量论文，甚至能在危急时刻冷静洞察阴谋与险情。更为动人的是，这重自我并非外来附体的灵体，而是莱依拉将自身的才华、勇气与决断剥离在潜意识中形成的保护机制。

在邀约事件《星本无言》与学院庆典《盛典与慧业》中，两个自我通过留在纸条上的文字与[[旅行者]]的见证展开了跨越梦境与清醒的交流：梦游的她始终像一位温柔严厉的姐姐般暗中呵护着白天的莱依拉，期盼着有朝一日，清醒的她也能真正相信自己原本就足够耀眼，不再需要躲在「星星的赐福」身后。

## 仰望虚假与真实之星

在教令院经历改革、[[纳西妲]]废除僵化的学术压迫后，莱依拉依然在星图与失眠之间磕磕绊绊地前行。尽管提瓦特的星空藏着连学者也难以窥尽的深层秘密，但对莱依拉而言，每一次在星光下鼓起勇气迈出的一小步，都是她走向自我接纳与成长的璀璨轨迹。
`,xk=`---
id: linnea
title: 莉奈娅
subtitle: 博物奇谈 · 冒险家协会挪德卡莱分会顾问与非人博物学家
englishName: Linnea
category: characters
region: 挪德卡莱
era: 现世
status: 活跃（冒险家协会挪德卡莱分会顾问 / 博物学家）
aliases:
  - 莉奈娅顾问
  - 换生灵 / 谶鸟少女
tags:
  - 挪德卡莱
  - 冒险家协会
  - 博物学家
  - 非人种族
  - 至冬渊源
featured: false
summary: 冒险家协会挪德卡莱分会的资深顾问与闻名北境的博物学家，著有畅销的野外生态与生物图鉴。她出身至冬，看似是一位热情洋溢、满脑子奇思妙想的学者少女，真实本质却是一位源自北境古老传说的奇特非人存在——「换生灵」与「谶鸟」的化身，怀揣着对提瓦特万物生灵永不枯竭的好奇心漫游尘世。
quote:
  text: 每一株苔藓、每一只奇异的小家伙，都有着独一无二的故事——快拿出笔记来，我们可不能错过！
  source: 莉奈娅 · 角色语录
infobox:
  身份: 冒险家协会挪德卡莱分会顾问 / 博物学家
  归属: "冒险家协会（[[挪德卡莱]]分会）"
  出身与本质: 出身至冬 / 非人存在（与北境传说中的「换生灵/谶鸟」渊源深厚）
  神之眼: "岩（见[[神之眼]]）"
  关键羁绊: "[[旅行者]]、凯瑟琳与冒险家协会同僚、[[挪德卡莱]]各方伙伴"
  初登场: 空月之歌·挪德卡莱篇章
quests:
  - name: 空月之歌·挪德卡莱冒险与支线篇章
    type: 世界任务与剧情
    role: 关键学者向导（为旅行者与冒险家提供北境生态、古史与奇异生灵指引）
references:
  - label: 中文原神Wiki - 莉奈娅
    url: https://wiki.biligame.com/ys/莉奈娅
  - label: Genshin Impact Wiki - Linnea
    url: https://genshin-impact.fandom.com/wiki/Linnea
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 踏遍冰原的北境博物学家

在险象环生、异象频发的[[挪德卡莱]]，想要在荒野与秘境中全身而退，冒险家们最不可或缺的随身读物便是出自莉奈娅之手的博物学图鉴。作为冒险家协会挪德卡莱分会的特聘顾问，她不仅博闻强记、通晓提瓦特北境千奇百怪的动植物、矿物与地貌变迁，更以极富感染力的热情亲自深入人迹罕至的险境进行田野考察。

面对危机四伏的未知生态，旁人往往唯恐避之不及，莉奈娅却总是两眼放光地掏出速写本与放大镜，兴致勃勃地记录下每一个生命细节——在她看来，理解未知正是消除恐惧、与自然和谐共处的唯一途径。

## 「换生灵」与「谶鸟」的奇异身世

莉奈娅出身于古老神秘的至冬，其温润灵动的少女外貌之下，隐藏着截然不同于凡人的奇异本质。她与北方民间传说中能够跨越生灵界限的「**换生灵**」以及通晓预兆的神秘「**谶鸟**」有着密不可分的深层渊源。

正因生来并非寻常人类，莉奈娅看待提瓦特世界的视角既充满疏离的诗意，又饱含孩童般纯粹的惊叹。她不拘泥于人类的狭隘偏见，既能听懂自然万物细微的律动，也由衷珍视人类社会中炽热的情感与冒险精神——也正是这份想要彻底理解「生命究竟为何物」的宏大好奇，驱使着她来到各方种族与古老秘辛交汇的[[挪德卡莱]]。

## 冒险家们最可靠的智囊

在[[挪德卡莱]]风云激荡的时刻，莉奈娅凭借渊博的学识与独特的感知天赋，屡次协助冒险家协会与[[旅行者]]辨识异常的月矩力生态、破译荒野中残存的奇特痕迹。无论是面对高深莫测的远古遗迹，还是路边一只迷路的小兽，她始终以平等、敬畏且热忱的目光注视着提瓦特的万千生命。

> [!LORE]
> 在诸多阵营激烈交锋的挪德卡莱，莉奈娅的存在恰似一扇望向提瓦特奇幻自然与北境民俗传说的窗口，提醒着旅人们：在神明与命运的宏大棋局之外，这片大地上依然有无数绚丽而顽强的生灵值得被铭记与探索。
`,Ak=`---
id: lisa
title: 丽莎
subtitle: 西风骑士团图书管理员 · 教令院两百年一遇的天才魔女
englishName: Lisa Minci
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团图书管理员）
aliases:
  - 蔷薇魔女
  - 丽莎·敏兹
  - 图书管理员
tags:
  - 蒙德
  - 西风骑士团
  - 须弥教令院
  - 魔女
  - 禁忌知识
summary: 慵懒优雅的西风骑士团图书管理员，看似沉迷红茶与午睡，实则是须弥教令院素论派「两百年一遇的天才」。因早年窥见狂热求知与[[神之眼]]背后的沉重代价，她毅然放弃无止境的野心，回到蒙德过起节制而宁静的生活。
quote:
  text: 在追求「真理」之前，最好先想清楚自己愿不愿意支付相应的代价哦，小可爱。
  source: 丽莎 · 角色故事与闲谈
infobox:
  身份: 西风骑士团图书管理员 / 原须弥教令院素论派天才学者
  所属势力: 西风骑士团
  神之眼: "雷（见[[神之眼]]）"
  学术背景: 须弥教令院素论派毕业生，与赛诺师出同门（同为居勒什弟子）
  关键羁绊: "[[琴]]、[[雷泽]]、[[法尔伽]]、赛诺、柯莱"
  初登场: 序章·第一幕《捕风的异乡人》
quests:
  - name: 序章·第一幕《捕风的异乡人》
    type: 魔神任务
    role: 主要角色
  - name: 沙漏之章·第一幕《麻烦的工作》
    type: 传说任务
    role: 主角
  - name: 蔷薇再开时
    type: 活动剧情
    role: 核心角色（重返须弥）
references:
  - label: 中文原神Wiki - 丽莎
    url: https://wiki.biligame.com/ys/%E4%B8%BD%E8%8E%8E
  - label: Genshin Impact Wiki - Lisa
    url: https://genshin-impact.fandom.com/wiki/Lisa
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 教令院的天才与代价的觉醒

在成为蒙德的图书管理员之前，丽莎·敏兹曾赴须弥教令院素论派深造，并迅速以惊人的元素造诣与魔法天赋震撼学界，被誉为「两百年一遇的天才」。她曾与后来成为大风纪官的赛诺师从同一位导师居勒什，甚至在毕业后仍被教令院诸多学者视作传说般的人物。

然而，在须弥求学的两年间，丽莎亲眼目睹了无数为追求终极真理而陷入疯狂的学者，也察觉到了深藏于知识与元素背后的冰冷规律。她在接触与思考[[神之眼]]的本质时猛然领悟：**世间一切无节制的索取皆有标价，渴望越深，付出的代价便越可怕。** 与其耗尽生命去追逐虚妄的野心，她选择毅然抽身，回到自由散漫的蒙德，在书卷与下午茶香中过起「绝不加班」的克制生活。

> [!THEORY]
> 丽莎的命之座「沙漏座」与她对时间、知识代价的警觉引发了大量玩家考据。在早期访谈与角色故事中，曾隐约提及她因窥探禁忌与真理而格外珍惜余下光阴；虽然游戏中并未明示具体寿命数字，但她对「过度透支」的排斥与对[[禁忌知识]]类危险的敏锐直觉，始终贯穿其所有剧情表现。

## 骑士团的智囊与温和的导师

回到蒙德后，丽莎凭借深厚的魔法与炼金底蕴进入西风骑士团。大团长[[法尔伽]]原本有意任命她为第八小队队长，但在一场切磋之后，丽莎以「不想太累」为由婉拒了前线职务，只愿担任图书管理员一职。

即便如此，她依然是骑士团最可靠的后勤智囊与魔药专家：
- **[[琴]]的挚友与缓冲垫**：当代理团长[[琴]]因过度劳累而绷紧神经时，往往只有丽莎能端着一杯热红茶，用轻松的玩笑劝她停下脚步。
- **[[雷泽]]的魔法启蒙老师**：在奔狼领结识狼少年[[雷泽]]后，丽莎耐心地教导他认识人类世界的常识与掌控雷元素的方法，像一位温柔却偶尔严厉的长辈。
- **须弥故友的重逢**：在活动《蔷薇再开时》中，丽莎换上须弥学者服饰重访旧地，既照看了安柏的好友柯莱，也以云淡风轻的态度婉拒了教令院再度抛来的高位邀约。

## 隐藏在慵懒之下的威严

平日里的丽莎温和迷人，总喜欢称呼[[旅行者]]为「小可爱」，但一旦有人触碰她的底线——例如恶意损坏藏书、逾期不还珍贵典籍，或企图在图书馆窃取禁书与深渊秘闻——她便会展现出令盗宝团与深渊法师胆寒的「蔷薇魔女」威压。正如传说任务《麻烦的工作》所展现的那样，丽莎的散漫并非无能，而是强者看透代价后的从容选择。
`,Tk=`---
id: lynette
title: 琳妮特
subtitle: 丽影绮行 · 寡言冷静的魔术助手
englishName: Lynette
category: characters
region: 枫丹
era: 现世
status: 活跃（欧庇克莱歌剧院魔术助手 / 壁炉之家成员）
aliases:
  - 丽影绮行
  - 魔术助手
tags:
  - 枫丹
  - 壁炉之家
  - 愚人众
  - 魔术师
featured: false
summary: 大魔术师林尼的孪生妹妹兼最默契的舞台搭档，身具猫耳与猫尾的枫丹少女。她平日寡言少语、表情淡然，习惯在喧嚣之外静静观察一切，内心却始终以最深沉的方式守护着兄长、义弟与壁炉之家的同伴。
quote:
  text: 待机模式……启动。如果没有其他事，我就先去泡红茶了。
  source: 琳妮特 · 角色语录
infobox:
  身份: 魔术助手 / [[壁炉之家]]成员
  归属: "[[壁炉之家]]（[[愚人众]]）"
  神之眼: "风（见[[神之眼]]）"
  关键羁绊: "[[林尼]]、[[菲米尼]]、[[阿蕾奇诺|「父亲」阿蕾奇诺]]、[[旅行者]]"
  初登场: 第四章·第一幕《白露与黑潮的序诗》
quests:
  - name: 第四章·第一幕《白露与黑潮的序诗》
    type: 魔神任务
    role: 关键角色（林尼的魔术搭档与证人）
  - name: 第四章·第三、四幕《向深水中的晨星》《谕示胎动的终焉之刻》
    type: 魔神任务
    role: 关键盟友（协助梅洛彼得堡潜入行动）
  - name: 邀约事件·第一辑《猫与随机数》
    type: 邀约事件
    role: 主角（日常抉择与心境流露）
references:
  - label: 中文原神Wiki - 琳妮特
    url: https://wiki.biligame.com/ys/琳妮特
  - label: Genshin Impact Wiki - Lynette
    url: https://genshin-impact.fandom.com/wiki/Lynette
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 从阴影中获救的孤女

琳妮特与孪生兄长[[林尼]]自幼在枫丹街头相依为命。不同于善言辞、擅表演的兄长，琳妮特的猫族血统返祖特征使她在年少时沦为某些堕落贵族垂涎的「收藏品」。在被收养她的贵族暗中拐卖、险遭不测的夜晚，[[阿蕾奇诺|「仆人」阿蕾奇诺]]如暗夜烈火般降临，斩断了施暴者的罪行，并将兄妹俩接回了[[壁炉之家]]。

那段险些与兄长永别的黑暗记忆，深深烙印在琳妮特心底。从此，她将自己包裹在近乎「机械化」的冷静外壳之中，极少流露情绪起伏，唯有在面对[[林尼]]、[[菲米尼]]以及真正信赖的朋友时，才会展露出细腻而温柔的一面。

## 聚光灯旁的「影子」与观察者

在欧庇克莱歌剧院的魔术舞台上，琳妮特总是退居聚光灯边缘，精准无误地配合[[林尼]]完成每一场奇迹演出。对她而言，将人群的注意力留给哥哥、自己退入阴影观察全局，是最令她安心的分工。

私下里的琳妮特却有着极具反差感的日常习惯：她热爱红茶与安静的午后，却对一切复杂的发条家电束手无策，经常在试图操作家用机械时将其弄坏，因此被家人们暗中禁止独自触碰电器。在面对难以取舍的日常小事时，她甚至会用投掷「随机数」骰子来减轻社交与决策带来的心理消耗。

## 静默却坚定的守护意志

虽然常以「省电模式」自嘲，但当危机真正降临时，琳妮特从未有过丝毫退缩。无论是[[原始胎海]]危机期间协助潜入梅洛彼得堡搜集情报、为白淞镇灾民奔走救援，还是在[[阿蕾奇诺]]考验[[壁炉之家]]成员信念的时刻，她始终坚定地站在家人身旁。

> [!LORE]
> 琳妮特的风元素[[神之眼]]诞生于兄妹二人执行危机四伏的潜入任务之时——面对绝境，不愿再与兄长分离的强烈愿望化作疾风回应了她。对琳妮特而言，只要能与兄长和家人并肩同行，哪怕前路布满暗影亦无所畏惧。
`,zk=`---
id: lyney
title: 林尼
subtitle: 枫丹的「大魔术师」 · 壁炉之家的继承人
englishName: Lyney
category: characters
region: 枫丹
era: 现世
status: 活跃（欧庇克莱歌剧院魔术师 / 壁炉之家成员）
aliases:
  - 幻光奇术
  - 枫丹大魔术师
  - 兄长大人（琳妮特与菲米尼称呼）
tags:
  - 枫丹
  - 壁炉之家
  - 愚人众
  - 魔术师
featured: false
summary: 闻名枫丹廷的天才魔术师，与孪生妹妹琳妮特在欧庇克莱歌剧院联袂登台。舞台帷幕之后，他是隶属愚人众「壁炉之家」的核心成员与「父亲」阿蕾奇诺认定的未来继承人，为守护家人甘愿以谎言与微笑面对世间险恶。
quote:
  text: 魔术师的谎言，往往是为了掩盖世上最真实的温柔。
  source: 林尼 · 角色语录
infobox:
  身份: 枫丹著名魔术师 / [[壁炉之家]]核心成员与潜在继承人
  归属: "[[壁炉之家]]（[[愚人众]]）"
  神之眼: "火（见[[神之眼]]）"
  关键羁绊: "[[琳妮特]]、[[菲米尼]]、[[阿蕾奇诺|「父亲」阿蕾奇诺]]、[[旅行者]]、凯撒"
  初登场: 第四章·第一幕《白露与黑潮的序诗》
quests:
  - name: 第四章·第一幕《白露与黑潮的序诗》
    type: 魔神任务
    role: 关键角色（歌剧院失踪案被告与辩护对象）
  - name: 第四章·第三、四幕《向深水中的晨星》《谕示胎动的终焉之刻》
    type: 魔神任务
    role: 关键盟友（潜入梅洛彼得堡调查）
  - name: 黑斑猫之章·第一幕《被遗忘的怪盗》
    type: 传说任务
    role: 主角（追寻「怪盗凯撒」往事）
references:
  - label: 中文原神Wiki - 林尼
    url: https://wiki.biligame.com/ys/林尼
  - label: Genshin Impact Wiki - Lyney
    url: https://genshin-impact.fandom.com/wiki/Lyney
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 流浪孤儿与壁炉之家的庇护

林尼与孪生妹妹[[琳妮特]]自幼父母双亡，曾在枫丹廷的街头相依为命。为了填饱肚子，年少的林尼在街头偷师学艺，苦练魔术技巧，借由精湛的手法吸引路人目光，为妹妹换取温饱。

一次残酷的变故打破了兄妹俩的流浪生活——收留他们的贵族企图将[[琳妮特]]送往权贵的暗宴作为玩物。千钧一发之际，[[阿蕾奇诺|「仆人」阿蕾奇诺]]出手清理了那名堕落贵族，将兄妹二人带回[[壁炉之家]]。在那里，林尼不仅获得了安身立命之所，还结识了内向的义弟[[菲米尼]]，并立誓要用自己的双手守住这个来之不易的「家」。

## 帷幕之上的大魔术师

作为枫丹首屈一指的大魔术师，林尼在舞台上总是笑容灿烂、妙语连珠，擅长用华丽的奇术与恰到好处的「误导」牵引观众的视线。然而，这种游刃有余的社交姿态并非纯粹的天性，而是长年执行[[愚人众]]情报任务与保护家人的生存本能。

在魔神任务《白露与黑潮的序诗》中，林尼的魔术表演意外卷入「少女连环失踪案」，使他与[[旅行者]]一度因壁炉之家身份的暴露而产生信任裂痕。但在随后的[[原始胎海]]危机与梅洛彼得堡潜入行动中，林尼以坦诚与果敢证明了自己守护枫丹民众的真心，也重新赢得了旅行者的信赖。

## 「父亲」期许下的继承人

在传说任务《被遗忘的怪盗》里，林尼追查传奇魔术师「怪盗凯撒」留下的谜团，在揭开旧日悲剧的同时，更加坚定了自己以魔术带给世人希望的信念。在[[阿蕾奇诺]]的传说任务《净炼火之章》中，林尼甚至不惜为了保住背叛组织的同伴性命而直面「父亲」的试炼。

> [!LORE]
> [[阿蕾奇诺]]已明确将林尼视为[[壁炉之家]]的下一任「父亲」人选，不仅看重他周旋于明暗两界的智谋，更珍视他在残酷世界中依然保有的赤诚与对家人的责任感。
`,Ok=`---
id: mavuika
title: 玛薇卡
subtitle: 焚夜以炎 · 跨越五百年的纳塔火之神「基扬戈兹」
englishName: Mavuika
category: characters
region: 纳塔
era: 五百年前至现世
status: 现世执政（纳塔火之神）
aliases:
  - 哈布利姆（魔神名）
  - 基扬戈兹（Kiongozi · 古名「引领」）
  - 焚夜以炎
  - 火神
tags:
  - 尘世七执政
  - 纳塔
  - 火神
  - 天理与四影
  - 卡皮塔诺
  - 夜神之国与古名
featured: true
summary: 纳塔现任火之神，魔神名「哈布利姆」，继承古名「基扬戈兹（引领）」。不同于其他长生魔神，她原本是五百年前出身悬木人的凡人战士，为终结深渊浩劫而与六位古英杰定下跨越五百年的宏大计划：投身圣火跨越时空于现世重生，借用死之执政若娜瓦的权能击碎深渊侵蚀，并在终战中亲率旅行者斩杀深渊主宰。
quote:
  text: 为了纳塔——我们的圣火永不熄灭！
  source: 玛薇卡 · 第五章·第五幕《炽烈的还魂诗》
infobox:
  身份: "纳塔火之神（[[尘世七执政]]之一）"
  魔神名: 哈布利姆（Haborym）
  古名: "基扬戈兹（Kiongozi · 意为「引领」，见[[夜神之国与古名]]）"
  本质: 登临火神神座的凡人英雄（历代火神皆由凡人角逐继承）
  核心权能: 火元素神座、圣火之力、曾借用死之执政「若娜瓦」权能
  关键羁绊: 希巴拉克（初代火神）、伊涅（妹妹）、[[卡皮塔诺]]、纳塔六英杰、[[旅行者]]
  初登场: 第五章·第一幕《荣花与炎日之途》
quests:
  - name: 第五章·第一至五幕（至《炽烈的还魂诗》）
    type: 魔神任务
    role: 核心主角（五百年布局的执行者、击退深渊与斩杀古斯托特）
  - name: 不败阳焰之章·第一幕《正如那烈日》
    type: 传说任务
    role: 核心主角（与初代火神希巴拉克灵魂重逢并切磋传承）
references:
  - label: 中文原神Wiki - 玛薇卡
    url: https://wiki.biligame.com/ys/玛薇卡
  - label: Genshin Impact Wiki - Mavuika
    url: https://genshin-impact.fandom.com/wiki/Mavuika
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 凡人登神与跨越五百年的孤独豪赌

在提瓦特七国之中，纳塔的火神体系独树一帜——自初代火神希巴拉克与[[天理与四影|死之执政「若娜瓦」]]订立规则以来，历任火神皆由凡人战士凭实力登临神座，唯有凡人的寿命，却肩负着统御圣火、对抗深渊的重任。

五百年前的[[坎瑞亚]]灾变爆发之际，出身悬木人部族的玛薇卡刚刚继承古名「**基扬戈兹（引领）**」并登临火神之位。面对如潮水般涌入纳塔的深渊与濒临崩塌的[[夜神之国与古名|夜神之国]]，她清醒地意识到当时无法彻底根除深渊，于是制定了一场惊世骇俗的**五百年计划**：
- 她告别挚爱的父母与最疼爱的妹妹伊涅，放弃了作为凡人的家庭与今生；
- 与五百年前的六大部族英杰约定，由她将自身意识与力量投入圣火之中，跨越五百年漫长时光于现世重生；
- 待五百年后六位当代英杰重聚觉醒、点燃全部「还魂诗」之力时，一举借用死之执政若娜瓦的权能彻底清扫深渊威胁。

## 击碎虚假之天与「死亡」的代价

在现世重生的玛薇卡豪爽自信、极具领袖魅力，既是战场上一往无前的烈日，也是平日里亲切可靠、酷爱驾驶[[希诺宁]]打造的驰轮车巡游各国的伙伴。在面对[[卡皮塔诺]]的理念冲突与深渊大军全面压境时，她甚至甘愿将自己珍藏五百年的家人遗物与私人回忆一一投入圣火，以此维系纳塔的生机。

在魔神任务《命定将焚的虹光》的高潮中，随着六英杰（[[玛拉妮]]、[[基尼奇]]、[[希诺宁]]、[[恰斯卡]]、[[欧洛伦]]、[[伊安珊]]）全部觉醒，玛薇卡承载全纳塔的信念，释放出死之执政若娜瓦的磅礴神力，一拳击溃了笼罩纳塔天穹的深渊裂隙，甚至**一举击碎了提瓦特上空的「虚假之天」**，令苍穹之外残破的古老月亮残骸赫然显现。

随后在《炽烈的还魂诗》中，她携手获得古名「杜麦尼（希望）」的[[旅行者]]深入夜神之国最深处，在全体纳塔历代英雄的呐喊声中，共同挥剑斩杀了盘踞千年的深渊化身「古斯托特」，迎来了纳塔历史上真正的黎明。

## 死之规则的破局与烈日长明

按照初代火神与死之执政若娜瓦定下的铁律，动用若娜瓦权能的火神必须以自身的「死亡」作为等价代价。本已坦然准备赴死的玛薇卡，却在最后关头被第一执行官[[卡皮塔诺]]拦下——卡皮塔诺以自身永生不死的诅咒与灵魂生命，向若娜瓦抛出了「不死诅咒与死亡规则」的无解悖论，代替玛薇卡坐上了冥府之座、彻底修复了夜神之国与地脉，令玛薇卡得以存活于新生的纳塔。

> [!LORE]
> 在传说任务《正如那烈日》中，初代火神希巴拉克借由古老规则短暂停留现世，与玛薇卡展开了一场酣畅淋漓的切磋。希巴拉克欣慰地见证了没有深渊阴霾的崭新纳塔，也肯定了玛薇卡已将「烈日」的火种传向了更辉煌的未来。
`,Ck=`---
id: mika
title: 米卡
subtitle: 西风骑士团前行测绘员 · 远征归来的年轻骑士
englishName: Mika Schmidt
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团游击小队前行测绘员）
aliases:
  - 前行测绘员
  - 米卡·施密特
tags:
  - 蒙德
  - 西风骑士团
  - 游击小队
  - 法尔伽远征队
summary: 西风骑士团游击小队的年轻前行测绘员，骑士霍夫曼的亲弟弟。虽然性格腼腆、不善在人群面前发言，但在地形勘测、精密绘图、野外行军与战术支援上却有着远超同龄人的老练本领。曾随大团长[[法尔伽]]远征北方，并奉命独行万里将远征队的亲笔书信带回蒙德。
quote:
  text: 请、请把侦察和测绘的任务交给我吧！我一定会把最准确的地图画出来的！
  source: 米卡 · 角色故事与日常语音
infobox:
  身份: 西风骑士团游击小队前行测绘员
  所属势力: 西风骑士团（游击小队）
  神之眼: "冰（见[[神之眼]]）"
  家族渊源: 蒙德平民骑士家庭，兄长为西风骑士团成员霍夫曼
  关键羁绊: "[[法尔伽]]、[[优菈]]、霍夫曼、[[琴]]、[[雷泽]]、[[安柏]]"
  初登场: 活动剧情《杯中遥吟之歌》
quests:
  - name: 杯中遥吟之歌
    type: 活动剧情
    role: 关键角色（代表法尔伽远征队回城宣读家书）
  - name: 诗与画的假日 / 蒙德日常与防务剧情
    type: 活动与主线剧情
    role: 重要登场角色
references:
  - label: 中文原神Wiki - 米卡
    url: https://wiki.biligame.com/ys/%E7%B1%B3%E5%8D%A1
  - label: Genshin Impact Wiki - Mika
    url: https://genshin-impact.fandom.com/wiki/Mika
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 绘图桌旁成长的可靠后勤

米卡·施密特出身于蒙德一个平凡而温暖的骑士家庭，哥哥霍夫曼是尽职尽责的西风骑士。与开朗健谈的哥哥不同，米卡从小性格内向腼腆，一旦被长辈或同僚夸奖便会紧张得语无伦次。但当他展开地图纸、握起炭笔与罗盘时，整个人的气质便会瞬间沉静专注下来。

加入西风骑士团后，米卡凭借惊人的空间记忆力、细致的地形勘测能力以及敏锐的危机嗅觉，被分入由[[优菈]]统领的「游击小队」，担任**前行测绘员**。他不仅负责绘制精确到每一处隐蔽隘口与魔物营地的军用地图，还主动学习野外急救、营地搭建、箭弩与长枪防身等全套行军技能，力求自己永远不拖前线战友的后腿。

为了照顾这位年轻勤勉的下属，看似冷峻的[[优菈]]不仅亲自指导他的实战步法，也常常在私下里鼓励他建立自信。

## 随大团长远征与直面「队长」的惊魂时刻

大团长[[法尔伽]]组建精锐远征队深入提瓦特北方时，特意点名将年仅少年的米卡编入先遣测绘队伍，足见大团长对这位年轻骑士专业素养的高度认可。

在严寒险峻的北方远征途中，米卡曾亲历了一段令他永生难忘的惊险遭遇：某次在夜色中负责前方侦察时，远征军与[[愚人众]]第一席执行官「队长」[[卡皮塔诺]]率领的精锐部队不期而遇。面对那股令人窒息、仿佛能冻结空气的恐怖压迫感，年少的米卡手心冷汗直流，却依然强忍恐惧紧握武器、死守侦察职责，直到[[法尔伽]]大步上前与[[卡皮塔诺]]展开豪爽而充满试探的对话，双方最终化干戈为玉帛、擦肩而过。

> [!LORE]
> 正是在北方远征的归风佳酿节前夕，[[法尔伽]]托付米卡将一封写给蒙德众人的长信带回故乡。在《杯中遥吟之歌》中，米卡克服了当众朗读的极度紧张，在西风骑士团总部向[[琴]]、[[丽莎]]、[[凯亚]]、[[雷泽]]等人逐字宣读了大团长的平安家书，也由此揭开了[[雷泽]]父母遗留木盒与北方战局动向的关键线索。

## 风雪中砥砺的冰之意志

米卡的冰元素[[神之眼]]诞生于一次在荒野中掩护同僚撤退的危机：当深渊魔物突袭营地、退路即将被截断时，平日里总觉得自己「只是普通后勤」的米卡鼓起勇气挺身而出，以寒冰与精准的地形预判为战友争取了宝贵的生机。

回到蒙德继续效力于[[优菈]]的游击小队后，米卡依然保持着谦逊与刻苦的本色——他的测绘笔记越积越厚，笔下的蒙德山河与北方荒原愈发清晰，这位曾经躲在哥哥与前辈身后的羞涩少年，正一步步成长为西风骑士团不可或缺的坚实脊梁。
`,jk=`---
id: mizuki
title: 梦见月瑞希
subtitle: 「秋沙钱汤」股东 · 温柔疗愈人心的食梦貘诊疗师
englishName: Yumemizuki Mizuki
category: characters
region: 稻妻
era: 现世（已存世数百年）
status: 现世活跃（于稻妻经营「秋沙钱汤」并从事心理诊疗）
aliases:
  - 瑞希小姐
  - 绮梦缱绻
tags:
  - 稻妻
  - 妖怪
  - 食梦貘
  - 梦境
featured: false
summary: 稻妻知名汤屋「秋沙钱汤」的大股东兼心理诊疗师，出身古老妖族「食梦貘」一族，亦是八重神子相识数百年的旧友。她以游历各国习得的心理学结合吞噬噩梦的妖族天赋，温柔引导世人直面而非逃避内心阴影。
quote:
  text: 噩梦并非单纯需要被吞噬的怪物，它也是人心发出的求救信号。
  source: 梦见月瑞希 · 貘枕之章
infobox:
  身份: 心理诊疗师 / 「秋沙钱汤」大股东
  种族: 食梦貘（稻妻妖族）
  神之眼: "风（见[[神之眼]]）"
  游历经历: 曾游历提瓦特多国研习心理疗愈之术，后归返稻妻
  关键羁绊: "[[八重神子]]（数百年旧识）、[[雷电影]]、[[旅行者]]、小貘伙伴"
  初登场: 貘枕之章·第一幕《食梦者的忧郁》
quests:
  - name: 貘枕之章·第一幕《食梦者的忧郁》
    type: 传说任务
    role: 主角（追查稻妻异常噩梦事件，揭开食梦貘吞噬负面情绪的代价与自我疗愈）
  - name: 三川游艺绮梦谭
    type: 限时活动
    role: 关键角色（协助雷电影与八重神子化解三川花祭中的古老梦魇与执念）
references:
  - label: 中文原神Wiki - 梦见月瑞希
    url: https://wiki.biligame.com/ys/%E6%A2%A6%E8%A7%81%E6%9C%88%E7%91%9E%E5%B8%8C
  - label: Genshin Impact Wiki - Yumemizuki Mizuki
    url: https://genshin-impact.fandom.com/wiki/Yumemizuki_Mizuki
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 食梦貘一族与「秋沙钱汤」

梦见月瑞希是稻妻古老妖族「食梦貘」的后裔。在稻妻民间传说中，食梦貘以吞噬人类睡眠中的噩梦维生，能替人驱散梦魇、带来安眠。瑞希活了数百年，与鸣神大社宫司[[八重神子]]是相交甚深的旧识——两人性格一静一动，既有跨越漫长岁月的默契，也常在商业与处世观念上暗暗较劲。

与传统仅靠本能吞食噩梦的同族不同，瑞希曾离开稻妻游历提瓦特各国，系统研习了人间的心理学与精神疗愈之术。她深刻意识到：仅仅「吃掉」噩梦只能治标，若心结未解，痛苦终会卷土重来。归返稻妻后，她以大股东兼首席心理诊疗师的身份经营起「秋沙钱汤」，将温暖的稻妻温泉文化、轻柔的倾听疏导与食梦之力融为一体，为深陷焦虑、失眠与创伤的世人提供了一处温柔的心灵港湾。

## 吞噬阴影的代价与自我和解

对食梦貘而言，吞噬人类沉重而苦涩的噩梦并非毫无代价——过量积攒的负面情绪同样会反噬食梦者自身的心神，令其陷入沉郁与迷失。然而温柔善良的瑞希习惯了将所有痛苦默默揽下，始终在来访者面前保持着从容抚慰的微笑。

在传说任务《食梦者的忧郁》中，稻妻城内接连爆发离奇的梦魇紊乱事件，背后牵扯出人们对逃避痛苦的执念以及食梦之力的滥用。在追查真相与化解危机的过程中，瑞希不得不直面自己长久以来压抑的疲惫与孤独。最终，在[[旅行者]]的真诚陪伴下，这位总是替他人抚平伤痕的诊疗师终于学会向信赖之人敞开心扉，领悟到**真正的疗愈并非消灭所有痛苦，而是赋予人们直面阴影、并与之共处的勇气**。

## 妖族旧梦与人间新章

作为历经数百载沧桑的稻妻大妖之一，瑞希同样见证了稻妻妖族与人类关系的变迁。在《三川游艺绮梦谭》中，面对三川花祭期间因古老战乱记忆与执念苏醒而掀起的梦境危机，她与[[雷电影]]、[[八重神子]]以及[[旅行者]]携手同行，以食梦貘对心灵与梦境的细腻洞察，协助化解了残存于稻妻大地的沉重悲愿。

如今的梦见月瑞希依然守在氤氲热气的「秋沙钱汤」中，一边以风般的轻盈守护稻妻众生的安眠，一边温柔地见证着人类与妖怪在新时代里继续编织美好的梦境。
`,qk=`---
id: mona
title: 莫娜
subtitle: 阿斯托洛吉斯·莫娜·梅姬斯图斯 · 观星水占术士
englishName: Astrologist Mona Megistus
category: characters
region: 蒙德
era: 现世
status: 活跃（定居蒙德城，《蒸汽鸟报》星座专栏撰稿人）
aliases:
  - 阿斯托洛吉斯·莫娜·梅姬斯图斯
  - 伟大的占星术士
tags:
  - 蒙德
  - 占星术
  - 魔女会
  - 虚假之天
  - 命之座
summary: 技艺高超、傲娇清贫的伟大占星术士，[[魔女会]]元老「B」芭比洛斯的嫡传弟子。为向[[艾莉丝]]取回师父早年留下的神秘盒子而来到蒙德，却因意外偷看盒子内容、害怕被师父清算而干脆长居蒙德城。她以高深的「水占术」观测提瓦特众生的命之座，是少数曾直面「虚假之天」隐秘的学者。
quote:
  text: 命运就是如此，它被称为「命运」，就是因为它无法被轻易违抗。
  source: 莫娜 · 角色故事与主线对话
infobox:
  身份: 占星术士 / 《蒸汽鸟报》专栏作家
  所属势力: 占星学派（师承[[魔女会]]代号「B」芭比洛斯）
  神之眼: "水（原为师父所赠无主教学道具，后由莫娜自行点亮，见[[神之眼]]）"
  学术专长: 水占术（借水面倒影映照提瓦特星空与命之座）
  关键羁绊: "芭比洛斯（师父）、[[艾莉丝]]、[[可莉]]、[[阿贝多]]、[[菲谢尔]]、[[旅行者]]"
  初登场: 映天之章·第一幕《在此世的星空之外》
quests:
  - name: 映天之章·第一幕《在此世的星空之外》
    type: 传说任务
    role: 主角
  - name: 未归的熄星
    type: 活动剧情
    role: 核心角色（揭露熄星真相）
  - name: 远海诗夏游纪 / 枫丹魔神任务第四章·第五幕《罪人舞步旋》
    type: 活动与主线剧情
    role: 关键智囊与登场角色
references:
  - label: 中文原神Wiki - 莫娜
    url: https://wiki.biligame.com/ys/%E8%8E%AB%E5%A8%9C
  - label: Genshin Impact Wiki - Mona
    url: https://genshin-impact.fandom.com/wiki/Mona
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「老太婆」的徒弟与蒙德落脚记

莫娜的全称是**阿斯托洛吉斯·莫娜·梅姬斯图斯**——这并非家族姓氏，而是她那位学识深不可测的占星术师父赠予的尊号，意为「伟大的占星术士」。在后续剧情中揭晓，莫娜口中常常敬畏又吐槽的「老太婆」师父，正是[[魔女会]]的核心元老之一、代号「**B**」的伟大占星家**芭比洛斯**。

莫娜原本在提瓦特各地游历求学，直到师父派她前往蒙德，从昔日老对手（亦是魔女会同僚）[[艾莉丝]]的后代[[可莉]]手中取回一只藏有「秘密」的盒子。在传说任务《在此世的星空之外》中，莫娜不仅在[[旅行者]]帮助下拿到了盒子，还按捺不住好奇心翻看了里面的内容——结果发现那竟是师父年轻时羞耻感爆棚的恋爱日记。深知一旦回去必将惨遭师父「毁尸灭迹」的莫娜，果断租下了蒙德城一间带封印的便宜公寓，就此在蒙德落地生根。

## 绝不亵渎星辰的清贫生活

莫娜是提瓦特最严谨的学者之一。她始终恪守「占星术是探寻世界真理的神圣技艺，绝不可用来替人谋财或谄媚讨好」的铁律，因此即便靠占卜轻而易举就能腰缠万贯，她也宁愿穷得叮当响。

事实上，莫娜并非没有收入——她为枫丹《蒸汽鸟报》撰写的「星座相谈」专栏稿费颇丰，但几乎每一次刚拿到稿费，她就会立刻将其全部砸在极其昂贵的古籍、星盘与精密观星仪器上，月底只能靠吃拌野菜沙拉或厚着脸皮去[[阿贝多]]、[[菲谢尔]]家蹭饭度日。她随身佩戴的水元素[[神之眼]]也颇具传奇色彩：原本只是师父送给她的一枚失去光芒的无主道具，最终却回应了莫娜对真理的执着，在她手中重新点亮。

## 水占术、命之座与世界隐秘

莫娜精擅的「水占术」并非普通的占卜，而是通过水面倒映提瓦特星空，直接读取众生镌刻在天穹之上的**命之座**。正因如此，她在多个触及提瓦特底层真相的重大事件中都扮演着关键角色：

- **《未归的熄星》**：莫娜通过水占术精准定位了天降陨星的源头（数千年前攀登尖帽峰的冒险家莱纳德的命之座碎片），并敏锐察觉到伪装成浮浪人的[[愚人众]]第六席执行官「散兵」（[[流浪者]]）身上隐藏的致命杀机，及时救下[[旅行者]]一行。也正是这次事件，让「**星空是虚假的**」这一惊天秘闻首次浮出水面。
- **《远海诗夏游纪》**：在金苹果群岛的幻境星海中，莫娜直面了「命运是否可以被改变」的终极命题，领悟到即便星轨昭示宿命，人依然能在既定的星图间走出充满勇气与温柔的轨迹。
- **《[[罪人舞步旋]]》**：枫丹预言危机迫在眉睫之际，莫娜受[[旅行者]]所托，试图观测[[芙宁娜]]的命之座，并牵线让师父芭比洛斯与[[魔女会]]的「N」（尼可·莱恩）为旅行者揭示了「无法欺骗世界、却可欺骗命运视点」的破局之理。

> [!LORE]
> 莫娜曾尝试占卜[[温迪]]与[[旅行者]]的命之座，却发现风神身边刮起几乎吹飞衣帽的狂风阻挡了窥探，而作为世界之外[[降临者]]的旅行者，其命运根本不存在于提瓦特的星空之中。
`,Bk=`---
id: mualani
title: 玛拉妮
subtitle: 逐浪客 · 继承「乌莫贾」古名的流泉之众英杰
englishName: Mualani
category: characters
region: 纳塔
era: 现世
status: 活跃（流泉之众水上用品店店主与向导 / 纳塔六英杰之一）
aliases:
  - 逐浪客
  - 乌莫贾（古名）
tags:
  - 纳塔
  - 流泉之众
  - 纳塔六英杰
  - 夜神之国与古名
featured: false
summary: 出身纳塔「流泉之众」部落的热情向导兼水上用品店店主，阳光开朗、人缘极佳。她是继承古名「乌莫贾（团结）」的纳塔六英杰之一，在归火圣夜巡礼与营救卡齐娜的危难中挺身而出，最终以凝聚众人之心的信念点燃六英杰的合力之火。
quote:
  text: 只要大家并肩在一起，再汹涌的浪头也一定能冲过去！
  source: 玛拉妮 · 角色语录
infobox:
  身份: 流泉之众向导与店主 / 纳塔六英杰之一
  归属: 流泉之众（纳塔）
  古名: "乌莫贾（Umoja · 意为「团结」，见[[夜神之国与古名]]）"
  神之眼: "水（见[[神之眼]]）"
  关键羁绊: "[[卡齐娜]]、[[基尼奇]]、[[玛薇卡]]、[[希诺宁]]、[[旅行者]]"
  初登场: 第五章·第一幕《荣花与炎日之途》
quests:
  - name: 第五章·第一至五幕（至《炽烈的还魂诗》）
    type: 魔神任务
    role: 核心主角（旅行者的纳塔向导、六英杰觉醒者）
  - name: 部落纪闻·流泉之众《流泉所归之处》
    type: 部落纪闻
    role: 核心主角（寻访传说中的「神秘岛」与先祖遗志）
references:
  - label: 中文原神Wiki - 玛拉妮
    url: https://wiki.biligame.com/ys/玛拉妮
  - label: Genshin Impact Wiki - Mualani
    url: https://genshin-impact.fandom.com/wiki/Mualani
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 踏浪而行的阳光向导

作为[[旅行者]]踏入纳塔后最先结识的挚友之一，玛拉妮完美体现了「流泉之众」部落热情好客、自由奔放的气质。她经营着一家备受欢迎的水上运动用品店，同时也是纳塔最可靠的向导，精通各类冲浪技巧、温泉文化与海况占卜，几乎与六大部族的每一位居民都熟识如家人。

然而，在无忧无虑的灿烂笑容背后，玛拉妮同样深知纳塔世代对抗深渊的残酷现实。她曾目送无数战友奔赴「巡夜者战争」，因此格外珍惜与同伴相处的每一刻时光。

## 营救卡齐娜与「团结」古名的觉醒

在魔神任务《荣花与炎日之途》与《黑石湮落白石下》中，挚友[[卡齐娜]]在赢得归火圣夜巡礼的荣耀后随队出征，却因「还魂诗」意外失效而被困于危机四伏的[[夜神之国与古名|夜神之国]]。面对近乎绝望的死局，玛拉妮毫不犹豫地携手[[旅行者]]、[[基尼奇]]与火神[[玛薇卡]]深入生死边界。

在夜神之国的黑暗深处，玛拉妮所背负的古名「**乌莫贾（团结）**」的真意彻底觉醒——那并非单打独斗的勇武，而是将彼此的信念紧紧相连、绝不抛弃任何一位同伴的决心。在先祖之灵的见证下，玛拉妮成为了当代纳塔六英杰中首位完成觉醒的英雄，并成功将[[卡齐娜]]带回了人间。

## 寻找「神秘岛」的冒险精神

在部落纪闻《流泉所归之处》中，玛拉妮带领[[旅行者]]一同探寻流泉之众代代相传的「神秘岛」传说，并化解了一位因迷失执念而险些酿成大祸的旅人危机。对玛拉妮而言，前人留下的传说并非遥不可及的虚幻海市蜃楼，而是激励后人勇敢乘风破浪的灯塔。

> [!LORE]
> 在深渊全面入侵纳塔的决战中，玛拉妮与其余五位英杰一同回应了[[玛薇卡]]的呼唤，将「团结」之火注入圣火之中，为纳塔守住了最后的黎明。
`,Rk=`---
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
`,Mk=`---
id: navia
title: 娜维娅
subtitle: 明花蔓舵 · 刺玫会的现任会长
englishName: Navia
category: characters
region: 枫丹
era: 现世
status: 活跃（刺玫会会长 / 白淞镇重建领袖）
aliases:
  - 老板（刺玫会成员称呼）
  - 娜维娅·卡萨帕
  - 明花蔓舵
tags:
  - 枫丹
  - 刺玫会
  - 白淞镇
  - 罪人舞步旋
featured: false
summary: 枫丹民间互助组织「刺玫会」现任会长，明朗耀眼如向日葵般的少女。她背负着父亲卡雷斯蒙冤赴死的悲剧，又在原始胎海危机中亲历白淞镇覆灭与挚友迈勒斯、西尔弗的牺牲，却以惊人的韧性擦干泪水，带领幸存者守护枫丹的明天。
quote:
  text: 悲伤不会白白流逝，它会变成我们继续前行的力量。
  source: 娜维娅 · 第四章主线语录
infobox:
  身份: 刺玫会会长
  归属: 刺玫会（白淞镇）
  神之眼: "岩（见[[神之眼]]）"
  家族背景: 卡雷斯与克蕾门汀之女
  关键羁绊: 卡雷斯（父）、迈勒斯、西尔弗、[[克洛琳德]]、[[旅行者]]、[[那维莱特]]
  初登场: 第四章·第一幕《白露与黑潮的序诗》
quests:
  - name: 第四章·第二幕《仿若无因飘落的轻雨》
    type: 魔神任务
    role: 核心主角（追查少女失踪案与父亲冤案真相）
  - name: 第四章·第五幕《罪人舞步旋》
    type: 魔神任务
    role: 核心主角（白淞镇灾变与枫丹大审判）
  - name: 野蔷薇之章·第一幕《共渡潮落》
    type: 传说任务
    role: 主角（白淞镇重建与化解旧日恩怨）
references:
  - label: 中文原神Wiki - 娜维娅
    url: https://wiki.biligame.com/ys/娜维娅
  - label: Genshin Impact Wiki - Navia
    url: https://genshin-impact.fandom.com/wiki/Navia
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 蒙冤的父亲与孤傲的野蔷薇

娜维娅的父亲**卡雷斯**曾是深受白淞镇与灰河民众爱戴的刺玫会前任会长，母亲克蕾门汀在生下娜维娅时难产离世。然而三年前，卡雷斯因卷入一起离奇的谋杀指控，在法庭上拒绝为自己辩护，而是选择向最强的代理决斗代理人——同时也是娜维娅童年挚友的[[克洛琳德]]发起名誉决斗，最终倒在剑下。

父亲之死令刺玫会声望一落千丈，也令娜维娅与[[克洛琳德]]之间横亘起难以言说的裂痕。年轻的娜维娅扛起了风雨飘摇的刺玫会，在忠心耿耿的随从**迈勒斯**与**西尔弗**陪伴下，始终没有放弃追寻父亲蒙冤背后的真相。

## 真相大白与白淞镇之殇

在魔神任务《仿若无因飘落的轻雨》中，娜维娅携手[[旅行者]]揭开了震惊枫丹的「少女连环失踪案」与违禁药物「乐斯」的黑幕，彻底洗刷了父亲的冤屈——原来卡雷斯当年为保护女儿免遭幕后黑手瓦谢（玛塞尔）的暗算，才故意隐瞒真相、以死守护娜维娅的安全。

然而命运的考验接踵而至。在[[罪人舞步旋]]中，[[原始胎海]]之水率先涌入地势低洼的白淞镇。娜维娅拼尽全力组织撤离，却仍眼睁睁看着无数熟识的乡亲、以及视自己如女儿般呵护的迈勒斯与西尔弗在胎海浪潮中化作纯水，连她自己也险些坠入胎海。幸而在纯水意识世界中得到父亲与两位忠仆的最后托举，娜维娅才得以重返现世。

## 潮落之后，重启新生

接连失去至亲与挚友的惨痛打击没有压垮这位宛如烈阳的少女。在[[那维莱特]]赦免枫丹原罪、平息灭世预言后，娜维娅忍痛挑起重建白淞镇的重担。在传说任务《共渡潮落》中，她化解了因旧日恩怨而陷入绝望的残党阴谋，也为父亲与克蕾门汀立起纪念雕像，与[[克洛琳德]]彻底冰释前嫌，让「刺玫会」的金黄旗帜在枫丹重新灿烂绽放。

> [!LORE]
> 娜维娅擅长烘焙马卡龙，总是把最甜美的点心与最明朗的笑容留给身边的人。正如她的命之座「野蔷薇座」所寓，即便历经暴雨与泥泞，她依然以昂扬的姿态拥抱生活。
`,Lk=`---
id: nefer
title: 奈芙尔
subtitle: 湮沙的秘闻 · 掌控北境情报网的「秘闻馆」老板娘
englishName: Nefer
category: characters
region: 挪德卡莱
era: 现世
status: 活跃（伏尼契商会旗下「秘闻馆」馆主）
aliases:
  - 湮沙的秘闻
  - 奈芙尔老板
  - 秘闻馆馆主
tags:
  - 挪德卡莱
  - 秘闻馆
  - 伏尼契商会
  - 须弥出身
  - 情报与谋略
featured: false
summary: 挪德卡莱伏尼契商会旗下核心情报机构「秘闻馆」的老板娘，举止慵懒优雅、目光如蛇蝎般锐利深沉。她出身须弥沙漠，却凭超凡谋略在动荡的北大陆编织起无孔不入的情报巨网，与忠实黑猫「阿舍鲁」相伴，既是大智若愚的商界棋手，亦是在关键时刻左右挪德卡莱局势的幕后推手。
quote:
  text: 秘密就像沙漠里的流沙——你越想死死攥住它，它就越快从指缝里溜进我耳中。
  source: 奈芙尔 · 角色语录
infobox:
  身份: 「秘闻馆」老板娘（情报机构负责人）
  归属: "秘闻馆 / 伏尼契商会（[[挪德卡莱]]）"
  出身: 须弥（沙漠遗民出身，后扎根挪德卡莱）
  力量核心: "月之轮（草元素 · 见[[挪德卡莱]]）"
  伙伴: 黑猫「阿舍鲁」
  关键羁绊: "[[雅珂达]]（雇员）、[[菈乌玛]]、[[法尔伽]]、[[旅行者]]、阿舍鲁"
  初登场: 空月之歌·第一幕《雪浪与苍林之舞》
quests:
  - name: 空月之歌·主线篇章
    type: 魔神任务
    role: 核心智囊与关键主角（主导情报博弈、周旋于愚人众与各方势力之间）
references:
  - label: 中文原神Wiki - 奈芙尔
    url: https://wiki.biligame.com/ys/奈芙尔
  - label: Genshin Impact Wiki - Nefer
    url: https://genshin-impact.fandom.com/wiki/Nefer
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 离开热砂，立足北境的「秘闻之主」

在没有严密律法约束、全凭商业规则与实力说话的[[挪德卡莱]]那夏镇，伏尼契商会掌控着经济命脉，而商会麾下最令人忌惮、也最不可或缺的机构，便是由奈芙尔一手坐镇的**「秘闻馆」**。

奈芙尔并非土生土长的北境人，她的故乡远在提瓦特南方的须弥沙漠（甚至曾与须弥教令院及古老沙漠传说有过隐秘渊源）。背负着沉重而血色的过往离开故土后，她孤身北上来到寒冷的挪德卡莱，凭借洞穿人心的毒辣眼光与滴水不漏的交易手腕，一步步建立起令愚人众、赏金猎人与各方势力都不得不敬畏三分的情报帝国。

怀中常伴那只灵性非凡的黑猫「**阿舍鲁**」，奈芙尔总是端着茶杯微笑着倾听全城最隐秘的流言——在她眼中，世间没有买不到的情报，唯有看买家是否付得起等价的筹码。

## 亦师亦友的严苛老板

尽管「秘闻馆」声势惊人，但馆内正式雇员其实寥寥无几——除了游走于各处的线人与黑猫阿舍鲁之外，日常忙得脚不沾地的便只有前赏金猎人少女[[雅珂达]]。

奈芙尔平日里总是一副精打细算、动辄扣工资或派发高难委托的「腹黑老板」模样，把[[雅珂达]]折腾得叫苦连天；然而暗地里，她不仅收留了曾经流离失所、差点走入绝路的雅珂达，更在一次次看似严苛的历练中悉心保护并培养着这位下属，口硬心软的关照早已超越了寻常雇佣关系。

## 暗涌之下的定海棋手

面对[[挪德卡莱]]上空日益逼近的[[愚人众]]阴谋、月神秘辛与「猎月人」引发的狂猎危机，奈芙尔绝非只顾敛财的冷血商人。在《空月之歌》主线中，她多次以精准的情报布局为[[旅行者]]、[[菈乌玛]]与西风骑士团大团长[[法尔伽]]指明破局方向，甚至不惜亲自涉险深入记忆与虚妄交织的深渊迷局，以冷静而致命的智谋粉碎敌人的算计。

> [!LORE]
> 奈芙尔深谙人性中的贪婪、软弱与谎言，但她从未因此彻底对世界失望。恰恰相反，正是因为看透过沙漠与冰原最残酷的黑暗，她才更加懂得如何用隐秘的手段，为那夏镇守住脆弱却宝贵的平衡与生机。
`,Dk=`---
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
`,Gk=`---
id: nilou
title: 妮露
subtitle: 祖拜尔剧场明星舞者 · 以花神之舞破梦的艺术之光
englishName: Nilou
category: characters
region: 须弥
era: 现世
status: 现世活跃（常驻须弥城大巴扎祖拜尔剧场）
aliases:
  - 莲光落舞筵
  - 妮露小姐
tags:
  - 须弥
  - 大巴扎
  - 花神诞祭
  - 梦境轮回
featured: false
summary: 须弥城大巴扎「祖拜尔剧场」的明星舞者，纯真温暖、全心热爱舞蹈艺术。在轻视感性与艺术的教令院统治下，她以「花神之舞」打破了大贤者利用虚空终端编织的百余次花神诞祭梦境轮回，成为营救纳西妲的关键力量。
quote:
  text: 哪怕再深奥的真理，也比不上人们发自内心绽放的笑容呀。
  source: 妮露 · 睡莲之章
infobox:
  身份: 须弥大巴扎「祖拜尔剧场」舞者
  艺术传承: "花神之舞（源自[[赤王与花神|花神娜布·玛莉卡塔]]的古老圣舞）"
  神之眼: "水（见[[神之眼]]）"
  关键羁绊: "[[纳西妲]]、迪娜泽黛、祖拜尔先生、[[旅行者]]、[[迪希雅]]"
  初登场: 第三章·第二幕《千朵玫瑰带来的黎明》
quests:
  - name: 第三章·第二幕《千朵玫瑰带来的黎明》
    type: 魔神任务
    role: 核心主角（作为花神诞祭梦境主人，以花神之舞打破百余次轮回）
  - name: 第三章·第五幕《虚空鼓动，劫火高扬》
    type: 魔神任务
    role: 关键盟友（在教令院前起舞掩护众人潜入净善宫营救纳西妲）
  - name: 睡莲之章·第一幕《致智慧者》
    type: 传说任务
    role: 主角（以艺术之美与亲情共情化解教令院强拆剧场的危机）
  - name: 欢夏！邪龙？童话国！（希穆兰卡）
    type: 限时活动
    role: 核心同伴（化作「森林仙子」游历童话世界）
references:
  - label: 中文原神Wiki - 妮露
    url: https://wiki.biligame.com/ys/%E5%A6%AE%E9%9C%B2
  - label: Genshin Impact Wiki - Nilou
    url: https://genshin-impact.fandom.com/wiki/Nilou
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 大巴扎的莲花与「花神之舞」

妮露是须弥城大巴扎「祖拜尔剧场」最耀眼的舞者。在由须弥教令院主导、极度崇尚冰冷理性与功利「智慧」的社会氛围里，戏剧、音乐与舞蹈长期被傲慢的贤者贬低为「毫无价值的消遣」。然而在充满人间烟火气的大巴扎，妮露与祖拜尔剧场的伙伴们始终守护着这方小小的艺术舞台。

妮露性格纯粹直率，不擅长弯弯绕绕的学术辩论，却拥有着直抵人心的共情力与艺术灵性。她最著名的代表作是传承自古老须弥传统的**「花神之舞」**——相传当年[[赤王与花神|花神娜布·玛莉卡塔]]曾以此舞为[[大慈树王]]庆生，帕蒂沙兰随舞步绽放。每当妮露身披红发蓝裙踏水起舞，便仿佛将古代神明的温柔祝福重新带回了须弥市井。

## 打破花神诞祭轮回的「梦境主人」

在魔神任务《千朵玫瑰带来的黎明》中，大贤者阿扎尔为了收集庞大算力以供养人工神明「正机之神」，暗中利用[[虚空终端]]将整个须弥城居民困在「花神诞祭」的梦境中反复收割。在这场经历了一百六十余次轮回的庞大集体梦境里，天真纯粹、对花神诞祭怀有最炽热喜悦的妮露，被贤者选作了维持梦境运转的**「梦境主人」**。

在[[纳西妲]]与[[旅行者]]抽丝剥茧地引导下，意识到身处虚假梦境且挚友迪娜泽黛正濒临险境的妮露，勇敢地站上大巴扎中央舞台，在众目睽睽之下献上了本被教令院严令禁止的「花神之舞」。随着绝美舞姿唤起众人心底最真实的感动，虚空构筑的囚笼梦境轰然崩塌，大贤者的算计首次遭遇重创。

随后在《虚空鼓动，劫火高扬》的净善宫总攻行动中，妮露毫不畏惧地孤身前往庄严的教令院广场翩翩起舞，以极具冲击力的艺术宣言吸引了全城守卫与民众的目光，为潜入营救[[纳西妲]]的伙伴们争取了决定性的时机。

## 以感性回应「智慧」的真谛

在传说任务《致智慧者》中，教令院顽固的书记员谢里夫企图以禁演令强行拆除祖拜尔剧场。面对咄咄逼人的理性辩论，妮露没有陷入空洞的逻辑陷阱，而是通过走近谢里夫离家出走的女儿伊娜雅，让这位严厉固执的父亲亲眼看见剧场如何温暖着女儿的心灵、艺术如何承载着无法被数据量化的爱与理解。

最终，妮露赢得了剧场的存续，也用她的舞步向整个须弥证明：**没有温度与美的智慧只是冰冷的躯壳，艺术与梦想同样是人类灵魂不可或缺的珍宝。**
`,Uk=`---
id: ningguang
title: 凝光
subtitle: 璃月七星「天权」 · 群玉阁主人
englishName: Ningguang
category: characters
region: 璃月
era: 现世
status: 现任璃月七星「天权星」
aliases:
  - 天权星
  - 凝光大人
  - 群玉阁主人
tags:
  - 璃月
  - 璃月七星
  - 群玉阁
  - 人治
  - 商道
summary: 执掌璃月商业命脉与律法修订的璃月七星「天权」，悬浮于璃月港上空的奇迹建筑「群玉阁」的主人。她白手起家、精于谋算，却将守护璃月置于一切财富之上，两度在魔神之灾中挺身而出，奠定璃月人治时代的基石。
quote:
  text: 摩拉永远不会嫌多，但若要以群玉阁换取璃月安宁，我亦在所不惜。
  source: 凝光 · 魔神任务剧情
infobox:
  身份: 璃月七星「天权」 / 群玉阁主人
  神之眼: 岩（原为无主神之眼，在其掌中重新点亮，见[[神之眼]]）
  核心居所: 群玉阁（曾毁于奥赛尔之战，后重建升空）
  关键羁绊: "[[刻晴]]（同僚）、[[北斗]]、[[夜兰]]（直属情报官）、[[甘雨]]、[[钟离]]"
  初登场: 第一章·第三幕《迫近的客星》
quests:
  - name: 第一章·第三幕《迫近的客星》
    type: 魔神任务
    role: 核心领袖（率领七星与众仙迎战漩涡之魔神奥赛尔，舍弃群玉阁镇压魔神）
  - name: 间章·第一幕《风起鹤归》
    type: 魔神任务
    role: 核心角色（主持重建群玉阁，击退奥赛尔之妻跋掣）
  - name: 邀约事件·第五辑《玉阁归客至》
    type: 邀约事件
    role: 主角（展现天权星繁重政务下的另一面）
references:
  - label: 中文原神Wiki - 凝光
    url: https://wiki.biligame.com/ys/凝光
  - label: Genshin Impact Wiki - Ningguang
    url: https://genshin-impact.fandom.com/wiki/Ningguang
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 从赤脚少女到天权之主

在璃月港无人不知「天权星」凝光的富可敌国，却鲜少有人知晓她早年的清贫岁月。年少时的凝光曾赤脚走过瑶光滩的滩涂，叫卖零碎货品，一步步洞悉了商品流转、人心趋利与信息差的本质。哪怕后来得到了无主[[神之眼]]，她的第一反应竟然也是盘算着能否将其高价售出——直到那枚沉寂的晶石因她的宏大野心与执念而在掌中重新燃起岩元素微光。

从一间简陋的木屋到浮空凌云的「群玉阁」，凝光凭借无双的商业手腕与遍布全城的童谣情报网登上了「璃月七星」之位。她从不掩饰自己对摩拉的喜爱，因为对她而言，摩拉不只是金银财宝，更是维系璃月运转的血脉，是让普通人能够依靠勤劳与智慧安身立命的契约凭证。

## 两度群玉阁与人治时代的奠基

请仙典仪上「岩王帝君遇刺」的突发变故，将凝光推向了历史的风口浪尖。面对[[愚人众]]「公子」达达利亚借百无禁忌箓唤醒远古魔神「漩涡之魔神奥赛尔」的灭顶之灾，以及仙人对七星的猜忌，凝光展现出惊人的定力与决断。

在《迫近的客星》决战中，凝光将群玉阁移至孤云阁上空作为决战平台，统合七星、千岩军、三眼五显仙人与[[旅行者]]之力。最终关头，她毫不犹豫地舍弃了倾注半生心血铸就的群玉阁，令整座浮空阁楼如天降陨石般砸落，重新封印了奥赛尔。这一壮举彻底折服了隐退幕后的[[钟离]]，证明了人类已具备守护璃月的气魄与能力。

此后在《风起鹤归》中，凝光广发悬赏、汇聚万民之力重建群玉阁，并早早洞悉奥赛尔之妻「跋掣」的复仇动向。面对仙人们暗中观望的试炼，她带领璃月百姓以改进后的归终机阵列与凡人勇气击退海魔，真正宣告了属于人类的璃月新时代已经稳固。

## 群玉阁下的柔情与布局

在高居云端的威严之下，凝光有着鲜为人知的细腻之处。她喜爱与港口的孩童交谈，用糖果换取市井细枝末节的传闻；她亲手设计棋盘游戏「璃月千年」，将治世之道与商海沉浮寓于黑白落子之间；她信任行事隐秘的情报官[[夜兰]]，也与不守规矩的[[北斗]]保持着默契的协作。

对同僚[[刻晴]]的锐意进取，凝光既予以空间又适时提点。正如她飘落于璃月港上空的碎纸雪片——旁人争抢的或许是财富商机，而凝光心中始终铭刻的，只有整座璃月港的绵长国运。

> [!LORE]
> 凝光舍弃第一代群玉阁时并非一时冲动，而是深谙「契约与代价」的极致抉择。从结果来看，她以一座凝结个人心血的奇观，换来了神明与仙人对凡人政权的彻底认可，完成了璃月三千七百年来最关键的权力交接。
`,Hk=`---
id: noelle
title: 诺艾尔
subtitle: 西风骑士团的万能女仆 · 怀揣骑士之梦的「未授勋之花」
englishName: Noelle
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团女仆）
aliases:
  - 未授勋之花
  - 万能女仆
  - 骑士团女仆
tags:
  - 蒙德
  - 西风骑士团
  - 女仆
  - 骑士选拔
summary: 侍奉于西风骑士团的见习女仆，兼具无微不至的温柔与深不可测的惊人怪力。她一心渴望通过考核、成为一名真正的西风骑士，虽然屡次在选拔中落榜，却早已在无数次默默守护蒙德市民的日常中践行着最纯粹的骑士之道。
quote:
  text: 无论您有什么需要，都可以交给我。这就是女仆的职责。
  source: 诺艾尔 · 日常语音与邀约事件
infobox:
  身份: 西风骑士团女仆（立志成为正式骑士）
  所属势力: 西风骑士团
  神之眼: "岩（见[[神之眼]]）"
  性格特质: 极度热心、严谨守密、拥有惊人的天生怪力
  关键羁绊: "[[琴]]、[[凯亚]]、[[芭芭拉]]、[[安柏]]、[[旅行者]]"
  初登场: 邀约事件·诺艾尔 第一幕《骑士修行之道》
quests:
  - name: 邀约事件·诺艾尔 第一幕《骑士修行之道》
    type: 邀约事件
    role: 主角
  - name: 邀约事件·诺艾尔 第二幕《骑士备考之道》
    type: 邀约事件
    role: 主角
  - name: 佳节与风花节系列活动
    type: 活动剧情
    role: 登场角色
references:
  - label: 中文原神Wiki - 诺艾尔
    url: https://wiki.biligame.com/ys/%E8%AF%BA%E8%89%BE%E5%B0%94
  - label: Genshin Impact Wiki - Noelle
    url: https://genshin-impact.fandom.com/wiki/Noelle
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 万能女仆与令人惊叹的怪力

在蒙德城中流传着一句半真半假的谚语：「遇到解决不了的麻烦，只要大喊一声诺艾尔的名字，她就会神奇地出现。」作为西风骑士团的常驻女仆，诺艾尔几乎包办了骑士团大大小小的事务——从整理公文、冲泡红茶、打扫书库，到替城中商贩搬运沉重货车、甚至单手扛起满载货物的整座书架。

这种与纤细少女外表极不相称的**惊人怪力**，甚至曾让蒙德铁匠瓦格纳大伤脑筋：寻常制式铁剑在诺艾尔手中稍一用力便会折断，瓦格纳屡次改良锻造工艺、加入特殊配比的重合金，才勉强打造出足以承受她挥剑力道的重剑。也正因如此，她不得不小心翼翼地克制日常举止，免得一不小心碰坏城里的器物。

## 屡败屡战的骑士选拔与琴的深意

成为一名正式的西风骑士，是诺艾尔自幼便埋在心底的梦想。她为此制定了严苛到近乎自虐的体能与礼仪训练表，并一次又一次参加骑士团选拔考核，却始终在实战对抗与综合评定中遗憾落选。

这并非因为诺艾尔实力不足。代理团长[[琴]]与骑兵队长[[凯亚]]早已看出她潜藏的隐患：**诺艾尔太过于不顾自身安危地去拯救他人。** 曾经有一位冒险家困在龙脊雪山的暴风雪中，诺艾尔得知后不顾一切只身冲入绝境，背负着伤者硬生生走回蒙德城，自己却因此高烧昏迷了整整三天三夜。[[琴]]深知，若贸然将这样一位不知爱惜自己的善良少女派往残酷的骑士前线，极可能会让她陷入无法挽回的险境；因此骑士团高层既以繁杂的后勤委托牵制她，又在暗中引导她先学会保护自己。

> [!LORE]
> 诺艾尔对于自己获得的是「岩」元素而非代表蒙德自由的「风」元素[[神之眼]]，一度感到隐隐失落，怀疑自己是否没有得到风神[[温迪|巴巴托斯]]的认可。然而她未曾意识到，厚重坚毅的岩之守护，恰恰是对她「替众人遮风挡雨、永不动摇」之品格的最高嘉奖。

## 玫瑰的守密与悄然成长

诺艾尔佩戴着象征「沉默与保密」的玫瑰饰物，这也是蒙德女仆礼仪的传统——无论在宴会或城中听见多少贵族秘闻、恋爱心事或骑士团机密，她都会守口如瓶，绝不外泄半句。

在两幕邀约事件《骑士修行之道》与《骑士备考之道》中，在[[旅行者]]的陪伴与开导下，诺艾尔不仅识破了企图借酒业机密谋利的外来商人，也逐渐明白了「真正的骑士并非独自扛下一切，而是懂得依靠同伴与珍视自我」。那朵尚未授勋的玫瑰，正静静等待着属于她的绽放之日。
`,Yk=`---
id: ororon
title: 欧洛伦
subtitle: 烟谜奇影 · 灵魂残缺却赤诚纯粹的「奉献」英杰
englishName: Ororon
category: characters
region: 纳塔
era: 现世
status: 活跃（烟谜主青年 / 纳塔六英杰之一）
aliases:
  - 烟谜奇影
  - 比迪（古名）
  - 欧洛伦（茜特菈莉的孙辈）
tags:
  - 纳塔
  - 烟谜主
  - 纳塔六英杰
  - 夜神之国与古名
  - 卡皮塔诺
featured: false
summary: 出身纳塔「烟谜主」部落的神秘青年，自幼被传奇大萨满茜特菈莉视如亲孙照料。他天生灵魂残缺、常与蔬果和游魂为伴，性格温和谦逊甚至带点古怪的天然呆；却在危急关头敢于与愚人众执行官「队长」卡皮塔诺暗中合作，最终以舍身护国之心觉醒古名「比迪（奉献）」，成为纳塔六英杰之一。
quote:
  text: 如果我这残缺的灵魂能帮上纳塔一点忙，那它生来就有了最好的归宿。
  source: 欧洛伦 · 第五章主线语录
infobox:
  身份: 烟谜主青年 / 纳塔六英杰之一
  归属: 烟谜主（纳塔）
  古名: "比迪（Bidii · 意为「奉献」，见[[夜神之国与古名]]）"
  神之眼: "雷（见[[神之眼]]）"
  关键羁绊: "[[茜特菈莉]]（奶奶）、[[卡皮塔诺|「队长」卡皮塔诺]]、[[玛薇卡]]、[[伊法]]、[[旅行者]]"
  初登场: 第五章·第三幕《镜与谜烟的彼方》
quests:
  - name: 第五章·第三至五幕（至《炽烈的还魂诗》）
    type: 魔神任务
    role: 核心主角（协助卡皮塔诺、触发灵魂共鸣并觉醒为六英杰）
  - name: 活动剧情《荣花竞捷之争》等
    type: 限时剧情
    role: 关键配角（与伊法等人展开温馨日常）
references:
  - label: 中文原神Wiki - 欧洛伦
    url: https://wiki.biligame.com/ys/欧洛伦
  - label: Genshin Impact Wiki - Ororon
    url: https://genshin-impact.fandom.com/wiki/Ororon
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 残缺之魂与「黑曜石奶奶」的守护

欧洛伦自出生起便身负奇异的缺陷——他的灵魂天生并不完整。在重视灵魂与夜神沟通的「烟谜主」部落，他幼年时曾一度被迷信古老仪式的长老视作用于献祭给夜神的「祭品」，以期换取部族安宁。然而仪式并未成功，年幼的欧洛伦活了下来，却也因此留下了极易感知游魂、甚至能与异界灵魂共鸣的特殊体质。

幸运的是，烟谜主德高望重的大萨满[[茜特菈莉]]收留并护住了他。尽管「黑曜石奶奶」嘴上整天凶巴巴地训斥他、动辄扬言要打断他的腿，实则比任何人都疼爱这位善良的孙辈。远离部落喧嚣的欧洛伦，平日最喜欢在菜园里悉心照料卷心菜、萝卜与蜜蜂，连对刚认识的晚辈也总是礼貌地尊称一声「爷爷」「奶奶」，显得既古怪又无比真诚。

## 与「队长」卡皮塔诺的秘密结盟

在魔神任务《镜与谜烟的彼方》中，面临[[夜神之国与古名|地脉与夜神之国]]即将崩溃的危局，愚人众执行官第一席[[卡皮塔诺|「队长」卡皮塔诺]]暗中布局，意图以远古秘源装置强行重构纳塔地脉——即便这会以抹去纳塔人过往记忆为代价。

洞悉卡皮塔诺内心并无恶意、纯粹出于拯救苍生之心的欧洛伦，甘冒背叛部落与惹怒[[茜特菈莉]]的风险，主动暗中相助，甚至在紧要关头以自身残缺的灵魂为容器，意外与卡皮塔诺体内沉睡的[[坎瑞亚]]故友「古斯托特」的旧魂（以及卡皮塔诺背负的无数战友亡灵）产生共鸣，令火神[[玛薇卡]]与卡皮塔诺得以坐下坦诚对话，化解了双方势同水火的武装冲突。

## 「奉献」之火的燃起

在生死攸关的危局中，欧洛伦毫不犹豫地愿意交出自己的灵魂去成全拯救纳塔的计划。正是这份毫无私心、甘愿为众生燃烧自我的赤诚，唤醒了他体内的古名「**比迪（奉献）**」——这位平日自谦平凡、连自己都觉得「派不上大用场」的菜农少年，成为了烟谜主当代的英雄、纳塔六英杰之一。

> [!LORE]
> 欧洛伦是极少数同时赢得火神[[玛薇卡]]、大萨满[[茜特菈莉]]与第一执行官[[卡皮塔诺]]一致敬重与信任的人物。正如卡皮塔诺所评价的那样，欧洛伦的灵魂或许天生残缺，但他的品格却比世间绝大多数人都更加完整高洁。
`,Kk=`---
id: qiqi
title: 七七
subtitle: 不卜庐采药学徒 · 救苦度厄真君
englishName: Qiqi
category: characters
region: 璃月
era: 魔神战争时期至今
status: 活跃于璃月港不卜庐（僵尸状态）
aliases:
  - 救苦度厄真君
  - 小僵尸
tags:
  - 璃月
  - 不卜庐
  - 僵尸
  - 仙力
  - 遗忘
summary: 璃月港药庐「不卜庐」的采药学徒兼前台，实为数百年前在仙魔大战中不幸遇难、获众仙注入仙力而复苏的僵尸少女。记忆力极度衰退的她依靠随身笔记维系日常，由白术收留照料。
quote:
  text: 我是七七，是个僵尸……啊，还要说什么来着。
  source: 七七 · 角色语音
infobox:
  身份: 不卜庐采药学徒 / 僵尸
  神之眼: 冰（临终前对「冻结时间」的渴望所化，见[[神之眼]]）
  复苏由来: 获三眼五显仙人注入仙力起死回生
  关键羁绊: "[[白术]]（监护人）、[[瑶瑶]]（好友）、[[胡桃]]（曾欲将其安葬，后转而照料）、[[闲云]]"
  初登场: 第一章·第二幕《辞行久远之躯》
quests:
  - name: 第一章·第二幕《辞行久远之躯》
    type: 魔神任务
    role: 登场角色（与旅行者交易永生香，提及传说中的「椰羊」）
  - name: 悬壶之章·第一幕《心病》
    type: 传说任务
    role: 重要角色（不卜庐日常与白术秘辛的见证者）
references:
  - label: 中文原神Wiki - 七七
    url: https://wiki.biligame.com/ys/七七
  - label: Genshin Impact Wiki - Qiqi
    url: https://genshin-impact.fandom.com/wiki/Qiqi
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 仙魔之战中的悲剧与苏生

数百年甚至更久远的年代里，七七原本只是一名上山采药的普通凡人女孩。一次意外中，她失足跌落山崖，误闯了仙人与魔神残孽交战的秘境洞窟。无辜的女孩在余波中受了致命重伤，在生命即将消逝的弥留之际，她心中涌起了无比强烈的求生执念——「好想让时间停下来，不想死」。

正是这份纯粹的渴望唤醒了冰元素[[神之眼]]，也打动了在场的三眼五显仙人。不忍无辜幼童横死的众仙各自向她体内注入一丝仙力，赐予其「救苦度厄真君」的敕令，将她从死亡边缘拉回。然而，凡人之躯难以承受如此庞大的仙力，七七化作僵尸后陷入失控暴走，众仙只得含泪将她封入琥珀之中以平息力量。

## 破封入世与笔记中的日常

漫长的岁月悄然流逝，直到某一天，琥珀在人迹罕至的山岭间自然崩裂，或是被采药人无意掘出，七七得以重见天日。失去往昔亲人与记忆的她独自徘徊山间，最终被「不卜庐」的主人[[白术]]发现并带回璃月港收留。

由于僵尸之躯的限制，七七的记忆极易流失，甚至转眼就会忘记刚才发生的事或熟悉之人的面容。为了不辜负现世的温暖，她随身携带一本写满工整字迹的笔记，记录着柔软体操、辨药方法、日常待办，以及绝对不能忘记的人。如果真心想要记住某个人，她便会每天反复凝视、反复抄写，对抗着死亡带来的遗忘宿命。

## 不卜庐的静谧时光与微妙羁绊

在不卜庐中，白术收留七七最初或许夹杂着对「长生不死之秘」的研究企图，但在日复一日的相处中，他早已将这位安静懂事的少女视若家人。七七亦深知白术的良苦用心，尽管总记不住他的脸，却清楚不卜庐是自己的归处。

她最为畏惧的曾是「往生堂」堂主[[胡桃]]——讲究生死秩序的胡桃一度认为僵尸滞留人间违背常理，屡次试图捉住七七将她妥善安葬。然而在得知七七那份「拼命想活下去」的惨痛过去后，胡桃彻底打消了念头，转而像大姐姐一样极力宠爱她，只是七七的笔记里早已把胡桃记成了「要躲开的人」，至今仍见到她便本能地想溜走。此外，七七最喜欢与同龄的[[瑶瑶]]玩耍，也始终对传说中能产出美味椰奶的「半仙之兽——椰羊」念念不忘。

> [!LORE]
> 七七额头所贴的符箓刻有仙家敕令，一旦处于他人下达的「敕令」之下，僵尸便不得不遵从指令；唯有从背后轻轻拥抱七七并说出温柔的安慰之语，方能解开敕令束缚。这也是白术教给她的自我保护之法。
`,Vk=`---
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
`,Ik=`---
id: razor
title: 雷泽
subtitle: 奔狼领的狼少年 · 卢皮卡的守护者
englishName: Razor
category: characters
region: 蒙德
era: 现世
status: 活跃（奔狼领与蒙德城外林间）
aliases:
  - 狼少年
  - 奔狼领的少年
tags:
  - 蒙德
  - 奔狼领
  - 北风王狼
  - 卢皮卡
summary: 自幼被奔狼领的狼群收养、抚育长大的神秘少年。他远离人类城镇，以野兽般的直觉与纯真之心守护着视作「卢皮卡（家人）」的狼群，在[[法尔伽]]、[[丽莎]]与[[旅行者]]的影响下逐渐学会行走于狼与人类两个世界之间。
quote:
  text: 狼，是我的「卢皮卡」。朋友，也是。我会保护你们。
  source: 雷泽 · 角色故事与传说任务
infobox:
  身份: 奔狼领狼群养大的少年
  所属势力: 奔狼领狼群
  神之眼: "雷（见[[神之眼]]）"
  关键羁绊: "[[特瓦林与北风王狼|北风王狼安德留斯]]、[[法尔伽]]、[[丽莎]]、[[可莉]]、[[旅行者]]"
  初登场: 小狼之章·第一幕《卢皮卡的意义》
quests:
  - name: 小狼之章·第一幕《卢皮卡的意义》
    type: 传说任务
    role: 主角
  - name: 杯中遥吟之歌
    type: 活动剧情
    role: 核心主角（追寻生父母与千风佳酿）
  - name: 盛夏！海岛？大冒险！
    type: 活动剧情
    role: 同行角色
references:
  - label: 中文原神Wiki - 雷泽
    url: https://wiki.biligame.com/ys/%E9%9B%B7%E6%B3%BD
  - label: Genshin Impact Wiki - Razor
    url: https://genshin-impact.fandom.com/wiki/Razor
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 奔狼领的孤儿与「卢皮卡」

雷泽记不清自己出生时的模样。在他最早的记忆里，自己便是被奔狼领的狼群衔回巢穴、在北风的庇护下长大的孩子。古老的魔神残魂——[[特瓦林与北风王狼|北风王狼安德留斯]]——接纳了这个没有爪牙的人类幼崽，准许他成为狼群的一员。

雷泽自幼习惯用狼群的法则理解世界：群居、狩猎、以命护佑同伴。他将「卢皮卡」视为生命中最神圣的词汇——在狼的语言中，那意味着**宿命相连的家人**。在一次深渊法师突袭奔狼领、危及狼群生命的危局中，不愿失去任何家人的雷泽爆发出守护的执念，由此获得了雷元素[[神之眼]]，以雷狼之姿击退了来犯之敌。

## 两位导师与人类世界的桥梁

尽管雷泽不擅长使用复杂的人类辞藻、说话总是简短直接，但他并非完全与人类隔绝。有两位极其重要的蒙德人为他推开了人类世界的大门：

- **大团长[[法尔伽]]**：早年巡行奔狼领时结识了尚且年幼的雷泽。不仅为他取下了「雷泽（Razor）」这个名字，还手把手教导他挥舞大剑的技艺，并在临行远征前给他留下了珍贵的嘱托与成长的念想。
- **紫衣老师[[丽莎]]**：听闻狼少年的存在后，丽莎耐心地教他识字、讲述人类社会的常识，并引导他控制体内狂躁的雷元素。在雷泽心中，丽莎既是严厉又温暖的老师，也是令他敬畏的「紫衣女巫」。

此外，雷泽还与常在奔狼领附近炸鱼的「红色很烫的女孩」[[可莉]]以及[[班尼特]]结下了真挚的友谊。

## 归风佳酿与身世的释然

在归风佳酿节活动《杯中遥吟之歌》中，雷泽从[[法尔伽]]托[[米卡]]带回的信件里，得知了自己生父生母留下的木盒线索。在[[旅行者]]、[[丽莎]]、[[温迪]]与[[迪卢克]]等蒙德友人的帮助下，雷泽打开了木盒，发现其中珍藏着父母当年作为冒险家酿造的「千风佳酿」半成品与寄语。

> [!LORE]
> 尽管生父生母早已在冒险中音讯全无，但透过那瓶跨越岁月、融合了家人祝福与朋友心意的「千风佳酿」，雷泽终于明白：父母并非抛弃了自己，而自己也从未真正孤单。无论是狼群、已逝的生父母，还是如今蒙德城里关心着他的朋友们，全都是他的「卢皮卡」。

如今的雷泽依然住在奔狼领的林海之中，奔跑在风与雷鸣之间，既守护着北风狼王的领地，也时刻准备为人类朋友拔剑而战。
`,Qk=`---
id: rosaria
title: 罗莎莉亚
subtitle: 西风教会的冷峻修女 · 行走于蒙德暗夜的「棘冠恩典」
englishName: Rosaria
category: characters
region: 蒙德
era: 现世
status: 活跃（西风教会修女，暗中守护蒙德）
aliases:
  - 棘冠恩典
  - 暗夜修女
tags:
  - 蒙德
  - 西风教会
  - 暗夜守护者
  - 法尔伽
summary: 西风教会中最特立独行的修女。她从不参加唱诗班、拒绝祷告、极度厌恶加班，连「巴巴托斯」的名字都常念得漫不经心；但在这副冷淡叛逆的外表之下，她却将蒙德视作唯一容身之所，每逢深夜便独自潜行于阴影之中，以果断狠辣的手段清除一切威胁风之城的隐患。
quote:
  text: 神明或许能庇佑所有人，但神明可不会替你处理掉暗巷里的脏东西。那份工作，交给我好了。
  source: 罗莎莉亚 · 角色故事与日常语音
infobox:
  身份: 西风教会修女
  所属势力: 西风教会
  神之眼: "冰（见[[神之眼]]）"
  过往经历: 幼时被盗贼团掳走抚养，后由[[法尔伽]]率队剿匪救回蒙德
  关键羁绊: "[[法尔伽]]、[[芭芭拉]]、[[凯亚]]、[[塔利雅]]、[[阿贝多]]、[[迪卢克]]"
  初登场: 白垩与黑龙 / 活动与风花节剧情
quests:
  - name: 白垩与黑龙
    type: 活动剧情
    role: 关键登场角色（暗中监视阿贝多与雪山异动）
  - name: 风花的邀约 / 佳节系列活动
    type: 活动剧情
    role: 重要配角
  - name: 间章·第四幕《悖理》
    type: 魔神任务
    role: 参与守护蒙德
references:
  - label: 中文原神Wiki - 罗莎莉亚
    url: https://wiki.biligame.com/ys/%E7%BD%97%E8%8E%8E%E8%8E%89%E4%BA%9A
  - label: Genshin Impact Wiki - Rosaria
    url: https://genshin-impact.fandom.com/wiki/Rosaria
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 血色童年与北风骑士的救赎

罗莎莉亚的童年没有任何牧歌与微风。她出生在一座偏远山村，尚在襁褓之中时，村落便遭一支残忍的盗贼团洗劫屠戮。盗贼首领没有杀害这名婴儿，而是将她掳走当作苦力与工具抚养长大。

在那个弱肉强食的盗贼营地里，年幼的罗莎莉亚被迫学会了潜行、偷窃、暗杀与忍受饥寒。某个寒冬，试图逃跑的罗莎莉亚被盗贼首领抓回，首领冷酷地抛给她一把匕首，命令她「想要自由，就亲手杀了我」。在生死搏杀的刹那，罗莎莉亚刺穿了这位既教会她杀戮技艺、又仿佛以畸形方式将她养大的男人的胸膛——直到对方倒下时她才隐约察觉，老盗贼其实早已放水，甘愿让自己的「孩子」亲手终结这段罪恶的羁绊。就在那个漫天风雪的夜晚，一枚冰元素[[神之眼]]悄然降临。

不久之后，西风骑士团大团长[[法尔伽]]率军彻底剿灭了这支盗贼团。看着浑身是血却眼神倔强的少女，[[法尔伽]]没有将她视作罪犯处决，而是大笑着把她带回了阳光明媚的蒙德城，并将她托付给西风教会，希望她能以修女的身份洗去过往阴霾、重新学会正常人的生活。

## 「不务正业」的教会异类

然而，浸染过黑夜与鲜血的罗莎莉亚，注定无法成为一名温顺虔诚的修女。她改短了繁琐的修女服、偷偷溜出礼拜堂去「天使的馈赠」与[[凯亚]]小酌、为了躲避唱诗班排练而藏身城墙屋顶，把认真的祈礼牧师[[芭芭拉]]急得团团转。教会中只有通达圆滑的助祭[[塔利雅]]总能默契地替她打掩护。

在许多人眼中，罗莎莉亚既冷漠又格格不入；但她之所以始终不愿融入白昼的喧嚣，正是因为她比谁都清楚——**蒙德之所以能保持如此天真无忧的自由，必须有人替大家站在黑暗里守夜。**

> [!LORE]
> 罗莎莉亚对[[阿贝多]]的神秘来历与龙脊雪山异动一直抱有极高的警惕，她同样一眼就看穿了[[迪卢克]]「暗夜英雄」的真实身份。尽管嘴上从不承认，但罗莎莉亚与迪卢克、凯亚一样，都是以各自方式在阴影中守望蒙德的「暗夜防线」。

## 冰冷外表下的温柔界限

罗莎莉亚常说「工作与生活要分清，绝不加班」，但当蒙德真正面临威胁时——无论是潜入城中的[[愚人众]]密探、盗宝团流窜犯，还是雪山与深渊渗透的诡异威胁——她总是第一个无声现身、将危险彻底抹杀于拂晓之前的人。

她从未忘记[[法尔伽]]带她走进蒙德城门那天的阳光。对于自己而言，她甘愿永远留在黑夜之中，只为让[[芭芭拉]]、[[可莉]]以及整座城里相信风神祝福的普通人，永远不必直面她曾见过的残酷世界。
`,Xk=`---
id: sara
title: 九条裟罗
subtitle: 天领奉行大将 · 忠诚刚正的天狗武人
englishName: Kujou Sara
category: characters
region: 稻妻
era: 现世
status: 现世活跃（统领天领奉行军务）
aliases:
  - 黑羽鸣镝
  - 裟罗大将
tags:
  - 稻妻
  - 天领奉行
  - 天狗
  - 眼狩令
featured: false
summary: 稻妻天领奉行大将，身负妖族「天狗」血脉，幼年坠崖获神之眼生还后被九条家收养。对雷电将军怀有近乎绝对的忠诚与敬仰，在得知养父勾结愚人众的真相后毅然大义灭亲，直面家族背叛。
quote:
  text: 以雷电将军之名，绝不容许任何玷污永恒与公义的卑劣行径。
  source: 九条裟罗 · 第二章·第三幕《千手百眼，天下人间》
infobox:
  身份: 天领奉行大将 / 九条家养女
  种族: 天狗（稻妻妖族）
  神之眼: "雷（幼年坠崖绝境中觉醒，见[[神之眼]]）"
  所属势力: 稻妻三奉行 · 天领奉行
  关键羁绊: "[[雷电影]]（崇敬对象）、九条孝行（养父）、九条镰治（义兄）、[[荒泷一斗]]、[[珊瑚宫心海]]"
  初登场: 第二章·第二幕《无念无想，泡影断灭》
quests:
  - name: 第二章·第二至三幕《无念无想，泡影断灭》《千手百眼，天下人间》
    type: 魔神任务
    role: 关键对手与转折者（揭破九条家勾结愚人众后直闯天守阁）
  - name: 眠龙之章·第一幕《兵戈梦去，春草如茵》
    type: 传说任务
    role: 重要角色（代表天领奉行与珊瑚宫心海展开和谈）
  - name: 天下人之章·第一幕《泡影照浮世》
    type: 传说任务
    role: 重要角色（见证九条家变故与雷电影巡视稻妻）
references:
  - label: 中文原神Wiki - 九条裟罗
    url: https://wiki.biligame.com/ys/%E4%B9%9D%E6%9D%A1%E8%A3%9F%E7%BD%97
  - label: Genshin Impact Wiki - Kujou Sara
    url: https://genshin-impact.fandom.com/wiki/Kujou_Sara
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 坠崖天狗与九条家养女

九条裟罗出身稻妻古老妖族「天狗」一族，生有一对漆黑羽翼。幼年时，尚在山林间栖息的她不慎失足坠落悬崖，绝望之际渴望活下去的呼喊唤来了雷元素[[神之眼]]的庇佑，得以大难不死。随后，天领奉行家主九条孝行发现了重伤的她，将其收为养女并赐名「九条裟罗」。

然而，九条孝行收养她并非出于慈爱，而是看中了天狗一族的卓绝武力与纯粹忠诚，将她当作拱卫九条家权势的利刃培养。在缺乏亲情温情、唯有严酷军纪与教条的环境中，裟罗养成了雷厉风行、不苟言笑的铁面性格，并将全部的敬仰与归属感寄托于稻妻的统治者——[[雷电影|雷电将军]]身上。

## 眼狩令的执行者与隐秘反差

作为天领奉行大将，裟罗曾是「眼狩令」最坚定也最令反抗军忌惮的执行者。她曾在御前决斗中击败[[枫原万叶]]的挚友，也曾在决斗中堂堂正正赢下[[荒泷一斗]]并收缴其神之眼，还在九条阵屋统率幕府大军与[[珊瑚宫心海]]、[[五郎]]率领的海祇岛反抗军对峙。

尽管在战场上冷峻严苛，私底下的裟罗却有着一丝不苟甚至颇具反差萌的一面：她极度崇拜雷电将军，不仅在容彩祭中为了抢购限量版「御建鸣神主尊大御所大人像」而绞尽脑汁、每日精心擦拭供奉，还因个人习惯对数字「五」有着奇特的执着。

## 戳破背叛与重塑武人之道

裟罗人生中最大的冲击发生在魔神任务《千手百眼，天下人间》。当[[旅行者]]与[[八重神子]]将[[早柚]]窃取的密信呈现在她面前时，她震惊地发现：自己视若严父的九条孝行竟暗中勾结[[愚人众]]，伪造战报蒙蔽雷电将军，甚至纵容愚人众向反抗军兜售邪眼以谋私利。

在家族养育之恩与对将军及稻妻公义的赤诚之间，裟罗毫不犹豫地选择了后者。她怒闯九条府邸质问养父，继而单枪匹马杀入天守阁，企图向将军揭露「女士」的阴谋。虽不敌愚人众执行官而被击昏在地，但她的决绝撕开了欺瞒的铁幕。

眼狩令废除、九条孝行获罪后，裟罗并未沉溺于背叛的伤痛，而是协助义兄九条镰治承担起整顿天领奉行的重任，并在《兵戈梦去，春草如茵》中与[[珊瑚宫心海]]展开和平谈判，以更宽广而清醒的目光守护着崭新的稻妻。
`,$k=`---
id: sayu
title: 早柚
subtitle: 社奉行「终末番」小忍者 · 终日渴望长高的貉忍
englishName: Sayu
category: characters
region: 稻妻
era: 现世
status: 现世活跃（隶属于社奉行终末番）
aliases:
  - 忍里之貉
  - 「貉」
tags:
  - 稻妻
  - 社奉行
  - 终末番
  - 忍者
featured: false
summary: 隶属于稻妻社奉行秘密组织「终末番」的娇小忍者，执念于通过睡觉长高，擅长一切用于逃跑与躲避工作的隐匿忍术。看似贪睡懒散，实则在关键时刻极为可靠，并背负着对离去师父的思念与传承。
quote:
  text: 呼啊……好困，趁巫女姐姐还没找到这里，先再睡一会儿长高吧。
  source: 早柚 · 角色语音
infobox:
  身份: 社奉行「终末番」所属忍者
  所属势力: 社奉行 · 终末番（直属[[神里绫人]]）
  流派: 呜呼流忍术
  神之眼: "风（危急关头逃生并立誓活下去时觉醒，见[[神之眼]]）"
  关键羁绊: "[[神里绫人]]、[[神里绫华]]、[[托马]]、鹿野奈奈（巫女姐姐）、呜呼流师父"
  初登场: 第二章·第三幕《千手百眼，天下人间》
quests:
  - name: 第二章·第三幕《千手百眼，天下人间》
    type: 魔神任务
    role: 关键协助者（潜入天领奉行府窃取九条家密信）
  - name: 早柚邀约事件·第一幕《呜呼流·生长之术》
    type: 邀约事件
    role: 主角（探索长高秘方与终末番日常）
references:
  - label: 中文原神Wiki - 早柚
    url: https://wiki.biligame.com/ys/%E6%97%A9%E6%9F%9A
  - label: Genshin Impact Wiki - Sayu
    url: https://genshin-impact.fandom.com/wiki/Sayu
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 呜呼流传承与「长高」的执念

早柚是隶属于社奉行秘密情报与暗杀组织「终末番」的忍者，身着标志性的貉（狸猫）兜帽连体衣——尽管旁人常将她误认为狸猫，但她总是认真纠正自己装扮的是「貉」。

自幼跟随「呜呼流」忍术师父长大的早柚，所修习的并非正面搏杀之术，而是登峰造极的隐匿、伪装与逃遁技巧。然而，同龄人个个拔高蹿个，唯独早柚的身高停滞不前。对此深感焦虑的她坚信「唯有充足的睡眠才能把营养都用来长高」，由此将全部忍术天赋用在了躲避工作、在树梢和屋檐寻觅午睡宝地上，令负责看管她的巫女鹿野奈奈头疼不已。

## 师父的离去与风之神之眼

在早柚贪睡怕麻烦的外表下，藏着一段安静而略带孤单的成长史。她的「呜呼流」师父曾如同亲人般照料并教导她，赋予她名为「貉」的代号，却在早柚尚未完全长大时悄然离开，只留下她独自留在终末番中继续前行。

早柚的风元素[[神之眼]]正是在一次凶险任务中获得的。当时势单力薄的她被强敌逼入绝境，凭借着绝不轻易倒下的求生本能与对师父教诲的铭记，她在逃生瞬间得到神明垂青。这份力量让她即便身形娇小，也能举重若轻地挥舞沉重大剑、化作疾风脱身。

## 潜行暗影中的关键奇兵

尽管总把「偷懒」挂在嘴边，但只要接到[[神里绫人]]或[[神里绫华]]托付的正经任务，早柚便会展现出终末番精锐忍者的惊人素养。

在魔神任务《千手百眼，天下人间》中，为了揭穿天领奉行家主九条孝行暗通[[愚人众]]、欺瞒[[雷电影|雷电将军]]的真相，早柚在[[宵宫]]以烟花制造骚动的掩护下，孤身潜入戒备森严的天领奉行府，神不知鬼不觉地盗出了九条孝行的机密往来信件与家主印鉴。这份证物最终被交予[[九条裟罗]]，彻底动摇了眼狩令的幕后铁幕，为稻妻迎来转机立下汗马功劳。
`,Wk=`---
id: sethos
title: 赛索斯
subtitle: 「缄默之殿」年轻继承人 · 连接沙漠古族与教令院的桥梁
englishName: Sethos
category: characters
region: 须弥
era: 现世
status: 现世活跃（往返于沙漠缄默之殿与须弥城之间）
aliases:
  - 衡明知度
tags:
  - 须弥
  - 沙漠
  - 缄默之殿
  - 赫曼努比斯
featured: false
summary: 须弥沙漠隐秘组织「缄默之殿」的年轻继承人，性格阳光机敏、待人真诚。曾作为容器承载古沙漠祭司赫曼努比斯的另一半神灵之力，在与赛诺展开宿命决斗后坦然交付神力、以己身觉醒神之眼，并致力于打破缄默之殿百年封闭、成为连接沙漠与教令院的新桥梁。
quote:
  text: 过去属于赫曼努比斯和先辈们，而未来，该由我们自己走出来看看。
  source: 赛索斯 · 金狼之章·第二幕《守诺者》
infobox:
  身份: 「缄默之殿」继承人 / 沙漠与教令院联络者
  所属势力: 须弥沙漠 · 缄默之殿
  历史渊源: "古[[赤王与花神|赤王]]时代大祭司「赫曼努比斯」追随者后裔"
  神之眼: "雷（交付神灵之力后，以纯粹凡人意志觉醒，见[[神之眼]]）"
  关键羁绊: "[[赛诺]]（宿命对手与挚友）、巴姆恩（祖父兼缄默之殿长老）、[[提纳里]]、[[旅行者]]、[[流浪者]]"
  初登场: 金狼之章·第二幕《守诺者》
quests:
  - name: 金狼之章·第二幕《守诺者》
    type: 传说任务
    role: 核心对手与转折者（与赛诺展开赫曼努比斯神力决斗，促成缄默之殿重归须弥）
  - name: 彩糖与蔷薇的幻色颂（花神诞祭）
    type: 限时活动
    role: 重要参与者（与须弥众人共庆纳西妲诞辰，展现融入雨林生活后的活力）
references:
  - label: 中文原神Wiki - 赛索斯
    url: https://wiki.biligame.com/ys/%E8%B5%9B%E7%B4%A2%E6%96%AF
  - label: Genshin Impact Wiki - Sethos
    url: https://genshin-impact.fandom.com/wiki/Sethos
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「缄默之殿」的秘传继承人

在须弥大赤沙海不为人知的深处，隐匿着一个延续自古[[赤王与花神|赤王]]时代的神秘组织——**「缄默之殿」**。它的先民原是智慧与裁决大祭司「赫曼努比斯」的忠实追随者，千百年来守护着大量足以动摇学术界的远古沙漠典籍与秘术。由于历史上与须弥教令院爆发理念冲突，缄默之殿选择彻底封闭山门，隐世隔绝数百年。

赛索斯正是缄默之殿现任长老巴姆恩的孙子兼组织继承人。与长辈们固守陈规、对外界充满戒备的沉郁气质不同，赛索斯生性开朗豁达、能言善辩，对雨林的繁华市井与新鲜事物怀有强烈的好奇心。然而，作为被寄予厚望的继承人，他自幼被注入了赫曼努比斯的另一半神灵之力，肩负着「夺回完整神力、令缄默之殿重现昔日荣光」的沉重使命。

## 赫曼努比斯的宿命决斗

在[[赛诺]]传说任务第二幕《守诺者》中，赛索斯奉祖父巴姆恩之命悄然步入须弥城，以神秘客的身份接近体内寄宿着另一半赫曼努比斯神力的大风纪官[[赛诺]]。面对同样承载着古祭司传承的宿命对手，赛索斯并未采取阴谋暗算，而是以光明磊落的姿态引导赛诺与[[旅行者]]步入尘封已久的缄默之殿。

在与赛诺及雨林众人的交锋与相处中，赛索斯逐渐看清了事实：百年的闭关锁国只会让缄默之殿在怨恨与守旧中慢慢枯萎，唯有开放与交流才能让古老智慧重焕生机。在古老的仪轨决斗中，赛索斯倾尽全力与赛诺展开了一场酣畅淋漓的对决，最终虽惜败于赛诺更为坚定的裁决意志，却彻底折服于对方的品格与担当。

决斗落幕后，赛索斯毫不犹豫地将体内承载的另一半赫曼努比斯神力完整托付给赛诺，令先祖之灵得以圆满归一。就在失去古老神灵庇佑、回归纯粹凡人之躯的瞬间，他向往自由与未来的坦荡心愿却引来了雷元素[[神之眼]]的注视——这一次，力量不再源自血脉与宿命，而是真正属于「赛索斯」自己。

## 连接沙海与雨林的年轻使者

随着缄默之殿在[[赛诺]]、[[纳西妲]]与巴姆恩的默契下重新打开尘封百年的大门，赛索斯顺理成章地成为了沟通沙漠隐世古族与须弥教令院的最佳桥梁。如今的他常常穿梭于大赤沙海与须弥城大巴扎之间，既向教令院共享珍贵的古代文献、又带着满腔热忱结交新朋友（甚至能和脾气孤僻的[[流浪者]]聊上几句、和[[赛诺]]切磋七圣召唤）。

卸下沉重宿命的赛索斯，正以轻快而坚定的步伐，把「缄默」了数百年的沙漠回响，带入更加宽广明亮的新时代。
`,Zk=`---
id: shenhe
title: 申鹤
subtitle: 孤辰茕怀的红尘游仙 · 留云借风真君弟子
englishName: Shenhe
category: characters
region: 璃月
era: 现世
status: 随留云借风真君修行，逐步重返璃月港人间生活
aliases:
  - 仙家弟子
  - 白发仙姑（坊间误称）
  - 小姨（重云称呼）
tags:
  - 璃月
  - 仙家弟子
  - 孤辰劫煞
  - 驱邪世家
  - 神女劈观
summary: 出身驱邪世家的凡人少女，因身怀「孤辰劫煞」命格，幼年险被疯魔的父亲献祭给魔神残渣，幸得留云借风真君闲云所救并收为弟子。以红绳压制暴戾杀意的她曾与红尘彻底隔绝，如今在旅行者与同门的陪伴下，重新学习成为「人」的温暖。
quote:
  text: 师父说红绳能锁住我的戾气，也锁住了我的情感……但在你身边，我似乎不需要红绳，也能感到安心。
  source: 申鹤 · 魔神任务《风起鹤归》
infobox:
  身份: 留云借风真君（闲云）弟子 / 驱邪世家旁支出身
  命格特征: 天生「孤辰劫煞」之命（以仙家红绳束魂压制）
  神之眼: 冰（幼年在山洞直面魔神残渣时获赐，见[[神之眼]]）
  关键羁绊: "[[闲云]]（师父）、[[甘雨]]（师姐）、[[重云]]（外甥）、[[云堇]]（戏曲传颂者）、[[旅行者]]"
  初登场: 间章·第一幕《风起鹤归》
quests:
  - name: 间章·第一幕《风起鹤归》
    type: 魔神任务
    role: 核心主角（协助重建群玉阁、冻结海啸击退海魔跋掣，往事化作名戏《神女劈观》）
  - name: 闲鹤之章·第一幕《千里月明》
    type: 传说任务
    role: 重要角色（在万民堂打工体验人间日常，与师父闲云、师姐甘雨团聚）
references:
  - label: 中文原神Wiki - 申鹤
    url: https://wiki.biligame.com/ys/申鹤
  - label: Genshin Impact Wiki - Shenhe
    url: https://genshin-impact.fandom.com/wiki/Shenhe
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 孤辰劫煞与残酷的童年祭坛

申鹤并非仙人，而是土生土长的璃月凡人，出身于一个偏远村落的驱邪方士旁支（与[[重云]]家族同宗）。她天生背负极其罕见的凶煞命格——「孤辰劫煞」，被方士们视作克亲克友、易生暴戾杀心的不祥之兆。

在申鹤年幼丧母后，痛失爱妻而陷入疯魔的父亲竟听信邪术，企图以亲生女儿的性命献祭给山洞中潜伏的「黑灾」魔神残渣，以此换取亡妻复生。绝望的幼童被独自丢入暗无天日的洞穴，面对凶恶魔物非但没有屈服，反而凭着不屈的求生意志唤醒了冰元素[[神之眼]]，持匕首与魔神残渣僵持了整整几天几夜。直到循着异动赶来的[[闲云|留云借风真君]]斩杀魔物，才将濒死的申鹤抱回奥藏山收为弟子。

## 红绳束魂与绝云间苦修

为了平息申鹤命格中蠢蠢欲动的毁灭冲动，留云借风真君以仙家秘法为她系上「红绳」，将她的杀意连同喜怒哀乐一并封印压制。漫长的山中岁月里，申鹤以仙草山露为食，断绝尘缘，逐渐淡忘了人情世故，以至于许多偶遇她的路人都误以为她是不食人间烟火的白发仙姑。

这种绝对的冷静与疏离，让她一旦面对恶意挑衅时便会本能地倾向「彻底抹除威胁」的极端解法——直到她在《风起鹤归》中邂逅了[[旅行者]]，并与之同行寻觅重建群玉阁的仙家材料，她冰封多年的心湖才泛起涟漪。

## 冻结沧海与《神女劈观》

当漩涡之魔神奥赛尔之妻「跋掣」掀起滔天巨浪袭向璃月港与新建成的群玉阁时，申鹤毅然挡在众凡人身前，孤身挥出极寒仙法将百丈海啸彻底冻结成晶莹冰壁，随后与[[旅行者]]并肩潜入深海击退海魔。那一刻，昔日被世人视作「灾星」的孤女，用自己的双手守护了整座璃月港。

目睹这一切的云翰社当家名角[[云堇]]深受触动，将申鹤的真实经历与流传多年的民间旧戏融合，创作出传唱千家万户的新编名剧《神女劈观》，在戏文尾声为孤独的「神女」写下了「归来尘世、不再孤单」的温柔结局。如今的申鹤听从师父[[闲云]]的建议下山历练，在[[香菱]]的万民堂帮工、与外甥[[重云]]相认，一步步找回了生而为人的温度。

> [!LORE]
> 申鹤与[[重云]]的「孤辰劫煞」与「纯阳之体」构成了璃月方士设定中的阴阳双极；而她以凡人之躯习得顶级仙法、孤身冻海的壮举，也印证了留云借风真君常挂在嘴边的那句骄傲评价——凡人若具仙缘与心志，同样可比肩仙神。
`,Jk=`---
id: sigewinne
title: 希格雯
subtitle: 龙女妙变 · 梅洛彼得堡的护士长
englishName: Sigewinne
category: characters
region: 枫丹
era: 四百年前至今
status: 活跃（梅洛彼得堡医务室护士长）
aliases:
  - 龙女妙变
  - 希格雯护士长
tags:
  - 枫丹
  - 美露莘
  - 梅洛彼得堡
  - 医者仁心
featured: false
summary: 梅洛彼得堡医务室的护士长，也是所有美露莘中唯一拥有接近人类少女外貌的特殊存在。四百年前，她为了拯救重病的人类挚友，不惜违背枫丹律法饮下神秘魔药化为人形，甘愿接受流放并立下守护人类生命的温柔誓言。
quote:
  text: 无论犯过什么错，只要走进了医务室，就都是需要好好照顾的病人哦。
  source: 希格雯 · 角色语录
infobox:
  身份: 梅洛彼得堡医务室护士长
  种族: 美露莘（因特殊魔药拥有人类外貌）
  归属: 梅洛彼得堡
  神之眼: "水（见[[神之眼]]）"
  关键羁绊: "[[莱欧斯利]]、[[那维莱特]]、女巫导师、[[旅行者]]"
  初登场: 第四章·第三幕《向深水中的晨星》
quests:
  - name: 第四章·第三、四幕《向深水中的晨星》《谕示胎动的终焉之刻》
    type: 魔神任务
    role: 关键角色（医务室照料与协助调查）
  - name: 海精之章·第一幕《谎言的温度》
    type: 传说任务
    role: 主角（揭开人类外貌之谜与四百年前的往事）
references:
  - label: 中文原神Wiki - 希格雯
    url: https://wiki.biligame.com/ys/希格雯
  - label: Genshin Impact Wiki - Sigewinne
    url: https://genshin-impact.fandom.com/wiki/Sigewinne
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 四百年前的禁药与温柔誓言

与其他诞生于厄里那斯体内的美露莘不同，希格雯拥有几乎与人类幼童无异的五官与双手，唯独保留了一对可爱的触角与尾巴。这一异于同族的奇特样貌，背后隐藏着一段跨越四百年的动人往事。

在美露莘刚刚接触人类社会、尚未完全消除隔阂的年代，年幼的希格雯结识了一名身患绝症的人类少女，并与之成为挚友。当时的她跟随着一位神秘的「女巫」学习魔药学，却在挚友命悬一线时得知：常规药物无力回天，唯有能将非人转化为人形的禁忌「变形魔药」配合特殊治疗方有一线生机——而为了不惊吓排斥异族的人类家庭、亲自照料病床上的朋友，希格雯毅然饮下了魔药，从此化作了人类少女的模样。

尽管救回了挚友的性命，但私自使用违禁魔药触犯了枫丹律法。在[[那维莱特]]的公正裁决下，希格雯主动接受惩戒，自愿前往海底的梅洛彼得堡服刑，并在刑满后依然选择留在这里，成为守护流放者健康的医务室护士长。

## 梅洛彼得堡最受敬重的「小大人」

在鱼龙混杂的梅洛彼得堡，几乎没人敢对身材娇小的希格雯不敬。她不仅医术高明、细致温柔，更拥有连公爵[[莱欧斯利]]都颇为依赖的洞察力与镇定气场——哪怕面对穷凶极恶的重犯，她也能举着装满镇静药剂的特制枪微笑着维持医务室的绝对秩序。

不过，美露莘与人类截然不同的审美与味觉也在希格雯身上留有可爱痕迹：她热衷于调配富含营养却颜色怪异、口感令人类敬而远之的「特制奶昔」，唯有[[莱欧斯利]]能面不改色地喝完。

## 跨越百年的美貌与善意

在传说任务《谎言的温度》中，希格雯协助[[旅行者]]揭露了一起利用劣质魔药换取容貌、实则暗藏复仇阴谋的案件。当往昔的秘密再次被触及，希格雯以四百年岁月积淀的通透心境化解了恩怨——她深知美丽绝不取决于皮囊，而在于那颗愿意为所爱之人付出一切的赤诚之心。

> [!LORE]
> [[那维莱特]]对希格雯怀有如长辈般的深切关怀。尽管希格雯以人类外貌生活了数百年，但在她心中，自己永远是厄里那斯的孩子、所有美露莘姐妹的家人，也是连接美露莘与人类世界的温暖桥梁。
`,Fk=`---
id: skirk
title: 丝柯克
subtitle: 虚渊暗星 · 极恶骑之徒与星外剑客
englishName: Skirk
category: characters
region: 提瓦特全域
era: 跨越星海至现世
status: 活跃（游走于深渊与尘世边界）
aliases:
  - 虚渊暗星
  - 极渊剑客
  - 公子之师
tags:
  - 深渊
  - 坎瑞亚五罪人
  - 降临者
  - 神之心
  - 世界之外
featured: true
summary: 来自提瓦特世界之外的孤高剑客，坎瑞亚五罪人之一「极恶骑」苏尔特洛奇的弟子，亦是愚人众执行官「公子」达达利亚的授业恩师。她常年隐居于深渊最深处磨砺超越尘世的「七变蛇」剑道，在枫丹大审判尾声单手收服吞星之鲸，并首次向那维莱特与旅行者揭晓了神之心实为「第三降临者遗骨」的惊天秘辛。
quote:
  text: 所谓「神之心」，不过是第三降临者的遗骨罢了。
  source: 丝柯克 · 第四章·第五幕《罪人舞步旋》
infobox:
  身份: 极渊剑客 / 「极恶骑」弟子 / [[达达利亚]]之师
  出身: 提瓦特世界之外的星海故土
  师承: "「极恶骑」苏尔特洛奇（[[坎瑞亚五罪人]]之一）"
  力量体系: 极渊「七变蛇」武艺（非提瓦特常规神之眼体系，以深渊力量模拟元素）
  核心启示: 揭晓[[神之心]]为第三[[降临者]]遗骨、吞星之鲸乃师父宠物
  关键羁绊: 苏尔特洛奇（师父）、[[达达利亚]]（徒弟）、[[那维莱特]]、[[旅行者]]
  初登场: 第四章·第五幕《罪人舞步旋》
quests:
  - name: 第四章·第五幕《罪人舞步旋》
    type: 魔神任务
    role: 关键登场（单手收束吞星之鲸并揭晓第三降临者与五罪人线索）
  - name: 磷星之章·第一幕《星与夜的低语》
    type: 传说任务
    role: 核心主角（揭示星外故乡覆灭往事、与苏尔特洛奇的残酷师徒渊源）
references:
  - label: 中文原神Wiki - 丝柯克
    url: https://wiki.biligame.com/ys/丝柯克
  - label: Genshin Impact Wiki - Skirk
    url: https://genshin-impact.fandom.com/wiki/Skirk
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 星外孤女与「极恶骑」的残酷试炼

丝柯克并非诞生于提瓦特大陆的生灵。在遥远的过去，她原本生活在提瓦特之外的另一颗星辰之上，她的族人拥有适应与驾驭深渊力量的罕见天赋，却也因此招致了来自星海的毁灭性屠戮。在家园燃尽、父母双亡的绝望废墟中，唯一幸存的幼女丝柯克被横渡宇宙寻求强敌的[[坎瑞亚五罪人]]之一——**「极恶骑」苏尔特洛奇**带走。

苏尔特洛奇的教导冰冷而残酷：他几乎斩断了丝柯克作为常人的柔软情感，在无数次濒临死亡的试炼中令她重塑残缺的四肢，逼迫她以深渊之力淬炼出超越凡俗法则的「七变蛇」剑道。自此，丝柯克长期隐居于深渊的最深处，与黑暗为伴，在日复一日的苦修中追逐着那道高不可攀的师父背影，并等待着有朝一日足以与苏尔特洛奇正面一战的时刻。

## 枫丹降临与第三降临者秘辛

在魔神任务[[罪人舞步旋]]的终局，当[[那维莱特]]与[[旅行者]]在[[原始胎海]]深处险胜吞星之鲸后，丝柯克如撕裂维度的幽影般悄然现身。她轻描淡写地单手将庞大狂暴的吞星之鲸压缩为一颗漆黑光球——并淡然告知众人，这头险些吞噬整个枫丹的星外灾兽，不过是她师父苏尔特洛奇放养的「宠物」而已。

同时，她将精疲力竭的徒弟[[达达利亚]]随手抛入空间裂隙送回外界，并在与[[那维莱特]]、[[旅行者]]的短暂交谈中，投下了震动整个提瓦特世界观的重磅真相：
- 维系[[尘世七执政]]秩序的七枚**[[神之心]]**，其真实本质竟是**第三[[降临者]]的遗骨**；
- 因为蕴含着降临者遗留的「灾厄」与命运枷锁，丝柯克直言建议水龙王尽早脱手，勿将其留在身边；
- 她亦首次从正面提及了「极恶骑」苏尔特洛奇、「黄金」莱茵多特、「预言家」维瑟弗尼尔等超越尘世的禁忌存在。

## 与达达利亚的师徒之缘

当年十四岁的阿贾克斯意外坠入深渊时，丝柯克在少年身上敏锐地察觉到了吞星之鲸残留的印记，因而破例在三个月内倾囊传授其基础深渊武艺与魔王武装。她平日极少认可他人，但当得知[[旅行者]]与[[那维莱特]]在没有借助外界世界之外力量的前提下击败了吞星之鲸时，亦破例给予了平等对话的尊重。

> [!LORE]
> 在传说任务《星与夜的低语》中，丝柯克直面了深埋心底的过往伤痕与苏尔特洛奇留下的心魔。她不再只是师父冷酷意志的延伸，而是决定以自己的双脚踏出深渊，用属于「丝柯克」本人的剑道去寻找星海与生命的答案。
`,Pk=`---
id: sucrose
title: 砂糖
subtitle: 骑士团炼金术士 · 追寻生物炼金与「仙境」的腼腆学者
englishName: Sucrose
category: characters
region: 蒙德
era: 现世
status: 活跃（西风骑士团首席炼金术士助手）
aliases:
  - 无害甜度
  - 生物炼金学者
tags:
  - 蒙德
  - 西风骑士团
  - 炼金术
  - 生物炼金
summary: 首席炼金术士[[阿贝多]]的得力助手，专注于「生物炼金」领域的年轻天才。平日里害羞内向、不善交际，一旦谈起实验与奇特动植物便会焕发出惊人的专注力。她钻研生物炼金的初心，源自童年时与两位失散挚友共同许下的「建造仙境」之约。
quote:
  text: 如果能用生物炼金创造出充满奇花异草的仙境……大家一定会重新聚在一起吧。
  source: 砂糖 · 角色故事与风花节对话
infobox:
  身份: 西风骑士团炼金术士 / [[阿贝多]]的助手
  所属势力: 西风骑士团
  神之眼: "风（见[[神之眼]]）"
  研究方向: 生物炼金（植物改良、生态培育、特异生物样本研究）
  关键羁绊: "[[阿贝多]]、[[蒂玛乌斯]]、柯莱、童年挚友"
  初登场: 白垩之章·第一幕《旅行者观察报告》
quests:
  - name: 白垩之章·第一幕《旅行者观察报告》
    type: 传说任务
    role: 主要配角
  - name: 风花的呼吸
    type: 活动剧情
    role: 核心角色（与柯莱结缘、探寻风花预言）
  - name: 皑尘与雪影 / 炼金药剂活动
    type: 活动剧情
    role: 重要角色
references:
  - label: 中文原神Wiki - 砂糖
    url: https://wiki.biligame.com/ys/%E7%A0%82%E7%B3%96
  - label: Genshin Impact Wiki - Sucrose
    url: https://genshin-impact.fandom.com/wiki/Sucrose
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 童年约定与「仙境」的初心

砂糖有着一对毛茸茸的兽耳，却因天生腼腆与社恐，总是习惯戴着厚厚的眼镜、尽量避开人群视线。然而在她严谨甚至略显古怪的实验笔记背后，藏着一段无比温柔的童年往事。

小时候，砂糖曾有两位形影不离的挚友。三个孩子听过一个关于远方「仙境」的童话——那里开满永不枯萎的奇花，飞舞着不可思议的生灵。然而命运很快将三人拆散：一位好友随冒险家父母远行后杳无音讯，另一位好友则因家道中落与父病缠身而渐渐疏远。

不愿接受美好回忆就此消散的砂糖，在得知「炼金术能够创造奇迹」后，便一头扎进了生物炼金的世界。她天真而又执着地相信：**只要自己能亲手培育出童话里那样的「仙境」，失散多年的伙伴们总有一天会被奇迹吸引，重新回到彼此身边。**

## 生物炼金的奇思与阿贝多的赏识

与导师[[阿贝多]]深邃神秘的「黑土炼金术」不同，砂糖更热衷于在现有生命的基础上进行微观改良与形态演化。她的实验成果既令人称奇又充满奇思妙想：能够结出巨型甜蜜果实的改良甜甜花、拥有特殊风味与药用价值的日落果、以及各种稀奇古怪的生物骨骼标本收藏（她甚至一度好奇地偷偷观察[[迪奥娜]]，想研究两人兽耳之间是否存在血统相似性）。

[[阿贝多]]对这位助手的才华极为欣赏。虽然砂糖常常因为过度拘谨而在面对导师时手足无措，甚至因研究方案被点破而紧张不已，但阿贝多始终尊重她独立的研究路径，并在龙脊雪山与蒙德城多次将重要科研事务放心托付于她。

> [!LORE]
> 砂糖的[[神之眼]]诞生于一场连续失败的炼金实验。在试图用锅灶煮沸奇异蒲公英籽提取活性精华时，锅中突发剧烈反应、浓烟滚滚，而在焦黑的残留物中央，一枚闪烁着风元素微光的[[神之眼]]静静浮现——哪怕面对失败与狼狈，她第一反应仍是兴奋地掏出笔记本记录实验数据。

## 风花节的成长与跨国友谊

在蒙德风花节活动《风花的呼吸》中，砂糖迎来了性格上的重要成长。她结识了从须弥远道而来、同样内向敏感的女孩柯莱，并与[[阿贝多]]、赛诺、提纳里等人一同追寻「无忧之花」的[[魔女会]]预言。

通过倾听柯莱的烦恼并勇敢迈出表达自我的第一步，砂糖逐渐意识到：真正的「仙境」或许并不只是实验台上的奇花异草，更是与志同道合的朋友们分享欢笑、彼此治愈的温暖当下。
`,n_=`---
id: tartaglia
title: 达达利亚
subtitle: 「公子」 · 愚人众第十一席执行官与极渊武者
englishName: Tartaglia
category: characters
region: 至冬
era: 现世
status: 活跃（愚人众执行官第十一席）
aliases:
  - 公子
  - 阿贾克斯（本名）
  - 达达利亚
tags:
  - 至冬
  - 愚人众
  - 愚人众执行官
  - 深渊
  - 丝柯克
  - 罪人舞步旋
featured: true
summary: 愚人众执行官末席（第十一席），代号「公子」，本名阿贾克斯，出身至冬海滨村落「海屑镇」。少年时意外坠入深渊，在极渊剑客丝柯克门下历练数月并习得禁忌的「魔王武装」，也在深渊最深处意外唤醒了吞星之鲸。他好战狂热、视强敌为毕生追求，却同时是一位极其疼爱弟妹、守护家人童真的温柔兄长。
quote:
  text: 既然踏上了变强的道路，就绝不会停下脚步——来吧，让我见识一下你的全力！
  source: 达达利亚 · 黄金屋决战语录
infobox:
  身份: "[[愚人众]]执行官第十一席「公子」"
  本名: 阿贾克斯（Ajax）
  出身: 至冬·海屑镇
  神之眼: "水（同时拥有雷元素「邪眼」与深渊武艺「魔王武装」，见[[神之眼]]）"
  师承: "[[丝柯克]]（极渊剑客）"
  关键羁绊: "[[丝柯克]]、托克（弟弟）、冬妮娅（妹妹）、安东（弟弟）、[[旅行者]]、[[钟离]]、[[那维莱特]]"
  初登场: 第一章·第一幕《浮世浮生千岩间》
quests:
  - name: 第一章·第一至三幕（至《迫近的客星》）
    type: 魔神任务
    role: 核心反派与劲敌（黄金屋决战、释放漩涡之魔神奥赛尔）
  - name: 鲸天之章·第一幕《独眼小宝总动员》
    type: 传说任务
    role: 核心主角（竭力守护弟弟托克的童话梦）
  - name: 第四章·第一至五幕（至《罪人舞步旋》）
    type: 魔神任务
    role: 关键角色（莫名受审入狱、于原始胎海死战吞星之鲸）
references:
  - label: 中文原神Wiki - 达达利亚
    url: https://wiki.biligame.com/ys/达达利亚
  - label: Genshin Impact Wiki - Tartaglia
    url: https://genshin-impact.fandom.com/wiki/Tartaglia
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 坠入深渊的少年「阿贾克斯」

达达利亚本名**阿贾克斯**，取自至冬古老传说中那位纵横四海的英雄之名，出生在至冬冰原海滨一座平凡的渔村「海屑镇」。十四岁那年，向往冒险却尚且怯懦的他离家出走，在雪原躲避野兽时不慎跌入一道幽暗裂隙，坠入了不属于尘世的**深渊**。

在时间流速异于外界的深渊里，少年度过了翻天覆地的三个月（外界仅过去三天）。他在那里偶遇了来自世界之外的神秘女剑客[[丝柯克]]，在其严苛指点下习得了凌厉致命的深渊武艺与「**魔王武装**」；更在漆黑深渊的无尽暗流之中，一眼惊鸿般唤醒了沉睡其中的星外巨兽——**吞星之鲸**。

重返海屑镇后的阿贾克斯脱胎换骨，眼中燃起了永不熄灭的争斗欲火。家人见他性情大变、四处惹是生非，只得将他送入[[愚人众]]军营管教，未曾想他凭借惊人的战力一路扶摇直上，年纪轻轻便被冰之女皇钦点为最年轻的执行官——第十一席「公子」。

## 璃月博弈与最温柔的兄长

与惯于暗中玩弄阴谋的同僚不同，达达利亚厌恶虚伪的权谋，崇尚堂堂正正的强者对决。在璃月主线《迫近的客星》中，奉命夺取岩之[[神之心]]的他与[[旅行者]]在黄金屋爆发惊天一战，并释放远古魔神奥赛尔以逼出岩神——直到事后才发觉自己不过是[[钟离]]与「女士」契约博弈中的一枚棋子。尽管如此，他并未怀恨在心，反而将[[旅行者]]视作毕生最珍贵的挚友与宿敌。

在传说任务《独眼小宝总动员》中，他展露出截然不同的温情一面：为了不让远道而来的小弟**托克**幻灭，达达利亚不惜自称是「提瓦特最好的玩具销售员」，甚至在旧伤未愈的情况下强行开启魔王武装、在十秒内独自清剿整座遗迹的独眼小宝，只为守住弟弟眼中哥哥那如童话般纯真的形象。

## 枫丹胎海的血战与命运回响

在枫丹主线[[罪人舞步旋]]期间，达达利亚体内的吞星之鲸印记突然产生异动，不仅令他的水元素[[神之眼]]一度失灵，更导致他在欧庇克莱歌剧院被「谕示裁定枢机」莫名判处有罪、关押入梅洛彼得堡。

顺着冥冥中的召唤越狱并潜入深海后，达达利亚竟于[[原始胎海]]之中直面了当年在深渊唤醒的宿命巨兽——**吞星之鲸**。凭借纯粹的武人斗志与魔王武装，他在缺乏神之眼的情况下孤身与这头足以毁灭一国的星外巨兽死战长达数周，强行拖延了巨兽破封而出的时间，为[[那维莱特]]与[[旅行者]]最终拯救枫丹赢得了无可替代的宝贵战机。

> [!LORE]
> [[丝柯克]]之所以在深渊中收下年少的阿贾克斯为徒，正是因为她从少年身上看到了吞星之鲸留下的印记。如今重伤静养于至冬的达达利亚，体内的深渊之力与战斗本能正愈发深沉，必将在未来至冬与天理的终极战场上掀起新的惊涛骇浪。
`,e_=`---
id: thoma
title: 托马
subtitle: 社奉行神里家家政官 · 稻妻热心「地头蛇」
englishName: Thoma
category: characters
region: 稻妻
era: 现世
status: 现世活跃（任职于社奉行神里家）
aliases:
  - 渡来介者
  - 地头蛇
tags:
  - 稻妻
  - 蒙德
  - 社奉行
  - 眼狩令
featured: false
summary: 出身蒙德、拥有蒙德与稻妻双血统的青年，现任社奉行神里家首席家政官。十年前漂洋过海寻父落难后受神里家收留，遂以赤诚忠义侍奉绫人与绫华兄妹，亦曾险些成为眼狩令第一百颗被狩神之眼。
quote:
  text: 无论走到哪里，只要把身边的人照顾好，就能找到属于自己的归处。
  source: 托马 · 角色故事
infobox:
  身份: 社奉行神里家家政官
  出身: 蒙德（父为稻妻人，母为蒙德人）
  神之眼: "火（誓言守护神里家兄妹时觉醒，见[[神之眼]]）"
  所属势力: 稻妻三奉行 · 社奉行
  关键羁绊: "[[神里绫人]]、[[神里绫华]]、[[旅行者]]、太郎丸"
  初登场: 第二章·第一幕《不动鸣神，恒常乐土》
quests:
  - name: 第二章·第一幕《不动鸣神，恒常乐土》
    type: 魔神任务
    role: 引路人（协助旅行者离开离岛、引荐神里绫华）
  - name: 第二章·第二幕《无念无想，泡影断灭》
    type: 魔神任务
    role: 关键转折人物（狩眼仪式第一百颗神之眼目标，引发旅行者与将军正面交锋）
  - name: 托马邀约事件·第一幕《家政官的日常工作》
    type: 邀约事件
    role: 主角（展现其守护神里家与思念故乡的一面）
references:
  - label: 中文原神Wiki - 托马
    url: https://wiki.biligame.com/ys/%E6%89%98%E9%A9%AC
  - label: Genshin Impact Wiki - Thoma
    url: https://genshin-impact.fandom.com/wiki/Thoma
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 跨越雷暴的蒙德异乡人

托马出生于自由的蒙德，母亲是蒙德人，父亲则是旅居蒙德的稻妻人。父亲返回稻妻后，年少的托马带着一瓶蒙德蒲公英酒，独自乘船跨越雷暴海域前往稻妻寻父，却在途中遭遇海难，被海浪冲上稻妻海岸，随身酒瓶也碎裂于礁石之间。

流落异乡、举目无亲的托马最终被社奉行神里家收留。尽管未能寻得父亲踪迹，他却在这座稻妻名门中重新感受到了家的温暖。后来神里家遭遇政治危机、父母双亡之际，年轻的家主[[神里绫人]]曾劝他趁早抽身、避免受牵连，但托马坚定地选择留下来，并许下「绝不抛弃兄妹二人」的忠义誓言——正是在这一刻，火元素[[神之眼]]回应了他的炽热守护之心，悄然降临在他身旁。

## 神里家政官与稻妻「地头蛇」

在神里屋敷，托马既是事无巨细打理清扫、缝纫、烹饪与园艺的首席家政官，也是兄妹俩在人际往来中最可靠的润滑剂。他继承了蒙德人的爽朗热情与稻妻人的细心周到，上至商行掌柜、下至离岛摊贩与流浪猫狗，几乎无一不与他交好，因此博得了稻妻「地头蛇」的美名。

当[[旅行者]]初抵被锁国令封锁的稻妻离岛、深陷勘定奉行繁琐盘剥时，正是托马挺身而出，凭借灵活的手腕与深厚人脉替旅行者拿到通行凭证，并将其引荐至木漏茶室，开启了旅行者与[[神里绫华]]及稻妻众人的羁绊。

## 狩眼仪式的导火索

托马在稻妻主线中最惊险的时刻，发生在魔神任务《无念无想，泡影断灭》。由于暗中协助神里家反抗眼狩令，托马被天领奉行擒获，并被[[雷电影|雷电将军]]定为**「狩眼仪式」第一百颗被收缴的[[神之眼]]**。

在千手百眼神像前、神之眼即将被将军夺走的刹那，[[旅行者]]破空而出，一把接住飞向神像的火元素神之眼并正面迎战雷电将军。获救后的托马虽一度藏身木漏茶室避风头，却始终心系神里家与同伴安危；眼狩令废除后，这位跨越重洋的蒙德青年终于能再次光明正大地走在鸣神岛阳光下，继续用温暖的饭菜与笑容守护他深爱的第二故乡。
`,t_=`---
id: tighnari
title: 提纳里
subtitle: 道成林首席巡林官 · 扎根雨林的生论派天才学者
englishName: Tighnari
category: characters
region: 须弥
era: 现世
status: 现世活跃（驻守须弥道成林化城郭）
aliases:
  - 提纳里师傅
  - 浅蔚轻行
tags:
  - 须弥
  - 生论派
  - 巡林官
  - 教令院
featured: false
summary: 须弥道成林首席巡林官，出身教令院「生论派」的天才植物学者，身负沙漠古老族群「巴螺迦」血脉。厌恶教令院的繁文缛节与学术功利，选择扎根雨林守护生态、清理死域并教导柯莱，毒舌严谨的外表下藏着对一切生命的温柔。
quote:
  text: 知识不该被锁在教令院的高塔里，森林与每一株草木都在诉说真理。
  source: 提纳里 · 角色故事
infobox:
  身份: 道成林首席巡林官 / 生论派学者
  血脉: 巴螺迦（古沙漠族群后裔，拥有灵敏长耳与蓬松长尾）
  所属学派: 须弥教令院 · 生论派（现常驻化城郭）
  神之眼: "草（见[[神之眼]]）"
  关键羁绊: "[[柯莱]]（徒弟）、[[赛诺]]（至交）、卡卡塔（机械蟹）、[[旅行者]]、[[纳西妲]]"
  初登场: 第三章·第一幕《穿越烟帷与暗林》
quests:
  - name: 第三章·第一幕《穿越烟帷与暗林》
    type: 魔神任务
    role: 关键引导者（于化城郭救治晕倒的旅行者，揭示死域与世界树异象）
  - name: 第三章·第三幕《迷梦与空幻与欺骗》
    type: 魔神任务
    role: 关键盟友（在禅那园正面抵制「博士」与教令院对海芭夏的迫害）
  - name: 郭狐之章·第一幕《没有答案的课题》
    type: 传说任务
    role: 主角（追查污染区异常，见证生论派学者阿巴图伊与机械蟹卡卡塔的感人羁绊）
references:
  - label: 中文原神Wiki - 提纳里
    url: https://wiki.biligame.com/ys/%E6%8F%90%E7%BA%B3%E9%87%8C
  - label: Genshin Impact Wiki - Tighnari
    url: https://genshin-impact.fandom.com/wiki/Tighnari
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 拒绝高塔的生论派奇才

提纳里出身于身负古沙漠族群「巴螺迦」血脉的学者家庭，自幼便展现出惊人的植物学与生态学天赋，以全优成绩毕业于须弥教令院「生论派」。按照教令院的惯例，像他这样的天才本可顺理成章地留在智慧宫担任高位导师、享尽学术荣华。

然而，提纳里极其厌恶教令院里盛行的官僚做派、派系倾轧与脱离现实的纸上谈兵。他果断婉拒了教令院的屡次征召，一头扎进潮湿茂密的道成林，成为了化城郭的首席巡林官。他以敏锐的听觉与渊博的学识守护雨林生态、清除受[[禁忌知识]]影响而蔓延的「死域」，也常对着误食毒蘑菇的粗心旅人板起脸大声科普——虽言辞犀利毒舌，却总在训完话后细心煎好解药。

## 化城郭的守护者与良师益友

在须弥主线开篇《穿越烟帷与暗林》中，初入须弥的[[旅行者]]因触碰[[世界树]]的微弱意识而陷入昏迷，正是提纳里与弟子[[柯莱]]及时施救，并向旅行者娓娓道来须弥教令院、[[虚空终端]]与「死域」的现状。后来当[[愚人众]]「博士」与教令院贤者企图强行控制与散兵产生精神链接的学者海芭夏时，提纳里在禅那园毫不退缩地挺身护住海芭夏，宁愿孤身硬抗神明级威胁也绝不向冷酷的造神阴谋屈服。

在生活中，提纳里是见习巡林员[[柯莱]]最严厉也最温柔的师父。他深知柯莱童年因魔鳞病与愚人众实验留下的身心创伤，不仅亲自教她识字、辨识草药、调理病体，更耐心地帮她重建面对世界的自信。他与大风纪官[[赛诺]]更是相知甚深的挚友——每当赛诺在化城郭聚餐时一本正经讲起冷笑话，提纳里总会一边扶额叹气、一边默默替这位老友泡上一壶好茶。

## 机械蟹「卡卡塔」与生命温情

提纳里对生命的敬畏不仅限于血肉草木。在传说任务《没有答案的课题》中，他与[[旅行者]]追查森林污染源头，发现了一只执着收集废弃机械零件、笨拙地试图「喂食」并唤醒已故主人的机械蟹——**卡卡塔**。

原来，卡卡塔是因违禁进行机械生命研究而被教令院流放的学者阿巴图伊的造物；在阿巴图伊孤独病逝后，这只没有血肉之躯的小小机械依然凭借日积月累的陪伴产生了近乎真挚的依恋与思念。面对这段被教令院视作「异端与违禁」的情感，提纳里没有冰冷地将其销毁，而是温柔地安葬了阿巴图伊，并将卡卡塔带回化城郭悉心照料，以行动回答了那道「何为生命」的课题。
`,l_=`---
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
`,a_=`---
id: varesa
title: 瓦雷莎
subtitle: 悠暇豪劲 · 沃陆之邦的大胃怪力少女战士
englishName: Varesa
category: characters
region: 纳塔
era: 现世
status: 活跃（沃陆之邦战士 / 果园继承人）
aliases:
  - 悠暇豪劲
  - 面具英雄追随者
tags:
  - 纳塔
  - 沃陆之邦
  - 美食
  - 英雄憧憬
featured: false
summary: 出身纳塔「沃陆之邦」的温柔少女战士，既是果园家的得力帮手，也是伊安珊门下最令同门惊叹的得意弟子。她平日里腼腆善良、饭量惊人，可一旦戴上心爱的摔角面具直面威胁，便会爆发出排山倒海般的恐怖怪力，以崇拜的传奇英雄「菲耶蒂娜」为榜样守护着故乡。
quote:
  text: 只要吃得饱饱的，就没有打不飞的坏蛋！……啊，不过面具可得先戴好！
  source: 瓦雷莎 · 角色语录
infobox:
  身份: 沃陆之邦战士 / 家族果园帮手
  归属: 沃陆之邦（纳塔）
  神之眼: "雷（见[[神之眼]]）"
  师承: "[[伊安珊]]"
  关键羁绊: "[[伊安珊]]、传奇英雄「菲耶蒂娜」（憧憬对象）、[[旅行者]]"
  初登场: 部落纪闻·沃陆之邦《蘑菇境域的奥秘》
quests:
  - name: 部落纪闻·沃陆之邦《蘑菇境域的奥秘》
    type: 部落纪闻
    role: 核心主角（追查沃陆之邦异变菌菇与守护家园）
references:
  - label: 中文原神Wiki - 瓦雷莎
    url: https://wiki.biligame.com/ys/瓦雷莎
  - label: Genshin Impact Wiki - Varesa
    url: https://genshin-impact.fandom.com/wiki/Varesa
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 果园里的「大胃王」与惊人怪力

瓦雷莎生长于沃陆之邦一座风景如画的家族果园，父母勤劳和善，将她养育成了一位极其单纯、礼貌且容易害羞的少女。然而，在她甜美温和的外表之下，却隐藏着两项令整个沃陆之邦叹为观止的天赋：其一是几乎无底洞般的**惊人食量**（一顿饭的分量足以抵得上数十名成年壮汉）；其二则是连巨岩都能轻易撞碎的**恐怖怪力**。

年少时，瓦雷莎曾因难以掌控自身过人的力量而略显笨拙，生怕不小心弄坏东西或误伤旁人。直到拜入「纳塔的骄傲」[[伊安珊]]门下接受系统训练，她才学会了将这份惊世骇俗的蛮力转化为精准、迅捷且保护弱者的正义之拳。

## 戴上面具的「英雄时刻」

在瓦雷莎心中，最耀眼的榜样是纳塔古老传说中戴着面具行侠仗义的传奇女英雄「**菲耶蒂娜**」。平日里的瓦雷莎总是温声细语、甚至有些社恐腼腆，可每当魔物来袭或同伴陷入险境，只要她郑重地戴上象征勇气与使命的面具，整个人便会瞬间切换为气势如虹、无畏无惧的「英雄模式」，如一道紫电彗星般冲向战场最前方。

在深渊入侵纳塔的惨烈大战期间，瓦雷莎同样曾奋战在沃陆之邦的防线之上，独自击退了大批涌入果园与村落的漆黑魔物，用行动守护了乡亲们的家园。

## 《蘑菇境域的奥秘》与守护之志

在沃陆之邦部落纪闻《蘑菇境域的奥秘》中，沃陆之邦周遭突现能够影响心智的奇异巨型菌菇，甚至牵扯出一段关于远古部落与失落传承的隐秘往事。瓦雷莎与[[旅行者]]、[[伊安珊]]携手深入奇异的菌菇秘境，凭借无畏的冲劲与质朴的善意化解了隐藏在火山脚下的危机，也让更多纳塔人记住了这位既爱美食、又无比可靠的「英雄少女」。

> [!LORE]
> 尽管瓦雷莎总觉得自己离传说中的大英雄「菲耶蒂娜」还有很远的距离，但在沃陆之邦的孩子们眼中，那位吃起烤肉来幸福满满、危难时却总能第一时间冲破烟尘救人的瓦雷莎姐姐，早已是活在身边的真正英雄。
`,i_=`---
id: varka
title: 法尔伽
subtitle: 西风骑士团大团长 · 当代「北风骑士」
englishName: Varka
category: characters
region: 蒙德
era: 现世
status: 活跃（率领蒙德远征军坐镇北方与挪德卡莱）
aliases:
  - 北风骑士
  - 大团长
  - 蒙德的泰坦
tags:
  - 蒙德
  - 西风骑士团
  - 北风骑士
  - 远征队
  - 挪德卡莱
summary: 西风骑士团大团长、承袭「北风骑士」荣耀的传奇统帅，被[[达达利亚]]赞誉为「西风骑士团的泰坦」。他性格豪爽不羁、重情重义，不仅是[[琴]]、[[凯亚]]、[[优菈]]与[[米卡]]的统帅，更是收留[[罗莎莉亚]]、为[[雷泽]]取名并传艺的长辈。半年前率领蒙德绝大多数精锐兵力远征北方，如今活跃于[[挪德卡莱]]的风暴中心。
quote:
  text: 哈哈，别太紧张嘛！天塌下来，自有我们这群先冲在前面的大个子顶着。
  source: 法尔伽 · 远征家书与风度写照
infobox:
  身份: 西风骑士团大团长 / 当代「北风骑士」
  所属势力: 西风骑士团（蒙德远征军统帅）
  神之眼: "风（见[[神之眼]]）"
  荣誉传承: 继承「四风守护」中北风之狼一脉的「北风骑士」称号
  关键羁绊: "[[琴]]、[[凯亚]]、[[雷泽]]、[[罗莎莉亚]]、[[优菈]]、[[米卡]]、[[温迪]]、[[卡皮塔诺]]"
  初登场: 长期活跃于背景与书信（《杯中遥吟之歌》），并于《悖理》及[[挪德卡莱]]主线正式登场
quests:
  - name: 杯中遥吟之歌
    type: 活动剧情
    role: 关键背景人物（托米卡寄回远征家书）
  - name: 间章·第四幕《悖理》与挪德卡莱主线剧情
    type: 魔神任务
    role: 核心统帅与重要战友
references:
  - label: 中文原神Wiki - 法尔伽
    url: https://wiki.biligame.com/ys/%E6%B3%95%E5%B0%94%E4%BC%BD
  - label: Genshin Impact Wiki - Varka
    url: https://genshin-impact.fandom.com/wiki/Varka
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 豪迈的「北风骑士」与蒙德众人的引路人

在蒙德城中，即便大团长法尔伽已率军远征许久，他的传奇与豪爽笑声依然无处不在。作为当代「北风骑士」，法尔伽拥有令[[愚人众]]执行官「公子」达达利亚都无比向往交手的顶尖武艺，却毫无高官的架子——他不爱繁琐公文、爱喝酒大笑、敢于打破成见，始终以最炽热的信任托举着蒙德新一代的成长：

- **对[[琴]]的绝对托付**：临行远征前，法尔伽将整座蒙德的权责与「代理团长」之位放心交给年轻的琴，不仅因为她的勤勉与正直，更希望她能独当一面、真正成长为蒙德的支柱。
- **对[[雷泽]]的赐名与授艺**：在奔狼领结识狼群抚养的少年后，法尔伽不仅为他取名「雷泽」，还亲手教他挥舞大剑，甚至暗中保留了雷泽生父母留下的线索木盒，为他守住了关于「家人」的温柔念想。
- **对[[罗莎莉亚]]的救赎**：剿灭盗贼团时，法尔伽没有放弃浑身是血的少女罗莎莉亚，而是亲手带她回归蒙德、给予她重获新生的机会。
- **对[[优菈]]与[[米卡]]的知遇之恩**：他力排众议接纳背负旧贵族骂名的[[优菈]]入团并委以游击小队重任，也在选拔远征先遣成员时独具慧眼地重用了年轻腼腆的测绘员[[米卡]]。

此外，他与[[丽莎]]、[[凯亚]]、[[温迪]]以及[[魔女会]]之间也保持着深厚的默契与互信。

## 北方远征与偶遇「队长」卡皮塔诺

大约在[[旅行者]]苏醒前半年，法尔伽率领西风骑士团约八成精锐与全部骑兵精锐踏上了一场高度机密的北方远征（以至于留守蒙德的骑兵队长[[凯亚]]手下连一匹马都没剩下）。

在《杯中遥吟之歌》由[[米卡]]带回的亲笔信中，法尔伽首次向蒙德报了平安，并透露了一段震撼人心的插曲：远征军在北方边境意外遭遇了[[愚人众]]第一席执行官「队长」[[卡皮塔诺]]的部队。面对这位实力深不可测的劲敌，法尔伽毫不退缩地迎上前去交涉；幸运的是，[[卡皮塔诺]]当时已奉命转战纳塔，且同样秉持骑士般的荣誉准则，双方并未兵戎相见，反而在彼此试探与敬重之中和平道别。法尔伽在信中仍不改幽默本色，自嘲「十个队长也未必打得过我，开玩笑的」。

> [!LORE]
> 法尔伽率军远征绝非一时兴起的冒险。随着提瓦特北方边境暗流涌动、至冬边陲自治之地[[挪德卡莱]]各方势力云集，西风骑士团远征军早已成为替蒙德乃至整个北方防线提前探查危机、遏制深渊与古月残响侵蚀的前哨堡垒。

## 坐镇挪德卡莱的风暴中心

在蒙德经历《悖理》风波期间，远在北方的法尔伽仍通过隐秘渠道与[[温迪]]、[[阿贝多]]保持联络，关切着故乡安危；而当[[旅行者]]的脚步最终迈向北方边境[[挪德卡莱]]时，这位闻名已久的西风骑士团大团长也终于在风暴中心与众人并肩而立。无论面对多么诡谲的势力博弈与深渊狂潮，只要北风骑士的旗帜仍在猎猎作响，蒙德的自由与勇气便永不折弯。
`,s_=`---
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
`,c_=`---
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
`,r_=`---
id: wriothesley
title: 莱欧斯利
subtitle: 寂罪的密使 · 梅洛彼得堡的「公爵」
englishName: Wriothesley
category: characters
region: 枫丹
era: 现世
status: 活跃（梅洛彼得堡实际管理者）
aliases:
  - 公爵
  - 梅洛彼得堡管理者
  - 寂罪的密使
tags:
  - 枫丹
  - 梅洛彼得堡
  - 原始胎海
  - 罪人舞步旋
featured: false
summary: 坐落于枫丹海底的自治流放地「梅洛彼得堡」的管理者，获沫芒宫授予「公爵」荣誉头衔。他年少时因手刃拐卖残害孤儿的养父母而主动入狱，凭借铁腕与谋略整顿海底秩序，并在水下秘密建造巨舰「温格莱特号」以抵御原始胎海灾厄。
quote:
  text: 法律无法抵达的水底，就由我的规矩来维持秩序。
  source: 莱欧斯利 · 角色语录
infobox:
  身份: 梅洛彼得堡管理者 / 枫丹荣誉「公爵」
  归属: 梅洛彼得堡
  神之眼: "冰（见[[神之眼]]）"
  核心造物: 巨型方舟「温格莱特号」
  关键羁绊: "[[希格雯]]、[[那维莱特]]、[[克洛琳德]]、[[旅行者]]"
  初登场: 第四章·第三幕《向深水中的晨星》
quests:
  - name: 第四章·第三、四幕《向深水中的晨星》《谕示胎动的终焉之刻》
    type: 魔神任务
    role: 核心主角（梅洛彼得堡掌舵人与胎海闸门守护者）
  - name: 守狱犬之章·第一幕《于怨嗟之地重生》
    type: 传说任务
    role: 主角（瓦解互助会阴谋与审视罪罚意义）
references:
  - label: 中文原神Wiki - 莱欧斯利
    url: https://wiki.biligame.com/ys/莱欧斯利
  - label: Genshin Impact Wiki - Wriothesley
    url: https://genshin-impact.fandom.com/wiki/Wriothesley
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 血色少年时与主动流放

在成为令人敬畏的「公爵」之前，莱欧斯利曾是一名无依无靠的孤儿。被一对表面仁慈的夫妇收养后，敏锐的他逐渐察觉到家中兄弟姐妹接连失踪的恐怖真相——养父母实则是以收养为幌子、挑拣并贩卖甚至残杀孤儿的恶徒。

得知真相的少年莱欧斯利没有选择逃跑，而是冷静布局、亲手结束了这对养父母的罪恶生命，随后主动向枫丹律法自首。在[[那维莱特]]主持的审判后，年少的他被流放至海底的**梅洛彼得堡**，并在那里用拳头与头脑一步步爬上了秩序的顶点。

## 重塑海底孤岛的「公爵」

昔日的梅洛彼得堡混乱腐败，旧任管理者甚至只顾敛财而放任罪犯互相倾轧。莱欧斯利在击败旧势力、接管这座水下堡垒后，推行了大刀阔斧的改革：
- 确立以「特许券」为核心的自治经济体系，让服刑者在劳动与规则中重新学会谋生；
- 禁止无端暴力与欺凌，令梅洛彼得堡从绝望的深渊转变为无数边缘人与失意者得以喘息的「法外净土」；
- 凭借卓越的治理功绩，他获枫丹廷授予「公爵」的荣誉爵位（虽为名誉头衔，却象征着他在水底举足轻重的权威）。

在平日里，莱欧斯利性格沉稳幽默，酷爱品饮昂贵红茶，并在护士长[[希格雯]]与一众部下的协助下，维持着梅洛彼得堡表面松弛、实则密不透风的运转。

## 镇守胎海闸门与「温格莱特号」

梅洛彼得堡最深处的禁区，正镇压着连通[[原始胎海]]的古老水闸。深知枫丹灭世预言并非空穴来风的莱欧斯利，在数年前便暗中动用全堡垒的工业力量，于水下秘密建造了足以承载无数民众避难的巨型方舟——**「温格莱特号」**。

在魔神任务《谕示胎动的终焉之刻》中，当原始胎海之水冲破闸门喷涌而出时，莱欧斯利与[[克洛琳德]]死守闸口，直至[[那维莱特]]及时赶到方才化解浩劫；而在[[罪人舞步旋]]洪水漫灌枫丹的危难时刻，「温格莱特号」破浪升空，救下了大批险些葬身洪水的枫丹子民。

> [!LORE]
> 在传说任务《于怨嗟之地重生》中，莱欧斯利冷峻地粉碎了企图以极端手段「强行改造罪人」的互助会头目德盖尔。他深信罪与罚的边界不容僭越——梅洛彼得堡给予人反思与新生的机会，但绝不允许任何人以正义之名剥夺他人的自由意志。
`,u_=`---
id: xiangling
title: 香菱
subtitle: 万民堂大厨兼跑堂 · 歌尘浪市真君弟子
englishName: Xiangling
category: characters
region: 璃月
era: 现世
status: 活跃于璃月港万民堂及提瓦特各地
aliases:
  - 万民堂大厨
  - 小香菱
tags:
  - 璃月
  - 万民堂
  - 美食
  - 灶神
  - 仙家弟子
summary: 璃月港老字号餐馆「万民堂」的年轻大厨兼跑堂，亦是歌尘浪市真君（萍姥姥）门下弟子。性格热情开朗、敢于打破菜系边界，身边常年伴随由炉灶之魔神马克修斯退化而成的神秘伙伴「锅巴」。
quote:
  text: 只要能让人吃得开心，不管什么食材，我都能做成美味的料理！
  source: 香菱 · 角色故事
infobox:
  身份: 万民堂大厨兼跑堂 / 歌尘浪市真君弟子
  神之眼: 火（见[[神之眼]]）
  同行伙伴: 锅巴（炉灶之魔神马克修斯，见[[长生与灶神马克修斯]]）
  关键羁绊: "[[瑶瑶]]（师妹）、[[胡桃]]、[[行秋]]、[[重云]]、[[辛焱]]、[[钟离]]、萍姥姥"
  初登场: 长杓之章·第一幕《蒙德食遇之旅》
quests:
  - name: 长杓之章·第一幕《蒙德食遇之旅》
    type: 传说任务
    role: 主角（跨越蒙德与璃月的厨艺对决）
  - name: 韶光抚月·《逐月节》
    type: 限时活动剧情
    role: 核心主角（夺得厨王争霸赛桂冠，见证锅巴身世揭晓）
references:
  - label: 中文原神Wiki - 香菱
    url: https://wiki.biligame.com/ys/香菱
  - label: Genshin Impact Wiki - Xiangling
    url: https://genshin-impact.fandom.com/wiki/Xiangling
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 打破门户之见的万民料理人

璃月饮食界素有「璃菜」与「月菜」的百年之争，两派分别倚重山珍与海味，讲究用料昂贵、规矩森严。生于平民餐馆「万民堂」的香菱自幼随父亲卯师傅习厨，却对派系壁垒嗤之以鼻。在她看来，料理不分贵贱，只要能唤起食客的笑容，哪怕是史莱姆凝液、绝云椒椒、莲蓬甚至生僻野味，皆可化作佳肴。

凭借着天马行空的创意与对火候的精准把控，香菱让万民堂在绯云坡与吃虎岩间声名鹊起。为了追寻全新的风味，她时常背上行囊游历提瓦特各地，甚至远赴蒙德的清泉镇与当地名厨切磋，在「吃得好、吃得开心」的朴素信念中走出了一条属于自己的万民之道。

## 炉灶之神与「锅巴」的尘世羁绊

香菱身边总跟着一只憨态可掬、爱吃辣味锅巴的棕黄色小兽「锅巴」。许多年来，连香菱自己都只当它是在山中避雨时偶遇的贪吃奇兽，殊不知它正是远古时期与岩王帝君[[钟离]]并肩护佑归离原的**炉灶之魔神「马克修斯」**（详见[[长生与灶神马克修斯]]）。

在数千年前璃月先民遭遇大灾时，马克修斯将自己全部的神力与智慧散入大地，以此抚平灾厄、维系人间烟火。失去力量与记忆的灶神陷入长眠，直到逐月节前夕在供奉灶神像的石龛中被香菱烤制的辣肉窝窝头唤醒。即便不再记得昔日神明之名，灶神依然本能地追随这位最懂人间烟火气的少女，守望着璃月万家灯火。

## 仙家师承与吃虎岩烟火

除了大厨身份，香菱还是玉京台「萍姥姥」——三眼五显仙人之一「歌尘浪市真君」门下的弟子，也是[[瑶瑶]]的师姐。萍姥姥并未要求香菱隐世苦修，反而将仙家枪法与心性融入她的日常，让她在热气腾腾的市井烟火中自然成长。

在璃月港的年轻一辈中，香菱人缘极佳：她是[[胡桃]]最常光顾的饭友，常与[[行秋]]、[[重云]]结伴试吃新菜（尽管重云常被她的重辣实验吓退），也在[[辛焱]]的摇滚乐中获得过烹饪灵感。在逐月节厨王争霸赛上，香菱凭借对食材本味与人情温度的理解力压群雄，不仅折服了向来严苛的[[刻晴]]，也让归隐人间的[[钟离]]感慨故友马克修斯终究寻得了最好的归宿。

> [!LORE]
> 香菱与锅巴的相遇被逐月节剧情赋予了极具象征意义的闭环：灶神马克修斯曾以神力维系「万民」生计，而数千年后，将其从长眠中唤醒的恰是「万民堂」的传人。神治虽已谢幕，人间烟火却从未断绝。
`,o_=`---
id: xianyun
title: 闲云
subtitle: 三眼五显仙人「留云借风真君」 · 归隐市井的机关大师
englishName: Xianyun / Cloud Retainer
category: characters
region: 璃月
era: 逾三千七百年前至今
status: 化身凡人「闲云」，移居璃月港市井生活
aliases:
  - 留云借风真君
  - 鸾音鹤信
  - 闲云姨（部分后辈称呼）
tags:
  - 璃月
  - 仙人
  - 留云借风真君
  - 机关术
  - 归终
summary: 三眼五显仙人「留云借风真君」化作人间之姿后的名号。生性傲娇好客、嘴硬心软，乃璃月首屈一指的机关术宗师，亦是甘雨、申鹤的恩师与瑶瑶的长辈。历经千年隐居奥藏山后，终被弟子的牵挂与人间烟火打动，正式搬入璃月港开启市井新生活。
quote:
  text: 本仙才不是贪恋尘世热闹，只不过……弟子们都在城里，总得有人就近照看一二！
  source: 闲云 · 传说任务《千里月明》
infobox:
  身份: 三眼五显仙人「留云借风真君」 / 机关术宗师
  神之眼: 风（仙家内视「三眼」之一，见[[神之眼]]）
  门下弟子: "[[甘雨]]（首徒）、[[申鹤]]（次徒）、漱玉（传说任务故人弟子）"
  关键羁绊: "[[钟离]]、归终（昔日机关术挚友，见[[归终与若陀龙王]]）、萍姥姥、[[甘雨]]、[[申鹤]]、[[瑶瑶]]、[[嘉明]]"
  初登场: 第一章·第一幕《浮世浮生千岩间》（仙鹤真身） / 彩鹞栉春风（闲云人形正式登场）
quests:
  - name: 闲鹤之章·第一幕《千里月明》
    type: 传说任务
    role: 主角（重温昔日收徒旧梦「漱玉」，正式决定移居璃月港）
  - name: 彩鹞栉春风·《海灯节》
    type: 限时活动剧情
    role: 关键角色（以闲云身份融入璃月港，点拨嘉明父子化解隔阂）
references:
  - label: 中文原神Wiki - 闲云
    url: https://wiki.biligame.com/ys/闲云
  - label: Genshin Impact Wiki - Xianyun
    url: https://genshin-impact.fandom.com/wiki/Xianyun
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 奥藏山上的傲娇仙鹤与机关宗师

在化名「闲云」步入红尘之前，她以**「留云借风真君」**之名威震绝云间。早在三千多年前的归离原时期，她便与岩王帝君[[钟离]]、歌尘浪市真君萍姥姥、尘之魔神归终（详见[[归终与若陀龙王]]）交情匪浅。尤以她与归终之间既相爱相杀又惺惺相惜的「机关术切磋」最为动人——两人共同改进出护佑璃月千年的重器「归终机」；而在归终陨落于魔神战争后，留云借风真君便将对故友的怀念寄托在了永无止境的机关钻研之中，发明出从「机关烹饪神机」到守护[[瑶瑶]]的「月桂」等无数奇巧造物。

尽管常以「本仙」自居、动辄摆出高冷孤高的仙家架子，熟识她的故交却都知道她是个彻头彻尾的「嘴硬心软」之人——只要客人来访，她便忍不住大谈徒弟们的童年糗事、热情招待美食，甚至在徒弟们受委屈时第一个挺身而出。

## 师恩如山与《千里月明》

留云借风真君一生收徒极严，却对每一位徒弟倾注了母亲般的深厚慈爱：她曾细心照料圆润乖巧的幼年[[甘雨]]，也曾于魔神洞穴中救回濒死的凡人孤女[[申鹤]]，以仙法与耐心一点点抚平她心中的创伤。

在传说任务《千里月明》中，闲云借由仙家造梦机关，揭开了深埋心底的一段往事——多年前，她曾收留并抚养过一名名为「漱玉」的凡人女孩，终究要面对凡人寿元有限、生老病死的必然离别。然而，当她在梦境与现实交织间看到漱玉的后人依然铭记仙鹤恩情、过着安稳幸福的生活，又望见如今[[甘雨]]与[[申鹤]]在璃月港内彼此扶持的身影时，留云借风真君终于彻底释怀了「仙凡殊途」的隐痛，欣然搬离孤寂千年的奥藏山，在璃月港置办宅院，正式开启了属于「闲云」的人间新篇。

## 融入红尘的暖心长辈

移居璃月港后，自诩「低调隐居」的闲云很快便成了街坊邻里口中热心肠的奇女子。在「彩鹞栉春风」海灯节中，她一边与[[钟离]]、削月筑阳真君、理水叠山真君等老友斗嘴叙旧，一边敏锐察觉到年轻镖师[[嘉明]]与其父亲之间的心结，不动声色地以长辈智慧促成父子和解。历经数千年沧桑，昔日高悬云端的孤傲仙鹤，终究在人间烟火里寻得了最温暖的落脚处。

> [!LORE]
> 闲云从奥藏山迁居璃月港，是璃月仙人群体心态转变的里程碑事件。随着[[钟离]]卸任神位、削月与理水亦开始化形游历市井，仙人不再只是高高在上的守护神祇，而是作为邻里长辈真正融入了璃月的人治时代。
`,f_=`---
id: xiao
title: 魈
subtitle: 护法夜叉 · 三眼五显仙人「降魔大圣」
englishName: Xiao
category: characters
region: 璃月
era: 逾两千年前至今
status: 驻守望舒客栈，暗中守护璃月
aliases:
  - 降魔大圣
  - 金鹏大将
  - 靖妖傩舞
  - 护法夜叉
tags:
  - 璃月
  - 仙人
  - 五夜叉
  - 业障
  - 魔神战争
summary: 璃月三眼五显仙人之一「降魔大圣」，护法五夜叉中唯一存世的金鹏大将。曾遭邪恶魔神奴役吞食美梦，后得岩王帝君钟离解救并赐名「魈」。两千余年来，他独自背负魔神怨念所化的深重业障，在暗夜中静默斩妖除魔，守护万家灯火。
quote:
  text: 既已签下护法契约，便无退缩之理。只是……凡人莫要靠我太近，业障会伤及无辜。
  source: 魈 · 角色故事
infobox:
  身份: 三眼五显仙人 / 护法夜叉（金鹏大将）
  神之眼: 风（仙家内视「三眼」之一，见[[神之眼]]）
  宿命桎梏: 魔神残渣侵蚀所致的深重[[五夜叉与业障|业障]]
  关键羁绊: "[[钟离]]（救命恩人与契约之主）、浮舍等四位夜叉同袍、[[温迪]]（笛声抚慰）、[[旅行者]]、[[闲云]]"
  初登场: 第一章·第一幕《浮世浮生千岩间》
quests:
  - name: 金翅鹏王之章·第一幕《槐安回梦》
    type: 传说任务
    role: 主角（揭开「铜雀」旧忆与降魔大圣之名的重量）
  - name: 间章·第二幕《危途疑踪》
    type: 魔神任务
    role: 核心主角（深入层岩巨渊底层太威仪盘空间，探寻大哥浮舍的最终归宿）
  - name: 磬弦奏华夜 / 明霄升海平
    type: 限时活动剧情
    role: 关键角色（海灯节中逐渐敞开心扉，接纳人间灯火与旅行者的陪伴）
references:
  - label: 中文原神Wiki - 魈
    url: https://wiki.biligame.com/ys/魈
  - label: Genshin Impact Wiki - Xiao
    url: https://genshin-impact.fandom.com/wiki/Xiao
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 吞梦旧厄与帝君赐名

在归入岩王帝君麾下之前，年轻的仙兽「金鹏」曾被一名残忍的魔神俘获弱点、沦为工具，被迫行杀戮之事，甚至被强令吞食受害者的美梦（这也成为他日后极度喜爱口感酷似美梦的「杏仁豆腐」的缘由）。在魔神战争的血火之中，摩拉克斯（[[钟离]]）击溃了那位邪神，解放了遍体鳞伤的金鹏，并以远古传说中逢魔遇厄却矢志不渝的精灵之名，赐其名为「魈」。

为了报答解救之恩，魈与浮舍、应达、伐难、弥怒四位同袍一道，与岩王帝君签下护法契约，成为镇守璃月、肃清魔神残渣的**护法五夜叉**（详见[[五夜叉与业障]]）。

## 独守长夜与业障煎熬

魔神虽死，怨念不灭。数千年间，死去魔神的残骸化作妖邪与瘟疫肆虐大地，而长年累月斩杀妖魔的夜叉们，也不可避免地被魔神怨恨所化、名为「业障」的剧毒浸染。业障伴随剧烈痛苦与疯狂，陆续吞噬了其余四位夜叉：三人战死或发狂自戕，唯有大哥浮舍失踪于黑暗。

两千余年的光阴里，唯有魈凭借惊人的意志力强忍业障噬心之痛，独自坚守着「靖妖傩舞」的誓言。在无数个近乎崩溃的深夜，唯有自荻花洲随风飘来的清越笛声曾短暂抚平他体内躁动的杀意——那是风神[[温迪]]隔空送来的慰藉。为了不让业障波及凡人，魈常年栖身于望舒客栈顶层，远离熙攘人群，只在无人知晓的荒野默默斩尽邪祟。

## 层岩巨渊的执念与释怀

在魔神任务间章《危途疑踪》中，魈独自潜入[[层岩巨渊]]最深处的神秘空间「太威仪盘」，执着地追寻五百年前随[[坎瑞亚]]兽潮失踪的大哥「浮舍」的下落。在幻境与绝地的夹击下，魈与[[旅行者]]、[[夜兰]]、[[烟绯]]、荒泷一斗、久岐忍等人一同揭开了五百年前的悲壮真相——浮舍当年正是为了封印深渊魔物，与奇门术士伯阳、千岩军将士一同慷慨赴死。

逃离太威仪盘的最后关头，魈甚至做好了牺牲自己以托举众人的决绝准备，千钧一发之际被幕后观望的[[钟离]]出手救下。见证了大哥无悔的归宿，也听见了钟离与旅行者「莫要轻言舍身」的叮嘱后，魈背负千年的孤寂与愧疚终于悄然松动。如今的他虽仍守护在璃月暗处，却已懂得在海灯节的夜色下，接受一份来自[[旅行者]]与人间的温暖邀约。

> [!LORE]
> 魈对「呼唤其名」有着极深的执念——只要[[旅行者]]在危难之际唤出「魈」之名，他便会跨越山海瞬息而至。对历经千年离别的降魔大圣而言，被需要、被记住，正是维系他在业障煎熬中不曾坠入疯狂的锚点。
`,h_=`---
id: xilonen
title: 希诺宁
subtitle: 焮火铸魂 · 回声之子的传奇锻造师与古名刻铸大师
englishName: Xilonen
category: characters
region: 纳塔
era: 现世
status: 活跃（回声之子锻造师与古名大师 / 纳塔六英杰之一）
aliases:
  - 焮火铸魂
  - 巴拉卡（古名）
  - 纳塔第一锻造师
tags:
  - 纳塔
  - 回声之子
  - 纳塔六英杰
  - 夜神之国与古名
  - 锻造师
featured: false
summary: 纳塔「回声之子」部落最具盛名的传奇锻造师与「古名」刻铸大师，性情慵懒洒脱、热衷在树荫下午睡，工作时却严谨如神匠。她是继承古名「巴拉卡（祝福）」的纳塔六英杰之一，不仅以精湛技艺支撑着火神玛薇卡的科技与战备，更亲手为来自异界的旅行者锻造了纳塔史上独一无二的古名。
quote:
  text: 锻造古名可不是敲敲打打那么简单……那是把一个人的灵魂与历史，铭刻在夜神之国的星辰里。
  source: 希诺宁 · 第五章主线语录
infobox:
  身份: 传奇锻造师 / 古名刻铸大师 / 纳塔六英杰之一
  归属: 回声之子（纳塔）
  古名: "巴拉卡（Baraka · 意为「祝福」，见[[夜神之国与古名]]）"
  神之眼: "岩（见[[神之眼]]）"
  关键羁绊: "[[玛薇卡]]、[[卡齐娜]]、[[茜特菈莉]]、[[旅行者]]、奈奇"
  初登场: 第五章·第三幕《镜与谜烟的彼方》
quests:
  - name: 第五章·第三至五幕（至《炽烈的还魂诗》）
    type: 魔神任务
    role: 核心主角（六英杰觉醒者、为旅行者锻造古名）
  - name: 部落纪闻·回声之子《祈祝福愿，倾告嵴锋》
    type: 部落纪闻
    role: 核心主角（挫败假借古名行骗的阴谋、收养少女奈奇）
references:
  - label: 中文原神Wiki - 希诺宁
    url: https://wiki.biligame.com/ys/希诺宁
  - label: Genshin Impact Wiki - Xilonen
    url: https://genshin-impact.fandom.com/wiki/Xilonen
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 爱偷懒的纳塔第一神匠

身为「回声之子」最富盛名的锻造大师，希诺宁的工坊门前永远排着络绎不绝的委托者——从[[卡齐娜]]的「冲天转转」、[[恰斯卡]]的巨型魔铳，到火神[[玛薇卡]]拉风的驰轮车，纳塔众多令人惊叹的燃素机械与神兵利器皆出自她的巧手。

与世人印象中蓬头垢面的铁匠截然不同，身具豹猫特征的希诺宁洒脱随性、热爱音乐与舞池节奏，平日里最喜欢的事就是趁着不被催单的间隙爬到高树上晒太阳午睡（尤其常为了躲避[[玛薇卡]]天马行空的新奇设计图而满部落「失踪」）。然而只要握起锻锤、直面燃素炉火，她便会立刻展露出令全纳塔折服的专注与神乎其技的造诣。

## 「古名」刻铸者与「祝福」的真意

希诺宁在纳塔拥有极高的特殊地位，因为她是当代罕见的能够铸造与修补黑曜石「**古名**」的锻造大师。在部落纪闻《祈祝福愿，倾告嵴锋》中，一名痛失亲生女儿的疯狂母亲企图利用禁忌古名术夺取无辜少女奈奇的记忆与身份。希诺宁冷静揭破了这场令人发指的阴谋，在守护住少女自我灵魂的同时，也以宽容温暖的怀抱收留了孤苦无依的奈奇，并深刻领悟了自身古名「**巴拉卡（祝福）**」所蕴含的慈悲与担当。

## 为异乡人铭刻纳塔之名

在魔神任务《镜与谜烟的彼方》与《命定将焚的虹光》中，希诺宁不仅顺利觉醒为六英杰之一，更承担起了一项前所未有的重任——**为身处提瓦特命运之外的[[降临者|异界旅人]]（[[旅行者]]）锻造一枚专属古名**。

由于[[旅行者]]不属于提瓦特的地脉与[[夜神之国与古名|夜神之国]]，强行铭刻古名不仅耗时耗力，甚至会损耗锻造师自身的生命本源。面对这几乎不可能完成的挑战，希诺宁毫无怨言，联合夜神与[[茜特菈莉]]，倾尽心血与旅途中见证的万千记忆，最终成功铸就了属于旅行者的古名「**杜麦尼（希望）**」，令旅行者得以在最终决战中与[[玛薇卡]]并肩踏入深渊斩除漆黑灾厄。

> [!LORE]
> 希诺宁曾笑称自己只是一介怕麻烦的打铁匠，但她以自身寿元为代价替异乡人铸魂、为纳塔守望希望的壮举，使「巴拉卡（祝福）」之名成为了纳塔历史上最温暖的光辉之一。
`,m_=`---
id: xingqiu
title: 行秋
subtitle: 飞云商会二少爷 · 古华派传人 · 轻小说家「枕玉」
englishName: Xingqiu
category: characters
region: 璃月
era: 现世
status: 活跃于璃月港
aliases:
  - 飞云商会二少爷
  - 枕玉老师
  - 枕玉
tags:
  - 璃月
  - 飞云商会
  - 古华派
  - 侠客
  - 轻小说
summary: 璃月顶级商号「飞云商会」的二少爷，外表温文尔雅、手不释卷，实则心怀侠肝义胆，暗中复兴没落的古华派武学，并以笔名「枕玉」创作风靡稻妻的武侠轻小说《沉秋拾剑录》。
quote:
  text: 世间虽有诸多不平事，但只要胸怀侠义之心，提剑而行，便无愧于天地。
  source: 行秋 · 角色故事
infobox:
  身份: 飞云商会二少爷 / 古华派门人 / 作家「枕玉」
  神之眼: 水（见[[神之眼]]）
  代表作: 《沉秋拾剑录》（八重堂出版，阿贝多插画）
  关键羁绊: "[[重云]]（挚友）、[[胡桃]]、[[香菱]]、[[云堇]]、阿贝多"
  初登场: 锦织之章·第一幕《江湖不问出处》
quests:
  - name: 锦织之章·第一幕《江湖不问出处》
    type: 传说任务
    role: 主角（行侠仗义、保护常九爷与《神霄折戟录》）
  - name: 堇庭华彩·《容彩祭》
    type: 限时活动剧情
    role: 重要角色（以「枕玉老师」身份赴稻妻签售）
references:
  - label: 中文原神Wiki - 行秋
    url: https://wiki.biligame.com/ys/行秋
  - label: Genshin Impact Wiki - Xingqiu
    url: https://genshin-impact.fandom.com/wiki/Xingqiu
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 商门贵公子与古华派复兴者

行秋生于璃月首屈一指的「飞云商会」，家境殷实，按礼数本应随父亲与兄长专攻经商之道。然而，少年行秋最痴迷的并非算盘账册，而是书摊上泛黄的武侠话本与「路见不平，拔刀相助」的江湖道义。

他拜入曾经威震璃月、如今却已式微的「古华派」，凭借惊人的悟性参透古华派秘传的「裁雨留虹」真意，在藏书阁与山林间苦练剑法。在《江湖不问出处》中，面对觊觎隐士常九爷孤本《神霄折戟录》的[[愚人众]]与不法商贾，行秋不动声色地借飞云商会的商道脉络与自身的侠客谋略设局破敌，既守住了孤本，又惩戒了奸商，展现出超越年龄的沉稳与机敏。

## 笔名「枕玉」与跨海书缘

虽然行秋的字迹在璃月港堪称「龙飞凤舞、难以辨认」（常需家仆重新誊抄），但他的文笔却极具感染力。他以「枕玉」为笔名创作的武侠小说《沉秋拾剑录》虽在讲究务实商道的璃月反响平平，飘洋过海抵达稻妻后，却经由八重堂出版、蒙德首席炼金术士阿贝多绘制插画，意外掀起席卷稻妻的阅读热潮。

在稻妻「光华容彩祭」期间，行秋以特邀作者身份秘密赴约，一边躲避狂热读者与八重神子的促狭打趣，一边与[[旅行者]]等人化解盗版书稿风波，也将璃月的侠文化播撒至异国他乡。

## 捉弄挚友的「恶趣味」与真挚情谊

在文雅守礼的外表之下，行秋颇有少年人的顽皮心性。他与驱邪方士[[重云]]是从小一起长大的至交，两人常结伴游历四方、搜寻奇闻异志。行秋深知重云「纯阳之体」畏惧辛辣与燥热，却总爱假借「妖邪出没的绝密线索」捉弄挚友，事后又会默默为重云收拾残局、备好清凉吃食。

此外，行秋与[[胡桃]]以诗文相交，与[[香菱]]共享茶点，亦是[[云堇]]戏台下的常客。他厌恶胡萝卜，却对书香与茶韵情有独钟。在他身上，商贾世家的精明与江湖侠客的赤诚达成了奇妙的平衡——正如他所信奉的「侠之大者」，真正的侠义未必在远离红尘的山巅，而在于守望身边每一个普通人的安宁。

> [!LORE]
> 古华派的传承并非单纯的武技流派，其古迹深藏于[[沉玉祝珑|沉玉谷]]的王山厅一带。随着古华派老派弟子散去，行秋与古华派秘藏之间的渊源，成为连接璃月传统江湖与当代市井的重要脉络。
`,d_=`---
id: xinyan
title: 辛焱
subtitle: 璃月摇滚乐先驱 · 燥热旋律的开拓者
englishName: Xinyan
category: characters
region: 璃月
era: 现世
status: 活跃于璃月港及提瓦特巡演舞台
aliases:
  - 摇滚乐手
  - 辛焱姐
tags:
  - 璃月
  - 摇滚乐
  - 音乐
  - 突破偏见
summary: 璃月港独一无二的摇滚乐手，将源自枫丹的新兴摇滚乐带入传统深厚的璃月市井。她以炽热的琴声与不屈的歌声反抗世俗偏见，在反差感十足的酷飒外表下，亦有一颗极富烟火气的巧手与赤诚之心。
quote:
  text: 听好了！摇滚可不是瞎吵吵，它是反抗不公、唱出心里真话的声音！
  source: 辛焱 · 角色故事
infobox:
  身份: 璃月摇滚乐手 / 乐器工匠
  音乐渊源: 师承自枫丹传入的摇滚乐风潮
  神之眼: 火（见[[神之眼]]）
  关键羁绊: "[[云堇]]（知音好友）、[[北斗]]、[[香菱]]、枫原万叶、菲谢尔、莫娜"
  初登场: 谜境悬兵（限时活动剧情）
quests:
  - name: 谜境悬兵
    type: 限时活动剧情
    role: 核心角色（与达达利亚、旅行者共探稻妻秘境）
  - name: 远海诗夏游纪·《炽烈的音乐》
    type: 限时活动剧情
    role: 主角（在金苹果群岛幻境中回顾成长经历与打破偏见的初心）
  - name: 荒泷生命摇滚虹色大巡回
    type: 限时活动剧情
    role: 特邀乐手（受邀赴稻妻同台献艺）
references:
  - label: 中文原神Wiki - 辛焱
    url: https://wiki.biligame.com/ys/辛焱
  - label: Genshin Impact Wiki - Xinyan
    url: https://genshin-impact.fandom.com/wiki/Xinyan
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 以反叛之声唤醒传统港城

在推崇戏曲雅乐与丝竹古调的璃月港，「摇滚乐」曾是一种被长辈与保守民众视作「吵闹异端」的外来曲风。辛焱自幼便因小麦肤色、凌厉眉眼与直爽性格屡屡遭受邻里非议，父母也曾试图让她放下乐器、循规蹈矩地学习传统女红。然而在偶然听见从枫丹传入的摇滚乐后，辛焱彻底找到了灵魂的共鸣。

她亲手打造吉他与鼓具，四处向总务司申请演出许可，哪怕场地被安排在荒郊野外、台下观众寥寥无几，甚至演出屡屡因烟火特效而被千岩军叫停，她依然用最滚烫的热情点燃每一场表演。在金苹果群岛的幻境《炽烈的音乐》中，辛焱坦然面对童年被质疑的记忆，并用一场震撼山海的演奏证明：真正动人的音乐从不被出身与偏见定义。

## 酷飒外表下的温柔巧手

虽然舞台上的辛焱总是火力全开、气场十足，甚至时常把不谙世事的小孩吓哭，但私底下的她却是璃月港有名的「全能巧手」。为了证明自己不是「只顾着玩闹的叛逆女孩」，辛焱将厨艺、刺绣、缝纫与木工都练得炉火纯青——她能缝出精致可爱的布偶，能做一手地道家常菜，也常帮街坊邻居修缮器物。

这种毫无架子的侠气与真诚，让她结交了遍布提瓦特的挚友。南十字船队大姐头[[北斗]]最爱在甲板上听她弹唱；[[香菱]]常把她的热血舞台当作研发新菜的灵感源泉；而她与云翰社名角[[云堇]]更是一对跨越雅俗界限的忘年知音——两人一动一静、一戏一歌，时常在后台切磋乐理，甚至在海灯节上实现了传统璃月戏曲与现代摇滚乐的惊艳合演。

## 跨越国界的巡演足迹

辛焱从未将自己的音乐局限于吃虎岩的一隅。她曾受邀前往稻妻筹办演出，阴差阳错卷入秘境「诀箓阴阳寮」的冒险，与式大将、[[旅行者]]并肩作战；此后又随海风踏上金苹果群岛与枫丹乐坛，将璃月式的豪迈与炽热注入提瓦特的摇滚浪潮之中。对辛焱而言，只要还有人被陈规压抑着心声，她的琴弦就永远不会停歇。

> [!LORE]
> 辛焱与[[云堇]]在海灯节合作演出的《灼灼》等曲目，象征着璃月文化在步入「人治时代」后的开放与包容——古老的传统并非僵化的教条，而是能与外来新潮碰撞出崭新生命力的活水。
`,g_=`---
id: yae-miko
title: 八重神子
subtitle: 鸣神大社宫司 · 白辰血脉的大妖狐
englishName: Yae Miko
category: characters
region: 稻妻
era: 约五百年前至今
status: 现世活跃（执掌鸣神大社与八重堂）
aliases:
  - 宫司大人
  - 屑狐狸
  - 浮世笑百姿
tags:
  - 稻妻
  - 鸣神大社
  - 妖狐
  - 神之心
featured: false
summary: 稻妻鸣神大社现任宫司兼「八重堂」总编，身负白辰血脉的五百岁仙狐。既是雷电影最为信赖的挚友与眷属，也是幕后推动旅行者唤醒一心净土的关键推手；看似慵懒狡黠、热衷戏弄世人与追读轻小说，实则深情重义。
quote:
  text: 世间万象如梦泡影，既然来了这一遭，总得找点乐子才不虚此行呀。
  source: 八重神子 · 仙狐之章
infobox:
  身份: 鸣神大社宫司 / 八重堂总编 / 雷神眷属
  种族: 仙狐（白辰血脉妖族）
  神之眼: "雷（见[[神之眼]]）"
  曾保管神器: "雷神[[神之心]]（后用以从「散兵」手中换回[[旅行者]]性命）"
  关键羁绊: "[[雷电影]]、[[雷电真与稻妻旧友|狐斋宫]]、[[旅行者]]、[[五郎]]、[[梦见月瑞希]]、有乐斋"
  初登场: 第二章·第一幕《不动鸣神，恒常乐土》
quests:
  - name: 第二章·第三幕《千手百眼，天下人间》
    type: 魔神任务
    role: 核心幕后推手（特训旅行者、以神之心救人、唤醒一心净土中的影）
  - name: 仙狐之章·第一幕《鸣神御撰祈愿祭》
    type: 传说任务
    role: 主角（轻小说热潮与百鬼夜行，送别大妖怪有乐斋残魂）
  - name: 天下人之章·第二幕《须臾百梦》
    type: 传说任务
    role: 关键协助者（守护意识空间、见证雷电真留下的神樱树真相）
references:
  - label: 中文原神Wiki - 八重神子
    url: https://wiki.biligame.com/ys/%E5%85%AB%E9%87%8D%E7%A5%9E%E5%AD%90
  - label: Genshin Impact Wiki - Yae Miko
    url: https://genshin-impact.fandom.com/wiki/Yae_Miko
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 白辰仙狐与五百年的守望

八重神子出身稻妻古老的狐妖名门「白辰一族」。五百年前，当[[雷电影]]尚与姐姐雷电真以及白辰大妖[[雷电真与稻妻旧友|狐斋宫]]等旧友共饮月下时，神子还只是依偎在狐斋宫身旁、懵懂娇小的幼狐。

[[坎瑞亚]]灾变降临后，狐斋宫为守护稻妻而被漆黑污秽吞噬（其执念化作了[[神樱大祓]]中的[[花散里]]），雷电真亦溘然长逝。年轻的八重神子接过了鸣神大社宫司的重任，并替决意将意识封入「一心净土」的[[雷电影]]保管了雷神[[神之心]]。此后的五百年间，她一边守护鸣神大社与神樱树，一边以创办轻小说出版社「八重堂」、品尝油豆腐、戏弄众生（尤其是[[五郎]]）来排遣漫长狐生的寂寞。

## 唤醒「一心净土」的破局者

尽管神子嘴上常调侃[[雷电影]]是个「把自己关在房间里闹别扭的小女孩」，但深知影内心伤痛的她，从未放弃将这位昔日挚友拉回人间。眼狩令爆发后，神子敏锐地意识到，身具异界变数的[[旅行者]]正是打破静止「永恒」的唯一钥匙。

在魔神任务《千手百眼，天下人间》中，神子展现出令人叹服的胆识与谋略：
- 当旅行者在邪眼工厂被[[流浪者|散兵]]以魔神残渣毒气放倒时，神子果断交出保管了数百年的雷神[[神之心]]，毫不犹豫地换回了旅行者的性命（在她眼中，与神明早已断联的神之心远不如唤醒影的希望珍贵）；
- 她亲自对旅行者进行「反雷电将军特训」，并暗中联络社奉行、[[九条裟罗]]与反抗军共同撕开愚人众与九条家的阴谋；
- 最终，她借御守进入一心净土，将稻妻万民汇聚于「千手百眼神像」上的万千愿望注入战场，亲手点破影逃避失去的执念，令影重新正视稻妻的当下与未来。

## 浮世百戏与对故人的深情

世人眼中的宫司大人总是笑意盈盈、深不可测，仿佛对一切世俗纠葛都只当看戏。然而在传说任务《鸣神御撰祈愿祭》中，当神秘轻小说引发百鬼夜行异象时，神子借机主持了盛大的「鸣神御撰祈愿祭」，只为送别昔日妖族前辈「有乐斋」残留人世的最后一缕执念。

月下起舞、神乐铃响之际，这位活了五百年的大妖狐流露出罕见的柔和与追思。正因亲历过妖族鼎盛时代的凋零与旧友的别离，她才比任何人都更懂得珍惜眼前鲜活的人间烟火，也因此与同样背负过往的旧识（如食梦貘[[梦见月瑞希]]）之间维系着微妙而长久的羁绊。
`,p_=`---
id: yanfei
title: 烟绯
subtitle: 璃月港知名律法咨询师 · 智明仙兽半仙
englishName: Yanfei
category: characters
region: 璃月
era: 现世
status: 活跃于璃月港律法咨询界
aliases:
  - 烟绯小姐
  - 璃月第一律法咨询师
tags:
  - 璃月
  - 半仙
  - 律法
  - 契约
  - 尘歌壶
summary: 璃月港首屈一指的律法咨询师，父亲为仙兽「智明」、母亲为人类商贾。身为生于和平年代的半仙，她从未与岩王帝君签下护法契约，而是选择用滚瓜烂熟的璃月律法守护市民权益，过着自由自在的市井生活。
quote:
  text: 律法既是约束，亦是保护。只要把每一条细则都吃透，就能帮大家守住最公平的结果！
  source: 烟绯 · 角色故事
infobox:
  身份: 律法咨询师 / 半仙（智明仙兽血脉）
  神之眼: 火（见[[神之眼]]）
  仙家渊源: 未曾签下护法契约的和平年代半仙
  关键羁绊: "萍姥姥（长辈）、[[凝光]]、[[甘雨]]、[[魈]]、[[夜兰]]、[[旅行者]]"
  初登场: 世界任务《翠石砌玉壶》
quests:
  - name: 翠石砌玉壶
    type: 世界任务
    role: 主角（以律法斡旋翠玦玉纠纷，并引荐萍姥姥赠予旅行者「尘歌壶」）
  - name: 间章·第二幕《危途疑踪》
    type: 魔神任务
    role: 关键角色（追查先辈遗嘱而误入层岩巨渊底层太威仪盘，凭过人机智协助破局）
references:
  - label: 中文原神Wiki - 烟绯
    url: https://wiki.biligame.com/ys/烟绯
  - label: Genshin Impact Wiki - Yanfei
    url: https://genshin-impact.fandom.com/wiki/Yanfei
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 未签契约的和平年代半仙

在璃月漫长的历史中，几乎所有仙人与半仙都曾与岩王帝君[[钟离|摩拉克斯]]签下守护璃月的契约。然而烟绯是个罕见的例外——她出生于魔神战争早已远去的和平年代，父亲是通晓明辨之道的仙兽「智明」，母亲则是精明豁达的人类商人。在烟绯成年后，这对恩爱的父母便放心将女儿托付给好友萍姥姥照料，双双云游四海去了。

正因从未背负沉重的古契，烟绯身上丝毫没有[[甘雨]]那般的千年身份焦虑，也不同于[[魈]]的孤寂隐忍。她大大方方地顶着一对鹿角般的仙兽特征穿梭于璃月港的大街小巷，将「快乐地生活下去」视为父亲留给自己唯一的叮嘱。

## 契约之国的「活律典」

在「以契约立国」的璃月港，商业往来繁复庞杂，法典条文浩如烟海。烟绯凭借过目不忘的惊人记忆力与敏锐的逻辑思辨，将整部《璃月律法》及其历代修订细则倒背如流。她并非刻板僵化的教条主义者，而是深谙「律法条文之外，尚有人情公道」的务实派。

无论是帮[[旅行者]]与萍姥姥解决翠玦玉商贸纠纷、顺利牵线促成「尘歌壶」之缘，还是在商贾欺诈、遗产继承、雇佣纠纷中为弱势者据理力争，烟绯总能在条文缝隙间找到最合理的解法，也因此令擅长钻律法空子的奸商闻风丧胆，甚至连「天权星」[[凝光]]在修订商法时，都对这位犀利的年轻咨询师颇为赏识。

## 层岩绝地中的冷静头脑

在魔神任务间章《危途疑踪》中，烟绯为了替委托人调查一份跨越五百年的先祖遗嘱，阴差阳错地与[[夜兰]]、荒泷一斗、久岐忍、[[旅行者]]一同跌入[[层岩巨渊]]最深处的神秘空间「太威仪盘」。面对诡谲莫测的时空幻境、频频内讧的同伴以及随时可能吞噬众人的深渊险境，烟绯展现出极佳的临场镇定与分析力，多次以清晰的推理梳理线索、缓和夜兰与一斗之间的紧张气氛，成为小队平安脱困的关键智囊。

> [!LORE]
> 烟绯常说自己的梦想是「有朝一日璃月不再需要律法咨询师」，因为那意味着所有人都自觉遵守公平与契约。从古老的「神明契约」演进为现代的「成文律法」，烟绯恰是璃月法治精神薪火相传的生动写照。
`,y_=`---
id: yaoyao
title: 瑶瑶
subtitle: 歌尘浪市真君关门弟子 · 仙家宠爱的「小大人」
englishName: Yaoyao
category: characters
region: 璃月
era: 现世
status: 随师父萍姥姥修行，常帮甘雨处理日常琐事
aliases:
  - 小瑶瑶
  - 玲珑玉芽
tags:
  - 璃月
  - 仙家弟子
  - 萍姥姥
  - 月桂
summary: 歌尘浪市真君（萍姥姥）门下最年幼的关门弟子，也是香菱的小师妹。生于轻策庄附近农家的她心性纯善、极其早熟体贴，常像「小大人」一样照顾身边每一个人，深受璃月众仙宠爱，随身携带着留云借风真君为她特制的机关「月桂」。
quote:
  text: 饭要按时吃，觉要好好睡，出门在外可不能光顾着冒险忘了照顾自己呀！
  source: 瑶瑶 · 角色语音
infobox:
  身份: 歌尘浪市真君（萍姥姥）关门弟子 / 月海亭临时小助手
  神之眼: 草（见[[神之眼]]）
  仙家机关: 「月桂」（由[[闲云|留云借风真君]]亲手打造，用于守护瑶瑶）
  关键羁绊: "萍姥姥（师父）、[[香菱]]（师姐）、[[甘雨]]、[[七七]]（挚友）、[[闲云]]、[[钟离]]"
  初登场: 磬弦奏华夜·《海灯节》
quests:
  - name: 磬弦奏华夜·《海灯节》
    type: 限时活动剧情
    role: 关键角色（陪同萍姥姥、旅行者与众仙友共赴海灯节，见证仙人旧忆与尘世新篇）
references:
  - label: 中文原神Wiki - 瑶瑶
    url: https://wiki.biligame.com/ys/瑶瑶
  - label: Genshin Impact Wiki - Yaoyao
    url: https://genshin-impact.fandom.com/wiki/Yaoyao
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 众仙掌心的「玲珑玉芽」

瑶瑶出身于璃月轻策庄一带的寻常农家，自幼便展现出远超同龄孩童的灵气与善心。因为与仙家有缘，她被「歌尘浪市真君」萍姥姥收为关门弟子，成为[[香菱]]的小师妹。

在向来威严孤高的璃月三眼五显仙人圈子里，年幼懂事的瑶瑶是独一无二的「团宠」。削月筑阳真君、理水叠山真君等老牌仙人见了她总是慈眉善目；素来口硬心软的[[闲云|留云借风真君]]更是生怕这位小丫头在野外遇险，特意耗费心血打造了一只外形酷似小兔子的仙家机关——**「月桂」**赠予她防身。就连常年隐居人间、见惯沧海桑田的[[钟离]]，提及瑶瑶时亦对她的纯良心性赞不绝口。

## 操心一切的温柔「小大人」

尽管年纪尚小，瑶瑶却有着惊人的自理能力与细心。因为担心[[甘雨]]姐姐在月海亭忙于公务忘记吃饭或午睡受凉，瑶瑶时常主动去月海亭帮忙整理琐事、监督饮食起居；因为知道好友[[七七]]记性不好、怕她独自采药迷路，瑶瑶总是细心地为她留好路标、备好零嘴；就连[[北斗]]的南十字船队出海前，瑶瑶也常跑去码头叮嘱水手们注意寒暖。

她的温柔从不显得刻意或娇纵，而是源自对世间万物发自内心的珍视——哪怕是山间一株不起眼的草药、路边一只受惊的小兽，在她眼中都值得被温柔以待。

## 串联仙境与市井的温暖纽带

在《磬弦奏华夜》海灯节剧情中，瑶瑶宛如一根轻柔的丝线，将绝云间隐居的众仙、萍姥姥昔日与归终（详见[[归终与若陀龙王]]）的尘封旧忆，以及璃月港如今热热闹闹的市井人情自然地串联起来。她既能听懂老一辈仙人话语间的苍凉感慨，又用孩童般纯粹的生机与活力，让历经数千年沧桑的仙人们真切感受到：人间的新一代正在茁壮成长，璃月的未来一片光明。

> [!LORE]
> 瑶瑶随身携带的仙家机关「月桂」堪称留云借风真君机关造诣与温情一面的结晶——它不仅能替瑶瑶分担日常劳务，一旦瑶瑶遭遇危险便会立刻启动护主机制，是众仙将人间晚辈视若珍宝的无声明证。
`,b_=`---
id: yelan
title: 夜兰
subtitle: 总务司神秘情报官 · 幽谷生兰
englishName: Yelan
category: characters
region: 璃月
era: 现世
status: 活跃于璃月暗面情报网，直属天权星凝光
aliases:
  - 岩上茶室老板
  - 兰生幽谷
tags:
  - 璃月
  - 情报官
  - 奇门世家
  - 层岩巨渊
  - 愚人众
summary: 自称任职于璃月总务司、实则行踪诡秘且直属于天权星凝光的顶级情报官。出身古老的奇门术士世家，先祖伯阳曾于五百年前与护法夜叉浮舍同赴层岩巨渊绝地；她擅长以身入局、与愚人众暗中周旋，甚至夺走了执行官「富人」的珍稀白毛大衣。
quote:
  text: 骰子一旦掷出，就别指望靠运气全身而退——当然，出千是我最拿手的把戏。
  source: 夜兰 · 角色故事
infobox:
  身份: 直属凝光的特别情报官 / 岩上茶室幕后主人
  神之眼: 水（见[[神之眼]]）
  家族传承: 奇门术士世家（先祖伯阳曾参与五百年前层岩巨渊之战）
  关键羁绊: "[[凝光]]（直属上司）、[[魈]]、[[烟绯]]、[[愚人众|愚人众「富人」潘塔罗涅]]（死敌）、[[旅行者]]"
  初登场: 间章·第二幕《危途疑踪》
quests:
  - name: 间章·第二幕《危途疑踪》
    type: 魔神任务
    role: 核心主角（深入层岩巨渊底层太威仪盘，揭开先祖伯阳与浮舍并肩赴死的五百年秘辛）
  - name: 幽客之章·第一幕《棋生断处》
    type: 传说任务
    role: 主角（布局钓鱼，挫败愚人众借七星候补「天枢」之位渗透璃月的阴谋）
references:
  - label: 中文原神Wiki - 夜兰
    url: https://wiki.biligame.com/ys/夜兰
  - label: Genshin Impact Wiki - Yelan
    url: https://genshin-impact.fandom.com/wiki/Yelan
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 幽谷暗线与岩上茶室之主

在璃月总务司的名录上，「夜兰」的名字仿佛一片迷雾——无人见过她按时点卯，也没有几人知晓她真正的职权范围。实际上，她直接向「天权星」[[凝光]]汇报，掌控着遍布璃月乃至跨国界的地下情报网络，平日里则以「岩上茶室」幕后老板的身份周旋于三教九流之间。

夜兰极度擅长乔装易容、审讯博弈与反间计，行事风格凌厉果决、不拘小节，甚至带着几分赌徒般的冷峻与从容。她曾单枪匹马截胡[[愚人众]]执行官「富人」潘塔罗涅意欲献给至冬女皇的珍稀魔兽皮草大衣，亲手改制成自己常年披在肩头的标志性外套，也因此与愚人众结下了极深的暗战梁子。

## 奇门先祖与层岩绝地

夜兰出身于世代隐秘守护璃月的奇门术士家族，其左腕佩戴着祖传的「幽兰」奇门镯（成对法器，另一只曾于五百年前遗失）。在早年的一次深渊剿灭任务中，年轻气盛的夜兰曾因冒进导致整支小队除她之外全员覆没，这场惨痛的教训让她彻底收起锋芒，立誓绝不让同伴重蹈覆辙，也养成了独自承担最危险任务的习惯。

在魔神任务间章《危途疑踪》中，夜兰追踪奇门遗迹深入[[层岩巨渊]]最深处的神秘空间「太威仪盘」。在与[[魈]]、[[烟绯]]、荒泷一斗及[[旅行者]]共同脱困的过程中，夜兰终于查明了五百年前[[坎瑞亚]]灾变时期的家族隐秘：她的先祖**伯阳**当年正是为了封锁深渊魔物，与[[五夜叉与业障|护法夜叉]]大哥「浮舍」自愿留守绝地、以身殉道。知晓先祖并非疯狂失踪而是以大义换取苍生安宁后，困扰夜兰家族五百年的心结终于得以释怀。

## 棋生断处的守望者

尽管平日里习惯戴着游刃有余的假面、嗜辣如命以刺激神经保持警觉，夜兰内心深处却有着极其强烈的责任感。在传说任务《棋生断处》中，面对[[愚人众]]企图借「天枢星」继任之争安插棋子、动摇璃月七星根基的阴谋，夜兰巧妙设局「请君入瓮」，既肃清了内患，又以不着痕迹的方式守住了璃月政局的平稳。正如幽谷之兰，她无需站在聚光灯下接受喝彩，只在暗夜中静静剪除一切威胁璃月的荆棘。

> [!LORE]
> 夜兰肩头那件白毛大衣不仅是一件战利品，更象征着璃月与至冬[[愚人众]]之间无声的暗战前线——「富人」曾设计毁掉夜兰珍视的一只祖传手镯，夜兰便以其人之道还治其人之身，劫走他的珍稀贡品大衣披于肩头，以此作为无声的宣战。
`,v_=`---
id: yoimiya
title: 宵宫
subtitle: 长野原烟花店现任店主 · 稻妻「夏祭的女王」
englishName: Yoimiya (Naganohara Yoimiya)
category: characters
region: 稻妻
era: 现世
status: 现世活跃（经营长野原烟花店）
aliases:
  - 夏祭的女王
  - 长野原宵宫
tags:
  - 稻妻
  - 烟花
  - 须臾与永恒
  - 眼狩令
featured: false
summary: 稻妻「长野原烟花店」现任店主，热情开朗、充满童心的烟花职人。她相信转瞬即逝的烟花能将人们最珍贵的心愿与回忆留在心底，这份炽热的「须臾」恰与稻妻昔日冰冷的「永恒」形成深刻对照。
quote:
  text: 烟花易逝，人情长存。只要还记得那份感动，烟花就永远不会熄灭。
  source: 宵宫 · 琉金之章
infobox:
  身份: 长野原烟花店现任店主 / 烟花工匠
  家族: 父亲长野原龙之介（前任店主）
  神之眼: "火（曾将其当作点烟花的打火石使用，见[[神之眼]]）"
  核心象征: 绚烂须臾、人情温度、守护童心
  关键羁绊: "长野原龙之介、[[旅行者]]、[[神里绫华]]、[[纳西妲]]、阿文"
  初登场: 第二章·第一幕《不动鸣神，恒常乐土》
quests:
  - name: 第二章·第一幕《不动鸣神，恒常乐土》
    type: 魔神任务
    role: 关键盟友（协助营救正胜师傅）
  - name: 琉金之章·第一幕《如梦似幻的炽夏》
    type: 传说任务
    role: 主角（借烟花化解朔次郎与庆次郎的恩怨）
  - name: 琉金之章·第二幕《星拾之旅》
    type: 传说任务
    role: 主角（远赴须弥追寻流星雨，守护女孩阿文的梦境）
references:
  - label: 中文原神Wiki - 宵宫
    url: https://wiki.biligame.com/ys/%E5%AE%B5%E5%AE%AB
  - label: Genshin Impact Wiki - Yoimiya
    url: https://genshin-impact.fandom.com/wiki/Yoimiya
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 花见坂的太阳与长野原烟花

宵宫是稻妻城花见坂「长野原烟花店」的现任店主，与听觉受损却依旧乐观豁达的父亲长野原龙之介相依为命。她性格豪爽话多、毫无架子，既是街坊邻居最信赖的帮手，也是孩子们眼中能讲出无数奇思妙想的「大姐姐」。

在宵宫手中，烟花绝非普通的节庆玩物。长野原家有一个代代相传的传统：客人在定制烟花后，会拿到一张记录配方的「烟花单」，无论相隔多少年，只要拿着单子回来，便能重现当年那一朵独一无二的夜空之花。对宵宫而言，**每一枚烟花都封装着一段人情与承诺**。甚至在获得火元素[[神之眼]]之初，单纯的她还曾将其当作好用的点烟花工具，直到明白其承载着「守护大家笑容」的炽热愿望。

## 以「须臾」反衬「永恒」

在[[雷电影|雷电将军]]推行静止「永恒」与眼狩令的压抑岁月中，宵宫代表了稻妻最鲜活的民间生命力。尽管烟花绽放于一瞬、与「永恒」截然相反，但宵宫坚信，那些在夜空中盛开过的光芒会永远留在观看者的记忆里，这正是凡人对抗时间与遗忘的方式（也隐隐呼应了初代雷神[[雷电真与稻妻旧友|雷电真]]珍视的「须臾」之美）。

眼狩令期间，她冒着触犯天领奉行法度的风险，暗中为逃避追捕的同胞藏匿[[神之眼]]，并与能工巧匠正胜师傅合作制作以假乱真的仿品。在《不动鸣神，恒常乐土》中，她与[[旅行者]]携手闯入町奉行所牢狱营救正胜；在传说任务《如梦似幻的炽夏》里，她则用一枚承载旧日友谊的烟花，让因锁国令与立场对立而反目的海乱鬼朔次郎与幕府武士庆次郎得以在离别前重归于好。

## 跨越国界的须弥流星雨

锁国令解除后，宵宫踏上了前往须弥的旅程，并在传说任务《星拾之旅》中谱写了一段跨越国界的温情篇章。在须弥城，她结识了因双腿不便而无法亲眼仰望流星雨的少女阿文。

在[[纳西妲]]的暗中相助下，宵宫与[[旅行者]]带着阿文进入了一片由兰那罗与童真构筑的纯净梦境。在梦境的辽阔夜空中，巨大的「流星雨」自星海坠落，阿文不仅在梦中重新奔跑起来，更与宵宫一同仰望了世间最绚烂的星河。这一幕让宵宫深刻体会到：无论在稻妻还是须弥，人们仰望星火与烟花时的感动始终相通。
`,k_=`---
id: yunjin
title: 云堇
subtitle: 云翰社当家名角 · 璃月戏曲革新者
englishName: Yun Jin
category: characters
region: 璃月
era: 现世
status: 现任璃月戏社「云翰社」当家兼编剧
aliases:
  - 云先生
  - 云老板
  - 云翰社当家
tags:
  - 璃月
  - 璃月戏
  - 云翰社
  - 神女劈观
  - 艺术
summary: 璃月著名戏社「云翰社」的当家名角兼剧作家，嗓音甜美清亮、扮相端庄华美，被戏迷尊称为「云先生」。她既恪守梨园古韵，又敢于以凡人视角改编神魔旧戏，其代表作《神女劈观》令申鹤往事响彻璃月港；私下里则是一位热爱摇滚乐的率真少女。
quote:
  text: 曲高未必人不识，自有知音和清词。戏台虽小，装得下的却是千秋万代的人心。
  source: 云堇 · 《神女劈观》及角色故事
infobox:
  身份: 云翰社当家名角 / 戏曲剧作家
  神之眼: 岩（见[[神之眼]]）
  代表剧目: 《神女劈观》《海天一色》等
  关键羁绊: "[[申鹤]]、[[辛焱]]（音乐知音）、[[行秋]]、[[钟离]]、[[旅行者]]"
  初登场: 间章·第一幕《风起鹤归》
quests:
  - name: 间章·第一幕《风起鹤归》
    type: 魔神任务
    role: 关键角色（追寻《神女劈观》原型真相，于群玉阁盛典登台献艺）
  - name: 邀约事件·第五辑《弦歌知雅意》
    type: 邀约事件
    role: 主角（展现舞台背后面对戏迷压力与严苛自律的真实自我）
references:
  - label: 中文原神Wiki - 云堇
    url: https://wiki.biligame.com/ys/云堇
  - label: Genshin Impact Wiki - Yun Jin
    url: https://genshin-impact.fandom.com/wiki/Yun_Jin
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 梨园世家与《神女劈观》的诞生

云堇生于声名显赫的璃月梨园世家，父亲是知名剧作家，母亲是风华绝代的名角，家中世代经营的「云翰社」乃是璃月戏坛的翘楚。耳濡目染之下，云堇自幼便展现出惊人的戏曲天赋，无论是念白唱腔、身段武打还是剧本编撰，皆臻至化境，年纪轻轻便以「云先生」的尊称享誉全城，每逢在「和裕茶馆」登台，必是座无虚席。

然而云堇并未止步于复刻古人的陈年旧戏。传统璃月戏大多歌颂仙神魔怪的威严，但在步入「人治时代」后，云堇敏锐地意识到，属于凡人的勇气与悲欢同样值得被写进戏文。在魔神任务间章《风起鹤归》中，为了还原父亲留下的残本《神女劈观》背后的真实故事，云堇随[[旅行者]]与[[申鹤]]深入荒村追查旧案，最终在重建的群玉阁之上，以一曲荡气回肠的新编《神女劈观》唱响了申鹤冲破宿命、护佑苍生的传奇，成为璃月戏曲史上的传世佳话。

## 端庄名角的「反差」热爱

在戏迷和长辈眼中，云堇总是举止优雅、温婉大方，宛如从古画中走出的大家闺秀。然而一旦卸下沉重的戏服与头面，私底下的云堇却藏着一份令长辈们大跌眼镜的秘密爱好——她极其痴迷于[[辛焱]]热烈奔放的**摇滚乐**。

为了不被严格的社团前辈发现，云堇时常悄悄乔装溜到码头或郊外，挤在人群中为辛焱的演出欢呼喝彩。两人虽分属典雅古戏与前卫摇滚两个看似截然相反的领域，却因对音乐纯粹的热爱而成为推心置腹的挚友，更在海灯节舞台上打破门户之见，促成传统戏腔与摇滚鼓点的跨界共鸣。

## 守正出新的文化传承者

除了演戏与写词，云堇也是个爱品尝各式饮品（为了保护嗓子不得不克制饮食）、爱与[[行秋]]探讨话本故事的灵动少女。就连见多识广的往生堂客卿[[钟离]]，亦是和裕茶馆的常客，对云先生的唱念做打赞不绝口。在神治落幕后的璃月港，云堇以一腔清越戏韵，将古老的传说与当下的凡人故事编织成永不落幕的艺术画卷。

> [!LORE]
> 《神女劈观》的剧情暗合了璃月核心主题的变迁：旧版民间传说将孤女塑造成高高在上、不近人情的「神女」，而云堇与[[旅行者]]共同改写的新版结局，则将「神女」请回人间烟火——正如璃月从仰望神迹走向珍视凡人本身。
`,__=`---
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
`,E_=`---
id: zibai
title: 兹白
subtitle: 传说中的白马仙人 · 琅玕古国社稷神
englishName: Zibai
category: characters
region: 璃月
era: 远古月神时代至今
status: 历经「斩三尸」之劫后重临尘世
aliases:
  - 白马仙人
  - 金瞳白马
  - 琅玕社稷神
  - 岁月之母之女（古籍别称）
tags:
  - 璃月
  - 仙人
  - 白马仙人
  - 琅玕古国
  - 月神时代
  - 竹林月夜
summary: 璃月古老传说《竹林月夜》中记载的「白马仙人」，亦是远古文明「琅玕古国」的社稷神。她源自遥远的远古月神时代，曾因试图拯救覆灭在即的琅玕文明而触怒高天、遭受神魂三分的「斩三尸」之罚，承载着远古月光与失落文明的深沉记忆。
quote:
  text: 曾有金瞳白马踏月而来，听尽竹海清风，也见证了古国倾覆与三星陨落。
  source: 璃月古籍《竹林月夜》及传说逸闻
infobox:
  身份: 白马仙人 / 远古琅玕古国社稷神
  时代渊源: 远古三月女神时代、琅玕古国时期
  宿命劫难: 因逆天救世受罚，神魂一分为三（「斩三尸」）
  关键羁绊: "[[钟离]]（古老旧识）、远古三月女神、琅玕古国先民、[[旅行者]]"
  相关典籍: 《竹林月夜》《绝云纪闻》
quests:
  - name: 璃月远古仙灵与海灯节秘辛篇章
    type: 传说与限时剧情
    role: 核心角色（揭开白马仙人真名「兹白」、琅玕古国兴衰及斩三尸之谜）
references:
  - label: 中文原神Wiki - 兹白
    url: https://wiki.biligame.com/ys/兹白
  - label: Genshin Impact Wiki - Zibai
    url: https://genshin-impact.fandom.com/wiki/Zibai
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 竹林月夜中的「金瞳白马」

早在璃月港建立数千年之前，轻策山麓与竹海深处便流传着关于「白马仙人」的神秘传说。收录于璃月民间故事集《竹林月夜》中的逸闻曾描述：在月色如水的竹林深处，偶有身着素白霓裳、生着璀璨金瞳的仙人现身，向迷途旅人讲述遥远得连岩王帝君也尚未登临神座的太古往事——关于曾悬挂于天穹的**「三月女神」**（艾莉亚、桑娜塔、卡农），以及她们彼此倾轧、最终陨落破碎的哀歌。

这位隐匿于无数古籍碎片与童谣背后的白马仙人，其真名正是**「兹白」**。相较于魔神战争时期崛起的三眼五显仙人，兹白的出身远为古老，堪称提瓦特「月神时代」与远古仙灵文明留存于璃月大地的活化石。

## 琅玕古国与「斩三尸」之罚

在尘世七执政秩序确立之前的远古纪元，璃月大地曾矗立着辉煌一时的古文明——**「琅玕古国」**，而兹白正是庇护那片土地与子民的社稷神。她见证了先民在月光下筑城耕作、仰望星空，也目睹了灭顶天灾降临古国、文明沦为断壁残垣的残酷终局。

不忍坐视子民与古国彻底湮灭于历史尘埃，兹白毅然试图逆转既定天命以拯救琅玕文明。然而违逆高天秩序之举招致了严酷惩戒：她的神魂被迫一分为三，承受名为**「斩三尸」**的残酷割裂——原本完整的仙神本源化作三道各自流散、承载不同执念与记忆的残魂，在漫长的岁月里沉眠或漂泊于竹林幻梦与时光裂隙之中。

## 跨越万古的归来与见证

即便历经数千年光阴冲刷与[[磨损]]，琅玕古国的名讳早已消散在凡人的记忆里，兹白残存于天地间的印记却从未彻底断绝。她的典故散落于轻策竹林的古老歌谣、[[沉玉祝珑|沉玉谷]]与绝云间的遗迹碑文之中，就连历经六千年岁月的[[钟离]]，提及这位比璃月建国更为久远的古老仙人时，亦怀有一份跨越时代的敬重与唏嘘。

当散落的残魂跨越漫长孤寂再度重逢于现世，重踏人间的兹白不仅补全了提瓦特上古历史中关于「月神时代」与「远古古国」的关键拼图，也以历经万古沧桑的金瞳，静静注视着如今不再依赖神明、由凡人亲手点亮灯火的崭新璃月。

> [!LORE]
> 兹白串联起了《原神》世界观中两条极为深邃的远古暗线：一是《竹林月夜》中早已埋下伏笔的「三月女神」与「白马仙人」传说；二是先于归离原与璃月港存在的远古文明「琅玕古国」及其与高天法则（见[[天理与四影]]）之间的冲突，具有极高的提瓦特上古史考据价值。
`,N_=`---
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
`,S_=`---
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
`,w_=`---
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
`,x_=`---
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
`,A_=`---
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
`,T_=`---
id: hexenzirkel
title: 魔女会
subtitle: 举行「世界树探秘」的传奇魔女茶会 · 跨越凡尘与高天法则的神秘结社
englishName: Hexenzirkel
category: concepts
region: 提瓦特全域
era: 远古结社延续至今
status: 依然活跃（成员各自行走于提瓦特与世界边界）
aliases:
  - Hexenzirkel
  - 世界树探秘魔女团
tags:
  - 魔女会
  - 世界树
  - 炼金术
  - 占星术
  - 提瓦特秘闻
featured: true
summary: 由「长老」艾莉丝等人牵头组建的神秘女性组织，汇集了提瓦特在炼金术、占星术、童话创世与预言等领域的顶尖天才。她们表面上举办优雅的空中茶会，实则深入探秘世界树、维护世界边界，并深刻影响了蒙德、枫丹乃至整个提瓦特的命运。
quote:
  text: 魔女们的茶会总是伴着优雅的茶香、危险的秘辛，以及绝不熄灭的炉火。
  source: 风花节密语 · 魔女会茶会纪事
infobox:
  创始人与长老: "[[艾莉丝]]（代号 A）"
  核心成员: "A [[艾莉丝]]、R [[莱茵多特]]、B 芭比洛斯、N 尼可·莱恩、M 安德斯多特、J 艾雯若娜、O 奥克塔维亚"
  主要活动: "「[[世界树]]探秘」、茶会议事、守护世界边界、编织童话秘境"
  历史渊源: "曾向风神[[温迪]]发起挑战，最终以音乐与和平缔结盟约"
  相关角色: "[[可莉]]、[[阿贝多]]、[[杜林]]、[[莫娜]]、[[温迪]]、[[流浪者]]"
references:
  - label: 中文原神Wiki - 魔女会
    url: https://wiki.biligame.com/ys/%E9%AD%94%E5%A5%B3%E4%BC%9A
  - label: Genshin Impact Wiki - Hexenzirkel
    url: https://genshin-impact.fandom.com/wiki/Hexenzirkel
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 空中茶会与七位代号魔女

**魔女会**（Hexenzirkel）是提瓦特最神秘也最具影响力的非官方组织之一。成员皆为才华横溢、掌握超凡学识或古老秘术的女性，她们在提瓦特与天空之间的孤岛举办茶会，以各自名字的首字母作为代号相互称呼：

- **A — [[艾莉丝]]（Alice）**：魔女会「长老」，无所不能的冒险家、炼金术士与世界边界守护者，也是[[可莉]]的母亲、《提瓦特游览指南》的作者。
- **R — [[莱茵多特]]（Rhinedottir）**：[[坎瑞亚五罪人]]之一的「黄金」，黑土炼金术大师，创造了[[阿贝多]]、[[杜林]]与厄里那斯等生命，后与生之执政纳贝里士融合。
- **B — 芭比洛斯（Barbeloth）**：深谙水占术的传奇占星术士，也是[[莫娜]]嘴硬心软却深不可测的「老太婆」师父。她曾与艾莉丝在多领域争锋，唯独承认艾莉丝在母爱上胜过自己。
- **N — 尼可·莱恩（Nicole）**：被称为「永不迷失的向导」的先知。每当[[世界树]]发生剧烈改写或世界面临巨大转折时，她会直接在人们的脑海中发声，点破虚假的表象（如在[[流浪者]]改写世界树后以及枫丹预言前夕发声提醒[[旅行者]]）。
- **M — 安德斯多特（Andersdotter）**：虽为凡人却凭非凡笔力跻身魔女会的童话作家，著有《野猪公主》，并与艾莉丝、芭比洛斯共同创造了童话世界**「希穆兰卡」**，赋予了小杜林（见[[杜林]]）打破宿命的温柔契机。
- **J — 艾雯若娜（I. Ivanovna N.）**：曾为爱人步入婚姻并退出茶会的凡人魔女。在她年老临终时，她亲手结束重病爱人的痛苦，其传承后来延续至后世弟子（如「丝柯莱特」一脉）。
- **O — 奥克塔维亚（Octavia）**：游历群星与异界的神秘魔女，曾为提瓦特之外的见闻留下诸多回响。

## 与风神的盟约及「世界树探秘」

魔女会早年曾集结力量向蒙德的风神巴巴托斯（[[温迪]]）发起挑战。然而温迪并未以武力回应，而是用竖琴与诗歌化解了干戈。双方就此缔结了古老的盟约：魔女们不再以危险的实验危及蒙德，并在蒙德危难之时伸出援手，而蒙德也成为魔女们举办聚会与托付后辈的港湾。

她们最重要的长期事业被称为**「[[世界树]]探秘」**——深入地脉与世界记忆的尽头，研究提瓦特的真实法则、虚假之天以及世界之外的奥秘。相较于受制于国度与神座的凡俗机构，魔女会更像是一群站在命运棋盘边缘、既保持观察又偶尔落子的超然学者。

## 童话、炼金与命运的守护

尽管魔女们性格各异、行事往往带着古怪的幽默感与危险性，但她们屡次在幕后为提瓦特留下救赎的火种：
- [[艾莉丝]]将年幼的[[可莉]]托付给西风骑士团，并在每年的夏日为女儿打造海岛与乐园；
- [[莱茵多特]]在离开前将人造人[[阿贝多]]托付给艾莉丝，使其得以在蒙德学会人性与亲情；
- 魔女们联手构筑的童话国度**「希穆兰卡」**，不仅映照出提瓦特的命运隐喻，更让在雪山悲剧的魔龙[[杜林]]于童话中迎来新生与和解；
- 芭比洛斯将占星衣钵传给[[莫娜]]，尼可则屡次在世界树掩盖真相时为[[旅行者]]敲响警钟。

> [!LORE]
> 在[[世界树]]能够随意改写一切提瓦特记录的法则下，唯独**隐喻性的童话**能避开删改的浪潮——这也是魔女 M 安德斯多特以凡人之躯被魔女会敬重、以及[[纳西妲]]借童话保存[[流浪者]]记忆的深层原因。
`,z_=`---
id: house-of-the-hearth
title: 壁炉之家
subtitle: 隶属愚人众的枫丹孤儿院 · 从血腥「炉王」试炼到赤月「父亲」庇护的隐秘家族
englishName: House of the Hearth
category: concepts
region: 枫丹
era: 愚人众创立后延续至今
status: 现由「仆人」阿蕾奇诺（佩露薇利）执掌，收养并培养孤儿
aliases:
  - 壁炉之家孤儿院
  - 库嘉维娜
  - 厄月血脉
  - 赤月王朝
tags:
  - 枫丹
  - 愚人众
  - 坎瑞亚
  - 阿蕾奇诺
  - 林尼
featured: true
summary: 隶属于至冬愚人众的特殊孤儿院与情报人才培养机构，现扎根于枫丹。前任「母亲」库嘉维娜以残酷的「炉王」厮杀折磨孤儿，直至身负坎瑞亚赤月王朝「厄月血脉」的阿蕾奇诺弑母篡位成为新任「父亲」，将这里改造成虽仍严苛、却视彼此为真正家人的港湾。
quote:
  text: 倘若命运迫使我们背负诅咒，那便用这火焰烧尽过去的阴影，为家人辟出前路。
  source: 阿蕾奇诺 · 净炼火之章·第一幕《炉火熄灭之际》
infobox:
  所属阵营: "[[愚人众]]（名义上直属第四席执行官管辖）"
  前任院长: "库嘉维娜（前代「仆人」，代号「母亲」）"
  现任院长: "[[阿蕾奇诺]]（佩露薇利，现任「仆人」，代号「父亲」）"
  核心成员: "[[林尼]]、[[琳妮特]]、[[菲米尼]]、克雷薇（已故旧友）"
  血脉秘密: "[[坎瑞亚]]前朝「赤月王朝」遗脉 · 厄月之火"
references:
  - label: 中文原神Wiki - 壁炉之家
    url: https://wiki.biligame.com/ys/%E5%A3%81%E7%82%89%E4%B9%8B%E5%AE%B6
  - label: Genshin Impact Wiki - House of the Hearth
    url: https://genshin-impact.fandom.com/wiki/House_of_the_Hearth
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 库嘉维娜的血色孤儿院与「克雷薇」

**壁炉之家**表面上是收留七国无家可归孤儿的慈善机构，实则是[[愚人众]]招募、训练特工与情报人员的重要摇篮。在现任「父亲」上任之前，壁炉之家由前任「仆人」**库嘉维娜**掌控，孤儿们必须称她为「母亲」。

库嘉维娜信奉极端残酷的优胜劣汰：她将孩子们视为消耗品与武器，定期逼迫孤儿们在决斗中互相残杀，唯有踩着同伴尸骨活到最后的幸存者才能加冕为所谓的「炉王」。连她的亲生女儿**克雷薇（Clervie）**也未能幸免，长期饱受精神折磨与孤立。

少女时期的佩露薇利（即后来的[[阿蕾奇诺]]）在孤儿院中与克雷薇结下了相依为命的深厚友谊，两人曾约定有朝一日逃离这里、共看至冬极光。然而在一次残酷的规则逼迫下，克雷薇为了保全挚友、不再成为母亲威胁佩露薇利的筹码，主动迎向了佩露薇利的剑刃，在佩露薇利怀中含笑离世。

## 厄月血脉的觉醒与弑母篡位

挚友之死彻底点燃了佩露薇利体内的古老诅咒——**「厄月血脉」**。据「丑角」皮耶罗所揭露，佩露薇利并非普通枫丹孤儿，而是源自[[坎瑞亚]]黑日王朝之前更古老的统治王朝——**「赤月王朝」**的最后遗脉。

厄月之血赋予她漆黑如灰烬的诡异双臂与能够焚毁记忆与命运的深红火焰（厄月之火）。觉醒力量的佩露薇利向库嘉维娜发起决斗，亲手斩杀了这位冷酷的「母亲」。随后，佩露薇利接受了冰之女皇的赦免与封赏，正式继任愚人众第四席执行官「仆人」，要求壁炉之家的孩子们从此称自己为**「父亲」**——以此彻底划清与库嘉维娜时代的血腥界限。

## 「父亲」治下的新壁炉之家

执掌壁炉之家后，[[阿蕾奇诺]]废除了孤儿自相残杀的恶政，定下了严明而深藏温柔的新家规：
- **家人的底线**：在壁炉之家，孩子们被要求绝对忠诚，但阿蕾奇诺极力避免无谓牺牲，更将魔术师兄妹**[[林尼]]、[[琳妮特]]**以及潜水员**[[菲米尼]]**视为最珍重的家人（她甚至亲自出手处决了曾企图虐待琳妮特的枫丹贵族）；
- **「火焰」的真正含义**：壁炉之家流传着「背叛者将被父亲处决」的恐怖传闻，但真相在《炉火熄灭之际》方才揭晓——阿蕾奇诺以厄月之火与瓶中火炼制的特殊药水，能够**焚去孩子关于壁炉之家的一切痛苦记忆**，让他们忘却杀戮与阴影，以普通人的身份在阳光下重新开始自由的人生；
- **克雷薇的告别**：由于厄月之火能令亡魂残影徘徊人间，克雷薇的余烬曾在壁炉之家游荡多年；最终在林尼与[[旅行者]]的见证下，克雷薇终于看到了阳光下温柔守护家人的佩露薇利，心满意足地化作暖光消散。

> [!LORE]
> 阿蕾奇诺曾向[[林尼]]寄予厚望，希望他有朝一日能接替自己成为下一任「父亲」；而在暗涌的提瓦特终局中，流淌着古坎瑞亚「赤月」之血的壁炉之家，亦是连愚人众内部都必须忌惮三分的一股独立火种。
`,O_=`---
id: night-kingdom-and-ancient-names
title: 夜神之国与古名
subtitle: 纳塔的灵魂地脉与英雄传承体系 · 希巴拉克与死之执政缔结的千年抗争规则
englishName: The Night Kingdom & Ancient Names
category: concepts
region: 纳塔
era: 初代火神希巴拉克建国至今
status: 现已由卡皮塔诺与夜神融合彻底稳固，纳塔人不再受限地脉牢笼
aliases:
  - 夜神之国
  - 古名
  - 希巴拉克
  - 归火圣夜巡礼
  - 还魂诗
tags:
  - 纳塔
  - 死之执政
  - 深渊
  - 古名
  - 卡皮塔诺
featured: true
summary: 维系纳塔数千年抗击深渊的核心法则体系。因远古龙族大战摧毁了纳塔原本的地脉，初代火神希巴拉克向死之执政若娜瓦借用规则，由夜神与各部族「大灵」构筑了收容亡魂的「夜神之国」，并建立「古名」锻造、「归火圣夜巡礼」与「还魂诗」复活机制，铸就了纳塔全体战士代代相传的不屈战魂。
quote:
  text: 无人独行，亦无英雄会被夜风遗忘——圣火不灭，还魂之诗永唱。
  source: 纳塔圣火竞技场誓词与《还魂诗》
infobox:
  缔造者: "初代火神希巴拉克、夜神（原高天仙灵）、[[天理与四影|死之执政·若娜瓦]]"
  核心机制: "夜神之国（替代地脉）、古名（黑曜石铭刻的英雄史诗）、还魂诗（战死复活仪式）"
  古名锻造师: "希诺宁（纳茨卡延部族「铸名师」[[希诺宁]]）"
  历代领袖: "希巴拉克、[[玛薇卡]]（古名「基扬戈兹」）、六部族六大英雄"
  终局变革: "[[卡皮塔诺]]以自身不死诅咒与夜神融合，彻底重塑纳塔地脉"
references:
  - label: 中文原神Wiki - 夜神之国
    url: https://wiki.biligame.com/ys/%E5%A4%9C%E7%A5%9E%E4%B9%8B%E5%9B%BD
  - label: 中文原神Wiki - 古名
    url: https://wiki.biligame.com/ys/%E5%8F%A4%E5%90%8D
  - label: Genshin Impact Wiki - Night Kingdom
    url: https://genshin-impact.fandom.com/wiki/Night_Kingdom
---

## 破碎地脉与希巴拉克的「借权之约」

在遥远的龙族时代，火之古龙王修库特尔与天理的战争彻底震碎了纳塔的地下脉络，导致纳塔成为全提瓦特唯一**缺乏完整世界树地脉保护**的国度，长期暴露在深渊的疯狂侵蚀之下。

约两千年前，凡人英雄**希巴拉克**击败陷入狂乱的古火龙，成为纳塔初代火神。为了替缺乏神明血统的纳塔人类守住家园，希巴拉克借助一位背叛高天、怜悯人类的仙灵——**「夜神」**，并与[[天理与四影|死之执政·若娜瓦]]达成了一项惊世交易：

- **构建夜神之国**：夜神在纳塔地底开辟出一片收容人类灵魂与记忆的特殊地下空间——**「夜神之国」**，由六大部族各自信仰的信仰化身**「大灵（Wayob）」**共同维系，以此作为抵御深渊的临时地脉屏障；
- **「还魂诗」规则**：借由死之执政的权能，纳塔确立了独一无二的战争法则——只要战士们赢得圣火竞技场的胜利并持有「古名」，即便在对抗深渊的巡夜战争中战死，也能凭**《还魂诗》**的召唤，由圣火从夜神之国中重塑肉身复活归来；
- **代价与束缚**：作为借用死之权能的代价，使用死之执政力量者终将偿还「死亡」；同时，纳塔人因灵魂高度绑定夜神之国，数千年来几乎无法长期离开纳塔国境，否则将面临记忆错乱与失魂的风险。

## 古名、铸名师与六大部族英雄

**「古名」**是纳塔精神传承的核心载体，由夜神之国的黑曜石「大灵」记忆凝聚而成，记录着历代英雄的伟业、品质与遗志。每当一位纳塔人展现出与某段传奇高度共鸣的品格，大灵便会降下赐福，将其授予新一代的继承人。

而为凡人锻造、唤醒并维护古名的崇高职人，被称为**「铸名师」**——当代最负盛名的铸名师便是回声之子部族的**[[希诺宁]]**（她以精湛的锻造术与消耗自身生命力为代价，甚至为并非纳塔人的[[旅行者]]破例锻造了古名「杜麦尼/希望」）。

纳塔几乎所有当代英雄的命运皆与古名紧密相连：
- **火神[[玛薇卡]]**：古名「基扬戈兹（太阳）」，以凡人之躯登临火神之位，五百年前将自身送入圣火沉睡，只为在五百年后集齐六大英雄决战深渊；
- **六大觉醒英雄**：[[希诺宁]]（「巴拉卡」祝福）、[[玛拉妮]]（「乌莫贾」团结）、[[基尼奇]]（「马力卜」回火）、[[恰斯卡]]（「武卡」超越）、[[欧洛伦]]（「比迪伊」奉献）、[[伊安珊]]（「乌韦佐」力量）；
- **年轻一代战士**：[[卡齐娜]]（「乌沙巴蒂」坚韧）、[[茜特菈莉]]、[[瓦雷莎]]、[[伊法]]等皆在圣火与大灵的见证下守护着纳塔的明天。

## 归火圣夜巡礼与卡皮塔诺的重塑

每隔一段时间，纳塔六大部族便会在圣火竞技场举办盛大的**「归火圣夜巡礼」**——既是为了选拔出征深渊「巡夜者战争」的最强勇士，也是通过竞技场沸腾的斗志为「圣火」补充延烧千年的角逐之焰。

在纳塔最终决战《炽烈的还魂诗》中，虽然[[玛薇卡]]与[[旅行者]]彻底斩灭了深渊核心「古斯托特」，但死之执政若娜瓦仍现身索取当初借权的死亡代价。危急时刻，愚人众第一席**[[卡皮塔诺]]**挺身而出，利用自己身负天理「不死诅咒」的规则悖论逼退若娜瓦，自愿以自己的不死之躯与夜神融合，永远坐镇于奥奇坎与圣火之巅的王座之上。

从此，夜神之国获得了永恒稳固的生命力，纳塔地脉彻底修复，纳塔人终于打破了数千年不得离境的束缚，得以自由走向广阔的提瓦特大陆。

> [!LORE]
> 不同于其他六国由长生魔神或仙人俯瞰凡人，纳塔的火神皆由凡人通过巡礼继任。正如夜神之国与古名所象征的：**纳塔没有独行的高天之神，只有把无数凡人的名字连成星火的民族。**
`,C_=`---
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
`,j_=`---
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
`,q_=`---
id: yakshas
title: 五夜叉与业障
subtitle: 岩王帝君麾下除魔护法的仙众夜叉 · 背负魔神残渣永世苦战的悲剧英雄
englishName: The Five Yakshas & Karmic Debt
category: concepts
region: 璃月
era: 魔神战争结束后至今
status: 五大护法夜叉中四位陨落或失踪，唯余金鹏大将魈独自坚守契约
aliases:
  - 五夜叉
  - 业障
  - 浮舍
  - 护法夜叉
tags:
  - 璃月
  - 仙人
  - 业障
  - 磨损
  - 层岩巨渊
featured: true
summary: 魔神战争结束后，岩王帝君召请骁勇善战的仙众「夜叉」清剿败亡魔神残留的怨恨与妖邪。然而长年屠戮妖邪让夜叉们背负了致命的「业障」，五大护法夜叉中三位发狂陨落、一位牺牲于层岩巨渊，至今唯余金鹏大将魈孤身守望璃月。
quote:
  text: 诸邪退散，护法永存。然百战之身，终难逃业障焚心。
  source: 璃月古卷 · 护法仙众夜叉录
infobox:
  领导者: "[[钟离]]（岩王帝君摩拉克斯）"
  五大护法夜叉: "浮舍（雷）、应达（火）、伐难（水）、弥怒（岩）、金鹏/[[魈]]（风）"
  唯一存世者: "[[魈]]（降魔大圣·金鹏）"
  核心代价: "「业障」——败亡魔神怨念淤积而成的精神与肉体剧毒"
  关键战役: "五百年前[[层岩巨渊]]深渊阻击战（浮舍牺牲）"
references:
  - label: 中文原神Wiki - 护法夜叉
    url: https://wiki.biligame.com/ys/%E6%8A%A4%E6%B3%95%E5%A4%9C%E5%8F%89
  - label: Genshin Impact Wiki - Yakshas
    url: https://genshin-impact.fandom.com/wiki/Yakshas
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 魔神残渣与「业障」的由来

在璃月漫长的魔神战争中，[[钟离|岩王帝君]]虽击败并镇压了无数邪恶魔神，但魔神并不会真正彻底消亡——他们临死前的怨毒、诅咒与元素残渣渗入山川水土，化作瘟疫、瘴气与无穷无尽的妖邪，持续威胁着新生璃月港的凡人。

为了替凡人筑起防线，帝君召请了天生善战、性情刚烈的仙众一族——**夜叉**，令他们以杀伐镇压杀伐。然而，每一次斩杀妖邪、吸收魔神残渣，都会在夜叉的魂魄与血肉中累积名为**「业障」**的诅咒。业障如永不熄灭的剧痛与幻听，不断撕扯夜叉的心智，放大恐惧、愤怒与疯狂，最终甚至让最忠诚的战士陷入敌我不分的癫狂。

## 五大护法夜叉的悲歌

众夜叉之中，实力最强、功勋最卓著的五位被尊为**「五大护法夜叉」**，亦称「仙众夜叉五将」：

1. **腾蛇太元帅 · 浮舍（Bosacius）**：雷属性夜叉，生有四臂，是众夜叉的大哥与领袖。五百年前[[坎瑞亚]]灾变波及璃月时，已饱受业障折磨、记忆残缺的浮舍在[[层岩巨渊]]与千岩军并肩作战，最终与人类术士伯阳一同启动「太威仪盘」，以自身性命将深渊魔物永远封印于地底深处。直到数百年后的间章《危途疑踪》，[[魈]]与[[夜兰]]、[[荒泷一斗]]、[[久岐忍]]等人深入地底，才终于找回大哥最后的遗愿与姓名。
2. **火鼠大将 · 应达（Indarias）**：火属性夜叉，性格炽烈飒爽，后因业障焚心陷入疯狂而陨落。
3. **螺卷大将 · 伐难（Bonanus）**：水属性夜叉，与岩夜叉弥怒在被业障彻底吞噬理智后互相搏杀，同归于尽。
4. **心猿大将 · 弥怒（Menogias）**：岩属性夜叉，生前喜爱替同胞设计衣袍饰品，最终与伐难在癫狂中双双陨落。
5. **金鹏大将 · [[魈]]（Alatus）**：风属性夜叉，曾受邪恶魔神奴役，被岩王帝君解救并赐名「魈」。他是五大护法夜叉中**唯一存活至今者**，两千余年来孤身栖息于望舒客栈，独自承受业障反噬，默默斩除璃月暗处的妖邪。

## 孤鹤独鸣与凡尘的微光

为了不让自身缠绕的业障误伤无辜凡人，[[魈]]长年远离璃月港的灯火与海灯节的喧嚣。所幸，在漫长孤独的岁月中，他曾于荻花洲绝望之际被风神[[温迪]]随风送来的笛声安抚；而在如今的璃月，[[旅行者]]、[[钟离]]、[[胡桃]]以及新一代璃月人的真诚关怀，也让这位历经沧桑的降魔大圣学会了不再一味以自我牺牲为唯一归宿。

> [!LORE]
> 璃月虽有「仙人退居幕后、人治时代开启」的新气象，但[[魈]]与昔日五夜叉留下的护法之契从未断裂——每一盏海灯节升空的霄灯背后，都有这些无名英雄在暗夜中挡下的劫火。
`,B_=`---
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
`,R_=`---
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
`,M_=`---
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
`,L_=`---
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
`,D_=`---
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
`,G_=`---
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
`,U_=`---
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
`,H_=`---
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
`,Y_=`---
id: nod-krai
title: 挪德卡莱
subtitle: 至冬南境的自治边陲 · 沐浴远古「月之三女神」遗泽与月矩力的风雪孤地
englishName: Nod-Krai
category: locations
region: 挪德卡莱
era: 远古月之三女神时代至今
status: 至冬帝国名义上的自治领地，各方势力云集的动荡前沿
aliases:
  - 空月之歌
  - 霜月之子
  - 执灯人
  - 月之三女神
  - 月矩力
  - 月之轮
tags:
  - 挪德卡莱
  - 空月之歌
  - 月之三女神
  - 愚人众
  - 霜月之子
  - 执灯人
featured: true
summary: 位于至冬最南端、毗邻星海与古国遗迹的特殊自治地域，亦是《空月之歌》篇章的核心舞台。这片土地承袭了远古「月之三女神」留下的独特力量「月矩力」与「月之轮」，汇聚了霜月之子、执灯人、叮铃哐啷蛋卷工坊、秘闻馆、愚人众、少女哥伦比娅以及法尔伽率领的西风骑士团远征军等错综复杂的阵营。
quote:
  text: 当新月于风雪尽头升起，被群星遗忘的歌谣将在极夜的边陲再度唱响。
  source: 《空月之歌》序曲 · 挪德卡莱秘闻
infobox:
  地理位置: "至冬帝国最南端自治边陲（那夏镇为核心枢纽）"
  古老信仰: "远古「月之三女神」（恒月、虹月、霜月）与新月遗泽"
  特殊力量: "月矩力（Kuuvahki）与「月之轮」（异于七神[[神之眼]]的古老力量体系）"
  本土阵营: "霜月之子（[[菈乌玛]]）、执灯人（[[菲林斯]]、[[叶洛亚]]）、叮铃哐啷蛋卷工坊（[[爱诺]]、[[伊涅芙]]）、秘闻馆（[[奈芙尔]]、[[雅珂达]]）"
  外部势力: "[[愚人众]]（[[哥伦比娅]]、「木偶」等）、蒙德远征军（[[法尔伽]]）、[[魔女会]]、[[坎瑞亚五罪人]]「猎月人」"
references:
  - label: 中文原神Wiki - 挪德卡莱
    url: https://wiki.biligame.com/ys/%E6%8C%AA%E5%BE%B7%E5%8D%A1%E8%8E%B1
  - label: Genshin Impact Wiki - Nod-Krai
    url: https://genshin-impact.fandom.com/wiki/Nod-Krai
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 月之三女神的遗产：月矩力与「月之轮」

在提瓦特最古老的创世神话中，夜空曾高悬着三位统御星夜与潮汐的**「月之三女神」**（恒月、虹月、霜月）。远古灾变致使三女神反目陨落，残缺的月骸坠落或隐入虚假之天之外，唯独位于至冬最南端的**挪德卡莱**（Nod-Krai），保留着最为浓郁的古老月之遗泽。

因此，挪德卡莱的居民能够驾驭一种先于[[尘世七执政]]、甚至独立于常规元素体系之外的古老力量——**「月矩力（Kuuvahki）」**。部分受月之遗泽眷顾的生灵与战士，所佩戴的并非七神颁发的[[神之眼]]，而是与远古月权共鸣的**「月之轮」**。这里虽在名义上属于至冬帝国疆域，却拥有高度自治权，以鱼龙混杂的港口与城镇「那夏镇」为核心，成为全提瓦特冒险者、走私商、流亡者与探秘者的交汇之地。

## 挪德卡莱本土四大势力

在风雪、遗迹与深渊狂猎的夹缝中，挪德卡莱孕育出了数支性格鲜明的本土力量：

- **霜月之子（Frostmoon Scions）**：世代隐居于月影森原、虔诚侍奉远古霜月女神遗民的古老部族。其咏月使**[[菈乌玛]]**通晓古月祷言与自然共鸣，誓死守护霜月圣地免遭外部掠夺。
- **执灯人（Lightkeepers）**：驻守在极夜荒原与古战场一线、世代以幽蓝灯火驱散深渊「狂猎（Wild Hunt）」的冷峻守夜骑士团。成员如神秘的古灵守灯人**[[菲林斯]]**与年轻执灯人**[[叶洛亚]]**，皆以生命挡在黑暗与平民之间。
- **叮铃哐啷蛋卷工坊（Clink-Clank Krumkake Craftshop）**：位于那夏镇的奇思妙想机械工坊。天才机械少女**[[爱诺]]**以天马行空的废料改造闻名，而她亲手拼装唤醒的神秘泛用型家政机械人偶**[[伊涅芙]]**，体内更潜藏着与古龙科技及月矩力相关的惊人秘密。
- **秘闻馆（Curatorium of Secrets）**：执掌挪德卡莱地下情报网与古物交易的神秘机构，由精明冷艳的馆主**[[奈芙尔]]**坐镇，雇佣了像**[[雅珂达]]**这样奔走于街巷与荒野之间的灵巧赏金猎人与情报员。

## 群雄逐鹿：《空月之歌》的暗流

随着「虚假之天」裂痕显现与新月异象浮现，挪德卡莱迅速成为提瓦特终局前夕最为动荡的风暴眼，几乎所有关键阵营皆在此落子：
- **[[愚人众]]与[[哥伦比娅]]**：至冬在此设立了庞大据点以挖掘月矩力与月之秘密；而曾位列愚人众第三席的神秘「少女」**[[哥伦比娅]]**，更与挪德卡莱的月之女神传承及新月降诞有着无法割舍的宿命渊源；
- **西风骑士团远征军**：蒙德大团长**[[法尔伽]]**率领精锐远征多年后，正式进驻挪德卡莱前线，与本土势力及愚人众展开微妙博弈；
- **魔女与五罪人的阴影**：[[魔女会]]成员频频现身此地观测新月轨迹，而[[坎瑞亚五罪人]]之一、冠以**「猎月人」**之名的雷利尔的苏醒，更让挪德卡莱直面足以威胁提瓦特存亡的深渊浩劫。

> [!LORE]
> 挪德卡莱被称为「故事的汇流之地」——在这里，远古月之三女神的断代史、古龙文明遗存、[[愚人众]]的终极计划、[[魔女会]]的预言与[[坎瑞亚五罪人]]的阴影首次正面交锋，拉开了《空月之歌》通向至冬与高天真相的序幕。
`,K_=`---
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
`,V_=`---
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
`,I_=`---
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
`,Q_=`---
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
`,X_=`---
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
`,$_=`---
id: alice
title: 艾莉丝
subtitle: 魔女会「长老」· 提瓦特游览指南作者 · 守护世界边界的大冒险家
englishName: Alice
category: npcs
region: 蒙德
era: 远古至今（极度长寿的种族）
status: 活跃于提瓦特各处与世界边界之外
aliases:
  - 魔女A
  - 提瓦特游览指南作者
  - 可莉的母亲
tags:
  - 魔女会
  - 蒙德
  - 可莉
  - 冒险家
  - 世界边界
featured: false
summary: 魔女会的灵魂人物与「长老」（代号 A），知名著作《提瓦特游览指南》的作者，也是西风骑士团火花骑士可莉的母亲。她精通炼金术、星象、工程学与爆破艺术，以天马行空的行事风格闻名七国，同时肩负着维护提瓦特「世界边界」的重任。
quote:
  text: 祝我的宝贝可莉永远开心，也别忘了——妈妈一直都在看着你哦。
  source: 艾莉丝留给可莉的留声机留言 · 金苹果群岛
infobox:
  身份: "[[魔女会]]长老（代号 A）/ 大冒险家 / 世界边界守护者"
  血脉特征: "极度长寿的尖耳种族（与[[可莉]]相同）"
  代表著作: "《提瓦特游览指南》（蒙德篇、璃月篇、稻妻篇等）"
  家人与后辈: "[[可莉]]（女儿）、[[阿贝多]]（受[[莱茵多特]]所托照料的后辈）"
  相关组织: "[[魔女会]]、西风骑士团、冒险家协会"
references:
  - label: 中文原神Wiki - 艾莉丝
    url: https://wiki.biligame.com/ys/%E8%89%BE%E8%8E%89%E4%B8%9D
  - label: Genshin Impact Wiki - Alice
    url: https://genshin-impact.fandom.com/wiki/Alice
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「几乎无所不能」的魔女长老

**艾莉丝**（Alice）是[[魔女会]]的缔造者之一与公认的「长老」，代号「A」。正如[[阿贝多]]对她的评价——「几乎无所不能的女人」——艾莉丝在炼金术、占星学、药学、机关工程乃至跨界魔法上都达到了令凡人望尘莫及的境界。她曾与[[莱茵多特]]、芭比洛斯等顶尖天才平起平坐，甚至在占星大师芭比洛斯口中也获得了「唯独在作为母亲这件事上，你确实远胜于我」的赞叹。

在七国民间，艾莉丝最广为人知的身份是**《提瓦特游览指南》的作者**。然而这本看似轻松的游记，字里行间却充满了令各地官方头疼不已的「狂想实验」：
- 在**蒙德**，她曾打算炸平望风山地以获得更好的视野，还提议建造一座用丘丘人驱动的巨型永动机（被琴团长和西风骑士团极力劝阻），并向[[芭芭拉]]送去了来自异世界的「偶像杂志」，催生了蒙德的偶像文化；
- 在**璃月**，她与[[钟离]]同游绝云间与层岩巨渊，一路留下数次爆炸痕迹，却也敏锐看穿了这位博学先生的非凡底细；
- 在**稻妻**，她造访鸣神大社，将年幼的[[八重神子]]逗得哇哇大哭，与神子结下了绵延数百年的微妙「恩怨」。

## 温柔的母亲与夏日的造梦者

尽管在世人眼中是个随时可能把山头炸上天的麻烦制造者，艾莉丝作为母亲的一面却极度温柔细心。她与丈夫（同为知名冒险家）生下了继承尖耳与长寿血脉的女儿**[[可莉]]**，并将火药调配与「蹦蹦炸弹」的浪漫一并教给了她。

大约在主线故事开始前三年，艾莉丝因更宏大而危险的远行不得不离开蒙德，便将年幼的可莉郑重托付给了西风骑士团（以及[[阿贝多]]、[[琴]]、[[凯亚]]等人）照看。即便身在远方，她仍屡次动用惊人的魔力为女儿打造梦幻的夏日礼物：
- 改造整片**金苹果群岛**，设计「嘟嘟大魔王」的冒险邀请函，只为让可莉与朋友们共度难忘的盛夏；
- 与其他魔女联手在瓶中世界「琉形蜃境」及童话国度「希穆兰卡」埋下温柔的机关与祝愿，让孩子与旅人都能在欢笑中学会勇敢。

## 世界边界的守望者

在荒诞与童趣的外表之下，艾莉丝肩负着远超常人想象的重担。根据风花节与魔女会密语透露的信息，提瓦特大陆的**「世界边界」**正随着时间推移变得日益脆弱，而艾莉丝正是负责修补与维持这道屏障的关键人物之一。

她也具备跨越世界之海的知识——从将异界「偶像」概念带入蒙德，到打造跨界通信装置「嘟嘟通讯仪」，再到洞悉「[[降临者]]」的本质，艾莉丝始终站在高于寻常七国视角的维度上，既用最天真的烟花哄女儿入睡，又以最冷静的智慧守望着提瓦特的边界。

> [!LORE]
> 艾莉丝接受挚友[[莱茵多特]]的托付，将人造人[[阿贝多]]引入蒙德并推荐给西风骑士团，嘱咐阿贝多把可莉当作亲妹妹看待。正是这份跨越两位传奇魔女的托付，让原本冷漠孤独的「白垩之子」在蒙德拥有了真正意义上的家。
`,W_=`---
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
`,Z_=`---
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
`,J_=`---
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
`,F_=`---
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
`,P_=`---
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
`,nE=`---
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
`,eE=`---
id: changsheng-and-marchosius
title: 长生与灶神马克修斯
subtitle: 沉玉谷隐世药君与归返人间的炉灶魔神 · 以自身为代价守护凡人的两位古神
englishName: Changsheng & Marchosius (Guoba)
category: npcs
region: 璃月
era: 魔神战争时期至今
status: 长生与白术缔结契约驻留不卜庐；马克修斯化为「锅巴」陪伴香菱
aliases:
  - 长生
  - 药君
  - 马克修斯
  - 锅巴
  - 炉灶之魔神
tags:
  - 璃月
  - 沉玉谷
  - 仙人
  - 魔神
  - 白术
  - 香菱
featured: false
summary: 两位曾拥有崇高神格与仙力的古老存在，却为了璃月凡人的生机甘愿散尽修为。白蛇「长生」本是沉玉谷旧神「药君」，与历代医者缔结转嫁病痛之契；灶神「马克修斯」则在古璃月大灾中耗尽神力与灵智，缩化为憨态可掬的小熊「锅巴」留在香菱身旁。
quote:
  text: 我是炉灶之魔神，曾令万家烟火不绝。如今虽已忘却旧名，仍愿守在烟火最旺之处。
  source: 逐月节秘闻 · 灶神马克修斯传说
infobox:
  长生本源: "沉玉谷古老仙人「药君」（与[[浮锦]]、[[灵渊]]同出古沉玉谷）"
  长生契约者: "[[白术]]（不卜庐当代医者）"
  马克修斯本源: "炉灶之魔神（古归离集与璃月港的庇护神之一）"
  马克修斯现身: "「锅巴」（跟随万民堂厨师[[香菱]]的神秘小熊）"
  共同特质: "放弃神仙尊荣与伟力，深入人间烟火救苦济世"
references:
  - label: 中文原神Wiki - 长生
    url: https://wiki.biligame.com/ys/%E9%95%BF%E7%94%9F
  - label: 中文原神Wiki - 马克修斯
    url: https://wiki.biligame.com/ys/%E9%A9%AC%E5%85%8B%E4%BF%AE%E6%96%AF
  - label: Genshin Impact Wiki - Marchosius
    url: https://genshin-impact.fandom.com/wiki/Marchosius
---

## 沉玉谷「药君」长生：以命换命的医道之契

盘绕在[[白术]]颈间的白色小蛇**「长生」**，看似只是爱斗嘴的奇异灵蛇，实则是来自古沉玉谷的古老仙人——**「药君」**。数千年前，沉玉谷曾由仙人药君、[[浮锦]]、[[灵渊]]与人类先民共治；但在魔神战争的动荡中，沉玉谷旧主陨落、地脉水土受染，药君因过度透支力量救治苍生，不得不退化为白蛇形态，陷入无法独立维系生机的濒危状态。

为了在失去仙躯后继续履行救死扶伤的誓言，长生与沉玉谷出身的凡人医者一脉缔结了残酷而神圣的契约：
- **契约之术**：长生将古老的仙家医术借予契约者，使医者能够把病患身上的绝症、毒气与生死之劫**「转嫁」到自己体内**；
- **生命的代价**：凡人之躯终究难以承受接连不断的反噬，历代契约者大多英年早逝，长生只能一次次送别挚友、再寻找下一任继承人。

当代契约者**[[白术]]**看穿了这一宿命的残酷，他一方面毫不犹豫地承受病痛救治璃月百姓，另一方面执着地钻研「长生之法」——并非出于凡俗贪生，而是希望自己能成为长生「最后一任」契约者，以自身打破这份不断透支医者生命的悲伤轮回。

## 炉灶之魔神马克修斯：散尽灵智化「锅巴」

在古老的归离集与早期璃月港传说中，有一位深受百姓爱戴的温和神明——**炉灶之魔神「马克修斯」**。他诞生于人类第一次敲击燧石擦出的火星之中，是岩王帝君[[钟离]]与尘之魔神[[归终与若陀龙王|归终]]的挚友。

马克修斯不像好战魔神那样追逐权位，他喜爱人间烟火、美食与团圆，甚至分出无数分身进入千家万户的厨房，教导先民如何生火、耕作与烹调。然而在魔神战争后的一场天灾饥荒中，为了平息肆虐璃月大地的灾厄、恢复土地生机，马克修斯将自己几乎全部的神力与灵智注入了璃月的山川沃土。

耗尽一切的灶神身形骤缩，失去了语言能力与往昔记忆，只留下一具圆滚滚的棕黄色小熊身躯，在轻策庄附近沉睡了数百年。直到某一天，万民堂少女**[[香菱]]**在山洞中供奉了一盘热气腾腾的辣肉窝窝头，浓郁的烟火香气唤醒了这位沉睡的旧神。

## 烟火常明：锅巴的新生

苏醒后的马克修斯欣喜地跟在香菱身后，被香菱起名为**「锅巴」**。在逐月节的盛典上，当尘封千年的灶神石像裂开、往昔记忆如星火重现时，[[钟离]]、[[闲云]]与萍姥姥都微笑着向这位老友致意——尽管他不再记得魔神之名，但他当年守护的人间，早已如他所愿般炉火长明、炊烟不断。

> [!LORE]
> 无论是甘愿化蛇随凡人医者赴死的「药君」长生，还是散尽神格只为换取万家灯火的「灶神」锅巴，他们都印证了璃月神明谱系中最动人的一脉：**神力的消逝并非终结，而是融入了凡人世代延续的医道与炊烟之中。**
`,tE=`---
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
`,lE=`---
id: dvalin-and-andrius
title: 特瓦林与北风王狼
subtitle: 蒙德「四风守护」之东风之龙与北风之狼 · 自由之城的古老盟友
englishName: Dvalin & Andrius (Lupus Boreas)
category: npcs
region: 蒙德
era: 魔神战争时期至今
status: 特瓦林已恢复自由翱翔于蒙德；安德留斯以灵魂形态守护奔狼领
aliases:
  - 特瓦林
  - 安德留斯
  - 四风守护
  - 风魔龙
tags:
  - 蒙德
  - 四风守护
  - 魔神战争
  - 元素龙
  - 坎瑞亚灾变
featured: false
summary: 蒙德建国初期受风神巴巴托斯感召而诞生的「四风守护」核心成员。东风之龙特瓦林曾为守护蒙德与毒龙杜林血战百年沉睡，北风王狼安德留斯则是主动退让神座、化魂庇护奔狼领与少年雷泽的古老魔神。
quote:
  text: 如今你已不再受深渊的毒血所苦，去自由地翱翔吧，我的老友。
  source: 温迪 · 序章·第三幕《巨龙与自由之歌》
infobox:
  所属体系: "蒙德「四风守护」（东风之龙、北风之狼、西风之鹰、南风之狮）"
  特瓦林身份: "诞生于高天元素聚散的古老风龙，[[温迪]]的挚友"
  安德留斯身份: "北风的魔神，昔日曾与烈风魔神迭卡拉庇安对峙"
  相关角色: "[[温迪]]、[[杜林]]、[[雷泽]]、[[琴]]、[[迪卢克]]、[[法尔伽]]"
  核心事件: "高塔孤王之战、五百年前雪山屠龙战、风魔龙龙灾"
references:
  - label: 中文原神Wiki - 特瓦林
    url: https://wiki.biligame.com/ys/%E7%89%B9%E7%93%A6%E6%9E%97
  - label: 中文原神Wiki - 安德留斯
    url: https://wiki.biligame.com/ys/%E5%AE%89%E5%BE%B7%E7%95%99%E6%96%AF
  - label: Genshin Impact Wiki - Four Winds
    url: https://genshin-impact.fandom.com/wiki/Four_Winds
---

## 蒙德的「四风守护」

两千六百年前，新生的风神巴巴托斯（[[温迪]]）在带领人类推翻高塔孤王后，为了践行「无人统治的自由之城」的理念，主动淡出政权，转而与四位守护者缔结誓约，称作**「四风守护」**——分别是**东风之龙**特瓦林、**北风之狼**安德留斯，以及后来由人类英雄温妮莎（化为鹰）与西风骑士团历代蒲公英骑士（象征狮）继承的**西风之鹰**与**南风之狮**。

四风之中，特瓦林与安德留斯亲历了蒙德从蛮荒冰雪走向自由城邦的完整沧桑。

## 东风之龙：特瓦林与雪山血战

**特瓦林**并非普通野兽，而是诞生于提瓦特高天纯净风元素凝聚之中的古老元素龙。它因迷恋风神巴巴托斯拨动的「天空之琴」而降临人间，成为风神最亲密的战友与蒙德天空的守护者。

五百年前的[[坎瑞亚]]灾变中，由「黄金」[[莱茵多特]]创造的深渊魔龙**[[杜林]]**降临蒙德。特瓦林在温迪的琴声助阵下，与杜林在雪山上空展开了惊天动地的死斗，最终咬穿了杜林的咽喉，将其击坠于如今的龙脊雪山。

然而，杜林剧毒的深渊之血也随之涌入特瓦林的体内。特瓦林不得不躲入古老废墟陷入长达百年的沉睡以压制毒血；当它苏醒时，却发现世人早已淡忘「四风守护」的荣光，反将其视作带来灾祸的「风魔龙」。深渊教团趁虚而入，以毒咒和谎言进一步腐蚀了它的理智。直到[[旅行者]]与[[温迪]]、[[琴]]、[[迪卢克]]一同登上风龙废墟，击碎其背上的毒血凝块，这位忠贞的巨龙才重获神智。温迪随即解除了他曾赠予特瓦林的守护神力，还它以真正的自由。

## 北风王狼：安德留斯与奔狼领的庇护

**安德留斯**（Andrius）是魔神战争时期统治蒙德大地的冰霜与北风魔神。他曾从一位古老神明处获得力量，能够呼唤冻结大地的暴风雪，与高塔孤王迭卡拉庇安隔空对峙数百年。

当高塔孤王覆灭、风神之位虚席以待时，安德留斯却清醒地意识到：自己的暴风雪虽然强大，却只会剥夺凡人的生机，自己并不懂得如何真正地爱护人类。于是，这位高傲的狼神毅然放弃了角逐[[尘世七执政]]的资格，任由身躯消散化作滋养蒙德土地的寒风，仅留下一缕残魂盘踞于**奔狼领**，成为「北风之狼」继续默默守护蒙德，并接受着历代强者的试炼。

## 狼群的誓言与少年雷泽

安德留斯生前与化魂之后，始终庇护着奔狼领的狼群与被人类社会遗弃的孤儿。狼少年**[[雷泽]]**自幼便被奔狼领的狼群抚养长大，安德留斯亲自接纳了这位流淌着人类血液的「卢皮卡（家人）」，视其为奔狼领的一员，并在大团长[[法尔伽]]离去后，依然以严厉而慈悲的目光守护着少年的成长。

> [!LORE]
> 特瓦林代表了风神对「自由而非奴役」的终极诠释，安德留斯则代表了魔神战争中罕见的「克制与成全」——两位古老生灵共同铸就了蒙德虽无神明直接统治，却总能在危难时迎来清风相助的精神底色。
`,aE=`---
id: egeria-and-focalors
title: 厄歌莉娅与芙卡洛斯
subtitle: 初代与二代水之魔神 · 以五百年孤独骗局斩断天理预言与水神神座的母女双星
englishName: Egeria & Focalors
category: npcs
region: 枫丹
era: 雷穆利亚陨落至枫丹预言终结
status: 厄歌莉娅肉身陨落于甘露花海；芙卡洛斯斩碎水神神座自毁，留下人类芙宁娜
aliases:
  - 厄歌莉娅
  - 芙卡洛斯
  - 初代水神
  - 二代水神
  - 前代水神厄歌莉娅
tags:
  - 枫丹
  - 尘世七执政
  - 原始胎海
  - 天理与四影
  - 芙宁娜
featured: true
summary: 枫丹两代水之神明，因「造人之原罪」共同背负了吞噬全国的灭世预言。初代水神厄歌莉娅由生之执政创造，因擅用原始胎海将纯水精灵化人而招致天理降罚，最终战死于苍漠囿土；二代水神芙卡洛斯则分离神格与人格，让芙宁娜扮演五百年水神，自己暗中积蓄律偿混能，最终以自毁斩碎水神神座，欺骗天理拯救了全体枫丹人。
quote:
  text: 欺骗天理的唯一方法，便是先欺骗自己。再见了，那维莱特……愿你喜欢这五百年来属于你的戏份。
  source: 芙卡洛斯临终独白 · 第四章·第五幕《罪人舞步旋》
infobox:
  初代水神: "厄歌莉娅（Egeria），由[[天理与四影|生之执政·纳贝里士]]创造的「原始胎海之心」"
  二代水神: "芙卡洛斯（Focalors），厄歌莉娅最眷顾的纯水精灵之一"
  人间半身: "[[芙宁娜]]（分离出的纯粹人类身体与灵魂）"
  古龙继承者: "[[那维莱特]]（重获完整水之大权的水之龙王）"
  核心事件: "擅造人类招致预言、五百年前甘露花海陨落、[[罪人舞步旋]]斩毁神座"
references:
  - label: 中文原神Wiki - 厄歌莉娅
    url: https://wiki.biligame.com/ys/%E5%8E%84%E6%AD%8C%E8%8E%89%E5%A8%85
  - label: 中文原神Wiki - 芙卡洛斯
    url: https://wiki.biligame.com/ys/%E8%8A%99%E5%8D%A1%E6%B4%9B%E6%96%AF
  - label: Genshin Impact Wiki - Focalors
    url: https://genshin-impact.fandom.com/wiki/Focalors
---

## 初代水神厄歌莉娅：原罪的诞生与甘露花海

在古水龙王陨落之后，掌管创生的[[天理与四影|生之执政·纳贝里士]]以提瓦特自身的生命之水塑造了一颗新的「[[原始胎海]]之心」，那便是枫丹初代水神——**厄歌莉娅**。她本应作为天理的代理人稳固胎海秩序，却爱上了陆地上人类璀璨的情感与自由。

厄歌莉娅麾下的纯水精灵们同样向往成为人类。怀着慈爱与同情，厄歌莉娅违背了天空岛的禁令：**她盗用[[原始胎海]]之水为纯水精灵塑形，将她们转化为拥有血肉的「枫丹人」**。然而，缺乏完整元素大权的她并未真正造出完美人类——枫丹人本质上仍是包裹着胎海之水的拟态生命，一旦接触高浓度胎海水便会彻底溶解回归海洋。

天理降下了不可逆转的铁律预言：「枫丹人皆生而有罪，终有一日海水上涨，所有枫丹人都将在水中溶解，唯留水神独自在神座上哭泣。」在五百年前的[[坎瑞亚]]灾变中，厄歌莉娅远赴须弥苍漠囿土抵御深渊兽潮，最终力竭陨落。她的神躯化作庇护一方的**「甘露花海」**，神智则由[[大慈树王]]化作万种母树镇压深渊裂口（见[[斯露莎]]）。

## 二代水神芙卡洛斯：五百年的「欺天之计」

接任水神之位的**芙卡洛斯**，曾是厄歌莉娅亲手化人的纯水精灵之一。她极其聪慧，很快洞察了预言的死结：只要天理的预言机制生效，任何常规手段都无法阻止胎海淹没枫丹；唯一能让枫丹人成为「真正人类」免于溶解的办法，是**将窃自古龙的完整水元素大权归还给水之龙王[[那维莱特]]**。

为此，芙卡洛斯设计了一场横跨五百年的宏大歌剧与自我牺牲：
1. **分离神格与人格**：她将自己的神格与记忆抽离出来，隐匿于欧庇克莱歌剧院核心「谕示裁定枢机」之中；同时把空壳般的人类身躯与灵魂留在人间，命名为**[[芙宁娜]]**，并施下诅咒——只要神格尚存，芙宁娜便永生不死，却必须日复一日扮演傲慢浮夸的水神，绝不可向任何人吐露真相；
2. **邀请古龙入世**：她致信邀请尚未理解人类情感的新生水龙王[[那维莱特]]出任最高审判官，让他在五百年的法庭与烟火中爱上枫丹与人类；
3. **积蓄律偿混能**：五百年间，芙卡洛斯借由歌剧院中无数场审判所产生的人类对正义的信仰，在谕示裁定枢机内默默积攒了足以摧毁高天法则的庞大能量——「律偿混能」。

## 罪人舞步旋：斩碎神座的死刑

五百年后，[[吞星之鲸]]冲破胎海、预言如期降临。在歌剧院最高潮的「审判水神」戏码落幕之际，隐藏在枢机深处的芙卡洛斯迎来了自己的谢幕演出。

她向那维莱特坦陈了五百年的全部真相，跳完人生中最后一支优雅的华尔兹，随后启动谕示裁定枢机积蓄五百年的全部「律偿混能」，向自己降下死刑之剑。随着芙卡洛斯的消逝，**象征天理七神体制的「水神神座」被彻底斩毁**——完整的水之大权如潮水般重归[[那维莱特]]之手。

重获完全体龙王权柄的那维莱特当即赦免了全体枫丹人的「原罪」，将他们体内的胎海之血转化为真正的人类血液。洪水虽如预言般淹没了枫丹，芙宁娜也如预言般在神座上流泪，但没有任何一个枫丹人因此溶解——芙卡洛斯以自己的生命与芙宁娜五百年的孤独，完成了提瓦特历史上最惊艳的一次「欺骗天理」。

> [!LORE]
> 芙卡洛斯死前留给[[芙宁娜]]最后的祝愿，并非让她继续承担神明的重担，而是温柔地解除了她的不死诅咒：「以人类的身份，幸福地活下去吧。」
`,iE=`---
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
`,sE=`---
id: five-sinners
title: 坎瑞亚五罪人
subtitle: 瓜分深渊灭世之力的五位至高罪人 · 亲手葬送坎瑞亚却跻身超越世界维度的禁忌存在
englishName: The Five Sinners of Khaenri'ah
category: npcs
region: 坎瑞亚
era: 五百年前坎瑞亚黑日王朝至今
status: 全员存活并已达到近乎超越世界法则的境界，行踪各异
aliases:
  - 五罪人
  - 极恶骑
  - 苏尔特洛奇
  - 预言家
  - 维瑟弗尼尔
  - 猎月人
  - 雷利尔
  - 吞星之鲸
tags:
  - 坎瑞亚
  - 坎瑞亚五罪人
  - 深渊
  - 丝柯克
  - 戴因斯雷布
featured: true
summary: 五百年前坎瑞亚黑日王朝最杰出的五位贤者与豪杰。在末代国王伊尔明引动深渊灾厄之际，他们非但没有拯救祖国，反而瓜分了足以覆灭世界的深渊之力，坐视坎瑞亚毁灭于天理与七神之手。如今这五位「罪人」皆已拥有匹敌乃至凌驾尘世神明的恐怖力量，深刻左右着提瓦特的暗面格局。
quote:
  text: 他们曾是坎瑞亚各领域最耀眼的星辰，却在最黑暗的时刻，背叛了这片养育他们的土地。
  source: 戴因斯雷布 · 第四章·第六幕《睡前故事》
infobox:
  五位成员: "「预言家」维瑟弗尼尔、「黄金」[[莱茵多特]]、「极恶骑」苏尔特洛奇、「贤者」海洛塔帝、「猎月人」雷利尔"
  核心罪行: "瓜分足以覆灭世界的深渊之力，未阻止[[坎瑞亚]]灭国灾变"
  宿敌: "[[戴因斯雷布]]（维瑟弗尼尔之弟，誓要清算五罪人的末光之剑）"
  相关人物: "[[丝柯克]]（苏尔特洛奇徒弟）、[[阿贝多]]（莱茵多特造物）、[[达达利亚]]（丝柯克徒弟）"
  深渊关联: "深渊教团、[[吞星之鲸]]、[[挪德卡莱]]月之谜团"
references:
  - label: 中文原神Wiki - 五罪人
    url: https://wiki.biligame.com/ys/%E4%BA%94%E7%BD%AA%E4%BA%BA
  - label: Genshin Impact Wiki - Five Sinners of Khaenri'ah
    url: https://genshin-impact.fandom.com/wiki/Five_Sinners_of_Khaenri%27ah
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 昔日荣光与「背叛之夜」

在五百年前的[[坎瑞亚]]黑日王朝，宫廷中汇聚了人类文明各个领域最顶尖的六位精英——其中包括末光之剑[[戴因斯雷布]]，以及后来被称为**「五罪人」**的五位天才。当末代国王「独眼王」伊尔明沉溺于深渊禁忌、险些酿成灭国之祸时，戴因斯雷布曾寄望于这五位志同道合的同伴一同阻止国王的疯狂。

然而，在直面足以撼动世界的深渊力量时，这五人却无一例外地屈服于对「完美与超越」的极致贪欲。他们联手**瓜分了本该毁灭世界的庞大深渊之力**，借此跃升至近乎超越提瓦特法则的恐怖境界，却在天理与[[尘世七执政]]降临清算、坎瑞亚百姓惨遭屠戮与诅咒的至暗时刻袖手旁观。从此，戴因斯雷布与五位旧友彻底决裂，踏上了横跨五百年的复仇与清算之路。

## 五位罪人的身份与恐怖权能

据[[戴因斯雷布]]在《睡前故事》与后续剧情中披露，五罪人各自代表了不同的极致之道：

1. **「预言家」维瑟弗尼尔（Vedrfolnir）**：[[戴因斯雷布]]的亲哥哥。曾因预言激怒独眼王而被刺瞎双眼、囚禁地牢，却因此聆听到了深渊的低语。灾变之际，他以深渊晶石显现于克洛伯面前，间接催生了**深渊教团**的建立，并指引[[旅行者]]血亲构筑「命运的织机」。
2. **「黄金」[[莱茵多特]]（Rhinedottir）**：[[魔女会]]代号「R」，黑土炼金术宗师。创造了[[阿贝多]]、魔龙[[杜林]]与魔兽厄里那斯等深渊与炼金生命，后来更吞噬并融合了[[天理与四影|生之执政·纳贝里士]]，达到了凡人窃取高天神影的骇人境界。
3. **「极恶骑」苏尔特洛奇（Surtalogi）**：痴迷于极致武道与宇宙强者的狂暴剑客。他曾在世界之外收留并严苛教导异界少女**[[丝柯克]]**（后者又在深渊中收[[达达利亚]]为徒，传授了「魔王武装」），而曾几乎摧毁枫丹原始胎海的宇宙巨兽**「[[吞星之鲸]]」**，在苏尔特洛奇眼中不过是一条随手圈养在深渊海中的「宠物」。
4. **「贤者」海洛塔帝（Hroptatyr）**：昔日坎瑞亚理性与智慧的象征，深谙世界底层逻辑与禁忌学识，在五罪人中极为神秘莫测。
5. **「猎月人」雷利尔（Rerir）**：冠以「月之猎手」名号的神秘罪人，其过往与提瓦特远古「月之三女神」陨落、赤月王朝及[[挪德卡莱]]潜藏的古老月影秘辛有着深不可测的纠葛。

## 悬于提瓦特之上的达摩克利斯之剑

与试图推翻天理的[[愚人众]]或执着复国的深渊教团不同，五罪人早已超越了单一国度的兴衰荣辱。正如[[戴因斯雷布]]所警告的那样，他们每一个人都已成为足以「颠覆整个世界」的独立变量——无论是「黄金」与生之执政的融合、「极恶骑」跨越星海的武道追寻，还是「预言家」与「猎月人」布下的漫长棋局，都预示着提瓦特最终章必将直面这五位来自无神古国的至高罪人。

> [!LORE]
> 有学者指出，五罪人「预言、生命、武力、智慧、猎月」的定位，似乎与[[天理与四影]]的职能形成某种镜像般的挑衅——仿佛五位不屈于高天秩序的坎瑞亚凡人，以深渊为阶梯，亲手窃取了匹敌神影的权柄。
`,cE=`---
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
`,rE=`---
id: guizhong-and-azhdaha
title: 归终与若陀龙王
subtitle: 尘之魔神与岩之龙王 · 岩王帝君摩拉克斯记忆中最沉重的两位故人
englishName: Guizhong & Azhdaha
category: npcs
region: 璃月
era: 魔神战争时期至古璃月建国
status: 归终陨落于归离原之战；若陀龙王因磨损被封印于伏龙树下
aliases:
  - 归终
  - 若陀龙王
  - 尘之魔神
tags:
  - 璃月
  - 魔神战争
  - 磨损
  - 仙人
  - 元素龙王
featured: false
summary: 璃月建国史中与岩王帝君摩拉克斯渊源最深的两位古老存在。尘之魔神归终曾与帝君共治归离集、痴迷机关术却陨落于魔神战争；岩之龙王若陀曾受帝君点睛出世、与之为友，最终却难逃磨损之苦，自愿立契被封印于南天门伏龙树下。
quote:
  text: 此为我全部的智慧。它藏于这枚石锁之中，如果你能解开它——
  source: 归终临终遗言 · 尘世之锁
infobox:
  归终身份: "尘之魔神（哈艮图斯），古归离集共同建立者，机关术大师"
  若陀身份: "与山岳同寿的古老岩龙王（疑似岩之龙王），曾被帝君点睛"
  共同挚友: "[[钟离]]（岩王帝君摩拉克斯）"
  相关仙人: "[[闲云]]（留云借风真君）、歌尘浪市真君（萍姥姥）、[[魈]]"
  核心主题: "魔神战争的悲歌、人类与魔神的共治、无法抗拒的[[磨损]]"
references:
  - label: 中文原神Wiki - 归终
    url: https://wiki.biligame.com/ys/%E5%BD%92%E7%BB%88
  - label: 中文原神Wiki - 若陀龙王
    url: https://wiki.biligame.com/ys/%E8%8B%A5%E9%99%80%E9%BE%99%E7%8E%8B
  - label: Genshin Impact Wiki - Guizhong
    url: https://genshin-impact.fandom.com/wiki/Guizhong
---

## 尘之魔神归终：归离集与「尘世之锁」

约三千七百年前的魔神战争时期，性格温柔却武力孱弱的**尘之魔神「归终」**在琉璃百合盛开的平原上遇见了尚未称王的岩神摩拉克斯（[[钟离]]）。归终深知自己力量有限，却比任何魔神都更懂得人心的细微与脆弱——她邀请摩拉克斯一同庇护流离失所的先民，以两人的名讳在平原建立了兴盛一时的农耕聚落**「归离集」**。

归终生性聪慧，热衷于机关术与音乐，与**留云借风真君（[[闲云]]）**既是针锋相对的机关对手，也是推心置腹的闺蜜；她亦与**歌尘浪市真君（萍姥姥）**以涤尘铃合奏，为凡人与众仙留下了无数欢笑与发明（例如守护璃月数千年的巨型弩炮「归终机」便源自她的设计）。

然而好景不长，魔神战争的烈火终究烧毁了归离集。在一场突如其来的黑尘恶战中，归终为保护子民力竭陨落。她陨落前将凝聚着毕生智慧的机关**「尘世之锁」**交托给摩拉克斯，笑着说「我们终究没能同行到最后」，化作漫天尘埃消散于琉璃百合花海之间。此后，摩拉克斯率领幸存子民南迁至天衡山以南，建立了今天的璃月港，而归终的遗锁至今仍未解开。

## 岩之龙王若陀：点睛之恩与镇龙之契

**若陀龙王**是与山岳同寿、栖居于层岩巨渊地底深处的古老岩元素巨龙。起初它并无双目，只能在地底黑暗中感受大地的脉动；直到摩拉克斯循着地底的震动寻来，以岩神之力为其雕刻身躯、**亲手点睛**，若陀才第一次看见了地面上的阳光、云海与繁华的人间，并与摩拉克斯结为生死至交。

此后漫长岁月中，若陀随岩王帝君平定妖邪，守护璃月山河。然而，天理加诸于长生者的法则——**[[磨损]]**——却无情地侵蚀了这座活着的山岳。数千年的记忆渐渐混沌，加上人类在[[层岩巨渊]]过度开采矿脉刺痛了地脉神经，若陀的意识开始陷入狂躁与憎恨。

在彻底丧失理智前，若陀仅存的善念（后化名为少年「昆钧」）依然铭记着与摩拉克斯的情谊。它主动协助帝君与三位仙人在南天门设下阵法，亲自配合帝君将暴走的本体镇压于**伏龙树**之下。

## 千年重逢与未曾背弃的契约

两千年后，随着封印松动，若陀暴戾的恶念试图冲破地宫，而分离出的善念「昆钧」则在[[钟离]]与[[旅行者]]的陪同下重返伏龙树。在击退恶念、重新加固封印后，善念即将消散之前，钟离向老友轻声致意：「你终究不是我的敌人。」

> [!LORE]
> 归终教会了冷硬如磐石的摩拉克斯「理解渺小人类的珍贵」，若陀则以自身的悲剧提前向他展示了长生者终将面对的「[[磨损]]」归宿。正是这两位故人的离去，促使[[钟离]]在三千七百年后下定决心退位，将璃月的未来正式交还给不再需要神明庇护的人类。
`,uE=`---
id: inazuma-old-friends
title: 雷电真与稻妻旧友
subtitle: 初代雷神巴尔、狐斋宫、御舆千代与笹百合 · 永远停留在五百年前樱花树下的挚友们
englishName: Raiden Makoto & Inazuma's Fallen Friends
category: npcs
region: 稻妻
era: 魔神战争时期至五百年前坎瑞亚灾变
status: 全员已于魔神战争或五百年前坎瑞亚灾变中陨落/失踪
aliases:
  - 雷电真
  - 狐斋宫
  - 御舆千代
  - 笹百合
  - 巴尔
tags:
  - 稻妻
  - 尘世七执政
  - 坎瑞亚灾变
  - 永恒
  - 神樱树
featured: true
summary: 塑造了雷电影「永恒」执念的逝去群像。初代雷神雷电真以温柔与须臾之美治理稻妻，却在五百年前独自奔赴坎瑞亚陨落；而大天狗笹百合、鬼族猛将御舆千代与白辰大妖狐斋宫，也先后在残酷的战火与深渊灾变中离影而去。
quote:
  text: 当时月光如水，樱花纷飞，我们曾以为那样的欢宴会持续到永恒。
  source: 雷电影追忆往昔 · 稻妻旧梦
infobox:
  初代雷神: "雷电真（魔神名「巴尔」），[[雷电影]]的孪生姐姐"
  三位旧友: "狐斋宫（白辰大妖）、御舆千代（虎千代）、笹百合（天狗大将）"
  在世羁绊: "[[雷电影]]、[[八重神子]]、[[花散里]]（狐斋宫污秽记忆所化）、[[九条裟罗]]（天狗后裔）"
  重大转折: "五百年前[[坎瑞亚]]灾变、神樱树跨时空种下"
  关联任务: "天下人之章·第二幕《须臾百梦》、[[神樱大祓]]"
references:
  - label: 中文原神Wiki - 雷电真
    url: https://wiki.biligame.com/ys/%E9%9B%B7%E7%94%B5%E7%9C%9F
  - label: 中文原神Wiki - 狐斋宫
    url: https://wiki.biligame.com/ys/%E7%8B%90%E6%96%8B%E5%AE%AB
  - label: Genshin Impact Wiki - Raiden Makoto
    url: https://genshin-impact.fandom.com/wiki/Raiden_Makoto
---

## 初代雷神「巴尔」：雷电真与双生神明

在世人眼中，「雷电将军」向来只有一位；但鲜为人知的是，稻妻最初由一对双生魔神共同治理——姐姐**雷电真（巴尔）**与妹妹**[[雷电影]]（巴尔泽布）**。

真并不擅长武艺，她温婉仁慈，沉醉于凡人短暂而绚烂的梦想、文化与「须臾之美」；影则是她最锋利的刀刃与影武者，在魔神战争中替她斩断一切荆棘。魔神战争终结之际，为了让真名正言顺地登上[[尘世七执政]]的雷神之位，影甚至主动舍弃肉身，待真成神后再由真为其重塑身躯。此后两千余年，真坐镇天守阁以温和仁政引领稻妻，影则默默伴随其侧，守护着属于姐妹俩的安宁盛世。

## 陨落于战火与深渊的三位挚友

在稻妻建国后的漫长岁月中，除了姐姐真之外，还有三位豪杰曾与影在鸣神岛赏月对饮、同生共死：

1. **大天狗 · 笹百合（Sasayuri）**：天狗一族的杰出大将，深得真与影的信赖。两千年前，珊瑚宫海祇岛的大蛇奥罗巴斯（受渊下宫禁书牵连）挥师东征八酝岛，笹百合在阵前惨烈战死。盛怒的雷电影遂拔刀斩出无想一刀，一举劈裂八酝岛并斩杀奥罗巴斯。
2. **鬼族猛将 · 御舆千代（Mikoshi Chiyo）**：外号「虎千代」，以优雅的剑舞与无畏的勇武闻名稻妻。五百年前[[坎瑞亚]]灾变袭来，稻妻漆黑兽潮涌动，千代在苦战中被一只虎状深渊巨兽吞入腹中；她虽奋力撕裂魔兽腹部生还，心智却已被深渊漆黑彻底污染。发狂的千代拔刀挥向挚友雷电影，最终被影含泪斩断持刀之臂与鬼角，逃入深林下落不明。
3. **白辰大妖 · 狐斋宫（Kitsune Saiguu）**：白辰一族的领袖，[[八重神子]]敬爱的前辈与养育者，也是人类友人口中温柔狡黠的狐仙大人。漆黑灾变降临鸣神岛时，狐斋宫独自留守迎击深渊黑暗，最终被漆黑吞噬殆尽。临终前，她祈求黑暗将自己对稻妻的思念还给大地——五百年后，这缕记忆与污秽凝结成了戴着狐狸面具的巫女**[[花散里]]**，最终在[[神樱大祓]]中完成了对狐斋宫的告别。

## 坎瑞亚之死与神樱树的奇迹

五百年前最为沉重的一击，是**雷电真**瞒着妹妹独自奔赴[[坎瑞亚]]战场。等雷电影察觉异样、疯狂赶到火海之中时，等待她的只有气息奄奄的姐姐。

然而真在消逝前留下了稻妻最大的奇迹：她以自身残留的意识与[[天理与四影|时之执政·伊斯塔露]]的权能，将一枚象征稻妻生机的种子留在了「梦想一心」刀中。五百年后，当雷电影在意识空间彻底接纳姐姐的理念并战胜过去的人偶意志时，这枚种子跨越了时间之河，**倒果为因地于五百年前的影向山破土而出，化作净化漆黑灾厄的「神樱树」**。

> [!LORE]
> 短短数百年间接连失去笹百合、御舆千代、狐斋宫与孪生姐姐雷电真，这份难以承受的「失去」直接催生了[[雷电影]]随后长达五百年的闭关与「眼狩令」。唯有读懂这四位旧友的悲歌，才能真正理解稻妻「永恒」背后的孤寂与释然。
`,oE=`---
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
`,fE=`---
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
`,hE=`---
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
`,mE=`---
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
`,dE=`---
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
`,gE=`---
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
`,pE=`---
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
`,yE=`---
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
`,bE=`---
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
`,vE=`---
id: rhinedottir
title: 莱茵多特
subtitle: 「黄金」· 坎瑞亚五罪人之一与魔女会「R」· 与生之执政融合的创生炼金术士
englishName: Rhinedottir
category: npcs
region: 坎瑞亚
era: 坎瑞亚黑日王朝至现世
status: 与生之执政「纳贝里士」融合共生，游走于提瓦特各处
aliases:
  - 黄金
  - 魔女R
  - Rhinedottir
tags:
  - 坎瑞亚五罪人
  - 魔女会
  - 炼金术
  - 生之执政
  - 坎瑞亚灾变
featured: true
summary: 坎瑞亚传奇炼金术士、五罪人之一的「黄金」，亦是魔女会代号「R」的成员。她精通源自深渊的黑土炼金术，亲手创造了杜林、厄里那斯、兽境猎犬与人造人阿贝多；后来更吞噬并融合了生之执政「纳贝里士」，踏足近乎神明的创生领域。
quote:
  text: 向我展示这世界的真相，以及它的意义。
  source: 莱茵多特留给阿贝多的最后课题
infobox:
  身份: "[[坎瑞亚五罪人]]「黄金」/ [[魔女会]]成员「R」/ 现与生之执政纳贝里士融合"
  学派与技艺: "[[坎瑞亚]]「黑土」炼金术"
  著名造物: "[[阿贝多]]（白垩之子）、[[杜林]]、厄里那斯、黄金王兽、兽境猎犬"
  关联人物: "[[阿贝多]]（养子兼造物）、[[艾莉丝]]（挚友）、纳贝里士（共生之影）"
  重大事件: "五百年前[[坎瑞亚]]灾变、吞噬「纳贝里士之心」"
references:
  - label: 中文原神Wiki - 莱茵多特
    url: https://wiki.biligame.com/ys/%E8%8E%B1%E8%8C%B5%E5%A4%9A%E7%89%B9
  - label: Genshin Impact Wiki - Rhinedottir
    url: https://genshin-impact.fandom.com/wiki/Rhinedottir
  - label: 原神文本库检索
    url: https://search.hzpdesk.com/
---

## 「黑土」炼金术与灾变之源

**莱茵多特**（Rhinedottir）是[[坎瑞亚]]黑日王朝最负盛名的学者与炼金术士，同时也是[[魔女会]]代号「R」的成员。她钻研被称为**「黑土之术」**的禁忌炼金术——不同于普通转化物质的炼金，黑土之术旨在以深渊与宇宙之理「无中生有地创造生命」。

五百年前，莱茵多特与维瑟弗尼尔、苏尔特洛奇、海洛塔帝、雷利尔一同瓜分了足以覆灭世界的深渊之力，成为世人痛恨的**[[坎瑞亚五罪人]]**之一，冠以「黄金」之名。在五百年前的[[坎瑞亚]]灾变中，她的诸多深渊造物失控涌向地表，酿成了席卷全提瓦特的浩劫：
- **兽境猎犬与黄金王兽（沃尔夫领主）**：流窜于稻妻鹤观与提瓦特各地的侵蚀性魔兽，被她视为随手遗弃的「失败品」；
- **魔龙[[杜林]]**：降临蒙德、与风神[[温迪]]及风龙[[特瓦林与北风王狼|特瓦林]]惨烈搏杀的毒龙，最终陨落于龙脊雪山；
- **魔兽厄里那斯**：降临枫丹的庞大巨兽，其血肉虽在海中带来灾难，却在死后孕育出了善良可爱的美露莘一族（见[[希格雯]]）。

## 白垩之子与「最后的课题」

在黑土之术的四个阶段「黑土、白垩、赤成、黄金」中，莱茵多特倾注最多心血的杰作是诞生于「白垩之层」的人造人——**[[阿贝多]]**。相比被深渊疯狂吞噬的早期造物，阿贝多拥有近乎完美的人类形态、冷静理智的灵魂与纯净的创造力（她曾创造过另一名被视为失败品的「二号」，被杜林吞噬后在雪山埋下隐患）。

阿贝多曾与师父莱茵多特一同漫游提瓦特无数秘境，直到两人在某座地牢深处发现了一件惊世圣遗物——**「纳贝里士之心」**。此后莱茵多特便不告而别，只留下一封信将阿贝多托付给蒙德的挚友[[艾莉丝]]，并给他留下唯一的最终课题：「向我展示这世界的真相，以及它的意义。」

## 吞噬生之执政：一体双魂的「黄金」

根据后续主线与[[天理与四影]]的揭秘，莱茵多特在寻获「纳贝里士之心」后，竟将掌管提瓦特创生法则的**生之执政·纳贝里士**吞噬并与之融合。

如今的莱茵多特与纳贝里士处于奇特的「一体双魂」共生状态——她借由神影之力彻底掌控了生之权能，得以跨越凡人与魔神的鸿沟；而纳贝里士的意志也仍在她体内低语、制约着这位疯狂的炼金术士。尽管在世人眼中她是引发灭世灾厄的罪人，但在[[魔女会]]与[[阿贝多]]的视角里，她又是一个既冷酷理性、又对「生命为何物」怀有纯粹执念的复杂母亲。

> [!LORE]
> 莱茵多特曾对阿贝多说，只要他还记得「白垩」的本源，便无需畏惧被深渊同化。而当[[杜林]]的残魂在蒙德与希穆兰卡迎来转机时，莱茵多特留下的生命课题也在新一代造物身上走向了超越创造者预料的温柔结局。
`,kE=`---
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
`,_E=`---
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
`,EE=`---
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
`,NE=`---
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
`,SE=`---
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
`,wE=`---
id: sumeru-ancient-deities
title: 赤王与花神
subtitle: 古须弥沙漠之主阿赫玛尔、仙灵遗族花神与草龙阿佩普 · 黄金梦乡与禁忌知识的悲剧
englishName: King Deshret & Nabu Malikata (The Goddess of Flowers)
category: npcs
region: 须弥
era: 远古三神同盟时期至赤王文明覆灭
status: 花神、赤王与赫曼努比斯皆已陨落；草龙阿佩普在须弥地底恢复生机
aliases:
  - 赤王
  - 阿赫玛尔
  - 花神
  - 娜布·玛莉卡塔
  - 阿佩普
  - 赫曼努比斯
tags:
  - 须弥
  - 沙漠文明
  - 禁忌知识
  - 元素龙王
  - 仙灵
featured: true
summary: 远古须弥与大慈树王共治沙漠绿洲的传奇神明群像。花神娜布·玛莉卡塔以生命献祭指引赤王反叛高天，赤王阿赫玛尔则因执念引入禁忌知识致使古国覆灭并自愿献身草龙阿佩普；其麾下智者赫曼努比斯与王室血脉，至今仍在赛诺、赛索斯与坎蒂丝身上延续。
quote:
  text: 沙丘终会掩埋黄金的殿堂，唯有爱与遗憾的余烬仍在沙海下低鸣。
  source: 须弥古沙漠碑文与《千夜故事集》残篇
infobox:
  赤王: "阿赫玛尔（Al-Ahmar / King Deshret），沙漠与烈日之魔神"
  花神: "娜布·玛莉卡塔（Nabu Malikata），高天流放的古老仙灵遗族"
  草之龙王: "阿佩普（Apep），曾吞噬赤王并承受[[禁忌知识]]数千年的古龙"
  赤王祭司: "赫曼努比斯（Hermanubis），将「巴」之灵魂力量传予[[赛诺]]与[[赛索斯]]"
  后裔与羁绊: "[[大慈树王]]、[[纳西妲]]、[[赛诺]]、[[赛索斯]]、[[坎蒂丝]]、[[利露帕尔]]"
references:
  - label: 中文原神Wiki - 赤王
    url: https://wiki.biligame.com/ys/%E8%B5%A4%E7%8E%8B
  - label: 中文原神Wiki - 花神
    url: https://wiki.biligame.com/ys/%E8%8A%B1%E7%A5%9E
  - label: Genshin Impact Wiki - King Deshret
    url: https://genshin-impact.fandom.com/wiki/King_Deshret
---

## 三神同盟与花神的陨落

在须弥尚无如今雨林与荒漠之隔的远古时代，**赤王阿赫玛尔**、**花神娜布·玛莉卡塔**与**[[大慈树王]]**曾结为亲密无间的三神同盟，共同庇护着繁荣的绿洲城邦「阿如」与千柱之城。

**花神娜布·玛莉卡塔**并非寻常魔神，而是曾侍奉高天的古老仙灵遗族。她在天理降下钉寒与诅咒、仙灵一族退化凋零之际幸存下来，流落荒漠，所经之处绽放出美丽的帕蒂沙兰与绿洲。花神深爱着赤王的雄心，也深知[[天理与四影|天理]]秩序的残酷。为了替赤王寻得超越天空岛命运的「真知」，也为了不沦为高天的傀儡，花神主动选择了自我毁灭——她在烈日与沙暴中散尽形体，其消逝之际的泪水与残魂化作了镇灵之母（见[[利露帕尔]]），也为赤王留下了通往世界之外的危险线索。

## 禁忌知识、草龙阿佩普与赤王的赎罪

失去挚爱花神的赤王陷入了深沉的悲痛与疯狂。他拒绝了[[尘世七执政]]的神座，执意追寻花神生前谈及的**[[禁忌知识]]**，试图以此建立没有生离死别、超越生老病死的永恒乐园「黄金梦乡」。

然而，源自深渊与世界之外的禁忌知识甫一降临沙漠，便化作毁灭性的灾厄——黑泥涌出、生灵异变、魔鳞病蔓延，繁荣的赤王文明瞬间滑向深渊。醒悟过错的赤王向旧友[[大慈树王]]求助：树王耗尽神力替他建起镇压神庙，而赤王则做出了最为决绝的赎罪——

他与潜伏在沙漠深处、同样渴望以禁忌知识反叛天理的**草之龙王·阿佩普**达成交易，自愿化作承载着禁忌知识的饵食**被阿佩普吞噬**，以自身毁灭换取沙漠子民的生机。然而阿佩普也因此惨遭禁忌知识侵蚀，陷入数千年的剧痛与癫狂，直到五百年后由[[纳西妲]]与[[旅行者]]唤醒其体内沉睡的元素生命「草之绿洲」才得以平息。

## 赫曼努比斯与沙漠血脉的回响

赤王死后，其庞大帝国分崩离析，但古老的传承仍在当代须弥人身上流淌：
- **智者赫曼努比斯与缄默之殿**：赫曼努比斯是赤王麾下七柱中最忠诚的祭司与审判者。赤王陨落后，他率领追随者隐入沙漠，建立**「缄默之殿」**以封存赤王时代的危险秘术。他在临终前将自身的「巴（灵魂）」神力分割留存于后世——这一神圣的胡狼之灵最终分别寄宿在了大风纪官**[[赛诺]]**与缄默之殿继承人**[[赛索斯]]**体内（两人经由决斗最终达成了灵魂与传承的和解）。
- **阿如村与赤王血脉**：阿如村守护者**[[坎蒂丝]]**便是流传至今的赤王后裔，她那双能洞悉沙暴与敌意的琥珀异瞳，正是古老沙漠王室血脉赐予的祝福与见证。

> [!LORE]
> 赤王与花神的故事揭示了提瓦特一再重演的母题：对高天秩序的反抗若以[[禁忌知识]]为刃，终将反噬苍生；而[[大慈树王]]与赤王在绝境中彼此托付子民的情谊，则让雨林与沙漠的恩怨最终在[[纳西妲]]时代走向了冰释与共荣。
`,xE=`---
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
`,AE=`---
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
`,TE=`---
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
`,zE=`---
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
`,OE=`---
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
`,CE=`---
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
`,jE=`---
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
`,qE=`---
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
`,BE=`---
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
`,RE=`---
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
`;function Of(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var Fl=Of();function iy(c){Fl=c}var ss={exec:()=>null};function Tn(c,a=""){let i=typeof c=="string"?c:c.source;const r={replace:(o,f)=>{let h=typeof f=="string"?f:f.source;return h=h.replace(Se.caret,"$1"),i=i.replace(o,h),r},getRegex:()=>new RegExp(i,a)};return r}var Se={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:c=>new RegExp(`^( {0,3}${c})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:c=>new RegExp(`^ {0,${Math.min(3,c-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:c=>new RegExp(`^ {0,${Math.min(3,c-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:c=>new RegExp(`^ {0,${Math.min(3,c-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:c=>new RegExp(`^ {0,${Math.min(3,c-1)}}#`),htmlBeginRegex:c=>new RegExp(`^ {0,${Math.min(3,c-1)}}<(?:[a-z].*>|!--)`,"i")},ME=/^(?:[ \t]*(?:\n|$))+/,LE=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,DE=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,hs=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,GE=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Cf=/(?:[*+-]|\d{1,9}[.)])/,sy=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,cy=Tn(sy).replace(/bull/g,Cf).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),UE=Tn(sy).replace(/bull/g,Cf).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),jf=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,HE=/^[^\n]+/,qf=/(?!\s*\])(?:\\.|[^\[\]\\])+/,YE=Tn(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",qf).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),KE=Tn(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Cf).getRegex(),or="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Bf=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,VE=Tn("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Bf).replace("tag",or).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),ry=Tn(jf).replace("hr",hs).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",or).getRegex(),IE=Tn(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",ry).getRegex(),Rf={blockquote:IE,code:LE,def:YE,fences:DE,heading:GE,hr:hs,html:VE,lheading:cy,list:KE,newline:ME,paragraph:ry,table:ss,text:HE},Lp=Tn("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",hs).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",or).getRegex(),QE={...Rf,lheading:UE,table:Lp,paragraph:Tn(jf).replace("hr",hs).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Lp).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",or).getRegex()},XE={...Rf,html:Tn(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Bf).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:ss,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:Tn(jf).replace("hr",hs).replace("heading",` *#{1,6} *[^
]`).replace("lheading",cy).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},$E=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,WE=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,uy=/^( {2,}|\\)\n(?!\s*$)/,ZE=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,fr=/[\p{P}\p{S}]/u,Mf=/[\s\p{P}\p{S}]/u,oy=/[^\s\p{P}\p{S}]/u,JE=Tn(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Mf).getRegex(),fy=/(?!~)[\p{P}\p{S}]/u,FE=/(?!~)[\s\p{P}\p{S}]/u,PE=/(?:[^\s\p{P}\p{S}]|~)/u,nN=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,hy=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,eN=Tn(hy,"u").replace(/punct/g,fr).getRegex(),tN=Tn(hy,"u").replace(/punct/g,fy).getRegex(),my="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",lN=Tn(my,"gu").replace(/notPunctSpace/g,oy).replace(/punctSpace/g,Mf).replace(/punct/g,fr).getRegex(),aN=Tn(my,"gu").replace(/notPunctSpace/g,PE).replace(/punctSpace/g,FE).replace(/punct/g,fy).getRegex(),iN=Tn("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,oy).replace(/punctSpace/g,Mf).replace(/punct/g,fr).getRegex(),sN=Tn(/\\(punct)/,"gu").replace(/punct/g,fr).getRegex(),cN=Tn(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),rN=Tn(Bf).replace("(?:-->|$)","-->").getRegex(),uN=Tn("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",rN).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),ar=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,oN=Tn(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",ar).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),dy=Tn(/^!?\[(label)\]\[(ref)\]/).replace("label",ar).replace("ref",qf).getRegex(),gy=Tn(/^!?\[(ref)\](?:\[\])?/).replace("ref",qf).getRegex(),fN=Tn("reflink|nolink(?!\\()","g").replace("reflink",dy).replace("nolink",gy).getRegex(),Lf={_backpedal:ss,anyPunctuation:sN,autolink:cN,blockSkip:nN,br:uy,code:WE,del:ss,emStrongLDelim:eN,emStrongRDelimAst:lN,emStrongRDelimUnd:iN,escape:$E,link:oN,nolink:gy,punctuation:JE,reflink:dy,reflinkSearch:fN,tag:uN,text:ZE,url:ss},hN={...Lf,link:Tn(/^!?\[(label)\]\((.*?)\)/).replace("label",ar).getRegex(),reflink:Tn(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",ar).getRegex()},vf={...Lf,emStrongRDelimAst:aN,emStrongLDelim:tN,url:Tn(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},mN={...vf,br:Tn(uy).replace("{2,}","*").getRegex(),text:Tn(vf.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},$c={normal:Rf,gfm:QE,pedantic:XE},ns={normal:Lf,gfm:vf,breaks:mN,pedantic:hN},dN={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Dp=c=>dN[c];function Nt(c,a){if(a){if(Se.escapeTest.test(c))return c.replace(Se.escapeReplace,Dp)}else if(Se.escapeTestNoEncode.test(c))return c.replace(Se.escapeReplaceNoEncode,Dp);return c}function Gp(c){try{c=encodeURI(c).replace(Se.percentDecode,"%")}catch{return null}return c}function Up(c,a){var f;const i=c.replace(Se.findPipe,(h,d,y)=>{let g=!1,v=d;for(;--v>=0&&y[v]==="\\";)g=!g;return g?"|":" |"}),r=i.split(Se.splitPipe);let o=0;if(r[0].trim()||r.shift(),r.length>0&&!((f=r.at(-1))!=null&&f.trim())&&r.pop(),a)if(r.length>a)r.splice(a);else for(;r.length<a;)r.push("");for(;o<r.length;o++)r[o]=r[o].trim().replace(Se.slashPipe,"|");return r}function es(c,a,i){const r=c.length;if(r===0)return"";let o=0;for(;o<r&&c.charAt(r-o-1)===a;)o++;return c.slice(0,r-o)}function gN(c,a){if(c.indexOf(a[1])===-1)return-1;let i=0;for(let r=0;r<c.length;r++)if(c[r]==="\\")r++;else if(c[r]===a[0])i++;else if(c[r]===a[1]&&(i--,i<0))return r;return i>0?-2:-1}function Hp(c,a,i,r,o){const f=a.href,h=a.title||null,d=c[1].replace(o.other.outputLinkReplace,"$1");r.state.inLink=!0;const y={type:c[0].charAt(0)==="!"?"image":"link",raw:i,href:f,title:h,text:d,tokens:r.inlineTokens(d)};return r.state.inLink=!1,y}function pN(c,a,i){const r=c.match(i.other.indentCodeCompensation);if(r===null)return a;const o=r[1];return a.split(`
`).map(f=>{const h=f.match(i.other.beginningSpace);if(h===null)return f;const[d]=h;return d.length>=o.length?f.slice(o.length):f}).join(`
`)}var ir=class{constructor(c){Rn(this,"options");Rn(this,"rules");Rn(this,"lexer");this.options=c||Fl}space(c){const a=this.rules.block.newline.exec(c);if(a&&a[0].length>0)return{type:"space",raw:a[0]}}code(c){const a=this.rules.block.code.exec(c);if(a){const i=a[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:a[0],codeBlockStyle:"indented",text:this.options.pedantic?i:es(i,`
`)}}}fences(c){const a=this.rules.block.fences.exec(c);if(a){const i=a[0],r=pN(i,a[3]||"",this.rules);return{type:"code",raw:i,lang:a[2]?a[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):a[2],text:r}}}heading(c){const a=this.rules.block.heading.exec(c);if(a){let i=a[2].trim();if(this.rules.other.endingHash.test(i)){const r=es(i,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceChar.test(r))&&(i=r.trim())}return{type:"heading",raw:a[0],depth:a[1].length,text:i,tokens:this.lexer.inline(i)}}}hr(c){const a=this.rules.block.hr.exec(c);if(a)return{type:"hr",raw:es(a[0],`
`)}}blockquote(c){const a=this.rules.block.blockquote.exec(c);if(a){let i=es(a[0],`
`).split(`
`),r="",o="";const f=[];for(;i.length>0;){let h=!1;const d=[];let y;for(y=0;y<i.length;y++)if(this.rules.other.blockquoteStart.test(i[y]))d.push(i[y]),h=!0;else if(!h)d.push(i[y]);else break;i=i.slice(y);const g=d.join(`
`),v=g.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${g}`:g,o=o?`${o}
${v}`:v;const k=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(v,f,!0),this.lexer.state.top=k,i.length===0)break;const _=f.at(-1);if((_==null?void 0:_.type)==="code")break;if((_==null?void 0:_.type)==="blockquote"){const S=_,B=S.raw+`
`+i.join(`
`),x=this.blockquote(B);f[f.length-1]=x,r=r.substring(0,r.length-S.raw.length)+x.raw,o=o.substring(0,o.length-S.text.length)+x.text;break}else if((_==null?void 0:_.type)==="list"){const S=_,B=S.raw+`
`+i.join(`
`),x=this.list(B);f[f.length-1]=x,r=r.substring(0,r.length-_.raw.length)+x.raw,o=o.substring(0,o.length-S.raw.length)+x.raw,i=B.substring(f.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:r,tokens:f,text:o}}}list(c){let a=this.rules.block.list.exec(c);if(a){let i=a[1].trim();const r=i.length>1,o={type:"list",raw:"",ordered:r,start:r?+i.slice(0,-1):"",loose:!1,items:[]};i=r?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=r?i:"[*+-]");const f=this.rules.other.listItemRegex(i);let h=!1;for(;c;){let y=!1,g="",v="";if(!(a=f.exec(c))||this.rules.block.hr.test(c))break;g=a[0],c=c.substring(g.length);let k=a[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,D=>" ".repeat(3*D.length)),_=c.split(`
`,1)[0],S=!k.trim(),B=0;if(this.options.pedantic?(B=2,v=k.trimStart()):S?B=a[1].length+1:(B=a[2].search(this.rules.other.nonSpaceChar),B=B>4?1:B,v=k.slice(B),B+=a[1].length),S&&this.rules.other.blankLine.test(_)&&(g+=_+`
`,c=c.substring(_.length+1),y=!0),!y){const D=this.rules.other.nextBulletRegex(B),I=this.rules.other.hrRegex(B),R=this.rules.other.fencesBeginRegex(B),Y=this.rules.other.headingBeginRegex(B),Q=this.rules.other.htmlBeginRegex(B);for(;c;){const $=c.split(`
`,1)[0];let G;if(_=$,this.options.pedantic?(_=_.replace(this.rules.other.listReplaceNesting,"  "),G=_):G=_.replace(this.rules.other.tabCharGlobal,"    "),R.test(_)||Y.test(_)||Q.test(_)||D.test(_)||I.test(_))break;if(G.search(this.rules.other.nonSpaceChar)>=B||!_.trim())v+=`
`+G.slice(B);else{if(S||k.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||R.test(k)||Y.test(k)||I.test(k))break;v+=`
`+_}!S&&!_.trim()&&(S=!0),g+=$+`
`,c=c.substring($.length+1),k=G.slice(B)}}o.loose||(h?o.loose=!0:this.rules.other.doubleBlankLine.test(g)&&(h=!0));let x=null,q;this.options.gfm&&(x=this.rules.other.listIsTask.exec(v),x&&(q=x[0]!=="[ ] ",v=v.replace(this.rules.other.listReplaceTask,""))),o.items.push({type:"list_item",raw:g,task:!!x,checked:q,loose:!1,text:v,tokens:[]}),o.raw+=g}const d=o.items.at(-1);if(d)d.raw=d.raw.trimEnd(),d.text=d.text.trimEnd();else return;o.raw=o.raw.trimEnd();for(let y=0;y<o.items.length;y++)if(this.lexer.state.top=!1,o.items[y].tokens=this.lexer.blockTokens(o.items[y].text,[]),!o.loose){const g=o.items[y].tokens.filter(k=>k.type==="space"),v=g.length>0&&g.some(k=>this.rules.other.anyLine.test(k.raw));o.loose=v}if(o.loose)for(let y=0;y<o.items.length;y++)o.items[y].loose=!0;return o}}html(c){const a=this.rules.block.html.exec(c);if(a)return{type:"html",block:!0,raw:a[0],pre:a[1]==="pre"||a[1]==="script"||a[1]==="style",text:a[0]}}def(c){const a=this.rules.block.def.exec(c);if(a){const i=a[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),r=a[2]?a[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",o=a[3]?a[3].substring(1,a[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):a[3];return{type:"def",tag:i,raw:a[0],href:r,title:o}}}table(c){var h;const a=this.rules.block.table.exec(c);if(!a||!this.rules.other.tableDelimiter.test(a[2]))return;const i=Up(a[1]),r=a[2].replace(this.rules.other.tableAlignChars,"").split("|"),o=(h=a[3])!=null&&h.trim()?a[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],f={type:"table",raw:a[0],header:[],align:[],rows:[]};if(i.length===r.length){for(const d of r)this.rules.other.tableAlignRight.test(d)?f.align.push("right"):this.rules.other.tableAlignCenter.test(d)?f.align.push("center"):this.rules.other.tableAlignLeft.test(d)?f.align.push("left"):f.align.push(null);for(let d=0;d<i.length;d++)f.header.push({text:i[d],tokens:this.lexer.inline(i[d]),header:!0,align:f.align[d]});for(const d of o)f.rows.push(Up(d,f.header.length).map((y,g)=>({text:y,tokens:this.lexer.inline(y),header:!1,align:f.align[g]})));return f}}lheading(c){const a=this.rules.block.lheading.exec(c);if(a)return{type:"heading",raw:a[0],depth:a[2].charAt(0)==="="?1:2,text:a[1],tokens:this.lexer.inline(a[1])}}paragraph(c){const a=this.rules.block.paragraph.exec(c);if(a){const i=a[1].charAt(a[1].length-1)===`
`?a[1].slice(0,-1):a[1];return{type:"paragraph",raw:a[0],text:i,tokens:this.lexer.inline(i)}}}text(c){const a=this.rules.block.text.exec(c);if(a)return{type:"text",raw:a[0],text:a[0],tokens:this.lexer.inline(a[0])}}escape(c){const a=this.rules.inline.escape.exec(c);if(a)return{type:"escape",raw:a[0],text:a[1]}}tag(c){const a=this.rules.inline.tag.exec(c);if(a)return!this.lexer.state.inLink&&this.rules.other.startATag.test(a[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(a[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(a[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(a[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:a[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:a[0]}}link(c){const a=this.rules.inline.link.exec(c);if(a){const i=a[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(i)){if(!this.rules.other.endAngleBracket.test(i))return;const f=es(i.slice(0,-1),"\\");if((i.length-f.length)%2===0)return}else{const f=gN(a[2],"()");if(f===-2)return;if(f>-1){const d=(a[0].indexOf("!")===0?5:4)+a[1].length+f;a[2]=a[2].substring(0,f),a[0]=a[0].substring(0,d).trim(),a[3]=""}}let r=a[2],o="";if(this.options.pedantic){const f=this.rules.other.pedanticHrefTitle.exec(r);f&&(r=f[1],o=f[3])}else o=a[3]?a[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(i)?r=r.slice(1):r=r.slice(1,-1)),Hp(a,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:o&&o.replace(this.rules.inline.anyPunctuation,"$1")},a[0],this.lexer,this.rules)}}reflink(c,a){let i;if((i=this.rules.inline.reflink.exec(c))||(i=this.rules.inline.nolink.exec(c))){const r=(i[2]||i[1]).replace(this.rules.other.multipleSpaceGlobal," "),o=a[r.toLowerCase()];if(!o){const f=i[0].charAt(0);return{type:"text",raw:f,text:f}}return Hp(i,o,i[0],this.lexer,this.rules)}}emStrong(c,a,i=""){let r=this.rules.inline.emStrongLDelim.exec(c);if(!r||r[3]&&i.match(this.rules.other.unicodeAlphaNumeric))return;if(!(r[1]||r[2]||"")||!i||this.rules.inline.punctuation.exec(i)){const f=[...r[0]].length-1;let h,d,y=f,g=0;const v=r[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(v.lastIndex=0,a=a.slice(-1*c.length+f);(r=v.exec(a))!=null;){if(h=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!h)continue;if(d=[...h].length,r[3]||r[4]){y+=d;continue}else if((r[5]||r[6])&&f%3&&!((f+d)%3)){g+=d;continue}if(y-=d,y>0)continue;d=Math.min(d,d+y+g);const k=[...r[0]][0].length,_=c.slice(0,f+r.index+k+d);if(Math.min(f,d)%2){const B=_.slice(1,-1);return{type:"em",raw:_,text:B,tokens:this.lexer.inlineTokens(B)}}const S=_.slice(2,-2);return{type:"strong",raw:_,text:S,tokens:this.lexer.inlineTokens(S)}}}}codespan(c){const a=this.rules.inline.code.exec(c);if(a){let i=a[2].replace(this.rules.other.newLineCharGlobal," ");const r=this.rules.other.nonSpaceChar.test(i),o=this.rules.other.startingSpaceChar.test(i)&&this.rules.other.endingSpaceChar.test(i);return r&&o&&(i=i.substring(1,i.length-1)),{type:"codespan",raw:a[0],text:i}}}br(c){const a=this.rules.inline.br.exec(c);if(a)return{type:"br",raw:a[0]}}del(c){const a=this.rules.inline.del.exec(c);if(a)return{type:"del",raw:a[0],text:a[2],tokens:this.lexer.inlineTokens(a[2])}}autolink(c){const a=this.rules.inline.autolink.exec(c);if(a){let i,r;return a[2]==="@"?(i=a[1],r="mailto:"+i):(i=a[1],r=i),{type:"link",raw:a[0],text:i,href:r,tokens:[{type:"text",raw:i,text:i}]}}}url(c){var i;let a;if(a=this.rules.inline.url.exec(c)){let r,o;if(a[2]==="@")r=a[0],o="mailto:"+r;else{let f;do f=a[0],a[0]=((i=this.rules.inline._backpedal.exec(a[0]))==null?void 0:i[0])??"";while(f!==a[0]);r=a[0],a[1]==="www."?o="http://"+a[0]:o=a[0]}return{type:"link",raw:a[0],text:r,href:o,tokens:[{type:"text",raw:r,text:r}]}}}inlineText(c){const a=this.rules.inline.text.exec(c);if(a){const i=this.lexer.state.inRawBlock;return{type:"text",raw:a[0],text:a[0],escaped:i}}}},Yt=class kf{constructor(a){Rn(this,"tokens");Rn(this,"options");Rn(this,"state");Rn(this,"tokenizer");Rn(this,"inlineQueue");this.tokens=[],this.tokens.links=Object.create(null),this.options=a||Fl,this.options.tokenizer=this.options.tokenizer||new ir,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const i={other:Se,block:$c.normal,inline:ns.normal};this.options.pedantic?(i.block=$c.pedantic,i.inline=ns.pedantic):this.options.gfm&&(i.block=$c.gfm,this.options.breaks?i.inline=ns.breaks:i.inline=ns.gfm),this.tokenizer.rules=i}static get rules(){return{block:$c,inline:ns}}static lex(a,i){return new kf(i).lex(a)}static lexInline(a,i){return new kf(i).inlineTokens(a)}lex(a){a=a.replace(Se.carriageReturn,`
`),this.blockTokens(a,this.tokens);for(let i=0;i<this.inlineQueue.length;i++){const r=this.inlineQueue[i];this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(a,i=[],r=!1){var o,f,h;for(this.options.pedantic&&(a=a.replace(Se.tabCharGlobal,"    ").replace(Se.spaceLine,""));a;){let d;if((f=(o=this.options.extensions)==null?void 0:o.block)!=null&&f.some(g=>(d=g.call({lexer:this},a,i))?(a=a.substring(d.raw.length),i.push(d),!0):!1))continue;if(d=this.tokenizer.space(a)){a=a.substring(d.raw.length);const g=i.at(-1);d.raw.length===1&&g!==void 0?g.raw+=`
`:i.push(d);continue}if(d=this.tokenizer.code(a)){a=a.substring(d.raw.length);const g=i.at(-1);(g==null?void 0:g.type)==="paragraph"||(g==null?void 0:g.type)==="text"?(g.raw+=`
`+d.raw,g.text+=`
`+d.text,this.inlineQueue.at(-1).src=g.text):i.push(d);continue}if(d=this.tokenizer.fences(a)){a=a.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.heading(a)){a=a.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.hr(a)){a=a.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.blockquote(a)){a=a.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.list(a)){a=a.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.html(a)){a=a.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.def(a)){a=a.substring(d.raw.length);const g=i.at(-1);(g==null?void 0:g.type)==="paragraph"||(g==null?void 0:g.type)==="text"?(g.raw+=`
`+d.raw,g.text+=`
`+d.raw,this.inlineQueue.at(-1).src=g.text):this.tokens.links[d.tag]||(this.tokens.links[d.tag]={href:d.href,title:d.title});continue}if(d=this.tokenizer.table(a)){a=a.substring(d.raw.length),i.push(d);continue}if(d=this.tokenizer.lheading(a)){a=a.substring(d.raw.length),i.push(d);continue}let y=a;if((h=this.options.extensions)!=null&&h.startBlock){let g=1/0;const v=a.slice(1);let k;this.options.extensions.startBlock.forEach(_=>{k=_.call({lexer:this},v),typeof k=="number"&&k>=0&&(g=Math.min(g,k))}),g<1/0&&g>=0&&(y=a.substring(0,g+1))}if(this.state.top&&(d=this.tokenizer.paragraph(y))){const g=i.at(-1);r&&(g==null?void 0:g.type)==="paragraph"?(g.raw+=`
`+d.raw,g.text+=`
`+d.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=g.text):i.push(d),r=y.length!==a.length,a=a.substring(d.raw.length);continue}if(d=this.tokenizer.text(a)){a=a.substring(d.raw.length);const g=i.at(-1);(g==null?void 0:g.type)==="text"?(g.raw+=`
`+d.raw,g.text+=`
`+d.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=g.text):i.push(d);continue}if(a){const g="Infinite loop on byte: "+a.charCodeAt(0);if(this.options.silent){console.error(g);break}else throw new Error(g)}}return this.state.top=!0,i}inline(a,i=[]){return this.inlineQueue.push({src:a,tokens:i}),i}inlineTokens(a,i=[]){var d,y,g;let r=a,o=null;if(this.tokens.links){const v=Object.keys(this.tokens.links);if(v.length>0)for(;(o=this.tokenizer.rules.inline.reflinkSearch.exec(r))!=null;)v.includes(o[0].slice(o[0].lastIndexOf("[")+1,-1))&&(r=r.slice(0,o.index)+"["+"a".repeat(o[0].length-2)+"]"+r.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(o=this.tokenizer.rules.inline.anyPunctuation.exec(r))!=null;)r=r.slice(0,o.index)+"++"+r.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(o=this.tokenizer.rules.inline.blockSkip.exec(r))!=null;)r=r.slice(0,o.index)+"["+"a".repeat(o[0].length-2)+"]"+r.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let f=!1,h="";for(;a;){f||(h=""),f=!1;let v;if((y=(d=this.options.extensions)==null?void 0:d.inline)!=null&&y.some(_=>(v=_.call({lexer:this},a,i))?(a=a.substring(v.raw.length),i.push(v),!0):!1))continue;if(v=this.tokenizer.escape(a)){a=a.substring(v.raw.length),i.push(v);continue}if(v=this.tokenizer.tag(a)){a=a.substring(v.raw.length),i.push(v);continue}if(v=this.tokenizer.link(a)){a=a.substring(v.raw.length),i.push(v);continue}if(v=this.tokenizer.reflink(a,this.tokens.links)){a=a.substring(v.raw.length);const _=i.at(-1);v.type==="text"&&(_==null?void 0:_.type)==="text"?(_.raw+=v.raw,_.text+=v.text):i.push(v);continue}if(v=this.tokenizer.emStrong(a,r,h)){a=a.substring(v.raw.length),i.push(v);continue}if(v=this.tokenizer.codespan(a)){a=a.substring(v.raw.length),i.push(v);continue}if(v=this.tokenizer.br(a)){a=a.substring(v.raw.length),i.push(v);continue}if(v=this.tokenizer.del(a)){a=a.substring(v.raw.length),i.push(v);continue}if(v=this.tokenizer.autolink(a)){a=a.substring(v.raw.length),i.push(v);continue}if(!this.state.inLink&&(v=this.tokenizer.url(a))){a=a.substring(v.raw.length),i.push(v);continue}let k=a;if((g=this.options.extensions)!=null&&g.startInline){let _=1/0;const S=a.slice(1);let B;this.options.extensions.startInline.forEach(x=>{B=x.call({lexer:this},S),typeof B=="number"&&B>=0&&(_=Math.min(_,B))}),_<1/0&&_>=0&&(k=a.substring(0,_+1))}if(v=this.tokenizer.inlineText(k)){a=a.substring(v.raw.length),v.raw.slice(-1)!=="_"&&(h=v.raw.slice(-1)),f=!0;const _=i.at(-1);(_==null?void 0:_.type)==="text"?(_.raw+=v.raw,_.text+=v.text):i.push(v);continue}if(a){const _="Infinite loop on byte: "+a.charCodeAt(0);if(this.options.silent){console.error(_);break}else throw new Error(_)}}return i}},sr=class{constructor(c){Rn(this,"options");Rn(this,"parser");this.options=c||Fl}space(c){return""}code({text:c,lang:a,escaped:i}){var f;const r=(f=(a||"").match(Se.notSpaceStart))==null?void 0:f[0],o=c.replace(Se.endingNewline,"")+`
`;return r?'<pre><code class="language-'+Nt(r)+'">'+(i?o:Nt(o,!0))+`</code></pre>
`:"<pre><code>"+(i?o:Nt(o,!0))+`</code></pre>
`}blockquote({tokens:c}){return`<blockquote>
${this.parser.parse(c)}</blockquote>
`}html({text:c}){return c}heading({tokens:c,depth:a}){return`<h${a}>${this.parser.parseInline(c)}</h${a}>
`}hr(c){return`<hr>
`}list(c){const a=c.ordered,i=c.start;let r="";for(let h=0;h<c.items.length;h++){const d=c.items[h];r+=this.listitem(d)}const o=a?"ol":"ul",f=a&&i!==1?' start="'+i+'"':"";return"<"+o+f+`>
`+r+"</"+o+`>
`}listitem(c){var i;let a="";if(c.task){const r=this.checkbox({checked:!!c.checked});c.loose?((i=c.tokens[0])==null?void 0:i.type)==="paragraph"?(c.tokens[0].text=r+" "+c.tokens[0].text,c.tokens[0].tokens&&c.tokens[0].tokens.length>0&&c.tokens[0].tokens[0].type==="text"&&(c.tokens[0].tokens[0].text=r+" "+Nt(c.tokens[0].tokens[0].text),c.tokens[0].tokens[0].escaped=!0)):c.tokens.unshift({type:"text",raw:r+" ",text:r+" ",escaped:!0}):a+=r+" "}return a+=this.parser.parse(c.tokens,!!c.loose),`<li>${a}</li>
`}checkbox({checked:c}){return"<input "+(c?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:c}){return`<p>${this.parser.parseInline(c)}</p>
`}table(c){let a="",i="";for(let o=0;o<c.header.length;o++)i+=this.tablecell(c.header[o]);a+=this.tablerow({text:i});let r="";for(let o=0;o<c.rows.length;o++){const f=c.rows[o];i="";for(let h=0;h<f.length;h++)i+=this.tablecell(f[h]);r+=this.tablerow({text:i})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+a+`</thead>
`+r+`</table>
`}tablerow({text:c}){return`<tr>
${c}</tr>
`}tablecell(c){const a=this.parser.parseInline(c.tokens),i=c.header?"th":"td";return(c.align?`<${i} align="${c.align}">`:`<${i}>`)+a+`</${i}>
`}strong({tokens:c}){return`<strong>${this.parser.parseInline(c)}</strong>`}em({tokens:c}){return`<em>${this.parser.parseInline(c)}</em>`}codespan({text:c}){return`<code>${Nt(c,!0)}</code>`}br(c){return"<br>"}del({tokens:c}){return`<del>${this.parser.parseInline(c)}</del>`}link({href:c,title:a,tokens:i}){const r=this.parser.parseInline(i),o=Gp(c);if(o===null)return r;c=o;let f='<a href="'+c+'"';return a&&(f+=' title="'+Nt(a)+'"'),f+=">"+r+"</a>",f}image({href:c,title:a,text:i,tokens:r}){r&&(i=this.parser.parseInline(r,this.parser.textRenderer));const o=Gp(c);if(o===null)return Nt(i);c=o;let f=`<img src="${c}" alt="${i}"`;return a&&(f+=` title="${Nt(a)}"`),f+=">",f}text(c){return"tokens"in c&&c.tokens?this.parser.parseInline(c.tokens):"escaped"in c&&c.escaped?c.text:Nt(c.text)}},Df=class{strong({text:c}){return c}em({text:c}){return c}codespan({text:c}){return c}del({text:c}){return c}html({text:c}){return c}text({text:c}){return c}link({text:c}){return""+c}image({text:c}){return""+c}br(){return""}},Kt=class _f{constructor(a){Rn(this,"options");Rn(this,"renderer");Rn(this,"textRenderer");this.options=a||Fl,this.options.renderer=this.options.renderer||new sr,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Df}static parse(a,i){return new _f(i).parse(a)}static parseInline(a,i){return new _f(i).parseInline(a)}parse(a,i=!0){var o,f;let r="";for(let h=0;h<a.length;h++){const d=a[h];if((f=(o=this.options.extensions)==null?void 0:o.renderers)!=null&&f[d.type]){const g=d,v=this.options.extensions.renderers[g.type].call({parser:this},g);if(v!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(g.type)){r+=v||"";continue}}const y=d;switch(y.type){case"space":{r+=this.renderer.space(y);continue}case"hr":{r+=this.renderer.hr(y);continue}case"heading":{r+=this.renderer.heading(y);continue}case"code":{r+=this.renderer.code(y);continue}case"table":{r+=this.renderer.table(y);continue}case"blockquote":{r+=this.renderer.blockquote(y);continue}case"list":{r+=this.renderer.list(y);continue}case"html":{r+=this.renderer.html(y);continue}case"paragraph":{r+=this.renderer.paragraph(y);continue}case"text":{let g=y,v=this.renderer.text(g);for(;h+1<a.length&&a[h+1].type==="text";)g=a[++h],v+=`
`+this.renderer.text(g);i?r+=this.renderer.paragraph({type:"paragraph",raw:v,text:v,tokens:[{type:"text",raw:v,text:v,escaped:!0}]}):r+=v;continue}default:{const g='Token with "'+y.type+'" type was not found.';if(this.options.silent)return console.error(g),"";throw new Error(g)}}}return r}parseInline(a,i=this.renderer){var o,f;let r="";for(let h=0;h<a.length;h++){const d=a[h];if((f=(o=this.options.extensions)==null?void 0:o.renderers)!=null&&f[d.type]){const g=this.options.extensions.renderers[d.type].call({parser:this},d);if(g!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(d.type)){r+=g||"";continue}}const y=d;switch(y.type){case"escape":{r+=i.text(y);break}case"html":{r+=i.html(y);break}case"link":{r+=i.link(y);break}case"image":{r+=i.image(y);break}case"strong":{r+=i.strong(y);break}case"em":{r+=i.em(y);break}case"codespan":{r+=i.codespan(y);break}case"br":{r+=i.br(y);break}case"del":{r+=i.del(y);break}case"text":{r+=i.text(y);break}default:{const g='Token with "'+y.type+'" type was not found.';if(this.options.silent)return console.error(g),"";throw new Error(g)}}}return r}},bf,nr=(bf=class{constructor(c){Rn(this,"options");Rn(this,"block");this.options=c||Fl}preprocess(c){return c}postprocess(c){return c}processAllTokens(c){return c}provideLexer(){return this.block?Yt.lex:Yt.lexInline}provideParser(){return this.block?Kt.parse:Kt.parseInline}},Rn(bf,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens"])),bf),yN=class{constructor(...c){Rn(this,"defaults",Of());Rn(this,"options",this.setOptions);Rn(this,"parse",this.parseMarkdown(!0));Rn(this,"parseInline",this.parseMarkdown(!1));Rn(this,"Parser",Kt);Rn(this,"Renderer",sr);Rn(this,"TextRenderer",Df);Rn(this,"Lexer",Yt);Rn(this,"Tokenizer",ir);Rn(this,"Hooks",nr);this.use(...c)}walkTokens(c,a){var r,o;let i=[];for(const f of c)switch(i=i.concat(a.call(this,f)),f.type){case"table":{const h=f;for(const d of h.header)i=i.concat(this.walkTokens(d.tokens,a));for(const d of h.rows)for(const y of d)i=i.concat(this.walkTokens(y.tokens,a));break}case"list":{const h=f;i=i.concat(this.walkTokens(h.items,a));break}default:{const h=f;(o=(r=this.defaults.extensions)==null?void 0:r.childTokens)!=null&&o[h.type]?this.defaults.extensions.childTokens[h.type].forEach(d=>{const y=h[d].flat(1/0);i=i.concat(this.walkTokens(y,a))}):h.tokens&&(i=i.concat(this.walkTokens(h.tokens,a)))}}return i}use(...c){const a=this.defaults.extensions||{renderers:{},childTokens:{}};return c.forEach(i=>{const r={...i};if(r.async=this.defaults.async||r.async||!1,i.extensions&&(i.extensions.forEach(o=>{if(!o.name)throw new Error("extension name required");if("renderer"in o){const f=a.renderers[o.name];f?a.renderers[o.name]=function(...h){let d=o.renderer.apply(this,h);return d===!1&&(d=f.apply(this,h)),d}:a.renderers[o.name]=o.renderer}if("tokenizer"in o){if(!o.level||o.level!=="block"&&o.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const f=a[o.level];f?f.unshift(o.tokenizer):a[o.level]=[o.tokenizer],o.start&&(o.level==="block"?a.startBlock?a.startBlock.push(o.start):a.startBlock=[o.start]:o.level==="inline"&&(a.startInline?a.startInline.push(o.start):a.startInline=[o.start]))}"childTokens"in o&&o.childTokens&&(a.childTokens[o.name]=o.childTokens)}),r.extensions=a),i.renderer){const o=this.defaults.renderer||new sr(this.defaults);for(const f in i.renderer){if(!(f in o))throw new Error(`renderer '${f}' does not exist`);if(["options","parser"].includes(f))continue;const h=f,d=i.renderer[h],y=o[h];o[h]=(...g)=>{let v=d.apply(o,g);return v===!1&&(v=y.apply(o,g)),v||""}}r.renderer=o}if(i.tokenizer){const o=this.defaults.tokenizer||new ir(this.defaults);for(const f in i.tokenizer){if(!(f in o))throw new Error(`tokenizer '${f}' does not exist`);if(["options","rules","lexer"].includes(f))continue;const h=f,d=i.tokenizer[h],y=o[h];o[h]=(...g)=>{let v=d.apply(o,g);return v===!1&&(v=y.apply(o,g)),v}}r.tokenizer=o}if(i.hooks){const o=this.defaults.hooks||new nr;for(const f in i.hooks){if(!(f in o))throw new Error(`hook '${f}' does not exist`);if(["options","block"].includes(f))continue;const h=f,d=i.hooks[h],y=o[h];nr.passThroughHooks.has(f)?o[h]=g=>{if(this.defaults.async)return Promise.resolve(d.call(o,g)).then(k=>y.call(o,k));const v=d.call(o,g);return y.call(o,v)}:o[h]=(...g)=>{let v=d.apply(o,g);return v===!1&&(v=y.apply(o,g)),v}}r.hooks=o}if(i.walkTokens){const o=this.defaults.walkTokens,f=i.walkTokens;r.walkTokens=function(h){let d=[];return d.push(f.call(this,h)),o&&(d=d.concat(o.call(this,h))),d}}this.defaults={...this.defaults,...r}}),this}setOptions(c){return this.defaults={...this.defaults,...c},this}lexer(c,a){return Yt.lex(c,a??this.defaults)}parser(c,a){return Kt.parse(c,a??this.defaults)}parseMarkdown(c){return(i,r)=>{const o={...r},f={...this.defaults,...o},h=this.onError(!!f.silent,!!f.async);if(this.defaults.async===!0&&o.async===!1)return h(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof i>"u"||i===null)return h(new Error("marked(): input parameter is undefined or null"));if(typeof i!="string")return h(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(i)+", string expected"));f.hooks&&(f.hooks.options=f,f.hooks.block=c);const d=f.hooks?f.hooks.provideLexer():c?Yt.lex:Yt.lexInline,y=f.hooks?f.hooks.provideParser():c?Kt.parse:Kt.parseInline;if(f.async)return Promise.resolve(f.hooks?f.hooks.preprocess(i):i).then(g=>d(g,f)).then(g=>f.hooks?f.hooks.processAllTokens(g):g).then(g=>f.walkTokens?Promise.all(this.walkTokens(g,f.walkTokens)).then(()=>g):g).then(g=>y(g,f)).then(g=>f.hooks?f.hooks.postprocess(g):g).catch(h);try{f.hooks&&(i=f.hooks.preprocess(i));let g=d(i,f);f.hooks&&(g=f.hooks.processAllTokens(g)),f.walkTokens&&this.walkTokens(g,f.walkTokens);let v=y(g,f);return f.hooks&&(v=f.hooks.postprocess(v)),v}catch(g){return h(g)}}}onError(c,a){return i=>{if(i.message+=`
Please report this to https://github.com/markedjs/marked.`,c){const r="<p>An error occurred:</p><pre>"+Nt(i.message+"",!0)+"</pre>";return a?Promise.resolve(r):r}if(a)return Promise.reject(i);throw i}}},Zl=new yN;function Sn(c,a){return Zl.parse(c,a)}Sn.options=Sn.setOptions=function(c){return Zl.setOptions(c),Sn.defaults=Zl.defaults,iy(Sn.defaults),Sn};Sn.getDefaults=Of;Sn.defaults=Fl;Sn.use=function(...c){return Zl.use(...c),Sn.defaults=Zl.defaults,iy(Sn.defaults),Sn};Sn.walkTokens=function(c,a){return Zl.walkTokens(c,a)};Sn.parseInline=Zl.parseInline;Sn.Parser=Kt;Sn.parser=Kt.parse;Sn.Renderer=sr;Sn.TextRenderer=Df;Sn.Lexer=Yt;Sn.lexer=Yt.lex;Sn.Tokenizer=ir;Sn.Hooks=nr;Sn.parse=Sn;Sn.options;Sn.setOptions;Sn.use;Sn.walkTokens;Sn.parseInline;Kt.parse;Yt.lex;const Gf=Symbol.for("yaml.alias"),Ef=Symbol.for("yaml.document"),Nl=Symbol.for("yaml.map"),py=Symbol.for("yaml.pair"),St=Symbol.for("yaml.scalar"),Pa=Symbol.for("yaml.seq"),et=Symbol.for("yaml.node.type"),ni=c=>!!c&&typeof c=="object"&&c[et]===Gf,hr=c=>!!c&&typeof c=="object"&&c[et]===Ef,ms=c=>!!c&&typeof c=="object"&&c[et]===Nl,Wn=c=>!!c&&typeof c=="object"&&c[et]===py,Gn=c=>!!c&&typeof c=="object"&&c[et]===St,ds=c=>!!c&&typeof c=="object"&&c[et]===Pa;function Xn(c){if(c&&typeof c=="object")switch(c[et]){case Nl:case Pa:return!0}return!1}function $n(c){if(c&&typeof c=="object")switch(c[et]){case Gf:case Nl:case St:case Pa:return!0}return!1}const yy=c=>(Gn(c)||Xn(c))&&!!c.anchor,Xl=Symbol("break visit"),bN=Symbol("skip children"),cs=Symbol("remove node");function ei(c,a){const i=vN(a);hr(c)?Qa(null,c.contents,i,Object.freeze([c]))===cs&&(c.contents=null):Qa(null,c,i,Object.freeze([]))}ei.BREAK=Xl;ei.SKIP=bN;ei.REMOVE=cs;function Qa(c,a,i,r){const o=kN(c,a,i,r);if($n(o)||Wn(o))return _N(c,r,o),Qa(c,o,i,r);if(typeof o!="symbol"){if(Xn(a)){r=Object.freeze(r.concat(a));for(let f=0;f<a.items.length;++f){const h=Qa(f,a.items[f],i,r);if(typeof h=="number")f=h-1;else{if(h===Xl)return Xl;h===cs&&(a.items.splice(f,1),f-=1)}}}else if(Wn(a)){r=Object.freeze(r.concat(a));const f=Qa("key",a.key,i,r);if(f===Xl)return Xl;f===cs&&(a.key=null);const h=Qa("value",a.value,i,r);if(h===Xl)return Xl;h===cs&&(a.value=null)}}return o}function vN(c){return typeof c=="object"&&(c.Collection||c.Node||c.Value)?Object.assign({Alias:c.Node,Map:c.Node,Scalar:c.Node,Seq:c.Node},c.Value&&{Map:c.Value,Scalar:c.Value,Seq:c.Value},c.Collection&&{Map:c.Collection,Seq:c.Collection},c):c}function kN(c,a,i,r){var o,f,h,d,y;if(typeof i=="function")return i(c,a,r);if(ms(a))return(o=i.Map)==null?void 0:o.call(i,c,a,r);if(ds(a))return(f=i.Seq)==null?void 0:f.call(i,c,a,r);if(Wn(a))return(h=i.Pair)==null?void 0:h.call(i,c,a,r);if(Gn(a))return(d=i.Scalar)==null?void 0:d.call(i,c,a,r);if(ni(a))return(y=i.Alias)==null?void 0:y.call(i,c,a,r)}function _N(c,a,i){const r=a[a.length-1];if(Xn(r))r.items[c]=i;else if(Wn(r))c==="key"?r.key=i:r.value=i;else if(hr(r))r.contents=i;else{const o=ni(r)?"alias":"scalar";throw new Error(`Cannot replace node with ${o} parent`)}}const EN={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},NN=c=>c.replace(/[!,[\]{}]/g,a=>EN[a]);class Ne{constructor(a,i){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},Ne.defaultYaml,a),this.tags=Object.assign({},Ne.defaultTags,i)}clone(){const a=new Ne(this.yaml,this.tags);return a.docStart=this.docStart,a}atDocument(){const a=new Ne(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:Ne.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},Ne.defaultTags);break}return a}add(a,i){this.atNextDocument&&(this.yaml={explicit:Ne.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},Ne.defaultTags),this.atNextDocument=!1);const r=a.trim().split(/[ \t]+/),o=r.shift();switch(o){case"%TAG":{if(r.length!==2&&(i(0,"%TAG directive should contain exactly two parts"),r.length<2))return!1;const[f,h]=r;return this.tags[f]=h,!0}case"%YAML":{if(this.yaml.explicit=!0,r.length!==1)return i(0,"%YAML directive should contain exactly one part"),!1;const[f]=r;if(f==="1.1"||f==="1.2")return this.yaml.version=f,!0;{const h=/^\d+\.\d+$/.test(f);return i(6,`Unsupported YAML version ${f}`,h),!1}}default:return i(0,`Unknown directive ${o}`,!0),!1}}tagName(a,i){if(a==="!")return"!";if(a[0]!=="!")return i(`Not a valid tag: ${a}`),null;if(a[1]==="<"){const h=a.slice(2,-1);return h==="!"||h==="!!"?(i(`Verbatim tags aren't resolved, so ${a} is invalid.`),null):(a[a.length-1]!==">"&&i("Verbatim tags must end with a >"),h)}const[,r,o]=a.match(/^(.*!)([^!]*)$/s);o||i(`The ${a} tag has no suffix`);const f=this.tags[r];if(f)try{return f+decodeURIComponent(o)}catch(h){return i(String(h)),null}return r==="!"?a:(i(`Could not resolve tag: ${a}`),null)}tagString(a){for(const[i,r]of Object.entries(this.tags))if(a.startsWith(r))return i+NN(a.substring(r.length));return a[0]==="!"?a:`!<${a}>`}toString(a){const i=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],r=Object.entries(this.tags);let o;if(a&&r.length>0&&$n(a.contents)){const f={};ei(a.contents,(h,d)=>{$n(d)&&d.tag&&(f[d.tag]=!0)}),o=Object.keys(f)}else o=[];for(const[f,h]of r)f==="!!"&&h==="tag:yaml.org,2002:"||(!a||o.some(d=>d.startsWith(h)))&&i.push(`%TAG ${f} ${h}`);return i.join(`
`)}}Ne.defaultYaml={explicit:!1,version:"1.2"};Ne.defaultTags={"!!":"tag:yaml.org,2002:"};function by(c){if(/[\x00-\x19\s,[\]{}]/.test(c)){const i=`Anchor must not contain whitespace or control characters: ${JSON.stringify(c)}`;throw new Error(i)}return!0}function vy(c){const a=new Set;return ei(c,{Value(i,r){r.anchor&&a.add(r.anchor)}}),a}function ky(c,a){for(let i=1;;++i){const r=`${c}${i}`;if(!a.has(r))return r}}function SN(c,a){const i=[],r=new Map;let o=null;return{onAnchor:f=>{i.push(f),o??(o=vy(c));const h=ky(a,o);return o.add(h),h},setAnchors:()=>{for(const f of i){const h=r.get(f);if(typeof h=="object"&&h.anchor&&(Gn(h.node)||Xn(h.node)))h.node.anchor=h.anchor;else{const d=new Error("Failed to resolve repeated object (this should not happen)");throw d.source=f,d}}},sourceObjects:r}}function Xa(c,a,i,r){if(r&&typeof r=="object")if(Array.isArray(r))for(let o=0,f=r.length;o<f;++o){const h=r[o],d=Xa(c,r,String(o),h);d===void 0?delete r[o]:d!==h&&(r[o]=d)}else if(r instanceof Map)for(const o of Array.from(r.keys())){const f=r.get(o),h=Xa(c,r,o,f);h===void 0?r.delete(o):h!==f&&r.set(o,h)}else if(r instanceof Set)for(const o of Array.from(r)){const f=Xa(c,r,o,o);f===void 0?r.delete(o):f!==o&&(r.delete(o),r.add(f))}else for(const[o,f]of Object.entries(r)){const h=Xa(c,r,o,f);h===void 0?delete r[o]:h!==f&&(r[o]=h)}return c.call(a,i,r)}function nt(c,a,i){if(Array.isArray(c))return c.map((r,o)=>nt(r,String(o),i));if(c&&typeof c.toJSON=="function"){if(!i||!yy(c))return c.toJSON(a,i);const r={aliasCount:0,count:1,res:void 0};i.anchors.set(c,r),i.onCreate=f=>{r.res=f,delete i.onCreate};const o=c.toJSON(a,i);return i.onCreate&&i.onCreate(o),o}return typeof c=="bigint"&&!(i!=null&&i.keep)?Number(c):c}class Uf{constructor(a){Object.defineProperty(this,et,{value:a})}clone(){const a=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(a.range=this.range.slice()),a}toJS(a,{mapAsMap:i,maxAliasCount:r,onAnchor:o,reviver:f}={}){if(!hr(a))throw new TypeError("A document argument is required");const h={anchors:new Map,doc:a,keep:!0,mapAsMap:i===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},d=nt(this,"",h);if(typeof o=="function")for(const{count:y,res:g}of h.anchors.values())o(g,y);return typeof f=="function"?Xa(f,{"":d},"",d):d}}class Hf extends Uf{constructor(a){super(Gf),this.source=a,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(a,i){if((i==null?void 0:i.maxAliasCount)===0)throw new ReferenceError("Alias resolution is disabled");let r;i!=null&&i.aliasResolveCache?r=i.aliasResolveCache:(r=[],ei(a,{Node:(f,h)=>{(ni(h)||yy(h))&&r.push(h)}}),i&&(i.aliasResolveCache=r));let o;for(const f of r){if(f===this)break;f.anchor===this.source&&(o=f)}if(o&&i){const{anchors:f,doc:h,maxAliasCount:d}=i;let y=f.get(o);if(y||(nt(o,null,i),y=f.get(o)),(y==null?void 0:y.res)===void 0){const g="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(g)}if(d>=0&&(y.count+=1,y.aliasCount===0&&(y.aliasCount=er(h,o,f)),y.count*y.aliasCount>d)){const g="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(g)}}return o}toJSON(a,i){if(!i)return{source:this.source};const r=this.resolve(i.doc,i);if(!r){const o=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(o)}return i.anchors.get(r).res}toString(a,i,r){const o=`*${this.source}`;if(a){if(by(this.source),a.options.verifyAliasOrder&&!a.anchors.has(this.source)){const f=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(f)}if(a.implicitKey)return`${o} `}return o}}function er(c,a,i){if(ni(a)){const r=a.resolve(c),o=i&&r&&i.get(r);return o?o.count*o.aliasCount:0}else if(Xn(a)){let r=0;for(const o of a.items){const f=er(c,o,i);f>r&&(r=f)}return r}else if(Wn(a)){const r=er(c,a.key,i),o=er(c,a.value,i);return Math.max(r,o)}return 1}const _y=c=>!c||typeof c!="function"&&typeof c!="object";class rn extends Uf{constructor(a){super(St),this.value=a}toJSON(a,i){return i!=null&&i.keep?this.value:nt(this.value,a,i)}toString(){return String(this.value)}}rn.BLOCK_FOLDED="BLOCK_FOLDED";rn.BLOCK_LITERAL="BLOCK_LITERAL";rn.PLAIN="PLAIN";rn.QUOTE_DOUBLE="QUOTE_DOUBLE";rn.QUOTE_SINGLE="QUOTE_SINGLE";const wN="tag:yaml.org,2002:";function xN(c,a,i){if(a){const r=i.filter(f=>f.tag===a),o=r.find(f=>!f.format)??r[0];if(!o)throw new Error(`Tag ${a} not found`);return o}return i.find(r=>{var o;return((o=r.identify)==null?void 0:o.call(r,c))&&!r.format})}function us(c,a,i){var k,_,S;if(hr(c)&&(c=c.contents),$n(c))return c;if(Wn(c)){const B=(_=(k=i.schema[Nl]).createNode)==null?void 0:_.call(k,i.schema,null,i);return B.items.push(c),B}(c instanceof String||c instanceof Number||c instanceof Boolean||typeof BigInt<"u"&&c instanceof BigInt)&&(c=c.valueOf());const{aliasDuplicateObjects:r,onAnchor:o,onTagObj:f,schema:h,sourceObjects:d}=i;let y;if(r&&c&&typeof c=="object"){if(y=d.get(c),y)return y.anchor??(y.anchor=o(c)),new Hf(y.anchor);y={anchor:null,node:null},d.set(c,y)}a!=null&&a.startsWith("!!")&&(a=wN+a.slice(2));let g=xN(c,a,h.tags);if(!g){if(c&&typeof c.toJSON=="function"&&(c=c.toJSON()),!c||typeof c!="object"){const B=new rn(c);return y&&(y.node=B),B}g=c instanceof Map?h[Nl]:Symbol.iterator in Object(c)?h[Pa]:h[Nl]}f&&(f(g),delete i.onTagObj);const v=g!=null&&g.createNode?g.createNode(i.schema,c,i):typeof((S=g==null?void 0:g.nodeClass)==null?void 0:S.from)=="function"?g.nodeClass.from(i.schema,c,i):new rn(c);return a?v.tag=a:g.default||(v.tag=g.tag),y&&(y.node=v),v}function cr(c,a,i){let r=i;for(let o=a.length-1;o>=0;--o){const f=a[o];if(typeof f=="number"&&Number.isInteger(f)&&f>=0){const h=[];h[f]=r,r=h}else r=new Map([[f,r]])}return us(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:c,sourceObjects:new Map})}const as=c=>c==null||typeof c=="object"&&!!c[Symbol.iterator]().next().done;class Ey extends Uf{constructor(a,i){super(a),Object.defineProperty(this,"schema",{value:i,configurable:!0,enumerable:!1,writable:!0})}clone(a){const i=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return a&&(i.schema=a),i.items=i.items.map(r=>$n(r)||Wn(r)?r.clone(a):r),this.range&&(i.range=this.range.slice()),i}addIn(a,i){if(as(a))this.add(i);else{const[r,...o]=a,f=this.get(r,!0);if(Xn(f))f.addIn(o,i);else if(f===void 0&&this.schema)this.set(r,cr(this.schema,o,i));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${o}`)}}deleteIn(a){const[i,...r]=a;if(r.length===0)return this.delete(i);const o=this.get(i,!0);if(Xn(o))return o.deleteIn(r);throw new Error(`Expected YAML collection at ${i}. Remaining path: ${r}`)}getIn(a,i){const[r,...o]=a,f=this.get(r,!0);return o.length===0?!i&&Gn(f)?f.value:f:Xn(f)?f.getIn(o,i):void 0}hasAllNullValues(a){return this.items.every(i=>{if(!Wn(i))return!1;const r=i.value;return r==null||a&&Gn(r)&&r.value==null&&!r.commentBefore&&!r.comment&&!r.tag})}hasIn(a){const[i,...r]=a;if(r.length===0)return this.has(i);const o=this.get(i,!0);return Xn(o)?o.hasIn(r):!1}setIn(a,i){const[r,...o]=a;if(o.length===0)this.set(r,i);else{const f=this.get(r,!0);if(Xn(f))f.setIn(o,i);else if(f===void 0&&this.schema)this.set(r,cr(this.schema,o,i));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${o}`)}}}const AN=c=>c.replace(/^(?!$)(?: $)?/gm,"#");function Vt(c,a){return/^\n+$/.test(c)?c.substring(1):a?c.replace(/^(?! *$)/gm,a):c}const $l=(c,a,i)=>c.endsWith(`
`)?Vt(i,a):i.includes(`
`)?`
`+Vt(i,a):(c.endsWith(" ")?"":" ")+i,Ny="flow",Nf="block",tr="quoted";function mr(c,a,i="flow",{indentAtStart:r,lineWidth:o=80,minContentWidth:f=20,onFold:h,onOverflow:d}={}){if(!o||o<0)return c;o<f&&(f=0);const y=Math.max(1+f,1+o-a.length);if(c.length<=y)return c;const g=[],v={};let k=o-a.length;typeof r=="number"&&(r>o-Math.max(2,f)?g.push(0):k=o-r);let _,S,B=!1,x=-1,q=-1,D=-1;i===Nf&&(x=Yp(c,x,a.length),x!==-1&&(k=x+y));for(let R;R=c[x+=1];){if(i===tr&&R==="\\"){switch(q=x,c[x+1]){case"x":x+=3;break;case"u":x+=5;break;case"U":x+=9;break;default:x+=1}D=x}if(R===`
`)i===Nf&&(x=Yp(c,x,a.length)),k=x+a.length+y,_=void 0;else{if(R===" "&&S&&S!==" "&&S!==`
`&&S!=="	"){const Y=c[x+1];Y&&Y!==" "&&Y!==`
`&&Y!=="	"&&(_=x)}if(x>=k)if(_)g.push(_),k=_+y,_=void 0;else if(i===tr){for(;S===" "||S==="	";)S=R,R=c[x+=1],B=!0;const Y=x>D+1?x-2:q-1;if(v[Y])return c;g.push(Y),v[Y]=!0,k=Y+y,_=void 0}else B=!0}S=R}if(B&&d&&d(),g.length===0)return c;h&&h();let I=c.slice(0,g[0]);for(let R=0;R<g.length;++R){const Y=g[R],Q=g[R+1]||c.length;Y===0?I=`
${a}${c.slice(0,Q)}`:(i===tr&&v[Y]&&(I+=`${c[Y]}\\`),I+=`
${a}${c.slice(Y+1,Q)}`)}return I}function Yp(c,a,i){let r=a,o=a+1,f=c[o];for(;f===" "||f==="	";)if(a<o+i)f=c[++a];else{do f=c[++a];while(f&&f!==`
`);r=a,o=a+1,f=c[o]}return r}const dr=(c,a)=>({indentAtStart:a?c.indent.length:c.indentAtStart,lineWidth:c.options.lineWidth,minContentWidth:c.options.minContentWidth}),gr=c=>/^(%|---|\.\.\.)/m.test(c);function TN(c,a,i){if(!a||a<0)return!1;const r=a-i,o=c.length;if(o<=r)return!1;for(let f=0,h=0;f<o;++f)if(c[f]===`
`){if(f-h>r)return!0;if(h=f+1,o-h<=r)return!1}return!0}function rs(c,a){const i=JSON.stringify(c);if(a.options.doubleQuotedAsJSON)return i;const{implicitKey:r}=a,o=a.options.doubleQuotedMinMultiLineLength,f=a.indent||(gr(c)?"  ":"");let h="",d=0;for(let y=0,g=i[y];g;g=i[++y])if(g===" "&&i[y+1]==="\\"&&i[y+2]==="n"&&(h+=i.slice(d,y)+"\\ ",y+=1,d=y,g="\\"),g==="\\")switch(i[y+1]){case"u":{h+=i.slice(d,y);const v=i.substr(y+2,4);switch(v){case"0000":h+="\\0";break;case"0007":h+="\\a";break;case"000b":h+="\\v";break;case"001b":h+="\\e";break;case"0085":h+="\\N";break;case"00a0":h+="\\_";break;case"2028":h+="\\L";break;case"2029":h+="\\P";break;default:v.substr(0,2)==="00"?h+="\\x"+v.substr(2):h+=i.substr(y,6)}y+=5,d=y+1}break;case"n":if(r||i[y+2]==='"'||i.length<o)y+=1;else{for(h+=i.slice(d,y)+`

`;i[y+2]==="\\"&&i[y+3]==="n"&&i[y+4]!=='"';)h+=`
`,y+=2;h+=f,i[y+2]===" "&&(h+="\\"),y+=1,d=y+1}break;default:y+=1}return h=d?h+i.slice(d):i,r?h:mr(h,f,tr,dr(a,!1))}function Sf(c,a){if(a.options.singleQuote===!1||a.implicitKey&&c.includes(`
`)||/[ \t]\n|\n[ \t]/.test(c))return rs(c,a);const i=a.indent||(gr(c)?"  ":""),r="'"+c.replace(/'/g,"''").replace(/\n+/g,`$&
${i}`)+"'";return a.implicitKey?r:mr(r,i,Ny,dr(a,!1))}function $a(c,a){const{singleQuote:i}=a.options;let r;if(i===!1)r=rs;else{const o=c.includes('"'),f=c.includes("'");o&&!f?r=Sf:f&&!o?r=rs:r=i?Sf:rs}return r(c,a)}let wf;try{wf=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{wf=/\n+(?!\n|$)/g}function lr({comment:c,type:a,value:i},r,o,f){const{blockQuote:h,commentString:d,lineWidth:y}=r.options;if(!h||/\n[\t ]+$/.test(i))return $a(i,r);const g=r.indent||(r.forceBlockIndent||gr(i)?"  ":""),v=h==="literal"?!0:h==="folded"||a===rn.BLOCK_FOLDED?!1:a===rn.BLOCK_LITERAL?!0:!TN(i,y,g.length);if(!i)return v?`|
`:`>
`;let k,_;for(_=i.length;_>0;--_){const Q=i[_-1];if(Q!==`
`&&Q!=="	"&&Q!==" ")break}let S=i.substring(_);const B=S.indexOf(`
`);B===-1?k="-":i===S||B!==S.length-1?(k="+",f&&f()):k="",S&&(i=i.slice(0,-S.length),S[S.length-1]===`
`&&(S=S.slice(0,-1)),S=S.replace(wf,`$&${g}`));let x=!1,q,D=-1;for(q=0;q<i.length;++q){const Q=i[q];if(Q===" ")x=!0;else if(Q===`
`)D=q;else break}let I=i.substring(0,D<q?D+1:q);I&&(i=i.substring(I.length),I=I.replace(/\n+/g,`$&${g}`));let Y=(x?g?"2":"1":"")+k;if(c&&(Y+=" "+d(c.replace(/ ?[\r\n]+/g," ")),o&&o()),!v){const Q=i.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${g}`);let $=!1;const G=dr(r,!0);h!=="folded"&&a!==rn.BLOCK_FOLDED&&(G.onOverflow=()=>{$=!0});const U=mr(`${I}${Q}${S}`,g,Nf,G);if(!$)return`>${Y}
${g}${U}`}return i=i.replace(/\n+/g,`$&${g}`),`|${Y}
${g}${I}${i}${S}`}function zN(c,a,i,r){const{type:o,value:f}=c,{actualString:h,implicitKey:d,indent:y,indentStep:g,inFlow:v}=a;if(d&&f.includes(`
`)||v&&/[[\]{},]/.test(f))return $a(f,a);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(f))return d||v||!f.includes(`
`)?$a(f,a):lr(c,a,i,r);if(!d&&!v&&o!==rn.PLAIN&&f.includes(`
`))return lr(c,a,i,r);if(gr(f)){if(y==="")return a.forceBlockIndent=!0,lr(c,a,i,r);if(d&&y===g)return $a(f,a)}const k=f.replace(/\n+/g,`$&
${y}`);if(h){const _=x=>{var q;return x.default&&x.tag!=="tag:yaml.org,2002:str"&&((q=x.test)==null?void 0:q.test(k))},{compat:S,tags:B}=a.doc.schema;if(B.some(_)||S!=null&&S.some(_))return $a(f,a)}return d?k:mr(k,y,Ny,dr(a,!1))}function Yf(c,a,i,r){const{implicitKey:o,inFlow:f}=a,h=typeof c.value=="string"?c:Object.assign({},c,{value:String(c.value)});let{type:d}=c;d!==rn.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(h.value)&&(d=rn.QUOTE_DOUBLE);const y=v=>{switch(v){case rn.BLOCK_FOLDED:case rn.BLOCK_LITERAL:return o||f?$a(h.value,a):lr(h,a,i,r);case rn.QUOTE_DOUBLE:return rs(h.value,a);case rn.QUOTE_SINGLE:return Sf(h.value,a);case rn.PLAIN:return zN(h,a,i,r);default:return null}};let g=y(d);if(g===null){const{defaultKeyType:v,defaultStringType:k}=a.options,_=o&&v||k;if(g=y(_),g===null)throw new Error(`Unsupported default string type ${_}`)}return g}function Sy(c,a){const i=Object.assign({blockQuote:!0,commentString:AN,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},c.schema.toStringOptions,a);let r;switch(i.collectionStyle){case"block":r=!1;break;case"flow":r=!0;break;default:r=null}return{anchors:new Set,doc:c,flowCollectionPadding:i.flowCollectionPadding?" ":"",indent:"",indentStep:typeof i.indent=="number"?" ".repeat(i.indent):"  ",inFlow:r,options:i}}function ON(c,a){var o;if(a.tag){const f=c.filter(h=>h.tag===a.tag);if(f.length>0)return f.find(h=>h.format===a.format)??f[0]}let i,r;if(Gn(a)){r=a.value;let f=c.filter(h=>{var d;return(d=h.identify)==null?void 0:d.call(h,r)});if(f.length>1){const h=f.filter(d=>d.test);h.length>0&&(f=h)}i=f.find(h=>h.format===a.format)??f.find(h=>!h.format)}else r=a,i=c.find(f=>f.nodeClass&&r instanceof f.nodeClass);if(!i){const f=((o=r==null?void 0:r.constructor)==null?void 0:o.name)??(r===null?"null":typeof r);throw new Error(`Tag not resolved for ${f} value`)}return i}function CN(c,a,{anchors:i,doc:r}){if(!r.directives)return"";const o=[],f=(Gn(c)||Xn(c))&&c.anchor;f&&by(f)&&(i.add(f),o.push(`&${f}`));const h=c.tag??(a.default?null:a.tag);return h&&o.push(r.directives.tagString(h)),o.join(" ")}function Ja(c,a,i,r){var y;if(Wn(c))return c.toString(a,i,r);if(ni(c)){if(a.doc.directives)return c.toString(a);if((y=a.resolvedAliases)!=null&&y.has(c))throw new TypeError("Cannot stringify circular structure without alias nodes");a.resolvedAliases?a.resolvedAliases.add(c):a.resolvedAliases=new Set([c]),c=c.resolve(a.doc)}let o;const f=$n(c)?c:a.doc.createNode(c,{onTagObj:g=>o=g});o??(o=ON(a.doc.schema.tags,f));const h=CN(f,o,a);h.length>0&&(a.indentAtStart=(a.indentAtStart??0)+h.length+1);const d=typeof o.stringify=="function"?o.stringify(f,a,i,r):Gn(f)?Yf(f,a,i,r):f.toString(a,i,r);return h?Gn(f)||d[0]==="{"||d[0]==="["?`${h} ${d}`:`${h}
${a.indent}${d}`:d}function jN({key:c,value:a},i,r,o){const{allNullValues:f,doc:h,indent:d,indentStep:y,options:{commentString:g,indentSeq:v,simpleKeys:k}}=i;let _=$n(c)&&c.comment||null;if(k){if(_)throw new Error("With simple keys, key nodes cannot have comments");if(Xn(c)||!$n(c)&&typeof c=="object"){const G="With simple keys, collection cannot be used as a key value";throw new Error(G)}}let S=!k&&(!c||_&&a==null&&!i.inFlow||Xn(c)||(Gn(c)?c.type===rn.BLOCK_FOLDED||c.type===rn.BLOCK_LITERAL:typeof c=="object"));i=Object.assign({},i,{allNullValues:!1,implicitKey:!S&&(k||!f),indent:d+y});let B=!1,x=!1,q=Ja(c,i,()=>B=!0,()=>x=!0);if(!S&&!i.inFlow&&q.length>1024){if(k)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");S=!0}if(i.inFlow){if(f||a==null)return B&&r&&r(),q===""?"?":S?`? ${q}`:q}else if(f&&!k||a==null&&S)return q=`? ${q}`,_&&!B?q+=$l(q,i.indent,g(_)):x&&o&&o(),q;B&&(_=null),S?(_&&(q+=$l(q,i.indent,g(_))),q=`? ${q}
${d}:`):(q=`${q}:`,_&&(q+=$l(q,i.indent,g(_))));let D,I,R;$n(a)?(D=!!a.spaceBefore,I=a.commentBefore,R=a.comment):(D=!1,I=null,R=null,a&&typeof a=="object"&&(a=h.createNode(a))),i.implicitKey=!1,!S&&!_&&Gn(a)&&(i.indentAtStart=q.length+1),x=!1,!v&&y.length>=2&&!i.inFlow&&!S&&ds(a)&&!a.flow&&!a.tag&&!a.anchor&&(i.indent=i.indent.substring(2));let Y=!1;const Q=Ja(a,i,()=>Y=!0,()=>x=!0);let $=" ";if(_||D||I){if($=D?`
`:"",I){const G=g(I);$+=`
${Vt(G,i.indent)}`}Q===""&&!i.inFlow?$===`
`&&R&&($=`

`):$+=`
${i.indent}`}else if(!S&&Xn(a)){const G=Q[0],U=Q.indexOf(`
`),en=U!==-1,an=i.inFlow??a.flow??a.items.length===0;if(en||!an){let pn=!1;if(en&&(G==="&"||G==="!")){let zn=Q.indexOf(" ");G==="&"&&zn!==-1&&zn<U&&Q[zn+1]==="!"&&(zn=Q.indexOf(" ",zn+1)),(zn===-1||U<zn)&&(pn=!0)}pn||($=`
${i.indent}`)}}else(Q===""||Q[0]===`
`)&&($="");return q+=$+Q,i.inFlow?Y&&r&&r():R&&!Y?q+=$l(q,i.indent,g(R)):x&&o&&o(),q}function wy(c,a){(c==="debug"||c==="warn")&&console.warn(a)}const Wc="<<",It={identify:c=>c===Wc||typeof c=="symbol"&&c.description===Wc,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new rn(Symbol(Wc)),{addToJSMap:xy}),stringify:()=>Wc},qN=(c,a)=>(It.identify(a)||Gn(a)&&(!a.type||a.type===rn.PLAIN)&&It.identify(a.value))&&(c==null?void 0:c.doc.schema.tags.some(i=>i.tag===It.tag&&i.default));function xy(c,a,i){const r=Ay(c,i);if(ds(r))for(const o of r.items)ff(c,a,o);else if(Array.isArray(r))for(const o of r)ff(c,a,o);else ff(c,a,r)}function ff(c,a,i){const r=Ay(c,i);if(!ms(r))throw new Error("Merge sources must be maps or map aliases");const o=r.toJSON(null,c,Map);for(const[f,h]of o)a instanceof Map?a.has(f)||a.set(f,h):a instanceof Set?a.add(f):Object.prototype.hasOwnProperty.call(a,f)||Object.defineProperty(a,f,{value:h,writable:!0,enumerable:!0,configurable:!0});return a}function Ay(c,a){return c&&ni(a)?a.resolve(c.doc,c):a}function Ty(c,a,{key:i,value:r}){if($n(i)&&i.addToJSMap)i.addToJSMap(c,a,r);else if(qN(c,i))xy(c,a,r);else{const o=nt(i,"",c);if(a instanceof Map)a.set(o,nt(r,o,c));else if(a instanceof Set)a.add(o);else{const f=BN(i,o,c),h=nt(r,f,c);f in a?Object.defineProperty(a,f,{value:h,writable:!0,enumerable:!0,configurable:!0}):a[f]=h}}return a}function BN(c,a,i){if(a===null)return"";if(typeof a!="object")return String(a);if($n(c)&&(i!=null&&i.doc)){const r=Sy(i.doc,{});r.anchors=new Set;for(const f of i.anchors.keys())r.anchors.add(f.anchor);r.inFlow=!0,r.inStringifyKey=!0;const o=c.toString(r);if(!i.mapKeyWarned){let f=JSON.stringify(o);f.length>40&&(f=f.substring(0,36)+'..."'),wy(i.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${f}. Set mapAsMap: true to use object keys.`),i.mapKeyWarned=!0}return o}return JSON.stringify(a)}function Kf(c,a,i){const r=us(c,void 0,i),o=us(a,void 0,i);return new we(r,o)}class we{constructor(a,i=null){Object.defineProperty(this,et,{value:py}),this.key=a,this.value=i}clone(a){let{key:i,value:r}=this;return $n(i)&&(i=i.clone(a)),$n(r)&&(r=r.clone(a)),new we(i,r)}toJSON(a,i){const r=i!=null&&i.mapAsMap?new Map:{};return Ty(i,r,this)}toString(a,i,r){return a!=null&&a.doc?jN(this,a,i,r):JSON.stringify(this)}}function zy(c,a,i){return(a.inFlow??c.flow?MN:RN)(c,a,i)}function RN({comment:c,items:a},i,{blockItemPrefix:r,flowChars:o,itemIndent:f,onChompKeep:h,onComment:d}){const{indent:y,options:{commentString:g}}=i,v=Object.assign({},i,{indent:f,type:null});let k=!1;const _=[];for(let B=0;B<a.length;++B){const x=a[B];let q=null;if($n(x))!k&&x.spaceBefore&&_.push(""),rr(i,_,x.commentBefore,k),x.comment&&(q=x.comment);else if(Wn(x)){const I=$n(x.key)?x.key:null;I&&(!k&&I.spaceBefore&&_.push(""),rr(i,_,I.commentBefore,k))}k=!1;let D=Ja(x,v,()=>q=null,()=>k=!0);q&&(D+=$l(D,f,g(q))),k&&q&&(k=!1),_.push(r+D)}let S;if(_.length===0)S=o.start+o.end;else{S=_[0];for(let B=1;B<_.length;++B){const x=_[B];S+=x?`
${y}${x}`:`
`}}return c?(S+=`
`+Vt(g(c),y),d&&d()):k&&h&&h(),S}function MN({items:c},a,{flowChars:i,itemIndent:r}){const{indent:o,indentStep:f,flowCollectionPadding:h,options:{commentString:d}}=a;r+=f;const y=Object.assign({},a,{indent:r,inFlow:!0,type:null});let g=!1,v=0;const k=[];for(let B=0;B<c.length;++B){const x=c[B];let q=null;if($n(x))x.spaceBefore&&k.push(""),rr(a,k,x.commentBefore,!1),x.comment&&(q=x.comment);else if(Wn(x)){const I=$n(x.key)?x.key:null;I&&(I.spaceBefore&&k.push(""),rr(a,k,I.commentBefore,!1),I.comment&&(g=!0));const R=$n(x.value)?x.value:null;R?(R.comment&&(q=R.comment),R.commentBefore&&(g=!0)):x.value==null&&(I!=null&&I.comment)&&(q=I.comment)}q&&(g=!0);let D=Ja(x,y,()=>q=null);g||(g=k.length>v||D.includes(`
`)),B<c.length-1?D+=",":a.options.trailingComma&&(a.options.lineWidth>0&&(g||(g=k.reduce((I,R)=>I+R.length+2,2)+(D.length+2)>a.options.lineWidth)),g&&(D+=",")),q&&(D+=$l(D,r,d(q))),k.push(D),v=k.length}const{start:_,end:S}=i;if(k.length===0)return _+S;if(!g){const B=k.reduce((x,q)=>x+q.length+2,2);g=a.options.lineWidth>0&&B>a.options.lineWidth}if(g){let B=_;for(const x of k)B+=x?`
${f}${o}${x}`:`
`;return`${B}
${o}${S}`}else return`${_}${h}${k.join(" ")}${h}${S}`}function rr({indent:c,options:{commentString:a}},i,r,o){if(r&&o&&(r=r.replace(/^\n+/,"")),r){const f=Vt(a(r),c);i.push(f.trimStart())}}function Wl(c,a){const i=Gn(a)?a.value:a;for(const r of c)if(Wn(r)&&(r.key===a||r.key===i||Gn(r.key)&&r.key.value===i))return r}class Pe extends Ey{static get tagName(){return"tag:yaml.org,2002:map"}constructor(a){super(Nl,a),this.items=[]}static from(a,i,r){const{keepUndefined:o,replacer:f}=r,h=new this(a),d=(y,g)=>{if(typeof f=="function")g=f.call(i,y,g);else if(Array.isArray(f)&&!f.includes(y))return;(g!==void 0||o)&&h.items.push(Kf(y,g,r))};if(i instanceof Map)for(const[y,g]of i)d(y,g);else if(i&&typeof i=="object")for(const y of Object.keys(i))d(y,i[y]);return typeof a.sortMapEntries=="function"&&h.items.sort(a.sortMapEntries),h}add(a,i){var h;let r;Wn(a)?r=a:!a||typeof a!="object"||!("key"in a)?r=new we(a,a==null?void 0:a.value):r=new we(a.key,a.value);const o=Wl(this.items,r.key),f=(h=this.schema)==null?void 0:h.sortMapEntries;if(o){if(!i)throw new Error(`Key ${r.key} already set`);Gn(o.value)&&_y(r.value)?o.value.value=r.value:o.value=r.value}else if(f){const d=this.items.findIndex(y=>f(r,y)<0);d===-1?this.items.push(r):this.items.splice(d,0,r)}else this.items.push(r)}delete(a){const i=Wl(this.items,a);return i?this.items.splice(this.items.indexOf(i),1).length>0:!1}get(a,i){const r=Wl(this.items,a),o=r==null?void 0:r.value;return(!i&&Gn(o)?o.value:o)??void 0}has(a){return!!Wl(this.items,a)}set(a,i){this.add(new we(a,i),!0)}toJSON(a,i,r){const o=r?new r:i!=null&&i.mapAsMap?new Map:{};i!=null&&i.onCreate&&i.onCreate(o);for(const f of this.items)Ty(i,o,f);return o}toString(a,i,r){if(!a)return JSON.stringify(this);for(const o of this.items)if(!Wn(o))throw new Error(`Map items must all be pairs; found ${JSON.stringify(o)} instead`);return!a.allNullValues&&this.hasAllNullValues(!1)&&(a=Object.assign({},a,{allNullValues:!0})),zy(this,a,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:a.indent||"",onChompKeep:r,onComment:i})}}const ti={collection:"map",default:!0,nodeClass:Pe,tag:"tag:yaml.org,2002:map",resolve(c,a){return ms(c)||a("Expected a mapping for this tag"),c},createNode:(c,a,i)=>Pe.from(c,a,i)};class Jl extends Ey{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(a){super(Pa,a),this.items=[]}add(a){this.items.push(a)}delete(a){const i=Zc(a);return typeof i!="number"?!1:this.items.splice(i,1).length>0}get(a,i){const r=Zc(a);if(typeof r!="number")return;const o=this.items[r];return!i&&Gn(o)?o.value:o}has(a){const i=Zc(a);return typeof i=="number"&&i<this.items.length}set(a,i){const r=Zc(a);if(typeof r!="number")throw new Error(`Expected a valid index, not ${a}.`);const o=this.items[r];Gn(o)&&_y(i)?o.value=i:this.items[r]=i}toJSON(a,i){const r=[];i!=null&&i.onCreate&&i.onCreate(r);let o=0;for(const f of this.items)r.push(nt(f,String(o++),i));return r}toString(a,i,r){return a?zy(this,a,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(a.indent||"")+"  ",onChompKeep:r,onComment:i}):JSON.stringify(this)}static from(a,i,r){const{replacer:o}=r,f=new this(a);if(i&&Symbol.iterator in Object(i)){let h=0;for(let d of i){if(typeof o=="function"){const y=i instanceof Set?d:String(h++);d=o.call(i,y,d)}f.items.push(us(d,void 0,r))}}return f}}function Zc(c){let a=Gn(c)?c.value:c;return a&&typeof a=="string"&&(a=Number(a)),typeof a=="number"&&Number.isInteger(a)&&a>=0?a:null}const li={collection:"seq",default:!0,nodeClass:Jl,tag:"tag:yaml.org,2002:seq",resolve(c,a){return ds(c)||a("Expected a sequence for this tag"),c},createNode:(c,a,i)=>Jl.from(c,a,i)},pr={identify:c=>typeof c=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:c=>c,stringify(c,a,i,r){return a=Object.assign({actualString:!0},a),Yf(c,a,i,r)}},yr={identify:c=>c==null,createNode:()=>new rn(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new rn(null),stringify:({source:c},a)=>typeof c=="string"&&yr.test.test(c)?c:a.options.nullStr},Vf={identify:c=>typeof c=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:c=>new rn(c[0]==="t"||c[0]==="T"),stringify({source:c,value:a},i){if(c&&Vf.test.test(c)){const r=c[0]==="t"||c[0]==="T";if(a===r)return c}return a?i.options.trueStr:i.options.falseStr}};function ut({format:c,minFractionDigits:a,tag:i,value:r}){if(typeof r=="bigint")return String(r);const o=typeof r=="number"?r:Number(r);if(!isFinite(o))return isNaN(o)?".nan":o<0?"-.inf":".inf";let f=Object.is(r,-0)?"-0":JSON.stringify(r);if(!c&&a&&(!i||i==="tag:yaml.org,2002:float")&&/^-?\d/.test(f)&&!f.includes("e")){let h=f.indexOf(".");h<0&&(h=f.length,f+=".");let d=a-(f.length-h-1);for(;d-- >0;)f+="0"}return f}const Oy={identify:c=>typeof c=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:c=>c.slice(-3).toLowerCase()==="nan"?NaN:c[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:ut},Cy={identify:c=>typeof c=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:c=>parseFloat(c),stringify(c){const a=Number(c.value);return isFinite(a)?a.toExponential():ut(c)}},jy={identify:c=>typeof c=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(c){const a=new rn(parseFloat(c)),i=c.indexOf(".");return i!==-1&&c[c.length-1]==="0"&&(a.minFractionDigits=c.length-i-1),a},stringify:ut},br=c=>typeof c=="bigint"||Number.isInteger(c),If=(c,a,i,{intAsBigInt:r})=>r?BigInt(c):parseInt(c.substring(a),i);function qy(c,a,i){const{value:r}=c;return br(r)&&r>=0?i+r.toString(a):ut(c)}const By={identify:c=>br(c)&&c>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(c,a,i)=>If(c,2,8,i),stringify:c=>qy(c,8,"0o")},Ry={identify:br,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(c,a,i)=>If(c,0,10,i),stringify:ut},My={identify:c=>br(c)&&c>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(c,a,i)=>If(c,2,16,i),stringify:c=>qy(c,16,"0x")},LN=[ti,li,pr,yr,Vf,By,Ry,My,Oy,Cy,jy];function Kp(c){return typeof c=="bigint"||Number.isInteger(c)}const Jc=({value:c})=>JSON.stringify(c),DN=[{identify:c=>typeof c=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:c=>c,stringify:Jc},{identify:c=>c==null,createNode:()=>new rn(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Jc},{identify:c=>typeof c=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:c=>c==="true",stringify:Jc},{identify:Kp,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(c,a,{intAsBigInt:i})=>i?BigInt(c):parseInt(c,10),stringify:({value:c})=>Kp(c)?c.toString():JSON.stringify(c)},{identify:c=>typeof c=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:c=>parseFloat(c),stringify:Jc}],GN={default:!0,tag:"",test:/^/,resolve(c,a){return a(`Unresolved plain scalar ${JSON.stringify(c)}`),c}},UN=[ti,li].concat(DN,GN),Qf={identify:c=>c instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(c,a){if(typeof atob=="function"){const i=atob(c.replace(/[\n\r]/g,"")),r=new Uint8Array(i.length);for(let o=0;o<i.length;++o)r[o]=i.charCodeAt(o);return r}else return a("This environment does not support reading binary tags; either Buffer or atob is required"),c},stringify({comment:c,type:a,value:i},r,o,f){if(!i)return"";const h=i;let d;if(typeof btoa=="function"){let y="";for(let g=0;g<h.length;++g)y+=String.fromCharCode(h[g]);d=btoa(y)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(a??(a=rn.BLOCK_LITERAL),a!==rn.QUOTE_DOUBLE){const y=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),g=Math.ceil(d.length/y),v=new Array(g);for(let k=0,_=0;k<g;++k,_+=y)v[k]=d.substr(_,y);d=v.join(a===rn.BLOCK_LITERAL?`
`:" ")}return Yf({comment:c,type:a,value:d},r,o,f)}};function Ly(c,a){if(ds(c))for(let i=0;i<c.items.length;++i){let r=c.items[i];if(!Wn(r)){if(ms(r)){r.items.length>1&&a("Each pair must have its own sequence indicator");const o=r.items[0]||new we(new rn(null));if(r.commentBefore&&(o.key.commentBefore=o.key.commentBefore?`${r.commentBefore}
${o.key.commentBefore}`:r.commentBefore),r.comment){const f=o.value??o.key;f.comment=f.comment?`${r.comment}
${f.comment}`:r.comment}r=o}c.items[i]=Wn(r)?r:new we(r)}}else a("Expected a sequence for this tag");return c}function Dy(c,a,i){const{replacer:r}=i,o=new Jl(c);o.tag="tag:yaml.org,2002:pairs";let f=0;if(a&&Symbol.iterator in Object(a))for(let h of a){typeof r=="function"&&(h=r.call(a,String(f++),h));let d,y;if(Array.isArray(h))if(h.length===2)d=h[0],y=h[1];else throw new TypeError(`Expected [key, value] tuple: ${h}`);else if(h&&h instanceof Object){const g=Object.keys(h);if(g.length===1)d=g[0],y=h[d];else throw new TypeError(`Expected tuple with one key, not ${g.length} keys`)}else d=h;o.items.push(Kf(d,y,i))}return o}const Xf={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ly,createNode:Dy};class Wa extends Jl{constructor(){super(),this.add=Pe.prototype.add.bind(this),this.delete=Pe.prototype.delete.bind(this),this.get=Pe.prototype.get.bind(this),this.has=Pe.prototype.has.bind(this),this.set=Pe.prototype.set.bind(this),this.tag=Wa.tag}toJSON(a,i){if(!i)return super.toJSON(a);const r=new Map;i!=null&&i.onCreate&&i.onCreate(r);for(const o of this.items){let f,h;if(Wn(o)?(f=nt(o.key,"",i),h=nt(o.value,f,i)):f=nt(o,"",i),r.has(f))throw new Error("Ordered maps must not include duplicate keys");r.set(f,h)}return r}static from(a,i,r){const o=Dy(a,i,r),f=new this;return f.items=o.items,f}}Wa.tag="tag:yaml.org,2002:omap";const $f={collection:"seq",identify:c=>c instanceof Map,nodeClass:Wa,default:!1,tag:"tag:yaml.org,2002:omap",resolve(c,a){const i=Ly(c,a),r=[];for(const{key:o}of i.items)Gn(o)&&(r.includes(o.value)?a(`Ordered maps must not include duplicate keys: ${o.value}`):r.push(o.value));return Object.assign(new Wa,i)},createNode:(c,a,i)=>Wa.from(c,a,i)};function Gy({value:c,source:a},i){return a&&(c?Uy:Hy).test.test(a)?a:c?i.options.trueStr:i.options.falseStr}const Uy={identify:c=>c===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new rn(!0),stringify:Gy},Hy={identify:c=>c===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new rn(!1),stringify:Gy},HN={identify:c=>typeof c=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:c=>c.slice(-3).toLowerCase()==="nan"?NaN:c[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:ut},YN={identify:c=>typeof c=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:c=>parseFloat(c.replace(/_/g,"")),stringify(c){const a=Number(c.value);return isFinite(a)?a.toExponential():ut(c)}},KN={identify:c=>typeof c=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(c){const a=new rn(parseFloat(c.replace(/_/g,""))),i=c.indexOf(".");if(i!==-1){const r=c.substring(i+1).replace(/_/g,"");r[r.length-1]==="0"&&(a.minFractionDigits=r.length)}return a},stringify:ut},gs=c=>typeof c=="bigint"||Number.isInteger(c);function vr(c,a,i,{intAsBigInt:r}){const o=c[0];if((o==="-"||o==="+")&&(a+=1),c=c.substring(a).replace(/_/g,""),r){switch(i){case 2:c=`0b${c}`;break;case 8:c=`0o${c}`;break;case 16:c=`0x${c}`;break}const h=BigInt(c);return o==="-"?BigInt(-1)*h:h}const f=parseInt(c,i);return o==="-"?-1*f:f}function Wf(c,a,i){const{value:r}=c;if(gs(r)){const o=r.toString(a);return r<0?"-"+i+o.substr(1):i+o}return ut(c)}const VN={identify:gs,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(c,a,i)=>vr(c,2,2,i),stringify:c=>Wf(c,2,"0b")},IN={identify:gs,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(c,a,i)=>vr(c,1,8,i),stringify:c=>Wf(c,8,"0")},QN={identify:gs,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(c,a,i)=>vr(c,0,10,i),stringify:ut},XN={identify:gs,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(c,a,i)=>vr(c,2,16,i),stringify:c=>Wf(c,16,"0x")};class Za extends Pe{constructor(a){super(a),this.tag=Za.tag}add(a){let i;Wn(a)?i=a:a&&typeof a=="object"&&"key"in a&&"value"in a&&a.value===null?i=new we(a.key,null):i=new we(a,null),Wl(this.items,i.key)||this.items.push(i)}get(a,i){const r=Wl(this.items,a);return!i&&Wn(r)?Gn(r.key)?r.key.value:r.key:r}set(a,i){if(typeof i!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof i}`);const r=Wl(this.items,a);r&&!i?this.items.splice(this.items.indexOf(r),1):!r&&i&&this.items.push(new we(a))}toJSON(a,i){return super.toJSON(a,i,Set)}toString(a,i,r){if(!a)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},a,{allNullValues:!0}),i,r);throw new Error("Set items must all have null values")}static from(a,i,r){const{replacer:o}=r,f=new this(a);if(i&&Symbol.iterator in Object(i))for(let h of i)typeof o=="function"&&(h=o.call(i,h,h)),f.items.push(Kf(h,null,r));return f}}Za.tag="tag:yaml.org,2002:set";const Zf={collection:"map",identify:c=>c instanceof Set,nodeClass:Za,default:!1,tag:"tag:yaml.org,2002:set",createNode:(c,a,i)=>Za.from(c,a,i),resolve(c,a){if(ms(c)){if(c.hasAllNullValues(!0))return Object.assign(new Za,c);a("Set items must all have null values")}else a("Expected a mapping for this tag");return c}};function Jf(c,a){const i=c[0],r=i==="-"||i==="+"?c.substring(1):c,o=h=>a?BigInt(h):Number(h),f=r.replace(/_/g,"").split(":").reduce((h,d)=>h*o(60)+o(d),o(0));return i==="-"?o(-1)*f:f}function Yy(c){let{value:a}=c,i=h=>h;if(typeof a=="bigint")i=h=>BigInt(h);else if(isNaN(a)||!isFinite(a))return ut(c);let r="";a<0&&(r="-",a*=i(-1));const o=i(60),f=[a%o];return a<60?f.unshift(0):(a=(a-f[0])/o,f.unshift(a%o),a>=60&&(a=(a-f[0])/o,f.unshift(a))),r+f.map(h=>String(h).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}const Ky={identify:c=>typeof c=="bigint"||Number.isInteger(c),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(c,a,{intAsBigInt:i})=>Jf(c,i),stringify:Yy},Vy={identify:c=>typeof c=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:c=>Jf(c,!1),stringify:Yy},kr={identify:c=>c instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(c){const a=c.match(kr.test);if(!a)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");const[,i,r,o,f,h,d]=a.map(Number),y=a[7]?Number((a[7]+"00").substr(1,3)):0;let g=Date.UTC(i,r-1,o,f||0,h||0,d||0,y);const v=a[8];if(v&&v!=="Z"){let k=Jf(v,!1);Math.abs(k)<30&&(k*=60),g-=6e4*k}return new Date(g)},stringify:({value:c})=>(c==null?void 0:c.toISOString().replace(/(T00:00:00)?\.000Z$/,""))??""},Vp=[ti,li,pr,yr,Uy,Hy,VN,IN,QN,XN,HN,YN,KN,Qf,It,$f,Xf,Zf,Ky,Vy,kr],Ip=new Map([["core",LN],["failsafe",[ti,li,pr]],["json",UN],["yaml11",Vp],["yaml-1.1",Vp]]),Qp={binary:Qf,bool:Vf,float:jy,floatExp:Cy,floatNaN:Oy,floatTime:Vy,int:Ry,intHex:My,intOct:By,intTime:Ky,map:ti,merge:It,null:yr,omap:$f,pairs:Xf,seq:li,set:Zf,timestamp:kr},$N={"tag:yaml.org,2002:binary":Qf,"tag:yaml.org,2002:merge":It,"tag:yaml.org,2002:omap":$f,"tag:yaml.org,2002:pairs":Xf,"tag:yaml.org,2002:set":Zf,"tag:yaml.org,2002:timestamp":kr};function hf(c,a,i){const r=Ip.get(a);if(r&&!c)return i&&!r.includes(It)?r.concat(It):r.slice();let o=r;if(!o)if(Array.isArray(c))o=[];else{const f=Array.from(Ip.keys()).filter(h=>h!=="yaml11").map(h=>JSON.stringify(h)).join(", ");throw new Error(`Unknown schema "${a}"; use one of ${f} or define customTags array`)}if(Array.isArray(c))for(const f of c)o=o.concat(f);else typeof c=="function"&&(o=c(o.slice()));return i&&(o=o.concat(It)),o.reduce((f,h)=>{const d=typeof h=="string"?Qp[h]:h;if(!d){const y=JSON.stringify(h),g=Object.keys(Qp).map(v=>JSON.stringify(v)).join(", ");throw new Error(`Unknown custom tag ${y}; use one of ${g}`)}return f.includes(d)||f.push(d),f},[])}const WN=(c,a)=>c.key<a.key?-1:c.key>a.key?1:0;class Ff{constructor({compat:a,customTags:i,merge:r,resolveKnownTags:o,schema:f,sortMapEntries:h,toStringDefaults:d}){this.compat=Array.isArray(a)?hf(a,"compat"):a?hf(null,a):null,this.name=typeof f=="string"&&f||"core",this.knownTags=o?$N:{},this.tags=hf(i,this.name,r),this.toStringOptions=d??null,Object.defineProperty(this,Nl,{value:ti}),Object.defineProperty(this,St,{value:pr}),Object.defineProperty(this,Pa,{value:li}),this.sortMapEntries=typeof h=="function"?h:h===!0?WN:null}clone(){const a=Object.create(Ff.prototype,Object.getOwnPropertyDescriptors(this));return a.tags=this.tags.slice(),a}}function ZN(c,a){var y;const i=[];let r=a.directives===!0;if(a.directives!==!1&&c.directives){const g=c.directives.toString(c);g?(i.push(g),r=!0):c.directives.docStart&&(r=!0)}r&&i.push("---");const o=Sy(c,a),{commentString:f}=o.options;if(c.commentBefore){i.length!==1&&i.unshift("");const g=f(c.commentBefore);i.unshift(Vt(g,""))}let h=!1,d=null;if(c.contents){if($n(c.contents)){if(c.contents.spaceBefore&&r&&i.push(""),c.contents.commentBefore){const k=f(c.contents.commentBefore);i.push(Vt(k,""))}o.forceBlockIndent=!!c.comment,d=c.contents.comment}const g=d?void 0:()=>h=!0;let v=Ja(c.contents,o,()=>d=null,g);d&&(v+=$l(v,"",f(d))),(v[0]==="|"||v[0]===">")&&i[i.length-1]==="---"?i[i.length-1]=`--- ${v}`:i.push(v)}else i.push(Ja(c.contents,o));if((y=c.directives)!=null&&y.docEnd)if(c.comment){const g=f(c.comment);g.includes(`
`)?(i.push("..."),i.push(Vt(g,""))):i.push(`... ${g}`)}else i.push("...");else{let g=c.comment;g&&h&&(g=g.replace(/^\n+/,"")),g&&((!h||d)&&i[i.length-1]!==""&&i.push(""),i.push(Vt(f(g),"")))}return i.join(`
`)+`
`}class _r{constructor(a,i,r){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,et,{value:Ef});let o=null;typeof i=="function"||Array.isArray(i)?o=i:r===void 0&&i&&(r=i,i=void 0);const f=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},r);this.options=f;let{version:h}=f;r!=null&&r._directives?(this.directives=r._directives.atDocument(),this.directives.yaml.explicit&&(h=this.directives.yaml.version)):this.directives=new Ne({version:h}),this.setSchema(h,r),this.contents=a===void 0?null:this.createNode(a,o,r)}clone(){const a=Object.create(_r.prototype,{[et]:{value:Ef}});return a.commentBefore=this.commentBefore,a.comment=this.comment,a.errors=this.errors.slice(),a.warnings=this.warnings.slice(),a.options=Object.assign({},this.options),this.directives&&(a.directives=this.directives.clone()),a.schema=this.schema.clone(),a.contents=$n(this.contents)?this.contents.clone(a.schema):this.contents,this.range&&(a.range=this.range.slice()),a}add(a){Va(this.contents)&&this.contents.add(a)}addIn(a,i){Va(this.contents)&&this.contents.addIn(a,i)}createAlias(a,i){if(!a.anchor){const r=vy(this);a.anchor=!i||r.has(i)?ky(i||"a",r):i}return new Hf(a.anchor)}createNode(a,i,r){let o;if(typeof i=="function")a=i.call({"":a},"",a),o=i;else if(Array.isArray(i)){const q=I=>typeof I=="number"||I instanceof String||I instanceof Number,D=i.filter(q).map(String);D.length>0&&(i=i.concat(D)),o=i}else r===void 0&&i&&(r=i,i=void 0);const{aliasDuplicateObjects:f,anchorPrefix:h,flow:d,keepUndefined:y,onTagObj:g,tag:v}=r??{},{onAnchor:k,setAnchors:_,sourceObjects:S}=SN(this,h||"a"),B={aliasDuplicateObjects:f??!0,keepUndefined:y??!1,onAnchor:k,onTagObj:g,replacer:o,schema:this.schema,sourceObjects:S},x=us(a,v,B);return d&&Xn(x)&&(x.flow=!0),_(),x}createPair(a,i,r={}){const o=this.createNode(a,null,r),f=this.createNode(i,null,r);return new we(o,f)}delete(a){return Va(this.contents)?this.contents.delete(a):!1}deleteIn(a){return as(a)?this.contents==null?!1:(this.contents=null,!0):Va(this.contents)?this.contents.deleteIn(a):!1}get(a,i){return Xn(this.contents)?this.contents.get(a,i):void 0}getIn(a,i){return as(a)?!i&&Gn(this.contents)?this.contents.value:this.contents:Xn(this.contents)?this.contents.getIn(a,i):void 0}has(a){return Xn(this.contents)?this.contents.has(a):!1}hasIn(a){return as(a)?this.contents!==void 0:Xn(this.contents)?this.contents.hasIn(a):!1}set(a,i){this.contents==null?this.contents=cr(this.schema,[a],i):Va(this.contents)&&this.contents.set(a,i)}setIn(a,i){as(a)?this.contents=i:this.contents==null?this.contents=cr(this.schema,Array.from(a),i):Va(this.contents)&&this.contents.setIn(a,i)}setSchema(a,i={}){typeof a=="number"&&(a=String(a));let r;switch(a){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Ne({version:"1.1"}),r={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=a:this.directives=new Ne({version:a}),r={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,r=null;break;default:{const o=JSON.stringify(a);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${o}`)}}if(i.schema instanceof Object)this.schema=i.schema;else if(r)this.schema=new Ff(Object.assign(r,i));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:a,jsonArg:i,mapAsMap:r,maxAliasCount:o,onAnchor:f,reviver:h}={}){const d={anchors:new Map,doc:this,keep:!a,mapAsMap:r===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},y=nt(this.contents,i??"",d);if(typeof f=="function")for(const{count:g,res:v}of d.anchors.values())f(v,g);return typeof h=="function"?Xa(h,{"":y},"",y):y}toJSON(a,i){return this.toJS({json:!0,jsonArg:a,mapAsMap:!1,onAnchor:i})}toString(a={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in a&&(!Number.isInteger(a.indent)||Number(a.indent)<=0)){const i=JSON.stringify(a.indent);throw new Error(`"indent" option must be a positive integer, not ${i}`)}return ZN(this,a)}}function Va(c){if(Xn(c))return!0;throw new Error("Expected a YAML collection as document contents")}class Iy extends Error{constructor(a,i,r,o){super(),this.name=a,this.code=r,this.message=o,this.pos=i}}class is extends Iy{constructor(a,i,r){super("YAMLParseError",a,i,r)}}class JN extends Iy{constructor(a,i,r){super("YAMLWarning",a,i,r)}}const Xp=(c,a)=>i=>{if(i.pos[0]===-1)return;i.linePos=i.pos.map(d=>a.linePos(d));const{line:r,col:o}=i.linePos[0];i.message+=` at line ${r}, column ${o}`;let f=o-1,h=c.substring(a.lineStarts[r-1],a.lineStarts[r]).replace(/[\n\r]+$/,"");if(f>=60&&h.length>80){const d=Math.min(f-39,h.length-79);h="…"+h.substring(d),f-=d-1}if(h.length>80&&(h=h.substring(0,79)+"…"),r>1&&/^ *$/.test(h.substring(0,f))){let d=c.substring(a.lineStarts[r-2],a.lineStarts[r-1]);d.length>80&&(d=d.substring(0,79)+`…
`),h=d+h}if(/[^ ]/.test(h)){let d=1;const y=i.linePos[1];(y==null?void 0:y.line)===r&&y.col>o&&(d=Math.max(1,Math.min(y.col-o,80-f)));const g=" ".repeat(f)+"^".repeat(d);i.message+=`:

${h}
${g}
`}};function Fa(c,{flow:a,indicator:i,next:r,offset:o,onError:f,parentIndent:h,startOnNewline:d}){let y=!1,g=d,v=d,k="",_="",S=!1,B=!1,x=null,q=null,D=null,I=null,R=null,Y=null,Q=null;for(const U of c)switch(B&&(U.type!=="space"&&U.type!=="newline"&&U.type!=="comma"&&f(U.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),B=!1),x&&(g&&U.type!=="comment"&&U.type!=="newline"&&f(x,"TAB_AS_INDENT","Tabs are not allowed as indentation"),x=null),U.type){case"space":!a&&(i!=="doc-start"||(r==null?void 0:r.type)!=="flow-collection")&&U.source.includes("	")&&(x=U),v=!0;break;case"comment":{v||f(U,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const en=U.source.substring(1)||" ";k?k+=_+en:k=en,_="",g=!1;break}case"newline":g?k?k+=U.source:(!Y||i!=="seq-item-ind")&&(y=!0):_+=U.source,g=!0,S=!0,(q||D)&&(I=U),v=!0;break;case"anchor":q&&f(U,"MULTIPLE_ANCHORS","A node can have at most one anchor"),U.source.endsWith(":")&&f(U.offset+U.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),q=U,Q??(Q=U.offset),g=!1,v=!1,B=!0;break;case"tag":{D&&f(U,"MULTIPLE_TAGS","A node can have at most one tag"),D=U,Q??(Q=U.offset),g=!1,v=!1,B=!0;break}case i:(q||D)&&f(U,"BAD_PROP_ORDER",`Anchors and tags must be after the ${U.source} indicator`),Y&&f(U,"UNEXPECTED_TOKEN",`Unexpected ${U.source} in ${a??"collection"}`),Y=U,g=i==="seq-item-ind"||i==="explicit-key-ind",v=!1;break;case"comma":if(a){R&&f(U,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`),R=U,g=!1,v=!1;break}default:f(U,"UNEXPECTED_TOKEN",`Unexpected ${U.type} token`),g=!1,v=!1}const $=c[c.length-1],G=$?$.offset+$.source.length:o;return B&&r&&r.type!=="space"&&r.type!=="newline"&&r.type!=="comma"&&(r.type!=="scalar"||r.source!=="")&&f(r.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),x&&(g&&x.indent<=h||(r==null?void 0:r.type)==="block-map"||(r==null?void 0:r.type)==="block-seq")&&f(x,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:R,found:Y,spaceBefore:y,comment:k,hasNewline:S,anchor:q,tag:D,newlineAfterProp:I,end:G,start:Q??G}}function os(c){if(!c)return null;switch(c.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(c.source.includes(`
`))return!0;if(c.end){for(const a of c.end)if(a.type==="newline")return!0}return!1;case"flow-collection":for(const a of c.items){for(const i of a.start)if(i.type==="newline")return!0;if(a.sep){for(const i of a.sep)if(i.type==="newline")return!0}if(os(a.key)||os(a.value))return!0}return!1;default:return!0}}function xf(c,a,i){if((a==null?void 0:a.type)==="flow-collection"){const r=a.end[0];r.indent===c&&(r.source==="]"||r.source==="}")&&os(a)&&i(r,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Qy(c,a,i){const{uniqueKeys:r}=c.options;if(r===!1)return!1;const o=typeof r=="function"?r:(f,h)=>f===h||Gn(f)&&Gn(h)&&f.value===h.value;return a.some(f=>o(f.key,i))}const $p="All mapping items must start at the same column";function FN({composeNode:c,composeEmptyNode:a},i,r,o,f){var v;const h=(f==null?void 0:f.nodeClass)??Pe,d=new h(i.schema);i.atRoot&&(i.atRoot=!1);let y=r.offset,g=null;for(const k of r.items){const{start:_,key:S,sep:B,value:x}=k,q=Fa(_,{indicator:"explicit-key-ind",next:S??(B==null?void 0:B[0]),offset:y,onError:o,parentIndent:r.indent,startOnNewline:!0}),D=!q.found;if(D){if(S&&(S.type==="block-seq"?o(y,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in S&&S.indent!==r.indent&&o(y,"BAD_INDENT",$p)),!q.anchor&&!q.tag&&!B){g=q.end,q.comment&&(d.comment?d.comment+=`
`+q.comment:d.comment=q.comment);continue}(q.newlineAfterProp||os(S))&&o(S??_[_.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else((v=q.found)==null?void 0:v.indent)!==r.indent&&o(y,"BAD_INDENT",$p);i.atKey=!0;const I=q.end,R=S?c(i,S,q,o):a(i,I,_,null,q,o);i.schema.compat&&xf(r.indent,S,o),i.atKey=!1,Qy(i,d.items,R)&&o(I,"DUPLICATE_KEY","Map keys must be unique");const Y=Fa(B??[],{indicator:"map-value-ind",next:x,offset:R.range[2],onError:o,parentIndent:r.indent,startOnNewline:!S||S.type==="block-scalar"});if(y=Y.end,Y.found){D&&((x==null?void 0:x.type)==="block-map"&&!Y.hasNewline&&o(y,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),i.options.strict&&q.start<Y.found.offset-1024&&o(R.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));const Q=x?c(i,x,Y,o):a(i,y,B,null,Y,o);i.schema.compat&&xf(r.indent,x,o),y=Q.range[2];const $=new we(R,Q);i.options.keepSourceTokens&&($.srcToken=k),d.items.push($)}else{D&&o(R.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),Y.comment&&(R.comment?R.comment+=`
`+Y.comment:R.comment=Y.comment);const Q=new we(R);i.options.keepSourceTokens&&(Q.srcToken=k),d.items.push(Q)}}return g&&g<y&&o(g,"IMPOSSIBLE","Map comment with trailing content"),d.range=[r.offset,y,g??y],d}function PN({composeNode:c,composeEmptyNode:a},i,r,o,f){const h=(f==null?void 0:f.nodeClass)??Jl,d=new h(i.schema);i.atRoot&&(i.atRoot=!1),i.atKey&&(i.atKey=!1);let y=r.offset,g=null;for(const{start:v,value:k}of r.items){const _=Fa(v,{indicator:"seq-item-ind",next:k,offset:y,onError:o,parentIndent:r.indent,startOnNewline:!0});if(!_.found)if(_.anchor||_.tag||k)(k==null?void 0:k.type)==="block-seq"?o(_.end,"BAD_INDENT","All sequence items must start at the same column"):o(y,"MISSING_CHAR","Sequence item without - indicator");else{g=_.end,_.comment&&(d.comment=_.comment);continue}const S=k?c(i,k,_,o):a(i,_.end,v,null,_,o);i.schema.compat&&xf(r.indent,k,o),y=S.range[2],d.items.push(S)}return d.range=[r.offset,y,g??y],d}function ps(c,a,i,r){let o="";if(c){let f=!1,h="";for(const d of c){const{source:y,type:g}=d;switch(g){case"space":f=!0;break;case"comment":{i&&!f&&r(d,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const v=y.substring(1)||" ";o?o+=h+v:o=v,h="";break}case"newline":o&&(h+=y),f=!0;break;default:r(d,"UNEXPECTED_TOKEN",`Unexpected ${g} at node end`)}a+=y.length}}return{comment:o,offset:a}}const mf="Block collections are not allowed within flow collections",df=c=>c&&(c.type==="block-map"||c.type==="block-seq");function nS({composeNode:c,composeEmptyNode:a},i,r,o,f){var q;const h=r.start.source==="{",d=h?"flow map":"flow sequence",y=(f==null?void 0:f.nodeClass)??(h?Pe:Jl),g=new y(i.schema);g.flow=!0;const v=i.atRoot;v&&(i.atRoot=!1),i.atKey&&(i.atKey=!1);let k=r.offset+r.start.source.length;for(let D=0;D<r.items.length;++D){const I=r.items[D],{start:R,key:Y,sep:Q,value:$}=I,G=Fa(R,{flow:d,indicator:"explicit-key-ind",next:Y??(Q==null?void 0:Q[0]),offset:k,onError:o,parentIndent:r.indent,startOnNewline:!1});if(!G.found){if(!G.anchor&&!G.tag&&!Q&&!$){D===0&&G.comma?o(G.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${d}`):D<r.items.length-1&&o(G.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${d}`),G.comment&&(g.comment?g.comment+=`
`+G.comment:g.comment=G.comment),k=G.end;continue}!h&&i.options.strict&&os(Y)&&o(Y,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(D===0)G.comma&&o(G.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${d}`);else if(G.comma||o(G.start,"MISSING_CHAR",`Missing , between ${d} items`),G.comment){let U="";n:for(const en of R)switch(en.type){case"comma":case"space":break;case"comment":U=en.source.substring(1);break n;default:break n}if(U){let en=g.items[g.items.length-1];Wn(en)&&(en=en.value??en.key),en.comment?en.comment+=`
`+U:en.comment=U,G.comment=G.comment.substring(U.length+1)}}if(!h&&!Q&&!G.found){const U=$?c(i,$,G,o):a(i,G.end,Q,null,G,o);g.items.push(U),k=U.range[2],df($)&&o(U.range,"BLOCK_IN_FLOW",mf)}else{i.atKey=!0;const U=G.end,en=Y?c(i,Y,G,o):a(i,U,R,null,G,o);df(Y)&&o(en.range,"BLOCK_IN_FLOW",mf),i.atKey=!1;const an=Fa(Q??[],{flow:d,indicator:"map-value-ind",next:$,offset:en.range[2],onError:o,parentIndent:r.indent,startOnNewline:!1});if(an.found){if(!h&&!G.found&&i.options.strict){if(Q)for(const Hn of Q){if(Hn===an.found)break;if(Hn.type==="newline"){o(Hn,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}G.start<an.found.offset-1024&&o(an.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else $&&("source"in $&&((q=$.source)==null?void 0:q[0])===":"?o($,"MISSING_CHAR",`Missing space after : in ${d}`):o(an.start,"MISSING_CHAR",`Missing , or : between ${d} items`));const pn=$?c(i,$,an,o):an.found?a(i,an.end,Q,null,an,o):null;pn?df($)&&o(pn.range,"BLOCK_IN_FLOW",mf):an.comment&&(en.comment?en.comment+=`
`+an.comment:en.comment=an.comment);const zn=new we(en,pn);if(i.options.keepSourceTokens&&(zn.srcToken=I),h){const Hn=g;Qy(i,Hn.items,en)&&o(U,"DUPLICATE_KEY","Map keys must be unique"),Hn.items.push(zn)}else{const Hn=new Pe(i.schema);Hn.flow=!0,Hn.items.push(zn);const Ke=(pn??en).range;Hn.range=[en.range[0],Ke[1],Ke[2]],g.items.push(Hn)}k=pn?pn.range[2]:an.end}}const _=h?"}":"]",[S,...B]=r.end;let x=k;if((S==null?void 0:S.source)===_)x=S.offset+S.source.length;else{const D=d[0].toUpperCase()+d.substring(1),I=v?`${D} must end with a ${_}`:`${D} in block collection must be sufficiently indented and end with a ${_}`;o(k,v?"MISSING_CHAR":"BAD_INDENT",I),S&&S.source.length!==1&&B.unshift(S)}if(B.length>0){const D=ps(B,x,i.options.strict,o);D.comment&&(g.comment?g.comment+=`
`+D.comment:g.comment=D.comment),g.range=[r.offset,x,D.offset]}else g.range=[r.offset,x,x];return g}function gf(c,a,i,r,o,f){const h=i.type==="block-map"?FN(c,a,i,r,f):i.type==="block-seq"?PN(c,a,i,r,f):nS(c,a,i,r,f),d=h.constructor;return o==="!"||o===d.tagName?(h.tag=d.tagName,h):(o&&(h.tag=o),h)}function eS(c,a,i,r,o){var _;const f=r.tag,h=f?a.directives.tagName(f.source,S=>o(f,"TAG_RESOLVE_FAILED",S)):null;if(i.type==="block-seq"){const{anchor:S,newlineAfterProp:B}=r,x=S&&f?S.offset>f.offset?S:f:S??f;x&&(!B||B.offset<x.offset)&&o(x,"MISSING_CHAR","Missing newline after block sequence props")}const d=i.type==="block-map"?"map":i.type==="block-seq"?"seq":i.start.source==="{"?"map":"seq";if(!f||!h||h==="!"||h===Pe.tagName&&d==="map"||h===Jl.tagName&&d==="seq")return gf(c,a,i,o,h);let y=a.schema.tags.find(S=>S.tag===h&&S.collection===d);if(!y){const S=a.schema.knownTags[h];if((S==null?void 0:S.collection)===d)a.schema.tags.push(Object.assign({},S,{default:!1})),y=S;else return S?o(f,"BAD_COLLECTION_TYPE",`${S.tag} used for ${d} collection, but expects ${S.collection??"scalar"}`,!0):o(f,"TAG_RESOLVE_FAILED",`Unresolved tag: ${h}`,!0),gf(c,a,i,o,h)}const g=gf(c,a,i,o,h,y),v=((_=y.resolve)==null?void 0:_.call(y,g,S=>o(f,"TAG_RESOLVE_FAILED",S),a.options))??g,k=$n(v)?v:new rn(v);return k.range=g.range,k.tag=h,y!=null&&y.format&&(k.format=y.format),k}function tS(c,a,i){const r=a.offset,o=lS(a,c.options.strict,i);if(!o)return{value:"",type:null,comment:"",range:[r,r,r]};const f=o.mode===">"?rn.BLOCK_FOLDED:rn.BLOCK_LITERAL,h=a.source?aS(a.source):[];let d=h.length;for(let x=h.length-1;x>=0;--x){const q=h[x][1];if(q===""||q==="\r")d=x;else break}if(d===0){const x=o.chomp==="+"&&h.length>0?`
`.repeat(Math.max(1,h.length-1)):"";let q=r+o.length;return a.source&&(q+=a.source.length),{value:x,type:f,comment:o.comment,range:[r,q,q]}}let y=a.indent+o.indent,g=a.offset+o.length,v=0;for(let x=0;x<d;++x){const[q,D]=h[x];if(D===""||D==="\r")o.indent===0&&q.length>y&&(y=q.length);else{q.length<y&&i(g+q.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),o.indent===0&&(y=q.length),v=x,y===0&&!c.atRoot&&i(g,"BAD_INDENT","Block scalar values in collections must be indented");break}g+=q.length+D.length+1}for(let x=h.length-1;x>=d;--x)h[x][0].length>y&&(d=x+1);let k="",_="",S=!1;for(let x=0;x<v;++x)k+=h[x][0].slice(y)+`
`;for(let x=v;x<d;++x){let[q,D]=h[x];g+=q.length+D.length+1;const I=D[D.length-1]==="\r";if(I&&(D=D.slice(0,-1)),D&&q.length<y){const Y=`Block scalar lines must not be less indented than their ${o.indent?"explicit indentation indicator":"first line"}`;i(g-D.length-(I?2:1),"BAD_INDENT",Y),q=""}f===rn.BLOCK_LITERAL?(k+=_+q.slice(y)+D,_=`
`):q.length>y||D[0]==="	"?(_===" "?_=`
`:!S&&_===`
`&&(_=`

`),k+=_+q.slice(y)+D,_=`
`,S=!0):D===""?_===`
`?k+=`
`:_=`
`:(k+=_+D,_=" ",S=!1)}switch(o.chomp){case"-":break;case"+":for(let x=d;x<h.length;++x)k+=`
`+h[x][0].slice(y);k[k.length-1]!==`
`&&(k+=`
`);break;default:k+=`
`}const B=r+o.length+a.source.length;return{value:k,type:f,comment:o.comment,range:[r,B,B]}}function lS({offset:c,props:a},i,r){if(a[0].type!=="block-scalar-header")return r(a[0],"IMPOSSIBLE","Block scalar header not found"),null;const{source:o}=a[0],f=o[0];let h=0,d="",y=-1;for(let _=1;_<o.length;++_){const S=o[_];if(!d&&(S==="-"||S==="+"))d=S;else{const B=Number(S);!h&&B?h=B:y===-1&&(y=c+_)}}y!==-1&&r(y,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${o}`);let g=!1,v="",k=o.length;for(let _=1;_<a.length;++_){const S=a[_];switch(S.type){case"space":g=!0;case"newline":k+=S.source.length;break;case"comment":i&&!g&&r(S,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),k+=S.source.length,v=S.source.substring(1);break;case"error":r(S,"UNEXPECTED_TOKEN",S.message),k+=S.source.length;break;default:{const B=`Unexpected token in block scalar header: ${S.type}`;r(S,"UNEXPECTED_TOKEN",B);const x=S.source;x&&typeof x=="string"&&(k+=x.length)}}}return{mode:f,indent:h,chomp:d,comment:v,length:k}}function aS(c){const a=c.split(/\n( *)/),i=a[0],r=i.match(/^( *)/),f=[r!=null&&r[1]?[r[1],i.slice(r[1].length)]:["",i]];for(let h=1;h<a.length;h+=2)f.push([a[h],a[h+1]]);return f}function iS(c,a,i){const{offset:r,type:o,source:f,end:h}=c;let d,y;const g=(_,S,B)=>i(r+_,S,B);switch(o){case"scalar":d=rn.PLAIN,y=sS(f,g);break;case"single-quoted-scalar":d=rn.QUOTE_SINGLE,y=cS(f,g);break;case"double-quoted-scalar":d=rn.QUOTE_DOUBLE,y=rS(f,g);break;default:return i(c,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${o}`),{value:"",type:null,comment:"",range:[r,r+f.length,r+f.length]}}const v=r+f.length,k=ps(h,v,a,i);return{value:y,type:d,comment:k.comment,range:[r,v,k.offset]}}function sS(c,a){let i="";switch(c[0]){case"	":i="a tab character";break;case",":i="flow indicator character ,";break;case"%":i="directive indicator character %";break;case"|":case">":{i=`block scalar indicator ${c[0]}`;break}case"@":case"`":{i=`reserved character ${c[0]}`;break}}return i&&a(0,"BAD_SCALAR_START",`Plain value cannot start with ${i}`),Xy(c)}function cS(c,a){return(c[c.length-1]!=="'"||c.length===1)&&a(c.length,"MISSING_CHAR","Missing closing 'quote"),Xy(c.slice(1,-1)).replace(/''/g,"'")}function Xy(c){const a=/(.*?)\r?\n/sy;let i=a.exec(c);if(!i)return c;let r,o;try{r=new RegExp("(?<![ 	])[ 	]+$"),o=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{r=/[ \t]+$/,o=/^[ \t]+|[ \t]+$/g}let f=i[1].replace(r,""),h=" ",d=a.lastIndex;for(;i=a.exec(c);){const g=i[1].replace(o,"");g===""?h===`
`?f+=h:h=`
`:(f+=h+g,h=" "),d=a.lastIndex}const y=/[ \t]*(.*)/sy;return y.lastIndex=d,i=y.exec(c),f+h+((i==null?void 0:i[1])??"")}function rS(c,a){let i="";for(let r=1;r<c.length-1;++r){const o=c[r];if(!(o==="\r"&&c[r+1]===`
`))if(o===`
`){const{fold:f,offset:h}=uS(c,r);i+=f,r=h}else if(o==="\\"){let f=c[++r];const h=oS[f];if(h)i+=h;else if(f===`
`)for(f=c[r+1];f===" "||f==="	";)f=c[++r+1];else if(f==="\r"&&c[r+1]===`
`)for(f=c[++r+1];f===" "||f==="	";)f=c[++r+1];else if(f==="x"||f==="u"||f==="U"){const d=f==="x"?2:f==="u"?4:8;i+=fS(c,r+1,d,a),r+=d}else{const d=c.substr(r-1,2);a(r-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${d}`),i+=d}}else if(o===" "||o==="	"){const f=r;let h=c[r+1];for(;h===" "||h==="	";)h=c[++r+1];h!==`
`&&!(h==="\r"&&c[r+2]===`
`)&&(i+=r>f?c.slice(f,r+1):o)}else i+=o}return(c[c.length-1]!=='"'||c.length===1)&&a(c.length,"MISSING_CHAR",'Missing closing "quote'),i}function uS(c,a){let i="",r=c[a+1];for(;(r===" "||r==="	"||r===`
`||r==="\r")&&!(r==="\r"&&c[a+2]!==`
`);)r===`
`&&(i+=`
`),a+=1,r=c[a+1];return i||(i=" "),{fold:i,offset:a}}const oS={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"",_:" ",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function fS(c,a,i,r){const o=c.substr(a,i),h=o.length===i&&/^[0-9a-fA-F]+$/.test(o)?parseInt(o,16):NaN;try{return String.fromCodePoint(h)}catch{const d=c.substr(a-2,i+2);return r(a-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${d}`),d}}function $y(c,a,i,r){const{value:o,type:f,comment:h,range:d}=a.type==="block-scalar"?tS(c,a,r):iS(a,c.options.strict,r),y=i?c.directives.tagName(i.source,k=>r(i,"TAG_RESOLVE_FAILED",k)):null;let g;c.options.stringKeys&&c.atKey?g=c.schema[St]:y?g=hS(c.schema,o,y,i,r):a.type==="scalar"?g=mS(c,o,a,r):g=c.schema[St];let v;try{const k=g.resolve(o,_=>r(i??a,"TAG_RESOLVE_FAILED",_),c.options);v=Gn(k)?k:new rn(k)}catch(k){const _=k instanceof Error?k.message:String(k);r(i??a,"TAG_RESOLVE_FAILED",_),v=new rn(o)}return v.range=d,v.source=o,f&&(v.type=f),y&&(v.tag=y),g.format&&(v.format=g.format),h&&(v.comment=h),v}function hS(c,a,i,r,o){var d;if(i==="!")return c[St];const f=[];for(const y of c.tags)if(!y.collection&&y.tag===i)if(y.default&&y.test)f.push(y);else return y;for(const y of f)if((d=y.test)!=null&&d.test(a))return y;const h=c.knownTags[i];return h&&!h.collection?(c.tags.push(Object.assign({},h,{default:!1,test:void 0})),h):(o(r,"TAG_RESOLVE_FAILED",`Unresolved tag: ${i}`,i!=="tag:yaml.org,2002:str"),c[St])}function mS({atKey:c,directives:a,schema:i},r,o,f){const h=i.tags.find(d=>{var y;return(d.default===!0||c&&d.default==="key")&&((y=d.test)==null?void 0:y.test(r))})||i[St];if(i.compat){const d=i.compat.find(y=>{var g;return y.default&&((g=y.test)==null?void 0:g.test(r))})??i[St];if(h.tag!==d.tag){const y=a.tagString(h.tag),g=a.tagString(d.tag),v=`Value may be parsed as either ${y} or ${g}`;f(o,"TAG_RESOLVE_FAILED",v,!0)}}return h}function dS(c,a,i){if(a){i??(i=a.length);for(let r=i-1;r>=0;--r){let o=a[r];switch(o.type){case"space":case"comment":case"newline":c-=o.source.length;continue}for(o=a[++r];(o==null?void 0:o.type)==="space";)c+=o.source.length,o=a[++r];break}}return c}const gS={composeNode:Wy,composeEmptyNode:Pf};function Wy(c,a,i,r){const o=c.atKey,{spaceBefore:f,comment:h,anchor:d,tag:y}=i;let g,v=!0;switch(a.type){case"alias":g=pS(c,a,r),(d||y)&&r(a,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":g=$y(c,a,y,r),d&&(g.anchor=d.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{g=eS(gS,c,a,i,r),d&&(g.anchor=d.source.substring(1))}catch(k){const _=k instanceof Error?k.message:String(k);r(a,"RESOURCE_EXHAUSTION",_)}break;default:{const k=a.type==="error"?a.message:`Unsupported token (type: ${a.type})`;r(a,"UNEXPECTED_TOKEN",k),v=!1}}return g??(g=Pf(c,a.offset,void 0,null,i,r)),d&&g.anchor===""&&r(d,"BAD_ALIAS","Anchor cannot be an empty string"),o&&c.options.stringKeys&&(!Gn(g)||typeof g.value!="string"||g.tag&&g.tag!=="tag:yaml.org,2002:str")&&r(y??a,"NON_STRING_KEY","With stringKeys, all keys must be strings"),f&&(g.spaceBefore=!0),h&&(a.type==="scalar"&&a.source===""?g.comment=h:g.commentBefore=h),c.options.keepSourceTokens&&v&&(g.srcToken=a),g}function Pf(c,a,i,r,{spaceBefore:o,comment:f,anchor:h,tag:d,end:y},g){const v={type:"scalar",offset:dS(a,i,r),indent:-1,source:""},k=$y(c,v,d,g);return h&&(k.anchor=h.source.substring(1),k.anchor===""&&g(h,"BAD_ALIAS","Anchor cannot be an empty string")),o&&(k.spaceBefore=!0),f&&(k.comment=f,k.range[2]=y),k}function pS({options:c},{offset:a,source:i,end:r},o){const f=new Hf(i.substring(1));f.source===""&&o(a,"BAD_ALIAS","Alias cannot be an empty string"),f.source.endsWith(":")&&o(a+i.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);const h=a+i.length,d=ps(r,h,c.strict,o);return f.range=[a,h,d.offset],d.comment&&(f.comment=d.comment),f}function yS(c,a,{offset:i,start:r,value:o,end:f},h){const d=Object.assign({_directives:a},c),y=new _r(void 0,d),g={atKey:!1,atRoot:!0,directives:y.directives,options:y.options,schema:y.schema},v=Fa(r,{indicator:"doc-start",next:o??(f==null?void 0:f[0]),offset:i,onError:h,parentIndent:0,startOnNewline:!0});v.found&&(y.directives.docStart=!0,o&&(o.type==="block-map"||o.type==="block-seq")&&!v.hasNewline&&h(v.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),y.contents=o?Wy(g,o,v,h):Pf(g,v.end,r,null,v,h);const k=y.contents.range[2],_=ps(f,k,!1,h);return _.comment&&(y.comment=_.comment),y.range=[i,k,_.offset],y}function ts(c){if(typeof c=="number")return[c,c+1];if(Array.isArray(c))return c.length===2?c:[c[0],c[1]];const{offset:a,source:i}=c;return[a,a+(typeof i=="string"?i.length:1)]}function Wp(c){var o;let a="",i=!1,r=!1;for(let f=0;f<c.length;++f){const h=c[f];switch(h[0]){case"#":a+=(a===""?"":r?`

`:`
`)+(h.substring(1)||" "),i=!0,r=!1;break;case"%":((o=c[f+1])==null?void 0:o[0])!=="#"&&(f+=1),i=!1;break;default:i||(r=!0),i=!1}}return{comment:a,afterEmptyLine:r}}class bS{constructor(a={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(i,r,o,f)=>{const h=ts(i);f?this.warnings.push(new JN(h,r,o)):this.errors.push(new is(h,r,o))},this.directives=new Ne({version:a.version||"1.2"}),this.options=a}decorate(a,i){const{comment:r,afterEmptyLine:o}=Wp(this.prelude);if(r){const f=a.contents;if(i)a.comment=a.comment?`${a.comment}
${r}`:r;else if(o||a.directives.docStart||!f)a.commentBefore=r;else if(Xn(f)&&!f.flow&&f.items.length>0){let h=f.items[0];Wn(h)&&(h=h.key);const d=h.commentBefore;h.commentBefore=d?`${r}
${d}`:r}else{const h=f.commentBefore;f.commentBefore=h?`${r}
${h}`:r}}if(i){for(let f=0;f<this.errors.length;++f)a.errors.push(this.errors[f]);for(let f=0;f<this.warnings.length;++f)a.warnings.push(this.warnings[f])}else a.errors=this.errors,a.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Wp(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(a,i=!1,r=-1){for(const o of a)yield*this.next(o);yield*this.end(i,r)}*next(a){switch(a.type){case"directive":this.directives.add(a.source,(i,r,o)=>{const f=ts(a);f[0]+=i,this.onError(f,"BAD_DIRECTIVE",r,o)}),this.prelude.push(a.source),this.atDirectives=!0;break;case"document":{const i=yS(this.options,this.directives,a,this.onError);this.atDirectives&&!i.directives.docStart&&this.onError(a,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(i,!1),this.doc&&(yield this.doc),this.doc=i,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(a.source);break;case"error":{const i=a.source?`${a.message}: ${JSON.stringify(a.source)}`:a.message,r=new is(ts(a),"UNEXPECTED_TOKEN",i);this.atDirectives||!this.doc?this.errors.push(r):this.doc.errors.push(r);break}case"doc-end":{if(!this.doc){const r="Unexpected doc-end without preceding document";this.errors.push(new is(ts(a),"UNEXPECTED_TOKEN",r));break}this.doc.directives.docEnd=!0;const i=ps(a.end,a.offset+a.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),i.comment){const r=this.doc.comment;this.doc.comment=r?`${r}
${i.comment}`:i.comment}this.doc.range[2]=i.offset;break}default:this.errors.push(new is(ts(a),"UNEXPECTED_TOKEN",`Unsupported token ${a.type}`))}}*end(a=!1,i=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(a){const r=Object.assign({_directives:this.directives},this.options),o=new _r(void 0,r);this.atDirectives&&this.onError(i,"MISSING_CHAR","Missing directives-end indicator line"),o.range=[0,i,i],this.decorate(o,!1),yield o}}}const Zy="\uFEFF",Jy="",Fy="",Af="";function vS(c){switch(c){case Zy:return"byte-order-mark";case Jy:return"doc-mode";case Fy:return"flow-error-end";case Af:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(c[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function rt(c){switch(c){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}const Zp=new Set("0123456789ABCDEFabcdef"),kS=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Fc=new Set(",[]{}"),_S=new Set(` ,[]{}
\r	`),pf=c=>!c||_S.has(c);class ES{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(a,i=!1){if(a){if(typeof a!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+a:a,this.lineEndPos=null}this.atEnd=!i;let r=this.next??"stream";for(;r&&(i||this.hasChars(1));)r=yield*this.parseNext(r)}atLineEnd(){let a=this.pos,i=this.buffer[a];for(;i===" "||i==="	";)i=this.buffer[++a];return!i||i==="#"||i===`
`?!0:i==="\r"?this.buffer[a+1]===`
`:!1}charAt(a){return this.buffer[this.pos+a]}continueScalar(a){let i=this.buffer[a];if(this.indentNext>0){let r=0;for(;i===" ";)i=this.buffer[++r+a];if(i==="\r"){const o=this.buffer[r+a+1];if(o===`
`||!o&&!this.atEnd)return a+r+1}return i===`
`||r>=this.indentNext||!i&&!this.atEnd?a+r:-1}if(i==="-"||i==="."){const r=this.buffer.substr(a,3);if((r==="---"||r==="...")&&rt(this.buffer[a+3]))return-1}return a}getLine(){let a=this.lineEndPos;return(typeof a!="number"||a!==-1&&a<this.pos)&&(a=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=a),a===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[a-1]==="\r"&&(a-=1),this.buffer.substring(this.pos,a))}hasChars(a){return this.pos+a<=this.buffer.length}setNext(a){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=a,null}peek(a){return this.buffer.substr(this.pos,a)}*parseNext(a){switch(a){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let a=this.getLine();if(a===null)return this.setNext("stream");if(a[0]===Zy&&(yield*this.pushCount(1),a=a.substring(1)),a[0]==="%"){let i=a.length,r=a.indexOf("#");for(;r!==-1;){const f=a[r-1];if(f===" "||f==="	"){i=r-1;break}else r=a.indexOf("#",r+1)}for(;;){const f=a[i-1];if(f===" "||f==="	")i-=1;else break}const o=(yield*this.pushCount(i))+(yield*this.pushSpaces(!0));return yield*this.pushCount(a.length-o),this.pushNewline(),"stream"}if(this.atLineEnd()){const i=yield*this.pushSpaces(!0);return yield*this.pushCount(a.length-i),yield*this.pushNewline(),"stream"}return yield Jy,yield*this.parseLineStart()}*parseLineStart(){const a=this.charAt(0);if(!a&&!this.atEnd)return this.setNext("line-start");if(a==="-"||a==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");const i=this.peek(3);if((i==="---"||i==="...")&&rt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,i==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!rt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){const[a,i]=this.peek(2);if(!i&&!this.atEnd)return this.setNext("block-start");if((a==="-"||a==="?"||a===":")&&rt(i)){const r=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=r,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);const a=this.getLine();if(a===null)return this.setNext("doc");let i=yield*this.pushIndicators();switch(a[i]){case"#":yield*this.pushCount(a.length-i);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(pf),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return i+=yield*this.parseBlockScalarHeader(),i+=yield*this.pushSpaces(!0),yield*this.pushCount(a.length-i),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let a,i,r=-1;do a=yield*this.pushNewline(),a>0?(i=yield*this.pushSpaces(!1),this.indentValue=r=i):i=0,i+=yield*this.pushSpaces(!0);while(a+i>0);const o=this.getLine();if(o===null)return this.setNext("flow");if((r!==-1&&r<this.indentNext&&o[0]!=="#"||r===0&&(o.startsWith("---")||o.startsWith("..."))&&rt(o[3]))&&!(r===this.indentNext-1&&this.flowLevel===1&&(o[0]==="]"||o[0]==="}")))return this.flowLevel=0,yield Fy,yield*this.parseLineStart();let f=0;for(;o[f]===",";)f+=yield*this.pushCount(1),f+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(f+=yield*this.pushIndicators(),o[f]){case void 0:return"flow";case"#":return yield*this.pushCount(o.length-f),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(pf),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{const h=this.charAt(1);if(this.flowKey||rt(h)||h===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){const a=this.charAt(0);let i=this.buffer.indexOf(a,this.pos+1);if(a==="'")for(;i!==-1&&this.buffer[i+1]==="'";)i=this.buffer.indexOf("'",i+2);else for(;i!==-1;){let f=0;for(;this.buffer[i-1-f]==="\\";)f+=1;if(f%2===0)break;i=this.buffer.indexOf('"',i+1)}const r=this.buffer.substring(0,i);let o=r.indexOf(`
`,this.pos);if(o!==-1){for(;o!==-1;){const f=this.continueScalar(o+1);if(f===-1)break;o=r.indexOf(`
`,f)}o!==-1&&(i=o-(r[o-1]==="\r"?2:1))}if(i===-1){if(!this.atEnd)return this.setNext("quoted-scalar");i=this.buffer.length}return yield*this.pushToIndex(i+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let a=this.pos;for(;;){const i=this.buffer[++a];if(i==="+")this.blockScalarKeep=!0;else if(i>"0"&&i<="9")this.blockScalarIndent=Number(i)-1;else if(i!=="-")break}return yield*this.pushUntil(i=>rt(i)||i==="#")}*parseBlockScalar(){let a=this.pos-1,i=0,r;n:for(let f=this.pos;r=this.buffer[f];++f)switch(r){case" ":i+=1;break;case`
`:a=f,i=0;break;case"\r":{const h=this.buffer[f+1];if(!h&&!this.atEnd)return this.setNext("block-scalar");if(h===`
`)break}default:break n}if(!r&&!this.atEnd)return this.setNext("block-scalar");if(i>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=i:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{const f=this.continueScalar(a+1);if(f===-1)break;a=this.buffer.indexOf(`
`,f)}while(a!==-1);if(a===-1){if(!this.atEnd)return this.setNext("block-scalar");a=this.buffer.length}}let o=a+1;for(r=this.buffer[o];r===" ";)r=this.buffer[++o];if(r==="	"){for(;r==="	"||r===" "||r==="\r"||r===`
`;)r=this.buffer[++o];a=o-1}else if(!this.blockScalarKeep)do{let f=a-1,h=this.buffer[f];h==="\r"&&(h=this.buffer[--f]);const d=f;for(;h===" ";)h=this.buffer[--f];if(h===`
`&&f>=this.pos&&f+1+i>d)a=f;else break}while(!0);return yield Af,yield*this.pushToIndex(a+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){const a=this.flowLevel>0;let i=this.pos-1,r=this.pos-1,o;for(;o=this.buffer[++r];)if(o===":"){const f=this.buffer[r+1];if(rt(f)||a&&Fc.has(f))break;i=r}else if(rt(o)){let f=this.buffer[r+1];if(o==="\r"&&(f===`
`?(r+=1,o=`
`,f=this.buffer[r+1]):i=r),f==="#"||a&&Fc.has(f))break;if(o===`
`){const h=this.continueScalar(r+1);if(h===-1)break;r=Math.max(r,h-2)}}else{if(a&&Fc.has(o))break;i=r}return!o&&!this.atEnd?this.setNext("plain-scalar"):(yield Af,yield*this.pushToIndex(i+1,!0),a?"flow":"doc")}*pushCount(a){return a>0?(yield this.buffer.substr(this.pos,a),this.pos+=a,a):0}*pushToIndex(a,i){const r=this.buffer.slice(this.pos,a);return r?(yield r,this.pos+=r.length,r.length):(i&&(yield""),0)}*pushIndicators(){let a=0;n:for(;;){switch(this.charAt(0)){case"!":a+=yield*this.pushTag(),a+=yield*this.pushSpaces(!0);continue n;case"&":a+=yield*this.pushUntil(pf),a+=yield*this.pushSpaces(!0);continue n;case"-":case"?":case":":{const i=this.flowLevel>0,r=this.charAt(1);if(rt(r)||i&&Fc.has(r)){i?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,a+=yield*this.pushCount(1),a+=yield*this.pushSpaces(!0);continue n}}}break n}return a}*pushTag(){if(this.charAt(1)==="<"){let a=this.pos+2,i=this.buffer[a];for(;!rt(i)&&i!==">";)i=this.buffer[++a];return yield*this.pushToIndex(i===">"?a+1:a,!1)}else{let a=this.pos+1,i=this.buffer[a];for(;i;)if(kS.has(i))i=this.buffer[++a];else if(i==="%"&&Zp.has(this.buffer[a+1])&&Zp.has(this.buffer[a+2]))i=this.buffer[a+=3];else break;return yield*this.pushToIndex(a,!1)}}*pushNewline(){const a=this.buffer[this.pos];return a===`
`?yield*this.pushCount(1):a==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(a){let i=this.pos-1,r;do r=this.buffer[++i];while(r===" "||a&&r==="	");const o=i-this.pos;return o>0&&(yield this.buffer.substr(this.pos,o),this.pos=i),o}*pushUntil(a){let i=this.pos,r=this.buffer[i];for(;!a(r);)r=this.buffer[++i];return yield*this.pushToIndex(i,!1)}}class NS{constructor(){this.lineStarts=[],this.addNewLine=a=>this.lineStarts.push(a),this.linePos=a=>{let i=0,r=this.lineStarts.length;for(;i<r;){const f=i+r>>1;this.lineStarts[f]<a?i=f+1:r=f}if(this.lineStarts[i]===a)return{line:i+1,col:1};if(i===0)return{line:0,col:a};const o=this.lineStarts[i-1];return{line:i,col:a-o+1}}}}function _l(c,a){for(let i=0;i<c.length;++i)if(c[i].type===a)return!0;return!1}function Jp(c){for(let a=0;a<c.length;++a)switch(c[a].type){case"space":case"comment":case"newline":break;default:return a}return-1}function Py(c){switch(c==null?void 0:c.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Pc(c){switch(c.type){case"document":return c.start;case"block-map":{const a=c.items[c.items.length-1];return a.sep??a.start}case"block-seq":return c.items[c.items.length-1].start;default:return[]}}function Ia(c){var i;if(c.length===0)return[];let a=c.length;n:for(;--a>=0;)switch(c[a].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break n}for(;((i=c[++a])==null?void 0:i.type)==="space";);return c.splice(a,c.length)}function ur(c,a){if(a.length<1e5)Array.prototype.push.apply(c,a);else for(let i=0;i<a.length;++i)c.push(a[i])}function Fp(c){if(c.start.type==="flow-seq-start")for(const a of c.items)a.sep&&!a.value&&!_l(a.start,"explicit-key-ind")&&!_l(a.sep,"map-value-ind")&&(a.key&&(a.value=a.key),delete a.key,Py(a.value)?a.value.end?ur(a.value.end,a.sep):a.value.end=a.sep:ur(a.start,a.sep),delete a.sep)}class SS{constructor(a){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new ES,this.onNewLine=a}*parse(a,i=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(const r of this.lexer.lex(a,i))yield*this.next(r);i||(yield*this.end())}*next(a){if(this.source=a,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=a.length;return}const i=vS(a);if(i)if(i==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=i,yield*this.step(),i){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+a.length);break;case"space":this.atNewLine&&a[0]===" "&&(this.indent+=a.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=a.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=a.length}else{const r=`Not a YAML token: ${a}`;yield*this.pop({type:"error",offset:this.offset,message:r,source:a}),this.offset+=a.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){const a=this.peek(1);if(this.type==="doc-end"&&(a==null?void 0:a.type)!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!a)return yield*this.stream();switch(a.type){case"document":return yield*this.document(a);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(a);case"block-scalar":return yield*this.blockScalar(a);case"block-map":return yield*this.blockMap(a);case"block-seq":return yield*this.blockSequence(a);case"flow-collection":return yield*this.flowCollection(a);case"doc-end":return yield*this.documentEnd(a)}yield*this.pop()}peek(a){return this.stack[this.stack.length-a]}*pop(a){const i=a??this.stack.pop();if(!i)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield i;else{const r=this.peek(1);switch(i.type==="block-scalar"?i.indent="indent"in r?r.indent:0:i.type==="flow-collection"&&r.type==="document"&&(i.indent=0),i.type==="flow-collection"&&Fp(i),r.type){case"document":r.value=i;break;case"block-scalar":r.props.push(i);break;case"block-map":{const o=r.items[r.items.length-1];if(o.value){r.items.push({start:[],key:i,sep:[]}),this.onKeyLine=!0;return}else if(o.sep)o.value=i;else{Object.assign(o,{key:i,sep:[]}),this.onKeyLine=!o.explicitKey;return}break}case"block-seq":{const o=r.items[r.items.length-1];o.value?r.items.push({start:[],value:i}):o.value=i;break}case"flow-collection":{const o=r.items[r.items.length-1];!o||o.value?r.items.push({start:[],key:i,sep:[]}):o.sep?o.value=i:Object.assign(o,{key:i,sep:[]});return}default:yield*this.pop(),yield*this.pop(i)}if((r.type==="document"||r.type==="block-map"||r.type==="block-seq")&&(i.type==="block-map"||i.type==="block-seq")){const o=i.items[i.items.length-1];o&&!o.sep&&!o.value&&o.start.length>0&&Jp(o.start)===-1&&(i.indent===0||o.start.every(f=>f.type!=="comment"||f.indent<i.indent))&&(r.type==="document"?r.end=o.start:r.items.push({start:o.start}),i.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{const a={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&a.start.push(this.sourceToken),this.stack.push(a);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(a){if(a.value)return yield*this.lineEnd(a);switch(this.type){case"doc-start":{Jp(a.start)!==-1?(yield*this.pop(),yield*this.step()):a.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":a.start.push(this.sourceToken);return}const i=this.startBlockValue(a);i?this.stack.push(i):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(a){if(this.type==="map-value-ind"){const i=Pc(this.peek(2)),r=Ia(i);let o;a.end?(o=a.end,o.push(this.sourceToken),delete a.end):o=[this.sourceToken];const f={type:"block-map",offset:a.offset,indent:a.indent,items:[{start:r,key:a,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=f}else yield*this.lineEnd(a)}*blockScalar(a){switch(this.type){case"space":case"comment":case"newline":a.props.push(this.sourceToken);return;case"scalar":if(a.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let i=this.source.indexOf(`
`)+1;for(;i!==0;)this.onNewLine(this.offset+i),i=this.source.indexOf(`
`,i)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(a){var r;const i=a.items[a.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,i.value){const o="end"in i.value?i.value.end:void 0,f=Array.isArray(o)?o[o.length-1]:void 0;(f==null?void 0:f.type)==="comment"?o==null||o.push(this.sourceToken):a.items.push({start:[this.sourceToken]})}else i.sep?i.sep.push(this.sourceToken):i.start.push(this.sourceToken);return;case"space":case"comment":if(i.value)a.items.push({start:[this.sourceToken]});else if(i.sep)i.sep.push(this.sourceToken);else{if(this.atIndentedComment(i.start,a.indent)){const o=a.items[a.items.length-2],f=(r=o==null?void 0:o.value)==null?void 0:r.end;if(Array.isArray(f)){ur(f,i.start),f.push(this.sourceToken),a.items.pop();return}}i.start.push(this.sourceToken)}return}if(this.indent>=a.indent){const o=!this.onKeyLine&&this.indent===a.indent,f=o&&(i.sep||i.explicitKey)&&this.type!=="seq-item-ind";let h=[];if(f&&i.sep&&!i.value){const d=[];for(let y=0;y<i.sep.length;++y){const g=i.sep[y];switch(g.type){case"newline":d.push(y);break;case"space":break;case"comment":g.indent>a.indent&&(d.length=0);break;default:d.length=0}}d.length>=2&&(h=i.sep.splice(d[1]))}switch(this.type){case"anchor":case"tag":f||i.value?(h.push(this.sourceToken),a.items.push({start:h}),this.onKeyLine=!0):i.sep?i.sep.push(this.sourceToken):i.start.push(this.sourceToken);return;case"explicit-key-ind":!i.sep&&!i.explicitKey?(i.start.push(this.sourceToken),i.explicitKey=!0):f||i.value?(h.push(this.sourceToken),a.items.push({start:h,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(i.explicitKey)if(i.sep)if(i.value)a.items.push({start:[],key:null,sep:[this.sourceToken]});else if(_l(i.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:h,key:null,sep:[this.sourceToken]}]});else if(Py(i.key)&&!_l(i.sep,"newline")){const d=Ia(i.start),y=i.key,g=i.sep;g.push(this.sourceToken),delete i.key,delete i.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:d,key:y,sep:g}]})}else h.length>0?i.sep=i.sep.concat(h,this.sourceToken):i.sep.push(this.sourceToken);else if(_l(i.start,"newline"))Object.assign(i,{key:null,sep:[this.sourceToken]});else{const d=Ia(i.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:d,key:null,sep:[this.sourceToken]}]})}else i.sep?i.value||f?a.items.push({start:h,key:null,sep:[this.sourceToken]}):_l(i.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):i.sep.push(this.sourceToken):Object.assign(i,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const d=this.flowScalar(this.type);f||i.value?(a.items.push({start:h,key:d,sep:[]}),this.onKeyLine=!0):i.sep?this.stack.push(d):(Object.assign(i,{key:d,sep:[]}),this.onKeyLine=!0);return}default:{const d=this.startBlockValue(a);if(d){if(d.type==="block-seq"){if(!i.explicitKey&&i.sep&&!_l(i.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&a.items.push({start:h});this.stack.push(d);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(a){var r;const i=a.items[a.items.length-1];switch(this.type){case"newline":if(i.value){const o="end"in i.value?i.value.end:void 0,f=Array.isArray(o)?o[o.length-1]:void 0;(f==null?void 0:f.type)==="comment"?o==null||o.push(this.sourceToken):a.items.push({start:[this.sourceToken]})}else i.start.push(this.sourceToken);return;case"space":case"comment":if(i.value)a.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(i.start,a.indent)){const o=a.items[a.items.length-2],f=(r=o==null?void 0:o.value)==null?void 0:r.end;if(Array.isArray(f)){ur(f,i.start),f.push(this.sourceToken),a.items.pop();return}}i.start.push(this.sourceToken)}return;case"anchor":case"tag":if(i.value||this.indent<=a.indent)break;i.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==a.indent)break;i.value||_l(i.start,"seq-item-ind")?a.items.push({start:[this.sourceToken]}):i.start.push(this.sourceToken);return}if(this.indent>a.indent){const o=this.startBlockValue(a);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(a){const i=a.items[a.items.length-1];if(this.type==="flow-error-end"){let r;do yield*this.pop(),r=this.peek(1);while((r==null?void 0:r.type)==="flow-collection")}else if(a.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!i||i.sep?a.items.push({start:[this.sourceToken]}):i.start.push(this.sourceToken);return;case"map-value-ind":!i||i.value?a.items.push({start:[],key:null,sep:[this.sourceToken]}):i.sep?i.sep.push(this.sourceToken):Object.assign(i,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!i||i.value?a.items.push({start:[this.sourceToken]}):i.sep?i.sep.push(this.sourceToken):i.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const o=this.flowScalar(this.type);!i||i.value?a.items.push({start:[],key:o,sep:[]}):i.sep?this.stack.push(o):Object.assign(i,{key:o,sep:[]});return}case"flow-map-end":case"flow-seq-end":a.end.push(this.sourceToken);return}const r=this.startBlockValue(a);r?this.stack.push(r):(yield*this.pop(),yield*this.step())}else{const r=this.peek(2);if(r.type==="block-map"&&(this.type==="map-value-ind"&&r.indent===a.indent||this.type==="newline"&&!r.items[r.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&r.type!=="flow-collection"){const o=Pc(r),f=Ia(o);Fp(a);const h=a.end.splice(1,a.end.length);h.push(this.sourceToken);const d={type:"block-map",offset:a.offset,indent:a.indent,items:[{start:f,key:a,sep:h}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=d}else yield*this.lineEnd(a)}}flowScalar(a){if(this.onNewLine){let i=this.source.indexOf(`
`)+1;for(;i!==0;)this.onNewLine(this.offset+i),i=this.source.indexOf(`
`,i)+1}return{type:a,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(a){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;const i=Pc(a),r=Ia(i);return r.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;const i=Pc(a),r=Ia(i);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(a,i){return this.type!=="comment"||this.indent<=i?!1:a.every(r=>r.type==="newline"||r.type==="space")}*documentEnd(a){this.type!=="doc-mode"&&(a.end?a.end.push(this.sourceToken):a.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(a){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:a.end?a.end.push(this.sourceToken):a.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}}function wS(c){const a=c.prettyErrors!==!1;return{lineCounter:c.lineCounter||a&&new NS||null,prettyErrors:a}}function xS(c,a={}){const{lineCounter:i,prettyErrors:r}=wS(a),o=new SS(i==null?void 0:i.addNewLine),f=new bS(a);let h=null;for(const d of f.compose(o.parse(c),!0,c.length))if(!h)h=d;else if(h.options.logLevel!=="silent"){h.errors.push(new is(d.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return r&&i&&(h.errors.forEach(Xp(c,i)),h.warnings.forEach(Xp(c,i))),h}function AS(c,a,i){let r;const o=xS(c,i);if(!o)return null;if(o.warnings.forEach(f=>wy(o.options.logLevel,f)),o.errors.length>0){if(o.options.logLevel!=="silent")throw o.errors[0];o.errors=[]}return o.toJS(Object.assign({reviver:r},i))}const TS=Object.assign({"../../content/entries/characters/aino.md":bv,"../../content/entries/characters/albedo.md":vv,"../../content/entries/characters/alhaitham.md":kv,"../../content/entries/characters/aloy.md":_v,"../../content/entries/characters/amber.md":Ev,"../../content/entries/characters/arlecchino.md":Nv,"../../content/entries/characters/ayaka.md":Sv,"../../content/entries/characters/ayato.md":wv,"../../content/entries/characters/baizhu.md":xv,"../../content/entries/characters/barbara.md":Av,"../../content/entries/characters/beidou.md":Tv,"../../content/entries/characters/bennett.md":zv,"../../content/entries/characters/candace.md":Ov,"../../content/entries/characters/charlotte.md":Cv,"../../content/entries/characters/chasca.md":jv,"../../content/entries/characters/chevreuse.md":qv,"../../content/entries/characters/chiori.md":Bv,"../../content/entries/characters/chongyun.md":Rv,"../../content/entries/characters/citlali.md":Mv,"../../content/entries/characters/clorinde.md":Lv,"../../content/entries/characters/collei.md":Dv,"../../content/entries/characters/columbina.md":Gv,"../../content/entries/characters/cyno.md":Uv,"../../content/entries/characters/dahlia.md":Hv,"../../content/entries/characters/dehya.md":Yv,"../../content/entries/characters/diluc.md":Kv,"../../content/entries/characters/diona.md":Vv,"../../content/entries/characters/dori.md":Iv,"../../content/entries/characters/durin.md":Qv,"../../content/entries/characters/emilie.md":Xv,"../../content/entries/characters/escoffier.md":$v,"../../content/entries/characters/eula.md":Wv,"../../content/entries/characters/faruzan.md":Zv,"../../content/entries/characters/fischl.md":Jv,"../../content/entries/characters/flins.md":Fv,"../../content/entries/characters/freminet.md":Pv,"../../content/entries/characters/furina.md":nk,"../../content/entries/characters/gaming.md":ek,"../../content/entries/characters/ganyu.md":tk,"../../content/entries/characters/gorou.md":lk,"../../content/entries/characters/heizou.md":ak,"../../content/entries/characters/hutao.md":ik,"../../content/entries/characters/iansan.md":sk,"../../content/entries/characters/ifa.md":ck,"../../content/entries/characters/illuga.md":rk,"../../content/entries/characters/ineffa.md":uk,"../../content/entries/characters/itto.md":ok,"../../content/entries/characters/jahoda.md":fk,"../../content/entries/characters/jean.md":hk,"../../content/entries/characters/kachina.md":mk,"../../content/entries/characters/kaeya.md":dk,"../../content/entries/characters/kaveh.md":gk,"../../content/entries/characters/kazuha.md":pk,"../../content/entries/characters/keqing.md":yk,"../../content/entries/characters/kinich.md":bk,"../../content/entries/characters/kirara.md":vk,"../../content/entries/characters/klee.md":kk,"../../content/entries/characters/kokomi.md":_k,"../../content/entries/characters/kuki-shinobu.md":Ek,"../../content/entries/characters/lanyan.md":Nk,"../../content/entries/characters/lauma.md":Sk,"../../content/entries/characters/layla.md":wk,"../../content/entries/characters/linnea.md":xk,"../../content/entries/characters/lisa.md":Ak,"../../content/entries/characters/lynette.md":Tk,"../../content/entries/characters/lyney.md":zk,"../../content/entries/characters/mavuika.md":Ok,"../../content/entries/characters/mika.md":Ck,"../../content/entries/characters/mizuki.md":jk,"../../content/entries/characters/mona.md":qk,"../../content/entries/characters/mualani.md":Bk,"../../content/entries/characters/nahida.md":Rk,"../../content/entries/characters/navia.md":Mk,"../../content/entries/characters/nefer.md":Lk,"../../content/entries/characters/neuvillette.md":Dk,"../../content/entries/characters/nilou.md":Gk,"../../content/entries/characters/ningguang.md":Uk,"../../content/entries/characters/noelle.md":Hk,"../../content/entries/characters/ororon.md":Yk,"../../content/entries/characters/qiqi.md":Kk,"../../content/entries/characters/raiden-ei.md":Vk,"../../content/entries/characters/razor.md":Ik,"../../content/entries/characters/rosaria.md":Qk,"../../content/entries/characters/sara.md":Xk,"../../content/entries/characters/sayu.md":$k,"../../content/entries/characters/sethos.md":Wk,"../../content/entries/characters/shenhe.md":Zk,"../../content/entries/characters/sigewinne.md":Jk,"../../content/entries/characters/skirk.md":Fk,"../../content/entries/characters/sucrose.md":Pk,"../../content/entries/characters/tartaglia.md":n_,"../../content/entries/characters/thoma.md":e_,"../../content/entries/characters/tighnari.md":t_,"../../content/entries/characters/traveler.md":l_,"../../content/entries/characters/varesa.md":a_,"../../content/entries/characters/varka.md":i_,"../../content/entries/characters/venti.md":s_,"../../content/entries/characters/wanderer.md":c_,"../../content/entries/characters/wriothesley.md":r_,"../../content/entries/characters/xiangling.md":u_,"../../content/entries/characters/xianyun.md":o_,"../../content/entries/characters/xiao.md":f_,"../../content/entries/characters/xilonen.md":h_,"../../content/entries/characters/xingqiu.md":m_,"../../content/entries/characters/xinyan.md":d_,"../../content/entries/characters/yae-miko.md":g_,"../../content/entries/characters/yanfei.md":p_,"../../content/entries/characters/yaoyao.md":y_,"../../content/entries/characters/yelan.md":b_,"../../content/entries/characters/yoimiya.md":v_,"../../content/entries/characters/yunjin.md":k_,"../../content/entries/characters/zhongli.md":__,"../../content/entries/characters/zibai.md":E_,"../../content/entries/concepts/descenders.md":N_,"../../content/entries/concepts/erosion.md":S_,"../../content/entries/concepts/fatui.md":w_,"../../content/entries/concepts/forbidden-knowledge.md":x_,"../../content/entries/concepts/heavenly-principles.md":A_,"../../content/entries/concepts/hexenzirkel.md":T_,"../../content/entries/concepts/house-of-the-hearth.md":z_,"../../content/entries/concepts/night-kingdom-and-ancient-names.md":O_,"../../content/entries/concepts/primordial-sea.md":C_,"../../content/entries/concepts/the-seven.md":j_,"../../content/entries/concepts/yakshas.md":q_,"../../content/entries/items/akasha-terminal.md":B_,"../../content/entries/items/before-sun-and-moon.md":R_,"../../content/entries/items/gnosis.md":M_,"../../content/entries/items/sword-of-narzissenkreuz.md":L_,"../../content/entries/items/vision.md":D_,"../../content/entries/locations/enkanomiya.md":G_,"../../content/entries/locations/irminsul.md":U_,"../../content/entries/locations/khaenriah.md":H_,"../../content/entries/locations/nod-krai.md":Y_,"../../content/entries/locations/ochkanatlan-and-sacred-mountain.md":K_,"../../content/entries/locations/teyvat.md":V_,"../../content/entries/locations/the-chasm.md":I_,"../../content/entries/locations/tsurumi-island.md":Q_,"../../content/entries/npcs/alain-guillotin.md":X_,"../../content/entries/npcs/alice.md":$_,"../../content/entries/npcs/ann-and-mary-ann.md":W_,"../../content/entries/npcs/arama.md":Z_,"../../content/entries/npcs/bona-and-kukulkan.md":J_,"../../content/entries/npcs/capitano.md":F_,"../../content/entries/npcs/cassiodor.md":P_,"../../content/entries/npcs/caterpillar.md":nE,"../../content/entries/npcs/changsheng-and-marchosius.md":eE,"../../content/entries/npcs/dainsleif.md":tE,"../../content/entries/npcs/dvalin-and-andrius.md":lE,"../../content/entries/npcs/egeria-and-focalors.md":aE,"../../content/entries/npcs/enjou.md":iE,"../../content/entries/npcs/five-sinners.md":sE,"../../content/entries/npcs/fujin.md":cE,"../../content/entries/npcs/guizhong-and-azhdaha.md":rE,"../../content/entries/npcs/inazuma-old-friends.md":uE,"../../content/entries/npcs/jeht.md":oE,"../../content/entries/npcs/kazari.md":fE,"../../content/entries/npcs/liloupar.md":hE,"../../content/entries/npcs/lingyuan.md":mE,"../../content/entries/npcs/little-one.md":dE,"../../content/entries/npcs/nasejuna.md":gE,"../../content/entries/npcs/och-kan.md":pE,"../../content/entries/npcs/rana.md":yE,"../../content/entries/npcs/rene.md":bE,"../../content/entries/npcs/rhinedottir.md":vE,"../../content/entries/npcs/rukkhadevata.md":kE,"../../content/entries/npcs/ruu.md":_E,"../../content/entries/npcs/scylla-and-remus.md":EE,"../../content/entries/npcs/seymour.md":NE,"../../content/entries/npcs/sorush.md":SE,"../../content/entries/npcs/sumeru-ancient-deities.md":wE,"../../content/entries/npcs/zhiqiong.md":xE,"../../content/entries/quests/aranyaka.md":AE,"../../content/entries/quests/between-pledge-and-forgottance.md":TE,"../../content/entries/quests/canticles-of-harmony.md":zE,"../../content/entries/quests/chenyu-blessings.md":OE,"../../content/entries/quests/golden-slumber-bilqis.md":CE,"../../content/entries/quests/khvarena-of-good-and-evil.md":jE,"../../content/entries/quests/masquerade-of-the-guilty.md":qE,"../../content/entries/quests/narzissenkreuz-questline.md":BE,"../../content/entries/quests/sacred-sakura-cleansing.md":RE});function zS(c,a){const i=c.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!i)throw new Error(`Missing YAML frontmatter in ${a}`);const r=i[1].replace(/^(\s*[^:\n#]+:\s*)(\[\[.+)$/gm,(h,d,y)=>`${d}${JSON.stringify(y.trim())}`),o=AS(r),f=i[2].trim();return{frontmatter:o,body:f}}function Pp(c){return c.trim().toLowerCase().replace(/[^\u4e00-\u9fa5a-z0-9\s-]/g,"").replace(/\s+/g,"-")}function El(c){return c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let yf=null;function OS(){const c=Object.entries(TS).map(([g,v])=>zS(v,g)),a=new Map;for(const{frontmatter:g}of c)if(a.set(g.id.toLowerCase(),g.id),a.set(g.title.toLowerCase(),g.id),g.englishName&&a.set(g.englishName.toLowerCase(),g.id),g.aliases)for(const v of g.aliases)a.has(v.toLowerCase())||a.set(v.toLowerCase(),g.id);const i=g=>{const v=g.trim().toLowerCase();return a.get(v)},r=[],o=new Map;for(const{frontmatter:g,body:v}of c){const k=new Set,_=new Set,S=[],B=/^(#{2,3})\s+(.+)$/gm;let x;for(;(x=B.exec(v))!==null;){const $=x[1].length,G=x[2].replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/[*_`]/g,"").trim();S.push({id:Pp(G),text:G,level:$})}const q=v.replace(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g,($,G,U)=>{const en=G.trim(),an=(U||G).trim(),pn=i(en);return pn?(pn!==g.id&&k.add(pn),`<a href="#/entry/${encodeURIComponent(pn)}" class="wiki-link" data-wiki-id="${El(pn)}">${El(an)}</a>`):(_.add(en),`<span class="wiki-link-missing" title="待补完词条：${El(en)}">${El(an)}</span>`)}).replace(/\*\*([^*\n]+?)\*\*/g,"<strong>$1</strong>");if(g.infobox)for(const $ of Object.values(g.infobox)){const G=/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g;let U;for(;(U=G.exec($))!==null;){const en=i(U[1]);en&&en!==g.id&&k.add(en)}}const D=new Sn.Renderer;D.heading=({tokens:$,depth:G})=>{const U=Sn.Parser.parseInline($),en=U.replace(/<[^>]+>/g,"").trim(),an=Pp(en);return`<h${G} id="${an}" class="wiki-heading wiki-h${G}">${U}</h${G}>`},D.blockquote=({tokens:$})=>{const G=Sn.Parser.parse($),U=G.match(/^<p>\[!(LORE|THEORY|SPOILER|QUOTE)\]\s*([\s\S]*?)<\/p>([\s\S]*)$/i);if(U){const en=U[1].toLowerCase(),an={lore:"典籍与文本实证",theory:"考据推测",spoiler:"关键剧情剧透",quote:"原典摘录"},pn=U[2].trim(),zn=U[3].trim();return`<div class="wiki-callout wiki-callout-${en}">
          <div class="wiki-callout-title">${an[en]||en}</div>
          <div class="wiki-callout-body">${pn?`<p>${pn}</p>`:""}${zn}</div>
        </div>`}return`<blockquote class="wiki-blockquote">${G}</blockquote>`};const I=Sn.parse(q,{renderer:D,gfm:!0,breaks:!1}),R=v.replace(/\s+/g,"").length,Y=(g.summary||"").replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1"),Q={...g,summary:Y,body:v,html:I,headings:S,outgoingLinks:Array.from(k),unresolvedLinks:Array.from(_),backlinks:[],wordCount:R};r.push(Q),o.set(Q.id,Q)}for(const g of r)for(const v of g.outgoingLinks){const k=o.get(v);k&&!k.backlinks.includes(g.id)&&k.backlinks.push(g.id)}r.sort((g,v)=>g.title.localeCompare(v.title,"zh-CN"));const f=new Set,h=[],d=new Map;for(const g of r)for(const v of g.outgoingLinks){const k=g.id<v?`${g.id}::${v}`:`${v}::${g.id}`;f.has(k)||(f.add(k),h.push({source:g.id,target:v}),d.set(g.id,(d.get(g.id)||0)+1),d.set(v,(d.get(v)||0)+1))}const y=r.map(g=>({id:g.id,title:g.title,category:g.category,degree:d.get(g.id)||0}));return{entries:r,byId:o,lookupMap:a,graph:{nodes:y,edges:h}}}function nh(){return yf||(yf=OS()),yf}function CS(c){const a=nh();return c.replace(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g,(i,r,o)=>{const f=r.trim(),h=(o||r).trim(),d=a.lookupMap.get(f.toLowerCase());return d?`<a href="#/entry/${encodeURIComponent(d)}" class="wiki-link" data-wiki-id="${El(d)}">${El(h)}</a>`:`<span class="wiki-link-missing" title="待补完词条：${El(f)}">${El(h)}</span>`})}function jS(c){var o,f,h,d,y;const a=nh(),i=c.trim().toLowerCase();if(!i)return[];const r=[];for(const g of a.entries){let v=0;g.title.toLowerCase()===i?v+=100:g.title.toLowerCase().includes(i)&&(v+=60),(o=g.englishName)!=null&&o.toLowerCase().includes(i)&&(v+=45),(f=g.subtitle)!=null&&f.toLowerCase().includes(i)&&(v+=35),(h=g.aliases)!=null&&h.some(k=>k.toLowerCase()===i)?v+=80:(d=g.aliases)!=null&&d.some(k=>k.toLowerCase().includes(i))&&(v+=40),(y=g.tags)!=null&&y.some(k=>k.toLowerCase().includes(i))&&(v+=30),g.region.toLowerCase().includes(i)&&(v+=20),g.summary.toLowerCase().includes(i)&&(v+=18),g.body.toLowerCase().includes(i)&&(v+=8),v>0&&r.push({entry:g,score:v})}return r.sort((g,v)=>v.score-g.score),r.map(g=>g.entry)}/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=c=>c.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),BS=c=>c.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,i,r)=>r?r.toUpperCase():i.toLowerCase()),ny=c=>{const a=BS(c);return a.charAt(0).toUpperCase()+a.slice(1)},nb=(...c)=>c.filter((a,i,r)=>!!a&&a.trim()!==""&&r.indexOf(a)===i).join(" ").trim(),RS=c=>{for(const a in c)if(a.startsWith("aria-")||a==="role"||a==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var MS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=gn.forwardRef(({color:c="currentColor",size:a=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:o="",children:f,iconNode:h,...d},y)=>gn.createElement("svg",{ref:y,...MS,width:a,height:a,stroke:c,strokeWidth:r?Number(i)*24/Number(a):i,className:nb("lucide",o),...!f&&!RS(d)&&{"aria-hidden":"true"},...d},[...h.map(([g,v])=>gn.createElement(g,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Un=(c,a)=>{const i=gn.forwardRef(({className:r,...o},f)=>gn.createElement(LS,{ref:f,iconNode:a,className:nb(`lucide-${qS(ny(c))}`,`lucide-${c}`,r),...o}));return i.displayName=ny(c),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],fs=Un("arrow-right",DS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],US=Un("arrow-up-right",GS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M10 2v8l3-3 3 3V2",key:"sqw3rj"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}]],YS=Un("book-marked",HS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],eb=Un("book-open",KS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]],tb=Un("bookmark",VS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ls=Un("chevron-right",IS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],lb=Un("clock",QS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],ab=Un("compass",XS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],eh=Un("external-link",$S);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],ZS=Un("funnel",WS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],FS=Un("git-branch",JS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],nw=Un("house",PS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],tw=Un("link-2",ew);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]],aw=Un("list",lw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],sw=Un("map-pin",iw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],rw=Un("menu",cw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],ow=Un("moon",uw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],ib=Un("network",fw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["path",{d:"M15 12h-5",key:"r7krc0"}],["path",{d:"M15 8h-5",key:"1khuty"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4",key:"zz82l3"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",key:"1ph1d7"}]],sb=Un("scroll-text",hw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],th=Un("search",mw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],gw=Un("shuffle",dw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],yw=Un("sparkles",pw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],vw=Un("sun",bw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],_w=Un("user-check",kw);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Nw=Un("users",Ew);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],cb=Un("x",Sw),ys=[{id:"characters",label:"自机角色",english:"Playable Characters",description:"聚焦身份背景、人物弧光、出场任务与命运抉择，不涉及战斗数值与技能倍率。",accent:"#c89b3c",accentBg:"rgba(200, 155, 60, 0.14)"},{id:"npcs",label:"剧情人物与历史角色",english:"Story NPCs & Figures",description:"世界任务、传说任务与古史典籍中令人难忘的关键人物、神明与历史见证者。",accent:"#5b8fd9",accentBg:"rgba(91, 143, 217, 0.14)"},{id:"locations",label:"提瓦特区域与古国",english:"Regions & Ancient Realms",description:"七国风土、失落古国、地底秘境与支撑整个世界记忆的根脉所在。",accent:"#4ea885",accentBg:"rgba(78, 168, 133, 0.14)"},{id:"items",label:"重要物品与典籍",english:"Key Artifacts & Texts",description:"牵动世界格局的神造之物、禁忌典籍、圣剑与跨越时代的考据文献。",accent:"#b86fd1",accentBg:"rgba(184, 111, 209, 0.14)"},{id:"concepts",label:"世界观与剧情概念",english:"Worldbuilding & Concepts",description:"天理、四影、降临者、磨损、禁忌知识与原始胎海等底层世界法则。",accent:"#d96b6b",accentBg:"rgba(217, 107, 107, 0.14)"},{id:"quests",label:"重要任务线",english:"Major Storylines",description:"串联起提瓦特核心真相的魔神任务与史诗级大型世界任务剧情梳理。",accent:"#d9914e",accentBg:"rgba(217, 145, 78, 0.14)"}],be=ys.reduce((c,a)=>(c[a.id]=a,c),{}),Tf=["提瓦特全域","蒙德","璃月","稻妻","须弥","枫丹","纳塔","至冬","挪德卡莱","坎瑞亚","古国与秘境"],rb=[{name:"中文原神 Wiki (BWIKI)",url:"https://wiki.biligame.com/ys/%E9%A6%96%E9%A1%B5",desc:"最全面的中文资料、角色故事与编年史共创库"},{name:"Genshin Impact Wiki (Fandom)",url:"https://genshin-impact.fandom.com/wiki/Genshin_Impact_Wiki",desc:"详尽的英文 Lore 考据、词源分析与跨语言对照"},{name:"原神文本库 (hzpdesk)",url:"https://search.hzpdesk.com/",desc:"全量对话、书籍、圣遗物与武器文本全文检索"},{name:"原神世界观整理文档",url:"https://genshinlore.cn/",desc:"系统化的提瓦特世界观框架与核心设定整理"}],ww={characters:p.jsx(Nw,{size:16}),npcs:p.jsx(_w,{size:16}),locations:p.jsx(sw,{size:16}),items:p.jsx(yw,{size:16}),concepts:p.jsx(ab,{size:16}),quests:p.jsx(sb,{size:16})},xw=({route:c,entries:a,bookmarks:i,byId:r,onNavigate:o,mobileOpen:f,onCloseMobile:h})=>{const d=Ht.useMemo(()=>{const g={};for(const v of a)g[v.category]=(g[v.category]||0)+1;return g},[a]),y=g=>{o(g),h()};return p.jsxs(p.Fragment,{children:[f&&p.jsx("div",{className:"sidebar-backdrop",onClick:h}),p.jsxs("aside",{className:`wiki-sidebar ${f?"open":""}`,children:[p.jsxs("div",{className:"sidebar-brand",children:[p.jsxs("button",{className:"brand-button",onClick:()=>y({view:"home"}),children:[p.jsx("div",{className:"brand-emblem",children:"✦"}),p.jsxs("div",{className:"brand-text",children:[p.jsx("span",{className:"brand-title",children:"世界树档案库"}),p.jsx("span",{className:"brand-sub",children:"IRMINSUL LORE WIKI"})]})]}),p.jsx("button",{className:"mobile-close-btn",onClick:h,"aria-label":"关闭侧边栏",children:p.jsx(cb,{size:18})})]}),p.jsxs("div",{className:"sidebar-scroll",children:[p.jsxs("div",{className:"sidebar-section",children:[p.jsx("div",{className:"sidebar-section-title",children:"档案导航"}),p.jsxs("button",{className:`sidebar-item ${c.view==="home"?"active":""}`,onClick:()=>y({view:"home"}),children:[p.jsx(nw,{size:16}),p.jsx("span",{children:"档案库首页"})]}),p.jsxs("button",{className:`sidebar-item ${c.view==="category"&&c.category==="all"?"active":""}`,onClick:()=>y({view:"category",category:"all"}),children:[p.jsx(eb,{size:16}),p.jsx("span",{children:"全部词条索引"}),p.jsx("span",{className:"sidebar-count",children:a.length})]}),p.jsxs("button",{className:`sidebar-item ${c.view==="timeline"?"active":""}`,onClick:()=>y({view:"timeline"}),children:[p.jsx(lb,{size:16}),p.jsx("span",{children:"提瓦特编年史"})]}),p.jsxs("button",{className:`sidebar-item ${c.view==="graph"?"active":""}`,onClick:()=>y({view:"graph"}),children:[p.jsx(ib,{size:16}),p.jsx("span",{children:"世界树关联图谱"})]})]}),p.jsxs("div",{className:"sidebar-section",children:[p.jsx("div",{className:"sidebar-section-title",children:"六大剧情分类"}),ys.map(g=>{const v=c.view==="category"&&c.category===g.id;return p.jsxs("button",{className:`sidebar-item ${v?"active":""}`,onClick:()=>y({view:"category",category:g.id}),children:[p.jsx("span",{style:{color:g.accent,display:"flex"},children:ww[g.id]}),p.jsx("span",{children:g.label}),p.jsx("span",{className:"sidebar-count",children:d[g.id]||0})]},g.id)})]}),i.length>0&&p.jsxs("div",{className:"sidebar-section",children:[p.jsx("div",{className:"sidebar-section-title",children:"收藏档案"}),i.map(g=>{const v=r.get(g);if(!v)return null;const k=c.view==="entry"&&c.id===g;return p.jsxs("button",{className:`sidebar-item ${k?"active":""}`,onClick:()=>y({view:"entry",id:g}),children:[p.jsx(tb,{size:14,className:"bookmark-icon-filled"}),p.jsx("span",{className:"truncate",children:v.title})]},g)})]}),p.jsxs("div",{className:"sidebar-section",children:[p.jsx("div",{className:"sidebar-section-title",children:"外部考据参考"}),rb.map(g=>p.jsxs("a",{href:g.url,target:"_blank",rel:"noopener noreferrer",className:"sidebar-ext-link",title:g.desc,children:[p.jsx("span",{className:"truncate",children:g.name}),p.jsx(eh,{size:12})]},g.url))]})]})]})]})},Aw=({route:c,currentEntry:a,theme:i,onToggleTheme:r,onOpenSearch:o,onOpenMobileMenu:f,onRandomEntry:h,onNavigate:d})=>p.jsxs("header",{className:"wiki-topbar",children:[p.jsxs("div",{className:"topbar-left",children:[p.jsx("a",{className:"topbar-tools-link",href:"/tools/",title:"返回工具",children:"← Tools"}),p.jsx("button",{className:"icon-btn mobile-menu-btn",onClick:f,"aria-label":"打开菜单",children:p.jsx(rw,{size:20})}),p.jsxs("nav",{className:"topbar-breadcrumbs","aria-label":"面包屑导航",children:[p.jsx("button",{className:"crumb-link",onClick:()=>d({view:"home"}),children:"世界树档案库"}),c.view==="category"&&p.jsxs(p.Fragment,{children:[p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("span",{className:"crumb-current",children:c.category==="all"?"全部词条索引":be[c.category].label})]}),c.view==="timeline"&&p.jsxs(p.Fragment,{children:[p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("span",{className:"crumb-current",children:"提瓦特编年史"})]}),c.view==="graph"&&p.jsxs(p.Fragment,{children:[p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("span",{className:"crumb-current",children:"世界树关联图谱"})]}),c.view==="entry"&&a&&p.jsxs(p.Fragment,{children:[p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("button",{className:"crumb-link",onClick:()=>d({view:"category",category:a.category}),children:be[a.category].label}),p.jsx(ls,{size:14,className:"crumb-sep"}),p.jsx("span",{className:"crumb-current",children:a.title})]})]})]}),p.jsxs("div",{className:"topbar-right",children:[p.jsxs("button",{className:"search-trigger",onClick:o,children:[p.jsx(th,{size:15}),p.jsx("span",{className:"search-trigger-text",children:"搜索角色、古国、概念、典籍…"}),p.jsx("kbd",{className:"search-kbd",children:"⌘K"})]}),p.jsx("button",{className:"icon-btn",onClick:h,title:"随机查阅词条","aria-label":"随机查阅词条",children:p.jsx(gw,{size:17})}),p.jsx("button",{className:"icon-btn",onClick:r,title:i==="light"?"切换至世界树星海（深色）":"切换至典籍羊皮纸（浅色）","aria-label":"切换主题",children:i==="light"?p.jsx(ow,{size:17}):p.jsx(vw,{size:17})})]})]}),Tw=({open:c,entries:a,onClose:i,onSelectEntry:r})=>{const[o,f]=gn.useState(""),[h,d]=gn.useState(0),y=gn.useRef(null),g=Ht.useMemo(()=>o.trim()?jS(o).slice(0,12):a.filter(k=>k.featured).slice(0,8),[o,a]);if(gn.useEffect(()=>{c&&(f(""),d(0),setTimeout(()=>{var k;return(k=y.current)==null?void 0:k.focus()},20))},[c]),gn.useEffect(()=>{d(0)},[o]),!c)return null;const v=k=>{k.key==="Escape"?i():k.key==="ArrowDown"?(k.preventDefault(),d(_=>Math.min(_+1,Math.max(g.length-1,0)))):k.key==="ArrowUp"?(k.preventDefault(),d(_=>Math.max(_-1,0))):k.key==="Enter"&&g[h]&&(k.preventDefault(),r(g[h].id),i())};return p.jsx("div",{className:"modal-overlay",onClick:i,children:p.jsxs("div",{className:"search-modal",onClick:k=>k.stopPropagation(),onKeyDown:v,children:[p.jsxs("div",{className:"search-modal-header",children:[p.jsx(th,{size:18,className:"search-modal-icon"}),p.jsx("input",{ref:y,type:"text",className:"search-modal-input",placeholder:"输入词条名、别名（如 摩拉克斯 / 法涅斯 / 坎瑞亚 / 森林书）…",value:o,onChange:k=>f(k.target.value)}),o&&p.jsx("button",{className:"icon-btn-sm",onClick:()=>f(""),children:p.jsx(cb,{size:15})}),p.jsx("button",{className:"icon-btn-sm",onClick:i,"aria-label":"关闭搜索",children:p.jsx("span",{className:"esc-badge",children:"ESC"})})]}),p.jsxs("div",{className:"search-modal-body",children:[p.jsx("div",{className:"search-section-label",children:o.trim()?`匹配结果（${g.length}）`:"推荐查阅词条"}),g.length===0?p.jsxs("div",{className:"search-empty",children:["未在世界树档案中找到与「",o,"」相关的词条。"]}):p.jsx("div",{className:"search-results-list",children:g.map((k,_)=>{const S=be[k.category];return p.jsxs("button",{className:`search-result-item ${_===h?"active":""}`,onMouseEnter:()=>d(_),onClick:()=>{r(k.id),i()},children:[p.jsxs("div",{className:"search-result-main",children:[p.jsxs("div",{className:"search-result-title-row",children:[p.jsx("span",{className:"search-result-title",children:k.title}),p.jsx("span",{className:"mini-cat-pill",style:{color:S.accent,background:S.accentBg},children:S.label}),p.jsx("span",{className:"mini-region-pill",children:k.region})]}),p.jsx("p",{className:"search-result-summary",children:k.summary})]}),p.jsx(fs,{size:15,className:"search-result-arrow"})]},k.id)})})]})]})})},zw=({entries:c,edgeCount:a,onNavigate:i,onOpenSearch:r})=>{const o=c.filter(h=>h.featured).slice(0,6),f=Ht.useMemo(()=>{const h={};for(const d of c)h[d.category]=(h[d.category]||0)+1;return h},[c]);return p.jsxs("div",{className:"home-container",children:[p.jsxs("section",{className:"hero-banner",children:[p.jsx("div",{className:"hero-ornament",children:"✦ IRMINSUL ARCHIVE · TEYVAT LORE WIKI ✦"}),p.jsx("h1",{className:"hero-title",children:"世界树档案库"}),p.jsx("p",{className:"hero-desc",children:"面向《原神》剧情与世界观考据的专题维基。这里不讨论伤害倍率与配队数值，只记录提瓦特大陆的身份秘辛、古国兴衰、世界任务羁绊与跨越千年的命运织网。"}),p.jsxs("div",{className:"hero-actions",children:[p.jsxs("button",{className:"hero-search-btn",onClick:r,children:[p.jsx(th,{size:17}),p.jsx("span",{children:"检索世界树：尝试搜索「法涅斯」「坎瑞亚」「水仙十字」「花散里」…"})]}),p.jsxs("div",{className:"hero-quick-btns",children:[p.jsxs("button",{className:"secondary-btn",onClick:()=>i({view:"timeline"}),children:[p.jsx(lb,{size:16}),p.jsx("span",{children:"提瓦特编年史"})]}),p.jsxs("button",{className:"secondary-btn",onClick:()=>i({view:"graph"}),children:[p.jsx(ib,{size:16}),p.jsx("span",{children:"世界树关联图谱"})]})]})]}),p.jsxs("div",{className:"hero-metrics",children:[p.jsxs("div",{className:"metric-item",children:[p.jsx("span",{className:"metric-num",children:c.length}),p.jsx("span",{className:"metric-label",children:"收录剧情词条"})]}),p.jsx("div",{className:"metric-divider"}),p.jsxs("div",{className:"metric-item",children:[p.jsx("span",{className:"metric-num",children:a}),p.jsx("span",{className:"metric-label",children:"词条交叉脉络"})]}),p.jsx("div",{className:"metric-divider"}),p.jsxs("div",{className:"metric-item",children:[p.jsx("span",{className:"metric-num",children:"6"}),p.jsx("span",{className:"metric-label",children:"核心剧情专题"})]})]})]}),p.jsxs("section",{className:"home-section",children:[p.jsxs("div",{className:"home-section-head",children:[p.jsxs("div",{children:[p.jsx("h2",{className:"home-section-title",children:"核心推荐档案"}),p.jsx("p",{className:"home-section-sub",children:"理解提瓦特世界观与主线剧情的关键入口"})]}),p.jsxs("button",{className:"text-link-btn",onClick:()=>i({view:"category",category:"all"}),children:[p.jsx("span",{children:"浏览全部词条"}),p.jsx(fs,{size:15})]})]}),p.jsx("div",{className:"featured-grid",children:o.map(h=>{const d=be[h.category];return p.jsxs("button",{className:"entry-card",onClick:()=>i({view:"entry",id:h.id}),children:[p.jsxs("div",{className:"entry-card-top",children:[p.jsx("span",{className:"mini-cat-pill",style:{color:d.accent,background:d.accentBg},children:d.label}),p.jsx("span",{className:"mini-region-pill",children:h.region})]}),p.jsx("h3",{className:"entry-card-title",children:h.title}),h.subtitle&&p.jsx("div",{className:"entry-card-sub",children:h.subtitle}),p.jsx("p",{className:"entry-card-summary",children:h.summary}),p.jsxs("div",{className:"entry-card-footer",children:[p.jsxs("span",{children:[h.outgoingLinks.length+h.backlinks.length," 条脉络关联"]}),p.jsx(fs,{size:14})]})]},h.id)})})]}),p.jsxs("section",{className:"home-section",children:[p.jsx("div",{className:"home-section-head",children:p.jsxs("div",{children:[p.jsx("h2",{className:"home-section-title",children:"六大剧情门类"}),p.jsx("p",{className:"home-section-sub",children:"按角色、人物、区域、典籍、设定与任务线分类探索"})]})}),p.jsx("div",{className:"category-grid",children:ys.map(h=>p.jsxs("button",{className:"category-card",onClick:()=>i({view:"category",category:h.id}),style:{borderTopColor:h.accent},children:[p.jsxs("div",{className:"category-card-head",children:[p.jsx("span",{className:"category-card-title",children:h.label}),p.jsxs("span",{className:"category-card-count",style:{color:h.accent,background:h.accentBg},children:[f[h.id]||0," 篇"]})]}),p.jsx("div",{className:"category-card-en",children:h.english}),p.jsx("p",{className:"category-card-desc",children:h.description})]},h.id))})]}),p.jsxs("section",{className:"home-two-col",children:[p.jsxs("div",{className:"guide-box",children:[p.jsxs("div",{className:"guide-box-title",children:[p.jsx(ab,{size:18}),p.jsx("span",{children:"考据导览 · 推荐阅读路线"})]}),p.jsxs("div",{className:"reading-routes",children:[p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线一：世界底层真相"}),p.jsx("div",{className:"route-chain",children:[{id:"before-sun-and-moon",label:"日月前事"},{id:"heavenly-principles",label:"天理与四影"},{id:"descenders",label:"降临者"},{id:"irminsul",label:"世界树"}].map((h,d)=>p.jsxs(Ht.Fragment,{children:[d>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]}),p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线二：五百年前坎瑞亚灾变"}),p.jsx("div",{className:"route-chain",children:[{id:"khaenriah",label:"坎瑞亚"},{id:"dainsleif",label:"戴因斯雷布"},{id:"rukkhadevata",label:"大慈树王"},{id:"capitano",label:"卡皮塔诺"}].map((h,d)=>p.jsxs(Ht.Fragment,{children:[d>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]}),p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线三：枫丹预言与水仙十字"}),p.jsx("div",{className:"route-chain",children:[{id:"primordial-sea",label:"原始胎海"},{id:"furina",label:"芙宁娜"},{id:"rene",label:"雷内"},{id:"ann-and-mary-ann",label:"安与玛丽安"}].map((h,d)=>p.jsxs(Ht.Fragment,{children:[d>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]}),p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线四：大型世界任务经典群像"}),p.jsx("div",{className:"route-chain",children:[{id:"kazari",label:"花散里"},{id:"ruu",label:"阿瑠"},{id:"jeht",label:"婕德"},{id:"cassiodor",label:"卡西奥多"},{id:"little-one",label:"小龙伙伴"}].map((h,d)=>p.jsxs(Ht.Fragment,{children:[d>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]}),p.jsxs("div",{className:"reading-route",children:[p.jsx("div",{className:"route-name",children:"路线五：魔女会、五罪人与挪德卡莱"}),p.jsx("div",{className:"route-chain",children:[{id:"hexenzirkel",label:"魔女会"},{id:"rhinedottir",label:"莱茵多特"},{id:"durin",label:"杜林"},{id:"five-sinners",label:"坎瑞亚五罪人"},{id:"nod-krai",label:"挪德卡莱"},{id:"columbina",label:"哥伦比娅"}].map((h,d)=>p.jsxs(Ht.Fragment,{children:[d>0&&p.jsx("span",{className:"route-arrow",children:"→"}),p.jsx("button",{className:"route-chip",onClick:()=>i({view:"entry",id:h.id}),children:h.label})]},h.id))})]})]})]}),p.jsxs("div",{className:"guide-box",children:[p.jsxs("div",{className:"guide-box-title",children:[p.jsx(eb,{size:18}),p.jsx("span",{children:"考据参考数据库"})]}),p.jsx("div",{className:"ext-sources-list",children:rb.map(h=>p.jsx("a",{href:h.url,target:"_blank",rel:"noopener noreferrer",className:"ext-source-card",children:p.jsxs("div",{children:[p.jsxs("div",{className:"ext-source-name",children:[h.name," ",p.jsx(eh,{size:12})]}),p.jsx("div",{className:"ext-source-desc",children:h.desc})]})},h.url))})]})]})]})},ey=({entry:c,onWikiLinkClick:a,onWikiLinkHover:i})=>{const r=be[c.category],o=d=>{const y=d.target.closest("a.wiki-link");if(y){d.preventDefault();const g=y.getAttribute("data-wiki-id");g&&a(g)}},f=d=>{const y=d.target.closest("a.wiki-link");if(y){const g=y.getAttribute("data-wiki-id");i(g,d)}},h=d=>{d.target.closest("a.wiki-link")&&i(null)};return p.jsxs("aside",{className:"wiki-infobox",onClick:o,onMouseOver:f,onMouseOut:h,children:[p.jsxs("div",{className:"infobox-header",style:{borderTopColor:r.accent},children:[p.jsxs("div",{className:"infobox-cat",style:{color:r.accent},children:[r.label," · ",r.english]}),p.jsx("h2",{className:"infobox-title",children:c.title}),c.englishName&&p.jsx("div",{className:"infobox-english",children:c.englishName})]}),p.jsxs("div",{className:"infobox-rows",children:[p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:"所属区域"}),p.jsx("div",{className:"infobox-value",children:c.region})]}),c.era&&p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:"活跃纪元"}),p.jsx("div",{className:"infobox-value",children:c.era})]}),c.status&&p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:"当前状态"}),p.jsx("div",{className:"infobox-value",children:c.status})]}),c.aliases&&c.aliases.length>0&&p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:"别称 / 称号"}),p.jsx("div",{className:"infobox-value",children:c.aliases.join("、")})]}),c.infobox&&Object.entries(c.infobox).map(([d,y])=>p.jsxs("div",{className:"infobox-row",children:[p.jsx("div",{className:"infobox-label",children:d}),p.jsx("div",{className:"infobox-value",dangerouslySetInnerHTML:{__html:CS(y)}})]},d))]}),c.tags&&c.tags.length>0&&p.jsx("div",{className:"infobox-tags",children:c.tags.map(d=>p.jsxs("span",{className:"infobox-tag",children:["#",d]},d))})]})},Ow=({headings:c})=>{if(c.length===0)return null;const a=i=>{const r=document.getElementById(i);r&&r.scrollIntoView({behavior:"smooth",block:"start"})};return p.jsxs("nav",{className:"wiki-toc","aria-label":"目录",children:[p.jsxs("div",{className:"toc-header",children:[p.jsx(aw,{size:14}),p.jsx("span",{children:"条目目录"})]}),p.jsx("ul",{className:"toc-list",children:c.map(i=>p.jsx("li",{className:`toc-item toc-level-${i.level}`,children:p.jsx("button",{onClick:()=>a(i.id),children:i.text})},i.id))})]})},Cw=({entry:c,byId:a,isBookmarked:i,onToggleBookmark:r,onNavigateEntry:o,onWikiLinkHover:f})=>{const h=be[c.category],d=_=>{const S=_.target.closest("a.wiki-link");if(S){_.preventDefault();const B=S.getAttribute("data-wiki-id");B&&(f(null),o(B))}},y=_=>{const S=_.target.closest("a.wiki-link");if(S){const B=S.getAttribute("data-wiki-id");f(B,_)}},g=_=>{_.target.closest("a.wiki-link")&&f(null)},v=c.outgoingLinks.map(_=>a.get(_)).filter(_=>!!_),k=c.backlinks.map(_=>a.get(_)).filter(_=>!!_);return p.jsxs("article",{className:"article-layout",children:[p.jsxs("div",{className:"article-main",children:[p.jsxs("header",{className:"article-header",children:[p.jsxs("div",{className:"article-badges",children:[p.jsx("span",{className:"cat-badge",style:{color:h.accent,background:h.accentBg},children:h.label}),p.jsx("span",{className:"meta-badge",children:c.region}),c.era&&p.jsx("span",{className:"meta-badge",children:c.era})]}),p.jsxs("div",{className:"article-title-row",children:[p.jsxs("div",{children:[p.jsx("h1",{className:"article-title",children:c.title}),c.subtitle&&p.jsx("p",{className:"article-subtitle",children:c.subtitle})]}),p.jsxs("button",{className:`bookmark-btn ${i?"active":""}`,onClick:()=>r(c.id),title:i?"取消收藏":"收藏此档案",children:[p.jsx(tb,{size:16,fill:i?"currentColor":"none"}),p.jsx("span",{children:i?"已收藏":"收藏"})]})]}),p.jsxs("div",{className:"article-stats",children:[p.jsxs("span",{children:["约 ",c.wordCount," 字"]}),p.jsx("span",{children:"·"}),p.jsxs("span",{children:["关联词条 ",v.length]}),p.jsx("span",{children:"·"}),p.jsxs("span",{children:["被引用 ",k.length]})]})]}),c.quote&&p.jsxs("figure",{className:"article-lead-quote",children:[p.jsxs("blockquote",{children:["「",c.quote.text,"」"]}),p.jsxs("figcaption",{children:["—— ",c.quote.source]})]}),p.jsx("div",{className:"article-summary-box",children:c.summary}),p.jsx("div",{className:"mobile-infobox-slot",children:p.jsx(ey,{entry:c,onWikiLinkClick:o,onWikiLinkHover:f})}),p.jsx("div",{className:"wiki-prose",onClick:d,onMouseOver:y,onMouseOut:g,dangerouslySetInnerHTML:{__html:c.html}}),c.quests&&c.quests.length>0&&p.jsxs("section",{className:"article-section-card",children:[p.jsxs("h2",{className:"section-card-title",children:[p.jsx(sb,{size:18}),p.jsx("span",{children:"出场任务与关键剧情节点"})]}),p.jsx("div",{className:"quest-table",children:c.quests.map((_,S)=>p.jsxs("div",{className:"quest-row",children:[p.jsx("span",{className:"quest-type-pill",children:_.type}),p.jsx("div",{className:"quest-name",children:_.link&&a.has(_.link)?p.jsx("button",{className:"inline-link-btn",onClick:()=>o(_.link),children:_.name}):_.name}),_.role&&p.jsx("div",{className:"quest-role",children:_.role})]},S))})]}),p.jsxs("section",{className:"article-section-card",children:[p.jsxs("h2",{className:"section-card-title",children:[p.jsx(FS,{size:18}),p.jsx("span",{children:"世界树脉络 · 词条关联"})]}),p.jsxs("div",{className:"connections-grid",children:[p.jsxs("div",{children:[p.jsxs("h3",{className:"connections-sub",children:[p.jsx(tw,{size:14})," 本词条提及（",v.length,"）"]}),v.length===0?p.jsx("p",{className:"connections-empty",children:"暂无内部引用"}):p.jsx("div",{className:"connection-chips",children:v.map(_=>{const S=be[_.category];return p.jsxs("button",{className:"connection-chip",onClick:()=>o(_.id),children:[p.jsx("span",{className:"chip-dot",style:{background:S.accent}}),p.jsx("span",{children:_.title})]},_.id)})})]}),p.jsxs("div",{children:[p.jsxs("h3",{className:"connections-sub",children:[p.jsx(US,{size:14})," 反向引用 · 提及此词条（",k.length,"）"]}),k.length===0?p.jsx("p",{className:"connections-empty",children:"暂无其他词条引用"}):p.jsx("div",{className:"connection-chips",children:k.map(_=>{const S=be[_.category];return p.jsxs("button",{className:"connection-chip",onClick:()=>o(_.id),children:[p.jsx("span",{className:"chip-dot",style:{background:S.accent}}),p.jsx("span",{children:_.title})]},_.id)})})]})]})]}),c.references&&c.references.length>0&&p.jsxs("section",{className:"article-section-card",children:[p.jsxs("h2",{className:"section-card-title",children:[p.jsx(YS,{size:18}),p.jsx("span",{children:"考据来源与延伸阅读"})]}),p.jsx("ul",{className:"ref-list",children:c.references.map((_,S)=>p.jsx("li",{children:p.jsxs("a",{href:_.url,target:"_blank",rel:"noopener noreferrer",className:"ref-link",children:[p.jsx("span",{children:_.label}),p.jsx(eh,{size:13})]})},S))})]})]}),p.jsxs("div",{className:"article-rail",children:[p.jsx(ey,{entry:c,onWikiLinkClick:o,onWikiLinkHover:f}),p.jsx(Ow,{headings:c.headings})]})]})},jw=({category:c,entries:a,onSelectCategory:i,onSelectEntry:r})=>{const[o,f]=gn.useState("all"),[h,d]=gn.useState(""),y=gn.useMemo(()=>a.filter(v=>{var k,_;if(c!=="all"&&v.category!==c||o!=="all"&&v.region!==o)return!1;if(h.trim()){const S=h.trim().toLowerCase();if(!(v.title.toLowerCase().includes(S)||v.summary.toLowerCase().includes(S)||((k=v.aliases)==null?void 0:k.some(x=>x.toLowerCase().includes(S)))||((_=v.tags)==null?void 0:_.some(x=>x.toLowerCase().includes(S)))))return!1}return!0}),[a,c,o,h]),g=c==="all"?null:be[c];return p.jsxs("div",{className:"page-container",children:[p.jsxs("header",{className:"page-header",children:[p.jsx("h1",{className:"page-title",children:g?g.label:"全部词条索引"}),p.jsx("p",{className:"page-desc",children:g?g.description:"浏览世界树档案库收录的所有原神剧情向词条，可按分类与提瓦特区域自由筛选。"})]}),p.jsxs("div",{className:"filter-panel",children:[p.jsx("div",{className:"filter-row",children:p.jsxs("div",{className:"filter-pills",children:[p.jsxs("button",{className:`filter-pill ${c==="all"?"active":""}`,onClick:()=>i("all"),children:["全部 (",a.length,")"]}),ys.map(v=>p.jsx("button",{className:`filter-pill ${c===v.id?"active":""}`,onClick:()=>i(v.id),children:v.label},v.id))]})}),p.jsxs("div",{className:"filter-row filter-row-secondary",children:[p.jsxs("div",{className:"filter-region-wrap",children:[p.jsx(ZS,{size:14}),p.jsx("span",{children:"区域筛选："}),p.jsxs("select",{className:"region-select",value:o,onChange:v=>f(v.target.value),children:[p.jsx("option",{value:"all",children:"全部区域"}),Tf.map(v=>p.jsx("option",{value:v,children:v},v))]})]}),p.jsx("input",{type:"text",className:"inline-filter-input",placeholder:"在当前列表中筛选（姓名/别名/标签）…",value:h,onChange:v=>d(v.target.value)})]}),p.jsxs("div",{className:"filter-pills",children:[p.jsx("button",{className:`filter-pill ${o==="all"?"active":""}`,onClick:()=>f("all"),children:"全部区域"}),Tf.map(v=>p.jsx("button",{className:`filter-pill ${o===v?"active":""}`,onClick:()=>f(v),children:v},v))]}),p.jsxs("div",{style:{fontSize:"12.5px",color:"var(--text-muted)"},children:["当前筛选共匹配 ",p.jsx("strong",{children:y.length})," 篇词条"]})]}),y.length===0?p.jsx("div",{className:"empty-state",children:"当前筛选条件下暂无词条。"}):p.jsx("div",{className:"featured-grid",children:y.map(v=>{const k=be[v.category];return p.jsxs("button",{className:"entry-card",onClick:()=>r(v.id),children:[p.jsxs("div",{className:"entry-card-top",children:[p.jsx("span",{className:"mini-cat-pill",style:{color:k.accent,background:k.accentBg},children:k.label}),p.jsx("span",{className:"mini-region-pill",children:v.region})]}),p.jsx("h3",{className:"entry-card-title",children:v.title}),v.subtitle&&p.jsx("div",{className:"entry-card-sub",children:v.subtitle}),p.jsx("p",{className:"entry-card-summary",children:v.summary}),p.jsxs("div",{className:"entry-card-footer",children:[p.jsxs("span",{children:["引用 ",v.outgoingLinks.length," · 被引 ",v.backlinks.length]}),p.jsx(fs,{size:14})]})]},v.id)})})]})},ty=[{id:"primordial-era",era:"第一纪 · 龙蜥时代",periodLabel:"远古之前",title:"七大龙王统治原初提瓦特",summary:"在人类与天空岛出现之前，提瓦特由光界元素力主宰。七大元素龙王与龙族共主统治着大地与原始胎海，元素力以纯粹而狂暴的形式奔涌。",relatedEntries:["teyvat","primordial-sea","neuvillette","before-sun-and-moon","ochkanatlan-and-sacred-mountain","bona-and-kukulkan"],region:"提瓦特全域"},{id:"phanes-arrival",era:"第二纪 · 原初降临",periodLabel:"衔枝之年",title:"第一降临者「法涅斯」降临与天地重塑",summary:"原初之人「法涅斯」自世界之外降临，创造发光的四影（生、死、时、空四执政），与七大龙王鏖战四十年并夺取元素大权。随后开辟人界、分隔天地与蛋壳之外的虚空，并创造人类。",relatedEntries:["heavenly-principles","descenders","before-sun-and-moon","irminsul"],region:"提瓦特全域"},{id:"second-who-came",era:"第三纪 · 葬火之战",periodLabel:"葬火之年",title:"第二王座降临、古国沉沦与寒天之钉",summary:"外来的「第二王座」与原初之人爆发惨烈战争，天空与大地撕裂，白夜国（渊下宫）坠入深海。为镇压涌入提瓦特的禁忌知识与深渊污染，天空岛向层岩巨渊、雪山、鹤观等地投下寒天之钉。",relatedEntries:["enkanomiya","the-chasm","tsurumi-island","forbidden-knowledge"],region:"古国与秘境"},{id:"archon-war",era:"第四纪 · 魔神战争",periodLabel:"约 3700—2000 年前",title:"魔神混战与尘世七执政确立",summary:"天空岛以七个神座与神之心为引，引发席卷提瓦特的魔神战争。摩拉克斯平定璃月、巴巴托斯推翻烈风高塔、雷电双子守护稻妻、大慈树王与赤王及花神共治须弥。最终七神体系确立，未能胜出的魔神或陨落或遁入暗之外海。",relatedEntries:["the-seven","gnosis","zhongli","venti","raiden-ei","rukkhadevata","scylla-and-remus","ruu","och-kan"],region:"提瓦特全域"},{id:"cataclysm",era:"第五纪 · 坎瑞亚灾变",periodLabel:"约 500 年前",title:"无神之国覆灭、漆黑兽潮与众神陨落",summary:"坎瑞亚深渊研究失控，漆黑灾厄席卷七国。雷电真、大慈树王、初代水神厄歌莉娅相继陨落或付出终极代价；大慈树王以世界树为代偿留下纳西妲；坎瑞亚遗民身负不死或丘丘人诅咒；旅行者双子在逃离提瓦特时被天理的维系者阻拦。",relatedEntries:["khaenriah","dainsleif","rukkhadevata","raiden-ei","sacred-sakura-cleansing","capitano"],region:"坎瑞亚"},{id:"narzissenkreuz-era",era:"第五纪后期 · 枫丹秘史",periodLabel:"约 400 年前",title:"水仙十字院与「世界式」预言危机",summary:"在坎瑞亚灾变余波中成长起来的孤儿雷内、雅各布、阿兰与玛丽安分道扬镳。雷内推演出吞噬枫丹的末日「世界式」，创立水仙十字结社试图以融合意志对抗原始胎海之灾，最终铸就水仙十字圣剑与漫长的水仙童话。",relatedEntries:["rene","sword-of-narzissenkreuz","narzissenkreuz-questline","primordial-sea"],region:"枫丹"},{id:"traveler-awakens",era:"第六纪 · 现世篇章",periodLabel:"当前纪元",title:"第四降临者苏醒与七国巡礼",summary:"沉睡五百年的旅行者在蒙德海滩苏醒，与派蒙结伴踏上寻找血亲的旅途。从蒙德风魔龙事件、璃月送仙典仪、稻妻眼狩令、须弥删除大慈树王与世界树改写，到枫丹欺骗天理的「水神审判」与纳塔对抗深渊的决战，提瓦特的命运齿轮再次剧烈转动。",relatedEntries:["traveler","nahida","furina","masquerade-of-the-guilty","wanderer","fatui","mavuika","night-kingdom-and-ancient-names","nod-krai","columbina","varka","durin"],region:"提瓦特全域"}],qw=({byId:c,onSelectEntry:a})=>p.jsxs("div",{className:"page-container",children:[p.jsxs("header",{className:"page-header",children:[p.jsx("h1",{className:"page-title",children:"提瓦特编年史"}),p.jsx("p",{className:"page-desc",children:"从龙蜥统治的远古光界，到原初之人法涅斯降临、葬火之战、魔神战争、五百年前坎瑞亚灾变与现世七国巡礼。点击任意关联词条即可深入考据详情。"})]}),p.jsx("div",{className:"timeline-list",children:ty.map((i,r)=>p.jsxs("div",{className:"timeline-item",children:[p.jsxs("div",{className:"timeline-marker",children:[p.jsx("div",{className:"timeline-dot",children:r+1}),r<ty.length-1&&p.jsx("div",{className:"timeline-line"})]}),p.jsxs("div",{className:"timeline-card",children:[p.jsxs("div",{className:"timeline-meta",children:[p.jsx("span",{className:"timeline-era",children:i.era}),p.jsx("span",{className:"timeline-period",children:i.periodLabel}),i.region&&p.jsx("span",{className:"mini-region-pill",children:i.region})]}),p.jsx("h2",{className:"timeline-title",children:i.title}),p.jsx("p",{className:"timeline-summary",children:i.summary}),p.jsx("div",{className:"connection-chips",children:i.relatedEntries.map(o=>{const f=c.get(o);if(!f)return null;const h=be[f.category];return p.jsxs("button",{className:"connection-chip",onClick:()=>a(o),children:[p.jsx("span",{className:"chip-dot",style:{background:h.accent}}),p.jsx("span",{children:f.title})]},o)})})]})]},i.id))})]}),Bw=({nodes:c,edges:a,byId:i,onSelectEntry:r})=>{const[o,f]=gn.useState(null),[h,d]=gn.useState(null),[y,g]=gn.useState("all"),[v,k]=gn.useState("all"),[_,S]=gn.useState("hubs"),B=h||o,x=gn.useMemo(()=>{const U=[...c.filter(K=>{if(y!=="all"&&K.category!==y)return!1;if(v!=="all"){const J=i.get(K.id);if(!J||J.region!==v)return!1}return!0})].sort((K,J)=>J.degree-K.degree),en=U.length,an=_==="hubs"&&en>55?U.slice(0,52):U,pn=new Set(an.map(K=>K.id)),zn=a.filter(K=>pn.has(K.source)&&pn.has(K.target)),Hn=new Map,Ke=["concepts","characters","npcs","locations","items","quests"];if(y!=="all"){const K=an.length,J=K<=24?[{rx:160,ry:120,cap:8},{rx:320,ry:240,cap:K}]:[{rx:130,ry:95,cap:8},{rx:245,ry:180,cap:18},{rx:365,ry:260,cap:30},{rx:475,ry:332,cap:K}];let tn=0;for(const En of J){const hn=an.slice(tn,tn+En.cap);if(hn.length===0)break;hn.forEach((ce,te)=>{const re=te/hn.length*Math.PI*2-Math.PI/2;Hn.set(ce.id,{x:560+Math.cos(re)*En.rx,y:380+Math.sin(re)*En.ry})}),tn+=hn.length}}else{const K=Math.min(6,an.length),J=an.slice(0,K),tn=an.slice(K);J.forEach((ce,te)=>{const re=te/Math.max(J.length,1)*Math.PI*2-Math.PI/2;Hn.set(ce.id,{x:560+Math.cos(re)*115,y:380+Math.sin(re)*86})});const En=Math.max(tn.length,1);let hn=-Math.PI/2;for(const ce of Ke){const te=tn.filter(H=>H.category===ce);if(te.length===0)continue;const re=te.length/En*Math.PI*2,w=an.length>75?[{rx:205,ry:150},{rx:295,ry:215},{rx:385,ry:278},{rx:475,ry:335}]:[{rx:225,ry:168},{rx:338,ry:248},{rx:452,ry:324}];te.forEach((H,F)=>{const P=w[F%w.length],vn=(F+.5)/te.length,kn=hn+vn*re*.92+re*.04;Hn.set(H.id,{x:560+Math.cos(kn)*P.rx,y:380+Math.sin(kn)*P.ry})}),hn+=re}}return{width:1120,height:760,visibleNodes:an,visibleEdges:zn,posMap:Hn,totalMatched:en}},[c,a,i,y,v,_]),q=gn.useMemo(()=>{if(!B)return null;const R=new Set([B]);for(const Y of x.visibleEdges)Y.source===B&&R.add(Y.target),Y.target===B&&R.add(Y.source);return R},[B,x.visibleEdges]),D=o?i.get(o):null,I=x.visibleNodes.length>75;return p.jsxs("div",{className:"page-container",children:[p.jsxs("header",{className:"page-header",children:[p.jsx("h1",{className:"page-title",children:"世界树关联图谱"}),p.jsx("p",{className:"page-desc",children:"可视化呈现剧情词条之间的双链引用脉络。支持按分类、地区或核心枢纽筛选星图；悬停节点高亮直接关联，点击节点查看档案摘要并跳转。"})]}),p.jsxs("div",{className:"filter-panel",children:[p.jsxs("div",{className:"graph-toolbar",children:[p.jsxs("button",{className:`filter-pill ${y==="all"?"active":""}`,onClick:()=>g("all"),children:["全部分类 (",c.length,")"]}),ys.map(R=>p.jsxs("button",{className:`filter-pill ${y===R.id?"active":""}`,onClick:()=>g(R.id),children:[p.jsx("span",{className:"chip-dot",style:{background:R.accent}}),p.jsx("span",{children:R.label})]},R.id))]}),p.jsxs("div",{className:"filter-row-secondary",children:[p.jsxs("div",{className:"filter-region-wrap",children:[p.jsx("span",{children:"区域星图："}),p.jsxs("select",{className:"region-select",value:v,onChange:R=>k(R.target.value),children:[p.jsx("option",{value:"all",children:"全部区域"}),Tf.map(R=>p.jsx("option",{value:R,children:R},R))]})]}),x.totalMatched>55&&p.jsxs("div",{className:"filter-pills",children:[p.jsx("button",{className:`filter-pill ${_==="hubs"?"active":""}`,onClick:()=>S("hubs"),children:"核心枢纽（Top 52）"}),p.jsxs("button",{className:`filter-pill ${_==="all"?"active":""}`,onClick:()=>S("all"),children:["完整星图（",x.totalMatched,"）"]})]})]})]}),p.jsxs("div",{className:"graph-layout",children:[p.jsx("div",{className:"graph-canvas-wrap",children:p.jsxs("svg",{viewBox:`0 0 ${x.width} ${x.height}`,className:"graph-svg",onClick:()=>f(null),children:[p.jsx("ellipse",{cx:x.width/2,cy:x.height/2,rx:115,ry:86,className:"graph-ring"}),p.jsx("ellipse",{cx:x.width/2,cy:x.height/2,rx:225,ry:168,className:"graph-ring"}),p.jsx("ellipse",{cx:x.width/2,cy:x.height/2,rx:338,ry:248,className:"graph-ring"}),p.jsx("ellipse",{cx:x.width/2,cy:x.height/2,rx:460,ry:330,className:"graph-ring"}),x.visibleEdges.map((R,Y)=>{const Q=x.posMap.get(R.source),$=x.posMap.get(R.target);if(!Q||!$)return null;const G=B&&(R.source===B||R.target===B),U=B&&!G;return p.jsx("line",{x1:Q.x,y1:Q.y,x2:$.x,y2:$.y,className:`graph-edge ${G?"highlighted":""} ${U?"dimmed":""}`},Y)}),x.visibleNodes.map(R=>{const Y=x.posMap.get(R.id);if(!Y)return null;const Q=be[R.category],$=I?Math.min(5+R.degree*.35,13):Math.min(6.5+R.degree*.45,15),G=o===R.id,U=q?q.has(R.id):!1,en=q&&!U,an=!I||U||R.degree>=10||G;return p.jsxs("g",{transform:`translate(${Y.x}, ${Y.y})`,className:`graph-node ${en?"dimmed":""} ${G?"selected":""}`,onMouseEnter:()=>d(R.id),onMouseLeave:()=>d(null),onClick:pn=>{pn.stopPropagation(),f(R.id)},children:[p.jsx("circle",{r:$+4,fill:Q.accent,opacity:G?.3:.12}),p.jsx("circle",{r:$,fill:Q.accent,stroke:"var(--bg-surface)",strokeWidth:1.8}),an&&p.jsx("text",{y:$+13,textAnchor:"middle",className:"graph-label",children:R.title})]},R.id)})]})}),p.jsx("aside",{className:"graph-inspector",children:D?p.jsxs(p.Fragment,{children:[p.jsxs("div",{className:"entry-card-top",children:[p.jsx("span",{className:"mini-cat-pill",style:{color:be[D.category].accent,background:be[D.category].accentBg},children:be[D.category].label}),p.jsx("span",{className:"mini-region-pill",children:D.region})]}),p.jsx("h2",{className:"inspector-title",children:D.title}),D.subtitle&&p.jsx("div",{className:"inspector-sub",children:D.subtitle}),p.jsx("p",{className:"inspector-summary",children:D.summary}),p.jsxs("div",{className:"inspector-stats",children:[p.jsxs("span",{children:["主动引用：",D.outgoingLinks.length]}),p.jsxs("span",{children:["反向引用：",D.backlinks.length]})]}),p.jsxs("button",{className:"primary-btn",onClick:()=>r(D.id),children:[p.jsx("span",{children:"阅读完整词条"}),p.jsx(fs,{size:15})]})]}):p.jsxs("div",{className:"inspector-empty",children:[p.jsx("div",{className:"inspector-empty-icon",children:"✦"}),p.jsx("h3",{children:"点击星图中的任意节点"}),p.jsxs("p",{children:["当前星图展示 ",x.visibleNodes.length," 个词条与"," ",x.visibleEdges.length," 条脉络连线。可按区域或分类切换查看细部关系网。"]})]})})]})]})},Rw=({entry:c,position:a})=>{if(!c||!a)return null;const i=be[c.category],r=Math.min(Math.max(a.x+12,16),window.innerWidth-340),o=Math.min(a.y+18,window.innerHeight-210);return p.jsxs("div",{className:"wiki-hover-card",style:{left:r,top:o},children:[p.jsxs("div",{className:"hover-card-meta",children:[p.jsx("span",{className:"mini-cat-pill",style:{color:i.accent,background:i.accentBg},children:i.label}),p.jsx("span",{className:"mini-region-pill",children:c.region})]}),p.jsx("div",{className:"hover-card-title",children:c.title}),c.subtitle&&p.jsx("div",{className:"hover-card-subtitle",children:c.subtitle}),p.jsx("p",{className:"hover-card-summary",children:c.summary})]})};function ly(){const c=window.location.hash.replace(/^#/,"");if(!c||c==="/"||c==="")return{view:"home"};const a=c.match(/^\/entry\/(.+)$/);if(a)return{view:"entry",id:decodeURIComponent(a[1])};const i=c.match(/^\/category\/(.+)$/);return i?{view:"category",category:i[1]}:c==="/timeline"?{view:"timeline"}:c==="/graph"?{view:"graph"}:{view:"home"}}function Mw(c){switch(c.view){case"home":return"#/";case"entry":return`#/entry/${encodeURIComponent(c.id)}`;case"category":return`#/category/${c.category}`;case"timeline":return"#/timeline";case"graph":return"#/graph"}}function Lw(){const c=gn.useMemo(()=>nh(),[]),[a,i]=gn.useState(()=>ly()),[r,o]=gn.useState(()=>localStorage.getItem("genshin-wiki-theme")==="dark"?"dark":"light"),[f,h]=gn.useState(()=>{try{const R=localStorage.getItem("genshin-wiki-bookmarks");return R?JSON.parse(R):[]}catch{return[]}}),[d,y]=gn.useState(!1),[g,v]=gn.useState(!1),[k,_]=gn.useState({id:null,pos:null});gn.useEffect(()=>{document.documentElement.setAttribute("data-theme",r),localStorage.setItem("genshin-wiki-theme",r)},[r]),gn.useEffect(()=>{localStorage.setItem("genshin-wiki-bookmarks",JSON.stringify(f))},[f]),gn.useEffect(()=>{const R=()=>{i(ly()),_({id:null,pos:null})};return window.addEventListener("hashchange",R),()=>window.removeEventListener("hashchange",R)},[]),gn.useEffect(()=>{window.scrollTo({top:0,behavior:"auto"})},[a]),gn.useEffect(()=>{const R=Y=>{(Y.metaKey||Y.ctrlKey)&&Y.key.toLowerCase()==="k"&&(Y.preventDefault(),y(Q=>!Q))};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[]);const S=gn.useCallback(R=>{const Y=Mw(R);window.location.hash!==Y?window.location.hash=Y:(i(R),window.scrollTo({top:0,behavior:"smooth"})),_({id:null,pos:null})},[]),B=gn.useCallback(R=>{h(Y=>Y.includes(R)?Y.filter(Q=>Q!==R):[R,...Y])},[]),x=gn.useCallback(()=>{if(c.entries.length===0)return;const R=c.entries[Math.floor(Math.random()*c.entries.length)];S({view:"entry",id:R.id})},[c.entries,S]),q=gn.useCallback((R,Y)=>{if(!R||!Y){_({id:null,pos:null});return}_({id:R,pos:{x:Y.clientX,y:Y.clientY}})},[]),D=a.view==="entry"?c.byId.get(a.id):void 0,I=k.id&&c.byId.get(k.id)||null;return p.jsxs("div",{className:"wiki-shell",children:[p.jsx(xw,{route:a,entries:c.entries,bookmarks:f,byId:c.byId,onNavigate:S,mobileOpen:g,onCloseMobile:()=>v(!1)}),p.jsxs("div",{className:"wiki-main-column",children:[p.jsx(Aw,{route:a,currentEntry:D,theme:r,onToggleTheme:()=>o(R=>R==="light"?"dark":"light"),onOpenSearch:()=>y(!0),onOpenMobileMenu:()=>v(!0),onRandomEntry:x,onNavigate:S}),p.jsxs("main",{className:"wiki-content",children:[a.view==="home"&&p.jsx(zw,{entries:c.entries,edgeCount:c.graph.edges.length,onNavigate:S,onOpenSearch:()=>y(!0)}),a.view==="category"&&p.jsx(jw,{category:a.category,entries:c.entries,onSelectCategory:R=>S({view:"category",category:R}),onSelectEntry:R=>S({view:"entry",id:R})}),a.view==="timeline"&&p.jsx(qw,{byId:c.byId,onSelectEntry:R=>S({view:"entry",id:R})}),a.view==="graph"&&p.jsx(Bw,{nodes:c.graph.nodes,edges:c.graph.edges,byId:c.byId,onSelectEntry:R=>S({view:"entry",id:R})}),a.view==="entry"&&(D?p.jsx(Cw,{entry:D,byId:c.byId,isBookmarked:f.includes(D.id),onToggleBookmark:B,onNavigateEntry:R=>S({view:"entry",id:R}),onWikiLinkHover:q}):p.jsx("div",{className:"page-container",children:p.jsxs("div",{className:"empty-state",children:[p.jsx("h2",{children:"未找到该词条档案"}),p.jsxs("p",{children:["世界树中尚未记录编号为「",a.id,"」的词条。"]}),p.jsx("button",{className:"primary-btn",onClick:()=>S({view:"home"}),children:"返回档案库首页"})]})}))]})]}),p.jsx(Tw,{open:d,entries:c.entries,onClose:()=>y(!1),onSelectEntry:R=>S({view:"entry",id:R})}),p.jsx(Rw,{entry:I,position:k.pos})]})}yv.createRoot(document.getElementById("root")).render(p.jsx(Ht.StrictMode,{children:p.jsx(Lw,{})}));
