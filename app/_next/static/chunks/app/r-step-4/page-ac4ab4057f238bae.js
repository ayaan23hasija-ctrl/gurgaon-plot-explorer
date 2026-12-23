(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[9153],{13367:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>f});var n=r(95155),a=r(40289),o=r(13514),s=r(30182),i=r(11276),l=r(41483),u=r(33190),p=r(90560),c=r(12115),d=r(41745),m=r(21023);function f(){let e=(0,m.useRouter)(),[t,r]=(0,c.useState)(null);if((0,c.useEffect)(()=>{r(localStorage.getItem("property_attribute"))},[]),!t)return null;let f=t?(i.A[t]||[]).filter(e=>1===e.onStep):[],h={};return f.forEach(e=>{"checkbox"===e.type?h[e.name]=!1:"date"===e.type?h[e.name]=null:h[e.name]=""}),(0,n.jsx)(n.Fragment,{children:(0,n.jsxs)("div",{className:"relative bg-white min-h-screen overflow-hidden",children:[(0,n.jsxs)("div",{className:"relative",children:[(0,n.jsx)("img",{src:"/gurgaon-plot-explorer/app/bubble.png",alt:"Bubble 2",className:"absolute top-0 right-0 w-[118px] md:w-[190px] z-0 opacity-80"}),(0,n.jsx)("img",{src:"/gurgaon-plot-explorer/app/bubble1.png",alt:"Bubble 1",className:"absolute top-0 right-0 w-[90px] md:w-[134px] z-10"})]}),(0,n.jsx)("main",{className:"pt-[120px] pb-12 relative z-10",children:(0,n.jsxs)("div",{className:"container  mx-auto  customecontainer px-4",children:[(0,n.jsxs)("div",{className:" max-w-3xl  m-auto",children:[(0,n.jsxs)("h2",{className:"lg:text-3xl text-black text-2xl font-poppins font-bold",children:[(0,n.jsx)("span",{children:" Property "})," ",(0,n.jsx)("span",{className:"text-[#2450A0]",children:"Details"})]}),(0,n.jsxs)("p",{className:"mt-2.5 md:text-base text-sm text-[#666666] font-poppins font-normal",children:["Answer a few questions and get your no-obligation cash offer in as"," ","little as 3 minutes."]})]}),(0,n.jsx)("div",{className:"bg-white  max-w-3xl mx-auto rounded-3xl shadow-[6px_6px_19px_rgba(0,_0,_0,_0.06)] sm:mt-8 mt-5 p-5 border border-black/7",children:(0,n.jsx)(a.l1,{initialValues:h,validationSchema:(0,d.m)(t||""),onSubmit:t=>{console.log("Submitted:",t),localStorage.setItem("building",null==t?void 0:t.building),localStorage.setItem("furnish_type",null==t?void 0:t.furnish_type),localStorage.setItem("property_status",null==t?void 0:t.property_status),localStorage.setItem("available_from",null==t?void 0:t.available_from),localStorage.setItem("age_of_property",null==t?void 0:t.age_of_property),localStorage.setItem("zone_type",null==t?void 0:t.zone_type),localStorage.setItem("location_hub",null==t?void 0:t.location_hub),localStorage.setItem("built_area",null==t?void 0:t.built_area),localStorage.setItem("built_area_unit",null==t?void 0:t.built_area_unit),localStorage.setItem("ownership",null==t?void 0:t.ownership),localStorage.setItem("property_condition",null==t?void 0:t.property_condition),localStorage.setItem("carpet_area",null==t?void 0:t.carpet_area),localStorage.setItem("carpet_area_unit",null==t?void 0:t.carpet_area_unit),localStorage.setItem("plot_area",null==t?void 0:t.plot_area),localStorage.setItem("plot_area_unit",null==t?void 0:t.plot_area_unit),["plot"].includes(localStorage.getItem("property_attribute"))?e.push("/r-step-6"):e.push("/r-step-5")},children:e=>{let{setFieldValue:t,values:r}=e;return(0,n.jsxs)(a.lV,{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[f.map(e=>(0,n.jsx)("div",{className:"w-full",children:"text"===e.type||"number"===e.type?(0,n.jsx)(a.D0,{name:e.name,type:e.type,label:e.label,size:e.size||"w-full",placeholder:e.placeholder,value:r[e.name],onChange:r=>t(e.name,r),component:o.wi}):"select"===e.type?(0,n.jsx)(a.D0,{name:e.name,label:e.label,placeholder:e.label,size:e.size,width:e.width,options:e.options,value:r[e.name],onChange:r=>t(e.name,r),component:o.Ae}):"date"===e.type?(0,n.jsx)("div",{children:(0,n.jsx)(l.g,{value:r[e.name]?(0,p._U)(r[e.name]):null,onChange:r=>{r?t(e.name,r.toString()):t(e.name,"")},className:"p-0 custodate",classNames:{inputWrapper:"relative w-full !h-full bg-transparent !hover:bg-transparent px-0 py-0 border-0 focus-within:ring-0 shadow-none focus:bg-transparent",input:"bg-transparent h-full w-full text-sm font-poppins placeholder-black/40",label:"block font-poppins text-black font-semibold pb-1.5 text-sm",innerWrapper:"flex items-center heroui-input h-full w-full gap-2"}})}):"checkbox"===e.type?(0,n.jsx)(a.D0,{name:e.name,label:e.label,value:r[e.name],onChange:r=>t(e.name,r),component:s.A}):null},e.name)),(0,n.jsx)("div",{className:"col-span-full",children:(0,n.jsx)(u.T,{type:"submit",className:"bg-[#2450A0] text-white rounded-full border-[2px] border-white flex items-center justify-center gap-[10px] h-auto py-2.5 px-5 md:text-base text-sm font-poppins font-medium shadow-[3px_5px_21px_0px_#0000003B] relative overflow-hidden transition-all duration-500 ease-out before:content-[''] before:absolute before:top-0 before:left-0  before:bottom-0 before:h-full before:w-0  before:bg-[#1d3f80] before:transition-all before:duration-500 before:ease-out hover:before:w-full",children:(0,n.jsx)("span",{className:"relative z-1",children:"  Save & Next "})})})]})}})})]})})]})})}},21023:(e,t,r)=>{"use strict";var n=Object.create,a=Object.defineProperty,o=Object.getOwnPropertyDescriptor,s=Object.getOwnPropertyNames,i=Object.getPrototypeOf,l=Object.prototype.hasOwnProperty,u=(e,t)=>a(e,"name",{value:t,configurable:!0}),p=(e,t,r,n)=>{if(t&&"object"==typeof t||"function"==typeof t)for(let i of s(t))l.call(e,i)||i===r||a(e,i,{get:()=>t[i],enumerable:!(n=o(t,i))||n.enumerable});return e},c=(e,t,r)=>(r=null!=e?n(i(e)):{},p(!t&&e&&e.__esModule?r:a(r,"default",{value:e,enumerable:!0}),e)),d={};((e,t)=>{for(var r in t)a(e,r,{get:t[r],enumerable:!0})})(d,{Next13ProgressBar:()=>y,default:()=>w,useRouter:()=>b}),e.exports=p(a({},"__esModule",{value:!0}),d);var m=c(r(12115)),f=c(r(76770)),h=r(35695),g=m.default.memo(({color:e="#0A2FFF",height:t="2px",options:r,showOnShallow:n=!1,delay:a=0,style:o})=>{let s=m.default.createElement("style",null,o||`
          #nprogress {
            pointer-events: none;
          }
          
          #nprogress .bar {
            background: ${e};
          
            position: fixed;
            z-index: 1031;
            top: 0;
            left: 0;
          
            width: 100%;
            height: ${t};
          }
          
          /* Fancy blur effect */
          #nprogress .peg {
            display: block;
            position: absolute;
            right: 0px;
            width: 100px;
            height: 100%;
            box-shadow: 0 0 10px ${e}, 0 0 5px ${e};
            opacity: 1.0;
          
            -webkit-transform: rotate(3deg) translate(0px, -4px);
                -ms-transform: rotate(3deg) translate(0px, -4px);
                    transform: rotate(3deg) translate(0px, -4px);
          }
          
          /* Remove these to get rid of the spinner */
          #nprogress .spinner {
            display: block;
            position: fixed;
            z-index: 1031;
            top: 15px;
            right: 15px;
          }
          
          #nprogress .spinner-icon {
            width: 18px;
            height: 18px;
            box-sizing: border-box;
          
            border: solid 2px transparent;
            border-top-color: ${e};
            border-left-color: ${e};
            border-radius: 50%;
          
            -webkit-animation: nprogress-spinner 400ms linear infinite;
                    animation: nprogress-spinner 400ms linear infinite;
          }
          
          .nprogress-custom-parent {
            overflow: hidden;
            position: relative;
          }
          
          .nprogress-custom-parent #nprogress .spinner,
          .nprogress-custom-parent #nprogress .bar {
            position: absolute;
          }
          
          @-webkit-keyframes nprogress-spinner {
            0%   { -webkit-transform: rotate(0deg); }
            100% { -webkit-transform: rotate(360deg); }
          }
          @keyframes nprogress-spinner {
            0%   { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `);f.default.configure(r||{});let i=(0,h.usePathname)(),l=(0,h.useSearchParams)();return(0,m.useEffect)(()=>{f.default.done()},[i,l]),(0,m.useEffect)(()=>{let e,t=u(()=>{e=setTimeout(f.default.start,a)},"startProgress"),r=u(()=>{clearTimeout(e),f.default.done()},"stopProgress"),o=u(e=>{let r=e.currentTarget;if("_self"!==r.target&&r.target?.trim()!==""||r.hasAttribute("download"))return;let a=new URL(r.href),o=new URL(location.href),s=a?.searchParams?.toString()!==o?.searchParams?.toString()&&a?.search!==o?.search,i=a?.pathname===o?.pathname&&!s;e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||n&&i||i||t()},"handleAnchorClick");new MutationObserver(u(()=>{Array.from(document.querySelectorAll("a")).filter(e=>!(e.href.startsWith("tel:+")||e.href.startsWith("mailto:"))&&("_self"===e.target||e.target?.trim()==="")&&e.href).forEach(e=>e.addEventListener("click",o))},"handleMutation")).observe(document,{childList:!0,subtree:!0}),window.history.pushState=new Proxy(window.history.pushState,{apply:(e,t,n)=>(r(),e.apply(t,n))})},[]),s},()=>!0);function b(){let e=(0,h.useRouter)(),t=(0,h.usePathname)();function r(r,n){let a=new URL(r,location.href),o=new URL(location.href),s=a?.searchParams?.toString()!==o?.searchParams?.toString()&&a?.search!==o?.search;return a.pathname!==t||s?(f.default.start(),e.push(r,n)):Promise.resolve(!0)}function n(r,n){return new URL(r,location.href).pathname===t?Promise.resolve(!0):(f.default.start(),e.replace(r,n))}return u(r,"push"),u(n,"replace"),{...e,push:r,replace:n}}u(b,"useRouter");var v=c(r(12115));function x(e){return u(function(t){return v.default.createElement(v.default.Suspense,null,v.default.createElement(e,{...t}))},"WithSuspenseComponent")}u(x,"withSuspense");var y=x(g),w=y},35695:(e,t,r)=>{"use strict";r.r(t);var n=r(18999),a={};for(let e in n)"default"!==e&&(a[e]=()=>n[e]);r.d(t,a)},41745:(e,t,r)=>{"use strict";r.d(t,{m:()=>o});var n=r(11276),a=r(37129);let o=e=>{let t=n.A[e]||[],r={};return t.forEach(e=>{if(2!==e.onStep)return r[e.name]=e.validation}),a.Ik().shape(r)}},76770:function(e,t,r){var n,a;void 0===(a="function"==typeof(n=function(){var e,t,r,n={};n.version="0.2.0";var a=n.settings={minimum:.08,easing:"ease",positionUsing:"",speed:200,trickle:!0,trickleRate:.02,trickleSpeed:800,showSpinner:!0,barSelector:'[role="bar"]',spinnerSelector:'[role="spinner"]',parent:"body",template:'<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'};function o(e,t,r){return e<t?t:e>r?r:e}n.configure=function(e){var t,r;for(t in e)void 0!==(r=e[t])&&e.hasOwnProperty(t)&&(a[t]=r);return this},n.status=null,n.set=function(e){var t=n.isStarted();n.status=1===(e=o(e,a.minimum,1))?null:e;var r=n.render(!t),l=r.querySelector(a.barSelector),u=a.speed,p=a.easing;return r.offsetWidth,s(function(t){var o,s,c,d;""===a.positionUsing&&(a.positionUsing=n.getPositioningCSS()),i(l,(o=e,s=u,c=p,(d="translate3d"===a.positionUsing?{transform:"translate3d("+(-1+o)*100+"%,0,0)"}:"translate"===a.positionUsing?{transform:"translate("+(-1+o)*100+"%,0)"}:{"margin-left":(-1+o)*100+"%"}).transition="all "+s+"ms "+c,d)),1===e?(i(r,{transition:"none",opacity:1}),r.offsetWidth,setTimeout(function(){i(r,{transition:"all "+u+"ms linear",opacity:0}),setTimeout(function(){n.remove(),t()},u)},u)):setTimeout(t,u)}),this},n.isStarted=function(){return"number"==typeof n.status},n.start=function(){n.status||n.set(0);var e=function(){setTimeout(function(){n.status&&(n.trickle(),e())},a.trickleSpeed)};return a.trickle&&e(),this},n.done=function(e){return e||n.status?n.inc(.3+.5*Math.random()).set(1):this},n.inc=function(e){var t=n.status;return t?("number"!=typeof e&&(e=(1-t)*o(Math.random()*t,.1,.95)),t=o(t+e,0,.994),n.set(t)):n.start()},n.trickle=function(){return n.inc(Math.random()*a.trickleRate)},e=0,t=0,n.promise=function(r){return r&&"resolved"!==r.state()&&(0===t&&n.start(),e++,t++,r.always(function(){0==--t?(e=0,n.done()):n.set((e-t)/e)})),this},n.render=function(e){if(n.isRendered())return document.getElementById("nprogress");u(document.documentElement,"nprogress-busy");var t=document.createElement("div");t.id="nprogress",t.innerHTML=a.template;var r,o=t.querySelector(a.barSelector),s=e?"-100":(-1+(n.status||0))*100,l=document.querySelector(a.parent);return i(o,{transition:"all 0 linear",transform:"translate3d("+s+"%,0,0)"}),!a.showSpinner&&(r=t.querySelector(a.spinnerSelector))&&d(r),l!=document.body&&u(l,"nprogress-custom-parent"),l.appendChild(t),t},n.remove=function(){p(document.documentElement,"nprogress-busy"),p(document.querySelector(a.parent),"nprogress-custom-parent");var e=document.getElementById("nprogress");e&&d(e)},n.isRendered=function(){return!!document.getElementById("nprogress")},n.getPositioningCSS=function(){var e=document.body.style,t="WebkitTransform"in e?"Webkit":"MozTransform"in e?"Moz":"msTransform"in e?"ms":"OTransform"in e?"O":"";return t+"Perspective"in e?"translate3d":t+"Transform"in e?"translate":"margin"};var s=(r=[],function(e){r.push(e),1==r.length&&function e(){var t=r.shift();t&&t(e)}()}),i=function(){var e=["Webkit","O","Moz","ms"],t={};function r(r,n,a){var o;n=t[o=(o=n).replace(/^-ms-/,"ms-").replace(/-([\da-z])/gi,function(e,t){return t.toUpperCase()})]||(t[o]=function(t){var r=document.body.style;if(t in r)return t;for(var n,a=e.length,o=t.charAt(0).toUpperCase()+t.slice(1);a--;)if((n=e[a]+o)in r)return n;return t}(o)),r.style[n]=a}return function(e,t){var n,a,o=arguments;if(2==o.length)for(n in t)void 0!==(a=t[n])&&t.hasOwnProperty(n)&&r(e,n,a);else r(e,o[1],o[2])}}();function l(e,t){return("string"==typeof e?e:c(e)).indexOf(" "+t+" ")>=0}function u(e,t){var r=c(e),n=r+t;l(r,t)||(e.className=n.substring(1))}function p(e,t){var r,n=c(e);l(e,t)&&(e.className=(r=n.replace(" "+t+" "," ")).substring(1,r.length-1))}function c(e){return(" "+(e.className||"")+" ").replace(/\s+/gi," ")}function d(e){e&&e.parentNode&&e.parentNode.removeChild(e)}return n})?n.call(t,r,t,e):n)||(e.exports=a)},92553:(e,t,r)=>{Promise.resolve().then(r.bind(r,13367))}},e=>{e.O(0,[7540,3493,4777,5479,2150,4935,2202,586,4038,530,20,18,2469,2805,3025,567,3042,1807,289,7129,3441,9728,7374,2627,3514,1276,8441,5964,7358],()=>e(e.s=92553)),_N_E=e.O()}]);