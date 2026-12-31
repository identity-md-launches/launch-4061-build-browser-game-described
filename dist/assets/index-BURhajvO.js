(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Av={exports:{}},bu={},bv={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var al=Symbol.for("react.element"),Qy=Symbol.for("react.portal"),jy=Symbol.for("react.fragment"),eM=Symbol.for("react.strict_mode"),tM=Symbol.for("react.profiler"),nM=Symbol.for("react.provider"),iM=Symbol.for("react.context"),rM=Symbol.for("react.forward_ref"),sM=Symbol.for("react.suspense"),oM=Symbol.for("react.memo"),aM=Symbol.for("react.lazy"),Um=Symbol.iterator;function lM(n){return n===null||typeof n!="object"?null:(n=Um&&n[Um]||n["@@iterator"],typeof n=="function"?n:null)}var Rv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Cv=Object.assign,Pv={};function Io(n,e,t){this.props=n,this.context=e,this.refs=Pv,this.updater=t||Rv}Io.prototype.isReactComponent={};Io.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Io.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Lv(){}Lv.prototype=Io.prototype;function sp(n,e,t){this.props=n,this.context=e,this.refs=Pv,this.updater=t||Rv}var op=sp.prototype=new Lv;op.constructor=sp;Cv(op,Io.prototype);op.isPureReactComponent=!0;var Fm=Array.isArray,Iv=Object.prototype.hasOwnProperty,ap={current:null},Nv={key:!0,ref:!0,__self:!0,__source:!0};function Dv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Iv.call(e,i)&&!Nv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var c=Array(a),l=0;l<a;l++)c[l]=arguments[l+2];r.children=c}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:al,type:n,key:s,ref:o,props:r,_owner:ap.current}}function cM(n,e){return{$$typeof:al,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function lp(n){return typeof n=="object"&&n!==null&&n.$$typeof===al}function uM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Om=/\/+/g;function Ku(n,e){return typeof n=="object"&&n!==null&&n.key!=null?uM(""+n.key):e.toString(36)}function Mc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case al:case Qy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Ku(o,0):i,Fm(r)?(t="",n!=null&&(t=n.replace(Om,"$&/")+"/"),Mc(r,e,t,"",function(l){return l})):r!=null&&(lp(r)&&(r=cM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Om,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Fm(n))for(var a=0;a<n.length;a++){s=n[a];var c=i+Ku(s,a);o+=Mc(s,e,t,c,r)}else if(c=lM(n),typeof c=="function")for(n=c.call(n),a=0;!(s=n.next()).done;)s=s.value,c=i+Ku(s,a++),o+=Mc(s,e,t,c,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function xl(n,e,t){if(n==null)return n;var i=[],r=0;return Mc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function fM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var kn={current:null},Sc={transition:null},hM={ReactCurrentDispatcher:kn,ReactCurrentBatchConfig:Sc,ReactCurrentOwner:ap};function Uv(){throw Error("act(...) is not supported in production builds of React.")}ft.Children={map:xl,forEach:function(n,e,t){xl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return xl(n,function(){e++}),e},toArray:function(n){return xl(n,function(e){return e})||[]},only:function(n){if(!lp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ft.Component=Io;ft.Fragment=jy;ft.Profiler=tM;ft.PureComponent=sp;ft.StrictMode=eM;ft.Suspense=sM;ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hM;ft.act=Uv;ft.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Cv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=ap.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(c in e)Iv.call(e,c)&&!Nv.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=t;else if(1<c){a=Array(c);for(var l=0;l<c;l++)a[l]=arguments[l+2];i.children=a}return{$$typeof:al,type:n.type,key:r,ref:s,props:i,_owner:o}};ft.createContext=function(n){return n={$$typeof:iM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:nM,_context:n},n.Consumer=n};ft.createElement=Dv;ft.createFactory=function(n){var e=Dv.bind(null,n);return e.type=n,e};ft.createRef=function(){return{current:null}};ft.forwardRef=function(n){return{$$typeof:rM,render:n}};ft.isValidElement=lp;ft.lazy=function(n){return{$$typeof:aM,_payload:{_status:-1,_result:n},_init:fM}};ft.memo=function(n,e){return{$$typeof:oM,type:n,compare:e===void 0?null:e}};ft.startTransition=function(n){var e=Sc.transition;Sc.transition={};try{n()}finally{Sc.transition=e}};ft.unstable_act=Uv;ft.useCallback=function(n,e){return kn.current.useCallback(n,e)};ft.useContext=function(n){return kn.current.useContext(n)};ft.useDebugValue=function(){};ft.useDeferredValue=function(n){return kn.current.useDeferredValue(n)};ft.useEffect=function(n,e){return kn.current.useEffect(n,e)};ft.useId=function(){return kn.current.useId()};ft.useImperativeHandle=function(n,e,t){return kn.current.useImperativeHandle(n,e,t)};ft.useInsertionEffect=function(n,e){return kn.current.useInsertionEffect(n,e)};ft.useLayoutEffect=function(n,e){return kn.current.useLayoutEffect(n,e)};ft.useMemo=function(n,e){return kn.current.useMemo(n,e)};ft.useReducer=function(n,e,t){return kn.current.useReducer(n,e,t)};ft.useRef=function(n){return kn.current.useRef(n)};ft.useState=function(n){return kn.current.useState(n)};ft.useSyncExternalStore=function(n,e,t){return kn.current.useSyncExternalStore(n,e,t)};ft.useTransition=function(){return kn.current.useTransition()};ft.version="18.3.1";bv.exports=ft;var va=bv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dM=va,pM=Symbol.for("react.element"),mM=Symbol.for("react.fragment"),gM=Object.prototype.hasOwnProperty,vM=dM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,_M={key:!0,ref:!0,__self:!0,__source:!0};function Fv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)gM.call(e,i)&&!_M.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:pM,type:n,key:s,ref:o,props:r,_owner:vM.current}}bu.Fragment=mM;bu.jsx=Fv;bu.jsxs=Fv;Av.exports=bu;var Ov=Av.exports;const wc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},xM="arcade-sdk",yM="arcade-host",zv=2,hh=/^[a-z][a-z0-9-]{1,23}$/,kv=4096;let Ec={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:wc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},zm=!1,dh=new Set,ph="",mh=null,_a=!1,gh=null,la=!1,Tc="",ca=null;function os(n){window.parent!==window&&window.parent.postMessage({ns:xM,v:zv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==yM||e.v!==zv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(dh=new Set(e.owned.filter(t=>typeof t=="string"&&hh.test(t))),typeof e.saved=="string"&&e.saved.length<=kv&&(ph=e.saved),la=e.store===!0,Tc=typeof e.coin=="string"&&hh.test(e.coin)?e.coin:"",ca==null||ca(),ca=null):e.type==="continue"&&_a&&mh?(_a=!1,mh()):e.type==="pause"&&gh&&gh())});function MM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ca=()=>{window.clearTimeout(t),e()},os({type:"hello"})})}const Mn={ready(){zm||(zm=!0,os({type:"ready"}))},gameplayStart(){_a=!1,os({type:"gameplayStart"})},gameOver(n,e){_a=!e,os({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Ec=n},owns(n){return dh.has(n)},setOwnedForPreview(n){dh=new Set(n.filter(e=>hh.test(e)))},onContinue(n){mh=n},onPause(n){gh=n},hasStore(){return la},hasContinue(){return la&&Tc!==""},openStore(){la&&os({type:"store"})},offerContinue(){la&&Tc&&_a&&os({type:"store",item:Tc})},loadSaved(){return ph},save(n){n.length>kv||(ph=n,os({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Ec,stats:{...Ec.stats},camera:[...Ec.camera]}),writable:!1,configurable:!1});var Bv={exports:{}},ii={},Hv={exports:{}},Gv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(F,R){var N=F.length;F.push(R);e:for(;0<N;){var q=N-1>>>1,j=F[q];if(0<r(j,R))F[q]=R,F[N]=j,N=q;else break e}}function t(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var R=F[0],N=F.pop();if(N!==R){F[0]=N;e:for(var q=0,j=F.length,Ee=j>>>1;q<Ee;){var K=2*(q+1)-1,ge=F[K],ye=K+1,Me=F[ye];if(0>r(ge,N))ye<j&&0>r(Me,ge)?(F[q]=Me,F[ye]=N,q=ye):(F[q]=ge,F[K]=N,q=K);else if(ye<j&&0>r(Me,N))F[q]=Me,F[ye]=N,q=ye;else break e}}return R}function r(F,R){var N=F.sortIndex-R.sortIndex;return N!==0?N:F.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var c=[],l=[],f=1,d=null,u=3,p=!1,m=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(F){for(var R=t(l);R!==null;){if(R.callback===null)i(l);else if(R.startTime<=F)i(l),R.sortIndex=R.expirationTime,e(c,R);else break;R=t(l)}}function M(F){if(y=!1,x(F),!m)if(t(c)!==null)m=!0,O(E);else{var R=t(l);R!==null&&P(M,R.startTime-F)}}function E(F,R){m=!1,y&&(y=!1,h(S),S=-1),p=!0;var N=u;try{for(x(R),d=t(c);d!==null&&(!(d.expirationTime>R)||F&&!L());){var q=d.callback;if(typeof q=="function"){d.callback=null,u=d.priorityLevel;var j=q(d.expirationTime<=R);R=n.unstable_now(),typeof j=="function"?d.callback=j:d===t(c)&&i(c),x(R)}else i(c);d=t(c)}if(d!==null)var Ee=!0;else{var K=t(l);K!==null&&P(M,K.startTime-R),Ee=!1}return Ee}finally{d=null,u=N,p=!1}}var T=!1,_=null,S=-1,C=5,b=-1;function L(){return!(n.unstable_now()-b<C)}function H(){if(_!==null){var F=n.unstable_now();b=F;var R=!0;try{R=_(!0,F)}finally{R?W():(T=!1,_=null)}}else T=!1}var W;if(typeof g=="function")W=function(){g(H)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,X=D.port2;D.port1.onmessage=H,W=function(){X.postMessage(null)}}else W=function(){v(H,0)};function O(F){_=F,T||(T=!0,W())}function P(F,R){S=v(function(){F(n.unstable_now())},R)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(F){F.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,O(E))},n.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<F?Math.floor(1e3/F):5},n.unstable_getCurrentPriorityLevel=function(){return u},n.unstable_getFirstCallbackNode=function(){return t(c)},n.unstable_next=function(F){switch(u){case 1:case 2:case 3:var R=3;break;default:R=u}var N=u;u=R;try{return F()}finally{u=N}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(F,R){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var N=u;u=F;try{return R()}finally{u=N}},n.unstable_scheduleCallback=function(F,R,N){var q=n.unstable_now();switch(typeof N=="object"&&N!==null?(N=N.delay,N=typeof N=="number"&&0<N?q+N:q):N=q,F){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=N+j,F={id:f++,callback:R,priorityLevel:F,startTime:N,expirationTime:j,sortIndex:-1},N>q?(F.sortIndex=N,e(l,F),t(c)===null&&F===t(l)&&(y?(h(S),S=-1):y=!0,P(M,N-q))):(F.sortIndex=j,e(c,F),m||p||(m=!0,O(E))),F},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(F){var R=u;return function(){var N=u;u=R;try{return F.apply(this,arguments)}finally{u=N}}}})(Gv);Hv.exports=Gv;var SM=Hv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wM=va,ni=SM;function Pe(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Vv=new Set,La={};function Ts(n,e){vo(n,e),vo(n+"Capture",e)}function vo(n,e){for(La[n]=e,n=0;n<e.length;n++)Vv.add(e[n])}var lr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vh=Object.prototype.hasOwnProperty,EM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,km={},Bm={};function TM(n){return vh.call(Bm,n)?!0:vh.call(km,n)?!1:EM.test(n)?Bm[n]=!0:(km[n]=!0,!1)}function AM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function bM(n,e,t,i){if(e===null||typeof e>"u"||AM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var vn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){vn[n]=new Bn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];vn[e]=new Bn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){vn[n]=new Bn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){vn[n]=new Bn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){vn[n]=new Bn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){vn[n]=new Bn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){vn[n]=new Bn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){vn[n]=new Bn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){vn[n]=new Bn(n,5,!1,n.toLowerCase(),null,!1,!1)});var cp=/[\-:]([a-z])/g;function up(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(cp,up);vn[e]=new Bn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(cp,up);vn[e]=new Bn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(cp,up);vn[e]=new Bn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){vn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!1,!1)});vn.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){vn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!0,!0)});function fp(n,e,t,i){var r=vn.hasOwnProperty(e)?vn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(bM(e,t,r,i)&&(t=null),i||r===null?TM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var dr=wM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,yl=Symbol.for("react.element"),Ks=Symbol.for("react.portal"),Zs=Symbol.for("react.fragment"),hp=Symbol.for("react.strict_mode"),_h=Symbol.for("react.profiler"),Wv=Symbol.for("react.provider"),Xv=Symbol.for("react.context"),dp=Symbol.for("react.forward_ref"),xh=Symbol.for("react.suspense"),yh=Symbol.for("react.suspense_list"),pp=Symbol.for("react.memo"),wr=Symbol.for("react.lazy"),qv=Symbol.for("react.offscreen"),Hm=Symbol.iterator;function zo(n){return n===null||typeof n!="object"?null:(n=Hm&&n[Hm]||n["@@iterator"],typeof n=="function"?n:null)}var Ht=Object.assign,Zu;function ua(n){if(Zu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Zu=e&&e[1]||""}return`
`+Zu+n}var Ju=!1;function Qu(n,e){if(!n||Ju)return"";Ju=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(n,[],e)}else{try{e.call()}catch(l){i=l}n.call(e.prototype)}else{try{throw Error()}catch(l){i=l}n()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var r=l.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var c=`
`+r[o].replace(" at new "," at ");return n.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",n.displayName)),c}while(1<=o&&0<=a);break}}}finally{Ju=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ua(n):""}function RM(n){switch(n.tag){case 5:return ua(n.type);case 16:return ua("Lazy");case 13:return ua("Suspense");case 19:return ua("SuspenseList");case 0:case 2:case 15:return n=Qu(n.type,!1),n;case 11:return n=Qu(n.type.render,!1),n;case 1:return n=Qu(n.type,!0),n;default:return""}}function Mh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Zs:return"Fragment";case Ks:return"Portal";case _h:return"Profiler";case hp:return"StrictMode";case xh:return"Suspense";case yh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Xv:return(n.displayName||"Context")+".Consumer";case Wv:return(n._context.displayName||"Context")+".Provider";case dp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case pp:return e=n.displayName||null,e!==null?e:Mh(n.type)||"Memo";case wr:e=n._payload,n=n._init;try{return Mh(n(e))}catch{}}return null}function CM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Mh(e);case 8:return e===hp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Yv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function PM(n){var e=Yv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ml(n){n._valueTracker||(n._valueTracker=PM(n))}function $v(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Yv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Wc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Sh(n,e){var t=e.checked;return Ht({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Gm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Vr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Kv(n,e){e=e.checked,e!=null&&fp(n,"checked",e,!1)}function wh(n,e){Kv(n,e);var t=Vr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Eh(n,e.type,t):e.hasOwnProperty("defaultValue")&&Eh(n,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Vm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Eh(n,e,t){(e!=="number"||Wc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var fa=Array.isArray;function co(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Vr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Th(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Pe(91));return Ht({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Wm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Pe(92));if(fa(t)){if(1<t.length)throw Error(Pe(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Vr(t)}}function Zv(n,e){var t=Vr(e.value),i=Vr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Xm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Jv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ah(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Jv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Sl,Qv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Sl=Sl||document.createElement("div"),Sl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Sl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ia(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var xa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},LM=["Webkit","ms","Moz","O"];Object.keys(xa).forEach(function(n){LM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),xa[e]=xa[n]})});function jv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||xa.hasOwnProperty(n)&&xa[n]?(""+e).trim():e+"px"}function e_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=jv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var IM=Ht({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function bh(n,e){if(e){if(IM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Pe(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Pe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Pe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Pe(62))}}function Rh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ch=null;function mp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ph=null,uo=null,fo=null;function qm(n){if(n=ul(n)){if(typeof Ph!="function")throw Error(Pe(280));var e=n.stateNode;e&&(e=Iu(e),Ph(n.stateNode,n.type,e))}}function t_(n){uo?fo?fo.push(n):fo=[n]:uo=n}function n_(){if(uo){var n=uo,e=fo;if(fo=uo=null,qm(n),e)for(n=0;n<e.length;n++)qm(e[n])}}function i_(n,e){return n(e)}function r_(){}var ju=!1;function s_(n,e,t){if(ju)return n(e,t);ju=!0;try{return i_(n,e,t)}finally{ju=!1,(uo!==null||fo!==null)&&(r_(),n_())}}function Na(n,e){var t=n.stateNode;if(t===null)return null;var i=Iu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Pe(231,e,typeof t));return t}var Lh=!1;if(lr)try{var ko={};Object.defineProperty(ko,"passive",{get:function(){Lh=!0}}),window.addEventListener("test",ko,ko),window.removeEventListener("test",ko,ko)}catch{Lh=!1}function NM(n,e,t,i,r,s,o,a,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(t,l)}catch(f){this.onError(f)}}var ya=!1,Xc=null,qc=!1,Ih=null,DM={onError:function(n){ya=!0,Xc=n}};function UM(n,e,t,i,r,s,o,a,c){ya=!1,Xc=null,NM.apply(DM,arguments)}function FM(n,e,t,i,r,s,o,a,c){if(UM.apply(this,arguments),ya){if(ya){var l=Xc;ya=!1,Xc=null}else throw Error(Pe(198));qc||(qc=!0,Ih=l)}}function As(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function o_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Ym(n){if(As(n)!==n)throw Error(Pe(188))}function OM(n){var e=n.alternate;if(!e){if(e=As(n),e===null)throw Error(Pe(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Ym(r),n;if(s===i)return Ym(r),e;s=s.sibling}throw Error(Pe(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Pe(189))}}if(t.alternate!==i)throw Error(Pe(190))}if(t.tag!==3)throw Error(Pe(188));return t.stateNode.current===t?n:e}function a_(n){return n=OM(n),n!==null?l_(n):null}function l_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=l_(n);if(e!==null)return e;n=n.sibling}return null}var c_=ni.unstable_scheduleCallback,$m=ni.unstable_cancelCallback,zM=ni.unstable_shouldYield,kM=ni.unstable_requestPaint,Yt=ni.unstable_now,BM=ni.unstable_getCurrentPriorityLevel,gp=ni.unstable_ImmediatePriority,u_=ni.unstable_UserBlockingPriority,Yc=ni.unstable_NormalPriority,HM=ni.unstable_LowPriority,f_=ni.unstable_IdlePriority,Ru=null,zi=null;function GM(n){if(zi&&typeof zi.onCommitFiberRoot=="function")try{zi.onCommitFiberRoot(Ru,n,void 0,(n.current.flags&128)===128)}catch{}}var Ai=Math.clz32?Math.clz32:XM,VM=Math.log,WM=Math.LN2;function XM(n){return n>>>=0,n===0?32:31-(VM(n)/WM|0)|0}var wl=64,El=4194304;function ha(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function $c(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ha(a):(s&=o,s!==0&&(i=ha(s)))}else o=t&~r,o!==0?i=ha(o):s!==0&&(i=ha(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ai(e),r=1<<t,i|=n[t],e&=~r;return i}function qM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function YM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ai(s),a=1<<o,c=r[o];c===-1?(!(a&t)||a&i)&&(r[o]=qM(a,e)):c<=e&&(n.expiredLanes|=a),s&=~a}}function Nh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function h_(){var n=wl;return wl<<=1,!(wl&4194240)&&(wl=64),n}function ef(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ll(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ai(e),n[e]=t}function $M(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ai(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function vp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ai(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Rt=0;function d_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var p_,_p,m_,g_,v_,Dh=!1,Tl=[],Dr=null,Ur=null,Fr=null,Da=new Map,Ua=new Map,br=[],KM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Km(n,e){switch(n){case"focusin":case"focusout":Dr=null;break;case"dragenter":case"dragleave":Ur=null;break;case"mouseover":case"mouseout":Fr=null;break;case"pointerover":case"pointerout":Da.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ua.delete(e.pointerId)}}function Bo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ul(e),e!==null&&_p(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function ZM(n,e,t,i,r){switch(e){case"focusin":return Dr=Bo(Dr,n,e,t,i,r),!0;case"dragenter":return Ur=Bo(Ur,n,e,t,i,r),!0;case"mouseover":return Fr=Bo(Fr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Da.set(s,Bo(Da.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ua.set(s,Bo(Ua.get(s)||null,n,e,t,i,r)),!0}return!1}function __(n){var e=cs(n.target);if(e!==null){var t=As(e);if(t!==null){if(e=t.tag,e===13){if(e=o_(t),e!==null){n.blockedOn=e,v_(n.priority,function(){m_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ac(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Uh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Ch=i,t.target.dispatchEvent(i),Ch=null}else return e=ul(t),e!==null&&_p(e),n.blockedOn=t,!1;e.shift()}return!0}function Zm(n,e,t){Ac(n)&&t.delete(e)}function JM(){Dh=!1,Dr!==null&&Ac(Dr)&&(Dr=null),Ur!==null&&Ac(Ur)&&(Ur=null),Fr!==null&&Ac(Fr)&&(Fr=null),Da.forEach(Zm),Ua.forEach(Zm)}function Ho(n,e){n.blockedOn===e&&(n.blockedOn=null,Dh||(Dh=!0,ni.unstable_scheduleCallback(ni.unstable_NormalPriority,JM)))}function Fa(n){function e(r){return Ho(r,n)}if(0<Tl.length){Ho(Tl[0],n);for(var t=1;t<Tl.length;t++){var i=Tl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Dr!==null&&Ho(Dr,n),Ur!==null&&Ho(Ur,n),Fr!==null&&Ho(Fr,n),Da.forEach(e),Ua.forEach(e),t=0;t<br.length;t++)i=br[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<br.length&&(t=br[0],t.blockedOn===null);)__(t),t.blockedOn===null&&br.shift()}var ho=dr.ReactCurrentBatchConfig,Kc=!0;function QM(n,e,t,i){var r=Rt,s=ho.transition;ho.transition=null;try{Rt=1,xp(n,e,t,i)}finally{Rt=r,ho.transition=s}}function jM(n,e,t,i){var r=Rt,s=ho.transition;ho.transition=null;try{Rt=4,xp(n,e,t,i)}finally{Rt=r,ho.transition=s}}function xp(n,e,t,i){if(Kc){var r=Uh(n,e,t,i);if(r===null)ff(n,e,i,Zc,t),Km(n,i);else if(ZM(r,n,e,t,i))i.stopPropagation();else if(Km(n,i),e&4&&-1<KM.indexOf(n)){for(;r!==null;){var s=ul(r);if(s!==null&&p_(s),s=Uh(n,e,t,i),s===null&&ff(n,e,i,Zc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else ff(n,e,i,null,t)}}var Zc=null;function Uh(n,e,t,i){if(Zc=null,n=mp(i),n=cs(n),n!==null)if(e=As(n),e===null)n=null;else if(t=e.tag,t===13){if(n=o_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Zc=n,null}function x_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(BM()){case gp:return 1;case u_:return 4;case Yc:case HM:return 16;case f_:return 536870912;default:return 16}default:return 16}}var Pr=null,yp=null,bc=null;function y_(){if(bc)return bc;var n,e=yp,t=e.length,i,r="value"in Pr?Pr.value:Pr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return bc=r.slice(n,1<i?1-i:void 0)}function Rc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Al(){return!0}function Jm(){return!1}function ri(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Al:Jm,this.isPropagationStopped=Jm,this}return Ht(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),e}var No={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mp=ri(No),cl=Ht({},No,{view:0,detail:0}),eS=ri(cl),tf,nf,Go,Cu=Ht({},cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Go&&(Go&&n.type==="mousemove"?(tf=n.screenX-Go.screenX,nf=n.screenY-Go.screenY):nf=tf=0,Go=n),tf)},movementY:function(n){return"movementY"in n?n.movementY:nf}}),Qm=ri(Cu),tS=Ht({},Cu,{dataTransfer:0}),nS=ri(tS),iS=Ht({},cl,{relatedTarget:0}),rf=ri(iS),rS=Ht({},No,{animationName:0,elapsedTime:0,pseudoElement:0}),sS=ri(rS),oS=Ht({},No,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),aS=ri(oS),lS=Ht({},No,{data:0}),jm=ri(lS),cS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},uS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=fS[n])?!!e[n]:!1}function Sp(){return hS}var dS=Ht({},cl,{key:function(n){if(n.key){var e=cS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Rc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?uS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sp,charCode:function(n){return n.type==="keypress"?Rc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Rc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),pS=ri(dS),mS=Ht({},Cu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),e0=ri(mS),gS=Ht({},cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sp}),vS=ri(gS),_S=Ht({},No,{propertyName:0,elapsedTime:0,pseudoElement:0}),xS=ri(_S),yS=Ht({},Cu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),MS=ri(yS),SS=[9,13,27,32],wp=lr&&"CompositionEvent"in window,Ma=null;lr&&"documentMode"in document&&(Ma=document.documentMode);var wS=lr&&"TextEvent"in window&&!Ma,M_=lr&&(!wp||Ma&&8<Ma&&11>=Ma),t0=" ",n0=!1;function S_(n,e){switch(n){case"keyup":return SS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function w_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Js=!1;function ES(n,e){switch(n){case"compositionend":return w_(e);case"keypress":return e.which!==32?null:(n0=!0,t0);case"textInput":return n=e.data,n===t0&&n0?null:n;default:return null}}function TS(n,e){if(Js)return n==="compositionend"||!wp&&S_(n,e)?(n=y_(),bc=yp=Pr=null,Js=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return M_&&e.locale!=="ko"?null:e.data;default:return null}}var AS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function i0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!AS[n.type]:e==="textarea"}function E_(n,e,t,i){t_(i),e=Jc(e,"onChange"),0<e.length&&(t=new Mp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Sa=null,Oa=null;function bS(n){U_(n,0)}function Pu(n){var e=eo(n);if($v(e))return n}function RS(n,e){if(n==="change")return e}var T_=!1;if(lr){var sf;if(lr){var of="oninput"in document;if(!of){var r0=document.createElement("div");r0.setAttribute("oninput","return;"),of=typeof r0.oninput=="function"}sf=of}else sf=!1;T_=sf&&(!document.documentMode||9<document.documentMode)}function s0(){Sa&&(Sa.detachEvent("onpropertychange",A_),Oa=Sa=null)}function A_(n){if(n.propertyName==="value"&&Pu(Oa)){var e=[];E_(e,Oa,n,mp(n)),s_(bS,e)}}function CS(n,e,t){n==="focusin"?(s0(),Sa=e,Oa=t,Sa.attachEvent("onpropertychange",A_)):n==="focusout"&&s0()}function PS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Pu(Oa)}function LS(n,e){if(n==="click")return Pu(e)}function IS(n,e){if(n==="input"||n==="change")return Pu(e)}function NS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ci=typeof Object.is=="function"?Object.is:NS;function za(n,e){if(Ci(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!vh.call(e,r)||!Ci(n[r],e[r]))return!1}return!0}function o0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function a0(n,e){var t=o0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=o0(t)}}function b_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?b_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function R_(){for(var n=window,e=Wc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Wc(n.document)}return e}function Ep(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function DS(n){var e=R_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&b_(t.ownerDocument.documentElement,t)){if(i!==null&&Ep(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=a0(t,s);var o=a0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var US=lr&&"documentMode"in document&&11>=document.documentMode,Qs=null,Fh=null,wa=null,Oh=!1;function l0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Oh||Qs==null||Qs!==Wc(i)||(i=Qs,"selectionStart"in i&&Ep(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),wa&&za(wa,i)||(wa=i,i=Jc(Fh,"onSelect"),0<i.length&&(e=new Mp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Qs)))}function bl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var js={animationend:bl("Animation","AnimationEnd"),animationiteration:bl("Animation","AnimationIteration"),animationstart:bl("Animation","AnimationStart"),transitionend:bl("Transition","TransitionEnd")},af={},C_={};lr&&(C_=document.createElement("div").style,"AnimationEvent"in window||(delete js.animationend.animation,delete js.animationiteration.animation,delete js.animationstart.animation),"TransitionEvent"in window||delete js.transitionend.transition);function Lu(n){if(af[n])return af[n];if(!js[n])return n;var e=js[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in C_)return af[n]=e[t];return n}var P_=Lu("animationend"),L_=Lu("animationiteration"),I_=Lu("animationstart"),N_=Lu("transitionend"),D_=new Map,c0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(n,e){D_.set(n,e),Ts(e,[n])}for(var lf=0;lf<c0.length;lf++){var cf=c0[lf],FS=cf.toLowerCase(),OS=cf[0].toUpperCase()+cf.slice(1);qr(FS,"on"+OS)}qr(P_,"onAnimationEnd");qr(L_,"onAnimationIteration");qr(I_,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(N_,"onTransitionEnd");vo("onMouseEnter",["mouseout","mouseover"]);vo("onMouseLeave",["mouseout","mouseover"]);vo("onPointerEnter",["pointerout","pointerover"]);vo("onPointerLeave",["pointerout","pointerover"]);Ts("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ts("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ts("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ts("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zS=new Set("cancel close invalid load scroll toggle".split(" ").concat(da));function u0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,FM(i,e,void 0,n),n.currentTarget=null}function U_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],c=a.instance,l=a.currentTarget;if(a=a.listener,c!==s&&r.isPropagationStopped())break e;u0(r,a,l),s=c}else for(o=0;o<i.length;o++){if(a=i[o],c=a.instance,l=a.currentTarget,a=a.listener,c!==s&&r.isPropagationStopped())break e;u0(r,a,l),s=c}}}if(qc)throw n=Ih,qc=!1,Ih=null,n}function Nt(n,e){var t=e[Gh];t===void 0&&(t=e[Gh]=new Set);var i=n+"__bubble";t.has(i)||(F_(e,n,2,!1),t.add(i))}function uf(n,e,t){var i=0;e&&(i|=4),F_(t,n,i,e)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function ka(n){if(!n[Rl]){n[Rl]=!0,Vv.forEach(function(t){t!=="selectionchange"&&(zS.has(t)||uf(t,!1,n),uf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Rl]||(e[Rl]=!0,uf("selectionchange",!1,e))}}function F_(n,e,t,i){switch(x_(e)){case 1:var r=QM;break;case 4:r=jM;break;default:r=xp}t=r.bind(null,e,t,n),r=void 0,!Lh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function ff(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;o=o.return}for(;a!==null;){if(o=cs(a),o===null)return;if(c=o.tag,c===5||c===6){i=s=o;continue e}a=a.parentNode}}i=i.return}s_(function(){var l=s,f=mp(t),d=[];e:{var u=D_.get(n);if(u!==void 0){var p=Mp,m=n;switch(n){case"keypress":if(Rc(t)===0)break e;case"keydown":case"keyup":p=pS;break;case"focusin":m="focus",p=rf;break;case"focusout":m="blur",p=rf;break;case"beforeblur":case"afterblur":p=rf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=nS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=vS;break;case P_:case L_:case I_:p=sS;break;case N_:p=xS;break;case"scroll":p=eS;break;case"wheel":p=MS;break;case"copy":case"cut":case"paste":p=aS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=e0}var y=(e&4)!==0,v=!y&&n==="scroll",h=y?u!==null?u+"Capture":null:u;y=[];for(var g=l,x;g!==null;){x=g;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,h!==null&&(M=Na(g,h),M!=null&&y.push(Ba(g,M,x)))),v)break;g=g.return}0<y.length&&(u=new p(u,m,null,t,f),d.push({event:u,listeners:y}))}}if(!(e&7)){e:{if(u=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",u&&t!==Ch&&(m=t.relatedTarget||t.fromElement)&&(cs(m)||m[cr]))break e;if((p||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=l,m=m?cs(m):null,m!==null&&(v=As(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=l),p!==m)){if(y=Qm,M="onMouseLeave",h="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(y=e0,M="onPointerLeave",h="onPointerEnter",g="pointer"),v=p==null?u:eo(p),x=m==null?u:eo(m),u=new y(M,g+"leave",p,t,f),u.target=v,u.relatedTarget=x,M=null,cs(f)===l&&(y=new y(h,g+"enter",m,t,f),y.target=x,y.relatedTarget=v,M=y),v=M,p&&m)t:{for(y=p,h=m,g=0,x=y;x;x=Cs(x))g++;for(x=0,M=h;M;M=Cs(M))x++;for(;0<g-x;)y=Cs(y),g--;for(;0<x-g;)h=Cs(h),x--;for(;g--;){if(y===h||h!==null&&y===h.alternate)break t;y=Cs(y),h=Cs(h)}y=null}else y=null;p!==null&&f0(d,u,p,y,!1),m!==null&&v!==null&&f0(d,v,m,y,!0)}}e:{if(u=l?eo(l):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var E=RS;else if(i0(u))if(T_)E=IS;else{E=PS;var T=CS}else(p=u.nodeName)&&p.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(E=LS);if(E&&(E=E(n,l))){E_(d,E,t,f);break e}T&&T(n,u,l),n==="focusout"&&(T=u._wrapperState)&&T.controlled&&u.type==="number"&&Eh(u,"number",u.value)}switch(T=l?eo(l):window,n){case"focusin":(i0(T)||T.contentEditable==="true")&&(Qs=T,Fh=l,wa=null);break;case"focusout":wa=Fh=Qs=null;break;case"mousedown":Oh=!0;break;case"contextmenu":case"mouseup":case"dragend":Oh=!1,l0(d,t,f);break;case"selectionchange":if(US)break;case"keydown":case"keyup":l0(d,t,f)}var _;if(wp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Js?S_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(M_&&t.locale!=="ko"&&(Js||S!=="onCompositionStart"?S==="onCompositionEnd"&&Js&&(_=y_()):(Pr=f,yp="value"in Pr?Pr.value:Pr.textContent,Js=!0)),T=Jc(l,S),0<T.length&&(S=new jm(S,n,null,t,f),d.push({event:S,listeners:T}),_?S.data=_:(_=w_(t),_!==null&&(S.data=_)))),(_=wS?ES(n,t):TS(n,t))&&(l=Jc(l,"onBeforeInput"),0<l.length&&(f=new jm("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:l}),f.data=_))}U_(d,e)})}function Ba(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Jc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Na(n,t),s!=null&&i.unshift(Ba(n,s,r)),s=Na(n,e),s!=null&&i.push(Ba(n,s,r))),n=n.return}return i}function Cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function f0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,c=a.alternate,l=a.stateNode;if(c!==null&&c===i)break;a.tag===5&&l!==null&&(a=l,r?(c=Na(t,s),c!=null&&o.unshift(Ba(t,c,a))):r||(c=Na(t,s),c!=null&&o.push(Ba(t,c,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var kS=/\r\n?/g,BS=/\u0000|\uFFFD/g;function h0(n){return(typeof n=="string"?n:""+n).replace(kS,`
`).replace(BS,"")}function Cl(n,e,t){if(e=h0(e),h0(n)!==e&&t)throw Error(Pe(425))}function Qc(){}var zh=null,kh=null;function Bh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Hh=typeof setTimeout=="function"?setTimeout:void 0,HS=typeof clearTimeout=="function"?clearTimeout:void 0,d0=typeof Promise=="function"?Promise:void 0,GS=typeof queueMicrotask=="function"?queueMicrotask:typeof d0<"u"?function(n){return d0.resolve(null).then(n).catch(VS)}:Hh;function VS(n){setTimeout(function(){throw n})}function hf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Fa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Fa(e)}function Or(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function p0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Do=Math.random().toString(36).slice(2),Fi="__reactFiber$"+Do,Ha="__reactProps$"+Do,cr="__reactContainer$"+Do,Gh="__reactEvents$"+Do,WS="__reactListeners$"+Do,XS="__reactHandles$"+Do;function cs(n){var e=n[Fi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[cr]||t[Fi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=p0(n);n!==null;){if(t=n[Fi])return t;n=p0(n)}return e}n=t,t=n.parentNode}return null}function ul(n){return n=n[Fi]||n[cr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function eo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Pe(33))}function Iu(n){return n[Ha]||null}var Vh=[],to=-1;function Yr(n){return{current:n}}function Dt(n){0>to||(n.current=Vh[to],Vh[to]=null,to--)}function Lt(n,e){to++,Vh[to]=n.current,n.current=e}var Wr={},Cn=Yr(Wr),Xn=Yr(!1),gs=Wr;function _o(n,e){var t=n.type.contextTypes;if(!t)return Wr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function qn(n){return n=n.childContextTypes,n!=null}function jc(){Dt(Xn),Dt(Cn)}function m0(n,e,t){if(Cn.current!==Wr)throw Error(Pe(168));Lt(Cn,e),Lt(Xn,t)}function O_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Pe(108,CM(n)||"Unknown",r));return Ht({},t,i)}function eu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Wr,gs=Cn.current,Lt(Cn,n),Lt(Xn,Xn.current),!0}function g0(n,e,t){var i=n.stateNode;if(!i)throw Error(Pe(169));t?(n=O_(n,e,gs),i.__reactInternalMemoizedMergedChildContext=n,Dt(Xn),Dt(Cn),Lt(Cn,n)):Dt(Xn),Lt(Xn,t)}var er=null,Nu=!1,df=!1;function z_(n){er===null?er=[n]:er.push(n)}function qS(n){Nu=!0,z_(n)}function $r(){if(!df&&er!==null){df=!0;var n=0,e=Rt;try{var t=er;for(Rt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}er=null,Nu=!1}catch(r){throw er!==null&&(er=er.slice(n+1)),c_(gp,$r),r}finally{Rt=e,df=!1}}return null}var no=[],io=0,tu=null,nu=0,oi=[],ai=0,vs=null,nr=1,ir="";function as(n,e){no[io++]=nu,no[io++]=tu,tu=n,nu=e}function k_(n,e,t){oi[ai++]=nr,oi[ai++]=ir,oi[ai++]=vs,vs=n;var i=nr;n=ir;var r=32-Ai(i)-1;i&=~(1<<r),t+=1;var s=32-Ai(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,nr=1<<32-Ai(e)+r|t<<r|i,ir=s+n}else nr=1<<s|t<<r|i,ir=n}function Tp(n){n.return!==null&&(as(n,1),k_(n,1,0))}function Ap(n){for(;n===tu;)tu=no[--io],no[io]=null,nu=no[--io],no[io]=null;for(;n===vs;)vs=oi[--ai],oi[ai]=null,ir=oi[--ai],oi[ai]=null,nr=oi[--ai],oi[ai]=null}var ti=null,ei=null,Ut=!1,Si=null;function B_(n,e){var t=ci(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function v0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ti=n,ei=Or(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ti=n,ei=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=vs!==null?{id:nr,overflow:ir}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ci(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ti=n,ei=null,!0):!1;default:return!1}}function Wh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Xh(n){if(Ut){var e=ei;if(e){var t=e;if(!v0(n,e)){if(Wh(n))throw Error(Pe(418));e=Or(t.nextSibling);var i=ti;e&&v0(n,e)?B_(i,t):(n.flags=n.flags&-4097|2,Ut=!1,ti=n)}}else{if(Wh(n))throw Error(Pe(418));n.flags=n.flags&-4097|2,Ut=!1,ti=n}}}function _0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ti=n}function Pl(n){if(n!==ti)return!1;if(!Ut)return _0(n),Ut=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Bh(n.type,n.memoizedProps)),e&&(e=ei)){if(Wh(n))throw H_(),Error(Pe(418));for(;e;)B_(n,e),e=Or(e.nextSibling)}if(_0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Pe(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ei=Or(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ei=null}}else ei=ti?Or(n.stateNode.nextSibling):null;return!0}function H_(){for(var n=ei;n;)n=Or(n.nextSibling)}function xo(){ei=ti=null,Ut=!1}function bp(n){Si===null?Si=[n]:Si.push(n)}var YS=dr.ReactCurrentBatchConfig;function Vo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Pe(309));var i=t.stateNode}if(!i)throw Error(Pe(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Pe(284));if(!t._owner)throw Error(Pe(290,n))}return n}function Ll(n,e){throw n=Object.prototype.toString.call(e),Error(Pe(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function x0(n){var e=n._init;return e(n._payload)}function G_(n){function e(h,g){if(n){var x=h.deletions;x===null?(h.deletions=[g],h.flags|=16):x.push(g)}}function t(h,g){if(!n)return null;for(;g!==null;)e(h,g),g=g.sibling;return null}function i(h,g){for(h=new Map;g!==null;)g.key!==null?h.set(g.key,g):h.set(g.index,g),g=g.sibling;return h}function r(h,g){return h=Hr(h,g),h.index=0,h.sibling=null,h}function s(h,g,x){return h.index=x,n?(x=h.alternate,x!==null?(x=x.index,x<g?(h.flags|=2,g):x):(h.flags|=2,g)):(h.flags|=1048576,g)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,g,x,M){return g===null||g.tag!==6?(g=yf(x,h.mode,M),g.return=h,g):(g=r(g,x),g.return=h,g)}function c(h,g,x,M){var E=x.type;return E===Zs?f(h,g,x.props.children,M,x.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===wr&&x0(E)===g.type)?(M=r(g,x.props),M.ref=Vo(h,g,x),M.return=h,M):(M=Uc(x.type,x.key,x.props,null,h.mode,M),M.ref=Vo(h,g,x),M.return=h,M)}function l(h,g,x,M){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=Mf(x,h.mode,M),g.return=h,g):(g=r(g,x.children||[]),g.return=h,g)}function f(h,g,x,M,E){return g===null||g.tag!==7?(g=ps(x,h.mode,M,E),g.return=h,g):(g=r(g,x),g.return=h,g)}function d(h,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=yf(""+g,h.mode,x),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case yl:return x=Uc(g.type,g.key,g.props,null,h.mode,x),x.ref=Vo(h,null,g),x.return=h,x;case Ks:return g=Mf(g,h.mode,x),g.return=h,g;case wr:var M=g._init;return d(h,M(g._payload),x)}if(fa(g)||zo(g))return g=ps(g,h.mode,x,null),g.return=h,g;Ll(h,g)}return null}function u(h,g,x,M){var E=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(h,g,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case yl:return x.key===E?c(h,g,x,M):null;case Ks:return x.key===E?l(h,g,x,M):null;case wr:return E=x._init,u(h,g,E(x._payload),M)}if(fa(x)||zo(x))return E!==null?null:f(h,g,x,M,null);Ll(h,x)}return null}function p(h,g,x,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return h=h.get(x)||null,a(g,h,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case yl:return h=h.get(M.key===null?x:M.key)||null,c(g,h,M,E);case Ks:return h=h.get(M.key===null?x:M.key)||null,l(g,h,M,E);case wr:var T=M._init;return p(h,g,x,T(M._payload),E)}if(fa(M)||zo(M))return h=h.get(x)||null,f(g,h,M,E,null);Ll(g,M)}return null}function m(h,g,x,M){for(var E=null,T=null,_=g,S=g=0,C=null;_!==null&&S<x.length;S++){_.index>S?(C=_,_=null):C=_.sibling;var b=u(h,_,x[S],M);if(b===null){_===null&&(_=C);break}n&&_&&b.alternate===null&&e(h,_),g=s(b,g,S),T===null?E=b:T.sibling=b,T=b,_=C}if(S===x.length)return t(h,_),Ut&&as(h,S),E;if(_===null){for(;S<x.length;S++)_=d(h,x[S],M),_!==null&&(g=s(_,g,S),T===null?E=_:T.sibling=_,T=_);return Ut&&as(h,S),E}for(_=i(h,_);S<x.length;S++)C=p(_,h,S,x[S],M),C!==null&&(n&&C.alternate!==null&&_.delete(C.key===null?S:C.key),g=s(C,g,S),T===null?E=C:T.sibling=C,T=C);return n&&_.forEach(function(L){return e(h,L)}),Ut&&as(h,S),E}function y(h,g,x,M){var E=zo(x);if(typeof E!="function")throw Error(Pe(150));if(x=E.call(x),x==null)throw Error(Pe(151));for(var T=E=null,_=g,S=g=0,C=null,b=x.next();_!==null&&!b.done;S++,b=x.next()){_.index>S?(C=_,_=null):C=_.sibling;var L=u(h,_,b.value,M);if(L===null){_===null&&(_=C);break}n&&_&&L.alternate===null&&e(h,_),g=s(L,g,S),T===null?E=L:T.sibling=L,T=L,_=C}if(b.done)return t(h,_),Ut&&as(h,S),E;if(_===null){for(;!b.done;S++,b=x.next())b=d(h,b.value,M),b!==null&&(g=s(b,g,S),T===null?E=b:T.sibling=b,T=b);return Ut&&as(h,S),E}for(_=i(h,_);!b.done;S++,b=x.next())b=p(_,h,S,b.value,M),b!==null&&(n&&b.alternate!==null&&_.delete(b.key===null?S:b.key),g=s(b,g,S),T===null?E=b:T.sibling=b,T=b);return n&&_.forEach(function(H){return e(h,H)}),Ut&&as(h,S),E}function v(h,g,x,M){if(typeof x=="object"&&x!==null&&x.type===Zs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case yl:e:{for(var E=x.key,T=g;T!==null;){if(T.key===E){if(E=x.type,E===Zs){if(T.tag===7){t(h,T.sibling),g=r(T,x.props.children),g.return=h,h=g;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===wr&&x0(E)===T.type){t(h,T.sibling),g=r(T,x.props),g.ref=Vo(h,T,x),g.return=h,h=g;break e}t(h,T);break}else e(h,T);T=T.sibling}x.type===Zs?(g=ps(x.props.children,h.mode,M,x.key),g.return=h,h=g):(M=Uc(x.type,x.key,x.props,null,h.mode,M),M.ref=Vo(h,g,x),M.return=h,h=M)}return o(h);case Ks:e:{for(T=x.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(h,g.sibling),g=r(g,x.children||[]),g.return=h,h=g;break e}else{t(h,g);break}else e(h,g);g=g.sibling}g=Mf(x,h.mode,M),g.return=h,h=g}return o(h);case wr:return T=x._init,v(h,g,T(x._payload),M)}if(fa(x))return m(h,g,x,M);if(zo(x))return y(h,g,x,M);Ll(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(h,g.sibling),g=r(g,x),g.return=h,h=g):(t(h,g),g=yf(x,h.mode,M),g.return=h,h=g),o(h)):t(h,g)}return v}var yo=G_(!0),V_=G_(!1),iu=Yr(null),ru=null,ro=null,Rp=null;function Cp(){Rp=ro=ru=null}function Pp(n){var e=iu.current;Dt(iu),n._currentValue=e}function qh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function po(n,e){ru=n,Rp=ro=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Vn=!0),n.firstContext=null)}function hi(n){var e=n._currentValue;if(Rp!==n)if(n={context:n,memoizedValue:e,next:null},ro===null){if(ru===null)throw Error(Pe(308));ro=n,ru.dependencies={lanes:0,firstContext:n}}else ro=ro.next=n;return e}var us=null;function Lp(n){us===null?us=[n]:us.push(n)}function W_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Lp(e)):(t.next=r.next,r.next=t),e.interleaved=t,ur(n,i)}function ur(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Er=!1;function Ip(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function X_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function sr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function zr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,yt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ur(n,t)}return r=i.interleaved,r===null?(e.next=e,Lp(i)):(e.next=r.next,r.next=e),i.interleaved=e,ur(n,t)}function Cc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,vp(n,t)}}function y0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function su(n,e,t,i){var r=n.updateQueue;Er=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var c=a,l=c.next;c.next=null,o===null?s=l:o.next=l,o=c;var f=n.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=l:a.next=l,f.lastBaseUpdate=c))}if(s!==null){var d=r.baseState;o=0,f=l=c=null,a=s;do{var u=a.lane,p=a.eventTime;if((i&u)===u){f!==null&&(f=f.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,y=a;switch(u=e,p=t,y.tag){case 1:if(m=y.payload,typeof m=="function"){d=m.call(p,d,u);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,u=typeof m=="function"?m.call(p,d,u):m,u==null)break e;d=Ht({},d,u);break e;case 2:Er=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else p={eventTime:p,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(l=f=p,c=d):f=f.next=p,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(f===null&&(c=d),r.baseState=c,r.firstBaseUpdate=l,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);xs|=o,n.lanes=o,n.memoizedState=d}}function M0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Pe(191,r));r.call(i)}}}var fl={},ki=Yr(fl),Ga=Yr(fl),Va=Yr(fl);function fs(n){if(n===fl)throw Error(Pe(174));return n}function Np(n,e){switch(Lt(Va,e),Lt(Ga,n),Lt(ki,fl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ah(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Ah(e,n)}Dt(ki),Lt(ki,e)}function Mo(){Dt(ki),Dt(Ga),Dt(Va)}function q_(n){fs(Va.current);var e=fs(ki.current),t=Ah(e,n.type);e!==t&&(Lt(Ga,n),Lt(ki,t))}function Dp(n){Ga.current===n&&(Dt(ki),Dt(Ga))}var Ot=Yr(0);function ou(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var pf=[];function Up(){for(var n=0;n<pf.length;n++)pf[n]._workInProgressVersionPrimary=null;pf.length=0}var Pc=dr.ReactCurrentDispatcher,mf=dr.ReactCurrentBatchConfig,_s=0,Bt=null,en=null,ln=null,au=!1,Ea=!1,Wa=0,$S=0;function Sn(){throw Error(Pe(321))}function Fp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ci(n[t],e[t]))return!1;return!0}function Op(n,e,t,i,r,s){if(_s=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Pc.current=n===null||n.memoizedState===null?QS:jS,n=t(i,r),Ea){s=0;do{if(Ea=!1,Wa=0,25<=s)throw Error(Pe(301));s+=1,ln=en=null,e.updateQueue=null,Pc.current=e1,n=t(i,r)}while(Ea)}if(Pc.current=lu,e=en!==null&&en.next!==null,_s=0,ln=en=Bt=null,au=!1,e)throw Error(Pe(300));return n}function zp(){var n=Wa!==0;return Wa=0,n}function Di(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?Bt.memoizedState=ln=n:ln=ln.next=n,ln}function di(){if(en===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=en.next;var e=ln===null?Bt.memoizedState:ln.next;if(e!==null)ln=e,en=n;else{if(n===null)throw Error(Pe(310));en=n,n={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},ln===null?Bt.memoizedState=ln=n:ln=ln.next=n}return ln}function Xa(n,e){return typeof e=="function"?e(n):e}function gf(n){var e=di(),t=e.queue;if(t===null)throw Error(Pe(311));t.lastRenderedReducer=n;var i=en,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,c=null,l=s;do{var f=l.lane;if((_s&f)===f)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:n(i,l.action);else{var d={lane:f,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(a=c=d,o=i):c=c.next=d,Bt.lanes|=f,xs|=f}l=l.next}while(l!==null&&l!==s);c===null?o=i:c.next=a,Ci(i,e.memoizedState)||(Vn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Bt.lanes|=s,xs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function vf(n){var e=di(),t=e.queue;if(t===null)throw Error(Pe(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ci(s,e.memoizedState)||(Vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Y_(){}function $_(n,e){var t=Bt,i=di(),r=e(),s=!Ci(i.memoizedState,r);if(s&&(i.memoizedState=r,Vn=!0),i=i.queue,kp(J_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||ln!==null&&ln.memoizedState.tag&1){if(t.flags|=2048,qa(9,Z_.bind(null,t,i,r,e),void 0,null),un===null)throw Error(Pe(349));_s&30||K_(t,e,r)}return r}function K_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Z_(n,e,t,i){e.value=t,e.getSnapshot=i,Q_(e)&&j_(n)}function J_(n,e,t){return t(function(){Q_(e)&&j_(n)})}function Q_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ci(n,t)}catch{return!0}}function j_(n){var e=ur(n,1);e!==null&&bi(e,n,1,-1)}function S0(n){var e=Di();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:n},e.queue=n,n=n.dispatch=JS.bind(null,Bt,n),[e.memoizedState,n]}function qa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function ex(){return di().memoizedState}function Lc(n,e,t,i){var r=Di();Bt.flags|=n,r.memoizedState=qa(1|e,t,void 0,i===void 0?null:i)}function Du(n,e,t,i){var r=di();i=i===void 0?null:i;var s=void 0;if(en!==null){var o=en.memoizedState;if(s=o.destroy,i!==null&&Fp(i,o.deps)){r.memoizedState=qa(e,t,s,i);return}}Bt.flags|=n,r.memoizedState=qa(1|e,t,s,i)}function w0(n,e){return Lc(8390656,8,n,e)}function kp(n,e){return Du(2048,8,n,e)}function tx(n,e){return Du(4,2,n,e)}function nx(n,e){return Du(4,4,n,e)}function ix(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function rx(n,e,t){return t=t!=null?t.concat([n]):null,Du(4,4,ix.bind(null,e,n),t)}function Bp(){}function sx(n,e){var t=di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Fp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function ox(n,e){var t=di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Fp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function ax(n,e,t){return _s&21?(Ci(t,e)||(t=h_(),Bt.lanes|=t,xs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Vn=!0),n.memoizedState=t)}function KS(n,e){var t=Rt;Rt=t!==0&&4>t?t:4,n(!0);var i=mf.transition;mf.transition={};try{n(!1),e()}finally{Rt=t,mf.transition=i}}function lx(){return di().memoizedState}function ZS(n,e,t){var i=Br(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},cx(n))ux(e,t);else if(t=W_(n,e,t,i),t!==null){var r=Fn();bi(t,n,i,r),fx(t,e,i)}}function JS(n,e,t){var i=Br(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(cx(n))ux(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ci(a,o)){var c=e.interleaved;c===null?(r.next=r,Lp(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}t=W_(n,e,r,i),t!==null&&(r=Fn(),bi(t,n,i,r),fx(t,e,i))}}function cx(n){var e=n.alternate;return n===Bt||e!==null&&e===Bt}function ux(n,e){Ea=au=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function fx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,vp(n,t)}}var lu={readContext:hi,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},QS={readContext:hi,useCallback:function(n,e){return Di().memoizedState=[n,e===void 0?null:e],n},useContext:hi,useEffect:w0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Lc(4194308,4,ix.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Lc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Lc(4,2,n,e)},useMemo:function(n,e){var t=Di();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Di();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=ZS.bind(null,Bt,n),[i.memoizedState,n]},useRef:function(n){var e=Di();return n={current:n},e.memoizedState=n},useState:S0,useDebugValue:Bp,useDeferredValue:function(n){return Di().memoizedState=n},useTransition:function(){var n=S0(!1),e=n[0];return n=KS.bind(null,n[1]),Di().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Bt,r=Di();if(Ut){if(t===void 0)throw Error(Pe(407));t=t()}else{if(t=e(),un===null)throw Error(Pe(349));_s&30||K_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,w0(J_.bind(null,i,s,n),[n]),i.flags|=2048,qa(9,Z_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Di(),e=un.identifierPrefix;if(Ut){var t=ir,i=nr;t=(i&~(1<<32-Ai(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Wa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=$S++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},jS={readContext:hi,useCallback:sx,useContext:hi,useEffect:kp,useImperativeHandle:rx,useInsertionEffect:tx,useLayoutEffect:nx,useMemo:ox,useReducer:gf,useRef:ex,useState:function(){return gf(Xa)},useDebugValue:Bp,useDeferredValue:function(n){var e=di();return ax(e,en.memoizedState,n)},useTransition:function(){var n=gf(Xa)[0],e=di().memoizedState;return[n,e]},useMutableSource:Y_,useSyncExternalStore:$_,useId:lx,unstable_isNewReconciler:!1},e1={readContext:hi,useCallback:sx,useContext:hi,useEffect:kp,useImperativeHandle:rx,useInsertionEffect:tx,useLayoutEffect:nx,useMemo:ox,useReducer:vf,useRef:ex,useState:function(){return vf(Xa)},useDebugValue:Bp,useDeferredValue:function(n){var e=di();return en===null?e.memoizedState=n:ax(e,en.memoizedState,n)},useTransition:function(){var n=vf(Xa)[0],e=di().memoizedState;return[n,e]},useMutableSource:Y_,useSyncExternalStore:$_,useId:lx,unstable_isNewReconciler:!1};function yi(n,e){if(n&&n.defaultProps){e=Ht({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Yh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ht({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Uu={isMounted:function(n){return(n=n._reactInternals)?As(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Fn(),r=Br(n),s=sr(i,r);s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(bi(e,n,r,i),Cc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Fn(),r=Br(n),s=sr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(bi(e,n,r,i),Cc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Fn(),i=Br(n),r=sr(t,i);r.tag=2,e!=null&&(r.callback=e),e=zr(n,r,i),e!==null&&(bi(e,n,i,t),Cc(e,n,i))}};function E0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!za(t,i)||!za(r,s):!0}function hx(n,e,t){var i=!1,r=Wr,s=e.contextType;return typeof s=="object"&&s!==null?s=hi(s):(r=qn(e)?gs:Cn.current,i=e.contextTypes,s=(i=i!=null)?_o(n,r):Wr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Uu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function T0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Uu.enqueueReplaceState(e,e.state,null)}function $h(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Ip(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=hi(s):(s=qn(e)?gs:Cn.current,r.context=_o(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Yh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Uu.enqueueReplaceState(r,r.state,null),su(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function So(n,e){try{var t="",i=e;do t+=RM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function _f(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Kh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var t1=typeof WeakMap=="function"?WeakMap:Map;function dx(n,e,t){t=sr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){uu||(uu=!0,sd=i),Kh(n,e)},t}function px(n,e,t){t=sr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Kh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Kh(n,e),typeof i!="function"&&(kr===null?kr=new Set([this]):kr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function A0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new t1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=m1.bind(null,n,e,t),e.then(n,n))}function b0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function R0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=sr(-1,1),e.tag=2,zr(t,e,1))),t.lanes|=1),n)}var n1=dr.ReactCurrentOwner,Vn=!1;function Dn(n,e,t,i){e.child=n===null?V_(e,null,t,i):yo(e,n.child,t,i)}function C0(n,e,t,i,r){t=t.render;var s=e.ref;return po(e,r),i=Op(n,e,t,i,s,r),t=zp(),n!==null&&!Vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,fr(n,e,r)):(Ut&&t&&Tp(e),e.flags|=1,Dn(n,e,i,r),e.child)}function P0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!$p(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,mx(n,e,s,i,r)):(n=Uc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:za,t(o,i)&&n.ref===e.ref)return fr(n,e,r)}return e.flags|=1,n=Hr(s,i),n.ref=e.ref,n.return=e,e.child=n}function mx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(za(s,i)&&n.ref===e.ref)if(Vn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Vn=!0);else return e.lanes=n.lanes,fr(n,e,r)}return Zh(n,e,t,i,r)}function gx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(oo,Jn),Jn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Lt(oo,Jn),Jn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Lt(oo,Jn),Jn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Lt(oo,Jn),Jn|=i;return Dn(n,e,r,t),e.child}function vx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Zh(n,e,t,i,r){var s=qn(t)?gs:Cn.current;return s=_o(e,s),po(e,r),t=Op(n,e,t,i,s,r),i=zp(),n!==null&&!Vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,fr(n,e,r)):(Ut&&i&&Tp(e),e.flags|=1,Dn(n,e,t,r),e.child)}function L0(n,e,t,i,r){if(qn(t)){var s=!0;eu(e)}else s=!1;if(po(e,r),e.stateNode===null)Ic(n,e),hx(e,t,i),$h(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,l=t.contextType;typeof l=="object"&&l!==null?l=hi(l):(l=qn(t)?gs:Cn.current,l=_o(e,l));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||c!==l)&&T0(e,o,i,l),Er=!1;var u=e.memoizedState;o.state=u,su(e,i,o,r),c=e.memoizedState,a!==i||u!==c||Xn.current||Er?(typeof f=="function"&&(Yh(e,t,f,i),c=e.memoizedState),(a=Er||E0(e,t,a,i,u,c,l))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=l,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,X_(n,e),a=e.memoizedProps,l=e.type===e.elementType?a:yi(e.type,a),o.props=l,d=e.pendingProps,u=o.context,c=t.contextType,typeof c=="object"&&c!==null?c=hi(c):(c=qn(t)?gs:Cn.current,c=_o(e,c));var p=t.getDerivedStateFromProps;(f=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||u!==c)&&T0(e,o,i,c),Er=!1,u=e.memoizedState,o.state=u,su(e,i,o,r);var m=e.memoizedState;a!==d||u!==m||Xn.current||Er?(typeof p=="function"&&(Yh(e,t,p,i),m=e.memoizedState),(l=Er||E0(e,t,l,i,u,m,c)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=c,i=l):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=1024),i=!1)}return Jh(n,e,t,i,s,r)}function Jh(n,e,t,i,r,s){vx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&g0(e,t,!1),fr(n,e,s);i=e.stateNode,n1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=yo(e,n.child,null,s),e.child=yo(e,null,a,s)):Dn(n,e,a,s),e.memoizedState=i.state,r&&g0(e,t,!0),e.child}function _x(n){var e=n.stateNode;e.pendingContext?m0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&m0(n,e.context,!1),Np(n,e.containerInfo)}function I0(n,e,t,i,r){return xo(),bp(r),e.flags|=256,Dn(n,e,t,i),e.child}var Qh={dehydrated:null,treeContext:null,retryLane:0};function jh(n){return{baseLanes:n,cachePool:null,transitions:null}}function xx(n,e,t){var i=e.pendingProps,r=Ot.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Lt(Ot,r&1),n===null)return Xh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=zu(o,i,0,null),n=ps(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=jh(t),e.memoizedState=Qh,n):Hp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return i1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Hr(r,c),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Hr(a,s):(s=ps(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?jh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Qh,i}return s=n.child,n=s.sibling,i=Hr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Hp(n,e){return e=zu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Il(n,e,t,i){return i!==null&&bp(i),yo(e,n.child,null,t),n=Hp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function i1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=_f(Error(Pe(422))),Il(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=zu({mode:"visible",children:i.children},r,0,null),s=ps(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&yo(e,n.child,null,o),e.child.memoizedState=jh(o),e.memoizedState=Qh,s);if(!(e.mode&1))return Il(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Pe(419)),i=_f(s,i,void 0),Il(n,e,o,i)}if(a=(o&n.childLanes)!==0,Vn||a){if(i=un,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ur(n,r),bi(i,n,r,-1))}return Yp(),i=_f(Error(Pe(421))),Il(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=g1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ei=Or(r.nextSibling),ti=e,Ut=!0,Si=null,n!==null&&(oi[ai++]=nr,oi[ai++]=ir,oi[ai++]=vs,nr=n.id,ir=n.overflow,vs=e),e=Hp(e,i.children),e.flags|=4096,e)}function N0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),qh(n.return,e,t)}function xf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function yx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Dn(n,e,i.children,t),i=Ot.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&N0(n,t,e);else if(n.tag===19)N0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Lt(Ot,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&ou(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),xf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&ou(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}xf(e,!0,t,null,s);break;case"together":xf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ic(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function fr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),xs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Pe(153));if(e.child!==null){for(n=e.child,t=Hr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Hr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function r1(n,e,t){switch(e.tag){case 3:_x(e),xo();break;case 5:q_(e);break;case 1:qn(e.type)&&eu(e);break;case 4:Np(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Lt(iu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(Ot,Ot.current&1),e.flags|=128,null):t&e.child.childLanes?xx(n,e,t):(Lt(Ot,Ot.current&1),n=fr(n,e,t),n!==null?n.sibling:null);Lt(Ot,Ot.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return yx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Lt(Ot,Ot.current),i)break;return null;case 22:case 23:return e.lanes=0,gx(n,e,t)}return fr(n,e,t)}var Mx,ed,Sx,wx;Mx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};ed=function(){};Sx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,fs(ki.current);var s=null;switch(t){case"input":r=Sh(n,r),i=Sh(n,i),s=[];break;case"select":r=Ht({},r,{value:void 0}),i=Ht({},i,{value:void 0}),s=[];break;case"textarea":r=Th(n,r),i=Th(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Qc)}bh(t,i);var o;t=null;for(l in r)if(!i.hasOwnProperty(l)&&r.hasOwnProperty(l)&&r[l]!=null)if(l==="style"){var a=r[l];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(La.hasOwnProperty(l)?s||(s=[]):(s=s||[]).push(l,null));for(l in i){var c=i[l];if(a=r!=null?r[l]:void 0,i.hasOwnProperty(l)&&c!==a&&(c!=null||a!=null))if(l==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(t||(t={}),t[o]=c[o])}else t||(s||(s=[]),s.push(l,t)),t=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(s=s||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(La.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&Nt("scroll",n),s||a===c||(s=[])):(s=s||[]).push(l,c))}t&&(s=s||[]).push("style",t);var l=s;(e.updateQueue=l)&&(e.flags|=4)}};wx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Wo(n,e){if(!Ut)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function wn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function s1(n,e,t){var i=e.pendingProps;switch(Ap(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(e),null;case 1:return qn(e.type)&&jc(),wn(e),null;case 3:return i=e.stateNode,Mo(),Dt(Xn),Dt(Cn),Up(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Pl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Si!==null&&(ld(Si),Si=null))),ed(n,e),wn(e),null;case 5:Dp(e);var r=fs(Va.current);if(t=e.type,n!==null&&e.stateNode!=null)Sx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Pe(166));return wn(e),null}if(n=fs(ki.current),Pl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Fi]=e,i[Ha]=s,n=(e.mode&1)!==0,t){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<da.length;r++)Nt(da[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":Gm(i,s),Nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Nt("invalid",i);break;case"textarea":Wm(i,s),Nt("invalid",i)}bh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Cl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Cl(i.textContent,a,n),r=["children",""+a]):La.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Nt("scroll",i)}switch(t){case"input":Ml(i),Vm(i,s,!0);break;case"textarea":Ml(i),Xm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Qc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Jv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Fi]=e,n[Ha]=i,Mx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Rh(t,i),t){case"dialog":Nt("cancel",n),Nt("close",n),r=i;break;case"iframe":case"object":case"embed":Nt("load",n),r=i;break;case"video":case"audio":for(r=0;r<da.length;r++)Nt(da[r],n);r=i;break;case"source":Nt("error",n),r=i;break;case"img":case"image":case"link":Nt("error",n),Nt("load",n),r=i;break;case"details":Nt("toggle",n),r=i;break;case"input":Gm(n,i),r=Sh(n,i),Nt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ht({},i,{value:void 0}),Nt("invalid",n);break;case"textarea":Wm(n,i),r=Th(n,i),Nt("invalid",n);break;default:r=i}bh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var c=a[s];s==="style"?e_(n,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Qv(n,c)):s==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&Ia(n,c):typeof c=="number"&&Ia(n,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(La.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Nt("scroll",n):c!=null&&fp(n,s,c,o))}switch(t){case"input":Ml(n),Vm(n,i,!1);break;case"textarea":Ml(n),Xm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Vr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?co(n,!!i.multiple,s,!1):i.defaultValue!=null&&co(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Qc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return wn(e),null;case 6:if(n&&e.stateNode!=null)wx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Pe(166));if(t=fs(Va.current),fs(ki.current),Pl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Fi]=e,(s=i.nodeValue!==t)&&(n=ti,n!==null))switch(n.tag){case 3:Cl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Cl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Fi]=e,e.stateNode=i}return wn(e),null;case 13:if(Dt(Ot),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ut&&ei!==null&&e.mode&1&&!(e.flags&128))H_(),xo(),e.flags|=98560,s=!1;else if(s=Pl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Pe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Pe(317));s[Fi]=e}else xo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;wn(e),s=!1}else Si!==null&&(ld(Si),Si=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ot.current&1?tn===0&&(tn=3):Yp())),e.updateQueue!==null&&(e.flags|=4),wn(e),null);case 4:return Mo(),ed(n,e),n===null&&ka(e.stateNode.containerInfo),wn(e),null;case 10:return Pp(e.type._context),wn(e),null;case 17:return qn(e.type)&&jc(),wn(e),null;case 19:if(Dt(Ot),s=e.memoizedState,s===null)return wn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Wo(s,!1);else{if(tn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=ou(n),o!==null){for(e.flags|=128,Wo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Lt(Ot,Ot.current&1|2),e.child}n=n.sibling}s.tail!==null&&Yt()>wo&&(e.flags|=128,i=!0,Wo(s,!1),e.lanes=4194304)}else{if(!i)if(n=ou(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Wo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ut)return wn(e),null}else 2*Yt()-s.renderingStartTime>wo&&t!==1073741824&&(e.flags|=128,i=!0,Wo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Yt(),e.sibling=null,t=Ot.current,Lt(Ot,i?t&1|2:t&1),e):(wn(e),null);case 22:case 23:return qp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Jn&1073741824&&(wn(e),e.subtreeFlags&6&&(e.flags|=8192)):wn(e),null;case 24:return null;case 25:return null}throw Error(Pe(156,e.tag))}function o1(n,e){switch(Ap(e),e.tag){case 1:return qn(e.type)&&jc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Mo(),Dt(Xn),Dt(Cn),Up(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Dp(e),null;case 13:if(Dt(Ot),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Pe(340));xo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Dt(Ot),null;case 4:return Mo(),null;case 10:return Pp(e.type._context),null;case 22:case 23:return qp(),null;case 24:return null;default:return null}}var Nl=!1,An=!1,a1=typeof WeakSet=="function"?WeakSet:Set,We=null;function so(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Vt(n,e,i)}else t.current=null}function td(n,e,t){try{t()}catch(i){Vt(n,e,i)}}var D0=!1;function l1(n,e){if(zh=Kc,n=R_(),Ep(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,c=-1,l=0,f=0,d=n,u=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(c=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)u=d,d=p;for(;;){if(d===n)break t;if(u===t&&++l===r&&(a=o),u===s&&++f===i&&(c=o),(p=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=p}t=a===-1||c===-1?null:{start:a,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(kh={focusedElem:n,selectionRange:t},Kc=!1,We=e;We!==null;)if(e=We,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,We=n;else for(;We!==null;){e=We;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,v=m.memoizedState,h=e.stateNode,g=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:yi(e.type,y),v);h.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Pe(163))}}catch(M){Vt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,We=n;break}We=e.return}return m=D0,D0=!1,m}function Ta(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&td(e,t,s)}r=r.next}while(r!==i)}}function Fu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function nd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Ex(n){var e=n.alternate;e!==null&&(n.alternate=null,Ex(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Fi],delete e[Ha],delete e[Gh],delete e[WS],delete e[XS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Tx(n){return n.tag===5||n.tag===3||n.tag===4}function U0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Tx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function id(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Qc));else if(i!==4&&(n=n.child,n!==null))for(id(n,e,t),n=n.sibling;n!==null;)id(n,e,t),n=n.sibling}function rd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(rd(n,e,t),n=n.sibling;n!==null;)rd(n,e,t),n=n.sibling}var pn=null,Mi=!1;function mr(n,e,t){for(t=t.child;t!==null;)Ax(n,e,t),t=t.sibling}function Ax(n,e,t){if(zi&&typeof zi.onCommitFiberUnmount=="function")try{zi.onCommitFiberUnmount(Ru,t)}catch{}switch(t.tag){case 5:An||so(t,e);case 6:var i=pn,r=Mi;pn=null,mr(n,e,t),pn=i,Mi=r,pn!==null&&(Mi?(n=pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):pn.removeChild(t.stateNode));break;case 18:pn!==null&&(Mi?(n=pn,t=t.stateNode,n.nodeType===8?hf(n.parentNode,t):n.nodeType===1&&hf(n,t),Fa(n)):hf(pn,t.stateNode));break;case 4:i=pn,r=Mi,pn=t.stateNode.containerInfo,Mi=!0,mr(n,e,t),pn=i,Mi=r;break;case 0:case 11:case 14:case 15:if(!An&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&td(t,e,o),r=r.next}while(r!==i)}mr(n,e,t);break;case 1:if(!An&&(so(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Vt(t,e,a)}mr(n,e,t);break;case 21:mr(n,e,t);break;case 22:t.mode&1?(An=(i=An)||t.memoizedState!==null,mr(n,e,t),An=i):mr(n,e,t);break;default:mr(n,e,t)}}function F0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new a1),e.forEach(function(i){var r=v1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function gi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:pn=a.stateNode,Mi=!1;break e;case 3:pn=a.stateNode.containerInfo,Mi=!0;break e;case 4:pn=a.stateNode.containerInfo,Mi=!0;break e}a=a.return}if(pn===null)throw Error(Pe(160));Ax(s,o,r),pn=null,Mi=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(l){Vt(r,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)bx(e,n),e=e.sibling}function bx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(e,n),Li(n),i&4){try{Ta(3,n,n.return),Fu(3,n)}catch(y){Vt(n,n.return,y)}try{Ta(5,n,n.return)}catch(y){Vt(n,n.return,y)}}break;case 1:gi(e,n),Li(n),i&512&&t!==null&&so(t,t.return);break;case 5:if(gi(e,n),Li(n),i&512&&t!==null&&so(t,t.return),n.flags&32){var r=n.stateNode;try{Ia(r,"")}catch(y){Vt(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,c=n.updateQueue;if(n.updateQueue=null,c!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Kv(r,s),Rh(a,o);var l=Rh(a,s);for(o=0;o<c.length;o+=2){var f=c[o],d=c[o+1];f==="style"?e_(r,d):f==="dangerouslySetInnerHTML"?Qv(r,d):f==="children"?Ia(r,d):fp(r,f,d,l)}switch(a){case"input":wh(r,s);break;case"textarea":Zv(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?co(r,!!s.multiple,p,!1):u!==!!s.multiple&&(s.defaultValue!=null?co(r,!!s.multiple,s.defaultValue,!0):co(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ha]=s}catch(y){Vt(n,n.return,y)}}break;case 6:if(gi(e,n),Li(n),i&4){if(n.stateNode===null)throw Error(Pe(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){Vt(n,n.return,y)}}break;case 3:if(gi(e,n),Li(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Fa(e.containerInfo)}catch(y){Vt(n,n.return,y)}break;case 4:gi(e,n),Li(n);break;case 13:gi(e,n),Li(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Wp=Yt())),i&4&&F0(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(An=(l=An)||f,gi(e,n),An=l):gi(e,n),Li(n),i&8192){if(l=n.memoizedState!==null,(n.stateNode.isHidden=l)&&!f&&n.mode&1)for(We=n,f=n.child;f!==null;){for(d=We=f;We!==null;){switch(u=We,p=u.child,u.tag){case 0:case 11:case 14:case 15:Ta(4,u,u.return);break;case 1:so(u,u.return);var m=u.stateNode;if(typeof m.componentWillUnmount=="function"){i=u,t=u.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){Vt(i,t,y)}}break;case 5:so(u,u.return);break;case 22:if(u.memoizedState!==null){z0(d);continue}}p!==null?(p.return=u,We=p):z0(d)}f=f.sibling}e:for(f=null,d=n;;){if(d.tag===5){if(f===null){f=d;try{r=d.stateNode,l?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,c=d.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=jv("display",o))}catch(y){Vt(n,n.return,y)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=l?"":d.memoizedProps}catch(y){Vt(n,n.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:gi(e,n),Li(n),i&4&&F0(n);break;case 21:break;default:gi(e,n),Li(n)}}function Li(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Tx(t)){var i=t;break e}t=t.return}throw Error(Pe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ia(r,""),i.flags&=-33);var s=U0(n);rd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=U0(n);id(n,a,o);break;default:throw Error(Pe(161))}}catch(c){Vt(n,n.return,c)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function c1(n,e,t){We=n,Rx(n)}function Rx(n,e,t){for(var i=(n.mode&1)!==0;We!==null;){var r=We,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Nl;if(!o){var a=r.alternate,c=a!==null&&a.memoizedState!==null||An;a=Nl;var l=An;if(Nl=o,(An=c)&&!l)for(We=r;We!==null;)o=We,c=o.child,o.tag===22&&o.memoizedState!==null?k0(r):c!==null?(c.return=o,We=c):k0(r);for(;s!==null;)We=s,Rx(s),s=s.sibling;We=r,Nl=a,An=l}O0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,We=s):O0(n)}}function O0(n){for(;We!==null;){var e=We;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:An||Fu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!An)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:yi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&M0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}M0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var f=l.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&Fa(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Pe(163))}An||e.flags&512&&nd(e)}catch(u){Vt(e,e.return,u)}}if(e===n){We=null;break}if(t=e.sibling,t!==null){t.return=e.return,We=t;break}We=e.return}}function z0(n){for(;We!==null;){var e=We;if(e===n){We=null;break}var t=e.sibling;if(t!==null){t.return=e.return,We=t;break}We=e.return}}function k0(n){for(;We!==null;){var e=We;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Fu(4,e)}catch(c){Vt(e,t,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Vt(e,r,c)}}var s=e.return;try{nd(e)}catch(c){Vt(e,s,c)}break;case 5:var o=e.return;try{nd(e)}catch(c){Vt(e,o,c)}}}catch(c){Vt(e,e.return,c)}if(e===n){We=null;break}var a=e.sibling;if(a!==null){a.return=e.return,We=a;break}We=e.return}}var u1=Math.ceil,cu=dr.ReactCurrentDispatcher,Gp=dr.ReactCurrentOwner,ui=dr.ReactCurrentBatchConfig,yt=0,un=null,Jt=null,gn=0,Jn=0,oo=Yr(0),tn=0,Ya=null,xs=0,Ou=0,Vp=0,Aa=null,Hn=null,Wp=0,wo=1/0,ji=null,uu=!1,sd=null,kr=null,Dl=!1,Lr=null,fu=0,ba=0,od=null,Nc=-1,Dc=0;function Fn(){return yt&6?Yt():Nc!==-1?Nc:Nc=Yt()}function Br(n){return n.mode&1?yt&2&&gn!==0?gn&-gn:YS.transition!==null?(Dc===0&&(Dc=h_()),Dc):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:x_(n.type)),n):1}function bi(n,e,t,i){if(50<ba)throw ba=0,od=null,Error(Pe(185));ll(n,t,i),(!(yt&2)||n!==un)&&(n===un&&(!(yt&2)&&(Ou|=t),tn===4&&Rr(n,gn)),Yn(n,i),t===1&&yt===0&&!(e.mode&1)&&(wo=Yt()+500,Nu&&$r()))}function Yn(n,e){var t=n.callbackNode;YM(n,e);var i=$c(n,n===un?gn:0);if(i===0)t!==null&&$m(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&$m(t),e===1)n.tag===0?qS(B0.bind(null,n)):z_(B0.bind(null,n)),GS(function(){!(yt&6)&&$r()}),t=null;else{switch(d_(i)){case 1:t=gp;break;case 4:t=u_;break;case 16:t=Yc;break;case 536870912:t=f_;break;default:t=Yc}t=Fx(t,Cx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Cx(n,e){if(Nc=-1,Dc=0,yt&6)throw Error(Pe(327));var t=n.callbackNode;if(mo()&&n.callbackNode!==t)return null;var i=$c(n,n===un?gn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=hu(n,i);else{e=i;var r=yt;yt|=2;var s=Lx();(un!==n||gn!==e)&&(ji=null,wo=Yt()+500,ds(n,e));do try{d1();break}catch(a){Px(n,a)}while(!0);Cp(),cu.current=s,yt=r,Jt!==null?e=0:(un=null,gn=0,e=tn)}if(e!==0){if(e===2&&(r=Nh(n),r!==0&&(i=r,e=ad(n,r))),e===1)throw t=Ya,ds(n,0),Rr(n,i),Yn(n,Yt()),t;if(e===6)Rr(n,i);else{if(r=n.current.alternate,!(i&30)&&!f1(r)&&(e=hu(n,i),e===2&&(s=Nh(n),s!==0&&(i=s,e=ad(n,s))),e===1))throw t=Ya,ds(n,0),Rr(n,i),Yn(n,Yt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Pe(345));case 2:ls(n,Hn,ji);break;case 3:if(Rr(n,i),(i&130023424)===i&&(e=Wp+500-Yt(),10<e)){if($c(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Fn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Hh(ls.bind(null,n,Hn,ji),e);break}ls(n,Hn,ji);break;case 4:if(Rr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ai(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Yt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*u1(i/1960))-i,10<i){n.timeoutHandle=Hh(ls.bind(null,n,Hn,ji),i);break}ls(n,Hn,ji);break;case 5:ls(n,Hn,ji);break;default:throw Error(Pe(329))}}}return Yn(n,Yt()),n.callbackNode===t?Cx.bind(null,n):null}function ad(n,e){var t=Aa;return n.current.memoizedState.isDehydrated&&(ds(n,e).flags|=256),n=hu(n,e),n!==2&&(e=Hn,Hn=t,e!==null&&ld(e)),n}function ld(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function f1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ci(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Rr(n,e){for(e&=~Vp,e&=~Ou,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ai(e),i=1<<t;n[t]=-1,e&=~i}}function B0(n){if(yt&6)throw Error(Pe(327));mo();var e=$c(n,0);if(!(e&1))return Yn(n,Yt()),null;var t=hu(n,e);if(n.tag!==0&&t===2){var i=Nh(n);i!==0&&(e=i,t=ad(n,i))}if(t===1)throw t=Ya,ds(n,0),Rr(n,e),Yn(n,Yt()),t;if(t===6)throw Error(Pe(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ls(n,Hn,ji),Yn(n,Yt()),null}function Xp(n,e){var t=yt;yt|=1;try{return n(e)}finally{yt=t,yt===0&&(wo=Yt()+500,Nu&&$r())}}function ys(n){Lr!==null&&Lr.tag===0&&!(yt&6)&&mo();var e=yt;yt|=1;var t=ui.transition,i=Rt;try{if(ui.transition=null,Rt=1,n)return n()}finally{Rt=i,ui.transition=t,yt=e,!(yt&6)&&$r()}}function qp(){Jn=oo.current,Dt(oo)}function ds(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,HS(t)),Jt!==null)for(t=Jt.return;t!==null;){var i=t;switch(Ap(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&jc();break;case 3:Mo(),Dt(Xn),Dt(Cn),Up();break;case 5:Dp(i);break;case 4:Mo();break;case 13:Dt(Ot);break;case 19:Dt(Ot);break;case 10:Pp(i.type._context);break;case 22:case 23:qp()}t=t.return}if(un=n,Jt=n=Hr(n.current,null),gn=Jn=e,tn=0,Ya=null,Vp=Ou=xs=0,Hn=Aa=null,us!==null){for(e=0;e<us.length;e++)if(t=us[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}us=null}return n}function Px(n,e){do{var t=Jt;try{if(Cp(),Pc.current=lu,au){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}au=!1}if(_s=0,ln=en=Bt=null,Ea=!1,Wa=0,Gp.current=null,t===null||t.return===null){tn=1,Ya=e,Jt=null;break}e:{var s=n,o=t.return,a=t,c=e;if(e=gn,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,f=a,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var u=f.alternate;u?(f.updateQueue=u.updateQueue,f.memoizedState=u.memoizedState,f.lanes=u.lanes):(f.updateQueue=null,f.memoizedState=null)}var p=b0(o);if(p!==null){p.flags&=-257,R0(p,o,a,s,e),p.mode&1&&A0(s,l,e),e=p,c=l;var m=e.updateQueue;if(m===null){var y=new Set;y.add(c),e.updateQueue=y}else m.add(c);break e}else{if(!(e&1)){A0(s,l,e),Yp();break e}c=Error(Pe(426))}}else if(Ut&&a.mode&1){var v=b0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),R0(v,o,a,s,e),bp(So(c,a));break e}}s=c=So(c,a),tn!==4&&(tn=2),Aa===null?Aa=[s]:Aa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=dx(s,c,e);y0(s,h);break e;case 1:a=c;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(kr===null||!kr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=px(s,a,e);y0(s,M);break e}}s=s.return}while(s!==null)}Nx(t)}catch(E){e=E,Jt===t&&t!==null&&(Jt=t=t.return);continue}break}while(!0)}function Lx(){var n=cu.current;return cu.current=lu,n===null?lu:n}function Yp(){(tn===0||tn===3||tn===2)&&(tn=4),un===null||!(xs&268435455)&&!(Ou&268435455)||Rr(un,gn)}function hu(n,e){var t=yt;yt|=2;var i=Lx();(un!==n||gn!==e)&&(ji=null,ds(n,e));do try{h1();break}catch(r){Px(n,r)}while(!0);if(Cp(),yt=t,cu.current=i,Jt!==null)throw Error(Pe(261));return un=null,gn=0,tn}function h1(){for(;Jt!==null;)Ix(Jt)}function d1(){for(;Jt!==null&&!zM();)Ix(Jt)}function Ix(n){var e=Ux(n.alternate,n,Jn);n.memoizedProps=n.pendingProps,e===null?Nx(n):Jt=e,Gp.current=null}function Nx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=o1(t,e),t!==null){t.flags&=32767,Jt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Jt=null;return}}else if(t=s1(t,e,Jn),t!==null){Jt=t;return}if(e=e.sibling,e!==null){Jt=e;return}Jt=e=n}while(e!==null);tn===0&&(tn=5)}function ls(n,e,t){var i=Rt,r=ui.transition;try{ui.transition=null,Rt=1,p1(n,e,t,i)}finally{ui.transition=r,Rt=i}return null}function p1(n,e,t,i){do mo();while(Lr!==null);if(yt&6)throw Error(Pe(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Pe(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if($M(n,s),n===un&&(Jt=un=null,gn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Dl||(Dl=!0,Fx(Yc,function(){return mo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=ui.transition,ui.transition=null;var o=Rt;Rt=1;var a=yt;yt|=4,Gp.current=null,l1(n,t),bx(t,n),DS(kh),Kc=!!zh,kh=zh=null,n.current=t,c1(t),kM(),yt=a,Rt=o,ui.transition=s}else n.current=t;if(Dl&&(Dl=!1,Lr=n,fu=r),s=n.pendingLanes,s===0&&(kr=null),GM(t.stateNode),Yn(n,Yt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(uu)throw uu=!1,n=sd,sd=null,n;return fu&1&&n.tag!==0&&mo(),s=n.pendingLanes,s&1?n===od?ba++:(ba=0,od=n):ba=0,$r(),null}function mo(){if(Lr!==null){var n=d_(fu),e=ui.transition,t=Rt;try{if(ui.transition=null,Rt=16>n?16:n,Lr===null)var i=!1;else{if(n=Lr,Lr=null,fu=0,yt&6)throw Error(Pe(331));var r=yt;for(yt|=4,We=n.current;We!==null;){var s=We,o=s.child;if(We.flags&16){var a=s.deletions;if(a!==null){for(var c=0;c<a.length;c++){var l=a[c];for(We=l;We!==null;){var f=We;switch(f.tag){case 0:case 11:case 15:Ta(8,f,s)}var d=f.child;if(d!==null)d.return=f,We=d;else for(;We!==null;){f=We;var u=f.sibling,p=f.return;if(Ex(f),f===l){We=null;break}if(u!==null){u.return=p,We=u;break}We=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}We=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,We=o;else e:for(;We!==null;){if(s=We,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ta(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,We=h;break e}We=s.return}}var g=n.current;for(We=g;We!==null;){o=We;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,We=x;else e:for(o=g;We!==null;){if(a=We,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Fu(9,a)}}catch(E){Vt(a,a.return,E)}if(a===o){We=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,We=M;break e}We=a.return}}if(yt=r,$r(),zi&&typeof zi.onPostCommitFiberRoot=="function")try{zi.onPostCommitFiberRoot(Ru,n)}catch{}i=!0}return i}finally{Rt=t,ui.transition=e}}return!1}function H0(n,e,t){e=So(t,e),e=dx(n,e,1),n=zr(n,e,1),e=Fn(),n!==null&&(ll(n,1,e),Yn(n,e))}function Vt(n,e,t){if(n.tag===3)H0(n,n,t);else for(;e!==null;){if(e.tag===3){H0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(kr===null||!kr.has(i))){n=So(t,n),n=px(e,n,1),e=zr(e,n,1),n=Fn(),e!==null&&(ll(e,1,n),Yn(e,n));break}}e=e.return}}function m1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Fn(),n.pingedLanes|=n.suspendedLanes&t,un===n&&(gn&t)===t&&(tn===4||tn===3&&(gn&130023424)===gn&&500>Yt()-Wp?ds(n,0):Vp|=t),Yn(n,e)}function Dx(n,e){e===0&&(n.mode&1?(e=El,El<<=1,!(El&130023424)&&(El=4194304)):e=1);var t=Fn();n=ur(n,e),n!==null&&(ll(n,e,t),Yn(n,t))}function g1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Dx(n,t)}function v1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Pe(314))}i!==null&&i.delete(e),Dx(n,t)}var Ux;Ux=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Xn.current)Vn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Vn=!1,r1(n,e,t);Vn=!!(n.flags&131072)}else Vn=!1,Ut&&e.flags&1048576&&k_(e,nu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ic(n,e),n=e.pendingProps;var r=_o(e,Cn.current);po(e,t),r=Op(null,e,i,n,r,t);var s=zp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,qn(i)?(s=!0,eu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ip(e),r.updater=Uu,e.stateNode=r,r._reactInternals=e,$h(e,i,n,t),e=Jh(null,e,i,!0,s,t)):(e.tag=0,Ut&&s&&Tp(e),Dn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Ic(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=x1(i),n=yi(i,n),r){case 0:e=Zh(null,e,i,n,t);break e;case 1:e=L0(null,e,i,n,t);break e;case 11:e=C0(null,e,i,n,t);break e;case 14:e=P0(null,e,i,yi(i.type,n),t);break e}throw Error(Pe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Zh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),L0(n,e,i,r,t);case 3:e:{if(_x(e),n===null)throw Error(Pe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,X_(n,e),su(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=So(Error(Pe(423)),e),e=I0(n,e,i,t,r);break e}else if(i!==r){r=So(Error(Pe(424)),e),e=I0(n,e,i,t,r);break e}else for(ei=Or(e.stateNode.containerInfo.firstChild),ti=e,Ut=!0,Si=null,t=V_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(xo(),i===r){e=fr(n,e,t);break e}Dn(n,e,i,t)}e=e.child}return e;case 5:return q_(e),n===null&&Xh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Bh(i,r)?o=null:s!==null&&Bh(i,s)&&(e.flags|=32),vx(n,e),Dn(n,e,o,t),e.child;case 6:return n===null&&Xh(e),null;case 13:return xx(n,e,t);case 4:return Np(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=yo(e,null,i,t):Dn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),C0(n,e,i,r,t);case 7:return Dn(n,e,e.pendingProps,t),e.child;case 8:return Dn(n,e,e.pendingProps.children,t),e.child;case 12:return Dn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Lt(iu,i._currentValue),i._currentValue=o,s!==null)if(Ci(s.value,o)){if(s.children===r.children&&!Xn.current){e=fr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var c=a.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=sr(-1,t&-t),c.tag=2;var l=s.updateQueue;if(l!==null){l=l.shared;var f=l.pending;f===null?c.next=c:(c.next=f.next,f.next=c),l.pending=c}}s.lanes|=t,c=s.alternate,c!==null&&(c.lanes|=t),qh(s.return,t,e),a.lanes|=t;break}c=c.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Pe(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),qh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Dn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,po(e,t),r=hi(r),i=i(r),e.flags|=1,Dn(n,e,i,t),e.child;case 14:return i=e.type,r=yi(i,e.pendingProps),r=yi(i.type,r),P0(n,e,i,r,t);case 15:return mx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Ic(n,e),e.tag=1,qn(i)?(n=!0,eu(e)):n=!1,po(e,t),hx(e,i,r),$h(e,i,r,t),Jh(null,e,i,!0,n,t);case 19:return yx(n,e,t);case 22:return gx(n,e,t)}throw Error(Pe(156,e.tag))};function Fx(n,e){return c_(n,e)}function _1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(n,e,t,i){return new _1(n,e,t,i)}function $p(n){return n=n.prototype,!(!n||!n.isReactComponent)}function x1(n){if(typeof n=="function")return $p(n)?1:0;if(n!=null){if(n=n.$$typeof,n===dp)return 11;if(n===pp)return 14}return 2}function Hr(n,e){var t=n.alternate;return t===null?(t=ci(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Uc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")$p(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Zs:return ps(t.children,r,s,e);case hp:o=8,r|=8;break;case _h:return n=ci(12,t,e,r|2),n.elementType=_h,n.lanes=s,n;case xh:return n=ci(13,t,e,r),n.elementType=xh,n.lanes=s,n;case yh:return n=ci(19,t,e,r),n.elementType=yh,n.lanes=s,n;case qv:return zu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Wv:o=10;break e;case Xv:o=9;break e;case dp:o=11;break e;case pp:o=14;break e;case wr:o=16,i=null;break e}throw Error(Pe(130,n==null?n:typeof n,""))}return e=ci(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ps(n,e,t,i){return n=ci(7,n,i,e),n.lanes=t,n}function zu(n,e,t,i){return n=ci(22,n,i,e),n.elementType=qv,n.lanes=t,n.stateNode={isHidden:!1},n}function yf(n,e,t){return n=ci(6,n,null,e),n.lanes=t,n}function Mf(n,e,t){return e=ci(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function y1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ef(0),this.expirationTimes=ef(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ef(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Kp(n,e,t,i,r,s,o,a,c){return n=new y1(n,e,t,a,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ci(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ip(s),n}function M1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ks,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Ox(n){if(!n)return Wr;n=n._reactInternals;e:{if(As(n)!==n||n.tag!==1)throw Error(Pe(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Pe(171))}if(n.tag===1){var t=n.type;if(qn(t))return O_(n,t,e)}return e}function zx(n,e,t,i,r,s,o,a,c){return n=Kp(t,i,!0,n,r,s,o,a,c),n.context=Ox(null),t=n.current,i=Fn(),r=Br(t),s=sr(i,r),s.callback=e??null,zr(t,s,r),n.current.lanes=r,ll(n,r,i),Yn(n,i),n}function ku(n,e,t,i){var r=e.current,s=Fn(),o=Br(r);return t=Ox(t),e.context===null?e.context=t:e.pendingContext=t,e=sr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=zr(r,e,o),n!==null&&(bi(n,r,o,s),Cc(n,r,o)),o}function du(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function G0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Zp(n,e){G0(n,e),(n=n.alternate)&&G0(n,e)}function S1(){return null}var kx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Jp(n){this._internalRoot=n}Bu.prototype.render=Jp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Pe(409));ku(n,e,null,null)};Bu.prototype.unmount=Jp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ys(function(){ku(null,n,null,null)}),e[cr]=null}};function Bu(n){this._internalRoot=n}Bu.prototype.unstable_scheduleHydration=function(n){if(n){var e=g_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<br.length&&e!==0&&e<br[t].priority;t++);br.splice(t,0,n),t===0&&__(n)}};function Qp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Hu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function V0(){}function w1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var l=du(o);s.call(l)}}var o=zx(e,i,n,0,null,!1,!1,"",V0);return n._reactRootContainer=o,n[cr]=o.current,ka(n.nodeType===8?n.parentNode:n),ys(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var l=du(c);a.call(l)}}var c=Kp(n,0,!1,null,null,!1,!1,"",V0);return n._reactRootContainer=c,n[cr]=c.current,ka(n.nodeType===8?n.parentNode:n),ys(function(){ku(e,c,t,i)}),c}function Gu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var c=du(o);a.call(c)}}ku(e,o,n,r)}else o=w1(t,e,n,r,i);return du(o)}p_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ha(e.pendingLanes);t!==0&&(vp(e,t|1),Yn(e,Yt()),!(yt&6)&&(wo=Yt()+500,$r()))}break;case 13:ys(function(){var i=ur(n,1);if(i!==null){var r=Fn();bi(i,n,1,r)}}),Zp(n,1)}};_p=function(n){if(n.tag===13){var e=ur(n,134217728);if(e!==null){var t=Fn();bi(e,n,134217728,t)}Zp(n,134217728)}};m_=function(n){if(n.tag===13){var e=Br(n),t=ur(n,e);if(t!==null){var i=Fn();bi(t,n,e,i)}Zp(n,e)}};g_=function(){return Rt};v_=function(n,e){var t=Rt;try{return Rt=n,e()}finally{Rt=t}};Ph=function(n,e,t){switch(e){case"input":if(wh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Iu(i);if(!r)throw Error(Pe(90));$v(i),wh(i,r)}}}break;case"textarea":Zv(n,t);break;case"select":e=t.value,e!=null&&co(n,!!t.multiple,e,!1)}};i_=Xp;r_=ys;var E1={usingClientEntryPoint:!1,Events:[ul,eo,Iu,t_,n_,Xp]},Xo={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},T1={bundleType:Xo.bundleType,version:Xo.version,rendererPackageName:Xo.rendererPackageName,rendererConfig:Xo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:dr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=a_(n),n===null?null:n.stateNode},findFiberByHostInstance:Xo.findFiberByHostInstance||S1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ul.isDisabled&&Ul.supportsFiber)try{Ru=Ul.inject(T1),zi=Ul}catch{}}ii.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=E1;ii.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qp(e))throw Error(Pe(200));return M1(n,e,null,t)};ii.createRoot=function(n,e){if(!Qp(n))throw Error(Pe(299));var t=!1,i="",r=kx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Kp(n,1,!1,null,null,t,!1,i,r),n[cr]=e.current,ka(n.nodeType===8?n.parentNode:n),new Jp(e)};ii.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Pe(188)):(n=Object.keys(n).join(","),Error(Pe(268,n)));return n=a_(e),n=n===null?null:n.stateNode,n};ii.flushSync=function(n){return ys(n)};ii.hydrate=function(n,e,t){if(!Hu(e))throw Error(Pe(200));return Gu(null,n,e,!0,t)};ii.hydrateRoot=function(n,e,t){if(!Qp(n))throw Error(Pe(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=kx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=zx(e,null,n,1,t??null,r,!1,s,o),n[cr]=e.current,ka(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Bu(e)};ii.render=function(n,e,t){if(!Hu(e))throw Error(Pe(200));return Gu(null,n,e,!1,t)};ii.unmountComponentAtNode=function(n){if(!Hu(n))throw Error(Pe(40));return n._reactRootContainer?(ys(function(){Gu(null,null,n,!1,function(){n._reactRootContainer=null,n[cr]=null})}),!0):!1};ii.unstable_batchedUpdates=Xp;ii.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Hu(t))throw Error(Pe(200));if(n==null||n._reactInternals===void 0)throw Error(Pe(38));return Gu(n,e,t,!1,i)};ii.version="18.3.1-next-f1338f8080-20240426";function Bx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bx)}catch(n){console.error(n)}}Bx(),Bv.exports=ii;var A1=Bv.exports,Hx,W0=A1;Hx=W0.createRoot,W0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jp="187",b1=0,X0=1,R1=2,Fc=1,Gx=2,pa=3,Ms=0,bn=1,Un=2,ms=0,Ra=1,fi=2,q0=3,Y0=4,C1=5,$s=100,P1=101,L1=102,I1=103,N1=104,D1=200,U1=201,F1=202,O1=203,Vx=204,Wx=205,z1=206,k1=207,B1=208,H1=209,G1=210,V1=211,W1=212,X1=213,q1=214,cd=0,ud=1,fd=2,$a=3,hd=4,dd=5,pd=6,md=7,Vu=0,Y1=1,$1=2,or=0,em=1,tm=2,nm=3,Wu=4,im=5,rm=6,sm=7,Xx=300,Eo=301,Ka=302,Sf=303,wf=304,Za=1e3,rr=1001,gd=1002,mn=1003,K1=1004,Fl=1005,Wn=1006,Ef=1007,Ir=1008,jn=1009,qx=1010,Yx=1011,Ja=1012,om=1013,Bi=1014,wi=1015,On=1016,am=1017,lm=1018,To=1020,$x=35902,Kx=35899,Zx=1021,Jx=1022,Oi=1023,Xr=1026,Nr=1027,cm=1028,um=1029,Ss=1030,fm=1031,hm=1033,Oc=33776,zc=33777,kc=33778,Bc=33779,vd=35840,_d=35841,xd=35842,yd=35843,Md=36196,Sd=37492,wd=37496,Ed=37488,Td=37489,pu=37490,Ad=37491,bd=37808,Rd=37809,Cd=37810,Pd=37811,Ld=37812,Id=37813,Nd=37814,Dd=37815,Ud=37816,Fd=37817,Od=37818,zd=37819,kd=37820,Bd=37821,Hd=36492,Gd=36494,Vd=36495,Wd=36283,Xd=36284,mu=36285,qd=36286,Z1=3200,Ao=0,J1=1,Cr="",Qn="srgb",gu="srgb-linear",vu="linear",Tt="srgb",Tf=7680,Q1=519,j1=512,ew=513,tw=514,Qx=515,nw=516,iw=517,jx=518,ey=519,ty=35044,Af=35048,$0="300 es",Ei=2e3,Qa=2001;function rw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _u(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sw(){const n=_u("canvas");return n.style.display="block",n}const K0={};function xu(...n){const e="THREE."+n.shift();console.log(e,...n)}function ny(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=ny(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=ny(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hc(...n){const e=n.join(" ");e in K0||(K0[e]=!0,it(...n))}function ow(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const aw={[cd]:cd,[fd]:pd,[hd]:hd,[$a]:dd,[ud]:ud,[pd]:fd,[md]:md,[dd]:$a};class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=Math.PI/180,yu=180/Math.PI;function Kr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function lw(n,e){return(n%e+e)%e}function Rf(n,e,t){return(1-t)*n+t*e}function cw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iy(n,e){if(e.constructor===Float32Array)return n;const t=Xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ry(n,e){if(e.constructor===Float32Array)return n;const t=Xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Cm=class Cm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cm.prototype.isVector2=!0;let xe=Cm;class Zr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],d=i[r+3],u=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(d!==y||c!==u||l!==p||f!==m){let v=c*u+l*p+f*m+d*y;v<0&&(u=-u,p=-p,m=-m,y=-y,v=-v);let h=1-a;if(v<.9995){const g=Math.acos(v),x=Math.sin(g);h=Math.sin(h*g)/x,a=Math.sin(a*g)/x,c=c*h+u*a,l=l*h+p*a,f=f*h+m*a,d=d*h+y*a}else{c=c*h+u*a,l=l*h+p*a,f=f*h+m*a,d=d*h+y*a;const g=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=g,l*=g,f*=g,d*=g}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],d=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+f*d+c*p-l*u,e[t+1]=c*m+f*u+l*d-a*p,e[t+2]=l*m+f*p+a*u-c*d,e[t+3]=f*m-a*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),d=a(s/2),u=c(i/2),p=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=u*f*d+l*p*m,this._y=l*p*d-u*f*m,this._z=l*f*m+u*p*d,this._w=l*f*d-u*p*m;break;case"YXZ":this._x=u*f*d+l*p*m,this._y=l*p*d-u*f*m,this._z=l*f*m-u*p*d,this._w=l*f*d+u*p*m;break;case"ZXY":this._x=u*f*d-l*p*m,this._y=l*p*d+u*f*m,this._z=l*f*m+u*p*d,this._w=l*f*d-u*p*m;break;case"ZYX":this._x=u*f*d-l*p*m,this._y=l*p*d+u*f*m,this._z=l*f*m-u*p*d,this._w=l*f*d+u*p*m;break;case"YZX":this._x=u*f*d+l*p*m,this._y=l*p*d+u*f*m,this._z=l*f*m-u*p*d,this._w=l*f*d-u*p*m;break;case"XZY":this._x=u*f*d-l*p*m,this._y=l*p*d-u*f*m,this._z=l*f*m+u*p*d,this._w=l*f*d+u*p*m;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=i+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(f-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pm=class Pm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*f,this.y=i+c*f+a*l-s*d,this.z=r+c*d+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cf.copy(this).projectOnVector(e),this.sub(Cf)}reflect(e){return this.sub(Cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pm.prototype.isVector3=!0;let U=Pm;const Cf=new U,Z0=new Zr,Lm=class Lm{constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],p=i[5],m=i[8],y=r[0],v=r[3],h=r[6],g=r[1],x=r[4],M=r[7],E=r[2],T=r[5],_=r[8];return s[0]=o*y+a*g+c*E,s[3]=o*v+a*x+c*T,s[6]=o*h+a*M+c*_,s[1]=l*y+f*g+d*E,s[4]=l*v+f*x+d*T,s[7]=l*h+f*M+d*_,s[2]=u*y+p*g+m*E,s[5]=u*v+p*x+m*T,s[8]=u*h+p*M+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=f*o-a*l,u=a*c-f*s,p=l*s-o*c,m=t*d+i*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=d*y,e[1]=(r*l-f*i)*y,e[2]=(a*i-r*o)*y,e[3]=u*y,e[4]=(f*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Hc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pf.makeScale(e,t)),this}rotate(e){return Hc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pf.makeRotation(-e)),this}translate(e,t){return Hc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lm.prototype.isMatrix3=!0;let rt=Lm;const Pf=new rt,J0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Q0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uw(){const n={enabled:!0,workingColorSpace:gu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=go(r.r),r.g=go(r.g),r.b=go(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cr?vu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gu]:{primaries:e,whitePoint:i,transfer:vu,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),n}const mt=uw();function ar(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class fw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=_u("canvas")),Ps.width=e.width,Ps.height=e.height;const r=Ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_u("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ar(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ar(t[i]/255)*255):t[i]=ar(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hw=0;class dm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Lf(r[o].image)):s.push(Lf(r[o]))}else s=Lf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Lf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let dw=0;const If=new U;class Rn extends bs{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,i=rr,r=rr,s=Wn,o=Ir,a=Oi,c=jn,l=Rn.DEFAULT_ANISOTROPY,f=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dw++}),this.uuid=Kr(),this.name="",this.source=new dm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case gd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case gd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Xx;Rn.DEFAULT_ANISOTROPY=1;const Im=class Im{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],p=c[5],m=c[9],y=c[2],v=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+v)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,M=(p+1)/2,E=(h+1)/2,T=(f+u)/4,_=(d+y)/4,S=(m+v)/4;return x>M&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=_/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=T/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(d-y)*(d-y)+(u-f)*(u-f));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(d-y)/g,this.z=(u-f)/g,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Im.prototype.isVector4=!0;let zt=Im;class pw extends bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new dm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends pw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class sy extends Rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mw extends Rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Au=class Au{constructor(e,t,i,r,s,o,a,c,l,f,d,u,p,m,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,f,d,u,p,m,y,v)}set(e,t,i,r,s,o,a,c,l,f,d,u,p,m,y,v){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=m,h[11]=y,h[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Au().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*f,p=o*d,m=a*f,y=a*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-y*l,t[9]=-a*c,t[2]=y-u*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*f,p=c*d,m=l*f,y=l*d;t[0]=u+y*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=p*a-m,t[6]=y+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*f,p=c*d,m=l*f,y=l*d;t[0]=u-y*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*f,t[9]=y-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*f,p=o*d,m=a*f,y=a*d;t[0]=c*f,t[4]=m*l-p,t[8]=u*l+y,t[1]=c*d,t[5]=y*l+u,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,p=o*l,m=a*c,y=a*l;t[0]=c*f,t[4]=y-u*d,t[8]=m*d+p,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=p*d+m,t[10]=u-y*d}else if(e.order==="XZY"){const u=o*c,p=o*l,m=a*c,y=a*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+y,t[5]=o*f,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*f,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gw,e,vw)}lookAt(e,t,i){const r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),gr.crossVectors(i,Kn),gr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),gr.crossVectors(i,Kn)),gr.normalize(),Ol.crossVectors(Kn,gr),r[0]=gr.x,r[4]=Ol.x,r[8]=Kn.x,r[1]=gr.y,r[5]=Ol.y,r[9]=Kn.y,r[2]=gr.z,r[6]=Ol.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],p=i[13],m=i[2],y=i[6],v=i[10],h=i[14],g=i[3],x=i[7],M=i[11],E=i[15],T=r[0],_=r[4],S=r[8],C=r[12],b=r[1],L=r[5],H=r[9],W=r[13],D=r[2],X=r[6],O=r[10],P=r[14],F=r[3],R=r[7],N=r[11],q=r[15];return s[0]=o*T+a*b+c*D+l*F,s[4]=o*_+a*L+c*X+l*R,s[8]=o*S+a*H+c*O+l*N,s[12]=o*C+a*W+c*P+l*q,s[1]=f*T+d*b+u*D+p*F,s[5]=f*_+d*L+u*X+p*R,s[9]=f*S+d*H+u*O+p*N,s[13]=f*C+d*W+u*P+p*q,s[2]=m*T+y*b+v*D+h*F,s[6]=m*_+y*L+v*X+h*R,s[10]=m*S+y*H+v*O+h*N,s[14]=m*C+y*W+v*P+h*q,s[3]=g*T+x*b+M*D+E*F,s[7]=g*_+x*L+M*X+E*R,s[11]=g*S+x*H+M*O+E*N,s[15]=g*C+x*W+M*P+E*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],p=e[14],m=e[3],y=e[7],v=e[11],h=e[15],g=c*p-l*u,x=a*p-l*d,M=a*u-c*d,E=o*p-l*f,T=o*u-c*f,_=o*d-a*f;return t*(y*g-v*x+h*M)-i*(m*g-v*E+h*T)+r*(m*x-y*E+h*_)-s*(m*M-y*T+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],f=e[10];return t*(o*f-a*l)-i*(s*f-a*c)+r*(s*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],p=e[11],m=e[12],y=e[13],v=e[14],h=e[15],g=t*a-i*o,x=t*c-r*o,M=t*l-s*o,E=i*c-r*a,T=i*l-s*a,_=r*l-s*c,S=f*y-d*m,C=f*v-u*m,b=f*h-p*m,L=d*v-u*y,H=d*h-p*y,W=u*h-p*v,D=g*W-x*H+M*L+E*b-T*C+_*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/D;return e[0]=(a*W-c*H+l*L)*X,e[1]=(r*H-i*W-s*L)*X,e[2]=(y*_-v*T+h*E)*X,e[3]=(u*T-d*_-p*E)*X,e[4]=(c*b-o*W-l*C)*X,e[5]=(t*W-r*b+s*C)*X,e[6]=(v*M-m*_-h*x)*X,e[7]=(f*_-u*M+p*x)*X,e[8]=(o*H-a*b+l*S)*X,e[9]=(i*b-t*H-s*S)*X,e[10]=(m*T-y*M+h*g)*X,e[11]=(d*M-f*T-p*g)*X,e[12]=(a*C-o*L-c*S)*X,e[13]=(t*L-i*C+r*S)*X,e[14]=(y*x-m*E-v*g)*X,e[15]=(f*E-d*x+u*g)*X,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,d=a+a,u=s*l,p=s*f,m=s*d,y=o*f,v=o*d,h=a*d,g=c*l,x=c*f,M=c*d,E=i.x,T=i.y,_=i.z;return r[0]=(1-(y+h))*E,r[1]=(p+M)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(u+h))*T,r[6]=(v+g)*T,r[7]=0,r[8]=(m+x)*_,r[9]=(v-g)*_,r[10]=(1-(u+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ls.set(r[0],r[1],r[2]).length();const a=Ls.set(r[4],r[5],r[6]).length(),c=Ls.set(r[8],r[9],r[10]).length();s<0&&(o=-o),vi.copy(this);const l=1/o,f=1/a,d=1/c;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=f,vi.elements[5]*=f,vi.elements[6]*=f,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Ei,c=!1){const l=this.elements,f=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r);let m,y;if(c)m=s/(o-s),y=o*s/(o-s);else if(a===Ei)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Qa)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ei,c=!1){const l=this.elements,f=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,y;if(c)m=1/(o-s),y=o/(o-s);else if(a===Ei)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===Qa)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Au.prototype.isMatrix4=!0;let St=Au;const Ls=new U,vi=new St,gw=new U(0,0,0),vw=new U(1,1,1),gr=new U,Ol=new U,Kn=new U,j0=new St,eg=new Zr;class pi{constructor(e=0,t=0,i=0,r=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return j0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(j0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eg.setFromEuler(this),this.setFromQuaternion(eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class oy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _w=0;const tg=new U,Is=new Zr,Yi=new St,zl=new U,qo=new U,xw=new U,yw=new Zr,ng=new U(1,0,0),ig=new U(0,1,0),rg=new U(0,0,1),sg={type:"added"},Mw={type:"removed"},Ns={type:"childadded",child:null},Nf={type:"childremoved",child:null};class Xt extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new U,t=new pi,i=new Zr,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new rt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(ng,e)}rotateY(e){return this.rotateOnAxis(ig,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,t){return tg.copy(e).applyQuaternion(this.quaternion),this.position.add(tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ng,e)}translateY(e){return this.translateOnAxis(ig,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zl.copy(e):zl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(qo,zl,this.up):Yi.lookAt(zl,qo,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(Yi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sg),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mw),Nf.child=e,this.dispatchEvent(Nf),Nf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sg),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,xw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,yw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xt.DEFAULT_UP=new U(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ti extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sw={type:"move"};class Df{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const y of e.hand.values()){const v=t.getJointPose(y,i),h=this._getHandJoint(l,y);v!==null&&(h.matrix.fromArray(v.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=v.radius),h.visible=v!==null}const f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sw)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ay={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},kl={h:0,s:0,l:0};function Uf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=lw(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Uf(o,s,e+1/3),this.g=Uf(o,s,e),this.b=Uf(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Qn){function i(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qn){const i=ay[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return mt.workingToColorSpace(Tn.copy(this),e),Math.round(ut(Tn.r*255,0,255))*65536+Math.round(ut(Tn.g*255,0,255))*256+Math.round(ut(Tn.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Tn.copy(this),t);const i=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=f<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Qn){mt.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,i=Tn.g,r=Tn.b;return e!==Qn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(kl);const i=Rf(vr.h,kl.h,t),r=Rf(vr.s,kl.s,t),s=Rf(vr.l,kl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new $e;$e.NAMES=ay;class pm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new pm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class mm extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new U,$i=new U,Ff=new U,Ki=new U,Ds=new U,Us=new U,og=new U,Of=new U,zf=new U,kf=new U,Bf=new zt,Hf=new zt,Gf=new zt;class li{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_i.subVectors(e,t),r.cross(_i);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_i.subVectors(r,t),$i.subVectors(i,t),Ff.subVectors(e,t);const o=_i.dot(_i),a=_i.dot($i),c=_i.dot(Ff),l=$i.dot($i),f=$i.dot(Ff),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(l*c-a*f)*u,m=(o*f-a*c)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Bf.setScalar(0),Hf.setScalar(0),Gf.setScalar(0),Bf.fromBufferAttribute(e,t),Hf.fromBufferAttribute(e,i),Gf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Bf,s.x),o.addScaledVector(Hf,s.y),o.addScaledVector(Gf,s.z),o}static isFrontFacing(e,t,i,r){return _i.subVectors(i,t),$i.subVectors(e,t),_i.cross($i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return li.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ds.subVectors(r,i),Us.subVectors(s,i),Of.subVectors(e,i);const c=Ds.dot(Of),l=Us.dot(Of);if(c<=0&&l<=0)return t.copy(i);zf.subVectors(e,r);const f=Ds.dot(zf),d=Us.dot(zf);if(f>=0&&d<=f)return t.copy(r);const u=c*d-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),t.copy(i).addScaledVector(Ds,o);kf.subVectors(e,s);const p=Ds.dot(kf),m=Us.dot(kf);if(m>=0&&p<=m)return t.copy(s);const y=p*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Us,a);const v=f*m-p*d;if(v<=0&&d-f>=0&&p-m>=0)return og.subVectors(s,r),a=(d-f)/(d-f+(p-m)),t.copy(r).addScaledVector(og,a);const h=1/(v+y+u);return o=y*h,a=u*h,t.copy(i).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(s,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),Hl.subVectors(this.max,Yo),Fs.subVectors(e.a,Yo),Os.subVectors(e.b,Yo),zs.subVectors(e.c,Yo),_r.subVectors(Os,Fs),xr.subVectors(zs,Os),ts.subVectors(Fs,zs);let t=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-ts.z,ts.y,_r.z,0,-_r.x,xr.z,0,-xr.x,ts.z,0,-ts.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-ts.y,ts.x,0];return!Vf(t,Fs,Os,zs,Hl)||(t=[1,0,0,0,1,0,0,0,1],!Vf(t,Fs,Os,zs,Hl))?!1:(Gl.crossVectors(_r,xr),t=[Gl.x,Gl.y,Gl.z],Vf(t,Fs,Os,zs,Hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new U,new U,new U,new U,new U,new U,new U,new U],xi=new U,Bl=new Jr,Fs=new U,Os=new U,zs=new U,_r=new U,xr=new U,ts=new U,Yo=new U,Hl=new U,Gl=new U,ns=new U;function Vf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ns.fromArray(n,s);const a=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),f=i.dot(ns);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Zt=new U,Vl=new xe;let ww=0;class fn extends bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ww++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ty,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?Xu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ry(e,this.array)}}class ly extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cy extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Ew=new Jr,$o=new U,Wf=new U;class Rs{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ew.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);const t=$o.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($o,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(Wf)),this.expandByPoint($o.copy(e.center).sub(Wf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Tw=0;const si=new St,Xf=new Xt,ks=new U,Zn=new Jr,Ko=new Jr,an=new U;class Gt extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tw++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rw(e)?cy:ly)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Xf.lookAt(e),Xf.updateMatrix(),this.applyMatrix4(Xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Zn.min,Ko.min),Zn.expandByPoint(an),an.addVectors(Zn.max,Ko.max),Zn.expandByPoint(an)):(Zn.expandByPoint(Ko.min),Zn.expandByPoint(Ko.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)an.fromBufferAttribute(a,l),c&&(ks.fromBufferAttribute(e,l),an.add(ks)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new U,c[C]=new U;const f=new U,d=new U,u=new U,p=new xe,m=new xe,y=new xe,v=new U,h=new U;function g(C,b,L){l[C]=l[b]=l[L]=1,f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,b),u.fromBufferAttribute(i,L),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,b),y.fromBufferAttribute(s,L),d.sub(f),u.sub(f),m.sub(p),y.sub(p);const H=1/(m.x*y.y-y.x*m.y);isFinite(H)&&(v.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(H),h.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(H),a[C].add(v),a[b].add(v),a[L].add(v),c[C].add(h),c[b].add(h),c[L].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,b=x.length;C<b;++C){const L=x[C],H=L.start,W=L.count;for(let D=H,X=H+W;D<X;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new U,E=new U,T=new U,_=new U;function S(C){T.fromBufferAttribute(r,C),_.copy(T);const b=a[C];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),E.crossVectors(_,b);const H=E.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,H)}for(let C=0,b=i.count;C<b;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,f=new U,d=new U;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),y=e.getX(u+1),v=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,v),a.add(f),c.add(f),l.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,d=a.normalized,u=new l.constructor(c.length*f);let p=0,m=0;for(let y=0,v=c.length;y<v;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*f;for(let h=0;h<f;h++)u[m++]=l[p++]}return new fn(u,f,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,d=l.length;f<d;f++){const u=l[f],p=e(u,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){const p=l[d];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],d=s[l];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Aw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ty,this.updateRanges=[],this.version=0,this.uuid=Kr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ag(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ag(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ag(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Kr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Ln=new U;class Mu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Xu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){xu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iy(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ry(e,this.data.array)}}const qf=new U,bw=new U,Rw=new rt;class Tr{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=qf.subVectors(i,t).cross(bw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(qf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Rw.getNormalMatrix(e),r=this.coplanarPoint(qf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Cw=0;class Pi extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cw++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Ra,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vx,this.blendDst=Wx,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tf,this.stencilZFail=Tf,this.stencilZPass=Tf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Tr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ja extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bs;const Zo=new U,Hs=new U,Gs=new U,Vs=new xe,Jo=new xe,uy=new St,Wl=new U,Qo=new U,Xl=new U,lg=new xe,Yf=new xe,cg=new xe;class Su extends Xt{constructor(e=new ja){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Aw(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Mu(i,3,0,!1)),Bs.setAttribute("uv",new Mu(i,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),uy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ql(Wl.set(-.5,-.5,0),Gs,o,Hs,r,s),ql(Qo.set(.5,-.5,0),Gs,o,Hs,r,s),ql(Xl.set(.5,.5,0),Gs,o,Hs,r,s),lg.set(0,0),Yf.set(1,0),cg.set(1,1);let a=e.ray.intersectTriangle(Wl,Qo,Xl,!1,Zo);if(a===null&&(ql(Qo.set(-.5,.5,0),Gs,o,Hs,r,s),Yf.set(0,1),a=e.ray.intersectTriangle(Wl,Xl,Qo,!1,Zo),a===null))return;const c=e.ray.origin.distanceTo(Zo);c<e.near||c>e.far||t.push({distance:c,point:Zo.clone(),uv:li.getInterpolation(Zo,Wl,Qo,Xl,lg,Yf,cg,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ql(n,e,t,i,r,s){Vs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Jo.x=s*Vs.x-r*Vs.y,Jo.y=r*Vs.x+s*Vs.y):Jo.copy(Vs),n.copy(e),n.x+=Jo.x,n.y+=Jo.y,n.applyMatrix4(uy)}const Ji=new U,$f=new U,Yl=new U,$l=new U;class gm{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$f.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),$l.copy(this.origin).sub($f);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=$l.dot(this.direction),c=-$l.dot(Yl),l=$l.lengthSq(),f=Math.abs(1-o*o);let d,u,p,m;if(f>0)if(d=o*c-a,u=o*a-c,m=s*f,d>=0)if(u>=-m)if(u<=m){const y=1/f;d*=y,u*=y,p=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy($f).addScaledVector(Yl,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,d=e.x-o.x,u=e.y-o.y,p=e.z-o.z,m=t.x-o.x,y=t.y-o.y,v=t.z-o.z,h=i.x-o.x,g=i.y-o.y,x=i.z-o.z,M=Math.abs(c),E=Math.abs(l),T=Math.abs(f);let _,S,C,b,L,H,W,D,X,O,P,F;if(M>=E&&M>=T?(C=c,H=d,X=m,F=h,c>=0?(_=l,S=f,b=u,L=p,W=y,D=v,O=g,P=x):(_=f,S=l,b=p,L=u,W=v,D=y,O=x,P=g)):E>=T?(C=l,H=u,X=y,F=g,l>=0?(_=f,S=c,b=p,L=d,W=v,D=m,O=x,P=h):(_=c,S=f,b=d,L=p,W=m,D=v,O=h,P=x)):(C=f,H=p,X=v,F=x,f>=0?(_=c,S=l,b=d,L=u,W=m,D=y,O=h,P=g):(_=l,S=c,b=u,L=d,W=y,D=m,O=g,P=h)),C===0)return null;const R=_/C,N=S/C,q=1/C,j=b-R*H,Ee=L-N*H,K=W-R*X,ge=D-N*X,ye=O-R*F,Me=P-N*F,Se=ye*ge-Me*K,Be=j*Me-Ee*ye,nt=K*Ee-ge*j;if(r){if(Se<0||Be<0||nt<0)return null}else if((Se<0||Be<0||nt<0)&&(Se>0||Be>0||nt>0))return null;const te=Se+Be+nt;if(te===0)return null;const _e=q*(Se*H+Be*X+nt*F);return(te>0?_e<0:_e>0)?null:this.at(_e/te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ws extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ug=new St,is=new gm,Kl=new Rs,fg=new U,Zl=new U,Jl=new U,Ql=new U,Kf=new U,jl=new U,hg=new U,ec=new U;class ot extends Xt{constructor(e=new Gt,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){jl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],d=s[c];f!==0&&(Kf.fromBufferAttribute(d,e),o?jl.addScaledVector(Kf,f):jl.addScaledVector(Kf.sub(t),f))}t.add(jl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(Kl.containsPoint(is.origin)===!1&&(is.intersectSphere(Kl,fg)===null||is.origin.distanceToSquared(fg)>(e.far-e.near)**2))&&(ug.copy(s).invert(),is.copy(e.ray).applyMatrix4(ug),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){const v=u[m],h=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,E=x;M<E;M+=3){const T=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);r=tc(this,h,e,i,l,f,d,T,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=m,h=y;v<h;v+=3){const g=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);r=tc(this,o,e,i,l,f,d,g,x,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){const v=u[m],h=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,E=x;M<E;M+=3){const T=M,_=M+1,S=M+2;r=tc(this,h,e,i,l,f,d,T,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let v=m,h=y;v<h;v+=3){const g=v,x=v+1,M=v+2;r=tc(this,o,e,i,l,f,d,g,x,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Pw(n,e,t,i,r,s,o,a){let c;if(e.side===bn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ms,a),c===null)return null;ec.copy(a),ec.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ec);return l<t.near||l>t.far?null:{distance:l,point:ec.clone(),object:n}}function tc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Zl),n.getVertexPosition(c,Jl),n.getVertexPosition(l,Ql);const f=Pw(n,e,t,i,Zl,Jl,Ql,hg);if(f){const d=new U;li.getBarycoord(hg,Zl,Jl,Ql,d),r&&(f.uv=li.getInterpolatedAttribute(r,a,c,l,d,new xe)),s&&(f.uv1=li.getInterpolatedAttribute(s,a,c,l,d,new xe)),o&&(f.normal=li.getInterpolatedAttribute(o,a,c,l,d,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new U,materialIndex:0};li.getNormal(Zl,Jl,Ql,u.normal),f.face=u,f.barycoord=d}return f}class fy extends Rn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=mn,f=mn,d,u){super(null,o,a,c,l,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dg extends fn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new St,pg=new St,nc=[],mg=new Jr,Lw=new St,jo=new ot,ea=new Rs;class Iw extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Lw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),mg.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(mg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),ea.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ws),pg.multiplyMatrices(i,Ws),jo.matrixWorld=pg,jo.raycast(e,nc);for(let o=0,a=nc.length;o<a;o++){const c=nc[o];c.instanceId=s,c.object=this,t.push(c)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new fy(new Float32Array(r*this.count),r,this.count,cm,wi));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rs=new Rs,Nw=new xe(.5,.5),ic=new U;class el{constructor(e=new Tr,t=new Tr,i=new Tr,r=new Tr,s=new Tr,o=new Tr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],d=s[5],u=s[6],p=s[7],m=s[8],y=s[9],v=s[10],h=s[11],g=s[12],x=s[13],M=s[14],E=s[15];if(r[0].setComponents(l-o,p-f,h-m,E-g).normalize(),r[1].setComponents(l+o,p+f,h+m,E+g).normalize(),r[2].setComponents(l+a,p+d,h+y,E+x).normalize(),r[3].setComponents(l-a,p-d,h-y,E-x).normalize(),i)r[4].setComponents(c,u,v,M).normalize(),r[5].setComponents(l-c,p-u,h-v,E-M).normalize();else if(r[4].setComponents(l-c,p-u,h-v,E-M).normalize(),t===Ei)r[5].setComponents(l+c,p+u,h+v,E+M).normalize();else if(t===Qa)r[5].setComponents(c,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=Nw.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ic.x=r.normal.x>0?e.max.x:e.min.x,ic.y=r.normal.y>0?e.max.y:e.min.y,ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gg=new St;class vm{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];gg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new el),i[r].setFromProjectionMatrix(gg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new vm().copy(this)}}class hy extends Pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wu=new U,Eu=new U,vg=new St,ta=new gm,rc=new Rs,Zf=new U,_g=new U;class Dw extends Xt{constructor(e=new Gt,t=new hy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)wu.fromBufferAttribute(t,r-1),Eu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=wu.distanceTo(Eu);e.setAttribute("lineDistance",new vt(i,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),rc.radius+=s,e.ray.intersectsSphere(rc)===!1)return;vg.copy(r).invert(),ta.copy(e.ray).applyMatrix4(vg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){const p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=p,v=m-1;y<v;y+=l){const h=f.getX(y),g=f.getX(y+1),x=sc(this,e,ta,c,h,g,y);x&&t.push(x)}if(this.isLineLoop){const y=f.getX(m-1),v=f.getX(p),h=sc(this,e,ta,c,y,v,m-1);h&&t.push(h)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=p,v=m-1;y<v;y+=l){const h=sc(this,e,ta,c,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){const y=sc(this,e,ta,c,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function sc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(wu.fromBufferAttribute(a,r),Eu.fromBufferAttribute(a,s),t.distanceSqToSegment(wu,Eu,Zf,_g)>i)return;Zf.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Zf);if(!(l<e.near||l>e.far))return{distance:l,point:_g.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const xg=new U,yg=new U;class dy extends Dw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)xg.fromBufferAttribute(t,r),yg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+xg.distanceTo(yg);e.setAttribute("lineDistance",new vt(i,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class py extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mg=new St,Yd=new gm,oc=new Rs,ac=new U;class my extends Xt{constructor(e=new Gt,t=new py){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),oc.radius+=s,e.ray.intersectsSphere(oc)===!1)return;Mg.copy(r).invert(),Yd.copy(e.ray).applyMatrix4(Mg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=u,y=p;m<y;m++){const v=l.getX(m);ac.fromBufferAttribute(d,v),Sg(ac,v,c,r,e,t,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,y=p;m<y;m++)ac.fromBufferAttribute(d,m),Sg(ac,m,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Sg(n,e,t,i,r,s,o){const a=Yd.distanceSqToPoint(n);if(a<t){const c=new U;Yd.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class gy extends Rn{constructor(e=[],t=Eo,i,r,s,o,a,c,l,f){super(e,t,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Uw extends Rn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bo extends Rn{constructor(e,t,i=Bi,r,s,o,a=mn,c=mn,l,f=Xr,d=1){if(f!==Xr&&f!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class vy extends bo{constructor(e,t=Bi,i=Eo,r,s,o=mn,a=mn,c,l=Xr){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _y extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gi extends Gt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],d=[];let u=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(d,2));function m(y,v,h,g,x,M,E,T,_,S,C){const b=M/_,L=E/S,H=M/2,W=E/2,D=T/2,X=_+1,O=S+1;let P=0,F=0;const R=new U;for(let N=0;N<O;N++){const q=N*L-W;for(let j=0;j<X;j++){const Ee=j*b-H;R[y]=Ee*g,R[v]=q*x,R[h]=D,l.push(R.x,R.y,R.z),R[y]=0,R[v]=0,R[h]=T>0?1:-1,f.push(R.x,R.y,R.z),d.push(j/_),d.push(1-N/S),P+=1}}for(let N=0;N<S;N++)for(let q=0;q<_;q++){const j=u+q+X*N,Ee=u+q+X*(N+1),K=u+(q+1)+X*(N+1),ge=u+(q+1)+X*N;c.push(j,Ee,ge),c.push(Ee,K,ge),F+=6}a.addGroup(p,F,C),p+=F,u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class qu extends Gt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],f=t/2,d=Math.PI/2*e,u=t,p=2*d+u,m=i*2+s,y=r+1,v=new U,h=new U;for(let g=0;g<=m;g++){let x=0,M=0,E=0,T=0;if(g<=i){const C=g/i,b=C*Math.PI/2;M=-f-e*Math.cos(b),E=e*Math.sin(b),T=-e*Math.cos(b),x=C*d}else if(g<=i+s){const C=(g-i)/s;M=-f+C*t,E=e,T=0,x=d+C*u}else{const C=(g-i-s)/i,b=C*Math.PI/2;M=f+e*Math.sin(b),E=e*Math.cos(b),T=e*Math.sin(b),x=d+u+C*d}const _=Math.max(0,Math.min(1,x/p));let S=0;g===0?S=.5/r:g===m&&(S=-.5/r);for(let C=0;C<=r;C++){const b=C/r,L=b*Math.PI*2,H=Math.sin(L),W=Math.cos(L);h.x=-E*W,h.y=M,h.z=E*H,a.push(h.x,h.y,h.z),v.set(-E*W,T,E*H),v.normalize(),c.push(v.x,v.y,v.z),l.push(b+S,_)}if(g>0){const C=(g-1)*y;for(let b=0;b<r;b++){const L=C+b,H=C+b+1,W=g*y+b,D=g*y+b+1;o.push(L,H,W),o.push(H,D,W)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class hl extends Gt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new U,f=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,c.push(f.x,f.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hi extends Gt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],d=[],u=[],p=[];let m=0;const y=[],v=i/2;let h=0;g(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(p,2));function g(){const M=new U,E=new U;let T=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const C=[],b=S/s,L=b*(t-e)+e;for(let H=0;H<=r;H++){const W=H/r,D=W*c+a,X=Math.sin(D),O=Math.cos(D);E.x=L*X,E.y=-b*i+v,E.z=L*O,d.push(E.x,E.y,E.z),M.set(X,_,O).normalize(),u.push(M.x,M.y,M.z),p.push(W,1-b),C.push(m++)}y.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const b=y[C][S],L=y[C+1][S],H=y[C+1][S+1],W=y[C][S+1];(e>0||C!==0)&&(f.push(b,L,W),T+=3),(t>0||C!==s-1)&&(f.push(L,H,W),T+=3)}l.addGroup(h,T,0),h+=T}function x(M){const E=m,T=new xe,_=new U;let S=0;const C=M===!0?e:t,b=M===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,v*b,0),u.push(0,b,0),p.push(.5,.5),m++;const L=m;for(let H=0;H<=r;H++){const D=H/r*c+a,X=Math.cos(D),O=Math.sin(D);_.x=C*O,_.y=v*b,_.z=C*X,d.push(_.x,_.y,_.z),u.push(0,b,0),T.x=X*.5+.5,T.y=O*.5*b+.5,p.push(T.x,T.y),m++}for(let H=0;H<r;H++){const W=E+H,D=L+H;M===!0?f.push(D,D+1,W):f.push(D+1,D,W),S+=3}l.addGroup(h,S,M===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dl extends Hi{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new dl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const f=i[r],u=i[r+1]-f,p=(o-f)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new xe:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],o=[],a=new U,c=new St;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const f=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=l&&(l=f,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ut(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ut(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class _m extends Vi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*f-p*d+this.aX,l=u*d+p*f+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Fw extends _m{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xm(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,d){let u=(o-s)/l-(a-s)/(l+f)+(a-o)/f,p=(a-o)/f-(c-o)/(f+d)+(c-a)/d;u*=f,p*=f,r(o,a,u,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const wg=new U,Eg=new U,Jf=new xm,Qf=new xm,jf=new xm;class Ow extends Vi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(Eg.subVectors(r[0],r[1]).add(r[0]),l=Eg);const d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(wg.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=wg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p);y<1e-4&&(y=1),m<1e-4&&(m=y),v<1e-4&&(v=y),Jf.initNonuniformCatmullRom(l.x,d.x,u.x,f.x,m,y,v),Qf.initNonuniformCatmullRom(l.y,d.y,u.y,f.y,m,y,v),jf.initNonuniformCatmullRom(l.z,d.z,u.z,f.z,m,y,v)}else this.curveType==="catmullrom"&&(Jf.initCatmullRom(l.x,d.x,u.x,f.x,this.tension),Qf.initCatmullRom(l.y,d.y,u.y,f.y,this.tension),jf.initCatmullRom(l.z,d.z,u.z,f.z,this.tension));return i.set(Jf.calc(c),Qf.calc(c),jf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function zw(n,e){const t=1-n;return t*t*e}function kw(n,e){return 2*(1-n)*n*e}function Bw(n,e){return n*n*e}function Ca(n,e,t,i){return zw(n,e)+kw(n,t)+Bw(n,i)}function Hw(n,e){const t=1-n;return t*t*t*e}function Gw(n,e){const t=1-n;return 3*t*t*n*e}function Vw(n,e){return 3*(1-n)*n*n*e}function Ww(n,e){return n*n*n*e}function Pa(n,e,t,i,r){return Hw(n,e)+Gw(n,t)+Vw(n,i)+Ww(n,r)}class xy extends Vi{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xw extends Vi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y),Pa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yy extends Vi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qw extends Vi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class My extends Vi{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yw extends Vi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y),Ca(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sy extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Tg(a,c.x,l.x,f.x,d.x),Tg(a,c.y,l.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new xe().fromArray(r))}return this}}var $d=Object.freeze({__proto__:null,ArcCurve:Fw,CatmullRomCurve3:Ow,CubicBezierCurve:xy,CubicBezierCurve3:Xw,EllipseCurve:_m,LineCurve:yy,LineCurve3:qw,QuadraticBezierCurve:My,QuadraticBezierCurve3:Yw,SplineCurve:Sy});class $w extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $d[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new $d[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Ag extends $w{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new yy(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new My(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new xy(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Sy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){const l=new _m(e,t,i,r,s,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class wy extends Ag{constructor(e){super(e),this.uuid=Kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ag().fromJSON(r))}return this}}function Kw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Ey(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=eE(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let f=a,d=c;for(let u=t;u<r;u+=t){const p=n[u],m=n[u+1];p<a&&(a=p),m<c&&(c=m),p>f&&(f=p),m>d&&(d=m)}l=Math.max(f-a,d-c),l=l!==0?32767/l:0}return tl(s,o,t,a,c,l,0),o}function Ey(n,e,t,i,r){let s;if(r===fE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=bg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=bg(o/i|0,n[o],n[o+1],s);return s&&Ro(s,s.next)&&(il(s),s=s.next),s}function Es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ro(t,t.next)||kt(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function tl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&sE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?Jw(n,i,r,s):Zw(n)){e.push(c.i,n.i,l.i),il(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Qw(Es(n),e),tl(n,e,t,i,r,s,2)):o===2&&jw(n,e,t,i,r,s):tl(Es(n),e,t,i,r,s,1);break}}}function Zw(n){const e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,f=Math.min(r,s,o),d=Math.min(a,c,l),u=Math.max(r,s,o),p=Math.max(a,c,l);let m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=d&&m.y<=p&&ma(r,a,s,c,o,l,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(kt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,f=r.y,d=s.y,u=o.y,p=Math.min(a,c,l),m=Math.min(f,d,u),y=Math.max(a,c,l),v=Math.max(f,d,u),h=Kd(p,m,e,t,i),g=Kd(y,v,e,t,i);let x=n.prevZ,M=n.nextZ;for(;x&&x.z>=h&&M&&M.z<=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=v&&x!==r&&x!==o&&ma(a,f,c,d,l,u,x.x,x.y)&&kt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=v&&M!==r&&M!==o&&ma(a,f,c,d,l,u,M.x,M.y)&&kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=h;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=v&&x!==r&&x!==o&&ma(a,f,c,d,l,u,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=g;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=v&&M!==r&&M!==o&&ma(a,f,c,d,l,u,M.x,M.y)&&kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ro(i,r)&&Ay(i,t,t.next,r)&&nl(i,r)&&nl(r,i)&&(e.push(i.i,t.i,r.i),il(t),il(t.next),t=n=r),t=t.next}while(t!==n);return Es(t)}function jw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lE(o,a)){let c=by(o,a);o=Es(o,o.next),c=Es(c,c.next),tl(o,e,t,i,r,s,0),tl(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function eE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Ey(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(aE(l))}r.sort(tE);for(let s=0;s<r.length;s++)t=nE(r[s],t);return t}function tE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function nE(n,e){const t=iE(n,e);if(!t)return e;const i=by(t,n);return Es(i,i.next),Es(t,t.next)}function iE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Ro(n,t))return t;do{if(Ro(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Ty(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);nl(t,n)&&(d<f||d===f&&(t.x>o.x||t.x===o.x&&rE(o,t)))&&(o=t,f=d)}t=t.next}while(t!==a);return o}function rE(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function sE(n,e,t,i){let r=n;do r.z===0&&(r.z=Kd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,oE(r)}function oE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Kd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function aE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ty(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ma(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Ty(n,e,t,i,r,s,o,a)}function lE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!cE(n,e)&&(nl(n,e)&&nl(e,n)&&uE(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Ro(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ro(n,e){return n.x===e.x&&n.y===e.y}function Ay(n,e,t,i){const r=cc(kt(n,e,t)),s=cc(kt(n,e,i)),o=cc(kt(t,i,n)),a=cc(kt(t,i,e));return!!(r!==s&&o!==a||r===0&&lc(n,t,e)||s===0&&lc(n,i,e)||o===0&&lc(t,n,i)||a===0&&lc(t,e,i))}function lc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cc(n){return n>0?1:n<0?-1:0}function cE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ay(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function nl(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function uE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function by(n,e){const t=Zd(n.i,n.x,n.y),i=Zd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function bg(n,e,t,i){const r=Zd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class hE{static triangulate(e,t,i=2){return Kw(e,t,i)}}class ao{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ao.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Rg(e),Cg(i,e);let o=e.length;t.forEach(Rg);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Cg(i,t[c]);const a=hE.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Rg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ym extends Gt{constructor(e=new wy([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:dE;let x,M=!1,E,T,_,S;if(h){x=h.getSpacedPoints(f),M=!0,u=!1;const J=h.isCatmullRomCurve3?h.closed:!1;E=h.computeFrenetFrames(f,J),T=new U,_=new U,S=new U}u||(v=0,p=0,m=0,y=0);const C=a.extractPoints(l);let b=C.shape;const L=C.holes;if(!ao.isClockWise(b)){b=b.reverse();for(let J=0,re=L.length;J<re;J++){const ae=L[J];ao.isClockWise(ae)&&(L[J]=ae.reverse())}}function W(J){const ae=10000000000000001e-36;let ie=J[0];for(let fe=1;fe<=J.length;fe++){const Ue=fe%J.length,De=J[Ue],Ve=De.x-ie.x,Te=De.y-ie.y,Ze=Ve*Ve+Te*Te,k=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(ie.x),Math.abs(ie.y)),at=ae*k*k;if(Ze<=at){J.splice(Ue,1),fe--;continue}ie=De}}W(b),L.forEach(W);const D=L.length,X=b;for(let J=0;J<D;J++){const re=L[J];b=b.concat(re)}function O(J,re,ae){return re||xt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(re,ae)}const P=b.length;function F(J,re,ae){let ie,fe,Ue;const De=J.x-re.x,Ve=J.y-re.y,Te=ae.x-J.x,Ze=ae.y-J.y,k=De*De+Ve*Ve,at=De*Ze-Ve*Te;if(Math.abs(at)>Number.EPSILON){const Qe=Math.sqrt(k),ht=Math.sqrt(Te*Te+Ze*Ze),Ae=re.x-Ve/Qe,gt=re.y+De/Qe,He=ae.x-Ze/ht,je=ae.y+Te/ht,I=((He-Ae)*Ze-(je-gt)*Te)/(De*Ze-Ve*Te);ie=Ae+De*I-J.x,fe=gt+Ve*I-J.y;const w=ie*ie+fe*fe;if(w<=2)return new xe(ie,fe);Ue=Math.sqrt(w/2)}else{let Qe=!1;De>Number.EPSILON?Te>Number.EPSILON&&(Qe=!0):De<-Number.EPSILON?Te<-Number.EPSILON&&(Qe=!0):Math.sign(Ve)===Math.sign(Ze)&&(Qe=!0),Qe?(ie=-Ve,fe=De,Ue=Math.sqrt(k)):(ie=De,fe=Ve,Ue=Math.sqrt(k/2))}return new xe(ie/Ue,fe/Ue)}const R=[];for(let J=0,re=X.length,ae=re-1,ie=J+1;J<re;J++,ae++,ie++)ae===re&&(ae=0),ie===re&&(ie=0),R[J]=F(X[J],X[ae],X[ie]);const N=[];let q,j=R.concat();for(let J=0,re=D;J<re;J++){const ae=L[J];q=[];for(let ie=0,fe=ae.length,Ue=fe-1,De=ie+1;ie<fe;ie++,Ue++,De++)Ue===fe&&(Ue=0),De===fe&&(De=0),q[ie]=F(ae[ie],ae[Ue],ae[De]);N.push(q),j=j.concat(q)}let Ee;if(v===0)Ee=ao.triangulateShape(X,L);else{const J=[],re=[];for(let ae=0;ae<v;ae++){const ie=ae/v,fe=p*Math.cos(ie*Math.PI/2),Ue=m*Math.sin(ie*Math.PI/2)+y;for(let De=0,Ve=X.length;De<Ve;De++){const Te=O(X[De],R[De],Ue);Be(Te.x,Te.y,-fe),ie===0&&J.push(Te)}for(let De=0,Ve=D;De<Ve;De++){const Te=L[De];q=N[De];const Ze=[];for(let k=0,at=Te.length;k<at;k++){const Qe=O(Te[k],q[k],Ue);Be(Qe.x,Qe.y,-fe),ie===0&&Ze.push(Qe)}ie===0&&re.push(Ze)}}Ee=ao.triangulateShape(J,re)}const K=Ee.length,ge=m+y;for(let J=0;J<P;J++){const re=u?O(b[J],j[J],ge):b[J];M?(_.copy(E.normals[0]).multiplyScalar(re.x),T.copy(E.binormals[0]).multiplyScalar(re.y),S.copy(x[0]).add(_).add(T),Be(S.x,S.y,S.z)):Be(re.x,re.y,0)}for(let J=1;J<=f;J++)for(let re=0;re<P;re++){const ae=u?O(b[re],j[re],ge):b[re];M?(_.copy(E.normals[J]).multiplyScalar(ae.x),T.copy(E.binormals[J]).multiplyScalar(ae.y),S.copy(x[J]).add(_).add(T),Be(S.x,S.y,S.z)):Be(ae.x,ae.y,d/f*J)}for(let J=v-1;J>=0;J--){const re=J/v,ae=p*Math.cos(re*Math.PI/2),ie=m*Math.sin(re*Math.PI/2)+y;for(let fe=0,Ue=X.length;fe<Ue;fe++){const De=O(X[fe],R[fe],ie);Be(De.x,De.y,d+ae)}for(let fe=0,Ue=L.length;fe<Ue;fe++){const De=L[fe];q=N[fe];for(let Ve=0,Te=De.length;Ve<Te;Ve++){const Ze=O(De[Ve],q[Ve],ie);M?Be(Ze.x,Ze.y+x[f-1].y,x[f-1].x+ae):Be(Ze.x,Ze.y,d+ae)}}}ye(),Me();function ye(){const J=r.length/3;if(u){let re=0,ae=P*re;for(let ie=0;ie<K;ie++){const fe=Ee[ie];nt(fe[2]+ae,fe[1]+ae,fe[0]+ae)}re=f+v*2,ae=P*re;for(let ie=0;ie<K;ie++){const fe=Ee[ie];nt(fe[0]+ae,fe[1]+ae,fe[2]+ae)}}else{for(let re=0;re<K;re++){const ae=Ee[re];nt(ae[2],ae[1],ae[0])}for(let re=0;re<K;re++){const ae=Ee[re];nt(ae[0]+P*f,ae[1]+P*f,ae[2]+P*f)}}i.addGroup(J,r.length/3-J,0)}function Me(){const J=r.length/3;let re=0;Se(X,re),re+=X.length;for(let ae=0,ie=L.length;ae<ie;ae++){const fe=L[ae];Se(fe,re),re+=fe.length}i.addGroup(J,r.length/3-J,1)}function Se(J,re){let ae=J.length;for(;--ae>=0;){const ie=ae;let fe=ae-1;fe<0&&(fe=J.length-1);for(let Ue=0,De=f+v*2;Ue<De;Ue++){const Ve=P*Ue,Te=P*(Ue+1),Ze=re+ie+Ve,k=re+fe+Ve,at=re+fe+Te,Qe=re+ie+Te;te(Ze,k,at,Qe)}}}function Be(J,re,ae){c.push(J),c.push(re),c.push(ae)}function nt(J,re,ae){_e(J),_e(re),_e(ae);const ie=r.length/3,fe=g.generateTopUV(i,r,ie-3,ie-2,ie-1);pe(fe[0]),pe(fe[1]),pe(fe[2])}function te(J,re,ae,ie){_e(J),_e(re),_e(ie),_e(re),_e(ae),_e(ie);const fe=r.length/3,Ue=g.generateSideWallUV(i,r,fe-6,fe-3,fe-2,fe-1);pe(Ue[0]),pe(Ue[1]),pe(Ue[3]),pe(Ue[1]),pe(Ue[2]),pe(Ue[3])}function _e(J){r.push(c[J*3+0]),r.push(c[J*3+1]),r.push(c[J*3+2])}function pe(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return pE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new $d[r.type]().fromJSON(r)),new ym(i,e.options)}}const dE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],f=e[r*3+1];return[new xe(s,o),new xe(a,c),new xe(l,f)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],f=e[i*3+1],d=e[i*3+2],u=e[r*3],p=e[r*3+1],m=e[r*3+2],y=e[s*3],v=e[s*3+1],h=e[s*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-d),new xe(u,1-m),new xe(y,1-h)]:[new xe(a,1-c),new xe(f,1-d),new xe(p,1-m),new xe(v,1-h)]}};function pE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hr extends Gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,d=e/a,u=t/c,p=[],m=[],y=[],v=[];for(let h=0;h<f;h++){const g=h*u-o;for(let x=0;x<l;x++){const M=x*d-s;m.push(M,-g,0),y.push(0,0,1),v.push(x/a),v.push(1-h/c)}}for(let h=0;h<c;h++)for(let g=0;g<a;g++){const x=g+l*h,M=g+l*(h+1),E=g+1+l*(h+1),T=g+1+l*h;p.push(x,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.width,e.height,e.widthSegments,e.heightSegments)}}class $n extends Gt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],d=new U,u=new U,p=[],m=[],y=[],v=[];for(let h=0;h<=i;h++){const g=[],x=h/i,M=o+x*a,E=e*Math.cos(M),T=Math.sqrt(e*e-E*E);let _=0;h===0&&o===0?_=.5/t:h===i&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const C=S/t,b=r+C*s;d.x=-T*Math.cos(b),d.y=E,d.z=T*Math.sin(b),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),v.push(C+_,1-x),g.push(l++)}f.push(g)}for(let h=0;h<i;h++)for(let g=0;g<t;g++){const x=f[h][g+1],M=f[h][g],E=f[h+1][g],T=f[h+1][g+1];(h!==0||o>0)&&p.push(x,M,T),(h!==i-1||c<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mm extends Gt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const c=[],l=[],f=[],d=[],u=new U,p=new U,m=new U;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let h=0;h<=r;h++){const g=h/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),l.push(p.x,p.y,p.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),m.subVectors(p,u).normalize(),f.push(m.x,m.y,m.z),d.push(h/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const h=(r+1)*y+v-1,g=(r+1)*(y-1)+v-1,x=(r+1)*(y-1)+v,M=(r+1)*y+v;c.push(h,g,M),c.push(g,x,M)}this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Co(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Pg(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Pg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Nn(n){const e={};for(let t=0;t<n.length;t++){const i=Co(n[t]);for(const r in i)e[r]=i[r]}return e}function Pg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ry(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const rl={clone:Co,merge:Nn};var gE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gE,this.fragmentShader=vE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=mE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cy extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Wt extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _E extends Pi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Vu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lg extends Pi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new $e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class xE extends Pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Vu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yE extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ME extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class pl extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Py extends pl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const eh=new St,Ig=new U,Ng=new U;class Sm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ig),Ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ng),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Qa||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uc=new U,fc=new Zr,Ii=new U;class Ly extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uc,fc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,fc,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uc,fc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,fc,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yr=new U,Dg=new xe,Ug=new xe;class Gn extends Ly{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yu*2*Math.atan(Math.tan(bf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,Dg,Ug),t.subVectors(Ug,Dg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class SE extends Sm{constructor(){super(new Gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=yu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class wE extends pl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new SE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class EE extends Sm{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}}class TE extends pl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new EE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class wm extends Ly{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class AE extends Sm{constructor(){super(new wm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jd extends pl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new AE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Xs=-90,qs=1;class Qd extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(Xs,qs,e,t);r.layers=this.layers,this.add(r);const s=new Gn(Xs,qs,e,t);s.layers=this.layers,this.add(s);const o=new Gn(Xs,qs,e,t);o.layers=this.layers,this.add(o);const a=new Gn(Xs,qs,e,t);a.layers=this.layers,this.add(a);const c=new Gn(Xs,qs,e,t);c.layers=this.layers,this.add(c);const l=new Gn(Xs,qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class bE extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class RE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=CE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function CE(){this._document.hidden===!1&&this.reset()}function Fg(n,e,t,i){const r=PE(i);switch(t){case Zx:return n*e;case cm:return n*e/r.components*r.byteLength;case um:return n*e/r.components*r.byteLength;case Ss:return n*e*2/r.components*r.byteLength;case fm:return n*e*2/r.components*r.byteLength;case Jx:return n*e*3/r.components*r.byteLength;case Oi:return n*e*4/r.components*r.byteLength;case hm:return n*e*4/r.components*r.byteLength;case Oc:case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kc:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _d:case yd:return Math.max(n,16)*Math.max(e,8)/4;case vd:case xd:return Math.max(n,8)*Math.max(e,8)/2;case Md:case Sd:case Ed:case Td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wd:case pu:case Ad:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Id:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ud:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Od:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hd:case Gd:case Vd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wd:case Xd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mu:case qd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function PE(n){switch(n){case jn:case qx:return{byteLength:1,components:1};case Ja:case Yx:case On:return{byteLength:2,components:1};case am:case lm:return{byteLength:2,components:4};case Bi:case om:case wi:return{byteLength:4,components:1};case $x:case Kx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jp}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Iy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function LE(n){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const f=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,f);else{d.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<d.length;p++){const m=d[u],y=d[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){const y=d[p];n.bufferSubData(l,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var IE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NE=`#ifdef USE_ALPHAHASH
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
#endif`,DE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zE=`#ifdef USE_AOMAP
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
#endif`,kE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BE=`#ifdef USE_BATCHING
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
#endif`,HE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,WE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XE=`#ifdef USE_IRIDESCENCE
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
#endif`,qE=`#ifdef USE_BUMPMAP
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
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tT=`#define PI 3.141592653589793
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
} // validated`,nT=`vec3 transformedNormal = objectNormal;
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
#endif`,iT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aT="gl_FragColor = linearToOutputTexel( gl_FragColor );",lT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cT=`#ifdef USE_ENVMAP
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
#endif`,uT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fT=`#ifdef USE_ENVMAP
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
#endif`,hT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dT=`#ifdef USE_ENVMAP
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
#endif`,pT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_T=`#ifdef USE_GRADIENTMAP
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
}`,xT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,MT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ST=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wT=`#ifdef USE_ENVMAP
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
#endif`,ET=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RT=`PhysicalMaterial material;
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
#endif`,CT=`uniform sampler2D dfgLUT;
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
}`,PT=`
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
#endif`,LT=`#if defined( RE_IndirectDiffuse )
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
#endif`,IT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,DT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HT=`#if defined( USE_POINTS_UV )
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
#endif`,GT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XT=`#if defined( USE_MORPHCOLORS )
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
#endif`,qT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YT=`#ifdef USE_MORPHTARGETS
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
#endif`,$T=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e2=`#ifdef USE_NORMALMAP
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
#endif`,t2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g2=`float getShadowMask() {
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
}`,v2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,x2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y2=`#ifdef USE_SKINNING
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
#endif`,M2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,A2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I2=`uniform sampler2D t2D;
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`uniform float backgroundBlurriness;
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`#include <common>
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
}`,z2=`#if DEPTH_PACKING == 3200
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
}`,k2=`#define DISTANCE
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
}`,B2=`#define DISTANCE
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#define LAMBERT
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
}`,$2=`#define LAMBERT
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
}`,K2=`#define MATCAP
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
}`,Z2=`#define MATCAP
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
}`,J2=`#define NORMAL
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
}`,Q2=`#define NORMAL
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
}`,j2=`#define PHONG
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
}`,eA=`#define PHONG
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
}`,tA=`#define STANDARD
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
}`,nA=`#define STANDARD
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
}`,iA=`#define TOON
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
}`,rA=`#define TOON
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
}`,sA=`uniform float size;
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
}`,oA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,lA=`uniform vec3 color;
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
}`,cA=`uniform float rotation;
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
}`,uA=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:IE,alphahash_pars_fragment:NE,alphamap_fragment:DE,alphamap_pars_fragment:UE,alphatest_fragment:FE,alphatest_pars_fragment:OE,aomap_fragment:zE,aomap_pars_fragment:kE,batching_pars_vertex:BE,batching_vertex:HE,begin_vertex:GE,beginnormal_vertex:VE,bsdfs:WE,iridescence_fragment:XE,bumpmap_pars_fragment:qE,clipping_planes_fragment:YE,clipping_planes_pars_fragment:$E,clipping_planes_pars_vertex:KE,clipping_planes_vertex:ZE,color_fragment:JE,color_pars_fragment:QE,color_pars_vertex:jE,color_vertex:eT,common:tT,defaultnormal_vertex:nT,displacementmap_pars_vertex:iT,displacementmap_vertex:rT,emissivemap_fragment:sT,emissivemap_pars_fragment:oT,colorspace_fragment:aT,colorspace_pars_fragment:lT,envmap_fragment:cT,envmap_common_pars_fragment:uT,envmap_pars_fragment:fT,envmap_pars_vertex:hT,envmap_physical_pars_fragment:wT,envmap_vertex:dT,fog_vertex:pT,fog_pars_vertex:mT,fog_fragment:gT,fog_pars_fragment:vT,gradientmap_pars_fragment:_T,lightmap_pars_fragment:xT,lights_lambert_fragment:yT,lights_lambert_pars_fragment:MT,lights_pars_begin:ST,lights_toon_fragment:ET,lights_toon_pars_fragment:TT,lights_phong_fragment:AT,lights_phong_pars_fragment:bT,lights_physical_fragment:RT,lights_physical_pars_fragment:CT,lights_fragment_begin:PT,lights_fragment_maps:LT,lights_fragment_end:IT,lightprobes_pars_fragment:NT,logdepthbuf_fragment:DT,logdepthbuf_pars_fragment:UT,logdepthbuf_pars_vertex:FT,logdepthbuf_vertex:OT,map_fragment:zT,map_pars_fragment:kT,map_particle_fragment:BT,map_particle_pars_fragment:HT,metalnessmap_fragment:GT,metalnessmap_pars_fragment:VT,morphinstance_vertex:WT,morphcolor_vertex:XT,morphnormal_vertex:qT,morphtarget_pars_vertex:YT,morphtarget_vertex:$T,normal_fragment_begin:KT,normal_fragment_maps:ZT,normal_pars_fragment:JT,normal_pars_vertex:QT,normal_vertex:jT,normalmap_pars_fragment:e2,clearcoat_normal_fragment_begin:t2,clearcoat_normal_fragment_maps:n2,clearcoat_pars_fragment:i2,iridescence_pars_fragment:r2,opaque_fragment:s2,packing:o2,premultiplied_alpha_fragment:a2,project_vertex:l2,dithering_fragment:c2,dithering_pars_fragment:u2,roughnessmap_fragment:f2,roughnessmap_pars_fragment:h2,shadowmap_pars_fragment:d2,shadowmap_pars_vertex:p2,shadowmap_vertex:m2,shadowmask_pars_fragment:g2,skinbase_vertex:v2,skinning_pars_vertex:_2,skinning_vertex:x2,skinnormal_vertex:y2,specularmap_fragment:M2,specularmap_pars_fragment:S2,tonemapping_fragment:w2,tonemapping_pars_fragment:E2,transmission_fragment:T2,transmission_pars_fragment:A2,uv_pars_fragment:b2,uv_pars_vertex:R2,uv_vertex:C2,worldpos_vertex:P2,background_vert:L2,background_frag:I2,backgroundCube_vert:N2,backgroundCube_frag:D2,cube_vert:U2,cube_frag:F2,depth_vert:O2,depth_frag:z2,distance_vert:k2,distance_frag:B2,equirect_vert:H2,equirect_frag:G2,linedashed_vert:V2,linedashed_frag:W2,meshbasic_vert:X2,meshbasic_frag:q2,meshlambert_vert:Y2,meshlambert_frag:$2,meshmatcap_vert:K2,meshmatcap_frag:Z2,meshnormal_vert:J2,meshnormal_frag:Q2,meshphong_vert:j2,meshphong_frag:eA,meshphysical_vert:tA,meshphysical_frag:nA,meshtoon_vert:iA,meshtoon_frag:rA,points_vert:sA,points_frag:oA,shadow_vert:aA,shadow_frag:lA,sprite_vert:cA,sprite_frag:uA},ke={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ui={basic:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Nn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Nn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new $e(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Nn([ke.points,ke.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Nn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Nn([ke.common,ke.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Nn([ke.sprite,ke.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Nn([ke.common,ke.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Nn([ke.lights,ke.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ui.physical={uniforms:Nn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const hc={r:0,b:0,g:0},fA=new St,Ny=new rt;Ny.set(-1,0,0,0,1,0,0,0,1);function hA(n,e,t,i,r,s){const o=new $e(0);let a=r===!0?0:1,c,l,f=null,d=0,u=null;function p(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const M=g.backgroundBlurriness>0;x=e.get(x,M)}return x}function m(g){let x=!1;const M=p(g);M===null?v(o,a):M&&M.isColor&&(v(M,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(g,x){const M=p(x);M&&M.isCubeTexture?(l===void 0&&(l=new ot(new Gi(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Co(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fA.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ny),l.material.toneMapped=mt.getTransfer(M.colorSpace)!==Tt,(f!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ot(new hr(2,2),new cn({name:"BackgroundMaterial",uniforms:Co(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=mt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,x){g.getRGB(hc,Ry(n)),t.buffers.color.setClear(hc.r,hc.g,hc.b,x,s)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:y,dispose:h}}function dA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(L,H,W,D,X){let O=!1;const P=d(L,D,W,H);s!==P&&(s=P,l(s.object)),O=p(L,D,W,X),O&&m(L,D,W,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(L,H,W,D),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function f(L){return n.deleteVertexArray(L)}function d(L,H,W,D){const X=D.wireframe===!0;let O=i[H.id];O===void 0&&(O={},i[H.id]=O);const P=L.isInstancedMesh===!0?L.id:0;let F=O[P];F===void 0&&(F={},O[P]=F);let R=F[W.id];R===void 0&&(R={},F[W.id]=R);let N=R[X];return N===void 0&&(N=u(c()),R[X]=N),N}function u(L){const H=[],W=[],D=[];for(let X=0;X<t;X++)H[X]=0,W[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:W,attributeDivisors:D,object:L,attributes:{},index:null}}function p(L,H,W,D){const X=s.attributes,O=H.attributes;let P=0;const F=W.getAttributes();for(const R in F)if(F[R].location>=0){const q=X[R];let j=O[R];if(j===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),q===void 0||q.attribute!==j||j&&q.data!==j.data)return!0;P++}return s.attributesNum!==P||s.index!==D}function m(L,H,W,D){const X={},O=H.attributes;let P=0;const F=W.getAttributes();for(const R in F)if(F[R].location>=0){let q=O[R];q===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));const j={};j.attribute=q,q&&q.data&&(j.data=q.data),X[R]=j,P++}s.attributes=X,s.attributesNum=P,s.index=D}function y(){const L=s.newAttributes;for(let H=0,W=L.length;H<W;H++)L[H]=0}function v(L){h(L,0)}function h(L,H){const W=s.newAttributes,D=s.enabledAttributes,X=s.attributeDivisors;W[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),X[L]!==H&&(n.vertexAttribDivisor(L,H),X[L]=H)}function g(){const L=s.newAttributes,H=s.enabledAttributes;for(let W=0,D=H.length;W<D;W++)H[W]!==L[W]&&(n.disableVertexAttribArray(W),H[W]=0)}function x(L,H,W,D,X,O,P){P===!0?n.vertexAttribIPointer(L,H,W,X,O):n.vertexAttribPointer(L,H,W,D,X,O)}function M(L,H,W,D){y();const X=D.attributes,O=W.getAttributes(),P=H.defaultAttributeValues;for(const F in O){const R=O[F];if(R.location>=0){let N=X[F];if(N===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(N=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(N=L.instanceColor)),N!==void 0){const q=N.normalized,j=N.itemSize,Ee=e.get(N);if(Ee===void 0)continue;const K=Ee.buffer,ge=Ee.type,ye=Ee.bytesPerElement,Me=ge===n.INT||ge===n.UNSIGNED_INT||N.gpuType===om;if(N.isInterleavedBufferAttribute){const Se=N.data,Be=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,nt=N.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let te=0;te<R.locationSize;te++)h(R.location+te,Se.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let te=0;te<R.locationSize;te++)v(R.location+te);n.bindBuffer(n.ARRAY_BUFFER,K);for(let te=0;te<R.locationSize;te++)x(R.location+te,j/R.locationSize,ge,q,Be*ye,(nt+j/R.locationSize*te)*ye,Me)}else{if(N.isInstancedBufferAttribute){for(let Se=0;Se<R.locationSize;Se++)h(R.location+Se,N.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Se=0;Se<R.locationSize;Se++)v(R.location+Se);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Se=0;Se<R.locationSize;Se++)x(R.location+Se,j/R.locationSize,ge,q,j*ye,j/R.locationSize*Se*ye,Me)}}else if(P!==void 0){const q=P[F];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(R.location,q);break;case 3:n.vertexAttrib3fv(R.location,q);break;case 4:n.vertexAttrib4fv(R.location,q);break;default:n.vertexAttrib1fv(R.location,q)}}}}g()}function E(){C();for(const L in i){const H=i[L];for(const W in H){const D=H[W];for(const X in D){const O=D[X];for(const P in O)f(O[P].object),delete O[P];delete D[X]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;const H=i[L.id];for(const W in H){const D=H[W];for(const X in D){const O=D[X];for(const P in O)f(O[P].object),delete O[P];delete D[X]}}delete i[L.id]}function _(L){for(const H in i){const W=i[H];for(const D in W){const X=W[D];if(X[L.id]===void 0)continue;const O=X[L.id];for(const P in O)f(O[P].object),delete O[P];delete X[L.id]}}}function S(L){for(const H in i){const W=i[H],D=L.isInstancedMesh===!0?L.id:0,X=W[D];if(X!==void 0){for(const O in X){const P=X[O];for(const F in P)f(P[F].object),delete P[F];delete X[O]}delete W[D],Object.keys(W).length===0&&delete i[H]}}}function C(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:g}}function pA(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function a(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function mA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Oi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jn&&_!==wi&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(it("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:M,maxSamples:E,samples:T}}function gA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Tr,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||r;return r=u,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){const m=d.clippingPlanes,y=d.clipIntersection,v=d.clipShadows,h=n.get(d);if(!r||m===null||m.length===0||s&&!v)s?f(null):l();else{const g=s?0:i,x=g*4;let M=h.clippingState||null;c.value=M,M=f(m,u,x,p);for(let E=0;E!==x;++E)M[E]=t[E];h.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,m){const y=d!==null?d.length:0;let v=null;if(y!==0){if(v=c.value,m!==!0||v===null){const h=p+y*4,g=u.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<h)&&(v=new Float32Array(h));for(let x=0,M=p;x!==y;++x,M+=4)o.copy(d[x]).applyMatrix4(g,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class Em extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gi(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:Co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:ms});s.uniforms.tEquirect.value=t;const o=new ot(r,s),a=t.minFilter;return t.minFilter===Ir&&(t.minFilter=Wn),new Qd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Og=256,vA=3,_A=20,Dy=256,Uy=16,xA=3,yA=new U,MA=new $e;class sl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qd(1,10,null),this._boxMesh=new ot(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=yA}=s,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(MA));const v=new Qd(i,r,f);return v.position.copy(a),v.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=m,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Og,cw(e))}_fromTexture(e,t){e.mapping===Eo||e.mapping===Ka?this._setSize(e.image.length===0?Og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=zg(e,!1,!1),i=Math.log2(e)-vA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Eo||e.mapping===Ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=SA(),this._integrationMaterial=wA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Uy);for(let o=0;o<=i;o++){const a=sl.lodToRoughness(o,i);if(o>i-xA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(Dy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=EA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function zg(n,e,t){return new Em(n,{minFilter:Ir,generateMipmaps:e,type:On,colorSpace:gu,depthBuffer:t})}function ml(n,e,t){return new cn({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:bn,blending:ms,depthTest:!1,depthWrite:!1})}function SA(){return ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dy}u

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
	`)}function wA(){return ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uy}},`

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
	`)}function EA(){return ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_A}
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
	`)}function kg(){return ml("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bg(){return ml("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function TA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===Sf||p===wf)if(e.has(u)){const m=e.get(u).texture;return a(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const y=new Em(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,m=p===Sf||p===wf,y=p===Eo||p===Ka;if(m||y){let v=t.get(u);const h=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new sl(n)),v=m?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{const g=u.image;return m&&g&&g.height>0||y&&g&&c(g)?(i===null&&(i=new sl(n)),v=m?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function a(u,p){return p===Sf?u.mapping=Eo:p===wf&&(u.mapping=Ka),u}function c(u){let p=0;const m=6;for(let y=0;y<m;y++)u[y]!==void 0&&p++;return p===m}function l(u){const p=u.target;p.removeEventListener("dispose",l);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(u){const p=u.target;p.removeEventListener("dispose",f);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function AA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Hc("WebGLRenderer: "+i+" extension not supported."),r}}}function bA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function f(m){const y=m.attributes;for(const v in y)e.update(y[v],n.ARRAY_BUFFER)}function d(m){const y=m.index,v=m.attributes.position;let h=0;if(v===void 0)return;const g=y!==null?y.array.length:v.array.length/3-1,x=v.count>=65535?cy:ly,M=new x(Math.ceil(g/3)*6,1),E=M.array;if(y!==null){const _=y.array;h=y.version;for(let S=0,C=0;S<g;S+=3){const b=_[S+0],L=_[S+1],H=_[S+2];E[C++]=b,E[C++]=L,E[C++]=L,E[C++]=H,E[C++]=H,E[C++]=b}}else{h=v.version;for(let _=0,S=0;_<g;_+=3){const C=_+0,b=_+1,L=_+2;E[S++]=C,E[S++]=b,E[S++]=b,E[S++]=L,E[S++]=L,E[S++]=C}}M.version=h;const T=s.get(m);T&&e.remove(T),s.set(m,M)}function u(m){const y=s.get(m);if(y){const v=m.index;v!==null&&y.version<v.version&&d(m)}else d(m);return s.get(m)}function p(){for(const m in r){const y=r[m].deref();y!==void 0&&c(y)}}return{get:l,update:f,getWireframeAttribute:u,dispose:p}}function RA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*o),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*o,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let y=0;for(let v=0;v<p;v++)y+=u[v];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function CA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function PA(n,e,t){const i=new WeakMap,r=new zt;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),y===!0&&(M=2),v===!0&&(M=3);let E=a.attributes.position.count*M,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*T*4*d),S=new sy(_,E,T,d);S.type=wi,S.needsUpdate=!0;const C=M*4;for(let L=0;L<d;L++){const H=h[L],W=g[L],D=x[L],X=E*T*4*L;for(let O=0;O<H.count;O++){const P=O*C;m===!0&&(r.fromBufferAttribute(H,O),_[X+P+0]=r.x,_[X+P+1]=r.y,_[X+P+2]=r.z,_[X+P+3]=0),y===!0&&(r.fromBufferAttribute(W,O),_[X+P+4]=r.x,_[X+P+5]=r.y,_[X+P+6]=r.z,_[X+P+7]=0),v===!0&&(r.fromBufferAttribute(D,O),_[X+P+8]=r.x,_[X+P+9]=r.y,_[X+P+10]=r.z,_[X+P+11]=D.itemSize===4?r.w:1)}}u={count:d,texture:S,size:new xe(E,T)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];const y=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function LA(n,e,t,i,r){let s=new WeakMap;function o(l){const f=r.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,f))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function a(){s=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const IA={[em]:"LINEAR_TONE_MAPPING",[tm]:"REINHARD_TONE_MAPPING",[nm]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[rm]:"AGX_TONE_MAPPING",[sm]:"NEUTRAL_TONE_MAPPING",[im]:"CUSTOM_TONE_MAPPING"};function NA(n,e,t,i,r,s){const o=new zn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const f=new Gt;f.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new vt([0,2,0,0,2,0],2));const d=new Cy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ot(f,d),p=new wm(-1,1,1,-1,0,1);let m=null,y=null,v=!1,h,g=null,x=[],M=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),c!==null&&c.setSize(E,T);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;const T=o.width,_=o.height;x.length>0&&a===null&&(a=new zn(T,_,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new zn(T,_,{type:On,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new bo(T,_),s===!0&&(l.format=Nr,l.type=To)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<x.length;C++){const b=x[C];b.setSize&&b.setSize(T,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(E,T){if(v||E.toneMapping===or&&x.length===0)return!1;if(g=T,T!==null){const _=T.width,S=T.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&E.setRenderTarget(o),h=E.toneMapping,E.toneMapping=or,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=h,v=!0;let _=o,S=a;for(let C=0;C<x.length;C++){const b=x[C];b.enabled!==!1&&(b.render(E,S,_,T),b.needsSwap!==!1&&(_=S,S=S===a?c:a))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,d.defines={},mt.getTransfer(m)===Tt&&(d.defines.SRGB_TRANSFER="");const C=IA[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(g),E.render(u,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}const Fy=new Rn,Oy=new bo(1,1),zy=new vy(1),ky=new sy,By=new mw,Hy=new gy,Hg=[],Gg=[],Vg=new Float32Array(16),Wg=new Float32Array(9),Xg=new Float32Array(4);function Uo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Hg[r];if(s===void 0&&(s=new Float32Array(r),Hg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yu(n,e){let t=Gg[e];t===void 0&&(t=new Int32Array(e),Gg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function DA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function UA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function FA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function OA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function zA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Xg.set(i),n.uniformMatrix2fv(this.addr,!1,Xg),rn(t,i)}}function kA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Wg.set(i),n.uniformMatrix3fv(this.addr,!1,Wg),rn(t,i)}}function BA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Vg.set(i),n.uniformMatrix4fv(this.addr,!1,Vg),rn(t,i)}}function HA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function GA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function VA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function WA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function XA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function YA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function $A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function $u(n){return n.version===0&&(n.compareFunction=ey,n.needsUpdate=!0),n}function KA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=$u(Oy):s=Fy,t.setTexture2D(e||s,r)}function ZA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||By,r)}function JA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=$u(zy):s=Hy,t.setTextureCube(e||s,r)}function QA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ky,r)}function jA(n){switch(n){case 5126:return DA;case 35664:return UA;case 35665:return FA;case 35666:return OA;case 35674:return zA;case 35675:return kA;case 35676:return BA;case 5124:case 35670:return HA;case 35667:case 35671:return GA;case 35668:case 35672:return VA;case 35669:case 35673:return WA;case 5125:return XA;case 36294:return qA;case 36295:return YA;case 36296:return $A;case 35678:case 36198:case 36298:case 36306:case 35682:return KA;case 35679:case 36299:case 36307:return ZA;case 35680:case 36300:case 36308:case 36293:return JA;case 36289:case 36303:case 36311:case 36292:return QA}}function eb(n,e){n.uniform1fv(this.addr,e)}function tb(n,e){const t=Uo(e,this.size,2);n.uniform2fv(this.addr,t)}function nb(n,e){const t=Uo(e,this.size,3);n.uniform3fv(this.addr,t)}function ib(n,e){const t=Uo(e,this.size,4);n.uniform4fv(this.addr,t)}function rb(n,e){const t=Uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sb(n,e){const t=Uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ob(n,e){const t=Uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ab(n,e){n.uniform1iv(this.addr,e)}function lb(n,e){n.uniform2iv(this.addr,e)}function cb(n,e){n.uniform3iv(this.addr,e)}function ub(n,e){n.uniform4iv(this.addr,e)}function fb(n,e){n.uniform1uiv(this.addr,e)}function hb(n,e){n.uniform2uiv(this.addr,e)}function db(n,e){n.uniform3uiv(this.addr,e)}function pb(n,e){n.uniform4uiv(this.addr,e)}function mb(n,e,t){const i=this.cache,r=e.length,s=Yu(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=$u(Oy):o=Fy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function gb(n,e,t){const i=this.cache,r=e.length,s=Yu(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||By,s[o])}function vb(n,e,t){const i=this.cache,r=e.length,s=Yu(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=$u(zy):o=Hy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function _b(n,e,t){const i=this.cache,r=e.length,s=Yu(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ky,s[o])}function xb(n){switch(n){case 5126:return eb;case 35664:return tb;case 35665:return nb;case 35666:return ib;case 35674:return rb;case 35675:return sb;case 35676:return ob;case 5124:case 35670:return ab;case 35667:case 35671:return lb;case 35668:case 35672:return cb;case 35669:case 35673:return ub;case 5125:return fb;case 36294:return hb;case 36295:return db;case 36296:return pb;case 35678:case 36198:case 36298:case 36306:case 35682:return mb;case 35679:case 36299:case 36307:return gb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return _b}}class yb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jA(t.type)}}class Mb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xb(t.type)}}class Sb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const th=/(\w+)(\])?(\[|\.)?/g;function qg(n,e){n.seq.push(e),n.map[e.id]=e}function wb(n,e,t){const i=n.name,r=i.length;for(th.lastIndex=0;;){const s=th.exec(i),o=th.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){qg(t,l===void 0?new yb(a,n,e):new Mb(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Sb(a),qg(t,d)),t=d}}}class Gc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);wb(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Yg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Eb=37297;let Tb=0;function Ab(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const $g=new rt;function bb(n){mt._getMatrix($g,mt.workingColorSpace,n);const e=`mat3( ${$g.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case vu:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ab(n.getShaderSource(e),a)}else return s}function Rb(n,e){const t=bb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cb={[em]:"Linear",[tm]:"Reinhard",[nm]:"Cineon",[Wu]:"ACESFilmic",[rm]:"AgX",[sm]:"Neutral",[im]:"Custom"};function Pb(n,e){const t=Cb[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dc=new U;function Lb(){mt.getLuminanceCoefficients(dc);const n=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Nb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Db(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ga(n){return n!==""}function Zg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ub=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(n){return n.replace(Ub,Fb)}function Fb(n,e){const t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jd(t)}const Ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qg(n){return n.replace(Ob,zb)}function zb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const kb={[Fc]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function Bb(n){return kb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hb={[Ka]:"ENVMAP_MODE_REFRACTION"};function Gb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vb={[Vu]:"ENVMAP_BLENDING_MULTIPLY",[Y1]:"ENVMAP_BLENDING_MIX",[$1]:"ENVMAP_BLENDING_ADD"};function Wb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Vb[n.combine]||"ENVMAP_BLENDING_NONE"}function Xb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Bb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Gb(t),d=Wb(t),u=Ib(t),p=Nb(s),m=r.createProgram();let y,v,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ga).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ga).join(`
`),v.length>0&&(v+=`
`)):(y=[jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),v=[jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?lt.tonemapping_pars_fragment:"",t.toneMapping!==or?Pb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Rb("linearToOutputTexel",t.outputColorSpace),Lb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=jd(o),o=Zg(o,t),o=Jg(o,t),a=jd(a),a=Zg(a,t),a=Jg(a,t),o=Qg(o),a=Qg(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===$0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=h+y+o,x=h+v+a,M=Yg(r,r.VERTEX_SHADER,g),E=Yg(r,r.FRAGMENT_SHADER,x);r.attachShader(m,M),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(b){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(m)||"",H=r.getShaderInfoLog(M)||"",W=r.getShaderInfoLog(E)||"",D=L.trim(),X=H.trim(),O=W.trim();let P=!0,F=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,E);else{const R=Kg(r,M,"vertex"),N=Kg(r,E,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+R+`
`+N)}else D!==""?it("WebGLProgram: Program Info Log:",D):(X===""||O==="")&&(F=!1);F&&(b.diagnostics={runnable:P,programLog:D,vertexShader:{log:X,prefix:y},fragmentShader:{log:O,prefix:v}})}r.deleteShader(M),r.deleteShader(E),_=new Gc(r,m),S=Db(r,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,Eb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}let qb=0;class Yb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new $b(e),t.set(e,i)),i}}class $b{constructor(e){this.id=qb++,this.code=e,this.usedTimes=0}}function Kb(n){return n===Ss||n===pu||n===mu}function Zb(n,e,t,i,r,s){const o=new oy,a=new Yb,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,C,b,L,H){const W=b.fog,D=L.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=e.get(_.envMap||X,O),F=u[_.type];let R=i.precision;_.precision!==null&&(R=i.getMaxPrecision(_.precision),R!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",R,"instead."));const N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=N!==void 0?N.length:0;let j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let Ee,K,ge,ye;if(F){const Y=Ui[F];Ee=Y.vertexShader,K=Y.fragmentShader}else{Ee=_.vertexShader,K=_.fragmentShader;const Y=a.getVertexShaderStage(_),ve=a.getFragmentShaderStage(_);a.update(_,Y,ve),ge=Y.id,ye=ve.id}const Me=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,nt=L.isBatchedMesh===!0,te=!!_.map,_e=!!_.matcap,pe=!!P,J=pe&&P.isPMREMTexture===!0,re=!!_.aoMap,ae=!!_.lightMap,ie=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,Ue=!!_.displacementMap,De=!!_.emissiveMap,Ve=!!_.metalnessMap,Te=!!_.roughnessMap,Ze=_.anisotropy>0,k=_.clearcoat>0,at=_.diffuseRoughness>0,Qe=_.dispersion>0,ht=_.retroreflectivity>0,Ae=_.iridescence>0,gt=_.sheen>0,He=_.transmission>0,je=Ze&&!!_.anisotropyMap,I=k&&!!_.clearcoatMap,w=k&&!!_.clearcoatNormalMap,Z=k&&!!_.clearcoatRoughnessMap,me=at&&!!_.diffuseRoughnessMap,he=Ae&&!!_.iridescenceMap,Re=Ae&&!!_.iridescenceThicknessMap,Ie=gt&&!!_.sheenColorMap,ce=gt&&!!_.sheenRoughnessMap,ue=!!_.specularMap,be=!!_.specularColorMap,z=!!_.specularIntensityMap,le=He&&!!_.transmissionMap,se=He&&!!_.thicknessMap,Ne=!!_.gradientMap,Ce=!!_.alphaMap,B=_.alphaTest>0,ee=!!_.alphaHash,de=!!_.extensions;let $=or;_.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&($=n.toneMapping);const we=J?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,G={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:K,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:ye,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:R,batching:nt,batchingColor:nt&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:_e,envMap:pe,envMapMode:pe&&P.mapping,envMapPMREM:J,envMapMaxLod:J?we.length-1:null,envMapSize:J?we[0].width:null,aoMap:re,lightMap:ae,bumpMap:ie,normalMap:fe,displacementMap:Ue,emissiveMap:De,normalMapObjectSpace:fe&&_.normalMapType===J1,normalMapTangentSpace:fe&&_.normalMapType===Ao,packedNormalMap:fe&&_.normalMapType===Ao&&Kb(_.normalMap.format),metalnessMap:Ve,roughnessMap:Te,anisotropy:Ze,anisotropyMap:je,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:at,diffuseRoughnessMap:me,dispersion:Qe,retroreflection:ht,iridescence:Ae,iridescenceMap:he,iridescenceThicknessMap:Re,sheen:gt,sheenColorMap:Ie,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:be,specularIntensityMap:z,transmission:He,transmissionMap:le,thicknessMap:se,gradientMap:Ne,opaque:_.transparent===!1&&_.blending===Ra&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:B,alphaHash:ee,combine:_.combine,mapUv:te&&p(_.map.channel),aoMapUv:re&&p(_.aoMap.channel),lightMapUv:ae&&p(_.lightMap.channel),bumpMapUv:ie&&p(_.bumpMap.channel),normalMapUv:fe&&p(_.normalMap.channel),displacementMapUv:Ue&&p(_.displacementMap.channel),emissiveMapUv:De&&p(_.emissiveMap.channel),metalnessMapUv:Ve&&p(_.metalnessMap.channel),roughnessMapUv:Te&&p(_.roughnessMap.channel),anisotropyMapUv:je&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&p(_.sheenRoughnessMap.channel),specularMapUv:ue&&p(_.specularMap.channel),specularColorMapUv:be&&p(_.specularColorMap.channel),specularIntensityMapUv:z&&p(_.specularIntensityMap.channel),transmissionMapUv:le&&p(_.transmissionMap.channel),thicknessMapUv:se&&p(_.thicknessMap.channel),alphaMapUv:Ce&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(fe||Ze),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(te||Ce),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:H.filter(Y=>Y.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Un,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:de&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&_.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return G.vertexUv1s=c.has(1),G.vertexUv2s=c.has(2),G.vertexUv3s=c.has(3),c.clear(),G}function y(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(v(S,_),h(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function h(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const S=u[_.type];let C;if(S){const b=Ui[S];C=rl.clone(b.uniforms)}else C=_.uniforms;return C}function x(_,S){let C=f.get(S);return C!==void 0?++C.usedTimes:(C=new Xb(n,S,_,r),l.push(C),f.set(S,C)),C}function M(_){if(--_.usedTimes===0){const S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:g,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:T}}function Jb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Qb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,y,v,h){let g=n[e];return g===void 0?(g={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:v,group:h},n[e]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=m,g.materialVariant=o(u),g.groupOrder=y,g.renderOrder=u.renderOrder,g.z=v,g.group=h),e++,g}function c(u,p,m,y,v,h,g){g.reversedDepth===!0&&(v=-v);const x=a(u,p,m,y,v,h);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function l(u,p,m,y,v,h){const g=a(u,p,m,y,v,h);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function f(u,p){t.length>1&&t.sort(u||Qb),i.length>1&&i.sort(p||ev),r.length>1&&r.sort(p||ev)}function d(){for(let u=e,p=n.length;u<p;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:f}}function jb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new tv,n.set(i,[o])):r>=s.length?(o=new tv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function eR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new $e};break;case"SpotLight":t={position:new U,direction:new U,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function tR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let nR=0;function iR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rR(n){const e=new eR,t=tR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);const r=new U,s=new St,o=new St;function a(l){let f=0,d=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,m=0,y=0,v=0,h=0,g=0,x=0,M=0,E=0,T=0,_=0,S=0,C=0,b=0;l.sort(iR);for(let H=0,W=l.length;H<W;H++){const D=l[H],X=D.color,O=D.intensity,P=D.distance;let F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ss?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=X.r*O,d+=X.g*O,u+=X.b*O;else if(D.isLightProbe){for(let R=0;R<9;R++)i.probe[R].addScaledVector(D.sh.coefficients[R],O);b++}else if(D.isSunLight){const R=e.get(D);if(R.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,q=t.get(D);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=F;const j=N.getViewportCount();for(let Ee=0;Ee<j;Ee++)i.sunShadowMatrix[y+Ee]=N.getMatrix(Ee),i.sunShadowCascade[y+Ee]=N._cascadeData[Ee];y+=j,m++}i.sun[p]=R,p++}else if(D.isDirectionalLight){const R=e.get(D);if(R.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,q=t.get(D);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,i.directionalShadow[v]=q,i.directionalShadowMap[v]=F,i.directionalShadowMatrix[v]=D.shadow.matrix,E++}i.directional[v]=R,v++}else if(D.isSpotLight){const R=e.get(D);R.position.setFromMatrixPosition(D.matrixWorld),R.color.copy(X).multiplyScalar(O),R.distance=P,R.coneCos=Math.cos(D.angle),R.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),R.decay=D.decay,i.spot[g]=R;const N=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,N.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[g]=N.matrix,D.castShadow){const q=t.get(D);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=F,_++}g++}else if(D.isRectAreaLight){const R=e.get(D);R.color.copy(X).multiplyScalar(O),R.halfWidth.set(D.width*.5,0,0),R.halfHeight.set(0,D.height*.5,0),i.rectArea[x]=R,x++}else if(D.isPointLight){const R=e.get(D);if(R.color.copy(D.color).multiplyScalar(D.intensity),R.distance=D.distance,R.decay=D.decay,D.castShadow){const N=D.shadow,q=t.get(D);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,q.shadowCameraNear=N.camera.near,q.shadowCameraFar=N.camera.far,i.pointShadow[h]=q,i.pointShadowMap[h]=F,i.pointShadowMatrix[h]=D.shadow.matrix,T++}i.point[h]=R,h++}else if(D.isHemisphereLight){const R=e.get(D);R.skyColor.copy(D.color).multiplyScalar(O),R.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[M]=R,M++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;const L=i.hash;(L.sunLength!==p||L.directionalLength!==v||L.pointLength!==h||L.spotLength!==g||L.rectAreaLength!==x||L.hemiLength!==M||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=x,i.point.length=h,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,L.sunLength=p,L.directionalLength=v,L.pointLength=h,L.spotLength=g,L.rectAreaLength=x,L.hemiLength=M,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=b,i.version=nR++)}function c(l,f){let d=0,u=0,p=0,m=0,y=0,v=0;const h=f.matrixWorldInverse;for(let g=0,x=l.length;g<x;g++){const M=l[g];if(M.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),d++}else if(M.isDirectionalLight){const E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),u++}else if(M.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),m++}else if(M.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),o.identity(),s.copy(M.matrixWorld),s.premultiply(h),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),p++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),v++}}}return{setup:a,setupView:c,state:i}}function nv(n){const e=new rR(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function c(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function sR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new nv(n),e.set(r,[a])):s>=o.length?(a=new nv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const oR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aR=`uniform sampler2D shadow_pass;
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
}`,lR=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],cR=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],iv=new St,na=new U,nh=new U;function uR(n,e,t){let i=new el;const r=new xe,s=new xe,o=new zt,a=new yE,c=new ME,l={},f=t.maxTextureSize,d={[Ms]:bn,[bn]:Ms,[Un]:Un},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:oR,fragmentShader:aR}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new Gt;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ot(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let h=this.type;this.render=function(T,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===Gx&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fc);const C=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),H=n.state;H.setBlending(ms),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const W=h!==this.type;W&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=T.length;D<X;D++){const O=T[D],P=O.shadow;if(P===void 0){it("WebGLShadowMap:",O,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);const F=P.getFrameExtents();r.multiply(F),s.copy(P.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/F.x),r.x=s.x*F.x,P.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/F.y),r.y=s.y*F.y,P.mapSize.y=s.y));const R=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=R,P.map===null||W===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===pa){if(O.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new zn(r.x,r.y,{format:Ss,type:On,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),P.map.texture.name=O.name+".shadowMap",P.map.depthTexture=new bo(r.x,r.y,wi),P.map.depthTexture.name=O.name+".shadowMapDepth",P.map.depthTexture.format=Xr,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=mn,P.map.depthTexture.magFilter=mn}else O.isPointLight?(P.map=new Em(r.x),P.map.depthTexture=new vy(r.x,Bi)):(P.map=new zn(r.x,r.y),P.map.depthTexture=new bo(r.x,r.y,Bi)),P.map.depthTexture.name=O.name+".shadowMap",P.map.depthTexture.format=Xr,this.type===Fc?(P.map.depthTexture.compareFunction=R?jx:Qx,P.map.depthTexture.minFilter=Wn,P.map.depthTexture.magFilter=Wn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=mn,P.map.depthTexture.magFilter=mn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==r.x||P.map.height!==r.y)&&P.map.setSize(r.x,r.y);const N=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();O.isPointLight!==!0&&P.updateMatrices(O,S);const q=P.camera.layers.mask&4294967294?P.camera.layers:S.layers;for(let j=0;j<N;j++){const Ee=P.getCamera(j);if(O.isPointLight){const K=P.camera,ge=P.matrix,ye=O.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),na.setFromMatrixPosition(O.matrixWorld),K.position.copy(na),nh.copy(K.position),nh.add(lR[j]),K.up.copy(cR[j]),K.lookAt(nh),K.updateMatrixWorld(),ge.makeTranslation(-na.x,-na.y,-na.z),iv.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),P._frustum.setFromProjectionMatrix(iv,K.coordinateSystem,K.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,j),n.clear();else{j===0&&(n.setRenderTarget(P.map),n.clear());const K=P.getViewport(j);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),H.viewport(o)}i=P.getFrustum(j),M(_,S,Ee,O,q,this.type)}P.isPointLightShadow!==!0&&this.type===pa&&g(P,S),P.needsUpdate=!1}h=this.type,v.needsUpdate=!1,n.setRenderTarget(C,b,L)};function g(T,_){const S=e.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new zn(r.x,r.y,{format:Ss,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,S,u,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,S,p,y,null)}function x(T,_,S,C){let b=null;const L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=S.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const H=b.uuid,W=_.uuid;let D=l[H];D===void 0&&(D={},l[H]=D);let X=D[W];X===void 0&&(X=b.clone(),D[W]=X,_.addEventListener("dispose",E)),b=X}if(b.visible=_.visible,b.wireframe=_.wireframe,C===pa?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:d[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=n.properties.get(b);H.light=S}return b}function M(T,_,S,C,b,L){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===pa)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const D=e.update(T),X=T.material;if(Array.isArray(X)){const O=D.groups;for(let P=0,F=O.length;P<F;P++){const R=O[P],N=X[R.materialIndex];if(N&&N.visible){const q=x(T,N,C,L);T.onBeforeShadow(n,T,_,S,D,q,R),n.renderBufferDirect(S,null,D,q,T,R),T.onAfterShadow(n,T,_,S,D,q,R)}}}else if(X.visible){const O=x(T,X,C,L);T.onBeforeShadow(n,T,_,S,D,O,null),n.renderBufferDirect(S,null,D,O,T,null),T.onAfterShadow(n,T,_,S,D,O,null)}}const W=T.children;for(let D=0,X=W.length;D<X;D++)M(W[D],_,S,C,b,L)}function E(T){T.target.removeEventListener("dispose",E);for(const S in l){const C=l[S],b=T.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function fR(n,e){function t(){let z=!1;const le=new zt;let se=null;const Ne=new zt(0,0,0,0);return{setMask:function(Ce){se!==Ce&&!z&&(n.colorMask(Ce,Ce,Ce,Ce),se=Ce)},setLocked:function(Ce){z=Ce},setClear:function(Ce,B,ee,de,$){$===!0&&(Ce*=de,B*=de,ee*=de),le.set(Ce,B,ee,de),Ne.equals(le)===!1&&(n.clearColor(Ce,B,ee,de),Ne.copy(le))},reset:function(){z=!1,se=null,Ne.set(-1,0,0,0)}}}function i(){let z=!1,le=!1,se=null,Ne=null,Ce=null;return{setReversed:function(B){if(le!==B){const ee=e.get("EXT_clip_control");B?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),le=B;const de=Ce;Ce=null,this.setClear(de)}},getReversed:function(){return le},setTest:function(B){B?Se(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(B){se!==B&&!z&&(n.depthMask(B),se=B)},setFunc:function(B){if(le&&(B=aw[B]),Ne!==B){switch(B){case cd:n.depthFunc(n.NEVER);break;case ud:n.depthFunc(n.ALWAYS);break;case fd:n.depthFunc(n.LESS);break;case $a:n.depthFunc(n.LEQUAL);break;case hd:n.depthFunc(n.EQUAL);break;case dd:n.depthFunc(n.GEQUAL);break;case pd:n.depthFunc(n.GREATER);break;case md:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=B}},setLocked:function(B){z=B},setClear:function(B){Ce!==B&&(Ce=B,le&&(B=1-B),n.clearDepth(B))},reset:function(){z=!1,se=null,Ne=null,Ce=null,le=!1}}}function r(){let z=!1,le=null,se=null,Ne=null,Ce=null,B=null,ee=null,de=null,$=null;return{setTest:function(we){z||(we?Se(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(we){le!==we&&!z&&(n.stencilMask(we),le=we)},setFunc:function(we,G,Y){(se!==we||Ne!==G||Ce!==Y)&&(n.stencilFunc(we,G,Y),se=we,Ne=G,Ce=Y)},setOp:function(we,G,Y){(B!==we||ee!==G||de!==Y)&&(n.stencilOp(we,G,Y),B=we,ee=G,de=Y)},setLocked:function(we){z=we},setClear:function(we){$!==we&&(n.clearStencil(we),$=we)},reset:function(){z=!1,le=null,se=null,Ne=null,Ce=null,B=null,ee=null,de=null,$=null}}}const s=new t,o=new i,a=new r;let c={};const l=new WeakMap;let f={},d={},u={},p=new WeakMap,m=[],y=null,v=!1,h=null,g=null,x=null,M=null,E=null,T=null,_=null,S=new $e(0,0,0),C=0,b=!1,L=null,H=null,W=null,D=null,X=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,F=0;const R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(R)[1]),P=F>=1):R.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),P=F>=2);let N=null,q={};const j=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),K=new zt().fromArray(j),ge=new zt().fromArray(Ee);function ye(z,le,se,Ne){const Ce=new Uint8Array(4),B=n.createTexture();n.bindTexture(z,B),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<se;ee++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(le+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return B}const Me={};Me[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(n.DEPTH_TEST),o.setFunc($a),ie(!1),fe(X0),Se(n.CULL_FACE),re(ms);function Se(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function Be(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function nt(z,le){return u[z]!==le?(n.bindFramebuffer(z,le),u[z]=le,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function te(z,le){let se=m,Ne=!1;if(z){se=p.get(le),se===void 0&&(se=[],p.set(le,se));const Ce=z.textures;if(se.length!==Ce.length||se[0]!==n.COLOR_ATTACHMENT0){for(let B=0,ee=Ce.length;B<ee;B++)se[B]=n.COLOR_ATTACHMENT0+B;se.length=Ce.length,Ne=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(se)}function _e(z){return y!==z?(n.useProgram(z),y=z,!0):!1}const pe={[$s]:n.FUNC_ADD,[P1]:n.FUNC_SUBTRACT,[L1]:n.FUNC_REVERSE_SUBTRACT};pe[I1]=n.MIN,pe[N1]=n.MAX;const J={[D1]:n.ZERO,[U1]:n.ONE,[F1]:n.SRC_COLOR,[Vx]:n.SRC_ALPHA,[G1]:n.SRC_ALPHA_SATURATE,[B1]:n.DST_COLOR,[z1]:n.DST_ALPHA,[O1]:n.ONE_MINUS_SRC_COLOR,[Wx]:n.ONE_MINUS_SRC_ALPHA,[H1]:n.ONE_MINUS_DST_COLOR,[k1]:n.ONE_MINUS_DST_ALPHA,[V1]:n.CONSTANT_COLOR,[W1]:n.ONE_MINUS_CONSTANT_COLOR,[X1]:n.CONSTANT_ALPHA,[q1]:n.ONE_MINUS_CONSTANT_ALPHA};function re(z,le,se,Ne,Ce,B,ee,de,$,we){if(z===ms){v===!0&&(Be(n.BLEND),v=!1);return}if(v===!1&&(Se(n.BLEND),v=!0),z!==C1){if(z!==h||we!==b){if((g!==$s||E!==$s)&&(n.blendEquation(n.FUNC_ADD),g=$s,E=$s),we)switch(z){case Ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFunc(n.ONE,n.ONE);break;case q0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Y0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case q0:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Y0:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",z);break}x=null,M=null,T=null,_=null,S.set(0,0,0),C=0,h=z,b=we}return}Ce=Ce||le,B=B||se,ee=ee||Ne,(le!==g||Ce!==E)&&(n.blendEquationSeparate(pe[le],pe[Ce]),g=le,E=Ce),(se!==x||Ne!==M||B!==T||ee!==_)&&(n.blendFuncSeparate(J[se],J[Ne],J[B],J[ee]),x=se,M=Ne,T=B,_=ee),(de.equals(S)===!1||$!==C)&&(n.blendColor(de.r,de.g,de.b,$),S.copy(de),C=$),h=z,b=!1}function ae(z,le){z.side===Un?Be(n.CULL_FACE):Se(n.CULL_FACE);let se=z.side===bn;le&&(se=!se),ie(se),z.blending===Ra&&z.transparent===!1?re(ms):re(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Ne=z.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),De(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(z){L!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),L=z)}function fe(z){z!==b1?(Se(n.CULL_FACE),z!==H&&(z===X0?n.cullFace(n.BACK):z===R1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),H=z}function Ue(z){z!==W&&(P&&n.lineWidth(z),W=z)}function De(z,le,se){z?(Se(n.POLYGON_OFFSET_FILL),(D!==le||X!==se)&&(D=le,X=se,o.getReversed()&&(le=-le,se=-se),n.polygonOffset(le,se))):Be(n.POLYGON_OFFSET_FILL)}function Ve(z){z?Se(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function Te(z){z===void 0&&(z=n.TEXTURE0+O-1),N!==z&&(n.activeTexture(z),N=z)}function Ze(z,le,se){se===void 0&&(N===null?se=n.TEXTURE0+O-1:se=N);let Ne=q[se];Ne===void 0&&(Ne={type:void 0,texture:void 0},q[se]=Ne),(Ne.type!==z||Ne.texture!==le)&&(N!==se&&(n.activeTexture(se),N=se),n.bindTexture(z,le||Me[z]),Ne.type=z,Ne.texture=le)}function k(){const z=q[N];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function at(){try{n.compressedTexImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function Qe(){try{n.compressedTexImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function ht(){try{n.texSubImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function gt(){try{n.compressedTexSubImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function je(){try{n.texStorage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function I(){try{n.texStorage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function w(){try{n.texImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function Z(){try{n.texImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function me(z){return d[z]!==void 0?d[z]:n.getParameter(z)}function he(z,le){d[z]!==le&&(n.pixelStorei(z,le),d[z]=le)}function Re(z){K.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function Ie(z){ge.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ge.copy(z))}function ce(z,le){let se=l.get(le);se===void 0&&(se=new WeakMap,l.set(le,se));let Ne=se.get(z);Ne===void 0&&(Ne=n.getUniformBlockIndex(le,z.name),n.uniformBlockBinding(le,Ne,Ne),se.set(z,Ne))}function ue(z,le,se){const Ce=l.get(le).get(z);c[Ce]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,se),c[Ce]=se)}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},N=null,q={},u={},c={},p=new WeakMap,m=[],y=null,v=!1,h=null,g=null,x=null,M=null,E=null,T=null,_=null,S=new $e(0,0,0),C=0,b=!1,L=null,H=null,W=null,D=null,X=null,K.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Se,disable:Be,bindFramebuffer:nt,drawBuffers:te,useProgram:_e,setBlending:re,setMaterial:ae,setFlipSided:ie,setCullFace:fe,setLineWidth:Ue,setPolygonOffset:De,setScissorTest:Ve,activeTexture:Te,bindTexture:Ze,unbindTexture:k,compressedTexImage2D:at,compressedTexImage3D:Qe,texImage2D:w,texImage3D:Z,pixelStorei:he,getParameter:me,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:je,texStorage3D:I,texSubImage2D:ht,texSubImage3D:Ae,compressedTexSubImage2D:gt,compressedTexSubImage3D:He,scissor:Re,viewport:Ie,reset:be}}function hR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,f=new WeakMap,d=new Set;let u;const p=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(I,w){return v?new OffscreenCanvas(I,w):_u("canvas")}function g(I,w,Z){let me=1;const he=je(I);if((he.width>Z||he.height>Z)&&(me=Z/Math.max(he.width,he.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Re=Math.floor(me*he.width),Ie=Math.floor(me*he.height);u===void 0&&(u=h(Re,Ie));const ce=w?h(Re,Ie):u;return ce.width=Re,ce.height=Ie,ce.getContext("2d").drawImage(I,0,0,Re,Ie),it("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Re+"x"+Ie+")."),ce}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function x(I){return I.generateMipmaps}function M(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(I,w,Z,me,he,Re=!1){if(I!==null){if(n[I]!==void 0)return n[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;me&&(Ie=e.get("EXT_texture_norm16"),Ie||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=w;if(w===n.RED&&(Z===n.FLOAT&&(ce=n.R32F),Z===n.HALF_FLOAT&&(ce=n.R16F),Z===n.UNSIGNED_BYTE&&(ce=n.R8),Z===n.UNSIGNED_SHORT&&Ie&&(ce=Ie.R16_EXT),Z===n.SHORT&&Ie&&(ce=Ie.R16_SNORM_EXT)),w===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.R8UI),Z===n.UNSIGNED_SHORT&&(ce=n.R16UI),Z===n.UNSIGNED_INT&&(ce=n.R32UI),Z===n.BYTE&&(ce=n.R8I),Z===n.SHORT&&(ce=n.R16I),Z===n.INT&&(ce=n.R32I)),w===n.RG&&(Z===n.FLOAT&&(ce=n.RG32F),Z===n.HALF_FLOAT&&(ce=n.RG16F),Z===n.UNSIGNED_BYTE&&(ce=n.RG8),Z===n.UNSIGNED_SHORT&&Ie&&(ce=Ie.RG16_EXT),Z===n.SHORT&&Ie&&(ce=Ie.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RG16UI),Z===n.UNSIGNED_INT&&(ce=n.RG32UI),Z===n.BYTE&&(ce=n.RG8I),Z===n.SHORT&&(ce=n.RG16I),Z===n.INT&&(ce=n.RG32I)),w===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),Z===n.UNSIGNED_INT&&(ce=n.RGB32UI),Z===n.BYTE&&(ce=n.RGB8I),Z===n.SHORT&&(ce=n.RGB16I),Z===n.INT&&(ce=n.RGB32I)),w===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ce=n.RGBA32UI),Z===n.BYTE&&(ce=n.RGBA8I),Z===n.SHORT&&(ce=n.RGBA16I),Z===n.INT&&(ce=n.RGBA32I)),w===n.RGB&&(Z===n.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGB16_EXT),Z===n.SHORT&&Ie&&(ce=Ie.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),w===n.RGBA){const ue=Re?vu:mt.getTransfer(he);Z===n.FLOAT&&(ce=n.RGBA32F),Z===n.HALF_FLOAT&&(ce=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ce=ue===Tt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGBA16_EXT),Z===n.SHORT&&Ie&&(ce=Ie.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(I,w){let Z;return I?w===null||w===Bi||w===To?Z=n.DEPTH24_STENCIL8:w===wi?Z=n.DEPTH32F_STENCIL8:w===Ja&&(Z=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===To?Z=n.DEPTH_COMPONENT24:w===wi?Z=n.DEPTH_COMPONENT32F:w===Ja&&(Z=n.DEPTH_COMPONENT16),Z}function S(I,w){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){const w=new WeakRef(I);i.get(I).__ref=w,m.add(w),y.register(I,w,w)}function b(I){const w=i.get(I).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function L(I){W(I.target)}function H(I){D(I.target)}function W(I){I.removeEventListener("dispose",L),b(I),O(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&d.delete(I)}function D(I){I.removeEventListener("dispose",H),b(I),F(I)}function X(){for(const I of m){const w=I.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):W(w))}m.clear(),d.clear()}function O(I){const w=i.get(I);if(w.__webglInit===void 0)return;const Z=I.source,me=p.get(Z);if(me){const he=me[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&P(I),Object.keys(me).length===0&&p.delete(Z)}i.remove(I)}function P(I){const w=i.get(I);n.deleteTexture(w.__webglTexture);const Z=I.source,me=p.get(Z);delete me[w.__cacheKey],o.memory.textures--}function F(I){const w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();const Z=I.depthTexture;if(Z&&Z.renderTarget===I&&W(Z),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let Re=0;Re<w.__webglFramebuffer[he].length;Re++)n.deleteFramebuffer(w.__webglFramebuffer[he][Re]);else n.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)n.deleteFramebuffer(w.__webglFramebuffer[he]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const me=I.textures;for(let he=0,Re=me.length;he<Re;he++){const Ie=i.get(me[he]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),o.memory.textures--),i.remove(me[he])}i.remove(I)}let R=0;function N(){R=0}function q(){return R}function j(I){R=I}function Ee(){const I=R;return I>=r.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function K(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ge(I,w){const Z=i.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){const me=I.image;if(me===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Z,I,w);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+w)}function ye(I,w){const Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){ae(Z,I,w);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+w)}function Me(I,w){const Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){ae(Z,I,w);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+w)}function Se(I,w){const Z=i.get(I);if(I.version>0&&Z.__version!==I.version){ie(Z,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+w)}const Be={[Za]:n.REPEAT,[rr]:n.CLAMP_TO_EDGE,[gd]:n.MIRRORED_REPEAT},nt={[mn]:n.NEAREST,[K1]:n.NEAREST_MIPMAP_NEAREST,[Fl]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[Ef]:n.LINEAR_MIPMAP_NEAREST,[Ir]:n.LINEAR_MIPMAP_LINEAR},te={[j1]:n.NEVER,[ey]:n.ALWAYS,[ew]:n.LESS,[Qx]:n.LEQUAL,[tw]:n.EQUAL,[jx]:n.GEQUAL,[nw]:n.GREATER,[iw]:n.NOTEQUAL};function _e(I,w){if(w.type===wi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Wn||w.magFilter===Ef||w.magFilter===Fl||w.magFilter===Ir||w.minFilter===Wn||w.minFilter===Ef||w.minFilter===Fl||w.minFilter===Ir)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Be[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Be[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Be[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,nt[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===mn||w.minFilter!==Fl&&w.minFilter!==Ir||w.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function pe(I,w){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),C(w));const me=w.source;let he=p.get(me);he===void 0&&(he={},p.set(me,he));const Re=K(w);if(Re!==I.__cacheKey){he[Re]===void 0&&(he[Re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),he[Re].usedTimes++;const Ie=he[I.__cacheKey];Ie!==void 0&&(he[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&P(w)),I.__cacheKey=Re,I.__webglTexture=he[Re].texture}return Z}function J(I,w,Z){return Math.floor(Math.floor(I/Z)/w)}function re(I,w,Z,me){const Re=I.updateRanges;if(Re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Z,me,w.data);else{Re.sort((z,le)=>z.start-le.start);let Ie=0;for(let z=1;z<Re.length;z++){const le=Re[Ie],se=Re[z],Ne=le.start+le.count,Ce=J(se.start,w.width,4),B=J(le.start,w.width,4);se.start<=Ne+1&&Ce===B&&J(se.start+se.count-1,w.width,4)===Ce?le.count=Math.max(le.count,se.start+se.count-le.start):(++Ie,Re[Ie]=se)}Re.length=Ie+1;const ce=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let z=0,le=Re.length;z<le;z++){const se=Re[z],Ne=Math.floor(se.start/4),Ce=Math.ceil(se.count/4),B=Ne%w.width,ee=Math.floor(Ne/w.width),de=Ce,$=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(n.TEXTURE_2D,0,B,ee,de,$,Z,me,w.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function ae(I,w,Z){let me=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(me=n.TEXTURE_3D);const he=pe(I,w),Re=w.source;t.bindTexture(me,I.__webglTexture,n.TEXTURE0+Z);const Ie=i.get(Re);if(Re.version!==Ie.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const $=mt.getPrimaries(mt.workingColorSpace),we=w.colorSpace===Cr?null:mt.getPrimaries(w.colorSpace),G=w.colorSpace===Cr||$===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ue=g(w.image,!1,r.maxTextureSize);ue=He(w,ue);const be=s.convert(w.format,w.colorSpace),z=s.convert(w.type);let le=T(w.internalFormat,be,z,w.normalized,w.colorSpace,w.isVideoTexture);_e(me,w);let se;const Ne=w.mipmaps,Ce=w.isVideoTexture!==!0,B=Ie.__version===void 0||he===!0,ee=Re.dataReady,de=S(w,ue);if(w.isDepthTexture)le=_(w.format===Nr,w.type),B&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,le,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,le,ue.width,ue.height,0,be,z,null));else if(w.isDataTexture)if(Ne.length>0){Ce&&B&&t.texStorage2D(n.TEXTURE_2D,de,le,Ne[0].width,Ne[0].height);for(let $=0,we=Ne.length;$<we;$++)se=Ne[$],Ce?ee&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,se.width,se.height,be,z,se.data):t.texImage2D(n.TEXTURE_2D,$,le,se.width,se.height,0,be,z,se.data);w.generateMipmaps=!1}else Ce?(B&&t.texStorage2D(n.TEXTURE_2D,de,le,ue.width,ue.height),ee&&re(w,ue,be,z)):t.texImage2D(n.TEXTURE_2D,0,le,ue.width,ue.height,0,be,z,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ce&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,le,Ne[0].width,Ne[0].height,ue.depth);for(let $=0,we=Ne.length;$<we;$++)if(se=Ne[$],w.format!==Oi)if(be!==null)if(Ce){if(ee)if(w.layerUpdates.size>0){const G=Fg(se.width,se.height,w.format,w.type);for(const Y of w.layerUpdates){const ve=se.data.subarray(Y*G/se.data.BYTES_PER_ELEMENT,(Y+1)*G/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Y,se.width,se.height,1,be,ve)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,se.width,se.height,ue.depth,be,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,le,se.width,se.height,ue.depth,0,se.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,se.width,se.height,ue.depth,be,z,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,le,se.width,se.height,ue.depth,0,be,z,se.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ce&&B&&t.texStorage2D(n.TEXTURE_2D,de,le,Ne[0].width,Ne[0].height);for(let $=0,we=Ne.length;$<we;$++)se=Ne[$],w.format!==Oi?be!==null?Ce?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,se.width,se.height,be,se.data):t.compressedTexImage2D(n.TEXTURE_2D,$,le,se.width,se.height,0,se.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?ee&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,se.width,se.height,be,z,se.data):t.texImage2D(n.TEXTURE_2D,$,le,se.width,se.height,0,be,z,se.data)}else if(w.isDataArrayTexture)if(Ce){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,le,ue.width,ue.height,ue.depth),ee)if(w.layerUpdates.size>0){const $=Fg(ue.width,ue.height,w.format,w.type);for(const we of w.layerUpdates){const G=ue.data.subarray(we*$/ue.data.BYTES_PER_ELEMENT,(we+1)*$/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,ue.width,ue.height,1,be,z,G)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,z,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,ue.width,ue.height,ue.depth,0,be,z,ue.data);else if(w.isData3DTexture)Ce?(B&&t.texStorage3D(n.TEXTURE_3D,de,le,ue.width,ue.height,ue.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,z,ue.data)):t.texImage3D(n.TEXTURE_3D,0,le,ue.width,ue.height,ue.depth,0,be,z,ue.data);else if(w.isFramebufferTexture){if(B)if(Ce)t.texStorage2D(n.TEXTURE_2D,de,le,ue.width,ue.height);else{let $=ue.width,we=ue.height;for(let G=0;G<de;G++)t.texImage2D(n.TEXTURE_2D,G,le,$,we,0,be,z,null),$>>=1,we>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const $=n.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),ue.parentNode!==$){$.appendChild(ue),d.add(w),$.onpaint=we=>{const G=we.changedElements;for(const Y of d)G.includes(Y.image)&&(Y.needsUpdate=!0)},$.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{const G=n.RGBA,Y=n.RGBA,ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,G,Y,ve,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ce&&B){const $=je(Ne[0]);t.texStorage2D(n.TEXTURE_2D,de,le,$.width,$.height)}for(let $=0,we=Ne.length;$<we;$++)se=Ne[$],Ce?ee&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,be,z,se):t.texImage2D(n.TEXTURE_2D,$,le,be,z,se);w.generateMipmaps=!1}else if(Ce){if(B){const $=je(ue);t.texStorage2D(n.TEXTURE_2D,de,le,$.width,$.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,z,ue)}else t.texImage2D(n.TEXTURE_2D,0,le,be,z,ue);x(w)&&w.mipmapsAutoUpdate===!0&&M(me),Ie.__version=Re.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ie(I,w,Z){if(w.image.length!==6)return;const me=pe(I,w),he=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Z);const Re=i.get(he);if(he.version!==Re.__version||me===!0){t.activeTexture(n.TEXTURE0+Z);const Ie=mt.getPrimaries(mt.workingColorSpace),ce=w.colorSpace===Cr?null:mt.getPrimaries(w.colorSpace),ue=w.colorSpace===Cr||Ie===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const be=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,le=[];for(let Y=0;Y<6;Y++)!be&&!z?le[Y]=g(w.image[Y],!0,r.maxCubemapSize):le[Y]=z?w.image[Y].image:w.image[Y],le[Y]=He(w,le[Y]);const se=le[0],Ne=s.convert(w.format,w.colorSpace),Ce=s.convert(w.type);let B=T(w.internalFormat,Ne,Ce,w.normalized,w.colorSpace);const ee=w.isVideoTexture!==!0,de=Re.__version===void 0||me===!0,$=he.dataReady;let we=S(w,se);_e(n.TEXTURE_CUBE_MAP,w);let G;if(w.isDepthTexture){if(B=_(w.format===Nr,w.type),de)if(ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,se.width,se.height);else for(let Y=0;Y<6;Y++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,B,se.width,se.height,0,Ne,Ce,null)}else if(be){ee&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,B,se.width,se.height);for(let Y=0;Y<6;Y++){G=le[Y].mipmaps;for(let ve=0;ve<G.length;ve++){const Le=G[ve];w.format!==Oi?Ne!==null?ee?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,0,0,Le.width,Le.height,Ne,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,B,Le.width,Le.height,0,Le.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,0,0,Le.width,Le.height,Ne,Ce,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,B,Le.width,Le.height,0,Ne,Ce,Le.data)}}}else{if(G=w.mipmaps,ee&&de){G.length>0&&we++;const Y=je(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,B,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(z){ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,le[Y].width,le[Y].height,Ne,Ce,le[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,B,le[Y].width,le[Y].height,0,Ne,Ce,le[Y].data);for(let ve=0;ve<G.length;ve++){const Je=G[ve].image[Y].image;ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,0,0,Je.width,Je.height,Ne,Ce,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,B,Je.width,Je.height,0,Ne,Ce,Je.data)}}else{ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ne,Ce,le[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,B,Ne,Ce,le[Y]);for(let ve=0;ve<G.length;ve++){const Le=G[ve];ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,0,0,Ne,Ce,Le.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,B,Ne,Ce,Le.image[Y])}}}x(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Re.__version=he.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function fe(I,w,Z,me,he,Re){const Ie=s.convert(Z.format,Z.colorSpace),ce=s.convert(Z.type),ue=T(Z.internalFormat,Ie,ce,Z.normalized,Z.colorSpace),be=i.get(w),z=i.get(Z);if(z.__renderTarget=w,!be.__hasExternalTextures){const le=Math.max(1,w.width>>Re),se=Math.max(1,w.height>>Re);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Re,ue,le,se,w.depth,0,Ie,ce,null):t.texImage2D(he,Re,ue,le,se,0,Ie,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,he,z.__webglTexture,0,ht(w)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,he,z.__webglTexture,Re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(I,w,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){const me=w.depthTexture,he=me&&me.isDepthTexture?me.type:null,Re=_(w.stencilBuffer,he),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(w),Re,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(w),Re,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Re,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,I)}else{const me=w.textures;for(let he=0;he<me.length;he++){const Re=me[he],Ie=s.convert(Re.format,Re.colorSpace),ce=s.convert(Re.type),ue=T(Re.internalFormat,Ie,ce,Re.normalized,Re.colorSpace);Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(w),ue,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(w),ue,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ue,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(I,w,Z){const me=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(w.depthTexture);he.__renderTarget=w;const Re=me?w.depthTexture.image[0]:w.depthTexture.image;(!he.__webglTexture||Re.width!==w.width||Re.height!==w.height)&&(Re.width=w.width,Re.height=w.height,w.depthTexture.needsUpdate=!0),me?Se(w.depthTexture,0):ge(w.depthTexture,0);const Ie=he.__webglTexture,ce=ht(w),ue=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,be=w.depthTexture.format===Nr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xr)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ue,Ie,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,be,ue,Ie,0);else if(w.depthTexture.format===Nr)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ue,Ie,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,be,ue,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(I){const w=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const me=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),me){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,me.removeEventListener("dispose",he)};me.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=me}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let me=0;me<6;me++)De(w.__webglFramebuffer[me],I,me);else I.texture.mipmaps.length>0?De(w.__webglFramebuffer[0],I,0):De(w.__webglFramebuffer,I,0);else if(Z){w.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[me]),w.__webglDepthbuffer[me]===void 0)w.__webglDepthbuffer[me]=n.createRenderbuffer(),Ue(w.__webglDepthbuffer[me],I,!1);else{const he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Re)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ue(w.__webglDepthbuffer,I,!1);else{const he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(I,w,Z){const me=i.get(I);w!==void 0&&fe(me.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ve(I)}function Ze(I){const w=I.texture,Z=i.get(I),me=i.get(w);I.addEventListener("dispose",H),C(I);const he=I.textures,Re=I.isWebGLCubeRenderTarget===!0,Ie=he.length>1;if(Ie||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=w.version,o.memory.textures++),Re){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let ue=0;ue<w.mipmaps.length;ue++)Z.__webglFramebuffer[ce][ue]=n.createFramebuffer()}else Z.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let ce=0,ue=he.length;ce<ue;ce++){const be=i.get(he[ce]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ae(I)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ce=0;ce<he.length;ce++){const ue=he[ce];Z.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce]);const be=s.convert(ue.format,ue.colorSpace),z=s.convert(ue.type),le=T(ue.internalFormat,be,z,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),se=ht(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,le,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Re){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),_e(n.TEXTURE_CUBE_MAP,w);for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)fe(Z.__webglFramebuffer[ce][ue],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else fe(Z.__webglFramebuffer[ce],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);x(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ce=0,ue=he.length;ce<ue;ce++){const be=he[ce],z=i.get(be);let le=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,z.__webglTexture),_e(le,be),fe(Z.__webglFramebuffer,I,be,n.COLOR_ATTACHMENT0+ce,le,0),x(be)&&M(le)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,me.__webglTexture),_e(ce,w),w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)fe(Z.__webglFramebuffer[ue],I,w,n.COLOR_ATTACHMENT0,ce,ue);else fe(Z.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,ce,0);x(w)?M(ce):w.mipmaps.length>0&&n.texParameteri(ce,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ve(I)}function k(I){const w=I.textures;for(let Z=0,me=w.length;Z<me;Z++){const he=w[Z];if(x(he)&&he.mipmapsAutoUpdate===!0){const Re=E(I),Ie=i.get(he).__webglTexture;t.bindTexture(Re,Ie),M(Re),t.unbindTexture()}}}const at=[];function Qe(I){if(I.samples>0){if(Ae(I)===!1){const w=I.textures,Z=I.width,me=I.height;let he=n.COLOR_BUFFER_BIT;const Re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(I),ce=w.length>1;if(ce)for(let be=0;be<w.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let be=0;be<w.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[be]);const z=i.get(w[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,Z,me,0,0,Z,me,he,n.NEAREST),c===!0&&(at.length=0,at.push(n.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&at.push(Re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let be=0;be<w.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[be]);const z=i.get(w[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,z,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){const w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ht(I){return Math.min(r.maxSamples,I.samples)}function Ae(I){const w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function gt(I){const w=o.render.frame;f.get(I)!==w&&(f.set(I,w),I.update())}function He(I,w){const Z=I.colorSpace,me=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==gu&&Z!==Cr&&(mt.getTransfer(Z)===Tt?(me!==Oi||he!==jn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Z)),w}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=N,this.getTextureUnits=q,this.setTextureUnits=j,this.setTexture2D=ge,this.setTexture2DArray=ye,this.setTexture3D=Me,this.setTextureCube=Se,this.rebindTextures=Te,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ae,this.dispose=X}function dR(n,e){function t(i,r=Cr){let s;const o=mt.getTransfer(r);if(i===jn)return n.UNSIGNED_BYTE;if(i===am)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$x)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qx)return n.BYTE;if(i===Yx)return n.SHORT;if(i===Ja)return n.UNSIGNED_SHORT;if(i===om)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Zx)return n.ALPHA;if(i===Jx)return n.RGB;if(i===Oi)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===cm)return n.RED;if(i===um)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===fm)return n.RG_INTEGER;if(i===hm)return n.RGBA_INTEGER;if(i===Oc||i===zc||i===kc||i===Bc)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Oc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Oc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vd||i===_d||i===xd||i===yd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===vd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_d)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Md||i===Sd||i===wd||i===Ed||i===Td||i===pu||i===Ad)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Md||i===Sd)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ed)return s.COMPRESSED_R11_EAC;if(i===Td)return s.COMPRESSED_SIGNED_R11_EAC;if(i===pu)return s.COMPRESSED_RG11_EAC;if(i===Ad)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud||i===Fd||i===Od||i===zd||i===kd||i===Bd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===bd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ld)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Id)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ud)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Od)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bd)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hd||i===Gd||i===Vd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hd)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wd||i===Xd||i===mu||i===qd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const pR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mR=`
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

}`;class gR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new _y(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new cn({vertexShader:pR,fragmentShader:mR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new hr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vR extends bs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,d=null,u=null,p=null,m=null;const y=typeof XRWebGLBinding<"u",v=new gR,h={},g=t.getContextAttributes();let x=null,M=null;const E=[],T=[],_=new xe;let S=null,C=null;const b=new Gn;b.viewport=new zt;const L=new Gn;L.viewport=new zt;const H=[b,L],W=new bE;let D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ge=E[K];return ge===void 0&&(ge=new Df,E[K]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(K){let ge=E[K];return ge===void 0&&(ge=new Df,E[K]=ge),ge.getGripSpace()},this.getHand=function(K){let ge=E[K];return ge===void 0&&(ge=new Df,E[K]=ge),ge.getHandSpace()};function O(K){const ge=T.indexOf(K.inputSource);if(ge===-1)return;const ye=E[ge];ye!==void 0&&(ye.update(K.inputSource,K.frame,l||o),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function P(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",F);for(let K=0;K<E.length;K++){const ge=T[K];ge!==null&&(T[K]=null,E[K].disconnect(ge))}D=null,X=null,v.reset();for(const K in h)delete h[K];if(e.setRenderTarget(x),p=null,u=null,d=null,r=null,M=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",P),r.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Me=null,Se=null;g.depth&&(Se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=g.stencil?Nr:Xr,Me=g.stencil?To:Bi);const Be={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Be),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new zn(u.textureWidth,u.textureHeight,{format:Oi,type:jn,depthTexture:new bo(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new zn(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(K){for(let ge=0;ge<K.removed.length;ge++){const ye=K.removed[ge],Me=T.indexOf(ye);Me>=0&&(T[Me]=null,E[Me].disconnect(ye))}for(let ge=0;ge<K.added.length;ge++){const ye=K.added[ge];let Me=T.indexOf(ye);if(Me===-1){for(let Be=0;Be<E.length;Be++)if(Be>=T.length){T.push(ye),Me=Be;break}else if(T[Be]===null){T[Be]=ye,Me=Be;break}if(Me===-1)break}const Se=E[Me];Se&&Se.connect(ye)}}function R(K,ge){ge===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ge.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ge=K.near,ye=K.far;v.texture!==null&&(v.depthNear>0&&(ge=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),W.near=L.near=b.near=ge,W.far=L.far=b.far=ye,(D!==W.near||X!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),D=W.near,X=W.far),W.layers.mask=K.layers.mask|6,b.layers.mask=W.layers.mask&-5,L.layers.mask=W.layers.mask&-3;const Me=K.parent,Se=W.cameras;R(W,Me);for(let Be=0;Be<Se.length;Be++)R(Se[Be],Me);W.projectionMatrix.copy(b.projectionMatrix),W.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),N(K,W,Me)};function N(K,ge,ye){ye===null?K.matrix.copy(ge.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(ge.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ge.projectionMatrix),K.projectionMatrixInverse.copy(ge.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=yu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)},this.getCameraTexture=function(K){return h[K]};let q=null;function j(K,ge){if(f=ge.getViewerPose(l||o),m=ge,f!==null){const ye=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Me=!1;ye.length!==W.cameras.length&&(W.cameras.length=0,Me=!0);for(let te=0;te<ye.length;te++){const _e=ye[te];let pe=null;if(p!==null)pe=p.getViewport(_e);else{const re=d.getViewSubImage(u,_e);pe=re.viewport,te===0&&(e.setRenderTargetTextures(M,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(M))}let J=H[te];J===void 0&&(J=new Gn,J.layers.enable(te),J.viewport=new zt,H[te]=J),J.matrix.fromArray(_e.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(_e.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(pe.x,pe.y,pe.width,pe.height),te===0&&(W.matrix.copy(J.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Me===!0&&W.cameras.push(J)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const te=d.getDepthInformation(ye[0]);te&&te.isValid&&te.texture&&v.init(te,r.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let te=0;te<ye.length;te++){const _e=ye[te].camera;if(_e){let pe=h[_e];pe||(pe=new _y,h[_e]=pe);const J=d.getCameraImage(_e);pe.sourceTexture=J}}}}for(let ye=0;ye<E.length;ye++){const Me=T[ye],Se=E[ye];Me!==null&&Se!==void 0&&Se.update(Me,ge,l||o)}q&&q(K,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),m=null}const Ee=new Iy;Ee.setAnimationLoop(j),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}}const _R=new St,Gy=new rt;Gy.set(-1,0,0,0,1,0,0,0,1);function xR(n,e){function t(v,h){v.matrixAutoUpdate===!0&&v.updateMatrix(),h.value.copy(v.matrix)}function i(v,h){h.color.getRGB(v.fogColor.value,Ry(n)),h.isFog?(v.fogNear.value=h.near,v.fogFar.value=h.far):h.isFogExp2&&(v.fogDensity.value=h.density)}function r(v,h,g,x,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(v,h):h.isMeshLambertMaterial?(s(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(v,h),d(v,h)):h.isMeshPhongMaterial?(s(v,h),f(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(v,h),u(v,h),h.isMeshPhysicalMaterial&&p(v,h,M)):h.isMeshMatcapMaterial?(s(v,h),m(v,h)):h.isMeshDepthMaterial?s(v,h):h.isMeshDistanceMaterial?(s(v,h),y(v,h)):h.isMeshNormalMaterial?s(v,h):h.isLineBasicMaterial?(o(v,h),h.isLineDashedMaterial&&a(v,h)):h.isPointsMaterial?c(v,h,g,x):h.isSpriteMaterial?l(v,h):h.isShadowMaterial?(v.color.value.copy(h.color),v.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(v,h){v.opacity.value=h.opacity,h.color&&v.diffuse.value.copy(h.color),h.emissive&&v.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.bumpMap&&(v.bumpMap.value=h.bumpMap,t(h.bumpMap,v.bumpMapTransform),v.bumpScale.value=h.bumpScale,h.side===bn&&(v.bumpScale.value*=-1)),h.normalMap&&(v.normalMap.value=h.normalMap,t(h.normalMap,v.normalMapTransform),v.normalScale.value.copy(h.normalScale),h.side===bn&&v.normalScale.value.negate()),h.displacementMap&&(v.displacementMap.value=h.displacementMap,t(h.displacementMap,v.displacementMapTransform),v.displacementScale.value=h.displacementScale,v.displacementBias.value=h.displacementBias),h.emissiveMap&&(v.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,v.emissiveMapTransform)),h.specularMap&&(v.specularMap.value=h.specularMap,t(h.specularMap,v.specularMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest);const g=e.get(h),x=g.envMap,M=g.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(_R.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Gy),v.reflectivity.value=h.reflectivity,v.ior.value=h.ior,v.refractionRatio.value=h.refractionRatio),h.lightMap&&(v.lightMap.value=h.lightMap,v.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,v.lightMapTransform)),h.aoMap&&(v.aoMap.value=h.aoMap,v.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,v.aoMapTransform))}function o(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform))}function a(v,h){v.dashSize.value=h.dashSize,v.totalSize.value=h.dashSize+h.gapSize,v.scale.value=h.scale}function c(v,h,g,x){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.size.value=h.size*g,v.scale.value=x*.5,h.map&&(v.map.value=h.map,t(h.map,v.uvTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function l(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.rotation.value=h.rotation,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function f(v,h){v.specular.value.copy(h.specular),v.shininess.value=Math.max(h.shininess,1e-4)}function d(v,h){h.gradientMap&&(v.gradientMap.value=h.gradientMap)}function u(v,h){v.metalness.value=h.metalness,h.metalnessMap&&(v.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,v.metalnessMapTransform)),v.roughness.value=h.roughness,h.roughnessMap&&(v.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,v.roughnessMapTransform)),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)}function p(v,h,g){v.ior.value=h.ior,h.diffuseRoughness>0&&(v.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),h.sheen>0&&(v.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),v.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(v.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,v.sheenColorMapTransform)),h.sheenRoughnessMap&&(v.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,v.sheenRoughnessMapTransform))),h.clearcoat>0&&(v.clearcoat.value=h.clearcoat,v.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(v.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,v.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(v.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===bn&&v.clearcoatNormalScale.value.negate())),h.dispersion>0&&(v.dispersion.value=h.dispersion),h.retroreflectivity>0&&(v.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(v.iridescence.value=h.iridescence,v.iridescenceIOR.value=h.iridescenceIOR,v.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(v.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,v.iridescenceMapTransform)),h.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),h.transmission>0&&(v.transmission.value=h.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),h.transmissionMap&&(v.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,v.transmissionMapTransform)),v.thickness.value=h.thickness,h.thicknessMap&&(v.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=h.attenuationDistance,v.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(v.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(v.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=h.specularIntensity,v.specularColor.value.copy(h.specularColor),h.specularColorMap&&(v.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,v.specularColorMapTransform)),h.specularIntensityMap&&(v.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,h){h.matcap&&(v.matcap.value=h.matcap)}function y(v,h){const g=e.get(h).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function yR(n,e,t,i){let r={},s={};function o(g,x){const M=x.program;i.uniformBlockBinding(g,M,r[g.id])}function a(g,x){let M=r[g.id];M===void 0&&(m(g),M=c(g),r[g.id]=M,g.addEventListener("dispose",v));const E=x.program;i.updateUBOMapping(g,E);const T=e.render.frame;s[g.id]!==T&&(l(g),s[g.id]=T)}function c(g){const x=n.createBuffer(),M=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function l(g){const x=r[g.id],M=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,_=M.length;T<_;T++){const S=M[T];if(Array.isArray(S))for(let C=0,b=S.length;C<b;C++)f(S[C],T,C,E);else f(S,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(g,x,M,E){if(u(g,x,M,E)===!0){const T=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){const b=_[C],L=y(b,!0);d(b,g.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,g.__data)}}function d(g,x,M){typeof g=="number"||typeof g=="boolean"?x[M]=g:g.isMatrix3?(x[M]=g.elements[0],x[M+1]=g.elements[1],x[M+2]=g.elements[2],x[M+3]=0,x[M+4]=g.elements[3],x[M+5]=g.elements[4],x[M+6]=g.elements[5],x[M+7]=0,x[M+8]=g.elements[6],x[M+9]=g.elements[7],x[M+10]=g.elements[8],x[M+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-M),M):g.toArray(x,M)}function u(g,x,M,E){const T=g.value,_=x+"_"+M;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);const S=E[_];let C=!1;for(let b=0;b<T.length;b++)p(T[b],S,b)===!0&&(C=!0);return C}return p(T,E,_)}function p(g,x,M){if(x[M]===void 0)return typeof g=="number"||typeof g=="boolean"?x[M]=g:ArrayBuffer.isView(g)?x[M]=g.slice():x[M]=g.clone(),!0;{const E=x[M];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return x[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function m(g){const x=g.uniforms;let M=0;const E=16;for(let _=0,S=x.length;_<S;_++){const C=Array.isArray(x[_])?x[_]:[x[_]];for(let b=0,L=C.length;b<L;b++){const H=C[b],W=Array.isArray(H.value)?H.value:[H.value],D=Array.isArray(x[_])||Array.isArray(H.value);let X=M;for(let P=0,F=W.length;P<F;P++){const R=W[P],N=y(R,D),q=M%E,j=q%N.boundary,Ee=q+j;M+=j,Ee!==0&&E-Ee<N.storage&&(M+=E-Ee),P===0&&(X=M),M+=N.storage}const O=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new O((M-X)/Float32Array.BYTES_PER_ELEMENT),H.__offset=X}}const T=M%E;return T>0&&(M+=E-T),g.__size=M,g.__cache={},this}function y(g,x){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):it("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(g){const x=g.target;x.removeEventListener("dispose",v),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:h}}const MR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function SR(){return Ni===null&&(Ni=new fy(MR,16,16,Ss,On),Ni.name="DFG_LUT",Ni.minFilter=Wn,Ni.magFilter=Wn,Ni.wrapS=rr,Ni.wrapT=rr,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class wR{constructor(e={}){const{canvas:t=sw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=jn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const y=p,v=new Set([hm,fm,um]),h=new Set([jn,Bi,Ja,To,am,lm]),g=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const _=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1,H=null,W=null,D=null,X=null;this._outputColorSpace=Qn;let O=0,P=0,F=null,R=-1,N=null;const q=new zt,j=new zt;let Ee=null;const K=new $e(0);let ge=0,ye=t.width,Me=t.height,Se=1,Be=null,nt=null;const te=new zt(0,0,ye,Me),_e=new zt(0,0,ye,Me);let pe=!1;const J=new el,re=new vm;let ae=!1,ie=!1;const fe=new St,Ue=new U,De=new zt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function Ze(){return F===null?Se:1}let k=i;function at(A,V){return t.getContext(A,V)}let Qe,ht,Ae,gt,He,je,I,w,Z,me,he,Re,Ie,ce,ue,be,z,le,se,Ne,Ce,B,ee;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jp}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",Y,!1),k===null){const V="webgl2";if(k=at(V,A),k===null)throw at(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(A){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),xt("WebGLRenderer: "+A.message),A}function de(){Qe=new AA(k),Qe.init(),Ce=new dR(k,Qe),ht=new mA(k,Qe,e,Ce),Ae=new fR(k,Qe),ht.reversedDepthBuffer&&u&&Ae.buffers.depth.setReversed(!0),W=k.createFramebuffer(),D=k.createFramebuffer(),X=k.createFramebuffer(),gt=new CA(k),He=new Jb,je=new hR(k,Qe,Ae,He,ht,Ce,gt),I=new TA(b),w=new LE(k),B=new dA(k,w),Z=new bA(k,w,gt,B),me=new LA(k,Z,w,B,gt),le=new PA(k,ht,je),ue=new gA(He),he=new Zb(b,I,Qe,ht,B,ue),Re=new xR(b,He),Ie=new jb,ce=new sR(Qe),z=new hA(b,I,Ae,me,m,c),be=new uR(b,me,ht),ee=new yR(k,gt,ht,Ae),se=new pA(k,Qe,gt),Ne=new RA(k,Qe,gt),gt.programs=he.programs,b.capabilities=ht,b.extensions=Qe,b.properties=He,b.renderLists=Ie,b.shadowMap=be,b.state=Ae,b.info=gt}y!==jn&&(C=new NA(y,t.width,t.height,a,r,s));const $=new vR(b,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(A){A!==void 0&&(Se=A,this.setSize(ye,Me,!1))},this.getSize=function(A){return A.set(ye,Me)},this.setSize=function(A,V,oe=!0){if($.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=A,Me=V,t.width=Math.floor(A*Se),t.height=Math.floor(V*Se),oe===!0&&(t.style.width=A+"px",t.style.height=V+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(ye*Se,Me*Se).floor()},this.setDrawingBufferSize=function(A,V,oe){ye=A,Me=V,Se=oe,t.width=Math.floor(A*oe),t.height=Math.floor(V*oe),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(y===jn){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,V,oe,Q){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,V,oe,Q),Ae.viewport(q.copy(te).multiplyScalar(Ze()).round())},this.getScissor=function(A){return A.copy(_e)},this.setScissor=function(A,V,oe,Q){A.isVector4?_e.set(A.x,A.y,A.z,A.w):_e.set(A,V,oe,Q),Ae.scissor(j.copy(_e).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(A){Ae.setScissorTest(pe=A)},this.setOpaqueSort=function(A){Be=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,oe=!0){let Q=0;if(A){let ne=!1;if(F!==null){const Oe=F.texture.format;ne=v.has(Oe)}if(ne){const Oe=F.texture.type,Xe=h.has(Oe),Fe=z.getClearColor(),Ge=z.getClearAlpha(),Ke=Fe.r,st=Fe.g,dt=Fe.b;Xe?(g[0]=Ke,g[1]=st,g[2]=dt,g[3]=Ge,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Ke,x[1]=st,x[2]=dt,x[3]=Ge,k.clearBufferiv(k.COLOR,0,x))}else Q|=k.COLOR_BUFFER_BIT}V&&(Q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),z.dispose(),Ie.dispose(),ce.dispose(),je.dispose(),He.dispose(),I.dispose(),me.dispose(),Z.dispose(),B.dispose(),ee.dispose(),he.dispose(),$.dispose(),$.removeEventListener("sessionstart",qt),$.removeEventListener("sessionend",Qt),Et.stop()};function we(A){A.preventDefault(),xu("WebGLRenderer: Context Lost."),L=!0}function G(){xu("WebGLRenderer: Context Restored."),L=!1;const A=gt.autoReset,V=be.enabled,oe=be.autoUpdate,Q=be.needsUpdate,ne=be.type;de(),gt.autoReset=A,be.enabled=V,be.autoUpdate=oe,be.needsUpdate=Q,be.type=ne}function Y(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ve(A){const V=A.target;V.removeEventListener("dispose",ve),Le(V)}function Le(A){Je(A),He.remove(A)}function Je(A){const V=He.get(A).programs;V!==void 0&&(V.forEach(function(oe){he.releaseProgram(oe)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,oe,Q,ne,Oe){V===null&&(V=Ve);const Xe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Fe=Xi(A,V,oe,Q,ne);Ae.setMaterial(Q,Xe);let Ge=oe.index,Ke=1;if(Q.wireframe===!0){if(Ge=Z.getWireframeAttribute(oe),Ge===void 0)return;Ke=2}const st=oe.drawRange,dt=oe.attributes.position;let qe=st.start*Ke,pt=(st.start+st.count)*Ke;Oe!==null&&(qe=Math.max(qe,Oe.start*Ke),pt=Math.min(pt,(Oe.start+Oe.count)*Ke)),Ge!==null?(qe=Math.max(qe,0),pt=Math.min(pt,Ge.count)):dt!=null&&(qe=Math.max(qe,0),pt=Math.min(pt,dt.count));const Kt=pt-qe;if(Kt<0||Kt===1/0)return;B.setup(ne,Q,Fe,oe,Ge);let Pt,Ct=se;if(Ge!==null&&(Pt=w.get(Ge),Ct=Ne,Ct.setIndex(Pt)),ne.isMesh)Q.wireframe===!0?(Ae.setLineWidth(Q.wireframeLinewidth*Ze()),Ct.setMode(k.LINES)):Ct.setMode(k.TRIANGLES);else if(ne.isLine){let xn=Q.linewidth;xn===void 0&&(xn=1),Ae.setLineWidth(xn*Ze()),ne.isLineSegments?Ct.setMode(k.LINES):ne.isLineLoop?Ct.setMode(k.LINE_LOOP):Ct.setMode(k.LINE_STRIP)}else ne.isPoints?Ct.setMode(k.POINTS):ne.isSprite&&Ct.setMode(k.TRIANGLES);if(ne.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const xn=ne._multiDrawStarts,Ye=ne._multiDrawCounts,Pn=ne._multiDrawCount,wt=Ge?w.get(Ge).bytesPerElement:1,jr=He.get(Q).currentProgram.getUniforms();for(let yn=0;yn<Pn;yn++)jr.setValue(k,"_gl_DrawID",yn),Ct.render(xn[yn]/wt,Ye[yn])}else if(ne.isInstancedMesh)Ct.renderInstances(qe,Kt,ne.count);else if(oe.isInstancedBufferGeometry){const xn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ye=Math.min(oe.instanceCount,xn);Ct.renderInstances(qe,Kt,Ye)}else Ct.render(qe,Kt)};function ct(A,V,oe,Q){H!==null&&A.isNodeMaterial&&H.setObject(Q,A),ae===!0&&ue.setState(A,oe,!1),A.transparent===!0&&A.side===Un&&A.forceSinglePass===!1?(A.side=bn,A.needsUpdate=!0,hn(A,V,Q),A.side=Ms,A.needsUpdate=!0,hn(A,V,Q),A.side=Un):hn(A,V,Q)}this.compile=function(A,V,oe=null){oe===null&&(oe=A),H!==null&&H.renderStart(A,V,oe),T=ce.get(oe),T.init(V),S.push(T),oe.traverseVisible(function(ne){ne.isLight&&ne.layers.test(V.layers)&&(T.pushLight(ne),ne.castShadow&&T.pushShadow(ne))}),A!==oe&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(V.layers)&&(T.pushLight(ne),ne.castShadow&&T.pushShadow(ne))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),ie=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,ie),ae===!0&&ue.setGlobalState(this.clippingPlanes,V),H!==null&&be.render(T.state.shadowsArray,oe,V);const Q=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Oe=ne.material;if(Oe)if(Array.isArray(Oe))for(let Xe=0;Xe<Oe.length;Xe++){const Fe=Oe[Xe];ct(Fe,oe,V,ne),Q.add(Fe)}else ct(Oe,oe,V,ne),Q.add(Oe)}),T=S.pop(),H!==null&&H.renderEnd(),Q},this.compileAsync=function(A,V,oe=null){const Q=this.compile(A,V,oe);return new Promise(ne=>{function Oe(){if(Q.forEach(function(Xe){const Ge=He.get(Xe).currentProgram;(Ge===void 0||Ge.isReady())&&Q.delete(Xe)}),Q.size===0){ne(A);return}setTimeout(Oe,10)}Qe.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let et=null;function Mt(A){et&&et(A)}function qt(){Et.stop()}function Qt(){Et.start()}const Et=new Iy;Et.setAnimationLoop(Mt),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(A){et=A,$.setAnimationLoop(A),A===null?Et.stop():Et.start()},$.addEventListener("sessionstart",qt),$.addEventListener("sessionend",Qt),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(A,V);const oe=$.enabled===!0&&$.isPresenting===!0,Q=C!==null&&(F===null||oe)&&C.begin(b,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(V),V=$.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,V,F),T=ce.get(A,S.length),T.init(V),T.state.textureUnits=je.getTextureUnits(),S.push(T),fe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?re.setFromArrayCamera(V):J.setFromProjectionMatrix(fe,Ei,V.reversedDepth),ie=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,ie),E=Ie.get(A,_.length),E.init(),_.push(E),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Xe=b.xr.getDepthSensingMesh();Xe!==null&&$t(Xe,V,-1/0,b.sortObjects)}$t(A,V,0,b.sortObjects),E.finish(),H!==null&&H.updateLights(T.state.lightsArray),b.sortObjects===!0&&E.sort(Be,nt),Te=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Te&&z.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ue.beginShadows();const ne=T.state.shadowsArray;if(be.render(ne,A,V),ae===!0&&ue.endShadows(),(Q&&C.hasRenderPass())===!1){const Xe=E.opaque,Fe=E.transmissive;if(T.setupLights(),V.isArrayCamera){const Ge=V.cameras;if(Fe.length>0)for(let Ke=0,st=Ge.length;Ke<st;Ke++){const dt=Ge[Ke];It(Xe,Fe,A,dt)}Te&&z.render(A);for(let Ke=0,st=Ge.length;Ke<st;Ke++){const dt=Ge[Ke];sn(E,A,dt,dt.viewport)}}else Fe.length>0&&It(Xe,Fe,A,V),Te&&z.render(A),sn(E,A,V)}F!==null&&P===0&&(je.updateMultisampleRenderTarget(F),je.updateRenderTargetMipmap(F)),Q&&C.end(b),A.isScene===!0&&A.onAfterRender(b,A,V),B.resetDefaultState(),R=-1,N=null,S.pop(),S.length>0?(T=S[S.length-1],je.setTextureUnits(T.state.textureUnits),ae===!0&&ue.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,H!==null&&H.renderEnd()};function $t(A,V,oe,Q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Xe=V.isArrayCamera?re:J;if(!A.frustumCulled||A.intersectsFrustum(Xe)){Q&&De.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);const Fe=me.update(A),Ge=A.material;Ge.visible&&E.push(A,Fe,Ge,oe,De.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const Xe=V.isArrayCamera?re:J;if(!A.frustumCulled||A.intersectsFrustum(Xe)){const Fe=me.update(A),Ge=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),De.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),De.copy(Fe.boundingSphere.center)),De.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(Ge)){const Ke=Fe.groups;for(let st=0,dt=Ke.length;st<dt;st++){const qe=Ke[st],pt=Ge[qe.materialIndex];pt&&pt.visible&&E.push(A,Fe,pt,oe,De.z,qe,V)}}else Ge.visible&&E.push(A,Fe,Ge,oe,De.z,null,V)}}}const Oe=A.children;for(let Xe=0,Fe=Oe.length;Xe<Fe;Xe++)$t(Oe[Xe],V,oe,Q)}function sn(A,V,oe,Q){const{opaque:ne,transmissive:Oe,transparent:Xe}=A;T.setupLightsView(oe),ae===!0&&ue.setGlobalState(b.clippingPlanes,oe),Q&&Ae.viewport(q.copy(Q)),ne.length>0&&_n(ne,V,oe),Oe.length>0&&_n(Oe,V,oe),Xe.length>0&&_n(Xe,V,oe),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function It(A,V,oe,Q){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){const qe=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new zn(1,1,{generateMipmaps:!0,type:qe?On:jn,minFilter:Ir,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Oe=T.state.transmissionRenderTarget[Q.id],Xe=Q.viewport||q;Oe.setSize(Xe.z*b.transmissionResolutionScale,Xe.w*b.transmissionResolutionScale);const Fe=b.getRenderTarget(),Ge=b.getActiveCubeFace(),Ke=b.getActiveMipmapLevel();b.setRenderTarget(Oe),b.getClearColor(K),ge=b.getClearAlpha(),ge<1&&b.setClearColor(16777215,.5),b.clear(),Te&&z.render(oe);const st=b.toneMapping;b.toneMapping=or;const dt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),ae===!0&&ue.setGlobalState(b.clippingPlanes,Q),_n(A,oe,Q),je.updateMultisampleRenderTarget(Oe),je.updateRenderTargetMipmap(Oe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let pt=0,Kt=V.length;pt<Kt;pt++){const Pt=V[pt],{object:Ct,geometry:xn,material:Ye,group:Pn}=Pt;if(Ye.side===Un&&Ct.layers.test(Q.layers)){const wt=Ye.side;Ye.side=bn,Ye.needsUpdate=!0,Wi(Ct,oe,Q,xn,Ye,Pn),Ye.side=wt,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(je.updateMultisampleRenderTarget(Oe),je.updateRenderTargetMipmap(Oe))}b.setRenderTarget(Fe,Ge,Ke),b.setClearColor(K,ge),dt!==void 0&&(Q.viewport=dt),b.toneMapping=st}function _n(A,V,oe){const Q=V.isScene===!0?V.overrideMaterial:null;for(let ne=0,Oe=A.length;ne<Oe;ne++){const Xe=A[ne],{object:Fe,geometry:Ge,group:Ke}=Xe;let st=Xe.material;st.allowOverride===!0&&Q!==null&&(st=Q),Fe.layers.test(oe.layers)&&Wi(Fe,V,oe,Ge,st,Ke)}}function Wi(A,V,oe,Q,ne,Oe){H!==null&&ne.isNodeMaterial&&H.setObject(A,ne),A.onBeforeRender(b,V,oe,Q,ne,Oe),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(b,V,oe,Q,A,Oe),ne.transparent===!0&&ne.side===Un&&ne.forceSinglePass===!1?(ne.side=bn,ne.needsUpdate=!0,b.renderBufferDirect(oe,V,Q,ne,A,Oe),ne.side=Ms,ne.needsUpdate=!0,b.renderBufferDirect(oe,V,Q,ne,A,Oe),ne.side=Un):b.renderBufferDirect(oe,V,Q,ne,A,Oe),A.onAfterRender(b,V,oe,Q,ne,Oe)}function Qr(A){let V=0;for(const oe of A)oe.texture!==null&&V++;return V}function hn(A,V,oe){V.isScene!==!0&&(V=Ve);const Q=He.get(A),ne=T.state.lights,Oe=T.state.shadowsArray,Xe=ne.state.version,Fe=he.getParameters(A,ne.state,Oe,V,oe,T.state.lightProbeGridArray),Ge=he.getProgramCacheKey(Fe);let Ke=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;const st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=I.get(A.envMap||Q.environment,st),Q.envMapRotation=Q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",ve),Ke=new Map,Q.programs=Ke,Q.programVariants=new Map);let dt=Ke.get(Ge);if(dt!==void 0){if(Q.currentProgram===dt&&Q.lightsStateVersion===Xe)return tt(A,Fe),dt}else Fe.uniforms=he.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,oe,Fe),A.onBeforeCompile(Fe,b),dt=he.acquireProgram(Fe,Ge),Ke.set(Ge,dt),Q.uniforms=Fe.uniforms;const qe=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=ue.uniform),tt(A,Fe),Q.needsLights=Jy(A),Q.lightsStateVersion=Xe,Q.needsLights&&(qe.ambientLightColor.value=ne.state.ambient,qe.lightProbe.value=ne.state.probe,qe.sunLights.value=ne.state.sun,qe.sunLightShadows.value=ne.state.sunShadow,qe.directionalLights.value=ne.state.directional,qe.directionalLightShadows.value=ne.state.directionalShadow,qe.spotLights.value=ne.state.spot,qe.spotLightShadows.value=ne.state.spotShadow,qe.rectAreaLights.value=ne.state.rectArea,qe.ltc_1.value=ne.state.rectAreaLTC1,qe.ltc_2.value=ne.state.rectAreaLTC2,qe.pointLights.value=ne.state.point,qe.pointLightShadows.value=ne.state.pointShadow,qe.hemisphereLights.value=ne.state.hemi,qe.sunShadowMatrix.value=ne.state.sunShadowMatrix,qe.sunShadowCascade.value=ne.state.sunShadowCascade,qe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,qe.spotLightMatrix.value=ne.state.spotLightMatrix,qe.spotLightMap.value=ne.state.spotLightMap,qe.pointShadowMatrix.value=ne.state.pointShadowMatrix),Q.numLightProbeGrids=Qr(T.state.lightProbeGridArray),Q.currentProgram=dt,Q.uniformsList=null,dt}function Oo(A,V,oe,Q,ne){const Oe=He.get(A),Xe=Oe.currentProgram.id+","+Q+","+ne;let Fe=Oe.programVariants.get(Xe);return Fe===void 0?(Fe=hn(A,V,oe),Oe.programVariants.set(Xe,Fe)):(Oe.currentProgram=Fe,Oe.uniformsList=null,Oe.outputColorSpace=Q,Oe.toneMapping=ne),Fe}function vl(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Gc.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function tt(A,V){const oe=He.get(A);oe.outputColorSpace=V.outputColorSpace,oe.batching=V.batching,oe.batchingColor=V.batchingColor,oe.instancing=V.instancing,oe.instancingColor=V.instancingColor,oe.instancingMorph=V.instancingMorph,oe.skinning=V.skinning,oe.morphTargets=V.morphTargets,oe.morphNormals=V.morphNormals,oe.morphColors=V.morphColors,oe.morphTargetsCount=V.morphTargetsCount,oe.numClippingPlanes=V.numClippingPlanes,oe.numIntersection=V.numClipIntersection,oe.vertexAlphas=V.vertexAlphas,oe.vertexTangents=V.vertexTangents,oe.toneMapping=V.toneMapping}function Xi(A,V,oe,Q,ne){V.isScene!==!0&&(V=Ve),je.resetTextureUnits();const Oe=V.fog,Xe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Fe=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:mt.workingColorSpace,Ge=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ke=I.get(Q.envMap||Xe,Ge),st=Q.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,dt=!!oe.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qe=!!oe.morphAttributes.position,pt=!!oe.morphAttributes.normal,Kt=!!oe.morphAttributes.color;let Pt=or;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Pt=b.toneMapping);const Ct=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,xn=Ct!==void 0?Ct.length:0,Ye=He.get(Q),Pn=T.state.lights;if(ae===!0&&(ie===!0||A!==N)){const Ft=A===N&&Q.id===R;ue.setState(Q,A,Ft)}let wt=!1,jr=!1;Q.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Pn.state.version||ne.isBatchedMesh&&Ye.batching===!1||!ne.isBatchedMesh&&Ye.batching===!0||ne.isBatchedMesh&&Ye.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ye.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ye.instancing===!1||!ne.isInstancedMesh&&Ye.instancing===!0||ne.isSkinnedMesh&&Ye.skinning===!1||!ne.isSkinnedMesh&&Ye.skinning===!0||ne.isInstancedMesh&&Ye.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ye.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ye.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ye.instancingMorph===!1&&ne.morphTexture!==null||Ye.envMap!==Ke||Q.fog===!0&&Ye.fog!==Oe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ue.numPlanes||Ye.numIntersection!==ue.numIntersection)||Ye.vertexAlphas!==st||Ye.vertexTangents!==dt||Ye.morphTargets!==qe||Ye.morphNormals!==pt||Ye.morphColors!==Kt||Ye.morphTargetsCount!==xn||Ye.numLightProbeGrids!==Qr(T.state.lightProbeGridArray)?wt=!0:(Ye.outputColorSpace!==Fe||Ye.toneMapping!==Pt)&&(jr=!0):(wt=!0,Ye.__version=Q.version);let yn=Ye.currentProgram;(wt===!0||jr===!0)&&(yn=jr===!0?Oo(Q,V,ne,Fe,Pt):hn(Q,V,ne),H&&Q.isNodeMaterial&&H.onUpdateProgram(Q,yn,Ye));let _l=!1,pr=!1,es=!1;const _t=yn.getUniforms(),dn=Ye.uniforms;if(Ae.useProgram(yn.program)&&(_l=!0,pr=!0,es=!0),Q.id!==R&&(R=Q.id,pr=!0),_l||N!==A){Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(k,"projectionMatrix",A.projectionMatrix),_t.setValue(k,"viewMatrix",A.matrixWorldInverse);const on=_t.map.cameraPosition;on!==void 0&&on.setValue(k,Ue.setFromMatrixPosition(A.matrixWorld)),ht.logarithmicDepthBuffer&&_t.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&_t.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,pr=!0,es=!0)}if(Ye.needsLights&&(Pn.state.sunShadowMap.length>0&&_t.setValue(k,"sunShadowMap",Pn.state.sunShadowMap,je),Pn.state.directionalShadowMap.length>0&&_t.setValue(k,"directionalShadowMap",Pn.state.directionalShadowMap,je),Pn.state.spotShadowMap.length>0&&_t.setValue(k,"spotShadowMap",Pn.state.spotShadowMap,je),Pn.state.pointShadowMap.length>0&&_t.setValue(k,"pointShadowMap",Pn.state.pointShadowMap,je)),ne.isSkinnedMesh){_t.setOptional(k,ne,"bindMatrix"),_t.setOptional(k,ne,"bindMatrixInverse");const Ft=ne.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),_t.setValue(k,"boneTexture",Ft.boneTexture,je))}ne.isBatchedMesh&&(_t.setOptional(k,ne,"batchingTexture"),_t.setValue(k,"batchingTexture",ne._matricesTexture,je),_t.setOptional(k,ne,"batchingIdTexture"),_t.setValue(k,"batchingIdTexture",ne._indirectTexture,je),_t.setOptional(k,ne,"batchingColorTexture"),ne._colorsTexture!==null&&_t.setValue(k,"batchingColorTexture",ne._colorsTexture,je));const mi=oe.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&le.update(ne,oe,yn),(pr||Ye.receiveShadow!==ne.receiveShadow)&&(Ye.receiveShadow=ne.receiveShadow,_t.setValue(k,"receiveShadow",ne.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(dn.envMapIntensity.value=V.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=SR()),pr){if(_t.setValue(k,"toneMappingExposure",b.toneMappingExposure),Ye.needsLights&&Zy(dn,es),Oe&&Q.fog===!0&&Re.refreshFogUniforms(dn,Oe),Re.refreshMaterialUniforms(dn,Q,Se,Me,T.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const Ft=M;let on=0;for(const qi of T.state.lightProbeGridArray)qi.texture!==null&&(Ft.textures[on]=qi.texture,Ft.min[on]=qi.boundingBox.min,Ft.max[on]=qi.boundingBox.max,Ft.resolution[on]=qi.resolution,on++);for(const qi in Ft)Ft[qi].length=on;dn.probesSH.value=Ft.textures,dn.probesMin.value=Ft.min,dn.probesMax.value=Ft.max,dn.probesResolution.value=Ft.resolution}Gc.upload(k,vl(Ye),dn,je)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Gc.upload(k,vl(Ye),dn,je),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&_t.setValue(k,"center",ne.center),_t.setValue(k,"modelViewMatrix",ne.modelViewMatrix),_t.setValue(k,"normalMatrix",ne.normalMatrix),_t.setValue(k,"modelMatrix",ne.matrixWorld),Q.uniformsGroups!==void 0){const Ft=Q.uniformsGroups;for(let on=0,qi=Ft.length;on<qi;on++){const Dm=Ft[on];ee.update(Dm,yn),ee.bind(Dm,yn)}}return yn}function Zy(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Jy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,V,oe){const Q=He.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=V,He.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:oe,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const oe=He.get(A);oe.__webglFramebuffer=V,oe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,oe=0){F=A,O=V,P=oe;let Q=null,ne=!1,Oe=!1;if(A){const Fe=He.get(A);if(Fe.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(k.FRAMEBUFFER,Fe.__webglFramebuffer),q.copy(A.viewport),j.copy(A.scissor),Ee=A.scissorTest,Ae.viewport(q),Ae.scissor(j),Ae.setScissorTest(Ee),R=-1;return}else if(Fe.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(Fe.__hasExternalTextures)je.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const st=A.depthTexture;if(Fe.__boundDepthTexture!==st){if(st!==null&&He.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}const Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Oe=!0);const Ke=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[V])?Q=Ke[V][oe]:Q=Ke[V],ne=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?Q=He.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?Q=Ke[oe]:Q=Ke,q.copy(A.viewport),j.copy(A.scissor),Ee=A.scissorTest}else q.copy(te).multiplyScalar(Se).floor(),j.copy(_e).multiplyScalar(Se).floor(),Ee=pe;if(oe!==0&&(Q=W),Ae.bindFramebuffer(k.FRAMEBUFFER,Q)&&Ae.drawBuffers(A,Q),Ae.viewport(q),Ae.scissor(j),Ae.setScissorTest(Ee),ne){const Fe=He.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,oe)}else if(Oe){const Fe=V;for(let Ge=0;Ge<A.textures.length;Ge++){const Ke=He.get(A.textures[Ge]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ge,Ke.__webglTexture,oe,Fe)}}else if(A!==null&&oe!==0){const Fe=He.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fe.__webglTexture,oe)}R=-1};function Nm(A){const V=He.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ht.textureFormatReadable(A.format),V.__typeReadable=ht.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,oe,Q,ne,Oe,Xe,Fe=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ge=Ge[Xe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ae.bindFramebuffer(k.FRAMEBUFFER,Ge);try{const Ke=A.textures[Fe],st=Ke.format,dt=Ke.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Fe);const qe=Nm(Ke);if(qe.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Q&&oe>=0&&oe<=A.height-ne&&k.readPixels(V,oe,Q,ne,Ce.convert(st),Ce.convert(dt),Oe)}finally{const Ke=F!==null?He.get(F).__webglFramebuffer:null;Ae.bindFramebuffer(k.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,V,oe,Q,ne,Oe,Xe,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ge=Ge[Xe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(V>=0&&V<=A.width-Q&&oe>=0&&oe<=A.height-ne){Ae.bindFramebuffer(k.FRAMEBUFFER,Ge);const Ke=A.textures[Fe],st=Ke.format,dt=Ke.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Fe);const qe=Nm(Ke);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,pt),k.bufferData(k.PIXEL_PACK_BUFFER,Oe.byteLength,k.STREAM_READ),k.readPixels(V,oe,Q,ne,Ce.convert(st),Ce.convert(dt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Kt=F!==null?He.get(F).__webglFramebuffer:null;Ae.bindFramebuffer(k.FRAMEBUFFER,Kt);const Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ow(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,pt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Oe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(pt),k.deleteSync(Pt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,oe=0){const Q=Math.pow(2,-oe),ne=Math.floor(A.image.width*Q),Oe=Math.floor(A.image.height*Q),Xe=V!==null?V.x:0,Fe=V!==null?V.y:0;je.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,oe,0,0,Xe,Fe,ne,Oe),Ae.unbindTexture()},this.copyTextureToTexture=function(A,V,oe=null,Q=null,ne=0,Oe=0){let Xe,Fe,Ge,Ke,st,dt,qe,pt,Kt;const Pt=A.isCompressedTexture?A.mipmaps[Oe]:A.image;if(oe!==null)Xe=oe.max.x-oe.min.x,Fe=oe.max.y-oe.min.y,Ge=oe.isBox3?oe.max.z-oe.min.z:1,Ke=oe.min.x,st=oe.min.y,dt=oe.isBox3?oe.min.z:0;else{const _t=Math.pow(2,-ne);Xe=Math.floor(Pt.width*_t),Fe=Math.floor(Pt.height*_t),A.isDataArrayTexture?Ge=Pt.depth:A.isData3DTexture?Ge=Math.floor(Pt.depth*_t):Ge=1,Ke=0,st=0,dt=0}Q!==null?(qe=Q.x,pt=Q.y,Kt=Q.z):(qe=0,pt=0,Kt=0);const Ct=Ce.convert(V.format),xn=Ce.convert(V.type);let Ye;V.isData3DTexture?(je.setTexture3D(V,0),Ye=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),Ye=k.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),Ye=k.TEXTURE_2D),Ae.activeTexture(k.TEXTURE0),Ae.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),Ae.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ae.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);const Pn=Ae.getParameter(k.UNPACK_ROW_LENGTH),wt=Ae.getParameter(k.UNPACK_IMAGE_HEIGHT),jr=Ae.getParameter(k.UNPACK_SKIP_PIXELS),yn=Ae.getParameter(k.UNPACK_SKIP_ROWS),_l=Ae.getParameter(k.UNPACK_SKIP_IMAGES);Ae.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),Ae.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),Ae.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),Ae.pixelStorei(k.UNPACK_SKIP_ROWS,st),Ae.pixelStorei(k.UNPACK_SKIP_IMAGES,dt);const pr=A.isDataArrayTexture||A.isData3DTexture,es=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const _t=He.get(A),dn=He.get(V),mi=He.get(_t.__renderTarget),Ft=He.get(dn.__renderTarget);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,mi.__webglFramebuffer),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let on=0;on<Ge;on++)pr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(A).__webglTexture,ne,dt+on),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(V).__webglTexture,Oe,Kt+on)),k.blitFramebuffer(Ke,st,Ke+Xe,st+Fe,qe,pt,qe+Xe,pt+Fe,k.DEPTH_BUFFER_BIT,k.NEAREST);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||He.has(A)){const _t=He.get(A),dn=He.get(V);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,D),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let mi=0;mi<Ge;mi++)pr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_t.__webglTexture,ne,dt+mi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,ne),es?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,Oe,Kt+mi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,Oe),ne!==0?k.blitFramebuffer(Ke,st,Ke+Xe,st+Fe,qe,pt,qe+Xe,pt+Fe,k.COLOR_BUFFER_BIT,k.NEAREST):es?k.copyTexSubImage3D(Ye,Oe,qe,pt,Kt+mi,Ke,st,Xe,Fe):k.copyTexSubImage2D(Ye,Oe,qe,pt,Ke,st,Xe,Fe);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else es?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ye,Oe,qe,pt,Kt,Xe,Fe,Ge,Ct,xn,Pt.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Ye,Oe,qe,pt,Kt,Xe,Fe,Ge,Ct,Pt.data):k.texSubImage3D(Ye,Oe,qe,pt,Kt,Xe,Fe,Ge,Ct,xn,Pt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Oe,qe,pt,Xe,Fe,Ct,xn,Pt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Oe,qe,pt,Pt.width,Pt.height,Ct,Pt.data):k.texSubImage2D(k.TEXTURE_2D,Oe,qe,pt,Xe,Fe,Ct,xn,Pt);Ae.pixelStorei(k.UNPACK_ROW_LENGTH,Pn),Ae.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt),Ae.pixelStorei(k.UNPACK_SKIP_PIXELS,jr),Ae.pixelStorei(k.UNPACK_SKIP_ROWS,yn),Ae.pixelStorei(k.UNPACK_SKIP_IMAGES,_l),Oe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&k.generateMipmap(Ye),Ae.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){O=0,P=0,F=null,Ae.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const Vc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ER=new wm(-1,1,1,-1,0,1);class TR extends Gt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const AR=new TR;class Tm{constructor(e){this._mesh=new ot(AR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ER)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class bR extends Fo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rl.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Tm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class rv extends Fo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class RR extends Fo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class CR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new xe);this._width=i.width,this._height=i.height,t=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bR(Vc),this.copyPass.material.blending=ms,this.timer=new RE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}rv!==void 0&&(o instanceof rv?i=!0:o instanceof RR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class PR extends Fo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $e}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const LR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Po extends Fo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(s,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new zn(s,o,{type:On,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new zn(s,o,{type:On,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}const a=LR;this.highPassUniforms=rl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new xe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rl.clone(Vc.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:Vc.vertexShader,fragmentShader:Vc.fragmentShader,premultipliedAlpha:!0,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new ws,this._fsQuad=new Tm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new xe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Po.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Po.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],c=o+1<e?t[o+1]:0,l=a+c;r.push((o*a+(o+1)*c)/l),s.push(l)}return new cn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Po.BlurDirectionX=new xe(1,0);Po.BlurDirectionY=new xe(0,1);const pc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class IR extends Fo{constructor(){super(),this.isOutputPass=!0,this.uniforms=rl.clone(pc.uniforms),this.material=new Cy({name:pc.name,uniforms:this.uniforms,vertexShader:pc.vertexShader,fragmentShader:pc.fragmentShader}),this._fsQuad=new Tm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===em?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===im&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const NR=73.42,bt=n=>NR*Math.pow(2,n/12),ia=[[0,7,12,15],[-4,8,12,15],[-7,5,8,12],[-5,7,11,14]],DR=[[24,27,31,36],[24,27,32,36],[24,29,32,36],[23,26,31,35]];function UR(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=4,i.connect(t);const r=e.createGain();r.connect(i);const o=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let P=0;P<2;P+=1){const F=o.getChannelData(P);for(let R=0;R<F.length;R+=1)F[R]=(Math.random()*2-1)*Math.pow(1-R/F.length,3.4)}const a=e.createConvolver();a.buffer=o;const c=e.createGain();c.gain.value=.34,a.connect(c).connect(i);const l=e.createGain();l.connect(a);const f=e.createBuffer(1,e.sampleRate*2,e.sampleRate),d=f.getChannelData(0);for(let P=0;P<d.length;P+=1)d[P]=Math.random()*2-1;const u=(P,F,R)=>{const N=e.createBufferSource();N.buffer=f,N.loop=!0;const q=e.createBiquadFilter();q.type=P,q.frequency.value=F,q.Q.value=R;const j=e.createGain();return j.gain.value=0,N.connect(q).connect(j).connect(r),N.start(0,Math.random()),{filter:q,gain:j}},p=u("bandpass",420,.8),m=u("highpass",5200,.3),y=u("bandpass",900,.6),v=u("bandpass",2600,1.1),h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=260;const g=e.createGain();g.gain.value=0,h.connect(g).connect(r),g.connect(l);const x=ia[0].map(P=>[-6,5].map(F=>{const R=e.createOscillator();return R.type="sawtooth",R.frequency.value=bt(P),R.detune.value=F,R.connect(h),R.start(),R})),M=(P,F,R)=>{const N=e.createOscillator();N.type=P,N.frequency.value=F;const q=e.createBiquadFilter();q.type="lowpass",q.frequency.value=R;const j=e.createGain();return j.gain.value=0,N.connect(q).connect(j).connect(r),N.start(),{osc:N,gain:j}},E=M("sawtooth",60,420),T=M("square",40,900);let _=r,S=1;const C=(P,F,R,N,q,j,Ee=.3,K=.008)=>{const ge=e.createOscillator(),ye=e.createGain();if(ge.type=P,ge.frequency.setValueAtTime(F,N),R!==F&&ge.frequency.exponentialRampToValueAtTime(Math.max(20,R),N+q),ye.gain.setValueAtTime(1e-4,N),ye.gain.exponentialRampToValueAtTime(Math.max(2e-4,j*S),N+K),ye.gain.exponentialRampToValueAtTime(1e-4,N+q),ge.connect(ye).connect(_),Ee>0){const Me=e.createGain();Me.gain.value=Ee,ye.connect(Me).connect(l)}ge.start(N),ge.stop(N+q+.05)},b=(P,F,R,N,q,j,Ee=.2,K=.01,ge=.8)=>{const ye=e.createBufferSource();ye.buffer=f,ye.loop=!0;const Me=e.createBiquadFilter();Me.type=P,Me.Q.value=ge,Me.frequency.setValueAtTime(F,N),R!==F&&Me.frequency.exponentialRampToValueAtTime(R,N+q);const Se=e.createGain();if(Se.gain.setValueAtTime(1e-4,N),Se.gain.exponentialRampToValueAtTime(Math.max(2e-4,j*S),N+K),Se.gain.exponentialRampToValueAtTime(1e-4,N+q),ye.connect(Me).connect(Se).connect(_),Ee>0){const Be=e.createGain();Be.gain.value=Ee,Se.connect(Be).connect(l)}ye.start(N,Math.random()),ye.stop(N+q+.05)},L=(P,F,R)=>{const N=e.createOscillator();N.type="sawtooth",N.frequency.setValueAtTime(F*1.15,P),N.frequency.exponentialRampToValueAtTime(F*.8,P+.13);const q=e.createGain();q.gain.setValueAtTime(1e-4,P),q.gain.exponentialRampToValueAtTime(Math.max(2e-4,R*S),P+.02),q.gain.exponentialRampToValueAtTime(1e-4,P+.14);for(const[j,Ee]of[[820,1],[1450,.6]]){const K=e.createBiquadFilter();K.type="bandpass",K.frequency.value=j,K.Q.value=6;const ge=e.createGain();ge.gain.value=Ee,N.connect(K).connect(ge).connect(q)}q.connect(_),q.connect(l),N.start(P),N.stop(P+.18),b("bandpass",1500,900,P,.06,R*.25,.2,.006)};let H=0,W=0,D=0,X=0,O=0;return{update(P,F){H+=P;const R=e.currentTime;for(p.filter.frequency.setTargetAtTime(360+Math.sin(H*.13)*130+Math.sin(H*.41)*80,R,.4),p.gain.gain.setTargetAtTime(.13+Math.sin(H*.21)*.05,R,.4),m.gain.gain.setTargetAtTime(.018,R,.8),y.gain.gain.setTargetAtTime(F.air*F.air*.42,R,.12),y.filter.frequency.setTargetAtTime(500+F.air*1300,R,.12),v.gain.gain.setTargetAtTime(F.gas*.06*(.7+.3*Math.sin(H*5)),R,.2),h.frequency.setTargetAtTime(240+F.power*1100+F.danger*260,R,.9),g.gain.setTargetAtTime(.06+F.power*.025,R,1),E.gain.gain.setTargetAtTime(F.hum*.09,R,.3),R>=D&&(D=R+7.2,W=(W+1)%ia.length,x.forEach((N,q)=>N.forEach(j=>j.frequency.setTargetAtTime(bt(ia[W][q]),R,.5)))),X<R-1&&(X=R);X<R+.15;){_=r,S=1;const N=O%4===0,q=.05+F.danger*.12;if(C("sawtooth",bt(ia[W][0]+(O%8===6?3:0)),bt(ia[W][0]),X,.2,q*(N?1.2:.7),.25,.012),F.danger>.25&&(N&&C("sine",118,44,X,.32,.42*F.danger,.2),(O%8===4||O%8===7)&&b("bandpass",1700,700,X,.12,.16*F.danger,.4)),Math.random()<.05+F.power*.28){const j=DR[W],Ee=bt(j[Math.floor(Math.random()*j.length)]);C("triangle",Ee,Ee,X,1.6,.03+F.power*.02,.9)}O+=1,X+=.225}},crank(P){const F=e.currentTime;T.gain.gain.setTargetAtTime(P>0?.05+P*.05:0,F,.05),T.osc.frequency.setTargetAtTime(34+P*70+Math.sin(H*34)*5,F,.03)},play(P,F=1,R=0){if(F<=.02)return;const N=e.currentTime+.004;S=F;const q=e.createStereoPanner();if(q.pan.value=Math.max(-.85,Math.min(.85,R)),q.connect(r),_=q,P==="jump")b("bandpass",500,1500,N,.16,.16,.1);else if(P==="land")C("sine",110,42,N,.2,.4,.1),b("lowpass",700,160,N,.16,.34,.15);else if(P==="step")b("lowpass",620,220,N,.06,.13,.05,.004);else if(P==="cape")b("lowpass",300,1400,N,.12,.45,.15,.03),b("lowpass",1200,260,N+.1,.22,.4,.2);else if(P==="grapple")b("highpass",1500,5200,N,.1,.26,.3,.003),C("square",540,130,N,.09,.09,.2),C("sawtooth",190,520,N+.05,.5,.05,.1);else if(P==="catch")C("triangle",1750,1650,N,.3,.13,.7,.002),C("triangle",2620,2580,N,.22,.07,.6,.002);else if(P==="vault")b("bandpass",350,2400,N,.42,.42,.3,.05);else if(P==="gust")b("bandpass",260,900,N,.3,.34,.1,.05);else if(P==="throw")for(let j=0;j<4;j+=1)b("bandpass",2400,3600,N+j*.055,.05,.2-j*.035,.2,.01,3);else if(P==="empty")C("square",150,110,N,.09,.05,0);else if(P==="swing")b("bandpass",700,1900,N,.16,.24,.1,.03,1.4);else if(P==="thud")C("sine",170,58,N,.16,.45,.15),b("lowpass",1500,300,N,.1,.4,.15,.003);else if(P==="ko")C("sine",150,38,N,.34,.6,.3),b("lowpass",2300,260,N,.2,.55,.3,.003),C("triangle",880,420,N,.18,.08,.6);else if(P==="pop")b("highpass",900,3e3,N,.07,.7,.5,.002),C("sine",420,90,N,.09,.4,.2,.002),b("bandpass",3200,1300,N+.04,1.1,.2,.3,.03);else if(P==="laugh"){const j=210+Math.random()*120;for(let Ee=0;Ee<7;Ee+=1)L(N+Ee*.16+(Ee>3?.09:0),j*(1.18-Ee*.045),.42)}else if(P==="hurt")C("square",130,52,N,.24,.2,.2),b("lowpass",900,150,N,.26,.55,.2);else if(P==="spotted")C("sawtooth",bt(23),bt(23),N,.5,.11,.7,.01),C("sawtooth",bt(24),bt(24),N,.5,.11,.7,.01),C("sawtooth",bt(30),bt(30),N+.09,.45,.09,.7,.01);else if(P==="shot")b("lowpass",3800,300,N,.16,.62,.5,.002),C("sine",230,50,N,.12,.4,.2,.002);else if(P==="switch")C("square",210,70,N,.1,.24,.3,.002),b("lowpass",2600,400,N,.12,.6,.4,.002),C("sawtooth",100,100,N+.08,.7,.09,.4,.02),C("triangle",bt(24),bt(24),N+.12,.9,.1,.9),C("triangle",bt(31),bt(31),N+.24,1.1,.1,.9);else if(P==="warn")C("triangle",bt(19),bt(18),N,.5,.12,.6),C("triangle",bt(19),bt(18),N+.3,.5,.12,.6);else if(P==="ignite"){C("sine",60,34,N,1.6,.8,.3),b("lowpass",180,1600,N,1.5,.45,.4,.5),C("sawtooth",40,120,N,1.7,.16,.3,.4),[0,7,12,16,19,24].forEach((j,Ee)=>C("triangle",bt(j+12),bt(j+12),N+.35+Ee*.13,2.4,.1,1));for(let j=0;j<9;j+=1)C("square",95+Math.random()*40,60,N+.5+j*.17,.05,.06,.6)}else if(P==="signal")C("sine",52,48,N,2.6,.7,.5,.05),[0,3,7,12,15].forEach(j=>C("sawtooth",bt(j),bt(j),N+.1,3,.05,1,.5));else if(P==="win")[[0,7,12],[3,10,15],[5,12,17],[7,14,19,23]].forEach((j,Ee)=>j.forEach(K=>{C("sawtooth",bt(K+12),bt(K+12),N+Ee*.42,Ee===3?3.2:.7,.055,.9,.03),C("triangle",bt(K+24),bt(K+24),N+Ee*.42,Ee===3?3.2:.7,.06,.9,.02)}));else if(P==="lose"){[12,8,3,0].forEach((j,Ee)=>C("sawtooth",bt(j),bt(j-.4),N+Ee*.38,1.7,.09,.9,.04));for(let j=0;j<9;j+=1)L(N+1+j*.17,300-j*13,.3)}else P==="fall"?(b("bandpass",1600,260,N,.9,.5,.4,.05),C("sine",70,26,N+.75,.6,.8,.4)):P==="thunder"&&(b("lowpass",260,60,N,3.4,.6,.7,.12),C("sine",48,28,N,2.4,.3,.4,.2));_=r,S=1}}}const sv=.95,Mr=34;class Tu{constructor(){this.cells=new Map,this.found=[],this.seen=new Set}static key(e,t){return(e+500)*1e3+(t+500)}add(e){for(let t=Math.floor(e.x0/Mr);t<=Math.floor(e.x1/Mr);t+=1)for(let i=Math.floor(e.z0/Mr);i<=Math.floor(e.z1/Mr);i+=1){const r=Tu.key(t,i),s=this.cells.get(r);s?s.push(e):this.cells.set(r,[e])}return e}gather(e,t,i,r){this.found.length=0,this.seen.clear();for(let s=Math.floor(e/Mr);s<=Math.floor(t/Mr);s+=1)for(let o=Math.floor(i/Mr);o<=Math.floor(r/Mr);o+=1){const a=this.cells.get(Tu.key(s,o));if(a)for(const c of a)this.seen.has(c)||(this.seen.add(c),this.found.push(c))}return this.found}move(e,t){const i={landed:0,wall:null},r=e.position,s=e.velocity,o=this.gather(r.x-5,r.x+5,r.z-5,r.z+5),a=Math.max(1,Math.ceil(s.length()*t/.35)),c=t/a;let l=!1;for(let f=0;f<a;f+=1){r.x+=s.x*c,r.z+=s.z*c;for(const p of o){if(r.y>=p.y1-.02||r.y+e.height<=p.y0)continue;const m=Math.max(p.x0,Math.min(p.x1,r.x)),y=Math.max(p.z0,Math.min(p.z1,r.z)),v=r.x-m,h=r.z-y,g=Math.hypot(v,h);if(g>=e.radius)continue;const x=p.y1-r.y;if(x<=sv&&s.y<=3){r.y=p.y1,s.y<0&&(i.landed=Math.max(i.landed,e.grounded?0:-s.y),s.y=0),l=!0;continue}let M=0,E=0;if(g>1e-4)M=v/g,E=h/g,r.x=m+M*e.radius,r.z=y+E*e.radius;else{const _=r.x-p.x0,S=p.x1-r.x,C=r.z-p.z0,b=p.z1-r.z,L=Math.min(_,S,C,b);L===_?(M=-1,r.x=p.x0-e.radius):L===S?(M=1,r.x=p.x1+e.radius):L===C?(E=-1,r.z=p.z0-e.radius):(E=1,r.z=p.z1+e.radius)}const T=s.x*M+s.z*E;T<0&&(s.x-=T*M,s.z-=T*E),(!i.wall||x>i.wall.rise)&&(i.wall={nx:M,nz:E,rise:x})}const d=r.y;r.y+=s.y*c;const u=e.radius*.75;for(const p of o)r.x<p.x0-u||r.x>p.x1+u||r.z<p.z0-u||r.z>p.z1+u||(s.y<=0&&d>=p.y1-.05&&r.y<=p.y1+.001?(r.y=p.y1,e.grounded||(i.landed=Math.max(i.landed,-s.y)),s.y=0,l=!0):s.y>0&&d+e.height<=p.y0&&r.y+e.height>p.y0&&(r.y=p.y0-e.height,s.y=0))}if(!l&&e.grounded&&s.y<=0){const f=this.floor(r.x,r.z,r.y+.1,e.radius*.5);r.y-f<=sv&&(r.y=f,s.y=0,l=!0)}return e.grounded=l,i}floor(e,t,i,r=0){let s=0;for(const o of this.gather(e-r,e+r,t-r,t+r))e<o.x0-r||e>o.x1+r||t<o.z0-r||t>o.z1+r||o.y1<=i+.05&&o.y1>s&&(s=o.y1);return s}clear(e,t,i,r,s,o,a=0){let c=1;const l=r-e,f=s-t,d=o-i;for(const u of this.gather(Math.min(e,r)-a,Math.max(e,r)+a,Math.min(i,o)-a,Math.max(i,o)+a)){let p=0,m=c,y=!1;for(let v=0;v<3;v+=1){const h=v===0?e:v===1?t:i,g=v===0?l:v===1?f:d,x=(v===0?u.x0:v===1?u.y0:u.z0)-a,M=(v===0?u.x1:v===1?u.y1:u.z1)+a;if(Math.abs(g)<1e-6){if(h<x||h>M){y=!0;break}continue}const E=(x-h)/g,T=(M-h)/g;if(p=Math.max(p,Math.min(E,T)),m=Math.min(m,Math.max(E,T)),p>m){y=!0;break}}!y&&p<c&&(c=p)}return c}}function Gr(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function At(n,e,t){return Math.max(e,Math.min(t,n))}function hs(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function FR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Gt;c.morphTargetsRelative=a;let l=0;for(let f=0;f<n.length;++f){const d=n[f];let u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,f),l+=m}}if(t){let f=0;const d=[];for(let u=0;u<n.length;++u){const p=n[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+f);f+=n[u].attributes.position.count}c.setIndex(d)}for(const f in s){const d=ov(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,d)}for(const f in o){const d=o[f][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<d;++u){const p=[];for(let y=0;y<o[f].length;++y)p.push(o[f][y][u]);const m=ov(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}}return c}function ov(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const f=n[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new fn(o,t,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const d=c/t;for(let u=0,p=f.count;u<p;u++)for(let m=0;m<t;m++){const y=f.getComponent(u,m);a.setComponent(u+d,m,y)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}const av=new St,OR=new Zr,zR=new pi;function kR(n){const e=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone(),[t,i,r]=n.at??[0,0,0],[s,o,a]=n.turn??[0,0,0],[c,l,f]=n.scale??[1,1,1];av.compose(new U(t,i,r),OR.setFromEuler(zR.set(s,o,a)),new U(c,l,f)),e.applyMatrix4(av);const d=new $e(n.color),u=e.attributes.position.count,p=new Float32Array(u*3);for(let m=0;m<u;m+=1)p[m*3]=d.r,p[m*3+1]=d.g,p[m*3+2]=d.b;return e.setAttribute("color",new fn(p,3)),e}function Ar(n){const e=n.map(kR),t=FR(e,!1);for(const i of e)i.dispose();return t}class ih{constructor(){this.positions=[],this.normals=[],this.uvs=[],this.colors=[]}get empty(){return this.positions.length===0}quad(e,t,i,r,s,o,a){const c=[[i,r],[s,r],[s,o],[i,o]];for(const l of[0,1,2,0,2,3])this.positions.push(...e[l]),this.normals.push(...t),this.uvs.push(...c[l]),this.colors.push(a.r,a.g,a.b)}walls(e,t,i,r,s,o,a,c,l,f){const d=(t-e)/a,u=(o-s)/a,p=i/a+l,m=r/a+l;this.quad([[e,i,o],[t,i,o],[t,r,o],[e,r,o]],[0,0,1],c,p,c+d,m,f),this.quad([[t,i,s],[e,i,s],[e,r,s],[t,r,s]],[0,0,-1],c+.3,p,c+.3+d,m,f),this.quad([[t,i,o],[t,i,s],[t,r,s],[t,r,o]],[1,0,0],c+.55,p,c+.55+u,m,f),this.quad([[e,i,s],[e,i,o],[e,r,o],[e,r,s]],[-1,0,0],c+.8,p,c+.8+u,m,f)}lid(e,t,i,r,s,o,a){this.quad([[e,i,s],[t,i,s],[t,i,r],[e,i,r]],[0,1,0],e/o,-s/o,t/o,-r/o,a)}block(e,t,i,r,s,o,a,c,l=!1){this.walls(e,t,i,r,s,o,a,0,0,c),this.lid(e,t,r,s,o,a,c),l&&this.quad([[e,i,s],[t,i,s],[t,i,o],[e,i,o]],[0,-1,0],0,0,(t-e)/a,(o-s)/a,c)}geometry(){const e=new Gt;return e.setAttribute("position",new vt(this.positions,3)),e.setAttribute("normal",new vt(this.normals,3)),e.setAttribute("uv",new vt(this.uvs,2)),e.setAttribute("color",new vt(this.colors,3)),e}}function BR(){return{gas:{value:0},gasColor:{value:new $e(.075,.2,.05)},time:{value:0}}}function ra(n,e,t=null){return n.onBeforeCompile=i=>{i.uniforms.uGas=e.gas,i.uniforms.uGasColor=e.gasColor,i.uniforms.uTime=e.time,t&&(i.uniforms.uOrigin=t.origin,i.uniforms.uWave=t.wave),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},n.customProgramCacheKey=()=>t?"gotham-grid":"gotham-plain",n}function Vy(n,e,t){const i={uColor:{value:new $e(n)},uStrength:{value:e},uReach:{value:t}};return{material:new cn({uniforms:i,transparent:!0,depthWrite:!1,side:Un,blending:fi,vertexShader:`varying float vAlong; varying vec3 vNormalAt; varying vec3 vEye;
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
      }`}),color:i.uColor,strength:i.uStrength}}function Ri(n,e,t,i,r,s=!0){const o=n.canvas2d(e,t),a=o.getContext("2d");a&&i(a);const c=new Uw(o);return r&&(c.colorSpace=Qn),s&&(c.wrapS=Za,c.wrapT=Za),c.anisotropy=n.quality==="low"?2:8,c}function ol(n,e,t,i,r,s,o=3){for(let a=0;a<i;a+=1){const c=s()<.5;n.fillStyle=c?`rgba(255,255,255,${(s()*r).toFixed(3)})`:`rgba(0,0,0,${(s()*r).toFixed(3)})`,n.fillRect(s()*e,s()*t,1+s()*o,1+s()*o)}}const mc=["deco","brick","glass","stone"],HR=32,GR={deco:{columns:12,floors:8,wide:.46,tall:.72,wall:"#5a5652",trim:"#7d766c",pane:"#10151d",lit:.5,lights:["#ffcf87","#ffb968","#ffe2ae"]},brick:{columns:10,floors:9,wide:.42,tall:.55,wall:"#5b3d34",trim:"#8a7a6a",pane:"#0f1319",lit:.45,lights:["#ffc074","#ffd9a0","#ffa659"]},glass:{columns:16,floors:9,wide:.86,tall:.66,wall:"#2c333d",trim:"#3d4753",pane:"#0c1420",lit:.4,lights:["#d6e8ff","#ffe6bd","#b9dcff"]},stone:{columns:9,floors:7,wide:.5,tall:.62,wall:"#67645e",trim:"#8b867c",pane:"#0e131a",lit:.5,lights:["#ffd395","#ffc67e","#fff0cf"]}};function VR(n,e){const t=GR[e],i=n.quality==="low"?512:1024,r=i/t.columns,s=i/t.floors,o=f=>{for(let d=0;d<t.floors;d+=1)for(let u=0;u<t.columns;u+=1){const p=r*t.wide,m=s*t.tall;f(u*r+(r-p)/2,d*s+(s-m)*.45,p,m,u,d)}},a=Ri(n,i,i,f=>{const d=Gr(11+e.length*7);if(f.fillStyle=t.wall,f.fillRect(0,0,i,i),e==="brick"){const u=i/128;for(let p=0;p<128;p+=1)for(let m=0;m<40;m+=1){const y=d();f.fillStyle=y<.5?`rgba(0,0,0,${(y*.35).toFixed(2)})`:`rgba(210,140,110,${((y-.5)*.28).toFixed(2)})`,f.fillRect((m+p%2*.5)*(i/40),p*u,i/40-1,u-1)}}ol(f,i,i,5e3,.09,d);for(let u=0;u<130;u+=1){const p=d()*i,m=d()*i,y=f.createLinearGradient(0,m,0,m+s);y.addColorStop(0,"rgba(0,0,0,0.24)"),y.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=y,f.fillRect(p,m,2+d()*7,s)}if(e==="deco")for(let u=0;u<t.columns;u+=1)f.fillStyle=t.trim,f.fillRect(u*r-r*.1,0,r*.2,i);for(let u=0;u<t.floors;u+=1)f.fillStyle=t.trim,f.fillRect(0,u*s+s*.93,i,s*(e==="stone"?.09:.045));o((u,p,m,y)=>{f.fillStyle=t.trim,f.fillRect(u-3,p-3,m+6,y+6),e==="stone"&&(f.beginPath(),f.arc(u+m/2,p,m/2+3,Math.PI,0),f.fill());const v=f.createLinearGradient(u,p,u+m,p+y);v.addColorStop(0,"#2a3546"),v.addColorStop(.45,t.pane),v.addColorStop(1,"#080b10"),f.fillStyle=v,f.fillRect(u,p,m,y),e==="stone"&&(f.beginPath(),f.arc(u+m/2,p+1,m/2,Math.PI,0),f.fill()),f.fillStyle=t.trim,f.fillRect(u+m/2-1,p,2,y),e!=="glass"&&f.fillRect(u,p+y*.48,m,2)})},!0),c=Ri(n,i,i,f=>{const d=Gr(29+e.length*13);f.fillStyle="#000000",f.fillRect(0,0,i,i),o((u,p,m,y)=>{if(d()>t.lit)return;const v=t.lights[Math.floor(d()*t.lights.length)];f.globalAlpha=.45+d()*.55,f.fillStyle=v,f.fillRect(u+1,p+1,m-2,y-2),f.globalAlpha=.65,f.fillStyle="#000000";const h=d();h<.35?f.fillRect(u,p,m,y*(.15+d()*.4)):h<.5&&(f.beginPath(),f.arc(u+m*.35,p+y*.6,m*.13,0,Math.PI*2),f.fill(),f.fillRect(u+m*.2,p+y*.7,m*.3,y*.3)),f.fillRect(u+m/2-1,p,2,y)}),f.globalAlpha=1},!0),l=Ri(n,i/2,i/2,f=>{f.scale(.5,.5);const d=Gr(47);if(f.fillStyle="#909090",f.fillRect(0,0,i,i),ol(f,i,i,4e3,.15,d),e==="brick"){f.fillStyle="rgba(0,0,0,0.35)";for(let u=0;u<128;u+=1)f.fillRect(0,u*(i/128),i,2)}if(e==="deco"){f.fillStyle="#e8e8e8";for(let u=0;u<t.columns;u+=1)f.fillRect(u*r-r*.1,0,r*.2,i)}f.fillStyle="#f0f0f0";for(let u=0;u<t.floors;u+=1)f.fillRect(0,u*s+s*.93,i,s*.06);o((u,p,m,y)=>{f.fillStyle="#d0d0d0",f.fillRect(u-4,p-4,m+8,y+8),f.fillStyle="#1c1c1c",f.fillRect(u,p,m,y)})},!1);return{map:a,glow:c,bump:l}}function lv(n,e){return Ri(n,512,512,t=>{const i=Gr(83);t.fillStyle=e?"#808080":"#4b4d52",t.fillRect(0,0,512,512),ol(t,512,512,14e3,e?.4:.16,i,2);for(let r=0;r<14;r+=1)t.fillStyle=e?"rgba(190,190,190,0.35)":"rgba(18,20,25,0.35)",t.fillRect(i()*512,i()*512,30+i()*120,30+i()*90);t.fillStyle=e?"#d8d8d8":"#2f3136";for(let r=0;r<4;r+=1)t.fillRect(r*128,0,5,512),t.fillRect(0,r*128+r%2*40,512,3)},!e)}function cv(n,e){return Ri(n,512,512,t=>{const i=Gr(61);if(t.fillStyle=e?"#000000":"#15171b",t.fillRect(0,0,512,512),!e){ol(t,512,512,9e3,.12,i,2),t.fillStyle="#33353a",t.fillRect(70,70,372,372),t.fillStyle="#b8a35a";for(let r=0;r<16;r+=1)t.fillRect(r*32,0,16,3),t.fillRect(0,r*32,3,16);return}for(const[r,s]of[[80,80],[432,80],[80,432],[432,432],[256,74],[256,438],[74,256],[438,256]]){const o=t.createRadialGradient(r,s,0,r,s,74);o.addColorStop(0,"rgba(255,205,130,1)"),o.addColorStop(.15,"rgba(255,170,85,0.55)"),o.addColorStop(1,"rgba(255,150,60,0)"),t.fillStyle=o,t.fillRect(r-74,s-74,148,148)}},!0)}function Lo(n,e){return Ri(n,256,256,t=>{const i=Gr(e==="cloth"?5:9);if(t.fillStyle=e==="cloth"?"#d6d6d6":"#c8c8c8",t.fillRect(0,0,256,256),e==="cloth")for(let r=0;r<64;r+=1)t.fillStyle=`rgba(0,0,0,${(.1+i()*.14).toFixed(2)})`,t.fillRect(0,r*4,256,2),t.fillRect(r*4,0,2,256);else{ol(t,256,256,2600,.24,i,2);for(let r=0;r<70;r+=1){t.strokeStyle=i()<.5?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.3)",t.beginPath();const s=i()*256,o=i()*256;t.moveTo(s,o),t.lineTo(s+(i()-.5)*70,o+(i()-.5)*20),t.stroke()}for(let r=0;r<24;r+=1)t.fillStyle="rgba(96,48,20,0.25)",t.beginPath(),t.arc(i()*256,i()*256,3+i()*14,0,Math.PI*2),t.fill()}},!0)}function WR(n){return Ri(n,512,256,e=>{e.fillStyle="#e8e8e8",e.fillRect(0,0,512,256);for(const t of[128,384]){e.fillStyle="#101010";for(const i of[-1,1])e.beginPath(),e.moveTo(t+i*14,104),e.lineTo(t+i*46,84),e.lineTo(t+i*40,116),e.closePath(),e.fill();e.beginPath(),e.moveTo(t-62,126),e.quadraticCurveTo(t,206,t+62,126),e.quadraticCurveTo(t,164,t-62,126),e.fill(),e.fillStyle="#f4f0d8";for(let i=-3;i<=3;i+=1)e.fillRect(t+i*13-4,152-Math.abs(i)*5,8,9)}},!0,!1)}function Am(n){n.beginPath(),n.moveTo(0,-.2),n.lineTo(.05,-.34),n.lineTo(.1,-.2),n.quadraticCurveTo(.24,-.16,.3,-.36),n.quadraticCurveTo(.76,-.38,1,.02),n.quadraticCurveTo(.74,-.02,.62,.16),n.quadraticCurveTo(.42,.06,.28,.24),n.quadraticCurveTo(.12,.2,0,.42),n.quadraticCurveTo(-.12,.2,-.28,.24),n.quadraticCurveTo(-.42,.06,-.62,.16),n.quadraticCurveTo(-.74,-.02,-1,.02),n.quadraticCurveTo(-.76,-.38,-.3,-.36),n.quadraticCurveTo(-.24,-.16,-.1,-.2),n.lineTo(-.05,-.34),n.closePath()}function XR(n){return Ri(n,512,512,e=>{const t=e.createRadialGradient(256,256,40,256,256,250);t.addColorStop(0,"rgba(255,248,214,1)"),t.addColorStop(.72,"rgba(255,238,180,0.92)"),t.addColorStop(.86,"rgba(255,224,150,0.35)"),t.addColorStop(1,"rgba(255,220,140,0)"),e.fillStyle=t,e.fillRect(0,0,512,512),e.translate(256,250),e.scale(176,176),e.globalCompositeOperation="destination-out",e.fillStyle="#000000",Am(e),e.fill()},!0,!1)}function qR(n){return Ri(n,128,64,e=>{e.translate(64,30),e.scale(58,58),e.fillStyle="#08090c",Am(e),e.fill()},!0,!1)}function YR(n,e,t){for(let i=0;i<=10;i+=1)n.addColorStop(i/10,`rgba(255,255,255,${(e*Math.pow(1-i/10,t)).toFixed(4)})`)}function gl(n){return Ri(n,128,128,e=>{const t=e.createRadialGradient(64,64,0,64,64,64);YR(t,1,3.6),e.fillStyle=t,e.fillRect(0,0,128,128)},!0,!1)}function $R(n,e,t){return Ri(n,512,128,i=>{i.fillStyle="#07080b",i.fillRect(0,0,512,128),i.strokeStyle=t,i.lineWidth=6,i.strokeRect(10,10,492,108),i.fillStyle=t,i.font="700 64px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,256,68,460)},!0,!1)}const jt=34,ep=12,Ys=["The Narrows","Old Gotham","Diamond District"],gc=2*jt+24,KR=[[[-2,1],[0,2]],[[2,3],[0,4],[-2,5]],[[-2,6],[2,7],[-1,8]]];function tr(n){return-(n*jt+Math.floor(Math.max(0,n)/3)*ep)}const rh=n=>n<3?0:n<6?1:n<9?2:3;function ZR(n,e){const t=Gr(1939),i=(te,_e)=>te+t()*(_e-te),r=new Tu,s=[],o=[],a=BR(),c=[0,1,2,3].map(()=>({origin:{value:new xe},wave:{value:-40}})),l=[!1,!1,!1,!1],f=lv(n,!1),d=lv(n,!0),u=Lo(n,"metal"),p=ra(new Wt({map:f,bumpMap:d,bumpScale:2.2,vertexColors:!0,roughness:.82,metalness:.05}),a),m=ra(new Wt({map:u,bumpMap:u,bumpScale:1.2,vertexColors:!0,roughness:.55,metalness:.45}),a),y=mc.map(te=>({style:te,art:VR(n,te)})),v={deco:.72,brick:.9,glass:.32,stone:.8},h=c.map(te=>y.map(({style:_e,art:pe})=>({faces:new ih,material:ra(new Wt({map:pe.map,emissiveMap:pe.glow,bumpMap:pe.bump,bumpScale:3,emissive:16777215,emissiveIntensity:1.25,vertexColors:!0,roughness:v[_e],metalness:_e==="glass"?.35:.05}),a,te)}))),g=c.map(()=>new ih),x=c.map(()=>[]),M=c.map(()=>[]),E=new Gi(1,1,1),T=new Hi(1,1,1,12),_=new dl(1,1,8),S=new $n(1,10,7),C=(te,_e,pe,J,re,ae,ie,fe,Ue=!1)=>{x[te].push({geometry:E,color:_e,at:[pe,J+ie/2,re],scale:[ae,ie,fe]}),Ue&&r.add({x0:pe-ae/2,x1:pe+ae/2,y0:J,y1:J+ie,z0:re-fe/2,z1:re+fe/2})},b=te=>{const _e=i(.62,1.05),pe=new $e(_e,_e,_e);return te==="stone"&&pe.multiply(new $e(1,.96,.88)),te==="deco"&&pe.multiply(new $e(.94,.98,1.06)),pe},L=te=>{const _e=(pe,J,re)=>{const ae=Math.max(1,Math.round((J-pe)/5));for(let ie=0;ie<ae;ie+=1)re(pe+(ie+.5)/ae*(J-pe))};_e(te.x0,te.x1,pe=>{o.push({x:pe,y:te.y1,z:te.z0,nx:0,nz:-1},{x:pe,y:te.y1,z:te.z1,nx:0,nz:1})}),_e(te.z0,te.z1,pe=>{o.push({x:te.x0,y:te.y1,z:pe,nx:-1,nz:0},{x:te.x1,y:te.y1,z:pe,nx:1,nz:0})})},H=new $e(.55,.56,.6),W=new $e(.95,.93,.9),D=(te,_e,pe,J,re,ae,ie,fe,Ue)=>{const De=h[te][mc.indexOf(_e)],Ve=b(_e),Te={x0:pe-re/2,x1:pe+re/2,y0:ie,y1:fe,z0:J-ae/2,z1:J+ae/2};if(De.faces.walls(Te.x0,Te.x1,ie,fe,Te.z0,Te.z1,HR,Math.floor(t()*12)/12,Math.floor(t()*8)/8,Ve),g[te].lid(Te.x0,Te.x1,fe,Te.z0,Te.z1,9,H),!Ue)return Te;r.add(Te);const Ze=.35;g[te].block(Te.x0-Ze,Te.x1+Ze,fe-1.1,fe-.35,Te.z0-Ze,Te.z1+Ze,9,W,!0);const k=.45,at=.75,Qe=[[Te.x0,Te.x1,Te.z0,Te.z0+k],[Te.x0,Te.x1,Te.z1-k,Te.z1],[Te.x0,Te.x0+k,Te.z0+k,Te.z1-k],[Te.x1-k,Te.x1,Te.z0+k,Te.z1-k]];for(const[ht,Ae,gt,He]of Qe)g[te].block(ht,Ae,fe,fe+at,gt,He,9,W),r.add({x0:ht,x1:Ae,y0:fe,y1:fe+at,z0:gt,z1:He});return L({...Te,y1:fe+at}),Te},X=(te,_e,pe,J,re)=>{const ae=Math.cos(re),ie=Math.sin(re),fe=(Ue,De)=>[_e+ie*Ue,pe+De,J+ae*Ue];x[te].push({geometry:E,color:7170660,at:fe(0,.45),turn:[0,re,0],scale:[.7,.9,1.1]},{geometry:S,color:6578523,at:fe(.75,.95),turn:[0,re,0],scale:[.36,.34,.5]},{geometry:_,color:5920594,at:fe(.62,1.38),turn:[-.5,re,0],scale:[.14,.5,.14]},{geometry:_,color:6249558,at:fe(-.35,1.1),turn:[-.9,re,0],scale:[.62,1.2,.16]})},O=te=>{const{x:_e,z:pe,hw:J,hd:re,y:ae,district:ie}=te,fe=[[-1,-1],[1,1],[1,-1],[-1,1]],Ue=Math.min(J,re)-5;for(const[De,Ve]of fe){const Te=_e+De*Ue*.75,Ze=pe+Ve*Ue*.75,k=t();if(k<.3)C(ie,8225932,Te,ae,Ze,2.4,1.3,1.8,!0),x[ie].push({geometry:T,color:3817286,at:[Te,ae+1.36,Ze],scale:[.7,.14,.7]});else if(k<.48){for(const[at,Qe]of fe)C(ie,4999751,Te+at,ae,Ze+Qe,.16,2,.16);x[ie].push({geometry:T,color:7031347,at:[Te,ae+3.5,Ze],scale:[1.55,3,1.55]},{geometry:_,color:3880500,at:[Te,ae+5.6,Ze],scale:[1.8,1.2,1.8]}),r.add({x0:Te-1.45,x1:Te+1.45,y0:ae,y1:ae+5,z0:Ze-1.45,z1:Ze+1.45})}else if(k<.62)C(ie,5659232,Te,ae,Ze,2.8,2.5,2.4,!0),C(ie,2303531,Te,ae,Ze+1.22,1,2,.06);else if(k<.8)for(let at=0;at<3;at+=1)x[ie].push({geometry:T,color:9146519,at:[Te+at*.7-.7,ae+.5+at*.12,Ze],scale:[.16,1+at*.24,.16]})}},P=new Map([["0,0",{use:"start",y:22}],["1,2",{use:"generator",y:35}],["-1,5",{use:"generator",y:48}],["1,8",{use:"generator",y:60}],["0,10",{use:"signal",y:74}]]),F=new Set(["2,1","-2,4","0,7","2,6","-1,1"]),R=te=>{const _e=t();return te===0?_e<.7?"brick":"stone":te===1?_e<.5?"stone":_e<.85?"deco":"brick":te===2&&_e<.5?"glass":"deco"};for(let te=0;te<=10;te+=1)for(let _e=-2;_e<=2;_e+=1){const pe=`${_e},${te}`,J=P.get(pe),re=rh(te);if(te===10&&!J)continue;const ae=_e*jt,ie=tr(te),fe=J?22:i(17,23),Ue=J?22:i(17,23),De=R(re);if(F.has(pe)){D(re,De,ae,ie,fe,Ue,0,i(9,13),!0);continue}const Ve=J?J.y:24+te*4.4+i(-4.5,4.5)+Math.abs(_e)*i(0,3);Ve>40&&D(re,De,ae,ie,Math.min(27,fe+5),Math.min(27,Ue+5),0,Ve*i(.4,.55),!0);const Te=D(re,De,ae,ie,fe,Ue,0,Ve,!0),Ze={x:ae,z:ie,hw:fe/2-.45,hd:Ue/2-.45,y:Ve,district:re,use:J?J.use:"plain",busy:!1};s.push(Ze);for(const[k,at]of[[-1,1],[1,1],[1,-1],[-1,-1]])(De==="deco"||De==="stone")&&X(re,ae+k*(fe/2-.5),Ve+.75,ie+at*(Ue/2-.5),Math.atan2(k,at));if(M[re].push(Te.x0+.3,Ve+1.4,Te.z0+.3,Te.x1-.3,Ve+1.4,Te.z1-.3),!J)if(t()<.42){Ze.busy=!0;const k=i(5,9);D(re,De,ae,ie,fe-10,Ue-10,Ve,Ve+k,!0),t()<.6&&(C(re,6053991,ae,Ve+k,ie,2.2,2.2,2.2,!0),x[re].push({geometry:T,color:8357261,at:[ae,Ve+k+7,ie],scale:[.12,10,.12]},{geometry:_,color:8357261,at:[ae,Ve+k+3.4,ie],scale:[.8,3,.8]}),M[re].push(ae,Ve+k+12,ie))}else Ze.busy=!0,O(Ze)}const N=[["MONARCH","#ff5a4d",-1,2],["ACE CHEMICAL","#7dff6a",1,1],["GOTHAM GAZETTE","#ffd27a",1,4],["ICEBERG LOUNGE","#6fd6ff",0,5],["WAYNE","#a9c8ff",-1,7],["AMBASSADOR","#ff9ae0",0,8]];for(const[te,_e,pe,J]of N){const re=s.find(Ve=>Ve.x===pe*jt&&Ve.z===tr(J));if(!re||re.use!=="plain")continue;const ae=$R(n,te,_e),ie=ra(new Wt({map:ae,emissive:16777215,emissiveMap:ae,emissiveIntensity:2.1,roughness:.5,side:Un}),a,c[re.district]),fe=new ot(new hr(13,3.25),ie),Ue=re.z+re.hd-.9,De=re.y+5.4;fe.position.set(re.x,De,Ue),e.add(fe);for(const Ve of[-5,0,5])C(re.district,4146251,re.x+Ve,re.y,Ue-.2,.18,7,.18);r.add({x0:re.x-6.5,x1:re.x+6.5,y0:De-1.7,y1:De+1.7,z0:Ue-.25,z1:Ue+.15})}for(let te=-6;te<=18;te+=1)for(let _e=-9;_e<=9;_e+=1){if(Math.abs(_e)<=2&&te>=0&&te<=10||t()<.08)continue;const pe=rh(Math.max(0,te)),J=Math.max(Math.abs(_e)-2,-te,te-10,0),re=20+Math.max(0,Math.min(te,12))*4+t()*(16+J*7),ae=mc[Math.floor(t()*mc.length)],ie=i(18,26),fe=_e*jt,Ue=te<0?-te*jt:tr(te);D(pe,ae,fe,Ue,ie,ie,0,re,!1),t()<.5&&D(pe,ae,fe,Ue,ie*.62,ie*.62,re,re+i(5,16),!1),t()<.4&&M[pe].push(fe,re+17,Ue)}const q=cv(n,!1),j=cv(n,!0),Ee=new $e(1,1,1);c.forEach((te,_e)=>{const pe=new ih;for(let re=-6;re<=18;re+=1){if(rh(Math.max(0,re))!==_e)continue;const ae=re<0?-re*jt:tr(re),ie=jt/2;pe.quad([[-10*jt-ie,0,ae+ie],[10*jt+ie,0,ae+ie],[10*jt+ie,0,ae-ie],[-10*jt-ie,0,ae-ie]],[0,1,0],0,0,21,1,Ee),re>0&&re%3===0&&pe.quad([[-10*jt-ie,0,ae+ie+ep],[10*jt+ie,0,ae+ie+ep],[10*jt+ie,0,ae+ie],[-10*jt-ie,0,ae+ie]],[0,1,0],0,0,21,.1,Ee)}const J=new ot(pe.geometry(),ra(new Wt({map:q,emissive:16777215,emissiveMap:j,emissiveIntensity:1.2,bumpMap:q,bumpScale:1,vertexColors:!0,roughness:.4,metalness:.1}),a,te));J.receiveShadow=!0,e.add(J)});const K=(te,_e)=>{const pe=new ot(te,_e);pe.castShadow=!0,pe.receiveShadow=!0,e.add(pe)};h.forEach(te=>te.forEach(({faces:_e,material:pe})=>{_e.empty||K(_e.geometry(),pe)})),g.forEach(te=>K(te.geometry(),p)),x.forEach(te=>{te.length>0&&K(Ar(te),m)});const ge=gl(n),ye=M.map((te,_e)=>{const pe=new Gt;pe.setAttribute("position",new vt(te,3));const J=new py({map:ge,color:_e===2?12572927:16760432,size:5,transparent:!0,opacity:0,depthWrite:!1,blending:fi,fog:!0});return e.add(new my(pe,J)),J}),Me=s.find(te=>te.use==="start")??s[0],Se=s.filter(te=>te.use==="generator").sort((te,_e)=>_e.z-te.z),Be=s.find(te=>te.use==="signal")??s[s.length-1],nt=[];return KR.forEach((te,_e)=>{for(const[pe,J]of te){const re=s.find(ae=>ae.x===pe*jt&&ae.z===tr(J));re&&nt.push({roof:re,district:_e})}}),Se.forEach((te,_e)=>c[_e].origin.value.set(te.x,te.z)),c[3].origin.value.set(Be.x,Be.z),{solids:r,roofs:s,ledges:o,uniforms:a,grids:c,start:Me,generators:Se,signal:Be,breakers:nt,update(te,_e){a.time.value=_e,c.forEach((pe,J)=>{l[J]&&(pe.wave.value=Math.min(900,pe.wave.value+te*(34+Math.max(0,pe.wave.value)*.5)));const re=Math.max(0,Math.min(1,pe.wave.value/70));ye[J].opacity=re*.9})},power(te){l[te]||(l[te]=!0,c[te].wave.value=0)},reset(){l.fill(!1);for(const te of c)te.wave.value=-40;for(const te of ye)te.opacity=0}}}const uv=[9318340,4173370,14038575,14721828];class JR{constructor(e,t,i,r){this.particles=r,this.list=[],this.matrix=new St,this.turn=new Zr,this.euler=new pi,this.scale=new U;const s=Gr(77),o=(u,p,m,y,v)=>{const h=new U(u,p,m);this.list.push({home:h,at:h.clone(),size:.72+s()*.24,phase:s()*6.28,sway:.25+s()*.3,drift:v,popped:!1,anchor:y})},a=(u,p,m,y,v,h,g)=>{const x=i.roofs.find(C=>C.x===u*jt&&C.z===tr(p)),M=i.roofs.find(C=>C.x===m*jt&&C.z===tr(y));if(!x||!M)return;const E=Math.sign(M.x-x.x),T=Math.sign(M.z-x.z),_=new U(x.x+E*x.hw,x.y+1,x.z+T*x.hd),S=new U(M.x-E*M.hw,M.y+1,M.z-T*M.hd);for(let C=0;C<v;C+=1){const b=(C+.5)/v,L=Math.sin(b*Math.PI)*2.2,H=_.clone().lerp(S,b);o(H.x+(s()-.5)*2.4,H.y-L+h+s()*1.6,H.z+(s()-.5)*2.4,b<.5?_:S,g)}};a(0,0,0,1,3,2.4,0),a(1,0,1,1,4,1.5,0),a(-1,0,-2,0,3,1.5,0),a(0,1,1,1,4,1.6,0),a(0,1,0,2,4,2,0),a(1,1,1,2,4,2.2,0),a(0,2,0,3,5,1.5,.6),a(1,2,1,3,5,1,.6),a(0,3,0,4,4,2,.8),a(-1,3,-1,4,4,2,.8),a(0,4,0,5,4,2,.8),a(-1,4,-1,5,5,2,.8),a(-1,5,-1,6,6,1,1.2),a(0,5,0,6,6,2,1.2),a(1,6,1,7,5,2,1.4),a(-1,6,-1,7,5,2,1.4),a(1,7,1,8,6,2,1.4),a(0,8,1,8,5,2,1.4),a(1,8,1,9,6,2,1.7),a(0,8,0,9,6,2,1.7),a(0,9,0,10,7,4,1.9),i.generators.forEach((u,p)=>{for(let m=0;m<2+p;m+=1){const y=m/(2+p)*Math.PI*2+.8,v=u.x+Math.cos(y)*6.3,h=u.z+Math.sin(y)*6.3;o(v,u.y+2.7,h,new U(v,u.y,h),0)}});const c=new $n(1,20,16),l=c.attributes.position;for(let u=0;u<l.count;u+=1){const p=l.getY(u),m=p<0?1+p*.28:1;l.setXYZ(u,l.getX(u)*m,p*(p<0?1.28:1.08),l.getZ(u)*m)}c.computeVertexNormals();const f=WR(e);this.mesh=new Iw(c,new Wt({map:f,emissive:16777215,emissiveMap:f,emissiveIntensity:.07,roughness:.22,metalness:.05,envMapIntensity:5}),this.list.length),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.list.forEach((u,p)=>this.mesh.setColorAt(p,new $e(uv[p%uv.length]).multiplyScalar(1+u.size*.4))),t.add(this.mesh);const d=new Gt;this.stringAt=new fn(new Float32Array(this.list.length*6),3),d.setAttribute("position",this.stringAt),this.strings=new dy(d,new hy({color:9278371,transparent:!0,opacity:.6})),this.strings.frustumCulled=!1,t.add(this.strings)}reset(){for(const e of this.list)e.popped=!1,e.at.copy(e.home)}pop(e){if(e.popped)return;e.popped=!0;const{x:t,y:i,z:r}=e.at;this.particles.burst(t,i,r,46,4.5,1.6,1.3,.24,.62,.14,.5),this.particles.burst(t,i,r,16,9,.35,.16,1.8,1.6,1.2)}touching(e,t,i,r){for(const s of this.list){if(s.popped)continue;const o=s.at.x-e,a=s.at.z-i,c=s.at.y-t,l=s.size+r;if(o*o+c*c+a*a<l*l)return s}return null}update(e){this.list.forEach((t,i)=>{if(!t.popped){const r=e*.7+t.phase;t.at.set(t.home.x+Math.sin(r*.8)*(t.sway+t.drift),t.home.y+Math.sin(r)*(t.sway+t.drift*.9),t.home.z+Math.cos(r*.6)*(t.sway+t.drift))}this.turn.setFromEuler(this.euler.set(Math.sin(e+t.phase)*.12,t.phase+e*.25,Math.cos(e*.9+t.phase)*.12)),this.scale.setScalar(t.popped?1e-4:t.size),this.mesh.setMatrixAt(i,this.matrix.compose(t.at,this.turn,this.scale)),t.popped?(this.stringAt.setXYZ(i*2,0,-5,0),this.stringAt.setXYZ(i*2+1,0,-5,0)):(this.stringAt.setXYZ(i*2,t.at.x,t.at.y-t.size*1.28,t.at.z),this.stringAt.setXYZ(i*2+1,t.anchor.x,t.anchor.y,t.anchor.z))}),this.mesh.instanceMatrix.needsUpdate=!0,this.stringAt.needsUpdate=!0}}const fv=44;class QR{constructor(e,t,i,r){this.solids=i,this.particles=r,this.flights=[],this.to=new U;const s=[[0,.1],[.04,.17],[.08,.09],[.4,.13],[.24,.02],[.13,-.07],[0,-.02],[-.13,-.07],[-.24,.02],[-.4,.13],[-.08,.09],[-.04,.17]],o=new wy(s.map(([l,f])=>new xe(l,f))),a=new ym(o,{depth:.03,bevelEnabled:!1}).rotateX(-Math.PI/2),c=new Wt({color:9411504,map:Lo(e,"metal"),emissive:4026286,emissiveIntensity:.8,roughness:.25,metalness:.9,side:Un});for(let l=0;l<6;l+=1){const f=new ot(a,c);f.visible=!1,f.castShadow=!0,t.add(f),this.flights.push({mesh:f,velocity:new U,life:0,seek:null})}}clear(){for(const e of this.flights)e.life=0,e.mesh.visible=!1}throw(e,t,i){const r=this.flights.find(s=>s.life<=0)??this.flights[0];r.mesh.position.copy(e),r.velocity.copy(t).sub(e).normalize().multiplyScalar(fv),r.life=1.3,r.seek=i,r.mesh.visible=!0}update(e,t){for(const i of this.flights){if(i.life<=0)continue;i.life-=e;const r=i.mesh.position;i.seek&&(this.to.copy(i.seek).sub(r),this.to.dot(i.velocity)>0?i.velocity.lerp(this.to.normalize().multiplyScalar(fv),Math.min(1,e*12)):i.seek=null);const s=4;for(let o=0;o<s&&i.life>0;o+=1){const a=r.x,c=r.y,l=r.z;r.addScaledVector(i.velocity,e/s),t(r)?i.life=0:this.solids.clear(a,c,l,r.x,r.y,r.z)<1&&(i.life=0,this.particles.burst(a,c,l,7,4,.25,.14,1.6,1.4,1))}i.mesh.rotation.set(.15,i.mesh.rotation.y+e*34,0),this.particles.emit({x:r.x,y:r.y,z:r.z,vx:0,vy:0,vz:0,life:.22,size:.22,r:.35,g:.6,b:1.1}),i.mesh.visible=i.life>0}}}const hv=.98;function bm(){return{lean:0,bank:0,drop:0,head:0,armL:.05,armR:.05,spreadL:.14,spreadR:.14,elbowL:.2,elbowR:.2,legL:0,legR:0,kneeL:.04,kneeR:.04}}function Wy(n,e,t){const i=Math.sin(e)*.95*t;n.legL=i,n.legR=-i,n.kneeL=.1+Math.max(0,Math.sin(e+2.2))*1.5*t,n.kneeR=.1+Math.max(0,Math.sin(e+2.2+Math.PI))*1.5*t,n.armL=-i*.85,n.armR=i*.85,n.elbowL=.25+t*1.05,n.elbowR=.25+t*1.05,n.lean=.24*t,n.drop=Math.abs(Math.cos(e))*.06*t}class Xy{constructor(e,t){this.group=new Ti,this.body=new Ti,this.handR=new Ti,this.now=bm(),this.arms=[],this.fores=[],this.legs=[],this.shins=[],this.group.add(this.body),this.body.position.y=hv;const i=(r,s,o,a,c)=>{const l=new ot(Ar(r),t);return l.position.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l};i(e.torso,this.body,0,0,0),this.head=i(e.head,this.body,0,.66,.02);for(const r of[1,-1]){const s=i(e.upperArm,this.body,r*.29,.5,0),o=i(e.foreArm,s,0,-.3,0),a=i(e.thigh,this.body,r*.12,-.02,0),c=i(e.shin,a,0,-.46,0);this.arms.push(s),this.fores.push(o),this.legs.push(a),this.shins.push(c)}this.handR.position.set(0,-.32,.02),this.fores[1].add(this.handR)}take(e,t,i=14){const r=1-Math.exp(-t*i),s=this.now;s.lean+=(e.lean-s.lean)*r,s.bank+=(e.bank-s.bank)*r,s.drop+=(e.drop-s.drop)*r,s.head+=(e.head-s.head)*r,s.armL+=(e.armL-s.armL)*r,s.armR+=(e.armR-s.armR)*r,s.spreadL+=(e.spreadL-s.spreadL)*r,s.spreadR+=(e.spreadR-s.spreadR)*r,s.elbowL+=(e.elbowL-s.elbowL)*r,s.elbowR+=(e.elbowR-s.elbowR)*r,s.legL+=(e.legL-s.legL)*r,s.legR+=(e.legR-s.legR)*r,s.kneeL+=(e.kneeL-s.kneeL)*r,s.kneeR+=(e.kneeR-s.kneeR)*r,this.body.position.y=hv-s.drop,this.body.rotation.set(s.lean,0,s.bank),this.head.rotation.x=s.head,this.arms[0].rotation.set(-s.armL,0,s.spreadL),this.arms[1].rotation.set(-s.armR,0,-s.spreadR),this.fores[0].rotation.x=-s.elbowL,this.fores[1].rotation.x=-s.elbowR,this.legs[0].rotation.x=-s.legL,this.legs[1].rotation.x=-s.legR,this.shins[0].rotation.x=s.kneeL,this.shins[1].rotation.x=s.kneeR}}const jR=17,e3=Math.cos(.62),t3=2.1,n3=5.4,sh=new Gi(1,1,1),Qi=new $n(1,12,9),sa=new qu(1,1,3,10),i3=new Hi(1,1,1,9);function r3(n){const e=n==="bruiser"?1.22:1,t=n==="bruiser"?5910388:3042117,i=n==="bruiser"?4165454:12152874,r=n==="bruiser"?5227082:11680314,s=2829108;return{torso:[{geometry:sa,color:t,at:[0,.33,0],scale:[.225*e,.21,.16*e]},{geometry:sh,color:i,at:[0,.33,.15*e],scale:[.13,.42,.03]},{geometry:sh,color:t,at:[0,-.02,0],scale:[.4*e,.22,.29*e]},{geometry:Qi,color:t,at:[0,.52,0],scale:[.27*e,.09,.14*e]}],head:[{geometry:Qi,color:15131354,at:[0,.07,0],scale:[.115,.145,.125]},{geometry:Qi,color:13709370,at:[0,.06,.13],scale:[.032,.032,.032]},{geometry:sh,color:9376800,at:[0,.005,.108],scale:[.09,.02,.02]},{geometry:Qi,color:1052688,at:[.045,.1,.1],scale:[.026,.03,.02]},{geometry:Qi,color:1052688,at:[-.045,.1,.1],scale:[.026,.03,.02]},{geometry:Qi,color:r,at:[.1,.14,-.03],scale:[.075,.08,.09]},{geometry:Qi,color:r,at:[-.1,.14,-.03],scale:[.075,.08,.09]},{geometry:i3,color:15131354,at:[0,-.06,0],scale:[.055,.1,.055]}],upperArm:[{geometry:sa,color:t,at:[0,-.14,0],scale:[.078*e,.12,.078*e]}],foreArm:[{geometry:sa,color:t,at:[0,-.12,0],scale:[.066*e,.1,.066*e]},{geometry:Qi,color:15131354,at:[0,-.3,0],scale:[.06,.07,.06]}],thigh:[{geometry:sa,color:s,at:[0,-.2,0],scale:[.1,.17,.1]}],shin:[{geometry:sa,color:s,at:[0,-.2,0],scale:[.08,.16,.08]},{geometry:Qi,color:1511951,at:[0,-.44,.05],scale:[.08,.06,.15]}]}}class s3{constructor(e,t,i,r){this.city=i,this.particles=r,this.list=[],this.shots=[],this.scratch=new U;const s=Lo(e,"cloth"),o=new Wt({map:s,bumpMap:s,bumpScale:1.2,vertexColors:!0,roughness:.8}),a=new Wt({color:2763825,map:Lo(e,"metal"),roughness:.45,metalness:.7}),c=new dl(2.6,9,20,1,!0).translate(0,-4.5,0).rotateX(-Math.PI/2);this.light=new wE(16769709,0,26,.42,.6,1.2),t.add(this.light,this.light.target);const l=(u,p,m)=>{const y=new Xy(r3(u),o);u==="bruiser"&&y.group.scale.setScalar(1.1);const v=new ot(new Hi(.05,.035,.26,8).rotateX(Math.PI/2),a);if(v.position.set(0,-.02,.1),y.handR.add(v),u==="gunman"){const M=new ot(new Gi(.05,.1,.42),a);M.position.set(0,-.08,.12),y.handR.add(M)}const h=new ot(new $n(.07,8,6),new Wt({color:1118481,emissive:16769709,emissiveIntensity:4})),g=Vy(16768926,.24,1.8),x=new ot(c,g.material);x.renderOrder=3,y.group.add(h,x),t.add(y.group),this.list.push({kind:u,roof:p,figure:y,corner:m,way:m%2===0?1:-1,mind:"patrol",facing:0,notice:0,timer:0,lost:0,health:1,phase:Math.random()*6,cone:x,beam:g,lens:h,shotIn:1,body:{position:new U,velocity:new U,radius:.42,height:1.85,grounded:!0}})};i.generators.forEach((u,p)=>{[["bruiser","bruiser"],["bruiser","gunman","bruiser"],["gunman","bruiser","gunman","bruiser"]][p].forEach((y,v)=>l(y,u,v))});const f=[[-2,1,"bruiser"],[0,2,"bruiser"],[0,3,"gunman"],[2,3,"bruiser"],[0,4,"bruiser"],[0,4,"gunman"],[-2,5,"bruiser"],[-2,6,"gunman"],[1,6,"gunman"],[2,7,"bruiser"],[2,7,"gunman"],[-1,8,"bruiser"],[-1,8,"bruiser"],[0,9,"gunman"],[1,9,"bruiser"]];for(const[u,p,m]of f){const y=i.roofs.find(v=>v.use==="plain"&&Math.round(v.x/34)===u&&v.district===(p<3?0:p<6?1:p<9?2:3)&&Math.abs(v.z+p*34+Math.floor(p/3)*12)<1);y&&l(m,y,this.list.some(v=>v.roof===y)?2:0)}for(let u=0;u<16;u+=1){const p=new ot(new $n(.11,8,6).scale(1,1,5),new Wt({color:0,emissive:16751178,emissiveIntensity:5}));p.visible=!1,t.add(p),this.shots.push({mesh:p,velocity:new U,life:0})}const d=new ja({map:gl(e),color:16768926,transparent:!0,opacity:.75,blending:fi,depthWrite:!1});for(const u of this.list){const p=new Su(d);p.scale.setScalar(.9),u.lens.add(p)}this.reset()}reset(){for(const e of this.list){const[t,i]=this.corner(e,e.corner%4);e.body.position.set(t,e.roof.y,i),e.body.velocity.set(0,0,0),e.body.grounded=!0,e.mind="patrol",e.way=e.corner%4,e.notice=0,e.timer=0,e.lost=0,e.shotIn=1,e.health=e.kind==="bruiser"?2:1,e.facing=0,e.figure.group.visible=!0}for(const e of this.shots)e.life=0,e.mesh.visible=!1}corner(e,t){const i=t===0||t===3?-1:1,r=t<2?1:-1;return[e.roof.x+i*(e.roof.hw-1.9),e.roof.z+r*(e.roof.hd-1.9)]}awake(e){return e.mind!=="out"&&e.mind!=="laugh"}hunting(e){return e.mind==="hunt"||e.mind==="windup"||e.mind==="recover"}within(e,t){let i=null,r=t;for(const s of this.list){if(!this.awake(s)||Math.abs(s.body.position.y-e.y)>2)continue;const o=Math.hypot(s.body.position.x-e.x,s.body.position.z-e.z);o<r&&(r=o,i=s)}return i}hit(e,t,i,r,s){if(!this.awake(e))return;const o=!this.hunting(e);e.health-=o?9:t;const a=e.body.position,c=Math.hypot(a.x-i,a.z-r)||1;e.body.velocity.set((a.x-i)/c*5,2.5,(a.z-r)/c*5),this.particles.burst(a.x,a.y+1.3,a.z,12,5,.35,.22,1.8,1.5,.9),e.health<=0?(e.mind="out",e.timer=0,s.sound("ko",a),s.downed(e,o)):(e.mind="recover",e.timer=.8,s.sound("thud",a))}gas(e,t,i){for(const r of this.list)!this.awake(r)||r.body.position.distanceTo(e)>t||(r.mind="laugh",r.timer=0,i.sound("laugh",r.body.position),i.downed(r,!0))}alarm(e,t){let i=!1;for(const r of this.list)r.roof===e&&r.mind==="patrol"&&(r.mind="hunt",r.lost=0,r.notice=1,i=!0);i&&t.sound("spotted",new U(e.x,e.y,e.z))}walk(e,t,i,r,s){const o=e.body.position,a=t-o.x,c=i-o.z,l=Math.hypot(a,c),f=Math.min(1,s*8),d=l>.05?r:0;return e.body.velocity.x+=(a/(l||1)*d-e.body.velocity.x)*f,e.body.velocity.z+=(c/(l||1)*d-e.body.velocity.z)*f,l}update(e,t,i,r,s,o){let a=null,c=60;for(const l of this.list){const f=l.body.position,d=f.distanceTo(i.position);if(l.figure.group.visible=d<110,d>110)continue;const u=i.position.x-f.x,p=i.position.z-f.z,m=Math.hypot(u,p)||.001,y=i.position.y-f.y,v=Math.atan2(u,p),h=bm();let g=l.facing,x=5,M=!1;if(this.awake(l)){const _=(Math.sin(l.facing)*u+Math.cos(l.facing)*p)/m>e3,S=this.hunting(l);d<(S?30:jR)&&Math.abs(y)<(S?12:5)&&(S||_||m<3&&i.grounded&&Math.hypot(i.velocity.x,i.velocity.z)>4)&&(M=this.city.solids.clear(f.x,f.y+1.6,f.z,i.position.x,i.position.y+1.2,i.position.z)>.98)}if(l.mind==="patrol"){const[_,S]=this.corner(l,l.way),C=l.timer>0;if(l.timer=Math.max(0,l.timer-e),!C&&this.walk(l,_,S,t3,e)<.5&&(l.way=(l.way+1)%4,l.timer=1.6),C?(this.walk(l,f.x,f.z,0,e),g=l.facing+Math.sin(t*1.7+l.phase)*.9*e*3,x=6):g=Math.atan2(_-f.x,S-f.z),l.notice=At(l.notice+(M?e*(d<7?3.4:1.7)*r:-e*.5),0,1),l.notice>.35&&(g=v),l.notice>=1){o.sound("spotted",f);for(const b of this.list)b.roof===l.roof&&b.mind==="patrol"&&(b.mind="hunt",b.lost=0,b.shotIn=.7+Math.random()*.8);l.mind="hunt",l.lost=0,l.shotIn=.8}}else if(l.mind==="hunt"){g=v,x=9,l.lost=M?0:l.lost+e,l.lost>6&&(l.mind="patrol",l.notice=0,l.timer=0);const _=At(i.position.x,l.roof.x-l.roof.hw+.8,l.roof.x+l.roof.hw-.8),S=At(i.position.z,l.roof.z-l.roof.hd+.8,l.roof.z+l.roof.hd-.8),C=Math.abs(y)<2.2&&Math.abs(_-i.position.x)+Math.abs(S-i.position.z)<1.5;l.kind==="bruiser"?(this.walk(l,_,S,m>1.3?n3*r:0,e),m<1.75&&Math.abs(y)<1.6&&(l.mind="windup",l.timer=.46/r),!C&&M&&d<22&&(l.shotIn-=e*.45,l.shotIn<=0&&(l.shotIn=1.8,this.fire(l,i,17,o)))):(C&&m<7?this.walk(l,f.x-u,f.z-p,3.4,e):this.walk(l,f.x,f.z,0,e),M&&(l.shotIn-=e*r),l.shotIn<=0&&(l.shotIn=1.7,this.fire(l,i,25,o)))}else l.mind==="windup"?(g=v,this.walk(l,f.x,f.z,0,e),l.timer-=e,l.timer<=0&&(o.sound("swing",f),m<2.1&&Math.abs(y)<1.7&&o.hurt(.17*s,f.x,f.z,"goon"),l.mind="recover",l.timer=.75/r)):l.mind==="recover"?(l.body.velocity.x*=Math.max(0,1-e*6),l.body.velocity.z*=Math.max(0,1-e*6),l.timer-=e,l.timer<=0&&(l.mind="hunt",l.lost=0)):(l.timer+=e,l.body.velocity.x*=Math.max(0,1-e*5),l.body.velocity.z*=Math.max(0,1-e*5));l.body.velocity.y-=22*e,this.city.solids.move(l.body,e),f.x=At(f.x,l.roof.x-l.roof.hw+.7,l.roof.x+l.roof.hw-.7),f.z=At(f.z,l.roof.z-l.roof.hd+.7,l.roof.z+l.roof.hd-.7),l.facing+=hs(l.facing,g)*Math.min(1,e*x);const E=Math.hypot(l.body.velocity.x,l.body.velocity.z);if(l.phase+=e*(3+E*1.6),this.awake(l)&&E>.3&&Wy(h,l.phase,Math.min(1,E/5)),h.armR=1.1,h.elbowR=.35,l.mind==="hunt"&&l.kind==="gunman"&&(h.armR=1.45,h.armL=1.2,h.elbowR=.05,h.elbowL=.3),l.mind==="windup"&&(h.armL=-1.4,h.elbowL=1.8,h.lean=-.15),l.mind==="recover"&&(h.armL=1.7,h.elbowL=.05,h.lean=.4),l.mind==="laugh"){const _=At(l.timer-1.6,0,1);h.lean=.7+Math.sin(l.timer*15)*.12*(1-_*.7)+_*.8,h.drop=.2+_*.55,h.kneeL=.9,h.kneeR=1,h.legL=.5,h.legR=.4,h.armL=1,h.elbowL=1.9,h.armR=.9,h.elbowR=1.9}l.mind==="out"&&(h.lean=-1.5,h.drop=.8,h.spreadL=1.1,h.spreadR=.8,h.armR=0,h.legL=.2,h.kneeR=.6),l.figure.take(h,e,l.mind==="windup"||l.mind==="recover"?18:10),l.figure.group.position.copy(f),l.figure.group.rotation.y=l.facing;const T=this.awake(l);if(l.cone.visible=T,l.lens.visible=T,T){const _=Math.sin(t*1.3+l.corner)*.05;l.lens.position.set(-.32,1.32,.55),l.cone.position.copy(l.lens.position),l.cone.rotation.set(.1+_,0,0);const S=this.hunting(l);l.beam.color.value.setHex(S?16743002:l.notice>.05?16757854:16768926),l.beam.strength.value=S?.42:.24,d<c&&(c=d,a=l)}}if(a){const l=a.body.position,f=Math.sin(a.facing),d=Math.cos(a.facing);this.light.position.set(l.x+f*.7,l.y+1.5,l.z+d*.7),this.light.target.position.set(l.x+f*9,l.y+.3,l.z+d*9),this.light.color.setHex(this.hunting(a)?16751216:16769709),this.light.intensity=90}else this.light.intensity=0;this.fly(e,i,s,o)}fire(e,t,i,r){const s=this.shots.find(c=>c.life<=0);if(!s)return;const o=e.body.position;s.mesh.position.set(o.x+Math.sin(e.facing)*.9,o.y+1.4,o.z+Math.cos(e.facing)*.9),this.scratch.copy(t.position),this.scratch.y+=1;const a=s.mesh.position.distanceTo(this.scratch)/i*.45;this.scratch.addScaledVector(t.velocity,a),s.velocity.copy(this.scratch).sub(s.mesh.position).normalize().multiplyScalar(i),s.mesh.lookAt(this.scratch),s.life=2.6,s.mesh.visible=!0,this.particles.burst(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,6,3,.18,.25,2.4,1.4,.5),r.sound("shot",o)}fly(e,t,i,r){for(const s of this.shots){if(s.life<=0)continue;const o=s.mesh.position,a=o.x+s.velocity.x*e,c=o.y+s.velocity.y*e,l=o.z+s.velocity.z*e;s.life-=e;const f=this.city.solids.clear(o.x,o.y,o.z,a,c,l)<1;o.set(a,c,l),this.scratch.copy(t.position),this.scratch.y+=1;const d=this.scratch.distanceTo(o)<.85;d&&r.hurt(.12*i,o.x-s.velocity.x,o.z-s.velocity.z,"shot"),(f||d)&&(s.life=0,this.particles.burst(o.x,o.y,o.z,8,4,.25,.16,2,1.2,.5)),s.mesh.visible=s.life>0}}}const vc=14,oh=9;function o3(n,e){const t=Lo(n,"cloth");t.repeat.set(3,3);const i=new Wt({map:t,bumpMap:t,bumpScale:1.4,vertexColors:!0,roughness:.58,metalness:.22,envMapIntensity:3}),r=new qu(1,1,4,12),s=new $n(1,16,12),o=new Gi(1,1,1),a=new dl(1,1,8),c=new Hi(1,.82,1,10),l=5660008,f=1382431,d=13210918,u=12881776,p=[{geometry:r,color:l,at:[0,.4,0],scale:[.235,.17,.16]},{geometry:r,color:l,at:[0,.14,0],scale:[.185,.15,.135]},{geometry:s,color:l,at:[.1,.42,.09],scale:[.13,.11,.09]},{geometry:s,color:l,at:[-.1,.42,.09],scale:[.13,.11,.09]},{geometry:s,color:f,at:[0,-.03,0],scale:[.2,.13,.15]},{geometry:c,color:d,at:[0,.07,0],scale:[.2,.07,.155]},{geometry:o,color:d,at:[0,.07,.155],scale:[.1,.09,.03]},{geometry:s,color:f,at:[0,.54,-.04],scale:[.27,.11,.16]}];for(const O of[-.13,-.075,.075,.13])p.push({geometry:o,color:d,at:[O,.07,.135],scale:[.035,.08,.05]});const m=[{geometry:s,color:f,at:[0,.1,0],scale:[.115,.15,.13]},{geometry:s,color:u,at:[0,.025,.042],scale:[.083,.075,.09]},{geometry:c,color:f,at:[0,-.05,-.02],scale:[.09,.12,.09]},{geometry:a,color:f,at:[.075,.27,0],turn:[0,0,-.08],scale:[.034,.2,.05]},{geometry:a,color:f,at:[-.075,.27,0],turn:[0,0,.08],scale:[.034,.2,.05]},{geometry:a,color:f,at:[0,.085,.135],turn:[1.9,0,0],scale:[.02,.08,.02]}],y=new Xy({torso:p,head:m,upperArm:[{geometry:s,color:l,at:[0,0,0],scale:[.1,.1,.1]},{geometry:r,color:l,at:[0,-.15,0],scale:[.07,.11,.07]}],foreArm:[{geometry:r,color:f,at:[0,-.13,0],scale:[.062,.1,.062]},{geometry:s,color:f,at:[0,-.3,.01],scale:[.06,.07,.065]},{geometry:a,color:f,at:[0,-.08,-.08],turn:[-.8,0,0],scale:[.02,.12,.035]},{geometry:a,color:f,at:[0,-.16,-.08],turn:[-.8,0,0],scale:[.02,.12,.035]}],thigh:[{geometry:r,color:l,at:[0,-.2,0],scale:[.1,.17,.1]}],shin:[{geometry:r,color:f,at:[0,-.18,0],scale:[.078,.16,.08]},{geometry:s,color:f,at:[0,-.44,.05],scale:[.075,.06,.14]}]},i),v=new ot(new $n(.02,8,6),new Wt({color:16777215,emissive:15266559,emissiveIntensity:2.2}));for(const O of[-1,1]){const P=v.clone();P.position.set(O*.045,.115,.115),P.scale.set(1.2,.6,.6),y.head.add(P)}const h=new ot(new hr(.3,.15),new Wt({map:qR(n),transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4}));h.position.set(0,.43,.186),y.body.add(h);const g=new hr(1,1,vc,oh),x=new Wt({color:1711657,map:t,bumpMap:t,bumpScale:1,roughness:.74,metalness:.05,side:Un,envMapIntensity:3}),M=new ot(g,x);M.castShadow=!0,M.frustumCulled=!1,y.body.add(M);const E=g.attributes.position;let T=0,_=0;const S=(O,P)=>{for(let F=0;F<=oh;F+=1){const R=F/oh;for(let N=0;N<=vc;N+=1){const q=N/vc*2-1,j=Math.abs(q),Ee=Math.sin(O*7+R*5+q*2.4)*.05*R*(.4+_),K=q*(.24+R*.3),ge=.56-R*(1.42-_*.35),ye=-.13-Math.cos(q*1.5)*.09-R*(.1+_*.95)+Ee+Math.cos(q*9)*.035*R,Me=.72+.28*Math.abs(Math.cos(q*Math.PI*1.5)),Se=1.9*(1-P*.42),Be=q*Se*(1-R*.12),nt=.62-j*j*.16-R*1.55*Me*(1-j*.32),te=-.12-(1-j)*.2*R+j*.02+Math.sin(O*17+j*6+R*4)*.03*R;E.setXYZ(F*(vc+1)+N,K+(Be-K)*T,ge+(nt-ge)*T,ye+(te-ye)*T)}}E.needsUpdate=!0,g.computeVertexNormals()},C=y.group;e.add(C);const b=new ot(new Hi(.025,.025,1,5).translate(0,.5,0),new Wt({color:10134706,emissive:7311296,emissiveIntensity:.7,roughness:.4,metalness:.7}));b.visible=!1,b.frustumCulled=!1,e.add(b);const L=new ot(new hl(.75,20).rotateX(-Math.PI/2),new ws({map:gl(n),color:0,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));e.add(L);const H=new U,W=new U(0,1,0),D=new U;let X=0;return{group:C,figure:y,hand:H,update(O,P){const F=P.time,R=bm();X+=O*(4+P.run*10);let N=14,q=0,j=P.run*.7;P.mode==="ground"?(R.lean=.04+Math.sin(F*1.6)*.012,R.drop=.03,P.run>.05&&Wy(R,X,P.run)):P.mode==="air"?(R.lean=P.rising?.15:.3,R.legL=.9,R.kneeL=1.3,R.legR=-.25,R.kneeR=.6,R.spreadL=.8,R.spreadR=.8,R.elbowL=.6,R.elbowR=.6,j=P.rising?.2:1):P.mode==="glide"?(R.lean=1.28+P.dive*.42,R.bank=-P.bank*.55,R.head=-.75,R.spreadL=1.42-P.dive*.5,R.spreadR=1.42-P.dive*.5,R.elbowL=.05,R.elbowR=.05,R.armL=.15,R.armR=.15,R.legL=-.12,R.legR=-.2,R.kneeL=.12,R.kneeR=.2,q=1,N=10):P.mode==="reel"?(R.lean=.5,R.armR=2.9,R.elbowR=.05,R.spreadR=.05,R.spreadL=.5,R.legL=.5,R.kneeL=1.1,R.legR=-.3,R.kneeR=.5,R.head=-.4,j=1.1):P.mode==="crank"?(R.lean=.42,R.drop=.12,R.kneeL=.5,R.kneeR=.5,R.legL=.45,R.legR=.15,R.armL=1.25+Math.sin(F*9)*.3,R.armR=1.25+Math.cos(F*9)*.3,R.elbowL=.5,R.elbowR=.5):(R.lean=1.45,R.drop=.72,R.legL=-.2,R.kneeL=.5,R.spreadL=1,R.spreadR=.7,N=6),P.dash&&(R.lean=.9,R.drop=.35,R.kneeL=1.4,R.legL=1.1,j=1.3),P.strike>0&&P.mode!=="glide"&&(R.armR=1.65,R.elbowR=.05,R.armL=-.4,R.lean+=.25,R.legL=.6,N=26),P.hurt>.5&&(R.lean-=.4,R.head=.3),y.take(R,O,N),T+=(q-T)*(1-Math.exp(-O*11)),_+=(j-_)*(1-Math.exp(-O*6)),S(F,P.mode==="glide"?P.dive:0),C.updateMatrixWorld(!0),y.handR.getWorldPosition(H)},line(O){if(b.visible=O!==null,!O)return;D.copy(O).sub(H);const P=Math.max(.01,D.length());b.position.copy(H),b.quaternion.setFromUnitVectors(W,D.multiplyScalar(1/P)),b.scale.set(1,P,1)},shade(O){const P=C.position.y-O;L.position.set(C.position.x,O+.05,C.position.z),L.scale.setScalar(1+P*.05),L.material.opacity=.7*Math.max(.25,1-P/30),L.visible=O>1}}}function a3(n,e,t){const i=Lo(n,"metal"),r=new Wt({map:i,bumpMap:i,bumpScale:1.6,vertexColors:!0,roughness:.5,metalness:.55}),s=new Gi(1,1,1),o=new Hi(1,1,1,18),a=new Mm(1,.12,8,22),c=11042858,l=4935768,f=[{geometry:s,color:2895926,at:[0,.15,0],scale:[5,.3,3]},{geometry:s,color:c,at:[-1.1,1.2,0],scale:[2.2,1.9,2.1]},{geometry:s,color:l,at:[-1.1,2.24,0],scale:[2.4,.18,2.3]},{geometry:o,color:l,at:[1,1.2,0],turn:[0,0,Math.PI/2],scale:[.95,2,.95]},{geometry:a,color:c,at:[.5,1.2,0],turn:[0,Math.PI/2,0],scale:[1,1,1]},{geometry:a,color:c,at:[1.5,1.2,0],turn:[0,Math.PI/2,0],scale:[1,1,1]},{geometry:o,color:7041144,at:[-1.6,3,.5],scale:[.2,1.7,.2]},{geometry:o,color:7041144,at:[-.9,2.8,.5],scale:[.2,1.3,.2]},{geometry:s,color:1842980,at:[-1.1,1.3,1.08],scale:[1.4,1,.08]}];for(let L=0;L<6;L+=1)f.push({geometry:s,color:1382171,at:[-2.22,.65+L*.24,0],scale:[.05,.1,1.6]});const d=Ar(f),u=Ar([{geometry:a,color:10331309,at:[0,0,0],scale:[.72,.72,.9]},...[0,1,2].map(L=>({geometry:s,color:10331309,at:[0,0,0],turn:[0,0,L*Math.PI/3],scale:[1.4,.1,.1]}))]),p=gl(n),m=t.generators.map(L=>{const H=new Ti;H.position.set(L.x,L.y,L.z);const W=new ot(d,r),D=new ot(u,r);D.position.set(2.1,1.2,0),D.rotation.y=Math.PI/2;for(const R of[W,D])R.castShadow=!0,R.receiveShadow=!0;const X=new Wt({color:1574920,emissive:16722458,emissiveIntensity:3,roughness:.3}),O=new ot(new $n(.24,14,10),X);O.position.set(-1.1,2.55,-.4);const P=new ja({map:p,color:16726562,transparent:!0,opacity:.8,blending:fi,depthWrite:!1}),F=new Su(P);return F.position.copy(O.position),F.scale.setScalar(6),H.add(W,D,O,F),e.add(H),t.solids.add({x0:L.x-2.3,x1:L.x+2.1,y0:L.y,y1:L.y+2.3,z0:L.z-1.2,z1:L.z+1.2}),{generator:{roof:L,running:!1,charge:0},group:H,wheel:D,lampSkin:X,halo:P,star:F,light:0,spin:0}}),y=Ar([{geometry:s,color:5660779,at:[0,.95,0],scale:[1.5,1.9,.5]},{geometry:s,color:2303789,at:[0,1.15,.26],scale:[1.2,1.2,.04]},{geometry:s,color:c,at:[0,.35,.26],scale:[1.2,.16,.04]},{geometry:o,color:7041144,at:[-.5,2.3,-.05],scale:[.09,.9,.09]},{geometry:o,color:7041144,at:[.5,2.3,-.05],scale:[.09,.9,.09]}]),v=Ar([{geometry:s,color:12107462,at:[0,.3,0],scale:[.09,.62,.09]},{geometry:o,color:12595240,at:[0,.62,0],turn:[0,0,Math.PI/2],scale:[.08,.36,.08]}]),h=t.breakers.map(({roof:L,district:H})=>{const W=L.z-L.hd+.35,D=new Ti;D.position.set(L.x,L.y,W);const X=new ot(y,r),O=new ot(v,r);O.position.set(.25,1.15,.36);for(const j of[X,O])j.castShadow=!0,j.receiveShadow=!0;const P=new Wt({color:1574920,emissive:16722458,emissiveIntensity:3,roughness:.3}),F=new ot(new $n(.14,12,8),P);F.position.set(0,2.02,.1);const R=new ja({map:p,color:16726562,transparent:!0,opacity:.8,blending:fi,depthWrite:!1}),N=new Su(R);return N.position.copy(F.position),N.scale.setScalar(3.4),D.add(X,O,F,N),e.add(D),t.solids.add({x0:L.x-.75,x1:L.x+.75,y0:L.y,y1:L.y+1.9,z0:W-.3,z1:W+.3}),{breaker:{at:new U(L.x,L.y,W+.9),district:H,thrown:!1,charge:0},lever:O,lampSkin:P,halo:R}}),g=new TE(16726562,0,30,1.4);e.add(g);const{x,y:M,z:E}=t.signal,T=new ot(Ar([{geometry:o,color:3093563,at:[0,.2,0],scale:[2.1,.4,2.1]},{geometry:s,color:l,at:[1.45,1.4,0],scale:[.25,2.2,.7]},{geometry:s,color:l,at:[-1.45,1.4,0],scale:[.25,2.2,.7]}]),r);T.position.set(x,M,E);const _=new ot(Ar([{geometry:o,color:5922921,at:[0,0,0],scale:[1.25,1.5,1.25]},{geometry:a,color:c,at:[0,.75,0],turn:[Math.PI/2,0,0],scale:[1.25,1.25,1]}]),r);_.position.set(x,M+2.3,E);const S=new U(x,M+2.6,E);_.quaternion.setFromUnitVectors(new U(0,1,0),new U(34,95,-150).normalize());const C=new Wt({color:2106411,emissive:16773312,emissiveIntensity:0,roughness:.15,metalness:.2}),b=new ot(new hl(1.15,28).rotateX(-Math.PI/2),C);b.position.y=.78,_.add(b);for(const L of[T,_])L.castShadow=!0,L.receiveShadow=!0;return e.add(T,_),t.solids.add({x0:x-1.6,x1:x+1.6,y0:M,y1:M+2.6,z0:E-1.3,z1:E+1.3}),{generators:m.map(L=>L.generator),breakers:h.map(L=>L.breaker),lamp:S,update(L,H,W,D){for(const O of m){const P=O.generator;O.spin+=L*(P.running?13:P.charge*9),O.wheel.rotation.z=O.spin;const F=.5+.5*Math.sin(H*4);P.running?(O.lampSkin.emissive.setHex(16762218),O.lampSkin.emissiveIntensity=3,O.halo.color.setHex(16758618),O.light=70,O.group.position.y=P.roof.y+Math.sin(H*47)*.008):(O.lampSkin.emissive.setHex(16722458),O.lampSkin.emissiveIntensity=.6+F*3+P.charge*3,O.halo.color.setHex(16726562),O.light=10+F*24+P.charge*30,O.group.position.y=P.roof.y+Math.sin(H*47)*.008*P.charge),O.halo.opacity=P.running?.7:.3+F*.6}for(const O of h){const P=O.breaker.thrown?1:O.breaker.charge;O.lever.rotation.x=.5+P*1.9,O.lampSkin.emissive.setHex(O.breaker.thrown?5570426:16722458),O.lampSkin.emissiveIntensity=O.breaker.thrown?2.4:1.6+Math.sin(H*4)*1.4,O.halo.color.setHex(O.breaker.thrown?5570426:16726562),O.halo.opacity=O.breaker.thrown?.45:.5+Math.sin(H*4)*.3}C.emissiveIntensity=W*6;let X=Math.hypot(D.x-x,D.z-E);g.position.set(x,M+5,E),g.color.setHex(16771504),g.intensity=W*110;for(const O of m){const P=Math.hypot(D.x-O.generator.roof.x,D.z-O.generator.roof.z);P>=X||(X=P,g.position.set(O.generator.roof.x-1.1,O.generator.roof.y+4,O.generator.roof.z+1.4),g.color.setHex(O.generator.running?16761466:16730666),g.intensity=O.light)}g.intensity*=Math.max(0,Math.min(1,(52-X)/14))},reset(){for(const L of m)L.generator.running=!1,L.generator.charge=0;for(const L of h)L.breaker.thrown=!1,L.breaker.charge=0}}}function ah(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let dv=null,_c=null;function qy(n){if(_c&&n===dv)return _c;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,o=ah(n.objective,i.left,i.top),a=ah(n.pause,s,i.top),c=ah(n.actions,s,t-i.bottom);let l=s;for(const d of[n.pause,n.counters])d&&d.top+d.bottom<t&&d.left>o.r&&(l=Math.min(l,d.left));const f=n.shape==="upright";return dv=n,_c={shape:f?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:o,pause:a,buttons:c,clear:{l:r.left+(f?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:l-8,b:Math.max(i.top+8,r.top)},tight:!f&&n.shape==="short"&&r.bottom-r.top<150},_c}function l3(n,e){const t=e.free,i=qy(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const Yy="600 13px system-ui, -apple-system, Segoe UI, sans-serif",ss="#ffd15c",c3="rgba(238, 242, 250, 0.95)",Sr=new U,lh=new U;function oa(n,e,t,i){Sr.copy(n).applyMatrix4(e.matrixWorldInverse);const r=Sr.z<-.1,s=Math.max(.1,Math.abs(Sr.z)),o=Math.tan(e.fov*Math.PI/360),a=Sr.x/(s*o*e.aspect),c=-Sr.y/(s*o);return{x:t/2+a*t/2,y:i/2+c*i/2,ahead:r,dx:Sr.x,dy:r?-Sr.y:Math.abs(Sr.y)+1}}function u3(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function pv(n,e,t,i,r,s=c3){n.font=Yy,n.textAlign="center",n.textBaseline="middle";const o=n.measureText(e).width/2+7,a=Math.max(r.l+o,Math.min(r.r-o,t)),c=Math.max(r.t+11,Math.min(r.b-11,i));n.fillStyle="rgba(6, 10, 18, 0.72)",n.fillRect(a-o,c-11,o*2,22),n.fillStyle=s,n.fillText(e,a,c+.5)}function f3(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=(h,g,x)=>{if(x<=.01)return;const M=i.createRadialGradient(r/2,s/2,Math.min(r,s)*h,r/2,s/2,Math.hypot(r,s)*.55);M.addColorStop(0,`rgba(${g}, 0)`),M.addColorStop(1,`rgba(${g}, ${Math.min(.85,x).toFixed(3)})`),i.fillStyle=M,i.fillRect(0,0,r,s)};o(.4,"0, 0, 0",.42),o(.22,"70, 190, 50",t.gas*.7);const a=t.calm?.8:.7+.3*Math.sin(t.time*5);o(.3,"200, 24, 24",Math.max(0,.4-t.health)/.4*.45*a+(t.calm?t.hurt*.2:t.hurt*.5));const c=qy(e),l=c.clear;if(l.r-l.l<60||l.b-l.t<40)return;i.save(),l3(i,e),t.camera.getWorldDirection(lh);const f=Math.atan2(lh.x,-lh.z),d=c.slot.r-c.slot.l,u=c.shape!=="upright"&&d>=180,p=Math.min(c.shape==="wide"?380:300,u?d:l.r-l.l),m=u?Math.max(c.slot.l+p/2,Math.min(c.slot.r-p/2,r/2)):(l.l+l.r)/2,y=u?c.slot.t+13:l.t+13;if(!c.tight||u){i.fillStyle="rgba(6, 10, 18, 0.55)",i.fillRect(m-p/2,y-11,p,22);const h=x=>{let M=(x-f)%(Math.PI*2);return M>Math.PI&&(M-=Math.PI*2),M<-Math.PI&&(M+=Math.PI*2),Math.abs(M)>1.7?null:m+M/1.7*(p/2-10)};i.font=Yy,i.textAlign="center",i.textBaseline="middle";const g=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[x,M]of g){const E=h(M);E!==null&&(i.fillStyle="rgba(200, 212, 232, 0.85)",i.fillText(x,E,y));const T=h(M+Math.PI/4);T!==null&&(i.fillStyle="rgba(200, 212, 232, 0.4)",i.fillRect(T-.5,y-4,1,8))}for(const x of t.markers){const M=h(Math.atan2(x.at.x-t.camera.position.x,-(x.at.z-t.camera.position.z)));M!==null&&(i.fillStyle=ss,i.beginPath(),i.moveTo(M,y+10),i.lineTo(M-6,y+19),i.lineTo(M+6,y+19),i.closePath(),i.fill())}}const v={l:l.l+24,r:l.r-24,t:(u?l.t:y+22)+14,b:l.b-16};if(v.r-v.l<40||v.b-v.t<30){i.restore();return}for(const h of t.markers){const g=h.at.distanceTo(t.from);if(g<7)continue;const x=oa(h.at,t.camera,r,s);let{x:M,y:E}=x;const T=x.ahead&&M>v.l&&M<v.r&&E>v.t&&E<v.b;let _=0;if(!T){_=Math.atan2(x.dy,x.dx);const S=(v.l+v.r)/2,C=(v.t+v.b)/2,b=1/Math.max(Math.abs(Math.cos(_))/((v.r-v.l)/2),Math.abs(Math.sin(_))/((v.b-v.t)/2));M=S+Math.cos(_)*b,E=C+Math.sin(_)*b}if(i.save(),i.translate(M,E),i.fillStyle="rgba(6, 10, 18, 0.72)",i.beginPath(),i.arc(0,0,15,0,Math.PI*2),i.fill(),i.strokeStyle=ss,i.lineWidth=2,i.stroke(),i.fillStyle=ss,T||(i.save(),i.rotate(_),i.beginPath(),i.moveTo(24,0),i.lineTo(17,-6),i.lineTo(17,6),i.closePath(),i.fill(),i.restore()),h.kind==="breaker")i.fillRect(-5,-7,10,14),i.fillStyle="#0a0f1a",i.fillRect(-1.5,-4,3,5);else if(h.kind==="signal")i.scale(11,11),Am(i),i.fill();else{i.beginPath();for(const[S,C]of[[2,-9],[-6,2],[-1,2],[-2,9],[6,-2],[1,-2]])i.lineTo(S,C);i.closePath(),i.fill()}i.restore(),pv(i,`${Math.round(g)} m`,M,E+(E>v.b-30?-28:28),l)}for(const h of t.eyes){const g=oa(h.at,t.camera,r,s);if(!g.ahead||g.x<l.l+8||g.x>l.r-8||g.y<v.t||g.y>l.b-10)continue;i.fillStyle="rgba(6, 10, 18, 0.7)",i.fillRect(g.x-7,g.y-22,14,22),i.fillStyle=h.hunting?"#ff6a4a":ss;const x=h.hunting?1:h.sure;i.fillRect(g.x-2.5,g.y-6-13*x,5,13*x),i.fillRect(g.x-2.5,g.y-4,5,3)}if(t.mark){const h=oa(t.mark,t.camera,r,s);if(h.ahead){i.strokeStyle="#8fd0ff",i.lineWidth=2;for(const[g,x]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.beginPath(),i.moveTo(h.x+g*15,h.y+x*8),i.lineTo(h.x+g*15,h.y+x*15),i.lineTo(h.x+g*8,h.y+x*15),i.stroke()}}if(t.ledge){const h=oa(t.ledge,t.camera,r,s);if(h.ahead){const g=t.calm?12:12+Math.sin(t.time*6)*1.5;i.lineWidth=5,i.strokeStyle="rgba(6, 10, 18, 0.6)",i.beginPath(),i.arc(h.x,h.y,g,0,Math.PI*2),i.stroke(),i.lineWidth=2.5,i.strokeStyle=ss,i.stroke(),i.fillStyle=ss,i.beginPath(),i.arc(h.x,h.y,3,0,Math.PI*2),i.fill()}}if(t.dial){const h=oa(t.dial.at,t.camera,r,s),g=Math.max(v.l+10,Math.min(v.r-10,h.ahead?h.x:(v.l+v.r)/2)),x=Math.max(v.t+24,Math.min(v.b-56,h.y));i.lineWidth=7,i.strokeStyle="rgba(6, 10, 18, 0.75)",i.beginPath(),i.arc(g,x,24,0,Math.PI*2),i.stroke(),i.strokeStyle=ss,i.beginPath(),i.arc(g,x,24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.02,t.dial.charge)),i.stroke(),pv(i,t.dial.words,g,x+44,l)}i.restore()}const h3=`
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
}`,d3=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,lo=class lo{constructor(e){this.count=0,this.geometry=new Gt,this.uniforms={uScale:{value:600}},this.capacity=e,this.data=new Float32Array(e*lo.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new fn(this.positions,3).setUsage(Af)),this.geometry.setAttribute("aColor",new fn(this.colors,4).setUsage(Af)),this.geometry.setAttribute("aSize",new fn(this.sizes,1).setUsage(Af)),this.material=new cn({vertexShader:h3,fragmentShader:d3,uniforms:this.uniforms,blending:fi,depthWrite:!1,transparent:!0}),this.points=new my(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*lo.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,c,l,f,d=0){for(let u=0;u<r;u+=1){const p=Math.random()*Math.PI*2,m=Math.random()*2-1,y=Math.sqrt(1-m*m),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*y*v,vy:m*v*.6+s*.2,vz:Math.sin(p)*y*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:c,g:l,b:f,lift:d,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=lo.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const d=this.count*s;if(d!==a)for(let u=0;u<s;u+=1)r[a+u]=r[d+u];continue}const c=Math.max(0,1-r[a+13]*e);r[a+3]*=c,r[a+4]=r[a+4]*c+r[a+12]*e,r[a+5]*=c,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const l=r[a+6]/r[a+7],f=Math.min(1,l*2.5)*Math.min(1,(1-l)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=f,this.sizes[o]=r[a+8]*(.6+.4*l),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};lo.STRIDE=14;let tp=lo;const np=8.6,ip=15.5,p3=31,$y=48,mv=23,m3=9.2,gv=19,g3=.24,Ky=1.1,v3=40,_3=.35,vv=.5,x3=1.35;class y3{constructor(e){this.city=e,this.body={position:new U,velocity:new U,radius:.45,height:1.9,grounded:!0},this.motion="ground",this.facing=Math.PI,this.bank=0,this.dive=0,this.rolling=0,this.rollWait=0,this.aim=null,this.hooked=null,this.heading=0,this.speed=0,this.airTime=0,this.jumpAsked=0,this.grappleWait=0,this.reelTime=0,this.reelTo=new U,this.toward=new U,this.rollX=0,this.rollZ=0,this.mantleWait=0}reset(e,t,i){this.body.position.set(e,t,i),this.body.velocity.set(0,0,0),this.body.grounded=!0,this.motion="ground",this.facing=Math.PI,this.bank=0,this.dive=0,this.rolling=0,this.rollWait=0,this.aim=null,this.hooked=null,this.airTime=0,this.jumpAsked=0,this.grappleWait=0,this.mantleWait=0}seek(e,t){const i=this.body.position,r=e.position;e.getWorldDirection(this.toward);const s=this.toward,o=[];for(const a of this.city.ledges){const c=a.x-i.x,l=a.y-i.y,f=a.z-i.z,d=Math.hypot(c,l,f);if(d>$y||d<4||l<-14||a.y<this.city.uniforms.gas.value+.5||c*a.nx+f*a.nz>-.2)continue;const u=a.x-r.x,p=a.y-r.y,m=a.z-r.z,y=Math.acos(At((u*s.x+p*s.y+m*s.z)/(Math.hypot(u,p,m)||1),-1,1));if(y>t||t>vv&&l<1.5)continue;const v=y*60+d*.18-At(l,-6,14)*.35;(o.length<6||v<o[o.length-1].score)&&(o.push({ledge:a,score:v}),o.sort((h,g)=>h.score-g.score),o.length>6&&o.pop())}this.aim=null;for(const{ledge:a}of o)if(this.city.solids.clear(i.x,i.y+1.5,i.z,a.x+a.nx*.75,a.y+.25,a.z+a.nz*.75)>=1){this.aim=a;return}}update(e,t,i,r,s,o,a){const{body:c}=this,l=c.velocity,f=c.position,d=-Math.sin(i)*t.move.y+Math.cos(i)*t.move.x,u=-Math.cos(i)*t.move.y-Math.sin(i)*t.move.x,p=Math.hypot(d,u);if(this.jumpAsked=t.pressed("jump")?.14:Math.max(0,this.jumpAsked-e),this.grappleWait=Math.max(0,this.grappleWait-e),this.rollWait=Math.max(0,this.rollWait-e),this.mantleWait=Math.max(0,this.mantleWait-e),this.motion!=="reel"&&(this.seek(s,vv),!this.aim&&!c.grounded&&this.seek(s,x3),t.pressed("secondary")&&this.grappleWait<=0&&(this.aim?this.fire(this.aim,a):(this.grappleWait=.2,a.missed()))),this.motion==="reel"){this.reel(e,t,a);return}if(t.pressed("dash")&&this.rollWait<=0&&(this.rollWait=Ky,this.rolling=g3,this.rollX=p>.2?d/p:Math.sin(this.facing),this.rollZ=p>.2?u/p:Math.cos(this.facing),this.motion==="glide"&&(this.motion="air"),a.rolled()),this.rolling>0)this.rolling-=e,l.x=this.rollX*gv,l.z=this.rollZ*gv,c.grounded||(l.y=Math.max(l.y,-1)),this.rolling<=0&&(l.x*=.5,l.z*=.5);else if(this.motion==="glide")this.glide(e,t,i,r),t.held("jump")||(this.motion="air");else{const v=np*o,h=1-Math.exp(-e*(c.grounded?11:3.2)),g=Math.hypot(l.x,l.z),x=c.grounded?v:Math.max(v,Math.min(g,24));(c.grounded||p>.1)&&(l.x+=(d*x-l.x)*h,l.z+=(u*x-l.z)*h),p>.15&&(this.facing+=hs(this.facing,Math.atan2(d,u))*(1-Math.exp(-e*13)))}this.jumpAsked>0&&(c.grounded||this.airTime<.13&&l.y<=0)?(this.jumpAsked=0,this.airTime=1,l.y=m3,c.grounded=!1,a.jumped()):!c.grounded&&this.motion!=="glide"&&this.rolling<=0&&t.held("jump")&&l.y<1.5&&this.airTime>.1&&(this.motion="glide",this.speed=Math.max(9,Math.hypot(l.x,l.z)),this.heading=Math.hypot(l.x,l.z)>2?Math.atan2(l.x,l.z):this.facing,a.opened()),this.motion!=="glide"&&this.rolling<=0&&(l.y=Math.max(-46,l.y-mv*e)),this.bounds(e);const m=!c.grounded,y=this.city.solids.move(c,e);c.grounded?(m&&this.airTime>.12&&a.landed(y.landed),this.motion="ground",this.airTime=0,this.dive=0):(this.airTime+=e,this.motion==="ground"&&(this.motion="air"),y.wall&&(this.motion==="glide"&&(this.speed=Math.min(this.speed,Math.max(5,Math.hypot(l.x,l.z))),this.speed<6&&(this.motion="air")),(d*-y.wall.nx+u*-y.wall.nz>.25||this.motion==="glide")&&this.mantleWait<=0&&y.wall.rise>.2&&y.wall.rise<2.6&&l.y<6&&(this.mantleWait=.45,this.motion="air",l.y=Math.sqrt(2*mv*(y.wall.rise+.45)),l.x=-y.wall.nx*3.5,l.z=-y.wall.nz*3.5,this.facing=Math.atan2(-y.wall.nx,-y.wall.nz)))),this.motion!=="glide"&&(this.bank*=Math.max(0,1-e*6)),f.y=Math.max(0,f.y)}glide(e,t,i,r){const s=this.body.velocity,o=t.move.x,a=Math.atan2(-Math.sin(i),-Math.cos(i))-o*.95,c=hs(this.heading,a),l=At(c*2.6,-1.9,1.9);this.heading+=l*e,this.bank+=(At(l/1.4,-1,1)-this.bank)*(1-Math.exp(-e*6));const f=At((r-.34)/.6,0,1),d=At((-.02-r)/.4,0,1);this.dive+=(f-this.dive)*(1-Math.exp(-e*5));const u=t.move.y<-.3?.62:1,p=(ip+(p3-ip)*f-d*5.5)*u;this.speed+=(p-this.speed)*(1-Math.exp(-e*(p>this.speed?1.5:.62)));const m=At((this.speed-12.5)/12,0,1),y=-2.5-f*14+d*m*15-(u<1?1.4:0);s.y+=(y-s.y)*(1-Math.exp(-e*(s.y<y?5:3.2))),s.x=Math.sin(this.heading)*this.speed,s.z=Math.cos(this.heading)*this.speed,this.facing+=hs(this.facing,this.heading)*(1-Math.exp(-e*10))}fire(e,t){this.hooked=e,this.motion="reel",this.reelTime=0,this.rolling=0,this.body.grounded=!1,this.reelTo.set(e.x+e.nx*.75,e.y+.5,e.z+e.nz*.75),t.fired(e)}reel(e,t,i){const r=this.body.position,s=this.body.velocity,o=this.hooked;if(!o){this.motion="air";return}this.reelTime+=e,this.toward.copy(this.reelTo).sub(r);const a=this.toward.length();this.toward.multiplyScalar(1/Math.max(.001,a));const c=At((this.reelTime-.09)/.28,0,1),l=6+(v3-6)*c*c;if(this.facing+=hs(this.facing,Math.atan2(-o.nx,-o.nz))*(1-Math.exp(-e*12)),t.pressed("dash")){s.copy(this.toward).multiplyScalar(l*.6),this.release();return}if(a>l*e+.05&&this.reelTime<3.2){s.copy(this.toward).multiplyScalar(l),r.addScaledVector(s,e);return}r.copy(this.reelTo);const f=t.held("jump");s.set(-o.nx*(f?13:5),f?17:5.2,-o.nz*(f?13:5)),this.release(),this.airTime=.2,i.caught(f)}release(){this.hooked=null,this.motion="air",this.airTime=.2,this.grappleWait=_3}bounds(e){const t=this.body.position,i=this.body.velocity,r=60*e;t.x>gc&&(i.x-=r),t.x<-gc&&(i.x+=r),t.z>34&&(i.z-=r),t.z<tr(10)-40&&(i.z+=r),t.x=At(t.x,-gc-9,gc+9),t.z=At(t.z,tr(10)-50,44)}}const _v=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }`,xv=725794,M3=new U(-.6,.62,.5).normalize();function S3(n,e,t,i){e.fog=new pm(xv,.0052),e.background=new $e(xv);const r={uTime:{value:0},uPower:{value:0},uFlash:{value:0},uMoon:{value:new U(-.5,.42,-.76).normalize()}},s=new ot(new $n(840,32,20),new cn({uniforms:r,side:bn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; uniform float uTime; uniform float uPower; uniform float uFlash; uniform vec3 uMoon; ${_v}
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
      }`}));s.frustumCulled=!1,s.renderOrder=1,e.add(s);const o=new Jd(11125503,2.7);o.castShadow=!0;const a=n.quality==="high"?2048:1024;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-52,o.shadow.camera.right=52,o.shadow.camera.top=52,o.shadow.camera.bottom=-52,o.shadow.camera.near=10,o.shadow.camera.far=260,o.shadow.bias=-6e-4,o.shadow.normalBias=.06,e.add(o,o.target);const c=new Py(7046320,1844760,1.25);e.add(c);const l={uTime:t.time,uCentre:{value:new xe}},f=(n.quality==="high"?[0,1,2]:[0,2]).map(W=>{const D=new ot(new hr(700,700).rotateX(-Math.PI/2),new cn({uniforms:{...l,uThin:{value:W*.16}},transparent:!0,depthWrite:!1,side:Un,vertexShader:"varying vec2 vAt; varying float vFar; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xz; vec4 m = viewMatrix * w; vFar = length(m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform float uThin; ${_v}
        void main() {
          float a = fbm(vAt * 0.035 + vec2(uTime * 0.05, -uTime * 0.035) + uThin * 9.0);
          float b = fbm(vAt * 0.09 - vec2(uTime * 0.07, uTime * 0.05) + a * 2.0);
          float puff = smoothstep(0.24 + uThin, 0.82, a * 0.6 + b * 0.55);
          vec3 color = mix(vec3(0.04, 0.13, 0.03), vec3(0.24, 0.5, 0.12), puff);
          float fade = exp(-vFar * vFar * 0.000022);
          gl_FragColor = vec4(mix(vec3(0.005, 0.012, 0.024), color, fade), (0.25 + puff * 0.65 - uThin * 0.9) * smoothstep(0.3, 5.0, vFar));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));return D.frustumCulled=!1,D.renderOrder=2+W,e.add(D),D}),d=n.quality==="low"?500:1500,u=new Float32Array(d*6),p=new Float32Array(d*2);for(let W=0;W<d;W+=1){const D=Math.random()*50,X=Math.random()*40,O=Math.random()*50;u.set([D,X,O,D,X,O],W*6),p[W*2+1]=1}const m=new Gt;m.setAttribute("position",new fn(u,3)),m.setAttribute("aEnd",new fn(p,1));const y={uTime:t.time,uEye:{value:new U}},v=new dy(m,new cn({uniforms:y,transparent:!0,depthWrite:!1,blending:fi,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uEye; varying float vFade;
      void main() {
        vec3 fall = vec3(-3.0, -26.0, 1.5);
        vec3 box = vec3(50.0, 40.0, 50.0);
        vec3 p = mod(position + fall * uTime - uEye, box) - box * 0.5 + uEye;
        p -= fall * aEnd * 0.026;
        vec4 m = viewMatrix * vec4(p, 1.0);
        vFade = smoothstep(26.0, 4.0, -m.z) * smoothstep(0.6, 2.5, -m.z);
        gl_Position = projectionMatrix * m;
      }`,fragmentShader:"varying float vFade; void main() { gl_FragColor = vec4(vec3(0.32, 0.4, 0.55) * vFade * 0.3, 1.0); }"}));v.frustumCulled=!1,v.renderOrder=6,e.add(v);const h=new U(i.x+34,172,i.z-150),g=h.distanceTo(i),x=Vy(16772795,0,1.1),M=new ot(new Hi(30,1.3,g,32,1,!0).translate(0,g/2,0),x.material),E=M.geometry.attributes.uv;for(let W=0;W<E.count;W+=1)E.setY(W,1-E.getY(W));M.position.copy(i),M.quaternion.setFromUnitVectors(new U(0,1,0),h.clone().sub(i).normalize()),M.renderOrder=4,M.frustumCulled=!1,e.add(M);const T=new ws({map:XR(n),color:16773316,transparent:!0,opacity:0,blending:fi,depthWrite:!1,side:Un,fog:!1}),_=new ot(new hr(74,74),T);_.position.copy(h),_.renderOrder=4,e.add(_);const S=new ja({map:gl(n),color:16771504,transparent:!0,opacity:0,blending:fi,depthWrite:!1,fog:!1}),C=new Su(S);C.position.copy(i),C.scale.setScalar(12),e.add(C);let b=0,L=14;const H={moon:o,signal:0,flash:0,update(W,D,X,O,P){r.uTime.value=D,r.uPower.value+=(P-r.uPower.value)*Math.min(1,W*.6),L-=W,L<=0&&(L=16+Math.random()*22,n.reducedMotion||(H.flash=1)),H.flash=Math.max(0,H.flash-W*2.2);const F=H.flash*(.6+.4*Math.sin(D*50));r.uFlash.value=F,c.intensity=1.25+F*1.6+P*.25,s.position.copy(X.position),o.target.position.set(Math.round(O.x/2)*2,Math.round(O.y/2)*2,Math.round(O.z/2)*2),o.position.copy(o.target.position).addScaledVector(M3,130),f.forEach((R,N)=>{R.position.set(O.x,t.gas.value+(N-1)*1.3,O.z)}),y.uEye.value.copy(X.position),b+=(H.signal-b)*Math.min(1,W*1.6),x.strength.value=b*.3,T.opacity=b*.75,S.opacity=b*.8,M.visible=b>.01,_.visible=M.visible,C.visible=M.visible,_.quaternion.copy(X.quaternion)}};return H}function w3(n){const e=new mm,t=new $n(20,24,12),i=new Float32Array(t.attributes.position.count*3);for(let a=0;a<t.attributes.position.count;a+=1){const c=Math.min(1,Math.max(0,t.attributes.position.getY(a)/40+.5));i[a*3]=.02+c*.09,i[a*3+1]=.032+c*.13,i[a*3+2]=.04+c*.25}t.setAttribute("color",new fn(i,3)),e.add(new ot(t,new ws({side:bn,vertexColors:!0})));const r=(a,c,l,f,d,u,p)=>{const m=new ws;m.color.setRGB(d,u,p);const y=new ot(new $n(f,12,8),m);y.position.set(a,c,l),e.add(y)};r(-9,10,-13,3,4,5.5,9),r(8,2,13,3,2.4,1.5,.7),r(0,-14,4,5,.1,.5,.05);const s=new sl(n.renderer),o=s.fromScene(e,.05).texture;return s.dispose(),o}const E3=4,T3=4.2,A3=1.1,b3=2.4,R3=2.9,C3=36,aa=3,P3=2.6,ch=4,L3=[.21,.25,.28,1.05],I3=18,N3=.075,D3=.16,U3=.4,F3=.08,yv=1,Mv=1.5,O3=1.5,z3=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function k3(n){const e=new mm,t=new Gn(62,16/9,.1,900);n.renderer.toneMappingExposure=1.25,e.environment=w3(n),e.environmentIntensity=.32;const i=ZR(n,e),r=a3(n,e,i),s=S3(n,e,i.uniforms,r.lamp),o=new tp(n.quality==="low"?700:1800);e.add(o.points);const a=new s3(n,e,i,o),c=new JR(n,e,i,o),l=new QR(n,e,i.solids,o),f=o3(n,e),d=UR(n),u=new y3(i),p=i.start,m=new U,y=new U,v=new U,h=new U,g=new U,x=new U,M=new xe;let E=0,T=.12,_=6,S=0,C=0,b=0,L=1,H=1,W=1,D=0,X=0,O=1,P=0,F=0,R=0,N=0,q=0,j=aa,Ee=0,K=0,ge=0,ye=0,Me=0,Se=0,Be=0,nt=!1,te=!1,_e=!1,pe=!1,J=!1,re=0,ae=!1,ie=0,fe=0,Ue=null;const De=new U;let Ve="keyboard";const Te=G=>{n.reducedMotion||(S=Math.max(S,G))},Ze=G=>At(1.15-G.distanceTo(u.body.position)/55,0,1),k=G=>{const Y=G.x-t.position.x,ve=G.z-t.position.z;return(Y*Math.cos(E)-ve*Math.sin(E))/(Math.hypot(Y,ve)||1)},at=(G,Y)=>d.play(G,Ze(Y),k(Y)),Qe=(G,Y,ve)=>Ve==="touch"?Y:Ve==="gamepad"?ve:G,ht=G=>nt||P>0||u.rolling>0?!1:(O=Math.max(0,O-G*H),P=.9,F=1,d.play("hurt"),Te(.35),!0),Ae={hurt(G,Y,ve){if(!ht(G))return!1;const Le=u.body.position,Je=Math.hypot(Le.x-Y,Le.z-ve)||1;return u.motion==="ground"&&(u.body.velocity.x+=(Le.x-Y)/Je*7,u.body.velocity.z+=(Le.z-ve)/Je*7),o.burst(Le.x,Le.y+1.2,Le.z,10,4,.3,.2,2,.6,.4),!0},sound:at,downed(G,Y){Me+=1,Y&&(Se+=1),D+=Math.round((Y?150:100)*L)}},gt=(G,Y)=>{if(c.pop(G),at("pop",G.at),Be+=1,Y){const ve=u.body.position;ht(D3)&&(R=2.2,d.play("laugh",.8)),u.motion!=="ground"&&u.body.velocity.multiplyScalar(.72),x.copy(ve).sub(G.at).normalize(),u.body.velocity.addScaledVector(x,3)}else D+=Math.round(25*L);a.gas(G.at,5,Ae)},He={jumped(){d.play("jump")},landed(G){const Y=u.body.position;if(d.play("land",At(G/20,.25,1)),G>9){Te(At(G/90,.08,.3)),o.burst(Y.x,Y.y+.15,Y.z,14,3.5,.5,.35,.16,.18,.22);const ve=a.within(Y,2.4);ve&&(a.hit(ve,2,Y.x,Y.z,Ae),Te(.25))}},opened(){d.play("cape")},fired(){d.play("grapple")},caught(G){if(d.play("catch"),G){d.play("vault");const Y=u.body.position;o.burst(Y.x,Y.y,Y.z,18,5,.45,.3,.25,.32,.45)}},missed(){d.play("empty")},rolled(){d.play("gust")}},je=()=>{t.getWorldDirection(g),Ue=null;let G=.2;const Y=u.body.position,ve=(Le,Je,ct,et)=>{const Mt=Math.hypot(Le.x-Y.x,Le.y+Je-Y.y,Le.z-Y.z);if(Mt>C3||Mt<1.5)return;x.set(Le.x,Le.y+Je,Le.z).sub(t.position).normalize();const qt=Math.acos(At(x.dot(g),-1,1))-et+Mt*.0012;qt>=G||i.solids.clear(Y.x,Y.y+1.5,Y.z,Le.x,Le.y+Je,Le.z)<.99||(G=qt,Ue=ct,De.set(Le.x,Le.y+Je,Le.z))};for(const Le of a.list)a.awake(Le)&&ve(Le.body.position,1.2,Le,.05);for(const Le of c.list)Le.popped||ve(Le.at,0,Le,0)},I=()=>{if(q>0)return;const G=u.body.position,Y=u.motion==="reel"?null:a.within(G,R3);if(Y){N=1,q=.36;const Le=Y.body.position;u.facing=Math.atan2(Le.x-G.x,Le.z-G.z);const Je=Math.hypot(Le.x-G.x,Le.z-G.z)||1;Je>1.2&&(u.body.velocity.x+=(Le.x-G.x)/Je*6,u.body.velocity.z+=(Le.z-G.z)/Je*6),d.play("swing"),a.hit(Y,1,G.x,G.z,Ae),Te(.12);return}if(j<=0){d.play("empty"),q=.15;return}j-=1,N=1,q=.26,d.play("throw"),v.set(G.x,G.y+1.5,G.z),Ue?x.copy(De):(t.getWorldDirection(g),x.copy(t.position).addScaledVector(g,40)),u.motion==="ground"&&(u.facing=Math.atan2(x.x-G.x,x.z-G.z));const ve=Ue===null?null:"home"in Ue?Ue.at:De.clone();l.throw(v,x,ve)},w=G=>{for(const ve of a.list){if(!a.awake(ve))continue;const Le=ve.body.position;if(Math.hypot(G.x-Le.x,G.z-Le.z)<.75&&G.y>Le.y-.1&&G.y<Le.y+2.2)return a.hit(ve,1,G.x,G.z,Ae),!0}const Y=c.touching(G.x,G.y,G.z,.2);return Y?(gt(Y,!1),!0):!1},Z=G=>r.breakers.filter(Y=>Y.district===G&&!Y.thrown).length,me=G=>{G.thrown=!0,G.charge=1,O=Math.min(1,O+F3),D+=Math.round(150*L),d.play("switch"),o.burst(G.at.x,G.at.y+1.6,G.at.z-.4,26,6,.6,.16,1.2,1.9,2.6,-9);const Y=Z(G.district);n.hud.say(Y>0?`Breaker closed. ${Y} more in ${Ys[G.district]}.`:`The breakers are closed. Crank the generator in ${Ys[G.district]}.`,4)},he=G=>{const Y=r.generators[G];if(Y.running=!0,Y.charge=1,K+=1,i.power(G),O=Math.min(1,O+U3),j=aa,ge=I3,ae=!1,D+=Math.round(500*L),d.play("ignite"),Te(.3),o.burst(Y.roof.x,Y.roof.y+2,Y.roof.z,90,11,1.1,.24,2.4,1.6,.6,-6),K===r.generators.length)i.power(3),s.signal=1,d.play("signal"),n.hud.say("All three districts have light. The Joker is letting all his gas go. Get to the Bat-Signal on the GCPD tower.",7);else{const ve=r.generators.findIndex(Le=>!Le.running);n.hud.say(`${Ys[G]} has light, and its fans push the gas down. Next: ${Ys[ve]}.`,6)}},Re=(G,Y)=>{const ve=u.body.position,Le=u.body.velocity;if(x.set(ve.x,ve.y+1.55,ve.z),nt&&!te&&(x.y=Math.max(x.y,i.uniforms.gas.value+16)),Y)m.copy(x);else{const hn=1-Math.exp(-G*(u.motion==="reel"?11:16));m.x+=(x.x-m.x)*hn,m.z+=(x.z-m.z)*hn,m.y+=(x.y-m.y)*(1-Math.exp(-G*(u.motion==="ground"?9:14)))}const Je=Le.length(),ct=u.motion==="glide"||u.motion==="reel",et=ct?7.6:5.4,Mt=T<0?T*.3:T,qt=n.reducedMotion?0:R*.05,Qt=E+Math.sin(C*3.1)*qt,Et=Math.cos(Mt),$t=ct?0:.55,sn=Math.sin(Qt)*Et*et+Math.cos(Qt)*$t,It=Math.sin(Mt)*et+.35,_n=Math.cos(Qt)*Et*et-Math.sin(Qt)*$t,Wi=i.solids.clear(m.x,m.y,m.z,m.x+sn,m.y+It,m.z+_n,.28);_=Y||Wi<_?Wi:_+(Wi-_)*(1-Math.exp(-G*5)),t.position.set(m.x+sn*_,m.y+It*_,m.z+_n*_),S>.002&&(t.position.x+=(Math.random()-.5)*S,t.position.y+=(Math.random()-.5)*S,S*=Math.max(0,1-G*8)),t.rotation.set(-T+.02,Qt,(n.reducedMotion?0:u.bank*.09)+Math.sin(C*2.3)*qt*.8,"YXZ");const Qr=(t.aspect<.8?74:62)+(n.reducedMotion?0:At((Je-12)/24,0,1)*15);Math.abs(Qr-t.fov)>.02&&(t.fov+=(Qr-t.fov)*(Y?1:1-Math.exp(-G*4)),t.updateProjectionMatrix()),t.updateMatrixWorld(!0)},Ie=G=>{const Y=u.body.position,ve=u.body.velocity,Le=Math.hypot(ve.x,ve.z);F=Math.max(0,F-G*2.4),R=Math.max(0,R-G),N=Math.max(0,N-G*4.2);let Je=u.motion;if(nt&&!te?Je="down":pe&&(Je="crank"),f.group.position.copy(Y),f.group.rotation.y=u.facing,f.update(G,{mode:Je,run:u.motion==="ground"?At(Le/np,0,1):0,bank:u.bank,dive:u.dive,rising:ve.y>0,dash:u.rolling>0,strike:N,hurt:F,time:C}),u.hooked?f.line(h.set(u.hooked.x,u.hooked.y,u.hooked.z)):f.line(null),f.shade(i.solids.floor(Y.x,Y.z,Y.y+.3)),u.motion!=="ground"&&ve.length()>15&&!nt)for(let et=0;et<2;et+=1){const Mt=2+Math.random()*3,qt=Math.random()*Math.PI*2;o.emit({x:Y.x+Math.cos(qt)*Mt+ve.x*.25,y:Y.y+1+Math.sin(qt)*Mt+ve.y*.25,z:Y.z+Math.cos(qt+1)*Mt+ve.z*.25,vx:0,vy:0,vz:0,life:.4,size:.07,r:.35,g:.42,b:.6})}for(const et of r.generators)(et.running||et.charge>.05)&&Math.random()<G*(et.running?5:30)&&o.emit({x:et.roof.x+1+(Math.random()-.5),y:et.roof.y+1.8,z:et.roof.z+(Math.random()-.5)*1.6,vx:(Math.random()-.5)*5,vy:3+Math.random()*3,vz:(Math.random()-.5)*5,life:.7,size:.12,r:2.4,g:1.5,b:.5,lift:-12});if(Math.random()<G*14){const et=Math.random()*Math.PI*2,Mt=6+Math.random()*26;o.emit({x:Y.x+Math.cos(et)*Mt,y:i.uniforms.gas.value+.5,z:Y.z+Math.sin(et)*Mt,vx:.4,vy:1.1,vz:.2,life:3.4,size:1.6,r:.05,g:.13,b:.03})}i.update(G,C),c.update(C),r.update(G,C,s.signal,Y);const ct=s.flash;s.update(G,C,t,Y,K/3),s.flash>ct+.5&&d.play("thunder",.8),n.renderer.getDrawingBufferSize(M),o.update(G,M.y,t.fov)},ce=G=>{const Y=u.body.position;let ve=0;for(const ct of a.list)a.hunting(ct)&&(ve=Math.max(ve,At(1.4-ct.body.position.distanceTo(Y)/34,0,1)));let Le=0;for(const ct of r.generators)ct.running&&(Le=Math.max(Le,At(1-Math.hypot(ct.roof.x-Y.x,ct.roof.y-Y.y,ct.roof.z-Y.z)/24,0,1)));const Je=u.motion==="ground"||nt?0:At(u.body.velocity.length()/34,0,1);d.update(G,{air:Je,danger:nt?0:ve,power:K/3,gas:At(1-(Y.y-i.uniforms.gas.value)/14,0,1),hum:Le})},ue=()=>[{label:"Time",value:z3(b)},{label:"Districts lit",value:`${K} of 3`},{label:"Goons downed",value:String(Me)},{label:"Taken unseen",value:String(Se)},{label:"Balloons burst",value:String(Be)}],be=(G,Y,ve)=>{nt||(nt=!0,O=0,d.crank(0),d.play(ve),ve!=="lose"&&d.play("lose"),u.release(),n.end({won:!1,title:G,reason:Y,results:ue()}))},z=G=>{if(fe-=G,ie>3||fe>0||K>0)return;const Y=[`The gas is climbing. Aim at a ledge and use the line: ${Qe("right mouse or G","Grapple","left trigger")}.`,`Jump off a roof and hold ${Qe("Space","Jump","A")} to glide. Look down to dive, up to climb.`,`Hold ${Qe("Space","Jump","A")} as the line pulls you in and you vault high over the ledge.`,`${Qe("Left mouse or F","Strike","Right trigger")} strikes up close and throws a batarang from afar. Burst balloons beside goons.`];n.hud.say(Y[ie],6.5),ie+=1,fe=9};let le=null;const se=new xe;let Ne="";const Ce=G=>{if(n.quality==="low"){G.render(e,t);return}if(G.getDrawingBufferSize(se),!le){const ve=new zn(se.x,se.y,{type:On,samples:n.quality==="high"?4:0});le=new CR(G,ve),le.addPass(new PR(e,t)),le.addPass(new Po(new xe(se.x/2,se.y/2),.55,.65,.85)),le.addPass(new IR)}const Y=`${se.x}x${se.y}`;Y!==Ne&&(Ne=Y,le.setSize(se.x,se.y)),le.render()},B=r.generators.map(G=>({at:new U(G.roof.x,G.roof.y+3.6,G.roof.z),kind:"generator"})),ee=r.breakers.map(G=>({at:new U(G.at.x,G.at.y+2.6,G.at.z),kind:"breaker"})),de=[],$={at:r.lamp.clone().add(new U(0,2,0)),kind:"signal"},we={scene:e,camera:t,render:Ce,player:u,city:i,machines:r,goons:a,balloons:c,start(G){const Y=G.difficulty==="knight";L=Y?1.25:1,H=Y?1.35:1,W=Y?1.2:1,i.reset(),r.reset(),a.reset(),c.reset(),l.clear(),o.clear(),s.signal=0,i.uniforms.gas.value=ch,u.reset(p.x,p.y,p.z+5),E=0,T=.12,b=0,D=0,X=0,O=1,P=0,F=0,R=0,N=0,q=0,S=0,j=aa,Ee=0,K=0,ge=0,ye=0,Me=0,Se=0,Be=0,nt=!1,te=!1,_e=!1,pe=!1,J=!1,ae=!1,ie=0,fe=6,Ue=null,d.crank(0),Re(0,!0),n.hud.say("Gotham is dark and the Joker is laughing. Close the two breakers in the Narrows, then crank the generator.",6)},update(G,Y){if(nt)return;Ve=Y.device,C+=G,b+=G,P=Math.max(0,P-G),q=Math.max(0,q-G);const ve=u.body.position,Le=u.body.velocity;E-=Y.look.x,T=At(T-Y.look.y,-.85,1.15);let Je=-1;r.generators.forEach((tt,Xi)=>{!tt.running&&Math.hypot(tt.roof.x-ve.x,tt.roof.z-ve.z)<T3&&Math.abs(ve.y-tt.roof.y)<2.6&&(Je=Xi)});const ct=Je>=0&&Z(Je)===0;if(_e=ct&&Y.held("use")&&u.motion==="ground"&&u.rolling<=0&&F<.5,Je>=0){const tt=r.generators[Je];_e&&(tt.charge=Math.min(1,tt.charge+G/E3),Le.x*=Math.max(0,1-G*14),Le.z*=Math.max(0,1-G*14),u.facing+=hs(u.facing,Math.atan2(tt.roof.x-ve.x,tt.roof.z-ve.z))*Math.min(1,G*10),!J&&tt.charge>.2&&(J=!0,a.alarm(tt.roof,Ae)),tt.charge>=1&&(he(Je),_e=!1,J=!1))}else J=!1;r.generators.forEach((tt,Xi)=>{!tt.running&&!(_e&&Xi===Je)&&(tt.charge=Math.max(0,tt.charge-G*.14))});let et=null;for(const tt of r.breakers)!tt.thrown&&tt.at.distanceTo(ve)<b3&&(et=tt);const Mt=et!==null&&Y.held("use")&&u.motion==="ground"&&u.rolling<=0&&F<.5;for(const tt of r.breakers)!tt.thrown&&!(Mt&&tt===et)&&(tt.charge=Math.max(0,tt.charge-G*2));if(et&&Mt&&(et.charge=Math.min(1,et.charge+G/A3),Le.x*=Math.max(0,1-G*14),Le.z*=Math.max(0,1-G*14),u.facing+=hs(u.facing,Math.PI)*Math.min(1,G*10),et.charge>=1&&(me(et),et=null)),d.crank(_e?r.generators[Je].charge+.02:et&&Mt?et.charge*.5+.02:0),pe=_e||et!==null&&Mt,u.update(G,Y,E,T,t,pe?0:R>0?.75:1,He),u.motion==="ground"&&Math.hypot(Le.x,Le.z)>2&&(re-=G*Math.hypot(Le.x,Le.z),re<=0&&(re=2.5,d.play("step"))),Re(G,!1),j<aa?(Ee+=G,Ee>=P3&&(Ee=0,j+=1)):Ee=0,je(),Y.pressed("primary")&&!pe&&I(),l.update(G,w),u.motion==="glide"||u.motion==="air"&&Le.length()>12){const tt=a.within(ve,1.5);tt&&(a.hit(tt,2,ve.x-Le.x,ve.z-Le.z,Ae),Te(.25),Le.multiplyScalar(.6),Le.y=5,u.motion="air",N=1)}const qt={position:ve,velocity:Le,grounded:u.body.grounded};a.update(G,C,qt,L,1,Ae);const Qt=c.touching(ve.x,ve.y+1,ve.z,.65);Qt&&gt(Qt,!0);const Et=i.uniforms.gas,$t=Math.min(ge,G*5);ge-=$t,Et.value=Math.max(ch,Et.value-$t),$t<=0&&(Et.value+=L3[K]*W*G);const sn=Et.value-(ve.y+.7);ye=At(ye+(sn>0?G*2:-G*1.5),0,1),sn>0&&!nt&&(O=Math.max(0,O-N3*H*(1+At(sn/6,0,2))*G)),!ae&&K<3&&ve.y-Et.value<5&&u.motion==="ground"&&(ae=!0,d.play("warn"),n.hud.say("The laughing gas is almost at your feet. Get higher.",4));const It=r.generators.findIndex(tt=>!tt.running);de.length=0,It<0?de.push($):Z(It)===0?de.push(B[It]):r.breakers.forEach((tt,Xi)=>{tt.district===It&&!tt.thrown&&de.push(ee[Xi])});const _n=de.reduce((tt,Xi)=>Math.min(tt,Xi.at.distanceTo(ve)),120),Wi=r.breakers.filter(tt=>tt.thrown).length,Qr=r.breakers.length*yv+r.generators.length*Mv+O3;X=Math.max(X,Math.min(.99,(Wi*yv+K*Mv+(1-_n/120)*.6)/Qr)),z(G),K===3&&Math.hypot(r.lamp.x-ve.x,r.lamp.z-ve.z)<5&&Math.abs(ve.y-i.signal.y)<4&&(te=!0,nt=!0,X=1,D+=Math.round((1e3+Math.max(0,480-b)*4+O*500)*L),d.crank(0),d.play("win")),Ie(G),ce(G);const hn=n.hud,Oo=It>=0?Z(It):0;hn.objective(It<0?"Reach the Bat-Signal":Oo>0?`${Ys[It]}: close ${Oo} breaker${Oo>1?"s":""}`:`${Ys[It]}: crank the generator`),hn.meter("health","Health",O),hn.meter("gas","Gas",At(1-(ve.y-Et.value)/30,0,1)),hn.counter("batarangs","Batarangs",String(j)),hn.counter("lit","Districts lit",`${K}/3`),hn.counter("score","Score",String(D));const vl={camera:t,from:ve,markers:de,ledge:u.aim&&u.motion!=="reel"?h.set(u.aim.x,u.aim.y,u.aim.z):null,mark:Ue?De:null,eyes:a.list.filter(tt=>a.awake(tt)&&(tt.notice>.05||a.hunting(tt))&&tt.body.position.distanceTo(ve)<45).map(tt=>({at:y.set(tt.body.position.x,tt.body.position.y+2.4,tt.body.position.z).clone(),sure:tt.notice,hunting:a.hunting(tt)})),dial:et?{at:y.copy(et.at).setY(et.at.y+2.4).clone(),charge:et.charge,words:Qe("Hold E to close the breaker","Hold Power","Hold X to close the breaker")}:Je<0?null:ct?{at:B[Je].at,charge:r.generators[Je].charge,words:Qe("Hold E to crank","Hold Power","Hold X to crank")}:{at:B[Je].at,charge:0,words:`Close ${Z(Je)} breaker${Z(Je)>1?"s":""} first`},health:O,hurt:F,gas:ye,time:C,calm:n.reducedMotion};f3(hn.canvas,hn.layout(),vl),te?n.end({won:!0,title:"Gotham has its lights back",reason:"Three districts burn bright again, and the Bat-Signal is on the clouds for everyone to see.",results:ue()}):ve.y<1.6?be("The street took you","You fell between the towers. Keep a ledge in reach, or open the cape before you need it.","fall"):O<=0&&be(ye>.4?"The last laugh":"The Joker wins the night",ye>.4?"The laughing gas climbed over you. Keep moving up, and light a district to drive it down.":"His goons and his balloons wore you down before the lights came back.","lose")},idle(G){C+=G,_e=!1,pe=!1,E+=G*.06,T+=(.1-T)*Math.min(1,G),u.aim=null,!u.body.grounded&&!(nt&&u.body.position.y<3)?(u.motion="air",u.body.velocity.x*=Math.max(0,1-G*3),u.body.velocity.z*=Math.max(0,1-G*3),u.body.velocity.y-=22*G,i.solids.move(u.body,G),u.body.position.y<0&&(u.body.position.y=0,u.body.grounded=!0)):(u.motion="ground",u.body.velocity.set(0,0,0)),Re(G,!1),a.update(G,C,{position:x.set(0,-200,0).clone(),velocity:u.body.velocity,grounded:!0},1,0,Ae),l.update(G,()=>!1),Ie(G),ce(G),u3(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(D)),progress:X,health:O,stats:{runSpeed:np,glideSpeed:ip,grappleRange:$y,maxBatarangs:aa,batarangs:j,blowDamage:1,rollCooldown:Ky,hitsToFall:Math.ceil(1/(.17*H)),districtsLit:K}}}};return i.uniforms.gas.value=ch,u.reset(p.x,p.y+.75,p.z-p.hd+.2),E=.55,T=.1,Re(0,!0),we}const B3={title:"Gotham Blackout",tagline:"Three generators. One signal. No light but yours.",briefing:"The Joker has cut the power and laughing gas is climbing the towers. Glide and grapple across the roofs, close the breakers and restart the generator in each of three districts, then reach the Bat-Signal. Do not touch his balloons, and do not fall.",theme:{accent:"#ffd15c",ink:"#eef2fa",surface:"#0a0f1a"},actions:{primary:"Strike",secondary:"Grapple",jump:"Jump",dash:"Roll",use:"Power"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"vigilante",label:"Vigilante"},{id:"knight",label:"Dark Knight"}]}],setup:k3},H3=["primary","secondary","jump","dash","use"],Sv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],wv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},xc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},G3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},uh=56,V3=.16;class W3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,c=Math.min(a,uh);this.stickVector={x:s/a*(c/uh),y:-o/a*(c/uh)};const l=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-l.left,y:this.stickOrigin.y-l.top,dx:s/a*c,dy:o/a*c})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var u,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)xc[m]&&a.add(xc[m]);for(const m of this.tapped)xc[m]&&a.add(xc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let c=[];try{typeof navigator.getGamepads=="function"&&(c=navigator.getGamepads())}catch{}let l=!1;for(const m of c){if(!m||!m.connected)continue;const y=E=>Math.abs(m.axes[E]??0)>V3?m.axes[E]:0,v=y(0),h=y(1),g=y(2),x=y(3);let M=v!==0||h!==0||g!==0||x!==0;i+=v,r-=h,s+=g*2.6*e,o-=x*1.8*e;for(const[E,T]of Object.entries(G3))(u=m.buttons[Number(E)])!=null&&u.pressed&&(a.add(T),M=!0);(p=m.buttons[9])!=null&&p.pressed&&(l=!0),M&&(this.device="gamepad")}l&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=l;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const X3=[],fh={items:X3},Ev=fh==null?void 0:fh.items,Rm=(Array.isArray(Ev)?Ev:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),q3=new Set(Rm.map(n=>n.id)),Tv=Rm.some(n=>n.kind==="coin"),yc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},Y3={low:1,medium:1.5,high:2},$3={low:1e6,medium:16e5,high:16e5},rp=new Set,In=n=>(n&&rp.size<4e3&&rp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...rp],writable:!1,configurable:!1});function ze(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function K3(n,e){var Ce;await MM();let t={...yc},i={},r=0;try{const B=JSON.parse(Mn.loadSaved()||"{}");if(B&&typeof B=="object"){const ee=B.settings||{};t={volume:typeof ee.volume=="number"?Math.min(1,Math.max(0,ee.volume)):yc.volume,sensitivity:typeof ee.sensitivity=="number"?Math.min(3,Math.max(.2,ee.sensitivity)):yc.sensitivity,invertY:ee.invertY===!0,quality:["low","medium","high"].includes(ee.quality)?ee.quality:yc.quality,reducedMotion:typeof ee.reducedMotion=="boolean"?ee.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>Mn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),c=o.has("still"),l=ze("canvas",{id:"toki-view",tabindex:0}),f=ze("canvas",{id:"toki-hud-canvas"}),d=ze("div",{class:"toki-objective"}),u=ze("div",{class:"toki-meters"}),p=ze("div",{class:"toki-counters"}),m=ze("div",{class:"toki-say",role:"status"}),y=ze("div",{class:"toki-crosshair",hidden:!0}),v=ze("div",{class:"toki-say-room"},[m]),h=ze("div",{id:"toki-hud"},[d,u,p,v,y]),g=ze("div",{class:"toki-safe"}),x=ze("div",{class:"toki-stick",hidden:!0},[ze("div",{class:"toki-knob"})]),M=ze("div",{class:"toki-touch-buttons",hidden:!0}),E=ze("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Te()}),T=ze("div",{id:"toki-screen",hidden:!0}),_=ze("div",{id:"toki-shell"},[l,f,h,x,M,E,T,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new wR({canvas:l,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Gx,S.toneMapping=Wu,S.info.autoReset=!1;let C=1,b=0,L=!1;const H=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ee=Math.sqrt($3[t.quality]/B),de=Math.min(window.devicePixelRatio||1,Y3[t.quality],ee)*C;Math.abs(de-S.getPixelRatio())>.01&&S.setPixelRatio(de)};H();const W=new AudioContext,D=W.createGain(),X=W.createAnalyser();X.fftSize=512,D.gain.value=t.volume,D.connect(X),X.connect(W.destination);const O=new Float32Array(X.fftSize);let P=0;const F=new Map,R=new Map;let N=0,q=null,j=!1;const Ee=[],K=()=>{const B=_.getBoundingClientRect(),ee=e.clientWidth||1,de=e.clientHeight||1,$=It=>{const _n=It.getBoundingClientRect();return _n.width<1||_n.height<1?null:Object.freeze({left:Math.floor(_n.left-B.left),top:Math.floor(_n.top-B.top),right:Math.ceil(_n.right-B.left),bottom:Math.ceil(_n.bottom-B.top)})},we=window.getComputedStyle(g),G=It=>Math.max(0,Math.round(parseFloat(It)||0)),Y=Object.freeze({top:G(we.paddingTop),right:G(we.paddingRight),bottom:G(we.paddingBottom),left:G(we.paddingLeft)}),ve=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Le=$(d),Je=$(u),ct=$(p),et=$(v),Mt=$(M),qt=$(E);let Qt=Y.left,Et=Y.top,$t=ee-Y.right,sn=de-Y.bottom;for(const It of[Le,qt,ct,Je,et])It&&(It.top+It.bottom<de?Et=Math.max(Et,It.bottom):sn=Math.min(sn,It.top));return Mt&&Mt.top<sn&&Mt.bottom>Et&&((Mt.left-Qt)*(sn-Et)>=($t-Qt)*(Mt.top-Et)?$t=Math.min($t,Mt.left):sn=Mt.top),$t=Math.max(Qt,$t),sn=Math.max(Et,sn),Object.freeze({width:ee,height:de,shape:ve==="upright"||ve==="short"?ve:"wide",touch:!E.hidden,inset:Y,objective:Le,meters:Je,counters:ct,say:et,actions:Mt,pause:qt,free:Object.freeze({left:Qt,top:Et,right:$t,bottom:sn})})},ge={layout(){return q??(q=K())},onLayout(B){typeof B=="function"&&Ee.length<8&&Ee.push(B)},objective(B){d.textContent!==B&&(q=null),d.textContent=In(B),d.hidden=!B},meter(B,ee,de){let $=F.get(B);if(de===null){$==null||$.row.remove(),F.delete(B),q=null;return}if(!$){q=null;const we=ze("div",{class:"toki-meter-fill"}),G=ze("div",{class:"toki-meter"},[ze("span",{text:In(ee)}),ze("div",{class:"toki-meter-track"},[we])]);u.append(G),$={row:G,fill:we},F.set(B,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,de))*100)}%`},counter(B,ee,de){let $=R.get(B);if(de===null){$==null||$.row.remove(),R.delete(B),q=null;return}if(!$){q=null;const we=ze("strong"),G=ze("div",{class:"toki-counter"},[ze("span",{text:In(ee)}),we]);p.append(G),$={row:G,value:we},R.set(B,$)}$.value.textContent!==de&&(($.value.textContent||"").length!==de.length&&(q=null),$.value.textContent=In(de))},say(B,ee=4){m.textContent=In(B),m.hidden=!B,q=null,window.clearTimeout(N),B&&(N=window.setTimeout(()=>{m.hidden=!0,q=null},ee*1e3))},crosshair(B){y.hidden=!B},canvas:f},ye=()=>{var B;ge.objective("");for(const ee of[...F.keys()])ge.meter(ee,"",null);for(const ee of[...R.keys()])ge.counter(ee,"",null);ge.say(""),ge.crosshair(!1),(B=f.getContext("2d"))==null||B.clearRect(0,0,f.width,f.height)};let Me=a?"preview":"title",Se=!1,Be={title:"",reason:"",results:[],newBest:!1};const nt=(B,ee)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,ee):"",te={renderer:S,audio:{ctx:W,out:D},hud:ge,owns:B=>q3.has(B)&&Mn.owns(B),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(B,ee){const de=document.createElement("canvas");return de.width=Math.max(1,Math.min(4096,Math.floor(B))),de.height=Math.max(1,Math.min(4096,Math.floor(ee))),de},end(B){if(Me!=="playing")return;Me="ended",Se=!!(B!=null&&B.won),pe.releaseAll(),ae();const ee=Math.max(0,Math.floor(ie.snapshot().score||0)),de=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(we=>({label:nt(we==null?void 0:we.label,24),value:nt(we==null?void 0:we.value,24)})).filter(we=>we.label&&we.value),$=ee>r;$&&(r=ee,s()),Be={title:nt(B==null?void 0:B.title,40),reason:nt(B==null?void 0:B.reason,160),results:de,newBest:$},Mn.gameOver(ee,Se),me("ended")},store:{get:B=>i[B],set(B,ee){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof ee=="string"?ee.slice(0,120):ee,s())}}};if(a){const B=(o.get("preview")||"").split(",").filter(Boolean);Mn.setOwnedForPreview(B),h.hidden=!0;const ee=new mm;ee.background=new $e(1645345),ee.add(new Py(14673663,2105898,1.1));const de=new Jd(16777215,2.4);de.position.set(3,5,4),de.castShadow=!0,ee.add(de);const $=new Jd(10467327,1.2);$.position.set(-4,2,-3),ee.add($);const we=new ot(new hl(1.6,48),new Wt({color:2369070,roughness:.9}));we.rotation.x=-Math.PI/2,we.receiveShadow=!0,ee.add(we);const G=n.preview?n.preview(te,B):new Ti,Y=new Jr().setFromObject(G),ve=Y.getSize(new U),Le=Y.getCenter(new U),Je=1.5/Math.max(ve.x,ve.y,ve.z,.001),ct=new Ti;G.position.sub(Le),ct.add(G),ct.scale.setScalar(Je),ct.position.y=ve.y*Je/2+.02,ee.add(ct);const et=new Gn(38,1,.1,50);et.position.set(2.1,1.5,2.6),et.lookAt(0,.7,0);const Mt=()=>{const Et=e.clientWidth||1,$t=e.clientHeight||1;S.setSize(Et,$t,!1),et.aspect=Et/$t,et.updateProjectionMatrix()};new ResizeObserver(Mt).observe(e),Mt();let qt=0;const Qt=Et=>{c||(ct.rotation.y=Et*6e-4),S.info.reset(),S.render(ee,et),qt+=1,Mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:qt,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:wc,audioPeak:0,camera:[et.position.x,et.position.y,et.position.z],yaw:0,pitch:0,device:"keyboard"}),qt===3&&Mn.ready(),window.requestAnimationFrame(Qt)};window.requestAnimationFrame(Qt);return}const _e=H3.filter(B=>typeof n.actions[B]=="string"),pe=new W3({surface:l,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Me==="playing"?Te():Me==="paused"&&Qe==="pause"&&Ze()},onTouch:()=>{ht=!0,Ae()},onStick:B=>{x.hidden=!B,B&&(x.style.left=`${B.x}px`,x.style.top=`${B.y}px`,x.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of _e){const ee=ze("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:In(n.actions[B])}),de=$=>we=>{we.preventDefault(),pe.setTouchAction(B,$)};ee.addEventListener("pointerdown",de(!0));for(const $ of["pointerup","pointercancel","pointerleave"])ee.addEventListener($,de(!1));M.append(ee)}let J=!1;const re=()=>{var B;if(pe.device==="keyboard")try{const ee=l.requestPointerLock();(B=ee==null?void 0:ee.catch)==null||B.call(ee,()=>{})}catch{}},ae=()=>{document.pointerLockElement&&document.exitPointerLock(),J=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===l?J=!0:J&&Me==="playing"&&(J=!1,Te())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Me==="playing"&&Te()}),l.addEventListener("pointerdown",B=>{window.focus(),Me==="playing"&&B.pointerType==="mouse"&&re()});const ie=n.setup(te),fe={};for(const B of n.options||[])fe[B.id]=((Ce=B.choices[0])==null?void 0:Ce.id)??"";let Ue=0,De=0;const Ve=()=>{ye(),pe.releaseAll(),ie.start({...fe}),Ue=0,De=0,P=0,Me="playing",me(null),W.resume(),Mn.gameplayStart(),re(),L=!1,b=0},Te=()=>{Me==="playing"&&(Me="paused",pe.releaseAll(),ae(),W.suspend(),me("pause"))},Ze=()=>{Me==="paused"&&(Me="playing",me(null),W.resume(),re())},k=()=>{ye(),Me="title",W.resume(),me("title")};Mn.onPause(()=>Te()),Mn.onContinue(()=>{Me!=="ended"||Se||!Tv||!ie.resume||(pe.releaseAll(),ie.resume(),Me="playing",me(null),W.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||Qe!=="title"&&Qe!=="ended"&&Qe!=="pause"||(B.preventDefault(),Qe==="pause"?Ze():Ve())});const at=B=>{var ee;B&&(window.parent===window||(ee=navigator.userActivation)!=null&&ee.hasBeenActive)&&B.focus({preventScroll:!0})};let Qe=null,ht=!1;function Ae(){const B=ht&&Qe===null;M.hidden===B&&(q=null,j=!0),M.hidden=!B,E.hidden=!B}let gt="title";const He=(B,ee,de,$=!1)=>ze("button",{id:B,type:"button",class:$?"toki-button toki-primary":"toki-button",text:ee,onclick:de}),je=(B,ee,de,$)=>ze("div",{class:"toki-field"},[ze("span",{class:"toki-label",text:B}),ze("div",{class:"toki-segmented",role:"group","aria-label":B},ee.map(we=>ze("button",{type:"button",class:"toki-segment","aria-pressed":String(de()===we.id),text:we.label,onclick:()=>{$(we.id),me(Qe)}})))]),I=(B,ee,de,$,we,G)=>{const Y=ze("input",{type:"range",min:ee,max:de,step:$,value:we,"aria-label":B,oninput:()=>{G(Number(Y.value)),s()}});return ze("label",{class:"toki-field"},[ze("span",{class:"toki-label",text:B}),Y])},w=(B,ee,de)=>{const $=ze("input",{type:"checkbox","aria-label":B,oninput:()=>{de($.checked),s()}});return $.checked=ee,ze("label",{class:"toki-field toki-toggle"},[ze("span",{class:"toki-label",text:B}),$])},Z=()=>Rm.length>0&&Mn.hasStore()?He("toki-store","Store",()=>Mn.openStore()):null;function me(B){if(Qe=B,Ae(),T.hidden=B===null,T.dataset.screen=B??"",h.hidden=Me!=="playing"&&Me!=="paused",q=null,B===null){T.replaceChildren(),at(l);return}let ee;if(B==="title")ee=ze("div",{class:"toki-panel toki-title"},[ze("h1",{text:In(n.title)}),ze("p",{class:"toki-tagline",text:In(n.tagline)}),ze("p",{class:"toki-briefing",text:In(n.briefing)}),...(n.options||[]).map(de=>je(In(de.label),de.choices.map($=>({id:$.id,label:In($.label)})),()=>fe[de.id],$=>{fe[de.id]=$})),ze("div",{class:"toki-row"},[He("toki-play","Play",Ve,!0),Z(),He("toki-settings","Settings",()=>{gt="title",me("settings")}),He("toki-controls","Controls",()=>{gt="title",me("controls")})])]);else if(B==="pause")ee=ze("div",{class:"toki-panel"},[ze("h2",{text:"Paused"}),ze("div",{class:"toki-column"},[He("toki-resume","Resume",Ze,!0),Z(),He("toki-settings","Settings",()=>{gt="pause",me("settings")}),He("toki-controls","Controls",()=>{gt="pause",me("controls")}),He("toki-restart","Restart",Ve),He("toki-title","Quit to title",k)])]);else if(B==="ended"){const de=Math.max(0,Math.floor(ie.snapshot().score||0)),$=we=>we.toLocaleString("en-US");ee=ze("div",{class:`toki-panel toki-ended ${Se?"toki-won":"toki-lost"}`},[ze("p",{class:"toki-tagline",text:Se?"Run complete":"Run over"}),ze("h2",{text:In(Be.title)||(Se?"You made it":"Not this time")}),Be.reason?ze("p",{class:"toki-briefing",text:In(Be.reason)}):null,ze("div",{class:"toki-scoreline"},[ze("div",{class:"toki-score"},[ze("span",{class:"toki-label",text:"Score"}),ze("strong",{text:$(de)})]),ze("div",{class:"toki-score toki-best"},[ze("span",{class:"toki-label",text:Be.newBest?"New best":"Best"}),ze("strong",{text:$(Math.max(r,de))})])]),Be.results.length?ze("dl",{class:"toki-results"},Be.results.flatMap(we=>[ze("dt",{text:In(we.label)}),ze("dd",{text:In(we.value)})])):null,ze("div",{class:"toki-row"},[He("toki-again","Play again",Ve,!0),!Se&&Tv&&ie.resume&&Mn.hasContinue()?He("toki-continue","Continue",()=>Mn.offerContinue()):null,Z(),He("toki-title","Title",k)])])}else if(B==="settings")ee=ze("div",{class:"toki-panel"},[ze("h2",{text:"Settings"}),I("Volume",0,1,.05,t.volume,de=>{t.volume=de,D.gain.value=de}),I("Look sensitivity",.2,3,.1,t.sensitivity,de=>{t.sensitivity=de}),w("Invert look up and down",t.invertY,de=>{t.invertY=de}),je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,de=>{t.quality=de,S.shadowMap.enabled=de!=="low",C=1,L=!1,b=0,H(),s()}),w("Reduce motion",t.reducedMotion,de=>{t.reducedMotion=de}),ze("div",{class:"toki-row"},[He("toki-back","Back",()=>me(gt),!0)])]);else{const de=[["Move",Sv[0][1],"Left stick"],["Look",Sv[1][1],"Right stick"],..._e.map($=>[n.actions[$],wv[$].keyboard,wv[$].controller]),["Pause","Esc or P","Start"]];ee=ze("div",{class:"toki-panel"},[ze("h2",{text:"Controls"}),ze("table",{class:"toki-table"},[ze("thead",{},[ze("tr",{},[ze("th",{text:""}),ze("th",{text:"Keyboard and mouse"}),ze("th",{text:"Controller"})])]),ze("tbody",{},de.map(([$,we,G])=>ze("tr",{},[ze("th",{text:$}),ze("td",{text:we}),ze("td",{text:G})])))]),ze("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ze("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ze("div",{class:"toki-row"},[He("toki-back","Back",()=>me(gt),!0)])])}T.replaceChildren(ee),T.scrollTop=0,at(ee.querySelector(".toki-primary"))}const he=()=>{var de;const B=e.clientWidth||1,ee=e.clientHeight||1;H(),S.setSize(B,ee,!1),ie.camera.aspect=B/ee,ie.camera.updateProjectionMatrix(),f.width=B,f.height=ee,q=null,j=!0,(de=ie.resize)==null||de.call(ie,B,ee)};new ResizeObserver(he).observe(e),he();const Re=new U,Ie=new U;let ce=wc;const ue=()=>{const B=ie.scene,ee={...wc,environment:B.environment!==null,fog:B.fog!==null,post:typeof ie.render=="function"};return B.traverseVisible(de=>{if(de instanceof pl){ee.lights+=1,de.castShadow&&(ee.shadowLights+=1);return}if(!(de instanceof ot))return;ee.meshes+=1,de.castShadow&&(ee.casters+=1);const $=Array.isArray(de.material)?de.material[0]:de.material;$&&($ instanceof Wt?(ee.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(ee.textured+=1),($.bumpMap||$.normalMap)&&(ee.relief+=1),(ee.environment||$.envMap)&&(ee.reflecting+=1)):$ instanceof xE||$ instanceof _E||$ instanceof Lg?(ee.lit+=1,($.map||$.bumpMap||$.normalMap)&&(ee.textured+=1),($.bumpMap||$.normalMap)&&(ee.relief+=1),!($ instanceof Lg)&&$.envMap&&(ee.reflecting+=1)):$ instanceof ws?ee.unlit+=1:ee.custom+=1)}),ee},be=[];let z=performance.now(),le=0,se=0;const Ne=B=>{var Le;const ee=(B-z)/1e3;z=B;const de=Math.min(Math.max(ee,0),1/20);if(se+=1,j){j=!1;const Je=ge.layout();for(const ct of Ee)ct(Je)}Me==="playing"?(pe.beginFrame(de),ie.update(de,pe),Ue+=1,De+=de):(Me==="title"||Me==="ended")&&((Le=ie.idle)==null||Le.call(ie,de)),S.info.reset(),ie.render?ie.render(S):S.render(ie.scene,ie.camera);const $=ee>.25;Me!=="paused"&&!$&&(be.push(ee),be.length>90&&be.shift());const we=be.reduce((Je,ct)=>Je+ct,0)/Math.max(1,be.length),G=we>0?1/we:0;if(se%6===0&&W.state==="running"){X.getFloatTimeDomainData(O);let Je=0;for(let ct=0;ct<O.length;ct+=1)Je+=O[ct]*O[ct];P=Math.max(P,Math.sqrt(Je/O.length))}if($)le=0;else if(Me!=="paused"&&be.length>=45&&!L){if(b>0)G<b*1.1&&(L=!0,C=1,H(),be.length=0),b=0,le=0;else if(le=G<50?le+ee:0,le>1.5&&C>.5){const Je=C===1;Je&&(b=G),C=Math.max(.5,C*(Je?.7:.85)),H(),le=0,be.length=0}}(se===2||se%60===0)&&(ce=ue());const Y=ie.snapshot();ie.camera.getWorldPosition(Ie),ie.camera.getWorldDirection(Re);const ve={phase:Me,score:Math.max(0,Math.floor(Y.score||0)),progress:Math.min(1,Math.max(0,Y.progress||0)),health:Math.min(1,Math.max(0,Y.health??1)),stats:Y.stats||{},tick:Ue,runSeconds:De,fps:G,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ce,audioPeak:P,camera:[Ie.x,Ie.y,Ie.z],yaw:Math.atan2(Re.x,Re.z),pitch:Math.asin(Math.max(-1,Math.min(1,Re.y))),device:pe.device};Mn.report(ve),se===2&&Mn.ready(),window.requestAnimationFrame(Ne)};me("title"),window.requestAnimationFrame(Ne)}function Z3(){const n=va.useRef(null),e=va.useRef(!1);return va.useEffect(()=>{e.current||!n.current||(e.current=!0,K3(B3,n.current))},[]),Ov.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Hx(document.getElementById("root")).render(Ov.jsx(Z3,{}));
