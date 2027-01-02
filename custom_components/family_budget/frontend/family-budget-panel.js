/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var e0=Object.defineProperty;var t0=Object.getOwnPropertyDescriptor;var l=(r,L,C,H)=>{for(var V=H>1?void 0:H?t0(L,C):L,e=r.length-1,t;e>=0;e--)(t=r[e])&&(V=(H?t(L,C,V):t(V))||V);return H&&V&&e0(L,C,V),V};var B=(r,L)=>{customElements.get(r)||customElements.define(r,L)};var s2=globalThis,v2=s2.ShadowRoot&&(s2.ShadyCSS===void 0||s2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Y2=Symbol(),z5=new WeakMap,K1=class{constructor(L,C,H){if(this._$cssResult$=!0,H!==Y2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=L,this.t=C}get styleSheet(){let L=this.o,C=this.t;if(v2&&L===void 0){let H=C!==void 0&&C.length===1;H&&(L=z5.get(C)),L===void 0&&((this.o=L=new CSSStyleSheet).replaceSync(this.cssText),H&&z5.set(C,L))}return L}toString(){return this.cssText}},U5=r=>new K1(typeof r=="string"?r:r+"",void 0,Y2),c=(r,...L)=>{let C=r.length===1?r[0]:L.reduce((H,V,e)=>H+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(V)+r[e+1],r[0]);return new K1(C,r,Y2)},G5=(r,L)=>{if(v2)r.adoptedStyleSheets=L.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of L){let H=document.createElement("style"),V=s2.litNonce;V!==void 0&&H.setAttribute("nonce",V),H.textContent=C.cssText,r.appendChild(H)}},J2=v2?r=>r:r=>r instanceof CSSStyleSheet?(L=>{let C="";for(let H of L.cssRules)C+=H.cssText;return U5(C)})(r):r;var{is:r0,defineProperty:M0,getOwnPropertyDescriptor:i0,getOwnPropertyNames:o0,getOwnPropertySymbols:a0,getPrototypeOf:n0}=Object,x2=globalThis,Q5=x2.trustedTypes,A0=Q5?Q5.emptyScript:"",d0=x2.reactiveElementPolyfillSupport,j1=(r,L)=>r,q1={toAttribute(r,L){switch(L){case Boolean:r=r?A0:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,L){let C=r;switch(L){case Boolean:C=r!==null;break;case Number:C=r===null?null:Number(r);break;case Object:case Array:try{C=JSON.parse(r)}catch{C=null}}return C}},c2=(r,L)=>!r0(r,L),K5={attribute:!0,type:String,converter:q1,reflect:!1,useDefault:!1,hasChanged:c2};Symbol.metadata??=Symbol("metadata"),x2.litPropertyMetadata??=new WeakMap;var m1=class extends HTMLElement{static addInitializer(L){this._$Ei(),(this.l??=[]).push(L)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(L,C=K5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(L)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(L,C),!C.noAccessor){let H=Symbol(),V=this.getPropertyDescriptor(L,H,C);V!==void 0&&M0(this.prototype,L,V)}}static getPropertyDescriptor(L,C,H){let{get:V,set:e}=i0(this.prototype,L)??{get(){return this[C]},set(t){this[C]=t}};return{get:V,set(t){let M=V?.call(this);e?.call(this,t),this.requestUpdate(L,M,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(L){return this.elementProperties.get(L)??K5}static _$Ei(){if(this.hasOwnProperty(j1("elementProperties")))return;let L=n0(this);L.finalize(),L.l!==void 0&&(this.l=[...L.l]),this.elementProperties=new Map(L.elementProperties)}static finalize(){if(this.hasOwnProperty(j1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j1("properties"))){let C=this.properties,H=[...o0(C),...a0(C)];for(let V of H)this.createProperty(V,C[V])}let L=this[Symbol.metadata];if(L!==null){let C=litPropertyMetadata.get(L);if(C!==void 0)for(let[H,V]of C)this.elementProperties.set(H,V)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let V=this._$Eu(C,H);V!==void 0&&this._$Eh.set(V,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(L){let C=[];if(Array.isArray(L)){let H=new Set(L.flat(1/0).reverse());for(let V of H)C.unshift(J2(V))}else L!==void 0&&C.push(J2(L));return C}static _$Eu(L,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof L=="string"?L.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(L=>this.enableUpdating=L),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(L=>L(this))}addController(L){(this._$EO??=new Set).add(L),this.renderRoot!==void 0&&this.isConnected&&L.hostConnected?.()}removeController(L){this._$EO?.delete(L)}_$E_(){let L=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(L.set(H,this[H]),delete this[H]);L.size>0&&(this._$Ep=L)}createRenderRoot(){let L=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return G5(L,this.constructor.elementStyles),L}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(L=>L.hostConnected?.())}enableUpdating(L){}disconnectedCallback(){this._$EO?.forEach(L=>L.hostDisconnected?.())}attributeChangedCallback(L,C,H){this._$AK(L,H)}_$ET(L,C){let H=this.constructor.elementProperties.get(L),V=this.constructor._$Eu(L,H);if(V!==void 0&&H.reflect===!0){let e=(H.converter?.toAttribute!==void 0?H.converter:q1).toAttribute(C,H.type);this._$Em=L,e==null?this.removeAttribute(V):this.setAttribute(V,e),this._$Em=null}}_$AK(L,C){let H=this.constructor,V=H._$Eh.get(L);if(V!==void 0&&this._$Em!==V){let e=H.getPropertyOptions(V),t=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:q1;this._$Em=V;let M=t.fromAttribute(C,e.type);this[V]=M??this._$Ej?.get(V)??M,this._$Em=null}}requestUpdate(L,C,H,V=!1,e){if(L!==void 0){let t=this.constructor;if(V===!1&&(e=this[L]),H??=t.getPropertyOptions(L),!((H.hasChanged??c2)(e,C)||H.useDefault&&H.reflect&&e===this._$Ej?.get(L)&&!this.hasAttribute(t._$Eu(L,H))))return;this.C(L,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(L,C,{useDefault:H,reflect:V,wrapped:e},t){H&&!(this._$Ej??=new Map).has(L)&&(this._$Ej.set(L,t??C??this[L]),e!==!0||t!==void 0)||(this._$AL.has(L)||(this.hasUpdated||H||(C=void 0),this._$AL.set(L,C)),V===!0&&this._$Em!==L&&(this._$Eq??=new Set).add(L))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let L=this.scheduleUpdate();return L!=null&&await L,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[V,e]of this._$Ep)this[V]=e;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[V,e]of H){let{wrapped:t}=e,M=this[V];t!==!0||this._$AL.has(V)||M===void 0||this.C(V,void 0,e,M)}}let L=!1,C=this._$AL;try{L=this.shouldUpdate(C),L?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw L=!1,this._$EM(),H}L&&this._$AE(C)}willUpdate(L){}_$AE(L){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(L)),this.updated(L)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(L){return!0}update(L){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(L){}firstUpdated(L){}};m1.elementStyles=[],m1.shadowRootOptions={mode:"open"},m1[j1("elementProperties")]=new Map,m1[j1("finalized")]=new Map,d0?.({ReactiveElement:m1}),(x2.reactiveElementVersions??=[]).push("2.1.2");var C5=globalThis,j5=r=>r,u2=C5.trustedTypes,q5=u2?u2.createPolicy("lit-html",{createHTML:r=>r}):void 0,H5="$lit$",l1=`lit$${Math.random().toFixed(9).slice(2)}$`,V5="?"+l1,p0=`<${V5}>`,b1=document,J1=()=>b1.createComment(""),X1=r=>r===null||typeof r!="object"&&typeof r!="function",L5=Array.isArray,V3=r=>L5(r)||typeof r?.[Symbol.iterator]=="function",X2=`[ 	
\f\r]`,Y1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Y5=/-->/g,J5=/>/g,f1=RegExp(`>|${X2}(?:([^\\s"'>=/]+)(${X2}*=${X2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),X5=/'/g,C3=/"/g,L3=/^(?:script|style|textarea|title)$/i,e5=r=>(L,...C)=>({_$litType$:r,strings:L,values:C}),o=e5(1),I=e5(2),e7=e5(3),C1=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),H3=new WeakMap,g1=b1.createTreeWalker(b1,129);function e3(r,L){if(!L5(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return q5!==void 0?q5.createHTML(L):L}var t3=(r,L)=>{let C=r.length-1,H=[],V,e=L===2?"<svg>":L===3?"<math>":"",t=Y1;for(let M=0;M<C;M++){let a=r[M],n,p,i=-1,A=0;for(;A<a.length&&(t.lastIndex=A,p=t.exec(a),p!==null);)A=t.lastIndex,t===Y1?p[1]==="!--"?t=Y5:p[1]!==void 0?t=J5:p[2]!==void 0?(L3.test(p[2])&&(V=RegExp("</"+p[2],"g")),t=f1):p[3]!==void 0&&(t=f1):t===f1?p[0]===">"?(t=V??Y1,i=-1):p[1]===void 0?i=-2:(i=t.lastIndex-p[2].length,n=p[1],t=p[3]===void 0?f1:p[3]==='"'?C3:X5):t===C3||t===X5?t=f1:t===Y5||t===J5?t=Y1:(t=f1,V=void 0);let d=t===f1&&r[M+1].startsWith("/>")?" ":"";e+=t===Y1?a+p0:i>=0?(H.push(n),a.slice(0,i)+H5+a.slice(i)+l1+d):a+l1+(i===-2?M:d)}return[e3(r,e+(r[C]||"<?>")+(L===2?"</svg>":L===3?"</math>":"")),H]},C2=class r{constructor({strings:L,_$litType$:C},H){let V;this.parts=[];let e=0,t=0,M=L.length-1,a=this.parts,[n,p]=t3(L,C);if(this.el=r.createElement(n,H),g1.currentNode=this.el.content,C===2||C===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(V=g1.nextNode())!==null&&a.length<M;){if(V.nodeType===1){if(V.hasAttributes())for(let i of V.getAttributeNames())if(i.endsWith(H5)){let A=p[t++],d=V.getAttribute(i).split(l1),s=/([.?@])?(.*)/.exec(A);a.push({type:1,index:e,name:s[2],strings:d,ctor:s[1]==="."?h2:s[1]==="?"?S2:s[1]==="@"?f2:y1}),V.removeAttribute(i)}else i.startsWith(l1)&&(a.push({type:6,index:e}),V.removeAttribute(i));if(L3.test(V.tagName)){let i=V.textContent.split(l1),A=i.length-1;if(A>0){V.textContent=u2?u2.emptyScript:"";for(let d=0;d<A;d++)V.append(i[d],J1()),g1.nextNode(),a.push({type:2,index:++e});V.append(i[A],J1())}}}else if(V.nodeType===8)if(V.data===V5)a.push({type:2,index:e});else{let i=-1;for(;(i=V.data.indexOf(l1,i+1))!==-1;)a.push({type:7,index:e}),i+=l1.length-1}e++}}static createElement(L,C){let H=b1.createElement("template");return H.innerHTML=L,H}};function O1(r,L,C=r,H){if(L===C1)return L;let V=H!==void 0?C._$Co?.[H]:C._$Cl,e=X1(L)?void 0:L._$litDirective$;return V?.constructor!==e&&(V?._$AO?.(!1),e===void 0?V=void 0:(V=new e(r),V._$AT(r,C,H)),H!==void 0?(C._$Co??=[])[H]=V:C._$Cl=V),V!==void 0&&(L=O1(r,V._$AS(r,L.values),V,H)),L}var Z2=class{constructor(L,C){this._$AV=[],this._$AN=void 0,this._$AD=L,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(L){let{el:{content:C},parts:H}=this._$AD,V=(L?.creationScope??b1).importNode(C,!0);g1.currentNode=V;let e=g1.nextNode(),t=0,M=0,a=H[0];for(;a!==void 0;){if(t===a.index){let n;a.type===2?n=new R1(e,e.nextSibling,this,L):a.type===1?n=new a.ctor(e,a.name,a.strings,this,L):a.type===6&&(n=new g2(e,this,L)),this._$AV.push(n),a=H[++M]}t!==a?.index&&(e=g1.nextNode(),t++)}return g1.currentNode=b1,V}p(L){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(L,H,C),C+=H.strings.length-2):H._$AI(L[C])),C++}},R1=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(L,C,H,V){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=L,this._$AB=C,this._$AM=H,this.options=V,this._$Cv=V?.isConnected??!0}get parentNode(){let L=this._$AA.parentNode,C=this._$AM;return C!==void 0&&L?.nodeType===11&&(L=C.parentNode),L}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(L,C=this){L=O1(this,L,C),X1(L)?L===m||L==null||L===""?(this._$AH!==m&&this._$AR(),this._$AH=m):L!==this._$AH&&L!==C1&&this._(L):L._$litType$!==void 0?this.$(L):L.nodeType!==void 0?this.T(L):V3(L)?this.k(L):this._(L)}O(L){return this._$AA.parentNode.insertBefore(L,this._$AB)}T(L){this._$AH!==L&&(this._$AR(),this._$AH=this.O(L))}_(L){this._$AH!==m&&X1(this._$AH)?this._$AA.nextSibling.data=L:this.T(b1.createTextNode(L)),this._$AH=L}$(L){let{values:C,_$litType$:H}=L,V=typeof H=="number"?this._$AC(L):(H.el===void 0&&(H.el=C2.createElement(e3(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===V)this._$AH.p(C);else{let e=new Z2(V,this),t=e.u(this.options);e.p(C),this.T(t),this._$AH=e}}_$AC(L){let C=H3.get(L.strings);return C===void 0&&H3.set(L.strings,C=new C2(L)),C}k(L){L5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,V=0;for(let e of L)V===C.length?C.push(H=new r(this.O(J1()),this.O(J1()),this,this.options)):H=C[V],H._$AI(e),V++;V<C.length&&(this._$AR(H&&H._$AB.nextSibling,V),C.length=V)}_$AR(L=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);L!==this._$AB;){let H=j5(L).nextSibling;j5(L).remove(),L=H}}setConnected(L){this._$AM===void 0&&(this._$Cv=L,this._$AP?.(L))}},y1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(L,C,H,V,e){this.type=1,this._$AH=m,this._$AN=void 0,this.element=L,this.name=C,this._$AM=V,this.options=e,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=m}_$AI(L,C=this,H,V){let e=this.strings,t=!1;if(e===void 0)L=O1(this,L,C,0),t=!X1(L)||L!==this._$AH&&L!==C1,t&&(this._$AH=L);else{let M=L,a,n;for(L=e[0],a=0;a<e.length-1;a++)n=O1(this,M[H+a],C,a),n===C1&&(n=this._$AH[a]),t||=!X1(n)||n!==this._$AH[a],n===m?L=m:L!==m&&(L+=(n??"")+e[a+1]),this._$AH[a]=n}t&&!V&&this.j(L)}j(L){L===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,L??"")}},h2=class extends y1{constructor(){super(...arguments),this.type=3}j(L){this.element[this.name]=L===m?void 0:L}},S2=class extends y1{constructor(){super(...arguments),this.type=4}j(L){this.element.toggleAttribute(this.name,!!L&&L!==m)}},f2=class extends y1{constructor(L,C,H,V,e){super(L,C,H,V,e),this.type=5}_$AI(L,C=this){if((L=O1(this,L,C,0)??m)===C1)return;let H=this._$AH,V=L===m&&H!==m||L.capture!==H.capture||L.once!==H.once||L.passive!==H.passive,e=L!==m&&(H===m||V);V&&this.element.removeEventListener(this.name,this,H),e&&this.element.addEventListener(this.name,this,L),this._$AH=L}handleEvent(L){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,L):this._$AH.handleEvent(L)}},g2=class{constructor(L,C,H){this.element=L,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(L){O1(this,L)}},r3={M:H5,P:l1,A:V5,C:1,L:t3,R:Z2,D:V3,V:O1,I:R1,H:y1,N:S2,U:f2,B:h2,F:g2},m0=C5.litHtmlPolyfillSupport;m0?.(C2,R1),(C5.litHtmlVersions??=[]).push("3.3.3");var M3=(r,L,C)=>{let H=C?.renderBefore??L,V=H._$litPart$;if(V===void 0){let e=C?.renderBefore??null;H._$litPart$=V=new R1(L.insertBefore(J1(),e),e,void 0,C??{})}return V._$AI(r),V};var t5=globalThis,E=class extends m1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let L=super.createRenderRoot();return this.renderOptions.renderBefore??=L.firstChild,L}update(L){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(L),this._$Do=M3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C1}};E._$litElement$=!0,E.finalized=!0,t5.litElementHydrateSupport?.({LitElement:E});var l0=t5.litElementPolyfillSupport;l0?.({LitElement:E});(t5.litElementVersions??=[]).push("4.2.2");var s0={attribute:!0,type:String,converter:q1,reflect:!1,hasChanged:c2},v0=(r=s0,L,C)=>{let{kind:H,metadata:V}=C,e=globalThis.litPropertyMetadata.get(V);if(e===void 0&&globalThis.litPropertyMetadata.set(V,e=new Map),H==="setter"&&((r=Object.create(r)).wrapped=!0),e.set(C.name,r),H==="accessor"){let{name:t}=C;return{set(M){let a=L.get.call(this);L.set.call(this,M),this.requestUpdate(t,a,r,!0,M)},init(M){return M!==void 0&&this.C(t,void 0,r,M),M}}}if(H==="setter"){let{name:t}=C;return function(M){let a=this[t];L.call(this,M),this.requestUpdate(t,a,r,!0,M)}}throw Error("Unsupported decorator location: "+H)};function Z(r){return(L,C)=>typeof C=="object"?v0(r,L,C):((H,V,e)=>{let t=V.hasOwnProperty(e);return V.constructor.createProperty(e,H),t?Object.getOwnPropertyDescriptor(V,e):void 0})(r,L,C)}function x(r){return Z({...r,state:!0,attribute:!1})}var k1=(r,L,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof L!="object"&&Object.defineProperty(r,L,C),C);function c1(r,L){return(C,H,V)=>{let e=t=>t.renderRoot?.querySelector(r)??null;if(L){let{get:t,set:M}=typeof H=="object"?C:V??(()=>{let a=Symbol();return{get(){return this[a]},set(n){this[a]=n}}})();return k1(C,H,{get(){let a=t.call(this);return a===void 0&&(a=e(this),(a!==null||this.hasUpdated)&&M.call(this,a)),a}})}return k1(C,H,{get(){return e(this)}})}}var W=r=>({year:+r.slice(0,4),month:+r.slice(5,7)-1,day:+r.slice(8,10)}),x0=(r,L)=>new Date(r,L+1,0).getDate(),H2=(r,L)=>{let C=r.year*12+r.month+L,H=Math.floor(C/12),V=C-H*12;return new Date(H,V,Math.min(r.day,x0(H,V)))},w1=(r,L)=>`${r}-${String(L+1).padStart(2,"0")}`,O=r=>w1(r.getFullYear(),r.getMonth()),G=r=>`${O(r)}-${String(r.getDate()).padStart(2,"0")}`,V2=r=>{let{year:L,month:C}=W(`${r}-01`);return G(new Date(L,C+1,0))},_=r=>H2(W(r),0),T=(r,L)=>{let{year:C,month:H}=W(`${r}-01`);return O(new Date(C,H+L,1))},F1=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()),b2=(r,L)=>Math.round((F1(r).getTime()-F1(L).getTime())/864e5);var E1=(r,L)=>L.date.localeCompare(r.date)||(L.created_at??"").localeCompare(r.created_at??""),i3=r=>{let L=new Map;for(let C of r)L.set(C,(L.get(C)??0)+1);return L},c0=120,o3=(r,L,C)=>{let H=i3([...L].sort(E1).slice(0,c0).map(V=>V[C]??""));return[...r].sort((V,e)=>(H.get(e.id)??0)-(H.get(V.id)??0)||V.name.localeCompare(e.name))},r5=(r,L)=>o3(r,L,"category_id"),a3=(r,L)=>o3(r,L,"payment_method_id"),n3=r=>[...i3(r.flatMap(L=>L.place??[]))].sort((L,C)=>C[1]-L[1]).map(([L])=>L),A3=(r,L,C)=>{let H=e=>r.reduce((t,M)=>M.category_id===L&&M.date.slice(0,7)===e?t+M.amount:t,0),V=[1,2,3].map(e=>H(T(C,-e))).filter(e=>e>0);return{spent:H(C),average:V.length?V.reduce((e,t)=>e+t,0)/V.length:0}},d3=r=>{let L=new Map;for(let C of[...r].sort(E1))L.set(C.date,[...L.get(C.date)??[],C]);return[...L].map(([C,H])=>({date:C,items:H,sum:H.reduce((V,e)=>V+e.amount,0)}))};function M5(r,L){let C=new Intl.NumberFormat(r,{style:"currency",currency:L}),H=new Intl.NumberFormat(r,{style:"percent",maximumFractionDigits:1}),V=new Intl.NumberFormat(r,{minimumFractionDigits:2,maximumFractionDigits:2}),e=new Intl.NumberFormat(r,{minimumFractionDigits:2,maximumFractionDigits:3}),t=new Intl.NumberFormat(r,{maximumFractionDigits:1}),M=new Intl.DateTimeFormat(r,{month:"short"}),a=new Intl.DateTimeFormat(r,{weekday:"short",day:"numeric",month:"long"}),n=new Intl.DateTimeFormat(r,{month:"long",year:"numeric"}),p=new Intl.DateTimeFormat(r,{day:"2-digit",month:"2-digit",year:"numeric"});return{money:i=>C.format(Math.abs(i)<.005?0:i),percent:i=>H.format(i),decimal:i=>V.format(i),plain:i=>e.format(i),axis:(i,A)=>A>=1e4&&i?`${t.format(i/1e3)}k`:t.format(i),month:i=>n.format(_(`${i}-01`)),shortMonth:i=>M.format(_(`${i}-01`)),weekday:i=>a.format(i),day:i=>p.format(i)}}var w=r=>{let L=r.replace(/[^0-9.,]/g,""),C=/^(.*)[.,](\d{1,2})$/.exec(L);return+`${(C?C[1]:L).replace(/[.,]/g,"")||0}.${C?C[2]:0}`},O2=r=>Number.parseFloat(r.replace(",","."));var $=(r,L)=>r.changes.findLast(C=>C.from.slice(0,7)<=L)?.amount??r.amount,i5=(r,L)=>r.changes.findLast(C=>C.from.slice(0,7)<=L)?.from.slice(0,7)??null,o5=({amount:r,changes:L})=>({amount:r,changes:L.filter((C,H)=>C.amount!==(H?L[H-1].amount:r))}),$1=(r,L,C)=>{let H=r.changes.filter(V=>V.from.slice(0,7)!==L);return o5({amount:r.amount,changes:[...H,{from:`${L}-01`,amount:C}].sort((V,e)=>V.from.localeCompare(e.from))})},a5=(r,L,C)=>{let H=i5(r,L);return o5(H===null?{amount:C,changes:r.changes}:{amount:r.amount,changes:r.changes.map(V=>V.from.slice(0,7)===H?{...V,amount:C}:V)})},p3=(r,L,C)=>$1(a5(r,T(L,-1),C),L,$(r,L)),m3=(r,L)=>o5({amount:r.amount,changes:r.changes.filter(C=>C.from!==L)}),K=(r,L)=>(!r.valid_from||r.valid_from.slice(0,7)<=L)&&(!r.valid_until||r.valid_until.slice(0,7)>=L);var p5=r=>r.monthly_expenses.filter(L=>!!L.loan),y2={repaid:0,interest:0,drawn:0,adjusted:0,opened:0},k2=(r,L)=>({repaid:r.repaid+(L.repaid??0),interest:r.interest+(L.interest??0),drawn:r.drawn+(L.drawn??0),adjusted:r.adjusted+(L.adjusted??0),opened:r.opened+(L.opened??0)}),m5=r=>r.opened+r.drawn+r.adjusted-r.repaid,u0=600,n5=.005,s1=r=>Math.round(r*100)/100,A5=r=>{let{year:L,month:C,day:H}=W(r);return(L*12+C)*30+Math.min(H,30)},d5=r=>!!r.valid_from&&r.valid_from.slice(0,7)>=r.loan.balance_date.slice(0,7);function L2(r,L){let{loan:C}=r,H=A5(C.balance_date),V=A5(`${O(L)}-${String(L.getDate()).padStart(2,"0")}`),e=O(L),t=C.balance_date.slice(0,7),M=C.bookings.at(-1)?.date.slice(0,7)??"",a=r.changes.at(-1)?.from.slice(0,7)??"",n=C.balance,p=0,i=H;if(!d5(r)){let v=Math.min(C.payment_day,30),u=((H-v)%30+30)%30;p=C.balance*$(C.interest,t)*u/36e3}let A=new Map,d=[],s=new Map,k=H<=V?n:0,F=0,h=null,P=0,f=!1;H<=V&&A.set(t,k2(y2,d5(r)?{opened:C.balance}:{}));for(let v=0;;v++){let u=T(t,v),{year:z,month:N}=W(`${u}-01`),e1=(z*12+N)*30,p1=$(C.interest,u),j={repaid:0,interest:0,extra:0,drawn:0},S1=g=>{p+=n*p1*(g-i)/36e3,i=g},K2=C.bookings.filter(g=>g.date.startsWith(u)).map(g=>({day:A5(g.date),order:{draw:1,extra:2,balance:3}[g.type],run:()=>{let Q=n;return n=g.type==="draw"?s1(n+g.amount):g.type==="extra"?s1(Math.max(0,n-g.amount)):g.amount,g.type==="draw"&&(j.drawn+=g.amount),g.type==="extra"&&(j.extra+=Q-n,j.repaid+=Q-n),g.type==="draw"?{drawn:g.amount}:g.type==="extra"?{repaid:Q-n}:{adjusted:n-Q}}})),j2=e1+Math.min(C.payment_day,30);j2>H&&K2.push({day:j2,order:0,run:()=>{let g=s1(p);p=0;let Q=n+g,q2=K(r,u)?C.repayment?s1(g+Math.min(n,Math.max(C.repayment.amount,n*(C.repayment.percent??0)/100))):$(r,u):0,_1=q2&&Q-q2<1?Q:q2,W5=n;return n=s1(Q-_1),j.interest+=Math.min(g,_1),j.repaid+=Math.max(0,_1-g),s.set(u,{total:_1,interest:Math.min(g,_1),ahead:j2>V}),W5>0&&n<n5&&(P=s1(_1)),{interest:g,repaid:W5-n}}}),K2.sort((g,Q)=>g.day-Q.day||g.order-Q.order);for(let g of K2){S1(g.day);let Q=g.run();g.day<=V?(A.set(u,k2(A.get(u)??y2,Q)),k=n):F+=Q.interest??0}if(S1(e1+30),d.push({key:u,balance:n,forecast:u>=e,...j}),u<e||u<M)continue;if(n<n5){let g=d.length-1;for(;g>0&&d[g-1].balance<n5;)g--;h=d[g].key;break}if(r.valid_until&&r.valid_until.slice(0,7)<=u)break;let V0=C.repayment?K(r,u):$(r,u)>n*p1/1200,L0=u<a||(C.interest.changes.at(-1)?.from.slice(0,7)??"")>u||!!r.valid_from&&r.valid_from.slice(0,7)>u;if(!V0&&!L0||v>u0){f=!0;break}}return{months:d,payments:s,balance:k,past:A,paidOff:h,finalPayment:h?P:0,residual:h||f?0:n,endless:f,interestAhead:s1(F)}}function l3(r){let L=H=>H.repaid+H.interest+H.drawn>0,C=r.slice(Math.max(0,r.findIndex(L)),r.findLastIndex(L)+1);return[...new Set(C.map(H=>H.key.slice(0,4)))].map(H=>{let V=C.filter(t=>t.key.startsWith(H)),e=t=>s1(V.reduce((M,a)=>M+a[t],0));return{year:H,repaid:e("repaid"),interest:e("interest"),balance:V.at(-1).balance,months:V}})}var Z0=12,w2=(r,L)=>{let C=T(O(L),1-Z0);return[...r.past].reduce((H,[V,e])=>V>=C?k2(H,e):H,y2)},s3=r=>r.reduce((L,C)=>k2(L,C),y2);function v3(r,L,C,H){if(!r.length)return[];let V=r.map(d=>d.loan.balance_date.slice(0,7)),e=V.filter((d,s)=>!d5(r[s])),t=e.length?e.reduce((d,s)=>d>s?d:s):V.reduce((d,s)=>d<s?d:s),M=O(C),a=T(M,H),n=L.map(d=>d.months.at(-1).key),p=[n.reduce((d,s)=>d>s?d:s),a].sort()[0],i=L.map(d=>new Map(d.months.map(s=>[s.key,s.balance]))),A=[];for(let d=t;d<=p;d=T(d,1)){let s=i.reduce((k,F,h)=>k+(F.get(d)??(d>n[h]?L[h].months.at(-1).balance:0)),0);A.push({key:d,balance:s1(s),forecast:d>=M})}return A}var x3=new WeakMap,$2=r=>{if(!("loan"in r)||!r.loan?.repayment)return null;let L=x3.get(r);return L||x3.set(r,L=L2(r,new Date).payments),L},e2=(r,L)=>!!$2(r)&&($2(r).has(L)||L>r.loan.balance_date.slice(0,7)),D=(r,L)=>e2(r,L)?$2(r).get(L)?.total??0:$(r,L),P2=(r,L)=>{let C={amount:r.amount,changes:r.changes};for(let[H,V]of $2(r)??[])H<=O(L)&&(C=$1(C,H,V.total));return C};var q=(r,L)=>r.specials.reduce((C,H)=>H.date.slice(0,7)===L?C+H.amount:C,0),D1=(r,L)=>K(r,L)?"active":r.valid_from&&r.valid_from.slice(0,7)>L?"planned":"ended",t2=(r,L)=>{let C=W(r.due_date),H=W(`${L}-01`);return((H.year-C.year)*12+H.month-C.month)%r.interval_months===0},v1=(r,L)=>{let C=W(r.due_date),H=F1(L),V=(H.getFullYear()-C.year)*12+H.getMonth()-C.month,e=Math.floor(V/r.interval_months);for(;H2(C,e*r.interval_months)<H;)e++;return H2(C,e*r.interval_months)},r2=(r,L)=>{if(!r.notice_period_days)return null;let C;if(r.renewal_date){let V=H2(W(r.renewal_date),0);C=V>=F1(L)?V:v1({due_date:r.renewal_date,interval_months:12},L)}else if(r.interval_months&&r.due_date)C=v1({due_date:r.due_date,interval_months:r.interval_months},L);else return null;if(r.valid_until&&_(r.valid_until)<=C)return null;let H=new Date(C);return H.setDate(H.getDate()-r.notice_period_days),{deadline:H,renewal:C}},t1=r=>Object.values(r).reduce((L,C)=>L+C,0);function B2(r,L){let{people:C,household:H}=r,V=new Set(r.expense_categories.filter(v=>v.is_savings).map(v=>v.id)),e=()=>Object.fromEntries(C.map(v=>[v.id,0])),t=v=>Object.fromEntries(C.map(u=>[u.id,v(u.id)])),M=e(),a=e(),n=e(),p={own:e(),shared:e()},i={own:e(),shared:e()},A={own:e(),shared:e()},d=(v,u,z)=>{(V.has(u.category_id)?a:v[u.kind])[u.person_id]+=z};for(let v of r.income)v.month.slice(0,7)===L&&(M[v.person_id]+=v.amount);for(let v of r.monthly_expenses)d(p,v,(K(v,L)?D(v,L):0)+q(v,L));for(let v of r.periodic_expenses){if(d(i,v,q(v,L)),!K(v,L))continue;let u=$(v,L),z=u/v.interval_months;n[v.person_id]+=z,d(i,v,H.mode==="accrual"?z:t2(v,L)?u:0)}if(H.variable_enabled)for(let v of r.variable_expenses)v.date.slice(0,7)===L&&d(A,v,v.amount);let s=t1(M),k=t(v=>s?M[v]/s:0),F=v=>{let u=t1(v),z=t(N=>s?u*k[N]:v[N]);return{actual:v,target:z,total:u,balance:t(N=>z[N]-v[N])}},h=F(t(v=>p.shared[v]+i.shared[v])),P=F(A.shared),f=t(v=>p.own[v]+i.own[v]+A.own[v]+a[v]+h.target[v]+P.target[v]);return{income:M,share:k,totalIncome:s,ownFixed:p.own,ownPeriodic:i.own,ownVariable:A.own,sharedFixed:p.shared,sharedPeriodic:i.shared,sharedVariable:A.shared,savings:a,provision:n,baseLoad:h,consumption:P,expenses:f,budget:t(v=>M[v]-f[v])}}function l5(r,L){let C=r.map(M=>({person:M,cents:Math.round(L[M.id]*100)})),H=C.filter(M=>M.cents>0).sort((M,a)=>a.cents-M.cents),V=C.filter(M=>M.cents<0).sort((M,a)=>M.cents-a.cents),e=[],t=0;for(let M of H)for(;M.cents>0&&t<V.length;){let a=V[t],n=Math.min(M.cents,-a.cents);e.push({from:M.person,to:a.person,amount:n/100}),M.cents-=n,a.cents+=n,a.cents===0&&t++}return e}var c3=(r,L)=>Object.fromEntries(Object.keys(r).map(C=>[C,r[C]+L[C]])),u3=(r,L,C=14)=>r.periodic_expenses.map(H=>({expense:H,date:v1(H,L)})).map(H=>({...H,amount:$(H.expense,O(H.date))})).filter(({expense:H,date:V})=>K(H,O(V))).filter(({date:H})=>H<=new Date(L.getFullYear(),L.getMonth(),L.getDate()+C)).sort((H,V)=>H.date.getTime()-V.date.getTime()),Z3=(r,L,C=60)=>{let H=F1(L),V=new Date(H.getFullYear(),H.getMonth(),H.getDate()+C);return[...r.monthly_expenses,...r.periodic_expenses].flatMap(e=>{let t=r2(e,L);return t&&t.deadline>=H&&t.deadline<=V?[{expense:e,...t}]:[]}).sort((e,t)=>e.deadline.getTime()-t.deadline.getTime())};var M2=(r,L,C,H)=>{let V=[],e=(t,M,a,n=null)=>{C.type&&C.type!==t||C.person&&M.person_id!==C.person||C.kind&&M.kind!==C.kind||a&&V.push({type:t,category_id:M.category_id,person_id:M.person_id,amount:a,place:n})};for(let t of r.monthly_expenses)e("monthly",t,(K(t,L)?D(t,L):0)+q(t,L));for(let t of r.periodic_expenses)e("periodic",t,q(t,L)),K(t,L)&&e("periodic",t,H==="accrual"?$(t,L)/t.interval_months:t2(t,L)?$(t,L):0);if(r.household.variable_enabled)for(let t of r.variable_expenses)t.date.slice(0,7)===L&&e("variable",t,t.amount,t.place);return V},h3=(r,L,C)=>{let H=new Map;for(let V of r){let e=L(V),t=H.get(e)??{id:e,name:C(e),total:0,people:{}};t.total+=V.amount,t.people[V.person_id]=(t.people[V.person_id]??0)+V.amount,H.set(e,t)}return[...H.values()].filter(V=>V.total>.004).sort((V,e)=>e.total-V.total||V.name.localeCompare(e.name))},S3=(r,L)=>{let C=new Map;for(let H of M2(r,L,{type:"",person:"",kind:""},"accrual"))C.set(H.category_id,(C.get(H.category_id)??0)+H.amount);return C},f3=(r,L,C)=>{let H=new Map(r.expense_categories.map(M=>[M.id,M.name])),V=M2(r,L,C,"accrual"),e=[1,2,3].flatMap(M=>M2(r,T(L,-M),C,"accrual")),t=(M,a,n)=>M.reduce((p,i)=>i.category_id===a&&(!n||i.type===n)?p+i.amount:p,0);return h3(V,M=>M.category_id,M=>H.get(M)??"—").map(M=>({...M,average:t(e,M.id)/3,mainType:["monthly","periodic","variable"].reduce((a,n)=>t(V,M.id,n)>t(V,M.id,a)?n:a)}))},s5=10,g3=(r,L,C,H,V)=>{let e=M2(r,L,C,"accrual").filter(a=>a.type==="variable"),t=h3(e,a=>a.place??"",a=>a||H);if(t.length<=s5+1)return t;let M={id:"\0others",name:V,total:0,people:{}};for(let a of t.slice(s5)){M.total+=a.total;for(let[n,p]of Object.entries(a.people))M.people[n]=(M.people[n]??0)+p}return[...t.slice(0,s5),M]},v5=["monthly","periodic","variable","savings"],b3=(r,L,C)=>{let H=new Set(r.expense_categories.filter(e=>e.is_savings).map(e=>e.id)),V=!!(C.type||C.person||C.kind);return Array.from({length:12},(e,t)=>{let M=w1(L,t),a={key:M,income:V?null:t1(B2(r,M).income),monthly:0,periodic:0,variable:0,savings:0};for(let n of M2(r,M,C,r.household.mode))a[H.has(n.category_id)?"savings":n.type]+=n.amount;return a})},O3=(r,L)=>{let C=r.filter(H=>H.key<=L);return C.length?C:r},T2=r=>v5.reduce((L,C)=>L+r[C],0),N1=(r,L=4)=>{if(r<=0)return[0];let C=r/L,H=10**Math.floor(Math.log10(C)),V=[1,2,2.5,5,10].map(e=>e*H).find(e=>e>=C);return Array.from({length:Math.ceil(r/V-1e-9)+1},(e,t)=>t*V)};var _2=(r,L)=>{let C=S3(r,L);return r.expense_categories.flatMap(H=>{let{limit:V}=H;if(!V)return[];let e=C.get(H.id)??0;return[{category:H,limit:V,spent:e,left:V-e}]}).sort((H,V)=>H.left/H.limit-V.left/V.limit||H.category.name.localeCompare(V.category.name))},y3=(r,L)=>r===O(L)?W(V2(r)).day-L.getDate()+1:null;var S=c`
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
`;var R2=c`
  .limit { display: grid; gap: 2px; }
  .limit__line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--sp-3); }
  .limit__left { font-weight: 600; }
  .limit__left--over { color: var(--danger); }
  .limit__bar { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
  .limit__bar i { display: block; height: 100%; border-radius: 4px; background: var(--accent); }
  .limit__bar i.over { background: var(--danger); }
`,F2=(r,L,C,H=null)=>{let V=r.left<-.005;return o`<div class="limit">
    <p class="limit__line"><span>${r.category.name}</span>
      <span class="limit__left num ${V?"limit__left--over":""}">${L(V?"limit.over":"limit.left",{amount:C.money(Math.abs(r.left))})}</span></p>
    <div class="limit__bar"><i class=${V?"over":""} style="width:${Math.max(0,Math.min(100,r.spent/r.limit*100))}%"></i></div>
    <p class="limit__line soft small"><span class="num">${L("limit.of",{spent:C.money(r.spent),limit:C.money(r.limit)})}</span>${H??""}</p>
  </div>`};var b=class extends E{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}shouldUpdate(){return!!this.store.data}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};l([Z({attribute:!1})],b.prototype,"store",2),l([Z({attribute:!1})],b.prototype,"t",2),l([Z({attribute:!1})],b.prototype,"format",2);var x5=8,k3="family_budget.payer",w3="family_budget.payment",c5=()=>{try{return JSON.parse(localStorage.getItem(w3)??"{}")??{}}catch{return{}}},h0=(r,L)=>{try{localStorage.setItem(w3,JSON.stringify({...c5(),[r]:L}))}catch{}},S0=()=>{try{return localStorage.getItem(k3)}catch{return null}},f0=r=>{try{localStorage.setItem(k3,r)}catch{}},i1=class extends b{constructor(){super(...arguments);this.compact=!1;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.data,H=G(new Date),{month:V}=this.store,e=C.people.find(t=>t.id===S0())??C.people[0];this.draft=this.entry?{...this.entry,amount:this.format.decimal(this.entry.amount)}:{amount:"",date:this.compact?"":H.startsWith(V)?H:`${V}-01`,category_id:r5(C.expense_categories,C.variable_expenses)[0]?.id??"",person_id:e.id,kind:"shared",place:null,note:null,payment_method_id:c5()[e.id]??null}}firstUpdated(){this.compact||this.amountInput.focus()}willUpdate(C){let{people:H,expense_categories:V,payment_methods:e}=this.store.data;H.some(t=>t.id===this.draft.person_id)||this.set({person_id:H[0].id}),V.some(t=>t.id===this.draft.category_id)||this.set({category_id:V[0]?.id??""}),this.draft.payment_method_id&&!e.some(t=>t.id===this.draft.payment_method_id)&&this.set({payment_method_id:null})}setPayer(C){this.set({person_id:C,...!this.entry&&C!==this.draft.person_id&&{payment_method_id:c5()[C]??null}})}get date(){return this.draft.date||G(new Date)}set(C){this.draft={...this.draft,...C}}async submit(C){let{store:H,draft:V,format:e,t}=this,M=w(V.amount),a=this.compact?this.date:V.date;if(!M||!a){M||this.amountInput.focus();return}this.busy=!0;let n,p=await H.attempt(async()=>{n=await H.save("variable_expenses",{...V,date:a,amount:M})});if(this.busy=!1,!!p){if(!this.entry){f0(V.person_id),H.data?.payment_methods.length&&h0(V.person_id,V.payment_method_id??null);let i=H.data?.expense_categories.find(A=>A.id===V.category_id)?.name??"";H.tell({text:t("booking.booked",{text:`${i} · ${e.money(M)}`}),undo:()=>H.discard("variable_expenses",n.id)})}H.showMonth(a.slice(0,7)),this.compact?this.set({amount:"",note:null,place:null,date:""}):C?(this.set({amount:"",note:null}),await this.updateComplete,this.amountInput.focus()):this.dispatchEvent(new CustomEvent("done"))}}progress(){let{draft:C,format:H,t:V}=this;if(this.entry)return m;let e=this.date.slice(0,7),t=_2(this.store.data,e).find(p=>p.category.id===C.category_id);if(t){let p=w(C.amount);if(this.compact&&!p)return m;let i=t.left-p,A=p?o`<strong class="num ${i<-.005?"limit__left--over":""}">${V(i<-.005?"limit.after_over":"limit.after",{amount:H.money(Math.abs(i))})}</strong>`:m;return F2(t,V,H,A)}let{spent:M,average:a}=A3(this.store.data.variable_expenses,C.category_id,e);if(!M&&!a)return m;let n=this.store.data.expense_categories.find(p=>p.id===C.category_id)?.name??"";return o`<div class="group small">
      <p class="total soft"><span>${V("booking.progress",{name:n,amount:H.money(M),month:H.month(e)})}</span>
        ${a?o`<span class="num">${V("booking.average",{amount:H.money(a)})}</span>`:m}</p>
      ${a?o`<div class="bar"><i class=${M>a?"over":""} style="width:${Math.min(100,M/a*100)}%"></i></div>`:m}
    </div>`}render(){let{t:C,draft:H}=this,V=this.store.data,e=r5(V.expense_categories,V.variable_expenses),t=e.filter((A,d)=>d<x5||A.id===H.category_id),M=n3(V.variable_expenses),a=a3(V.payment_methods,V.variable_expenses).filter(A=>!A.person_id||A.person_id===H.person_id||A.id===H.payment_method_id),n=(A,d,s)=>o`<button type="button" class="chip" aria-pressed=${d?"true":"false"} @click=${s}>${A}</button>`,p=A=>A.target.value,i=o`<div class="group" role="group" aria-labelledby="l-kind">
        <span class="label" id="l-kind">${C("field.kind")}</span>
        <div class="chips">${["shared","own"].map(A=>n(C(`kind.${A}`),A===H.kind,()=>this.set({kind:A})))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-place">
        <span class="label" id="l-place">${C("field.place")}</span>
        ${M.length?o`<div class="chips">${M.slice(0,x5).map(A=>n(A,A===H.place,()=>this.set({place:A===H.place?null:A})))}</div>`:m}
        <input class="input" maxlength="200" list="places" autocomplete="off" aria-labelledby="l-place" placeholder=${C("field.place_example")}
          .value=${H.place??""} @input=${A=>this.set({place:p(A)})} />
        <datalist id="places">${M.map(A=>o`<option value=${A}></option>`)}</datalist>
      </div>
      <div class="fields">
        <label class="field">${C("field.date")}
          <input class="input" type="date" required .value=${this.compact?this.date:H.date} @input=${A=>this.set({date:p(A)})} />
        </label>
        <label class="field">${C("field.note")}
          <input class="input" maxlength="200" autocomplete="off" .value=${H.note??""} @input=${A=>this.set({note:p(A)})} />
        </label>
      </div>`;return o`<form @submit=${A=>(A.preventDefault(),void this.submit(!1))}>
      <label class="field">${C("field.amount")}
        <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${this.format.decimal(0)}
          .value=${H.amount} @input=${A=>this.set({amount:p(A)})} />
      </label>
      <div class="group" role="group" aria-labelledby="l-category">
        <span class="label" id="l-category">${C("field.category")}</span>
        <div class="chips">${t.map(A=>n(A.name,A.id===H.category_id,()=>this.set({category_id:A.id})))}</div>
        ${e.length>x5?o`<select class="input" aria-label=${C("field.category")} @change=${A=>this.set({category_id:p(A)})}>
              ${[...e].sort((A,d)=>A.name.localeCompare(d.name)).map(A=>o`<option value=${A.id} .selected=${A.id===H.category_id}>${A.name}</option>`)}
            </select>`:m}
      </div>
      ${this.progress()}
      <div class="group" role="group" aria-labelledby="l-payer">
        <span class="label" id="l-payer">${C("field.payer")}</span>
        <div class="chips">${V.people.map(A=>n(A.name,A.id===H.person_id,()=>this.setPayer(A.id)))}</div>
      </div>
      ${a.length?o`<div class="group" role="group" aria-labelledby="l-method">
            <span class="label" id="l-method">${C("payment.field")}</span>
            <div class="chips">${a.map(A=>n(A.name,A.id===H.payment_method_id,()=>this.set({payment_method_id:A.id===H.payment_method_id?null:A.id})))}</div>
          </div>`:m}
      ${this.compact?o`<details><summary>${C("booking.more")}</summary><div class="stack">${i}</div></details>`:i}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${C(this.entry?"common.save":"booking.book")}</button>
        ${this.entry||this.compact?m:o`<button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.submit(!0)}>${C("booking.book_more")}</button>`}
      </div>
    </form>`}};i1.styles=[S,R2,c`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      #amount { min-height: 60px; font-size: 1.75rem; font-weight: 600; }
      summary { width: fit-content; padding: var(--sp-1) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .stack { padding-top: var(--sp-3); }
      .bar { position: relative; height: 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
      .bar i { display: block; height: 100%; background: var(--accent); }
      .bar i.over { background: var(--danger); }
    `],l([Z({attribute:!1})],i1.prototype,"entry",2),l([Z({type:Boolean})],i1.prototype,"compact",2),l([x()],i1.prototype,"draft",2),l([x()],i1.prototype,"busy",2),l([c1("#amount")],i1.prototype,"amountInput",2);var P1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},$3=r=>(...L)=>({_$litDirective$:r,values:L}),E2=class{constructor(L){}get _$AU(){return this._$AM._$AU}_$AT(L,C,H){this._$Ct=L,this._$AM=C,this._$Ci=H}_$AS(L,C){return this.update(L,C)}update(L,C){return this.render(...C)}};var{I:R4}=r3;var P3=r=>r.strings===void 0;var g0={},B3=(r,L=g0)=>r._$AH=L;var H1=$3(class extends E2{constructor(r){if(super(r),r.type!==P1.PROPERTY&&r.type!==P1.ATTRIBUTE&&r.type!==P1.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!P3(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[L]){if(L===C1||L===m)return L;let C=r.element,H=r.name;if(r.type===P1.PROPERTY){if(L===C[H])return C1}else if(r.type===P1.BOOLEAN_ATTRIBUTE){if(!!L===C.hasAttribute(H))return C1}else if(r.type===P1.ATTRIBUTE&&C.getAttribute(H)===L+"")return C1;return B3(r),L}});var u5="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var Z5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var h5="M15 15V17H18V20H20V17H23V15H20V12H18V15M14.97 11.61C14.85 10.28 13.59 8.97 12 9C10.3 9.03 9 10.3 9 12C9 13.7 10.3 14.94 12 15C12.38 15 12.77 14.92 13.14 14.77C13.41 13.67 13.86 12.63 14.97 11.61M13 16H7C7 14.9 6.11 14 5 14V10C6.11 10 7 9.11 7 8H17C17 9.11 17.9 10 19 10V10.06C19.67 10.06 20.34 10.18 21 10.4V6H3V18H13.32C13.1 17.33 13 16.66 13 16Z";var S5="M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z";var f5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var g5="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var b5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var i2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var D2="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var O5="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z";var x1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var y5="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var k5="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13.5,16V19H10.5V16H8L12,12L16,16H13.5M13,9V3.5L18.5,9H13Z";var w5="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var r1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var $5="M3,22L4.5,20.5L6,22L7.5,20.5L9,22L10.5,20.5L12,22L13.5,20.5L15,22L16.5,20.5L18,22L19.5,20.5L21,22V2L19.5,3.5L18,2L16.5,3.5L15,2L13.5,3.5L12,2L10.5,3.5L9,2L7.5,3.5L6,2L4.5,3.5L3,2M18,9H6V7H18M18,13H6V11H18M18,17H6V15H18V17Z";var P5="M12,3C10.73,3 9.6,3.8 9.18,5H3V7H4.95L2,14C1.53,16 3,17 5.5,17C8,17 9.56,16 9,14L6.05,7H9.17C9.5,7.85 10.15,8.5 11,8.83V20H2V22H22V20H13V8.82C13.85,8.5 14.5,7.85 14.82,7H17.95L15,14C14.53,16 16,17 18.5,17C21,17 22.56,16 22,14L19.05,7H21V5H14.83C14.4,3.8 13.27,3 12,3M12,5A1,1 0 0,1 13,6A1,1 0 0,1 12,7A1,1 0 0,1 11,6A1,1 0 0,1 12,5M5.5,10.25L7,14H4L5.5,10.25M18.5,10.25L20,14H17L18.5,10.25Z";var y=r=>I`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${r}></path></svg>`;var _3=[1,2,3,6,12,24],T3=24,b0=12,O0=[14,28,30,42,60,90,180],o2=r=>_3.includes(r)?`interval.${r}`:"interval.n",V1=class extends b{constructor(){super(...arguments);this.type="monthly_expenses";this.prices={amount:0,changes:[]};this.from="";this.past={before:"",from:""};this.busy=!1;this.enterPast=()=>{let C=w(this.past.before),H=this.past.from||this.pastMonths[0];!C||!H||(this.prices=p3(this.prices,H,C),this.past={before:"",from:""})};this.submit=async C=>{if(C.preventDefault(),!this.periodOk)return;this.enterPast();let{interval_months:H,due_date:V,specials:e,loan:t,...M}=this.draft,a={...M,description:M.description.trim(),...this.newPrices};this.busy=!0;let n=await this.store.attempt(()=>this.type==="periodic_expenses"?this.store.save("periodic_expenses",{...a,interval_months:H,due_date:V}):this.store.save("monthly_expenses",a));this.busy=!1,n&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let C=this.store.data,H={interval_months:12,due_date:`${this.store.month}-01`};this.draft=this.entry?{...H,...this.entry,amount:this.format.decimal(D(this.entry,this.store.month))}:{...H,description:"",category_id:this.categories[0]?.id??"",person_id:C.people[0].id,kind:"shared",amount:"",valid_from:null,valid_until:null,notice_period_days:null,renewal_date:null},this.entry&&(this.prices={amount:this.entry.amount,changes:this.entry.changes},this.from=this.months.includes(this.store.month)?this.store.month:"")}get months(){let{valid_from:C,valid_until:H}=this.draft;return Array.from({length:T3+b0+1},(V,e)=>T(this.store.month,e-T3)).filter(V=>(!C||V>C.slice(0,7))&&(!H||V<=H.slice(0,7)))}get calculated(){return!!this.entry&&e2(this.entry,this.store.month)}get amountChanged(){return!!this.entry&&!this.calculated&&w(this.draft.amount)!==$(this.prices,this.store.month)}get newPrices(){let C=w(this.draft.amount);return this.entry?this.amountChanged?this.from&&this.months.includes(this.from)?$1(this.prices,this.from,C):a5(this.prices,this.store.month,C):this.prices:{amount:C,changes:[]}}priceChoice(){if(!this.amountChanged||!w(this.draft.amount))return m;let{t:C,format:H,months:V}=this,e=i5(this.prices,this.store.month),t=V.includes(this.from)?this.from:"",M=V.includes(this.store.month)?this.store.month:V.at(-1);return o`<div class="group price" role="radiogroup" aria-labelledby="price">
      <span class="label" id="price">${C("price.question")}</span>
      ${M?o`<label class="option"><input type="radio" name="price" .checked=${H1(!!t)} @change=${()=>this.from=M} />
            <span>${C("price.from")}
              <select class="input" aria-label=${C("price.from")} @change=${a=>this.from=a.target.value}>
                ${V.map(a=>o`<option value=${a} .selected=${a===(t||M)}>${H.month(a)}</option>`)}
              </select>
              <span class="soft small">${C("price.from_help")}</span></span></label>`:m}
      <label class="option"><input type="radio" name="price" .checked=${H1(!t)} @change=${()=>this.from=""} />
        <span>${C("price.correct")}
          <span class="soft small">${e?C("price.correct_since",{month:H.month(e)}):C("price.correct_all")}</span></span></label>
    </div>`}history(){let{t:C,format:H,prices:V}=this;if(!V.changes.length)return m;let e=t=>{let M=!this.amountChanged;this.prices=m3(V,t),M&&this.set({amount:H.decimal($(this.prices,this.store.month))})};return o`<div class="group">
      <span class="label">${C("price.history")}</span>
      <ul class="history">
        <li><span>${C("price.first")}</span><span class="num">${H.money(V.amount)}</span><span></span></li>
        ${V.changes.map((t,M)=>{let a=M?V.changes[M-1].amount:V.amount,n=H.month(t.from.slice(0,7));return o`<li><span>${C("price.since",{month:n})}
              ${a?o`<span class="soft small">${t.amount>a?"+":"−"}${H.percent(Math.abs(t.amount/a-1))}</span>`:m}</span>
            <span class="num">${H.money(t.amount)}</span>
            <button type="button" class="icon-btn icon-btn--quiet" aria-label=${C("price.remove",{month:n})} @click=${()=>e(t.from)}>${y(x1)}</button></li>`})}
      </ul>
    </div>`}get pastMonths(){return this.months.filter(C=>C<=this.store.month).reverse()}pastChange(){let{t:C,format:H,past:V,pastMonths:e}=this;if(!this.entry||!e.length)return m;let t=V.from||e[0];return o`<details>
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
              ${e.map(M=>o`<option value=${M} .selected=${M===t}>${H.month(M)}</option>`)}
            </select>
          </label>
        </div>
        <div class="btn-row"><button type="button" class="btn" ?disabled=${!w(V.before)} @click=${this.enterPast}>${C("price.take_over")}</button></div>
      </div>
    </details>`}get categories(){return[...this.store.data.expense_categories].sort((C,H)=>C.name.localeCompare(H.name))}set(C){this.draft={...this.draft,...C}}get periodOk(){let{valid_from:C,valid_until:H}=this.draft;return!C||!H||H>=C}hint(){let{t:C,draft:H,format:V}=this;if(!H.notice_period_days)return m;let e=this.type==="periodic_expenses"&&H.due_date,t=r2(e?H:{...H,interval_months:void 0},new Date);return o`<p class="soft">${t?C("contract.deadline",{renewal:V.day(t.renewal),deadline:V.day(t.deadline)}):C("contract.no_renewal")}</p>`}render(){let{t:C,draft:H}=this,V=this.store.data,e=this.type==="periodic_expenses",t=i=>i.target.value,M=(i,A,d)=>o`<option value=${i} .selected=${d}>${A}</option>`,a=(i,A)=>o`<label class="field">${C(i)}
      <input class="input" type="date" .value=${H[A]??""} @input=${d=>this.set({[A]:t(d)||null})} />
    </label>`,n=[...new Set([..._3,H.interval_months])].sort((i,A)=>i-A),p=[...new Set([...O0,...H.notice_period_days?[H.notice_period_days]:[]])].sort((i,A)=>i-A);return o`<form @submit=${this.submit}>
      <div class="fields">
        <label class="field wide">${C("field.description")}
          <input class="input" required maxlength="200" autocomplete="off" pattern=".*\\S.*"
            .value=${H.description} @input=${i=>this.set({description:t(i)})} />
        </label>
        <label class="field">${C("field.amount")}
          <input class="input input--amount" required ?readonly=${this.calculated} inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
            .value=${H.amount} @input=${i=>this.set({amount:t(i)})} />
        </label>
        <label class="field">${C("field.category")}
          <select class="input" @change=${i=>this.set({category_id:t(i)})}>
            ${this.categories.map(i=>M(i.id,i.name,i.id===H.category_id))}
          </select>
        </label>
        <label class="field">${C("field.contract_payer")}
          <select class="input" @change=${i=>this.set({person_id:t(i)})}>
            ${V.people.map(i=>M(i.id,i.name,i.id===H.person_id))}
          </select>
        </label>
        <label class="field">${C("field.kind")}
          <select class="input" @change=${i=>this.set({kind:t(i)})}>
            ${["shared","own"].map(i=>M(i,C(`kind.${i}`),i===H.kind))}
          </select>
        </label>
        ${V.payment_methods.length?o`<label class="field">${C("payment.field")}
              <select class="input" @change=${i=>this.set({payment_method_id:t(i)||null})}>
                ${M("",C("field.none"),!H.payment_method_id)}
                ${[...V.payment_methods].sort((i,A)=>i.name.localeCompare(A.name)).map(i=>M(i.id,i.name,i.id===H.payment_method_id))}
              </select>
            </label>`:m}
        ${e?o`<label class="field">${C("field.interval")}
                <select class="input" @change=${i=>this.set({interval_months:+t(i)})}>
                  ${n.map(i=>M(i,C(o2(i),{n:i}),i===H.interval_months))}
                </select>
              </label>
              <label class="field">${C("field.due_date")}
                <input class="input" type="date" required .value=${H.due_date} @input=${i=>this.set({due_date:t(i)})} />
              </label>`:m}
      </div>
      ${this.calculated?o`<p class="soft">${C("contract.calculated")}</p>`:o`${this.priceChoice()}${this.history()}${this.pastChange()}`}
      ${e&&w(H.amount)?o`<p class="soft">${C("contract.provision",{amount:this.format.money(w(H.amount)/H.interval_months)})}</p>`:m}
      <div class="fields">
        ${a("field.valid_from","valid_from")}${a("field.valid_until","valid_until")}
        <p class="soft small wide">${C("contract.validity_help")}</p>
        <label class="field">${C("field.notice_period")}
          <select class="input" @change=${i=>this.set({notice_period_days:t(i)?+t(i):null})}>
            ${M("",C("field.none"),!H.notice_period_days)}
            ${p.map(i=>M(i,C("notice.days",{n:i}),i===H.notice_period_days))}
          </select>
        </label>
        ${a("field.renewal","renewal_date")}
      </div>
      ${this.hint()}
      ${this.periodOk?m:o`<p class="error-text" role="alert">${C("contract.period_wrong")}</p>`}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy||!this.periodOk}>${C("common.save")}</button>
        ${this.entry?o`<button type="button" class="btn" @click=${()=>this.dispatchEvent(new CustomEvent("specials"))}>${C("special.title")}${this.entry.specials.length?` (${this.entry.specials.length})`:""}</button>
            <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("remove"))}>${C("contract.remove")}</button>`:m}
      </div>
    </form>`}};V1.styles=[S,c`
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
    `],l([Z()],V1.prototype,"type",2),l([Z({attribute:!1})],V1.prototype,"entry",2),l([x()],V1.prototype,"draft",2),l([x()],V1.prototype,"prices",2),l([x()],V1.prototype,"from",2),l([x()],V1.prototype,"past",2),l([x()],V1.prototype,"busy",2);var a2=200,B5=10,R3=24,I1=48,y0=8,o1=class extends E{constructor(){super(...arguments);this.months=[];this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect();this.active=Math.min(this.months.length-1,Math.max(0,Math.round((C.clientX-H.left-I1)/this.step())))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(this.months.length-1,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){let C=this.months.findIndex(H=>H.forecast);return this.active>=0?Math.min(this.active,this.months.length-1):C<0?this.months.length-1:C}step(){return(this.width-I1-y0)/Math.max(1,this.months.length-1)}render(){let{months:C,t:H,format:V,width:e}=this;if(C.length<2)return m;let t=N1(Math.max(...C.map(h=>h.balance)),3),M=t.at(-1)||1,a=h=>B5+(a2-B5-R3)*(1-h/M),n=h=>I1+this.step()*h,p=C.map((h,P)=>`${n(P).toFixed(1)},${a(h.balance).toFixed(1)}`),i=C.findIndex(h=>h.forecast),A=i<0?p:p.slice(0,i),d=i<0?[]:p.slice(Math.max(0,i-1)),s=this.shown,k=C.flatMap((h,P)=>h.key.endsWith("-01")?[P]:[]),F=Math.ceil(k.length*44/(e-I1));return o`
      <p class="read small"><span>${V.month(C[s].key)}${C[s].forecast?o` <span class="soft">${H("loan.forecast")}</span>`:m}</span>
        <strong class="num">${V.money(C[s].balance)}</strong></p>
      <svg viewBox="0 0 ${e} ${a2}" height=${a2} tabindex="0" role="img" aria-label=${H("loan.chart_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${h=>h.pointerType==="mouse"&&(this.active=-1)}>
        ${t.map(h=>I`<line class="rule" x1=${I1} x2=${e} y1=${a(h)} y2=${a(h)}></line>
          <text x=${I1-8} y=${a(h)+4} text-anchor="end">${V.axis(h,M)}</text>`)}
        ${k.filter((h,P)=>P%F===0).map(h=>I`<text x=${Math.min(n(h),e-14)} y=${a2-6} text-anchor="middle">${C[h].key.slice(0,4)}</text>`)}
        <line class="cross" x1=${n(s)} x2=${n(s)} y1=${B5} y2=${a2-R3}></line>
        <polyline class="line" points=${A.join(" ")}></polyline>
        <polyline class="line line--ahead" points=${d.join(" ")}></polyline>
        <circle class="dot" cx=${n(s)} cy=${a(C[s].balance)} r="5"></circle>
      </svg>`}};o1.styles=[S,c`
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
    `],l([Z({attribute:!1})],o1.prototype,"months",2),l([Z({attribute:!1})],o1.prototype,"t",2),l([Z({attribute:!1})],o1.prototype,"format",2),l([x()],o1.prototype,"active",2),l([x()],o1.prototype,"width",2);var u1=(r,L)=>{let C=[];for(let H=r.find(V=>V.id===L);H&&!C.includes(H.id);){C.push(H.id);let V=H.via;H=r.find(e=>e.id===V)}return C},F3=(r,L,C)=>u1(r,L.payment_method_id).includes(C),n2=r=>[...r.monthly_expenses,...r.periodic_expenses],E3=r=>"interval_months"in r,k0=(r,L)=>(K(r,L)&&(!E3(r)||t2(r,L))?D(r,L):0)+q(r,L),D3=(r,L)=>K(r,L)?D(r,L)/(E3(r)?r.interval_months:1):0,N2=(r,L)=>r.household.variable_enabled?r.variable_expenses.filter(C=>C.date.startsWith(L)):[];function N3(r,L){let C=r.payment_methods,H=[...n2(r).map(M=>[M,k0(M,L)]),...N2(r,L).map(M=>[M,M.amount])],V=new Map,e=0;for(let[M,a]of H){if(Math.abs(a)<.005)continue;let n=u1(C,M.payment_method_id).map(s=>C.find(k=>k.id===s));if(!n.length){e+=a;continue}let p=n.at(-1),i=n.at(-2)??null,A=V.get(p.id)??{method:p,total:0,groups:[]};V.set(p.id,A);let d=A.groups.find(s=>s.method===i);d||A.groups.push(d={method:i,total:0,items:[]}),A.total+=a,d.total+=a,d.items.push({entry:M,amount:a,through:n.length>2?n[0]:null})}let t=[...V.values()].sort((M,a)=>a.total-M.total);for(let M of t){M.groups.sort((a,n)=>+!!a.method-+!!n.method||n.total-a.total);for(let a of M.groups)a.items.sort((n,p)=>p.amount-n.amount)}return{accounts:t,assigned:t.reduce((M,a)=>M+a.total,0),unassigned:e}}var I3=["#1c9c8f","#6474d6","#c4852a","#a274c9","#d6586f"],U=r=>I3[r%I3.length];var I2="-",Y=class extends b{constructor(){super(...arguments);this.open=!1;this.bookings=!1;this.target="";this.picked=new Set;this.onlyOpen=!0;this.person="";this.busy=!1;this.close=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.startAssigning=()=>{this.picked=new Set,this.target="",this.person="",this.bookings=!this.assignable(!0,"",!1).length&&this.assignable(!0,"",!0).length>0,this.onlyOpen=this.assignable(!0).length>0,this.last=void 0,this.open=!0};this.assign=async()=>{let{store:C,target:H,t:V}=this,e=this.assignable(this.onlyOpen).filter(n=>this.picked.has(n.id)),t=new Map;for(let n of e)t.set(n.payment_method_id??null,[...t.get(n.payment_method_id??null)??[],n.id]);this.busy=!0;let M={text:V("payment.assigned",{n:e.length,name:H===I2?V("payment.none"):this.name(H)}),undo:()=>Promise.all([...t].map(([n,p])=>C.assignPayment(p,n)))},a=await C.attempt(()=>C.assignPayment(e.map(n=>n.id),H===I2?null:H));if(this.busy=!1,!!a&&(this.last=M,this.picked=new Set,this.target="",!this.assignable(!0,"").length)){if(this.assignable(!0,"",!this.bookings).length)return this.chooseKind(!this.bookings);this.close(),C.tell(M)}};this.takeBack=async C=>{await this.store.attempt(C)&&(this.last=void 0)}}get methods(){return[...this.store.data.payment_methods].sort((C,H)=>C.name.localeCompare(H.name))}name(C){return this.methods.find(H=>H.id===C)?.name??this.t("payment.none")}item({entry:C,amount:H,through:V}){let{t:e,format:t,store:M}=this,a="description"in C,n=[a?"interval_months"in C?e(o2(C.interval_months),{n:C.interval_months}):"":t.day(_(C.date)),a&&q(C,M.month)?e("special.included"):"",V?e("payment.via",{name:V.name}):""];return o`<li><button type="button" class="item" @click=${()=>this.show(C)}>
      <span>${this.nameOf(C)} <span class="soft small">${n.filter(Boolean).join(" · ")}</span></span><span class="num">${t.money(H)}</span>
    </button></li>`}items(C){let{t:H,format:V}=this,e=C.filter(a=>"description"in a.entry),t=C.filter(a=>!("description"in a.entry)),M=(a,n)=>o`<p class="part soft small"><span>${H(a)}</span><span class="num">${V.money(n.reduce((p,i)=>p+i.amount,0))}</span></p>
      <ul>${n.map(p=>this.item(p))}</ul>`;return e.length&&t.length?o`${M("expenses.fixed",e)}${M("expenses.variable",t)}`:o`<ul>${C.map(a=>this.item(a))}</ul>`}account(C){let{t:H,format:V}=this,e=this.store.data.people.find(t=>t.id===C.method.person_id);return o`<section class="card account">
      <div class="head"><h2>${C.method.name}${e?o` <span class="person soft small" style="--person:${U(e.color)}">${e.name}</span>`:m}</h2>
        <strong class="num">${V.money(C.total)}</strong></div>
      ${C.groups.map(t=>o`<details>
          <summary><span class="name">${t.method?.name??H(C.groups.length>1?"accounts.direct":"accounts.show")} <span class="soft small">${t.items.length===1?H("payment.contract"):H("payment.contracts",{n:t.items.length})}</span></span>
            <span class="num">${C.groups.length>1||t.method?V.money(t.total):""}</span></summary>
          <div class="inside">${this.items(t.items)}</div>
        </details>`)}
    </section>`}nameOf(C){if("description"in C)return C.description;let H=this.store.data.expense_categories.find(V=>V.id===C.category_id)?.name??"—";return C.place?`${H}, ${C.place}`:H}show(C){this.dispatchEvent(new CustomEvent("description"in C?"contract":"booking",{detail:C}))}chooseKind(C){this.bookings=C,this.picked=new Set}assignable(C,H=this.person,V=this.bookings){let{data:e,month:t}=this.store;return(V?N2(e,t).sort(E1):n2(e).filter(a=>!a.valid_until||a.valid_until.slice(0,7)>=t).sort((a,n)=>a.description.localeCompare(n.description))).filter(a=>(!H||a.person_id===H)&&(!C||!u1(e.payment_methods,a.payment_method_id).length))}choosePerson(C){this.person=this.person===C?"":C,this.picked=new Set}assigning(){let{t:C,format:H,target:V,store:e}=this,t=this.assignable(this.onlyOpen),M=t.filter(i=>this.picked.has(i.id)).length,a=t.length>0&&M===t.length,{last:n}=this,p=e.data.people;return o`
      ${n?.undo?o`<p class="done" role="status"><span>${n.text}</span><button type="button" class="btn btn--small" @click=${()=>this.takeBack(n.undo)}>${C("common.undo")}</button></p>`:m}
      ${N2(e.data,e.month).length?o`<div class="segments" role="group" aria-label=${C("expenses.segments")}>${[!1,!0].map(i=>o`<button type="button" aria-pressed=${i===this.bookings?"true":"false"} @click=${()=>this.chooseKind(i)}>${C(i?"expenses.variable":"expenses.fixed")}</button>`)}</div>`:m}
      <label class="field">${C("payment.field")}
        <select class="input" @change=${i=>this.target=i.target.value}>
          <option value="" .selected=${!V}>${C("master.choose")}</option>
          ${this.methods.map(i=>o`<option value=${i.id} .selected=${i.id===V}>${i.name}</option>`)}
          <option value=${I2} .selected=${V===I2}>${C("payment.none")}</option>
        </select></label>
      <div class="btn-row">
        ${p.length>1?p.map(i=>o`<button type="button" class="chip" aria-pressed=${this.person===i.id} @click=${()=>this.choosePerson(i.id)}>${i.name}</button>`):m}
        <button type="button" class="chip" aria-pressed=${this.onlyOpen} @click=${()=>this.onlyOpen=!this.onlyOpen}>${C("payment.only_open")}</button>
        ${t.length?o`<button type="button" class="chip" @click=${()=>this.picked=new Set(a?[]:t.map(i=>i.id))}>${C(a?"payment.pick_none":"payment.pick_all")}</button>`:m}
      </div>
      ${t.length?o`<ul>${t.map(i=>o`<li><label class="check"><input type="checkbox" .checked=${this.picked.has(i.id)}
                @change=${A=>{let d=new Set(this.picked);A.target.checked?d.add(i.id):d.delete(i.id),this.picked=d}} />
              <span>${this.nameOf(i)}</span><span class="num">${H.money("description"in i?D3(i,e.month):i.amount)}</span>
              <span class="soft small">${[p.find(A=>A.id===i.person_id)?.name,"description"in i?"":H.day(_(i.date)),i.payment_method_id?this.name(i.payment_method_id):""].filter(Boolean).join(" · ")}</span></label></li>`)}</ul>`:o`<p class="soft">${C(this.bookings?"payment.all_booked":"payment.all_done")}</p>`}
      <div class="assign"><button type="button" class="btn btn--primary" ?disabled=${this.busy||!V||!M} @click=${this.assign}>${C("payment.assign_n",{n:M})}</button></div>`}render(){let{t:C,store:H,format:V}=this,e=H.data;if(!e.payment_methods.length)return o`<section class="card"><p>${C("payment.start")}</p></section>`;let{accounts:t,assigned:M,unassigned:a}=N3(e,H.month),n=this.assignable(!0,"",!1).length+this.assignable(!0,"",!0).length,p=V.month(H.month);return o`<div class="stack">
      ${n?o`<section class="card missing"><span>${n===1?C("accounts.missing_one"):C("accounts.missing",{n})}</span>
            <button type="button" class="btn btn--small" @click=${this.startAssigning}>${C("accounts.assign")}</button></section>`:m}
      ${t.map(i=>this.account(i))}
      ${t.length?o`<div class="sums">
            <p class="total"><span>${C("accounts.assigned",{month:p})}</span><span class="num">${V.money(M)}</span></p>
            ${Math.abs(a)>.005?o`<p class="line soft"><span>${C("payment.none")}</span><span class="num">${V.money(a)}</span></p>
                  <p class="total"><span>${C("table.expenses")}</span><span class="num">${V.money(M+a)}</span></p>`:m}
            ${e.household.mode==="accrual"&&t.some(i=>i.groups.some(A=>A.items.some(d=>"interval_months"in d.entry)))?o`<p class="soft small">${C("accounts.periodic")}</p>`:m}
          </div>`:n?m:o`<section class="card"><p class="soft">${C("accounts.empty",{month:p})}</p></section>`}
      ${n?m:o`<button type="button" class="btn btn--quiet" @click=${this.startAssigning}>${C("payment.assign")}</button>`}
    </div>
    ${this.open?o`<fb-sheet .heading=${C("payment.assign")} .closeLabel=${C("common.close")} @closed=${()=>this.open=!1}>${this.assigning()}</fb-sheet>`:m}`}};Y.styles=[S,c`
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
    `],l([x()],Y.prototype,"open",2),l([x()],Y.prototype,"bookings",2),l([x()],Y.prototype,"target",2),l([x()],Y.prototype,"picked",2),l([x()],Y.prototype,"onlyOpen",2),l([x()],Y.prototype,"person",2),l([x()],Y.prototype,"busy",2),l([x()],Y.prototype,"last",2);var W2=240,T5=10,w0=24,B1=56,$0=2,z2=(r,L,C,H,V)=>{let e=V?Math.min(4,H,C/2):0;return`M${r} ${L+H}V${L+e}q0 ${-e} ${e} ${-e}h${C-2*e}q${e} 0 ${e} ${e}V${L+H}z`},M1=class extends E{constructor(){super(...arguments);this.months=[];this.month="";this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(260,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect(),V=(H.width-B1)/12;this.active=Math.min(11,Math.max(0,Math.floor((C.clientX-H.left-B1)/V)))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(11,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){return this.active>=0?this.active:Math.max(0,this.months.findIndex(C=>C.key===this.month))}render(){let{t:C,format:H,months:V,width:e,shown:t}=this,M=V.some(v=>v.income!==null),a=Math.max(...V.map(v=>Math.max(T2(v),v.income??0))),n=N1(a),p=n.at(-1)||1,i=W2-T5-w0,A=v=>T5+i*(1-v/p),d=(e-B1)/12,s=Math.min(24,d*.62),k=v=>B1+d*(v+.5),F=O(new Date),h=v5.filter(v=>V.some(u=>u[v])),P=V.map((v,u)=>{let z=h.filter(e1=>v[e1]>0),N=0;return z.map((e1,p1)=>{let j=A(N);N+=v[e1];let S1=Math.max(1,j-A(N)-(p1<z.length-1?$0:0));return I`<path class=${v.key>F?`${e1} ahead`:e1} d=${z2(k(u)-s/2,j-S1,s,S1,p1===z.length-1)}></path>`})}),f=V.flatMap((v,u)=>v.income?[`${k(u)},${A(v.income)}`]:[]).join(" ");return o`
      <svg viewBox="0 0 ${e} ${W2}" height=${W2} tabindex="0" role="img" aria-label=${C("stats.year_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${v=>v.pointerType==="mouse"&&(this.active=-1)}>
        <rect class="band" x=${B1+d*t} y=${T5} width=${d} height=${i} rx="4"></rect>
        ${n.map(v=>I`<line class="rule" x1=${B1} x2=${e} y1=${A(v)} y2=${A(v)}></line>
          <text x=${B1-8} y=${A(v)+4} text-anchor="end">${H.axis(v,p)}</text>`)}
        ${P}
        ${M?I`<polyline class="line" points=${f}></polyline>
              ${V[t].income?I`<circle class="dot" cx=${k(t)} cy=${A(V[t].income)} r="5"></circle>`:m}`:m}
        ${V.map((v,u)=>I`<text class=${u===t?"on":""} x=${k(u)} y=${W2-6} text-anchor="middle">${d<34?H.shortMonth(v.key).slice(0,1):H.shortMonth(v.key)}</text>`)}
      </svg>
      ${this.legend(h,M,V[t])}
    `}legend(C,H,V){let{t:e,format:t,months:M}=this,a=O3(M,O(new Date)),n=a.at(-1).key,p=a.length>1||n!==V.key,i=a.filter(d=>!d.income).length,A=(d,s,k="",F=!0)=>{let h=P=>o`<td class="num ${P!==null&&P<-.005?"minus":""}">${P===null?"–":t.money(P)}</td>`;return o`<tr class=${k}><th scope="row">${d}</th>${h(s(V))}${p?h(F?a.reduce((P,f)=>P+(s(f)??0),0):null):m}</tr>`};return o`<table>
      <thead><tr><th></th><th scope="col">${t.shortMonth(V.key)}</th>${p?o`<th scope="col">${a.length===M.length?V.key.slice(0,4):e("stats.until",{month:t.shortMonth(n)})}</th>`:m}</tr></thead>
      <tbody>
        ${H?A(o`<i class="key key--line"></i>${e("table.income")}`,d=>d.income??0):m}
        ${C.map(d=>A(o`<i class="key ${d}"></i>${e(`stats.${d}`)}`,s=>s[d]))}
        ${A(e("table.expenses"),T2,"sum")}
        ${H?A(e("table.budget"),d=>d.income?d.income-T2(d):null,"sum",!i):m}
      </tbody>
    </table>
    ${H&&i&&p?o`<p class="soft small">${e("stats.gaps")}</p>`:m}
    ${a.length<M.length?o`<p class="soft small">${e("stats.ahead")}</p>`:m}`}};M1.styles=[S,c`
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
    `],l([Z({attribute:!1})],M1.prototype,"months",2),l([Z({attribute:!1})],M1.prototype,"t",2),l([Z({attribute:!1})],M1.prototype,"format",2),l([Z()],M1.prototype,"month",2),l([x()],M1.prototype,"active",2),l([x()],M1.prototype,"width",2);var U2=190,_5=10,P0=24,W1=48,W3=2,a1=class extends E{constructor(){super(...arguments);this.months=[];this.year="";this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width))}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}render(){let{t:C,format:H,width:V}=this,e=l3(this.months);if(!e.length)return m;let t=(this.months.find(f=>f.forecast)??this.months.at(-1)).key.slice(0,4),M=f=>e.findIndex(v=>v.year===f),a=Math.max(0,M(this.year)>=0?M(this.year):M(t)),n=f=>this.year=e[Math.min(e.length-1,Math.max(0,f))].year,p=N1(Math.max(...e.map(f=>f.repaid+f.interest)),3),i=p.at(-1)||1,A=U2-_5-P0,d=f=>_5+A*(1-f/i),s=(V-W1)/e.length,k=Math.min(28,s*.62),F=Math.ceil(36/s),h=f=>{let v=f.currentTarget.getBoundingClientRect();n(Math.floor((f.clientX-v.left-W1)/s))},P=f=>{let v={ArrowLeft:-1,ArrowRight:1}[f.key];v&&(f.preventDefault(),n(a+v))};return o`
      <svg viewBox="0 0 ${V} ${U2}" height=${U2} tabindex="0" role="img" aria-label=${C("loan.plan_label")} @click=${h} @keydown=${P}>
        <rect class="band" x=${W1+s*a} y=${_5} width=${s} height=${A} rx="4"></rect>
        ${p.map(f=>I`<line class="rule" x1=${W1} x2=${V} y1=${d(f)} y2=${d(f)}></line>
          <text x=${W1-8} y=${d(f)+4} text-anchor="end">${H.axis(f,i)}</text>`)}
        ${e.map((f,v)=>{let u=W1+s*(v+.5),z=u-k/2,N=d(f.repaid),e1=d(f.repaid+f.interest),p1=f.repaid>0&&f.interest>0,j=S1=>Math.max(1,S1);return I`${f.repaid>0?I`<path class="repaid" d=${z2(z,N+(p1?W3:0),k,j(d(0)-N-(p1?W3:0)),!p1)}></path>`:m}
            ${f.interest>0?I`<path class="interest" d=${z2(z,N-j(N-e1),k,j(N-e1),!0)}></path>`:m}
            ${v===a||v%F===0&&Math.abs(v-a)>=F?I`<text class=${v===a?"on":""} x=${Math.min(u,V-14)} y=${U2-6} text-anchor="middle">${f.year}</text>`:m}`})}
      </svg>
      ${this.table(e[a])}`}table(C){let{t:H,format:V}=this,e=t=>[t.repaid+t.interest,t.repaid,t.interest,t.balance].map(M=>o`<td class="num">${V.decimal(M)}</td>`);return o`<table aria-live="polite">
      <thead><tr><th scope="col">${C.year}</th><th scope="col">${H("loan.paid")}</th>
        <th scope="col"><i class="key repaid"></i>${H("loan.repayment")}</th><th scope="col"><i class="key interest"></i>${H("loan.interest_paid")}</th><th scope="col">${H("loan.balance")}</th></tr></thead>
      <tbody>
        ${C.months.map(t=>o`<tr><th scope="row">${V.shortMonth(t.key)}</th>${e(t)}</tr>
            ${t.extra||t.drawn?o`<tr class="note soft"><td colspan="5">${[t.extra?`${H("loan.extra")} ${V.money(t.extra)}`:"",t.drawn?`${H("loan.draw")} ${V.money(t.drawn)}`:""].filter(Boolean).join(" · ")}</td></tr>`:m}`)}
        <tr class="sum"><th scope="row">${H("loan.together")}</th>${e(C)}</tr>
      </tbody>
    </table>`}};a1.styles=[S,c`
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
    `],l([Z({attribute:!1})],a1.prototype,"months",2),l([Z({attribute:!1})],a1.prototype,"t",2),l([Z({attribute:!1})],a1.prototype,"format",2),l([x()],a1.prototype,"year",2),l([x()],a1.prototype,"width",2);var z3={fixed:"expenses.fixed",variable:"expenses.variable",accounts:"accounts.title",loans:"loan.title"},U3={description:"field.description",amount:"field.amount",category:"field.category",due:"field.due_date"},z1={monthly_expenses:"expenses.monthly",periodic_expenses:"expenses.periodic"},B0=60,R5={type:"",search:"",person:"",kind:"",category:"",status:"active",method:""},U1=r=>"interval_months"in r,G3=r=>U1(r)?"periodic_expenses":"monthly_expenses",Q3=(r,L)=>D(r,L)/(U1(r)?r.interval_months:1),n1=class extends b{constructor(){super(...arguments);this.segment="fixed";this.filter=R5;this.sort="description";this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close()}willUpdate(C){if(!C.has("preset")||!this.preset)return;let{segment:H,category:V}=this.preset;this.segment=H==="variable_expenses"?"variable":"fixed",this.filter={...R5,type:H==="variable_expenses"?"":H,category:V}}categoryName(C){return this.store.data.expense_categories.find(H=>H.id===C)?.name??"—"}person(C){let H=this.store.data.people.find(V=>V.id===C);return o`<span class="person" style="--person:${U(H?.color??0)}">${H?.name??"—"}</span>`}paid(C){let{method:H}=this.filter,V=this.store.data.payment_methods;return H?H==="-"?!u1(V,C.payment_method_id).length:F3(V,C,H):!0}fits(C){let H=this.filter,V="description"in C?C.description:`${C.place??""} ${C.note??""}`;return(!H.person||C.person_id===H.person)&&(!H.kind||C.kind===H.kind)&&(!H.category||C.category_id===H.category)&&this.paid(C)&&`${V} ${this.categoryName(C.category_id)}`.toLocaleLowerCase().includes(H.search.trim().toLocaleLowerCase())}contracts(C){let H=new Date,V={description:(e,t)=>e.description.localeCompare(t.description),amount:(e,t)=>D(t,this.store.month)-D(e,this.store.month),category:(e,t)=>this.categoryName(e.category_id).localeCompare(this.categoryName(t.category_id)),due:(e,t)=>U1(e)&&U1(t)?v1(e,H).getTime()-v1(t,H).getTime():0};return this.store.data[C].filter(e=>this.fits(e)&&(this.filter.status==="all"||D1(e,this.store.month)===this.filter.status||this.filter.status==="active"&&!!q(e,this.store.month))).sort((e,t)=>V[this.sort](e,t)||V.description(e,t))}tools(C){let{t:H,filter:V}=this,e=this.store.data,t=C==="fixed",M=[t&&V.type,V.person,V.kind,V.category,t&&V.status!=="active",V.method].filter(Boolean).length,a=(i,A,d)=>o`<label class="field small">${H(i)}
      <select class="input" @change=${s=>this.filter={...V,[A]:s.target.value}}>
        ${d.map(([s,k])=>o`<option value=${s} .selected=${s===V[A]}>${k}</option>`)}
      </select>
    </label>`,n=["",H("common.all")],p=[...e.expense_categories].sort((i,A)=>i.name.localeCompare(A.name));return o`
      <div class="tools">
        <input class="input" type="search" aria-label=${H("expenses.search")} placeholder=${H("expenses.search")}
          .value=${V.search} @input=${i=>this.filter={...V,search:i.target.value}} />
        ${t?o`<button type="button" class="btn" @click=${()=>this.open={sheet:"new"}}>${y(r1)}${H("contract.new")}</button>`:m}
      </div>
      <details>
        <summary>${M?H("expenses.filter_active",{n:M}):H("expenses.filter")}</summary>
        <div class="fields">
          ${t?a("expenses.type","type",[n,...Object.keys(z1).map(i=>[i,H(z1[i])])]):m}
          ${a("field.contract_payer","person",[n,...e.people.map(i=>[i.id,i.name])])}
          ${a("field.kind","kind",[n,["shared",H("kind.shared")],["own",H("kind.own")]])}
          ${a("field.category","category",[n,...p.map(i=>[i.id,i.name])])}
          ${e.payment_methods.length?a("payment.field","method",[n,...[...e.payment_methods].sort((i,A)=>i.name.localeCompare(A.name)).map(i=>[i.id,i.name]),["-",H("payment.none")]]):m}
          ${t?o`${a("expenses.status","status",[["active",H("expenses.active")],["ended",H("expenses.ended")],["planned",H("expenses.planned")],["all",H("common.all")]])}
                <label class="field small">${H("expenses.sort")}
                  <select class="input" @change=${i=>this.sort=i.target.value}>
                    ${Object.keys(U3).map(i=>o`<option value=${i} .selected=${i===this.sort}>${H(U3[i])}</option>`)}
                  </select>
                </label>`:m}
        </div>
        ${M?o`<button type="button" class="btn btn--small btn--quiet" @click=${()=>this.filter=R5}>${H("expenses.reset")}</button>`:m}
      </details>
    `}contractRow(C){let{t:H,format:V}=this,e=new Date,t=D1(C,this.store.month)==="active"?r2(C,e):null,M=q(C,this.store.month),a=C.changes.find(n=>n.from.slice(0,7)>this.store.month&&!e2(C,n.from.slice(0,7)));return o`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.show(C)}>
        <span class="row__title">${C.description}</span>
        <span class="row__amount num">${V.money(D(C,this.store.month))}</span>
        <span class="meta soft small">
          ${M?o`<strong>${H(M<0?"special.refund_in":"special.in",{amount:V.money(Math.abs(M))})}</strong>`:m}
          ${this.person(C.person_id)}${C.kind==="own"?o`<span>${H("kind.own")}</span>`:m}
          ${this.sort==="category"?o`<span>${this.categoryName(C.category_id)}</span>`:m}
          ${U1(C)?o`<span>${H(o2(C.interval_months),{n:C.interval_months})}, ${H("contract.due",{date:V.day(v1(C,e))})}</span>`:m}
          ${C.valid_from&&D1(C,this.store.month)==="planned"?o`<span>${H("contract.from",{date:V.day(_(C.valid_from))})}</span>`:m}
          ${a?o`<span>${H("price.next",{month:V.month(a.from.slice(0,7)),amount:V.money(a.amount)})}</span>`:m}
          ${C.valid_until?o`<span>${H("contract.until",{date:V.day(_(C.valid_until))})}</span>`:m}
          ${t&&t.deadline>=e&&b2(t.deadline,e)<=B0?o`<span>${H("contract.cancel_by",{date:V.day(t.deadline)})}</span>`:m}
        </span>
        ${U1(C)?o`<span class="meta--right soft small num">${H("common.per_month",{amount:V.money(Q3(C,this.store.month))})}</span>`:m}
      </button>
    </li>`}contractLists(){let{t:C,format:H,filter:V,store:e}=this,t=Object.keys(z1).filter(i=>!V.type||V.type===i),M=t.map(i=>({type:i,rows:this.contracts(i)})).filter(({rows:i})=>i.length);if(!M.length)return o`<section class="card list">${this.empty(t.some(i=>e.data[i].length>0))}</section>`;let a=M.flatMap(({rows:i})=>i),n=i=>i.reduce((A,d)=>A+(D1(d,e.month)==="active"||V.status!=="active"?Q3(d,e.month):0),0),p=a.reduce((i,A)=>i+q(A,e.month),0);return o`${M.map(({type:i,rows:A})=>o`<section class="card list">
          <p class="day"><span>${C(z1[i])}</span><span class="num">${i==="monthly_expenses"?H.money(n(A)):C("common.per_month",{amount:H.money(n(A))})}</span></p>
          <ul>${A.map(d=>this.contractRow(d))}</ul>
        </section>`)}
      <div class="sums">
        <p class="total"><span>${C("expenses.sum_month")}</span><span class="num">${H.money(n(a))}</span></p>
        ${p?o`<p class="total"><span>${C("special.sum",{month:H.month(e.month)})}</span><span class="num">${H.money(p)}</span></p>`:m}
      </div>`}bookingList(){let{t:C,format:H,store:V}=this,e=V.data.variable_expenses.filter(M=>M.date.startsWith(V.month)),t=e.filter(M=>this.fits(M)).sort(E1);return o`<section class="card list">
      ${t.length?o`${d3(t).map(M=>o`<p class="day"><span>${H.weekday(_(M.date))}</span><span class="num">${H.money(M.sum)}</span></p>
                <ul>${M.items.map(a=>this.bookingRow(a))}</ul>`)}
            <p class="total"><span>${C("expenses.sum")}</span><span class="num">${H.money(t.reduce((M,a)=>M+a.amount,0))}</span></p>`:e.length?this.empty(!0):o`<p class="empty soft">${C("booking.none")}</p>`}
    </section>`}bookingRow(C){let{t:H,format:V}=this,e=this.categoryName(C.category_id);return o`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"booking",entry:C}}>
        <span class="row__title">${e}</span><span class="row__amount num">${V.money(C.amount)}</span>
        <span class="meta soft small">${this.person(C.person_id)}${C.kind==="own"?o`<span>${H("kind.own")}</span>`:m}${C.place?o`<span>${C.place}</span>`:m}${C.note?o`<span>${C.note}</span>`:m}</span>
      </button>
    </li>`}empty(C){return o`<p class="empty soft">${this.t(C?"expenses.no_match":"expenses.empty")}</p>`}show(C){this.open={sheet:"contract",type:G3(C),entry:C}}choice(){let{t:C}=this;return Object.keys(z1).map(H=>o`<div class="choice">
        <button type="button" class="btn" @click=${()=>this.open={sheet:"contract",type:H}}>${C(z1[H])}</button>
        <p class="soft">${C(H==="monthly_expenses"?"expenses.monthly_help":"expenses.periodic_help")}</p>
      </div>`)}editBooking(C){let{t:H,store:V}=this,e=async()=>{let t=`${this.categoryName(C.category_id)} · ${this.format.money(C.amount)}`;await V.remove("variable_expenses",C,H("booking.deleted",{text:t}))&&this.closeSheet()};return o`<fb-booking-form .entry=${C} .store=${V} .t=${H} .format=${this.format} @done=${this.closeSheet}></fb-booking-form>
      ${C?o`<button type="button" class="btn btn--quiet" @click=${e}>${y(x1)}${H("booking.delete")}</button>`:m}`}sheet(){let{t:C,open:H}=this;if(!H)return m;let V=H.sheet==="contract"?H.type:H.sheet==="remove"||H.sheet==="specials"?G3(H.entry):"monthly_expenses",e=H.sheet==="new"?C("contract.new_title"):H.sheet==="remove"?C("contract.remove_title",{name:H.entry.description}):H.sheet==="specials"?`${C("special.title")}: ${H.entry.description}`:H.sheet==="booking"?C(H.entry?"booking.edit":"booking.new"):C(H.entry?"contract.edit":V==="monthly_expenses"?"contract.new_monthly":"contract.new_periodic");return o`<fb-sheet .heading=${e} .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
      ${H.sheet==="new"?this.choice():H.sheet==="contract"?o`<fb-contract-form .type=${V} .entry=${H.entry} .store=${this.store} .t=${C} .format=${this.format}
            @done=${this.closeSheet} @specials=${()=>this.open={sheet:"specials",entry:H.entry}} @remove=${()=>this.open={sheet:"remove",entry:H.entry}}></fb-contract-form>`:H.sheet==="booking"?this.editBooking(H.entry):H.sheet==="specials"?o`<fb-specials-editor .type=${V} .contractId=${H.entry.id} .store=${this.store} .t=${C} .format=${this.format}></fb-specials-editor>`:this.removal(V,H.entry)}
    </fb-sheet>`}removal(C,H){let{t:V,store:e,format:t}=this,M=async()=>{let{created_at:p,...i}=H,A=s=>C==="periodic_expenses"?e.save(C,{...i,valid_until:s}):e.save(C,{...i,valid_until:s}),d={text:V("contract.ended",{name:H.description}),undo:()=>A(H.valid_until)};await e.attempt(()=>A(V2(e.month)),d)&&this.closeSheet()},a=async()=>{let p=V("booking.deleted",{text:H.description});await e.remove(C,H,p)&&this.closeSheet()},n=D1(H,e.month)==="active"&&(!H.valid_until||H.valid_until>V2(e.month));return o`
      ${n?o`<div class="choice">
            <button type="button" class="btn btn--primary" @click=${M}>${V("contract.end",{month:t.month(e.month)})}</button>
            <p class="soft">${V("contract.end_help")}</p>
          </div>`:m}
      <div class="choice">
        <button type="button" class="btn btn--danger" @click=${a}>${V("contract.delete")}</button>
        <p class="soft">${V("contract.delete_help")}</p>
      </div>
    `}render(){let{t:C,store:H,format:V}=this,e=H.data.household.variable_enabled,t=this.segment==="variable"&&!e?"fixed":this.segment;return o`<div class="stack">
      <div class="segments" role="group" aria-label=${C("expenses.segments")}>
        ${Object.keys(z3).filter(M=>e||M!=="variable").map(M=>o`<button type="button" aria-pressed=${M===t?"true":"false"} @click=${()=>this.segment=M}>${C(z3[M])}</button>`)}
      </div>
      ${t==="loans"?o`<fb-loans-view .store=${H} .t=${C} .format=${V}></fb-loans-view>`:t==="accounts"?o`<fb-accounts-view .store=${H} .t=${C} .format=${V}
              @booking=${M=>this.open={sheet:"booking",entry:M.detail}} @contract=${M=>this.show(M.detail)}></fb-accounts-view>`:o`<div>${this.tools(t)}</div>
              ${t==="variable"?this.bookingList():this.contractLists()}`}
      ${this.sheet()}
    </div>`}};n1.styles=[S,c`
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
    `],l([Z({attribute:!1})],n1.prototype,"preset",2),l([x()],n1.prototype,"segment",2),l([x()],n1.prototype,"filter",2),l([x()],n1.prototype,"sort",2),l([x()],n1.prototype,"open",2);var T0={"tab.overview":"Übersicht","nav.label":"Bereiche","special.title":"Sonderzahlungen","special.included":"mit Sonderzahlung","special.help":"Nachzahlungen, Strafen oder Erstattungen zu diesem Vertrag. Sie zählen nur in ihrem Monat, mit Kategorie und Zahler des Vertrags, auch wenn er schon beendet ist.","special.cost":"Nachzahlung oder Strafe","special.refund":"Erstattung","special.add":"Eintragen","special.note_example":"z. B. Nachzahlung 2026","special.in":"+ Sonderzahlung {amount}","special.refund_in":"− Erstattung {amount}","special.sum":"Sonderzahlungen {month}","csv.specials":"Sonderzahlungen","csv.file_specials":"sonderzahlungen","limit.title":"Monatslimits","limit.field":"Limit pro Monat","limit.none":"kein Limit","limit.help":"Zählt alles in dieser Kategorie, gemeinsame und eigene Ausgaben, Verträge eingeschlossen.","limit.left":"noch {amount}","limit.over":"{amount} über dem Limit","limit.of":"{spent} von {limit}","limit.after":"danach noch {amount}","limit.after_over":"danach {amount} darüber","limit.limit":"Limit {amount}","limit.days":"Noch {n} Tage in diesem Monat","limit.last_day":"Letzter Tag des Monats","card.show_limits":"Monatslimits anzeigen","loan.title":"Kredite","loan.new":"Kredit erfassen","loan.edit":"Kredit bearbeiten","loan.empty_title":"Restschuld im Blick","loan.empty":"Erfasse zu einer monatlichen Rate Restschuld und Zins. Dann siehst du, ob die Schulden sinken und wann der Kredit abbezahlt ist.","loan.no_contract":"Lege die Rate zuerst als monatliche Ausgabe an. Danach kannst du sie hier als Kredit erfassen.","loan.contract":"Welche monatliche Ausgabe ist die Rate?","loan.contract_help":"Die Rate zählt weiter genau einmal als Ausgabe.","loan.type":"Art","loan.installment":"Ratenkredit","loan.credit_line":"Rahmenkredit","loan.balance":"Restschuld","loan.first_balance":"Restschuld zu Beginn","loan.as_of":"Stand vom","loan.balance_help":"Am besten vom letzten Kontoauszug. Eine Rate vom selben Tag ist darin schon enthalten. Bei einem neuen Kredit: Auszahlungsbetrag und Tag der Auszahlung.","loan.rate":"Sollzins pro Jahr in %","loan.rate_from":"Neuer Zinssatz gilt ab","loan.rate_always":"von Anfang an (Korrektur)","loan.payment_day":"Rate wird abgebucht am","loan.plan":"Tilgungsplan","loan.plan_help":"Jahr antippen für die einzelnen Monate. Beträge in Euro.","loan.plan_label":"Tilgung und Zinsen je Jahr. Mit den Pfeiltasten das Jahr wählen.","loan.paid":"Gezahlt","loan.charge":"Abbuchung","loan.charge_total":"Ein fester Betrag, Zinsen sind darin enthalten","loan.charge_percent":"Tilgung in % der Schuld, Zinsen extra","loan.charge_fixed":"Feste Tilgung, Zinsen extra","loan.charge_help":"Die App berechnet Tilgung und Zinsen ab dem Stichtag jeden Monat selbst. Der Betrag der Ausgabe wird dadurch ersetzt.","loan.percent":"Tilgung in %","loan.minimum":"Mindestens","loan.fixed":"Tilgung im Monat","loan.next_payment":"Nächste Abbuchung: {month}","loan.repayment":"Tilgung","loan.together":"Zusammen","contract.calculated":"Der Betrag ergibt sich aus Tilgung und Zinsen des Kredits. Ändern kannst du ihn unter Kredite.","loan.limit":"Kreditrahmen","loan.final_payment":"letzte Rate {amount}","loan.from":"Erste Rate am","loan.until":"Letzte Rate laut Vertrag","loan.until_help":"Die erste Rate ist bei einem neuen Kredit wichtig, sonst kommen Zinsen für die Zeit vor der Auszahlung dazu. Die letzte kann leer bleiben, dann läuft er, bis er abbezahlt ist. Beide sind „Läuft seit“ und „Läuft bis“ der Ausgabe.","loan.total":"Restschuld gesamt","loan.last_year":"in den letzten 12 Monaten","loan.since":"seit {date}","loan.rose":"{amount} mehr","loan.fell":"{amount} weniger","loan.unchanged":"Unverändert","loan.repaid":"Getilgt","loan.drawn":"Neu abgerufen","loan.opened":"Neu aufgenommen","loan.adjusted":"Abgleich mit der Bank","loan.change":"Veränderung der Schuld","loan.interest_paid":"Zinsen","loan.drawn_all":"{drawn} abgerufen, {repaid} getilgt: Die Tilgung wurde vollständig wieder abgerufen.","loan.drawn_part":"{drawn} abgerufen, {repaid} getilgt","loan.instalment":"Rate {amount}","loan.available":"{amount} frei","loan.paid_off":"Abbezahlt im {month}","loan.paid_off_line":"Ohne neue Abrufe abbezahlt im {month}","loan.done":"Abbezahlt","loan.residual":"Am Vertragsende ({month}) bleiben {amount} offen","loan.endless":"Die Rate deckt die Zinsen nicht, die Schuld sinkt nie","loan.interest_ahead":"Bis zum Ende fallen noch etwa {amount} Zinsen an.","loan.forecast":"erwartet","loan.chart_label":"Restschuld nach Monaten, gestrichelt ist die Erwartung. Mit den Pfeiltasten den Monat wählen.","loan.draw":"Abruf","loan.extra":"Sondertilgung","loan.add_draw":"Abruf eintragen","loan.add_extra":"Sondertilgung","loan.add_balance":"Mit Bank abgleichen","loan.draw_help":"Geld, das du aus dem Rahmen auf dein Konto geholt hast. Es erhöht die Schuld und zählt nicht als Einnahme.","loan.extra_help":"Senkt nur die Schuld. Soll sie auch als Ausgabe zählen, trage sie zusätzlich als Sonderzahlung am Vertrag ein.","loan.bookings":"Buchungen","loan.estimate":"Zwischen zwei Abgleichen ist die Restschuld berechnet. Gleiche sie ab und zu mit dem Kontoauszug ab.","loan.stop":"Nicht mehr als Kredit führen","loan.stop_help":"Restschuld, Zins und Kreditbuchungen von „{name}“ werden gelöscht. Die monatliche Ausgabe bleibt.","loan.stopped":"Kein Kredit mehr: {name}","price.question":"Ab wann gilt der neue Betrag?","price.from":"Neuer Betrag ab","price.from_help":"Frühere Monate behalten den bisherigen Betrag.","price.correct":"Nur eine Korrektur","price.correct_all":"Gilt auch rückwirkend, vergangene Monate rechnen sich neu.","price.correct_since":"Ersetzt den Betrag, der seit {month} gilt.","price.history":"Betragsverlauf","price.first":"Anfangs","price.since":"ab {month}","price.remove":"Änderung ab {month} entfernen","price.next":"ab {month}: {amount}","price.past":"Frühere Preisänderung nachtragen","price.past_help":"Ab {month} gilt {amount}. Trage ein, was davor galt.","price.before":"Betrag davor","price.changed_in":"Geändert ab","price.take_over":"In den Verlauf übernehmen","csv.payment":"Bezahlt über","csv.changes":"Betragsverlauf","booking.more":"Weitere Angaben","card.name":"Budget: Schnell buchen","card.description":"Einkäufe direkt im Dashboard buchen. Für nicht freigegebene Benutzer unsichtbar.","card.title":"Titel","card.show_settlement":"Ausgleich des Monats anzeigen","card.off":"Variable Ausgaben sind ausgeschaltet. Einschalten lassen sie sich im Budget unter Einstellungen.","card.not_set_up":"Das Budget ist noch nicht eingerichtet.","card.open":"Budget öffnen","remind.title":"Hinweise auf Kündigungsfristen","remind.text":"Eine Nachricht aufs Handy, wenn ein Vertrag bald gekündigt werden muss, und eine letzte Erinnerung drei Tage vorher. Jeweils gegen 9 Uhr, ohne Beträge.","remind.recipients":"Wer bekommt sie?","remind.none":"Es gibt noch kein Handy mit der Home-Assistant-App.","remind.days":"Wie lange vorher?","remind.test":"Testnachricht senden","remind.sent":"Testnachricht gesendet.","tab.stats":"Analysen","tab.settings":"Einstellungen","stats.categories":"Ausgaben nach Kategorie, {month}","stats.places":"Variable Ausgaben nach Ort, {month}","stats.year":"Einnahmen und Ausgaben {year}","stats.year_filtered":"Ausgaben der Auswahl {year}","stats.year_label":"Jahresverlauf nach Monaten. Mit den Pfeiltasten den Monat wählen, die Werte stehen in der Tabelle darunter.","stats.until":"bis {month}","stats.gaps":"Es fehlen noch Einnahmen, deshalb steht kein verbleibendes Budget für das Jahr da.","stats.ahead":"Blasse Monate sind eine Vorschau auf die laufenden Verträge und zählen nicht zur Jahressumme.","stats.monthly":"Monatlich","stats.periodic":"Periodisch","stats.variable":"Variabel","stats.savings":"Sparen","stats.share":"{percent} der Ausgaben","stats.share_variable":"{percent} der variablen Ausgaben","stats.average":"Ø 3 Monate {amount}","stats.show_entries":"Einträge anzeigen","stats.no_place":"Ohne Angabe","stats.other_places":"Weitere Orte","stats.accrual_note":"Periodische Ausgaben zählen hier mit ihrem Monatsanteil, damit sich die Monate vergleichen lassen.","stats.filter_note":"Einnahmen und Budget gelten nur für den ganzen Haushalt und sind deshalb ausgeblendet.","payment.title":"Zahlungswege","accounts.title":"Konten","accounts.direct":"Direkt","accounts.show":"Buchungen","accounts.missing":"{n} Ausgaben ohne Zahlungsweg","accounts.missing_one":"1 Ausgabe ohne Zahlungsweg","accounts.periodic":"Jahresbeiträge und Ähnliches zählen hier voll im Monat der Abbuchung, in der Übersicht nur mit ihrem Monatsanteil.","accounts.assign":"Zuordnen","accounts.assigned":"Zugeordnet im {month}","accounts.empty":"Im {month} ist noch nichts ausgegeben.","payment.new":"Neuer Zahlungsweg","payment.field":"Bezahlt über","payment.none":"Ohne Zahlungsweg","payment.via":"über {name}","payment.via_field":"Wird abgebucht über","payment.direct":"Nichts weiter, zum Beispiel ein Konto","payment.via_help":"Eine Kreditkarte wird vom Girokonto abgebucht, PayPal vielleicht von der Karte. Unter Konten steht dann alles beim Girokonto.","payment.owner":"Gehört","payment.settings_help":"Trage die Kartenabrechnung oder abgehobenes Bargeld selbst nicht als Ausgabe ein, sonst zählt alles doppelt.","payment.examples":"Übliche anlegen","payment.start":"Lege in den Einstellungen an, worüber ihr zahlt. Dann siehst du hier, was über welches Konto und welche Karte läuft.","payment.contracts":"{n} Ausgaben","payment.contract":"1 Ausgabe","payment.assign":"Mehrere zuordnen","payment.assign_n":"{n} zuordnen","payment.assigned":"{n} zugeordnet: {name}","payment.only_open":"Nur ohne Zuordnung","payment.pick_all":"Alle auswählen","payment.pick_none":"Auswahl aufheben","payment.all_booked":"In diesem Monat ist nichts mehr zuzuordnen.","payment.all_done":"Alle laufenden Ausgaben sind zugeordnet.","master.expense_categories":"Ausgaben-Kategorien","master.new_person":"Neue Person","master.new_category":"Neue Kategorie","master.edit":"Bearbeiten","master.name":"Name","master.savings":"Rücklage","master.is_savings":"Rücklage oder Sparen","master.savings_help":"Rücklagen stehen in der Zeile „Sparen“ und zählen nicht zu den gemeinsamen Kosten.","master.entries":"{n} Einträge","master.delete":"Löschen","master.delete_title":"„{name}“ löschen","master.move":"{n} Einträge verschieben nach","master.choose":"Bitte wählen …","master.unused":"Wird von keinem Eintrag verwendet.","master.income_lost":"Dazu gehören {n} Einnahmen. Sie werden mit gelöscht, vergangene Monate rechnen sich dadurch neu.","master.person_in_use":"Dieser Person sind noch {n} Ausgaben zugeordnet. Ordne sie zuerst jemand anderem zu oder lösche sie.","master.last":"Mindestens ein Eintrag muss bleiben.","settings.household":"Haushalt","settings.mode":"Rechenweise für periodische Ausgaben","settings.accrual":"Rückstellung","settings.accrual_help":"Jeden Monat anteilig. Im Fälligkeitsmonat ist das Geld schon zurückgelegt.","settings.cash":"Kassensicht","settings.cash_help":"Der volle Betrag im Fälligkeitsmonat.","settings.variable":"Variable Ausgaben erfassen","settings.variable_help":"Einzelne Einkäufe buchen und getrennt abrechnen. Ausschalten löscht nichts, die Buchungen zählen nur nicht mehr mit.","csv.title":"Tabellen (CSV)","csv.text":"Zum Öffnen in Excel oder Numbers.","csv.german":"1","csv.expenses":"Verträge","csv.bookings":"Buchungen","csv.income":"Einnahmen","csv.file_expenses":"vertraege","csv.file_bookings":"buchungen","csv.file_income":"einnahmen","csv.month":"Monat","csv.person":"Wer","csv.category":"Kategorie","csv.amount":"Betrag","csv.date":"Datum","csv.place":"Wo","csv.kind":"Typ","csv.note":"Notiz","csv.type":"Art","csv.description":"Bezeichnung","csv.interval":"Turnus (Monate)","csv.due":"Nächste Fälligkeit","csv.per_month":"Je Monat","csv.valid_from":"Läuft seit","csv.valid_until":"Läuft bis","csv.notice":"Kündigungsfrist (Tage)","csv.renewal":"Verlängerung","csv.monthly":"Monatlich","csv.periodic":"Periodisch","tab.expenses":"Ausgaben","tab.income":"Einnahmen","common.close":"Schließen","common.cancel":"Abbrechen","common.save":"Speichern","common.undo":"Rückgängig","common.all":"Alle","common.per_month":"{amount} / Monat","kind.shared":"Gemeinsam","kind.own":"Eigene","field.amount":"Betrag","field.date":"Datum","field.category":"Kategorie","field.place":"Wo","field.place_example":"Ort …","field.note":"Notiz","field.payer":"Wer hat bezahlt?","field.contract_payer":"Wer zahlt?","field.kind":"Typ","field.description":"Bezeichnung","field.interval":"Turnus","field.due_date":"Fällig am","field.valid_from":"Läuft seit","field.valid_until":"Läuft bis","field.notice_period":"Kündigungsfrist","field.renewal":"Verlängert sich am","field.none":"nicht hinterlegt","interval.1":"Monatlich","interval.2":"Zweimonatlich","interval.3":"Vierteljährlich","interval.6":"Halbjährlich","interval.12":"Jährlich","interval.24":"Zweijährlich","interval.n":"Alle {n} Monate","notice.days":"{n} Tage","booking.new":"Neue Buchung","booking.edit":"Buchung bearbeiten","booking.book":"Buchen","booking.book_more":"Buchen und weitere","booking.booked":"Gebucht: {text}","booking.deleted":"Gelöscht: {text}","booking.delete":"Löschen","booking.progress":"{name}: {amount} im {month}","booking.average":"Ø {amount}","booking.none":"Für diesen Monat ist noch nichts gebucht.","expenses.monthly":"Monatlich","expenses.fixed":"Fix","expenses.type":"Abstand","expenses.monthly_help":"Jeden Monat derselbe Betrag, zum Beispiel Miete oder Handyvertrag.","expenses.periodic_help":"Alle paar Monate oder einmal im Jahr, zum Beispiel Versicherung oder Vereinsbeitrag.","expenses.periodic":"Periodisch","expenses.variable":"Variabel","expenses.segments":"Art der Ausgaben","expenses.search":"Suchen …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Zeitraum","expenses.active":"Laufend","expenses.ended":"Beendet","expenses.planned":"Künftig","expenses.sort":"Sortieren","expenses.reset":"Zurücksetzen","expenses.sum_month":"Summe je Monat","expenses.sum":"Summe","expenses.empty":"Hier ist noch nichts erfasst.","expenses.no_match":"Kein Eintrag passt zur Auswahl.","contract.new_monthly":"Neue monatliche Ausgabe","contract.new_title":"Neue fixe Ausgabe","contract.new_periodic":"Neue periodische Ausgabe","contract.new":"Neu","contract.edit":"Ausgabe bearbeiten","contract.due":"fällig am {date}","contract.until":"läuft bis {date}","contract.from":"ab {date}","contract.cancel_by":"kündbar bis {date}","contract.validity_help":"Leer heißt unbegrenzt. „Läuft bis“ beendet einen gekündigten Vertrag, ohne dass vergangene Monate sich ändern.","contract.provision":"Rückstellung: {amount} pro Monat","contract.deadline":"Verlängert sich am {renewal}, Kündigung also bis {deadline}.","contract.no_renewal":"Für die Erinnerung fehlt noch der Verlängerungstermin.","contract.period_wrong":"Das Ende liegt vor dem Beginn.","contract.remove":"Beenden oder löschen …","contract.remove_title":"„{name}“ entfernen","contract.end":"Zum Ende {month} beenden","contract.end_help":"Zählt danach nicht mehr mit, bleibt aber in allen früheren Monaten erhalten. Meist die richtige Wahl.","contract.delete":"Endgültig löschen","contract.delete_help":"Verschwindet auch rückwirkend, vergangene Monate rechnen sich neu. Nur für Tippfehler und Doppeltes.","contract.ended":"Beendet: {name}","income.title":"Einnahmen {month}","income.year":"Übersicht {year}","income.carry":"Auf alle folgenden Monate {year} übertragen","income.carried":"Auf die folgenden Monate übertragen.","income.copy_text":"Für {year} ist noch nichts erfasst.","income.copy":"Werte aus {year} übernehmen","income.copied":"Werte übernommen.","income.help":"Beträge werden gespeichert, sobald du das Feld verlässt.","income.month":"Monat","income.no_categories":"Es gibt noch keine Einnahmen-Kategorie.","settle.mark":"Als erledigt vermerken","settle.unmark":"Vermerk lösen","settle.running":"Der Monat läuft noch, der Betrag kann sich ändern.","common.loading":"Budget wird geladen …","common.error":"Das hat nicht geklappt: {message}","common.retry":"Neu laden","common.total":"Gesamt","denied.title":"Kein Zugriff","denied.text":"Dieses Konto ist für das Budget nicht freigegeben. Freigeben kann es ein Administrator unter Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren.","setup.title":"Budget einrichten","setup.text":"Übernimm deine Sicherung aus der Haushaltsrechnung oder beginne neu.","setup.fresh":"Neu beginnen","setup.fresh_text":"Wer teilt sich die Kosten? Die üblichen Kategorien sind schon dabei.","setup.person":"Person {n}","setup.add_person":"Weitere Person","setup.start":"Budget anlegen","import.title":"Sicherung übernehmen","import.text":"In der Haushaltsrechnung: Einstellungen → Sichern und wiederherstellen → als JSON herunterladen.","import.choose":"Datei auswählen","import.unreadable":"Die Datei ist keine JSON-Datei.","import.too_big":"Die Datei ist zu groß.","import.found":"Gefunden in {file}","import.period":"Zeitraum: {from} bis {to}","import.replace_warning":"Die vorhandenen Daten werden vollständig ersetzt. Speichere sie vorher, wenn du sie noch brauchst.","import.confirm":"Übernehmen","import.confirm_replace":"Vorhandene Daten ersetzen","import.cancel":"Abbrechen","import.done":"Die Sicherung ist übernommen.","export.title":"Sicherung speichern","export.text":"Alles als JSON-Datei. Sie lässt sich hier wieder einlesen und enthält eure Finanzdaten im Klartext.","export.button":"Herunterladen","count.people":"Personen","count.expense_categories":"Kategorien","count.income_categories":"Einnahmen-Kategorien","count.payment_methods":"Zahlungswege","count.monthly_expenses":"Monatliche Ausgaben","count.periodic_expenses":"Periodische Ausgaben","count.variable_expenses":"Variable Ausgaben","count.income":"Einnahmen","count.monthly_settlements":"Monatsabschlüsse","month.previous":"Voriger Monat","month.next":"Nächster Monat","month.today":"Zum laufenden Monat","settle.title":"Ausgleich","settle.pays":"{from} überweist an {to}","settle.even":"Alles ausgeglichen","settle.no_income":"Für diesen Monat sind keine Einnahmen erfasst. Ohne sie lässt sich der Ausgleich nicht berechnen.","settle.base_load":"Fixe Ausgaben","settle.consumption":"Variable Ausgaben","settle.done":"Abgerechnet am {date}: {amount}","settle.done_undated":"Abgerechnet: {amount}","settle.changed":"Seither hat sich der Betrag geändert.","settle.open":"Noch nicht abgerechnet","coming.deadlines":"Kündigungsfrist läuft ab","coming.until":"bis {date}","coming.payments":"In den nächsten zwei Wochen fällig","table.title":"Alle Zahlen des Monats","left.title":"Noch verfügbar im {month}","left.past":"Übrig im {month}","left.no_income":"Trage die Einnahmen des Monats ein, dann steht hier, was übrig ist.","left.fixed":"Fixe Ausgaben, ganzer Monat","left.variable":"Variable Ausgaben","table.position":"Position","table.income":"Einnahmen","table.share":"Anteil am Einkommen","table.own_fixed":"Eigene, monatlich","table.own_periodic":"Eigene, periodisch","table.own_variable":"Eigene, variabel","table.shared_fixed":"Gemeinsame, monatlich","table.shared_periodic":"Gemeinsame, periodisch","table.shared_variable":"Gemeinsame, variabel","table.balance_base":"Ausgleich fixe Ausgaben","table.balance_variable":"Ausgleich variable Ausgaben","table.savings":"Sparen","table.expenses":"Summe Ausgaben","table.budget":"Verbleibendes Budget"},_0={"tab.overview":"Overview","nav.label":"Sections","special.title":"One-off payments","special.included":"one-off included","special.help":"Back payments, penalties or refunds of this contract. They only count in their month, with the contract’s category and payer, even after it has ended.","special.cost":"Back payment or penalty","special.refund":"Refund","special.add":"Add","special.note_example":"e.g. back payment 2026","special.in":"+ one-off {amount}","special.refund_in":"− refund {amount}","special.sum":"One-off payments {month}","csv.specials":"One-off payments","csv.file_specials":"one-off-payments","limit.title":"Monthly limits","limit.field":"Limit per month","limit.none":"no limit","limit.help":"Counts everything in this category, shared and own expenses, contracts included.","limit.left":"{amount} left","limit.over":"{amount} over the limit","limit.of":"{spent} of {limit}","limit.after":"then {amount} left","limit.after_over":"then {amount} over","limit.limit":"Limit {amount}","limit.days":"{n} days left this month","limit.last_day":"Last day of the month","card.show_limits":"Show monthly limits","loan.title":"Loans","loan.new":"Add loan","loan.edit":"Edit loan","loan.empty_title":"Keep an eye on your debts","loan.empty":"Add the remaining debt and interest to a monthly instalment to see whether your debts shrink and when the loan is paid off.","loan.no_contract":"Add the instalment as a monthly expense first. Then you can turn it into a loan here.","loan.contract":"Which monthly expense is the instalment?","loan.contract_help":"The instalment still counts as an expense exactly once.","loan.type":"Type","loan.installment":"Instalment loan","loan.credit_line":"Credit line","loan.balance":"Remaining debt","loan.first_balance":"Debt at the beginning","loan.as_of":"As of","loan.balance_help":"Best taken from your last statement. An instalment of the same day is already included. For a new loan: the amount and day it was paid out.","loan.rate":"Interest per year in %","loan.rate_from":"New rate applies from","loan.rate_always":"the beginning (correction)","loan.payment_day":"Instalment is paid on","loan.plan":"Repayment plan","loan.plan_help":"Tap a year to see its months. Amounts in euros.","loan.plan_label":"Repayment and interest by year. Choose the year with the arrow keys.","loan.paid":"Paid","loan.charge":"Monthly charge","loan.charge_total":"One fixed amount that includes interest","loan.charge_percent":"Repayment in % of the debt, interest on top","loan.charge_fixed":"Fixed repayment, interest on top","loan.charge_help":"From the day of the known debt on, repayment and interest are calculated every month. They replace the amount of the expense.","loan.percent":"Repayment in %","loan.minimum":"At least","loan.fixed":"Repayment per month","loan.next_payment":"Next charge: {month}","loan.repayment":"Repayment","loan.together":"Together","contract.calculated":"The amount is the repayment and interest of the loan. Change it under Loans.","loan.limit":"Credit limit","loan.final_payment":"last instalment {amount}","loan.from":"First instalment on","loan.until":"Last instalment by contract","loan.until_help":"The first instalment matters for a new loan, otherwise interest from before it was paid out is added. Leave the last one empty if the loan runs until it is paid off. Both are the period of the expense.","loan.total":"Total debt","loan.last_year":"in the last 12 months","loan.since":"since {date}","loan.rose":"{amount} more","loan.fell":"{amount} less","loan.unchanged":"Unchanged","loan.repaid":"Repaid","loan.drawn":"Newly drawn","loan.opened":"Newly taken out","loan.adjusted":"Adjusted to the bank","loan.change":"Change of the debt","loan.interest_paid":"Interest","loan.drawn_all":"{drawn} drawn, {repaid} repaid: everything repaid was drawn again.","loan.drawn_part":"{drawn} drawn, {repaid} repaid","loan.instalment":"Instalment {amount}","loan.available":"{amount} available","loan.paid_off":"Paid off in {month}","loan.paid_off_line":"Without new draws paid off in {month}","loan.done":"Paid off","loan.residual":"{amount} will still be owed at the end ({month})","loan.endless":"The instalment does not cover the interest, the debt never shrinks","loan.interest_ahead":"About {amount} of interest is still to come.","loan.forecast":"expected","loan.chart_label":"Debt by month, the dashed part is expected. Choose a month with the arrow keys.","loan.draw":"Draw","loan.extra":"Extra repayment","loan.add_draw":"Add draw","loan.add_extra":"Extra repayment","loan.add_balance":"Compare with the bank","loan.draw_help":"Money taken from the credit line. It adds to the debt and does not count as income.","loan.extra_help":"Only lowers the debt. To count it as an expense too, also add it as a one-off payment of the contract.","loan.bookings":"Entries","loan.estimate":"Between two comparisons the debt is calculated. Compare it with your statement from time to time.","loan.stop":"Stop tracking as a loan","loan.stop_help":"The debt, interest and entries of “{name}” will be deleted. The monthly expense stays.","loan.stopped":"No longer a loan: {name}","price.question":"When does the new amount start?","price.from":"New amount from","price.from_help":"Earlier months keep the previous amount.","price.correct":"Just a correction","price.correct_all":"Applies to past months too, which changes their results.","price.correct_since":"Replaces the amount in force since {month}.","price.history":"Amounts over time","price.first":"At first","price.since":"from {month}","price.remove":"Remove the change from {month}","price.next":"from {month}: {amount}","price.past":"Add an earlier price change","price.past_help":"{amount} applies from {month}. Enter what applied before.","price.before":"Amount before","price.changed_in":"Changed in","price.take_over":"Add to the history","csv.payment":"Paid with","csv.changes":"Amounts over time","booking.more":"More details","card.name":"Budget: quick entry","card.description":"Add purchases right on the dashboard. Invisible to users without access.","card.title":"Title","card.show_settlement":"Show this month’s settlement","card.off":"Variable expenses are switched off. Turn them on in the budget’s settings.","card.not_set_up":"The budget has not been set up yet.","card.open":"Open budget","remind.title":"Cancellation reminders","remind.text":"A message to the phone when a contract has to be cancelled soon, and a last one three days ahead. Around 9 a.m., without amounts.","remind.recipients":"Who gets them?","remind.none":"There is no phone with the Home Assistant app yet.","remind.days":"How long ahead?","remind.test":"Send a test message","remind.sent":"Test message sent.","tab.stats":"Statistics","tab.settings":"Settings","stats.categories":"Expenses by category, {month}","stats.places":"Variable expenses by place, {month}","stats.year":"Income and expenses {year}","stats.year_filtered":"Selected expenses {year}","stats.year_label":"The year by month. Choose a month with the arrow keys; its values are in the table below.","stats.until":"to {month}","stats.gaps":"Some income is still missing, so there is no remaining budget for the year.","stats.ahead":"Pale months are a preview of running contracts and not part of the sum.","stats.monthly":"Monthly","stats.periodic":"Periodic","stats.variable":"Variable","stats.savings":"Savings","stats.share":"{percent} of expenses","stats.share_variable":"{percent} of variable expenses","stats.average":"3-month avg. {amount}","stats.show_entries":"Show entries","stats.no_place":"Not specified","stats.other_places":"Other places","stats.accrual_note":"Periodic expenses count with their monthly share here so that months can be compared.","stats.filter_note":"Income and budget only apply to the whole household and are hidden.","payment.title":"Payment methods","accounts.title":"Accounts","accounts.direct":"Direct","accounts.show":"Entries","accounts.missing":"{n} expenses without a payment method","accounts.missing_one":"1 expense without a payment method","accounts.periodic":"Yearly and similar payments count in full here in the month they are charged, in the overview only with their monthly share.","accounts.assign":"Assign","accounts.assigned":"Assigned in {month}","accounts.empty":"Nothing spent in {month} yet.","payment.new":"New payment method","payment.field":"Paid with","payment.none":"No payment method","payment.via":"via {name}","payment.via_field":"Charged to","payment.direct":"Nothing else, e.g. an account","payment.via_help":"A credit card is charged to the account, PayPal perhaps to the card. Under Accounts it is all listed with the account.","payment.owner":"Belongs to","payment.settings_help":"Do not enter the card statement or cash withdrawals as an expense, or everything counts twice.","payment.examples":"Add the usual ones","payment.start":"Add your accounts and cards in the settings to see here what runs over which of them.","payment.contracts":"{n} expenses","payment.contract":"1 expense","payment.assign":"Assign several","payment.assign_n":"Assign {n}","payment.assigned":"{n} assigned: {name}","payment.only_open":"Only unassigned","payment.pick_all":"Select all","payment.pick_none":"Clear selection","payment.all_booked":"Nothing left to assign this month.","payment.all_done":"All running expenses are assigned.","master.expense_categories":"Expense categories","master.new_person":"New person","master.new_category":"New category","master.edit":"Edit","master.name":"Name","master.savings":"Savings","master.is_savings":"Savings","master.savings_help":"Savings are listed separately and do not count as shared costs.","master.entries":"{n} entries","master.delete":"Delete","master.delete_title":"Delete “{name}”","master.move":"Move {n} entries to","master.choose":"Please choose …","master.unused":"No entry uses it.","master.income_lost":"It has {n} income entries. They will be deleted too, which changes the results of past months.","master.person_in_use":"{n} expenses still belong to this person. Assign them to somebody else or delete them first.","master.last":"At least one must remain.","settings.household":"Household","settings.mode":"How periodic expenses count","settings.accrual":"Set aside monthly","settings.accrual_help":"A share every month, so the money is there when it is due.","settings.cash":"When paid","settings.cash_help":"The full amount in the month it is due.","settings.variable":"Track variable expenses","settings.variable_help":"Add single purchases and settle them separately. Switching it off deletes nothing; the entries just no longer count.","csv.title":"Spreadsheets (CSV)","csv.text":"To open in Excel or Numbers.","csv.german":"0","csv.expenses":"Contracts","csv.bookings":"Entries","csv.income":"Income","csv.file_expenses":"contracts","csv.file_bookings":"entries","csv.file_income":"income","csv.month":"Month","csv.person":"Person","csv.category":"Category","csv.amount":"Amount","csv.date":"Date","csv.place":"Place","csv.kind":"Type","csv.note":"Note","csv.type":"Kind","csv.description":"Description","csv.interval":"Interval (months)","csv.due":"Next due date","csv.per_month":"Per month","csv.valid_from":"Runs since","csv.valid_until":"Runs until","csv.notice":"Notice period (days)","csv.renewal":"Renewal","csv.monthly":"Monthly","csv.periodic":"Periodic","tab.expenses":"Expenses","tab.income":"Income","common.close":"Close","common.cancel":"Cancel","common.save":"Save","common.undo":"Undo","common.all":"All","common.per_month":"{amount} / month","kind.shared":"Shared","kind.own":"Own","field.amount":"Amount","field.date":"Date","field.category":"Category","field.place":"Where","field.place_example":"Place …","field.note":"Note","field.payer":"Who paid?","field.contract_payer":"Who pays?","field.kind":"Type","field.description":"Description","field.interval":"Interval","field.due_date":"Due on","field.valid_from":"Runs since","field.valid_until":"Runs until","field.notice_period":"Notice period","field.renewal":"Renews on","field.none":"not set","interval.1":"Monthly","interval.2":"Every two months","interval.3":"Quarterly","interval.6":"Half-yearly","interval.12":"Yearly","interval.24":"Every two years","interval.n":"Every {n} months","notice.days":"{n} days","booking.new":"New entry","booking.edit":"Edit entry","booking.book":"Add","booking.book_more":"Add and continue","booking.booked":"Added: {text}","booking.deleted":"Deleted: {text}","booking.delete":"Delete","booking.progress":"{name}: {amount} in {month}","booking.average":"avg. {amount}","booking.none":"Nothing has been added for this month yet.","expenses.monthly":"Monthly","expenses.fixed":"Fixed","expenses.type":"Interval","expenses.monthly_help":"The same every month, e.g. rent or a phone contract.","expenses.periodic_help":"Every few months or once a year, e.g. insurance or a club.","expenses.periodic":"Periodic","expenses.variable":"Variable","expenses.segments":"Type of expenses","expenses.search":"Search …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Period","expenses.active":"Running","expenses.ended":"Ended","expenses.planned":"Planned","expenses.sort":"Sort by","expenses.reset":"Reset","expenses.sum_month":"Total per month","expenses.sum":"Total","expenses.empty":"Nothing here yet.","expenses.no_match":"No entry matches.","contract.new_monthly":"New monthly expense","contract.new_title":"New fixed expense","contract.new_periodic":"New periodic expense","contract.new":"New","contract.edit":"Edit expense","contract.due":"due on {date}","contract.until":"runs until {date}","contract.from":"from {date}","contract.cancel_by":"cancel by {date}","contract.validity_help":"Empty means unlimited. “Runs until” ends a cancelled contract without changing past months.","contract.provision":"Set aside: {amount} per month","contract.deadline":"Renews on {renewal}, so cancel by {deadline}.","contract.no_renewal":"The reminder still needs the renewal date.","contract.period_wrong":"The end is before the start.","contract.remove":"End or delete …","contract.remove_title":"Remove “{name}”","contract.end":"End after {month}","contract.end_help":"No longer counts afterwards but stays in all earlier months. Usually the right choice.","contract.delete":"Delete permanently","contract.delete_help":"Disappears from past months too, which changes their results. Only for typos and duplicates.","contract.ended":"Ended: {name}","income.title":"Income in {month}","income.year":"Overview {year}","income.carry":"Copy to all following months of {year}","income.carried":"Copied to the following months.","income.copy_text":"Nothing has been entered for {year} yet.","income.copy":"Take over the values of {year}","income.copied":"Values taken over.","income.help":"Amounts are saved when you leave the field.","income.month":"Month","income.no_categories":"There is no income category yet.","settle.mark":"Mark as settled","settle.unmark":"Remove mark","settle.running":"The month is still running, the amount may change.","common.loading":"Loading the budget …","common.error":"That didn’t work: {message}","common.retry":"Reload","common.total":"Total","denied.title":"No access","denied.text":"This account may not see the budget. An administrator can allow it under Settings → Devices & services → Familienbudget → Configure.","setup.title":"Set up the budget","setup.text":"Take over your backup from Haushaltsrechnung or start fresh.","setup.fresh":"Start fresh","setup.fresh_text":"Who shares the costs? The usual categories are included.","setup.person":"Person {n}","setup.add_person":"Add person","setup.start":"Create budget","import.title":"Take over a backup","import.text":"In Haushaltsrechnung: Settings → Back up and restore → download as JSON.","import.choose":"Choose file","import.unreadable":"This is not a JSON file.","import.too_big":"The file is too large.","import.found":"Found in {file}","import.period":"Period: {from} to {to}","import.replace_warning":"The existing data will be replaced completely. Save it first if you still need it.","import.confirm":"Take over","import.confirm_replace":"Replace existing data","import.cancel":"Cancel","import.done":"The backup has been taken over.","export.title":"Save a backup","export.text":"Everything as a JSON file. It can be read in here again and contains your finances in plain text.","export.button":"Download","count.people":"People","count.expense_categories":"Categories","count.income_categories":"Income categories","count.payment_methods":"Payment methods","count.monthly_expenses":"Monthly expenses","count.periodic_expenses":"Periodic expenses","count.variable_expenses":"Variable expenses","count.income":"Income entries","count.monthly_settlements":"Monthly settlements","month.previous":"Previous month","month.next":"Next month","month.today":"Go to the current month","settle.title":"Settlement","settle.pays":"{from} pays {to}","settle.even":"All settled","settle.no_income":"There is no income for this month. The settlement cannot be calculated without it.","settle.base_load":"Fixed expenses","settle.consumption":"Variable expenses","settle.done":"Settled on {date}: {amount}","settle.done_undated":"Settled: {amount}","settle.changed":"The amount has changed since.","settle.open":"Not settled yet","coming.deadlines":"Cancellation deadline coming up","coming.until":"by {date}","coming.payments":"Due within the next two weeks","table.title":"All figures of the month","left.title":"Still available in {month}","left.past":"Left over in {month}","left.no_income":"Enter the income of the month to see what is left.","left.fixed":"Fixed expenses, whole month","left.variable":"Variable expenses","table.position":"Item","table.income":"Income","table.share":"Share of income","table.own_fixed":"Own, monthly","table.own_periodic":"Own, periodic","table.own_variable":"Own, variable","table.shared_fixed":"Shared, monthly","table.shared_periodic":"Shared, periodic","table.shared_variable":"Shared, variable","table.balance_base":"Settlement of fixed expenses","table.balance_variable":"Settlement of variable expenses","table.savings":"Savings","table.expenses":"Total expenses","table.budget":"Remaining budget"};function F5(r){let L=r.startsWith("de")?T0:_0;return(C,H)=>{let V=L[C];return H?V.replace(/\{(\w+)\}/g,(e,t)=>String(H[t]??"")):V}}var R0=1500,F0=7e3,E0=(r,{collection:L,upsert:C,delete:H})=>{let V=new Map(r[L].map(e=>[e.id,e]));for(let e of H)V.delete(e);for(let e of C)V.set(e.id,e);return{...r,[L]:[...V.values()]}},K3=(r,L)=>!!r&&typeof r=="object"&&L in r,G1=r=>K3(r,"message")&&typeof r.message=="string"&&r.message?r.message:String(r),G2=class{constructor(){this.denied=!1;this.month=O(new Date);this.hosts=new Set}attach(L){this.hosts.add(L)}detach(L){this.hosts.delete(L)}notify(){for(let L of this.hosts)L.requestUpdate()}showMonth(L){this.month=L,this.notify()}tell(L){clearTimeout(this.noticeTimer),this.notice=L,L&&(this.noticeTimer=setTimeout(()=>this.tell(),F0)),this.notify()}async attempt(L,C){try{await L()}catch(H){return this.tell({text:G1(H),error:!0}),!1}return C&&this.tell(C),!0}connect(L){if(this.hass=L,this.unsubscribe||this.denied)return;let C=L.connection.subscribeMessage(H=>this.handle(H),{type:"family_budget/subscribe"});this.unsubscribe=C,C.catch(H=>{if(this.unsubscribe!==C)return;this.unsubscribe=void 0;let V=K3(H,"code")?H.code:void 0;V==="unauthorized"?this.deny():V==="not_loaded"?this.reconnect():this.fatal=G1(H),this.notify()})}disconnect(){clearTimeout(this.retry);let L=this.unsubscribe;this.unsubscribe=void 0,L?.then(C=>C()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),R0)}deny(){this.denied=!0,this.data=void 0}handle(L){L.type==="snapshot"?(this.data=L.data,this.fatal=void 0):L.type==="change"?this.data&&(this.data=E0(this.data,L)):L.type==="household"?this.data&&(this.data={...this.data,household:L.household}):L.type==="denied"?(this.disconnect(),this.deny()):this.reconnect(),this.notify()}call(L,C){return this.hass.callWS({type:`family_budget/${L}`,...C})}start(L){return this.call("start",{people:L})}checkBackup(L){return this.call("import",{backup:L,dry_run:!0})}importBackup(L,C){return this.call("import",{backup:L,replace:C})}save(L,C){return this.call("save",{collection:L,item:C})}patchContract(L,C,H){let V=this.data[L].find(e=>e.id===C);return this.call("save",{collection:L,item:{...V,id:C,...H}})}remove(L,C,H){return this.attempt(()=>this.call("delete",{collection:L,item_id:C.id}),{text:H,undo:()=>this.call("save",{collection:L,item:C,restore:!0})})}discard(L,C){return this.call("delete",{collection:L,item_id:C})}assignPayment(L,C){return this.call("assign_payment",{item_ids:L,method_id:C})}setIncome(L){return this.call("income",{entries:L})}setHousehold(L){return this.call("household",L)}saveMaster(L,C){return this.call("master/save",{collection:L,item:C})}deleteMaster(L,C,H,V){return this.call("master/delete",{collection:L,item_id:C,target_id:H,discard_income:V})}reminders(){return this.call("reminders",{})}setReminders(L,C){return this.call("reminders/set",{recipients:L,days:C})}testReminders(){return this.call("reminders/test",{})}settle(L,C,H,V,e){return this.call("settle",{month:`${L}-01`,part:C,amount:H,payer_id:V,recipient_id:e})}unsettle(L,C){return this.call("unsettle",{month:`${L}-01`,part:C})}};var j3=c`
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
`;var q3=c`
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
`,Y3=(r,L)=>{let{notice:C}=r;if(!C)return m;let H=()=>{r.tell(),r.attempt(C.undo)};return o`<span>${C.text}</span>
    ${C.undo?o`<button type="button" class="undo" @click=${H}>${L("common.undo")}</button>`:m}
    <button type="button" aria-label=${L("common.close")} @click=${()=>r.tell()}>${y(i2)}</button>`};var E5={overview:"uebersicht",expenses:"ausgaben",income:"einnahmen",stats:"analysen",settings:"einstellungen"},D0={overview:P5,expenses:$5,income:h5,stats:S5,settings:D2},N0=800,J3=Object.keys(E5),I0=J3.filter(r=>r!=="settings"),W0="input, select, textarea, dialog, .table-wrap, .chips, svg",J=class extends E{constructor(){super(...arguments);this.narrow=!1;this.localTab="overview";this.wide=!1;this.booking=!1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=N0);this.store=new G2;this.locale="";this.t=F5("de");this.format=M5("de","EUR");this.showCategory=C=>{this.preset=C.detail,this.go("expenses")};this.onTouchStart=C=>{let H=C.composedPath().some(t=>t instanceof Element&&t.matches(W0)),{clientX:V,clientY:e}=C.touches[0];this.touch=H||C.touches.length>1||this.tab==="settings"?void 0:{x:V,y:e,at:C.timeStamp}};this.onTouchEnd=C=>{let H=this.touch;if(this.touch=void 0,!H||!this.store.data)return;let V=C.changedTouches[0].clientX-H.x,e=C.changedTouches[0].clientY-H.y;Math.abs(V)>60&&Math.abs(V)>1.5*Math.abs(e)&&C.timeStamp-H.at<900&&this.store.showMonth(T(this.store.month,V<0?1:-1))}}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(!C.has("hass")||!this.hass)return;let H=this.hass.locale?.language??this.hass.language??"de",V=this.hass.config?.currency??"EUR";this.locale!==H+V&&(this.locale=H+V,this.t=F5(H),this.format=M5(H,V)),this.toggleAttribute("dark",!!this.hass.themes?.darkMode),this.isConnected&&this.store.connect(this.hass)}updated(){let{notice:C}=this.store;if(C===this.shownNotice)return;this.shownNotice=C;let H=this.renderRoot.querySelector(".notice");H?.matches(":popover-open")&&H.hidePopover(),H?.showPopover()}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0];return J3.find(H=>E5[H]===C)??"overview"}go(C){this.localTab=C,C!=="expenses"&&(this.preset=void 0),this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${E5[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}view(C){let{store:H,t:V,format:e}=this;return C==="settings"?o`<fb-settings-view .store=${H} .t=${V} .format=${e}></fb-settings-view>`:o`<fb-month-nav .store=${H} .t=${V} .format=${e}></fb-month-nav>
      ${C==="expenses"?o`<fb-expenses-view .preset=${this.preset} .store=${H} .t=${V} .format=${e}></fb-expenses-view>`:C==="income"?o`<fb-income-view .store=${H} .t=${V} .format=${e}></fb-income-view>`:C==="stats"?o`<fb-stats-view .store=${H} .t=${V} .format=${e} @show-category=${this.showCategory}></fb-stats-view>`:o`<fb-overview-view .store=${H} .t=${V} .format=${e}></fb-overview-view>`}`}content(){let{t:C,store:H}=this;return H.denied?o`<div class="message">${y(w5)}<h1>${C("denied.title")}</h1><p class="soft">${C("denied.text")}</p></div>`:H.fatal?o`<div class="message"><p>${C("common.error",{message:H.fatal})}</p>
        <button type="button" class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button></div>`:H.data?H.data.people.length?this.view(this.tab):o`<fb-setup-view .store=${H} .t=${C} .format=${this.format}></fb-setup-view>`:o`<div class="message" role="status">${C("common.loading")}</div>`}tabs(C){let H=this.tab;return I0.map(V=>o`<button type="button" aria-current=${V===H?"page":"false"} @click=${()=>this.go(V)}>
        ${C?y(D0[V]):m}<span>${this.t(`tab.${V}`)}</span>
      </button>`)}noticeBar(){let{notice:C}=this.store;return C?o`<div popover="manual" class="notice ${C.error?"notice--error":""}" role=${C.error?"alert":"status"}>
      ${Y3(this.store,this.t)}
    </div>`:m}bookingSheet(){if(!this.booking)return m;let{store:C,t:H,format:V}=this;return o`<fb-sheet class="quick" .heading=${H("booking.new")} .closeLabel=${H("common.close")} @closed=${()=>this.booking=!1}>
      <fb-booking-form .store=${C} .t=${H} .format=${V}
        @done=${()=>this.renderRoot.querySelector("fb-sheet.quick")?.close()}></fb-booking-form>
    </fb-sheet>`}render(){let{store:C,t:H}=this,V=!!C.data?.people.length,e=!V||this.tab==="settings"||this.tab==="expenses";return o`
      <div class="topbar">
        ${this.narrow?o`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:m}
        <h1>${C.data?.household.name??"Budget"}</h1>
        ${V&&this.wide?o`<nav class="tabs" aria-label=${H("nav.label")}>${this.tabs(!1)}</nav>`:m}
        ${V&&C.data.household.variable_enabled?o`<button type="button" class="icon-btn add" aria-label=${H("booking.new")} @click=${()=>this.booking=!0}>${y(r1)}</button>`:m}
        ${V?o`<button type="button" class="icon-btn cog" aria-label=${H("tab.settings")} aria-current=${this.tab==="settings"?"page":"false"}
              @click=${()=>this.go("settings")}>${y(D2)}</button>`:m}
      </div>
      <main class=${e?"slim":""} @touchstart=${{handleEvent:this.onTouchStart,passive:!0}} @touchend=${this.onTouchEnd}>${this.content()}</main>
      ${V&&!this.wide?o`<nav class="tabbar" aria-label=${H("nav.label")}>${this.tabs(!0)}</nav>`:m}
      ${V?this.bookingSheet():m}${this.noticeBar()}
    `}};J.styles=[j3,S,q3,c`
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
    `],l([Z({attribute:!1})],J.prototype,"hass",2),l([Z({type:Boolean})],J.prototype,"narrow",2),l([Z({attribute:!1})],J.prototype,"route",2),l([Z({attribute:!1})],J.prototype,"panel",2),l([x()],J.prototype,"localTab",2),l([x()],J.prototype,"wide",2),l([x()],J.prototype,"booking",2),l([x()],J.prototype,"preset",2);var z0=38e5,A1=class extends b{constructor(){super(...arguments);this.replace=!1;this.error="";this.busy=!1;this.done=!1;this.onFile=C=>{let H=C.target,V=H.files?.[0];H.value="",V&&(this.found=void 0,this.run(async()=>{let e;try{e=JSON.parse(await V.text())}catch{throw new Error(this.t("import.unreadable"))}if(new TextEncoder().encode(JSON.stringify(e)).length>z0)throw new Error(this.t("import.too_big"));this.found={file:V.name,backup:e,summary:await this.store.checkBackup(e)}}))};this.confirm=()=>{let{backup:C}=this.found;this.run(async()=>{await this.store.importBackup(C,this.replace),this.found=void 0,this.done=!0})}}async run(C){this.busy=!0,this.error="",this.done=!1;try{await C()}catch(H){this.error=G1(H)}this.busy=!1}render(){let C=this.t;return o`<section class="card">
      <h2>${C("import.title")}</h2>
      <p class="soft">${C("import.text")}</p>
      ${this.found?this.preview(this.found):o`<label class="btn file">
            ${y(k5)}${C("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error?o`<p class="error-text" role="alert">${this.error}</p>`:m}
      ${this.done?o`<p role="status">${C("import.done")}</p>`:m}
    </section>`}preview({file:C,summary:H}){let V=this.t,{first_month:e,last_month:t}=H;return o`
      <h3>${V("import.found",{file:C})}</h3>
      <dl class="counts">
        ${Object.entries(H.counts).map(([M,a])=>o`<dt>${V(`count.${M}`)}${M==="people"?o` <span class="soft">(${H.people.join(", ")})</span>`:m}</dt>
            <dd class="num">${a}</dd>`)}
      </dl>
      ${e&&t?o`<p class="soft">${V("import.period",{from:this.format.month(e),to:this.format.month(t)})}</p>`:m}
      ${this.replace?o`<p class="error-text">${V("import.replace_warning")}</p>`:m}
      <div class="btn-row">
        <button type="button" class="btn ${this.replace?"btn--danger":"btn--primary"}" ?disabled=${this.busy} @click=${this.confirm}>
          ${V(this.replace?"import.confirm_replace":"import.confirm")}
        </button>
        <button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.found=void 0}>${V("import.cancel")}</button>
      </div>
    `}};A1.styles=[S,c`
      .file { position: relative; align-self: flex-start; }
      .file input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
    `],l([Z({type:Boolean})],A1.prototype,"replace",2),l([x()],A1.prototype,"found",2),l([x()],A1.prototype,"error",2),l([x()],A1.prototype,"busy",2),l([x()],A1.prototype,"done",2);var A2=(r,L,C,H)=>r.find(V=>V.person_id===L&&V.category_id===C&&V.month.startsWith(H))?.amount??0,D5=(r,L,C)=>C.flatMap(H=>r.people.flatMap(V=>r.income_categories.map(e=>({person_id:V.id,category_id:e.id,month:`${H}-01`,amount:A2(r.income,V.id,e.id,L)}))));var d2=class extends b{save(L,C){let{store:H}=this,V=L.map(e=>({...e,amount:A2(H.data.income,e.person_id,e.category_id,e.month.slice(0,7))}));H.attempt(()=>H.setIncome(L),C?{text:C,undo:()=>H.setIncome(V)}:void 0)}onChange(L,C,H){let V=L.target,e=w(V.value);V.value=this.format.decimal(e);let{month:t,data:M}=this.store;e!==A2(M.income,C,H,t)&&this.save([{person_id:C,category_id:H,month:`${t}-01`,amount:e}])}monthCard(L,C){let{t:H,format:V,store:e}=this,t=e.data,M=Array.from({length:11-C},(n,p)=>w1(L,C+1+p)),a=t.income.some(n=>n.month.startsWith(e.month));return o`<section class="card">
      <h2>${H("income.title",{month:V.month(e.month)})}</h2>
      ${t.people.map(n=>o`<div class="group">
          <h3><span class="person" style="--person:${U(n.color)}">${n.name}</span></h3>
          ${t.income_categories.map(p=>o`<label class="line"><span>${p.name}</span>
              <input class="input input--amount" inputmode="decimal" autocomplete="off" aria-label=${`${p.name}, ${n.name}`}
                .value=${H1(V.decimal(A2(t.income,n.id,p.id,e.month)))}
                @focus=${i=>i.target.select()}
                @keydown=${i=>i.key==="Enter"&&i.target.blur()}
                @change=${i=>this.onChange(i,n.id,p.id)} />
            </label>`)}
        </div>`)}
      <p class="soft small">${H("income.help")}</p>
      ${M.length&&a?o`<button type="button" class="btn" @click=${()=>this.save(D5(t,e.month,M),H("income.carried"))}>
            ${H("income.carry",{year:L})}</button>`:m}
    </section>`}yearCard(L){let{t:C,format:H,store:V}=this,e=V.data,t=Array.from({length:12},(A,d)=>w1(L,d)),M=new Map;for(let A of e.income){let d=`${A.month.slice(0,7)} ${A.person_id}`;M.set(d,(M.get(d)??0)+A.amount)}let a=(A,d)=>M.get(`${A} ${d}`)??0,n=(A,d=e.people.map(s=>s.id))=>A.reduce((s,k)=>s+d.reduce((F,h)=>F+a(k,h),0),0),p=!n(t),i=e.income.some(A=>A.month.startsWith(`${L-1}`)&&A.amount);return o`<section class="card">
      <h2>${C("income.year",{year:L})}</h2>
      ${p&&i?o`<p>${C("income.copy_text",{year:L})}</p>
            <button type="button" class="btn"
              @click=${()=>this.save(t.flatMap((A,d)=>D5(e,w1(L-1,d),[A])),C("income.copied"))}>
              ${C("income.copy",{year:L-1})}</button>`:m}
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${C("income.month")}</th>${e.people.map(A=>o`<th scope="col">${A.name}</th>`)}<th scope="col">${C("common.total")}</th></tr></thead>
        <tbody>${t.map(A=>o`<tr aria-current=${A===V.month?"true":"false"}>
            <th scope="row"><button type="button" aria-label=${H.month(A)} @click=${()=>V.showMonth(A)}>${H.shortMonth(A)}</button></th>
            ${e.people.map(d=>o`<td class="num">${H.money(a(A,d.id))}</td>`)}<td class="num">${H.money(n([A]))}</td>
          </tr>`)}</tbody>
        <tfoot><tr><th scope="row">${C("common.total")}</th>${e.people.map(A=>o`<td class="num">${H.money(n(t,[A.id]))}</td>`)}<td class="num">${H.money(n(t))}</td></tr></tfoot>
      </table></div>
    </section>`}render(){if(!this.store.data.income_categories.length)return o`<p class="card soft">${this.t("income.no_categories")}</p>`;let{year:L,month:C}=W(`${this.store.month}-01`);return o`<div class="grid">${this.monthCard(L,C)}${this.yearCard(L)}</div>`}};d2.styles=[S,c`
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
    `];var R=class extends b{constructor(){super(...arguments);this.contractId="";this.type="installment";this.balance="";this.date=G(new Date);this.rate="";this.rateFrom=O(new Date);this.day=1;this.limit="";this.charge="total";this.percent="";this.repayment="";this.from="";this.until="";this.busy=!1;this.submit=async C=>{C.preventDefault();let{entry:H,store:V}=this,e=O2(this.rate);if(!this.contractId||Number.isNaN(e))return;let t=H?this.rateChanged?this.rateFrom?$1(H.loan.interest,this.rateFrom,e):{amount:e,changes:[]}:H.loan.interest:{amount:e,changes:[]},M={type:this.type,balance:w(this.balance),balance_date:this.date,interest:t,payment_day:this.day,limit:this.type==="credit_line"&&w(this.limit)?w(this.limit):null,repayment:this.chosenRepayment,bookings:H?.loan.bookings??[]},a=H?.loan.repayment&&!M.repayment?P2(H,new Date):{};this.busy=!0;let n=await V.attempt(()=>V.patchContract("monthly_expenses",this.contractId,{...a,loan:M,valid_from:this.from||null,valid_until:this.until||null}));this.busy=!1,n&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let{entry:C,format:H}=this;if(!C)return;let{loan:V}=C;this.contractId=C.id,this.type=V.type,this.balance=H.decimal(V.balance),this.date=V.balance_date,this.rate=H.plain(this.currentRate),this.day=V.payment_day,this.limit=V.limit?H.decimal(V.limit):"",V.repayment&&(this.charge=V.repayment.percent===null?"fixed":"percent",this.percent=H.plain(V.repayment.percent??2),this.repayment=H.decimal(V.repayment.amount)),this.from=C.valid_from??"",this.until=C.valid_until??""}get currentRate(){return this.entry?$(this.entry.loan.interest,O(new Date)):0}get candidates(){return this.store.data.monthly_expenses.filter(C=>!C.loan).sort((C,H)=>C.description.localeCompare(H.description))}pick(C){this.contractId=C;let H=this.candidates.find(V=>V.id===C);this.from=H?.valid_from??"",this.until=H?.valid_until??""}setCharge(C){this.charge=C,C==="percent"&&(this.percent||=this.format.plain(2),this.repayment||=this.format.decimal(50))}get chosenRepayment(){return this.type!=="credit_line"||this.charge==="total"?null:{percent:this.charge==="percent"?O2(this.percent):null,amount:w(this.repayment)}}get rateChanged(){return!!this.entry&&O2(this.rate)!==this.currentRate}render(){let{t:C,format:H,entry:V,candidates:e}=this;if(!V&&!e.length)return o`<p>${C("loan.no_contract")}</p>`;let t=i=>i.target.value,M=O(new Date),a=this.date.slice(0,7),n=Array.from({length:37},(i,A)=>T(M,A-24)).filter(i=>i>a),p=V?.loan.bookings[0]?.date;return o`<form @submit=${this.submit}>
      ${V?m:o`<label class="field">${C("loan.contract")}
              <select class="input" required @change=${i=>this.pick(t(i))}>
                <option value="">${C("master.choose")}</option>
                ${e.map(i=>o`<option value=${i.id} .selected=${i.id===this.contractId}>${i.description} · ${H.money($(i,M))}</option>`)}
              </select></label>
            <p class="soft small">${C("loan.contract_help")}</p>`}
      <div class="group" role="group" aria-labelledby="type"><span class="label" id="type">${C("loan.type")}</span>
        <div class="chips">${["installment","credit_line"].map(i=>o`<button type="button" class="chip" aria-pressed=${i===this.type} @click=${()=>this.type=i}>${C(`loan.${i}`)}</button>`)}</div></div>
      <div class="fields">
        <label class="field">${C(V?"loan.first_balance":"loan.balance")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${H.decimal(0)}
            .value=${this.balance} @input=${i=>this.balance=t(i)} /></label>
        <label class="field">${C("loan.as_of")}
          <input class="input" type="date" required max=${p??G(new Date)} .value=${this.date} @input=${i=>this.date=t(i)} /></label>
        <p class="soft small wide">${C("loan.balance_help")}</p>
        <label class="field">${C("loan.rate")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*" placeholder=${H.plain(5.99)}
            .value=${this.rate} @input=${i=>this.rate=t(i)} /></label>
        <label class="field">${C("loan.payment_day")}
          <select class="input" @change=${i=>this.day=+t(i)}>
            ${Array.from({length:31},(i,A)=>A+1).map(i=>o`<option value=${i} .selected=${i===this.day}>${i}.</option>`)}
          </select></label>
        ${this.rateChanged&&n.length?o`<label class="field wide">${C("loan.rate_from")}
              <select class="input" @change=${i=>this.rateFrom=t(i)}>
                <option value="" .selected=${!this.rateFrom}>${C("loan.rate_always")}</option>
                ${n.map(i=>o`<option value=${i} .selected=${i===this.rateFrom}>${H.month(i)}</option>`)}
              </select></label>`:m}
        ${this.type==="credit_line"?o`<label class="field">${C("loan.limit")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)}
                .value=${this.limit} @input=${i=>this.limit=t(i)} /></label>
            <label class="field wide">${C("loan.charge")}
              <select class="input" @change=${i=>this.setCharge(t(i))}>
                ${["total","percent","fixed"].map(i=>o`<option value=${i} .selected=${i===this.charge}>${C(`loan.charge_${i}`)}</option>`)}
              </select></label>
            ${this.charge==="percent"?o`<label class="field">${C("loan.percent")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*"
                    .value=${this.percent} @input=${i=>this.percent=t(i)} /></label>`:m}
            ${this.charge==="total"?m:o`<label class="field">${C(this.charge==="percent"?"loan.minimum":"loan.fixed")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[1-9].*" placeholder=${H.decimal(0)}
                    .value=${this.repayment} @input=${i=>this.repayment=t(i)} /></label>
                <p class="soft small wide">${C("loan.charge_help")}</p>`}`:m}
        <label class="field">${C("loan.from")}
          <input class="input" type="date" .value=${this.from} @input=${i=>this.from=t(i)} /></label>
        <label class="field">${C("loan.until")}
          <input class="input" type="date" min=${this.from||m} .value=${this.until} @input=${i=>this.until=t(i)} /></label>
        <p class="soft small wide">${C("loan.until_help")}</p>
      </div>
      <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${C("common.save")}</button></div>
    </form>`}};R.styles=[S,c`form { display: flex; flex-direction: column; gap: var(--sp-4); }`],l([Z({attribute:!1})],R.prototype,"entry",2),l([x()],R.prototype,"contractId",2),l([x()],R.prototype,"type",2),l([x()],R.prototype,"balance",2),l([x()],R.prototype,"date",2),l([x()],R.prototype,"rate",2),l([x()],R.prototype,"rateFrom",2),l([x()],R.prototype,"day",2),l([x()],R.prototype,"limit",2),l([x()],R.prototype,"charge",2),l([x()],R.prototype,"percent",2),l([x()],R.prototype,"repayment",2),l([x()],R.prototype,"from",2),l([x()],R.prototype,"until",2),l([x()],R.prototype,"busy",2);var Q2=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(r=>r.toString(16).padStart(2,"0")).join("");var X3=120,L1=class extends b{constructor(){super(...arguments);this.amount="";this.date="";this.note="";this.busy=!1;this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.add=async(C,H)=>{C.preventDefault();let V=w(this.amount);if(!/\d/.test(this.amount)||!V&&this.adding!=="balance")return this.amountInput?.focus();let e={id:Q2(),type:this.adding,date:this.date,amount:V,note:this.note.trim()||null};this.busy=!0;let t=await this.store.attempt(()=>this.saveBookings(H.id,M=>[...M,e]),{text:this.t("booking.booked",{text:`${this.t(`loan.${e.type}`)} · ${this.format.money(V)}`}),undo:()=>this.saveBookings(H.id,M=>M.filter(a=>a.id!==e.id))});this.busy=!1,t&&(this.adding=void 0)}}show(C){this.open=C,this.adding=void 0}since(C,H){let V=T(O(H),-11),e=C.map(t=>t.loan.balance_date).reduce((t,M)=>t<M?t:M);return e.slice(0,7)<V?this.t("loan.last_year"):this.t("loan.since",{date:this.format.day(_(e))})}outlook(C,H){let{t:V,format:e}=this;if(H.balance<.005&&H.paidOff)return o`<span class="down">${V("loan.done")}</span>`;if(H.endless)return o`<span class="up">${V("loan.endless")}</span>`;if(H.paidOff){let t=e.month(H.paidOff);return C.loan.type==="credit_line"?o`<span>${V("loan.paid_off_line",{month:t})}</span>`:o`<span>${V("loan.paid_off",{month:t})}${H.finalPayment?`, ${V("loan.final_payment",{amount:e.money(H.finalPayment)})}`:""}</span>`}return o`<span class="up">${V("loan.residual",{amount:e.money(H.residual),month:e.month(H.months.at(-1).key)})}</span>`}direction(C){let{t:H,format:V}=this,e=m5(C);return Math.abs(e)<.005?o`<span class="soft">${H("loan.unchanged")}</span>`:o`<span class=${e>0?"up":"down"}>${e>0?"▲":"▼"} ${H(e>0?"loan.rose":"loan.fell",{amount:V.money(Math.abs(e))})}</span>`}facts(C){let{t:H,format:V}=this,e=(t,M)=>Math.abs(M)<.005?m:o`<dt>${t}</dt><dd class="num">${V.money(M)}</dd>`;return o`<dl class="facts">
      ${e(H("loan.repaid"),-C.repaid)}${e(H("loan.drawn"),C.drawn)}${e(H("loan.opened"),C.opened)}${e(H("loan.adjusted"),C.adjusted)}
      <dt class="sum">${H("loan.change")}</dt><dd class="sum num">${V.money(m5(C))}</dd>
      ${e(H("loan.interest_paid"),C.interest)}
    </dl>`}drawnAgain(C,H){if(C.loan.type!=="credit_line"||H.drawn<.005)return m;let{t:V,format:e}=this,t=H.drawn>=H.repaid;return o`<span class=${t?"up":""}>${V(t?"loan.drawn_all":"loan.drawn_part",{drawn:e.money(H.drawn),repaid:e.money(H.repaid)})}</span>`}summary(C,H,V){let{t:e,format:t}=this,M=s3(H.map(a=>w2(a,V)));return o`<section class="card">
      <h2>${e("loan.total")}</h2>
      <div><p class="hero num">${t.money(H.reduce((a,n)=>a+n.balance,0))}</p><p>${this.direction(M)} <span class="soft">${this.since(C,V)}</span></p></div>
      <fb-debt-chart .months=${v3(C,H,V,X3)} .t=${e} .format=${t}></fb-debt-chart>
      ${this.facts(M)}
    </section>`}row(C,H,V){let{t:e,format:t}=this,M=this.store.data.people.find(n=>n.id===C.person_id),a=w2(H,V);return o`<li><button type="button" class="loan" @click=${()=>this.show({sheet:"detail",id:C.id})}>
      <span class="line"><strong>${C.description}</strong><strong class="num">${t.money(H.balance)}</strong></span>
      <span class="meta soft small">
        <span class="person" style="--person:${U(M?.color??0)}">${M?.name??"—"}</span>
        <span>${e(`loan.${C.loan.type}`)}</span><span>${t.plain($(C.loan.interest,O(V)))} %</span>
        <span>${e("loan.instalment",{amount:t.money(D(C,O(V)))})}</span>
        ${C.loan.limit?o`<span>${e("loan.available",{amount:t.money(Math.max(0,C.loan.limit-H.balance))})}</span>`:m}
      </span>
      <span class="line small">${this.outlook(C,H)}</span>
      ${C.loan.type==="credit_line"?o`<span class="line small">${this.drawnAgain(C,a)}</span>`:m}
    </button></li>`}startAdding(C){this.adding=C,this.amount="",this.note="",this.date=G(new Date),this.updateComplete.then(()=>this.amountInput?.focus())}saveBookings(C,H){let{loan:V}=p5(this.store.data).find(e=>e.id===C);return this.store.patchContract("monthly_expenses",C,{loan:{...V,bookings:H(V.bookings)}})}drop(C,H){this.store.attempt(()=>this.saveBookings(C.id,V=>V.filter(e=>e.id!==H.id)),{text:this.t("booking.deleted",{text:`${this.t(`loan.${H.type}`)} · ${this.format.money(H.amount)}`}),undo:()=>this.saveBookings(C.id,V=>[...V,H])})}nextPayment(C,H){let V=C.loan.repayment&&[...H.payments].find(([,p])=>p.ahead);if(!V)return m;let[e,{total:t,interest:M}]=V,{t:a,format:n}=this;return o`<div class="group"><h3>${a("loan.next_payment",{month:n.month(e)})}</h3><dl class="facts">
      <dt>${a("loan.repayment")}</dt><dd class="num">${n.money(t-M)}</dd>
      <dt>${a("loan.interest_paid")}</dt><dd class="num">${n.money(M)}</dd>
      <dt class="sum">${a("loan.together")}</dt><dd class="num sum">${n.money(t)}</dd></dl></div>`}detail(C,H){let{t:V,format:e,adding:t}=this,M=L2(C,H),a=w2(M,H),n=T(O(H),X3),p=A=>A.target.value,i=C.loan.type==="credit_line"?["draw","extra","balance"]:["extra","balance"];return o`
      <div><p class="hero num">${e.money(M.balance)}</p><p class="small">${this.outlook(C,M)}</p></div>
      <div class="btn-row">${i.map(A=>o`<button type="button" class="chip" aria-pressed=${A===t} @click=${()=>A===t?this.adding=void 0:this.startAdding(A)}>${V(`loan.add_${A}`)}</button>`)}</div>
      ${t?o`<form @submit=${A=>this.add(A,C)}>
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
      <fb-debt-chart .months=${M.months.filter(A=>A.key<=n)} .t=${V} .format=${e}></fb-debt-chart>
      <div class="group"><h3>${this.since([C],H)}</h3><p class="small">${this.drawnAgain(C,a)}</p>${this.facts(a)}</div>
      ${this.nextPayment(C,M)}
      ${M.payments.size?o`<div class="group"><h3>${V("loan.plan")}</h3><p class="soft small">${V("loan.plan_help")}</p>
        <fb-loan-plan .months=${M.months} .t=${V} .format=${e}></fb-loan-plan></div>`:m}
      ${M.interestAhead>0&&!M.endless?o`<p class="soft small">${V("loan.interest_ahead",{amount:e.money(M.interestAhead)})}</p>`:m}
      ${C.loan.bookings.length?o`<div class="group"><h3>${V("loan.bookings")}</h3><ul class="bookings">${[...C.loan.bookings].reverse().map(A=>o`<li><span>${V(`loan.${A.type}`)} <span class="soft small">${e.day(_(A.date))}${A.note?` · ${A.note}`:""}</span></span>
              <span class="num">${e.money(A.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${V("booking.delete")}: ${V(`loan.${A.type}`)} ${e.money(A.amount)}`} @click=${()=>this.drop(C,A)}>${y(x1)}</button></li>`)}</ul></div>`:m}
      <p class="soft small">${V("loan.estimate")}</p>
      <div class="btn-row">
        <button type="button" class="btn" @click=${()=>this.show({sheet:"edit",id:C.id})}>${V("loan.edit")}</button>
        <button type="button" class="btn btn--quiet" @click=${()=>this.show({sheet:"stop",id:C.id})}>${V("loan.stop")}</button>
      </div>`}sheet(C,H){let{open:V,t:e,store:t,format:M}=this;if(!V)return m;let a="id"in V?C.find(i=>i.id===V.id):void 0;if(V.sheet!=="new"&&!a)return m;let n=async()=>{let{loan:i,amount:A,changes:d}=a,s=k=>t.patchContract("monthly_expenses",a.id,{loan:k,...k?{amount:A,changes:d}:P2(a,H)});await t.attempt(()=>s(null),{text:e("loan.stopped",{name:a.description}),undo:()=>s(i)})&&this.closeSheet()},p=V.sheet==="new"?e("loan.new"):V.sheet==="edit"?e("loan.edit"):V.sheet==="stop"?e("loan.stop"):a.description;return o`<fb-sheet .heading=${p} .closeLabel=${e("common.close")} @closed=${()=>this.open=void 0}>
      ${V.sheet==="detail"?this.detail(a,H):V.sheet==="stop"?o`<p>${e("loan.stop_help",{name:a.description})}</p>
              <div class="btn-row"><button type="button" class="btn btn--danger" @click=${n}>${e("loan.stop")}</button>
                <button type="button" class="btn" @click=${()=>this.show({sheet:"detail",id:a.id})}>${e("common.cancel")}</button></div>`:o`<fb-loan-form .entry=${a} .store=${t} .t=${e} .format=${M}
              @done=${()=>a?this.show({sheet:"detail",id:a.id}):this.closeSheet()}></fb-loan-form>`}
    </fb-sheet>`}render(){let{t:C}=this,H=new Date,V=p5(this.store.data),e=V.map(t=>({r:t,c:L2(t,H)})).sort((t,M)=>M.c.balance-t.c.balance);return o`<div class="stack">
      ${e.length?o`${this.summary(e.map(t=>t.r),e.map(t=>t.c),H)}
            <section class="card loans"><ul>${e.map(({r:t,c:M})=>this.row(t,M,H))}</ul></section>`:o`<section class="card"><h2>${C("loan.empty_title")}</h2><p class="soft">${C("loan.empty")}</p></section>`}
      <button type="button" class="btn add" @click=${()=>this.show({sheet:"new"})}>${y(r1)}${C("loan.new")}</button>
      ${this.sheet(V,H)}
    </div>`}};L1.styles=[S,c`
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
    `],l([x()],L1.prototype,"open",2),l([x()],L1.prototype,"adding",2),l([x()],L1.prototype,"amount",2),l([x()],L1.prototype,"date",2),l([x()],L1.prototype,"note",2),l([x()],L1.prototype,"busy",2),l([c1("#loan-amount")],L1.prototype,"amountInput",2);var U0={people:{title:"count.people",new:"master.new_person"},expense_categories:{title:"master.expense_categories",new:"master.new_category",help:"master.savings_help"},income_categories:{title:"count.income_categories",new:"master.new_category"},payment_methods:{title:"payment.title",new:"payment.new",help:"payment.settings_help"}},N5=[["Girokonto",null],["American Express","Girokonto"],["PayPal (Amex)","American Express"],["PayPal (Girokonto)","Girokonto"],["Bar",null]],d1=class extends b{constructor(){super(...arguments);this.collection="people";this.deleting=!1;this.target="";this.busy=!1;this.addExamples=()=>this.run(async()=>{for(let[C,H]of N5)await this.store.saveMaster("payment_methods",{name:C,via:this.store.data.payment_methods.find(V=>V.name===H)?.id??null})})}get items(){return[...this.store.data[this.collection]].sort((C,H)=>C.name.localeCompare(H.name))}usage(C){let H=this.store.data;if(this.collection==="payment_methods")return{expenses:[...n2(H),...H.variable_expenses].filter(t=>t.payment_method_id===C).length,income:0};let V=this.collection==="people"?"person_id":"category_id",e=t=>t.filter(M=>M[V]===C).length;return{expenses:this.collection==="income_categories"?0:e(H.monthly_expenses)+e(H.periodic_expenses)+e(H.variable_expenses),income:this.collection==="expense_categories"?0:e(H.income)}}edit(C){this.open={...C,limitText:C.limit?this.format.decimal(C.limit):""},this.deleting=!1,this.target=""}close(){this.renderRoot.querySelector("fb-sheet")?.close()}async run(C){this.busy=!0;let H=await this.store.attempt(C);this.busy=!1,H&&this.close()}render(){let{t:C}=this,H=U0[this.collection];return o`<section class="card">
      <div class="head"><h2>${C(H.title)}</h2>
        <button type="button" class="btn btn--small" aria-label=${C(H.new)} @click=${()=>this.edit({name:"",is_savings:!1})}>${y(r1)}${C("contract.new")}</button></div>
      <ul>${this.items.map(V=>{let{expenses:e,income:t}=this.usage(V.id);return o`<li><button type="button" class="row" @click=${()=>this.edit(V)}>
          <span>${"color"in V?o`<span class="person" style="--person:${U(V.color)}">${V.name}</span>`:V.name}
            ${"is_savings"in V&&V.is_savings?o`<span class="soft small">· ${C("master.savings")}</span>`:m}
            ${"limit"in V&&V.limit?o`<span class="soft small">· ${C("limit.limit",{amount:this.format.money(V.limit)})}</span>`:m}
            ${"via"in V&&V.via?o`<span class="soft small">· ${C("payment.via",{name:this.items.find(M=>M.id===V.via)?.name??"—"})}</span>`:m}</span>
          <span class="soft small num">${C("master.entries",{n:e+t})}</span>
        </button></li>`})}</ul>
      ${this.collection==="payment_methods"&&!this.items.length?o`<div class="btn-row"><button type="button" class="btn" ?disabled=${this.busy} @click=${this.addExamples}>${C("payment.examples")}</button></div>
            <p class="soft small">${N5.map(([V])=>V).join(", ")}</p>`:m}
      ${H.help?o`<p class="soft small">${C(H.help)}</p>`:m}
      ${this.open?o`<fb-sheet .heading=${this.deleting?C("master.delete_title",{name:this.open.name}):C(this.open.id?"master.edit":H.new)}
          .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
          ${this.deleting?this.removal(this.open.id):this.form(this.open)}
        </fb-sheet>`:m}
    </section>`}form(C){let{t:H,store:V,collection:e}=this,t=p=>{p.preventDefault();let{id:i,name:A,is_savings:d,limitText:s}=C;this.run(()=>V.saveMaster(e,{...i&&{id:i},name:A.trim(),...e==="expense_categories"&&{is_savings:d,limit:w(s??"")||null},...e==="payment_methods"&&{via:C.via??null,person_id:C.person_id??null}}))},M=(p,i,A,d)=>o`<label class="field">${H(p)}
      <select class="input" @change=${s=>this.open={...C,[i]:s.target.value||null}}>
        <option value="" .selected=${!C[i]}>${H(A)}</option>
        ${d.map(s=>o`<option value=${s.id} .selected=${s.id===C[i]}>${s.name}</option>`)}
      </select></label>`,a=V.data.payment_methods,n=e==="payment_methods"&&!C.id?N5.filter(([p])=>!a.some(i=>i.name.toLowerCase()===p.toLowerCase())):[];return o`<form @submit=${t}>
      ${n.length?o`<div class="btn-row">${n.map(([p,i])=>o`<button type="button" class="chip" aria-pressed=${C.name===p}
              @click=${()=>this.open={...C,name:p,via:a.find(A=>A.name===i)?.id??null}}>${p}</button>`)}</div>`:m}
      <label class="field">${H("master.name")}
        <input class="input" required maxlength="80" autocomplete="off" pattern=".*\\S.*" autofocus .value=${C.name}
          @input=${p=>this.open={...C,name:p.target.value}} />
      </label>
      ${e==="expense_categories"?o`<label class="field">${H("limit.field")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H("limit.none")} .value=${C.limitText??""}
                @input=${p=>this.open={...C,limitText:p.target.value}} /></label>
            <p class="soft small">${H("limit.help")}</p>
            <label class="check"><input type="checkbox" .checked=${!!C.is_savings}
              @change=${p=>this.open={...C,is_savings:p.target.checked}} />${H("master.is_savings")}</label>`:m}
      ${e==="payment_methods"?o`${M("payment.via_field","via","payment.direct",this.items.filter(p=>!C.id||!u1(a,p.id).includes(C.id)))}
            <p class="soft small">${H("payment.via_help")}</p>
            ${M("payment.owner","person_id","field.none",V.data.people)}`:m}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${H("common.save")}</button>
        ${C.id?o`<button type="button" class="btn btn--quiet" @click=${()=>this.deleting=!0}>${H("master.delete")}</button>`:m}
      </div>
    </form>`}removal(C){let{t:H,store:V,collection:e,target:t}=this,{expenses:M,income:a}=this.usage(C),n=this.items.filter(i=>i.id!==C),p=e==="payment_methods";return e!=="income_categories"&&!p&&!n.length?o`<p>${H("master.last")}</p>`:e==="people"&&M?o`<p>${H("master.person_in_use",{n:M})}</p>`:o`
      ${M?o`<label class="field">${H("master.move",{n:M})}
            <select class="input" @change=${i=>this.target=i.target.value}>
              <option value="">${H(p?"payment.none":"master.choose")}</option>
              ${n.map(i=>o`<option value=${i.id} .selected=${i.id===t}>${i.name}</option>`)}
            </select></label>`:o`<p>${H(a?"master.income_lost":"master.unused",{n:a})}</p>`}
      <div class="btn-row">
        <button type="button" class="btn btn--danger" ?disabled=${this.busy||M>0&&!t&&!p}
          @click=${()=>this.run(()=>V.deleteMaster(e,C,t||null,a>0))}>${H("master.delete")}</button>
        <button type="button" class="btn" @click=${()=>this.deleting=!1}>${H("common.cancel")}</button>
      </div>`}};d1.styles=[S,c`
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      li + li { border-top: 1px solid var(--border); }
      .row { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-2) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
    `],l([Z()],d1.prototype,"collection",2),l([x()],d1.prototype,"open",2),l([x()],d1.prototype,"deleting",2),l([x()],d1.prototype,"target",2),l([x()],d1.prototype,"busy",2);var p2=class extends b{step(L){this.store.showMonth(T(this.store.month,L))}render(){let L=this.t;return o`
      <button type="button" class="icon-btn" aria-label=${L("month.previous")} @click=${()=>this.step(-1)}>${y(g5)}</button>
      <button type="button" class="name" title=${L("month.today")} aria-live="polite" @click=${()=>this.store.showMonth(O(new Date))}>
        ${this.format.month(this.store.month)}
      </button>
      <button type="button" class="icon-btn" aria-label=${L("month.next")} @click=${()=>this.step(1)}>${y(b5)}</button>
    `}};p2.styles=[S,c`
      :host { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
    `];var m2=class extends b{get month(){return this.store.month}render(){let L=this.store.data,C=B2(L,this.month),H=new Date;return o`<div class="grid">
        <div class="stack">${this.available(L,C,H)}${this.settlement(L,C)}</div>
        <div class="stack">${this.limits(L,H)}${this.specials(L)}${this.comingUp(L,H)}${this.table(L,C)}</div>
      </div>`}available(L,C,H){let{t:V,format:e,month:t}=this,M=e.month(t);if(!C.totalIncome)return o`<section class="card"><h2>${V("left.title",{month:M})}</h2><p class="soft">${V("left.no_income")}</p></section>`;let a=t1(C.budget),n=[["table.income",C.totalIncome],["left.fixed",-(t1(C.ownFixed)+t1(C.ownPeriodic)+C.baseLoad.total)],["left.variable",-(t1(C.ownVariable)+C.consumption.total)],["table.savings",-t1(C.savings)]];return o`<section class="card">
      <h2>${V(t<O(H)?"left.past":"left.title",{month:M})}</h2>
      <p class="transfer__amount num ${a<-.005?"minus":""}">${e.money(a)}</p>
      <div>${L.people.map(p=>o`<p class="line"><span class="person" style="--person:${U(p.color)}">${p.name}</span><span class="num ${C.budget[p.id]<-.005?"minus":""}">${e.money(C.budget[p.id])}</span></p>`)}</div>
      <div class="part soft small">${n.filter(([,p])=>Math.abs(p)>.005).map(([p,i])=>o`<p class="line"><span>${V(p)}</span><span class="num">${e.money(i)}</span></p>`)}</div>
    </section>`}settlement(L,C){let H=this.t,V=L.household.variable_enabled,e=l5(L.people,c3(C.baseLoad.balance,C.consumption.balance)),t=C.baseLoad.total+C.consumption.total<.005;return o`<section class="card">
      <h2>${H("settle.title")}</h2>
      ${!C.totalIncome&&!t?o`<p class="soft">${H("settle.no_income")}</p>`:o`
            ${e.length?e.map(M=>o`<div>
                    <p class="transfer__amount num">${this.format.money(M.amount)}</p>
                    <p>${H("settle.pays",{from:M.from.name,to:M.to.name})}</p>
                  </div>`):o`<p class="even">${y(f5)}${H("settle.even")}</p>`}
            ${this.settlePart(L,"base_load",C.baseLoad.balance)}
            ${V?this.settlePart(L,"consumption",C.consumption.balance):m}
          `}
    </section>`}settlePart(L,C,H){let V=this.t,e=l5(L.people,H),t=L.monthly_settlements.find(p=>p.part===C&&p.month.slice(0,7)===this.month),M=t&&this.format.money(t.amount),a=e.reduce((p,i)=>p+i.amount,0),n=t&&e.length===1&&t.payer_id!==null&&t.payer_id!==e[0].from.id;return o`<div class="part">
      <h3>${V(`settle.${C}`)}</h3>
      ${e.length?e.map(p=>o`<p class="line"><span class="who">${p.from.name} ${y(u5)} ${p.to.name}</span>
              <span class="num">${this.format.money(p.amount)}</span></p>`):o`<p>${V("settle.even")}</p>`}
      <p class="soft small">
        ${t?t.settled_at?V("settle.done",{date:this.format.day(new Date(t.settled_at)),amount:M}):V("settle.done_undated",{amount:M}):V(C==="consumption"&&this.month===O(new Date)?"settle.running":"settle.open")}
        ${t&&(n||Math.abs(t.amount-a)>.005)?o`<strong>${V("settle.changed")}</strong>`:m}
      </p>
      <button type="button" class="btn btn--small" @click=${()=>this.toggle(C,e,!!t)}>
        ${V(t?"settle.unmark":"settle.mark")}
      </button>
    </div>`}toggle(L,C,H){let{store:V,month:e}=this,t=C.length===1?C[0]:void 0,M=Math.round(C.reduce((a,n)=>a+n.amount,0)*100)/100;V.attempt(()=>H?V.unsettle(e,L):V.settle(e,L,M,t?.from.id??null,t?.to.id??null))}limits(L,C){let{t:H,format:V}=this,e=_2(L,this.month);if(!e.length)return m;let t=y3(this.month,C);return o`<section class="card">
      <div><h2>${H("limit.title")}</h2>${t?o`<p class="soft small">${H(t===1?"limit.last_day":"limit.days",{n:t})}</p>`:m}</div>
      ${e.map(M=>F2(M,H,V))}
    </section>`}specials(L){let{t:C,format:H}=this,V=[...L.monthly_expenses,...L.periodic_expenses].flatMap(e=>e.specials.filter(t=>t.date.startsWith(this.month)).map(t=>({r:e,s:t})));return V.length?o`<section class="card">
      <h2>${C("special.title")}</h2>
      ${V.map(({r:e,s:t})=>o`<p class="line"><span>${e.description} <span class="soft small">${t.note??C(t.amount<0?"special.refund":"special.cost")}, ${H.day(_(t.date))}</span></span><span class="num">${H.money(t.amount)}</span></p>`)}
    </section>`:m}comingUp(L,C){let H=this.t,V=Z3(L,C),e=u3(L,C);return!V.length&&!e.length?m:o`<section class="card">
      ${V.length?o`<div class="coming">${y(O5)}
            <div>
              <h3>${H("coming.deadlines")}</h3>
              ${V.map(t=>o`<p class="line"><span>${t.expense.description}</span>
                  <span class="num ${b2(t.deadline,C)<=7?"minus":"soft"}">${H("coming.until",{date:this.format.day(t.deadline)})}</span></p>`)}
            </div>
          </div>`:m}
      ${e.length?o`<div class="coming">${y(Z5)}
            <div>
              <h3>${H("coming.payments")}</h3>
              ${e.map(t=>o`<p class="line"><span>${t.expense.description} <span class="soft small">${this.format.day(t.date)}</span></span>
                  <span class="num">${this.format.money(t.amount)}</span></p>`)}
            </div>
          </div>`:m}
    </section>`}table(L,C){let H=this.t,V=L.people,e=[["table.own_fixed",C.ownFixed],["table.own_periodic",C.ownPeriodic],["table.own_variable",C.ownVariable],["table.shared_fixed",C.sharedFixed],["table.shared_periodic",C.sharedPeriodic],["table.shared_variable",C.sharedVariable],["table.balance_base",C.baseLoad.balance],["table.balance_variable",C.consumption.balance],["table.savings",C.savings]],t=(a,n)=>o`<td class="num ${n&&a<-.005?"minus":""}">${this.format.money(a)}</td>`,M=(a,n,p=!1)=>o`<tr class=${p?"sum":""}>
      <th scope="row">${H(a)}</th>
      ${V.map(i=>t(n[i.id],p))}${t(t1(n),p)}
    </tr>`;return o`<details class="card all">
      <summary>${H("table.title")}</summary>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${H("table.position")}</th>
            ${V.map(a=>o`<th scope="col">${a.name}</th>`)}<th scope="col">${H("common.total")}</th></tr></thead>
          <tbody>
            ${M("table.income",C.income,!0)}
            <tr><th scope="row">${H("table.share")}</th>
              ${V.map(a=>o`<td class="num">${this.format.percent(C.share[a.id])}</td>`)}<td></td></tr>
            ${e.filter(([,a])=>V.some(n=>Math.abs(a[n.id])>.005)).map(([a,n])=>M(a,n))}
            ${M("table.expenses",C.expenses,!0)}
            ${M("table.budget",C.budget,!0)}
          </tbody>
        </table>
      </div>
    </details>`}};m2.styles=[S,R2,c`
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
    `];var G0=[7,14,30,60],T1=class extends b{constructor(){super(...arguments);this.busy=!1}connectedCallback(){super.connectedCallback(),this.load()}load(){return this.store.attempt(async()=>this.value=await this.store.reminders())}async save(C){let H={...this.value,...C};this.value=H,await this.store.attempt(()=>this.store.setReminders(H.recipients,H.days))||await this.load()}async test(){this.busy=!0,await this.store.attempt(()=>this.store.testReminders(),{text:this.t("remind.sent")}),this.busy=!1}render(){let{t:C,value:H}=this;if(!H)return m;let{recipients:V,days:e,options:t}=H,M=(a,n)=>this.save({recipients:n?[...V,a]:V.filter(p=>p!==a)});return o`<section class="card">
      <h2>${C("remind.title")}</h2>
      <p class="soft">${C("remind.text")}</p>
      ${t.length?o`<div class="group" role="group" aria-labelledby="who"><span class="label" id="who">${C("remind.recipients")}</span>
            ${t.map(a=>o`<label class="check"><input type="checkbox" .checked=${H1(V.includes(a.action))}
                @change=${n=>M(a.action,n.target.checked)} />${a.name}</label>`)}</div>`:o`<p>${C("remind.none")}</p>`}
      ${V.length?o`<label class="field">${C("remind.days")}
              <select class="input" @change=${a=>this.save({days:+a.target.value})}>
                ${G0.map(a=>o`<option value=${a} .selected=${a===e}>${C("notice.days",{n:a})}</option>`)}
              </select></label>
            <button type="button" class="btn" ?disabled=${this.busy} @click=${this.test}>${C("remind.test")}</button>`:m}
    </section>`}};T1.styles=[S,c`
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; cursor: pointer; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
      .btn { align-self: flex-start; }
    `],l([x()],T1.prototype,"value",2),l([x()],T1.prototype,"busy",2);var C0=(r,L)=>{let C=L?";":",",H=V=>V===null?"":typeof V=="number"?L?String(V).replace(".",","):String(V):/[";,\r\n]/.test(V)?`"${V.replaceAll('"','""')}"`:V;return"\uFEFF"+r.map(V=>V.map(H).join(C)).join(`\r
`)},H0=(r,L,C,H)=>{let V=(d,s)=>d.find(k=>k.id===s)?.name??"",e=d=>V(r.people,d),t=d=>V(r.expense_categories,d),M=(...d)=>d.map(s=>C(`csv.${s}`)),a=d=>Math.round(d*100)/100;if(L==="income")return[M("month","person","category","amount"),...[...r.income].sort((d,s)=>d.month.localeCompare(s.month)).map(d=>[d.month.slice(0,7),e(d.person_id),V(r.income_categories,d.category_id),d.amount])];if(L==="specials")return[M("date","description","category","person","kind","amount","note"),...[...r.monthly_expenses,...r.periodic_expenses].flatMap(d=>d.specials.map(s=>({r:d,s}))).sort((d,s)=>d.s.date.localeCompare(s.s.date)).map(({r:d,s})=>[s.date,d.description,t(d.category_id),e(d.person_id),C(`kind.${d.kind}`),s.amount,s.note])];if(L==="bookings")return[M("date","category","place","person","kind","amount","note","payment"),...[...r.variable_expenses].sort((d,s)=>d.date.localeCompare(s.date)).map(d=>[d.date,t(d.category_id),d.place,e(d.person_id),C(`kind.${d.kind}`),d.amount,d.note,V(r.payment_methods,d.payment_method_id??"")||null])];let n=d=>D(d,O(H)),p=d=>[d.description,t(d.category_id),e(d.person_id),C(`kind.${d.kind}`),n(d)],i=d=>[d.amount.toFixed(2),...d.changes.map(s=>`${s.from.slice(0,7)}: ${s.amount.toFixed(2)}`)].join(", "),A=d=>[d.valid_from,d.valid_until,d.notice_period_days,d.renewal_date,d.changes.length?i(d):null,V(r.payment_methods,d.payment_method_id??"")||null];return[M("type","description","category","person","kind","amount","interval","due","per_month","valid_from","valid_until","notice","renewal","changes","payment"),...r.monthly_expenses.map(d=>[C("csv.monthly"),...p(d),1,null,n(d),...A(d)]),...r.periodic_expenses.map(d=>[C("csv.periodic"),...p(d),d.interval_months,G(v1(d,H)),a(n(d)/d.interval_months),...A(d)])]};async function I5(r,L,C){let H=new File([L],r,{type:C});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[H]}))try{await navigator.share({files:[H]});return}catch(t){if(t instanceof DOMException&&t.name==="AbortError")return}let V=URL.createObjectURL(H),e=Object.assign(document.createElement("a"),{href:V,download:r});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(V),6e4)}var Q0=["people","expense_categories","income_categories","payment_methods"],K0=["expenses","specials","bookings","income"],l2=class extends b{set(L){this.store.attempt(()=>this.store.setHousehold(L)).then(()=>this.requestUpdate())}household(){let{t:L}=this,{name:C,mode:H,variable_enabled:V}=this.store.data.household,e=t=>o`<label class="option">
      <input type="radio" name="mode" .checked=${H1(H===t)} @change=${()=>this.set({mode:t})} />
      <span>${L(`settings.${t}`)}</span><span class="soft small">${L(`settings.${t}_help`)}</span>
    </label>`;return o`<section class="card">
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
    </section>`}exports(){let{t:L,store:C}=this,H=C.data,V=G(new Date),e=()=>I5(`familienbudget-${V}.json`,JSON.stringify({format:2,created_at:new Date().toISOString(),...H},null,2),"application/json"),t=a=>I5(`familienbudget-${L(`csv.file_${a}`)}-${V}.csv`,C0(H0(H,a,n=>L(n),new Date),L("csv.german")==="1"),"text/csv"),M=(a,n)=>o`<button type="button" class="btn" @click=${n}>${y(y5)}${a}</button>`;return o`
      <section class="card">
        <h2>${L("export.title")}</h2>
        <p class="soft">${L("export.text")}</p>
        <div class="btn-row">${M(L("export.button"),e)}</div>
      </section>
      <section class="card">
        <h2>${L("csv.title")}</h2>
        <p class="soft">${L("csv.text")}</p>
        <div class="btn-row">${K0.filter(a=>(a!=="bookings"||H.variable_expenses.length)&&(a!=="specials"||[...H.monthly_expenses,...H.periodic_expenses].some(n=>n.specials.length))).map(a=>M(L(`csv.${a}`),()=>t(a)))}</div>
      </section>`}render(){let{store:L,t:C,format:H}=this;return o`<div class="stack">
      <h1>${C("tab.settings")}</h1>
      ${this.household()}
      ${Q0.map(V=>o`<fb-master-list .collection=${V} .store=${L} .t=${C} .format=${H}></fb-master-list>`)}
      <fb-reminder-settings .store=${L} .t=${C} .format=${H}></fb-reminder-settings>
      ${this.exports()}
      <fb-import-card replace .store=${L} .t=${C} .format=${H}></fb-import-card>
    </div>`}};l2.styles=[S,c`
      .option { display: grid; grid-template-columns: auto 1fr; gap: 0 var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { grid-column: 2; }
    `];var j0=10,Z1=class extends b{constructor(){super(...arguments);this.names=["",""];this.error="";this.busy=!1;this.submit=async C=>{C.preventDefault(),this.busy=!0,this.error="";try{await this.store.start(this.names.map(H=>H.trim()).filter(Boolean))}catch(H){this.error=G1(H)}this.busy=!1}}render(){let C=this.t;return o`<div class="stack">
      <h1>${C("setup.title")}</h1>
      <p class="soft">${C("setup.text")}</p>
      <fb-import-card .store=${this.store} .t=${C} .format=${this.format}></fb-import-card>
      <section class="card">
        <h2>${C("setup.fresh")}</h2>
        <p class="soft">${C("setup.fresh_text")}</p>
        <form @submit=${this.submit}>
          ${this.names.map((H,V)=>o`<label class="field">${C("setup.person",{n:V+1})}
              <input class="input" maxlength="80" autocomplete="off" .value=${H}
                @input=${e=>this.names=this.names.with(V,e.target.value)} />
            </label>`)}
          <button type="button" class="btn" ?disabled=${this.names.length>=j0} @click=${()=>this.names=[...this.names,""]}>
            ${y(r1)}${C("setup.add_person")}
          </button>
          ${this.error?o`<p class="error-text" role="alert">${this.error}</p>`:m}
          <button class="btn btn--primary" ?disabled=${this.busy||!this.names.some(H=>H.trim())}>${C("setup.start")}</button>
        </form>
      </section>
    </div>`}};Z1.styles=[S,c`form { display: contents; } .btn { align-self: flex-start; }`],l([x()],Z1.prototype,"names",2),l([x()],Z1.prototype,"error",2),l([x()],Z1.prototype,"busy",2);var h1=class extends E{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return o`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${y(i2)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};h1.styles=[S,c`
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
    `],l([Z()],h1.prototype,"heading",2),l([Z({attribute:"close-label"})],h1.prototype,"closeLabel",2),l([c1("dialog")],h1.prototype,"dialog",2);var X=class extends b{constructor(){super(...arguments);this.type="monthly_expenses";this.contractId="";this.amount="";this.refund=!1;this.date=G(new Date);this.note="";this.busy=!1;this.add=async C=>{C.preventDefault();let H=w(this.amount);if(!H||!this.date)return this.amountInput.focus();let V=this.contract.specials,e={id:Q2(),date:this.date,amount:this.refund?-H:H,note:this.note.trim()||null};this.busy=!0;let t=await this.store.attempt(()=>this.save([...V,e]),{text:this.t("booking.booked",{text:this.format.money(e.amount)}),undo:()=>this.save(this.contract.specials.filter(M=>M.id!==e.id))});this.busy=!1,t&&(this.amount="",this.note="")}}get contract(){return this.store.data[this.type].find(C=>C.id===this.contractId)}save(C){return this.store.patchContract(this.type,this.contractId,{specials:C})}drop(C){this.store.attempt(()=>this.save(this.contract.specials.filter(H=>H.id!==C.id)),{text:this.t("booking.deleted",{text:this.format.money(C.amount)}),undo:()=>this.save([...this.contract.specials,C])})}render(){let{t:C,format:H,contract:V}=this;if(!V)return m;let e=t=>t.target.value;return o`<div class="stack">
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
      ${V.specials.length?o`<ul>${[...V.specials].reverse().map(t=>o`<li><span>${t.note??C(t.amount<0?"special.refund":"special.cost")} <span class="soft small">${H.day(_(t.date))}</span></span>
              <span class="num">${H.money(t.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${C("booking.delete")}: ${H.money(t.amount)}, ${H.day(_(t.date))}`} @click=${()=>this.drop(t)}>${y(x1)}</button></li>`)}</ul>`:m}
    </div>`}};X.styles=[S,c`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 52px; }
      li + li { border-top: 1px solid var(--border); }
      li span:first-child { overflow-wrap: anywhere; }
      .stack { gap: var(--sp-5); }
    `],l([Z()],X.prototype,"type",2),l([Z()],X.prototype,"contractId",2),l([x()],X.prototype,"amount",2),l([x()],X.prototype,"refund",2),l([x()],X.prototype,"date",2),l([x()],X.prototype,"note",2),l([x()],X.prototype,"busy",2),l([c1("#amount")],X.prototype,"amountInput",2);var q0={type:"",person:"",kind:""},Y0={monthly:"monthly_expenses",periodic:"periodic_expenses",variable:"variable_expenses"},Q1=class extends b{constructor(){super(...arguments);this.filter=q0}get filtered(){return!!(this.filter.type||this.filter.person||this.filter.kind)}filters(){let{t:C,filter:H}=this,{people:V,household:e}=this.store.data,t=(M,a,n)=>o`<label class="field small">${C(M)}
      <select class="input" @change=${p=>this.filter={...H,[a]:p.target.value}}>
        ${[["",C("common.all")],...n].map(([p,i])=>o`<option value=${p} .selected=${p===H[a]}>${i}</option>`)}
      </select>
    </label>`;return o`<div class="filters">
      ${t("expenses.segments","type",[["monthly",C("expenses.monthly")],["periodic",C("expenses.periodic")],...e.variable_enabled?[["variable",C("expenses.variable")]]:[]])}
      ${t("field.contract_payer","person",V.map(M=>[M.id,M.name]))}
      ${t("field.kind","kind",[["shared",C("kind.shared")],["own",C("kind.own")]])}
    </div>`}legend(){return o`<div class="legend small">${this.store.data.people.map(C=>o`<span class="person" style="--person:${U(C.color)}">${C.name}</span>`)}</div>`}bars(C,H,V){let{format:e}=this,t=this.store.data.people,M=C.reduce((n,p)=>n+p.total,0),a=Math.max(...C.map(n=>n.total));return o`<div class="bars">
      ${C.map(n=>o`<details>
          <summary>
            <span class="head"><span>${n.name}</span><strong class="num">${e.money(n.total)}</strong></span>
            <span class="bar" style="width:${n.total/a*100}%" aria-hidden="true">
              ${t.filter(p=>n.people[p.id]>0).map(p=>o`<i style="flex:${n.people[p.id]};--person:${U(p.color)}"></i>`)}
            </span>
            <span class="head soft small">${H(n,M)}</span>
          </summary>
          <div class="detail">
            ${t.map(p=>o`<p class="line small"><span class="person" style="--person:${U(p.color)}">${p.name}</span><span class="num">${e.money(n.people[p.id]??0)}</span></p>`)}
            ${V?.(n)??m}
          </div>
        </details>`)}
      <p class="line total" style="padding-top:var(--sp-3)"><span>${this.t("common.total")}</span><span class="num">${e.money(M)}</span></p>
    </div>`}comparison(C){let{t:H,format:V}=this,e=this.store.data.expense_categories.find(a=>a.id===C.id)?.limit;if(e&&!this.filtered){let a=C.total-e;return o`<span class=${a>.005?"up":""}>${a>.005?H("limit.over",{amount:V.money(a)}):H("limit.limit",{amount:V.money(e)})}</span>`}if(C.average<.005)return m;let t=C.total-C.average,M=Math.abs(t)>C.average*.15&&Math.abs(t)>5;return o`<span>${H("stats.average",{amount:V.money(C.average)})}
      ${M?o`<span class=${t>0?"up":"down"}>${t>0?"▲":"▼"} ${V.money(Math.abs(t))}</span>`:m}</span>`}show(C){let H={category:C.id,segment:Y0[this.filter.type||C.mainType]};this.dispatchEvent(new CustomEvent("show-category",{detail:H}))}render(){let{t:C,format:H,store:V,filter:e}=this,t=V.data,M=H.month(V.month),{year:a}=W(`${V.month}-01`),n=f3(t,V.month,e),p=g3(t,V.month,e,C("stats.no_place"),C("stats.other_places")),i=d=>(s,k)=>o`<span>${C(d,{percent:H.percent(s.total/k)})}</span>`,A=o`<p class="soft">${C(this.filtered?"expenses.no_match":"expenses.empty")}</p>`;return o`<div class="stack">
      ${this.filters()}
      <div class="grid">
        <section class="card">
          <h2>${C("stats.categories",{month:M})}</h2>
          ${n.length?o`${this.legend()}
                ${this.bars(n,(d,s)=>o`${i("stats.share")(d,s)}${this.comparison(d)}`,d=>o`<button type="button" class="btn btn--small" @click=${()=>this.show(d)}>${C("stats.show_entries")}</button>`)}
                ${t.household.mode==="cash"?o`<p class="soft small">${C("stats.accrual_note")}</p>`:m}`:A}
        </section>
        <div class="stack">
          <section class="card">
            <h2>${C(this.filtered?"stats.year_filtered":"stats.year",{year:a})}</h2>
            <fb-year-chart .months=${b3(t,a,e)} .month=${V.month} .t=${C} .format=${H}></fb-year-chart>
            ${this.filtered?o`<p class="soft small">${C("stats.filter_note")}</p>`:m}
          </section>
          ${t.household.variable_enabled&&(!e.type||e.type==="variable")?o`<section class="card">
                <h2>${C("stats.places",{month:M})}</h2>
                ${p.length?o`${this.legend()}${this.bars(p,i("stats.share_variable"))}`:A}
              </section>`:m}
        </div>
      </div>
    </div>`}};Q1.styles=[S,c`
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
    `],l([x()],Q1.prototype,"filter",2);B("fb-sheet",h1);B("fb-month-nav",p2);B("fb-booking-form",i1);B("fb-contract-form",V1);B("fb-specials-editor",X);B("fb-debt-chart",o1);B("fb-accounts-view",Y);B("fb-loan-plan",a1);B("fb-loan-form",R);B("fb-loans-view",L1);B("fb-expenses-view",n1);B("fb-income-view",d2);B("fb-import-card",A1);B("fb-setup-view",Z1);B("fb-overview-view",m2);B("fb-master-list",d1);B("fb-reminder-settings",T1);B("fb-settings-view",l2);B("fb-year-chart",M1);B("fb-stats-view",Q1);B("family-budget-panel",J);console.info("Familienbudget 0.10.0");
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
