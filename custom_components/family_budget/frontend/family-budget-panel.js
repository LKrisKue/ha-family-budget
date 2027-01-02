/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var A0=Object.defineProperty;var d0=Object.getOwnPropertyDescriptor;var s=(r,L,C,H)=>{for(var V=H>1?void 0:H?d0(L,C):L,e=r.length-1,t;e>=0;e--)(t=r[e])&&(V=(H?t(L,C,V):t(V))||V);return H&&V&&A0(L,C,V),V};var T=(r,L)=>{customElements.get(r)||customElements.define(r,L)};var c2=globalThis,u2=c2.ShadowRoot&&(c2.ShadyCSS===void 0||c2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V5=Symbol(),q5=new WeakMap,Y1=class{constructor(L,C,H){if(this._$cssResult$=!0,H!==V5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=L,this.t=C}get styleSheet(){let L=this.o,C=this.t;if(u2&&L===void 0){let H=C!==void 0&&C.length===1;H&&(L=q5.get(C)),L===void 0&&((this.o=L=new CSSStyleSheet).replaceSync(this.cssText),H&&q5.set(C,L))}return L}toString(){return this.cssText}},Y5=r=>new Y1(typeof r=="string"?r:r+"",void 0,V5),c=(r,...L)=>{let C=r.length===1?r[0]:L.reduce((H,V,e)=>H+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(V)+r[e+1],r[0]);return new Y1(C,r,V5)},J5=(r,L)=>{if(u2)r.adoptedStyleSheets=L.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of L){let H=document.createElement("style"),V=c2.litNonce;V!==void 0&&H.setAttribute("nonce",V),H.textContent=C.cssText,r.appendChild(H)}},L5=u2?r=>r:r=>r instanceof CSSStyleSheet?(L=>{let C="";for(let H of L.cssRules)C+=H.cssText;return Y5(C)})(r):r;var{is:p0,defineProperty:m0,getOwnPropertyDescriptor:l0,getOwnPropertyNames:s0,getOwnPropertySymbols:v0,getPrototypeOf:x0}=Object,Z2=globalThis,X5=Z2.trustedTypes,c0=X5?X5.emptyScript:"",u0=Z2.reactiveElementPolyfillSupport,J1=(r,L)=>r,X1={toAttribute(r,L){switch(L){case Boolean:r=r?c0:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,L){let C=r;switch(L){case Boolean:C=r!==null;break;case Number:C=r===null?null:Number(r);break;case Object:case Array:try{C=JSON.parse(r)}catch{C=null}}return C}},h2=(r,L)=>!p0(r,L),C3={attribute:!0,type:String,converter:X1,reflect:!1,useDefault:!1,hasChanged:h2};Symbol.metadata??=Symbol("metadata"),Z2.litPropertyMetadata??=new WeakMap;var m1=class extends HTMLElement{static addInitializer(L){this._$Ei(),(this.l??=[]).push(L)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(L,C=C3){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(L)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(L,C),!C.noAccessor){let H=Symbol(),V=this.getPropertyDescriptor(L,H,C);V!==void 0&&m0(this.prototype,L,V)}}static getPropertyDescriptor(L,C,H){let{get:V,set:e}=l0(this.prototype,L)??{get(){return this[C]},set(t){this[C]=t}};return{get:V,set(t){let i=V?.call(this);e?.call(this,t),this.requestUpdate(L,i,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(L){return this.elementProperties.get(L)??C3}static _$Ei(){if(this.hasOwnProperty(J1("elementProperties")))return;let L=x0(this);L.finalize(),L.l!==void 0&&(this.l=[...L.l]),this.elementProperties=new Map(L.elementProperties)}static finalize(){if(this.hasOwnProperty(J1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(J1("properties"))){let C=this.properties,H=[...s0(C),...v0(C)];for(let V of H)this.createProperty(V,C[V])}let L=this[Symbol.metadata];if(L!==null){let C=litPropertyMetadata.get(L);if(C!==void 0)for(let[H,V]of C)this.elementProperties.set(H,V)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let V=this._$Eu(C,H);V!==void 0&&this._$Eh.set(V,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(L){let C=[];if(Array.isArray(L)){let H=new Set(L.flat(1/0).reverse());for(let V of H)C.unshift(L5(V))}else L!==void 0&&C.push(L5(L));return C}static _$Eu(L,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof L=="string"?L.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(L=>this.enableUpdating=L),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(L=>L(this))}addController(L){(this._$EO??=new Set).add(L),this.renderRoot!==void 0&&this.isConnected&&L.hostConnected?.()}removeController(L){this._$EO?.delete(L)}_$E_(){let L=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(L.set(H,this[H]),delete this[H]);L.size>0&&(this._$Ep=L)}createRenderRoot(){let L=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return J5(L,this.constructor.elementStyles),L}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(L=>L.hostConnected?.())}enableUpdating(L){}disconnectedCallback(){this._$EO?.forEach(L=>L.hostDisconnected?.())}attributeChangedCallback(L,C,H){this._$AK(L,H)}_$ET(L,C){let H=this.constructor.elementProperties.get(L),V=this.constructor._$Eu(L,H);if(V!==void 0&&H.reflect===!0){let e=(H.converter?.toAttribute!==void 0?H.converter:X1).toAttribute(C,H.type);this._$Em=L,e==null?this.removeAttribute(V):this.setAttribute(V,e),this._$Em=null}}_$AK(L,C){let H=this.constructor,V=H._$Eh.get(L);if(V!==void 0&&this._$Em!==V){let e=H.getPropertyOptions(V),t=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:X1;this._$Em=V;let i=t.fromAttribute(C,e.type);this[V]=i??this._$Ej?.get(V)??i,this._$Em=null}}requestUpdate(L,C,H,V=!1,e){if(L!==void 0){let t=this.constructor;if(V===!1&&(e=this[L]),H??=t.getPropertyOptions(L),!((H.hasChanged??h2)(e,C)||H.useDefault&&H.reflect&&e===this._$Ej?.get(L)&&!this.hasAttribute(t._$Eu(L,H))))return;this.C(L,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(L,C,{useDefault:H,reflect:V,wrapped:e},t){H&&!(this._$Ej??=new Map).has(L)&&(this._$Ej.set(L,t??C??this[L]),e!==!0||t!==void 0)||(this._$AL.has(L)||(this.hasUpdated||H||(C=void 0),this._$AL.set(L,C)),V===!0&&this._$Em!==L&&(this._$Eq??=new Set).add(L))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let L=this.scheduleUpdate();return L!=null&&await L,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[V,e]of this._$Ep)this[V]=e;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[V,e]of H){let{wrapped:t}=e,i=this[V];t!==!0||this._$AL.has(V)||i===void 0||this.C(V,void 0,e,i)}}let L=!1,C=this._$AL;try{L=this.shouldUpdate(C),L?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw L=!1,this._$EM(),H}L&&this._$AE(C)}willUpdate(L){}_$AE(L){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(L)),this.updated(L)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(L){return!0}update(L){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(L){}firstUpdated(L){}};m1.elementStyles=[],m1.shadowRootOptions={mode:"open"},m1[J1("elementProperties")]=new Map,m1[J1("finalized")]=new Map,u0?.({ReactiveElement:m1}),(Z2.reactiveElementVersions??=[]).push("2.1.2");var t5=globalThis,H3=r=>r,S2=t5.trustedTypes,V3=S2?S2.createPolicy("lit-html",{createHTML:r=>r}):void 0,r5="$lit$",l1=`lit$${Math.random().toFixed(9).slice(2)}$`,M5="?"+l1,Z0=`<${M5}>`,y1=document,H2=()=>y1.createComment(""),V2=r=>r===null||typeof r!="object"&&typeof r!="function",i5=Array.isArray,i3=r=>i5(r)||typeof r?.[Symbol.iterator]=="function",e5=`[ 	
\f\r]`,C2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L3=/-->/g,e3=/>/g,b1=RegExp(`>|${e5}(?:([^\\s"'>=/]+)(${e5}*=${e5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),t3=/'/g,r3=/"/g,o3=/^(?:script|style|textarea|title)$/i,o5=r=>(L,...C)=>({_$litType$:r,strings:L,values:C}),a=o5(1),I=o5(2),d7=o5(3),K=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),M3=new WeakMap,O1=y1.createTreeWalker(y1,129);function a3(r,L){if(!i5(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return V3!==void 0?V3.createHTML(L):L}var n3=(r,L)=>{let C=r.length-1,H=[],V,e=L===2?"<svg>":L===3?"<math>":"",t=C2;for(let i=0;i<C;i++){let o=r[i],n,p,M=-1,A=0;for(;A<o.length&&(t.lastIndex=A,p=t.exec(o),p!==null);)A=t.lastIndex,t===C2?p[1]==="!--"?t=L3:p[1]!==void 0?t=e3:p[2]!==void 0?(o3.test(p[2])&&(V=RegExp("</"+p[2],"g")),t=b1):p[3]!==void 0&&(t=b1):t===b1?p[0]===">"?(t=V??C2,M=-1):p[1]===void 0?M=-2:(M=t.lastIndex-p[2].length,n=p[1],t=p[3]===void 0?b1:p[3]==='"'?r3:t3):t===r3||t===t3?t=b1:t===L3||t===e3?t=C2:(t=b1,V=void 0);let d=t===b1&&r[i+1].startsWith("/>")?" ":"";e+=t===C2?o+Z0:M>=0?(H.push(n),o.slice(0,M)+r5+o.slice(M)+l1+d):o+l1+(M===-2?i:d)}return[a3(r,e+(r[C]||"<?>")+(L===2?"</svg>":L===3?"</math>":"")),H]},L2=class r{constructor({strings:L,_$litType$:C},H){let V;this.parts=[];let e=0,t=0,i=L.length-1,o=this.parts,[n,p]=n3(L,C);if(this.el=r.createElement(n,H),O1.currentNode=this.el.content,C===2||C===3){let M=this.el.content.firstChild;M.replaceWith(...M.childNodes)}for(;(V=O1.nextNode())!==null&&o.length<i;){if(V.nodeType===1){if(V.hasAttributes())for(let M of V.getAttributeNames())if(M.endsWith(r5)){let A=p[t++],d=V.getAttribute(M).split(l1),l=/([.?@])?(.*)/.exec(A);o.push({type:1,index:e,name:l[2],strings:d,ctor:l[1]==="."?g2:l[1]==="?"?b2:l[1]==="@"?O2:w1}),V.removeAttribute(M)}else M.startsWith(l1)&&(o.push({type:6,index:e}),V.removeAttribute(M));if(o3.test(V.tagName)){let M=V.textContent.split(l1),A=M.length-1;if(A>0){V.textContent=S2?S2.emptyScript:"";for(let d=0;d<A;d++)V.append(M[d],H2()),O1.nextNode(),o.push({type:2,index:++e});V.append(M[A],H2())}}}else if(V.nodeType===8)if(V.data===M5)o.push({type:2,index:e});else{let M=-1;for(;(M=V.data.indexOf(l1,M+1))!==-1;)o.push({type:7,index:e}),M+=l1.length-1}e++}}static createElement(L,C){let H=y1.createElement("template");return H.innerHTML=L,H}};function k1(r,L,C=r,H){if(L===K)return L;let V=H!==void 0?C._$Co?.[H]:C._$Cl,e=V2(L)?void 0:L._$litDirective$;return V?.constructor!==e&&(V?._$AO?.(!1),e===void 0?V=void 0:(V=new e(r),V._$AT(r,C,H)),H!==void 0?(C._$Co??=[])[H]=V:C._$Cl=V),V!==void 0&&(L=k1(r,V._$AS(r,L.values),V,H)),L}var f2=class{constructor(L,C){this._$AV=[],this._$AN=void 0,this._$AD=L,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(L){let{el:{content:C},parts:H}=this._$AD,V=(L?.creationScope??y1).importNode(C,!0);O1.currentNode=V;let e=O1.nextNode(),t=0,i=0,o=H[0];for(;o!==void 0;){if(t===o.index){let n;o.type===2?n=new F1(e,e.nextSibling,this,L):o.type===1?n=new o.ctor(e,o.name,o.strings,this,L):o.type===6&&(n=new y2(e,this,L)),this._$AV.push(n),o=H[++i]}t!==o?.index&&(e=O1.nextNode(),t++)}return O1.currentNode=y1,V}p(L){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(L,H,C),C+=H.strings.length-2):H._$AI(L[C])),C++}},F1=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(L,C,H,V){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=L,this._$AB=C,this._$AM=H,this.options=V,this._$Cv=V?.isConnected??!0}get parentNode(){let L=this._$AA.parentNode,C=this._$AM;return C!==void 0&&L?.nodeType===11&&(L=C.parentNode),L}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(L,C=this){L=k1(this,L,C),V2(L)?L===m||L==null||L===""?(this._$AH!==m&&this._$AR(),this._$AH=m):L!==this._$AH&&L!==K&&this._(L):L._$litType$!==void 0?this.$(L):L.nodeType!==void 0?this.T(L):i3(L)?this.k(L):this._(L)}O(L){return this._$AA.parentNode.insertBefore(L,this._$AB)}T(L){this._$AH!==L&&(this._$AR(),this._$AH=this.O(L))}_(L){this._$AH!==m&&V2(this._$AH)?this._$AA.nextSibling.data=L:this.T(y1.createTextNode(L)),this._$AH=L}$(L){let{values:C,_$litType$:H}=L,V=typeof H=="number"?this._$AC(L):(H.el===void 0&&(H.el=L2.createElement(a3(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===V)this._$AH.p(C);else{let e=new f2(V,this),t=e.u(this.options);e.p(C),this.T(t),this._$AH=e}}_$AC(L){let C=M3.get(L.strings);return C===void 0&&M3.set(L.strings,C=new L2(L)),C}k(L){i5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,V=0;for(let e of L)V===C.length?C.push(H=new r(this.O(H2()),this.O(H2()),this,this.options)):H=C[V],H._$AI(e),V++;V<C.length&&(this._$AR(H&&H._$AB.nextSibling,V),C.length=V)}_$AR(L=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);L!==this._$AB;){let H=H3(L).nextSibling;H3(L).remove(),L=H}}setConnected(L){this._$AM===void 0&&(this._$Cv=L,this._$AP?.(L))}},w1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(L,C,H,V,e){this.type=1,this._$AH=m,this._$AN=void 0,this.element=L,this.name=C,this._$AM=V,this.options=e,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=m}_$AI(L,C=this,H,V){let e=this.strings,t=!1;if(e===void 0)L=k1(this,L,C,0),t=!V2(L)||L!==this._$AH&&L!==K,t&&(this._$AH=L);else{let i=L,o,n;for(L=e[0],o=0;o<e.length-1;o++)n=k1(this,i[H+o],C,o),n===K&&(n=this._$AH[o]),t||=!V2(n)||n!==this._$AH[o],n===m?L=m:L!==m&&(L+=(n??"")+e[o+1]),this._$AH[o]=n}t&&!V&&this.j(L)}j(L){L===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,L??"")}},g2=class extends w1{constructor(){super(...arguments),this.type=3}j(L){this.element[this.name]=L===m?void 0:L}},b2=class extends w1{constructor(){super(...arguments),this.type=4}j(L){this.element.toggleAttribute(this.name,!!L&&L!==m)}},O2=class extends w1{constructor(L,C,H,V,e){super(L,C,H,V,e),this.type=5}_$AI(L,C=this){if((L=k1(this,L,C,0)??m)===K)return;let H=this._$AH,V=L===m&&H!==m||L.capture!==H.capture||L.once!==H.once||L.passive!==H.passive,e=L!==m&&(H===m||V);V&&this.element.removeEventListener(this.name,this,H),e&&this.element.addEventListener(this.name,this,L),this._$AH=L}handleEvent(L){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,L):this._$AH.handleEvent(L)}},y2=class{constructor(L,C,H){this.element=L,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(L){k1(this,L)}},A3={M:r5,P:l1,A:M5,C:1,L:n3,R:f2,D:i3,V:k1,I:F1,H:w1,N:b2,U:O2,B:g2,F:y2},h0=t5.litHtmlPolyfillSupport;h0?.(L2,F1),(t5.litHtmlVersions??=[]).push("3.3.3");var d3=(r,L,C)=>{let H=C?.renderBefore??L,V=H._$litPart$;if(V===void 0){let e=C?.renderBefore??null;H._$litPart$=V=new F1(L.insertBefore(H2(),e),e,void 0,C??{})}return V._$AI(r),V};var a5=globalThis,E=class extends m1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let L=super.createRenderRoot();return this.renderOptions.renderBefore??=L.firstChild,L}update(L){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(L),this._$Do=d3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};E._$litElement$=!0,E.finalized=!0,a5.litElementHydrateSupport?.({LitElement:E});var S0=a5.litElementPolyfillSupport;S0?.({LitElement:E});(a5.litElementVersions??=[]).push("4.2.2");var f0={attribute:!0,type:String,converter:X1,reflect:!1,hasChanged:h2},g0=(r=f0,L,C)=>{let{kind:H,metadata:V}=C,e=globalThis.litPropertyMetadata.get(V);if(e===void 0&&globalThis.litPropertyMetadata.set(V,e=new Map),H==="setter"&&((r=Object.create(r)).wrapped=!0),e.set(C.name,r),H==="accessor"){let{name:t}=C;return{set(i){let o=L.get.call(this);L.set.call(this,i),this.requestUpdate(t,o,r,!0,i)},init(i){return i!==void 0&&this.C(t,void 0,r,i),i}}}if(H==="setter"){let{name:t}=C;return function(i){let o=this[t];L.call(this,i),this.requestUpdate(t,o,r,!0,i)}}throw Error("Unsupported decorator location: "+H)};function S(r){return(L,C)=>typeof C=="object"?g0(r,L,C):((H,V,e)=>{let t=V.hasOwnProperty(e);return V.constructor.createProperty(e,H),t?Object.getOwnPropertyDescriptor(V,e):void 0})(r,L,C)}function x(r){return S({...r,state:!0,attribute:!1})}var $1=(r,L,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof L!="object"&&Object.defineProperty(r,L,C),C);function u1(r,L){return(C,H,V)=>{let e=t=>t.renderRoot?.querySelector(r)??null;if(L){let{get:t,set:i}=typeof H=="object"?C:V??(()=>{let o=Symbol();return{get(){return this[o]},set(n){this[o]=n}}})();return $1(C,H,{get(){let o=t.call(this);return o===void 0&&(o=e(this),(o!==null||this.hasUpdated)&&i.call(this,o)),o}})}return $1(C,H,{get(){return e(this)}})}}var W=r=>({year:+r.slice(0,4),month:+r.slice(5,7)-1,day:+r.slice(8,10)}),b0=(r,L)=>new Date(r,L+1,0).getDate(),e2=(r,L)=>{let C=r.year*12+r.month+L,H=Math.floor(C/12),V=C-H*12;return new Date(H,V,Math.min(r.day,b0(H,V)))},P1=(r,L)=>`${r}-${String(L+1).padStart(2,"0")}`,y=r=>P1(r.getFullYear(),r.getMonth()),G=r=>`${y(r)}-${String(r.getDate()).padStart(2,"0")}`,t2=r=>{let{year:L,month:C}=W(`${r}-01`);return G(new Date(L,C+1,0))},R=r=>e2(W(r),0),_=(r,L)=>{let{year:C,month:H}=W(`${r}-01`);return y(new Date(C,H+L,1))},E1=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()),k2=(r,L)=>Math.round((E1(r).getTime()-E1(L).getTime())/864e5);var D1=(r,L)=>L.date.localeCompare(r.date)||(L.created_at??"").localeCompare(r.created_at??""),p3=r=>{let L=new Map;for(let C of r)L.set(C,(L.get(C)??0)+1);return L},O0=120,m3=(r,L,C)=>{let H=p3([...L].sort(D1).slice(0,O0).map(V=>V[C]??""));return[...r].sort((V,e)=>(H.get(e.id)??0)-(H.get(V.id)??0)||V.name.localeCompare(e.name))},n5=(r,L)=>m3(r,L,"category_id"),l3=(r,L)=>m3(r,L,"payment_method_id"),s3=r=>[...p3(r.flatMap(L=>L.place??[]))].sort((L,C)=>C[1]-L[1]).map(([L])=>L),v3=(r,L,C)=>{let H=e=>r.reduce((t,i)=>i.category_id===L&&i.date.slice(0,7)===e?t+i.amount:t,0),V=[1,2,3].map(e=>H(_(C,-e))).filter(e=>e>0);return{spent:H(C),average:V.length?V.reduce((e,t)=>e+t,0)/V.length:0}},x3=r=>{let L=new Map;for(let C of[...r].sort(D1))L.set(C.date,[...L.get(C.date)??[],C]);return[...L].map(([C,H])=>({date:C,items:H,sum:H.reduce((V,e)=>V+e.amount,0)}))};function A5(r,L){let C=new Intl.NumberFormat(r,{style:"currency",currency:L}),H=new Intl.NumberFormat(r,{style:"percent",maximumFractionDigits:1}),V=new Intl.NumberFormat(r,{minimumFractionDigits:2,maximumFractionDigits:2}),e=new Intl.NumberFormat(r,{minimumFractionDigits:2,maximumFractionDigits:3}),t=new Intl.NumberFormat(r,{maximumFractionDigits:1}),i=new Intl.DateTimeFormat(r,{month:"short"}),o=new Intl.DateTimeFormat(r,{weekday:"short",day:"numeric",month:"long"}),n=new Intl.DateTimeFormat(r,{month:"long",year:"numeric"}),p=new Intl.DateTimeFormat(r,{day:"2-digit",month:"2-digit",year:"numeric"});return{money:M=>C.format(Math.abs(M)<.005?0:M),percent:M=>H.format(M),decimal:M=>V.format(M),plain:M=>e.format(M),axis:(M,A)=>A>=1e4&&M?`${t.format(M/1e3)}k`:t.format(M),month:M=>n.format(R(`${M}-01`)),shortMonth:M=>i.format(R(`${M}-01`)),weekday:M=>o.format(M),day:M=>p.format(M)}}var $=r=>{let L=r.replace(/[^0-9.,]/g,""),C=/^(.*)[.,](\d{1,2})$/.exec(L);return+`${(C?C[1]:L).replace(/[.,]/g,"")||0}.${C?C[2]:0}`},w2=r=>Number.parseFloat(r.replace(",","."));var P=(r,L)=>r.changes.findLast(C=>C.from.slice(0,7)<=L)?.amount??r.amount,d5=(r,L)=>r.changes.findLast(C=>C.from.slice(0,7)<=L)?.from.slice(0,7)??null,p5=({amount:r,changes:L})=>({amount:r,changes:L.filter((C,H)=>C.amount!==(H?L[H-1].amount:r))}),B1=(r,L,C)=>{let H=r.changes.filter(V=>V.from.slice(0,7)!==L);return p5({amount:r.amount,changes:[...H,{from:`${L}-01`,amount:C}].sort((V,e)=>V.from.localeCompare(e.from))})},m5=(r,L,C)=>{let H=d5(r,L);return p5(H===null?{amount:C,changes:r.changes}:{amount:r.amount,changes:r.changes.map(V=>V.from.slice(0,7)===H?{...V,amount:C}:V)})},c3=(r,L,C)=>B1(m5(r,_(L,-1),C),L,P(r,L)),u3=(r,L)=>p5({amount:r.amount,changes:r.changes.filter(C=>C.from!==L)}),j=(r,L)=>(!r.valid_from||r.valid_from.slice(0,7)<=L)&&(!r.valid_until||r.valid_until.slice(0,7)>=L);var x5=r=>r.monthly_expenses.filter(L=>!!L.loan),$2={repaid:0,interest:0,drawn:0,adjusted:0,opened:0},P2=(r,L)=>({repaid:r.repaid+(L.repaid??0),interest:r.interest+(L.interest??0),drawn:r.drawn+(L.drawn??0),adjusted:r.adjusted+(L.adjusted??0),opened:r.opened+(L.opened??0)}),c5=r=>r.opened+r.drawn+r.adjusted-r.repaid,y0=600,l5=.005,s1=r=>Math.round(r*100)/100,s5=r=>{let{year:L,month:C,day:H}=W(r);return(L*12+C)*30+Math.min(H,30)},v5=r=>!!r.valid_from&&r.valid_from.slice(0,7)>=r.loan.balance_date.slice(0,7);function r2(r,L){let{loan:C}=r,H=s5(C.balance_date),V=s5(`${y(L)}-${String(L.getDate()).padStart(2,"0")}`),e=y(L),t=C.balance_date.slice(0,7),i=C.bookings.at(-1)?.date.slice(0,7)??"",o=r.changes.at(-1)?.from.slice(0,7)??"",n=C.balance,p=0,M=H;if(!v5(r)){let v=Math.min(C.payment_day,30),h=((H-v)%30+30)%30;p=C.balance*P(C.interest,t)*h/36e3}let A=new Map,d=[],l=new Map,u=H<=V?n:0,w=0,Z=null,B=0,g=!1;H<=V&&A.set(t,P2($2,v5(r)?{opened:C.balance}:{}));for(let v=0;;v++){let h=_(t,v),{year:z,month:N}=W(`${h}-01`),e1=(z*12+N)*30,p1=P(C.interest,h),J={repaid:0,interest:0,extra:0,drawn:0},g1=b=>{p+=n*p1*(b-M)/36e3,M=b},X2=C.bookings.filter(b=>b.date.startsWith(h)).map(b=>({day:s5(b.date),order:{draw:1,extra:2,balance:3}[b.type],run:()=>{let Q=n;return n=b.type==="draw"?s1(n+b.amount):b.type==="extra"?s1(Math.max(0,n-b.amount)):b.amount,b.type==="draw"&&(J.drawn+=b.amount),b.type==="extra"&&(J.extra+=Q-n,J.repaid+=Q-n),b.type==="draw"?{drawn:b.amount}:b.type==="extra"?{repaid:Q-n}:{adjusted:n-Q}}})),C5=e1+Math.min(C.payment_day,30);C5>H&&X2.push({day:C5,order:0,run:()=>{let b=s1(p);p=0;let Q=n+b,H5=j(r,h)?C.repayment?s1(b+Math.min(n,Math.max(C.repayment.amount,n*(C.repayment.percent??0)/100))):P(r,h):0,R1=H5&&Q-H5<1?Q:H5,j5=n;return n=s1(Q-R1),J.interest+=Math.min(b,R1),J.repaid+=Math.max(0,R1-b),l.set(h,{total:R1,interest:Math.min(b,R1),ahead:C5>V}),j5>0&&n<l5&&(B=s1(R1)),{interest:b,repaid:j5-n}}}),X2.sort((b,Q)=>b.day-Q.day||b.order-Q.order);for(let b of X2){g1(b.day);let Q=b.run();b.day<=V?(A.set(h,P2(A.get(h)??$2,Q)),u=n):w+=Q.interest??0}if(g1(e1+30),d.push({key:h,balance:n,forecast:h>=e,...J}),h<e||h<i)continue;if(n<l5){let b=d.length-1;for(;b>0&&d[b-1].balance<l5;)b--;Z=d[b].key;break}if(r.valid_until&&r.valid_until.slice(0,7)<=h)break;let a0=C.repayment?j(r,h):P(r,h)>n*p1/1200,n0=h<o||(C.interest.changes.at(-1)?.from.slice(0,7)??"")>h||!!r.valid_from&&r.valid_from.slice(0,7)>h;if(!a0&&!n0||v>y0){g=!0;break}}return{months:d,payments:l,balance:u,past:A,paidOff:Z,finalPayment:Z?B:0,residual:Z||g?0:n,endless:g,interestAhead:s1(w)}}function Z3(r){let L=H=>H.repaid+H.interest+H.drawn>0,C=r.slice(Math.max(0,r.findIndex(L)),r.findLastIndex(L)+1);return[...new Set(C.map(H=>H.key.slice(0,4)))].map(H=>{let V=C.filter(t=>t.key.startsWith(H)),e=t=>s1(V.reduce((i,o)=>i+o[t],0));return{year:H,repaid:e("repaid"),interest:e("interest"),balance:V.at(-1).balance,months:V}})}var k0=12,B2=(r,L)=>{let C=_(y(L),1-k0);return[...r.past].reduce((H,[V,e])=>V>=C?P2(H,e):H,$2)},h3=r=>r.reduce((L,C)=>P2(L,C),$2);function S3(r,L,C,H){if(!r.length)return[];let V=r.map(d=>d.loan.balance_date.slice(0,7)),e=V.filter((d,l)=>!v5(r[l])),t=e.length?e.reduce((d,l)=>d>l?d:l):V.reduce((d,l)=>d<l?d:l),i=y(C),o=_(i,H),n=L.map(d=>d.months.at(-1).key),p=[n.reduce((d,l)=>d>l?d:l),o].sort()[0],M=L.map(d=>new Map(d.months.map(l=>[l.key,l.balance]))),A=[];for(let d=t;d<=p;d=_(d,1)){let l=M.reduce((u,w,Z)=>u+(w.get(d)??(d>n[Z]?L[Z].months.at(-1).balance:0)),0);A.push({key:d,balance:s1(l),forecast:d>=i})}return A}var f3=new WeakMap,T2=r=>{if(!("loan"in r)||!r.loan?.repayment)return null;let L=f3.get(r);return L||f3.set(r,L=r2(r,new Date).payments),L},M2=(r,L)=>!!T2(r)&&(T2(r).has(L)||L>r.loan.balance_date.slice(0,7)),D=(r,L)=>M2(r,L)?T2(r).get(L)?.total??0:P(r,L),_2=(r,L)=>{let C={amount:r.amount,changes:r.changes};for(let[H,V]of T2(r)??[])H<=y(L)&&(C=B1(C,H,V.total));return C};var X=(r,L)=>r.specials.reduce((C,H)=>H.date.slice(0,7)===L?C+H.amount:C,0),N1=(r,L)=>j(r,L)?"active":r.valid_from&&r.valid_from.slice(0,7)>L?"planned":"ended",i2=(r,L)=>{let C=W(r.due_date),H=W(`${L}-01`);return((H.year-C.year)*12+H.month-C.month)%r.interval_months===0},v1=(r,L)=>{let C=W(r.due_date),H=E1(L),V=(H.getFullYear()-C.year)*12+H.getMonth()-C.month,e=Math.floor(V/r.interval_months);for(;e2(C,e*r.interval_months)<H;)e++;return e2(C,e*r.interval_months)},o2=(r,L)=>{if(!r.notice_period_days)return null;let C;if(r.renewal_date){let V=e2(W(r.renewal_date),0);C=V>=E1(L)?V:v1({due_date:r.renewal_date,interval_months:12},L)}else if(r.interval_months&&r.due_date)C=v1({due_date:r.due_date,interval_months:r.interval_months},L);else return null;if(r.valid_until&&R(r.valid_until)<=C)return null;let H=new Date(C);return H.setDate(H.getDate()-r.notice_period_days),{deadline:H,renewal:C}},t1=r=>Object.values(r).reduce((L,C)=>L+C,0);function R2(r,L){let{people:C,household:H}=r,V=new Set(r.expense_categories.filter(v=>v.is_savings).map(v=>v.id)),e=()=>Object.fromEntries(C.map(v=>[v.id,0])),t=v=>Object.fromEntries(C.map(h=>[h.id,v(h.id)])),i=e(),o=e(),n=e(),p={own:e(),shared:e()},M={own:e(),shared:e()},A={own:e(),shared:e()},d=(v,h,z)=>{(V.has(h.category_id)?o:v[h.kind])[h.person_id]+=z};for(let v of r.income)v.month.slice(0,7)===L&&(i[v.person_id]+=v.amount);for(let v of r.monthly_expenses)d(p,v,(j(v,L)?D(v,L):0)+X(v,L));for(let v of r.periodic_expenses){if(d(M,v,X(v,L)),!j(v,L))continue;let h=P(v,L),z=h/v.interval_months;n[v.person_id]+=z,d(M,v,H.mode==="accrual"?z:i2(v,L)?h:0)}if(H.variable_enabled)for(let v of r.variable_expenses)v.date.slice(0,7)===L&&d(A,v,v.amount);let l=t1(i),u=t(v=>l?i[v]/l:0),w=v=>{let h=t1(v),z=t(N=>l?h*u[N]:v[N]);return{actual:v,target:z,total:h,balance:t(N=>z[N]-v[N])}},Z=w(t(v=>p.shared[v]+M.shared[v])),B=w(A.shared),g=t(v=>p.own[v]+M.own[v]+A.own[v]+o[v]+Z.target[v]+B.target[v]);return{income:i,share:u,totalIncome:l,ownFixed:p.own,ownPeriodic:M.own,ownVariable:A.own,sharedFixed:p.shared,sharedPeriodic:M.shared,sharedVariable:A.shared,savings:o,provision:n,baseLoad:Z,consumption:B,expenses:g,budget:t(v=>i[v]-g[v])}}function u5(r,L){let C=r.map(i=>({person:i,cents:Math.round(L[i.id]*100)})),H=C.filter(i=>i.cents>0).sort((i,o)=>o.cents-i.cents),V=C.filter(i=>i.cents<0).sort((i,o)=>i.cents-o.cents),e=[],t=0;for(let i of H)for(;i.cents>0&&t<V.length;){let o=V[t],n=Math.min(i.cents,-o.cents);e.push({from:i.person,to:o.person,amount:n/100}),i.cents-=n,o.cents+=n,o.cents===0&&t++}return e}var g3=(r,L)=>Object.fromEntries(Object.keys(r).map(C=>[C,r[C]+L[C]])),b3=(r,L,C=14)=>r.periodic_expenses.map(H=>({expense:H,date:v1(H,L)})).map(H=>({...H,amount:P(H.expense,y(H.date))})).filter(({expense:H,date:V})=>j(H,y(V))).filter(({date:H})=>H<=new Date(L.getFullYear(),L.getMonth(),L.getDate()+C)).sort((H,V)=>H.date.getTime()-V.date.getTime()),O3=(r,L,C=60)=>{let H=E1(L),V=new Date(H.getFullYear(),H.getMonth(),H.getDate()+C);return[...r.monthly_expenses,...r.periodic_expenses].flatMap(e=>{let t=o2(e,L);return t&&t.deadline>=H&&t.deadline<=V?[{expense:e,...t}]:[]}).sort((e,t)=>e.deadline.getTime()-t.deadline.getTime())};var a2=(r,L,C,H)=>{let V=[],e=(t,i,o,n=null)=>{C.type&&C.type!==t||C.person&&i.person_id!==C.person||C.kind&&i.kind!==C.kind||o&&V.push({type:t,category_id:i.category_id,person_id:i.person_id,amount:o,place:n})};for(let t of r.monthly_expenses)e("monthly",t,(j(t,L)?D(t,L):0)+X(t,L));for(let t of r.periodic_expenses)e("periodic",t,X(t,L)),j(t,L)&&e("periodic",t,H==="accrual"?P(t,L)/t.interval_months:i2(t,L)?P(t,L):0);if(r.household.variable_enabled)for(let t of r.variable_expenses)t.date.slice(0,7)===L&&e("variable",t,t.amount,t.place);return V},y3=(r,L,C)=>{let H=new Map;for(let V of r){let e=L(V),t=H.get(e)??{id:e,name:C(e),total:0,people:{}};t.total+=V.amount,t.people[V.person_id]=(t.people[V.person_id]??0)+V.amount,H.set(e,t)}return[...H.values()].filter(V=>V.total>.004).sort((V,e)=>e.total-V.total||V.name.localeCompare(e.name))},k3=(r,L)=>{let C=new Map;for(let H of a2(r,L,{type:"",person:"",kind:""},"accrual"))C.set(H.category_id,(C.get(H.category_id)??0)+H.amount);return C},w3=(r,L,C)=>{let H=new Map(r.expense_categories.map(i=>[i.id,i.name])),V=a2(r,L,C,"accrual"),e=[1,2,3].flatMap(i=>a2(r,_(L,-i),C,"accrual")),t=(i,o,n)=>i.reduce((p,M)=>M.category_id===o&&(!n||M.type===n)?p+M.amount:p,0);return y3(V,i=>i.category_id,i=>H.get(i)??"—").map(i=>({...i,average:t(e,i.id)/3,mainType:["monthly","periodic","variable"].reduce((o,n)=>t(V,i.id,n)>t(V,i.id,o)?n:o)}))},Z5=10,$3=(r,L,C,H,V)=>{let e=a2(r,L,C,"accrual").filter(o=>o.type==="variable"),t=y3(e,o=>o.place??"",o=>o||H);if(t.length<=Z5+1)return t;let i={id:"\0others",name:V,total:0,people:{}};for(let o of t.slice(Z5)){i.total+=o.total;for(let[n,p]of Object.entries(o.people))i.people[n]=(i.people[n]??0)+p}return[...t.slice(0,Z5),i]},h5=["monthly","periodic","variable","savings"],P3=(r,L,C)=>{let H=new Set(r.expense_categories.filter(e=>e.is_savings).map(e=>e.id)),V=!!(C.type||C.person||C.kind);return Array.from({length:12},(e,t)=>{let i=P1(L,t),o={key:i,income:V?null:t1(R2(r,i).income),monthly:0,periodic:0,variable:0,savings:0};for(let n of a2(r,i,C,r.household.mode))o[H.has(n.category_id)?"savings":n.type]+=n.amount;return o})},B3=(r,L)=>{let C=r.filter(H=>H.key<=L);return C.length?C:r},F2=r=>h5.reduce((L,C)=>L+r[C],0),I1=(r,L=4)=>{if(r<=0)return[0];let C=r/L,H=10**Math.floor(Math.log10(C)),V=[1,2,2.5,5,10].map(e=>e*H).find(e=>e>=C);return Array.from({length:Math.ceil(r/V-1e-9)+1},(e,t)=>t*V)};var E2=(r,L)=>{let C=k3(r,L);return r.expense_categories.flatMap(H=>{let{limit:V}=H;if(!V)return[];let e=C.get(H.id)??0;return[{category:H,limit:V,spent:e,left:V-e}]}).sort((H,V)=>H.left/H.limit-V.left/V.limit||H.category.name.localeCompare(V.category.name))},T3=(r,L)=>r===y(L)?W(t2(r)).day-L.getDate()+1:null;var f=c`
  :host { font: 400 var(--fs-body)/1.5 var(--font-text); color: var(--ink); -webkit-font-smoothing: antialiased; }
  *, *::before, *::after { box-sizing: border-box; }
  p, h1, h2, h3, ul, dl, dd { margin: 0; padding: 0; }
  ul { list-style: none; }
  h1, h2, h3 { font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; }
  h1 { font-size: var(--fs-hero); }
  h2 { font-size: var(--fs-large); }
  h3 { font-size: var(--fs-body); }
  button, input, select { font: inherit; color: inherit; }
  .stack { display: flex; flex-direction: column; gap: var(--sp-4); }
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--sp-4);
    min-width: 0;
    padding: var(--sp-5);
    border-radius: var(--r-card);
    background: var(--surface);
    box-shadow: var(--shadow-sm);
  }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--sp-2);
    min-height: var(--target);
    padding: 0 var(--sp-5);
    border: 1px solid var(--border);
    border-radius: var(--r-field);
    background: var(--surface);
    font-weight: 600;
    cursor: pointer;
  }
  .btn svg, .icon-btn svg { width: 22px; height: 22px; flex: none; }
  .btn--primary { background: var(--ink); border-color: var(--ink); color: var(--surface); }
  .btn--danger { background: var(--danger); border-color: var(--danger); color: #fff; }
  .btn--small { min-height: 40px; padding: 0 var(--sp-4); font-size: 0.9375rem; }
  .btn--quiet { border-color: transparent; background: none; color: var(--ink-soft); }
  .icon-btn--quiet { border-color: transparent; background: none; color: var(--ink-soft); }
  .btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn-row { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
  .icon-btn {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    border: 1px solid var(--border);
    border-radius: 50%;
    background: var(--surface);
    cursor: pointer;
  }
  .field { display: flex; flex-direction: column; min-width: 0; gap: var(--sp-1); font-weight: 600; }
  .input {
    /* Safari's own date and select fields ignore our width and height, so all fields are drawn by us */
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    min-width: 0;
    max-width: 100%;
    margin: 0;
    min-height: var(--target);
    padding: 0 var(--sp-4);
    border: 1px solid var(--border-strong);
    border-radius: var(--r-field);
    background: var(--surface);
    /* Not smaller: iPhones zoom in on fields below 16px */
    font-size: 1rem;
    font-weight: 400;
  }
  button:focus-visible, .input:focus-visible, .file:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  .fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: var(--sp-4); }
  .fields > .wide { grid-column: 1 / -1; }
  .input--amount { text-align: right; font-variant-numeric: tabular-nums; }
  select.input {
    padding-right: 40px;
    background: var(--surface) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23808080' d='M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z'/%3E%3C/svg%3E") no-repeat right 10px center / 22px;
    text-overflow: ellipsis;
  }
  input.input[type="date"] { height: var(--target); }
  .input::-webkit-date-and-time-value { margin: 0; text-align: left; }
  .chips { display: flex; flex-wrap: wrap; gap: var(--sp-2); }
  .chip {
    min-height: 40px;
    padding: 0 var(--sp-3);
    border: 1px solid var(--border);
    border-radius: var(--r-pill);
    background: var(--surface);
    cursor: pointer;
  }
  .chip[aria-pressed="true"] { border-color: var(--ink); background: var(--ink); color: var(--surface); }
  .segments { display: flex; gap: var(--sp-1); padding: var(--sp-1); border-radius: 12px; background: var(--surface-2); }
  .segments button { flex: 1; min-height: 40px; padding: 0 var(--sp-3); border: 0; border-radius: 9px; background: none; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
  .segments button[aria-pressed="true"] { background: var(--surface); color: var(--ink); box-shadow: 0 1px 2px rgb(0 0 0 / 0.12); }
  .group { display: flex; flex-direction: column; gap: var(--sp-2); }
  .group > .label { font-weight: 600; }
  .total { display: flex; justify-content: space-between; gap: var(--sp-3); font-weight: 600; }
  .person { display: inline-flex; align-items: center; gap: 6px; }
  .person::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: var(--person); }
  .soft { color: var(--ink-soft); }
  .small { font-size: var(--fs-small); }
  .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
  .error-text { color: var(--danger); font-weight: 600; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
  @keyframes sheet-in { from { transform: translateY(40px); opacity: 0; } }
`;var D2=c`
  .limit { display: grid; gap: 2px; }
  .limit__line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--sp-3); }
  .limit__left { font-weight: 600; }
  .limit__left--over { color: var(--danger); }
  .limit__bar { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
  .limit__bar i { display: block; height: 100%; border-radius: 4px; background: var(--accent); }
  .limit__bar i.over { background: var(--danger); }
`,N2=(r,L,C,H=null)=>{let V=r.left<-.005;return a`<div class="limit">
    <p class="limit__line"><span>${r.category.name}</span>
      <span class="limit__left num ${V?"limit__left--over":""}">${L(V?"limit.over":"limit.left",{amount:C.money(Math.abs(r.left))})}</span></p>
    <div class="limit__bar"><i class=${V?"over":""} style="width:${Math.max(0,Math.min(100,r.spent/r.limit*100))}%"></i></div>
    <p class="limit__line soft small"><span class="num">${L("limit.of",{spent:C.money(r.spent),limit:C.money(r.limit)})}</span>${H??""}</p>
  </div>`};var O=class extends E{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}shouldUpdate(){return!!this.store.data}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};s([S({attribute:!1})],O.prototype,"store",2),s([S({attribute:!1})],O.prototype,"t",2),s([S({attribute:!1})],O.prototype,"format",2);var S5=8,_3="family_budget.payer",R3="family_budget.payment",f5=()=>{try{return JSON.parse(localStorage.getItem(R3)??"{}")??{}}catch{return{}}},w0=(r,L)=>{try{localStorage.setItem(R3,JSON.stringify({...f5(),[r]:L}))}catch{}},$0=()=>{try{return localStorage.getItem(_3)}catch{return null}},P0=r=>{try{localStorage.setItem(_3,r)}catch{}},i1=class extends O{constructor(){super(...arguments);this.compact=!1;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.data,H=G(new Date),{month:V}=this.store,e=C.people.find(t=>t.id===$0())??C.people[0];this.draft=this.entry?{...this.entry,amount:this.format.decimal(this.entry.amount)}:{amount:"",date:this.compact?"":H.startsWith(V)?H:`${V}-01`,category_id:n5(C.expense_categories,C.variable_expenses)[0]?.id??"",person_id:e.id,kind:"shared",place:null,note:null,payment_method_id:f5()[e.id]??null}}firstUpdated(){this.compact||this.amountInput.focus()}willUpdate(C){let{people:H,expense_categories:V,payment_methods:e}=this.store.data;H.some(t=>t.id===this.draft.person_id)||this.set({person_id:H[0].id}),V.some(t=>t.id===this.draft.category_id)||this.set({category_id:V[0]?.id??""}),this.draft.payment_method_id&&!e.some(t=>t.id===this.draft.payment_method_id)&&this.set({payment_method_id:null})}setPayer(C){this.set({person_id:C,...!this.entry&&C!==this.draft.person_id&&{payment_method_id:f5()[C]??null}})}get date(){return this.draft.date||G(new Date)}set(C){this.draft={...this.draft,...C}}async submit(C){let{store:H,draft:V,format:e,t}=this,i=$(V.amount),o=this.compact?this.date:V.date;if(!i||!o){i||this.amountInput.focus();return}this.busy=!0;let n,p=await H.attempt(async()=>{n=await H.save("variable_expenses",{...V,date:o,amount:i})});if(this.busy=!1,!!p){if(!this.entry){P0(V.person_id),H.data?.payment_methods.length&&w0(V.person_id,V.payment_method_id??null);let M=H.data?.expense_categories.find(A=>A.id===V.category_id)?.name??"";H.tell({text:t("booking.booked",{text:`${M} · ${e.money(i)}`}),undo:()=>H.discard("variable_expenses",n.id)})}H.showMonth(o.slice(0,7)),this.compact?this.set({amount:"",note:null,place:null,date:""}):C?(this.set({amount:"",note:null}),await this.updateComplete,this.amountInput.focus()):this.dispatchEvent(new CustomEvent("done"))}}progress(){let{draft:C,format:H,t:V}=this;if(this.entry)return m;let e=this.date.slice(0,7),t=E2(this.store.data,e).find(p=>p.category.id===C.category_id);if(t){let p=$(C.amount);if(this.compact&&!p)return m;let M=t.left-p,A=p?a`<strong class="num ${M<-.005?"limit__left--over":""}">${V(M<-.005?"limit.after_over":"limit.after",{amount:H.money(Math.abs(M))})}</strong>`:m;return N2(t,V,H,A)}let{spent:i,average:o}=v3(this.store.data.variable_expenses,C.category_id,e);if(!i&&!o)return m;let n=this.store.data.expense_categories.find(p=>p.id===C.category_id)?.name??"";return a`<div class="group small">
      <p class="total soft"><span>${V("booking.progress",{name:n,amount:H.money(i),month:H.month(e)})}</span>
        ${o?a`<span class="num">${V("booking.average",{amount:H.money(o)})}</span>`:m}</p>
      ${o?a`<div class="bar"><i class=${i>o?"over":""} style="width:${Math.min(100,i/o*100)}%"></i></div>`:m}
    </div>`}render(){let{t:C,draft:H}=this,V=this.store.data,e=n5(V.expense_categories,V.variable_expenses),t=e.filter((A,d)=>d<S5||A.id===H.category_id),i=s3(V.variable_expenses),o=l3(V.payment_methods,V.variable_expenses).filter(A=>!A.person_id||A.person_id===H.person_id||A.id===H.payment_method_id),n=(A,d,l)=>a`<button type="button" class="chip" aria-pressed=${d?"true":"false"} @click=${l}>${A}</button>`,p=A=>A.target.value,M=a`<div class="group" role="group" aria-labelledby="l-kind">
        <span class="label" id="l-kind">${C("field.kind")}</span>
        <div class="chips">${["shared","own"].map(A=>n(C(`kind.${A}`),A===H.kind,()=>this.set({kind:A})))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-place">
        <span class="label" id="l-place">${C("field.place")}</span>
        ${i.length?a`<div class="chips">${i.slice(0,S5).map(A=>n(A,A===H.place,()=>this.set({place:A===H.place?null:A})))}</div>`:m}
        <input class="input" maxlength="200" list="places" autocomplete="off" aria-labelledby="l-place" placeholder=${C("field.place_example")}
          .value=${H.place??""} @input=${A=>this.set({place:p(A)})} />
        <datalist id="places">${i.map(A=>a`<option value=${A}></option>`)}</datalist>
      </div>
      <div class="fields">
        <label class="field">${C("field.date")}
          <input class="input" type="date" required .value=${this.compact?this.date:H.date} @input=${A=>this.set({date:p(A)})} />
        </label>
        <label class="field">${C("field.note")}
          <input class="input" maxlength="200" autocomplete="off" .value=${H.note??""} @input=${A=>this.set({note:p(A)})} />
        </label>
      </div>`;return a`<form @submit=${A=>(A.preventDefault(),void this.submit(!1))}>
      <label class="field">${C("field.amount")}
        <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${this.format.decimal(0)}
          .value=${H.amount} @input=${A=>this.set({amount:p(A)})} />
      </label>
      <div class="group" role="group" aria-labelledby="l-category">
        <span class="label" id="l-category">${C("field.category")}</span>
        <div class="chips">${t.map(A=>n(A.name,A.id===H.category_id,()=>this.set({category_id:A.id})))}</div>
        ${e.length>S5?a`<select class="input" aria-label=${C("field.category")} @change=${A=>this.set({category_id:p(A)})}>
              ${[...e].sort((A,d)=>A.name.localeCompare(d.name)).map(A=>a`<option value=${A.id} .selected=${A.id===H.category_id}>${A.name}</option>`)}
            </select>`:m}
      </div>
      ${this.progress()}
      <div class="group" role="group" aria-labelledby="l-payer">
        <span class="label" id="l-payer">${C("field.payer")}</span>
        <div class="chips">${V.people.map(A=>n(A.name,A.id===H.person_id,()=>this.setPayer(A.id)))}</div>
      </div>
      ${o.length?a`<div class="group" role="group" aria-labelledby="l-method">
            <span class="label" id="l-method">${C("payment.field")}</span>
            <div class="chips">${o.map(A=>n(A.name,A.id===H.payment_method_id,()=>this.set({payment_method_id:A.id===H.payment_method_id?null:A.id})))}</div>
          </div>`:m}
      ${this.compact?a`<details><summary>${C("booking.more")}</summary><div class="stack">${M}</div></details>`:M}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${C(this.entry?"common.save":"booking.book")}</button>
        ${this.entry||this.compact?m:a`<button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.submit(!0)}>${C("booking.book_more")}</button>`}
      </div>
    </form>`}};i1.styles=[f,D2,c`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      #amount { min-height: 60px; font-size: 1.75rem; font-weight: 600; }
      summary { width: fit-content; padding: var(--sp-1) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .stack { padding-top: var(--sp-3); }
      .bar { position: relative; height: 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
      .bar i { display: block; height: 100%; background: var(--accent); }
      .bar i.over { background: var(--danger); }
    `],s([S({attribute:!1})],i1.prototype,"entry",2),s([S({type:Boolean})],i1.prototype,"compact",2),s([x()],i1.prototype,"draft",2),s([x()],i1.prototype,"busy",2),s([u1("#amount")],i1.prototype,"amountInput",2);var x1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},I2=r=>(...L)=>({_$litDirective$:r,values:L}),W1=class{constructor(L){}get _$AU(){return this._$AM._$AU}_$AT(L,C,H){this._$Ct=L,this._$AM=C,this._$Ci=H}_$AS(L,C){return this.update(L,C)}update(L,C){return this.render(...C)}};var{I:B0}=A3,F3=r=>r;var D3=r=>r.strings===void 0,E3=()=>document.createComment(""),z1=(r,L,C)=>{let H=r._$AA.parentNode,V=L===void 0?r._$AB:L._$AA;if(C===void 0){let e=H.insertBefore(E3(),V),t=H.insertBefore(E3(),V);C=new B0(e,t,r,r.options)}else{let e=C._$AB.nextSibling,t=C._$AM,i=t!==r;if(i){let o;C._$AQ?.(r),C._$AM=r,C._$AP!==void 0&&(o=r._$AU)!==t._$AU&&C._$AP(o)}if(e!==V||i){let o=C._$AA;for(;o!==e;){let n=F3(o).nextSibling;F3(H).insertBefore(o,V),o=n}}}return C},Z1=(r,L,C=r)=>(r._$AI(L,C),r),T0={},W2=(r,L=T0)=>r._$AH=L,N3=r=>r._$AH,z2=r=>{r._$AR(),r._$AA.remove()};var q=I2(class extends W1{constructor(r){if(super(r),r.type!==x1.PROPERTY&&r.type!==x1.ATTRIBUTE&&r.type!==x1.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!D3(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[L]){if(L===K||L===m)return L;let C=r.element,H=r.name;if(r.type===x1.PROPERTY){if(L===C[H])return K}else if(r.type===x1.BOOLEAN_ATTRIBUTE){if(!!L===C.hasAttribute(H))return K}else if(r.type===x1.ATTRIBUTE&&C.getAttribute(H)===L+"")return K;return W2(r),L}});var g5="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var b5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var O5="M15 15V17H18V20H20V17H23V15H20V12H18V15M14.97 11.61C14.85 10.28 13.59 8.97 12 9C10.3 9.03 9 10.3 9 12C9 13.7 10.3 14.94 12 15C12.38 15 12.77 14.92 13.14 14.77C13.41 13.67 13.86 12.63 14.97 11.61M13 16H7C7 14.9 6.11 14 5 14V10C6.11 10 7 9.11 7 8H17C17 9.11 17.9 10 19 10V10.06C19.67 10.06 20.34 10.18 21 10.4V6H3V18H13.32C13.1 17.33 13 16.66 13 16Z";var y5="M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z";var k5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var w5="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var $5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var n2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var U2="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var P5="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z";var c1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var B5="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var T5="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13.5,16V19H10.5V16H8L12,12L16,16H13.5M13,9V3.5L18.5,9H13Z";var _5="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var r1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var R5="M3,22L4.5,20.5L6,22L7.5,20.5L9,22L10.5,20.5L12,22L13.5,20.5L15,22L16.5,20.5L18,22L19.5,20.5L21,22V2L19.5,3.5L18,2L16.5,3.5L15,2L13.5,3.5L12,2L10.5,3.5L9,2L7.5,3.5L6,2L4.5,3.5L3,2M18,9H6V7H18M18,13H6V11H18M18,17H6V15H18V17Z";var F5="M12,3C10.73,3 9.6,3.8 9.18,5H3V7H4.95L2,14C1.53,16 3,17 5.5,17C8,17 9.56,16 9,14L6.05,7H9.17C9.5,7.85 10.15,8.5 11,8.83V20H2V22H22V20H13V8.82C13.85,8.5 14.5,7.85 14.82,7H17.95L15,14C14.53,16 16,17 18.5,17C21,17 22.56,16 22,14L19.05,7H21V5H14.83C14.4,3.8 13.27,3 12,3M12,5A1,1 0 0,1 13,6A1,1 0 0,1 12,7A1,1 0 0,1 11,6A1,1 0 0,1 12,5M5.5,10.25L7,14H4L5.5,10.25M18.5,10.25L20,14H17L18.5,10.25Z";var k=r=>I`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${r}></path></svg>`;var W3=[1,2,3,6,12,24],I3=24,_0=12,R0=[14,28,30,42,60,90,180],A2=r=>W3.includes(r)?`interval.${r}`:"interval.n",V1=class extends O{constructor(){super(...arguments);this.type="monthly_expenses";this.prices={amount:0,changes:[]};this.from="";this.past={before:"",from:""};this.busy=!1;this.enterPast=()=>{let C=$(this.past.before),H=this.past.from||this.pastMonths[0];!C||!H||(this.prices=c3(this.prices,H,C),this.past={before:"",from:""})};this.submit=async C=>{if(C.preventDefault(),!this.periodOk)return;this.enterPast();let{interval_months:H,due_date:V,specials:e,loan:t,...i}=this.draft,o={...i,description:i.description.trim(),...this.newPrices};this.busy=!0;let n=await this.store.attempt(()=>this.type==="periodic_expenses"?this.store.save("periodic_expenses",{...o,interval_months:H,due_date:V}):this.store.save("monthly_expenses",o));this.busy=!1,n&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let C=this.store.data,H={interval_months:12,due_date:`${this.store.month}-01`};this.draft=this.entry?{...H,...this.entry,amount:this.format.decimal(D(this.entry,this.store.month))}:{...H,description:"",category_id:this.categories[0]?.id??"",person_id:C.people[0].id,kind:"shared",amount:"",valid_from:null,valid_until:null,notice_period_days:null,renewal_date:null},this.entry&&(this.prices={amount:this.entry.amount,changes:this.entry.changes},this.from=this.months.includes(this.store.month)?this.store.month:"")}get months(){let{valid_from:C,valid_until:H}=this.draft;return Array.from({length:I3+_0+1},(V,e)=>_(this.store.month,e-I3)).filter(V=>(!C||V>C.slice(0,7))&&(!H||V<=H.slice(0,7)))}get calculated(){return!!this.entry&&M2(this.entry,this.store.month)}get amountChanged(){return!!this.entry&&!this.calculated&&$(this.draft.amount)!==P(this.prices,this.store.month)}get newPrices(){let C=$(this.draft.amount);return this.entry?this.amountChanged?this.from&&this.months.includes(this.from)?B1(this.prices,this.from,C):m5(this.prices,this.store.month,C):this.prices:{amount:C,changes:[]}}priceChoice(){if(!this.amountChanged||!$(this.draft.amount))return m;let{t:C,format:H,months:V}=this,e=d5(this.prices,this.store.month),t=V.includes(this.from)?this.from:"",i=V.includes(this.store.month)?this.store.month:V.at(-1);return a`<div class="group price" role="radiogroup" aria-labelledby="price">
      <span class="label" id="price">${C("price.question")}</span>
      ${i?a`<label class="option"><input type="radio" name="price" .checked=${q(!!t)} @change=${()=>this.from=i} />
            <span>${C("price.from")}
              <select class="input" aria-label=${C("price.from")} @change=${o=>this.from=o.target.value}>
                ${V.map(o=>a`<option value=${o} .selected=${o===(t||i)}>${H.month(o)}</option>`)}
              </select>
              <span class="soft small">${C("price.from_help")}</span></span></label>`:m}
      <label class="option"><input type="radio" name="price" .checked=${q(!t)} @change=${()=>this.from=""} />
        <span>${C("price.correct")}
          <span class="soft small">${e?C("price.correct_since",{month:H.month(e)}):C("price.correct_all")}</span></span></label>
    </div>`}history(){let{t:C,format:H,prices:V}=this;if(!V.changes.length)return m;let e=t=>{let i=!this.amountChanged;this.prices=u3(V,t),i&&this.set({amount:H.decimal(P(this.prices,this.store.month))})};return a`<div class="group">
      <span class="label">${C("price.history")}</span>
      <ul class="history">
        <li><span>${C("price.first")}</span><span class="num">${H.money(V.amount)}</span><span></span></li>
        ${V.changes.map((t,i)=>{let o=i?V.changes[i-1].amount:V.amount,n=H.month(t.from.slice(0,7));return a`<li><span>${C("price.since",{month:n})}
              ${o?a`<span class="soft small">${t.amount>o?"+":"−"}${H.percent(Math.abs(t.amount/o-1))}</span>`:m}</span>
            <span class="num">${H.money(t.amount)}</span>
            <button type="button" class="icon-btn icon-btn--quiet" aria-label=${C("price.remove",{month:n})} @click=${()=>e(t.from)}>${k(c1)}</button></li>`})}
      </ul>
    </div>`}get pastMonths(){return this.months.filter(C=>C<=this.store.month).reverse()}pastChange(){let{t:C,format:H,past:V,pastMonths:e}=this;if(!this.entry||!e.length)return m;let t=V.from||e[0];return a`<details>
      <summary>${C("price.past")}</summary>
      <div class="group past">
        <p class="soft small">${C("price.past_help",{amount:H.money(P(this.prices,t)),month:H.month(t)})}</p>
        <div class="fields">
          <label class="field">${C("price.before")}
            <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)} .value=${q(V.before)}
              @input=${i=>this.past={...V,before:i.target.value}}
              @keydown=${i=>i.key==="Enter"&&(i.preventDefault(),this.enterPast())} />
          </label>
          <label class="field">${C("price.changed_in")}
            <select class="input" @change=${i=>this.past={...V,from:i.target.value}}>
              ${e.map(i=>a`<option value=${i} .selected=${i===t}>${H.month(i)}</option>`)}
            </select>
          </label>
        </div>
        <div class="btn-row"><button type="button" class="btn" ?disabled=${!$(V.before)} @click=${this.enterPast}>${C("price.take_over")}</button></div>
      </div>
    </details>`}get categories(){return[...this.store.data.expense_categories].sort((C,H)=>C.name.localeCompare(H.name))}set(C){this.draft={...this.draft,...C}}get periodOk(){let{valid_from:C,valid_until:H}=this.draft;return!C||!H||H>=C}hint(){let{t:C,draft:H,format:V}=this;if(!H.notice_period_days)return m;let e=this.type==="periodic_expenses"&&H.due_date,t=o2(e?H:{...H,interval_months:void 0},new Date);return a`<p class="soft">${t?C("contract.deadline",{renewal:V.day(t.renewal),deadline:V.day(t.deadline)}):C("contract.no_renewal")}</p>`}render(){let{t:C,draft:H}=this,V=this.store.data,e=this.type==="periodic_expenses",t=M=>M.target.value,i=(M,A,d)=>a`<option value=${M} .selected=${d}>${A}</option>`,o=(M,A)=>a`<label class="field">${C(M)}
      <input class="input" type="date" .value=${H[A]??""} @input=${d=>this.set({[A]:t(d)||null})} />
    </label>`,n=[...new Set([...W3,H.interval_months])].sort((M,A)=>M-A),p=[...new Set([...R0,...H.notice_period_days?[H.notice_period_days]:[]])].sort((M,A)=>M-A);return a`<form @submit=${this.submit}>
      <div class="fields">
        <label class="field wide">${C("field.description")}
          <input class="input" required maxlength="200" autocomplete="off" pattern=".*\\S.*"
            .value=${H.description} @input=${M=>this.set({description:t(M)})} />
        </label>
        <label class="field">${C("field.amount")}
          <input class="input input--amount" required ?readonly=${this.calculated} inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
            .value=${H.amount} @input=${M=>this.set({amount:t(M)})} />
        </label>
        <label class="field">${C("field.category")}
          <select class="input" @change=${M=>this.set({category_id:t(M)})}>
            ${this.categories.map(M=>i(M.id,M.name,M.id===H.category_id))}
          </select>
        </label>
        <label class="field">${C("field.contract_payer")}
          <select class="input" @change=${M=>this.set({person_id:t(M)})}>
            ${V.people.map(M=>i(M.id,M.name,M.id===H.person_id))}
          </select>
        </label>
        <label class="field">${C("field.kind")}
          <select class="input" @change=${M=>this.set({kind:t(M)})}>
            ${["shared","own"].map(M=>i(M,C(`kind.${M}`),M===H.kind))}
          </select>
        </label>
        ${V.payment_methods.length?a`<label class="field">${C("payment.field")}
              <select class="input" @change=${M=>this.set({payment_method_id:t(M)||null})}>
                ${i("",C("field.none"),!H.payment_method_id)}
                ${[...V.payment_methods].sort((M,A)=>M.name.localeCompare(A.name)).map(M=>i(M.id,M.name,M.id===H.payment_method_id))}
              </select>
            </label>`:m}
        ${e?a`<label class="field">${C("field.interval")}
                <select class="input" @change=${M=>this.set({interval_months:+t(M)})}>
                  ${n.map(M=>i(M,C(A2(M),{n:M}),M===H.interval_months))}
                </select>
              </label>
              <label class="field">${C("field.due_date")}
                <input class="input" type="date" required .value=${H.due_date} @input=${M=>this.set({due_date:t(M)})} />
              </label>`:m}
      </div>
      ${this.calculated?a`<p class="soft">${C("contract.calculated")}</p>`:a`${this.priceChoice()}${this.history()}${this.pastChange()}`}
      ${e&&$(H.amount)?a`<p class="soft">${C("contract.provision",{amount:this.format.money($(H.amount)/H.interval_months)})}</p>`:m}
      <div class="fields">
        ${o("field.valid_from","valid_from")}${o("field.valid_until","valid_until")}
        <p class="soft small wide">${C("contract.validity_help")}</p>
        <label class="field">${C("field.notice_period")}
          <select class="input" @change=${M=>this.set({notice_period_days:t(M)?+t(M):null})}>
            ${i("",C("field.none"),!H.notice_period_days)}
            ${p.map(M=>i(M,C("notice.days",{n:M}),M===H.notice_period_days))}
          </select>
        </label>
        ${o("field.renewal","renewal_date")}
      </div>
      ${this.hint()}
      ${this.periodOk?m:a`<p class="error-text" role="alert">${C("contract.period_wrong")}</p>`}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy||!this.periodOk}>${C("common.save")}</button>
        ${this.entry?a`<button type="button" class="btn" @click=${()=>this.dispatchEvent(new CustomEvent("specials"))}>${C("special.title")}${this.entry.specials.length?` (${this.entry.specials.length})`:""}</button>
            <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("remove"))}>${C("contract.remove")}</button>`:m}
      </div>
    </form>`}};V1.styles=[f,c`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .price { padding: var(--sp-4); border: 1px solid var(--accent); border-radius: var(--r-field); }
      .option { display: grid; grid-template-columns: auto 1fr; gap: var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { display: block; }
      .option .input { margin: var(--sp-1) 0; }
      summary { width: fit-content; padding: var(--sp-3) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      .past { padding-top: var(--sp-3); }
      .history li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 44px; }
      .history li + li { border-top: 1px solid var(--border); }
    `],s([S()],V1.prototype,"type",2),s([S({attribute:!1})],V1.prototype,"entry",2),s([x()],V1.prototype,"draft",2),s([x()],V1.prototype,"prices",2),s([x()],V1.prototype,"from",2),s([x()],V1.prototype,"past",2),s([x()],V1.prototype,"busy",2);var d2=200,E5=10,z3=24,U1=48,F0=8,o1=class extends E{constructor(){super(...arguments);this.months=[];this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect();this.active=Math.min(this.months.length-1,Math.max(0,Math.round((C.clientX-H.left-U1)/this.step())))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(this.months.length-1,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){let C=this.months.findIndex(H=>H.forecast);return this.active>=0?Math.min(this.active,this.months.length-1):C<0?this.months.length-1:C}step(){return(this.width-U1-F0)/Math.max(1,this.months.length-1)}render(){let{months:C,t:H,format:V,width:e}=this;if(C.length<2)return m;let t=I1(Math.max(...C.map(Z=>Z.balance)),3),i=t.at(-1)||1,o=Z=>E5+(d2-E5-z3)*(1-Z/i),n=Z=>U1+this.step()*Z,p=C.map((Z,B)=>`${n(B).toFixed(1)},${o(Z.balance).toFixed(1)}`),M=C.findIndex(Z=>Z.forecast),A=M<0?p:p.slice(0,M),d=M<0?[]:p.slice(Math.max(0,M-1)),l=this.shown,u=C.flatMap((Z,B)=>Z.key.endsWith("-01")?[B]:[]),w=Math.ceil(u.length*44/(e-U1));return a`
      <p class="read small"><span>${V.month(C[l].key)}${C[l].forecast?a` <span class="soft">${H("loan.forecast")}</span>`:m}</span>
        <strong class="num">${V.money(C[l].balance)}</strong></p>
      <svg viewBox="0 0 ${e} ${d2}" height=${d2} tabindex="0" role="img" aria-label=${H("loan.chart_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${Z=>Z.pointerType==="mouse"&&(this.active=-1)}>
        ${t.map(Z=>I`<line class="rule" x1=${U1} x2=${e} y1=${o(Z)} y2=${o(Z)}></line>
          <text x=${U1-8} y=${o(Z)+4} text-anchor="end">${V.axis(Z,i)}</text>`)}
        ${u.filter((Z,B)=>B%w===0).map(Z=>I`<text x=${Math.min(n(Z),e-14)} y=${d2-6} text-anchor="middle">${C[Z].key.slice(0,4)}</text>`)}
        <line class="cross" x1=${n(l)} x2=${n(l)} y1=${E5} y2=${d2-z3}></line>
        <polyline class="line" points=${A.join(" ")}></polyline>
        <polyline class="line line--ahead" points=${d.join(" ")}></polyline>
        <circle class="dot" cx=${n(l)} cy=${o(C[l].balance)} r="5"></circle>
      </svg>`}};o1.styles=[f,c`
      :host { display: block; }
      svg { display: block; width: 100%; touch-action: pan-y; cursor: pointer; }
      svg:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
      text { fill: var(--ink-soft); font: 400 12px var(--font-text); font-variant-numeric: tabular-nums; }
      .rule { stroke: var(--border); stroke-width: 1; }
      .line { fill: none; stroke: var(--series-1); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
      .line--ahead { stroke-dasharray: 2 6; }
      .cross { stroke: var(--ink-soft); stroke-width: 1; }
      .dot { fill: var(--series-1); stroke: var(--surface); stroke-width: 2; }
      .read { display: flex; justify-content: space-between; gap: var(--sp-3); margin-bottom: var(--sp-1); }
    `],s([S({attribute:!1})],o1.prototype,"months",2),s([S({attribute:!1})],o1.prototype,"t",2),s([S({attribute:!1})],o1.prototype,"format",2),s([x()],o1.prototype,"active",2),s([x()],o1.prototype,"width",2);var U3=(r,L,C)=>{let H=new Map;for(let V=L;V<=C;V++)H.set(r[V],V);return H},D5=I2(class extends W1{constructor(r){if(super(r),r.type!==x1.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,L,C){let H;C===void 0?C=L:L!==void 0&&(H=L);let V=[],e=[],t=0;for(let i of r)V[t]=H?H(i,t):t,e[t]=C(i,t),t++;return{values:e,keys:V}}render(r,L,C){return this.dt(r,L,C).values}update(r,[L,C,H]){let V=N3(r),{values:e,keys:t}=this.dt(L,C,H);if(!Array.isArray(V))return this.ut=t,e;let i=this.ut??=[],o=[],n,p,M=0,A=V.length-1,d=0,l=e.length-1;for(;M<=A&&d<=l;)if(V[M]===null)M++;else if(V[A]===null)A--;else if(i[M]===t[d])o[d]=Z1(V[M],e[d]),M++,d++;else if(i[A]===t[l])o[l]=Z1(V[A],e[l]),A--,l--;else if(i[M]===t[l])o[l]=Z1(V[M],e[l]),z1(r,o[l+1],V[M]),M++,l--;else if(i[A]===t[d])o[d]=Z1(V[A],e[d]),z1(r,V[M],V[A]),A--,d++;else if(n===void 0&&(n=U3(t,d,l),p=U3(i,M,A)),n.has(i[M]))if(n.has(i[A])){let u=p.get(t[d]),w=u!==void 0?V[u]:null;if(w===null){let Z=z1(r,V[M]);Z1(Z,e[d]),o[d]=Z}else o[d]=Z1(w,e[d]),z1(r,V[M],w),V[u]=null;d++}else z2(V[A]),A--;else z2(V[M]),M++;for(;d<=l;){let u=z1(r,o[l+1]);Z1(u,e[d]),o[d++]=u}for(;M<=A;){let u=V[M++];u!==null&&z2(u)}return this.ut=t,W2(r,o),K}});var h1=(r,L)=>{let C=[];for(let H=r.find(V=>V.id===L);H&&!C.includes(H.id);){C.push(H.id);let V=H.via;H=r.find(e=>e.id===V)}return C},G3=(r,L,C)=>h1(r,L.payment_method_id).includes(C),p2=r=>[...r.monthly_expenses,...r.periodic_expenses],Q3=r=>"interval_months"in r,E0=(r,L)=>(j(r,L)&&(!Q3(r)||i2(r,L))?D(r,L):0)+X(r,L),K3=(r,L)=>j(r,L)?D(r,L)/(Q3(r)?r.interval_months:1):0,G2=(r,L)=>r.household.variable_enabled?r.variable_expenses.filter(C=>C.date.startsWith(L)):[];function j3(r,L,C){let H=r.payment_methods,V=[...(C==="variable"?[]:p2(r)).map(o=>[o,E0(o,L)]),...(C==="fixed"?[]:G2(r,L)).map(o=>[o,o.amount])],e=new Map,t=0;for(let[o,n]of V){if(Math.abs(n)<.005)continue;let p=h1(H,o.payment_method_id).map(u=>H.find(w=>w.id===u));if(!p.length){t+=n;continue}let M=p.at(-1),A=p.at(-2)??null,d=e.get(M.id)??{method:M,total:0,groups:[]};e.set(M.id,d);let l=d.groups.find(u=>u.method===A);l||d.groups.push(l={method:A,total:0,items:[]}),d.total+=n,l.total+=n,l.items.push({entry:o,amount:n,through:p.length>2?p[0]:null})}let i=[...e.values()].sort((o,n)=>n.total-o.total);for(let o of i){o.groups.sort((n,p)=>+!!n.method-+!!p.method||p.total-n.total);for(let n of o.groups)n.items.sort((p,M)=>M.amount-p.amount)}return{accounts:i,assigned:i.reduce((o,n)=>o+n.total,0),unassigned:t}}var q3=["#1c9c8f","#6474d6","#c4852a","#a274c9","#d6586f"],U=r=>q3[r%q3.length];var Q2="-",Y=class extends O{constructor(){super(...arguments);this.unfolded=new Set;this.open=!1;this.bookings=!1;this.target="";this.picked=new Set;this.onlyOpen=!0;this.person="";this.busy=!1;this.close=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.startAssigning=()=>{this.picked=new Set,this.target="",this.person="",this.bookings=this.only==="variable"||this.only!=="fixed"&&!this.assignable(!0,"",!1).length&&this.assignable(!0,"",!0).length>0,this.onlyOpen=this.assignable(!0).length>0,this.last=void 0,this.open=!0};this.assign=async()=>{let{store:C,target:H,t:V}=this,e=this.assignable(this.onlyOpen).filter(n=>this.picked.has(n.id)),t=new Map;for(let n of e)t.set(n.payment_method_id??null,[...t.get(n.payment_method_id??null)??[],n.id]);this.busy=!0;let i={text:V("payment.assigned",{n:e.length,name:H===Q2?V("payment.none"):this.name(H)}),undo:()=>Promise.all([...t].map(([n,p])=>C.assignPayment(p,n)))},o=await C.attempt(()=>C.assignPayment(e.map(n=>n.id),H===Q2?null:H));if(this.busy=!1,!!o&&(this.last=i,this.picked=new Set,this.target="",!this.assignable(!0,"").length)){if(this.assignable(!0,"",!this.bookings).length)return this.chooseKind(!this.bookings);this.close(),C.tell(i)}};this.takeBack=async C=>{await this.store.attempt(C)&&(this.last=void 0)}}get methods(){return[...this.store.data.payment_methods].sort((C,H)=>C.name.localeCompare(H.name))}name(C){return this.methods.find(H=>H.id===C)?.name??this.t("payment.none")}item({entry:C,amount:H,through:V}){let{t:e,format:t,store:i}=this,o="description"in C,n=[o?"interval_months"in C?e(A2(C.interval_months),{n:C.interval_months}):"":t.day(R(C.date)),o&&X(C,i.month)?e("special.included"):"",V?e("payment.via",{name:V.name}):""];return a`<li><button type="button" class="item" @click=${()=>this.show(C)}>
      <span>${this.nameOf(C)} <span class="soft small">${n.filter(Boolean).join(" · ")}</span></span><span class="num">${t.money(H)}</span>
    </button></li>`}items(C){let{t:H,format:V}=this,e=C.filter(o=>"description"in o.entry),t=C.filter(o=>!("description"in o.entry)),i=(o,n)=>a`<p class="part soft small"><span>${H(o)}</span><span class="num">${V.money(n.reduce((p,M)=>p+M.amount,0))}</span></p>
      <ul>${n.map(p=>this.item(p))}</ul>`;return e.length&&t.length?a`${i("expenses.fixed",e)}${i("expenses.variable",t)}`:a`<ul>${C.map(o=>this.item(o))}</ul>`}remember(C,H){H?this.unfolded.add(C):this.unfolded.delete(C)}account(C){let{t:H,format:V}=this,e=this.store.data.people.find(t=>t.id===C.method.person_id);return a`<section class="card account">
      <div class="head"><h2>${C.method.name}${e?a` <span class="person soft small" style="--person:${U(e.color)}">${e.name}</span>`:m}</h2>
        <strong class="num">${V.money(C.total)}</strong></div>
      ${D5(C.groups,t=>t.method?.id??"",t=>a`<details .open=${q(this.unfolded.has(`${C.method.id}/${t.method?.id??""}`))} @toggle=${i=>this.remember(`${C.method.id}/${t.method?.id??""}`,i.target.open)}>
          <summary><span class="name">${t.method?.name??H(C.groups.length>1?"accounts.direct":"accounts.show")} <span class="soft small">${t.items.length===1?H("payment.contract"):H("payment.contracts",{n:t.items.length})}</span></span>
            <span class="num">${C.groups.length>1||t.method?V.money(t.total):""}</span></summary>
          <div class="inside">${this.items(t.items)}</div>
        </details>`)}
    </section>`}nameOf(C){if("description"in C)return C.description;let H=this.store.data.expense_categories.find(V=>V.id===C.category_id)?.name??"—";return C.place?`${H}, ${C.place}`:H}show(C){this.dispatchEvent(new CustomEvent("description"in C?"contract":"booking",{detail:C}))}chooseKind(C){this.bookings=C,this.picked=new Set}assignable(C,H=this.person,V=this.bookings){let{data:e,month:t}=this.store;return(V?G2(e,t).sort(D1):p2(e).filter(o=>!o.valid_until||o.valid_until.slice(0,7)>=t).sort((o,n)=>o.description.localeCompare(n.description))).filter(o=>(!H||o.person_id===H)&&(!C||!h1(e.payment_methods,o.payment_method_id).length))}choosePerson(C){this.person=this.person===C?"":C,this.picked=new Set}assigning(){let{t:C,format:H,target:V,store:e}=this,t=this.assignable(this.onlyOpen),i=t.filter(M=>this.picked.has(M.id)).length,o=t.length>0&&i===t.length,{last:n}=this,p=e.data.people;return a`
      ${n?.undo?a`<p class="done" role="status"><span>${n.text}</span><button type="button" class="btn btn--small" @click=${()=>this.takeBack(n.undo)}>${C("common.undo")}</button></p>`:m}
      ${G2(e.data,e.month).length?a`<div class="segments" role="group" aria-label=${C("expenses.segments")}>${[!1,!0].map(M=>a`<button type="button" aria-pressed=${M===this.bookings?"true":"false"} @click=${()=>this.chooseKind(M)}>${C(M?"expenses.variable":"expenses.fixed")}</button>`)}</div>`:m}
      <label class="field">${C("payment.field")}
        <select class="input" @change=${M=>this.target=M.target.value}>
          <option value="" .selected=${!V}>${C("master.choose")}</option>
          ${this.methods.map(M=>a`<option value=${M.id} .selected=${M.id===V}>${M.name}</option>`)}
          <option value=${Q2} .selected=${V===Q2}>${C("payment.none")}</option>
        </select></label>
      <div class="btn-row">
        ${p.length>1?p.map(M=>a`<button type="button" class="chip" aria-pressed=${this.person===M.id} @click=${()=>this.choosePerson(M.id)}>${M.name}</button>`):m}
        <button type="button" class="chip" aria-pressed=${this.onlyOpen} @click=${()=>this.onlyOpen=!this.onlyOpen}>${C("payment.only_open")}</button>
        ${t.length?a`<button type="button" class="chip" @click=${()=>this.picked=new Set(o?[]:t.map(M=>M.id))}>${C(o?"payment.pick_none":"payment.pick_all")}</button>`:m}
      </div>
      ${t.length?a`<ul>${t.map(M=>a`<li><label class="check"><input type="checkbox" .checked=${this.picked.has(M.id)}
                @change=${A=>{let d=new Set(this.picked);A.target.checked?d.add(M.id):d.delete(M.id),this.picked=d}} />
              <span>${this.nameOf(M)}</span><span class="num">${H.money("description"in M?K3(M,e.month):M.amount)}</span>
              <span class="soft small">${[p.find(A=>A.id===M.person_id)?.name,"description"in M?"":H.day(R(M.date)),M.payment_method_id?this.name(M.payment_method_id):""].filter(Boolean).join(" · ")}</span></label></li>`)}</ul>`:a`<p class="soft">${C(this.bookings?"payment.all_booked":"payment.all_done")}</p>`}
      <div class="assign"><button type="button" class="btn btn--primary" ?disabled=${this.busy||!V||!i} @click=${this.assign}>${C("payment.assign_n",{n:i})}</button></div>`}render(){let{t:C,store:H,format:V}=this,e=H.data;if(!e.payment_methods.length)return a`<section class="card"><p>${C("payment.start")}</p></section>`;let{accounts:t,assigned:i,unassigned:o}=j3(e,H.month,this.only),n=(this.only==="variable"?0:this.assignable(!0,"",!1).length)+(this.only==="fixed"?0:this.assignable(!0,"",!0).length),p=[[void 0,"accounts.all"],["fixed","accounts.only_fixed"],["variable","accounts.only_variable"]],M=V.month(H.month);return a`<div class="stack">
      ${e.household.variable_enabled?a`<div class="chips" role="group" aria-label=${C("expenses.segments")}>${p.map(([A,d])=>a`<button type="button" class="chip" aria-pressed=${A===this.only?"true":"false"} @click=${()=>this.only=A}>${C(d)}</button>`)}</div>`:m}
      ${n?a`<section class="card missing"><span>${n===1?C("accounts.missing_one"):C("accounts.missing",{n})}</span>
            <button type="button" class="btn btn--small" @click=${this.startAssigning}>${C("accounts.assign")}</button></section>`:m}
      ${D5(t,A=>A.method.id,A=>this.account(A))}
      ${t.length?a`<div class="sums">
            <p class="total"><span>${C("accounts.assigned",{month:M})}</span><span class="num">${V.money(i)}</span></p>
            ${Math.abs(o)>.005?a`<p class="line soft"><span>${C("payment.none")}</span><span class="num">${V.money(o)}</span></p>
                  <p class="total"><span>${C("table.expenses")}</span><span class="num">${V.money(i+o)}</span></p>`:m}
            ${e.household.mode==="accrual"&&t.some(A=>A.groups.some(d=>d.items.some(l=>"interval_months"in l.entry)))?a`<p class="soft small">${C("accounts.periodic")}</p>`:m}
          </div>`:n?m:a`<section class="card"><p class="soft">${C("accounts.empty",{month:M})}</p></section>`}
      ${n?m:a`<button type="button" class="btn btn--quiet" @click=${this.startAssigning}>${C("payment.assign")}</button>`}
    </div>
    ${this.open?a`<fb-sheet .heading=${C("payment.assign")} .closeLabel=${C("common.close")} @closed=${()=>this.open=!1}>${this.assigning()}</fb-sheet>`:m}`}};Y.styles=[f,c`
      :host { display: block; }
      .account { gap: 0; padding: var(--sp-4); }
      .head { display: flex; justify-content: space-between; align-items: baseline; gap: var(--sp-3); padding-bottom: var(--sp-2); font-size: var(--fs-large); }
      .head h2 { min-width: 0; overflow-wrap: anywhere; }
      details { border-top: 1px solid var(--border); }
      summary { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); min-height: 48px; cursor: pointer; list-style: none; }
      summary::-webkit-details-marker { display: none; }
      .name::before { content: ""; display: inline-block; width: 7px; height: 7px; margin: 0 var(--sp-3) 2px 2px; border: solid var(--ink-soft); border-width: 0 2px 2px 0; transform: rotate(-45deg); }
      details[open] .name::before { transform: rotate(45deg); }
      .inside { padding: 0 0 var(--sp-3) 21px; }
      .part { display: flex; justify-content: space-between; gap: var(--sp-3); padding-top: var(--sp-2); font-weight: 600; }
      .item { display: flex; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 44px; align-items: center; padding: var(--sp-1) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      .item > :first-child { min-width: 0; overflow-wrap: anywhere; }
      .missing { display: flex; flex-direction: row; align-items: center; justify-content: space-between; gap: var(--sp-3); padding: var(--sp-3) var(--sp-4); }
      .sums { display: grid; gap: var(--sp-2); padding: 0 var(--sp-4); }
      .line { display: flex; justify-content: space-between; gap: var(--sp-3); }
      li + li .check { border-top: 1px solid var(--border); }
      .check { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 var(--sp-3); align-items: center; min-height: 48px; padding: var(--sp-2) 0; cursor: pointer; }
      .check input { width: 22px; height: 22px; margin: 0; accent-color: var(--accent); }
      .check .soft { grid-column: 2; }
      .done { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .assign { position: sticky; bottom: 0; padding: var(--sp-3) 0; background: var(--surface); }
    `],s([x()],Y.prototype,"only",2),s([x()],Y.prototype,"open",2),s([x()],Y.prototype,"bookings",2),s([x()],Y.prototype,"target",2),s([x()],Y.prototype,"picked",2),s([x()],Y.prototype,"onlyOpen",2),s([x()],Y.prototype,"person",2),s([x()],Y.prototype,"busy",2),s([x()],Y.prototype,"last",2);var K2=240,N5=10,D0=24,T1=56,N0=2,j2=(r,L,C,H,V)=>{let e=V?Math.min(4,H,C/2):0;return`M${r} ${L+H}V${L+e}q0 ${-e} ${e} ${-e}h${C-2*e}q${e} 0 ${e} ${e}V${L+H}z`},M1=class extends E{constructor(){super(...arguments);this.months=[];this.month="";this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(260,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect(),V=(H.width-T1)/12;this.active=Math.min(11,Math.max(0,Math.floor((C.clientX-H.left-T1)/V)))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(11,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){return this.active>=0?this.active:Math.max(0,this.months.findIndex(C=>C.key===this.month))}render(){let{t:C,format:H,months:V,width:e,shown:t}=this,i=V.some(v=>v.income!==null),o=Math.max(...V.map(v=>Math.max(F2(v),v.income??0))),n=I1(o),p=n.at(-1)||1,M=K2-N5-D0,A=v=>N5+M*(1-v/p),d=(e-T1)/12,l=Math.min(24,d*.62),u=v=>T1+d*(v+.5),w=y(new Date),Z=h5.filter(v=>V.some(h=>h[v])),B=V.map((v,h)=>{let z=Z.filter(e1=>v[e1]>0),N=0;return z.map((e1,p1)=>{let J=A(N);N+=v[e1];let g1=Math.max(1,J-A(N)-(p1<z.length-1?N0:0));return I`<path class=${v.key>w?`${e1} ahead`:e1} d=${j2(u(h)-l/2,J-g1,l,g1,p1===z.length-1)}></path>`})}),g=V.flatMap((v,h)=>v.income?[`${u(h)},${A(v.income)}`]:[]).join(" ");return a`
      <svg viewBox="0 0 ${e} ${K2}" height=${K2} tabindex="0" role="img" aria-label=${C("stats.year_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${v=>v.pointerType==="mouse"&&(this.active=-1)}>
        <rect class="band" x=${T1+d*t} y=${N5} width=${d} height=${M} rx="4"></rect>
        ${n.map(v=>I`<line class="rule" x1=${T1} x2=${e} y1=${A(v)} y2=${A(v)}></line>
          <text x=${T1-8} y=${A(v)+4} text-anchor="end">${H.axis(v,p)}</text>`)}
        ${B}
        ${i?I`<polyline class="line" points=${g}></polyline>
              ${V[t].income?I`<circle class="dot" cx=${u(t)} cy=${A(V[t].income)} r="5"></circle>`:m}`:m}
        ${V.map((v,h)=>I`<text class=${h===t?"on":""} x=${u(h)} y=${K2-6} text-anchor="middle">${d<34?H.shortMonth(v.key).slice(0,1):H.shortMonth(v.key)}</text>`)}
      </svg>
      ${this.legend(Z,i,V[t])}
    `}legend(C,H,V){let{t:e,format:t,months:i}=this,o=B3(i,y(new Date)),n=o.at(-1).key,p=o.length>1||n!==V.key,M=o.filter(d=>!d.income).length,A=(d,l,u="",w=!0)=>{let Z=B=>a`<td class="num ${B!==null&&B<-.005?"minus":""}">${B===null?"–":t.money(B)}</td>`;return a`<tr class=${u}><th scope="row">${d}</th>${Z(l(V))}${p?Z(w?o.reduce((B,g)=>B+(l(g)??0),0):null):m}</tr>`};return a`<table>
      <thead><tr><th></th><th scope="col">${t.shortMonth(V.key)}</th>${p?a`<th scope="col">${o.length===i.length?V.key.slice(0,4):e("stats.until",{month:t.shortMonth(n)})}</th>`:m}</tr></thead>
      <tbody>
        ${H?A(a`<i class="key key--line"></i>${e("table.income")}`,d=>d.income??0):m}
        ${C.map(d=>A(a`<i class="key ${d}"></i>${e(`stats.${d}`)}`,l=>l[d]))}
        ${A(e("table.expenses"),F2,"sum")}
        ${H?A(e("table.budget"),d=>d.income?d.income-F2(d):null,"sum",!M):m}
      </tbody>
    </table>
    ${H&&M&&p?a`<p class="soft small">${e("stats.gaps")}</p>`:m}
    ${o.length<i.length?a`<p class="soft small">${e("stats.ahead")}</p>`:m}`}};M1.styles=[f,c`
      :host { display: block; }
      svg { display: block; width: 100%; touch-action: pan-y; cursor: pointer; }
      svg:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
      text { fill: var(--ink-soft); font: 400 12px var(--font-text); font-variant-numeric: tabular-nums; }
      text.on { fill: var(--ink); font-weight: 600; }
      .rule { stroke: var(--border); stroke-width: 1; }
      .band { fill: var(--surface-2); }
      .monthly { fill: var(--series-1); background: var(--series-1); }
      .periodic { fill: var(--series-2); background: var(--series-2); }
      .variable { fill: var(--series-3); background: var(--series-3); }
      .savings { fill: var(--series-4); background: var(--series-4); }
      .ahead { opacity: 0.35; }
      .line { fill: none; stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
      .dot { fill: var(--ink); stroke: var(--surface); stroke-width: 2; }
      table { width: 100%; margin-top: var(--sp-3); border-collapse: collapse; }
      th, td { padding: var(--sp-1) 0 var(--sp-1) var(--sp-3); text-align: right; }
      th:first-child { padding-left: 0; text-align: left; font-weight: 400; }
      thead th { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
      .sum > * { border-top: 1px solid var(--border); font-weight: 600 !important; }
      .key { display: inline-block; width: 12px; height: 12px; margin-right: var(--sp-2); border-radius: 3px; vertical-align: -1px; }
      .key--line { height: 2px; border-radius: 1px; background: var(--ink); vertical-align: 4px; }
      .minus { color: var(--danger); }
    `],s([S({attribute:!1})],M1.prototype,"months",2),s([S({attribute:!1})],M1.prototype,"t",2),s([S({attribute:!1})],M1.prototype,"format",2),s([S()],M1.prototype,"month",2),s([x()],M1.prototype,"active",2),s([x()],M1.prototype,"width",2);var q2=190,I5=10,I0=24,G1=48,Y3=2,a1=class extends E{constructor(){super(...arguments);this.months=[];this.year="";this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width))}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}render(){let{t:C,format:H,width:V}=this,e=Z3(this.months);if(!e.length)return m;let t=(this.months.find(g=>g.forecast)??this.months.at(-1)).key.slice(0,4),i=g=>e.findIndex(v=>v.year===g),o=Math.max(0,i(this.year)>=0?i(this.year):i(t)),n=g=>this.year=e[Math.min(e.length-1,Math.max(0,g))].year,p=I1(Math.max(...e.map(g=>g.repaid+g.interest)),3),M=p.at(-1)||1,A=q2-I5-I0,d=g=>I5+A*(1-g/M),l=(V-G1)/e.length,u=Math.min(28,l*.62),w=Math.ceil(36/l),Z=g=>{let v=g.currentTarget.getBoundingClientRect();n(Math.floor((g.clientX-v.left-G1)/l))},B=g=>{let v={ArrowLeft:-1,ArrowRight:1}[g.key];v&&(g.preventDefault(),n(o+v))};return a`
      <svg viewBox="0 0 ${V} ${q2}" height=${q2} tabindex="0" role="img" aria-label=${C("loan.plan_label")} @click=${Z} @keydown=${B}>
        <rect class="band" x=${G1+l*o} y=${I5} width=${l} height=${A} rx="4"></rect>
        ${p.map(g=>I`<line class="rule" x1=${G1} x2=${V} y1=${d(g)} y2=${d(g)}></line>
          <text x=${G1-8} y=${d(g)+4} text-anchor="end">${H.axis(g,M)}</text>`)}
        ${e.map((g,v)=>{let h=G1+l*(v+.5),z=h-u/2,N=d(g.repaid),e1=d(g.repaid+g.interest),p1=g.repaid>0&&g.interest>0,J=g1=>Math.max(1,g1);return I`${g.repaid>0?I`<path class="repaid" d=${j2(z,N+(p1?Y3:0),u,J(d(0)-N-(p1?Y3:0)),!p1)}></path>`:m}
            ${g.interest>0?I`<path class="interest" d=${j2(z,N-J(N-e1),u,J(N-e1),!0)}></path>`:m}
            ${v===o||v%w===0&&Math.abs(v-o)>=w?I`<text class=${v===o?"on":""} x=${Math.min(h,V-14)} y=${q2-6} text-anchor="middle">${g.year}</text>`:m}`})}
      </svg>
      ${this.table(e[o])}`}table(C){let{t:H,format:V}=this,e=t=>[t.repaid+t.interest,t.repaid,t.interest,t.balance].map(i=>a`<td class="num">${V.decimal(i)}</td>`);return a`<table aria-live="polite">
      <thead><tr><th scope="col">${C.year}</th><th scope="col">${H("loan.paid")}</th>
        <th scope="col"><i class="key repaid"></i>${H("loan.repayment")}</th><th scope="col"><i class="key interest"></i>${H("loan.interest_paid")}</th><th scope="col">${H("loan.balance")}</th></tr></thead>
      <tbody>
        ${C.months.map(t=>a`<tr><th scope="row">${V.shortMonth(t.key)}</th>${e(t)}</tr>
            ${t.extra||t.drawn?a`<tr class="note soft"><td colspan="5">${[t.extra?`${H("loan.extra")} ${V.money(t.extra)}`:"",t.drawn?`${H("loan.draw")} ${V.money(t.drawn)}`:""].filter(Boolean).join(" · ")}</td></tr>`:m}`)}
        <tr class="sum"><th scope="row">${H("loan.together")}</th>${e(C)}</tr>
      </tbody>
    </table>`}};a1.styles=[f,c`
      :host { display: block; }
      svg { display: block; width: 100%; cursor: pointer; }
      svg:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
      text { fill: var(--ink-soft); font: 400 12px var(--font-text); font-variant-numeric: tabular-nums; }
      text.on { fill: var(--ink); font-weight: 600; }
      .rule { stroke: var(--border); stroke-width: 1; }
      .band { fill: var(--surface-2); }
      .repaid { fill: var(--series-1); background: var(--series-1); }
      .interest { fill: var(--series-2); background: var(--series-2); }
      .key { display: inline-block; width: 10px; height: 10px; margin-right: 4px; border-radius: 3px; }
      table { width: 100%; margin-top: var(--sp-3); border-collapse: collapse; font-size: var(--fs-small); }
      th, td { padding: var(--sp-1) 0 var(--sp-1) var(--sp-2); text-align: right; white-space: nowrap; }
      th:first-child { padding-left: 0; text-align: left; font-weight: 400; }
      thead th { color: var(--ink-soft); font-weight: 600 !important; }
      .sum > * { border-top: 1px solid var(--border); font-weight: 600 !important; }
      .note td { padding-top: 0; text-align: left; padding-left: 0; }
    `],s([S({attribute:!1})],a1.prototype,"months",2),s([S({attribute:!1})],a1.prototype,"t",2),s([S({attribute:!1})],a1.prototype,"format",2),s([x()],a1.prototype,"year",2),s([x()],a1.prototype,"width",2);var J3={fixed:"expenses.fixed",variable:"expenses.variable",accounts:"accounts.title",loans:"loan.title"},X3={description:"field.description",amount:"field.amount",category:"field.category",due:"field.due_date"},Q1={monthly_expenses:"expenses.monthly",periodic_expenses:"expenses.periodic"},W0=60,W5={type:"",search:"",person:"",kind:"",category:"",status:"active",method:""},K1=r=>"interval_months"in r,C0=r=>K1(r)?"periodic_expenses":"monthly_expenses",H0=(r,L)=>D(r,L)/(K1(r)?r.interval_months:1),n1=class extends O{constructor(){super(...arguments);this.segment="fixed";this.filter=W5;this.sort="description";this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close()}willUpdate(C){if(!C.has("preset")||!this.preset)return;let{segment:H,category:V}=this.preset;this.segment=H==="variable_expenses"?"variable":"fixed",this.filter={...W5,type:H==="variable_expenses"?"":H,category:V}}categoryName(C){return this.store.data.expense_categories.find(H=>H.id===C)?.name??"—"}person(C){let H=this.store.data.people.find(V=>V.id===C);return a`<span class="person" style="--person:${U(H?.color??0)}">${H?.name??"—"}</span>`}paid(C){let{method:H}=this.filter,V=this.store.data.payment_methods;return H?H==="-"?!h1(V,C.payment_method_id).length:G3(V,C,H):!0}fits(C){let H=this.filter,V="description"in C?C.description:`${C.place??""} ${C.note??""}`;return(!H.person||C.person_id===H.person)&&(!H.kind||C.kind===H.kind)&&(!H.category||C.category_id===H.category)&&this.paid(C)&&`${V} ${this.categoryName(C.category_id)}`.toLocaleLowerCase().includes(H.search.trim().toLocaleLowerCase())}contracts(C){let H=new Date,V={description:(e,t)=>e.description.localeCompare(t.description),amount:(e,t)=>D(t,this.store.month)-D(e,this.store.month),category:(e,t)=>this.categoryName(e.category_id).localeCompare(this.categoryName(t.category_id)),due:(e,t)=>K1(e)&&K1(t)?v1(e,H).getTime()-v1(t,H).getTime():0};return this.store.data[C].filter(e=>this.fits(e)&&(this.filter.status==="all"||N1(e,this.store.month)===this.filter.status||this.filter.status==="active"&&!!X(e,this.store.month))).sort((e,t)=>V[this.sort](e,t)||V.description(e,t))}tools(C){let{t:H,filter:V}=this,e=this.store.data,t=C==="fixed",i=[t&&V.type,V.person,V.kind,V.category,t&&V.status!=="active",V.method].filter(Boolean).length,o=(M,A,d)=>a`<label class="field small">${H(M)}
      <select class="input" @change=${l=>this.filter={...V,[A]:l.target.value}}>
        ${d.map(([l,u])=>a`<option value=${l} .selected=${l===V[A]}>${u}</option>`)}
      </select>
    </label>`,n=["",H("common.all")],p=[...e.expense_categories].sort((M,A)=>M.name.localeCompare(A.name));return a`
      <div class="tools">
        <input class="input" type="search" aria-label=${H("expenses.search")} placeholder=${H("expenses.search")}
          .value=${V.search} @input=${M=>this.filter={...V,search:M.target.value}} />
        ${t?a`<button type="button" class="btn" @click=${()=>this.open={sheet:"new"}}>${k(r1)}${H("contract.new")}</button>`:m}
      </div>
      <details>
        <summary>${i?H("expenses.filter_active",{n:i}):H("expenses.filter")}</summary>
        <div class="fields">
          ${t?o("expenses.type","type",[n,...Object.keys(Q1).map(M=>[M,H(Q1[M])])]):m}
          ${o("field.contract_payer","person",[n,...e.people.map(M=>[M.id,M.name])])}
          ${o("field.kind","kind",[n,["shared",H("kind.shared")],["own",H("kind.own")]])}
          ${o("field.category","category",[n,...p.map(M=>[M.id,M.name])])}
          ${e.payment_methods.length?o("payment.field","method",[n,...[...e.payment_methods].sort((M,A)=>M.name.localeCompare(A.name)).map(M=>[M.id,M.name]),["-",H("payment.none")]]):m}
          ${t?a`${o("expenses.status","status",[["active",H("expenses.active")],["ended",H("expenses.ended")],["planned",H("expenses.planned")],["all",H("common.all")]])}
                <label class="field small">${H("expenses.sort")}
                  <select class="input" @change=${M=>this.sort=M.target.value}>
                    ${Object.keys(X3).map(M=>a`<option value=${M} .selected=${M===this.sort}>${H(X3[M])}</option>`)}
                  </select>
                </label>`:m}
        </div>
        ${i?a`<button type="button" class="btn btn--small btn--quiet" @click=${()=>this.filter=W5}>${H("expenses.reset")}</button>`:m}
      </details>
    `}contractRow(C){let{t:H,format:V}=this,e=new Date,t=N1(C,this.store.month)==="active"?o2(C,e):null,i=X(C,this.store.month),o=C.changes.find(n=>n.from.slice(0,7)>this.store.month&&!M2(C,n.from.slice(0,7)));return a`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.show(C)}>
        <span class="row__title">${C.description}</span>
        <span class="row__amount num">${V.money(D(C,this.store.month))}</span>
        <span class="meta soft small">
          ${i?a`<strong>${H(i<0?"special.refund_in":"special.in",{amount:V.money(Math.abs(i))})}</strong>`:m}
          ${this.person(C.person_id)}${C.kind==="own"?a`<span>${H("kind.own")}</span>`:m}
          ${this.sort==="category"?a`<span>${this.categoryName(C.category_id)}</span>`:m}
          ${K1(C)?a`<span>${H(A2(C.interval_months),{n:C.interval_months})}, ${H("contract.due",{date:V.day(v1(C,e))})}</span>`:m}
          ${C.valid_from&&N1(C,this.store.month)==="planned"?a`<span>${H("contract.from",{date:V.day(R(C.valid_from))})}</span>`:m}
          ${o?a`<span>${H("price.next",{month:V.month(o.from.slice(0,7)),amount:V.money(o.amount)})}</span>`:m}
          ${C.valid_until?a`<span>${H("contract.until",{date:V.day(R(C.valid_until))})}</span>`:m}
          ${t&&t.deadline>=e&&k2(t.deadline,e)<=W0?a`<span>${H("contract.cancel_by",{date:V.day(t.deadline)})}</span>`:m}
        </span>
        ${K1(C)?a`<span class="meta--right soft small num">${H("common.per_month",{amount:V.money(H0(C,this.store.month))})}</span>`:m}
      </button>
    </li>`}contractLists(){let{t:C,format:H,filter:V,store:e}=this,t=Object.keys(Q1).filter(M=>!V.type||V.type===M),i=t.map(M=>({type:M,rows:this.contracts(M)})).filter(({rows:M})=>M.length);if(!i.length)return a`<section class="card list">${this.empty(t.some(M=>e.data[M].length>0))}</section>`;let o=i.flatMap(({rows:M})=>M),n=M=>M.reduce((A,d)=>A+(N1(d,e.month)==="active"||V.status!=="active"?H0(d,e.month):0),0),p=o.reduce((M,A)=>M+X(A,e.month),0);return a`${i.map(({type:M,rows:A})=>a`<section class="card list">
          <p class="day"><span>${C(Q1[M])}</span><span class="num">${M==="monthly_expenses"?H.money(n(A)):C("common.per_month",{amount:H.money(n(A))})}</span></p>
          <ul>${A.map(d=>this.contractRow(d))}</ul>
        </section>`)}
      <div class="sums">
        <p class="total"><span>${C("expenses.sum_month")}</span><span class="num">${H.money(n(o))}</span></p>
        ${p?a`<p class="total"><span>${C("special.sum",{month:H.month(e.month)})}</span><span class="num">${H.money(p)}</span></p>`:m}
      </div>`}bookingList(){let{t:C,format:H,store:V}=this,e=V.data.variable_expenses.filter(i=>i.date.startsWith(V.month)),t=e.filter(i=>this.fits(i)).sort(D1);return a`<section class="card list">
      ${t.length?a`${x3(t).map(i=>a`<p class="day"><span>${H.weekday(R(i.date))}</span><span class="num">${H.money(i.sum)}</span></p>
                <ul>${i.items.map(o=>this.bookingRow(o))}</ul>`)}
            <p class="total"><span>${C("expenses.sum")}</span><span class="num">${H.money(t.reduce((i,o)=>i+o.amount,0))}</span></p>`:e.length?this.empty(!0):a`<p class="empty soft">${C("booking.none")}</p>`}
    </section>`}bookingRow(C){let{t:H,format:V}=this,e=this.categoryName(C.category_id);return a`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"booking",entry:C}}>
        <span class="row__title">${e}</span><span class="row__amount num">${V.money(C.amount)}</span>
        <span class="meta soft small">${this.person(C.person_id)}${C.kind==="own"?a`<span>${H("kind.own")}</span>`:m}${C.place?a`<span>${C.place}</span>`:m}${C.note?a`<span>${C.note}</span>`:m}</span>
      </button>
    </li>`}empty(C){return a`<p class="empty soft">${this.t(C?"expenses.no_match":"expenses.empty")}</p>`}show(C){this.open={sheet:"contract",type:C0(C),entry:C}}choice(){let{t:C}=this;return Object.keys(Q1).map(H=>a`<div class="choice">
        <button type="button" class="btn" @click=${()=>this.open={sheet:"contract",type:H}}>${C(Q1[H])}</button>
        <p class="soft">${C(H==="monthly_expenses"?"expenses.monthly_help":"expenses.periodic_help")}</p>
      </div>`)}editBooking(C){let{t:H,store:V}=this,e=async()=>{let t=`${this.categoryName(C.category_id)} · ${this.format.money(C.amount)}`;await V.remove("variable_expenses",C,H("booking.deleted",{text:t}))&&this.closeSheet()};return a`<fb-booking-form .entry=${C} .store=${V} .t=${H} .format=${this.format} @done=${this.closeSheet}></fb-booking-form>
      ${C?a`<button type="button" class="btn btn--quiet" @click=${e}>${k(c1)}${H("booking.delete")}</button>`:m}`}sheet(){let{t:C,open:H}=this;if(!H)return m;let V=H.sheet==="contract"?H.type:H.sheet==="remove"||H.sheet==="specials"?C0(H.entry):"monthly_expenses",e=H.sheet==="new"?C("contract.new_title"):H.sheet==="remove"?C("contract.remove_title",{name:H.entry.description}):H.sheet==="specials"?`${C("special.title")}: ${H.entry.description}`:H.sheet==="booking"?C(H.entry?"booking.edit":"booking.new"):C(H.entry?"contract.edit":V==="monthly_expenses"?"contract.new_monthly":"contract.new_periodic");return a`<fb-sheet .heading=${e} .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
      ${H.sheet==="new"?this.choice():H.sheet==="contract"?a`<fb-contract-form .type=${V} .entry=${H.entry} .store=${this.store} .t=${C} .format=${this.format}
            @done=${this.closeSheet} @specials=${()=>this.open={sheet:"specials",entry:H.entry}} @remove=${()=>this.open={sheet:"remove",entry:H.entry}}></fb-contract-form>`:H.sheet==="booking"?this.editBooking(H.entry):H.sheet==="specials"?a`<fb-specials-editor .type=${V} .contractId=${H.entry.id} .store=${this.store} .t=${C} .format=${this.format}></fb-specials-editor>`:this.removal(V,H.entry)}
    </fb-sheet>`}removal(C,H){let{t:V,store:e,format:t}=this,i=async()=>{let{created_at:p,...M}=H,A=l=>C==="periodic_expenses"?e.save(C,{...M,valid_until:l}):e.save(C,{...M,valid_until:l}),d={text:V("contract.ended",{name:H.description}),undo:()=>A(H.valid_until)};await e.attempt(()=>A(t2(e.month)),d)&&this.closeSheet()},o=async()=>{let p=V("booking.deleted",{text:H.description});await e.remove(C,H,p)&&this.closeSheet()},n=N1(H,e.month)==="active"&&(!H.valid_until||H.valid_until>t2(e.month));return a`
      ${n?a`<div class="choice">
            <button type="button" class="btn btn--primary" @click=${i}>${V("contract.end",{month:t.month(e.month)})}</button>
            <p class="soft">${V("contract.end_help")}</p>
          </div>`:m}
      <div class="choice">
        <button type="button" class="btn btn--danger" @click=${o}>${V("contract.delete")}</button>
        <p class="soft">${V("contract.delete_help")}</p>
      </div>
    `}render(){let{t:C,store:H,format:V}=this,e=H.data.household.variable_enabled,t=this.segment==="variable"&&!e?"fixed":this.segment;return a`<div class="stack">
      <div class="segments" role="group" aria-label=${C("expenses.segments")}>
        ${Object.keys(J3).filter(i=>e||i!=="variable").map(i=>a`<button type="button" aria-pressed=${i===t?"true":"false"} @click=${()=>this.segment=i}>${C(J3[i])}</button>`)}
      </div>
      ${t==="loans"?a`<fb-loans-view .store=${H} .t=${C} .format=${V}></fb-loans-view>`:t==="accounts"?a`<fb-accounts-view .store=${H} .t=${C} .format=${V}
              @booking=${i=>this.open={sheet:"booking",entry:i.detail}} @contract=${i=>this.show(i.detail)}></fb-accounts-view>`:a`<div>${this.tools(t)}</div>
              ${t==="variable"?this.bookingList():this.contractLists()}`}
      ${this.sheet()}
    </div>`}};n1.styles=[f,c`
      :host { display: block; container-type: inline-size; }
      @container (max-width: 480px) { .segments button { padding: 0 2px; font-size: 0.875rem; } }
      .tools { display: flex; gap: var(--sp-3); }
      .tools .input { flex: 1; min-width: 0; }
      details { border-radius: var(--r-field); }
      summary { width: fit-content; padding: var(--sp-2) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .fields { grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); padding-top: var(--sp-2); }
      .list { padding: 0 var(--sp-4); gap: 0; }
      .list li + li, .list .total { border-top: 1px solid var(--border); }
      .list .total { padding: var(--sp-4) 0; }
      .sums { display: grid; gap: var(--sp-2); padding: 0 var(--sp-4); }
      .row { display: flex; align-items: center; gap: var(--sp-2); }
      .row__main {
        flex: 1;
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 2px var(--sp-3);
        min-width: 0;
        padding: var(--sp-3) 0;
        border: 0;
        background: none;
        text-align: left;
        cursor: pointer;
      }
      .row__title { font-weight: 600; overflow-wrap: anywhere; }
      .row__amount { font-weight: 600; text-align: right; }
      .meta { display: flex; flex-wrap: wrap; gap: 0 var(--sp-3); }
      .meta--right { text-align: right; }
      .badge { color: var(--danger); font-weight: 600; }
      .day { display: flex; justify-content: space-between; padding: var(--sp-4) 0 var(--sp-1); color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
      .empty { padding: var(--sp-5) 0; }
      .choice { display: flex; flex-direction: column; align-items: flex-start; gap: var(--sp-2); }
      .choice + .choice { padding-top: var(--sp-4); border-top: 1px solid var(--border); }
    `],s([S({attribute:!1})],n1.prototype,"preset",2),s([x()],n1.prototype,"segment",2),s([x()],n1.prototype,"filter",2),s([x()],n1.prototype,"sort",2),s([x()],n1.prototype,"open",2);var z0={"tab.overview":"Übersicht","nav.label":"Bereiche","special.title":"Sonderzahlungen","special.included":"mit Sonderzahlung","special.help":"Nachzahlungen, Strafen oder Erstattungen zu diesem Vertrag. Sie zählen nur in ihrem Monat, mit Kategorie und Zahler des Vertrags, auch wenn er schon beendet ist.","special.cost":"Nachzahlung oder Strafe","special.refund":"Erstattung","special.add":"Eintragen","special.note_example":"z. B. Nachzahlung 2026","special.in":"+ Sonderzahlung {amount}","special.refund_in":"− Erstattung {amount}","special.sum":"Sonderzahlungen {month}","csv.specials":"Sonderzahlungen","csv.file_specials":"sonderzahlungen","limit.title":"Monatslimits","limit.field":"Limit pro Monat","limit.none":"kein Limit","limit.help":"Zählt alles in dieser Kategorie, gemeinsame und eigene Ausgaben, Verträge eingeschlossen.","limit.left":"noch {amount}","limit.over":"{amount} über dem Limit","limit.of":"{spent} von {limit}","limit.after":"danach noch {amount}","limit.after_over":"danach {amount} darüber","limit.limit":"Limit {amount}","limit.days":"Noch {n} Tage in diesem Monat","limit.last_day":"Letzter Tag des Monats","card.show_limits":"Monatslimits anzeigen","loan.title":"Kredite","loan.new":"Kredit erfassen","loan.edit":"Kredit bearbeiten","loan.empty_title":"Restschuld im Blick","loan.empty":"Erfasse zu einer monatlichen Rate Restschuld und Zins. Dann siehst du, ob die Schulden sinken und wann der Kredit abbezahlt ist.","loan.no_contract":"Lege die Rate zuerst als monatliche Ausgabe an. Danach kannst du sie hier als Kredit erfassen.","loan.contract":"Welche monatliche Ausgabe ist die Rate?","loan.contract_help":"Die Rate zählt weiter genau einmal als Ausgabe.","loan.type":"Art","loan.installment":"Ratenkredit","loan.credit_line":"Rahmenkredit","loan.balance":"Restschuld","loan.first_balance":"Restschuld zu Beginn","loan.as_of":"Stand vom","loan.balance_help":"Am besten vom letzten Kontoauszug. Eine Rate vom selben Tag ist darin schon enthalten. Bei einem neuen Kredit: Auszahlungsbetrag und Tag der Auszahlung.","loan.rate":"Sollzins pro Jahr in %","loan.rate_from":"Neuer Zinssatz gilt ab","loan.rate_always":"von Anfang an (Korrektur)","loan.payment_day":"Rate wird abgebucht am","loan.plan":"Tilgungsplan","loan.plan_help":"Jahr antippen für die einzelnen Monate. Beträge in Euro.","loan.plan_label":"Tilgung und Zinsen je Jahr. Mit den Pfeiltasten das Jahr wählen.","loan.paid":"Gezahlt","loan.charge":"Abbuchung","loan.charge_total":"Ein fester Betrag, Zinsen sind darin enthalten","loan.charge_percent":"Tilgung in % der Schuld, Zinsen extra","loan.charge_fixed":"Feste Tilgung, Zinsen extra","loan.charge_help":"Die App berechnet Tilgung und Zinsen ab dem Stichtag jeden Monat selbst. Der Betrag der Ausgabe wird dadurch ersetzt.","loan.percent":"Tilgung in %","loan.minimum":"Mindestens","loan.fixed":"Tilgung im Monat","loan.next_payment":"Nächste Abbuchung: {month}","loan.repayment":"Tilgung","loan.together":"Zusammen","contract.calculated":"Der Betrag ergibt sich aus Tilgung und Zinsen des Kredits. Ändern kannst du ihn unter Kredite.","loan.limit":"Kreditrahmen","loan.final_payment":"letzte Rate {amount}","loan.from":"Erste Rate am","loan.until":"Letzte Rate laut Vertrag","loan.until_help":"Die erste Rate ist bei einem neuen Kredit wichtig, sonst kommen Zinsen für die Zeit vor der Auszahlung dazu. Die letzte kann leer bleiben, dann läuft er, bis er abbezahlt ist. Beide sind „Läuft seit“ und „Läuft bis“ der Ausgabe.","loan.total":"Restschuld gesamt","loan.last_year":"in den letzten 12 Monaten","loan.since":"seit {date}","loan.rose":"{amount} mehr","loan.fell":"{amount} weniger","loan.unchanged":"Unverändert","loan.repaid":"Getilgt","loan.drawn":"Neu abgerufen","loan.opened":"Neu aufgenommen","loan.adjusted":"Abgleich mit der Bank","loan.change":"Veränderung der Schuld","loan.interest_paid":"Zinsen","loan.drawn_all":"{drawn} abgerufen, {repaid} getilgt: Die Tilgung wurde vollständig wieder abgerufen.","loan.drawn_part":"{drawn} abgerufen, {repaid} getilgt","loan.instalment":"Rate {amount}","loan.available":"{amount} frei","loan.paid_off":"Abbezahlt im {month}","loan.paid_off_line":"Ohne neue Abrufe abbezahlt im {month}","loan.done":"Abbezahlt","loan.residual":"Am Vertragsende ({month}) bleiben {amount} offen","loan.endless":"Die Rate deckt die Zinsen nicht, die Schuld sinkt nie","loan.interest_ahead":"Bis zum Ende fallen noch etwa {amount} Zinsen an.","loan.forecast":"erwartet","loan.chart_label":"Restschuld nach Monaten, gestrichelt ist die Erwartung. Mit den Pfeiltasten den Monat wählen.","loan.draw":"Abruf","loan.extra":"Sondertilgung","loan.add_draw":"Abruf eintragen","loan.add_extra":"Sondertilgung","loan.add_balance":"Mit Bank abgleichen","loan.draw_help":"Geld, das du aus dem Rahmen auf dein Konto geholt hast. Es erhöht die Schuld und zählt nicht als Einnahme.","loan.extra_help":"Senkt nur die Schuld. Soll sie auch als Ausgabe zählen, trage sie zusätzlich als Sonderzahlung am Vertrag ein.","loan.bookings":"Buchungen","loan.estimate":"Zwischen zwei Abgleichen ist die Restschuld berechnet. Gleiche sie ab und zu mit dem Kontoauszug ab.","loan.stop":"Nicht mehr als Kredit führen","loan.stop_help":"Restschuld, Zins und Kreditbuchungen von „{name}“ werden gelöscht. Die monatliche Ausgabe bleibt.","loan.stopped":"Kein Kredit mehr: {name}","price.question":"Ab wann gilt der neue Betrag?","price.from":"Neuer Betrag ab","price.from_help":"Frühere Monate behalten den bisherigen Betrag.","price.correct":"Nur eine Korrektur","price.correct_all":"Gilt auch rückwirkend, vergangene Monate rechnen sich neu.","price.correct_since":"Ersetzt den Betrag, der seit {month} gilt.","price.history":"Betragsverlauf","price.first":"Anfangs","price.since":"ab {month}","price.remove":"Änderung ab {month} entfernen","price.next":"ab {month}: {amount}","price.past":"Frühere Preisänderung nachtragen","price.past_help":"Ab {month} gilt {amount}. Trage ein, was davor galt.","price.before":"Betrag davor","price.changed_in":"Geändert ab","price.take_over":"In den Verlauf übernehmen","csv.payment":"Bezahlt über","csv.changes":"Betragsverlauf","booking.more":"Weitere Angaben","card.name":"Budget: Schnell buchen","card.description":"Einkäufe direkt im Dashboard buchen. Für nicht freigegebene Benutzer unsichtbar.","card.title":"Titel","card.show_settlement":"Ausgleich des Monats anzeigen","card.off":"Variable Ausgaben sind ausgeschaltet. Einschalten lassen sie sich im Budget unter Einstellungen.","card.not_set_up":"Das Budget ist noch nicht eingerichtet.","card.open":"Budget öffnen","remind.title":"Hinweise auf Kündigungsfristen","remind.text":"Eine Nachricht aufs Handy, wenn ein Vertrag bald gekündigt werden muss, und eine letzte Erinnerung drei Tage vorher. Jeweils gegen 9 Uhr, ohne Beträge.","remind.recipients":"Wer bekommt sie?","remind.none":"Es gibt noch kein Handy mit der Home-Assistant-App.","remind.days":"Wie lange vorher?","remind.test":"Testnachricht senden","remind.sent":"Testnachricht gesendet.","tab.stats":"Analysen","tab.settings":"Einstellungen","stats.categories":"Ausgaben nach Kategorie, {month}","stats.places":"Variable Ausgaben nach Ort, {month}","stats.year":"Einnahmen und Ausgaben {year}","stats.year_filtered":"Ausgaben der Auswahl {year}","stats.year_label":"Jahresverlauf nach Monaten. Mit den Pfeiltasten den Monat wählen, die Werte stehen in der Tabelle darunter.","stats.until":"bis {month}","stats.gaps":"Es fehlen noch Einnahmen, deshalb steht kein verbleibendes Budget für das Jahr da.","stats.ahead":"Blasse Monate sind eine Vorschau auf die laufenden Verträge und zählen nicht zur Jahressumme.","stats.monthly":"Monatlich","stats.periodic":"Periodisch","stats.variable":"Variabel","stats.savings":"Sparen","stats.share":"{percent} der Ausgaben","stats.share_variable":"{percent} der variablen Ausgaben","stats.average":"Ø 3 Monate {amount}","stats.show_entries":"Einträge anzeigen","stats.no_place":"Ohne Angabe","stats.other_places":"Weitere Orte","stats.accrual_note":"Periodische Ausgaben zählen hier mit ihrem Monatsanteil, damit sich die Monate vergleichen lassen.","stats.filter_note":"Einnahmen und Budget gelten nur für den ganzen Haushalt und sind deshalb ausgeblendet.","payment.title":"Zahlungswege","accounts.title":"Konten","accounts.all":"Alle","accounts.only_fixed":"Nur fixe","accounts.only_variable":"Nur variable","accounts.direct":"Direkt","accounts.show":"Buchungen","accounts.missing":"{n} Ausgaben ohne Zahlungsweg","accounts.missing_one":"1 Ausgabe ohne Zahlungsweg","accounts.periodic":"Jahresbeiträge und Ähnliches zählen hier voll im Monat der Abbuchung, in der Übersicht nur mit ihrem Monatsanteil.","accounts.assign":"Zuordnen","accounts.assigned":"Zugeordnet im {month}","accounts.empty":"Im {month} ist noch nichts ausgegeben.","payment.new":"Neuer Zahlungsweg","payment.field":"Bezahlt über","payment.none":"Ohne Zahlungsweg","payment.via":"über {name}","payment.via_field":"Wird abgebucht über","payment.direct":"Nichts weiter, zum Beispiel ein Konto","payment.via_help":"Eine Kreditkarte wird vom Girokonto abgebucht, PayPal vielleicht von der Karte. Unter Konten steht dann alles beim Girokonto.","payment.owner":"Gehört","payment.settings_help":"Trage die Kartenabrechnung oder abgehobenes Bargeld selbst nicht als Ausgabe ein, sonst zählt alles doppelt.","payment.examples":"Übliche anlegen","payment.start":"Lege in den Einstellungen an, worüber ihr zahlt. Dann siehst du hier, was über welches Konto und welche Karte läuft.","payment.contracts":"{n} Ausgaben","payment.contract":"1 Ausgabe","payment.assign":"Mehrere zuordnen","payment.assign_n":"{n} zuordnen","payment.assigned":"{n} zugeordnet: {name}","payment.only_open":"Nur ohne Zuordnung","payment.pick_all":"Alle auswählen","payment.pick_none":"Auswahl aufheben","payment.all_booked":"In diesem Monat ist nichts mehr zuzuordnen.","payment.all_done":"Alle laufenden Ausgaben sind zugeordnet.","master.expense_categories":"Ausgaben-Kategorien","master.new_person":"Neue Person","master.new_category":"Neue Kategorie","master.edit":"Bearbeiten","master.name":"Name","master.savings":"Rücklage","master.is_savings":"Rücklage oder Sparen","master.savings_help":"Rücklagen stehen in der Zeile „Sparen“ und zählen nicht zu den gemeinsamen Kosten.","master.entries":"{n} Einträge","master.delete":"Löschen","master.delete_title":"„{name}“ löschen","master.move":"{n} Einträge verschieben nach","master.choose":"Bitte wählen …","master.unused":"Wird von keinem Eintrag verwendet.","master.income_lost":"Dazu gehören {n} Einnahmen. Sie werden mit gelöscht, vergangene Monate rechnen sich dadurch neu.","master.person_in_use":"Dieser Person sind noch {n} Ausgaben zugeordnet. Ordne sie zuerst jemand anderem zu oder lösche sie.","master.last":"Mindestens ein Eintrag muss bleiben.","settings.household":"Haushalt","settings.mode":"Rechenweise für periodische Ausgaben","settings.accrual":"Rückstellung","settings.accrual_help":"Jeden Monat anteilig. Im Fälligkeitsmonat ist das Geld schon zurückgelegt.","settings.cash":"Kassensicht","settings.cash_help":"Der volle Betrag im Fälligkeitsmonat.","settings.variable":"Variable Ausgaben erfassen","settings.variable_help":"Einzelne Einkäufe buchen und getrennt abrechnen. Ausschalten löscht nichts, die Buchungen zählen nur nicht mehr mit.","csv.title":"Tabellen (CSV)","csv.text":"Zum Öffnen in Excel oder Numbers.","csv.german":"1","csv.expenses":"Verträge","csv.bookings":"Buchungen","csv.income":"Einnahmen","csv.file_expenses":"vertraege","csv.file_bookings":"buchungen","csv.file_income":"einnahmen","csv.month":"Monat","csv.person":"Wer","csv.category":"Kategorie","csv.amount":"Betrag","csv.date":"Datum","csv.place":"Wo","csv.kind":"Typ","csv.note":"Notiz","csv.type":"Art","csv.description":"Bezeichnung","csv.interval":"Turnus (Monate)","csv.due":"Nächste Fälligkeit","csv.per_month":"Je Monat","csv.valid_from":"Läuft seit","csv.valid_until":"Läuft bis","csv.notice":"Kündigungsfrist (Tage)","csv.renewal":"Verlängerung","csv.monthly":"Monatlich","csv.periodic":"Periodisch","tab.expenses":"Ausgaben","tab.income":"Einnahmen","common.close":"Schließen","common.cancel":"Abbrechen","common.save":"Speichern","common.undo":"Rückgängig","common.all":"Alle","common.per_month":"{amount} / Monat","kind.shared":"Gemeinsam","kind.own":"Eigene","field.amount":"Betrag","field.date":"Datum","field.category":"Kategorie","field.place":"Wo","field.place_example":"Ort …","field.note":"Notiz","field.payer":"Wer hat bezahlt?","field.contract_payer":"Wer zahlt?","field.kind":"Typ","field.description":"Bezeichnung","field.interval":"Turnus","field.due_date":"Fällig am","field.valid_from":"Läuft seit","field.valid_until":"Läuft bis","field.notice_period":"Kündigungsfrist","field.renewal":"Verlängert sich am","field.none":"nicht hinterlegt","interval.1":"Monatlich","interval.2":"Zweimonatlich","interval.3":"Vierteljährlich","interval.6":"Halbjährlich","interval.12":"Jährlich","interval.24":"Zweijährlich","interval.n":"Alle {n} Monate","notice.days":"{n} Tage","booking.new":"Neue Buchung","booking.edit":"Buchung bearbeiten","booking.book":"Buchen","booking.book_more":"Buchen und weitere","booking.booked":"Gebucht: {text}","booking.deleted":"Gelöscht: {text}","booking.delete":"Löschen","booking.progress":"{name}: {amount} im {month}","booking.average":"Ø {amount}","booking.none":"Für diesen Monat ist noch nichts gebucht.","expenses.monthly":"Monatlich","expenses.fixed":"Fix","expenses.type":"Abstand","expenses.monthly_help":"Jeden Monat derselbe Betrag, zum Beispiel Miete oder Handyvertrag.","expenses.periodic_help":"Alle paar Monate oder einmal im Jahr, zum Beispiel Versicherung oder Vereinsbeitrag.","expenses.periodic":"Periodisch","expenses.variable":"Variabel","expenses.segments":"Art der Ausgaben","expenses.search":"Suchen …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Zeitraum","expenses.active":"Laufend","expenses.ended":"Beendet","expenses.planned":"Künftig","expenses.sort":"Sortieren","expenses.reset":"Zurücksetzen","expenses.sum_month":"Summe je Monat","expenses.sum":"Summe","expenses.empty":"Hier ist noch nichts erfasst.","expenses.no_match":"Kein Eintrag passt zur Auswahl.","contract.new_monthly":"Neue monatliche Ausgabe","contract.new_title":"Neue fixe Ausgabe","contract.new_periodic":"Neue periodische Ausgabe","contract.new":"Neu","contract.edit":"Ausgabe bearbeiten","contract.due":"fällig am {date}","contract.until":"läuft bis {date}","contract.from":"ab {date}","contract.cancel_by":"kündbar bis {date}","contract.validity_help":"Leer heißt unbegrenzt. „Läuft bis“ beendet einen gekündigten Vertrag, ohne dass vergangene Monate sich ändern.","contract.provision":"Rückstellung: {amount} pro Monat","contract.deadline":"Verlängert sich am {renewal}, Kündigung also bis {deadline}.","contract.no_renewal":"Für die Erinnerung fehlt noch der Verlängerungstermin.","contract.period_wrong":"Das Ende liegt vor dem Beginn.","contract.remove":"Beenden oder löschen …","contract.remove_title":"„{name}“ entfernen","contract.end":"Zum Ende {month} beenden","contract.end_help":"Zählt danach nicht mehr mit, bleibt aber in allen früheren Monaten erhalten. Meist die richtige Wahl.","contract.delete":"Endgültig löschen","contract.delete_help":"Verschwindet auch rückwirkend, vergangene Monate rechnen sich neu. Nur für Tippfehler und Doppeltes.","contract.ended":"Beendet: {name}","income.title":"Einnahmen {month}","income.year":"Übersicht {year}","income.carry":"Auf alle folgenden Monate {year} übertragen","income.carried":"Auf die folgenden Monate übertragen.","income.copy_text":"Für {year} ist noch nichts erfasst.","income.copy":"Werte aus {year} übernehmen","income.copied":"Werte übernommen.","income.help":"Beträge werden gespeichert, sobald du das Feld verlässt.","income.month":"Monat","income.no_categories":"Es gibt noch keine Einnahmen-Kategorie.","settle.mark":"Als erledigt vermerken","settle.unmark":"Vermerk lösen","settle.running":"Der Monat läuft noch, der Betrag kann sich ändern.","common.loading":"Budget wird geladen …","common.error":"Das hat nicht geklappt: {message}","common.retry":"Neu laden","common.total":"Gesamt","denied.title":"Kein Zugriff","denied.text":"Dieses Konto ist für das Budget nicht freigegeben. Freigeben kann es ein Administrator unter Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren.","setup.title":"Budget einrichten","setup.text":"Übernimm deine Sicherung aus der Haushaltsrechnung oder beginne neu.","setup.fresh":"Neu beginnen","setup.fresh_text":"Wer teilt sich die Kosten? Die üblichen Kategorien sind schon dabei.","setup.person":"Person {n}","setup.add_person":"Weitere Person","setup.start":"Budget anlegen","import.title":"Sicherung übernehmen","import.text":"In der Haushaltsrechnung: Einstellungen → Sichern und wiederherstellen → als JSON herunterladen.","import.choose":"Datei auswählen","import.unreadable":"Die Datei ist keine JSON-Datei.","import.too_big":"Die Datei ist zu groß.","import.found":"Gefunden in {file}","import.period":"Zeitraum: {from} bis {to}","import.replace_warning":"Die vorhandenen Daten werden vollständig ersetzt. Speichere sie vorher, wenn du sie noch brauchst.","import.confirm":"Übernehmen","import.confirm_replace":"Vorhandene Daten ersetzen","import.cancel":"Abbrechen","import.done":"Die Sicherung ist übernommen.","export.title":"Sicherung speichern","export.text":"Alles als JSON-Datei. Sie lässt sich hier wieder einlesen und enthält eure Finanzdaten im Klartext.","export.button":"Herunterladen","count.people":"Personen","count.expense_categories":"Kategorien","count.income_categories":"Einnahmen-Kategorien","count.payment_methods":"Zahlungswege","count.monthly_expenses":"Monatliche Ausgaben","count.periodic_expenses":"Periodische Ausgaben","count.variable_expenses":"Variable Ausgaben","count.income":"Einnahmen","count.monthly_settlements":"Monatsabschlüsse","month.previous":"Voriger Monat","month.next":"Nächster Monat","month.today":"Zum laufenden Monat","settle.title":"Ausgleich","settle.pays":"{from} überweist an {to}","settle.even":"Alles ausgeglichen","settle.no_income":"Für diesen Monat sind keine Einnahmen erfasst. Ohne sie lässt sich der Ausgleich nicht berechnen.","settle.base_load":"Fixe Ausgaben","settle.consumption":"Variable Ausgaben","settle.done":"Abgerechnet am {date}: {amount}","settle.done_undated":"Abgerechnet: {amount}","settle.changed":"Seither hat sich der Betrag geändert.","settle.open":"Noch nicht abgerechnet","coming.deadlines":"Kündigungsfrist läuft ab","coming.until":"bis {date}","coming.payments":"In den nächsten zwei Wochen fällig","table.title":"Alle Zahlen des Monats","left.title":"Noch verfügbar im {month}","left.past":"Übrig im {month}","left.no_income":"Trage die Einnahmen des Monats ein, dann steht hier, was übrig ist.","left.fixed":"Fixe Ausgaben, ganzer Monat","left.variable":"Variable Ausgaben","table.position":"Position","table.income":"Einnahmen","table.share":"Anteil am Einkommen","table.own_fixed":"Eigene, monatlich","table.own_periodic":"Eigene, periodisch","table.own_variable":"Eigene, variabel","table.shared_fixed":"Gemeinsame, monatlich","table.shared_periodic":"Gemeinsame, periodisch","table.shared_variable":"Gemeinsame, variabel","table.balance_base":"Ausgleich fixe Ausgaben","table.balance_variable":"Ausgleich variable Ausgaben","table.savings":"Sparen","table.expenses":"Summe Ausgaben","table.budget":"Verbleibendes Budget"},U0={"tab.overview":"Overview","nav.label":"Sections","special.title":"One-off payments","special.included":"one-off included","special.help":"Back payments, penalties or refunds of this contract. They only count in their month, with the contract’s category and payer, even after it has ended.","special.cost":"Back payment or penalty","special.refund":"Refund","special.add":"Add","special.note_example":"e.g. back payment 2026","special.in":"+ one-off {amount}","special.refund_in":"− refund {amount}","special.sum":"One-off payments {month}","csv.specials":"One-off payments","csv.file_specials":"one-off-payments","limit.title":"Monthly limits","limit.field":"Limit per month","limit.none":"no limit","limit.help":"Counts everything in this category, shared and own expenses, contracts included.","limit.left":"{amount} left","limit.over":"{amount} over the limit","limit.of":"{spent} of {limit}","limit.after":"then {amount} left","limit.after_over":"then {amount} over","limit.limit":"Limit {amount}","limit.days":"{n} days left this month","limit.last_day":"Last day of the month","card.show_limits":"Show monthly limits","loan.title":"Loans","loan.new":"Add loan","loan.edit":"Edit loan","loan.empty_title":"Keep an eye on your debts","loan.empty":"Add the remaining debt and interest to a monthly instalment to see whether your debts shrink and when the loan is paid off.","loan.no_contract":"Add the instalment as a monthly expense first. Then you can turn it into a loan here.","loan.contract":"Which monthly expense is the instalment?","loan.contract_help":"The instalment still counts as an expense exactly once.","loan.type":"Type","loan.installment":"Instalment loan","loan.credit_line":"Credit line","loan.balance":"Remaining debt","loan.first_balance":"Debt at the beginning","loan.as_of":"As of","loan.balance_help":"Best taken from your last statement. An instalment of the same day is already included. For a new loan: the amount and day it was paid out.","loan.rate":"Interest per year in %","loan.rate_from":"New rate applies from","loan.rate_always":"the beginning (correction)","loan.payment_day":"Instalment is paid on","loan.plan":"Repayment plan","loan.plan_help":"Tap a year to see its months. Amounts in euros.","loan.plan_label":"Repayment and interest by year. Choose the year with the arrow keys.","loan.paid":"Paid","loan.charge":"Monthly charge","loan.charge_total":"One fixed amount that includes interest","loan.charge_percent":"Repayment in % of the debt, interest on top","loan.charge_fixed":"Fixed repayment, interest on top","loan.charge_help":"From the day of the known debt on, repayment and interest are calculated every month. They replace the amount of the expense.","loan.percent":"Repayment in %","loan.minimum":"At least","loan.fixed":"Repayment per month","loan.next_payment":"Next charge: {month}","loan.repayment":"Repayment","loan.together":"Together","contract.calculated":"The amount is the repayment and interest of the loan. Change it under Loans.","loan.limit":"Credit limit","loan.final_payment":"last instalment {amount}","loan.from":"First instalment on","loan.until":"Last instalment by contract","loan.until_help":"The first instalment matters for a new loan, otherwise interest from before it was paid out is added. Leave the last one empty if the loan runs until it is paid off. Both are the period of the expense.","loan.total":"Total debt","loan.last_year":"in the last 12 months","loan.since":"since {date}","loan.rose":"{amount} more","loan.fell":"{amount} less","loan.unchanged":"Unchanged","loan.repaid":"Repaid","loan.drawn":"Newly drawn","loan.opened":"Newly taken out","loan.adjusted":"Adjusted to the bank","loan.change":"Change of the debt","loan.interest_paid":"Interest","loan.drawn_all":"{drawn} drawn, {repaid} repaid: everything repaid was drawn again.","loan.drawn_part":"{drawn} drawn, {repaid} repaid","loan.instalment":"Instalment {amount}","loan.available":"{amount} available","loan.paid_off":"Paid off in {month}","loan.paid_off_line":"Without new draws paid off in {month}","loan.done":"Paid off","loan.residual":"{amount} will still be owed at the end ({month})","loan.endless":"The instalment does not cover the interest, the debt never shrinks","loan.interest_ahead":"About {amount} of interest is still to come.","loan.forecast":"expected","loan.chart_label":"Debt by month, the dashed part is expected. Choose a month with the arrow keys.","loan.draw":"Draw","loan.extra":"Extra repayment","loan.add_draw":"Add draw","loan.add_extra":"Extra repayment","loan.add_balance":"Compare with the bank","loan.draw_help":"Money taken from the credit line. It adds to the debt and does not count as income.","loan.extra_help":"Only lowers the debt. To count it as an expense too, also add it as a one-off payment of the contract.","loan.bookings":"Entries","loan.estimate":"Between two comparisons the debt is calculated. Compare it with your statement from time to time.","loan.stop":"Stop tracking as a loan","loan.stop_help":"The debt, interest and entries of “{name}” will be deleted. The monthly expense stays.","loan.stopped":"No longer a loan: {name}","price.question":"When does the new amount start?","price.from":"New amount from","price.from_help":"Earlier months keep the previous amount.","price.correct":"Just a correction","price.correct_all":"Applies to past months too, which changes their results.","price.correct_since":"Replaces the amount in force since {month}.","price.history":"Amounts over time","price.first":"At first","price.since":"from {month}","price.remove":"Remove the change from {month}","price.next":"from {month}: {amount}","price.past":"Add an earlier price change","price.past_help":"{amount} applies from {month}. Enter what applied before.","price.before":"Amount before","price.changed_in":"Changed in","price.take_over":"Add to the history","csv.payment":"Paid with","csv.changes":"Amounts over time","booking.more":"More details","card.name":"Budget: quick entry","card.description":"Add purchases right on the dashboard. Invisible to users without access.","card.title":"Title","card.show_settlement":"Show this month’s settlement","card.off":"Variable expenses are switched off. Turn them on in the budget’s settings.","card.not_set_up":"The budget has not been set up yet.","card.open":"Open budget","remind.title":"Cancellation reminders","remind.text":"A message to the phone when a contract has to be cancelled soon, and a last one three days ahead. Around 9 a.m., without amounts.","remind.recipients":"Who gets them?","remind.none":"There is no phone with the Home Assistant app yet.","remind.days":"How long ahead?","remind.test":"Send a test message","remind.sent":"Test message sent.","tab.stats":"Statistics","tab.settings":"Settings","stats.categories":"Expenses by category, {month}","stats.places":"Variable expenses by place, {month}","stats.year":"Income and expenses {year}","stats.year_filtered":"Selected expenses {year}","stats.year_label":"The year by month. Choose a month with the arrow keys; its values are in the table below.","stats.until":"to {month}","stats.gaps":"Some income is still missing, so there is no remaining budget for the year.","stats.ahead":"Pale months are a preview of running contracts and not part of the sum.","stats.monthly":"Monthly","stats.periodic":"Periodic","stats.variable":"Variable","stats.savings":"Savings","stats.share":"{percent} of expenses","stats.share_variable":"{percent} of variable expenses","stats.average":"3-month avg. {amount}","stats.show_entries":"Show entries","stats.no_place":"Not specified","stats.other_places":"Other places","stats.accrual_note":"Periodic expenses count with their monthly share here so that months can be compared.","stats.filter_note":"Income and budget only apply to the whole household and are hidden.","payment.title":"Payment methods","accounts.title":"Accounts","accounts.all":"All","accounts.only_fixed":"Only fixed","accounts.only_variable":"Only variable","accounts.direct":"Direct","accounts.show":"Entries","accounts.missing":"{n} expenses without a payment method","accounts.missing_one":"1 expense without a payment method","accounts.periodic":"Yearly and similar payments count in full here in the month they are charged, in the overview only with their monthly share.","accounts.assign":"Assign","accounts.assigned":"Assigned in {month}","accounts.empty":"Nothing spent in {month} yet.","payment.new":"New payment method","payment.field":"Paid with","payment.none":"No payment method","payment.via":"via {name}","payment.via_field":"Charged to","payment.direct":"Nothing else, e.g. an account","payment.via_help":"A credit card is charged to the account, PayPal perhaps to the card. Under Accounts it is all listed with the account.","payment.owner":"Belongs to","payment.settings_help":"Do not enter the card statement or cash withdrawals as an expense, or everything counts twice.","payment.examples":"Add the usual ones","payment.start":"Add your accounts and cards in the settings to see here what runs over which of them.","payment.contracts":"{n} expenses","payment.contract":"1 expense","payment.assign":"Assign several","payment.assign_n":"Assign {n}","payment.assigned":"{n} assigned: {name}","payment.only_open":"Only unassigned","payment.pick_all":"Select all","payment.pick_none":"Clear selection","payment.all_booked":"Nothing left to assign this month.","payment.all_done":"All running expenses are assigned.","master.expense_categories":"Expense categories","master.new_person":"New person","master.new_category":"New category","master.edit":"Edit","master.name":"Name","master.savings":"Savings","master.is_savings":"Savings","master.savings_help":"Savings are listed separately and do not count as shared costs.","master.entries":"{n} entries","master.delete":"Delete","master.delete_title":"Delete “{name}”","master.move":"Move {n} entries to","master.choose":"Please choose …","master.unused":"No entry uses it.","master.income_lost":"It has {n} income entries. They will be deleted too, which changes the results of past months.","master.person_in_use":"{n} expenses still belong to this person. Assign them to somebody else or delete them first.","master.last":"At least one must remain.","settings.household":"Household","settings.mode":"How periodic expenses count","settings.accrual":"Set aside monthly","settings.accrual_help":"A share every month, so the money is there when it is due.","settings.cash":"When paid","settings.cash_help":"The full amount in the month it is due.","settings.variable":"Track variable expenses","settings.variable_help":"Add single purchases and settle them separately. Switching it off deletes nothing; the entries just no longer count.","csv.title":"Spreadsheets (CSV)","csv.text":"To open in Excel or Numbers.","csv.german":"0","csv.expenses":"Contracts","csv.bookings":"Entries","csv.income":"Income","csv.file_expenses":"contracts","csv.file_bookings":"entries","csv.file_income":"income","csv.month":"Month","csv.person":"Person","csv.category":"Category","csv.amount":"Amount","csv.date":"Date","csv.place":"Place","csv.kind":"Type","csv.note":"Note","csv.type":"Kind","csv.description":"Description","csv.interval":"Interval (months)","csv.due":"Next due date","csv.per_month":"Per month","csv.valid_from":"Runs since","csv.valid_until":"Runs until","csv.notice":"Notice period (days)","csv.renewal":"Renewal","csv.monthly":"Monthly","csv.periodic":"Periodic","tab.expenses":"Expenses","tab.income":"Income","common.close":"Close","common.cancel":"Cancel","common.save":"Save","common.undo":"Undo","common.all":"All","common.per_month":"{amount} / month","kind.shared":"Shared","kind.own":"Own","field.amount":"Amount","field.date":"Date","field.category":"Category","field.place":"Where","field.place_example":"Place …","field.note":"Note","field.payer":"Who paid?","field.contract_payer":"Who pays?","field.kind":"Type","field.description":"Description","field.interval":"Interval","field.due_date":"Due on","field.valid_from":"Runs since","field.valid_until":"Runs until","field.notice_period":"Notice period","field.renewal":"Renews on","field.none":"not set","interval.1":"Monthly","interval.2":"Every two months","interval.3":"Quarterly","interval.6":"Half-yearly","interval.12":"Yearly","interval.24":"Every two years","interval.n":"Every {n} months","notice.days":"{n} days","booking.new":"New entry","booking.edit":"Edit entry","booking.book":"Add","booking.book_more":"Add and continue","booking.booked":"Added: {text}","booking.deleted":"Deleted: {text}","booking.delete":"Delete","booking.progress":"{name}: {amount} in {month}","booking.average":"avg. {amount}","booking.none":"Nothing has been added for this month yet.","expenses.monthly":"Monthly","expenses.fixed":"Fixed","expenses.type":"Interval","expenses.monthly_help":"The same every month, e.g. rent or a phone contract.","expenses.periodic_help":"Every few months or once a year, e.g. insurance or a club.","expenses.periodic":"Periodic","expenses.variable":"Variable","expenses.segments":"Type of expenses","expenses.search":"Search …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Period","expenses.active":"Running","expenses.ended":"Ended","expenses.planned":"Planned","expenses.sort":"Sort by","expenses.reset":"Reset","expenses.sum_month":"Total per month","expenses.sum":"Total","expenses.empty":"Nothing here yet.","expenses.no_match":"No entry matches.","contract.new_monthly":"New monthly expense","contract.new_title":"New fixed expense","contract.new_periodic":"New periodic expense","contract.new":"New","contract.edit":"Edit expense","contract.due":"due on {date}","contract.until":"runs until {date}","contract.from":"from {date}","contract.cancel_by":"cancel by {date}","contract.validity_help":"Empty means unlimited. “Runs until” ends a cancelled contract without changing past months.","contract.provision":"Set aside: {amount} per month","contract.deadline":"Renews on {renewal}, so cancel by {deadline}.","contract.no_renewal":"The reminder still needs the renewal date.","contract.period_wrong":"The end is before the start.","contract.remove":"End or delete …","contract.remove_title":"Remove “{name}”","contract.end":"End after {month}","contract.end_help":"No longer counts afterwards but stays in all earlier months. Usually the right choice.","contract.delete":"Delete permanently","contract.delete_help":"Disappears from past months too, which changes their results. Only for typos and duplicates.","contract.ended":"Ended: {name}","income.title":"Income in {month}","income.year":"Overview {year}","income.carry":"Copy to all following months of {year}","income.carried":"Copied to the following months.","income.copy_text":"Nothing has been entered for {year} yet.","income.copy":"Take over the values of {year}","income.copied":"Values taken over.","income.help":"Amounts are saved when you leave the field.","income.month":"Month","income.no_categories":"There is no income category yet.","settle.mark":"Mark as settled","settle.unmark":"Remove mark","settle.running":"The month is still running, the amount may change.","common.loading":"Loading the budget …","common.error":"That didn’t work: {message}","common.retry":"Reload","common.total":"Total","denied.title":"No access","denied.text":"This account may not see the budget. An administrator can allow it under Settings → Devices & services → Familienbudget → Configure.","setup.title":"Set up the budget","setup.text":"Take over your backup from Haushaltsrechnung or start fresh.","setup.fresh":"Start fresh","setup.fresh_text":"Who shares the costs? The usual categories are included.","setup.person":"Person {n}","setup.add_person":"Add person","setup.start":"Create budget","import.title":"Take over a backup","import.text":"In Haushaltsrechnung: Settings → Back up and restore → download as JSON.","import.choose":"Choose file","import.unreadable":"This is not a JSON file.","import.too_big":"The file is too large.","import.found":"Found in {file}","import.period":"Period: {from} to {to}","import.replace_warning":"The existing data will be replaced completely. Save it first if you still need it.","import.confirm":"Take over","import.confirm_replace":"Replace existing data","import.cancel":"Cancel","import.done":"The backup has been taken over.","export.title":"Save a backup","export.text":"Everything as a JSON file. It can be read in here again and contains your finances in plain text.","export.button":"Download","count.people":"People","count.expense_categories":"Categories","count.income_categories":"Income categories","count.payment_methods":"Payment methods","count.monthly_expenses":"Monthly expenses","count.periodic_expenses":"Periodic expenses","count.variable_expenses":"Variable expenses","count.income":"Income entries","count.monthly_settlements":"Monthly settlements","month.previous":"Previous month","month.next":"Next month","month.today":"Go to the current month","settle.title":"Settlement","settle.pays":"{from} pays {to}","settle.even":"All settled","settle.no_income":"There is no income for this month. The settlement cannot be calculated without it.","settle.base_load":"Fixed expenses","settle.consumption":"Variable expenses","settle.done":"Settled on {date}: {amount}","settle.done_undated":"Settled: {amount}","settle.changed":"The amount has changed since.","settle.open":"Not settled yet","coming.deadlines":"Cancellation deadline coming up","coming.until":"by {date}","coming.payments":"Due within the next two weeks","table.title":"All figures of the month","left.title":"Still available in {month}","left.past":"Left over in {month}","left.no_income":"Enter the income of the month to see what is left.","left.fixed":"Fixed expenses, whole month","left.variable":"Variable expenses","table.position":"Item","table.income":"Income","table.share":"Share of income","table.own_fixed":"Own, monthly","table.own_periodic":"Own, periodic","table.own_variable":"Own, variable","table.shared_fixed":"Shared, monthly","table.shared_periodic":"Shared, periodic","table.shared_variable":"Shared, variable","table.balance_base":"Settlement of fixed expenses","table.balance_variable":"Settlement of variable expenses","table.savings":"Savings","table.expenses":"Total expenses","table.budget":"Remaining budget"};function z5(r){let L=r.startsWith("de")?z0:U0;return(C,H)=>{let V=L[C];return H?V.replace(/\{(\w+)\}/g,(e,t)=>String(H[t]??"")):V}}var G0=1500,Q0=7e3,K0=(r,{collection:L,upsert:C,delete:H})=>{let V=new Map(r[L].map(e=>[e.id,e]));for(let e of H)V.delete(e);for(let e of C)V.set(e.id,e);return{...r,[L]:[...V.values()]}},V0=(r,L)=>!!r&&typeof r=="object"&&L in r,j1=r=>V0(r,"message")&&typeof r.message=="string"&&r.message?r.message:String(r),Y2=class{constructor(){this.denied=!1;this.month=y(new Date);this.hosts=new Set}attach(L){this.hosts.add(L)}detach(L){this.hosts.delete(L)}notify(){for(let L of this.hosts)L.requestUpdate()}showMonth(L){this.month=L,this.notify()}tell(L){clearTimeout(this.noticeTimer),this.notice=L,L&&(this.noticeTimer=setTimeout(()=>this.tell(),Q0)),this.notify()}async attempt(L,C){try{await L()}catch(H){return this.tell({text:j1(H),error:!0}),!1}return C&&this.tell(C),!0}connect(L){if(this.hass=L,this.unsubscribe||this.denied)return;let C=L.connection.subscribeMessage(H=>this.handle(H),{type:"family_budget/subscribe"});this.unsubscribe=C,C.catch(H=>{if(this.unsubscribe!==C)return;this.unsubscribe=void 0;let V=V0(H,"code")?H.code:void 0;V==="unauthorized"?this.deny():V==="not_loaded"?this.reconnect():this.fatal=j1(H),this.notify()})}disconnect(){clearTimeout(this.retry);let L=this.unsubscribe;this.unsubscribe=void 0,L?.then(C=>C()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),G0)}deny(){this.denied=!0,this.data=void 0}handle(L){L.type==="snapshot"?(this.data=L.data,this.fatal=void 0):L.type==="change"?this.data&&(this.data=K0(this.data,L)):L.type==="household"?this.data&&(this.data={...this.data,household:L.household}):L.type==="denied"?(this.disconnect(),this.deny()):this.reconnect(),this.notify()}call(L,C){return this.hass.callWS({type:`family_budget/${L}`,...C})}start(L){return this.call("start",{people:L})}checkBackup(L){return this.call("import",{backup:L,dry_run:!0})}importBackup(L,C){return this.call("import",{backup:L,replace:C})}save(L,C){return this.call("save",{collection:L,item:C})}patchContract(L,C,H){let V=this.data[L].find(e=>e.id===C);return this.call("save",{collection:L,item:{...V,id:C,...H}})}remove(L,C,H){return this.attempt(()=>this.call("delete",{collection:L,item_id:C.id}),{text:H,undo:()=>this.call("save",{collection:L,item:C,restore:!0})})}discard(L,C){return this.call("delete",{collection:L,item_id:C})}assignPayment(L,C){return this.call("assign_payment",{item_ids:L,method_id:C})}setIncome(L){return this.call("income",{entries:L})}setHousehold(L){return this.call("household",L)}saveMaster(L,C){return this.call("master/save",{collection:L,item:C})}deleteMaster(L,C,H,V){return this.call("master/delete",{collection:L,item_id:C,target_id:H,discard_income:V})}reminders(){return this.call("reminders",{})}setReminders(L,C){return this.call("reminders/set",{recipients:L,days:C})}testReminders(){return this.call("reminders/test",{})}settle(L,C,H,V,e){return this.call("settle",{month:`${L}-01`,part:C,amount:H,payer_id:V,recipient_id:e})}unsettle(L,C){return this.call("unsettle",{month:`${L}-01`,part:C})}};var L0=c`
  :host {
    --bg: var(--primary-background-color, #f4f5f7);
    --surface: var(--card-background-color, #ffffff);
    --surface-2: var(--secondary-background-color, #e9ebef);
    --ink: var(--primary-text-color, #1e2228);
    --ink-soft: var(--secondary-text-color, #5d6470);
    --border: var(--divider-color, #e6e8ec);
    --border-strong: var(--disabled-text-color, #a9aeb6);
    --accent: var(--primary-color, #03a9f4);
    --accent-soft: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
    --on-accent: var(--text-primary-color, #ffffff);
    --on-color: #1e2a28;
    --danger: var(--error-color, #d93f3f);
    --holiday: var(--error-color, #d93f3f);
    /* Cards get a hairline instead of depth, like the rest of Home Assistant */
    --shadow-sm: 0 0 0 1px var(--divider-color, #e6e8ec);
    --shadow-md: 0 0 0 1px var(--divider-color, #e6e8ec);
    --area-calendar: color-mix(in srgb, #4a90d9 16%, var(--card-background-color, #fff));
    --area-meals: color-mix(in srgb, #e8701e 16%, var(--card-background-color, #fff));
    --area-shopping: color-mix(in srgb, #2f9e6e 16%, var(--card-background-color, #fff));
    --area-chores: color-mix(in srgb, #8a6fd1 16%, var(--card-background-color, #fff));

    /* Chart series; order and steps are checked for colour blindness on light and dark cards */
    --series-1: #257de0;
    --series-2: #f47230;
    --series-3: #00b894;
    --series-4: #f2a600;

    --font-display: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
    --font-text: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
    --fs-small: 0.8125rem;
    --fs-body: 1rem;
    --fs-large: 1.125rem;
    --fs-title: 1.375rem;
    --fs-hero: 1.75rem;

    --sp-1: 4px;
    --sp-2: 8px;
    --sp-3: 12px;
    --sp-4: 16px;
    --sp-5: 24px;
    --sp-6: 32px;
    --sp-7: 48px;

    --r-card: var(--ha-card-border-radius, 16px);
    --r-field: 12px;
    --r-pill: 999px;
    --stroke: 1px;
    --target: 48px;
    --tabbar-h: 68px;
  }
  :host([dark]) {
    --series-1: #338ced;
    --series-2: #e76624;
    --series-3: #00a888;
    --series-4: #d28e05;
  }
`;var e0=c`
  .notice {
    align-items: center;
    gap: var(--sp-2);
    padding: var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-4);
    border-radius: var(--r-field);
    background: var(--ink);
    color: var(--surface);
  }
  .notice span { flex: 1; }
  .notice button { flex: none; min-height: 40px; padding: 0 var(--sp-3); border: 0; background: none; font-weight: 600; cursor: pointer; }
  .notice button svg { display: block; width: 20px; height: 20px; }
  .notice .undo { text-decoration: underline; text-underline-offset: 3px; }
  .notice--error { background: var(--danger); color: #fff; }
`,t0=(r,L)=>{let{notice:C}=r;if(!C)return m;let H=()=>{r.tell(),r.attempt(C.undo)};return a`<span>${C.text}</span>
    ${C.undo?a`<button type="button" class="undo" @click=${H}>${L("common.undo")}</button>`:m}
    <button type="button" aria-label=${L("common.close")} @click=${()=>r.tell()}>${k(n2)}</button>`};var U5={overview:"uebersicht",expenses:"ausgaben",income:"einnahmen",stats:"analysen",settings:"einstellungen"},j0={overview:F5,expenses:R5,income:O5,stats:y5,settings:U2},q0=800,r0=Object.keys(U5),Y0=r0.filter(r=>r!=="settings"),J0="input, select, textarea, dialog, .table-wrap, .chips, svg",C1=class extends E{constructor(){super(...arguments);this.narrow=!1;this.localTab="overview";this.wide=!1;this.booking=!1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=q0);this.store=new Y2;this.locale="";this.t=z5("de");this.format=A5("de","EUR");this.showCategory=C=>{this.preset=C.detail,this.go("expenses")};this.onTouchStart=C=>{let H=C.composedPath().some(t=>t instanceof Element&&t.matches(J0)),{clientX:V,clientY:e}=C.touches[0];this.touch=H||C.touches.length>1||this.tab==="settings"?void 0:{x:V,y:e,at:C.timeStamp}};this.onTouchEnd=C=>{let H=this.touch;if(this.touch=void 0,!H||!this.store.data)return;let V=C.changedTouches[0].clientX-H.x,e=C.changedTouches[0].clientY-H.y;Math.abs(V)>60&&Math.abs(V)>1.5*Math.abs(e)&&C.timeStamp-H.at<900&&this.store.showMonth(_(this.store.month,V<0?1:-1))}}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(!C.has("hass")||!this.hass)return;let H=this.hass.locale?.language??this.hass.language??"de",V=this.hass.config?.currency??"EUR";this.locale!==H+V&&(this.locale=H+V,this.t=z5(H),this.format=A5(H,V)),this.toggleAttribute("dark",!!this.hass.themes?.darkMode),this.isConnected&&this.store.connect(this.hass)}updated(){let{notice:C}=this.store;if(C===this.shownNotice)return;this.shownNotice=C;let H=this.renderRoot.querySelector(".notice");H?.matches(":popover-open")&&H.hidePopover(),H?.showPopover()}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0];return r0.find(H=>U5[H]===C)??"overview"}go(C){this.localTab=C,C!=="expenses"&&(this.preset=void 0),this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${U5[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}view(C){let{store:H,t:V,format:e}=this;return C==="settings"?a`<fb-settings-view .store=${H} .t=${V} .format=${e}></fb-settings-view>`:a`<fb-month-nav .store=${H} .t=${V} .format=${e}></fb-month-nav>
      ${C==="expenses"?a`<fb-expenses-view .preset=${this.preset} .store=${H} .t=${V} .format=${e}></fb-expenses-view>`:C==="income"?a`<fb-income-view .store=${H} .t=${V} .format=${e}></fb-income-view>`:C==="stats"?a`<fb-stats-view .store=${H} .t=${V} .format=${e} @show-category=${this.showCategory}></fb-stats-view>`:a`<fb-overview-view .store=${H} .t=${V} .format=${e}></fb-overview-view>`}`}content(){let{t:C,store:H}=this;return H.denied?a`<div class="message">${k(_5)}<h1>${C("denied.title")}</h1><p class="soft">${C("denied.text")}</p></div>`:H.fatal?a`<div class="message"><p>${C("common.error",{message:H.fatal})}</p>
        <button type="button" class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button></div>`:H.data?H.data.people.length?this.view(this.tab):a`<fb-setup-view .store=${H} .t=${C} .format=${this.format}></fb-setup-view>`:a`<div class="message" role="status">${C("common.loading")}</div>`}tabs(C){let H=this.tab;return Y0.map(V=>a`<button type="button" aria-current=${V===H?"page":"false"} @click=${()=>this.go(V)}>
        ${C?k(j0[V]):m}<span>${this.t(`tab.${V}`)}</span>
      </button>`)}noticeBar(){let{notice:C}=this.store;return C?a`<div popover="manual" class="notice ${C.error?"notice--error":""}" role=${C.error?"alert":"status"}>
      ${t0(this.store,this.t)}
    </div>`:m}bookingSheet(){if(!this.booking)return m;let{store:C,t:H,format:V}=this;return a`<fb-sheet class="quick" .heading=${H("booking.new")} .closeLabel=${H("common.close")} @closed=${()=>this.booking=!1}>
      <fb-booking-form .store=${C} .t=${H} .format=${V}
        @done=${()=>this.renderRoot.querySelector("fb-sheet.quick")?.close()}></fb-booking-form>
    </fb-sheet>`}render(){let{store:C,t:H}=this,V=!!C.data?.people.length,e=!V||this.tab==="settings"||this.tab==="expenses";return a`
      <div class="topbar">
        ${this.narrow?a`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:m}
        <h1>${C.data?.household.name??"Budget"}</h1>
        ${V&&this.wide?a`<nav class="tabs" aria-label=${H("nav.label")}>${this.tabs(!1)}</nav>`:m}
        ${V&&C.data.household.variable_enabled?a`<button type="button" class="icon-btn add" aria-label=${H("booking.new")} @click=${()=>this.booking=!0}>${k(r1)}</button>`:m}
        ${V?a`<button type="button" class="icon-btn cog" aria-label=${H("tab.settings")} aria-current=${this.tab==="settings"?"page":"false"}
              @click=${()=>this.go("settings")}>${k(U2)}</button>`:m}
      </div>
      <main class=${e?"slim":""} @touchstart=${{handleEvent:this.onTouchStart,passive:!0}} @touchend=${this.onTouchEnd}>${this.content()}</main>
      ${V&&!this.wide?a`<nav class="tabbar" aria-label=${H("nav.label")}>${this.tabs(!0)}</nav>`:m}
      ${V?this.bookingSheet():m}${this.noticeBar()}
    `}};C1.styles=[L0,f,e0,c`
      :host { display: block; min-height: 100%; background: var(--bg); }
      .topbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sp-2) var(--sp-4);
        min-height: 56px;
        padding: var(--sp-2) var(--sp-4);
        background: var(--app-header-background-color, var(--surface));
        color: var(--app-header-text-color, var(--ink));
        border-bottom: 1px solid var(--border);
      }
      .topbar ha-menu-button:not(:defined) { display: none; }
      .topbar h1 { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 22px; }
      .tabs { display: flex; gap: var(--sp-1); padding: var(--sp-1); border-radius: 12px; background: var(--surface-2); }
      .tabs button { min-height: 40px; padding: 0 var(--sp-4); border: 0; border-radius: 9px; background: none; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      .tabs button[aria-current="page"] { background: var(--surface); color: var(--ink); box-shadow: 0 1px 2px rgb(0 0 0 / 0.12); }
      .cog { border-color: transparent; background: none; color: var(--ink-soft); }
      .cog[aria-current="page"] { color: var(--accent); }
      .add { border-color: var(--ink); background: var(--ink); color: var(--surface); }
      .tabbar {
        position: sticky;
        bottom: 0;
        z-index: 2;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        padding: var(--sp-1) var(--sp-1) env(safe-area-inset-bottom);
        border-top: 1px solid var(--border);
        background: var(--app-header-background-color, var(--surface));
      }
      .tabbar button { display: grid; justify-items: center; gap: 2px; min-width: 0; padding: var(--sp-2) 0; border: 0; background: none; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; cursor: pointer; }
      .tabbar svg { width: 24px; height: 24px; }
      .tabbar button[aria-current="page"] { color: var(--ink); font-weight: 600; }
      .tabbar button[aria-current="page"] svg { color: var(--accent); }
      .notice {
        position: fixed;
        left: 50%;
        bottom: calc(env(safe-area-inset-bottom) + 84px);
        inset-block-start: auto;
        inset-inline-end: auto;
        width: max-content;
        margin: 0;
        border: 0;
        max-width: calc(100vw - 32px);
        transform: translateX(-50%);
        box-shadow: 0 4px 16px rgb(0 0 0 / 0.3);
      }
      .notice:popover-open { display: flex; }
      main { max-width: 1200px; min-height: calc(100vh - 130px); margin: 0 auto; padding: var(--sp-4) var(--sp-4) var(--sp-7); }
      fb-month-nav { margin-bottom: var(--sp-4); }
      main.slim { max-width: 760px; }
      .message { display: grid; justify-items: center; align-content: center; gap: var(--sp-4); min-height: 60vh; text-align: center; }
      .message svg { width: 48px; height: 48px; color: var(--ink-soft); }
    `],s([S({attribute:!1})],C1.prototype,"hass",2),s([S({type:Boolean})],C1.prototype,"narrow",2),s([S({attribute:!1})],C1.prototype,"route",2),s([S({attribute:!1})],C1.prototype,"panel",2),s([x()],C1.prototype,"localTab",2),s([x()],C1.prototype,"wide",2),s([x()],C1.prototype,"booking",2),s([x()],C1.prototype,"preset",2);var X0=38e5,A1=class extends O{constructor(){super(...arguments);this.replace=!1;this.error="";this.busy=!1;this.done=!1;this.onFile=C=>{let H=C.target,V=H.files?.[0];H.value="",V&&(this.found=void 0,this.run(async()=>{let e;try{e=JSON.parse(await V.text())}catch{throw new Error(this.t("import.unreadable"))}if(new TextEncoder().encode(JSON.stringify(e)).length>X0)throw new Error(this.t("import.too_big"));this.found={file:V.name,backup:e,summary:await this.store.checkBackup(e)}}))};this.confirm=()=>{let{backup:C}=this.found;this.run(async()=>{await this.store.importBackup(C,this.replace),this.found=void 0,this.done=!0})}}async run(C){this.busy=!0,this.error="",this.done=!1;try{await C()}catch(H){this.error=j1(H)}this.busy=!1}render(){let C=this.t;return a`<section class="card">
      <h2>${C("import.title")}</h2>
      <p class="soft">${C("import.text")}</p>
      ${this.found?this.preview(this.found):a`<label class="btn file">
            ${k(T5)}${C("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:m}
      ${this.done?a`<p role="status">${C("import.done")}</p>`:m}
    </section>`}preview({file:C,summary:H}){let V=this.t,{first_month:e,last_month:t}=H;return a`
      <h3>${V("import.found",{file:C})}</h3>
      <dl class="counts">
        ${Object.entries(H.counts).map(([i,o])=>a`<dt>${V(`count.${i}`)}${i==="people"?a` <span class="soft">(${H.people.join(", ")})</span>`:m}</dt>
            <dd class="num">${o}</dd>`)}
      </dl>
      ${e&&t?a`<p class="soft">${V("import.period",{from:this.format.month(e),to:this.format.month(t)})}</p>`:m}
      ${this.replace?a`<p class="error-text">${V("import.replace_warning")}</p>`:m}
      <div class="btn-row">
        <button type="button" class="btn ${this.replace?"btn--danger":"btn--primary"}" ?disabled=${this.busy} @click=${this.confirm}>
          ${V(this.replace?"import.confirm_replace":"import.confirm")}
        </button>
        <button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.found=void 0}>${V("import.cancel")}</button>
      </div>
    `}};A1.styles=[f,c`
      .file { position: relative; align-self: flex-start; }
      .file input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
    `],s([S({type:Boolean})],A1.prototype,"replace",2),s([x()],A1.prototype,"found",2),s([x()],A1.prototype,"error",2),s([x()],A1.prototype,"busy",2),s([x()],A1.prototype,"done",2);var m2=(r,L,C,H)=>r.find(V=>V.person_id===L&&V.category_id===C&&V.month.startsWith(H))?.amount??0,G5=(r,L,C)=>C.flatMap(H=>r.people.flatMap(V=>r.income_categories.map(e=>({person_id:V.id,category_id:e.id,month:`${H}-01`,amount:m2(r.income,V.id,e.id,L)}))));var l2=class extends O{save(L,C){let{store:H}=this,V=L.map(e=>({...e,amount:m2(H.data.income,e.person_id,e.category_id,e.month.slice(0,7))}));H.attempt(()=>H.setIncome(L),C?{text:C,undo:()=>H.setIncome(V)}:void 0)}onChange(L,C,H){let V=L.target,e=$(V.value);V.value=this.format.decimal(e);let{month:t,data:i}=this.store;e!==m2(i.income,C,H,t)&&this.save([{person_id:C,category_id:H,month:`${t}-01`,amount:e}])}monthCard(L,C){let{t:H,format:V,store:e}=this,t=e.data,i=Array.from({length:11-C},(n,p)=>P1(L,C+1+p)),o=t.income.some(n=>n.month.startsWith(e.month));return a`<section class="card">
      <h2>${H("income.title",{month:V.month(e.month)})}</h2>
      ${t.people.map(n=>a`<div class="group">
          <h3><span class="person" style="--person:${U(n.color)}">${n.name}</span></h3>
          ${t.income_categories.map(p=>a`<label class="line"><span>${p.name}</span>
              <input class="input input--amount" inputmode="decimal" autocomplete="off" aria-label=${`${p.name}, ${n.name}`}
                .value=${q(V.decimal(m2(t.income,n.id,p.id,e.month)))}
                @focus=${M=>M.target.select()}
                @keydown=${M=>M.key==="Enter"&&M.target.blur()}
                @change=${M=>this.onChange(M,n.id,p.id)} />
            </label>`)}
        </div>`)}
      <p class="soft small">${H("income.help")}</p>
      ${i.length&&o?a`<button type="button" class="btn" @click=${()=>this.save(G5(t,e.month,i),H("income.carried"))}>
            ${H("income.carry",{year:L})}</button>`:m}
    </section>`}yearCard(L){let{t:C,format:H,store:V}=this,e=V.data,t=Array.from({length:12},(A,d)=>P1(L,d)),i=new Map;for(let A of e.income){let d=`${A.month.slice(0,7)} ${A.person_id}`;i.set(d,(i.get(d)??0)+A.amount)}let o=(A,d)=>i.get(`${A} ${d}`)??0,n=(A,d=e.people.map(l=>l.id))=>A.reduce((l,u)=>l+d.reduce((w,Z)=>w+o(u,Z),0),0),p=!n(t),M=e.income.some(A=>A.month.startsWith(`${L-1}`)&&A.amount);return a`<section class="card">
      <h2>${C("income.year",{year:L})}</h2>
      ${p&&M?a`<p>${C("income.copy_text",{year:L})}</p>
            <button type="button" class="btn"
              @click=${()=>this.save(t.flatMap((A,d)=>G5(e,P1(L-1,d),[A])),C("income.copied"))}>
              ${C("income.copy",{year:L-1})}</button>`:m}
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${C("income.month")}</th>${e.people.map(A=>a`<th scope="col">${A.name}</th>`)}<th scope="col">${C("common.total")}</th></tr></thead>
        <tbody>${t.map(A=>a`<tr aria-current=${A===V.month?"true":"false"}>
            <th scope="row"><button type="button" aria-label=${H.month(A)} @click=${()=>V.showMonth(A)}>${H.shortMonth(A)}</button></th>
            ${e.people.map(d=>a`<td class="num">${H.money(o(A,d.id))}</td>`)}<td class="num">${H.money(n([A]))}</td>
          </tr>`)}</tbody>
        <tfoot><tr><th scope="row">${C("common.total")}</th>${e.people.map(A=>a`<td class="num">${H.money(n(t,[A.id]))}</td>`)}<td class="num">${H.money(n(t))}</td></tr></tfoot>
      </table></div>
    </section>`}render(){if(!this.store.data.income_categories.length)return a`<p class="card soft">${this.t("income.no_categories")}</p>`;let{year:L,month:C}=W(`${this.store.month}-01`);return a`<div class="grid">${this.monthCard(L,C)}${this.yearCard(L)}</div>`}};l2.styles=[f,c`
      :host { display: block; container-type: inline-size; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 820px) { .grid { grid-template-columns: minmax(300px, 2fr) 3fr; } }
      .card { gap: var(--sp-4); }
      .card .btn { align-self: flex-start; min-height: var(--target); height: auto; padding-block: var(--sp-2); text-align: left; }
      .line { display: grid; grid-template-columns: 1fr minmax(120px, 160px); align-items: center; gap: var(--sp-3); }
      h3 { padding-bottom: var(--sp-1); }
      .table-wrap { overflow-x: auto; }
      table { width: 100%; border-collapse: collapse; }
      th, td { padding: var(--sp-1) 0 var(--sp-1) var(--sp-3); border-bottom: 1px solid var(--border); text-align: right; }
      th:first-child { padding-left: 0; text-align: left; font-weight: 400; }
      thead th { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
      tfoot > tr > * { padding-block: var(--sp-3); border-bottom: 0; font-weight: 600 !important; }
      th button { min-height: 40px; padding: 0 var(--sp-2) 0 0; border: 0; background: none; cursor: pointer; text-decoration: underline; text-decoration-color: var(--border-strong); text-underline-offset: 4px; }
      tr[aria-current="true"] > * { font-weight: 600; }
      @container (max-width: 480px) { td { font-size: 0.875rem; padding-left: var(--sp-2); } }
    `];var F=class extends O{constructor(){super(...arguments);this.contractId="";this.type="installment";this.balance="";this.date=G(new Date);this.rate="";this.rateFrom=y(new Date);this.day=1;this.limit="";this.charge="total";this.percent="";this.repayment="";this.from="";this.until="";this.busy=!1;this.submit=async C=>{C.preventDefault();let{entry:H,store:V}=this,e=w2(this.rate);if(!this.contractId||Number.isNaN(e))return;let t=H?this.rateChanged?this.rateFrom?B1(H.loan.interest,this.rateFrom,e):{amount:e,changes:[]}:H.loan.interest:{amount:e,changes:[]},i={type:this.type,balance:$(this.balance),balance_date:this.date,interest:t,payment_day:this.day,limit:this.type==="credit_line"&&$(this.limit)?$(this.limit):null,repayment:this.chosenRepayment,bookings:H?.loan.bookings??[]},o=H?.loan.repayment&&!i.repayment?_2(H,new Date):{};this.busy=!0;let n=await V.attempt(()=>V.patchContract("monthly_expenses",this.contractId,{...o,loan:i,valid_from:this.from||null,valid_until:this.until||null}));this.busy=!1,n&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let{entry:C,format:H}=this;if(!C)return;let{loan:V}=C;this.contractId=C.id,this.type=V.type,this.balance=H.decimal(V.balance),this.date=V.balance_date,this.rate=H.plain(this.currentRate),this.day=V.payment_day,this.limit=V.limit?H.decimal(V.limit):"",V.repayment&&(this.charge=V.repayment.percent===null?"fixed":"percent",this.percent=H.plain(V.repayment.percent??2),this.repayment=H.decimal(V.repayment.amount)),this.from=C.valid_from??"",this.until=C.valid_until??""}get currentRate(){return this.entry?P(this.entry.loan.interest,y(new Date)):0}get candidates(){return this.store.data.monthly_expenses.filter(C=>!C.loan).sort((C,H)=>C.description.localeCompare(H.description))}pick(C){this.contractId=C;let H=this.candidates.find(V=>V.id===C);this.from=H?.valid_from??"",this.until=H?.valid_until??""}setCharge(C){this.charge=C,C==="percent"&&(this.percent||=this.format.plain(2),this.repayment||=this.format.decimal(50))}get chosenRepayment(){return this.type!=="credit_line"||this.charge==="total"?null:{percent:this.charge==="percent"?w2(this.percent):null,amount:$(this.repayment)}}get rateChanged(){return!!this.entry&&w2(this.rate)!==this.currentRate}render(){let{t:C,format:H,entry:V,candidates:e}=this;if(!V&&!e.length)return a`<p>${C("loan.no_contract")}</p>`;let t=M=>M.target.value,i=y(new Date),o=this.date.slice(0,7),n=Array.from({length:37},(M,A)=>_(i,A-24)).filter(M=>M>o),p=V?.loan.bookings[0]?.date;return a`<form @submit=${this.submit}>
      ${V?m:a`<label class="field">${C("loan.contract")}
              <select class="input" required @change=${M=>this.pick(t(M))}>
                <option value="">${C("master.choose")}</option>
                ${e.map(M=>a`<option value=${M.id} .selected=${M.id===this.contractId}>${M.description} · ${H.money(P(M,i))}</option>`)}
              </select></label>
            <p class="soft small">${C("loan.contract_help")}</p>`}
      <div class="group" role="group" aria-labelledby="type"><span class="label" id="type">${C("loan.type")}</span>
        <div class="chips">${["installment","credit_line"].map(M=>a`<button type="button" class="chip" aria-pressed=${M===this.type} @click=${()=>this.type=M}>${C(`loan.${M}`)}</button>`)}</div></div>
      <div class="fields">
        <label class="field">${C(V?"loan.first_balance":"loan.balance")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${H.decimal(0)}
            .value=${this.balance} @input=${M=>this.balance=t(M)} /></label>
        <label class="field">${C("loan.as_of")}
          <input class="input" type="date" required max=${p??G(new Date)} .value=${this.date} @input=${M=>this.date=t(M)} /></label>
        <p class="soft small wide">${C("loan.balance_help")}</p>
        <label class="field">${C("loan.rate")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*" placeholder=${H.plain(5.99)}
            .value=${this.rate} @input=${M=>this.rate=t(M)} /></label>
        <label class="field">${C("loan.payment_day")}
          <select class="input" @change=${M=>this.day=+t(M)}>
            ${Array.from({length:31},(M,A)=>A+1).map(M=>a`<option value=${M} .selected=${M===this.day}>${M}.</option>`)}
          </select></label>
        ${this.rateChanged&&n.length?a`<label class="field wide">${C("loan.rate_from")}
              <select class="input" @change=${M=>this.rateFrom=t(M)}>
                <option value="" .selected=${!this.rateFrom}>${C("loan.rate_always")}</option>
                ${n.map(M=>a`<option value=${M} .selected=${M===this.rateFrom}>${H.month(M)}</option>`)}
              </select></label>`:m}
        ${this.type==="credit_line"?a`<label class="field">${C("loan.limit")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)}
                .value=${this.limit} @input=${M=>this.limit=t(M)} /></label>
            <label class="field wide">${C("loan.charge")}
              <select class="input" @change=${M=>this.setCharge(t(M))}>
                ${["total","percent","fixed"].map(M=>a`<option value=${M} .selected=${M===this.charge}>${C(`loan.charge_${M}`)}</option>`)}
              </select></label>
            ${this.charge==="percent"?a`<label class="field">${C("loan.percent")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*"
                    .value=${this.percent} @input=${M=>this.percent=t(M)} /></label>`:m}
            ${this.charge==="total"?m:a`<label class="field">${C(this.charge==="percent"?"loan.minimum":"loan.fixed")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[1-9].*" placeholder=${H.decimal(0)}
                    .value=${this.repayment} @input=${M=>this.repayment=t(M)} /></label>
                <p class="soft small wide">${C("loan.charge_help")}</p>`}`:m}
        <label class="field">${C("loan.from")}
          <input class="input" type="date" .value=${this.from} @input=${M=>this.from=t(M)} /></label>
        <label class="field">${C("loan.until")}
          <input class="input" type="date" min=${this.from||m} .value=${this.until} @input=${M=>this.until=t(M)} /></label>
        <p class="soft small wide">${C("loan.until_help")}</p>
      </div>
      <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${C("common.save")}</button></div>
    </form>`}};F.styles=[f,c`form { display: flex; flex-direction: column; gap: var(--sp-4); }`],s([S({attribute:!1})],F.prototype,"entry",2),s([x()],F.prototype,"contractId",2),s([x()],F.prototype,"type",2),s([x()],F.prototype,"balance",2),s([x()],F.prototype,"date",2),s([x()],F.prototype,"rate",2),s([x()],F.prototype,"rateFrom",2),s([x()],F.prototype,"day",2),s([x()],F.prototype,"limit",2),s([x()],F.prototype,"charge",2),s([x()],F.prototype,"percent",2),s([x()],F.prototype,"repayment",2),s([x()],F.prototype,"from",2),s([x()],F.prototype,"until",2),s([x()],F.prototype,"busy",2);var J2=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(r=>r.toString(16).padStart(2,"0")).join("");var M0=120,L1=class extends O{constructor(){super(...arguments);this.amount="";this.date="";this.note="";this.busy=!1;this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.add=async(C,H)=>{C.preventDefault();let V=$(this.amount);if(!/\d/.test(this.amount)||!V&&this.adding!=="balance")return this.amountInput?.focus();let e={id:J2(),type:this.adding,date:this.date,amount:V,note:this.note.trim()||null};this.busy=!0;let t=await this.store.attempt(()=>this.saveBookings(H.id,i=>[...i,e]),{text:this.t("booking.booked",{text:`${this.t(`loan.${e.type}`)} · ${this.format.money(V)}`}),undo:()=>this.saveBookings(H.id,i=>i.filter(o=>o.id!==e.id))});this.busy=!1,t&&(this.adding=void 0)}}show(C){this.open=C,this.adding=void 0}since(C,H){let V=_(y(H),-11),e=C.map(t=>t.loan.balance_date).reduce((t,i)=>t<i?t:i);return e.slice(0,7)<V?this.t("loan.last_year"):this.t("loan.since",{date:this.format.day(R(e))})}outlook(C,H){let{t:V,format:e}=this;if(H.balance<.005&&H.paidOff)return a`<span class="down">${V("loan.done")}</span>`;if(H.endless)return a`<span class="up">${V("loan.endless")}</span>`;if(H.paidOff){let t=e.month(H.paidOff);return C.loan.type==="credit_line"?a`<span>${V("loan.paid_off_line",{month:t})}</span>`:a`<span>${V("loan.paid_off",{month:t})}${H.finalPayment?`, ${V("loan.final_payment",{amount:e.money(H.finalPayment)})}`:""}</span>`}return a`<span class="up">${V("loan.residual",{amount:e.money(H.residual),month:e.month(H.months.at(-1).key)})}</span>`}direction(C){let{t:H,format:V}=this,e=c5(C);return Math.abs(e)<.005?a`<span class="soft">${H("loan.unchanged")}</span>`:a`<span class=${e>0?"up":"down"}>${e>0?"▲":"▼"} ${H(e>0?"loan.rose":"loan.fell",{amount:V.money(Math.abs(e))})}</span>`}facts(C){let{t:H,format:V}=this,e=(t,i)=>Math.abs(i)<.005?m:a`<dt>${t}</dt><dd class="num">${V.money(i)}</dd>`;return a`<dl class="facts">
      ${e(H("loan.repaid"),-C.repaid)}${e(H("loan.drawn"),C.drawn)}${e(H("loan.opened"),C.opened)}${e(H("loan.adjusted"),C.adjusted)}
      <dt class="sum">${H("loan.change")}</dt><dd class="sum num">${V.money(c5(C))}</dd>
      ${e(H("loan.interest_paid"),C.interest)}
    </dl>`}drawnAgain(C,H){if(C.loan.type!=="credit_line"||H.drawn<.005)return m;let{t:V,format:e}=this,t=H.drawn>=H.repaid;return a`<span class=${t?"up":""}>${V(t?"loan.drawn_all":"loan.drawn_part",{drawn:e.money(H.drawn),repaid:e.money(H.repaid)})}</span>`}summary(C,H,V){let{t:e,format:t}=this,i=h3(H.map(o=>B2(o,V)));return a`<section class="card">
      <h2>${e("loan.total")}</h2>
      <div><p class="hero num">${t.money(H.reduce((o,n)=>o+n.balance,0))}</p><p>${this.direction(i)} <span class="soft">${this.since(C,V)}</span></p></div>
      <fb-debt-chart .months=${S3(C,H,V,M0)} .t=${e} .format=${t}></fb-debt-chart>
      ${this.facts(i)}
    </section>`}row(C,H,V){let{t:e,format:t}=this,i=this.store.data.people.find(n=>n.id===C.person_id),o=B2(H,V);return a`<li><button type="button" class="loan" @click=${()=>this.show({sheet:"detail",id:C.id})}>
      <span class="line"><strong>${C.description}</strong><strong class="num">${t.money(H.balance)}</strong></span>
      <span class="meta soft small">
        <span class="person" style="--person:${U(i?.color??0)}">${i?.name??"—"}</span>
        <span>${e(`loan.${C.loan.type}`)}</span><span>${t.plain(P(C.loan.interest,y(V)))} %</span>
        <span>${e("loan.instalment",{amount:t.money(D(C,y(V)))})}</span>
        ${C.loan.limit?a`<span>${e("loan.available",{amount:t.money(Math.max(0,C.loan.limit-H.balance))})}</span>`:m}
      </span>
      <span class="line small">${this.outlook(C,H)}</span>
      ${C.loan.type==="credit_line"?a`<span class="line small">${this.drawnAgain(C,o)}</span>`:m}
    </button></li>`}startAdding(C){this.adding=C,this.amount="",this.note="",this.date=G(new Date),this.updateComplete.then(()=>this.amountInput?.focus())}saveBookings(C,H){let{loan:V}=x5(this.store.data).find(e=>e.id===C);return this.store.patchContract("monthly_expenses",C,{loan:{...V,bookings:H(V.bookings)}})}drop(C,H){this.store.attempt(()=>this.saveBookings(C.id,V=>V.filter(e=>e.id!==H.id)),{text:this.t("booking.deleted",{text:`${this.t(`loan.${H.type}`)} · ${this.format.money(H.amount)}`}),undo:()=>this.saveBookings(C.id,V=>[...V,H])})}nextPayment(C,H){let V=C.loan.repayment&&[...H.payments].find(([,p])=>p.ahead);if(!V)return m;let[e,{total:t,interest:i}]=V,{t:o,format:n}=this;return a`<div class="group"><h3>${o("loan.next_payment",{month:n.month(e)})}</h3><dl class="facts">
      <dt>${o("loan.repayment")}</dt><dd class="num">${n.money(t-i)}</dd>
      <dt>${o("loan.interest_paid")}</dt><dd class="num">${n.money(i)}</dd>
      <dt class="sum">${o("loan.together")}</dt><dd class="num sum">${n.money(t)}</dd></dl></div>`}detail(C,H){let{t:V,format:e,adding:t}=this,i=r2(C,H),o=B2(i,H),n=_(y(H),M0),p=A=>A.target.value,M=C.loan.type==="credit_line"?["draw","extra","balance"]:["extra","balance"];return a`
      <div><p class="hero num">${e.money(i.balance)}</p><p class="small">${this.outlook(C,i)}</p></div>
      <div class="btn-row">${M.map(A=>a`<button type="button" class="chip" aria-pressed=${A===t} @click=${()=>A===t?this.adding=void 0:this.startAdding(A)}>${V(`loan.add_${A}`)}</button>`)}</div>
      ${t?a`<form @submit=${A=>this.add(A,C)}>
            <p class="soft small">${V(`loan.${t}_help`)}</p>
            <div class="fields">
              <label class="field">${V(t==="balance"?"loan.balance":"field.amount")}
                <input id="loan-amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${e.decimal(0)} .value=${this.amount} @input=${A=>this.amount=p(A)} /></label>
              <label class="field">${V("field.date")}
                <input class="input" type="date" required min=${C.loan.balance_date} .value=${this.date} @input=${A=>this.date=p(A)} /></label>
              <label class="field wide">${V("field.note")}
                <input class="input" maxlength="200" autocomplete="off" .value=${this.note} @input=${A=>this.note=p(A)} /></label>
            </div>
            <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${V("common.save")}</button></div>
          </form>`:m}
      <fb-debt-chart .months=${i.months.filter(A=>A.key<=n)} .t=${V} .format=${e}></fb-debt-chart>
      <div class="group"><h3>${this.since([C],H)}</h3><p class="small">${this.drawnAgain(C,o)}</p>${this.facts(o)}</div>
      ${this.nextPayment(C,i)}
      ${i.payments.size?a`<div class="group"><h3>${V("loan.plan")}</h3><p class="soft small">${V("loan.plan_help")}</p>
        <fb-loan-plan .months=${i.months} .t=${V} .format=${e}></fb-loan-plan></div>`:m}
      ${i.interestAhead>0&&!i.endless?a`<p class="soft small">${V("loan.interest_ahead",{amount:e.money(i.interestAhead)})}</p>`:m}
      ${C.loan.bookings.length?a`<div class="group"><h3>${V("loan.bookings")}</h3><ul class="bookings">${[...C.loan.bookings].reverse().map(A=>a`<li><span>${V(`loan.${A.type}`)} <span class="soft small">${e.day(R(A.date))}${A.note?` · ${A.note}`:""}</span></span>
              <span class="num">${e.money(A.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${V("booking.delete")}: ${V(`loan.${A.type}`)} ${e.money(A.amount)}`} @click=${()=>this.drop(C,A)}>${k(c1)}</button></li>`)}</ul></div>`:m}
      <p class="soft small">${V("loan.estimate")}</p>
      <div class="btn-row">
        <button type="button" class="btn" @click=${()=>this.show({sheet:"edit",id:C.id})}>${V("loan.edit")}</button>
        <button type="button" class="btn btn--quiet" @click=${()=>this.show({sheet:"stop",id:C.id})}>${V("loan.stop")}</button>
      </div>`}sheet(C,H){let{open:V,t:e,store:t,format:i}=this;if(!V)return m;let o="id"in V?C.find(M=>M.id===V.id):void 0;if(V.sheet!=="new"&&!o)return m;let n=async()=>{let{loan:M,amount:A,changes:d}=o,l=u=>t.patchContract("monthly_expenses",o.id,{loan:u,...u?{amount:A,changes:d}:_2(o,H)});await t.attempt(()=>l(null),{text:e("loan.stopped",{name:o.description}),undo:()=>l(M)})&&this.closeSheet()},p=V.sheet==="new"?e("loan.new"):V.sheet==="edit"?e("loan.edit"):V.sheet==="stop"?e("loan.stop"):o.description;return a`<fb-sheet .heading=${p} .closeLabel=${e("common.close")} @closed=${()=>this.open=void 0}>
      ${V.sheet==="detail"?this.detail(o,H):V.sheet==="stop"?a`<p>${e("loan.stop_help",{name:o.description})}</p>
              <div class="btn-row"><button type="button" class="btn btn--danger" @click=${n}>${e("loan.stop")}</button>
                <button type="button" class="btn" @click=${()=>this.show({sheet:"detail",id:o.id})}>${e("common.cancel")}</button></div>`:a`<fb-loan-form .entry=${o} .store=${t} .t=${e} .format=${i}
              @done=${()=>o?this.show({sheet:"detail",id:o.id}):this.closeSheet()}></fb-loan-form>`}
    </fb-sheet>`}render(){let{t:C}=this,H=new Date,V=x5(this.store.data),e=V.map(t=>({r:t,c:r2(t,H)})).sort((t,i)=>i.c.balance-t.c.balance);return a`<div class="stack">
      ${e.length?a`${this.summary(e.map(t=>t.r),e.map(t=>t.c),H)}
            <section class="card loans"><ul>${e.map(({r:t,c:i})=>this.row(t,i,H))}</ul></section>`:a`<section class="card"><h2>${C("loan.empty_title")}</h2><p class="soft">${C("loan.empty")}</p></section>`}
      <button type="button" class="btn add" @click=${()=>this.show({sheet:"new"})}>${k(r1)}${C("loan.new")}</button>
      ${this.sheet(V,H)}
    </div>`}};L1.styles=[f,c`
      :host { display: block; }
      .hero { font-size: 2.25rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; }
      .up { color: var(--danger); font-weight: 600; }
      .down { color: var(--success-color, #2e7d32); font-weight: 600; }
      .facts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .facts dd { text-align: right; }
      .facts .sum { padding-top: var(--sp-1); border-top: 1px solid var(--border); font-weight: 600; }
      .loans { padding: 0 var(--sp-4); gap: 0; }
      .loans li + li { border-top: 1px solid var(--border); }
      .loan { display: grid; gap: 2px; width: 100%; padding: var(--sp-4) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      .line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--sp-3); }
      .line strong:first-child { overflow-wrap: anywhere; }
      .meta { display: flex; flex-wrap: wrap; gap: 0 var(--sp-3); }
      .bookings li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 52px; }
      .bookings li + li { border-top: 1px solid var(--border); }
      form { display: flex; flex-direction: column; gap: var(--sp-4); padding: var(--sp-4); border: 1px solid var(--accent); border-radius: var(--r-field); }
      .add { align-self: flex-start; }
    `],s([x()],L1.prototype,"open",2),s([x()],L1.prototype,"adding",2),s([x()],L1.prototype,"amount",2),s([x()],L1.prototype,"date",2),s([x()],L1.prototype,"note",2),s([x()],L1.prototype,"busy",2),s([u1("#loan-amount")],L1.prototype,"amountInput",2);var C7={people:{title:"count.people",new:"master.new_person"},expense_categories:{title:"master.expense_categories",new:"master.new_category",help:"master.savings_help"},income_categories:{title:"count.income_categories",new:"master.new_category"},payment_methods:{title:"payment.title",new:"payment.new",help:"payment.settings_help"}},Q5=[["Girokonto",null],["American Express","Girokonto"],["PayPal (Amex)","American Express"],["PayPal (Girokonto)","Girokonto"],["Bar",null]],d1=class extends O{constructor(){super(...arguments);this.collection="people";this.deleting=!1;this.target="";this.busy=!1;this.addExamples=()=>this.run(async()=>{for(let[C,H]of Q5)await this.store.saveMaster("payment_methods",{name:C,via:this.store.data.payment_methods.find(V=>V.name===H)?.id??null})})}get items(){return[...this.store.data[this.collection]].sort((C,H)=>C.name.localeCompare(H.name))}usage(C){let H=this.store.data;if(this.collection==="payment_methods")return{expenses:[...p2(H),...H.variable_expenses].filter(t=>t.payment_method_id===C).length,income:0};let V=this.collection==="people"?"person_id":"category_id",e=t=>t.filter(i=>i[V]===C).length;return{expenses:this.collection==="income_categories"?0:e(H.monthly_expenses)+e(H.periodic_expenses)+e(H.variable_expenses),income:this.collection==="expense_categories"?0:e(H.income)}}edit(C){this.open={...C,limitText:C.limit?this.format.decimal(C.limit):""},this.deleting=!1,this.target=""}close(){this.renderRoot.querySelector("fb-sheet")?.close()}async run(C){this.busy=!0;let H=await this.store.attempt(C);this.busy=!1,H&&this.close()}render(){let{t:C}=this,H=C7[this.collection];return a`<section class="card">
      <div class="head"><h2>${C(H.title)}</h2>
        <button type="button" class="btn btn--small" aria-label=${C(H.new)} @click=${()=>this.edit({name:"",is_savings:!1})}>${k(r1)}${C("contract.new")}</button></div>
      <ul>${this.items.map(V=>{let{expenses:e,income:t}=this.usage(V.id);return a`<li><button type="button" class="row" @click=${()=>this.edit(V)}>
          <span>${"color"in V?a`<span class="person" style="--person:${U(V.color)}">${V.name}</span>`:V.name}
            ${"is_savings"in V&&V.is_savings?a`<span class="soft small">· ${C("master.savings")}</span>`:m}
            ${"limit"in V&&V.limit?a`<span class="soft small">· ${C("limit.limit",{amount:this.format.money(V.limit)})}</span>`:m}
            ${"via"in V&&V.via?a`<span class="soft small">· ${C("payment.via",{name:this.items.find(i=>i.id===V.via)?.name??"—"})}</span>`:m}</span>
          <span class="soft small num">${C("master.entries",{n:e+t})}</span>
        </button></li>`})}</ul>
      ${this.collection==="payment_methods"&&!this.items.length?a`<div class="btn-row"><button type="button" class="btn" ?disabled=${this.busy} @click=${this.addExamples}>${C("payment.examples")}</button></div>
            <p class="soft small">${Q5.map(([V])=>V).join(", ")}</p>`:m}
      ${H.help?a`<p class="soft small">${C(H.help)}</p>`:m}
      ${this.open?a`<fb-sheet .heading=${this.deleting?C("master.delete_title",{name:this.open.name}):C(this.open.id?"master.edit":H.new)}
          .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
          ${this.deleting?this.removal(this.open.id):this.form(this.open)}
        </fb-sheet>`:m}
    </section>`}form(C){let{t:H,store:V,collection:e}=this,t=p=>{p.preventDefault();let{id:M,name:A,is_savings:d,limitText:l}=C;this.run(()=>V.saveMaster(e,{...M&&{id:M},name:A.trim(),...e==="expense_categories"&&{is_savings:d,limit:$(l??"")||null},...e==="payment_methods"&&{via:C.via??null,person_id:C.person_id??null}}))},i=(p,M,A,d)=>a`<label class="field">${H(p)}
      <select class="input" @change=${l=>this.open={...C,[M]:l.target.value||null}}>
        <option value="" .selected=${!C[M]}>${H(A)}</option>
        ${d.map(l=>a`<option value=${l.id} .selected=${l.id===C[M]}>${l.name}</option>`)}
      </select></label>`,o=V.data.payment_methods,n=e==="payment_methods"&&!C.id?Q5.filter(([p])=>!o.some(M=>M.name.toLowerCase()===p.toLowerCase())):[];return a`<form @submit=${t}>
      ${n.length?a`<div class="btn-row">${n.map(([p,M])=>a`<button type="button" class="chip" aria-pressed=${C.name===p}
              @click=${()=>this.open={...C,name:p,via:o.find(A=>A.name===M)?.id??null}}>${p}</button>`)}</div>`:m}
      <label class="field">${H("master.name")}
        <input class="input" required maxlength="80" autocomplete="off" pattern=".*\\S.*" autofocus .value=${C.name}
          @input=${p=>this.open={...C,name:p.target.value}} />
      </label>
      ${e==="expense_categories"?a`<label class="field">${H("limit.field")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H("limit.none")} .value=${C.limitText??""}
                @input=${p=>this.open={...C,limitText:p.target.value}} /></label>
            <p class="soft small">${H("limit.help")}</p>
            <label class="check"><input type="checkbox" .checked=${!!C.is_savings}
              @change=${p=>this.open={...C,is_savings:p.target.checked}} />${H("master.is_savings")}</label>`:m}
      ${e==="payment_methods"?a`${i("payment.via_field","via","payment.direct",this.items.filter(p=>!C.id||!h1(o,p.id).includes(C.id)))}
            <p class="soft small">${H("payment.via_help")}</p>
            ${i("payment.owner","person_id","field.none",V.data.people)}`:m}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${H("common.save")}</button>
        ${C.id?a`<button type="button" class="btn btn--quiet" @click=${()=>this.deleting=!0}>${H("master.delete")}</button>`:m}
      </div>
    </form>`}removal(C){let{t:H,store:V,collection:e,target:t}=this,{expenses:i,income:o}=this.usage(C),n=this.items.filter(M=>M.id!==C),p=e==="payment_methods";return e!=="income_categories"&&!p&&!n.length?a`<p>${H("master.last")}</p>`:e==="people"&&i?a`<p>${H("master.person_in_use",{n:i})}</p>`:a`
      ${i?a`<label class="field">${H("master.move",{n:i})}
            <select class="input" @change=${M=>this.target=M.target.value}>
              <option value="">${H(p?"payment.none":"master.choose")}</option>
              ${n.map(M=>a`<option value=${M.id} .selected=${M.id===t}>${M.name}</option>`)}
            </select></label>`:a`<p>${H(o?"master.income_lost":"master.unused",{n:o})}</p>`}
      <div class="btn-row">
        <button type="button" class="btn btn--danger" ?disabled=${this.busy||i>0&&!t&&!p}
          @click=${()=>this.run(()=>V.deleteMaster(e,C,t||null,o>0))}>${H("master.delete")}</button>
        <button type="button" class="btn" @click=${()=>this.deleting=!1}>${H("common.cancel")}</button>
      </div>`}};d1.styles=[f,c`
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      li + li { border-top: 1px solid var(--border); }
      .row { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-2) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
    `],s([S()],d1.prototype,"collection",2),s([x()],d1.prototype,"open",2),s([x()],d1.prototype,"deleting",2),s([x()],d1.prototype,"target",2),s([x()],d1.prototype,"busy",2);var s2=class extends O{step(L){this.store.showMonth(_(this.store.month,L))}render(){let L=this.t;return a`
      <button type="button" class="icon-btn" aria-label=${L("month.previous")} @click=${()=>this.step(-1)}>${k(w5)}</button>
      <button type="button" class="name" title=${L("month.today")} aria-live="polite" @click=${()=>this.store.showMonth(y(new Date))}>
        ${this.format.month(this.store.month)}
      </button>
      <button type="button" class="icon-btn" aria-label=${L("month.next")} @click=${()=>this.step(1)}>${k($5)}</button>
    `}};s2.styles=[f,c`
      :host { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
    `];var v2=class extends O{get month(){return this.store.month}render(){let L=this.store.data,C=R2(L,this.month),H=new Date;return a`<div class="grid">
        <div class="stack">${this.available(L,C,H)}${this.settlement(L,C)}</div>
        <div class="stack">${this.limits(L,H)}${this.specials(L)}${this.comingUp(L,H)}${this.table(L,C)}</div>
      </div>`}available(L,C,H){let{t:V,format:e,month:t}=this,i=e.month(t);if(!C.totalIncome)return a`<section class="card"><h2>${V("left.title",{month:i})}</h2><p class="soft">${V("left.no_income")}</p></section>`;let o=t1(C.budget),n=[["table.income",C.totalIncome],["left.fixed",-(t1(C.ownFixed)+t1(C.ownPeriodic)+C.baseLoad.total)],["left.variable",-(t1(C.ownVariable)+C.consumption.total)],["table.savings",-t1(C.savings)]];return a`<section class="card">
      <h2>${V(t<y(H)?"left.past":"left.title",{month:i})}</h2>
      <p class="transfer__amount num ${o<-.005?"minus":""}">${e.money(o)}</p>
      <div>${L.people.map(p=>a`<p class="line"><span class="person" style="--person:${U(p.color)}">${p.name}</span><span class="num ${C.budget[p.id]<-.005?"minus":""}">${e.money(C.budget[p.id])}</span></p>`)}</div>
      <div class="part soft small">${n.filter(([,p])=>Math.abs(p)>.005).map(([p,M])=>a`<p class="line"><span>${V(p)}</span><span class="num">${e.money(M)}</span></p>`)}</div>
    </section>`}settlement(L,C){let H=this.t,V=L.household.variable_enabled,e=u5(L.people,g3(C.baseLoad.balance,C.consumption.balance)),t=C.baseLoad.total+C.consumption.total<.005;return a`<section class="card">
      <h2>${H("settle.title")}</h2>
      ${!C.totalIncome&&!t?a`<p class="soft">${H("settle.no_income")}</p>`:a`
            ${e.length?e.map(i=>a`<div>
                    <p class="transfer__amount num">${this.format.money(i.amount)}</p>
                    <p>${H("settle.pays",{from:i.from.name,to:i.to.name})}</p>
                  </div>`):a`<p class="even">${k(k5)}${H("settle.even")}</p>`}
            ${this.settlePart(L,"base_load",C.baseLoad.balance)}
            ${V?this.settlePart(L,"consumption",C.consumption.balance):m}
          `}
    </section>`}settlePart(L,C,H){let V=this.t,e=u5(L.people,H),t=L.monthly_settlements.find(p=>p.part===C&&p.month.slice(0,7)===this.month),i=t&&this.format.money(t.amount),o=e.reduce((p,M)=>p+M.amount,0),n=t&&e.length===1&&t.payer_id!==null&&t.payer_id!==e[0].from.id;return a`<div class="part">
      <h3>${V(`settle.${C}`)}</h3>
      ${e.length?e.map(p=>a`<p class="line"><span class="who">${p.from.name} ${k(g5)} ${p.to.name}</span>
              <span class="num">${this.format.money(p.amount)}</span></p>`):a`<p>${V("settle.even")}</p>`}
      <p class="soft small">
        ${t?t.settled_at?V("settle.done",{date:this.format.day(new Date(t.settled_at)),amount:i}):V("settle.done_undated",{amount:i}):V(C==="consumption"&&this.month===y(new Date)?"settle.running":"settle.open")}
        ${t&&(n||Math.abs(t.amount-o)>.005)?a`<strong>${V("settle.changed")}</strong>`:m}
      </p>
      <button type="button" class="btn btn--small" @click=${()=>this.toggle(C,e,!!t)}>
        ${V(t?"settle.unmark":"settle.mark")}
      </button>
    </div>`}toggle(L,C,H){let{store:V,month:e}=this,t=C.length===1?C[0]:void 0,i=Math.round(C.reduce((o,n)=>o+n.amount,0)*100)/100;V.attempt(()=>H?V.unsettle(e,L):V.settle(e,L,i,t?.from.id??null,t?.to.id??null))}limits(L,C){let{t:H,format:V}=this,e=E2(L,this.month);if(!e.length)return m;let t=T3(this.month,C);return a`<section class="card">
      <div><h2>${H("limit.title")}</h2>${t?a`<p class="soft small">${H(t===1?"limit.last_day":"limit.days",{n:t})}</p>`:m}</div>
      ${e.map(i=>N2(i,H,V))}
    </section>`}specials(L){let{t:C,format:H}=this,V=[...L.monthly_expenses,...L.periodic_expenses].flatMap(e=>e.specials.filter(t=>t.date.startsWith(this.month)).map(t=>({r:e,s:t})));return V.length?a`<section class="card">
      <h2>${C("special.title")}</h2>
      ${V.map(({r:e,s:t})=>a`<p class="line"><span>${e.description} <span class="soft small">${t.note??C(t.amount<0?"special.refund":"special.cost")}, ${H.day(R(t.date))}</span></span><span class="num">${H.money(t.amount)}</span></p>`)}
    </section>`:m}comingUp(L,C){let H=this.t,V=O3(L,C),e=b3(L,C);return!V.length&&!e.length?m:a`<section class="card">
      ${V.length?a`<div class="coming">${k(P5)}
            <div>
              <h3>${H("coming.deadlines")}</h3>
              ${V.map(t=>a`<p class="line"><span>${t.expense.description}</span>
                  <span class="num ${k2(t.deadline,C)<=7?"minus":"soft"}">${H("coming.until",{date:this.format.day(t.deadline)})}</span></p>`)}
            </div>
          </div>`:m}
      ${e.length?a`<div class="coming">${k(b5)}
            <div>
              <h3>${H("coming.payments")}</h3>
              ${e.map(t=>a`<p class="line"><span>${t.expense.description} <span class="soft small">${this.format.day(t.date)}</span></span>
                  <span class="num">${this.format.money(t.amount)}</span></p>`)}
            </div>
          </div>`:m}
    </section>`}table(L,C){let H=this.t,V=L.people,e=[["table.own_fixed",C.ownFixed],["table.own_periodic",C.ownPeriodic],["table.own_variable",C.ownVariable],["table.shared_fixed",C.sharedFixed],["table.shared_periodic",C.sharedPeriodic],["table.shared_variable",C.sharedVariable],["table.balance_base",C.baseLoad.balance],["table.balance_variable",C.consumption.balance],["table.savings",C.savings]],t=(o,n)=>a`<td class="num ${n&&o<-.005?"minus":""}">${this.format.money(o)}</td>`,i=(o,n,p=!1)=>a`<tr class=${p?"sum":""}>
      <th scope="row">${H(o)}</th>
      ${V.map(M=>t(n[M.id],p))}${t(t1(n),p)}
    </tr>`;return a`<details class="card all">
      <summary>${H("table.title")}</summary>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${H("table.position")}</th>
            ${V.map(o=>a`<th scope="col">${o.name}</th>`)}<th scope="col">${H("common.total")}</th></tr></thead>
          <tbody>
            ${i("table.income",C.income,!0)}
            <tr><th scope="row">${H("table.share")}</th>
              ${V.map(o=>a`<td class="num">${this.format.percent(C.share[o.id])}</td>`)}<td></td></tr>
            ${e.filter(([,o])=>V.some(n=>Math.abs(o[n.id])>.005)).map(([o,n])=>i(o,n))}
            ${i("table.expenses",C.expenses,!0)}
            ${i("table.budget",C.budget,!0)}
          </tbody>
        </table>
      </div>
    </details>`}};v2.styles=[f,D2,c`
      :host { display: block; container-type: inline-size; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 820px) { .grid { grid-template-columns: 1fr 1fr; } }

      .transfer__amount { font-size: 2.25rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; }
      .even { display: flex; align-items: center; gap: var(--sp-2); font-size: var(--fs-large); font-weight: 600; }
      .even svg { width: 26px; height: 26px; color: var(--success-color, #2e7d32); }
      .part { display: grid; gap: 2px; padding-top: var(--sp-4); border-top: 1px solid var(--border); }
      .part .btn { justify-self: start; margin-top: var(--sp-2); }
      .line { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .who { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 0 var(--sp-1); }
      .who svg { width: 16px; height: 16px; color: var(--ink-soft); }

      .coming { display: flex; gap: var(--sp-3); }
      .coming > svg { flex: none; width: 24px; height: 24px; color: var(--accent); }
      .coming > div { flex: 1; min-width: 0; }

      .all summary { font-size: var(--fs-large); font-weight: 600; cursor: pointer; }
      .table-wrap { overflow-x: auto; }
      table { width: 100%; border-collapse: collapse; }
      th, td { padding: var(--sp-2) 0 var(--sp-2) var(--sp-4); border-bottom: 1px solid var(--border); text-align: right; }
      th:first-child, td:first-child { padding-left: 0; text-align: left; font-weight: 400; }
      thead th { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
      tr.sum > * { font-weight: 600; }
      tr:last-child > * { border-bottom: 0; }
      .minus { color: var(--danger); }
      @container (max-width: 480px) {
        .card { padding: var(--sp-4); }
        th, td { padding-left: var(--sp-2); font-size: var(--fs-small); }
        th:first-child { hyphens: auto; }
      }
    `];var H7=[7,14,30,60],_1=class extends O{constructor(){super(...arguments);this.busy=!1}connectedCallback(){super.connectedCallback(),this.load()}load(){return this.store.attempt(async()=>this.value=await this.store.reminders())}async save(C){let H={...this.value,...C};this.value=H,await this.store.attempt(()=>this.store.setReminders(H.recipients,H.days))||await this.load()}async test(){this.busy=!0,await this.store.attempt(()=>this.store.testReminders(),{text:this.t("remind.sent")}),this.busy=!1}render(){let{t:C,value:H}=this;if(!H)return m;let{recipients:V,days:e,options:t}=H,i=(o,n)=>this.save({recipients:n?[...V,o]:V.filter(p=>p!==o)});return a`<section class="card">
      <h2>${C("remind.title")}</h2>
      <p class="soft">${C("remind.text")}</p>
      ${t.length?a`<div class="group" role="group" aria-labelledby="who"><span class="label" id="who">${C("remind.recipients")}</span>
            ${t.map(o=>a`<label class="check"><input type="checkbox" .checked=${q(V.includes(o.action))}
                @change=${n=>i(o.action,n.target.checked)} />${o.name}</label>`)}</div>`:a`<p>${C("remind.none")}</p>`}
      ${V.length?a`<label class="field">${C("remind.days")}
              <select class="input" @change=${o=>this.save({days:+o.target.value})}>
                ${H7.map(o=>a`<option value=${o} .selected=${o===e}>${C("notice.days",{n:o})}</option>`)}
              </select></label>
            <button type="button" class="btn" ?disabled=${this.busy} @click=${this.test}>${C("remind.test")}</button>`:m}
    </section>`}};_1.styles=[f,c`
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; cursor: pointer; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
      .btn { align-self: flex-start; }
    `],s([x()],_1.prototype,"value",2),s([x()],_1.prototype,"busy",2);var i0=(r,L)=>{let C=L?";":",",H=V=>V===null?"":typeof V=="number"?L?String(V).replace(".",","):String(V):/[";,\r\n]/.test(V)?`"${V.replaceAll('"','""')}"`:V;return"\uFEFF"+r.map(V=>V.map(H).join(C)).join(`\r
`)},o0=(r,L,C,H)=>{let V=(d,l)=>d.find(u=>u.id===l)?.name??"",e=d=>V(r.people,d),t=d=>V(r.expense_categories,d),i=(...d)=>d.map(l=>C(`csv.${l}`)),o=d=>Math.round(d*100)/100;if(L==="income")return[i("month","person","category","amount"),...[...r.income].sort((d,l)=>d.month.localeCompare(l.month)).map(d=>[d.month.slice(0,7),e(d.person_id),V(r.income_categories,d.category_id),d.amount])];if(L==="specials")return[i("date","description","category","person","kind","amount","note"),...[...r.monthly_expenses,...r.periodic_expenses].flatMap(d=>d.specials.map(l=>({r:d,s:l}))).sort((d,l)=>d.s.date.localeCompare(l.s.date)).map(({r:d,s:l})=>[l.date,d.description,t(d.category_id),e(d.person_id),C(`kind.${d.kind}`),l.amount,l.note])];if(L==="bookings")return[i("date","category","place","person","kind","amount","note","payment"),...[...r.variable_expenses].sort((d,l)=>d.date.localeCompare(l.date)).map(d=>[d.date,t(d.category_id),d.place,e(d.person_id),C(`kind.${d.kind}`),d.amount,d.note,V(r.payment_methods,d.payment_method_id??"")||null])];let n=d=>D(d,y(H)),p=d=>[d.description,t(d.category_id),e(d.person_id),C(`kind.${d.kind}`),n(d)],M=d=>[d.amount.toFixed(2),...d.changes.map(l=>`${l.from.slice(0,7)}: ${l.amount.toFixed(2)}`)].join(", "),A=d=>[d.valid_from,d.valid_until,d.notice_period_days,d.renewal_date,d.changes.length?M(d):null,V(r.payment_methods,d.payment_method_id??"")||null];return[i("type","description","category","person","kind","amount","interval","due","per_month","valid_from","valid_until","notice","renewal","changes","payment"),...r.monthly_expenses.map(d=>[C("csv.monthly"),...p(d),1,null,n(d),...A(d)]),...r.periodic_expenses.map(d=>[C("csv.periodic"),...p(d),d.interval_months,G(v1(d,H)),o(n(d)/d.interval_months),...A(d)])]};async function K5(r,L,C){let H=new File([L],r,{type:C});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[H]}))try{await navigator.share({files:[H]});return}catch(t){if(t instanceof DOMException&&t.name==="AbortError")return}let V=URL.createObjectURL(H),e=Object.assign(document.createElement("a"),{href:V,download:r});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(V),6e4)}var V7=["people","expense_categories","income_categories","payment_methods"],L7=["expenses","specials","bookings","income"],x2=class extends O{set(L){this.store.attempt(()=>this.store.setHousehold(L)).then(()=>this.requestUpdate())}household(){let{t:L}=this,{name:C,mode:H,variable_enabled:V}=this.store.data.household,e=t=>a`<label class="option">
      <input type="radio" name="mode" .checked=${q(H===t)} @change=${()=>this.set({mode:t})} />
      <span>${L(`settings.${t}`)}</span><span class="soft small">${L(`settings.${t}_help`)}</span>
    </label>`;return a`<section class="card">
      <h2>${L("settings.household")}</h2>
      <label class="field">${L("master.name")}
        <input class="input" maxlength="80" autocomplete="off" .value=${q(C)}
          @change=${t=>{let i=t.target;i.value.trim()?this.set({name:i.value.trim()}):i.value=C}} />
      </label>
      <div class="group" role="radiogroup" aria-labelledby="mode"><span class="label" id="mode">${L("settings.mode")}</span>${e("accrual")}${e("cash")}</div>
      <label class="option">
        <input type="checkbox" .checked=${q(V)} @change=${t=>this.set({variable_enabled:t.target.checked})} />
        <span><strong>${L("settings.variable")}</strong></span><span class="soft small">${L("settings.variable_help")}</span>
      </label>
    </section>`}exports(){let{t:L,store:C}=this,H=C.data,V=G(new Date),e=()=>K5(`familienbudget-${V}.json`,JSON.stringify({format:2,created_at:new Date().toISOString(),...H},null,2),"application/json"),t=o=>K5(`familienbudget-${L(`csv.file_${o}`)}-${V}.csv`,i0(o0(H,o,n=>L(n),new Date),L("csv.german")==="1"),"text/csv"),i=(o,n)=>a`<button type="button" class="btn" @click=${n}>${k(B5)}${o}</button>`;return a`
      <section class="card">
        <h2>${L("export.title")}</h2>
        <p class="soft">${L("export.text")}</p>
        <div class="btn-row">${i(L("export.button"),e)}</div>
      </section>
      <section class="card">
        <h2>${L("csv.title")}</h2>
        <p class="soft">${L("csv.text")}</p>
        <div class="btn-row">${L7.filter(o=>(o!=="bookings"||H.variable_expenses.length)&&(o!=="specials"||[...H.monthly_expenses,...H.periodic_expenses].some(n=>n.specials.length))).map(o=>i(L(`csv.${o}`),()=>t(o)))}</div>
      </section>`}render(){let{store:L,t:C,format:H}=this;return a`<div class="stack">
      <h1>${C("tab.settings")}</h1>
      ${this.household()}
      ${V7.map(V=>a`<fb-master-list .collection=${V} .store=${L} .t=${C} .format=${H}></fb-master-list>`)}
      <fb-reminder-settings .store=${L} .t=${C} .format=${H}></fb-reminder-settings>
      ${this.exports()}
      <fb-import-card replace .store=${L} .t=${C} .format=${H}></fb-import-card>
    </div>`}};x2.styles=[f,c`
      .option { display: grid; grid-template-columns: auto 1fr; gap: 0 var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { grid-column: 2; }
    `];var e7=10,S1=class extends O{constructor(){super(...arguments);this.names=["",""];this.error="";this.busy=!1;this.submit=async C=>{C.preventDefault(),this.busy=!0,this.error="";try{await this.store.start(this.names.map(H=>H.trim()).filter(Boolean))}catch(H){this.error=j1(H)}this.busy=!1}}render(){let C=this.t;return a`<div class="stack">
      <h1>${C("setup.title")}</h1>
      <p class="soft">${C("setup.text")}</p>
      <fb-import-card .store=${this.store} .t=${C} .format=${this.format}></fb-import-card>
      <section class="card">
        <h2>${C("setup.fresh")}</h2>
        <p class="soft">${C("setup.fresh_text")}</p>
        <form @submit=${this.submit}>
          ${this.names.map((H,V)=>a`<label class="field">${C("setup.person",{n:V+1})}
              <input class="input" maxlength="80" autocomplete="off" .value=${H}
                @input=${e=>this.names=this.names.with(V,e.target.value)} />
            </label>`)}
          <button type="button" class="btn" ?disabled=${this.names.length>=e7} @click=${()=>this.names=[...this.names,""]}>
            ${k(r1)}${C("setup.add_person")}
          </button>
          ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:m}
          <button class="btn btn--primary" ?disabled=${this.busy||!this.names.some(H=>H.trim())}>${C("setup.start")}</button>
        </form>
      </section>
    </div>`}};S1.styles=[f,c`form { display: contents; } .btn { align-self: flex-start; }`],s([x()],S1.prototype,"names",2),s([x()],S1.prototype,"error",2),s([x()],S1.prototype,"busy",2);var f1=class extends E{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return a`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${k(n2)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};f1.styles=[f,c`
      .sheet {
        width: min(100%, 560px);
        max-width: 100%;
        max-height: 92dvh;
        margin: auto auto 0;
        padding: 0;
        border: var(--stroke) solid var(--border);
        border-bottom: 0;
        border-radius: 24px 24px 0 0;
        background: var(--surface);
        color: var(--ink);
      }
      .sheet::backdrop { background: rgb(0 0 0 / 0.4); }
      .sheet[open] { animation: sheet-in 220ms cubic-bezier(0.2, 0.9, 0.3, 1.1); }
      .body {
        display: flex;
        flex-direction: column;
        gap: var(--sp-4);
        padding: var(--sp-5) var(--sp-4) calc(env(safe-area-inset-bottom) + var(--sp-5));
      }
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .head h2 { font-size: var(--fs-title); font-weight: 600; }
      @media (min-width: 600px) {
        .sheet { margin: auto; border-bottom: var(--stroke) solid var(--border); border-radius: 24px; }
      }
    `],s([S()],f1.prototype,"heading",2),s([S({attribute:"close-label"})],f1.prototype,"closeLabel",2),s([u1("dialog")],f1.prototype,"dialog",2);var H1=class extends O{constructor(){super(...arguments);this.type="monthly_expenses";this.contractId="";this.amount="";this.refund=!1;this.date=G(new Date);this.note="";this.busy=!1;this.add=async C=>{C.preventDefault();let H=$(this.amount);if(!H||!this.date)return this.amountInput.focus();let V=this.contract.specials,e={id:J2(),date:this.date,amount:this.refund?-H:H,note:this.note.trim()||null};this.busy=!0;let t=await this.store.attempt(()=>this.save([...V,e]),{text:this.t("booking.booked",{text:this.format.money(e.amount)}),undo:()=>this.save(this.contract.specials.filter(i=>i.id!==e.id))});this.busy=!1,t&&(this.amount="",this.note="")}}get contract(){return this.store.data[this.type].find(C=>C.id===this.contractId)}save(C){return this.store.patchContract(this.type,this.contractId,{specials:C})}drop(C){this.store.attempt(()=>this.save(this.contract.specials.filter(H=>H.id!==C.id)),{text:this.t("booking.deleted",{text:this.format.money(C.amount)}),undo:()=>this.save([...this.contract.specials,C])})}render(){let{t:C,format:H,contract:V}=this;if(!V)return m;let e=t=>t.target.value;return a`<div class="stack">
      <p class="soft">${C("special.help")}</p>
      <form @submit=${this.add}>
        <div class="chips" role="group" aria-label=${C("field.kind")}>
          <button type="button" class="chip" aria-pressed=${!this.refund} @click=${()=>this.refund=!1}>${C("special.cost")}</button>
          <button type="button" class="chip" aria-pressed=${this.refund} @click=${()=>this.refund=!0}>${C("special.refund")}</button>
        </div>
        <div class="fields">
          <label class="field">${C("field.amount")}
            <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)}
              .value=${this.amount} @input=${t=>this.amount=e(t)} /></label>
          <label class="field">${C("field.date")}
            <input class="input" type="date" required .value=${this.date} @input=${t=>this.date=e(t)} /></label>
          <label class="field wide">${C("field.note")}
            <input class="input" maxlength="200" autocomplete="off" placeholder=${C("special.note_example")} .value=${this.note} @input=${t=>this.note=e(t)} /></label>
        </div>
        <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${C("special.add")}</button></div>
      </form>
      ${V.specials.length?a`<ul>${[...V.specials].reverse().map(t=>a`<li><span>${t.note??C(t.amount<0?"special.refund":"special.cost")} <span class="soft small">${H.day(R(t.date))}</span></span>
              <span class="num">${H.money(t.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${C("booking.delete")}: ${H.money(t.amount)}, ${H.day(R(t.date))}`} @click=${()=>this.drop(t)}>${k(c1)}</button></li>`)}</ul>`:m}
    </div>`}};H1.styles=[f,c`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 52px; }
      li + li { border-top: 1px solid var(--border); }
      li span:first-child { overflow-wrap: anywhere; }
      .stack { gap: var(--sp-5); }
    `],s([S()],H1.prototype,"type",2),s([S()],H1.prototype,"contractId",2),s([x()],H1.prototype,"amount",2),s([x()],H1.prototype,"refund",2),s([x()],H1.prototype,"date",2),s([x()],H1.prototype,"note",2),s([x()],H1.prototype,"busy",2),s([u1("#amount")],H1.prototype,"amountInput",2);var t7={type:"",person:"",kind:""},r7={monthly:"monthly_expenses",periodic:"periodic_expenses",variable:"variable_expenses"},q1=class extends O{constructor(){super(...arguments);this.filter=t7}get filtered(){return!!(this.filter.type||this.filter.person||this.filter.kind)}filters(){let{t:C,filter:H}=this,{people:V,household:e}=this.store.data,t=(i,o,n)=>a`<label class="field small">${C(i)}
      <select class="input" @change=${p=>this.filter={...H,[o]:p.target.value}}>
        ${[["",C("common.all")],...n].map(([p,M])=>a`<option value=${p} .selected=${p===H[o]}>${M}</option>`)}
      </select>
    </label>`;return a`<div class="filters">
      ${t("expenses.segments","type",[["monthly",C("expenses.monthly")],["periodic",C("expenses.periodic")],...e.variable_enabled?[["variable",C("expenses.variable")]]:[]])}
      ${t("field.contract_payer","person",V.map(i=>[i.id,i.name]))}
      ${t("field.kind","kind",[["shared",C("kind.shared")],["own",C("kind.own")]])}
    </div>`}legend(){return a`<div class="legend small">${this.store.data.people.map(C=>a`<span class="person" style="--person:${U(C.color)}">${C.name}</span>`)}</div>`}bars(C,H,V){let{format:e}=this,t=this.store.data.people,i=C.reduce((n,p)=>n+p.total,0),o=Math.max(...C.map(n=>n.total));return a`<div class="bars">
      ${C.map(n=>a`<details>
          <summary>
            <span class="head"><span>${n.name}</span><strong class="num">${e.money(n.total)}</strong></span>
            <span class="bar" style="width:${n.total/o*100}%" aria-hidden="true">
              ${t.filter(p=>n.people[p.id]>0).map(p=>a`<i style="flex:${n.people[p.id]};--person:${U(p.color)}"></i>`)}
            </span>
            <span class="head soft small">${H(n,i)}</span>
          </summary>
          <div class="detail">
            ${t.map(p=>a`<p class="line small"><span class="person" style="--person:${U(p.color)}">${p.name}</span><span class="num">${e.money(n.people[p.id]??0)}</span></p>`)}
            ${V?.(n)??m}
          </div>
        </details>`)}
      <p class="line total" style="padding-top:var(--sp-3)"><span>${this.t("common.total")}</span><span class="num">${e.money(i)}</span></p>
    </div>`}comparison(C){let{t:H,format:V}=this,e=this.store.data.expense_categories.find(o=>o.id===C.id)?.limit;if(e&&!this.filtered){let o=C.total-e;return a`<span class=${o>.005?"up":""}>${o>.005?H("limit.over",{amount:V.money(o)}):H("limit.limit",{amount:V.money(e)})}</span>`}if(C.average<.005)return m;let t=C.total-C.average,i=Math.abs(t)>C.average*.15&&Math.abs(t)>5;return a`<span>${H("stats.average",{amount:V.money(C.average)})}
      ${i?a`<span class=${t>0?"up":"down"}>${t>0?"▲":"▼"} ${V.money(Math.abs(t))}</span>`:m}</span>`}show(C){let H={category:C.id,segment:r7[this.filter.type||C.mainType]};this.dispatchEvent(new CustomEvent("show-category",{detail:H}))}render(){let{t:C,format:H,store:V,filter:e}=this,t=V.data,i=H.month(V.month),{year:o}=W(`${V.month}-01`),n=w3(t,V.month,e),p=$3(t,V.month,e,C("stats.no_place"),C("stats.other_places")),M=d=>(l,u)=>a`<span>${C(d,{percent:H.percent(l.total/u)})}</span>`,A=a`<p class="soft">${C(this.filtered?"expenses.no_match":"expenses.empty")}</p>`;return a`<div class="stack">
      ${this.filters()}
      <div class="grid">
        <section class="card">
          <h2>${C("stats.categories",{month:i})}</h2>
          ${n.length?a`${this.legend()}
                ${this.bars(n,(d,l)=>a`${M("stats.share")(d,l)}${this.comparison(d)}`,d=>a`<button type="button" class="btn btn--small" @click=${()=>this.show(d)}>${C("stats.show_entries")}</button>`)}
                ${t.household.mode==="cash"?a`<p class="soft small">${C("stats.accrual_note")}</p>`:m}`:A}
        </section>
        <div class="stack">
          <section class="card">
            <h2>${C(this.filtered?"stats.year_filtered":"stats.year",{year:o})}</h2>
            <fb-year-chart .months=${P3(t,o,e)} .month=${V.month} .t=${C} .format=${H}></fb-year-chart>
            ${this.filtered?a`<p class="soft small">${C("stats.filter_note")}</p>`:m}
          </section>
          ${t.household.variable_enabled&&(!e.type||e.type==="variable")?a`<section class="card">
                <h2>${C("stats.places",{month:i})}</h2>
                ${p.length?a`${this.legend()}${this.bars(p,M("stats.share_variable"))}`:A}
              </section>`:m}
        </div>
      </div>
    </div>`}};q1.styles=[f,c`
      :host { display: block; container-type: inline-size; }
      .filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: var(--sp-3); }
      .filters .input { padding-left: var(--sp-2); padding-right: 30px; background-position: right 6px center; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 860px) { .grid { grid-template-columns: 1fr 1fr; } }
      .legend { display: flex; flex-wrap: wrap; gap: var(--sp-1) var(--sp-4); }
      .bars { display: flex; flex-direction: column; }
      .bars > * + * { border-top: 1px solid var(--border); }
      summary { display: block; padding: var(--sp-3) 0; cursor: pointer; }
      summary::-webkit-details-marker { display: none; }
      .head { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .head span:first-child { min-width: 0; overflow-wrap: anywhere; }
      .bar { display: flex; gap: 2px; height: 12px; margin: var(--sp-1) 0; }
      .bar i { min-width: 2px; background: var(--person); }
      .bar i:last-child { border-radius: 0 4px 4px 0; }
      .detail { padding-bottom: var(--sp-3); }
      .detail .btn { margin-top: var(--sp-2); }
      .line { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .up { color: var(--danger); font-weight: 600; }
      .down { color: var(--success-color, #2e7d32); font-weight: 600; }
    `],s([x()],q1.prototype,"filter",2);T("fb-sheet",f1);T("fb-month-nav",s2);T("fb-booking-form",i1);T("fb-contract-form",V1);T("fb-specials-editor",H1);T("fb-debt-chart",o1);T("fb-accounts-view",Y);T("fb-loan-plan",a1);T("fb-loan-form",F);T("fb-loans-view",L1);T("fb-expenses-view",n1);T("fb-income-view",l2);T("fb-import-card",A1);T("fb-setup-view",S1);T("fb-overview-view",v2);T("fb-master-list",d1);T("fb-reminder-settings",_1);T("fb-settings-view",x2);T("fb-year-chart",M1);T("fb-stats-view",q1);T("family-budget-panel",C1);console.info("Familienbudget 0.10.1");
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
