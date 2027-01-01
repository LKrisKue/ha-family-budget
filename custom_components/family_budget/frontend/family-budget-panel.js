/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var V0=Object.defineProperty;var L0=Object.getOwnPropertyDescriptor;var l=(r,L,C,H)=>{for(var V=H>1?void 0:H?L0(L,C):L,e=r.length-1,t;e>=0;e--)(t=r[e])&&(V=(H?t(L,C,V):t(V))||V);return H&&V&&V0(L,C,V),V};var P=(r,L)=>{customElements.get(r)||customElements.define(r,L)};var s2=globalThis,v2=s2.ShadowRoot&&(s2.ShadyCSS===void 0||s2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,q2=Symbol(),U5=new WeakMap,q1=class{constructor(L,C,H){if(this._$cssResult$=!0,H!==q2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=L,this.t=C}get styleSheet(){let L=this.o,C=this.t;if(v2&&L===void 0){let H=C!==void 0&&C.length===1;H&&(L=U5.get(C)),L===void 0&&((this.o=L=new CSSStyleSheet).replaceSync(this.cssText),H&&U5.set(C,L))}return L}toString(){return this.cssText}},G5=r=>new q1(typeof r=="string"?r:r+"",void 0,q2),u=(r,...L)=>{let C=r.length===1?r[0]:L.reduce((H,V,e)=>H+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(V)+r[e+1],r[0]);return new q1(C,r,q2)},Q5=(r,L)=>{if(v2)r.adoptedStyleSheets=L.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of L){let H=document.createElement("style"),V=s2.litNonce;V!==void 0&&H.setAttribute("nonce",V),H.textContent=C.cssText,r.appendChild(H)}},j2=v2?r=>r:r=>r instanceof CSSStyleSheet?(L=>{let C="";for(let H of L.cssRules)C+=H.cssText;return G5(C)})(r):r;var{is:e0,defineProperty:r0,getOwnPropertyDescriptor:t0,getOwnPropertyNames:M0,getOwnPropertySymbols:i0,getPrototypeOf:o0}=Object,x2=globalThis,K5=x2.trustedTypes,a0=K5?K5.emptyScript:"",n0=x2.reactiveElementPolyfillSupport,j1=(r,L)=>r,Y1={toAttribute(r,L){switch(L){case Boolean:r=r?a0:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,L){let C=r;switch(L){case Boolean:C=r!==null;break;case Number:C=r===null?null:Number(r);break;case Object:case Array:try{C=JSON.parse(r)}catch{C=null}}return C}},c2=(r,L)=>!e0(r,L),q5={attribute:!0,type:String,converter:Y1,reflect:!1,useDefault:!1,hasChanged:c2};Symbol.metadata??=Symbol("metadata"),x2.litPropertyMetadata??=new WeakMap;var d1=class extends HTMLElement{static addInitializer(L){this._$Ei(),(this.l??=[]).push(L)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(L,C=q5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(L)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(L,C),!C.noAccessor){let H=Symbol(),V=this.getPropertyDescriptor(L,H,C);V!==void 0&&r0(this.prototype,L,V)}}static getPropertyDescriptor(L,C,H){let{get:V,set:e}=t0(this.prototype,L)??{get(){return this[C]},set(t){this[C]=t}};return{get:V,set(t){let M=V?.call(this);e?.call(this,t),this.requestUpdate(L,M,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(L){return this.elementProperties.get(L)??q5}static _$Ei(){if(this.hasOwnProperty(j1("elementProperties")))return;let L=o0(this);L.finalize(),L.l!==void 0&&(this.l=[...L.l]),this.elementProperties=new Map(L.elementProperties)}static finalize(){if(this.hasOwnProperty(j1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j1("properties"))){let C=this.properties,H=[...M0(C),...i0(C)];for(let V of H)this.createProperty(V,C[V])}let L=this[Symbol.metadata];if(L!==null){let C=litPropertyMetadata.get(L);if(C!==void 0)for(let[H,V]of C)this.elementProperties.set(H,V)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let V=this._$Eu(C,H);V!==void 0&&this._$Eh.set(V,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(L){let C=[];if(Array.isArray(L)){let H=new Set(L.flat(1/0).reverse());for(let V of H)C.unshift(j2(V))}else L!==void 0&&C.push(j2(L));return C}static _$Eu(L,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof L=="string"?L.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(L=>this.enableUpdating=L),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(L=>L(this))}addController(L){(this._$EO??=new Set).add(L),this.renderRoot!==void 0&&this.isConnected&&L.hostConnected?.()}removeController(L){this._$EO?.delete(L)}_$E_(){let L=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(L.set(H,this[H]),delete this[H]);L.size>0&&(this._$Ep=L)}createRenderRoot(){let L=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Q5(L,this.constructor.elementStyles),L}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(L=>L.hostConnected?.())}enableUpdating(L){}disconnectedCallback(){this._$EO?.forEach(L=>L.hostDisconnected?.())}attributeChangedCallback(L,C,H){this._$AK(L,H)}_$ET(L,C){let H=this.constructor.elementProperties.get(L),V=this.constructor._$Eu(L,H);if(V!==void 0&&H.reflect===!0){let e=(H.converter?.toAttribute!==void 0?H.converter:Y1).toAttribute(C,H.type);this._$Em=L,e==null?this.removeAttribute(V):this.setAttribute(V,e),this._$Em=null}}_$AK(L,C){let H=this.constructor,V=H._$Eh.get(L);if(V!==void 0&&this._$Em!==V){let e=H.getPropertyOptions(V),t=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:Y1;this._$Em=V;let M=t.fromAttribute(C,e.type);this[V]=M??this._$Ej?.get(V)??M,this._$Em=null}}requestUpdate(L,C,H,V=!1,e){if(L!==void 0){let t=this.constructor;if(V===!1&&(e=this[L]),H??=t.getPropertyOptions(L),!((H.hasChanged??c2)(e,C)||H.useDefault&&H.reflect&&e===this._$Ej?.get(L)&&!this.hasAttribute(t._$Eu(L,H))))return;this.C(L,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(L,C,{useDefault:H,reflect:V,wrapped:e},t){H&&!(this._$Ej??=new Map).has(L)&&(this._$Ej.set(L,t??C??this[L]),e!==!0||t!==void 0)||(this._$AL.has(L)||(this.hasUpdated||H||(C=void 0),this._$AL.set(L,C)),V===!0&&this._$Em!==L&&(this._$Eq??=new Set).add(L))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let L=this.scheduleUpdate();return L!=null&&await L,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[V,e]of this._$Ep)this[V]=e;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[V,e]of H){let{wrapped:t}=e,M=this[V];t!==!0||this._$AL.has(V)||M===void 0||this.C(V,void 0,e,M)}}let L=!1,C=this._$AL;try{L=this.shouldUpdate(C),L?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw L=!1,this._$EM(),H}L&&this._$AE(C)}willUpdate(L){}_$AE(L){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(L)),this.updated(L)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(L){return!0}update(L){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(L){}firstUpdated(L){}};d1.elementStyles=[],d1.shadowRootOptions={mode:"open"},d1[j1("elementProperties")]=new Map,d1[j1("finalized")]=new Map,n0?.({ReactiveElement:d1}),(x2.reactiveElementVersions??=[]).push("2.1.2");var X2=globalThis,j5=r=>r,u2=X2.trustedTypes,Y5=u2?u2.createPolicy("lit-html",{createHTML:r=>r}):void 0,J2="$lit$",p1=`lit$${Math.random().toFixed(9).slice(2)}$`,C5="?"+p1,A0=`<${C5}>`,f1=document,J1=()=>f1.createComment(""),C2=r=>r===null||typeof r!="object"&&typeof r!="function",H5=Array.isArray,L3=r=>H5(r)||typeof r?.[Symbol.iterator]=="function",Y2=`[ 	
\f\r]`,X1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,X5=/-->/g,J5=/>/g,h1=RegExp(`>|${Y2}(?:([^\\s"'>=/]+)(${Y2}*=${Y2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),C3=/'/g,H3=/"/g,e3=/^(?:script|style|textarea|title)$/i,V5=r=>(L,...C)=>({_$litType$:r,strings:L,values:C}),a=V5(1),W=V5(2),H7=V5(3),J=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),V3=new WeakMap,S1=f1.createTreeWalker(f1,129);function r3(r,L){if(!H5(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Y5!==void 0?Y5.createHTML(L):L}var t3=(r,L)=>{let C=r.length-1,H=[],V,e=L===2?"<svg>":L===3?"<math>":"",t=X1;for(let M=0;M<C;M++){let i=r[M],n,d,o=-1,A=0;for(;A<i.length&&(t.lastIndex=A,d=t.exec(i),d!==null);)A=t.lastIndex,t===X1?d[1]==="!--"?t=X5:d[1]!==void 0?t=J5:d[2]!==void 0?(e3.test(d[2])&&(V=RegExp("</"+d[2],"g")),t=h1):d[3]!==void 0&&(t=h1):t===h1?d[0]===">"?(t=V??X1,o=-1):d[1]===void 0?o=-2:(o=t.lastIndex-d[2].length,n=d[1],t=d[3]===void 0?h1:d[3]==='"'?H3:C3):t===H3||t===C3?t=h1:t===X5||t===J5?t=X1:(t=h1,V=void 0);let p=t===h1&&r[M+1].startsWith("/>")?" ":"";e+=t===X1?i+A0:o>=0?(H.push(n),i.slice(0,o)+J2+i.slice(o)+p1+p):i+p1+(o===-2?M:p)}return[r3(r,e+(r[C]||"<?>")+(L===2?"</svg>":L===3?"</math>":"")),H]},H2=class r{constructor({strings:L,_$litType$:C},H){let V;this.parts=[];let e=0,t=0,M=L.length-1,i=this.parts,[n,d]=t3(L,C);if(this.el=r.createElement(n,H),S1.currentNode=this.el.content,C===2||C===3){let o=this.el.content.firstChild;o.replaceWith(...o.childNodes)}for(;(V=S1.nextNode())!==null&&i.length<M;){if(V.nodeType===1){if(V.hasAttributes())for(let o of V.getAttributeNames())if(o.endsWith(J2)){let A=d[t++],p=V.getAttribute(o).split(p1),s=/([.?@])?(.*)/.exec(A);i.push({type:1,index:e,name:s[2],strings:p,ctor:s[1]==="."?h2:s[1]==="?"?S2:s[1]==="@"?f2:b1}),V.removeAttribute(o)}else o.startsWith(p1)&&(i.push({type:6,index:e}),V.removeAttribute(o));if(e3.test(V.tagName)){let o=V.textContent.split(p1),A=o.length-1;if(A>0){V.textContent=u2?u2.emptyScript:"";for(let p=0;p<A;p++)V.append(o[p],J1()),S1.nextNode(),i.push({type:2,index:++e});V.append(o[A],J1())}}}else if(V.nodeType===8)if(V.data===C5)i.push({type:2,index:e});else{let o=-1;for(;(o=V.data.indexOf(p1,o+1))!==-1;)i.push({type:7,index:e}),o+=p1.length-1}e++}}static createElement(L,C){let H=f1.createElement("template");return H.innerHTML=L,H}};function g1(r,L,C=r,H){if(L===J)return L;let V=H!==void 0?C._$Co?.[H]:C._$Cl,e=C2(L)?void 0:L._$litDirective$;return V?.constructor!==e&&(V?._$AO?.(!1),e===void 0?V=void 0:(V=new e(r),V._$AT(r,C,H)),H!==void 0?(C._$Co??=[])[H]=V:C._$Cl=V),V!==void 0&&(L=g1(r,V._$AS(r,L.values),V,H)),L}var Z2=class{constructor(L,C){this._$AV=[],this._$AN=void 0,this._$AD=L,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(L){let{el:{content:C},parts:H}=this._$AD,V=(L?.creationScope??f1).importNode(C,!0);S1.currentNode=V;let e=S1.nextNode(),t=0,M=0,i=H[0];for(;i!==void 0;){if(t===i.index){let n;i.type===2?n=new R1(e,e.nextSibling,this,L):i.type===1?n=new i.ctor(e,i.name,i.strings,this,L):i.type===6&&(n=new g2(e,this,L)),this._$AV.push(n),i=H[++M]}t!==i?.index&&(e=S1.nextNode(),t++)}return S1.currentNode=f1,V}p(L){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(L,H,C),C+=H.strings.length-2):H._$AI(L[C])),C++}},R1=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(L,C,H,V){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=L,this._$AB=C,this._$AM=H,this.options=V,this._$Cv=V?.isConnected??!0}get parentNode(){let L=this._$AA.parentNode,C=this._$AM;return C!==void 0&&L?.nodeType===11&&(L=C.parentNode),L}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(L,C=this){L=g1(this,L,C),C2(L)?L===m||L==null||L===""?(this._$AH!==m&&this._$AR(),this._$AH=m):L!==this._$AH&&L!==J&&this._(L):L._$litType$!==void 0?this.$(L):L.nodeType!==void 0?this.T(L):L3(L)?this.k(L):this._(L)}O(L){return this._$AA.parentNode.insertBefore(L,this._$AB)}T(L){this._$AH!==L&&(this._$AR(),this._$AH=this.O(L))}_(L){this._$AH!==m&&C2(this._$AH)?this._$AA.nextSibling.data=L:this.T(f1.createTextNode(L)),this._$AH=L}$(L){let{values:C,_$litType$:H}=L,V=typeof H=="number"?this._$AC(L):(H.el===void 0&&(H.el=H2.createElement(r3(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===V)this._$AH.p(C);else{let e=new Z2(V,this),t=e.u(this.options);e.p(C),this.T(t),this._$AH=e}}_$AC(L){let C=V3.get(L.strings);return C===void 0&&V3.set(L.strings,C=new H2(L)),C}k(L){H5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,V=0;for(let e of L)V===C.length?C.push(H=new r(this.O(J1()),this.O(J1()),this,this.options)):H=C[V],H._$AI(e),V++;V<C.length&&(this._$AR(H&&H._$AB.nextSibling,V),C.length=V)}_$AR(L=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);L!==this._$AB;){let H=j5(L).nextSibling;j5(L).remove(),L=H}}setConnected(L){this._$AM===void 0&&(this._$Cv=L,this._$AP?.(L))}},b1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(L,C,H,V,e){this.type=1,this._$AH=m,this._$AN=void 0,this.element=L,this.name=C,this._$AM=V,this.options=e,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=m}_$AI(L,C=this,H,V){let e=this.strings,t=!1;if(e===void 0)L=g1(this,L,C,0),t=!C2(L)||L!==this._$AH&&L!==J,t&&(this._$AH=L);else{let M=L,i,n;for(L=e[0],i=0;i<e.length-1;i++)n=g1(this,M[H+i],C,i),n===J&&(n=this._$AH[i]),t||=!C2(n)||n!==this._$AH[i],n===m?L=m:L!==m&&(L+=(n??"")+e[i+1]),this._$AH[i]=n}t&&!V&&this.j(L)}j(L){L===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,L??"")}},h2=class extends b1{constructor(){super(...arguments),this.type=3}j(L){this.element[this.name]=L===m?void 0:L}},S2=class extends b1{constructor(){super(...arguments),this.type=4}j(L){this.element.toggleAttribute(this.name,!!L&&L!==m)}},f2=class extends b1{constructor(L,C,H,V,e){super(L,C,H,V,e),this.type=5}_$AI(L,C=this){if((L=g1(this,L,C,0)??m)===J)return;let H=this._$AH,V=L===m&&H!==m||L.capture!==H.capture||L.once!==H.once||L.passive!==H.passive,e=L!==m&&(H===m||V);V&&this.element.removeEventListener(this.name,this,H),e&&this.element.addEventListener(this.name,this,L),this._$AH=L}handleEvent(L){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,L):this._$AH.handleEvent(L)}},g2=class{constructor(L,C,H){this.element=L,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(L){g1(this,L)}},M3={M:J2,P:p1,A:C5,C:1,L:t3,R:Z2,D:L3,V:g1,I:R1,H:b1,N:S2,U:f2,B:h2,F:g2},d0=X2.litHtmlPolyfillSupport;d0?.(H2,R1),(X2.litHtmlVersions??=[]).push("3.3.3");var i3=(r,L,C)=>{let H=C?.renderBefore??L,V=H._$litPart$;if(V===void 0){let e=C?.renderBefore??null;H._$litPart$=V=new R1(L.insertBefore(J1(),e),e,void 0,C??{})}return V._$AI(r),V};var L5=globalThis,F=class extends d1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let L=super.createRenderRoot();return this.renderOptions.renderBefore??=L.firstChild,L}update(L){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(L),this._$Do=i3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return J}};F._$litElement$=!0,F.finalized=!0,L5.litElementHydrateSupport?.({LitElement:F});var p0=L5.litElementPolyfillSupport;p0?.({LitElement:F});(L5.litElementVersions??=[]).push("4.2.2");var m0={attribute:!0,type:String,converter:Y1,reflect:!1,hasChanged:c2},l0=(r=m0,L,C)=>{let{kind:H,metadata:V}=C,e=globalThis.litPropertyMetadata.get(V);if(e===void 0&&globalThis.litPropertyMetadata.set(V,e=new Map),H==="setter"&&((r=Object.create(r)).wrapped=!0),e.set(C.name,r),H==="accessor"){let{name:t}=C;return{set(M){let i=L.get.call(this);L.set.call(this,M),this.requestUpdate(t,i,r,!0,M)},init(M){return M!==void 0&&this.C(t,void 0,r,M),M}}}if(H==="setter"){let{name:t}=C;return function(M){let i=this[t];L.call(this,M),this.requestUpdate(t,i,r,!0,M)}}throw Error("Unsupported decorator location: "+H)};function Z(r){return(L,C)=>typeof C=="object"?l0(r,L,C):((H,V,e)=>{let t=V.hasOwnProperty(e);return V.constructor.createProperty(e,H),t?Object.getOwnPropertyDescriptor(V,e):void 0})(r,L,C)}function v(r){return Z({...r,state:!0,attribute:!1})}var O1=(r,L,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof L!="object"&&Object.defineProperty(r,L,C),C);function x1(r,L){return(C,H,V)=>{let e=t=>t.renderRoot?.querySelector(r)??null;if(L){let{get:t,set:M}=typeof H=="object"?C:V??(()=>{let i=Symbol();return{get(){return this[i]},set(n){this[i]=n}}})();return O1(C,H,{get(){let i=t.call(this);return i===void 0&&(i=e(this),(i!==null||this.hasUpdated)&&M.call(this,i)),i}})}return O1(C,H,{get(){return e(this)}})}}var N=r=>({year:+r.slice(0,4),month:+r.slice(5,7)-1,day:+r.slice(8,10)}),s0=(r,L)=>new Date(r,L+1,0).getDate(),V2=(r,L)=>{let C=r.year*12+r.month+L,H=Math.floor(C/12),V=C-H*12;return new Date(H,V,Math.min(r.day,s0(H,V)))},y1=(r,L)=>`${r}-${String(L+1).padStart(2,"0")}`,y=r=>y1(r.getFullYear(),r.getMonth()),U=r=>`${y(r)}-${String(r.getDate()).padStart(2,"0")}`,L2=r=>{let{year:L,month:C}=N(`${r}-01`);return U(new Date(L,C+1,0))},T=r=>V2(N(r),0),B=(r,L)=>{let{year:C,month:H}=N(`${r}-01`);return y(new Date(C,H+L,1))},F1=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()),o3=(r,L)=>Math.round((F1(r).getTime()-F1(L).getTime())/864e5);var k1=(r,L)=>L.date.localeCompare(r.date)||(L.created_at??"").localeCompare(r.created_at??""),a3=r=>{let L=new Map;for(let C of r)L.set(C,(L.get(C)??0)+1);return L},v0=120,n3=(r,L,C)=>{let H=a3([...L].sort(k1).slice(0,v0).map(V=>V[C]??""));return[...r].sort((V,e)=>(H.get(e.id)??0)-(H.get(V.id)??0)||V.name.localeCompare(e.name))},e5=(r,L)=>n3(r,L,"category_id"),A3=(r,L)=>n3(r,L,"payment_method_id"),d3=r=>[...a3(r.flatMap(L=>L.place??[]))].sort((L,C)=>C[1]-L[1]).map(([L])=>L),p3=(r,L,C)=>{let H=e=>r.reduce((t,M)=>M.category_id===L&&M.date.slice(0,7)===e?t+M.amount:t,0),V=[1,2,3].map(e=>H(B(C,-e))).filter(e=>e>0);return{spent:H(C),average:V.length?V.reduce((e,t)=>e+t,0)/V.length:0}},m3=r=>{let L=new Map;for(let C of[...r].sort(k1))L.set(C.date,[...L.get(C.date)??[],C]);return[...L].map(([C,H])=>({date:C,items:H,sum:H.reduce((V,e)=>V+e.amount,0)}))};function r5(r,L){let C=new Intl.NumberFormat(r,{style:"currency",currency:L}),H=new Intl.NumberFormat(r,{style:"percent",maximumFractionDigits:1}),V=new Intl.NumberFormat(r,{minimumFractionDigits:2,maximumFractionDigits:2}),e=new Intl.NumberFormat(r,{minimumFractionDigits:2,maximumFractionDigits:3}),t=new Intl.NumberFormat(r,{maximumFractionDigits:1}),M=new Intl.DateTimeFormat(r,{month:"short"}),i=new Intl.DateTimeFormat(r,{weekday:"short",day:"numeric",month:"long"}),n=new Intl.DateTimeFormat(r,{month:"long",year:"numeric"}),d=new Intl.DateTimeFormat(r,{day:"2-digit",month:"2-digit",year:"numeric"});return{money:o=>C.format(Math.abs(o)<.005?0:o),percent:o=>H.format(o),decimal:o=>V.format(o),plain:o=>e.format(o),axis:(o,A)=>A>=1e4&&o?`${t.format(o/1e3)}k`:t.format(o),month:o=>n.format(T(`${o}-01`)),shortMonth:o=>M.format(T(`${o}-01`)),weekday:o=>i.format(o),day:o=>d.format(o)}}var w=r=>{let L=r.replace(/[^0-9.,]/g,""),C=/^(.*)[.,](\d{1,2})$/.exec(L);return+`${(C?C[1]:L).replace(/[.,]/g,"")||0}.${C?C[2]:0}`},b2=r=>Number.parseFloat(r.replace(",","."));var $=(r,L)=>r.changes.findLast(C=>C.from.slice(0,7)<=L)?.amount??r.amount,t5=(r,L)=>r.changes.findLast(C=>C.from.slice(0,7)<=L)?.from.slice(0,7)??null,M5=({amount:r,changes:L})=>({amount:r,changes:L.filter((C,H)=>C.amount!==(H?L[H-1].amount:r))}),w1=(r,L,C)=>{let H=r.changes.filter(V=>V.from.slice(0,7)!==L);return M5({amount:r.amount,changes:[...H,{from:`${L}-01`,amount:C}].sort((V,e)=>V.from.localeCompare(e.from))})},i5=(r,L,C)=>{let H=t5(r,L);return M5(H===null?{amount:C,changes:r.changes}:{amount:r.amount,changes:r.changes.map(V=>V.from.slice(0,7)===H?{...V,amount:C}:V)})},l3=(r,L,C)=>w1(i5(r,B(L,-1),C),L,$(r,L)),s3=(r,L)=>M5({amount:r.amount,changes:r.changes.filter(C=>C.from!==L)}),G=(r,L)=>(!r.valid_from||r.valid_from.slice(0,7)<=L)&&(!r.valid_until||r.valid_until.slice(0,7)>=L);var A5=r=>r.monthly_expenses.filter(L=>!!L.loan),O2={repaid:0,interest:0,drawn:0,adjusted:0,opened:0},y2=(r,L)=>({repaid:r.repaid+(L.repaid??0),interest:r.interest+(L.interest??0),drawn:r.drawn+(L.drawn??0),adjusted:r.adjusted+(L.adjusted??0),opened:r.opened+(L.opened??0)}),d5=r=>r.opened+r.drawn+r.adjusted-r.repaid,x0=600,o5=.005,m1=r=>Math.round(r*100)/100,a5=r=>{let{year:L,month:C,day:H}=N(r);return(L*12+C)*30+Math.min(H,30)},n5=r=>!!r.valid_from&&r.valid_from.slice(0,7)>=r.loan.balance_date.slice(0,7);function e2(r,L){let{loan:C}=r,H=a5(C.balance_date),V=a5(`${y(L)}-${String(L.getDate()).padStart(2,"0")}`),e=y(L),t=C.balance_date.slice(0,7),M=C.bookings.at(-1)?.date.slice(0,7)??"",i=r.changes.at(-1)?.from.slice(0,7)??"",n=C.balance,d=0,o=H;if(!n5(r)){let x=Math.min(C.payment_day,30),S=((H-x)%30+30)%30;d=C.balance*$(C.interest,t)*S/36e3}let A=new Map,p=[],s=new Map,k=H<=V?n:0,D=0,f=null,z=0,c=!1;H<=V&&A.set(t,y2(O2,n5(r)?{opened:C.balance}:{}));for(let x=0;;x++){let S=B(t,x),{year:I,month:R}=N(`${S}-01`),v1=(I*12+R)*30,A1=$(C.interest,S),q={repaid:0,interest:0,extra:0,drawn:0},l2=g=>{d+=n*A1*(g-o)/36e3,o=g},G2=C.bookings.filter(g=>g.date.startsWith(S)).map(g=>({day:a5(g.date),order:{draw:1,extra:2,balance:3}[g.type],run:()=>{let Q=n;return n=g.type==="draw"?m1(n+g.amount):g.type==="extra"?m1(Math.max(0,n-g.amount)):g.amount,g.type==="draw"&&(q.drawn+=g.amount),g.type==="extra"&&(q.extra+=Q-n,q.repaid+=Q-n),g.type==="draw"?{drawn:g.amount}:g.type==="extra"?{repaid:Q-n}:{adjusted:n-Q}}})),Q2=v1+Math.min(C.payment_day,30);Q2>H&&G2.push({day:Q2,order:0,run:()=>{let g=m1(d);d=0;let Q=n+g,K2=G(r,S)?C.repayment?m1(g+Math.min(n,Math.max(C.repayment.amount,n*(C.repayment.percent??0)/100))):$(r,S):0,_1=K2&&Q-K2<1?Q:K2,z5=n;return n=m1(Q-_1),q.interest+=Math.min(g,_1),q.repaid+=Math.max(0,_1-g),s.set(S,{total:_1,interest:Math.min(g,_1),ahead:Q2>V}),z5>0&&n<o5&&(z=m1(_1)),{interest:g,repaid:z5-n}}}),G2.sort((g,Q)=>g.day-Q.day||g.order-Q.order);for(let g of G2){l2(g.day);let Q=g.run();g.day<=V?(A.set(S,y2(A.get(S)??O2,Q)),k=n):D+=Q.interest??0}if(l2(v1+30),p.push({key:S,balance:n,forecast:S>=e,...q}),S<e||S<M)continue;if(n<o5){let g=p.length-1;for(;g>0&&p[g-1].balance<o5;)g--;f=p[g].key;break}if(r.valid_until&&r.valid_until.slice(0,7)<=S)break;let C0=C.repayment?G(r,S):$(r,S)>n*A1/1200,H0=S<i||(C.interest.changes.at(-1)?.from.slice(0,7)??"")>S||!!r.valid_from&&r.valid_from.slice(0,7)>S;if(!C0&&!H0||x>x0){c=!0;break}}return{months:p,payments:s,balance:k,past:A,paidOff:f,finalPayment:f?z:0,residual:f||c?0:n,endless:c,interestAhead:m1(D)}}function v3(r){let L=H=>H.repaid+H.interest+H.drawn>0,C=r.slice(Math.max(0,r.findIndex(L)),r.findLastIndex(L)+1);return[...new Set(C.map(H=>H.key.slice(0,4)))].map(H=>{let V=C.filter(t=>t.key.startsWith(H)),e=t=>m1(V.reduce((M,i)=>M+i[t],0));return{year:H,repaid:e("repaid"),interest:e("interest"),balance:V.at(-1).balance,months:V}})}var c0=12,k2=(r,L)=>{let C=B(y(L),1-c0);return[...r.past].reduce((H,[V,e])=>V>=C?y2(H,e):H,O2)},x3=r=>r.reduce((L,C)=>y2(L,C),O2);function c3(r,L,C,H){if(!r.length)return[];let V=r.map(p=>p.loan.balance_date.slice(0,7)),e=V.filter((p,s)=>!n5(r[s])),t=e.length?e.reduce((p,s)=>p>s?p:s):V.reduce((p,s)=>p<s?p:s),M=y(C),i=B(M,H),n=L.map(p=>p.months.at(-1).key),d=[n.reduce((p,s)=>p>s?p:s),i].sort()[0],o=L.map(p=>new Map(p.months.map(s=>[s.key,s.balance]))),A=[];for(let p=t;p<=d;p=B(p,1)){let s=o.reduce((k,D,f)=>k+(D.get(p)??(p>n[f]?L[f].months.at(-1).balance:0)),0);A.push({key:p,balance:m1(s),forecast:p>=M})}return A}var u3=new WeakMap,w2=r=>{if(!("loan"in r)||!r.loan?.repayment)return null;let L=u3.get(r);return L||u3.set(r,L=e2(r,new Date).payments),L},r2=(r,L)=>!!w2(r)&&(w2(r).has(L)||L>r.loan.balance_date.slice(0,7)),E=(r,L)=>r2(r,L)?w2(r).get(L)?.total??0:$(r,L),$2=(r,L)=>{let C={amount:r.amount,changes:r.changes};for(let[H,V]of w2(r)??[])H<=y(L)&&(C=w1(C,H,V.total));return C};var C1=(r,L)=>r.specials.reduce((C,H)=>H.date.slice(0,7)===L?C+H.amount:C,0),D1=(r,L)=>G(r,L)?"active":r.valid_from&&r.valid_from.slice(0,7)>L?"planned":"ended",t2=(r,L)=>{let C=N(r.due_date),H=N(`${L}-01`);return((H.year-C.year)*12+H.month-C.month)%r.interval_months===0},l1=(r,L)=>{let C=N(r.due_date),H=F1(L),V=(H.getFullYear()-C.year)*12+H.getMonth()-C.month,e=Math.floor(V/r.interval_months);for(;V2(C,e*r.interval_months)<H;)e++;return V2(C,e*r.interval_months)},M2=(r,L)=>{if(!r.notice_period_days)return null;let C;if(r.renewal_date){let V=V2(N(r.renewal_date),0);C=V>=F1(L)?V:l1({due_date:r.renewal_date,interval_months:12},L)}else if(r.interval_months&&r.due_date)C=l1({due_date:r.due_date,interval_months:r.interval_months},L);else return null;if(r.valid_until&&T(r.valid_until)<=C)return null;let H=new Date(C);return H.setDate(H.getDate()-r.notice_period_days),{deadline:H,renewal:C}},E1=r=>Object.values(r).reduce((L,C)=>L+C,0);function P2(r,L){let{people:C,household:H}=r,V=new Set(r.expense_categories.filter(x=>x.is_savings).map(x=>x.id)),e=()=>Object.fromEntries(C.map(x=>[x.id,0])),t=x=>Object.fromEntries(C.map(S=>[S.id,x(S.id)])),M=e(),i=e(),n=e(),d={own:e(),shared:e()},o={own:e(),shared:e()},A={own:e(),shared:e()},p=(x,S,I)=>{(V.has(S.category_id)?i:x[S.kind])[S.person_id]+=I};for(let x of r.income)x.month.slice(0,7)===L&&(M[x.person_id]+=x.amount);for(let x of r.monthly_expenses)p(d,x,(G(x,L)?E(x,L):0)+C1(x,L));for(let x of r.periodic_expenses){if(p(o,x,C1(x,L)),!G(x,L))continue;let S=$(x,L),I=S/x.interval_months;n[x.person_id]+=I,p(o,x,H.mode==="accrual"?I:t2(x,L)?S:0)}if(H.variable_enabled)for(let x of r.variable_expenses)x.date.slice(0,7)===L&&p(A,x,x.amount);let s=E1(M),k=t(x=>s?M[x]/s:0),D=x=>{let S=E1(x),I=t(R=>s?S*k[R]:x[R]);return{actual:x,target:I,total:S,balance:t(R=>I[R]-x[R])}},f=D(t(x=>d.shared[x]+o.shared[x])),z=D(A.shared),c=t(x=>d.own[x]+o.own[x]+A.own[x]+i[x]+f.target[x]+z.target[x]);return{income:M,share:k,totalIncome:s,ownFixed:d.own,ownPeriodic:o.own,ownVariable:A.own,sharedFixed:d.shared,sharedPeriodic:o.shared,sharedVariable:A.shared,savings:i,provision:n,baseLoad:f,consumption:z,expenses:c,budget:t(x=>M[x]-c[x])}}function p5(r,L){let C=r.map(M=>({person:M,cents:Math.round(L[M.id]*100)})),H=C.filter(M=>M.cents>0).sort((M,i)=>i.cents-M.cents),V=C.filter(M=>M.cents<0).sort((M,i)=>M.cents-i.cents),e=[],t=0;for(let M of H)for(;M.cents>0&&t<V.length;){let i=V[t],n=Math.min(M.cents,-i.cents);e.push({from:M.person,to:i.person,amount:n/100}),M.cents-=n,i.cents+=n,i.cents===0&&t++}return e}var Z3=(r,L)=>Object.fromEntries(Object.keys(r).map(C=>[C,r[C]+L[C]])),h3=(r,L,C=14)=>r.periodic_expenses.map(H=>({expense:H,date:l1(H,L)})).map(H=>({...H,amount:$(H.expense,y(H.date))})).filter(({expense:H,date:V})=>G(H,y(V))).filter(({date:H})=>H<=new Date(L.getFullYear(),L.getMonth(),L.getDate()+C)).sort((H,V)=>H.date.getTime()-V.date.getTime()),S3=(r,L,C=60)=>{let H=F1(L),V=new Date(H.getFullYear(),H.getMonth(),H.getDate()+C);return[...r.monthly_expenses,...r.periodic_expenses].flatMap(e=>{let t=M2(e,L);return t&&t.deadline>=H&&t.deadline<=V?[{expense:e,...t}]:[]}).sort((e,t)=>e.deadline.getTime()-t.deadline.getTime())};var i2=(r,L,C,H)=>{let V=[],e=(t,M,i,n=null)=>{C.type&&C.type!==t||C.person&&M.person_id!==C.person||C.kind&&M.kind!==C.kind||i&&V.push({type:t,category_id:M.category_id,person_id:M.person_id,amount:i,place:n})};for(let t of r.monthly_expenses)e("monthly",t,(G(t,L)?E(t,L):0)+C1(t,L));for(let t of r.periodic_expenses)e("periodic",t,C1(t,L)),G(t,L)&&e("periodic",t,H==="accrual"?$(t,L)/t.interval_months:t2(t,L)?$(t,L):0);if(r.household.variable_enabled)for(let t of r.variable_expenses)t.date.slice(0,7)===L&&e("variable",t,t.amount,t.place);return V},f3=(r,L,C)=>{let H=new Map;for(let V of r){let e=L(V),t=H.get(e)??{id:e,name:C(e),total:0,people:{}};t.total+=V.amount,t.people[V.person_id]=(t.people[V.person_id]??0)+V.amount,H.set(e,t)}return[...H.values()].filter(V=>V.total>.004).sort((V,e)=>e.total-V.total||V.name.localeCompare(e.name))},g3=(r,L)=>{let C=new Map;for(let H of i2(r,L,{type:"",person:"",kind:""},"accrual"))C.set(H.category_id,(C.get(H.category_id)??0)+H.amount);return C},b3=(r,L,C)=>{let H=new Map(r.expense_categories.map(M=>[M.id,M.name])),V=i2(r,L,C,"accrual"),e=[1,2,3].flatMap(M=>i2(r,B(L,-M),C,"accrual")),t=(M,i,n)=>M.reduce((d,o)=>o.category_id===i&&(!n||o.type===n)?d+o.amount:d,0);return f3(V,M=>M.category_id,M=>H.get(M)??"—").map(M=>({...M,average:t(e,M.id)/3,mainType:["monthly","periodic","variable"].reduce((i,n)=>t(V,M.id,n)>t(V,M.id,i)?n:i)}))},m5=10,O3=(r,L,C,H,V)=>{let e=i2(r,L,C,"accrual").filter(i=>i.type==="variable"),t=f3(e,i=>i.place??"",i=>i||H);if(t.length<=m5+1)return t;let M={id:"\0others",name:V,total:0,people:{}};for(let i of t.slice(m5)){M.total+=i.total;for(let[n,d]of Object.entries(i.people))M.people[n]=(M.people[n]??0)+d}return[...t.slice(0,m5),M]},l5=["monthly","periodic","variable","savings"],y3=(r,L,C)=>{let H=new Set(r.expense_categories.filter(e=>e.is_savings).map(e=>e.id)),V=!!(C.type||C.person||C.kind);return Array.from({length:12},(e,t)=>{let M=y1(L,t),i={key:M,income:V?null:E1(P2(r,M).income),monthly:0,periodic:0,variable:0,savings:0};for(let n of i2(r,M,C,r.household.mode))i[H.has(n.category_id)?"savings":n.type]+=n.amount;return i})},B2=r=>l5.reduce((L,C)=>L+r[C],0),N1=(r,L=4)=>{if(r<=0)return[0];let C=r/L,H=10**Math.floor(Math.log10(C)),V=[1,2,2.5,5,10].map(e=>e*H).find(e=>e>=C);return Array.from({length:Math.ceil(r/V-1e-9)+1},(e,t)=>t*V)};var T2=(r,L)=>{let C=g3(r,L);return r.expense_categories.flatMap(H=>{let{limit:V}=H;if(!V)return[];let e=C.get(H.id)??0;return[{category:H,limit:V,spent:e,left:V-e}]}).sort((H,V)=>H.left/H.limit-V.left/V.limit||H.category.name.localeCompare(V.category.name))},k3=(r,L)=>r===y(L)?N(L2(r)).day-L.getDate()+1:null;var h=u`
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
`;var _2=u`
  .limit { display: grid; gap: 2px; }
  .limit__line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--sp-3); }
  .limit__left { font-weight: 600; }
  .limit__left--over { color: var(--danger); }
  .limit__bar { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
  .limit__bar i { display: block; height: 100%; border-radius: 4px; background: var(--accent); }
  .limit__bar i.over { background: var(--danger); }
`,R2=(r,L,C,H=null)=>{let V=r.left<-.005;return a`<div class="limit">
    <p class="limit__line"><span>${r.category.name}</span>
      <span class="limit__left num ${V?"limit__left--over":""}">${L(V?"limit.over":"limit.left",{amount:C.money(Math.abs(r.left))})}</span></p>
    <div class="limit__bar"><i class=${V?"over":""} style="width:${Math.max(0,Math.min(100,r.spent/r.limit*100))}%"></i></div>
    <p class="limit__line soft small"><span class="num">${L("limit.of",{spent:C.money(r.spent),limit:C.money(r.limit)})}</span>${H??""}</p>
  </div>`};var b=class extends F{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}shouldUpdate(){return!!this.store.data}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};l([Z({attribute:!1})],b.prototype,"store",2),l([Z({attribute:!1})],b.prototype,"t",2),l([Z({attribute:!1})],b.prototype,"format",2);var s5=8,w3="family_budget.payer",$3="family_budget.payment",v5=()=>{try{return JSON.parse(localStorage.getItem($3)??"{}")??{}}catch{return{}}},u0=(r,L)=>{try{localStorage.setItem($3,JSON.stringify({...v5(),[r]:L}))}catch{}},Z0=()=>{try{return localStorage.getItem(w3)}catch{return null}},h0=r=>{try{localStorage.setItem(w3,r)}catch{}},t1=class extends b{constructor(){super(...arguments);this.compact=!1;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.data,H=U(new Date),{month:V}=this.store,e=C.people.find(t=>t.id===Z0())??C.people[0];this.draft=this.entry?{...this.entry,amount:this.format.decimal(this.entry.amount)}:{amount:"",date:this.compact?"":H.startsWith(V)?H:`${V}-01`,category_id:e5(C.expense_categories,C.variable_expenses)[0]?.id??"",person_id:e.id,kind:"shared",place:null,note:null,payment_method_id:v5()[e.id]??null}}firstUpdated(){this.compact||this.amountInput.focus()}willUpdate(C){let{people:H,expense_categories:V,payment_methods:e}=this.store.data;H.some(t=>t.id===this.draft.person_id)||this.set({person_id:H[0].id}),V.some(t=>t.id===this.draft.category_id)||this.set({category_id:V[0]?.id??""}),this.draft.payment_method_id&&!e.some(t=>t.id===this.draft.payment_method_id)&&this.set({payment_method_id:null})}setPayer(C){this.set({person_id:C,...!this.entry&&C!==this.draft.person_id&&{payment_method_id:v5()[C]??null}})}get date(){return this.draft.date||U(new Date)}set(C){this.draft={...this.draft,...C}}async submit(C){let{store:H,draft:V,format:e,t}=this,M=w(V.amount),i=this.compact?this.date:V.date;if(!M||!i){M||this.amountInput.focus();return}this.busy=!0;let n,d=await H.attempt(async()=>{n=await H.save("variable_expenses",{...V,date:i,amount:M})});if(this.busy=!1,!!d){if(!this.entry){h0(V.person_id),H.data?.payment_methods.length&&u0(V.person_id,V.payment_method_id??null);let o=H.data?.expense_categories.find(A=>A.id===V.category_id)?.name??"";H.tell({text:t("booking.booked",{text:`${o} · ${e.money(M)}`}),undo:()=>H.discard("variable_expenses",n.id)})}H.showMonth(i.slice(0,7)),this.compact?this.set({amount:"",note:null,place:null,date:""}):C?(this.set({amount:"",note:null}),await this.updateComplete,this.amountInput.focus()):this.dispatchEvent(new CustomEvent("done"))}}progress(){let{draft:C,format:H,t:V}=this;if(this.entry)return m;let e=this.date.slice(0,7),t=T2(this.store.data,e).find(d=>d.category.id===C.category_id);if(t){let d=w(C.amount);if(this.compact&&!d)return m;let o=t.left-d,A=d?a`<strong class="num ${o<-.005?"limit__left--over":""}">${V(o<-.005?"limit.after_over":"limit.after",{amount:H.money(Math.abs(o))})}</strong>`:m;return R2(t,V,H,A)}let{spent:M,average:i}=p3(this.store.data.variable_expenses,C.category_id,e);if(!M&&!i)return m;let n=this.store.data.expense_categories.find(d=>d.id===C.category_id)?.name??"";return a`<div class="group small">
      <p class="total soft"><span>${V("booking.progress",{name:n,amount:H.money(M),month:H.month(e)})}</span>
        ${i?a`<span class="num">${V("booking.average",{amount:H.money(i)})}</span>`:m}</p>
      ${i?a`<div class="bar"><i class=${M>i?"over":""} style="width:${Math.min(100,M/i*100)}%"></i></div>`:m}
    </div>`}render(){let{t:C,draft:H}=this,V=this.store.data,e=e5(V.expense_categories,V.variable_expenses),t=e.filter((A,p)=>p<s5||A.id===H.category_id),M=d3(V.variable_expenses),i=A3(V.payment_methods,V.variable_expenses).filter(A=>!A.person_id||A.person_id===H.person_id||A.id===H.payment_method_id),n=(A,p,s)=>a`<button type="button" class="chip" aria-pressed=${p?"true":"false"} @click=${s}>${A}</button>`,d=A=>A.target.value,o=a`<div class="group" role="group" aria-labelledby="l-kind">
        <span class="label" id="l-kind">${C("field.kind")}</span>
        <div class="chips">${["shared","own"].map(A=>n(C(`kind.${A}`),A===H.kind,()=>this.set({kind:A})))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-place">
        <span class="label" id="l-place">${C("field.place")}</span>
        ${M.length?a`<div class="chips">${M.slice(0,s5).map(A=>n(A,A===H.place,()=>this.set({place:A===H.place?null:A})))}</div>`:m}
        <input class="input" maxlength="200" list="places" autocomplete="off" aria-labelledby="l-place" placeholder=${C("field.place_example")}
          .value=${H.place??""} @input=${A=>this.set({place:d(A)})} />
        <datalist id="places">${M.map(A=>a`<option value=${A}></option>`)}</datalist>
      </div>
      <div class="fields">
        <label class="field">${C("field.date")}
          <input class="input" type="date" required .value=${this.compact?this.date:H.date} @input=${A=>this.set({date:d(A)})} />
        </label>
        <label class="field">${C("field.note")}
          <input class="input" maxlength="200" autocomplete="off" .value=${H.note??""} @input=${A=>this.set({note:d(A)})} />
        </label>
      </div>`;return a`<form @submit=${A=>(A.preventDefault(),void this.submit(!1))}>
      <label class="field">${C("field.amount")}
        <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${this.format.decimal(0)}
          .value=${H.amount} @input=${A=>this.set({amount:d(A)})} />
      </label>
      <div class="group" role="group" aria-labelledby="l-category">
        <span class="label" id="l-category">${C("field.category")}</span>
        <div class="chips">${t.map(A=>n(A.name,A.id===H.category_id,()=>this.set({category_id:A.id})))}</div>
        ${e.length>s5?a`<select class="input" aria-label=${C("field.category")} @change=${A=>this.set({category_id:d(A)})}>
              ${[...e].sort((A,p)=>A.name.localeCompare(p.name)).map(A=>a`<option value=${A.id} .selected=${A.id===H.category_id}>${A.name}</option>`)}
            </select>`:m}
      </div>
      ${this.progress()}
      <div class="group" role="group" aria-labelledby="l-payer">
        <span class="label" id="l-payer">${C("field.payer")}</span>
        <div class="chips">${V.people.map(A=>n(A.name,A.id===H.person_id,()=>this.setPayer(A.id)))}</div>
      </div>
      ${i.length?a`<div class="group" role="group" aria-labelledby="l-method">
            <span class="label" id="l-method">${C("payment.field")}</span>
            <div class="chips">${i.map(A=>n(A.name,A.id===H.payment_method_id,()=>this.set({payment_method_id:A.id===H.payment_method_id?null:A.id})))}</div>
          </div>`:m}
      ${this.compact?a`<details><summary>${C("booking.more")}</summary><div class="stack">${o}</div></details>`:o}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${C(this.entry?"common.save":"booking.book")}</button>
        ${this.entry||this.compact?m:a`<button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.submit(!0)}>${C("booking.book_more")}</button>`}
      </div>
    </form>`}};t1.styles=[h,_2,u`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      #amount { min-height: 60px; font-size: 1.75rem; font-weight: 600; }
      summary { width: fit-content; padding: var(--sp-1) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .stack { padding-top: var(--sp-3); }
      .bar { position: relative; height: 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
      .bar i { display: block; height: 100%; background: var(--accent); }
      .bar i.over { background: var(--danger); }
    `],l([Z({attribute:!1})],t1.prototype,"entry",2),l([Z({type:Boolean})],t1.prototype,"compact",2),l([v()],t1.prototype,"draft",2),l([v()],t1.prototype,"busy",2),l([x1("#amount")],t1.prototype,"amountInput",2);var $1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},P3=r=>(...L)=>({_$litDirective$:r,values:L}),F2=class{constructor(L){}get _$AU(){return this._$AM._$AU}_$AT(L,C,H){this._$Ct=L,this._$AM=C,this._$Ci=H}_$AS(L,C){return this.update(L,C)}update(L,C){return this.render(...C)}};var{I:B4}=M3;var B3=r=>r.strings===void 0;var S0={},T3=(r,L=S0)=>r._$AH=L;var H1=P3(class extends F2{constructor(r){if(super(r),r.type!==$1.PROPERTY&&r.type!==$1.ATTRIBUTE&&r.type!==$1.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!B3(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[L]){if(L===J||L===m)return L;let C=r.element,H=r.name;if(r.type===$1.PROPERTY){if(L===C[H])return J}else if(r.type===$1.BOOLEAN_ATTRIBUTE){if(!!L===C.hasAttribute(H))return J}else if(r.type===$1.ATTRIBUTE&&C.getAttribute(H)===L+"")return J;return T3(r),L}});var x5="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var c5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var u5="M15 15V17H18V20H20V17H23V15H20V12H18V15M14.97 11.61C14.85 10.28 13.59 8.97 12 9C10.3 9.03 9 10.3 9 12C9 13.7 10.3 14.94 12 15C12.38 15 12.77 14.92 13.14 14.77C13.41 13.67 13.86 12.63 14.97 11.61M13 16H7C7 14.9 6.11 14 5 14V10C6.11 10 7 9.11 7 8H17C17 9.11 17.9 10 19 10V10.06C19.67 10.06 20.34 10.18 21 10.4V6H3V18H13.32C13.1 17.33 13 16.66 13 16Z";var Z5="M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z";var h5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var S5="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var f5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var o2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var E2="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var g5="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z";var s1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var b5="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var O5="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13.5,16V19H10.5V16H8L12,12L16,16H13.5M13,9V3.5L18.5,9H13Z";var y5="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var e1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var k5="M3,22L4.5,20.5L6,22L7.5,20.5L9,22L10.5,20.5L12,22L13.5,20.5L15,22L16.5,20.5L18,22L19.5,20.5L21,22V2L19.5,3.5L18,2L16.5,3.5L15,2L13.5,3.5L12,2L10.5,3.5L9,2L7.5,3.5L6,2L4.5,3.5L3,2M18,9H6V7H18M18,13H6V11H18M18,17H6V15H18V17Z";var w5="M12,3C10.73,3 9.6,3.8 9.18,5H3V7H4.95L2,14C1.53,16 3,17 5.5,17C8,17 9.56,16 9,14L6.05,7H9.17C9.5,7.85 10.15,8.5 11,8.83V20H2V22H22V20H13V8.82C13.85,8.5 14.5,7.85 14.82,7H17.95L15,14C14.53,16 16,17 18.5,17C21,17 22.56,16 22,14L19.05,7H21V5H14.83C14.4,3.8 13.27,3 12,3M12,5A1,1 0 0,1 13,6A1,1 0 0,1 12,7A1,1 0 0,1 11,6A1,1 0 0,1 12,5M5.5,10.25L7,14H4L5.5,10.25M18.5,10.25L20,14H17L18.5,10.25Z";var O=r=>W`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${r}></path></svg>`;var R3=[1,2,3,6,12,24],_3=24,f0=12,g0=[14,28,30,42,60,90,180],$5=r=>R3.includes(r)?`interval.${r}`:"interval.n",V1=class extends b{constructor(){super(...arguments);this.type="monthly_expenses";this.prices={amount:0,changes:[]};this.from="";this.past={before:"",from:""};this.busy=!1;this.enterPast=()=>{let C=w(this.past.before),H=this.past.from||this.pastMonths[0];!C||!H||(this.prices=l3(this.prices,H,C),this.past={before:"",from:""})};this.submit=async C=>{if(C.preventDefault(),!this.periodOk)return;this.enterPast();let{interval_months:H,due_date:V,specials:e,loan:t,...M}=this.draft,i={...M,description:M.description.trim(),...this.newPrices};this.busy=!0;let n=await this.store.attempt(()=>this.type==="periodic_expenses"?this.store.save("periodic_expenses",{...i,interval_months:H,due_date:V}):this.store.save("monthly_expenses",i));this.busy=!1,n&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let C=this.store.data,H={interval_months:12,due_date:`${this.store.month}-01`};this.draft=this.entry?{...H,...this.entry,amount:this.format.decimal(E(this.entry,this.store.month))}:{...H,description:"",category_id:this.categories[0]?.id??"",person_id:C.people[0].id,kind:"shared",amount:"",valid_from:null,valid_until:null,notice_period_days:null,renewal_date:null},this.entry&&(this.prices={amount:this.entry.amount,changes:this.entry.changes},this.from=this.months.includes(this.store.month)?this.store.month:"")}get months(){let{valid_from:C,valid_until:H}=this.draft;return Array.from({length:_3+f0+1},(V,e)=>B(this.store.month,e-_3)).filter(V=>(!C||V>C.slice(0,7))&&(!H||V<=H.slice(0,7)))}get calculated(){return!!this.entry&&r2(this.entry,this.store.month)}get amountChanged(){return!!this.entry&&!this.calculated&&w(this.draft.amount)!==$(this.prices,this.store.month)}get newPrices(){let C=w(this.draft.amount);return this.entry?this.amountChanged?this.from&&this.months.includes(this.from)?w1(this.prices,this.from,C):i5(this.prices,this.store.month,C):this.prices:{amount:C,changes:[]}}priceChoice(){if(!this.amountChanged||!w(this.draft.amount))return m;let{t:C,format:H,months:V}=this,e=t5(this.prices,this.store.month),t=V.includes(this.from)?this.from:"",M=V.includes(this.store.month)?this.store.month:V.at(-1);return a`<div class="group price" role="radiogroup" aria-labelledby="price">
      <span class="label" id="price">${C("price.question")}</span>
      ${M?a`<label class="option"><input type="radio" name="price" .checked=${H1(!!t)} @change=${()=>this.from=M} />
            <span>${C("price.from")}
              <select class="input" aria-label=${C("price.from")} @change=${i=>this.from=i.target.value}>
                ${V.map(i=>a`<option value=${i} .selected=${i===(t||M)}>${H.month(i)}</option>`)}
              </select>
              <span class="soft small">${C("price.from_help")}</span></span></label>`:m}
      <label class="option"><input type="radio" name="price" .checked=${H1(!t)} @change=${()=>this.from=""} />
        <span>${C("price.correct")}
          <span class="soft small">${e?C("price.correct_since",{month:H.month(e)}):C("price.correct_all")}</span></span></label>
    </div>`}history(){let{t:C,format:H,prices:V}=this;if(!V.changes.length)return m;let e=t=>{let M=!this.amountChanged;this.prices=s3(V,t),M&&this.set({amount:H.decimal($(this.prices,this.store.month))})};return a`<div class="group">
      <span class="label">${C("price.history")}</span>
      <ul class="history">
        <li><span>${C("price.first")}</span><span class="num">${H.money(V.amount)}</span><span></span></li>
        ${V.changes.map((t,M)=>{let i=M?V.changes[M-1].amount:V.amount,n=H.month(t.from.slice(0,7));return a`<li><span>${C("price.since",{month:n})}
              ${i?a`<span class="soft small">${t.amount>i?"+":"−"}${H.percent(Math.abs(t.amount/i-1))}</span>`:m}</span>
            <span class="num">${H.money(t.amount)}</span>
            <button type="button" class="icon-btn icon-btn--quiet" aria-label=${C("price.remove",{month:n})} @click=${()=>e(t.from)}>${O(s1)}</button></li>`})}
      </ul>
    </div>`}get pastMonths(){return this.months.filter(C=>C<=this.store.month).reverse()}pastChange(){let{t:C,format:H,past:V,pastMonths:e}=this;if(!this.entry||!e.length)return m;let t=V.from||e[0];return a`<details>
      <summary>${C("price.past")}</summary>
      <div class="group past">
        <p class="soft small">${C("price.past_help",{amount:H.money($(this.prices,t)),month:H.month(t)})}</p>
        <div class="fields">
          <label class="field">${C("price.before")}
            <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)} .value=${H1(V.before)}
              @input=${M=>this.past={...V,before:M.target.value}}
              @keydown=${M=>M.key==="Enter"&&(M.preventDefault(),this.enterPast())} />
          </label>
          <label class="field">${C("price.changed_in")}
            <select class="input" @change=${M=>this.past={...V,from:M.target.value}}>
              ${e.map(M=>a`<option value=${M} .selected=${M===t}>${H.month(M)}</option>`)}
            </select>
          </label>
        </div>
        <div class="btn-row"><button type="button" class="btn" ?disabled=${!w(V.before)} @click=${this.enterPast}>${C("price.take_over")}</button></div>
      </div>
    </details>`}get categories(){return[...this.store.data.expense_categories].sort((C,H)=>C.name.localeCompare(H.name))}set(C){this.draft={...this.draft,...C}}get periodOk(){let{valid_from:C,valid_until:H}=this.draft;return!C||!H||H>=C}hint(){let{t:C,draft:H,format:V}=this;if(!H.notice_period_days)return m;let e=this.type==="periodic_expenses"&&H.due_date,t=M2(e?H:{...H,interval_months:void 0},new Date);return a`<p class="soft">${t?C("contract.deadline",{renewal:V.day(t.renewal),deadline:V.day(t.deadline)}):C("contract.no_renewal")}</p>`}render(){let{t:C,draft:H}=this,V=this.store.data,e=this.type==="periodic_expenses",t=o=>o.target.value,M=(o,A,p)=>a`<option value=${o} .selected=${p}>${A}</option>`,i=(o,A)=>a`<label class="field">${C(o)}
      <input class="input" type="date" .value=${H[A]??""} @input=${p=>this.set({[A]:t(p)||null})} />
    </label>`,n=[...new Set([...R3,H.interval_months])].sort((o,A)=>o-A),d=[...new Set([...g0,...H.notice_period_days?[H.notice_period_days]:[]])].sort((o,A)=>o-A);return a`<form @submit=${this.submit}>
      <div class="fields">
        <label class="field wide">${C("field.description")}
          <input class="input" required maxlength="200" autocomplete="off" pattern=".*\\S.*"
            .value=${H.description} @input=${o=>this.set({description:t(o)})} />
        </label>
        <label class="field">${C("field.amount")}
          <input class="input input--amount" required ?readonly=${this.calculated} inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
            .value=${H.amount} @input=${o=>this.set({amount:t(o)})} />
        </label>
        <label class="field">${C("field.category")}
          <select class="input" @change=${o=>this.set({category_id:t(o)})}>
            ${this.categories.map(o=>M(o.id,o.name,o.id===H.category_id))}
          </select>
        </label>
        <label class="field">${C("field.contract_payer")}
          <select class="input" @change=${o=>this.set({person_id:t(o)})}>
            ${V.people.map(o=>M(o.id,o.name,o.id===H.person_id))}
          </select>
        </label>
        <label class="field">${C("field.kind")}
          <select class="input" @change=${o=>this.set({kind:t(o)})}>
            ${["shared","own"].map(o=>M(o,C(`kind.${o}`),o===H.kind))}
          </select>
        </label>
        ${V.payment_methods.length?a`<label class="field">${C("payment.field")}
              <select class="input" @change=${o=>this.set({payment_method_id:t(o)||null})}>
                ${M("",C("field.none"),!H.payment_method_id)}
                ${[...V.payment_methods].sort((o,A)=>o.name.localeCompare(A.name)).map(o=>M(o.id,o.name,o.id===H.payment_method_id))}
              </select>
            </label>`:m}
        ${e?a`<label class="field">${C("field.interval")}
                <select class="input" @change=${o=>this.set({interval_months:+t(o)})}>
                  ${n.map(o=>M(o,C($5(o),{n:o}),o===H.interval_months))}
                </select>
              </label>
              <label class="field">${C("field.due_date")}
                <input class="input" type="date" required .value=${H.due_date} @input=${o=>this.set({due_date:t(o)})} />
              </label>`:m}
      </div>
      ${this.calculated?a`<p class="soft">${C("contract.calculated")}</p>`:a`${this.priceChoice()}${this.history()}${this.pastChange()}`}
      ${e&&w(H.amount)?a`<p class="soft">${C("contract.provision",{amount:this.format.money(w(H.amount)/H.interval_months)})}</p>`:m}
      <div class="fields">
        ${i("field.valid_from","valid_from")}${i("field.valid_until","valid_until")}
        <p class="soft small wide">${C("contract.validity_help")}</p>
        <label class="field">${C("field.notice_period")}
          <select class="input" @change=${o=>this.set({notice_period_days:t(o)?+t(o):null})}>
            ${M("",C("field.none"),!H.notice_period_days)}
            ${d.map(o=>M(o,C("notice.days",{n:o}),o===H.notice_period_days))}
          </select>
        </label>
        ${i("field.renewal","renewal_date")}
      </div>
      ${this.hint()}
      ${this.periodOk?m:a`<p class="error-text" role="alert">${C("contract.period_wrong")}</p>`}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy||!this.periodOk}>${C("common.save")}</button>
        ${this.entry?a`<button type="button" class="btn" @click=${()=>this.dispatchEvent(new CustomEvent("specials"))}>${C("special.title")}${this.entry.specials.length?` (${this.entry.specials.length})`:""}</button>
            <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("remove"))}>${C("contract.remove")}</button>`:m}
      </div>
    </form>`}};V1.styles=[h,u`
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
    `],l([Z()],V1.prototype,"type",2),l([Z({attribute:!1})],V1.prototype,"entry",2),l([v()],V1.prototype,"draft",2),l([v()],V1.prototype,"prices",2),l([v()],V1.prototype,"from",2),l([v()],V1.prototype,"past",2),l([v()],V1.prototype,"busy",2);var a2=200,P5=10,F3=24,I1=48,b0=8,M1=class extends F{constructor(){super(...arguments);this.months=[];this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect();this.active=Math.min(this.months.length-1,Math.max(0,Math.round((C.clientX-H.left-I1)/this.step())))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(this.months.length-1,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){let C=this.months.findIndex(H=>H.forecast);return this.active>=0?Math.min(this.active,this.months.length-1):C<0?this.months.length-1:C}step(){return(this.width-I1-b0)/Math.max(1,this.months.length-1)}render(){let{months:C,t:H,format:V,width:e}=this;if(C.length<2)return m;let t=N1(Math.max(...C.map(f=>f.balance)),3),M=t.at(-1)||1,i=f=>P5+(a2-P5-F3)*(1-f/M),n=f=>I1+this.step()*f,d=C.map((f,z)=>`${n(z).toFixed(1)},${i(f.balance).toFixed(1)}`),o=C.findIndex(f=>f.forecast),A=o<0?d:d.slice(0,o),p=o<0?[]:d.slice(Math.max(0,o-1)),s=this.shown,k=C.flatMap((f,z)=>f.key.endsWith("-01")?[z]:[]),D=Math.ceil(k.length*44/(e-I1));return a`
      <p class="read small"><span>${V.month(C[s].key)}${C[s].forecast?a` <span class="soft">${H("loan.forecast")}</span>`:m}</span>
        <strong class="num">${V.money(C[s].balance)}</strong></p>
      <svg viewBox="0 0 ${e} ${a2}" height=${a2} tabindex="0" role="img" aria-label=${H("loan.chart_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${f=>f.pointerType==="mouse"&&(this.active=-1)}>
        ${t.map(f=>W`<line class="rule" x1=${I1} x2=${e} y1=${i(f)} y2=${i(f)}></line>
          <text x=${I1-8} y=${i(f)+4} text-anchor="end">${V.axis(f,M)}</text>`)}
        ${k.filter((f,z)=>z%D===0).map(f=>W`<text x=${Math.min(n(f),e-14)} y=${a2-6} text-anchor="middle">${C[f].key.slice(0,4)}</text>`)}
        <line class="cross" x1=${n(s)} x2=${n(s)} y1=${P5} y2=${a2-F3}></line>
        <polyline class="line" points=${A.join(" ")}></polyline>
        <polyline class="line line--ahead" points=${p.join(" ")}></polyline>
        <circle class="dot" cx=${n(s)} cy=${i(C[s].balance)} r="5"></circle>
      </svg>`}};M1.styles=[h,u`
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
    `],l([Z({attribute:!1})],M1.prototype,"months",2),l([Z({attribute:!1})],M1.prototype,"t",2),l([Z({attribute:!1})],M1.prototype,"format",2),l([v()],M1.prototype,"active",2),l([v()],M1.prototype,"width",2);var c1=(r,L)=>{let C=[];for(let H=r.find(V=>V.id===L);H&&!C.includes(H.id);){C.push(H.id);let V=H.via;H=r.find(e=>e.id===V)}return C},D2=(r,L,C)=>c1(r,L.payment_method_id).includes(C),W1=r=>[...r.monthly_expenses,...r.periodic_expenses],E3=r=>"interval_months"in r,B5=(r,L)=>(G(r,L)&&(!E3(r)||t2(r,L))?E(r,L):0)+C1(r,L),z1=(r,L)=>G(r,L)?E(r,L)/(E3(r)?r.interval_months:1):0,O0=r=>r.reduce((L,C)=>L+C.amount,0),T5=(r,L)=>r.household.variable_enabled?r.variable_expenses.filter(C=>C.date.startsWith(L)):[];function D3(r,L){let C=r.payment_methods,H=W1(r).filter(i=>G(i,L)||C1(i,L)),V=(i,n,d)=>({method:i,charged:n.reduce((o,A)=>o+B5(A,L),0)+O0(d),average:n.reduce((o,A)=>o+z1(A,L),0),contracts:n,bookings:d}),e=T5(r,L),t=i=>!c1(C,i.payment_method_id).length,M=V(null,H.filter(t),e.filter(t));return[...C.map(i=>V(i,H.filter(n=>D2(C,n,i.id)),e.filter(n=>D2(C,n,i.id)))).sort((i,n)=>n.charged-i.charged||i.method.name.localeCompare(n.method.name)),...M.contracts.length||M.bookings.length?[M]:[]]}var N3=["#1c9c8f","#6474d6","#c4852a","#a274c9","#d6586f"],K=r=>N3[r%N3.length];var P1="-",j=class extends b{constructor(){super(...arguments);this.bookings=!1;this.target="";this.picked=new Set;this.onlyOpen=!0;this.person="";this.busy=!1;this.close=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.assign=async()=>{let{store:C,target:H,t:V}=this,e=this.assignable(this.onlyOpen).filter(n=>this.picked.has(n.id)),t=new Map;for(let n of e)t.set(n.payment_method_id??null,[...t.get(n.payment_method_id??null)??[],n.id]);this.busy=!0;let M={text:V("payment.assigned",{n:e.length,name:H===P1?V("payment.none"):this.name(H)}),undo:()=>Promise.all([...t].map(([n,d])=>C.assignPayment(d,n)))},i=await C.attempt(()=>C.assignPayment(e.map(n=>n.id),H===P1?null:H));this.busy=!1,i&&(this.last=M,this.picked=new Set,this.target="",!this.assignable(!0,"").length&&(this.close(),C.tell(M)))};this.takeBack=async C=>{await this.store.attempt(C)&&(this.last=void 0)}}get methods(){return[...this.store.data.payment_methods].sort((C,H)=>C.name.localeCompare(H.name))}name(C){return this.methods.find(H=>H.id===C)?.name??this.t("payment.none")}sumRow(C){let{t:H,format:V}=this,e=this.store.data.people.find(t=>t.id===C.method?.person_id);return a`<li><button type="button" class="row" @click=${()=>this.open=C.method?.id??P1}>
      <strong>${C.method?.name??H("payment.none")}</strong><strong class="num">${V.money(C.charged)}</strong>
      <span class="soft small">${e?a`<span class="person" style="--person:${K(e.color)}">${e.name}</span> · `:m}${C.method?.via?`${H("payment.via",{name:this.name(C.method.via)})} · `:""}${C.contracts.length+C.bookings.length===1?H("payment.contract"):H("payment.contracts",{n:C.contracts.length+C.bookings.length})}</span>
      <span class="soft small num">${C.average?H("payment.average",{amount:V.money(C.average)}):""}</span>
    </button></li>`}detail(C){let{t:H,format:V,store:e}=this;if(!C||!(C.contracts.length||C.bookings.length))return a`<p class="soft">${H("payment.empty")}</p>`;let t=[...C.contracts].sort((i,n)=>z1(n,e.month)-z1(i,e.month)),M=i=>i.payment_method_id&&i.payment_method_id!==C.method?.id?H("payment.through",{name:this.name(i.payment_method_id)}):"";return a`<ul>${t.map(i=>a`<li><button type="button" class="row" @click=${()=>this.show(i)}>
          <strong>${i.description}</strong><strong class="num">${V.money(B5(i,e.month))}</strong>
          <span class="soft small">${M(i)}</span>
          <span class="soft small num">${H("payment.average",{amount:V.money(z1(i,e.month))})}</span>
        </button></li>`)}${[...C.bookings].sort(k1).map(i=>a`<li><button type="button" class="row" @click=${()=>this.show(i)}>
          <strong>${this.nameOf(i)}</strong><strong class="num">${V.money(i.amount)}</strong>
          <span class="soft small">${[V.day(T(i.date)),M(i)].filter(Boolean).join(" · ")}</span><span></span>
        </button></li>`)}</ul>`}nameOf(C){if("description"in C)return C.description;let H=this.store.data.expense_categories.find(V=>V.id===C.category_id)?.name??"—";return C.place?`${H}, ${C.place}`:H}show(C){this.open=void 0,this.dispatchEvent(new CustomEvent("description"in C?"contract":"booking",{detail:C}))}startAssigning(){this.picked=new Set,this.target="",this.person="",this.onlyOpen=this.assignable(!0).length>0,this.last=void 0,this.open="assign"}assignable(C,H=this.person){let{data:V,month:e}=this.store;return(this.bookings?T5(V,e).sort(k1):W1(V).filter(M=>!M.valid_until||M.valid_until.slice(0,7)>=e).sort((M,i)=>M.description.localeCompare(i.description))).filter(M=>(!H||M.person_id===H)&&(!C||!c1(V.payment_methods,M.payment_method_id).length))}choosePerson(C){this.person=this.person===C?"":C,this.picked=new Set}assigning(){let{t:C,format:H,target:V,store:e}=this,t=this.assignable(this.onlyOpen),M=t.filter(o=>this.picked.has(o.id)).length,i=t.length>0&&M===t.length,{last:n}=this,d=e.data.people;return a`
      ${n?.undo?a`<p class="done" role="status"><span>${n.text}</span><button type="button" class="btn btn--small" @click=${()=>this.takeBack(n.undo)}>${C("common.undo")}</button></p>`:m}
      <label class="field">${C("payment.field")}
        <select class="input" @change=${o=>this.target=o.target.value}>
          <option value="" .selected=${!V}>${C("master.choose")}</option>
          ${this.methods.map(o=>a`<option value=${o.id} .selected=${o.id===V}>${o.name}</option>`)}
          <option value=${P1} .selected=${V===P1}>${C("payment.none")}</option>
        </select></label>
      <div class="btn-row">
        ${d.length>1?d.map(o=>a`<button type="button" class="chip" aria-pressed=${this.person===o.id} @click=${()=>this.choosePerson(o.id)}>${o.name}</button>`):m}
        <button type="button" class="chip" aria-pressed=${this.onlyOpen} @click=${()=>this.onlyOpen=!this.onlyOpen}>${C("payment.only_open")}</button>
        ${t.length?a`<button type="button" class="chip" @click=${()=>this.picked=new Set(i?[]:t.map(o=>o.id))}>${C(i?"payment.pick_none":"payment.pick_all")}</button>`:m}
      </div>
      ${t.length?a`<ul>${t.map(o=>a`<li><label class="check"><input type="checkbox" .checked=${this.picked.has(o.id)}
                @change=${A=>{let p=new Set(this.picked);A.target.checked?p.add(o.id):p.delete(o.id),this.picked=p}} />
              <span>${this.nameOf(o)}</span><span class="num">${H.money("description"in o?z1(o,e.month):o.amount)}</span>
              <span class="soft small">${[d.find(A=>A.id===o.person_id)?.name,"description"in o?"":H.day(T(o.date)),o.payment_method_id?this.name(o.payment_method_id):""].filter(Boolean).join(" · ")}</span></label></li>`)}</ul>`:a`<p class="soft">${C(this.bookings?"payment.all_booked":"payment.all_done")}</p>`}
      <div class="assign"><button type="button" class="btn btn--primary" ?disabled=${this.busy||!V||!M} @click=${this.assign}>${C("payment.assign_n",{n:M})}</button></div>`}render(){let{t:C,open:H,store:V,format:e}=this,t=V.data;if(!W1(t).length&&!t.variable_expenses.length)return m;let M=t.payment_methods.length?D3(t,V.month):[],i=M.find(d=>!d.method)?.[this.bookings?"bookings":"contracts"].length??0,n=M.find(d=>(d.method?.id??P1)===H);return a`<details class="card methods">
        <summary>${C("payment.title")}${i?a` <span class="soft small">· ${C("payment.missing",{n:i})}</span>`:m}</summary>
        ${M.length?a`<p class="soft small">${C("payment.help",{month:e.month(V.month)})}</p>
              <ul>${M.map(d=>this.sumRow(d))}</ul>
              <div class="foot"><button type="button" class="btn" @click=${()=>this.startAssigning()}>${C("payment.assign")}</button></div>`:a`<p class="soft">${C("payment.start")}</p>`}
      </details>
      ${H?a`<fb-sheet .heading=${H==="assign"?C("payment.assign"):H===P1?C("payment.none"):this.name(H)} .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
            ${H==="assign"?this.assigning():this.detail(n)}</fb-sheet>`:m}`}};j.styles=[h,u`
      :host { display: block; }
      summary { padding: var(--sp-3) 0; font-weight: 600; cursor: pointer; }
      .methods { padding: 0 var(--sp-4) var(--sp-4); gap: 0; }
      li + li { border-top: 1px solid var(--border); }
      .row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-3) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      .row strong { overflow-wrap: anywhere; }
      .row > :nth-child(even) { text-align: right; }
      .check { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 var(--sp-3); align-items: center; min-height: 48px; padding: var(--sp-2) 0; cursor: pointer; }
      .check input { width: 22px; height: 22px; margin: 0; accent-color: var(--accent); }
      .check .soft { grid-column: 2; }
      .done { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .foot { padding-top: var(--sp-3); }
      .assign { position: sticky; bottom: 0; padding: var(--sp-3) 0; background: var(--surface); }
    `],l([Z({type:Boolean})],j.prototype,"bookings",2),l([v()],j.prototype,"open",2),l([v()],j.prototype,"target",2),l([v()],j.prototype,"picked",2),l([v()],j.prototype,"onlyOpen",2),l([v()],j.prototype,"person",2),l([v()],j.prototype,"busy",2),l([v()],j.prototype,"last",2);var N2=240,_5=10,y0=24,B1=56,k0=2,I2=(r,L,C,H,V)=>{let e=V?Math.min(4,H,C/2):0;return`M${r} ${L+H}V${L+e}q0 ${-e} ${e} ${-e}h${C-2*e}q${e} 0 ${e} ${e}V${L+H}z`},r1=class extends F{constructor(){super(...arguments);this.months=[];this.month="";this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(260,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect(),V=(H.width-B1)/12;this.active=Math.min(11,Math.max(0,Math.floor((C.clientX-H.left-B1)/V)))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(11,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){return this.active>=0?this.active:Math.max(0,this.months.findIndex(C=>C.key===this.month))}render(){let{t:C,format:H,months:V,width:e,shown:t}=this,M=V.some(c=>c.income!==null),i=Math.max(...V.map(c=>Math.max(B2(c),c.income??0))),n=N1(i),d=n.at(-1)||1,o=N2-_5-y0,A=c=>_5+o*(1-c/d),p=(e-B1)/12,s=Math.min(24,p*.62),k=c=>B1+p*(c+.5),D=l5.filter(c=>V.some(x=>x[c])),f=V.map((c,x)=>{let S=D.filter(R=>c[R]>0),I=0;return S.map((R,v1)=>{let A1=A(I);I+=c[R];let q=Math.max(1,A1-A(I)-(v1<S.length-1?k0:0));return W`<path class=${R} d=${I2(k(x)-s/2,A1-q,s,q,v1===S.length-1)}></path>`})}),z=V.map((c,x)=>`${k(x)},${A(c.income??0)}`).join(" ");return a`
      <svg viewBox="0 0 ${e} ${N2}" height=${N2} tabindex="0" role="img" aria-label=${C("stats.year_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${c=>c.pointerType==="mouse"&&(this.active=-1)}>
        <rect class="band" x=${B1+p*t} y=${_5} width=${p} height=${o} rx="4"></rect>
        ${n.map(c=>W`<line class="rule" x1=${B1} x2=${e} y1=${A(c)} y2=${A(c)}></line>
          <text x=${B1-8} y=${A(c)+4} text-anchor="end">${H.axis(c,d)}</text>`)}
        ${f}
        ${M?W`<polyline class="line" points=${z}></polyline>
              <circle class="dot" cx=${k(t)} cy=${A(V[t].income??0)} r="5"></circle>`:m}
        ${V.map((c,x)=>W`<text class=${x===t?"on":""} x=${k(x)} y=${N2-6} text-anchor="middle">${p<34?H.shortMonth(c.key).slice(0,1):H.shortMonth(c.key)}</text>`)}
      </svg>
      ${this.legend(D,M,V[t])}
    `}legend(C,H,V){let{t:e,format:t,months:M}=this,i=d=>M.reduce((o,A)=>o+d(A),0),n=(d,o,A="")=>{let p=s=>a`<td class="num ${s<-.005?"minus":""}">${t.money(s)}</td>`;return a`<tr class=${A}><th scope="row">${d}</th>${p(o(V))}${p(i(o))}</tr>`};return a`<table>
      <thead><tr><th></th><th scope="col">${t.shortMonth(V.key)}</th><th scope="col">${V.key.slice(0,4)}</th></tr></thead>
      <tbody>
        ${H?n(a`<i class="key key--line"></i>${e("table.income")}`,d=>d.income??0):m}
        ${C.map(d=>n(a`<i class="key ${d}"></i>${e(`stats.${d}`)}`,o=>o[d]))}
        ${n(e("table.expenses"),B2,"sum")}
        ${H?n(e("table.budget"),d=>(d.income??0)-B2(d),"sum"):m}
      </tbody>
    </table>`}};r1.styles=[h,u`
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
    `],l([Z({attribute:!1})],r1.prototype,"months",2),l([Z({attribute:!1})],r1.prototype,"t",2),l([Z({attribute:!1})],r1.prototype,"format",2),l([Z()],r1.prototype,"month",2),l([v()],r1.prototype,"active",2),l([v()],r1.prototype,"width",2);var W2=190,R5=10,w0=24,U1=48,I3=2,i1=class extends F{constructor(){super(...arguments);this.months=[];this.year="";this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width))}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}render(){let{t:C,format:H,width:V}=this,e=v3(this.months);if(!e.length)return m;let t=(this.months.find(c=>c.forecast)??this.months.at(-1)).key.slice(0,4),M=c=>e.findIndex(x=>x.year===c),i=Math.max(0,M(this.year)>=0?M(this.year):M(t)),n=c=>this.year=e[Math.min(e.length-1,Math.max(0,c))].year,d=N1(Math.max(...e.map(c=>c.repaid+c.interest)),3),o=d.at(-1)||1,A=W2-R5-w0,p=c=>R5+A*(1-c/o),s=(V-U1)/e.length,k=Math.min(28,s*.62),D=Math.ceil(36/s),f=c=>{let x=c.currentTarget.getBoundingClientRect();n(Math.floor((c.clientX-x.left-U1)/s))},z=c=>{let x={ArrowLeft:-1,ArrowRight:1}[c.key];x&&(c.preventDefault(),n(i+x))};return a`
      <svg viewBox="0 0 ${V} ${W2}" height=${W2} tabindex="0" role="img" aria-label=${C("loan.plan_label")} @click=${f} @keydown=${z}>
        <rect class="band" x=${U1+s*i} y=${R5} width=${s} height=${A} rx="4"></rect>
        ${d.map(c=>W`<line class="rule" x1=${U1} x2=${V} y1=${p(c)} y2=${p(c)}></line>
          <text x=${U1-8} y=${p(c)+4} text-anchor="end">${H.axis(c,o)}</text>`)}
        ${e.map((c,x)=>{let S=U1+s*(x+.5),I=S-k/2,R=p(c.repaid),v1=p(c.repaid+c.interest),A1=c.repaid>0&&c.interest>0,q=l2=>Math.max(1,l2);return W`${c.repaid>0?W`<path class="repaid" d=${I2(I,R+(A1?I3:0),k,q(p(0)-R-(A1?I3:0)),!A1)}></path>`:m}
            ${c.interest>0?W`<path class="interest" d=${I2(I,R-q(R-v1),k,q(R-v1),!0)}></path>`:m}
            ${x===i||x%D===0&&Math.abs(x-i)>=D?W`<text class=${x===i?"on":""} x=${Math.min(S,V-14)} y=${W2-6} text-anchor="middle">${c.year}</text>`:m}`})}
      </svg>
      ${this.table(e[i])}`}table(C){let{t:H,format:V}=this,e=t=>[t.repaid+t.interest,t.repaid,t.interest,t.balance].map(M=>a`<td class="num">${V.decimal(M)}</td>`);return a`<table aria-live="polite">
      <thead><tr><th scope="col">${C.year}</th><th scope="col">${H("loan.paid")}</th>
        <th scope="col"><i class="key repaid"></i>${H("loan.repayment")}</th><th scope="col"><i class="key interest"></i>${H("loan.interest_paid")}</th><th scope="col">${H("loan.balance")}</th></tr></thead>
      <tbody>
        ${C.months.map(t=>a`<tr><th scope="row">${V.shortMonth(t.key)}</th>${e(t)}</tr>
            ${t.extra||t.drawn?a`<tr class="note soft"><td colspan="5">${[t.extra?`${H("loan.extra")} ${V.money(t.extra)}`:"",t.drawn?`${H("loan.draw")} ${V.money(t.drawn)}`:""].filter(Boolean).join(" · ")}</td></tr>`:m}`)}
        <tr class="sum"><th scope="row">${H("loan.together")}</th>${e(C)}</tr>
      </tbody>
    </table>`}};i1.styles=[h,u`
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
    `],l([Z({attribute:!1})],i1.prototype,"months",2),l([Z({attribute:!1})],i1.prototype,"t",2),l([Z({attribute:!1})],i1.prototype,"format",2),l([v()],i1.prototype,"year",2),l([v()],i1.prototype,"width",2);var W3={monthly_expenses:"expenses.monthly",periodic_expenses:"expenses.periodic",variable_expenses:"expenses.variable",loans:"loan.title"},z3={description:"field.description",amount:"field.amount",category:"field.category",due:"field.due_date"},F5={search:"",person:"",kind:"",category:"",status:"active",method:""},G1=r=>"interval_months"in r,U3=(r,L)=>E(r,L)/(G1(r)?r.interval_months:1),o1=class extends b{constructor(){super(...arguments);this.segment="monthly_expenses";this.filter=F5;this.sort="description";this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close()}willUpdate(C){!C.has("preset")||!this.preset||(this.segment=this.preset.segment,this.filter={...F5,category:this.preset.category})}categoryName(C){return this.store.data.expense_categories.find(H=>H.id===C)?.name??"—"}person(C){let H=this.store.data.people.find(V=>V.id===C);return a`<span class="person" style="--person:${K(H?.color??0)}">${H?.name??"—"}</span>`}paid(C){let{method:H}=this.filter,V=this.store.data.payment_methods;return H?H==="-"?!c1(V,C.payment_method_id).length:D2(V,C,H):!0}fits(C){let H=this.filter,V="description"in C?C.description:`${C.place??""} ${C.note??""}`;return(!H.person||C.person_id===H.person)&&(!H.kind||C.kind===H.kind)&&(!H.category||C.category_id===H.category)&&this.paid(C)&&`${V} ${this.categoryName(C.category_id)}`.toLocaleLowerCase().includes(H.search.trim().toLocaleLowerCase())}contracts(C){let H=new Date,V={description:(e,t)=>e.description.localeCompare(t.description),amount:(e,t)=>E(t,this.store.month)-E(e,this.store.month),category:(e,t)=>this.categoryName(e.category_id).localeCompare(this.categoryName(t.category_id)),due:(e,t)=>G1(e)&&G1(t)?l1(e,H).getTime()-l1(t,H).getTime():0};return this.store.data[C].filter(e=>this.fits(e)&&(this.filter.status==="all"||D1(e,this.store.month)===this.filter.status||this.filter.status==="active"&&!!C1(e,this.store.month))).sort((e,t)=>V[this.sort](e,t)||V.description(e,t))}tools(C){let{t:H,filter:V}=this,e=this.store.data,t=C!=="variable_expenses",M=[V.person,V.kind,V.category,t&&V.status!=="active",V.method].filter(Boolean).length,i=(o,A,p)=>a`<label class="field small">${H(o)}
      <select class="input" @change=${s=>this.filter={...V,[A]:s.target.value}}>
        ${p.map(([s,k])=>a`<option value=${s} .selected=${s===V[A]}>${k}</option>`)}
      </select>
    </label>`,n=["",H("common.all")],d=[...e.expense_categories].sort((o,A)=>o.name.localeCompare(A.name));return a`
      <div class="tools">
        <input class="input" type="search" aria-label=${H("expenses.search")} placeholder=${H("expenses.search")}
          .value=${V.search} @input=${o=>this.filter={...V,search:o.target.value}} />
        ${t?a`<button type="button" class="btn" @click=${()=>this.open={sheet:"contract"}}>${O(e1)}${H("contract.new")}</button>`:m}
      </div>
      <details>
        <summary>${M?H("expenses.filter_active",{n:M}):H("expenses.filter")}</summary>
        <div class="fields">
          ${i("field.contract_payer","person",[n,...e.people.map(o=>[o.id,o.name])])}
          ${i("field.kind","kind",[n,["shared",H("kind.shared")],["own",H("kind.own")]])}
          ${i("field.category","category",[n,...d.map(o=>[o.id,o.name])])}
          ${e.payment_methods.length?i("payment.field","method",[n,...[...e.payment_methods].sort((o,A)=>o.name.localeCompare(A.name)).map(o=>[o.id,o.name]),["-",H("payment.none")]]):m}
          ${t?a`${i("expenses.status","status",[["active",H("expenses.active")],["ended",H("expenses.ended")],["planned",H("expenses.planned")],["all",H("common.all")]])}
                <label class="field small">${H("expenses.sort")}
                  <select class="input" @change=${o=>this.sort=o.target.value}>
                    ${Object.keys(z3).filter(o=>o!=="due"||C==="periodic_expenses").map(o=>a`<option value=${o} .selected=${o===this.sort}>${H(z3[o])}</option>`)}
                  </select>
                </label>`:m}
        </div>
        ${M?a`<button type="button" class="btn btn--small btn--quiet" @click=${()=>this.filter=F5}>${H("expenses.reset")}</button>`:m}
      </details>
    `}contractRow(C){let{t:H,format:V}=this,e=new Date,t=D1(C,this.store.month)==="active"?M2(C,e):null,M=C1(C,this.store.month),i=this.store.data.payment_methods.find(d=>d.id===C.payment_method_id),n=C.changes.find(d=>d.from.slice(0,7)>this.store.month&&!r2(C,d.from.slice(0,7)));return a`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"contract",entry:C}}>
        <span class="row__title">${C.description}</span>
        <span class="row__amount num">${V.money(E(C,this.store.month))}</span>
        <span class="meta soft small">
          ${M?a`<strong>${H(M<0?"special.refund_in":"special.in",{amount:V.money(Math.abs(M))})}</strong>`:m}
          ${this.person(C.person_id)}<span>${H(`kind.${C.kind}`)}</span><span>${this.categoryName(C.category_id)}</span>
          ${i?a`<span>${i.name}</span>`:m}
          ${G1(C)?a`<span>${H($5(C.interval_months),{n:C.interval_months})}, ${H("contract.due",{date:V.day(l1(C,e))})}</span>`:m}
          ${C.valid_from&&D1(C,this.store.month)==="planned"?a`<span>${H("contract.from",{date:V.day(T(C.valid_from))})}</span>`:m}
          ${n?a`<span>${H("price.next",{month:V.month(n.from.slice(0,7)),amount:V.money(n.amount)})}</span>`:m}
          ${C.valid_until?a`<span>${H("contract.until",{date:V.day(T(C.valid_until))})}</span>`:m}
          ${t&&t.deadline>=e?a`<span>${H("contract.cancel_by",{date:V.day(t.deadline)})}</span>`:m}
        </span>
        ${G1(C)?a`<span class="meta--right soft small num">${H("common.per_month",{amount:V.money(U3(C,this.store.month))})}</span>`:m}
      </button>
    </li>`}contractList(C){let{t:H,format:V}=this,e=this.contracts(C),t=e.reduce((M,i)=>M+C1(i,this.store.month),0);return a`<section class="card list">
      ${e.length?a`<ul>${e.map(M=>this.contractRow(M))}</ul>
            ${t?a`<p class="total"><span>${H("special.sum",{month:V.month(this.store.month)})}</span><span class="num">${V.money(t)}</span></p>`:m}
            <p class="total"><span>${H("expenses.sum_month")}</span><span class="num">${V.money(e.reduce((M,i)=>M+(D1(i,this.store.month)==="active"||this.filter.status!=="active"?U3(i,this.store.month):0),0))}</span></p>`:this.empty(this.store.data[C].length>0)}
    </section>`}bookingList(){let{t:C,format:H,store:V}=this,e=V.data.variable_expenses.filter(M=>M.date.startsWith(V.month)),t=e.filter(M=>this.fits(M)).sort(k1);return a`<section class="card list">
      ${t.length?a`${m3(t).map(M=>a`<p class="day"><span>${H.weekday(T(M.date))}</span><span class="num">${H.money(M.sum)}</span></p>
                <ul>${M.items.map(i=>this.bookingRow(i))}</ul>`)}
            <p class="total"><span>${C("expenses.sum")}</span><span class="num">${H.money(t.reduce((M,i)=>M+i.amount,0))}</span></p>`:e.length?this.empty(!0):a`<p class="empty soft">${C("booking.none")}</p>`}
    </section>`}bookingRow(C){let{t:H,format:V}=this,e=this.categoryName(C.category_id),t=this.store.data.payment_methods.find(M=>M.id===C.payment_method_id);return a`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"booking",entry:C}}>
        <span class="row__title">${e}</span><span class="row__amount num">${V.money(C.amount)}</span>
        <span class="meta soft small">${this.person(C.person_id)}<span>${H(`kind.${C.kind}`)}</span>${t?a`<span>${t.name}</span>`:m}${C.place?a`<span>${C.place}</span>`:m}${C.note?a`<span>${C.note}</span>`:m}</span>
      </button>
      <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${H("booking.delete")}: ${e} ${V.money(C.amount)}`}
        @click=${()=>this.store.remove("variable_expenses",C,H("booking.deleted",{text:`${e} · ${V.money(C.amount)}`}))}>${O(s1)}</button>
    </li>`}empty(C){return a`<p class="empty soft">${this.t(C?"expenses.no_match":"expenses.empty")}</p>`}sheet(C){let{t:H,open:V}=this;if(!V)return m;let e=V.sheet==="remove"?H("contract.remove_title",{name:V.entry.description}):V.sheet==="specials"?`${H("special.title")}: ${V.entry.description}`:V.sheet==="booking"?H(V.entry?"booking.edit":"booking.new"):H(V.entry?"contract.edit":C==="monthly_expenses"?"contract.new_monthly":"contract.new_periodic");return a`<fb-sheet .heading=${e} .closeLabel=${H("common.close")} @closed=${()=>this.open=void 0}>
      ${V.sheet==="contract"?a`<fb-contract-form .type=${C} .entry=${V.entry} .store=${this.store} .t=${H} .format=${this.format}
            @done=${this.closeSheet} @specials=${()=>this.open={sheet:"specials",entry:V.entry}} @remove=${()=>this.open={sheet:"remove",entry:V.entry}}></fb-contract-form>`:V.sheet==="booking"?a`<fb-booking-form .entry=${V.entry} .store=${this.store} .t=${H} .format=${this.format} @done=${this.closeSheet}></fb-booking-form>`:V.sheet==="specials"?a`<fb-specials-editor .type=${C} .contractId=${V.entry.id} .store=${this.store} .t=${H} .format=${this.format}></fb-specials-editor>`:this.removal(C,V.entry)}
    </fb-sheet>`}removal(C,H){let{t:V,store:e,format:t}=this,M=async()=>{let{created_at:d,...o}=H,A=s=>C==="periodic_expenses"?e.save(C,{...o,valid_until:s}):e.save(C,{...o,valid_until:s}),p={text:V("contract.ended",{name:H.description}),undo:()=>A(H.valid_until)};await e.attempt(()=>A(L2(e.month)),p)&&this.closeSheet()},i=async()=>{let d=V("booking.deleted",{text:H.description});await e.remove(C,H,d)&&this.closeSheet()},n=D1(H,e.month)==="active"&&(!H.valid_until||H.valid_until>L2(e.month));return a`
      ${n?a`<div class="choice">
            <button type="button" class="btn btn--primary" @click=${M}>${V("contract.end",{month:t.month(e.month)})}</button>
            <p class="soft">${V("contract.end_help")}</p>
          </div>`:m}
      <div class="choice">
        <button type="button" class="btn btn--danger" @click=${i}>${V("contract.delete")}</button>
        <p class="soft">${V("contract.delete_help")}</p>
      </div>
    `}render(){let{t:C}=this,H=this.store.data.household.variable_enabled,V=this.segment==="variable_expenses"&&!H?"monthly_expenses":this.segment;return a`<div class="stack">
      <div class="segments" role="group" aria-label=${C("expenses.segments")}>
        ${Object.keys(W3).filter(e=>H||e!=="variable_expenses").map(e=>a`<button type="button" aria-pressed=${e===V?"true":"false"}
              @click=${()=>{this.segment=e,e!=="periodic_expenses"&&this.sort==="due"&&(this.sort="description")}}>${C(W3[e])}</button>`)}
      </div>
      ${V==="loans"?a`<fb-loans-view .store=${this.store} .t=${C} .format=${this.format}></fb-loans-view>`:a`<div>${this.tools(V)}</div>
            <fb-payment-summary ?bookings=${V==="variable_expenses"} .store=${this.store} .t=${C} .format=${this.format} @booking=${e=>{this.segment="variable_expenses",this.open={sheet:"booking",entry:e.detail}}} @contract=${e=>{this.segment=G1(e.detail)?"periodic_expenses":"monthly_expenses",this.open={sheet:"contract",entry:e.detail}}}></fb-payment-summary>
            ${V==="variable_expenses"?this.bookingList():this.contractList(V)}
            ${this.sheet(V==="variable_expenses"?"monthly_expenses":V)}`}
    </div>`}};o1.styles=[h,u`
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
    `],l([Z({attribute:!1})],o1.prototype,"preset",2),l([v()],o1.prototype,"segment",2),l([v()],o1.prototype,"filter",2),l([v()],o1.prototype,"sort",2),l([v()],o1.prototype,"open",2);var $0={"tab.overview":"Übersicht","nav.label":"Bereiche","special.title":"Sonderzahlungen","special.help":"Nachzahlungen, Strafen oder Erstattungen zu diesem Vertrag. Sie zählen nur in ihrem Monat, mit Kategorie und Zahler des Vertrags, auch wenn er schon beendet ist.","special.cost":"Nachzahlung oder Strafe","special.refund":"Erstattung","special.add":"Eintragen","special.note_example":"z. B. Nachzahlung 2026","special.in":"+ Sonderzahlung {amount}","special.refund_in":"− Erstattung {amount}","special.sum":"Sonderzahlungen {month}","csv.specials":"Sonderzahlungen","csv.file_specials":"sonderzahlungen","limit.title":"Monatslimits","limit.field":"Limit pro Monat","limit.none":"kein Limit","limit.help":"Zählt alles in dieser Kategorie, gemeinsame und eigene Ausgaben, Verträge eingeschlossen.","limit.left":"noch {amount}","limit.over":"{amount} über dem Limit","limit.of":"{spent} von {limit}","limit.after":"danach noch {amount}","limit.after_over":"danach {amount} darüber","limit.limit":"Limit {amount}","limit.days":"Noch {n} Tage in diesem Monat","limit.last_day":"Letzter Tag des Monats","card.show_limits":"Monatslimits anzeigen","loan.title":"Kredite","loan.new":"Kredit erfassen","loan.edit":"Kredit bearbeiten","loan.empty_title":"Restschuld im Blick","loan.empty":"Erfasse zu einer monatlichen Rate Restschuld und Zins. Dann siehst du, ob die Schulden sinken und wann der Kredit abbezahlt ist.","loan.no_contract":"Lege die Rate zuerst als monatliche Ausgabe an. Danach kannst du sie hier als Kredit erfassen.","loan.contract":"Welche monatliche Ausgabe ist die Rate?","loan.contract_help":"Die Rate zählt weiter genau einmal als Ausgabe.","loan.type":"Art","loan.installment":"Ratenkredit","loan.credit_line":"Rahmenkredit","loan.balance":"Restschuld","loan.first_balance":"Restschuld zu Beginn","loan.as_of":"Stand vom","loan.balance_help":"Am besten vom letzten Kontoauszug. Eine Rate vom selben Tag ist darin schon enthalten. Bei einem neuen Kredit: Auszahlungsbetrag und Tag der Auszahlung.","loan.rate":"Sollzins pro Jahr in %","loan.rate_from":"Neuer Zinssatz gilt ab","loan.rate_always":"von Anfang an (Korrektur)","loan.payment_day":"Rate wird abgebucht am","loan.plan":"Tilgungsplan","loan.plan_help":"Jahr antippen für die einzelnen Monate. Beträge in Euro.","loan.plan_label":"Tilgung und Zinsen je Jahr. Mit den Pfeiltasten das Jahr wählen.","loan.paid":"Gezahlt","loan.charge":"Abbuchung","loan.charge_total":"Ein fester Betrag, Zinsen sind darin enthalten","loan.charge_percent":"Tilgung in % der Schuld, Zinsen extra","loan.charge_fixed":"Feste Tilgung, Zinsen extra","loan.charge_help":"Die App berechnet Tilgung und Zinsen ab dem Stichtag jeden Monat selbst. Der Betrag der Ausgabe wird dadurch ersetzt.","loan.percent":"Tilgung in %","loan.minimum":"Mindestens","loan.fixed":"Tilgung im Monat","loan.next_payment":"Nächste Abbuchung: {month}","loan.repayment":"Tilgung","loan.together":"Zusammen","contract.calculated":"Der Betrag ergibt sich aus Tilgung und Zinsen des Kredits. Ändern kannst du ihn unter Kredite.","loan.limit":"Kreditrahmen","loan.final_payment":"letzte Rate {amount}","loan.from":"Erste Rate am","loan.until":"Letzte Rate laut Vertrag","loan.until_help":"Die erste Rate ist bei einem neuen Kredit wichtig, sonst kommen Zinsen für die Zeit vor der Auszahlung dazu. Die letzte kann leer bleiben, dann läuft er, bis er abbezahlt ist. Beide sind „Läuft seit“ und „Läuft bis“ der Ausgabe.","loan.total":"Restschuld gesamt","loan.last_year":"in den letzten 12 Monaten","loan.since":"seit {date}","loan.rose":"{amount} mehr","loan.fell":"{amount} weniger","loan.unchanged":"Unverändert","loan.repaid":"Getilgt","loan.drawn":"Neu abgerufen","loan.opened":"Neu aufgenommen","loan.adjusted":"Abgleich mit der Bank","loan.change":"Veränderung der Schuld","loan.interest_paid":"Zinsen","loan.drawn_all":"{drawn} abgerufen, {repaid} getilgt: Die Tilgung wurde vollständig wieder abgerufen.","loan.drawn_part":"{drawn} abgerufen, {repaid} getilgt","loan.instalment":"Rate {amount}","loan.available":"{amount} frei","loan.paid_off":"Abbezahlt im {month}","loan.paid_off_line":"Ohne neue Abrufe abbezahlt im {month}","loan.done":"Abbezahlt","loan.residual":"Am Vertragsende ({month}) bleiben {amount} offen","loan.endless":"Die Rate deckt die Zinsen nicht, die Schuld sinkt nie","loan.interest_ahead":"Bis zum Ende fallen noch etwa {amount} Zinsen an.","loan.forecast":"erwartet","loan.chart_label":"Restschuld nach Monaten, gestrichelt ist die Erwartung. Mit den Pfeiltasten den Monat wählen.","loan.draw":"Abruf","loan.extra":"Sondertilgung","loan.add_draw":"Abruf eintragen","loan.add_extra":"Sondertilgung","loan.add_balance":"Mit Bank abgleichen","loan.draw_help":"Geld, das du aus dem Rahmen auf dein Konto geholt hast. Es erhöht die Schuld und zählt nicht als Einnahme.","loan.extra_help":"Senkt nur die Schuld. Soll sie auch als Ausgabe zählen, trage sie zusätzlich als Sonderzahlung am Vertrag ein.","loan.bookings":"Buchungen","loan.estimate":"Zwischen zwei Abgleichen ist die Restschuld berechnet. Gleiche sie ab und zu mit dem Kontoauszug ab.","loan.stop":"Nicht mehr als Kredit führen","loan.stop_help":"Restschuld, Zins und Kreditbuchungen von „{name}“ werden gelöscht. Die monatliche Ausgabe bleibt.","loan.stopped":"Kein Kredit mehr: {name}","price.question":"Ab wann gilt der neue Betrag?","price.from":"Neuer Betrag ab","price.from_help":"Frühere Monate behalten den bisherigen Betrag.","price.correct":"Nur eine Korrektur","price.correct_all":"Gilt auch rückwirkend, vergangene Monate rechnen sich neu.","price.correct_since":"Ersetzt den Betrag, der seit {month} gilt.","price.history":"Betragsverlauf","price.first":"Anfangs","price.since":"ab {month}","price.remove":"Änderung ab {month} entfernen","price.next":"ab {month}: {amount}","price.past":"Frühere Preisänderung nachtragen","price.past_help":"Ab {month} gilt {amount}. Trage ein, was davor galt.","price.before":"Betrag davor","price.changed_in":"Geändert ab","price.take_over":"In den Verlauf übernehmen","csv.payment":"Bezahlt über","csv.changes":"Betragsverlauf","booking.more":"Weitere Angaben","card.name":"Budget: Schnell buchen","card.description":"Einkäufe direkt im Dashboard buchen. Für nicht freigegebene Benutzer unsichtbar.","card.title":"Titel","card.show_settlement":"Ausgleich des Monats anzeigen","card.off":"Variable Ausgaben sind ausgeschaltet. Einschalten lassen sie sich im Budget unter Einstellungen.","card.not_set_up":"Das Budget ist noch nicht eingerichtet.","card.open":"Budget öffnen","remind.title":"Hinweise auf Kündigungsfristen","remind.text":"Eine Nachricht aufs Handy, wenn ein Vertrag bald gekündigt werden muss, und eine letzte Erinnerung drei Tage vorher. Jeweils gegen 9 Uhr, ohne Beträge.","remind.recipients":"Wer bekommt sie?","remind.none":"Es gibt noch kein Handy mit der Home-Assistant-App.","remind.days":"Wie lange vorher?","remind.test":"Testnachricht senden","remind.sent":"Testnachricht gesendet.","tab.stats":"Analysen","tab.settings":"Einstellungen","stats.categories":"Ausgaben nach Kategorie, {month}","stats.places":"Variable Ausgaben nach Ort, {month}","stats.year":"Einnahmen und Ausgaben {year}","stats.year_filtered":"Ausgaben der Auswahl {year}","stats.year_label":"Jahresverlauf nach Monaten. Mit den Pfeiltasten den Monat wählen, die Werte stehen in der Tabelle darunter.","stats.monthly":"Monatlich","stats.periodic":"Periodisch","stats.variable":"Variabel","stats.savings":"Sparen","stats.share":"{percent} der Ausgaben","stats.share_variable":"{percent} der variablen Ausgaben","stats.average":"Ø 3 Monate {amount}","stats.show_entries":"Einträge anzeigen","stats.no_place":"Ohne Angabe","stats.other_places":"Weitere Orte","stats.accrual_note":"Periodische Ausgaben zählen hier mit ihrem Monatsanteil, damit sich die Monate vergleichen lassen.","stats.filter_note":"Einnahmen und Budget gelten nur für den ganzen Haushalt und sind deshalb ausgeblendet.","payment.title":"Zahlungswege","payment.new":"Neuer Zahlungsweg","payment.field":"Bezahlt über","payment.none":"Ohne Zahlungsweg","payment.via":"über {name}","payment.via_field":"Wird abgebucht über","payment.direct":"Nichts weiter, zum Beispiel ein Konto","payment.via_help":"Eine Kreditkarte wird vom Girokonto abgebucht, PayPal vielleicht von der Karte. So zählt ein Vertrag auf dem ganzen Weg mit.","payment.owner":"Gehört","payment.settings_help":"Trage die Kartenabrechnung oder abgehobenes Bargeld selbst nicht als Ausgabe ein, sonst zählt alles doppelt.","payment.examples":"Übliche anlegen","payment.start":"Lege in den Einstellungen an, worüber ihr zahlt. Dann siehst du hier, was über welches Konto und welche Karte läuft.","payment.missing":"{n} ohne Zuordnung","payment.help":"Ausgegeben im {month}, darunter der Durchschnitt der fixen Ausgaben. Die Summen überschneiden sich: Was über PayPal auf die Karte geht, zählt bei beiden.","payment.average":"Ø {amount} fix im Monat","payment.contracts":"{n} Ausgaben","payment.contract":"1 Ausgabe","payment.through":"über {name}","payment.empty":"In diesem Monat läuft nichts darüber.","payment.assign":"Mehrere zuordnen","payment.assign_n":"{n} zuordnen","payment.assigned":"{n} zugeordnet: {name}","payment.only_open":"Nur ohne Zuordnung","payment.pick_all":"Alle auswählen","payment.pick_none":"Auswahl aufheben","payment.all_booked":"In diesem Monat ist nichts mehr zuzuordnen.","payment.all_done":"Alle laufenden Ausgaben sind zugeordnet.","master.expense_categories":"Ausgaben-Kategorien","master.new_person":"Neue Person","master.new_category":"Neue Kategorie","master.edit":"Bearbeiten","master.name":"Name","master.savings":"Rücklage","master.is_savings":"Rücklage oder Sparen","master.savings_help":"Rücklagen stehen in der Zeile „Sparen“ und zählen nicht zu den gemeinsamen Kosten.","master.entries":"{n} Einträge","master.delete":"Löschen","master.delete_title":"„{name}“ löschen","master.move":"{n} Einträge verschieben nach","master.choose":"Bitte wählen …","master.unused":"Wird von keinem Eintrag verwendet.","master.income_lost":"Dazu gehören {n} Einnahmen. Sie werden mit gelöscht, vergangene Monate rechnen sich dadurch neu.","master.person_in_use":"Dieser Person sind noch {n} Ausgaben zugeordnet. Ordne sie zuerst jemand anderem zu oder lösche sie.","master.last":"Mindestens ein Eintrag muss bleiben.","settings.household":"Haushalt","settings.mode":"Rechenweise für periodische Ausgaben","settings.accrual":"Rückstellung","settings.accrual_help":"Jeden Monat anteilig. Im Fälligkeitsmonat ist das Geld schon zurückgelegt.","settings.cash":"Kassensicht","settings.cash_help":"Der volle Betrag im Fälligkeitsmonat.","settings.variable":"Variable Ausgaben erfassen","settings.variable_help":"Einzelne Einkäufe buchen und getrennt abrechnen. Ausschalten löscht nichts, die Buchungen zählen nur nicht mehr mit.","csv.title":"Tabellen (CSV)","csv.text":"Zum Öffnen in Excel oder Numbers.","csv.german":"1","csv.expenses":"Verträge","csv.bookings":"Buchungen","csv.income":"Einnahmen","csv.file_expenses":"vertraege","csv.file_bookings":"buchungen","csv.file_income":"einnahmen","csv.month":"Monat","csv.person":"Wer","csv.category":"Kategorie","csv.amount":"Betrag","csv.date":"Datum","csv.place":"Wo","csv.kind":"Typ","csv.note":"Notiz","csv.type":"Art","csv.description":"Bezeichnung","csv.interval":"Turnus (Monate)","csv.due":"Nächste Fälligkeit","csv.per_month":"Je Monat","csv.valid_from":"Läuft seit","csv.valid_until":"Läuft bis","csv.notice":"Kündigungsfrist (Tage)","csv.renewal":"Verlängerung","csv.monthly":"Monatlich","csv.periodic":"Periodisch","tab.expenses":"Ausgaben","tab.income":"Einnahmen","common.close":"Schließen","common.cancel":"Abbrechen","common.save":"Speichern","common.undo":"Rückgängig","common.all":"Alle","common.per_month":"{amount} / Monat","kind.shared":"Gemeinsam","kind.own":"Eigene","field.amount":"Betrag","field.date":"Datum","field.category":"Kategorie","field.place":"Wo","field.place_example":"Ort …","field.note":"Notiz","field.payer":"Wer hat bezahlt?","field.contract_payer":"Wer zahlt?","field.kind":"Typ","field.description":"Bezeichnung","field.interval":"Turnus","field.due_date":"Fällig am","field.valid_from":"Läuft seit","field.valid_until":"Läuft bis","field.notice_period":"Kündigungsfrist","field.renewal":"Verlängert sich am","field.none":"nicht hinterlegt","interval.1":"Monatlich","interval.2":"Zweimonatlich","interval.3":"Vierteljährlich","interval.6":"Halbjährlich","interval.12":"Jährlich","interval.24":"Zweijährlich","interval.n":"Alle {n} Monate","notice.days":"{n} Tage","booking.new":"Neue Buchung","booking.edit":"Buchung bearbeiten","booking.book":"Buchen","booking.book_more":"Buchen und weitere","booking.booked":"Gebucht: {text}","booking.deleted":"Gelöscht: {text}","booking.delete":"Löschen","booking.progress":"{name}: {amount} im {month}","booking.average":"Ø {amount}","booking.none":"Für diesen Monat ist noch nichts gebucht.","expenses.monthly":"Monatlich","expenses.periodic":"Periodisch","expenses.variable":"Variabel","expenses.segments":"Art der Ausgaben","expenses.search":"Suchen …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Zeitraum","expenses.active":"Laufend","expenses.ended":"Beendet","expenses.planned":"Künftig","expenses.sort":"Sortieren","expenses.reset":"Zurücksetzen","expenses.sum_month":"Summe je Monat","expenses.sum":"Summe","expenses.empty":"Hier ist noch nichts erfasst.","expenses.no_match":"Kein Eintrag passt zur Auswahl.","contract.new_monthly":"Neue monatliche Ausgabe","contract.new_periodic":"Neue periodische Ausgabe","contract.new":"Neu","contract.edit":"Ausgabe bearbeiten","contract.due":"fällig am {date}","contract.until":"läuft bis {date}","contract.from":"ab {date}","contract.cancel_by":"kündbar bis {date}","contract.validity_help":"Leer heißt unbegrenzt. „Läuft bis“ beendet einen gekündigten Vertrag, ohne dass vergangene Monate sich ändern.","contract.provision":"Rückstellung: {amount} pro Monat","contract.deadline":"Verlängert sich am {renewal}, Kündigung also bis {deadline}.","contract.no_renewal":"Für die Erinnerung fehlt noch der Verlängerungstermin.","contract.period_wrong":"Das Ende liegt vor dem Beginn.","contract.remove":"Beenden oder löschen …","contract.remove_title":"„{name}“ entfernen","contract.end":"Zum Ende {month} beenden","contract.end_help":"Zählt danach nicht mehr mit, bleibt aber in allen früheren Monaten erhalten. Meist die richtige Wahl.","contract.delete":"Endgültig löschen","contract.delete_help":"Verschwindet auch rückwirkend, vergangene Monate rechnen sich neu. Nur für Tippfehler und Doppeltes.","contract.ended":"Beendet: {name}","income.title":"Einnahmen {month}","income.year":"Übersicht {year}","income.carry":"Auf alle folgenden Monate {year} übertragen","income.carried":"Auf die folgenden Monate übertragen.","income.copy_text":"Für {year} ist noch nichts erfasst.","income.copy":"Werte aus {year} übernehmen","income.copied":"Werte übernommen.","income.help":"Beträge werden gespeichert, sobald du das Feld verlässt.","income.month":"Monat","income.no_categories":"Es gibt noch keine Einnahmen-Kategorie.","settle.mark":"Als erledigt vermerken","settle.unmark":"Vermerk lösen","settle.running":"Der Monat läuft noch, der Betrag kann sich ändern.","common.loading":"Budget wird geladen …","common.error":"Das hat nicht geklappt: {message}","common.retry":"Neu laden","common.total":"Gesamt","denied.title":"Kein Zugriff","denied.text":"Dieses Konto ist für das Budget nicht freigegeben. Freigeben kann es ein Administrator unter Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren.","setup.title":"Budget einrichten","setup.text":"Übernimm deine Sicherung aus der Haushaltsrechnung oder beginne neu.","setup.fresh":"Neu beginnen","setup.fresh_text":"Wer teilt sich die Kosten? Die üblichen Kategorien sind schon dabei.","setup.person":"Person {n}","setup.add_person":"Weitere Person","setup.start":"Budget anlegen","import.title":"Sicherung übernehmen","import.text":"In der Haushaltsrechnung: Einstellungen → Sichern und wiederherstellen → als JSON herunterladen.","import.choose":"Datei auswählen","import.unreadable":"Die Datei ist keine JSON-Datei.","import.too_big":"Die Datei ist zu groß.","import.found":"Gefunden in {file}","import.period":"Zeitraum: {from} bis {to}","import.replace_warning":"Die vorhandenen Daten werden vollständig ersetzt. Speichere sie vorher, wenn du sie noch brauchst.","import.confirm":"Übernehmen","import.confirm_replace":"Vorhandene Daten ersetzen","import.cancel":"Abbrechen","import.done":"Die Sicherung ist übernommen.","export.title":"Sicherung speichern","export.text":"Alles als JSON-Datei. Sie lässt sich hier wieder einlesen und enthält eure Finanzdaten im Klartext.","export.button":"Herunterladen","count.people":"Personen","count.expense_categories":"Kategorien","count.income_categories":"Einnahmen-Kategorien","count.payment_methods":"Zahlungswege","count.monthly_expenses":"Monatliche Ausgaben","count.periodic_expenses":"Periodische Ausgaben","count.variable_expenses":"Variable Ausgaben","count.income":"Einnahmen","count.monthly_settlements":"Monatsabschlüsse","month.previous":"Voriger Monat","month.next":"Nächster Monat","month.today":"Zum laufenden Monat","settle.title":"Ausgleich","settle.pays":"{from} überweist an {to}","settle.even":"Alles ausgeglichen","settle.no_income":"Für diesen Monat sind keine Einnahmen erfasst. Ohne sie lässt sich der Ausgleich nicht berechnen.","settle.base_load":"Fixe Ausgaben","settle.consumption":"Variable Ausgaben","settle.done":"Abgerechnet am {date}: {amount}","settle.done_undated":"Abgerechnet: {amount}","settle.changed":"Seither hat sich der Betrag geändert.","settle.open":"Noch nicht abgerechnet","coming.deadlines":"Kündigungsfrist läuft ab","coming.until":"bis {date}","coming.payments":"In den nächsten zwei Wochen fällig","table.title":"Einnahmen & Ausgaben","table.position":"Position","table.income":"Einnahmen","table.share":"Anteil am Einkommen","table.own_fixed":"Eigene, monatlich","table.own_periodic":"Eigene, periodisch","table.own_variable":"Eigene, variabel","table.shared_fixed":"Gemeinsame, monatlich","table.shared_periodic":"Gemeinsame, periodisch","table.shared_variable":"Gemeinsame, variabel","table.balance_base":"Ausgleich fixe Ausgaben","table.balance_variable":"Ausgleich variable Ausgaben","table.savings":"Sparen","table.expenses":"Summe Ausgaben","table.budget":"Verbleibendes Budget"},P0={"tab.overview":"Overview","nav.label":"Sections","special.title":"One-off payments","special.help":"Back payments, penalties or refunds of this contract. They only count in their month, with the contract’s category and payer, even after it has ended.","special.cost":"Back payment or penalty","special.refund":"Refund","special.add":"Add","special.note_example":"e.g. back payment 2026","special.in":"+ one-off {amount}","special.refund_in":"− refund {amount}","special.sum":"One-off payments {month}","csv.specials":"One-off payments","csv.file_specials":"one-off-payments","limit.title":"Monthly limits","limit.field":"Limit per month","limit.none":"no limit","limit.help":"Counts everything in this category, shared and own expenses, contracts included.","limit.left":"{amount} left","limit.over":"{amount} over the limit","limit.of":"{spent} of {limit}","limit.after":"then {amount} left","limit.after_over":"then {amount} over","limit.limit":"Limit {amount}","limit.days":"{n} days left this month","limit.last_day":"Last day of the month","card.show_limits":"Show monthly limits","loan.title":"Loans","loan.new":"Add loan","loan.edit":"Edit loan","loan.empty_title":"Keep an eye on your debts","loan.empty":"Add the remaining debt and interest to a monthly instalment to see whether your debts shrink and when the loan is paid off.","loan.no_contract":"Add the instalment as a monthly expense first. Then you can turn it into a loan here.","loan.contract":"Which monthly expense is the instalment?","loan.contract_help":"The instalment still counts as an expense exactly once.","loan.type":"Type","loan.installment":"Instalment loan","loan.credit_line":"Credit line","loan.balance":"Remaining debt","loan.first_balance":"Debt at the beginning","loan.as_of":"As of","loan.balance_help":"Best taken from your last statement. An instalment of the same day is already included. For a new loan: the amount and day it was paid out.","loan.rate":"Interest per year in %","loan.rate_from":"New rate applies from","loan.rate_always":"the beginning (correction)","loan.payment_day":"Instalment is paid on","loan.plan":"Repayment plan","loan.plan_help":"Tap a year to see its months. Amounts in euros.","loan.plan_label":"Repayment and interest by year. Choose the year with the arrow keys.","loan.paid":"Paid","loan.charge":"Monthly charge","loan.charge_total":"One fixed amount that includes interest","loan.charge_percent":"Repayment in % of the debt, interest on top","loan.charge_fixed":"Fixed repayment, interest on top","loan.charge_help":"From the day of the known debt on, repayment and interest are calculated every month. They replace the amount of the expense.","loan.percent":"Repayment in %","loan.minimum":"At least","loan.fixed":"Repayment per month","loan.next_payment":"Next charge: {month}","loan.repayment":"Repayment","loan.together":"Together","contract.calculated":"The amount is the repayment and interest of the loan. Change it under Loans.","loan.limit":"Credit limit","loan.final_payment":"last instalment {amount}","loan.from":"First instalment on","loan.until":"Last instalment by contract","loan.until_help":"The first instalment matters for a new loan, otherwise interest from before it was paid out is added. Leave the last one empty if the loan runs until it is paid off. Both are the period of the expense.","loan.total":"Total debt","loan.last_year":"in the last 12 months","loan.since":"since {date}","loan.rose":"{amount} more","loan.fell":"{amount} less","loan.unchanged":"Unchanged","loan.repaid":"Repaid","loan.drawn":"Newly drawn","loan.opened":"Newly taken out","loan.adjusted":"Adjusted to the bank","loan.change":"Change of the debt","loan.interest_paid":"Interest","loan.drawn_all":"{drawn} drawn, {repaid} repaid: everything repaid was drawn again.","loan.drawn_part":"{drawn} drawn, {repaid} repaid","loan.instalment":"Instalment {amount}","loan.available":"{amount} available","loan.paid_off":"Paid off in {month}","loan.paid_off_line":"Without new draws paid off in {month}","loan.done":"Paid off","loan.residual":"{amount} will still be owed at the end ({month})","loan.endless":"The instalment does not cover the interest, the debt never shrinks","loan.interest_ahead":"About {amount} of interest is still to come.","loan.forecast":"expected","loan.chart_label":"Debt by month, the dashed part is expected. Choose a month with the arrow keys.","loan.draw":"Draw","loan.extra":"Extra repayment","loan.add_draw":"Add draw","loan.add_extra":"Extra repayment","loan.add_balance":"Compare with the bank","loan.draw_help":"Money taken from the credit line. It adds to the debt and does not count as income.","loan.extra_help":"Only lowers the debt. To count it as an expense too, also add it as a one-off payment of the contract.","loan.bookings":"Entries","loan.estimate":"Between two comparisons the debt is calculated. Compare it with your statement from time to time.","loan.stop":"Stop tracking as a loan","loan.stop_help":"The debt, interest and entries of “{name}” will be deleted. The monthly expense stays.","loan.stopped":"No longer a loan: {name}","price.question":"When does the new amount start?","price.from":"New amount from","price.from_help":"Earlier months keep the previous amount.","price.correct":"Just a correction","price.correct_all":"Applies to past months too, which changes their results.","price.correct_since":"Replaces the amount in force since {month}.","price.history":"Amounts over time","price.first":"At first","price.since":"from {month}","price.remove":"Remove the change from {month}","price.next":"from {month}: {amount}","price.past":"Add an earlier price change","price.past_help":"{amount} applies from {month}. Enter what applied before.","price.before":"Amount before","price.changed_in":"Changed in","price.take_over":"Add to the history","csv.payment":"Paid with","csv.changes":"Amounts over time","booking.more":"More details","card.name":"Budget: quick entry","card.description":"Add purchases right on the dashboard. Invisible to users without access.","card.title":"Title","card.show_settlement":"Show this month’s settlement","card.off":"Variable expenses are switched off. Turn them on in the budget’s settings.","card.not_set_up":"The budget has not been set up yet.","card.open":"Open budget","remind.title":"Cancellation reminders","remind.text":"A message to the phone when a contract has to be cancelled soon, and a last one three days ahead. Around 9 a.m., without amounts.","remind.recipients":"Who gets them?","remind.none":"There is no phone with the Home Assistant app yet.","remind.days":"How long ahead?","remind.test":"Send a test message","remind.sent":"Test message sent.","tab.stats":"Statistics","tab.settings":"Settings","stats.categories":"Expenses by category, {month}","stats.places":"Variable expenses by place, {month}","stats.year":"Income and expenses {year}","stats.year_filtered":"Selected expenses {year}","stats.year_label":"The year by month. Choose a month with the arrow keys; its values are in the table below.","stats.monthly":"Monthly","stats.periodic":"Periodic","stats.variable":"Variable","stats.savings":"Savings","stats.share":"{percent} of expenses","stats.share_variable":"{percent} of variable expenses","stats.average":"3-month avg. {amount}","stats.show_entries":"Show entries","stats.no_place":"Not specified","stats.other_places":"Other places","stats.accrual_note":"Periodic expenses count with their monthly share here so that months can be compared.","stats.filter_note":"Income and budget only apply to the whole household and are hidden.","payment.title":"Payment methods","payment.new":"New payment method","payment.field":"Paid with","payment.none":"No payment method","payment.via":"via {name}","payment.via_field":"Charged to","payment.direct":"Nothing else, e.g. an account","payment.via_help":"A credit card is charged to the account, PayPal perhaps to the card. A contract counts all the way.","payment.owner":"Belongs to","payment.settings_help":"Do not enter the card statement or cash withdrawals as an expense, or everything counts twice.","payment.examples":"Add the usual ones","payment.start":"Add your accounts and cards in the settings to see here what runs over which of them.","payment.missing":"{n} not assigned","payment.help":"Spent in {month}, with the average of fixed expenses below. The sums overlap: what PayPal charges to a card counts for both.","payment.average":"avg. {amount} fixed per month","payment.contracts":"{n} expenses","payment.contract":"1 expense","payment.through":"via {name}","payment.empty":"Nothing runs over it this month.","payment.assign":"Assign several","payment.assign_n":"Assign {n}","payment.assigned":"{n} assigned: {name}","payment.only_open":"Only unassigned","payment.pick_all":"Select all","payment.pick_none":"Clear selection","payment.all_booked":"Nothing left to assign this month.","payment.all_done":"All running expenses are assigned.","master.expense_categories":"Expense categories","master.new_person":"New person","master.new_category":"New category","master.edit":"Edit","master.name":"Name","master.savings":"Savings","master.is_savings":"Savings","master.savings_help":"Savings are listed separately and do not count as shared costs.","master.entries":"{n} entries","master.delete":"Delete","master.delete_title":"Delete “{name}”","master.move":"Move {n} entries to","master.choose":"Please choose …","master.unused":"No entry uses it.","master.income_lost":"It has {n} income entries. They will be deleted too, which changes the results of past months.","master.person_in_use":"{n} expenses still belong to this person. Assign them to somebody else or delete them first.","master.last":"At least one must remain.","settings.household":"Household","settings.mode":"How periodic expenses count","settings.accrual":"Set aside monthly","settings.accrual_help":"A share every month, so the money is there when it is due.","settings.cash":"When paid","settings.cash_help":"The full amount in the month it is due.","settings.variable":"Track variable expenses","settings.variable_help":"Add single purchases and settle them separately. Switching it off deletes nothing; the entries just no longer count.","csv.title":"Spreadsheets (CSV)","csv.text":"To open in Excel or Numbers.","csv.german":"0","csv.expenses":"Contracts","csv.bookings":"Entries","csv.income":"Income","csv.file_expenses":"contracts","csv.file_bookings":"entries","csv.file_income":"income","csv.month":"Month","csv.person":"Person","csv.category":"Category","csv.amount":"Amount","csv.date":"Date","csv.place":"Place","csv.kind":"Type","csv.note":"Note","csv.type":"Kind","csv.description":"Description","csv.interval":"Interval (months)","csv.due":"Next due date","csv.per_month":"Per month","csv.valid_from":"Runs since","csv.valid_until":"Runs until","csv.notice":"Notice period (days)","csv.renewal":"Renewal","csv.monthly":"Monthly","csv.periodic":"Periodic","tab.expenses":"Expenses","tab.income":"Income","common.close":"Close","common.cancel":"Cancel","common.save":"Save","common.undo":"Undo","common.all":"All","common.per_month":"{amount} / month","kind.shared":"Shared","kind.own":"Own","field.amount":"Amount","field.date":"Date","field.category":"Category","field.place":"Where","field.place_example":"Place …","field.note":"Note","field.payer":"Who paid?","field.contract_payer":"Who pays?","field.kind":"Type","field.description":"Description","field.interval":"Interval","field.due_date":"Due on","field.valid_from":"Runs since","field.valid_until":"Runs until","field.notice_period":"Notice period","field.renewal":"Renews on","field.none":"not set","interval.1":"Monthly","interval.2":"Every two months","interval.3":"Quarterly","interval.6":"Half-yearly","interval.12":"Yearly","interval.24":"Every two years","interval.n":"Every {n} months","notice.days":"{n} days","booking.new":"New entry","booking.edit":"Edit entry","booking.book":"Add","booking.book_more":"Add and continue","booking.booked":"Added: {text}","booking.deleted":"Deleted: {text}","booking.delete":"Delete","booking.progress":"{name}: {amount} in {month}","booking.average":"avg. {amount}","booking.none":"Nothing has been added for this month yet.","expenses.monthly":"Monthly","expenses.periodic":"Periodic","expenses.variable":"Variable","expenses.segments":"Type of expenses","expenses.search":"Search …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Period","expenses.active":"Running","expenses.ended":"Ended","expenses.planned":"Planned","expenses.sort":"Sort by","expenses.reset":"Reset","expenses.sum_month":"Total per month","expenses.sum":"Total","expenses.empty":"Nothing here yet.","expenses.no_match":"No entry matches.","contract.new_monthly":"New monthly expense","contract.new_periodic":"New periodic expense","contract.new":"New","contract.edit":"Edit expense","contract.due":"due on {date}","contract.until":"runs until {date}","contract.from":"from {date}","contract.cancel_by":"cancel by {date}","contract.validity_help":"Empty means unlimited. “Runs until” ends a cancelled contract without changing past months.","contract.provision":"Set aside: {amount} per month","contract.deadline":"Renews on {renewal}, so cancel by {deadline}.","contract.no_renewal":"The reminder still needs the renewal date.","contract.period_wrong":"The end is before the start.","contract.remove":"End or delete …","contract.remove_title":"Remove “{name}”","contract.end":"End after {month}","contract.end_help":"No longer counts afterwards but stays in all earlier months. Usually the right choice.","contract.delete":"Delete permanently","contract.delete_help":"Disappears from past months too, which changes their results. Only for typos and duplicates.","contract.ended":"Ended: {name}","income.title":"Income in {month}","income.year":"Overview {year}","income.carry":"Copy to all following months of {year}","income.carried":"Copied to the following months.","income.copy_text":"Nothing has been entered for {year} yet.","income.copy":"Take over the values of {year}","income.copied":"Values taken over.","income.help":"Amounts are saved when you leave the field.","income.month":"Month","income.no_categories":"There is no income category yet.","settle.mark":"Mark as settled","settle.unmark":"Remove mark","settle.running":"The month is still running, the amount may change.","common.loading":"Loading the budget …","common.error":"That didn’t work: {message}","common.retry":"Reload","common.total":"Total","denied.title":"No access","denied.text":"This account may not see the budget. An administrator can allow it under Settings → Devices & services → Familienbudget → Configure.","setup.title":"Set up the budget","setup.text":"Take over your backup from Haushaltsrechnung or start fresh.","setup.fresh":"Start fresh","setup.fresh_text":"Who shares the costs? The usual categories are included.","setup.person":"Person {n}","setup.add_person":"Add person","setup.start":"Create budget","import.title":"Take over a backup","import.text":"In Haushaltsrechnung: Settings → Back up and restore → download as JSON.","import.choose":"Choose file","import.unreadable":"This is not a JSON file.","import.too_big":"The file is too large.","import.found":"Found in {file}","import.period":"Period: {from} to {to}","import.replace_warning":"The existing data will be replaced completely. Save it first if you still need it.","import.confirm":"Take over","import.confirm_replace":"Replace existing data","import.cancel":"Cancel","import.done":"The backup has been taken over.","export.title":"Save a backup","export.text":"Everything as a JSON file. It can be read in here again and contains your finances in plain text.","export.button":"Download","count.people":"People","count.expense_categories":"Categories","count.income_categories":"Income categories","count.payment_methods":"Payment methods","count.monthly_expenses":"Monthly expenses","count.periodic_expenses":"Periodic expenses","count.variable_expenses":"Variable expenses","count.income":"Income entries","count.monthly_settlements":"Monthly settlements","month.previous":"Previous month","month.next":"Next month","month.today":"Go to the current month","settle.title":"Settlement","settle.pays":"{from} pays {to}","settle.even":"All settled","settle.no_income":"There is no income for this month. The settlement cannot be calculated without it.","settle.base_load":"Fixed expenses","settle.consumption":"Variable expenses","settle.done":"Settled on {date}: {amount}","settle.done_undated":"Settled: {amount}","settle.changed":"The amount has changed since.","settle.open":"Not settled yet","coming.deadlines":"Cancellation deadline coming up","coming.until":"by {date}","coming.payments":"Due within the next two weeks","table.title":"Income & expenses","table.position":"Item","table.income":"Income","table.share":"Share of income","table.own_fixed":"Own, monthly","table.own_periodic":"Own, periodic","table.own_variable":"Own, variable","table.shared_fixed":"Shared, monthly","table.shared_periodic":"Shared, periodic","table.shared_variable":"Shared, variable","table.balance_base":"Settlement of fixed expenses","table.balance_variable":"Settlement of variable expenses","table.savings":"Savings","table.expenses":"Total expenses","table.budget":"Remaining budget"};function E5(r){let L=r.startsWith("de")?$0:P0;return(C,H)=>{let V=L[C];return H?V.replace(/\{(\w+)\}/g,(e,t)=>String(H[t]??"")):V}}var B0=1500,T0=7e3,_0=(r,{collection:L,upsert:C,delete:H})=>{let V=new Map(r[L].map(e=>[e.id,e]));for(let e of H)V.delete(e);for(let e of C)V.set(e.id,e);return{...r,[L]:[...V.values()]}},G3=(r,L)=>!!r&&typeof r=="object"&&L in r,Q1=r=>G3(r,"message")&&typeof r.message=="string"&&r.message?r.message:String(r),z2=class{constructor(){this.denied=!1;this.month=y(new Date);this.hosts=new Set}attach(L){this.hosts.add(L)}detach(L){this.hosts.delete(L)}notify(){for(let L of this.hosts)L.requestUpdate()}showMonth(L){this.month=L,this.notify()}tell(L){clearTimeout(this.noticeTimer),this.notice=L,L&&(this.noticeTimer=setTimeout(()=>this.tell(),T0)),this.notify()}async attempt(L,C){try{await L()}catch(H){return this.tell({text:Q1(H),error:!0}),!1}return C&&this.tell(C),!0}connect(L){if(this.hass=L,this.unsubscribe||this.denied)return;let C=L.connection.subscribeMessage(H=>this.handle(H),{type:"family_budget/subscribe"});this.unsubscribe=C,C.catch(H=>{if(this.unsubscribe!==C)return;this.unsubscribe=void 0;let V=G3(H,"code")?H.code:void 0;V==="unauthorized"?this.deny():V==="not_loaded"?this.reconnect():this.fatal=Q1(H),this.notify()})}disconnect(){clearTimeout(this.retry);let L=this.unsubscribe;this.unsubscribe=void 0,L?.then(C=>C()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),B0)}deny(){this.denied=!0,this.data=void 0}handle(L){L.type==="snapshot"?(this.data=L.data,this.fatal=void 0):L.type==="change"?this.data&&(this.data=_0(this.data,L)):L.type==="household"?this.data&&(this.data={...this.data,household:L.household}):L.type==="denied"?(this.disconnect(),this.deny()):this.reconnect(),this.notify()}call(L,C){return this.hass.callWS({type:`family_budget/${L}`,...C})}start(L){return this.call("start",{people:L})}checkBackup(L){return this.call("import",{backup:L,dry_run:!0})}importBackup(L,C){return this.call("import",{backup:L,replace:C})}save(L,C){return this.call("save",{collection:L,item:C})}patchContract(L,C,H){let V=this.data[L].find(e=>e.id===C);return this.call("save",{collection:L,item:{...V,id:C,...H}})}remove(L,C,H){return this.attempt(()=>this.call("delete",{collection:L,item_id:C.id}),{text:H,undo:()=>this.call("save",{collection:L,item:C,restore:!0})})}discard(L,C){return this.call("delete",{collection:L,item_id:C})}assignPayment(L,C){return this.call("assign_payment",{item_ids:L,method_id:C})}setIncome(L){return this.call("income",{entries:L})}setHousehold(L){return this.call("household",L)}saveMaster(L,C){return this.call("master/save",{collection:L,item:C})}deleteMaster(L,C,H,V){return this.call("master/delete",{collection:L,item_id:C,target_id:H,discard_income:V})}reminders(){return this.call("reminders",{})}setReminders(L,C){return this.call("reminders/set",{recipients:L,days:C})}testReminders(){return this.call("reminders/test",{})}settle(L,C,H,V,e){return this.call("settle",{month:`${L}-01`,part:C,amount:H,payer_id:V,recipient_id:e})}unsettle(L,C){return this.call("unsettle",{month:`${L}-01`,part:C})}};var Q3=u`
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
`;var K3=u`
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
`,q3=(r,L)=>{let{notice:C}=r;if(!C)return m;let H=()=>{r.tell(),r.attempt(C.undo)};return a`<span>${C.text}</span>
    ${C.undo?a`<button type="button" class="undo" @click=${H}>${L("common.undo")}</button>`:m}
    <button type="button" aria-label=${L("common.close")} @click=${()=>r.tell()}>${O(o2)}</button>`};var D5={overview:"uebersicht",expenses:"ausgaben",income:"einnahmen",stats:"analysen",settings:"einstellungen"},R0={overview:w5,expenses:k5,income:u5,stats:Z5,settings:E2},F0=800,j3=Object.keys(D5),E0=j3.filter(r=>r!=="settings"),D0="input, select, textarea, dialog, .table-wrap, .chips, svg",Y=class extends F{constructor(){super(...arguments);this.narrow=!1;this.localTab="overview";this.wide=!1;this.booking=!1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=F0);this.store=new z2;this.locale="";this.t=E5("de");this.format=r5("de","EUR");this.showCategory=C=>{this.preset=C.detail,this.go("expenses")};this.onTouchStart=C=>{let H=C.composedPath().some(t=>t instanceof Element&&t.matches(D0)),{clientX:V,clientY:e}=C.touches[0];this.touch=H||C.touches.length>1||this.tab==="settings"?void 0:{x:V,y:e,at:C.timeStamp}};this.onTouchEnd=C=>{let H=this.touch;if(this.touch=void 0,!H||!this.store.data)return;let V=C.changedTouches[0].clientX-H.x,e=C.changedTouches[0].clientY-H.y;Math.abs(V)>60&&Math.abs(V)>1.5*Math.abs(e)&&C.timeStamp-H.at<900&&this.store.showMonth(B(this.store.month,V<0?1:-1))}}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(!C.has("hass")||!this.hass)return;let H=this.hass.locale?.language??this.hass.language??"de",V=this.hass.config?.currency??"EUR";this.locale!==H+V&&(this.locale=H+V,this.t=E5(H),this.format=r5(H,V)),this.toggleAttribute("dark",!!this.hass.themes?.darkMode),this.isConnected&&this.store.connect(this.hass)}updated(){let{notice:C}=this.store;if(C===this.shownNotice)return;this.shownNotice=C;let H=this.renderRoot.querySelector(".notice");H?.matches(":popover-open")&&H.hidePopover(),H?.showPopover()}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0];return j3.find(H=>D5[H]===C)??"overview"}go(C){this.localTab=C,C!=="expenses"&&(this.preset=void 0),this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${D5[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}view(C){let{store:H,t:V,format:e}=this;return C==="settings"?a`<fb-settings-view .store=${H} .t=${V} .format=${e}></fb-settings-view>`:a`<fb-month-nav .store=${H} .t=${V} .format=${e}></fb-month-nav>
      ${C==="expenses"?a`<fb-expenses-view .preset=${this.preset} .store=${H} .t=${V} .format=${e}></fb-expenses-view>`:C==="income"?a`<fb-income-view .store=${H} .t=${V} .format=${e}></fb-income-view>`:C==="stats"?a`<fb-stats-view .store=${H} .t=${V} .format=${e} @show-category=${this.showCategory}></fb-stats-view>`:a`<fb-overview-view .store=${H} .t=${V} .format=${e}></fb-overview-view>`}`}content(){let{t:C,store:H}=this;return H.denied?a`<div class="message">${O(y5)}<h1>${C("denied.title")}</h1><p class="soft">${C("denied.text")}</p></div>`:H.fatal?a`<div class="message"><p>${C("common.error",{message:H.fatal})}</p>
        <button type="button" class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button></div>`:H.data?H.data.people.length?this.view(this.tab):a`<fb-setup-view .store=${H} .t=${C} .format=${this.format}></fb-setup-view>`:a`<div class="message" role="status">${C("common.loading")}</div>`}tabs(C){let H=this.tab;return E0.map(V=>a`<button type="button" aria-current=${V===H?"page":"false"} @click=${()=>this.go(V)}>
        ${C?O(R0[V]):m}<span>${this.t(`tab.${V}`)}</span>
      </button>`)}noticeBar(){let{notice:C}=this.store;return C?a`<div popover="manual" class="notice ${C.error?"notice--error":""}" role=${C.error?"alert":"status"}>
      ${q3(this.store,this.t)}
    </div>`:m}bookingSheet(){if(!this.booking)return m;let{store:C,t:H,format:V}=this;return a`<fb-sheet class="quick" .heading=${H("booking.new")} .closeLabel=${H("common.close")} @closed=${()=>this.booking=!1}>
      <fb-booking-form .store=${C} .t=${H} .format=${V}
        @done=${()=>this.renderRoot.querySelector("fb-sheet.quick")?.close()}></fb-booking-form>
    </fb-sheet>`}render(){let{store:C,t:H}=this,V=!!C.data?.people.length,e=!V||this.tab==="settings"||this.tab==="expenses";return a`
      <div class="topbar">
        ${this.narrow?a`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:m}
        <h1>${C.data?.household.name??"Budget"}</h1>
        ${V&&this.wide?a`<nav class="tabs" aria-label=${H("nav.label")}>${this.tabs(!1)}</nav>`:m}
        ${V&&C.data.household.variable_enabled?a`<button type="button" class="icon-btn add" aria-label=${H("booking.new")} @click=${()=>this.booking=!0}>${O(e1)}</button>`:m}
        ${V?a`<button type="button" class="icon-btn cog" aria-label=${H("tab.settings")} aria-current=${this.tab==="settings"?"page":"false"}
              @click=${()=>this.go("settings")}>${O(E2)}</button>`:m}
      </div>
      <main class=${e?"slim":""} @touchstart=${{handleEvent:this.onTouchStart,passive:!0}} @touchend=${this.onTouchEnd}>${this.content()}</main>
      ${V&&!this.wide?a`<nav class="tabbar" aria-label=${H("nav.label")}>${this.tabs(!0)}</nav>`:m}
      ${V?this.bookingSheet():m}${this.noticeBar()}
    `}};Y.styles=[Q3,h,K3,u`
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
    `],l([Z({attribute:!1})],Y.prototype,"hass",2),l([Z({type:Boolean})],Y.prototype,"narrow",2),l([Z({attribute:!1})],Y.prototype,"route",2),l([Z({attribute:!1})],Y.prototype,"panel",2),l([v()],Y.prototype,"localTab",2),l([v()],Y.prototype,"wide",2),l([v()],Y.prototype,"booking",2),l([v()],Y.prototype,"preset",2);var N0=38e5,a1=class extends b{constructor(){super(...arguments);this.replace=!1;this.error="";this.busy=!1;this.done=!1;this.onFile=C=>{let H=C.target,V=H.files?.[0];H.value="",V&&(this.found=void 0,this.run(async()=>{let e;try{e=JSON.parse(await V.text())}catch{throw new Error(this.t("import.unreadable"))}if(new TextEncoder().encode(JSON.stringify(e)).length>N0)throw new Error(this.t("import.too_big"));this.found={file:V.name,backup:e,summary:await this.store.checkBackup(e)}}))};this.confirm=()=>{let{backup:C}=this.found;this.run(async()=>{await this.store.importBackup(C,this.replace),this.found=void 0,this.done=!0})}}async run(C){this.busy=!0,this.error="",this.done=!1;try{await C()}catch(H){this.error=Q1(H)}this.busy=!1}render(){let C=this.t;return a`<section class="card">
      <h2>${C("import.title")}</h2>
      <p class="soft">${C("import.text")}</p>
      ${this.found?this.preview(this.found):a`<label class="btn file">
            ${O(O5)}${C("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:m}
      ${this.done?a`<p role="status">${C("import.done")}</p>`:m}
    </section>`}preview({file:C,summary:H}){let V=this.t,{first_month:e,last_month:t}=H;return a`
      <h3>${V("import.found",{file:C})}</h3>
      <dl class="counts">
        ${Object.entries(H.counts).map(([M,i])=>a`<dt>${V(`count.${M}`)}${M==="people"?a` <span class="soft">(${H.people.join(", ")})</span>`:m}</dt>
            <dd class="num">${i}</dd>`)}
      </dl>
      ${e&&t?a`<p class="soft">${V("import.period",{from:this.format.month(e),to:this.format.month(t)})}</p>`:m}
      ${this.replace?a`<p class="error-text">${V("import.replace_warning")}</p>`:m}
      <div class="btn-row">
        <button type="button" class="btn ${this.replace?"btn--danger":"btn--primary"}" ?disabled=${this.busy} @click=${this.confirm}>
          ${V(this.replace?"import.confirm_replace":"import.confirm")}
        </button>
        <button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.found=void 0}>${V("import.cancel")}</button>
      </div>
    `}};a1.styles=[h,u`
      .file { position: relative; align-self: flex-start; }
      .file input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
    `],l([Z({type:Boolean})],a1.prototype,"replace",2),l([v()],a1.prototype,"found",2),l([v()],a1.prototype,"error",2),l([v()],a1.prototype,"busy",2),l([v()],a1.prototype,"done",2);var n2=(r,L,C,H)=>r.find(V=>V.person_id===L&&V.category_id===C&&V.month.startsWith(H))?.amount??0,N5=(r,L,C)=>C.flatMap(H=>r.people.flatMap(V=>r.income_categories.map(e=>({person_id:V.id,category_id:e.id,month:`${H}-01`,amount:n2(r.income,V.id,e.id,L)}))));var A2=class extends b{save(L,C){let{store:H}=this,V=L.map(e=>({...e,amount:n2(H.data.income,e.person_id,e.category_id,e.month.slice(0,7))}));H.attempt(()=>H.setIncome(L),C?{text:C,undo:()=>H.setIncome(V)}:void 0)}onChange(L,C,H){let V=L.target,e=w(V.value);V.value=this.format.decimal(e);let{month:t,data:M}=this.store;e!==n2(M.income,C,H,t)&&this.save([{person_id:C,category_id:H,month:`${t}-01`,amount:e}])}monthCard(L,C){let{t:H,format:V,store:e}=this,t=e.data,M=Array.from({length:11-C},(n,d)=>y1(L,C+1+d)),i=t.income.some(n=>n.month.startsWith(e.month));return a`<section class="card">
      <h2>${H("income.title",{month:V.month(e.month)})}</h2>
      ${t.people.map(n=>a`<div class="group">
          <h3><span class="person" style="--person:${K(n.color)}">${n.name}</span></h3>
          ${t.income_categories.map(d=>a`<label class="line"><span>${d.name}</span>
              <input class="input input--amount" inputmode="decimal" autocomplete="off" aria-label=${`${d.name}, ${n.name}`}
                .value=${H1(V.decimal(n2(t.income,n.id,d.id,e.month)))}
                @focus=${o=>o.target.select()}
                @keydown=${o=>o.key==="Enter"&&o.target.blur()}
                @change=${o=>this.onChange(o,n.id,d.id)} />
            </label>`)}
        </div>`)}
      <p class="soft small">${H("income.help")}</p>
      ${M.length&&i?a`<button type="button" class="btn" @click=${()=>this.save(N5(t,e.month,M),H("income.carried"))}>
            ${H("income.carry",{year:L})}</button>`:m}
    </section>`}yearCard(L){let{t:C,format:H,store:V}=this,e=V.data,t=Array.from({length:12},(A,p)=>y1(L,p)),M=new Map;for(let A of e.income){let p=`${A.month.slice(0,7)} ${A.person_id}`;M.set(p,(M.get(p)??0)+A.amount)}let i=(A,p)=>M.get(`${A} ${p}`)??0,n=(A,p=e.people.map(s=>s.id))=>A.reduce((s,k)=>s+p.reduce((D,f)=>D+i(k,f),0),0),d=!n(t),o=e.income.some(A=>A.month.startsWith(`${L-1}`)&&A.amount);return a`<section class="card">
      <h2>${C("income.year",{year:L})}</h2>
      ${d&&o?a`<p>${C("income.copy_text",{year:L})}</p>
            <button type="button" class="btn"
              @click=${()=>this.save(t.flatMap((A,p)=>N5(e,y1(L-1,p),[A])),C("income.copied"))}>
              ${C("income.copy",{year:L-1})}</button>`:m}
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${C("income.month")}</th>${e.people.map(A=>a`<th scope="col">${A.name}</th>`)}<th scope="col">${C("common.total")}</th></tr></thead>
        <tbody>${t.map(A=>a`<tr aria-current=${A===V.month?"true":"false"}>
            <th scope="row"><button type="button" aria-label=${H.month(A)} @click=${()=>V.showMonth(A)}>${H.shortMonth(A)}</button></th>
            ${e.people.map(p=>a`<td class="num">${H.money(i(A,p.id))}</td>`)}<td class="num">${H.money(n([A]))}</td>
          </tr>`)}</tbody>
        <tfoot><tr><th scope="row">${C("common.total")}</th>${e.people.map(A=>a`<td class="num">${H.money(n(t,[A.id]))}</td>`)}<td class="num">${H.money(n(t))}</td></tr></tfoot>
      </table></div>
    </section>`}render(){if(!this.store.data.income_categories.length)return a`<p class="card soft">${this.t("income.no_categories")}</p>`;let{year:L,month:C}=N(`${this.store.month}-01`);return a`<div class="grid">${this.monthCard(L,C)}${this.yearCard(L)}</div>`}};A2.styles=[h,u`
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
    `];var _=class extends b{constructor(){super(...arguments);this.contractId="";this.type="installment";this.balance="";this.date=U(new Date);this.rate="";this.rateFrom=y(new Date);this.day=1;this.limit="";this.charge="total";this.percent="";this.repayment="";this.from="";this.until="";this.busy=!1;this.submit=async C=>{C.preventDefault();let{entry:H,store:V}=this,e=b2(this.rate);if(!this.contractId||Number.isNaN(e))return;let t=H?this.rateChanged?this.rateFrom?w1(H.loan.interest,this.rateFrom,e):{amount:e,changes:[]}:H.loan.interest:{amount:e,changes:[]},M={type:this.type,balance:w(this.balance),balance_date:this.date,interest:t,payment_day:this.day,limit:this.type==="credit_line"&&w(this.limit)?w(this.limit):null,repayment:this.chosenRepayment,bookings:H?.loan.bookings??[]},i=H?.loan.repayment&&!M.repayment?$2(H,new Date):{};this.busy=!0;let n=await V.attempt(()=>V.patchContract("monthly_expenses",this.contractId,{...i,loan:M,valid_from:this.from||null,valid_until:this.until||null}));this.busy=!1,n&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let{entry:C,format:H}=this;if(!C)return;let{loan:V}=C;this.contractId=C.id,this.type=V.type,this.balance=H.decimal(V.balance),this.date=V.balance_date,this.rate=H.plain(this.currentRate),this.day=V.payment_day,this.limit=V.limit?H.decimal(V.limit):"",V.repayment&&(this.charge=V.repayment.percent===null?"fixed":"percent",this.percent=H.plain(V.repayment.percent??2),this.repayment=H.decimal(V.repayment.amount)),this.from=C.valid_from??"",this.until=C.valid_until??""}get currentRate(){return this.entry?$(this.entry.loan.interest,y(new Date)):0}get candidates(){return this.store.data.monthly_expenses.filter(C=>!C.loan).sort((C,H)=>C.description.localeCompare(H.description))}pick(C){this.contractId=C;let H=this.candidates.find(V=>V.id===C);this.from=H?.valid_from??"",this.until=H?.valid_until??""}setCharge(C){this.charge=C,C==="percent"&&(this.percent||=this.format.plain(2),this.repayment||=this.format.decimal(50))}get chosenRepayment(){return this.type!=="credit_line"||this.charge==="total"?null:{percent:this.charge==="percent"?b2(this.percent):null,amount:w(this.repayment)}}get rateChanged(){return!!this.entry&&b2(this.rate)!==this.currentRate}render(){let{t:C,format:H,entry:V,candidates:e}=this;if(!V&&!e.length)return a`<p>${C("loan.no_contract")}</p>`;let t=o=>o.target.value,M=y(new Date),i=this.date.slice(0,7),n=Array.from({length:37},(o,A)=>B(M,A-24)).filter(o=>o>i),d=V?.loan.bookings[0]?.date;return a`<form @submit=${this.submit}>
      ${V?m:a`<label class="field">${C("loan.contract")}
              <select class="input" required @change=${o=>this.pick(t(o))}>
                <option value="">${C("master.choose")}</option>
                ${e.map(o=>a`<option value=${o.id} .selected=${o.id===this.contractId}>${o.description} · ${H.money($(o,M))}</option>`)}
              </select></label>
            <p class="soft small">${C("loan.contract_help")}</p>`}
      <div class="group" role="group" aria-labelledby="type"><span class="label" id="type">${C("loan.type")}</span>
        <div class="chips">${["installment","credit_line"].map(o=>a`<button type="button" class="chip" aria-pressed=${o===this.type} @click=${()=>this.type=o}>${C(`loan.${o}`)}</button>`)}</div></div>
      <div class="fields">
        <label class="field">${C(V?"loan.first_balance":"loan.balance")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${H.decimal(0)}
            .value=${this.balance} @input=${o=>this.balance=t(o)} /></label>
        <label class="field">${C("loan.as_of")}
          <input class="input" type="date" required max=${d??U(new Date)} .value=${this.date} @input=${o=>this.date=t(o)} /></label>
        <p class="soft small wide">${C("loan.balance_help")}</p>
        <label class="field">${C("loan.rate")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*" placeholder=${H.plain(5.99)}
            .value=${this.rate} @input=${o=>this.rate=t(o)} /></label>
        <label class="field">${C("loan.payment_day")}
          <select class="input" @change=${o=>this.day=+t(o)}>
            ${Array.from({length:31},(o,A)=>A+1).map(o=>a`<option value=${o} .selected=${o===this.day}>${o}.</option>`)}
          </select></label>
        ${this.rateChanged&&n.length?a`<label class="field wide">${C("loan.rate_from")}
              <select class="input" @change=${o=>this.rateFrom=t(o)}>
                <option value="" .selected=${!this.rateFrom}>${C("loan.rate_always")}</option>
                ${n.map(o=>a`<option value=${o} .selected=${o===this.rateFrom}>${H.month(o)}</option>`)}
              </select></label>`:m}
        ${this.type==="credit_line"?a`<label class="field">${C("loan.limit")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)}
                .value=${this.limit} @input=${o=>this.limit=t(o)} /></label>
            <label class="field wide">${C("loan.charge")}
              <select class="input" @change=${o=>this.setCharge(t(o))}>
                ${["total","percent","fixed"].map(o=>a`<option value=${o} .selected=${o===this.charge}>${C(`loan.charge_${o}`)}</option>`)}
              </select></label>
            ${this.charge==="percent"?a`<label class="field">${C("loan.percent")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*"
                    .value=${this.percent} @input=${o=>this.percent=t(o)} /></label>`:m}
            ${this.charge==="total"?m:a`<label class="field">${C(this.charge==="percent"?"loan.minimum":"loan.fixed")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[1-9].*" placeholder=${H.decimal(0)}
                    .value=${this.repayment} @input=${o=>this.repayment=t(o)} /></label>
                <p class="soft small wide">${C("loan.charge_help")}</p>`}`:m}
        <label class="field">${C("loan.from")}
          <input class="input" type="date" .value=${this.from} @input=${o=>this.from=t(o)} /></label>
        <label class="field">${C("loan.until")}
          <input class="input" type="date" min=${this.from||m} .value=${this.until} @input=${o=>this.until=t(o)} /></label>
        <p class="soft small wide">${C("loan.until_help")}</p>
      </div>
      <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${C("common.save")}</button></div>
    </form>`}};_.styles=[h,u`form { display: flex; flex-direction: column; gap: var(--sp-4); }`],l([Z({attribute:!1})],_.prototype,"entry",2),l([v()],_.prototype,"contractId",2),l([v()],_.prototype,"type",2),l([v()],_.prototype,"balance",2),l([v()],_.prototype,"date",2),l([v()],_.prototype,"rate",2),l([v()],_.prototype,"rateFrom",2),l([v()],_.prototype,"day",2),l([v()],_.prototype,"limit",2),l([v()],_.prototype,"charge",2),l([v()],_.prototype,"percent",2),l([v()],_.prototype,"repayment",2),l([v()],_.prototype,"from",2),l([v()],_.prototype,"until",2),l([v()],_.prototype,"busy",2);var U2=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(r=>r.toString(16).padStart(2,"0")).join("");var Y3=120,L1=class extends b{constructor(){super(...arguments);this.amount="";this.date="";this.note="";this.busy=!1;this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.add=async(C,H)=>{C.preventDefault();let V=w(this.amount);if(!/\d/.test(this.amount)||!V&&this.adding!=="balance")return this.amountInput?.focus();let e={id:U2(),type:this.adding,date:this.date,amount:V,note:this.note.trim()||null};this.busy=!0;let t=await this.store.attempt(()=>this.saveBookings(H.id,M=>[...M,e]),{text:this.t("booking.booked",{text:`${this.t(`loan.${e.type}`)} · ${this.format.money(V)}`}),undo:()=>this.saveBookings(H.id,M=>M.filter(i=>i.id!==e.id))});this.busy=!1,t&&(this.adding=void 0)}}show(C){this.open=C,this.adding=void 0}since(C,H){let V=B(y(H),-11),e=C.map(t=>t.loan.balance_date).reduce((t,M)=>t<M?t:M);return e.slice(0,7)<V?this.t("loan.last_year"):this.t("loan.since",{date:this.format.day(T(e))})}outlook(C,H){let{t:V,format:e}=this;if(H.balance<.005&&H.paidOff)return a`<span class="down">${V("loan.done")}</span>`;if(H.endless)return a`<span class="up">${V("loan.endless")}</span>`;if(H.paidOff){let t=e.month(H.paidOff);return C.loan.type==="credit_line"?a`<span>${V("loan.paid_off_line",{month:t})}</span>`:a`<span>${V("loan.paid_off",{month:t})}${H.finalPayment?`, ${V("loan.final_payment",{amount:e.money(H.finalPayment)})}`:""}</span>`}return a`<span class="up">${V("loan.residual",{amount:e.money(H.residual),month:e.month(H.months.at(-1).key)})}</span>`}direction(C){let{t:H,format:V}=this,e=d5(C);return Math.abs(e)<.005?a`<span class="soft">${H("loan.unchanged")}</span>`:a`<span class=${e>0?"up":"down"}>${e>0?"▲":"▼"} ${H(e>0?"loan.rose":"loan.fell",{amount:V.money(Math.abs(e))})}</span>`}facts(C){let{t:H,format:V}=this,e=(t,M)=>Math.abs(M)<.005?m:a`<dt>${t}</dt><dd class="num">${V.money(M)}</dd>`;return a`<dl class="facts">
      ${e(H("loan.repaid"),-C.repaid)}${e(H("loan.drawn"),C.drawn)}${e(H("loan.opened"),C.opened)}${e(H("loan.adjusted"),C.adjusted)}
      <dt class="sum">${H("loan.change")}</dt><dd class="sum num">${V.money(d5(C))}</dd>
      ${e(H("loan.interest_paid"),C.interest)}
    </dl>`}drawnAgain(C,H){if(C.loan.type!=="credit_line"||H.drawn<.005)return m;let{t:V,format:e}=this,t=H.drawn>=H.repaid;return a`<span class=${t?"up":""}>${V(t?"loan.drawn_all":"loan.drawn_part",{drawn:e.money(H.drawn),repaid:e.money(H.repaid)})}</span>`}summary(C,H,V){let{t:e,format:t}=this,M=x3(H.map(i=>k2(i,V)));return a`<section class="card">
      <h2>${e("loan.total")}</h2>
      <div><p class="hero num">${t.money(H.reduce((i,n)=>i+n.balance,0))}</p><p>${this.direction(M)} <span class="soft">${this.since(C,V)}</span></p></div>
      <fb-debt-chart .months=${c3(C,H,V,Y3)} .t=${e} .format=${t}></fb-debt-chart>
      ${this.facts(M)}
    </section>`}row(C,H,V){let{t:e,format:t}=this,M=this.store.data.people.find(n=>n.id===C.person_id),i=k2(H,V);return a`<li><button type="button" class="loan" @click=${()=>this.show({sheet:"detail",id:C.id})}>
      <span class="line"><strong>${C.description}</strong><strong class="num">${t.money(H.balance)}</strong></span>
      <span class="meta soft small">
        <span class="person" style="--person:${K(M?.color??0)}">${M?.name??"—"}</span>
        <span>${e(`loan.${C.loan.type}`)}</span><span>${t.plain($(C.loan.interest,y(V)))} %</span>
        <span>${e("loan.instalment",{amount:t.money(E(C,y(V)))})}</span>
        ${C.loan.limit?a`<span>${e("loan.available",{amount:t.money(Math.max(0,C.loan.limit-H.balance))})}</span>`:m}
      </span>
      <span class="line small">${this.outlook(C,H)}</span>
      ${C.loan.type==="credit_line"?a`<span class="line small">${this.drawnAgain(C,i)}</span>`:m}
    </button></li>`}startAdding(C){this.adding=C,this.amount="",this.note="",this.date=U(new Date),this.updateComplete.then(()=>this.amountInput?.focus())}saveBookings(C,H){let{loan:V}=A5(this.store.data).find(e=>e.id===C);return this.store.patchContract("monthly_expenses",C,{loan:{...V,bookings:H(V.bookings)}})}drop(C,H){this.store.attempt(()=>this.saveBookings(C.id,V=>V.filter(e=>e.id!==H.id)),{text:this.t("booking.deleted",{text:`${this.t(`loan.${H.type}`)} · ${this.format.money(H.amount)}`}),undo:()=>this.saveBookings(C.id,V=>[...V,H])})}nextPayment(C,H){let V=C.loan.repayment&&[...H.payments].find(([,d])=>d.ahead);if(!V)return m;let[e,{total:t,interest:M}]=V,{t:i,format:n}=this;return a`<div class="group"><h3>${i("loan.next_payment",{month:n.month(e)})}</h3><dl class="facts">
      <dt>${i("loan.repayment")}</dt><dd class="num">${n.money(t-M)}</dd>
      <dt>${i("loan.interest_paid")}</dt><dd class="num">${n.money(M)}</dd>
      <dt class="sum">${i("loan.together")}</dt><dd class="num sum">${n.money(t)}</dd></dl></div>`}detail(C,H){let{t:V,format:e,adding:t}=this,M=e2(C,H),i=k2(M,H),n=B(y(H),Y3),d=A=>A.target.value,o=C.loan.type==="credit_line"?["draw","extra","balance"]:["extra","balance"];return a`
      <div><p class="hero num">${e.money(M.balance)}</p><p class="small">${this.outlook(C,M)}</p></div>
      <div class="btn-row">${o.map(A=>a`<button type="button" class="chip" aria-pressed=${A===t} @click=${()=>A===t?this.adding=void 0:this.startAdding(A)}>${V(`loan.add_${A}`)}</button>`)}</div>
      ${t?a`<form @submit=${A=>this.add(A,C)}>
            <p class="soft small">${V(`loan.${t}_help`)}</p>
            <div class="fields">
              <label class="field">${V(t==="balance"?"loan.balance":"field.amount")}
                <input id="loan-amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${e.decimal(0)} .value=${this.amount} @input=${A=>this.amount=d(A)} /></label>
              <label class="field">${V("field.date")}
                <input class="input" type="date" required min=${C.loan.balance_date} .value=${this.date} @input=${A=>this.date=d(A)} /></label>
              <label class="field wide">${V("field.note")}
                <input class="input" maxlength="200" autocomplete="off" .value=${this.note} @input=${A=>this.note=d(A)} /></label>
            </div>
            <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${V("common.save")}</button></div>
          </form>`:m}
      <fb-debt-chart .months=${M.months.filter(A=>A.key<=n)} .t=${V} .format=${e}></fb-debt-chart>
      <div class="group"><h3>${this.since([C],H)}</h3><p class="small">${this.drawnAgain(C,i)}</p>${this.facts(i)}</div>
      ${this.nextPayment(C,M)}
      ${M.payments.size?a`<div class="group"><h3>${V("loan.plan")}</h3><p class="soft small">${V("loan.plan_help")}</p>
        <fb-loan-plan .months=${M.months} .t=${V} .format=${e}></fb-loan-plan></div>`:m}
      ${M.interestAhead>0&&!M.endless?a`<p class="soft small">${V("loan.interest_ahead",{amount:e.money(M.interestAhead)})}</p>`:m}
      ${C.loan.bookings.length?a`<div class="group"><h3>${V("loan.bookings")}</h3><ul class="bookings">${[...C.loan.bookings].reverse().map(A=>a`<li><span>${V(`loan.${A.type}`)} <span class="soft small">${e.day(T(A.date))}${A.note?` · ${A.note}`:""}</span></span>
              <span class="num">${e.money(A.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${V("booking.delete")}: ${V(`loan.${A.type}`)} ${e.money(A.amount)}`} @click=${()=>this.drop(C,A)}>${O(s1)}</button></li>`)}</ul></div>`:m}
      <p class="soft small">${V("loan.estimate")}</p>
      <div class="btn-row">
        <button type="button" class="btn" @click=${()=>this.show({sheet:"edit",id:C.id})}>${V("loan.edit")}</button>
        <button type="button" class="btn btn--quiet" @click=${()=>this.show({sheet:"stop",id:C.id})}>${V("loan.stop")}</button>
      </div>`}sheet(C,H){let{open:V,t:e,store:t,format:M}=this;if(!V)return m;let i="id"in V?C.find(o=>o.id===V.id):void 0;if(V.sheet!=="new"&&!i)return m;let n=async()=>{let{loan:o,amount:A,changes:p}=i,s=k=>t.patchContract("monthly_expenses",i.id,{loan:k,...k?{amount:A,changes:p}:$2(i,H)});await t.attempt(()=>s(null),{text:e("loan.stopped",{name:i.description}),undo:()=>s(o)})&&this.closeSheet()},d=V.sheet==="new"?e("loan.new"):V.sheet==="edit"?e("loan.edit"):V.sheet==="stop"?e("loan.stop"):i.description;return a`<fb-sheet .heading=${d} .closeLabel=${e("common.close")} @closed=${()=>this.open=void 0}>
      ${V.sheet==="detail"?this.detail(i,H):V.sheet==="stop"?a`<p>${e("loan.stop_help",{name:i.description})}</p>
              <div class="btn-row"><button type="button" class="btn btn--danger" @click=${n}>${e("loan.stop")}</button>
                <button type="button" class="btn" @click=${()=>this.show({sheet:"detail",id:i.id})}>${e("common.cancel")}</button></div>`:a`<fb-loan-form .entry=${i} .store=${t} .t=${e} .format=${M}
              @done=${()=>i?this.show({sheet:"detail",id:i.id}):this.closeSheet()}></fb-loan-form>`}
    </fb-sheet>`}render(){let{t:C}=this,H=new Date,V=A5(this.store.data),e=V.map(t=>({r:t,c:e2(t,H)})).sort((t,M)=>M.c.balance-t.c.balance);return a`<div class="stack">
      ${e.length?a`${this.summary(e.map(t=>t.r),e.map(t=>t.c),H)}
            <section class="card loans"><ul>${e.map(({r:t,c:M})=>this.row(t,M,H))}</ul></section>`:a`<section class="card"><h2>${C("loan.empty_title")}</h2><p class="soft">${C("loan.empty")}</p></section>`}
      <button type="button" class="btn add" @click=${()=>this.show({sheet:"new"})}>${O(e1)}${C("loan.new")}</button>
      ${this.sheet(V,H)}
    </div>`}};L1.styles=[h,u`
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
    `],l([v()],L1.prototype,"open",2),l([v()],L1.prototype,"adding",2),l([v()],L1.prototype,"amount",2),l([v()],L1.prototype,"date",2),l([v()],L1.prototype,"note",2),l([v()],L1.prototype,"busy",2),l([x1("#loan-amount")],L1.prototype,"amountInput",2);var I0={people:{title:"count.people",new:"master.new_person"},expense_categories:{title:"master.expense_categories",new:"master.new_category",help:"master.savings_help"},income_categories:{title:"count.income_categories",new:"master.new_category"},payment_methods:{title:"payment.title",new:"payment.new",help:"payment.settings_help"}},I5=[["Girokonto",null],["American Express","Girokonto"],["PayPal (Amex)","American Express"],["PayPal (Girokonto)","Girokonto"],["Bar",null]],n1=class extends b{constructor(){super(...arguments);this.collection="people";this.deleting=!1;this.target="";this.busy=!1;this.addExamples=()=>this.run(async()=>{for(let[C,H]of I5)await this.store.saveMaster("payment_methods",{name:C,via:this.store.data.payment_methods.find(V=>V.name===H)?.id??null})})}get items(){return[...this.store.data[this.collection]].sort((C,H)=>C.name.localeCompare(H.name))}usage(C){let H=this.store.data;if(this.collection==="payment_methods")return{expenses:[...W1(H),...H.variable_expenses].filter(t=>t.payment_method_id===C).length,income:0};let V=this.collection==="people"?"person_id":"category_id",e=t=>t.filter(M=>M[V]===C).length;return{expenses:this.collection==="income_categories"?0:e(H.monthly_expenses)+e(H.periodic_expenses)+e(H.variable_expenses),income:this.collection==="expense_categories"?0:e(H.income)}}edit(C){this.open={...C,limitText:C.limit?this.format.decimal(C.limit):""},this.deleting=!1,this.target=""}close(){this.renderRoot.querySelector("fb-sheet")?.close()}async run(C){this.busy=!0;let H=await this.store.attempt(C);this.busy=!1,H&&this.close()}render(){let{t:C}=this,H=I0[this.collection];return a`<section class="card">
      <div class="head"><h2>${C(H.title)}</h2>
        <button type="button" class="btn btn--small" aria-label=${C(H.new)} @click=${()=>this.edit({name:"",is_savings:!1})}>${O(e1)}${C("contract.new")}</button></div>
      <ul>${this.items.map(V=>{let{expenses:e,income:t}=this.usage(V.id);return a`<li><button type="button" class="row" @click=${()=>this.edit(V)}>
          <span>${"color"in V?a`<span class="person" style="--person:${K(V.color)}">${V.name}</span>`:V.name}
            ${"is_savings"in V&&V.is_savings?a`<span class="soft small">· ${C("master.savings")}</span>`:m}
            ${"limit"in V&&V.limit?a`<span class="soft small">· ${C("limit.limit",{amount:this.format.money(V.limit)})}</span>`:m}
            ${"via"in V&&V.via?a`<span class="soft small">· ${C("payment.via",{name:this.items.find(M=>M.id===V.via)?.name??"—"})}</span>`:m}</span>
          <span class="soft small num">${C("master.entries",{n:e+t})}</span>
        </button></li>`})}</ul>
      ${this.collection==="payment_methods"&&!this.items.length?a`<div class="btn-row"><button type="button" class="btn" ?disabled=${this.busy} @click=${this.addExamples}>${C("payment.examples")}</button></div>
            <p class="soft small">${I5.map(([V])=>V).join(", ")}</p>`:m}
      ${H.help?a`<p class="soft small">${C(H.help)}</p>`:m}
      ${this.open?a`<fb-sheet .heading=${this.deleting?C("master.delete_title",{name:this.open.name}):C(this.open.id?"master.edit":H.new)}
          .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
          ${this.deleting?this.removal(this.open.id):this.form(this.open)}
        </fb-sheet>`:m}
    </section>`}form(C){let{t:H,store:V,collection:e}=this,t=d=>{d.preventDefault();let{id:o,name:A,is_savings:p,limitText:s}=C;this.run(()=>V.saveMaster(e,{...o&&{id:o},name:A.trim(),...e==="expense_categories"&&{is_savings:p,limit:w(s??"")||null},...e==="payment_methods"&&{via:C.via??null,person_id:C.person_id??null}}))},M=(d,o,A,p)=>a`<label class="field">${H(d)}
      <select class="input" @change=${s=>this.open={...C,[o]:s.target.value||null}}>
        <option value="" .selected=${!C[o]}>${H(A)}</option>
        ${p.map(s=>a`<option value=${s.id} .selected=${s.id===C[o]}>${s.name}</option>`)}
      </select></label>`,i=V.data.payment_methods,n=e==="payment_methods"&&!C.id?I5.filter(([d])=>!i.some(o=>o.name.toLowerCase()===d.toLowerCase())):[];return a`<form @submit=${t}>
      ${n.length?a`<div class="btn-row">${n.map(([d,o])=>a`<button type="button" class="chip" aria-pressed=${C.name===d}
              @click=${()=>this.open={...C,name:d,via:i.find(A=>A.name===o)?.id??null}}>${d}</button>`)}</div>`:m}
      <label class="field">${H("master.name")}
        <input class="input" required maxlength="80" autocomplete="off" pattern=".*\\S.*" autofocus .value=${C.name}
          @input=${d=>this.open={...C,name:d.target.value}} />
      </label>
      ${e==="expense_categories"?a`<label class="field">${H("limit.field")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H("limit.none")} .value=${C.limitText??""}
                @input=${d=>this.open={...C,limitText:d.target.value}} /></label>
            <p class="soft small">${H("limit.help")}</p>
            <label class="check"><input type="checkbox" .checked=${!!C.is_savings}
              @change=${d=>this.open={...C,is_savings:d.target.checked}} />${H("master.is_savings")}</label>`:m}
      ${e==="payment_methods"?a`${M("payment.via_field","via","payment.direct",this.items.filter(d=>!C.id||!c1(i,d.id).includes(C.id)))}
            <p class="soft small">${H("payment.via_help")}</p>
            ${M("payment.owner","person_id","field.none",V.data.people)}`:m}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${H("common.save")}</button>
        ${C.id?a`<button type="button" class="btn btn--quiet" @click=${()=>this.deleting=!0}>${H("master.delete")}</button>`:m}
      </div>
    </form>`}removal(C){let{t:H,store:V,collection:e,target:t}=this,{expenses:M,income:i}=this.usage(C),n=this.items.filter(o=>o.id!==C),d=e==="payment_methods";return e!=="income_categories"&&!d&&!n.length?a`<p>${H("master.last")}</p>`:e==="people"&&M?a`<p>${H("master.person_in_use",{n:M})}</p>`:a`
      ${M?a`<label class="field">${H("master.move",{n:M})}
            <select class="input" @change=${o=>this.target=o.target.value}>
              <option value="">${H(d?"payment.none":"master.choose")}</option>
              ${n.map(o=>a`<option value=${o.id} .selected=${o.id===t}>${o.name}</option>`)}
            </select></label>`:a`<p>${H(i?"master.income_lost":"master.unused",{n:i})}</p>`}
      <div class="btn-row">
        <button type="button" class="btn btn--danger" ?disabled=${this.busy||M>0&&!t&&!d}
          @click=${()=>this.run(()=>V.deleteMaster(e,C,t||null,i>0))}>${H("master.delete")}</button>
        <button type="button" class="btn" @click=${()=>this.deleting=!1}>${H("common.cancel")}</button>
      </div>`}};n1.styles=[h,u`
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      li + li { border-top: 1px solid var(--border); }
      .row { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-2) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
    `],l([Z()],n1.prototype,"collection",2),l([v()],n1.prototype,"open",2),l([v()],n1.prototype,"deleting",2),l([v()],n1.prototype,"target",2),l([v()],n1.prototype,"busy",2);var d2=class extends b{step(L){this.store.showMonth(B(this.store.month,L))}render(){let L=this.t;return a`
      <button type="button" class="icon-btn" aria-label=${L("month.previous")} @click=${()=>this.step(-1)}>${O(S5)}</button>
      <button type="button" class="name" title=${L("month.today")} aria-live="polite" @click=${()=>this.store.showMonth(y(new Date))}>
        ${this.format.month(this.store.month)}
      </button>
      <button type="button" class="icon-btn" aria-label=${L("month.next")} @click=${()=>this.step(1)}>${O(f5)}</button>
    `}};d2.styles=[h,u`
      :host { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
    `];var p2=class extends b{get month(){return this.store.month}render(){let L=this.store.data,C=P2(L,this.month),H=new Date;return a`<div class="grid">
        <div class="stack">${this.settlement(L,C)}${this.limits(L,H)}${this.specials(L)}${this.comingUp(L,H)}</div>
        ${this.table(L,C)}
      </div>`}settlement(L,C){let H=this.t,V=L.household.variable_enabled,e=p5(L.people,Z3(C.baseLoad.balance,C.consumption.balance)),t=C.baseLoad.total+C.consumption.total<.005;return a`<section class="card">
      <h2>${H("settle.title")}</h2>
      ${!C.totalIncome&&!t?a`<p class="soft">${H("settle.no_income")}</p>`:a`
            ${e.length?e.map(M=>a`<div>
                    <p class="transfer__amount num">${this.format.money(M.amount)}</p>
                    <p>${H("settle.pays",{from:M.from.name,to:M.to.name})}</p>
                  </div>`):a`<p class="even">${O(h5)}${H("settle.even")}</p>`}
            ${this.settlePart(L,"base_load",C.baseLoad.balance)}
            ${V?this.settlePart(L,"consumption",C.consumption.balance):m}
          `}
    </section>`}settlePart(L,C,H){let V=this.t,e=p5(L.people,H),t=L.monthly_settlements.find(d=>d.part===C&&d.month.slice(0,7)===this.month),M=t&&this.format.money(t.amount),i=e.reduce((d,o)=>d+o.amount,0),n=t&&e.length===1&&t.payer_id!==null&&t.payer_id!==e[0].from.id;return a`<div class="part">
      <h3>${V(`settle.${C}`)}</h3>
      ${e.length?e.map(d=>a`<p class="line"><span class="who">${d.from.name} ${O(x5)} ${d.to.name}</span>
              <span class="num">${this.format.money(d.amount)}</span></p>`):a`<p>${V("settle.even")}</p>`}
      <p class="soft small">
        ${t?t.settled_at?V("settle.done",{date:this.format.day(new Date(t.settled_at)),amount:M}):V("settle.done_undated",{amount:M}):V(C==="consumption"&&this.month===y(new Date)?"settle.running":"settle.open")}
        ${t&&(n||Math.abs(t.amount-i)>.005)?a`<strong>${V("settle.changed")}</strong>`:m}
      </p>
      <button type="button" class="btn btn--small" @click=${()=>this.toggle(C,e,!!t)}>
        ${V(t?"settle.unmark":"settle.mark")}
      </button>
    </div>`}toggle(L,C,H){let{store:V,month:e}=this,t=C.length===1?C[0]:void 0,M=Math.round(C.reduce((i,n)=>i+n.amount,0)*100)/100;V.attempt(()=>H?V.unsettle(e,L):V.settle(e,L,M,t?.from.id??null,t?.to.id??null))}limits(L,C){let{t:H,format:V}=this,e=T2(L,this.month);if(!e.length)return m;let t=k3(this.month,C);return a`<section class="card">
      <div><h2>${H("limit.title")}</h2>${t?a`<p class="soft small">${H(t===1?"limit.last_day":"limit.days",{n:t})}</p>`:m}</div>
      ${e.map(M=>R2(M,H,V))}
    </section>`}specials(L){let{t:C,format:H}=this,V=[...L.monthly_expenses,...L.periodic_expenses].flatMap(e=>e.specials.filter(t=>t.date.startsWith(this.month)).map(t=>({r:e,s:t})));return V.length?a`<section class="card">
      <h2>${C("special.title")}</h2>
      ${V.map(({r:e,s:t})=>a`<p class="line"><span>${e.description} <span class="soft small">${t.note??C(t.amount<0?"special.refund":"special.cost")}, ${H.day(T(t.date))}</span></span><span class="num">${H.money(t.amount)}</span></p>`)}
    </section>`:m}comingUp(L,C){let H=this.t,V=S3(L,C),e=h3(L,C);return!V.length&&!e.length?m:a`<section class="card">
      ${V.length?a`<div class="coming">${O(g5)}
            <div>
              <h3>${H("coming.deadlines")}</h3>
              ${V.map(t=>a`<p class="line"><span>${t.expense.description}</span>
                  <span class="num ${o3(t.deadline,C)<=7?"minus":"soft"}">${H("coming.until",{date:this.format.day(t.deadline)})}</span></p>`)}
            </div>
          </div>`:m}
      ${e.length?a`<div class="coming">${O(c5)}
            <div>
              <h3>${H("coming.payments")}</h3>
              ${e.map(t=>a`<p class="line"><span>${t.expense.description} <span class="soft small">${this.format.day(t.date)}</span></span>
                  <span class="num">${this.format.money(t.amount)}</span></p>`)}
            </div>
          </div>`:m}
    </section>`}table(L,C){let H=this.t,V=L.people,e=[["table.own_fixed",C.ownFixed],["table.own_periodic",C.ownPeriodic],["table.own_variable",C.ownVariable],["table.shared_fixed",C.sharedFixed],["table.shared_periodic",C.sharedPeriodic],["table.shared_variable",C.sharedVariable],["table.balance_base",C.baseLoad.balance],["table.balance_variable",C.consumption.balance],["table.savings",C.savings]],t=(i,n)=>a`<td class="num ${n&&i<-.005?"minus":""}">${this.format.money(i)}</td>`,M=(i,n,d=!1)=>a`<tr class=${d?"sum":""}>
      <th scope="row">${H(i)}</th>
      ${V.map(o=>t(n[o.id],d))}${t(E1(n),d)}
    </tr>`;return a`<section class="card">
      <h2>${H("table.title")}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${H("table.position")}</th>
            ${V.map(i=>a`<th scope="col">${i.name}</th>`)}<th scope="col">${H("common.total")}</th></tr></thead>
          <tbody>
            ${M("table.income",C.income,!0)}
            <tr><th scope="row">${H("table.share")}</th>
              ${V.map(i=>a`<td class="num">${this.format.percent(C.share[i.id])}</td>`)}<td></td></tr>
            ${e.filter(([,i])=>V.some(n=>Math.abs(i[n.id])>.005)).map(([i,n])=>M(i,n))}
            ${M("table.expenses",C.expenses,!0)}
            ${M("table.budget",C.budget,!0)}
          </tbody>
        </table>
      </div>
    </section>`}};p2.styles=[h,_2,u`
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
    `];var W0=[7,14,30,60],T1=class extends b{constructor(){super(...arguments);this.busy=!1}connectedCallback(){super.connectedCallback(),this.load()}load(){return this.store.attempt(async()=>this.value=await this.store.reminders())}async save(C){let H={...this.value,...C};this.value=H,await this.store.attempt(()=>this.store.setReminders(H.recipients,H.days))||await this.load()}async test(){this.busy=!0,await this.store.attempt(()=>this.store.testReminders(),{text:this.t("remind.sent")}),this.busy=!1}render(){let{t:C,value:H}=this;if(!H)return m;let{recipients:V,days:e,options:t}=H,M=(i,n)=>this.save({recipients:n?[...V,i]:V.filter(d=>d!==i)});return a`<section class="card">
      <h2>${C("remind.title")}</h2>
      <p class="soft">${C("remind.text")}</p>
      ${t.length?a`<div class="group" role="group" aria-labelledby="who"><span class="label" id="who">${C("remind.recipients")}</span>
            ${t.map(i=>a`<label class="check"><input type="checkbox" .checked=${H1(V.includes(i.action))}
                @change=${n=>M(i.action,n.target.checked)} />${i.name}</label>`)}</div>`:a`<p>${C("remind.none")}</p>`}
      ${V.length?a`<label class="field">${C("remind.days")}
              <select class="input" @change=${i=>this.save({days:+i.target.value})}>
                ${W0.map(i=>a`<option value=${i} .selected=${i===e}>${C("notice.days",{n:i})}</option>`)}
              </select></label>
            <button type="button" class="btn" ?disabled=${this.busy} @click=${this.test}>${C("remind.test")}</button>`:m}
    </section>`}};T1.styles=[h,u`
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; cursor: pointer; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
      .btn { align-self: flex-start; }
    `],l([v()],T1.prototype,"value",2),l([v()],T1.prototype,"busy",2);var X3=(r,L)=>{let C=L?";":",",H=V=>V===null?"":typeof V=="number"?L?String(V).replace(".",","):String(V):/[";,\r\n]/.test(V)?`"${V.replaceAll('"','""')}"`:V;return"\uFEFF"+r.map(V=>V.map(H).join(C)).join(`\r
`)},J3=(r,L,C,H)=>{let V=(p,s)=>p.find(k=>k.id===s)?.name??"",e=p=>V(r.people,p),t=p=>V(r.expense_categories,p),M=(...p)=>p.map(s=>C(`csv.${s}`)),i=p=>Math.round(p*100)/100;if(L==="income")return[M("month","person","category","amount"),...[...r.income].sort((p,s)=>p.month.localeCompare(s.month)).map(p=>[p.month.slice(0,7),e(p.person_id),V(r.income_categories,p.category_id),p.amount])];if(L==="specials")return[M("date","description","category","person","kind","amount","note"),...[...r.monthly_expenses,...r.periodic_expenses].flatMap(p=>p.specials.map(s=>({r:p,s}))).sort((p,s)=>p.s.date.localeCompare(s.s.date)).map(({r:p,s})=>[s.date,p.description,t(p.category_id),e(p.person_id),C(`kind.${p.kind}`),s.amount,s.note])];if(L==="bookings")return[M("date","category","place","person","kind","amount","note","payment"),...[...r.variable_expenses].sort((p,s)=>p.date.localeCompare(s.date)).map(p=>[p.date,t(p.category_id),p.place,e(p.person_id),C(`kind.${p.kind}`),p.amount,p.note,V(r.payment_methods,p.payment_method_id??"")||null])];let n=p=>E(p,y(H)),d=p=>[p.description,t(p.category_id),e(p.person_id),C(`kind.${p.kind}`),n(p)],o=p=>[p.amount.toFixed(2),...p.changes.map(s=>`${s.from.slice(0,7)}: ${s.amount.toFixed(2)}`)].join(", "),A=p=>[p.valid_from,p.valid_until,p.notice_period_days,p.renewal_date,p.changes.length?o(p):null,V(r.payment_methods,p.payment_method_id??"")||null];return[M("type","description","category","person","kind","amount","interval","due","per_month","valid_from","valid_until","notice","renewal","changes","payment"),...r.monthly_expenses.map(p=>[C("csv.monthly"),...d(p),1,null,n(p),...A(p)]),...r.periodic_expenses.map(p=>[C("csv.periodic"),...d(p),p.interval_months,U(l1(p,H)),i(n(p)/p.interval_months),...A(p)])]};async function W5(r,L,C){let H=new File([L],r,{type:C});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[H]}))try{await navigator.share({files:[H]});return}catch(t){if(t instanceof DOMException&&t.name==="AbortError")return}let V=URL.createObjectURL(H),e=Object.assign(document.createElement("a"),{href:V,download:r});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(V),6e4)}var z0=["people","expense_categories","income_categories","payment_methods"],U0=["expenses","specials","bookings","income"],m2=class extends b{set(L){this.store.attempt(()=>this.store.setHousehold(L)).then(()=>this.requestUpdate())}household(){let{t:L}=this,{name:C,mode:H,variable_enabled:V}=this.store.data.household,e=t=>a`<label class="option">
      <input type="radio" name="mode" .checked=${H1(H===t)} @change=${()=>this.set({mode:t})} />
      <span>${L(`settings.${t}`)}</span><span class="soft small">${L(`settings.${t}_help`)}</span>
    </label>`;return a`<section class="card">
      <h2>${L("settings.household")}</h2>
      <label class="field">${L("master.name")}
        <input class="input" maxlength="80" autocomplete="off" .value=${H1(C)}
          @change=${t=>{let M=t.target;M.value.trim()?this.set({name:M.value.trim()}):M.value=C}} />
      </label>
      <div class="group" role="radiogroup" aria-labelledby="mode"><span class="label" id="mode">${L("settings.mode")}</span>${e("accrual")}${e("cash")}</div>
      <label class="option">
        <input type="checkbox" .checked=${H1(V)} @change=${t=>this.set({variable_enabled:t.target.checked})} />
        <span><strong>${L("settings.variable")}</strong></span><span class="soft small">${L("settings.variable_help")}</span>
      </label>
    </section>`}exports(){let{t:L,store:C}=this,H=C.data,V=U(new Date),e=()=>W5(`familienbudget-${V}.json`,JSON.stringify({format:2,created_at:new Date().toISOString(),...H},null,2),"application/json"),t=i=>W5(`familienbudget-${L(`csv.file_${i}`)}-${V}.csv`,X3(J3(H,i,n=>L(n),new Date),L("csv.german")==="1"),"text/csv"),M=(i,n)=>a`<button type="button" class="btn" @click=${n}>${O(b5)}${i}</button>`;return a`
      <section class="card">
        <h2>${L("export.title")}</h2>
        <p class="soft">${L("export.text")}</p>
        <div class="btn-row">${M(L("export.button"),e)}</div>
      </section>
      <section class="card">
        <h2>${L("csv.title")}</h2>
        <p class="soft">${L("csv.text")}</p>
        <div class="btn-row">${U0.filter(i=>(i!=="bookings"||H.variable_expenses.length)&&(i!=="specials"||[...H.monthly_expenses,...H.periodic_expenses].some(n=>n.specials.length))).map(i=>M(L(`csv.${i}`),()=>t(i)))}</div>
      </section>`}render(){let{store:L,t:C,format:H}=this;return a`<div class="stack">
      <h1>${C("tab.settings")}</h1>
      ${this.household()}
      ${z0.map(V=>a`<fb-master-list .collection=${V} .store=${L} .t=${C} .format=${H}></fb-master-list>`)}
      <fb-reminder-settings .store=${L} .t=${C} .format=${H}></fb-reminder-settings>
      ${this.exports()}
      <fb-import-card replace .store=${L} .t=${C} .format=${H}></fb-import-card>
    </div>`}};m2.styles=[h,u`
      .option { display: grid; grid-template-columns: auto 1fr; gap: 0 var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { grid-column: 2; }
    `];var G0=10,u1=class extends b{constructor(){super(...arguments);this.names=["",""];this.error="";this.busy=!1;this.submit=async C=>{C.preventDefault(),this.busy=!0,this.error="";try{await this.store.start(this.names.map(H=>H.trim()).filter(Boolean))}catch(H){this.error=Q1(H)}this.busy=!1}}render(){let C=this.t;return a`<div class="stack">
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
          <button type="button" class="btn" ?disabled=${this.names.length>=G0} @click=${()=>this.names=[...this.names,""]}>
            ${O(e1)}${C("setup.add_person")}
          </button>
          ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:m}
          <button class="btn btn--primary" ?disabled=${this.busy||!this.names.some(H=>H.trim())}>${C("setup.start")}</button>
        </form>
      </section>
    </div>`}};u1.styles=[h,u`form { display: contents; } .btn { align-self: flex-start; }`],l([v()],u1.prototype,"names",2),l([v()],u1.prototype,"error",2),l([v()],u1.prototype,"busy",2);var Z1=class extends F{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return a`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${O(o2)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};Z1.styles=[h,u`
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
    `],l([Z()],Z1.prototype,"heading",2),l([Z({attribute:"close-label"})],Z1.prototype,"closeLabel",2),l([x1("dialog")],Z1.prototype,"dialog",2);var X=class extends b{constructor(){super(...arguments);this.type="monthly_expenses";this.contractId="";this.amount="";this.refund=!1;this.date=U(new Date);this.note="";this.busy=!1;this.add=async C=>{C.preventDefault();let H=w(this.amount);if(!H||!this.date)return this.amountInput.focus();let V=this.contract.specials,e={id:U2(),date:this.date,amount:this.refund?-H:H,note:this.note.trim()||null};this.busy=!0;let t=await this.store.attempt(()=>this.save([...V,e]),{text:this.t("booking.booked",{text:this.format.money(e.amount)}),undo:()=>this.save(this.contract.specials.filter(M=>M.id!==e.id))});this.busy=!1,t&&(this.amount="",this.note="")}}get contract(){return this.store.data[this.type].find(C=>C.id===this.contractId)}save(C){return this.store.patchContract(this.type,this.contractId,{specials:C})}drop(C){this.store.attempt(()=>this.save(this.contract.specials.filter(H=>H.id!==C.id)),{text:this.t("booking.deleted",{text:this.format.money(C.amount)}),undo:()=>this.save([...this.contract.specials,C])})}render(){let{t:C,format:H,contract:V}=this;if(!V)return m;let e=t=>t.target.value;return a`<div class="stack">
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
      ${V.specials.length?a`<ul>${[...V.specials].reverse().map(t=>a`<li><span>${t.note??C(t.amount<0?"special.refund":"special.cost")} <span class="soft small">${H.day(T(t.date))}</span></span>
              <span class="num">${H.money(t.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${C("booking.delete")}: ${H.money(t.amount)}, ${H.day(T(t.date))}`} @click=${()=>this.drop(t)}>${O(s1)}</button></li>`)}</ul>`:m}
    </div>`}};X.styles=[h,u`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 52px; }
      li + li { border-top: 1px solid var(--border); }
      li span:first-child { overflow-wrap: anywhere; }
      .stack { gap: var(--sp-5); }
    `],l([Z()],X.prototype,"type",2),l([Z()],X.prototype,"contractId",2),l([v()],X.prototype,"amount",2),l([v()],X.prototype,"refund",2),l([v()],X.prototype,"date",2),l([v()],X.prototype,"note",2),l([v()],X.prototype,"busy",2),l([x1("#amount")],X.prototype,"amountInput",2);var Q0={type:"",person:"",kind:""},K0={monthly:"monthly_expenses",periodic:"periodic_expenses",variable:"variable_expenses"},K1=class extends b{constructor(){super(...arguments);this.filter=Q0}get filtered(){return!!(this.filter.type||this.filter.person||this.filter.kind)}filters(){let{t:C,filter:H}=this,{people:V,household:e}=this.store.data,t=(M,i,n)=>a`<label class="field small">${C(M)}
      <select class="input" @change=${d=>this.filter={...H,[i]:d.target.value}}>
        ${[["",C("common.all")],...n].map(([d,o])=>a`<option value=${d} .selected=${d===H[i]}>${o}</option>`)}
      </select>
    </label>`;return a`<div class="filters">
      ${t("expenses.segments","type",[["monthly",C("expenses.monthly")],["periodic",C("expenses.periodic")],...e.variable_enabled?[["variable",C("expenses.variable")]]:[]])}
      ${t("field.contract_payer","person",V.map(M=>[M.id,M.name]))}
      ${t("field.kind","kind",[["shared",C("kind.shared")],["own",C("kind.own")]])}
    </div>`}legend(){return a`<div class="legend small">${this.store.data.people.map(C=>a`<span class="person" style="--person:${K(C.color)}">${C.name}</span>`)}</div>`}bars(C,H,V){let{format:e}=this,t=this.store.data.people,M=C.reduce((n,d)=>n+d.total,0),i=Math.max(...C.map(n=>n.total));return a`<div class="bars">
      ${C.map(n=>a`<details>
          <summary>
            <span class="head"><span>${n.name}</span><strong class="num">${e.money(n.total)}</strong></span>
            <span class="bar" style="width:${n.total/i*100}%" aria-hidden="true">
              ${t.filter(d=>n.people[d.id]>0).map(d=>a`<i style="flex:${n.people[d.id]};--person:${K(d.color)}"></i>`)}
            </span>
            <span class="head soft small">${H(n,M)}</span>
          </summary>
          <div class="detail">
            ${t.map(d=>a`<p class="line small"><span class="person" style="--person:${K(d.color)}">${d.name}</span><span class="num">${e.money(n.people[d.id]??0)}</span></p>`)}
            ${V?.(n)??m}
          </div>
        </details>`)}
      <p class="line total" style="padding-top:var(--sp-3)"><span>${this.t("common.total")}</span><span class="num">${e.money(M)}</span></p>
    </div>`}comparison(C){let{t:H,format:V}=this,e=this.store.data.expense_categories.find(i=>i.id===C.id)?.limit;if(e&&!this.filtered){let i=C.total-e;return a`<span class=${i>.005?"up":""}>${i>.005?H("limit.over",{amount:V.money(i)}):H("limit.limit",{amount:V.money(e)})}</span>`}if(C.average<.005)return m;let t=C.total-C.average,M=Math.abs(t)>C.average*.15&&Math.abs(t)>5;return a`<span>${H("stats.average",{amount:V.money(C.average)})}
      ${M?a`<span class=${t>0?"up":"down"}>${t>0?"▲":"▼"} ${V.money(Math.abs(t))}</span>`:m}</span>`}show(C){let H={category:C.id,segment:K0[this.filter.type||C.mainType]};this.dispatchEvent(new CustomEvent("show-category",{detail:H}))}render(){let{t:C,format:H,store:V,filter:e}=this,t=V.data,M=H.month(V.month),{year:i}=N(`${V.month}-01`),n=b3(t,V.month,e),d=O3(t,V.month,e,C("stats.no_place"),C("stats.other_places")),o=p=>(s,k)=>a`<span>${C(p,{percent:H.percent(s.total/k)})}</span>`,A=a`<p class="soft">${C(this.filtered?"expenses.no_match":"expenses.empty")}</p>`;return a`<div class="stack">
      ${this.filters()}
      <div class="grid">
        <section class="card">
          <h2>${C("stats.categories",{month:M})}</h2>
          ${n.length?a`${this.legend()}
                ${this.bars(n,(p,s)=>a`${o("stats.share")(p,s)}${this.comparison(p)}`,p=>a`<button type="button" class="btn btn--small" @click=${()=>this.show(p)}>${C("stats.show_entries")}</button>`)}
                ${t.household.mode==="cash"?a`<p class="soft small">${C("stats.accrual_note")}</p>`:m}`:A}
        </section>
        <div class="stack">
          <section class="card">
            <h2>${C(this.filtered?"stats.year_filtered":"stats.year",{year:i})}</h2>
            <fb-year-chart .months=${y3(t,i,e)} .month=${V.month} .t=${C} .format=${H}></fb-year-chart>
            ${this.filtered?a`<p class="soft small">${C("stats.filter_note")}</p>`:m}
          </section>
          ${t.household.variable_enabled&&(!e.type||e.type==="variable")?a`<section class="card">
                <h2>${C("stats.places",{month:M})}</h2>
                ${d.length?a`${this.legend()}${this.bars(d,o("stats.share_variable"))}`:A}
              </section>`:m}
        </div>
      </div>
    </div>`}};K1.styles=[h,u`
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
    `],l([v()],K1.prototype,"filter",2);P("fb-sheet",Z1);P("fb-month-nav",d2);P("fb-booking-form",t1);P("fb-contract-form",V1);P("fb-specials-editor",X);P("fb-debt-chart",M1);P("fb-payment-summary",j);P("fb-loan-plan",i1);P("fb-loan-form",_);P("fb-loans-view",L1);P("fb-expenses-view",o1);P("fb-income-view",A2);P("fb-import-card",a1);P("fb-setup-view",u1);P("fb-overview-view",p2);P("fb-master-list",n1);P("fb-reminder-settings",T1);P("fb-settings-view",m2);P("fb-year-chart",r1);P("fb-stats-view",K1);P("family-budget-panel",Y);console.info("Familienbudget 0.9.0");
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
