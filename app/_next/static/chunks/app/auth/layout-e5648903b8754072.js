(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[382],{21023:(e,r,t)=>{"use strict";var n=Object.create,a=Object.defineProperty,s=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyNames,i=Object.getPrototypeOf,d=Object.prototype.hasOwnProperty,u=(e,r)=>a(e,"name",{value:r,configurable:!0}),l=(e,r,t,n)=>{if(r&&"object"==typeof r||"function"==typeof r)for(let i of o(r))d.call(e,i)||i===t||a(e,i,{get:()=>r[i],enumerable:!(n=s(r,i))||n.enumerable});return e},c=(e,r,t)=>(t=null!=e?n(i(e)):{},l(!r&&e&&e.__esModule?t:a(t,"default",{value:e,enumerable:!0}),e)),g={};((e,r)=>{for(var t in r)a(e,t,{get:r[t],enumerable:!0})})(g,{Next13ProgressBar:()=>w,default:()=>v,useRouter:()=>h}),e.exports=l(a({},"__esModule",{value:!0}),g);var f=c(t(12115)),p=c(t(76770)),b=t(35695),m=f.default.memo(({color:e="#0A2FFF",height:r="2px",options:t,showOnShallow:n=!1,delay:a=0,style:s})=>{let o=f.default.createElement("style",null,s||`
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
            height: ${r};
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
        `);p.default.configure(t||{});let i=(0,b.usePathname)(),d=(0,b.useSearchParams)();return(0,f.useEffect)(()=>{p.default.done()},[i,d]),(0,f.useEffect)(()=>{let e,r=u(()=>{e=setTimeout(p.default.start,a)},"startProgress"),t=u(()=>{clearTimeout(e),p.default.done()},"stopProgress"),s=u(e=>{let t=e.currentTarget;if("_self"!==t.target&&t.target?.trim()!==""||t.hasAttribute("download"))return;let a=new URL(t.href),s=new URL(location.href),o=a?.searchParams?.toString()!==s?.searchParams?.toString()&&a?.search!==s?.search,i=a?.pathname===s?.pathname&&!o;e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||n&&i||i||r()},"handleAnchorClick");new MutationObserver(u(()=>{Array.from(document.querySelectorAll("a")).filter(e=>!(e.href.startsWith("tel:+")||e.href.startsWith("mailto:"))&&("_self"===e.target||e.target?.trim()==="")&&e.href).forEach(e=>e.addEventListener("click",s))},"handleMutation")).observe(document,{childList:!0,subtree:!0}),window.history.pushState=new Proxy(window.history.pushState,{apply:(e,r,n)=>(t(),e.apply(r,n))})},[]),o},()=>!0);function h(){let e=(0,b.useRouter)(),r=(0,b.usePathname)();function t(t,n){let a=new URL(t,location.href),s=new URL(location.href),o=a?.searchParams?.toString()!==s?.searchParams?.toString()&&a?.search!==s?.search;return a.pathname!==r||o?(p.default.start(),e.push(t,n)):Promise.resolve(!0)}function n(t,n){return new URL(t,location.href).pathname===r?Promise.resolve(!0):(p.default.start(),e.replace(t,n))}return u(t,"push"),u(n,"replace"),{...e,push:t,replace:n}}u(h,"useRouter");var x=c(t(12115));function y(e){return u(function(r){return x.default.createElement(x.default.Suspense,null,x.default.createElement(e,{...r}))},"WithSuspenseComponent")}u(y,"withSuspense");var w=y(m),v=w},35695:(e,r,t)=>{"use strict";t.r(r);var n=t(18999),a={};for(let e in n)"default"!==e&&(a[e]=()=>n[e]);t.d(r,a)},65776:(e,r,t)=>{"use strict";t.r(r),t.d(r,{default:()=>d});var n=t(95155),a=t(35695),s=t(4857),o=t(85812),i=t(21023);function d(e){let{children:r}=e,t=(0,a.usePathname)(),d=(0,i.useRouter)(),u=t.includes("broker");return(0,n.jsxs)("div",{className:"relative text-gray-900 bg-gray-50 min-h-screen",children:[(0,n.jsxs)("div",{className:"relative",children:[(0,n.jsx)("img",{src:"/gurgaon-plot-explorer/app/bubble.png",alt:"Bubble 2",className:"absolute top-0 right-0 w-[120px] md:w-[190px] z-0 opacity-80"}),(0,n.jsx)("img",{src:"/gurgaon-plot-explorer/app/bubble1.png",alt:"Bubble 1",className:"absolute top-0 right-0 w-[90px] md:w-[134px] z-10"})]}),(0,n.jsx)("main",{className:"pt-[120px]  flex justify-center relative z-10",children:(0,n.jsxs)("div",{className:"w-full container customecontainer  m-auto px-4 pb-[20px]",children:[(0,n.jsx)("div",{className:"md:hidden block",children:(0,n.jsx)("button",{className:"w-[45px] h-[45px] mb-6 cursor-pointer flex items-center justify-center border border-[#0000001C] rounded-[16px] bg-white",children:(0,n.jsx)("img",{src:"/gurgaon-plot-explorer/app/facilities/SVG/arrow-left.svg",alt:"Back",className:"w-6 h-6"})})}),(0,n.jsx)("div",{className:"relative w-full sm:max-w-[400px] mr-auto lg:ml-0 ml-auto",children:(0,n.jsx)("div",{className:"flex  justify-between gap-x-2 bg-white outline-1 outline-black/10 rounded-full p-2",children:(0,n.jsxs)(s.r,{"aria-label":"Signup Tabs",selectedKey:u?"broker":"user",className:"my-tabs bg-transparent  w-full",onSelectionChange:e=>{"user"===e?d.push("/auth/user"):d.push("/auth/broker/signup")},classNames:{tabList:"w-full flex h-auto gap-2 overflow-visible p-0 bg-transparent rounded-full",tab:"\n      text-center h-auto w-full transition-all duration-300 overflow-hidden rounded-full p-2 outline-1 outline-[#2450A0] font-poppins\n      data-[selected=true]:bg-[#2450A0] data-[selected=true]:!text-white data-[selected=true]:font-semibold\n      data-[selected=false]:bg-white data-[selected=false]:text-[#2450A0] \n      hover:!opacity-100\n      data-[disabled=true]:!opacity-100\n    ",tabContent:"relative data-[selected=true]:!text-white group-data-[selected=true]:!text-white z-10 text-[15px] lg:text-[17px] font-poppins font-semibold",cursor:"\n      absolute  rounded-full  bg-[#2450A0] shadow-md\n      transition-all duration-300\n    "},children:[(0,n.jsx)(o.i,{title:"User"},"user"),(0,n.jsx)(o.i,{title:"Broker"},"broker")]})})})]})}),r]})}},66933:(e,r,t)=>{"use strict";t.d(r,{b:()=>a});var n=t(35421);function a(e,r){let{id:t,"aria-label":a,"aria-labelledby":s}=e;return t=(0,n.Bi)(t),s&&a?s=[...new Set([t,...s.trim().split(/\s+/)])].join(" "):s&&(s=s.trim().split(/\s+/).join(" ")),a||s||!r||(a=r),{id:t,"aria-label":a,"aria-labelledby":s}}},66952:(e,r,t)=>{"use strict";t.d(r,{k:()=>n});var n={solid:{default:"bg-default text-default-foreground",primary:"bg-primary text-primary-foreground",secondary:"bg-secondary text-secondary-foreground",success:"bg-success text-success-foreground",warning:"bg-warning text-warning-foreground",danger:"bg-danger text-danger-foreground",foreground:"bg-foreground text-background"},shadow:{default:"shadow-lg shadow-default/50 bg-default text-default-foreground",primary:"shadow-lg shadow-primary/40 bg-primary text-primary-foreground",secondary:"shadow-lg shadow-secondary/40 bg-secondary text-secondary-foreground",success:"shadow-lg shadow-success/40 bg-success text-success-foreground",warning:"shadow-lg shadow-warning/40 bg-warning text-warning-foreground",danger:"shadow-lg shadow-danger/40 bg-danger text-danger-foreground",foreground:"shadow-lg shadow-foreground/40 bg-foreground text-background"},bordered:{default:"bg-transparent border-default text-foreground",primary:"bg-transparent border-primary text-primary",secondary:"bg-transparent border-secondary text-secondary",success:"bg-transparent border-success text-success",warning:"bg-transparent border-warning text-warning",danger:"bg-transparent border-danger text-danger",foreground:"bg-transparent border-foreground text-foreground"},flat:{default:"bg-default/40 text-default-700",primary:"bg-primary/20 text-primary-600",secondary:"bg-secondary/20 text-secondary-600",success:"bg-success/20 text-success-700 dark:text-success",warning:"bg-warning/20 text-warning-700 dark:text-warning",danger:"bg-danger/20 text-danger-600 dark:text-danger-500",foreground:"bg-foreground/10 text-foreground"},faded:{default:"border-default bg-default-100 text-default-foreground",primary:"border-default bg-default-100 text-primary",secondary:"border-default bg-default-100 text-secondary",success:"border-default bg-default-100 text-success",warning:"border-default bg-default-100 text-warning",danger:"border-default bg-default-100 text-danger",foreground:"border-default bg-default-100 text-foreground"},light:{default:"bg-transparent text-default-foreground",primary:"bg-transparent text-primary",secondary:"bg-transparent text-secondary",success:"bg-transparent text-success",warning:"bg-transparent text-warning",danger:"bg-transparent text-danger",foreground:"bg-transparent text-foreground"},ghost:{default:"border-default text-default-foreground",primary:"border-primary text-primary",secondary:"border-secondary text-secondary",success:"border-success text-success",warning:"border-warning text-warning",danger:"border-danger text-danger",foreground:"border-foreground text-foreground hover:!bg-foreground"}}},76770:function(e,r,t){var n,a;void 0===(a="function"==typeof(n=function(){var e,r,t,n={};n.version="0.2.0";var a=n.settings={minimum:.08,easing:"ease",positionUsing:"",speed:200,trickle:!0,trickleRate:.02,trickleSpeed:800,showSpinner:!0,barSelector:'[role="bar"]',spinnerSelector:'[role="spinner"]',parent:"body",template:'<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'};function s(e,r,t){return e<r?r:e>t?t:e}n.configure=function(e){var r,t;for(r in e)void 0!==(t=e[r])&&e.hasOwnProperty(r)&&(a[r]=t);return this},n.status=null,n.set=function(e){var r=n.isStarted();n.status=1===(e=s(e,a.minimum,1))?null:e;var t=n.render(!r),d=t.querySelector(a.barSelector),u=a.speed,l=a.easing;return t.offsetWidth,o(function(r){var s,o,c,g;""===a.positionUsing&&(a.positionUsing=n.getPositioningCSS()),i(d,(s=e,o=u,c=l,(g="translate3d"===a.positionUsing?{transform:"translate3d("+(-1+s)*100+"%,0,0)"}:"translate"===a.positionUsing?{transform:"translate("+(-1+s)*100+"%,0)"}:{"margin-left":(-1+s)*100+"%"}).transition="all "+o+"ms "+c,g)),1===e?(i(t,{transition:"none",opacity:1}),t.offsetWidth,setTimeout(function(){i(t,{transition:"all "+u+"ms linear",opacity:0}),setTimeout(function(){n.remove(),r()},u)},u)):setTimeout(r,u)}),this},n.isStarted=function(){return"number"==typeof n.status},n.start=function(){n.status||n.set(0);var e=function(){setTimeout(function(){n.status&&(n.trickle(),e())},a.trickleSpeed)};return a.trickle&&e(),this},n.done=function(e){return e||n.status?n.inc(.3+.5*Math.random()).set(1):this},n.inc=function(e){var r=n.status;return r?("number"!=typeof e&&(e=(1-r)*s(Math.random()*r,.1,.95)),r=s(r+e,0,.994),n.set(r)):n.start()},n.trickle=function(){return n.inc(Math.random()*a.trickleRate)},e=0,r=0,n.promise=function(t){return t&&"resolved"!==t.state()&&(0===r&&n.start(),e++,r++,t.always(function(){0==--r?(e=0,n.done()):n.set((e-r)/e)})),this},n.render=function(e){if(n.isRendered())return document.getElementById("nprogress");u(document.documentElement,"nprogress-busy");var r=document.createElement("div");r.id="nprogress",r.innerHTML=a.template;var t,s=r.querySelector(a.barSelector),o=e?"-100":(-1+(n.status||0))*100,d=document.querySelector(a.parent);return i(s,{transition:"all 0 linear",transform:"translate3d("+o+"%,0,0)"}),!a.showSpinner&&(t=r.querySelector(a.spinnerSelector))&&g(t),d!=document.body&&u(d,"nprogress-custom-parent"),d.appendChild(r),r},n.remove=function(){l(document.documentElement,"nprogress-busy"),l(document.querySelector(a.parent),"nprogress-custom-parent");var e=document.getElementById("nprogress");e&&g(e)},n.isRendered=function(){return!!document.getElementById("nprogress")},n.getPositioningCSS=function(){var e=document.body.style,r="WebkitTransform"in e?"Webkit":"MozTransform"in e?"Moz":"msTransform"in e?"ms":"OTransform"in e?"O":"";return r+"Perspective"in e?"translate3d":r+"Transform"in e?"translate":"margin"};var o=(t=[],function(e){t.push(e),1==t.length&&function e(){var r=t.shift();r&&r(e)}()}),i=function(){var e=["Webkit","O","Moz","ms"],r={};function t(t,n,a){var s;n=r[s=(s=n).replace(/^-ms-/,"ms-").replace(/-([\da-z])/gi,function(e,r){return r.toUpperCase()})]||(r[s]=function(r){var t=document.body.style;if(r in t)return r;for(var n,a=e.length,s=r.charAt(0).toUpperCase()+r.slice(1);a--;)if((n=e[a]+s)in t)return n;return r}(s)),t.style[n]=a}return function(e,r){var n,a,s=arguments;if(2==s.length)for(n in r)void 0!==(a=r[n])&&r.hasOwnProperty(n)&&t(e,n,a);else t(e,s[1],s[2])}}();function d(e,r){return("string"==typeof e?e:c(e)).indexOf(" "+r+" ")>=0}function u(e,r){var t=c(e),n=t+r;d(t,r)||(e.className=n.substring(1))}function l(e,r){var t,n=c(e);d(e,r)&&(e.className=(t=n.replace(" "+r+" "," ")).substring(1,t.length-1))}function c(e){return(" "+(e.className||"")+" ").replace(/\s+/gi," ")}function g(e){e&&e.parentNode&&e.parentNode.removeChild(e)}return n})?n.call(r,t,r,e):n)||(e.exports=a)},98692:(e,r,t)=>{Promise.resolve().then(t.bind(t,65776))}},e=>{e.O(0,[4038,18,2805,3025,1900,8441,5964,7358],()=>e(e.s=98692)),_N_E=e.O()}]);