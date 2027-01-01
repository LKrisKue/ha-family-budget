/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var X3=Object.defineProperty;var Y3=Object.getOwnPropertyDescriptor;var l=(M,L,C,H)=>{for(var V=H>1?void 0:H?Y3(L,C):L,e=M.length-1,r;e>=0;e--)(r=M[e])&&(V=(H?r(L,C,V):r(V))||V);return H&&V&&X3(L,C,V),V};var P=(M,L)=>{customElements.get(M)||customElements.define(M,L)};var l2=globalThis,s2=l2.ShadowRoot&&(l2.ShadyCSS===void 0||l2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,K2=Symbol(),I5=new WeakMap,K1=class{constructor(L,C,H){if(this._$cssResult$=!0,H!==K2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=L,this.t=C}get styleSheet(){let L=this.o,C=this.t;if(s2&&L===void 0){let H=C!==void 0&&C.length===1;H&&(L=I5.get(C)),L===void 0&&((this.o=L=new CSSStyleSheet).replaceSync(this.cssText),H&&I5.set(C,L))}return L}toString(){return this.cssText}},W5=M=>new K1(typeof M=="string"?M:M+"",void 0,K2),u=(M,...L)=>{let C=M.length===1?M[0]:L.reduce((H,V,e)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(V)+M[e+1],M[0]);return new K1(C,M,K2)},z5=(M,L)=>{if(s2)M.adoptedStyleSheets=L.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of L){let H=document.createElement("style"),V=l2.litNonce;V!==void 0&&H.setAttribute("nonce",V),H.textContent=C.cssText,M.appendChild(H)}},q2=s2?M=>M:M=>M instanceof CSSStyleSheet?(L=>{let C="";for(let H of L.cssRules)C+=H.cssText;return W5(C)})(M):M;var{is:J3,defineProperty:C0,getOwnPropertyDescriptor:H0,getOwnPropertyNames:V0,getOwnPropertySymbols:L0,getPrototypeOf:e0}=Object,v2=globalThis,U5=v2.trustedTypes,r0=U5?U5.emptyScript:"",M0=v2.reactiveElementPolyfillSupport,q1=(M,L)=>M,j1={toAttribute(M,L){switch(L){case Boolean:M=M?r0:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,L){let C=M;switch(L){case Boolean:C=M!==null;break;case Number:C=M===null?null:Number(M);break;case Object:case Array:try{C=JSON.parse(M)}catch{C=null}}return C}},x2=(M,L)=>!J3(M,L),G5={attribute:!0,type:String,converter:j1,reflect:!1,useDefault:!1,hasChanged:x2};Symbol.metadata??=Symbol("metadata"),v2.litPropertyMetadata??=new WeakMap;var d1=class extends HTMLElement{static addInitializer(L){this._$Ei(),(this.l??=[]).push(L)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(L,C=G5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(L)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(L,C),!C.noAccessor){let H=Symbol(),V=this.getPropertyDescriptor(L,H,C);V!==void 0&&C0(this.prototype,L,V)}}static getPropertyDescriptor(L,C,H){let{get:V,set:e}=H0(this.prototype,L)??{get(){return this[C]},set(r){this[C]=r}};return{get:V,set(r){let t=V?.call(this);e?.call(this,r),this.requestUpdate(L,t,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(L){return this.elementProperties.get(L)??G5}static _$Ei(){if(this.hasOwnProperty(q1("elementProperties")))return;let L=e0(this);L.finalize(),L.l!==void 0&&(this.l=[...L.l]),this.elementProperties=new Map(L.elementProperties)}static finalize(){if(this.hasOwnProperty(q1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q1("properties"))){let C=this.properties,H=[...V0(C),...L0(C)];for(let V of H)this.createProperty(V,C[V])}let L=this[Symbol.metadata];if(L!==null){let C=litPropertyMetadata.get(L);if(C!==void 0)for(let[H,V]of C)this.elementProperties.set(H,V)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let V=this._$Eu(C,H);V!==void 0&&this._$Eh.set(V,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(L){let C=[];if(Array.isArray(L)){let H=new Set(L.flat(1/0).reverse());for(let V of H)C.unshift(q2(V))}else L!==void 0&&C.push(q2(L));return C}static _$Eu(L,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof L=="string"?L.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(L=>this.enableUpdating=L),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(L=>L(this))}addController(L){(this._$EO??=new Set).add(L),this.renderRoot!==void 0&&this.isConnected&&L.hostConnected?.()}removeController(L){this._$EO?.delete(L)}_$E_(){let L=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(L.set(H,this[H]),delete this[H]);L.size>0&&(this._$Ep=L)}createRenderRoot(){let L=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return z5(L,this.constructor.elementStyles),L}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(L=>L.hostConnected?.())}enableUpdating(L){}disconnectedCallback(){this._$EO?.forEach(L=>L.hostDisconnected?.())}attributeChangedCallback(L,C,H){this._$AK(L,H)}_$ET(L,C){let H=this.constructor.elementProperties.get(L),V=this.constructor._$Eu(L,H);if(V!==void 0&&H.reflect===!0){let e=(H.converter?.toAttribute!==void 0?H.converter:j1).toAttribute(C,H.type);this._$Em=L,e==null?this.removeAttribute(V):this.setAttribute(V,e),this._$Em=null}}_$AK(L,C){let H=this.constructor,V=H._$Eh.get(L);if(V!==void 0&&this._$Em!==V){let e=H.getPropertyOptions(V),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:j1;this._$Em=V;let t=r.fromAttribute(C,e.type);this[V]=t??this._$Ej?.get(V)??t,this._$Em=null}}requestUpdate(L,C,H,V=!1,e){if(L!==void 0){let r=this.constructor;if(V===!1&&(e=this[L]),H??=r.getPropertyOptions(L),!((H.hasChanged??x2)(e,C)||H.useDefault&&H.reflect&&e===this._$Ej?.get(L)&&!this.hasAttribute(r._$Eu(L,H))))return;this.C(L,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(L,C,{useDefault:H,reflect:V,wrapped:e},r){H&&!(this._$Ej??=new Map).has(L)&&(this._$Ej.set(L,r??C??this[L]),e!==!0||r!==void 0)||(this._$AL.has(L)||(this.hasUpdated||H||(C=void 0),this._$AL.set(L,C)),V===!0&&this._$Em!==L&&(this._$Eq??=new Set).add(L))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let L=this.scheduleUpdate();return L!=null&&await L,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[V,e]of this._$Ep)this[V]=e;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[V,e]of H){let{wrapped:r}=e,t=this[V];r!==!0||this._$AL.has(V)||t===void 0||this.C(V,void 0,e,t)}}let L=!1,C=this._$AL;try{L=this.shouldUpdate(C),L?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw L=!1,this._$EM(),H}L&&this._$AE(C)}willUpdate(L){}_$AE(L){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(L)),this.updated(L)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(L){return!0}update(L){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(L){}firstUpdated(L){}};d1.elementStyles=[],d1.shadowRootOptions={mode:"open"},d1[q1("elementProperties")]=new Map,d1[q1("finalized")]=new Map,M0?.({ReactiveElement:d1}),(v2.reactiveElementVersions??=[]).push("2.1.2");var X2=globalThis,Q5=M=>M,c2=X2.trustedTypes,K5=c2?c2.createPolicy("lit-html",{createHTML:M=>M}):void 0,Y2="$lit$",p1=`lit$${Math.random().toFixed(9).slice(2)}$`,J2="?"+p1,t0=`<${J2}>`,f1=document,Y1=()=>f1.createComment(""),J1=M=>M===null||typeof M!="object"&&typeof M!="function",C5=Array.isArray,C3=M=>C5(M)||typeof M?.[Symbol.iterator]=="function",j2=`[ 	
\f\r]`,X1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,q5=/-->/g,j5=/>/g,h1=RegExp(`>|${j2}(?:([^\\s"'>=/]+)(${j2}*=${j2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),X5=/'/g,Y5=/"/g,H3=/^(?:script|style|textarea|title)$/i,H5=M=>(L,...C)=>({_$litType$:M,strings:L,values:C}),o=H5(1),W=H5(2),K0=H5(3),Y=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),J5=new WeakMap,S1=f1.createTreeWalker(f1,129);function V3(M,L){if(!C5(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return K5!==void 0?K5.createHTML(L):L}var L3=(M,L)=>{let C=M.length-1,H=[],V,e=L===2?"<svg>":L===3?"<math>":"",r=X1;for(let t=0;t<C;t++){let a=M[t],n,A,i=-1,m=0;for(;m<a.length&&(r.lastIndex=m,A=r.exec(a),A!==null);)m=r.lastIndex,r===X1?A[1]==="!--"?r=q5:A[1]!==void 0?r=j5:A[2]!==void 0?(H3.test(A[2])&&(V=RegExp("</"+A[2],"g")),r=h1):A[3]!==void 0&&(r=h1):r===h1?A[0]===">"?(r=V??X1,i=-1):A[1]===void 0?i=-2:(i=r.lastIndex-A[2].length,n=A[1],r=A[3]===void 0?h1:A[3]==='"'?Y5:X5):r===Y5||r===X5?r=h1:r===q5||r===j5?r=X1:(r=h1,V=void 0);let d=r===h1&&M[t+1].startsWith("/>")?" ":"";e+=r===X1?a+t0:i>=0?(H.push(n),a.slice(0,i)+Y2+a.slice(i)+p1+d):a+p1+(i===-2?t:d)}return[V3(M,e+(M[C]||"<?>")+(L===2?"</svg>":L===3?"</math>":"")),H]},C2=class M{constructor({strings:L,_$litType$:C},H){let V;this.parts=[];let e=0,r=0,t=L.length-1,a=this.parts,[n,A]=L3(L,C);if(this.el=M.createElement(n,H),S1.currentNode=this.el.content,C===2||C===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(V=S1.nextNode())!==null&&a.length<t;){if(V.nodeType===1){if(V.hasAttributes())for(let i of V.getAttributeNames())if(i.endsWith(Y2)){let m=A[r++],d=V.getAttribute(i).split(p1),s=/([.?@])?(.*)/.exec(m);a.push({type:1,index:e,name:s[2],strings:d,ctor:s[1]==="."?Z2:s[1]==="?"?h2:s[1]==="@"?S2:b1}),V.removeAttribute(i)}else i.startsWith(p1)&&(a.push({type:6,index:e}),V.removeAttribute(i));if(H3.test(V.tagName)){let i=V.textContent.split(p1),m=i.length-1;if(m>0){V.textContent=c2?c2.emptyScript:"";for(let d=0;d<m;d++)V.append(i[d],Y1()),S1.nextNode(),a.push({type:2,index:++e});V.append(i[m],Y1())}}}else if(V.nodeType===8)if(V.data===J2)a.push({type:2,index:e});else{let i=-1;for(;(i=V.data.indexOf(p1,i+1))!==-1;)a.push({type:7,index:e}),i+=p1.length-1}e++}}static createElement(L,C){let H=f1.createElement("template");return H.innerHTML=L,H}};function g1(M,L,C=M,H){if(L===Y)return L;let V=H!==void 0?C._$Co?.[H]:C._$Cl,e=J1(L)?void 0:L._$litDirective$;return V?.constructor!==e&&(V?._$AO?.(!1),e===void 0?V=void 0:(V=new e(M),V._$AT(M,C,H)),H!==void 0?(C._$Co??=[])[H]=V:C._$Cl=V),V!==void 0&&(L=g1(M,V._$AS(M,L.values),V,H)),L}var u2=class{constructor(L,C){this._$AV=[],this._$AN=void 0,this._$AD=L,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(L){let{el:{content:C},parts:H}=this._$AD,V=(L?.creationScope??f1).importNode(C,!0);S1.currentNode=V;let e=S1.nextNode(),r=0,t=0,a=H[0];for(;a!==void 0;){if(r===a.index){let n;a.type===2?n=new _1(e,e.nextSibling,this,L):a.type===1?n=new a.ctor(e,a.name,a.strings,this,L):a.type===6&&(n=new f2(e,this,L)),this._$AV.push(n),a=H[++t]}r!==a?.index&&(e=S1.nextNode(),r++)}return S1.currentNode=f1,V}p(L){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(L,H,C),C+=H.strings.length-2):H._$AI(L[C])),C++}},_1=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(L,C,H,V){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=L,this._$AB=C,this._$AM=H,this.options=V,this._$Cv=V?.isConnected??!0}get parentNode(){let L=this._$AA.parentNode,C=this._$AM;return C!==void 0&&L?.nodeType===11&&(L=C.parentNode),L}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(L,C=this){L=g1(this,L,C),J1(L)?L===p||L==null||L===""?(this._$AH!==p&&this._$AR(),this._$AH=p):L!==this._$AH&&L!==Y&&this._(L):L._$litType$!==void 0?this.$(L):L.nodeType!==void 0?this.T(L):C3(L)?this.k(L):this._(L)}O(L){return this._$AA.parentNode.insertBefore(L,this._$AB)}T(L){this._$AH!==L&&(this._$AR(),this._$AH=this.O(L))}_(L){this._$AH!==p&&J1(this._$AH)?this._$AA.nextSibling.data=L:this.T(f1.createTextNode(L)),this._$AH=L}$(L){let{values:C,_$litType$:H}=L,V=typeof H=="number"?this._$AC(L):(H.el===void 0&&(H.el=C2.createElement(V3(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===V)this._$AH.p(C);else{let e=new u2(V,this),r=e.u(this.options);e.p(C),this.T(r),this._$AH=e}}_$AC(L){let C=J5.get(L.strings);return C===void 0&&J5.set(L.strings,C=new C2(L)),C}k(L){C5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,V=0;for(let e of L)V===C.length?C.push(H=new M(this.O(Y1()),this.O(Y1()),this,this.options)):H=C[V],H._$AI(e),V++;V<C.length&&(this._$AR(H&&H._$AB.nextSibling,V),C.length=V)}_$AR(L=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);L!==this._$AB;){let H=Q5(L).nextSibling;Q5(L).remove(),L=H}}setConnected(L){this._$AM===void 0&&(this._$Cv=L,this._$AP?.(L))}},b1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(L,C,H,V,e){this.type=1,this._$AH=p,this._$AN=void 0,this.element=L,this.name=C,this._$AM=V,this.options=e,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=p}_$AI(L,C=this,H,V){let e=this.strings,r=!1;if(e===void 0)L=g1(this,L,C,0),r=!J1(L)||L!==this._$AH&&L!==Y,r&&(this._$AH=L);else{let t=L,a,n;for(L=e[0],a=0;a<e.length-1;a++)n=g1(this,t[H+a],C,a),n===Y&&(n=this._$AH[a]),r||=!J1(n)||n!==this._$AH[a],n===p?L=p:L!==p&&(L+=(n??"")+e[a+1]),this._$AH[a]=n}r&&!V&&this.j(L)}j(L){L===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,L??"")}},Z2=class extends b1{constructor(){super(...arguments),this.type=3}j(L){this.element[this.name]=L===p?void 0:L}},h2=class extends b1{constructor(){super(...arguments),this.type=4}j(L){this.element.toggleAttribute(this.name,!!L&&L!==p)}},S2=class extends b1{constructor(L,C,H,V,e){super(L,C,H,V,e),this.type=5}_$AI(L,C=this){if((L=g1(this,L,C,0)??p)===Y)return;let H=this._$AH,V=L===p&&H!==p||L.capture!==H.capture||L.once!==H.once||L.passive!==H.passive,e=L!==p&&(H===p||V);V&&this.element.removeEventListener(this.name,this,H),e&&this.element.addEventListener(this.name,this,L),this._$AH=L}handleEvent(L){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,L):this._$AH.handleEvent(L)}},f2=class{constructor(L,C,H){this.element=L,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(L){g1(this,L)}},e3={M:Y2,P:p1,A:J2,C:1,L:L3,R:u2,D:C3,V:g1,I:_1,H:b1,N:h2,U:S2,B:Z2,F:f2},i0=X2.litHtmlPolyfillSupport;i0?.(C2,_1),(X2.litHtmlVersions??=[]).push("3.3.3");var r3=(M,L,C)=>{let H=C?.renderBefore??L,V=H._$litPart$;if(V===void 0){let e=C?.renderBefore??null;H._$litPart$=V=new _1(L.insertBefore(Y1(),e),e,void 0,C??{})}return V._$AI(M),V};var V5=globalThis,R=class extends d1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let L=super.createRenderRoot();return this.renderOptions.renderBefore??=L.firstChild,L}update(L){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(L),this._$Do=r3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Y}};R._$litElement$=!0,R.finalized=!0,V5.litElementHydrateSupport?.({LitElement:R});var o0=V5.litElementPolyfillSupport;o0?.({LitElement:R});(V5.litElementVersions??=[]).push("4.2.2");var a0={attribute:!0,type:String,converter:j1,reflect:!1,hasChanged:x2},n0=(M=a0,L,C)=>{let{kind:H,metadata:V}=C,e=globalThis.litPropertyMetadata.get(V);if(e===void 0&&globalThis.litPropertyMetadata.set(V,e=new Map),H==="setter"&&((M=Object.create(M)).wrapped=!0),e.set(C.name,M),H==="accessor"){let{name:r}=C;return{set(t){let a=L.get.call(this);L.set.call(this,t),this.requestUpdate(r,a,M,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,M,t),t}}}if(H==="setter"){let{name:r}=C;return function(t){let a=this[r];L.call(this,t),this.requestUpdate(r,a,M,!0,t)}}throw Error("Unsupported decorator location: "+H)};function Z(M){return(L,C)=>typeof C=="object"?n0(M,L,C):((H,V,e)=>{let r=V.hasOwnProperty(e);return V.constructor.createProperty(e,H),r?Object.getOwnPropertyDescriptor(V,e):void 0})(M,L,C)}function v(M){return Z({...M,state:!0,attribute:!1})}var O1=(M,L,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof L!="object"&&Object.defineProperty(M,L,C),C);function x1(M,L){return(C,H,V)=>{let e=r=>r.renderRoot?.querySelector(M)??null;if(L){let{get:r,set:t}=typeof H=="object"?C:V??(()=>{let a=Symbol();return{get(){return this[a]},set(n){this[a]=n}}})();return O1(C,H,{get(){let a=r.call(this);return a===void 0&&(a=e(this),(a!==null||this.hasUpdated)&&t.call(this,a)),a}})}return O1(C,H,{get(){return e(this)}})}}var D=M=>({year:+M.slice(0,4),month:+M.slice(5,7)-1,day:+M.slice(8,10)}),A0=(M,L)=>new Date(M,L+1,0).getDate(),H2=(M,L)=>{let C=M.year*12+M.month+L,H=Math.floor(C/12),V=C-H*12;return new Date(H,V,Math.min(M.day,A0(H,V)))},y1=(M,L)=>`${M}-${String(L+1).padStart(2,"0")}`,y=M=>y1(M.getFullYear(),M.getMonth()),U=M=>`${y(M)}-${String(M.getDate()).padStart(2,"0")}`,V2=M=>{let{year:L,month:C}=D(`${M}-01`);return U(new Date(L,C+1,0))},N=M=>H2(D(M),0),B=(M,L)=>{let{year:C,month:H}=D(`${M}-01`);return y(new Date(C,H+L,1))},R1=M=>new Date(M.getFullYear(),M.getMonth(),M.getDate()),M3=(M,L)=>Math.round((R1(M).getTime()-R1(L).getTime())/864e5);var g2=(M,L)=>L.date.localeCompare(M.date)||(L.created_at??"").localeCompare(M.created_at??""),t3=M=>{let L=new Map;for(let C of M)L.set(C,(L.get(C)??0)+1);return L},d0=120,L5=(M,L)=>{let C=t3([...L].sort(g2).slice(0,d0).map(H=>H.category_id));return[...M].sort((H,V)=>(C.get(V.id)??0)-(C.get(H.id)??0)||H.name.localeCompare(V.name))},i3=M=>[...t3(M.flatMap(L=>L.place??[]))].sort((L,C)=>C[1]-L[1]).map(([L])=>L),o3=(M,L,C)=>{let H=e=>M.reduce((r,t)=>t.category_id===L&&t.date.slice(0,7)===e?r+t.amount:r,0),V=[1,2,3].map(e=>H(B(C,-e))).filter(e=>e>0);return{spent:H(C),average:V.length?V.reduce((e,r)=>e+r,0)/V.length:0}},a3=M=>{let L=new Map;for(let C of[...M].sort(g2))L.set(C.date,[...L.get(C.date)??[],C]);return[...L].map(([C,H])=>({date:C,items:H,sum:H.reduce((V,e)=>V+e.amount,0)}))};function e5(M,L){let C=new Intl.NumberFormat(M,{style:"currency",currency:L}),H=new Intl.NumberFormat(M,{style:"percent",maximumFractionDigits:1}),V=new Intl.NumberFormat(M,{minimumFractionDigits:2,maximumFractionDigits:2}),e=new Intl.NumberFormat(M,{minimumFractionDigits:2,maximumFractionDigits:3}),r=new Intl.NumberFormat(M,{maximumFractionDigits:1}),t=new Intl.DateTimeFormat(M,{month:"short"}),a=new Intl.DateTimeFormat(M,{weekday:"short",day:"numeric",month:"long"}),n=new Intl.DateTimeFormat(M,{month:"long",year:"numeric"}),A=new Intl.DateTimeFormat(M,{day:"2-digit",month:"2-digit",year:"numeric"});return{money:i=>C.format(Math.abs(i)<.005?0:i),percent:i=>H.format(i),decimal:i=>V.format(i),plain:i=>e.format(i),axis:(i,m)=>m>=1e4&&i?`${r.format(i/1e3)}k`:r.format(i),month:i=>n.format(N(`${i}-01`)),shortMonth:i=>t.format(N(`${i}-01`)),weekday:i=>a.format(i),day:i=>A.format(i)}}var w=M=>{let L=M.replace(/[^0-9.,]/g,""),C=/^(.*)[.,](\d{1,2})$/.exec(L);return+`${(C?C[1]:L).replace(/[.,]/g,"")||0}.${C?C[2]:0}`},b2=M=>Number.parseFloat(M.replace(",","."));var $=(M,L)=>M.changes.findLast(C=>C.from.slice(0,7)<=L)?.amount??M.amount,r5=(M,L)=>M.changes.findLast(C=>C.from.slice(0,7)<=L)?.from.slice(0,7)??null,M5=({amount:M,changes:L})=>({amount:M,changes:L.filter((C,H)=>C.amount!==(H?L[H-1].amount:M))}),k1=(M,L,C)=>{let H=M.changes.filter(V=>V.from.slice(0,7)!==L);return M5({amount:M.amount,changes:[...H,{from:`${L}-01`,amount:C}].sort((V,e)=>V.from.localeCompare(e.from))})},t5=(M,L,C)=>{let H=r5(M,L);return M5(H===null?{amount:C,changes:M.changes}:{amount:M.amount,changes:M.changes.map(V=>V.from.slice(0,7)===H?{...V,amount:C}:V)})},n3=(M,L,C)=>k1(t5(M,B(L,-1),C),L,$(M,L)),A3=(M,L)=>M5({amount:M.amount,changes:M.changes.filter(C=>C.from!==L)}),G=(M,L)=>(!M.valid_from||M.valid_from.slice(0,7)<=L)&&(!M.valid_until||M.valid_until.slice(0,7)>=L);var n5=M=>M.monthly_expenses.filter(L=>!!L.loan),O2={repaid:0,interest:0,drawn:0,adjusted:0,opened:0},y2=(M,L)=>({repaid:M.repaid+(L.repaid??0),interest:M.interest+(L.interest??0),drawn:M.drawn+(L.drawn??0),adjusted:M.adjusted+(L.adjusted??0),opened:M.opened+(L.opened??0)}),A5=M=>M.opened+M.drawn+M.adjusted-M.repaid,p0=600,i5=.005,m1=M=>Math.round(M*100)/100,o5=M=>{let{year:L,month:C,day:H}=D(M);return(L*12+C)*30+Math.min(H,30)},a5=M=>!!M.valid_from&&M.valid_from.slice(0,7)>=M.loan.balance_date.slice(0,7);function L2(M,L){let{loan:C}=M,H=o5(C.balance_date),V=o5(`${y(L)}-${String(L.getDate()).padStart(2,"0")}`),e=y(L),r=C.balance_date.slice(0,7),t=C.bookings.at(-1)?.date.slice(0,7)??"",a=M.changes.at(-1)?.from.slice(0,7)??"",n=C.balance,A=0,i=H;if(!a5(M)){let x=Math.min(C.payment_day,30),S=((H-x)%30+30)%30;A=C.balance*$(C.interest,r)*S/36e3}let m=new Map,d=[],s=new Map,k=H<=V?n:0,E=0,f=null,z=0,c=!1;H<=V&&m.set(r,y2(O2,a5(M)?{opened:C.balance}:{}));for(let x=0;;x++){let S=B(r,x),{year:I,month:_}=D(`${S}-01`),v1=(I*12+_)*30,A1=$(C.interest,S),q={repaid:0,interest:0,extra:0,drawn:0},m2=g=>{A+=n*A1*(g-i)/36e3,i=g},U2=C.bookings.filter(g=>g.date.startsWith(S)).map(g=>({day:o5(g.date),order:{draw:1,extra:2,balance:3}[g.type],run:()=>{let Q=n;return n=g.type==="draw"?m1(n+g.amount):g.type==="extra"?m1(Math.max(0,n-g.amount)):g.amount,g.type==="draw"&&(q.drawn+=g.amount),g.type==="extra"&&(q.extra+=Q-n,q.repaid+=Q-n),g.type==="draw"?{drawn:g.amount}:g.type==="extra"?{repaid:Q-n}:{adjusted:n-Q}}})),G2=v1+Math.min(C.payment_day,30);G2>H&&U2.push({day:G2,order:0,run:()=>{let g=m1(A);A=0;let Q=n+g,Q2=G(M,S)?C.repayment?m1(g+Math.min(n,Math.max(C.repayment.amount,n*(C.repayment.percent??0)/100))):$(M,S):0,T1=Q2&&Q-Q2<1?Q:Q2,N5=n;return n=m1(Q-T1),q.interest+=Math.min(g,T1),q.repaid+=Math.max(0,T1-g),s.set(S,{total:T1,interest:Math.min(g,T1),ahead:G2>V}),N5>0&&n<i5&&(z=m1(T1)),{interest:g,repaid:N5-n}}}),U2.sort((g,Q)=>g.day-Q.day||g.order-Q.order);for(let g of U2){m2(g.day);let Q=g.run();g.day<=V?(m.set(S,y2(m.get(S)??O2,Q)),k=n):E+=Q.interest??0}if(m2(v1+30),d.push({key:S,balance:n,forecast:S>=e,...q}),S<e||S<t)continue;if(n<i5){let g=d.length-1;for(;g>0&&d[g-1].balance<i5;)g--;f=d[g].key;break}if(M.valid_until&&M.valid_until.slice(0,7)<=S)break;let q3=C.repayment?G(M,S):$(M,S)>n*A1/1200,j3=S<a||(C.interest.changes.at(-1)?.from.slice(0,7)??"")>S||!!M.valid_from&&M.valid_from.slice(0,7)>S;if(!q3&&!j3||x>p0){c=!0;break}}return{months:d,payments:s,balance:k,past:m,paidOff:f,finalPayment:f?z:0,residual:f||c?0:n,endless:c,interestAhead:m1(E)}}function d3(M){let L=H=>H.repaid+H.interest+H.drawn>0,C=M.slice(Math.max(0,M.findIndex(L)),M.findLastIndex(L)+1);return[...new Set(C.map(H=>H.key.slice(0,4)))].map(H=>{let V=C.filter(r=>r.key.startsWith(H)),e=r=>m1(V.reduce((t,a)=>t+a[r],0));return{year:H,repaid:e("repaid"),interest:e("interest"),balance:V.at(-1).balance,months:V}})}var m0=12,k2=(M,L)=>{let C=B(y(L),1-m0);return[...M.past].reduce((H,[V,e])=>V>=C?y2(H,e):H,O2)},p3=M=>M.reduce((L,C)=>y2(L,C),O2);function m3(M,L,C,H){if(!M.length)return[];let V=M.map(d=>d.loan.balance_date.slice(0,7)),e=V.filter((d,s)=>!a5(M[s])),r=e.length?e.reduce((d,s)=>d>s?d:s):V.reduce((d,s)=>d<s?d:s),t=y(C),a=B(t,H),n=L.map(d=>d.months.at(-1).key),A=[n.reduce((d,s)=>d>s?d:s),a].sort()[0],i=L.map(d=>new Map(d.months.map(s=>[s.key,s.balance]))),m=[];for(let d=r;d<=A;d=B(d,1)){let s=i.reduce((k,E,f)=>k+(E.get(d)??(d>n[f]?L[f].months.at(-1).balance:0)),0);m.push({key:d,balance:m1(s),forecast:d>=t})}return m}var l3=new WeakMap,w2=M=>{if(!("loan"in M)||!M.loan?.repayment)return null;let L=l3.get(M);return L||l3.set(M,L=L2(M,new Date).payments),L},e2=(M,L)=>!!w2(M)&&(w2(M).has(L)||L>M.loan.balance_date.slice(0,7)),F=(M,L)=>e2(M,L)?w2(M).get(L)?.total??0:$(M,L),$2=(M,L)=>{let C={amount:M.amount,changes:M.changes};for(let[H,V]of w2(M)??[])H<=y(L)&&(C=k1(C,H,V.total));return C};var J=(M,L)=>M.specials.reduce((C,H)=>H.date.slice(0,7)===L?C+H.amount:C,0),E1=(M,L)=>G(M,L)?"active":M.valid_from&&M.valid_from.slice(0,7)>L?"planned":"ended",r2=(M,L)=>{let C=D(M.due_date),H=D(`${L}-01`);return((H.year-C.year)*12+H.month-C.month)%M.interval_months===0},l1=(M,L)=>{let C=D(M.due_date),H=R1(L),V=(H.getFullYear()-C.year)*12+H.getMonth()-C.month,e=Math.floor(V/M.interval_months);for(;H2(C,e*M.interval_months)<H;)e++;return H2(C,e*M.interval_months)},M2=(M,L)=>{if(!M.notice_period_days)return null;let C;if(M.renewal_date){let V=H2(D(M.renewal_date),0);C=V>=R1(L)?V:l1({due_date:M.renewal_date,interval_months:12},L)}else if(M.interval_months&&M.due_date)C=l1({due_date:M.due_date,interval_months:M.interval_months},L);else return null;if(M.valid_until&&N(M.valid_until)<=C)return null;let H=new Date(C);return H.setDate(H.getDate()-M.notice_period_days),{deadline:H,renewal:C}},F1=M=>Object.values(M).reduce((L,C)=>L+C,0);function P2(M,L){let{people:C,household:H}=M,V=new Set(M.expense_categories.filter(x=>x.is_savings).map(x=>x.id)),e=()=>Object.fromEntries(C.map(x=>[x.id,0])),r=x=>Object.fromEntries(C.map(S=>[S.id,x(S.id)])),t=e(),a=e(),n=e(),A={own:e(),shared:e()},i={own:e(),shared:e()},m={own:e(),shared:e()},d=(x,S,I)=>{(V.has(S.category_id)?a:x[S.kind])[S.person_id]+=I};for(let x of M.income)x.month.slice(0,7)===L&&(t[x.person_id]+=x.amount);for(let x of M.monthly_expenses)d(A,x,(G(x,L)?F(x,L):0)+J(x,L));for(let x of M.periodic_expenses){if(d(i,x,J(x,L)),!G(x,L))continue;let S=$(x,L),I=S/x.interval_months;n[x.person_id]+=I,d(i,x,H.mode==="accrual"?I:r2(x,L)?S:0)}if(H.variable_enabled)for(let x of M.variable_expenses)x.date.slice(0,7)===L&&d(m,x,x.amount);let s=F1(t),k=r(x=>s?t[x]/s:0),E=x=>{let S=F1(x),I=r(_=>s?S*k[_]:x[_]);return{actual:x,target:I,total:S,balance:r(_=>I[_]-x[_])}},f=E(r(x=>A.shared[x]+i.shared[x])),z=E(m.shared),c=r(x=>A.own[x]+i.own[x]+m.own[x]+a[x]+f.target[x]+z.target[x]);return{income:t,share:k,totalIncome:s,ownFixed:A.own,ownPeriodic:i.own,ownVariable:m.own,sharedFixed:A.shared,sharedPeriodic:i.shared,sharedVariable:m.shared,savings:a,provision:n,baseLoad:f,consumption:z,expenses:c,budget:r(x=>t[x]-c[x])}}function d5(M,L){let C=M.map(t=>({person:t,cents:Math.round(L[t.id]*100)})),H=C.filter(t=>t.cents>0).sort((t,a)=>a.cents-t.cents),V=C.filter(t=>t.cents<0).sort((t,a)=>t.cents-a.cents),e=[],r=0;for(let t of H)for(;t.cents>0&&r<V.length;){let a=V[r],n=Math.min(t.cents,-a.cents);e.push({from:t.person,to:a.person,amount:n/100}),t.cents-=n,a.cents+=n,a.cents===0&&r++}return e}var s3=(M,L)=>Object.fromEntries(Object.keys(M).map(C=>[C,M[C]+L[C]])),v3=(M,L,C=14)=>M.periodic_expenses.map(H=>({expense:H,date:l1(H,L)})).map(H=>({...H,amount:$(H.expense,y(H.date))})).filter(({expense:H,date:V})=>G(H,y(V))).filter(({date:H})=>H<=new Date(L.getFullYear(),L.getMonth(),L.getDate()+C)).sort((H,V)=>H.date.getTime()-V.date.getTime()),x3=(M,L,C=60)=>{let H=R1(L),V=new Date(H.getFullYear(),H.getMonth(),H.getDate()+C);return[...M.monthly_expenses,...M.periodic_expenses].flatMap(e=>{let r=M2(e,L);return r&&r.deadline>=H&&r.deadline<=V?[{expense:e,...r}]:[]}).sort((e,r)=>e.deadline.getTime()-r.deadline.getTime())};var t2=(M,L,C,H)=>{let V=[],e=(r,t,a,n=null)=>{C.type&&C.type!==r||C.person&&t.person_id!==C.person||C.kind&&t.kind!==C.kind||a&&V.push({type:r,category_id:t.category_id,person_id:t.person_id,amount:a,place:n})};for(let r of M.monthly_expenses)e("monthly",r,(G(r,L)?F(r,L):0)+J(r,L));for(let r of M.periodic_expenses)e("periodic",r,J(r,L)),G(r,L)&&e("periodic",r,H==="accrual"?$(r,L)/r.interval_months:r2(r,L)?$(r,L):0);if(M.household.variable_enabled)for(let r of M.variable_expenses)r.date.slice(0,7)===L&&e("variable",r,r.amount,r.place);return V},c3=(M,L,C)=>{let H=new Map;for(let V of M){let e=L(V),r=H.get(e)??{id:e,name:C(e),total:0,people:{}};r.total+=V.amount,r.people[V.person_id]=(r.people[V.person_id]??0)+V.amount,H.set(e,r)}return[...H.values()].filter(V=>V.total>.004).sort((V,e)=>e.total-V.total||V.name.localeCompare(e.name))},u3=(M,L)=>{let C=new Map;for(let H of t2(M,L,{type:"",person:"",kind:""},"accrual"))C.set(H.category_id,(C.get(H.category_id)??0)+H.amount);return C},Z3=(M,L,C)=>{let H=new Map(M.expense_categories.map(t=>[t.id,t.name])),V=t2(M,L,C,"accrual"),e=[1,2,3].flatMap(t=>t2(M,B(L,-t),C,"accrual")),r=(t,a,n)=>t.reduce((A,i)=>i.category_id===a&&(!n||i.type===n)?A+i.amount:A,0);return c3(V,t=>t.category_id,t=>H.get(t)??"—").map(t=>({...t,average:r(e,t.id)/3,mainType:["monthly","periodic","variable"].reduce((a,n)=>r(V,t.id,n)>r(V,t.id,a)?n:a)}))},p5=10,h3=(M,L,C,H,V)=>{let e=t2(M,L,C,"accrual").filter(a=>a.type==="variable"),r=c3(e,a=>a.place??"",a=>a||H);if(r.length<=p5+1)return r;let t={id:"\0others",name:V,total:0,people:{}};for(let a of r.slice(p5)){t.total+=a.total;for(let[n,A]of Object.entries(a.people))t.people[n]=(t.people[n]??0)+A}return[...r.slice(0,p5),t]},m5=["monthly","periodic","variable","savings"],S3=(M,L,C)=>{let H=new Set(M.expense_categories.filter(e=>e.is_savings).map(e=>e.id)),V=!!(C.type||C.person||C.kind);return Array.from({length:12},(e,r)=>{let t=y1(L,r),a={key:t,income:V?null:F1(P2(M,t).income),monthly:0,periodic:0,variable:0,savings:0};for(let n of t2(M,t,C,M.household.mode))a[H.has(n.category_id)?"savings":n.type]+=n.amount;return a})},B2=M=>m5.reduce((L,C)=>L+M[C],0),D1=(M,L=4)=>{if(M<=0)return[0];let C=M/L,H=10**Math.floor(Math.log10(C)),V=[1,2,2.5,5,10].map(e=>e*H).find(e=>e>=C);return Array.from({length:Math.ceil(M/V-1e-9)+1},(e,r)=>r*V)};var T2=(M,L)=>{let C=u3(M,L);return M.expense_categories.flatMap(H=>{let{limit:V}=H;if(!V)return[];let e=C.get(H.id)??0;return[{category:H,limit:V,spent:e,left:V-e}]}).sort((H,V)=>H.left/H.limit-V.left/V.limit||H.category.name.localeCompare(V.category.name))},f3=(M,L)=>M===y(L)?D(V2(M)).day-L.getDate()+1:null;var h=u`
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
`,R2=(M,L,C,H=null)=>{let V=M.left<-.005;return o`<div class="limit">
    <p class="limit__line"><span>${M.category.name}</span>
      <span class="limit__left num ${V?"limit__left--over":""}">${L(V?"limit.over":"limit.left",{amount:C.money(Math.abs(M.left))})}</span></p>
    <div class="limit__bar"><i class=${V?"over":""} style="width:${Math.max(0,Math.min(100,M.spent/M.limit*100))}%"></i></div>
    <p class="limit__line soft small"><span class="num">${L("limit.of",{spent:C.money(M.spent),limit:C.money(M.limit)})}</span>${H??""}</p>
  </div>`};var b=class extends R{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}shouldUpdate(){return!!this.store.data}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};l([Z({attribute:!1})],b.prototype,"store",2),l([Z({attribute:!1})],b.prototype,"t",2),l([Z({attribute:!1})],b.prototype,"format",2);var l5=8,g3="family_budget.payer",l0=()=>{try{return localStorage.getItem(g3)}catch{return null}},s0=M=>{try{localStorage.setItem(g3,M)}catch{}},M1=class extends b{constructor(){super(...arguments);this.compact=!1;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.data,H=U(new Date),{month:V}=this.store,e=C.people.find(r=>r.id===l0())??C.people[0];this.draft=this.entry?{...this.entry,amount:this.format.decimal(this.entry.amount)}:{amount:"",date:this.compact?"":H.startsWith(V)?H:`${V}-01`,category_id:L5(C.expense_categories,C.variable_expenses)[0]?.id??"",person_id:e.id,kind:"shared",place:null,note:null}}firstUpdated(){this.compact||this.amountInput.focus()}willUpdate(C){let{people:H,expense_categories:V}=this.store.data;H.some(e=>e.id===this.draft.person_id)||this.set({person_id:H[0].id}),V.some(e=>e.id===this.draft.category_id)||this.set({category_id:V[0]?.id??""})}get date(){return this.draft.date||U(new Date)}set(C){this.draft={...this.draft,...C}}async submit(C){let{store:H,draft:V,format:e,t:r}=this,t=w(V.amount),a=this.compact?this.date:V.date;if(!t||!a){t||this.amountInput.focus();return}this.busy=!0;let n,A=await H.attempt(async()=>{n=await H.save("variable_expenses",{...V,date:a,amount:t})});if(this.busy=!1,!!A){if(!this.entry){s0(V.person_id);let i=H.data?.expense_categories.find(m=>m.id===V.category_id)?.name??"";H.tell({text:r("booking.booked",{text:`${i} · ${e.money(t)}`}),undo:()=>H.discard("variable_expenses",n.id)})}H.showMonth(a.slice(0,7)),this.compact?this.set({amount:"",note:null,place:null,date:""}):C?(this.set({amount:"",note:null}),await this.updateComplete,this.amountInput.focus()):this.dispatchEvent(new CustomEvent("done"))}}progress(){let{draft:C,format:H,t:V}=this;if(this.entry)return p;let e=this.date.slice(0,7),r=T2(this.store.data,e).find(A=>A.category.id===C.category_id);if(r){let A=w(C.amount);if(this.compact&&!A)return p;let i=r.left-A,m=A?o`<strong class="num ${i<-.005?"limit__left--over":""}">${V(i<-.005?"limit.after_over":"limit.after",{amount:H.money(Math.abs(i))})}</strong>`:p;return R2(r,V,H,m)}let{spent:t,average:a}=o3(this.store.data.variable_expenses,C.category_id,e);if(!t&&!a)return p;let n=this.store.data.expense_categories.find(A=>A.id===C.category_id)?.name??"";return o`<div class="group small">
      <p class="total soft"><span>${V("booking.progress",{name:n,amount:H.money(t),month:H.month(e)})}</span>
        ${a?o`<span class="num">${V("booking.average",{amount:H.money(a)})}</span>`:p}</p>
      ${a?o`<div class="bar"><i class=${t>a?"over":""} style="width:${Math.min(100,t/a*100)}%"></i></div>`:p}
    </div>`}render(){let{t:C,draft:H}=this,V=this.store.data,e=L5(V.expense_categories,V.variable_expenses),r=e.filter((i,m)=>m<l5||i.id===H.category_id),t=i3(V.variable_expenses),a=(i,m,d)=>o`<button type="button" class="chip" aria-pressed=${m?"true":"false"} @click=${d}>${i}</button>`,n=i=>i.target.value,A=o`<div class="group" role="group" aria-labelledby="l-kind">
        <span class="label" id="l-kind">${C("field.kind")}</span>
        <div class="chips">${["shared","own"].map(i=>a(C(`kind.${i}`),i===H.kind,()=>this.set({kind:i})))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-place">
        <span class="label" id="l-place">${C("field.place")}</span>
        ${t.length?o`<div class="chips">${t.slice(0,l5).map(i=>a(i,i===H.place,()=>this.set({place:i===H.place?null:i})))}</div>`:p}
        <input class="input" maxlength="200" list="places" autocomplete="off" aria-labelledby="l-place" placeholder=${C("field.place_example")}
          .value=${H.place??""} @input=${i=>this.set({place:n(i)})} />
        <datalist id="places">${t.map(i=>o`<option value=${i}></option>`)}</datalist>
      </div>
      <div class="fields">
        <label class="field">${C("field.date")}
          <input class="input" type="date" required .value=${this.compact?this.date:H.date} @input=${i=>this.set({date:n(i)})} />
        </label>
        <label class="field">${C("field.note")}
          <input class="input" maxlength="200" autocomplete="off" .value=${H.note??""} @input=${i=>this.set({note:n(i)})} />
        </label>
      </div>`;return o`<form @submit=${i=>(i.preventDefault(),void this.submit(!1))}>
      <label class="field">${C("field.amount")}
        <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${this.format.decimal(0)}
          .value=${H.amount} @input=${i=>this.set({amount:n(i)})} />
      </label>
      <div class="group" role="group" aria-labelledby="l-category">
        <span class="label" id="l-category">${C("field.category")}</span>
        <div class="chips">${r.map(i=>a(i.name,i.id===H.category_id,()=>this.set({category_id:i.id})))}</div>
        ${e.length>l5?o`<select class="input" aria-label=${C("field.category")} @change=${i=>this.set({category_id:n(i)})}>
              ${[...e].sort((i,m)=>i.name.localeCompare(m.name)).map(i=>o`<option value=${i.id} .selected=${i.id===H.category_id}>${i.name}</option>`)}
            </select>`:p}
      </div>
      ${this.progress()}
      <div class="group" role="group" aria-labelledby="l-payer">
        <span class="label" id="l-payer">${C("field.payer")}</span>
        <div class="chips">${V.people.map(i=>a(i.name,i.id===H.person_id,()=>this.set({person_id:i.id})))}</div>
      </div>
      ${this.compact?o`<details><summary>${C("booking.more")}</summary><div class="stack">${A}</div></details>`:A}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${C(this.entry?"common.save":"booking.book")}</button>
        ${this.entry||this.compact?p:o`<button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.submit(!0)}>${C("booking.book_more")}</button>`}
      </div>
    </form>`}};M1.styles=[h,_2,u`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      #amount { min-height: 60px; font-size: 1.75rem; font-weight: 600; }
      summary { width: fit-content; padding: var(--sp-1) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .stack { padding-top: var(--sp-3); }
      .bar { position: relative; height: 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
      .bar i { display: block; height: 100%; background: var(--accent); }
      .bar i.over { background: var(--danger); }
    `],l([Z({attribute:!1})],M1.prototype,"entry",2),l([Z({type:Boolean})],M1.prototype,"compact",2),l([v()],M1.prototype,"draft",2),l([v()],M1.prototype,"busy",2),l([x1("#amount")],M1.prototype,"amountInput",2);var w1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},b3=M=>(...L)=>({_$litDirective$:M,values:L}),F2=class{constructor(L){}get _$AU(){return this._$AM._$AU}_$AT(L,C,H){this._$Ct=L,this._$AM=C,this._$Ci=H}_$AS(L,C){return this.update(L,C)}update(L,C){return this.render(...C)}};var{I:b4}=e3;var O3=M=>M.strings===void 0;var v0={},y3=(M,L=v0)=>M._$AH=L;var C1=b3(class extends F2{constructor(M){if(super(M),M.type!==w1.PROPERTY&&M.type!==w1.ATTRIBUTE&&M.type!==w1.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!O3(M))throw Error("`live` bindings can only contain a single expression")}render(M){return M}update(M,[L]){if(L===Y||L===p)return L;let C=M.element,H=M.name;if(M.type===w1.PROPERTY){if(L===C[H])return Y}else if(M.type===w1.BOOLEAN_ATTRIBUTE){if(!!L===C.hasAttribute(H))return Y}else if(M.type===w1.ATTRIBUTE&&C.getAttribute(H)===L+"")return Y;return y3(M),L}});var s5="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var v5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var x5="M15 15V17H18V20H20V17H23V15H20V12H18V15M14.97 11.61C14.85 10.28 13.59 8.97 12 9C10.3 9.03 9 10.3 9 12C9 13.7 10.3 14.94 12 15C12.38 15 12.77 14.92 13.14 14.77C13.41 13.67 13.86 12.63 14.97 11.61M13 16H7C7 14.9 6.11 14 5 14V10C6.11 10 7 9.11 7 8H17C17 9.11 17.9 10 19 10V10.06C19.67 10.06 20.34 10.18 21 10.4V6H3V18H13.32C13.1 17.33 13 16.66 13 16Z";var c5="M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z";var u5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var Z5="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var h5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var i2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var E2="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var S5="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z";var s1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var f5="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var g5="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13.5,16V19H10.5V16H8L12,12L16,16H13.5M13,9V3.5L18.5,9H13Z";var b5="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var L1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var O5="M3,22L4.5,20.5L6,22L7.5,20.5L9,22L10.5,20.5L12,22L13.5,20.5L15,22L16.5,20.5L18,22L19.5,20.5L21,22V2L19.5,3.5L18,2L16.5,3.5L15,2L13.5,3.5L12,2L10.5,3.5L9,2L7.5,3.5L6,2L4.5,3.5L3,2M18,9H6V7H18M18,13H6V11H18M18,17H6V15H18V17Z";var y5="M12,3C10.73,3 9.6,3.8 9.18,5H3V7H4.95L2,14C1.53,16 3,17 5.5,17C8,17 9.56,16 9,14L6.05,7H9.17C9.5,7.85 10.15,8.5 11,8.83V20H2V22H22V20H13V8.82C13.85,8.5 14.5,7.85 14.82,7H17.95L15,14C14.53,16 16,17 18.5,17C21,17 22.56,16 22,14L19.05,7H21V5H14.83C14.4,3.8 13.27,3 12,3M12,5A1,1 0 0,1 13,6A1,1 0 0,1 12,7A1,1 0 0,1 11,6A1,1 0 0,1 12,5M5.5,10.25L7,14H4L5.5,10.25M18.5,10.25L20,14H17L18.5,10.25Z";var O=M=>W`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${M}></path></svg>`;var w3=[1,2,3,6,12,24],k3=24,x0=12,c0=[14,28,30,42,60,90,180],k5=M=>w3.includes(M)?`interval.${M}`:"interval.n",H1=class extends b{constructor(){super(...arguments);this.type="monthly_expenses";this.prices={amount:0,changes:[]};this.from="";this.past={before:"",from:""};this.busy=!1;this.enterPast=()=>{let C=w(this.past.before),H=this.past.from||this.pastMonths[0];!C||!H||(this.prices=n3(this.prices,H,C),this.past={before:"",from:""})};this.submit=async C=>{if(C.preventDefault(),!this.periodOk)return;this.enterPast();let{interval_months:H,due_date:V,specials:e,loan:r,...t}=this.draft,a={...t,description:t.description.trim(),...this.newPrices};this.busy=!0;let n=await this.store.attempt(()=>this.type==="periodic_expenses"?this.store.save("periodic_expenses",{...a,interval_months:H,due_date:V}):this.store.save("monthly_expenses",a));this.busy=!1,n&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let C=this.store.data,H={interval_months:12,due_date:`${this.store.month}-01`};this.draft=this.entry?{...H,...this.entry,amount:this.format.decimal(F(this.entry,this.store.month))}:{...H,description:"",category_id:this.categories[0]?.id??"",person_id:C.people[0].id,kind:"shared",amount:"",valid_from:null,valid_until:null,notice_period_days:null,renewal_date:null},this.entry&&(this.prices={amount:this.entry.amount,changes:this.entry.changes},this.from=this.months.includes(this.store.month)?this.store.month:"")}get months(){let{valid_from:C,valid_until:H}=this.draft;return Array.from({length:k3+x0+1},(V,e)=>B(this.store.month,e-k3)).filter(V=>(!C||V>C.slice(0,7))&&(!H||V<=H.slice(0,7)))}get calculated(){return!!this.entry&&e2(this.entry,this.store.month)}get amountChanged(){return!!this.entry&&!this.calculated&&w(this.draft.amount)!==$(this.prices,this.store.month)}get newPrices(){let C=w(this.draft.amount);return this.entry?this.amountChanged?this.from&&this.months.includes(this.from)?k1(this.prices,this.from,C):t5(this.prices,this.store.month,C):this.prices:{amount:C,changes:[]}}priceChoice(){if(!this.amountChanged||!w(this.draft.amount))return p;let{t:C,format:H,months:V}=this,e=r5(this.prices,this.store.month),r=V.includes(this.from)?this.from:"",t=V.includes(this.store.month)?this.store.month:V.at(-1);return o`<div class="group price" role="radiogroup" aria-labelledby="price">
      <span class="label" id="price">${C("price.question")}</span>
      ${t?o`<label class="option"><input type="radio" name="price" .checked=${C1(!!r)} @change=${()=>this.from=t} />
            <span>${C("price.from")}
              <select class="input" aria-label=${C("price.from")} @change=${a=>this.from=a.target.value}>
                ${V.map(a=>o`<option value=${a} .selected=${a===(r||t)}>${H.month(a)}</option>`)}
              </select>
              <span class="soft small">${C("price.from_help")}</span></span></label>`:p}
      <label class="option"><input type="radio" name="price" .checked=${C1(!r)} @change=${()=>this.from=""} />
        <span>${C("price.correct")}
          <span class="soft small">${e?C("price.correct_since",{month:H.month(e)}):C("price.correct_all")}</span></span></label>
    </div>`}history(){let{t:C,format:H,prices:V}=this;if(!V.changes.length)return p;let e=r=>{let t=!this.amountChanged;this.prices=A3(V,r),t&&this.set({amount:H.decimal($(this.prices,this.store.month))})};return o`<div class="group">
      <span class="label">${C("price.history")}</span>
      <ul class="history">
        <li><span>${C("price.first")}</span><span class="num">${H.money(V.amount)}</span><span></span></li>
        ${V.changes.map((r,t)=>{let a=t?V.changes[t-1].amount:V.amount,n=H.month(r.from.slice(0,7));return o`<li><span>${C("price.since",{month:n})}
              ${a?o`<span class="soft small">${r.amount>a?"+":"−"}${H.percent(Math.abs(r.amount/a-1))}</span>`:p}</span>
            <span class="num">${H.money(r.amount)}</span>
            <button type="button" class="icon-btn icon-btn--quiet" aria-label=${C("price.remove",{month:n})} @click=${()=>e(r.from)}>${O(s1)}</button></li>`})}
      </ul>
    </div>`}get pastMonths(){return this.months.filter(C=>C<=this.store.month).reverse()}pastChange(){let{t:C,format:H,past:V,pastMonths:e}=this;if(!this.entry||!e.length)return p;let r=V.from||e[0];return o`<details>
      <summary>${C("price.past")}</summary>
      <div class="group past">
        <p class="soft small">${C("price.past_help",{amount:H.money($(this.prices,r)),month:H.month(r)})}</p>
        <div class="fields">
          <label class="field">${C("price.before")}
            <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)} .value=${C1(V.before)}
              @input=${t=>this.past={...V,before:t.target.value}}
              @keydown=${t=>t.key==="Enter"&&(t.preventDefault(),this.enterPast())} />
          </label>
          <label class="field">${C("price.changed_in")}
            <select class="input" @change=${t=>this.past={...V,from:t.target.value}}>
              ${e.map(t=>o`<option value=${t} .selected=${t===r}>${H.month(t)}</option>`)}
            </select>
          </label>
        </div>
        <div class="btn-row"><button type="button" class="btn" ?disabled=${!w(V.before)} @click=${this.enterPast}>${C("price.take_over")}</button></div>
      </div>
    </details>`}get categories(){return[...this.store.data.expense_categories].sort((C,H)=>C.name.localeCompare(H.name))}set(C){this.draft={...this.draft,...C}}get periodOk(){let{valid_from:C,valid_until:H}=this.draft;return!C||!H||H>=C}hint(){let{t:C,draft:H,format:V}=this;if(!H.notice_period_days)return p;let e=this.type==="periodic_expenses"&&H.due_date,r=M2(e?H:{...H,interval_months:void 0},new Date);return o`<p class="soft">${r?C("contract.deadline",{renewal:V.day(r.renewal),deadline:V.day(r.deadline)}):C("contract.no_renewal")}</p>`}render(){let{t:C,draft:H}=this,V=this.store.data,e=this.type==="periodic_expenses",r=i=>i.target.value,t=(i,m,d)=>o`<option value=${i} .selected=${d}>${m}</option>`,a=(i,m)=>o`<label class="field">${C(i)}
      <input class="input" type="date" .value=${H[m]??""} @input=${d=>this.set({[m]:r(d)||null})} />
    </label>`,n=[...new Set([...w3,H.interval_months])].sort((i,m)=>i-m),A=[...new Set([...c0,...H.notice_period_days?[H.notice_period_days]:[]])].sort((i,m)=>i-m);return o`<form @submit=${this.submit}>
      <div class="fields">
        <label class="field wide">${C("field.description")}
          <input class="input" required maxlength="200" autocomplete="off" pattern=".*\\S.*"
            .value=${H.description} @input=${i=>this.set({description:r(i)})} />
        </label>
        <label class="field">${C("field.amount")}
          <input class="input input--amount" required ?readonly=${this.calculated} inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
            .value=${H.amount} @input=${i=>this.set({amount:r(i)})} />
        </label>
        <label class="field">${C("field.category")}
          <select class="input" @change=${i=>this.set({category_id:r(i)})}>
            ${this.categories.map(i=>t(i.id,i.name,i.id===H.category_id))}
          </select>
        </label>
        <label class="field">${C("field.contract_payer")}
          <select class="input" @change=${i=>this.set({person_id:r(i)})}>
            ${V.people.map(i=>t(i.id,i.name,i.id===H.person_id))}
          </select>
        </label>
        <label class="field">${C("field.kind")}
          <select class="input" @change=${i=>this.set({kind:r(i)})}>
            ${["shared","own"].map(i=>t(i,C(`kind.${i}`),i===H.kind))}
          </select>
        </label>
        ${V.payment_methods.length?o`<label class="field">${C("payment.field")}
              <select class="input" @change=${i=>this.set({payment_method_id:r(i)||null})}>
                ${t("",C("field.none"),!H.payment_method_id)}
                ${[...V.payment_methods].sort((i,m)=>i.name.localeCompare(m.name)).map(i=>t(i.id,i.name,i.id===H.payment_method_id))}
              </select>
            </label>`:p}
        ${e?o`<label class="field">${C("field.interval")}
                <select class="input" @change=${i=>this.set({interval_months:+r(i)})}>
                  ${n.map(i=>t(i,C(k5(i),{n:i}),i===H.interval_months))}
                </select>
              </label>
              <label class="field">${C("field.due_date")}
                <input class="input" type="date" required .value=${H.due_date} @input=${i=>this.set({due_date:r(i)})} />
              </label>`:p}
      </div>
      ${this.calculated?o`<p class="soft">${C("contract.calculated")}</p>`:o`${this.priceChoice()}${this.history()}${this.pastChange()}`}
      ${e&&w(H.amount)?o`<p class="soft">${C("contract.provision",{amount:this.format.money(w(H.amount)/H.interval_months)})}</p>`:p}
      <div class="fields">
        ${a("field.valid_from","valid_from")}${a("field.valid_until","valid_until")}
        <p class="soft small wide">${C("contract.validity_help")}</p>
        <label class="field">${C("field.notice_period")}
          <select class="input" @change=${i=>this.set({notice_period_days:r(i)?+r(i):null})}>
            ${t("",C("field.none"),!H.notice_period_days)}
            ${A.map(i=>t(i,C("notice.days",{n:i}),i===H.notice_period_days))}
          </select>
        </label>
        ${a("field.renewal","renewal_date")}
      </div>
      ${this.hint()}
      ${this.periodOk?p:o`<p class="error-text" role="alert">${C("contract.period_wrong")}</p>`}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy||!this.periodOk}>${C("common.save")}</button>
        ${this.entry?o`<button type="button" class="btn" @click=${()=>this.dispatchEvent(new CustomEvent("specials"))}>${C("special.title")}${this.entry.specials.length?` (${this.entry.specials.length})`:""}</button>
            <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("remove"))}>${C("contract.remove")}</button>`:p}
      </div>
    </form>`}};H1.styles=[h,u`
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
    `],l([Z()],H1.prototype,"type",2),l([Z({attribute:!1})],H1.prototype,"entry",2),l([v()],H1.prototype,"draft",2),l([v()],H1.prototype,"prices",2),l([v()],H1.prototype,"from",2),l([v()],H1.prototype,"past",2),l([v()],H1.prototype,"busy",2);var o2=200,w5=10,$3=24,N1=48,u0=8,t1=class extends R{constructor(){super(...arguments);this.months=[];this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect();this.active=Math.min(this.months.length-1,Math.max(0,Math.round((C.clientX-H.left-N1)/this.step())))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(this.months.length-1,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){let C=this.months.findIndex(H=>H.forecast);return this.active>=0?Math.min(this.active,this.months.length-1):C<0?this.months.length-1:C}step(){return(this.width-N1-u0)/Math.max(1,this.months.length-1)}render(){let{months:C,t:H,format:V,width:e}=this;if(C.length<2)return p;let r=D1(Math.max(...C.map(f=>f.balance)),3),t=r.at(-1)||1,a=f=>w5+(o2-w5-$3)*(1-f/t),n=f=>N1+this.step()*f,A=C.map((f,z)=>`${n(z).toFixed(1)},${a(f.balance).toFixed(1)}`),i=C.findIndex(f=>f.forecast),m=i<0?A:A.slice(0,i),d=i<0?[]:A.slice(Math.max(0,i-1)),s=this.shown,k=C.flatMap((f,z)=>f.key.endsWith("-01")?[z]:[]),E=Math.ceil(k.length*44/(e-N1));return o`
      <p class="read small"><span>${V.month(C[s].key)}${C[s].forecast?o` <span class="soft">${H("loan.forecast")}</span>`:p}</span>
        <strong class="num">${V.money(C[s].balance)}</strong></p>
      <svg viewBox="0 0 ${e} ${o2}" height=${o2} tabindex="0" role="img" aria-label=${H("loan.chart_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${f=>f.pointerType==="mouse"&&(this.active=-1)}>
        ${r.map(f=>W`<line class="rule" x1=${N1} x2=${e} y1=${a(f)} y2=${a(f)}></line>
          <text x=${N1-8} y=${a(f)+4} text-anchor="end">${V.axis(f,t)}</text>`)}
        ${k.filter((f,z)=>z%E===0).map(f=>W`<text x=${Math.min(n(f),e-14)} y=${o2-6} text-anchor="middle">${C[f].key.slice(0,4)}</text>`)}
        <line class="cross" x1=${n(s)} x2=${n(s)} y1=${w5} y2=${o2-$3}></line>
        <polyline class="line" points=${m.join(" ")}></polyline>
        <polyline class="line line--ahead" points=${d.join(" ")}></polyline>
        <circle class="dot" cx=${n(s)} cy=${a(C[s].balance)} r="5"></circle>
      </svg>`}};t1.styles=[h,u`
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
    `],l([Z({attribute:!1})],t1.prototype,"months",2),l([Z({attribute:!1})],t1.prototype,"t",2),l([Z({attribute:!1})],t1.prototype,"format",2),l([v()],t1.prototype,"active",2),l([v()],t1.prototype,"width",2);var c1=(M,L)=>{let C=[];for(let H=M.find(V=>V.id===L);H&&!C.includes(H.id);){C.push(H.id);let V=H.via;H=M.find(e=>e.id===V)}return C},$5=(M,L,C)=>c1(M,L.payment_method_id).includes(C),I1=M=>[...M.monthly_expenses,...M.periodic_expenses],P3=M=>"interval_months"in M,P5=(M,L)=>(G(M,L)&&(!P3(M)||r2(M,L))?F(M,L):0)+J(M,L),W1=(M,L)=>G(M,L)?F(M,L)/(P3(M)?M.interval_months:1):0;function B3(M,L){let C=M.payment_methods,H=I1(M).filter(r=>G(r,L)||J(r,L)),V=(r,t)=>({method:r,charged:t.reduce((a,n)=>a+P5(n,L),0),average:t.reduce((a,n)=>a+W1(n,L),0),contracts:t}),e=H.filter(r=>!c1(C,r.payment_method_id).length);return[...C.map(r=>V(r,H.filter(t=>$5(C,t,r.id)))).sort((r,t)=>t.average-r.average||r.method.name.localeCompare(t.method.name)),...e.length?[V(null,e)]:[]]}var T3=["#1c9c8f","#6474d6","#c4852a","#a274c9","#d6586f"],K=M=>T3[M%T3.length];var $1="-",e1=class extends b{constructor(){super(...arguments);this.target="";this.picked=new Set;this.onlyOpen=!0;this.busy=!1;this.close=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.assign=async()=>{let{store:C,target:H,t:V}=this,e=this.assignable(this.onlyOpen).filter(n=>this.picked.has(n.id)),r=new Map;for(let n of e)r.set(n.payment_method_id??null,[...r.get(n.payment_method_id??null)??[],n.id]);this.busy=!0;let t={text:V("payment.assigned",{n:e.length,name:H===$1?V("payment.none"):this.name(H)}),undo:()=>Promise.all([...r].map(([n,A])=>C.assignPayment(A,n)))},a=await C.attempt(()=>C.assignPayment(e.map(n=>n.id),H===$1?null:H));this.busy=!1,a&&(this.last=t,this.picked=new Set,this.target="",!this.assignable(!0).length&&(this.close(),C.tell(t)))};this.takeBack=async C=>{await this.store.attempt(C)&&(this.last=void 0)}}get methods(){return[...this.store.data.payment_methods].sort((C,H)=>C.name.localeCompare(H.name))}name(C){return this.methods.find(H=>H.id===C)?.name??this.t("payment.none")}sumRow(C){let{t:H,format:V}=this,e=this.store.data.people.find(r=>r.id===C.method?.person_id);return o`<li><button type="button" class="row" @click=${()=>this.open=C.method?.id??$1}>
      <strong>${C.method?.name??H("payment.none")}</strong><strong class="num">${V.money(C.charged)}</strong>
      <span class="soft small">${e?o`<span class="person" style="--person:${K(e.color)}">${e.name}</span> · `:p}${C.method?.via?`${H("payment.via",{name:this.name(C.method.via)})} · `:""}${C.contracts.length===1?H("payment.contract"):H("payment.contracts",{n:C.contracts.length})}</span>
      <span class="soft small num">${H("payment.average",{amount:V.money(C.average)})}</span>
    </button></li>`}detail(C){let{t:H,format:V,store:e}=this;if(!C?.contracts.length)return o`<p class="soft">${H("payment.empty")}</p>`;let r=[...C.contracts].sort((t,a)=>W1(a,e.month)-W1(t,e.month));return o`<ul>${r.map(t=>o`<li><button type="button" class="row" @click=${()=>this.show(t)}>
          <strong>${t.description}</strong><strong class="num">${V.money(P5(t,e.month))}</strong>
          <span class="soft small">${t.payment_method_id&&t.payment_method_id!==C.method?.id?H("payment.through",{name:this.name(t.payment_method_id)}):p}</span>
          <span class="soft small num">${H("payment.average",{amount:V.money(W1(t,e.month))})}</span>
        </button></li>`)}</ul>`}show(C){this.open=void 0,this.dispatchEvent(new CustomEvent("contract",{detail:C}))}startAssigning(){this.picked=new Set,this.target="",this.onlyOpen=this.assignable(!0).length>0,this.last=void 0,this.open="assign"}assignable(C){let{data:H,month:V}=this.store;return I1(H).filter(e=>(!e.valid_until||e.valid_until.slice(0,7)>=V)&&(!C||!c1(H.payment_methods,e.payment_method_id).length)).sort((e,r)=>e.description.localeCompare(r.description))}assigning(){let{t:C,format:H,target:V,store:e}=this,r=this.assignable(this.onlyOpen),t=r.filter(A=>this.picked.has(A.id)).length,a=r.length>0&&t===r.length,{last:n}=this;return o`
      ${n?.undo?o`<p class="done" role="status"><span>${n.text}</span><button type="button" class="btn btn--small" @click=${()=>this.takeBack(n.undo)}>${C("common.undo")}</button></p>`:p}
      <label class="field">${C("payment.field")}
        <select class="input" @change=${A=>this.target=A.target.value}>
          <option value="" .selected=${!V}>${C("master.choose")}</option>
          ${this.methods.map(A=>o`<option value=${A.id} .selected=${A.id===V}>${A.name}</option>`)}
          <option value=${$1} .selected=${V===$1}>${C("payment.none")}</option>
        </select></label>
      <div class="btn-row">
        <button type="button" class="chip" aria-pressed=${this.onlyOpen} @click=${()=>this.onlyOpen=!this.onlyOpen}>${C("payment.only_open")}</button>
        ${r.length?o`<button type="button" class="chip" @click=${()=>this.picked=new Set(a?[]:r.map(A=>A.id))}>${C(a?"payment.pick_none":"payment.pick_all")}</button>`:p}
      </div>
      ${r.length?o`<ul>${r.map(A=>o`<li><label class="check"><input type="checkbox" .checked=${this.picked.has(A.id)}
                @change=${i=>{let m=new Set(this.picked);i.target.checked?m.add(A.id):m.delete(A.id),this.picked=m}} />
              <span>${A.description}</span><span class="num">${H.money(W1(A,e.month))}</span>
              ${A.payment_method_id?o`<span class="soft small">${this.name(A.payment_method_id)}</span>`:p}</label></li>`)}</ul>`:o`<p class="soft">${C("payment.all_done")}</p>`}
      <div class="assign"><button type="button" class="btn btn--primary" ?disabled=${this.busy||!V||!t} @click=${this.assign}>${C("payment.assign_n",{n:t})}</button></div>`}render(){let{t:C,open:H,store:V,format:e}=this,r=V.data;if(!I1(r).length)return p;let t=r.payment_methods.length?B3(r,V.month):[],a=t.find(A=>!A.method)?.contracts.length??0,n=t.find(A=>(A.method?.id??$1)===H);return o`<details class="card methods">
        <summary>${C("payment.title")}${a?o` <span class="soft small">· ${C("payment.missing",{n:a})}</span>`:p}</summary>
        ${t.length?o`<p class="soft small">${C("payment.help",{month:e.month(V.month)})}</p>
              <ul>${t.map(A=>this.sumRow(A))}</ul>
              <div class="foot"><button type="button" class="btn" @click=${()=>this.startAssigning()}>${C("payment.assign")}</button></div>`:o`<p class="soft">${C("payment.start")}</p>`}
      </details>
      ${H?o`<fb-sheet .heading=${H==="assign"?C("payment.assign"):H===$1?C("payment.none"):this.name(H)} .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
            ${H==="assign"?this.assigning():this.detail(n)}</fb-sheet>`:p}`}};e1.styles=[h,u`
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
    `],l([v()],e1.prototype,"open",2),l([v()],e1.prototype,"target",2),l([v()],e1.prototype,"picked",2),l([v()],e1.prototype,"onlyOpen",2),l([v()],e1.prototype,"busy",2),l([v()],e1.prototype,"last",2);var D2=240,B5=10,Z0=24,P1=56,h0=2,N2=(M,L,C,H,V)=>{let e=V?Math.min(4,H,C/2):0;return`M${M} ${L+H}V${L+e}q0 ${-e} ${e} ${-e}h${C-2*e}q${e} 0 ${e} ${e}V${L+H}z`},r1=class extends R{constructor(){super(...arguments);this.months=[];this.month="";this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(260,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect(),V=(H.width-P1)/12;this.active=Math.min(11,Math.max(0,Math.floor((C.clientX-H.left-P1)/V)))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(11,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){return this.active>=0?this.active:Math.max(0,this.months.findIndex(C=>C.key===this.month))}render(){let{t:C,format:H,months:V,width:e,shown:r}=this,t=V.some(c=>c.income!==null),a=Math.max(...V.map(c=>Math.max(B2(c),c.income??0))),n=D1(a),A=n.at(-1)||1,i=D2-B5-Z0,m=c=>B5+i*(1-c/A),d=(e-P1)/12,s=Math.min(24,d*.62),k=c=>P1+d*(c+.5),E=m5.filter(c=>V.some(x=>x[c])),f=V.map((c,x)=>{let S=E.filter(_=>c[_]>0),I=0;return S.map((_,v1)=>{let A1=m(I);I+=c[_];let q=Math.max(1,A1-m(I)-(v1<S.length-1?h0:0));return W`<path class=${_} d=${N2(k(x)-s/2,A1-q,s,q,v1===S.length-1)}></path>`})}),z=V.map((c,x)=>`${k(x)},${m(c.income??0)}`).join(" ");return o`
      <svg viewBox="0 0 ${e} ${D2}" height=${D2} tabindex="0" role="img" aria-label=${C("stats.year_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${c=>c.pointerType==="mouse"&&(this.active=-1)}>
        <rect class="band" x=${P1+d*r} y=${B5} width=${d} height=${i} rx="4"></rect>
        ${n.map(c=>W`<line class="rule" x1=${P1} x2=${e} y1=${m(c)} y2=${m(c)}></line>
          <text x=${P1-8} y=${m(c)+4} text-anchor="end">${H.axis(c,A)}</text>`)}
        ${f}
        ${t?W`<polyline class="line" points=${z}></polyline>
              <circle class="dot" cx=${k(r)} cy=${m(V[r].income??0)} r="5"></circle>`:p}
        ${V.map((c,x)=>W`<text class=${x===r?"on":""} x=${k(x)} y=${D2-6} text-anchor="middle">${d<34?H.shortMonth(c.key).slice(0,1):H.shortMonth(c.key)}</text>`)}
      </svg>
      ${this.legend(E,t,V[r])}
    `}legend(C,H,V){let{t:e,format:r,months:t}=this,a=A=>t.reduce((i,m)=>i+A(m),0),n=(A,i,m="")=>{let d=s=>o`<td class="num ${s<-.005?"minus":""}">${r.money(s)}</td>`;return o`<tr class=${m}><th scope="row">${A}</th>${d(i(V))}${d(a(i))}</tr>`};return o`<table>
      <thead><tr><th></th><th scope="col">${r.shortMonth(V.key)}</th><th scope="col">${V.key.slice(0,4)}</th></tr></thead>
      <tbody>
        ${H?n(o`<i class="key key--line"></i>${e("table.income")}`,A=>A.income??0):p}
        ${C.map(A=>n(o`<i class="key ${A}"></i>${e(`stats.${A}`)}`,i=>i[A]))}
        ${n(e("table.expenses"),B2,"sum")}
        ${H?n(e("table.budget"),A=>(A.income??0)-B2(A),"sum"):p}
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
    `],l([Z({attribute:!1})],r1.prototype,"months",2),l([Z({attribute:!1})],r1.prototype,"t",2),l([Z({attribute:!1})],r1.prototype,"format",2),l([Z()],r1.prototype,"month",2),l([v()],r1.prototype,"active",2),l([v()],r1.prototype,"width",2);var I2=190,T5=10,S0=24,z1=48,_3=2,i1=class extends R{constructor(){super(...arguments);this.months=[];this.year="";this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width))}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}render(){let{t:C,format:H,width:V}=this,e=d3(this.months);if(!e.length)return p;let r=(this.months.find(c=>c.forecast)??this.months.at(-1)).key.slice(0,4),t=c=>e.findIndex(x=>x.year===c),a=Math.max(0,t(this.year)>=0?t(this.year):t(r)),n=c=>this.year=e[Math.min(e.length-1,Math.max(0,c))].year,A=D1(Math.max(...e.map(c=>c.repaid+c.interest)),3),i=A.at(-1)||1,m=I2-T5-S0,d=c=>T5+m*(1-c/i),s=(V-z1)/e.length,k=Math.min(28,s*.62),E=Math.ceil(36/s),f=c=>{let x=c.currentTarget.getBoundingClientRect();n(Math.floor((c.clientX-x.left-z1)/s))},z=c=>{let x={ArrowLeft:-1,ArrowRight:1}[c.key];x&&(c.preventDefault(),n(a+x))};return o`
      <svg viewBox="0 0 ${V} ${I2}" height=${I2} tabindex="0" role="img" aria-label=${C("loan.plan_label")} @click=${f} @keydown=${z}>
        <rect class="band" x=${z1+s*a} y=${T5} width=${s} height=${m} rx="4"></rect>
        ${A.map(c=>W`<line class="rule" x1=${z1} x2=${V} y1=${d(c)} y2=${d(c)}></line>
          <text x=${z1-8} y=${d(c)+4} text-anchor="end">${H.axis(c,i)}</text>`)}
        ${e.map((c,x)=>{let S=z1+s*(x+.5),I=S-k/2,_=d(c.repaid),v1=d(c.repaid+c.interest),A1=c.repaid>0&&c.interest>0,q=m2=>Math.max(1,m2);return W`${c.repaid>0?W`<path class="repaid" d=${N2(I,_+(A1?_3:0),k,q(d(0)-_-(A1?_3:0)),!A1)}></path>`:p}
            ${c.interest>0?W`<path class="interest" d=${N2(I,_-q(_-v1),k,q(_-v1),!0)}></path>`:p}
            ${x===a||x%E===0&&Math.abs(x-a)>=E?W`<text class=${x===a?"on":""} x=${Math.min(S,V-14)} y=${I2-6} text-anchor="middle">${c.year}</text>`:p}`})}
      </svg>
      ${this.table(e[a])}`}table(C){let{t:H,format:V}=this,e=r=>[r.repaid+r.interest,r.repaid,r.interest,r.balance].map(t=>o`<td class="num">${V.decimal(t)}</td>`);return o`<table aria-live="polite">
      <thead><tr><th scope="col">${C.year}</th><th scope="col">${H("loan.paid")}</th>
        <th scope="col"><i class="key repaid"></i>${H("loan.repayment")}</th><th scope="col"><i class="key interest"></i>${H("loan.interest_paid")}</th><th scope="col">${H("loan.balance")}</th></tr></thead>
      <tbody>
        ${C.months.map(r=>o`<tr><th scope="row">${V.shortMonth(r.key)}</th>${e(r)}</tr>
            ${r.extra||r.drawn?o`<tr class="note soft"><td colspan="5">${[r.extra?`${H("loan.extra")} ${V.money(r.extra)}`:"",r.drawn?`${H("loan.draw")} ${V.money(r.drawn)}`:""].filter(Boolean).join(" · ")}</td></tr>`:p}`)}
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
    `],l([Z({attribute:!1})],i1.prototype,"months",2),l([Z({attribute:!1})],i1.prototype,"t",2),l([Z({attribute:!1})],i1.prototype,"format",2),l([v()],i1.prototype,"year",2),l([v()],i1.prototype,"width",2);var R3={monthly_expenses:"expenses.monthly",periodic_expenses:"expenses.periodic",variable_expenses:"expenses.variable",loans:"loan.title"},F3={description:"field.description",amount:"field.amount",category:"field.category",due:"field.due_date"},_5={search:"",person:"",kind:"",category:"",status:"active",method:""},U1=M=>"interval_months"in M,E3=(M,L)=>F(M,L)/(U1(M)?M.interval_months:1),o1=class extends b{constructor(){super(...arguments);this.segment="monthly_expenses";this.filter=_5;this.sort="description";this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close()}willUpdate(C){!C.has("preset")||!this.preset||(this.segment=this.preset.segment,this.filter={..._5,category:this.preset.category})}categoryName(C){return this.store.data.expense_categories.find(H=>H.id===C)?.name??"—"}person(C){let H=this.store.data.people.find(V=>V.id===C);return o`<span class="person" style="--person:${K(H?.color??0)}">${H?.name??"—"}</span>`}paid(C){let{method:H}=this.filter,V=this.store.data.payment_methods;return!H||!("description"in C)?!0:H==="-"?!c1(V,C.payment_method_id).length:$5(V,C,H)}fits(C){let H=this.filter,V="description"in C?C.description:`${C.place??""} ${C.note??""}`;return(!H.person||C.person_id===H.person)&&(!H.kind||C.kind===H.kind)&&(!H.category||C.category_id===H.category)&&this.paid(C)&&`${V} ${this.categoryName(C.category_id)}`.toLocaleLowerCase().includes(H.search.trim().toLocaleLowerCase())}contracts(C){let H=new Date,V={description:(e,r)=>e.description.localeCompare(r.description),amount:(e,r)=>F(r,this.store.month)-F(e,this.store.month),category:(e,r)=>this.categoryName(e.category_id).localeCompare(this.categoryName(r.category_id)),due:(e,r)=>U1(e)&&U1(r)?l1(e,H).getTime()-l1(r,H).getTime():0};return this.store.data[C].filter(e=>this.fits(e)&&(this.filter.status==="all"||E1(e,this.store.month)===this.filter.status||this.filter.status==="active"&&!!J(e,this.store.month))).sort((e,r)=>V[this.sort](e,r)||V.description(e,r))}tools(C){let{t:H,filter:V}=this,e=this.store.data,r=C!=="variable_expenses",t=[V.person,V.kind,V.category,r&&V.status!=="active",r&&V.method].filter(Boolean).length,a=(i,m,d)=>o`<label class="field small">${H(i)}
      <select class="input" @change=${s=>this.filter={...V,[m]:s.target.value}}>
        ${d.map(([s,k])=>o`<option value=${s} .selected=${s===V[m]}>${k}</option>`)}
      </select>
    </label>`,n=["",H("common.all")],A=[...e.expense_categories].sort((i,m)=>i.name.localeCompare(m.name));return o`
      <div class="tools">
        <input class="input" type="search" aria-label=${H("expenses.search")} placeholder=${H("expenses.search")}
          .value=${V.search} @input=${i=>this.filter={...V,search:i.target.value}} />
        ${r?o`<button type="button" class="btn" @click=${()=>this.open={sheet:"contract"}}>${O(L1)}${H("contract.new")}</button>`:p}
      </div>
      <details>
        <summary>${t?H("expenses.filter_active",{n:t}):H("expenses.filter")}</summary>
        <div class="fields">
          ${a("field.contract_payer","person",[n,...e.people.map(i=>[i.id,i.name])])}
          ${a("field.kind","kind",[n,["shared",H("kind.shared")],["own",H("kind.own")]])}
          ${a("field.category","category",[n,...A.map(i=>[i.id,i.name])])}
          ${r&&e.payment_methods.length?a("payment.field","method",[n,...[...e.payment_methods].sort((i,m)=>i.name.localeCompare(m.name)).map(i=>[i.id,i.name]),["-",H("payment.none")]]):p}
          ${r?o`${a("expenses.status","status",[["active",H("expenses.active")],["ended",H("expenses.ended")],["planned",H("expenses.planned")],["all",H("common.all")]])}
                <label class="field small">${H("expenses.sort")}
                  <select class="input" @change=${i=>this.sort=i.target.value}>
                    ${Object.keys(F3).filter(i=>i!=="due"||C==="periodic_expenses").map(i=>o`<option value=${i} .selected=${i===this.sort}>${H(F3[i])}</option>`)}
                  </select>
                </label>`:p}
        </div>
        ${t?o`<button type="button" class="btn btn--small btn--quiet" @click=${()=>this.filter=_5}>${H("expenses.reset")}</button>`:p}
      </details>
    `}contractRow(C){let{t:H,format:V}=this,e=new Date,r=E1(C,this.store.month)==="active"?M2(C,e):null,t=J(C,this.store.month),a=this.store.data.payment_methods.find(A=>A.id===C.payment_method_id),n=C.changes.find(A=>A.from.slice(0,7)>this.store.month&&!e2(C,A.from.slice(0,7)));return o`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"contract",entry:C}}>
        <span class="row__title">${C.description}</span>
        <span class="row__amount num">${V.money(F(C,this.store.month))}</span>
        <span class="meta soft small">
          ${t?o`<strong>${H(t<0?"special.refund_in":"special.in",{amount:V.money(Math.abs(t))})}</strong>`:p}
          ${this.person(C.person_id)}<span>${H(`kind.${C.kind}`)}</span><span>${this.categoryName(C.category_id)}</span>
          ${a?o`<span>${a.name}</span>`:p}
          ${U1(C)?o`<span>${H(k5(C.interval_months),{n:C.interval_months})}, ${H("contract.due",{date:V.day(l1(C,e))})}</span>`:p}
          ${C.valid_from&&E1(C,this.store.month)==="planned"?o`<span>${H("contract.from",{date:V.day(N(C.valid_from))})}</span>`:p}
          ${n?o`<span>${H("price.next",{month:V.month(n.from.slice(0,7)),amount:V.money(n.amount)})}</span>`:p}
          ${C.valid_until?o`<span>${H("contract.until",{date:V.day(N(C.valid_until))})}</span>`:p}
          ${r&&r.deadline>=e?o`<span>${H("contract.cancel_by",{date:V.day(r.deadline)})}</span>`:p}
        </span>
        ${U1(C)?o`<span class="meta--right soft small num">${H("common.per_month",{amount:V.money(E3(C,this.store.month))})}</span>`:p}
      </button>
    </li>`}contractList(C){let{t:H,format:V}=this,e=this.contracts(C),r=e.reduce((t,a)=>t+J(a,this.store.month),0);return o`<section class="card list">
      ${e.length?o`<ul>${e.map(t=>this.contractRow(t))}</ul>
            ${r?o`<p class="total"><span>${H("special.sum",{month:V.month(this.store.month)})}</span><span class="num">${V.money(r)}</span></p>`:p}
            <p class="total"><span>${H("expenses.sum_month")}</span><span class="num">${V.money(e.reduce((t,a)=>t+(E1(a,this.store.month)==="active"||this.filter.status!=="active"?E3(a,this.store.month):0),0))}</span></p>`:this.empty(this.store.data[C].length>0)}
    </section>`}bookingList(){let{t:C,format:H,store:V}=this,e=V.data.variable_expenses.filter(t=>t.date.startsWith(V.month)),r=e.filter(t=>this.fits(t)).sort(g2);return o`<section class="card list">
      ${r.length?o`${a3(r).map(t=>o`<p class="day"><span>${H.weekday(N(t.date))}</span><span class="num">${H.money(t.sum)}</span></p>
                <ul>${t.items.map(a=>this.bookingRow(a))}</ul>`)}
            <p class="total"><span>${C("expenses.sum")}</span><span class="num">${H.money(r.reduce((t,a)=>t+a.amount,0))}</span></p>`:e.length?this.empty(!0):o`<p class="empty soft">${C("booking.none")}</p>`}
    </section>`}bookingRow(C){let{t:H,format:V}=this,e=this.categoryName(C.category_id);return o`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"booking",entry:C}}>
        <span class="row__title">${e}</span><span class="row__amount num">${V.money(C.amount)}</span>
        <span class="meta soft small">${this.person(C.person_id)}<span>${H(`kind.${C.kind}`)}</span>${C.place?o`<span>${C.place}</span>`:p}${C.note?o`<span>${C.note}</span>`:p}</span>
      </button>
      <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${H("booking.delete")}: ${e} ${V.money(C.amount)}`}
        @click=${()=>this.store.remove("variable_expenses",C,H("booking.deleted",{text:`${e} · ${V.money(C.amount)}`}))}>${O(s1)}</button>
    </li>`}empty(C){return o`<p class="empty soft">${this.t(C?"expenses.no_match":"expenses.empty")}</p>`}sheet(C){let{t:H,open:V}=this;if(!V)return p;let e=V.sheet==="remove"?H("contract.remove_title",{name:V.entry.description}):V.sheet==="specials"?`${H("special.title")}: ${V.entry.description}`:V.sheet==="booking"?H(V.entry?"booking.edit":"booking.new"):H(V.entry?"contract.edit":C==="monthly_expenses"?"contract.new_monthly":"contract.new_periodic");return o`<fb-sheet .heading=${e} .closeLabel=${H("common.close")} @closed=${()=>this.open=void 0}>
      ${V.sheet==="contract"?o`<fb-contract-form .type=${C} .entry=${V.entry} .store=${this.store} .t=${H} .format=${this.format}
            @done=${this.closeSheet} @specials=${()=>this.open={sheet:"specials",entry:V.entry}} @remove=${()=>this.open={sheet:"remove",entry:V.entry}}></fb-contract-form>`:V.sheet==="booking"?o`<fb-booking-form .entry=${V.entry} .store=${this.store} .t=${H} .format=${this.format} @done=${this.closeSheet}></fb-booking-form>`:V.sheet==="specials"?o`<fb-specials-editor .type=${C} .contractId=${V.entry.id} .store=${this.store} .t=${H} .format=${this.format}></fb-specials-editor>`:this.removal(C,V.entry)}
    </fb-sheet>`}removal(C,H){let{t:V,store:e,format:r}=this,t=async()=>{let{created_at:A,...i}=H,m=s=>C==="periodic_expenses"?e.save(C,{...i,valid_until:s}):e.save(C,{...i,valid_until:s}),d={text:V("contract.ended",{name:H.description}),undo:()=>m(H.valid_until)};await e.attempt(()=>m(V2(e.month)),d)&&this.closeSheet()},a=async()=>{let A=V("booking.deleted",{text:H.description});await e.remove(C,H,A)&&this.closeSheet()},n=E1(H,e.month)==="active"&&(!H.valid_until||H.valid_until>V2(e.month));return o`
      ${n?o`<div class="choice">
            <button type="button" class="btn btn--primary" @click=${t}>${V("contract.end",{month:r.month(e.month)})}</button>
            <p class="soft">${V("contract.end_help")}</p>
          </div>`:p}
      <div class="choice">
        <button type="button" class="btn btn--danger" @click=${a}>${V("contract.delete")}</button>
        <p class="soft">${V("contract.delete_help")}</p>
      </div>
    `}render(){let{t:C}=this,H=this.store.data.household.variable_enabled,V=this.segment==="variable_expenses"&&!H?"monthly_expenses":this.segment;return o`<div class="stack">
      <div class="segments" role="group" aria-label=${C("expenses.segments")}>
        ${Object.keys(R3).filter(e=>H||e!=="variable_expenses").map(e=>o`<button type="button" aria-pressed=${e===V?"true":"false"}
              @click=${()=>{this.segment=e,e!=="periodic_expenses"&&this.sort==="due"&&(this.sort="description")}}>${C(R3[e])}</button>`)}
      </div>
      ${V==="loans"?o`<fb-loans-view .store=${this.store} .t=${C} .format=${this.format}></fb-loans-view>`:o`<div>${this.tools(V)}</div>
            ${V==="variable_expenses"?p:o`<fb-payment-summary .store=${this.store} .t=${C} .format=${this.format} @contract=${e=>{this.segment=U1(e.detail)?"periodic_expenses":"monthly_expenses",this.open={sheet:"contract",entry:e.detail}}}></fb-payment-summary>`}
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
    `],l([Z({attribute:!1})],o1.prototype,"preset",2),l([v()],o1.prototype,"segment",2),l([v()],o1.prototype,"filter",2),l([v()],o1.prototype,"sort",2),l([v()],o1.prototype,"open",2);var f0={"tab.overview":"Übersicht","nav.label":"Bereiche","special.title":"Sonderzahlungen","special.help":"Nachzahlungen, Strafen oder Erstattungen zu diesem Vertrag. Sie zählen nur in ihrem Monat, mit Kategorie und Zahler des Vertrags, auch wenn er schon beendet ist.","special.cost":"Nachzahlung oder Strafe","special.refund":"Erstattung","special.add":"Eintragen","special.note_example":"z. B. Nachzahlung 2026","special.in":"+ Sonderzahlung {amount}","special.refund_in":"− Erstattung {amount}","special.sum":"Sonderzahlungen {month}","csv.specials":"Sonderzahlungen","csv.file_specials":"sonderzahlungen","limit.title":"Monatslimits","limit.field":"Limit pro Monat","limit.none":"kein Limit","limit.help":"Zählt alles in dieser Kategorie, gemeinsame und eigene Ausgaben, Verträge eingeschlossen.","limit.left":"noch {amount}","limit.over":"{amount} über dem Limit","limit.of":"{spent} von {limit}","limit.after":"danach noch {amount}","limit.after_over":"danach {amount} darüber","limit.limit":"Limit {amount}","limit.days":"Noch {n} Tage in diesem Monat","limit.last_day":"Letzter Tag des Monats","card.show_limits":"Monatslimits anzeigen","loan.title":"Kredite","loan.new":"Kredit erfassen","loan.edit":"Kredit bearbeiten","loan.empty_title":"Restschuld im Blick","loan.empty":"Erfasse zu einer monatlichen Rate Restschuld und Zins. Dann siehst du, ob die Schulden sinken und wann der Kredit abbezahlt ist.","loan.no_contract":"Lege die Rate zuerst als monatliche Ausgabe an. Danach kannst du sie hier als Kredit erfassen.","loan.contract":"Welche monatliche Ausgabe ist die Rate?","loan.contract_help":"Die Rate zählt weiter genau einmal als Ausgabe.","loan.type":"Art","loan.installment":"Ratenkredit","loan.credit_line":"Rahmenkredit","loan.balance":"Restschuld","loan.first_balance":"Restschuld zu Beginn","loan.as_of":"Stand vom","loan.balance_help":"Am besten vom letzten Kontoauszug. Eine Rate vom selben Tag ist darin schon enthalten. Bei einem neuen Kredit: Auszahlungsbetrag und Tag der Auszahlung.","loan.rate":"Sollzins pro Jahr in %","loan.rate_from":"Neuer Zinssatz gilt ab","loan.rate_always":"von Anfang an (Korrektur)","loan.payment_day":"Rate wird abgebucht am","loan.plan":"Tilgungsplan","loan.plan_help":"Jahr antippen für die einzelnen Monate. Beträge in Euro.","loan.plan_label":"Tilgung und Zinsen je Jahr. Mit den Pfeiltasten das Jahr wählen.","loan.paid":"Gezahlt","loan.charge":"Abbuchung","loan.charge_total":"Ein fester Betrag, Zinsen sind darin enthalten","loan.charge_percent":"Tilgung in % der Schuld, Zinsen extra","loan.charge_fixed":"Feste Tilgung, Zinsen extra","loan.charge_help":"Die App berechnet Tilgung und Zinsen ab dem Stichtag jeden Monat selbst. Der Betrag der Ausgabe wird dadurch ersetzt.","loan.percent":"Tilgung in %","loan.minimum":"Mindestens","loan.fixed":"Tilgung im Monat","loan.next_payment":"Nächste Abbuchung: {month}","loan.repayment":"Tilgung","loan.together":"Zusammen","contract.calculated":"Der Betrag ergibt sich aus Tilgung und Zinsen des Kredits. Ändern kannst du ihn unter Kredite.","loan.limit":"Kreditrahmen","loan.final_payment":"letzte Rate {amount}","loan.from":"Erste Rate am","loan.until":"Letzte Rate laut Vertrag","loan.until_help":"Die erste Rate ist bei einem neuen Kredit wichtig, sonst kommen Zinsen für die Zeit vor der Auszahlung dazu. Die letzte kann leer bleiben, dann läuft er, bis er abbezahlt ist. Beide sind „Läuft seit“ und „Läuft bis“ der Ausgabe.","loan.total":"Restschuld gesamt","loan.last_year":"in den letzten 12 Monaten","loan.since":"seit {date}","loan.rose":"{amount} mehr","loan.fell":"{amount} weniger","loan.unchanged":"Unverändert","loan.repaid":"Getilgt","loan.drawn":"Neu abgerufen","loan.opened":"Neu aufgenommen","loan.adjusted":"Abgleich mit der Bank","loan.change":"Veränderung der Schuld","loan.interest_paid":"Zinsen","loan.drawn_all":"{drawn} abgerufen, {repaid} getilgt: Die Tilgung wurde vollständig wieder abgerufen.","loan.drawn_part":"{drawn} abgerufen, {repaid} getilgt","loan.instalment":"Rate {amount}","loan.available":"{amount} frei","loan.paid_off":"Abbezahlt im {month}","loan.paid_off_line":"Ohne neue Abrufe abbezahlt im {month}","loan.done":"Abbezahlt","loan.residual":"Am Vertragsende ({month}) bleiben {amount} offen","loan.endless":"Die Rate deckt die Zinsen nicht, die Schuld sinkt nie","loan.interest_ahead":"Bis zum Ende fallen noch etwa {amount} Zinsen an.","loan.forecast":"erwartet","loan.chart_label":"Restschuld nach Monaten, gestrichelt ist die Erwartung. Mit den Pfeiltasten den Monat wählen.","loan.draw":"Abruf","loan.extra":"Sondertilgung","loan.add_draw":"Abruf eintragen","loan.add_extra":"Sondertilgung","loan.add_balance":"Mit Bank abgleichen","loan.draw_help":"Geld, das du aus dem Rahmen auf dein Konto geholt hast. Es erhöht die Schuld und zählt nicht als Einnahme.","loan.extra_help":"Senkt nur die Schuld. Soll sie auch als Ausgabe zählen, trage sie zusätzlich als Sonderzahlung am Vertrag ein.","loan.bookings":"Buchungen","loan.estimate":"Zwischen zwei Abgleichen ist die Restschuld berechnet. Gleiche sie ab und zu mit dem Kontoauszug ab.","loan.stop":"Nicht mehr als Kredit führen","loan.stop_help":"Restschuld, Zins und Kreditbuchungen von „{name}“ werden gelöscht. Die monatliche Ausgabe bleibt.","loan.stopped":"Kein Kredit mehr: {name}","price.question":"Ab wann gilt der neue Betrag?","price.from":"Neuer Betrag ab","price.from_help":"Frühere Monate behalten den bisherigen Betrag.","price.correct":"Nur eine Korrektur","price.correct_all":"Gilt auch rückwirkend, vergangene Monate rechnen sich neu.","price.correct_since":"Ersetzt den Betrag, der seit {month} gilt.","price.history":"Betragsverlauf","price.first":"Anfangs","price.since":"ab {month}","price.remove":"Änderung ab {month} entfernen","price.next":"ab {month}: {amount}","price.past":"Frühere Preisänderung nachtragen","price.past_help":"Ab {month} gilt {amount}. Trage ein, was davor galt.","price.before":"Betrag davor","price.changed_in":"Geändert ab","price.take_over":"In den Verlauf übernehmen","csv.payment":"Bezahlt über","csv.changes":"Betragsverlauf","booking.more":"Weitere Angaben","card.name":"Budget: Schnell buchen","card.description":"Einkäufe direkt im Dashboard buchen. Für nicht freigegebene Benutzer unsichtbar.","card.title":"Titel","card.show_settlement":"Ausgleich des Monats anzeigen","card.off":"Variable Ausgaben sind ausgeschaltet. Einschalten lassen sie sich im Budget unter Einstellungen.","card.not_set_up":"Das Budget ist noch nicht eingerichtet.","card.open":"Budget öffnen","remind.title":"Hinweise auf Kündigungsfristen","remind.text":"Eine Nachricht aufs Handy, wenn ein Vertrag bald gekündigt werden muss, und eine letzte Erinnerung drei Tage vorher. Jeweils gegen 9 Uhr, ohne Beträge.","remind.recipients":"Wer bekommt sie?","remind.none":"Es gibt noch kein Handy mit der Home-Assistant-App.","remind.days":"Wie lange vorher?","remind.test":"Testnachricht senden","remind.sent":"Testnachricht gesendet.","tab.stats":"Analysen","tab.settings":"Einstellungen","stats.categories":"Ausgaben nach Kategorie, {month}","stats.places":"Variable Ausgaben nach Ort, {month}","stats.year":"Einnahmen und Ausgaben {year}","stats.year_filtered":"Ausgaben der Auswahl {year}","stats.year_label":"Jahresverlauf nach Monaten. Mit den Pfeiltasten den Monat wählen, die Werte stehen in der Tabelle darunter.","stats.monthly":"Monatlich","stats.periodic":"Periodisch","stats.variable":"Variabel","stats.savings":"Sparen","stats.share":"{percent} der Ausgaben","stats.share_variable":"{percent} der variablen Ausgaben","stats.average":"Ø 3 Monate {amount}","stats.show_entries":"Einträge anzeigen","stats.no_place":"Ohne Angabe","stats.other_places":"Weitere Orte","stats.accrual_note":"Periodische Ausgaben zählen hier mit ihrem Monatsanteil, damit sich die Monate vergleichen lassen.","stats.filter_note":"Einnahmen und Budget gelten nur für den ganzen Haushalt und sind deshalb ausgeblendet.","payment.title":"Zahlungswege","payment.new":"Neuer Zahlungsweg","payment.field":"Bezahlt über","payment.none":"Ohne Zahlungsweg","payment.via":"über {name}","payment.via_field":"Wird abgebucht über","payment.direct":"Nichts weiter, zum Beispiel ein Konto","payment.via_help":"Eine Kreditkarte wird vom Girokonto abgebucht, PayPal vielleicht von der Karte. So zählt ein Vertrag auf dem ganzen Weg mit.","payment.owner":"Gehört","payment.settings_help":"Für monatliche und periodische Ausgaben. Trage die Kartenabrechnung selbst nicht als Ausgabe ein, sonst zählt alles doppelt.","payment.examples":"Übliche anlegen","payment.start":"Lege in den Einstellungen an, worüber ihr zahlt. Dann siehst du hier, was über welches Konto und welche Karte läuft.","payment.missing":"{n} ohne Zuordnung","payment.help":"Abgebucht im {month}, darunter der Durchschnitt. Die Summen überschneiden sich: Was über PayPal auf die Karte geht, zählt bei beiden.","payment.average":"Ø {amount} im Monat","payment.contracts":"{n} Ausgaben","payment.contract":"1 Ausgabe","payment.through":"über {name}","payment.empty":"In diesem Monat läuft nichts darüber.","payment.assign":"Mehrere zuordnen","payment.assign_n":"{n} zuordnen","payment.assigned":"{n} zugeordnet: {name}","payment.only_open":"Nur ohne Zuordnung","payment.pick_all":"Alle auswählen","payment.pick_none":"Auswahl aufheben","payment.all_done":"Alle laufenden Ausgaben sind zugeordnet.","master.expense_categories":"Ausgaben-Kategorien","master.new_person":"Neue Person","master.new_category":"Neue Kategorie","master.edit":"Bearbeiten","master.name":"Name","master.savings":"Rücklage","master.is_savings":"Rücklage oder Sparen","master.savings_help":"Rücklagen stehen in der Zeile „Sparen“ und zählen nicht zu den gemeinsamen Kosten.","master.entries":"{n} Einträge","master.delete":"Löschen","master.delete_title":"„{name}“ löschen","master.move":"{n} Einträge verschieben nach","master.choose":"Bitte wählen …","master.unused":"Wird von keinem Eintrag verwendet.","master.income_lost":"Dazu gehören {n} Einnahmen. Sie werden mit gelöscht, vergangene Monate rechnen sich dadurch neu.","master.person_in_use":"Dieser Person sind noch {n} Ausgaben zugeordnet. Ordne sie zuerst jemand anderem zu oder lösche sie.","master.last":"Mindestens ein Eintrag muss bleiben.","settings.household":"Haushalt","settings.mode":"Rechenweise für periodische Ausgaben","settings.accrual":"Rückstellung","settings.accrual_help":"Jeden Monat anteilig. Im Fälligkeitsmonat ist das Geld schon zurückgelegt.","settings.cash":"Kassensicht","settings.cash_help":"Der volle Betrag im Fälligkeitsmonat.","settings.variable":"Variable Ausgaben erfassen","settings.variable_help":"Einzelne Einkäufe buchen und getrennt abrechnen. Ausschalten löscht nichts, die Buchungen zählen nur nicht mehr mit.","csv.title":"Tabellen (CSV)","csv.text":"Zum Öffnen in Excel oder Numbers.","csv.german":"1","csv.expenses":"Verträge","csv.bookings":"Buchungen","csv.income":"Einnahmen","csv.file_expenses":"vertraege","csv.file_bookings":"buchungen","csv.file_income":"einnahmen","csv.month":"Monat","csv.person":"Wer","csv.category":"Kategorie","csv.amount":"Betrag","csv.date":"Datum","csv.place":"Wo","csv.kind":"Typ","csv.note":"Notiz","csv.type":"Art","csv.description":"Bezeichnung","csv.interval":"Turnus (Monate)","csv.due":"Nächste Fälligkeit","csv.per_month":"Je Monat","csv.valid_from":"Läuft seit","csv.valid_until":"Läuft bis","csv.notice":"Kündigungsfrist (Tage)","csv.renewal":"Verlängerung","csv.monthly":"Monatlich","csv.periodic":"Periodisch","tab.expenses":"Ausgaben","tab.income":"Einnahmen","common.close":"Schließen","common.cancel":"Abbrechen","common.save":"Speichern","common.undo":"Rückgängig","common.all":"Alle","common.per_month":"{amount} / Monat","kind.shared":"Gemeinsam","kind.own":"Eigene","field.amount":"Betrag","field.date":"Datum","field.category":"Kategorie","field.place":"Wo","field.place_example":"Ort …","field.note":"Notiz","field.payer":"Wer hat bezahlt?","field.contract_payer":"Wer zahlt?","field.kind":"Typ","field.description":"Bezeichnung","field.interval":"Turnus","field.due_date":"Fällig am","field.valid_from":"Läuft seit","field.valid_until":"Läuft bis","field.notice_period":"Kündigungsfrist","field.renewal":"Verlängert sich am","field.none":"nicht hinterlegt","interval.1":"Monatlich","interval.2":"Zweimonatlich","interval.3":"Vierteljährlich","interval.6":"Halbjährlich","interval.12":"Jährlich","interval.24":"Zweijährlich","interval.n":"Alle {n} Monate","notice.days":"{n} Tage","booking.new":"Neue Buchung","booking.edit":"Buchung bearbeiten","booking.book":"Buchen","booking.book_more":"Buchen und weitere","booking.booked":"Gebucht: {text}","booking.deleted":"Gelöscht: {text}","booking.delete":"Löschen","booking.progress":"{name}: {amount} im {month}","booking.average":"Ø {amount}","booking.none":"Für diesen Monat ist noch nichts gebucht.","expenses.monthly":"Monatlich","expenses.periodic":"Periodisch","expenses.variable":"Variabel","expenses.segments":"Art der Ausgaben","expenses.search":"Suchen …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Zeitraum","expenses.active":"Laufend","expenses.ended":"Beendet","expenses.planned":"Künftig","expenses.sort":"Sortieren","expenses.reset":"Zurücksetzen","expenses.sum_month":"Summe je Monat","expenses.sum":"Summe","expenses.empty":"Hier ist noch nichts erfasst.","expenses.no_match":"Kein Eintrag passt zur Auswahl.","contract.new_monthly":"Neue monatliche Ausgabe","contract.new_periodic":"Neue periodische Ausgabe","contract.new":"Neu","contract.edit":"Ausgabe bearbeiten","contract.due":"fällig am {date}","contract.until":"läuft bis {date}","contract.from":"ab {date}","contract.cancel_by":"kündbar bis {date}","contract.validity_help":"Leer heißt unbegrenzt. „Läuft bis“ beendet einen gekündigten Vertrag, ohne dass vergangene Monate sich ändern.","contract.provision":"Rückstellung: {amount} pro Monat","contract.deadline":"Verlängert sich am {renewal}, Kündigung also bis {deadline}.","contract.no_renewal":"Für die Erinnerung fehlt noch der Verlängerungstermin.","contract.period_wrong":"Das Ende liegt vor dem Beginn.","contract.remove":"Beenden oder löschen …","contract.remove_title":"„{name}“ entfernen","contract.end":"Zum Ende {month} beenden","contract.end_help":"Zählt danach nicht mehr mit, bleibt aber in allen früheren Monaten erhalten. Meist die richtige Wahl.","contract.delete":"Endgültig löschen","contract.delete_help":"Verschwindet auch rückwirkend, vergangene Monate rechnen sich neu. Nur für Tippfehler und Doppeltes.","contract.ended":"Beendet: {name}","income.title":"Einnahmen {month}","income.year":"Übersicht {year}","income.carry":"Auf alle folgenden Monate {year} übertragen","income.carried":"Auf die folgenden Monate übertragen.","income.copy_text":"Für {year} ist noch nichts erfasst.","income.copy":"Werte aus {year} übernehmen","income.copied":"Werte übernommen.","income.help":"Beträge werden gespeichert, sobald du das Feld verlässt.","income.month":"Monat","income.no_categories":"Es gibt noch keine Einnahmen-Kategorie.","settle.mark":"Als erledigt vermerken","settle.unmark":"Vermerk lösen","settle.running":"Der Monat läuft noch, der Betrag kann sich ändern.","common.loading":"Budget wird geladen …","common.error":"Das hat nicht geklappt: {message}","common.retry":"Neu laden","common.total":"Gesamt","denied.title":"Kein Zugriff","denied.text":"Dieses Konto ist für das Budget nicht freigegeben. Freigeben kann es ein Administrator unter Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren.","setup.title":"Budget einrichten","setup.text":"Übernimm deine Sicherung aus der Haushaltsrechnung oder beginne neu.","setup.fresh":"Neu beginnen","setup.fresh_text":"Wer teilt sich die Kosten? Die üblichen Kategorien sind schon dabei.","setup.person":"Person {n}","setup.add_person":"Weitere Person","setup.start":"Budget anlegen","import.title":"Sicherung übernehmen","import.text":"In der Haushaltsrechnung: Einstellungen → Sichern und wiederherstellen → als JSON herunterladen.","import.choose":"Datei auswählen","import.unreadable":"Die Datei ist keine JSON-Datei.","import.too_big":"Die Datei ist zu groß.","import.found":"Gefunden in {file}","import.period":"Zeitraum: {from} bis {to}","import.replace_warning":"Die vorhandenen Daten werden vollständig ersetzt. Speichere sie vorher, wenn du sie noch brauchst.","import.confirm":"Übernehmen","import.confirm_replace":"Vorhandene Daten ersetzen","import.cancel":"Abbrechen","import.done":"Die Sicherung ist übernommen.","export.title":"Sicherung speichern","export.text":"Alles als JSON-Datei. Sie lässt sich hier wieder einlesen und enthält eure Finanzdaten im Klartext.","export.button":"Herunterladen","count.people":"Personen","count.expense_categories":"Kategorien","count.income_categories":"Einnahmen-Kategorien","count.payment_methods":"Zahlungswege","count.monthly_expenses":"Monatliche Ausgaben","count.periodic_expenses":"Periodische Ausgaben","count.variable_expenses":"Variable Ausgaben","count.income":"Einnahmen","count.monthly_settlements":"Monatsabschlüsse","month.previous":"Voriger Monat","month.next":"Nächster Monat","month.today":"Zum laufenden Monat","settle.title":"Ausgleich","settle.pays":"{from} überweist an {to}","settle.even":"Alles ausgeglichen","settle.no_income":"Für diesen Monat sind keine Einnahmen erfasst. Ohne sie lässt sich der Ausgleich nicht berechnen.","settle.base_load":"Fixe Ausgaben","settle.consumption":"Variable Ausgaben","settle.done":"Abgerechnet am {date}: {amount}","settle.done_undated":"Abgerechnet: {amount}","settle.changed":"Seither hat sich der Betrag geändert.","settle.open":"Noch nicht abgerechnet","coming.deadlines":"Kündigungsfrist läuft ab","coming.until":"bis {date}","coming.payments":"In den nächsten zwei Wochen fällig","table.title":"Einnahmen & Ausgaben","table.position":"Position","table.income":"Einnahmen","table.share":"Anteil am Einkommen","table.own_fixed":"Eigene, monatlich","table.own_periodic":"Eigene, periodisch","table.own_variable":"Eigene, variabel","table.shared_fixed":"Gemeinsame, monatlich","table.shared_periodic":"Gemeinsame, periodisch","table.shared_variable":"Gemeinsame, variabel","table.balance_base":"Ausgleich fixe Ausgaben","table.balance_variable":"Ausgleich variable Ausgaben","table.savings":"Sparen","table.expenses":"Summe Ausgaben","table.budget":"Verbleibendes Budget"},g0={"tab.overview":"Overview","nav.label":"Sections","special.title":"One-off payments","special.help":"Back payments, penalties or refunds of this contract. They only count in their month, with the contract’s category and payer, even after it has ended.","special.cost":"Back payment or penalty","special.refund":"Refund","special.add":"Add","special.note_example":"e.g. back payment 2026","special.in":"+ one-off {amount}","special.refund_in":"− refund {amount}","special.sum":"One-off payments {month}","csv.specials":"One-off payments","csv.file_specials":"one-off-payments","limit.title":"Monthly limits","limit.field":"Limit per month","limit.none":"no limit","limit.help":"Counts everything in this category, shared and own expenses, contracts included.","limit.left":"{amount} left","limit.over":"{amount} over the limit","limit.of":"{spent} of {limit}","limit.after":"then {amount} left","limit.after_over":"then {amount} over","limit.limit":"Limit {amount}","limit.days":"{n} days left this month","limit.last_day":"Last day of the month","card.show_limits":"Show monthly limits","loan.title":"Loans","loan.new":"Add loan","loan.edit":"Edit loan","loan.empty_title":"Keep an eye on your debts","loan.empty":"Add the remaining debt and interest to a monthly instalment to see whether your debts shrink and when the loan is paid off.","loan.no_contract":"Add the instalment as a monthly expense first. Then you can turn it into a loan here.","loan.contract":"Which monthly expense is the instalment?","loan.contract_help":"The instalment still counts as an expense exactly once.","loan.type":"Type","loan.installment":"Instalment loan","loan.credit_line":"Credit line","loan.balance":"Remaining debt","loan.first_balance":"Debt at the beginning","loan.as_of":"As of","loan.balance_help":"Best taken from your last statement. An instalment of the same day is already included. For a new loan: the amount and day it was paid out.","loan.rate":"Interest per year in %","loan.rate_from":"New rate applies from","loan.rate_always":"the beginning (correction)","loan.payment_day":"Instalment is paid on","loan.plan":"Repayment plan","loan.plan_help":"Tap a year to see its months. Amounts in euros.","loan.plan_label":"Repayment and interest by year. Choose the year with the arrow keys.","loan.paid":"Paid","loan.charge":"Monthly charge","loan.charge_total":"One fixed amount that includes interest","loan.charge_percent":"Repayment in % of the debt, interest on top","loan.charge_fixed":"Fixed repayment, interest on top","loan.charge_help":"From the day of the known debt on, repayment and interest are calculated every month. They replace the amount of the expense.","loan.percent":"Repayment in %","loan.minimum":"At least","loan.fixed":"Repayment per month","loan.next_payment":"Next charge: {month}","loan.repayment":"Repayment","loan.together":"Together","contract.calculated":"The amount is the repayment and interest of the loan. Change it under Loans.","loan.limit":"Credit limit","loan.final_payment":"last instalment {amount}","loan.from":"First instalment on","loan.until":"Last instalment by contract","loan.until_help":"The first instalment matters for a new loan, otherwise interest from before it was paid out is added. Leave the last one empty if the loan runs until it is paid off. Both are the period of the expense.","loan.total":"Total debt","loan.last_year":"in the last 12 months","loan.since":"since {date}","loan.rose":"{amount} more","loan.fell":"{amount} less","loan.unchanged":"Unchanged","loan.repaid":"Repaid","loan.drawn":"Newly drawn","loan.opened":"Newly taken out","loan.adjusted":"Adjusted to the bank","loan.change":"Change of the debt","loan.interest_paid":"Interest","loan.drawn_all":"{drawn} drawn, {repaid} repaid: everything repaid was drawn again.","loan.drawn_part":"{drawn} drawn, {repaid} repaid","loan.instalment":"Instalment {amount}","loan.available":"{amount} available","loan.paid_off":"Paid off in {month}","loan.paid_off_line":"Without new draws paid off in {month}","loan.done":"Paid off","loan.residual":"{amount} will still be owed at the end ({month})","loan.endless":"The instalment does not cover the interest, the debt never shrinks","loan.interest_ahead":"About {amount} of interest is still to come.","loan.forecast":"expected","loan.chart_label":"Debt by month, the dashed part is expected. Choose a month with the arrow keys.","loan.draw":"Draw","loan.extra":"Extra repayment","loan.add_draw":"Add draw","loan.add_extra":"Extra repayment","loan.add_balance":"Compare with the bank","loan.draw_help":"Money taken from the credit line. It adds to the debt and does not count as income.","loan.extra_help":"Only lowers the debt. To count it as an expense too, also add it as a one-off payment of the contract.","loan.bookings":"Entries","loan.estimate":"Between two comparisons the debt is calculated. Compare it with your statement from time to time.","loan.stop":"Stop tracking as a loan","loan.stop_help":"The debt, interest and entries of “{name}” will be deleted. The monthly expense stays.","loan.stopped":"No longer a loan: {name}","price.question":"When does the new amount start?","price.from":"New amount from","price.from_help":"Earlier months keep the previous amount.","price.correct":"Just a correction","price.correct_all":"Applies to past months too, which changes their results.","price.correct_since":"Replaces the amount in force since {month}.","price.history":"Amounts over time","price.first":"At first","price.since":"from {month}","price.remove":"Remove the change from {month}","price.next":"from {month}: {amount}","price.past":"Add an earlier price change","price.past_help":"{amount} applies from {month}. Enter what applied before.","price.before":"Amount before","price.changed_in":"Changed in","price.take_over":"Add to the history","csv.payment":"Paid with","csv.changes":"Amounts over time","booking.more":"More details","card.name":"Budget: quick entry","card.description":"Add purchases right on the dashboard. Invisible to users without access.","card.title":"Title","card.show_settlement":"Show this month’s settlement","card.off":"Variable expenses are switched off. Turn them on in the budget’s settings.","card.not_set_up":"The budget has not been set up yet.","card.open":"Open budget","remind.title":"Cancellation reminders","remind.text":"A message to the phone when a contract has to be cancelled soon, and a last one three days ahead. Around 9 a.m., without amounts.","remind.recipients":"Who gets them?","remind.none":"There is no phone with the Home Assistant app yet.","remind.days":"How long ahead?","remind.test":"Send a test message","remind.sent":"Test message sent.","tab.stats":"Statistics","tab.settings":"Settings","stats.categories":"Expenses by category, {month}","stats.places":"Variable expenses by place, {month}","stats.year":"Income and expenses {year}","stats.year_filtered":"Selected expenses {year}","stats.year_label":"The year by month. Choose a month with the arrow keys; its values are in the table below.","stats.monthly":"Monthly","stats.periodic":"Periodic","stats.variable":"Variable","stats.savings":"Savings","stats.share":"{percent} of expenses","stats.share_variable":"{percent} of variable expenses","stats.average":"3-month avg. {amount}","stats.show_entries":"Show entries","stats.no_place":"Not specified","stats.other_places":"Other places","stats.accrual_note":"Periodic expenses count with their monthly share here so that months can be compared.","stats.filter_note":"Income and budget only apply to the whole household and are hidden.","payment.title":"Payment methods","payment.new":"New payment method","payment.field":"Paid with","payment.none":"No payment method","payment.via":"via {name}","payment.via_field":"Charged to","payment.direct":"Nothing else, e.g. an account","payment.via_help":"A credit card is charged to the account, PayPal perhaps to the card. A contract counts all the way.","payment.owner":"Belongs to","payment.settings_help":"For monthly and periodic expenses. Do not enter the card statement itself as an expense, or everything counts twice.","payment.examples":"Add the usual ones","payment.start":"Add your accounts and cards in the settings to see here what runs over which of them.","payment.missing":"{n} not assigned","payment.help":"Charged in {month}, with the average below. The sums overlap: what PayPal charges to a card counts for both.","payment.average":"avg. {amount} per month","payment.contracts":"{n} expenses","payment.contract":"1 expense","payment.through":"via {name}","payment.empty":"Nothing runs over it this month.","payment.assign":"Assign several","payment.assign_n":"Assign {n}","payment.assigned":"{n} assigned: {name}","payment.only_open":"Only unassigned","payment.pick_all":"Select all","payment.pick_none":"Clear selection","payment.all_done":"All running expenses are assigned.","master.expense_categories":"Expense categories","master.new_person":"New person","master.new_category":"New category","master.edit":"Edit","master.name":"Name","master.savings":"Savings","master.is_savings":"Savings","master.savings_help":"Savings are listed separately and do not count as shared costs.","master.entries":"{n} entries","master.delete":"Delete","master.delete_title":"Delete “{name}”","master.move":"Move {n} entries to","master.choose":"Please choose …","master.unused":"No entry uses it.","master.income_lost":"It has {n} income entries. They will be deleted too, which changes the results of past months.","master.person_in_use":"{n} expenses still belong to this person. Assign them to somebody else or delete them first.","master.last":"At least one must remain.","settings.household":"Household","settings.mode":"How periodic expenses count","settings.accrual":"Set aside monthly","settings.accrual_help":"A share every month, so the money is there when it is due.","settings.cash":"When paid","settings.cash_help":"The full amount in the month it is due.","settings.variable":"Track variable expenses","settings.variable_help":"Add single purchases and settle them separately. Switching it off deletes nothing; the entries just no longer count.","csv.title":"Spreadsheets (CSV)","csv.text":"To open in Excel or Numbers.","csv.german":"0","csv.expenses":"Contracts","csv.bookings":"Entries","csv.income":"Income","csv.file_expenses":"contracts","csv.file_bookings":"entries","csv.file_income":"income","csv.month":"Month","csv.person":"Person","csv.category":"Category","csv.amount":"Amount","csv.date":"Date","csv.place":"Place","csv.kind":"Type","csv.note":"Note","csv.type":"Kind","csv.description":"Description","csv.interval":"Interval (months)","csv.due":"Next due date","csv.per_month":"Per month","csv.valid_from":"Runs since","csv.valid_until":"Runs until","csv.notice":"Notice period (days)","csv.renewal":"Renewal","csv.monthly":"Monthly","csv.periodic":"Periodic","tab.expenses":"Expenses","tab.income":"Income","common.close":"Close","common.cancel":"Cancel","common.save":"Save","common.undo":"Undo","common.all":"All","common.per_month":"{amount} / month","kind.shared":"Shared","kind.own":"Own","field.amount":"Amount","field.date":"Date","field.category":"Category","field.place":"Where","field.place_example":"Place …","field.note":"Note","field.payer":"Who paid?","field.contract_payer":"Who pays?","field.kind":"Type","field.description":"Description","field.interval":"Interval","field.due_date":"Due on","field.valid_from":"Runs since","field.valid_until":"Runs until","field.notice_period":"Notice period","field.renewal":"Renews on","field.none":"not set","interval.1":"Monthly","interval.2":"Every two months","interval.3":"Quarterly","interval.6":"Half-yearly","interval.12":"Yearly","interval.24":"Every two years","interval.n":"Every {n} months","notice.days":"{n} days","booking.new":"New entry","booking.edit":"Edit entry","booking.book":"Add","booking.book_more":"Add and continue","booking.booked":"Added: {text}","booking.deleted":"Deleted: {text}","booking.delete":"Delete","booking.progress":"{name}: {amount} in {month}","booking.average":"avg. {amount}","booking.none":"Nothing has been added for this month yet.","expenses.monthly":"Monthly","expenses.periodic":"Periodic","expenses.variable":"Variable","expenses.segments":"Type of expenses","expenses.search":"Search …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Period","expenses.active":"Running","expenses.ended":"Ended","expenses.planned":"Planned","expenses.sort":"Sort by","expenses.reset":"Reset","expenses.sum_month":"Total per month","expenses.sum":"Total","expenses.empty":"Nothing here yet.","expenses.no_match":"No entry matches.","contract.new_monthly":"New monthly expense","contract.new_periodic":"New periodic expense","contract.new":"New","contract.edit":"Edit expense","contract.due":"due on {date}","contract.until":"runs until {date}","contract.from":"from {date}","contract.cancel_by":"cancel by {date}","contract.validity_help":"Empty means unlimited. “Runs until” ends a cancelled contract without changing past months.","contract.provision":"Set aside: {amount} per month","contract.deadline":"Renews on {renewal}, so cancel by {deadline}.","contract.no_renewal":"The reminder still needs the renewal date.","contract.period_wrong":"The end is before the start.","contract.remove":"End or delete …","contract.remove_title":"Remove “{name}”","contract.end":"End after {month}","contract.end_help":"No longer counts afterwards but stays in all earlier months. Usually the right choice.","contract.delete":"Delete permanently","contract.delete_help":"Disappears from past months too, which changes their results. Only for typos and duplicates.","contract.ended":"Ended: {name}","income.title":"Income in {month}","income.year":"Overview {year}","income.carry":"Copy to all following months of {year}","income.carried":"Copied to the following months.","income.copy_text":"Nothing has been entered for {year} yet.","income.copy":"Take over the values of {year}","income.copied":"Values taken over.","income.help":"Amounts are saved when you leave the field.","income.month":"Month","income.no_categories":"There is no income category yet.","settle.mark":"Mark as settled","settle.unmark":"Remove mark","settle.running":"The month is still running, the amount may change.","common.loading":"Loading the budget …","common.error":"That didn’t work: {message}","common.retry":"Reload","common.total":"Total","denied.title":"No access","denied.text":"This account may not see the budget. An administrator can allow it under Settings → Devices & services → Familienbudget → Configure.","setup.title":"Set up the budget","setup.text":"Take over your backup from Haushaltsrechnung or start fresh.","setup.fresh":"Start fresh","setup.fresh_text":"Who shares the costs? The usual categories are included.","setup.person":"Person {n}","setup.add_person":"Add person","setup.start":"Create budget","import.title":"Take over a backup","import.text":"In Haushaltsrechnung: Settings → Back up and restore → download as JSON.","import.choose":"Choose file","import.unreadable":"This is not a JSON file.","import.too_big":"The file is too large.","import.found":"Found in {file}","import.period":"Period: {from} to {to}","import.replace_warning":"The existing data will be replaced completely. Save it first if you still need it.","import.confirm":"Take over","import.confirm_replace":"Replace existing data","import.cancel":"Cancel","import.done":"The backup has been taken over.","export.title":"Save a backup","export.text":"Everything as a JSON file. It can be read in here again and contains your finances in plain text.","export.button":"Download","count.people":"People","count.expense_categories":"Categories","count.income_categories":"Income categories","count.payment_methods":"Payment methods","count.monthly_expenses":"Monthly expenses","count.periodic_expenses":"Periodic expenses","count.variable_expenses":"Variable expenses","count.income":"Income entries","count.monthly_settlements":"Monthly settlements","month.previous":"Previous month","month.next":"Next month","month.today":"Go to the current month","settle.title":"Settlement","settle.pays":"{from} pays {to}","settle.even":"All settled","settle.no_income":"There is no income for this month. The settlement cannot be calculated without it.","settle.base_load":"Fixed expenses","settle.consumption":"Variable expenses","settle.done":"Settled on {date}: {amount}","settle.done_undated":"Settled: {amount}","settle.changed":"The amount has changed since.","settle.open":"Not settled yet","coming.deadlines":"Cancellation deadline coming up","coming.until":"by {date}","coming.payments":"Due within the next two weeks","table.title":"Income & expenses","table.position":"Item","table.income":"Income","table.share":"Share of income","table.own_fixed":"Own, monthly","table.own_periodic":"Own, periodic","table.own_variable":"Own, variable","table.shared_fixed":"Shared, monthly","table.shared_periodic":"Shared, periodic","table.shared_variable":"Shared, variable","table.balance_base":"Settlement of fixed expenses","table.balance_variable":"Settlement of variable expenses","table.savings":"Savings","table.expenses":"Total expenses","table.budget":"Remaining budget"};function R5(M){let L=M.startsWith("de")?f0:g0;return(C,H)=>{let V=L[C];return H?V.replace(/\{(\w+)\}/g,(e,r)=>String(H[r]??"")):V}}var b0=1500,O0=7e3,y0=(M,{collection:L,upsert:C,delete:H})=>{let V=new Map(M[L].map(e=>[e.id,e]));for(let e of H)V.delete(e);for(let e of C)V.set(e.id,e);return{...M,[L]:[...V.values()]}},D3=(M,L)=>!!M&&typeof M=="object"&&L in M,G1=M=>D3(M,"message")&&typeof M.message=="string"&&M.message?M.message:String(M),W2=class{constructor(){this.denied=!1;this.month=y(new Date);this.hosts=new Set}attach(L){this.hosts.add(L)}detach(L){this.hosts.delete(L)}notify(){for(let L of this.hosts)L.requestUpdate()}showMonth(L){this.month=L,this.notify()}tell(L){clearTimeout(this.noticeTimer),this.notice=L,L&&(this.noticeTimer=setTimeout(()=>this.tell(),O0)),this.notify()}async attempt(L,C){try{await L()}catch(H){return this.tell({text:G1(H),error:!0}),!1}return C&&this.tell(C),!0}connect(L){if(this.hass=L,this.unsubscribe||this.denied)return;let C=L.connection.subscribeMessage(H=>this.handle(H),{type:"family_budget/subscribe"});this.unsubscribe=C,C.catch(H=>{if(this.unsubscribe!==C)return;this.unsubscribe=void 0;let V=D3(H,"code")?H.code:void 0;V==="unauthorized"?this.deny():V==="not_loaded"?this.reconnect():this.fatal=G1(H),this.notify()})}disconnect(){clearTimeout(this.retry);let L=this.unsubscribe;this.unsubscribe=void 0,L?.then(C=>C()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),b0)}deny(){this.denied=!0,this.data=void 0}handle(L){L.type==="snapshot"?(this.data=L.data,this.fatal=void 0):L.type==="change"?this.data&&(this.data=y0(this.data,L)):L.type==="household"?this.data&&(this.data={...this.data,household:L.household}):L.type==="denied"?(this.disconnect(),this.deny()):this.reconnect(),this.notify()}call(L,C){return this.hass.callWS({type:`family_budget/${L}`,...C})}start(L){return this.call("start",{people:L})}checkBackup(L){return this.call("import",{backup:L,dry_run:!0})}importBackup(L,C){return this.call("import",{backup:L,replace:C})}save(L,C){return this.call("save",{collection:L,item:C})}patchContract(L,C,H){let V=this.data[L].find(e=>e.id===C);return this.call("save",{collection:L,item:{...V,id:C,...H}})}remove(L,C,H){return this.attempt(()=>this.call("delete",{collection:L,item_id:C.id}),{text:H,undo:()=>this.call("save",{collection:L,item:C,restore:!0})})}discard(L,C){return this.call("delete",{collection:L,item_id:C})}assignPayment(L,C){return this.call("assign_payment",{item_ids:L,method_id:C})}setIncome(L){return this.call("income",{entries:L})}setHousehold(L){return this.call("household",L)}saveMaster(L,C){return this.call("master/save",{collection:L,item:C})}deleteMaster(L,C,H,V){return this.call("master/delete",{collection:L,item_id:C,target_id:H,discard_income:V})}reminders(){return this.call("reminders",{})}setReminders(L,C){return this.call("reminders/set",{recipients:L,days:C})}testReminders(){return this.call("reminders/test",{})}settle(L,C,H,V,e){return this.call("settle",{month:`${L}-01`,part:C,amount:H,payer_id:V,recipient_id:e})}unsettle(L,C){return this.call("unsettle",{month:`${L}-01`,part:C})}};var N3=u`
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
`;var I3=u`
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
`,W3=(M,L)=>{let{notice:C}=M;if(!C)return p;let H=()=>{M.tell(),M.attempt(C.undo)};return o`<span>${C.text}</span>
    ${C.undo?o`<button type="button" class="undo" @click=${H}>${L("common.undo")}</button>`:p}
    <button type="button" aria-label=${L("common.close")} @click=${()=>M.tell()}>${O(i2)}</button>`};var F5={overview:"uebersicht",expenses:"ausgaben",income:"einnahmen",stats:"analysen",settings:"einstellungen"},k0={overview:y5,expenses:O5,income:x5,stats:c5,settings:E2},w0=800,z3=Object.keys(F5),$0=z3.filter(M=>M!=="settings"),P0="input, select, textarea, dialog, .table-wrap, .chips, svg",j=class extends R{constructor(){super(...arguments);this.narrow=!1;this.localTab="overview";this.wide=!1;this.booking=!1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=w0);this.store=new W2;this.locale="";this.t=R5("de");this.format=e5("de","EUR");this.showCategory=C=>{this.preset=C.detail,this.go("expenses")};this.onTouchStart=C=>{let H=C.composedPath().some(r=>r instanceof Element&&r.matches(P0)),{clientX:V,clientY:e}=C.touches[0];this.touch=H||C.touches.length>1||this.tab==="settings"?void 0:{x:V,y:e,at:C.timeStamp}};this.onTouchEnd=C=>{let H=this.touch;if(this.touch=void 0,!H||!this.store.data)return;let V=C.changedTouches[0].clientX-H.x,e=C.changedTouches[0].clientY-H.y;Math.abs(V)>60&&Math.abs(V)>1.5*Math.abs(e)&&C.timeStamp-H.at<900&&this.store.showMonth(B(this.store.month,V<0?1:-1))}}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(!C.has("hass")||!this.hass)return;let H=this.hass.locale?.language??this.hass.language??"de",V=this.hass.config?.currency??"EUR";this.locale!==H+V&&(this.locale=H+V,this.t=R5(H),this.format=e5(H,V)),this.toggleAttribute("dark",!!this.hass.themes?.darkMode),this.isConnected&&this.store.connect(this.hass)}updated(){let{notice:C}=this.store;if(C===this.shownNotice)return;this.shownNotice=C;let H=this.renderRoot.querySelector(".notice");H?.matches(":popover-open")&&H.hidePopover(),H?.showPopover()}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0];return z3.find(H=>F5[H]===C)??"overview"}go(C){this.localTab=C,C!=="expenses"&&(this.preset=void 0),this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${F5[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}view(C){let{store:H,t:V,format:e}=this;return C==="settings"?o`<fb-settings-view .store=${H} .t=${V} .format=${e}></fb-settings-view>`:o`<fb-month-nav .store=${H} .t=${V} .format=${e}></fb-month-nav>
      ${C==="expenses"?o`<fb-expenses-view .preset=${this.preset} .store=${H} .t=${V} .format=${e}></fb-expenses-view>`:C==="income"?o`<fb-income-view .store=${H} .t=${V} .format=${e}></fb-income-view>`:C==="stats"?o`<fb-stats-view .store=${H} .t=${V} .format=${e} @show-category=${this.showCategory}></fb-stats-view>`:o`<fb-overview-view .store=${H} .t=${V} .format=${e}></fb-overview-view>`}`}content(){let{t:C,store:H}=this;return H.denied?o`<div class="message">${O(b5)}<h1>${C("denied.title")}</h1><p class="soft">${C("denied.text")}</p></div>`:H.fatal?o`<div class="message"><p>${C("common.error",{message:H.fatal})}</p>
        <button type="button" class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button></div>`:H.data?H.data.people.length?this.view(this.tab):o`<fb-setup-view .store=${H} .t=${C} .format=${this.format}></fb-setup-view>`:o`<div class="message" role="status">${C("common.loading")}</div>`}tabs(C){let H=this.tab;return $0.map(V=>o`<button type="button" aria-current=${V===H?"page":"false"} @click=${()=>this.go(V)}>
        ${C?O(k0[V]):p}<span>${this.t(`tab.${V}`)}</span>
      </button>`)}noticeBar(){let{notice:C}=this.store;return C?o`<div popover="manual" class="notice ${C.error?"notice--error":""}" role=${C.error?"alert":"status"}>
      ${W3(this.store,this.t)}
    </div>`:p}bookingSheet(){if(!this.booking)return p;let{store:C,t:H,format:V}=this;return o`<fb-sheet class="quick" .heading=${H("booking.new")} .closeLabel=${H("common.close")} @closed=${()=>this.booking=!1}>
      <fb-booking-form .store=${C} .t=${H} .format=${V}
        @done=${()=>this.renderRoot.querySelector("fb-sheet.quick")?.close()}></fb-booking-form>
    </fb-sheet>`}render(){let{store:C,t:H}=this,V=!!C.data?.people.length,e=!V||this.tab==="settings"||this.tab==="expenses";return o`
      <div class="topbar">
        ${this.narrow?o`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:p}
        <h1>${C.data?.household.name??"Budget"}</h1>
        ${V&&this.wide?o`<nav class="tabs" aria-label=${H("nav.label")}>${this.tabs(!1)}</nav>`:p}
        ${V&&C.data.household.variable_enabled?o`<button type="button" class="icon-btn add" aria-label=${H("booking.new")} @click=${()=>this.booking=!0}>${O(L1)}</button>`:p}
        ${V?o`<button type="button" class="icon-btn cog" aria-label=${H("tab.settings")} aria-current=${this.tab==="settings"?"page":"false"}
              @click=${()=>this.go("settings")}>${O(E2)}</button>`:p}
      </div>
      <main class=${e?"slim":""} @touchstart=${{handleEvent:this.onTouchStart,passive:!0}} @touchend=${this.onTouchEnd}>${this.content()}</main>
      ${V&&!this.wide?o`<nav class="tabbar" aria-label=${H("nav.label")}>${this.tabs(!0)}</nav>`:p}
      ${V?this.bookingSheet():p}${this.noticeBar()}
    `}};j.styles=[N3,h,I3,u`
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
    `],l([Z({attribute:!1})],j.prototype,"hass",2),l([Z({type:Boolean})],j.prototype,"narrow",2),l([Z({attribute:!1})],j.prototype,"route",2),l([Z({attribute:!1})],j.prototype,"panel",2),l([v()],j.prototype,"localTab",2),l([v()],j.prototype,"wide",2),l([v()],j.prototype,"booking",2),l([v()],j.prototype,"preset",2);var B0=38e5,a1=class extends b{constructor(){super(...arguments);this.replace=!1;this.error="";this.busy=!1;this.done=!1;this.onFile=C=>{let H=C.target,V=H.files?.[0];H.value="",V&&(this.found=void 0,this.run(async()=>{let e;try{e=JSON.parse(await V.text())}catch{throw new Error(this.t("import.unreadable"))}if(new TextEncoder().encode(JSON.stringify(e)).length>B0)throw new Error(this.t("import.too_big"));this.found={file:V.name,backup:e,summary:await this.store.checkBackup(e)}}))};this.confirm=()=>{let{backup:C}=this.found;this.run(async()=>{await this.store.importBackup(C,this.replace),this.found=void 0,this.done=!0})}}async run(C){this.busy=!0,this.error="",this.done=!1;try{await C()}catch(H){this.error=G1(H)}this.busy=!1}render(){let C=this.t;return o`<section class="card">
      <h2>${C("import.title")}</h2>
      <p class="soft">${C("import.text")}</p>
      ${this.found?this.preview(this.found):o`<label class="btn file">
            ${O(g5)}${C("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error?o`<p class="error-text" role="alert">${this.error}</p>`:p}
      ${this.done?o`<p role="status">${C("import.done")}</p>`:p}
    </section>`}preview({file:C,summary:H}){let V=this.t,{first_month:e,last_month:r}=H;return o`
      <h3>${V("import.found",{file:C})}</h3>
      <dl class="counts">
        ${Object.entries(H.counts).map(([t,a])=>o`<dt>${V(`count.${t}`)}${t==="people"?o` <span class="soft">(${H.people.join(", ")})</span>`:p}</dt>
            <dd class="num">${a}</dd>`)}
      </dl>
      ${e&&r?o`<p class="soft">${V("import.period",{from:this.format.month(e),to:this.format.month(r)})}</p>`:p}
      ${this.replace?o`<p class="error-text">${V("import.replace_warning")}</p>`:p}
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
    `],l([Z({type:Boolean})],a1.prototype,"replace",2),l([v()],a1.prototype,"found",2),l([v()],a1.prototype,"error",2),l([v()],a1.prototype,"busy",2),l([v()],a1.prototype,"done",2);var a2=(M,L,C,H)=>M.find(V=>V.person_id===L&&V.category_id===C&&V.month.startsWith(H))?.amount??0,E5=(M,L,C)=>C.flatMap(H=>M.people.flatMap(V=>M.income_categories.map(e=>({person_id:V.id,category_id:e.id,month:`${H}-01`,amount:a2(M.income,V.id,e.id,L)}))));var n2=class extends b{save(L,C){let{store:H}=this,V=L.map(e=>({...e,amount:a2(H.data.income,e.person_id,e.category_id,e.month.slice(0,7))}));H.attempt(()=>H.setIncome(L),C?{text:C,undo:()=>H.setIncome(V)}:void 0)}onChange(L,C,H){let V=L.target,e=w(V.value);V.value=this.format.decimal(e);let{month:r,data:t}=this.store;e!==a2(t.income,C,H,r)&&this.save([{person_id:C,category_id:H,month:`${r}-01`,amount:e}])}monthCard(L,C){let{t:H,format:V,store:e}=this,r=e.data,t=Array.from({length:11-C},(n,A)=>y1(L,C+1+A)),a=r.income.some(n=>n.month.startsWith(e.month));return o`<section class="card">
      <h2>${H("income.title",{month:V.month(e.month)})}</h2>
      ${r.people.map(n=>o`<div class="group">
          <h3><span class="person" style="--person:${K(n.color)}">${n.name}</span></h3>
          ${r.income_categories.map(A=>o`<label class="line"><span>${A.name}</span>
              <input class="input input--amount" inputmode="decimal" autocomplete="off" aria-label=${`${A.name}, ${n.name}`}
                .value=${C1(V.decimal(a2(r.income,n.id,A.id,e.month)))}
                @focus=${i=>i.target.select()}
                @keydown=${i=>i.key==="Enter"&&i.target.blur()}
                @change=${i=>this.onChange(i,n.id,A.id)} />
            </label>`)}
        </div>`)}
      <p class="soft small">${H("income.help")}</p>
      ${t.length&&a?o`<button type="button" class="btn" @click=${()=>this.save(E5(r,e.month,t),H("income.carried"))}>
            ${H("income.carry",{year:L})}</button>`:p}
    </section>`}yearCard(L){let{t:C,format:H,store:V}=this,e=V.data,r=Array.from({length:12},(m,d)=>y1(L,d)),t=new Map;for(let m of e.income){let d=`${m.month.slice(0,7)} ${m.person_id}`;t.set(d,(t.get(d)??0)+m.amount)}let a=(m,d)=>t.get(`${m} ${d}`)??0,n=(m,d=e.people.map(s=>s.id))=>m.reduce((s,k)=>s+d.reduce((E,f)=>E+a(k,f),0),0),A=!n(r),i=e.income.some(m=>m.month.startsWith(`${L-1}`)&&m.amount);return o`<section class="card">
      <h2>${C("income.year",{year:L})}</h2>
      ${A&&i?o`<p>${C("income.copy_text",{year:L})}</p>
            <button type="button" class="btn"
              @click=${()=>this.save(r.flatMap((m,d)=>E5(e,y1(L-1,d),[m])),C("income.copied"))}>
              ${C("income.copy",{year:L-1})}</button>`:p}
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${C("income.month")}</th>${e.people.map(m=>o`<th scope="col">${m.name}</th>`)}<th scope="col">${C("common.total")}</th></tr></thead>
        <tbody>${r.map(m=>o`<tr aria-current=${m===V.month?"true":"false"}>
            <th scope="row"><button type="button" aria-label=${H.month(m)} @click=${()=>V.showMonth(m)}>${H.shortMonth(m)}</button></th>
            ${e.people.map(d=>o`<td class="num">${H.money(a(m,d.id))}</td>`)}<td class="num">${H.money(n([m]))}</td>
          </tr>`)}</tbody>
        <tfoot><tr><th scope="row">${C("common.total")}</th>${e.people.map(m=>o`<td class="num">${H.money(n(r,[m.id]))}</td>`)}<td class="num">${H.money(n(r))}</td></tr></tfoot>
      </table></div>
    </section>`}render(){if(!this.store.data.income_categories.length)return o`<p class="card soft">${this.t("income.no_categories")}</p>`;let{year:L,month:C}=D(`${this.store.month}-01`);return o`<div class="grid">${this.monthCard(L,C)}${this.yearCard(L)}</div>`}};n2.styles=[h,u`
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
    `];var T=class extends b{constructor(){super(...arguments);this.contractId="";this.type="installment";this.balance="";this.date=U(new Date);this.rate="";this.rateFrom=y(new Date);this.day=1;this.limit="";this.charge="total";this.percent="";this.repayment="";this.from="";this.until="";this.busy=!1;this.submit=async C=>{C.preventDefault();let{entry:H,store:V}=this,e=b2(this.rate);if(!this.contractId||Number.isNaN(e))return;let r=H?this.rateChanged?this.rateFrom?k1(H.loan.interest,this.rateFrom,e):{amount:e,changes:[]}:H.loan.interest:{amount:e,changes:[]},t={type:this.type,balance:w(this.balance),balance_date:this.date,interest:r,payment_day:this.day,limit:this.type==="credit_line"&&w(this.limit)?w(this.limit):null,repayment:this.chosenRepayment,bookings:H?.loan.bookings??[]},a=H?.loan.repayment&&!t.repayment?$2(H,new Date):{};this.busy=!0;let n=await V.attempt(()=>V.patchContract("monthly_expenses",this.contractId,{...a,loan:t,valid_from:this.from||null,valid_until:this.until||null}));this.busy=!1,n&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let{entry:C,format:H}=this;if(!C)return;let{loan:V}=C;this.contractId=C.id,this.type=V.type,this.balance=H.decimal(V.balance),this.date=V.balance_date,this.rate=H.plain(this.currentRate),this.day=V.payment_day,this.limit=V.limit?H.decimal(V.limit):"",V.repayment&&(this.charge=V.repayment.percent===null?"fixed":"percent",this.percent=H.plain(V.repayment.percent??2),this.repayment=H.decimal(V.repayment.amount)),this.from=C.valid_from??"",this.until=C.valid_until??""}get currentRate(){return this.entry?$(this.entry.loan.interest,y(new Date)):0}get candidates(){return this.store.data.monthly_expenses.filter(C=>!C.loan).sort((C,H)=>C.description.localeCompare(H.description))}pick(C){this.contractId=C;let H=this.candidates.find(V=>V.id===C);this.from=H?.valid_from??"",this.until=H?.valid_until??""}setCharge(C){this.charge=C,C==="percent"&&(this.percent||=this.format.plain(2),this.repayment||=this.format.decimal(50))}get chosenRepayment(){return this.type!=="credit_line"||this.charge==="total"?null:{percent:this.charge==="percent"?b2(this.percent):null,amount:w(this.repayment)}}get rateChanged(){return!!this.entry&&b2(this.rate)!==this.currentRate}render(){let{t:C,format:H,entry:V,candidates:e}=this;if(!V&&!e.length)return o`<p>${C("loan.no_contract")}</p>`;let r=i=>i.target.value,t=y(new Date),a=this.date.slice(0,7),n=Array.from({length:37},(i,m)=>B(t,m-24)).filter(i=>i>a),A=V?.loan.bookings[0]?.date;return o`<form @submit=${this.submit}>
      ${V?p:o`<label class="field">${C("loan.contract")}
              <select class="input" required @change=${i=>this.pick(r(i))}>
                <option value="">${C("master.choose")}</option>
                ${e.map(i=>o`<option value=${i.id} .selected=${i.id===this.contractId}>${i.description} · ${H.money($(i,t))}</option>`)}
              </select></label>
            <p class="soft small">${C("loan.contract_help")}</p>`}
      <div class="group" role="group" aria-labelledby="type"><span class="label" id="type">${C("loan.type")}</span>
        <div class="chips">${["installment","credit_line"].map(i=>o`<button type="button" class="chip" aria-pressed=${i===this.type} @click=${()=>this.type=i}>${C(`loan.${i}`)}</button>`)}</div></div>
      <div class="fields">
        <label class="field">${C(V?"loan.first_balance":"loan.balance")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${H.decimal(0)}
            .value=${this.balance} @input=${i=>this.balance=r(i)} /></label>
        <label class="field">${C("loan.as_of")}
          <input class="input" type="date" required max=${A??U(new Date)} .value=${this.date} @input=${i=>this.date=r(i)} /></label>
        <p class="soft small wide">${C("loan.balance_help")}</p>
        <label class="field">${C("loan.rate")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*" placeholder=${H.plain(5.99)}
            .value=${this.rate} @input=${i=>this.rate=r(i)} /></label>
        <label class="field">${C("loan.payment_day")}
          <select class="input" @change=${i=>this.day=+r(i)}>
            ${Array.from({length:31},(i,m)=>m+1).map(i=>o`<option value=${i} .selected=${i===this.day}>${i}.</option>`)}
          </select></label>
        ${this.rateChanged&&n.length?o`<label class="field wide">${C("loan.rate_from")}
              <select class="input" @change=${i=>this.rateFrom=r(i)}>
                <option value="" .selected=${!this.rateFrom}>${C("loan.rate_always")}</option>
                ${n.map(i=>o`<option value=${i} .selected=${i===this.rateFrom}>${H.month(i)}</option>`)}
              </select></label>`:p}
        ${this.type==="credit_line"?o`<label class="field">${C("loan.limit")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)}
                .value=${this.limit} @input=${i=>this.limit=r(i)} /></label>
            <label class="field wide">${C("loan.charge")}
              <select class="input" @change=${i=>this.setCharge(r(i))}>
                ${["total","percent","fixed"].map(i=>o`<option value=${i} .selected=${i===this.charge}>${C(`loan.charge_${i}`)}</option>`)}
              </select></label>
            ${this.charge==="percent"?o`<label class="field">${C("loan.percent")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*"
                    .value=${this.percent} @input=${i=>this.percent=r(i)} /></label>`:p}
            ${this.charge==="total"?p:o`<label class="field">${C(this.charge==="percent"?"loan.minimum":"loan.fixed")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[1-9].*" placeholder=${H.decimal(0)}
                    .value=${this.repayment} @input=${i=>this.repayment=r(i)} /></label>
                <p class="soft small wide">${C("loan.charge_help")}</p>`}`:p}
        <label class="field">${C("loan.from")}
          <input class="input" type="date" .value=${this.from} @input=${i=>this.from=r(i)} /></label>
        <label class="field">${C("loan.until")}
          <input class="input" type="date" min=${this.from||p} .value=${this.until} @input=${i=>this.until=r(i)} /></label>
        <p class="soft small wide">${C("loan.until_help")}</p>
      </div>
      <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${C("common.save")}</button></div>
    </form>`}};T.styles=[h,u`form { display: flex; flex-direction: column; gap: var(--sp-4); }`],l([Z({attribute:!1})],T.prototype,"entry",2),l([v()],T.prototype,"contractId",2),l([v()],T.prototype,"type",2),l([v()],T.prototype,"balance",2),l([v()],T.prototype,"date",2),l([v()],T.prototype,"rate",2),l([v()],T.prototype,"rateFrom",2),l([v()],T.prototype,"day",2),l([v()],T.prototype,"limit",2),l([v()],T.prototype,"charge",2),l([v()],T.prototype,"percent",2),l([v()],T.prototype,"repayment",2),l([v()],T.prototype,"from",2),l([v()],T.prototype,"until",2),l([v()],T.prototype,"busy",2);var z2=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(M=>M.toString(16).padStart(2,"0")).join("");var U3=120,V1=class extends b{constructor(){super(...arguments);this.amount="";this.date="";this.note="";this.busy=!1;this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.add=async(C,H)=>{C.preventDefault();let V=w(this.amount);if(!/\d/.test(this.amount)||!V&&this.adding!=="balance")return this.amountInput?.focus();let e={id:z2(),type:this.adding,date:this.date,amount:V,note:this.note.trim()||null};this.busy=!0;let r=await this.store.attempt(()=>this.saveBookings(H.id,t=>[...t,e]),{text:this.t("booking.booked",{text:`${this.t(`loan.${e.type}`)} · ${this.format.money(V)}`}),undo:()=>this.saveBookings(H.id,t=>t.filter(a=>a.id!==e.id))});this.busy=!1,r&&(this.adding=void 0)}}show(C){this.open=C,this.adding=void 0}since(C,H){let V=B(y(H),-11),e=C.map(r=>r.loan.balance_date).reduce((r,t)=>r<t?r:t);return e.slice(0,7)<V?this.t("loan.last_year"):this.t("loan.since",{date:this.format.day(N(e))})}outlook(C,H){let{t:V,format:e}=this;if(H.balance<.005&&H.paidOff)return o`<span class="down">${V("loan.done")}</span>`;if(H.endless)return o`<span class="up">${V("loan.endless")}</span>`;if(H.paidOff){let r=e.month(H.paidOff);return C.loan.type==="credit_line"?o`<span>${V("loan.paid_off_line",{month:r})}</span>`:o`<span>${V("loan.paid_off",{month:r})}${H.finalPayment?`, ${V("loan.final_payment",{amount:e.money(H.finalPayment)})}`:""}</span>`}return o`<span class="up">${V("loan.residual",{amount:e.money(H.residual),month:e.month(H.months.at(-1).key)})}</span>`}direction(C){let{t:H,format:V}=this,e=A5(C);return Math.abs(e)<.005?o`<span class="soft">${H("loan.unchanged")}</span>`:o`<span class=${e>0?"up":"down"}>${e>0?"▲":"▼"} ${H(e>0?"loan.rose":"loan.fell",{amount:V.money(Math.abs(e))})}</span>`}facts(C){let{t:H,format:V}=this,e=(r,t)=>Math.abs(t)<.005?p:o`<dt>${r}</dt><dd class="num">${V.money(t)}</dd>`;return o`<dl class="facts">
      ${e(H("loan.repaid"),-C.repaid)}${e(H("loan.drawn"),C.drawn)}${e(H("loan.opened"),C.opened)}${e(H("loan.adjusted"),C.adjusted)}
      <dt class="sum">${H("loan.change")}</dt><dd class="sum num">${V.money(A5(C))}</dd>
      ${e(H("loan.interest_paid"),C.interest)}
    </dl>`}drawnAgain(C,H){if(C.loan.type!=="credit_line"||H.drawn<.005)return p;let{t:V,format:e}=this,r=H.drawn>=H.repaid;return o`<span class=${r?"up":""}>${V(r?"loan.drawn_all":"loan.drawn_part",{drawn:e.money(H.drawn),repaid:e.money(H.repaid)})}</span>`}summary(C,H,V){let{t:e,format:r}=this,t=p3(H.map(a=>k2(a,V)));return o`<section class="card">
      <h2>${e("loan.total")}</h2>
      <div><p class="hero num">${r.money(H.reduce((a,n)=>a+n.balance,0))}</p><p>${this.direction(t)} <span class="soft">${this.since(C,V)}</span></p></div>
      <fb-debt-chart .months=${m3(C,H,V,U3)} .t=${e} .format=${r}></fb-debt-chart>
      ${this.facts(t)}
    </section>`}row(C,H,V){let{t:e,format:r}=this,t=this.store.data.people.find(n=>n.id===C.person_id),a=k2(H,V);return o`<li><button type="button" class="loan" @click=${()=>this.show({sheet:"detail",id:C.id})}>
      <span class="line"><strong>${C.description}</strong><strong class="num">${r.money(H.balance)}</strong></span>
      <span class="meta soft small">
        <span class="person" style="--person:${K(t?.color??0)}">${t?.name??"—"}</span>
        <span>${e(`loan.${C.loan.type}`)}</span><span>${r.plain($(C.loan.interest,y(V)))} %</span>
        <span>${e("loan.instalment",{amount:r.money(F(C,y(V)))})}</span>
        ${C.loan.limit?o`<span>${e("loan.available",{amount:r.money(Math.max(0,C.loan.limit-H.balance))})}</span>`:p}
      </span>
      <span class="line small">${this.outlook(C,H)}</span>
      ${C.loan.type==="credit_line"?o`<span class="line small">${this.drawnAgain(C,a)}</span>`:p}
    </button></li>`}startAdding(C){this.adding=C,this.amount="",this.note="",this.date=U(new Date),this.updateComplete.then(()=>this.amountInput?.focus())}saveBookings(C,H){let{loan:V}=n5(this.store.data).find(e=>e.id===C);return this.store.patchContract("monthly_expenses",C,{loan:{...V,bookings:H(V.bookings)}})}drop(C,H){this.store.attempt(()=>this.saveBookings(C.id,V=>V.filter(e=>e.id!==H.id)),{text:this.t("booking.deleted",{text:`${this.t(`loan.${H.type}`)} · ${this.format.money(H.amount)}`}),undo:()=>this.saveBookings(C.id,V=>[...V,H])})}nextPayment(C,H){let V=C.loan.repayment&&[...H.payments].find(([,A])=>A.ahead);if(!V)return p;let[e,{total:r,interest:t}]=V,{t:a,format:n}=this;return o`<div class="group"><h3>${a("loan.next_payment",{month:n.month(e)})}</h3><dl class="facts">
      <dt>${a("loan.repayment")}</dt><dd class="num">${n.money(r-t)}</dd>
      <dt>${a("loan.interest_paid")}</dt><dd class="num">${n.money(t)}</dd>
      <dt class="sum">${a("loan.together")}</dt><dd class="num sum">${n.money(r)}</dd></dl></div>`}detail(C,H){let{t:V,format:e,adding:r}=this,t=L2(C,H),a=k2(t,H),n=B(y(H),U3),A=m=>m.target.value,i=C.loan.type==="credit_line"?["draw","extra","balance"]:["extra","balance"];return o`
      <div><p class="hero num">${e.money(t.balance)}</p><p class="small">${this.outlook(C,t)}</p></div>
      <div class="btn-row">${i.map(m=>o`<button type="button" class="chip" aria-pressed=${m===r} @click=${()=>m===r?this.adding=void 0:this.startAdding(m)}>${V(`loan.add_${m}`)}</button>`)}</div>
      ${r?o`<form @submit=${m=>this.add(m,C)}>
            <p class="soft small">${V(`loan.${r}_help`)}</p>
            <div class="fields">
              <label class="field">${V(r==="balance"?"loan.balance":"field.amount")}
                <input id="loan-amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${e.decimal(0)} .value=${this.amount} @input=${m=>this.amount=A(m)} /></label>
              <label class="field">${V("field.date")}
                <input class="input" type="date" required min=${C.loan.balance_date} .value=${this.date} @input=${m=>this.date=A(m)} /></label>
              <label class="field wide">${V("field.note")}
                <input class="input" maxlength="200" autocomplete="off" .value=${this.note} @input=${m=>this.note=A(m)} /></label>
            </div>
            <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${V("common.save")}</button></div>
          </form>`:p}
      <fb-debt-chart .months=${t.months.filter(m=>m.key<=n)} .t=${V} .format=${e}></fb-debt-chart>
      <div class="group"><h3>${this.since([C],H)}</h3><p class="small">${this.drawnAgain(C,a)}</p>${this.facts(a)}</div>
      ${this.nextPayment(C,t)}
      ${t.payments.size?o`<div class="group"><h3>${V("loan.plan")}</h3><p class="soft small">${V("loan.plan_help")}</p>
        <fb-loan-plan .months=${t.months} .t=${V} .format=${e}></fb-loan-plan></div>`:p}
      ${t.interestAhead>0&&!t.endless?o`<p class="soft small">${V("loan.interest_ahead",{amount:e.money(t.interestAhead)})}</p>`:p}
      ${C.loan.bookings.length?o`<div class="group"><h3>${V("loan.bookings")}</h3><ul class="bookings">${[...C.loan.bookings].reverse().map(m=>o`<li><span>${V(`loan.${m.type}`)} <span class="soft small">${e.day(N(m.date))}${m.note?` · ${m.note}`:""}</span></span>
              <span class="num">${e.money(m.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${V("booking.delete")}: ${V(`loan.${m.type}`)} ${e.money(m.amount)}`} @click=${()=>this.drop(C,m)}>${O(s1)}</button></li>`)}</ul></div>`:p}
      <p class="soft small">${V("loan.estimate")}</p>
      <div class="btn-row">
        <button type="button" class="btn" @click=${()=>this.show({sheet:"edit",id:C.id})}>${V("loan.edit")}</button>
        <button type="button" class="btn btn--quiet" @click=${()=>this.show({sheet:"stop",id:C.id})}>${V("loan.stop")}</button>
      </div>`}sheet(C,H){let{open:V,t:e,store:r,format:t}=this;if(!V)return p;let a="id"in V?C.find(i=>i.id===V.id):void 0;if(V.sheet!=="new"&&!a)return p;let n=async()=>{let{loan:i,amount:m,changes:d}=a,s=k=>r.patchContract("monthly_expenses",a.id,{loan:k,...k?{amount:m,changes:d}:$2(a,H)});await r.attempt(()=>s(null),{text:e("loan.stopped",{name:a.description}),undo:()=>s(i)})&&this.closeSheet()},A=V.sheet==="new"?e("loan.new"):V.sheet==="edit"?e("loan.edit"):V.sheet==="stop"?e("loan.stop"):a.description;return o`<fb-sheet .heading=${A} .closeLabel=${e("common.close")} @closed=${()=>this.open=void 0}>
      ${V.sheet==="detail"?this.detail(a,H):V.sheet==="stop"?o`<p>${e("loan.stop_help",{name:a.description})}</p>
              <div class="btn-row"><button type="button" class="btn btn--danger" @click=${n}>${e("loan.stop")}</button>
                <button type="button" class="btn" @click=${()=>this.show({sheet:"detail",id:a.id})}>${e("common.cancel")}</button></div>`:o`<fb-loan-form .entry=${a} .store=${r} .t=${e} .format=${t}
              @done=${()=>a?this.show({sheet:"detail",id:a.id}):this.closeSheet()}></fb-loan-form>`}
    </fb-sheet>`}render(){let{t:C}=this,H=new Date,V=n5(this.store.data),e=V.map(r=>({r,c:L2(r,H)})).sort((r,t)=>t.c.balance-r.c.balance);return o`<div class="stack">
      ${e.length?o`${this.summary(e.map(r=>r.r),e.map(r=>r.c),H)}
            <section class="card loans"><ul>${e.map(({r,c:t})=>this.row(r,t,H))}</ul></section>`:o`<section class="card"><h2>${C("loan.empty_title")}</h2><p class="soft">${C("loan.empty")}</p></section>`}
      <button type="button" class="btn add" @click=${()=>this.show({sheet:"new"})}>${O(L1)}${C("loan.new")}</button>
      ${this.sheet(V,H)}
    </div>`}};V1.styles=[h,u`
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
    `],l([v()],V1.prototype,"open",2),l([v()],V1.prototype,"adding",2),l([v()],V1.prototype,"amount",2),l([v()],V1.prototype,"date",2),l([v()],V1.prototype,"note",2),l([v()],V1.prototype,"busy",2),l([x1("#loan-amount")],V1.prototype,"amountInput",2);var T0={people:{title:"count.people",new:"master.new_person"},expense_categories:{title:"master.expense_categories",new:"master.new_category",help:"master.savings_help"},income_categories:{title:"count.income_categories",new:"master.new_category"},payment_methods:{title:"payment.title",new:"payment.new",help:"payment.settings_help"}},G3=[["Girokonto",null],["American Express","Girokonto"],["PayPal (Amex)","American Express"],["PayPal (Girokonto)","Girokonto"]],n1=class extends b{constructor(){super(...arguments);this.collection="people";this.deleting=!1;this.target="";this.busy=!1;this.addExamples=()=>this.run(async()=>{for(let[C,H]of G3)await this.store.saveMaster("payment_methods",{name:C,via:this.store.data.payment_methods.find(V=>V.name===H)?.id??null})})}get items(){return[...this.store.data[this.collection]].sort((C,H)=>C.name.localeCompare(H.name))}usage(C){let H=this.store.data;if(this.collection==="payment_methods")return{expenses:I1(H).filter(r=>r.payment_method_id===C).length,income:0};let V=this.collection==="people"?"person_id":"category_id",e=r=>r.filter(t=>t[V]===C).length;return{expenses:this.collection==="income_categories"?0:e(H.monthly_expenses)+e(H.periodic_expenses)+e(H.variable_expenses),income:this.collection==="expense_categories"?0:e(H.income)}}edit(C){this.open={...C,limitText:C.limit?this.format.decimal(C.limit):""},this.deleting=!1,this.target=""}close(){this.renderRoot.querySelector("fb-sheet")?.close()}async run(C){this.busy=!0;let H=await this.store.attempt(C);this.busy=!1,H&&this.close()}render(){let{t:C}=this,H=T0[this.collection];return o`<section class="card">
      <div class="head"><h2>${C(H.title)}</h2>
        <button type="button" class="btn btn--small" aria-label=${C(H.new)} @click=${()=>this.edit({name:"",is_savings:!1})}>${O(L1)}${C("contract.new")}</button></div>
      <ul>${this.items.map(V=>{let{expenses:e,income:r}=this.usage(V.id);return o`<li><button type="button" class="row" @click=${()=>this.edit(V)}>
          <span>${"color"in V?o`<span class="person" style="--person:${K(V.color)}">${V.name}</span>`:V.name}
            ${"is_savings"in V&&V.is_savings?o`<span class="soft small">· ${C("master.savings")}</span>`:p}
            ${"limit"in V&&V.limit?o`<span class="soft small">· ${C("limit.limit",{amount:this.format.money(V.limit)})}</span>`:p}
            ${"via"in V&&V.via?o`<span class="soft small">· ${C("payment.via",{name:this.items.find(t=>t.id===V.via)?.name??"—"})}</span>`:p}</span>
          <span class="soft small num">${C("master.entries",{n:e+r})}</span>
        </button></li>`})}</ul>
      ${this.collection==="payment_methods"&&!this.items.length?o`<div class="btn-row"><button type="button" class="btn" ?disabled=${this.busy} @click=${this.addExamples}>${C("payment.examples")}</button></div>
            <p class="soft small">${G3.map(([V])=>V).join(", ")}</p>`:p}
      ${H.help?o`<p class="soft small">${C(H.help)}</p>`:p}
      ${this.open?o`<fb-sheet .heading=${this.deleting?C("master.delete_title",{name:this.open.name}):C(this.open.id?"master.edit":H.new)}
          .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
          ${this.deleting?this.removal(this.open.id):this.form(this.open)}
        </fb-sheet>`:p}
    </section>`}form(C){let{t:H,store:V,collection:e}=this,r=n=>{n.preventDefault();let{id:A,name:i,is_savings:m,limitText:d}=C;this.run(()=>V.saveMaster(e,{...A&&{id:A},name:i.trim(),...e==="expense_categories"&&{is_savings:m,limit:w(d??"")||null},...e==="payment_methods"&&{via:C.via??null,person_id:C.person_id??null}}))},t=(n,A,i,m)=>o`<label class="field">${H(n)}
      <select class="input" @change=${d=>this.open={...C,[A]:d.target.value||null}}>
        <option value="" .selected=${!C[A]}>${H(i)}</option>
        ${m.map(d=>o`<option value=${d.id} .selected=${d.id===C[A]}>${d.name}</option>`)}
      </select></label>`,a=V.data.payment_methods;return o`<form @submit=${r}>
      <label class="field">${H("master.name")}
        <input class="input" required maxlength="80" autocomplete="off" pattern=".*\\S.*" autofocus .value=${C.name}
          @input=${n=>this.open={...C,name:n.target.value}} />
      </label>
      ${e==="expense_categories"?o`<label class="field">${H("limit.field")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H("limit.none")} .value=${C.limitText??""}
                @input=${n=>this.open={...C,limitText:n.target.value}} /></label>
            <p class="soft small">${H("limit.help")}</p>
            <label class="check"><input type="checkbox" .checked=${!!C.is_savings}
              @change=${n=>this.open={...C,is_savings:n.target.checked}} />${H("master.is_savings")}</label>`:p}
      ${e==="payment_methods"?o`${t("payment.via_field","via","payment.direct",this.items.filter(n=>!C.id||!c1(a,n.id).includes(C.id)))}
            <p class="soft small">${H("payment.via_help")}</p>
            ${t("payment.owner","person_id","field.none",V.data.people)}`:p}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${H("common.save")}</button>
        ${C.id?o`<button type="button" class="btn btn--quiet" @click=${()=>this.deleting=!0}>${H("master.delete")}</button>`:p}
      </div>
    </form>`}removal(C){let{t:H,store:V,collection:e,target:r}=this,{expenses:t,income:a}=this.usage(C),n=this.items.filter(i=>i.id!==C),A=e==="payment_methods";return e!=="income_categories"&&!A&&!n.length?o`<p>${H("master.last")}</p>`:e==="people"&&t?o`<p>${H("master.person_in_use",{n:t})}</p>`:o`
      ${t?o`<label class="field">${H("master.move",{n:t})}
            <select class="input" @change=${i=>this.target=i.target.value}>
              <option value="">${H(A?"payment.none":"master.choose")}</option>
              ${n.map(i=>o`<option value=${i.id} .selected=${i.id===r}>${i.name}</option>`)}
            </select></label>`:o`<p>${H(a?"master.income_lost":"master.unused",{n:a})}</p>`}
      <div class="btn-row">
        <button type="button" class="btn btn--danger" ?disabled=${this.busy||t>0&&!r&&!A}
          @click=${()=>this.run(()=>V.deleteMaster(e,C,r||null,a>0))}>${H("master.delete")}</button>
        <button type="button" class="btn" @click=${()=>this.deleting=!1}>${H("common.cancel")}</button>
      </div>`}};n1.styles=[h,u`
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      li + li { border-top: 1px solid var(--border); }
      .row { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-2) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
    `],l([Z()],n1.prototype,"collection",2),l([v()],n1.prototype,"open",2),l([v()],n1.prototype,"deleting",2),l([v()],n1.prototype,"target",2),l([v()],n1.prototype,"busy",2);var A2=class extends b{step(L){this.store.showMonth(B(this.store.month,L))}render(){let L=this.t;return o`
      <button type="button" class="icon-btn" aria-label=${L("month.previous")} @click=${()=>this.step(-1)}>${O(Z5)}</button>
      <button type="button" class="name" title=${L("month.today")} aria-live="polite" @click=${()=>this.store.showMonth(y(new Date))}>
        ${this.format.month(this.store.month)}
      </button>
      <button type="button" class="icon-btn" aria-label=${L("month.next")} @click=${()=>this.step(1)}>${O(h5)}</button>
    `}};A2.styles=[h,u`
      :host { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
    `];var d2=class extends b{get month(){return this.store.month}render(){let L=this.store.data,C=P2(L,this.month),H=new Date;return o`<div class="grid">
        <div class="stack">${this.settlement(L,C)}${this.limits(L,H)}${this.specials(L)}${this.comingUp(L,H)}</div>
        ${this.table(L,C)}
      </div>`}settlement(L,C){let H=this.t,V=L.household.variable_enabled,e=d5(L.people,s3(C.baseLoad.balance,C.consumption.balance)),r=C.baseLoad.total+C.consumption.total<.005;return o`<section class="card">
      <h2>${H("settle.title")}</h2>
      ${!C.totalIncome&&!r?o`<p class="soft">${H("settle.no_income")}</p>`:o`
            ${e.length?e.map(t=>o`<div>
                    <p class="transfer__amount num">${this.format.money(t.amount)}</p>
                    <p>${H("settle.pays",{from:t.from.name,to:t.to.name})}</p>
                  </div>`):o`<p class="even">${O(u5)}${H("settle.even")}</p>`}
            ${this.settlePart(L,"base_load",C.baseLoad.balance)}
            ${V?this.settlePart(L,"consumption",C.consumption.balance):p}
          `}
    </section>`}settlePart(L,C,H){let V=this.t,e=d5(L.people,H),r=L.monthly_settlements.find(A=>A.part===C&&A.month.slice(0,7)===this.month),t=r&&this.format.money(r.amount),a=e.reduce((A,i)=>A+i.amount,0),n=r&&e.length===1&&r.payer_id!==null&&r.payer_id!==e[0].from.id;return o`<div class="part">
      <h3>${V(`settle.${C}`)}</h3>
      ${e.length?e.map(A=>o`<p class="line"><span class="who">${A.from.name} ${O(s5)} ${A.to.name}</span>
              <span class="num">${this.format.money(A.amount)}</span></p>`):o`<p>${V("settle.even")}</p>`}
      <p class="soft small">
        ${r?r.settled_at?V("settle.done",{date:this.format.day(new Date(r.settled_at)),amount:t}):V("settle.done_undated",{amount:t}):V(C==="consumption"&&this.month===y(new Date)?"settle.running":"settle.open")}
        ${r&&(n||Math.abs(r.amount-a)>.005)?o`<strong>${V("settle.changed")}</strong>`:p}
      </p>
      <button type="button" class="btn btn--small" @click=${()=>this.toggle(C,e,!!r)}>
        ${V(r?"settle.unmark":"settle.mark")}
      </button>
    </div>`}toggle(L,C,H){let{store:V,month:e}=this,r=C.length===1?C[0]:void 0,t=Math.round(C.reduce((a,n)=>a+n.amount,0)*100)/100;V.attempt(()=>H?V.unsettle(e,L):V.settle(e,L,t,r?.from.id??null,r?.to.id??null))}limits(L,C){let{t:H,format:V}=this,e=T2(L,this.month);if(!e.length)return p;let r=f3(this.month,C);return o`<section class="card">
      <div><h2>${H("limit.title")}</h2>${r?o`<p class="soft small">${H(r===1?"limit.last_day":"limit.days",{n:r})}</p>`:p}</div>
      ${e.map(t=>R2(t,H,V))}
    </section>`}specials(L){let{t:C,format:H}=this,V=[...L.monthly_expenses,...L.periodic_expenses].flatMap(e=>e.specials.filter(r=>r.date.startsWith(this.month)).map(r=>({r:e,s:r})));return V.length?o`<section class="card">
      <h2>${C("special.title")}</h2>
      ${V.map(({r:e,s:r})=>o`<p class="line"><span>${e.description} <span class="soft small">${r.note??C(r.amount<0?"special.refund":"special.cost")}, ${H.day(N(r.date))}</span></span><span class="num">${H.money(r.amount)}</span></p>`)}
    </section>`:p}comingUp(L,C){let H=this.t,V=x3(L,C),e=v3(L,C);return!V.length&&!e.length?p:o`<section class="card">
      ${V.length?o`<div class="coming">${O(S5)}
            <div>
              <h3>${H("coming.deadlines")}</h3>
              ${V.map(r=>o`<p class="line"><span>${r.expense.description}</span>
                  <span class="num ${M3(r.deadline,C)<=7?"minus":"soft"}">${H("coming.until",{date:this.format.day(r.deadline)})}</span></p>`)}
            </div>
          </div>`:p}
      ${e.length?o`<div class="coming">${O(v5)}
            <div>
              <h3>${H("coming.payments")}</h3>
              ${e.map(r=>o`<p class="line"><span>${r.expense.description} <span class="soft small">${this.format.day(r.date)}</span></span>
                  <span class="num">${this.format.money(r.amount)}</span></p>`)}
            </div>
          </div>`:p}
    </section>`}table(L,C){let H=this.t,V=L.people,e=[["table.own_fixed",C.ownFixed],["table.own_periodic",C.ownPeriodic],["table.own_variable",C.ownVariable],["table.shared_fixed",C.sharedFixed],["table.shared_periodic",C.sharedPeriodic],["table.shared_variable",C.sharedVariable],["table.balance_base",C.baseLoad.balance],["table.balance_variable",C.consumption.balance],["table.savings",C.savings]],r=(a,n)=>o`<td class="num ${n&&a<-.005?"minus":""}">${this.format.money(a)}</td>`,t=(a,n,A=!1)=>o`<tr class=${A?"sum":""}>
      <th scope="row">${H(a)}</th>
      ${V.map(i=>r(n[i.id],A))}${r(F1(n),A)}
    </tr>`;return o`<section class="card">
      <h2>${H("table.title")}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${H("table.position")}</th>
            ${V.map(a=>o`<th scope="col">${a.name}</th>`)}<th scope="col">${H("common.total")}</th></tr></thead>
          <tbody>
            ${t("table.income",C.income,!0)}
            <tr><th scope="row">${H("table.share")}</th>
              ${V.map(a=>o`<td class="num">${this.format.percent(C.share[a.id])}</td>`)}<td></td></tr>
            ${e.filter(([,a])=>V.some(n=>Math.abs(a[n.id])>.005)).map(([a,n])=>t(a,n))}
            ${t("table.expenses",C.expenses,!0)}
            ${t("table.budget",C.budget,!0)}
          </tbody>
        </table>
      </div>
    </section>`}};d2.styles=[h,_2,u`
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
    `];var _0=[7,14,30,60],B1=class extends b{constructor(){super(...arguments);this.busy=!1}connectedCallback(){super.connectedCallback(),this.load()}load(){return this.store.attempt(async()=>this.value=await this.store.reminders())}async save(C){let H={...this.value,...C};this.value=H,await this.store.attempt(()=>this.store.setReminders(H.recipients,H.days))||await this.load()}async test(){this.busy=!0,await this.store.attempt(()=>this.store.testReminders(),{text:this.t("remind.sent")}),this.busy=!1}render(){let{t:C,value:H}=this;if(!H)return p;let{recipients:V,days:e,options:r}=H,t=(a,n)=>this.save({recipients:n?[...V,a]:V.filter(A=>A!==a)});return o`<section class="card">
      <h2>${C("remind.title")}</h2>
      <p class="soft">${C("remind.text")}</p>
      ${r.length?o`<div class="group" role="group" aria-labelledby="who"><span class="label" id="who">${C("remind.recipients")}</span>
            ${r.map(a=>o`<label class="check"><input type="checkbox" .checked=${C1(V.includes(a.action))}
                @change=${n=>t(a.action,n.target.checked)} />${a.name}</label>`)}</div>`:o`<p>${C("remind.none")}</p>`}
      ${V.length?o`<label class="field">${C("remind.days")}
              <select class="input" @change=${a=>this.save({days:+a.target.value})}>
                ${_0.map(a=>o`<option value=${a} .selected=${a===e}>${C("notice.days",{n:a})}</option>`)}
              </select></label>
            <button type="button" class="btn" ?disabled=${this.busy} @click=${this.test}>${C("remind.test")}</button>`:p}
    </section>`}};B1.styles=[h,u`
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; cursor: pointer; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
      .btn { align-self: flex-start; }
    `],l([v()],B1.prototype,"value",2),l([v()],B1.prototype,"busy",2);var Q3=(M,L)=>{let C=L?";":",",H=V=>V===null?"":typeof V=="number"?L?String(V).replace(".",","):String(V):/[";,\r\n]/.test(V)?`"${V.replaceAll('"','""')}"`:V;return"\uFEFF"+M.map(V=>V.map(H).join(C)).join(`\r
`)},K3=(M,L,C,H)=>{let V=(d,s)=>d.find(k=>k.id===s)?.name??"",e=d=>V(M.people,d),r=d=>V(M.expense_categories,d),t=(...d)=>d.map(s=>C(`csv.${s}`)),a=d=>Math.round(d*100)/100;if(L==="income")return[t("month","person","category","amount"),...[...M.income].sort((d,s)=>d.month.localeCompare(s.month)).map(d=>[d.month.slice(0,7),e(d.person_id),V(M.income_categories,d.category_id),d.amount])];if(L==="specials")return[t("date","description","category","person","kind","amount","note"),...[...M.monthly_expenses,...M.periodic_expenses].flatMap(d=>d.specials.map(s=>({r:d,s}))).sort((d,s)=>d.s.date.localeCompare(s.s.date)).map(({r:d,s})=>[s.date,d.description,r(d.category_id),e(d.person_id),C(`kind.${d.kind}`),s.amount,s.note])];if(L==="bookings")return[t("date","category","place","person","kind","amount","note"),...[...M.variable_expenses].sort((d,s)=>d.date.localeCompare(s.date)).map(d=>[d.date,r(d.category_id),d.place,e(d.person_id),C(`kind.${d.kind}`),d.amount,d.note])];let n=d=>F(d,y(H)),A=d=>[d.description,r(d.category_id),e(d.person_id),C(`kind.${d.kind}`),n(d)],i=d=>[d.amount.toFixed(2),...d.changes.map(s=>`${s.from.slice(0,7)}: ${s.amount.toFixed(2)}`)].join(", "),m=d=>[d.valid_from,d.valid_until,d.notice_period_days,d.renewal_date,d.changes.length?i(d):null,V(M.payment_methods,d.payment_method_id??"")||null];return[t("type","description","category","person","kind","amount","interval","due","per_month","valid_from","valid_until","notice","renewal","changes","payment"),...M.monthly_expenses.map(d=>[C("csv.monthly"),...A(d),1,null,n(d),...m(d)]),...M.periodic_expenses.map(d=>[C("csv.periodic"),...A(d),d.interval_months,U(l1(d,H)),a(n(d)/d.interval_months),...m(d)])]};async function D5(M,L,C){let H=new File([L],M,{type:C});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[H]}))try{await navigator.share({files:[H]});return}catch(r){if(r instanceof DOMException&&r.name==="AbortError")return}let V=URL.createObjectURL(H),e=Object.assign(document.createElement("a"),{href:V,download:M});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(V),6e4)}var R0=["people","expense_categories","income_categories","payment_methods"],F0=["expenses","specials","bookings","income"],p2=class extends b{set(L){this.store.attempt(()=>this.store.setHousehold(L)).then(()=>this.requestUpdate())}household(){let{t:L}=this,{name:C,mode:H,variable_enabled:V}=this.store.data.household,e=r=>o`<label class="option">
      <input type="radio" name="mode" .checked=${C1(H===r)} @change=${()=>this.set({mode:r})} />
      <span>${L(`settings.${r}`)}</span><span class="soft small">${L(`settings.${r}_help`)}</span>
    </label>`;return o`<section class="card">
      <h2>${L("settings.household")}</h2>
      <label class="field">${L("master.name")}
        <input class="input" maxlength="80" autocomplete="off" .value=${C1(C)}
          @change=${r=>{let t=r.target;t.value.trim()?this.set({name:t.value.trim()}):t.value=C}} />
      </label>
      <div class="group" role="radiogroup" aria-labelledby="mode"><span class="label" id="mode">${L("settings.mode")}</span>${e("accrual")}${e("cash")}</div>
      <label class="option">
        <input type="checkbox" .checked=${C1(V)} @change=${r=>this.set({variable_enabled:r.target.checked})} />
        <span><strong>${L("settings.variable")}</strong></span><span class="soft small">${L("settings.variable_help")}</span>
      </label>
    </section>`}exports(){let{t:L,store:C}=this,H=C.data,V=U(new Date),e=()=>D5(`familienbudget-${V}.json`,JSON.stringify({format:2,created_at:new Date().toISOString(),...H},null,2),"application/json"),r=a=>D5(`familienbudget-${L(`csv.file_${a}`)}-${V}.csv`,Q3(K3(H,a,n=>L(n),new Date),L("csv.german")==="1"),"text/csv"),t=(a,n)=>o`<button type="button" class="btn" @click=${n}>${O(f5)}${a}</button>`;return o`
      <section class="card">
        <h2>${L("export.title")}</h2>
        <p class="soft">${L("export.text")}</p>
        <div class="btn-row">${t(L("export.button"),e)}</div>
      </section>
      <section class="card">
        <h2>${L("csv.title")}</h2>
        <p class="soft">${L("csv.text")}</p>
        <div class="btn-row">${F0.filter(a=>(a!=="bookings"||H.variable_expenses.length)&&(a!=="specials"||[...H.monthly_expenses,...H.periodic_expenses].some(n=>n.specials.length))).map(a=>t(L(`csv.${a}`),()=>r(a)))}</div>
      </section>`}render(){let{store:L,t:C,format:H}=this;return o`<div class="stack">
      <h1>${C("tab.settings")}</h1>
      ${this.household()}
      ${R0.map(V=>o`<fb-master-list .collection=${V} .store=${L} .t=${C} .format=${H}></fb-master-list>`)}
      <fb-reminder-settings .store=${L} .t=${C} .format=${H}></fb-reminder-settings>
      ${this.exports()}
      <fb-import-card replace .store=${L} .t=${C} .format=${H}></fb-import-card>
    </div>`}};p2.styles=[h,u`
      .option { display: grid; grid-template-columns: auto 1fr; gap: 0 var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { grid-column: 2; }
    `];var E0=10,u1=class extends b{constructor(){super(...arguments);this.names=["",""];this.error="";this.busy=!1;this.submit=async C=>{C.preventDefault(),this.busy=!0,this.error="";try{await this.store.start(this.names.map(H=>H.trim()).filter(Boolean))}catch(H){this.error=G1(H)}this.busy=!1}}render(){let C=this.t;return o`<div class="stack">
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
          <button type="button" class="btn" ?disabled=${this.names.length>=E0} @click=${()=>this.names=[...this.names,""]}>
            ${O(L1)}${C("setup.add_person")}
          </button>
          ${this.error?o`<p class="error-text" role="alert">${this.error}</p>`:p}
          <button class="btn btn--primary" ?disabled=${this.busy||!this.names.some(H=>H.trim())}>${C("setup.start")}</button>
        </form>
      </section>
    </div>`}};u1.styles=[h,u`form { display: contents; } .btn { align-self: flex-start; }`],l([v()],u1.prototype,"names",2),l([v()],u1.prototype,"error",2),l([v()],u1.prototype,"busy",2);var Z1=class extends R{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return o`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${O(i2)}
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
    `],l([Z()],Z1.prototype,"heading",2),l([Z({attribute:"close-label"})],Z1.prototype,"closeLabel",2),l([x1("dialog")],Z1.prototype,"dialog",2);var X=class extends b{constructor(){super(...arguments);this.type="monthly_expenses";this.contractId="";this.amount="";this.refund=!1;this.date=U(new Date);this.note="";this.busy=!1;this.add=async C=>{C.preventDefault();let H=w(this.amount);if(!H||!this.date)return this.amountInput.focus();let V=this.contract.specials,e={id:z2(),date:this.date,amount:this.refund?-H:H,note:this.note.trim()||null};this.busy=!0;let r=await this.store.attempt(()=>this.save([...V,e]),{text:this.t("booking.booked",{text:this.format.money(e.amount)}),undo:()=>this.save(this.contract.specials.filter(t=>t.id!==e.id))});this.busy=!1,r&&(this.amount="",this.note="")}}get contract(){return this.store.data[this.type].find(C=>C.id===this.contractId)}save(C){return this.store.patchContract(this.type,this.contractId,{specials:C})}drop(C){this.store.attempt(()=>this.save(this.contract.specials.filter(H=>H.id!==C.id)),{text:this.t("booking.deleted",{text:this.format.money(C.amount)}),undo:()=>this.save([...this.contract.specials,C])})}render(){let{t:C,format:H,contract:V}=this;if(!V)return p;let e=r=>r.target.value;return o`<div class="stack">
      <p class="soft">${C("special.help")}</p>
      <form @submit=${this.add}>
        <div class="chips" role="group" aria-label=${C("field.kind")}>
          <button type="button" class="chip" aria-pressed=${!this.refund} @click=${()=>this.refund=!1}>${C("special.cost")}</button>
          <button type="button" class="chip" aria-pressed=${this.refund} @click=${()=>this.refund=!0}>${C("special.refund")}</button>
        </div>
        <div class="fields">
          <label class="field">${C("field.amount")}
            <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)}
              .value=${this.amount} @input=${r=>this.amount=e(r)} /></label>
          <label class="field">${C("field.date")}
            <input class="input" type="date" required .value=${this.date} @input=${r=>this.date=e(r)} /></label>
          <label class="field wide">${C("field.note")}
            <input class="input" maxlength="200" autocomplete="off" placeholder=${C("special.note_example")} .value=${this.note} @input=${r=>this.note=e(r)} /></label>
        </div>
        <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${C("special.add")}</button></div>
      </form>
      ${V.specials.length?o`<ul>${[...V.specials].reverse().map(r=>o`<li><span>${r.note??C(r.amount<0?"special.refund":"special.cost")} <span class="soft small">${H.day(N(r.date))}</span></span>
              <span class="num">${H.money(r.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${C("booking.delete")}: ${H.money(r.amount)}, ${H.day(N(r.date))}`} @click=${()=>this.drop(r)}>${O(s1)}</button></li>`)}</ul>`:p}
    </div>`}};X.styles=[h,u`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 52px; }
      li + li { border-top: 1px solid var(--border); }
      li span:first-child { overflow-wrap: anywhere; }
      .stack { gap: var(--sp-5); }
    `],l([Z()],X.prototype,"type",2),l([Z()],X.prototype,"contractId",2),l([v()],X.prototype,"amount",2),l([v()],X.prototype,"refund",2),l([v()],X.prototype,"date",2),l([v()],X.prototype,"note",2),l([v()],X.prototype,"busy",2),l([x1("#amount")],X.prototype,"amountInput",2);var D0={type:"",person:"",kind:""},N0={monthly:"monthly_expenses",periodic:"periodic_expenses",variable:"variable_expenses"},Q1=class extends b{constructor(){super(...arguments);this.filter=D0}get filtered(){return!!(this.filter.type||this.filter.person||this.filter.kind)}filters(){let{t:C,filter:H}=this,{people:V,household:e}=this.store.data,r=(t,a,n)=>o`<label class="field small">${C(t)}
      <select class="input" @change=${A=>this.filter={...H,[a]:A.target.value}}>
        ${[["",C("common.all")],...n].map(([A,i])=>o`<option value=${A} .selected=${A===H[a]}>${i}</option>`)}
      </select>
    </label>`;return o`<div class="filters">
      ${r("expenses.segments","type",[["monthly",C("expenses.monthly")],["periodic",C("expenses.periodic")],...e.variable_enabled?[["variable",C("expenses.variable")]]:[]])}
      ${r("field.contract_payer","person",V.map(t=>[t.id,t.name]))}
      ${r("field.kind","kind",[["shared",C("kind.shared")],["own",C("kind.own")]])}
    </div>`}legend(){return o`<div class="legend small">${this.store.data.people.map(C=>o`<span class="person" style="--person:${K(C.color)}">${C.name}</span>`)}</div>`}bars(C,H,V){let{format:e}=this,r=this.store.data.people,t=C.reduce((n,A)=>n+A.total,0),a=Math.max(...C.map(n=>n.total));return o`<div class="bars">
      ${C.map(n=>o`<details>
          <summary>
            <span class="head"><span>${n.name}</span><strong class="num">${e.money(n.total)}</strong></span>
            <span class="bar" style="width:${n.total/a*100}%" aria-hidden="true">
              ${r.filter(A=>n.people[A.id]>0).map(A=>o`<i style="flex:${n.people[A.id]};--person:${K(A.color)}"></i>`)}
            </span>
            <span class="head soft small">${H(n,t)}</span>
          </summary>
          <div class="detail">
            ${r.map(A=>o`<p class="line small"><span class="person" style="--person:${K(A.color)}">${A.name}</span><span class="num">${e.money(n.people[A.id]??0)}</span></p>`)}
            ${V?.(n)??p}
          </div>
        </details>`)}
      <p class="line total" style="padding-top:var(--sp-3)"><span>${this.t("common.total")}</span><span class="num">${e.money(t)}</span></p>
    </div>`}comparison(C){let{t:H,format:V}=this,e=this.store.data.expense_categories.find(a=>a.id===C.id)?.limit;if(e&&!this.filtered){let a=C.total-e;return o`<span class=${a>.005?"up":""}>${a>.005?H("limit.over",{amount:V.money(a)}):H("limit.limit",{amount:V.money(e)})}</span>`}if(C.average<.005)return p;let r=C.total-C.average,t=Math.abs(r)>C.average*.15&&Math.abs(r)>5;return o`<span>${H("stats.average",{amount:V.money(C.average)})}
      ${t?o`<span class=${r>0?"up":"down"}>${r>0?"▲":"▼"} ${V.money(Math.abs(r))}</span>`:p}</span>`}show(C){let H={category:C.id,segment:N0[this.filter.type||C.mainType]};this.dispatchEvent(new CustomEvent("show-category",{detail:H}))}render(){let{t:C,format:H,store:V,filter:e}=this,r=V.data,t=H.month(V.month),{year:a}=D(`${V.month}-01`),n=Z3(r,V.month,e),A=h3(r,V.month,e,C("stats.no_place"),C("stats.other_places")),i=d=>(s,k)=>o`<span>${C(d,{percent:H.percent(s.total/k)})}</span>`,m=o`<p class="soft">${C(this.filtered?"expenses.no_match":"expenses.empty")}</p>`;return o`<div class="stack">
      ${this.filters()}
      <div class="grid">
        <section class="card">
          <h2>${C("stats.categories",{month:t})}</h2>
          ${n.length?o`${this.legend()}
                ${this.bars(n,(d,s)=>o`${i("stats.share")(d,s)}${this.comparison(d)}`,d=>o`<button type="button" class="btn btn--small" @click=${()=>this.show(d)}>${C("stats.show_entries")}</button>`)}
                ${r.household.mode==="cash"?o`<p class="soft small">${C("stats.accrual_note")}</p>`:p}`:m}
        </section>
        <div class="stack">
          <section class="card">
            <h2>${C(this.filtered?"stats.year_filtered":"stats.year",{year:a})}</h2>
            <fb-year-chart .months=${S3(r,a,e)} .month=${V.month} .t=${C} .format=${H}></fb-year-chart>
            ${this.filtered?o`<p class="soft small">${C("stats.filter_note")}</p>`:p}
          </section>
          ${r.household.variable_enabled&&(!e.type||e.type==="variable")?o`<section class="card">
                <h2>${C("stats.places",{month:t})}</h2>
                ${A.length?o`${this.legend()}${this.bars(A,i("stats.share_variable"))}`:m}
              </section>`:p}
        </div>
      </div>
    </div>`}};Q1.styles=[h,u`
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
    `],l([v()],Q1.prototype,"filter",2);P("fb-sheet",Z1);P("fb-month-nav",A2);P("fb-booking-form",M1);P("fb-contract-form",H1);P("fb-specials-editor",X);P("fb-debt-chart",t1);P("fb-payment-summary",e1);P("fb-loan-plan",i1);P("fb-loan-form",T);P("fb-loans-view",V1);P("fb-expenses-view",o1);P("fb-income-view",n2);P("fb-import-card",a1);P("fb-setup-view",u1);P("fb-overview-view",d2);P("fb-master-list",n1);P("fb-reminder-settings",B1);P("fb-settings-view",p2);P("fb-year-chart",r1);P("fb-stats-view",Q1);P("family-budget-panel",j);console.info("Familienbudget 0.8.0");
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
