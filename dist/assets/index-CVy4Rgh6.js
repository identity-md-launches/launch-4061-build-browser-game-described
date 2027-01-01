(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var a1={exports:{}},Wu={},l1={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yl=Symbol.for("react.element"),I_=Symbol.for("react.portal"),N_=Symbol.for("react.fragment"),D_=Symbol.for("react.strict_mode"),U_=Symbol.for("react.profiler"),F_=Symbol.for("react.provider"),O_=Symbol.for("react.context"),z_=Symbol.for("react.forward_ref"),k_=Symbol.for("react.suspense"),B_=Symbol.for("react.memo"),H_=Symbol.for("react.lazy"),sm=Symbol.iterator;function G_(n){return n===null||typeof n!="object"?null:(n=sm&&n[sm]||n["@@iterator"],typeof n=="function"?n:null)}var c1={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},u1=Object.assign,h1={};function Yo(n,e,t){this.props=n,this.context=e,this.refs=h1,this.updater=t||c1}Yo.prototype.isReactComponent={};Yo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Yo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function f1(){}f1.prototype=Yo.prototype;function Lp(n,e,t){this.props=n,this.context=e,this.refs=h1,this.updater=t||c1}var Ip=Lp.prototype=new f1;Ip.constructor=Lp;u1(Ip,Yo.prototype);Ip.isPureReactComponent=!0;var om=Array.isArray,d1=Object.prototype.hasOwnProperty,Np={current:null},p1={key:!0,ref:!0,__self:!0,__source:!0};function m1(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)d1.call(e,i)&&!p1.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var c=Array(a),l=0;l<a;l++)c[l]=arguments[l+2];r.children=c}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:yl,type:n,key:s,ref:o,props:r,_owner:Np.current}}function V_(n,e){return{$$typeof:yl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Dp(n){return typeof n=="object"&&n!==null&&n.$$typeof===yl}function W_(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var am=/\/+/g;function ph(n,e){return typeof n=="object"&&n!==null&&n.key!=null?W_(""+n.key):e.toString(36)}function Dc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case yl:case I_:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+ph(o,0):i,om(r)?(t="",n!=null&&(t=n.replace(am,"$&/")+"/"),Dc(r,e,t,"",function(l){return l})):r!=null&&(Dp(r)&&(r=V_(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(am,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",om(n))for(var a=0;a<n.length;a++){s=n[a];var c=i+ph(s,a);o+=Dc(s,e,t,c,r)}else if(c=G_(n),typeof c=="function")for(n=c.call(n),a=0;!(s=n.next()).done;)s=s.value,c=i+ph(s,a++),o+=Dc(s,e,t,c,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Cl(n,e,t){if(n==null)return n;var i=[],r=0;return Dc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function X_(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Xn={current:null},Uc={transition:null},q_={ReactCurrentDispatcher:Xn,ReactCurrentBatchConfig:Uc,ReactCurrentOwner:Np};function g1(){throw Error("act(...) is not supported in production builds of React.")}Mt.Children={map:Cl,forEach:function(n,e,t){Cl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Cl(n,function(){e++}),e},toArray:function(n){return Cl(n,function(e){return e})||[]},only:function(n){if(!Dp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};Mt.Component=Yo;Mt.Fragment=N_;Mt.Profiler=U_;Mt.PureComponent=Lp;Mt.StrictMode=D_;Mt.Suspense=k_;Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q_;Mt.act=g1;Mt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=u1({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Np.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(c in e)d1.call(e,c)&&!p1.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=t;else if(1<c){a=Array(c);for(var l=0;l<c;l++)a[l]=arguments[l+2];i.children=a}return{$$typeof:yl,type:n.type,key:r,ref:s,props:i,_owner:o}};Mt.createContext=function(n){return n={$$typeof:O_,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:F_,_context:n},n.Consumer=n};Mt.createElement=m1;Mt.createFactory=function(n){var e=m1.bind(null,n);return e.type=n,e};Mt.createRef=function(){return{current:null}};Mt.forwardRef=function(n){return{$$typeof:z_,render:n}};Mt.isValidElement=Dp;Mt.lazy=function(n){return{$$typeof:H_,_payload:{_status:-1,_result:n},_init:X_}};Mt.memo=function(n,e){return{$$typeof:B_,type:n,compare:e===void 0?null:e}};Mt.startTransition=function(n){var e=Uc.transition;Uc.transition={};try{n()}finally{Uc.transition=e}};Mt.unstable_act=g1;Mt.useCallback=function(n,e){return Xn.current.useCallback(n,e)};Mt.useContext=function(n){return Xn.current.useContext(n)};Mt.useDebugValue=function(){};Mt.useDeferredValue=function(n){return Xn.current.useDeferredValue(n)};Mt.useEffect=function(n,e){return Xn.current.useEffect(n,e)};Mt.useId=function(){return Xn.current.useId()};Mt.useImperativeHandle=function(n,e,t){return Xn.current.useImperativeHandle(n,e,t)};Mt.useInsertionEffect=function(n,e){return Xn.current.useInsertionEffect(n,e)};Mt.useLayoutEffect=function(n,e){return Xn.current.useLayoutEffect(n,e)};Mt.useMemo=function(n,e){return Xn.current.useMemo(n,e)};Mt.useReducer=function(n,e,t){return Xn.current.useReducer(n,e,t)};Mt.useRef=function(n){return Xn.current.useRef(n)};Mt.useState=function(n){return Xn.current.useState(n)};Mt.useSyncExternalStore=function(n,e,t){return Xn.current.useSyncExternalStore(n,e,t)};Mt.useTransition=function(){return Xn.current.useTransition()};Mt.version="18.3.1";l1.exports=Mt;var Pa=l1.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y_=Pa,$_=Symbol.for("react.element"),K_=Symbol.for("react.fragment"),Z_=Object.prototype.hasOwnProperty,J_=Y_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Q_={key:!0,ref:!0,__self:!0,__source:!0};function v1(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Z_.call(e,i)&&!Q_.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:$_,type:n,key:s,ref:o,props:r,_owner:J_.current}}Wu.Fragment=K_;Wu.jsx=v1;Wu.jsxs=v1;a1.exports=Wu;var y1=a1.exports;const Fc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},j_="arcade-sdk",eM="arcade-host",x1=2,Of=/^[a-z][a-z0-9-]{1,23}$/,_1=4096;let Oc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Fc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},lm=!1,zf=new Set,kf="",Bf=null,La=!1,Hf=null,_a=!1,zc="",Ma=null;function ys(n){window.parent!==window&&window.parent.postMessage({ns:j_,v:x1,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==eM||e.v!==x1||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(zf=new Set(e.owned.filter(t=>typeof t=="string"&&Of.test(t))),typeof e.saved=="string"&&e.saved.length<=_1&&(kf=e.saved),_a=e.store===!0,zc=typeof e.coin=="string"&&Of.test(e.coin)?e.coin:"",Ma==null||Ma(),Ma=null):e.type==="continue"&&La&&Bf?(La=!1,Bf()):e.type==="pause"&&Hf&&Hf())});function tM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ma=()=>{window.clearTimeout(t),e()},ys({type:"hello"})})}const En={ready(){lm||(lm=!0,ys({type:"ready"}))},gameplayStart(){La=!1,ys({type:"gameplayStart"})},gameOver(n,e){La=!e,ys({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Oc=n},owns(n){return zf.has(n)},setOwnedForPreview(n){zf=new Set(n.filter(e=>Of.test(e)))},onContinue(n){Bf=n},onPause(n){Hf=n},hasStore(){return _a},hasContinue(){return _a&&zc!==""},openStore(){_a&&ys({type:"store"})},offerContinue(){_a&&zc&&La&&ys({type:"store",item:zc})},loadSaved(){return kf},save(n){n.length>_1||(kf=n,ys({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Oc,stats:{...Oc.stats},camera:[...Oc.camera]}),writable:!1,configurable:!1});var M1={exports:{}},mi={},S1={exports:{}},w1={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(X,A){var W=X.length;X.push(A);e:for(;0<W;){var Y=W-1>>>1,D=X[Y];if(0<r(D,A))X[Y]=A,X[W]=D,W=Y;else break e}}function t(X){return X.length===0?null:X[0]}function i(X){if(X.length===0)return null;var A=X[0],W=X.pop();if(W!==A){X[0]=W;e:for(var Y=0,D=X.length,ge=D>>>1;Y<ge;){var z=2*(Y+1)-1,ue=X[z],Me=z+1,we=X[Me];if(0>r(ue,W))Me<D&&0>r(we,ue)?(X[Y]=we,X[Me]=W,Y=Me):(X[Y]=ue,X[z]=W,Y=z);else if(Me<D&&0>r(we,W))X[Y]=we,X[Me]=W,Y=Me;else break e}}return A}function r(X,A){var W=X.sortIndex-A.sortIndex;return W!==0?W:X.id-A.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var c=[],l=[],u=1,g=null,f=3,d=!1,m=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(X){for(var A=t(l);A!==null;){if(A.callback===null)i(l);else if(A.startTime<=X)i(l),A.sortIndex=A.expirationTime,e(c,A);else break;A=t(l)}}function M(X){if(x=!1,_(X),!m)if(t(c)!==null)m=!0,V(E);else{var A=t(l);A!==null&&B(M,A.startTime-X)}}function E(X,A){m=!1,x&&(x=!1,h(S),S=-1),d=!0;var W=f;try{for(_(A),g=t(c);g!==null&&(!(g.expirationTime>A)||X&&!P());){var Y=g.callback;if(typeof Y=="function"){g.callback=null,f=g.priorityLevel;var D=Y(g.expirationTime<=A);A=n.unstable_now(),typeof D=="function"?g.callback=D:g===t(c)&&i(c),_(A)}else i(c);g=t(c)}if(g!==null)var ge=!0;else{var z=t(l);z!==null&&B(M,z.startTime-A),ge=!1}return ge}finally{g=null,f=W,d=!1}}var w=!1,y=null,S=-1,C=5,b=-1;function P(){return!(n.unstable_now()-b<C)}function k(){if(y!==null){var X=n.unstable_now();b=X;var A=!0;try{A=y(!0,X)}finally{A?U():(w=!1,y=null)}}else w=!1}var U;if(typeof p=="function")U=function(){p(k)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,q=N.port2;N.port1.onmessage=k,U=function(){q.postMessage(null)}}else U=function(){v(k,0)};function V(X){y=X,w||(w=!0,U())}function B(X,A){S=v(function(){X(n.unstable_now())},A)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(X){X.callback=null},n.unstable_continueExecution=function(){m||d||(m=!0,V(E))},n.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<X?Math.floor(1e3/X):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(c)},n.unstable_next=function(X){switch(f){case 1:case 2:case 3:var A=3;break;default:A=f}var W=f;f=A;try{return X()}finally{f=W}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(X,A){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var W=f;f=X;try{return A()}finally{f=W}},n.unstable_scheduleCallback=function(X,A,W){var Y=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?Y+W:Y):W=Y,X){case 1:var D=-1;break;case 2:D=250;break;case 5:D=1073741823;break;case 4:D=1e4;break;default:D=5e3}return D=W+D,X={id:u++,callback:A,priorityLevel:X,startTime:W,expirationTime:D,sortIndex:-1},W>Y?(X.sortIndex=W,e(l,X),t(c)===null&&X===t(l)&&(x?(h(S),S=-1):x=!0,B(M,W-Y))):(X.sortIndex=D,e(c,X),m||d||(m=!0,V(E))),X},n.unstable_shouldYield=P,n.unstable_wrapCallback=function(X){var A=f;return function(){var W=f;f=A;try{return X.apply(this,arguments)}finally{f=W}}}})(w1);S1.exports=w1;var nM=S1.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iM=Pa,di=nM;function Be(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var E1=new Set,Wa={};function zs(n,e){No(n,e),No(n+"Capture",e)}function No(n,e){for(Wa[n]=e,n=0;n<e.length;n++)E1.add(e[n])}var Mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gf=Object.prototype.hasOwnProperty,rM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,cm={},um={};function sM(n){return Gf.call(um,n)?!0:Gf.call(cm,n)?!1:rM.test(n)?um[n]=!0:(cm[n]=!0,!1)}function oM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function aM(n,e,t,i){if(e===null||typeof e>"u"||oM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function qn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var wn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){wn[n]=new qn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];wn[e]=new qn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){wn[n]=new qn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){wn[n]=new qn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){wn[n]=new qn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){wn[n]=new qn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){wn[n]=new qn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){wn[n]=new qn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){wn[n]=new qn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Up=/[\-:]([a-z])/g;function Fp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Up,Fp);wn[e]=new qn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Up,Fp);wn[e]=new qn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Up,Fp);wn[e]=new qn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){wn[n]=new qn(n,1,!1,n.toLowerCase(),null,!1,!1)});wn.xlinkHref=new qn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){wn[n]=new qn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Op(n,e,t,i){var r=wn.hasOwnProperty(e)?wn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(aM(e,t,r,i)&&(t=null),i||r===null?sM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var br=iM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Pl=Symbol.for("react.element"),co=Symbol.for("react.portal"),uo=Symbol.for("react.fragment"),zp=Symbol.for("react.strict_mode"),Vf=Symbol.for("react.profiler"),T1=Symbol.for("react.provider"),b1=Symbol.for("react.context"),kp=Symbol.for("react.forward_ref"),Wf=Symbol.for("react.suspense"),Xf=Symbol.for("react.suspense_list"),Bp=Symbol.for("react.memo"),Or=Symbol.for("react.lazy"),A1=Symbol.for("react.offscreen"),hm=Symbol.iterator;function ea(n){return n===null||typeof n!="object"?null:(n=hm&&n[hm]||n["@@iterator"],typeof n=="function"?n:null)}var Xt=Object.assign,mh;function Sa(n){if(mh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);mh=e&&e[1]||""}return`
`+mh+n}var gh=!1;function vh(n,e){if(!n||gh)return"";gh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(n,[],e)}else{try{e.call()}catch(l){i=l}n.call(e.prototype)}else{try{throw Error()}catch(l){i=l}n()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var r=l.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var c=`
`+r[o].replace(" at new "," at ");return n.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",n.displayName)),c}while(1<=o&&0<=a);break}}}finally{gh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Sa(n):""}function lM(n){switch(n.tag){case 5:return Sa(n.type);case 16:return Sa("Lazy");case 13:return Sa("Suspense");case 19:return Sa("SuspenseList");case 0:case 2:case 15:return n=vh(n.type,!1),n;case 11:return n=vh(n.type.render,!1),n;case 1:return n=vh(n.type,!0),n;default:return""}}function qf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case uo:return"Fragment";case co:return"Portal";case Vf:return"Profiler";case zp:return"StrictMode";case Wf:return"Suspense";case Xf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case b1:return(n.displayName||"Context")+".Consumer";case T1:return(n._context.displayName||"Context")+".Provider";case kp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Bp:return e=n.displayName||null,e!==null?e:qf(n.type)||"Memo";case Or:e=n._payload,n=n._init;try{return qf(n(e))}catch{}}return null}function cM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return qf(e);case 8:return e===zp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ts(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function R1(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function uM(n){var e=R1(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ll(n){n._valueTracker||(n._valueTracker=uM(n))}function C1(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=R1(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function ru(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Yf(n,e){var t=e.checked;return Xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function fm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=ts(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function P1(n,e){e=e.checked,e!=null&&Op(n,"checked",e,!1)}function $f(n,e){P1(n,e);var t=ts(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Kf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Kf(n,e.type,ts(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function dm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Kf(n,e,t){(e!=="number"||ru(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var wa=Array.isArray;function Eo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ts(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Zf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Be(91));return Xt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function pm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Be(92));if(wa(t)){if(1<t.length)throw Error(Be(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ts(t)}}function L1(n,e){var t=ts(e.value),i=ts(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function mm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function I1(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Jf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?I1(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Il,N1=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Il=Il||document.createElement("div"),Il.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Il.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Xa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ia={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hM=["Webkit","ms","Moz","O"];Object.keys(Ia).forEach(function(n){hM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ia[e]=Ia[n]})});function D1(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ia.hasOwnProperty(n)&&Ia[n]?(""+e).trim():e+"px"}function U1(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=D1(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var fM=Xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qf(n,e){if(e){if(fM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Be(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Be(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Be(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Be(62))}}function jf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ed=null;function Hp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var td=null,To=null,bo=null;function gm(n){if(n=Ml(n)){if(typeof td!="function")throw Error(Be(280));var e=n.stateNode;e&&(e=Ku(e),td(n.stateNode,n.type,e))}}function F1(n){To?bo?bo.push(n):bo=[n]:To=n}function O1(){if(To){var n=To,e=bo;if(bo=To=null,gm(n),e)for(n=0;n<e.length;n++)gm(e[n])}}function z1(n,e){return n(e)}function k1(){}var yh=!1;function B1(n,e,t){if(yh)return n(e,t);yh=!0;try{return z1(n,e,t)}finally{yh=!1,(To!==null||bo!==null)&&(k1(),O1())}}function qa(n,e){var t=n.stateNode;if(t===null)return null;var i=Ku(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Be(231,e,typeof t));return t}var nd=!1;if(Mr)try{var ta={};Object.defineProperty(ta,"passive",{get:function(){nd=!0}}),window.addEventListener("test",ta,ta),window.removeEventListener("test",ta,ta)}catch{nd=!1}function dM(n,e,t,i,r,s,o,a,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(t,l)}catch(u){this.onError(u)}}var Na=!1,su=null,ou=!1,id=null,pM={onError:function(n){Na=!0,su=n}};function mM(n,e,t,i,r,s,o,a,c){Na=!1,su=null,dM.apply(pM,arguments)}function gM(n,e,t,i,r,s,o,a,c){if(mM.apply(this,arguments),Na){if(Na){var l=su;Na=!1,su=null}else throw Error(Be(198));ou||(ou=!0,id=l)}}function ks(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function H1(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function vm(n){if(ks(n)!==n)throw Error(Be(188))}function vM(n){var e=n.alternate;if(!e){if(e=ks(n),e===null)throw Error(Be(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return vm(r),n;if(s===i)return vm(r),e;s=s.sibling}throw Error(Be(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Be(189))}}if(t.alternate!==i)throw Error(Be(190))}if(t.tag!==3)throw Error(Be(188));return t.stateNode.current===t?n:e}function G1(n){return n=vM(n),n!==null?V1(n):null}function V1(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=V1(n);if(e!==null)return e;n=n.sibling}return null}var W1=di.unstable_scheduleCallback,ym=di.unstable_cancelCallback,yM=di.unstable_shouldYield,xM=di.unstable_requestPaint,jt=di.unstable_now,_M=di.unstable_getCurrentPriorityLevel,Gp=di.unstable_ImmediatePriority,X1=di.unstable_UserBlockingPriority,au=di.unstable_NormalPriority,MM=di.unstable_LowPriority,q1=di.unstable_IdlePriority,Xu=null,nr=null;function SM(n){if(nr&&typeof nr.onCommitFiberRoot=="function")try{nr.onCommitFiberRoot(Xu,n,void 0,(n.current.flags&128)===128)}catch{}}var Bi=Math.clz32?Math.clz32:TM,wM=Math.log,EM=Math.LN2;function TM(n){return n>>>=0,n===0?32:31-(wM(n)/EM|0)|0}var Nl=64,Dl=4194304;function Ea(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function lu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Ea(a):(s&=o,s!==0&&(i=Ea(s)))}else o=t&~r,o!==0?i=Ea(o):s!==0&&(i=Ea(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Bi(e),r=1<<t,i|=n[t],e&=~r;return i}function bM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function AM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Bi(s),a=1<<o,c=r[o];c===-1?(!(a&t)||a&i)&&(r[o]=bM(a,e)):c<=e&&(n.expiredLanes|=a),s&=~a}}function rd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Y1(){var n=Nl;return Nl<<=1,!(Nl&4194240)&&(Nl=64),n}function xh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function xl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Bi(e),n[e]=t}function RM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Bi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Vp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Bi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Pt=0;function $1(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var K1,Wp,Z1,J1,Q1,sd=!1,Ul=[],Yr=null,$r=null,Kr=null,Ya=new Map,$a=new Map,Br=[],CM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xm(n,e){switch(n){case"focusin":case"focusout":Yr=null;break;case"dragenter":case"dragleave":$r=null;break;case"mouseover":case"mouseout":Kr=null;break;case"pointerover":case"pointerout":Ya.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$a.delete(e.pointerId)}}function na(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ml(e),e!==null&&Wp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function PM(n,e,t,i,r){switch(e){case"focusin":return Yr=na(Yr,n,e,t,i,r),!0;case"dragenter":return $r=na($r,n,e,t,i,r),!0;case"mouseover":return Kr=na(Kr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ya.set(s,na(Ya.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,$a.set(s,na($a.get(s)||null,n,e,t,i,r)),!0}return!1}function j1(n){var e=ws(n.target);if(e!==null){var t=ks(e);if(t!==null){if(e=t.tag,e===13){if(e=H1(t),e!==null){n.blockedOn=e,Q1(n.priority,function(){Z1(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function kc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=od(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);ed=i,t.target.dispatchEvent(i),ed=null}else return e=Ml(t),e!==null&&Wp(e),n.blockedOn=t,!1;e.shift()}return!0}function _m(n,e,t){kc(n)&&t.delete(e)}function LM(){sd=!1,Yr!==null&&kc(Yr)&&(Yr=null),$r!==null&&kc($r)&&($r=null),Kr!==null&&kc(Kr)&&(Kr=null),Ya.forEach(_m),$a.forEach(_m)}function ia(n,e){n.blockedOn===e&&(n.blockedOn=null,sd||(sd=!0,di.unstable_scheduleCallback(di.unstable_NormalPriority,LM)))}function Ka(n){function e(r){return ia(r,n)}if(0<Ul.length){ia(Ul[0],n);for(var t=1;t<Ul.length;t++){var i=Ul[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Yr!==null&&ia(Yr,n),$r!==null&&ia($r,n),Kr!==null&&ia(Kr,n),Ya.forEach(e),$a.forEach(e),t=0;t<Br.length;t++)i=Br[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Br.length&&(t=Br[0],t.blockedOn===null);)j1(t),t.blockedOn===null&&Br.shift()}var Ao=br.ReactCurrentBatchConfig,cu=!0;function IM(n,e,t,i){var r=Pt,s=Ao.transition;Ao.transition=null;try{Pt=1,Xp(n,e,t,i)}finally{Pt=r,Ao.transition=s}}function NM(n,e,t,i){var r=Pt,s=Ao.transition;Ao.transition=null;try{Pt=4,Xp(n,e,t,i)}finally{Pt=r,Ao.transition=s}}function Xp(n,e,t,i){if(cu){var r=od(n,e,t,i);if(r===null)Ch(n,e,i,uu,t),xm(n,i);else if(PM(r,n,e,t,i))i.stopPropagation();else if(xm(n,i),e&4&&-1<CM.indexOf(n)){for(;r!==null;){var s=Ml(r);if(s!==null&&K1(s),s=od(n,e,t,i),s===null&&Ch(n,e,i,uu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ch(n,e,i,null,t)}}var uu=null;function od(n,e,t,i){if(uu=null,n=Hp(i),n=ws(n),n!==null)if(e=ks(n),e===null)n=null;else if(t=e.tag,t===13){if(n=H1(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return uu=n,null}function ey(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_M()){case Gp:return 1;case X1:return 4;case au:case MM:return 16;case q1:return 536870912;default:return 16}default:return 16}}var Vr=null,qp=null,Bc=null;function ty(){if(Bc)return Bc;var n,e=qp,t=e.length,i,r="value"in Vr?Vr.value:Vr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Bc=r.slice(n,1<i?1-i:void 0)}function Hc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Fl(){return!0}function Mm(){return!1}function gi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Fl:Mm,this.isPropagationStopped=Mm,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),e}var $o={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yp=gi($o),_l=Xt({},$o,{view:0,detail:0}),DM=gi(_l),_h,Mh,ra,qu=Xt({},_l,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$p,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ra&&(ra&&n.type==="mousemove"?(_h=n.screenX-ra.screenX,Mh=n.screenY-ra.screenY):Mh=_h=0,ra=n),_h)},movementY:function(n){return"movementY"in n?n.movementY:Mh}}),Sm=gi(qu),UM=Xt({},qu,{dataTransfer:0}),FM=gi(UM),OM=Xt({},_l,{relatedTarget:0}),Sh=gi(OM),zM=Xt({},$o,{animationName:0,elapsedTime:0,pseudoElement:0}),kM=gi(zM),BM=Xt({},$o,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),HM=gi(BM),GM=Xt({},$o,{data:0}),wm=gi(GM),VM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},WM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},XM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=XM[n])?!!e[n]:!1}function $p(){return qM}var YM=Xt({},_l,{key:function(n){if(n.key){var e=VM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Hc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?WM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$p,charCode:function(n){return n.type==="keypress"?Hc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Hc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),$M=gi(YM),KM=Xt({},qu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Em=gi(KM),ZM=Xt({},_l,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$p}),JM=gi(ZM),QM=Xt({},$o,{propertyName:0,elapsedTime:0,pseudoElement:0}),jM=gi(QM),eS=Xt({},qu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),tS=gi(eS),nS=[9,13,27,32],Kp=Mr&&"CompositionEvent"in window,Da=null;Mr&&"documentMode"in document&&(Da=document.documentMode);var iS=Mr&&"TextEvent"in window&&!Da,ny=Mr&&(!Kp||Da&&8<Da&&11>=Da),Tm=" ",bm=!1;function iy(n,e){switch(n){case"keyup":return nS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ry(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ho=!1;function rS(n,e){switch(n){case"compositionend":return ry(e);case"keypress":return e.which!==32?null:(bm=!0,Tm);case"textInput":return n=e.data,n===Tm&&bm?null:n;default:return null}}function sS(n,e){if(ho)return n==="compositionend"||!Kp&&iy(n,e)?(n=ty(),Bc=qp=Vr=null,ho=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ny&&e.locale!=="ko"?null:e.data;default:return null}}var oS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Am(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!oS[n.type]:e==="textarea"}function sy(n,e,t,i){F1(i),e=hu(e,"onChange"),0<e.length&&(t=new Yp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ua=null,Za=null;function aS(n){gy(n,0)}function Yu(n){var e=mo(n);if(C1(e))return n}function lS(n,e){if(n==="change")return e}var oy=!1;if(Mr){var wh;if(Mr){var Eh="oninput"in document;if(!Eh){var Rm=document.createElement("div");Rm.setAttribute("oninput","return;"),Eh=typeof Rm.oninput=="function"}wh=Eh}else wh=!1;oy=wh&&(!document.documentMode||9<document.documentMode)}function Cm(){Ua&&(Ua.detachEvent("onpropertychange",ay),Za=Ua=null)}function ay(n){if(n.propertyName==="value"&&Yu(Za)){var e=[];sy(e,Za,n,Hp(n)),B1(aS,e)}}function cS(n,e,t){n==="focusin"?(Cm(),Ua=e,Za=t,Ua.attachEvent("onpropertychange",ay)):n==="focusout"&&Cm()}function uS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Yu(Za)}function hS(n,e){if(n==="click")return Yu(e)}function fS(n,e){if(n==="input"||n==="change")return Yu(e)}function dS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Gi=typeof Object.is=="function"?Object.is:dS;function Ja(n,e){if(Gi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Gf.call(e,r)||!Gi(n[r],e[r]))return!1}return!0}function Pm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Lm(n,e){var t=Pm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Pm(t)}}function ly(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?ly(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function cy(){for(var n=window,e=ru();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=ru(n.document)}return e}function Zp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function pS(n){var e=cy(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&ly(t.ownerDocument.documentElement,t)){if(i!==null&&Zp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Lm(t,s);var o=Lm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var mS=Mr&&"documentMode"in document&&11>=document.documentMode,fo=null,ad=null,Fa=null,ld=!1;function Im(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ld||fo==null||fo!==ru(i)||(i=fo,"selectionStart"in i&&Zp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Fa&&Ja(Fa,i)||(Fa=i,i=hu(ad,"onSelect"),0<i.length&&(e=new Yp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=fo)))}function Ol(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var po={animationend:Ol("Animation","AnimationEnd"),animationiteration:Ol("Animation","AnimationIteration"),animationstart:Ol("Animation","AnimationStart"),transitionend:Ol("Transition","TransitionEnd")},Th={},uy={};Mr&&(uy=document.createElement("div").style,"AnimationEvent"in window||(delete po.animationend.animation,delete po.animationiteration.animation,delete po.animationstart.animation),"TransitionEvent"in window||delete po.transitionend.transition);function $u(n){if(Th[n])return Th[n];if(!po[n])return n;var e=po[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in uy)return Th[n]=e[t];return n}var hy=$u("animationend"),fy=$u("animationiteration"),dy=$u("animationstart"),py=$u("transitionend"),my=new Map,Nm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ss(n,e){my.set(n,e),zs(e,[n])}for(var bh=0;bh<Nm.length;bh++){var Ah=Nm[bh],gS=Ah.toLowerCase(),vS=Ah[0].toUpperCase()+Ah.slice(1);ss(gS,"on"+vS)}ss(hy,"onAnimationEnd");ss(fy,"onAnimationIteration");ss(dy,"onAnimationStart");ss("dblclick","onDoubleClick");ss("focusin","onFocus");ss("focusout","onBlur");ss(py,"onTransitionEnd");No("onMouseEnter",["mouseout","mouseover"]);No("onMouseLeave",["mouseout","mouseover"]);No("onPointerEnter",["pointerout","pointerover"]);No("onPointerLeave",["pointerout","pointerover"]);zs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zs("onBeforeInput",["compositionend","keypress","textInput","paste"]);zs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ta));function Dm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,gM(i,e,void 0,n),n.currentTarget=null}function gy(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],c=a.instance,l=a.currentTarget;if(a=a.listener,c!==s&&r.isPropagationStopped())break e;Dm(r,a,l),s=c}else for(o=0;o<i.length;o++){if(a=i[o],c=a.instance,l=a.currentTarget,a=a.listener,c!==s&&r.isPropagationStopped())break e;Dm(r,a,l),s=c}}}if(ou)throw n=id,ou=!1,id=null,n}function Ot(n,e){var t=e[dd];t===void 0&&(t=e[dd]=new Set);var i=n+"__bubble";t.has(i)||(vy(e,n,2,!1),t.add(i))}function Rh(n,e,t){var i=0;e&&(i|=4),vy(t,n,i,e)}var zl="_reactListening"+Math.random().toString(36).slice(2);function Qa(n){if(!n[zl]){n[zl]=!0,E1.forEach(function(t){t!=="selectionchange"&&(yS.has(t)||Rh(t,!1,n),Rh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[zl]||(e[zl]=!0,Rh("selectionchange",!1,e))}}function vy(n,e,t,i){switch(ey(e)){case 1:var r=IM;break;case 4:r=NM;break;default:r=Xp}t=r.bind(null,e,t,n),r=void 0,!nd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Ch(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ws(a),o===null)return;if(c=o.tag,c===5||c===6){i=s=o;continue e}a=a.parentNode}}i=i.return}B1(function(){var l=s,u=Hp(t),g=[];e:{var f=my.get(n);if(f!==void 0){var d=Yp,m=n;switch(n){case"keypress":if(Hc(t)===0)break e;case"keydown":case"keyup":d=$M;break;case"focusin":m="focus",d=Sh;break;case"focusout":m="blur",d=Sh;break;case"beforeblur":case"afterblur":d=Sh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=FM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=JM;break;case hy:case fy:case dy:d=kM;break;case py:d=jM;break;case"scroll":d=DM;break;case"wheel":d=tS;break;case"copy":case"cut":case"paste":d=HM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Em}var x=(e&4)!==0,v=!x&&n==="scroll",h=x?f!==null?f+"Capture":null:f;x=[];for(var p=l,_;p!==null;){_=p;var M=_.stateNode;if(_.tag===5&&M!==null&&(_=M,h!==null&&(M=qa(p,h),M!=null&&x.push(ja(p,M,_)))),v)break;p=p.return}0<x.length&&(f=new d(f,m,null,t,u),g.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",f&&t!==ed&&(m=t.relatedTarget||t.fromElement)&&(ws(m)||m[Sr]))break e;if((d||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,d?(m=t.relatedTarget||t.toElement,d=l,m=m?ws(m):null,m!==null&&(v=ks(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(d=null,m=l),d!==m)){if(x=Sm,M="onMouseLeave",h="onMouseEnter",p="mouse",(n==="pointerout"||n==="pointerover")&&(x=Em,M="onPointerLeave",h="onPointerEnter",p="pointer"),v=d==null?f:mo(d),_=m==null?f:mo(m),f=new x(M,p+"leave",d,t,u),f.target=v,f.relatedTarget=_,M=null,ws(u)===l&&(x=new x(h,p+"enter",m,t,u),x.target=_,x.relatedTarget=v,M=x),v=M,d&&m)t:{for(x=d,h=m,p=0,_=x;_;_=Vs(_))p++;for(_=0,M=h;M;M=Vs(M))_++;for(;0<p-_;)x=Vs(x),p--;for(;0<_-p;)h=Vs(h),_--;for(;p--;){if(x===h||h!==null&&x===h.alternate)break t;x=Vs(x),h=Vs(h)}x=null}else x=null;d!==null&&Um(g,f,d,x,!1),m!==null&&v!==null&&Um(g,v,m,x,!0)}}e:{if(f=l?mo(l):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var E=lS;else if(Am(f))if(oy)E=fS;else{E=uS;var w=cS}else(d=f.nodeName)&&d.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=hS);if(E&&(E=E(n,l))){sy(g,E,t,u);break e}w&&w(n,f,l),n==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&Kf(f,"number",f.value)}switch(w=l?mo(l):window,n){case"focusin":(Am(w)||w.contentEditable==="true")&&(fo=w,ad=l,Fa=null);break;case"focusout":Fa=ad=fo=null;break;case"mousedown":ld=!0;break;case"contextmenu":case"mouseup":case"dragend":ld=!1,Im(g,t,u);break;case"selectionchange":if(mS)break;case"keydown":case"keyup":Im(g,t,u)}var y;if(Kp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else ho?iy(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(ny&&t.locale!=="ko"&&(ho||S!=="onCompositionStart"?S==="onCompositionEnd"&&ho&&(y=ty()):(Vr=u,qp="value"in Vr?Vr.value:Vr.textContent,ho=!0)),w=hu(l,S),0<w.length&&(S=new wm(S,n,null,t,u),g.push({event:S,listeners:w}),y?S.data=y:(y=ry(t),y!==null&&(S.data=y)))),(y=iS?rS(n,t):sS(n,t))&&(l=hu(l,"onBeforeInput"),0<l.length&&(u=new wm("onBeforeInput","beforeinput",null,t,u),g.push({event:u,listeners:l}),u.data=y))}gy(g,e)})}function ja(n,e,t){return{instance:n,listener:e,currentTarget:t}}function hu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=qa(n,t),s!=null&&i.unshift(ja(n,s,r)),s=qa(n,e),s!=null&&i.push(ja(n,s,r))),n=n.return}return i}function Vs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Um(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,c=a.alternate,l=a.stateNode;if(c!==null&&c===i)break;a.tag===5&&l!==null&&(a=l,r?(c=qa(t,s),c!=null&&o.unshift(ja(t,c,a))):r||(c=qa(t,s),c!=null&&o.push(ja(t,c,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var xS=/\r\n?/g,_S=/\u0000|\uFFFD/g;function Fm(n){return(typeof n=="string"?n:""+n).replace(xS,`
`).replace(_S,"")}function kl(n,e,t){if(e=Fm(e),Fm(n)!==e&&t)throw Error(Be(425))}function fu(){}var cd=null,ud=null;function hd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var fd=typeof setTimeout=="function"?setTimeout:void 0,MS=typeof clearTimeout=="function"?clearTimeout:void 0,Om=typeof Promise=="function"?Promise:void 0,SS=typeof queueMicrotask=="function"?queueMicrotask:typeof Om<"u"?function(n){return Om.resolve(null).then(n).catch(wS)}:fd;function wS(n){setTimeout(function(){throw n})}function Ph(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ka(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ka(e)}function Zr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function zm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ko=Math.random().toString(36).slice(2),Zi="__reactFiber$"+Ko,el="__reactProps$"+Ko,Sr="__reactContainer$"+Ko,dd="__reactEvents$"+Ko,ES="__reactListeners$"+Ko,TS="__reactHandles$"+Ko;function ws(n){var e=n[Zi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Sr]||t[Zi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=zm(n);n!==null;){if(t=n[Zi])return t;n=zm(n)}return e}n=t,t=n.parentNode}return null}function Ml(n){return n=n[Zi]||n[Sr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function mo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Be(33))}function Ku(n){return n[el]||null}var pd=[],go=-1;function os(n){return{current:n}}function zt(n){0>go||(n.current=pd[go],pd[go]=null,go--)}function Ut(n,e){go++,pd[go]=n.current,n.current=e}var ns={},Nn=os(ns),jn=os(!1),Cs=ns;function Do(n,e){var t=n.type.contextTypes;if(!t)return ns;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ei(n){return n=n.childContextTypes,n!=null}function du(){zt(jn),zt(Nn)}function km(n,e,t){if(Nn.current!==ns)throw Error(Be(168));Ut(Nn,e),Ut(jn,t)}function yy(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Be(108,cM(n)||"Unknown",r));return Xt({},t,i)}function pu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ns,Cs=Nn.current,Ut(Nn,n),Ut(jn,jn.current),!0}function Bm(n,e,t){var i=n.stateNode;if(!i)throw Error(Be(169));t?(n=yy(n,e,Cs),i.__reactInternalMemoizedMergedChildContext=n,zt(jn),zt(Nn),Ut(Nn,n)):zt(jn),Ut(jn,t)}var dr=null,Zu=!1,Lh=!1;function xy(n){dr===null?dr=[n]:dr.push(n)}function bS(n){Zu=!0,xy(n)}function as(){if(!Lh&&dr!==null){Lh=!0;var n=0,e=Pt;try{var t=dr;for(Pt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}dr=null,Zu=!1}catch(r){throw dr!==null&&(dr=dr.slice(n+1)),W1(Gp,as),r}finally{Pt=e,Lh=!1}}return null}var vo=[],yo=0,mu=null,gu=0,Mi=[],Si=0,Ps=null,mr=1,gr="";function xs(n,e){vo[yo++]=gu,vo[yo++]=mu,mu=n,gu=e}function _y(n,e,t){Mi[Si++]=mr,Mi[Si++]=gr,Mi[Si++]=Ps,Ps=n;var i=mr;n=gr;var r=32-Bi(i)-1;i&=~(1<<r),t+=1;var s=32-Bi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,mr=1<<32-Bi(e)+r|t<<r|i,gr=s+n}else mr=1<<s|t<<r|i,gr=n}function Jp(n){n.return!==null&&(xs(n,1),_y(n,1,0))}function Qp(n){for(;n===mu;)mu=vo[--yo],vo[yo]=null,gu=vo[--yo],vo[yo]=null;for(;n===Ps;)Ps=Mi[--Si],Mi[Si]=null,gr=Mi[--Si],Mi[Si]=null,mr=Mi[--Si],Mi[Si]=null}var fi=null,ui=null,Bt=!1,Fi=null;function My(n,e){var t=Ei(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Hm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,fi=n,ui=Zr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,fi=n,ui=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ps!==null?{id:mr,overflow:gr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ei(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,fi=n,ui=null,!0):!1;default:return!1}}function md(n){return(n.mode&1)!==0&&(n.flags&128)===0}function gd(n){if(Bt){var e=ui;if(e){var t=e;if(!Hm(n,e)){if(md(n))throw Error(Be(418));e=Zr(t.nextSibling);var i=fi;e&&Hm(n,e)?My(i,t):(n.flags=n.flags&-4097|2,Bt=!1,fi=n)}}else{if(md(n))throw Error(Be(418));n.flags=n.flags&-4097|2,Bt=!1,fi=n}}}function Gm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;fi=n}function Bl(n){if(n!==fi)return!1;if(!Bt)return Gm(n),Bt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!hd(n.type,n.memoizedProps)),e&&(e=ui)){if(md(n))throw Sy(),Error(Be(418));for(;e;)My(n,e),e=Zr(e.nextSibling)}if(Gm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Be(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ui=Zr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ui=null}}else ui=fi?Zr(n.stateNode.nextSibling):null;return!0}function Sy(){for(var n=ui;n;)n=Zr(n.nextSibling)}function Uo(){ui=fi=null,Bt=!1}function jp(n){Fi===null?Fi=[n]:Fi.push(n)}var AS=br.ReactCurrentBatchConfig;function sa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Be(309));var i=t.stateNode}if(!i)throw Error(Be(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Be(284));if(!t._owner)throw Error(Be(290,n))}return n}function Hl(n,e){throw n=Object.prototype.toString.call(e),Error(Be(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Vm(n){var e=n._init;return e(n._payload)}function wy(n){function e(h,p){if(n){var _=h.deletions;_===null?(h.deletions=[p],h.flags|=16):_.push(p)}}function t(h,p){if(!n)return null;for(;p!==null;)e(h,p),p=p.sibling;return null}function i(h,p){for(h=new Map;p!==null;)p.key!==null?h.set(p.key,p):h.set(p.index,p),p=p.sibling;return h}function r(h,p){return h=es(h,p),h.index=0,h.sibling=null,h}function s(h,p,_){return h.index=_,n?(_=h.alternate,_!==null?(_=_.index,_<p?(h.flags|=2,p):_):(h.flags|=2,p)):(h.flags|=1048576,p)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,p,_,M){return p===null||p.tag!==6?(p=zh(_,h.mode,M),p.return=h,p):(p=r(p,_),p.return=h,p)}function c(h,p,_,M){var E=_.type;return E===uo?u(h,p,_.props.children,M,_.key):p!==null&&(p.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Or&&Vm(E)===p.type)?(M=r(p,_.props),M.ref=sa(h,p,_),M.return=h,M):(M=$c(_.type,_.key,_.props,null,h.mode,M),M.ref=sa(h,p,_),M.return=h,M)}function l(h,p,_,M){return p===null||p.tag!==4||p.stateNode.containerInfo!==_.containerInfo||p.stateNode.implementation!==_.implementation?(p=kh(_,h.mode,M),p.return=h,p):(p=r(p,_.children||[]),p.return=h,p)}function u(h,p,_,M,E){return p===null||p.tag!==7?(p=As(_,h.mode,M,E),p.return=h,p):(p=r(p,_),p.return=h,p)}function g(h,p,_){if(typeof p=="string"&&p!==""||typeof p=="number")return p=zh(""+p,h.mode,_),p.return=h,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Pl:return _=$c(p.type,p.key,p.props,null,h.mode,_),_.ref=sa(h,null,p),_.return=h,_;case co:return p=kh(p,h.mode,_),p.return=h,p;case Or:var M=p._init;return g(h,M(p._payload),_)}if(wa(p)||ea(p))return p=As(p,h.mode,_,null),p.return=h,p;Hl(h,p)}return null}function f(h,p,_,M){var E=p!==null?p.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return E!==null?null:a(h,p,""+_,M);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Pl:return _.key===E?c(h,p,_,M):null;case co:return _.key===E?l(h,p,_,M):null;case Or:return E=_._init,f(h,p,E(_._payload),M)}if(wa(_)||ea(_))return E!==null?null:u(h,p,_,M,null);Hl(h,_)}return null}function d(h,p,_,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return h=h.get(_)||null,a(p,h,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Pl:return h=h.get(M.key===null?_:M.key)||null,c(p,h,M,E);case co:return h=h.get(M.key===null?_:M.key)||null,l(p,h,M,E);case Or:var w=M._init;return d(h,p,_,w(M._payload),E)}if(wa(M)||ea(M))return h=h.get(_)||null,u(p,h,M,E,null);Hl(p,M)}return null}function m(h,p,_,M){for(var E=null,w=null,y=p,S=p=0,C=null;y!==null&&S<_.length;S++){y.index>S?(C=y,y=null):C=y.sibling;var b=f(h,y,_[S],M);if(b===null){y===null&&(y=C);break}n&&y&&b.alternate===null&&e(h,y),p=s(b,p,S),w===null?E=b:w.sibling=b,w=b,y=C}if(S===_.length)return t(h,y),Bt&&xs(h,S),E;if(y===null){for(;S<_.length;S++)y=g(h,_[S],M),y!==null&&(p=s(y,p,S),w===null?E=y:w.sibling=y,w=y);return Bt&&xs(h,S),E}for(y=i(h,y);S<_.length;S++)C=d(y,h,S,_[S],M),C!==null&&(n&&C.alternate!==null&&y.delete(C.key===null?S:C.key),p=s(C,p,S),w===null?E=C:w.sibling=C,w=C);return n&&y.forEach(function(P){return e(h,P)}),Bt&&xs(h,S),E}function x(h,p,_,M){var E=ea(_);if(typeof E!="function")throw Error(Be(150));if(_=E.call(_),_==null)throw Error(Be(151));for(var w=E=null,y=p,S=p=0,C=null,b=_.next();y!==null&&!b.done;S++,b=_.next()){y.index>S?(C=y,y=null):C=y.sibling;var P=f(h,y,b.value,M);if(P===null){y===null&&(y=C);break}n&&y&&P.alternate===null&&e(h,y),p=s(P,p,S),w===null?E=P:w.sibling=P,w=P,y=C}if(b.done)return t(h,y),Bt&&xs(h,S),E;if(y===null){for(;!b.done;S++,b=_.next())b=g(h,b.value,M),b!==null&&(p=s(b,p,S),w===null?E=b:w.sibling=b,w=b);return Bt&&xs(h,S),E}for(y=i(h,y);!b.done;S++,b=_.next())b=d(y,h,S,b.value,M),b!==null&&(n&&b.alternate!==null&&y.delete(b.key===null?S:b.key),p=s(b,p,S),w===null?E=b:w.sibling=b,w=b);return n&&y.forEach(function(k){return e(h,k)}),Bt&&xs(h,S),E}function v(h,p,_,M){if(typeof _=="object"&&_!==null&&_.type===uo&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Pl:e:{for(var E=_.key,w=p;w!==null;){if(w.key===E){if(E=_.type,E===uo){if(w.tag===7){t(h,w.sibling),p=r(w,_.props.children),p.return=h,h=p;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Or&&Vm(E)===w.type){t(h,w.sibling),p=r(w,_.props),p.ref=sa(h,w,_),p.return=h,h=p;break e}t(h,w);break}else e(h,w);w=w.sibling}_.type===uo?(p=As(_.props.children,h.mode,M,_.key),p.return=h,h=p):(M=$c(_.type,_.key,_.props,null,h.mode,M),M.ref=sa(h,p,_),M.return=h,h=M)}return o(h);case co:e:{for(w=_.key;p!==null;){if(p.key===w)if(p.tag===4&&p.stateNode.containerInfo===_.containerInfo&&p.stateNode.implementation===_.implementation){t(h,p.sibling),p=r(p,_.children||[]),p.return=h,h=p;break e}else{t(h,p);break}else e(h,p);p=p.sibling}p=kh(_,h.mode,M),p.return=h,h=p}return o(h);case Or:return w=_._init,v(h,p,w(_._payload),M)}if(wa(_))return m(h,p,_,M);if(ea(_))return x(h,p,_,M);Hl(h,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,p!==null&&p.tag===6?(t(h,p.sibling),p=r(p,_),p.return=h,h=p):(t(h,p),p=zh(_,h.mode,M),p.return=h,h=p),o(h)):t(h,p)}return v}var Fo=wy(!0),Ey=wy(!1),vu=os(null),yu=null,xo=null,e0=null;function t0(){e0=xo=yu=null}function n0(n){var e=vu.current;zt(vu),n._currentValue=e}function vd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ro(n,e){yu=n,e0=xo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Zn=!0),n.firstContext=null)}function Ai(n){var e=n._currentValue;if(e0!==n)if(n={context:n,memoizedValue:e,next:null},xo===null){if(yu===null)throw Error(Be(308));xo=n,yu.dependencies={lanes:0,firstContext:n}}else xo=xo.next=n;return e}var Es=null;function i0(n){Es===null?Es=[n]:Es.push(n)}function Ty(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,i0(e)):(t.next=r.next,r.next=t),e.interleaved=t,wr(n,i)}function wr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var zr=!1;function r0(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function by(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function yr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Jr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,bt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,wr(n,t)}return r=i.interleaved,r===null?(e.next=e,i0(i)):(e.next=r.next,r.next=e),i.interleaved=e,wr(n,t)}function Gc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Vp(n,t)}}function Wm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function xu(n,e,t,i){var r=n.updateQueue;zr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var c=a,l=c.next;c.next=null,o===null?s=l:o.next=l,o=c;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=l:a.next=l,u.lastBaseUpdate=c))}if(s!==null){var g=r.baseState;o=0,u=l=c=null,a=s;do{var f=a.lane,d=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,x=a;switch(f=e,d=t,x.tag){case 1:if(m=x.payload,typeof m=="function"){g=m.call(d,g,f);break e}g=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,f=typeof m=="function"?m.call(d,g,f):m,f==null)break e;g=Xt({},g,f);break e;case 2:zr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else d={eventTime:d,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(l=u=d,c=g):u=u.next=d,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(c=g),r.baseState=c,r.firstBaseUpdate=l,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Is|=o,n.lanes=o,n.memoizedState=g}}function Xm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Be(191,r));r.call(i)}}}var Sl={},ir=os(Sl),tl=os(Sl),nl=os(Sl);function Ts(n){if(n===Sl)throw Error(Be(174));return n}function s0(n,e){switch(Ut(nl,e),Ut(tl,n),Ut(ir,Sl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Jf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Jf(e,n)}zt(ir),Ut(ir,e)}function Oo(){zt(ir),zt(tl),zt(nl)}function Ay(n){Ts(nl.current);var e=Ts(ir.current),t=Jf(e,n.type);e!==t&&(Ut(tl,n),Ut(ir,t))}function o0(n){tl.current===n&&(zt(ir),zt(tl))}var Ht=os(0);function _u(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ih=[];function a0(){for(var n=0;n<Ih.length;n++)Ih[n]._workInProgressVersionPrimary=null;Ih.length=0}var Vc=br.ReactCurrentDispatcher,Nh=br.ReactCurrentBatchConfig,Ls=0,Wt=null,cn=null,mn=null,Mu=!1,Oa=!1,il=0,RS=0;function Tn(){throw Error(Be(321))}function l0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Gi(n[t],e[t]))return!1;return!0}function c0(n,e,t,i,r,s){if(Ls=s,Wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Vc.current=n===null||n.memoizedState===null?IS:NS,n=t(i,r),Oa){s=0;do{if(Oa=!1,il=0,25<=s)throw Error(Be(301));s+=1,mn=cn=null,e.updateQueue=null,Vc.current=DS,n=t(i,r)}while(Oa)}if(Vc.current=Su,e=cn!==null&&cn.next!==null,Ls=0,mn=cn=Wt=null,Mu=!1,e)throw Error(Be(300));return n}function u0(){var n=il!==0;return il=0,n}function $i(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?Wt.memoizedState=mn=n:mn=mn.next=n,mn}function Ri(){if(cn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=cn.next;var e=mn===null?Wt.memoizedState:mn.next;if(e!==null)mn=e,cn=n;else{if(n===null)throw Error(Be(310));cn=n,n={memoizedState:cn.memoizedState,baseState:cn.baseState,baseQueue:cn.baseQueue,queue:cn.queue,next:null},mn===null?Wt.memoizedState=mn=n:mn=mn.next=n}return mn}function rl(n,e){return typeof e=="function"?e(n):e}function Dh(n){var e=Ri(),t=e.queue;if(t===null)throw Error(Be(311));t.lastRenderedReducer=n;var i=cn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,c=null,l=s;do{var u=l.lane;if((Ls&u)===u)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:n(i,l.action);else{var g={lane:u,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(a=c=g,o=i):c=c.next=g,Wt.lanes|=u,Is|=u}l=l.next}while(l!==null&&l!==s);c===null?o=i:c.next=a,Gi(i,e.memoizedState)||(Zn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Wt.lanes|=s,Is|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Uh(n){var e=Ri(),t=e.queue;if(t===null)throw Error(Be(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Gi(s,e.memoizedState)||(Zn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Ry(){}function Cy(n,e){var t=Wt,i=Ri(),r=e(),s=!Gi(i.memoizedState,r);if(s&&(i.memoizedState=r,Zn=!0),i=i.queue,h0(Iy.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||mn!==null&&mn.memoizedState.tag&1){if(t.flags|=2048,sl(9,Ly.bind(null,t,i,r,e),void 0,null),vn===null)throw Error(Be(349));Ls&30||Py(t,e,r)}return r}function Py(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Ly(n,e,t,i){e.value=t,e.getSnapshot=i,Ny(e)&&Dy(n)}function Iy(n,e,t){return t(function(){Ny(e)&&Dy(n)})}function Ny(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Gi(n,t)}catch{return!0}}function Dy(n){var e=wr(n,1);e!==null&&Hi(e,n,1,-1)}function qm(n){var e=$i();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:rl,lastRenderedState:n},e.queue=n,n=n.dispatch=LS.bind(null,Wt,n),[e.memoizedState,n]}function sl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Uy(){return Ri().memoizedState}function Wc(n,e,t,i){var r=$i();Wt.flags|=n,r.memoizedState=sl(1|e,t,void 0,i===void 0?null:i)}function Ju(n,e,t,i){var r=Ri();i=i===void 0?null:i;var s=void 0;if(cn!==null){var o=cn.memoizedState;if(s=o.destroy,i!==null&&l0(i,o.deps)){r.memoizedState=sl(e,t,s,i);return}}Wt.flags|=n,r.memoizedState=sl(1|e,t,s,i)}function Ym(n,e){return Wc(8390656,8,n,e)}function h0(n,e){return Ju(2048,8,n,e)}function Fy(n,e){return Ju(4,2,n,e)}function Oy(n,e){return Ju(4,4,n,e)}function zy(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function ky(n,e,t){return t=t!=null?t.concat([n]):null,Ju(4,4,zy.bind(null,e,n),t)}function f0(){}function By(n,e){var t=Ri();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&l0(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Hy(n,e){var t=Ri();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&l0(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Gy(n,e,t){return Ls&21?(Gi(t,e)||(t=Y1(),Wt.lanes|=t,Is|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Zn=!0),n.memoizedState=t)}function CS(n,e){var t=Pt;Pt=t!==0&&4>t?t:4,n(!0);var i=Nh.transition;Nh.transition={};try{n(!1),e()}finally{Pt=t,Nh.transition=i}}function Vy(){return Ri().memoizedState}function PS(n,e,t){var i=jr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Wy(n))Xy(e,t);else if(t=Ty(n,e,t,i),t!==null){var r=Gn();Hi(t,n,i,r),qy(t,e,i)}}function LS(n,e,t){var i=jr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Wy(n))Xy(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Gi(a,o)){var c=e.interleaved;c===null?(r.next=r,i0(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}t=Ty(n,e,r,i),t!==null&&(r=Gn(),Hi(t,n,i,r),qy(t,e,i))}}function Wy(n){var e=n.alternate;return n===Wt||e!==null&&e===Wt}function Xy(n,e){Oa=Mu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function qy(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Vp(n,t)}}var Su={readContext:Ai,useCallback:Tn,useContext:Tn,useEffect:Tn,useImperativeHandle:Tn,useInsertionEffect:Tn,useLayoutEffect:Tn,useMemo:Tn,useReducer:Tn,useRef:Tn,useState:Tn,useDebugValue:Tn,useDeferredValue:Tn,useTransition:Tn,useMutableSource:Tn,useSyncExternalStore:Tn,useId:Tn,unstable_isNewReconciler:!1},IS={readContext:Ai,useCallback:function(n,e){return $i().memoizedState=[n,e===void 0?null:e],n},useContext:Ai,useEffect:Ym,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Wc(4194308,4,zy.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Wc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Wc(4,2,n,e)},useMemo:function(n,e){var t=$i();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=$i();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=PS.bind(null,Wt,n),[i.memoizedState,n]},useRef:function(n){var e=$i();return n={current:n},e.memoizedState=n},useState:qm,useDebugValue:f0,useDeferredValue:function(n){return $i().memoizedState=n},useTransition:function(){var n=qm(!1),e=n[0];return n=CS.bind(null,n[1]),$i().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Wt,r=$i();if(Bt){if(t===void 0)throw Error(Be(407));t=t()}else{if(t=e(),vn===null)throw Error(Be(349));Ls&30||Py(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Ym(Iy.bind(null,i,s,n),[n]),i.flags|=2048,sl(9,Ly.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=$i(),e=vn.identifierPrefix;if(Bt){var t=gr,i=mr;t=(i&~(1<<32-Bi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=il++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=RS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},NS={readContext:Ai,useCallback:By,useContext:Ai,useEffect:h0,useImperativeHandle:ky,useInsertionEffect:Fy,useLayoutEffect:Oy,useMemo:Hy,useReducer:Dh,useRef:Uy,useState:function(){return Dh(rl)},useDebugValue:f0,useDeferredValue:function(n){var e=Ri();return Gy(e,cn.memoizedState,n)},useTransition:function(){var n=Dh(rl)[0],e=Ri().memoizedState;return[n,e]},useMutableSource:Ry,useSyncExternalStore:Cy,useId:Vy,unstable_isNewReconciler:!1},DS={readContext:Ai,useCallback:By,useContext:Ai,useEffect:h0,useImperativeHandle:ky,useInsertionEffect:Fy,useLayoutEffect:Oy,useMemo:Hy,useReducer:Uh,useRef:Uy,useState:function(){return Uh(rl)},useDebugValue:f0,useDeferredValue:function(n){var e=Ri();return cn===null?e.memoizedState=n:Gy(e,cn.memoizedState,n)},useTransition:function(){var n=Uh(rl)[0],e=Ri().memoizedState;return[n,e]},useMutableSource:Ry,useSyncExternalStore:Cy,useId:Vy,unstable_isNewReconciler:!1};function Di(n,e){if(n&&n.defaultProps){e=Xt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function yd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Xt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Qu={isMounted:function(n){return(n=n._reactInternals)?ks(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Gn(),r=jr(n),s=yr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Jr(n,s,r),e!==null&&(Hi(e,n,r,i),Gc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Gn(),r=jr(n),s=yr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Jr(n,s,r),e!==null&&(Hi(e,n,r,i),Gc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Gn(),i=jr(n),r=yr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Jr(n,r,i),e!==null&&(Hi(e,n,i,t),Gc(e,n,i))}};function $m(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ja(t,i)||!Ja(r,s):!0}function Yy(n,e,t){var i=!1,r=ns,s=e.contextType;return typeof s=="object"&&s!==null?s=Ai(s):(r=ei(e)?Cs:Nn.current,i=e.contextTypes,s=(i=i!=null)?Do(n,r):ns),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Qu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Km(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Qu.enqueueReplaceState(e,e.state,null)}function xd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},r0(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ai(s):(s=ei(e)?Cs:Nn.current,r.context=Do(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(yd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Qu.enqueueReplaceState(r,r.state,null),xu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function zo(n,e){try{var t="",i=e;do t+=lM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Fh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function _d(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var US=typeof WeakMap=="function"?WeakMap:Map;function $y(n,e,t){t=yr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Eu||(Eu=!0,Pd=i),_d(n,e)},t}function Ky(n,e,t){t=yr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){_d(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){_d(n,e),typeof i!="function"&&(Qr===null?Qr=new Set([this]):Qr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Zm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new US;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=KS.bind(null,n,e,t),e.then(n,n))}function Jm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Qm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=yr(-1,1),e.tag=2,Jr(t,e,1))),t.lanes|=1),n)}var FS=br.ReactCurrentOwner,Zn=!1;function Bn(n,e,t,i){e.child=n===null?Ey(e,null,t,i):Fo(e,n.child,t,i)}function jm(n,e,t,i,r){t=t.render;var s=e.ref;return Ro(e,r),i=c0(n,e,t,i,s,r),t=u0(),n!==null&&!Zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Er(n,e,r)):(Bt&&t&&Jp(e),e.flags|=1,Bn(n,e,i,r),e.child)}function eg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!_0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Zy(n,e,s,i,r)):(n=$c(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ja,t(o,i)&&n.ref===e.ref)return Er(n,e,r)}return e.flags|=1,n=es(s,i),n.ref=e.ref,n.return=e,e.child=n}function Zy(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ja(s,i)&&n.ref===e.ref)if(Zn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Zn=!0);else return e.lanes=n.lanes,Er(n,e,r)}return Md(n,e,t,i,r)}function Jy(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(Mo,ai),ai|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ut(Mo,ai),ai|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ut(Mo,ai),ai|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ut(Mo,ai),ai|=i;return Bn(n,e,r,t),e.child}function Qy(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Md(n,e,t,i,r){var s=ei(t)?Cs:Nn.current;return s=Do(e,s),Ro(e,r),t=c0(n,e,t,i,s,r),i=u0(),n!==null&&!Zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Er(n,e,r)):(Bt&&i&&Jp(e),e.flags|=1,Bn(n,e,t,r),e.child)}function tg(n,e,t,i,r){if(ei(t)){var s=!0;pu(e)}else s=!1;if(Ro(e,r),e.stateNode===null)Xc(n,e),Yy(e,t,i),xd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,l=t.contextType;typeof l=="object"&&l!==null?l=Ai(l):(l=ei(t)?Cs:Nn.current,l=Do(e,l));var u=t.getDerivedStateFromProps,g=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";g||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||c!==l)&&Km(e,o,i,l),zr=!1;var f=e.memoizedState;o.state=f,xu(e,i,o,r),c=e.memoizedState,a!==i||f!==c||jn.current||zr?(typeof u=="function"&&(yd(e,t,u,i),c=e.memoizedState),(a=zr||$m(e,t,a,i,f,c,l))?(g||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=l,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,by(n,e),a=e.memoizedProps,l=e.type===e.elementType?a:Di(e.type,a),o.props=l,g=e.pendingProps,f=o.context,c=t.contextType,typeof c=="object"&&c!==null?c=Ai(c):(c=ei(t)?Cs:Nn.current,c=Do(e,c));var d=t.getDerivedStateFromProps;(u=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==g||f!==c)&&Km(e,o,i,c),zr=!1,f=e.memoizedState,o.state=f,xu(e,i,o,r);var m=e.memoizedState;a!==g||f!==m||jn.current||zr?(typeof d=="function"&&(yd(e,t,d,i),m=e.memoizedState),(l=zr||$m(e,t,l,i,f,m,c)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=c,i=l):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Sd(n,e,t,i,s,r)}function Sd(n,e,t,i,r,s){Qy(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Bm(e,t,!1),Er(n,e,s);i=e.stateNode,FS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Fo(e,n.child,null,s),e.child=Fo(e,null,a,s)):Bn(n,e,a,s),e.memoizedState=i.state,r&&Bm(e,t,!0),e.child}function jy(n){var e=n.stateNode;e.pendingContext?km(n,e.pendingContext,e.pendingContext!==e.context):e.context&&km(n,e.context,!1),s0(n,e.containerInfo)}function ng(n,e,t,i,r){return Uo(),jp(r),e.flags|=256,Bn(n,e,t,i),e.child}var wd={dehydrated:null,treeContext:null,retryLane:0};function Ed(n){return{baseLanes:n,cachePool:null,transitions:null}}function ex(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ut(Ht,r&1),n===null)return gd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=th(o,i,0,null),n=As(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Ed(t),e.memoizedState=wd,n):d0(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return OS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=es(r,c),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=es(a,s):(s=As(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Ed(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=wd,i}return s=n.child,n=s.sibling,i=es(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function d0(n,e){return e=th({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Gl(n,e,t,i){return i!==null&&jp(i),Fo(e,n.child,null,t),n=d0(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function OS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Fh(Error(Be(422))),Gl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=th({mode:"visible",children:i.children},r,0,null),s=As(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Fo(e,n.child,null,o),e.child.memoizedState=Ed(o),e.memoizedState=wd,s);if(!(e.mode&1))return Gl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Be(419)),i=Fh(s,i,void 0),Gl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Zn||a){if(i=vn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,wr(n,r),Hi(i,n,r,-1))}return x0(),i=Fh(Error(Be(421))),Gl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=ZS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ui=Zr(r.nextSibling),fi=e,Bt=!0,Fi=null,n!==null&&(Mi[Si++]=mr,Mi[Si++]=gr,Mi[Si++]=Ps,mr=n.id,gr=n.overflow,Ps=e),e=d0(e,i.children),e.flags|=4096,e)}function ig(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),vd(n.return,e,t)}function Oh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function tx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Bn(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ig(n,t,e);else if(n.tag===19)ig(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ut(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&_u(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Oh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&_u(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Oh(e,!0,t,null,s);break;case"together":Oh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Xc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Er(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Is|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Be(153));if(e.child!==null){for(n=e.child,t=es(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=es(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function zS(n,e,t){switch(e.tag){case 3:jy(e),Uo();break;case 5:Ay(e);break;case 1:ei(e.type)&&pu(e);break;case 4:s0(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ut(vu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ut(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?ex(n,e,t):(Ut(Ht,Ht.current&1),n=Er(n,e,t),n!==null?n.sibling:null);Ut(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return tx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ut(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,Jy(n,e,t)}return Er(n,e,t)}var nx,Td,ix,rx;nx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Td=function(){};ix=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Ts(ir.current);var s=null;switch(t){case"input":r=Yf(n,r),i=Yf(n,i),s=[];break;case"select":r=Xt({},r,{value:void 0}),i=Xt({},i,{value:void 0}),s=[];break;case"textarea":r=Zf(n,r),i=Zf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=fu)}Qf(t,i);var o;t=null;for(l in r)if(!i.hasOwnProperty(l)&&r.hasOwnProperty(l)&&r[l]!=null)if(l==="style"){var a=r[l];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Wa.hasOwnProperty(l)?s||(s=[]):(s=s||[]).push(l,null));for(l in i){var c=i[l];if(a=r!=null?r[l]:void 0,i.hasOwnProperty(l)&&c!==a&&(c!=null||a!=null))if(l==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(t||(t={}),t[o]=c[o])}else t||(s||(s=[]),s.push(l,t)),t=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(s=s||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(Wa.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&Ot("scroll",n),s||a===c||(s=[])):(s=s||[]).push(l,c))}t&&(s=s||[]).push("style",t);var l=s;(e.updateQueue=l)&&(e.flags|=4)}};rx=function(n,e,t,i){t!==i&&(e.flags|=4)};function oa(n,e){if(!Bt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function bn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function kS(n,e,t){var i=e.pendingProps;switch(Qp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(e),null;case 1:return ei(e.type)&&du(),bn(e),null;case 3:return i=e.stateNode,Oo(),zt(jn),zt(Nn),a0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Bl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Fi!==null&&(Nd(Fi),Fi=null))),Td(n,e),bn(e),null;case 5:o0(e);var r=Ts(nl.current);if(t=e.type,n!==null&&e.stateNode!=null)ix(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Be(166));return bn(e),null}if(n=Ts(ir.current),Bl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Zi]=e,i[el]=s,n=(e.mode&1)!==0,t){case"dialog":Ot("cancel",i),Ot("close",i);break;case"iframe":case"object":case"embed":Ot("load",i);break;case"video":case"audio":for(r=0;r<Ta.length;r++)Ot(Ta[r],i);break;case"source":Ot("error",i);break;case"img":case"image":case"link":Ot("error",i),Ot("load",i);break;case"details":Ot("toggle",i);break;case"input":fm(i,s),Ot("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ot("invalid",i);break;case"textarea":pm(i,s),Ot("invalid",i)}Qf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&kl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&kl(i.textContent,a,n),r=["children",""+a]):Wa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ot("scroll",i)}switch(t){case"input":Ll(i),dm(i,s,!0);break;case"textarea":Ll(i),mm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=fu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=I1(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Zi]=e,n[el]=i,nx(n,e,!1,!1),e.stateNode=n;e:{switch(o=jf(t,i),t){case"dialog":Ot("cancel",n),Ot("close",n),r=i;break;case"iframe":case"object":case"embed":Ot("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ta.length;r++)Ot(Ta[r],n);r=i;break;case"source":Ot("error",n),r=i;break;case"img":case"image":case"link":Ot("error",n),Ot("load",n),r=i;break;case"details":Ot("toggle",n),r=i;break;case"input":fm(n,i),r=Yf(n,i),Ot("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Xt({},i,{value:void 0}),Ot("invalid",n);break;case"textarea":pm(n,i),r=Zf(n,i),Ot("invalid",n);break;default:r=i}Qf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var c=a[s];s==="style"?U1(n,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&N1(n,c)):s==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&Xa(n,c):typeof c=="number"&&Xa(n,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Wa.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Ot("scroll",n):c!=null&&Op(n,s,c,o))}switch(t){case"input":Ll(n),dm(n,i,!1);break;case"textarea":Ll(n),mm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+ts(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Eo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Eo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=fu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return bn(e),null;case 6:if(n&&e.stateNode!=null)rx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Be(166));if(t=Ts(nl.current),Ts(ir.current),Bl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Zi]=e,(s=i.nodeValue!==t)&&(n=fi,n!==null))switch(n.tag){case 3:kl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&kl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Zi]=e,e.stateNode=i}return bn(e),null;case 13:if(zt(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&ui!==null&&e.mode&1&&!(e.flags&128))Sy(),Uo(),e.flags|=98560,s=!1;else if(s=Bl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Be(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Be(317));s[Zi]=e}else Uo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;bn(e),s=!1}else Fi!==null&&(Nd(Fi),Fi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?un===0&&(un=3):x0())),e.updateQueue!==null&&(e.flags|=4),bn(e),null);case 4:return Oo(),Td(n,e),n===null&&Qa(e.stateNode.containerInfo),bn(e),null;case 10:return n0(e.type._context),bn(e),null;case 17:return ei(e.type)&&du(),bn(e),null;case 19:if(zt(Ht),s=e.memoizedState,s===null)return bn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)oa(s,!1);else{if(un!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=_u(n),o!==null){for(e.flags|=128,oa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ut(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&jt()>ko&&(e.flags|=128,i=!0,oa(s,!1),e.lanes=4194304)}else{if(!i)if(n=_u(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),oa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Bt)return bn(e),null}else 2*jt()-s.renderingStartTime>ko&&t!==1073741824&&(e.flags|=128,i=!0,oa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=jt(),e.sibling=null,t=Ht.current,Ut(Ht,i?t&1|2:t&1),e):(bn(e),null);case 22:case 23:return y0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ai&1073741824&&(bn(e),e.subtreeFlags&6&&(e.flags|=8192)):bn(e),null;case 24:return null;case 25:return null}throw Error(Be(156,e.tag))}function BS(n,e){switch(Qp(e),e.tag){case 1:return ei(e.type)&&du(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Oo(),zt(jn),zt(Nn),a0(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return o0(e),null;case 13:if(zt(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Be(340));Uo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return zt(Ht),null;case 4:return Oo(),null;case 10:return n0(e.type._context),null;case 22:case 23:return y0(),null;case 24:return null;default:return null}}var Vl=!1,Pn=!1,HS=typeof WeakSet=="function"?WeakSet:Set,rt=null;function _o(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Yt(n,e,i)}else t.current=null}function bd(n,e,t){try{t()}catch(i){Yt(n,e,i)}}var rg=!1;function GS(n,e){if(cd=cu,n=cy(),Zp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,c=-1,l=0,u=0,g=n,f=null;t:for(;;){for(var d;g!==t||r!==0&&g.nodeType!==3||(a=o+r),g!==s||i!==0&&g.nodeType!==3||(c=o+i),g.nodeType===3&&(o+=g.nodeValue.length),(d=g.firstChild)!==null;)f=g,g=d;for(;;){if(g===n)break t;if(f===t&&++l===r&&(a=o),f===s&&++u===i&&(c=o),(d=g.nextSibling)!==null)break;g=f,f=g.parentNode}g=d}t=a===-1||c===-1?null:{start:a,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(ud={focusedElem:n,selectionRange:t},cu=!1,rt=e;rt!==null;)if(e=rt,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,rt=n;else for(;rt!==null;){e=rt;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,v=m.memoizedState,h=e.stateNode,p=h.getSnapshotBeforeUpdate(e.elementType===e.type?x:Di(e.type,x),v);h.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Be(163))}}catch(M){Yt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,rt=n;break}rt=e.return}return m=rg,rg=!1,m}function za(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&bd(e,t,s)}r=r.next}while(r!==i)}}function ju(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Ad(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function sx(n){var e=n.alternate;e!==null&&(n.alternate=null,sx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Zi],delete e[el],delete e[dd],delete e[ES],delete e[TS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ox(n){return n.tag===5||n.tag===3||n.tag===4}function sg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||ox(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Rd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=fu));else if(i!==4&&(n=n.child,n!==null))for(Rd(n,e,t),n=n.sibling;n!==null;)Rd(n,e,t),n=n.sibling}function Cd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Cd(n,e,t),n=n.sibling;n!==null;)Cd(n,e,t),n=n.sibling}var _n=null,Ui=!1;function Cr(n,e,t){for(t=t.child;t!==null;)ax(n,e,t),t=t.sibling}function ax(n,e,t){if(nr&&typeof nr.onCommitFiberUnmount=="function")try{nr.onCommitFiberUnmount(Xu,t)}catch{}switch(t.tag){case 5:Pn||_o(t,e);case 6:var i=_n,r=Ui;_n=null,Cr(n,e,t),_n=i,Ui=r,_n!==null&&(Ui?(n=_n,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):_n.removeChild(t.stateNode));break;case 18:_n!==null&&(Ui?(n=_n,t=t.stateNode,n.nodeType===8?Ph(n.parentNode,t):n.nodeType===1&&Ph(n,t),Ka(n)):Ph(_n,t.stateNode));break;case 4:i=_n,r=Ui,_n=t.stateNode.containerInfo,Ui=!0,Cr(n,e,t),_n=i,Ui=r;break;case 0:case 11:case 14:case 15:if(!Pn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&bd(t,e,o),r=r.next}while(r!==i)}Cr(n,e,t);break;case 1:if(!Pn&&(_o(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Yt(t,e,a)}Cr(n,e,t);break;case 21:Cr(n,e,t);break;case 22:t.mode&1?(Pn=(i=Pn)||t.memoizedState!==null,Cr(n,e,t),Pn=i):Cr(n,e,t);break;default:Cr(n,e,t)}}function og(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new HS),e.forEach(function(i){var r=JS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Pi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:_n=a.stateNode,Ui=!1;break e;case 3:_n=a.stateNode.containerInfo,Ui=!0;break e;case 4:_n=a.stateNode.containerInfo,Ui=!0;break e}a=a.return}if(_n===null)throw Error(Be(160));ax(s,o,r),_n=null,Ui=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(l){Yt(r,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)lx(e,n),e=e.sibling}function lx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Pi(e,n),Xi(n),i&4){try{za(3,n,n.return),ju(3,n)}catch(x){Yt(n,n.return,x)}try{za(5,n,n.return)}catch(x){Yt(n,n.return,x)}}break;case 1:Pi(e,n),Xi(n),i&512&&t!==null&&_o(t,t.return);break;case 5:if(Pi(e,n),Xi(n),i&512&&t!==null&&_o(t,t.return),n.flags&32){var r=n.stateNode;try{Xa(r,"")}catch(x){Yt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,c=n.updateQueue;if(n.updateQueue=null,c!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&P1(r,s),jf(a,o);var l=jf(a,s);for(o=0;o<c.length;o+=2){var u=c[o],g=c[o+1];u==="style"?U1(r,g):u==="dangerouslySetInnerHTML"?N1(r,g):u==="children"?Xa(r,g):Op(r,u,g,l)}switch(a){case"input":$f(r,s);break;case"textarea":L1(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?Eo(r,!!s.multiple,d,!1):f!==!!s.multiple&&(s.defaultValue!=null?Eo(r,!!s.multiple,s.defaultValue,!0):Eo(r,!!s.multiple,s.multiple?[]:"",!1))}r[el]=s}catch(x){Yt(n,n.return,x)}}break;case 6:if(Pi(e,n),Xi(n),i&4){if(n.stateNode===null)throw Error(Be(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Yt(n,n.return,x)}}break;case 3:if(Pi(e,n),Xi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ka(e.containerInfo)}catch(x){Yt(n,n.return,x)}break;case 4:Pi(e,n),Xi(n);break;case 13:Pi(e,n),Xi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(g0=jt())),i&4&&og(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Pn=(l=Pn)||u,Pi(e,n),Pn=l):Pi(e,n),Xi(n),i&8192){if(l=n.memoizedState!==null,(n.stateNode.isHidden=l)&&!u&&n.mode&1)for(rt=n,u=n.child;u!==null;){for(g=rt=u;rt!==null;){switch(f=rt,d=f.child,f.tag){case 0:case 11:case 14:case 15:za(4,f,f.return);break;case 1:_o(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){Yt(i,t,x)}}break;case 5:_o(f,f.return);break;case 22:if(f.memoizedState!==null){lg(g);continue}}d!==null?(d.return=f,rt=d):lg(g)}u=u.sibling}e:for(u=null,g=n;;){if(g.tag===5){if(u===null){u=g;try{r=g.stateNode,l?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=g.stateNode,c=g.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=D1("display",o))}catch(x){Yt(n,n.return,x)}}}else if(g.tag===6){if(u===null)try{g.stateNode.nodeValue=l?"":g.memoizedProps}catch(x){Yt(n,n.return,x)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===n)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break e;for(;g.sibling===null;){if(g.return===null||g.return===n)break e;u===g&&(u=null),g=g.return}u===g&&(u=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:Pi(e,n),Xi(n),i&4&&og(n);break;case 21:break;default:Pi(e,n),Xi(n)}}function Xi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(ox(t)){var i=t;break e}t=t.return}throw Error(Be(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Xa(r,""),i.flags&=-33);var s=sg(n);Cd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=sg(n);Rd(n,a,o);break;default:throw Error(Be(161))}}catch(c){Yt(n,n.return,c)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function VS(n,e,t){rt=n,cx(n)}function cx(n,e,t){for(var i=(n.mode&1)!==0;rt!==null;){var r=rt,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Vl;if(!o){var a=r.alternate,c=a!==null&&a.memoizedState!==null||Pn;a=Vl;var l=Pn;if(Vl=o,(Pn=c)&&!l)for(rt=r;rt!==null;)o=rt,c=o.child,o.tag===22&&o.memoizedState!==null?cg(r):c!==null?(c.return=o,rt=c):cg(r);for(;s!==null;)rt=s,cx(s),s=s.sibling;rt=r,Vl=a,Pn=l}ag(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,rt=s):ag(n)}}function ag(n){for(;rt!==null;){var e=rt;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Pn||ju(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Pn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Di(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Xm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Xm(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var u=l.memoizedState;if(u!==null){var g=u.dehydrated;g!==null&&Ka(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Be(163))}Pn||e.flags&512&&Ad(e)}catch(f){Yt(e,e.return,f)}}if(e===n){rt=null;break}if(t=e.sibling,t!==null){t.return=e.return,rt=t;break}rt=e.return}}function lg(n){for(;rt!==null;){var e=rt;if(e===n){rt=null;break}var t=e.sibling;if(t!==null){t.return=e.return,rt=t;break}rt=e.return}}function cg(n){for(;rt!==null;){var e=rt;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{ju(4,e)}catch(c){Yt(e,t,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Yt(e,r,c)}}var s=e.return;try{Ad(e)}catch(c){Yt(e,s,c)}break;case 5:var o=e.return;try{Ad(e)}catch(c){Yt(e,o,c)}}}catch(c){Yt(e,e.return,c)}if(e===n){rt=null;break}var a=e.sibling;if(a!==null){a.return=e.return,rt=a;break}rt=e.return}}var WS=Math.ceil,wu=br.ReactCurrentDispatcher,p0=br.ReactCurrentOwner,Ti=br.ReactCurrentBatchConfig,bt=0,vn=null,on=null,Sn=0,ai=0,Mo=os(0),un=0,ol=null,Is=0,eh=0,m0=0,ka=null,$n=null,g0=0,ko=1/0,fr=null,Eu=!1,Pd=null,Qr=null,Wl=!1,Wr=null,Tu=0,Ba=0,Ld=null,qc=-1,Yc=0;function Gn(){return bt&6?jt():qc!==-1?qc:qc=jt()}function jr(n){return n.mode&1?bt&2&&Sn!==0?Sn&-Sn:AS.transition!==null?(Yc===0&&(Yc=Y1()),Yc):(n=Pt,n!==0||(n=window.event,n=n===void 0?16:ey(n.type)),n):1}function Hi(n,e,t,i){if(50<Ba)throw Ba=0,Ld=null,Error(Be(185));xl(n,t,i),(!(bt&2)||n!==vn)&&(n===vn&&(!(bt&2)&&(eh|=t),un===4&&Hr(n,Sn)),ti(n,i),t===1&&bt===0&&!(e.mode&1)&&(ko=jt()+500,Zu&&as()))}function ti(n,e){var t=n.callbackNode;AM(n,e);var i=lu(n,n===vn?Sn:0);if(i===0)t!==null&&ym(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&ym(t),e===1)n.tag===0?bS(ug.bind(null,n)):xy(ug.bind(null,n)),SS(function(){!(bt&6)&&as()}),t=null;else{switch($1(i)){case 1:t=Gp;break;case 4:t=X1;break;case 16:t=au;break;case 536870912:t=q1;break;default:t=au}t=vx(t,ux.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function ux(n,e){if(qc=-1,Yc=0,bt&6)throw Error(Be(327));var t=n.callbackNode;if(Co()&&n.callbackNode!==t)return null;var i=lu(n,n===vn?Sn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=bu(n,i);else{e=i;var r=bt;bt|=2;var s=fx();(vn!==n||Sn!==e)&&(fr=null,ko=jt()+500,bs(n,e));do try{YS();break}catch(a){hx(n,a)}while(!0);t0(),wu.current=s,bt=r,on!==null?e=0:(vn=null,Sn=0,e=un)}if(e!==0){if(e===2&&(r=rd(n),r!==0&&(i=r,e=Id(n,r))),e===1)throw t=ol,bs(n,0),Hr(n,i),ti(n,jt()),t;if(e===6)Hr(n,i);else{if(r=n.current.alternate,!(i&30)&&!XS(r)&&(e=bu(n,i),e===2&&(s=rd(n),s!==0&&(i=s,e=Id(n,s))),e===1))throw t=ol,bs(n,0),Hr(n,i),ti(n,jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Be(345));case 2:_s(n,$n,fr);break;case 3:if(Hr(n,i),(i&130023424)===i&&(e=g0+500-jt(),10<e)){if(lu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Gn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=fd(_s.bind(null,n,$n,fr),e);break}_s(n,$n,fr);break;case 4:if(Hr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Bi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*WS(i/1960))-i,10<i){n.timeoutHandle=fd(_s.bind(null,n,$n,fr),i);break}_s(n,$n,fr);break;case 5:_s(n,$n,fr);break;default:throw Error(Be(329))}}}return ti(n,jt()),n.callbackNode===t?ux.bind(null,n):null}function Id(n,e){var t=ka;return n.current.memoizedState.isDehydrated&&(bs(n,e).flags|=256),n=bu(n,e),n!==2&&(e=$n,$n=t,e!==null&&Nd(e)),n}function Nd(n){$n===null?$n=n:$n.push.apply($n,n)}function XS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Gi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Hr(n,e){for(e&=~m0,e&=~eh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Bi(e),i=1<<t;n[t]=-1,e&=~i}}function ug(n){if(bt&6)throw Error(Be(327));Co();var e=lu(n,0);if(!(e&1))return ti(n,jt()),null;var t=bu(n,e);if(n.tag!==0&&t===2){var i=rd(n);i!==0&&(e=i,t=Id(n,i))}if(t===1)throw t=ol,bs(n,0),Hr(n,e),ti(n,jt()),t;if(t===6)throw Error(Be(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,_s(n,$n,fr),ti(n,jt()),null}function v0(n,e){var t=bt;bt|=1;try{return n(e)}finally{bt=t,bt===0&&(ko=jt()+500,Zu&&as())}}function Ns(n){Wr!==null&&Wr.tag===0&&!(bt&6)&&Co();var e=bt;bt|=1;var t=Ti.transition,i=Pt;try{if(Ti.transition=null,Pt=1,n)return n()}finally{Pt=i,Ti.transition=t,bt=e,!(bt&6)&&as()}}function y0(){ai=Mo.current,zt(Mo)}function bs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,MS(t)),on!==null)for(t=on.return;t!==null;){var i=t;switch(Qp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&du();break;case 3:Oo(),zt(jn),zt(Nn),a0();break;case 5:o0(i);break;case 4:Oo();break;case 13:zt(Ht);break;case 19:zt(Ht);break;case 10:n0(i.type._context);break;case 22:case 23:y0()}t=t.return}if(vn=n,on=n=es(n.current,null),Sn=ai=e,un=0,ol=null,m0=eh=Is=0,$n=ka=null,Es!==null){for(e=0;e<Es.length;e++)if(t=Es[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Es=null}return n}function hx(n,e){do{var t=on;try{if(t0(),Vc.current=Su,Mu){for(var i=Wt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Mu=!1}if(Ls=0,mn=cn=Wt=null,Oa=!1,il=0,p0.current=null,t===null||t.return===null){un=1,ol=e,on=null;break}e:{var s=n,o=t.return,a=t,c=e;if(e=Sn,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,u=a,g=u.tag;if(!(u.mode&1)&&(g===0||g===11||g===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var d=Jm(o);if(d!==null){d.flags&=-257,Qm(d,o,a,s,e),d.mode&1&&Zm(s,l,e),e=d,c=l;var m=e.updateQueue;if(m===null){var x=new Set;x.add(c),e.updateQueue=x}else m.add(c);break e}else{if(!(e&1)){Zm(s,l,e),x0();break e}c=Error(Be(426))}}else if(Bt&&a.mode&1){var v=Jm(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Qm(v,o,a,s,e),jp(zo(c,a));break e}}s=c=zo(c,a),un!==4&&(un=2),ka===null?ka=[s]:ka.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=$y(s,c,e);Wm(s,h);break e;case 1:a=c;var p=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Qr===null||!Qr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Ky(s,a,e);Wm(s,M);break e}}s=s.return}while(s!==null)}px(t)}catch(E){e=E,on===t&&t!==null&&(on=t=t.return);continue}break}while(!0)}function fx(){var n=wu.current;return wu.current=Su,n===null?Su:n}function x0(){(un===0||un===3||un===2)&&(un=4),vn===null||!(Is&268435455)&&!(eh&268435455)||Hr(vn,Sn)}function bu(n,e){var t=bt;bt|=2;var i=fx();(vn!==n||Sn!==e)&&(fr=null,bs(n,e));do try{qS();break}catch(r){hx(n,r)}while(!0);if(t0(),bt=t,wu.current=i,on!==null)throw Error(Be(261));return vn=null,Sn=0,un}function qS(){for(;on!==null;)dx(on)}function YS(){for(;on!==null&&!yM();)dx(on)}function dx(n){var e=gx(n.alternate,n,ai);n.memoizedProps=n.pendingProps,e===null?px(n):on=e,p0.current=null}function px(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=BS(t,e),t!==null){t.flags&=32767,on=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{un=6,on=null;return}}else if(t=kS(t,e,ai),t!==null){on=t;return}if(e=e.sibling,e!==null){on=e;return}on=e=n}while(e!==null);un===0&&(un=5)}function _s(n,e,t){var i=Pt,r=Ti.transition;try{Ti.transition=null,Pt=1,$S(n,e,t,i)}finally{Ti.transition=r,Pt=i}return null}function $S(n,e,t,i){do Co();while(Wr!==null);if(bt&6)throw Error(Be(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Be(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(RM(n,s),n===vn&&(on=vn=null,Sn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Wl||(Wl=!0,vx(au,function(){return Co(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ti.transition,Ti.transition=null;var o=Pt;Pt=1;var a=bt;bt|=4,p0.current=null,GS(n,t),lx(t,n),pS(ud),cu=!!cd,ud=cd=null,n.current=t,VS(t),xM(),bt=a,Pt=o,Ti.transition=s}else n.current=t;if(Wl&&(Wl=!1,Wr=n,Tu=r),s=n.pendingLanes,s===0&&(Qr=null),SM(t.stateNode),ti(n,jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Eu)throw Eu=!1,n=Pd,Pd=null,n;return Tu&1&&n.tag!==0&&Co(),s=n.pendingLanes,s&1?n===Ld?Ba++:(Ba=0,Ld=n):Ba=0,as(),null}function Co(){if(Wr!==null){var n=$1(Tu),e=Ti.transition,t=Pt;try{if(Ti.transition=null,Pt=16>n?16:n,Wr===null)var i=!1;else{if(n=Wr,Wr=null,Tu=0,bt&6)throw Error(Be(331));var r=bt;for(bt|=4,rt=n.current;rt!==null;){var s=rt,o=s.child;if(rt.flags&16){var a=s.deletions;if(a!==null){for(var c=0;c<a.length;c++){var l=a[c];for(rt=l;rt!==null;){var u=rt;switch(u.tag){case 0:case 11:case 15:za(8,u,s)}var g=u.child;if(g!==null)g.return=u,rt=g;else for(;rt!==null;){u=rt;var f=u.sibling,d=u.return;if(sx(u),u===l){rt=null;break}if(f!==null){f.return=d,rt=f;break}rt=d}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}rt=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,rt=o;else e:for(;rt!==null;){if(s=rt,s.flags&2048)switch(s.tag){case 0:case 11:case 15:za(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,rt=h;break e}rt=s.return}}var p=n.current;for(rt=p;rt!==null;){o=rt;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,rt=_;else e:for(o=p;rt!==null;){if(a=rt,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ju(9,a)}}catch(E){Yt(a,a.return,E)}if(a===o){rt=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,rt=M;break e}rt=a.return}}if(bt=r,as(),nr&&typeof nr.onPostCommitFiberRoot=="function")try{nr.onPostCommitFiberRoot(Xu,n)}catch{}i=!0}return i}finally{Pt=t,Ti.transition=e}}return!1}function hg(n,e,t){e=zo(t,e),e=$y(n,e,1),n=Jr(n,e,1),e=Gn(),n!==null&&(xl(n,1,e),ti(n,e))}function Yt(n,e,t){if(n.tag===3)hg(n,n,t);else for(;e!==null;){if(e.tag===3){hg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Qr===null||!Qr.has(i))){n=zo(t,n),n=Ky(e,n,1),e=Jr(e,n,1),n=Gn(),e!==null&&(xl(e,1,n),ti(e,n));break}}e=e.return}}function KS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Gn(),n.pingedLanes|=n.suspendedLanes&t,vn===n&&(Sn&t)===t&&(un===4||un===3&&(Sn&130023424)===Sn&&500>jt()-g0?bs(n,0):m0|=t),ti(n,e)}function mx(n,e){e===0&&(n.mode&1?(e=Dl,Dl<<=1,!(Dl&130023424)&&(Dl=4194304)):e=1);var t=Gn();n=wr(n,e),n!==null&&(xl(n,e,t),ti(n,t))}function ZS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),mx(n,t)}function JS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Be(314))}i!==null&&i.delete(e),mx(n,t)}var gx;gx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||jn.current)Zn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Zn=!1,zS(n,e,t);Zn=!!(n.flags&131072)}else Zn=!1,Bt&&e.flags&1048576&&_y(e,gu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Xc(n,e),n=e.pendingProps;var r=Do(e,Nn.current);Ro(e,t),r=c0(null,e,i,n,r,t);var s=u0();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ei(i)?(s=!0,pu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r0(e),r.updater=Qu,e.stateNode=r,r._reactInternals=e,xd(e,i,n,t),e=Sd(null,e,i,!0,s,t)):(e.tag=0,Bt&&s&&Jp(e),Bn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Xc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=jS(i),n=Di(i,n),r){case 0:e=Md(null,e,i,n,t);break e;case 1:e=tg(null,e,i,n,t);break e;case 11:e=jm(null,e,i,n,t);break e;case 14:e=eg(null,e,i,Di(i.type,n),t);break e}throw Error(Be(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Di(i,r),Md(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Di(i,r),tg(n,e,i,r,t);case 3:e:{if(jy(e),n===null)throw Error(Be(387));i=e.pendingProps,s=e.memoizedState,r=s.element,by(n,e),xu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=zo(Error(Be(423)),e),e=ng(n,e,i,t,r);break e}else if(i!==r){r=zo(Error(Be(424)),e),e=ng(n,e,i,t,r);break e}else for(ui=Zr(e.stateNode.containerInfo.firstChild),fi=e,Bt=!0,Fi=null,t=Ey(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Uo(),i===r){e=Er(n,e,t);break e}Bn(n,e,i,t)}e=e.child}return e;case 5:return Ay(e),n===null&&gd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,hd(i,r)?o=null:s!==null&&hd(i,s)&&(e.flags|=32),Qy(n,e),Bn(n,e,o,t),e.child;case 6:return n===null&&gd(e),null;case 13:return ex(n,e,t);case 4:return s0(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Fo(e,null,i,t):Bn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Di(i,r),jm(n,e,i,r,t);case 7:return Bn(n,e,e.pendingProps,t),e.child;case 8:return Bn(n,e,e.pendingProps.children,t),e.child;case 12:return Bn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ut(vu,i._currentValue),i._currentValue=o,s!==null)if(Gi(s.value,o)){if(s.children===r.children&&!jn.current){e=Er(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var c=a.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=yr(-1,t&-t),c.tag=2;var l=s.updateQueue;if(l!==null){l=l.shared;var u=l.pending;u===null?c.next=c:(c.next=u.next,u.next=c),l.pending=c}}s.lanes|=t,c=s.alternate,c!==null&&(c.lanes|=t),vd(s.return,t,e),a.lanes|=t;break}c=c.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Be(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),vd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Bn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ro(e,t),r=Ai(r),i=i(r),e.flags|=1,Bn(n,e,i,t),e.child;case 14:return i=e.type,r=Di(i,e.pendingProps),r=Di(i.type,r),eg(n,e,i,r,t);case 15:return Zy(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Di(i,r),Xc(n,e),e.tag=1,ei(i)?(n=!0,pu(e)):n=!1,Ro(e,t),Yy(e,i,r),xd(e,i,r,t),Sd(null,e,i,!0,n,t);case 19:return tx(n,e,t);case 22:return Jy(n,e,t)}throw Error(Be(156,e.tag))};function vx(n,e){return W1(n,e)}function QS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ei(n,e,t,i){return new QS(n,e,t,i)}function _0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function jS(n){if(typeof n=="function")return _0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===kp)return 11;if(n===Bp)return 14}return 2}function es(n,e){var t=n.alternate;return t===null?(t=Ei(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function $c(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")_0(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case uo:return As(t.children,r,s,e);case zp:o=8,r|=8;break;case Vf:return n=Ei(12,t,e,r|2),n.elementType=Vf,n.lanes=s,n;case Wf:return n=Ei(13,t,e,r),n.elementType=Wf,n.lanes=s,n;case Xf:return n=Ei(19,t,e,r),n.elementType=Xf,n.lanes=s,n;case A1:return th(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case T1:o=10;break e;case b1:o=9;break e;case kp:o=11;break e;case Bp:o=14;break e;case Or:o=16,i=null;break e}throw Error(Be(130,n==null?n:typeof n,""))}return e=Ei(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function As(n,e,t,i){return n=Ei(7,n,i,e),n.lanes=t,n}function th(n,e,t,i){return n=Ei(22,n,i,e),n.elementType=A1,n.lanes=t,n.stateNode={isHidden:!1},n}function zh(n,e,t){return n=Ei(6,n,null,e),n.lanes=t,n}function kh(n,e,t){return e=Ei(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function ew(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xh(0),this.expirationTimes=xh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function M0(n,e,t,i,r,s,o,a,c){return n=new ew(n,e,t,a,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ei(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},r0(s),n}function tw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:co,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function yx(n){if(!n)return ns;n=n._reactInternals;e:{if(ks(n)!==n||n.tag!==1)throw Error(Be(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ei(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Be(171))}if(n.tag===1){var t=n.type;if(ei(t))return yy(n,t,e)}return e}function xx(n,e,t,i,r,s,o,a,c){return n=M0(t,i,!0,n,r,s,o,a,c),n.context=yx(null),t=n.current,i=Gn(),r=jr(t),s=yr(i,r),s.callback=e??null,Jr(t,s,r),n.current.lanes=r,xl(n,r,i),ti(n,i),n}function nh(n,e,t,i){var r=e.current,s=Gn(),o=jr(r);return t=yx(t),e.context===null?e.context=t:e.pendingContext=t,e=yr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Jr(r,e,o),n!==null&&(Hi(n,r,o,s),Gc(n,r,o)),o}function Au(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function fg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function S0(n,e){fg(n,e),(n=n.alternate)&&fg(n,e)}function nw(){return null}var _x=typeof reportError=="function"?reportError:function(n){console.error(n)};function w0(n){this._internalRoot=n}ih.prototype.render=w0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Be(409));nh(n,e,null,null)};ih.prototype.unmount=w0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ns(function(){nh(null,n,null,null)}),e[Sr]=null}};function ih(n){this._internalRoot=n}ih.prototype.unstable_scheduleHydration=function(n){if(n){var e=J1();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Br.length&&e!==0&&e<Br[t].priority;t++);Br.splice(t,0,n),t===0&&j1(n)}};function E0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function rh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function dg(){}function iw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var l=Au(o);s.call(l)}}var o=xx(e,i,n,0,null,!1,!1,"",dg);return n._reactRootContainer=o,n[Sr]=o.current,Qa(n.nodeType===8?n.parentNode:n),Ns(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var l=Au(c);a.call(l)}}var c=M0(n,0,!1,null,null,!1,!1,"",dg);return n._reactRootContainer=c,n[Sr]=c.current,Qa(n.nodeType===8?n.parentNode:n),Ns(function(){nh(e,c,t,i)}),c}function sh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var c=Au(o);a.call(c)}}nh(e,o,n,r)}else o=iw(t,e,n,r,i);return Au(o)}K1=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ea(e.pendingLanes);t!==0&&(Vp(e,t|1),ti(e,jt()),!(bt&6)&&(ko=jt()+500,as()))}break;case 13:Ns(function(){var i=wr(n,1);if(i!==null){var r=Gn();Hi(i,n,1,r)}}),S0(n,1)}};Wp=function(n){if(n.tag===13){var e=wr(n,134217728);if(e!==null){var t=Gn();Hi(e,n,134217728,t)}S0(n,134217728)}};Z1=function(n){if(n.tag===13){var e=jr(n),t=wr(n,e);if(t!==null){var i=Gn();Hi(t,n,e,i)}S0(n,e)}};J1=function(){return Pt};Q1=function(n,e){var t=Pt;try{return Pt=n,e()}finally{Pt=t}};td=function(n,e,t){switch(e){case"input":if($f(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Ku(i);if(!r)throw Error(Be(90));C1(i),$f(i,r)}}}break;case"textarea":L1(n,t);break;case"select":e=t.value,e!=null&&Eo(n,!!t.multiple,e,!1)}};z1=v0;k1=Ns;var rw={usingClientEntryPoint:!1,Events:[Ml,mo,Ku,F1,O1,v0]},aa={findFiberByHostInstance:ws,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},sw={bundleType:aa.bundleType,version:aa.version,rendererPackageName:aa.rendererPackageName,rendererConfig:aa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:br.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=G1(n),n===null?null:n.stateNode},findFiberByHostInstance:aa.findFiberByHostInstance||nw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xl.isDisabled&&Xl.supportsFiber)try{Xu=Xl.inject(sw),nr=Xl}catch{}}mi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rw;mi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!E0(e))throw Error(Be(200));return tw(n,e,null,t)};mi.createRoot=function(n,e){if(!E0(n))throw Error(Be(299));var t=!1,i="",r=_x;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=M0(n,1,!1,null,null,t,!1,i,r),n[Sr]=e.current,Qa(n.nodeType===8?n.parentNode:n),new w0(e)};mi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Be(188)):(n=Object.keys(n).join(","),Error(Be(268,n)));return n=G1(e),n=n===null?null:n.stateNode,n};mi.flushSync=function(n){return Ns(n)};mi.hydrate=function(n,e,t){if(!rh(e))throw Error(Be(200));return sh(null,n,e,!0,t)};mi.hydrateRoot=function(n,e,t){if(!E0(n))throw Error(Be(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=_x;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=xx(e,null,n,1,t??null,r,!1,s,o),n[Sr]=e.current,Qa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new ih(e)};mi.render=function(n,e,t){if(!rh(e))throw Error(Be(200));return sh(null,n,e,!1,t)};mi.unmountComponentAtNode=function(n){if(!rh(n))throw Error(Be(40));return n._reactRootContainer?(Ns(function(){sh(null,null,n,!1,function(){n._reactRootContainer=null,n[Sr]=null})}),!0):!1};mi.unstable_batchedUpdates=v0;mi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!rh(t))throw Error(Be(200));if(n==null||n._reactInternals===void 0)throw Error(Be(38));return sh(n,e,t,!1,i)};mi.version="18.3.1-next-f1338f8080-20240426";function Mx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Mx)}catch(n){console.error(n)}}Mx(),M1.exports=mi;var ow=M1.exports,Sx,pg=ow;Sx=pg.createRoot,pg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const T0="187",aw=0,mg=1,lw=2,Kc=1,wx=2,ba=3,Ds=0,Ln=1,an=2,Rs=0,Ha=1,gn=2,gg=3,vg=4,cw=5,lo=100,uw=101,hw=102,fw=103,dw=104,pw=200,mw=201,gw=202,vw=203,Ex=204,Tx=205,yw=206,xw=207,_w=208,Mw=209,Sw=210,ww=211,Ew=212,Tw=213,bw=214,Dd=0,Ud=1,Fd=2,al=3,Od=4,zd=5,kd=6,Bd=7,oh=0,Aw=1,Rw=2,xr=0,b0=1,A0=2,R0=3,ah=4,C0=5,P0=6,L0=7,bx=300,Bo=301,ll=302,Bh=303,Hh=304,cl=1e3,vr=1001,Hd=1002,Mn=1003,Cw=1004,ql=1005,Jn=1006,Gh=1007,Xr=1008,ci=1009,Ax=1010,Rx=1011,ul=1012,I0=1013,rr=1014,Oi=1015,Vn=1016,N0=1017,D0=1018,Ho=1020,Cx=35902,Px=35899,Lx=1021,Ix=1022,ji=1023,is=1026,qr=1027,U0=1028,F0=1029,Us=1030,O0=1031,z0=1033,Zc=33776,Jc=33777,Qc=33778,jc=33779,Gd=35840,Vd=35841,Wd=35842,Xd=35843,qd=36196,Yd=37492,$d=37496,Kd=37488,Zd=37489,Ru=37490,Jd=37491,Qd=37808,jd=37809,ep=37810,tp=37811,np=37812,ip=37813,rp=37814,sp=37815,op=37816,ap=37817,lp=37818,cp=37819,up=37820,hp=37821,fp=36492,dp=36494,pp=36495,mp=36283,gp=36284,Cu=36285,vp=36286,Pw=3200,Go=0,Lw=1,Gr="",li="srgb",Pu="srgb-linear",Lu="linear",Ct="srgb",Vh=7680,Iw=519,Nw=512,Dw=513,Uw=514,Nx=515,Fw=516,Ow=517,Dx=518,Ux=519,Fx=35044,Wh=35048,yg="300 es",zi=2e3,hl=2001;function zw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Iu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kw(){const n=Iu("canvas");return n.style.display="block",n}const xg={};function Nu(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ox(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=Ox(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Tt(...n){n=Ox(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function eu(...n){const e=n.join(" ");e in xg||(xg[e]=!0,ft(...n))}function Bw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Hw={[Dd]:Dd,[Fd]:kd,[Od]:Od,[al]:zd,[Ud]:Ud,[kd]:Fd,[Bd]:Bd,[zd]:al};class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=Math.PI/180,Du=180/Math.PI;function ls(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function Gw(n,e){return(n%e+e)%e}function qh(n,e,t){return(1-t)*n+t*e}function Vw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zx(n,e){if(e.constructor===Float32Array)return n;const t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function kx(n,e){if(e.constructor===Float32Array)return n;const t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const tm=class tm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tm.prototype.isVector2=!0;let Ce=tm;class Ar{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],g=i[r+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(g!==x||c!==f||l!==d||u!==m){let v=c*f+l*d+u*m+g*x;v<0&&(f=-f,d=-d,m=-m,x=-x,v=-v);let h=1-a;if(v<.9995){const p=Math.acos(v),_=Math.sin(p);h=Math.sin(h*p)/_,a=Math.sin(a*p)/_,c=c*h+f*a,l=l*h+d*a,u=u*h+m*a,g=g*h+x*a}else{c=c*h+f*a,l=l*h+d*a,u=u*h+m*a,g=g*h+x*a;const p=1/Math.sqrt(c*c+l*l+u*u+g*g);c*=p,l*=p,u*=p,g*=p}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],g=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*g+c*d-l*f,e[t+1]=c*m+u*f+l*g-a*d,e[t+2]=l*m+u*d+a*f-c*g,e[t+3]=u*m-a*g-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),g=a(s/2),f=c(i/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*u*g+l*d*m,this._y=l*d*g-f*u*m,this._z=l*u*m+f*d*g,this._w=l*u*g-f*d*m;break;case"YXZ":this._x=f*u*g+l*d*m,this._y=l*d*g-f*u*m,this._z=l*u*m-f*d*g,this._w=l*u*g+f*d*m;break;case"ZXY":this._x=f*u*g-l*d*m,this._y=l*d*g+f*u*m,this._z=l*u*m+f*d*g,this._w=l*u*g-f*d*m;break;case"ZYX":this._x=f*u*g-l*d*m,this._y=l*d*g+f*u*m,this._z=l*u*m-f*d*g,this._w=l*u*g+f*d*m;break;case"YZX":this._x=f*u*g+l*d*m,this._y=l*d*g+f*u*m,this._z=l*u*m-f*d*g,this._w=l*u*g-f*d*m;break;case"XZY":this._x=f*u*g-l*d*m,this._y=l*d*g-f*u*m,this._z=l*u*m+f*d*g,this._w=l*u*g+f*d*m;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],g=t[10],f=i+a+g;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>g){const d=2*Math.sqrt(1+i-a-g);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>g){const d=2*Math.sqrt(1+a-i-g);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+g-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nm=class nm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_g.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_g.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),g=2*(s*i-o*t);return this.x=t+c*l+o*g-a*u,this.y=i+c*u+a*l-s*g,this.z=r+c*g+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nm.prototype.isVector3=!0;let F=nm;const Yh=new F,_g=new Ar,im=class im{constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],g=i[7],f=i[2],d=i[5],m=i[8],x=r[0],v=r[3],h=r[6],p=r[1],_=r[4],M=r[7],E=r[2],w=r[5],y=r[8];return s[0]=o*x+a*p+c*E,s[3]=o*v+a*_+c*w,s[6]=o*h+a*M+c*y,s[1]=l*x+u*p+g*E,s[4]=l*v+u*_+g*w,s[7]=l*h+u*M+g*y,s[2]=f*x+d*p+m*E,s[5]=f*v+d*_+m*w,s[8]=f*h+d*M+m*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],g=u*o-a*l,f=a*c-u*s,d=l*s-o*c,m=t*g+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=g*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return eu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($h.makeScale(e,t)),this}rotate(e){return eu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($h.makeRotation(-e)),this}translate(e,t){return eu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};im.prototype.isMatrix3=!0;let pt=im;const $h=new pt,Mg=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sg=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ww(){const n={enabled:!0,workingColorSpace:Pu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ct&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(r.r=Po(r.r),r.g=Po(r.g),r.b=Po(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gr?Lu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pu]:{primaries:e,whitePoint:i,transfer:Lu,toXYZ:Mg,fromXYZ:Sg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:Mg,fromXYZ:Sg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),n}const St=Ww();function _r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ws;class Xw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=Iu("canvas")),Ws.width=e.width,Ws.height=e.height;const r=Ws.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Iu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_r(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_r(t[i]/255)*255):t[i]=_r(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qw=0;class k0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qw++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Kh(r[o].image)):s.push(Kh(r[o]))}else s=Kh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let Yw=0;const Zh=new F;class In extends Bs{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,i=vr,r=vr,s=Jn,o=Xr,a=ji,c=ci,l=In.DEFAULT_ANISOTROPY,u=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yw++}),this.uuid=ls(),this.name="",this.source=new k0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cl:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case Hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cl:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case Hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=bx;In.DEFAULT_ANISOTROPY=1;const rm=class rm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],g=c[8],f=c[1],d=c[5],m=c[9],x=c[2],v=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(g-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(g+x)<.1&&Math.abs(m+v)<.1&&Math.abs(l+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,M=(d+1)/2,E=(h+1)/2,w=(u+f)/4,y=(g+x)/4,S=(m+v)/4;return _>M&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=y/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=y/s,r=S/s),this.set(i,r,s,t),this}let p=Math.sqrt((v-m)*(v-m)+(g-x)*(g-x)+(f-u)*(f-u));return Math.abs(p)<.001&&(p=1),this.x=(v-m)/p,this.y=(g-x)/p,this.z=(f-u)/p,this.w=Math.acos((l+d+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rm.prototype.isVector4=!0;let Gt=rm;class $w extends Bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new In({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new k0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends $w{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Bx extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kw extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vu=class Vu{constructor(e,t,i,r,s,o,a,c,l,u,g,f,d,m,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,g,f,d,m,x,v)}set(e,t,i,r,s,o,a,c,l,u,g,f,d,m,x,v){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=g,h[14]=f,h[3]=d,h[7]=m,h[11]=x,h[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Xs.setFromMatrixColumn(e,0).length(),s=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){const f=o*u,d=o*g,m=a*u,x=a*g;t[0]=c*u,t[4]=-c*g,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*g,m=l*u,x=l*g;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*g,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*g,m=l*u,x=l*g;t[0]=f-x*a,t[4]=-o*g,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*g,m=a*u,x=a*g;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*g,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-f*g,t[8]=m*g+d,t[1]=g,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*g+m,t[10]=f-x*g}else if(e.order==="XZY"){const f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-g,t[8]=l*u,t[1]=f*g+x,t[5]=o*u,t[9]=d*g-m,t[2]=m*g-d,t[6]=a*u,t[10]=x*g+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zw,e,Jw)}lookAt(e,t,i){const r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Pr.crossVectors(i,si),Pr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Pr.crossVectors(i,si)),Pr.normalize(),Yl.crossVectors(si,Pr),r[0]=Pr.x,r[4]=Yl.x,r[8]=si.x,r[1]=Pr.y,r[5]=Yl.y,r[9]=si.y,r[2]=Pr.z,r[6]=Yl.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],g=i[5],f=i[9],d=i[13],m=i[2],x=i[6],v=i[10],h=i[14],p=i[3],_=i[7],M=i[11],E=i[15],w=r[0],y=r[4],S=r[8],C=r[12],b=r[1],P=r[5],k=r[9],U=r[13],N=r[2],q=r[6],V=r[10],B=r[14],X=r[3],A=r[7],W=r[11],Y=r[15];return s[0]=o*w+a*b+c*N+l*X,s[4]=o*y+a*P+c*q+l*A,s[8]=o*S+a*k+c*V+l*W,s[12]=o*C+a*U+c*B+l*Y,s[1]=u*w+g*b+f*N+d*X,s[5]=u*y+g*P+f*q+d*A,s[9]=u*S+g*k+f*V+d*W,s[13]=u*C+g*U+f*B+d*Y,s[2]=m*w+x*b+v*N+h*X,s[6]=m*y+x*P+v*q+h*A,s[10]=m*S+x*k+v*V+h*W,s[14]=m*C+x*U+v*B+h*Y,s[3]=p*w+_*b+M*N+E*X,s[7]=p*y+_*P+M*q+E*A,s[11]=p*S+_*k+M*V+E*W,s[15]=p*C+_*U+M*B+E*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],g=e[6],f=e[10],d=e[14],m=e[3],x=e[7],v=e[11],h=e[15],p=c*d-l*f,_=a*d-l*g,M=a*f-c*g,E=o*d-l*u,w=o*f-c*u,y=o*g-a*u;return t*(x*p-v*_+h*M)-i*(m*p-v*E+h*w)+r*(m*_-x*E+h*y)-s*(m*M-x*w+v*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],g=e[9],f=e[10],d=e[11],m=e[12],x=e[13],v=e[14],h=e[15],p=t*a-i*o,_=t*c-r*o,M=t*l-s*o,E=i*c-r*a,w=i*l-s*a,y=r*l-s*c,S=u*x-g*m,C=u*v-f*m,b=u*h-d*m,P=g*v-f*x,k=g*h-d*x,U=f*h-d*v,N=p*U-_*k+M*P+E*b-w*C+y*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/N;return e[0]=(a*U-c*k+l*P)*q,e[1]=(r*k-i*U-s*P)*q,e[2]=(x*y-v*w+h*E)*q,e[3]=(f*w-g*y-d*E)*q,e[4]=(c*b-o*U-l*C)*q,e[5]=(t*U-r*b+s*C)*q,e[6]=(v*M-m*y-h*_)*q,e[7]=(u*y-f*M+d*_)*q,e[8]=(o*k-a*b+l*S)*q,e[9]=(i*b-t*k-s*S)*q,e[10]=(m*w-x*M+h*p)*q,e[11]=(g*M-u*w-d*p)*q,e[12]=(a*C-o*P-c*S)*q,e[13]=(t*P-i*C+r*S)*q,e[14]=(x*_-m*E-v*p)*q,e[15]=(u*E-g*_+f*p)*q,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,g=a+a,f=s*l,d=s*u,m=s*g,x=o*u,v=o*g,h=a*g,p=c*l,_=c*u,M=c*g,E=i.x,w=i.y,y=i.z;return r[0]=(1-(x+h))*E,r[1]=(d+M)*E,r[2]=(m-_)*E,r[3]=0,r[4]=(d-M)*w,r[5]=(1-(f+h))*w,r[6]=(v+p)*w,r[7]=0,r[8]=(m+_)*y,r[9]=(v-p)*y,r[10]=(1-(f+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Xs.set(r[0],r[1],r[2]).length();const a=Xs.set(r[4],r[5],r[6]).length(),c=Xs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Li.copy(this);const l=1/o,u=1/a,g=1/c;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=g,Li.elements[9]*=g,Li.elements[10]*=g,t.setFromRotationMatrix(Li),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=zi,c=!1){const l=this.elements,u=2*s/(t-e),g=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===zi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===hl)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=g,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=zi,c=!1){const l=this.elements,u=2/(t-e),g=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===zi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===hl)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=g,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Vu.prototype.isMatrix4=!0;let Et=Vu;const Xs=new F,Li=new Et,Zw=new F(0,0,0),Jw=new F(1,1,1),Pr=new F,Yl=new F,si=new F,wg=new Et,Eg=new Ar;class pi{constructor(e=0,t=0,i=0,r=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],g=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-_t(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eg.setFromEuler(this),this.setFromQuaternion(Eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class Hx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qw=0;const Tg=new F,qs=new Ar,or=new Et,$l=new F,la=new F,jw=new F,e2=new Ar,bg=new F(1,0,0),Ag=new F(0,1,0),Rg=new F(0,0,1),Cg={type:"added"},t2={type:"removed"},Ys={type:"childadded",child:null},Jh={type:"childremoved",child:null};class Jt extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qw++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new F,t=new pi,i=new Ar,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new pt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(bg,e)}rotateY(e){return this.rotateOnAxis(Ag,e)}rotateZ(e){return this.rotateOnAxis(Rg,e)}translateOnAxis(e,t){return Tg.copy(e).applyQuaternion(this.quaternion),this.position.add(Tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bg,e)}translateY(e){return this.translateOnAxis(Ag,e)}translateZ(e){return this.translateOnAxis(Rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$l.copy(e):$l.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(la,$l,this.up):or.lookAt($l,la,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),qs.setFromRotationMatrix(or),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cg),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t2),Jh.child=e,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cg),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,jw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const g=c[l];s(e.shapes,g)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),g=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),g.length>0&&(i.shapes=g),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new F(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hi extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n2={type:"move"};class Qh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),h=this._getHandJoint(l,x);v!==null&&(h.matrix.fromArray(v.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=v.radius),h.visible=v!==null}const u=l.joints["index-finger-tip"],g=l.joints["thumb-tip"],f=u.position.distanceTo(g.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Gx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function jh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=St.workingColorSpace){if(e=Gw(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=jh(o,s,e+1/3),this.g=jh(o,s,e),this.b=jh(o,s,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=li){function i(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){const i=Gx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return St.workingToColorSpace(Rn.copy(this),e),Math.round(_t(Rn.r*255,0,255))*65536+Math.round(_t(Rn.g*255,0,255))*256+Math.round(_t(Rn.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Rn.copy(this),t);const i=Rn.r,r=Rn.g,s=Rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const g=o-a;switch(l=u<=.5?g/(o+a):g/(2-o-a),o){case i:c=(r-s)/g+(r<s?6:0);break;case r:c=(s-i)/g+2;break;case s:c=(i-r)/g+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=li){St.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,i=Rn.g,r=Rn.b;return e!==li?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+t,Lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Lr),e.getHSL(Kl);const i=qh(Lr.h,Kl.h,t),r=qh(Lr.s,Kl.s,t),s=qh(Lr.l,Kl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new tt;tt.NAMES=Gx;class B0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new B0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class H0 extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ii=new F,ar=new F,ef=new F,lr=new F,$s=new F,Ks=new F,Pg=new F,tf=new F,nf=new F,rf=new F,sf=new Gt,of=new Gt,af=new Gt;class wi{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ii.subVectors(e,t),r.cross(Ii);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ii.subVectors(r,t),ar.subVectors(i,t),ef.subVectors(e,t);const o=Ii.dot(Ii),a=Ii.dot(ar),c=Ii.dot(ef),l=ar.dot(ar),u=ar.dot(ef),g=o*l-a*a;if(g===0)return s.set(0,0,0),null;const f=1/g,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,lr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,lr.x),c.addScaledVector(o,lr.y),c.addScaledVector(a,lr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return sf.setScalar(0),of.setScalar(0),af.setScalar(0),sf.fromBufferAttribute(e,t),of.fromBufferAttribute(e,i),af.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(sf,s.x),o.addScaledVector(of,s.y),o.addScaledVector(af,s.z),o}static isFrontFacing(e,t,i,r){return Ii.subVectors(i,t),ar.subVectors(e,t),Ii.cross(ar).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ii.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;$s.subVectors(r,i),Ks.subVectors(s,i),tf.subVectors(e,i);const c=$s.dot(tf),l=Ks.dot(tf);if(c<=0&&l<=0)return t.copy(i);nf.subVectors(e,r);const u=$s.dot(nf),g=Ks.dot(nf);if(u>=0&&g<=u)return t.copy(r);const f=c*g-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector($s,o);rf.subVectors(e,s);const d=$s.dot(rf),m=Ks.dot(rf);if(m>=0&&d<=m)return t.copy(s);const x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Ks,a);const v=u*m-d*g;if(v<=0&&g-u>=0&&d-m>=0)return Pg.subVectors(s,r),a=(g-u)/(g-u+(d-m)),t.copy(r).addScaledVector(Pg,a);const h=1/(v+x+f);return o=x*h,a=f*h,t.copy(i).addScaledVector($s,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class cs{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zl.copy(i.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Jl.subVectors(this.max,ca),Zs.subVectors(e.a,ca),Js.subVectors(e.b,ca),Qs.subVectors(e.c,ca),Ir.subVectors(Js,Zs),Nr.subVectors(Qs,Js),fs.subVectors(Zs,Qs);let t=[0,-Ir.z,Ir.y,0,-Nr.z,Nr.y,0,-fs.z,fs.y,Ir.z,0,-Ir.x,Nr.z,0,-Nr.x,fs.z,0,-fs.x,-Ir.y,Ir.x,0,-Nr.y,Nr.x,0,-fs.y,fs.x,0];return!lf(t,Zs,Js,Qs,Jl)||(t=[1,0,0,0,1,0,0,0,1],!lf(t,Zs,Js,Qs,Jl))?!1:(Ql.crossVectors(Ir,Nr),t=[Ql.x,Ql.y,Ql.z],lf(t,Zs,Js,Qs,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const cr=[new F,new F,new F,new F,new F,new F,new F,new F],Ni=new F,Zl=new cs,Zs=new F,Js=new F,Qs=new F,Ir=new F,Nr=new F,fs=new F,ca=new F,Jl=new F,Ql=new F,ds=new F;function lf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ds.fromArray(n,s);const a=r.x*Math.abs(ds.x)+r.y*Math.abs(ds.y)+r.z*Math.abs(ds.z),c=e.dot(ds),l=t.dot(ds),u=i.dot(ds);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const rn=new F,jl=new Ce;let i2=0;class en extends Bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fx,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=e!==void 0?lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jl.fromBufferAttribute(this,t),jl.applyMatrix3(e),this.setXY(t,jl.x,jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):kx(e,this.array)}}class Vx extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wx extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class xt extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}}const r2=new cs,ua=new F,cf=new F;class Hs{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):r2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);const t=ua.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ua,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(cf)),this.expandByPoint(ua.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let s2=0;const _i=new Et,uf=new Jt,js=new F,oi=new cs,ha=new cs,pn=new F;class Ft extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zw(e)?Wx:Vx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new pt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return uf.lookAt(e),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(oi.min,ha.min),oi.expandByPoint(pn),pn.addVectors(oi.max,ha.max),oi.expandByPoint(pn)):(oi.expandByPoint(ha.min),oi.expandByPoint(ha.max))}oi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)pn.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),pn.add(js)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new F,c[C]=new F;const u=new F,g=new F,f=new F,d=new Ce,m=new Ce,x=new Ce,v=new F,h=new F;function p(C,b,P){l[C]=l[b]=l[P]=1,u.fromBufferAttribute(i,C),g.fromBufferAttribute(i,b),f.fromBufferAttribute(i,P),d.fromBufferAttribute(s,C),m.fromBufferAttribute(s,b),x.fromBufferAttribute(s,P),g.sub(u),f.sub(u),m.sub(d),x.sub(d);const k=1/(m.x*x.y-x.x*m.y);isFinite(k)&&(v.copy(g).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(k),h.copy(f).multiplyScalar(m.x).addScaledVector(g,-x.x).multiplyScalar(k),a[C].add(v),a[b].add(v),a[P].add(v),c[C].add(h),c[b].add(h),c[P].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,b=_.length;C<b;++C){const P=_[C],k=P.start,U=P.count;for(let N=k,q=k+U;N<q;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new F,E=new F,w=new F,y=new F;function S(C){w.fromBufferAttribute(r,C),y.copy(w);const b=a[C];M.copy(b),M.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(y,b);const k=E.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,k)}for(let C=0,b=i.count;C<b;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,u=new F,g=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),x=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),u.subVectors(o,s),g.subVectors(r,s),u.cross(g),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),g.subVectors(r,s),u.cross(g),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,g=a.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let x=0,v=c.length;x<v;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let h=0;h<u;h++)f[m++]=l[d++]}return new en(f,u,g)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,g=l.length;u<g;u++){const f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let g=0,f=l.length;g<f;g++){const d=l[g];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],g=s[l];for(let f=0,d=g.length;f<d;f++)u.push(g[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const g=o[l];this.addGroup(g.start,g.count,g.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class o2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fx,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Lg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const On=new F;class Uu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?lh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Nu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Uu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zx(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):kx(e,this.data.array)}}const hf=new F,a2=new F,l2=new pt;class kr{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=hf.subVectors(i,t).cross(a2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(hf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||l2.getNormalMatrix(e),r=this.coplanarPoint(hf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let c2=0;class Vi extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Ha,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ex,this.blendDst=Tx,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vh,this.stencilZFail=Vh,this.stencilZPass=Vh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new kr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class rs extends Vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let eo;const fa=new F,to=new F,no=new F,io=new Ce,da=new Ce,Xx=new Et,ec=new F,pa=new F,tc=new F,Ig=new Ce,ff=new Ce,Ng=new Ce;class Fs extends Jt{constructor(e=new rs){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new o2(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Uu(i,3,0,!1)),eo.setAttribute("uv",new Uu(i,2,3,!1))}this.geometry=eo,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),Xx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;nc(ec.set(-.5,-.5,0),no,o,to,r,s),nc(pa.set(.5,-.5,0),no,o,to,r,s),nc(tc.set(.5,.5,0),no,o,to,r,s),Ig.set(0,0),ff.set(1,0),Ng.set(1,1);let a=e.ray.intersectTriangle(ec,pa,tc,!1,fa);if(a===null&&(nc(pa.set(-.5,.5,0),no,o,to,r,s),ff.set(0,1),a=e.ray.intersectTriangle(ec,tc,pa,!1,fa),a===null))return;const c=e.ray.origin.distanceTo(fa);c<e.near||c>e.far||t.push({distance:c,point:fa.clone(),uv:wi.getInterpolation(fa,ec,pa,tc,Ig,ff,Ng,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function nc(n,e,t,i,r,s){io.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(da.x=s*io.x-r*io.y,da.y=r*io.x+s*io.y):da.copy(io),n.copy(e),n.x+=da.x,n.y+=da.y,n.applyMatrix4(Xx)}const ur=new F,df=new F,ic=new F,rc=new F;class G0{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){df.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),rc.copy(this.origin).sub(df);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ic),a=rc.dot(this.direction),c=-rc.dot(ic),l=rc.lengthSq(),u=Math.abs(1-o*o);let g,f,d,m;if(u>0)if(g=o*c-a,f=o*a-c,m=s*u,g>=0)if(f>=-m)if(f<=m){const x=1/u;g*=x,f*=x,d=g*(g+o*f+2*a)+f*(o*g+f+2*c)+l}else f=s,g=Math.max(0,-(o*f+a)),d=-g*g+f*(f+2*c)+l;else f=-s,g=Math.max(0,-(o*f+a)),d=-g*g+f*(f+2*c)+l;else f<=-m?(g=Math.max(0,-(-o*s+a)),f=g>0?-s:Math.min(Math.max(-s,-c),s),d=-g*g+f*(f+2*c)+l):f<=m?(g=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(g=Math.max(0,-(o*s+a)),f=g>0?s:Math.min(Math.max(-s,-c),s),d=-g*g+f*(f+2*c)+l);else f=o>0?-s:s,g=Math.max(0,-(o*f+a)),d=-g*g+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(df).addScaledVector(ic,f),d}intersectSphere(e,t){if(e.radius<0)return null;ur.subVectors(e.center,this.origin);const i=ur.dot(this.direction),r=ur.dot(ur)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),g>=0?(a=(e.min.z-f.z)*g,c=(e.max.z-f.z)*g):(a=(e.max.z-f.z)*g,c=(e.min.z-f.z)*g),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,g=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,v=t.z-o.z,h=i.x-o.x,p=i.y-o.y,_=i.z-o.z,M=Math.abs(c),E=Math.abs(l),w=Math.abs(u);let y,S,C,b,P,k,U,N,q,V,B,X;if(M>=E&&M>=w?(C=c,k=g,q=m,X=h,c>=0?(y=l,S=u,b=f,P=d,U=x,N=v,V=p,B=_):(y=u,S=l,b=d,P=f,U=v,N=x,V=_,B=p)):E>=w?(C=l,k=f,q=x,X=p,l>=0?(y=u,S=c,b=d,P=g,U=v,N=m,V=_,B=h):(y=c,S=u,b=g,P=d,U=m,N=v,V=h,B=_)):(C=u,k=d,q=v,X=_,u>=0?(y=c,S=l,b=g,P=f,U=m,N=x,V=h,B=p):(y=l,S=c,b=f,P=g,U=x,N=m,V=p,B=h)),C===0)return null;const A=y/C,W=S/C,Y=1/C,D=b-A*k,ge=P-W*k,z=U-A*q,ue=N-W*q,Me=V-A*X,we=B-W*X,pe=Me*ue-we*z,De=D*we-ge*Me,et=z*ge-ue*D;if(r){if(pe<0||De<0||et<0)return null}else if((pe<0||De<0||et<0)&&(pe>0||De>0||et>0))return null;const Ye=pe+De+et;if(Ye===0)return null;const te=Y*(pe*k+De*q+et*X);return(Ye>0?te<0:te>0)?null:this.at(te/Ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tr extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dg=new Et,ps=new G0,sc=new Hs,Ug=new F,oc=new F,ac=new F,lc=new F,pf=new F,cc=new F,Fg=new F,uc=new F;class ot extends Jt{constructor(e=new Ft,t=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){cc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],g=s[c];u!==0&&(pf.fromBufferAttribute(g,e),o?cc.addScaledVector(pf,u):cc.addScaledVector(pf.sub(t),u))}t.add(cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),ps.copy(e.ray).recast(e.near),!(sc.containsPoint(ps.origin)===!1&&(ps.intersectSphere(sc,Ug)===null||ps.origin.distanceToSquared(Ug)>(e.far-e.near)**2))&&(Dg.copy(s).invert(),ps.copy(e.ray).applyMatrix4(Dg),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,g=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const v=f[m],h=o[v.materialIndex],p=Math.max(v.start,d.start),_=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let M=p,E=_;M<E;M+=3){const w=a.getX(M),y=a.getX(M+1),S=a.getX(M+2);r=hc(this,h,e,i,l,u,g,w,y,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let v=m,h=x;v<h;v+=3){const p=a.getX(v),_=a.getX(v+1),M=a.getX(v+2);r=hc(this,o,e,i,l,u,g,p,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const v=f[m],h=o[v.materialIndex],p=Math.max(v.start,d.start),_=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let M=p,E=_;M<E;M+=3){const w=M,y=M+1,S=M+2;r=hc(this,h,e,i,l,u,g,w,y,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let v=m,h=x;v<h;v+=3){const p=v,_=v+1,M=v+2;r=hc(this,o,e,i,l,u,g,p,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function u2(n,e,t,i,r,s,o,a){let c;if(e.side===Ln?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ds,a),c===null)return null;uc.copy(a),uc.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(uc);return l<t.near||l>t.far?null:{distance:l,point:uc.clone(),object:n}}function hc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,oc),n.getVertexPosition(c,ac),n.getVertexPosition(l,lc);const u=u2(n,e,t,i,oc,ac,lc,Fg);if(u){const g=new F;wi.getBarycoord(Fg,oc,ac,lc,g),r&&(u.uv=wi.getInterpolatedAttribute(r,a,c,l,g,new Ce)),s&&(u.uv1=wi.getInterpolatedAttribute(s,a,c,l,g,new Ce)),o&&(u.normal=wi.getInterpolatedAttribute(o,a,c,l,g,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new F,materialIndex:0};wi.getNormal(oc,ac,lc,f.normal),u.face=f,u.barycoord=g}return u}class qx extends In{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Mn,u=Mn,g,f){super(null,o,a,c,l,u,r,s,g,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yp extends en{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ro=new Et,Og=new Et,fc=[],zg=new cs,h2=new Et,ma=new ot,ga=new Hs;class hr extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yp(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,h2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),zg.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(zg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),ga.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),e.ray.intersectsSphere(ga)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ro),Og.multiplyMatrices(i,ro),ma.matrixWorld=Og,ma.raycast(e,fc);for(let o=0,a=fc.length;o<a;o++){const c=fc[o];c.instanceId=s,c.object=this,t.push(c)}fc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qx(new Float32Array(r*this.count),r,this.count,U0,Oi));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ms=new Hs,f2=new Ce(.5,.5),dc=new F;class fl{constructor(e=new kr,t=new kr,i=new kr,r=new kr,s=new kr,o=new kr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],g=s[5],f=s[6],d=s[7],m=s[8],x=s[9],v=s[10],h=s[11],p=s[12],_=s[13],M=s[14],E=s[15];if(r[0].setComponents(l-o,d-u,h-m,E-p).normalize(),r[1].setComponents(l+o,d+u,h+m,E+p).normalize(),r[2].setComponents(l+a,d+g,h+x,E+_).normalize(),r[3].setComponents(l-a,d-g,h-x,E-_).normalize(),i)r[4].setComponents(c,f,v,M).normalize(),r[5].setComponents(l-c,d-f,h-v,E-M).normalize();else if(r[4].setComponents(l-c,d-f,h-v,E-M).normalize(),t===zi)r[5].setComponents(l+c,d+f,h+v,E+M).normalize();else if(t===hl)r[5].setComponents(c,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);const t=f2.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(dc.x=r.normal.x>0?e.max.x:e.min.x,dc.y=r.normal.y>0?e.max.y:e.min.y,dc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const kg=new Et;class V0{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];kg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new fl),i[r].setFromProjectionMatrix(kg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new V0().copy(this)}}class Yx extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fu=new F,Ou=new F,Bg=new Et,va=new G0,pc=new Hs,mf=new F,Hg=new F;class d2 extends Jt{constructor(e=new Ft,t=new Yx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Fu.fromBufferAttribute(t,r-1),Ou.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Fu.distanceTo(Ou);e.setAttribute("lineDistance",new xt(i,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),pc.radius+=s,e.ray.intersectsSphere(pc)===!1)return;Bg.copy(r).invert(),va.copy(e.ray).applyMatrix4(Bg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,v=m-1;x<v;x+=l){const h=u.getX(x),p=u.getX(x+1),_=mc(this,e,va,c,h,p,x);_&&t.push(_)}if(this.isLineLoop){const x=u.getX(m-1),v=u.getX(d),h=mc(this,e,va,c,x,v,m-1);h&&t.push(h)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,v=m-1;x<v;x+=l){const h=mc(this,e,va,c,x,x+1,x);h&&t.push(h)}if(this.isLineLoop){const x=mc(this,e,va,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function mc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Fu.fromBufferAttribute(a,r),Ou.fromBufferAttribute(a,s),t.distanceSqToSegment(Fu,Ou,mf,Hg)>i)return;mf.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(mf);if(!(l<e.near||l>e.far))return{distance:l,point:Hg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Gg=new F,Vg=new F;class $x extends d2{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Gg.fromBufferAttribute(t,r),Vg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Gg.distanceTo(Vg);e.setAttribute("lineDistance",new xt(i,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kx extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wg=new Et,xp=new G0,gc=new Hs,vc=new F;class Zx extends Jt{constructor(e=new Ft,t=new Kx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(r),gc.radius+=s,e.ray.intersectsSphere(gc)===!1)return;Wg.copy(r).invert(),xp.copy(e.ray).applyMatrix4(Wg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,g=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){const v=l.getX(m);vc.fromBufferAttribute(g,v),Xg(vc,v,c,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(g.count,o.start+o.count);for(let m=f,x=d;m<x;m++)vc.fromBufferAttribute(g,m),Xg(vc,m,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Xg(n,e,t,i,r,s,o){const a=xp.distanceSqToPoint(n);if(a<t){const c=new F;xp.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Jx extends In{constructor(e=[],t=Bo,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class p2 extends In{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vo extends In{constructor(e,t,i=rr,r,s,o,a=Mn,c=Mn,l,u=is,g=1){if(u!==is&&u!==qr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:g};super(f,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new k0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qx extends Vo{constructor(e,t=rr,i=Bo,r,s,o=Mn,a=Mn,c,l=is){const u={width:e,height:e,depth:1},g=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class jx extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ni extends Ft{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],g=[];let f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(g,2));function m(x,v,h,p,_,M,E,w,y,S,C){const b=M/y,P=E/S,k=M/2,U=E/2,N=w/2,q=y+1,V=S+1;let B=0,X=0;const A=new F;for(let W=0;W<V;W++){const Y=W*P-U;for(let D=0;D<q;D++){const ge=D*b-k;A[x]=ge*p,A[v]=Y*_,A[h]=N,l.push(A.x,A.y,A.z),A[x]=0,A[v]=0,A[h]=w>0?1:-1,u.push(A.x,A.y,A.z),g.push(D/y),g.push(1-W/S),B+=1}}for(let W=0;W<S;W++)for(let Y=0;Y<y;Y++){const D=f+Y+q*W,ge=f+Y+q*(W+1),z=f+(Y+1)+q*(W+1),ue=f+(Y+1)+q*W;c.push(D,ge,ue),c.push(ge,z,ue),X+=6}a.addGroup(d,X,C),d+=X,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ch extends Ft{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=t/2,g=Math.PI/2*e,f=t,d=2*g+f,m=i*2+s,x=r+1,v=new F,h=new F;for(let p=0;p<=m;p++){let _=0,M=0,E=0,w=0;if(p<=i){const C=p/i,b=C*Math.PI/2;M=-u-e*Math.cos(b),E=e*Math.sin(b),w=-e*Math.cos(b),_=C*g}else if(p<=i+s){const C=(p-i)/s;M=-u+C*t,E=e,w=0,_=g+C*f}else{const C=(p-i-s)/i,b=C*Math.PI/2;M=u+e*Math.sin(b),E=e*Math.cos(b),w=e*Math.sin(b),_=g+f+C*g}const y=Math.max(0,Math.min(1,_/d));let S=0;p===0?S=.5/r:p===m&&(S=-.5/r);for(let C=0;C<=r;C++){const b=C/r,P=b*Math.PI*2,k=Math.sin(P),U=Math.cos(P);h.x=-E*U,h.y=M,h.z=E*k,a.push(h.x,h.y,h.z),v.set(-E*U,w,E*k),v.normalize(),c.push(v.x,v.y,v.z),l.push(b+S,y)}if(p>0){const C=(p-1)*x;for(let b=0;b<r;b++){const P=C+b,k=C+b+1,U=p*x+b,N=p*x+b+1;o.push(P,k,U),o.push(k,N,U)}}}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ch(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wl extends Ft{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new F,u=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let g=0,f=3;g<=t;g++,f+=3){const d=i+g/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let g=1;g<=t;g++)s.push(g,g+1,0);this.setIndex(s),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Dn extends Ft{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],g=[],f=[],d=[];let m=0;const x=[],v=i/2;let h=0;p(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(d,2));function p(){const M=new F,E=new F;let w=0;const y=(t-e)/i;for(let S=0;S<=s;S++){const C=[],b=S/s,P=b*(t-e)+e;for(let k=0;k<=r;k++){const U=k/r,N=U*c+a,q=Math.sin(N),V=Math.cos(N);E.x=P*q,E.y=-b*i+v,E.z=P*V,g.push(E.x,E.y,E.z),M.set(q,y,V).normalize(),f.push(M.x,M.y,M.z),d.push(U,1-b),C.push(m++)}x.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const b=x[C][S],P=x[C+1][S],k=x[C+1][S+1],U=x[C][S+1];(e>0||C!==0)&&(u.push(b,P,U),w+=3),(t>0||C!==s-1)&&(u.push(P,k,U),w+=3)}l.addGroup(h,w,0),h+=w}function _(M){const E=m,w=new Ce,y=new F;let S=0;const C=M===!0?e:t,b=M===!0?1:-1;for(let k=1;k<=r;k++)g.push(0,v*b,0),f.push(0,b,0),d.push(.5,.5),m++;const P=m;for(let k=0;k<=r;k++){const N=k/r*c+a,q=Math.cos(N),V=Math.sin(N);y.x=C*V,y.y=v*b,y.z=C*q,g.push(y.x,y.y,y.z),f.push(0,b,0),w.x=q*.5+.5,w.y=V*.5*b+.5,d.push(w.x,w.y),m++}for(let k=0;k<r;k++){const U=E+k,N=P+k;M===!0?u.push(N,N+1,U):u.push(N+1,N,U),S+=3}l.addGroup(h,S,M===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class us extends Dn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ce:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,r=[],s=[],o=[],a=new F,c=new Et;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),g=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),g<=l&&(l=g,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(_t(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(_t(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class W0 extends sr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ce){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),g=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*g+this.aX,l=f*g+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class m2 extends W0{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function X0(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,g){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+g)+(c-a)/g;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const qg=new F,Yg=new F,gf=new X0,vf=new X0,yf=new X0;class g2 extends sr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Yg.subVectors(r[0],r[1]).add(r[0]),l=Yg);const g=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(qg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=qg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(g),d),x=Math.pow(g.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),gf.initNonuniformCatmullRom(l.x,g.x,f.x,u.x,m,x,v),vf.initNonuniformCatmullRom(l.y,g.y,f.y,u.y,m,x,v),yf.initNonuniformCatmullRom(l.z,g.z,f.z,u.z,m,x,v)}else this.curveType==="catmullrom"&&(gf.initCatmullRom(l.x,g.x,f.x,u.x,this.tension),vf.initCatmullRom(l.y,g.y,f.y,u.y,this.tension),yf.initCatmullRom(l.z,g.z,f.z,u.z,this.tension));return i.set(gf.calc(c),vf.calc(c),yf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $g(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function v2(n,e){const t=1-n;return t*t*e}function y2(n,e){return 2*(1-n)*n*e}function x2(n,e){return n*n*e}function Ga(n,e,t,i){return v2(n,e)+y2(n,t)+x2(n,i)}function _2(n,e){const t=1-n;return t*t*t*e}function M2(n,e){const t=1-n;return 3*t*t*n*e}function S2(n,e){return 3*(1-n)*n*n*e}function w2(n,e){return n*n*n*e}function Va(n,e,t,i,r){return _2(n,e)+M2(n,t)+S2(n,i)+w2(n,r)}class e_ extends sr{constructor(e=new Ce,t=new Ce,i=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ce){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Va(e,r.x,s.x,o.x,a.x),Va(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class E2 extends sr{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Va(e,r.x,s.x,o.x,a.x),Va(e,r.y,s.y,o.y,a.y),Va(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class t_ extends sr{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class T2 extends sr{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class n_ extends sr{constructor(e=new Ce,t=new Ce,i=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ce){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ga(e,r.x,s.x,o.x),Ga(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends sr{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ga(e,r.x,s.x,o.x),Ga(e,r.y,s.y,o.y),Ga(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class i_ extends sr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],g=r[o>r.length-3?r.length-1:o+2];return i.set($g(a,c.x,l.x,u.x,g.x),$g(a,c.y,l.y,u.y,g.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}}var ku=Object.freeze({__proto__:null,ArcCurve:m2,CatmullRomCurve3:g2,CubicBezierCurve:e_,CubicBezierCurve3:E2,EllipseCurve:W0,LineCurve:t_,LineCurve3:T2,QuadraticBezierCurve:n_,QuadraticBezierCurve3:zu,SplineCurve:i_});class b2 extends sr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ku[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new ku[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Kg extends b2{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new t_(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new n_(this.currentPoint.clone(),new Ce(e,t),new Ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new e_(this.currentPoint.clone(),new Ce(e,t),new Ce(i,r),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new i_(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){const l=new W0(e,t,i,r,s,o,a,c);if(this.curves.length>0){const g=l.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class r_ extends Kg{constructor(e){super(e),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Kg().fromJSON(r))}return this}}function A2(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=s_(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=I2(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,g=c;for(let f=t;f<r;f+=t){const d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>g&&(g=m)}l=Math.max(u-a,g-c),l=l!==0?32767/l:0}return dl(s,o,t,a,c,l,0),o}function s_(n,e,t,i,r){let s;if(r===V2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Zg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Zg(o/i|0,n[o],n[o+1],s);return s&&Wo(s,s.next)&&(ml(s),s=s.next),s}function Os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Wo(t,t.next)||Vt(t.prev,t,t.next)===0)){if(ml(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function dl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&O2(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?C2(n,i,r,s):R2(n)){e.push(c.i,n.i,l.i),ml(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=P2(Os(n),e),dl(n,e,t,i,r,s,2)):o===2&&L2(n,e,t,i,r,s):dl(Os(n),e,t,i,r,s,1);break}}}function R2(n){const e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),g=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=g&&m.y<=d&&Aa(r,a,s,c,o,l,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function C2(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Vt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,g=s.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,g,f),x=Math.max(a,c,l),v=Math.max(u,g,f),h=_p(d,m,e,t,i),p=_p(x,v,e,t,i);let _=n.prevZ,M=n.nextZ;for(;_&&_.z>=h&&M&&M.z<=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&Aa(a,u,c,g,l,f,_.x,_.y)&&Vt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=v&&M!==r&&M!==o&&Aa(a,u,c,g,l,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=h;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&Aa(a,u,c,g,l,f,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=p;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=v&&M!==r&&M!==o&&Aa(a,u,c,g,l,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function P2(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Wo(i,r)&&a_(i,t,t.next,r)&&pl(i,r)&&pl(r,i)&&(e.push(i.i,t.i,r.i),ml(t),ml(t.next),t=n=r),t=t.next}while(t!==n);return Os(t)}function L2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&B2(o,a)){let c=l_(o,a);o=Os(o,o.next),c=Os(c,c.next),dl(o,e,t,i,r,s,0),dl(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function I2(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=s_(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(k2(l))}r.sort(N2);for(let s=0;s<r.length;s++)t=D2(r[s],t);return t}function N2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function D2(n,e){const t=U2(n,e);if(!t)return e;const i=l_(t,n);return Os(i,i.next),Os(t,t.next)}function U2(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Wo(n,t))return t;do{if(Wo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const g=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=i&&g>s&&(s=g,o=t.x<t.next.x?t:t.next,g===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&o_(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){const g=Math.abs(r-t.y)/(i-t.x);pl(t,n)&&(g<u||g===u&&(t.x>o.x||t.x===o.x&&F2(o,t)))&&(o=t,u=g)}t=t.next}while(t!==a);return o}function F2(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function O2(n,e,t,i){let r=n;do r.z===0&&(r.z=_p(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,z2(r)}function z2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function _p(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function k2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function o_(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Aa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&o_(n,e,t,i,r,s,o,a)}function B2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!H2(n,e)&&(pl(n,e)&&pl(e,n)&&G2(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||Wo(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Wo(n,e){return n.x===e.x&&n.y===e.y}function a_(n,e,t,i){const r=xc(Vt(n,e,t)),s=xc(Vt(n,e,i)),o=xc(Vt(t,i,n)),a=xc(Vt(t,i,e));return!!(r!==s&&o!==a||r===0&&yc(n,t,e)||s===0&&yc(n,i,e)||o===0&&yc(t,n,i)||a===0&&yc(t,e,i))}function yc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function xc(n){return n>0?1:n<0?-1:0}function H2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&a_(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function pl(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function G2(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function l_(n,e){const t=Mp(n.i,n.x,n.y),i=Mp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Zg(n,e,t,i){const r=Mp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ml(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class W2{static triangulate(e,t,i=2){return A2(e,t,i)}}class So{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return So.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Jg(e),Qg(i,e);let o=e.length;t.forEach(Jg);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Qg(i,t[c]);const a=W2.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Jg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class q0 extends Ft{constructor(e=new r_([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new xt(r,3)),this.setAttribute("uv",new xt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:X2;let _,M=!1,E,w,y,S;if(h){_=h.getSpacedPoints(u),M=!0,f=!1;const Z=h.isCatmullRomCurve3?h.closed:!1;E=h.computeFrenetFrames(u,Z),w=new F,y=new F,S=new F}f||(v=0,d=0,m=0,x=0);const C=a.extractPoints(l);let b=C.shape;const P=C.holes;if(!So.isClockWise(b)){b=b.reverse();for(let Z=0,de=P.length;Z<de;Z++){const ie=P[Z];So.isClockWise(ie)&&(P[Z]=ie.reverse())}}function U(Z){const ie=10000000000000001e-36;let se=Z[0];for(let oe=1;oe<=Z.length;oe++){const Ae=oe%Z.length,be=Z[Ae],je=be.x-se.x,We=be.y-se.y,J=je*je+We*We,O=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(se.x),Math.abs(se.y)),Pe=ie*O*O;if(J<=Pe){Z.splice(Ae,1),oe--;continue}se=be}}U(b),P.forEach(U);const N=P.length,q=b;for(let Z=0;Z<N;Z++){const de=P[Z];b=b.concat(de)}function V(Z,de,ie){return de||Tt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(de,ie)}const B=b.length;function X(Z,de,ie){let se,oe,Ae;const be=Z.x-de.x,je=Z.y-de.y,We=ie.x-Z.x,J=ie.y-Z.y,O=be*be+je*je,Pe=be*J-je*We;if(Math.abs(Pe)>Number.EPSILON){const Ie=Math.sqrt(O),Ze=Math.sqrt(We*We+J*J),fe=de.x-je/Ie,at=de.y+be/Ie,_e=ie.x-J/Ze,qe=ie.y+We/Ze,I=((_e-fe)*J-(qe-at)*We)/(be*J-je*We);se=fe+be*I-Z.x,oe=at+je*I-Z.y;const T=se*se+oe*oe;if(T<=2)return new Ce(se,oe);Ae=Math.sqrt(T/2)}else{let Ie=!1;be>Number.EPSILON?We>Number.EPSILON&&(Ie=!0):be<-Number.EPSILON?We<-Number.EPSILON&&(Ie=!0):Math.sign(je)===Math.sign(J)&&(Ie=!0),Ie?(se=-je,oe=be,Ae=Math.sqrt(O)):(se=be,oe=je,Ae=Math.sqrt(O/2))}return new Ce(se/Ae,oe/Ae)}const A=[];for(let Z=0,de=q.length,ie=de-1,se=Z+1;Z<de;Z++,ie++,se++)ie===de&&(ie=0),se===de&&(se=0),A[Z]=X(q[Z],q[ie],q[se]);const W=[];let Y,D=A.concat();for(let Z=0,de=N;Z<de;Z++){const ie=P[Z];Y=[];for(let se=0,oe=ie.length,Ae=oe-1,be=se+1;se<oe;se++,Ae++,be++)Ae===oe&&(Ae=0),be===oe&&(be=0),Y[se]=X(ie[se],ie[Ae],ie[be]);W.push(Y),D=D.concat(Y)}let ge;if(v===0)ge=So.triangulateShape(q,P);else{const Z=[],de=[];for(let ie=0;ie<v;ie++){const se=ie/v,oe=d*Math.cos(se*Math.PI/2),Ae=m*Math.sin(se*Math.PI/2)+x;for(let be=0,je=q.length;be<je;be++){const We=V(q[be],A[be],Ae);De(We.x,We.y,-oe),se===0&&Z.push(We)}for(let be=0,je=N;be<je;be++){const We=P[be];Y=W[be];const J=[];for(let O=0,Pe=We.length;O<Pe;O++){const Ie=V(We[O],Y[O],Ae);De(Ie.x,Ie.y,-oe),se===0&&J.push(Ie)}se===0&&de.push(J)}}ge=So.triangulateShape(Z,de)}const z=ge.length,ue=m+x;for(let Z=0;Z<B;Z++){const de=f?V(b[Z],D[Z],ue):b[Z];M?(y.copy(E.normals[0]).multiplyScalar(de.x),w.copy(E.binormals[0]).multiplyScalar(de.y),S.copy(_[0]).add(y).add(w),De(S.x,S.y,S.z)):De(de.x,de.y,0)}for(let Z=1;Z<=u;Z++)for(let de=0;de<B;de++){const ie=f?V(b[de],D[de],ue):b[de];M?(y.copy(E.normals[Z]).multiplyScalar(ie.x),w.copy(E.binormals[Z]).multiplyScalar(ie.y),S.copy(_[Z]).add(y).add(w),De(S.x,S.y,S.z)):De(ie.x,ie.y,g/u*Z)}for(let Z=v-1;Z>=0;Z--){const de=Z/v,ie=d*Math.cos(de*Math.PI/2),se=m*Math.sin(de*Math.PI/2)+x;for(let oe=0,Ae=q.length;oe<Ae;oe++){const be=V(q[oe],A[oe],se);De(be.x,be.y,g+ie)}for(let oe=0,Ae=P.length;oe<Ae;oe++){const be=P[oe];Y=W[oe];for(let je=0,We=be.length;je<We;je++){const J=V(be[je],Y[je],se);M?De(J.x,J.y+_[u-1].y,_[u-1].x+ie):De(J.x,J.y,g+ie)}}}Me(),we();function Me(){const Z=r.length/3;if(f){let de=0,ie=B*de;for(let se=0;se<z;se++){const oe=ge[se];et(oe[2]+ie,oe[1]+ie,oe[0]+ie)}de=u+v*2,ie=B*de;for(let se=0;se<z;se++){const oe=ge[se];et(oe[0]+ie,oe[1]+ie,oe[2]+ie)}}else{for(let de=0;de<z;de++){const ie=ge[de];et(ie[2],ie[1],ie[0])}for(let de=0;de<z;de++){const ie=ge[de];et(ie[0]+B*u,ie[1]+B*u,ie[2]+B*u)}}i.addGroup(Z,r.length/3-Z,0)}function we(){const Z=r.length/3;let de=0;pe(q,de),de+=q.length;for(let ie=0,se=P.length;ie<se;ie++){const oe=P[ie];pe(oe,de),de+=oe.length}i.addGroup(Z,r.length/3-Z,1)}function pe(Z,de){let ie=Z.length;for(;--ie>=0;){const se=ie;let oe=ie-1;oe<0&&(oe=Z.length-1);for(let Ae=0,be=u+v*2;Ae<be;Ae++){const je=B*Ae,We=B*(Ae+1),J=de+se+je,O=de+oe+je,Pe=de+oe+We,Ie=de+se+We;Ye(J,O,Pe,Ie)}}}function De(Z,de,ie){c.push(Z),c.push(de),c.push(ie)}function et(Z,de,ie){te(Z),te(de),te(ie);const se=r.length/3,oe=p.generateTopUV(i,r,se-3,se-2,se-1);Ee(oe[0]),Ee(oe[1]),Ee(oe[2])}function Ye(Z,de,ie,se){te(Z),te(de),te(se),te(de),te(ie),te(se);const oe=r.length/3,Ae=p.generateSideWallUV(i,r,oe-6,oe-3,oe-2,oe-1);Ee(Ae[0]),Ee(Ae[1]),Ee(Ae[3]),Ee(Ae[1]),Ee(Ae[2]),Ee(Ae[3])}function te(Z){r.push(c[Z*3+0]),r.push(c[Z*3+1]),r.push(c[Z*3+2])}function Ee(Z){s.push(Z.x),s.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return q2(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ku[r.type]().fromJSON(r)),new q0(i,e.options)}}const X2={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new Ce(s,o),new Ce(a,c),new Ce(l,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],g=e[i*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],x=e[s*3],v=e[s*3+1],h=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ce(o,1-c),new Ce(l,1-g),new Ce(f,1-m),new Ce(x,1-h)]:[new Ce(a,1-c),new Ce(u,1-g),new Ce(d,1-m),new Ce(v,1-h)]}};function q2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class bi extends Ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,g=e/a,f=t/c,d=[],m=[],x=[],v=[];for(let h=0;h<u;h++){const p=h*f-o;for(let _=0;_<l;_++){const M=_*g-s;m.push(M,-p,0),x.push(0,0,1),v.push(_/a),v.push(1-h/c)}}for(let h=0;h<c;h++)for(let p=0;p<a;p++){const _=p+l*h,M=p+l*(h+1),E=p+1+l*(h+1),w=p+1+l*h;d.push(_,M,w),d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Kt extends Ft{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],g=new F,f=new F,d=[],m=[],x=[],v=[];for(let h=0;h<=i;h++){const p=[],_=h/i,M=o+_*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let y=0;h===0&&o===0?y=.5/t:h===i&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const C=S/t,b=r+C*s;g.x=-w*Math.cos(b),g.y=E,g.z=w*Math.sin(b),m.push(g.x,g.y,g.z),f.copy(g).normalize(),x.push(f.x,f.y,f.z),v.push(C+y,1-_),p.push(l++)}u.push(p)}for(let h=0;h<i;h++)for(let p=0;p<t;p++){const _=u[h][p+1],M=u[h][p],E=u[h+1][p],w=u[h+1][p+1];(h!==0||o>0)&&d.push(_,M,w),(h!==i-1||c<Math.PI)&&d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uh extends Ft{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const c=[],l=[],u=[],g=[],f=new F,d=new F,m=new F;for(let x=0;x<=i;x++){const v=o+x/i*a;for(let h=0;h<=r;h++){const p=h/r*s;d.x=(e+t*Math.cos(v))*Math.cos(p),d.y=(e+t*Math.cos(v))*Math.sin(p),d.z=t*Math.sin(v),l.push(d.x,d.y,d.z),f.x=e*Math.cos(p),f.y=e*Math.sin(p),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),g.push(h/r),g.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const h=(r+1)*x+v-1,p=(r+1)*(x-1)+v-1,_=(r+1)*(x-1)+v,M=(r+1)*x+v;c.push(h,p,M),c.push(p,_,M)}this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Bu extends Ft{constructor(e=new zu(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,c=new F,l=new Ce;let u=new F;const g=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(d,2));function x(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),p(),h()}function v(_){u=e.getPointAt(_/t,u);const M=o.normals[_],E=o.binormals[_];for(let w=0;w<=r;w++){const y=w/r*Math.PI*2,S=Math.sin(y),C=-Math.cos(y);c.x=C*M.x+S*E.x,c.y=C*M.y+S*E.y,c.z=C*M.z+S*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,g.push(a.x,a.y,a.z)}}function h(){for(let _=1;_<=t;_++)for(let M=1;M<=r;M++){const E=(r+1)*(_-1)+(M-1),w=(r+1)*_+(M-1),y=(r+1)*_+M,S=(r+1)*(_-1)+M;m.push(E,w,S),m.push(w,y,S)}}function p(){for(let _=0;_<=t;_++)for(let M=0;M<=r;M++)l.x=_/t,l.y=M/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bu(new ku[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Xo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(jg(r))r.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(jg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function kn(n){const e={};for(let t=0;t<n.length;t++){const i=Xo(n[t]);for(const r in i)e[r]=i[r]}return e}function jg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Y2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function c_(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const gl={clone:Xo,merge:kn};var $2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$2,this.fragmentShader=K2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xo(e.uniforms),this.uniformsGroups=Y2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class u_ extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Z2 extends Vi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new tt(16777215),this.specular=new tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ev extends Vi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new tt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class J2 extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Q2 extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class j2 extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class El extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class h_ extends El{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const xf=new Et,tv=new F,nv=new F;class Y0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;tv.setFromMatrixPosition(e.matrixWorld),t.position.copy(tv),nv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===hl||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const _c=new F,Mc=new Ar,qi=new F;class f_ extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_c,Mc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Mc,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(_c,Mc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Mc,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Dr=new F,iv=new Ce,rv=new Ce;class Kn extends f_{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Du*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Du*2*Math.atan(Math.tan(Xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,iv,rv),t.subVectors(rv,iv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class eE extends Y0{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Du*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class tE extends El{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new eE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class nE extends Y0{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}}class $0 extends El{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new nE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class K0 extends f_{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class iE extends Y0{constructor(){super(new K0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sp extends El{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new iE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class rE extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const so=-90,oo=1;class wp extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(so,oo,e,t);r.layers=this.layers,this.add(r);const s=new Kn(so,oo,e,t);s.layers=this.layers,this.add(s);const o=new Kn(so,oo,e,t);o.layers=this.layers,this.add(o);const a=new Kn(so,oo,e,t);a.layers=this.layers,this.add(a);const c=new Kn(so,oo,e,t);c.layers=this.layers,this.add(c);const l=new Kn(so,oo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,g=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(g,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class sE extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class oE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=aE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function aE(){this._document.hidden===!1&&this.reset()}function sv(n,e,t,i){const r=lE(i);switch(t){case Lx:return n*e;case U0:return n*e/r.components*r.byteLength;case F0:return n*e/r.components*r.byteLength;case Us:return n*e*2/r.components*r.byteLength;case O0:return n*e*2/r.components*r.byteLength;case Ix:return n*e*3/r.components*r.byteLength;case ji:return n*e*4/r.components*r.byteLength;case z0:return n*e*4/r.components*r.byteLength;case Zc:case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qc:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vd:case Xd:return Math.max(n,16)*Math.max(e,8)/4;case Gd:case Wd:return Math.max(n,8)*Math.max(e,8)/2;case qd:case Yd:case Kd:case Zd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $d:case Ru:case Jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ep:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case np:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ip:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case op:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ap:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case up:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fp:case dp:case pp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mp:case gp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cu:case vp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lE(n){switch(n){case ci:case Ax:return{byteLength:1,components:1};case ul:case Rx:case Vn:return{byteLength:2,components:1};case N0:case D0:return{byteLength:2,components:4};case rr:case I0:case Oi:return{byteLength:4,components:1};case Cx:case Px:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:T0}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=T0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function d_(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function cE(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,g=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:g}}function i(a,c,l){const u=c.array,g=c.updateRanges;if(n.bindBuffer(l,a),g.length===0)n.bufferSubData(l,0,u);else{g.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<g.length;d++){const m=g[f],x=g[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,g[f]=x)}g.length=f+1;for(let d=0,m=g.length;d<m;d++){const x=g[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var uE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hE=`#ifdef USE_ALPHAHASH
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
#endif`,fE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gE=`#ifdef USE_AOMAP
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
#endif`,vE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yE=`#ifdef USE_BATCHING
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
#endif`,xE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_E=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ME=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wE=`#ifdef USE_IRIDESCENCE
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
#endif`,EE=`#ifdef USE_BUMPMAP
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
#endif`,TE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,PE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,LE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,IE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,NE=`#define PI 3.141592653589793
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
} // validated`,DE=`vec3 transformedNormal = objectNormal;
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
#endif`,UE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kE="gl_FragColor = linearToOutputTexel( gl_FragColor );",BE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,HE=`#ifdef USE_ENVMAP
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
#endif`,GE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,VE=`#ifdef USE_ENVMAP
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
#endif`,WE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,XE=`#ifdef USE_ENVMAP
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
#endif`,qE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$E=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZE=`#ifdef USE_GRADIENTMAP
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
}`,JE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tT=`#ifdef USE_ENVMAP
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
#endif`,nT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oT=`PhysicalMaterial material;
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
#endif`,aT=`uniform sampler2D dfgLUT;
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
}`,lT=`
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
#endif`,cT=`#if defined( RE_IndirectDiffuse )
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
#endif`,uT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xT=`#if defined( USE_POINTS_UV )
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
#endif`,_T=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ST=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wT=`#if defined( USE_MORPHCOLORS )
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
#endif`,ET=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TT=`#ifdef USE_MORPHTARGETS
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
#endif`,bT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,RT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IT=`#ifdef USE_NORMALMAP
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
#endif`,NT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$T=`float getShadowMask() {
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
}`,KT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZT=`#ifdef USE_SKINNING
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
#endif`,JT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QT=`#ifdef USE_SKINNING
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
#endif`,jT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ib=`#ifdef USE_TRANSMISSION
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
#endif`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ub=`uniform sampler2D t2D;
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
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fb=`uniform float backgroundBlurriness;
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`#include <common>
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
}`,gb=`#if DEPTH_PACKING == 3200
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
}`,vb=`#define DISTANCE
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
}`,yb=`#define DISTANCE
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_b=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`uniform float scale;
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
}`,Sb=`uniform vec3 diffuse;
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
}`,wb=`#include <common>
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Tb=`#define LAMBERT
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
}`,bb=`#define LAMBERT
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
}`,Ab=`#define MATCAP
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
}`,Rb=`#define MATCAP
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
}`,Cb=`#define NORMAL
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
}`,Pb=`#define NORMAL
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
}`,Lb=`#define PHONG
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
}`,Ib=`#define PHONG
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
}`,Nb=`#define STANDARD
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
}`,Db=`#define STANDARD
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
}`,Ub=`#define TOON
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
}`,Fb=`#define TOON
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
}`,Ob=`uniform float size;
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
}`,zb=`uniform vec3 diffuse;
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
}`,kb=`#include <common>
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
}`,Bb=`uniform vec3 color;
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
}`,Hb=`uniform float rotation;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:uE,alphahash_pars_fragment:hE,alphamap_fragment:fE,alphamap_pars_fragment:dE,alphatest_fragment:pE,alphatest_pars_fragment:mE,aomap_fragment:gE,aomap_pars_fragment:vE,batching_pars_vertex:yE,batching_vertex:xE,begin_vertex:_E,beginnormal_vertex:ME,bsdfs:SE,iridescence_fragment:wE,bumpmap_pars_fragment:EE,clipping_planes_fragment:TE,clipping_planes_pars_fragment:bE,clipping_planes_pars_vertex:AE,clipping_planes_vertex:RE,color_fragment:CE,color_pars_fragment:PE,color_pars_vertex:LE,color_vertex:IE,common:NE,defaultnormal_vertex:DE,displacementmap_pars_vertex:UE,displacementmap_vertex:FE,emissivemap_fragment:OE,emissivemap_pars_fragment:zE,colorspace_fragment:kE,colorspace_pars_fragment:BE,envmap_fragment:HE,envmap_common_pars_fragment:GE,envmap_pars_fragment:VE,envmap_pars_vertex:WE,envmap_physical_pars_fragment:tT,envmap_vertex:XE,fog_vertex:qE,fog_pars_vertex:YE,fog_fragment:$E,fog_pars_fragment:KE,gradientmap_pars_fragment:ZE,lightmap_pars_fragment:JE,lights_lambert_fragment:QE,lights_lambert_pars_fragment:jE,lights_pars_begin:eT,lights_toon_fragment:nT,lights_toon_pars_fragment:iT,lights_phong_fragment:rT,lights_phong_pars_fragment:sT,lights_physical_fragment:oT,lights_physical_pars_fragment:aT,lights_fragment_begin:lT,lights_fragment_maps:cT,lights_fragment_end:uT,lightprobes_pars_fragment:hT,logdepthbuf_fragment:fT,logdepthbuf_pars_fragment:dT,logdepthbuf_pars_vertex:pT,logdepthbuf_vertex:mT,map_fragment:gT,map_pars_fragment:vT,map_particle_fragment:yT,map_particle_pars_fragment:xT,metalnessmap_fragment:_T,metalnessmap_pars_fragment:MT,morphinstance_vertex:ST,morphcolor_vertex:wT,morphnormal_vertex:ET,morphtarget_pars_vertex:TT,morphtarget_vertex:bT,normal_fragment_begin:AT,normal_fragment_maps:RT,normal_pars_fragment:CT,normal_pars_vertex:PT,normal_vertex:LT,normalmap_pars_fragment:IT,clearcoat_normal_fragment_begin:NT,clearcoat_normal_fragment_maps:DT,clearcoat_pars_fragment:UT,iridescence_pars_fragment:FT,opaque_fragment:OT,packing:zT,premultiplied_alpha_fragment:kT,project_vertex:BT,dithering_fragment:HT,dithering_pars_fragment:GT,roughnessmap_fragment:VT,roughnessmap_pars_fragment:WT,shadowmap_pars_fragment:XT,shadowmap_pars_vertex:qT,shadowmap_vertex:YT,shadowmask_pars_fragment:$T,skinbase_vertex:KT,skinning_pars_vertex:ZT,skinning_vertex:JT,skinnormal_vertex:QT,specularmap_fragment:jT,specularmap_pars_fragment:eb,tonemapping_fragment:tb,tonemapping_pars_fragment:nb,transmission_fragment:ib,transmission_pars_fragment:rb,uv_pars_fragment:sb,uv_pars_vertex:ob,uv_vertex:ab,worldpos_vertex:lb,background_vert:cb,background_frag:ub,backgroundCube_vert:hb,backgroundCube_frag:fb,cube_vert:db,cube_frag:pb,depth_vert:mb,depth_frag:gb,distance_vert:vb,distance_frag:yb,equirect_vert:xb,equirect_frag:_b,linedashed_vert:Mb,linedashed_frag:Sb,meshbasic_vert:wb,meshbasic_frag:Eb,meshlambert_vert:Tb,meshlambert_frag:bb,meshmatcap_vert:Ab,meshmatcap_frag:Rb,meshnormal_vert:Cb,meshnormal_frag:Pb,meshphong_vert:Lb,meshphong_frag:Ib,meshphysical_vert:Nb,meshphysical_frag:Db,meshtoon_vert:Ub,meshtoon_frag:Fb,points_vert:Ob,points_frag:zb,shadow_vert:kb,shadow_frag:Bb,sprite_vert:Hb,sprite_frag:Gb},Qe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ki={basic:{uniforms:kn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:kn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:kn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:kn([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:kn([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new tt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:kn([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:kn([Qe.points,Qe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:kn([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:kn([Qe.common,Qe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:kn([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:kn([Qe.sprite,Qe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:kn([Qe.common,Qe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:kn([Qe.lights,Qe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ki.physical={uniforms:kn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const Sc={r:0,b:0,g:0},Vb=new Et,p_=new pt;p_.set(-1,0,0,0,1,0,0,0,1);function Wb(n,e,t,i,r,s){const o=new tt(0);let a=r===!0?0:1,c,l,u=null,g=0,f=null;function d(p){let _=p.isScene===!0?p.background:null;if(_&&_.isTexture){const M=p.backgroundBlurriness>0;_=e.get(_,M)}return _}function m(p){let _=!1;const M=d(p);M===null?v(o,a):M&&M.isColor&&(v(M,1),_=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(p,_){const M=d(_);M&&M.isCubeTexture?(l===void 0&&(l=new ot(new ni(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Xo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(p_),l.material.toneMapped=St.getTransfer(M.colorSpace)!==Ct,(u!==M||g!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,g=M.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ot(new bi(2,2),new Zt({name:"BackgroundMaterial",uniforms:Xo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=St.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||g!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,g=M.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,_){p.getRGB(Sc,c_(n)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,_,s)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,_=1){o.set(p),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,v(o,a)},render:m,addToRenderList:x,dispose:h}}function Xb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(P,k,U,N,q){let V=!1;const B=g(P,N,U,k);s!==B&&(s=B,l(s.object)),V=d(P,N,U,q),V&&m(P,N,U,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(P,k,U,N),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function g(P,k,U,N){const q=N.wireframe===!0;let V=i[k.id];V===void 0&&(V={},i[k.id]=V);const B=P.isInstancedMesh===!0?P.id:0;let X=V[B];X===void 0&&(X={},V[B]=X);let A=X[U.id];A===void 0&&(A={},X[U.id]=A);let W=A[q];return W===void 0&&(W=f(c()),A[q]=W),W}function f(P){const k=[],U=[],N=[];for(let q=0;q<t;q++)k[q]=0,U[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,k,U,N){const q=s.attributes,V=k.attributes;let B=0;const X=U.getAttributes();for(const A in X)if(X[A].location>=0){const Y=q[A];let D=V[A];if(D===void 0&&(A==="instanceMatrix"&&P.instanceMatrix&&(D=P.instanceMatrix),A==="instanceColor"&&P.instanceColor&&(D=P.instanceColor)),Y===void 0||Y.attribute!==D||D&&Y.data!==D.data)return!0;B++}return s.attributesNum!==B||s.index!==N}function m(P,k,U,N){const q={},V=k.attributes;let B=0;const X=U.getAttributes();for(const A in X)if(X[A].location>=0){let Y=V[A];Y===void 0&&(A==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),A==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));const D={};D.attribute=Y,Y&&Y.data&&(D.data=Y.data),q[A]=D,B++}s.attributes=q,s.attributesNum=B,s.index=N}function x(){const P=s.newAttributes;for(let k=0,U=P.length;k<U;k++)P[k]=0}function v(P){h(P,0)}function h(P,k){const U=s.newAttributes,N=s.enabledAttributes,q=s.attributeDivisors;U[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),q[P]!==k&&(n.vertexAttribDivisor(P,k),q[P]=k)}function p(){const P=s.newAttributes,k=s.enabledAttributes;for(let U=0,N=k.length;U<N;U++)k[U]!==P[U]&&(n.disableVertexAttribArray(U),k[U]=0)}function _(P,k,U,N,q,V,B){B===!0?n.vertexAttribIPointer(P,k,U,q,V):n.vertexAttribPointer(P,k,U,N,q,V)}function M(P,k,U,N){x();const q=N.attributes,V=U.getAttributes(),B=k.defaultAttributeValues;for(const X in V){const A=V[X];if(A.location>=0){let W=q[X];if(W===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){const Y=W.normalized,D=W.itemSize,ge=e.get(W);if(ge===void 0)continue;const z=ge.buffer,ue=ge.type,Me=ge.bytesPerElement,we=ue===n.INT||ue===n.UNSIGNED_INT||W.gpuType===I0;if(W.isInterleavedBufferAttribute){const pe=W.data,De=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,et=W.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ye=0;Ye<A.locationSize;Ye++)h(A.location+Ye,pe.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ye=0;Ye<A.locationSize;Ye++)v(A.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Ye=0;Ye<A.locationSize;Ye++)_(A.location+Ye,D/A.locationSize,ue,Y,De*Me,(et+D/A.locationSize*Ye)*Me,we)}else{if(W.isInstancedBufferAttribute){for(let pe=0;pe<A.locationSize;pe++)h(A.location+pe,W.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pe=0;pe<A.locationSize;pe++)v(A.location+pe);n.bindBuffer(n.ARRAY_BUFFER,z);for(let pe=0;pe<A.locationSize;pe++)_(A.location+pe,D/A.locationSize,ue,Y,D*Me,D/A.locationSize*pe*Me,we)}}else if(B!==void 0){const Y=B[X];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(A.location,Y);break;case 3:n.vertexAttrib3fv(A.location,Y);break;case 4:n.vertexAttrib4fv(A.location,Y);break;default:n.vertexAttrib1fv(A.location,Y)}}}}p()}function E(){C();for(const P in i){const k=i[P];for(const U in k){const N=k[U];for(const q in N){const V=N[q];for(const B in V)u(V[B].object),delete V[B];delete N[q]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;const k=i[P.id];for(const U in k){const N=k[U];for(const q in N){const V=N[q];for(const B in V)u(V[B].object),delete V[B];delete N[q]}}delete i[P.id]}function y(P){for(const k in i){const U=i[k];for(const N in U){const q=U[N];if(q[P.id]===void 0)continue;const V=q[P.id];for(const B in V)u(V[B].object),delete V[B];delete q[P.id]}}}function S(P){for(const k in i){const U=i[k],N=P.isInstancedMesh===!0?P.id:0,q=U[N];if(q!==void 0){for(const V in q){const B=q[V];for(const X in B)u(B[X].object),delete B[X];delete q[V]}delete U[N],Object.keys(U).length===0&&delete i[k]}}}function C(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:v,disableUnusedAttributes:p}}function qb(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Yb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==ji&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const S=y===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ci&&y!==Oi&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(ft("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:p,maxVaryings:_,maxFragmentUniforms:M,maxSamples:E,samples:w}}function $b(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new kr,a=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){const d=g.length!==0||f||i!==0||r;return r=f,i=g.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,f){t=u(g,f,0)},this.setState=function(g,f,d){const m=g.clippingPlanes,x=g.clipIntersection,v=g.clipShadows,h=n.get(g);if(!r||m===null||m.length===0||s&&!v)s?u(null):l();else{const p=s?0:i,_=p*4;let M=h.clippingState||null;c.value=M,M=u(m,f,_,d);for(let E=0;E!==_;++E)M[E]=t[E];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=p}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(g,f,d,m){const x=g!==null?g.length:0;let v=null;if(x!==0){if(v=c.value,m!==!0||v===null){const h=d+x*4,p=f.matrixWorldInverse;a.getNormalMatrix(p),(v===null||v.length<h)&&(v=new Float32Array(h));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(g[_]).applyMatrix4(p,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class Z0 extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Jx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ni(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:Xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Rs});s.uniforms.tEquirect.value=t;const o=new ot(r,s),a=t.minFilter;return t.minFilter===Xr&&(t.minFilter=Jn),new wp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const ov=256,Kb=3,Zb=20,m_=256,g_=16,Jb=3,Qb=new F,jb=new tt;class vl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wp(1,10,null),this._boxMesh=new ot(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Qb}=s,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const g=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(jb));const v=new wp(i,r,u);return v.position.copy(a),v.update(c,e),c.autoClear=g,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ov,Vw(e))}_fromTexture(e,t){e.mapping===Bo||e.mapping===ll?this._setSize(e.image.length===0?ov:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=av(e,!1,!1),i=Math.log2(e)-Kb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=av(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bo||e.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=cv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e3(),this._integrationMaterial=t3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/g_);for(let o=0;o<=i;o++){const a=vl.lodToRoughness(o,i);if(o>i-Jb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(m_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function av(n,e,t){return new Z0(n,{minFilter:Xr,generateMipmaps:e,type:Vn,colorSpace:Pu,depthBuffer:t})}function Tl(n,e,t){return new Zt({name:n,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Ln,blending:Rs,depthTest:!1,depthWrite:!1})}function e3(){return Tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${m_}u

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
	`)}function t3(){return Tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g_}},`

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
	`)}function n3(){return Tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zb}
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
	`)}function lv(){return Tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cv(){return Tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i3(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===Bh||d===Hh)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const x=new Z0(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,m=d===Bh||d===Hh,x=d===Bo||d===ll;if(m||x){let v=t.get(f);const h=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new vl(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const p=f.image;return m&&p&&p.height>0||x&&p&&c(p)?(i===null&&(i=new vl(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function a(f,d){return d===Bh?f.mapping=Bo:d===Hh&&(f.mapping=ll),f}function c(f){let d=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function l(f){const d=f.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function r3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&eu("WebGLRenderer: "+i+" extension not supported."),r}}}function s3(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){const x=m.attributes;for(const v in x)e.update(x[v],n.ARRAY_BUFFER)}function g(m){const x=m.index,v=m.attributes.position;let h=0;if(v===void 0)return;const p=x!==null?x.array.length:v.array.length/3-1,_=v.count>=65535?Wx:Vx,M=new _(Math.ceil(p/3)*6,1),E=M.array;if(x!==null){const y=x.array;h=x.version;for(let S=0,C=0;S<p;S+=3){const b=y[S+0],P=y[S+1],k=y[S+2];E[C++]=b,E[C++]=P,E[C++]=P,E[C++]=k,E[C++]=k,E[C++]=b}}else{h=v.version;for(let y=0,S=0;y<p;y+=3){const C=y+0,b=y+1,P=y+2;E[S++]=C,E[S++]=b,E[S++]=b,E[S++]=P,E[S++]=P,E[S++]=C}}M.version=h;const w=s.get(m);w&&e.remove(w),s.set(m,M)}function f(m){const x=s.get(m);if(x){const v=m.index;v!==null&&x.version<v.version&&g(m)}else g(m);return s.get(m)}function d(){for(const m in r){const x=r[m].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function o3(n,e,t){let i;function r(g){i=g}let s,o;function a(g){s=g.type,o=g.bytesPerElement}function c(g,f){n.drawElements(i,f,s,g*o),t.update(f,i,1)}function l(g,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,g*o,d),t.update(f,i,d))}function u(g,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,g,0,d);let x=0;for(let v=0;v<d;v++)x+=f[v];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function a3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Tt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function l3(n,e,t){const i=new WeakMap,r=new Gt;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==g){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*w*4*g),S=new Bx(y,E,w,g);S.type=Oi,S.needsUpdate=!0;const C=M*4;for(let P=0;P<g;P++){const k=h[P],U=p[P],N=_[P],q=E*w*4*P;for(let V=0;V<k.count;V++){const B=V*C;m===!0&&(r.fromBufferAttribute(k,V),y[q+B+0]=r.x,y[q+B+1]=r.y,y[q+B+2]=r.z,y[q+B+3]=0),x===!0&&(r.fromBufferAttribute(U,V),y[q+B+4]=r.x,y[q+B+5]=r.y,y[q+B+6]=r.z,y[q+B+7]=0),v===!0&&(r.fromBufferAttribute(N,V),y[q+B+8]=r.x,y[q+B+9]=r.y,y[q+B+10]=r.z,y[q+B+11]=N.itemSize===4?r.w:1)}}f={count:g,texture:S,size:new Ce(E,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function c3(n,e,t,i,r){let s=new WeakMap;function o(l){const u=r.render.frame,g=l.geometry,f=e.get(l,g);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const u3={[b0]:"LINEAR_TONE_MAPPING",[A0]:"REINHARD_TONE_MAPPING",[R0]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[P0]:"AGX_TONE_MAPPING",[L0]:"NEUTRAL_TONE_MAPPING",[C0]:"CUSTOM_TONE_MAPPING"};function h3(n,e,t,i,r,s){const o=new Wn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const u=new Ft;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));const g=new u_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ot(u,g),d=new K0(-1,1,1,-1,0,1);let m=null,x=null,v=!1,h,p=null,_=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),c!==null&&c.setSize(E,w);for(let y=0;y<_.length;y++){const S=_[y];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){_=E,M=_.length>0&&_[0].isRenderPass===!0;const w=o.width,y=o.height;_.length>0&&a===null&&(a=new Wn(w,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new Wn(w,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Vo(w,y),s===!0&&(l.format=qr,l.type=Ho)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<_.length;C++){const b=_[C];b.setSize&&b.setSize(w,y),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(E,w){if(v||E.toneMapping===xr&&_.length===0)return!1;if(p=w,w!==null){const y=w.width,S=w.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return M===!1&&E.setRenderTarget(o),h=E.toneMapping,E.toneMapping=xr,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=h,v=!0;let y=o,S=a;for(let C=0;C<_.length;C++){const b=_[C];b.enabled!==!1&&(b.render(E,S,y,w),b.needsSwap!==!1&&(y=S,S=S===a?c:a))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,g.defines={},St.getTransfer(m)===Ct&&(g.defines.SRGB_TRANSFER="");const C=u3[x];C&&(g.defines[C]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(p),E.render(f,d),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),g.dispose()}}const v_=new In,y_=new Vo(1,1),x_=new Qx(1),__=new Bx,M_=new Kw,S_=new Jx,uv=[],hv=[],fv=new Float32Array(16),dv=new Float32Array(9),pv=new Float32Array(4);function Zo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=uv[r];if(s===void 0&&(s=new Float32Array(r),uv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hh(n,e){let t=hv[e];t===void 0&&(t=new Int32Array(e),hv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function p3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function m3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function g3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;pv.set(i),n.uniformMatrix2fv(this.addr,!1,pv),fn(t,i)}}function v3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;dv.set(i),n.uniformMatrix3fv(this.addr,!1,dv),fn(t,i)}}function y3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;fv.set(i),n.uniformMatrix4fv(this.addr,!1,fv),fn(t,i)}}function x3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function M3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function S3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function w3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function T3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function b3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function fh(n){return n.version===0&&(n.compareFunction=Ux,n.needsUpdate=!0),n}function A3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=fh(y_):s=v_,t.setTexture2D(e||s,r)}function R3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||M_,r)}function C3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=fh(x_):s=S_,t.setTextureCube(e||s,r)}function P3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||__,r)}function L3(n){switch(n){case 5126:return f3;case 35664:return d3;case 35665:return p3;case 35666:return m3;case 35674:return g3;case 35675:return v3;case 35676:return y3;case 5124:case 35670:return x3;case 35667:case 35671:return _3;case 35668:case 35672:return M3;case 35669:case 35673:return S3;case 5125:return w3;case 36294:return E3;case 36295:return T3;case 36296:return b3;case 35678:case 36198:case 36298:case 36306:case 35682:return A3;case 35679:case 36299:case 36307:return R3;case 35680:case 36300:case 36308:case 36293:return C3;case 36289:case 36303:case 36311:case 36292:return P3}}function I3(n,e){n.uniform1fv(this.addr,e)}function N3(n,e){const t=Zo(e,this.size,2);n.uniform2fv(this.addr,t)}function D3(n,e){const t=Zo(e,this.size,3);n.uniform3fv(this.addr,t)}function U3(n,e){const t=Zo(e,this.size,4);n.uniform4fv(this.addr,t)}function F3(n,e){const t=Zo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O3(n,e){const t=Zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z3(n,e){const t=Zo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function k3(n,e){n.uniform1iv(this.addr,e)}function B3(n,e){n.uniform2iv(this.addr,e)}function H3(n,e){n.uniform3iv(this.addr,e)}function G3(n,e){n.uniform4iv(this.addr,e)}function V3(n,e){n.uniform1uiv(this.addr,e)}function W3(n,e){n.uniform2uiv(this.addr,e)}function X3(n,e){n.uniform3uiv(this.addr,e)}function q3(n,e){n.uniform4uiv(this.addr,e)}function Y3(n,e,t){const i=this.cache,r=e.length,s=hh(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=fh(y_):o=v_;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function $3(n,e,t){const i=this.cache,r=e.length,s=hh(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||M_,s[o])}function K3(n,e,t){const i=this.cache,r=e.length,s=hh(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=fh(x_):o=S_;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Z3(n,e,t){const i=this.cache,r=e.length,s=hh(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||__,s[o])}function J3(n){switch(n){case 5126:return I3;case 35664:return N3;case 35665:return D3;case 35666:return U3;case 35674:return F3;case 35675:return O3;case 35676:return z3;case 5124:case 35670:return k3;case 35667:case 35671:return B3;case 35668:case 35672:return H3;case 35669:case 35673:return G3;case 5125:return V3;case 36294:return W3;case 36295:return X3;case 36296:return q3;case 35678:case 36198:case 36298:case 36306:case 35682:return Y3;case 35679:case 36299:case 36307:return $3;case 35680:case 36300:case 36308:case 36293:return K3;case 36289:case 36303:case 36311:case 36292:return Z3}}class Q3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=L3(t.type)}}class j3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J3(t.type)}}class eA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const _f=/(\w+)(\])?(\[|\.)?/g;function mv(n,e){n.seq.push(e),n.map[e.id]=e}function tA(n,e,t){const i=n.name,r=i.length;for(_f.lastIndex=0;;){const s=_f.exec(i),o=_f.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){mv(t,l===void 0?new Q3(a,n,e):new j3(a,n,e));break}else{let g=t.map[a];g===void 0&&(g=new eA(a),mv(t,g)),t=g}}}class tu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);tA(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function gv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const nA=37297;let iA=0;function rA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const vv=new pt;function sA(n){St._getMatrix(vv,St.workingColorSpace,n);const e=`mat3( ${vv.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Lu:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+rA(n.getShaderSource(e),a)}else return s}function oA(n,e){const t=sA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aA={[b0]:"Linear",[A0]:"Reinhard",[R0]:"Cineon",[ah]:"ACESFilmic",[P0]:"AgX",[L0]:"Neutral",[C0]:"Custom"};function lA(n,e){const t=aA[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wc=new F;function cA(){St.getLuminanceCoefficients(wc);const n=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function hA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ra(n){return n!==""}function xv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _v(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ep(n){return n.replace(dA,pA)}function pA(n,e){const t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ep(t)}const mA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mv(n){return n.replace(mA,gA)}function gA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const vA={[Kc]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function yA(n){return vA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xA={[ll]:"ENVMAP_MODE_REFRACTION"};function _A(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":xA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const MA={[oh]:"ENVMAP_BLENDING_MULTIPLY",[Aw]:"ENVMAP_BLENDING_MIX",[Rw]:"ENVMAP_BLENDING_ADD"};function SA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":MA[n.combine]||"ENVMAP_BLENDING_NONE"}function wA(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=yA(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_A(t),g=SA(t),f=uA(t),d=hA(s),m=r.createProgram();let x,v,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ra).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ra).join(`
`),v.length>0&&(v+=`
`)):(x=[Sv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),v=[Sv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xr?"#define TONE_MAPPING":"",t.toneMapping!==xr?vt.tonemapping_pars_fragment:"",t.toneMapping!==xr?lA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,oA("linearToOutputTexel",t.outputColorSpace),cA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Ep(o),o=xv(o,t),o=_v(o,t),a=Ep(a),a=xv(a,t),a=_v(a,t),o=Mv(o),a=Mv(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",t.glslVersion===yg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const p=h+x+o,_=h+v+a,M=gv(r,r.VERTEX_SHADER,p),E=gv(r,r.FRAGMENT_SHADER,_);r.attachShader(m,M),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(b){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(m)||"",k=r.getShaderInfoLog(M)||"",U=r.getShaderInfoLog(E)||"",N=P.trim(),q=k.trim(),V=U.trim();let B=!0,X=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,E);else{const A=yv(r,M,"vertex"),W=yv(r,E,"fragment");Tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+A+`
`+W)}else N!==""?ft("WebGLProgram: Program Info Log:",N):(q===""||V==="")&&(X=!1);X&&(b.diagnostics={runnable:B,programLog:N,vertexShader:{log:q,prefix:x},fragmentShader:{log:V,prefix:v}})}r.deleteShader(M),r.deleteShader(E),y=new tu(r,m),S=fA(r,m)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,nA)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}let EA=0;class TA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bA(e),t.set(e,i)),i}}class bA{constructor(e){this.id=EA++,this.code=e,this.usedTimes=0}}function AA(n){return n===Us||n===Ru||n===Cu}function RA(n,e,t,i,r,s){const o=new Hx,a=new TA,c=new Set,l=[],u=new Map,g=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,C,b,P,k){const U=b.fog,N=P.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||q,V),X=f[y.type];let A=i.precision;y.precision!==null&&(A=i.getMaxPrecision(y.precision),A!==y.precision&&ft("WebGLProgram.getParameters:",y.precision,"not supported, using",A,"instead."));const W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Y=W!==void 0?W.length:0;let D=0;N.morphAttributes.position!==void 0&&(D=1),N.morphAttributes.normal!==void 0&&(D=2),N.morphAttributes.color!==void 0&&(D=3);let ge,z,ue,Me;if(X){const Le=Ki[X];ge=Le.vertexShader,z=Le.fragmentShader}else{ge=y.vertexShader,z=y.fragmentShader;const Le=a.getVertexShaderStage(y),ut=a.getFragmentShaderStage(y);a.update(y,Le,ut),ue=Le.id,Me=ut.id}const we=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),De=P.isInstancedMesh===!0,et=P.isBatchedMesh===!0,Ye=!!y.map,te=!!y.matcap,Ee=!!B,Z=Ee&&B.isPMREMTexture===!0,de=!!y.aoMap,ie=!!y.lightMap,se=!!y.bumpMap&&y.wireframe===!1,oe=!!y.normalMap,Ae=!!y.displacementMap,be=!!y.emissiveMap,je=!!y.metalnessMap,We=!!y.roughnessMap,J=y.anisotropy>0,O=y.clearcoat>0,Pe=y.diffuseRoughness>0,Ie=y.dispersion>0,Ze=y.retroreflectivity>0,fe=y.iridescence>0,at=y.sheen>0,_e=y.transmission>0,qe=J&&!!y.anisotropyMap,I=O&&!!y.clearcoatMap,T=O&&!!y.clearcoatNormalMap,j=O&&!!y.clearcoatRoughnessMap,Se=Pe&&!!y.diffuseRoughnessMap,ve=fe&&!!y.iridescenceMap,Ne=fe&&!!y.iridescenceThicknessMap,ze=at&&!!y.sheenColorMap,me=at&&!!y.sheenRoughnessMap,xe=!!y.specularMap,Fe=!!y.specularColorMap,H=!!y.specularIntensityMap,ye=_e&&!!y.transmissionMap,le=_e&&!!y.thicknessMap,He=!!y.gradientMap,Oe=!!y.alphaMap,G=y.alphaTest>0,ne=!!y.alphaHash,Te=!!y.extensions;let Q=xr;y.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Q=n.toneMapping);const Re=Z?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$e={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:ge,fragmentShader:z,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:A,batching:et,batchingColor:et&&P._colorsTexture!==null,instancing:De,instancingColor:De&&P.instanceColor!==null,instancingMorph:De&&P.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ye,matcap:te,envMap:Ee,envMapMode:Ee&&B.mapping,envMapPMREM:Z,envMapMaxLod:Z?Re.length-1:null,envMapSize:Z?Re[0].width:null,aoMap:de,lightMap:ie,bumpMap:se,normalMap:oe,displacementMap:Ae,emissiveMap:be,normalMapObjectSpace:oe&&y.normalMapType===Lw,normalMapTangentSpace:oe&&y.normalMapType===Go,packedNormalMap:oe&&y.normalMapType===Go&&AA(y.normalMap.format),metalnessMap:je,roughnessMap:We,anisotropy:J,anisotropyMap:qe,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Pe,diffuseRoughnessMap:Se,dispersion:Ie,retroreflection:Ze,iridescence:fe,iridescenceMap:ve,iridescenceThicknessMap:Ne,sheen:at,sheenColorMap:ze,sheenRoughnessMap:me,specularMap:xe,specularColorMap:Fe,specularIntensityMap:H,transmission:_e,transmissionMap:ye,thicknessMap:le,gradientMap:He,opaque:y.transparent===!1&&y.blending===Ha&&y.alphaToCoverage===!1,alphaMap:Oe,alphaTest:G,alphaHash:ne,combine:y.combine,mapUv:Ye&&d(y.map.channel),aoMapUv:de&&d(y.aoMap.channel),lightMapUv:ie&&d(y.lightMap.channel),bumpMapUv:se&&d(y.bumpMap.channel),normalMapUv:oe&&d(y.normalMap.channel),displacementMapUv:Ae&&d(y.displacementMap.channel),emissiveMapUv:be&&d(y.emissiveMap.channel),metalnessMapUv:je&&d(y.metalnessMap.channel),roughnessMapUv:We&&d(y.roughnessMap.channel),anisotropyMapUv:qe&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(y.sheenRoughnessMap.channel),specularMapUv:xe&&d(y.specularMap.channel),specularColorMapUv:Fe&&d(y.specularColorMap.channel),specularIntensityMapUv:H&&d(y.specularIntensityMap.channel),transmissionMapUv:ye&&d(y.transmissionMap.channel),thicknessMapUv:le&&d(y.thicknessMap.channel),alphaMapUv:Oe&&d(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(oe||J),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Ye||Oe),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&oe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:D,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(Le=>Le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Q,decodeVideoTexture:Ye&&y.map.isVideoTexture===!0&&St.getTransfer(y.map.colorSpace)===Ct,decodeVideoTextureEmissive:be&&y.emissiveMap.isVideoTexture===!0&&St.getTransfer(y.emissiveMap.colorSpace)===Ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===an,flipSided:y.side===Ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Te&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&y.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function x(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(v(S,y),h(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function h(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function p(y){const S=f[y.type];let C;if(S){const b=Ki[S];C=gl.clone(b.uniforms)}else C=y.uniforms;return C}function _(y,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new wA(n,S,y,r),l.push(C),u.set(S,C)),C}function M(y){if(--y.usedTimes===0){const S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:p,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:w}}function CA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function PA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ev(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,v,h){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:v,group:h},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.materialVariant=o(f),p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=v,p.group=h),e++,p}function c(f,d,m,x,v,h,p){p.reversedDepth===!0&&(v=-v);const _=a(f,d,m,x,v,h);m.transmission>0?i.push(_):m.transparent===!0?r.push(_):t.push(_)}function l(f,d,m,x,v,h){const p=a(f,d,m,x,v,h);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function u(f,d){t.length>1&&t.sort(f||PA),i.length>1&&i.sort(d||wv),r.length>1&&r.sort(d||wv)}function g(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:g,sort:u}}function LA(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ev,n.set(i,[o])):r>=s.length?(o=new Ev,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function IA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new tt};break;case"SpotLight":t={position:new F,direction:new F,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function NA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let DA=0;function UA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function FA(n){const e=new IA,t=NA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const r=new F,s=new Et,o=new Et;function a(l){let u=0,g=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let d=0,m=0,x=0,v=0,h=0,p=0,_=0,M=0,E=0,w=0,y=0,S=0,C=0,b=0;l.sort(UA);for(let k=0,U=l.length;k<U;k++){const N=l[k],q=N.color,V=N.intensity,B=N.distance;let X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Us?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=q.r*V,g+=q.g*V,f+=q.b*V;else if(N.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(N.sh.coefficients[A],V);b++}else if(N.isSunLight){const A=e.get(N);if(A.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const W=N.shadow,Y=t.get(N);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=X;const D=W.getViewportCount();for(let ge=0;ge<D;ge++)i.sunShadowMatrix[x+ge]=W.getMatrix(ge),i.sunShadowCascade[x+ge]=W._cascadeData[ge];x+=D,m++}i.sun[d]=A,d++}else if(N.isDirectionalLight){const A=e.get(N);if(A.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const W=N.shadow,Y=t.get(N);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.directionalShadow[v]=Y,i.directionalShadowMap[v]=X,i.directionalShadowMatrix[v]=N.shadow.matrix,E++}i.directional[v]=A,v++}else if(N.isSpotLight){const A=e.get(N);A.position.setFromMatrixPosition(N.matrixWorld),A.color.copy(q).multiplyScalar(V),A.distance=B,A.coneCos=Math.cos(N.angle),A.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),A.decay=N.decay,i.spot[p]=A;const W=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,W.updateMatrices(N),N.castShadow&&C++),i.spotLightMatrix[p]=W.matrix,N.castShadow){const Y=t.get(N);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=X,y++}p++}else if(N.isRectAreaLight){const A=e.get(N);A.color.copy(q).multiplyScalar(V),A.halfWidth.set(N.width*.5,0,0),A.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=A,_++}else if(N.isPointLight){const A=e.get(N);if(A.color.copy(N.color).multiplyScalar(N.intensity),A.distance=N.distance,A.decay=N.decay,N.castShadow){const W=N.shadow,Y=t.get(N);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,i.pointShadow[h]=Y,i.pointShadowMap[h]=X,i.pointShadowMatrix[h]=N.shadow.matrix,w++}i.point[h]=A,h++}else if(N.isHemisphereLight){const A=e.get(N);A.skyColor.copy(N.color).multiplyScalar(V),A.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[M]=A,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qe.LTC_FLOAT_1,i.rectAreaLTC2=Qe.LTC_FLOAT_2):(i.rectAreaLTC1=Qe.LTC_HALF_1,i.rectAreaLTC2=Qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=g,i.ambient[2]=f;const P=i.hash;(P.sunLength!==d||P.directionalLength!==v||P.pointLength!==h||P.spotLength!==p||P.rectAreaLength!==_||P.hemiLength!==M||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==y||P.numSpotMaps!==S||P.numLightProbes!==b)&&(i.sun.length=d,i.directional.length=v,i.spot.length=p,i.rectArea.length=_,i.point.length=h,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,P.sunLength=d,P.directionalLength=v,P.pointLength=h,P.spotLength=p,P.rectAreaLength=_,P.hemiLength=M,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=y,P.numSpotMaps=S,P.numLightProbes=b,i.version=DA++)}function c(l,u){let g=0,f=0,d=0,m=0,x=0,v=0;const h=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const M=l[p];if(M.isSunLight){const E=i.sun[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),g++}else if(M.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),f++}else if(M.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),m++}else if(M.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),o.identity(),s.copy(M.matrixWorld),s.premultiply(h),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),d++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),v++}}}return{setup:a,setupView:c,state:i}}function Tv(n){const e=new FA(n),t=[],i=[],r=[];function s(g){u.camera=g,t.length=0,i.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):t.push(g)}function a(g){i.push(g)}function c(){e.setup(t),r.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function l(g){e.setupView(t,g)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function OA(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Tv(n),e.set(r,[a])):s>=o.length?(a=new Tv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const zA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kA=`uniform sampler2D shadow_pass;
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
}`,BA=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],HA=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],bv=new Et,ya=new F,Mf=new F;function GA(n,e,t){let i=new fl;const r=new Ce,s=new Ce,o=new Gt,a=new Q2,c=new j2,l={},u=t.maxTextureSize,g={[Ds]:Ln,[Ln]:Ds,[an]:an},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:zA,fragmentShader:kA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ft;m.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ot(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let h=this.type;this.render=function(w,y,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===wx&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kc);const C=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Rs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const U=h!==this.type;U&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=w.length;N<q;N++){const V=w[N],B=V.shadow;if(B===void 0){ft("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const X=B.getFrameExtents();r.multiply(X),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,B.mapSize.y=s.y));const A=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=A,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ba){if(V.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Wn(r.x,r.y,{format:Us,type:Vn,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Vo(r.x,r.y,Oi),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=is,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mn,B.map.depthTexture.magFilter=Mn}else V.isPointLight?(B.map=new Z0(r.x),B.map.depthTexture=new Qx(r.x,rr)):(B.map=new Wn(r.x,r.y),B.map.depthTexture=new Vo(r.x,r.y,rr)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=is,this.type===Kc?(B.map.depthTexture.compareFunction=A?Dx:Nx,B.map.depthTexture.minFilter=Jn,B.map.depthTexture.magFilter=Jn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mn,B.map.depthTexture.magFilter=Mn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,S);const Y=B.camera.layers.mask&4294967294?B.camera.layers:S.layers;for(let D=0;D<W;D++){const ge=B.getCamera(D);if(V.isPointLight){const z=B.camera,ue=B.matrix,Me=V.distance||z.far;Me!==z.far&&(z.far=Me,z.updateProjectionMatrix()),ya.setFromMatrixPosition(V.matrixWorld),z.position.copy(ya),Mf.copy(z.position),Mf.add(BA[D]),z.up.copy(HA[D]),z.lookAt(Mf),z.updateMatrixWorld(),ue.makeTranslation(-ya.x,-ya.y,-ya.z),bv.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(bv,z.coordinateSystem,z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,D),n.clear();else{D===0&&(n.setRenderTarget(B.map),n.clear());const z=B.getViewport(D);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),k.viewport(o)}i=B.getFrustum(D),M(y,S,ge,V,Y,this.type)}B.isPointLightShadow!==!0&&this.type===ba&&p(B,S),B.needsUpdate=!1}h=this.type,v.needsUpdate=!1,n.setRenderTarget(C,b,P)};function p(w,y){const S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wn(r.x,r.y,{format:Us,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,S,d,x,null)}function _(w,y,S,C){let b=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=S.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const k=b.uuid,U=y.uuid;let N=l[k];N===void 0&&(N={},l[k]=N);let q=N[U];q===void 0&&(q=b.clone(),N[U]=q,y.addEventListener("dispose",E)),b=q}if(b.visible=y.visible,b.wireframe=y.wireframe,C===ba?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:g[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=n.properties.get(b);k.light=S}return b}function M(w,y,S,C,b,P){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===ba)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const N=e.update(w),q=w.material;if(Array.isArray(q)){const V=N.groups;for(let B=0,X=V.length;B<X;B++){const A=V[B],W=q[A.materialIndex];if(W&&W.visible){const Y=_(w,W,C,P);w.onBeforeShadow(n,w,y,S,N,Y,A),n.renderBufferDirect(S,null,N,Y,w,A),w.onAfterShadow(n,w,y,S,N,Y,A)}}}else if(q.visible){const V=_(w,q,C,P);w.onBeforeShadow(n,w,y,S,N,V,null),n.renderBufferDirect(S,null,N,V,w,null),w.onAfterShadow(n,w,y,S,N,V,null)}}const U=w.children;for(let N=0,q=U.length;N<q;N++)M(U[N],y,S,C,b,P)}function E(w){w.target.removeEventListener("dispose",E);for(const S in l){const C=l[S],b=w.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function VA(n,e){function t(){let H=!1;const ye=new Gt;let le=null;const He=new Gt(0,0,0,0);return{setMask:function(Oe){le!==Oe&&!H&&(n.colorMask(Oe,Oe,Oe,Oe),le=Oe)},setLocked:function(Oe){H=Oe},setClear:function(Oe,G,ne,Te,Q){Q===!0&&(Oe*=Te,G*=Te,ne*=Te),ye.set(Oe,G,ne,Te),He.equals(ye)===!1&&(n.clearColor(Oe,G,ne,Te),He.copy(ye))},reset:function(){H=!1,le=null,He.set(-1,0,0,0)}}}function i(){let H=!1,ye=!1,le=null,He=null,Oe=null;return{setReversed:function(G){if(ye!==G){const ne=e.get("EXT_clip_control");G?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ye=G;const Te=Oe;Oe=null,this.setClear(Te)}},getReversed:function(){return ye},setTest:function(G){G?pe(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(G){le!==G&&!H&&(n.depthMask(G),le=G)},setFunc:function(G){if(ye&&(G=Hw[G]),He!==G){switch(G){case Dd:n.depthFunc(n.NEVER);break;case Ud:n.depthFunc(n.ALWAYS);break;case Fd:n.depthFunc(n.LESS);break;case al:n.depthFunc(n.LEQUAL);break;case Od:n.depthFunc(n.EQUAL);break;case zd:n.depthFunc(n.GEQUAL);break;case kd:n.depthFunc(n.GREATER);break;case Bd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}He=G}},setLocked:function(G){H=G},setClear:function(G){Oe!==G&&(Oe=G,ye&&(G=1-G),n.clearDepth(G))},reset:function(){H=!1,le=null,He=null,Oe=null,ye=!1}}}function r(){let H=!1,ye=null,le=null,He=null,Oe=null,G=null,ne=null,Te=null,Q=null;return{setTest:function(Re){H||(Re?pe(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Re){ye!==Re&&!H&&(n.stencilMask(Re),ye=Re)},setFunc:function(Re,$e,Le){(le!==Re||He!==$e||Oe!==Le)&&(n.stencilFunc(Re,$e,Le),le=Re,He=$e,Oe=Le)},setOp:function(Re,$e,Le){(G!==Re||ne!==$e||Te!==Le)&&(n.stencilOp(Re,$e,Le),G=Re,ne=$e,Te=Le)},setLocked:function(Re){H=Re},setClear:function(Re){Q!==Re&&(n.clearStencil(Re),Q=Re)},reset:function(){H=!1,ye=null,le=null,He=null,Oe=null,G=null,ne=null,Te=null,Q=null}}}const s=new t,o=new i,a=new r;let c={};const l=new WeakMap;let u={},g={},f={},d=new WeakMap,m=[],x=null,v=!1,h=null,p=null,_=null,M=null,E=null,w=null,y=null,S=new tt(0,0,0),C=0,b=!1,P=null,k=null,U=null,N=null,q=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,X=0;const A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(A)[1]),B=X>=1):A.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),B=X>=2);let W=null,Y={};const D=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),z=new Gt().fromArray(D),ue=new Gt().fromArray(ge);function Me(H,ye,le,He){const Oe=new Uint8Array(4),G=n.createTexture();n.bindTexture(H,G),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<le;ne++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,He,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(ye+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return G}const we={};we[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(al),se(!1),oe(mg),pe(n.CULL_FACE),de(Rs);function pe(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function De(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function et(H,ye){return f[H]!==ye?(n.bindFramebuffer(H,ye),f[H]=ye,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ye),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ye(H,ye){let le=m,He=!1;if(H){le=d.get(ye),le===void 0&&(le=[],d.set(ye,le));const Oe=H.textures;if(le.length!==Oe.length||le[0]!==n.COLOR_ATTACHMENT0){for(let G=0,ne=Oe.length;G<ne;G++)le[G]=n.COLOR_ATTACHMENT0+G;le.length=Oe.length,He=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,He=!0);He&&n.drawBuffers(le)}function te(H){return x!==H?(n.useProgram(H),x=H,!0):!1}const Ee={[lo]:n.FUNC_ADD,[uw]:n.FUNC_SUBTRACT,[hw]:n.FUNC_REVERSE_SUBTRACT};Ee[fw]=n.MIN,Ee[dw]=n.MAX;const Z={[pw]:n.ZERO,[mw]:n.ONE,[gw]:n.SRC_COLOR,[Ex]:n.SRC_ALPHA,[Sw]:n.SRC_ALPHA_SATURATE,[_w]:n.DST_COLOR,[yw]:n.DST_ALPHA,[vw]:n.ONE_MINUS_SRC_COLOR,[Tx]:n.ONE_MINUS_SRC_ALPHA,[Mw]:n.ONE_MINUS_DST_COLOR,[xw]:n.ONE_MINUS_DST_ALPHA,[ww]:n.CONSTANT_COLOR,[Ew]:n.ONE_MINUS_CONSTANT_COLOR,[Tw]:n.CONSTANT_ALPHA,[bw]:n.ONE_MINUS_CONSTANT_ALPHA};function de(H,ye,le,He,Oe,G,ne,Te,Q,Re){if(H===Rs){v===!0&&(De(n.BLEND),v=!1);return}if(v===!1&&(pe(n.BLEND),v=!0),H!==cw){if(H!==h||Re!==b){if((p!==lo||E!==lo)&&(n.blendEquation(n.FUNC_ADD),p=lo,E=lo),Re)switch(H){case Ha:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.ONE,n.ONE);break;case gg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Tt("WebGLState: Invalid blending: ",H);break}else switch(H){case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gg:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vg:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",H);break}_=null,M=null,w=null,y=null,S.set(0,0,0),C=0,h=H,b=Re}return}Oe=Oe||ye,G=G||le,ne=ne||He,(ye!==p||Oe!==E)&&(n.blendEquationSeparate(Ee[ye],Ee[Oe]),p=ye,E=Oe),(le!==_||He!==M||G!==w||ne!==y)&&(n.blendFuncSeparate(Z[le],Z[He],Z[G],Z[ne]),_=le,M=He,w=G,y=ne),(Te.equals(S)===!1||Q!==C)&&(n.blendColor(Te.r,Te.g,Te.b,Q),S.copy(Te),C=Q),h=H,b=!1}function ie(H,ye){H.side===an?De(n.CULL_FACE):pe(n.CULL_FACE);let le=H.side===Ln;ye&&(le=!le),se(le),H.blending===Ha&&H.transparent===!1?de(Rs):de(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const He=H.stencilWrite;a.setTest(He),He&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(H){P!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),P=H)}function oe(H){H!==aw?(pe(n.CULL_FACE),H!==k&&(H===mg?n.cullFace(n.BACK):H===lw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),k=H}function Ae(H){H!==U&&(B&&n.lineWidth(H),U=H)}function be(H,ye,le){H?(pe(n.POLYGON_OFFSET_FILL),(N!==ye||q!==le)&&(N=ye,q=le,o.getReversed()&&(ye=-ye,le=-le),n.polygonOffset(ye,le))):De(n.POLYGON_OFFSET_FILL)}function je(H){H?pe(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function We(H){H===void 0&&(H=n.TEXTURE0+V-1),W!==H&&(n.activeTexture(H),W=H)}function J(H,ye,le){le===void 0&&(W===null?le=n.TEXTURE0+V-1:le=W);let He=Y[le];He===void 0&&(He={type:void 0,texture:void 0},Y[le]=He),(He.type!==H||He.texture!==ye)&&(W!==le&&(n.activeTexture(le),W=le),n.bindTexture(H,ye||we[H]),He.type=H,He.texture=ye)}function O(){const H=Y[W];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(H){Tt("WebGLState:",H)}}function Ie(){try{n.compressedTexImage3D(...arguments)}catch(H){Tt("WebGLState:",H)}}function Ze(){try{n.texSubImage2D(...arguments)}catch(H){Tt("WebGLState:",H)}}function fe(){try{n.texSubImage3D(...arguments)}catch(H){Tt("WebGLState:",H)}}function at(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Tt("WebGLState:",H)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Tt("WebGLState:",H)}}function qe(){try{n.texStorage2D(...arguments)}catch(H){Tt("WebGLState:",H)}}function I(){try{n.texStorage3D(...arguments)}catch(H){Tt("WebGLState:",H)}}function T(){try{n.texImage2D(...arguments)}catch(H){Tt("WebGLState:",H)}}function j(){try{n.texImage3D(...arguments)}catch(H){Tt("WebGLState:",H)}}function Se(H){return g[H]!==void 0?g[H]:n.getParameter(H)}function ve(H,ye){g[H]!==ye&&(n.pixelStorei(H,ye),g[H]=ye)}function Ne(H){z.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),z.copy(H))}function ze(H){ue.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ue.copy(H))}function me(H,ye){let le=l.get(ye);le===void 0&&(le=new WeakMap,l.set(ye,le));let He=le.get(H);He===void 0&&(He=n.getUniformBlockIndex(ye,H.name),n.uniformBlockBinding(ye,He,He),le.set(H,He))}function xe(H,ye,le){const Oe=l.get(ye).get(H);c[Oe]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,Oe,le),c[Oe]=le)}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},g={},W=null,Y={},f={},c={},d=new WeakMap,m=[],x=null,v=!1,h=null,p=null,_=null,M=null,E=null,w=null,y=null,S=new tt(0,0,0),C=0,b=!1,P=null,k=null,U=null,N=null,q=null,z.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:De,bindFramebuffer:et,drawBuffers:Ye,useProgram:te,setBlending:de,setMaterial:ie,setFlipSided:se,setCullFace:oe,setLineWidth:Ae,setPolygonOffset:be,setScissorTest:je,activeTexture:We,bindTexture:J,unbindTexture:O,compressedTexImage2D:Pe,compressedTexImage3D:Ie,texImage2D:T,texImage3D:j,pixelStorei:ve,getParameter:Se,updateUBOMapping:me,uniformBlockBinding:xe,texStorage2D:qe,texStorage3D:I,texSubImage2D:Ze,texSubImage3D:fe,compressedTexSubImage2D:at,compressedTexSubImage3D:_e,scissor:Ne,viewport:ze,reset:Fe}}function WA(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,g=new Set;let f;const d=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(I,T){return v?new OffscreenCanvas(I,T):Iu("canvas")}function p(I,T,j){let Se=1;const ve=qe(I);if((ve.width>j||ve.height>j)&&(Se=j/Math.max(ve.width,ve.height)),Se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ne=Math.floor(Se*ve.width),ze=Math.floor(Se*ve.height);f===void 0&&(f=h(Ne,ze));const me=T?h(Ne,ze):f;return me.width=Ne,me.height=ze,me.getContext("2d").drawImage(I,0,0,Ne,ze),ft("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Ne+"x"+ze+")."),me}else return"data"in I&&ft("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function _(I){return I.generateMipmaps}function M(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(I,T,j,Se,ve,Ne=!1){if(I!==null){if(n[I]!==void 0)return n[I];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ze;Se&&(ze=e.get("EXT_texture_norm16"),ze||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=T;if(T===n.RED&&(j===n.FLOAT&&(me=n.R32F),j===n.HALF_FLOAT&&(me=n.R16F),j===n.UNSIGNED_BYTE&&(me=n.R8),j===n.UNSIGNED_SHORT&&ze&&(me=ze.R16_EXT),j===n.SHORT&&ze&&(me=ze.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(me=n.R8UI),j===n.UNSIGNED_SHORT&&(me=n.R16UI),j===n.UNSIGNED_INT&&(me=n.R32UI),j===n.BYTE&&(me=n.R8I),j===n.SHORT&&(me=n.R16I),j===n.INT&&(me=n.R32I)),T===n.RG&&(j===n.FLOAT&&(me=n.RG32F),j===n.HALF_FLOAT&&(me=n.RG16F),j===n.UNSIGNED_BYTE&&(me=n.RG8),j===n.UNSIGNED_SHORT&&ze&&(me=ze.RG16_EXT),j===n.SHORT&&ze&&(me=ze.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(me=n.RG8UI),j===n.UNSIGNED_SHORT&&(me=n.RG16UI),j===n.UNSIGNED_INT&&(me=n.RG32UI),j===n.BYTE&&(me=n.RG8I),j===n.SHORT&&(me=n.RG16I),j===n.INT&&(me=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(me=n.RGB8UI),j===n.UNSIGNED_SHORT&&(me=n.RGB16UI),j===n.UNSIGNED_INT&&(me=n.RGB32UI),j===n.BYTE&&(me=n.RGB8I),j===n.SHORT&&(me=n.RGB16I),j===n.INT&&(me=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),j===n.UNSIGNED_INT&&(me=n.RGBA32UI),j===n.BYTE&&(me=n.RGBA8I),j===n.SHORT&&(me=n.RGBA16I),j===n.INT&&(me=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&ze&&(me=ze.RGB16_EXT),j===n.SHORT&&ze&&(me=ze.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(me=n.R11F_G11F_B10F)),T===n.RGBA){const xe=Ne?Lu:St.getTransfer(ve);j===n.FLOAT&&(me=n.RGBA32F),j===n.HALF_FLOAT&&(me=n.RGBA16F),j===n.UNSIGNED_BYTE&&(me=xe===Ct?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&ze&&(me=ze.RGBA16_EXT),j===n.SHORT&&ze&&(me=ze.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function y(I,T){let j;return I?T===null||T===rr||T===Ho?j=n.DEPTH24_STENCIL8:T===Oi?j=n.DEPTH32F_STENCIL8:T===ul&&(j=n.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rr||T===Ho?j=n.DEPTH_COMPONENT24:T===Oi?j=n.DEPTH_COMPONENT32F:T===ul&&(j=n.DEPTH_COMPONENT16),j}function S(I,T){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Jn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){const T=new WeakRef(I);i.get(I).__ref=T,m.add(T),x.register(I,T,T)}function b(I){const T=i.get(I).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function P(I){U(I.target)}function k(I){N(I.target)}function U(I){I.removeEventListener("dispose",P),b(I),V(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&g.delete(I)}function N(I){I.removeEventListener("dispose",k),b(I),X(I)}function q(){for(const I of m){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):U(T))}m.clear(),g.clear()}function V(I){const T=i.get(I);if(T.__webglInit===void 0)return;const j=I.source,Se=d.get(j);if(Se){const ve=Se[T.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&B(I),Object.keys(Se).length===0&&d.delete(j)}i.remove(I)}function B(I){const T=i.get(I);n.deleteTexture(T.__webglTexture);const j=I.source,Se=d.get(j);delete Se[T.__cacheKey],o.memory.textures--}function X(I){const T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const j=I.depthTexture;if(j&&j.renderTarget===I&&U(j),I.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(T.__webglFramebuffer[ve]))for(let Ne=0;Ne<T.__webglFramebuffer[ve].length;Ne++)n.deleteFramebuffer(T.__webglFramebuffer[ve][Ne]);else n.deleteFramebuffer(T.__webglFramebuffer[ve]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ve])}else{if(Array.isArray(T.__webglFramebuffer))for(let ve=0;ve<T.__webglFramebuffer.length;ve++)n.deleteFramebuffer(T.__webglFramebuffer[ve]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ve=0;ve<T.__webglColorRenderbuffer.length;ve++)T.__webglColorRenderbuffer[ve]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ve]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Se=I.textures;for(let ve=0,Ne=Se.length;ve<Ne;ve++){const ze=i.get(Se[ve]);ze.__webglTexture&&(n.deleteTexture(ze.__webglTexture),o.memory.textures--),i.remove(Se[ve])}i.remove(I)}let A=0;function W(){A=0}function Y(){return A}function D(I){A=I}function ge(){const I=A;return I>=r.maxTextures&&ft("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),A+=1,I}function z(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ue(I,T){const j=i.get(I);if(I.isVideoTexture&&at(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){const Se=I.image;if(Se===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(j,I,T);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function Me(I,T){const j=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){ie(j,I,T);return}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function we(I,T){const j=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){ie(j,I,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function pe(I,T){const j=i.get(I);if(I.version>0&&j.__version!==I.version){se(j,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}const De={[cl]:n.REPEAT,[vr]:n.CLAMP_TO_EDGE,[Hd]:n.MIRRORED_REPEAT},et={[Mn]:n.NEAREST,[Cw]:n.NEAREST_MIPMAP_NEAREST,[ql]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Gh]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},Ye={[Nw]:n.NEVER,[Ux]:n.ALWAYS,[Dw]:n.LESS,[Nx]:n.LEQUAL,[Uw]:n.EQUAL,[Dx]:n.GEQUAL,[Fw]:n.GREATER,[Ow]:n.NOTEQUAL};function te(I,T){if(T.type===Oi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Jn||T.magFilter===Gh||T.magFilter===ql||T.magFilter===Xr||T.minFilter===Jn||T.minFilter===Gh||T.minFilter===ql||T.minFilter===Xr)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,De[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,De[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,De[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,et[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,et[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==ql&&T.minFilter!==Xr||T.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(I,T){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),C(T));const Se=T.source;let ve=d.get(Se);ve===void 0&&(ve={},d.set(Se,ve));const Ne=z(T);if(Ne!==I.__cacheKey){ve[Ne]===void 0&&(ve[Ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ve[Ne].usedTimes++;const ze=ve[I.__cacheKey];ze!==void 0&&(ve[I.__cacheKey].usedTimes--,ze.usedTimes===0&&B(T)),I.__cacheKey=Ne,I.__webglTexture=ve[Ne].texture}return j}function Z(I,T,j){return Math.floor(Math.floor(I/j)/T)}function de(I,T,j,Se){const Ne=I.updateRanges;if(Ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,Se,T.data);else{Ne.sort((H,ye)=>H.start-ye.start);let ze=0;for(let H=1;H<Ne.length;H++){const ye=Ne[ze],le=Ne[H],He=ye.start+ye.count,Oe=Z(le.start,T.width,4),G=Z(ye.start,T.width,4);le.start<=He+1&&Oe===G&&Z(le.start+le.count-1,T.width,4)===Oe?ye.count=Math.max(ye.count,le.start+le.count-ye.start):(++ze,Ne[ze]=le)}Ne.length=ze+1;const me=t.getParameter(n.UNPACK_ROW_LENGTH),xe=t.getParameter(n.UNPACK_SKIP_PIXELS),Fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let H=0,ye=Ne.length;H<ye;H++){const le=Ne[H],He=Math.floor(le.start/4),Oe=Math.ceil(le.count/4),G=He%T.width,ne=Math.floor(He/T.width),Te=Oe,Q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,G),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(n.TEXTURE_2D,0,G,ne,Te,Q,j,Se,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,me),t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function ie(I,T,j){let Se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Se=n.TEXTURE_3D);const ve=Ee(I,T),Ne=T.source;t.bindTexture(Se,I.__webglTexture,n.TEXTURE0+j);const ze=i.get(Ne);if(Ne.version!==ze.__version||ve===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Q=St.getPrimaries(St.workingColorSpace),Re=T.colorSpace===Gr?null:St.getPrimaries(T.colorSpace),$e=T.colorSpace===Gr||Q===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let xe=p(T.image,!1,r.maxTextureSize);xe=_e(T,xe);const Fe=s.convert(T.format,T.colorSpace),H=s.convert(T.type);let ye=w(T.internalFormat,Fe,H,T.normalized,T.colorSpace,T.isVideoTexture);te(Se,T);let le;const He=T.mipmaps,Oe=T.isVideoTexture!==!0,G=ze.__version===void 0||ve===!0,ne=Ne.dataReady,Te=S(T,xe);if(T.isDepthTexture)ye=y(T.format===qr,T.type),G&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,ye,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,ye,xe.width,xe.height,0,Fe,H,null));else if(T.isDataTexture)if(He.length>0){Oe&&G&&t.texStorage2D(n.TEXTURE_2D,Te,ye,He[0].width,He[0].height);for(let Q=0,Re=He.length;Q<Re;Q++)le=He[Q],Oe?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,Fe,H,le.data):t.texImage2D(n.TEXTURE_2D,Q,ye,le.width,le.height,0,Fe,H,le.data);T.generateMipmaps=!1}else Oe?(G&&t.texStorage2D(n.TEXTURE_2D,Te,ye,xe.width,xe.height),ne&&de(T,xe,Fe,H)):t.texImage2D(n.TEXTURE_2D,0,ye,xe.width,xe.height,0,Fe,H,xe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Oe&&G&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ye,He[0].width,He[0].height,xe.depth);for(let Q=0,Re=He.length;Q<Re;Q++)if(le=He[Q],T.format!==ji)if(Fe!==null)if(Oe){if(ne)if(T.layerUpdates.size>0){const $e=sv(le.width,le.height,T.format,T.type);for(const Le of T.layerUpdates){const ut=le.data.subarray(Le*$e/le.data.BYTES_PER_ELEMENT,(Le+1)*$e/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Le,le.width,le.height,1,Fe,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,xe.depth,Fe,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,ye,le.width,le.height,xe.depth,0,le.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,xe.depth,Fe,H,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,ye,le.width,le.height,xe.depth,0,Fe,H,le.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Oe&&G&&t.texStorage2D(n.TEXTURE_2D,Te,ye,He[0].width,He[0].height);for(let Q=0,Re=He.length;Q<Re;Q++)le=He[Q],T.format!==ji?Fe!==null?Oe?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,Fe,le.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,ye,le.width,le.height,0,le.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,Fe,H,le.data):t.texImage2D(n.TEXTURE_2D,Q,ye,le.width,le.height,0,Fe,H,le.data)}else if(T.isDataArrayTexture)if(Oe){if(G&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ye,xe.width,xe.height,xe.depth),ne)if(T.layerUpdates.size>0){const Q=sv(xe.width,xe.height,T.format,T.type);for(const Re of T.layerUpdates){const $e=xe.data.subarray(Re*Q/xe.data.BYTES_PER_ELEMENT,(Re+1)*Q/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Re,xe.width,xe.height,1,Fe,H,$e)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Fe,H,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ye,xe.width,xe.height,xe.depth,0,Fe,H,xe.data);else if(T.isData3DTexture)Oe?(G&&t.texStorage3D(n.TEXTURE_3D,Te,ye,xe.width,xe.height,xe.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Fe,H,xe.data)):t.texImage3D(n.TEXTURE_3D,0,ye,xe.width,xe.height,xe.depth,0,Fe,H,xe.data);else if(T.isFramebufferTexture){if(G)if(Oe)t.texStorage2D(n.TEXTURE_2D,Te,ye,xe.width,xe.height);else{let Q=xe.width,Re=xe.height;for(let $e=0;$e<Te;$e++)t.texImage2D(n.TEXTURE_2D,$e,ye,Q,Re,0,Fe,H,null),Q>>=1,Re>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const Q=n.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),xe.parentNode!==Q){Q.appendChild(xe),g.add(T),Q.onpaint=Re=>{const $e=Re.changedElements;for(const Le of g)$e.includes(Le.image)&&(Le.needsUpdate=!0)},Q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xe);else{const $e=n.RGBA,Le=n.RGBA,ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,Le,ut,xe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(He.length>0){if(Oe&&G){const Q=qe(He[0]);t.texStorage2D(n.TEXTURE_2D,Te,ye,Q.width,Q.height)}for(let Q=0,Re=He.length;Q<Re;Q++)le=He[Q],Oe?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Fe,H,le):t.texImage2D(n.TEXTURE_2D,Q,ye,Fe,H,le);T.generateMipmaps=!1}else if(Oe){if(G){const Q=qe(xe);t.texStorage2D(n.TEXTURE_2D,Te,ye,Q.width,Q.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,H,xe)}else t.texImage2D(n.TEXTURE_2D,0,ye,Fe,H,xe);_(T)&&T.mipmapsAutoUpdate===!0&&M(Se),ze.__version=Ne.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function se(I,T,j){if(T.image.length!==6)return;const Se=Ee(I,T),ve=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+j);const Ne=i.get(ve);if(ve.version!==Ne.__version||Se===!0){t.activeTexture(n.TEXTURE0+j);const ze=St.getPrimaries(St.workingColorSpace),me=T.colorSpace===Gr?null:St.getPrimaries(T.colorSpace),xe=T.colorSpace===Gr||ze===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Fe=T.isCompressedTexture||T.image[0].isCompressedTexture,H=T.image[0]&&T.image[0].isDataTexture,ye=[];for(let Le=0;Le<6;Le++)!Fe&&!H?ye[Le]=p(T.image[Le],!0,r.maxCubemapSize):ye[Le]=H?T.image[Le].image:T.image[Le],ye[Le]=_e(T,ye[Le]);const le=ye[0],He=s.convert(T.format,T.colorSpace),Oe=s.convert(T.type);let G=w(T.internalFormat,He,Oe,T.normalized,T.colorSpace);const ne=T.isVideoTexture!==!0,Te=Ne.__version===void 0||Se===!0,Q=ve.dataReady;let Re=S(T,le);te(n.TEXTURE_CUBE_MAP,T);let $e;if(T.isDepthTexture){if(G=y(T.format===qr,T.type),Te)if(ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,le.width,le.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,G,le.width,le.height,0,He,Oe,null)}else if(Fe){ne&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,G,le.width,le.height);for(let Le=0;Le<6;Le++){$e=ye[Le].mipmaps;for(let ut=0;ut<$e.length;ut++){const At=$e[ut];T.format!==ji?He!==null?ne?Q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ut,0,0,At.width,At.height,He,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ut,G,At.width,At.height,0,At.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ut,0,0,At.width,At.height,He,Oe,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ut,G,At.width,At.height,0,He,Oe,At.data)}}}else{if($e=T.mipmaps,ne&&Te){$e.length>0&&Re++;const Le=qe(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,G,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(H){ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ye[Le].width,ye[Le].height,He,Oe,ye[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,G,ye[Le].width,ye[Le].height,0,He,Oe,ye[Le].data);for(let ut=0;ut<$e.length;ut++){const Rt=$e[ut].image[Le].image;ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ut+1,0,0,Rt.width,Rt.height,He,Oe,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ut+1,G,Rt.width,Rt.height,0,He,Oe,Rt.data)}}else{ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,He,Oe,ye[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,G,He,Oe,ye[Le]);for(let ut=0;ut<$e.length;ut++){const At=$e[ut];ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ut+1,0,0,He,Oe,At.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ut+1,G,He,Oe,At.image[Le])}}}_(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ne.__version=ve.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function oe(I,T,j,Se,ve,Ne){const ze=s.convert(j.format,j.colorSpace),me=s.convert(j.type),xe=w(j.internalFormat,ze,me,j.normalized,j.colorSpace),Fe=i.get(T),H=i.get(j);if(H.__renderTarget=T,!Fe.__hasExternalTextures){const ye=Math.max(1,T.width>>Ne),le=Math.max(1,T.height>>Ne);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,Ne,xe,ye,le,T.depth,0,ze,me,null):t.texImage2D(ve,Ne,xe,ye,le,0,ze,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ve,H.__webglTexture,0,Ze(T)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,ve,H.__webglTexture,Ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(I,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){const Se=T.depthTexture,ve=Se&&Se.isDepthTexture?Se.type:null,Ne=y(T.stencilBuffer,ve),ze=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(T),Ne,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(T),Ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,I)}else{const Se=T.textures;for(let ve=0;ve<Se.length;ve++){const Ne=Se[ve],ze=s.convert(Ne.format,Ne.colorSpace),me=s.convert(Ne.type),xe=w(Ne.internalFormat,ze,me,Ne.normalized,Ne.colorSpace);fe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(T),xe,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(T),xe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,xe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(I,T,j){const Se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ve=i.get(T.depthTexture);ve.__renderTarget=T;const Ne=Se?T.depthTexture.image[0]:T.depthTexture.image;(!ve.__webglTexture||Ne.width!==T.width||Ne.height!==T.height)&&(Ne.width=T.width,Ne.height=T.height,T.depthTexture.needsUpdate=!0),Se?pe(T.depthTexture,0):ue(T.depthTexture,0);const ze=ve.__webglTexture,me=Ze(T),xe=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Fe=T.depthTexture.format===qr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===is)fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,xe,ze,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,xe,ze,0);else if(T.depthTexture.format===qr)fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,xe,ze,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,xe,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(I){const T=i.get(I),j=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const Se=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Se){const ve=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Se.removeEventListener("dispose",ve)};Se.addEventListener("dispose",ve),T.__depthDisposeCallback=ve}T.__boundDepthTexture=Se}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let Se=0;Se<6;Se++)be(T.__webglFramebuffer[Se],I,Se);else I.texture.mipmaps.length>0?be(T.__webglFramebuffer[0],I,0):be(T.__webglFramebuffer,I,0);else if(j){T.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Se]),T.__webglDepthbuffer[Se]===void 0)T.__webglDepthbuffer[Se]=n.createRenderbuffer(),Ae(T.__webglDepthbuffer[Se],I,!1);else{const ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=T.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,Ne)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ae(T.__webglDepthbuffer,I,!1);else{const ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,Ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(I,T,j){const Se=i.get(I);T!==void 0&&oe(Se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&je(I)}function J(I){const T=I.texture,j=i.get(I),Se=i.get(T);I.addEventListener("dispose",k),C(I);const ve=I.textures,Ne=I.isWebGLCubeRenderTarget===!0,ze=ve.length>1;if(ze||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=T.version,o.memory.textures++),Ne){j.__webglFramebuffer=[];for(let me=0;me<6;me++)if(T.mipmaps.length>0){j.__webglFramebuffer[me]=[];for(let xe=0;xe<T.mipmaps.length;xe++)j.__webglFramebuffer[me][xe]=n.createFramebuffer()}else j.__webglFramebuffer[me]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let me=0;me<T.mipmaps.length;me++)j.__webglFramebuffer[me]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(ze)for(let me=0,xe=ve.length;me<xe;me++){const Fe=i.get(ve[me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let me=0;me<ve.length;me++){const xe=ve[me];j.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[me]);const Fe=s.convert(xe.format,xe.colorSpace),H=s.convert(xe.type),ye=w(xe.internalFormat,Fe,H,xe.normalized,xe.colorSpace,I.isXRRenderTarget===!0),le=Ze(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,ye,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,j.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),te(n.TEXTURE_CUBE_MAP,T);for(let me=0;me<6;me++)if(T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)oe(j.__webglFramebuffer[me][xe],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else oe(j.__webglFramebuffer[me],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);_(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let me=0,xe=ve.length;me<xe;me++){const Fe=ve[me],H=i.get(Fe);let ye=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,H.__webglTexture),te(ye,Fe),oe(j.__webglFramebuffer,I,Fe,n.COLOR_ATTACHMENT0+me,ye,0),_(Fe)&&M(ye)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Se.__webglTexture),te(me,T),T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)oe(j.__webglFramebuffer[xe],I,T,n.COLOR_ATTACHMENT0,me,xe);else oe(j.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,me,0);_(T)?M(me):T.mipmaps.length>0&&n.texParameteri(me,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&je(I)}function O(I){const T=I.textures;for(let j=0,Se=T.length;j<Se;j++){const ve=T[j];if(_(ve)&&ve.mipmapsAutoUpdate===!0){const Ne=E(I),ze=i.get(ve).__webglTexture;t.bindTexture(Ne,ze),M(Ne),t.unbindTexture()}}}const Pe=[];function Ie(I){if(I.samples>0){if(fe(I)===!1){const T=I.textures,j=I.width,Se=I.height;let ve=n.COLOR_BUFFER_BIT;const Ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(I),me=T.length>1;if(me)for(let Fe=0;Fe<T.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Fe=0;Fe<T.length;Fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Fe]);const H=i.get(T[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,j,Se,0,0,j,Se,ve,n.NEAREST),c===!0&&(Pe.length=0,Pe.push(n.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Pe.push(Ne),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Fe=0;Fe<T.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Fe]);const H=i.get(T[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){const T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ze(I){return Math.min(r.maxSamples,I.samples)}function fe(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function at(I){const T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function _e(I,T){const j=I.colorSpace,Se=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Pu&&j!==Gr&&(St.getTransfer(j)===Ct?(Se!==ji||ve!==ci)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",j)),T}function qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=W,this.getTextureUnits=Y,this.setTextureUnits=D,this.setTexture2D=ue,this.setTexture2DArray=Me,this.setTexture3D=we,this.setTextureCube=pe,this.rebindTextures=We,this.setupRenderTarget=J,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=fe,this.dispose=q}function XA(n,e){function t(i,r=Gr){let s;const o=St.getTransfer(r);if(i===ci)return n.UNSIGNED_BYTE;if(i===N0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===D0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Px)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ax)return n.BYTE;if(i===Rx)return n.SHORT;if(i===ul)return n.UNSIGNED_SHORT;if(i===I0)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Lx)return n.ALPHA;if(i===Ix)return n.RGB;if(i===ji)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===qr)return n.DEPTH_STENCIL;if(i===U0)return n.RED;if(i===F0)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===O0)return n.RG_INTEGER;if(i===z0)return n.RGBA_INTEGER;if(i===Zc||i===Jc||i===Qc||i===jc)if(o===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Zc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Zc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gd||i===Vd||i===Wd||i===Xd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Gd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qd||i===Yd||i===$d||i===Kd||i===Zd||i===Ru||i===Jd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===qd||i===Yd)return o===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$d)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kd)return s.COMPRESSED_R11_EAC;if(i===Zd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ru)return s.COMPRESSED_RG11_EAC;if(i===Jd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qd||i===jd||i===ep||i===tp||i===np||i===ip||i===rp||i===sp||i===op||i===ap||i===lp||i===cp||i===up||i===hp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Qd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ep)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tp)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===np)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ip)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rp)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sp)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===op)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ap)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lp)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cp)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===up)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hp)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fp||i===dp||i===pp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===fp)return o===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mp||i===gp||i===Cu||i===vp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===mp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const qA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YA=`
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

}`;class $A{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new jx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zt({vertexShader:qA,fragmentShader:YA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KA extends Bs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,g=null,f=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",v=new $A,h={},p=t.getContextAttributes();let _=null,M=null;const E=[],w=[],y=new Ce;let S=null,C=null;const b=new Kn;b.viewport=new Gt;const P=new Kn;P.viewport=new Gt;const k=[b,P],U=new sE;let N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ue=E[z];return ue===void 0&&(ue=new Qh,E[z]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(z){let ue=E[z];return ue===void 0&&(ue=new Qh,E[z]=ue),ue.getGripSpace()},this.getHand=function(z){let ue=E[z];return ue===void 0&&(ue=new Qh,E[z]=ue),ue.getHandSpace()};function V(z){const ue=w.indexOf(z.inputSource);if(ue===-1)return;const Me=E[ue];Me!==void 0&&(Me.update(z.inputSource,z.frame,l||o),Me.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",X);for(let z=0;z<E.length;z++){const ue=w[z];ue!==null&&(w[z]=null,E[z].disconnect(ue))}N=null,q=null,v.reset();for(const z in h)delete h[z];if(e.setRenderTarget(_),d=null,f=null,g=null,r=null,M=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),C!==null){const z=C.camera;z.fov=C.fov,z.zoom=C.zoom,z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return g===null&&x&&(g=new XRWebGLBinding(r,t)),g},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",B),r.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,we=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=p.stencil?qr:is,we=p.stencil?Ho:rr);const De={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};g=this.getBinding(),f=g.createProjectionLayer(De),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Wn(f.textureWidth,f.textureHeight,{format:ji,type:ci,depthTexture:new Vo(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Me={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Wn(d.framebufferWidth,d.framebufferHeight,{format:ji,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ge.setContext(r),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(z){for(let ue=0;ue<z.removed.length;ue++){const Me=z.removed[ue],we=w.indexOf(Me);we>=0&&(w[we]=null,E[we].disconnect(Me))}for(let ue=0;ue<z.added.length;ue++){const Me=z.added[ue];let we=w.indexOf(Me);if(we===-1){for(let De=0;De<E.length;De++)if(De>=w.length){w.push(Me),we=De;break}else if(w[De]===null){w[De]=Me,we=De;break}if(we===-1)break}const pe=E[we];pe&&pe.connect(Me)}}function A(z,ue){ue===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ue.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let ue=z.near,Me=z.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),U.near=P.near=b.near=ue,U.far=P.far=b.far=Me,(N!==U.near||q!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,q=U.far),U.layers.mask=z.layers.mask|6,b.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;const we=z.parent,pe=U.cameras;A(U,we);for(let De=0;De<pe.length;De++)A(pe[De],we);U.projectionMatrix.copy(b.projectionMatrix),U.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&z.isPerspectiveCamera&&(C={camera:z,fov:z.fov,zoom:z.zoom}),W(z,U,we)};function W(z,ue,Me){Me===null?z.matrix.copy(ue.matrixWorld):(z.matrix.copy(Me.matrixWorld),z.matrix.invert(),z.matrix.multiply(ue.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ue.projectionMatrix),z.projectionMatrixInverse.copy(ue.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Du*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(U)},this.getCameraTexture=function(z){return h[z]};let Y=null;function D(z,ue){if(u=ue.getViewerPose(l||o),m=ue,u!==null){const Me=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let we=!1;Me.length!==U.cameras.length&&(U.cameras.length=0,we=!0);for(let Ye=0;Ye<Me.length;Ye++){const te=Me[Ye];let Ee=null;if(d!==null)Ee=d.getViewport(te);else{const de=g.getViewSubImage(f,te);Ee=de.viewport,Ye===0&&(e.setRenderTargetTextures(M,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(M))}let Z=k[Ye];Z===void 0&&(Z=new Kn,Z.layers.enable(Ye),Z.viewport=new Gt,k[Ye]=Z),Z.matrix.fromArray(te.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(te.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ye===0&&(U.matrix.copy(Z.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),we===!0&&U.cameras.push(Z)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){g=i.getBinding();const Ye=g.getDepthInformation(Me[0]);Ye&&Ye.isValid&&Ye.texture&&v.init(Ye,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),g=i.getBinding();for(let Ye=0;Ye<Me.length;Ye++){const te=Me[Ye].camera;if(te){let Ee=h[te];Ee||(Ee=new jx,h[te]=Ee);const Z=g.getCameraImage(te);Ee.sourceTexture=Z}}}}for(let Me=0;Me<E.length;Me++){const we=w[Me],pe=E[Me];we!==null&&pe!==void 0&&pe.update(we,ue,l||o)}Y&&Y(z,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),m=null}const ge=new d_;ge.setAnimationLoop(D),this.setAnimationLoop=function(z){Y=z},this.dispose=function(){}}}const ZA=new Et,w_=new pt;w_.set(-1,0,0,0,1,0,0,0,1);function JA(n,e){function t(v,h){v.matrixAutoUpdate===!0&&v.updateMatrix(),h.value.copy(v.matrix)}function i(v,h){h.color.getRGB(v.fogColor.value,c_(n)),h.isFog?(v.fogNear.value=h.near,v.fogFar.value=h.far):h.isFogExp2&&(v.fogDensity.value=h.density)}function r(v,h,p,_,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(v,h):h.isMeshLambertMaterial?(s(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(v,h),g(v,h)):h.isMeshPhongMaterial?(s(v,h),u(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(v,h),f(v,h),h.isMeshPhysicalMaterial&&d(v,h,M)):h.isMeshMatcapMaterial?(s(v,h),m(v,h)):h.isMeshDepthMaterial?s(v,h):h.isMeshDistanceMaterial?(s(v,h),x(v,h)):h.isMeshNormalMaterial?s(v,h):h.isLineBasicMaterial?(o(v,h),h.isLineDashedMaterial&&a(v,h)):h.isPointsMaterial?c(v,h,p,_):h.isSpriteMaterial?l(v,h):h.isShadowMaterial?(v.color.value.copy(h.color),v.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(v,h){v.opacity.value=h.opacity,h.color&&v.diffuse.value.copy(h.color),h.emissive&&v.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.bumpMap&&(v.bumpMap.value=h.bumpMap,t(h.bumpMap,v.bumpMapTransform),v.bumpScale.value=h.bumpScale,h.side===Ln&&(v.bumpScale.value*=-1)),h.normalMap&&(v.normalMap.value=h.normalMap,t(h.normalMap,v.normalMapTransform),v.normalScale.value.copy(h.normalScale),h.side===Ln&&v.normalScale.value.negate()),h.displacementMap&&(v.displacementMap.value=h.displacementMap,t(h.displacementMap,v.displacementMapTransform),v.displacementScale.value=h.displacementScale,v.displacementBias.value=h.displacementBias),h.emissiveMap&&(v.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,v.emissiveMapTransform)),h.specularMap&&(v.specularMap.value=h.specularMap,t(h.specularMap,v.specularMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest);const p=e.get(h),_=p.envMap,M=p.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(ZA.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(w_),v.reflectivity.value=h.reflectivity,v.ior.value=h.ior,v.refractionRatio.value=h.refractionRatio),h.lightMap&&(v.lightMap.value=h.lightMap,v.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,v.lightMapTransform)),h.aoMap&&(v.aoMap.value=h.aoMap,v.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,v.aoMapTransform))}function o(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform))}function a(v,h){v.dashSize.value=h.dashSize,v.totalSize.value=h.dashSize+h.gapSize,v.scale.value=h.scale}function c(v,h,p,_){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.size.value=h.size*p,v.scale.value=_*.5,h.map&&(v.map.value=h.map,t(h.map,v.uvTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function l(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.rotation.value=h.rotation,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function u(v,h){v.specular.value.copy(h.specular),v.shininess.value=Math.max(h.shininess,1e-4)}function g(v,h){h.gradientMap&&(v.gradientMap.value=h.gradientMap)}function f(v,h){v.metalness.value=h.metalness,h.metalnessMap&&(v.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,v.metalnessMapTransform)),v.roughness.value=h.roughness,h.roughnessMap&&(v.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,v.roughnessMapTransform)),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)}function d(v,h,p){v.ior.value=h.ior,h.diffuseRoughness>0&&(v.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),h.sheen>0&&(v.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),v.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(v.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,v.sheenColorMapTransform)),h.sheenRoughnessMap&&(v.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,v.sheenRoughnessMapTransform))),h.clearcoat>0&&(v.clearcoat.value=h.clearcoat,v.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(v.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,v.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(v.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ln&&v.clearcoatNormalScale.value.negate())),h.dispersion>0&&(v.dispersion.value=h.dispersion),h.retroreflectivity>0&&(v.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(v.iridescence.value=h.iridescence,v.iridescenceIOR.value=h.iridescenceIOR,v.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(v.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,v.iridescenceMapTransform)),h.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),h.transmission>0&&(v.transmission.value=h.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(v.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,v.transmissionMapTransform)),v.thickness.value=h.thickness,h.thicknessMap&&(v.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=h.attenuationDistance,v.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(v.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(v.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=h.specularIntensity,v.specularColor.value.copy(h.specularColor),h.specularColorMap&&(v.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,v.specularColorMapTransform)),h.specularIntensityMap&&(v.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,h){h.matcap&&(v.matcap.value=h.matcap)}function x(v,h){const p=e.get(h).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function QA(n,e,t,i){let r={},s={};function o(p,_){const M=_.program;i.uniformBlockBinding(p,M,r[p.id])}function a(p,_){let M=r[p.id];M===void 0&&(m(p),M=c(p),r[p.id]=M,p.addEventListener("dispose",v));const E=_.program;i.updateUBOMapping(p,E);const w=e.render.frame;s[p.id]!==w&&(l(p),s[p.id]=w)}function c(p){const _=n.createBuffer(),M=p.__size,E=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function l(p){const _=r[p.id],M=p.uniforms,E=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,y=M.length;w<y;w++){const S=M[w];if(Array.isArray(S))for(let C=0,b=S.length;C<b;C++)u(S[C],w,C,E);else u(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(p,_,M,E){if(f(p,_,M,E)===!0){const w=p.__offset,y=p.value;if(Array.isArray(y)){let S=0;for(let C=0;C<y.length;C++){const b=y[C],P=x(b,!0);g(b,p.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else g(y,p.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,p.__data)}}function g(p,_,M){typeof p=="number"||typeof p=="boolean"?_[M]=p:p.isMatrix3?(_[M]=p.elements[0],_[M+1]=p.elements[1],_[M+2]=p.elements[2],_[M+3]=0,_[M+4]=p.elements[3],_[M+5]=p.elements[4],_[M+6]=p.elements[5],_[M+7]=0,_[M+8]=p.elements[6],_[M+9]=p.elements[7],_[M+10]=p.elements[8],_[M+11]=0):ArrayBuffer.isView(p)?_.set(p.subarray(0,_.length-M),M):p.toArray(_,M)}function f(p,_,M,E){const w=p.value,y=_+"_"+M;if(Array.isArray(w)){E[y]===void 0&&(E[y]=[]);const S=E[y];let C=!1;for(let b=0;b<w.length;b++)d(w[b],S,b)===!0&&(C=!0);return C}return d(w,E,y)}function d(p,_,M){if(_[M]===void 0)return typeof p=="number"||typeof p=="boolean"?_[M]=p:ArrayBuffer.isView(p)?_[M]=p.slice():_[M]=p.clone(),!0;{const E=_[M];if(typeof p=="number"||typeof p=="boolean"){if(E!==p)return _[M]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(E.equals(p)===!1)return E.copy(p),!0}}return!1}function m(p){const _=p.uniforms;let M=0;const E=16;for(let y=0,S=_.length;y<S;y++){const C=Array.isArray(_[y])?_[y]:[_[y]];for(let b=0,P=C.length;b<P;b++){const k=C[b],U=Array.isArray(k.value)?k.value:[k.value],N=Array.isArray(_[y])||Array.isArray(k.value);let q=M;for(let B=0,X=U.length;B<X;B++){const A=U[B],W=x(A,N),Y=M%E,D=Y%W.boundary,ge=Y+D;M+=D,ge!==0&&E-ge<W.storage&&(M+=E-ge),B===0&&(q=M),M+=W.storage}const V=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new V((M-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}const w=M%E;return w>0&&(M+=E-w),p.__size=M,p.__cache={},this}function x(p,_){const M={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(M.boundary=4,M.storage=4):p.isVector2?(M.boundary=8,M.storage=8):p.isVector3||p.isColor?(M.boundary=16,M.storage=12):p.isVector4?(M.boundary=16,M.storage=16):p.isMatrix3?(M.boundary=16,M.storage=48):p.isMatrix4?(M.boundary=16,M.storage=64):p.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(M.boundary=16,M.storage=p.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",p),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(p){const _=p.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function h(){for(const p in r)n.deleteBuffer(r[p]);r={},s={}}return{bind:o,update:a,dispose:h}}const jA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yi=null;function eR(){return Yi===null&&(Yi=new qx(jA,16,16,Us,Vn),Yi.name="DFG_LUT",Yi.minFilter=Jn,Yi.magFilter=Jn,Yi.wrapS=vr,Yi.wrapT=vr,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}class tR{constructor(e={}){const{canvas:t=kw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ci}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=d,v=new Set([z0,O0,F0]),h=new Set([ci,rr,ul,Ho,N0,D0]),p=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const y=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1,k=null,U=null,N=null,q=null;this._outputColorSpace=li;let V=0,B=0,X=null,A=-1,W=null;const Y=new Gt,D=new Gt;let ge=null;const z=new tt(0);let ue=0,Me=t.width,we=t.height,pe=1,De=null,et=null;const Ye=new Gt(0,0,Me,we),te=new Gt(0,0,Me,we);let Ee=!1;const Z=new fl,de=new V0;let ie=!1,se=!1;const oe=new Et,Ae=new F,be=new Gt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function J(){return X===null?pe:1}let O=i;function Pe(R,$){return t.getContext(R,$)}let Ie,Ze,fe,at,_e,qe,I,T,j,Se,ve,Ne,ze,me,xe,Fe,H,ye,le,He,Oe,G,ne;try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${T0}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Le,!1),O===null){const $="webgl2";if(O=Pe($,R),O===null)throw Pe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(R){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Tt("WebGLRenderer: "+R.message),R}function Te(){Ie=new r3(O),Ie.init(),Oe=new XA(O,Ie),Ze=new Yb(O,Ie,e,Oe),fe=new VA(O,Ie),Ze.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),U=O.createFramebuffer(),N=O.createFramebuffer(),q=O.createFramebuffer(),at=new a3(O),_e=new CA,qe=new WA(O,Ie,fe,_e,Ze,Oe,at),I=new i3(b),T=new cE(O),G=new Xb(O,T),j=new s3(O,T,at,G),Se=new c3(O,j,T,G,at),ye=new l3(O,Ze,qe),xe=new $b(_e),ve=new RA(b,I,Ie,Ze,G,xe),Ne=new JA(b,_e),ze=new LA,me=new OA(Ie),H=new Wb(b,I,fe,Se,m,c),Fe=new GA(b,Se,Ze),ne=new QA(O,at,Ze,fe),le=new qb(O,Ie,at),He=new o3(O,Ie,at),at.programs=ve.programs,b.capabilities=Ze,b.extensions=Ie,b.properties=_e,b.renderLists=ze,b.shadowMap=Fe,b.state=fe,b.info=at}x!==ci&&(C=new h3(x,t.width,t.height,a,r,s));const Q=new KA(b,O);this.xr=Q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const R=Ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(R){R!==void 0&&(pe=R,this.setSize(Me,we,!1))},this.getSize=function(R){return R.set(Me,we)},this.setSize=function(R,$,he=!0){if(Q.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=R,we=$,t.width=Math.floor(R*pe),t.height=Math.floor($*pe),he===!0&&(t.style.width=R+"px",t.style.height=$+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(Me*pe,we*pe).floor()},this.setDrawingBufferSize=function(R,$,he){Me=R,we=$,pe=he,t.width=Math.floor(R*he),t.height=Math.floor($*he),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(x===ci){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Y)},this.getViewport=function(R){return R.copy(Ye)},this.setViewport=function(R,$,he,re){R.isVector4?Ye.set(R.x,R.y,R.z,R.w):Ye.set(R,$,he,re),fe.viewport(Y.copy(Ye).multiplyScalar(J()).round())},this.getScissor=function(R){return R.copy(te)},this.setScissor=function(R,$,he,re){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,$,he,re),fe.scissor(D.copy(te).multiplyScalar(J()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(R){fe.setScissorTest(Ee=R)},this.setOpaqueSort=function(R){De=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,he=!0){let re=0;if(R){let ae=!1;if(X!==null){const Ge=X.texture.format;ae=v.has(Ge)}if(ae){const Ge=X.texture.type,nt=h.has(Ge),Ve=H.getClearColor(),Je=H.getClearAlpha(),L=Ve.r,K=Ve.g,ee=Ve.b;nt?(p[0]=L,p[1]=K,p[2]=ee,p[3]=Je,O.clearBufferuiv(O.COLOR,0,p)):(_[0]=L,_[1]=K,_[2]=ee,_[3]=Je,O.clearBufferiv(O.COLOR,0,_))}else re|=O.COLOR_BUFFER_BIT}$&&(re|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(re|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&O.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),H.dispose(),ze.dispose(),me.dispose(),qe.dispose(),_e.dispose(),I.dispose(),Se.dispose(),j.dispose(),G.dispose(),ne.dispose(),ve.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ci),Q.removeEventListener("sessionend",vi),qt.stop()};function Re(R){R.preventDefault(),Nu("WebGLRenderer: Context Lost."),P=!0}function $e(){Nu("WebGLRenderer: Context Restored."),P=!1;const R=at.autoReset,$=Fe.enabled,he=Fe.autoUpdate,re=Fe.needsUpdate,ae=Fe.type;Te(),at.autoReset=R,Fe.enabled=$,Fe.autoUpdate=he,Fe.needsUpdate=re,Fe.type=ae}function Le(R){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){const $=R.target;$.removeEventListener("dispose",ut),At($)}function At(R){Rt(R),_e.remove(R)}function Rt(R){const $=_e.get(R).programs;$!==void 0&&($.forEach(function(he){ve.releaseProgram(he)}),R.isShaderMaterial&&ve.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,he,re,ae,Ge){$===null&&($=je);const nt=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ve=dh(R,$,he,re,ae);fe.setMaterial(re,nt);let Je=he.index,L=1;if(re.wireframe===!0){if(Je=j.getWireframeAttribute(he),Je===void 0)return;L=2}const K=he.drawRange,ee=he.attributes.position;let ce=K.start*L,ke=(K.start+K.count)*L;Ge!==null&&(ce=Math.max(ce,Ge.start*L),ke=Math.min(ke,(Ge.start+Ge.count)*L)),Je!==null?(ce=Math.max(ce,0),ke=Math.min(ke,Je.count)):ee!=null&&(ce=Math.max(ce,0),ke=Math.min(ke,ee.count));const dt=ke-ce;if(dt<0||dt===1/0)return;G.setup(ae,re,Ve,he,Je);let lt,ct=le;if(Je!==null&&(lt=T.get(Je),ct=He,ct.setIndex(lt)),ae.isMesh)re.wireframe===!0?(fe.setLineWidth(re.wireframeLinewidth*J()),ct.setMode(O.LINES)):ct.setMode(O.TRIANGLES);else if(ae.isLine){let ht=re.linewidth;ht===void 0&&(ht=1),fe.setLineWidth(ht*J()),ae.isLineSegments?ct.setMode(O.LINES):ae.isLineLoop?ct.setMode(O.LINE_LOOP):ct.setMode(O.LINE_STRIP)}else ae.isPoints?ct.setMode(O.POINTS):ae.isSprite&&ct.setMode(O.TRIANGLES);if(ae.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))ct.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const ht=ae._multiDrawStarts,Xe=ae._multiDrawCounts,It=ae._multiDrawCount,mt=Je?T.get(Je).bytesPerElement:1,xn=_e.get(re).currentProgram.getUniforms();for(let Dt=0;Dt<It;Dt++)xn.setValue(O,"_gl_DrawID",Dt),ct.render(ht[Dt]/mt,Xe[Dt])}else if(ae.isInstancedMesh)ct.renderInstances(ce,dt,ae.count);else if(he.isInstancedBufferGeometry){const ht=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Xe=Math.min(he.instanceCount,ht);ct.renderInstances(ce,dt,Xe)}else ct.render(ce,dt)};function Lt(R,$,he,re){k!==null&&R.isNodeMaterial&&k.setObject(re,R),ie===!0&&xe.setState(R,he,!1),R.transparent===!0&&R.side===an&&R.forceSinglePass===!1?(R.side=Ln,R.needsUpdate=!0,Rr(R,$,re),R.side=Ds,R.needsUpdate=!0,Rr(R,$,re),R.side=an):Rr(R,$,re)}this.compile=function(R,$,he=null){he===null&&(he=R),k!==null&&k.renderStart(R,$,he),w=me.get(he),w.init($),S.push(w),he.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(w.pushLight(ae),ae.castShadow&&w.pushShadow(ae))}),R!==he&&R.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(w.pushLight(ae),ae.castShadow&&w.pushShadow(ae))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),se=this.localClippingEnabled,ie=xe.init(this.clippingPlanes,se),ie===!0&&xe.setGlobalState(this.clippingPlanes,$),k!==null&&Fe.render(w.state.shadowsArray,he,$);const re=new Set;return R.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Ge=ae.material;if(Ge)if(Array.isArray(Ge))for(let nt=0;nt<Ge.length;nt++){const Ve=Ge[nt];Lt(Ve,he,$,ae),re.add(Ve)}else Lt(Ge,he,$,ae),re.add(Ge)}),w=S.pop(),k!==null&&k.renderEnd(),re},this.compileAsync=function(R,$,he=null){const re=this.compile(R,$,he);return new Promise(ae=>{function Ge(){if(re.forEach(function(nt){const Je=_e.get(nt).currentProgram;(Je===void 0||Je.isReady())&&re.delete(nt)}),re.size===0){ae(R);return}setTimeout(Ge,10)}Ie.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let yn=null;function Un(R){yn&&yn(R)}function Ci(){qt.stop()}function vi(){qt.start()}const qt=new d_;qt.setAnimationLoop(Un),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(R){yn=R,Q.setAnimationLoop(R),R===null?qt.stop():qt.start()},Q.addEventListener("sessionstart",Ci),Q.addEventListener("sessionend",vi),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(R,$);const he=Q.enabled===!0&&Q.isPresenting===!0,re=C!==null&&(X===null||he)&&C.begin(b,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera($),$=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,$,X),w=me.get(R,S.length),w.init($),w.state.textureUnits=qe.getTextureUnits(),S.push(w),oe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?de.setFromArrayCamera($):Z.setFromProjectionMatrix(oe,zi,$.reversedDepth),se=this.localClippingEnabled,ie=xe.init(this.clippingPlanes,se),E=ze.get(R,y.length),E.init(),y.push(E),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){const nt=b.xr.getDepthSensingMesh();nt!==null&&tn(nt,$,-1/0,b.sortObjects)}tn(R,$,0,b.sortObjects),E.finish(),k!==null&&k.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(De,et),We=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,We&&H.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),ie===!0&&xe.beginShadows();const ae=w.state.shadowsArray;if(Fe.render(ae,R,$),ie===!0&&xe.endShadows(),(re&&C.hasRenderPass())===!1){const nt=E.opaque,Ve=E.transmissive;if(w.setupLights(),$.isArrayCamera){const Je=$.cameras;if(Ve.length>0)for(let L=0,K=Je.length;L<K;L++){const ee=Je[L];Yn(nt,Ve,R,ee)}We&&H.render(R);for(let L=0,K=Je.length;L<K;L++){const ee=Je[L];ii(E,R,ee,ee.viewport)}}else Ve.length>0&&Yn(nt,Ve,R,$),We&&H.render(R),ii(E,R,$)}X!==null&&B===0&&(qe.updateMultisampleRenderTarget(X),qe.updateRenderTargetMipmap(X)),re&&C.end(b),R.isScene===!0&&R.onAfterRender(b,R,$),G.resetDefaultState(),A=-1,W=null,S.pop(),S.length>0?(w=S[S.length-1],qe.setTextureUnits(w.state.textureUnits),ie===!0&&xe.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,k!==null&&k.renderEnd()};function tn(R,$,he,re){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)he=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){const nt=$.isArrayCamera?de:Z;if(!R.frustumCulled||R.intersectsFrustum(nt)){re&&be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(oe);const Ve=Se.update(R),Je=R.material;Je.visible&&E.push(R,Ve,Je,he,be.z,null,$)}}else if(R.isMesh||R.isLine||R.isPoints){const nt=$.isArrayCamera?de:Z;if(!R.frustumCulled||R.intersectsFrustum(nt)){const Ve=Se.update(R),Je=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),be.copy(R.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),be.copy(Ve.boundingSphere.center)),be.applyMatrix4(R.matrixWorld).applyMatrix4(oe)),Array.isArray(Je)){const L=Ve.groups;for(let K=0,ee=L.length;K<ee;K++){const ce=L[K],ke=Je[ce.materialIndex];ke&&ke.visible&&E.push(R,Ve,ke,he,be.z,ce,$)}}else Je.visible&&E.push(R,Ve,Je,he,be.z,null,$)}}}const Ge=R.children;for(let nt=0,Ve=Ge.length;nt<Ve;nt++)tn(Ge[nt],$,he,re)}function ii(R,$,he,re){const{opaque:ae,transmissive:Ge,transparent:nt}=R;w.setupLightsView(he),ie===!0&&xe.setGlobalState(b.clippingPlanes,he),re&&fe.viewport(Y.copy(re)),ae.length>0&&ri(ae,$,he),Ge.length>0&&ri(Ge,$,he),nt.length>0&&ri(nt,$,he),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Yn(R,$,he,re){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[re.id]===void 0){const ce=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[re.id]=new Wn(1,1,{generateMipmaps:!0,type:ce?Vn:ci,minFilter:Xr,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Ge=w.state.transmissionRenderTarget[re.id],nt=re.viewport||Y;Ge.setSize(nt.z*b.transmissionResolutionScale,nt.w*b.transmissionResolutionScale);const Ve=b.getRenderTarget(),Je=b.getActiveCubeFace(),L=b.getActiveMipmapLevel();b.setRenderTarget(Ge),b.getClearColor(z),ue=b.getClearAlpha(),ue<1&&b.setClearColor(16777215,.5),b.clear(),We&&H.render(he);const K=b.toneMapping;b.toneMapping=xr;const ee=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),w.setupLightsView(re),ie===!0&&xe.setGlobalState(b.clippingPlanes,re),ri(R,he,re),qe.updateMultisampleRenderTarget(Ge),qe.updateRenderTargetMipmap(Ge),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ke=0,dt=$.length;ke<dt;ke++){const lt=$[ke],{object:ct,geometry:ht,material:Xe,group:It}=lt;if(Xe.side===an&&ct.layers.test(re.layers)){const mt=Xe.side;Xe.side=Ln,Xe.needsUpdate=!0,hs(ct,he,re,ht,Xe,It),Xe.side=mt,Xe.needsUpdate=!0,ce=!0}}ce===!0&&(qe.updateMultisampleRenderTarget(Ge),qe.updateRenderTargetMipmap(Ge))}b.setRenderTarget(Ve,Je,L),b.setClearColor(z,ue),ee!==void 0&&(re.viewport=ee),b.toneMapping=K}function ri(R,$,he){const re=$.isScene===!0?$.overrideMaterial:null;for(let ae=0,Ge=R.length;ae<Ge;ae++){const nt=R[ae],{object:Ve,geometry:Je,group:L}=nt;let K=nt.material;K.allowOverride===!0&&re!==null&&(K=re),Ve.layers.test(he.layers)&&hs(Ve,$,he,Je,K,L)}}function hs(R,$,he,re,ae,Ge){k!==null&&ae.isNodeMaterial&&k.setObject(R,ae),R.onBeforeRender(b,$,he,re,ae,Ge),R.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ae.onBeforeRender(b,$,he,re,R,Ge),ae.transparent===!0&&ae.side===an&&ae.forceSinglePass===!1?(ae.side=Ln,ae.needsUpdate=!0,b.renderBufferDirect(he,$,re,ae,R,Ge),ae.side=Ds,ae.needsUpdate=!0,b.renderBufferDirect(he,$,re,ae,R,Ge),ae.side=an):b.renderBufferDirect(he,$,re,ae,R,Ge),R.onAfterRender(b,$,he,re,ae,Ge)}function Qo(R){let $=0;for(const he of R)he.texture!==null&&$++;return $}function Rr(R,$,he){$.isScene!==!0&&($=je);const re=_e.get(R),ae=w.state.lights,Ge=w.state.shadowsArray,nt=ae.state.version,Ve=ve.getParameters(R,ae.state,Ge,$,he,w.state.lightProbeGridArray),Je=ve.getProgramCacheKey(Ve);let L=re.programs;re.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,re.fog=$.fog;const K=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;re.envMap=I.get(R.envMap||re.environment,K),re.envMapRotation=re.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,L===void 0&&(R.addEventListener("dispose",ut),L=new Map,re.programs=L,re.programVariants=new Map);let ee=L.get(Je);if(ee!==void 0){if(re.currentProgram===ee&&re.lightsStateVersion===nt)return Al(R,Ve),ee}else Ve.uniforms=ve.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,he,Ve),R.onBeforeCompile(Ve,b),ee=ve.acquireProgram(Ve,Je),L.set(Je,ee),re.uniforms=Ve.uniforms;const ce=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ce.clippingPlanes=xe.uniform),Al(R,Ve),re.needsLights=Rl(R),re.lightsStateVersion=nt,re.needsLights&&(ce.ambientLightColor.value=ae.state.ambient,ce.lightProbe.value=ae.state.probe,ce.sunLights.value=ae.state.sun,ce.sunLightShadows.value=ae.state.sunShadow,ce.directionalLights.value=ae.state.directional,ce.directionalLightShadows.value=ae.state.directionalShadow,ce.spotLights.value=ae.state.spot,ce.spotLightShadows.value=ae.state.spotShadow,ce.rectAreaLights.value=ae.state.rectArea,ce.ltc_1.value=ae.state.rectAreaLTC1,ce.ltc_2.value=ae.state.rectAreaLTC2,ce.pointLights.value=ae.state.point,ce.pointLightShadows.value=ae.state.pointShadow,ce.hemisphereLights.value=ae.state.hemi,ce.sunShadowMatrix.value=ae.state.sunShadowMatrix,ce.sunShadowCascade.value=ae.state.sunShadowCascade,ce.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,ce.spotLightMatrix.value=ae.state.spotLightMatrix,ce.spotLightMap.value=ae.state.spotLightMap,ce.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=Qo(w.state.lightProbeGridArray),re.currentProgram=ee,re.uniformsList=null,ee}function bl(R,$,he,re,ae){const Ge=_e.get(R),nt=Ge.currentProgram.id+","+re+","+ae;let Ve=Ge.programVariants.get(nt);return Ve===void 0?(Ve=Rr(R,$,he),Ge.programVariants.set(nt,Ve)):(Ge.currentProgram=Ve,Ge.uniformsList=null,Ge.outputColorSpace=re,Ge.toneMapping=ae),Ve}function jo(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=tu.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Al(R,$){const he=_e.get(R);he.outputColorSpace=$.outputColorSpace,he.batching=$.batching,he.batchingColor=$.batchingColor,he.instancing=$.instancing,he.instancingColor=$.instancingColor,he.instancingMorph=$.instancingMorph,he.skinning=$.skinning,he.morphTargets=$.morphTargets,he.morphNormals=$.morphNormals,he.morphColors=$.morphColors,he.morphTargetsCount=$.morphTargetsCount,he.numClippingPlanes=$.numClippingPlanes,he.numIntersection=$.numClipIntersection,he.vertexAlphas=$.vertexAlphas,he.vertexTangents=$.vertexTangents,he.toneMapping=$.toneMapping}function dh(R,$,he,re,ae){$.isScene!==!0&&($=je),qe.resetTextureUnits();const Ge=$.fog,nt=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?$.environment:null,Ve=X===null?b.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:St.workingColorSpace,Je=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,L=I.get(re.envMap||nt,Je),K=re.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,ee=!!he.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),ce=!!he.morphAttributes.position,ke=!!he.morphAttributes.normal,dt=!!he.morphAttributes.color;let lt=xr;re.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(lt=b.toneMapping);const ct=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,ht=ct!==void 0?ct.length:0,Xe=_e.get(re),It=w.state.lights;if(ie===!0&&(se===!0||R!==W)){const Nt=R===W&&re.id===A;xe.setState(re,R,Nt)}let mt=!1,xn=!1;re.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==It.state.version||ae.isBatchedMesh&&Xe.batching===!1||!ae.isBatchedMesh&&Xe.batching===!0||ae.isBatchedMesh&&Xe.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Xe.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Xe.instancing===!1||!ae.isInstancedMesh&&Xe.instancing===!0||ae.isSkinnedMesh&&Xe.skinning===!1||!ae.isSkinnedMesh&&Xe.skinning===!0||ae.isInstancedMesh&&Xe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Xe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Xe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Xe.instancingMorph===!1&&ae.morphTexture!==null||Xe.envMap!==L||re.fog===!0&&Xe.fog!==Ge||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==xe.numPlanes||Xe.numIntersection!==xe.numIntersection)||Xe.vertexAlphas!==K||Xe.vertexTangents!==ee||Xe.morphTargets!==ce||Xe.morphNormals!==ke||Xe.morphColors!==dt||Xe.morphTargetsCount!==ht||Xe.numLightProbeGrids!==Qo(w.state.lightProbeGridArray)?mt=!0:(Xe.outputColorSpace!==Ve||Xe.toneMapping!==lt)&&(xn=!0):(mt=!0,Xe.__version=re.version);let Dt=Xe.currentProgram;(mt===!0||xn===!0)&&(Dt=xn===!0?bl(re,$,ae,Ve,lt):Rr(re,$,ae),k&&re.isNodeMaterial&&k.onUpdateProgram(re,Dt,Xe));let kt=!1,dn=!1,xi=!1;const yt=Dt.getUniforms(),ln=Xe.uniforms;if(fe.useProgram(Dt.program)&&(kt=!0,dn=!0,xi=!0),re.id!==A&&(A=re.id,dn=!0),kt||W!==R){fe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),yt.setValue(O,"projectionMatrix",R.projectionMatrix),yt.setValue(O,"viewMatrix",R.matrixWorldInverse);const nn=yt.map.cameraPosition;nn!==void 0&&nn.setValue(O,Ae.setFromMatrixPosition(R.matrixWorld)),Ze.logarithmicDepthBuffer&&yt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&yt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,dn=!0,xi=!0)}if(Xe.needsLights&&(It.state.sunShadowMap.length>0&&yt.setValue(O,"sunShadowMap",It.state.sunShadowMap,qe),It.state.directionalShadowMap.length>0&&yt.setValue(O,"directionalShadowMap",It.state.directionalShadowMap,qe),It.state.spotShadowMap.length>0&&yt.setValue(O,"spotShadowMap",It.state.spotShadowMap,qe),It.state.pointShadowMap.length>0&&yt.setValue(O,"pointShadowMap",It.state.pointShadowMap,qe)),ae.isSkinnedMesh){yt.setOptional(O,ae,"bindMatrix"),yt.setOptional(O,ae,"bindMatrixInverse");const Nt=ae.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),yt.setValue(O,"boneTexture",Nt.boneTexture,qe))}ae.isBatchedMesh&&(yt.setOptional(O,ae,"batchingTexture"),yt.setValue(O,"batchingTexture",ae._matricesTexture,qe),yt.setOptional(O,ae,"batchingIdTexture"),yt.setValue(O,"batchingIdTexture",ae._indirectTexture,qe),yt.setOptional(O,ae,"batchingColorTexture"),ae._colorsTexture!==null&&yt.setValue(O,"batchingColorTexture",ae._colorsTexture,qe));const Qt=he.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&ye.update(ae,he,Dt),(dn||Xe.receiveShadow!==ae.receiveShadow)&&(Xe.receiveShadow=ae.receiveShadow,yt.setValue(O,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&$.environment!==null&&(ln.envMapIntensity.value=$.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=eR()),dn){if(yt.setValue(O,"toneMappingExposure",b.toneMappingExposure),Xe.needsLights&&Wi(ln,xi),Ge&&re.fog===!0&&Ne.refreshFogUniforms(ln,Ge),Ne.refreshMaterialUniforms(ln,re,pe,we,w.state.transmissionRenderTarget[R.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Nt=M;let nn=0;for(const st of w.state.lightProbeGridArray)st.texture!==null&&(Nt.textures[nn]=st.texture,Nt.min[nn]=st.boundingBox.min,Nt.max[nn]=st.boundingBox.max,Nt.resolution[nn]=st.resolution,nn++);for(const st in Nt)Nt[st].length=nn;ln.probesSH.value=Nt.textures,ln.probesMin.value=Nt.min,ln.probesMax.value=Nt.max,ln.probesResolution.value=Nt.resolution}tu.upload(O,jo(Xe),ln,qe)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(tu.upload(O,jo(Xe),ln,qe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&yt.setValue(O,"center",ae.center),yt.setValue(O,"modelViewMatrix",ae.modelViewMatrix),yt.setValue(O,"normalMatrix",ae.normalMatrix),yt.setValue(O,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){const Nt=re.uniformsGroups;for(let nn=0,st=Nt.length;nn<st;nn++){const Fn=Nt[nn];ne.update(Fn,Dt),ne.bind(Fn,Dt)}}return Dt}function Wi(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Rl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,$,he){const re=_e.get(R);re.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),_e.get(R.texture).__webglTexture=$,_e.get(R.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:he,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){const he=_e.get(R);he.__webglFramebuffer=$,he.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,he=0){X=R,V=$,B=he;let re=null,ae=!1,Ge=!1;if(R){const Ve=_e.get(R);if(Ve.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,Ve.__webglFramebuffer),Y.copy(R.viewport),D.copy(R.scissor),ge=R.scissorTest,fe.viewport(Y),fe.scissor(D),fe.setScissorTest(ge),A=-1;return}else if(Ve.__webglFramebuffer===void 0)qe.setupRenderTarget(R);else if(Ve.__hasExternalTextures)qe.rebindTextures(R,_e.get(R.texture).__webglTexture,_e.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const K=R.depthTexture;if(Ve.__boundDepthTexture!==K){if(K!==null&&_e.has(K)&&(R.width!==K.image.width||R.height!==K.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(R)}}const Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ge=!0);const L=_e.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(L[$])?re=L[$][he]:re=L[$],ae=!0):R.samples>0&&qe.useMultisampledRTT(R)===!1?re=_e.get(R).__webglMultisampledFramebuffer:Array.isArray(L)?re=L[he]:re=L,Y.copy(R.viewport),D.copy(R.scissor),ge=R.scissorTest}else Y.copy(Ye).multiplyScalar(pe).floor(),D.copy(te).multiplyScalar(pe).floor(),ge=Ee;if(he!==0&&(re=U),fe.bindFramebuffer(O.FRAMEBUFFER,re)&&fe.drawBuffers(R,re),fe.viewport(Y),fe.scissor(D),fe.setScissorTest(ge),ae){const Ve=_e.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ve.__webglTexture,he)}else if(Ge){const Ve=$;for(let Je=0;Je<R.textures.length;Je++){const L=_e.get(R.textures[Je]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Je,L.__webglTexture,he,Ve)}}else if(R!==null&&he!==0){const Ve=_e.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ve.__webglTexture,he)}A=-1};function yi(R){const $=_e.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=Ze.textureFormatReadable(R.format),$.__typeReadable=Ze.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,he,re,ae,Ge,nt,Ve=0){if(!(R&&R.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=_e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&nt!==void 0&&(Je=Je[nt],Array.isArray(Je)&&(Je=Je[0])),Je){fe.bindFramebuffer(O.FRAMEBUFFER,Je);try{const L=R.textures[Ve],K=L.format,ee=L.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ve);const ce=yi(L);if(ce.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-re&&he>=0&&he<=R.height-ae&&O.readPixels($,he,re,ae,Oe.convert(K),Oe.convert(ee),Ge)}finally{const L=X!==null?_e.get(X).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,L)}}},this.readRenderTargetPixelsAsync=async function(R,$,he,re,ae,Ge,nt,Ve=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=_e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&nt!==void 0&&(Je=Je[nt],Array.isArray(Je)&&(Je=Je[0])),Je)if($>=0&&$<=R.width-re&&he>=0&&he<=R.height-ae){fe.bindFramebuffer(O.FRAMEBUFFER,Je);const L=R.textures[Ve],K=L.format,ee=L.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ve);const ce=yi(L);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.bufferData(O.PIXEL_PACK_BUFFER,Ge.byteLength,O.STREAM_READ),O.readPixels($,he,re,ae,Oe.convert(K),Oe.convert(ee),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const dt=X!==null?_e.get(X).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,dt);const lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Bw(O,lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ke),O.deleteSync(lt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,he=0){const re=Math.pow(2,-he),ae=Math.floor(R.image.width*re),Ge=Math.floor(R.image.height*re),nt=$!==null?$.x:0,Ve=$!==null?$.y:0;qe.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,he,0,0,nt,Ve,ae,Ge),fe.unbindTexture()},this.copyTextureToTexture=function(R,$,he=null,re=null,ae=0,Ge=0){let nt,Ve,Je,L,K,ee,ce,ke,dt;const lt=R.isCompressedTexture?R.mipmaps[Ge]:R.image;if(he!==null)nt=he.max.x-he.min.x,Ve=he.max.y-he.min.y,Je=he.isBox3?he.max.z-he.min.z:1,L=he.min.x,K=he.min.y,ee=he.isBox3?he.min.z:0;else{const yt=Math.pow(2,-ae);nt=Math.floor(lt.width*yt),Ve=Math.floor(lt.height*yt),R.isDataArrayTexture?Je=lt.depth:R.isData3DTexture?Je=Math.floor(lt.depth*yt):Je=1,L=0,K=0,ee=0}re!==null?(ce=re.x,ke=re.y,dt=re.z):(ce=0,ke=0,dt=0);const ct=Oe.convert($.format),ht=Oe.convert($.type);let Xe;$.isData3DTexture?(qe.setTexture3D($,0),Xe=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(qe.setTexture2DArray($,0),Xe=O.TEXTURE_2D_ARRAY):(qe.setTexture2D($,0),Xe=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);const It=fe.getParameter(O.UNPACK_ROW_LENGTH),mt=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),xn=fe.getParameter(O.UNPACK_SKIP_PIXELS),Dt=fe.getParameter(O.UNPACK_SKIP_ROWS),kt=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,lt.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,lt.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,L),fe.pixelStorei(O.UNPACK_SKIP_ROWS,K),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,ee);const dn=R.isDataArrayTexture||R.isData3DTexture,xi=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){const yt=_e.get(R),ln=_e.get($),Qt=_e.get(yt.__renderTarget),Nt=_e.get(ln.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Qt.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let nn=0;nn<Je;nn++)dn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(R).__webglTexture,ae,ee+nn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get($).__webglTexture,Ge,dt+nn)),O.blitFramebuffer(L,K,L+nt,K+Ve,ce,ke,ce+nt,ke+Ve,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ae!==0||R.isRenderTargetTexture||_e.has(R)){const yt=_e.get(R),ln=_e.get($);fe.bindFramebuffer(O.READ_FRAMEBUFFER,N),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,q);for(let Qt=0;Qt<Je;Qt++)dn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yt.__webglTexture,ae,ee+Qt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,ae),xi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,Ge,dt+Qt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,Ge),ae!==0?O.blitFramebuffer(L,K,L+nt,K+Ve,ce,ke,ce+nt,ke+Ve,O.COLOR_BUFFER_BIT,O.NEAREST):xi?O.copyTexSubImage3D(Xe,Ge,ce,ke,dt+Qt,L,K,nt,Ve):O.copyTexSubImage2D(Xe,Ge,ce,ke,L,K,nt,Ve);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else xi?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Xe,Ge,ce,ke,dt,nt,Ve,Je,ct,ht,lt.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(Xe,Ge,ce,ke,dt,nt,Ve,Je,ct,lt.data):O.texSubImage3D(Xe,Ge,ce,ke,dt,nt,Ve,Je,ct,ht,lt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ge,ce,ke,nt,Ve,ct,ht,lt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ge,ce,ke,lt.width,lt.height,ct,lt.data):O.texSubImage2D(O.TEXTURE_2D,Ge,ce,ke,nt,Ve,ct,ht,lt);fe.pixelStorei(O.UNPACK_ROW_LENGTH,It),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,xn),fe.pixelStorei(O.UNPACK_SKIP_ROWS,Dt),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,kt),Ge===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&O.generateMipmap(Xe),fe.unbindTexture()},this.initRenderTarget=function(R){_e.get(R).__webglFramebuffer===void 0&&qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qe.setTextureCube(R,0):R.isData3DTexture?qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qe.setTexture2DArray(R,0):qe.setTexture2D(R,0),fe.unbindTexture()},this.resetState=function(){V=0,B=0,X=null,fe.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}const nu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Jo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nR=new K0(-1,1,1,-1,0,1);class iR extends Ft{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}}const rR=new iR;class J0{constructor(e){this._mesh=new ot(rR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class E_ extends Jo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gl.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new J0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Av extends Jo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class sR extends Jo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ce);this._width=i.width,this._height=i.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new E_(nu),this.copyPass.material.blending=Rs,this.timer=new oE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Av!==void 0&&(o instanceof Av?i=!0:o instanceof sR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class aR extends Jo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new tt}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const lR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class qo extends Jo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(s,o,{type:Vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const g=new Wn(s,o,{type:Vn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+u,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const f=new Wn(s,o,{type:Vn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=lR;this.highPassUniforms=gl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gl.clone(nu.uniforms),this.blendMaterial=new Zt({uniforms:this.copyUniforms,vertexShader:nu.vertexShader,fragmentShader:nu.fragmentShader,premultipliedAlpha:!0,blending:gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new tt,this._oldClearAlpha=1,this._basic=new Tr,this._fsQuad=new J0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=qo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=qo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],c=o+1<e?t[o+1]:0,l=a+c;r.push((o*a+(o+1)*c)/l),s.push(l)}return new Zt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}qo.BlurDirectionX=new Ce(1,0);qo.BlurDirectionY=new Ce(0,1);const Ec={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class cR extends Jo{constructor(){super(),this.isOutputPass=!0,this.uniforms=gl.clone(Ec.uniforms),this.material=new u_({name:Ec.name,uniforms:this.uniforms,vertexShader:Ec.vertexShader,fragmentShader:Ec.fragmentShader}),this._fsQuad=new J0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===b0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===A0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===R0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===P0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===L0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===C0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const uR=73.42,it=n=>uR*Math.pow(2,n/12),Rv=.225,Tc=16,Ue=-1,bc=[{chords:[[0,7,12,15],[-4,8,12,15],[-7,5,10,14],[-5,7,11,16]],horn:[12,Ue,Ue,15,14,Ue,12,Ue,8,Ue,Ue,12,15,Ue,Ue,Ue,17,Ue,15,Ue,14,Ue,10,Ue,11,Ue,Ue,Ue,7,Ue,Ue,Ue],bells:[24,27,31,36]},{chords:[[0,7,12,15],[3,7,10,15],[-2,5,10,14],[-7,5,10,14]],horn:[12,Ue,14,Ue,15,Ue,Ue,Ue,19,Ue,Ue,15,10,Ue,Ue,Ue,14,Ue,17,Ue,14,Ue,10,Ue,10,Ue,12,Ue,14,Ue,Ue,Ue],bells:[27,31,34,39]},{chords:[[-4,8,12,15],[3,7,10,15],[-2,5,10,14],[0,7,12,15]],horn:[15,Ue,Ue,20,19,Ue,15,Ue,22,Ue,Ue,19,15,Ue,Ue,Ue,17,Ue,14,Ue,17,Ue,22,Ue,19,Ue,Ue,Ue,24,Ue,Ue,Ue],bells:[27,31,36,39]},{chords:[[0,7,12,15],[1,8,13,17],[-7,5,10,14],[-5,7,11,16]],horn:[24,Ue,24,Ue,22,Ue,19,Ue,20,Ue,Ue,17,13,Ue,Ue,Ue,22,Ue,19,Ue,17,Ue,14,Ue,16,Ue,19,Ue,23,Ue,Ue,Ue],bells:[24,25,31,36]},{chords:[[0,7,12,16],[-3,9,12,16],[-7,5,9,12],[-5,7,11,14]],horn:[12,Ue,16,Ue,19,Ue,Ue,Ue,21,Ue,19,Ue,16,Ue,Ue,Ue,17,Ue,21,Ue,24,Ue,Ue,Ue,23,Ue,19,Ue,24,Ue,Ue,Ue],bells:[28,31,36,40]}],Cv=[0,0,12,0,0,12,0,0,10,0,0,12,0,7,8,7],Pv=[24,-1,27,31,-1,30,27,-1,24,23,-1,26,29,-1,32,31,30,-1,27,-1,26,24,-1,-1];function hR(n,e,t){const i=(h,p)=>{const _=n.createBiquadFilter();_.type=h,_.frequency.value=p;const M=n.createGain();return M.gain.value=0,_.connect(M),M.connect(e),M.connect(t),{filter:_,gain:M}},r=i("lowpass",260),s=i("bandpass",900);s.filter.Q.value=.7;const o=bc[0].chords[0].map(h=>{const p=[-6,5].map(M=>{const E=n.createOscillator();return E.type="sawtooth",E.frequency.value=it(h),E.detune.value=M,E.connect(r.filter),E.start(),E}),_=n.createOscillator();return _.type="triangle",_.frequency.value=it(h+24),_.connect(s.filter),_.start(),{low:p,high:_}}),a=n.createOscillator();a.frequency.value=it(-12);const c=n.createGain();c.gain.value=0,a.connect(c).connect(e),a.start();const l=(h,p,_,M,E,w,y,S,C=0)=>{if(w<8e-4)return;const b=n.createOscillator(),P=n.createGain();if(b.type=h,b.frequency.setValueAtTime(p,M),_!==p&&b.frequency.exponentialRampToValueAtTime(Math.max(20,_),M+E),P.gain.setValueAtTime(1e-4,M),P.gain.exponentialRampToValueAtTime(w,M+S),P.gain.exponentialRampToValueAtTime(1e-4,M+E),C>0){const U=n.createBiquadFilter();U.type="lowpass",U.frequency.setValueAtTime(C*.5,M),U.frequency.linearRampToValueAtTime(C,M+S*1.5),U.frequency.linearRampToValueAtTime(C*.5,M+E),b.connect(U).connect(P)}else b.connect(P);P.connect(e);const k=n.createGain();k.gain.value=y,P.connect(k).connect(t),b.start(M),b.stop(M+E+.05)},u=n.createBuffer(1,n.sampleRate,n.sampleRate),g=u.getChannelData(0);for(let h=0;h<g.length;h+=1)g[h]=Math.random()*2-1;const f=(h,p,_,M,E)=>{if(E<8e-4)return;const w=n.createBufferSource();w.buffer=u;const y=n.createBiquadFilter();y.type=h,y.frequency.value=p;const S=n.createGain();S.gain.setValueAtTime(E,_),S.gain.exponentialRampToValueAtTime(1e-4,_+M),w.connect(y).connect(S).connect(e),w.start(_,Math.random()*.8),w.stop(_+M+.02)};let d=0,m=0,x=bc[0],v=x.chords[0];return{update(h){const p=n.currentTime,_=Math.max(0,Math.min(3,h.stage)),M=_/3,E=1-h.organ*.75;for(r.filter.frequency.setTargetAtTime(280+M*900+h.danger*260,p,.9),r.gain.gain.setTargetAtTime((.04+M*.018)*E,p,.8),s.gain.gain.setTargetAtTime((h.won?.05:M*.034)*E,p,1.4),c.gain.setTargetAtTime((.042+h.push*.03)*E,p,.8),m<p-.6&&(m=p+.02);m<p+.16;){const w=d%Tc;w===0&&(d%(Tc*4)===0&&(x=h.won?bc[4]:bc[h.over?0:_]),v=x.chords[Math.floor(d/Tc)%4],v.forEach((k,U)=>{for(const N of o[U].low)N.frequency.setTargetAtTime(it(k),m,.12);o[U].high.frequency.setTargetAtTime(it(k+24),m,.2)}),a.frequency.setTargetAtTime(it(v[0])/2,m,.1));const y=v[0],S=Math.max(h.danger,h.push*.8)*E;S>.2?l("sawtooth",it(y+Cv[w]),it(y+Cv[w]),m,.17,.05+S*.085,.2,.01,700+S*900):(w%4===0||w%8===6)&&l("sawtooth",it(y+(w===14?7:0)),it(y),m,.42,.085*E,.35,.015,520);const C=Math.floor(d%64/2),b=Math.floor(d/64)%2;if(d%2===0&&x.horn[C]!==Ue&&(b===1||_>1||h.won)&&S<.45&&h.organ<.1){let k=1;for(;k<4&&x.horn[(C+k)%32]===Ue;)k+=1;const U=k*Rv*2*1.05;l("sawtooth",it(x.horn[C])*.997,it(x.horn[C]),m,U,.05+M*.02,.8,.09,900+M*500),l("sawtooth",it(x.horn[C])*1.004,it(x.horn[C])*1.002,m,U,.04+M*.02,.8,.12,800+M*500)}const P=x.bells[(w*3+Math.floor(d/Tc))%4];if((_===0?Math.random()<.045:w%4===2||_>1&&w%8===5)&&l("triangle",it(P),it(P),m,1.5,(.022+M*.02)*E,.9,.006),h.danger>.22&&((w%8===0||w%8===3)&&l("sine",124,42,m,.34,.42*h.danger*E,.2,.005),w%8===4&&f("bandpass",1500,m,.16,.24*h.danger*E)),h.push>.05){const k=w%4===0;l("sine",k?98:152,k?40:70,m,k?.28:.12,(k?.38:w%2===1?.1:.2)*h.push,.15,.004),w%2===1&&f("highpass",6e3,m,.05,.075*h.push),w%8===0&&l("sawtooth",it(v[2]),it(v[2]),m,.8,.055*h.push*E,.5,.04,1400)}else _>0&&!h.over&&w%2===0&&f("highpass",7200,m,.04,.012+M*.014);if(h.won&&w%8===0&&l("sine",110,46,m,.4,.3,.4,.006),h.organ>.02){const k=Pv[d%Pv.length];if(k>=0)for(const[U,N]of[[0,1],[12,.4],[19,.16]])l("sine",it(k+U)*1.004,it(k+U),m,.21,.085*N*h.organ,.5,.018);if(d%6===0)l("triangle",it(y+12),it(y+12),m,.22,.12*h.organ,.3,.01);else if(d%2===0)for(const U of[v[1],v[3]])l("square",it(U+12),it(U+12),m,.1,.02*h.organ,.3,.01)}d+=1,m+=Rv}}}}function fR(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=4;const r=e.createDynamicsCompressor();r.threshold.value=-4,r.knee.value=0,r.ratio.value=20,r.attack.value=.001,r.release.value=.12,i.connect(r).connect(t);const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=18e3,s.connect(i);const o=e.createGain();o.connect(s);const a=e.createGain();a.gain.value=1.9,a.connect(s);const l=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let A=0;A<2;A+=1){const W=l.getChannelData(A);for(let Y=0;Y<W.length;Y+=1)W[Y]=(Math.random()*2-1)*Math.pow(1-Y/W.length,3.4)}const u=e.createConvolver();u.buffer=l;const g=e.createGain();g.gain.value=.34,u.connect(g).connect(s);const f=e.createGain();f.connect(u);const d=e.createBuffer(1,e.sampleRate*2,e.sampleRate),m=d.getChannelData(0);for(let A=0;A<m.length;A+=1)m[A]=Math.random()*2-1;const x=(A,W,Y)=>{const D=e.createBufferSource();D.buffer=d,D.loop=!0;const ge=e.createBiquadFilter();ge.type=A,ge.frequency.value=W,ge.Q.value=Y;const z=e.createGain();return z.gain.value=0,D.connect(ge).connect(z).connect(o),D.start(0,Math.random()),{filter:ge,gain:z}},v=x("bandpass",420,.8),h=x("highpass",5200,.3),p=x("bandpass",900,.6),_=x("bandpass",2600,1.1),M=e.createBuffer(2,e.sampleRate*4,e.sampleRate);for(let A=0;A<2;A+=1){const W=M.getChannelData(A);for(let Y=0;Y<170;Y+=1){const D=Math.floor(Math.random()*(W.length-1500)),ge=900+Math.random()*3200,z=Math.pow(Math.random(),3)*.7+.05,ue=260+Math.floor(Math.random()*900);for(let Me=0;Me<ue;Me+=1)W[D+Me]+=Math.sin(Me/e.sampleRate*ge*Math.PI*2)*z*Math.pow(1-Me/ue,5)}}const E=e.createBufferSource();E.buffer=M,E.loop=!0;const w=e.createGain();w.gain.value=0,E.connect(w).connect(o),E.start();const y=hR(e,o,f),S=(A,W,Y)=>{const D=e.createOscillator();D.type=A,D.frequency.value=W;const ge=e.createBiquadFilter();ge.type="lowpass",ge.frequency.value=Y;const z=e.createGain();return z.gain.value=0,D.connect(ge).connect(z).connect(o),D.start(),{osc:D,gain:z}},C=S("sawtooth",60,420),b=S("square",40,900);let P=a,k=1;const U=(A,W,Y,D,ge,z,ue=.3,Me=.008)=>{const we=e.createOscillator(),pe=e.createGain();if(we.type=A,we.frequency.setValueAtTime(W,D),Y!==W&&we.frequency.exponentialRampToValueAtTime(Math.max(20,Y),D+ge),pe.gain.setValueAtTime(1e-4,D),pe.gain.exponentialRampToValueAtTime(Math.max(2e-4,z*k),D+Me),pe.gain.exponentialRampToValueAtTime(1e-4,D+ge),we.connect(pe).connect(P),ue>0){const De=e.createGain();De.gain.value=ue,pe.connect(De).connect(f)}we.start(D),we.stop(D+ge+.05)},N=(A,W,Y,D,ge,z,ue=.2,Me=.01,we=.8)=>{const pe=e.createBufferSource();pe.buffer=d,pe.loop=!0;const De=e.createBiquadFilter();De.type=A,De.Q.value=we,De.frequency.setValueAtTime(W,D),Y!==W&&De.frequency.exponentialRampToValueAtTime(Y,D+ge);const et=e.createGain();if(et.gain.setValueAtTime(1e-4,D),et.gain.exponentialRampToValueAtTime(Math.max(2e-4,z*k),D+Me),et.gain.exponentialRampToValueAtTime(1e-4,D+ge),pe.connect(De).connect(et).connect(P),ue>0){const Ye=e.createGain();Ye.gain.value=ue,et.connect(Ye).connect(f)}pe.start(D,Math.random()),pe.stop(D+ge+.05)},q=(A,W,Y)=>{const D=e.createOscillator();D.type="sawtooth",D.frequency.setValueAtTime(W*1.15,A),D.frequency.exponentialRampToValueAtTime(W*.8,A+.13);const ge=e.createGain();ge.gain.setValueAtTime(1e-4,A),ge.gain.exponentialRampToValueAtTime(Math.max(2e-4,Y*k),A+.02),ge.gain.exponentialRampToValueAtTime(1e-4,A+.14);for(const[z,ue]of[[820,1],[1450,.6]]){const Me=e.createBiquadFilter();Me.type="bandpass",Me.frequency.value=z,Me.Q.value=6;const we=e.createGain();we.gain.value=ue,D.connect(Me).connect(we).connect(ge)}ge.connect(P),ge.connect(f),D.start(A),D.stop(A+.18),N("bandpass",1500,900,A,.06,Y*.25,.2,.006)};let V=0,B=0,X=9;return{update(A,W){V+=A;const Y=e.currentTime;if(v.filter.frequency.setTargetAtTime(360+Math.sin(V*.13)*130+Math.sin(V*.41)*80,Y,.4),v.gain.gain.setTargetAtTime(.13+Math.sin(V*.21)*.05,Y,.4),h.gain.gain.setTargetAtTime(.018,Y,.8),p.gain.gain.setTargetAtTime(W.air*W.air*.42,Y,.12),p.filter.frequency.setTargetAtTime(500+W.air*1300,Y,.12),_.gain.gain.setTargetAtTime(W.gas*.06*(.7+.3*Math.sin(V*5)),Y,.2),C.gain.gain.setTargetAtTime(W.hum*.09,Y,.3),w.gain.setTargetAtTime(.13*(1-W.air*.6),Y,.5),s.frequency.setTargetAtTime(18e3*Math.pow(.045,W.woozy),Y,.18),y.update(W),B-=A,W.health<.36&&!W.over&&B<=0&&(B=.62+W.health*1.1,P=a,k=1,U("sine",74,40,Y,.16,.5,0),U("sine",64,36,Y+.19,.16,.36,0)),X-=A,X<=0){X=9+Math.random()*13;const D=e.createStereoPanner();D.pan.value=Math.random()*1.6-.8,D.connect(o),P=D,k=1;const ge=Math.random();if(ge<.32)for(let z=0;z<5;z+=1)U("triangle",520,700,Y+z*.9,.5,.013,1,.12),U("triangle",700,520,Y+z*.9+.45,.5,.013,1,.12);else if(ge<.56)U("sawtooth",58,56,Y,2.6,.026,1,.5),U("sine",87,85,Y,2.6,.05,1,.5);else if(ge<.78||W.stage===0)U("sawtooth",170,118,Y,.9,.012,1,.3),U("triangle",940,700,Y+.3,.7,.012,1,.2);else for(let z=0;z<12;z+=1)N("bandpass",420,300,Y+z*.17+z%2*.05,.1,.05,.8,.02,2)}P=a},crank(A){const W=e.currentTime;b.gain.gain.setTargetAtTime(A>0?.05+A*.05:0,W,.05),b.osc.frequency.setTargetAtTime(34+A*70+Math.sin(V*34)*5,W,.03)},play(A,W=1,Y=0){if(W<=.02)return;const D=e.currentTime+.004;k=W;const ge=e.createStereoPanner();if(ge.pan.value=Math.max(-.85,Math.min(.85,Y)),ge.connect(a),P=ge,A==="jump")N("bandpass",500,1500,D,.16,.16,.1);else if(A==="land")U("sine",110,42,D,.2,.4,.1),N("lowpass",700,160,D,.16,.34,.15);else if(A==="step")N("lowpass",620,220,D,.06,.13,.05,.004);else if(A==="cape")N("lowpass",300,1400,D,.12,.45,.15,.03),N("lowpass",1200,260,D+.1,.22,.4,.2);else if(A==="grapple")N("highpass",1500,5200,D,.1,.26,.3,.003),U("square",540,130,D,.09,.09,.2),U("sawtooth",190,520,D+.05,.5,.05,.1);else if(A==="catch")U("triangle",1750,1650,D,.3,.13,.7,.002),U("triangle",2620,2580,D,.22,.07,.6,.002);else if(A==="vault")N("bandpass",350,2400,D,.42,.42,.3,.05);else if(A==="gust")N("bandpass",260,900,D,.3,.34,.1,.05);else if(A==="throw")for(let z=0;z<4;z+=1)N("bandpass",2400,3600,D+z*.055,.05,.2-z*.035,.2,.01,3);else if(A==="empty")U("square",150,110,D,.09,.05,0);else if(A==="swing")N("bandpass",700,1900,D,.16,.24,.1,.03,1.4);else if(A==="thud")U("sine",170,58,D,.16,.45,.15),N("lowpass",1500,300,D,.1,.4,.15,.003);else if(A==="ko")U("sine",150,38,D,.34,.6,.3),N("lowpass",2300,260,D,.2,.55,.3,.003),U("triangle",880,420,D,.18,.08,.6);else if(A==="pop")N("highpass",900,3e3,D,.07,.7,.5,.002),U("sine",420,90,D,.09,.4,.2,.002),N("bandpass",3200,1300,D+.04,1.1,.2,.3,.03);else if(A==="laugh"){const z=210+Math.random()*120;for(let ue=0;ue<7;ue+=1)q(D+ue*.16+(ue>3?.09:0),z*(1.18-ue*.045),.42)}else if(A==="hurt")U("square",130,52,D,.24,.2,.2),N("lowpass",900,150,D,.26,.55,.2);else if(A==="spotted")U("sawtooth",it(23),it(23),D,.5,.11,.7,.01),U("sawtooth",it(24),it(24),D,.5,.11,.7,.01),U("sawtooth",it(30),it(30),D+.09,.45,.09,.7,.01);else if(A==="shot")N("lowpass",3800,300,D,.16,.62,.5,.002),U("sine",230,50,D,.12,.4,.2,.002);else if(A==="switch")U("square",210,70,D,.1,.24,.3,.002),N("lowpass",2600,400,D,.12,.6,.4,.002),U("sawtooth",100,100,D+.08,.7,.09,.4,.02),U("triangle",it(24),it(24),D+.12,.9,.1,.9),U("triangle",it(31),it(31),D+.24,1.1,.1,.9);else if(A==="pulse")U("sine",190,34,D,.7,.75,.4,.004),U("sawtooth",1500,90,D,.4,.11,.6,.004),N("bandpass",4200,300,D,.6,.5,.5,.004);else if(A==="zap"){for(let z=0;z<5;z+=1)U("square",120+Math.random()*500,70,D+z*.045,.06,.13,.4,.002);U("sawtooth",80,420,D,.5,.14,.3,.02)}else if(A==="skim")N("bandpass",900,4200,D,.2,.2,.3,.05,2),U("triangle",it(31),it(31),D,.3,.09,.8,.004),U("triangle",it(36),it(36),D+.07,.4,.09,.9,.004);else if(A==="clang"){for(const[z,ue]of[[523,.9],[811,.7],[1274,.5],[1933,.3]])U("triangle",z,z*.99,D,ue,.15,.6,.002);N("highpass",2500,1800,D,.06,.45,.2,.002)}else if(A==="chute")N("lowpass",240,1100,D,.3,.36,.4,.06),U("triangle",it(26),it(19),D,.7,.07,.6,.04);else if(A==="whirr")U("sawtooth",190,560,D,.6,.1,.4,.05),U("square",1240,1240,D,.1,.06,.4),U("square",1240,1240,D+.17,.1,.06,.4);else if(A==="swoop")U("sawtooth",780,170,D,1.1,.13,.4,.06),N("bandpass",2600,500,D,1.1,.34,.3,.15);else if(A==="crash"){N("lowpass",3e3,200,D,.5,.7,.4,.002);for(let z=0;z<6;z+=1)U("triangle",400+Math.random()*1400,200,D+z*.06,.24,.07,.5,.002);U("sine",120,36,D,.5,.5,.3)}else if(A==="steam")N("highpass",1800,3400,D,1.5,.34,.4,.08),U("sine",it(31),it(36),D,.9,.12,.7,.1),U("sine",it(31)*1.03,it(36)*1.03,D,.9,.09,.7,.1);else if(A==="boiler")U("sine",130,28,D,.9,.85,.5,.003),N("lowpass",4200,140,D,1,.85,.6,.003),U("triangle",700,180,D,.7,.16,.6,.003);else if(A==="topple"){for(let z=0;z<14;z+=1)U("sine",it(36-z*1.7),it(34-z*2),D+z*.15,.4,.1,.6,.02);for(let z=0;z<6;z+=1)N("lowpass",1700,90,D+z*.42+Math.random()*.1,1.1,.65,.6,.004);U("sine",64,24,D,3.2,.7,.4,.1)}else if(A==="surge"){U("sawtooth",it(0),it(12),D,1.4,.13,.5,.3);for(const z of[12,13,19])U("sawtooth",it(z),it(z),D+.15,.9,.06,.8,.02);U("sine",90,36,D,.6,.6,.3)}else if(A==="break")U("triangle",it(31),it(19),D,.4,.08,.5);else if(A==="warn")U("triangle",it(19),it(18),D,.5,.12,.6),U("triangle",it(19),it(18),D+.3,.5,.12,.6);else if(A==="ignite"){U("sine",60,34,D,1.6,.8,.3),N("lowpass",180,1600,D,1.5,.45,.4,.5),U("sawtooth",40,120,D,1.7,.16,.3,.4),[0,7,12,16,19,24].forEach((z,ue)=>U("triangle",it(z+12),it(z+12),D+.35+ue*.13,2.4,.1,1));for(let z=0;z<9;z+=1)U("square",95+Math.random()*40,60,D+.5+z*.17,.05,.06,.6)}else if(A==="signal")U("sine",52,48,D,2.6,.7,.5,.05),[0,3,7,12,15].forEach(z=>U("sawtooth",it(z),it(z),D+.1,3,.05,1,.5));else if(A==="win")[[0,7,12],[3,10,15],[5,12,17],[7,14,19,23]].forEach((z,ue)=>z.forEach(Me=>{U("sawtooth",it(Me+12),it(Me+12),D+ue*.42,ue===3?3.2:.7,.055,.9,.03),U("triangle",it(Me+24),it(Me+24),D+ue*.42,ue===3?3.2:.7,.06,.9,.02)}));else if(A==="lose"){[12,8,3,0].forEach((z,ue)=>U("sawtooth",it(z),it(z-.4),D+ue*.38,1.7,.09,.9,.04));for(let z=0;z<9;z+=1)q(D+1+z*.17,300-z*13,.3)}else if(A==="fall")N("bandpass",1600,260,D,.9,.5,.4,.05),U("sine",70,26,D+.75,.6,.8,.4);else if(A==="flutter"){for(let z=0;z<16;z+=1)N("bandpass",900+Math.random()*900,500,D+z*.05+Math.random()*.02,.05,.24*(1-z/20),.2,.006,1.4);for(let z=0;z<3;z+=1)U("sine",420+Math.random()*60,350,D+.1+z*.16,.12,.05,.5,.03)}else if(A==="refill")U("triangle",2100,2350,D,.07,.05,.3,.002),U("triangle",3150,3150,D+.06,.1,.04,.4,.002);else if(A==="rocket"){U("sine",130,40,D,.4,.3,.7,.003),N("lowpass",1900,200,D,.7,.34,.8,.003);for(let z=0;z<7;z+=1)N("highpass",4200,6e3,D+.25+Math.random()*.8,.03,.08,.5,.002)}else A==="thunder"&&(N("highpass",1400,500,D,.22,.16,.8,.004),N("lowpass",260,60,D,3.4,.6,.7,.12),U("sine",48,28,D,2.4,.3,.4,.2));P=a,k=1}}}const Lv=.95,Ur=34;class Hu{constructor(){this.cells=new Map,this.found=[],this.seen=new Set}static key(e,t){return(e+500)*1e3+(t+500)}add(e){for(let t=Math.floor(e.x0/Ur);t<=Math.floor(e.x1/Ur);t+=1)for(let i=Math.floor(e.z0/Ur);i<=Math.floor(e.z1/Ur);i+=1){const r=Hu.key(t,i),s=this.cells.get(r);s?s.push(e):this.cells.set(r,[e])}return e}gather(e,t,i,r){this.found.length=0,this.seen.clear();for(let s=Math.floor(e/Ur);s<=Math.floor(t/Ur);s+=1)for(let o=Math.floor(i/Ur);o<=Math.floor(r/Ur);o+=1){const a=this.cells.get(Hu.key(s,o));if(a)for(const c of a)this.seen.has(c)||(this.seen.add(c),this.found.push(c))}return this.found}move(e,t){const i={landed:0,wall:null},r=e.position,s=e.velocity,o=this.gather(r.x-5,r.x+5,r.z-5,r.z+5),a=Math.max(1,Math.ceil(s.length()*t/.35)),c=t/a;let l=!1;for(let u=0;u<a;u+=1){r.x+=s.x*c,r.z+=s.z*c;for(const d of o){if(r.y>=d.y1-.02||r.y+e.height<=d.y0)continue;const m=Math.max(d.x0,Math.min(d.x1,r.x)),x=Math.max(d.z0,Math.min(d.z1,r.z)),v=r.x-m,h=r.z-x,p=Math.hypot(v,h);if(p>=e.radius)continue;const _=d.y1-r.y;if(_<=Lv&&s.y<=3){r.y=d.y1,s.y<0&&(i.landed=Math.max(i.landed,e.grounded?0:-s.y),s.y=0),l=!0;continue}let M=0,E=0;if(p>1e-4)M=v/p,E=h/p,r.x=m+M*e.radius,r.z=x+E*e.radius;else{const y=r.x-d.x0,S=d.x1-r.x,C=r.z-d.z0,b=d.z1-r.z,P=Math.min(y,S,C,b);P===y?(M=-1,r.x=d.x0-e.radius):P===S?(M=1,r.x=d.x1+e.radius):P===C?(E=-1,r.z=d.z0-e.radius):(E=1,r.z=d.z1+e.radius)}const w=s.x*M+s.z*E;w<0&&(s.x-=w*M,s.z-=w*E),(!i.wall||_>i.wall.rise)&&(i.wall={nx:M,nz:E,rise:_})}const g=r.y;r.y+=s.y*c;const f=e.radius*.75;for(const d of o)r.x<d.x0-f||r.x>d.x1+f||r.z<d.z0-f||r.z>d.z1+f||(s.y<=0&&g>=d.y1-.05&&r.y<=d.y1+.001?(r.y=d.y1,e.grounded||(i.landed=Math.max(i.landed,-s.y)),s.y=0,l=!0):s.y>0&&g+e.height<=d.y0&&r.y+e.height>d.y0&&(r.y=d.y0-e.height,s.y=0))}if(!l&&e.grounded&&s.y<=0){const u=this.floor(r.x,r.z,r.y+.1,e.radius*.5);r.y-u<=Lv&&(r.y=u,s.y=0,l=!0)}return e.grounded=l,i}floor(e,t,i,r=0){let s=0;for(const o of this.gather(e-r,e+r,t-r,t+r))e<o.x0-r||e>o.x1+r||t<o.z0-r||t>o.z1+r||o.y1<=i+.05&&o.y1>s&&(s=o.y1);return s}clear(e,t,i,r,s,o,a=0){let c=1;const l=r-e,u=s-t,g=o-i;for(const f of this.gather(Math.min(e,r)-a,Math.max(e,r)+a,Math.min(i,o)-a,Math.max(i,o)+a)){let d=0,m=c,x=!1;for(let v=0;v<3;v+=1){const h=v===0?e:v===1?t:i,p=v===0?l:v===1?u:g,_=(v===0?f.x0:v===1?f.y0:f.z0)-a,M=(v===0?f.x1:v===1?f.y1:f.z1)+a;if(Math.abs(p)<1e-6){if(h<_||h>M){x=!0;break}continue}const E=(_-h)/p,w=(M-h)/p;if(d=Math.max(d,Math.min(E,w)),m=Math.min(m,Math.max(E,w)),d>m){x=!0;break}}!x&&d<c&&(c=d)}return c}}function ki(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function er(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function dR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ft;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){const g=n[u];let f=0,d=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in g.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(g.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in g.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(g.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=g.index.count;else if(g.attributes.position!==void 0)m=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0;const g=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let m=0;m<d.count;++m)g.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(g)}for(const u in s){const g=Iv(s[u]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,g)}for(const u in o){const g=o[u][0].length;if(g!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<g;++f){const d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);const m=Iv(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Iv(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new en(o,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const g=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const x=u.getComponent(f,m);a.setComponent(f+g,m,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}const Nv=new Et,pR=new Ar,mR=new pi;function gR(n){const e=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone(),[t,i,r]=n.at??[0,0,0],[s,o,a]=n.turn??[0,0,0],[c,l,u]=n.scale??[1,1,1];Nv.compose(new F(t,i,r),pR.setFromEuler(mR.set(s,o,a)),new F(c,l,u)),e.applyMatrix4(Nv);const g=new tt(n.color),f=e.attributes.position.count,d=new Float32Array(f*3);for(let m=0;m<f;m+=1)d[m*3]=g.r,d[m*3+1]=g.g,d[m*3+2]=g.b;return e.setAttribute("color",new en(d,3)),e}function $t(n){const e=n.map(gR),t=dR(e,!1);for(const i of e)i.dispose();return t}class Sf{constructor(){this.positions=[],this.normals=[],this.uvs=[],this.colors=[]}get empty(){return this.positions.length===0}quad(e,t,i,r,s,o,a){const c=[[i,r],[s,r],[s,o],[i,o]];for(const l of[0,1,2,0,2,3])this.positions.push(...e[l]),this.normals.push(...t),this.uvs.push(...c[l]),this.colors.push(a.r,a.g,a.b)}walls(e,t,i,r,s,o,a,c,l,u){const g=(t-e)/a,f=(o-s)/a,d=i/a+l,m=r/a+l;this.quad([[e,i,o],[t,i,o],[t,r,o],[e,r,o]],[0,0,1],c,d,c+g,m,u),this.quad([[t,i,s],[e,i,s],[e,r,s],[t,r,s]],[0,0,-1],c+.3,d,c+.3+g,m,u),this.quad([[t,i,o],[t,i,s],[t,r,s],[t,r,o]],[1,0,0],c+.55,d,c+.55+f,m,u),this.quad([[e,i,s],[e,i,o],[e,r,o],[e,r,s]],[-1,0,0],c+.8,d,c+.8+f,m,u)}lid(e,t,i,r,s,o,a){this.quad([[e,i,s],[t,i,s],[t,i,r],[e,i,r]],[0,1,0],e/o,-s/o,t/o,-r/o,a)}block(e,t,i,r,s,o,a,c,l=!1){this.walls(e,t,i,r,s,o,a,0,0,c),this.lid(e,t,r,s,o,a,c),l&&this.quad([[e,i,s],[t,i,s],[t,i,o],[e,i,o]],[0,-1,0],0,0,(t-e)/a,(o-s)/a,c)}geometry(){const e=new Ft;return e.setAttribute("position",new xt(this.positions,3)),e.setAttribute("normal",new xt(this.normals,3)),e.setAttribute("uv",new xt(this.uvs,2)),e.setAttribute("color",new xt(this.colors,3)),e}}function vR(){return{gas:{value:0},gasColor:{value:new tt(.075,.2,.05)},time:{value:0}}}const yR=`
  float wetHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float wetNoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(wetHash(i), wetHash(i + vec2(1.0, 0.0)), f.x), mix(wetHash(i + vec2(0.0, 1.0)), wetHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  vec2 wetRing(vec2 p, float t) {
    vec2 c = floor(p);
    float age = fract(t + wetHash(c));
    vec2 d = fract(p) - 0.5 - (vec2(wetHash(c + 3.1), wetHash(c + 7.7)) - 0.5) * 0.4;
    float r = length(d);
    float at = r - age * 0.3;
    return d / max(r, 0.001) * sin(at * 70.0) * smoothstep(0.07, 0.0, abs(at)) * (1.0 - age);
  }`,xR=`
  {
    float faceUp = smoothstep(0.8, 0.97, inverseTransformDirection(nonPerturbedNormal, viewMatrix).y);
    float lie = wetNoise(vCity.xz * 0.21) * 0.65 + wetNoise(vCity.xz * 0.77 + 9.0) * 0.35;
    float pool = smoothstep(0.46, 0.55, lie) * faceUp;
    float close = smoothstep(46.0, 14.0, length(vViewPosition));
    vec2 ring = (wetRing(vCity.xz * 1.5, uTime * 1.3) + wetRing(vCity.xz * 2.3 + 5.0, uTime * 1.7)) * close;
    normal = normalize(mix(normal, nonPerturbedNormal, pool * 0.94) + (viewMatrix * vec4(ring.x, 0.0, ring.y, 0.0)).xyz * pool * 0.3);
    diffuseColor.rgb *= mix(1.0, 0.86, faceUp) * mix(1.0, 0.45, pool);
    roughnessFactor = mix(roughnessFactor * mix(1.0, 0.72, faceUp), 0.17, pool);
  }`;function Ms(n,e,t=null,i=!1){return n.onBeforeCompile=r=>{r.uniforms.uGas=e.gas,r.uniforms.uGasColor=e.gasColor,r.uniforms.uTime=e.time,t&&(r.uniforms.uOrigin=t.origin,r.uniforms.uWave=t.wave),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCity;`).replace("#include <project_vertex>",`
        #ifdef USE_INSTANCING
          vCity = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vCity = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif
        #include <project_vertex>`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCity;
        uniform float uGas;
        uniform vec3 uGasColor;
        uniform float uTime;
        ${t?"uniform vec2 uOrigin; uniform float uWave;":""}
        ${i?yR:""}`).replace("#include <normal_fragment_maps>",i?`#include <normal_fragment_maps>
${xR}`:"#include <normal_fragment_maps>").replace("#include <emissivemap_fragment>",t?`#include <emissivemap_fragment>
        {
          float away = distance(vCity.xz, uOrigin) + vCity.y * 0.25;
          float on = smoothstep(uWave + 1.0, uWave - 7.0, away);
          float edge = on * smoothstep(uWave - 26.0, uWave - 2.0, away);
          float stutter = 0.55 + 0.45 * sin(uTime * 41.0 + floor(vCity.y * 0.3) * 7.0 + floor(vCity.x * 0.2) * 3.0);
          float candle = 0.0;
          totalEmissiveRadiance *= mix(candle, mix(1.0, 2.6 * stutter, edge), on);
        }`:"#include <emissivemap_fragment>").replace("#include <fog_fragment>",`
        // A light mirrored in a pool or a pane is bright, but never so bright that the bloom floods the view.
        gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(${i?"1.15":"2.6"}));
        #include <fog_fragment>
        {
          float swirl = sin(vCity.x * 0.09 + uTime * 0.31) * 1.3 + sin(vCity.z * 0.11 - uTime * 0.27) * 1.3;
          float sunk = smoothstep(uGas + 3.0 + swirl, uGas - 11.0 + swirl, vCity.y);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uGasColor, sunk * 0.93);
        }`)},n.customProgramCacheKey=()=>`gotham-${t?"grid":"plain"}-${i?"wet":"dry"}`,n}function Gu(n,e,t){const i={uColor:{value:new tt(n)},uStrength:{value:e},uReach:{value:t}};return{material:new Zt({uniforms:i,transparent:!0,depthWrite:!1,side:an,blending:gn,vertexShader:`varying float vAlong; varying vec3 vNormalAt; varying vec3 vEye;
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
      }`}),color:i.uColor,strength:i.uStrength}}function Qn(n,e,t,i,r,s=!0){const o=n.canvas2d(e,t),a=o.getContext("2d");a&&i(a);const c=new p2(o);return r&&(c.colorSpace=li),s&&(c.wrapS=cl,c.wrapT=cl),c.anisotropy=n.quality==="low"?2:8,c}function Lo(n,e,t,i,r,s,o=3){for(let a=0;a<i;a+=1){const c=s()<.5;n.fillStyle=c?`rgba(255,255,255,${(s()*r).toFixed(3)})`:`rgba(0,0,0,${(s()*r).toFixed(3)})`,n.fillRect(s()*e,s()*t,1+s()*o,1+s()*o)}}const Ac=["deco","brick","glass","stone"],_R=32,MR={deco:{columns:12,floors:8,wide:.46,tall:.72,wall:"#5a5652",trim:"#7d766c",pane:"#10151d",lit:.5,lights:["#ffcf87","#ffb968","#ffe2ae"]},brick:{columns:10,floors:9,wide:.42,tall:.55,wall:"#5b3d34",trim:"#8a7a6a",pane:"#0f1319",lit:.45,lights:["#ffc074","#ffd9a0","#ffa659"]},glass:{columns:16,floors:9,wide:.86,tall:.66,wall:"#2c333d",trim:"#3d4753",pane:"#0c1420",lit:.4,lights:["#d6e8ff","#ffe6bd","#b9dcff"]},stone:{columns:9,floors:7,wide:.5,tall:.62,wall:"#67645e",trim:"#8b867c",pane:"#0e131a",lit:.5,lights:["#ffd395","#ffc67e","#fff0cf"]}};function SR(n,e){const t=MR[e],i=n.quality==="low"?512:1024,r=i/t.columns,s=i/t.floors,o=f=>{for(let d=0;d<t.floors;d+=1)for(let m=0;m<t.columns;m+=1){const x=r*t.wide,v=s*t.tall;f(m*r+(r-x)/2,d*s+(s-v)*.45,x,v,m,d)}},a=Qn(n,i,i,f=>{const d=ki(11+e.length*7);if(f.fillStyle=t.wall,f.fillRect(0,0,i,i),e==="brick"){const m=i/128;for(let x=0;x<128;x+=1)for(let v=0;v<40;v+=1){const h=d();f.fillStyle=h<.5?`rgba(0,0,0,${(h*.35).toFixed(2)})`:`rgba(210,140,110,${((h-.5)*.28).toFixed(2)})`,f.fillRect((v+x%2*.5)*(i/40),x*m,i/40-1,m-1)}}Lo(f,i,i,5e3,.09,d);for(let m=0;m<130;m+=1){const x=d()*i,v=d()*i,h=f.createLinearGradient(0,v,0,v+s);h.addColorStop(0,"rgba(0,0,0,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=h,f.fillRect(x,v,2+d()*7,s)}if(e==="deco")for(let m=0;m<t.columns;m+=1)f.fillStyle=t.trim,f.fillRect(m*r-r*.1,0,r*.2,i);for(let m=0;m<t.floors;m+=1)f.fillStyle=t.trim,f.fillRect(0,m*s+s*.93,i,s*(e==="stone"?.09:.045));o((m,x,v,h)=>{f.fillStyle=t.trim,f.fillRect(m-3,x-3,v+6,h+6),e==="stone"&&(f.beginPath(),f.arc(m+v/2,x,v/2+3,Math.PI,0),f.fill());const p=f.createLinearGradient(m,x,m+v,x+h);p.addColorStop(0,"#2a3546"),p.addColorStop(.45,t.pane),p.addColorStop(1,"#080b10"),f.fillStyle=p,f.fillRect(m,x,v,h),e==="stone"&&(f.beginPath(),f.arc(m+v/2,x+1,v/2,Math.PI,0),f.fill()),f.fillStyle=t.trim,f.fillRect(m+v/2-1,x,2,h),e!=="glass"&&f.fillRect(m,x+h*.48,v,2)})},!0),c=Qn(n,i,i,f=>{const d=ki(29+e.length*13);f.fillStyle="#000000",f.fillRect(0,0,i,i),o((m,x,v,h)=>{if(d()>t.lit)return;const p=t.lights[Math.floor(d()*t.lights.length)];f.globalAlpha=.45+d()*.55,f.fillStyle=p,f.fillRect(m+1,x+1,v-2,h-2),f.globalAlpha=.65,f.fillStyle="#000000";const _=d();_<.35?f.fillRect(m,x,v,h*(.15+d()*.4)):_<.5&&(f.beginPath(),f.arc(m+v*.35,x+h*.6,v*.13,0,Math.PI*2),f.fill(),f.fillRect(m+v*.2,x+h*.7,v*.3,h*.3)),f.fillRect(m+v/2-1,x,2,h)}),f.globalAlpha=1},!0),l=Qn(n,i/2,i/2,f=>{f.scale(.5,.5);const d=ki(47);if(f.fillStyle="#909090",f.fillRect(0,0,i,i),Lo(f,i,i,4e3,.15,d),e==="brick"){f.fillStyle="rgba(0,0,0,0.35)";for(let m=0;m<128;m+=1)f.fillRect(0,m*(i/128),i,2)}if(e==="deco"){f.fillStyle="#e8e8e8";for(let m=0;m<t.columns;m+=1)f.fillRect(m*r-r*.1,0,r*.2,i)}f.fillStyle="#f0f0f0";for(let m=0;m<t.floors;m+=1)f.fillRect(0,m*s+s*.93,i,s*.06);o((m,x,v,h)=>{f.fillStyle="#d0d0d0",f.fillRect(m-4,x-4,v+8,h+8),f.fillStyle="#1c1c1c",f.fillRect(m,x,v,h)})},!1),u={deco:"#bcbcbc",brick:"#ececec",glass:"#787878",stone:"#d6d6d6"},g=Qn(n,i/2,i/2,f=>{f.scale(.5,.5);const d=ki(71);f.fillStyle=u[e],f.fillRect(0,0,i,i),Lo(f,i,i,2500,.14,d,5),o((m,x,v,h)=>{const p=Math.floor(52+d()*36);f.fillStyle=`rgb(${p},${p},${p})`,f.fillRect(m,x,v,h)})},!1);return{map:a,glow:c,bump:l,rough:g}}function Dv(n,e){return Qn(n,512,512,t=>{const i=ki(83);t.fillStyle=e?"#808080":"#4b4d52",t.fillRect(0,0,512,512),Lo(t,512,512,14e3,e?.4:.16,i,2);for(let r=0;r<14;r+=1)t.fillStyle=e?"rgba(190,190,190,0.35)":"rgba(18,20,25,0.35)",t.fillRect(i()*512,i()*512,30+i()*120,30+i()*90);t.fillStyle=e?"#d8d8d8":"#2f3136";for(let r=0;r<4;r+=1)t.fillRect(r*128,0,5,512),t.fillRect(0,r*128+r%2*40,512,3)},!e)}function Uv(n,e){return Qn(n,512,512,t=>{const i=ki(61);if(t.fillStyle=e?"#000000":"#15171b",t.fillRect(0,0,512,512),!e){Lo(t,512,512,9e3,.12,i,2),t.fillStyle="#33353a",t.fillRect(70,70,372,372),t.fillStyle="#b8a35a";for(let r=0;r<16;r+=1)t.fillRect(r*32,0,16,3),t.fillRect(0,r*32,3,16);return}for(const[r,s]of[[80,80],[432,80],[80,432],[432,432],[256,74],[256,438],[74,256],[438,256]]){const o=t.createRadialGradient(r,s,0,r,s,74);o.addColorStop(0,"rgba(255,205,130,1)"),o.addColorStop(.15,"rgba(255,170,85,0.55)"),o.addColorStop(1,"rgba(255,150,60,0)"),t.fillStyle=o,t.fillRect(r-74,s-74,148,148)}},!0)}function Hn(n,e){return Qn(n,256,256,t=>{const i=ki(e==="cloth"?5:9);if(t.fillStyle=e==="cloth"?"#d6d6d6":"#c8c8c8",t.fillRect(0,0,256,256),e==="cloth")for(let r=0;r<64;r+=1)t.fillStyle=`rgba(0,0,0,${(.1+i()*.14).toFixed(2)})`,t.fillRect(0,r*4,256,2),t.fillRect(r*4,0,2,256);else{Lo(t,256,256,2600,.24,i,2);for(let r=0;r<70;r+=1){t.strokeStyle=i()<.5?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.3)",t.beginPath();const s=i()*256,o=i()*256;t.moveTo(s,o),t.lineTo(s+(i()-.5)*70,o+(i()-.5)*20),t.stroke()}for(let r=0;r<24;r+=1)t.fillStyle="rgba(96,48,20,0.25)",t.beginPath(),t.arc(i()*256,i()*256,3+i()*14,0,Math.PI*2),t.fill()}},!0)}function wR(n){return Qn(n,512,256,e=>{e.fillStyle="#e8e8e8",e.fillRect(0,0,512,256);for(const t of[128,384]){e.fillStyle="#101010";for(const i of[-1,1])e.beginPath(),e.moveTo(t+i*14,104),e.lineTo(t+i*46,84),e.lineTo(t+i*40,116),e.closePath(),e.fill();e.beginPath(),e.moveTo(t-62,126),e.quadraticCurveTo(t,206,t+62,126),e.quadraticCurveTo(t,164,t-62,126),e.fill(),e.fillStyle="#f4f0d8";for(let i=-3;i<=3;i+=1)e.fillRect(t+i*13-4,152-Math.abs(i)*5,8,9)}},!0,!1)}function Q0(n){n.beginPath(),n.moveTo(0,-.2),n.lineTo(.05,-.34),n.lineTo(.1,-.2),n.quadraticCurveTo(.24,-.16,.3,-.36),n.quadraticCurveTo(.76,-.38,1,.02),n.quadraticCurveTo(.74,-.02,.62,.16),n.quadraticCurveTo(.42,.06,.28,.24),n.quadraticCurveTo(.12,.2,0,.42),n.quadraticCurveTo(-.12,.2,-.28,.24),n.quadraticCurveTo(-.42,.06,-.62,.16),n.quadraticCurveTo(-.74,-.02,-1,.02),n.quadraticCurveTo(-.76,-.38,-.3,-.36),n.quadraticCurveTo(-.24,-.16,-.1,-.2),n.lineTo(-.05,-.34),n.closePath()}function ER(n){return Qn(n,512,512,e=>{const t=e.createRadialGradient(256,256,40,256,256,250);t.addColorStop(0,"rgba(255,248,214,1)"),t.addColorStop(.72,"rgba(255,238,180,0.92)"),t.addColorStop(.86,"rgba(255,224,150,0.35)"),t.addColorStop(1,"rgba(255,220,140,0)"),e.fillStyle=t,e.fillRect(0,0,512,512),e.translate(256,250),e.scale(176,176),e.globalCompositeOperation="destination-out",e.fillStyle="#000000",Q0(e),e.fill()},!0,!1)}function TR(n){return Qn(n,128,64,e=>{e.translate(64,30),e.scale(58,58),e.fillStyle="#08090c",Q0(e),e.fill()},!0,!1)}function bR(n,e,t){for(let i=0;i<=10;i+=1)n.addColorStop(i/10,`rgba(255,255,255,${(e*Math.pow(1-i/10,t)).toFixed(4)})`)}function Gs(n){return Qn(n,128,128,e=>{const t=e.createRadialGradient(64,64,0,64,64,64);bR(t,1,3.6),e.fillStyle=t,e.fillRect(0,0,128,128)},!0,!1)}function AR(n){return Qn(n,64,64,e=>{for(let t=0;t<16;t+=1)e.fillStyle="rgba(255,255,255,0.1)",e.fillRect(t,t,64-t*2,64-t*2)},!1,!1)}function RR(n){return Qn(n,128,128,e=>{const t=ki(19);for(let i=0;i<26;i+=1){const r=t()*Math.PI*2,s=t()*30,o=64+Math.cos(r)*s,a=64+Math.sin(r)*s,c=e.createRadialGradient(o,a,0,o,a,14+t()*18);c.addColorStop(0,"rgba(255,255,255,0.2)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(0,0,128,128)}},!0,!1)}function CR(n,e,t){return Qn(n,512,128,i=>{i.fillStyle="#07080b",i.fillRect(0,0,512,128),i.strokeStyle=t,i.lineWidth=6,i.strokeRect(10,10,492,108),i.fillStyle=t,i.font="700 64px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,256,68,460)},!0,!1)}const sn=34,Tp=12,ao=["The Narrows","Old Gotham","Diamond District"],Rc=2*sn+24,PR=[[[-2,1],[0,2]],[[2,3],[0,4],[-2,5]],[[-2,6],[2,7],[-1,8]]];function Ji(n){return-(n*sn+Math.floor(Math.max(0,n)/3)*Tp)}const wf=n=>n<3?0:n<6?1:n<9?2:3;function LR(n,e){const t=ki(1939),i=(te,Ee)=>te+t()*(Ee-te),r=new Hu,s=[],o=[],a=vR(),c=[0,1,2,3].map(()=>({origin:{value:new Ce},wave:{value:-40}})),l=[!1,!1,!1,!1],u=Dv(n,!1),g=Dv(n,!0),f=Hn(n,"metal"),d=Ms(new wt({map:u,bumpMap:g,bumpScale:2.2,vertexColors:!0,roughness:.82,metalness:.05}),a,null,!0),m=Ms(new wt({map:f,bumpMap:f,bumpScale:1.2,vertexColors:!0,roughness:.55,metalness:.45}),a),x=Ac.map(te=>({style:te,art:SR(n,te)})),v=c.map(te=>x.map(({style:Ee,art:Z})=>({faces:new Sf,material:Ms(new wt({map:Z.map,emissiveMap:Z.glow,bumpMap:Z.bump,bumpScale:3,emissive:16777215,emissiveIntensity:1.25,vertexColors:!0,roughness:1,roughnessMap:Z.rough,metalness:Ee==="glass"?.35:.08}),a,te)}))),h=c.map(()=>new Sf),p=c.map(()=>[]),_=c.map(()=>[]),M=new ni(1,1,1),E=new Dn(1,1,1,12),w=new us(1,1,8),y=new Kt(1,10,7),S={stains:[],turbines:[],vents:[],flags:[],lamps:[[],[],[],[]]},C=(te,Ee,Z,de,ie)=>{S.stains.push({x:te,y:Ee,z:Z,w:de,d:ie})},b=(te,Ee,Z,de,ie,se,oe,Ae,be=!1)=>{p[te].push({geometry:M,color:Ee,at:[Z,de+oe/2,ie],scale:[se,oe,Ae]}),be&&(r.add({x0:Z-se/2,x1:Z+se/2,y0:de,y1:de+oe,z0:ie-Ae/2,z1:ie+Ae/2}),C(Z,de,ie,se,Ae))},P=te=>{const Ee=i(.62,1.05),Z=new tt(Ee,Ee,Ee);return te==="stone"&&Z.multiply(new tt(1,.96,.88)),te==="deco"&&Z.multiply(new tt(.94,.98,1.06)),Z},k=te=>{const Ee=(Z,de,ie)=>{const se=Math.max(1,Math.round((de-Z)/5));for(let oe=0;oe<se;oe+=1)ie(Z+(oe+.5)/se*(de-Z))};Ee(te.x0,te.x1,Z=>{o.push({x:Z,y:te.y1,z:te.z0,nx:0,nz:-1},{x:Z,y:te.y1,z:te.z1,nx:0,nz:1})}),Ee(te.z0,te.z1,Z=>{o.push({x:te.x0,y:te.y1,z:Z,nx:-1,nz:0},{x:te.x1,y:te.y1,z:Z,nx:1,nz:0})})},U=new tt(.55,.56,.6),N=new tt(.95,.93,.9),q=(te,Ee,Z,de,ie,se,oe,Ae,be)=>{const je=v[te][Ac.indexOf(Ee)],We=P(Ee),J={x0:Z-ie/2,x1:Z+ie/2,y0:oe,y1:Ae,z0:de-se/2,z1:de+se/2};if(je.faces.walls(J.x0,J.x1,oe,Ae,J.z0,J.z1,_R,Math.floor(t()*12)/12,Math.floor(t()*8)/8,We),h[te].lid(J.x0,J.x1,Ae,J.z0,J.z1,9,U),!be)return J;r.add(J);const O=.35;h[te].block(J.x0-O,J.x1+O,Ae-1.1,Ae-.35,J.z0-O,J.z1+O,9,N,!0);const Pe=.45,Ie=.75,Ze=[[J.x0,J.x1,J.z0,J.z0+Pe],[J.x0,J.x1,J.z1-Pe,J.z1],[J.x0,J.x0+Pe,J.z0+Pe,J.z1-Pe],[J.x1-Pe,J.x1,J.z0+Pe,J.z1-Pe]];for(const[fe,at,_e,qe]of Ze)h[te].block(fe,at,Ae,Ae+Ie,_e,qe,9,N),r.add({x0:fe,x1:at,y0:Ae,y1:Ae+Ie,z0:_e,z1:qe});return k({...J,y1:Ae+Ie}),J},V=(te,Ee,Z,de,ie)=>{const se=Math.cos(ie),oe=Math.sin(ie),Ae=(be,je)=>[Ee+oe*be,Z+je,de+se*be];p[te].push({geometry:M,color:7170660,at:Ae(0,.45),turn:[0,ie,0],scale:[.7,.9,1.1]},{geometry:y,color:6578523,at:Ae(.75,.95),turn:[0,ie,0],scale:[.36,.34,.5]},{geometry:w,color:5920594,at:Ae(.62,1.38),turn:[-.5,ie,0],scale:[.14,.5,.14]},{geometry:w,color:6249558,at:Ae(-.35,1.1),turn:[-.9,ie,0],scale:[.62,1.2,.16]})},B=te=>{const{x:Ee,z:Z,hw:de,hd:ie,y:se,district:oe}=te,Ae=[[-1,-1],[1,1],[1,-1],[-1,1]],be=Math.min(de,ie)-5;for(const[je,We]of Ae){const J=Ee+je*be*.75,O=Z+We*be*.75,Pe=t();if(Pe<.3)b(oe,8225932,J,se,O,2.4,1.3,1.8,!0),p[oe].push({geometry:E,color:3817286,at:[J,se+1.36,O],scale:[.7,.14,.7]}),S.turbines.push({x:J,y:se+1.42,z:O,district:oe});else if(Pe<.48){for(const[Ie,Ze]of Ae)b(oe,4999751,J+Ie,se,O+Ze,.16,2,.16);p[oe].push({geometry:E,color:7031347,at:[J,se+3.5,O],scale:[1.55,3,1.55]},{geometry:w,color:3880500,at:[J,se+5.6,O],scale:[1.8,1.2,1.8]}),C(J,se,O,3.4,3.4),r.add({x0:J-1.45,x1:J+1.45,y0:se,y1:se+5,z0:O-1.45,z1:O+1.45})}else if(Pe<.62)b(oe,5659232,J,se,O,2.8,2.5,2.4,!0),b(oe,2303531,J,se,O+1.22,1,2,.06);else if(Pe<.8){for(let Ie=0;Ie<3;Ie+=1)p[oe].push({geometry:E,color:9146519,at:[J+Ie*.7-.7,se+.5+Ie*.12,O],scale:[.16,1+Ie*.24,.16]});C(J,se,O,2.4,.9),S.vents.push(new F(J,se+1.6,O))}}},X=new Map([["0,0",{use:"start",y:22}],["1,2",{use:"generator",y:35}],["-1,5",{use:"generator",y:48}],["1,8",{use:"generator",y:60}],["0,10",{use:"signal",y:74}]]),A=new Set(["2,1","-2,4","0,7","2,6","-1,1"]),W=te=>{const Ee=t();return te===0?Ee<.7?"brick":"stone":te===1?Ee<.5?"stone":Ee<.85?"deco":"brick":te===2&&Ee<.5?"glass":"deco"};for(let te=0;te<=10;te+=1)for(let Ee=-2;Ee<=2;Ee+=1){const Z=`${Ee},${te}`,de=X.get(Z),ie=wf(te);if(te===10&&!de)continue;const se=Ee*sn,oe=Ji(te),Ae=de?22:i(17,23),be=de?22:i(17,23),je=W(ie);if(A.has(Z)){q(ie,je,se,oe,Ae,be,0,i(9,13),!0);continue}const We=de?de.y:24+te*4.4+i(-4.5,4.5)+Math.abs(Ee)*i(0,3);We>40&&q(ie,je,se,oe,Math.min(27,Ae+5),Math.min(27,be+5),0,We*i(.4,.55),!0);const J=q(ie,je,se,oe,Ae,be,0,We,!0),O={x:se,z:oe,hw:Ae/2-.45,hd:be/2-.45,y:We,district:ie,use:de?de.use:"plain",busy:!1};s.push(O);for(const[Pe,Ie]of[[-1,1],[1,1],[1,-1],[-1,-1]])(je==="deco"||je==="stone")&&V(ie,se+Pe*(Ae/2-.5),We+.75,oe+Ie*(be/2-.5),Math.atan2(Pe,Ie));if(S.lamps[ie].push(new F(J.x0+.3,We+1.4,J.z0+.3),new F(J.x1-.3,We+1.4,J.z1-.3)),_[ie].push(J.x0+.3,We+1.4,J.z0+.3,J.x1-.3,We+1.4,J.z1-.3),de||(te*3+Ee+9)%4===0){const Pe=J.x1-.35,Ie=J.z0+.35;p[ie].push({geometry:E,color:9146519,at:[Pe,We+3.6,Ie],scale:[.06,6,.06]},{geometry:y,color:11831868,at:[Pe,We+6.7,Ie],scale:[.16,.16,.16]}),S.flags.push({x:Pe,y:We+5.9,z:Ie,color:[8007466,2906734,4604014,10517044][ie]})}if(!de)if(t()<.42){O.busy=!0;const Pe=i(5,9);q(ie,je,se,oe,Ae-10,be-10,We,We+Pe,!0),C(se,We,oe,Ae-10,be-10),S.vents.push(new F(se+(Ae-10)/2-1,We+Pe+.4,oe-(be-10)/2+1)),t()<.6&&(b(ie,6053991,se,We+Pe,oe,2.2,2.2,2.2,!0),p[ie].push({geometry:E,color:8357261,at:[se,We+Pe+7,oe],scale:[.12,10,.12]},{geometry:w,color:8357261,at:[se,We+Pe+3.4,oe],scale:[.8,3,.8]}),_[ie].push(se,We+Pe+12,oe))}else O.busy=!0,B(O)}const Y=[["MONARCH","#ff5a4d",-1,2],["ACE CHEMICAL","#7dff6a",1,1],["GOTHAM GAZETTE","#ffd27a",1,4],["ICEBERG LOUNGE","#6fd6ff",0,5],["WAYNE","#a9c8ff",-1,7],["AMBASSADOR","#ff9ae0",0,8]];for(const[te,Ee,Z,de]of Y){const ie=s.find(We=>We.x===Z*sn&&We.z===Ji(de));if(!ie||ie.use!=="plain")continue;const se=CR(n,te,Ee),oe=Ms(new wt({map:se,emissive:16777215,emissiveMap:se,emissiveIntensity:2.1,roughness:.5,side:an}),a,c[ie.district]),Ae=new ot(new bi(13,3.25),oe),be=ie.z+ie.hd-.9,je=ie.y+5.4;Ae.position.set(ie.x,je,be),e.add(Ae);for(const We of[-5,0,5])b(ie.district,4146251,ie.x+We,ie.y,be-.2,.18,7,.18);r.add({x0:ie.x-6.5,x1:ie.x+6.5,y0:je-1.7,y1:je+1.7,z0:be-.25,z1:be+.15})}for(let te=-6;te<=18;te+=1)for(let Ee=-9;Ee<=9;Ee+=1){if(Math.abs(Ee)<=2&&te>=0&&te<=10||t()<.08)continue;const Z=wf(Math.max(0,te)),de=Math.max(Math.abs(Ee)-2,-te,te-10,0),ie=20+Math.max(0,Math.min(te,12))*4+t()*(16+de*7),se=Ac[Math.floor(t()*Ac.length)],oe=i(18,26),Ae=Ee*sn,be=te<0?-te*sn:Ji(te);q(Z,se,Ae,be,oe,oe,0,ie,!1),t()<.5&&q(Z,se,Ae,be,oe*.62,oe*.62,ie,ie+i(5,16),!1),t()<.4&&_[Z].push(Ae,ie+17,be)}const D=Uv(n,!1),ge=Uv(n,!0),z=new tt(1,1,1);c.forEach((te,Ee)=>{const Z=new Sf;for(let ie=-6;ie<=18;ie+=1){if(wf(Math.max(0,ie))!==Ee)continue;const se=ie<0?-ie*sn:Ji(ie),oe=sn/2;Z.quad([[-10*sn-oe,0,se+oe],[10*sn+oe,0,se+oe],[10*sn+oe,0,se-oe],[-10*sn-oe,0,se-oe]],[0,1,0],0,0,21,1,z),ie>0&&ie%3===0&&Z.quad([[-10*sn-oe,0,se+oe+Tp],[10*sn+oe,0,se+oe+Tp],[10*sn+oe,0,se+oe],[-10*sn-oe,0,se+oe]],[0,1,0],0,0,21,.1,z)}const de=new ot(Z.geometry(),Ms(new wt({map:D,emissive:16777215,emissiveMap:ge,emissiveIntensity:1.2,bumpMap:D,bumpScale:1,vertexColors:!0,roughness:.4,metalness:.1}),a,te));de.receiveShadow=!0,e.add(de)});const ue=(te,Ee)=>{const Z=new ot(te,Ee);Z.castShadow=!0,Z.receiveShadow=!0,e.add(Z)};v.forEach(te=>te.forEach(({faces:Ee,material:Z})=>{Ee.empty||ue(Ee.geometry(),Z)})),h.forEach(te=>ue(te.geometry(),d)),p.forEach(te=>{te.length>0&&ue($t(te),m)});const Me=Gs(n),we=_.map((te,Ee)=>{const Z=new Ft;Z.setAttribute("position",new xt(te,3));const de=new Kx({map:Me,color:Ee===2?12572927:16760432,size:5,transparent:!0,opacity:0,depthWrite:!1,blending:gn,fog:!0});return e.add(new Zx(Z,de)),de}),pe=s.find(te=>te.use==="start")??s[0],De=s.filter(te=>te.use==="generator").sort((te,Ee)=>Ee.z-te.z),et=s.find(te=>te.use==="signal")??s[s.length-1],Ye=[];return PR.forEach((te,Ee)=>{for(const[Z,de]of te){const ie=s.find(se=>se.x===Z*sn&&se.z===Ji(de));ie&&Ye.push({roof:ie,district:Ee})}}),De.forEach((te,Ee)=>c[Ee].origin.value.set(te.x,te.z)),c[3].origin.value.set(et.x,et.z),{dressing:S,solids:r,roofs:s,ledges:o,uniforms:a,grids:c,start:pe,generators:De,signal:et,breakers:Ye,update(te,Ee){a.time.value=Ee,c.forEach((Z,de)=>{l[de]&&(Z.wave.value=Math.min(900,Z.wave.value+te*(34+Math.max(0,Z.wave.value)*.5)));const ie=Math.max(0,Math.min(1,Z.wave.value/70));we[de].opacity=ie*.9})},power(te){l[te]||(l[te]=!0,c[te].wave.value=0)},reset(){l.fill(!1);for(const te of c)te.wave.value=-40;for(const te of we)te.opacity=0}}}const Fv=[9318340,4173370,14038575,14721828];class IR{constructor(e,t,i,r){this.particles=r,this.list=[],this.matrix=new Et,this.turn=new Ar,this.euler=new pi,this.scale=new F;const s=ki(77),o=(f,d,m,x,v)=>{const h=new F(f,d,m);this.list.push({home:h,at:h.clone(),size:.72+s()*.24,phase:s()*6.28,sway:.25+s()*.3,drift:v,popped:!1,anchor:x})},a=(f,d,m,x,v,h,p)=>{const _=i.roofs.find(C=>C.x===f*sn&&C.z===Ji(d)),M=i.roofs.find(C=>C.x===m*sn&&C.z===Ji(x));if(!_||!M)return;const E=Math.sign(M.x-_.x),w=Math.sign(M.z-_.z),y=new F(_.x+E*_.hw,_.y+1,_.z+w*_.hd),S=new F(M.x-E*M.hw,M.y+1,M.z-w*M.hd);for(let C=0;C<v;C+=1){const b=(C+.5)/v,P=Math.sin(b*Math.PI)*2.2,k=y.clone().lerp(S,b);o(k.x+(s()-.5)*2.4,k.y-P+h+s()*1.6,k.z+(s()-.5)*2.4,b<.5?y:S,p)}};a(0,0,0,1,3,2.4,0),a(1,0,1,1,4,1.5,0),a(-1,0,-2,0,3,1.5,0),a(0,1,1,1,4,1.6,0),a(0,1,0,2,4,2,0),a(1,1,1,2,4,2.2,0),a(0,2,0,3,5,1.5,.6),a(1,2,1,3,5,1,.6),a(0,3,0,4,4,2,.8),a(-1,3,-1,4,4,2,.8),a(0,4,0,5,4,2,.8),a(-1,4,-1,5,5,2,.8),a(-1,5,-1,6,6,1,1.2),a(0,5,0,6,6,2,1.2),a(1,6,1,7,5,2,1.4),a(-1,6,-1,7,5,2,1.4),a(1,7,1,8,6,2,1.4),a(0,8,1,8,5,2,1.4),a(1,8,1,9,6,2,1.7),a(0,8,0,9,6,2,1.7),a(0,9,0,10,7,4,1.9),i.generators.forEach((f,d)=>{for(let m=0;m<2+d;m+=1){const x=m/(2+d)*Math.PI*2+.8,v=f.x+Math.cos(x)*6.3,h=f.z+Math.sin(x)*6.3;o(v,f.y+2.7,h,new F(v,f.y,h),0)}});const c=new Kt(1,20,16),l=c.attributes.position;for(let f=0;f<l.count;f+=1){const d=l.getY(f),m=d<0?1+d*.28:1;l.setXYZ(f,l.getX(f)*m,d*(d<0?1.28:1.08),l.getZ(f)*m)}c.computeVertexNormals();const u=wR(e);this.mesh=new hr(c,new wt({map:u,emissive:16777215,emissiveMap:u,emissiveIntensity:.07,roughness:.22,metalness:.05,envMapIntensity:5}),this.list.length),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.list.forEach((f,d)=>this.mesh.setColorAt(d,new tt(Fv[d%Fv.length]).multiplyScalar(1+f.size*.4))),t.add(this.mesh);const g=new Ft;this.stringAt=new en(new Float32Array(this.list.length*6),3),g.setAttribute("position",this.stringAt),this.strings=new $x(g,new Yx({color:9278371,transparent:!0,opacity:.6})),this.strings.frustumCulled=!1,t.add(this.strings)}reset(){for(const e of this.list)e.popped=!1,e.at.copy(e.home)}pop(e){if(e.popped)return;e.popped=!0;const{x:t,y:i,z:r}=e.at;this.particles.burst(t,i,r,46,4.5,1.6,1.3,.24,.62,.14,.5),this.particles.burst(t,i,r,16,9,.35,.16,1.8,1.6,1.2)}touching(e,t,i,r){for(const s of this.list){if(s.popped)continue;const o=s.at.x-e,a=s.at.z-i,c=s.at.y-t,l=s.size+r;if(o*o+c*c+a*a<l*l)return s}return null}update(e,t){this.list.forEach((i,r)=>{if(!i.popped){const o=e*.7+i.phase;i.at.set(i.home.x+Math.sin(o*.8)*(i.sway+i.drift),i.home.y+Math.sin(o)*(i.sway+i.drift*.9),i.home.z+Math.cos(o*.6)*(i.sway+i.drift))}this.turn.setFromEuler(this.euler.set(Math.sin(e+i.phase)*.12,i.phase+e*.25,Math.cos(e*.9+i.phase)*.12));const s=Math.max(0,Math.min(1,(i.at.distanceTo(t)-i.size-1.2)/1.8));this.scale.setScalar(i.popped?1e-4:Math.max(1e-4,i.size*s)),this.mesh.setMatrixAt(r,this.matrix.compose(i.at,this.turn,this.scale)),i.popped?(this.stringAt.setXYZ(r*2,0,-5,0),this.stringAt.setXYZ(r*2+1,0,-5,0)):(this.stringAt.setXYZ(r*2,i.at.x,i.at.y-i.size*1.28,i.at.z),this.stringAt.setXYZ(r*2+1,i.anchor.x,i.anchor.y,i.anchor.z))}),this.mesh.instanceMatrix.needsUpdate=!0,this.stringAt.needsUpdate=!0}}const Ov=44;class NR{constructor(e,t,i,r){this.solids=i,this.particles=r,this.flights=[],this.to=new F;const s=[[0,.1],[.04,.17],[.08,.09],[.4,.13],[.24,.02],[.13,-.07],[0,-.02],[-.13,-.07],[-.24,.02],[-.4,.13],[-.08,.09],[-.04,.17]],o=new r_(s.map(([l,u])=>new Ce(l,u))),a=new q0(o,{depth:.03,bevelEnabled:!1}).rotateX(-Math.PI/2),c=new wt({color:9411504,map:Hn(e,"metal"),emissive:4026286,emissiveIntensity:.8,roughness:.25,metalness:.9,side:an});for(let l=0;l<6;l+=1){const u=new ot(a,c);u.visible=!1,u.castShadow=!0,t.add(u),this.flights.push({mesh:u,velocity:new F,life:0,seek:null})}}clear(){for(const e of this.flights)e.life=0,e.mesh.visible=!1}throw(e,t,i){const r=this.flights.find(s=>s.life<=0)??this.flights[0];r.mesh.position.copy(e),r.velocity.copy(t).sub(e).normalize().multiplyScalar(Ov),r.life=1.3,r.seek=i,r.mesh.visible=!0}update(e,t){for(const i of this.flights){if(i.life<=0)continue;i.life-=e;const r=i.mesh.position;i.seek&&(this.to.copy(i.seek).sub(r),this.to.dot(i.velocity)>0?i.velocity.lerp(this.to.normalize().multiplyScalar(Ov),Math.min(1,e*12)):i.seek=null);const s=4;for(let o=0;o<s&&i.life>0;o+=1){const a=r.x,c=r.y,l=r.z;r.addScaledVector(i.velocity,e/s),t(r)?i.life=0:this.solids.clear(a,c,l,r.x,r.y,r.z)<1&&(i.life=0,this.particles.burst(a,c,l,7,4,.25,.14,1.6,1.4,1))}i.mesh.rotation.set(.15,i.mesh.rotation.y+e*34,0),this.particles.emit({x:r.x,y:r.y,z:r.z,vx:0,vy:0,vz:0,life:.22,size:.22,r:.35,g:.6,b:1.1}),i.mesh.visible=i.life>0}}}const bp=12077098,Io=15326397,Ca=11831868,Ef=5515594;function T_(n,e,t,i){const r=[];for(let o=0;o<12;o+=1){const a=new us(n,e,2,2,!0,o/12*Math.PI*2,Math.PI*2/12);r.push({geometry:a,color:o%2===0?t:i,at:[0,-e/2,0]})}return r}function DR(n,e,t,i){return $t(T_(n,e,t,i))}function zv(n,e,t,i){const r=n.index?n.toNonIndexed():n,s=r.attributes.position,o=new Float32Array(s.count*3),a=new tt(t),c=new tt(i);for(let l=0;l<s.count;l+=3){const u=s.getX(l)+s.getX(l+1)+s.getX(l+2),g=s.getY(l)+s.getY(l+1)+s.getY(l+2),d=Math.floor((Math.atan2(g,u)+Math.PI)/(Math.PI*2)*e+.001)%2===0?a:c;for(let m=0;m<3;m+=1)o[(l+m)*3]=d.r,o[(l+m)*3+1]=d.g,o[(l+m)*3+2]=d.b}return r.setAttribute("color",new en(o,3)),r}const kv=23,UR=4.2,FR=5.4;class OR{constructor(e,t,i,r){this.city=i,this.particles=r,this.boilers=[],this.humbugs=[],this.at=new F,this.mind="away",this.group=new hi,this.pipes=[],this.timer=0,this.angle=0,this.volley=0,this.hard=!1,this.tip=0,this.spot=new F,this.ghost=new F;const s=Hn(e,"cloth");s.repeat.set(9,9);const o=Hn(e,"metal"),a=new wt({map:s,bumpMap:s,bumpScale:2,vertexColors:!0,roughness:.62,metalness:.05,envMapIntensity:3.2,emissive:2757664,emissiveIntensity:.5}),c=new wt({map:o,bumpMap:o,bumpScale:1.4,vertexColors:!0,roughness:.34,metalness:.75,envMapIntensity:4}),l=new Kt(1,48,28).rotateX(Math.PI/2).scale(4.6,4.3,11),u=new ot(zv(l,16,Ef,Io),a);u.position.y=7.6;const g=new ni(1,1,1),f=new Dn(1,1,1,14),d=[{geometry:g,color:6961954,at:[0,2.3,0],scale:[2.6,1.5,11]},{geometry:g,color:Ca,at:[0,3.1,0],scale:[2.9,.18,11.4]},{geometry:g,color:Ca,at:[0,1.5,0],scale:[2.9,.18,11.4]},{geometry:g,color:Ef,at:[0,7.8,-11],scale:[.2,5.4,3]},{geometry:g,color:Ef,at:[0,7.6,-11],scale:[6.4,.2,2.6]}];for(const w of[-4.6,4.6])for(const y of[-1.2,1.2])d.push({geometry:f,color:3883080,at:[y,3.6,w],scale:[.07,1.6,.07]});for(const w of[-3.8,0,3.8])d.push({geometry:f,color:3883080,at:[0,.95,w],scale:[.16,1.4,.16]});const m=new ot($t(d),c);for(const w of[u,m])w.castShadow=!0,w.receiveShadow=!0;this.group.add(u,m);const x=$t([{geometry:f,color:Ca,at:[0,.5,0],scale:[.2,1,.2]},{geometry:f,color:14727272,at:[0,1,0],scale:[.25,.1,.25]}]);for(let w=0;w<18;w+=1){const y=new ot(x,c),S=w%9;y.position.set(w<9?1.7:-1.7,1.7,-4.2+S*1.05),y.scale.y=1.5+Math.abs(S-4)*.42,this.pipes.push(y),this.group.add(y)}this.bulbs=new wt({color:3350540,emissive:16763e3,emissiveIntensity:3});const v=[],h=new Kt(1,8,6);for(let w=0;w<30;w+=1){const y=w/30*Math.PI*2;v.push({geometry:h,color:16777215,at:[Math.cos(y)*4.66,7.5,Math.sin(y)*11.05],scale:[.16,.16,.16]})}this.group.add(new ot($t(v),this.bulbs));const p=Gs(e);for(const w of[-3.8,0,3.8]){const y=new wt({color:5913112,map:o,emissive:16742952,emissiveIntensity:.4,roughness:.35,metalness:.5}),S=new ot(new Kt(1.05,20,14),y);S.position.set(0,-.6,w),S.castShadow=!0;const C=new rs({map:p,color:16747066,transparent:!0,opacity:0,blending:gn,depthWrite:!1}),b=new Fs(C);b.scale.setScalar(7);const P=new ot($t([{geometry:f,color:4870233,at:[0,.35,0],scale:[1.18,.7,1.18]},{geometry:f,color:4870233,at:[0,-.5,0],scale:[1.18,.5,1.18]},{geometry:f,color:Ca,at:[0,-.05,0],scale:[1.26,.12,1.26]}]),c);S.add(b,P),this.group.add(S),this.boilers.push({at:new F,local:S.position.clone(),health:0,skin:y,halo:C,shutter:P,jar:0})}t.add(this.group);const _=zv(new Kt(.62,22,14),10,1841694,Io),M=new wt({vertexColors:!0,bumpMap:o,bumpScale:.6,roughness:.25,emissive:16732208,emissiveIntensity:.25,envMapIntensity:4}),E=new rs({map:p,color:16734772,transparent:!0,opacity:.55,blending:gn,depthWrite:!1});for(let w=0;w<12;w+=1){const y=new ot(_,M),S=new Fs(E);S.scale.setScalar(3),y.add(S),y.castShadow=!0,y.visible=!1,t.add(y),this.humbugs.push({at:y.position,velocity:new F,life:0,mesh:y})}this.reset()}reset(){this.mind="away",this.group.visible=!1,this.group.rotation.set(0,0,0),this.tip=0;for(const e of this.humbugs)e.life=0,e.mesh.visible=!1;for(const e of this.boilers)e.health=1,e.jar=0}begin(e){this.reset(),this.hard=e;for(const t of this.boilers)t.health=e?3:2;this.mind="arrive",this.timer=0,this.angle=Math.PI*.5,this.group.visible=!0}get flying(){return this.mind==="arrive"||this.mind==="play"||this.mind==="vent"}get open(){return this.mind==="vent"}get left(){return this.boilers.filter(e=>e.health>0).length}boilerWithin(e,t){if(!this.flying)return null;let i=null,r=t;for(const s of this.boilers){const o=s.at.distanceTo(e);s.health>0&&o<r&&(r=o,i=s)}return i}hit(e,t,i){return!this.open||e.health<=0?(this.particles.burst(e.at.x,e.at.y,e.at.z,8,5,.25,.14,1.4,1.5,1.6),!1):(e.health=Math.max(0,e.health-t),e.jar=1,this.particles.burst(e.at.x,e.at.y,e.at.z,26,9,.6,.26,3,1.5,.5,-6),e.health>0||(this.particles.burst(e.at.x,e.at.y,e.at.z,70,13,1.1,.4,2.8,1.1,.3,-5),i.broke(this.left,e.at),this.left===0&&(this.mind="falling",this.timer=0,i.fell())),!0)}humbugAt(e,t){for(const i of this.humbugs)if(i.life>0&&i.at.distanceTo(e)<t+.62)return i;return null}burst(e,t,i){e.life<=0||(e.life=0,e.mesh.visible=!1,this.particles.burst(e.at.x,e.at.y,e.at.z,24,7,.5,.24,2.4,1,.4),this.particles.burst(e.at.x,e.at.y,e.at.z,22,4,1.2,1.2,.24,.56,.14,.4),i.burst(e.at,t))}drop(e){const t=this.humbugs.find(r=>r.life<=0);if(!t)return;const i=this.boilers[this.volley%3];t.at.copy(i.at),t.at.y-=1.4,t.velocity.set((Math.random()-.5)*7,-2.5,(Math.random()-.5)*7),t.life=10,t.mesh.visible=!0,e.dropped(t.at)}update(e,t,i,r){const s=this.city.signal;if(this.mind!=="away"&&this.mind!=="gone"){this.timer+=e;const o=3-this.left;this.mind!=="falling"&&(this.angle+=e*(.17+o*.05));const a=s.y+7.5+Math.sin(t*.6)*1.2,c=this.mind==="arrive"?Math.pow(Math.max(0,1-this.timer/5),2):0;if(this.mind==="falling"){this.tip=Math.min(1.1,this.tip+e*.4),this.group.position.y-=e*(3+this.timer*9),this.group.position.x+=Math.cos(this.angle)*e*5,this.group.position.z+=Math.sin(this.angle)*e*5,this.group.rotation.x=this.tip*.6,this.group.rotation.z=this.tip*.35;const u=this.group.position;Math.random()<e*34&&this.particles.burst(u.x+(Math.random()-.5)*7,u.y+5+(Math.random()-.5)*7,u.z+(Math.random()-.5)*16,14,7,.9,.7,2.2,.8,.2,2),u.y<4&&(this.mind="gone",this.group.visible=!1)}else{this.group.position.set(s.x+Math.cos(this.angle)*(kv+c*90),a+c*60,s.z+Math.sin(this.angle)*(kv+c*90));const u=Math.atan2(-Math.sin(this.angle),Math.cos(this.angle));this.group.rotation.y+=er(this.group.rotation.y,u)*Math.min(1,e*3),this.group.rotation.z=Math.sin(t*.8)*.04}if(this.mind==="arrive"&&this.timer>5)this.mind="play",this.timer=0,this.volley=0,r.arrived();else if(this.mind==="play"){const u=2+o+(this.hard?1:0);this.volley<u&&this.timer>.7+this.volley*.65&&(this.volley+=1,this.drop(r)),this.timer>UR&&(this.mind="vent",this.timer=0,r.vents(!0))}else this.mind==="vent"&&this.timer>FR&&(this.mind="play",this.timer=0,this.volley=0,r.vents(!1));this.group.updateMatrixWorld(!0),this.at.set(0,0,0);const l=this.open;for(const u of this.boilers){u.at.copy(u.local).applyMatrix4(this.group.matrixWorld),this.at.addScaledVector(u.at,1/3),u.jar=Math.max(0,u.jar-e*3);const g=u.health>0,f=l&&g?.02:g?1:.02;u.shutter.scale.x+=(Math.max(.02,f)-u.shutter.scale.x)*Math.min(1,e*7),u.shutter.scale.z=u.shutter.scale.x,u.shutter.scale.y=u.shutter.scale.x,u.shutter.visible=u.shutter.scale.x>.1;const d=g?l?2.6+Math.sin(t*9)*.9:.25:0;u.skin.emissiveIntensity=d+u.jar*5,u.halo.opacity=g&&l?.75+Math.sin(t*9)*.15:u.jar*.6,l&&g&&Math.random()<e*16&&this.particles.emit({x:u.at.x,y:u.at.y-.8,z:u.at.z,vx:(Math.random()-.5)*4,vy:-3,vz:(Math.random()-.5)*4,life:.9,size:.9,r:.4,g:.36,b:.3,lift:7}),!g&&Math.random()<e*9&&this.particles.emit({x:u.at.x,y:u.at.y,z:u.at.z,vx:0,vy:2,vz:0,life:1.4,size:1.1,r:.5,g:.18,b:.06,lift:1})}this.pipes.forEach((u,g)=>{const f=g%9,d=this.mind==="play"?Math.max(0,Math.sin(t*14+f*2.3))*.5:0;u.scale.y=1.5+Math.abs(f-4)*.42+d,d>.48&&Math.random()<e*7&&(this.ghost.copy(u.position).applyMatrix4(this.group.matrixWorld),this.particles.emit({x:this.ghost.x,y:this.ghost.y+2.4,z:this.ghost.z,vx:0,vy:3,vz:0,life:.8,size:.7,r:.3,g:.3,b:.33}))}),this.bulbs.emissiveIntensity=this.mind==="falling"?1+Math.random()*2:2.6+Math.sin(t*7)*.9}for(const o of this.humbugs){if(o.life<=0)continue;o.life-=e,this.flying||(o.life=Math.min(o.life,.4)),this.spot.copy(i.position),this.spot.y+=1.1;const a=this.spot.distanceTo(o.at),c=this.hard?8:6.6;this.spot.sub(o.at).multiplyScalar(c/Math.max(.5,a)),o.velocity.lerp(this.spot,Math.min(1,e*1.7));const{x:l,y:u,z:g}=o.at;o.at.addScaledVector(o.velocity,e),o.mesh.rotation.x+=e*2.4,o.mesh.rotation.y+=e*1.7,Math.random()<e*14&&this.particles.emit({x:l,y:u,z:g,vx:0,vy:.3,vz:0,life:.5,size:.3,r:1.4,g:.5,b:.2}),a<1.45?this.burst(o,!0,r):(o.life<=0||this.city.solids.clear(l,u,g,o.at.x,o.at.y,o.at.z)<1)&&(o.life=Math.max(o.life,.01),this.burst(o,!1,r))}}}const zR=(n,e,t)=>{n.push({geometry:e,color:t})};function kR(n,e,t){const i=Hn(n,"metal"),r=[],s=new ni(1,1,1),o=new Dn(1,1.25,1,8),a=new Dn(.6,1,1,10),c=t.breakers.map(({roof:u,district:g})=>{const f=t.generators[g],d=new F(u.x+1.5,u.y,u.z-u.hd+.35),m=new F(f.x-3.1+(u.x>f.x?6.2:0),f.y,f.z);let x=6,v=new zu;for(;x<24;x+=2){const _=new F(d.x,d.y+x,d.z),M=new F(m.x,m.y+x*.7+1.5,m.z),E=_.clone().lerp(M,.5);E.y-=2+_.distanceTo(M)*.035,v=new zu(_,E,M);let w=!0;const y=v.getPoints(12);for(let S=1;S<12&&w;S+=1)w=t.solids.clear(y[S].x,y[S].y,y[S].z,y[S+1].x,y[S+1].y,y[S+1].z,.3)>=1;if(w)break}for(const[_,M]of[[d,v.v0],[m,v.v2]]){const E=M.y-_.y;r.push({geometry:o,color:6120557,at:[_.x,_.y+E/2,_.z],scale:[.09,E,.09]},{geometry:s,color:4935768,at:[_.x,M.y-.35,_.z],scale:[.9,.09,.09]},{geometry:a,color:9067066,at:[_.x,M.y-.12,_.z],scale:[.13,.26,.13]},{geometry:s,color:3883080,at:[_.x,_.y+.12,_.z],scale:[.5,.24,.5]})}zR(r,new Bu(v,26,.045,5),2303532);const h={uTime:{value:0},uOn:{value:0},uColor:{value:new tt(.45,.85,1.5)}},p=new ot(new Bu(v,30,.055,5),new Zt({uniforms:h,transparent:!0,depthWrite:!1,blending:gn,vertexShader:"varying float vAlong; varying float vFar; void main() { vAlong = uv.x; vec4 m = modelViewMatrix * vec4(position, 1.0); vFar = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`uniform float uTime; uniform float uOn; uniform vec3 uColor; varying float vAlong; varying float vFar;
        void main() {
          float run = fract(vAlong * 3.0 - uTime * 0.85);
          float light = (0.1 + pow(run, 9.0) * 1.7) * step(vAlong, uOn) * exp(-vFar * 0.005);
          gl_FragColor = vec4(uColor * light, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));return p.renderOrder=4,p.visible=!1,e.add(p),{glow:p,uniforms:h,district:g}}),l=new ot($t(r),Ms(new wt({map:i,bumpMap:i,bumpScale:.8,vertexColors:!0,roughness:.6,metalness:.35}),t.uniforms));return l.castShadow=!0,e.add(l),{update(u,g,f,d){c.forEach((m,x)=>{const v=f[x].thrown,h=m.uniforms;h.uOn.value=v?Math.min(1.01,h.uOn.value+u*.7):0,h.uTime.value=g,d[m.district]?h.uColor.value.setRGB(1.3,.8,.36):h.uColor.value.setRGB(.45,.85,1.5),m.glow.visible=v})}}}const Bv=.98;function j0(){return{lean:0,bank:0,drop:0,head:0,armL:.05,armR:.05,spreadL:.14,spreadR:.14,elbowL:.2,elbowR:.2,legL:0,legR:0,kneeL:.04,kneeR:.04}}function b_(n,e,t){const i=Math.sin(e)*.95*t;n.legL=i,n.legR=-i,n.kneeL=.1+Math.max(0,Math.sin(e+2.2))*1.5*t,n.kneeR=.1+Math.max(0,Math.sin(e+2.2+Math.PI))*1.5*t,n.armL=-i*.85,n.armR=i*.85,n.elbowL=.25+t*1.05,n.elbowR=.25+t*1.05,n.lean=.24*t,n.drop=Math.abs(Math.cos(e))*.06*t}class A_{constructor(e,t){this.group=new hi,this.body=new hi,this.handR=new hi,this.now=j0(),this.arms=[],this.fores=[],this.legs=[],this.shins=[],this.group.add(this.body),this.body.position.y=Bv;const i=(r,s,o,a,c)=>{const l=new ot($t(r),t);return l.position.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l};i(e.torso,this.body,0,0,0),this.head=i(e.head,this.body,0,.66,.02);for(const r of[1,-1]){const s=i(e.upperArm,this.body,r*.29,.5,0),o=i(e.foreArm,s,0,-.3,0),a=i(e.thigh,this.body,r*.12,-.02,0),c=i(e.shin,a,0,-.46,0);this.arms.push(s),this.fores.push(o),this.legs.push(a),this.shins.push(c)}this.handR.position.set(0,-.32,.02),this.fores[1].add(this.handR)}take(e,t,i=14){const r=1-Math.exp(-t*i),s=this.now;s.lean+=(e.lean-s.lean)*r,s.bank+=(e.bank-s.bank)*r,s.drop+=(e.drop-s.drop)*r,s.head+=(e.head-s.head)*r,s.armL+=(e.armL-s.armL)*r,s.armR+=(e.armR-s.armR)*r,s.spreadL+=(e.spreadL-s.spreadL)*r,s.spreadR+=(e.spreadR-s.spreadR)*r,s.elbowL+=(e.elbowL-s.elbowL)*r,s.elbowR+=(e.elbowR-s.elbowR)*r,s.legL+=(e.legL-s.legL)*r,s.legR+=(e.legR-s.legR)*r,s.kneeL+=(e.kneeL-s.kneeL)*r,s.kneeR+=(e.kneeR-s.kneeR)*r,this.body.position.y=Bv-s.drop,this.body.rotation.set(s.lean,0,s.bank),this.head.rotation.x=s.head,this.arms[0].rotation.set(-s.armL,0,s.spreadL),this.arms[1].rotation.set(-s.armR,0,-s.spreadR),this.fores[0].rotation.x=-s.elbowL,this.fores[1].rotation.x=-s.elbowR,this.legs[0].rotation.x=-s.legL,this.legs[1].rotation.x=-s.legR,this.shins[0].rotation.x=s.kneeL,this.shins[1].rotation.x=s.kneeR}}const BR=17,HR=Math.cos(.62),GR=2.1,VR=5.4,Cc=12.5,WR=3.3,tr=new ni(1,1,1),Cn=new Kt(1,12,9),Qi=new ch(1,1,3,10),iu=new Dn(1,1,1,9);function XR(){return{torso:[{geometry:Qi,color:14274488,at:[0,.32,0],scale:[.31,.2,.24]},{geometry:Cn,color:13214812,at:[0,.22,.05],scale:[.31,.3,.26]},{geometry:tr,color:8010276,at:[0,-.04,0],scale:[.5,.2,.36]},{geometry:iu,color:1776158,at:[0,.07,.02],scale:[.31,.06,.26]},{geometry:tr,color:10235690,at:[0,.53,.2],scale:[.16,.07,.05]}],head:[{geometry:Cn,color:12157795,at:[0,.07,0],scale:[.135,.15,.14]},{geometry:tr,color:1776158,at:[0,.025,.135],scale:[.17,.035,.03]},{geometry:Cn,color:12157795,at:[0,.065,.14],scale:[.03,.035,.03]},{geometry:iu,color:1776158,at:[0,.15,0],scale:[.21,.02,.21]},{geometry:Cn,color:1776158,at:[0,.17,0],scale:[.145,.13,.145]},{geometry:iu,color:12157795,at:[0,-.06,0],scale:[.08,.1,.08]}],upperArm:[{geometry:Qi,color:14274488,at:[0,-.14,0],scale:[.105,.12,.105]}],foreArm:[{geometry:Qi,color:12157795,at:[0,-.12,0],scale:[.085,.1,.085]},{geometry:Cn,color:12157795,at:[0,-.3,0],scale:[.075,.08,.075]}],thigh:[{geometry:Qi,color:8010276,at:[0,-.2,0],scale:[.13,.17,.13]}],shin:[{geometry:Qi,color:8010276,at:[0,-.2,0],scale:[.1,.16,.1]},{geometry:Cn,color:1776158,at:[0,-.44,.05],scale:[.09,.06,.16]}]}}function qR(n){if(n==="doorman")return XR();const e=n==="bruiser"?1.22:1,t=n==="bruiser"?5910388:3042117,i=n==="bruiser"?4165454:12152874,r=n==="bruiser"?5227082:11680314,s=2829108;return{torso:[{geometry:Qi,color:t,at:[0,.33,0],scale:[.225*e,.21,.16*e]},{geometry:tr,color:i,at:[0,.33,.15*e],scale:[.13,.42,.03]},{geometry:tr,color:t,at:[0,-.02,0],scale:[.4*e,.22,.29*e]},{geometry:Cn,color:t,at:[0,.52,0],scale:[.27*e,.09,.14*e]}],head:[{geometry:Cn,color:15131354,at:[0,.07,0],scale:[.115,.145,.125]},{geometry:Cn,color:13709370,at:[0,.06,.13],scale:[.032,.032,.032]},{geometry:tr,color:9376800,at:[0,.005,.108],scale:[.09,.02,.02]},{geometry:Cn,color:1052688,at:[.045,.1,.1],scale:[.026,.03,.02]},{geometry:Cn,color:1052688,at:[-.045,.1,.1],scale:[.026,.03,.02]},{geometry:Cn,color:r,at:[.1,.14,-.03],scale:[.075,.08,.09]},{geometry:Cn,color:r,at:[-.1,.14,-.03],scale:[.075,.08,.09]},{geometry:iu,color:15131354,at:[0,-.06,0],scale:[.055,.1,.055]}],upperArm:[{geometry:Qi,color:t,at:[0,-.14,0],scale:[.078*e,.12,.078*e]}],foreArm:[{geometry:Qi,color:t,at:[0,-.12,0],scale:[.066*e,.1,.066*e]},{geometry:Cn,color:15131354,at:[0,-.3,0],scale:[.06,.07,.06]}],thigh:[{geometry:Qi,color:s,at:[0,-.2,0],scale:[.1,.17,.1]}],shin:[{geometry:Qi,color:s,at:[0,-.2,0],scale:[.08,.16,.08]},{geometry:Cn,color:1511951,at:[0,-.44,.05],scale:[.08,.06,.15]}]}}class YR{constructor(e,t,i,r){this.city=i,this.particles=r,this.list=[],this.shots=[],this.scratch=new F;const s=Hn(e,"cloth"),o=new wt({map:s,bumpMap:s,bumpScale:1.2,vertexColors:!0,roughness:.8}),a=new wt({color:2763825,map:Hn(e,"metal"),roughness:.45,metalness:.7}),c=new us(2.6,9,20,1,!0).translate(0,-4.5,0).rotateX(-Math.PI/2),l=$t([{geometry:tr,color:8358033,at:[0,0,0],scale:[1.05,1.75,.07]},{geometry:tr,color:5857642,at:[0,.42,.045],scale:[.8,.6,.03]},{geometry:tr,color:5857642,at:[0,-.4,.045],scale:[.8,.6,.03]},{geometry:Cn,color:13214812,at:[.4,0,.08],scale:[.06,.06,.06]},{geometry:tr,color:12077098,at:[0,.8,.045],scale:[.9,.09,.03]}]),u=new wt({map:Hn(e,"metal"),bumpMap:Hn(e,"metal"),bumpScale:1.5,vertexColors:!0,roughness:.42,metalness:.65,envMapIntensity:2.5}),g=DR(1.5,.6,bp,Io),f=new wt({map:s,vertexColors:!0,roughness:.75,side:an,envMapIntensity:2});this.light=new tE(16769709,0,26,.42,.6,1.2),t.add(this.light,this.light.target);const d=(h,p,_,M=!1)=>{const E=new A_(qR(h),o);h==="bruiser"&&E.group.scale.setScalar(1.1);let w=null;h==="doorman"&&(E.group.scale.setScalar(1.16),w=new ot(l,u),w.castShadow=!0,w.receiveShadow=!0,E.group.add(w));let y=null;M&&(y=new ot(g,f),y.position.y=3.1,y.castShadow=!0,E.group.add(y));const S=new ot(new Dn(.05,.035,.26,8).rotateX(Math.PI/2),a);if(S.position.set(0,-.02,.1),E.handR.add(S),h==="gunman"){const k=new ot(new ni(.05,.1,.42),a);k.position.set(0,-.08,.12),E.handR.add(k)}const C=new ot(new Kt(.07,8,6),new wt({color:1118481,emissive:16769709,emissiveIntensity:4})),b=Gu(16768926,.24,1.8),P=new ot(c,b.material);P.renderOrder=3,E.group.add(C,P),t.add(E.group),this.list.push({kind:h,roof:p,figure:E,corner:_,way:_%2===0?1:-1,mind:"patrol",facing:0,notice:0,timer:0,lost:0,health:1,phase:Math.random()*6,cone:P,beam:b,lens:C,shotIn:1,late:M,parasol:y,door:w,body:{position:new F,velocity:new F,radius:.42,height:1.85,grounded:!0}})};i.generators.forEach((h,p)=>{[["bruiser","bruiser"],["bruiser","gunman","bruiser"],["gunman","doorman","gunman","bruiser"]][p].forEach((M,E)=>d(M,h,E))});const m=[[-2,1,"bruiser"],[0,2,"bruiser"],[0,3,"gunman"],[2,3,"bruiser"],[0,4,"doorman"],[0,4,"gunman"],[-2,5,"bruiser"],[-2,6,"gunman"],[1,6,"gunman"],[2,7,"doorman"],[2,7,"gunman"],[-1,8,"bruiser"],[-1,8,"doorman"],[0,9,"gunman"],[1,9,"bruiser"]];for(const[h,p,_]of m){const M=i.roofs.find(E=>E.use==="plain"&&Math.round(E.x/34)===h&&E.district===(p<3?0:p<6?1:p<9?2:3)&&Math.abs(E.z+p*34+Math.floor(p/3)*12)<1);M&&d(_,M,this.list.some(E=>E.roof===M)?2:0)}["bruiser","bruiser","bruiser","doorman","doorman","gunman","gunman"].forEach((h,p)=>d(h,i.generators[0],p,!0));for(let h=0;h<16;h+=1){const p=new ot(new Kt(.11,8,6).scale(1,1,5),new wt({color:0,emissive:16751178,emissiveIntensity:5}));p.visible=!1,t.add(p),this.shots.push({mesh:p,velocity:new F,life:0})}const v=new rs({map:Gs(e),color:16768926,transparent:!0,opacity:.75,blending:gn,depthWrite:!1});for(const h of this.list){const p=new Fs(v);p.scale.setScalar(.9),h.lens.add(p)}this.reset()}reset(){for(const e of this.list){const[t,i]=this.corner(e,e.corner%4);e.body.position.set(t,e.roof.y,i),e.body.velocity.set(0,0,0),e.body.grounded=!0,e.mind=e.late?"away":"patrol",e.way=e.corner%4,e.notice=0,e.timer=0,e.lost=0,e.shotIn=1,e.health=e.kind==="gunman"?1:2,e.facing=0,e.figure.group.visible=!e.late,e.parasol&&(e.parasol.visible=!1)}for(const e of this.shots)e.life=0,e.mesh.visible=!1}corner(e,t){const i=t===0||t===3?-1:1,r=t<2?1:-1;return[e.roof.x+i*(e.roof.hw-1.9),e.roof.z+r*(e.roof.hd-1.9)]}awake(e){return e.mind!=="out"&&e.mind!=="laugh"&&e.mind!=="away"}hunting(e){return e.mind==="hunt"||e.mind==="windup"||e.mind==="charge"||e.mind==="recover"}within(e,t){let i=null,r=t;for(const s of this.list){if(!this.awake(s)||Math.abs(s.body.position.y-e.y)>2)continue;const o=Math.hypot(s.body.position.x-e.x,s.body.position.z-e.z);o<r&&(r=o,i=s)}return i}guarded(e,t,i){if(e.kind!=="doorman"||e.mind==="dazed"||e.mind==="recover"||e.mind==="drop")return!1;const r=t-e.body.position.x,s=i-e.body.position.z;return(Math.sin(e.facing)*r+Math.cos(e.facing)*s)/(Math.hypot(r,s)||1)>.25}hit(e,t,i,r,s){if(!this.awake(e))return!1;const o=e.body.position;if(t<2&&this.guarded(e,i,r))return this.particles.burst(o.x+Math.sin(e.facing)*.8,o.y+1.2,o.z+Math.cos(e.facing)*.8,14,7,.3,.13,2.4,2,1.2,-9),s.sound("clang",o),s.blocked(e),(e.mind==="patrol"||e.mind==="wreck")&&(e.mind="hunt",e.lost=0,e.notice=1),!1;const a=!this.hunting(e)&&e.mind!=="drop"&&e.mind!=="wreck";e.health-=a||e.mind==="drop"?9:t,e.parasol&&(e.parasol.visible=!1);const c=Math.hypot(o.x-i,o.z-r)||1;return e.body.velocity.set((o.x-i)/c*5,2.5,(o.z-r)/c*5),this.particles.burst(o.x,o.y+1.3,o.z,12,5,.35,.22,1.8,1.5,.9),e.health<=0?(e.mind="out",e.timer=0,s.sound("ko",o),s.downed(e,a)):(e.mind="recover",e.timer=.8,s.sound("thud",o)),!0}gas(e,t,i){for(const r of this.list)!this.awake(r)||r.body.position.distanceTo(e)>t||(r.mind="laugh",r.timer=0,i.sound("laugh",r.body.position),i.downed(r,!0))}alarm(e,t){let i=!1;for(const r of this.list)r.roof===e&&r.mind==="patrol"&&(r.mind="hunt",r.lost=0,r.notice=1,i=!0);i&&t.sound("spotted",new F(e.x,e.y,e.z))}daze(e,t){let i=0;for(const r of this.list)!this.awake(r)||r.body.position.distanceTo(e)>t||(r.mind="dazed",r.timer=r.kind==="doorman"?3.2:4,r.notice=0,r.lost=0,r.parasol&&(r.parasol.visible=!1),this.particles.burst(r.body.position.x,r.body.position.y+1.4,r.body.position.z,12,4,.5,.15,.5,1.1,2.4),i+=1);for(const r of this.shots)r.life>0&&r.mesh.position.distanceTo(e)<t&&(r.life=0,r.mesh.visible=!1);return i}rouse(e,t){for(const i of this.list)i.mind!=="patrol"||i.body.position.distanceTo(e)>t||(i.mind="hunt",i.lost=0,i.notice=1,i.shotIn=.9+Math.random())}send(e,t,i){t.forEach((r,s)=>{const o=this.list.find(c=>c.late&&c.kind===r&&(c.mind==="away"||c.mind==="out"||c.mind==="laugh"));if(!o)return;o.roof=e;const a=s/t.length*Math.PI*2+.6;o.body.position.set(e.x+Math.cos(a)*(e.hw-2.4),e.y+13+s*3.4,e.z+Math.sin(a)*(e.hd-2.4)),o.body.velocity.set(0,0,0),o.body.grounded=!1,o.mind="drop",o.notice=0,o.lost=0,o.timer=0,o.shotIn=1.4,o.health=r==="gunman"?1:2,o.facing=Math.atan2(e.x-o.body.position.x,e.z-o.body.position.z),o.parasol&&(o.parasol.visible=!0),i.sound("chute",o.body.position)})}get lateLeft(){return this.list.filter(e=>e.late&&this.awake(e)).length}scatter(){for(const e of this.list)e.late&&this.awake(e)&&(e.mind="dazed",e.timer=5,e.notice=0)}walk(e,t,i,r,s){const o=e.body.position,a=t-o.x,c=i-o.z,l=Math.hypot(a,c),u=Math.min(1,s*8),g=l>.05?r:0;return e.body.velocity.x+=(a/(l||1)*g-e.body.velocity.x)*u,e.body.velocity.z+=(c/(l||1)*g-e.body.velocity.z)*u,l}update(e,t,i,r,s,o){let a=null,c=60;for(const l of this.list){if(l.mind==="away"){l.figure.group.visible=!1;continue}const u=l.body.position,g=u.distanceTo(i.position);if(l.figure.group.visible=g<110,g>110)continue;const f=i.position.x-u.x,d=i.position.z-u.z,m=Math.hypot(f,d)||.001,x=i.position.y-u.y,v=Math.atan2(f,d),h=j0();let p=l.facing,_=5,M=!1;if(this.awake(l)&&l.mind!=="dazed"&&l.mind!=="drop"){const C=(Math.sin(l.facing)*f+Math.cos(l.facing)*d)/m>HR,b=this.hunting(l);g<(b?30:BR)&&Math.abs(x)<(b?12:5)&&(b||C||m<3&&i.grounded&&Math.hypot(i.velocity.x,i.velocity.z)>4)&&(M=this.city.solids.clear(u.x,u.y+1.6,u.z,i.position.x,i.position.y+1.2,i.position.z)>.98)}if(l.mind==="patrol"){const[C,b]=this.corner(l,l.way),P=l.timer>0;if(l.timer=Math.max(0,l.timer-e),!P&&this.walk(l,C,b,GR,e)<.5&&(l.way=(l.way+1)%4,l.timer=1.6),P?(this.walk(l,u.x,u.z,0,e),p=l.facing+Math.sin(t*1.7+l.phase)*.9*e*3,_=6):p=Math.atan2(C-u.x,b-u.z),l.notice=gt(l.notice+(M?e*(g<7?3.4:1.7)*r:-e*.5),0,1),l.notice>.35&&(p=v),l.notice>=1){o.sound("spotted",u);for(const k of this.list)k.roof===l.roof&&k.mind==="patrol"&&(k.mind="hunt",k.lost=0,k.shotIn=.7+Math.random()*.8);l.mind="hunt",l.lost=0,l.shotIn=.8}}else if(l.mind==="hunt"){p=v,_=9,l.lost=M?0:l.lost+e,l.late&&(l.lost>1.5||g>13)?(l.mind="wreck",l.timer=.6):l.lost>6&&(l.mind="patrol",l.notice=0,l.timer=0);const C=gt(i.position.x,l.roof.x-l.roof.hw+.8,l.roof.x+l.roof.hw-.8),b=gt(i.position.z,l.roof.z-l.roof.hd+.8,l.roof.z+l.roof.hd-.8),P=Math.abs(x)<2.2&&Math.abs(C-i.position.x)+Math.abs(b-i.position.z)<1.5;l.kind==="bruiser"?(this.walk(l,C,b,m>1.3?VR*r:0,e),m<1.75&&Math.abs(x)<1.6&&(l.mind="windup",l.timer=.46/r),!P&&M&&g<22&&(l.shotIn-=e*.45,l.shotIn<=0&&(l.shotIn=1.8,this.fire(l,i,17,o)))):l.kind==="doorman"?(this.walk(l,C,b,m>3?3.5*r:0,e),_=4.5,P&&m<7.5&&M&&(l.mind="windup",l.timer=.75/r)):(P&&m<7?this.walk(l,u.x-f,u.z-d,3.4,e):this.walk(l,u.x,u.z,0,e),M&&(l.shotIn-=e*r),l.shotIn<=0&&(l.shotIn=1.7,this.fire(l,i,25,o)))}else if(l.mind==="windup")p=v,this.walk(l,u.x,u.z,0,e),l.timer-=e,l.timer<=0&&l.kind==="doorman"?(o.sound("swing",u),l.mind="charge",l.timer=.62,l.facing=v,l.body.velocity.set(f/m*Cc*r,0,d/m*Cc*r)):l.timer<=0&&(o.sound("swing",u),m<2.1&&Math.abs(x)<1.7&&o.hurt(.17*s,u.x,u.z,"goon"),l.mind="recover",l.timer=.75/r);else if(l.mind==="charge")l.timer-=e,l.body.velocity.x=Math.sin(l.facing)*Cc*r,l.body.velocity.z=Math.cos(l.facing)*Cc*r,m<1.45&&Math.abs(x)<1.7&&o.hurt(.2*s,u.x,u.z,"door")&&(l.timer=0),l.timer<=0&&(l.mind="recover",l.timer=1.6/r);else if(l.mind==="dazed")this.walk(l,u.x,u.z,0,e),l.timer-=e,Math.random()<e*9&&this.particles.emit({x:u.x,y:u.y+2,z:u.z,vx:(Math.random()-.5)*3,vy:1.5,vz:(Math.random()-.5)*3,life:.35,size:.12,r:.5,g:1.1,b:2.4}),l.timer<=0&&(l.mind="hunt",l.lost=0,l.shotIn=.8);else if(l.mind==="drop")p=Math.atan2(l.roof.x-u.x,l.roof.z-u.z),l.body.velocity.set(Math.sin(t*1.2+l.phase)*.7,-4.6,Math.cos(t*1.2+l.phase)*.7),l.body.grounded&&(l.mind="wreck",l.timer=.5,l.parasol&&(l.parasol.visible=!1),o.sound("thud",u));else if(l.mind==="wreck"){const C=l.roof.x-u.x,b=l.roof.z-u.z;p=Math.atan2(C,b),_=8;const P=Math.hypot(C,b)<WR;this.walk(l,l.roof.x,l.roof.z,P?0:3.6*r,e),P&&(l.timer-=e,l.timer<=0&&(l.timer=1.25,this.particles.burst(u.x+Math.sin(p)*1.2,u.y+1.3,u.z+Math.cos(p)*1.2,16,7,.4,.18,2.6,1.7,.6,-9),o.sound("thud",u),o.wrecked(l))),M&&m<6.5&&Math.abs(x)<2.2&&(l.mind="hunt",l.lost=0)}else l.mind==="recover"?(l.body.velocity.x*=Math.max(0,1-e*6),l.body.velocity.z*=Math.max(0,1-e*6),l.timer-=e,l.timer<=0&&(l.mind="hunt",l.lost=0)):(l.timer+=e,l.body.velocity.x*=Math.max(0,1-e*5),l.body.velocity.z*=Math.max(0,1-e*5));l.mind!=="drop"&&(l.body.velocity.y-=22*e),this.city.solids.move(l.body,e),u.x=gt(u.x,l.roof.x-l.roof.hw+.7,l.roof.x+l.roof.hw-.7),u.z=gt(u.z,l.roof.z-l.roof.hd+.7,l.roof.z+l.roof.hd-.7),l.facing+=er(l.facing,p)*Math.min(1,e*_);const E=this.awake(l),w=Math.hypot(l.body.velocity.x,l.body.velocity.z);if(l.phase+=e*(3+w*1.6),this.awake(l)&&w>.3&&b_(h,l.phase,Math.min(1,w/5)),h.armR=1.1,h.elbowR=.35,l.mind==="hunt"&&l.kind==="gunman"&&(h.armR=1.45,h.armL=1.2,h.elbowR=.05,h.elbowL=.3),l.kind==="doorman"){const C=l.mind!=="recover"&&l.mind!=="dazed"&&E;if(h.armL=C?1.25:.2,h.elbowL=C?.6:.2,l.mind==="charge"&&(h.lean=.42),l.door){l.door.visible=E;const b=Math.min(1,e*11),P=l.mind==="windup"?.42:l.mind==="charge"?.85:.68;l.door.position.x+=((C?.04:.72)-l.door.position.x)*b,l.door.position.y+=((C?1:.86)-l.door.position.y)*b,l.door.position.z+=((C?P:.1)-l.door.position.z)*b,l.door.rotation.y+=((C?0:1.3)-l.door.rotation.y)*b,l.door.rotation.x+=((l.mind==="charge"?.2:0)-l.door.rotation.x)*b}}else l.mind==="windup"?(h.armL=-1.4,h.elbowL=1.8,h.lean=-.15):l.mind==="recover"&&(h.armL=1.7,h.elbowL=.05,h.lean=.4);if(l.mind==="dazed"&&(h.lean=.35+Math.sin(t*6+l.phase)*.14,h.bank=Math.sin(t*4.3+l.phase)*.2,h.head=.5,h.armL=.5,h.elbowL=1.5,h.kneeL=.5,h.kneeR=.4,h.drop=.1),l.mind==="drop"&&(h.armL=2.9,h.armR=2.9,h.elbowL=.1,h.elbowR=.1,h.legL=.3,h.kneeL=.7,h.kneeR=.3),l.mind==="wreck"&&w<.6){const C=Math.max(0,1-l.timer*1.6);h.armL=-1.2+C*3,h.armR=-1.2+C*3,h.elbowL=.7,h.elbowR=.7,h.lean=C*.5}if(l.mind==="laugh"){const C=gt(l.timer-1.6,0,1);h.lean=.7+Math.sin(l.timer*15)*.12*(1-C*.7)+C*.8,h.drop=.2+C*.55,h.kneeL=.9,h.kneeR=1,h.legL=.5,h.legR=.4,h.armL=1,h.elbowL=1.9,h.armR=.9,h.elbowR=1.9}l.mind==="out"&&(h.lean=-1.5,h.drop=.8,h.spreadL=1.1,h.spreadR=.8,h.armR=0,h.legL=.2,h.kneeR=.6),E&&(h.lean+=Math.sin(t*2.1+l.corner*2+l.roof.x)*.018);const y=E&&l.mind!=="dazed"&&(l.notice>.05||this.hunting(l))?gt(er(l.facing,v),-1,1):l.mind==="patrol"&&w<.4?Math.sin(t*.9+l.roof.z)*.6:0;l.figure.head.rotation.y+=(y-l.figure.head.rotation.y)*Math.min(1,e*7),E&&g<26&&Math.sin(t*2.1+l.corner*2+l.roof.x)>.9&&Math.random()<e*14&&this.particles.emit({x:u.x+Math.sin(l.facing)*.35,y:u.y+1.72,z:u.z+Math.cos(l.facing)*.35,vx:Math.sin(l.facing)*.5,vy:.25,vz:Math.cos(l.facing)*.5,life:.9,size:.34,r:.1,g:.12,b:.16}),l.figure.take(h,e,l.mind==="windup"||l.mind==="recover"?18:10),l.figure.group.position.copy(u),l.figure.group.rotation.y=l.facing;const S=E&&l.mind!=="dazed"&&l.mind!=="drop";if(l.cone.visible=S,l.lens.visible=S,S){const C=Math.sin(t*1.3+l.corner)*.05;l.lens.position.set(-.32,1.32,.55),l.cone.position.copy(l.lens.position),l.cone.rotation.set(.1+C,0,0);const b=this.hunting(l);l.beam.color.value.setHex(b?16743002:l.notice>.05?16757854:16768926),l.beam.strength.value=b?.42:.24,g<c&&(c=g,a=l)}}if(a){const l=a.body.position,u=Math.sin(a.facing),g=Math.cos(a.facing);this.light.position.set(l.x+u*.7,l.y+1.5,l.z+g*.7),this.light.target.position.set(l.x+u*9,l.y+.3,l.z+g*9),this.light.color.setHex(this.hunting(a)?16751216:16769709),this.light.intensity=90}else this.light.intensity=0;this.fly(e,i,s,o)}fire(e,t,i,r){const s=this.shots.find(c=>c.life<=0);if(!s)return;const o=e.body.position;s.mesh.position.set(o.x+Math.sin(e.facing)*.9,o.y+1.4,o.z+Math.cos(e.facing)*.9),this.scratch.copy(t.position),this.scratch.y+=1;const a=s.mesh.position.distanceTo(this.scratch)/i*.45;this.scratch.addScaledVector(t.velocity,a),s.velocity.copy(this.scratch).sub(s.mesh.position).normalize().multiplyScalar(i),s.mesh.lookAt(this.scratch),s.life=2.6,s.mesh.visible=!0,this.particles.burst(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,6,3,.18,.25,2.4,1.4,.5),r.sound("shot",o)}fly(e,t,i,r){for(const s of this.shots){if(s.life<=0)continue;const o=s.mesh.position,a=o.x+s.velocity.x*e,c=o.y+s.velocity.y*e,l=o.z+s.velocity.z*e;s.life-=e;const u=this.city.solids.clear(o.x,o.y,o.z,a,c,l)<1;o.set(a,c,l),this.scratch.copy(t.position),this.scratch.y+=1;const g=this.scratch.distanceTo(o)<.85;g&&r.hurt(.12*i,o.x-s.velocity.x,o.z-s.velocity.z,"shot"),(u||g)&&(s.life=0,this.particles.burst(o.x,o.y,o.z,8,4,.25,.16,2,1.2,.5)),s.mesh.visible=s.life>0}}}function $R(){const n={tDiffuse:{value:null},uTime:{value:0},uWoozy:{value:0},uHurt:{value:0},uPower:{value:0},uGrain:{value:1}},e=new Zt({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uWoozy; uniform float uHurt; uniform float uPower; uniform float uGrain; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec2 out2 = vUv - 0.5;
        float edge = dot(out2, out2);
        vec2 at = vUv + vec2(sin(vUv.y * 11.0 + uTime * 2.6), cos(vUv.x * 9.0 + uTime * 2.1)) * 0.007 * uWoozy;
        vec3 color = texture2D(tDiffuse, at).rgb;
        float split = uHurt * 0.012 * edge + uWoozy * 0.004;
        if (split > 0.0002) { color.r = texture2D(tDiffuse, at + out2 * split * 2.0).r; color.b = texture2D(tDiffuse, at - out2 * split * 2.0).b; }
        float light = dot(color, vec3(0.299, 0.587, 0.114));
        // Shadows lean to blue, lights to gold, more so as the city wakes.
        color += mix(vec3(-0.012, 0.002, 0.02), vec3(0.03, 0.012, -0.02), smoothstep(0.08, 0.75, light)) * (0.7 + uPower * 0.6);
        color = mix(vec3(light), color, 1.1 + uPower * 0.06);
        color = mix(color, color * color * (3.0 - 2.0 * color), 0.16);
        color = mix(color, color * vec3(0.72, 1.12, 0.62), uWoozy * smoothstep(0.02, 0.4, edge));
        color *= 1.0 - smoothstep(0.14, 0.62, edge) * 0.36;
        color += (hash(vUv * 917.0 + fract(uTime) * 13.0) - 0.5) * 0.022 * uGrain;
        gl_FragColor = vec4(color, 1.0);
      }`});return{pass:new E_(e),set(t,i,r,s,o){n.uTime.value=o?0:t,n.uWoozy.value=o?0:i,n.uHurt.value=o?0:r,n.uPower.value=s,n.uGrain.value=o?0:1}}}const Pc=14,Tf=9;function KR(n,e){const t=Hn(n,"cloth");t.repeat.set(3,3);const i=new wt({map:t,bumpMap:t,bumpScale:1.4,vertexColors:!0,roughness:.58,metalness:.22,envMapIntensity:3}),r=new ch(1,1,4,12),s=new Kt(1,16,12),o=new ni(1,1,1),a=new us(1,1,8),c=new Dn(1,.82,1,10),l=5660008,u=1382431,g=13210918,f=12881776,d=[{geometry:r,color:l,at:[0,.4,0],scale:[.235,.17,.16]},{geometry:r,color:l,at:[0,.14,0],scale:[.185,.15,.135]},{geometry:s,color:l,at:[.1,.42,.09],scale:[.13,.11,.09]},{geometry:s,color:l,at:[-.1,.42,.09],scale:[.13,.11,.09]},{geometry:s,color:u,at:[0,-.03,0],scale:[.2,.13,.15]},{geometry:c,color:g,at:[0,.07,0],scale:[.2,.07,.155]},{geometry:o,color:g,at:[0,.07,.155],scale:[.1,.09,.03]},{geometry:s,color:u,at:[0,.54,-.04],scale:[.27,.11,.16]}];for(const V of[-.13,-.075,.075,.13])d.push({geometry:o,color:g,at:[V,.07,.135],scale:[.035,.08,.05]});const m=[{geometry:s,color:u,at:[0,.1,0],scale:[.115,.15,.13]},{geometry:s,color:f,at:[0,.025,.042],scale:[.083,.075,.09]},{geometry:c,color:u,at:[0,-.05,-.02],scale:[.09,.12,.09]},{geometry:a,color:u,at:[.075,.27,0],turn:[0,0,-.08],scale:[.034,.2,.05]},{geometry:a,color:u,at:[-.075,.27,0],turn:[0,0,.08],scale:[.034,.2,.05]},{geometry:a,color:u,at:[0,.085,.135],turn:[1.9,0,0],scale:[.02,.08,.02]}],x=new A_({torso:d,head:m,upperArm:[{geometry:s,color:l,at:[0,0,0],scale:[.1,.1,.1]},{geometry:r,color:l,at:[0,-.15,0],scale:[.07,.11,.07]}],foreArm:[{geometry:r,color:u,at:[0,-.13,0],scale:[.062,.1,.062]},{geometry:s,color:u,at:[0,-.3,.01],scale:[.06,.07,.065]},{geometry:a,color:u,at:[0,-.08,-.08],turn:[-.8,0,0],scale:[.02,.12,.035]},{geometry:a,color:u,at:[0,-.16,-.08],turn:[-.8,0,0],scale:[.02,.12,.035]}],thigh:[{geometry:r,color:l,at:[0,-.2,0],scale:[.1,.17,.1]}],shin:[{geometry:r,color:u,at:[0,-.18,0],scale:[.078,.16,.08]},{geometry:s,color:u,at:[0,-.44,.05],scale:[.075,.06,.14]}]},i),v=new ot(new Kt(.02,8,6),new wt({color:16777215,emissive:15266559,emissiveIntensity:2.2}));for(const V of[-1,1]){const B=v.clone();B.position.set(V*.045,.115,.115),B.scale.set(1.2,.6,.6),x.head.add(B)}const h=new ot(new bi(.3,.15),new wt({map:TR(n),transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4}));h.position.set(0,.43,.186),x.body.add(h);const p=new bi(1,1,Pc,Tf),_=new wt({color:1711657,map:t,bumpMap:t,bumpScale:1,roughness:.74,metalness:.05,side:an,envMapIntensity:3}),M=new ot(p,_);M.castShadow=!0,M.frustumCulled=!1,x.body.add(M);const E=p.attributes.position;let w=0,y=0;const S=(V,B)=>{for(let X=0;X<=Tf;X+=1){const A=X/Tf;for(let W=0;W<=Pc;W+=1){const Y=W/Pc*2-1,D=Math.abs(Y),ge=Math.sin(V*7+A*5+Y*2.4)*.05*A*(.4+y),z=Y*(.24+A*.3),ue=.56-A*(1.42-y*.35),Me=-.13-Math.cos(Y*1.5)*.09-A*(.1+y*.95)+ge+Math.cos(Y*9)*.035*A,we=.72+.28*Math.abs(Math.cos(Y*Math.PI*1.5)),pe=1.9*(1-B*.42),De=Y*pe*(1-A*.12),et=.62-D*D*.16-A*1.55*we*(1-D*.32),Ye=-.12-(1-D)*.2*A+D*.02+Math.sin(V*17+D*6+A*4)*.03*A;E.setXYZ(X*(Pc+1)+W,z+(De-z)*w,ue+(et-ue)*w,Me+(Ye-Me)*w)}}E.needsUpdate=!0,p.computeVertexNormals()},C=x.group;e.add(C);const b=new ot(new Dn(.025,.025,1,5).translate(0,.5,0),new wt({color:10134706,map:t,emissive:7311296,emissiveIntensity:.7,roughness:.4,metalness:.7}));b.visible=!1,b.frustumCulled=!1,e.add(b);const P=new ot(new wl(.75,20).rotateX(-Math.PI/2),new Tr({map:Gs(n),color:0,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));e.add(P);const k=new F,U=new F(0,1,0),N=new F;let q=0;return{group:C,figure:x,hand:k,update(V,B){const X=B.time,A=j0();q+=V*(4+B.run*10);let W=14,Y=0,D=B.run*.7;B.mode==="ground"?(A.lean=.04+Math.sin(X*1.6)*.012,A.drop=.03,B.run>.05&&b_(A,q,B.run)):B.mode==="air"?(A.lean=B.rising?.15:.3,A.legL=.9,A.kneeL=1.3,A.legR=-.25,A.kneeR=.6,A.spreadL=.8,A.spreadR=.8,A.elbowL=.6,A.elbowR=.6,D=B.rising?.2:1):B.mode==="glide"?(A.lean=1.28+B.dive*.42,A.bank=-B.bank*.55,A.head=-.75,A.spreadL=1.42-B.dive*.5,A.spreadR=1.42-B.dive*.5,A.elbowL=.05,A.elbowR=.05,A.armL=.15,A.armR=.15,A.legL=-.12,A.legR=-.2,A.kneeL=.12,A.kneeR=.2,Y=1,W=10):B.mode==="reel"?(A.lean=.5,A.armR=2.9,A.elbowR=.05,A.spreadR=.05,A.spreadL=.5,A.legL=.5,A.kneeL=1.1,A.legR=-.3,A.kneeR=.5,A.head=-.4,D=1.1):B.mode==="crank"?(A.lean=.42,A.drop=.12,A.kneeL=.5,A.kneeR=.5,A.legL=.45,A.legR=.15,A.armL=1.25+Math.sin(X*9)*.3,A.armR=1.25+Math.cos(X*9)*.3,A.elbowL=.5,A.elbowR=.5):(A.lean=1.45,A.drop=.72,A.legL=-.2,A.kneeL=.5,A.spreadL=1,A.spreadR=.7,W=6),B.dash&&(A.lean=.9,A.drop=.35,A.kneeL=1.4,A.legL=1.1,D=1.3),B.strike>0&&B.mode!=="glide"&&(A.armR=1.65,A.elbowR=.05,A.armL=-.4,A.lean+=.25,A.legL=.6,W=26),B.hurt>.5&&(A.lean-=.4,A.head=.3),x.take(A,V,W),w+=(Y-w)*(1-Math.exp(-V*11)),y+=(D-y)*(1-Math.exp(-V*6)),S(X,B.mode==="glide"?B.dive:0),C.updateMatrixWorld(!0),x.handR.getWorldPosition(k)},line(V){if(b.visible=V!==null,!V)return;N.copy(V).sub(k);const B=Math.max(.01,N.length());b.position.copy(k),b.quaternion.setFromUnitVectors(U,N.multiplyScalar(1/B)),b.scale.set(1,B,1)},shade(V){const B=C.position.y-V;P.position.set(C.position.x,V+.05,C.position.z),P.scale.setScalar(1+B*.05),P.material.opacity=.7*Math.max(.25,1-B/30),P.visible=V>1}}}const Hv=40,Gv=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function ZR(n,e,t,i,r){const{dressing:s}=t,o=ki(404),a=n.quality!=="low",c=Hn(n,"metal"),l=Hn(n,"cloth"),u=new ni(1,1,1),g=new Dn(1,1,1,14),f=new Et,d=new F,m=new Ar,x=new F,v=new pi,h=new Tr({map:AR(n),color:0,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});h.alphaMap=h.map;const p=new bi(1,1).rotateX(-Math.PI/2),_=new hr(p,h,s.stains.length+t.generators.length+t.breakers.length+1);let M=0;const E=(J,O,Pe,Ie,Ze)=>{_.setMatrixAt(M,f.compose(d.set(J,O+.03,Pe),m.identity(),x.set(Ie,1,Ze))),M+=1};for(const J of s.stains)E(J.x,J.y,J.z,J.w+1.6,J.d+1.6);for(const J of t.generators)E(J.x,J.y,J.z,7,5);for(const{roof:J}of t.breakers)E(J.x,J.y,J.z-J.hd+.6,2.8,1.9);E(t.signal.x,t.signal.y,t.signal.z,6.4,6.4),_.frustumCulled=!1,e.add(_);const w=new hr(p,h,Hv);w.frustumCulled=!1,e.add(w);const y=[{geometry:g,color:10133930,at:[0,.62,0],scale:[.34,.08,.34]}];for(let J=0;J<9;J+=1){const O=J/9*Math.PI*2;y.push({geometry:u,color:9278621,at:[Math.cos(O)*.4,.32,Math.sin(O)*.4],turn:[0,-O+.7,0],scale:[.04,.54,.24]})}const S=Ms(new wt({map:c,bumpMap:c,bumpScale:1,vertexColors:!0,roughness:.36,metalness:.75,envMapIntensity:2}),t.uniforms),C=new hr($t(y),S,Math.max(1,s.turbines.length));C.castShadow=!0,C.frustumCulled=!1,e.add(C);const b=[];t.generators.forEach((J,O)=>{for(const[Pe,Ie]of[[0,1],[0,-1],[1,0],[-1,0]])for(const Ze of[-1,1]){const fe=(Pe===0?J.hd:J.hw)+.55;b.push({at:new F(J.x+Pe*fe+Ie*Ze*5,J.y-4.4,J.z+Ie*fe+Pe*Ze*5),turn:Math.atan2(Pe,Ie),district:O,spin:o()*6,speed:0})}});const k=[{geometry:new uh(1.75,.2,8,28),color:7107452,at:[0,0,.22]},{geometry:g,color:1382429,at:[0,0,.02],turn:[Math.PI/2,0,0],scale:[1.75,.1,1.75]}];for(let J=0;J<4;J+=1)k.push({geometry:u,color:4935768,at:[0,0,.44],turn:[0,0,J*Math.PI/4],scale:[3.5,.05,.05]});const U=new hr($t(k),S,b.length),N=[{geometry:g,color:11042858,at:[0,0,.2],turn:[Math.PI/2,0,0],scale:[.34,.26,.34]}];for(let J=0;J<5;J+=1){const O=J/5*Math.PI*2;N.push({geometry:u,color:9870758,at:[Math.cos(O)*.95,Math.sin(O)*.95,.2],turn:[.5,0,O],scale:[1.3,.5,.05]})}const q=new hr($t(N),S,b.length);b.forEach((J,O)=>U.setMatrixAt(O,f.compose(J.at,m.setFromEuler(v.set(0,J.turn,0)),x.set(1,1,1))));for(const J of[U,q])J.castShadow=!0,J.receiveShadow=!0,J.frustumCulled=!1,e.add(J);const V={uWind:t.uniforms.time},B=J=>{const O=new bi(2.6,1.4,14,5).translate(1.3,0,0),Pe=new Float32Array(O.attributes.position.count*3),Ie=new tt(J);for(let Ze=0;Ze<O.attributes.position.count;Ze+=1){const fe=Math.abs(O.attributes.position.getY(Ze))<.2?1.9:1-O.attributes.position.getX(Ze)*.09;Pe[Ze*3]=Ie.r*fe,Pe[Ze*3+1]=Ie.g*fe,Pe[Ze*3+2]=Ie.b*fe}return O.setAttribute("color",new en(Pe,3)),O},X=new wt({map:l,bumpMap:l,bumpScale:1,vertexColors:!0,roughness:.82,side:an});X.onBeforeCompile=J=>{J.uniforms.uWind=V.uWind,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
uniform float uWind;`).replace("#include <beginnormal_vertex>",`
        float flagPhase = modelMatrix[3][0] * 0.7 + modelMatrix[3][2];
        float flagWave = position.x * 2.6 - uWind * 7.0 + position.y * 0.9 + flagPhase;
        vec3 objectNormal = normalize(vec3(-cos(flagWave) * 0.55 * min(1.0, position.x), 0.0, 1.0));`).replace("#include <begin_vertex>",`
        vec3 transformed = position;
        transformed.z += sin(flagWave) * 0.2 * min(1.0, position.x);
        transformed.y -= position.x * 0.14 + sin(uWind * 1.3 + flagPhase) * position.x * 0.05;`)};const A=new Map;s.flags.forEach((J,O)=>{let Pe=A.get(J.color);Pe||(Pe=B(J.color),A.set(J.color,Pe));const Ie=new ot(Pe,X);Ie.position.set(J.x,J.y,J.z),Ie.rotation.y=.45+Math.sin(O*2.4)*.25,Ie.castShadow=!0,e.add(Ie)});const W=a?7:4,Y=s.vents.length*W,D=new bi(1,1),ge=new rE;ge.index=D.index,ge.setAttribute("position",D.attributes.position),ge.setAttribute("uv",D.attributes.uv);const z=new Float32Array(Y*4);s.vents.forEach((J,O)=>{for(let Pe=0;Pe<W;Pe+=1)z.set([J.x,J.y,J.z,Pe/W+O*.137],(O*W+Pe)*4)}),ge.setAttribute("aFrom",new yp(z,4)),ge.instanceCount=Y;const ue={uTime:t.uniforms.time,uPuff:{value:RR(n)},uTint:{value:new tt(.09,.115,.17)}},Me=new ot(ge,new Zt({uniforms:ue,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aFrom; uniform float uTime; varying vec2 vUv; varying float vShow;
      void main() {
        float age = fract(uTime * 0.17 + aFrom.w);
        float seed = floor(uTime * 0.17 + aFrom.w) + aFrom.w * 31.0;
        vec3 at = aFrom.xyz + vec3(age * age * 3.4 + sin(seed) * 0.5 * age, age * 6.2, -age * age * 1.8 + cos(seed * 1.7) * 0.5 * age);
        float c = cos(seed + age * 1.4); float s = sin(seed + age * 1.4);
        vec4 m = viewMatrix * vec4(at, 1.0);
        m.xy += mat2(c, s, -s, c) * position.xy * (0.8 + age * 4.2);
        vUv = uv;
        vShow = smoothstep(0.0, 0.12, age) * (1.0 - age) * (1.0 - age) * exp(-m.z * m.z * 0.00009) * smoothstep(1.5, 5.0, -m.z);
        gl_Position = projectionMatrix * m;
      }`,fragmentShader:`uniform sampler2D uPuff; uniform vec3 uTint; varying vec2 vUv; varying float vShow;
      void main() {
        float a = texture2D(uPuff, vUv).a * vShow * 0.8;
        gl_FragColor = vec4(uTint, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));Me.frustumCulled=!1,Me.renderOrder=4,e.add(Me);const we=new wt({map:l,bumpMap:l,bumpScale:.6,vertexColors:!0,roughness:.72}),pe=new Kt(1,9,7),De=$t([{geometry:pe,color:7107714,at:[0,.14,0],turn:[.25,0,0],scale:[.085,.09,.17]},{geometry:pe,color:4086360,at:[0,.24,.13],scale:[.05,.06,.055]},{geometry:new us(1,1,5),color:13208138,at:[0,.235,.2],turn:[Math.PI/2,0,0],scale:[.016,.05,.016]},{geometry:u,color:4870493,at:[0,.12,-.2],turn:[.15,0,0],scale:[.1,.02,.16]}]),et=J=>$t([{geometry:u,color:8226452,at:[J*.13,0,0],scale:[.26,.018,.17]},{geometry:u,color:3883340,at:[J*.3,0,-.03],turn:[0,J*.35,0],scale:[.2,.014,.12]}]),Ye=[],te=t.roofs.filter((J,O)=>J.use==="start"||J.use==="plain"&&O%(a?4:8)===1);for(const J of te){const O=[],Pe=J.use==="start"?-1:o()<.5?1:-1;for(let Ie=0;Ie<8;Ie+=1){const Ze=Ie<5,fe=Ze?J.x+Pe*(J.hw+.2):J.x+Pe*(J.hw-1-o()*2.4),at=J.z-J.hd*.6+Ie*.62+o()*.35,_e=new F(fe,Ze?J.y+.75:J.y,at);O.push({home:_e,turn:o()*6.28,phase:o()*6.28,reach:9+o()*9,at:_e.clone(),facing:o()*6.28})}Ye.push({birds:O,middle:O[3].home.clone(),away:-1})}const Ee=Ye.length*8,Z=new hr(De,we,Ee),de=new hr(et(1),we,Ee),ie=new hr(et(-1),we,Ee);for(const J of[Z,de,ie])J.castShadow=!0,J.frustumCulled=!1,e.add(J);const se=17,oe=new Et,Ae=new Et,be=new F,je=(J,O,Pe)=>{let Ie=0;for(const Ze of Ye){Ze.away<0&&Ze.middle.distanceTo(Pe.at)<5+Math.min(6,Pe.speed*.45)&&(Ze.away=0,r(Ze.middle)),Ze.away>=0&&(Ze.away+=J,Ze.away>se+4&&Ze.middle.distanceTo(Pe.at)>16?Ze.away=-1:Ze.away>se-4&&Ze.middle.distanceTo(Pe.at)<16&&(Ze.away=se-4));for(const fe of Ze.birds){const at=Ze.away,_e=at<0?0:Gv((at-fe.phase*.05)/1.6)*(1-Gv((at-se)/4));be.copy(fe.at);const qe=fe.turn+at*(.55+fe.phase*.03);fe.at.set(fe.home.x+Math.cos(qe)*fe.reach*_e+Math.sin(fe.turn)*9*_e,fe.home.y+(10+Math.sin(at*.7+fe.phase)*2.5)*_e,fe.home.z+Math.sin(qe)*fe.reach*_e+Math.cos(fe.turn)*9*_e);const I=fe.at.x-be.x,T=fe.at.z-be.z;Math.hypot(I,T)>.02?fe.facing=Math.atan2(I,T):_e===0&&Math.sin(O*.6+fe.phase*5)>.995&&(fe.facing+=J*4);const j=_e>0?0:Math.max(0,Math.sin(O*2.2+fe.phase*3)-.75)*2.6;oe.compose(fe.at,m.setFromEuler(v.set(j+_e*-.15,fe.facing,0,"YXZ")),x.setScalar(1.35)),Z.setMatrixAt(Ie,oe);const Se=_e>0?Math.sin(O*26+fe.phase*9)*.95+.15:0;for(const[ve,Ne]of[[de,1],[ie,-1]])Ae.compose(d.set(Ne*(_e>0?.06:.075),.18,_e>0?0:-.05),m.setFromEuler(_e>0?v.set(0,0,Ne*Se,"XYZ"):v.set(.3,Ne*1.45,0,"YXZ")),x.set(_e>0?1:.7,1,_e>0?1:.6)),ve.setMatrixAt(Ie,Ae.premultiply(oe));Ie+=1}}for(const Ze of[Z,de,ie])Ze.instanceMatrix.needsUpdate=!0},We=new $0(16758118,0,34,1.3);return e.add(We),{update(J,O,Pe){s.turbines.forEach((_e,qe)=>{C.setMatrixAt(qe,f.compose(d.set(_e.x,_e.y,_e.z),m.setFromEuler(v.set(0,O*(Pe.powered[_e.district]?9:1.6+qe%3*.7)+qe,0,"XYZ")),x.setScalar(1.5)))}),s.turbines.length>0&&(C.instanceMatrix.needsUpdate=!0),b.forEach((_e,qe)=>{if(_e.speed+=((Pe.powered[_e.district]?19:0)-_e.speed)*Math.min(1,J*.5),_e.spin+=(_e.speed+Math.sin(O*.4+qe)*.14)*J,q.setMatrixAt(qe,f.compose(_e.at,m.setFromEuler(v.set(0,_e.turn,_e.spin,"YXZ")),x.set(1,1,1))),_e.speed>6&&_e.at.distanceTo(Pe.at)<90&&Math.random()<J*7){const I=Math.sin(_e.turn),T=Math.cos(_e.turn);i.emit({x:_e.at.x+I,y:_e.at.y-1+Math.random()*2,z:_e.at.z+T,vx:I*7,vy:-5-Math.random()*5,vz:T*7,life:1,size:.9,r:.1,g:.13,b:.17,drag:.7})}}),q.instanceMatrix.needsUpdate=!0;for(let _e=0;_e<Hv;_e+=1){const qe=Pe.feet[_e],I=qe?qe.at.y-qe.floor:0,T=qe&&I<14&&I>-.5?1.5+I*.12:1e-4;w.setMatrixAt(_e,f.compose(qe?d.set(qe.at.x,qe.floor+.045,qe.at.z):d.set(0,-9,0),m.identity(),x.set(T,1,T)))}w.instanceMatrix.needsUpdate=!0,je(J,O,Pe);const Ie=a?3:1;for(let _e=0;_e<Ie;_e+=1){const qe=Math.random()*Math.PI*2,I=1+Math.sqrt(Math.random())*13,T=Pe.at.x+Math.cos(qe)*I,j=Pe.at.z+Math.sin(qe)*I,Se=t.solids.floor(T,j,Pe.at.y+7);if(!(Se<Pe.at.y-12||Se<t.uniforms.gas.value))for(let ve=0;ve<2;ve+=1)i.emit({x:T,y:Se+.04,z:j,vx:(Math.random()-.5)*1.6,vy:1.4+Math.random(),vz:(Math.random()-.5)*1.6,life:.24,size:.055,r:.34,g:.44,b:.62,lift:-10})}let Ze=900,fe=!1;s.lamps.forEach((_e,qe)=>{for(const I of _e){const T=I.distanceTo(Pe.at);T<Ze&&(Ze=T,fe=Pe.powered[qe],T<60&&d.copy(I))}});const at=fe?62*Math.max(0,Math.min(1,(22-Ze)/9)):0;at>0&&We.position.set(d.x,d.y+1.6,d.z),We.intensity=at},reset(){for(const J of Ye){J.away=-1;for(const O of J.birds)O.at.copy(O.home)}for(const J of b)J.speed=0}}}function JR(n,e,t){const i=Hn(n,"metal"),r=new wt({map:i,bumpMap:i,bumpScale:1.6,vertexColors:!0,roughness:.5,metalness:.55}),s=new ni(1,1,1),o=new Dn(1,1,1,18),a=new uh(1,.12,8,22),c=11042858,l=4935768,u=[{geometry:s,color:2895926,at:[0,.15,0],scale:[5,.3,3]},{geometry:s,color:c,at:[-1.1,1.2,0],scale:[2.2,1.9,2.1]},{geometry:s,color:l,at:[-1.1,2.24,0],scale:[2.4,.18,2.3]},{geometry:o,color:l,at:[1,1.2,0],turn:[0,0,Math.PI/2],scale:[.95,2,.95]},{geometry:a,color:c,at:[.5,1.2,0],turn:[0,Math.PI/2,0],scale:[1,1,1]},{geometry:a,color:c,at:[1.5,1.2,0],turn:[0,Math.PI/2,0],scale:[1,1,1]},{geometry:o,color:7041144,at:[-1.6,3,.5],scale:[.2,1.7,.2]},{geometry:o,color:7041144,at:[-.9,2.8,.5],scale:[.2,1.3,.2]},{geometry:s,color:1842980,at:[-1.1,1.3,1.08],scale:[1.4,1,.08]}];for(let P=0;P<6;P+=1)u.push({geometry:s,color:1382171,at:[-2.22,.65+P*.24,0],scale:[.05,.1,1.6]});const g=$t(u),f=$t([{geometry:a,color:10331309,at:[0,0,0],scale:[.72,.72,.9]},...[0,1,2].map(P=>({geometry:s,color:10331309,at:[0,0,0],turn:[0,0,P*Math.PI/3],scale:[1.4,.1,.1]}))]),d=Gs(n),m=t.generators.map(P=>{const k=new hi;k.position.set(P.x,P.y,P.z);const U=new ot(g,r),N=new ot(f,r);N.position.set(2.1,1.2,0),N.rotation.y=Math.PI/2;for(const A of[U,N])A.castShadow=!0,A.receiveShadow=!0;const q=new wt({color:1574920,emissive:16722458,emissiveIntensity:3,roughness:.3}),V=new ot(new Kt(.24,14,10),q);V.position.set(-1.1,2.55,-.4);const B=new rs({map:d,color:16726562,transparent:!0,opacity:.8,blending:gn,depthWrite:!1}),X=new Fs(B);return X.position.copy(V.position),X.scale.setScalar(6),k.add(U,N,V,X),e.add(k),t.solids.add({x0:P.x-2.3,x1:P.x+2.1,y0:P.y,y1:P.y+2.3,z0:P.z-1.2,z1:P.z+1.2}),{generator:{roof:P,running:!1,charge:0},group:k,wheel:N,lampSkin:q,halo:B,star:X,light:0,spin:0}}),x=$t([{geometry:s,color:5660779,at:[0,.95,0],scale:[1.5,1.9,.5]},{geometry:s,color:2303789,at:[0,1.15,.26],scale:[1.2,1.2,.04]},{geometry:s,color:c,at:[0,.35,.26],scale:[1.2,.16,.04]},{geometry:o,color:7041144,at:[-.5,2.3,-.05],scale:[.09,.9,.09]},{geometry:o,color:7041144,at:[.5,2.3,-.05],scale:[.09,.9,.09]}]),v=$t([{geometry:s,color:12107462,at:[0,.3,0],scale:[.09,.62,.09]},{geometry:o,color:12595240,at:[0,.62,0],turn:[0,0,Math.PI/2],scale:[.08,.36,.08]}]),h=t.breakers.map(({roof:P,district:k})=>{const U=P.z-P.hd+.35,N=new hi;N.position.set(P.x,P.y,U);const q=new ot(x,r),V=new ot(v,r);V.position.set(.25,1.15,.36);for(const D of[q,V])D.castShadow=!0,D.receiveShadow=!0;const B=new wt({color:1574920,emissive:16722458,emissiveIntensity:3,roughness:.3}),X=new ot(new Kt(.14,12,8),B);X.position.set(0,2.02,.1);const A=new rs({map:d,color:16726562,transparent:!0,opacity:.8,blending:gn,depthWrite:!1}),W=new Fs(A);return W.position.copy(X.position),W.scale.setScalar(3.4),N.add(q,V,X,W),e.add(N),t.solids.add({x0:P.x-.75,x1:P.x+.75,y0:P.y,y1:P.y+1.9,z0:U-.3,z1:U+.3}),{breaker:{at:new F(P.x,P.y,U+.9),district:k,thrown:!1,charge:0},lever:V,lampSkin:B,halo:A}}),p=new $0(16726562,0,30,1.4);e.add(p);const{x:_,y:M,z:E}=t.signal,w=new ot($t([{geometry:o,color:3093563,at:[0,.2,0],scale:[2.1,.4,2.1]},{geometry:s,color:l,at:[1.45,1.4,0],scale:[.25,2.2,.7]},{geometry:s,color:l,at:[-1.45,1.4,0],scale:[.25,2.2,.7]}]),r);w.position.set(_,M,E);const y=new ot($t([{geometry:o,color:5922921,at:[0,0,0],scale:[1.25,1.5,1.25]},{geometry:a,color:c,at:[0,.75,0],turn:[Math.PI/2,0,0],scale:[1.25,1.25,1]}]),r);y.position.set(_,M+2.3,E);const S=new F(_,M+2.6,E);y.quaternion.setFromUnitVectors(new F(0,1,0),new F(34,95,-150).normalize());const C=new wt({color:5857644,map:i,bumpMap:i,bumpScale:.5,emissive:16773312,emissiveIntensity:0,roughness:.15,metalness:.2}),b=new ot(new wl(1.15,28).rotateX(-Math.PI/2),C);b.position.y=.78,y.add(b);for(const P of[w,y])P.castShadow=!0,P.receiveShadow=!0;return e.add(w,y),t.solids.add({x0:_-1.6,x1:_+1.6,y0:M,y1:M+2.6,z0:E-1.3,z1:E+1.3}),{generators:m.map(P=>P.generator),breakers:h.map(P=>P.breaker),lamp:S,update(P,k,U,N){for(const V of m){const B=V.generator;V.spin+=P*(B.running?13:B.charge*9),V.wheel.rotation.z=V.spin;const X=.5+.5*Math.sin(k*4);B.running?(V.lampSkin.emissive.setHex(16762218),V.lampSkin.emissiveIntensity=3,V.halo.color.setHex(16758618),V.light=70,V.group.position.y=B.roof.y+Math.sin(k*47)*.008):(V.lampSkin.emissive.setHex(16722458),V.lampSkin.emissiveIntensity=.6+X*3+B.charge*3,V.halo.color.setHex(16726562),V.light=10+X*24+B.charge*30,V.group.position.y=B.roof.y+Math.sin(k*47)*.008*B.charge),V.halo.opacity=B.running?.7:.3+X*.6}for(const V of h){const B=V.breaker.thrown?1:V.breaker.charge;V.lever.rotation.x=.5+B*1.9,V.lampSkin.emissive.setHex(V.breaker.thrown?5570426:16722458),V.lampSkin.emissiveIntensity=V.breaker.thrown?2.4:1.6+Math.sin(k*4)*1.4,V.halo.color.setHex(V.breaker.thrown?5570426:16726562),V.halo.opacity=V.breaker.thrown?.45:.5+Math.sin(k*4)*.3}C.emissiveIntensity=U*6;let q=Math.hypot(N.x-_,N.z-E);p.position.set(_,M+5,E),p.color.setHex(16771504),p.intensity=U*110;for(const V of m){const B=Math.hypot(N.x-V.generator.roof.x,N.z-V.generator.roof.z);B>=q||(q=B,p.position.set(V.generator.roof.x-1.1,V.generator.roof.y+4,V.generator.roof.z+1.4),p.color.setHex(V.generator.running?16761466:16730666),p.intensity=V.light)}p.intensity*=Math.max(0,Math.min(1,(52-q)/14))},reset(){for(const P of m)P.generator.running=!1,P.generator.charge=0;for(const P of h)P.breaker.thrown=!1,P.breaker.charge=0}}}const Ss=.5,Vv=8,QR=5;class jR{constructor(){this.charge=0,this.chain=1,this.best=1,this.left=0}reset(e){this.charge=e,this.chain=1,this.best=1,this.left=0}trickle(e){this.charge=Math.min(1,this.charge+e),this.chain>1&&(this.left=Math.max(this.left,2))}earn(e){this.charge=Math.min(1,this.charge+e),this.chain=Math.min(QR,this.chain+1),this.best=Math.max(this.best,this.chain),this.left=Vv}spend(){return this.charge<Ss?!1:(this.charge-=Ss,!0)}broken(){this.chain=1,this.left=0}get fuse(){return this.chain>1?this.left/Vv:0}update(e){this.chain<=1||(this.left-=e,this.left<=0&&(this.chain=1))}}function bf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Wv=null,Lc=null;function R_(n){if(Lc&&n===Wv)return Lc;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,o=bf(n.objective,i.left,i.top),a=bf(n.pause,s,i.top),c=bf(n.actions,s,t-i.bottom);let l=s;for(const g of[n.pause,n.counters])g&&g.top+g.bottom<t&&g.left>o.r&&(l=Math.min(l,g.left));const u=n.shape==="upright";return Wv=n,Lc={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:o,pause:a,buttons:c,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:l-8,b:Math.max(i.top+8,r.top)},tight:!u&&n.shape==="short"&&r.bottom-r.top<150},Lc}function eC(n,e){const t=e.free,i=R_(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const C_="600 13px system-ui, -apple-system, Segoe UI, sans-serif",gs="#ffd15c",Af="#8fd0ff",tC="rgba(238, 242, 250, 0.95)",Fr=new F,Rf=new F;function vs(n,e,t,i){Fr.copy(n).applyMatrix4(e.matrixWorldInverse);const r=Fr.z<-.1,s=Math.max(.1,Math.abs(Fr.z)),o=Math.tan(e.fov*Math.PI/360),a=Fr.x/(s*o*e.aspect),c=-Fr.y/(s*o);return{x:t/2+a*t/2,y:i/2+c*i/2,ahead:r,dx:Fr.x,dy:r?-Fr.y:Math.abs(Fr.y)+1}}function nC(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function Cf(n,e,t,i,r,s=tC){n.font=C_,n.textAlign="center",n.textBaseline="middle";const o=n.measureText(e).width/2+7,a=Math.max(r.l+o,Math.min(r.r-o,t)),c=Math.max(r.t+11,Math.min(r.b-11,i));n.fillStyle="rgba(6, 10, 18, 0.72)",n.fillRect(a-o,c-11,o*2,22),n.fillStyle=s,n.fillText(e,a,c+.5)}function iC(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=(w,y,S)=>{if(S<=.01)return;const C=i.createRadialGradient(r/2,s/2,Math.min(r,s)*w,r/2,s/2,Math.hypot(r,s)*.55);C.addColorStop(0,`rgba(${y}, 0)`),C.addColorStop(1,`rgba(${y}, ${Math.min(.85,S).toFixed(3)})`),i.fillStyle=C,i.fillRect(0,0,r,s)};t.graded||o(.4,"0, 0, 0",.42),o(.22,"70, 190, 50",t.gas*.7);const a=t.calm?.8:.7+.3*Math.sin(t.time*5);o(.3,"200, 24, 24",Math.max(0,.4-t.health)/.4*.45*a+(t.calm?t.hurt*.2:t.hurt*.5));const c=R_(e),l=c.clear;if(l.r-l.l<60||l.b-l.t<40)return;i.save(),eC(i,e),t.camera.getWorldDirection(Rf);const u=Math.atan2(Rf.x,-Rf.z),g=c.slot.r-c.slot.l,f=c.shape!=="upright"&&g>=180,d=Math.min(c.shape==="wide"?380:300,f?g:l.r-l.l),m=f?Math.max(c.slot.l+d/2,Math.min(c.slot.r-d/2,r/2)):(l.l+l.r)/2,x=f?c.slot.t+13:l.t+13;if(!c.tight||f){i.fillStyle="rgba(6, 10, 18, 0.55)",i.fillRect(m-d/2,x-11,d,22);const w=S=>{let C=(S-u)%(Math.PI*2);return C>Math.PI&&(C-=Math.PI*2),C<-Math.PI&&(C+=Math.PI*2),Math.abs(C)>1.7?null:m+C/1.7*(d/2-10)};i.font=C_,i.textAlign="center",i.textBaseline="middle";const y=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[S,C]of y){const b=w(C);b!==null&&(i.fillStyle="rgba(200, 212, 232, 0.85)",i.fillText(S,b,x));const P=w(C+Math.PI/4);P!==null&&(i.fillStyle="rgba(200, 212, 232, 0.4)",i.fillRect(P-.5,x-4,1,8))}for(const S of t.markers){const C=w(Math.atan2(S.at.x-t.camera.position.x,-(S.at.z-t.camera.position.z)));C!==null&&(i.fillStyle=gs,i.beginPath(),i.moveTo(C,x+10),i.lineTo(C-6,x+19),i.lineTo(C+6,x+19),i.closePath(),i.fill())}}const v={l:l.l+24,r:l.r-24,t:(f?l.t:x+22)+14,b:l.b-16};if(v.r-v.l<40||v.b-v.t<30){i.restore();return}let h=!1;const p=[],_=[];for(const w of[t.ledge,t.mark])if(w){const y=vs(w,t.camera,r,s);y.ahead&&_.push(y)}const M=(l.l+l.r)/2,E=v.t+12;for(const w of t.markers){const y=w.at.distanceTo(t.from);if(y<7)continue;const S=vs(w.at,t.camera,r,s);let{x:C,y:b}=S;const P=S.ahead&&C>v.l&&C<v.r&&b>v.t&&b<v.b;let k=0;if(!P){k=Math.atan2(S.dy,S.dx);const N=(v.l+v.r)/2,q=(v.t+v.b)/2,V=1/Math.max(Math.abs(Math.cos(k))/((v.r-v.l)/2),Math.abs(Math.sin(k))/((v.b-v.t)/2));C=N+Math.cos(k)*V,b=q+Math.sin(k)*V}for(let N=0;N<p.length;N+=1){const q=p.find(V=>Math.abs(V.x-C)<52&&Math.abs(V.y-b)<54);if(!q)break;b=q.y+54<v.b?q.y+54:q.y-54}if(p.push({x:C,y:b}),Math.abs(C-M)<130&&Math.abs(b-E)<58&&(h=!0),i.save(),i.translate(C,b),i.fillStyle="rgba(6, 10, 18, 0.72)",i.beginPath(),i.arc(0,0,15,0,Math.PI*2),i.fill(),i.strokeStyle=gs,i.lineWidth=2,i.stroke(),i.fillStyle=gs,P||(i.save(),i.rotate(k),i.beginPath(),i.moveTo(24,0),i.lineTo(17,-6),i.lineTo(17,6),i.closePath(),i.fill(),i.restore()),w.kind==="breaker")i.fillRect(-5,-7,10,14),i.fillStyle="#0a0f1a",i.fillRect(-1.5,-4,3,5);else if(w.kind==="signal")i.scale(11,11),Q0(i),i.fill();else if(w.kind==="boss")for(const[N,q]of[[-6,9],[-1.5,14],[3,11]])i.fillRect(N,7-q,3,q);else{i.beginPath();for(const[N,q]of[[2,-9],[-6,2],[-1,2],[-2,9],[6,-2],[1,-2]])i.lineTo(N,q);i.closePath(),i.fill()}i.restore();const U=_.some(N=>Math.abs(N.x-C)<44&&Math.abs(N.y-b-28)<26)&&b-40>v.t;Cf(i,`${Math.round(y)} m`,C,b+(U||b>v.b-30?-28:28),l)}if(!h){const w=t.note?Math.max(0,Math.min(1,(1.7-t.note.age)*3)):0,y=t.note&&w>0?t.chain>1?`${t.note.words}  x${t.chain}`:t.note.words:t.chain>1?`Chain x${t.chain}`:"";y&&(i.globalAlpha=t.note&&t.chain<=1?w:1,Cf(i,y,M,E,l,Af),t.chain>1&&(i.fillStyle=Af,i.fillRect(M-30,E+13,60*t.fuse,3)),i.globalAlpha=1)}if(t.blow&&t.hurt>.02){const w=vs(t.blow,t.camera,r,s),y=Math.atan2(w.dy,w.dx);i.globalAlpha=Math.min(1,t.hurt*1.4),i.strokeStyle="#ff6a4a",i.lineWidth=6,i.beginPath(),i.arc(r/2,s/2,Math.min(r,s)*.17,y-.42,y+.42),i.stroke(),i.globalAlpha=1}for(const w of t.eyes){const y=vs(w.at,t.camera,r,s);if(!y.ahead||y.x<l.l+8||y.x>l.r-8||y.y<v.t||y.y>l.b-10)continue;i.fillStyle="rgba(6, 10, 18, 0.7)",i.fillRect(y.x-7,y.y-22,14,22),i.fillStyle=w.hunting?"#ff6a4a":gs;const S=w.hunting?1:w.sure;i.fillRect(y.x-2.5,y.y-6-13*S,5,13*S),i.fillRect(y.x-2.5,y.y-4,5,3)}if(t.mark){const w=vs(t.mark,t.camera,r,s);if(w.ahead){i.strokeStyle=Af,i.lineWidth=2;for(const[y,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.beginPath(),i.moveTo(w.x+y*15,w.y+S*8),i.lineTo(w.x+y*15,w.y+S*15),i.lineTo(w.x+y*8,w.y+S*15),i.stroke()}}if(t.ledge){const w=vs(t.ledge,t.camera,r,s);if(w.ahead){const y=t.calm?12:12+Math.sin(t.time*6)*1.5;i.lineWidth=5,i.strokeStyle="rgba(6, 10, 18, 0.6)",i.beginPath(),i.arc(w.x,w.y,y,0,Math.PI*2),i.stroke(),i.lineWidth=2.5,i.strokeStyle=gs,i.stroke(),i.fillStyle=gs,i.beginPath(),i.arc(w.x,w.y,3,0,Math.PI*2),i.fill()}}if(t.dial){const w=vs(t.dial.at,t.camera,r,s),y=Math.max(v.l+10,Math.min(v.r-10,w.ahead?w.x:(v.l+v.r)/2)),S=Math.max(v.t+24,Math.min(v.b-56,w.y));i.lineWidth=7,i.strokeStyle="rgba(6, 10, 18, 0.75)",i.beginPath(),i.arc(y,S,24,0,Math.PI*2),i.stroke(),i.strokeStyle=gs,i.beginPath(),i.arc(y,S,24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.02,t.dial.charge)),i.stroke(),Cf(i,t.dial.words,y,S+44,l)}i.restore()}const rC=`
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
}`,sC=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,wo=class wo{constructor(e){this.count=0,this.geometry=new Ft,this.uniforms={uScale:{value:600}},this.capacity=e,this.data=new Float32Array(e*wo.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new en(this.positions,3).setUsage(Wh)),this.geometry.setAttribute("aColor",new en(this.colors,4).setUsage(Wh)),this.geometry.setAttribute("aSize",new en(this.sizes,1).setUsage(Wh)),this.material=new Zt({vertexShader:rC,fragmentShader:sC,uniforms:this.uniforms,blending:gn,depthWrite:!1,transparent:!0}),this.points=new Zx(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*wo.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,c,l,u,g=0){for(let f=0;f<r;f+=1){const d=Math.random()*Math.PI*2,m=Math.random()*2-1,x=Math.sqrt(1-m*m),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(d)*x*v,vy:m*v*.6+s*.2,vz:Math.sin(d)*x*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:c,g:l,b:u,lift:g,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=wo.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const g=this.count*s;if(g!==a)for(let f=0;f<s;f+=1)r[a+f]=r[g+f];continue}const c=Math.max(0,1-r[a+13]*e);r[a+3]*=c,r[a+4]=r[a+4]*c+r[a+12]*e,r[a+5]*=c,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const l=r[a+6]/r[a+7],u=Math.min(1,l*2.5)*Math.min(1,(1-l)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=u,this.sizes[o]=r[a+8]*(.6+.4*l),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};wo.STRIDE=14;let Ap=wo;const Rp=8.6,Cp=15.5,oC=31,P_=48,Xv=23,aC=9.2,qv=19,lC=.24,L_=1.1,cC=40,uC=.35,Yv=.5,hC=1.35;class fC{constructor(e){this.city=e,this.body={position:new F,velocity:new F,radius:.45,height:1.9,grounded:!0},this.motion="ground",this.facing=Math.PI,this.bank=0,this.dive=0,this.rolling=0,this.rollWait=0,this.aim=null,this.hooked=null,this.heading=0,this.speed=0,this.airTime=0,this.jumpAsked=0,this.grappleWait=0,this.reelTime=0,this.reelTo=new F,this.toward=new F,this.rollX=0,this.rollZ=0,this.mantleWait=0}reset(e,t,i){this.body.position.set(e,t,i),this.body.velocity.set(0,0,0),this.body.grounded=!0,this.motion="ground",this.facing=Math.PI,this.bank=0,this.dive=0,this.rolling=0,this.rollWait=0,this.aim=null,this.hooked=null,this.airTime=0,this.jumpAsked=0,this.grappleWait=0,this.mantleWait=0}seek(e,t){const i=this.body.position,r=e.position;e.getWorldDirection(this.toward);const s=this.toward,o=[];for(const a of this.city.ledges){const c=a.x-i.x,l=a.y-i.y,u=a.z-i.z,g=Math.hypot(c,l,u);if(g>P_||g<4||l<-14||a.y<this.city.uniforms.gas.value+.5||c*a.nx+u*a.nz>-.2)continue;const f=a.x-r.x,d=a.y-r.y,m=a.z-r.z,x=Math.acos(gt((f*s.x+d*s.y+m*s.z)/(Math.hypot(f,d,m)||1),-1,1));if(x>t||t>Yv&&l<1.5)continue;const v=x*60+g*.18-gt(l,-6,14)*.35;(o.length<6||v<o[o.length-1].score)&&(o.push({ledge:a,score:v}),o.sort((h,p)=>h.score-p.score),o.length>6&&o.pop())}this.aim=null;for(const{ledge:a}of o)if(this.city.solids.clear(i.x,i.y+1.5,i.z,a.x+a.nx*.75,a.y+.25,a.z+a.nz*.75)>=1){this.aim=a;return}}update(e,t,i,r,s,o,a){const{body:c}=this,l=c.velocity,u=c.position,g=-Math.sin(i)*t.move.y+Math.cos(i)*t.move.x,f=-Math.cos(i)*t.move.y-Math.sin(i)*t.move.x,d=Math.hypot(g,f);if(this.jumpAsked=t.pressed("jump")?.14:Math.max(0,this.jumpAsked-e),this.grappleWait=Math.max(0,this.grappleWait-e),this.rollWait=Math.max(0,this.rollWait-e),this.mantleWait=Math.max(0,this.mantleWait-e),this.motion!=="reel"&&(this.seek(s,Yv),!this.aim&&!c.grounded&&this.seek(s,hC),t.pressed("secondary")&&this.grappleWait<=0&&(this.aim?this.fire(this.aim,a):(this.grappleWait=.2,a.missed()))),this.motion==="reel"){this.reel(e,t,a);return}if(t.pressed("dash")&&this.rollWait<=0&&(this.rollWait=L_,this.rolling=lC,this.rollX=d>.2?g/d:Math.sin(this.facing),this.rollZ=d>.2?f/d:Math.cos(this.facing),this.motion==="glide"&&(this.motion="air"),a.rolled()),this.rolling>0)this.rolling-=e,l.x=this.rollX*qv,l.z=this.rollZ*qv,c.grounded||(l.y=Math.max(l.y,-1)),this.rolling<=0&&(l.x*=.5,l.z*=.5);else if(this.motion==="glide")this.glide(e,t,i,r),t.held("jump")||(this.motion="air");else{const v=Rp*o,h=1-Math.exp(-e*(c.grounded?11:3.2)),p=Math.hypot(l.x,l.z),_=c.grounded?v:Math.max(v,Math.min(p,24));(c.grounded||d>.1)&&(l.x+=(g*_-l.x)*h,l.z+=(f*_-l.z)*h),d>.15&&(this.facing+=er(this.facing,Math.atan2(g,f))*(1-Math.exp(-e*13)))}this.jumpAsked>0&&(c.grounded||this.airTime<.13&&l.y<=0)?(this.jumpAsked=0,this.airTime=1,l.y=aC,c.grounded=!1,a.jumped()):!c.grounded&&this.motion!=="glide"&&this.rolling<=0&&t.held("jump")&&l.y<1.5&&this.airTime>.1&&(this.motion="glide",this.speed=Math.max(9,Math.hypot(l.x,l.z)),this.heading=Math.hypot(l.x,l.z)>2?Math.atan2(l.x,l.z):this.facing,a.opened()),this.motion!=="glide"&&this.rolling<=0&&(l.y=Math.max(-46,l.y-Xv*e)),this.bounds(e);const m=!c.grounded,x=this.city.solids.move(c,e);c.grounded?(m&&this.airTime>.12&&a.landed(x.landed),this.motion="ground",this.airTime=0,this.dive=0):(this.airTime+=e,this.motion==="ground"&&(this.motion="air"),x.wall&&(this.motion==="glide"&&(this.speed=Math.min(this.speed,Math.max(5,Math.hypot(l.x,l.z))),this.speed<6&&(this.motion="air")),(g*-x.wall.nx+f*-x.wall.nz>.25||this.motion==="glide")&&this.mantleWait<=0&&x.wall.rise>.2&&x.wall.rise<2.6&&l.y<6&&(this.mantleWait=.45,this.motion="air",l.y=Math.sqrt(2*Xv*(x.wall.rise+.45)),l.x=-x.wall.nx*3.5,l.z=-x.wall.nz*3.5,this.facing=Math.atan2(-x.wall.nx,-x.wall.nz)))),this.motion!=="glide"&&(this.bank*=Math.max(0,1-e*6)),u.y=Math.max(0,u.y)}glide(e,t,i,r){const s=this.body.velocity,o=t.move.x,a=Math.atan2(-Math.sin(i),-Math.cos(i))-o*.95,c=er(this.heading,a),l=gt(c*2.6,-1.9,1.9);this.heading+=l*e,this.bank+=(gt(l/1.4,-1,1)-this.bank)*(1-Math.exp(-e*6));const u=gt((r-.34)/.6,0,1),g=gt((-.02-r)/.4,0,1);this.dive+=(u-this.dive)*(1-Math.exp(-e*5));const f=t.move.y<-.3?.62:1,d=(Cp+(oC-Cp)*u-g*5.5)*f;this.speed+=(d-this.speed)*(1-Math.exp(-e*(d>this.speed?1.5:.62)));const m=gt((this.speed-12.5)/12,0,1),x=-2.5-u*14+g*m*15-(f<1?1.4:0);s.y+=(x-s.y)*(1-Math.exp(-e*(s.y<x?5:3.2))),s.x=Math.sin(this.heading)*this.speed,s.z=Math.cos(this.heading)*this.speed,this.facing+=er(this.facing,this.heading)*(1-Math.exp(-e*10))}fire(e,t){this.hooked=e,this.motion="reel",this.reelTime=0,this.rolling=0,this.body.grounded=!1,this.reelTo.set(e.x+e.nx*.75,e.y+.5,e.z+e.nz*.75),t.fired(e)}reel(e,t,i){const r=this.body.position,s=this.body.velocity,o=this.hooked;if(!o){this.motion="air";return}this.reelTime+=e,this.toward.copy(this.reelTo).sub(r);const a=this.toward.length();this.toward.multiplyScalar(1/Math.max(.001,a));const c=gt((this.reelTime-.09)/.28,0,1),l=6+(cC-6)*c*c;if(this.facing+=er(this.facing,Math.atan2(-o.nx,-o.nz))*(1-Math.exp(-e*12)),t.pressed("dash")){s.copy(this.toward).multiplyScalar(l*.6),this.release();return}if(a>l*e+.05&&this.reelTime<3.2){s.copy(this.toward).multiplyScalar(l),r.addScaledVector(s,e);return}r.copy(this.reelTo);const u=t.held("jump");s.set(-o.nx*(u?13:5),u?17:5.2,-o.nz*(u?13:5)),this.release(),this.airTime=.2,i.caught(u)}bounce(e){this.hooked=null,this.motion="air",this.airTime=.2,this.body.grounded=!1,this.body.velocity.multiplyScalar(.55),this.body.velocity.y=e}release(){this.hooked=null,this.motion="air",this.airTime=.2,this.grappleWait=uC}bounds(e){const t=this.body.position,i=this.body.velocity,r=60*e;t.x>Rc&&(i.x-=r),t.x<-Rc&&(i.x+=r),t.z>34&&(i.z-=r),t.z<Ji(10)-40&&(i.z+=r),t.x=gt(t.x,-Rc-9,Rc+9),t.z=gt(t.z,Ji(10)-50,44)}}const pr=14;function dC(n,e){const t={uAge:{value:1},uColor:{value:new tt(.3,.72,1.35)}};let i=pr;const r=new ot(new Kt(1,36,22),new Zt({uniforms:t,transparent:!0,depthWrite:!1,side:an,blending:gn,vertexShader:`varying vec3 vNormalAt; varying vec3 vEye; varying vec3 vAt;
      void main() {
        vec4 m = modelViewMatrix * vec4(position, 1.0);
        vNormalAt = normalMatrix * normal; vEye = -m.xyz; vAt = position;
        gl_Position = projectionMatrix * m;
      }`,fragmentShader:`varying vec3 vNormalAt; varying vec3 vEye; varying vec3 vAt; uniform float uAge; uniform vec3 uColor;
      void main() {
        float side = 1.0 - abs(dot(normalize(vNormalAt), normalize(vEye)));
        float arcs = 0.55 + 0.45 * sin(atan(vAt.z, vAt.x) * 11.0 + vAt.y * 17.0 + uAge * 24.0);
        float light = pow(side, 2.6) * arcs * (1.0 - uAge) * 1.5;
        gl_FragColor = vec4(uColor * light, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));r.visible=!1,r.frustumCulled=!1,r.renderOrder=7,e.add(r);const s=new $0(16777215,0,26,1.5);e.add(s);let o=1;return{fire(a,c,l=pr){o=0,i=l,c===void 0?t.uColor.value.setRGB(.3,.72,1.35):t.uColor.value.setHex(c).multiplyScalar(n.reducedMotion?.5:1.2),r.position.copy(a),r.visible=!0},flash(a,c,l){const u=l*(n.reducedMotion?.25:1);u<s.intensity||(s.position.copy(a),s.color.setHex(c),s.intensity=u)},update(a){if(s.intensity=s.intensity<.5?0:s.intensity*Math.max(0,1-a*7),o>=1){r.visible=!1;return}o=Math.min(1,o+a*(i>pr?.9:2.1)),t.uAge.value=o,r.scale.setScalar(.5+i*(1-(1-o)*(1-o)))},clear(){o=1,r.visible=!1,s.intensity=0}}}const $v=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }`,Kv=725794,pC=new F(-.6,.62,.5).normalize();function mC(n,e,t,i){e.fog=new B0(Kv,.0052),e.background=new tt(Kv);const r={uTime:{value:0},uPower:{value:0},uFlash:{value:0},uMoon:{value:new F(-.5,.42,-.76).normalize()}},s=new ot(new Kt(840,32,20),new Zt({uniforms:r,side:Ln,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; uniform float uTime; uniform float uPower; uniform float uFlash; uniform vec3 uMoon; ${$v}
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 low = vec3(0.014, 0.026, 0.052) + vec3(0.11, 0.055, 0.02) * uPower;
        vec3 color = mix(low, vec3(0.006, 0.011, 0.028), smoothstep(0.0, 0.55, h));
        vec2 at = d.xz / (h + 0.22) * 1.5 + uTime * 0.006;
        float cloud = smoothstep(0.42, 0.85, fbm(at * 1.7));
        float near = max(0.0, dot(d, uMoon));
        float moon = smoothstep(0.99905, 0.9993, near);
        // Seas and craters, and a limb that falls away, so it is a face and not a lamp.
        float seas = smoothstep(0.35, 0.7, noise(d.xy * 46.0 + 3.0)) * 0.42 + noise(d.xy * 150.0) * 0.2;
        float limb = 0.55 + 0.45 * smoothstep(0.99905, 0.99965, near);
        color += vec3(0.72, 0.78, 0.9) * moon * (1.0 - cloud * 0.8) * (1.0 - seas) * limb * 1.05;
        // A few stars where the cloud is thin.
        vec2 cell = floor(d.xz / (h + 0.3) * 150.0);
        float star = step(0.9965, hash(cell)) * (0.5 + 0.5 * sin(uTime * 2.0 + hash(cell + 4.0) * 40.0));
        color += vec3(0.5, 0.58, 0.75) * star * (1.0 - cloud) * smoothstep(0.12, 0.4, h) * (1.0 - moon);
        color += vec3(0.16, 0.2, 0.3) * (pow(near, 60.0) * 0.8 + pow(near, 9.0) * 0.22) * (0.35 + cloud);
        color += cloud * (vec3(0.02, 0.028, 0.046) + vec3(0.07, 0.04, 0.018) * uPower) * smoothstep(-0.02, 0.25, d.y);
        color += vec3(0.4, 0.46, 0.62) * uFlash * (0.25 + cloud);
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));s.frustumCulled=!1,s.renderOrder=1,e.add(s);const o=new Sp(11125503,2.7);o.castShadow=!0;const a=n.quality==="high"?2048:1024;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-52,o.shadow.camera.right=52,o.shadow.camera.top=52,o.shadow.camera.bottom=-52,o.shadow.camera.near=10,o.shadow.camera.far=260,o.shadow.bias=-6e-4,o.shadow.normalBias=.06,e.add(o,o.target);const c=new h_(7046320,1844760,1.7);e.add(c);const l={uTime:t.time,uCentre:{value:new Ce}},u=(n.quality==="high"?[0,1,2]:[0,2]).map(D=>{const ge=new ot(new bi(700,700).rotateX(-Math.PI/2),new Zt({uniforms:{...l,uThin:{value:D*.16}},transparent:!0,depthWrite:!1,side:an,vertexShader:"varying vec2 vAt; varying float vFar; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xz; vec4 m = viewMatrix * w; vFar = length(m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform float uThin; ${$v}
        void main() {
          float a = fbm(vAt * 0.035 + vec2(uTime * 0.05, -uTime * 0.035) + uThin * 9.0);
          float b = fbm(vAt * 0.09 - vec2(uTime * 0.07, uTime * 0.05) + a * 2.0);
          float puff = smoothstep(0.24 + uThin, 0.82, a * 0.6 + b * 0.55);
          vec3 color = mix(vec3(0.04, 0.13, 0.03), vec3(0.24, 0.5, 0.12), puff);
          float fade = exp(-vFar * vFar * 0.000022);
          gl_FragColor = vec4(mix(vec3(0.005, 0.012, 0.024), color, fade), (0.25 + puff * 0.65 - uThin * 0.9) * smoothstep(0.3, 5.0, vFar));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));return ge.frustumCulled=!1,ge.renderOrder=2+D,e.add(ge),ge}),g=n.quality==="low"?500:1500,f=new Float32Array(g*6),d=new Float32Array(g*2);for(let D=0;D<g;D+=1){const ge=Math.random()*50,z=Math.random()*40,ue=Math.random()*50;f.set([ge,z,ue,ge,z,ue],D*6),d[D*2+1]=1}const m=new Ft;m.setAttribute("position",new en(f,3)),m.setAttribute("aEnd",new en(d,1));const x={uTime:t.time,uEye:{value:new F}},v=new $x(m,new Zt({uniforms:x,transparent:!0,depthWrite:!1,blending:gn,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uEye; varying float vFade;
      void main() {
        vec3 fall = vec3(-3.0, -26.0, 1.5);
        vec3 box = vec3(50.0, 40.0, 50.0);
        vec3 p = mod(position + fall * uTime - uEye, box) - box * 0.5 + uEye;
        p -= fall * aEnd * 0.026;
        vec4 m = viewMatrix * vec4(p, 1.0);
        vFade = smoothstep(26.0, 4.0, -m.z) * smoothstep(0.6, 2.5, -m.z);
        gl_Position = projectionMatrix * m;
      }`,fragmentShader:"varying float vFade; void main() { gl_FragColor = vec4(vec3(0.32, 0.4, 0.55) * vFade * 0.3, 1.0); }"}));v.frustumCulled=!1,v.renderOrder=6,e.add(v);const h=new F(i.x+34,172,i.z-150),p=h.distanceTo(i),_=Gu(16772795,0,1.1),M=new ot(new Dn(30,1.3,p,32,1,!0).translate(0,p/2,0),_.material),E=M.geometry.attributes.uv;for(let D=0;D<E.count;D+=1)E.setY(D,1-E.getY(D));M.position.copy(i),M.quaternion.setFromUnitVectors(new F(0,1,0),h.clone().sub(i).normalize()),M.renderOrder=4,M.frustumCulled=!1,e.add(M);const w=new Tr({map:ER(n),color:16773316,transparent:!0,opacity:0,blending:gn,depthWrite:!1,side:an,fog:!1}),y=new ot(new bi(74,74),w);y.position.copy(h),y.renderOrder=4,e.add(y);const S=new rs({map:Gs(n),color:16771504,transparent:!0,opacity:0,blending:gn,depthWrite:!1,fog:!1}),C=new Fs(S);C.position.copy(i),C.scale.setScalar(12),e.add(C);const b=46,P=new en(new Float32Array(b*18),3),k=new Ft;k.setAttribute("position",P);const U=new Tr({color:14674175,transparent:!0,opacity:0,blending:gn,depthWrite:!1,side:an,fog:!1}),N=new ot(k,U);N.frustumCulled=!1,N.visible=!1,e.add(N);const q=D=>{const ge=D.rotation.y+(Math.random()-.5)*1.1,z=D.position.x-Math.sin(ge)*430,ue=D.position.z-Math.cos(ge)*430,Me=Math.cos(ge),we=-Math.sin(ge);let pe=0;const De=(et,Ye,te,Ee,Z)=>{for(let de=0;de<Ee&&pe<b;de+=1){const ie=et+(Math.random()-.5)*24+Z,se=Ye-9-Math.random()*8,oe=pe*6,Ae=(be,je,We)=>P.setXYZ(oe+be,z+Me*je,We,ue+we*je);Ae(0,et-te,Ye),Ae(1,ie-te,se),Ae(2,ie+te,se),Ae(3,et-te,Ye),Ae(4,ie+te,se),Ae(5,et+te,Ye),pe+=1,Ee>14&&Math.random()<.28&&De(ie,se,te*.45,5,(Math.random()<.5?-1:1)*9),et=ie,Ye=se,te*=.96}};for(De((Math.random()-.5)*60,270,1.5,22,0);pe<b;){for(let et=0;et<6;et+=1)P.setXYZ(pe*6+et,z,-50,ue);pe+=1}P.needsUpdate=!0},B=[[-120,-40,.33],[128,-190,.6],[-136,-260,1],[118,-345,1]].map(([D,ge,z],ue)=>{const Me=Gu(ue%2===0?12571903:16769712,0,1.3),we=new Dn(13,.8,230,18,1,!0).translate(0,115,0),pe=we.attributes.uv;for(let et=0;et<pe.count;et+=1)pe.setY(et,1-pe.getY(et));const De=new ot(we,Me.material);return De.position.set(D,24,ge),De.renderOrder=2,De.frustumCulled=!1,e.add(De),{mesh:De,light:Me,need:z,phase:ue*1.7}});let X=0,A=0,W=14;const Y={moon:o,signal:0,flash:0,party:0,update(D,ge,z,ue,Me){r.uTime.value=ge,r.uPower.value+=(Me-r.uPower.value)*Math.min(1,D*.6),W-=D,W<=0&&(W=16+Math.random()*22,n.reducedMotion||(Y.flash=1,q(z),A=.34)),A=Math.max(0,A-D),N.visible=A>0,U.opacity=A>0?(.5+.5*Math.sin(A*90))*Math.min(1,A*6):0;for(const pe of B){const De=Me>=pe.need?.11:0;pe.light.strength.value+=(De-pe.light.strength.value)*Math.min(1,D*.8),pe.mesh.visible=pe.light.strength.value>.003,pe.mesh.rotation.set(Math.sin(ge*.21+pe.phase)*.42,0,Math.cos(ge*.17+pe.phase*2)*.42)}Y.flash=Math.max(0,Y.flash-D*2.2);const we=Y.flash*(.6+.4*Math.sin(ge*50));r.uFlash.value=we,c.intensity=1.7+we*1.6+Me*.25,s.position.copy(z.position),o.target.position.set(Math.round(ue.x/2)*2,Math.round(ue.y/2)*2,Math.round(ue.z/2)*2),o.position.copy(o.target.position).addScaledVector(pC,130),u.forEach((pe,De)=>{pe.position.set(ue.x,t.gas.value+(De-1)*1.3,ue.z)}),x.uEye.value.copy(z.position),X+=(Y.signal-X)*Math.min(1,D*1.6),_.strength.value=X*.3,w.opacity=X*.75,S.opacity=X*.8,M.visible=X>.01,y.visible=M.visible,C.visible=M.visible,y.quaternion.copy(z.quaternion)}};return Y}function Zv(n,e){const t=new vl(n.renderer),i=n.quality==="high"?128:64,r=t.fromScene(gC(e),.03,.1,60,{size:i}).texture;return t.dispose(),r}function gC(n){const e=new H0,t=new Kt(20,24,12),i=new Float32Array(t.attributes.position.count*3);for(let s=0;s<t.attributes.position.count;s+=1){const o=Math.min(1,Math.max(0,t.attributes.position.getY(s)/40+.5));i[s*3]=.02+o*.09,i[s*3+1]=.032+o*.13,i[s*3+2]=.04+o*.25}t.setAttribute("color",new en(i,3)),e.add(new ot(t,new Tr({side:Ln,vertexColors:!0})));const r=(s,o,a,c,l,u,g)=>{const f=new Tr;f.color.setRGB(l,u,g);const d=new ot(new Kt(c,12,8),f);d.position.set(s,o,a),e.add(d)};r(-9,10,-13,3,4,5.5,9),r(8,2,13,3,2.4,1.5,.7),r(0,-14,4,5,.1,.5,.05);for(let s=0;s<26;s+=1){const o=s/26*Math.PI*2,a=.12+n*(1.6+Math.sin(s*5.1)*1.1);r(Math.cos(o)*17,.6+Math.sin(s*3.7)*1.7,Math.sin(o)*17,.75,a,a*(s%5===0?.95:.64),a*(s%5===0?1.1:.3))}return e}const Jv=32,Qv=.25,Pf=23,Lf=27,vC=[{a:[0,1],b:[1,2],district:0,extra:!0},{a:[2,3],b:[0,3],district:1,extra:!1},{a:[0,5],b:[-2,4],district:1,extra:!1},{a:[-2,6],b:[0,6],district:2,extra:!1},{a:[0,7],b:[2,7],district:2,extra:!1},{a:[-1,8],b:[1,8],district:2,extra:!1},{a:[1,5],b:[1,3],district:1,extra:!0},{a:[-1,9],b:[1,9],district:3,extra:!0}];class yC{constructor(e,t,i,r){this.city=i,this.particles=r,this.list=[],this.toPrey=new F,this.look=new F,this.spot=new F;const s=Hn(e,"metal"),o=Hn(e,"cloth"),a=new wt({map:o,bumpMap:o,bumpScale:1.2,vertexColors:!0,roughness:.7,side:an,envMapIntensity:2.5}),c=new wt({map:s,bumpMap:s,bumpScale:1.2,vertexColors:!0,roughness:.4,metalness:.7,envMapIntensity:3}),l=$t(T_(1.75,.62,bp,Io)),u=new Dn(1,1,1,12),g=new Kt(1,14,10),f=new ni(1,1,1),d=$t([{geometry:u,color:3883080,at:[0,.55,0],scale:[.06,.9,.06]},{geometry:g,color:Ca,at:[0,-.05,0],scale:[.46,.5,.46]},{geometry:u,color:3883080,at:[0,-.05,0],scale:[.5,.12,.5]},{geometry:f,color:bp,at:[0,.1,-.75],scale:[.05,.5,.6]},{geometry:f,color:3883080,at:[.55,-.1,0],scale:[.5,.06,.1]},{geometry:f,color:3883080,at:[-.55,-.1,0],scale:[.5,.06,.1]},{geometry:g,color:Io,at:[.85,-.1,0],scale:[.14,.14,.14]},{geometry:g,color:Io,at:[-.85,-.1,0],scale:[.14,.14,.14]}]),m=new us(Math.tan(Qv)*Lf,Lf,24,1,!0).translate(0,-Lf/2,0).rotateX(-Math.PI/2),x=new rs({map:Gs(e),color:16773324,transparent:!0,opacity:.7,blending:gn,depthWrite:!1});for(const v of vC){const h=b=>new F(b[0]*sn,24+b[1]*4.4+17,Ji(b[1])),p=new hi,_=new ot(l,a);_.position.y=1.2;const M=new ot(d,c);_.castShadow=!0,M.castShadow=!0;const E=new wt({color:1314826,emissive:16772804,emissiveIntensity:4,roughness:.2}),w=new ot(new Kt(.2,12,8),E);w.position.set(0,-.35,.28);const y=new Fs(x);y.scale.setScalar(2.6),w.add(y);const S=Gu(16770736,.2,1.5),C=new ot(m,S.material);C.renderOrder=3,C.frustumCulled=!1,p.add(_,M,w),t.add(p,C),this.list.push({district:v.district,extra:v.extra,from:h(v.a),to:h(v.b),at:new F,velocity:new F,aim:new F(0,-1,0),mind:"sweep",timer:0,lost:0,notice:0,phase:this.list.length*1.9,closest:99,group:p,top:_,shaft:C,light:S,lens:E})}this.reset(!1)}reset(e){for(const t of this.list)t.mind=t.extra&&!e?"gone":"sweep",t.at.copy(t.from).lerp(t.to,.5),t.velocity.set(0,0,0),t.aim.set(0,-1,0),t.timer=0,t.lost=0,t.notice=0,t.group.rotation.set(0,0,0),t.group.visible=t.mind!=="gone",t.shaft.visible=t.group.visible}flying(e){return e.mind!=="falling"&&e.mind!=="gone"}hunting(e){return e.mind==="lock"||e.mind==="swoop"}within(e,t){let i=null,r=t;for(const s of this.list){if(!this.flying(s))continue;const o=s.at.distanceTo(e);o<r&&(r=o,i=s)}return i}down(e,t,i=!1){this.flying(e)&&(e.mind="falling",e.timer=0,e.velocity.multiplyScalar(.3),this.particles.burst(e.at.x,e.at.y,e.at.z,34,8,.7,.2,2.6,1.3,.5,-8),t.downed(e,i))}update(e,t,i,r,s){for(const o of this.list){if(o.mind==="gone")continue;const a=this.spot.copy(i.position);a.y+=1.1,this.toPrey.copy(a).sub(o.at);const c=this.toPrey.length(),l=c<170;if(o.group.visible=l,o.shaft.visible=l&&o.mind!=="falling",!l)continue;this.toPrey.multiplyScalar(1/Math.max(.01,c));const u=Math.acos(gt(this.toPrey.dot(o.aim),-1,1)),g=o.mind==="sweep"?Jv:Jv*1.3,f=c<g&&(o.mind!=="sweep"||u<Qv)&&this.city.solids.clear(o.at.x,o.at.y-.4,o.at.z,a.x,a.y,a.z)>.98;let d=3;if(o.mind==="sweep"){const v=.5+.5*Math.sin(t*.16+o.phase);this.look.copy(o.from).lerp(o.to,v),this.look.y+=Math.sin(t*.9+o.phase)*.9,o.velocity.copy(this.look.sub(o.at)).multiplyScalar(.8),o.velocity.length()>9&&o.velocity.setLength(9);const h=t*.62+o.phase*2;this.look.set(Math.cos(h)*.85,-1,Math.sin(h)*.85).normalize(),o.notice=gt(o.notice+(f?e*1.6*r:-e*.4),0,1),o.notice>.3&&f&&this.look.copy(this.toPrey),o.notice>=1&&(o.mind="lock",o.timer=1.7/r,o.lost=0,s.spotted(o))}else if(o.mind==="lock")this.look.copy(this.toPrey),d=7,o.timer-=e,o.lost=f?0:o.lost+e,o.velocity.x+=(this.toPrey.x*(c-13)*1.2-o.velocity.x)*Math.min(1,e*2),o.velocity.z+=(this.toPrey.z*(c-13)*1.2-o.velocity.z)*Math.min(1,e*2),o.velocity.y+=(gt(a.y+7-o.at.y,-8,8)-o.velocity.y)*Math.min(1,e*2),o.velocity.length()>13&&o.velocity.setLength(13),o.lost>2.4?(o.mind="climb",o.timer=1.2,o.notice=0):o.timer<=0&&f&&(o.mind="swoop",o.timer=1.35,o.closest=99,o.velocity.copy(this.toPrey).multiplyScalar(Pf),s.diving(o));else if(o.mind==="swoop"){this.look.copy(o.velocity).normalize(),d=12,o.timer-=e,c>5&&(this.toPrey.multiplyScalar(Pf),o.velocity.lerp(this.toPrey,Math.min(1,e*2.2*r)),o.velocity.setLength(Pf)),o.closest=Math.min(o.closest,c);const v=o.at.x+o.velocity.x*e,h=o.at.y+o.velocity.y*e,p=o.at.z+o.velocity.z*e;if(c<1.65)s.struck(o),o.mind="climb",o.timer=2.6,o.closest=99,o.velocity.set(-o.velocity.x*.3,9,-o.velocity.z*.3);else if(this.city.solids.clear(o.at.x,o.at.y,o.at.z,v,h,p,.5)<1){o.closest<6&&s.dodged(o),this.down(o,s,!0);continue}else(o.timer<=0||c>7&&o.closest<5)&&(o.closest<4.2&&s.dodged(o),o.mind="climb",o.timer=2.2);this.particles.emit({x:o.at.x,y:o.at.y+.6,z:o.at.z,vx:0,vy:.4,vz:0,life:.5,size:.5,r:.7,g:.16,b:.08})}else if(o.mind==="climb")this.look.set(this.toPrey.x,-.6,this.toPrey.z).normalize(),o.timer-=e,o.velocity.x*=Math.max(0,1-e*1.5),o.velocity.z*=Math.max(0,1-e*1.5),o.velocity.y+=(gt(o.from.y-o.at.y,-6,9)-o.velocity.y)*Math.min(1,e*3),o.timer<=0&&(o.notice=.35,o.mind="sweep");else{o.timer+=e,o.velocity.y-=20*e,o.group.rotation.z+=e*5,o.group.rotation.x+=e*3,Math.random()<e*40&&this.particles.emit({x:o.at.x,y:o.at.y,z:o.at.z,vx:0,vy:1,vz:0,life:.9,size:.8,r:.5,g:.2,b:.08});const v=this.city.solids.floor(o.at.x,o.at.z,o.at.y+.4);if(o.at.y+o.velocity.y*e<=v+.4||o.timer>5){this.particles.burst(o.at.x,v+.6,o.at.z,40,9,.8,.26,2.4,1.1,.35,-10),o.mind="gone",o.group.visible=!1;continue}}o.at.addScaledVector(o.velocity,e),o.aim.lerp(this.look,Math.min(1,e*d)).normalize(),o.group.position.copy(o.at);const m=this.hunting(o);if(o.mind!=="falling"){o.group.rotation.set(gt(o.velocity.z*.03,-.6,.6),Math.atan2(o.aim.x,o.aim.z),gt(-o.velocity.x*.03,-.6,.6)),o.shaft.position.copy(o.at),o.shaft.position.y-=.35,o.shaft.lookAt(this.look.copy(o.shaft.position).add(o.aim));const v=o.mind==="lock"?.6+.4*Math.sign(Math.sin(t*(o.timer<.7?34:15))):1;o.light.color.value.setHex(m?16738376:o.notice>.05?16757854:16770736);const h=o.aim.dot(this.spot.copy(i.position).setY(i.position.y+1.5).sub(o.at).normalize());o.light.strength.value=(m?.3*v:.2)*(h>.9?.32:1),o.lens.emissive.setHex(m?16734776:16772804)}o.top.rotation.y+=e*(m?26:11);const x=o.mind==="swoop"?.55:1;o.top.scale.x+=(x-o.top.scale.x)*Math.min(1,e*9),o.top.scale.z=o.top.scale.x,o.top.scale.y=1+(1-o.top.scale.x)*1.6}}}const xC=4,_C=4.2,MC=1.1,SC=2.4,wC=2.9,EC=36,xa=3,TC=2.6,If=4,bC=[.2,.22,.24,.5],jv=18,AC=.075,RC=.16,CC=.4,PC=.08,e1=1,Nf=1.5,Df=1,t1=1,LC=1,IC=[17,21,24],NC=[["bruiser","bruiser"],["bruiser","doorman","gunman"],["bruiser","doorman","gunman","bruiser"]],n1=[[],["bruiser","bruiser"],["doorman","gunman","bruiser"]],DC=.034,UC=19,FC=2.2,OC=11,zC=6,kC=2.6,BC=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function HC(n){const e=new H0,t=new Kn(62,16/9,.1,900);n.renderer.toneMappingExposure=1.42;const i=Zv(n,0);let r=null;e.environment=i,e.environmentIntensity=.5;const s=LR(n,e),o=JR(n,e,s),a=mC(n,e,s.uniforms,o.lamp),c=new Ap(n.quality==="low"?800:2400);e.add(c.points);const l=new YR(n,e,s,c),u=new IR(n,e,s,c),g=new NR(n,e,s.solids,c),f=new yC(n,e,s,c),d=new OR(n,e,s,c),m=dC(n,e),x=new jR,v=KR(n,e),h=fR(n),p=new fC(s),_=kR(n,e,s),M=ZR(n,e,s,c,L=>h.play("flutter",He(L),Oe(L))),E=s.start,w=new F,y=new F,S=new F,C=new F,b=new F,P=new F,k=new Ce;let U=0,N=.12,q=6,V=0,B=0,X=0,A=1,W=1,Y=1,D=0,ge=0,z=1,ue=0,Me=0,we=0,pe=0,De=0,et=xa,Ye=0,te=0,Ee=0,Z=0,de=0,ie=0,se=0,oe=!1,Ae=!1,be=!1,je=!1,We=!1,J=0,O=!1,Pe=!1,Ie=0;const Ze=new Set;let fe=-1,at=0,_e=!1,qe=!1,I=0,T=0,j=null;const Se=new F,ve=new Map;let Ne=0,ze=!1,me=null;const xe=new F;let Fe="keyboard",H=0,ye="";const le=L=>{n.reducedMotion||(V=Math.max(V,L))},He=L=>gt(1.15-L.distanceTo(p.body.position)/55,0,1),Oe=L=>{const K=L.x-t.position.x,ee=L.z-t.position.z;return(K*Math.cos(U)-ee*Math.sin(U))/(Math.hypot(K,ee)||1)},G=(L,K)=>h.play(L,He(K),Oe(K)),ne=(L,K,ee)=>Fe==="touch"?K:Fe==="gamepad"?ee:L,Te=L=>oe||ue>0||p.rolling>0?!1:(z=Math.max(0,z-L*W),ue=.9,Me=1,h.play("hurt"),le(.35),x.chain>1&&(h.play("break"),x.broken()),m.flash(S.copy(p.body.position).setY(p.body.position.y+1.6),16730672,90),!0),Q=L=>{j={words:L,age:0}},Re=(L,K,ee)=>{x.earn(K),D+=Math.round(ee*x.chain*A),Q(L),h.play("skim",.9)},$e=(L,K,ee=6)=>Ze.has(L)||Ie>0?!1:(Ze.add(L),n.hud.say(K,ee),Ie=ee+.6,!0),Le=(L,K)=>{n.hud.say(L,K),Ie=Math.max(Ie,K)},ut={hurt(L,K,ee){if(!Te(L))return!1;Se.set(K,p.body.position.y+1,ee);const ce=p.body.position,ke=Math.hypot(ce.x-K,ce.z-ee)||1;return p.motion==="ground"&&(p.body.velocity.x+=(ce.x-K)/ke*7,p.body.velocity.z+=(ce.z-ee)/ke*7),c.burst(ce.x,ce.y+1.2,ce.z,10,4,.3,.2,2,.6,.4),!0},sound:G,downed(L,K){de+=1,m.flash(S.copy(L.body.position).setY(L.body.position.y+1.8),16767392,110),n.reducedMotion||(T=.09),K?(ie+=1,Re("Unseen",.2,150)):(x.trickle(.06),D+=Math.round(100*x.chain*A))},blocked(L){const K=p.body.position,ee=L.body.position;if(m.flash(S.set(ee.x,ee.y+1.6,ee.z),16773312,60),Math.hypot(ee.x-K.x,ee.z-K.z)<4){const ce=Math.hypot(ee.x-K.x,ee.z-K.z)||1;p.body.velocity.x=-((ee.x-K.x)/ce)*7,p.body.velocity.z=-((ee.z-K.z)/ce)*7}le(.15),$e("door",`The door stops blows from the front. Let the doorman charge past, drop on him, or pulse him with ${ne("E","Power","X")}.`,7)},wrecked(){if(fe<0)return;at=Math.max(0,at-DC),le(.12),Q("Generator hit");const L=o.generators[fe];m.flash(S.set(L.roof.x,L.roof.y+3,L.roof.z),16742970,80),$e("wreck","They are breaking the generator. Knock them off it.",5)}},At=(L,K)=>{if(u.pop(L),G("pop",L.at),se+=1,K){const ee=p.body.position;Te(RC)&&(Se.copy(L.at),we=2.2,h.play("laugh",.8)),p.motion!=="ground"&&p.body.velocity.multiplyScalar(.72),P.copy(ee).sub(L.at).normalize(),p.body.velocity.addScaledVector(P,3)}else D+=Math.round(25*x.chain*A);m.flash(L.at,9240426,60),l.gas(L.at,5,ut)},Rt={spotted(L){G("whirr",L.at),l.rouse(p.body.position,24),$e("whirl","A whirligig has you in its light and is waking the crews. Break its view, or knock it down.",6)},diving(L){G("swoop",L.at),$e("swoop",`It is coming down at you. ${ne("Shift","Roll","B")} rolls out of the way.`,5)},struck(L){Te(.15)&&(Se.copy(L.at),p.bounce(2),p.body.velocity.addScaledVector(L.velocity,.25))},dodged(){oe||Re("Dodged",.15,80)},downed(L,K){G("crash",L.at),m.flash(L.at,16754784,160),K||(D+=Math.round(150*x.chain*A)),x.trickle(.12)}},Lt={arrived(){Le("The Calliope. Its boilers are shuttered while it plays. Keep moving, and burst the humbugs before they reach you.",6)},vents(L){if(!L){G("clang",d.at);return}h.play("steam",Math.max(.5,He(d.at)),Oe(d.at)),$e("vent",`It is letting off steam. ${ne("Left mouse or F","Strike","Right trigger")} at the open boilers, or fly into one.`,5.5)},dropped(L){G("chute",L)},burst(L,K){G("pop",L),m.flash(L,16747088,60),K&&Te(.13)?(Se.copy(L),we=1.4):K||(D+=Math.round(20*x.chain*A))},broke(L,K){h.play("boiler"),le(.35),n.reducedMotion||(T=.14),m.flash(K,16752720,320),Re("Boiler broken",.3,400),L>0&&Le(L===1?"One boiler left, and it is angrier.":"Two boilers left.",4)},fell(){h.play("topple"),a.flash=n.reducedMotion?0:1,le(.5),Ee=jv,z=Math.min(1,z+.25),Le("The Calliope is going down, and the gas with it. The Bat-Signal is yours: get to the lamp.",7)}},yn=()=>{const L=p.body.position;if(!x.spend()){h.play("empty"),Q(`Charge ${Math.floor(x.charge*100)}% of ${Ss*100}%`);return}S.set(L.x,L.y+1.1,L.z),m.fire(S),m.flash(S,8176895,260),h.play("pulse"),le(.22),pe=1;let K=l.daze(L,pr);for(const ee of f.list)f.flying(ee)&&ee.at.distanceTo(L)<pr+4&&(f.down(ee,Rt),K+=1);for(const ee of d.humbugs)ee.life>0&&ee.at.distanceTo(L)<pr&&(d.burst(ee,!1,Lt),K+=1);for(const ee of u.list)!ee.popped&&ee.at.distanceTo(L)<pr*.7&&ee.at.distanceTo(L)>3&&At(ee,!1);for(const ee of d.boilers)d.open&&ee.health>0&&ee.at.distanceTo(L)<pr+4&&d.hit(ee,1,Lt);Q(K>0?`Pulse caught ${K}`:"Pulse"),K>0&&$e("dazed","Dazed crews go down in one blow.",4)},Un={jumped(){h.play("jump");const L=p.body.position;c.burst(L.x,L.y+.1,L.z,8,2.4,.35,.3,.12,.15,.2)},landed(L){const K=p.body.position;if(h.play("land",gt(L/20,.25,1)),L>9){le(gt(L/90,.08,.3)),c.burst(K.x,K.y+.15,K.z,14,3.5,.5,.35,.16,.18,.22);const ee=l.within(K,2.4);ee&&(l.hit(ee,2,K.x,K.z,ut),le(.25),Q("Drop"),x.trickle(.1))}},opened(){h.play("cape");const L=p.body.position,K=p.body.velocity;for(let ee=0;ee<14;ee+=1)c.emit({x:L.x+(Math.random()-.5)*3.4,y:L.y+1.2,z:L.z+(Math.random()-.5)*3.4,vx:-K.x*.2,vy:3+Math.random()*3,vz:-K.z*.2,life:.3,size:.07,r:.2,g:.26,b:.38})},fired(){h.play("grapple")},caught(L){h.play("catch");const K=p.body.position;if(c.burst(K.x,K.y+.4,K.z,12,5,.35,.12,2.2,1.7,.9,-9),L){h.play("vault");const ee=p.body.position;c.burst(ee.x,ee.y,ee.z,18,5,.45,.3,.25,.32,.45)}},missed(){h.play("empty")},rolled(){h.play("gust");const L=p.body.position;p.body.grounded&&c.burst(L.x,L.y+.15,L.z,14,4,.45,.4,.13,.16,.21)}},Ci=()=>{t.getWorldDirection(b),ze=!1,me=null;let L=.2;const K=p.body.position,ee=(ce,ke,dt,lt)=>{const ct=Math.hypot(ce.x-K.x,ce.y+ke-K.y,ce.z-K.z);if(ct>EC||ct<1.5)return;P.set(ce.x,ce.y+ke,ce.z).sub(t.position).normalize();const ht=Math.acos(gt(P.dot(b),-1,1))-lt+ct*.0012;ht>=L||s.solids.clear(K.x,K.y+1.5,K.z,ce.x,ce.y+ke,ce.z)<.99||(L=ht,ze=!0,me=dt?ce:null,xe.set(ce.x,ce.y+ke,ce.z))};for(const ce of l.list)l.awake(ce)&&ee(ce.body.position,1.2,!1,.05);for(const ce of u.list)ce.popped||ee(ce.at,0,!0,0);for(const ce of f.list)f.flying(ce)&&ee(ce.at,0,!0,.09);for(const ce of d.humbugs)ce.life>0&&ee(ce.at,0,!0,d.open?-.05:.08);if(d.open)for(const ce of d.boilers)ce.health>0&&ee(ce.at,0,!0,.12)},vi=()=>{if(De>0)return;const L=p.body.position,K=p.motion==="reel"?null:l.within(L,wC);if(K){pe=1,De=.36;const ce=K.body.position;p.facing=Math.atan2(ce.x-L.x,ce.z-L.z);const ke=Math.hypot(ce.x-L.x,ce.z-L.z)||1;ke>1.2&&(p.body.velocity.x+=(ce.x-L.x)/ke*6,p.body.velocity.z+=(ce.z-L.z)/ke*6),h.play("swing"),l.hit(K,1,L.x,L.z,ut),le(.12),m.flash(S.set((ce.x+L.x)/2,L.y+1.6,(ce.z+L.z)/2),16770744,55);return}if(et<=0){h.play("empty"),De=.15;return}et-=1,pe=1,De=.26,h.play("throw"),S.set(L.x,L.y+1.5,L.z),ze?P.copy(xe):(t.getWorldDirection(b),P.copy(t.position).addScaledVector(b,40)),p.motion==="ground"&&(p.facing=Math.atan2(P.x-L.x,P.z-L.z));const ee=ze?me??xe.clone():null;g.throw(S,P,ee)},qt=L=>{for(const dt of l.list){if(!l.awake(dt))continue;const lt=dt.body.position;if(Math.hypot(L.x-lt.x,L.z-lt.z)<.75&&L.y>lt.y-.1&&L.y<lt.y+2.2)return l.hit(dt,1,L.x,L.z,ut),!0}const K=u.touching(L.x,L.y,L.z,.2);if(K)return At(K,!1),!0;const ee=f.within(L,1.5);if(ee)return f.down(ee,Rt),Q("Whirligig down"),!0;const ce=d.humbugAt(L,.4);if(ce)return d.burst(ce,!1,Lt),!0;const ke=d.boilerWithin(L,1.7);return ke?(d.hit(ke,1,Lt)?(G("thud",L),m.flash(L,16752720,120)):(G("clang",L),$e("shut","Shuttered. Wait for it to let off steam.",4)),!0):!1},tn=L=>o.breakers.filter(K=>K.district===L&&!K.thrown).length,ii=L=>{L.thrown=!0,L.charge=1,z=Math.min(1,z+PC),x.trickle(.15),D+=Math.round(150*A),m.flash(S.copy(L.at).setY(L.at.y+2),10275071,120),h.play("switch"),c.burst(L.at.x,L.at.y+1.6,L.at.z-.4,26,6,.6,.16,1.2,1.9,2.6,-9);const K=tn(L.district);Le(K>0?`Breaker closed. ${K} more in ${ao[L.district]}.`:`The breakers are closed. Crank the generator in ${ao[L.district]}.`,4)},Yn=L=>{const K=o.generators[L];fe=L,at=0,_e=!1,qe=n1[L].length===0,K.charge=1,h.play("surge"),le(.25),c.burst(K.roof.x,K.roof.y+2,K.roof.z,50,8,.8,.2,2.4,1.6,.6,-6),m.flash(S.set(K.roof.x,K.roof.y+4,K.roof.z),16760938,200);const ee=NC[L].slice();Pe&&ee.push("doorman"),l.send(K.roof,ee,ut),Le("It has caught, but it needs time to warm up. A late crew is dropping in to wreck it: hold the roof.",6)},ri=L=>{const K=o.generators[L];if(fe=-1,l.scatter(),S.set(K.roof.x,K.roof.y+5,K.roof.z),m.fire(S,16754768,90),m.flash(S,16765066,420),K.running=!0,K.charge=1,te+=1,s.power(L),z=Math.min(1,z+CC),et=xa,Ee=jv,O=!1,D+=Math.round(500*A),h.play("ignite"),le(.3),c.burst(K.roof.x,K.roof.y+2,K.roof.z,90,11,1.1,.24,2.4,1.6,.6,-6),te===o.generators.length)s.power(3),a.signal=.07,h.play("signal"),d.begin(Pe),Le("All three districts have light. The Calliope is coming down over the GCPD tower with the last of the gas. Get up there.",7);else{const ee=o.generators.findIndex(ce=>!ce.running);Le(`${ao[L]} has light, and its fans push the gas down. Next: ${ao[ee]}.`,6)}},hs=(L,K)=>{const ee=p.body.position,ce=p.body.velocity;if(P.set(ee.x,ee.y+1.55,ee.z),oe&&!Ae&&(P.y=Math.max(P.y,s.uniforms.gas.value+16)),K)w.copy(P);else{const yt=1-Math.exp(-L*(p.motion==="reel"?11:16));w.x+=(P.x-w.x)*yt,w.z+=(P.z-w.z)*yt,w.y+=(P.y-w.y)*(1-Math.exp(-L*(p.motion==="ground"?9:14)))}const ke=ce.length(),dt=p.motion==="glide"||p.motion==="reel",lt=dt?7.6:5.4,ct=N<0?N*.3:N,ht=n.reducedMotion?0:we*.05,Xe=U+Math.sin(B*3.1)*ht,It=Math.cos(ct),mt=dt?0:.55,xn=Math.sin(Xe)*It*lt+Math.cos(Xe)*mt,Dt=Math.sin(ct)*lt+.35,kt=Math.cos(Xe)*It*lt-Math.sin(Xe)*mt,dn=s.solids.clear(w.x,w.y,w.z,w.x+xn,w.y+Dt,w.z+kt,.28);q=K||dn<q?dn:q+(dn-q)*(1-Math.exp(-L*5)),t.position.set(w.x+xn*q,w.y+Dt*q,w.z+kt*q),V>.002&&(t.position.x+=(Math.random()-.5)*V,t.position.y+=(Math.random()-.5)*V,V*=Math.max(0,1-L*8)),t.rotation.set(-N+.02,Xe,(n.reducedMotion?0:p.bank*.09)+Math.sin(B*2.3)*ht*.8,"YXZ");const xi=(t.aspect<.8?74:62)+(n.reducedMotion?0:gt((ke-12)/24,0,1)*15);Math.abs(xi-t.fov)>.02&&(t.fov+=(xi-t.fov)*(K?1:1-Math.exp(-L*4)),t.updateProjectionMatrix()),t.updateMatrixWorld(!0)},Qo=L=>{const K=p.body.position,ee=p.body.velocity,ce=Math.hypot(ee.x,ee.z);Me=Math.max(0,Me-L*2.4),we=Math.max(0,we-L),pe=Math.max(0,pe-L*4.2);let ke=p.motion;if(oe&&!Ae?ke="down":je&&(ke="crank"),v.group.position.copy(K),v.group.rotation.y=p.facing,v.update(L,{mode:ke,run:p.motion==="ground"?gt(ce/Rp,0,1):0,bank:p.bank,dive:p.dive,rising:ee.y>0,dash:p.rolling>0,strike:pe,hurt:Me,time:B}),m.update(L),j&&(j.age+=L,j.age>1.7&&(j=null)),p.hooked?v.line(C.set(p.hooked.x,p.hooked.y,p.hooked.z)):v.line(null),v.shade(s.solids.floor(K.x,K.z,K.y+.3)),p.motion!=="ground"&&ee.length()>15&&!oe)for(let ht=0;ht<2;ht+=1){const Xe=2+Math.random()*3,It=Math.random()*Math.PI*2;c.emit({x:K.x+Math.cos(It)*Xe+ee.x*.25,y:K.y+1+Math.sin(It)*Xe+ee.y*.25,z:K.z+Math.cos(It+1)*Xe+ee.z*.25,vx:0,vy:0,vz:0,life:.4,size:.07,r:.35,g:.42,b:.6})}for(const ht of o.generators)(ht.running||ht.charge>.05)&&Math.random()<L*(ht.running?5:30)&&c.emit({x:ht.roof.x+1+(Math.random()-.5),y:ht.roof.y+1.8,z:ht.roof.z+(Math.random()-.5)*1.6,vx:(Math.random()-.5)*5,vy:3+Math.random()*3,vz:(Math.random()-.5)*5,life:.7,size:.12,r:2.4,g:1.5,b:.5,lift:-12});if(Math.random()<L*14){const ht=Math.random()*Math.PI*2,Xe=6+Math.random()*26;c.emit({x:K.x+Math.cos(ht)*Xe,y:s.uniforms.gas.value+.5,z:K.z+Math.sin(ht)*Xe,vx:.4,vy:1.1,vz:.2,life:3.4,size:1.6,r:.05,g:.13,b:.03})}s.update(L,B),u.update(B,t.position),o.update(L,B,a.signal,K);const dt=o.generators.map(ht=>ht.running);_.update(L,B,o.breakers,dt),M.update(L,B,{at:K,speed:ee.length(),powered:[...dt,te===3],feet:l.list.filter(ht=>ht.figure.group.visible).map(ht=>({at:ht.body.position,floor:ht.roof.y}))});const lt=`${te}`;if(lt!==ye&&(ye=lt,te>0&&!r&&(r=Zv(n,.7)),e.environment=te>0&&r?r:i,e.environmentIntensity=.5+te*.05),a.party>0&&(a.party-=L,H-=L,H<=0)){H=.24+Math.random()*.3;const ht=U+(Math.random()-.5)*1.5,Xe=42+Math.random()*34,It=t.position.x-Math.sin(ht)*Xe,mt=t.position.z-Math.cos(ht)*Xe,xn=t.position.y+Xe*(.12+Math.random()*.3),[Dt,kt,dn]=[[2.6,1.5,.5],[.6,1.5,2.8],[2.6,.6,.7],[2.2,2,1.6]][Math.floor(Math.random()*4)];c.burst(It,xn,mt,80,24,2,1.5,Dt*.6,kt*.6,dn*.6,-6),c.burst(It,xn,mt,6,2,.35,3,Dt,kt,dn),h.play("rocket",.5+Math.random()*.3,Math.random()*1.6-.8)}const ct=a.flash;a.update(L,B,t,K,te/3),a.flash>ct+.5&&h.play("thunder",.8),n.renderer.getDrawingBufferSize(k),c.update(L,k.y,t.fov)},Rr=L=>{const K=p.body.position;let ee=0;for(const ct of l.list)l.hunting(ct)&&(ee=Math.max(ee,gt(1.4-ct.body.position.distanceTo(K)/34,0,1)));for(const ct of f.list)f.hunting(ct)&&(ee=Math.max(ee,gt(1.4-ct.at.distanceTo(K)/40,0,.8)));const ce=oe||!d.flying?0:(d.mind==="vent"?.12:1)*gt(1.5-d.at.distanceTo(K)/90,.15,1),ke=oe?0:fe>=0?.75:d.flying?.7:0;let dt=0;for(const ct of o.generators)ct.running&&(dt=Math.max(dt,gt(1-Math.hypot(ct.roof.x-K.x,ct.roof.y-K.y,ct.roof.z-K.z)/24,0,1)));const lt=p.motion==="ground"||oe?0:gt(p.body.velocity.length()/34,0,1);h.update(L,{air:lt,danger:oe?0:ee,gas:gt(1-(K.y-s.uniforms.gas.value)/14,0,1),hum:dt,organ:ce,push:ke,health:z,woozy:Math.max(Z,Math.min(1,we)),stage:te,over:oe,won:Ae})},bl=()=>[{label:"Time",value:BC(X)},{label:"Districts lit",value:`${te} of 3`},{label:"Goons downed",value:`${de}, ${ie} unseen`},{label:"Best chain",value:`x${x.best}`},{label:"Balloons burst",value:String(se)}],jo=(L,K,ee)=>{oe||(oe=!0,z=0,h.crank(0),h.play(ee),ee!=="lose"&&h.play("lose"),p.release(),n.end({won:!1,title:L,reason:K,results:bl()}))},Al=L=>{if(Ie=Math.max(0,Ie-L),Ie>0)return;const K=p.body.position;if(X>4&&$e("line",`Aim at a ledge until the gold ring shows, then use the line: ${ne("right mouse or G","Grapple","left trigger")}.`)||X>9&&$e("glide",`Jump off a roof and hold ${ne("Space","Jump","A")} to glide. Look down to dive, up to climb.`)||p.motion==="reel"&&Ze.has("glide")&&$e("vault",`Hold ${ne("Space","Jump","A")} as the line pulls you in and you vault high over the ledge.`)||fe>=0)return;const ee=l.within(K,16);ee&&!l.hunting(ee)&&$e("unseen",`Stay out of the torchlight and a goon goes down in one blow: ${ne("left mouse or F","Strike","right trigger")}. From afar it throws a batarang.`,6.5)||X>24&&p.motion==="glide"&&$e("skim","Glide close past balloons, or low over the gas, to fill your charge. Do not touch them.",6)||x.charge>=Ss&&X>32&&$e("pulse",`Your charge is ready. ${ne("E","Power","X")} lets go a pulse that dazes everyone near, and Strike while cranking spends it to jump-start a generator.`,7)},dh=L=>{const K=p.body.position,ee=p.body.velocity.length();for(const[ke,dt]of ve)dt-L<=0?ve.delete(ke):ve.set(ke,dt-L);if(p.motion!=="glide"&&p.motion!=="air"){Ne=0;return}if(ee<OC)return;for(const ke of u.list){if(ke.popped||ve.has(ke))continue;const dt=Math.hypot(ke.at.x-K.x,ke.at.y-K.y-1,ke.at.z-K.z)-ke.size;if(!(dt>FC||dt<.65)&&!((ke.at.x-K.x)*p.body.velocity.x+(ke.at.z-K.z)*p.body.velocity.z>0)){ve.set(ke,5),Re("Close pass",.13,40),c.burst(K.x,K.y+1,K.z,10,5,.4,.16,.5,1.1,2.2);break}}const ce=K.y-s.uniforms.gas.value;ce>0&&ce<zC&&p.motion==="glide"?(x.trickle(L*.2),Ne+=L,Ne>.8&&(Ne=-.6,Re("Riding the gas",.05,40)),c.emit({x:K.x+(Math.random()-.5)*2,y:s.uniforms.gas.value+1,z:K.z+(Math.random()-.5)*2,vx:0,vy:3,vz:0,life:.8,size:.7,r:.2,g:.6,b:.14})):Ne=Math.min(0,Ne+L)};let Wi=null;const Rl=$R(),yi=new Ce;let R="";const $=L=>{if(n.quality==="low"){L.render(e,t);return}if(L.getDrawingBufferSize(yi),!Wi){const ee=new Wn(yi.x,yi.y,{type:Vn,samples:n.quality==="high"?4:2});Wi=new oR(L,ee),Wi.addPass(new aR(e,t)),Wi.addPass(new qo(new Ce(yi.x/2,yi.y/2),.5,.62,.9)),Wi.addPass(new cR),Wi.addPass(Rl.pass)}const K=`${yi.x}x${yi.y}`;K!==R&&(R=K,Wi.setSize(yi.x,yi.y)),Rl.set(B,Math.min(1,Math.max(Z*.8,we*.6)),Me,te/3,n.reducedMotion),Wi.render()},he=L=>{const K=[];for(const ee of f.list){if(!f.flying(ee)||ee.at.distanceTo(L)>60)continue;const ce=f.hunting(ee);(ce||ee.notice>.05)&&K.push({at:ee.at.clone().setY(ee.at.y+1.9),sure:ee.notice,hunting:ce})}for(const ee of l.list){const ce=ee.body.position;if(!l.awake(ee)||ce.distanceTo(L)>45)continue;const ke=l.hunting(ee);(ke||ee.notice>.05)&&K.push({at:ce.clone().setY(ce.y+2.4),sure:ee.notice,hunting:ke})}return K},re=o.generators.map(L=>({at:new F(L.roof.x,L.roof.y+3.6,L.roof.z),kind:"generator"})),ae=o.breakers.map(L=>({at:new F(L.at.x,L.at.y+2.6,L.at.z),kind:"breaker"})),Ge=[],nt={at:o.lamp.clone().add(new F(0,2,0)),kind:"signal"},Ve={at:new F,kind:"boss"},Je={scene:e,camera:t,render:$,player:p,city:s,machines:o,goons:l,balloons:u,whirligigs:f,calliope:d,nerve:x,start(L){Pe=L.difficulty==="knight",A=Pe?1.25:1,W=Pe?1.35:1,Y=Pe?1.2:1,s.reset(),o.reset(),l.reset(),u.reset(),g.clear(),c.clear(),f.reset(Pe),d.reset(),m.clear(),x.reset(Pe?.2:.4),ve.clear(),Ze.clear(),fe=-1,at=0,_e=!1,I=0,T=0,j=null,Ne=0,ze=!1,a.signal=0,a.party=0,M.reset(),s.uniforms.gas.value=If,p.reset(E.x,E.y,E.z+5),U=0,N=.12,X=0,D=0,ge=0,z=1,ue=0,Me=0,we=0,pe=0,De=0,V=0,et=xa,Ye=0,te=0,Ee=0,Z=0,de=0,ie=0,se=0,oe=!1,Ae=!1,be=!1,je=!1,We=!1,O=!1,Ie=4.5,h.crank(0),hs(0,!0),n.hud.say("Gotham is dark and the Joker is laughing. Close the two breakers in the Narrows, then crank the generator.",5)},update(L,K){if(oe)return;Fe=K.device,X+=L,T>0&&(T-=L,L*=.25),B+=L,x.update(L),ue=Math.max(0,ue-L),De=Math.max(0,De-L);const ee=p.body.position,ce=p.body.velocity;X>.35&&(U-=gt(K.look.x,-.6,.6),N=gt(N-gt(K.look.y,-.45,.45),-.85,1.15));let ke=-1;o.generators.forEach((st,Fn)=>{!st.running&&Math.hypot(st.roof.x-ee.x,st.roof.z-ee.z)<_C&&Math.abs(ee.y-st.roof.y)<2.6&&(ke=Fn)});const dt=ke>=0&&ke!==fe&&tn(ke)===0;if(be=dt&&K.held("use")&&p.motion==="ground"&&p.rolling<=0&&Me<.5,ke>=0){const st=o.generators[ke];be&&(st.charge=Math.min(1,st.charge+L/xC),ce.x*=Math.max(0,1-L*14),ce.z*=Math.max(0,1-L*14),p.facing+=er(p.facing,Math.atan2(st.roof.x-ee.x,st.roof.z-ee.z))*Math.min(1,L*10),!We&&st.charge>.2&&(We=!0,l.alarm(st.roof,ut)),K.pressed("primary")&&(S.set(st.roof.x,st.roof.y+2.4,st.roof.z),x.spend()?(st.charge=Math.min(1,st.charge+.6),h.play("zap"),Q("Jump-start"),m.flash(S,8176895,200),c.burst(S.x,S.y,S.z,40,8,.6,.18,.6,1.3,2.8,-8)):(h.play("empty"),Q("Not enough charge"))),st.charge>=1&&(Yn(ke),be=!1,We=!1))}else We=!1;o.generators.forEach((st,Fn)=>{!st.running&&Fn!==fe&&!(be&&Fn===ke)&&(st.charge=Math.max(0,st.charge-L*.14))});let lt=null;for(const st of o.breakers)!st.thrown&&st.at.distanceTo(ee)<SC&&(lt=st);const ct=lt!==null&&K.held("use")&&p.motion==="ground"&&p.rolling<=0&&Me<.5;for(const st of o.breakers)!st.thrown&&!(ct&&st===lt)&&(st.charge=Math.max(0,st.charge-L*2));if(lt&&ct&&(lt.charge=Math.min(1,lt.charge+L/MC),ce.x*=Math.max(0,1-L*14),ce.z*=Math.max(0,1-L*14),p.facing+=er(p.facing,Math.PI)*Math.min(1,L*10),lt.charge>=1&&(ii(lt),lt=null)),fe>=0){const st=o.generators[fe];_e=Math.hypot(st.roof.x-ee.x,st.roof.z-ee.z)>UC||Math.abs(ee.y-st.roof.y)>14,_e||(at=Math.min(1,at+L/IC[fe])),!_e&&qe&&l.lateLeft===0&&at>.25&&(at=Math.min(1,at+L*.12)),!qe&&at>=.5&&(qe=!0,l.send(st.roof,n1[fe],ut),Le("Half warm, and more of them on the way down.",4)),Math.random()<L*(4+at*22)&&c.emit({x:st.roof.x+(Math.random()-.5)*3,y:st.roof.y+2.2,z:st.roof.z+(Math.random()-.5)*2,vx:(Math.random()-.5)*4,vy:4+at*4,vz:(Math.random()-.5)*4,life:.8,size:.13,r:2.4,g:1.6,b:.6,lift:-9}),at>=1&&ri(fe)}if(K.pressed("use")&&!dt&&!lt&&I<=0&&yn(),h.crank(fe>=0?.35+at*.65:be?o.generators[ke].charge+.02:lt&&ct?lt.charge*.5+.02:0),je=be||lt!==null&&ct,p.update(L,K,U,N,t,je?0:we>0?.75:1,Un),p.motion==="ground"&&Math.hypot(ce.x,ce.z)>2&&(J-=L*Math.hypot(ce.x,ce.z),J<=0&&(J=2.5,h.play("step"))),I>0&&(U+=er(U,-.22)*Math.min(1,L*2.6),N+=(-.42-N)*Math.min(1,L*2.6)),hs(L,!1),et<xa?(Ye+=L,Ye>=TC&&(Ye=0,et+=1,h.play("refill",.8))):Ye=0,Ci(),K.pressed("primary")&&!je&&I<=0&&vi(),g.update(L,qt),(p.motion==="glide"||p.motion==="air")&&ce.length()>12){const st=f.within(S.set(ee.x,ee.y+.8,ee.z),2.3);st&&st.mind!=="swoop"&&(f.down(st,Rt),p.bounce(12),pe=1,Re("Kicked down",.2,100),le(.25));const Fn=d.boilerWithin(S,2.7);Fn&&(d.hit(Fn,2,Lt)?(pe=1,Q("Boiler kicked")):G("clang",Fn.at),p.bounce(13),le(.25))}if(p.motion==="glide"||p.motion==="air"&&ce.length()>12){const st=l.within(ee,1.5);st&&(l.hit(st,2,ee.x-ce.x,ee.z-ce.z,ut),le(.25),ce.multiplyScalar(.6),ce.y=5,p.motion="air",pe=1,Q("Dive kick"),x.trickle(.12))}const ht={position:ee,velocity:ce,grounded:p.body.grounded},Xe=A*(1+te*.06);l.update(L,B,ht,Xe,1,ut),f.update(L,B,ht,Xe,Rt),d.update(L,B,ht,Lt),dh(L);const It=u.touching(ee.x,ee.y+1,ee.z,.65);It&&At(It,!0);const mt=s.uniforms.gas,xn=Math.min(Ee,L*5);Ee-=xn,mt.value=Math.max(If,mt.value-xn),xn<=0&&d.mind!=="falling"&&d.mind!=="gone"&&(mt.value+=bC[te]*Y*L);const Dt=mt.value-(ee.y+.7);Z=gt(Z+(Dt>0?L*2:-L*1.5),0,1),Dt>0&&!oe&&(z=Math.max(0,z-AC*W*(1+gt(Dt/6,0,2))*L)),!O&&te<3&&ee.y-mt.value<5&&p.motion==="ground"&&(O=!0,h.play("warn"),Le("The laughing gas is almost at your feet. Get higher.",4));const kt=o.generators.findIndex(st=>!st.running);Ge.length=0,Ve.at.copy(d.at).setY(d.at.y+9),kt<0?Ge.push(d.flying?Ve:nt):kt===fe||tn(kt)===0?Ge.push(re[kt]):o.breakers.forEach((st,Fn)=>{st.district===kt&&!st.thrown&&Ge.push(ae[Fn])});const dn=Ge.reduce((st,Fn)=>Math.min(st,Fn.at.distanceTo(ee)),120),xi=o.breakers.filter(st=>st.thrown).length,yt=o.breakers.length*e1+o.generators.length*(Nf+Df)+3*t1+LC,ln=te*(Nf+Df)+(fe>=0?Nf+at*Df:0)+(kt<0?(3-d.left)*t1:0);ge=Math.max(ge,Math.min(.99,(xi*e1+ln+(1-dn/120)*.6)/yt)),Al(L),I<=0&&te===3&&d.left===0&&!d.flying&&z>0&&Math.hypot(o.lamp.x-ee.x,o.lamp.z-ee.z)<5&&Math.abs(ee.y-s.signal.y)<4&&(I=kC,ue=99,ge=1,a.signal=1,D+=Math.round((1e3+Math.max(0,600-X)*4+z*500)*A),h.play("win"),a.party=14,m.fire(S.copy(o.lamp),16767370,110),h.play("ignite",.7),m.flash(S.copy(o.lamp).setY(o.lamp.y+2),16773312,420),c.burst(o.lamp.x,o.lamp.y+1,o.lamp.z,60,9,1.2,.22,2.4,2,1.1,-4)),I>0&&(I-=L,z=Math.max(z,.01),I<=0&&(Ae=!0,oe=!0,h.crank(0))),Qo(L),Rr(L);const Qt=n.hud,Nt=kt>=0?tn(kt):0;Qt.objective(I>0||Ae?"The Bat-Signal is lit":kt<0?d.mind==="arrive"?"Climb to the GCPD tower":d.flying?`Break the Calliope's boilers: ${d.left} left`:"Reach the Bat-Signal":kt===fe?_e?"Go back and hold the generator roof":`Hold the roof: ${Math.floor(at*100)}%`:Nt>0?`${ao[kt]}: close ${Nt} breaker${Nt>1?"s":""}`:`${ao[kt]}: crank the generator`),Qt.meter("health","Health",z),Qt.meter("gas","Gas",gt(1-(ee.y-mt.value)/30,0,1)),Qt.meter("charge",x.charge>=Ss?"Charge: ready":"Charge",x.charge),Qt.counter("batarangs","Batarangs",String(et)),Qt.counter("lit","Districts lit",`${te}/3`),Qt.counter("score","Score",String(D));const nn={camera:t,from:ee,markers:Ge,ledge:p.aim&&p.motion!=="reel"?C.set(p.aim.x,p.aim.y,p.aim.z):null,mark:ze?xe:null,note:j,chain:x.chain,fuse:x.fuse,blow:Me>0?Se:null,eyes:he(ee),dial:lt?{at:y.copy(lt.at).setY(lt.at.y+2.4).clone(),charge:lt.charge,words:ne("Hold E to close the breaker","Hold Power","Hold X to close the breaker")}:ke<0?null:ke===fe?{at:re[ke].at,charge:at,words:"Warming up. Keep them off it"}:dt?{at:re[ke].at,charge:o.generators[ke].charge,words:be&&x.charge>=Ss?ne("Click or F: jump-start","Strike: jump-start","Right trigger: jump-start"):ne("Hold E to crank","Hold Power","Hold X to crank")}:{at:re[ke].at,charge:0,words:`Close ${tn(ke)} breaker${tn(ke)>1?"s":""} first`},health:z,hurt:Me,gas:Z,time:B,calm:n.reducedMotion,graded:n.quality!=="low"};iC(Qt.canvas,Qt.layout(),nn),Ae?n.end({won:!0,title:"Gotham has its lights back",reason:"Three districts burn bright, the Calliope is scrap in the street, and the Bat-Signal is on the clouds.",results:bl()}):ee.y<1.6&&I<=0?jo("The street took you","You fell between the towers. Keep a ledge in reach, or open the cape before you need it.","fall"):z<=0&&jo(Z>.4?"The last laugh":"The Joker wins the night",Z>.4?"The laughing gas climbed over you. Keep moving up, and light a district to drive it down.":"His goons and his balloons wore you down before the lights came back.","lose")},idle(L){B+=L,be=!1,je=!1,U+=L*.06,N+=(.1-N)*Math.min(1,L),p.aim=null,!p.body.grounded&&!(oe&&p.body.position.y<3)?(p.motion="air",p.body.velocity.x*=Math.max(0,1-L*3),p.body.velocity.z*=Math.max(0,1-L*3),p.body.velocity.y-=22*L,s.solids.move(p.body,L),p.body.position.y<0&&(p.body.position.y=0,p.body.grounded=!0)):(p.motion="ground",p.body.velocity.set(0,0,0)),hs(L,!1);const K={position:P.set(0,-200,0).clone(),velocity:p.body.velocity,grounded:!0};l.update(L,B,K,1,0,ut),d.update(L,B,K,Lt),f.update(L,B,{position:p.body.position.clone().setY(p.body.position.y-90),velocity:p.body.velocity,grounded:!0},1,Rt),g.update(L,()=>!1),Qo(L),Rr(L),nC(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(D)),progress:ge,health:z,stats:{runSpeed:Rp,glideSpeed:Cp,grappleRange:P_,maxBatarangs:xa,batarangs:et,blowDamage:1,rollCooldown:L_,hitsToFall:Math.ceil(1/(.17*W)),districtsLit:te,charge:Math.round(x.charge*100),pulseCost:Ss*100,pulseRange:pr,chain:x.chain}}}};return s.uniforms.gas.value=If,p.reset(E.x,E.y+.75,E.z-E.hd+.2),U=.55,N=.1,hs(0,!0),Je}const GC={title:"Gotham Blackout",tagline:"Three generators. One signal. No light but yours.",briefing:"The Joker has cut the power, and his laughing gas is climbing the towers. In each of three districts close the breakers, crank the generator and hold its roof until the lights come on. Then bring down his airship, the Calliope, and reach the Bat-Signal.",theme:{accent:"#ffd15c",ink:"#eef2fa",surface:"#0a0f1a"},actions:{primary:"Strike",secondary:"Grapple",jump:"Jump",dash:"Roll",use:"Power"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"vigilante",label:"Vigilante"},{id:"knight",label:"Dark Knight"}]}],setup:HC},VC=["primary","secondary","jump","dash","use"],i1=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],r1={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Ic={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},WC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Uf=56,XC=.16;class qC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,c=Math.min(a,Uf);this.stickVector={x:s/a*(c/Uf),y:-o/a*(c/Uf)};const l=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-l.left,y:this.stickOrigin.y-l.top,dx:s/a*c,dy:o/a*c})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Ic[m]&&a.add(Ic[m]);for(const m of this.tapped)Ic[m]&&a.add(Ic[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let c=[];try{typeof navigator.getGamepads=="function"&&(c=navigator.getGamepads())}catch{}let l=!1;for(const m of c){if(!m||!m.connected)continue;const x=E=>Math.abs(m.axes[E]??0)>XC?m.axes[E]:0,v=x(0),h=x(1),p=x(2),_=x(3);let M=v!==0||h!==0||p!==0||_!==0;i+=v,r-=h,s+=p*2.6*e,o-=_*1.8*e;for(const[E,w]of Object.entries(WC))(f=m.buttons[Number(E)])!=null&&f.pressed&&(a.add(w),M=!0);(d=m.buttons[9])!=null&&d.pressed&&(l=!0),M&&(this.device="gamepad")}l&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=l;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const g=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*g,y:o*g*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const YC=[],Ff={items:YC},s1=Ff==null?void 0:Ff.items,em=(Array.isArray(s1)?s1:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),$C=new Set(em.map(n=>n.id)),o1=em.some(n=>n.kind==="coin"),Nc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},KC={low:1,medium:1.5,high:2},ZC={low:1e6,medium:16e5,high:16e5},Pp=new Set,zn=n=>(n&&Pp.size<4e3&&Pp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Pp],writable:!1,configurable:!1});function Ke(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function JC(n,e){var Oe;await tM();let t={...Nc},i={},r=0;try{const G=JSON.parse(En.loadSaved()||"{}");if(G&&typeof G=="object"){const ne=G.settings||{};t={volume:typeof ne.volume=="number"?Math.min(1,Math.max(0,ne.volume)):Nc.volume,sensitivity:typeof ne.sensitivity=="number"?Math.min(3,Math.max(.2,ne.sensitivity)):Nc.sensitivity,invertY:ne.invertY===!0,quality:["low","medium","high"].includes(ne.quality)?ne.quality:Nc.quality,reducedMotion:typeof ne.reducedMotion=="boolean"?ne.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},G.store&&typeof G.store=="object"&&(i=G.store),typeof G.best=="number"&&Number.isFinite(G.best)&&(r=Math.max(0,Math.floor(G.best)))}}catch{}const s=()=>En.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),c=o.has("still"),l=Ke("canvas",{id:"toki-view",tabindex:0}),u=Ke("canvas",{id:"toki-hud-canvas"}),g=Ke("div",{class:"toki-objective"}),f=Ke("div",{class:"toki-meters"}),d=Ke("div",{class:"toki-counters"}),m=Ke("div",{class:"toki-say",role:"status"}),x=Ke("div",{class:"toki-crosshair",hidden:!0}),v=Ke("div",{class:"toki-say-room"},[m]),h=Ke("div",{id:"toki-hud"},[g,f,d,v,x]),p=Ke("div",{class:"toki-safe"}),_=Ke("div",{class:"toki-stick",hidden:!0},[Ke("div",{class:"toki-knob"})]),M=Ke("div",{class:"toki-touch-buttons",hidden:!0}),E=Ke("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>We()}),w=Ke("div",{id:"toki-screen",hidden:!0}),y=Ke("div",{id:"toki-shell"},[l,u,h,_,M,E,w,p]);y.style.setProperty("--accent",n.theme.accent),y.style.setProperty("--ink",n.theme.ink),y.style.setProperty("--surface",n.theme.surface),e.replaceChildren(y),document.title=n.title;const S=new tR({canvas:l,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=wx,S.toneMapping=ah,S.info.autoReset=!1;let C=1,b=0,P=!1;const k=()=>{const G=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ne=Math.sqrt(ZC[t.quality]/G),Te=Math.min(window.devicePixelRatio||1,KC[t.quality],ne)*C;Math.abs(Te-S.getPixelRatio())>.01&&S.setPixelRatio(Te)};k();const U=new AudioContext,N=U.createGain(),q=U.createAnalyser();q.fftSize=512,N.gain.value=t.volume,N.connect(q),q.connect(U.destination);const V=new Float32Array(q.fftSize);let B=0;const X=new Map,A=new Map;let W=0,Y=null,D=!1;const ge=[],z=()=>{const G=y.getBoundingClientRect(),ne=e.clientWidth||1,Te=e.clientHeight||1,Q=Yn=>{const ri=Yn.getBoundingClientRect();return ri.width<1||ri.height<1?null:Object.freeze({left:Math.floor(ri.left-G.left),top:Math.floor(ri.top-G.top),right:Math.ceil(ri.right-G.left),bottom:Math.ceil(ri.bottom-G.top)})},Re=window.getComputedStyle(p),$e=Yn=>Math.max(0,Math.round(parseFloat(Yn)||0)),Le=Object.freeze({top:$e(Re.paddingTop),right:$e(Re.paddingRight),bottom:$e(Re.paddingBottom),left:$e(Re.paddingLeft)}),ut=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),At=Q(g),Rt=Q(f),Lt=Q(d),yn=Q(v),Un=Q(M),Ci=Q(E);let vi=Le.left,qt=Le.top,tn=ne-Le.right,ii=Te-Le.bottom;for(const Yn of[At,Ci,Lt,Rt,yn])Yn&&(Yn.top+Yn.bottom<Te?qt=Math.max(qt,Yn.bottom):ii=Math.min(ii,Yn.top));return Un&&Un.top<ii&&Un.bottom>qt&&((Un.left-vi)*(ii-qt)>=(tn-vi)*(Un.top-qt)?tn=Math.min(tn,Un.left):ii=Un.top),tn=Math.max(vi,tn),ii=Math.max(qt,ii),Object.freeze({width:ne,height:Te,shape:ut==="upright"||ut==="short"?ut:"wide",touch:!E.hidden,inset:Le,objective:At,meters:Rt,counters:Lt,say:yn,actions:Un,pause:Ci,free:Object.freeze({left:vi,top:qt,right:tn,bottom:ii})})},ue={layout(){return Y??(Y=z())},onLayout(G){typeof G=="function"&&ge.length<8&&ge.push(G)},objective(G){g.textContent!==G&&(Y=null),g.textContent=zn(G),g.hidden=!G},meter(G,ne,Te){let Q=X.get(G);if(Te===null){Q==null||Q.row.remove(),X.delete(G),Y=null;return}if(!Q){Y=null;const Re=Ke("div",{class:"toki-meter-fill"}),$e=Ke("div",{class:"toki-meter"},[Ke("span",{text:zn(ne)}),Ke("div",{class:"toki-meter-track"},[Re])]);f.append($e),Q={row:$e,fill:Re},X.set(G,Q)}Q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,Te))*100)}%`},counter(G,ne,Te){let Q=A.get(G);if(Te===null){Q==null||Q.row.remove(),A.delete(G),Y=null;return}if(!Q){Y=null;const Re=Ke("strong"),$e=Ke("div",{class:"toki-counter"},[Ke("span",{text:zn(ne)}),Re]);d.append($e),Q={row:$e,value:Re},A.set(G,Q)}Q.value.textContent!==Te&&((Q.value.textContent||"").length!==Te.length&&(Y=null),Q.value.textContent=zn(Te))},say(G,ne=4){m.textContent=zn(G),m.hidden=!G,Y=null,window.clearTimeout(W),G&&(W=window.setTimeout(()=>{m.hidden=!0,Y=null},ne*1e3))},crosshair(G){x.hidden=!G},canvas:u},Me=()=>{var G;ue.objective("");for(const ne of[...X.keys()])ue.meter(ne,"",null);for(const ne of[...A.keys()])ue.counter(ne,"",null);ue.say(""),ue.crosshair(!1),(G=u.getContext("2d"))==null||G.clearRect(0,0,u.width,u.height)};let we=a?"preview":"title",pe=!1,De={title:"",reason:"",results:[],newBest:!1};const et=(G,ne)=>typeof G=="string"||typeof G=="number"?String(G).replace(/\s+/g," ").trim().slice(0,ne):"",Ye={renderer:S,audio:{ctx:U,out:N},hud:ue,owns:G=>$C.has(G)&&En.owns(G),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(G,ne){const Te=document.createElement("canvas");return Te.width=Math.max(1,Math.min(4096,Math.floor(G))),Te.height=Math.max(1,Math.min(4096,Math.floor(ne))),Te},end(G){if(we!=="playing")return;we="ended",pe=!!(G!=null&&G.won),Ee.releaseAll(),ie();const ne=Math.max(0,Math.floor(se.snapshot().score||0)),Te=(Array.isArray(G==null?void 0:G.results)?G.results:[]).slice(0,6).map(Re=>({label:et(Re==null?void 0:Re.label,24),value:et(Re==null?void 0:Re.value,24)})).filter(Re=>Re.label&&Re.value),Q=ne>r;Q&&(r=ne,s()),De={title:et(G==null?void 0:G.title,40),reason:et(G==null?void 0:G.reason,160),results:Te,newBest:Q},En.gameOver(ne,pe),Se("ended")},store:{get:G=>i[G],set(G,ne){G.length>32||Object.keys(i).length>=16&&!(G in i)||(i[G]=typeof ne=="string"?ne.slice(0,120):ne,s())}}};if(a){const G=(o.get("preview")||"").split(",").filter(Boolean);En.setOwnedForPreview(G),h.hidden=!0;const ne=new H0;ne.background=new tt(1645345),ne.add(new h_(14673663,2105898,1.1));const Te=new Sp(16777215,2.4);Te.position.set(3,5,4),Te.castShadow=!0,ne.add(Te);const Q=new Sp(10467327,1.2);Q.position.set(-4,2,-3),ne.add(Q);const Re=new ot(new wl(1.6,48),new wt({color:2369070,roughness:.9}));Re.rotation.x=-Math.PI/2,Re.receiveShadow=!0,ne.add(Re);const $e=n.preview?n.preview(Ye,G):new hi,Le=new cs().setFromObject($e),ut=Le.getSize(new F),At=Le.getCenter(new F),Rt=1.5/Math.max(ut.x,ut.y,ut.z,.001),Lt=new hi;$e.position.sub(At),Lt.add($e),Lt.scale.setScalar(Rt),Lt.position.y=ut.y*Rt/2+.02,ne.add(Lt);const yn=new Kn(38,1,.1,50);yn.position.set(2.1,1.5,2.6),yn.lookAt(0,.7,0);const Un=()=>{const qt=e.clientWidth||1,tn=e.clientHeight||1;S.setSize(qt,tn,!1),yn.aspect=qt/tn,yn.updateProjectionMatrix()};new ResizeObserver(Un).observe(e),Un();let Ci=0;const vi=qt=>{c||(Lt.rotation.y=qt*6e-4),S.info.reset(),S.render(ne,yn),Ci+=1,En.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ci,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Fc,audioPeak:0,camera:[yn.position.x,yn.position.y,yn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ci===3&&En.ready(),window.requestAnimationFrame(vi)};window.requestAnimationFrame(vi);return}const te=VC.filter(G=>typeof n.actions[G]=="string"),Ee=new qC({surface:l,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{we==="playing"?We():we==="paused"&&Ie==="pause"&&J()},onTouch:()=>{Ze=!0,fe()},onStick:G=>{_.hidden=!G,G&&(_.style.left=`${G.x}px`,_.style.top=`${G.y}px`,_.firstElementChild.style.transform=`translate(${G.dx}px, ${G.dy}px)`)}});for(const G of te){const ne=Ke("button",{type:"button",class:`toki-touch toki-touch-${G}`,text:zn(n.actions[G])}),Te=Q=>Re=>{Re.preventDefault(),Ee.setTouchAction(G,Q)};ne.addEventListener("pointerdown",Te(!0));for(const Q of["pointerup","pointercancel","pointerleave"])ne.addEventListener(Q,Te(!1));M.append(ne)}let Z=!1;const de=()=>{var G;if(Ee.device==="keyboard")try{const ne=l.requestPointerLock();(G=ne==null?void 0:ne.catch)==null||G.call(ne,()=>{})}catch{}},ie=()=>{document.pointerLockElement&&document.exitPointerLock(),Z=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===l?Z=!0:Z&&we==="playing"&&(Z=!1,We())}),document.addEventListener("visibilitychange",()=>{document.hidden&&we==="playing"&&We()}),l.addEventListener("pointerdown",G=>{window.focus(),we==="playing"&&G.pointerType==="mouse"&&de()});const se=n.setup(Ye),oe={};for(const G of n.options||[])oe[G.id]=((Oe=G.choices[0])==null?void 0:Oe.id)??"";let Ae=0,be=0;const je=()=>{Me(),Ee.releaseAll(),se.start({...oe}),Ae=0,be=0,B=0,we="playing",Se(null),U.resume(),En.gameplayStart(),de(),P=!1,b=0},We=()=>{we==="playing"&&(we="paused",Ee.releaseAll(),ie(),U.suspend(),Se("pause"))},J=()=>{we==="paused"&&(we="playing",Se(null),U.resume(),de())},O=()=>{Me(),we="title",U.resume(),Se("title")};En.onPause(()=>We()),En.onContinue(()=>{we!=="ended"||pe||!o1||!se.resume||(Ee.releaseAll(),se.resume(),we="playing",Se(null),U.resume())}),window.addEventListener("keydown",G=>{G.code!=="Enter"||G.repeat||Ie!=="title"&&Ie!=="ended"&&Ie!=="pause"||(G.preventDefault(),Ie==="pause"?J():je())});const Pe=G=>{var ne;G&&(window.parent===window||(ne=navigator.userActivation)!=null&&ne.hasBeenActive)&&G.focus({preventScroll:!0})};let Ie=null,Ze=!1;function fe(){const G=Ze&&Ie===null;M.hidden===G&&(Y=null,D=!0),M.hidden=!G,E.hidden=!G}let at="title";const _e=(G,ne,Te,Q=!1)=>Ke("button",{id:G,type:"button",class:Q?"toki-button toki-primary":"toki-button",text:ne,onclick:Te}),qe=(G,ne,Te,Q)=>Ke("div",{class:"toki-field"},[Ke("span",{class:"toki-label",text:G}),Ke("div",{class:"toki-segmented",role:"group","aria-label":G},ne.map(Re=>Ke("button",{type:"button",class:"toki-segment","aria-pressed":String(Te()===Re.id),text:Re.label,onclick:()=>{Q(Re.id),Se(Ie)}})))]),I=(G,ne,Te,Q,Re,$e)=>{const Le=Ke("input",{type:"range",min:ne,max:Te,step:Q,value:Re,"aria-label":G,oninput:()=>{$e(Number(Le.value)),s()}});return Ke("label",{class:"toki-field"},[Ke("span",{class:"toki-label",text:G}),Le])},T=(G,ne,Te)=>{const Q=Ke("input",{type:"checkbox","aria-label":G,oninput:()=>{Te(Q.checked),s()}});return Q.checked=ne,Ke("label",{class:"toki-field toki-toggle"},[Ke("span",{class:"toki-label",text:G}),Q])},j=()=>em.length>0&&En.hasStore()?_e("toki-store","Store",()=>En.openStore()):null;function Se(G){if(Ie=G,fe(),w.hidden=G===null,w.dataset.screen=G??"",h.hidden=we!=="playing"&&we!=="paused",Y=null,G===null){w.replaceChildren(),Pe(l);return}let ne;if(G==="title")ne=Ke("div",{class:"toki-panel toki-title"},[Ke("h1",{text:zn(n.title)}),Ke("p",{class:"toki-tagline",text:zn(n.tagline)}),Ke("p",{class:"toki-briefing",text:zn(n.briefing)}),...(n.options||[]).map(Te=>qe(zn(Te.label),Te.choices.map(Q=>({id:Q.id,label:zn(Q.label)})),()=>oe[Te.id],Q=>{oe[Te.id]=Q})),Ke("div",{class:"toki-row"},[_e("toki-play","Play",je,!0),j(),_e("toki-settings","Settings",()=>{at="title",Se("settings")}),_e("toki-controls","Controls",()=>{at="title",Se("controls")})])]);else if(G==="pause")ne=Ke("div",{class:"toki-panel"},[Ke("h2",{text:"Paused"}),Ke("div",{class:"toki-column"},[_e("toki-resume","Resume",J,!0),j(),_e("toki-settings","Settings",()=>{at="pause",Se("settings")}),_e("toki-controls","Controls",()=>{at="pause",Se("controls")}),_e("toki-restart","Restart",je),_e("toki-title","Quit to title",O)])]);else if(G==="ended"){const Te=Math.max(0,Math.floor(se.snapshot().score||0)),Q=Re=>Re.toLocaleString("en-US");ne=Ke("div",{class:`toki-panel toki-ended ${pe?"toki-won":"toki-lost"}`},[Ke("p",{class:"toki-tagline",text:pe?"Run complete":"Run over"}),Ke("h2",{text:zn(De.title)||(pe?"You made it":"Not this time")}),De.reason?Ke("p",{class:"toki-briefing",text:zn(De.reason)}):null,Ke("div",{class:"toki-scoreline"},[Ke("div",{class:"toki-score"},[Ke("span",{class:"toki-label",text:"Score"}),Ke("strong",{text:Q(Te)})]),Ke("div",{class:"toki-score toki-best"},[Ke("span",{class:"toki-label",text:De.newBest?"New best":"Best"}),Ke("strong",{text:Q(Math.max(r,Te))})])]),De.results.length?Ke("dl",{class:"toki-results"},De.results.flatMap(Re=>[Ke("dt",{text:zn(Re.label)}),Ke("dd",{text:zn(Re.value)})])):null,Ke("div",{class:"toki-row"},[_e("toki-again","Play again",je,!0),!pe&&o1&&se.resume&&En.hasContinue()?_e("toki-continue","Continue",()=>En.offerContinue()):null,j(),_e("toki-title","Title",O)])])}else if(G==="settings")ne=Ke("div",{class:"toki-panel"},[Ke("h2",{text:"Settings"}),I("Volume",0,1,.05,t.volume,Te=>{t.volume=Te,N.gain.value=Te}),I("Look sensitivity",.2,3,.1,t.sensitivity,Te=>{t.sensitivity=Te}),T("Invert look up and down",t.invertY,Te=>{t.invertY=Te}),qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,Te=>{t.quality=Te,S.shadowMap.enabled=Te!=="low",C=1,P=!1,b=0,k(),s()}),T("Reduce motion",t.reducedMotion,Te=>{t.reducedMotion=Te}),Ke("div",{class:"toki-row"},[_e("toki-back","Back",()=>Se(at),!0)])]);else{const Te=[["Move",i1[0][1],"Left stick"],["Look",i1[1][1],"Right stick"],...te.map(Q=>[n.actions[Q],r1[Q].keyboard,r1[Q].controller]),["Pause","Esc or P","Start"]];ne=Ke("div",{class:"toki-panel"},[Ke("h2",{text:"Controls"}),Ke("table",{class:"toki-table"},[Ke("thead",{},[Ke("tr",{},[Ke("th",{text:""}),Ke("th",{text:"Keyboard and mouse"}),Ke("th",{text:"Controller"})])]),Ke("tbody",{},Te.map(([Q,Re,$e])=>Ke("tr",{},[Ke("th",{text:Q}),Ke("td",{text:Re}),Ke("td",{text:$e})])))]),Ke("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ke("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ke("div",{class:"toki-row"},[_e("toki-back","Back",()=>Se(at),!0)])])}w.replaceChildren(ne),w.scrollTop=0,Pe(ne.querySelector(".toki-primary"))}const ve=()=>{var Te;const G=e.clientWidth||1,ne=e.clientHeight||1;k(),S.setSize(G,ne,!1),se.camera.aspect=G/ne,se.camera.updateProjectionMatrix(),u.width=G,u.height=ne,Y=null,D=!0,(Te=se.resize)==null||Te.call(se,G,ne)};new ResizeObserver(ve).observe(e),ve();const Ne=new F,ze=new F;let me=Fc;const xe=()=>{const G=se.scene,ne={...Fc,environment:G.environment!==null,fog:G.fog!==null,post:typeof se.render=="function"};return G.traverseVisible(Te=>{if(Te instanceof El){ne.lights+=1,Te.castShadow&&(ne.shadowLights+=1);return}if(!(Te instanceof ot))return;ne.meshes+=1,Te.castShadow&&(ne.casters+=1);const Q=Array.isArray(Te.material)?Te.material[0]:Te.material;Q&&(Q instanceof wt?(ne.lit+=1,(Q.map||Q.bumpMap||Q.normalMap||Q.roughnessMap)&&(ne.textured+=1),(Q.bumpMap||Q.normalMap)&&(ne.relief+=1),(ne.environment||Q.envMap)&&(ne.reflecting+=1)):Q instanceof J2||Q instanceof Z2||Q instanceof ev?(ne.lit+=1,(Q.map||Q.bumpMap||Q.normalMap)&&(ne.textured+=1),(Q.bumpMap||Q.normalMap)&&(ne.relief+=1),!(Q instanceof ev)&&Q.envMap&&(ne.reflecting+=1)):Q instanceof Tr?ne.unlit+=1:ne.custom+=1)}),ne},Fe=[];let H=performance.now(),ye=0,le=0;const He=G=>{var At;const ne=(G-H)/1e3;H=G;const Te=Math.min(Math.max(ne,0),1/20);if(le+=1,D){D=!1;const Rt=ue.layout();for(const Lt of ge)Lt(Rt)}we==="playing"?(Ee.beginFrame(Te),se.update(Te,Ee),Ae+=1,be+=Te):(we==="title"||we==="ended")&&((At=se.idle)==null||At.call(se,Te)),S.info.reset(),se.render?se.render(S):S.render(se.scene,se.camera);const Q=ne>.25;we!=="paused"&&!Q&&(Fe.push(ne),Fe.length>90&&Fe.shift());const Re=Fe.reduce((Rt,Lt)=>Rt+Lt,0)/Math.max(1,Fe.length),$e=Re>0?1/Re:0;if(le%6===0&&U.state==="running"){q.getFloatTimeDomainData(V);let Rt=0;for(let Lt=0;Lt<V.length;Lt+=1)Rt+=V[Lt]*V[Lt];B=Math.max(B,Math.sqrt(Rt/V.length))}if(Q)ye=0;else if(we!=="paused"&&Fe.length>=45&&!P){if(b>0)$e<b*1.1&&(P=!0,C=1,k(),Fe.length=0),b=0,ye=0;else if(ye=$e<50?ye+ne:0,ye>1.5&&C>.5){const Rt=C===1;Rt&&(b=$e),C=Math.max(.5,C*(Rt?.7:.85)),k(),ye=0,Fe.length=0}}(le===2||le%60===0)&&(me=xe());const Le=se.snapshot();se.camera.getWorldPosition(ze),se.camera.getWorldDirection(Ne);const ut={phase:we,score:Math.max(0,Math.floor(Le.score||0)),progress:Math.min(1,Math.max(0,Le.progress||0)),health:Math.min(1,Math.max(0,Le.health??1)),stats:Le.stats||{},tick:Ae,runSeconds:be,fps:$e,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:me,audioPeak:B,camera:[ze.x,ze.y,ze.z],yaw:Math.atan2(Ne.x,Ne.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ne.y))),device:Ee.device};En.report(ut),le===2&&En.ready(),window.requestAnimationFrame(He)};Se("title"),window.requestAnimationFrame(He)}function QC(){const n=Pa.useRef(null),e=Pa.useRef(!1);return Pa.useEffect(()=>{e.current||!n.current||(e.current=!0,JC(GC,n.current))},[]),y1.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Sx(document.getElementById("root")).render(y1.jsx(QC,{}));
