/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var I5=Object.defineProperty;var U5=Object.getOwnPropertyDescriptor;var l=(e,V,C,H)=>{for(var L=H>1?void 0:H?U5(V,C):V,M=e.length-1,r;M>=0;M--)(r=e[M])&&(L=(H?r(V,C,L):r(L))||L);return H&&L&&I5(V,C,L),L};var b=(e,V)=>{customElements.get(e)||customElements.define(e,V)};var _1=globalThis,D1=_1.ShadowRoot&&(_1.ShadyCSS===void 0||_1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,M2=Symbol(),Q2=new WeakMap,Z1=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==M2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(D1&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=Q2.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&Q2.set(C,V))}return V}toString(){return this.cssText}},z2=e=>new Z1(typeof e=="string"?e:e+"",void 0,M2),Z=(e,...V)=>{let C=e.length===1?e[0]:V.reduce((H,L,M)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+e[M+1],e[0]);return new Z1(C,e,M2)},K2=(e,V)=>{if(D1)e.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),L=_1.litNonce;L!==void 0&&H.setAttribute("nonce",L),H.textContent=C.cssText,e.appendChild(H)}},e2=D1?e=>e:e=>e instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return z2(C)})(e):e;var{is:G5,defineProperty:Q5,getOwnPropertyDescriptor:z5,getOwnPropertyNames:K5,getOwnPropertySymbols:q5,getPrototypeOf:j5}=Object,N1=globalThis,q2=N1.trustedTypes,X5=q2?q2.emptyScript:"",Y5=N1.reactiveElementPolyfillSupport,c1=(e,V)=>e,u1={toAttribute(e,V){switch(V){case Boolean:e=e?X5:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,V){let C=e;switch(V){case Boolean:C=e!==null;break;case Number:C=e===null?null:Number(e);break;case Object:case Array:try{C=JSON.parse(e)}catch{C=null}}return C}},W1=(e,V)=>!G5(e,V),j2={attribute:!0,type:String,converter:u1,reflect:!1,useDefault:!1,hasChanged:W1};Symbol.metadata??=Symbol("metadata"),N1.litPropertyMetadata??=new WeakMap;var z=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=j2){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),L=this.getPropertyDescriptor(V,H,C);L!==void 0&&Q5(this.prototype,V,L)}}static getPropertyDescriptor(V,C,H){let{get:L,set:M}=z5(this.prototype,V)??{get(){return this[C]},set(r){this[C]=r}};return{get:L,set(r){let t=L?.call(this);M?.call(this,r),this.requestUpdate(V,t,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??j2}static _$Ei(){if(this.hasOwnProperty(c1("elementProperties")))return;let V=j5(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(c1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(c1("properties"))){let C=this.properties,H=[...K5(C),...q5(C)];for(let L of H)this.createProperty(L,C[L])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,L]of C)this.elementProperties.set(H,L)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let L=this._$Eu(C,H);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let L of H)C.unshift(e2(L))}else V!==void 0&&C.push(e2(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return K2(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),L=this.constructor._$Eu(V,H);if(L!==void 0&&H.reflect===!0){let M=(H.converter?.toAttribute!==void 0?H.converter:u1).toAttribute(C,H.type);this._$Em=V,M==null?this.removeAttribute(L):this.setAttribute(L,M),this._$Em=null}}_$AK(V,C){let H=this.constructor,L=H._$Eh.get(V);if(L!==void 0&&this._$Em!==L){let M=H.getPropertyOptions(L),r=typeof M.converter=="function"?{fromAttribute:M.converter}:M.converter?.fromAttribute!==void 0?M.converter:u1;this._$Em=L;let t=r.fromAttribute(C,M.type);this[L]=t??this._$Ej?.get(L)??t,this._$Em=null}}requestUpdate(V,C,H,L=!1,M){if(V!==void 0){let r=this.constructor;if(L===!1&&(M=this[V]),H??=r.getPropertyOptions(V),!((H.hasChanged??W1)(M,C)||H.useDefault&&H.reflect&&M===this._$Ej?.get(V)&&!this.hasAttribute(r._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:L,wrapped:M},r){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,r??C??this[V]),M!==!0||r!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),L===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,M]of this._$Ep)this[L]=M;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[L,M]of H){let{wrapped:r}=M,t=this[L];r!==!0||this._$AL.has(L)||t===void 0||this.C(L,void 0,M,t)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};z.elementStyles=[],z.shadowRootOptions={mode:"open"},z[c1("elementProperties")]=new Map,z[c1("finalized")]=new Map,Y5?.({ReactiveElement:z}),(N1.reactiveElementVersions??=[]).push("2.1.2");var t2=globalThis,X2=e=>e,I1=t2.trustedTypes,Y2=I1?I1.createPolicy("lit-html",{createHTML:e=>e}):void 0,i2="$lit$",K=`lit$${Math.random().toFixed(9).slice(2)}$`,o2="?"+K,J5=`<${o2}>`,M1=document,h1=()=>M1.createComment(""),g1=e=>e===null||typeof e!="object"&&typeof e!="function",a2=Array.isArray,M5=e=>a2(e)||typeof e?.[Symbol.iterator]=="function",r2=`[ 	
\f\r]`,S1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,J2=/-->/g,C5=/>/g,V1=RegExp(`>|${r2}(?:([^\\s"'>=/]+)(${r2}*=${r2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),H5=/'/g,V5=/"/g,e5=/^(?:script|style|textarea|title)$/i,A2=e=>(V,...C)=>({_$litType$:e,strings:V,values:C}),i=A2(1),t1=A2(2),F3=A2(3),B=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),L5=new WeakMap,L1=M1.createTreeWalker(M1,129);function r5(e,V){if(!a2(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Y2!==void 0?Y2.createHTML(V):V}var t5=(e,V)=>{let C=e.length-1,H=[],L,M=V===2?"<svg>":V===3?"<math>":"",r=S1;for(let t=0;t<C;t++){let o=e[t],A,n,a=-1,m=0;for(;m<o.length&&(r.lastIndex=m,n=r.exec(o),n!==null);)m=r.lastIndex,r===S1?n[1]==="!--"?r=J2:n[1]!==void 0?r=C5:n[2]!==void 0?(e5.test(n[2])&&(L=RegExp("</"+n[2],"g")),r=V1):n[3]!==void 0&&(r=V1):r===V1?n[0]===">"?(r=L??S1,a=-1):n[1]===void 0?a=-2:(a=r.lastIndex-n[2].length,A=n[1],r=n[3]===void 0?V1:n[3]==='"'?V5:H5):r===V5||r===H5?r=V1:r===J2||r===C5?r=S1:(r=V1,L=void 0);let d=r===V1&&e[t+1].startsWith("/>")?" ":"";M+=r===S1?o+J5:a>=0?(H.push(A),o.slice(0,a)+i2+o.slice(a)+K+d):o+K+(a===-2?t:d)}return[r5(e,M+(e[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},f1=class e{constructor({strings:V,_$litType$:C},H){let L;this.parts=[];let M=0,r=0,t=V.length-1,o=this.parts,[A,n]=t5(V,C);if(this.el=e.createElement(A,H),L1.currentNode=this.el.content,C===2||C===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(L=L1.nextNode())!==null&&o.length<t;){if(L.nodeType===1){if(L.hasAttributes())for(let a of L.getAttributeNames())if(a.endsWith(i2)){let m=n[r++],d=L.getAttribute(a).split(K),v=/([.?@])?(.*)/.exec(m);o.push({type:1,index:M,name:v[2],strings:d,ctor:v[1]==="."?G1:v[1]==="?"?Q1:v[1]==="@"?z1:r1}),L.removeAttribute(a)}else a.startsWith(K)&&(o.push({type:6,index:M}),L.removeAttribute(a));if(e5.test(L.tagName)){let a=L.textContent.split(K),m=a.length-1;if(m>0){L.textContent=I1?I1.emptyScript:"";for(let d=0;d<m;d++)L.append(a[d],h1()),L1.nextNode(),o.push({type:2,index:++M});L.append(a[m],h1())}}}else if(L.nodeType===8)if(L.data===o2)o.push({type:2,index:M});else{let a=-1;for(;(a=L.data.indexOf(K,a+1))!==-1;)o.push({type:7,index:M}),a+=K.length-1}M++}}static createElement(V,C){let H=M1.createElement("template");return H.innerHTML=V,H}};function e1(e,V,C=e,H){if(V===B)return V;let L=H!==void 0?C._$Co?.[H]:C._$Cl,M=g1(V)?void 0:V._$litDirective$;return L?.constructor!==M&&(L?._$AO?.(!1),M===void 0?L=void 0:(L=new M(e),L._$AT(e,C,H)),H!==void 0?(C._$Co??=[])[H]=L:C._$Cl=L),L!==void 0&&(V=e1(e,L._$AS(e,V.values),L,H)),V}var U1=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,L=(V?.creationScope??M1).importNode(C,!0);L1.currentNode=L;let M=L1.nextNode(),r=0,t=0,o=H[0];for(;o!==void 0;){if(r===o.index){let A;o.type===2?A=new m1(M,M.nextSibling,this,V):o.type===1?A=new o.ctor(M,o.name,o.strings,this,V):o.type===6&&(A=new K1(M,this,V)),this._$AV.push(A),o=H[++t]}r!==o?.index&&(M=L1.nextNode(),r++)}return L1.currentNode=M1,L}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},m1=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,L){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=e1(this,V,C),g1(V)?V===p||V==null||V===""?(this._$AH!==p&&this._$AR(),this._$AH=p):V!==this._$AH&&V!==B&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):M5(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==p&&g1(this._$AH)?this._$AA.nextSibling.data=V:this.T(M1.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,L=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=f1.createElement(r5(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===L)this._$AH.p(C);else{let M=new U1(L,this),r=M.u(this.options);M.p(C),this.T(r),this._$AH=M}}_$AC(V){let C=L5.get(V.strings);return C===void 0&&L5.set(V.strings,C=new f1(V)),C}k(V){a2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,L=0;for(let M of V)L===C.length?C.push(H=new e(this.O(h1()),this.O(h1()),this,this.options)):H=C[L],H._$AI(M),L++;L<C.length&&(this._$AR(H&&H._$AB.nextSibling,L),C.length=L)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=X2(V).nextSibling;X2(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},r1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,L,M){this.type=1,this._$AH=p,this._$AN=void 0,this.element=V,this.name=C,this._$AM=L,this.options=M,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=p}_$AI(V,C=this,H,L){let M=this.strings,r=!1;if(M===void 0)V=e1(this,V,C,0),r=!g1(V)||V!==this._$AH&&V!==B,r&&(this._$AH=V);else{let t=V,o,A;for(V=M[0],o=0;o<M.length-1;o++)A=e1(this,t[H+o],C,o),A===B&&(A=this._$AH[o]),r||=!g1(A)||A!==this._$AH[o],A===p?V=p:V!==p&&(V+=(A??"")+M[o+1]),this._$AH[o]=A}r&&!L&&this.j(V)}j(V){V===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},G1=class extends r1{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===p?void 0:V}},Q1=class extends r1{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==p)}},z1=class extends r1{constructor(V,C,H,L,M){super(V,C,H,L,M),this.type=5}_$AI(V,C=this){if((V=e1(this,V,C,0)??p)===B)return;let H=this._$AH,L=V===p&&H!==p||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,M=V!==p&&(H===p||L);L&&this.element.removeEventListener(this.name,this,H),M&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},K1=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){e1(this,V)}},i5={M:i2,P:K,A:o2,C:1,L:t5,R:U1,D:M5,V:e1,I:m1,H:r1,N:Q1,U:z1,B:G1,F:K1},C3=t2.litHtmlPolyfillSupport;C3?.(f1,m1),(t2.litHtmlVersions??=[]).push("3.3.3");var o5=(e,V,C)=>{let H=C?.renderBefore??V,L=H._$litPart$;if(L===void 0){let M=C?.renderBefore??null;H._$litPart$=L=new m1(V.insertBefore(h1(),M),M,void 0,C??{})}return L._$AI(e),L};var n2=globalThis,k=class extends z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=o5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};k._$litElement$=!0,k.finalized=!0,n2.litElementHydrateSupport?.({LitElement:k});var H3=n2.litElementPolyfillSupport;H3?.({LitElement:k});(n2.litElementVersions??=[]).push("4.2.2");var V3={attribute:!0,type:String,converter:u1,reflect:!1,hasChanged:W1},L3=(e=V3,V,C)=>{let{kind:H,metadata:L}=C,M=globalThis.litPropertyMetadata.get(L);if(M===void 0&&globalThis.litPropertyMetadata.set(L,M=new Map),H==="setter"&&((e=Object.create(e)).wrapped=!0),M.set(C.name,e),H==="accessor"){let{name:r}=C;return{set(t){let o=V.get.call(this);V.set.call(this,t),this.requestUpdate(r,o,e,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(H==="setter"){let{name:r}=C;return function(t){let o=this[r];V.call(this,t),this.requestUpdate(r,o,e,!0,t)}}throw Error("Unsupported decorator location: "+H)};function c(e){return(V,C)=>typeof C=="object"?L3(e,V,C):((H,L,M)=>{let r=L.hasOwnProperty(M);return L.constructor.createProperty(M,H),r?Object.getOwnPropertyDescriptor(L,M):void 0})(e,V,C)}function x(e){return c({...e,state:!0,attribute:!1})}var i1=(e,V,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof V!="object"&&Object.defineProperty(e,V,C),C);function q1(e,V){return(C,H,L)=>{let M=r=>r.renderRoot?.querySelector(e)??null;if(V){let{get:r,set:t}=typeof H=="object"?C:L??(()=>{let o=Symbol();return{get(){return this[o]},set(A){this[o]=A}}})();return i1(C,H,{get(){let o=r.call(this);return o===void 0&&(o=M(this),(o!==null||this.hasUpdated)&&t.call(this,o)),o}})}return i1(C,H,{get(){return M(this)}})}}var T=e=>({year:+e.slice(0,4),month:+e.slice(5,7)-1,day:+e.slice(8,10)}),M3=(e,V)=>new Date(e,V+1,0).getDate(),O1=(e,V)=>{let C=e.year*12+e.month+V,H=Math.floor(C/12),L=C-H*12;return new Date(H,L,Math.min(e.day,M3(H,L)))},o1=(e,V)=>`${e}-${String(V+1).padStart(2,"0")}`,w=e=>o1(e.getFullYear(),e.getMonth()),Y=e=>`${w(e)}-${String(e.getDate()).padStart(2,"0")}`,d2=e=>{let{year:V,month:C}=T(`${e}-01`);return Y(new Date(V,C+1,0))},q=e=>O1(T(e),0),_=(e,V)=>{let{year:C,month:H}=T(`${e}-01`);return w(new Date(C,H+V,1))},l1=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()),a5=(e,V)=>Math.round((l1(e).getTime()-l1(V).getTime())/864e5);var j1=(e,V)=>V.date.localeCompare(e.date)||(V.created_at??"").localeCompare(e.created_at??""),A5=e=>{let V=new Map;for(let C of e)V.set(C,(V.get(C)??0)+1);return V},e3=120,p2=(e,V)=>{let C=A5([...V].sort(j1).slice(0,e3).map(H=>H.category_id));return[...e].sort((H,L)=>(C.get(L.id)??0)-(C.get(H.id)??0)||H.name.localeCompare(L.name))},n5=e=>[...A5(e.flatMap(V=>V.place??[]))].sort((V,C)=>C[1]-V[1]).map(([V])=>V),d5=(e,V,C)=>{let H=M=>e.reduce((r,t)=>t.category_id===V&&t.date.slice(0,7)===M?r+t.amount:r,0),L=[1,2,3].map(M=>H(_(C,-M))).filter(M=>M>0);return{spent:H(C),average:L.length?L.reduce((M,r)=>M+r,0)/L.length:0}},p5=e=>{let V=new Map;for(let C of[...e].sort(j1))V.set(C.date,[...V.get(C.date)??[],C]);return[...V].map(([C,H])=>({date:C,items:H,sum:H.reduce((L,M)=>L+M.amount,0)}))};function m2(e,V){let C=new Intl.NumberFormat(e,{style:"currency",currency:V}),H=new Intl.NumberFormat(e,{style:"percent",maximumFractionDigits:1}),L=new Intl.NumberFormat(e,{minimumFractionDigits:2,maximumFractionDigits:2}),M=new Intl.NumberFormat(e,{maximumFractionDigits:1}),r=new Intl.DateTimeFormat(e,{month:"short"}),t=new Intl.DateTimeFormat(e,{weekday:"short",day:"numeric",month:"long"}),o=new Intl.DateTimeFormat(e,{month:"long",year:"numeric"}),A=new Intl.DateTimeFormat(e,{day:"2-digit",month:"2-digit",year:"numeric"});return{money:n=>C.format(Math.abs(n)<.005?0:n),percent:n=>H.format(n),decimal:n=>L.format(n),axis:n=>n>=1e4?`${M.format(n/1e3)}k`:M.format(n),month:n=>o.format(q(`${n}-01`)),shortMonth:n=>r.format(q(`${n}-01`)),weekday:n=>t.format(n),day:n=>A.format(n)}}var D=e=>{let V=e.replace(/[^0-9.,]/g,""),C=/^(.*)[.,](\d{1,2})$/.exec(V);return+`${(C?C[1]:V).replace(/[.,]/g,"")||0}.${C?C[2]:0}`};var u=Z`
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
`;var h=class extends k{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}shouldUpdate(){return!!this.store.data}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};l([c({attribute:!1})],h.prototype,"store",2),l([c({attribute:!1})],h.prototype,"t",2),l([c({attribute:!1})],h.prototype,"format",2);var l2=8,m5="family_budget.payer",r3=()=>{try{return localStorage.getItem(m5)}catch{return null}},t3=e=>{try{localStorage.setItem(m5,e)}catch{}},N=class extends h{constructor(){super(...arguments);this.compact=!1;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.data,H=Y(new Date),{month:L}=this.store,M=C.people.find(r=>r.id===r3())??C.people[0];this.draft=this.entry?{...this.entry,amount:this.format.decimal(this.entry.amount)}:{amount:"",date:this.compact?"":H.startsWith(L)?H:`${L}-01`,category_id:p2(C.expense_categories,C.variable_expenses)[0]?.id??"",person_id:M.id,kind:"shared",place:null,note:null}}firstUpdated(){this.compact||this.amountInput.focus()}willUpdate(C){let{people:H,expense_categories:L}=this.store.data;H.some(M=>M.id===this.draft.person_id)||this.set({person_id:H[0].id}),L.some(M=>M.id===this.draft.category_id)||this.set({category_id:L[0]?.id??""})}get date(){return this.draft.date||Y(new Date)}set(C){this.draft={...this.draft,...C}}async submit(C){let{store:H,draft:L,format:M,t:r}=this,t=D(L.amount),o=this.compact?this.date:L.date;if(!t||!o){t||this.amountInput.focus();return}this.busy=!0;let A,n=await H.attempt(async()=>{A=await H.save("variable_expenses",{...L,date:o,amount:t})});if(this.busy=!1,!!n){if(!this.entry){t3(L.person_id);let a=H.data?.expense_categories.find(m=>m.id===L.category_id)?.name??"";H.tell({text:r("booking.booked",{text:`${a} · ${M.money(t)}`}),undo:()=>H.discard("variable_expenses",A.id)})}H.showMonth(o.slice(0,7)),this.compact?this.set({amount:"",note:null,place:null,date:""}):C?(this.set({amount:"",note:null}),await this.updateComplete,this.amountInput.focus()):this.dispatchEvent(new CustomEvent("done"))}}progress(){let{draft:C,format:H,t:L}=this;if(this.entry)return p;let M=this.date.slice(0,7),{spent:r,average:t}=d5(this.store.data.variable_expenses,C.category_id,M);if(!r&&!t)return p;let o=this.store.data.expense_categories.find(A=>A.id===C.category_id)?.name??"";return i`<div class="group small">
      <p class="total soft"><span>${L("booking.progress",{name:o,amount:H.money(r),month:H.month(M)})}</span>
        ${t?i`<span class="num">${L("booking.average",{amount:H.money(t)})}</span>`:p}</p>
      ${t?i`<div class="bar"><i class=${r>t?"over":""} style="width:${Math.min(100,r/t*100)}%"></i></div>`:p}
    </div>`}render(){let{t:C,draft:H}=this,L=this.store.data,M=p2(L.expense_categories,L.variable_expenses),r=M.filter((a,m)=>m<l2||a.id===H.category_id),t=n5(L.variable_expenses),o=(a,m,d)=>i`<button type="button" class="chip" aria-pressed=${m?"true":"false"} @click=${d}>${a}</button>`,A=a=>a.target.value,n=i`<div class="group" role="group" aria-labelledby="l-kind">
        <span class="label" id="l-kind">${C("field.kind")}</span>
        <div class="chips">${["shared","own"].map(a=>o(C(`kind.${a}`),a===H.kind,()=>this.set({kind:a})))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-place">
        <span class="label" id="l-place">${C("field.place")}</span>
        ${t.length?i`<div class="chips">${t.slice(0,l2).map(a=>o(a,a===H.place,()=>this.set({place:a===H.place?null:a})))}</div>`:p}
        <input class="input" maxlength="200" list="places" autocomplete="off" aria-labelledby="l-place" placeholder=${C("field.place_example")}
          .value=${H.place??""} @input=${a=>this.set({place:A(a)})} />
        <datalist id="places">${t.map(a=>i`<option value=${a}></option>`)}</datalist>
      </div>
      <div class="fields">
        <label class="field">${C("field.date")}
          <input class="input" type="date" required .value=${this.compact?this.date:H.date} @input=${a=>this.set({date:A(a)})} />
        </label>
        <label class="field">${C("field.note")}
          <input class="input" maxlength="200" autocomplete="off" .value=${H.note??""} @input=${a=>this.set({note:A(a)})} />
        </label>
      </div>`;return i`<form @submit=${a=>(a.preventDefault(),void this.submit(!1))}>
      <label class="field">${C("field.amount")}
        <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${this.format.decimal(0)}
          .value=${H.amount} @input=${a=>this.set({amount:A(a)})} />
      </label>
      <div class="group" role="group" aria-labelledby="l-category">
        <span class="label" id="l-category">${C("field.category")}</span>
        <div class="chips">${r.map(a=>o(a.name,a.id===H.category_id,()=>this.set({category_id:a.id})))}</div>
        ${M.length>l2?i`<select class="input" aria-label=${C("field.category")} @change=${a=>this.set({category_id:A(a)})}>
              ${[...M].sort((a,m)=>a.name.localeCompare(m.name)).map(a=>i`<option value=${a.id} .selected=${a.id===H.category_id}>${a.name}</option>`)}
            </select>`:p}
      </div>
      ${this.progress()}
      <div class="group" role="group" aria-labelledby="l-payer">
        <span class="label" id="l-payer">${C("field.payer")}</span>
        <div class="chips">${L.people.map(a=>o(a.name,a.id===H.person_id,()=>this.set({person_id:a.id})))}</div>
      </div>
      ${this.compact?i`<details><summary>${C("booking.more")}</summary><div class="stack">${n}</div></details>`:n}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${C(this.entry?"common.save":"booking.book")}</button>
        ${this.entry||this.compact?p:i`<button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.submit(!0)}>${C("booking.book_more")}</button>`}
      </div>
    </form>`}};N.styles=[u,Z`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      #amount { min-height: 60px; font-size: 1.75rem; font-weight: 600; }
      summary { width: fit-content; padding: var(--sp-1) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .stack { padding-top: var(--sp-3); }
      .bar { position: relative; height: 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
      .bar i { display: block; height: 100%; background: var(--accent); }
      .bar i.over { background: var(--danger); }
    `],l([c({attribute:!1})],N.prototype,"entry",2),l([c({type:Boolean})],N.prototype,"compact",2),l([x()],N.prototype,"draft",2),l([x()],N.prototype,"busy",2),l([q1("#amount")],N.prototype,"amountInput",2);var a1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},l5=e=>(...V)=>({_$litDirective$:e,values:V}),X1=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,H){this._$Ct=V,this._$AM=C,this._$Ci=H}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var{I:G0}=i5;var s5=e=>e.strings===void 0;var i3={},v5=(e,V=i3)=>e._$AH=V;var R=l5(class extends X1{constructor(e){if(super(e),e.type!==a1.PROPERTY&&e.type!==a1.ATTRIBUTE&&e.type!==a1.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!s5(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[V]){if(V===B||V===p)return V;let C=e.element,H=e.name;if(e.type===a1.PROPERTY){if(V===C[H])return B}else if(e.type===a1.BOOLEAN_ATTRIBUTE){if(!!V===C.hasAttribute(H))return B}else if(e.type===a1.ATTRIBUTE&&C.getAttribute(H)===V+"")return B;return v5(e),V}});var f=(e,V)=>e.changes.findLast(C=>C.from.slice(0,7)<=V)?.amount??e.amount,s2=(e,V)=>e.changes.findLast(C=>C.from.slice(0,7)<=V)?.from.slice(0,7)??null,v2=({amount:e,changes:V})=>({amount:e,changes:V.filter((C,H)=>C.amount!==(H?V[H-1].amount:e))}),x5=(e,V,C)=>{let H=e.changes.filter(L=>L.from.slice(0,7)!==V);return v2({amount:e.amount,changes:[...H,{from:`${V}-01`,amount:C}].sort((L,M)=>L.from.localeCompare(M.from))})},Z5=(e,V,C)=>{let H=s2(e,V);return v2(H===null?{amount:C,changes:e.changes}:{amount:e.amount,changes:e.changes.map(L=>L.from.slice(0,7)===H?{...L,amount:C}:L)})},c5=(e,V)=>v2({amount:e.amount,changes:e.changes.filter(C=>C.from!==V)});var A1=(e,V)=>(!e.valid_from||e.valid_from.slice(0,7)<=V)&&(!e.valid_until||e.valid_until.slice(0,7)>=V),b1=(e,V)=>A1(e,V)?"active":e.valid_from&&e.valid_from.slice(0,7)>V?"planned":"ended",x2=(e,V)=>{let C=T(e.due_date),H=T(`${V}-01`);return((H.year-C.year)*12+H.month-C.month)%e.interval_months===0},j=(e,V)=>{let C=T(e.due_date),H=l1(V),L=(H.getFullYear()-C.year)*12+H.getMonth()-C.month,M=Math.floor(L/e.interval_months);for(;O1(C,M*e.interval_months)<H;)M++;return O1(C,M*e.interval_months)},y1=(e,V)=>{if(!e.notice_period_days)return null;let C;if(e.renewal_date){let L=O1(T(e.renewal_date),0);C=L>=l1(V)?L:j({due_date:e.renewal_date,interval_months:12},V)}else if(e.interval_months&&e.due_date)C=j({due_date:e.due_date,interval_months:e.interval_months},V);else return null;if(e.valid_until&&q(e.valid_until)<=C)return null;let H=new Date(C);return H.setDate(H.getDate()-e.notice_period_days),{deadline:H,renewal:C}},s1=e=>Object.values(e).reduce((V,C)=>V+C,0);function Y1(e,V){let{people:C,household:H}=e,L=new Set(e.expense_categories.filter(s=>s.is_savings).map(s=>s.id)),M=()=>Object.fromEntries(C.map(s=>[s.id,0])),r=s=>Object.fromEntries(C.map(O=>[O.id,s(O.id)])),t=M(),o=M(),A=M(),n={own:M(),shared:M()},a={own:M(),shared:M()},m={own:M(),shared:M()},d=(s,O,$)=>{(L.has(O.category_id)?o:s[O.kind])[O.person_id]+=$};for(let s of e.income)s.month.slice(0,7)===V&&(t[s.person_id]+=s.amount);for(let s of e.monthly_expenses)A1(s,V)&&d(n,s,f(s,V));for(let s of e.periodic_expenses){if(!A1(s,V))continue;let O=f(s,V),$=O/s.interval_months;A[s.person_id]+=$,d(a,s,H.mode==="accrual"?$:x2(s,V)?O:0)}if(H.variable_enabled)for(let s of e.variable_expenses)s.date.slice(0,7)===V&&d(m,s,s.amount);let v=s1(t),y=r(s=>v?t[s]/v:0),H1=s=>{let O=s1(s),$=r(Q=>O*y[Q]);return{actual:s,target:$,total:O,balance:r(Q=>$[Q]-s[Q])}},p1=H1(r(s=>n.shared[s]+a.shared[s])),E1=H1(m.shared),g=r(s=>n.own[s]+a.own[s]+m.own[s]+o[s]+p1.target[s]+E1.target[s]);return{income:t,share:y,totalIncome:v,ownFixed:n.own,ownPeriodic:a.own,ownVariable:m.own,sharedFixed:n.shared,sharedPeriodic:a.shared,sharedVariable:m.shared,savings:o,provision:A,baseLoad:p1,consumption:E1,expenses:g,budget:r(s=>t[s]-g[s])}}function Z2(e,V){let C=e.map(t=>({person:t,cents:Math.round(V[t.id]*100)})),H=C.filter(t=>t.cents>0).sort((t,o)=>o.cents-t.cents),L=C.filter(t=>t.cents<0).sort((t,o)=>t.cents-o.cents),M=[],r=0;for(let t of H)for(;t.cents>0&&r<L.length;){let o=L[r],A=Math.min(t.cents,-o.cents);M.push({from:t.person,to:o.person,amount:A/100}),t.cents-=A,o.cents+=A,o.cents===0&&r++}return M}var u5=(e,V)=>Object.fromEntries(Object.keys(e).map(C=>[C,e[C]+V[C]])),S5=(e,V,C=14)=>e.periodic_expenses.map(H=>({expense:H,date:j(H,V)})).map(H=>({...H,amount:f(H.expense,w(H.date))})).filter(({expense:H,date:L})=>A1(H,w(L))).filter(({date:H})=>H<=new Date(V.getFullYear(),V.getMonth(),V.getDate()+C)).sort((H,L)=>H.date.getTime()-L.date.getTime()),h5=(e,V,C=60)=>{let H=l1(V),L=new Date(H.getFullYear(),H.getMonth(),H.getDate()+C);return[...e.monthly_expenses,...e.periodic_expenses].flatMap(M=>{let r=y1(M,V);return r&&r.deadline>=H&&r.deadline<=L?[{expense:M,...r}]:[]}).sort((M,r)=>M.deadline.getTime()-r.deadline.getTime())};var c2="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var u2="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var S2="M15 15V17H18V20H20V17H23V15H20V12H18V15M14.97 11.61C14.85 10.28 13.59 8.97 12 9C10.3 9.03 9 10.3 9 12C9 13.7 10.3 14.94 12 15C12.38 15 12.77 14.92 13.14 14.77C13.41 13.67 13.86 12.63 14.97 11.61M13 16H7C7 14.9 6.11 14 5 14V10C6.11 10 7 9.11 7 8H17C17 9.11 17.9 10 19 10V10.06C19.67 10.06 20.34 10.18 21 10.4V6H3V18H13.32C13.1 17.33 13 16.66 13 16Z";var h2="M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z";var g2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var f2="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var O2="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var k1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var J1="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var b2="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z";var w1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var y2="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var k2="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13.5,16V19H10.5V16H8L12,12L16,16H13.5M13,9V3.5L18.5,9H13Z";var w2="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var X="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var P2="M3,22L4.5,20.5L6,22L7.5,20.5L9,22L10.5,20.5L12,22L13.5,20.5L15,22L16.5,20.5L18,22L19.5,20.5L21,22V2L19.5,3.5L18,2L16.5,3.5L15,2L13.5,3.5L12,2L10.5,3.5L9,2L7.5,3.5L6,2L4.5,3.5L3,2M18,9H6V7H18M18,13H6V11H18M18,17H6V15H18V17Z";var B2="M12,3C10.73,3 9.6,3.8 9.18,5H3V7H4.95L2,14C1.53,16 3,17 5.5,17C8,17 9.56,16 9,14L6.05,7H9.17C9.5,7.85 10.15,8.5 11,8.83V20H2V22H22V20H13V8.82C13.85,8.5 14.5,7.85 14.82,7H17.95L15,14C14.53,16 16,17 18.5,17C21,17 22.56,16 22,14L19.05,7H21V5H14.83C14.4,3.8 13.27,3 12,3M12,5A1,1 0 0,1 13,6A1,1 0 0,1 12,7A1,1 0 0,1 11,6A1,1 0 0,1 12,5M5.5,10.25L7,14H4L5.5,10.25M18.5,10.25L20,14H17L18.5,10.25Z";var S=e=>t1`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${e}></path></svg>`;var f5=[1,2,3,6,12,24],g5=24,o3=12,a3=[14,28,30,42,60,90,180],T2=e=>f5.includes(e)?`interval.${e}`:"interval.n",F=class extends h{constructor(){super(...arguments);this.type="monthly_expenses";this.prices={amount:0,changes:[]};this.from="";this.busy=!1;this.submit=async C=>{if(C.preventDefault(),!this.periodOk)return;let{interval_months:H,due_date:L,...M}=this.draft,r={...M,description:M.description.trim(),...this.newPrices};this.busy=!0;let t=await this.store.attempt(()=>this.type==="periodic_expenses"?this.store.save("periodic_expenses",{...r,interval_months:H,due_date:L}):this.store.save("monthly_expenses",r));this.busy=!1,t&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let C=this.store.data,H={interval_months:12,due_date:`${this.store.month}-01`};this.draft=this.entry?{...H,...this.entry,amount:this.format.decimal(f(this.entry,this.store.month))}:{...H,description:"",category_id:this.categories[0]?.id??"",person_id:C.people[0].id,kind:"shared",amount:"",valid_from:null,valid_until:null,notice_period_days:null,renewal_date:null},this.entry&&(this.prices={amount:this.entry.amount,changes:this.entry.changes},this.from=this.months.includes(this.store.month)?this.store.month:"")}get months(){let{valid_from:C,valid_until:H}=this.draft;return Array.from({length:g5+o3+1},(L,M)=>_(this.store.month,M-g5)).filter(L=>(!C||L>C.slice(0,7))&&(!H||L<=H.slice(0,7)))}get amountChanged(){return!!this.entry&&D(this.draft.amount)!==f(this.prices,this.store.month)}get newPrices(){let C=D(this.draft.amount);return this.entry?this.amountChanged?this.from&&this.months.includes(this.from)?x5(this.prices,this.from,C):Z5(this.prices,this.store.month,C):this.prices:{amount:C,changes:[]}}priceChoice(){if(!this.amountChanged||!D(this.draft.amount))return p;let{t:C,format:H,months:L}=this,M=s2(this.prices,this.store.month),r=L.includes(this.from)?this.from:"",t=L.includes(this.store.month)?this.store.month:L.at(-1);return i`<div class="group price" role="radiogroup" aria-labelledby="price">
      <span class="label" id="price">${C("price.question")}</span>
      ${t?i`<label class="option"><input type="radio" name="price" .checked=${R(!!r)} @change=${()=>this.from=t} />
            <span>${C("price.from")}
              <select class="input" aria-label=${C("price.from")} @change=${o=>this.from=o.target.value}>
                ${L.map(o=>i`<option value=${o} .selected=${o===(r||t)}>${H.month(o)}</option>`)}
              </select>
              <span class="soft small">${C("price.from_help")}</span></span></label>`:p}
      <label class="option"><input type="radio" name="price" .checked=${R(!r)} @change=${()=>this.from=""} />
        <span>${C("price.correct")}
          <span class="soft small">${M?C("price.correct_since",{month:H.month(M)}):C("price.correct_all")}</span></span></label>
    </div>`}history(){let{t:C,format:H,prices:L}=this;if(!L.changes.length)return p;let M=r=>{let t=!this.amountChanged;this.prices=c5(L,r),t&&this.set({amount:H.decimal(f(this.prices,this.store.month))})};return i`<div class="group">
      <span class="label">${C("price.history")}</span>
      <ul class="history">
        <li><span>${C("price.first")}</span><span class="num">${H.money(L.amount)}</span><span></span></li>
        ${L.changes.map((r,t)=>{let o=t?L.changes[t-1].amount:L.amount,A=H.month(r.from.slice(0,7));return i`<li><span>${C("price.since",{month:A})}
              ${o?i`<span class="soft small">${r.amount>o?"+":"−"}${H.percent(Math.abs(r.amount/o-1))}</span>`:p}</span>
            <span class="num">${H.money(r.amount)}</span>
            <button type="button" class="icon-btn icon-btn--quiet" aria-label=${C("price.remove",{month:A})} @click=${()=>M(r.from)}>${S(w1)}</button></li>`})}
      </ul>
    </div>`}get categories(){return[...this.store.data.expense_categories].sort((C,H)=>C.name.localeCompare(H.name))}set(C){this.draft={...this.draft,...C}}get periodOk(){let{valid_from:C,valid_until:H}=this.draft;return!C||!H||H>=C}hint(){let{t:C,draft:H,format:L}=this;if(!H.notice_period_days)return p;let M=this.type==="periodic_expenses"&&H.due_date,r=y1(M?H:{...H,interval_months:void 0},new Date);return i`<p class="soft">${r?C("contract.deadline",{renewal:L.day(r.renewal),deadline:L.day(r.deadline)}):C("contract.no_renewal")}</p>`}render(){let{t:C,draft:H}=this,L=this.store.data,M=this.type==="periodic_expenses",r=a=>a.target.value,t=(a,m,d)=>i`<option value=${a} .selected=${d}>${m}</option>`,o=(a,m)=>i`<label class="field">${C(a)}
      <input class="input" type="date" .value=${H[m]??""} @input=${d=>this.set({[m]:r(d)||null})} />
    </label>`,A=[...new Set([...f5,H.interval_months])].sort((a,m)=>a-m),n=[...new Set([...a3,...H.notice_period_days?[H.notice_period_days]:[]])].sort((a,m)=>a-m);return i`<form @submit=${this.submit}>
      <div class="fields">
        <label class="field wide">${C("field.description")}
          <input class="input" required maxlength="200" autocomplete="off" pattern=".*\\S.*"
            .value=${H.description} @input=${a=>this.set({description:r(a)})} />
        </label>
        <label class="field">${C("field.amount")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
            .value=${H.amount} @input=${a=>this.set({amount:r(a)})} />
        </label>
        <label class="field">${C("field.category")}
          <select class="input" @change=${a=>this.set({category_id:r(a)})}>
            ${this.categories.map(a=>t(a.id,a.name,a.id===H.category_id))}
          </select>
        </label>
        <label class="field">${C("field.contract_payer")}
          <select class="input" @change=${a=>this.set({person_id:r(a)})}>
            ${L.people.map(a=>t(a.id,a.name,a.id===H.person_id))}
          </select>
        </label>
        <label class="field">${C("field.kind")}
          <select class="input" @change=${a=>this.set({kind:r(a)})}>
            ${["shared","own"].map(a=>t(a,C(`kind.${a}`),a===H.kind))}
          </select>
        </label>
        ${M?i`<label class="field">${C("field.interval")}
                <select class="input" @change=${a=>this.set({interval_months:+r(a)})}>
                  ${A.map(a=>t(a,C(T2(a),{n:a}),a===H.interval_months))}
                </select>
              </label>
              <label class="field">${C("field.due_date")}
                <input class="input" type="date" required .value=${H.due_date} @input=${a=>this.set({due_date:r(a)})} />
              </label>`:p}
      </div>
      ${this.priceChoice()}${this.history()}
      ${M&&D(H.amount)?i`<p class="soft">${C("contract.provision",{amount:this.format.money(D(H.amount)/H.interval_months)})}</p>`:p}
      <div class="fields">
        ${o("field.valid_from","valid_from")}${o("field.valid_until","valid_until")}
        <p class="soft small wide">${C("contract.validity_help")}</p>
        <label class="field">${C("field.notice_period")}
          <select class="input" @change=${a=>this.set({notice_period_days:r(a)?+r(a):null})}>
            ${t("",C("field.none"),!H.notice_period_days)}
            ${n.map(a=>t(a,C("notice.days",{n:a}),a===H.notice_period_days))}
          </select>
        </label>
        ${o("field.renewal","renewal_date")}
      </div>
      ${this.hint()}
      ${this.periodOk?p:i`<p class="error-text" role="alert">${C("contract.period_wrong")}</p>`}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy||!this.periodOk}>${C("common.save")}</button>
        ${this.entry?i`<button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("remove"))}>${C("contract.remove")}</button>`:p}
      </div>
    </form>`}};F.styles=[u,Z`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .price { padding: var(--sp-4); border: 1px solid var(--accent); border-radius: var(--r-field); }
      .option { display: grid; grid-template-columns: auto 1fr; gap: var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { display: block; }
      .option .input { margin: var(--sp-1) 0; }
      .history li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 44px; }
      .history li + li { border-top: 1px solid var(--border); }
    `],l([c()],F.prototype,"type",2),l([c({attribute:!1})],F.prototype,"entry",2),l([x()],F.prototype,"draft",2),l([x()],F.prototype,"prices",2),l([x()],F.prototype,"from",2),l([x()],F.prototype,"busy",2);var O5=["#1c9c8f","#6474d6","#c4852a","#a274c9","#d6586f"],W=e=>O5[e%O5.length];var b5={monthly_expenses:"expenses.monthly",periodic_expenses:"expenses.periodic",variable_expenses:"expenses.variable"},y5={description:"field.description",amount:"field.amount",category:"field.category",due:"field.due_date"},$2={search:"",person:"",kind:"",category:"",status:"active"},P1=e=>"interval_months"in e,k5=(e,V)=>f(e,V)/(P1(e)?e.interval_months:1),I=class extends h{constructor(){super(...arguments);this.segment="monthly_expenses";this.filter=$2;this.sort="description";this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close()}willUpdate(C){!C.has("preset")||!this.preset||(this.segment=this.preset.segment,this.filter={...$2,category:this.preset.category})}categoryName(C){return this.store.data.expense_categories.find(H=>H.id===C)?.name??"—"}person(C){let H=this.store.data.people.find(L=>L.id===C);return i`<span class="person" style="--person:${W(H?.color??0)}">${H?.name??"—"}</span>`}fits(C){let H=this.filter,L="description"in C?C.description:`${C.place??""} ${C.note??""}`;return(!H.person||C.person_id===H.person)&&(!H.kind||C.kind===H.kind)&&(!H.category||C.category_id===H.category)&&`${L} ${this.categoryName(C.category_id)}`.toLocaleLowerCase().includes(H.search.trim().toLocaleLowerCase())}contracts(C){let H=new Date,L={description:(M,r)=>M.description.localeCompare(r.description),amount:(M,r)=>f(r,this.store.month)-f(M,this.store.month),category:(M,r)=>this.categoryName(M.category_id).localeCompare(this.categoryName(r.category_id)),due:(M,r)=>P1(M)&&P1(r)?j(M,H).getTime()-j(r,H).getTime():0};return this.store.data[C].filter(M=>this.fits(M)&&(this.filter.status==="all"||b1(M,this.store.month)===this.filter.status)).sort((M,r)=>L[this.sort](M,r)||L.description(M,r))}tools(C){let{t:H,filter:L}=this,M=this.store.data,r=C!=="variable_expenses",t=[L.person,L.kind,L.category,r&&L.status!=="active"].filter(Boolean).length,o=(a,m,d)=>i`<label class="field small">${H(a)}
      <select class="input" @change=${v=>this.filter={...L,[m]:v.target.value}}>
        ${d.map(([v,y])=>i`<option value=${v} .selected=${v===L[m]}>${y}</option>`)}
      </select>
    </label>`,A=["",H("common.all")],n=[...M.expense_categories].sort((a,m)=>a.name.localeCompare(m.name));return i`
      <div class="tools">
        <input class="input" type="search" aria-label=${H("expenses.search")} placeholder=${H("expenses.search")}
          .value=${L.search} @input=${a=>this.filter={...L,search:a.target.value}} />
        ${r?i`<button type="button" class="btn" @click=${()=>this.open={sheet:"contract"}}>${S(X)}${H("contract.new")}</button>`:p}
      </div>
      <details>
        <summary>${t?H("expenses.filter_active",{n:t}):H("expenses.filter")}</summary>
        <div class="fields">
          ${o("field.contract_payer","person",[A,...M.people.map(a=>[a.id,a.name])])}
          ${o("field.kind","kind",[A,["shared",H("kind.shared")],["own",H("kind.own")]])}
          ${o("field.category","category",[A,...n.map(a=>[a.id,a.name])])}
          ${r?i`${o("expenses.status","status",[["active",H("expenses.active")],["ended",H("expenses.ended")],["planned",H("expenses.planned")],["all",H("common.all")]])}
                <label class="field small">${H("expenses.sort")}
                  <select class="input" @change=${a=>this.sort=a.target.value}>
                    ${Object.keys(y5).filter(a=>a!=="due"||C==="periodic_expenses").map(a=>i`<option value=${a} .selected=${a===this.sort}>${H(y5[a])}</option>`)}
                  </select>
                </label>`:p}
        </div>
        ${t?i`<button type="button" class="btn btn--small btn--quiet" @click=${()=>this.filter=$2}>${H("expenses.reset")}</button>`:p}
      </details>
    `}contractRow(C){let{t:H,format:L}=this,M=new Date,r=b1(C,this.store.month)==="active"?y1(C,M):null,t=C.changes.find(o=>o.from.slice(0,7)>this.store.month);return i`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"contract",entry:C}}>
        <span class="row__title">${C.description}</span>
        <span class="row__amount num">${L.money(f(C,this.store.month))}</span>
        <span class="meta soft small">
          ${this.person(C.person_id)}<span>${H(`kind.${C.kind}`)}</span><span>${this.categoryName(C.category_id)}</span>
          ${P1(C)?i`<span>${H(T2(C.interval_months),{n:C.interval_months})}, ${H("contract.due",{date:L.day(j(C,M))})}</span>`:p}
          ${C.valid_from&&b1(C,this.store.month)==="planned"?i`<span>${H("contract.from",{date:L.day(q(C.valid_from))})}</span>`:p}
          ${t?i`<span>${H("price.next",{month:L.month(t.from.slice(0,7)),amount:L.money(t.amount)})}</span>`:p}
          ${C.valid_until?i`<span>${H("contract.until",{date:L.day(q(C.valid_until))})}</span>`:p}
          ${r&&r.deadline>=M?i`<span>${H("contract.cancel_by",{date:L.day(r.deadline)})}</span>`:p}
        </span>
        ${P1(C)?i`<span class="meta--right soft small num">${H("common.per_month",{amount:L.money(k5(C,this.store.month))})}</span>`:p}
      </button>
    </li>`}contractList(C){let{t:H,format:L}=this,M=this.contracts(C);return i`<section class="card list">
      ${M.length?i`<ul>${M.map(r=>this.contractRow(r))}</ul>
            <p class="total"><span>${H("expenses.sum_month")}</span><span class="num">${L.money(M.reduce((r,t)=>r+k5(t,this.store.month),0))}</span></p>`:this.empty(this.store.data[C].length>0)}
    </section>`}bookingList(){let{t:C,format:H,store:L}=this,M=L.data.variable_expenses.filter(t=>t.date.startsWith(L.month)),r=M.filter(t=>this.fits(t)).sort(j1);return i`<section class="card list">
      ${r.length?i`${p5(r).map(t=>i`<p class="day"><span>${H.weekday(q(t.date))}</span><span class="num">${H.money(t.sum)}</span></p>
                <ul>${t.items.map(o=>this.bookingRow(o))}</ul>`)}
            <p class="total"><span>${C("expenses.sum")}</span><span class="num">${H.money(r.reduce((t,o)=>t+o.amount,0))}</span></p>`:M.length?this.empty(!0):i`<p class="empty soft">${C("booking.none")}</p>`}
    </section>`}bookingRow(C){let{t:H,format:L}=this,M=this.categoryName(C.category_id);return i`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"booking",entry:C}}>
        <span class="row__title">${M}</span><span class="row__amount num">${L.money(C.amount)}</span>
        <span class="meta soft small">${this.person(C.person_id)}<span>${H(`kind.${C.kind}`)}</span>${C.place?i`<span>${C.place}</span>`:p}${C.note?i`<span>${C.note}</span>`:p}</span>
      </button>
      <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${H("booking.delete")}: ${M} ${L.money(C.amount)}`}
        @click=${()=>this.store.remove("variable_expenses",C,H("booking.deleted",{text:`${M} · ${L.money(C.amount)}`}))}>${S(w1)}</button>
    </li>`}empty(C){return i`<p class="empty soft">${this.t(C?"expenses.no_match":"expenses.empty")}</p>`}sheet(C){let{t:H,open:L}=this;if(!L)return p;let M=L.sheet==="remove"?H("contract.remove_title",{name:L.entry.description}):L.sheet==="booking"?H(L.entry?"booking.edit":"booking.new"):H(L.entry?"contract.edit":C==="monthly_expenses"?"contract.new_monthly":"contract.new_periodic");return i`<fb-sheet .heading=${M} .closeLabel=${H("common.close")} @closed=${()=>this.open=void 0}>
      ${L.sheet==="contract"?i`<fb-contract-form .type=${C} .entry=${L.entry} .store=${this.store} .t=${H} .format=${this.format}
            @done=${this.closeSheet} @remove=${()=>this.open={sheet:"remove",entry:L.entry}}></fb-contract-form>`:L.sheet==="booking"?i`<fb-booking-form .entry=${L.entry} .store=${this.store} .t=${H} .format=${this.format} @done=${this.closeSheet}></fb-booking-form>`:this.removal(C,L.entry)}
    </fb-sheet>`}removal(C,H){let{t:L,store:M,format:r}=this,t=async()=>{let{created_at:n,...a}=H,m=v=>C==="periodic_expenses"?M.save(C,{...a,valid_until:v}):M.save(C,{...a,valid_until:v}),d={text:L("contract.ended",{name:H.description}),undo:()=>m(H.valid_until)};await M.attempt(()=>m(d2(M.month)),d)&&this.closeSheet()},o=async()=>{let n=L("booking.deleted",{text:H.description});await M.remove(C,H,n)&&this.closeSheet()},A=b1(H,M.month)==="active"&&(!H.valid_until||H.valid_until>d2(M.month));return i`
      ${A?i`<div class="choice">
            <button type="button" class="btn btn--primary" @click=${t}>${L("contract.end",{month:r.month(M.month)})}</button>
            <p class="soft">${L("contract.end_help")}</p>
          </div>`:p}
      <div class="choice">
        <button type="button" class="btn btn--danger" @click=${o}>${L("contract.delete")}</button>
        <p class="soft">${L("contract.delete_help")}</p>
      </div>
    `}render(){let{t:C}=this,H=this.store.data.household.variable_enabled,L=this.segment==="variable_expenses"&&!H?"monthly_expenses":this.segment;return i`<div class="stack">
      <div class="segments" role="group" aria-label=${C("expenses.segments")}>
        ${Object.keys(b5).filter(M=>H||M!=="variable_expenses").map(M=>i`<button type="button" aria-pressed=${M===L?"true":"false"}
              @click=${()=>{this.segment=M,M!=="periodic_expenses"&&this.sort==="due"&&(this.sort="description")}}>${C(b5[M])}</button>`)}
      </div>
      <div>${this.tools(L)}</div>
      ${L==="variable_expenses"?this.bookingList():this.contractList(L)}
      ${this.sheet(L==="variable_expenses"?"monthly_expenses":L)}
    </div>`}};I.styles=[u,Z`
      :host { display: block; container-type: inline-size; }
      .tools { display: flex; gap: var(--sp-3); }
      .tools .input { flex: 1; min-width: 0; }
      details { border-radius: var(--r-field); }
      summary { width: fit-content; padding: var(--sp-2) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .fields { grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); padding-top: var(--sp-2); }
      .list { padding: 0 var(--sp-4); gap: 0; }
      .list li + li, .list .total { border-top: 1px solid var(--border); }
      .list .total { padding: var(--sp-4) 0; }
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
    `],l([c({attribute:!1})],I.prototype,"preset",2),l([x()],I.prototype,"segment",2),l([x()],I.prototype,"filter",2),l([x()],I.prototype,"sort",2),l([x()],I.prototype,"open",2);var A3={"tab.overview":"Übersicht","nav.label":"Bereiche","price.question":"Ab wann gilt der neue Betrag?","price.from":"Neuer Betrag ab","price.from_help":"Frühere Monate behalten den bisherigen Betrag.","price.correct":"Nur eine Korrektur","price.correct_all":"Gilt auch rückwirkend, vergangene Monate rechnen sich neu.","price.correct_since":"Ersetzt den Betrag, der seit {month} gilt.","price.history":"Betragsverlauf","price.first":"Anfangs","price.since":"ab {month}","price.remove":"Änderung ab {month} entfernen","price.next":"ab {month}: {amount}","csv.changes":"Betragsverlauf","booking.more":"Weitere Angaben","card.name":"Budget: Schnell buchen","card.description":"Einkäufe direkt im Dashboard buchen. Für nicht freigegebene Benutzer unsichtbar.","card.title":"Titel","card.show_settlement":"Ausgleich des Monats anzeigen","card.off":"Variable Ausgaben sind ausgeschaltet. Einschalten lassen sie sich im Budget unter Einstellungen.","card.not_set_up":"Das Budget ist noch nicht eingerichtet.","card.open":"Budget öffnen","remind.title":"Hinweise auf Kündigungsfristen","remind.text":"Eine Nachricht aufs Handy, wenn ein Vertrag bald gekündigt werden muss, und eine letzte Erinnerung drei Tage vorher. Jeweils gegen 9 Uhr, ohne Beträge.","remind.recipients":"Wer bekommt sie?","remind.none":"Es gibt noch kein Handy mit der Home-Assistant-App.","remind.days":"Wie lange vorher?","remind.test":"Testnachricht senden","remind.sent":"Testnachricht gesendet.","tab.stats":"Analysen","tab.settings":"Einstellungen","stats.categories":"Ausgaben nach Kategorie, {month}","stats.places":"Variable Ausgaben nach Ort, {month}","stats.year":"Einnahmen und Ausgaben {year}","stats.year_filtered":"Ausgaben der Auswahl {year}","stats.year_label":"Jahresverlauf nach Monaten. Mit den Pfeiltasten den Monat wählen, die Werte stehen in der Tabelle darunter.","stats.monthly":"Monatlich","stats.periodic":"Periodisch","stats.variable":"Variabel","stats.savings":"Sparen","stats.share":"{percent} der Ausgaben","stats.share_variable":"{percent} der variablen Ausgaben","stats.average":"Ø 3 Monate {amount}","stats.show_entries":"Einträge anzeigen","stats.no_place":"Ohne Angabe","stats.other_places":"Weitere Orte","stats.accrual_note":"Periodische Ausgaben zählen hier mit ihrem Monatsanteil, damit sich die Monate vergleichen lassen.","stats.filter_note":"Einnahmen und Budget gelten nur für den ganzen Haushalt und sind deshalb ausgeblendet.","master.expense_categories":"Ausgaben-Kategorien","master.new_person":"Neue Person","master.new_category":"Neue Kategorie","master.edit":"Bearbeiten","master.name":"Name","master.savings":"Rücklage","master.is_savings":"Rücklage oder Sparen","master.savings_help":"Rücklagen stehen in der Zeile „Sparen“ und zählen nicht zu den gemeinsamen Kosten.","master.entries":"{n} Einträge","master.delete":"Löschen","master.delete_title":"„{name}“ löschen","master.move":"{n} Einträge verschieben nach","master.choose":"Bitte wählen …","master.unused":"Wird von keinem Eintrag verwendet.","master.income_lost":"Dazu gehören {n} Einnahmen. Sie werden mit gelöscht, vergangene Monate rechnen sich dadurch neu.","master.person_in_use":"Dieser Person sind noch {n} Ausgaben zugeordnet. Ordne sie zuerst jemand anderem zu oder lösche sie.","master.last":"Mindestens ein Eintrag muss bleiben.","settings.household":"Haushalt","settings.mode":"Rechenweise für periodische Ausgaben","settings.accrual":"Rückstellung","settings.accrual_help":"Jeden Monat anteilig. Im Fälligkeitsmonat ist das Geld schon zurückgelegt.","settings.cash":"Kassensicht","settings.cash_help":"Der volle Betrag im Fälligkeitsmonat.","settings.variable":"Variable Ausgaben erfassen","settings.variable_help":"Einzelne Einkäufe buchen und getrennt abrechnen. Ausschalten löscht nichts, die Buchungen zählen nur nicht mehr mit.","csv.title":"Tabellen (CSV)","csv.text":"Zum Öffnen in Excel oder Numbers.","csv.german":"1","csv.expenses":"Verträge","csv.bookings":"Buchungen","csv.income":"Einnahmen","csv.file_expenses":"vertraege","csv.file_bookings":"buchungen","csv.file_income":"einnahmen","csv.month":"Monat","csv.person":"Wer","csv.category":"Kategorie","csv.amount":"Betrag","csv.date":"Datum","csv.place":"Wo","csv.kind":"Typ","csv.note":"Notiz","csv.type":"Art","csv.description":"Bezeichnung","csv.interval":"Turnus (Monate)","csv.due":"Nächste Fälligkeit","csv.per_month":"Je Monat","csv.valid_from":"Läuft seit","csv.valid_until":"Läuft bis","csv.notice":"Kündigungsfrist (Tage)","csv.renewal":"Verlängerung","csv.monthly":"Monatlich","csv.periodic":"Periodisch","tab.expenses":"Ausgaben","tab.income":"Einnahmen","common.close":"Schließen","common.cancel":"Abbrechen","common.save":"Speichern","common.undo":"Rückgängig","common.all":"Alle","common.per_month":"{amount} / Monat","kind.shared":"Gemeinsam","kind.own":"Eigene","field.amount":"Betrag","field.date":"Datum","field.category":"Kategorie","field.place":"Wo","field.place_example":"Ort …","field.note":"Notiz","field.payer":"Wer hat bezahlt?","field.contract_payer":"Wer zahlt?","field.kind":"Typ","field.description":"Bezeichnung","field.interval":"Turnus","field.due_date":"Fällig am","field.valid_from":"Läuft seit","field.valid_until":"Läuft bis","field.notice_period":"Kündigungsfrist","field.renewal":"Verlängert sich am","field.none":"nicht hinterlegt","interval.1":"Monatlich","interval.2":"Zweimonatlich","interval.3":"Vierteljährlich","interval.6":"Halbjährlich","interval.12":"Jährlich","interval.24":"Zweijährlich","interval.n":"Alle {n} Monate","notice.days":"{n} Tage","booking.new":"Neue Buchung","booking.edit":"Buchung bearbeiten","booking.book":"Buchen","booking.book_more":"Buchen und weitere","booking.booked":"Gebucht: {text}","booking.deleted":"Gelöscht: {text}","booking.delete":"Löschen","booking.progress":"{name}: {amount} im {month}","booking.average":"Ø {amount}","booking.none":"Für diesen Monat ist noch nichts gebucht.","expenses.monthly":"Monatlich","expenses.periodic":"Periodisch","expenses.variable":"Variabel","expenses.segments":"Art der Ausgaben","expenses.search":"Suchen …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Zeitraum","expenses.active":"Laufend","expenses.ended":"Beendet","expenses.planned":"Künftig","expenses.sort":"Sortieren","expenses.reset":"Zurücksetzen","expenses.sum_month":"Summe je Monat","expenses.sum":"Summe","expenses.empty":"Hier ist noch nichts erfasst.","expenses.no_match":"Kein Eintrag passt zur Auswahl.","contract.new_monthly":"Neue monatliche Ausgabe","contract.new_periodic":"Neue periodische Ausgabe","contract.new":"Neu","contract.edit":"Ausgabe bearbeiten","contract.due":"fällig am {date}","contract.until":"läuft bis {date}","contract.from":"ab {date}","contract.cancel_by":"kündbar bis {date}","contract.validity_help":"Leer heißt unbegrenzt. „Läuft bis“ beendet einen gekündigten Vertrag, ohne dass vergangene Monate sich ändern.","contract.provision":"Rückstellung: {amount} pro Monat","contract.deadline":"Verlängert sich am {renewal}, Kündigung also bis {deadline}.","contract.no_renewal":"Für die Erinnerung fehlt noch der Verlängerungstermin.","contract.period_wrong":"Das Ende liegt vor dem Beginn.","contract.remove":"Beenden oder löschen …","contract.remove_title":"„{name}“ entfernen","contract.end":"Zum Ende {month} beenden","contract.end_help":"Zählt danach nicht mehr mit, bleibt aber in allen früheren Monaten erhalten. Meist die richtige Wahl.","contract.delete":"Endgültig löschen","contract.delete_help":"Verschwindet auch rückwirkend, vergangene Monate rechnen sich neu. Nur für Tippfehler und Doppeltes.","contract.ended":"Beendet: {name}","income.title":"Einnahmen {month}","income.year":"Übersicht {year}","income.carry":"Auf alle folgenden Monate {year} übertragen","income.carried":"Auf die folgenden Monate übertragen.","income.copy_text":"Für {year} ist noch nichts erfasst.","income.copy":"Werte aus {year} übernehmen","income.copied":"Werte übernommen.","income.help":"Beträge werden gespeichert, sobald du das Feld verlässt.","income.month":"Monat","income.no_categories":"Es gibt noch keine Einnahmen-Kategorie.","settle.mark":"Als erledigt vermerken","settle.unmark":"Vermerk lösen","settle.running":"Der Monat läuft noch, der Betrag kann sich ändern.","common.loading":"Budget wird geladen …","common.error":"Das hat nicht geklappt: {message}","common.retry":"Neu laden","common.total":"Gesamt","denied.title":"Kein Zugriff","denied.text":"Dieses Konto ist für das Budget nicht freigegeben. Freigeben kann es ein Administrator unter Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren.","setup.title":"Budget einrichten","setup.text":"Übernimm deine Sicherung aus der Haushaltsrechnung oder beginne neu.","setup.fresh":"Neu beginnen","setup.fresh_text":"Wer teilt sich die Kosten? Die üblichen Kategorien sind schon dabei.","setup.person":"Person {n}","setup.add_person":"Weitere Person","setup.start":"Budget anlegen","import.title":"Sicherung übernehmen","import.text":"In der Haushaltsrechnung: Einstellungen → Sichern und wiederherstellen → als JSON herunterladen.","import.choose":"Datei auswählen","import.unreadable":"Die Datei ist keine JSON-Datei.","import.too_big":"Die Datei ist zu groß.","import.found":"Gefunden in {file}","import.period":"Zeitraum: {from} bis {to}","import.replace_warning":"Die vorhandenen Daten werden vollständig ersetzt. Speichere sie vorher, wenn du sie noch brauchst.","import.confirm":"Übernehmen","import.confirm_replace":"Vorhandene Daten ersetzen","import.cancel":"Abbrechen","import.done":"Die Sicherung ist übernommen.","export.title":"Sicherung speichern","export.text":"Alles als JSON-Datei. Sie lässt sich hier wieder einlesen und enthält eure Finanzdaten im Klartext.","export.button":"Herunterladen","count.people":"Personen","count.expense_categories":"Kategorien","count.income_categories":"Einnahmen-Kategorien","count.monthly_expenses":"Monatliche Ausgaben","count.periodic_expenses":"Periodische Ausgaben","count.variable_expenses":"Variable Ausgaben","count.income":"Einnahmen","count.monthly_settlements":"Monatsabschlüsse","month.previous":"Voriger Monat","month.next":"Nächster Monat","month.today":"Zum laufenden Monat","settle.title":"Ausgleich","settle.pays":"{from} überweist an {to}","settle.even":"Alles ausgeglichen","settle.no_income":"Für diesen Monat sind keine Einnahmen erfasst. Ohne sie lässt sich der Ausgleich nicht berechnen.","settle.base_load":"Fixe Ausgaben","settle.consumption":"Variable Ausgaben","settle.done":"Abgerechnet am {date}: {amount}","settle.done_undated":"Abgerechnet: {amount}","settle.changed":"Seither hat sich der Betrag geändert.","settle.open":"Noch nicht abgerechnet","coming.deadlines":"Kündigungsfrist läuft ab","coming.until":"bis {date}","coming.payments":"In den nächsten zwei Wochen fällig","table.title":"Einnahmen & Ausgaben","table.position":"Position","table.income":"Einnahmen","table.share":"Anteil am Einkommen","table.own_fixed":"Eigene, monatlich","table.own_periodic":"Eigene, periodisch","table.own_variable":"Eigene, variabel","table.shared_fixed":"Gemeinsame, monatlich","table.shared_periodic":"Gemeinsame, periodisch","table.shared_variable":"Gemeinsame, variabel","table.balance_base":"Ausgleich fixe Ausgaben","table.balance_variable":"Ausgleich variable Ausgaben","table.savings":"Sparen","table.expenses":"Summe Ausgaben","table.budget":"Verbleibendes Budget"},n3={"tab.overview":"Overview","nav.label":"Sections","price.question":"When does the new amount start?","price.from":"New amount from","price.from_help":"Earlier months keep the previous amount.","price.correct":"Just a correction","price.correct_all":"Applies to past months too, which changes their results.","price.correct_since":"Replaces the amount in force since {month}.","price.history":"Amounts over time","price.first":"At first","price.since":"from {month}","price.remove":"Remove the change from {month}","price.next":"from {month}: {amount}","csv.changes":"Amounts over time","booking.more":"More details","card.name":"Budget: quick entry","card.description":"Add purchases right on the dashboard. Invisible to users without access.","card.title":"Title","card.show_settlement":"Show this month’s settlement","card.off":"Variable expenses are switched off. Turn them on in the budget’s settings.","card.not_set_up":"The budget has not been set up yet.","card.open":"Open budget","remind.title":"Cancellation reminders","remind.text":"A message to the phone when a contract has to be cancelled soon, and a last one three days ahead. Around 9 a.m., without amounts.","remind.recipients":"Who gets them?","remind.none":"There is no phone with the Home Assistant app yet.","remind.days":"How long ahead?","remind.test":"Send a test message","remind.sent":"Test message sent.","tab.stats":"Statistics","tab.settings":"Settings","stats.categories":"Expenses by category, {month}","stats.places":"Variable expenses by place, {month}","stats.year":"Income and expenses {year}","stats.year_filtered":"Selected expenses {year}","stats.year_label":"The year by month. Choose a month with the arrow keys; its values are in the table below.","stats.monthly":"Monthly","stats.periodic":"Periodic","stats.variable":"Variable","stats.savings":"Savings","stats.share":"{percent} of expenses","stats.share_variable":"{percent} of variable expenses","stats.average":"3-month avg. {amount}","stats.show_entries":"Show entries","stats.no_place":"Not specified","stats.other_places":"Other places","stats.accrual_note":"Periodic expenses count with their monthly share here so that months can be compared.","stats.filter_note":"Income and budget only apply to the whole household and are hidden.","master.expense_categories":"Expense categories","master.new_person":"New person","master.new_category":"New category","master.edit":"Edit","master.name":"Name","master.savings":"Savings","master.is_savings":"Savings","master.savings_help":"Savings are listed separately and do not count as shared costs.","master.entries":"{n} entries","master.delete":"Delete","master.delete_title":"Delete “{name}”","master.move":"Move {n} entries to","master.choose":"Please choose …","master.unused":"No entry uses it.","master.income_lost":"It has {n} income entries. They will be deleted too, which changes the results of past months.","master.person_in_use":"{n} expenses still belong to this person. Assign them to somebody else or delete them first.","master.last":"At least one must remain.","settings.household":"Household","settings.mode":"How periodic expenses count","settings.accrual":"Set aside monthly","settings.accrual_help":"A share every month, so the money is there when it is due.","settings.cash":"When paid","settings.cash_help":"The full amount in the month it is due.","settings.variable":"Track variable expenses","settings.variable_help":"Add single purchases and settle them separately. Switching it off deletes nothing; the entries just no longer count.","csv.title":"Spreadsheets (CSV)","csv.text":"To open in Excel or Numbers.","csv.german":"0","csv.expenses":"Contracts","csv.bookings":"Entries","csv.income":"Income","csv.file_expenses":"contracts","csv.file_bookings":"entries","csv.file_income":"income","csv.month":"Month","csv.person":"Person","csv.category":"Category","csv.amount":"Amount","csv.date":"Date","csv.place":"Place","csv.kind":"Type","csv.note":"Note","csv.type":"Kind","csv.description":"Description","csv.interval":"Interval (months)","csv.due":"Next due date","csv.per_month":"Per month","csv.valid_from":"Runs since","csv.valid_until":"Runs until","csv.notice":"Notice period (days)","csv.renewal":"Renewal","csv.monthly":"Monthly","csv.periodic":"Periodic","tab.expenses":"Expenses","tab.income":"Income","common.close":"Close","common.cancel":"Cancel","common.save":"Save","common.undo":"Undo","common.all":"All","common.per_month":"{amount} / month","kind.shared":"Shared","kind.own":"Own","field.amount":"Amount","field.date":"Date","field.category":"Category","field.place":"Where","field.place_example":"Place …","field.note":"Note","field.payer":"Who paid?","field.contract_payer":"Who pays?","field.kind":"Type","field.description":"Description","field.interval":"Interval","field.due_date":"Due on","field.valid_from":"Runs since","field.valid_until":"Runs until","field.notice_period":"Notice period","field.renewal":"Renews on","field.none":"not set","interval.1":"Monthly","interval.2":"Every two months","interval.3":"Quarterly","interval.6":"Half-yearly","interval.12":"Yearly","interval.24":"Every two years","interval.n":"Every {n} months","notice.days":"{n} days","booking.new":"New entry","booking.edit":"Edit entry","booking.book":"Add","booking.book_more":"Add and continue","booking.booked":"Added: {text}","booking.deleted":"Deleted: {text}","booking.delete":"Delete","booking.progress":"{name}: {amount} in {month}","booking.average":"avg. {amount}","booking.none":"Nothing has been added for this month yet.","expenses.monthly":"Monthly","expenses.periodic":"Periodic","expenses.variable":"Variable","expenses.segments":"Type of expenses","expenses.search":"Search …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Period","expenses.active":"Running","expenses.ended":"Ended","expenses.planned":"Planned","expenses.sort":"Sort by","expenses.reset":"Reset","expenses.sum_month":"Total per month","expenses.sum":"Total","expenses.empty":"Nothing here yet.","expenses.no_match":"No entry matches.","contract.new_monthly":"New monthly expense","contract.new_periodic":"New periodic expense","contract.new":"New","contract.edit":"Edit expense","contract.due":"due on {date}","contract.until":"runs until {date}","contract.from":"from {date}","contract.cancel_by":"cancel by {date}","contract.validity_help":"Empty means unlimited. “Runs until” ends a cancelled contract without changing past months.","contract.provision":"Set aside: {amount} per month","contract.deadline":"Renews on {renewal}, so cancel by {deadline}.","contract.no_renewal":"The reminder still needs the renewal date.","contract.period_wrong":"The end is before the start.","contract.remove":"End or delete …","contract.remove_title":"Remove “{name}”","contract.end":"End after {month}","contract.end_help":"No longer counts afterwards but stays in all earlier months. Usually the right choice.","contract.delete":"Delete permanently","contract.delete_help":"Disappears from past months too, which changes their results. Only for typos and duplicates.","contract.ended":"Ended: {name}","income.title":"Income in {month}","income.year":"Overview {year}","income.carry":"Copy to all following months of {year}","income.carried":"Copied to the following months.","income.copy_text":"Nothing has been entered for {year} yet.","income.copy":"Take over the values of {year}","income.copied":"Values taken over.","income.help":"Amounts are saved when you leave the field.","income.month":"Month","income.no_categories":"There is no income category yet.","settle.mark":"Mark as settled","settle.unmark":"Remove mark","settle.running":"The month is still running, the amount may change.","common.loading":"Loading the budget …","common.error":"That didn’t work: {message}","common.retry":"Reload","common.total":"Total","denied.title":"No access","denied.text":"This account may not see the budget. An administrator can allow it under Settings → Devices & services → Familienbudget → Configure.","setup.title":"Set up the budget","setup.text":"Take over your backup from Haushaltsrechnung or start fresh.","setup.fresh":"Start fresh","setup.fresh_text":"Who shares the costs? The usual categories are included.","setup.person":"Person {n}","setup.add_person":"Add person","setup.start":"Create budget","import.title":"Take over a backup","import.text":"In Haushaltsrechnung: Settings → Back up and restore → download as JSON.","import.choose":"Choose file","import.unreadable":"This is not a JSON file.","import.too_big":"The file is too large.","import.found":"Found in {file}","import.period":"Period: {from} to {to}","import.replace_warning":"The existing data will be replaced completely. Save it first if you still need it.","import.confirm":"Take over","import.confirm_replace":"Replace existing data","import.cancel":"Cancel","import.done":"The backup has been taken over.","export.title":"Save a backup","export.text":"Everything as a JSON file. It can be read in here again and contains your finances in plain text.","export.button":"Download","count.people":"People","count.expense_categories":"Categories","count.income_categories":"Income categories","count.monthly_expenses":"Monthly expenses","count.periodic_expenses":"Periodic expenses","count.variable_expenses":"Variable expenses","count.income":"Income entries","count.monthly_settlements":"Monthly settlements","month.previous":"Previous month","month.next":"Next month","month.today":"Go to the current month","settle.title":"Settlement","settle.pays":"{from} pays {to}","settle.even":"All settled","settle.no_income":"There is no income for this month. The settlement cannot be calculated without it.","settle.base_load":"Fixed expenses","settle.consumption":"Variable expenses","settle.done":"Settled on {date}: {amount}","settle.done_undated":"Settled: {amount}","settle.changed":"The amount has changed since.","settle.open":"Not settled yet","coming.deadlines":"Cancellation deadline coming up","coming.until":"by {date}","coming.payments":"Due within the next two weeks","table.title":"Income & expenses","table.position":"Item","table.income":"Income","table.share":"Share of income","table.own_fixed":"Own, monthly","table.own_periodic":"Own, periodic","table.own_variable":"Own, variable","table.shared_fixed":"Shared, monthly","table.shared_periodic":"Shared, periodic","table.shared_variable":"Shared, variable","table.balance_base":"Settlement of fixed expenses","table.balance_variable":"Settlement of variable expenses","table.savings":"Savings","table.expenses":"Total expenses","table.budget":"Remaining budget"};function R2(e){let V=e.startsWith("de")?A3:n3;return(C,H)=>{let L=V[C];return H?L.replace(/\{(\w+)\}/g,(M,r)=>String(H[r]??"")):L}}var d3=1500,p3=7e3,m3=(e,{collection:V,upsert:C,delete:H})=>{let L=new Map(e[V].map(M=>[M.id,M]));for(let M of H)L.delete(M);for(let M of C)L.set(M.id,M);return{...e,[V]:[...L.values()]}},w5=(e,V)=>!!e&&typeof e=="object"&&V in e,v1=e=>w5(e,"message")&&typeof e.message=="string"&&e.message?e.message:String(e),C2=class{constructor(){this.denied=!1;this.month=w(new Date);this.hosts=new Set}attach(V){this.hosts.add(V)}detach(V){this.hosts.delete(V)}notify(){for(let V of this.hosts)V.requestUpdate()}showMonth(V){this.month=V,this.notify()}tell(V){clearTimeout(this.noticeTimer),this.notice=V,V&&(this.noticeTimer=setTimeout(()=>this.tell(),p3)),this.notify()}async attempt(V,C){try{await V()}catch(H){return this.tell({text:v1(H),error:!0}),!1}return C&&this.tell(C),!0}connect(V){if(this.hass=V,this.unsubscribe||this.denied)return;let C=V.connection.subscribeMessage(H=>this.handle(H),{type:"family_budget/subscribe"});this.unsubscribe=C,C.catch(H=>{if(this.unsubscribe!==C)return;this.unsubscribe=void 0;let L=w5(H,"code")?H.code:void 0;L==="unauthorized"?this.deny():L==="not_loaded"?this.reconnect():this.fatal=v1(H),this.notify()})}disconnect(){clearTimeout(this.retry);let V=this.unsubscribe;this.unsubscribe=void 0,V?.then(C=>C()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),d3)}deny(){this.denied=!0,this.data=void 0}handle(V){V.type==="snapshot"?(this.data=V.data,this.fatal=void 0):V.type==="change"?this.data&&(this.data=m3(this.data,V)):V.type==="household"?this.data&&(this.data={...this.data,household:V.household}):V.type==="denied"?(this.disconnect(),this.deny()):this.reconnect(),this.notify()}call(V,C){return this.hass.callWS({type:`family_budget/${V}`,...C})}start(V){return this.call("start",{people:V})}checkBackup(V){return this.call("import",{backup:V,dry_run:!0})}importBackup(V,C){return this.call("import",{backup:V,replace:C})}save(V,C){return this.call("save",{collection:V,item:C})}remove(V,C,H){return this.attempt(()=>this.call("delete",{collection:V,item_id:C.id}),{text:H,undo:()=>this.call("save",{collection:V,item:C,restore:!0})})}discard(V,C){return this.call("delete",{collection:V,item_id:C})}setIncome(V){return this.call("income",{entries:V})}setHousehold(V){return this.call("household",V)}saveMaster(V,C){return this.call("master/save",{collection:V,item:C})}deleteMaster(V,C,H,L){return this.call("master/delete",{collection:V,item_id:C,target_id:H,discard_income:L})}reminders(){return this.call("reminders",{})}setReminders(V,C){return this.call("reminders/set",{recipients:V,days:C})}testReminders(){return this.call("reminders/test",{})}settle(V,C,H,L,M){return this.call("settle",{month:`${V}-01`,part:C,amount:H,payer_id:L,recipient_id:M})}unsettle(V,C){return this.call("unsettle",{month:`${V}-01`,part:C})}};var P5=Z`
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
`;var B5=Z`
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
`,T5=(e,V)=>{let{notice:C}=e;if(!C)return p;let H=()=>{e.tell(),e.attempt(C.undo)};return i`<span>${C.text}</span>
    ${C.undo?i`<button type="button" class="undo" @click=${H}>${V("common.undo")}</button>`:p}
    <button type="button" aria-label=${V("common.close")} @click=${()=>e.tell()}>${S(k1)}</button>`};var F2={overview:"uebersicht",expenses:"ausgaben",income:"einnahmen",stats:"analysen",settings:"einstellungen"},l3={overview:B2,expenses:P2,income:S2,stats:h2,settings:J1},s3=800,$5=Object.keys(F2),v3=$5.filter(e=>e!=="settings"),x3="input, select, textarea, dialog, .table-wrap, .chips, svg",P=class extends k{constructor(){super(...arguments);this.narrow=!1;this.localTab="overview";this.wide=!1;this.booking=!1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=s3);this.store=new C2;this.locale="";this.t=R2("de");this.format=m2("de","EUR");this.showCategory=C=>{this.preset=C.detail,this.go("expenses")};this.onTouchStart=C=>{let H=C.composedPath().some(r=>r instanceof Element&&r.matches(x3)),{clientX:L,clientY:M}=C.touches[0];this.touch=H||C.touches.length>1||this.tab==="settings"?void 0:{x:L,y:M,at:C.timeStamp}};this.onTouchEnd=C=>{let H=this.touch;if(this.touch=void 0,!H||!this.store.data)return;let L=C.changedTouches[0].clientX-H.x,M=C.changedTouches[0].clientY-H.y;Math.abs(L)>60&&Math.abs(L)>1.5*Math.abs(M)&&C.timeStamp-H.at<900&&this.store.showMonth(_(this.store.month,L<0?1:-1))}}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(!C.has("hass")||!this.hass)return;let H=this.hass.locale?.language??this.hass.language??"de",L=this.hass.config?.currency??"EUR";this.locale!==H+L&&(this.locale=H+L,this.t=R2(H),this.format=m2(H,L)),this.toggleAttribute("dark",!!this.hass.themes?.darkMode),this.isConnected&&this.store.connect(this.hass)}updated(){let{notice:C}=this.store;if(C===this.shownNotice)return;this.shownNotice=C;let H=this.renderRoot.querySelector(".notice");H?.matches(":popover-open")&&H.hidePopover(),H?.showPopover()}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0];return $5.find(H=>F2[H]===C)??"overview"}go(C){this.localTab=C,C!=="expenses"&&(this.preset=void 0),this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${F2[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}view(C){let{store:H,t:L,format:M}=this;return C==="settings"?i`<fb-settings-view .store=${H} .t=${L} .format=${M}></fb-settings-view>`:i`<fb-month-nav .store=${H} .t=${L} .format=${M}></fb-month-nav>
      ${C==="expenses"?i`<fb-expenses-view .preset=${this.preset} .store=${H} .t=${L} .format=${M}></fb-expenses-view>`:C==="income"?i`<fb-income-view .store=${H} .t=${L} .format=${M}></fb-income-view>`:C==="stats"?i`<fb-stats-view .store=${H} .t=${L} .format=${M} @show-category=${this.showCategory}></fb-stats-view>`:i`<fb-overview-view .store=${H} .t=${L} .format=${M}></fb-overview-view>`}`}content(){let{t:C,store:H}=this;return H.denied?i`<div class="message">${S(w2)}<h1>${C("denied.title")}</h1><p class="soft">${C("denied.text")}</p></div>`:H.fatal?i`<div class="message"><p>${C("common.error",{message:H.fatal})}</p>
        <button type="button" class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button></div>`:H.data?H.data.people.length?this.view(this.tab):i`<fb-setup-view .store=${H} .t=${C} .format=${this.format}></fb-setup-view>`:i`<div class="message" role="status">${C("common.loading")}</div>`}tabs(C){let H=this.tab;return v3.map(L=>i`<button type="button" aria-current=${L===H?"page":"false"} @click=${()=>this.go(L)}>
        ${C?S(l3[L]):p}<span>${this.t(`tab.${L}`)}</span>
      </button>`)}noticeBar(){let{notice:C}=this.store;return C?i`<div popover="manual" class="notice ${C.error?"notice--error":""}" role=${C.error?"alert":"status"}>
      ${T5(this.store,this.t)}
    </div>`:p}bookingSheet(){if(!this.booking)return p;let{store:C,t:H,format:L}=this;return i`<fb-sheet class="quick" .heading=${H("booking.new")} .closeLabel=${H("common.close")} @closed=${()=>this.booking=!1}>
      <fb-booking-form .store=${C} .t=${H} .format=${L}
        @done=${()=>this.renderRoot.querySelector("fb-sheet.quick")?.close()}></fb-booking-form>
    </fb-sheet>`}render(){let{store:C,t:H}=this,L=!!C.data?.people.length,M=!L||this.tab==="settings"||this.tab==="expenses";return i`
      <div class="topbar">
        ${this.narrow?i`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:p}
        <h1>${C.data?.household.name??"Budget"}</h1>
        ${L&&this.wide?i`<nav class="tabs" aria-label=${H("nav.label")}>${this.tabs(!1)}</nav>`:p}
        ${L&&C.data.household.variable_enabled?i`<button type="button" class="icon-btn add" aria-label=${H("booking.new")} @click=${()=>this.booking=!0}>${S(X)}</button>`:p}
        ${L?i`<button type="button" class="icon-btn cog" aria-label=${H("tab.settings")} aria-current=${this.tab==="settings"?"page":"false"}
              @click=${()=>this.go("settings")}>${S(J1)}</button>`:p}
      </div>
      <main class=${M?"slim":""} @touchstart=${{handleEvent:this.onTouchStart,passive:!0}} @touchend=${this.onTouchEnd}>${this.content()}</main>
      ${L&&!this.wide?i`<nav class="tabbar" aria-label=${H("nav.label")}>${this.tabs(!0)}</nav>`:p}
      ${L?this.bookingSheet():p}${this.noticeBar()}
    `}};P.styles=[P5,u,B5,Z`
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
    `],l([c({attribute:!1})],P.prototype,"hass",2),l([c({type:Boolean})],P.prototype,"narrow",2),l([c({attribute:!1})],P.prototype,"route",2),l([c({attribute:!1})],P.prototype,"panel",2),l([x()],P.prototype,"localTab",2),l([x()],P.prototype,"wide",2),l([x()],P.prototype,"booking",2),l([x()],P.prototype,"preset",2);var Z3=38e5,U=class extends h{constructor(){super(...arguments);this.replace=!1;this.error="";this.busy=!1;this.done=!1;this.onFile=C=>{let H=C.target,L=H.files?.[0];H.value="",L&&(this.found=void 0,this.run(async()=>{let M;try{M=JSON.parse(await L.text())}catch{throw new Error(this.t("import.unreadable"))}if(new TextEncoder().encode(JSON.stringify(M)).length>Z3)throw new Error(this.t("import.too_big"));this.found={file:L.name,backup:M,summary:await this.store.checkBackup(M)}}))};this.confirm=()=>{let{backup:C}=this.found;this.run(async()=>{await this.store.importBackup(C,this.replace),this.found=void 0,this.done=!0})}}async run(C){this.busy=!0,this.error="",this.done=!1;try{await C()}catch(H){this.error=v1(H)}this.busy=!1}render(){let C=this.t;return i`<section class="card">
      <h2>${C("import.title")}</h2>
      <p class="soft">${C("import.text")}</p>
      ${this.found?this.preview(this.found):i`<label class="btn file">
            ${S(k2)}${C("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error?i`<p class="error-text" role="alert">${this.error}</p>`:p}
      ${this.done?i`<p role="status">${C("import.done")}</p>`:p}
    </section>`}preview({file:C,summary:H}){let L=this.t,{first_month:M,last_month:r}=H;return i`
      <h3>${L("import.found",{file:C})}</h3>
      <dl class="counts">
        ${Object.entries(H.counts).map(([t,o])=>i`<dt>${L(`count.${t}`)}${t==="people"?i` <span class="soft">(${H.people.join(", ")})</span>`:p}</dt>
            <dd class="num">${o}</dd>`)}
      </dl>
      ${M&&r?i`<p class="soft">${L("import.period",{from:this.format.month(M),to:this.format.month(r)})}</p>`:p}
      ${this.replace?i`<p class="error-text">${L("import.replace_warning")}</p>`:p}
      <div class="btn-row">
        <button type="button" class="btn ${this.replace?"btn--danger":"btn--primary"}" ?disabled=${this.busy} @click=${this.confirm}>
          ${L(this.replace?"import.confirm_replace":"import.confirm")}
        </button>
        <button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.found=void 0}>${L("import.cancel")}</button>
      </div>
    `}};U.styles=[u,Z`
      .file { position: relative; align-self: flex-start; }
      .file input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
    `],l([c({type:Boolean})],U.prototype,"replace",2),l([x()],U.prototype,"found",2),l([x()],U.prototype,"error",2),l([x()],U.prototype,"busy",2),l([x()],U.prototype,"done",2);var B1=(e,V,C,H)=>e.find(L=>L.person_id===V&&L.category_id===C&&L.month.startsWith(H))?.amount??0,E2=(e,V,C)=>C.flatMap(H=>e.people.flatMap(L=>e.income_categories.map(M=>({person_id:L.id,category_id:M.id,month:`${H}-01`,amount:B1(e.income,L.id,M.id,V)}))));var T1=class extends h{save(V,C){let{store:H}=this,L=V.map(M=>({...M,amount:B1(H.data.income,M.person_id,M.category_id,M.month.slice(0,7))}));H.attempt(()=>H.setIncome(V),C?{text:C,undo:()=>H.setIncome(L)}:void 0)}onChange(V,C,H){let L=V.target,M=D(L.value);L.value=this.format.decimal(M);let{month:r,data:t}=this.store;M!==B1(t.income,C,H,r)&&this.save([{person_id:C,category_id:H,month:`${r}-01`,amount:M}])}monthCard(V,C){let{t:H,format:L,store:M}=this,r=M.data,t=Array.from({length:11-C},(A,n)=>o1(V,C+1+n)),o=r.income.some(A=>A.month.startsWith(M.month));return i`<section class="card">
      <h2>${H("income.title",{month:L.month(M.month)})}</h2>
      ${r.people.map(A=>i`<div class="group">
          <h3><span class="person" style="--person:${W(A.color)}">${A.name}</span></h3>
          ${r.income_categories.map(n=>i`<label class="line"><span>${n.name}</span>
              <input class="input input--amount" inputmode="decimal" autocomplete="off" aria-label=${`${n.name}, ${A.name}`}
                .value=${R(L.decimal(B1(r.income,A.id,n.id,M.month)))}
                @focus=${a=>a.target.select()}
                @keydown=${a=>a.key==="Enter"&&a.target.blur()}
                @change=${a=>this.onChange(a,A.id,n.id)} />
            </label>`)}
        </div>`)}
      <p class="soft small">${H("income.help")}</p>
      ${t.length&&o?i`<button type="button" class="btn" @click=${()=>this.save(E2(r,M.month,t),H("income.carried"))}>
            ${H("income.carry",{year:V})}</button>`:p}
    </section>`}yearCard(V){let{t:C,format:H,store:L}=this,M=L.data,r=Array.from({length:12},(m,d)=>o1(V,d)),t=new Map;for(let m of M.income){let d=`${m.month.slice(0,7)} ${m.person_id}`;t.set(d,(t.get(d)??0)+m.amount)}let o=(m,d)=>t.get(`${m} ${d}`)??0,A=(m,d=M.people.map(v=>v.id))=>m.reduce((v,y)=>v+d.reduce((H1,p1)=>H1+o(y,p1),0),0),n=!A(r),a=M.income.some(m=>m.month.startsWith(`${V-1}`)&&m.amount);return i`<section class="card">
      <h2>${C("income.year",{year:V})}</h2>
      ${n&&a?i`<p>${C("income.copy_text",{year:V})}</p>
            <button type="button" class="btn"
              @click=${()=>this.save(r.flatMap((m,d)=>E2(M,o1(V-1,d),[m])),C("income.copied"))}>
              ${C("income.copy",{year:V-1})}</button>`:p}
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${C("income.month")}</th>${M.people.map(m=>i`<th scope="col">${m.name}</th>`)}<th scope="col">${C("common.total")}</th></tr></thead>
        <tbody>${r.map(m=>i`<tr aria-current=${m===L.month?"true":"false"}>
            <th scope="row"><button type="button" aria-label=${H.month(m)} @click=${()=>L.showMonth(m)}>${H.shortMonth(m)}</button></th>
            ${M.people.map(d=>i`<td class="num">${H.money(o(m,d.id))}</td>`)}<td class="num">${H.money(A([m]))}</td>
          </tr>`)}</tbody>
        <tfoot><tr><th scope="row">${C("common.total")}</th>${M.people.map(m=>i`<td class="num">${H.money(A(r,[m.id]))}</td>`)}<td class="num">${H.money(A(r))}</td></tr></tfoot>
      </table></div>
    </section>`}render(){if(!this.store.data.income_categories.length)return i`<p class="card soft">${this.t("income.no_categories")}</p>`;let{year:V,month:C}=T(`${this.store.month}-01`);return i`<div class="grid">${this.monthCard(V,C)}${this.yearCard(V)}</div>`}};T1.styles=[u,Z`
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
    `];var c3={people:{title:"count.people",new:"master.new_person"},expense_categories:{title:"master.expense_categories",new:"master.new_category",help:"master.savings_help"},income_categories:{title:"count.income_categories",new:"master.new_category"}},G=class extends h{constructor(){super(...arguments);this.collection="people";this.deleting=!1;this.target="";this.busy=!1}get items(){return[...this.store.data[this.collection]].sort((C,H)=>C.name.localeCompare(H.name))}usage(C){let H=this.store.data,L=this.collection==="people"?"person_id":"category_id",M=r=>r.filter(t=>t[L]===C).length;return{expenses:this.collection==="income_categories"?0:M(H.monthly_expenses)+M(H.periodic_expenses)+M(H.variable_expenses),income:this.collection==="expense_categories"?0:M(H.income)}}edit(C){this.open=C,this.deleting=!1,this.target=""}close(){this.renderRoot.querySelector("fb-sheet")?.close()}async run(C){this.busy=!0;let H=await this.store.attempt(C);this.busy=!1,H&&this.close()}render(){let{t:C}=this,H=c3[this.collection];return i`<section class="card">
      <div class="head"><h2>${C(H.title)}</h2>
        <button type="button" class="btn btn--small" aria-label=${C(H.new)} @click=${()=>this.edit({name:"",is_savings:!1})}>${S(X)}${C("contract.new")}</button></div>
      <ul>${this.items.map(L=>{let{expenses:M,income:r}=this.usage(L.id);return i`<li><button type="button" class="row" @click=${()=>this.edit(L)}>
          <span>${"color"in L?i`<span class="person" style="--person:${W(L.color)}">${L.name}</span>`:L.name}
            ${"is_savings"in L&&L.is_savings?i`<span class="soft small">· ${C("master.savings")}</span>`:p}</span>
          <span class="soft small num">${C("master.entries",{n:M+r})}</span>
        </button></li>`})}</ul>
      ${H.help?i`<p class="soft small">${C(H.help)}</p>`:p}
      ${this.open?i`<fb-sheet .heading=${this.deleting?C("master.delete_title",{name:this.open.name}):C(this.open.id?"master.edit":H.new)}
          .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
          ${this.deleting?this.removal(this.open.id):this.form(this.open)}
        </fb-sheet>`:p}
    </section>`}form(C){let{t:H,store:L,collection:M}=this;return i`<form @submit=${t=>{t.preventDefault();let{id:o,name:A,is_savings:n}=C;this.run(()=>L.saveMaster(M,{...o&&{id:o},name:A.trim(),...M==="expense_categories"&&{is_savings:n}}))}}>
      <label class="field">${H("master.name")}
        <input class="input" required maxlength="80" autocomplete="off" pattern=".*\\S.*" autofocus .value=${C.name}
          @input=${t=>this.open={...C,name:t.target.value}} />
      </label>
      ${M==="expense_categories"?i`<label class="check"><input type="checkbox" .checked=${!!C.is_savings}
              @change=${t=>this.open={...C,is_savings:t.target.checked}} />${H("master.is_savings")}</label>`:p}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${H("common.save")}</button>
        ${C.id?i`<button type="button" class="btn btn--quiet" @click=${()=>this.deleting=!0}>${H("master.delete")}</button>`:p}
      </div>
    </form>`}removal(C){let{t:H,store:L,collection:M,target:r}=this,{expenses:t,income:o}=this.usage(C),A=this.items.filter(n=>n.id!==C);return M!=="income_categories"&&!A.length?i`<p>${H("master.last")}</p>`:M==="people"&&t?i`<p>${H("master.person_in_use",{n:t})}</p>`:i`
      ${t?i`<label class="field">${H("master.move",{n:t})}
            <select class="input" @change=${n=>this.target=n.target.value}>
              <option value="">${H("master.choose")}</option>
              ${A.map(n=>i`<option value=${n.id} .selected=${n.id===r}>${n.name}</option>`)}
            </select></label>`:i`<p>${H(o?"master.income_lost":"master.unused",{n:o})}</p>`}
      <div class="btn-row">
        <button type="button" class="btn btn--danger" ?disabled=${this.busy||t>0&&!r}
          @click=${()=>this.run(()=>L.deleteMaster(M,C,r||null,o>0))}>${H("master.delete")}</button>
        <button type="button" class="btn" @click=${()=>this.deleting=!1}>${H("common.cancel")}</button>
      </div>`}};G.styles=[u,Z`
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      li + li { border-top: 1px solid var(--border); }
      .row { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-2) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
    `],l([c()],G.prototype,"collection",2),l([x()],G.prototype,"open",2),l([x()],G.prototype,"deleting",2),l([x()],G.prototype,"target",2),l([x()],G.prototype,"busy",2);var $1=class extends h{step(V){this.store.showMonth(_(this.store.month,V))}render(){let V=this.t;return i`
      <button type="button" class="icon-btn" aria-label=${V("month.previous")} @click=${()=>this.step(-1)}>${S(f2)}</button>
      <button type="button" class="name" title=${V("month.today")} aria-live="polite" @click=${()=>this.store.showMonth(w(new Date))}>
        ${this.format.month(this.store.month)}
      </button>
      <button type="button" class="icon-btn" aria-label=${V("month.next")} @click=${()=>this.step(1)}>${S(O2)}</button>
    `}};$1.styles=[u,Z`
      :host { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
    `];var R1=class extends h{get month(){return this.store.month}render(){let V=this.store.data,C=Y1(V,this.month),H=new Date;return i`<div class="grid">
        <div class="stack">${this.settlement(V,C)}${this.comingUp(V,H)}</div>
        ${this.table(V,C)}
      </div>`}settlement(V,C){let H=this.t,L=V.household.variable_enabled,M=Z2(V.people,u5(C.baseLoad.balance,C.consumption.balance)),r=C.baseLoad.total+C.consumption.total<.005;return i`<section class="card">
      <h2>${H("settle.title")}</h2>
      ${!C.totalIncome&&!r?i`<p class="soft">${H("settle.no_income")}</p>`:i`
            ${M.length?M.map(t=>i`<div>
                    <p class="transfer__amount num">${this.format.money(t.amount)}</p>
                    <p>${H("settle.pays",{from:t.from.name,to:t.to.name})}</p>
                  </div>`):i`<p class="even">${S(g2)}${H("settle.even")}</p>`}
            ${this.settlePart(V,"base_load",C.baseLoad.balance)}
            ${L?this.settlePart(V,"consumption",C.consumption.balance):p}
          `}
    </section>`}settlePart(V,C,H){let L=this.t,M=Z2(V.people,H),r=V.monthly_settlements.find(n=>n.part===C&&n.month.slice(0,7)===this.month),t=r&&this.format.money(r.amount),o=M.reduce((n,a)=>n+a.amount,0),A=r&&M.length===1&&r.payer_id!==null&&r.payer_id!==M[0].from.id;return i`<div class="part">
      <h3>${L(`settle.${C}`)}</h3>
      ${M.length?M.map(n=>i`<p class="line"><span class="who">${n.from.name} ${S(c2)} ${n.to.name}</span>
              <span class="num">${this.format.money(n.amount)}</span></p>`):i`<p>${L("settle.even")}</p>`}
      <p class="soft small">
        ${r?r.settled_at?L("settle.done",{date:this.format.day(new Date(r.settled_at)),amount:t}):L("settle.done_undated",{amount:t}):L(C==="consumption"&&this.month===w(new Date)?"settle.running":"settle.open")}
        ${r&&(A||Math.abs(r.amount-o)>.005)?i`<strong>${L("settle.changed")}</strong>`:p}
      </p>
      <button type="button" class="btn btn--small" @click=${()=>this.toggle(C,M,!!r)}>
        ${L(r?"settle.unmark":"settle.mark")}
      </button>
    </div>`}toggle(V,C,H){let{store:L,month:M}=this,r=C.length===1?C[0]:void 0,t=Math.round(C.reduce((o,A)=>o+A.amount,0)*100)/100;L.attempt(()=>H?L.unsettle(M,V):L.settle(M,V,t,r?.from.id??null,r?.to.id??null))}comingUp(V,C){let H=this.t,L=h5(V,C),M=S5(V,C);return!L.length&&!M.length?p:i`<section class="card">
      ${L.length?i`<div class="coming">${S(b2)}
            <div>
              <h3>${H("coming.deadlines")}</h3>
              ${L.map(r=>i`<p class="line"><span>${r.expense.description}</span>
                  <span class="num ${a5(r.deadline,C)<=7?"minus":"soft"}">${H("coming.until",{date:this.format.day(r.deadline)})}</span></p>`)}
            </div>
          </div>`:p}
      ${M.length?i`<div class="coming">${S(u2)}
            <div>
              <h3>${H("coming.payments")}</h3>
              ${M.map(r=>i`<p class="line"><span>${r.expense.description} <span class="soft small">${this.format.day(r.date)}</span></span>
                  <span class="num">${this.format.money(r.amount)}</span></p>`)}
            </div>
          </div>`:p}
    </section>`}table(V,C){let H=this.t,L=V.people,M=[["table.own_fixed",C.ownFixed],["table.own_periodic",C.ownPeriodic],["table.own_variable",C.ownVariable],["table.shared_fixed",C.sharedFixed],["table.shared_periodic",C.sharedPeriodic],["table.shared_variable",C.sharedVariable],["table.balance_base",C.baseLoad.balance],["table.balance_variable",C.consumption.balance],["table.savings",C.savings]],r=(o,A)=>i`<td class="num ${A&&o<-.005?"minus":""}">${this.format.money(o)}</td>`,t=(o,A,n=!1)=>i`<tr class=${n?"sum":""}>
      <th scope="row">${H(o)}</th>
      ${L.map(a=>r(A[a.id],n))}${r(s1(A),n)}
    </tr>`;return i`<section class="card">
      <h2>${H("table.title")}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${H("table.position")}</th>
            ${L.map(o=>i`<th scope="col">${o.name}</th>`)}<th scope="col">${H("common.total")}</th></tr></thead>
          <tbody>
            ${t("table.income",C.income,!0)}
            <tr><th scope="row">${H("table.share")}</th>
              ${L.map(o=>i`<td class="num">${this.format.percent(C.share[o.id])}</td>`)}<td></td></tr>
            ${M.filter(([,o])=>L.some(A=>Math.abs(o[A.id])>.005)).map(([o,A])=>t(o,A))}
            ${t("table.expenses",C.expenses,!0)}
            ${t("table.budget",C.budget,!0)}
          </tbody>
        </table>
      </div>
    </section>`}};R1.styles=[u,Z`
      :host { display: block; container-type: inline-size; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 820px) { .grid { grid-template-columns: minmax(300px, 2fr) 3fr; } }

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
    `];var u3=[7,14,30,60],n1=class extends h{constructor(){super(...arguments);this.busy=!1}connectedCallback(){super.connectedCallback(),this.load()}load(){return this.store.attempt(async()=>this.value=await this.store.reminders())}async save(C){let H={...this.value,...C};this.value=H,await this.store.attempt(()=>this.store.setReminders(H.recipients,H.days))||await this.load()}async test(){this.busy=!0,await this.store.attempt(()=>this.store.testReminders(),{text:this.t("remind.sent")}),this.busy=!1}render(){let{t:C,value:H}=this;if(!H)return p;let{recipients:L,days:M,options:r}=H,t=(o,A)=>this.save({recipients:A?[...L,o]:L.filter(n=>n!==o)});return i`<section class="card">
      <h2>${C("remind.title")}</h2>
      <p class="soft">${C("remind.text")}</p>
      ${r.length?i`<div class="group" role="group" aria-labelledby="who"><span class="label" id="who">${C("remind.recipients")}</span>
            ${r.map(o=>i`<label class="check"><input type="checkbox" .checked=${R(L.includes(o.action))}
                @change=${A=>t(o.action,A.target.checked)} />${o.name}</label>`)}</div>`:i`<p>${C("remind.none")}</p>`}
      ${L.length?i`<label class="field">${C("remind.days")}
              <select class="input" @change=${o=>this.save({days:+o.target.value})}>
                ${u3.map(o=>i`<option value=${o} .selected=${o===M}>${C("notice.days",{n:o})}</option>`)}
              </select></label>
            <button type="button" class="btn" ?disabled=${this.busy} @click=${this.test}>${C("remind.test")}</button>`:p}
    </section>`}};n1.styles=[u,Z`
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; cursor: pointer; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
      .btn { align-self: flex-start; }
    `],l([x()],n1.prototype,"value",2),l([x()],n1.prototype,"busy",2);var R5=(e,V)=>{let C=V?";":",",H=L=>L===null?"":typeof L=="number"?V?String(L).replace(".",","):String(L):/[";,\r\n]/.test(L)?`"${L.replaceAll('"','""')}"`:L;return"\uFEFF"+e.map(L=>L.map(H).join(C)).join(`\r
`)},F5=(e,V,C,H)=>{let L=(d,v)=>d.find(y=>y.id===v)?.name??"",M=d=>L(e.people,d),r=d=>L(e.expense_categories,d),t=(...d)=>d.map(v=>C(`csv.${v}`)),o=d=>Math.round(d*100)/100;if(V==="income")return[t("month","person","category","amount"),...[...e.income].sort((d,v)=>d.month.localeCompare(v.month)).map(d=>[d.month.slice(0,7),M(d.person_id),L(e.income_categories,d.category_id),d.amount])];if(V==="bookings")return[t("date","category","place","person","kind","amount","note"),...[...e.variable_expenses].sort((d,v)=>d.date.localeCompare(v.date)).map(d=>[d.date,r(d.category_id),d.place,M(d.person_id),C(`kind.${d.kind}`),d.amount,d.note])];let A=d=>f(d,w(H)),n=d=>[d.description,r(d.category_id),M(d.person_id),C(`kind.${d.kind}`),A(d)],a=d=>[d.amount.toFixed(2),...d.changes.map(v=>`${v.from.slice(0,7)}: ${v.amount.toFixed(2)}`)].join(", "),m=d=>[d.valid_from,d.valid_until,d.notice_period_days,d.renewal_date,d.changes.length?a(d):null];return[t("type","description","category","person","kind","amount","interval","due","per_month","valid_from","valid_until","notice","renewal","changes"),...e.monthly_expenses.map(d=>[C("csv.monthly"),...n(d),1,null,A(d),...m(d)]),...e.periodic_expenses.map(d=>[C("csv.periodic"),...n(d),d.interval_months,Y(j(d,H)),o(A(d)/d.interval_months),...m(d)])]};async function _2(e,V,C){let H=new File([V],e,{type:C});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[H]}))try{await navigator.share({files:[H]});return}catch(r){if(r instanceof DOMException&&r.name==="AbortError")return}let L=URL.createObjectURL(H),M=Object.assign(document.createElement("a"),{href:L,download:e});document.body.append(M),M.click(),M.remove(),setTimeout(()=>URL.revokeObjectURL(L),6e4)}var S3=["people","expense_categories","income_categories"],h3=["expenses","bookings","income"],F1=class extends h{set(V){this.store.attempt(()=>this.store.setHousehold(V)).then(()=>this.requestUpdate())}household(){let{t:V}=this,{name:C,mode:H,variable_enabled:L}=this.store.data.household,M=r=>i`<label class="option">
      <input type="radio" name="mode" .checked=${R(H===r)} @change=${()=>this.set({mode:r})} />
      <span>${V(`settings.${r}`)}</span><span class="soft small">${V(`settings.${r}_help`)}</span>
    </label>`;return i`<section class="card">
      <h2>${V("settings.household")}</h2>
      <label class="field">${V("master.name")}
        <input class="input" maxlength="80" autocomplete="off" .value=${R(C)}
          @change=${r=>{let t=r.target;t.value.trim()?this.set({name:t.value.trim()}):t.value=C}} />
      </label>
      <div class="group" role="radiogroup" aria-labelledby="mode"><span class="label" id="mode">${V("settings.mode")}</span>${M("accrual")}${M("cash")}</div>
      <label class="option">
        <input type="checkbox" .checked=${R(L)} @change=${r=>this.set({variable_enabled:r.target.checked})} />
        <span><strong>${V("settings.variable")}</strong></span><span class="soft small">${V("settings.variable_help")}</span>
      </label>
    </section>`}exports(){let{t:V,store:C}=this,H=C.data,L=Y(new Date),M=()=>_2(`familienbudget-${L}.json`,JSON.stringify({format:2,created_at:new Date().toISOString(),...H},null,2),"application/json"),r=o=>_2(`familienbudget-${V(`csv.file_${o}`)}-${L}.csv`,R5(F5(H,o,A=>V(A),new Date),V("csv.german")==="1"),"text/csv"),t=(o,A)=>i`<button type="button" class="btn" @click=${A}>${S(y2)}${o}</button>`;return i`
      <section class="card">
        <h2>${V("export.title")}</h2>
        <p class="soft">${V("export.text")}</p>
        <div class="btn-row">${t(V("export.button"),M)}</div>
      </section>
      <section class="card">
        <h2>${V("csv.title")}</h2>
        <p class="soft">${V("csv.text")}</p>
        <div class="btn-row">${h3.filter(o=>o!=="bookings"||H.variable_expenses.length).map(o=>t(V(`csv.${o}`),()=>r(o)))}</div>
      </section>`}render(){let{store:V,t:C,format:H}=this;return i`<div class="stack">
      <h1>${C("tab.settings")}</h1>
      ${this.household()}
      ${S3.map(L=>i`<fb-master-list .collection=${L} .store=${V} .t=${C} .format=${H}></fb-master-list>`)}
      <fb-reminder-settings .store=${V} .t=${C} .format=${H}></fb-reminder-settings>
      ${this.exports()}
      <fb-import-card replace .store=${V} .t=${C} .format=${H}></fb-import-card>
    </div>`}};F1.styles=[u,Z`
      .option { display: grid; grid-template-columns: auto 1fr; gap: 0 var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { grid-column: 2; }
    `];var g3=10,J=class extends h{constructor(){super(...arguments);this.names=["",""];this.error="";this.busy=!1;this.submit=async C=>{C.preventDefault(),this.busy=!0,this.error="";try{await this.store.start(this.names.map(H=>H.trim()).filter(Boolean))}catch(H){this.error=v1(H)}this.busy=!1}}render(){let C=this.t;return i`<div class="stack">
      <h1>${C("setup.title")}</h1>
      <p class="soft">${C("setup.text")}</p>
      <fb-import-card .store=${this.store} .t=${C} .format=${this.format}></fb-import-card>
      <section class="card">
        <h2>${C("setup.fresh")}</h2>
        <p class="soft">${C("setup.fresh_text")}</p>
        <form @submit=${this.submit}>
          ${this.names.map((H,L)=>i`<label class="field">${C("setup.person",{n:L+1})}
              <input class="input" maxlength="80" autocomplete="off" .value=${H}
                @input=${M=>this.names=this.names.with(L,M.target.value)} />
            </label>`)}
          <button type="button" class="btn" ?disabled=${this.names.length>=g3} @click=${()=>this.names=[...this.names,""]}>
            ${S(X)}${C("setup.add_person")}
          </button>
          ${this.error?i`<p class="error-text" role="alert">${this.error}</p>`:p}
          <button class="btn btn--primary" ?disabled=${this.busy||!this.names.some(H=>H.trim())}>${C("setup.start")}</button>
        </form>
      </section>
    </div>`}};J.styles=[u,Z`form { display: contents; } .btn { align-self: flex-start; }`],l([x()],J.prototype,"names",2),l([x()],J.prototype,"error",2),l([x()],J.prototype,"busy",2);var C1=class extends k{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return i`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${S(k1)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};C1.styles=[u,Z`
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
    `],l([c()],C1.prototype,"heading",2),l([c({attribute:"close-label"})],C1.prototype,"closeLabel",2),l([q1("dialog")],C1.prototype,"dialog",2);var H2=(e,V,C,H)=>{let L=[],M=(r,t,o,A=null)=>{C.type&&C.type!==r||C.person&&t.person_id!==C.person||C.kind&&t.kind!==C.kind||o&&L.push({type:r,category_id:t.category_id,person_id:t.person_id,amount:o,place:A})};for(let r of e.monthly_expenses)A1(r,V)&&M("monthly",r,f(r,V));for(let r of e.periodic_expenses)A1(r,V)&&M("periodic",r,H==="accrual"?f(r,V)/r.interval_months:x2(r,V)?f(r,V):0);if(e.household.variable_enabled)for(let r of e.variable_expenses)r.date.slice(0,7)===V&&M("variable",r,r.amount,r.place);return L},E5=(e,V,C)=>{let H=new Map;for(let L of e){let M=V(L),r=H.get(M)??{id:M,name:C(M),total:0,people:{}};r.total+=L.amount,r.people[L.person_id]=(r.people[L.person_id]??0)+L.amount,H.set(M,r)}return[...H.values()].filter(L=>L.total>.004).sort((L,M)=>M.total-L.total||L.name.localeCompare(M.name))},_5=(e,V,C)=>{let H=new Map(e.expense_categories.map(t=>[t.id,t.name])),L=H2(e,V,C,"accrual"),M=[1,2,3].flatMap(t=>H2(e,_(V,-t),C,"accrual")),r=(t,o,A)=>t.reduce((n,a)=>a.category_id===o&&(!A||a.type===A)?n+a.amount:n,0);return E5(L,t=>t.category_id,t=>H.get(t)??"—").map(t=>({...t,average:r(M,t.id)/3,mainType:["monthly","periodic","variable"].reduce((o,A)=>r(L,t.id,A)>r(L,t.id,o)?A:o)}))},D2=10,D5=(e,V,C,H,L)=>{let M=H2(e,V,C,"accrual").filter(o=>o.type==="variable"),r=E5(M,o=>o.place??"",o=>o||H);if(r.length<=D2+1)return r;let t={id:"\0others",name:L,total:0,people:{}};for(let o of r.slice(D2)){t.total+=o.total;for(let[A,n]of Object.entries(o.people))t.people[A]=(t.people[A]??0)+n}return[...r.slice(0,D2),t]},N2=["monthly","periodic","variable","savings"],N5=(e,V,C)=>{let H=new Set(e.expense_categories.filter(M=>M.is_savings).map(M=>M.id)),L=!!(C.type||C.person||C.kind);return Array.from({length:12},(M,r)=>{let t=o1(V,r),o={key:t,income:L?null:s1(Y1(e,t).income),monthly:0,periodic:0,variable:0,savings:0};for(let A of H2(e,t,C,e.household.mode))o[H.has(A.category_id)?"savings":A.type]+=A.amount;return o})},V2=e=>N2.reduce((V,C)=>V+e[C],0),W5=(e,V=4)=>{if(e<=0)return[0];let C=e/V,H=10**Math.floor(Math.log10(C)),L=[1,2,2.5,5,10].map(M=>M*H).find(M=>M>=C);return Array.from({length:Math.ceil(e/L-1e-9)+1},(M,r)=>r*L)};var f3={type:"",person:"",kind:""},O3={monthly:"monthly_expenses",periodic:"periodic_expenses",variable:"variable_expenses"},x1=class extends h{constructor(){super(...arguments);this.filter=f3}get filtered(){return!!(this.filter.type||this.filter.person||this.filter.kind)}filters(){let{t:C,filter:H}=this,{people:L,household:M}=this.store.data,r=(t,o,A)=>i`<label class="field small">${C(t)}
      <select class="input" @change=${n=>this.filter={...H,[o]:n.target.value}}>
        ${[["",C("common.all")],...A].map(([n,a])=>i`<option value=${n} .selected=${n===H[o]}>${a}</option>`)}
      </select>
    </label>`;return i`<div class="filters">
      ${r("expenses.segments","type",[["monthly",C("expenses.monthly")],["periodic",C("expenses.periodic")],...M.variable_enabled?[["variable",C("expenses.variable")]]:[]])}
      ${r("field.contract_payer","person",L.map(t=>[t.id,t.name]))}
      ${r("field.kind","kind",[["shared",C("kind.shared")],["own",C("kind.own")]])}
    </div>`}legend(){return i`<div class="legend small">${this.store.data.people.map(C=>i`<span class="person" style="--person:${W(C.color)}">${C.name}</span>`)}</div>`}bars(C,H,L){let{format:M}=this,r=this.store.data.people,t=C.reduce((A,n)=>A+n.total,0),o=Math.max(...C.map(A=>A.total));return i`<div class="bars">
      ${C.map(A=>i`<details>
          <summary>
            <span class="head"><span>${A.name}</span><strong class="num">${M.money(A.total)}</strong></span>
            <span class="bar" style="width:${A.total/o*100}%" aria-hidden="true">
              ${r.filter(n=>A.people[n.id]).map(n=>i`<i style="flex:${A.people[n.id]};--person:${W(n.color)}"></i>`)}
            </span>
            <span class="head soft small">${H(A,t)}</span>
          </summary>
          <div class="detail">
            ${r.map(n=>i`<p class="line small"><span class="person" style="--person:${W(n.color)}">${n.name}</span><span class="num">${M.money(A.people[n.id]??0)}</span></p>`)}
            ${L?.(A)??p}
          </div>
        </details>`)}
      <p class="line total" style="padding-top:var(--sp-3)"><span>${this.t("common.total")}</span><span class="num">${M.money(t)}</span></p>
    </div>`}comparison(C){let{t:H,format:L}=this;if(C.average<.005)return p;let M=C.total-C.average,r=Math.abs(M)>C.average*.15&&Math.abs(M)>5;return i`<span>${H("stats.average",{amount:L.money(C.average)})}
      ${r?i`<span class=${M>0?"up":"down"}>${M>0?"▲":"▼"} ${L.money(Math.abs(M))}</span>`:p}</span>`}show(C){let H={category:C.id,segment:O3[this.filter.type||C.mainType]};this.dispatchEvent(new CustomEvent("show-category",{detail:H}))}render(){let{t:C,format:H,store:L,filter:M}=this,r=L.data,t=H.month(L.month),{year:o}=T(`${L.month}-01`),A=_5(r,L.month,M),n=D5(r,L.month,M,C("stats.no_place"),C("stats.other_places")),a=d=>(v,y)=>i`<span>${C(d,{percent:H.percent(v.total/y)})}</span>`,m=i`<p class="soft">${C(this.filtered?"expenses.no_match":"expenses.empty")}</p>`;return i`<div class="stack">
      ${this.filters()}
      <div class="grid">
        <section class="card">
          <h2>${C("stats.categories",{month:t})}</h2>
          ${A.length?i`${this.legend()}
                ${this.bars(A,(d,v)=>i`${a("stats.share")(d,v)}${this.comparison(d)}`,d=>i`<button type="button" class="btn btn--small" @click=${()=>this.show(d)}>${C("stats.show_entries")}</button>`)}
                ${r.household.mode==="cash"?i`<p class="soft small">${C("stats.accrual_note")}</p>`:p}`:m}
        </section>
        <div class="stack">
          <section class="card">
            <h2>${C(this.filtered?"stats.year_filtered":"stats.year",{year:o})}</h2>
            <fb-year-chart .months=${N5(r,o,M)} .month=${L.month} .t=${C} .format=${H}></fb-year-chart>
            ${this.filtered?i`<p class="soft small">${C("stats.filter_note")}</p>`:p}
          </section>
          ${r.household.variable_enabled&&(!M.type||M.type==="variable")?i`<section class="card">
                <h2>${C("stats.places",{month:t})}</h2>
                ${n.length?i`${this.legend()}${this.bars(n,a("stats.share_variable"))}`:m}
              </section>`:p}
        </div>
      </div>
    </div>`}};x1.styles=[u,Z`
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
    `],l([x()],x1.prototype,"filter",2);var L2=240,W2=10,b3=24,d1=56,y3=2,k3=(e,V,C,H,L)=>{let M=L?Math.min(4,H,C/2):0;return`M${e} ${V+H}V${V+M}q0 ${-M} ${M} ${-M}h${C-2*M}q${M} 0 ${M} ${M}V${V+H}z`},E=class extends k{constructor(){super(...arguments);this.months=[];this.month="";this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(260,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect(),L=(H.width-d1)/12;this.active=Math.min(11,Math.max(0,Math.floor((C.clientX-H.left-d1)/L)))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(11,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){return this.active>=0?this.active:Math.max(0,this.months.findIndex(C=>C.key===this.month))}render(){let{t:C,format:H,months:L,width:M,shown:r}=this,t=L.some(g=>g.income!==null),o=Math.max(...L.map(g=>Math.max(V2(g),g.income??0))),A=W5(o),n=A.at(-1)||1,a=L2-W2-b3,m=g=>W2+a*(1-g/n),d=(M-d1)/12,v=Math.min(24,d*.62),y=g=>d1+d*(g+.5),H1=N2.filter(g=>L.some(s=>s[g]>0)),p1=L.map((g,s)=>{let O=H1.filter(Q=>g[Q]>0),$=0;return O.map((Q,I2)=>{let U2=m($);$+=g[Q];let G2=Math.max(1,U2-m($)-(I2<O.length-1?y3:0));return t1`<path class=${Q} d=${k3(y(s)-v/2,U2-G2,v,G2,I2===O.length-1)}></path>`})}),E1=L.map((g,s)=>`${y(s)},${m(g.income??0)}`).join(" ");return i`
      <svg viewBox="0 0 ${M} ${L2}" height=${L2} tabindex="0" role="img" aria-label=${C("stats.year_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${g=>g.pointerType==="mouse"&&(this.active=-1)}>
        <rect class="band" x=${d1+d*r} y=${W2} width=${d} height=${a} rx="4"></rect>
        ${A.map(g=>t1`<line class="rule" x1=${d1} x2=${M} y1=${m(g)} y2=${m(g)}></line>
          <text x=${d1-8} y=${m(g)+4} text-anchor="end">${H.axis(g)}</text>`)}
        ${p1}
        ${t?t1`<polyline class="line" points=${E1}></polyline>
              <circle class="dot" cx=${y(r)} cy=${m(L[r].income??0)} r="5"></circle>`:p}
        ${L.map((g,s)=>t1`<text class=${s===r?"on":""} x=${y(s)} y=${L2-6} text-anchor="middle">${d<34?H.shortMonth(g.key).slice(0,1):H.shortMonth(g.key)}</text>`)}
      </svg>
      ${this.legend(H1,t,L[r])}
    `}legend(C,H,L){let{t:M,format:r,months:t}=this,o=n=>t.reduce((a,m)=>a+n(m),0),A=(n,a,m="")=>{let d=v=>i`<td class="num ${v<-.005?"minus":""}">${r.money(v)}</td>`;return i`<tr class=${m}><th scope="row">${n}</th>${d(a(L))}${d(o(a))}</tr>`};return i`<table>
      <thead><tr><th></th><th scope="col">${r.shortMonth(L.key)}</th><th scope="col">${L.key.slice(0,4)}</th></tr></thead>
      <tbody>
        ${H?A(i`<i class="key key--line"></i>${M("table.income")}`,n=>n.income??0):p}
        ${C.map(n=>A(i`<i class="key ${n}"></i>${M(`stats.${n}`)}`,a=>a[n]))}
        ${A(M("table.expenses"),V2,"sum")}
        ${H?A(M("table.budget"),n=>(n.income??0)-V2(n),"sum"):p}
      </tbody>
    </table>`}};E.styles=[u,Z`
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
    `],l([c({attribute:!1})],E.prototype,"months",2),l([c({attribute:!1})],E.prototype,"t",2),l([c({attribute:!1})],E.prototype,"format",2),l([c()],E.prototype,"month",2),l([x()],E.prototype,"active",2),l([x()],E.prototype,"width",2);b("fb-sheet",C1);b("fb-month-nav",$1);b("fb-booking-form",N);b("fb-contract-form",F);b("fb-expenses-view",I);b("fb-income-view",T1);b("fb-import-card",U);b("fb-setup-view",J);b("fb-overview-view",R1);b("fb-master-list",G);b("fb-reminder-settings",n1);b("fb-settings-view",F1);b("fb-year-chart",E);b("fb-stats-view",x1);b("family-budget-panel",P);console.info("Familienbudget 0.5.1");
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
