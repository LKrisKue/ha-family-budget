/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var a5=Object.defineProperty;var A5=Object.getOwnPropertyDescriptor;var l=(M,H,C,V)=>{for(var L=V>1?void 0:V?A5(H,C):H,e=M.length-1,r;e>=0;e--)(r=M[e])&&(L=(V?r(H,C,L):r(L))||L);return V&&L&&a5(H,C,L),L};var f=(M,H)=>{customElements.get(M)||customElements.define(M,H)};var S1=globalThis,h1=S1.ShadowRoot&&(S1.ShadyCSS===void 0||S1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,N1=Symbol(),c2=new WeakMap,V1=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==N1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(h1&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=c2.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&c2.set(C,H))}return H}toString(){return this.cssText}},S2=M=>new V1(typeof M=="string"?M:M+"",void 0,N1),x=(M,...H)=>{let C=M.length===1?M[0]:H.reduce((V,L,e)=>V+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[e+1],M[0]);return new V1(C,M,N1)},h2=(M,H)=>{if(h1)M.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),L=S1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=C.cssText,M.appendChild(V)}},W1=h1?M=>M:M=>M instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return S2(C)})(M):M;var{is:d5,defineProperty:p5,getOwnPropertyDescriptor:m5,getOwnPropertyNames:n5,getOwnPropertySymbols:l5,getPrototypeOf:v5}=Object,O1=globalThis,O2=O1.trustedTypes,x5=O2?O2.emptyScript:"",s5=O1.reactiveElementPolyfillSupport,L1=(M,H)=>M,M1={toAttribute(M,H){switch(H){case Boolean:M=M?x5:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,H){let C=M;switch(H){case Boolean:C=M!==null;break;case Number:C=M===null?null:Number(M);break;case Object:case Array:try{C=JSON.parse(M)}catch{C=null}}return C}},f1=(M,H)=>!d5(M,H),f2={attribute:!0,type:String,converter:M1,reflect:!1,useDefault:!1,hasChanged:f1};Symbol.metadata??=Symbol("metadata"),O1.litPropertyMetadata??=new WeakMap;var P=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=f2){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(H,V,C);L!==void 0&&p5(this.prototype,H,L)}}static getPropertyDescriptor(H,C,V){let{get:L,set:e}=m5(this.prototype,H)??{get(){return this[C]},set(r){this[C]=r}};return{get:L,set(r){let t=L?.call(this);e?.call(this,r),this.requestUpdate(H,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??f2}static _$Ei(){if(this.hasOwnProperty(L1("elementProperties")))return;let H=v5(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(L1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(L1("properties"))){let C=this.properties,V=[...n5(C),...l5(C)];for(let L of V)this.createProperty(L,C[L])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,L]of C)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let L=this._$Eu(C,V);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let L of V)C.unshift(W1(L))}else H!==void 0&&C.push(W1(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return h2(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),L=this.constructor._$Eu(H,V);if(L!==void 0&&V.reflect===!0){let e=(V.converter?.toAttribute!==void 0?V.converter:M1).toAttribute(C,V.type);this._$Em=H,e==null?this.removeAttribute(L):this.setAttribute(L,e),this._$Em=null}}_$AK(H,C){let V=this.constructor,L=V._$Eh.get(H);if(L!==void 0&&this._$Em!==L){let e=V.getPropertyOptions(L),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:M1;this._$Em=L;let t=r.fromAttribute(C,e.type);this[L]=t??this._$Ej?.get(L)??t,this._$Em=null}}requestUpdate(H,C,V,L=!1,e){if(H!==void 0){let r=this.constructor;if(L===!1&&(e=this[H]),V??=r.getPropertyOptions(H),!((V.hasChanged??f1)(e,C)||V.useDefault&&V.reflect&&e===this._$Ej?.get(H)&&!this.hasAttribute(r._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:L,wrapped:e},r){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,r??C??this[H]),e!==!0||r!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),L===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,e]of this._$Ep)this[L]=e;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,e]of V){let{wrapped:r}=e,t=this[L];r!==!0||this._$AL.has(L)||t===void 0||this.C(L,void 0,e,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};P.elementStyles=[],P.shadowRootOptions={mode:"open"},P[L1("elementProperties")]=new Map,P[L1("finalized")]=new Map,s5?.({ReactiveElement:P}),(O1.reactiveElementVersions??=[]).push("2.1.2");var U1=globalThis,g2=M=>M,g1=U1.trustedTypes,b2=g1?g1.createPolicy("lit-html",{createHTML:M=>M}):void 0,G1="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,Q1="?"+T,Z5=`<${Q1}>`,I=document,r1=()=>I.createComment(""),t1=M=>M===null||typeof M!="object"&&typeof M!="function",z1=Array.isArray,T2=M=>z1(M)||typeof M?.[Symbol.iterator]=="function",I1=`[ 	
\f\r]`,e1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k2=/-->/g,y2=/>/g,N=RegExp(`>|${I1}(?:([^\\s"'>=/]+)(${I1}*=${I1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),w2=/'/g,B2=/"/g,F2=/^(?:script|style|textarea|title)$/i,K1=M=>(H,...C)=>({_$litType$:M,strings:H,values:C}),i=K1(1),R2=K1(2),K5=K1(3),g=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),P2=new WeakMap,W=I.createTreeWalker(I,129);function E2(M,H){if(!z1(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return b2!==void 0?b2.createHTML(H):H}var D2=(M,H)=>{let C=M.length-1,V=[],L,e=H===2?"<svg>":H===3?"<math>":"",r=e1;for(let t=0;t<C;t++){let a=M[t],d,A,o=-1,m=0;for(;m<a.length&&(r.lastIndex=m,A=r.exec(a),A!==null);)m=r.lastIndex,r===e1?A[1]==="!--"?r=k2:A[1]!==void 0?r=y2:A[2]!==void 0?(F2.test(A[2])&&(L=RegExp("</"+A[2],"g")),r=N):A[3]!==void 0&&(r=N):r===N?A[0]===">"?(r=L??e1,o=-1):A[1]===void 0?o=-2:(o=r.lastIndex-A[2].length,d=A[1],r=A[3]===void 0?N:A[3]==='"'?B2:w2):r===B2||r===w2?r=N:r===k2||r===y2?r=e1:(r=N,L=void 0);let v=r===N&&M[t+1].startsWith("/>")?" ":"";e+=r===e1?a+Z5:o>=0?(V.push(d),a.slice(0,o)+G1+a.slice(o)+T+v):a+T+(o===-2?t:v)}return[E2(M,e+(M[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},i1=class M{constructor({strings:H,_$litType$:C},V){let L;this.parts=[];let e=0,r=0,t=H.length-1,a=this.parts,[d,A]=D2(H,C);if(this.el=M.createElement(d,V),W.currentNode=this.el.content,C===2||C===3){let o=this.el.content.firstChild;o.replaceWith(...o.childNodes)}for(;(L=W.nextNode())!==null&&a.length<t;){if(L.nodeType===1){if(L.hasAttributes())for(let o of L.getAttributeNames())if(o.endsWith(G1)){let m=A[r++],v=L.getAttribute(o).split(T),h=/([.?@])?(.*)/.exec(m);a.push({type:1,index:e,name:h[2],strings:v,ctor:h[1]==="."?k1:h[1]==="?"?y1:h[1]==="@"?w1:G}),L.removeAttribute(o)}else o.startsWith(T)&&(a.push({type:6,index:e}),L.removeAttribute(o));if(F2.test(L.tagName)){let o=L.textContent.split(T),m=o.length-1;if(m>0){L.textContent=g1?g1.emptyScript:"";for(let v=0;v<m;v++)L.append(o[v],r1()),W.nextNode(),a.push({type:2,index:++e});L.append(o[m],r1())}}}else if(L.nodeType===8)if(L.data===Q1)a.push({type:2,index:e});else{let o=-1;for(;(o=L.data.indexOf(T,o+1))!==-1;)a.push({type:7,index:e}),o+=T.length-1}e++}}static createElement(H,C){let V=I.createElement("template");return V.innerHTML=H,V}};function U(M,H,C=M,V){if(H===g)return H;let L=V!==void 0?C._$Co?.[V]:C._$Cl,e=t1(H)?void 0:H._$litDirective$;return L?.constructor!==e&&(L?._$AO?.(!1),e===void 0?L=void 0:(L=new e(M),L._$AT(M,C,V)),V!==void 0?(C._$Co??=[])[V]=L:C._$Cl=L),L!==void 0&&(H=U(M,L._$AS(M,H.values),L,V)),H}var b1=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,L=(H?.creationScope??I).importNode(C,!0);W.currentNode=L;let e=W.nextNode(),r=0,t=0,a=V[0];for(;a!==void 0;){if(r===a.index){let d;a.type===2?d=new J(e,e.nextSibling,this,H):a.type===1?d=new a.ctor(e,a.name,a.strings,this,H):a.type===6&&(d=new B1(e,this,H)),this._$AV.push(d),a=V[++t]}r!==a?.index&&(e=W.nextNode(),r++)}return W.currentNode=I,L}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},J=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,L){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=U(this,H,C),t1(H)?H===p||H==null||H===""?(this._$AH!==p&&this._$AR(),this._$AH=p):H!==this._$AH&&H!==g&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):T2(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==p&&t1(this._$AH)?this._$AA.nextSibling.data=H:this.T(I.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,L=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=i1.createElement(E2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(C);else{let e=new b1(L,this),r=e.u(this.options);e.p(C),this.T(r),this._$AH=e}}_$AC(H){let C=P2.get(H.strings);return C===void 0&&P2.set(H.strings,C=new i1(H)),C}k(H){z1(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,L=0;for(let e of H)L===C.length?C.push(V=new M(this.O(r1()),this.O(r1()),this,this.options)):V=C[L],V._$AI(e),L++;L<C.length&&(this._$AR(V&&V._$AB.nextSibling,L),C.length=L)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=g2(H).nextSibling;g2(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,L,e){this.type=1,this._$AH=p,this._$AN=void 0,this.element=H,this.name=C,this._$AM=L,this.options=e,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=p}_$AI(H,C=this,V,L){let e=this.strings,r=!1;if(e===void 0)H=U(this,H,C,0),r=!t1(H)||H!==this._$AH&&H!==g,r&&(this._$AH=H);else{let t=H,a,d;for(H=e[0],a=0;a<e.length-1;a++)d=U(this,t[V+a],C,a),d===g&&(d=this._$AH[a]),r||=!t1(d)||d!==this._$AH[a],d===p?H=p:H!==p&&(H+=(d??"")+e[a+1]),this._$AH[a]=d}r&&!L&&this.j(H)}j(H){H===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},k1=class extends G{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===p?void 0:H}},y1=class extends G{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==p)}},w1=class extends G{constructor(H,C,V,L,e){super(H,C,V,L,e),this.type=5}_$AI(H,C=this){if((H=U(this,H,C,0)??p)===g)return;let V=this._$AH,L=H===p&&V!==p||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,e=H!==p&&(V===p||L);L&&this.element.removeEventListener(this.name,this,V),e&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},B1=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){U(this,H)}},$2={M:G1,P:T,A:Q1,C:1,L:D2,R:b1,D:T2,V:U,I:J,H:G,N:y1,U:w1,B:k1,F:B1},u5=U1.litHtmlPolyfillSupport;u5?.(i1,J),(U1.litHtmlVersions??=[]).push("3.3.3");var _2=(M,H,C)=>{let V=C?.renderBefore??H,L=V._$litPart$;if(L===void 0){let e=C?.renderBefore??null;V._$litPart$=L=new J(H.insertBefore(r1(),e),e,void 0,C??{})}return L._$AI(M),L};var q1=globalThis,b=class extends P{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=_2(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return g}};b._$litElement$=!0,b.finalized=!0,q1.litElementHydrateSupport?.({LitElement:b});var c5=q1.litElementPolyfillSupport;c5?.({LitElement:b});(q1.litElementVersions??=[]).push("4.2.2");var S5={attribute:!0,type:String,converter:M1,reflect:!1,hasChanged:f1},h5=(M=S5,H,C)=>{let{kind:V,metadata:L}=C,e=globalThis.litPropertyMetadata.get(L);if(e===void 0&&globalThis.litPropertyMetadata.set(L,e=new Map),V==="setter"&&((M=Object.create(M)).wrapped=!0),e.set(C.name,M),V==="accessor"){let{name:r}=C;return{set(t){let a=H.get.call(this);H.set.call(this,t),this.requestUpdate(r,a,M,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,M,t),t}}}if(V==="setter"){let{name:r}=C;return function(t){let a=this[r];H.call(this,t),this.requestUpdate(r,a,M,!0,t)}}throw Error("Unsupported decorator location: "+V)};function S(M){return(H,C)=>typeof C=="object"?h5(M,H,C):((V,L,e)=>{let r=L.hasOwnProperty(e);return L.constructor.createProperty(e,V),r?Object.getOwnPropertyDescriptor(L,e):void 0})(M,H,C)}function s(M){return S({...M,state:!0,attribute:!1})}var Q=(M,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(M,H,C),C);function P1(M,H){return(C,V,L)=>{let e=r=>r.renderRoot?.querySelector(M)??null;if(H){let{get:r,set:t}=typeof V=="object"?C:L??(()=>{let a=Symbol();return{get(){return this[a]},set(d){this[a]=d}}})();return Q(C,V,{get(){let a=r.call(this);return a===void 0&&(a=e(this),(a!==null||this.hasUpdated)&&t.call(this,a)),a}})}return Q(C,V,{get(){return e(this)}})}}var y=M=>({year:+M.slice(0,4),month:+M.slice(5,7)-1,day:+M.slice(8,10)}),O5=(M,H)=>new Date(M,H+1,0).getDate(),C1=(M,H)=>{let C=M.year*12+M.month+H,V=Math.floor(C/12),L=C-V*12;return new Date(V,L,Math.min(M.day,O5(V,L)))},o1=(M,H)=>`${M}-${String(H+1).padStart(2,"0")}`,w=M=>o1(M.getFullYear(),M.getMonth()),j1=M=>`${w(M)}-${String(M.getDate()).padStart(2,"0")}`,X1=M=>{let{year:H,month:C}=y(`${M}-01`);return j1(new Date(H,C+1,0))},K=M=>C1(y(M),0),T1=(M,H)=>{let{year:C,month:V}=y(`${M}-01`);return w(new Date(C,V+H,1))},z=M=>new Date(M.getFullYear(),M.getMonth(),M.getDate()),N2=(M,H)=>Math.round((z(M).getTime()-z(H).getTime())/864e5);var F1=(M,H)=>H.date.localeCompare(M.date)||(H.created_at??"").localeCompare(M.created_at??""),W2=M=>{let H=new Map;for(let C of M)H.set(C,(H.get(C)??0)+1);return H},f5=120,Y1=(M,H)=>{let C=W2([...H].sort(F1).slice(0,f5).map(V=>V.category_id));return[...M].sort((V,L)=>(C.get(L.id)??0)-(C.get(V.id)??0)||V.name.localeCompare(L.name))},I2=M=>[...W2(M.flatMap(H=>H.place??[]))].sort((H,C)=>C[1]-H[1]).map(([H])=>H),U2=(M,H,C)=>{let V=e=>M.reduce((r,t)=>t.category_id===H&&t.date.slice(0,7)===e?r+t.amount:r,0),L=[1,2,3].map(e=>V(T1(C,-e))).filter(e=>e>0);return{spent:V(C),average:L.length?L.reduce((e,r)=>e+r,0)/L.length:0}},G2=M=>{let H=new Map;for(let C of[...M].sort(F1))H.set(C.date,[...H.get(C.date)??[],C]);return[...H].map(([C,V])=>({date:C,items:V,sum:V.reduce((L,e)=>L+e.amount,0)}))};function J1(M,H){let C=new Intl.NumberFormat(M,{style:"currency",currency:H}),V=new Intl.NumberFormat(M,{style:"percent",maximumFractionDigits:1}),L=new Intl.NumberFormat(M,{minimumFractionDigits:2,maximumFractionDigits:2}),e=new Intl.DateTimeFormat(M,{month:"short"}),r=new Intl.DateTimeFormat(M,{weekday:"short",day:"numeric",month:"long"}),t=new Intl.DateTimeFormat(M,{month:"long",year:"numeric"}),a=new Intl.DateTimeFormat(M,{day:"2-digit",month:"2-digit",year:"numeric"});return{money:d=>C.format(Math.abs(d)<.005?0:d),percent:d=>V.format(d),decimal:d=>L.format(d),month:d=>t.format(K(`${d}-01`)),shortMonth:d=>e.format(K(`${d}-01`)),weekday:d=>r.format(d),day:d=>a.format(d)}}var D=M=>{let H=M.replace(/[^0-9.,]/g,""),C=/^(.*)[.,](\d{1,2})$/.exec(H);return+`${(C?C[1]:H).replace(/[.,]/g,"")||0}.${C?C[2]:0}`};var c=x`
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
  .field { display: flex; flex-direction: column; gap: var(--sp-1); font-weight: 600; }
  .input {
    width: 100%;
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
  .fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--sp-4); }
  .fields > .wide { grid-column: 1 / -1; }
  .input--amount { text-align: right; font-variant-numeric: tabular-nums; }
  select.input { appearance: auto; }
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
`;var u=class extends b{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}shouldUpdate(){return!!this.store.data}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};l([S({attribute:!1})],u.prototype,"store",2),l([S({attribute:!1})],u.prototype,"t",2),l([S({attribute:!1})],u.prototype,"format",2);var C2=8,Q2="family_budget.payer",g5=()=>{try{return localStorage.getItem(Q2)}catch{return null}},b5=M=>{try{localStorage.setItem(Q2,M)}catch{}},F=class extends u{constructor(){super(...arguments);this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.data,V=j1(new Date),{month:L}=this.store,e=C.people.find(r=>r.id===g5())??C.people[0];this.draft=this.entry?{...this.entry,amount:this.format.decimal(this.entry.amount)}:{amount:"",date:V.startsWith(L)?V:`${L}-01`,category_id:Y1(C.expense_categories,C.variable_expenses)[0]?.id??"",person_id:e.id,kind:"shared",place:null,note:null}}firstUpdated(){this.amountInput.focus()}set(C){this.draft={...this.draft,...C}}async submit(C){let{store:V,draft:L,format:e,t:r}=this,t=D(L.amount);if(!t||!L.date){t||this.amountInput.focus();return}this.busy=!0;let a,d=await V.attempt(async()=>{a=await V.save("variable_expenses",{...L,amount:t})});if(this.busy=!1,!!d){if(!this.entry){b5(L.person_id);let A=V.data?.expense_categories.find(o=>o.id===L.category_id)?.name??"";V.tell({text:r("booking.booked",{text:`${A} · ${e.money(t)}`}),undo:()=>V.discard("variable_expenses",a.id)})}V.showMonth(L.date.slice(0,7)),C?(this.set({amount:"",note:null}),await this.updateComplete,this.amountInput.focus()):this.dispatchEvent(new CustomEvent("done"))}}progress(){let{draft:C,format:V,t:L}=this;if(this.entry||!C.date)return p;let e=C.date.slice(0,7),{spent:r,average:t}=U2(this.store.data.variable_expenses,C.category_id,e);if(!r&&!t)return p;let a=this.store.data.expense_categories.find(d=>d.id===C.category_id)?.name??"";return i`<div class="group small">
      <p class="total soft"><span>${L("booking.progress",{name:a,amount:V.money(r),month:V.month(e)})}</span>
        ${t?i`<span class="num">${L("booking.average",{amount:V.money(t)})}</span>`:p}</p>
      ${t?i`<div class="bar"><i class=${r>t?"over":""} style="width:${Math.min(100,r/t*100)}%"></i></div>`:p}
    </div>`}render(){let{t:C,draft:V}=this,L=this.store.data,e=Y1(L.expense_categories,L.variable_expenses),r=e.filter((A,o)=>o<C2||A.id===V.category_id),t=I2(L.variable_expenses),a=(A,o,m)=>i`<button type="button" class="chip" aria-pressed=${o?"true":"false"} @click=${m}>${A}</button>`,d=A=>A.target.value;return i`<form @submit=${A=>(A.preventDefault(),void this.submit(!1))}>
      <label class="field">${C("field.amount")}
        <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${this.format.decimal(0)}
          .value=${V.amount} @input=${A=>this.set({amount:d(A)})} />
      </label>
      <div class="group" role="group" aria-labelledby="l-category">
        <span class="label" id="l-category">${C("field.category")}</span>
        <div class="chips">${r.map(A=>a(A.name,A.id===V.category_id,()=>this.set({category_id:A.id})))}</div>
        ${e.length>C2?i`<select class="input" aria-label=${C("field.category")} @change=${A=>this.set({category_id:d(A)})}>
              ${[...e].sort((A,o)=>A.name.localeCompare(o.name)).map(A=>i`<option value=${A.id} .selected=${A.id===V.category_id}>${A.name}</option>`)}
            </select>`:p}
      </div>
      ${this.progress()}
      <div class="group" role="group" aria-labelledby="l-payer">
        <span class="label" id="l-payer">${C("field.payer")}</span>
        <div class="chips">${L.people.map(A=>a(A.name,A.id===V.person_id,()=>this.set({person_id:A.id})))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-kind">
        <span class="label" id="l-kind">${C("field.kind")}</span>
        <div class="chips">${["shared","own"].map(A=>a(C(`kind.${A}`),A===V.kind,()=>this.set({kind:A})))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-place">
        <span class="label" id="l-place">${C("field.place")}</span>
        ${t.length?i`<div class="chips">${t.slice(0,C2).map(A=>a(A,A===V.place,()=>this.set({place:A===V.place?null:A})))}</div>`:p}
        <input class="input" maxlength="200" list="places" autocomplete="off" aria-labelledby="l-place" placeholder=${C("field.place_example")}
          .value=${V.place??""} @input=${A=>this.set({place:d(A)})} />
        <datalist id="places">${t.map(A=>i`<option value=${A}></option>`)}</datalist>
      </div>
      <div class="fields">
        <label class="field">${C("field.date")}
          <input class="input" type="date" required .value=${V.date} @input=${A=>this.set({date:d(A)})} />
        </label>
        <label class="field">${C("field.note")}
          <input class="input" maxlength="200" autocomplete="off" .value=${V.note??""} @input=${A=>this.set({note:d(A)})} />
        </label>
      </div>
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${C(this.entry?"common.save":"booking.book")}</button>
        ${this.entry?p:i`<button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.submit(!0)}>${C("booking.book_more")}</button>`}
      </div>
    </form>`}};F.styles=[c,x`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      #amount { min-height: 60px; font-size: 1.75rem; font-weight: 600; }
      .bar { position: relative; height: 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
      .bar i { display: block; height: 100%; background: var(--accent); }
      .bar i.over { background: var(--danger); }
    `],l([S({attribute:!1})],F.prototype,"entry",2),l([s()],F.prototype,"draft",2),l([s()],F.prototype,"busy",2),l([P1("#amount")],F.prototype,"amountInput",2);var R1=(M,H)=>(!M.valid_from||M.valid_from.slice(0,7)<=H)&&(!M.valid_until||M.valid_until.slice(0,7)>=H),a1=(M,H)=>R1(M,H)?"active":M.valid_from&&M.valid_from.slice(0,7)>H?"planned":"ended",k5=(M,H)=>{let C=y(M.due_date),V=y(`${H}-01`);return((V.year-C.year)*12+V.month-C.month)%M.interval_months===0},q=(M,H)=>{let C=y(M.due_date),V=z(H),L=(V.getFullYear()-C.year)*12+V.getMonth()-C.month,e=Math.floor(L/M.interval_months);for(;C1(C,e*M.interval_months)<V;)e++;return C1(C,e*M.interval_months)},A1=(M,H)=>{if(!M.notice_period_days||M.valid_until&&C1(y(M.valid_until),0)<z(H))return null;let C;if(M.renewal_date){let L=C1(y(M.renewal_date),0);C=L>=z(H)?L:q({due_date:M.renewal_date,interval_months:12},H)}else if(M.interval_months&&M.due_date)C=q({due_date:M.due_date,interval_months:M.interval_months},H);else return null;let V=new Date(C);return V.setDate(V.getDate()-M.notice_period_days),{deadline:V,renewal:C}},E1=M=>Object.values(M).reduce((H,C)=>H+C,0);function z2(M,H){let{people:C,household:V}=M,L=new Set(M.expense_categories.filter(n=>n.is_savings).map(n=>n.id)),e=()=>Object.fromEntries(C.map(n=>[n.id,0])),r=n=>Object.fromEntries(C.map(O=>[O.id,n(O.id)])),t=e(),a=e(),d=e(),A={own:e(),shared:e()},o={own:e(),shared:e()},m={own:e(),shared:e()},v=(n,O,u1)=>{(L.has(O.category_id)?a:n[O.kind])[O.person_id]+=u1};for(let n of M.income)n.month.slice(0,7)===H&&(t[n.person_id]+=n.amount);for(let n of M.monthly_expenses)R1(n,H)&&v(A,n,n.amount);for(let n of M.periodic_expenses){if(!R1(n,H))continue;let O=n.amount/n.interval_months;d[n.person_id]+=O,v(o,n,V.mode==="accrual"?O:k5(n,H)?n.amount:0)}if(V.variable_enabled)for(let n of M.variable_expenses)n.date.slice(0,7)===H&&v(m,n,n.amount);let h=E1(t),Y=r(n=>h?t[n]/h:0),s1=n=>{let O=E1(n),u1=r(c1=>O*Y[c1]);return{actual:n,target:u1,total:O,balance:r(c1=>u1[c1]-n[c1])}},Z1=s1(r(n=>A.shared[n]+o.shared[n])),Z2=s1(m.shared),u2=r(n=>A.own[n]+o.own[n]+m.own[n]+a[n]+Z1.target[n]+Z2.target[n]);return{income:t,share:Y,totalIncome:h,ownFixed:A.own,ownPeriodic:o.own,ownVariable:m.own,sharedFixed:A.shared,sharedPeriodic:o.shared,sharedVariable:m.shared,savings:a,provision:d,baseLoad:Z1,consumption:Z2,expenses:u2,budget:r(n=>t[n]-u2[n])}}function H2(M,H){let C=M.map(t=>({person:t,cents:Math.round(H[t.id]*100)})),V=C.filter(t=>t.cents>0).sort((t,a)=>a.cents-t.cents),L=C.filter(t=>t.cents<0).sort((t,a)=>t.cents-a.cents),e=[],r=0;for(let t of V)for(;t.cents>0&&r<L.length;){let a=L[r],d=Math.min(t.cents,-a.cents);e.push({from:t.person,to:a.person,amount:d/100}),t.cents-=d,a.cents+=d,a.cents===0&&r++}return e}var K2=(M,H)=>Object.fromEntries(Object.keys(M).map(C=>[C,M[C]+H[C]])),q2=(M,H,C=14)=>M.periodic_expenses.map(V=>({expense:V,date:q(V,H)})).filter(({expense:V,date:L})=>R1(V,w(L))).filter(({date:V})=>V<=new Date(H.getFullYear(),H.getMonth(),H.getDate()+C)).sort((V,L)=>V.date.getTime()-L.date.getTime()),j2=(M,H,C=60)=>{let V=z(H),L=new Date(V.getFullYear(),V.getMonth(),V.getDate()+C);return[...M.monthly_expenses,...M.periodic_expenses].flatMap(e=>{let r=A1(e,H);return r&&r.deadline>=V&&r.deadline<=L?[{expense:e,...r}]:[]}).sort((e,r)=>e.deadline.getTime()-r.deadline.getTime())};var X2=[1,2,3,6,12,24],y5=[14,28,30,42,60,90,180],V2=M=>X2.includes(M)?`interval.${M}`:"interval.n",R=class extends u{constructor(){super(...arguments);this.type="monthly_expenses";this.busy=!1;this.submit=async C=>{if(C.preventDefault(),!this.periodOk)return;let{interval_months:V,due_date:L,...e}=this.draft,r={...e,description:e.description.trim(),amount:D(e.amount)};this.busy=!0;let t=await this.store.attempt(()=>this.type==="periodic_expenses"?this.store.save("periodic_expenses",{...r,interval_months:V,due_date:L}):this.store.save("monthly_expenses",r));this.busy=!1,t&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let C=this.store.data,V={interval_months:12,due_date:`${this.store.month}-01`};this.draft=this.entry?{...V,...this.entry,amount:this.format.decimal(this.entry.amount)}:{...V,description:"",category_id:this.categories[0]?.id??"",person_id:C.people[0].id,kind:"shared",amount:"",valid_from:null,valid_until:null,notice_period_days:null,renewal_date:null}}get categories(){return[...this.store.data.expense_categories].sort((C,V)=>C.name.localeCompare(V.name))}set(C){this.draft={...this.draft,...C}}get periodOk(){let{valid_from:C,valid_until:V}=this.draft;return!C||!V||V>=C}hint(){let{t:C,draft:V,format:L}=this;if(!V.notice_period_days)return p;let e=this.type==="periodic_expenses"&&V.due_date,r=A1(e?V:{...V,interval_months:void 0},new Date);return i`<p class="soft">${r?C("contract.deadline",{renewal:L.day(r.renewal),deadline:L.day(r.deadline)}):C("contract.no_renewal")}</p>`}render(){let{t:C,draft:V}=this,L=this.store.data,e=this.type==="periodic_expenses",r=o=>o.target.value,t=(o,m,v)=>i`<option value=${o} .selected=${v}>${m}</option>`,a=(o,m)=>i`<label class="field">${C(o)}
      <input class="input" type="date" .value=${V[m]??""} @input=${v=>this.set({[m]:r(v)||null})} />
    </label>`,d=[...new Set([...X2,V.interval_months])].sort((o,m)=>o-m),A=[...new Set([...y5,...V.notice_period_days?[V.notice_period_days]:[]])].sort((o,m)=>o-m);return i`<form @submit=${this.submit}>
      <div class="fields">
        <label class="field wide">${C("field.description")}
          <input class="input" required maxlength="200" autocomplete="off" pattern=".*\\S.*"
            .value=${V.description} @input=${o=>this.set({description:r(o)})} />
        </label>
        <label class="field">${C("field.amount")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
            .value=${V.amount} @input=${o=>this.set({amount:r(o)})} />
        </label>
        <label class="field">${C("field.category")}
          <select class="input" @change=${o=>this.set({category_id:r(o)})}>
            ${this.categories.map(o=>t(o.id,o.name,o.id===V.category_id))}
          </select>
        </label>
        <label class="field">${C("field.contract_payer")}
          <select class="input" @change=${o=>this.set({person_id:r(o)})}>
            ${L.people.map(o=>t(o.id,o.name,o.id===V.person_id))}
          </select>
        </label>
        <label class="field">${C("field.kind")}
          <select class="input" @change=${o=>this.set({kind:r(o)})}>
            ${["shared","own"].map(o=>t(o,C(`kind.${o}`),o===V.kind))}
          </select>
        </label>
        ${e?i`<label class="field">${C("field.interval")}
                <select class="input" @change=${o=>this.set({interval_months:+r(o)})}>
                  ${d.map(o=>t(o,C(V2(o),{n:o}),o===V.interval_months))}
                </select>
              </label>
              <label class="field">${C("field.due_date")}
                <input class="input" type="date" required .value=${V.due_date} @input=${o=>this.set({due_date:r(o)})} />
              </label>`:p}
      </div>
      ${e&&D(V.amount)?i`<p class="soft">${C("contract.provision",{amount:this.format.money(D(V.amount)/V.interval_months)})}</p>`:p}
      <div class="fields">
        ${a("field.valid_from","valid_from")}${a("field.valid_until","valid_until")}
        <p class="soft small wide">${C("contract.validity_help")}</p>
        <label class="field">${C("field.notice_period")}
          <select class="input" @change=${o=>this.set({notice_period_days:r(o)?+r(o):null})}>
            ${t("",C("field.none"),!V.notice_period_days)}
            ${A.map(o=>t(o,C("notice.days",{n:o}),o===V.notice_period_days))}
          </select>
        </label>
        ${a("field.renewal","renewal_date")}
      </div>
      ${this.hint()}
      ${this.periodOk?p:i`<p class="error-text" role="alert">${C("contract.period_wrong")}</p>`}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy||!this.periodOk}>${C("common.save")}</button>
        ${this.entry?i`<button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("remove"))}>${C("contract.remove")}</button>`:p}
      </div>
    </form>`}};R.styles=[c,x`form { display: flex; flex-direction: column; gap: var(--sp-4); }`],l([S()],R.prototype,"type",2),l([S({attribute:!1})],R.prototype,"entry",2),l([s()],R.prototype,"draft",2),l([s()],R.prototype,"busy",2);var L2="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var M2="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var e2="M15 15V17H18V20H20V17H23V15H20V12H18V15M14.97 11.61C14.85 10.28 13.59 8.97 12 9C10.3 9.03 9 10.3 9 12C9 13.7 10.3 14.94 12 15C12.38 15 12.77 14.92 13.14 14.77C13.41 13.67 13.86 12.63 14.97 11.61M13 16H7C7 14.9 6.11 14 5 14V10C6.11 10 7 9.11 7 8H17C17 9.11 17.9 10 19 10V10.06C19.67 10.06 20.34 10.18 21 10.4V6H3V18H13.32C13.1 17.33 13 16.66 13 16Z";var r2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var t2="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var i2="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var d1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var o2="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z";var a2="M12,3C7.58,3 4,4.79 4,7C4,9.21 7.58,11 12,11C16.42,11 20,9.21 20,7C20,4.79 16.42,3 12,3M4,9V12C4,14.21 7.58,16 12,16C16.42,16 20,14.21 20,12V9C20,11.21 16.42,13 12,13C7.58,13 4,11.21 4,9M4,14V17C4,19.21 7.58,21 12,21C16.42,21 20,19.21 20,17V14C20,16.21 16.42,18 12,18C7.58,18 4,16.21 4,14Z";var A2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var d2="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var p2="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13.5,16V19H10.5V16H8L12,12L16,16H13.5M13,9V3.5L18.5,9H13Z";var m2="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var j="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var n2="M3,22L4.5,20.5L6,22L7.5,20.5L9,22L10.5,20.5L12,22L13.5,20.5L15,22L16.5,20.5L18,22L19.5,20.5L21,22V2L19.5,3.5L18,2L16.5,3.5L15,2L13.5,3.5L12,2L10.5,3.5L9,2L7.5,3.5L6,2L4.5,3.5L3,2M18,9H6V7H18M18,13H6V11H18M18,17H6V15H18V17Z";var l2="M12,3C10.73,3 9.6,3.8 9.18,5H3V7H4.95L2,14C1.53,16 3,17 5.5,17C8,17 9.56,16 9,14L6.05,7H9.17C9.5,7.85 10.15,8.5 11,8.83V20H2V22H22V20H13V8.82C13.85,8.5 14.5,7.85 14.82,7H17.95L15,14C14.53,16 16,17 18.5,17C21,17 22.56,16 22,14L19.05,7H21V5H14.83C14.4,3.8 13.27,3 12,3M12,5A1,1 0 0,1 13,6A1,1 0 0,1 12,7A1,1 0 0,1 11,6A1,1 0 0,1 12,5M5.5,10.25L7,14H4L5.5,10.25M18.5,10.25L20,14H17L18.5,10.25Z";var Z=M=>R2`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${M}></path></svg>`;var w5=M=>{let H=new Date().toISOString(),C=URL.createObjectURL(new Blob([JSON.stringify({format:2,created_at:H,...M},null,2)],{type:"application/json"})),V=Object.assign(document.createElement("a"),{href:C,download:`familienbudget-${H.slice(0,10)}.json`});document.body.append(V),V.click(),V.remove(),setTimeout(()=>URL.revokeObjectURL(C),6e4)},p1=class extends u{render(){let H=this.t,{household:C,...V}=this.store.data;return i`<div class="stack">
      <section class="card">
        <h2>${H("data.stored")}</h2>
        <dl class="counts">
          ${Object.entries(V).map(([L,e])=>i`<dt>${H(`count.${L}`)}</dt><dd class="num">${e.length}</dd>`)}
        </dl>
      </section>
      <section class="card">
        <h2>${H("export.title")}</h2>
        <p class="soft">${H("export.text")}</p>
        <button type="button" class="btn" @click=${()=>w5(this.store.data)}>${Z(d2)}${H("export.button")}</button>
      </section>
      <fb-import-card replace .store=${this.store} .t=${H} .format=${this.format}></fb-import-card>
    </div>`}};p1.styles=[c,x`
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
      .btn { align-self: flex-start; }
    `];var Y2=["#1c9c8f","#6474d6","#d0902e","#a274c9","#d6586f"],D1=M=>Y2[M%Y2.length];var J2={monthly_expenses:"expenses.monthly",periodic_expenses:"expenses.periodic",variable_expenses:"expenses.variable"},C5={description:"field.description",amount:"field.amount",category:"field.category",due:"field.due_date"},H5={search:"",person:"",kind:"",category:"",status:"active"},m1=M=>"interval_months"in M,V5=M=>m1(M)?M.amount/M.interval_months:M.amount,E=class extends u{constructor(){super(...arguments);this.segment="monthly_expenses";this.filter=H5;this.sort="description";this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close()}categoryName(C){return this.store.data.expense_categories.find(V=>V.id===C)?.name??"—"}person(C){let V=this.store.data.people.find(L=>L.id===C);return i`<span class="person" style="--person:${D1(V?.color??0)}">${V?.name??"—"}</span>`}fits(C){let V=this.filter,L="description"in C?C.description:`${C.place??""} ${C.note??""}`;return(!V.person||C.person_id===V.person)&&(!V.kind||C.kind===V.kind)&&(!V.category||C.category_id===V.category)&&`${L} ${this.categoryName(C.category_id)}`.toLocaleLowerCase().includes(V.search.trim().toLocaleLowerCase())}contracts(C){let V=new Date,L={description:(e,r)=>e.description.localeCompare(r.description),amount:(e,r)=>r.amount-e.amount,category:(e,r)=>this.categoryName(e.category_id).localeCompare(this.categoryName(r.category_id)),due:(e,r)=>m1(e)&&m1(r)?q(e,V).getTime()-q(r,V).getTime():0};return this.store.data[C].filter(e=>this.fits(e)&&(this.filter.status==="all"||a1(e,this.store.month)===this.filter.status)).sort((e,r)=>L[this.sort](e,r)||L.description(e,r))}tools(C){let{t:V,filter:L}=this,e=this.store.data,r=C!=="variable_expenses",t=[L.person,L.kind,L.category,r&&L.status!=="active"].filter(Boolean).length,a=(o,m,v)=>i`<label class="field small">${V(o)}
      <select class="input" @change=${h=>this.filter={...L,[m]:h.target.value}}>
        ${v.map(([h,Y])=>i`<option value=${h} .selected=${h===L[m]}>${Y}</option>`)}
      </select>
    </label>`,d=["",V("common.all")],A=[...e.expense_categories].sort((o,m)=>o.name.localeCompare(m.name));return i`
      <div class="tools">
        <input class="input" type="search" aria-label=${V("expenses.search")} placeholder=${V("expenses.search")}
          .value=${L.search} @input=${o=>this.filter={...L,search:o.target.value}} />
        ${r?i`<button type="button" class="btn" @click=${()=>this.open={sheet:"contract"}}>${Z(j)}${V("contract.new")}</button>`:p}
      </div>
      <details>
        <summary>${t?V("expenses.filter_active",{n:t}):V("expenses.filter")}</summary>
        <div class="fields">
          ${a("field.contract_payer","person",[d,...e.people.map(o=>[o.id,o.name])])}
          ${a("field.kind","kind",[d,["shared",V("kind.shared")],["own",V("kind.own")]])}
          ${a("field.category","category",[d,...A.map(o=>[o.id,o.name])])}
          ${r?i`${a("expenses.status","status",[["active",V("expenses.active")],["ended",V("expenses.ended")],["planned",V("expenses.planned")],["all",V("common.all")]])}
                <label class="field small">${V("expenses.sort")}
                  <select class="input" @change=${o=>this.sort=o.target.value}>
                    ${Object.keys(C5).filter(o=>o!=="due"||C==="periodic_expenses").map(o=>i`<option value=${o} .selected=${o===this.sort}>${V(C5[o])}</option>`)}
                  </select>
                </label>`:p}
        </div>
        ${t?i`<button type="button" class="btn btn--small btn--quiet" @click=${()=>this.filter=H5}>${V("expenses.reset")}</button>`:p}
      </details>
    `}contractRow(C){let{t:V,format:L}=this,e=new Date,r=a1(C,this.store.month)==="active"?A1(C,e):null;return i`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"contract",entry:C}}>
        <span class="row__title">${C.description}</span>
        <span class="row__amount num">${L.money(C.amount)}</span>
        <span class="meta soft small">
          ${this.person(C.person_id)}<span>${V(`kind.${C.kind}`)}</span><span>${this.categoryName(C.category_id)}</span>
          ${m1(C)?i`<span>${V(V2(C.interval_months),{n:C.interval_months})}, ${V("contract.due",{date:L.day(q(C,e))})}</span>`:p}
          ${C.valid_from&&a1(C,this.store.month)==="planned"?i`<span>${V("contract.from",{date:L.day(K(C.valid_from))})}</span>`:p}
          ${C.valid_until?i`<span>${V("contract.until",{date:L.day(K(C.valid_until))})}</span>`:p}
          ${r&&r.deadline>=e?i`<span>${V("contract.cancel_by",{date:L.day(r.deadline)})}</span>`:p}
        </span>
        ${m1(C)?i`<span class="meta--right soft small num">${V("common.per_month",{amount:L.money(V5(C))})}</span>`:p}
      </button>
    </li>`}contractList(C){let{t:V,format:L}=this,e=this.contracts(C);return i`<section class="card list">
      ${e.length?i`<ul>${e.map(r=>this.contractRow(r))}</ul>
            <p class="total"><span>${V("expenses.sum_month")}</span><span class="num">${L.money(e.reduce((r,t)=>r+V5(t),0))}</span></p>`:this.empty(this.store.data[C].length>0)}
    </section>`}bookingList(){let{t:C,format:V,store:L}=this,e=L.data.variable_expenses.filter(t=>t.date.startsWith(L.month)),r=e.filter(t=>this.fits(t)).sort(F1);return i`<section class="card list">
      ${r.length?i`${G2(r).map(t=>i`<p class="day"><span>${V.weekday(K(t.date))}</span><span class="num">${V.money(t.sum)}</span></p>
                <ul>${t.items.map(a=>this.bookingRow(a))}</ul>`)}
            <p class="total"><span>${C("expenses.sum")}</span><span class="num">${V.money(r.reduce((t,a)=>t+a.amount,0))}</span></p>`:e.length?this.empty(!0):i`<p class="empty soft">${C("booking.none")}</p>`}
    </section>`}bookingRow(C){let{t:V,format:L}=this,e=this.categoryName(C.category_id);return i`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"booking",entry:C}}>
        <span class="row__title">${e}</span><span class="row__amount num">${L.money(C.amount)}</span>
        <span class="meta soft small">${this.person(C.person_id)}<span>${V(`kind.${C.kind}`)}</span>${C.place?i`<span>${C.place}</span>`:p}${C.note?i`<span>${C.note}</span>`:p}</span>
      </button>
      <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${V("booking.delete")}: ${e} ${L.money(C.amount)}`}
        @click=${()=>this.store.remove("variable_expenses",C,V("booking.deleted",{text:`${e} · ${L.money(C.amount)}`}))}>${Z(A2)}</button>
    </li>`}empty(C){return i`<p class="empty soft">${this.t(C?"expenses.no_match":"expenses.empty")}</p>`}sheet(C){let{t:V,open:L}=this;if(!L)return p;let e=L.sheet==="remove"?V("contract.remove_title",{name:L.entry.description}):L.sheet==="booking"?V(L.entry?"booking.edit":"booking.new"):V(L.entry?"contract.edit":C==="monthly_expenses"?"contract.new_monthly":"contract.new_periodic");return i`<fb-sheet .heading=${e} .closeLabel=${V("common.close")} @closed=${()=>this.open=void 0}>
      ${L.sheet==="contract"?i`<fb-contract-form .type=${C} .entry=${L.entry} .store=${this.store} .t=${V} .format=${this.format}
            @done=${this.closeSheet} @remove=${()=>this.open={sheet:"remove",entry:L.entry}}></fb-contract-form>`:L.sheet==="booking"?i`<fb-booking-form .entry=${L.entry} .store=${this.store} .t=${V} .format=${this.format} @done=${this.closeSheet}></fb-booking-form>`:this.removal(C,L.entry)}
    </fb-sheet>`}removal(C,V){let{t:L,store:e,format:r}=this,t=async()=>{let{created_at:A,...o}=V,m=h=>C==="periodic_expenses"?e.save(C,{...o,valid_until:h}):e.save(C,{...o,valid_until:h}),v={text:L("contract.ended",{name:V.description}),undo:()=>m(V.valid_until)};await e.attempt(()=>m(X1(e.month)),v)&&this.closeSheet()},a=async()=>{let A=L("booking.deleted",{text:V.description});await e.remove(C,V,A)&&this.closeSheet()},d=a1(V,e.month)==="active"&&(!V.valid_until||V.valid_until>X1(e.month));return i`
      ${d?i`<div class="choice">
            <button type="button" class="btn btn--primary" @click=${t}>${L("contract.end",{month:r.month(e.month)})}</button>
            <p class="soft">${L("contract.end_help")}</p>
          </div>`:p}
      <div class="choice">
        <button type="button" class="btn btn--danger" @click=${a}>${L("contract.delete")}</button>
        <p class="soft">${L("contract.delete_help")}</p>
      </div>
    `}render(){let{t:C}=this,V=this.store.data.household.variable_enabled,L=this.segment==="variable_expenses"&&!V?"monthly_expenses":this.segment;return i`<div class="stack">
      <div class="segments" role="group" aria-label=${C("expenses.segments")}>
        ${Object.keys(J2).filter(e=>V||e!=="variable_expenses").map(e=>i`<button type="button" aria-pressed=${e===L?"true":"false"}
              @click=${()=>{this.segment=e,e!=="periodic_expenses"&&this.sort==="due"&&(this.sort="description")}}>${C(J2[e])}</button>`)}
      </div>
      <div>${this.tools(L)}</div>
      ${L==="variable_expenses"?this.bookingList():this.contractList(L)}
      ${this.sheet(L==="variable_expenses"?"monthly_expenses":L)}
    </div>`}};E.styles=[c,x`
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
    `],l([s()],E.prototype,"segment",2),l([s()],E.prototype,"filter",2),l([s()],E.prototype,"sort",2),l([s()],E.prototype,"open",2);var B5={"tab.overview":"Übersicht","tab.data":"Daten","nav.label":"Bereiche","tab.expenses":"Ausgaben","tab.income":"Einnahmen","common.close":"Schließen","common.cancel":"Abbrechen","common.save":"Speichern","common.undo":"Rückgängig","common.all":"Alle","common.per_month":"{amount} / Monat","kind.shared":"Gemeinsam","kind.own":"Eigene","field.amount":"Betrag","field.date":"Datum","field.category":"Kategorie","field.place":"Wo","field.place_example":"Ort …","field.note":"Notiz","field.payer":"Wer hat bezahlt?","field.contract_payer":"Wer zahlt?","field.kind":"Typ","field.description":"Bezeichnung","field.interval":"Turnus","field.due_date":"Fällig am","field.valid_from":"Läuft seit","field.valid_until":"Läuft bis","field.notice_period":"Kündigungsfrist","field.renewal":"Verlängert sich am","field.none":"nicht hinterlegt","interval.1":"Monatlich","interval.2":"Zweimonatlich","interval.3":"Vierteljährlich","interval.6":"Halbjährlich","interval.12":"Jährlich","interval.24":"Zweijährlich","interval.n":"Alle {n} Monate","notice.days":"{n} Tage","booking.new":"Neue Buchung","booking.edit":"Buchung bearbeiten","booking.book":"Buchen","booking.book_more":"Buchen und weitere","booking.booked":"Gebucht: {text}","booking.deleted":"Gelöscht: {text}","booking.delete":"Löschen","booking.progress":"{name}: {amount} im {month}","booking.average":"Ø {amount}","booking.none":"Für diesen Monat ist noch nichts gebucht.","expenses.monthly":"Monatlich","expenses.periodic":"Periodisch","expenses.variable":"Variabel","expenses.segments":"Art der Ausgaben","expenses.search":"Suchen …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Zeitraum","expenses.active":"Laufend","expenses.ended":"Beendet","expenses.planned":"Künftig","expenses.sort":"Sortieren","expenses.reset":"Zurücksetzen","expenses.sum_month":"Summe je Monat","expenses.sum":"Summe","expenses.empty":"Hier ist noch nichts erfasst.","expenses.no_match":"Kein Eintrag passt zur Auswahl.","contract.new_monthly":"Neue monatliche Ausgabe","contract.new_periodic":"Neue periodische Ausgabe","contract.new":"Neu","contract.edit":"Ausgabe bearbeiten","contract.due":"fällig am {date}","contract.until":"läuft bis {date}","contract.from":"ab {date}","contract.cancel_by":"kündbar bis {date}","contract.validity_help":"Leer heißt unbegrenzt. „Läuft bis“ beendet einen gekündigten Vertrag, ohne dass vergangene Monate sich ändern.","contract.provision":"Rückstellung: {amount} pro Monat","contract.deadline":"Verlängert sich am {renewal}, Kündigung also bis {deadline}.","contract.no_renewal":"Für die Erinnerung fehlt noch der Verlängerungstermin.","contract.period_wrong":"Das Ende liegt vor dem Beginn.","contract.remove":"Beenden oder löschen …","contract.remove_title":"„{name}“ entfernen","contract.end":"Zum Ende {month} beenden","contract.end_help":"Zählt danach nicht mehr mit, bleibt aber in allen früheren Monaten erhalten. Meist die richtige Wahl.","contract.delete":"Endgültig löschen","contract.delete_help":"Verschwindet auch rückwirkend, vergangene Monate rechnen sich neu. Nur für Tippfehler und Doppeltes.","contract.ended":"Beendet: {name}","income.title":"Einnahmen {month}","income.year":"Übersicht {year}","income.carry":"Auf alle folgenden Monate {year} übertragen","income.carried":"Auf die folgenden Monate übertragen.","income.copy_text":"Für {year} ist noch nichts erfasst.","income.copy":"Werte aus {year} übernehmen","income.copied":"Werte übernommen.","income.help":"Beträge werden gespeichert, sobald du das Feld verlässt.","income.month":"Monat","income.no_categories":"Es gibt noch keine Einnahmen-Kategorie.","settle.mark":"Als erledigt vermerken","settle.unmark":"Vermerk lösen","settle.running":"Der Monat läuft noch, der Betrag kann sich ändern.","common.loading":"Budget wird geladen …","common.error":"Das hat nicht geklappt: {message}","common.retry":"Neu laden","common.total":"Gesamt","denied.title":"Kein Zugriff","denied.text":"Dieses Konto ist für das Budget nicht freigegeben. Freigeben kann es ein Administrator unter Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren.","setup.title":"Budget einrichten","setup.text":"Übernimm deine Sicherung aus der Haushaltsrechnung oder beginne neu.","setup.fresh":"Neu beginnen","setup.fresh_text":"Wer teilt sich die Kosten? Die üblichen Kategorien sind schon dabei.","setup.person":"Person {n}","setup.add_person":"Weitere Person","setup.start":"Budget anlegen","import.title":"Sicherung übernehmen","import.text":"In der Haushaltsrechnung: Einstellungen → Sichern und wiederherstellen → als JSON herunterladen.","import.choose":"Datei auswählen","import.unreadable":"Die Datei ist keine JSON-Datei.","import.too_big":"Die Datei ist zu groß.","import.found":"Gefunden in {file}","import.period":"Zeitraum: {from} bis {to}","import.replace_warning":"Die vorhandenen Daten werden vollständig ersetzt. Speichere sie vorher, wenn du sie noch brauchst.","import.confirm":"Übernehmen","import.confirm_replace":"Vorhandene Daten ersetzen","import.cancel":"Abbrechen","import.done":"Die Sicherung ist übernommen.","export.title":"Daten speichern","export.text":"Alles als JSON-Datei. Sie lässt sich hier wieder einlesen und enthält eure Finanzdaten im Klartext.","export.button":"Herunterladen","data.stored":"Gespeichert","count.people":"Personen","count.expense_categories":"Kategorien","count.income_categories":"Einnahmen-Kategorien","count.monthly_expenses":"Monatliche Ausgaben","count.periodic_expenses":"Periodische Ausgaben","count.variable_expenses":"Variable Ausgaben","count.income":"Einnahmen","count.monthly_settlements":"Monatsabschlüsse","month.previous":"Voriger Monat","month.next":"Nächster Monat","month.today":"Zum laufenden Monat","settle.title":"Ausgleich","settle.pays":"{from} überweist an {to}","settle.even":"Alles ausgeglichen","settle.no_income":"Für diesen Monat sind keine Einnahmen erfasst. Ohne sie lässt sich der Ausgleich nicht berechnen.","settle.base_load":"Fixe Ausgaben","settle.consumption":"Variable Ausgaben","settle.done":"Abgerechnet am {date}: {amount}","settle.done_undated":"Abgerechnet: {amount}","settle.changed":"Seither hat sich der Betrag geändert.","settle.open":"Noch nicht abgerechnet","coming.deadlines":"Kündigungsfrist läuft ab","coming.until":"bis {date}","coming.payments":"In den nächsten zwei Wochen fällig","table.title":"Einnahmen & Ausgaben","table.position":"Position","table.income":"Einnahmen","table.share":"Anteil am Einkommen","table.own_fixed":"Eigene, monatlich","table.own_periodic":"Eigene, periodisch","table.own_variable":"Eigene, variabel","table.shared_fixed":"Gemeinsame, monatlich","table.shared_periodic":"Gemeinsame, periodisch","table.shared_variable":"Gemeinsame, variabel","table.balance_base":"Ausgleich fixe Ausgaben","table.balance_variable":"Ausgleich variable Ausgaben","table.savings":"Sparen","table.expenses":"Summe Ausgaben","table.budget":"Verbleibendes Budget"},P5={"tab.overview":"Overview","tab.data":"Data","nav.label":"Sections","tab.expenses":"Expenses","tab.income":"Income","common.close":"Close","common.cancel":"Cancel","common.save":"Save","common.undo":"Undo","common.all":"All","common.per_month":"{amount} / month","kind.shared":"Shared","kind.own":"Own","field.amount":"Amount","field.date":"Date","field.category":"Category","field.place":"Where","field.place_example":"Place …","field.note":"Note","field.payer":"Who paid?","field.contract_payer":"Who pays?","field.kind":"Type","field.description":"Description","field.interval":"Interval","field.due_date":"Due on","field.valid_from":"Runs since","field.valid_until":"Runs until","field.notice_period":"Notice period","field.renewal":"Renews on","field.none":"not set","interval.1":"Monthly","interval.2":"Every two months","interval.3":"Quarterly","interval.6":"Half-yearly","interval.12":"Yearly","interval.24":"Every two years","interval.n":"Every {n} months","notice.days":"{n} days","booking.new":"New entry","booking.edit":"Edit entry","booking.book":"Add","booking.book_more":"Add and continue","booking.booked":"Added: {text}","booking.deleted":"Deleted: {text}","booking.delete":"Delete","booking.progress":"{name}: {amount} in {month}","booking.average":"avg. {amount}","booking.none":"Nothing has been added for this month yet.","expenses.monthly":"Monthly","expenses.periodic":"Periodic","expenses.variable":"Variable","expenses.segments":"Type of expenses","expenses.search":"Search …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Period","expenses.active":"Running","expenses.ended":"Ended","expenses.planned":"Planned","expenses.sort":"Sort by","expenses.reset":"Reset","expenses.sum_month":"Total per month","expenses.sum":"Total","expenses.empty":"Nothing here yet.","expenses.no_match":"No entry matches.","contract.new_monthly":"New monthly expense","contract.new_periodic":"New periodic expense","contract.new":"New","contract.edit":"Edit expense","contract.due":"due on {date}","contract.until":"runs until {date}","contract.from":"from {date}","contract.cancel_by":"cancel by {date}","contract.validity_help":"Empty means unlimited. “Runs until” ends a cancelled contract without changing past months.","contract.provision":"Set aside: {amount} per month","contract.deadline":"Renews on {renewal}, so cancel by {deadline}.","contract.no_renewal":"The reminder still needs the renewal date.","contract.period_wrong":"The end is before the start.","contract.remove":"End or delete …","contract.remove_title":"Remove “{name}”","contract.end":"End after {month}","contract.end_help":"No longer counts afterwards but stays in all earlier months. Usually the right choice.","contract.delete":"Delete permanently","contract.delete_help":"Disappears from past months too, which changes their results. Only for typos and duplicates.","contract.ended":"Ended: {name}","income.title":"Income in {month}","income.year":"Overview {year}","income.carry":"Copy to all following months of {year}","income.carried":"Copied to the following months.","income.copy_text":"Nothing has been entered for {year} yet.","income.copy":"Take over the values of {year}","income.copied":"Values taken over.","income.help":"Amounts are saved when you leave the field.","income.month":"Month","income.no_categories":"There is no income category yet.","settle.mark":"Mark as settled","settle.unmark":"Remove mark","settle.running":"The month is still running, the amount may change.","common.loading":"Loading the budget …","common.error":"That didn’t work: {message}","common.retry":"Reload","common.total":"Total","denied.title":"No access","denied.text":"This account may not see the budget. An administrator can allow it under Settings → Devices & services → Familienbudget → Configure.","setup.title":"Set up the budget","setup.text":"Take over your backup from Haushaltsrechnung or start fresh.","setup.fresh":"Start fresh","setup.fresh_text":"Who shares the costs? The usual categories are included.","setup.person":"Person {n}","setup.add_person":"Add person","setup.start":"Create budget","import.title":"Take over a backup","import.text":"In Haushaltsrechnung: Settings → Back up and restore → download as JSON.","import.choose":"Choose file","import.unreadable":"This is not a JSON file.","import.too_big":"The file is too large.","import.found":"Found in {file}","import.period":"Period: {from} to {to}","import.replace_warning":"The existing data will be replaced completely. Save it first if you still need it.","import.confirm":"Take over","import.confirm_replace":"Replace existing data","import.cancel":"Cancel","import.done":"The backup has been taken over.","export.title":"Save data","export.text":"Everything as a JSON file. It can be read in here again and contains your finances in plain text.","export.button":"Download","data.stored":"Stored","count.people":"People","count.expense_categories":"Categories","count.income_categories":"Income categories","count.monthly_expenses":"Monthly expenses","count.periodic_expenses":"Periodic expenses","count.variable_expenses":"Variable expenses","count.income":"Income entries","count.monthly_settlements":"Monthly settlements","month.previous":"Previous month","month.next":"Next month","month.today":"Go to the current month","settle.title":"Settlement","settle.pays":"{from} pays {to}","settle.even":"All settled","settle.no_income":"There is no income for this month. The settlement cannot be calculated without it.","settle.base_load":"Fixed expenses","settle.consumption":"Variable expenses","settle.done":"Settled on {date}: {amount}","settle.done_undated":"Settled: {amount}","settle.changed":"The amount has changed since.","settle.open":"Not settled yet","coming.deadlines":"Cancellation deadline coming up","coming.until":"by {date}","coming.payments":"Due within the next two weeks","table.title":"Income & expenses","table.position":"Item","table.income":"Income","table.share":"Share of income","table.own_fixed":"Own, monthly","table.own_periodic":"Own, periodic","table.own_variable":"Own, variable","table.shared_fixed":"Shared, monthly","table.shared_periodic":"Shared, periodic","table.shared_variable":"Shared, variable","table.balance_base":"Settlement of fixed expenses","table.balance_variable":"Settlement of variable expenses","table.savings":"Savings","table.expenses":"Total expenses","table.budget":"Remaining budget"};function v2(M){let H=M.startsWith("de")?B5:P5;return(C,V)=>{let L=H[C];return V?L.replace(/\{(\w+)\}/g,(e,r)=>String(V[r]??"")):L}}var T5=1500,F5=7e3,R5=(M,{collection:H,upsert:C,delete:V})=>{let L=new Map(M[H].map(e=>[e.id,e]));for(let e of V)L.delete(e);for(let e of C)L.set(e.id,e);return{...M,[H]:[...L.values()]}},L5=(M,H)=>!!M&&typeof M=="object"&&H in M,H1=M=>L5(M,"message")&&typeof M.message=="string"&&M.message?M.message:String(M),$1=class{constructor(){this.denied=!1;this.month=w(new Date);this.hosts=new Set}attach(H){this.hosts.add(H)}detach(H){this.hosts.delete(H)}notify(){for(let H of this.hosts)H.requestUpdate()}showMonth(H){this.month=H,this.notify()}tell(H){clearTimeout(this.noticeTimer),this.notice=H,H&&(this.noticeTimer=setTimeout(()=>this.tell(),F5)),this.notify()}async attempt(H,C){try{await H()}catch(V){return this.tell({text:H1(V),error:!0}),!1}return C&&this.tell(C),!0}connect(H){if(this.hass=H,this.unsubscribe||this.denied)return;let C=H.connection.subscribeMessage(V=>this.handle(V),{type:"family_budget/subscribe"});this.unsubscribe=C,C.catch(V=>{if(this.unsubscribe!==C)return;this.unsubscribe=void 0;let L=L5(V,"code")?V.code:void 0;L==="unauthorized"?this.deny():L==="not_loaded"?this.reconnect():this.fatal=H1(V),this.notify()})}disconnect(){clearTimeout(this.retry);let H=this.unsubscribe;this.unsubscribe=void 0,H?.then(C=>C()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),T5)}deny(){this.denied=!0,this.data=void 0}handle(H){H.type==="snapshot"?(this.data=H.data,this.fatal=void 0):H.type==="change"?this.data&&(this.data=R5(this.data,H)):H.type==="denied"?(this.disconnect(),this.deny()):this.reconnect(),this.notify()}call(H,C){return this.hass.callWS({type:`family_budget/${H}`,...C})}start(H){return this.call("start",{people:H})}checkBackup(H){return this.call("import",{backup:H,dry_run:!0})}importBackup(H,C){return this.call("import",{backup:H,replace:C})}save(H,C){return this.call("save",{collection:H,item:C})}remove(H,C,V){return this.attempt(()=>this.call("delete",{collection:H,item_id:C.id}),{text:V,undo:()=>this.call("save",{collection:H,item:C,restore:!0})})}discard(H,C){return this.call("delete",{collection:H,item_id:C})}setIncome(H){return this.call("income",{entries:H})}settle(H,C,V,L,e){return this.call("settle",{month:`${H}-01`,part:C,amount:V,payer_id:L,recipient_id:e})}unsettle(H,C){return this.call("unsettle",{month:`${H}-01`,part:C})}};var M5=x`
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
`;var x2={overview:"uebersicht",expenses:"ausgaben",income:"einnahmen",data:"daten"},E5={overview:l2,expenses:n2,income:e2,data:a2},D5=800,e5=Object.keys(x2),k=class extends b{constructor(){super(...arguments);this.narrow=!1;this.localTab="overview";this.wide=!1;this.booking=!1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=D5);this.store=new $1;this.locale="";this.t=v2("de");this.format=J1("de","EUR")}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(!C.has("hass")||!this.hass)return;let V=this.hass.locale?.language??this.hass.language??"de",L=this.hass.config?.currency??"EUR";this.locale!==V+L&&(this.locale=V+L,this.t=v2(V),this.format=J1(V,L)),this.isConnected&&this.store.connect(this.hass)}updated(){let{notice:C}=this.store;if(C===this.shownNotice)return;this.shownNotice=C;let V=this.renderRoot.querySelector(".notice");V?.matches(":popover-open")&&V.hidePopover(),V?.showPopover()}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0];return e5.find(V=>x2[V]===C)??"overview"}go(C){this.localTab=C,this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${x2[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}view(C){let{store:V,t:L,format:e}=this;return C==="data"?i`<fb-data-view .store=${V} .t=${L} .format=${e}></fb-data-view>`:i`<fb-month-nav .store=${V} .t=${L} .format=${e}></fb-month-nav>
      ${C==="expenses"?i`<fb-expenses-view .store=${V} .t=${L} .format=${e}></fb-expenses-view>`:C==="income"?i`<fb-income-view .store=${V} .t=${L} .format=${e}></fb-income-view>`:i`<fb-overview-view .store=${V} .t=${L} .format=${e}></fb-overview-view>`}`}content(){let{t:C,store:V}=this;return V.denied?i`<div class="message">${Z(m2)}<h1>${C("denied.title")}</h1><p class="soft">${C("denied.text")}</p></div>`:V.fatal?i`<div class="message"><p>${C("common.error",{message:V.fatal})}</p>
        <button type="button" class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button></div>`:V.data?V.data.people.length?this.view(this.tab):i`<fb-setup-view .store=${V} .t=${C} .format=${this.format}></fb-setup-view>`:i`<div class="message" role="status">${C("common.loading")}</div>`}tabs(C){let V=this.tab;return e5.map(L=>i`<button type="button" aria-current=${L===V?"page":"false"} @click=${()=>this.go(L)}>
        ${C?Z(E5[L]):p}<span>${this.t(`tab.${L}`)}</span>
      </button>`)}noticeBar(){let{notice:C}=this.store;if(!C)return p;let V=()=>{this.store.tell(),this.store.attempt(C.undo)};return i`<div popover="manual" class="notice ${C.error?"notice--error":""}" role=${C.error?"alert":"status"}>
      <span>${C.text}</span>
      ${C.undo?i`<button type="button" class="undo" @click=${V}>${this.t("common.undo")}</button>`:p}
      <button type="button" aria-label=${this.t("common.close")} @click=${()=>this.store.tell()}>${Z(d1)}</button>
    </div>`}bookingSheet(){if(!this.booking)return p;let{store:C,t:V,format:L}=this;return i`<fb-sheet class="quick" .heading=${V("booking.new")} .closeLabel=${V("common.close")} @closed=${()=>this.booking=!1}>
      <fb-booking-form .store=${C} .t=${V} .format=${L}
        @done=${()=>this.renderRoot.querySelector("fb-sheet.quick")?.close()}></fb-booking-form>
    </fb-sheet>`}render(){let{store:C,t:V}=this,L=!!C.data?.people.length,e=!L||this.tab==="data"||this.tab==="expenses";return i`
      <div class="topbar">
        ${this.narrow?i`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:p}
        <h1>${C.data?.household.name??"Budget"}</h1>
        ${L&&this.wide?i`<nav class="tabs" aria-label=${V("nav.label")}>${this.tabs(!1)}</nav>`:p}
        ${L&&C.data.household.variable_enabled?i`<button type="button" class="icon-btn add" aria-label=${V("booking.new")} @click=${()=>this.booking=!0}>${Z(j)}</button>`:p}
      </div>
      <main class=${e?"slim":""}>${this.content()}</main>
      ${L&&!this.wide?i`<nav class="tabbar" aria-label=${V("nav.label")}>${this.tabs(!0)}</nav>`:p}
      ${L?this.bookingSheet():p}${this.noticeBar()}
    `}};k.styles=[M5,c,x`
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
        align-items: center;
        gap: var(--sp-2);
        width: max-content;
        margin: 0;
        border: 0;
        max-width: calc(100vw - 32px);
        padding: var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-4);
        transform: translateX(-50%);
        border-radius: var(--r-field);
        background: var(--ink);
        color: var(--surface);
        box-shadow: 0 4px 16px rgb(0 0 0 / 0.3);
      }
      .notice:popover-open { display: flex; }
      .notice button { flex: none; min-height: 40px; padding: 0 var(--sp-3); border: 0; background: none; font-weight: 600; cursor: pointer; }
      .notice button svg { display: block; width: 20px; height: 20px; }
      .notice .undo { text-decoration: underline; text-underline-offset: 3px; }
      .notice--error { background: var(--danger); color: #fff; }
      main { max-width: 1200px; min-height: calc(100vh - 130px); margin: 0 auto; padding: var(--sp-4) var(--sp-4) var(--sp-7); }
      fb-month-nav { margin-bottom: var(--sp-4); }
      main.slim { max-width: 760px; }
      .message { display: grid; justify-items: center; align-content: center; gap: var(--sp-4); min-height: 60vh; text-align: center; }
      .message svg { width: 48px; height: 48px; color: var(--ink-soft); }
    `],l([S({attribute:!1})],k.prototype,"hass",2),l([S({type:Boolean})],k.prototype,"narrow",2),l([S({attribute:!1})],k.prototype,"route",2),l([S({attribute:!1})],k.prototype,"panel",2),l([s()],k.prototype,"localTab",2),l([s()],k.prototype,"wide",2),l([s()],k.prototype,"booking",2);var $5=38e5,B=class extends u{constructor(){super(...arguments);this.replace=!1;this.error="";this.busy=!1;this.done=!1;this.onFile=C=>{let V=C.target,L=V.files?.[0];V.value="",L&&(this.found=void 0,this.run(async()=>{let e;try{e=JSON.parse(await L.text())}catch{throw new Error(this.t("import.unreadable"))}if(new TextEncoder().encode(JSON.stringify(e)).length>$5)throw new Error(this.t("import.too_big"));this.found={file:L.name,backup:e,summary:await this.store.checkBackup(e)}}))};this.confirm=()=>{let{backup:C}=this.found;this.run(async()=>{await this.store.importBackup(C,this.replace),this.found=void 0,this.done=!0})}}async run(C){this.busy=!0,this.error="",this.done=!1;try{await C()}catch(V){this.error=H1(V)}this.busy=!1}render(){let C=this.t;return i`<section class="card">
      <h2>${C("import.title")}</h2>
      <p class="soft">${C("import.text")}</p>
      ${this.found?this.preview(this.found):i`<label class="btn file">
            ${Z(p2)}${C("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error?i`<p class="error-text" role="alert">${this.error}</p>`:p}
      ${this.done?i`<p role="status">${C("import.done")}</p>`:p}
    </section>`}preview({file:C,summary:V}){let L=this.t,{first_month:e,last_month:r}=V;return i`
      <h3>${L("import.found",{file:C})}</h3>
      <dl class="counts">
        ${Object.entries(V.counts).map(([t,a])=>i`<dt>${L(`count.${t}`)}${t==="people"?i` <span class="soft">(${V.people.join(", ")})</span>`:p}</dt>
            <dd class="num">${a}</dd>`)}
      </dl>
      ${e&&r?i`<p class="soft">${L("import.period",{from:this.format.month(e),to:this.format.month(r)})}</p>`:p}
      ${this.replace?i`<p class="error-text">${L("import.replace_warning")}</p>`:p}
      <div class="btn-row">
        <button type="button" class="btn ${this.replace?"btn--danger":"btn--primary"}" ?disabled=${this.busy} @click=${this.confirm}>
          ${L(this.replace?"import.confirm_replace":"import.confirm")}
        </button>
        <button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.found=void 0}>${L("import.cancel")}</button>
      </div>
    `}};B.styles=[c,x`
      .file { position: relative; align-self: flex-start; }
      .file input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
    `],l([S({type:Boolean})],B.prototype,"replace",2),l([s()],B.prototype,"found",2),l([s()],B.prototype,"error",2),l([s()],B.prototype,"busy",2),l([s()],B.prototype,"done",2);var X={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},r5=M=>(...H)=>({_$litDirective$:M,values:H}),_1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,V){this._$Ct=H,this._$AM=C,this._$Ci=V}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var{I:L7}=$2;var t5=M=>M.strings===void 0;var _5={},i5=(M,H=_5)=>M._$AH=H;var o5=r5(class extends _1{constructor(M){if(super(M),M.type!==X.PROPERTY&&M.type!==X.ATTRIBUTE&&M.type!==X.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!t5(M))throw Error("`live` bindings can only contain a single expression")}render(M){return M}update(M,[H]){if(H===g||H===p)return H;let C=M.element,V=M.name;if(M.type===X.PROPERTY){if(H===C[V])return g}else if(M.type===X.BOOLEAN_ATTRIBUTE){if(!!H===C.hasAttribute(V))return g}else if(M.type===X.ATTRIBUTE&&C.getAttribute(V)===H+"")return g;return i5(M),H}});var n1=(M,H,C,V)=>M.find(L=>L.person_id===H&&L.category_id===C&&L.month.startsWith(V))?.amount??0,s2=(M,H,C)=>C.flatMap(V=>M.people.flatMap(L=>M.income_categories.map(e=>({person_id:L.id,category_id:e.id,month:`${V}-01`,amount:n1(M.income,L.id,e.id,H)}))));var l1=class extends u{save(H,C){let{store:V}=this,L=H.map(e=>({...e,amount:n1(V.data.income,e.person_id,e.category_id,e.month.slice(0,7))}));V.attempt(()=>V.setIncome(H),C?{text:C,undo:()=>V.setIncome(L)}:void 0)}onChange(H,C,V){let L=H.target,e=D(L.value);L.value=this.format.decimal(e);let{month:r,data:t}=this.store;e!==n1(t.income,C,V,r)&&this.save([{person_id:C,category_id:V,month:`${r}-01`,amount:e}])}monthCard(H,C){let{t:V,format:L,store:e}=this,r=e.data,t=Array.from({length:11-C},(d,A)=>o1(H,C+1+A)),a=r.income.some(d=>d.month.startsWith(e.month));return i`<section class="card">
      <h2>${V("income.title",{month:L.month(e.month)})}</h2>
      ${r.people.map(d=>i`<div class="group">
          <h3><span class="person" style="--person:${D1(d.color)}">${d.name}</span></h3>
          ${r.income_categories.map(A=>i`<label class="line"><span>${A.name}</span>
              <input class="input input--amount" inputmode="decimal" autocomplete="off" aria-label=${`${A.name}, ${d.name}`}
                .value=${o5(L.decimal(n1(r.income,d.id,A.id,e.month)))}
                @focus=${o=>o.target.select()}
                @keydown=${o=>o.key==="Enter"&&o.target.blur()}
                @change=${o=>this.onChange(o,d.id,A.id)} />
            </label>`)}
        </div>`)}
      <p class="soft small">${V("income.help")}</p>
      ${t.length&&a?i`<button type="button" class="btn" @click=${()=>this.save(s2(r,e.month,t),V("income.carried"))}>
            ${V("income.carry",{year:H})}</button>`:p}
    </section>`}yearCard(H){let{t:C,format:V,store:L}=this,e=L.data,r=Array.from({length:12},(m,v)=>o1(H,v)),t=new Map;for(let m of e.income){let v=`${m.month.slice(0,7)} ${m.person_id}`;t.set(v,(t.get(v)??0)+m.amount)}let a=(m,v)=>t.get(`${m} ${v}`)??0,d=(m,v=e.people.map(h=>h.id))=>m.reduce((h,Y)=>h+v.reduce((s1,Z1)=>s1+a(Y,Z1),0),0),A=!d(r),o=e.income.some(m=>m.month.startsWith(`${H-1}`)&&m.amount);return i`<section class="card">
      <h2>${C("income.year",{year:H})}</h2>
      ${A&&o?i`<p>${C("income.copy_text",{year:H})}</p>
            <button type="button" class="btn"
              @click=${()=>this.save(r.flatMap((m,v)=>s2(e,o1(H-1,v),[m])),C("income.copied"))}>
              ${C("income.copy",{year:H-1})}</button>`:p}
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${C("income.month")}</th>${e.people.map(m=>i`<th scope="col">${m.name}</th>`)}<th scope="col">${C("common.total")}</th></tr></thead>
        <tbody>${r.map(m=>i`<tr aria-current=${m===L.month?"true":"false"}>
            <th scope="row"><button type="button" aria-label=${V.month(m)} @click=${()=>L.showMonth(m)}>${V.shortMonth(m)}</button></th>
            ${e.people.map(v=>i`<td class="num">${V.money(a(m,v.id))}</td>`)}<td class="num">${V.money(d([m]))}</td>
          </tr>`)}</tbody>
        <tfoot><tr><th scope="row">${C("common.total")}</th>${e.people.map(m=>i`<td class="num">${V.money(d(r,[m.id]))}</td>`)}<td class="num">${V.money(d(r))}</td></tr></tfoot>
      </table></div>
    </section>`}render(){if(!this.store.data.income_categories.length)return i`<p class="card soft">${this.t("income.no_categories")}</p>`;let{year:H,month:C}=y(`${this.store.month}-01`);return i`<div class="grid">${this.monthCard(H,C)}${this.yearCard(H)}</div>`}};l1.styles=[c,x`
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
    `];var v1=class extends u{step(H){this.store.showMonth(T1(this.store.month,H))}render(){let H=this.t;return i`
      <button type="button" class="icon-btn" aria-label=${H("month.previous")} @click=${()=>this.step(-1)}>${Z(t2)}</button>
      <button type="button" class="name" title=${H("month.today")} aria-live="polite" @click=${()=>this.store.showMonth(w(new Date))}>
        ${this.format.month(this.store.month)}
      </button>
      <button type="button" class="icon-btn" aria-label=${H("month.next")} @click=${()=>this.step(1)}>${Z(i2)}</button>
    `}};v1.styles=[c,x`
      :host { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
    `];var x1=class extends u{get month(){return this.store.month}render(){let H=this.store.data,C=z2(H,this.month),V=new Date;return i`<div class="grid">
        <div class="stack">${this.settlement(H,C)}${this.comingUp(H,V)}</div>
        ${this.table(H,C)}
      </div>`}settlement(H,C){let V=this.t,L=H.household.variable_enabled,e=H2(H.people,K2(C.baseLoad.balance,C.consumption.balance)),r=C.baseLoad.total+C.consumption.total<.005;return i`<section class="card">
      <h2>${V("settle.title")}</h2>
      ${!C.totalIncome&&!r?i`<p class="soft">${V("settle.no_income")}</p>`:i`
            ${e.length?e.map(t=>i`<div>
                    <p class="transfer__amount num">${this.format.money(t.amount)}</p>
                    <p>${V("settle.pays",{from:t.from.name,to:t.to.name})}</p>
                  </div>`):i`<p class="even">${Z(r2)}${V("settle.even")}</p>`}
            ${this.settlePart(H,"base_load",C.baseLoad.balance)}
            ${L?this.settlePart(H,"consumption",C.consumption.balance):p}
          `}
    </section>`}settlePart(H,C,V){let L=this.t,e=H2(H.people,V),r=H.monthly_settlements.find(A=>A.part===C&&A.month.slice(0,7)===this.month),t=r&&this.format.money(r.amount),a=e.reduce((A,o)=>A+o.amount,0),d=r&&e.length===1&&r.payer_id!==null&&r.payer_id!==e[0].from.id;return i`<div class="part">
      <h3>${L(`settle.${C}`)}</h3>
      ${e.length?e.map(A=>i`<p class="line"><span class="who">${A.from.name} ${Z(L2)} ${A.to.name}</span>
              <span class="num">${this.format.money(A.amount)}</span></p>`):i`<p>${L("settle.even")}</p>`}
      <p class="soft small">
        ${r?r.settled_at?L("settle.done",{date:this.format.day(new Date(r.settled_at)),amount:t}):L("settle.done_undated",{amount:t}):L(C==="consumption"&&this.month===w(new Date)?"settle.running":"settle.open")}
        ${r&&(d||Math.abs(r.amount-a)>.005)?i`<strong>${L("settle.changed")}</strong>`:p}
      </p>
      <button type="button" class="btn btn--small" @click=${()=>this.toggle(C,e,!!r)}>
        ${L(r?"settle.unmark":"settle.mark")}
      </button>
    </div>`}toggle(H,C,V){let{store:L,month:e}=this,r=C.length===1?C[0]:void 0,t=Math.round(C.reduce((a,d)=>a+d.amount,0)*100)/100;L.attempt(()=>V?L.unsettle(e,H):L.settle(e,H,t,r?.from.id??null,r?.to.id??null))}comingUp(H,C){let V=this.t,L=j2(H,C),e=q2(H,C);return!L.length&&!e.length?p:i`<section class="card">
      ${L.length?i`<div class="coming">${Z(o2)}
            <div>
              <h3>${V("coming.deadlines")}</h3>
              ${L.map(r=>i`<p class="line"><span>${r.expense.description}</span>
                  <span class="num ${N2(r.deadline,C)<=7?"minus":"soft"}">${V("coming.until",{date:this.format.day(r.deadline)})}</span></p>`)}
            </div>
          </div>`:p}
      ${e.length?i`<div class="coming">${Z(M2)}
            <div>
              <h3>${V("coming.payments")}</h3>
              ${e.map(r=>i`<p class="line"><span>${r.expense.description} <span class="soft small">${this.format.day(r.date)}</span></span>
                  <span class="num">${this.format.money(r.expense.amount)}</span></p>`)}
            </div>
          </div>`:p}
    </section>`}table(H,C){let V=this.t,L=H.people,e=[["table.own_fixed",C.ownFixed],["table.own_periodic",C.ownPeriodic],["table.own_variable",C.ownVariable],["table.shared_fixed",C.sharedFixed],["table.shared_periodic",C.sharedPeriodic],["table.shared_variable",C.sharedVariable],["table.balance_base",C.baseLoad.balance],["table.balance_variable",C.consumption.balance],["table.savings",C.savings]],r=(a,d)=>i`<td class="num ${d&&a<-.005?"minus":""}">${this.format.money(a)}</td>`,t=(a,d,A=!1)=>i`<tr class=${A?"sum":""}>
      <th scope="row">${V(a)}</th>
      ${L.map(o=>r(d[o.id],A))}${r(E1(d),A)}
    </tr>`;return i`<section class="card">
      <h2>${V("table.title")}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${V("table.position")}</th>
            ${L.map(a=>i`<th scope="col">${a.name}</th>`)}<th scope="col">${V("common.total")}</th></tr></thead>
          <tbody>
            ${t("table.income",C.income,!0)}
            <tr><th scope="row">${V("table.share")}</th>
              ${L.map(a=>i`<td class="num">${this.format.percent(C.share[a.id])}</td>`)}<td></td></tr>
            ${e.filter(([,a])=>L.some(d=>Math.abs(a[d.id])>.005)).map(([a,d])=>t(a,d))}
            ${t("table.expenses",C.expenses,!0)}
            ${t("table.budget",C.budget,!0)}
          </tbody>
        </table>
      </div>
    </section>`}};x1.styles=[c,x`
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
    `];var N5=10,$=class extends u{constructor(){super(...arguments);this.names=["",""];this.error="";this.busy=!1;this.submit=async C=>{C.preventDefault(),this.busy=!0,this.error="";try{await this.store.start(this.names.map(V=>V.trim()).filter(Boolean))}catch(V){this.error=H1(V)}this.busy=!1}}render(){let C=this.t;return i`<div class="stack">
      <h1>${C("setup.title")}</h1>
      <p class="soft">${C("setup.text")}</p>
      <fb-import-card .store=${this.store} .t=${C} .format=${this.format}></fb-import-card>
      <section class="card">
        <h2>${C("setup.fresh")}</h2>
        <p class="soft">${C("setup.fresh_text")}</p>
        <form @submit=${this.submit}>
          ${this.names.map((V,L)=>i`<label class="field">${C("setup.person",{n:L+1})}
              <input class="input" maxlength="80" autocomplete="off" .value=${V}
                @input=${e=>this.names=this.names.with(L,e.target.value)} />
            </label>`)}
          <button type="button" class="btn" ?disabled=${this.names.length>=N5} @click=${()=>this.names=[...this.names,""]}>
            ${Z(j)}${C("setup.add_person")}
          </button>
          ${this.error?i`<p class="error-text" role="alert">${this.error}</p>`:p}
          <button class="btn btn--primary" ?disabled=${this.busy||!this.names.some(V=>V.trim())}>${C("setup.start")}</button>
        </form>
      </section>
    </div>`}};$.styles=[c,x`form { display: contents; } .btn { align-self: flex-start; }`],l([s()],$.prototype,"names",2),l([s()],$.prototype,"error",2),l([s()],$.prototype,"busy",2);var _=class extends b{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return i`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${Z(d1)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};_.styles=[c,x`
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
    `],l([S()],_.prototype,"heading",2),l([S({attribute:"close-label"})],_.prototype,"closeLabel",2),l([P1("dialog")],_.prototype,"dialog",2);f("fb-sheet",_);f("fb-month-nav",v1);f("fb-booking-form",F);f("fb-contract-form",R);f("fb-expenses-view",E);f("fb-income-view",l1);f("fb-import-card",B);f("fb-setup-view",$);f("fb-overview-view",x1);f("fb-data-view",p1);f("family-budget-panel",k);console.info("Familienbudget 0.2.0");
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
