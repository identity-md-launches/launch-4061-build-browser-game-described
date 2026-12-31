(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Zv={exports:{}},Fu={},Jv={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pl=Symbol.for("react.element"),M1=Symbol.for("react.portal"),S1=Symbol.for("react.fragment"),w1=Symbol.for("react.strict_mode"),E1=Symbol.for("react.profiler"),T1=Symbol.for("react.provider"),b1=Symbol.for("react.context"),A1=Symbol.for("react.forward_ref"),R1=Symbol.for("react.suspense"),C1=Symbol.for("react.memo"),P1=Symbol.for("react.lazy"),Qm=Symbol.iterator;function L1(n){return n===null||typeof n!="object"?null:(n=Qm&&n[Qm]||n["@@iterator"],typeof n=="function"?n:null)}var Qv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},jv=Object.assign,ey={};function Vo(n,e,t){this.props=n,this.context=e,this.refs=ey,this.updater=t||Qv}Vo.prototype.isReactComponent={};Vo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Vo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function ty(){}ty.prototype=Vo.prototype;function Sp(n,e,t){this.props=n,this.context=e,this.refs=ey,this.updater=t||Qv}var wp=Sp.prototype=new ty;wp.constructor=Sp;jv(wp,Vo.prototype);wp.isPureReactComponent=!0;var jm=Array.isArray,ny=Object.prototype.hasOwnProperty,Ep={current:null},iy={key:!0,ref:!0,__self:!0,__source:!0};function ry(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)ny.call(e,i)&&!iy.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var c=Array(a),l=0;l<a;l++)c[l]=arguments[l+2];r.children=c}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:pl,type:n,key:s,ref:o,props:r,_owner:Ep.current}}function I1(n,e){return{$$typeof:pl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Tp(n){return typeof n=="object"&&n!==null&&n.$$typeof===pl}function N1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var e0=/\/+/g;function sh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?N1(""+n.key):e.toString(36)}function Pc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case pl:case M1:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+sh(o,0):i,jm(r)?(t="",n!=null&&(t=n.replace(e0,"$&/")+"/"),Pc(r,e,t,"",function(l){return l})):r!=null&&(Tp(r)&&(r=I1(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(e0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",jm(n))for(var a=0;a<n.length;a++){s=n[a];var c=i+sh(s,a);o+=Pc(s,e,t,c,r)}else if(c=L1(n),typeof c=="function")for(n=c.call(n),a=0;!(s=n.next()).done;)s=s.value,c=i+sh(s,a++),o+=Pc(s,e,t,c,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Al(n,e,t){if(n==null)return n;var i=[],r=0;return Pc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function D1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Gn={current:null},Lc={transition:null},U1={ReactCurrentDispatcher:Gn,ReactCurrentBatchConfig:Lc,ReactCurrentOwner:Ep};function sy(){throw Error("act(...) is not supported in production builds of React.")}pt.Children={map:Al,forEach:function(n,e,t){Al(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Al(n,function(){e++}),e},toArray:function(n){return Al(n,function(e){return e})||[]},only:function(n){if(!Tp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};pt.Component=Vo;pt.Fragment=S1;pt.Profiler=E1;pt.PureComponent=Sp;pt.StrictMode=w1;pt.Suspense=R1;pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U1;pt.act=sy;pt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=jv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Ep.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(c in e)ny.call(e,c)&&!iy.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=t;else if(1<c){a=Array(c);for(var l=0;l<c;l++)a[l]=arguments[l+2];i.children=a}return{$$typeof:pl,type:n.type,key:r,ref:s,props:i,_owner:o}};pt.createContext=function(n){return n={$$typeof:b1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:T1,_context:n},n.Consumer=n};pt.createElement=ry;pt.createFactory=function(n){var e=ry.bind(null,n);return e.type=n,e};pt.createRef=function(){return{current:null}};pt.forwardRef=function(n){return{$$typeof:A1,render:n}};pt.isValidElement=Tp;pt.lazy=function(n){return{$$typeof:P1,_payload:{_status:-1,_result:n},_init:D1}};pt.memo=function(n,e){return{$$typeof:C1,type:n,compare:e===void 0?null:e}};pt.startTransition=function(n){var e=Lc.transition;Lc.transition={};try{n()}finally{Lc.transition=e}};pt.unstable_act=sy;pt.useCallback=function(n,e){return Gn.current.useCallback(n,e)};pt.useContext=function(n){return Gn.current.useContext(n)};pt.useDebugValue=function(){};pt.useDeferredValue=function(n){return Gn.current.useDeferredValue(n)};pt.useEffect=function(n,e){return Gn.current.useEffect(n,e)};pt.useId=function(){return Gn.current.useId()};pt.useImperativeHandle=function(n,e,t){return Gn.current.useImperativeHandle(n,e,t)};pt.useInsertionEffect=function(n,e){return Gn.current.useInsertionEffect(n,e)};pt.useLayoutEffect=function(n,e){return Gn.current.useLayoutEffect(n,e)};pt.useMemo=function(n,e){return Gn.current.useMemo(n,e)};pt.useReducer=function(n,e,t){return Gn.current.useReducer(n,e,t)};pt.useRef=function(n){return Gn.current.useRef(n)};pt.useState=function(n){return Gn.current.useState(n)};pt.useSyncExternalStore=function(n,e,t){return Gn.current.useSyncExternalStore(n,e,t)};pt.useTransition=function(){return Gn.current.useTransition()};pt.version="18.3.1";Jv.exports=pt;var Ta=Jv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F1=Ta,O1=Symbol.for("react.element"),z1=Symbol.for("react.fragment"),k1=Object.prototype.hasOwnProperty,B1=F1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,H1={key:!0,ref:!0,__self:!0,__source:!0};function oy(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)k1.call(e,i)&&!H1.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:O1,type:n,key:s,ref:o,props:r,_owner:B1.current}}Fu.Fragment=z1;Fu.jsx=oy;Fu.jsxs=oy;Zv.exports=Fu;var ay=Zv.exports;const Ic={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},G1="arcade-sdk",V1="arcade-host",ly=2,Rf=/^[a-z][a-z0-9-]{1,23}$/,cy=4096;let Nc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Ic,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},t0=!1,Cf=new Set,Pf="",Lf=null,ba=!1,If=null,ma=!1,Dc="",ga=null;function hs(n){window.parent!==window&&window.parent.postMessage({ns:G1,v:ly,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==V1||e.v!==ly||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Cf=new Set(e.owned.filter(t=>typeof t=="string"&&Rf.test(t))),typeof e.saved=="string"&&e.saved.length<=cy&&(Pf=e.saved),ma=e.store===!0,Dc=typeof e.coin=="string"&&Rf.test(e.coin)?e.coin:"",ga==null||ga(),ga=null):e.type==="continue"&&ba&&Lf?(ba=!1,Lf()):e.type==="pause"&&If&&If())});function W1(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ga=()=>{window.clearTimeout(t),e()},hs({type:"hello"})})}const xn={ready(){t0||(t0=!0,hs({type:"ready"}))},gameplayStart(){ba=!1,hs({type:"gameplayStart"})},gameOver(n,e){ba=!e,hs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Nc=n},owns(n){return Cf.has(n)},setOwnedForPreview(n){Cf=new Set(n.filter(e=>Rf.test(e)))},onContinue(n){Lf=n},onPause(n){If=n},hasStore(){return ma},hasContinue(){return ma&&Dc!==""},openStore(){ma&&hs({type:"store"})},offerContinue(){ma&&Dc&&ba&&hs({type:"store",item:Dc})},loadSaved(){return Pf},save(n){n.length>cy||(Pf=n,hs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Nc,stats:{...Nc.stats},camera:[...Nc.camera]}),writable:!1,configurable:!1});var uy={exports:{}},li={},hy={exports:{}},fy={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(k,L){var P=k.length;k.push(L);e:for(;0<P;){var $=P-1>>>1,K=k[$];if(0<r(K,L))k[$]=L,k[P]=K,P=$;else break e}}function t(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var L=k[0],P=k.pop();if(P!==L){k[0]=P;e:for(var $=0,K=k.length,xe=K>>>1;$<xe;){var j=2*($+1)-1,me=k[j],Ee=j+1,Ae=k[Ee];if(0>r(me,P))Ee<K&&0>r(Ae,me)?(k[$]=Ae,k[Ee]=P,$=Ee):(k[$]=me,k[j]=P,$=j);else if(Ee<K&&0>r(Ae,P))k[$]=Ae,k[Ee]=P,$=Ee;else break e}}return L}function r(k,L){var P=k.sortIndex-L.sortIndex;return P!==0?P:k.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var c=[],l=[],u=1,d=null,h=3,p=!1,g=!1,x=!1,m=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(k){for(var L=t(l);L!==null;){if(L.callback===null)i(l);else if(L.startTime<=k)i(l),L.sortIndex=L.expirationTime,e(c,L);else break;L=t(l)}}function _(k){if(x=!1,M(k),!g)if(t(c)!==null)g=!0,W(w);else{var L=t(l);L!==null&&D(_,L.startTime-k)}}function w(k,L){g=!1,x&&(x=!1,f(S),S=-1),p=!0;var P=h;try{for(M(L),d=t(c);d!==null&&(!(d.expirationTime>L)||k&&!N());){var $=d.callback;if(typeof $=="function"){d.callback=null,h=d.priorityLevel;var K=$(d.expirationTime<=L);L=n.unstable_now(),typeof K=="function"?d.callback=K:d===t(c)&&i(c),M(L)}else i(c);d=t(c)}if(d!==null)var xe=!0;else{var j=t(l);j!==null&&D(_,j.startTime-L),xe=!1}return xe}finally{d=null,h=P,p=!1}}var E=!1,y=null,S=-1,R=5,A=-1;function N(){return!(n.unstable_now()-A<R)}function G(){if(y!==null){var k=n.unstable_now();A=k;var L=!0;try{L=y(!0,k)}finally{L?X():(E=!1,y=null)}}else E=!1}var X;if(typeof v=="function")X=function(){v(G)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,q=O.port2;O.port1.onmessage=G,X=function(){q.postMessage(null)}}else X=function(){m(G,0)};function W(k){y=k,E||(E=!0,X())}function D(k,L){S=m(function(){k(n.unstable_now())},L)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(k){k.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,W(w))},n.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<k?Math.floor(1e3/k):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(c)},n.unstable_next=function(k){switch(h){case 1:case 2:case 3:var L=3;break;default:L=h}var P=h;h=L;try{return k()}finally{h=P}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(k,L){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var P=h;h=k;try{return L()}finally{h=P}},n.unstable_scheduleCallback=function(k,L,P){var $=n.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?$+P:$):P=$,k){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=P+K,k={id:u++,callback:L,priorityLevel:k,startTime:P,expirationTime:K,sortIndex:-1},P>$?(k.sortIndex=P,e(l,k),t(c)===null&&k===t(l)&&(x?(f(S),S=-1):x=!0,D(_,P-$))):(k.sortIndex=K,e(c,k),g||p||(g=!0,W(w))),k},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(k){var L=h;return function(){var P=h;h=L;try{return k.apply(this,arguments)}finally{h=P}}}})(fy);hy.exports=fy;var X1=hy.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q1=Ta,ai=X1;function De(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var dy=new Set,ka={};function Is(n,e){Co(n,e),Co(n+"Capture",e)}function Co(n,e){for(ka[n]=e,n=0;n<e.length;n++)dy.add(e[n])}var gr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Nf=Object.prototype.hasOwnProperty,Y1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,n0={},i0={};function $1(n){return Nf.call(i0,n)?!0:Nf.call(n0,n)?!1:Y1.test(n)?i0[n]=!0:(n0[n]=!0,!1)}function K1(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Z1(n,e,t,i){if(e===null||typeof e>"u"||K1(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Vn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var vn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){vn[n]=new Vn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];vn[e]=new Vn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){vn[n]=new Vn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){vn[n]=new Vn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){vn[n]=new Vn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){vn[n]=new Vn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){vn[n]=new Vn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){vn[n]=new Vn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){vn[n]=new Vn(n,5,!1,n.toLowerCase(),null,!1,!1)});var bp=/[\-:]([a-z])/g;function Ap(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(bp,Ap);vn[e]=new Vn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(bp,Ap);vn[e]=new Vn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(bp,Ap);vn[e]=new Vn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){vn[n]=new Vn(n,1,!1,n.toLowerCase(),null,!1,!1)});vn.xlinkHref=new Vn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){vn[n]=new Vn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Rp(n,e,t,i){var r=vn.hasOwnProperty(e)?vn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Z1(e,t,r,i)&&(t=null),i||r===null?$1(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Mr=q1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Rl=Symbol.for("react.element"),oo=Symbol.for("react.portal"),ao=Symbol.for("react.fragment"),Cp=Symbol.for("react.strict_mode"),Df=Symbol.for("react.profiler"),py=Symbol.for("react.provider"),my=Symbol.for("react.context"),Pp=Symbol.for("react.forward_ref"),Uf=Symbol.for("react.suspense"),Ff=Symbol.for("react.suspense_list"),Lp=Symbol.for("react.memo"),Pr=Symbol.for("react.lazy"),gy=Symbol.for("react.offscreen"),r0=Symbol.iterator;function $o(n){return n===null||typeof n!="object"?null:(n=r0&&n[r0]||n["@@iterator"],typeof n=="function"?n:null)}var Ht=Object.assign,oh;function va(n){if(oh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);oh=e&&e[1]||""}return`
`+oh+n}var ah=!1;function lh(n,e){if(!n||ah)return"";ah=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(n,[],e)}else{try{e.call()}catch(l){i=l}n.call(e.prototype)}else{try{throw Error()}catch(l){i=l}n()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var r=l.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var c=`
`+r[o].replace(" at new "," at ");return n.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",n.displayName)),c}while(1<=o&&0<=a);break}}}finally{ah=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?va(n):""}function J1(n){switch(n.tag){case 5:return va(n.type);case 16:return va("Lazy");case 13:return va("Suspense");case 19:return va("SuspenseList");case 0:case 2:case 15:return n=lh(n.type,!1),n;case 11:return n=lh(n.type.render,!1),n;case 1:return n=lh(n.type,!0),n;default:return""}}function Of(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ao:return"Fragment";case oo:return"Portal";case Df:return"Profiler";case Cp:return"StrictMode";case Uf:return"Suspense";case Ff:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case my:return(n.displayName||"Context")+".Consumer";case py:return(n._context.displayName||"Context")+".Provider";case Pp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Lp:return e=n.displayName||null,e!==null?e:Of(n.type)||"Memo";case Pr:e=n._payload,n=n._init;try{return Of(n(e))}catch{}}return null}function Q1(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Of(e);case 8:return e===Cp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Kr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function vy(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function j1(n){var e=vy(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Cl(n){n._valueTracker||(n._valueTracker=j1(n))}function yy(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=vy(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function eu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function zf(n,e){var t=e.checked;return Ht({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function s0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Kr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function xy(n,e){e=e.checked,e!=null&&Rp(n,"checked",e,!1)}function kf(n,e){xy(n,e);var t=Kr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Bf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Bf(n,e.type,Kr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function o0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Bf(n,e,t){(e!=="number"||eu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ya=Array.isArray;function Mo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Kr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Hf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(De(91));return Ht({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function a0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(De(92));if(ya(t)){if(1<t.length)throw Error(De(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Kr(t)}}function _y(n,e){var t=Kr(e.value),i=Kr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function l0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function My(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Gf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?My(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pl,Sy=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Pl=Pl||document.createElement("div"),Pl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Pl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ba(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Aa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},eM=["Webkit","ms","Moz","O"];Object.keys(Aa).forEach(function(n){eM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Aa[e]=Aa[n]})});function wy(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Aa.hasOwnProperty(n)&&Aa[n]?(""+e).trim():e+"px"}function Ey(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=wy(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var tM=Ht({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Vf(n,e){if(e){if(tM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(De(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(De(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(De(61))}if(e.style!=null&&typeof e.style!="object")throw Error(De(62))}}function Wf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xf=null;function Ip(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var qf=null,So=null,wo=null;function c0(n){if(n=vl(n)){if(typeof qf!="function")throw Error(De(280));var e=n.stateNode;e&&(e=Hu(e),qf(n.stateNode,n.type,e))}}function Ty(n){So?wo?wo.push(n):wo=[n]:So=n}function by(){if(So){var n=So,e=wo;if(wo=So=null,c0(n),e)for(n=0;n<e.length;n++)c0(e[n])}}function Ay(n,e){return n(e)}function Ry(){}var ch=!1;function Cy(n,e,t){if(ch)return n(e,t);ch=!0;try{return Ay(n,e,t)}finally{ch=!1,(So!==null||wo!==null)&&(Ry(),by())}}function Ha(n,e){var t=n.stateNode;if(t===null)return null;var i=Hu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(De(231,e,typeof t));return t}var Yf=!1;if(gr)try{var Ko={};Object.defineProperty(Ko,"passive",{get:function(){Yf=!0}}),window.addEventListener("test",Ko,Ko),window.removeEventListener("test",Ko,Ko)}catch{Yf=!1}function nM(n,e,t,i,r,s,o,a,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(t,l)}catch(u){this.onError(u)}}var Ra=!1,tu=null,nu=!1,$f=null,iM={onError:function(n){Ra=!0,tu=n}};function rM(n,e,t,i,r,s,o,a,c){Ra=!1,tu=null,nM.apply(iM,arguments)}function sM(n,e,t,i,r,s,o,a,c){if(rM.apply(this,arguments),Ra){if(Ra){var l=tu;Ra=!1,tu=null}else throw Error(De(198));nu||(nu=!0,$f=l)}}function Ns(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Py(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function u0(n){if(Ns(n)!==n)throw Error(De(188))}function oM(n){var e=n.alternate;if(!e){if(e=Ns(n),e===null)throw Error(De(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return u0(r),n;if(s===i)return u0(r),e;s=s.sibling}throw Error(De(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(De(189))}}if(t.alternate!==i)throw Error(De(190))}if(t.tag!==3)throw Error(De(188));return t.stateNode.current===t?n:e}function Ly(n){return n=oM(n),n!==null?Iy(n):null}function Iy(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Iy(n);if(e!==null)return e;n=n.sibling}return null}var Ny=ai.unstable_scheduleCallback,h0=ai.unstable_cancelCallback,aM=ai.unstable_shouldYield,lM=ai.unstable_requestPaint,Xt=ai.unstable_now,cM=ai.unstable_getCurrentPriorityLevel,Np=ai.unstable_ImmediatePriority,Dy=ai.unstable_UserBlockingPriority,iu=ai.unstable_NormalPriority,uM=ai.unstable_LowPriority,Uy=ai.unstable_IdlePriority,Ou=null,Zi=null;function hM(n){if(Zi&&typeof Zi.onCommitFiberRoot=="function")try{Zi.onCommitFiberRoot(Ou,n,void 0,(n.current.flags&128)===128)}catch{}}var Di=Math.clz32?Math.clz32:pM,fM=Math.log,dM=Math.LN2;function pM(n){return n>>>=0,n===0?32:31-(fM(n)/dM|0)|0}var Ll=64,Il=4194304;function xa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ru(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=xa(a):(s&=o,s!==0&&(i=xa(s)))}else o=t&~r,o!==0?i=xa(o):s!==0&&(i=xa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Di(e),r=1<<t,i|=n[t],e&=~r;return i}function mM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Di(s),a=1<<o,c=r[o];c===-1?(!(a&t)||a&i)&&(r[o]=mM(a,e)):c<=e&&(n.expiredLanes|=a),s&=~a}}function Kf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Fy(){var n=Ll;return Ll<<=1,!(Ll&4194240)&&(Ll=64),n}function uh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ml(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Di(e),n[e]=t}function vM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Di(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Dp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Di(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Tt=0;function Oy(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var zy,Up,ky,By,Hy,Zf=!1,Nl=[],Br=null,Hr=null,Gr=null,Ga=new Map,Va=new Map,Nr=[],yM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function f0(n,e){switch(n){case"focusin":case"focusout":Br=null;break;case"dragenter":case"dragleave":Hr=null;break;case"mouseover":case"mouseout":Gr=null;break;case"pointerover":case"pointerout":Ga.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Va.delete(e.pointerId)}}function Zo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=vl(e),e!==null&&Up(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function xM(n,e,t,i,r){switch(e){case"focusin":return Br=Zo(Br,n,e,t,i,r),!0;case"dragenter":return Hr=Zo(Hr,n,e,t,i,r),!0;case"mouseover":return Gr=Zo(Gr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ga.set(s,Zo(Ga.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Va.set(s,Zo(Va.get(s)||null,n,e,t,i,r)),!0}return!1}function Gy(n){var e=gs(n.target);if(e!==null){var t=Ns(e);if(t!==null){if(e=t.tag,e===13){if(e=Py(t),e!==null){n.blockedOn=e,Hy(n.priority,function(){ky(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Uc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Jf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Xf=i,t.target.dispatchEvent(i),Xf=null}else return e=vl(t),e!==null&&Up(e),n.blockedOn=t,!1;e.shift()}return!0}function d0(n,e,t){Uc(n)&&t.delete(e)}function _M(){Zf=!1,Br!==null&&Uc(Br)&&(Br=null),Hr!==null&&Uc(Hr)&&(Hr=null),Gr!==null&&Uc(Gr)&&(Gr=null),Ga.forEach(d0),Va.forEach(d0)}function Jo(n,e){n.blockedOn===e&&(n.blockedOn=null,Zf||(Zf=!0,ai.unstable_scheduleCallback(ai.unstable_NormalPriority,_M)))}function Wa(n){function e(r){return Jo(r,n)}if(0<Nl.length){Jo(Nl[0],n);for(var t=1;t<Nl.length;t++){var i=Nl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Br!==null&&Jo(Br,n),Hr!==null&&Jo(Hr,n),Gr!==null&&Jo(Gr,n),Ga.forEach(e),Va.forEach(e),t=0;t<Nr.length;t++)i=Nr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Nr.length&&(t=Nr[0],t.blockedOn===null);)Gy(t),t.blockedOn===null&&Nr.shift()}var Eo=Mr.ReactCurrentBatchConfig,su=!0;function MM(n,e,t,i){var r=Tt,s=Eo.transition;Eo.transition=null;try{Tt=1,Fp(n,e,t,i)}finally{Tt=r,Eo.transition=s}}function SM(n,e,t,i){var r=Tt,s=Eo.transition;Eo.transition=null;try{Tt=4,Fp(n,e,t,i)}finally{Tt=r,Eo.transition=s}}function Fp(n,e,t,i){if(su){var r=Jf(n,e,t,i);if(r===null)_h(n,e,i,ou,t),f0(n,i);else if(xM(r,n,e,t,i))i.stopPropagation();else if(f0(n,i),e&4&&-1<yM.indexOf(n)){for(;r!==null;){var s=vl(r);if(s!==null&&zy(s),s=Jf(n,e,t,i),s===null&&_h(n,e,i,ou,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else _h(n,e,i,null,t)}}var ou=null;function Jf(n,e,t,i){if(ou=null,n=Ip(i),n=gs(n),n!==null)if(e=Ns(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Py(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return ou=n,null}function Vy(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(cM()){case Np:return 1;case Dy:return 4;case iu:case uM:return 16;case Uy:return 536870912;default:return 16}default:return 16}}var Fr=null,Op=null,Fc=null;function Wy(){if(Fc)return Fc;var n,e=Op,t=e.length,i,r="value"in Fr?Fr.value:Fr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Fc=r.slice(n,1<i?1-i:void 0)}function Oc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Dl(){return!0}function p0(){return!1}function ci(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Dl:p0,this.isPropagationStopped=p0,this}return Ht(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Dl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Dl)},persist:function(){},isPersistent:Dl}),e}var Wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zp=ci(Wo),gl=Ht({},Wo,{view:0,detail:0}),wM=ci(gl),hh,fh,Qo,zu=Ht({},gl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Qo&&(Qo&&n.type==="mousemove"?(hh=n.screenX-Qo.screenX,fh=n.screenY-Qo.screenY):fh=hh=0,Qo=n),hh)},movementY:function(n){return"movementY"in n?n.movementY:fh}}),m0=ci(zu),EM=Ht({},zu,{dataTransfer:0}),TM=ci(EM),bM=Ht({},gl,{relatedTarget:0}),dh=ci(bM),AM=Ht({},Wo,{animationName:0,elapsedTime:0,pseudoElement:0}),RM=ci(AM),CM=Ht({},Wo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),PM=ci(CM),LM=Ht({},Wo,{data:0}),g0=ci(LM),IM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},DM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function UM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=DM[n])?!!e[n]:!1}function kp(){return UM}var FM=Ht({},gl,{key:function(n){if(n.key){var e=IM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Oc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?NM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kp,charCode:function(n){return n.type==="keypress"?Oc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Oc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),OM=ci(FM),zM=Ht({},zu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),v0=ci(zM),kM=Ht({},gl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kp}),BM=ci(kM),HM=Ht({},Wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),GM=ci(HM),VM=Ht({},zu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),WM=ci(VM),XM=[9,13,27,32],Bp=gr&&"CompositionEvent"in window,Ca=null;gr&&"documentMode"in document&&(Ca=document.documentMode);var qM=gr&&"TextEvent"in window&&!Ca,Xy=gr&&(!Bp||Ca&&8<Ca&&11>=Ca),y0=" ",x0=!1;function qy(n,e){switch(n){case"keyup":return XM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Yy(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var lo=!1;function YM(n,e){switch(n){case"compositionend":return Yy(e);case"keypress":return e.which!==32?null:(x0=!0,y0);case"textInput":return n=e.data,n===y0&&x0?null:n;default:return null}}function $M(n,e){if(lo)return n==="compositionend"||!Bp&&qy(n,e)?(n=Wy(),Fc=Op=Fr=null,lo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Xy&&e.locale!=="ko"?null:e.data;default:return null}}var KM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!KM[n.type]:e==="textarea"}function $y(n,e,t,i){Ty(i),e=au(e,"onChange"),0<e.length&&(t=new zp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Pa=null,Xa=null;function ZM(n){sx(n,0)}function ku(n){var e=ho(n);if(yy(e))return n}function JM(n,e){if(n==="change")return e}var Ky=!1;if(gr){var ph;if(gr){var mh="oninput"in document;if(!mh){var M0=document.createElement("div");M0.setAttribute("oninput","return;"),mh=typeof M0.oninput=="function"}ph=mh}else ph=!1;Ky=ph&&(!document.documentMode||9<document.documentMode)}function S0(){Pa&&(Pa.detachEvent("onpropertychange",Zy),Xa=Pa=null)}function Zy(n){if(n.propertyName==="value"&&ku(Xa)){var e=[];$y(e,Xa,n,Ip(n)),Cy(ZM,e)}}function QM(n,e,t){n==="focusin"?(S0(),Pa=e,Xa=t,Pa.attachEvent("onpropertychange",Zy)):n==="focusout"&&S0()}function jM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ku(Xa)}function eS(n,e){if(n==="click")return ku(e)}function tS(n,e){if(n==="input"||n==="change")return ku(e)}function nS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Oi=typeof Object.is=="function"?Object.is:nS;function qa(n,e){if(Oi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Nf.call(e,r)||!Oi(n[r],e[r]))return!1}return!0}function w0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function E0(n,e){var t=w0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=w0(t)}}function Jy(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Jy(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Qy(){for(var n=window,e=eu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=eu(n.document)}return e}function Hp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function iS(n){var e=Qy(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Jy(t.ownerDocument.documentElement,t)){if(i!==null&&Hp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=E0(t,s);var o=E0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var rS=gr&&"documentMode"in document&&11>=document.documentMode,co=null,Qf=null,La=null,jf=!1;function T0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;jf||co==null||co!==eu(i)||(i=co,"selectionStart"in i&&Hp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),La&&qa(La,i)||(La=i,i=au(Qf,"onSelect"),0<i.length&&(e=new zp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=co)))}function Ul(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var uo={animationend:Ul("Animation","AnimationEnd"),animationiteration:Ul("Animation","AnimationIteration"),animationstart:Ul("Animation","AnimationStart"),transitionend:Ul("Transition","TransitionEnd")},gh={},jy={};gr&&(jy=document.createElement("div").style,"AnimationEvent"in window||(delete uo.animationend.animation,delete uo.animationiteration.animation,delete uo.animationstart.animation),"TransitionEvent"in window||delete uo.transitionend.transition);function Bu(n){if(gh[n])return gh[n];if(!uo[n])return n;var e=uo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in jy)return gh[n]=e[t];return n}var ex=Bu("animationend"),tx=Bu("animationiteration"),nx=Bu("animationstart"),ix=Bu("transitionend"),rx=new Map,b0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jr(n,e){rx.set(n,e),Is(e,[n])}for(var vh=0;vh<b0.length;vh++){var yh=b0[vh],sS=yh.toLowerCase(),oS=yh[0].toUpperCase()+yh.slice(1);jr(sS,"on"+oS)}jr(ex,"onAnimationEnd");jr(tx,"onAnimationIteration");jr(nx,"onAnimationStart");jr("dblclick","onDoubleClick");jr("focusin","onFocus");jr("focusout","onBlur");jr(ix,"onTransitionEnd");Co("onMouseEnter",["mouseout","mouseover"]);Co("onMouseLeave",["mouseout","mouseover"]);Co("onPointerEnter",["pointerout","pointerover"]);Co("onPointerLeave",["pointerout","pointerover"]);Is("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Is("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Is("onBeforeInput",["compositionend","keypress","textInput","paste"]);Is("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Is("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Is("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aS=new Set("cancel close invalid load scroll toggle".split(" ").concat(_a));function A0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,sM(i,e,void 0,n),n.currentTarget=null}function sx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],c=a.instance,l=a.currentTarget;if(a=a.listener,c!==s&&r.isPropagationStopped())break e;A0(r,a,l),s=c}else for(o=0;o<i.length;o++){if(a=i[o],c=a.instance,l=a.currentTarget,a=a.listener,c!==s&&r.isPropagationStopped())break e;A0(r,a,l),s=c}}}if(nu)throw n=$f,nu=!1,$f=null,n}function Lt(n,e){var t=e[rd];t===void 0&&(t=e[rd]=new Set);var i=n+"__bubble";t.has(i)||(ox(e,n,2,!1),t.add(i))}function xh(n,e,t){var i=0;e&&(i|=4),ox(t,n,i,e)}var Fl="_reactListening"+Math.random().toString(36).slice(2);function Ya(n){if(!n[Fl]){n[Fl]=!0,dy.forEach(function(t){t!=="selectionchange"&&(aS.has(t)||xh(t,!1,n),xh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Fl]||(e[Fl]=!0,xh("selectionchange",!1,e))}}function ox(n,e,t,i){switch(Vy(e)){case 1:var r=MM;break;case 4:r=SM;break;default:r=Fp}t=r.bind(null,e,t,n),r=void 0,!Yf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function _h(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;o=o.return}for(;a!==null;){if(o=gs(a),o===null)return;if(c=o.tag,c===5||c===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Cy(function(){var l=s,u=Ip(t),d=[];e:{var h=rx.get(n);if(h!==void 0){var p=zp,g=n;switch(n){case"keypress":if(Oc(t)===0)break e;case"keydown":case"keyup":p=OM;break;case"focusin":g="focus",p=dh;break;case"focusout":g="blur",p=dh;break;case"beforeblur":case"afterblur":p=dh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=m0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=TM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=BM;break;case ex:case tx:case nx:p=RM;break;case ix:p=GM;break;case"scroll":p=wM;break;case"wheel":p=WM;break;case"copy":case"cut":case"paste":p=PM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=v0}var x=(e&4)!==0,m=!x&&n==="scroll",f=x?h!==null?h+"Capture":null:h;x=[];for(var v=l,M;v!==null;){M=v;var _=M.stateNode;if(M.tag===5&&_!==null&&(M=_,f!==null&&(_=Ha(v,f),_!=null&&x.push($a(v,_,M)))),m)break;v=v.return}0<x.length&&(h=new p(h,g,null,t,u),d.push({event:h,listeners:x}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==Xf&&(g=t.relatedTarget||t.fromElement)&&(gs(g)||g[vr]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=l,g=g?gs(g):null,g!==null&&(m=Ns(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=l),p!==g)){if(x=m0,_="onMouseLeave",f="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(x=v0,_="onPointerLeave",f="onPointerEnter",v="pointer"),m=p==null?h:ho(p),M=g==null?h:ho(g),h=new x(_,v+"leave",p,t,u),h.target=m,h.relatedTarget=M,_=null,gs(u)===l&&(x=new x(f,v+"enter",g,t,u),x.target=M,x.relatedTarget=m,_=x),m=_,p&&g)t:{for(x=p,f=g,v=0,M=x;M;M=ks(M))v++;for(M=0,_=f;_;_=ks(_))M++;for(;0<v-M;)x=ks(x),v--;for(;0<M-v;)f=ks(f),M--;for(;v--;){if(x===f||f!==null&&x===f.alternate)break t;x=ks(x),f=ks(f)}x=null}else x=null;p!==null&&R0(d,h,p,x,!1),g!==null&&m!==null&&R0(d,m,g,x,!0)}}e:{if(h=l?ho(l):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var w=JM;else if(_0(h))if(Ky)w=tS;else{w=jM;var E=QM}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=eS);if(w&&(w=w(n,l))){$y(d,w,t,u);break e}E&&E(n,h,l),n==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&Bf(h,"number",h.value)}switch(E=l?ho(l):window,n){case"focusin":(_0(E)||E.contentEditable==="true")&&(co=E,Qf=l,La=null);break;case"focusout":La=Qf=co=null;break;case"mousedown":jf=!0;break;case"contextmenu":case"mouseup":case"dragend":jf=!1,T0(d,t,u);break;case"selectionchange":if(rS)break;case"keydown":case"keyup":T0(d,t,u)}var y;if(Bp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else lo?qy(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Xy&&t.locale!=="ko"&&(lo||S!=="onCompositionStart"?S==="onCompositionEnd"&&lo&&(y=Wy()):(Fr=u,Op="value"in Fr?Fr.value:Fr.textContent,lo=!0)),E=au(l,S),0<E.length&&(S=new g0(S,n,null,t,u),d.push({event:S,listeners:E}),y?S.data=y:(y=Yy(t),y!==null&&(S.data=y)))),(y=qM?YM(n,t):$M(n,t))&&(l=au(l,"onBeforeInput"),0<l.length&&(u=new g0("onBeforeInput","beforeinput",null,t,u),d.push({event:u,listeners:l}),u.data=y))}sx(d,e)})}function $a(n,e,t){return{instance:n,listener:e,currentTarget:t}}function au(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ha(n,t),s!=null&&i.unshift($a(n,s,r)),s=Ha(n,e),s!=null&&i.push($a(n,s,r))),n=n.return}return i}function ks(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function R0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,c=a.alternate,l=a.stateNode;if(c!==null&&c===i)break;a.tag===5&&l!==null&&(a=l,r?(c=Ha(t,s),c!=null&&o.unshift($a(t,c,a))):r||(c=Ha(t,s),c!=null&&o.push($a(t,c,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var lS=/\r\n?/g,cS=/\u0000|\uFFFD/g;function C0(n){return(typeof n=="string"?n:""+n).replace(lS,`
`).replace(cS,"")}function Ol(n,e,t){if(e=C0(e),C0(n)!==e&&t)throw Error(De(425))}function lu(){}var ed=null,td=null;function nd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var id=typeof setTimeout=="function"?setTimeout:void 0,uS=typeof clearTimeout=="function"?clearTimeout:void 0,P0=typeof Promise=="function"?Promise:void 0,hS=typeof queueMicrotask=="function"?queueMicrotask:typeof P0<"u"?function(n){return P0.resolve(null).then(n).catch(fS)}:id;function fS(n){setTimeout(function(){throw n})}function Mh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Wa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Wa(e)}function Vr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function L0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Xo=Math.random().toString(36).slice(2),Xi="__reactFiber$"+Xo,Ka="__reactProps$"+Xo,vr="__reactContainer$"+Xo,rd="__reactEvents$"+Xo,dS="__reactListeners$"+Xo,pS="__reactHandles$"+Xo;function gs(n){var e=n[Xi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[vr]||t[Xi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=L0(n);n!==null;){if(t=n[Xi])return t;n=L0(n)}return e}n=t,t=n.parentNode}return null}function vl(n){return n=n[Xi]||n[vr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ho(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(De(33))}function Hu(n){return n[Ka]||null}var sd=[],fo=-1;function es(n){return{current:n}}function It(n){0>fo||(n.current=sd[fo],sd[fo]=null,fo--)}function Pt(n,e){fo++,sd[fo]=n.current,n.current=e}var Zr={},Pn=es(Zr),Kn=es(!1),Ss=Zr;function Po(n,e){var t=n.type.contextTypes;if(!t)return Zr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Zn(n){return n=n.childContextTypes,n!=null}function cu(){It(Kn),It(Pn)}function I0(n,e,t){if(Pn.current!==Zr)throw Error(De(168));Pt(Pn,e),Pt(Kn,t)}function ax(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(De(108,Q1(n)||"Unknown",r));return Ht({},t,i)}function uu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Zr,Ss=Pn.current,Pt(Pn,n),Pt(Kn,Kn.current),!0}function N0(n,e,t){var i=n.stateNode;if(!i)throw Error(De(169));t?(n=ax(n,e,Ss),i.__reactInternalMemoizedMergedChildContext=n,It(Kn),It(Pn),Pt(Pn,n)):It(Kn),Pt(Kn,t)}var lr=null,Gu=!1,Sh=!1;function lx(n){lr===null?lr=[n]:lr.push(n)}function mS(n){Gu=!0,lx(n)}function ts(){if(!Sh&&lr!==null){Sh=!0;var n=0,e=Tt;try{var t=lr;for(Tt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}lr=null,Gu=!1}catch(r){throw lr!==null&&(lr=lr.slice(n+1)),Ny(Np,ts),r}finally{Tt=e,Sh=!1}}return null}var po=[],mo=0,hu=null,fu=0,hi=[],fi=0,ws=null,cr=1,ur="";function fs(n,e){po[mo++]=fu,po[mo++]=hu,hu=n,fu=e}function cx(n,e,t){hi[fi++]=cr,hi[fi++]=ur,hi[fi++]=ws,ws=n;var i=cr;n=ur;var r=32-Di(i)-1;i&=~(1<<r),t+=1;var s=32-Di(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,cr=1<<32-Di(e)+r|t<<r|i,ur=s+n}else cr=1<<s|t<<r|i,ur=n}function Gp(n){n.return!==null&&(fs(n,1),cx(n,1,0))}function Vp(n){for(;n===hu;)hu=po[--mo],po[mo]=null,fu=po[--mo],po[mo]=null;for(;n===ws;)ws=hi[--fi],hi[fi]=null,ur=hi[--fi],hi[fi]=null,cr=hi[--fi],hi[fi]=null}var oi=null,ri=null,Nt=!1,Li=null;function ux(n,e){var t=pi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function D0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,oi=n,ri=Vr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,oi=n,ri=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ws!==null?{id:cr,overflow:ur}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=pi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,oi=n,ri=null,!0):!1;default:return!1}}function od(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ad(n){if(Nt){var e=ri;if(e){var t=e;if(!D0(n,e)){if(od(n))throw Error(De(418));e=Vr(t.nextSibling);var i=oi;e&&D0(n,e)?ux(i,t):(n.flags=n.flags&-4097|2,Nt=!1,oi=n)}}else{if(od(n))throw Error(De(418));n.flags=n.flags&-4097|2,Nt=!1,oi=n}}}function U0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;oi=n}function zl(n){if(n!==oi)return!1;if(!Nt)return U0(n),Nt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!nd(n.type,n.memoizedProps)),e&&(e=ri)){if(od(n))throw hx(),Error(De(418));for(;e;)ux(n,e),e=Vr(e.nextSibling)}if(U0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(De(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ri=Vr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ri=null}}else ri=oi?Vr(n.stateNode.nextSibling):null;return!0}function hx(){for(var n=ri;n;)n=Vr(n.nextSibling)}function Lo(){ri=oi=null,Nt=!1}function Wp(n){Li===null?Li=[n]:Li.push(n)}var gS=Mr.ReactCurrentBatchConfig;function jo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(De(309));var i=t.stateNode}if(!i)throw Error(De(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(De(284));if(!t._owner)throw Error(De(290,n))}return n}function kl(n,e){throw n=Object.prototype.toString.call(e),Error(De(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function F0(n){var e=n._init;return e(n._payload)}function fx(n){function e(f,v){if(n){var M=f.deletions;M===null?(f.deletions=[v],f.flags|=16):M.push(v)}}function t(f,v){if(!n)return null;for(;v!==null;)e(f,v),v=v.sibling;return null}function i(f,v){for(f=new Map;v!==null;)v.key!==null?f.set(v.key,v):f.set(v.index,v),v=v.sibling;return f}function r(f,v){return f=Yr(f,v),f.index=0,f.sibling=null,f}function s(f,v,M){return f.index=M,n?(M=f.alternate,M!==null?(M=M.index,M<v?(f.flags|=2,v):M):(f.flags|=2,v)):(f.flags|=1048576,v)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,v,M,_){return v===null||v.tag!==6?(v=Ch(M,f.mode,_),v.return=f,v):(v=r(v,M),v.return=f,v)}function c(f,v,M,_){var w=M.type;return w===ao?u(f,v,M.props.children,_,M.key):v!==null&&(v.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Pr&&F0(w)===v.type)?(_=r(v,M.props),_.ref=jo(f,v,M),_.return=f,_):(_=Wc(M.type,M.key,M.props,null,f.mode,_),_.ref=jo(f,v,M),_.return=f,_)}function l(f,v,M,_){return v===null||v.tag!==4||v.stateNode.containerInfo!==M.containerInfo||v.stateNode.implementation!==M.implementation?(v=Ph(M,f.mode,_),v.return=f,v):(v=r(v,M.children||[]),v.return=f,v)}function u(f,v,M,_,w){return v===null||v.tag!==7?(v=_s(M,f.mode,_,w),v.return=f,v):(v=r(v,M),v.return=f,v)}function d(f,v,M){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Ch(""+v,f.mode,M),v.return=f,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Rl:return M=Wc(v.type,v.key,v.props,null,f.mode,M),M.ref=jo(f,null,v),M.return=f,M;case oo:return v=Ph(v,f.mode,M),v.return=f,v;case Pr:var _=v._init;return d(f,_(v._payload),M)}if(ya(v)||$o(v))return v=_s(v,f.mode,M,null),v.return=f,v;kl(f,v)}return null}function h(f,v,M,_){var w=v!==null?v.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return w!==null?null:a(f,v,""+M,_);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Rl:return M.key===w?c(f,v,M,_):null;case oo:return M.key===w?l(f,v,M,_):null;case Pr:return w=M._init,h(f,v,w(M._payload),_)}if(ya(M)||$o(M))return w!==null?null:u(f,v,M,_,null);kl(f,M)}return null}function p(f,v,M,_,w){if(typeof _=="string"&&_!==""||typeof _=="number")return f=f.get(M)||null,a(v,f,""+_,w);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Rl:return f=f.get(_.key===null?M:_.key)||null,c(v,f,_,w);case oo:return f=f.get(_.key===null?M:_.key)||null,l(v,f,_,w);case Pr:var E=_._init;return p(f,v,M,E(_._payload),w)}if(ya(_)||$o(_))return f=f.get(M)||null,u(v,f,_,w,null);kl(v,_)}return null}function g(f,v,M,_){for(var w=null,E=null,y=v,S=v=0,R=null;y!==null&&S<M.length;S++){y.index>S?(R=y,y=null):R=y.sibling;var A=h(f,y,M[S],_);if(A===null){y===null&&(y=R);break}n&&y&&A.alternate===null&&e(f,y),v=s(A,v,S),E===null?w=A:E.sibling=A,E=A,y=R}if(S===M.length)return t(f,y),Nt&&fs(f,S),w;if(y===null){for(;S<M.length;S++)y=d(f,M[S],_),y!==null&&(v=s(y,v,S),E===null?w=y:E.sibling=y,E=y);return Nt&&fs(f,S),w}for(y=i(f,y);S<M.length;S++)R=p(y,f,S,M[S],_),R!==null&&(n&&R.alternate!==null&&y.delete(R.key===null?S:R.key),v=s(R,v,S),E===null?w=R:E.sibling=R,E=R);return n&&y.forEach(function(N){return e(f,N)}),Nt&&fs(f,S),w}function x(f,v,M,_){var w=$o(M);if(typeof w!="function")throw Error(De(150));if(M=w.call(M),M==null)throw Error(De(151));for(var E=w=null,y=v,S=v=0,R=null,A=M.next();y!==null&&!A.done;S++,A=M.next()){y.index>S?(R=y,y=null):R=y.sibling;var N=h(f,y,A.value,_);if(N===null){y===null&&(y=R);break}n&&y&&N.alternate===null&&e(f,y),v=s(N,v,S),E===null?w=N:E.sibling=N,E=N,y=R}if(A.done)return t(f,y),Nt&&fs(f,S),w;if(y===null){for(;!A.done;S++,A=M.next())A=d(f,A.value,_),A!==null&&(v=s(A,v,S),E===null?w=A:E.sibling=A,E=A);return Nt&&fs(f,S),w}for(y=i(f,y);!A.done;S++,A=M.next())A=p(y,f,S,A.value,_),A!==null&&(n&&A.alternate!==null&&y.delete(A.key===null?S:A.key),v=s(A,v,S),E===null?w=A:E.sibling=A,E=A);return n&&y.forEach(function(G){return e(f,G)}),Nt&&fs(f,S),w}function m(f,v,M,_){if(typeof M=="object"&&M!==null&&M.type===ao&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Rl:e:{for(var w=M.key,E=v;E!==null;){if(E.key===w){if(w=M.type,w===ao){if(E.tag===7){t(f,E.sibling),v=r(E,M.props.children),v.return=f,f=v;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Pr&&F0(w)===E.type){t(f,E.sibling),v=r(E,M.props),v.ref=jo(f,E,M),v.return=f,f=v;break e}t(f,E);break}else e(f,E);E=E.sibling}M.type===ao?(v=_s(M.props.children,f.mode,_,M.key),v.return=f,f=v):(_=Wc(M.type,M.key,M.props,null,f.mode,_),_.ref=jo(f,v,M),_.return=f,f=_)}return o(f);case oo:e:{for(E=M.key;v!==null;){if(v.key===E)if(v.tag===4&&v.stateNode.containerInfo===M.containerInfo&&v.stateNode.implementation===M.implementation){t(f,v.sibling),v=r(v,M.children||[]),v.return=f,f=v;break e}else{t(f,v);break}else e(f,v);v=v.sibling}v=Ph(M,f.mode,_),v.return=f,f=v}return o(f);case Pr:return E=M._init,m(f,v,E(M._payload),_)}if(ya(M))return g(f,v,M,_);if($o(M))return x(f,v,M,_);kl(f,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,v!==null&&v.tag===6?(t(f,v.sibling),v=r(v,M),v.return=f,f=v):(t(f,v),v=Ch(M,f.mode,_),v.return=f,f=v),o(f)):t(f,v)}return m}var Io=fx(!0),dx=fx(!1),du=es(null),pu=null,go=null,Xp=null;function qp(){Xp=go=pu=null}function Yp(n){var e=du.current;It(du),n._currentValue=e}function ld(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function To(n,e){pu=n,Xp=go=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Yn=!0),n.firstContext=null)}function vi(n){var e=n._currentValue;if(Xp!==n)if(n={context:n,memoizedValue:e,next:null},go===null){if(pu===null)throw Error(De(308));go=n,pu.dependencies={lanes:0,firstContext:n}}else go=go.next=n;return e}var vs=null;function $p(n){vs===null?vs=[n]:vs.push(n)}function px(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,$p(e)):(t.next=r.next,r.next=t),e.interleaved=t,yr(n,i)}function yr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Lr=!1;function Kp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function dr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Wr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,yr(n,t)}return r=i.interleaved,r===null?(e.next=e,$p(i)):(e.next=r.next,r.next=e),i.interleaved=e,yr(n,t)}function zc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Dp(n,t)}}function O0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function mu(n,e,t,i){var r=n.updateQueue;Lr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var c=a,l=c.next;c.next=null,o===null?s=l:o.next=l,o=c;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=l:a.next=l,u.lastBaseUpdate=c))}if(s!==null){var d=r.baseState;o=0,u=l=c=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,x=a;switch(h=e,p=t,x.tag){case 1:if(g=x.payload,typeof g=="function"){d=g.call(p,d,h);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,h=typeof g=="function"?g.call(p,d,h):g,h==null)break e;d=Ht({},d,h);break e;case 2:Lr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(c=d),r.baseState=c,r.firstBaseUpdate=l,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ts|=o,n.lanes=o,n.memoizedState=d}}function z0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(De(191,r));r.call(i)}}}var yl={},Ji=es(yl),Za=es(yl),Ja=es(yl);function ys(n){if(n===yl)throw Error(De(174));return n}function Zp(n,e){switch(Pt(Ja,e),Pt(Za,n),Pt(Ji,yl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Gf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Gf(e,n)}It(Ji),Pt(Ji,e)}function No(){It(Ji),It(Za),It(Ja)}function gx(n){ys(Ja.current);var e=ys(Ji.current),t=Gf(e,n.type);e!==t&&(Pt(Za,n),Pt(Ji,t))}function Jp(n){Za.current===n&&(It(Ji),It(Za))}var Ot=es(0);function gu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var wh=[];function Qp(){for(var n=0;n<wh.length;n++)wh[n]._workInProgressVersionPrimary=null;wh.length=0}var kc=Mr.ReactCurrentDispatcher,Eh=Mr.ReactCurrentBatchConfig,Es=0,Bt=null,jt=null,ln=null,vu=!1,Ia=!1,Qa=0,vS=0;function _n(){throw Error(De(321))}function jp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Oi(n[t],e[t]))return!1;return!0}function em(n,e,t,i,r,s){if(Es=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,kc.current=n===null||n.memoizedState===null?MS:SS,n=t(i,r),Ia){s=0;do{if(Ia=!1,Qa=0,25<=s)throw Error(De(301));s+=1,ln=jt=null,e.updateQueue=null,kc.current=wS,n=t(i,r)}while(Ia)}if(kc.current=yu,e=jt!==null&&jt.next!==null,Es=0,ln=jt=Bt=null,vu=!1,e)throw Error(De(300));return n}function tm(){var n=Qa!==0;return Qa=0,n}function Vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?Bt.memoizedState=ln=n:ln=ln.next=n,ln}function yi(){if(jt===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=jt.next;var e=ln===null?Bt.memoizedState:ln.next;if(e!==null)ln=e,jt=n;else{if(n===null)throw Error(De(310));jt=n,n={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},ln===null?Bt.memoizedState=ln=n:ln=ln.next=n}return ln}function ja(n,e){return typeof e=="function"?e(n):e}function Th(n){var e=yi(),t=e.queue;if(t===null)throw Error(De(311));t.lastRenderedReducer=n;var i=jt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,c=null,l=s;do{var u=l.lane;if((Es&u)===u)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:n(i,l.action);else{var d={lane:u,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(a=c=d,o=i):c=c.next=d,Bt.lanes|=u,Ts|=u}l=l.next}while(l!==null&&l!==s);c===null?o=i:c.next=a,Oi(i,e.memoizedState)||(Yn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Bt.lanes|=s,Ts|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function bh(n){var e=yi(),t=e.queue;if(t===null)throw Error(De(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Oi(s,e.memoizedState)||(Yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function vx(){}function yx(n,e){var t=Bt,i=yi(),r=e(),s=!Oi(i.memoizedState,r);if(s&&(i.memoizedState=r,Yn=!0),i=i.queue,nm(Mx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||ln!==null&&ln.memoizedState.tag&1){if(t.flags|=2048,el(9,_x.bind(null,t,i,r,e),void 0,null),un===null)throw Error(De(349));Es&30||xx(t,e,r)}return r}function xx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function _x(n,e,t,i){e.value=t,e.getSnapshot=i,Sx(e)&&wx(n)}function Mx(n,e,t){return t(function(){Sx(e)&&wx(n)})}function Sx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Oi(n,t)}catch{return!0}}function wx(n){var e=yr(n,1);e!==null&&Ui(e,n,1,-1)}function k0(n){var e=Vi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:n},e.queue=n,n=n.dispatch=_S.bind(null,Bt,n),[e.memoizedState,n]}function el(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Ex(){return yi().memoizedState}function Bc(n,e,t,i){var r=Vi();Bt.flags|=n,r.memoizedState=el(1|e,t,void 0,i===void 0?null:i)}function Vu(n,e,t,i){var r=yi();i=i===void 0?null:i;var s=void 0;if(jt!==null){var o=jt.memoizedState;if(s=o.destroy,i!==null&&jp(i,o.deps)){r.memoizedState=el(e,t,s,i);return}}Bt.flags|=n,r.memoizedState=el(1|e,t,s,i)}function B0(n,e){return Bc(8390656,8,n,e)}function nm(n,e){return Vu(2048,8,n,e)}function Tx(n,e){return Vu(4,2,n,e)}function bx(n,e){return Vu(4,4,n,e)}function Ax(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Rx(n,e,t){return t=t!=null?t.concat([n]):null,Vu(4,4,Ax.bind(null,e,n),t)}function im(){}function Cx(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&jp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Px(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&jp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Lx(n,e,t){return Es&21?(Oi(t,e)||(t=Fy(),Bt.lanes|=t,Ts|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Yn=!0),n.memoizedState=t)}function yS(n,e){var t=Tt;Tt=t!==0&&4>t?t:4,n(!0);var i=Eh.transition;Eh.transition={};try{n(!1),e()}finally{Tt=t,Eh.transition=i}}function Ix(){return yi().memoizedState}function xS(n,e,t){var i=qr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Nx(n))Dx(e,t);else if(t=px(n,e,t,i),t!==null){var r=kn();Ui(t,n,i,r),Ux(t,e,i)}}function _S(n,e,t){var i=qr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Nx(n))Dx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Oi(a,o)){var c=e.interleaved;c===null?(r.next=r,$p(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}t=px(n,e,r,i),t!==null&&(r=kn(),Ui(t,n,i,r),Ux(t,e,i))}}function Nx(n){var e=n.alternate;return n===Bt||e!==null&&e===Bt}function Dx(n,e){Ia=vu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Ux(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Dp(n,t)}}var yu={readContext:vi,useCallback:_n,useContext:_n,useEffect:_n,useImperativeHandle:_n,useInsertionEffect:_n,useLayoutEffect:_n,useMemo:_n,useReducer:_n,useRef:_n,useState:_n,useDebugValue:_n,useDeferredValue:_n,useTransition:_n,useMutableSource:_n,useSyncExternalStore:_n,useId:_n,unstable_isNewReconciler:!1},MS={readContext:vi,useCallback:function(n,e){return Vi().memoizedState=[n,e===void 0?null:e],n},useContext:vi,useEffect:B0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Bc(4194308,4,Ax.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Bc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Bc(4,2,n,e)},useMemo:function(n,e){var t=Vi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Vi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=xS.bind(null,Bt,n),[i.memoizedState,n]},useRef:function(n){var e=Vi();return n={current:n},e.memoizedState=n},useState:k0,useDebugValue:im,useDeferredValue:function(n){return Vi().memoizedState=n},useTransition:function(){var n=k0(!1),e=n[0];return n=yS.bind(null,n[1]),Vi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Bt,r=Vi();if(Nt){if(t===void 0)throw Error(De(407));t=t()}else{if(t=e(),un===null)throw Error(De(349));Es&30||xx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,B0(Mx.bind(null,i,s,n),[n]),i.flags|=2048,el(9,_x.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Vi(),e=un.identifierPrefix;if(Nt){var t=ur,i=cr;t=(i&~(1<<32-Di(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Qa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=vS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},SS={readContext:vi,useCallback:Cx,useContext:vi,useEffect:nm,useImperativeHandle:Rx,useInsertionEffect:Tx,useLayoutEffect:bx,useMemo:Px,useReducer:Th,useRef:Ex,useState:function(){return Th(ja)},useDebugValue:im,useDeferredValue:function(n){var e=yi();return Lx(e,jt.memoizedState,n)},useTransition:function(){var n=Th(ja)[0],e=yi().memoizedState;return[n,e]},useMutableSource:vx,useSyncExternalStore:yx,useId:Ix,unstable_isNewReconciler:!1},wS={readContext:vi,useCallback:Cx,useContext:vi,useEffect:nm,useImperativeHandle:Rx,useInsertionEffect:Tx,useLayoutEffect:bx,useMemo:Px,useReducer:bh,useRef:Ex,useState:function(){return bh(ja)},useDebugValue:im,useDeferredValue:function(n){var e=yi();return jt===null?e.memoizedState=n:Lx(e,jt.memoizedState,n)},useTransition:function(){var n=bh(ja)[0],e=yi().memoizedState;return[n,e]},useMutableSource:vx,useSyncExternalStore:yx,useId:Ix,unstable_isNewReconciler:!1};function Ci(n,e){if(n&&n.defaultProps){e=Ht({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function cd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ht({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Wu={isMounted:function(n){return(n=n._reactInternals)?Ns(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=kn(),r=qr(n),s=dr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Wr(n,s,r),e!==null&&(Ui(e,n,r,i),zc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=kn(),r=qr(n),s=dr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Wr(n,s,r),e!==null&&(Ui(e,n,r,i),zc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=kn(),i=qr(n),r=dr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Wr(n,r,i),e!==null&&(Ui(e,n,i,t),zc(e,n,i))}};function H0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!qa(t,i)||!qa(r,s):!0}function Fx(n,e,t){var i=!1,r=Zr,s=e.contextType;return typeof s=="object"&&s!==null?s=vi(s):(r=Zn(e)?Ss:Pn.current,i=e.contextTypes,s=(i=i!=null)?Po(n,r):Zr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Wu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function G0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Wu.enqueueReplaceState(e,e.state,null)}function ud(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Kp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=vi(s):(s=Zn(e)?Ss:Pn.current,r.context=Po(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(cd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Wu.enqueueReplaceState(r,r.state,null),mu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Do(n,e){try{var t="",i=e;do t+=J1(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Ah(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function hd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var ES=typeof WeakMap=="function"?WeakMap:Map;function Ox(n,e,t){t=dr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){_u||(_u=!0,Md=i),hd(n,e)},t}function zx(n,e,t){t=dr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){hd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){hd(n,e),typeof i!="function"&&(Xr===null?Xr=new Set([this]):Xr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function V0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new ES;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=zS.bind(null,n,e,t),e.then(n,n))}function W0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function X0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=dr(-1,1),e.tag=2,Wr(t,e,1))),t.lanes|=1),n)}var TS=Mr.ReactCurrentOwner,Yn=!1;function zn(n,e,t,i){e.child=n===null?dx(e,null,t,i):Io(e,n.child,t,i)}function q0(n,e,t,i,r){t=t.render;var s=e.ref;return To(e,r),i=em(n,e,t,i,s,r),t=tm(),n!==null&&!Yn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xr(n,e,r)):(Nt&&t&&Gp(e),e.flags|=1,zn(n,e,i,r),e.child)}function Y0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!hm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,kx(n,e,s,i,r)):(n=Wc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:qa,t(o,i)&&n.ref===e.ref)return xr(n,e,r)}return e.flags|=1,n=Yr(s,i),n.ref=e.ref,n.return=e,e.child=n}function kx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(qa(s,i)&&n.ref===e.ref)if(Yn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Yn=!0);else return e.lanes=n.lanes,xr(n,e,r)}return fd(n,e,t,i,r)}function Bx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pt(yo,ti),ti|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Pt(yo,ti),ti|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Pt(yo,ti),ti|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Pt(yo,ti),ti|=i;return zn(n,e,r,t),e.child}function Hx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function fd(n,e,t,i,r){var s=Zn(t)?Ss:Pn.current;return s=Po(e,s),To(e,r),t=em(n,e,t,i,s,r),i=tm(),n!==null&&!Yn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xr(n,e,r)):(Nt&&i&&Gp(e),e.flags|=1,zn(n,e,t,r),e.child)}function $0(n,e,t,i,r){if(Zn(t)){var s=!0;uu(e)}else s=!1;if(To(e,r),e.stateNode===null)Hc(n,e),Fx(e,t,i),ud(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,l=t.contextType;typeof l=="object"&&l!==null?l=vi(l):(l=Zn(t)?Ss:Pn.current,l=Po(e,l));var u=t.getDerivedStateFromProps,d=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||c!==l)&&G0(e,o,i,l),Lr=!1;var h=e.memoizedState;o.state=h,mu(e,i,o,r),c=e.memoizedState,a!==i||h!==c||Kn.current||Lr?(typeof u=="function"&&(cd(e,t,u,i),c=e.memoizedState),(a=Lr||H0(e,t,a,i,h,c,l))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=l,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,mx(n,e),a=e.memoizedProps,l=e.type===e.elementType?a:Ci(e.type,a),o.props=l,d=e.pendingProps,h=o.context,c=t.contextType,typeof c=="object"&&c!==null?c=vi(c):(c=Zn(t)?Ss:Pn.current,c=Po(e,c));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||h!==c)&&G0(e,o,i,c),Lr=!1,h=e.memoizedState,o.state=h,mu(e,i,o,r);var g=e.memoizedState;a!==d||h!==g||Kn.current||Lr?(typeof p=="function"&&(cd(e,t,p,i),g=e.memoizedState),(l=Lr||H0(e,t,l,i,h,g,c)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=c,i=l):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return dd(n,e,t,i,s,r)}function dd(n,e,t,i,r,s){Hx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&N0(e,t,!1),xr(n,e,s);i=e.stateNode,TS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Io(e,n.child,null,s),e.child=Io(e,null,a,s)):zn(n,e,a,s),e.memoizedState=i.state,r&&N0(e,t,!0),e.child}function Gx(n){var e=n.stateNode;e.pendingContext?I0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&I0(n,e.context,!1),Zp(n,e.containerInfo)}function K0(n,e,t,i,r){return Lo(),Wp(r),e.flags|=256,zn(n,e,t,i),e.child}var pd={dehydrated:null,treeContext:null,retryLane:0};function md(n){return{baseLanes:n,cachePool:null,transitions:null}}function Vx(n,e,t){var i=e.pendingProps,r=Ot.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Pt(Ot,r&1),n===null)return ad(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Yu(o,i,0,null),n=_s(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=md(t),e.memoizedState=pd,n):rm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return bS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Yr(r,c),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Yr(a,s):(s=_s(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?md(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=pd,i}return s=n.child,n=s.sibling,i=Yr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function rm(n,e){return e=Yu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Bl(n,e,t,i){return i!==null&&Wp(i),Io(e,n.child,null,t),n=rm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function bS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Ah(Error(De(422))),Bl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Yu({mode:"visible",children:i.children},r,0,null),s=_s(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Io(e,n.child,null,o),e.child.memoizedState=md(o),e.memoizedState=pd,s);if(!(e.mode&1))return Bl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(De(419)),i=Ah(s,i,void 0),Bl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Yn||a){if(i=un,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,yr(n,r),Ui(i,n,r,-1))}return um(),i=Ah(Error(De(421))),Bl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=kS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ri=Vr(r.nextSibling),oi=e,Nt=!0,Li=null,n!==null&&(hi[fi++]=cr,hi[fi++]=ur,hi[fi++]=ws,cr=n.id,ur=n.overflow,ws=e),e=rm(e,i.children),e.flags|=4096,e)}function Z0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),ld(n.return,e,t)}function Rh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Wx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(zn(n,e,i.children,t),i=Ot.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Z0(n,t,e);else if(n.tag===19)Z0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Pt(Ot,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&gu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Rh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&gu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Rh(e,!0,t,null,s);break;case"together":Rh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Hc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function xr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ts|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(De(153));if(e.child!==null){for(n=e.child,t=Yr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Yr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function AS(n,e,t){switch(e.tag){case 3:Gx(e),Lo();break;case 5:gx(e);break;case 1:Zn(e.type)&&uu(e);break;case 4:Zp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Pt(du,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Pt(Ot,Ot.current&1),e.flags|=128,null):t&e.child.childLanes?Vx(n,e,t):(Pt(Ot,Ot.current&1),n=xr(n,e,t),n!==null?n.sibling:null);Pt(Ot,Ot.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Wx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Pt(Ot,Ot.current),i)break;return null;case 22:case 23:return e.lanes=0,Bx(n,e,t)}return xr(n,e,t)}var Xx,gd,qx,Yx;Xx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};gd=function(){};qx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ys(Ji.current);var s=null;switch(t){case"input":r=zf(n,r),i=zf(n,i),s=[];break;case"select":r=Ht({},r,{value:void 0}),i=Ht({},i,{value:void 0}),s=[];break;case"textarea":r=Hf(n,r),i=Hf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=lu)}Vf(t,i);var o;t=null;for(l in r)if(!i.hasOwnProperty(l)&&r.hasOwnProperty(l)&&r[l]!=null)if(l==="style"){var a=r[l];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(ka.hasOwnProperty(l)?s||(s=[]):(s=s||[]).push(l,null));for(l in i){var c=i[l];if(a=r!=null?r[l]:void 0,i.hasOwnProperty(l)&&c!==a&&(c!=null||a!=null))if(l==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(t||(t={}),t[o]=c[o])}else t||(s||(s=[]),s.push(l,t)),t=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(s=s||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(ka.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&Lt("scroll",n),s||a===c||(s=[])):(s=s||[]).push(l,c))}t&&(s=s||[]).push("style",t);var l=s;(e.updateQueue=l)&&(e.flags|=4)}};Yx=function(n,e,t,i){t!==i&&(e.flags|=4)};function ea(n,e){if(!Nt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Mn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function RS(n,e,t){var i=e.pendingProps;switch(Vp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(e),null;case 1:return Zn(e.type)&&cu(),Mn(e),null;case 3:return i=e.stateNode,No(),It(Kn),It(Pn),Qp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(zl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Li!==null&&(Ed(Li),Li=null))),gd(n,e),Mn(e),null;case 5:Jp(e);var r=ys(Ja.current);if(t=e.type,n!==null&&e.stateNode!=null)qx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(De(166));return Mn(e),null}if(n=ys(Ji.current),zl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Xi]=e,i[Ka]=s,n=(e.mode&1)!==0,t){case"dialog":Lt("cancel",i),Lt("close",i);break;case"iframe":case"object":case"embed":Lt("load",i);break;case"video":case"audio":for(r=0;r<_a.length;r++)Lt(_a[r],i);break;case"source":Lt("error",i);break;case"img":case"image":case"link":Lt("error",i),Lt("load",i);break;case"details":Lt("toggle",i);break;case"input":s0(i,s),Lt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Lt("invalid",i);break;case"textarea":a0(i,s),Lt("invalid",i)}Vf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ol(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ol(i.textContent,a,n),r=["children",""+a]):ka.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Lt("scroll",i)}switch(t){case"input":Cl(i),o0(i,s,!0);break;case"textarea":Cl(i),l0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=lu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=My(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Xi]=e,n[Ka]=i,Xx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Wf(t,i),t){case"dialog":Lt("cancel",n),Lt("close",n),r=i;break;case"iframe":case"object":case"embed":Lt("load",n),r=i;break;case"video":case"audio":for(r=0;r<_a.length;r++)Lt(_a[r],n);r=i;break;case"source":Lt("error",n),r=i;break;case"img":case"image":case"link":Lt("error",n),Lt("load",n),r=i;break;case"details":Lt("toggle",n),r=i;break;case"input":s0(n,i),r=zf(n,i),Lt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ht({},i,{value:void 0}),Lt("invalid",n);break;case"textarea":a0(n,i),r=Hf(n,i),Lt("invalid",n);break;default:r=i}Vf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var c=a[s];s==="style"?Ey(n,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Sy(n,c)):s==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&Ba(n,c):typeof c=="number"&&Ba(n,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ka.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Lt("scroll",n):c!=null&&Rp(n,s,c,o))}switch(t){case"input":Cl(n),o0(n,i,!1);break;case"textarea":Cl(n),l0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Kr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Mo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Mo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=lu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Mn(e),null;case 6:if(n&&e.stateNode!=null)Yx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(De(166));if(t=ys(Ja.current),ys(Ji.current),zl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Xi]=e,(s=i.nodeValue!==t)&&(n=oi,n!==null))switch(n.tag){case 3:Ol(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ol(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Xi]=e,e.stateNode=i}return Mn(e),null;case 13:if(It(Ot),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Nt&&ri!==null&&e.mode&1&&!(e.flags&128))hx(),Lo(),e.flags|=98560,s=!1;else if(s=zl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(De(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(De(317));s[Xi]=e}else Lo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Mn(e),s=!1}else Li!==null&&(Ed(Li),Li=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ot.current&1?en===0&&(en=3):um())),e.updateQueue!==null&&(e.flags|=4),Mn(e),null);case 4:return No(),gd(n,e),n===null&&Ya(e.stateNode.containerInfo),Mn(e),null;case 10:return Yp(e.type._context),Mn(e),null;case 17:return Zn(e.type)&&cu(),Mn(e),null;case 19:if(It(Ot),s=e.memoizedState,s===null)return Mn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ea(s,!1);else{if(en!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=gu(n),o!==null){for(e.flags|=128,ea(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Pt(Ot,Ot.current&1|2),e.child}n=n.sibling}s.tail!==null&&Xt()>Uo&&(e.flags|=128,i=!0,ea(s,!1),e.lanes=4194304)}else{if(!i)if(n=gu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ea(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Nt)return Mn(e),null}else 2*Xt()-s.renderingStartTime>Uo&&t!==1073741824&&(e.flags|=128,i=!0,ea(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Xt(),e.sibling=null,t=Ot.current,Pt(Ot,i?t&1|2:t&1),e):(Mn(e),null);case 22:case 23:return cm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ti&1073741824&&(Mn(e),e.subtreeFlags&6&&(e.flags|=8192)):Mn(e),null;case 24:return null;case 25:return null}throw Error(De(156,e.tag))}function CS(n,e){switch(Vp(e),e.tag){case 1:return Zn(e.type)&&cu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return No(),It(Kn),It(Pn),Qp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Jp(e),null;case 13:if(It(Ot),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(De(340));Lo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return It(Ot),null;case 4:return No(),null;case 10:return Yp(e.type._context),null;case 22:case 23:return cm(),null;case 24:return null;default:return null}}var Hl=!1,Tn=!1,PS=typeof WeakSet=="function"?WeakSet:Set,qe=null;function vo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Vt(n,e,i)}else t.current=null}function vd(n,e,t){try{t()}catch(i){Vt(n,e,i)}}var J0=!1;function LS(n,e){if(ed=su,n=Qy(),Hp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,c=-1,l=0,u=0,d=n,h=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(c=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===n)break t;if(h===t&&++l===r&&(a=o),h===s&&++u===i&&(c=o),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}t=a===-1||c===-1?null:{start:a,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(td={focusedElem:n,selectionRange:t},su=!1,qe=e;qe!==null;)if(e=qe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,qe=n;else for(;qe!==null;){e=qe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,m=g.memoizedState,f=e.stateNode,v=f.getSnapshotBeforeUpdate(e.elementType===e.type?x:Ci(e.type,x),m);f.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(De(163))}}catch(_){Vt(e,e.return,_)}if(n=e.sibling,n!==null){n.return=e.return,qe=n;break}qe=e.return}return g=J0,J0=!1,g}function Na(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&vd(e,t,s)}r=r.next}while(r!==i)}}function Xu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function yd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function $x(n){var e=n.alternate;e!==null&&(n.alternate=null,$x(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Xi],delete e[Ka],delete e[rd],delete e[dS],delete e[pS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Kx(n){return n.tag===5||n.tag===3||n.tag===4}function Q0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Kx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function xd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=lu));else if(i!==4&&(n=n.child,n!==null))for(xd(n,e,t),n=n.sibling;n!==null;)xd(n,e,t),n=n.sibling}function _d(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(_d(n,e,t),n=n.sibling;n!==null;)_d(n,e,t),n=n.sibling}var pn=null,Pi=!1;function Sr(n,e,t){for(t=t.child;t!==null;)Zx(n,e,t),t=t.sibling}function Zx(n,e,t){if(Zi&&typeof Zi.onCommitFiberUnmount=="function")try{Zi.onCommitFiberUnmount(Ou,t)}catch{}switch(t.tag){case 5:Tn||vo(t,e);case 6:var i=pn,r=Pi;pn=null,Sr(n,e,t),pn=i,Pi=r,pn!==null&&(Pi?(n=pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):pn.removeChild(t.stateNode));break;case 18:pn!==null&&(Pi?(n=pn,t=t.stateNode,n.nodeType===8?Mh(n.parentNode,t):n.nodeType===1&&Mh(n,t),Wa(n)):Mh(pn,t.stateNode));break;case 4:i=pn,r=Pi,pn=t.stateNode.containerInfo,Pi=!0,Sr(n,e,t),pn=i,Pi=r;break;case 0:case 11:case 14:case 15:if(!Tn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&vd(t,e,o),r=r.next}while(r!==i)}Sr(n,e,t);break;case 1:if(!Tn&&(vo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Vt(t,e,a)}Sr(n,e,t);break;case 21:Sr(n,e,t);break;case 22:t.mode&1?(Tn=(i=Tn)||t.memoizedState!==null,Sr(n,e,t),Tn=i):Sr(n,e,t);break;default:Sr(n,e,t)}}function j0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new PS),e.forEach(function(i){var r=BS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ei(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:pn=a.stateNode,Pi=!1;break e;case 3:pn=a.stateNode.containerInfo,Pi=!0;break e;case 4:pn=a.stateNode.containerInfo,Pi=!0;break e}a=a.return}if(pn===null)throw Error(De(160));Zx(s,o,r),pn=null,Pi=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(l){Vt(r,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Jx(e,n),e=e.sibling}function Jx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ei(e,n),Bi(n),i&4){try{Na(3,n,n.return),Xu(3,n)}catch(x){Vt(n,n.return,x)}try{Na(5,n,n.return)}catch(x){Vt(n,n.return,x)}}break;case 1:Ei(e,n),Bi(n),i&512&&t!==null&&vo(t,t.return);break;case 5:if(Ei(e,n),Bi(n),i&512&&t!==null&&vo(t,t.return),n.flags&32){var r=n.stateNode;try{Ba(r,"")}catch(x){Vt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,c=n.updateQueue;if(n.updateQueue=null,c!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&xy(r,s),Wf(a,o);var l=Wf(a,s);for(o=0;o<c.length;o+=2){var u=c[o],d=c[o+1];u==="style"?Ey(r,d):u==="dangerouslySetInnerHTML"?Sy(r,d):u==="children"?Ba(r,d):Rp(r,u,d,l)}switch(a){case"input":kf(r,s);break;case"textarea":_y(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Mo(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?Mo(r,!!s.multiple,s.defaultValue,!0):Mo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ka]=s}catch(x){Vt(n,n.return,x)}}break;case 6:if(Ei(e,n),Bi(n),i&4){if(n.stateNode===null)throw Error(De(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Vt(n,n.return,x)}}break;case 3:if(Ei(e,n),Bi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Wa(e.containerInfo)}catch(x){Vt(n,n.return,x)}break;case 4:Ei(e,n),Bi(n);break;case 13:Ei(e,n),Bi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(am=Xt())),i&4&&j0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Tn=(l=Tn)||u,Ei(e,n),Tn=l):Ei(e,n),Bi(n),i&8192){if(l=n.memoizedState!==null,(n.stateNode.isHidden=l)&&!u&&n.mode&1)for(qe=n,u=n.child;u!==null;){for(d=qe=u;qe!==null;){switch(h=qe,p=h.child,h.tag){case 0:case 11:case 14:case 15:Na(4,h,h.return);break;case 1:vo(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){Vt(i,t,x)}}break;case 5:vo(h,h.return);break;case 22:if(h.memoizedState!==null){tg(d);continue}}p!==null?(p.return=h,qe=p):tg(d)}u=u.sibling}e:for(u=null,d=n;;){if(d.tag===5){if(u===null){u=d;try{r=d.stateNode,l?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,c=d.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=wy("display",o))}catch(x){Vt(n,n.return,x)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=l?"":d.memoizedProps}catch(x){Vt(n,n.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Ei(e,n),Bi(n),i&4&&j0(n);break;case 21:break;default:Ei(e,n),Bi(n)}}function Bi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Kx(t)){var i=t;break e}t=t.return}throw Error(De(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ba(r,""),i.flags&=-33);var s=Q0(n);_d(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Q0(n);xd(n,a,o);break;default:throw Error(De(161))}}catch(c){Vt(n,n.return,c)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function IS(n,e,t){qe=n,Qx(n)}function Qx(n,e,t){for(var i=(n.mode&1)!==0;qe!==null;){var r=qe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Hl;if(!o){var a=r.alternate,c=a!==null&&a.memoizedState!==null||Tn;a=Hl;var l=Tn;if(Hl=o,(Tn=c)&&!l)for(qe=r;qe!==null;)o=qe,c=o.child,o.tag===22&&o.memoizedState!==null?ng(r):c!==null?(c.return=o,qe=c):ng(r);for(;s!==null;)qe=s,Qx(s),s=s.sibling;qe=r,Hl=a,Tn=l}eg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,qe=s):eg(n)}}function eg(n){for(;qe!==null;){var e=qe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Tn||Xu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Tn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ci(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&z0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}z0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var u=l.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&Wa(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(De(163))}Tn||e.flags&512&&yd(e)}catch(h){Vt(e,e.return,h)}}if(e===n){qe=null;break}if(t=e.sibling,t!==null){t.return=e.return,qe=t;break}qe=e.return}}function tg(n){for(;qe!==null;){var e=qe;if(e===n){qe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,qe=t;break}qe=e.return}}function ng(n){for(;qe!==null;){var e=qe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Xu(4,e)}catch(c){Vt(e,t,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Vt(e,r,c)}}var s=e.return;try{yd(e)}catch(c){Vt(e,s,c)}break;case 5:var o=e.return;try{yd(e)}catch(c){Vt(e,o,c)}}}catch(c){Vt(e,e.return,c)}if(e===n){qe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,qe=a;break}qe=e.return}}var NS=Math.ceil,xu=Mr.ReactCurrentDispatcher,sm=Mr.ReactCurrentOwner,gi=Mr.ReactCurrentBatchConfig,Mt=0,un=null,Qt=null,gn=0,ti=0,yo=es(0),en=0,tl=null,Ts=0,qu=0,om=0,Da=null,Xn=null,am=0,Uo=1/0,ar=null,_u=!1,Md=null,Xr=null,Gl=!1,Or=null,Mu=0,Ua=0,Sd=null,Gc=-1,Vc=0;function kn(){return Mt&6?Xt():Gc!==-1?Gc:Gc=Xt()}function qr(n){return n.mode&1?Mt&2&&gn!==0?gn&-gn:gS.transition!==null?(Vc===0&&(Vc=Fy()),Vc):(n=Tt,n!==0||(n=window.event,n=n===void 0?16:Vy(n.type)),n):1}function Ui(n,e,t,i){if(50<Ua)throw Ua=0,Sd=null,Error(De(185));ml(n,t,i),(!(Mt&2)||n!==un)&&(n===un&&(!(Mt&2)&&(qu|=t),en===4&&Dr(n,gn)),Jn(n,i),t===1&&Mt===0&&!(e.mode&1)&&(Uo=Xt()+500,Gu&&ts()))}function Jn(n,e){var t=n.callbackNode;gM(n,e);var i=ru(n,n===un?gn:0);if(i===0)t!==null&&h0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&h0(t),e===1)n.tag===0?mS(ig.bind(null,n)):lx(ig.bind(null,n)),hS(function(){!(Mt&6)&&ts()}),t=null;else{switch(Oy(i)){case 1:t=Np;break;case 4:t=Dy;break;case 16:t=iu;break;case 536870912:t=Uy;break;default:t=iu}t=o_(t,jx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function jx(n,e){if(Gc=-1,Vc=0,Mt&6)throw Error(De(327));var t=n.callbackNode;if(bo()&&n.callbackNode!==t)return null;var i=ru(n,n===un?gn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Su(n,i);else{e=i;var r=Mt;Mt|=2;var s=t_();(un!==n||gn!==e)&&(ar=null,Uo=Xt()+500,xs(n,e));do try{FS();break}catch(a){e_(n,a)}while(!0);qp(),xu.current=s,Mt=r,Qt!==null?e=0:(un=null,gn=0,e=en)}if(e!==0){if(e===2&&(r=Kf(n),r!==0&&(i=r,e=wd(n,r))),e===1)throw t=tl,xs(n,0),Dr(n,i),Jn(n,Xt()),t;if(e===6)Dr(n,i);else{if(r=n.current.alternate,!(i&30)&&!DS(r)&&(e=Su(n,i),e===2&&(s=Kf(n),s!==0&&(i=s,e=wd(n,s))),e===1))throw t=tl,xs(n,0),Dr(n,i),Jn(n,Xt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(De(345));case 2:ds(n,Xn,ar);break;case 3:if(Dr(n,i),(i&130023424)===i&&(e=am+500-Xt(),10<e)){if(ru(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){kn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=id(ds.bind(null,n,Xn,ar),e);break}ds(n,Xn,ar);break;case 4:if(Dr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Di(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Xt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*NS(i/1960))-i,10<i){n.timeoutHandle=id(ds.bind(null,n,Xn,ar),i);break}ds(n,Xn,ar);break;case 5:ds(n,Xn,ar);break;default:throw Error(De(329))}}}return Jn(n,Xt()),n.callbackNode===t?jx.bind(null,n):null}function wd(n,e){var t=Da;return n.current.memoizedState.isDehydrated&&(xs(n,e).flags|=256),n=Su(n,e),n!==2&&(e=Xn,Xn=t,e!==null&&Ed(e)),n}function Ed(n){Xn===null?Xn=n:Xn.push.apply(Xn,n)}function DS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Oi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Dr(n,e){for(e&=~om,e&=~qu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Di(e),i=1<<t;n[t]=-1,e&=~i}}function ig(n){if(Mt&6)throw Error(De(327));bo();var e=ru(n,0);if(!(e&1))return Jn(n,Xt()),null;var t=Su(n,e);if(n.tag!==0&&t===2){var i=Kf(n);i!==0&&(e=i,t=wd(n,i))}if(t===1)throw t=tl,xs(n,0),Dr(n,e),Jn(n,Xt()),t;if(t===6)throw Error(De(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ds(n,Xn,ar),Jn(n,Xt()),null}function lm(n,e){var t=Mt;Mt|=1;try{return n(e)}finally{Mt=t,Mt===0&&(Uo=Xt()+500,Gu&&ts())}}function bs(n){Or!==null&&Or.tag===0&&!(Mt&6)&&bo();var e=Mt;Mt|=1;var t=gi.transition,i=Tt;try{if(gi.transition=null,Tt=1,n)return n()}finally{Tt=i,gi.transition=t,Mt=e,!(Mt&6)&&ts()}}function cm(){ti=yo.current,It(yo)}function xs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,uS(t)),Qt!==null)for(t=Qt.return;t!==null;){var i=t;switch(Vp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&cu();break;case 3:No(),It(Kn),It(Pn),Qp();break;case 5:Jp(i);break;case 4:No();break;case 13:It(Ot);break;case 19:It(Ot);break;case 10:Yp(i.type._context);break;case 22:case 23:cm()}t=t.return}if(un=n,Qt=n=Yr(n.current,null),gn=ti=e,en=0,tl=null,om=qu=Ts=0,Xn=Da=null,vs!==null){for(e=0;e<vs.length;e++)if(t=vs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}vs=null}return n}function e_(n,e){do{var t=Qt;try{if(qp(),kc.current=yu,vu){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}vu=!1}if(Es=0,ln=jt=Bt=null,Ia=!1,Qa=0,sm.current=null,t===null||t.return===null){en=1,tl=e,Qt=null;break}e:{var s=n,o=t.return,a=t,c=e;if(e=gn,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,u=a,d=u.tag;if(!(u.mode&1)&&(d===0||d===11||d===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=W0(o);if(p!==null){p.flags&=-257,X0(p,o,a,s,e),p.mode&1&&V0(s,l,e),e=p,c=l;var g=e.updateQueue;if(g===null){var x=new Set;x.add(c),e.updateQueue=x}else g.add(c);break e}else{if(!(e&1)){V0(s,l,e),um();break e}c=Error(De(426))}}else if(Nt&&a.mode&1){var m=W0(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),X0(m,o,a,s,e),Wp(Do(c,a));break e}}s=c=Do(c,a),en!==4&&(en=2),Da===null?Da=[s]:Da.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Ox(s,c,e);O0(s,f);break e;case 1:a=c;var v=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Xr===null||!Xr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=zx(s,a,e);O0(s,_);break e}}s=s.return}while(s!==null)}i_(t)}catch(w){e=w,Qt===t&&t!==null&&(Qt=t=t.return);continue}break}while(!0)}function t_(){var n=xu.current;return xu.current=yu,n===null?yu:n}function um(){(en===0||en===3||en===2)&&(en=4),un===null||!(Ts&268435455)&&!(qu&268435455)||Dr(un,gn)}function Su(n,e){var t=Mt;Mt|=2;var i=t_();(un!==n||gn!==e)&&(ar=null,xs(n,e));do try{US();break}catch(r){e_(n,r)}while(!0);if(qp(),Mt=t,xu.current=i,Qt!==null)throw Error(De(261));return un=null,gn=0,en}function US(){for(;Qt!==null;)n_(Qt)}function FS(){for(;Qt!==null&&!aM();)n_(Qt)}function n_(n){var e=s_(n.alternate,n,ti);n.memoizedProps=n.pendingProps,e===null?i_(n):Qt=e,sm.current=null}function i_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=CS(t,e),t!==null){t.flags&=32767,Qt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,Qt=null;return}}else if(t=RS(t,e,ti),t!==null){Qt=t;return}if(e=e.sibling,e!==null){Qt=e;return}Qt=e=n}while(e!==null);en===0&&(en=5)}function ds(n,e,t){var i=Tt,r=gi.transition;try{gi.transition=null,Tt=1,OS(n,e,t,i)}finally{gi.transition=r,Tt=i}return null}function OS(n,e,t,i){do bo();while(Or!==null);if(Mt&6)throw Error(De(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(De(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(vM(n,s),n===un&&(Qt=un=null,gn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Gl||(Gl=!0,o_(iu,function(){return bo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=gi.transition,gi.transition=null;var o=Tt;Tt=1;var a=Mt;Mt|=4,sm.current=null,LS(n,t),Jx(t,n),iS(td),su=!!ed,td=ed=null,n.current=t,IS(t),lM(),Mt=a,Tt=o,gi.transition=s}else n.current=t;if(Gl&&(Gl=!1,Or=n,Mu=r),s=n.pendingLanes,s===0&&(Xr=null),hM(t.stateNode),Jn(n,Xt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(_u)throw _u=!1,n=Md,Md=null,n;return Mu&1&&n.tag!==0&&bo(),s=n.pendingLanes,s&1?n===Sd?Ua++:(Ua=0,Sd=n):Ua=0,ts(),null}function bo(){if(Or!==null){var n=Oy(Mu),e=gi.transition,t=Tt;try{if(gi.transition=null,Tt=16>n?16:n,Or===null)var i=!1;else{if(n=Or,Or=null,Mu=0,Mt&6)throw Error(De(331));var r=Mt;for(Mt|=4,qe=n.current;qe!==null;){var s=qe,o=s.child;if(qe.flags&16){var a=s.deletions;if(a!==null){for(var c=0;c<a.length;c++){var l=a[c];for(qe=l;qe!==null;){var u=qe;switch(u.tag){case 0:case 11:case 15:Na(8,u,s)}var d=u.child;if(d!==null)d.return=u,qe=d;else for(;qe!==null;){u=qe;var h=u.sibling,p=u.return;if($x(u),u===l){qe=null;break}if(h!==null){h.return=p,qe=h;break}qe=p}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var m=x.sibling;x.sibling=null,x=m}while(x!==null)}}qe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,qe=o;else e:for(;qe!==null;){if(s=qe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Na(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,qe=f;break e}qe=s.return}}var v=n.current;for(qe=v;qe!==null;){o=qe;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,qe=M;else e:for(o=v;qe!==null;){if(a=qe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Xu(9,a)}}catch(w){Vt(a,a.return,w)}if(a===o){qe=null;break e}var _=a.sibling;if(_!==null){_.return=a.return,qe=_;break e}qe=a.return}}if(Mt=r,ts(),Zi&&typeof Zi.onPostCommitFiberRoot=="function")try{Zi.onPostCommitFiberRoot(Ou,n)}catch{}i=!0}return i}finally{Tt=t,gi.transition=e}}return!1}function rg(n,e,t){e=Do(t,e),e=Ox(n,e,1),n=Wr(n,e,1),e=kn(),n!==null&&(ml(n,1,e),Jn(n,e))}function Vt(n,e,t){if(n.tag===3)rg(n,n,t);else for(;e!==null;){if(e.tag===3){rg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Xr===null||!Xr.has(i))){n=Do(t,n),n=zx(e,n,1),e=Wr(e,n,1),n=kn(),e!==null&&(ml(e,1,n),Jn(e,n));break}}e=e.return}}function zS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=kn(),n.pingedLanes|=n.suspendedLanes&t,un===n&&(gn&t)===t&&(en===4||en===3&&(gn&130023424)===gn&&500>Xt()-am?xs(n,0):om|=t),Jn(n,e)}function r_(n,e){e===0&&(n.mode&1?(e=Il,Il<<=1,!(Il&130023424)&&(Il=4194304)):e=1);var t=kn();n=yr(n,e),n!==null&&(ml(n,e,t),Jn(n,t))}function kS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),r_(n,t)}function BS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(De(314))}i!==null&&i.delete(e),r_(n,t)}var s_;s_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Kn.current)Yn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Yn=!1,AS(n,e,t);Yn=!!(n.flags&131072)}else Yn=!1,Nt&&e.flags&1048576&&cx(e,fu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Hc(n,e),n=e.pendingProps;var r=Po(e,Pn.current);To(e,t),r=em(null,e,i,n,r,t);var s=tm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Zn(i)?(s=!0,uu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Kp(e),r.updater=Wu,e.stateNode=r,r._reactInternals=e,ud(e,i,n,t),e=dd(null,e,i,!0,s,t)):(e.tag=0,Nt&&s&&Gp(e),zn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Hc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=GS(i),n=Ci(i,n),r){case 0:e=fd(null,e,i,n,t);break e;case 1:e=$0(null,e,i,n,t);break e;case 11:e=q0(null,e,i,n,t);break e;case 14:e=Y0(null,e,i,Ci(i.type,n),t);break e}throw Error(De(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),fd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),$0(n,e,i,r,t);case 3:e:{if(Gx(e),n===null)throw Error(De(387));i=e.pendingProps,s=e.memoizedState,r=s.element,mx(n,e),mu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Do(Error(De(423)),e),e=K0(n,e,i,t,r);break e}else if(i!==r){r=Do(Error(De(424)),e),e=K0(n,e,i,t,r);break e}else for(ri=Vr(e.stateNode.containerInfo.firstChild),oi=e,Nt=!0,Li=null,t=dx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Lo(),i===r){e=xr(n,e,t);break e}zn(n,e,i,t)}e=e.child}return e;case 5:return gx(e),n===null&&ad(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,nd(i,r)?o=null:s!==null&&nd(i,s)&&(e.flags|=32),Hx(n,e),zn(n,e,o,t),e.child;case 6:return n===null&&ad(e),null;case 13:return Vx(n,e,t);case 4:return Zp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Io(e,null,i,t):zn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),q0(n,e,i,r,t);case 7:return zn(n,e,e.pendingProps,t),e.child;case 8:return zn(n,e,e.pendingProps.children,t),e.child;case 12:return zn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Pt(du,i._currentValue),i._currentValue=o,s!==null)if(Oi(s.value,o)){if(s.children===r.children&&!Kn.current){e=xr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var c=a.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=dr(-1,t&-t),c.tag=2;var l=s.updateQueue;if(l!==null){l=l.shared;var u=l.pending;u===null?c.next=c:(c.next=u.next,u.next=c),l.pending=c}}s.lanes|=t,c=s.alternate,c!==null&&(c.lanes|=t),ld(s.return,t,e),a.lanes|=t;break}c=c.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(De(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),ld(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}zn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,To(e,t),r=vi(r),i=i(r),e.flags|=1,zn(n,e,i,t),e.child;case 14:return i=e.type,r=Ci(i,e.pendingProps),r=Ci(i.type,r),Y0(n,e,i,r,t);case 15:return kx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),Hc(n,e),e.tag=1,Zn(i)?(n=!0,uu(e)):n=!1,To(e,t),Fx(e,i,r),ud(e,i,r,t),dd(null,e,i,!0,n,t);case 19:return Wx(n,e,t);case 22:return Bx(n,e,t)}throw Error(De(156,e.tag))};function o_(n,e){return Ny(n,e)}function HS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(n,e,t,i){return new HS(n,e,t,i)}function hm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function GS(n){if(typeof n=="function")return hm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Pp)return 11;if(n===Lp)return 14}return 2}function Yr(n,e){var t=n.alternate;return t===null?(t=pi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Wc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")hm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case ao:return _s(t.children,r,s,e);case Cp:o=8,r|=8;break;case Df:return n=pi(12,t,e,r|2),n.elementType=Df,n.lanes=s,n;case Uf:return n=pi(13,t,e,r),n.elementType=Uf,n.lanes=s,n;case Ff:return n=pi(19,t,e,r),n.elementType=Ff,n.lanes=s,n;case gy:return Yu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case py:o=10;break e;case my:o=9;break e;case Pp:o=11;break e;case Lp:o=14;break e;case Pr:o=16,i=null;break e}throw Error(De(130,n==null?n:typeof n,""))}return e=pi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function _s(n,e,t,i){return n=pi(7,n,i,e),n.lanes=t,n}function Yu(n,e,t,i){return n=pi(22,n,i,e),n.elementType=gy,n.lanes=t,n.stateNode={isHidden:!1},n}function Ch(n,e,t){return n=pi(6,n,null,e),n.lanes=t,n}function Ph(n,e,t){return e=pi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function VS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=uh(0),this.expirationTimes=uh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function fm(n,e,t,i,r,s,o,a,c){return n=new VS(n,e,t,a,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=pi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Kp(s),n}function WS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:oo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function a_(n){if(!n)return Zr;n=n._reactInternals;e:{if(Ns(n)!==n||n.tag!==1)throw Error(De(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(De(171))}if(n.tag===1){var t=n.type;if(Zn(t))return ax(n,t,e)}return e}function l_(n,e,t,i,r,s,o,a,c){return n=fm(t,i,!0,n,r,s,o,a,c),n.context=a_(null),t=n.current,i=kn(),r=qr(t),s=dr(i,r),s.callback=e??null,Wr(t,s,r),n.current.lanes=r,ml(n,r,i),Jn(n,i),n}function $u(n,e,t,i){var r=e.current,s=kn(),o=qr(r);return t=a_(t),e.context===null?e.context=t:e.pendingContext=t,e=dr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Wr(r,e,o),n!==null&&(Ui(n,r,o,s),zc(n,r,o)),o}function wu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function sg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function dm(n,e){sg(n,e),(n=n.alternate)&&sg(n,e)}function XS(){return null}var c_=typeof reportError=="function"?reportError:function(n){console.error(n)};function pm(n){this._internalRoot=n}Ku.prototype.render=pm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(De(409));$u(n,e,null,null)};Ku.prototype.unmount=pm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;bs(function(){$u(null,n,null,null)}),e[vr]=null}};function Ku(n){this._internalRoot=n}Ku.prototype.unstable_scheduleHydration=function(n){if(n){var e=By();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Nr.length&&e!==0&&e<Nr[t].priority;t++);Nr.splice(t,0,n),t===0&&Gy(n)}};function mm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Zu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function og(){}function qS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var l=wu(o);s.call(l)}}var o=l_(e,i,n,0,null,!1,!1,"",og);return n._reactRootContainer=o,n[vr]=o.current,Ya(n.nodeType===8?n.parentNode:n),bs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var l=wu(c);a.call(l)}}var c=fm(n,0,!1,null,null,!1,!1,"",og);return n._reactRootContainer=c,n[vr]=c.current,Ya(n.nodeType===8?n.parentNode:n),bs(function(){$u(e,c,t,i)}),c}function Ju(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var c=wu(o);a.call(c)}}$u(e,o,n,r)}else o=qS(t,e,n,r,i);return wu(o)}zy=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=xa(e.pendingLanes);t!==0&&(Dp(e,t|1),Jn(e,Xt()),!(Mt&6)&&(Uo=Xt()+500,ts()))}break;case 13:bs(function(){var i=yr(n,1);if(i!==null){var r=kn();Ui(i,n,1,r)}}),dm(n,1)}};Up=function(n){if(n.tag===13){var e=yr(n,134217728);if(e!==null){var t=kn();Ui(e,n,134217728,t)}dm(n,134217728)}};ky=function(n){if(n.tag===13){var e=qr(n),t=yr(n,e);if(t!==null){var i=kn();Ui(t,n,e,i)}dm(n,e)}};By=function(){return Tt};Hy=function(n,e){var t=Tt;try{return Tt=n,e()}finally{Tt=t}};qf=function(n,e,t){switch(e){case"input":if(kf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Hu(i);if(!r)throw Error(De(90));yy(i),kf(i,r)}}}break;case"textarea":_y(n,t);break;case"select":e=t.value,e!=null&&Mo(n,!!t.multiple,e,!1)}};Ay=lm;Ry=bs;var YS={usingClientEntryPoint:!1,Events:[vl,ho,Hu,Ty,by,lm]},ta={findFiberByHostInstance:gs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$S={bundleType:ta.bundleType,version:ta.version,rendererPackageName:ta.rendererPackageName,rendererConfig:ta.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Mr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Ly(n),n===null?null:n.stateNode},findFiberByHostInstance:ta.findFiberByHostInstance||XS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vl.isDisabled&&Vl.supportsFiber)try{Ou=Vl.inject($S),Zi=Vl}catch{}}li.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=YS;li.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!mm(e))throw Error(De(200));return WS(n,e,null,t)};li.createRoot=function(n,e){if(!mm(n))throw Error(De(299));var t=!1,i="",r=c_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=fm(n,1,!1,null,null,t,!1,i,r),n[vr]=e.current,Ya(n.nodeType===8?n.parentNode:n),new pm(e)};li.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(De(188)):(n=Object.keys(n).join(","),Error(De(268,n)));return n=Ly(e),n=n===null?null:n.stateNode,n};li.flushSync=function(n){return bs(n)};li.hydrate=function(n,e,t){if(!Zu(e))throw Error(De(200));return Ju(null,n,e,!0,t)};li.hydrateRoot=function(n,e,t){if(!mm(n))throw Error(De(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=c_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=l_(e,null,n,1,t??null,r,!1,s,o),n[vr]=e.current,Ya(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Ku(e)};li.render=function(n,e,t){if(!Zu(e))throw Error(De(200));return Ju(null,n,e,!1,t)};li.unmountComponentAtNode=function(n){if(!Zu(n))throw Error(De(40));return n._reactRootContainer?(bs(function(){Ju(null,null,n,!1,function(){n._reactRootContainer=null,n[vr]=null})}),!0):!1};li.unstable_batchedUpdates=lm;li.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Zu(t))throw Error(De(200));if(n==null||n._reactInternals===void 0)throw Error(De(38));return Ju(n,e,t,!1,i)};li.version="18.3.1-next-f1338f8080-20240426";function u_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u_)}catch(n){console.error(n)}}u_(),uy.exports=li;var KS=uy.exports,h_,ag=KS;h_=ag.createRoot,ag.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gm="187",ZS=0,lg=1,JS=2,Xc=1,f_=2,Ma=3,As=0,An=1,cn=2,Ms=0,Fa=1,Rn=2,cg=3,ug=4,QS=5,so=100,jS=101,ew=102,tw=103,nw=104,iw=200,rw=201,sw=202,ow=203,d_=204,p_=205,aw=206,lw=207,cw=208,uw=209,hw=210,fw=211,dw=212,pw=213,mw=214,Td=0,bd=1,Ad=2,nl=3,Rd=4,Cd=5,Pd=6,Ld=7,Qu=0,gw=1,vw=2,pr=0,vm=1,ym=2,xm=3,ju=4,_m=5,Mm=6,Sm=7,m_=300,Fo=301,il=302,Lh=303,Ih=304,rl=1e3,hr=1001,Id=1002,mn=1003,yw=1004,Wl=1005,$n=1006,Nh=1007,zr=1008,ii=1009,g_=1010,v_=1011,sl=1012,wm=1013,Qi=1014,Ii=1015,Bn=1016,Em=1017,Tm=1018,Oo=1020,y_=35902,x_=35899,__=1021,M_=1022,$i=1023,Jr=1026,kr=1027,bm=1028,Am=1029,Rs=1030,Rm=1031,Cm=1033,qc=33776,Yc=33777,$c=33778,Kc=33779,Nd=35840,Dd=35841,Ud=35842,Fd=35843,Od=36196,zd=37492,kd=37496,Bd=37488,Hd=37489,Eu=37490,Gd=37491,Vd=37808,Wd=37809,Xd=37810,qd=37811,Yd=37812,$d=37813,Kd=37814,Zd=37815,Jd=37816,Qd=37817,jd=37818,ep=37819,tp=37820,np=37821,ip=36492,rp=36494,sp=36495,op=36283,ap=36284,Tu=36285,lp=36286,xw=3200,zo=0,_w=1,Ur="",ni="srgb",bu="srgb-linear",Au="linear",Et="srgb",Dh=7680,Mw=519,Sw=512,ww=513,Ew=514,S_=515,Tw=516,bw=517,w_=518,E_=519,T_=35044,Uh=35048,hg="300 es",Ni=2e3,ol=2001;function Aw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ru(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rw(){const n=Ru("canvas");return n.style.display="block",n}const fg={};function Cu(...n){const e="THREE."+n.shift();console.log(e,...n)}function b_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=b_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=b_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Zc(...n){const e=n.join(" ");e in fg||(fg[e]=!0,nt(...n))}function Cw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Pw={[Td]:Td,[Ad]:Pd,[Rd]:Rd,[nl]:Cd,[bd]:bd,[Pd]:Ad,[Ld]:Ld,[Cd]:nl};class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=Math.PI/180,Pu=180/Math.PI;function ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Lw(n,e){return(n%e+e)%e}function Oh(n,e,t){return(1-t)*n+t*e}function Iw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function eh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function A_(n,e){if(e.constructor===Float32Array)return n;const t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function R_(n,e){if(e.constructor===Float32Array)return n;const t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ym=class Ym{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ym.prototype.isVector2=!0;let be=Ym;class is{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(d!==x||c!==h||l!==p||u!==g){let m=c*h+l*p+u*g+d*x;m<0&&(h=-h,p=-p,g=-g,x=-x,m=-m);let f=1-a;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);f=Math.sin(f*v)/M,a=Math.sin(a*v)/M,c=c*f+h*a,l=l*f+p*a,u=u*f+g*a,d=d*f+x*a}else{c=c*f+h*a,l=l*f+p*a,u=u*f+g*a,d=d*f+x*a;const v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*d+c*p-l*h,e[t+1]=c*g+u*h+l*d-a*p,e[t+2]=l*g+u*p+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),h=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $m=class $m{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$m.prototype.isVector3=!0;let z=$m;const zh=new z,dg=new is,Km=class Km{constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],x=r[0],m=r[3],f=r[6],v=r[1],M=r[4],_=r[7],w=r[2],E=r[5],y=r[8];return s[0]=o*x+a*v+c*w,s[3]=o*m+a*M+c*E,s[6]=o*f+a*_+c*y,s[1]=l*x+u*v+d*w,s[4]=l*m+u*M+d*E,s[7]=l*f+u*_+d*y,s[2]=h*x+p*v+g*w,s[5]=h*m+p*M+g*E,s[8]=h*f+p*_+g*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,p=l*s-o*c,g=t*d+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Zc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return Zc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return Zc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Km.prototype.isMatrix3=!0;let st=Km;const kh=new st,pg=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mg=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nw(){const n={enabled:!0,workingColorSpace:bu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=Ao(r.r),r.g=Ao(r.g),r.b=Ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ur?Au:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bu]:{primaries:e,whitePoint:i,transfer:Au,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}const mt=Nw();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bs;class Dw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=Ru("canvas")),Bs.width=e.width,Bs.height=e.height;const r=Bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ru("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uw=0;class Pm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Bh(r[o].image)):s.push(Bh(r[o]))}else s=Bh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let Fw=0;const Hh=new z;class Cn extends Ds{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,i=hr,r=hr,s=$n,o=zr,a=$i,c=ii,l=Cn.DEFAULT_ANISOTROPY,u=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fw++}),this.uuid=ns(),this.name="",this.source=new Pm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==m_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rl:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Id:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rl:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Id:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=m_;Cn.DEFAULT_ANISOTROPY=1;const Zm=class Zm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,_=(p+1)/2,w=(f+1)/2,E=(u+h)/4,y=(d+x)/4,S=(g+m)/4;return M>_&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=y/i):_>w?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=y/s,r=S/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zm.prototype.isVector4=!0;let zt=Zm;class Ow extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends Ow{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class C_ extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zw extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Uu=class Uu{constructor(e,t,i,r,s,o,a,c,l,u,d,h,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,h,p,g,x,m)}set(e,t,i,r,s,o,a,c,l,u,d,h,p,g,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,p=c*d,g=l*u,x=l*d;t[0]=h+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,p=c*d,g=l*u,x=l*d;t[0]=h-x*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,p=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=h-x*d}else if(e.order==="XZY"){const h=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kw,e,Bw)}lookAt(e,t,i){const r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),wr.crossVectors(i,jn),wr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),wr.crossVectors(i,jn)),wr.normalize(),Xl.crossVectors(jn,wr),r[0]=wr.x,r[4]=Xl.x,r[8]=jn.x,r[1]=wr.y,r[5]=Xl.y,r[9]=jn.y,r[2]=wr.z,r[6]=Xl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],v=i[3],M=i[7],_=i[11],w=i[15],E=r[0],y=r[4],S=r[8],R=r[12],A=r[1],N=r[5],G=r[9],X=r[13],O=r[2],q=r[6],W=r[10],D=r[14],k=r[3],L=r[7],P=r[11],$=r[15];return s[0]=o*E+a*A+c*O+l*k,s[4]=o*y+a*N+c*q+l*L,s[8]=o*S+a*G+c*W+l*P,s[12]=o*R+a*X+c*D+l*$,s[1]=u*E+d*A+h*O+p*k,s[5]=u*y+d*N+h*q+p*L,s[9]=u*S+d*G+h*W+p*P,s[13]=u*R+d*X+h*D+p*$,s[2]=g*E+x*A+m*O+f*k,s[6]=g*y+x*N+m*q+f*L,s[10]=g*S+x*G+m*W+f*P,s[14]=g*R+x*X+m*D+f*$,s[3]=v*E+M*A+_*O+w*k,s[7]=v*y+M*N+_*q+w*L,s[11]=v*S+M*G+_*W+w*P,s[15]=v*R+M*X+_*D+w*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15],v=c*p-l*h,M=a*p-l*d,_=a*h-c*d,w=o*p-l*u,E=o*h-c*u,y=o*d-a*u;return t*(x*v-m*M+f*_)-i*(g*v-m*w+f*E)+r*(g*M-x*w+f*y)-s*(g*_-x*E+m*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],v=t*a-i*o,M=t*c-r*o,_=t*l-s*o,w=i*c-r*a,E=i*l-s*a,y=r*l-s*c,S=u*x-d*g,R=u*m-h*g,A=u*f-p*g,N=d*m-h*x,G=d*f-p*x,X=h*f-p*m,O=v*X-M*G+_*N+w*A-E*R+y*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/O;return e[0]=(a*X-c*G+l*N)*q,e[1]=(r*G-i*X-s*N)*q,e[2]=(x*y-m*E+f*w)*q,e[3]=(h*E-d*y-p*w)*q,e[4]=(c*A-o*X-l*R)*q,e[5]=(t*X-r*A+s*R)*q,e[6]=(m*_-g*y-f*M)*q,e[7]=(u*y-h*_+p*M)*q,e[8]=(o*G-a*A+l*S)*q,e[9]=(i*A-t*G-s*S)*q,e[10]=(g*E-x*_+f*v)*q,e[11]=(d*_-u*E-p*v)*q,e[12]=(a*R-o*N-c*S)*q,e[13]=(t*N-i*R+r*S)*q,e[14]=(x*M-g*w-m*v)*q,e[15]=(u*w-d*M+h*v)*q,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,p=s*u,g=s*d,x=o*u,m=o*d,f=a*d,v=c*l,M=c*u,_=c*d,w=i.x,E=i.y,y=i.z;return r[0]=(1-(x+f))*w,r[1]=(p+_)*w,r[2]=(g-M)*w,r[3]=0,r[4]=(p-_)*E,r[5]=(1-(h+f))*E,r[6]=(m+v)*E,r[7]=0,r[8]=(g+M)*y,r[9]=(m-v)*y,r[10]=(1-(h+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Hs.set(r[0],r[1],r[2]).length();const a=Hs.set(r[4],r[5],r[6]).length(),c=Hs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ti.copy(this);const l=1/o,u=1/a,d=1/c;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=d,Ti.elements[9]*=d,Ti.elements[10]*=d,t.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Ni,c=!1){const l=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Ni)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ol)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ni,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Ni)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ol)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Uu.prototype.isMatrix4=!0;let wt=Uu;const Hs=new z,Ti=new wt,kw=new z(0,0,0),Bw=new z(1,1,1),wr=new z,Xl=new z,jn=new z,gg=new wt,vg=new is;class xi{constructor(e=0,t=0,i=0,r=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vg.setFromEuler(this),this.setFromQuaternion(vg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class P_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hw=0;const yg=new z,Gs=new is,nr=new wt,ql=new z,na=new z,Gw=new z,Vw=new is,xg=new z(1,0,0),_g=new z(0,1,0),Mg=new z(0,0,1),Sg={type:"added"},Ww={type:"removed"},Vs={type:"childadded",child:null},Gh={type:"childremoved",child:null};class Wt extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hw++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new z,t=new xi,i=new is,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new st}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new P_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(xg,e)}rotateY(e){return this.rotateOnAxis(_g,e)}rotateZ(e){return this.rotateOnAxis(Mg,e)}translateOnAxis(e,t){return yg.copy(e).applyQuaternion(this.quaternion),this.position.add(yg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xg,e)}translateY(e){return this.translateOnAxis(_g,e)}translateZ(e){return this.translateOnAxis(Mg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ql.copy(e):ql.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(na,ql,this.up):nr.lookAt(ql,na,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Gs.setFromRotationMatrix(nr),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sg),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ww),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sg),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Gw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Vw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Wt.DEFAULT_UP=new z(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class si extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xw={type:"move"};class Vh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xw)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const L_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function Wh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=Lw(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Wh(o,s,e+1/3),this.g=Wh(o,s,e),this.b=Wh(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function i(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const i=L_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return mt.workingToColorSpace(wn.copy(this),e),Math.round(dt(wn.r*255,0,255))*65536+Math.round(dt(wn.g*255,0,255))*256+Math.round(dt(wn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(wn.copy(this),t);const i=wn.r,r=wn.g,s=wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ni){mt.workingToColorSpace(wn.copy(this),e);const t=wn.r,i=wn.g,r=wn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+t,Er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Er),e.getHSL(Yl);const i=Oh(Er.h,Yl.h,t),r=Oh(Er.s,Yl.s,t),s=Oh(Er.l,Yl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new $e;$e.NAMES=L_;class Lm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new Lm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Im extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bi=new z,ir=new z,Xh=new z,rr=new z,Ws=new z,Xs=new z,wg=new z,qh=new z,Yh=new z,$h=new z,Kh=new zt,Zh=new zt,Jh=new zt;class di{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bi.subVectors(e,t),r.cross(bi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bi.subVectors(r,t),ir.subVectors(i,t),Xh.subVectors(e,t);const o=bi.dot(bi),a=bi.dot(ir),c=bi.dot(Xh),l=ir.dot(ir),u=ir.dot(Xh),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,rr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,rr.x),c.addScaledVector(o,rr.y),c.addScaledVector(a,rr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Kh.setScalar(0),Zh.setScalar(0),Jh.setScalar(0),Kh.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,i),Jh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Kh,s.x),o.addScaledVector(Zh,s.y),o.addScaledVector(Jh,s.z),o}static isFrontFacing(e,t,i,r){return bi.subVectors(i,t),ir.subVectors(e,t),bi.cross(ir).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),bi.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return di.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ws.subVectors(r,i),Xs.subVectors(s,i),qh.subVectors(e,i);const c=Ws.dot(qh),l=Xs.dot(qh);if(c<=0&&l<=0)return t.copy(i);Yh.subVectors(e,r);const u=Ws.dot(Yh),d=Xs.dot(Yh);if(u>=0&&d<=u)return t.copy(r);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(Ws,o);$h.subVectors(e,s);const p=Ws.dot($h),g=Xs.dot($h);if(g>=0&&p<=g)return t.copy(s);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Xs,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return wg.subVectors(s,r),a=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(wg,a);const f=1/(m+x+h);return o=x*f,a=h*f,t.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class rs{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$l.copy(i.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Kl.subVectors(this.max,ia),qs.subVectors(e.a,ia),Ys.subVectors(e.b,ia),$s.subVectors(e.c,ia),Tr.subVectors(Ys,qs),br.subVectors($s,Ys),os.subVectors(qs,$s);let t=[0,-Tr.z,Tr.y,0,-br.z,br.y,0,-os.z,os.y,Tr.z,0,-Tr.x,br.z,0,-br.x,os.z,0,-os.x,-Tr.y,Tr.x,0,-br.y,br.x,0,-os.y,os.x,0];return!Qh(t,qs,Ys,$s,Kl)||(t=[1,0,0,0,1,0,0,0,1],!Qh(t,qs,Ys,$s,Kl))?!1:(Zl.crossVectors(Tr,br),t=[Zl.x,Zl.y,Zl.z],Qh(t,qs,Ys,$s,Kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const sr=[new z,new z,new z,new z,new z,new z,new z,new z],Ai=new z,$l=new rs,qs=new z,Ys=new z,$s=new z,Tr=new z,br=new z,os=new z,ia=new z,Kl=new z,Zl=new z,as=new z;function Qh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){as.fromArray(n,s);const a=r.x*Math.abs(as.x)+r.y*Math.abs(as.y)+r.z*Math.abs(as.z),c=e.dot(as),l=t.dot(as),u=i.dot(as);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Zt=new z,Jl=new be;let qw=0;class nn extends Ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=T_,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):A_(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):R_(e,this.array)}}class I_ extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class N_ extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class gt extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Yw=new rs,ra=new z,jh=new z;class Us{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Yw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);const t=ra.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ra,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(jh)),this.expandByPoint(ra.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $w=0;const ui=new wt,ef=new Wt,Ks=new z,ei=new rs,sa=new rs,an=new z;class Gt extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$w++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Aw(e)?N_:I_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return ef.lookAt(e),ef.updateMatrix(),this.applyMatrix4(ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(ei.min,sa.min),ei.expandByPoint(an),an.addVectors(ei.max,sa.max),ei.expandByPoint(an)):(ei.expandByPoint(sa.min),ei.expandByPoint(sa.max))}ei.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)an.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(e,l),an.add(Ks)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new z,c[R]=new z;const u=new z,d=new z,h=new z,p=new be,g=new be,x=new be,m=new z,f=new z;function v(R,A,N){l[R]=l[A]=l[N]=1,u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),h.fromBufferAttribute(i,N),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,A),x.fromBufferAttribute(s,N),d.sub(u),h.sub(u),g.sub(p),x.sub(p);const G=1/(g.x*x.y-x.x*g.y);isFinite(G)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(G),f.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(G),a[R].add(m),a[A].add(m),a[N].add(m),c[R].add(f),c[A].add(f),c[N].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,A=M.length;R<A;++R){const N=M[R],G=N.start,X=N.count;for(let O=G,q=G+X;O<q;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const _=new z,w=new z,E=new z,y=new z;function S(R){E.fromBufferAttribute(r,R),y.copy(E);const A=a[R];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(y,A);const G=w.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,G)}for(let R=0,A=i.count;R<A;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new z,s=new z,o=new z,a=new z,c=new z,l=new z,u=new z,d=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new nn(h,u,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){const h=l[u],p=e(h,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=T_,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Eg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Eg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Eg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ns()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Un=new z;class Lu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?eh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Cu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Lu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):A_(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):R_(e,this.data.array)}}const tf=new z,Zw=new z,Jw=new st;class Ir{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=tf.subVectors(i,t).cross(Zw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(tf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Jw.getNormalMatrix(e),r=this.coplanarPoint(tf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Qw=0;class zi extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qw++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Fa,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=d_,this.blendDst=p_,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=nl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dh,this.stencilZFail=Dh,this.stencilZPass=Dh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ir().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qr extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Zs;const oa=new z,Js=new z,Qs=new z,js=new be,aa=new be,D_=new wt,Ql=new z,la=new z,jl=new z,Tg=new be,nf=new be,bg=new be;class Cs extends Wt{constructor(e=new Qr){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Kw(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Lu(i,3,0,!1)),Zs.setAttribute("uv",new Lu(i,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),D_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Qs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ec(Ql.set(-.5,-.5,0),Qs,o,Js,r,s),ec(la.set(.5,-.5,0),Qs,o,Js,r,s),ec(jl.set(.5,.5,0),Qs,o,Js,r,s),Tg.set(0,0),nf.set(1,0),bg.set(1,1);let a=e.ray.intersectTriangle(Ql,la,jl,!1,oa);if(a===null&&(ec(la.set(-.5,.5,0),Qs,o,Js,r,s),nf.set(0,1),a=e.ray.intersectTriangle(Ql,jl,la,!1,oa),a===null))return;const c=e.ray.origin.distanceTo(oa);c<e.near||c>e.far||t.push({distance:c,point:oa.clone(),uv:di.getInterpolation(oa,Ql,la,jl,Tg,nf,bg,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ec(n,e,t,i,r,s){js.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(aa.x=s*js.x-r*js.y,aa.y=r*js.x+s*js.y):aa.copy(js),n.copy(e),n.x+=aa.x,n.y+=aa.y,n.applyMatrix4(D_)}const or=new z,rf=new z,tc=new z,nc=new z;class Nm{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){rf.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),nc.copy(this.origin).sub(rf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(tc),a=nc.dot(this.direction),c=-nc.dot(tc),l=nc.lengthSq(),u=Math.abs(1-o*o);let d,h,p,g;if(u>0)if(d=o*c-a,h=o*a-c,g=s*u,d>=0)if(h>=-g)if(h<=g){const x=1/u;d*=x,h*=x,p=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(rf).addScaledVector(tc,h),p}intersectSphere(e,t){if(e.radius<0)return null;or.subVectors(e.center,this.origin);const i=or.dot(this.direction),r=or.dot(or)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,f=i.x-o.x,v=i.y-o.y,M=i.z-o.z,_=Math.abs(c),w=Math.abs(l),E=Math.abs(u);let y,S,R,A,N,G,X,O,q,W,D,k;if(_>=w&&_>=E?(R=c,G=d,q=g,k=f,c>=0?(y=l,S=u,A=h,N=p,X=x,O=m,W=v,D=M):(y=u,S=l,A=p,N=h,X=m,O=x,W=M,D=v)):w>=E?(R=l,G=h,q=x,k=v,l>=0?(y=u,S=c,A=p,N=d,X=m,O=g,W=M,D=f):(y=c,S=u,A=d,N=p,X=g,O=m,W=f,D=M)):(R=u,G=p,q=m,k=M,u>=0?(y=c,S=l,A=d,N=h,X=g,O=x,W=f,D=v):(y=l,S=c,A=h,N=d,X=x,O=g,W=v,D=f)),R===0)return null;const L=y/R,P=S/R,$=1/R,K=A-L*G,xe=N-P*G,j=X-L*q,me=O-P*q,Ee=W-L*k,Ae=D-P*k,ve=Ee*me-Ae*j,Be=K*Ae-xe*Ee,at=j*xe-me*K;if(r){if(ve<0||Be<0||at<0)return null}else if((ve<0||Be<0||at<0)&&(ve>0||Be>0||at>0))return null;const ne=ve+Be+at;if(ne===0)return null;const Te=$*(ve*G+Be*q+at*k);return(ne>0?Te<0:Te>0)?null:this.at(Te/ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ps extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ag=new wt,ls=new Nm,ic=new Us,Rg=new z,rc=new z,sc=new z,oc=new z,sf=new z,ac=new z,Cg=new z,lc=new z;class et extends Wt{constructor(e=new Gt,t=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ac.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],d=s[c];u!==0&&(sf.fromBufferAttribute(d,e),o?ac.addScaledVector(sf,u):ac.addScaledVector(sf.sub(t),u))}t.add(ac)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(s),ls.copy(e.ray).recast(e.near),!(ic.containsPoint(ls.origin)===!1&&(ls.intersectSphere(ic,Rg)===null||ls.origin.distanceToSquared(Rg)>(e.far-e.near)**2))&&(Ag.copy(s).invert(),ls.copy(e.ray).applyMatrix4(Ag),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,w=M;_<w;_+=3){const E=a.getX(_),y=a.getX(_+1),S=a.getX(_+2);r=cc(this,f,e,i,l,u,d,E,y,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);r=cc(this,o,e,i,l,u,d,v,M,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,w=M;_<w;_+=3){const E=_,y=_+1,S=_+2;r=cc(this,f,e,i,l,u,d,E,y,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const v=m,M=m+1,_=m+2;r=cc(this,o,e,i,l,u,d,v,M,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function jw(n,e,t,i,r,s,o,a){let c;if(e.side===An?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===As,a),c===null)return null;lc.copy(a),lc.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(lc);return l<t.near||l>t.far?null:{distance:l,point:lc.clone(),object:n}}function cc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,rc),n.getVertexPosition(c,sc),n.getVertexPosition(l,oc);const u=jw(n,e,t,i,rc,sc,oc,Cg);if(u){const d=new z;di.getBarycoord(Cg,rc,sc,oc,d),r&&(u.uv=di.getInterpolatedAttribute(r,a,c,l,d,new be)),s&&(u.uv1=di.getInterpolatedAttribute(s,a,c,l,d,new be)),o&&(u.normal=di.getInterpolatedAttribute(o,a,c,l,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new z,materialIndex:0};di.getNormal(rc,sc,oc,h.normal),u.face=h,u.barycoord=d}return u}class U_ extends Cn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=mn,u=mn,d,h){super(null,o,a,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pg extends nn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const eo=new wt,Lg=new wt,uc=[],Ig=new rs,eE=new wt,ca=new et,ua=new Us;class tE extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,eE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,eo),Ig.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(Ig)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,eo),ua.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),e.ray.intersectsSphere(ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,eo),Lg.multiplyMatrices(i,eo),ca.matrixWorld=Lg,ca.raycast(e,uc);for(let o=0,a=uc.length;o<a;o++){const c=uc[o];c.instanceId=s,c.object=this,t.push(c)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new U_(new Float32Array(r*this.count),r,this.count,bm,Ii));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cs=new Us,nE=new be(.5,.5),hc=new z;class al{constructor(e=new Ir,t=new Ir,i=new Ir,r=new Ir,s=new Ir,o=new Ir){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],p=s[7],g=s[8],x=s[9],m=s[10],f=s[11],v=s[12],M=s[13],_=s[14],w=s[15];if(r[0].setComponents(l-o,p-u,f-g,w-v).normalize(),r[1].setComponents(l+o,p+u,f+g,w+v).normalize(),r[2].setComponents(l+a,p+d,f+x,w+M).normalize(),r[3].setComponents(l-a,p-d,f-x,w-M).normalize(),i)r[4].setComponents(c,h,m,_).normalize(),r[5].setComponents(l-c,p-h,f-m,w-_).normalize();else if(r[4].setComponents(l-c,p-h,f-m,w-_).normalize(),t===Ni)r[5].setComponents(l+c,p+h,f+m,w+_).normalize();else if(t===ol)r[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);const t=nE.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(hc.x=r.normal.x>0?e.max.x:e.min.x,hc.y=r.normal.y>0?e.max.y:e.min.y,hc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ng=new wt;class Dm{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Ng.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new al),i[r].setFromProjectionMatrix(Ng,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new al),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Dm().copy(this)}}class F_ extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Iu=new z,Nu=new z,Dg=new wt,ha=new Nm,fc=new Us,of=new z,Ug=new z;class iE extends Wt{constructor(e=new Gt,t=new F_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Iu.fromBufferAttribute(t,r-1),Nu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Iu.distanceTo(Nu);e.setAttribute("lineDistance",new gt(i,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(r),fc.radius+=s,e.ray.intersectsSphere(fc)===!1)return;Dg.copy(r).invert(),ha.copy(e.ray).applyMatrix4(Dg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){const f=u.getX(x),v=u.getX(x+1),M=dc(this,e,ha,c,f,v,x);M&&t.push(M)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(p),f=dc(this,e,ha,c,x,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){const f=dc(this,e,ha,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){const x=dc(this,e,ha,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function dc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Iu.fromBufferAttribute(a,r),Nu.fromBufferAttribute(a,s),t.distanceSqToSegment(Iu,Nu,of,Ug)>i)return;of.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(of);if(!(l<e.near||l>e.far))return{distance:l,point:Ug.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Fg=new z,Og=new z;class O_ extends iE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Fg.fromBufferAttribute(t,r),Og.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Fg.distanceTo(Og);e.setAttribute("lineDistance",new gt(i,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class z_ extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zg=new wt,cp=new Nm,pc=new Us,mc=new z;class k_ extends Wt{constructor(e=new Gt,t=new z_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),pc.radius+=s,e.ray.intersectsSphere(pc)===!1)return;zg.copy(r).invert(),cp.copy(e.ray).applyMatrix4(zg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,x=p;g<x;g++){const m=l.getX(g);mc.fromBufferAttribute(d,m),kg(mc,m,c,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=h,x=p;g<x;g++)mc.fromBufferAttribute(d,g),kg(mc,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function kg(n,e,t,i,r,s,o){const a=cp.distanceSqToPoint(n);if(a<t){const c=new z;cp.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class B_ extends Cn{constructor(e=[],t=Fo,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rE extends Cn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ko extends Cn{constructor(e,t,i=Qi,r,s,o,a=mn,c=mn,l,u=Jr,d=1){if(u!==Jr&&u!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class H_ extends ko{constructor(e,t=Qi,i=Fo,r,s,o=mn,a=mn,c,l=Jr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class G_ extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mi extends Gt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function g(x,m,f,v,M,_,w,E,y,S,R){const A=_/y,N=w/S,G=_/2,X=w/2,O=E/2,q=y+1,W=S+1;let D=0,k=0;const L=new z;for(let P=0;P<W;P++){const $=P*N-X;for(let K=0;K<q;K++){const xe=K*A-G;L[x]=xe*v,L[m]=$*M,L[f]=O,l.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[f]=E>0?1:-1,u.push(L.x,L.y,L.z),d.push(K/y),d.push(1-P/S),D+=1}}for(let P=0;P<S;P++)for(let $=0;$<y;$++){const K=h+$+q*P,xe=h+$+q*(P+1),j=h+($+1)+q*(P+1),me=h+($+1)+q*P;c.push(K,xe,me),c.push(xe,j,me),k+=6}a.addGroup(p,k,R),p+=k,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class th extends Gt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=t/2,d=Math.PI/2*e,h=t,p=2*d+h,g=i*2+s,x=r+1,m=new z,f=new z;for(let v=0;v<=g;v++){let M=0,_=0,w=0,E=0;if(v<=i){const R=v/i,A=R*Math.PI/2;_=-u-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),M=R*d}else if(v<=i+s){const R=(v-i)/s;_=-u+R*t,w=e,E=0,M=d+R*h}else{const R=(v-i-s)/i,A=R*Math.PI/2;_=u+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),M=d+h+R*d}const y=Math.max(0,Math.min(1,M/p));let S=0;v===0?S=.5/r:v===g&&(S=-.5/r);for(let R=0;R<=r;R++){const A=R/r,N=A*Math.PI*2,G=Math.sin(N),X=Math.cos(N);f.x=-w*X,f.y=_,f.z=w*G,a.push(f.x,f.y,f.z),m.set(-w*X,E,w*G),m.normalize(),c.push(m.x,m.y,m.z),l.push(A+S,y)}if(v>0){const R=(v-1)*x;for(let A=0;A<r;A++){const N=R+A,G=R+A+1,X=v*x+A,O=v*x+A+1;o.push(N,G,X),o.push(G,O,X)}}}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new th(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class xl extends Gt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new z,u=new be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class _i extends Gt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],p=[];let g=0;const x=[],m=i/2;let f=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(p,2));function v(){const _=new z,w=new z;let E=0;const y=(t-e)/i;for(let S=0;S<=s;S++){const R=[],A=S/s,N=A*(t-e)+e;for(let G=0;G<=r;G++){const X=G/r,O=X*c+a,q=Math.sin(O),W=Math.cos(O);w.x=N*q,w.y=-A*i+m,w.z=N*W,d.push(w.x,w.y,w.z),_.set(q,y,W).normalize(),h.push(_.x,_.y,_.z),p.push(X,1-A),R.push(g++)}x.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const A=x[R][S],N=x[R+1][S],G=x[R+1][S+1],X=x[R][S+1];(e>0||R!==0)&&(u.push(A,N,X),E+=3),(t>0||R!==s-1)&&(u.push(N,G,X),E+=3)}l.addGroup(f,E,0),f+=E}function M(_){const w=g,E=new be,y=new z;let S=0;const R=_===!0?e:t,A=_===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,m*A,0),h.push(0,A,0),p.push(.5,.5),g++;const N=g;for(let G=0;G<=r;G++){const O=G/r*c+a,q=Math.cos(O),W=Math.sin(O);y.x=R*W,y.y=m*A,y.z=R*q,d.push(y.x,y.y,y.z),h.push(0,A,0),E.x=q*.5+.5,E.y=W*.5*A+.5,p.push(E.x,E.y),g++}for(let G=0;G<r;G++){const X=w+G,O=N+G;_===!0?u.push(O,O+1,X):u.push(O+1,O,X),S+=3}l.addGroup(f,S,_===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fs extends _i{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Fs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new be:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,r=[],s=[],o=[],a=new z,c=new wt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(dt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(dt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Um extends ji{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*d+this.aX,l=h*d+p*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class sE extends Um{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Fm(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Bg=new z,Hg=new z,af=new Fm,lf=new Fm,cf=new Fm;class oE extends ji{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Hg.subVectors(r[0],r[1]).add(r[0]),l=Hg);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Bg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Bg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),af.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,x,m),lf.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,x,m),cf.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(af.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),lf.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),cf.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(af.calc(c),lf.calc(c),cf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function aE(n,e){const t=1-n;return t*t*e}function lE(n,e){return 2*(1-n)*n*e}function cE(n,e){return n*n*e}function Oa(n,e,t,i){return aE(n,e)+lE(n,t)+cE(n,i)}function uE(n,e){const t=1-n;return t*t*t*e}function hE(n,e){const t=1-n;return 3*t*t*n*e}function fE(n,e){return 3*(1-n)*n*n*e}function dE(n,e){return n*n*n*e}function za(n,e,t,i,r){return uE(n,e)+hE(n,t)+fE(n,i)+dE(n,r)}class V_ extends ji{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(za(e,r.x,s.x,o.x,a.x),za(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pE extends ji{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(za(e,r.x,s.x,o.x,a.x),za(e,r.y,s.y,o.y,a.y),za(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class W_ extends ji{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mE extends ji{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class X_ extends ji{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Oa(e,r.x,s.x,o.x),Oa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gE extends ji{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Oa(e,r.x,s.x,o.x),Oa(e,r.y,s.y,o.y),Oa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class q_ extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Gg(a,c.x,l.x,u.x,d.x),Gg(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var up=Object.freeze({__proto__:null,ArcCurve:sE,CatmullRomCurve3:oE,CubicBezierCurve:V_,CubicBezierCurve3:pE,EllipseCurve:Um,LineCurve:W_,LineCurve3:mE,QuadraticBezierCurve:X_,QuadraticBezierCurve3:gE,SplineCurve:q_});class vE extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new up[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new up[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Vg extends vE{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new W_(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new X_(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new V_(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new q_(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){const l=new Um(e,t,i,r,s,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Y_ extends Vg{constructor(e){super(e),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Vg().fromJSON(r))}return this}}function yE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=$_(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=wE(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,d=c;for(let h=t;h<r;h+=t){const p=n[h],g=n[h+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>d&&(d=g)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return ll(s,o,t,a,c,l,0),o}function $_(n,e,t,i,r){let s;if(r===DE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Wg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Wg(o/i|0,n[o],n[o+1],s);return s&&Bo(s,s.next)&&(ul(s),s=s.next),s}function Ls(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Bo(t,t.next)||kt(t.prev,t,t.next)===0)){if(ul(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ll(n,e,t,i,r,s,o){if(!n)return;!o&&s&&RE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?_E(n,i,r,s):xE(n)){e.push(c.i,n.i,l.i),ul(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=ME(Ls(n),e),ll(n,e,t,i,r,s,2)):o===2&&SE(n,e,t,i,r,s):ll(Ls(n),e,t,i,r,s,1);break}}}function xE(n){const e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),d=Math.min(a,c,l),h=Math.max(r,s,o),p=Math.max(a,c,l);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=p&&Sa(r,a,s,c,o,l,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _E(n,e,t,i){const r=n.prev,s=n,o=n.next;if(kt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,d=s.y,h=o.y,p=Math.min(a,c,l),g=Math.min(u,d,h),x=Math.max(a,c,l),m=Math.max(u,d,h),f=hp(p,g,e,t,i),v=hp(x,m,e,t,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=f&&_&&_.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Sa(a,u,c,d,l,h,M.x,M.y)&&kt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Sa(a,u,c,d,l,h,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Sa(a,u,c,d,l,h,M.x,M.y)&&kt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Sa(a,u,c,d,l,h,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ME(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Bo(i,r)&&Z_(i,t,t.next,r)&&cl(i,r)&&cl(r,i)&&(e.push(i.i,t.i,r.i),ul(t),ul(t.next),t=n=r),t=t.next}while(t!==n);return Ls(t)}function SE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&LE(o,a)){let c=J_(o,a);o=Ls(o,o.next),c=Ls(c,c.next),ll(o,e,t,i,r,s,0),ll(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function wE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=$_(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(PE(l))}r.sort(EE);for(let s=0;s<r.length;s++)t=TE(r[s],t);return t}function EE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function TE(n,e){const t=bE(n,e);if(!t)return e;const i=J_(t,n);return Ls(i,i.next),Ls(t,t.next)}function bE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Bo(n,t))return t;do{if(Bo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&K_(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);cl(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&AE(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function AE(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function RE(n,e,t,i){let r=n;do r.z===0&&(r.z=hp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,CE(r)}function CE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function hp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function PE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function K_(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Sa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&K_(n,e,t,i,r,s,o,a)}function LE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!IE(n,e)&&(cl(n,e)&&cl(e,n)&&NE(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Bo(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Bo(n,e){return n.x===e.x&&n.y===e.y}function Z_(n,e,t,i){const r=vc(kt(n,e,t)),s=vc(kt(n,e,i)),o=vc(kt(t,i,n)),a=vc(kt(t,i,e));return!!(r!==s&&o!==a||r===0&&gc(n,t,e)||s===0&&gc(n,i,e)||o===0&&gc(t,n,i)||a===0&&gc(t,e,i))}function gc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function vc(n){return n>0?1:n<0?-1:0}function IE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Z_(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function cl(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function NE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function J_(n,e){const t=fp(n.i,n.x,n.y),i=fp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Wg(n,e,t,i){const r=fp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ul(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function DE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class UE{static triangulate(e,t,i=2){return yE(e,t,i)}}class xo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return xo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Xg(e),qg(i,e);let o=e.length;t.forEach(Xg);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,qg(i,t[c]);const a=UE.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Xg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function qg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Om extends Gt{constructor(e=new Y_([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:FE;let M,_=!1,w,E,y,S;if(f){M=f.getSpacedPoints(u),_=!0,h=!1;const J=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(u,J),E=new z,y=new z,S=new z}h||(m=0,p=0,g=0,x=0);const R=a.extractPoints(l);let A=R.shape;const N=R.holes;if(!xo.isClockWise(A)){A=A.reverse();for(let J=0,ie=N.length;J<ie;J++){const oe=N[J];xo.isClockWise(oe)&&(N[J]=oe.reverse())}}function X(J){const oe=10000000000000001e-36;let re=J[0];for(let ue=1;ue<=J.length;ue++){const ze=ue%J.length,Fe=J[ze],Ge=Fe.x-re.x,Ce=Fe.y-re.y,Ke=Ge*Ge+Ce*Ce,B=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(re.x),Math.abs(re.y)),Qe=oe*B*B;if(Ke<=Qe){J.splice(ze,1),ue--;continue}re=Fe}}X(A),N.forEach(X);const O=N.length,q=A;for(let J=0;J<O;J++){const ie=N[J];A=A.concat(ie)}function W(J,ie,oe){return ie||_t("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ie,oe)}const D=A.length;function k(J,ie,oe){let re,ue,ze;const Fe=J.x-ie.x,Ge=J.y-ie.y,Ce=oe.x-J.x,Ke=oe.y-J.y,B=Fe*Fe+Ge*Ge,Qe=Fe*Ke-Ge*Ce;if(Math.abs(Qe)>Number.EPSILON){const Ze=Math.sqrt(B),ut=Math.sqrt(Ce*Ce+Ke*Ke),Pe=ie.x-Ge/Ze,ht=ie.y+Fe/Ze,Oe=oe.x-Ke/ut,je=oe.y+Ce/ut,F=((Oe-Pe)*Ke-(je-ht)*Ce)/(Fe*Ke-Ge*Ce);re=Pe+Fe*F-J.x,ue=ht+Ge*F-J.y;const T=re*re+ue*ue;if(T<=2)return new be(re,ue);ze=Math.sqrt(T/2)}else{let Ze=!1;Fe>Number.EPSILON?Ce>Number.EPSILON&&(Ze=!0):Fe<-Number.EPSILON?Ce<-Number.EPSILON&&(Ze=!0):Math.sign(Ge)===Math.sign(Ke)&&(Ze=!0),Ze?(re=-Ge,ue=Fe,ze=Math.sqrt(B)):(re=Fe,ue=Ge,ze=Math.sqrt(B/2))}return new be(re/ze,ue/ze)}const L=[];for(let J=0,ie=q.length,oe=ie-1,re=J+1;J<ie;J++,oe++,re++)oe===ie&&(oe=0),re===ie&&(re=0),L[J]=k(q[J],q[oe],q[re]);const P=[];let $,K=L.concat();for(let J=0,ie=O;J<ie;J++){const oe=N[J];$=[];for(let re=0,ue=oe.length,ze=ue-1,Fe=re+1;re<ue;re++,ze++,Fe++)ze===ue&&(ze=0),Fe===ue&&(Fe=0),$[re]=k(oe[re],oe[ze],oe[Fe]);P.push($),K=K.concat($)}let xe;if(m===0)xe=xo.triangulateShape(q,N);else{const J=[],ie=[];for(let oe=0;oe<m;oe++){const re=oe/m,ue=p*Math.cos(re*Math.PI/2),ze=g*Math.sin(re*Math.PI/2)+x;for(let Fe=0,Ge=q.length;Fe<Ge;Fe++){const Ce=W(q[Fe],L[Fe],ze);Be(Ce.x,Ce.y,-ue),re===0&&J.push(Ce)}for(let Fe=0,Ge=O;Fe<Ge;Fe++){const Ce=N[Fe];$=P[Fe];const Ke=[];for(let B=0,Qe=Ce.length;B<Qe;B++){const Ze=W(Ce[B],$[B],ze);Be(Ze.x,Ze.y,-ue),re===0&&Ke.push(Ze)}re===0&&ie.push(Ke)}}xe=xo.triangulateShape(J,ie)}const j=xe.length,me=g+x;for(let J=0;J<D;J++){const ie=h?W(A[J],K[J],me):A[J];_?(y.copy(w.normals[0]).multiplyScalar(ie.x),E.copy(w.binormals[0]).multiplyScalar(ie.y),S.copy(M[0]).add(y).add(E),Be(S.x,S.y,S.z)):Be(ie.x,ie.y,0)}for(let J=1;J<=u;J++)for(let ie=0;ie<D;ie++){const oe=h?W(A[ie],K[ie],me):A[ie];_?(y.copy(w.normals[J]).multiplyScalar(oe.x),E.copy(w.binormals[J]).multiplyScalar(oe.y),S.copy(M[J]).add(y).add(E),Be(S.x,S.y,S.z)):Be(oe.x,oe.y,d/u*J)}for(let J=m-1;J>=0;J--){const ie=J/m,oe=p*Math.cos(ie*Math.PI/2),re=g*Math.sin(ie*Math.PI/2)+x;for(let ue=0,ze=q.length;ue<ze;ue++){const Fe=W(q[ue],L[ue],re);Be(Fe.x,Fe.y,d+oe)}for(let ue=0,ze=N.length;ue<ze;ue++){const Fe=N[ue];$=P[ue];for(let Ge=0,Ce=Fe.length;Ge<Ce;Ge++){const Ke=W(Fe[Ge],$[Ge],re);_?Be(Ke.x,Ke.y+M[u-1].y,M[u-1].x+oe):Be(Ke.x,Ke.y,d+oe)}}}Ee(),Ae();function Ee(){const J=r.length/3;if(h){let ie=0,oe=D*ie;for(let re=0;re<j;re++){const ue=xe[re];at(ue[2]+oe,ue[1]+oe,ue[0]+oe)}ie=u+m*2,oe=D*ie;for(let re=0;re<j;re++){const ue=xe[re];at(ue[0]+oe,ue[1]+oe,ue[2]+oe)}}else{for(let ie=0;ie<j;ie++){const oe=xe[ie];at(oe[2],oe[1],oe[0])}for(let ie=0;ie<j;ie++){const oe=xe[ie];at(oe[0]+D*u,oe[1]+D*u,oe[2]+D*u)}}i.addGroup(J,r.length/3-J,0)}function Ae(){const J=r.length/3;let ie=0;ve(q,ie),ie+=q.length;for(let oe=0,re=N.length;oe<re;oe++){const ue=N[oe];ve(ue,ie),ie+=ue.length}i.addGroup(J,r.length/3-J,1)}function ve(J,ie){let oe=J.length;for(;--oe>=0;){const re=oe;let ue=oe-1;ue<0&&(ue=J.length-1);for(let ze=0,Fe=u+m*2;ze<Fe;ze++){const Ge=D*ze,Ce=D*(ze+1),Ke=ie+re+Ge,B=ie+ue+Ge,Qe=ie+ue+Ce,Ze=ie+re+Ce;ne(Ke,B,Qe,Ze)}}}function Be(J,ie,oe){c.push(J),c.push(ie),c.push(oe)}function at(J,ie,oe){Te(J),Te(ie),Te(oe);const re=r.length/3,ue=v.generateTopUV(i,r,re-3,re-2,re-1);ye(ue[0]),ye(ue[1]),ye(ue[2])}function ne(J,ie,oe,re){Te(J),Te(ie),Te(re),Te(ie),Te(oe),Te(re);const ue=r.length/3,ze=v.generateSideWallUV(i,r,ue-6,ue-3,ue-2,ue-1);ye(ze[0]),ye(ze[1]),ye(ze[3]),ye(ze[1]),ye(ze[2]),ye(ze[3])}function Te(J){r.push(c[J*3+0]),r.push(c[J*3+1]),r.push(c[J*3+2])}function ye(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return OE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new up[r.type]().fromJSON(r)),new Om(i,e.options)}}const FE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new be(s,o),new be(a,c),new be(l,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-d),new be(h,1-g),new be(x,1-f)]:[new be(a,1-c),new be(u,1-d),new be(p,1-g),new be(m,1-f)]}};function OE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class _r extends Gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){const v=f*h-o;for(let M=0;M<l;M++){const _=M*d-s;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){const M=v+l*f,_=v+l*(f+1),w=v+1+l*(f+1),E=v+1+l*f;p.push(M,_,E),p.push(_,w,E)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.width,e.height,e.widthSegments,e.heightSegments)}}class qt extends Gt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new z,h=new z,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const v=[],M=f/i,_=o+M*a,w=e*Math.cos(_),E=Math.sqrt(e*e-w*w);let y=0;f===0&&o===0?y=.5/t:f===i&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const R=S/t,A=r+R*s;d.x=-E*Math.cos(A),d.y=w,d.z=E*Math.sin(A),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(R+y,1-M),v.push(l++)}u.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){const M=u[f][v+1],_=u[f][v],w=u[f+1][v],E=u[f+1][v+1];(f!==0||o>0)&&p.push(M,_,E),(f!==i-1||c<Math.PI)&&p.push(_,w,E)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zm extends Gt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const c=[],l=[],u=[],d=[],h=new z,p=new z,g=new z;for(let x=0;x<=i;x++){const m=o+x/i*a;for(let f=0;f<=r;f++){const v=f/r*s;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(p,h).normalize(),u.push(g.x,g.y,g.z),d.push(f/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){const f=(r+1)*x+m-1,v=(r+1)*(x-1)+m-1,M=(r+1)*(x-1)+m,_=(r+1)*x+m;c.push(f,v,_),c.push(v,M,_)}this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ho(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Yg(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Yg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function On(n){const e={};for(let t=0;t<n.length;t++){const i=Ho(n[t]);for(const r in i)e[r]=i[r]}return e}function Yg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Q_(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const hl={clone:Ho,merge:On};var kE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kE,this.fragmentShader=BE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(e.uniforms),this.uniformsGroups=zE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class j_ extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class St extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class HE extends zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Qu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $g extends zi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new $e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class GE extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Qu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class VE extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WE extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _l extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class e1 extends _l{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const uf=new wt,Kg=new z,Zg=new z;class km{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Kg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kg),Zg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===ol||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yc=new z,xc=new is,Hi=new z;class t1 extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,xc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,xc,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(yc,xc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,xc,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new z,Jg=new be,Qg=new be;class qn extends t1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pu*2*Math.atan(Math.tan(Fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,Jg,Qg),t.subVectors(Qg,Jg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class XE extends km{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Pu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class qE extends _l{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new XE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class YE extends km{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class n1 extends _l{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new YE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Bm extends t1{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $E extends km{constructor(){super(new Bm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dp extends _l{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new $E}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const to=-90,no=1;class pp extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qn(to,no,e,t);r.layers=this.layers,this.add(r);const s=new qn(to,no,e,t);s.layers=this.layers,this.add(s);const o=new qn(to,no,e,t);o.layers=this.layers,this.add(o);const a=new qn(to,no,e,t);a.layers=this.layers,this.add(a);const c=new qn(to,no,e,t);c.layers=this.layers,this.add(c);const l=new qn(to,no,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class KE extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class ZE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=JE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function JE(){this._document.hidden===!1&&this.reset()}function jg(n,e,t,i){const r=QE(i);switch(t){case __:return n*e;case bm:return n*e/r.components*r.byteLength;case Am:return n*e/r.components*r.byteLength;case Rs:return n*e*2/r.components*r.byteLength;case Rm:return n*e*2/r.components*r.byteLength;case M_:return n*e*3/r.components*r.byteLength;case $i:return n*e*4/r.components*r.byteLength;case Cm:return n*e*4/r.components*r.byteLength;case qc:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $c:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dd:case Fd:return Math.max(n,16)*Math.max(e,8)/4;case Nd:case Ud:return Math.max(n,8)*Math.max(e,8)/2;case Od:case zd:case Bd:case Hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kd:case Eu:case Gd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $d:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ep:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case np:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ip:case rp:case sp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case op:case ap:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tu:case lp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function QE(n){switch(n){case ii:case g_:return{byteLength:1,components:1};case sl:case v_:case Bn:return{byteLength:2,components:1};case Em:case Tm:return{byteLength:2,components:4};case Qi:case wm:case Ii:return{byteLength:4,components:1};case y_:case x_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gm}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function i1(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function jE(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const x=d[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var e2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,n2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,a2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,c2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,d2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,p2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,m2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,g2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,w2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,T2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C2="gl_FragColor = linearToOutputTexel( gl_FragColor );",P2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,I2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,D2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,F2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,H2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,X2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,q2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,J2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Q2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,j2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,eT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,nT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_T=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ST=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ET=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,CT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,FT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,OT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,HT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,VT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,YT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$T=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,KT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ZT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,JT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,QT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ob=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ab=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ub=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,db=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_b=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Eb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ab=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ib=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:e2,alphahash_pars_fragment:t2,alphamap_fragment:n2,alphamap_pars_fragment:i2,alphatest_fragment:r2,alphatest_pars_fragment:s2,aomap_fragment:o2,aomap_pars_fragment:a2,batching_pars_vertex:l2,batching_vertex:c2,begin_vertex:u2,beginnormal_vertex:h2,bsdfs:f2,iridescence_fragment:d2,bumpmap_pars_fragment:p2,clipping_planes_fragment:m2,clipping_planes_pars_fragment:g2,clipping_planes_pars_vertex:v2,clipping_planes_vertex:y2,color_fragment:x2,color_pars_fragment:_2,color_pars_vertex:M2,color_vertex:S2,common:w2,defaultnormal_vertex:E2,displacementmap_pars_vertex:T2,displacementmap_vertex:b2,emissivemap_fragment:A2,emissivemap_pars_fragment:R2,colorspace_fragment:C2,colorspace_pars_fragment:P2,envmap_fragment:L2,envmap_common_pars_fragment:I2,envmap_pars_fragment:N2,envmap_pars_vertex:D2,envmap_physical_pars_fragment:X2,envmap_vertex:U2,fog_vertex:F2,fog_pars_vertex:O2,fog_fragment:z2,fog_pars_fragment:k2,gradientmap_pars_fragment:B2,lightmap_pars_fragment:H2,lights_lambert_fragment:G2,lights_lambert_pars_fragment:V2,lights_pars_begin:W2,lights_toon_fragment:q2,lights_toon_pars_fragment:Y2,lights_phong_fragment:$2,lights_phong_pars_fragment:K2,lights_physical_fragment:Z2,lights_physical_pars_fragment:J2,lights_fragment_begin:Q2,lights_fragment_maps:j2,lights_fragment_end:eT,lightprobes_pars_fragment:tT,logdepthbuf_fragment:nT,logdepthbuf_pars_fragment:iT,logdepthbuf_pars_vertex:rT,logdepthbuf_vertex:sT,map_fragment:oT,map_pars_fragment:aT,map_particle_fragment:lT,map_particle_pars_fragment:cT,metalnessmap_fragment:uT,metalnessmap_pars_fragment:hT,morphinstance_vertex:fT,morphcolor_vertex:dT,morphnormal_vertex:pT,morphtarget_pars_vertex:mT,morphtarget_vertex:gT,normal_fragment_begin:vT,normal_fragment_maps:yT,normal_pars_fragment:xT,normal_pars_vertex:_T,normal_vertex:MT,normalmap_pars_fragment:ST,clearcoat_normal_fragment_begin:wT,clearcoat_normal_fragment_maps:ET,clearcoat_pars_fragment:TT,iridescence_pars_fragment:bT,opaque_fragment:AT,packing:RT,premultiplied_alpha_fragment:CT,project_vertex:PT,dithering_fragment:LT,dithering_pars_fragment:IT,roughnessmap_fragment:NT,roughnessmap_pars_fragment:DT,shadowmap_pars_fragment:UT,shadowmap_pars_vertex:FT,shadowmap_vertex:OT,shadowmask_pars_fragment:zT,skinbase_vertex:kT,skinning_pars_vertex:BT,skinning_vertex:HT,skinnormal_vertex:GT,specularmap_fragment:VT,specularmap_pars_fragment:WT,tonemapping_fragment:XT,tonemapping_pars_fragment:qT,transmission_fragment:YT,transmission_pars_fragment:$T,uv_pars_fragment:KT,uv_pars_vertex:ZT,uv_vertex:JT,worldpos_vertex:QT,background_vert:jT,background_frag:eb,backgroundCube_vert:tb,backgroundCube_frag:nb,cube_vert:ib,cube_frag:rb,depth_vert:sb,depth_frag:ob,distance_vert:ab,distance_frag:lb,equirect_vert:cb,equirect_frag:ub,linedashed_vert:hb,linedashed_frag:fb,meshbasic_vert:db,meshbasic_frag:pb,meshlambert_vert:mb,meshlambert_frag:gb,meshmatcap_vert:vb,meshmatcap_frag:yb,meshnormal_vert:xb,meshnormal_frag:_b,meshphong_vert:Mb,meshphong_frag:Sb,meshphysical_vert:wb,meshphysical_frag:Eb,meshtoon_vert:Tb,meshtoon_frag:bb,points_vert:Ab,points_frag:Rb,shadow_vert:Cb,shadow_frag:Pb,sprite_vert:Lb,sprite_frag:Ib},He={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Wi={basic:{uniforms:On([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:On([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:On([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:On([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:On([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new $e(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:On([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:On([He.points,He.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:On([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:On([He.common,He.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:On([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:On([He.sprite,He.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:On([He.common,He.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:On([He.lights,He.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Wi.physical={uniforms:On([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const _c={r:0,b:0,g:0},Nb=new wt,r1=new st;r1.set(-1,0,0,0,1,0,0,0,1);function Db(n,e,t,i,r,s){const o=new $e(0);let a=r===!0?0:1,c,l,u=null,d=0,h=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const _=v.backgroundBlurriness>0;M=e.get(M,_)}return M}function g(v){let M=!1;const _=p(v);_===null?m(o,a):_&&_.isColor&&(m(_,1),M=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,M){const _=p(M);_&&_.isCubeTexture?(l===void 0&&(l=new et(new Mi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Ho(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Nb.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(r1),l.material.toneMapped=mt.getTransfer(_.colorSpace)!==Et,(u!==_||d!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new et(new _r(2,2),new tn({name:"BackgroundMaterial",uniforms:Ho(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=mt.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,M){v.getRGB(_c,Q_(n)),t.buffers.color.setClear(_c.r,_c.g,_c.b,M,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:x,dispose:f}}function Ub(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(N,G,X,O,q){let W=!1;const D=d(N,O,X,G);s!==D&&(s=D,l(s.object)),W=p(N,O,X,q),W&&g(N,O,X,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(N,G,X,O),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function d(N,G,X,O){const q=O.wireframe===!0;let W=i[G.id];W===void 0&&(W={},i[G.id]=W);const D=N.isInstancedMesh===!0?N.id:0;let k=W[D];k===void 0&&(k={},W[D]=k);let L=k[X.id];L===void 0&&(L={},k[X.id]=L);let P=L[q];return P===void 0&&(P=h(c()),L[q]=P),P}function h(N){const G=[],X=[],O=[];for(let q=0;q<t;q++)G[q]=0,X[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:X,attributeDivisors:O,object:N,attributes:{},index:null}}function p(N,G,X,O){const q=s.attributes,W=G.attributes;let D=0;const k=X.getAttributes();for(const L in k)if(k[L].location>=0){const $=q[L];let K=W[L];if(K===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),$===void 0||$.attribute!==K||K&&$.data!==K.data)return!0;D++}return s.attributesNum!==D||s.index!==O}function g(N,G,X,O){const q={},W=G.attributes;let D=0;const k=X.getAttributes();for(const L in k)if(k[L].location>=0){let $=W[L];$===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&($=N.instanceColor));const K={};K.attribute=$,$&&$.data&&(K.data=$.data),q[L]=K,D++}s.attributes=q,s.attributesNum=D,s.index=O}function x(){const N=s.newAttributes;for(let G=0,X=N.length;G<X;G++)N[G]=0}function m(N){f(N,0)}function f(N,G){const X=s.newAttributes,O=s.enabledAttributes,q=s.attributeDivisors;X[N]=1,O[N]===0&&(n.enableVertexAttribArray(N),O[N]=1),q[N]!==G&&(n.vertexAttribDivisor(N,G),q[N]=G)}function v(){const N=s.newAttributes,G=s.enabledAttributes;for(let X=0,O=G.length;X<O;X++)G[X]!==N[X]&&(n.disableVertexAttribArray(X),G[X]=0)}function M(N,G,X,O,q,W,D){D===!0?n.vertexAttribIPointer(N,G,X,q,W):n.vertexAttribPointer(N,G,X,O,q,W)}function _(N,G,X,O){x();const q=O.attributes,W=X.getAttributes(),D=G.defaultAttributeValues;for(const k in W){const L=W[k];if(L.location>=0){let P=q[k];if(P===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(P=N.instanceColor)),P!==void 0){const $=P.normalized,K=P.itemSize,xe=e.get(P);if(xe===void 0)continue;const j=xe.buffer,me=xe.type,Ee=xe.bytesPerElement,Ae=me===n.INT||me===n.UNSIGNED_INT||P.gpuType===wm;if(P.isInterleavedBufferAttribute){const ve=P.data,Be=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,at=P.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ne=0;ne<L.locationSize;ne++)f(L.location+ne,ve.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ne=0;ne<L.locationSize;ne++)m(L.location+ne);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ne=0;ne<L.locationSize;ne++)M(L.location+ne,K/L.locationSize,me,$,Be*Ee,(at+K/L.locationSize*ne)*Ee,Ae)}else{if(P.isInstancedBufferAttribute){for(let ve=0;ve<L.locationSize;ve++)f(L.location+ve,P.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ve=0;ve<L.locationSize;ve++)m(L.location+ve);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ve=0;ve<L.locationSize;ve++)M(L.location+ve,K/L.locationSize,me,$,K*Ee,K/L.locationSize*ve*Ee,Ae)}}else if(D!==void 0){const $=D[k];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(L.location,$);break;case 3:n.vertexAttrib3fv(L.location,$);break;case 4:n.vertexAttrib4fv(L.location,$);break;default:n.vertexAttrib1fv(L.location,$)}}}}v()}function w(){R();for(const N in i){const G=i[N];for(const X in G){const O=G[X];for(const q in O){const W=O[q];for(const D in W)u(W[D].object),delete W[D];delete O[q]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const G=i[N.id];for(const X in G){const O=G[X];for(const q in O){const W=O[q];for(const D in W)u(W[D].object),delete W[D];delete O[q]}}delete i[N.id]}function y(N){for(const G in i){const X=i[G];for(const O in X){const q=X[O];if(q[N.id]===void 0)continue;const W=q[N.id];for(const D in W)u(W[D].object),delete W[D];delete q[N.id]}}}function S(N){for(const G in i){const X=i[G],O=N.isInstancedMesh===!0?N.id:0,q=X[O];if(q!==void 0){for(const W in q){const D=q[W];for(const k in D)u(D[k].object),delete D[k];delete q[W]}delete X[O],Object.keys(X).length===0&&delete i[G]}}}function R(){A(),o=!0,s!==r&&(s=r,l(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Fb(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Ob(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==$i&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const S=y===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ii&&y!==Ii&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(nt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:E}}function zb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ir,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const v=s?0:i,M=v*4;let _=f.clippingState||null;c.value=_,_=u(g,h,M,p);for(let w=0;w!==M;++w)_[w]=t[w];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const f=p+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=p;M!==x;++M,_+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class Hm extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new B_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Mi(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ms});s.uniforms.tEquirect.value=t;const o=new et(r,s),a=t.minFilter;return t.minFilter===zr&&(t.minFilter=$n),new pp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const ev=256,kb=3,Bb=20,s1=256,o1=16,Hb=3,Gb=new z,Vb=new $e;class fl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pp(1,10,null),this._boxMesh=new et(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Gb}=s,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Vb));const m=new pp(i,r,u);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ev,Iw(e))}_fromTexture(e,t){e.mapping===Fo||e.mapping===il?this._setSize(e.image.length===0?ev:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=tv(e,!1,!1),i=Math.log2(e)-kb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fo||e.mapping===il?(this._cubemapMaterial===null&&(this._cubemapMaterial=iv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wb(),this._integrationMaterial=Xb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/o1);for(let o=0;o<=i;o++){const a=fl.lodToRoughness(o,i);if(o>i-Hb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(s1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function tv(n,e,t){return new Hm(n,{minFilter:zr,generateMipmaps:e,type:Bn,colorSpace:bu,depthBuffer:t})}function Ml(n,e,t){return new tn({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:An,blending:Ms,depthTest:!1,depthWrite:!1})}function Wb(){return Ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xb(){return Ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qb(){return Ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function nv(){return Ml("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function iv(){return Ml("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===Lh||p===Ih)if(e.has(h)){const g=e.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const x=new Hm(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,g=p===Lh||p===Ih,x=p===Fo||p===il;if(g||x){let m=t.get(h);const f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new fl(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const v=h.image;return g&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new fl(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===Lh?h.mapping=Fo:p===Ih&&(h.mapping=il),h}function c(h){let p=0;const g=6;for(let x=0;x<g;x++)h[x]!==void 0&&p++;return p===g}function l(h){const p=h.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function $b(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Zc("WebGLRenderer: "+i+" extension not supported."),r}}}function Kb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(g){const x=g.index,m=g.attributes.position;let f=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?N_:I_,_=new M(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){const y=x.array;f=x.version;for(let S=0,R=0;S<v;S+=3){const A=y[S+0],N=y[S+1],G=y[S+2];w[R++]=A,w[R++]=N,w[R++]=N,w[R++]=G,w[R++]=G,w[R++]=A}}else{f=m.version;for(let y=0,S=0;y<v;y+=3){const R=y+0,A=y+1,N=y+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=N,w[S++]=N,w[S++]=R}}_.version=f;const E=s.get(g);E&&e.remove(E),s.set(g,_)}function h(g){const x=s.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return s.get(g)}function p(){for(const g in r){const x=r[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function Zb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function l(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,d*o,p),t.update(h,i,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,p);let x=0;for(let m=0;m<p;m++)x+=h[m];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Jb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Qb(n,e,t){const i=new WeakMap,r=new zt;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var p=A;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let w=a.attributes.position.count*_,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const y=new Float32Array(w*E*4*d),S=new C_(y,w,E,d);S.type=Ii,S.needsUpdate=!0;const R=_*4;for(let N=0;N<d;N++){const G=f[N],X=v[N],O=M[N],q=w*E*4*N;for(let W=0;W<G.count;W++){const D=W*R;g===!0&&(r.fromBufferAttribute(G,W),y[q+D+0]=r.x,y[q+D+1]=r.y,y[q+D+2]=r.z,y[q+D+3]=0),x===!0&&(r.fromBufferAttribute(X,W),y[q+D+4]=r.x,y[q+D+5]=r.y,y[q+D+6]=r.z,y[q+D+7]=0),m===!0&&(r.fromBufferAttribute(O,W),y[q+D+8]=r.x,y[q+D+9]=r.y,y[q+D+10]=r.z,y[q+D+11]=O.itemSize===4?r.w:1)}}h={count:d,texture:S,size:new be(w,E)},i.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function jb(n,e,t,i,r){let s=new WeakMap;function o(l){const u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const eA={[vm]:"LINEAR_TONE_MAPPING",[ym]:"REINHARD_TONE_MAPPING",[xm]:"CINEON_TONE_MAPPING",[ju]:"ACES_FILMIC_TONE_MAPPING",[Mm]:"AGX_TONE_MAPPING",[Sm]:"NEUTRAL_TONE_MAPPING",[_m]:"CUSTOM_TONE_MAPPING"};function tA(n,e,t,i,r,s){const o=new Hn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const u=new Gt;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));const d=new j_({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new et(u,d),p=new Bm(-1,1,1,-1,0,1);let g=null,x=null,m=!1,f,v=null,M=[],_=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),c!==null&&c.setSize(w,E);for(let y=0;y<M.length;y++){const S=M[y];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;const E=o.width,y=o.height;M.length>0&&a===null&&(a=new Hn(E,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new Hn(E,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new ko(E,y),s===!0&&(l.format=kr,l.type=Oo)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){const A=M[R];A.setSize&&A.setSize(E,y),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(w,E){if(m||w.toneMapping===pr&&M.length===0)return!1;if(v=E,E!==null){const y=E.width,S=E.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return _===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=pr,!0},this.hasRenderPass=function(){return _},this.end=function(w,E){w.toneMapping=f,m=!0;let y=o,S=a;for(let R=0;R<M.length;R++){const A=M[R];A.enabled!==!1&&(A.render(w,S,y,E),A.needsSwap!==!1&&(y=S,S=S===a?c:a))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,d.defines={},mt.getTransfer(g)===Et&&(d.defines.SRGB_TRANSFER="");const R=eA[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(h,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const a1=new Cn,l1=new ko(1,1),c1=new H_(1),u1=new C_,h1=new zw,f1=new B_,rv=[],sv=[],ov=new Float32Array(16),av=new Float32Array(9),lv=new Float32Array(4);function qo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=rv[r];if(s===void 0&&(s=new Float32Array(r),rv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nh(n,e){let t=sv[e];t===void 0&&(t=new Int32Array(e),sv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function rA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function sA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function oA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;lv.set(i),n.uniformMatrix2fv(this.addr,!1,lv),sn(t,i)}}function aA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;av.set(i),n.uniformMatrix3fv(this.addr,!1,av),sn(t,i)}}function lA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;ov.set(i),n.uniformMatrix4fv(this.addr,!1,ov),sn(t,i)}}function cA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function hA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function fA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function dA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function mA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function gA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function ih(n){return n.version===0&&(n.compareFunction=E_,n.needsUpdate=!0),n}function vA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ih(l1):s=a1,t.setTexture2D(e||s,r)}function yA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||h1,r)}function xA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ih(c1):s=f1,t.setTextureCube(e||s,r)}function _A(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||u1,r)}function MA(n){switch(n){case 5126:return nA;case 35664:return iA;case 35665:return rA;case 35666:return sA;case 35674:return oA;case 35675:return aA;case 35676:return lA;case 5124:case 35670:return cA;case 35667:case 35671:return uA;case 35668:case 35672:return hA;case 35669:case 35673:return fA;case 5125:return dA;case 36294:return pA;case 36295:return mA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return vA;case 35679:case 36299:case 36307:return yA;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return _A}}function SA(n,e){n.uniform1fv(this.addr,e)}function wA(n,e){const t=qo(e,this.size,2);n.uniform2fv(this.addr,t)}function EA(n,e){const t=qo(e,this.size,3);n.uniform3fv(this.addr,t)}function TA(n,e){const t=qo(e,this.size,4);n.uniform4fv(this.addr,t)}function bA(n,e){const t=qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function AA(n,e){const t=qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function RA(n,e){const t=qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function CA(n,e){n.uniform1iv(this.addr,e)}function PA(n,e){n.uniform2iv(this.addr,e)}function LA(n,e){n.uniform3iv(this.addr,e)}function IA(n,e){n.uniform4iv(this.addr,e)}function NA(n,e){n.uniform1uiv(this.addr,e)}function DA(n,e){n.uniform2uiv(this.addr,e)}function UA(n,e){n.uniform3uiv(this.addr,e)}function FA(n,e){n.uniform4uiv(this.addr,e)}function OA(n,e,t){const i=this.cache,r=e.length,s=nh(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=ih(l1):o=a1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function zA(n,e,t){const i=this.cache,r=e.length,s=nh(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||h1,s[o])}function kA(n,e,t){const i=this.cache,r=e.length,s=nh(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ih(c1):o=f1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function BA(n,e,t){const i=this.cache,r=e.length,s=nh(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||u1,s[o])}function HA(n){switch(n){case 5126:return SA;case 35664:return wA;case 35665:return EA;case 35666:return TA;case 35674:return bA;case 35675:return AA;case 35676:return RA;case 5124:case 35670:return CA;case 35667:case 35671:return PA;case 35668:case 35672:return LA;case 35669:case 35673:return IA;case 5125:return NA;case 36294:return DA;case 36295:return UA;case 36296:return FA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return BA}}class GA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=MA(t.type)}}class VA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HA(t.type)}}class WA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const hf=/(\w+)(\])?(\[|\.)?/g;function cv(n,e){n.seq.push(e),n.map[e.id]=e}function XA(n,e,t){const i=n.name,r=i.length;for(hf.lastIndex=0;;){const s=hf.exec(i),o=hf.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){cv(t,l===void 0?new GA(a,n,e):new VA(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new WA(a),cv(t,d)),t=d}}}class Jc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);XA(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function uv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const qA=37297;let YA=0;function $A(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const hv=new st;function KA(n){mt._getMatrix(hv,mt.workingColorSpace,n);const e=`mat3( ${hv.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Au:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+$A(n.getShaderSource(e),a)}else return s}function ZA(n,e){const t=KA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const JA={[vm]:"Linear",[ym]:"Reinhard",[xm]:"Cineon",[ju]:"ACESFilmic",[Mm]:"AgX",[Sm]:"Neutral",[_m]:"Custom"};function QA(n,e){const t=JA[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Mc=new z;function jA(){mt.getLuminanceCoefficients(Mc);const n=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function t3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function wa(n){return n!==""}function dv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function mp(n){return n.replace(i3,r3)}function r3(n,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mp(t)}const s3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mv(n){return n.replace(s3,o3)}function o3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const a3={[Xc]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function l3(n){return a3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const c3={[il]:"ENVMAP_MODE_REFRACTION"};function u3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":c3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h3={[Qu]:"ENVMAP_BLENDING_MULTIPLY",[gw]:"ENVMAP_BLENDING_MIX",[vw]:"ENVMAP_BLENDING_ADD"};function f3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":h3[n.combine]||"ENVMAP_BLENDING_NONE"}function d3(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=l3(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u3(t),d=f3(t),h=e3(t),p=t3(s),g=r.createProgram();let x,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),m.length>0&&(m+=`
`)):(x=[gv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),m=[gv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?ct.tonemapping_pars_fragment:"",t.toneMapping!==pr?QA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,ZA("linearToOutputTexel",t.outputColorSpace),jA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),o=mp(o),o=dv(o,t),o=pv(o,t),a=mp(a),a=dv(a,t),a=pv(a,t),o=mv(o),a=mv(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===hg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=f+x+o,M=f+m+a,_=uv(r,r.VERTEX_SHADER,v),w=uv(r,r.FRAGMENT_SHADER,M);r.attachShader(g,_),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(A){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(g)||"",G=r.getShaderInfoLog(_)||"",X=r.getShaderInfoLog(w)||"",O=N.trim(),q=G.trim(),W=X.trim();let D=!0,k=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,_,w);else{const L=fv(r,_,"vertex"),P=fv(r,w,"fragment");_t("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+L+`
`+P)}else O!==""?nt("WebGLProgram: Program Info Log:",O):(q===""||W==="")&&(k=!1);k&&(A.diagnostics={runnable:D,programLog:O,vertexShader:{log:q,prefix:x},fragmentShader:{log:W,prefix:m}})}r.deleteShader(_),r.deleteShader(w),y=new Jc(r,g),S=n3(r,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,qA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}let p3=0;class m3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new g3(e),t.set(e,i)),i}}class g3{constructor(e){this.id=p3++,this.code=e,this.usedTimes=0}}function v3(n){return n===Rs||n===Eu||n===Tu}function y3(n,e,t,i,r,s){const o=new P_,a=new m3,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,R,A,N,G){const X=A.fog,O=N.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=e.get(y.envMap||q,W),k=h[y.type];let L=i.precision;y.precision!==null&&(L=i.getMaxPrecision(y.precision),L!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",L,"instead."));const P=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$=P!==void 0?P.length:0;let K=0;O.morphAttributes.position!==void 0&&(K=1),O.morphAttributes.normal!==void 0&&(K=2),O.morphAttributes.color!==void 0&&(K=3);let xe,j,me,Ee;if(k){const Le=Wi[k];xe=Le.vertexShader,j=Le.fragmentShader}else{xe=y.vertexShader,j=y.fragmentShader;const Le=a.getVertexShaderStage(y),lt=a.getFragmentShaderStage(y);a.update(y,Le,lt),me=Le.id,Ee=lt.id}const Ae=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Be=N.isInstancedMesh===!0,at=N.isBatchedMesh===!0,ne=!!y.map,Te=!!y.matcap,ye=!!D,J=ye&&D.isPMREMTexture===!0,ie=!!y.aoMap,oe=!!y.lightMap,re=!!y.bumpMap&&y.wireframe===!1,ue=!!y.normalMap,ze=!!y.displacementMap,Fe=!!y.emissiveMap,Ge=!!y.metalnessMap,Ce=!!y.roughnessMap,Ke=y.anisotropy>0,B=y.clearcoat>0,Qe=y.diffuseRoughness>0,Ze=y.dispersion>0,ut=y.retroreflectivity>0,Pe=y.iridescence>0,ht=y.sheen>0,Oe=y.transmission>0,je=Ke&&!!y.anisotropyMap,F=B&&!!y.clearcoatMap,T=B&&!!y.clearcoatNormalMap,Q=B&&!!y.clearcoatRoughnessMap,ge=Qe&&!!y.diffuseRoughnessMap,he=Pe&&!!y.iridescenceMap,Ie=Pe&&!!y.iridescenceThicknessMap,Re=ht&&!!y.sheenColorMap,le=ht&&!!y.sheenRoughnessMap,ce=!!y.specularMap,we=!!y.specularColorMap,H=!!y.specularIntensityMap,ae=Oe&&!!y.transmissionMap,se=Oe&&!!y.thicknessMap,Ne=!!y.gradientMap,Me=!!y.alphaMap,V=y.alphaTest>0,ee=!!y.alphaHash,de=!!y.extensions;let Z=pr;y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Z=n.toneMapping);const Se=J?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Xe={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:j,defines:y.defines,customVertexShaderID:me,customFragmentShaderID:Ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:L,batching:at,batchingColor:at&&N._colorsTexture!==null,instancing:Be,instancingColor:Be&&N.instanceColor!==null,instancingMorph:Be&&N.morphTexture!==null,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:Te,envMap:ye,envMapMode:ye&&D.mapping,envMapPMREM:J,envMapMaxLod:J?Se.length-1:null,envMapSize:J?Se[0].width:null,aoMap:ie,lightMap:oe,bumpMap:re,normalMap:ue,displacementMap:ze,emissiveMap:Fe,normalMapObjectSpace:ue&&y.normalMapType===_w,normalMapTangentSpace:ue&&y.normalMapType===zo,packedNormalMap:ue&&y.normalMapType===zo&&v3(y.normalMap.format),metalnessMap:Ge,roughnessMap:Ce,anisotropy:Ke,anisotropyMap:je,clearcoat:B,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Qe,diffuseRoughnessMap:ge,dispersion:Ze,retroreflection:ut,iridescence:Pe,iridescenceMap:he,iridescenceThicknessMap:Ie,sheen:ht,sheenColorMap:Re,sheenRoughnessMap:le,specularMap:ce,specularColorMap:we,specularIntensityMap:H,transmission:Oe,transmissionMap:ae,thicknessMap:se,gradientMap:Ne,opaque:y.transparent===!1&&y.blending===Fa&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:V,alphaHash:ee,combine:y.combine,mapUv:ne&&p(y.map.channel),aoMapUv:ie&&p(y.aoMap.channel),lightMapUv:oe&&p(y.lightMap.channel),bumpMapUv:re&&p(y.bumpMap.channel),normalMapUv:ue&&p(y.normalMap.channel),displacementMapUv:ze&&p(y.displacementMap.channel),emissiveMapUv:Fe&&p(y.emissiveMap.channel),metalnessMapUv:Ge&&p(y.metalnessMap.channel),roughnessMapUv:Ce&&p(y.roughnessMap.channel),anisotropyMapUv:je&&p(y.anisotropyMap.channel),clearcoatMapUv:F&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(y.sheenRoughnessMap.channel),specularMapUv:ce&&p(y.specularMap.channel),specularColorMapUv:we&&p(y.specularColorMap.channel),specularIntensityMapUv:H&&p(y.specularIntensityMap.channel),transmissionMapUv:ae&&p(y.transmissionMap.channel),thicknessMapUv:se&&p(y.thicknessMap.channel),alphaMapUv:Me&&p(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||Ke),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(ne||Me),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:K,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.filter(Le=>Le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Z,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Fe&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===cn,flipSided:y.side===An,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function x(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(S,y),f(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function f(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){const S=h[y.type];let R;if(S){const A=Wi[S];R=hl.clone(A.uniforms)}else R=y.uniforms;return R}function M(y,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new d3(n,S,y,r),l.push(R),u.set(S,R)),R}function _(y){if(--y.usedTimes===0){const S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:E}}function x3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function _3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,x,m,f){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:f},n[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=g,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=f),e++,v}function c(h,p,g,x,m,f,v){v.reversedDepth===!0&&(m=-m);const M=a(h,p,g,x,m,f);g.transmission>0?i.push(M):g.transparent===!0?r.push(M):t.push(M)}function l(h,p,g,x,m,f){const v=a(h,p,g,x,m,f);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,p){t.length>1&&t.sort(h||_3),i.length>1&&i.sort(p||vv),r.length>1&&r.sort(p||vv)}function d(){for(let h=e,p=n.length;h<p;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function M3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new yv,n.set(i,[o])):r>=s.length?(o=new yv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function S3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new $e};break;case"SpotLight":t={position:new z,direction:new z,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function w3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let E3=0;function T3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function b3(n){const e=new S3,t=w3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);const r=new z,s=new wt,o=new wt;function a(l){let u=0,d=0,h=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,v=0,M=0,_=0,w=0,E=0,y=0,S=0,R=0,A=0;l.sort(T3);for(let G=0,X=l.length;G<X;G++){const O=l[G],q=O.color,W=O.intensity,D=O.distance;let k=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Rs?k=O.shadow.map.texture:k=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=q.r*W,d+=q.g*W,h+=q.b*W;else if(O.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(O.sh.coefficients[L],W);A++}else if(O.isSunLight){const L=e.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const P=O.shadow,$=t.get(O);$.shadowIntensity=P.intensity,$.shadowBias=P.bias,$.shadowNormalBias=P.normalBias,$.shadowRadius=P.radius,$.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[g]=$,i.sunShadowMap[g]=k;const K=P.getViewportCount();for(let xe=0;xe<K;xe++)i.sunShadowMatrix[x+xe]=P.getMatrix(xe),i.sunShadowCascade[x+xe]=P._cascadeData[xe];x+=K,g++}i.sun[p]=L,p++}else if(O.isDirectionalLight){const L=e.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const P=O.shadow,$=t.get(O);$.shadowIntensity=P.intensity,$.shadowBias=P.bias,$.shadowNormalBias=P.normalBias,$.shadowRadius=P.radius,$.shadowMapSize=P.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=O.shadow.matrix,w++}i.directional[m]=L,m++}else if(O.isSpotLight){const L=e.get(O);L.position.setFromMatrixPosition(O.matrixWorld),L.color.copy(q).multiplyScalar(W),L.distance=D,L.coneCos=Math.cos(O.angle),L.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),L.decay=O.decay,i.spot[v]=L;const P=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,P.updateMatrices(O),O.castShadow&&R++),i.spotLightMatrix[v]=P.matrix,O.castShadow){const $=t.get(O);$.shadowIntensity=P.intensity,$.shadowBias=P.bias,$.shadowNormalBias=P.normalBias,$.shadowRadius=P.radius,$.shadowMapSize=P.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=k,y++}v++}else if(O.isRectAreaLight){const L=e.get(O);L.color.copy(q).multiplyScalar(W),L.halfWidth.set(O.width*.5,0,0),L.halfHeight.set(0,O.height*.5,0),i.rectArea[M]=L,M++}else if(O.isPointLight){const L=e.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),L.distance=O.distance,L.decay=O.decay,O.castShadow){const P=O.shadow,$=t.get(O);$.shadowIntensity=P.intensity,$.shadowBias=P.bias,$.shadowNormalBias=P.normalBias,$.shadowRadius=P.radius,$.shadowMapSize=P.mapSize,$.shadowCameraNear=P.camera.near,$.shadowCameraFar=P.camera.far,i.pointShadow[f]=$,i.pointShadowMap[f]=k,i.pointShadowMatrix[f]=O.shadow.matrix,E++}i.point[f]=L,f++}else if(O.isHemisphereLight){const L=e.get(O);L.skyColor.copy(O.color).multiplyScalar(W),L.groundColor.copy(O.groundColor).multiplyScalar(W),i.hemi[_]=L,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const N=i.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==f||N.spotLength!==v||N.rectAreaLength!==M||N.hemiLength!==_||N.numSunShadows!==g||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==y||N.numSpotMaps!==S||N.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=f,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,N.sunLength=p,N.directionalLength=m,N.pointLength=f,N.spotLength=v,N.rectAreaLength=M,N.hemiLength=_,N.numSunShadows=g,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=y,N.numSpotMaps=S,N.numLightProbes=A,i.version=E3++)}function c(l,u){let d=0,h=0,p=0,g=0,x=0,m=0;const f=u.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){const _=l[v];if(_.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),d++}else if(_.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),h++}else if(_.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),g++}else if(_.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),o.identity(),s.copy(_.matrixWorld),s.premultiply(f),o.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:a,setupView:c,state:i}}function xv(n){const e=new b3(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function c(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function A3(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new xv(n),e.set(r,[a])):s>=o.length?(a=new xv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const R3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,P3=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],L3=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],_v=new wt,fa=new z,ff=new z;function I3(n,e,t){let i=new al;const r=new be,s=new be,o=new zt,a=new VE,c=new WE,l={},u=t.maxTextureSize,d={[As]:An,[An]:As,[cn]:cn},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:R3,fragmentShader:C3}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Gt;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new et(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let f=this.type;this.render=function(E,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===f_&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xc);const R=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Ms),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const X=f!==this.type;X&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=E.length;O<q;O++){const W=E[O],D=W.shadow;if(D===void 0){nt("WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const k=D.getFrameExtents();r.multiply(k),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,D.mapSize.y=s.y));const L=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=L,D.map===null||X===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ma){if(W.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Hn(r.x,r.y,{format:Rs,type:Bn,minFilter:$n,magFilter:$n,generateMipmaps:!1}),D.map.texture.name=W.name+".shadowMap",D.map.depthTexture=new ko(r.x,r.y,Ii),D.map.depthTexture.name=W.name+".shadowMapDepth",D.map.depthTexture.format=Jr,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=mn,D.map.depthTexture.magFilter=mn}else W.isPointLight?(D.map=new Hm(r.x),D.map.depthTexture=new H_(r.x,Qi)):(D.map=new Hn(r.x,r.y),D.map.depthTexture=new ko(r.x,r.y,Qi)),D.map.depthTexture.name=W.name+".shadowMap",D.map.depthTexture.format=Jr,this.type===Xc?(D.map.depthTexture.compareFunction=L?w_:S_,D.map.depthTexture.minFilter=$n,D.map.depthTexture.magFilter=$n):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=mn,D.map.depthTexture.magFilter=mn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);const P=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();W.isPointLight!==!0&&D.updateMatrices(W,S);const $=D.camera.layers.mask&4294967294?D.camera.layers:S.layers;for(let K=0;K<P;K++){const xe=D.getCamera(K);if(W.isPointLight){const j=D.camera,me=D.matrix,Ee=W.distance||j.far;Ee!==j.far&&(j.far=Ee,j.updateProjectionMatrix()),fa.setFromMatrixPosition(W.matrixWorld),j.position.copy(fa),ff.copy(j.position),ff.add(P3[K]),j.up.copy(L3[K]),j.lookAt(ff),j.updateMatrixWorld(),me.makeTranslation(-fa.x,-fa.y,-fa.z),_v.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),D._frustum.setFromProjectionMatrix(_v,j.coordinateSystem,j.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,K),n.clear();else{K===0&&(n.setRenderTarget(D.map),n.clear());const j=D.getViewport(K);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),G.viewport(o)}i=D.getFrustum(K),_(y,S,xe,W,$,this.type)}D.isPointLightShadow!==!0&&this.type===Ma&&v(D,S),D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,N)};function v(E,y){const S=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Hn(r.x,r.y,{format:Rs,type:Bn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,S,h,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,S,p,x,null)}function M(E,y,S,R){let A=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const G=A.uuid,X=y.uuid;let O=l[G];O===void 0&&(O={},l[G]=O);let q=O[X];q===void 0&&(q=A.clone(),O[X]=q,y.addEventListener("dispose",w)),A=q}if(A.visible=y.visible,A.wireframe=y.wireframe,R===Ma?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const G=n.properties.get(A);G.light=S}return A}function _(E,y,S,R,A,N){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Ma)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const O=e.update(E),q=E.material;if(Array.isArray(q)){const W=O.groups;for(let D=0,k=W.length;D<k;D++){const L=W[D],P=q[L.materialIndex];if(P&&P.visible){const $=M(E,P,R,N);E.onBeforeShadow(n,E,y,S,O,$,L),n.renderBufferDirect(S,null,O,$,E,L),E.onAfterShadow(n,E,y,S,O,$,L)}}}else if(q.visible){const W=M(E,q,R,N);E.onBeforeShadow(n,E,y,S,O,W,null),n.renderBufferDirect(S,null,O,W,E,null),E.onAfterShadow(n,E,y,S,O,W,null)}}const X=E.children;for(let O=0,q=X.length;O<q;O++)_(X[O],y,S,R,A,N)}function w(E){E.target.removeEventListener("dispose",w);for(const S in l){const R=l[S],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function N3(n,e){function t(){let H=!1;const ae=new zt;let se=null;const Ne=new zt(0,0,0,0);return{setMask:function(Me){se!==Me&&!H&&(n.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){H=Me},setClear:function(Me,V,ee,de,Z){Z===!0&&(Me*=de,V*=de,ee*=de),ae.set(Me,V,ee,de),Ne.equals(ae)===!1&&(n.clearColor(Me,V,ee,de),Ne.copy(ae))},reset:function(){H=!1,se=null,Ne.set(-1,0,0,0)}}}function i(){let H=!1,ae=!1,se=null,Ne=null,Me=null;return{setReversed:function(V){if(ae!==V){const ee=e.get("EXT_clip_control");V?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),ae=V;const de=Me;Me=null,this.setClear(de)}},getReversed:function(){return ae},setTest:function(V){V?ve(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(V){se!==V&&!H&&(n.depthMask(V),se=V)},setFunc:function(V){if(ae&&(V=Pw[V]),Ne!==V){switch(V){case Td:n.depthFunc(n.NEVER);break;case bd:n.depthFunc(n.ALWAYS);break;case Ad:n.depthFunc(n.LESS);break;case nl:n.depthFunc(n.LEQUAL);break;case Rd:n.depthFunc(n.EQUAL);break;case Cd:n.depthFunc(n.GEQUAL);break;case Pd:n.depthFunc(n.GREATER);break;case Ld:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=V}},setLocked:function(V){H=V},setClear:function(V){Me!==V&&(Me=V,ae&&(V=1-V),n.clearDepth(V))},reset:function(){H=!1,se=null,Ne=null,Me=null,ae=!1}}}function r(){let H=!1,ae=null,se=null,Ne=null,Me=null,V=null,ee=null,de=null,Z=null;return{setTest:function(Se){H||(Se?ve(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Se){ae!==Se&&!H&&(n.stencilMask(Se),ae=Se)},setFunc:function(Se,Xe,Le){(se!==Se||Ne!==Xe||Me!==Le)&&(n.stencilFunc(Se,Xe,Le),se=Se,Ne=Xe,Me=Le)},setOp:function(Se,Xe,Le){(V!==Se||ee!==Xe||de!==Le)&&(n.stencilOp(Se,Xe,Le),V=Se,ee=Xe,de=Le)},setLocked:function(Se){H=Se},setClear:function(Se){Z!==Se&&(n.clearStencil(Se),Z=Se)},reset:function(){H=!1,ae=null,se=null,Ne=null,Me=null,V=null,ee=null,de=null,Z=null}}}const s=new t,o=new i,a=new r;let c={};const l=new WeakMap;let u={},d={},h={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,M=null,_=null,w=null,E=null,y=null,S=new $e(0,0,0),R=0,A=!1,N=null,G=null,X=null,O=null,q=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,k=0;const L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(L)[1]),D=k>=1):L.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),D=k>=2);let P=null,$={};const K=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),j=new zt().fromArray(K),me=new zt().fromArray(xe);function Ee(H,ae,se,Ne){const Me=new Uint8Array(4),V=n.createTexture();n.bindTexture(H,V),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<se;ee++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ae+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return V}const Ae={};Ae[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(nl),re(!1),ue(lg),ve(n.CULL_FACE),ie(Ms);function ve(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Be(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function at(H,ae){return h[H]!==ae?(n.bindFramebuffer(H,ae),h[H]=ae,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ae),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ne(H,ae){let se=g,Ne=!1;if(H){se=p.get(ae),se===void 0&&(se=[],p.set(ae,se));const Me=H.textures;if(se.length!==Me.length||se[0]!==n.COLOR_ATTACHMENT0){for(let V=0,ee=Me.length;V<ee;V++)se[V]=n.COLOR_ATTACHMENT0+V;se.length=Me.length,Ne=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(se)}function Te(H){return x!==H?(n.useProgram(H),x=H,!0):!1}const ye={[so]:n.FUNC_ADD,[jS]:n.FUNC_SUBTRACT,[ew]:n.FUNC_REVERSE_SUBTRACT};ye[tw]=n.MIN,ye[nw]=n.MAX;const J={[iw]:n.ZERO,[rw]:n.ONE,[sw]:n.SRC_COLOR,[d_]:n.SRC_ALPHA,[hw]:n.SRC_ALPHA_SATURATE,[cw]:n.DST_COLOR,[aw]:n.DST_ALPHA,[ow]:n.ONE_MINUS_SRC_COLOR,[p_]:n.ONE_MINUS_SRC_ALPHA,[uw]:n.ONE_MINUS_DST_COLOR,[lw]:n.ONE_MINUS_DST_ALPHA,[fw]:n.CONSTANT_COLOR,[dw]:n.ONE_MINUS_CONSTANT_COLOR,[pw]:n.CONSTANT_ALPHA,[mw]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(H,ae,se,Ne,Me,V,ee,de,Z,Se){if(H===Ms){m===!0&&(Be(n.BLEND),m=!1);return}if(m===!1&&(ve(n.BLEND),m=!0),H!==QS){if(H!==f||Se!==A){if((v!==so||w!==so)&&(n.blendEquation(n.FUNC_ADD),v=so,w=so),Se)switch(H){case Fa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rn:n.blendFunc(n.ONE,n.ONE);break;case cg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ug:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",H);break}else switch(H){case Fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cg:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ug:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",H);break}M=null,_=null,E=null,y=null,S.set(0,0,0),R=0,f=H,A=Se}return}Me=Me||ae,V=V||se,ee=ee||Ne,(ae!==v||Me!==w)&&(n.blendEquationSeparate(ye[ae],ye[Me]),v=ae,w=Me),(se!==M||Ne!==_||V!==E||ee!==y)&&(n.blendFuncSeparate(J[se],J[Ne],J[V],J[ee]),M=se,_=Ne,E=V,y=ee),(de.equals(S)===!1||Z!==R)&&(n.blendColor(de.r,de.g,de.b,Z),S.copy(de),R=Z),f=H,A=!1}function oe(H,ae){H.side===cn?Be(n.CULL_FACE):ve(n.CULL_FACE);let se=H.side===An;ae&&(se=!se),re(se),H.blending===Fa&&H.transparent===!1?ie(Ms):ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const Ne=H.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(H){N!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),N=H)}function ue(H){H!==ZS?(ve(n.CULL_FACE),H!==G&&(H===lg?n.cullFace(n.BACK):H===JS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),G=H}function ze(H){H!==X&&(D&&n.lineWidth(H),X=H)}function Fe(H,ae,se){H?(ve(n.POLYGON_OFFSET_FILL),(O!==ae||q!==se)&&(O=ae,q=se,o.getReversed()&&(ae=-ae,se=-se),n.polygonOffset(ae,se))):Be(n.POLYGON_OFFSET_FILL)}function Ge(H){H?ve(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function Ce(H){H===void 0&&(H=n.TEXTURE0+W-1),P!==H&&(n.activeTexture(H),P=H)}function Ke(H,ae,se){se===void 0&&(P===null?se=n.TEXTURE0+W-1:se=P);let Ne=$[se];Ne===void 0&&(Ne={type:void 0,texture:void 0},$[se]=Ne),(Ne.type!==H||Ne.texture!==ae)&&(P!==se&&(n.activeTexture(se),P=se),n.bindTexture(H,ae||Ae[H]),Ne.type=H,Ne.texture=ae)}function B(){const H=$[P];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Qe(){try{n.compressedTexImage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function Ze(){try{n.compressedTexImage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function ut(){try{n.texSubImage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function je(){try{n.texStorage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function F(){try{n.texStorage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function T(){try{n.texImage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function Q(){try{n.texImage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function ge(H){return d[H]!==void 0?d[H]:n.getParameter(H)}function he(H,ae){d[H]!==ae&&(n.pixelStorei(H,ae),d[H]=ae)}function Ie(H){j.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),j.copy(H))}function Re(H){me.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),me.copy(H))}function le(H,ae){let se=l.get(ae);se===void 0&&(se=new WeakMap,l.set(ae,se));let Ne=se.get(H);Ne===void 0&&(Ne=n.getUniformBlockIndex(ae,H.name),n.uniformBlockBinding(ae,Ne,Ne),se.set(H,Ne))}function ce(H,ae,se){const Me=l.get(ae).get(H);c[Me]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,se),c[Me]=se)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,$={},h={},c={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,M=null,_=null,w=null,E=null,y=null,S=new $e(0,0,0),R=0,A=!1,N=null,G=null,X=null,O=null,q=null,j.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Be,bindFramebuffer:at,drawBuffers:ne,useProgram:Te,setBlending:ie,setMaterial:oe,setFlipSided:re,setCullFace:ue,setLineWidth:ze,setPolygonOffset:Fe,setScissorTest:Ge,activeTexture:Ce,bindTexture:Ke,unbindTexture:B,compressedTexImage2D:Qe,compressedTexImage3D:Ze,texImage2D:T,texImage3D:Q,pixelStorei:he,getParameter:ge,updateUBOMapping:le,uniformBlockBinding:ce,texStorage2D:je,texStorage3D:F,texSubImage2D:ut,texSubImage3D:Pe,compressedTexSubImage2D:ht,compressedTexSubImage3D:Oe,scissor:Ie,viewport:Re,reset:we}}function D3(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap,d=new Set;let h;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(F=>g.delete(F));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(F,T){return m?new OffscreenCanvas(F,T):Ru("canvas")}function v(F,T,Q){let ge=1;const he=je(F);if((he.width>Q||he.height>Q)&&(ge=Q/Math.max(he.width,he.height)),ge<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Ie=Math.floor(ge*he.width),Re=Math.floor(ge*he.height);h===void 0&&(h=f(Ie,Re));const le=T?f(Ie,Re):h;return le.width=Ie,le.height=Re,le.getContext("2d").drawImage(F,0,0,Ie,Re),nt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ie+"x"+Re+")."),le}else return"data"in F&&nt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),F;return F}function M(F){return F.generateMipmaps}function _(F){n.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(F,T,Q,ge,he,Ie=!1){if(F!==null){if(n[F]!==void 0)return n[F];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Re;ge&&(Re=e.get("EXT_texture_norm16"),Re||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=T;if(T===n.RED&&(Q===n.FLOAT&&(le=n.R32F),Q===n.HALF_FLOAT&&(le=n.R16F),Q===n.UNSIGNED_BYTE&&(le=n.R8),Q===n.UNSIGNED_SHORT&&Re&&(le=Re.R16_EXT),Q===n.SHORT&&Re&&(le=Re.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(le=n.R8UI),Q===n.UNSIGNED_SHORT&&(le=n.R16UI),Q===n.UNSIGNED_INT&&(le=n.R32UI),Q===n.BYTE&&(le=n.R8I),Q===n.SHORT&&(le=n.R16I),Q===n.INT&&(le=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(le=n.RG32F),Q===n.HALF_FLOAT&&(le=n.RG16F),Q===n.UNSIGNED_BYTE&&(le=n.RG8),Q===n.UNSIGNED_SHORT&&Re&&(le=Re.RG16_EXT),Q===n.SHORT&&Re&&(le=Re.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(le=n.RG8UI),Q===n.UNSIGNED_SHORT&&(le=n.RG16UI),Q===n.UNSIGNED_INT&&(le=n.RG32UI),Q===n.BYTE&&(le=n.RG8I),Q===n.SHORT&&(le=n.RG16I),Q===n.INT&&(le=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(le=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(le=n.RGB16UI),Q===n.UNSIGNED_INT&&(le=n.RGB32UI),Q===n.BYTE&&(le=n.RGB8I),Q===n.SHORT&&(le=n.RGB16I),Q===n.INT&&(le=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),Q===n.UNSIGNED_INT&&(le=n.RGBA32UI),Q===n.BYTE&&(le=n.RGBA8I),Q===n.SHORT&&(le=n.RGBA16I),Q===n.INT&&(le=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&Re&&(le=Re.RGB16_EXT),Q===n.SHORT&&Re&&(le=Re.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),T===n.RGBA){const ce=Ie?Au:mt.getTransfer(he);Q===n.FLOAT&&(le=n.RGBA32F),Q===n.HALF_FLOAT&&(le=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(le=ce===Et?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Re&&(le=Re.RGBA16_EXT),Q===n.SHORT&&Re&&(le=Re.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(F,T){let Q;return F?T===null||T===Qi||T===Oo?Q=n.DEPTH24_STENCIL8:T===Ii?Q=n.DEPTH32F_STENCIL8:T===sl&&(Q=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===Oo?Q=n.DEPTH_COMPONENT24:T===Ii?Q=n.DEPTH_COMPONENT32F:T===sl&&(Q=n.DEPTH_COMPONENT16),Q}function S(F,T){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==mn&&F.minFilter!==$n?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function R(F){const T=new WeakRef(F);i.get(F).__ref=T,g.add(T),x.register(F,T,T)}function A(F){const T=i.get(F).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function N(F){X(F.target)}function G(F){O(F.target)}function X(F){F.removeEventListener("dispose",N),A(F),W(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&d.delete(F)}function O(F){F.removeEventListener("dispose",G),A(F),k(F)}function q(){for(const F of g){const T=F.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):X(T))}g.clear(),d.clear()}function W(F){const T=i.get(F);if(T.__webglInit===void 0)return;const Q=F.source,ge=p.get(Q);if(ge){const he=ge[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&D(F),Object.keys(ge).length===0&&p.delete(Q)}i.remove(F)}function D(F){const T=i.get(F);n.deleteTexture(T.__webglTexture);const Q=F.source,ge=p.get(Q);delete ge[T.__cacheKey],o.memory.textures--}function k(F){const T=i.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=F.depthTexture;if(Q&&Q.renderTarget===F&&X(Q),F.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let Ie=0;Ie<T.__webglFramebuffer[he].length;Ie++)n.deleteFramebuffer(T.__webglFramebuffer[he][Ie]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ge=F.textures;for(let he=0,Ie=ge.length;he<Ie;he++){const Re=i.get(ge[he]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(ge[he])}i.remove(F)}let L=0;function P(){L=0}function $(){return L}function K(F){L=F}function xe(){const F=L;return F>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,F}function j(F){const T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function me(F,T){const Q=i.get(F);if(F.isVideoTexture&&ht(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Q.__version!==F.version){const ge=F.image;if(ge===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(Q,F,T);return}}else F.isExternalTexture&&(Q.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function Ee(F,T){const Q=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){oe(Q,F,T);return}else F.isExternalTexture&&(Q.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function Ae(F,T){const Q=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){oe(Q,F,T);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function ve(F,T){const Q=i.get(F);if(F.version>0&&Q.__version!==F.version){re(Q,F,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}const Be={[rl]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[Id]:n.MIRRORED_REPEAT},at={[mn]:n.NEAREST,[yw]:n.NEAREST_MIPMAP_NEAREST,[Wl]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Nh]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},ne={[Sw]:n.NEVER,[E_]:n.ALWAYS,[ww]:n.LESS,[S_]:n.LEQUAL,[Ew]:n.EQUAL,[w_]:n.GEQUAL,[Tw]:n.GREATER,[bw]:n.NOTEQUAL};function Te(F,T){if(T.type===Ii&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===$n||T.magFilter===Nh||T.magFilter===Wl||T.magFilter===zr||T.minFilter===$n||T.minFilter===Nh||T.minFilter===Wl||T.minFilter===zr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Be[T.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Be[T.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Be[T.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,at[T.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==Wl&&T.minFilter!==zr||T.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ye(F,T){let Q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",N),R(T));const ge=T.source;let he=p.get(ge);he===void 0&&(he={},p.set(ge,he));const Ie=j(T);if(Ie!==F.__cacheKey){he[Ie]===void 0&&(he[Ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),he[Ie].usedTimes++;const Re=he[F.__cacheKey];Re!==void 0&&(he[F.__cacheKey].usedTimes--,Re.usedTimes===0&&D(T)),F.__cacheKey=Ie,F.__webglTexture=he[Ie].texture}return Q}function J(F,T,Q){return Math.floor(Math.floor(F/Q)/T)}function ie(F,T,Q,ge){const Ie=F.updateRanges;if(Ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,ge,T.data);else{Ie.sort((H,ae)=>H.start-ae.start);let Re=0;for(let H=1;H<Ie.length;H++){const ae=Ie[Re],se=Ie[H],Ne=ae.start+ae.count,Me=J(se.start,T.width,4),V=J(ae.start,T.width,4);se.start<=Ne+1&&Me===V&&J(se.start+se.count-1,T.width,4)===Me?ae.count=Math.max(ae.count,se.start+se.count-ae.start):(++Re,Ie[Re]=se)}Ie.length=Re+1;const le=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let H=0,ae=Ie.length;H<ae;H++){const se=Ie[H],Ne=Math.floor(se.start/4),Me=Math.ceil(se.count/4),V=Ne%T.width,ee=Math.floor(Ne/T.width),de=Me,Z=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,V),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(n.TEXTURE_2D,0,V,ee,de,Z,Q,ge,T.data)}F.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function oe(F,T,Q){let ge=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ge=n.TEXTURE_3D);const he=ye(F,T),Ie=T.source;t.bindTexture(ge,F.__webglTexture,n.TEXTURE0+Q);const Re=i.get(Ie);if(Ie.version!==Re.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Z=mt.getPrimaries(mt.workingColorSpace),Se=T.colorSpace===Ur?null:mt.getPrimaries(T.colorSpace),Xe=T.colorSpace===Ur||Z===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ce=v(T.image,!1,r.maxTextureSize);ce=Oe(T,ce);const we=s.convert(T.format,T.colorSpace),H=s.convert(T.type);let ae=E(T.internalFormat,we,H,T.normalized,T.colorSpace,T.isVideoTexture);Te(ge,T);let se;const Ne=T.mipmaps,Me=T.isVideoTexture!==!0,V=Re.__version===void 0||he===!0,ee=Ie.dataReady,de=S(T,ce);if(T.isDepthTexture)ae=y(T.format===kr,T.type),V&&(Me?t.texStorage2D(n.TEXTURE_2D,1,ae,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,ae,ce.width,ce.height,0,we,H,null));else if(T.isDataTexture)if(Ne.length>0){Me&&V&&t.texStorage2D(n.TEXTURE_2D,de,ae,Ne[0].width,Ne[0].height);for(let Z=0,Se=Ne.length;Z<Se;Z++)se=Ne[Z],Me?ee&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,se.width,se.height,we,H,se.data):t.texImage2D(n.TEXTURE_2D,Z,ae,se.width,se.height,0,we,H,se.data);T.generateMipmaps=!1}else Me?(V&&t.texStorage2D(n.TEXTURE_2D,de,ae,ce.width,ce.height),ee&&ie(T,ce,we,H)):t.texImage2D(n.TEXTURE_2D,0,ae,ce.width,ce.height,0,we,H,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&V&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ae,Ne[0].width,Ne[0].height,ce.depth);for(let Z=0,Se=Ne.length;Z<Se;Z++)if(se=Ne[Z],T.format!==$i)if(we!==null)if(Me){if(ee)if(T.layerUpdates.size>0){const Xe=jg(se.width,se.height,T.format,T.type);for(const Le of T.layerUpdates){const lt=se.data.subarray(Le*Xe/se.data.BYTES_PER_ELEMENT,(Le+1)*Xe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,Le,se.width,se.height,1,we,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,se.width,se.height,ce.depth,we,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,ae,se.width,se.height,ce.depth,0,se.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,se.width,se.height,ce.depth,we,H,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,ae,se.width,se.height,ce.depth,0,we,H,se.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&V&&t.texStorage2D(n.TEXTURE_2D,de,ae,Ne[0].width,Ne[0].height);for(let Z=0,Se=Ne.length;Z<Se;Z++)se=Ne[Z],T.format!==$i?we!==null?Me?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,se.width,se.height,we,se.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,ae,se.width,se.height,0,se.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?ee&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,se.width,se.height,we,H,se.data):t.texImage2D(n.TEXTURE_2D,Z,ae,se.width,se.height,0,we,H,se.data)}else if(T.isDataArrayTexture)if(Me){if(V&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ae,ce.width,ce.height,ce.depth),ee)if(T.layerUpdates.size>0){const Z=jg(ce.width,ce.height,T.format,T.type);for(const Se of T.layerUpdates){const Xe=ce.data.subarray(Se*Z/ce.data.BYTES_PER_ELEMENT,(Se+1)*Z/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,ce.width,ce.height,1,we,H,Xe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,we,H,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,ce.width,ce.height,ce.depth,0,we,H,ce.data);else if(T.isData3DTexture)Me?(V&&t.texStorage3D(n.TEXTURE_3D,de,ae,ce.width,ce.height,ce.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,we,H,ce.data)):t.texImage3D(n.TEXTURE_3D,0,ae,ce.width,ce.height,ce.depth,0,we,H,ce.data);else if(T.isFramebufferTexture){if(V)if(Me)t.texStorage2D(n.TEXTURE_2D,de,ae,ce.width,ce.height);else{let Z=ce.width,Se=ce.height;for(let Xe=0;Xe<de;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,ae,Z,Se,0,we,H,null),Z>>=1,Se>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const Z=n.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),ce.parentNode!==Z){Z.appendChild(ce),d.add(T),Z.onpaint=Se=>{const Xe=Se.changedElements;for(const Le of d)Xe.includes(Le.image)&&(Le.needsUpdate=!0)},Z.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ce);else{const Xe=n.RGBA,Le=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,Le,lt,ce)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Me&&V){const Z=je(Ne[0]);t.texStorage2D(n.TEXTURE_2D,de,ae,Z.width,Z.height)}for(let Z=0,Se=Ne.length;Z<Se;Z++)se=Ne[Z],Me?ee&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,we,H,se):t.texImage2D(n.TEXTURE_2D,Z,ae,we,H,se);T.generateMipmaps=!1}else if(Me){if(V){const Z=je(ce);t.texStorage2D(n.TEXTURE_2D,de,ae,Z.width,Z.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,H,ce)}else t.texImage2D(n.TEXTURE_2D,0,ae,we,H,ce);M(T)&&T.mipmapsAutoUpdate===!0&&_(ge),Re.__version=Ie.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function re(F,T,Q){if(T.image.length!==6)return;const ge=ye(F,T),he=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Q);const Ie=i.get(he);if(he.version!==Ie.__version||ge===!0){t.activeTexture(n.TEXTURE0+Q);const Re=mt.getPrimaries(mt.workingColorSpace),le=T.colorSpace===Ur?null:mt.getPrimaries(T.colorSpace),ce=T.colorSpace===Ur||Re===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const we=T.isCompressedTexture||T.image[0].isCompressedTexture,H=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let Le=0;Le<6;Le++)!we&&!H?ae[Le]=v(T.image[Le],!0,r.maxCubemapSize):ae[Le]=H?T.image[Le].image:T.image[Le],ae[Le]=Oe(T,ae[Le]);const se=ae[0],Ne=s.convert(T.format,T.colorSpace),Me=s.convert(T.type);let V=E(T.internalFormat,Ne,Me,T.normalized,T.colorSpace);const ee=T.isVideoTexture!==!0,de=Ie.__version===void 0||ge===!0,Z=he.dataReady;let Se=S(T,se);Te(n.TEXTURE_CUBE_MAP,T);let Xe;if(T.isDepthTexture){if(V=y(T.format===kr,T.type),de)if(ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,V,se.width,se.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,V,se.width,se.height,0,Ne,Me,null)}else if(we){ee&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,V,se.width,se.height);for(let Le=0;Le<6;Le++){Xe=ae[Le].mipmaps;for(let lt=0;lt<Xe.length;lt++){const bt=Xe[lt];T.format!==$i?Ne!==null?ee?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,0,0,bt.width,bt.height,Ne,bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,V,bt.width,bt.height,0,bt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,0,0,bt.width,bt.height,Ne,Me,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,V,bt.width,bt.height,0,Ne,Me,bt.data)}}}else{if(Xe=T.mipmaps,ee&&de){Xe.length>0&&Se++;const Le=je(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,V,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(H){ee?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ae[Le].width,ae[Le].height,Ne,Me,ae[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,V,ae[Le].width,ae[Le].height,0,Ne,Me,ae[Le].data);for(let lt=0;lt<Xe.length;lt++){const Ct=Xe[lt].image[Le].image;ee?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,0,0,Ct.width,Ct.height,Ne,Me,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,V,Ct.width,Ct.height,0,Ne,Me,Ct.data)}}else{ee?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Ne,Me,ae[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,V,Ne,Me,ae[Le]);for(let lt=0;lt<Xe.length;lt++){const bt=Xe[lt];ee?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,0,0,Ne,Me,bt.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,V,Ne,Me,bt.image[Le])}}}M(T)&&T.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Ie.__version=he.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function ue(F,T,Q,ge,he,Ie){const Re=s.convert(Q.format,Q.colorSpace),le=s.convert(Q.type),ce=E(Q.internalFormat,Re,le,Q.normalized,Q.colorSpace),we=i.get(T),H=i.get(Q);if(H.__renderTarget=T,!we.__hasExternalTextures){const ae=Math.max(1,T.width>>Ie),se=Math.max(1,T.height>>Ie);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Ie,ce,ae,se,T.depth,0,Re,le,null):t.texImage2D(he,Ie,ce,ae,se,0,Re,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),Pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,he,H.__webglTexture,0,ut(T)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,he,H.__webglTexture,Ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(F,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,F),T.depthBuffer){const ge=T.depthTexture,he=ge&&ge.isDepthTexture?ge.type:null,Ie=y(T.stencilBuffer,he),Re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(T),Ie,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(T),Ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,F)}else{const ge=T.textures;for(let he=0;he<ge.length;he++){const Ie=ge[he],Re=s.convert(Ie.format,Ie.colorSpace),le=s.convert(Ie.type),ce=E(Ie.internalFormat,Re,le,Ie.normalized,Ie.colorSpace);Pe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(T),ce,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(T),ce,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ce,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(F,T,Q){const ge=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(T.depthTexture);he.__renderTarget=T;const Ie=ge?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||Ie.width!==T.width||Ie.height!==T.height)&&(Ie.width=T.width,Ie.height=T.height,T.depthTexture.needsUpdate=!0),ge?ve(T.depthTexture,0):me(T.depthTexture,0);const Re=he.__webglTexture,le=ut(T),ce=ge?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,we=T.depthTexture.format===kr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Jr)Pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ce,Re,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,we,ce,Re,0);else if(T.depthTexture.format===kr)Pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ce,Re,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,we,ce,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(F){const T=i.get(F),Q=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){const ge=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ge){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ge.removeEventListener("dispose",he)};ge.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=ge}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let ge=0;ge<6;ge++)Fe(T.__webglFramebuffer[ge],F,ge);else F.texture.mipmaps.length>0?Fe(T.__webglFramebuffer[0],F,0):Fe(T.__webglFramebuffer,F,0);else if(Q){T.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ge]),T.__webglDepthbuffer[ge]===void 0)T.__webglDepthbuffer[ge]=n.createRenderbuffer(),ze(T.__webglDepthbuffer[ge],F,!1);else{const he=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ie)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ze(T.__webglDepthbuffer,F,!1);else{const he=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(F,T,Q){const ge=i.get(F);T!==void 0&&ue(ge.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Ge(F)}function Ke(F){const T=F.texture,Q=i.get(F),ge=i.get(T);F.addEventListener("dispose",G),R(F);const he=F.textures,Ie=F.isWebGLCubeRenderTarget===!0,Re=he.length>1;if(Re||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=T.version,o.memory.textures++),Ie){Q.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps.length>0){Q.__webglFramebuffer[le]=[];for(let ce=0;ce<T.mipmaps.length;ce++)Q.__webglFramebuffer[le][ce]=n.createFramebuffer()}else Q.__webglFramebuffer[le]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)Q.__webglFramebuffer[le]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Re)for(let le=0,ce=he.length;le<ce;le++){const we=i.get(he[le]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Pe(F)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let le=0;le<he.length;le++){const ce=he[le];Q.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[le]);const we=s.convert(ce.format,ce.colorSpace),H=s.convert(ce.type),ae=E(ce.internalFormat,we,H,ce.normalized,ce.colorSpace,F.isXRRenderTarget===!0),se=ut(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ae,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,Q.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ze(Q.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),Te(n.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)ue(Q.__webglFramebuffer[le][ce],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else ue(Q.__webglFramebuffer[le],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);M(T)?_(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let le=0,ce=he.length;le<ce;le++){const we=he[le],H=i.get(we);let ae=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ae=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,H.__webglTexture),Te(ae,we),ue(Q.__webglFramebuffer,F,we,n.COLOR_ATTACHMENT0+le,ae,0),M(we)&&_(ae)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(le=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,ge.__webglTexture),Te(le,T),T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)ue(Q.__webglFramebuffer[ce],F,T,n.COLOR_ATTACHMENT0,le,ce);else ue(Q.__webglFramebuffer,F,T,n.COLOR_ATTACHMENT0,le,0);M(T)?_(le):T.mipmaps.length>0&&n.texParameteri(le,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Ge(F)}function B(F){const T=F.textures;for(let Q=0,ge=T.length;Q<ge;Q++){const he=T[Q];if(M(he)&&he.mipmapsAutoUpdate===!0){const Ie=w(F),Re=i.get(he).__webglTexture;t.bindTexture(Ie,Re),_(Ie),t.unbindTexture()}}}const Qe=[];function Ze(F){if(F.samples>0){if(Pe(F)===!1){const T=F.textures,Q=F.width,ge=F.height;let he=n.COLOR_BUFFER_BIT;const Ie=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(F),le=T.length>1;if(le)for(let we=0;we<T.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<T.length;we++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const H=i.get(T[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,Q,ge,0,0,Q,ge,he,n.NEAREST),c===!0&&(Qe.length=0,Qe.push(n.COLOR_ATTACHMENT0+we),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Qe.push(Ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let we=0;we<T.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const H=i.get(T[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const T=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ut(F){return Math.min(r.maxSamples,F.samples)}function Pe(F){const T=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ht(F){const T=o.render.frame;u.get(F)!==T&&(u.set(F,T),F.update())}function Oe(F,T){const Q=F.colorSpace,ge=F.format,he=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Q!==bu&&Q!==Ur&&(mt.getTransfer(Q)===Et?(ge!==$i||he!==ii)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",Q)),T}function je(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=xe,this.resetTextureUnits=P,this.getTextureUnits=$,this.setTextureUnits=K,this.setTexture2D=me,this.setTexture2DArray=Ee,this.setTexture3D=Ae,this.setTextureCube=ve,this.rebindTextures=Ce,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Pe,this.dispose=q}function U3(n,e){function t(i,r=Ur){let s;const o=mt.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===Em)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===y_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===x_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===g_)return n.BYTE;if(i===v_)return n.SHORT;if(i===sl)return n.UNSIGNED_SHORT;if(i===wm)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===__)return n.ALPHA;if(i===M_)return n.RGB;if(i===$i)return n.RGBA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===kr)return n.DEPTH_STENCIL;if(i===bm)return n.RED;if(i===Am)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===Rm)return n.RG_INTEGER;if(i===Cm)return n.RGBA_INTEGER;if(i===qc||i===Yc||i===$c||i===Kc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===qc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===qc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$c)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nd||i===Dd||i===Ud||i===Fd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ud)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Od||i===zd||i===kd||i===Bd||i===Hd||i===Eu||i===Gd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Od||i===zd)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===kd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bd)return s.COMPRESSED_R11_EAC;if(i===Hd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Eu)return s.COMPRESSED_RG11_EAC;if(i===Gd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vd||i===Wd||i===Xd||i===qd||i===Yd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep||i===tp||i===np)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Vd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$d)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ep)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===np)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ip||i===rp||i===sp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ip)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===op||i===ap||i===Tu||i===lp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===op)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ap)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const F3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class z3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new G_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new tn({vertexShader:F3,fragmentShader:O3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new _r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k3 extends Ds{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new z3,f={},v=t.getContextAttributes();let M=null,_=null;const w=[],E=[],y=new be;let S=null,R=null;const A=new qn;A.viewport=new zt;const N=new qn;N.viewport=new zt;const G=[A,N],X=new KE;let O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let me=w[j];return me===void 0&&(me=new Vh,w[j]=me),me.getTargetRaySpace()},this.getControllerGrip=function(j){let me=w[j];return me===void 0&&(me=new Vh,w[j]=me),me.getGripSpace()},this.getHand=function(j){let me=w[j];return me===void 0&&(me=new Vh,w[j]=me),me.getHandSpace()};function W(j){const me=E.indexOf(j.inputSource);if(me===-1)return;const Ee=w[me];Ee!==void 0&&(Ee.update(j.inputSource,j.frame,l||o),Ee.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",k);for(let j=0;j<w.length;j++){const me=E[j];me!==null&&(E[j]=null,w[j].disconnect(me))}O=null,q=null,m.reset();for(const j in f)delete f[j];if(e.setRenderTarget(M),p=null,h=null,d=null,r=null,_=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),R!==null){const j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",D),r.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ae=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?kr:Jr,Ae=v.stencil?Oo:Qi);const Be={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Be),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Hn(h.textureWidth,h.textureHeight,{format:$i,type:ii,depthTexture:new ko(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Hn(p.framebufferWidth,p.framebufferHeight,{format:$i,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(j){for(let me=0;me<j.removed.length;me++){const Ee=j.removed[me],Ae=E.indexOf(Ee);Ae>=0&&(E[Ae]=null,w[Ae].disconnect(Ee))}for(let me=0;me<j.added.length;me++){const Ee=j.added[me];let Ae=E.indexOf(Ee);if(Ae===-1){for(let Be=0;Be<w.length;Be++)if(Be>=E.length){E.push(Ee),Ae=Be;break}else if(E[Be]===null){E[Be]=Ee,Ae=Be;break}if(Ae===-1)break}const ve=w[Ae];ve&&ve.connect(Ee)}}function L(j,me){me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let me=j.near,Ee=j.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),X.near=N.near=A.near=me,X.far=N.far=A.far=Ee,(O!==X.near||q!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),O=X.near,q=X.far),X.layers.mask=j.layers.mask|6,A.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;const Ae=j.parent,ve=X.cameras;L(X,Ae);for(let Be=0;Be<ve.length;Be++)L(ve[Be],Ae);X.projectionMatrix.copy(A.projectionMatrix),X.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),P(j,X,Ae)};function P(j,me,Ee){Ee===null?j.matrix.copy(me.matrixWorld):(j.matrix.copy(Ee.matrixWorld),j.matrix.invert(),j.matrix.multiply(me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(me.projectionMatrix),j.projectionMatrixInverse.copy(me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Pu*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(j){return f[j]};let $=null;function K(j,me){if(u=me.getViewerPose(l||o),g=me,u!==null){const Ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ae=!1;Ee.length!==X.cameras.length&&(X.cameras.length=0,Ae=!0);for(let ne=0;ne<Ee.length;ne++){const Te=Ee[ne];let ye=null;if(p!==null)ye=p.getViewport(Te);else{const ie=d.getViewSubImage(h,Te);ye=ie.viewport,ne===0&&(e.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(_))}let J=G[ne];J===void 0&&(J=new qn,J.layers.enable(ne),J.viewport=new zt,G[ne]=J),J.matrix.fromArray(Te.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Te.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ye.x,ye.y,ye.width,ye.height),ne===0&&(X.matrix.copy(J.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ae===!0&&X.cameras.push(J)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const ne=d.getDepthInformation(Ee[0]);ne&&ne.isValid&&ne.texture&&m.init(ne,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let ne=0;ne<Ee.length;ne++){const Te=Ee[ne].camera;if(Te){let ye=f[Te];ye||(ye=new G_,f[Te]=ye);const J=d.getCameraImage(Te);ye.sourceTexture=J}}}}for(let Ee=0;Ee<w.length;Ee++){const Ae=E[Ee],ve=w[Ee];Ae!==null&&ve!==void 0&&ve.update(Ae,me,l||o)}$&&$(j,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}const xe=new i1;xe.setAnimationLoop(K),this.setAnimationLoop=function(j){$=j},this.dispose=function(){}}}const B3=new wt,d1=new st;d1.set(-1,0,0,0,1,0,0,0,1);function H3(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Q_(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,v,M,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===An&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===An&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=e.get(f),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(B3.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(d1),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===An&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function G3(n,e,t,i){let r={},s={};function o(v,M){const _=M.program;i.uniformBlockBinding(v,_,r[v.id])}function a(v,M){let _=r[v.id];_===void 0&&(g(v),_=c(v),r[v.id]=_,v.addEventListener("dispose",m));const w=M.program;i.updateUBOMapping(v,w);const E=e.render.frame;s[v.id]!==E&&(l(v),s[v.id]=E)}function c(v){const M=n.createBuffer(),_=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(v){const M=r[v.id],_=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,y=_.length;E<y;E++){const S=_[E];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)u(S[R],E,R,w);else u(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,M,_,w){if(h(v,M,_,w)===!0){const E=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let R=0;R<y.length;R++){const A=y[R],N=x(A,!0);d(A,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function d(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function h(v,M,_,w){const E=v.value,y=M+"_"+_;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);const S=w[y];let R=!1;for(let A=0;A<E.length;A++)p(E[A],S,A)===!0&&(R=!0);return R}return p(E,w,y)}function p(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{const w=M[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){const M=v.uniforms;let _=0;const w=16;for(let y=0,S=M.length;y<S;y++){const R=Array.isArray(M[y])?M[y]:[M[y]];for(let A=0,N=R.length;A<N;A++){const G=R[A],X=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(M[y])||Array.isArray(G.value);let q=_;for(let D=0,k=X.length;D<k;D++){const L=X[D],P=x(L,O),$=_%w,K=$%P.boundary,xe=$+K;_+=K,xe!==0&&w-xe<P.storage&&(_+=w-xe),D===0&&(q=_),_+=P.storage}const W=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new W((_-q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=q}}const E=_%w;return E>0&&(_+=w-E),v.__size=_,v.__cache={},this}function x(v,M){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){const M=v.target;M.removeEventListener("dispose",m),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:f}}const V3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gi=null;function W3(){return Gi===null&&(Gi=new U_(V3,16,16,Rs,Bn),Gi.name="DFG_LUT",Gi.minFilter=$n,Gi.magFilter=$n,Gi.wrapS=hr,Gi.wrapT=hr,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}class X3{constructor(e={}){const{canvas:t=Rw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=ii}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const x=p,m=new Set([Cm,Rm,Am]),f=new Set([ii,Qi,sl,Oo,Em,Tm]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const y=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,G=null,X=null,O=null,q=null;this._outputColorSpace=ni;let W=0,D=0,k=null,L=-1,P=null;const $=new zt,K=new zt;let xe=null;const j=new $e(0);let me=0,Ee=t.width,Ae=t.height,ve=1,Be=null,at=null;const ne=new zt(0,0,Ee,Ae),Te=new zt(0,0,Ee,Ae);let ye=!1;const J=new al,ie=new Dm;let oe=!1,re=!1;const ue=new wt,ze=new z,Fe=new zt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ce=!1;function Ke(){return k===null?ve:1}let B=i;function Qe(C,Y){return t.getContext(C,Y)}let Ze,ut,Pe,ht,Oe,je,F,T,Q,ge,he,Ie,Re,le,ce,we,H,ae,se,Ne,Me,V,ee;try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gm}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),B===null){const Y="webgl2";if(B=Qe(Y,C),B===null)throw Qe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(C){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),_t("WebGLRenderer: "+C.message),C}function de(){Ze=new $b(B),Ze.init(),Me=new U3(B,Ze),ut=new Ob(B,Ze,e,Me),Pe=new N3(B,Ze),ut.reversedDepthBuffer&&h&&Pe.buffers.depth.setReversed(!0),X=B.createFramebuffer(),O=B.createFramebuffer(),q=B.createFramebuffer(),ht=new Jb(B),Oe=new x3,je=new D3(B,Ze,Pe,Oe,ut,Me,ht),F=new Yb(A),T=new jE(B),V=new Ub(B,T),Q=new Kb(B,T,ht,V),ge=new jb(B,Q,T,V,ht),ae=new Qb(B,ut,je),ce=new zb(Oe),he=new y3(A,F,Ze,ut,V,ce),Ie=new H3(A,Oe),Re=new M3,le=new A3(Ze),H=new Db(A,F,Pe,ge,g,c),we=new I3(A,ge,ut),ee=new G3(B,ht,ut,Pe),se=new Fb(B,Ze,ht),Ne=new Zb(B,Ze,ht),ht.programs=he.programs,A.capabilities=ut,A.extensions=Ze,A.properties=Oe,A.renderLists=Re,A.shadowMap=we,A.state=Pe,A.info=ht}x!==ii&&(R=new tA(x,t.width,t.height,a,r,s));const Z=new k3(A,B);this.xr=Z,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=Ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(C){C!==void 0&&(ve=C,this.setSize(Ee,Ae,!1))},this.getSize=function(C){return C.set(Ee,Ae)},this.setSize=function(C,Y,b=!0){if(Z.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=C,Ae=Y,t.width=Math.floor(C*ve),t.height=Math.floor(Y*ve),b===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(Ee*ve,Ae*ve).floor()},this.setDrawingBufferSize=function(C,Y,b){Ee=C,Ae=Y,ve=b,t.width=Math.floor(C*b),t.height=Math.floor(Y*b),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(x===ii){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy($)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,Y,b,I){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,Y,b,I),Pe.viewport($.copy(ne).multiplyScalar(Ke()).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,Y,b,I){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,Y,b,I),Pe.scissor(K.copy(Te).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(C){Pe.setScissorTest(ye=C)},this.setOpaqueSort=function(C){Be=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,b=!0){let I=0;if(C){let U=!1;if(k!==null){const te=k.texture.format;U=m.has(te)}if(U){const te=k.texture.type,fe=f.has(te),_e=H.getClearColor(),pe=H.getClearAlpha(),Ue=_e.r,Je=_e.g,rt=_e.b;fe?(v[0]=Ue,v[1]=Je,v[2]=rt,v[3]=pe,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Ue,M[1]=Je,M[2]=rt,M[3]=pe,B.clearBufferiv(B.COLOR,0,M))}else I|=B.COLOR_BUFFER_BIT}Y&&(I|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),b&&(I|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&B.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),G=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),H.dispose(),Re.dispose(),le.dispose(),je.dispose(),Oe.dispose(),F.dispose(),ge.dispose(),Q.dispose(),V.dispose(),ee.dispose(),he.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Si),Z.removeEventListener("sessionend",In),Dt.stop()};function Se(C){C.preventDefault(),Cu("WebGLRenderer: Context Lost."),N=!0}function Xe(){Cu("WebGLRenderer: Context Restored."),N=!1;const C=ht.autoReset,Y=we.enabled,b=we.autoUpdate,I=we.needsUpdate,U=we.type;de(),ht.autoReset=C,we.enabled=Y,we.autoUpdate=b,we.needsUpdate=I,we.type=U}function Le(C){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){const Y=C.target;Y.removeEventListener("dispose",lt),bt(Y)}function bt(C){Ct(C),Oe.remove(C)}function Ct(C){const Y=Oe.get(C).programs;Y!==void 0&&(Y.forEach(function(b){he.releaseProgram(b)}),C.isShaderMaterial&&he.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,b,I,U,te){Y===null&&(Y=Ge);const fe=U.isMesh&&U.matrixWorld.determinantAffine()<0,_e=ss(C,Y,b,I,U);Pe.setMaterial(I,fe);let pe=b.index,Ue=1;if(I.wireframe===!0){if(pe=Q.getWireframeAttribute(b),pe===void 0)return;Ue=2}const Je=b.drawRange,rt=b.attributes.position;let Ve=Je.start*Ue,it=(Je.start+Je.count)*Ue;te!==null&&(Ve=Math.max(Ve,te.start*Ue),it=Math.min(it,(te.start+te.count)*Ue)),pe!==null?(Ve=Math.max(Ve,0),it=Math.min(it,pe.count)):rt!=null&&(Ve=Math.max(Ve,0),it=Math.min(it,rt.count));const Rt=it-Ve;if(Rt<0||Rt===1/0)return;V.setup(U,I,_e,b,pe);let vt,ot=se;if(pe!==null&&(vt=T.get(pe),ot=Ne,ot.setIndex(vt)),U.isMesh)I.wireframe===!0?(Pe.setLineWidth(I.wireframeLinewidth*Ke()),ot.setMode(B.LINES)):ot.setMode(B.TRIANGLES);else if(U.isLine){let Ut=I.linewidth;Ut===void 0&&(Ut=1),Pe.setLineWidth(Ut*Ke()),U.isLineSegments?ot.setMode(B.LINES):U.isLineLoop?ot.setMode(B.LINE_LOOP):ot.setMode(B.LINE_STRIP)}else U.isPoints?ot.setMode(B.POINTS):U.isSprite&&ot.setMode(B.TRIANGLES);if(U.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))ot.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ut=U._multiDrawStarts,We=U._multiDrawCounts,Yt=U._multiDrawCount,yt=pe?T.get(pe).bytesPerElement:1,fn=Oe.get(I).currentProgram.getUniforms();for(let $t=0;$t<Yt;$t++)fn.setValue(B,"_gl_DrawID",$t),ot.render(Ut[$t]/yt,We[$t])}else if(U.isInstancedMesh)ot.renderInstances(Ve,Rt,U.count);else if(b.isInstancedBufferGeometry){const Ut=b._maxInstanceCount!==void 0?b._maxInstanceCount:1/0,We=Math.min(b.instanceCount,Ut);ot.renderInstances(Ve,Rt,We)}else ot.render(Ve,Rt)};function At(C,Y,b,I){G!==null&&C.isNodeMaterial&&G.setObject(I,C),oe===!0&&ce.setState(C,b,!1),C.transparent===!0&&C.side===cn&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,Dn(C,Y,I),C.side=As,C.needsUpdate=!0,Dn(C,Y,I),C.side=cn):Dn(C,Y,I)}this.compile=function(C,Y,b=null){b===null&&(b=C),G!==null&&G.renderStart(C,Y,b),E=le.get(b),E.init(Y),S.push(E),b.traverseVisible(function(U){U.isLight&&U.layers.test(Y.layers)&&(E.pushLight(U),U.castShadow&&E.pushShadow(U))}),C!==b&&C.traverseVisible(function(U){U.isLight&&U.layers.test(Y.layers)&&(E.pushLight(U),U.castShadow&&E.pushShadow(U))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),re=this.localClippingEnabled,oe=ce.init(this.clippingPlanes,re),oe===!0&&ce.setGlobalState(this.clippingPlanes,Y),G!==null&&we.render(E.state.shadowsArray,b,Y);const I=new Set;return C.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let fe=0;fe<te.length;fe++){const _e=te[fe];At(_e,b,Y,U),I.add(_e)}else At(te,b,Y,U),I.add(te)}),E=S.pop(),G!==null&&G.renderEnd(),I},this.compileAsync=function(C,Y,b=null){const I=this.compile(C,Y,b);return new Promise(U=>{function te(){if(I.forEach(function(fe){const pe=Oe.get(fe).currentProgram;(pe===void 0||pe.isReady())&&I.delete(fe)}),I.size===0){U(C);return}setTimeout(te,10)}Ze.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let hn=null;function Ln(C){hn&&hn(C)}function Si(){Dt.stop()}function In(){Dt.start()}const Dt=new i1;Dt.setAnimationLoop(Ln),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(C){hn=C,Z.setAnimationLoop(C),C===null?Dt.stop():Dt.start()},Z.addEventListener("sessionstart",Si),Z.addEventListener("sessionend",In),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(C,Y);const b=Z.enabled===!0&&Z.isPresenting===!0,I=R!==null&&(k===null||b)&&R.begin(A,k);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(Y),Y=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Y,k),E=le.get(C,S.length),E.init(Y),E.state.textureUnits=je.getTextureUnits(),S.push(E),ue.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ie.setFromArrayCamera(Y):J.setFromProjectionMatrix(ue,Ni,Y.reversedDepth),re=this.localClippingEnabled,oe=ce.init(this.clippingPlanes,re),w=Re.get(C,y.length),w.init(),y.push(w),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){const fe=A.xr.getDepthSensingMesh();fe!==null&&yn(fe,Y,-1/0,A.sortObjects)}yn(C,Y,0,A.sortObjects),w.finish(),G!==null&&G.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(Be,at),Ce=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ce&&H.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),oe===!0&&ce.beginShadows();const U=E.state.shadowsArray;if(we.render(U,C,Y),oe===!0&&ce.endShadows(),(I&&R.hasRenderPass())===!1){const fe=w.opaque,_e=w.transmissive;if(E.setupLights(),Y.isArrayCamera){const pe=Y.cameras;if(_e.length>0)for(let Ue=0,Je=pe.length;Ue<Je;Ue++){const rt=pe[Ue];Nn(fe,_e,C,rt)}Ce&&H.render(C);for(let Ue=0,Je=pe.length;Ue<Je;Ue++){const rt=pe[Ue];Wn(w,C,rt,rt.viewport)}}else _e.length>0&&Nn(fe,_e,C,Y),Ce&&H.render(C),Wn(w,C,Y)}k!==null&&D===0&&(je.updateMultisampleRenderTarget(k),je.updateRenderTargetMipmap(k)),I&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,Y),V.resetDefaultState(),L=-1,P=null,S.pop(),S.length>0?(E=S[S.length-1],je.setTextureUnits(E.state.textureUnits),oe===!0&&ce.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,G!==null&&G.renderEnd()};function yn(C,Y,b,I){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)b=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){const fe=Y.isArrayCamera?ie:J;if(!C.frustumCulled||C.intersectsFrustum(fe)){I&&Fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ue);const _e=ge.update(C),pe=C.material;pe.visible&&w.push(C,_e,pe,b,Fe.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){const fe=Y.isArrayCamera?ie:J;if(!C.frustumCulled||C.intersectsFrustum(fe)){const _e=ge.update(C),pe=C.material;if(I&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Fe.copy(C.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Fe.copy(_e.boundingSphere.center)),Fe.applyMatrix4(C.matrixWorld).applyMatrix4(ue)),Array.isArray(pe)){const Ue=_e.groups;for(let Je=0,rt=Ue.length;Je<rt;Je++){const Ve=Ue[Je],it=pe[Ve.materialIndex];it&&it.visible&&w.push(C,_e,it,b,Fe.z,Ve,Y)}}else pe.visible&&w.push(C,_e,pe,b,Fe.z,null,Y)}}}const te=C.children;for(let fe=0,_e=te.length;fe<_e;fe++)yn(te[fe],Y,b,I)}function Wn(C,Y,b,I){const{opaque:U,transmissive:te,transparent:fe}=C;E.setupLightsView(b),oe===!0&&ce.setGlobalState(A.clippingPlanes,b),I&&Pe.viewport($.copy(I)),U.length>0&&Qn(U,Y,b),te.length>0&&Qn(te,Y,b),fe.length>0&&Qn(fe,Y,b),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Nn(C,Y,b,I){if((b.isScene===!0?b.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[I.id]===void 0){const Ve=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[I.id]=new Hn(1,1,{generateMipmaps:!0,type:Ve?Bn:ii,minFilter:zr,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const te=E.state.transmissionRenderTarget[I.id],fe=I.viewport||$;te.setSize(fe.z*A.transmissionResolutionScale,fe.w*A.transmissionResolutionScale);const _e=A.getRenderTarget(),pe=A.getActiveCubeFace(),Ue=A.getActiveMipmapLevel();A.setRenderTarget(te),A.getClearColor(j),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),Ce&&H.render(b);const Je=A.toneMapping;A.toneMapping=pr;const rt=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),E.setupLightsView(I),oe===!0&&ce.setGlobalState(A.clippingPlanes,I),Qn(C,b,I),je.updateMultisampleRenderTarget(te),je.updateRenderTargetMipmap(te),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let it=0,Rt=Y.length;it<Rt;it++){const vt=Y[it],{object:ot,geometry:Ut,material:We,group:Yt}=vt;if(We.side===cn&&ot.layers.test(I.layers)){const yt=We.side;We.side=An,We.needsUpdate=!0,Sl(ot,b,I,Ut,We,Yt),We.side=yt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(je.updateMultisampleRenderTarget(te),je.updateRenderTargetMipmap(te))}A.setRenderTarget(_e,pe,Ue),A.setClearColor(j,me),rt!==void 0&&(I.viewport=rt),A.toneMapping=Je}function Qn(C,Y,b){const I=Y.isScene===!0?Y.overrideMaterial:null;for(let U=0,te=C.length;U<te;U++){const fe=C[U],{object:_e,geometry:pe,group:Ue}=fe;let Je=fe.material;Je.allowOverride===!0&&I!==null&&(Je=I),_e.layers.test(b.layers)&&Sl(_e,Y,b,pe,Je,Ue)}}function Sl(C,Y,b,I,U,te){G!==null&&U.isNodeMaterial&&G.setObject(C,U),C.onBeforeRender(A,Y,b,I,U,te),C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),U.onBeforeRender(A,Y,b,I,C,te),U.transparent===!0&&U.side===cn&&U.forceSinglePass===!1?(U.side=An,U.needsUpdate=!0,A.renderBufferDirect(b,Y,I,U,C,te),U.side=As,U.needsUpdate=!0,A.renderBufferDirect(b,Y,I,U,C,te),U.side=cn):A.renderBufferDirect(b,Y,I,U,C,te),C.onAfterRender(A,Y,b,I,U,te)}function ki(C){let Y=0;for(const b of C)b.texture!==null&&Y++;return Y}function Dn(C,Y,b){Y.isScene!==!0&&(Y=Ge);const I=Oe.get(C),U=E.state.lights,te=E.state.shadowsArray,fe=U.state.version,_e=he.getParameters(C,U.state,te,Y,b,E.state.lightProbeGridArray),pe=he.getProgramCacheKey(_e);let Ue=I.programs;I.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,I.fog=Y.fog;const Je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;I.envMap=F.get(C.envMap||I.environment,Je),I.envMapRotation=I.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Ue===void 0&&(C.addEventListener("dispose",lt),Ue=new Map,I.programs=Ue,I.programVariants=new Map);let rt=Ue.get(pe);if(rt!==void 0){if(I.currentProgram===rt&&I.lightsStateVersion===fe)return Tl(C,_e),rt}else _e.uniforms=he.getUniforms(C),G!==null&&C.isNodeMaterial&&G.build(C,b,_e),C.onBeforeCompile(_e,A),rt=he.acquireProgram(_e,pe),Ue.set(pe,rt),I.uniforms=_e.uniforms;const Ve=I.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=ce.uniform),Tl(C,_e),I.needsLights=er(C),I.lightsStateVersion=fe,I.needsLights&&(Ve.ambientLightColor.value=U.state.ambient,Ve.lightProbe.value=U.state.probe,Ve.sunLights.value=U.state.sun,Ve.sunLightShadows.value=U.state.sunShadow,Ve.directionalLights.value=U.state.directional,Ve.directionalLightShadows.value=U.state.directionalShadow,Ve.spotLights.value=U.state.spot,Ve.spotLightShadows.value=U.state.spotShadow,Ve.rectAreaLights.value=U.state.rectArea,Ve.ltc_1.value=U.state.rectAreaLTC1,Ve.ltc_2.value=U.state.rectAreaLTC2,Ve.pointLights.value=U.state.point,Ve.pointLightShadows.value=U.state.pointShadow,Ve.hemisphereLights.value=U.state.hemi,Ve.sunShadowMatrix.value=U.state.sunShadowMatrix,Ve.sunShadowCascade.value=U.state.sunShadowCascade,Ve.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ve.spotLightMatrix.value=U.state.spotLightMatrix,Ve.spotLightMap.value=U.state.spotLightMap,Ve.pointShadowMatrix.value=U.state.pointShadowMatrix),I.numLightProbeGrids=ki(E.state.lightProbeGridArray),I.currentProgram=rt,I.uniformsList=null,rt}function wl(C,Y,b,I,U){const te=Oe.get(C),fe=te.currentProgram.id+","+I+","+U;let _e=te.programVariants.get(fe);return _e===void 0?(_e=Dn(C,Y,b),te.programVariants.set(fe,_e)):(te.currentProgram=_e,te.uniformsList=null,te.outputColorSpace=I,te.toneMapping=U),_e}function El(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Jc.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Tl(C,Y){const b=Oe.get(C);b.outputColorSpace=Y.outputColorSpace,b.batching=Y.batching,b.batchingColor=Y.batchingColor,b.instancing=Y.instancing,b.instancingColor=Y.instancingColor,b.instancingMorph=Y.instancingMorph,b.skinning=Y.skinning,b.morphTargets=Y.morphTargets,b.morphNormals=Y.morphNormals,b.morphColors=Y.morphColors,b.morphTargetsCount=Y.morphTargetsCount,b.numClippingPlanes=Y.numClippingPlanes,b.numIntersection=Y.numClipIntersection,b.vertexAlphas=Y.vertexAlphas,b.vertexTangents=Y.vertexTangents,b.toneMapping=Y.toneMapping}function ss(C,Y,b,I,U){Y.isScene!==!0&&(Y=Ge),je.resetTextureUnits();const te=Y.fog,fe=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,_e=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:mt.workingColorSpace,pe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Ue=F.get(I.envMap||fe,pe),Je=I.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,rt=!!b.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Ve=!!b.morphAttributes.position,it=!!b.morphAttributes.normal,Rt=!!b.morphAttributes.color;let vt=pr;I.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=A.toneMapping);const ot=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,Ut=ot!==void 0?ot.length:0,We=Oe.get(I),Yt=E.state.lights;if(oe===!0&&(re===!0||C!==P)){const Ft=C===P&&I.id===L;ce.setState(I,C,Ft)}let yt=!1,fn=!1;I.version===We.__version?We.needsLights&&We.lightsStateVersion!==Yt.state.version||U.isBatchedMesh&&We.batching===!1||!U.isBatchedMesh&&We.batching===!0||U.isBatchedMesh&&We.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&We.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&We.instancing===!1||!U.isInstancedMesh&&We.instancing===!0||U.isSkinnedMesh&&We.skinning===!1||!U.isSkinnedMesh&&We.skinning===!0||U.isInstancedMesh&&We.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&We.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&We.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&We.instancingMorph===!1&&U.morphTexture!==null||We.envMap!==Ue||I.fog===!0&&We.fog!==te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ce.numPlanes||We.numIntersection!==ce.numIntersection)||We.vertexAlphas!==Je||We.vertexTangents!==rt||We.morphTargets!==Ve||We.morphNormals!==it||We.morphColors!==Rt||We.morphTargetsCount!==Ut||We.numLightProbeGrids!==ki(E.state.lightProbeGridArray)?yt=!0:(We.outputColorSpace!==_e||We.toneMapping!==vt)&&(fn=!0):(yt=!0,We.__version=I.version);let $t=We.currentProgram;(yt===!0||fn===!0)&&($t=fn===!0?wl(I,Y,U,_e,vt):Dn(I,Y,U),G&&I.isNodeMaterial&&G.onUpdateProgram(I,$t,We));let zs=!1,Ye=!1,Kt=!1;const xt=$t.getUniforms(),dn=We.uniforms;if(Pe.useProgram($t.program)&&(zs=!0,Ye=!0,Kt=!0),I.id!==L&&(L=I.id,Ye=!0),zs||P!==C){Pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xt.setValue(B,"projectionMatrix",C.projectionMatrix),xt.setValue(B,"viewMatrix",C.matrixWorldInverse);const on=xt.map.cameraPosition;on!==void 0&&on.setValue(B,ze.setFromMatrixPosition(C.matrixWorld)),ut.logarithmicDepthBuffer&&xt.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&xt.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),P!==C&&(P=C,Ye=!0,Kt=!0)}if(We.needsLights&&(Yt.state.sunShadowMap.length>0&&xt.setValue(B,"sunShadowMap",Yt.state.sunShadowMap,je),Yt.state.directionalShadowMap.length>0&&xt.setValue(B,"directionalShadowMap",Yt.state.directionalShadowMap,je),Yt.state.spotShadowMap.length>0&&xt.setValue(B,"spotShadowMap",Yt.state.spotShadowMap,je),Yt.state.pointShadowMap.length>0&&xt.setValue(B,"pointShadowMap",Yt.state.pointShadowMap,je)),U.isSkinnedMesh){xt.setOptional(B,U,"bindMatrix"),xt.setOptional(B,U,"bindMatrixInverse");const Ft=U.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),xt.setValue(B,"boneTexture",Ft.boneTexture,je))}U.isBatchedMesh&&(xt.setOptional(B,U,"batchingTexture"),xt.setValue(B,"batchingTexture",U._matricesTexture,je),xt.setOptional(B,U,"batchingIdTexture"),xt.setValue(B,"batchingIdTexture",U._indirectTexture,je),xt.setOptional(B,U,"batchingColorTexture"),U._colorsTexture!==null&&xt.setValue(B,"batchingColorTexture",U._colorsTexture,je));const wi=b.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&ae.update(U,b,$t),(Ye||We.receiveShadow!==U.receiveShadow)&&(We.receiveShadow=U.receiveShadow,xt.setValue(B,"receiveShadow",U.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&Y.environment!==null&&(dn.envMapIntensity.value=Y.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=W3()),Ye){if(xt.setValue(B,"toneMappingExposure",A.toneMappingExposure),We.needsLights&&rh(dn,Kt),te&&I.fog===!0&&Ie.refreshFogUniforms(dn,te),Ie.refreshMaterialUniforms(dn,I,ve,Ae,E.state.transmissionRenderTarget[C.id]),We.needsLights&&We.numLightProbeGrids>0){const Ft=_;let on=0;for(const tr of E.state.lightProbeGridArray)tr.texture!==null&&(Ft.textures[on]=tr.texture,Ft.min[on]=tr.boundingBox.min,Ft.max[on]=tr.boundingBox.max,Ft.resolution[on]=tr.resolution,on++);for(const tr in Ft)Ft[tr].length=on;dn.probesSH.value=Ft.textures,dn.probesMin.value=Ft.min,dn.probesMax.value=Ft.max,dn.probesResolution.value=Ft.resolution}Jc.upload(B,El(We),dn,je)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Jc.upload(B,El(We),dn,je),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&xt.setValue(B,"center",U.center),xt.setValue(B,"modelViewMatrix",U.modelViewMatrix),xt.setValue(B,"normalMatrix",U.normalMatrix),xt.setValue(B,"modelMatrix",U.matrixWorld),I.uniformsGroups!==void 0){const Ft=I.uniformsGroups;for(let on=0,tr=Ft.length;on<tr;on++){const Jm=Ft[on];ee.update(Jm,$t),ee.bind(Jm,$t)}}return $t}function rh(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function er(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(C,Y,b){const I=Oe.get(C);I.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),Oe.get(C.texture).__webglTexture=Y,Oe.get(C.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:b,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){const b=Oe.get(C);b.__webglFramebuffer=Y,b.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,b=0){k=C,W=Y,D=b;let I=null,U=!1,te=!1;if(C){const _e=Oe.get(C);if(_e.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(B.FRAMEBUFFER,_e.__webglFramebuffer),$.copy(C.viewport),K.copy(C.scissor),xe=C.scissorTest,Pe.viewport($),Pe.scissor(K),Pe.setScissorTest(xe),L=-1;return}else if(_e.__webglFramebuffer===void 0)je.setupRenderTarget(C);else if(_e.__hasExternalTextures)je.rebindTextures(C,Oe.get(C.texture).__webglTexture,Oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Je=C.depthTexture;if(_e.__boundDepthTexture!==Je){if(Je!==null&&Oe.has(Je)&&(C.width!==Je.image.width||C.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(C)}}const pe=C.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(te=!0);const Ue=Oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ue[Y])?I=Ue[Y][b]:I=Ue[Y],U=!0):C.samples>0&&je.useMultisampledRTT(C)===!1?I=Oe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ue)?I=Ue[b]:I=Ue,$.copy(C.viewport),K.copy(C.scissor),xe=C.scissorTest}else $.copy(ne).multiplyScalar(ve).floor(),K.copy(Te).multiplyScalar(ve).floor(),xe=ye;if(b!==0&&(I=X),Pe.bindFramebuffer(B.FRAMEBUFFER,I)&&Pe.drawBuffers(C,I),Pe.viewport($),Pe.scissor(K),Pe.setScissorTest(xe),U){const _e=Oe.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e.__webglTexture,b)}else if(te){const _e=Y;for(let pe=0;pe<C.textures.length;pe++){const Ue=Oe.get(C.textures[pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+pe,Ue.__webglTexture,b,_e)}}else if(C!==null&&b!==0){const _e=Oe.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,b)}L=-1};function bl(C){const Y=Oe.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=ut.textureFormatReadable(C.format),Y.__typeReadable=ut.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,b,I,U,te,fe,_e=0){if(!(C&&C.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&fe!==void 0&&(pe=pe[fe],Array.isArray(pe)&&(pe=pe[0])),pe){Pe.bindFramebuffer(B.FRAMEBUFFER,pe);try{const Ue=C.textures[_e],Je=Ue.format,rt=Ue.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Ve=bl(Ue);if(Ve.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-I&&b>=0&&b<=C.height-U&&B.readPixels(Y,b,I,U,Me.convert(Je),Me.convert(rt),te)}finally{const Ue=k!==null?Oe.get(k).__webglFramebuffer:null;Pe.bindFramebuffer(B.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(C,Y,b,I,U,te,fe,_e=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&fe!==void 0&&(pe=pe[fe],Array.isArray(pe)&&(pe=pe[0])),pe)if(Y>=0&&Y<=C.width-I&&b>=0&&b<=C.height-U){Pe.bindFramebuffer(B.FRAMEBUFFER,pe);const Ue=C.textures[_e],Je=Ue.format,rt=Ue.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Ve=bl(Ue);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.bufferData(B.PIXEL_PACK_BUFFER,te.byteLength,B.STREAM_READ),B.readPixels(Y,b,I,U,Me.convert(Je),Me.convert(rt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Rt=k!==null?Oe.get(k).__webglFramebuffer:null;Pe.bindFramebuffer(B.FRAMEBUFFER,Rt);const vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cw(B,vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(it),B.deleteSync(vt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,b=0){const I=Math.pow(2,-b),U=Math.floor(C.image.width*I),te=Math.floor(C.image.height*I),fe=Y!==null?Y.x:0,_e=Y!==null?Y.y:0;je.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,b,0,0,fe,_e,U,te),Pe.unbindTexture()},this.copyTextureToTexture=function(C,Y,b=null,I=null,U=0,te=0){let fe,_e,pe,Ue,Je,rt,Ve,it,Rt;const vt=C.isCompressedTexture?C.mipmaps[te]:C.image;if(b!==null)fe=b.max.x-b.min.x,_e=b.max.y-b.min.y,pe=b.isBox3?b.max.z-b.min.z:1,Ue=b.min.x,Je=b.min.y,rt=b.isBox3?b.min.z:0;else{const xt=Math.pow(2,-U);fe=Math.floor(vt.width*xt),_e=Math.floor(vt.height*xt),C.isDataArrayTexture?pe=vt.depth:C.isData3DTexture?pe=Math.floor(vt.depth*xt):pe=1,Ue=0,Je=0,rt=0}I!==null?(Ve=I.x,it=I.y,Rt=I.z):(Ve=0,it=0,Rt=0);const ot=Me.convert(Y.format),Ut=Me.convert(Y.type);let We;Y.isData3DTexture?(je.setTexture3D(Y,0),We=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(je.setTexture2DArray(Y,0),We=B.TEXTURE_2D_ARRAY):(je.setTexture2D(Y,0),We=B.TEXTURE_2D),Pe.activeTexture(B.TEXTURE0),Pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),Pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Pe.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);const Yt=Pe.getParameter(B.UNPACK_ROW_LENGTH),yt=Pe.getParameter(B.UNPACK_IMAGE_HEIGHT),fn=Pe.getParameter(B.UNPACK_SKIP_PIXELS),$t=Pe.getParameter(B.UNPACK_SKIP_ROWS),zs=Pe.getParameter(B.UNPACK_SKIP_IMAGES);Pe.pixelStorei(B.UNPACK_ROW_LENGTH,vt.width),Pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt.height),Pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ue),Pe.pixelStorei(B.UNPACK_SKIP_ROWS,Je),Pe.pixelStorei(B.UNPACK_SKIP_IMAGES,rt);const Ye=C.isDataArrayTexture||C.isData3DTexture,Kt=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const xt=Oe.get(C),dn=Oe.get(Y),wi=Oe.get(xt.__renderTarget),Ft=Oe.get(dn.__renderTarget);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,wi.__webglFramebuffer),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let on=0;on<pe;on++)Ye&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(C).__webglTexture,U,rt+on),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(Y).__webglTexture,te,Rt+on)),B.blitFramebuffer(Ue,Je,Ue+fe,Je+_e,Ve,it,Ve+fe,it+_e,B.DEPTH_BUFFER_BIT,B.NEAREST);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(U!==0||C.isRenderTargetTexture||Oe.has(C)){const xt=Oe.get(C),dn=Oe.get(Y);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,O),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let wi=0;wi<pe;wi++)Ye?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xt.__webglTexture,U,rt+wi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,U),Kt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dn.__webglTexture,te,Rt+wi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dn.__webglTexture,te),U!==0?B.blitFramebuffer(Ue,Je,Ue+fe,Je+_e,Ve,it,Ve+fe,it+_e,B.COLOR_BUFFER_BIT,B.NEAREST):Kt?B.copyTexSubImage3D(We,te,Ve,it,Rt+wi,Ue,Je,fe,_e):B.copyTexSubImage2D(We,te,Ve,it,Ue,Je,fe,_e);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Kt?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(We,te,Ve,it,Rt,fe,_e,pe,ot,Ut,vt.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(We,te,Ve,it,Rt,fe,_e,pe,ot,vt.data):B.texSubImage3D(We,te,Ve,it,Rt,fe,_e,pe,ot,Ut,vt):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,te,Ve,it,fe,_e,ot,Ut,vt.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,te,Ve,it,vt.width,vt.height,ot,vt.data):B.texSubImage2D(B.TEXTURE_2D,te,Ve,it,fe,_e,ot,Ut,vt);Pe.pixelStorei(B.UNPACK_ROW_LENGTH,Yt),Pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),Pe.pixelStorei(B.UNPACK_SKIP_PIXELS,fn),Pe.pixelStorei(B.UNPACK_SKIP_ROWS,$t),Pe.pixelStorei(B.UNPACK_SKIP_IMAGES,zs),te===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&B.generateMipmap(We),Pe.unbindTexture()},this.initRenderTarget=function(C){Oe.get(C).__webglFramebuffer===void 0&&je.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?je.setTextureCube(C,0):C.isData3DTexture?je.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?je.setTexture2DArray(C,0):je.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){W=0,D=0,k=null,Pe.reset(),V.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const Qc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const q3=new Bm(-1,1,1,-1,0,1);class Y3 extends Gt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}}const $3=new Y3;class Gm{constructor(e){this._mesh=new et($3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,q3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class K3 extends Yo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hl.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Mv extends Yo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Z3 extends Yo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class J3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new be);this._width=i.width,this._height=i.height,t=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new K3(Qc),this.copyPass.material.blending=Ms,this.timer=new ZE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mv!==void 0&&(o instanceof Mv?i=!0:o instanceof Z3&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Q3 extends Yo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $e}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const j3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Go extends Yo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(s,o,{type:Bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Hn(s,o,{type:Bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Hn(s,o,{type:Bn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=j3;this.highPassUniforms=hl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hl.clone(Qc.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:Qc.vertexShader,fragmentShader:Qc.fragmentShader,premultipliedAlpha:!0,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new Ps,this._fsQuad=new Gm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new be(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Go.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Go.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],c=o+1<e?t[o+1]:0,l=a+c;r.push((o*a+(o+1)*c)/l),s.push(l)}return new tn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Go.BlurDirectionX=new be(1,0);Go.BlurDirectionY=new be(0,1);const Sc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class eR extends Yo{constructor(){super(),this.isOutputPass=!0,this.uniforms=hl.clone(Sc.uniforms),this.material=new j_({name:Sc.name,uniforms:this.uniforms,vertexShader:Sc.vertexShader,fragmentShader:Sc.fragmentShader}),this._fsQuad=new Gm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ym?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ju?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_m&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const tR=73.42,tt=n=>tR*Math.pow(2,n/12),Ri=[[0,7,12,15],[-4,8,12,15],[-7,5,8,12],[-5,7,11,14]],nR=[[24,27,31,36],[24,27,32,36],[24,29,32,36],[23,26,31,35]],Sv=[24,-1,27,31,-1,30,27,-1,24,23,-1,26,29,-1,32,31,30,-1,27,-1,26,24,-1,-1];function iR(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=4,i.connect(t);const r=e.createGain();r.connect(i);const o=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let D=0;D<2;D+=1){const k=o.getChannelData(D);for(let L=0;L<k.length;L+=1)k[L]=(Math.random()*2-1)*Math.pow(1-L/k.length,3.4)}const a=e.createConvolver();a.buffer=o;const c=e.createGain();c.gain.value=.34,a.connect(c).connect(i);const l=e.createGain();l.connect(a);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),d=u.getChannelData(0);for(let D=0;D<d.length;D+=1)d[D]=Math.random()*2-1;const h=(D,k,L)=>{const P=e.createBufferSource();P.buffer=u,P.loop=!0;const $=e.createBiquadFilter();$.type=D,$.frequency.value=k,$.Q.value=L;const K=e.createGain();return K.gain.value=0,P.connect($).connect(K).connect(r),P.start(0,Math.random()),{filter:$,gain:K}},p=h("bandpass",420,.8),g=h("highpass",5200,.3),x=h("bandpass",900,.6),m=h("bandpass",2600,1.1),f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=260;const v=e.createGain();v.gain.value=0,f.connect(v).connect(r),v.connect(l);const M=Ri[0].map(D=>[-6,5].map(k=>{const L=e.createOscillator();return L.type="sawtooth",L.frequency.value=tt(D),L.detune.value=k,L.connect(f),L.start(),L})),_=(D,k,L)=>{const P=e.createOscillator();P.type=D,P.frequency.value=k;const $=e.createBiquadFilter();$.type="lowpass",$.frequency.value=L;const K=e.createGain();return K.gain.value=0,P.connect($).connect(K).connect(r),P.start(),{osc:P,gain:K}},w=_("sawtooth",60,420),E=_("square",40,900);let y=r,S=1;const R=(D,k,L,P,$,K,xe=.3,j=.008)=>{const me=e.createOscillator(),Ee=e.createGain();if(me.type=D,me.frequency.setValueAtTime(k,P),L!==k&&me.frequency.exponentialRampToValueAtTime(Math.max(20,L),P+$),Ee.gain.setValueAtTime(1e-4,P),Ee.gain.exponentialRampToValueAtTime(Math.max(2e-4,K*S),P+j),Ee.gain.exponentialRampToValueAtTime(1e-4,P+$),me.connect(Ee).connect(y),xe>0){const Ae=e.createGain();Ae.gain.value=xe,Ee.connect(Ae).connect(l)}me.start(P),me.stop(P+$+.05)},A=(D,k,L,P,$,K,xe=.2,j=.01,me=.8)=>{const Ee=e.createBufferSource();Ee.buffer=u,Ee.loop=!0;const Ae=e.createBiquadFilter();Ae.type=D,Ae.Q.value=me,Ae.frequency.setValueAtTime(k,P),L!==k&&Ae.frequency.exponentialRampToValueAtTime(L,P+$);const ve=e.createGain();if(ve.gain.setValueAtTime(1e-4,P),ve.gain.exponentialRampToValueAtTime(Math.max(2e-4,K*S),P+j),ve.gain.exponentialRampToValueAtTime(1e-4,P+$),Ee.connect(Ae).connect(ve).connect(y),xe>0){const Be=e.createGain();Be.gain.value=xe,ve.connect(Be).connect(l)}Ee.start(P,Math.random()),Ee.stop(P+$+.05)},N=(D,k,L)=>{const P=e.createOscillator();P.type="sawtooth",P.frequency.setValueAtTime(k*1.15,D),P.frequency.exponentialRampToValueAtTime(k*.8,D+.13);const $=e.createGain();$.gain.setValueAtTime(1e-4,D),$.gain.exponentialRampToValueAtTime(Math.max(2e-4,L*S),D+.02),$.gain.exponentialRampToValueAtTime(1e-4,D+.14);for(const[K,xe]of[[820,1],[1450,.6]]){const j=e.createBiquadFilter();j.type="bandpass",j.frequency.value=K,j.Q.value=6;const me=e.createGain();me.gain.value=xe,P.connect(j).connect(me).connect($)}$.connect(y),$.connect(l),P.start(D),P.stop(D+.18),A("bandpass",1500,900,D,.06,L*.25,.2,.006)};let G=0,X=0,O=0,q=0,W=0;return{update(D,k){G+=D;const L=e.currentTime;for(p.filter.frequency.setTargetAtTime(360+Math.sin(G*.13)*130+Math.sin(G*.41)*80,L,.4),p.gain.gain.setTargetAtTime(.13+Math.sin(G*.21)*.05,L,.4),g.gain.gain.setTargetAtTime(.018,L,.8),x.gain.gain.setTargetAtTime(k.air*k.air*.42,L,.12),x.filter.frequency.setTargetAtTime(500+k.air*1300,L,.12),m.gain.gain.setTargetAtTime(k.gas*.06*(.7+.3*Math.sin(G*5)),L,.2),f.frequency.setTargetAtTime(240+k.power*1100+k.danger*260,L,.9),v.gain.setTargetAtTime(.06+k.power*.025,L,1),w.gain.gain.setTargetAtTime(k.hum*.09,L,.3),L>=O&&(O=L+7.2,X=(X+1)%Ri.length,M.forEach((P,$)=>P.forEach(K=>K.frequency.setTargetAtTime(tt(Ri[X][$]),L,.5)))),q<L-1&&(q=L);q<L+.15;){y=r,S=1;const P=W%4===0,$=.05+k.danger*.12;if(R("sawtooth",tt(Ri[X][0]+(W%8===6?3:0)),tt(Ri[X][0]),q,.2,$*(P?1.2:.7),.25,.012),k.danger>.25&&(P&&R("sine",118,44,q,.32,.42*k.danger,.2),(W%8===4||W%8===7)&&A("bandpass",1700,700,q,.12,.16*k.danger,.4)),Math.random()<.05+k.power*.28){const K=nR[X],xe=tt(K[Math.floor(Math.random()*K.length)]);R("triangle",xe,xe,q,1.6,.03+k.power*.02,.9)}if(k.push>.05&&(R("sine",P?96:150,P?40:70,q,P?.26:.12,(P?.4:.16)*k.push,.15),W%2===1&&A("highpass",5200,7e3,q,.05,.09*k.push,.1,.003),W%8===0&&R("sawtooth",tt(Ri[X][2]),tt(Ri[X][2]),q,.7,.05*k.push,.5,.03)),k.organ>.02){const K=Sv[W%Sv.length];if(K>=0)for(const[xe,j]of[[0,1],[12,.4],[19,.16]])R("sine",tt(K+xe)*1.004,tt(K+xe),q,.21,.085*j*k.organ,.5,.018);if(W%6===0)R("triangle",tt(Ri[X][0]+12),tt(Ri[X][0]+12),q,.22,.12*k.organ,.3,.01);else if(W%2===0)for(const xe of[Ri[X][1],Ri[X][3]])R("square",tt(xe+12),tt(xe+12),q,.1,.02*k.organ,.3,.01)}W+=1,q+=.225}},crank(D){const k=e.currentTime;E.gain.gain.setTargetAtTime(D>0?.05+D*.05:0,k,.05),E.osc.frequency.setTargetAtTime(34+D*70+Math.sin(G*34)*5,k,.03)},play(D,k=1,L=0){if(k<=.02)return;const P=e.currentTime+.004;S=k;const $=e.createStereoPanner();if($.pan.value=Math.max(-.85,Math.min(.85,L)),$.connect(r),y=$,D==="jump")A("bandpass",500,1500,P,.16,.16,.1);else if(D==="land")R("sine",110,42,P,.2,.4,.1),A("lowpass",700,160,P,.16,.34,.15);else if(D==="step")A("lowpass",620,220,P,.06,.13,.05,.004);else if(D==="cape")A("lowpass",300,1400,P,.12,.45,.15,.03),A("lowpass",1200,260,P+.1,.22,.4,.2);else if(D==="grapple")A("highpass",1500,5200,P,.1,.26,.3,.003),R("square",540,130,P,.09,.09,.2),R("sawtooth",190,520,P+.05,.5,.05,.1);else if(D==="catch")R("triangle",1750,1650,P,.3,.13,.7,.002),R("triangle",2620,2580,P,.22,.07,.6,.002);else if(D==="vault")A("bandpass",350,2400,P,.42,.42,.3,.05);else if(D==="gust")A("bandpass",260,900,P,.3,.34,.1,.05);else if(D==="throw")for(let K=0;K<4;K+=1)A("bandpass",2400,3600,P+K*.055,.05,.2-K*.035,.2,.01,3);else if(D==="empty")R("square",150,110,P,.09,.05,0);else if(D==="swing")A("bandpass",700,1900,P,.16,.24,.1,.03,1.4);else if(D==="thud")R("sine",170,58,P,.16,.45,.15),A("lowpass",1500,300,P,.1,.4,.15,.003);else if(D==="ko")R("sine",150,38,P,.34,.6,.3),A("lowpass",2300,260,P,.2,.55,.3,.003),R("triangle",880,420,P,.18,.08,.6);else if(D==="pop")A("highpass",900,3e3,P,.07,.7,.5,.002),R("sine",420,90,P,.09,.4,.2,.002),A("bandpass",3200,1300,P+.04,1.1,.2,.3,.03);else if(D==="laugh"){const K=210+Math.random()*120;for(let xe=0;xe<7;xe+=1)N(P+xe*.16+(xe>3?.09:0),K*(1.18-xe*.045),.42)}else if(D==="hurt")R("square",130,52,P,.24,.2,.2),A("lowpass",900,150,P,.26,.55,.2);else if(D==="spotted")R("sawtooth",tt(23),tt(23),P,.5,.11,.7,.01),R("sawtooth",tt(24),tt(24),P,.5,.11,.7,.01),R("sawtooth",tt(30),tt(30),P+.09,.45,.09,.7,.01);else if(D==="shot")A("lowpass",3800,300,P,.16,.62,.5,.002),R("sine",230,50,P,.12,.4,.2,.002);else if(D==="switch")R("square",210,70,P,.1,.24,.3,.002),A("lowpass",2600,400,P,.12,.6,.4,.002),R("sawtooth",100,100,P+.08,.7,.09,.4,.02),R("triangle",tt(24),tt(24),P+.12,.9,.1,.9),R("triangle",tt(31),tt(31),P+.24,1.1,.1,.9);else if(D==="pulse")R("sine",190,34,P,.7,.75,.4,.004),R("sawtooth",1500,90,P,.4,.11,.6,.004),A("bandpass",4200,300,P,.6,.5,.5,.004);else if(D==="zap"){for(let K=0;K<5;K+=1)R("square",120+Math.random()*500,70,P+K*.045,.06,.13,.4,.002);R("sawtooth",80,420,P,.5,.14,.3,.02)}else if(D==="skim")A("bandpass",900,4200,P,.2,.2,.3,.05,2),R("triangle",tt(31),tt(31),P,.3,.09,.8,.004),R("triangle",tt(36),tt(36),P+.07,.4,.09,.9,.004);else if(D==="clang"){for(const[K,xe]of[[523,.9],[811,.7],[1274,.5],[1933,.3]])R("triangle",K,K*.99,P,xe,.15,.6,.002);A("highpass",2500,1800,P,.06,.45,.2,.002)}else if(D==="chute")A("lowpass",240,1100,P,.3,.36,.4,.06),R("triangle",tt(26),tt(19),P,.7,.07,.6,.04);else if(D==="whirr")R("sawtooth",190,560,P,.6,.1,.4,.05),R("square",1240,1240,P,.1,.06,.4),R("square",1240,1240,P+.17,.1,.06,.4);else if(D==="swoop")R("sawtooth",780,170,P,1.1,.13,.4,.06),A("bandpass",2600,500,P,1.1,.34,.3,.15);else if(D==="crash"){A("lowpass",3e3,200,P,.5,.7,.4,.002);for(let K=0;K<6;K+=1)R("triangle",400+Math.random()*1400,200,P+K*.06,.24,.07,.5,.002);R("sine",120,36,P,.5,.5,.3)}else if(D==="steam")A("highpass",1800,3400,P,1.5,.34,.4,.08),R("sine",tt(31),tt(36),P,.9,.12,.7,.1),R("sine",tt(31)*1.03,tt(36)*1.03,P,.9,.09,.7,.1);else if(D==="boiler")R("sine",130,28,P,.9,.85,.5,.003),A("lowpass",4200,140,P,1,.85,.6,.003),R("triangle",700,180,P,.7,.16,.6,.003);else if(D==="topple"){for(let K=0;K<14;K+=1)R("sine",tt(36-K*1.7),tt(34-K*2),P+K*.15,.4,.1,.6,.02);for(let K=0;K<6;K+=1)A("lowpass",1700,90,P+K*.42+Math.random()*.1,1.1,.65,.6,.004);R("sine",64,24,P,3.2,.7,.4,.1)}else if(D==="surge"){R("sawtooth",tt(0),tt(12),P,1.4,.13,.5,.3);for(const K of[12,13,19])R("sawtooth",tt(K),tt(K),P+.15,.9,.06,.8,.02);R("sine",90,36,P,.6,.6,.3)}else if(D==="break")R("triangle",tt(31),tt(19),P,.4,.08,.5);else if(D==="warn")R("triangle",tt(19),tt(18),P,.5,.12,.6),R("triangle",tt(19),tt(18),P+.3,.5,.12,.6);else if(D==="ignite"){R("sine",60,34,P,1.6,.8,.3),A("lowpass",180,1600,P,1.5,.45,.4,.5),R("sawtooth",40,120,P,1.7,.16,.3,.4),[0,7,12,16,19,24].forEach((K,xe)=>R("triangle",tt(K+12),tt(K+12),P+.35+xe*.13,2.4,.1,1));for(let K=0;K<9;K+=1)R("square",95+Math.random()*40,60,P+.5+K*.17,.05,.06,.6)}else if(D==="signal")R("sine",52,48,P,2.6,.7,.5,.05),[0,3,7,12,15].forEach(K=>R("sawtooth",tt(K),tt(K),P+.1,3,.05,1,.5));else if(D==="win")[[0,7,12],[3,10,15],[5,12,17],[7,14,19,23]].forEach((K,xe)=>K.forEach(j=>{R("sawtooth",tt(j+12),tt(j+12),P+xe*.42,xe===3?3.2:.7,.055,.9,.03),R("triangle",tt(j+24),tt(j+24),P+xe*.42,xe===3?3.2:.7,.06,.9,.02)}));else if(D==="lose"){[12,8,3,0].forEach((K,xe)=>R("sawtooth",tt(K),tt(K-.4),P+xe*.38,1.7,.09,.9,.04));for(let K=0;K<9;K+=1)N(P+1+K*.17,300-K*13,.3)}else D==="fall"?(A("bandpass",1600,260,P,.9,.5,.4,.05),R("sine",70,26,P+.75,.6,.8,.4)):D==="thunder"&&(A("lowpass",260,60,P,3.4,.6,.7,.12),R("sine",48,28,P,2.4,.3,.4,.2));y=r,S=1}}}const wv=.95,Rr=34;class Du{constructor(){this.cells=new Map,this.found=[],this.seen=new Set}static key(e,t){return(e+500)*1e3+(t+500)}add(e){for(let t=Math.floor(e.x0/Rr);t<=Math.floor(e.x1/Rr);t+=1)for(let i=Math.floor(e.z0/Rr);i<=Math.floor(e.z1/Rr);i+=1){const r=Du.key(t,i),s=this.cells.get(r);s?s.push(e):this.cells.set(r,[e])}return e}gather(e,t,i,r){this.found.length=0,this.seen.clear();for(let s=Math.floor(e/Rr);s<=Math.floor(t/Rr);s+=1)for(let o=Math.floor(i/Rr);o<=Math.floor(r/Rr);o+=1){const a=this.cells.get(Du.key(s,o));if(a)for(const c of a)this.seen.has(c)||(this.seen.add(c),this.found.push(c))}return this.found}move(e,t){const i={landed:0,wall:null},r=e.position,s=e.velocity,o=this.gather(r.x-5,r.x+5,r.z-5,r.z+5),a=Math.max(1,Math.ceil(s.length()*t/.35)),c=t/a;let l=!1;for(let u=0;u<a;u+=1){r.x+=s.x*c,r.z+=s.z*c;for(const p of o){if(r.y>=p.y1-.02||r.y+e.height<=p.y0)continue;const g=Math.max(p.x0,Math.min(p.x1,r.x)),x=Math.max(p.z0,Math.min(p.z1,r.z)),m=r.x-g,f=r.z-x,v=Math.hypot(m,f);if(v>=e.radius)continue;const M=p.y1-r.y;if(M<=wv&&s.y<=3){r.y=p.y1,s.y<0&&(i.landed=Math.max(i.landed,e.grounded?0:-s.y),s.y=0),l=!0;continue}let _=0,w=0;if(v>1e-4)_=m/v,w=f/v,r.x=g+_*e.radius,r.z=x+w*e.radius;else{const y=r.x-p.x0,S=p.x1-r.x,R=r.z-p.z0,A=p.z1-r.z,N=Math.min(y,S,R,A);N===y?(_=-1,r.x=p.x0-e.radius):N===S?(_=1,r.x=p.x1+e.radius):N===R?(w=-1,r.z=p.z0-e.radius):(w=1,r.z=p.z1+e.radius)}const E=s.x*_+s.z*w;E<0&&(s.x-=E*_,s.z-=E*w),(!i.wall||M>i.wall.rise)&&(i.wall={nx:_,nz:w,rise:M})}const d=r.y;r.y+=s.y*c;const h=e.radius*.75;for(const p of o)r.x<p.x0-h||r.x>p.x1+h||r.z<p.z0-h||r.z>p.z1+h||(s.y<=0&&d>=p.y1-.05&&r.y<=p.y1+.001?(r.y=p.y1,e.grounded||(i.landed=Math.max(i.landed,-s.y)),s.y=0,l=!0):s.y>0&&d+e.height<=p.y0&&r.y+e.height>p.y0&&(r.y=p.y0-e.height,s.y=0))}if(!l&&e.grounded&&s.y<=0){const u=this.floor(r.x,r.z,r.y+.1,e.radius*.5);r.y-u<=wv&&(r.y=u,s.y=0,l=!0)}return e.grounded=l,i}floor(e,t,i,r=0){let s=0;for(const o of this.gather(e-r,e+r,t-r,t+r))e<o.x0-r||e>o.x1+r||t<o.z0-r||t>o.z1+r||o.y1<=i+.05&&o.y1>s&&(s=o.y1);return s}clear(e,t,i,r,s,o,a=0){let c=1;const l=r-e,u=s-t,d=o-i;for(const h of this.gather(Math.min(e,r)-a,Math.max(e,r)+a,Math.min(i,o)-a,Math.max(i,o)+a)){let p=0,g=c,x=!1;for(let m=0;m<3;m+=1){const f=m===0?e:m===1?t:i,v=m===0?l:m===1?u:d,M=(m===0?h.x0:m===1?h.y0:h.z0)-a,_=(m===0?h.x1:m===1?h.y1:h.z1)+a;if(Math.abs(v)<1e-6){if(f<M||f>_){x=!0;break}continue}const w=(M-f)/v,E=(_-f)/v;if(p=Math.max(p,Math.min(w,E)),g=Math.min(g,Math.max(w,E)),p>g){x=!0;break}}!x&&p<c&&(c=p)}return c}}function $r(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function fr(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function rR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Gt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(d)}for(const u in s){const d=Ev(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][h]);const g=Ev(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function Ev(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new nn(o,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){const x=u.getComponent(h,g);a.setComponent(h+d,g,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}const Tv=new wt,sR=new is,oR=new xi;function aR(n){const e=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone(),[t,i,r]=n.at??[0,0,0],[s,o,a]=n.turn??[0,0,0],[c,l,u]=n.scale??[1,1,1];Tv.compose(new z(t,i,r),sR.setFromEuler(oR.set(s,o,a)),new z(c,l,u)),e.applyMatrix4(Tv);const d=new $e(n.color),h=e.attributes.position.count,p=new Float32Array(h*3);for(let g=0;g<h;g+=1)p[g*3]=d.r,p[g*3+1]=d.g,p[g*3+2]=d.b;return e.setAttribute("color",new nn(p,3)),e}function bn(n){const e=n.map(aR),t=rR(e,!1);for(const i of e)i.dispose();return t}class df{constructor(){this.positions=[],this.normals=[],this.uvs=[],this.colors=[]}get empty(){return this.positions.length===0}quad(e,t,i,r,s,o,a){const c=[[i,r],[s,r],[s,o],[i,o]];for(const l of[0,1,2,0,2,3])this.positions.push(...e[l]),this.normals.push(...t),this.uvs.push(...c[l]),this.colors.push(a.r,a.g,a.b)}walls(e,t,i,r,s,o,a,c,l,u){const d=(t-e)/a,h=(o-s)/a,p=i/a+l,g=r/a+l;this.quad([[e,i,o],[t,i,o],[t,r,o],[e,r,o]],[0,0,1],c,p,c+d,g,u),this.quad([[t,i,s],[e,i,s],[e,r,s],[t,r,s]],[0,0,-1],c+.3,p,c+.3+d,g,u),this.quad([[t,i,o],[t,i,s],[t,r,s],[t,r,o]],[1,0,0],c+.55,p,c+.55+h,g,u),this.quad([[e,i,s],[e,i,o],[e,r,o],[e,r,s]],[-1,0,0],c+.8,p,c+.8+h,g,u)}lid(e,t,i,r,s,o,a){this.quad([[e,i,s],[t,i,s],[t,i,r],[e,i,r]],[0,1,0],e/o,-s/o,t/o,-r/o,a)}block(e,t,i,r,s,o,a,c,l=!1){this.walls(e,t,i,r,s,o,a,0,0,c),this.lid(e,t,r,s,o,a,c),l&&this.quad([[e,i,s],[t,i,s],[t,i,o],[e,i,o]],[0,-1,0],0,0,(t-e)/a,(o-s)/a,c)}geometry(){const e=new Gt;return e.setAttribute("position",new gt(this.positions,3)),e.setAttribute("normal",new gt(this.normals,3)),e.setAttribute("uv",new gt(this.uvs,2)),e.setAttribute("color",new gt(this.colors,3)),e}}function lR(){return{gas:{value:0},gasColor:{value:new $e(.075,.2,.05)},time:{value:0}}}function da(n,e,t=null){return n.onBeforeCompile=i=>{i.uniforms.uGas=e.gas,i.uniforms.uGasColor=e.gasColor,i.uniforms.uTime=e.time,t&&(i.uniforms.uOrigin=t.origin,i.uniforms.uWave=t.wave),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCity;`).replace("#include <project_vertex>",`
        #ifdef USE_INSTANCING
          vCity = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vCity = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif
        #include <project_vertex>`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCity;
        uniform float uGas;
        uniform vec3 uGasColor;
        uniform float uTime;
        ${t?"uniform vec2 uOrigin; uniform float uWave;":""}`).replace("#include <emissivemap_fragment>",t?`#include <emissivemap_fragment>
        {
          float away = distance(vCity.xz, uOrigin) + vCity.y * 0.25;
          float on = smoothstep(uWave + 1.0, uWave - 7.0, away);
          float edge = on * smoothstep(uWave - 26.0, uWave - 2.0, away);
          float stutter = 0.55 + 0.45 * sin(uTime * 41.0 + floor(vCity.y * 0.3) * 7.0 + floor(vCity.x * 0.2) * 3.0);
          float candle = 0.0;
          totalEmissiveRadiance *= mix(candle, mix(1.0, 2.6 * stutter, edge), on);
        }`:"#include <emissivemap_fragment>").replace("#include <fog_fragment>",`#include <fog_fragment>
        {
          float swirl = sin(vCity.x * 0.09 + uTime * 0.31) * 1.3 + sin(vCity.z * 0.11 - uTime * 0.27) * 1.3;
          float sunk = smoothstep(uGas + 3.0 + swirl, uGas - 11.0 + swirl, vCity.y);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uGasColor, sunk * 0.93);
        }`)},n.customProgramCacheKey=()=>t?"gotham-grid":"gotham-plain",n}function Vm(n,e,t){const i={uColor:{value:new $e(n)},uStrength:{value:e},uReach:{value:t}};return{material:new tn({uniforms:i,transparent:!0,depthWrite:!1,side:cn,blending:Rn,vertexShader:`varying float vAlong; varying vec3 vNormalAt; varying vec3 vEye;
      void main() {
        vAlong = uv.y;
        vec4 m = modelViewMatrix * vec4(position, 1.0);
        vNormalAt = normalMatrix * normal;
        vEye = -m.xyz;
        gl_Position = projectionMatrix * m;
      }`,fragmentShader:`uniform vec3 uColor; uniform float uStrength; uniform float uReach; varying float vAlong; varying vec3 vNormalAt; varying vec3 vEye;
      void main() {
        float side = abs(dot(normalize(vNormalAt), normalize(vEye)));
        float light = pow(clamp(vAlong, 0.0, 1.0), uReach) * smoothstep(0.02, 0.85, side) * uStrength;
        gl_FragColor = vec4(uColor * light, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),color:i.uColor,strength:i.uStrength}}function Fi(n,e,t,i,r,s=!0){const o=n.canvas2d(e,t),a=o.getContext("2d");a&&i(a);const c=new rE(o);return r&&(c.colorSpace=ni),s&&(c.wrapS=rl,c.wrapT=rl),c.anisotropy=n.quality==="low"?2:8,c}function dl(n,e,t,i,r,s,o=3){for(let a=0;a<i;a+=1){const c=s()<.5;n.fillStyle=c?`rgba(255,255,255,${(s()*r).toFixed(3)})`:`rgba(0,0,0,${(s()*r).toFixed(3)})`,n.fillRect(s()*e,s()*t,1+s()*o,1+s()*o)}}const wc=["deco","brick","glass","stone"],cR=32,uR={deco:{columns:12,floors:8,wide:.46,tall:.72,wall:"#5a5652",trim:"#7d766c",pane:"#10151d",lit:.5,lights:["#ffcf87","#ffb968","#ffe2ae"]},brick:{columns:10,floors:9,wide:.42,tall:.55,wall:"#5b3d34",trim:"#8a7a6a",pane:"#0f1319",lit:.45,lights:["#ffc074","#ffd9a0","#ffa659"]},glass:{columns:16,floors:9,wide:.86,tall:.66,wall:"#2c333d",trim:"#3d4753",pane:"#0c1420",lit:.4,lights:["#d6e8ff","#ffe6bd","#b9dcff"]},stone:{columns:9,floors:7,wide:.5,tall:.62,wall:"#67645e",trim:"#8b867c",pane:"#0e131a",lit:.5,lights:["#ffd395","#ffc67e","#fff0cf"]}};function hR(n,e){const t=uR[e],i=n.quality==="low"?512:1024,r=i/t.columns,s=i/t.floors,o=u=>{for(let d=0;d<t.floors;d+=1)for(let h=0;h<t.columns;h+=1){const p=r*t.wide,g=s*t.tall;u(h*r+(r-p)/2,d*s+(s-g)*.45,p,g,h,d)}},a=Fi(n,i,i,u=>{const d=$r(11+e.length*7);if(u.fillStyle=t.wall,u.fillRect(0,0,i,i),e==="brick"){const h=i/128;for(let p=0;p<128;p+=1)for(let g=0;g<40;g+=1){const x=d();u.fillStyle=x<.5?`rgba(0,0,0,${(x*.35).toFixed(2)})`:`rgba(210,140,110,${((x-.5)*.28).toFixed(2)})`,u.fillRect((g+p%2*.5)*(i/40),p*h,i/40-1,h-1)}}dl(u,i,i,5e3,.09,d);for(let h=0;h<130;h+=1){const p=d()*i,g=d()*i,x=u.createLinearGradient(0,g,0,g+s);x.addColorStop(0,"rgba(0,0,0,0.24)"),x.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=x,u.fillRect(p,g,2+d()*7,s)}if(e==="deco")for(let h=0;h<t.columns;h+=1)u.fillStyle=t.trim,u.fillRect(h*r-r*.1,0,r*.2,i);for(let h=0;h<t.floors;h+=1)u.fillStyle=t.trim,u.fillRect(0,h*s+s*.93,i,s*(e==="stone"?.09:.045));o((h,p,g,x)=>{u.fillStyle=t.trim,u.fillRect(h-3,p-3,g+6,x+6),e==="stone"&&(u.beginPath(),u.arc(h+g/2,p,g/2+3,Math.PI,0),u.fill());const m=u.createLinearGradient(h,p,h+g,p+x);m.addColorStop(0,"#2a3546"),m.addColorStop(.45,t.pane),m.addColorStop(1,"#080b10"),u.fillStyle=m,u.fillRect(h,p,g,x),e==="stone"&&(u.beginPath(),u.arc(h+g/2,p+1,g/2,Math.PI,0),u.fill()),u.fillStyle=t.trim,u.fillRect(h+g/2-1,p,2,x),e!=="glass"&&u.fillRect(h,p+x*.48,g,2)})},!0),c=Fi(n,i,i,u=>{const d=$r(29+e.length*13);u.fillStyle="#000000",u.fillRect(0,0,i,i),o((h,p,g,x)=>{if(d()>t.lit)return;const m=t.lights[Math.floor(d()*t.lights.length)];u.globalAlpha=.45+d()*.55,u.fillStyle=m,u.fillRect(h+1,p+1,g-2,x-2),u.globalAlpha=.65,u.fillStyle="#000000";const f=d();f<.35?u.fillRect(h,p,g,x*(.15+d()*.4)):f<.5&&(u.beginPath(),u.arc(h+g*.35,p+x*.6,g*.13,0,Math.PI*2),u.fill(),u.fillRect(h+g*.2,p+x*.7,g*.3,x*.3)),u.fillRect(h+g/2-1,p,2,x)}),u.globalAlpha=1},!0),l=Fi(n,i/2,i/2,u=>{u.scale(.5,.5);const d=$r(47);if(u.fillStyle="#909090",u.fillRect(0,0,i,i),dl(u,i,i,4e3,.15,d),e==="brick"){u.fillStyle="rgba(0,0,0,0.35)";for(let h=0;h<128;h+=1)u.fillRect(0,h*(i/128),i,2)}if(e==="deco"){u.fillStyle="#e8e8e8";for(let h=0;h<t.columns;h+=1)u.fillRect(h*r-r*.1,0,r*.2,i)}u.fillStyle="#f0f0f0";for(let h=0;h<t.floors;h+=1)u.fillRect(0,h*s+s*.93,i,s*.06);o((h,p,g,x)=>{u.fillStyle="#d0d0d0",u.fillRect(h-4,p-4,g+8,x+8),u.fillStyle="#1c1c1c",u.fillRect(h,p,g,x)})},!1);return{map:a,glow:c,bump:l}}function bv(n,e){return Fi(n,512,512,t=>{const i=$r(83);t.fillStyle=e?"#808080":"#4b4d52",t.fillRect(0,0,512,512),dl(t,512,512,14e3,e?.4:.16,i,2);for(let r=0;r<14;r+=1)t.fillStyle=e?"rgba(190,190,190,0.35)":"rgba(18,20,25,0.35)",t.fillRect(i()*512,i()*512,30+i()*120,30+i()*90);t.fillStyle=e?"#d8d8d8":"#2f3136";for(let r=0;r<4;r+=1)t.fillRect(r*128,0,5,512),t.fillRect(0,r*128+r%2*40,512,3)},!e)}function Av(n,e){return Fi(n,512,512,t=>{const i=$r(61);if(t.fillStyle=e?"#000000":"#15171b",t.fillRect(0,0,512,512),!e){dl(t,512,512,9e3,.12,i,2),t.fillStyle="#33353a",t.fillRect(70,70,372,372),t.fillStyle="#b8a35a";for(let r=0;r<16;r+=1)t.fillRect(r*32,0,16,3),t.fillRect(0,r*32,3,16);return}for(const[r,s]of[[80,80],[432,80],[80,432],[432,432],[256,74],[256,438],[74,256],[438,256]]){const o=t.createRadialGradient(r,s,0,r,s,74);o.addColorStop(0,"rgba(255,205,130,1)"),o.addColorStop(.15,"rgba(255,170,85,0.55)"),o.addColorStop(1,"rgba(255,150,60,0)"),t.fillStyle=o,t.fillRect(r-74,s-74,148,148)}},!0)}function mi(n,e){return Fi(n,256,256,t=>{const i=$r(e==="cloth"?5:9);if(t.fillStyle=e==="cloth"?"#d6d6d6":"#c8c8c8",t.fillRect(0,0,256,256),e==="cloth")for(let r=0;r<64;r+=1)t.fillStyle=`rgba(0,0,0,${(.1+i()*.14).toFixed(2)})`,t.fillRect(0,r*4,256,2),t.fillRect(r*4,0,2,256);else{dl(t,256,256,2600,.24,i,2);for(let r=0;r<70;r+=1){t.strokeStyle=i()<.5?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.3)",t.beginPath();const s=i()*256,o=i()*256;t.moveTo(s,o),t.lineTo(s+(i()-.5)*70,o+(i()-.5)*20),t.stroke()}for(let r=0;r<24;r+=1)t.fillStyle="rgba(96,48,20,0.25)",t.beginPath(),t.arc(i()*256,i()*256,3+i()*14,0,Math.PI*2),t.fill()}},!0)}function fR(n){return Fi(n,512,256,e=>{e.fillStyle="#e8e8e8",e.fillRect(0,0,512,256);for(const t of[128,384]){e.fillStyle="#101010";for(const i of[-1,1])e.beginPath(),e.moveTo(t+i*14,104),e.lineTo(t+i*46,84),e.lineTo(t+i*40,116),e.closePath(),e.fill();e.beginPath(),e.moveTo(t-62,126),e.quadraticCurveTo(t,206,t+62,126),e.quadraticCurveTo(t,164,t-62,126),e.fill(),e.fillStyle="#f4f0d8";for(let i=-3;i<=3;i+=1)e.fillRect(t+i*13-4,152-Math.abs(i)*5,8,9)}},!0,!1)}function Wm(n){n.beginPath(),n.moveTo(0,-.2),n.lineTo(.05,-.34),n.lineTo(.1,-.2),n.quadraticCurveTo(.24,-.16,.3,-.36),n.quadraticCurveTo(.76,-.38,1,.02),n.quadraticCurveTo(.74,-.02,.62,.16),n.quadraticCurveTo(.42,.06,.28,.24),n.quadraticCurveTo(.12,.2,0,.42),n.quadraticCurveTo(-.12,.2,-.28,.24),n.quadraticCurveTo(-.42,.06,-.62,.16),n.quadraticCurveTo(-.74,-.02,-1,.02),n.quadraticCurveTo(-.76,-.38,-.3,-.36),n.quadraticCurveTo(-.24,-.16,-.1,-.2),n.lineTo(-.05,-.34),n.closePath()}function dR(n){return Fi(n,512,512,e=>{const t=e.createRadialGradient(256,256,40,256,256,250);t.addColorStop(0,"rgba(255,248,214,1)"),t.addColorStop(.72,"rgba(255,238,180,0.92)"),t.addColorStop(.86,"rgba(255,224,150,0.35)"),t.addColorStop(1,"rgba(255,220,140,0)"),e.fillStyle=t,e.fillRect(0,0,512,512),e.translate(256,250),e.scale(176,176),e.globalCompositeOperation="destination-out",e.fillStyle="#000000",Wm(e),e.fill()},!0,!1)}function pR(n){return Fi(n,128,64,e=>{e.translate(64,30),e.scale(58,58),e.fillStyle="#08090c",Wm(e),e.fill()},!0,!1)}function mR(n,e,t){for(let i=0;i<=10;i+=1)n.addColorStop(i/10,`rgba(255,255,255,${(e*Math.pow(1-i/10,t)).toFixed(4)})`)}function Os(n){return Fi(n,128,128,e=>{const t=e.createRadialGradient(64,64,0,64,64,64);mR(t,1,3.6),e.fillStyle=t,e.fillRect(0,0,128,128)},!0,!1)}function gR(n,e,t){return Fi(n,512,128,i=>{i.fillStyle="#07080b",i.fillRect(0,0,512,128),i.strokeStyle=t,i.lineWidth=6,i.strokeRect(10,10,492,108),i.fillStyle=t,i.font="700 64px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,256,68,460)},!0,!1)}const Jt=34,gp=12,io=["The Narrows","Old Gotham","Diamond District"],Ec=2*Jt+24,vR=[[[-2,1],[0,2]],[[2,3],[0,4],[-2,5]],[[-2,6],[2,7],[-1,8]]];function qi(n){return-(n*Jt+Math.floor(Math.max(0,n)/3)*gp)}const pf=n=>n<3?0:n<6?1:n<9?2:3;function yR(n,e){const t=$r(1939),i=(ne,Te)=>ne+t()*(Te-ne),r=new Du,s=[],o=[],a=lR(),c=[0,1,2,3].map(()=>({origin:{value:new be},wave:{value:-40}})),l=[!1,!1,!1,!1],u=bv(n,!1),d=bv(n,!0),h=mi(n,"metal"),p=da(new St({map:u,bumpMap:d,bumpScale:2.2,vertexColors:!0,roughness:.82,metalness:.05}),a),g=da(new St({map:h,bumpMap:h,bumpScale:1.2,vertexColors:!0,roughness:.55,metalness:.45}),a),x=wc.map(ne=>({style:ne,art:hR(n,ne)})),m={deco:.72,brick:.9,glass:.32,stone:.8},f=c.map(ne=>x.map(({style:Te,art:ye})=>({faces:new df,material:da(new St({map:ye.map,emissiveMap:ye.glow,bumpMap:ye.bump,bumpScale:3,emissive:16777215,emissiveIntensity:1.25,vertexColors:!0,roughness:m[Te],metalness:Te==="glass"?.35:.05}),a,ne)}))),v=c.map(()=>new df),M=c.map(()=>[]),_=c.map(()=>[]),w=new Mi(1,1,1),E=new _i(1,1,1,12),y=new Fs(1,1,8),S=new qt(1,10,7),R=(ne,Te,ye,J,ie,oe,re,ue,ze=!1)=>{M[ne].push({geometry:w,color:Te,at:[ye,J+re/2,ie],scale:[oe,re,ue]}),ze&&r.add({x0:ye-oe/2,x1:ye+oe/2,y0:J,y1:J+re,z0:ie-ue/2,z1:ie+ue/2})},A=ne=>{const Te=i(.62,1.05),ye=new $e(Te,Te,Te);return ne==="stone"&&ye.multiply(new $e(1,.96,.88)),ne==="deco"&&ye.multiply(new $e(.94,.98,1.06)),ye},N=ne=>{const Te=(ye,J,ie)=>{const oe=Math.max(1,Math.round((J-ye)/5));for(let re=0;re<oe;re+=1)ie(ye+(re+.5)/oe*(J-ye))};Te(ne.x0,ne.x1,ye=>{o.push({x:ye,y:ne.y1,z:ne.z0,nx:0,nz:-1},{x:ye,y:ne.y1,z:ne.z1,nx:0,nz:1})}),Te(ne.z0,ne.z1,ye=>{o.push({x:ne.x0,y:ne.y1,z:ye,nx:-1,nz:0},{x:ne.x1,y:ne.y1,z:ye,nx:1,nz:0})})},G=new $e(.55,.56,.6),X=new $e(.95,.93,.9),O=(ne,Te,ye,J,ie,oe,re,ue,ze)=>{const Fe=f[ne][wc.indexOf(Te)],Ge=A(Te),Ce={x0:ye-ie/2,x1:ye+ie/2,y0:re,y1:ue,z0:J-oe/2,z1:J+oe/2};if(Fe.faces.walls(Ce.x0,Ce.x1,re,ue,Ce.z0,Ce.z1,cR,Math.floor(t()*12)/12,Math.floor(t()*8)/8,Ge),v[ne].lid(Ce.x0,Ce.x1,ue,Ce.z0,Ce.z1,9,G),!ze)return Ce;r.add(Ce);const Ke=.35;v[ne].block(Ce.x0-Ke,Ce.x1+Ke,ue-1.1,ue-.35,Ce.z0-Ke,Ce.z1+Ke,9,X,!0);const B=.45,Qe=.75,Ze=[[Ce.x0,Ce.x1,Ce.z0,Ce.z0+B],[Ce.x0,Ce.x1,Ce.z1-B,Ce.z1],[Ce.x0,Ce.x0+B,Ce.z0+B,Ce.z1-B],[Ce.x1-B,Ce.x1,Ce.z0+B,Ce.z1-B]];for(const[ut,Pe,ht,Oe]of Ze)v[ne].block(ut,Pe,ue,ue+Qe,ht,Oe,9,X),r.add({x0:ut,x1:Pe,y0:ue,y1:ue+Qe,z0:ht,z1:Oe});return N({...Ce,y1:ue+Qe}),Ce},q=(ne,Te,ye,J,ie)=>{const oe=Math.cos(ie),re=Math.sin(ie),ue=(ze,Fe)=>[Te+re*ze,ye+Fe,J+oe*ze];M[ne].push({geometry:w,color:7170660,at:ue(0,.45),turn:[0,ie,0],scale:[.7,.9,1.1]},{geometry:S,color:6578523,at:ue(.75,.95),turn:[0,ie,0],scale:[.36,.34,.5]},{geometry:y,color:5920594,at:ue(.62,1.38),turn:[-.5,ie,0],scale:[.14,.5,.14]},{geometry:y,color:6249558,at:ue(-.35,1.1),turn:[-.9,ie,0],scale:[.62,1.2,.16]})},W=ne=>{const{x:Te,z:ye,hw:J,hd:ie,y:oe,district:re}=ne,ue=[[-1,-1],[1,1],[1,-1],[-1,1]],ze=Math.min(J,ie)-5;for(const[Fe,Ge]of ue){const Ce=Te+Fe*ze*.75,Ke=ye+Ge*ze*.75,B=t();if(B<.3)R(re,8225932,Ce,oe,Ke,2.4,1.3,1.8,!0),M[re].push({geometry:E,color:3817286,at:[Ce,oe+1.36,Ke],scale:[.7,.14,.7]});else if(B<.48){for(const[Qe,Ze]of ue)R(re,4999751,Ce+Qe,oe,Ke+Ze,.16,2,.16);M[re].push({geometry:E,color:7031347,at:[Ce,oe+3.5,Ke],scale:[1.55,3,1.55]},{geometry:y,color:3880500,at:[Ce,oe+5.6,Ke],scale:[1.8,1.2,1.8]}),r.add({x0:Ce-1.45,x1:Ce+1.45,y0:oe,y1:oe+5,z0:Ke-1.45,z1:Ke+1.45})}else if(B<.62)R(re,5659232,Ce,oe,Ke,2.8,2.5,2.4,!0),R(re,2303531,Ce,oe,Ke+1.22,1,2,.06);else if(B<.8)for(let Qe=0;Qe<3;Qe+=1)M[re].push({geometry:E,color:9146519,at:[Ce+Qe*.7-.7,oe+.5+Qe*.12,Ke],scale:[.16,1+Qe*.24,.16]})}},D=new Map([["0,0",{use:"start",y:22}],["1,2",{use:"generator",y:35}],["-1,5",{use:"generator",y:48}],["1,8",{use:"generator",y:60}],["0,10",{use:"signal",y:74}]]),k=new Set(["2,1","-2,4","0,7","2,6","-1,1"]),L=ne=>{const Te=t();return ne===0?Te<.7?"brick":"stone":ne===1?Te<.5?"stone":Te<.85?"deco":"brick":ne===2&&Te<.5?"glass":"deco"};for(let ne=0;ne<=10;ne+=1)for(let Te=-2;Te<=2;Te+=1){const ye=`${Te},${ne}`,J=D.get(ye),ie=pf(ne);if(ne===10&&!J)continue;const oe=Te*Jt,re=qi(ne),ue=J?22:i(17,23),ze=J?22:i(17,23),Fe=L(ie);if(k.has(ye)){O(ie,Fe,oe,re,ue,ze,0,i(9,13),!0);continue}const Ge=J?J.y:24+ne*4.4+i(-4.5,4.5)+Math.abs(Te)*i(0,3);Ge>40&&O(ie,Fe,oe,re,Math.min(27,ue+5),Math.min(27,ze+5),0,Ge*i(.4,.55),!0);const Ce=O(ie,Fe,oe,re,ue,ze,0,Ge,!0),Ke={x:oe,z:re,hw:ue/2-.45,hd:ze/2-.45,y:Ge,district:ie,use:J?J.use:"plain",busy:!1};s.push(Ke);for(const[B,Qe]of[[-1,1],[1,1],[1,-1],[-1,-1]])(Fe==="deco"||Fe==="stone")&&q(ie,oe+B*(ue/2-.5),Ge+.75,re+Qe*(ze/2-.5),Math.atan2(B,Qe));if(_[ie].push(Ce.x0+.3,Ge+1.4,Ce.z0+.3,Ce.x1-.3,Ge+1.4,Ce.z1-.3),!J)if(t()<.42){Ke.busy=!0;const B=i(5,9);O(ie,Fe,oe,re,ue-10,ze-10,Ge,Ge+B,!0),t()<.6&&(R(ie,6053991,oe,Ge+B,re,2.2,2.2,2.2,!0),M[ie].push({geometry:E,color:8357261,at:[oe,Ge+B+7,re],scale:[.12,10,.12]},{geometry:y,color:8357261,at:[oe,Ge+B+3.4,re],scale:[.8,3,.8]}),_[ie].push(oe,Ge+B+12,re))}else Ke.busy=!0,W(Ke)}const P=[["MONARCH","#ff5a4d",-1,2],["ACE CHEMICAL","#7dff6a",1,1],["GOTHAM GAZETTE","#ffd27a",1,4],["ICEBERG LOUNGE","#6fd6ff",0,5],["WAYNE","#a9c8ff",-1,7],["AMBASSADOR","#ff9ae0",0,8]];for(const[ne,Te,ye,J]of P){const ie=s.find(Ge=>Ge.x===ye*Jt&&Ge.z===qi(J));if(!ie||ie.use!=="plain")continue;const oe=gR(n,ne,Te),re=da(new St({map:oe,emissive:16777215,emissiveMap:oe,emissiveIntensity:2.1,roughness:.5,side:cn}),a,c[ie.district]),ue=new et(new _r(13,3.25),re),ze=ie.z+ie.hd-.9,Fe=ie.y+5.4;ue.position.set(ie.x,Fe,ze),e.add(ue);for(const Ge of[-5,0,5])R(ie.district,4146251,ie.x+Ge,ie.y,ze-.2,.18,7,.18);r.add({x0:ie.x-6.5,x1:ie.x+6.5,y0:Fe-1.7,y1:Fe+1.7,z0:ze-.25,z1:ze+.15})}for(let ne=-6;ne<=18;ne+=1)for(let Te=-9;Te<=9;Te+=1){if(Math.abs(Te)<=2&&ne>=0&&ne<=10||t()<.08)continue;const ye=pf(Math.max(0,ne)),J=Math.max(Math.abs(Te)-2,-ne,ne-10,0),ie=20+Math.max(0,Math.min(ne,12))*4+t()*(16+J*7),oe=wc[Math.floor(t()*wc.length)],re=i(18,26),ue=Te*Jt,ze=ne<0?-ne*Jt:qi(ne);O(ye,oe,ue,ze,re,re,0,ie,!1),t()<.5&&O(ye,oe,ue,ze,re*.62,re*.62,ie,ie+i(5,16),!1),t()<.4&&_[ye].push(ue,ie+17,ze)}const $=Av(n,!1),K=Av(n,!0),xe=new $e(1,1,1);c.forEach((ne,Te)=>{const ye=new df;for(let ie=-6;ie<=18;ie+=1){if(pf(Math.max(0,ie))!==Te)continue;const oe=ie<0?-ie*Jt:qi(ie),re=Jt/2;ye.quad([[-10*Jt-re,0,oe+re],[10*Jt+re,0,oe+re],[10*Jt+re,0,oe-re],[-10*Jt-re,0,oe-re]],[0,1,0],0,0,21,1,xe),ie>0&&ie%3===0&&ye.quad([[-10*Jt-re,0,oe+re+gp],[10*Jt+re,0,oe+re+gp],[10*Jt+re,0,oe+re],[-10*Jt-re,0,oe+re]],[0,1,0],0,0,21,.1,xe)}const J=new et(ye.geometry(),da(new St({map:$,emissive:16777215,emissiveMap:K,emissiveIntensity:1.2,bumpMap:$,bumpScale:1,vertexColors:!0,roughness:.4,metalness:.1}),a,ne));J.receiveShadow=!0,e.add(J)});const j=(ne,Te)=>{const ye=new et(ne,Te);ye.castShadow=!0,ye.receiveShadow=!0,e.add(ye)};f.forEach(ne=>ne.forEach(({faces:Te,material:ye})=>{Te.empty||j(Te.geometry(),ye)})),v.forEach(ne=>j(ne.geometry(),p)),M.forEach(ne=>{ne.length>0&&j(bn(ne),g)});const me=Os(n),Ee=_.map((ne,Te)=>{const ye=new Gt;ye.setAttribute("position",new gt(ne,3));const J=new z_({map:me,color:Te===2?12572927:16760432,size:5,transparent:!0,opacity:0,depthWrite:!1,blending:Rn,fog:!0});return e.add(new k_(ye,J)),J}),Ae=s.find(ne=>ne.use==="start")??s[0],ve=s.filter(ne=>ne.use==="generator").sort((ne,Te)=>Te.z-ne.z),Be=s.find(ne=>ne.use==="signal")??s[s.length-1],at=[];return vR.forEach((ne,Te)=>{for(const[ye,J]of ne){const ie=s.find(oe=>oe.x===ye*Jt&&oe.z===qi(J));ie&&at.push({roof:ie,district:Te})}}),ve.forEach((ne,Te)=>c[Te].origin.value.set(ne.x,ne.z)),c[3].origin.value.set(Be.x,Be.z),{solids:r,roofs:s,ledges:o,uniforms:a,grids:c,start:Ae,generators:ve,signal:Be,breakers:at,update(ne,Te){a.time.value=Te,c.forEach((ye,J)=>{l[J]&&(ye.wave.value=Math.min(900,ye.wave.value+ne*(34+Math.max(0,ye.wave.value)*.5)));const ie=Math.max(0,Math.min(1,ye.wave.value/70));Ee[J].opacity=ie*.9})},power(ne){l[ne]||(l[ne]=!0,c[ne].wave.value=0)},reset(){l.fill(!1);for(const ne of c)ne.wave.value=-40;for(const ne of Ee)ne.opacity=0}}}const Rv=[9318340,4173370,14038575,14721828];class xR{constructor(e,t,i,r){this.particles=r,this.list=[],this.matrix=new wt,this.turn=new is,this.euler=new xi,this.scale=new z;const s=$r(77),o=(h,p,g,x,m)=>{const f=new z(h,p,g);this.list.push({home:f,at:f.clone(),size:.72+s()*.24,phase:s()*6.28,sway:.25+s()*.3,drift:m,popped:!1,anchor:x})},a=(h,p,g,x,m,f,v)=>{const M=i.roofs.find(R=>R.x===h*Jt&&R.z===qi(p)),_=i.roofs.find(R=>R.x===g*Jt&&R.z===qi(x));if(!M||!_)return;const w=Math.sign(_.x-M.x),E=Math.sign(_.z-M.z),y=new z(M.x+w*M.hw,M.y+1,M.z+E*M.hd),S=new z(_.x-w*_.hw,_.y+1,_.z-E*_.hd);for(let R=0;R<m;R+=1){const A=(R+.5)/m,N=Math.sin(A*Math.PI)*2.2,G=y.clone().lerp(S,A);o(G.x+(s()-.5)*2.4,G.y-N+f+s()*1.6,G.z+(s()-.5)*2.4,A<.5?y:S,v)}};a(0,0,0,1,3,2.4,0),a(1,0,1,1,4,1.5,0),a(-1,0,-2,0,3,1.5,0),a(0,1,1,1,4,1.6,0),a(0,1,0,2,4,2,0),a(1,1,1,2,4,2.2,0),a(0,2,0,3,5,1.5,.6),a(1,2,1,3,5,1,.6),a(0,3,0,4,4,2,.8),a(-1,3,-1,4,4,2,.8),a(0,4,0,5,4,2,.8),a(-1,4,-1,5,5,2,.8),a(-1,5,-1,6,6,1,1.2),a(0,5,0,6,6,2,1.2),a(1,6,1,7,5,2,1.4),a(-1,6,-1,7,5,2,1.4),a(1,7,1,8,6,2,1.4),a(0,8,1,8,5,2,1.4),a(1,8,1,9,6,2,1.7),a(0,8,0,9,6,2,1.7),a(0,9,0,10,7,4,1.9),i.generators.forEach((h,p)=>{for(let g=0;g<2+p;g+=1){const x=g/(2+p)*Math.PI*2+.8,m=h.x+Math.cos(x)*6.3,f=h.z+Math.sin(x)*6.3;o(m,h.y+2.7,f,new z(m,h.y,f),0)}});const c=new qt(1,20,16),l=c.attributes.position;for(let h=0;h<l.count;h+=1){const p=l.getY(h),g=p<0?1+p*.28:1;l.setXYZ(h,l.getX(h)*g,p*(p<0?1.28:1.08),l.getZ(h)*g)}c.computeVertexNormals();const u=fR(e);this.mesh=new tE(c,new St({map:u,emissive:16777215,emissiveMap:u,emissiveIntensity:.07,roughness:.22,metalness:.05,envMapIntensity:5}),this.list.length),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.list.forEach((h,p)=>this.mesh.setColorAt(p,new $e(Rv[p%Rv.length]).multiplyScalar(1+h.size*.4))),t.add(this.mesh);const d=new Gt;this.stringAt=new nn(new Float32Array(this.list.length*6),3),d.setAttribute("position",this.stringAt),this.strings=new O_(d,new F_({color:9278371,transparent:!0,opacity:.6})),this.strings.frustumCulled=!1,t.add(this.strings)}reset(){for(const e of this.list)e.popped=!1,e.at.copy(e.home)}pop(e){if(e.popped)return;e.popped=!0;const{x:t,y:i,z:r}=e.at;this.particles.burst(t,i,r,46,4.5,1.6,1.3,.24,.62,.14,.5),this.particles.burst(t,i,r,16,9,.35,.16,1.8,1.6,1.2)}touching(e,t,i,r){for(const s of this.list){if(s.popped)continue;const o=s.at.x-e,a=s.at.z-i,c=s.at.y-t,l=s.size+r;if(o*o+c*c+a*a<l*l)return s}return null}update(e){this.list.forEach((t,i)=>{if(!t.popped){const r=e*.7+t.phase;t.at.set(t.home.x+Math.sin(r*.8)*(t.sway+t.drift),t.home.y+Math.sin(r)*(t.sway+t.drift*.9),t.home.z+Math.cos(r*.6)*(t.sway+t.drift))}this.turn.setFromEuler(this.euler.set(Math.sin(e+t.phase)*.12,t.phase+e*.25,Math.cos(e*.9+t.phase)*.12)),this.scale.setScalar(t.popped?1e-4:t.size),this.mesh.setMatrixAt(i,this.matrix.compose(t.at,this.turn,this.scale)),t.popped?(this.stringAt.setXYZ(i*2,0,-5,0),this.stringAt.setXYZ(i*2+1,0,-5,0)):(this.stringAt.setXYZ(i*2,t.at.x,t.at.y-t.size*1.28,t.at.z),this.stringAt.setXYZ(i*2+1,t.anchor.x,t.anchor.y,t.anchor.z))}),this.mesh.instanceMatrix.needsUpdate=!0,this.stringAt.needsUpdate=!0}}const Cv=44;class _R{constructor(e,t,i,r){this.solids=i,this.particles=r,this.flights=[],this.to=new z;const s=[[0,.1],[.04,.17],[.08,.09],[.4,.13],[.24,.02],[.13,-.07],[0,-.02],[-.13,-.07],[-.24,.02],[-.4,.13],[-.08,.09],[-.04,.17]],o=new Y_(s.map(([l,u])=>new be(l,u))),a=new Om(o,{depth:.03,bevelEnabled:!1}).rotateX(-Math.PI/2),c=new St({color:9411504,map:mi(e,"metal"),emissive:4026286,emissiveIntensity:.8,roughness:.25,metalness:.9,side:cn});for(let l=0;l<6;l+=1){const u=new et(a,c);u.visible=!1,u.castShadow=!0,t.add(u),this.flights.push({mesh:u,velocity:new z,life:0,seek:null})}}clear(){for(const e of this.flights)e.life=0,e.mesh.visible=!1}throw(e,t,i){const r=this.flights.find(s=>s.life<=0)??this.flights[0];r.mesh.position.copy(e),r.velocity.copy(t).sub(e).normalize().multiplyScalar(Cv),r.life=1.3,r.seek=i,r.mesh.visible=!0}update(e,t){for(const i of this.flights){if(i.life<=0)continue;i.life-=e;const r=i.mesh.position;i.seek&&(this.to.copy(i.seek).sub(r),this.to.dot(i.velocity)>0?i.velocity.lerp(this.to.normalize().multiplyScalar(Cv),Math.min(1,e*12)):i.seek=null);const s=4;for(let o=0;o<s&&i.life>0;o+=1){const a=r.x,c=r.y,l=r.z;r.addScaledVector(i.velocity,e/s),t(r)?i.life=0:this.solids.clear(a,c,l,r.x,r.y,r.z)<1&&(i.life=0,this.particles.burst(a,c,l,7,4,.25,.14,1.6,1.4,1))}i.mesh.rotation.set(.15,i.mesh.rotation.y+e*34,0),this.particles.emit({x:r.x,y:r.y,z:r.z,vx:0,vy:0,vz:0,life:.22,size:.22,r:.35,g:.6,b:1.1}),i.mesh.visible=i.life>0}}}const vp=12077098,Ro=15326397,Ea=11831868,mf=5515594;function p1(n,e,t,i){const r=[];for(let o=0;o<12;o+=1){const a=new Fs(n,e,2,2,!0,o/12*Math.PI*2,Math.PI*2/12);r.push({geometry:a,color:o%2===0?t:i,at:[0,-e/2,0]})}return r}function MR(n,e,t,i){return bn(p1(n,e,t,i))}function Pv(n,e,t,i){const r=n.index?n.toNonIndexed():n,s=r.attributes.position,o=new Float32Array(s.count*3),a=new $e(t),c=new $e(i);for(let l=0;l<s.count;l+=3){const u=s.getX(l)+s.getX(l+1)+s.getX(l+2),d=s.getY(l)+s.getY(l+1)+s.getY(l+2),p=Math.floor((Math.atan2(d,u)+Math.PI)/(Math.PI*2)*e+.001)%2===0?a:c;for(let g=0;g<3;g+=1)o[(l+g)*3]=p.r,o[(l+g)*3+1]=p.g,o[(l+g)*3+2]=p.b}return r.setAttribute("color",new nn(o,3)),r}const Lv=23,SR=4.2,wR=5.4;class ER{constructor(e,t,i,r){this.city=i,this.particles=r,this.boilers=[],this.humbugs=[],this.at=new z,this.mind="away",this.group=new si,this.pipes=[],this.timer=0,this.angle=0,this.volley=0,this.hard=!1,this.tip=0,this.spot=new z,this.ghost=new z;const s=mi(e,"cloth");s.repeat.set(9,9);const o=mi(e,"metal"),a=new St({map:s,bumpMap:s,bumpScale:2,vertexColors:!0,roughness:.62,metalness:.05,envMapIntensity:3.2,emissive:2757664,emissiveIntensity:.5}),c=new St({map:o,bumpMap:o,bumpScale:1.4,vertexColors:!0,roughness:.34,metalness:.75,envMapIntensity:4}),l=new qt(1,48,28).rotateX(Math.PI/2).scale(4.6,4.3,11),u=new et(Pv(l,16,mf,Ro),a);u.position.y=7.6;const d=new Mi(1,1,1),h=new _i(1,1,1,14),p=[{geometry:d,color:6961954,at:[0,2.3,0],scale:[2.6,1.5,11]},{geometry:d,color:Ea,at:[0,3.1,0],scale:[2.9,.18,11.4]},{geometry:d,color:Ea,at:[0,1.5,0],scale:[2.9,.18,11.4]},{geometry:d,color:mf,at:[0,7.8,-11],scale:[.2,5.4,3]},{geometry:d,color:mf,at:[0,7.6,-11],scale:[6.4,.2,2.6]}];for(const E of[-4.6,4.6])for(const y of[-1.2,1.2])p.push({geometry:h,color:3883080,at:[y,3.6,E],scale:[.07,1.6,.07]});for(const E of[-3.8,0,3.8])p.push({geometry:h,color:3883080,at:[0,.95,E],scale:[.16,1.4,.16]});const g=new et(bn(p),c);for(const E of[u,g])E.castShadow=!0,E.receiveShadow=!0;this.group.add(u,g);const x=bn([{geometry:h,color:Ea,at:[0,.5,0],scale:[.2,1,.2]},{geometry:h,color:14727272,at:[0,1,0],scale:[.25,.1,.25]}]);for(let E=0;E<18;E+=1){const y=new et(x,c),S=E%9;y.position.set(E<9?1.7:-1.7,1.7,-4.2+S*1.05),y.scale.y=1.5+Math.abs(S-4)*.42,this.pipes.push(y),this.group.add(y)}this.bulbs=new St({color:3350540,emissive:16763e3,emissiveIntensity:3});const m=[],f=new qt(1,8,6);for(let E=0;E<30;E+=1){const y=E/30*Math.PI*2;m.push({geometry:f,color:16777215,at:[Math.cos(y)*4.66,7.5,Math.sin(y)*11.05],scale:[.16,.16,.16]})}this.group.add(new et(bn(m),this.bulbs));const v=Os(e);for(const E of[-3.8,0,3.8]){const y=new St({color:5913112,map:o,emissive:16742952,emissiveIntensity:.4,roughness:.35,metalness:.5}),S=new et(new qt(1.05,20,14),y);S.position.set(0,-.6,E),S.castShadow=!0;const R=new Qr({map:v,color:16747066,transparent:!0,opacity:0,blending:Rn,depthWrite:!1}),A=new Cs(R);A.scale.setScalar(7);const N=new et(bn([{geometry:h,color:4870233,at:[0,.35,0],scale:[1.18,.7,1.18]},{geometry:h,color:4870233,at:[0,-.5,0],scale:[1.18,.5,1.18]},{geometry:h,color:Ea,at:[0,-.05,0],scale:[1.26,.12,1.26]}]),c);S.add(A,N),this.group.add(S),this.boilers.push({at:new z,local:S.position.clone(),health:0,skin:y,halo:R,shutter:N,jar:0})}t.add(this.group);const M=Pv(new qt(.62,22,14),10,1841694,Ro),_=new St({vertexColors:!0,bumpMap:o,bumpScale:.6,roughness:.25,emissive:16732208,emissiveIntensity:.25,envMapIntensity:4}),w=new Qr({map:v,color:16734772,transparent:!0,opacity:.55,blending:Rn,depthWrite:!1});for(let E=0;E<12;E+=1){const y=new et(M,_),S=new Cs(w);S.scale.setScalar(3),y.add(S),y.castShadow=!0,y.visible=!1,t.add(y),this.humbugs.push({at:y.position,velocity:new z,life:0,mesh:y})}this.reset()}reset(){this.mind="away",this.group.visible=!1,this.group.rotation.set(0,0,0),this.tip=0;for(const e of this.humbugs)e.life=0,e.mesh.visible=!1;for(const e of this.boilers)e.health=1,e.jar=0}begin(e){this.reset(),this.hard=e;for(const t of this.boilers)t.health=e?4:3;this.mind="arrive",this.timer=0,this.angle=Math.PI*.5,this.group.visible=!0}get flying(){return this.mind==="arrive"||this.mind==="play"||this.mind==="vent"}get open(){return this.mind==="vent"}get left(){return this.boilers.filter(e=>e.health>0).length}boilerWithin(e,t){if(!this.flying)return null;let i=null,r=t;for(const s of this.boilers){const o=s.at.distanceTo(e);s.health>0&&o<r&&(r=o,i=s)}return i}hit(e,t,i){return!this.open||e.health<=0?(this.particles.burst(e.at.x,e.at.y,e.at.z,8,5,.25,.14,1.4,1.5,1.6),!1):(e.health=Math.max(0,e.health-t),e.jar=1,this.particles.burst(e.at.x,e.at.y,e.at.z,26,9,.6,.26,3,1.5,.5,-6),e.health>0||(this.particles.burst(e.at.x,e.at.y,e.at.z,70,13,1.1,.4,2.8,1.1,.3,-5),i.broke(this.left,e.at),this.left===0&&(this.mind="falling",this.timer=0,i.fell())),!0)}humbugAt(e,t){for(const i of this.humbugs)if(i.life>0&&i.at.distanceTo(e)<t+.62)return i;return null}burst(e,t,i){e.life<=0||(e.life=0,e.mesh.visible=!1,this.particles.burst(e.at.x,e.at.y,e.at.z,24,7,.5,.24,2.4,1,.4),this.particles.burst(e.at.x,e.at.y,e.at.z,22,4,1.2,1.2,.24,.56,.14,.4),i.burst(e.at,t))}drop(e){const t=this.humbugs.find(r=>r.life<=0);if(!t)return;const i=this.boilers[this.volley%3];t.at.copy(i.at),t.at.y-=1.4,t.velocity.set((Math.random()-.5)*7,-2.5,(Math.random()-.5)*7),t.life=10,t.mesh.visible=!0,e.dropped(t.at)}update(e,t,i,r){const s=this.city.signal;if(this.mind!=="away"&&this.mind!=="gone"){this.timer+=e;const o=3-this.left;this.mind!=="falling"&&(this.angle+=e*(.17+o*.05));const a=s.y+7.5+Math.sin(t*.6)*1.2,c=this.mind==="arrive"?Math.pow(Math.max(0,1-this.timer/5),2):0;if(this.mind==="falling"){this.tip=Math.min(1.1,this.tip+e*.4),this.group.position.y-=e*(3+this.timer*9),this.group.position.x+=Math.cos(this.angle)*e*5,this.group.position.z+=Math.sin(this.angle)*e*5,this.group.rotation.x=this.tip*.6,this.group.rotation.z=this.tip*.35;const u=this.group.position;Math.random()<e*34&&this.particles.burst(u.x+(Math.random()-.5)*7,u.y+5+(Math.random()-.5)*7,u.z+(Math.random()-.5)*16,14,7,.9,.7,2.2,.8,.2,2),u.y<4&&(this.mind="gone",this.group.visible=!1)}else{this.group.position.set(s.x+Math.cos(this.angle)*(Lv+c*90),a+c*60,s.z+Math.sin(this.angle)*(Lv+c*90));const u=Math.atan2(-Math.sin(this.angle),Math.cos(this.angle));this.group.rotation.y+=fr(this.group.rotation.y,u)*Math.min(1,e*3),this.group.rotation.z=Math.sin(t*.8)*.04}if(this.mind==="arrive"&&this.timer>5)this.mind="play",this.timer=0,this.volley=0,r.arrived();else if(this.mind==="play"){const u=2+o+(this.hard?1:0);this.volley<u&&this.timer>.7+this.volley*.65&&(this.volley+=1,this.drop(r)),this.timer>SR&&(this.mind="vent",this.timer=0,r.vents(!0))}else this.mind==="vent"&&this.timer>wR&&(this.mind="play",this.timer=0,this.volley=0,r.vents(!1));this.group.updateMatrixWorld(!0),this.at.set(0,0,0);const l=this.open;for(const u of this.boilers){u.at.copy(u.local).applyMatrix4(this.group.matrixWorld),this.at.addScaledVector(u.at,1/3),u.jar=Math.max(0,u.jar-e*3);const d=u.health>0,h=l&&d?.02:d?1:.02;u.shutter.scale.x+=(Math.max(.02,h)-u.shutter.scale.x)*Math.min(1,e*7),u.shutter.scale.z=u.shutter.scale.x,u.shutter.scale.y=u.shutter.scale.x,u.shutter.visible=u.shutter.scale.x>.1;const p=d?l?2.6+Math.sin(t*9)*.9:.25:0;u.skin.emissiveIntensity=p+u.jar*5,u.halo.opacity=d&&l?.75+Math.sin(t*9)*.15:u.jar*.6,l&&d&&Math.random()<e*16&&this.particles.emit({x:u.at.x,y:u.at.y-.8,z:u.at.z,vx:(Math.random()-.5)*4,vy:-3,vz:(Math.random()-.5)*4,life:.9,size:.9,r:.4,g:.36,b:.3,lift:7}),!d&&Math.random()<e*9&&this.particles.emit({x:u.at.x,y:u.at.y,z:u.at.z,vx:0,vy:2,vz:0,life:1.4,size:1.1,r:.5,g:.18,b:.06,lift:1})}this.pipes.forEach((u,d)=>{const h=d%9,p=this.mind==="play"?Math.max(0,Math.sin(t*14+h*2.3))*.5:0;u.scale.y=1.5+Math.abs(h-4)*.42+p,p>.48&&Math.random()<e*7&&(this.ghost.copy(u.position).applyMatrix4(this.group.matrixWorld),this.particles.emit({x:this.ghost.x,y:this.ghost.y+2.4,z:this.ghost.z,vx:0,vy:3,vz:0,life:.8,size:.7,r:.3,g:.3,b:.33}))}),this.bulbs.emissiveIntensity=this.mind==="falling"?1+Math.random()*2:2.6+Math.sin(t*7)*.9}for(const o of this.humbugs){if(o.life<=0)continue;o.life-=e,this.flying||(o.life=Math.min(o.life,.4)),this.spot.copy(i.position),this.spot.y+=1.1;const a=this.spot.distanceTo(o.at),c=this.hard?8:6.6;this.spot.sub(o.at).multiplyScalar(c/Math.max(.5,a)),o.velocity.lerp(this.spot,Math.min(1,e*1.7));const{x:l,y:u,z:d}=o.at;o.at.addScaledVector(o.velocity,e),o.mesh.rotation.x+=e*2.4,o.mesh.rotation.y+=e*1.7,Math.random()<e*14&&this.particles.emit({x:l,y:u,z:d,vx:0,vy:.3,vz:0,life:.5,size:.3,r:1.4,g:.5,b:.2}),a<1.45?this.burst(o,!0,r):(o.life<=0||this.city.solids.clear(l,u,d,o.at.x,o.at.y,o.at.z)<1)&&(o.life=Math.max(o.life,.01),this.burst(o,!1,r))}}}const Iv=.98;function Xm(){return{lean:0,bank:0,drop:0,head:0,armL:.05,armR:.05,spreadL:.14,spreadR:.14,elbowL:.2,elbowR:.2,legL:0,legR:0,kneeL:.04,kneeR:.04}}function m1(n,e,t){const i=Math.sin(e)*.95*t;n.legL=i,n.legR=-i,n.kneeL=.1+Math.max(0,Math.sin(e+2.2))*1.5*t,n.kneeR=.1+Math.max(0,Math.sin(e+2.2+Math.PI))*1.5*t,n.armL=-i*.85,n.armR=i*.85,n.elbowL=.25+t*1.05,n.elbowR=.25+t*1.05,n.lean=.24*t,n.drop=Math.abs(Math.cos(e))*.06*t}class g1{constructor(e,t){this.group=new si,this.body=new si,this.handR=new si,this.now=Xm(),this.arms=[],this.fores=[],this.legs=[],this.shins=[],this.group.add(this.body),this.body.position.y=Iv;const i=(r,s,o,a,c)=>{const l=new et(bn(r),t);return l.position.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l};i(e.torso,this.body,0,0,0),this.head=i(e.head,this.body,0,.66,.02);for(const r of[1,-1]){const s=i(e.upperArm,this.body,r*.29,.5,0),o=i(e.foreArm,s,0,-.3,0),a=i(e.thigh,this.body,r*.12,-.02,0),c=i(e.shin,a,0,-.46,0);this.arms.push(s),this.fores.push(o),this.legs.push(a),this.shins.push(c)}this.handR.position.set(0,-.32,.02),this.fores[1].add(this.handR)}take(e,t,i=14){const r=1-Math.exp(-t*i),s=this.now;s.lean+=(e.lean-s.lean)*r,s.bank+=(e.bank-s.bank)*r,s.drop+=(e.drop-s.drop)*r,s.head+=(e.head-s.head)*r,s.armL+=(e.armL-s.armL)*r,s.armR+=(e.armR-s.armR)*r,s.spreadL+=(e.spreadL-s.spreadL)*r,s.spreadR+=(e.spreadR-s.spreadR)*r,s.elbowL+=(e.elbowL-s.elbowL)*r,s.elbowR+=(e.elbowR-s.elbowR)*r,s.legL+=(e.legL-s.legL)*r,s.legR+=(e.legR-s.legR)*r,s.kneeL+=(e.kneeL-s.kneeL)*r,s.kneeR+=(e.kneeR-s.kneeR)*r,this.body.position.y=Iv-s.drop,this.body.rotation.set(s.lean,0,s.bank),this.head.rotation.x=s.head,this.arms[0].rotation.set(-s.armL,0,s.spreadL),this.arms[1].rotation.set(-s.armR,0,-s.spreadR),this.fores[0].rotation.x=-s.elbowL,this.fores[1].rotation.x=-s.elbowR,this.legs[0].rotation.x=-s.legL,this.legs[1].rotation.x=-s.legR,this.shins[0].rotation.x=s.kneeL,this.shins[1].rotation.x=s.kneeR}}const TR=17,bR=Math.cos(.62),AR=2.1,RR=5.4,Tc=12.5,CR=3.3,Ki=new Mi(1,1,1),En=new qt(1,12,9),Yi=new th(1,1,3,10),jc=new _i(1,1,1,9);function PR(){return{torso:[{geometry:Yi,color:14274488,at:[0,.32,0],scale:[.31,.2,.24]},{geometry:En,color:13214812,at:[0,.22,.05],scale:[.31,.3,.26]},{geometry:Ki,color:8010276,at:[0,-.04,0],scale:[.5,.2,.36]},{geometry:jc,color:1776158,at:[0,.07,.02],scale:[.31,.06,.26]},{geometry:Ki,color:10235690,at:[0,.53,.2],scale:[.16,.07,.05]}],head:[{geometry:En,color:12157795,at:[0,.07,0],scale:[.135,.15,.14]},{geometry:Ki,color:1776158,at:[0,.025,.135],scale:[.17,.035,.03]},{geometry:En,color:12157795,at:[0,.065,.14],scale:[.03,.035,.03]},{geometry:jc,color:1776158,at:[0,.15,0],scale:[.21,.02,.21]},{geometry:En,color:1776158,at:[0,.17,0],scale:[.145,.13,.145]},{geometry:jc,color:12157795,at:[0,-.06,0],scale:[.08,.1,.08]}],upperArm:[{geometry:Yi,color:14274488,at:[0,-.14,0],scale:[.105,.12,.105]}],foreArm:[{geometry:Yi,color:12157795,at:[0,-.12,0],scale:[.085,.1,.085]},{geometry:En,color:12157795,at:[0,-.3,0],scale:[.075,.08,.075]}],thigh:[{geometry:Yi,color:8010276,at:[0,-.2,0],scale:[.13,.17,.13]}],shin:[{geometry:Yi,color:8010276,at:[0,-.2,0],scale:[.1,.16,.1]},{geometry:En,color:1776158,at:[0,-.44,.05],scale:[.09,.06,.16]}]}}function LR(n){if(n==="doorman")return PR();const e=n==="bruiser"?1.22:1,t=n==="bruiser"?5910388:3042117,i=n==="bruiser"?4165454:12152874,r=n==="bruiser"?5227082:11680314,s=2829108;return{torso:[{geometry:Yi,color:t,at:[0,.33,0],scale:[.225*e,.21,.16*e]},{geometry:Ki,color:i,at:[0,.33,.15*e],scale:[.13,.42,.03]},{geometry:Ki,color:t,at:[0,-.02,0],scale:[.4*e,.22,.29*e]},{geometry:En,color:t,at:[0,.52,0],scale:[.27*e,.09,.14*e]}],head:[{geometry:En,color:15131354,at:[0,.07,0],scale:[.115,.145,.125]},{geometry:En,color:13709370,at:[0,.06,.13],scale:[.032,.032,.032]},{geometry:Ki,color:9376800,at:[0,.005,.108],scale:[.09,.02,.02]},{geometry:En,color:1052688,at:[.045,.1,.1],scale:[.026,.03,.02]},{geometry:En,color:1052688,at:[-.045,.1,.1],scale:[.026,.03,.02]},{geometry:En,color:r,at:[.1,.14,-.03],scale:[.075,.08,.09]},{geometry:En,color:r,at:[-.1,.14,-.03],scale:[.075,.08,.09]},{geometry:jc,color:15131354,at:[0,-.06,0],scale:[.055,.1,.055]}],upperArm:[{geometry:Yi,color:t,at:[0,-.14,0],scale:[.078*e,.12,.078*e]}],foreArm:[{geometry:Yi,color:t,at:[0,-.12,0],scale:[.066*e,.1,.066*e]},{geometry:En,color:15131354,at:[0,-.3,0],scale:[.06,.07,.06]}],thigh:[{geometry:Yi,color:s,at:[0,-.2,0],scale:[.1,.17,.1]}],shin:[{geometry:Yi,color:s,at:[0,-.2,0],scale:[.08,.16,.08]},{geometry:En,color:1511951,at:[0,-.44,.05],scale:[.08,.06,.15]}]}}class IR{constructor(e,t,i,r){this.city=i,this.particles=r,this.list=[],this.shots=[],this.scratch=new z;const s=mi(e,"cloth"),o=new St({map:s,bumpMap:s,bumpScale:1.2,vertexColors:!0,roughness:.8}),a=new St({color:2763825,map:mi(e,"metal"),roughness:.45,metalness:.7}),c=new Fs(2.6,9,20,1,!0).translate(0,-4.5,0).rotateX(-Math.PI/2),l=bn([{geometry:Ki,color:8358033,at:[0,0,0],scale:[1.05,1.75,.07]},{geometry:Ki,color:5857642,at:[0,.42,.045],scale:[.8,.6,.03]},{geometry:Ki,color:5857642,at:[0,-.4,.045],scale:[.8,.6,.03]},{geometry:En,color:13214812,at:[.4,0,.08],scale:[.06,.06,.06]},{geometry:Ki,color:12077098,at:[0,.8,.045],scale:[.9,.09,.03]}]),u=new St({map:mi(e,"metal"),bumpMap:mi(e,"metal"),bumpScale:1.5,vertexColors:!0,roughness:.42,metalness:.65,envMapIntensity:2.5}),d=MR(1.5,.6,vp,Ro),h=new St({map:s,vertexColors:!0,roughness:.75,side:cn,envMapIntensity:2});this.light=new qE(16769709,0,26,.42,.6,1.2),t.add(this.light,this.light.target);const p=(f,v,M,_=!1)=>{const w=new g1(LR(f),o);f==="bruiser"&&w.group.scale.setScalar(1.1);let E=null;f==="doorman"&&(w.group.scale.setScalar(1.16),E=new et(l,u),E.castShadow=!0,E.receiveShadow=!0,w.group.add(E));let y=null;_&&(y=new et(d,h),y.position.y=3.1,y.castShadow=!0,w.group.add(y));const S=new et(new _i(.05,.035,.26,8).rotateX(Math.PI/2),a);if(S.position.set(0,-.02,.1),w.handR.add(S),f==="gunman"){const G=new et(new Mi(.05,.1,.42),a);G.position.set(0,-.08,.12),w.handR.add(G)}const R=new et(new qt(.07,8,6),new St({color:1118481,emissive:16769709,emissiveIntensity:4})),A=Vm(16768926,.24,1.8),N=new et(c,A.material);N.renderOrder=3,w.group.add(R,N),t.add(w.group),this.list.push({kind:f,roof:v,figure:w,corner:M,way:M%2===0?1:-1,mind:"patrol",facing:0,notice:0,timer:0,lost:0,health:1,phase:Math.random()*6,cone:N,beam:A,lens:R,shotIn:1,late:_,parasol:y,door:E,body:{position:new z,velocity:new z,radius:.42,height:1.85,grounded:!0}})};i.generators.forEach((f,v)=>{[["bruiser","bruiser"],["bruiser","gunman","bruiser"],["gunman","doorman","gunman","bruiser"]][v].forEach((_,w)=>p(_,f,w))});const g=[[-2,1,"bruiser"],[0,2,"bruiser"],[0,3,"gunman"],[2,3,"bruiser"],[0,4,"doorman"],[0,4,"gunman"],[-2,5,"bruiser"],[-2,6,"gunman"],[1,6,"gunman"],[2,7,"doorman"],[2,7,"gunman"],[-1,8,"bruiser"],[-1,8,"doorman"],[0,9,"gunman"],[1,9,"bruiser"]];for(const[f,v,M]of g){const _=i.roofs.find(w=>w.use==="plain"&&Math.round(w.x/34)===f&&w.district===(v<3?0:v<6?1:v<9?2:3)&&Math.abs(w.z+v*34+Math.floor(v/3)*12)<1);_&&p(M,_,this.list.some(w=>w.roof===_)?2:0)}["bruiser","bruiser","bruiser","doorman","doorman","gunman","gunman"].forEach((f,v)=>p(f,i.generators[0],v,!0));for(let f=0;f<16;f+=1){const v=new et(new qt(.11,8,6).scale(1,1,5),new St({color:0,emissive:16751178,emissiveIntensity:5}));v.visible=!1,t.add(v),this.shots.push({mesh:v,velocity:new z,life:0})}const m=new Qr({map:Os(e),color:16768926,transparent:!0,opacity:.75,blending:Rn,depthWrite:!1});for(const f of this.list){const v=new Cs(m);v.scale.setScalar(.9),f.lens.add(v)}this.reset()}reset(){for(const e of this.list){const[t,i]=this.corner(e,e.corner%4);e.body.position.set(t,e.roof.y,i),e.body.velocity.set(0,0,0),e.body.grounded=!0,e.mind=e.late?"away":"patrol",e.way=e.corner%4,e.notice=0,e.timer=0,e.lost=0,e.shotIn=1,e.health=e.kind==="gunman"?1:2,e.facing=0,e.figure.group.visible=!e.late,e.parasol&&(e.parasol.visible=!1)}for(const e of this.shots)e.life=0,e.mesh.visible=!1}corner(e,t){const i=t===0||t===3?-1:1,r=t<2?1:-1;return[e.roof.x+i*(e.roof.hw-1.9),e.roof.z+r*(e.roof.hd-1.9)]}awake(e){return e.mind!=="out"&&e.mind!=="laugh"&&e.mind!=="away"}hunting(e){return e.mind==="hunt"||e.mind==="windup"||e.mind==="charge"||e.mind==="recover"}within(e,t){let i=null,r=t;for(const s of this.list){if(!this.awake(s)||Math.abs(s.body.position.y-e.y)>2)continue;const o=Math.hypot(s.body.position.x-e.x,s.body.position.z-e.z);o<r&&(r=o,i=s)}return i}guarded(e,t,i){if(e.kind!=="doorman"||e.mind==="dazed"||e.mind==="recover"||e.mind==="drop")return!1;const r=t-e.body.position.x,s=i-e.body.position.z;return(Math.sin(e.facing)*r+Math.cos(e.facing)*s)/(Math.hypot(r,s)||1)>.25}hit(e,t,i,r,s){if(!this.awake(e))return!1;const o=e.body.position;if(t<2&&this.guarded(e,i,r))return this.particles.burst(o.x+Math.sin(e.facing)*.8,o.y+1.2,o.z+Math.cos(e.facing)*.8,14,7,.3,.13,2.4,2,1.2,-9),s.sound("clang",o),s.blocked(e),(e.mind==="patrol"||e.mind==="wreck")&&(e.mind="hunt",e.lost=0,e.notice=1),!1;const a=!this.hunting(e)&&e.mind!=="drop"&&e.mind!=="wreck";e.health-=a||e.mind==="drop"?9:t,e.parasol&&(e.parasol.visible=!1);const c=Math.hypot(o.x-i,o.z-r)||1;return e.body.velocity.set((o.x-i)/c*5,2.5,(o.z-r)/c*5),this.particles.burst(o.x,o.y+1.3,o.z,12,5,.35,.22,1.8,1.5,.9),e.health<=0?(e.mind="out",e.timer=0,s.sound("ko",o),s.downed(e,a)):(e.mind="recover",e.timer=.8,s.sound("thud",o)),!0}gas(e,t,i){for(const r of this.list)!this.awake(r)||r.body.position.distanceTo(e)>t||(r.mind="laugh",r.timer=0,i.sound("laugh",r.body.position),i.downed(r,!0))}alarm(e,t){let i=!1;for(const r of this.list)r.roof===e&&r.mind==="patrol"&&(r.mind="hunt",r.lost=0,r.notice=1,i=!0);i&&t.sound("spotted",new z(e.x,e.y,e.z))}daze(e,t){let i=0;for(const r of this.list)!this.awake(r)||r.body.position.distanceTo(e)>t||(r.mind="dazed",r.timer=r.kind==="doorman"?3.2:4,r.notice=0,r.lost=0,r.parasol&&(r.parasol.visible=!1),this.particles.burst(r.body.position.x,r.body.position.y+1.4,r.body.position.z,12,4,.5,.15,.5,1.1,2.4),i+=1);for(const r of this.shots)r.life>0&&r.mesh.position.distanceTo(e)<t&&(r.life=0,r.mesh.visible=!1);return i}rouse(e,t){for(const i of this.list)i.mind!=="patrol"||i.body.position.distanceTo(e)>t||(i.mind="hunt",i.lost=0,i.notice=1,i.shotIn=.9+Math.random())}send(e,t,i){t.forEach((r,s)=>{const o=this.list.find(c=>c.late&&c.kind===r&&(c.mind==="away"||c.mind==="out"||c.mind==="laugh"));if(!o)return;o.roof=e;const a=s/t.length*Math.PI*2+.6;o.body.position.set(e.x+Math.cos(a)*(e.hw-2.4),e.y+13+s*3.4,e.z+Math.sin(a)*(e.hd-2.4)),o.body.velocity.set(0,0,0),o.body.grounded=!1,o.mind="drop",o.notice=0,o.lost=0,o.timer=0,o.shotIn=1.4,o.health=r==="gunman"?1:2,o.facing=Math.atan2(e.x-o.body.position.x,e.z-o.body.position.z),o.parasol&&(o.parasol.visible=!0),i.sound("chute",o.body.position)})}get lateLeft(){return this.list.filter(e=>e.late&&this.awake(e)).length}scatter(){for(const e of this.list)e.late&&this.awake(e)&&(e.mind="dazed",e.timer=5,e.notice=0)}walk(e,t,i,r,s){const o=e.body.position,a=t-o.x,c=i-o.z,l=Math.hypot(a,c),u=Math.min(1,s*8),d=l>.05?r:0;return e.body.velocity.x+=(a/(l||1)*d-e.body.velocity.x)*u,e.body.velocity.z+=(c/(l||1)*d-e.body.velocity.z)*u,l}update(e,t,i,r,s,o){let a=null,c=60;for(const l of this.list){if(l.mind==="away"){l.figure.group.visible=!1;continue}const u=l.body.position,d=u.distanceTo(i.position);if(l.figure.group.visible=d<110,d>110)continue;const h=i.position.x-u.x,p=i.position.z-u.z,g=Math.hypot(h,p)||.001,x=i.position.y-u.y,m=Math.atan2(h,p),f=Xm();let v=l.facing,M=5,_=!1;if(this.awake(l)&&l.mind!=="dazed"&&l.mind!=="drop"){const S=(Math.sin(l.facing)*h+Math.cos(l.facing)*p)/g>bR,R=this.hunting(l);d<(R?30:TR)&&Math.abs(x)<(R?12:5)&&(R||S||g<3&&i.grounded&&Math.hypot(i.velocity.x,i.velocity.z)>4)&&(_=this.city.solids.clear(u.x,u.y+1.6,u.z,i.position.x,i.position.y+1.2,i.position.z)>.98)}if(l.mind==="patrol"){const[S,R]=this.corner(l,l.way),A=l.timer>0;if(l.timer=Math.max(0,l.timer-e),!A&&this.walk(l,S,R,AR,e)<.5&&(l.way=(l.way+1)%4,l.timer=1.6),A?(this.walk(l,u.x,u.z,0,e),v=l.facing+Math.sin(t*1.7+l.phase)*.9*e*3,M=6):v=Math.atan2(S-u.x,R-u.z),l.notice=ft(l.notice+(_?e*(d<7?3.4:1.7)*r:-e*.5),0,1),l.notice>.35&&(v=m),l.notice>=1){o.sound("spotted",u);for(const N of this.list)N.roof===l.roof&&N.mind==="patrol"&&(N.mind="hunt",N.lost=0,N.shotIn=.7+Math.random()*.8);l.mind="hunt",l.lost=0,l.shotIn=.8}}else if(l.mind==="hunt"){v=m,M=9,l.lost=_?0:l.lost+e,l.late&&(l.lost>1.5||d>13)?(l.mind="wreck",l.timer=.6):l.lost>6&&(l.mind="patrol",l.notice=0,l.timer=0);const S=ft(i.position.x,l.roof.x-l.roof.hw+.8,l.roof.x+l.roof.hw-.8),R=ft(i.position.z,l.roof.z-l.roof.hd+.8,l.roof.z+l.roof.hd-.8),A=Math.abs(x)<2.2&&Math.abs(S-i.position.x)+Math.abs(R-i.position.z)<1.5;l.kind==="bruiser"?(this.walk(l,S,R,g>1.3?RR*r:0,e),g<1.75&&Math.abs(x)<1.6&&(l.mind="windup",l.timer=.46/r),!A&&_&&d<22&&(l.shotIn-=e*.45,l.shotIn<=0&&(l.shotIn=1.8,this.fire(l,i,17,o)))):l.kind==="doorman"?(this.walk(l,S,R,g>3?3.5*r:0,e),M=4.5,A&&g<7.5&&_&&(l.mind="windup",l.timer=.75/r)):(A&&g<7?this.walk(l,u.x-h,u.z-p,3.4,e):this.walk(l,u.x,u.z,0,e),_&&(l.shotIn-=e*r),l.shotIn<=0&&(l.shotIn=1.7,this.fire(l,i,25,o)))}else if(l.mind==="windup")v=m,this.walk(l,u.x,u.z,0,e),l.timer-=e,l.timer<=0&&l.kind==="doorman"?(o.sound("swing",u),l.mind="charge",l.timer=.62,l.facing=m,l.body.velocity.set(h/g*Tc*r,0,p/g*Tc*r)):l.timer<=0&&(o.sound("swing",u),g<2.1&&Math.abs(x)<1.7&&o.hurt(.17*s,u.x,u.z,"goon"),l.mind="recover",l.timer=.75/r);else if(l.mind==="charge")l.timer-=e,l.body.velocity.x=Math.sin(l.facing)*Tc*r,l.body.velocity.z=Math.cos(l.facing)*Tc*r,g<1.45&&Math.abs(x)<1.7&&o.hurt(.2*s,u.x,u.z,"door")&&(l.timer=0),l.timer<=0&&(l.mind="recover",l.timer=1.6/r);else if(l.mind==="dazed")this.walk(l,u.x,u.z,0,e),l.timer-=e,Math.random()<e*9&&this.particles.emit({x:u.x,y:u.y+2,z:u.z,vx:(Math.random()-.5)*3,vy:1.5,vz:(Math.random()-.5)*3,life:.35,size:.12,r:.5,g:1.1,b:2.4}),l.timer<=0&&(l.mind="hunt",l.lost=0,l.shotIn=.8);else if(l.mind==="drop")v=Math.atan2(l.roof.x-u.x,l.roof.z-u.z),l.body.velocity.set(Math.sin(t*1.2+l.phase)*.7,-4.6,Math.cos(t*1.2+l.phase)*.7),l.body.grounded&&(l.mind="wreck",l.timer=.5,l.parasol&&(l.parasol.visible=!1),o.sound("thud",u));else if(l.mind==="wreck"){const S=l.roof.x-u.x,R=l.roof.z-u.z;v=Math.atan2(S,R),M=8;const A=Math.hypot(S,R)<CR;this.walk(l,l.roof.x,l.roof.z,A?0:3.6*r,e),A&&(l.timer-=e,l.timer<=0&&(l.timer=1.25,this.particles.burst(u.x+Math.sin(v)*1.2,u.y+1.3,u.z+Math.cos(v)*1.2,16,7,.4,.18,2.6,1.7,.6,-9),o.sound("thud",u),o.wrecked(l))),_&&g<6.5&&Math.abs(x)<2.2&&(l.mind="hunt",l.lost=0)}else l.mind==="recover"?(l.body.velocity.x*=Math.max(0,1-e*6),l.body.velocity.z*=Math.max(0,1-e*6),l.timer-=e,l.timer<=0&&(l.mind="hunt",l.lost=0)):(l.timer+=e,l.body.velocity.x*=Math.max(0,1-e*5),l.body.velocity.z*=Math.max(0,1-e*5));l.mind!=="drop"&&(l.body.velocity.y-=22*e),this.city.solids.move(l.body,e),u.x=ft(u.x,l.roof.x-l.roof.hw+.7,l.roof.x+l.roof.hw-.7),u.z=ft(u.z,l.roof.z-l.roof.hd+.7,l.roof.z+l.roof.hd-.7),l.facing+=fr(l.facing,v)*Math.min(1,e*M);const w=this.awake(l),E=Math.hypot(l.body.velocity.x,l.body.velocity.z);if(l.phase+=e*(3+E*1.6),this.awake(l)&&E>.3&&m1(f,l.phase,Math.min(1,E/5)),f.armR=1.1,f.elbowR=.35,l.mind==="hunt"&&l.kind==="gunman"&&(f.armR=1.45,f.armL=1.2,f.elbowR=.05,f.elbowL=.3),l.kind==="doorman"){const S=l.mind!=="recover"&&l.mind!=="dazed"&&w;if(f.armL=S?1.25:.2,f.elbowL=S?.6:.2,l.mind==="charge"&&(f.lean=.42),l.door){l.door.visible=w;const R=Math.min(1,e*11),A=l.mind==="windup"?.42:l.mind==="charge"?.85:.68;l.door.position.x+=((S?.04:.72)-l.door.position.x)*R,l.door.position.y+=((S?1:.86)-l.door.position.y)*R,l.door.position.z+=((S?A:.1)-l.door.position.z)*R,l.door.rotation.y+=((S?0:1.3)-l.door.rotation.y)*R,l.door.rotation.x+=((l.mind==="charge"?.2:0)-l.door.rotation.x)*R}}else l.mind==="windup"?(f.armL=-1.4,f.elbowL=1.8,f.lean=-.15):l.mind==="recover"&&(f.armL=1.7,f.elbowL=.05,f.lean=.4);if(l.mind==="dazed"&&(f.lean=.35+Math.sin(t*6+l.phase)*.14,f.bank=Math.sin(t*4.3+l.phase)*.2,f.head=.5,f.armL=.5,f.elbowL=1.5,f.kneeL=.5,f.kneeR=.4,f.drop=.1),l.mind==="drop"&&(f.armL=2.9,f.armR=2.9,f.elbowL=.1,f.elbowR=.1,f.legL=.3,f.kneeL=.7,f.kneeR=.3),l.mind==="wreck"&&E<.6){const S=Math.max(0,1-l.timer*1.6);f.armL=-1.2+S*3,f.armR=-1.2+S*3,f.elbowL=.7,f.elbowR=.7,f.lean=S*.5}if(l.mind==="laugh"){const S=ft(l.timer-1.6,0,1);f.lean=.7+Math.sin(l.timer*15)*.12*(1-S*.7)+S*.8,f.drop=.2+S*.55,f.kneeL=.9,f.kneeR=1,f.legL=.5,f.legR=.4,f.armL=1,f.elbowL=1.9,f.armR=.9,f.elbowR=1.9}l.mind==="out"&&(f.lean=-1.5,f.drop=.8,f.spreadL=1.1,f.spreadR=.8,f.armR=0,f.legL=.2,f.kneeR=.6),l.figure.take(f,e,l.mind==="windup"||l.mind==="recover"?18:10),l.figure.group.position.copy(u),l.figure.group.rotation.y=l.facing;const y=w&&l.mind!=="dazed"&&l.mind!=="drop";if(l.cone.visible=y,l.lens.visible=y,y){const S=Math.sin(t*1.3+l.corner)*.05;l.lens.position.set(-.32,1.32,.55),l.cone.position.copy(l.lens.position),l.cone.rotation.set(.1+S,0,0);const R=this.hunting(l);l.beam.color.value.setHex(R?16743002:l.notice>.05?16757854:16768926),l.beam.strength.value=R?.42:.24,d<c&&(c=d,a=l)}}if(a){const l=a.body.position,u=Math.sin(a.facing),d=Math.cos(a.facing);this.light.position.set(l.x+u*.7,l.y+1.5,l.z+d*.7),this.light.target.position.set(l.x+u*9,l.y+.3,l.z+d*9),this.light.color.setHex(this.hunting(a)?16751216:16769709),this.light.intensity=90}else this.light.intensity=0;this.fly(e,i,s,o)}fire(e,t,i,r){const s=this.shots.find(c=>c.life<=0);if(!s)return;const o=e.body.position;s.mesh.position.set(o.x+Math.sin(e.facing)*.9,o.y+1.4,o.z+Math.cos(e.facing)*.9),this.scratch.copy(t.position),this.scratch.y+=1;const a=s.mesh.position.distanceTo(this.scratch)/i*.45;this.scratch.addScaledVector(t.velocity,a),s.velocity.copy(this.scratch).sub(s.mesh.position).normalize().multiplyScalar(i),s.mesh.lookAt(this.scratch),s.life=2.6,s.mesh.visible=!0,this.particles.burst(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,6,3,.18,.25,2.4,1.4,.5),r.sound("shot",o)}fly(e,t,i,r){for(const s of this.shots){if(s.life<=0)continue;const o=s.mesh.position,a=o.x+s.velocity.x*e,c=o.y+s.velocity.y*e,l=o.z+s.velocity.z*e;s.life-=e;const u=this.city.solids.clear(o.x,o.y,o.z,a,c,l)<1;o.set(a,c,l),this.scratch.copy(t.position),this.scratch.y+=1;const d=this.scratch.distanceTo(o)<.85;d&&r.hurt(.12*i,o.x-s.velocity.x,o.z-s.velocity.z,"shot"),(u||d)&&(s.life=0,this.particles.burst(o.x,o.y,o.z,8,4,.25,.16,2,1.2,.5)),s.mesh.visible=s.life>0}}}const bc=14,gf=9;function NR(n,e){const t=mi(n,"cloth");t.repeat.set(3,3);const i=new St({map:t,bumpMap:t,bumpScale:1.4,vertexColors:!0,roughness:.58,metalness:.22,envMapIntensity:3}),r=new th(1,1,4,12),s=new qt(1,16,12),o=new Mi(1,1,1),a=new Fs(1,1,8),c=new _i(1,.82,1,10),l=5660008,u=1382431,d=13210918,h=12881776,p=[{geometry:r,color:l,at:[0,.4,0],scale:[.235,.17,.16]},{geometry:r,color:l,at:[0,.14,0],scale:[.185,.15,.135]},{geometry:s,color:l,at:[.1,.42,.09],scale:[.13,.11,.09]},{geometry:s,color:l,at:[-.1,.42,.09],scale:[.13,.11,.09]},{geometry:s,color:u,at:[0,-.03,0],scale:[.2,.13,.15]},{geometry:c,color:d,at:[0,.07,0],scale:[.2,.07,.155]},{geometry:o,color:d,at:[0,.07,.155],scale:[.1,.09,.03]},{geometry:s,color:u,at:[0,.54,-.04],scale:[.27,.11,.16]}];for(const W of[-.13,-.075,.075,.13])p.push({geometry:o,color:d,at:[W,.07,.135],scale:[.035,.08,.05]});const g=[{geometry:s,color:u,at:[0,.1,0],scale:[.115,.15,.13]},{geometry:s,color:h,at:[0,.025,.042],scale:[.083,.075,.09]},{geometry:c,color:u,at:[0,-.05,-.02],scale:[.09,.12,.09]},{geometry:a,color:u,at:[.075,.27,0],turn:[0,0,-.08],scale:[.034,.2,.05]},{geometry:a,color:u,at:[-.075,.27,0],turn:[0,0,.08],scale:[.034,.2,.05]},{geometry:a,color:u,at:[0,.085,.135],turn:[1.9,0,0],scale:[.02,.08,.02]}],x=new g1({torso:p,head:g,upperArm:[{geometry:s,color:l,at:[0,0,0],scale:[.1,.1,.1]},{geometry:r,color:l,at:[0,-.15,0],scale:[.07,.11,.07]}],foreArm:[{geometry:r,color:u,at:[0,-.13,0],scale:[.062,.1,.062]},{geometry:s,color:u,at:[0,-.3,.01],scale:[.06,.07,.065]},{geometry:a,color:u,at:[0,-.08,-.08],turn:[-.8,0,0],scale:[.02,.12,.035]},{geometry:a,color:u,at:[0,-.16,-.08],turn:[-.8,0,0],scale:[.02,.12,.035]}],thigh:[{geometry:r,color:l,at:[0,-.2,0],scale:[.1,.17,.1]}],shin:[{geometry:r,color:u,at:[0,-.18,0],scale:[.078,.16,.08]},{geometry:s,color:u,at:[0,-.44,.05],scale:[.075,.06,.14]}]},i),m=new et(new qt(.02,8,6),new St({color:16777215,emissive:15266559,emissiveIntensity:2.2}));for(const W of[-1,1]){const D=m.clone();D.position.set(W*.045,.115,.115),D.scale.set(1.2,.6,.6),x.head.add(D)}const f=new et(new _r(.3,.15),new St({map:pR(n),transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4}));f.position.set(0,.43,.186),x.body.add(f);const v=new _r(1,1,bc,gf),M=new St({color:1711657,map:t,bumpMap:t,bumpScale:1,roughness:.74,metalness:.05,side:cn,envMapIntensity:3}),_=new et(v,M);_.castShadow=!0,_.frustumCulled=!1,x.body.add(_);const w=v.attributes.position;let E=0,y=0;const S=(W,D)=>{for(let k=0;k<=gf;k+=1){const L=k/gf;for(let P=0;P<=bc;P+=1){const $=P/bc*2-1,K=Math.abs($),xe=Math.sin(W*7+L*5+$*2.4)*.05*L*(.4+y),j=$*(.24+L*.3),me=.56-L*(1.42-y*.35),Ee=-.13-Math.cos($*1.5)*.09-L*(.1+y*.95)+xe+Math.cos($*9)*.035*L,Ae=.72+.28*Math.abs(Math.cos($*Math.PI*1.5)),ve=1.9*(1-D*.42),Be=$*ve*(1-L*.12),at=.62-K*K*.16-L*1.55*Ae*(1-K*.32),ne=-.12-(1-K)*.2*L+K*.02+Math.sin(W*17+K*6+L*4)*.03*L;w.setXYZ(k*(bc+1)+P,j+(Be-j)*E,me+(at-me)*E,Ee+(ne-Ee)*E)}}w.needsUpdate=!0,v.computeVertexNormals()},R=x.group;e.add(R);const A=new et(new _i(.025,.025,1,5).translate(0,.5,0),new St({color:10134706,emissive:7311296,emissiveIntensity:.7,roughness:.4,metalness:.7}));A.visible=!1,A.frustumCulled=!1,e.add(A);const N=new et(new xl(.75,20).rotateX(-Math.PI/2),new Ps({map:Os(n),color:0,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));e.add(N);const G=new z,X=new z(0,1,0),O=new z;let q=0;return{group:R,figure:x,hand:G,update(W,D){const k=D.time,L=Xm();q+=W*(4+D.run*10);let P=14,$=0,K=D.run*.7;D.mode==="ground"?(L.lean=.04+Math.sin(k*1.6)*.012,L.drop=.03,D.run>.05&&m1(L,q,D.run)):D.mode==="air"?(L.lean=D.rising?.15:.3,L.legL=.9,L.kneeL=1.3,L.legR=-.25,L.kneeR=.6,L.spreadL=.8,L.spreadR=.8,L.elbowL=.6,L.elbowR=.6,K=D.rising?.2:1):D.mode==="glide"?(L.lean=1.28+D.dive*.42,L.bank=-D.bank*.55,L.head=-.75,L.spreadL=1.42-D.dive*.5,L.spreadR=1.42-D.dive*.5,L.elbowL=.05,L.elbowR=.05,L.armL=.15,L.armR=.15,L.legL=-.12,L.legR=-.2,L.kneeL=.12,L.kneeR=.2,$=1,P=10):D.mode==="reel"?(L.lean=.5,L.armR=2.9,L.elbowR=.05,L.spreadR=.05,L.spreadL=.5,L.legL=.5,L.kneeL=1.1,L.legR=-.3,L.kneeR=.5,L.head=-.4,K=1.1):D.mode==="crank"?(L.lean=.42,L.drop=.12,L.kneeL=.5,L.kneeR=.5,L.legL=.45,L.legR=.15,L.armL=1.25+Math.sin(k*9)*.3,L.armR=1.25+Math.cos(k*9)*.3,L.elbowL=.5,L.elbowR=.5):(L.lean=1.45,L.drop=.72,L.legL=-.2,L.kneeL=.5,L.spreadL=1,L.spreadR=.7,P=6),D.dash&&(L.lean=.9,L.drop=.35,L.kneeL=1.4,L.legL=1.1,K=1.3),D.strike>0&&D.mode!=="glide"&&(L.armR=1.65,L.elbowR=.05,L.armL=-.4,L.lean+=.25,L.legL=.6,P=26),D.hurt>.5&&(L.lean-=.4,L.head=.3),x.take(L,W,P),E+=($-E)*(1-Math.exp(-W*11)),y+=(K-y)*(1-Math.exp(-W*6)),S(k,D.mode==="glide"?D.dive:0),R.updateMatrixWorld(!0),x.handR.getWorldPosition(G)},line(W){if(A.visible=W!==null,!W)return;O.copy(W).sub(G);const D=Math.max(.01,O.length());A.position.copy(G),A.quaternion.setFromUnitVectors(X,O.multiplyScalar(1/D)),A.scale.set(1,D,1)},shade(W){const D=R.position.y-W;N.position.set(R.position.x,W+.05,R.position.z),N.scale.setScalar(1+D*.05),N.material.opacity=.7*Math.max(.25,1-D/30),N.visible=W>1}}}function DR(n,e,t){const i=mi(n,"metal"),r=new St({map:i,bumpMap:i,bumpScale:1.6,vertexColors:!0,roughness:.5,metalness:.55}),s=new Mi(1,1,1),o=new _i(1,1,1,18),a=new zm(1,.12,8,22),c=11042858,l=4935768,u=[{geometry:s,color:2895926,at:[0,.15,0],scale:[5,.3,3]},{geometry:s,color:c,at:[-1.1,1.2,0],scale:[2.2,1.9,2.1]},{geometry:s,color:l,at:[-1.1,2.24,0],scale:[2.4,.18,2.3]},{geometry:o,color:l,at:[1,1.2,0],turn:[0,0,Math.PI/2],scale:[.95,2,.95]},{geometry:a,color:c,at:[.5,1.2,0],turn:[0,Math.PI/2,0],scale:[1,1,1]},{geometry:a,color:c,at:[1.5,1.2,0],turn:[0,Math.PI/2,0],scale:[1,1,1]},{geometry:o,color:7041144,at:[-1.6,3,.5],scale:[.2,1.7,.2]},{geometry:o,color:7041144,at:[-.9,2.8,.5],scale:[.2,1.3,.2]},{geometry:s,color:1842980,at:[-1.1,1.3,1.08],scale:[1.4,1,.08]}];for(let N=0;N<6;N+=1)u.push({geometry:s,color:1382171,at:[-2.22,.65+N*.24,0],scale:[.05,.1,1.6]});const d=bn(u),h=bn([{geometry:a,color:10331309,at:[0,0,0],scale:[.72,.72,.9]},...[0,1,2].map(N=>({geometry:s,color:10331309,at:[0,0,0],turn:[0,0,N*Math.PI/3],scale:[1.4,.1,.1]}))]),p=Os(n),g=t.generators.map(N=>{const G=new si;G.position.set(N.x,N.y,N.z);const X=new et(d,r),O=new et(h,r);O.position.set(2.1,1.2,0),O.rotation.y=Math.PI/2;for(const L of[X,O])L.castShadow=!0,L.receiveShadow=!0;const q=new St({color:1574920,emissive:16722458,emissiveIntensity:3,roughness:.3}),W=new et(new qt(.24,14,10),q);W.position.set(-1.1,2.55,-.4);const D=new Qr({map:p,color:16726562,transparent:!0,opacity:.8,blending:Rn,depthWrite:!1}),k=new Cs(D);return k.position.copy(W.position),k.scale.setScalar(6),G.add(X,O,W,k),e.add(G),t.solids.add({x0:N.x-2.3,x1:N.x+2.1,y0:N.y,y1:N.y+2.3,z0:N.z-1.2,z1:N.z+1.2}),{generator:{roof:N,running:!1,charge:0},group:G,wheel:O,lampSkin:q,halo:D,star:k,light:0,spin:0}}),x=bn([{geometry:s,color:5660779,at:[0,.95,0],scale:[1.5,1.9,.5]},{geometry:s,color:2303789,at:[0,1.15,.26],scale:[1.2,1.2,.04]},{geometry:s,color:c,at:[0,.35,.26],scale:[1.2,.16,.04]},{geometry:o,color:7041144,at:[-.5,2.3,-.05],scale:[.09,.9,.09]},{geometry:o,color:7041144,at:[.5,2.3,-.05],scale:[.09,.9,.09]}]),m=bn([{geometry:s,color:12107462,at:[0,.3,0],scale:[.09,.62,.09]},{geometry:o,color:12595240,at:[0,.62,0],turn:[0,0,Math.PI/2],scale:[.08,.36,.08]}]),f=t.breakers.map(({roof:N,district:G})=>{const X=N.z-N.hd+.35,O=new si;O.position.set(N.x,N.y,X);const q=new et(x,r),W=new et(m,r);W.position.set(.25,1.15,.36);for(const K of[q,W])K.castShadow=!0,K.receiveShadow=!0;const D=new St({color:1574920,emissive:16722458,emissiveIntensity:3,roughness:.3}),k=new et(new qt(.14,12,8),D);k.position.set(0,2.02,.1);const L=new Qr({map:p,color:16726562,transparent:!0,opacity:.8,blending:Rn,depthWrite:!1}),P=new Cs(L);return P.position.copy(k.position),P.scale.setScalar(3.4),O.add(q,W,k,P),e.add(O),t.solids.add({x0:N.x-.75,x1:N.x+.75,y0:N.y,y1:N.y+1.9,z0:X-.3,z1:X+.3}),{breaker:{at:new z(N.x,N.y,X+.9),district:G,thrown:!1,charge:0},lever:W,lampSkin:D,halo:L}}),v=new n1(16726562,0,30,1.4);e.add(v);const{x:M,y:_,z:w}=t.signal,E=new et(bn([{geometry:o,color:3093563,at:[0,.2,0],scale:[2.1,.4,2.1]},{geometry:s,color:l,at:[1.45,1.4,0],scale:[.25,2.2,.7]},{geometry:s,color:l,at:[-1.45,1.4,0],scale:[.25,2.2,.7]}]),r);E.position.set(M,_,w);const y=new et(bn([{geometry:o,color:5922921,at:[0,0,0],scale:[1.25,1.5,1.25]},{geometry:a,color:c,at:[0,.75,0],turn:[Math.PI/2,0,0],scale:[1.25,1.25,1]}]),r);y.position.set(M,_+2.3,w);const S=new z(M,_+2.6,w);y.quaternion.setFromUnitVectors(new z(0,1,0),new z(34,95,-150).normalize());const R=new St({color:2106411,emissive:16773312,emissiveIntensity:0,roughness:.15,metalness:.2}),A=new et(new xl(1.15,28).rotateX(-Math.PI/2),R);A.position.y=.78,y.add(A);for(const N of[E,y])N.castShadow=!0,N.receiveShadow=!0;return e.add(E,y),t.solids.add({x0:M-1.6,x1:M+1.6,y0:_,y1:_+2.6,z0:w-1.3,z1:w+1.3}),{generators:g.map(N=>N.generator),breakers:f.map(N=>N.breaker),lamp:S,update(N,G,X,O){for(const W of g){const D=W.generator;W.spin+=N*(D.running?13:D.charge*9),W.wheel.rotation.z=W.spin;const k=.5+.5*Math.sin(G*4);D.running?(W.lampSkin.emissive.setHex(16762218),W.lampSkin.emissiveIntensity=3,W.halo.color.setHex(16758618),W.light=70,W.group.position.y=D.roof.y+Math.sin(G*47)*.008):(W.lampSkin.emissive.setHex(16722458),W.lampSkin.emissiveIntensity=.6+k*3+D.charge*3,W.halo.color.setHex(16726562),W.light=10+k*24+D.charge*30,W.group.position.y=D.roof.y+Math.sin(G*47)*.008*D.charge),W.halo.opacity=D.running?.7:.3+k*.6}for(const W of f){const D=W.breaker.thrown?1:W.breaker.charge;W.lever.rotation.x=.5+D*1.9,W.lampSkin.emissive.setHex(W.breaker.thrown?5570426:16722458),W.lampSkin.emissiveIntensity=W.breaker.thrown?2.4:1.6+Math.sin(G*4)*1.4,W.halo.color.setHex(W.breaker.thrown?5570426:16726562),W.halo.opacity=W.breaker.thrown?.45:.5+Math.sin(G*4)*.3}R.emissiveIntensity=X*6;let q=Math.hypot(O.x-M,O.z-w);v.position.set(M,_+5,w),v.color.setHex(16771504),v.intensity=X*110;for(const W of g){const D=Math.hypot(O.x-W.generator.roof.x,O.z-W.generator.roof.z);D>=q||(q=D,v.position.set(W.generator.roof.x-1.1,W.generator.roof.y+4,W.generator.roof.z+1.4),v.color.setHex(W.generator.running?16761466:16730666),v.intensity=W.light)}v.intensity*=Math.max(0,Math.min(1,(52-q)/14))},reset(){for(const N of g)N.generator.running=!1,N.generator.charge=0;for(const N of f)N.breaker.thrown=!1,N.breaker.charge=0}}}const ms=.5,Nv=8,UR=5;class FR{constructor(){this.charge=0,this.chain=1,this.best=1,this.left=0}reset(e){this.charge=e,this.chain=1,this.best=1,this.left=0}trickle(e){this.charge=Math.min(1,this.charge+e),this.chain>1&&(this.left=Math.max(this.left,2))}earn(e){this.charge=Math.min(1,this.charge+e),this.chain=Math.min(UR,this.chain+1),this.best=Math.max(this.best,this.chain),this.left=Nv}spend(){return this.charge<ms?!1:(this.charge-=ms,!0)}broken(){this.chain=1,this.left=0}get fuse(){return this.chain>1?this.left/Nv:0}update(e){this.chain<=1||(this.left-=e,this.left<=0&&(this.chain=1))}}function vf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Dv=null,Ac=null;function v1(n){if(Ac&&n===Dv)return Ac;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,o=vf(n.objective,i.left,i.top),a=vf(n.pause,s,i.top),c=vf(n.actions,s,t-i.bottom);let l=s;for(const d of[n.pause,n.counters])d&&d.top+d.bottom<t&&d.left>o.r&&(l=Math.min(l,d.left));const u=n.shape==="upright";return Dv=n,Ac={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:o,pause:a,buttons:c,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:l-8,b:Math.max(i.top+8,r.top)},tight:!u&&n.shape==="short"&&r.bottom-r.top<150},Ac}function OR(n,e){const t=e.free,i=v1(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const y1="600 13px system-ui, -apple-system, Segoe UI, sans-serif",us="#ffd15c",yf="#8fd0ff",zR="rgba(238, 242, 250, 0.95)",Cr=new z,xf=new z;function ro(n,e,t,i){Cr.copy(n).applyMatrix4(e.matrixWorldInverse);const r=Cr.z<-.1,s=Math.max(.1,Math.abs(Cr.z)),o=Math.tan(e.fov*Math.PI/360),a=Cr.x/(s*o*e.aspect),c=-Cr.y/(s*o);return{x:t/2+a*t/2,y:i/2+c*i/2,ahead:r,dx:Cr.x,dy:r?-Cr.y:Math.abs(Cr.y)+1}}function kR(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function _f(n,e,t,i,r,s=zR){n.font=y1,n.textAlign="center",n.textBaseline="middle";const o=n.measureText(e).width/2+7,a=Math.max(r.l+o,Math.min(r.r-o,t)),c=Math.max(r.t+11,Math.min(r.b-11,i));n.fillStyle="rgba(6, 10, 18, 0.72)",n.fillRect(a-o,c-11,o*2,22),n.fillStyle=s,n.fillText(e,a,c+.5)}function BR(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=(_,w,E)=>{if(E<=.01)return;const y=i.createRadialGradient(r/2,s/2,Math.min(r,s)*_,r/2,s/2,Math.hypot(r,s)*.55);y.addColorStop(0,`rgba(${w}, 0)`),y.addColorStop(1,`rgba(${w}, ${Math.min(.85,E).toFixed(3)})`),i.fillStyle=y,i.fillRect(0,0,r,s)};o(.4,"0, 0, 0",.42),o(.22,"70, 190, 50",t.gas*.7);const a=t.calm?.8:.7+.3*Math.sin(t.time*5);o(.3,"200, 24, 24",Math.max(0,.4-t.health)/.4*.45*a+(t.calm?t.hurt*.2:t.hurt*.5));const c=v1(e),l=c.clear;if(l.r-l.l<60||l.b-l.t<40)return;i.save(),OR(i,e),t.camera.getWorldDirection(xf);const u=Math.atan2(xf.x,-xf.z),d=c.slot.r-c.slot.l,h=c.shape!=="upright"&&d>=180,p=Math.min(c.shape==="wide"?380:300,h?d:l.r-l.l),g=h?Math.max(c.slot.l+p/2,Math.min(c.slot.r-p/2,r/2)):(l.l+l.r)/2,x=h?c.slot.t+13:l.t+13;if(!c.tight||h){i.fillStyle="rgba(6, 10, 18, 0.55)",i.fillRect(g-p/2,x-11,p,22);const _=E=>{let y=(E-u)%(Math.PI*2);return y>Math.PI&&(y-=Math.PI*2),y<-Math.PI&&(y+=Math.PI*2),Math.abs(y)>1.7?null:g+y/1.7*(p/2-10)};i.font=y1,i.textAlign="center",i.textBaseline="middle";const w=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[E,y]of w){const S=_(y);S!==null&&(i.fillStyle="rgba(200, 212, 232, 0.85)",i.fillText(E,S,x));const R=_(y+Math.PI/4);R!==null&&(i.fillStyle="rgba(200, 212, 232, 0.4)",i.fillRect(R-.5,x-4,1,8))}for(const E of t.markers){const y=_(Math.atan2(E.at.x-t.camera.position.x,-(E.at.z-t.camera.position.z)));y!==null&&(i.fillStyle=us,i.beginPath(),i.moveTo(y,x+10),i.lineTo(y-6,x+19),i.lineTo(y+6,x+19),i.closePath(),i.fill())}}const m={l:l.l+24,r:l.r-24,t:(h?l.t:x+22)+14,b:l.b-16};if(m.r-m.l<40||m.b-m.t<30){i.restore();return}let f=!1;const v=(l.l+l.r)/2,M=m.t+12;for(const _ of t.markers){const w=_.at.distanceTo(t.from);if(w<7)continue;const E=ro(_.at,t.camera,r,s);let{x:y,y:S}=E;const R=E.ahead&&y>m.l&&y<m.r&&S>m.t&&S<m.b;let A=0;if(!R){A=Math.atan2(E.dy,E.dx);const N=(m.l+m.r)/2,G=(m.t+m.b)/2,X=1/Math.max(Math.abs(Math.cos(A))/((m.r-m.l)/2),Math.abs(Math.sin(A))/((m.b-m.t)/2));y=N+Math.cos(A)*X,S=G+Math.sin(A)*X}if(Math.abs(y-v)<130&&Math.abs(S-M)<58&&(f=!0),i.save(),i.translate(y,S),i.fillStyle="rgba(6, 10, 18, 0.72)",i.beginPath(),i.arc(0,0,15,0,Math.PI*2),i.fill(),i.strokeStyle=us,i.lineWidth=2,i.stroke(),i.fillStyle=us,R||(i.save(),i.rotate(A),i.beginPath(),i.moveTo(24,0),i.lineTo(17,-6),i.lineTo(17,6),i.closePath(),i.fill(),i.restore()),_.kind==="breaker")i.fillRect(-5,-7,10,14),i.fillStyle="#0a0f1a",i.fillRect(-1.5,-4,3,5);else if(_.kind==="signal")i.scale(11,11),Wm(i),i.fill();else if(_.kind==="boss")for(const[N,G]of[[-6,9],[-1.5,14],[3,11]])i.fillRect(N,7-G,3,G);else{i.beginPath();for(const[N,G]of[[2,-9],[-6,2],[-1,2],[-2,9],[6,-2],[1,-2]])i.lineTo(N,G);i.closePath(),i.fill()}i.restore(),_f(i,`${Math.round(w)} m`,y,S+(S>m.b-30?-28:28),l)}if(!f){const _=t.note?Math.max(0,Math.min(1,(1.7-t.note.age)*3)):0,w=t.note&&_>0?t.chain>1?`${t.note.words}  x${t.chain}`:t.note.words:t.chain>1?`Chain x${t.chain}`:"";w&&(i.globalAlpha=t.note&&t.chain<=1?_:1,_f(i,w,v,M,l,yf),t.chain>1&&(i.fillStyle=yf,i.fillRect(v-30,M+13,60*t.fuse,3)),i.globalAlpha=1)}if(t.blow&&t.hurt>.02){const _=ro(t.blow,t.camera,r,s),w=Math.atan2(_.dy,_.dx);i.globalAlpha=Math.min(1,t.hurt*1.4),i.strokeStyle="#ff6a4a",i.lineWidth=6,i.beginPath(),i.arc(r/2,s/2,Math.min(r,s)*.17,w-.42,w+.42),i.stroke(),i.globalAlpha=1}for(const _ of t.eyes){const w=ro(_.at,t.camera,r,s);if(!w.ahead||w.x<l.l+8||w.x>l.r-8||w.y<m.t||w.y>l.b-10)continue;i.fillStyle="rgba(6, 10, 18, 0.7)",i.fillRect(w.x-7,w.y-22,14,22),i.fillStyle=_.hunting?"#ff6a4a":us;const E=_.hunting?1:_.sure;i.fillRect(w.x-2.5,w.y-6-13*E,5,13*E),i.fillRect(w.x-2.5,w.y-4,5,3)}if(t.mark){const _=ro(t.mark,t.camera,r,s);if(_.ahead){i.strokeStyle=yf,i.lineWidth=2;for(const[w,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.beginPath(),i.moveTo(_.x+w*15,_.y+E*8),i.lineTo(_.x+w*15,_.y+E*15),i.lineTo(_.x+w*8,_.y+E*15),i.stroke()}}if(t.ledge){const _=ro(t.ledge,t.camera,r,s);if(_.ahead){const w=t.calm?12:12+Math.sin(t.time*6)*1.5;i.lineWidth=5,i.strokeStyle="rgba(6, 10, 18, 0.6)",i.beginPath(),i.arc(_.x,_.y,w,0,Math.PI*2),i.stroke(),i.lineWidth=2.5,i.strokeStyle=us,i.stroke(),i.fillStyle=us,i.beginPath(),i.arc(_.x,_.y,3,0,Math.PI*2),i.fill()}}if(t.dial){const _=ro(t.dial.at,t.camera,r,s),w=Math.max(m.l+10,Math.min(m.r-10,_.ahead?_.x:(m.l+m.r)/2)),E=Math.max(m.t+24,Math.min(m.b-56,_.y));i.lineWidth=7,i.strokeStyle="rgba(6, 10, 18, 0.75)",i.beginPath(),i.arc(w,E,24,0,Math.PI*2),i.stroke(),i.strokeStyle=us,i.beginPath(),i.arc(w,E,24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.02,t.dial.charge)),i.stroke(),_f(i,t.dial.words,w,E+44,l)}i.restore()}const HR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00012 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,GR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,_o=class _o{constructor(e){this.count=0,this.geometry=new Gt,this.uniforms={uScale:{value:600}},this.capacity=e,this.data=new Float32Array(e*_o.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new nn(this.positions,3).setUsage(Uh)),this.geometry.setAttribute("aColor",new nn(this.colors,4).setUsage(Uh)),this.geometry.setAttribute("aSize",new nn(this.sizes,1).setUsage(Uh)),this.material=new tn({vertexShader:HR,fragmentShader:GR,uniforms:this.uniforms,blending:Rn,depthWrite:!1,transparent:!0}),this.points=new k_(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*_o.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,c,l,u,d=0){for(let h=0;h<r;h+=1){const p=Math.random()*Math.PI*2,g=Math.random()*2-1,x=Math.sqrt(1-g*g),m=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*x*m,vy:g*m*.6+s*.2,vz:Math.sin(p)*x*m,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:c,g:l,b:u,lift:d,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=_o.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const d=this.count*s;if(d!==a)for(let h=0;h<s;h+=1)r[a+h]=r[d+h];continue}const c=Math.max(0,1-r[a+13]*e);r[a+3]*=c,r[a+4]=r[a+4]*c+r[a+12]*e,r[a+5]*=c,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const l=r[a+6]/r[a+7],u=Math.min(1,l*2.5)*Math.min(1,(1-l)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=u,this.sizes[o]=r[a+8]*(.6+.4*l),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};_o.STRIDE=14;let yp=_o;const xp=8.6,_p=15.5,VR=31,x1=48,Uv=23,WR=9.2,Fv=19,XR=.24,_1=1.1,qR=40,YR=.35,Ov=.5,$R=1.35;class KR{constructor(e){this.city=e,this.body={position:new z,velocity:new z,radius:.45,height:1.9,grounded:!0},this.motion="ground",this.facing=Math.PI,this.bank=0,this.dive=0,this.rolling=0,this.rollWait=0,this.aim=null,this.hooked=null,this.heading=0,this.speed=0,this.airTime=0,this.jumpAsked=0,this.grappleWait=0,this.reelTime=0,this.reelTo=new z,this.toward=new z,this.rollX=0,this.rollZ=0,this.mantleWait=0}reset(e,t,i){this.body.position.set(e,t,i),this.body.velocity.set(0,0,0),this.body.grounded=!0,this.motion="ground",this.facing=Math.PI,this.bank=0,this.dive=0,this.rolling=0,this.rollWait=0,this.aim=null,this.hooked=null,this.airTime=0,this.jumpAsked=0,this.grappleWait=0,this.mantleWait=0}seek(e,t){const i=this.body.position,r=e.position;e.getWorldDirection(this.toward);const s=this.toward,o=[];for(const a of this.city.ledges){const c=a.x-i.x,l=a.y-i.y,u=a.z-i.z,d=Math.hypot(c,l,u);if(d>x1||d<4||l<-14||a.y<this.city.uniforms.gas.value+.5||c*a.nx+u*a.nz>-.2)continue;const h=a.x-r.x,p=a.y-r.y,g=a.z-r.z,x=Math.acos(ft((h*s.x+p*s.y+g*s.z)/(Math.hypot(h,p,g)||1),-1,1));if(x>t||t>Ov&&l<1.5)continue;const m=x*60+d*.18-ft(l,-6,14)*.35;(o.length<6||m<o[o.length-1].score)&&(o.push({ledge:a,score:m}),o.sort((f,v)=>f.score-v.score),o.length>6&&o.pop())}this.aim=null;for(const{ledge:a}of o)if(this.city.solids.clear(i.x,i.y+1.5,i.z,a.x+a.nx*.75,a.y+.25,a.z+a.nz*.75)>=1){this.aim=a;return}}update(e,t,i,r,s,o,a){const{body:c}=this,l=c.velocity,u=c.position,d=-Math.sin(i)*t.move.y+Math.cos(i)*t.move.x,h=-Math.cos(i)*t.move.y-Math.sin(i)*t.move.x,p=Math.hypot(d,h);if(this.jumpAsked=t.pressed("jump")?.14:Math.max(0,this.jumpAsked-e),this.grappleWait=Math.max(0,this.grappleWait-e),this.rollWait=Math.max(0,this.rollWait-e),this.mantleWait=Math.max(0,this.mantleWait-e),this.motion!=="reel"&&(this.seek(s,Ov),!this.aim&&!c.grounded&&this.seek(s,$R),t.pressed("secondary")&&this.grappleWait<=0&&(this.aim?this.fire(this.aim,a):(this.grappleWait=.2,a.missed()))),this.motion==="reel"){this.reel(e,t,a);return}if(t.pressed("dash")&&this.rollWait<=0&&(this.rollWait=_1,this.rolling=XR,this.rollX=p>.2?d/p:Math.sin(this.facing),this.rollZ=p>.2?h/p:Math.cos(this.facing),this.motion==="glide"&&(this.motion="air"),a.rolled()),this.rolling>0)this.rolling-=e,l.x=this.rollX*Fv,l.z=this.rollZ*Fv,c.grounded||(l.y=Math.max(l.y,-1)),this.rolling<=0&&(l.x*=.5,l.z*=.5);else if(this.motion==="glide")this.glide(e,t,i,r),t.held("jump")||(this.motion="air");else{const m=xp*o,f=1-Math.exp(-e*(c.grounded?11:3.2)),v=Math.hypot(l.x,l.z),M=c.grounded?m:Math.max(m,Math.min(v,24));(c.grounded||p>.1)&&(l.x+=(d*M-l.x)*f,l.z+=(h*M-l.z)*f),p>.15&&(this.facing+=fr(this.facing,Math.atan2(d,h))*(1-Math.exp(-e*13)))}this.jumpAsked>0&&(c.grounded||this.airTime<.13&&l.y<=0)?(this.jumpAsked=0,this.airTime=1,l.y=WR,c.grounded=!1,a.jumped()):!c.grounded&&this.motion!=="glide"&&this.rolling<=0&&t.held("jump")&&l.y<1.5&&this.airTime>.1&&(this.motion="glide",this.speed=Math.max(9,Math.hypot(l.x,l.z)),this.heading=Math.hypot(l.x,l.z)>2?Math.atan2(l.x,l.z):this.facing,a.opened()),this.motion!=="glide"&&this.rolling<=0&&(l.y=Math.max(-46,l.y-Uv*e)),this.bounds(e);const g=!c.grounded,x=this.city.solids.move(c,e);c.grounded?(g&&this.airTime>.12&&a.landed(x.landed),this.motion="ground",this.airTime=0,this.dive=0):(this.airTime+=e,this.motion==="ground"&&(this.motion="air"),x.wall&&(this.motion==="glide"&&(this.speed=Math.min(this.speed,Math.max(5,Math.hypot(l.x,l.z))),this.speed<6&&(this.motion="air")),(d*-x.wall.nx+h*-x.wall.nz>.25||this.motion==="glide")&&this.mantleWait<=0&&x.wall.rise>.2&&x.wall.rise<2.6&&l.y<6&&(this.mantleWait=.45,this.motion="air",l.y=Math.sqrt(2*Uv*(x.wall.rise+.45)),l.x=-x.wall.nx*3.5,l.z=-x.wall.nz*3.5,this.facing=Math.atan2(-x.wall.nx,-x.wall.nz)))),this.motion!=="glide"&&(this.bank*=Math.max(0,1-e*6)),u.y=Math.max(0,u.y)}glide(e,t,i,r){const s=this.body.velocity,o=t.move.x,a=Math.atan2(-Math.sin(i),-Math.cos(i))-o*.95,c=fr(this.heading,a),l=ft(c*2.6,-1.9,1.9);this.heading+=l*e,this.bank+=(ft(l/1.4,-1,1)-this.bank)*(1-Math.exp(-e*6));const u=ft((r-.34)/.6,0,1),d=ft((-.02-r)/.4,0,1);this.dive+=(u-this.dive)*(1-Math.exp(-e*5));const h=t.move.y<-.3?.62:1,p=(_p+(VR-_p)*u-d*5.5)*h;this.speed+=(p-this.speed)*(1-Math.exp(-e*(p>this.speed?1.5:.62)));const g=ft((this.speed-12.5)/12,0,1),x=-2.5-u*14+d*g*15-(h<1?1.4:0);s.y+=(x-s.y)*(1-Math.exp(-e*(s.y<x?5:3.2))),s.x=Math.sin(this.heading)*this.speed,s.z=Math.cos(this.heading)*this.speed,this.facing+=fr(this.facing,this.heading)*(1-Math.exp(-e*10))}fire(e,t){this.hooked=e,this.motion="reel",this.reelTime=0,this.rolling=0,this.body.grounded=!1,this.reelTo.set(e.x+e.nx*.75,e.y+.5,e.z+e.nz*.75),t.fired(e)}reel(e,t,i){const r=this.body.position,s=this.body.velocity,o=this.hooked;if(!o){this.motion="air";return}this.reelTime+=e,this.toward.copy(this.reelTo).sub(r);const a=this.toward.length();this.toward.multiplyScalar(1/Math.max(.001,a));const c=ft((this.reelTime-.09)/.28,0,1),l=6+(qR-6)*c*c;if(this.facing+=fr(this.facing,Math.atan2(-o.nx,-o.nz))*(1-Math.exp(-e*12)),t.pressed("dash")){s.copy(this.toward).multiplyScalar(l*.6),this.release();return}if(a>l*e+.05&&this.reelTime<3.2){s.copy(this.toward).multiplyScalar(l),r.addScaledVector(s,e);return}r.copy(this.reelTo);const u=t.held("jump");s.set(-o.nx*(u?13:5),u?17:5.2,-o.nz*(u?13:5)),this.release(),this.airTime=.2,i.caught(u)}bounce(e){this.hooked=null,this.motion="air",this.airTime=.2,this.body.grounded=!1,this.body.velocity.multiplyScalar(.55),this.body.velocity.y=e}release(){this.hooked=null,this.motion="air",this.airTime=.2,this.grappleWait=YR}bounds(e){const t=this.body.position,i=this.body.velocity,r=60*e;t.x>Ec&&(i.x-=r),t.x<-Ec&&(i.x+=r),t.z>34&&(i.z-=r),t.z<qi(10)-40&&(i.z+=r),t.x=ft(t.x,-Ec-9,Ec+9),t.z=ft(t.z,qi(10)-50,44)}}const ps=14;function ZR(n,e){const t={uAge:{value:1}},i=new et(new qt(1,36,22),new tn({uniforms:t,transparent:!0,depthWrite:!1,side:cn,blending:Rn,vertexShader:`varying vec3 vNormalAt; varying vec3 vEye; varying vec3 vAt;
      void main() {
        vec4 m = modelViewMatrix * vec4(position, 1.0);
        vNormalAt = normalMatrix * normal; vEye = -m.xyz; vAt = position;
        gl_Position = projectionMatrix * m;
      }`,fragmentShader:`varying vec3 vNormalAt; varying vec3 vEye; varying vec3 vAt; uniform float uAge;
      void main() {
        float side = 1.0 - abs(dot(normalize(vNormalAt), normalize(vEye)));
        float arcs = 0.55 + 0.45 * sin(atan(vAt.z, vAt.x) * 11.0 + vAt.y * 17.0 + uAge * 24.0);
        float light = pow(side, 2.6) * arcs * (1.0 - uAge) * 1.5;
        gl_FragColor = vec4(vec3(0.3, 0.72, 1.35) * light, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));i.visible=!1,i.frustumCulled=!1,i.renderOrder=7,e.add(i);const r=new n1(16777215,0,26,1.5);e.add(r);let s=1;return{fire(o){s=0,i.position.copy(o),i.visible=!0},flash(o,a,c){const l=c*(n.reducedMotion?.25:1);l<r.intensity||(r.position.copy(o),r.color.setHex(a),r.intensity=l)},update(o){if(r.intensity=r.intensity<.5?0:r.intensity*Math.max(0,1-o*7),s>=1){i.visible=!1;return}s=Math.min(1,s+o*2.1),t.uAge.value=s,i.scale.setScalar(.5+ps*(1-(1-s)*(1-s)))},clear(){s=1,i.visible=!1,r.intensity=0}}}const zv=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }`,kv=725794,JR=new z(-.6,.62,.5).normalize();function QR(n,e,t,i){e.fog=new Lm(kv,.0052),e.background=new $e(kv);const r={uTime:{value:0},uPower:{value:0},uFlash:{value:0},uMoon:{value:new z(-.5,.42,-.76).normalize()}},s=new et(new qt(840,32,20),new tn({uniforms:r,side:An,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; uniform float uTime; uniform float uPower; uniform float uFlash; uniform vec3 uMoon; ${zv}
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 low = vec3(0.014, 0.026, 0.052) + vec3(0.11, 0.055, 0.02) * uPower;
        vec3 color = mix(low, vec3(0.006, 0.011, 0.028), smoothstep(0.0, 0.55, h));
        vec2 at = d.xz / (h + 0.22) * 1.5 + uTime * 0.006;
        float cloud = smoothstep(0.42, 0.85, fbm(at * 1.7));
        float near = max(0.0, dot(d, uMoon));
        float moon = smoothstep(0.99905, 0.9993, near);
        color += vec3(0.75, 0.82, 0.95) * moon * (1.0 - cloud * 0.75) * (0.85 + 0.3 * noise(d.xy * 90.0)) * 1.8;
        color += vec3(0.16, 0.2, 0.3) * (pow(near, 60.0) * 0.8 + pow(near, 9.0) * 0.22) * (0.35 + cloud);
        color += cloud * (vec3(0.02, 0.028, 0.046) + vec3(0.07, 0.04, 0.018) * uPower) * smoothstep(-0.02, 0.25, d.y);
        color += vec3(0.4, 0.46, 0.62) * uFlash * (0.25 + cloud);
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));s.frustumCulled=!1,s.renderOrder=1,e.add(s);const o=new dp(11125503,2.7);o.castShadow=!0;const a=n.quality==="high"?2048:1024;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-52,o.shadow.camera.right=52,o.shadow.camera.top=52,o.shadow.camera.bottom=-52,o.shadow.camera.near=10,o.shadow.camera.far=260,o.shadow.bias=-6e-4,o.shadow.normalBias=.06,e.add(o,o.target);const c=new e1(7046320,1844760,1.25);e.add(c);const l={uTime:t.time,uCentre:{value:new be}},u=(n.quality==="high"?[0,1,2]:[0,2]).map(X=>{const O=new et(new _r(700,700).rotateX(-Math.PI/2),new tn({uniforms:{...l,uThin:{value:X*.16}},transparent:!0,depthWrite:!1,side:cn,vertexShader:"varying vec2 vAt; varying float vFar; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xz; vec4 m = viewMatrix * w; vFar = length(m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform float uThin; ${zv}
        void main() {
          float a = fbm(vAt * 0.035 + vec2(uTime * 0.05, -uTime * 0.035) + uThin * 9.0);
          float b = fbm(vAt * 0.09 - vec2(uTime * 0.07, uTime * 0.05) + a * 2.0);
          float puff = smoothstep(0.24 + uThin, 0.82, a * 0.6 + b * 0.55);
          vec3 color = mix(vec3(0.04, 0.13, 0.03), vec3(0.24, 0.5, 0.12), puff);
          float fade = exp(-vFar * vFar * 0.000022);
          gl_FragColor = vec4(mix(vec3(0.005, 0.012, 0.024), color, fade), (0.25 + puff * 0.65 - uThin * 0.9) * smoothstep(0.3, 5.0, vFar));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));return O.frustumCulled=!1,O.renderOrder=2+X,e.add(O),O}),d=n.quality==="low"?500:1500,h=new Float32Array(d*6),p=new Float32Array(d*2);for(let X=0;X<d;X+=1){const O=Math.random()*50,q=Math.random()*40,W=Math.random()*50;h.set([O,q,W,O,q,W],X*6),p[X*2+1]=1}const g=new Gt;g.setAttribute("position",new nn(h,3)),g.setAttribute("aEnd",new nn(p,1));const x={uTime:t.time,uEye:{value:new z}},m=new O_(g,new tn({uniforms:x,transparent:!0,depthWrite:!1,blending:Rn,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uEye; varying float vFade;
      void main() {
        vec3 fall = vec3(-3.0, -26.0, 1.5);
        vec3 box = vec3(50.0, 40.0, 50.0);
        vec3 p = mod(position + fall * uTime - uEye, box) - box * 0.5 + uEye;
        p -= fall * aEnd * 0.026;
        vec4 m = viewMatrix * vec4(p, 1.0);
        vFade = smoothstep(26.0, 4.0, -m.z) * smoothstep(0.6, 2.5, -m.z);
        gl_Position = projectionMatrix * m;
      }`,fragmentShader:"varying float vFade; void main() { gl_FragColor = vec4(vec3(0.32, 0.4, 0.55) * vFade * 0.3, 1.0); }"}));m.frustumCulled=!1,m.renderOrder=6,e.add(m);const f=new z(i.x+34,172,i.z-150),v=f.distanceTo(i),M=Vm(16772795,0,1.1),_=new et(new _i(30,1.3,v,32,1,!0).translate(0,v/2,0),M.material),w=_.geometry.attributes.uv;for(let X=0;X<w.count;X+=1)w.setY(X,1-w.getY(X));_.position.copy(i),_.quaternion.setFromUnitVectors(new z(0,1,0),f.clone().sub(i).normalize()),_.renderOrder=4,_.frustumCulled=!1,e.add(_);const E=new Ps({map:dR(n),color:16773316,transparent:!0,opacity:0,blending:Rn,depthWrite:!1,side:cn,fog:!1}),y=new et(new _r(74,74),E);y.position.copy(f),y.renderOrder=4,e.add(y);const S=new Qr({map:Os(n),color:16771504,transparent:!0,opacity:0,blending:Rn,depthWrite:!1,fog:!1}),R=new Cs(S);R.position.copy(i),R.scale.setScalar(12),e.add(R);let A=0,N=14;const G={moon:o,signal:0,flash:0,update(X,O,q,W,D){r.uTime.value=O,r.uPower.value+=(D-r.uPower.value)*Math.min(1,X*.6),N-=X,N<=0&&(N=16+Math.random()*22,n.reducedMotion||(G.flash=1)),G.flash=Math.max(0,G.flash-X*2.2);const k=G.flash*(.6+.4*Math.sin(O*50));r.uFlash.value=k,c.intensity=1.25+k*1.6+D*.25,s.position.copy(q.position),o.target.position.set(Math.round(W.x/2)*2,Math.round(W.y/2)*2,Math.round(W.z/2)*2),o.position.copy(o.target.position).addScaledVector(JR,130),u.forEach((L,P)=>{L.position.set(W.x,t.gas.value+(P-1)*1.3,W.z)}),x.uEye.value.copy(q.position),A+=(G.signal-A)*Math.min(1,X*1.6),M.strength.value=A*.3,E.opacity=A*.75,S.opacity=A*.8,_.visible=A>.01,y.visible=_.visible,R.visible=_.visible,y.quaternion.copy(q.quaternion)}};return G}function jR(n){const e=new Im,t=new qt(20,24,12),i=new Float32Array(t.attributes.position.count*3);for(let a=0;a<t.attributes.position.count;a+=1){const c=Math.min(1,Math.max(0,t.attributes.position.getY(a)/40+.5));i[a*3]=.02+c*.09,i[a*3+1]=.032+c*.13,i[a*3+2]=.04+c*.25}t.setAttribute("color",new nn(i,3)),e.add(new et(t,new Ps({side:An,vertexColors:!0})));const r=(a,c,l,u,d,h,p)=>{const g=new Ps;g.color.setRGB(d,h,p);const x=new et(new qt(u,12,8),g);x.position.set(a,c,l),e.add(x)};r(-9,10,-13,3,4,5.5,9),r(8,2,13,3,2.4,1.5,.7),r(0,-14,4,5,.1,.5,.05);const s=new fl(n.renderer),o=s.fromScene(e,.05).texture;return s.dispose(),o}const Bv=32,Hv=.25,Mf=23,Sf=27,eC=[{a:[0,1],b:[1,2],district:0,extra:!0},{a:[2,3],b:[0,3],district:1,extra:!1},{a:[0,5],b:[-2,4],district:1,extra:!1},{a:[-2,6],b:[0,6],district:2,extra:!1},{a:[0,7],b:[2,7],district:2,extra:!1},{a:[-1,8],b:[1,8],district:2,extra:!1},{a:[1,5],b:[1,3],district:1,extra:!0},{a:[-1,9],b:[1,9],district:3,extra:!0}];class tC{constructor(e,t,i,r){this.city=i,this.particles=r,this.list=[],this.toPrey=new z,this.look=new z,this.spot=new z;const s=mi(e,"metal"),o=mi(e,"cloth"),a=new St({map:o,bumpMap:o,bumpScale:1.2,vertexColors:!0,roughness:.7,side:cn,envMapIntensity:2.5}),c=new St({map:s,bumpMap:s,bumpScale:1.2,vertexColors:!0,roughness:.4,metalness:.7,envMapIntensity:3}),l=bn(p1(1.75,.62,vp,Ro)),u=new _i(1,1,1,12),d=new qt(1,14,10),h=new Mi(1,1,1),p=bn([{geometry:u,color:3883080,at:[0,.55,0],scale:[.06,.9,.06]},{geometry:d,color:Ea,at:[0,-.05,0],scale:[.46,.5,.46]},{geometry:u,color:3883080,at:[0,-.05,0],scale:[.5,.12,.5]},{geometry:h,color:vp,at:[0,.1,-.75],scale:[.05,.5,.6]},{geometry:h,color:3883080,at:[.55,-.1,0],scale:[.5,.06,.1]},{geometry:h,color:3883080,at:[-.55,-.1,0],scale:[.5,.06,.1]},{geometry:d,color:Ro,at:[.85,-.1,0],scale:[.14,.14,.14]},{geometry:d,color:Ro,at:[-.85,-.1,0],scale:[.14,.14,.14]}]),g=new Fs(Math.tan(Hv)*Sf,Sf,24,1,!0).translate(0,-Sf/2,0).rotateX(-Math.PI/2),x=new Qr({map:Os(e),color:16773324,transparent:!0,opacity:.7,blending:Rn,depthWrite:!1});for(const m of eC){const f=A=>new z(A[0]*Jt,24+A[1]*4.4+17,qi(A[1])),v=new si,M=new et(l,a);M.position.y=1.2;const _=new et(p,c);M.castShadow=!0,_.castShadow=!0;const w=new St({color:1314826,emissive:16772804,emissiveIntensity:4,roughness:.2}),E=new et(new qt(.2,12,8),w);E.position.set(0,-.35,.28);const y=new Cs(x);y.scale.setScalar(2.6),E.add(y);const S=Vm(16770736,.2,1.5),R=new et(g,S.material);R.renderOrder=3,R.frustumCulled=!1,v.add(M,_,E),t.add(v,R),this.list.push({district:m.district,extra:m.extra,from:f(m.a),to:f(m.b),at:new z,velocity:new z,aim:new z(0,-1,0),mind:"sweep",timer:0,lost:0,notice:0,phase:this.list.length*1.9,closest:99,group:v,top:M,shaft:R,light:S,lens:w})}this.reset(!1)}reset(e){for(const t of this.list)t.mind=t.extra&&!e?"gone":"sweep",t.at.copy(t.from).lerp(t.to,.5),t.velocity.set(0,0,0),t.aim.set(0,-1,0),t.timer=0,t.lost=0,t.notice=0,t.group.rotation.set(0,0,0),t.group.visible=t.mind!=="gone",t.shaft.visible=t.group.visible}flying(e){return e.mind!=="falling"&&e.mind!=="gone"}hunting(e){return e.mind==="lock"||e.mind==="swoop"}within(e,t){let i=null,r=t;for(const s of this.list){if(!this.flying(s))continue;const o=s.at.distanceTo(e);o<r&&(r=o,i=s)}return i}down(e,t,i=!1){this.flying(e)&&(e.mind="falling",e.timer=0,e.velocity.multiplyScalar(.3),this.particles.burst(e.at.x,e.at.y,e.at.z,34,8,.7,.2,2.6,1.3,.5,-8),t.downed(e,i))}update(e,t,i,r,s){for(const o of this.list){if(o.mind==="gone")continue;const a=this.spot.copy(i.position);a.y+=1.1,this.toPrey.copy(a).sub(o.at);const c=this.toPrey.length(),l=c<170;if(o.group.visible=l,o.shaft.visible=l&&o.mind!=="falling",!l)continue;this.toPrey.multiplyScalar(1/Math.max(.01,c));const u=Math.acos(ft(this.toPrey.dot(o.aim),-1,1)),d=o.mind==="sweep"?Bv:Bv*1.3,h=c<d&&(o.mind!=="sweep"||u<Hv)&&this.city.solids.clear(o.at.x,o.at.y-.4,o.at.z,a.x,a.y,a.z)>.98;let p=3;if(o.mind==="sweep"){const m=.5+.5*Math.sin(t*.16+o.phase);this.look.copy(o.from).lerp(o.to,m),this.look.y+=Math.sin(t*.9+o.phase)*.9,o.velocity.copy(this.look.sub(o.at)).multiplyScalar(.8),o.velocity.length()>9&&o.velocity.setLength(9);const f=t*.62+o.phase*2;this.look.set(Math.cos(f)*.85,-1,Math.sin(f)*.85).normalize(),o.notice=ft(o.notice+(h?e*1.6*r:-e*.4),0,1),o.notice>.3&&h&&this.look.copy(this.toPrey),o.notice>=1&&(o.mind="lock",o.timer=1.7/r,o.lost=0,s.spotted(o))}else if(o.mind==="lock")this.look.copy(this.toPrey),p=7,o.timer-=e,o.lost=h?0:o.lost+e,o.velocity.x+=(this.toPrey.x*(c-13)*1.2-o.velocity.x)*Math.min(1,e*2),o.velocity.z+=(this.toPrey.z*(c-13)*1.2-o.velocity.z)*Math.min(1,e*2),o.velocity.y+=(ft(a.y+7-o.at.y,-8,8)-o.velocity.y)*Math.min(1,e*2),o.velocity.length()>13&&o.velocity.setLength(13),o.lost>2.4?(o.mind="climb",o.timer=1.2,o.notice=0):o.timer<=0&&h&&(o.mind="swoop",o.timer=1.35,o.closest=99,o.velocity.copy(this.toPrey).multiplyScalar(Mf),s.diving(o));else if(o.mind==="swoop"){this.look.copy(o.velocity).normalize(),p=12,o.timer-=e,c>5&&(this.toPrey.multiplyScalar(Mf),o.velocity.lerp(this.toPrey,Math.min(1,e*2.2*r)),o.velocity.setLength(Mf)),o.closest=Math.min(o.closest,c);const m=o.at.x+o.velocity.x*e,f=o.at.y+o.velocity.y*e,v=o.at.z+o.velocity.z*e;if(c<1.65)s.struck(o),o.mind="climb",o.timer=2.6,o.closest=99,o.velocity.set(-o.velocity.x*.3,9,-o.velocity.z*.3);else if(this.city.solids.clear(o.at.x,o.at.y,o.at.z,m,f,v,.5)<1){o.closest<6&&s.dodged(o),this.down(o,s,!0);continue}else(o.timer<=0||c>7&&o.closest<5)&&(o.closest<4.2&&s.dodged(o),o.mind="climb",o.timer=2.2);this.particles.emit({x:o.at.x,y:o.at.y+.6,z:o.at.z,vx:0,vy:.4,vz:0,life:.5,size:.5,r:.7,g:.16,b:.08})}else if(o.mind==="climb")this.look.set(this.toPrey.x,-.6,this.toPrey.z).normalize(),o.timer-=e,o.velocity.x*=Math.max(0,1-e*1.5),o.velocity.z*=Math.max(0,1-e*1.5),o.velocity.y+=(ft(o.from.y-o.at.y,-6,9)-o.velocity.y)*Math.min(1,e*3),o.timer<=0&&(o.notice=.35,o.mind="sweep");else{o.timer+=e,o.velocity.y-=20*e,o.group.rotation.z+=e*5,o.group.rotation.x+=e*3,Math.random()<e*40&&this.particles.emit({x:o.at.x,y:o.at.y,z:o.at.z,vx:0,vy:1,vz:0,life:.9,size:.8,r:.5,g:.2,b:.08});const m=this.city.solids.floor(o.at.x,o.at.z,o.at.y+.4);if(o.at.y+o.velocity.y*e<=m+.4||o.timer>5){this.particles.burst(o.at.x,m+.6,o.at.z,40,9,.8,.26,2.4,1.1,.35,-10),o.mind="gone",o.group.visible=!1;continue}}o.at.addScaledVector(o.velocity,e),o.aim.lerp(this.look,Math.min(1,e*p)).normalize(),o.group.position.copy(o.at);const g=this.hunting(o);if(o.mind!=="falling"){o.group.rotation.set(ft(o.velocity.z*.03,-.6,.6),Math.atan2(o.aim.x,o.aim.z),ft(-o.velocity.x*.03,-.6,.6)),o.shaft.position.copy(o.at),o.shaft.position.y-=.35,o.shaft.lookAt(this.look.copy(o.shaft.position).add(o.aim));const m=o.mind==="lock"?.6+.4*Math.sign(Math.sin(t*(o.timer<.7?34:15))):1;o.light.color.value.setHex(g?16738376:o.notice>.05?16757854:16770736);const f=o.aim.dot(this.spot.copy(i.position).setY(i.position.y+1.5).sub(o.at).normalize());o.light.strength.value=(g?.3*m:.2)*(f>.9?.32:1),o.lens.emissive.setHex(g?16734776:16772804)}o.top.rotation.y+=e*(g?26:11);const x=o.mind==="swoop"?.55:1;o.top.scale.x+=(x-o.top.scale.x)*Math.min(1,e*9),o.top.scale.z=o.top.scale.x,o.top.scale.y=1+(1-o.top.scale.x)*1.6}}}const nC=4,iC=4.2,rC=1.1,sC=2.4,oC=2.9,aC=36,pa=3,lC=2.6,wf=4,cC=[.2,.22,.24,.5],Gv=18,uC=.075,hC=.16,fC=.4,dC=.08,Vv=1,Ef=1.5,Tf=1,Wv=1,pC=1,mC=[17,23,28],gC=[["bruiser","bruiser"],["bruiser","doorman","gunman"],["bruiser","doorman","gunman","bruiser"]],Xv=[[],["bruiser","bruiser"],["doorman","gunman","bruiser"]],vC=.034,yC=19,xC=2.2,_C=11,MC=6,SC=2.6,wC=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function EC(n){const e=new Im,t=new qn(62,16/9,.1,900);n.renderer.toneMappingExposure=1.25,e.environment=jR(n),e.environmentIntensity=.32;const i=yR(n,e),r=DR(n,e,i),s=QR(n,e,i.uniforms,r.lamp),o=new yp(n.quality==="low"?700:1800);e.add(o.points);const a=new IR(n,e,i,o),c=new xR(n,e,i,o),l=new _R(n,e,i.solids,o),u=new tC(n,e,i,o),d=new ER(n,e,i,o),h=ZR(n,e),p=new FR,g=NR(n,e),x=iR(n),m=new KR(i),f=i.start,v=new z,M=new z,_=new z,w=new z,E=new z,y=new z,S=new be;let R=0,A=.12,N=6,G=0,X=0,O=0,q=1,W=1,D=1,k=0,L=0,P=1,$=0,K=0,xe=0,j=0,me=0,Ee=pa,Ae=0,ve=0,Be=0,at=0,ne=0,Te=0,ye=0,J=!1,ie=!1,oe=!1,re=!1,ue=!1,ze=0,Fe=!1,Ge=!1,Ce=0;const Ke=new Set;let B=-1,Qe=0,Ze=!1,ut=!1,Pe=0,ht=0,Oe=null;const je=new z,F=new Map;let T=0,Q=!1,ge=null;const he=new z;let Ie="keyboard";const Re=b=>{n.reducedMotion||(G=Math.max(G,b))},le=b=>ft(1.15-b.distanceTo(m.body.position)/55,0,1),ce=b=>{const I=b.x-t.position.x,U=b.z-t.position.z;return(I*Math.cos(R)-U*Math.sin(R))/(Math.hypot(I,U)||1)},we=(b,I)=>x.play(b,le(I),ce(I)),H=(b,I,U)=>Ie==="touch"?I:Ie==="gamepad"?U:b,ae=b=>J||$>0||m.rolling>0?!1:(P=Math.max(0,P-b*W),$=.9,K=1,x.play("hurt"),Re(.35),p.chain>1&&(x.play("break"),p.broken()),h.flash(_.copy(m.body.position).setY(m.body.position.y+1.6),16730672,90),!0),se=b=>{Oe={words:b,age:0}},Ne=(b,I,U)=>{p.earn(I),k+=Math.round(U*p.chain*q),se(b),x.play("skim",.9)},Me=(b,I,U=6)=>Ke.has(b)||Ce>0?!1:(Ke.add(b),n.hud.say(I,U),Ce=U+.6,!0),V=(b,I)=>{n.hud.say(b,I),Ce=Math.max(Ce,I)},ee={hurt(b,I,U){if(!ae(b))return!1;je.set(I,m.body.position.y+1,U);const te=m.body.position,fe=Math.hypot(te.x-I,te.z-U)||1;return m.motion==="ground"&&(m.body.velocity.x+=(te.x-I)/fe*7,m.body.velocity.z+=(te.z-U)/fe*7),o.burst(te.x,te.y+1.2,te.z,10,4,.3,.2,2,.6,.4),!0},sound:we,downed(b,I){ne+=1,h.flash(_.copy(b.body.position).setY(b.body.position.y+1.8),16767392,110),n.reducedMotion||(ht=.09),I?(Te+=1,Ne("Unseen",.2,150)):(p.trickle(.06),k+=Math.round(100*p.chain*q))},blocked(b){const I=m.body.position,U=b.body.position;if(h.flash(_.set(U.x,U.y+1.6,U.z),16773312,60),Math.hypot(U.x-I.x,U.z-I.z)<4){const te=Math.hypot(U.x-I.x,U.z-I.z)||1;m.body.velocity.x=-((U.x-I.x)/te)*7,m.body.velocity.z=-((U.z-I.z)/te)*7}Re(.15),Me("door",`The door stops blows from the front. Let the doorman charge past, drop on him, or pulse him with ${H("E","Power","X")}.`,7)},wrecked(){if(B<0)return;Qe=Math.max(0,Qe-vC),Re(.12),se("Generator hit");const b=r.generators[B];h.flash(_.set(b.roof.x,b.roof.y+3,b.roof.z),16742970,80),Me("wreck","They are breaking the generator. Knock them off it.",5)}},de=(b,I)=>{if(c.pop(b),we("pop",b.at),ye+=1,I){const U=m.body.position;ae(hC)&&(je.copy(b.at),xe=2.2,x.play("laugh",.8)),m.motion!=="ground"&&m.body.velocity.multiplyScalar(.72),y.copy(U).sub(b.at).normalize(),m.body.velocity.addScaledVector(y,3)}else k+=Math.round(25*p.chain*q);h.flash(b.at,9240426,60),a.gas(b.at,5,ee)},Z={spotted(b){we("whirr",b.at),a.rouse(m.body.position,24),Me("whirl","A whirligig has you in its light and is waking the crews. Break its view, or knock it down.",6)},diving(b){we("swoop",b.at),Me("swoop",`It is coming down at you. ${H("Shift","Roll","B")} rolls out of the way.`,5)},struck(b){ae(.15)&&(je.copy(b.at),m.bounce(2),m.body.velocity.addScaledVector(b.velocity,.25))},dodged(){J||Ne("Dodged",.15,80)},downed(b,I){we("crash",b.at),h.flash(b.at,16754784,160),I||(k+=Math.round(150*p.chain*q)),p.trickle(.12)}},Se={arrived(){V("The Calliope. Its boilers are shuttered while it plays. Keep moving, and burst the humbugs before they reach you.",6)},vents(b){if(!b){we("clang",d.at);return}x.play("steam",Math.max(.5,le(d.at)),ce(d.at)),Me("vent",`It is letting off steam. ${H("Left mouse or F","Strike","Right trigger")} at the open boilers, or fly into one.`,5.5)},dropped(b){we("chute",b)},burst(b,I){we("pop",b),h.flash(b,16747088,60),I&&ae(.13)?(je.copy(b),xe=1.4):I||(k+=Math.round(20*p.chain*q))},broke(b,I){x.play("boiler"),Re(.35),n.reducedMotion||(ht=.14),h.flash(I,16752720,320),Ne("Boiler broken",.3,400),b>0&&V(b===1?"One boiler left, and it is angrier.":"Two boilers left.",4)},fell(){x.play("topple"),s.flash=n.reducedMotion?0:1,Re(.5),Be=Gv,P=Math.min(1,P+.25),V("The Calliope is going down, and the gas with it. The Bat-Signal is yours: get to the lamp.",7)}},Xe=()=>{const b=m.body.position;if(!p.spend()){x.play("empty"),se(`Charge ${Math.floor(p.charge*100)}% of ${ms*100}%`);return}_.set(b.x,b.y+1.1,b.z),h.fire(_),h.flash(_,8176895,260),x.play("pulse"),Re(.22),j=1;let I=a.daze(b,ps);for(const U of u.list)u.flying(U)&&U.at.distanceTo(b)<ps+4&&(u.down(U,Z),I+=1);for(const U of d.humbugs)U.life>0&&U.at.distanceTo(b)<ps&&(d.burst(U,!1,Se),I+=1);for(const U of c.list)!U.popped&&U.at.distanceTo(b)<ps*.7&&U.at.distanceTo(b)>3&&de(U,!1);for(const U of d.boilers)d.open&&U.health>0&&U.at.distanceTo(b)<ps+4&&d.hit(U,1,Se);se(I>0?`Pulse caught ${I}`:"Pulse"),I>0&&Me("dazed","Dazed crews go down in one blow.",4)},Le={jumped(){x.play("jump")},landed(b){const I=m.body.position;if(x.play("land",ft(b/20,.25,1)),b>9){Re(ft(b/90,.08,.3)),o.burst(I.x,I.y+.15,I.z,14,3.5,.5,.35,.16,.18,.22);const U=a.within(I,2.4);U&&(a.hit(U,2,I.x,I.z,ee),Re(.25),se("Drop"),p.trickle(.1))}},opened(){x.play("cape")},fired(){x.play("grapple")},caught(b){if(x.play("catch"),b){x.play("vault");const I=m.body.position;o.burst(I.x,I.y,I.z,18,5,.45,.3,.25,.32,.45)}},missed(){x.play("empty")},rolled(){x.play("gust")}},lt=()=>{t.getWorldDirection(E),Q=!1,ge=null;let b=.2;const I=m.body.position,U=(te,fe,_e,pe)=>{const Ue=Math.hypot(te.x-I.x,te.y+fe-I.y,te.z-I.z);if(Ue>aC||Ue<1.5)return;y.set(te.x,te.y+fe,te.z).sub(t.position).normalize();const Je=Math.acos(ft(y.dot(E),-1,1))-pe+Ue*.0012;Je>=b||i.solids.clear(I.x,I.y+1.5,I.z,te.x,te.y+fe,te.z)<.99||(b=Je,Q=!0,ge=_e?te:null,he.set(te.x,te.y+fe,te.z))};for(const te of a.list)a.awake(te)&&U(te.body.position,1.2,!1,.05);for(const te of c.list)te.popped||U(te.at,0,!0,0);for(const te of u.list)u.flying(te)&&U(te.at,0,!0,.09);for(const te of d.humbugs)te.life>0&&U(te.at,0,!0,d.open?-.05:.08);if(d.open)for(const te of d.boilers)te.health>0&&U(te.at,0,!0,.12)},bt=()=>{if(me>0)return;const b=m.body.position,I=m.motion==="reel"?null:a.within(b,oC);if(I){j=1,me=.36;const te=I.body.position;m.facing=Math.atan2(te.x-b.x,te.z-b.z);const fe=Math.hypot(te.x-b.x,te.z-b.z)||1;fe>1.2&&(m.body.velocity.x+=(te.x-b.x)/fe*6,m.body.velocity.z+=(te.z-b.z)/fe*6),x.play("swing"),a.hit(I,1,b.x,b.z,ee),Re(.12),h.flash(_.set((te.x+b.x)/2,b.y+1.6,(te.z+b.z)/2),16770744,55);return}if(Ee<=0){x.play("empty"),me=.15;return}Ee-=1,j=1,me=.26,x.play("throw"),_.set(b.x,b.y+1.5,b.z),Q?y.copy(he):(t.getWorldDirection(E),y.copy(t.position).addScaledVector(E,40)),m.motion==="ground"&&(m.facing=Math.atan2(y.x-b.x,y.z-b.z));const U=Q?ge??he.clone():null;l.throw(_,y,U)},Ct=b=>{for(const _e of a.list){if(!a.awake(_e))continue;const pe=_e.body.position;if(Math.hypot(b.x-pe.x,b.z-pe.z)<.75&&b.y>pe.y-.1&&b.y<pe.y+2.2)return a.hit(_e,1,b.x,b.z,ee),!0}const I=c.touching(b.x,b.y,b.z,.2);if(I)return de(I,!1),!0;const U=u.within(b,1.5);if(U)return u.down(U,Z),se("Whirligig down"),!0;const te=d.humbugAt(b,.4);if(te)return d.burst(te,!1,Se),!0;const fe=d.boilerWithin(b,1.7);return fe?(d.hit(fe,1,Se)?(we("thud",b),h.flash(b,16752720,120)):(we("clang",b),Me("shut","Shuttered. Wait for it to let off steam.",4)),!0):!1},At=b=>r.breakers.filter(I=>I.district===b&&!I.thrown).length,hn=b=>{b.thrown=!0,b.charge=1,P=Math.min(1,P+dC),p.trickle(.15),k+=Math.round(150*q),h.flash(_.copy(b.at).setY(b.at.y+2),10275071,120),x.play("switch"),o.burst(b.at.x,b.at.y+1.6,b.at.z-.4,26,6,.6,.16,1.2,1.9,2.6,-9);const I=At(b.district);V(I>0?`Breaker closed. ${I} more in ${io[b.district]}.`:`The breakers are closed. Crank the generator in ${io[b.district]}.`,4)},Ln=b=>{const I=r.generators[b];B=b,Qe=0,Ze=!1,ut=Xv[b].length===0,I.charge=1,x.play("surge"),Re(.25),o.burst(I.roof.x,I.roof.y+2,I.roof.z,50,8,.8,.2,2.4,1.6,.6,-6),h.flash(_.set(I.roof.x,I.roof.y+4,I.roof.z),16760938,200);const U=gC[b].slice();Ge&&U.push("doorman"),a.send(I.roof,U,ee),V("It has caught, but it needs time to warm up. A late crew is dropping in to wreck it: hold the roof.",6)},Si=b=>{const I=r.generators[b];if(B=-1,a.scatter(),h.flash(_.set(I.roof.x,I.roof.y+5,I.roof.z),16765066,420),I.running=!0,I.charge=1,ve+=1,i.power(b),P=Math.min(1,P+fC),Ee=pa,Be=Gv,Fe=!1,k+=Math.round(500*q),x.play("ignite"),Re(.3),o.burst(I.roof.x,I.roof.y+2,I.roof.z,90,11,1.1,.24,2.4,1.6,.6,-6),ve===r.generators.length)i.power(3),s.signal=.07,x.play("signal"),d.begin(Ge),V("All three districts have light. The Calliope is coming down over the GCPD tower with the last of the gas. Get up there.",7);else{const U=r.generators.findIndex(te=>!te.running);V(`${io[b]} has light, and its fans push the gas down. Next: ${io[U]}.`,6)}},In=(b,I)=>{const U=m.body.position,te=m.body.velocity;if(y.set(U.x,U.y+1.55,U.z),J&&!ie&&(y.y=Math.max(y.y,i.uniforms.gas.value+16)),I)v.copy(y);else{const Yt=1-Math.exp(-b*(m.motion==="reel"?11:16));v.x+=(y.x-v.x)*Yt,v.z+=(y.z-v.z)*Yt,v.y+=(y.y-v.y)*(1-Math.exp(-b*(m.motion==="ground"?9:14)))}const fe=te.length(),_e=m.motion==="glide"||m.motion==="reel",pe=_e?7.6:5.4,Ue=A<0?A*.3:A,Je=n.reducedMotion?0:xe*.05,rt=R+Math.sin(X*3.1)*Je,Ve=Math.cos(Ue),it=_e?0:.55,Rt=Math.sin(rt)*Ve*pe+Math.cos(rt)*it,vt=Math.sin(Ue)*pe+.35,ot=Math.cos(rt)*Ve*pe-Math.sin(rt)*it,Ut=i.solids.clear(v.x,v.y,v.z,v.x+Rt,v.y+vt,v.z+ot,.28);N=I||Ut<N?Ut:N+(Ut-N)*(1-Math.exp(-b*5)),t.position.set(v.x+Rt*N,v.y+vt*N,v.z+ot*N),G>.002&&(t.position.x+=(Math.random()-.5)*G,t.position.y+=(Math.random()-.5)*G,G*=Math.max(0,1-b*8)),t.rotation.set(-A+.02,rt,(n.reducedMotion?0:m.bank*.09)+Math.sin(X*2.3)*Je*.8,"YXZ");const We=(t.aspect<.8?74:62)+(n.reducedMotion?0:ft((fe-12)/24,0,1)*15);Math.abs(We-t.fov)>.02&&(t.fov+=(We-t.fov)*(I?1:1-Math.exp(-b*4)),t.updateProjectionMatrix()),t.updateMatrixWorld(!0)},Dt=b=>{const I=m.body.position,U=m.body.velocity,te=Math.hypot(U.x,U.z);K=Math.max(0,K-b*2.4),xe=Math.max(0,xe-b),j=Math.max(0,j-b*4.2);let fe=m.motion;if(J&&!ie?fe="down":re&&(fe="crank"),g.group.position.copy(I),g.group.rotation.y=m.facing,g.update(b,{mode:fe,run:m.motion==="ground"?ft(te/xp,0,1):0,bank:m.bank,dive:m.dive,rising:U.y>0,dash:m.rolling>0,strike:j,hurt:K,time:X}),h.update(b),Oe&&(Oe.age+=b,Oe.age>1.7&&(Oe=null)),m.hooked?g.line(w.set(m.hooked.x,m.hooked.y,m.hooked.z)):g.line(null),g.shade(i.solids.floor(I.x,I.z,I.y+.3)),m.motion!=="ground"&&U.length()>15&&!J)for(let pe=0;pe<2;pe+=1){const Ue=2+Math.random()*3,Je=Math.random()*Math.PI*2;o.emit({x:I.x+Math.cos(Je)*Ue+U.x*.25,y:I.y+1+Math.sin(Je)*Ue+U.y*.25,z:I.z+Math.cos(Je+1)*Ue+U.z*.25,vx:0,vy:0,vz:0,life:.4,size:.07,r:.35,g:.42,b:.6})}for(const pe of r.generators)(pe.running||pe.charge>.05)&&Math.random()<b*(pe.running?5:30)&&o.emit({x:pe.roof.x+1+(Math.random()-.5),y:pe.roof.y+1.8,z:pe.roof.z+(Math.random()-.5)*1.6,vx:(Math.random()-.5)*5,vy:3+Math.random()*3,vz:(Math.random()-.5)*5,life:.7,size:.12,r:2.4,g:1.5,b:.5,lift:-12});if(Math.random()<b*14){const pe=Math.random()*Math.PI*2,Ue=6+Math.random()*26;o.emit({x:I.x+Math.cos(pe)*Ue,y:i.uniforms.gas.value+.5,z:I.z+Math.sin(pe)*Ue,vx:.4,vy:1.1,vz:.2,life:3.4,size:1.6,r:.05,g:.13,b:.03})}i.update(b,X),c.update(X),r.update(b,X,s.signal,I);const _e=s.flash;s.update(b,X,t,I,ve/3),s.flash>_e+.5&&x.play("thunder",.8),n.renderer.getDrawingBufferSize(S),o.update(b,S.y,t.fov)},yn=b=>{const I=m.body.position;let U=0;for(const Ue of a.list)a.hunting(Ue)&&(U=Math.max(U,ft(1.4-Ue.body.position.distanceTo(I)/34,0,1)));for(const Ue of u.list)u.hunting(Ue)&&(U=Math.max(U,ft(1.4-Ue.at.distanceTo(I)/40,0,.8)));const te=J||!d.flying?0:(d.mind==="vent"?.12:1)*ft(1.5-d.at.distanceTo(I)/90,.15,1),fe=J?0:B>=0?.75:d.flying?.7:0;let _e=0;for(const Ue of r.generators)Ue.running&&(_e=Math.max(_e,ft(1-Math.hypot(Ue.roof.x-I.x,Ue.roof.y-I.y,Ue.roof.z-I.z)/24,0,1)));const pe=m.motion==="ground"||J?0:ft(m.body.velocity.length()/34,0,1);x.update(b,{air:pe,danger:J?0:U,power:ve/3,gas:ft(1-(I.y-i.uniforms.gas.value)/14,0,1),hum:_e,organ:te,push:fe})},Wn=()=>[{label:"Time",value:wC(O)},{label:"Districts lit",value:`${ve} of 3`},{label:"Goons downed",value:`${ne}, ${Te} unseen`},{label:"Best chain",value:`x${p.best}`},{label:"Balloons burst",value:String(ye)}],Nn=(b,I,U)=>{J||(J=!0,P=0,x.crank(0),x.play(U),U!=="lose"&&x.play("lose"),m.release(),n.end({won:!1,title:b,reason:I,results:Wn()}))},Qn=b=>{if(Ce=Math.max(0,Ce-b),Ce>0)return;const I=m.body.position;if(O>4&&Me("line",`Aim at a ledge until the gold ring shows, then use the line: ${H("right mouse or G","Grapple","left trigger")}.`)||O>9&&Me("glide",`Jump off a roof and hold ${H("Space","Jump","A")} to glide. Look down to dive, up to climb.`)||m.motion==="reel"&&Ke.has("glide")&&Me("vault",`Hold ${H("Space","Jump","A")} as the line pulls you in and you vault high over the ledge.`)||B>=0)return;const U=a.within(I,16);U&&!a.hunting(U)&&Me("unseen",`Stay out of the torchlight and a goon goes down in one blow: ${H("left mouse or F","Strike","right trigger")}. From afar it throws a batarang.`,6.5)||O>24&&m.motion==="glide"&&Me("skim","Glide close past balloons, or low over the gas, to fill your charge. Do not touch them.",6)||p.charge>=ms&&O>32&&Me("pulse",`Your charge is ready. ${H("E","Power","X")} lets go a pulse that dazes everyone near, and Strike while cranking spends it to jump-start a generator.`,7)},Sl=b=>{const I=m.body.position,U=m.body.velocity.length();for(const[fe,_e]of F)_e-b<=0?F.delete(fe):F.set(fe,_e-b);if(m.motion!=="glide"&&m.motion!=="air"){T=0;return}if(U<_C)return;for(const fe of c.list){if(fe.popped||F.has(fe))continue;const _e=Math.hypot(fe.at.x-I.x,fe.at.y-I.y-1,fe.at.z-I.z)-fe.size;if(!(_e>xC||_e<.65)&&!((fe.at.x-I.x)*m.body.velocity.x+(fe.at.z-I.z)*m.body.velocity.z>0)){F.set(fe,5),Ne("Close pass",.13,40),o.burst(I.x,I.y+1,I.z,10,5,.4,.16,.5,1.1,2.2);break}}const te=I.y-i.uniforms.gas.value;te>0&&te<MC&&m.motion==="glide"?(p.trickle(b*.2),T+=b,T>.8&&(T=-.6,Ne("Riding the gas",.05,40)),o.emit({x:I.x+(Math.random()-.5)*2,y:i.uniforms.gas.value+1,z:I.z+(Math.random()-.5)*2,vx:0,vy:3,vz:0,life:.8,size:.7,r:.2,g:.6,b:.14})):T=Math.min(0,T+b)};let ki=null;const Dn=new be;let wl="";const El=b=>{if(n.quality==="low"){b.render(e,t);return}if(b.getDrawingBufferSize(Dn),!ki){const U=new Hn(Dn.x,Dn.y,{type:Bn,samples:n.quality==="high"?4:0});ki=new J3(b,U),ki.addPass(new Q3(e,t)),ki.addPass(new Go(new be(Dn.x/2,Dn.y/2),.55,.65,.85)),ki.addPass(new eR)}const I=`${Dn.x}x${Dn.y}`;I!==wl&&(wl=I,ki.setSize(Dn.x,Dn.y)),ki.render()},Tl=b=>{const I=[];for(const U of u.list){if(!u.flying(U)||U.at.distanceTo(b)>60)continue;const te=u.hunting(U);(te||U.notice>.05)&&I.push({at:U.at.clone().setY(U.at.y+1.9),sure:U.notice,hunting:te})}for(const U of a.list){const te=U.body.position;if(!a.awake(U)||te.distanceTo(b)>45)continue;const fe=a.hunting(U);(fe||U.notice>.05)&&I.push({at:te.clone().setY(te.y+2.4),sure:U.notice,hunting:fe})}return I},ss=r.generators.map(b=>({at:new z(b.roof.x,b.roof.y+3.6,b.roof.z),kind:"generator"})),rh=r.breakers.map(b=>({at:new z(b.at.x,b.at.y+2.6,b.at.z),kind:"breaker"})),er=[],bl={at:r.lamp.clone().add(new z(0,2,0)),kind:"signal"},C={at:new z,kind:"boss"},Y={scene:e,camera:t,render:El,player:m,city:i,machines:r,goons:a,balloons:c,whirligigs:u,calliope:d,nerve:p,start(b){Ge=b.difficulty==="knight",q=Ge?1.25:1,W=Ge?1.35:1,D=Ge?1.2:1,i.reset(),r.reset(),a.reset(),c.reset(),l.clear(),o.clear(),u.reset(Ge),d.reset(),h.clear(),p.reset(Ge?.2:.4),F.clear(),Ke.clear(),B=-1,Qe=0,Ze=!1,Pe=0,ht=0,Oe=null,T=0,Q=!1,s.signal=0,i.uniforms.gas.value=wf,m.reset(f.x,f.y,f.z+5),R=0,A=.12,O=0,k=0,L=0,P=1,$=0,K=0,xe=0,j=0,me=0,G=0,Ee=pa,Ae=0,ve=0,Be=0,at=0,ne=0,Te=0,ye=0,J=!1,ie=!1,oe=!1,re=!1,ue=!1,Fe=!1,Ce=4.5,x.crank(0),In(0,!0),n.hud.say("Gotham is dark and the Joker is laughing. Close the two breakers in the Narrows, then crank the generator.",5)},update(b,I){if(J)return;Ie=I.device,O+=b,ht>0&&(ht-=b,b*=.25),X+=b,p.update(b),$=Math.max(0,$-b),me=Math.max(0,me-b);const U=m.body.position,te=m.body.velocity;R-=I.look.x,A=ft(A-I.look.y,-.85,1.15);let fe=-1;r.generators.forEach((Ye,Kt)=>{!Ye.running&&Math.hypot(Ye.roof.x-U.x,Ye.roof.z-U.z)<iC&&Math.abs(U.y-Ye.roof.y)<2.6&&(fe=Kt)});const _e=fe>=0&&fe!==B&&At(fe)===0;if(oe=_e&&I.held("use")&&m.motion==="ground"&&m.rolling<=0&&K<.5,fe>=0){const Ye=r.generators[fe];oe&&(Ye.charge=Math.min(1,Ye.charge+b/nC),te.x*=Math.max(0,1-b*14),te.z*=Math.max(0,1-b*14),m.facing+=fr(m.facing,Math.atan2(Ye.roof.x-U.x,Ye.roof.z-U.z))*Math.min(1,b*10),!ue&&Ye.charge>.2&&(ue=!0,a.alarm(Ye.roof,ee)),I.pressed("primary")&&(_.set(Ye.roof.x,Ye.roof.y+2.4,Ye.roof.z),p.spend()?(Ye.charge=Math.min(1,Ye.charge+.6),x.play("zap"),se("Jump-start"),h.flash(_,8176895,200),o.burst(_.x,_.y,_.z,40,8,.6,.18,.6,1.3,2.8,-8)):(x.play("empty"),se("Not enough charge"))),Ye.charge>=1&&(Ln(fe),oe=!1,ue=!1))}else ue=!1;r.generators.forEach((Ye,Kt)=>{!Ye.running&&Kt!==B&&!(oe&&Kt===fe)&&(Ye.charge=Math.max(0,Ye.charge-b*.14))});let pe=null;for(const Ye of r.breakers)!Ye.thrown&&Ye.at.distanceTo(U)<sC&&(pe=Ye);const Ue=pe!==null&&I.held("use")&&m.motion==="ground"&&m.rolling<=0&&K<.5;for(const Ye of r.breakers)!Ye.thrown&&!(Ue&&Ye===pe)&&(Ye.charge=Math.max(0,Ye.charge-b*2));if(pe&&Ue&&(pe.charge=Math.min(1,pe.charge+b/rC),te.x*=Math.max(0,1-b*14),te.z*=Math.max(0,1-b*14),m.facing+=fr(m.facing,Math.PI)*Math.min(1,b*10),pe.charge>=1&&(hn(pe),pe=null)),B>=0){const Ye=r.generators[B];Ze=Math.hypot(Ye.roof.x-U.x,Ye.roof.z-U.z)>yC||Math.abs(U.y-Ye.roof.y)>14,Ze||(Qe=Math.min(1,Qe+b/mC[B])),!Ze&&ut&&a.lateLeft===0&&Qe>.25&&(Qe=Math.min(1,Qe+b*.12)),!ut&&Qe>=.5&&(ut=!0,a.send(Ye.roof,Xv[B],ee),V("Half warm, and more of them on the way down.",4)),Math.random()<b*(4+Qe*22)&&o.emit({x:Ye.roof.x+(Math.random()-.5)*3,y:Ye.roof.y+2.2,z:Ye.roof.z+(Math.random()-.5)*2,vx:(Math.random()-.5)*4,vy:4+Qe*4,vz:(Math.random()-.5)*4,life:.8,size:.13,r:2.4,g:1.6,b:.6,lift:-9}),Qe>=1&&Si(B)}if(I.pressed("use")&&!_e&&!pe&&Pe<=0&&Xe(),x.crank(B>=0?.35+Qe*.65:oe?r.generators[fe].charge+.02:pe&&Ue?pe.charge*.5+.02:0),re=oe||pe!==null&&Ue,m.update(b,I,R,A,t,re?0:xe>0?.75:1,Le),m.motion==="ground"&&Math.hypot(te.x,te.z)>2&&(ze-=b*Math.hypot(te.x,te.z),ze<=0&&(ze=2.5,x.play("step"))),Pe>0&&(R+=fr(R,-.22)*Math.min(1,b*2.6),A+=(-.42-A)*Math.min(1,b*2.6)),In(b,!1),Ee<pa?(Ae+=b,Ae>=lC&&(Ae=0,Ee+=1)):Ae=0,lt(),I.pressed("primary")&&!re&&Pe<=0&&bt(),l.update(b,Ct),(m.motion==="glide"||m.motion==="air")&&te.length()>12){const Ye=u.within(_.set(U.x,U.y+.8,U.z),2.3);Ye&&Ye.mind!=="swoop"&&(u.down(Ye,Z),m.bounce(12),j=1,Ne("Kicked down",.2,100),Re(.25));const Kt=d.boilerWithin(_,2.7);Kt&&(d.hit(Kt,2,Se)?(j=1,se("Boiler kicked")):we("clang",Kt.at),m.bounce(13),Re(.25))}if(m.motion==="glide"||m.motion==="air"&&te.length()>12){const Ye=a.within(U,1.5);Ye&&(a.hit(Ye,2,U.x-te.x,U.z-te.z,ee),Re(.25),te.multiplyScalar(.6),te.y=5,m.motion="air",j=1,se("Dive kick"),p.trickle(.12))}const Je={position:U,velocity:te,grounded:m.body.grounded},rt=q*(1+ve*.06);a.update(b,X,Je,rt,1,ee),u.update(b,X,Je,rt,Z),d.update(b,X,Je,Se),Sl(b);const Ve=c.touching(U.x,U.y+1,U.z,.65);Ve&&de(Ve,!0);const it=i.uniforms.gas,Rt=Math.min(Be,b*5);Be-=Rt,it.value=Math.max(wf,it.value-Rt),Rt<=0&&d.mind!=="falling"&&d.mind!=="gone"&&(it.value+=cC[ve]*D*b);const vt=it.value-(U.y+.7);at=ft(at+(vt>0?b*2:-b*1.5),0,1),vt>0&&!J&&(P=Math.max(0,P-uC*W*(1+ft(vt/6,0,2))*b)),!Fe&&ve<3&&U.y-it.value<5&&m.motion==="ground"&&(Fe=!0,x.play("warn"),V("The laughing gas is almost at your feet. Get higher.",4));const ot=r.generators.findIndex(Ye=>!Ye.running);er.length=0,C.at.copy(d.at).setY(d.at.y+9),ot<0?er.push(d.flying?C:bl):ot===B||At(ot)===0?er.push(ss[ot]):r.breakers.forEach((Ye,Kt)=>{Ye.district===ot&&!Ye.thrown&&er.push(rh[Kt])});const Ut=er.reduce((Ye,Kt)=>Math.min(Ye,Kt.at.distanceTo(U)),120),We=r.breakers.filter(Ye=>Ye.thrown).length,Yt=r.breakers.length*Vv+r.generators.length*(Ef+Tf)+3*Wv+pC,yt=ve*(Ef+Tf)+(B>=0?Ef+Qe*Tf:0)+(ot<0?(3-d.left)*Wv:0);L=Math.max(L,Math.min(.99,(We*Vv+yt+(1-Ut/120)*.6)/Yt)),Qn(b),Pe<=0&&ve===3&&d.left===0&&!d.flying&&P>0&&Math.hypot(r.lamp.x-U.x,r.lamp.z-U.z)<5&&Math.abs(U.y-i.signal.y)<4&&(Pe=SC,$=99,L=1,s.signal=1,k+=Math.round((1e3+Math.max(0,600-O)*4+P*500)*q),x.play("win"),x.play("ignite",.7),h.flash(_.copy(r.lamp).setY(r.lamp.y+2),16773312,420),o.burst(r.lamp.x,r.lamp.y+1,r.lamp.z,60,9,1.2,.22,2.4,2,1.1,-4)),Pe>0&&(Pe-=b,P=Math.max(P,.01),Pe<=0&&(ie=!0,J=!0,x.crank(0))),Dt(b),yn(b);const fn=n.hud,$t=ot>=0?At(ot):0;fn.objective(Pe>0||ie?"The Bat-Signal is lit":ot<0?d.mind==="arrive"?"Climb to the GCPD tower":d.flying?`Break the Calliope's boilers: ${d.left} left`:"Reach the Bat-Signal":ot===B?Ze?"Go back and hold the generator roof":`Hold the roof: ${Math.floor(Qe*100)}%`:$t>0?`${io[ot]}: close ${$t} breaker${$t>1?"s":""}`:`${io[ot]}: crank the generator`),fn.meter("health","Health",P),fn.meter("gas","Gas",ft(1-(U.y-it.value)/30,0,1)),fn.meter("charge",p.charge>=ms?"Charge: ready":"Charge",p.charge),fn.counter("batarangs","Batarangs",String(Ee)),fn.counter("lit","Districts lit",`${ve}/3`),fn.counter("score","Score",String(k));const zs={camera:t,from:U,markers:er,ledge:m.aim&&m.motion!=="reel"?w.set(m.aim.x,m.aim.y,m.aim.z):null,mark:Q?he:null,note:Oe,chain:p.chain,fuse:p.fuse,blow:K>0?je:null,eyes:Tl(U),dial:pe?{at:M.copy(pe.at).setY(pe.at.y+2.4).clone(),charge:pe.charge,words:H("Hold E to close the breaker","Hold Power","Hold X to close the breaker")}:fe<0?null:fe===B?{at:ss[fe].at,charge:Qe,words:"Warming up. Keep them off it"}:_e?{at:ss[fe].at,charge:r.generators[fe].charge,words:oe&&p.charge>=ms?H("Click or F: jump-start","Strike: jump-start","Right trigger: jump-start"):H("Hold E to crank","Hold Power","Hold X to crank")}:{at:ss[fe].at,charge:0,words:`Close ${At(fe)} breaker${At(fe)>1?"s":""} first`},health:P,hurt:K,gas:at,time:X,calm:n.reducedMotion};BR(fn.canvas,fn.layout(),zs),ie?n.end({won:!0,title:"Gotham has its lights back",reason:"Three districts burn bright, the Calliope is scrap in the street, and the Bat-Signal is on the clouds.",results:Wn()}):U.y<1.6&&Pe<=0?Nn("The street took you","You fell between the towers. Keep a ledge in reach, or open the cape before you need it.","fall"):P<=0&&Nn(at>.4?"The last laugh":"The Joker wins the night",at>.4?"The laughing gas climbed over you. Keep moving up, and light a district to drive it down.":"His goons and his balloons wore you down before the lights came back.","lose")},idle(b){X+=b,oe=!1,re=!1,R+=b*.06,A+=(.1-A)*Math.min(1,b),m.aim=null,!m.body.grounded&&!(J&&m.body.position.y<3)?(m.motion="air",m.body.velocity.x*=Math.max(0,1-b*3),m.body.velocity.z*=Math.max(0,1-b*3),m.body.velocity.y-=22*b,i.solids.move(m.body,b),m.body.position.y<0&&(m.body.position.y=0,m.body.grounded=!0)):(m.motion="ground",m.body.velocity.set(0,0,0)),In(b,!1);const I={position:y.set(0,-200,0).clone(),velocity:m.body.velocity,grounded:!0};a.update(b,X,I,1,0,ee),d.update(b,X,I,Se),u.update(b,X,{position:m.body.position.clone().setY(m.body.position.y-90),velocity:m.body.velocity,grounded:!0},1,Z),l.update(b,()=>!1),Dt(b),yn(b),kR(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(k)),progress:L,health:P,stats:{runSpeed:xp,glideSpeed:_p,grappleRange:x1,maxBatarangs:pa,batarangs:Ee,blowDamage:1,rollCooldown:_1,hitsToFall:Math.ceil(1/(.17*W)),districtsLit:ve,charge:Math.round(p.charge*100),pulseCost:ms*100,pulseRange:ps,chain:p.chain}}}};return i.uniforms.gas.value=wf,m.reset(f.x,f.y+.75,f.z-f.hd+.2),R=.55,A=.1,In(0,!0),Y}const TC={title:"Gotham Blackout",tagline:"Three generators. One signal. No light but yours.",briefing:"The Joker has cut the power and laughing gas is climbing the towers. In three districts, close the breakers, crank the generator and hold its roof until the lights come on. Then bring down the Calliope and reach the Bat-Signal. Pass his balloons close to build charge, but never touch one.",theme:{accent:"#ffd15c",ink:"#eef2fa",surface:"#0a0f1a"},actions:{primary:"Strike",secondary:"Grapple",jump:"Jump",dash:"Roll",use:"Power"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"vigilante",label:"Vigilante"},{id:"knight",label:"Dark Knight"}]}],setup:EC},bC=["primary","secondary","jump","dash","use"],qv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Yv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Rc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},AC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},bf=56,RC=.16;class CC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,c=Math.min(a,bf);this.stickVector={x:s/a*(c/bf),y:-o/a*(c/bf)};const l=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-l.left,y:this.stickOrigin.y-l.top,dx:s/a*c,dy:o/a*c})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)Rc[g]&&a.add(Rc[g]);for(const g of this.tapped)Rc[g]&&a.add(Rc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let c=[];try{typeof navigator.getGamepads=="function"&&(c=navigator.getGamepads())}catch{}let l=!1;for(const g of c){if(!g||!g.connected)continue;const x=w=>Math.abs(g.axes[w]??0)>RC?g.axes[w]:0,m=x(0),f=x(1),v=x(2),M=x(3);let _=m!==0||f!==0||v!==0||M!==0;i+=m,r-=f,s+=v*2.6*e,o-=M*1.8*e;for(const[w,E]of Object.entries(AC))(h=g.buttons[Number(w)])!=null&&h.pressed&&(a.add(E),_=!0);(p=g.buttons[9])!=null&&p.pressed&&(l=!0),_&&(this.device="gamepad")}l&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=l;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const PC=[],Af={items:PC},$v=Af==null?void 0:Af.items,qm=(Array.isArray($v)?$v:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),LC=new Set(qm.map(n=>n.id)),Kv=qm.some(n=>n.kind==="coin"),Cc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},IC={low:1,medium:1.5,high:2},NC={low:1e6,medium:16e5,high:16e5},Mp=new Set,Fn=n=>(n&&Mp.size<4e3&&Mp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Mp],writable:!1,configurable:!1});function ke(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function DC(n,e){var Me;await W1();let t={...Cc},i={},r=0;try{const V=JSON.parse(xn.loadSaved()||"{}");if(V&&typeof V=="object"){const ee=V.settings||{};t={volume:typeof ee.volume=="number"?Math.min(1,Math.max(0,ee.volume)):Cc.volume,sensitivity:typeof ee.sensitivity=="number"?Math.min(3,Math.max(.2,ee.sensitivity)):Cc.sensitivity,invertY:ee.invertY===!0,quality:["low","medium","high"].includes(ee.quality)?ee.quality:Cc.quality,reducedMotion:typeof ee.reducedMotion=="boolean"?ee.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},V.store&&typeof V.store=="object"&&(i=V.store),typeof V.best=="number"&&Number.isFinite(V.best)&&(r=Math.max(0,Math.floor(V.best)))}}catch{}const s=()=>xn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),c=o.has("still"),l=ke("canvas",{id:"toki-view",tabindex:0}),u=ke("canvas",{id:"toki-hud-canvas"}),d=ke("div",{class:"toki-objective"}),h=ke("div",{class:"toki-meters"}),p=ke("div",{class:"toki-counters"}),g=ke("div",{class:"toki-say",role:"status"}),x=ke("div",{class:"toki-crosshair",hidden:!0}),m=ke("div",{class:"toki-say-room"},[g]),f=ke("div",{id:"toki-hud"},[d,h,p,m,x]),v=ke("div",{class:"toki-safe"}),M=ke("div",{class:"toki-stick",hidden:!0},[ke("div",{class:"toki-knob"})]),_=ke("div",{class:"toki-touch-buttons",hidden:!0}),w=ke("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ce()}),E=ke("div",{id:"toki-screen",hidden:!0}),y=ke("div",{id:"toki-shell"},[l,u,f,M,_,w,E,v]);y.style.setProperty("--accent",n.theme.accent),y.style.setProperty("--ink",n.theme.ink),y.style.setProperty("--surface",n.theme.surface),e.replaceChildren(y),document.title=n.title;const S=new X3({canvas:l,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=f_,S.toneMapping=ju,S.info.autoReset=!1;let R=1,A=0,N=!1;const G=()=>{const V=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ee=Math.sqrt(NC[t.quality]/V),de=Math.min(window.devicePixelRatio||1,IC[t.quality],ee)*R;Math.abs(de-S.getPixelRatio())>.01&&S.setPixelRatio(de)};G();const X=new AudioContext,O=X.createGain(),q=X.createAnalyser();q.fftSize=512,O.gain.value=t.volume,O.connect(q),q.connect(X.destination);const W=new Float32Array(q.fftSize);let D=0;const k=new Map,L=new Map;let P=0,$=null,K=!1;const xe=[],j=()=>{const V=y.getBoundingClientRect(),ee=e.clientWidth||1,de=e.clientHeight||1,Z=Nn=>{const Qn=Nn.getBoundingClientRect();return Qn.width<1||Qn.height<1?null:Object.freeze({left:Math.floor(Qn.left-V.left),top:Math.floor(Qn.top-V.top),right:Math.ceil(Qn.right-V.left),bottom:Math.ceil(Qn.bottom-V.top)})},Se=window.getComputedStyle(v),Xe=Nn=>Math.max(0,Math.round(parseFloat(Nn)||0)),Le=Object.freeze({top:Xe(Se.paddingTop),right:Xe(Se.paddingRight),bottom:Xe(Se.paddingBottom),left:Xe(Se.paddingLeft)}),lt=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),bt=Z(d),Ct=Z(h),At=Z(p),hn=Z(m),Ln=Z(_),Si=Z(w);let In=Le.left,Dt=Le.top,yn=ee-Le.right,Wn=de-Le.bottom;for(const Nn of[bt,Si,At,Ct,hn])Nn&&(Nn.top+Nn.bottom<de?Dt=Math.max(Dt,Nn.bottom):Wn=Math.min(Wn,Nn.top));return Ln&&Ln.top<Wn&&Ln.bottom>Dt&&((Ln.left-In)*(Wn-Dt)>=(yn-In)*(Ln.top-Dt)?yn=Math.min(yn,Ln.left):Wn=Ln.top),yn=Math.max(In,yn),Wn=Math.max(Dt,Wn),Object.freeze({width:ee,height:de,shape:lt==="upright"||lt==="short"?lt:"wide",touch:!w.hidden,inset:Le,objective:bt,meters:Ct,counters:At,say:hn,actions:Ln,pause:Si,free:Object.freeze({left:In,top:Dt,right:yn,bottom:Wn})})},me={layout(){return $??($=j())},onLayout(V){typeof V=="function"&&xe.length<8&&xe.push(V)},objective(V){d.textContent!==V&&($=null),d.textContent=Fn(V),d.hidden=!V},meter(V,ee,de){let Z=k.get(V);if(de===null){Z==null||Z.row.remove(),k.delete(V),$=null;return}if(!Z){$=null;const Se=ke("div",{class:"toki-meter-fill"}),Xe=ke("div",{class:"toki-meter"},[ke("span",{text:Fn(ee)}),ke("div",{class:"toki-meter-track"},[Se])]);h.append(Xe),Z={row:Xe,fill:Se},k.set(V,Z)}Z.fill.style.width=`${Math.round(Math.min(1,Math.max(0,de))*100)}%`},counter(V,ee,de){let Z=L.get(V);if(de===null){Z==null||Z.row.remove(),L.delete(V),$=null;return}if(!Z){$=null;const Se=ke("strong"),Xe=ke("div",{class:"toki-counter"},[ke("span",{text:Fn(ee)}),Se]);p.append(Xe),Z={row:Xe,value:Se},L.set(V,Z)}Z.value.textContent!==de&&((Z.value.textContent||"").length!==de.length&&($=null),Z.value.textContent=Fn(de))},say(V,ee=4){g.textContent=Fn(V),g.hidden=!V,$=null,window.clearTimeout(P),V&&(P=window.setTimeout(()=>{g.hidden=!0,$=null},ee*1e3))},crosshair(V){x.hidden=!V},canvas:u},Ee=()=>{var V;me.objective("");for(const ee of[...k.keys()])me.meter(ee,"",null);for(const ee of[...L.keys()])me.counter(ee,"",null);me.say(""),me.crosshair(!1),(V=u.getContext("2d"))==null||V.clearRect(0,0,u.width,u.height)};let Ae=a?"preview":"title",ve=!1,Be={title:"",reason:"",results:[],newBest:!1};const at=(V,ee)=>typeof V=="string"||typeof V=="number"?String(V).replace(/\s+/g," ").trim().slice(0,ee):"",ne={renderer:S,audio:{ctx:X,out:O},hud:me,owns:V=>LC.has(V)&&xn.owns(V),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(V,ee){const de=document.createElement("canvas");return de.width=Math.max(1,Math.min(4096,Math.floor(V))),de.height=Math.max(1,Math.min(4096,Math.floor(ee))),de},end(V){if(Ae!=="playing")return;Ae="ended",ve=!!(V!=null&&V.won),ye.releaseAll(),oe();const ee=Math.max(0,Math.floor(re.snapshot().score||0)),de=(Array.isArray(V==null?void 0:V.results)?V.results:[]).slice(0,6).map(Se=>({label:at(Se==null?void 0:Se.label,24),value:at(Se==null?void 0:Se.value,24)})).filter(Se=>Se.label&&Se.value),Z=ee>r;Z&&(r=ee,s()),Be={title:at(V==null?void 0:V.title,40),reason:at(V==null?void 0:V.reason,160),results:de,newBest:Z},xn.gameOver(ee,ve),ge("ended")},store:{get:V=>i[V],set(V,ee){V.length>32||Object.keys(i).length>=16&&!(V in i)||(i[V]=typeof ee=="string"?ee.slice(0,120):ee,s())}}};if(a){const V=(o.get("preview")||"").split(",").filter(Boolean);xn.setOwnedForPreview(V),f.hidden=!0;const ee=new Im;ee.background=new $e(1645345),ee.add(new e1(14673663,2105898,1.1));const de=new dp(16777215,2.4);de.position.set(3,5,4),de.castShadow=!0,ee.add(de);const Z=new dp(10467327,1.2);Z.position.set(-4,2,-3),ee.add(Z);const Se=new et(new xl(1.6,48),new St({color:2369070,roughness:.9}));Se.rotation.x=-Math.PI/2,Se.receiveShadow=!0,ee.add(Se);const Xe=n.preview?n.preview(ne,V):new si,Le=new rs().setFromObject(Xe),lt=Le.getSize(new z),bt=Le.getCenter(new z),Ct=1.5/Math.max(lt.x,lt.y,lt.z,.001),At=new si;Xe.position.sub(bt),At.add(Xe),At.scale.setScalar(Ct),At.position.y=lt.y*Ct/2+.02,ee.add(At);const hn=new qn(38,1,.1,50);hn.position.set(2.1,1.5,2.6),hn.lookAt(0,.7,0);const Ln=()=>{const Dt=e.clientWidth||1,yn=e.clientHeight||1;S.setSize(Dt,yn,!1),hn.aspect=Dt/yn,hn.updateProjectionMatrix()};new ResizeObserver(Ln).observe(e),Ln();let Si=0;const In=Dt=>{c||(At.rotation.y=Dt*6e-4),S.info.reset(),S.render(ee,hn),Si+=1,xn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Si,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Ic,audioPeak:0,camera:[hn.position.x,hn.position.y,hn.position.z],yaw:0,pitch:0,device:"keyboard"}),Si===3&&xn.ready(),window.requestAnimationFrame(In)};window.requestAnimationFrame(In);return}const Te=bC.filter(V=>typeof n.actions[V]=="string"),ye=new CC({surface:l,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Ae==="playing"?Ce():Ae==="paused"&&Ze==="pause"&&Ke()},onTouch:()=>{ut=!0,Pe()},onStick:V=>{M.hidden=!V,V&&(M.style.left=`${V.x}px`,M.style.top=`${V.y}px`,M.firstElementChild.style.transform=`translate(${V.dx}px, ${V.dy}px)`)}});for(const V of Te){const ee=ke("button",{type:"button",class:`toki-touch toki-touch-${V}`,text:Fn(n.actions[V])}),de=Z=>Se=>{Se.preventDefault(),ye.setTouchAction(V,Z)};ee.addEventListener("pointerdown",de(!0));for(const Z of["pointerup","pointercancel","pointerleave"])ee.addEventListener(Z,de(!1));_.append(ee)}let J=!1;const ie=()=>{var V;if(ye.device==="keyboard")try{const ee=l.requestPointerLock();(V=ee==null?void 0:ee.catch)==null||V.call(ee,()=>{})}catch{}},oe=()=>{document.pointerLockElement&&document.exitPointerLock(),J=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===l?J=!0:J&&Ae==="playing"&&(J=!1,Ce())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Ae==="playing"&&Ce()}),l.addEventListener("pointerdown",V=>{window.focus(),Ae==="playing"&&V.pointerType==="mouse"&&ie()});const re=n.setup(ne),ue={};for(const V of n.options||[])ue[V.id]=((Me=V.choices[0])==null?void 0:Me.id)??"";let ze=0,Fe=0;const Ge=()=>{Ee(),ye.releaseAll(),re.start({...ue}),ze=0,Fe=0,D=0,Ae="playing",ge(null),X.resume(),xn.gameplayStart(),ie(),N=!1,A=0},Ce=()=>{Ae==="playing"&&(Ae="paused",ye.releaseAll(),oe(),X.suspend(),ge("pause"))},Ke=()=>{Ae==="paused"&&(Ae="playing",ge(null),X.resume(),ie())},B=()=>{Ee(),Ae="title",X.resume(),ge("title")};xn.onPause(()=>Ce()),xn.onContinue(()=>{Ae!=="ended"||ve||!Kv||!re.resume||(ye.releaseAll(),re.resume(),Ae="playing",ge(null),X.resume())}),window.addEventListener("keydown",V=>{V.code!=="Enter"||V.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(V.preventDefault(),Ze==="pause"?Ke():Ge())});const Qe=V=>{var ee;V&&(window.parent===window||(ee=navigator.userActivation)!=null&&ee.hasBeenActive)&&V.focus({preventScroll:!0})};let Ze=null,ut=!1;function Pe(){const V=ut&&Ze===null;_.hidden===V&&($=null,K=!0),_.hidden=!V,w.hidden=!V}let ht="title";const Oe=(V,ee,de,Z=!1)=>ke("button",{id:V,type:"button",class:Z?"toki-button toki-primary":"toki-button",text:ee,onclick:de}),je=(V,ee,de,Z)=>ke("div",{class:"toki-field"},[ke("span",{class:"toki-label",text:V}),ke("div",{class:"toki-segmented",role:"group","aria-label":V},ee.map(Se=>ke("button",{type:"button",class:"toki-segment","aria-pressed":String(de()===Se.id),text:Se.label,onclick:()=>{Z(Se.id),ge(Ze)}})))]),F=(V,ee,de,Z,Se,Xe)=>{const Le=ke("input",{type:"range",min:ee,max:de,step:Z,value:Se,"aria-label":V,oninput:()=>{Xe(Number(Le.value)),s()}});return ke("label",{class:"toki-field"},[ke("span",{class:"toki-label",text:V}),Le])},T=(V,ee,de)=>{const Z=ke("input",{type:"checkbox","aria-label":V,oninput:()=>{de(Z.checked),s()}});return Z.checked=ee,ke("label",{class:"toki-field toki-toggle"},[ke("span",{class:"toki-label",text:V}),Z])},Q=()=>qm.length>0&&xn.hasStore()?Oe("toki-store","Store",()=>xn.openStore()):null;function ge(V){if(Ze=V,Pe(),E.hidden=V===null,E.dataset.screen=V??"",f.hidden=Ae!=="playing"&&Ae!=="paused",$=null,V===null){E.replaceChildren(),Qe(l);return}let ee;if(V==="title")ee=ke("div",{class:"toki-panel toki-title"},[ke("h1",{text:Fn(n.title)}),ke("p",{class:"toki-tagline",text:Fn(n.tagline)}),ke("p",{class:"toki-briefing",text:Fn(n.briefing)}),...(n.options||[]).map(de=>je(Fn(de.label),de.choices.map(Z=>({id:Z.id,label:Fn(Z.label)})),()=>ue[de.id],Z=>{ue[de.id]=Z})),ke("div",{class:"toki-row"},[Oe("toki-play","Play",Ge,!0),Q(),Oe("toki-settings","Settings",()=>{ht="title",ge("settings")}),Oe("toki-controls","Controls",()=>{ht="title",ge("controls")})])]);else if(V==="pause")ee=ke("div",{class:"toki-panel"},[ke("h2",{text:"Paused"}),ke("div",{class:"toki-column"},[Oe("toki-resume","Resume",Ke,!0),Q(),Oe("toki-settings","Settings",()=>{ht="pause",ge("settings")}),Oe("toki-controls","Controls",()=>{ht="pause",ge("controls")}),Oe("toki-restart","Restart",Ge),Oe("toki-title","Quit to title",B)])]);else if(V==="ended"){const de=Math.max(0,Math.floor(re.snapshot().score||0)),Z=Se=>Se.toLocaleString("en-US");ee=ke("div",{class:`toki-panel toki-ended ${ve?"toki-won":"toki-lost"}`},[ke("p",{class:"toki-tagline",text:ve?"Run complete":"Run over"}),ke("h2",{text:Fn(Be.title)||(ve?"You made it":"Not this time")}),Be.reason?ke("p",{class:"toki-briefing",text:Fn(Be.reason)}):null,ke("div",{class:"toki-scoreline"},[ke("div",{class:"toki-score"},[ke("span",{class:"toki-label",text:"Score"}),ke("strong",{text:Z(de)})]),ke("div",{class:"toki-score toki-best"},[ke("span",{class:"toki-label",text:Be.newBest?"New best":"Best"}),ke("strong",{text:Z(Math.max(r,de))})])]),Be.results.length?ke("dl",{class:"toki-results"},Be.results.flatMap(Se=>[ke("dt",{text:Fn(Se.label)}),ke("dd",{text:Fn(Se.value)})])):null,ke("div",{class:"toki-row"},[Oe("toki-again","Play again",Ge,!0),!ve&&Kv&&re.resume&&xn.hasContinue()?Oe("toki-continue","Continue",()=>xn.offerContinue()):null,Q(),Oe("toki-title","Title",B)])])}else if(V==="settings")ee=ke("div",{class:"toki-panel"},[ke("h2",{text:"Settings"}),F("Volume",0,1,.05,t.volume,de=>{t.volume=de,O.gain.value=de}),F("Look sensitivity",.2,3,.1,t.sensitivity,de=>{t.sensitivity=de}),T("Invert look up and down",t.invertY,de=>{t.invertY=de}),je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,de=>{t.quality=de,S.shadowMap.enabled=de!=="low",R=1,N=!1,A=0,G(),s()}),T("Reduce motion",t.reducedMotion,de=>{t.reducedMotion=de}),ke("div",{class:"toki-row"},[Oe("toki-back","Back",()=>ge(ht),!0)])]);else{const de=[["Move",qv[0][1],"Left stick"],["Look",qv[1][1],"Right stick"],...Te.map(Z=>[n.actions[Z],Yv[Z].keyboard,Yv[Z].controller]),["Pause","Esc or P","Start"]];ee=ke("div",{class:"toki-panel"},[ke("h2",{text:"Controls"}),ke("table",{class:"toki-table"},[ke("thead",{},[ke("tr",{},[ke("th",{text:""}),ke("th",{text:"Keyboard and mouse"}),ke("th",{text:"Controller"})])]),ke("tbody",{},de.map(([Z,Se,Xe])=>ke("tr",{},[ke("th",{text:Z}),ke("td",{text:Se}),ke("td",{text:Xe})])))]),ke("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ke("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ke("div",{class:"toki-row"},[Oe("toki-back","Back",()=>ge(ht),!0)])])}E.replaceChildren(ee),E.scrollTop=0,Qe(ee.querySelector(".toki-primary"))}const he=()=>{var de;const V=e.clientWidth||1,ee=e.clientHeight||1;G(),S.setSize(V,ee,!1),re.camera.aspect=V/ee,re.camera.updateProjectionMatrix(),u.width=V,u.height=ee,$=null,K=!0,(de=re.resize)==null||de.call(re,V,ee)};new ResizeObserver(he).observe(e),he();const Ie=new z,Re=new z;let le=Ic;const ce=()=>{const V=re.scene,ee={...Ic,environment:V.environment!==null,fog:V.fog!==null,post:typeof re.render=="function"};return V.traverseVisible(de=>{if(de instanceof _l){ee.lights+=1,de.castShadow&&(ee.shadowLights+=1);return}if(!(de instanceof et))return;ee.meshes+=1,de.castShadow&&(ee.casters+=1);const Z=Array.isArray(de.material)?de.material[0]:de.material;Z&&(Z instanceof St?(ee.lit+=1,(Z.map||Z.bumpMap||Z.normalMap||Z.roughnessMap)&&(ee.textured+=1),(Z.bumpMap||Z.normalMap)&&(ee.relief+=1),(ee.environment||Z.envMap)&&(ee.reflecting+=1)):Z instanceof GE||Z instanceof HE||Z instanceof $g?(ee.lit+=1,(Z.map||Z.bumpMap||Z.normalMap)&&(ee.textured+=1),(Z.bumpMap||Z.normalMap)&&(ee.relief+=1),!(Z instanceof $g)&&Z.envMap&&(ee.reflecting+=1)):Z instanceof Ps?ee.unlit+=1:ee.custom+=1)}),ee},we=[];let H=performance.now(),ae=0,se=0;const Ne=V=>{var bt;const ee=(V-H)/1e3;H=V;const de=Math.min(Math.max(ee,0),1/20);if(se+=1,K){K=!1;const Ct=me.layout();for(const At of xe)At(Ct)}Ae==="playing"?(ye.beginFrame(de),re.update(de,ye),ze+=1,Fe+=de):(Ae==="title"||Ae==="ended")&&((bt=re.idle)==null||bt.call(re,de)),S.info.reset(),re.render?re.render(S):S.render(re.scene,re.camera);const Z=ee>.25;Ae!=="paused"&&!Z&&(we.push(ee),we.length>90&&we.shift());const Se=we.reduce((Ct,At)=>Ct+At,0)/Math.max(1,we.length),Xe=Se>0?1/Se:0;if(se%6===0&&X.state==="running"){q.getFloatTimeDomainData(W);let Ct=0;for(let At=0;At<W.length;At+=1)Ct+=W[At]*W[At];D=Math.max(D,Math.sqrt(Ct/W.length))}if(Z)ae=0;else if(Ae!=="paused"&&we.length>=45&&!N){if(A>0)Xe<A*1.1&&(N=!0,R=1,G(),we.length=0),A=0,ae=0;else if(ae=Xe<50?ae+ee:0,ae>1.5&&R>.5){const Ct=R===1;Ct&&(A=Xe),R=Math.max(.5,R*(Ct?.7:.85)),G(),ae=0,we.length=0}}(se===2||se%60===0)&&(le=ce());const Le=re.snapshot();re.camera.getWorldPosition(Re),re.camera.getWorldDirection(Ie);const lt={phase:Ae,score:Math.max(0,Math.floor(Le.score||0)),progress:Math.min(1,Math.max(0,Le.progress||0)),health:Math.min(1,Math.max(0,Le.health??1)),stats:Le.stats||{},tick:ze,runSeconds:Fe,fps:Xe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:le,audioPeak:D,camera:[Re.x,Re.y,Re.z],yaw:Math.atan2(Ie.x,Ie.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ie.y))),device:ye.device};xn.report(lt),se===2&&xn.ready(),window.requestAnimationFrame(Ne)};ge("title"),window.requestAnimationFrame(Ne)}function UC(){const n=Ta.useRef(null),e=Ta.useRef(!1);return Ta.useEffect(()=>{e.current||!n.current||(e.current=!0,DC(TC,n.current))},[]),ay.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}h_(document.getElementById("root")).render(ay.jsx(UC,{}));
