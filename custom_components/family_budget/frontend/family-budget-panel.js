/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var O3=Object.defineProperty;var b3=Object.getOwnPropertyDescriptor;var l=(M,V,C,H)=>{for(var L=H>1?void 0:H?b3(V,C):V,e=M.length-1,r;e>=0;e--)(r=M[e])&&(L=(H?r(V,C,L):r(L))||L);return H&&L&&O3(V,C,L),L};var P=(M,V)=>{customElements.get(M)||customElements.define(M,V)};var V2=globalThis,L2=V2.ShadowRoot&&(V2.ShadyCSS===void 0||V2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,b2=Symbol(),h5=new WeakMap,R1=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==b2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(L2&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=h5.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&h5.set(C,V))}return V}toString(){return this.cssText}},f5=M=>new R1(typeof M=="string"?M:M+"",void 0,b2),c=(M,...V)=>{let C=M.length===1?M[0]:V.reduce((H,L,e)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[e+1],M[0]);return new R1(C,M,b2)},g5=(M,V)=>{if(L2)M.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),L=V2.litNonce;L!==void 0&&H.setAttribute("nonce",L),H.textContent=C.cssText,M.appendChild(H)}},y2=L2?M=>M:M=>M instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return f5(C)})(M):M;var{is:y3,defineProperty:k3,getOwnPropertyDescriptor:w3,getOwnPropertyNames:B3,getOwnPropertySymbols:P3,getPrototypeOf:$3}=Object,e2=globalThis,O5=e2.trustedTypes,T3=O5?O5.emptyScript:"",R3=e2.reactiveElementPolyfillSupport,F1=(M,V)=>M,_1={toAttribute(M,V){switch(V){case Boolean:M=M?T3:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,V){let C=M;switch(V){case Boolean:C=M!==null;break;case Number:C=M===null?null:Number(M);break;case Object:case Array:try{C=JSON.parse(M)}catch{C=null}}return C}},M2=(M,V)=>!y3(M,V),b5={attribute:!0,type:String,converter:_1,reflect:!1,useDefault:!1,hasChanged:M2};Symbol.metadata??=Symbol("metadata"),e2.litPropertyMetadata??=new WeakMap;var r1=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=b5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),L=this.getPropertyDescriptor(V,H,C);L!==void 0&&k3(this.prototype,V,L)}}static getPropertyDescriptor(V,C,H){let{get:L,set:e}=w3(this.prototype,V)??{get(){return this[C]},set(r){this[C]=r}};return{get:L,set(r){let t=L?.call(this);e?.call(this,r),this.requestUpdate(V,t,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??b5}static _$Ei(){if(this.hasOwnProperty(F1("elementProperties")))return;let V=$3(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(F1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(F1("properties"))){let C=this.properties,H=[...B3(C),...P3(C)];for(let L of H)this.createProperty(L,C[L])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,L]of C)this.elementProperties.set(H,L)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let L=this._$Eu(C,H);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let L of H)C.unshift(y2(L))}else V!==void 0&&C.push(y2(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return g5(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),L=this.constructor._$Eu(V,H);if(L!==void 0&&H.reflect===!0){let e=(H.converter?.toAttribute!==void 0?H.converter:_1).toAttribute(C,H.type);this._$Em=V,e==null?this.removeAttribute(L):this.setAttribute(L,e),this._$Em=null}}_$AK(V,C){let H=this.constructor,L=H._$Eh.get(V);if(L!==void 0&&this._$Em!==L){let e=H.getPropertyOptions(L),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:_1;this._$Em=L;let t=r.fromAttribute(C,e.type);this[L]=t??this._$Ej?.get(L)??t,this._$Em=null}}requestUpdate(V,C,H,L=!1,e){if(V!==void 0){let r=this.constructor;if(L===!1&&(e=this[V]),H??=r.getPropertyOptions(V),!((H.hasChanged??M2)(e,C)||H.useDefault&&H.reflect&&e===this._$Ej?.get(V)&&!this.hasAttribute(r._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:L,wrapped:e},r){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,r??C??this[V]),e!==!0||r!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),L===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,e]of this._$Ep)this[L]=e;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[L,e]of H){let{wrapped:r}=e,t=this[L];r!==!0||this._$AL.has(L)||t===void 0||this.C(L,void 0,e,t)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};r1.elementStyles=[],r1.shadowRootOptions={mode:"open"},r1[F1("elementProperties")]=new Map,r1[F1("finalized")]=new Map,R3?.({ReactiveElement:r1}),(e2.reactiveElementVersions??=[]).push("2.1.2");var w2=globalThis,y5=M=>M,r2=w2.trustedTypes,k5=r2?r2.createPolicy("lit-html",{createHTML:M=>M}):void 0,B2="$lit$",t1=`lit$${Math.random().toFixed(9).slice(2)}$`,P2="?"+t1,F3=`<${P2}>`,s1=document,D1=()=>s1.createComment(""),N1=M=>M===null||typeof M!="object"&&typeof M!="function",$2=Array.isArray,R5=M=>$2(M)||typeof M?.[Symbol.iterator]=="function",k2=`[ 	
\f\r]`,E1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,w5=/-->/g,B5=/>/g,m1=RegExp(`>|${k2}(?:([^\\s"'>=/]+)(${k2}*=${k2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),P5=/'/g,$5=/"/g,F5=/^(?:script|style|textarea|title)$/i,T2=M=>(V,...C)=>({_$litType$:M,strings:V,values:C}),o=T2(1),C1=T2(2),h0=T2(3),Q=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),T5=new WeakMap,l1=s1.createTreeWalker(s1,129);function _5(M,V){if(!$2(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return k5!==void 0?k5.createHTML(V):V}var E5=(M,V)=>{let C=M.length-1,H=[],L,e=V===2?"<svg>":V===3?"<math>":"",r=E1;for(let t=0;t<C;t++){let a=M[t],A,d,i=-1,m=0;for(;m<a.length&&(r.lastIndex=m,d=r.exec(a),d!==null);)m=r.lastIndex,r===E1?d[1]==="!--"?r=w5:d[1]!==void 0?r=B5:d[2]!==void 0?(F5.test(d[2])&&(L=RegExp("</"+d[2],"g")),r=m1):d[3]!==void 0&&(r=m1):r===m1?d[0]===">"?(r=L??E1,i=-1):d[1]===void 0?i=-2:(i=r.lastIndex-d[2].length,A=d[1],r=d[3]===void 0?m1:d[3]==='"'?$5:P5):r===$5||r===P5?r=m1:r===w5||r===B5?r=E1:(r=m1,L=void 0);let n=r===m1&&M[t+1].startsWith("/>")?" ":"";e+=r===E1?a+F3:i>=0?(H.push(A),a.slice(0,i)+B2+a.slice(i)+t1+n):a+t1+(i===-2?t:n)}return[_5(M,e+(M[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},I1=class M{constructor({strings:V,_$litType$:C},H){let L;this.parts=[];let e=0,r=0,t=V.length-1,a=this.parts,[A,d]=E5(V,C);if(this.el=M.createElement(A,H),l1.currentNode=this.el.content,C===2||C===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(L=l1.nextNode())!==null&&a.length<t;){if(L.nodeType===1){if(L.hasAttributes())for(let i of L.getAttributeNames())if(i.endsWith(B2)){let m=d[r++],n=L.getAttribute(i).split(t1),v=/([.?@])?(.*)/.exec(m);a.push({type:1,index:e,name:v[2],strings:n,ctor:v[1]==="."?i2:v[1]==="?"?o2:v[1]==="@"?a2:x1}),L.removeAttribute(i)}else i.startsWith(t1)&&(a.push({type:6,index:e}),L.removeAttribute(i));if(F5.test(L.tagName)){let i=L.textContent.split(t1),m=i.length-1;if(m>0){L.textContent=r2?r2.emptyScript:"";for(let n=0;n<m;n++)L.append(i[n],D1()),l1.nextNode(),a.push({type:2,index:++e});L.append(i[m],D1())}}}else if(L.nodeType===8)if(L.data===P2)a.push({type:2,index:e});else{let i=-1;for(;(i=L.data.indexOf(t1,i+1))!==-1;)a.push({type:7,index:e}),i+=t1.length-1}e++}}static createElement(V,C){let H=s1.createElement("template");return H.innerHTML=V,H}};function v1(M,V,C=M,H){if(V===Q)return V;let L=H!==void 0?C._$Co?.[H]:C._$Cl,e=N1(V)?void 0:V._$litDirective$;return L?.constructor!==e&&(L?._$AO?.(!1),e===void 0?L=void 0:(L=new e(M),L._$AT(M,C,H)),H!==void 0?(C._$Co??=[])[H]=L:C._$Cl=L),L!==void 0&&(V=v1(M,L._$AS(M,V.values),L,H)),V}var t2=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,L=(V?.creationScope??s1).importNode(C,!0);l1.currentNode=L;let e=l1.nextNode(),r=0,t=0,a=H[0];for(;a!==void 0;){if(r===a.index){let A;a.type===2?A=new O1(e,e.nextSibling,this,V):a.type===1?A=new a.ctor(e,a.name,a.strings,this,V):a.type===6&&(A=new A2(e,this,V)),this._$AV.push(A),a=H[++t]}r!==a?.index&&(e=l1.nextNode(),r++)}return l1.currentNode=s1,L}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},O1=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,L){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=v1(this,V,C),N1(V)?V===p||V==null||V===""?(this._$AH!==p&&this._$AR(),this._$AH=p):V!==this._$AH&&V!==Q&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):R5(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==p&&N1(this._$AH)?this._$AA.nextSibling.data=V:this.T(s1.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,L=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=I1.createElement(_5(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===L)this._$AH.p(C);else{let e=new t2(L,this),r=e.u(this.options);e.p(C),this.T(r),this._$AH=e}}_$AC(V){let C=T5.get(V.strings);return C===void 0&&T5.set(V.strings,C=new I1(V)),C}k(V){$2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,L=0;for(let e of V)L===C.length?C.push(H=new M(this.O(D1()),this.O(D1()),this,this.options)):H=C[L],H._$AI(e),L++;L<C.length&&(this._$AR(H&&H._$AB.nextSibling,L),C.length=L)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=y5(V).nextSibling;y5(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},x1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,L,e){this.type=1,this._$AH=p,this._$AN=void 0,this.element=V,this.name=C,this._$AM=L,this.options=e,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=p}_$AI(V,C=this,H,L){let e=this.strings,r=!1;if(e===void 0)V=v1(this,V,C,0),r=!N1(V)||V!==this._$AH&&V!==Q,r&&(this._$AH=V);else{let t=V,a,A;for(V=e[0],a=0;a<e.length-1;a++)A=v1(this,t[H+a],C,a),A===Q&&(A=this._$AH[a]),r||=!N1(A)||A!==this._$AH[a],A===p?V=p:V!==p&&(V+=(A??"")+e[a+1]),this._$AH[a]=A}r&&!L&&this.j(V)}j(V){V===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},i2=class extends x1{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===p?void 0:V}},o2=class extends x1{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==p)}},a2=class extends x1{constructor(V,C,H,L,e){super(V,C,H,L,e),this.type=5}_$AI(V,C=this){if((V=v1(this,V,C,0)??p)===Q)return;let H=this._$AH,L=V===p&&H!==p||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,e=V!==p&&(H===p||L);L&&this.element.removeEventListener(this.name,this,H),e&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},A2=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){v1(this,V)}},D5={M:B2,P:t1,A:P2,C:1,L:E5,R:t2,D:R5,V:v1,I:O1,H:x1,N:o2,U:a2,B:i2,F:A2},_3=w2.litHtmlPolyfillSupport;_3?.(I1,O1),(w2.litHtmlVersions??=[]).push("3.3.3");var N5=(M,V,C)=>{let H=C?.renderBefore??V,L=H._$litPart$;if(L===void 0){let e=C?.renderBefore??null;H._$litPart$=L=new O1(V.insertBefore(D1(),e),e,void 0,C??{})}return L._$AI(M),L};var R2=globalThis,E=class extends r1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=N5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Q}};E._$litElement$=!0,E.finalized=!0,R2.litElementHydrateSupport?.({LitElement:E});var E3=R2.litElementPolyfillSupport;E3?.({LitElement:E});(R2.litElementVersions??=[]).push("4.2.2");var D3={attribute:!0,type:String,converter:_1,reflect:!1,hasChanged:M2},N3=(M=D3,V,C)=>{let{kind:H,metadata:L}=C,e=globalThis.litPropertyMetadata.get(L);if(e===void 0&&globalThis.litPropertyMetadata.set(L,e=new Map),H==="setter"&&((M=Object.create(M)).wrapped=!0),e.set(C.name,M),H==="accessor"){let{name:r}=C;return{set(t){let a=V.get.call(this);V.set.call(this,t),this.requestUpdate(r,a,M,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,M,t),t}}}if(H==="setter"){let{name:r}=C;return function(t){let a=this[r];V.call(this,t),this.requestUpdate(r,a,M,!0,t)}}throw Error("Unsupported decorator location: "+H)};function u(M){return(V,C)=>typeof C=="object"?N3(M,V,C):((H,L,e)=>{let r=L.hasOwnProperty(e);return L.constructor.createProperty(e,H),r?Object.getOwnPropertyDescriptor(L,e):void 0})(M,V,C)}function x(M){return u({...M,state:!0,attribute:!1})}var c1=(M,V,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof V!="object"&&Object.defineProperty(M,V,C),C);function n1(M,V){return(C,H,L)=>{let e=r=>r.renderRoot?.querySelector(M)??null;if(V){let{get:r,set:t}=typeof H=="object"?C:L??(()=>{let a=Symbol();return{get(){return this[a]},set(A){this[a]=A}}})();return c1(C,H,{get(){let a=r.call(this);return a===void 0&&(a=e(this),(a!==null||this.hasUpdated)&&t.call(this,a)),a}})}return c1(C,H,{get(){return e(this)}})}}var T=M=>({year:+M.slice(0,4),month:+M.slice(5,7)-1,day:+M.slice(8,10)}),I3=(M,V)=>new Date(M,V+1,0).getDate(),W1=(M,V)=>{let C=M.year*12+M.month+V,H=Math.floor(C/12),L=C-H*12;return new Date(H,L,Math.min(M.day,I3(H,L)))},u1=(M,V)=>`${M}-${String(V+1).padStart(2,"0")}`,y=M=>u1(M.getFullYear(),M.getMonth()),D=M=>`${y(M)}-${String(M.getDate()).padStart(2,"0")}`,U1=M=>{let{year:V,month:C}=T(`${M}-01`);return D(new Date(V,C+1,0))},R=M=>W1(T(M),0),B=(M,V)=>{let{year:C,month:H}=T(`${M}-01`);return y(new Date(C,H+V,1))},b1=M=>new Date(M.getFullYear(),M.getMonth(),M.getDate()),I5=(M,V)=>Math.round((b1(M).getTime()-b1(V).getTime())/864e5);var n2=(M,V)=>V.date.localeCompare(M.date)||(V.created_at??"").localeCompare(M.created_at??""),W5=M=>{let V=new Map;for(let C of M)V.set(C,(V.get(C)??0)+1);return V},W3=120,F2=(M,V)=>{let C=W5([...V].sort(n2).slice(0,W3).map(H=>H.category_id));return[...M].sort((H,L)=>(C.get(L.id)??0)-(C.get(H.id)??0)||H.name.localeCompare(L.name))},U5=M=>[...W5(M.flatMap(V=>V.place??[]))].sort((V,C)=>C[1]-V[1]).map(([V])=>V),z5=(M,V,C)=>{let H=e=>M.reduce((r,t)=>t.category_id===V&&t.date.slice(0,7)===e?r+t.amount:r,0),L=[1,2,3].map(e=>H(B(C,-e))).filter(e=>e>0);return{spent:H(C),average:L.length?L.reduce((e,r)=>e+r,0)/L.length:0}},G5=M=>{let V=new Map;for(let C of[...M].sort(n2))V.set(C.date,[...V.get(C.date)??[],C]);return[...V].map(([C,H])=>({date:C,items:H,sum:H.reduce((L,e)=>L+e.amount,0)}))};function _2(M,V){let C=new Intl.NumberFormat(M,{style:"currency",currency:V}),H=new Intl.NumberFormat(M,{style:"percent",maximumFractionDigits:1}),L=new Intl.NumberFormat(M,{minimumFractionDigits:2,maximumFractionDigits:2}),e=new Intl.NumberFormat(M,{minimumFractionDigits:2,maximumFractionDigits:3}),r=new Intl.NumberFormat(M,{maximumFractionDigits:1}),t=new Intl.DateTimeFormat(M,{month:"short"}),a=new Intl.DateTimeFormat(M,{weekday:"short",day:"numeric",month:"long"}),A=new Intl.DateTimeFormat(M,{month:"long",year:"numeric"}),d=new Intl.DateTimeFormat(M,{day:"2-digit",month:"2-digit",year:"numeric"});return{money:i=>C.format(Math.abs(i)<.005?0:i),percent:i=>H.format(i),decimal:i=>L.format(i),plain:i=>e.format(i),axis:(i,m)=>m>=1e4&&i?`${r.format(i/1e3)}k`:r.format(i),month:i=>A.format(R(`${i}-01`)),shortMonth:i=>t.format(R(`${i}-01`)),weekday:i=>a.format(i),day:i=>d.format(i)}}var w=M=>{let V=M.replace(/[^0-9.,]/g,""),C=/^(.*)[.,](\d{1,2})$/.exec(V);return+`${(C?C[1]:V).replace(/[.,]/g,"")||0}.${C?C[2]:0}`},E2=M=>Number.parseFloat(M.replace(",","."));var O=(M,V)=>M.changes.findLast(C=>C.from.slice(0,7)<=V)?.amount??M.amount,D2=(M,V)=>M.changes.findLast(C=>C.from.slice(0,7)<=V)?.from.slice(0,7)??null,N2=({amount:M,changes:V})=>({amount:M,changes:V.filter((C,H)=>C.amount!==(H?V[H-1].amount:M))}),z1=(M,V,C)=>{let H=M.changes.filter(L=>L.from.slice(0,7)!==V);return N2({amount:M.amount,changes:[...H,{from:`${V}-01`,amount:C}].sort((L,e)=>L.from.localeCompare(e.from))})},I2=(M,V,C)=>{let H=D2(M,V);return N2(H===null?{amount:C,changes:M.changes}:{amount:M.amount,changes:M.changes.map(L=>L.from.slice(0,7)===H?{...L,amount:C}:L)})},Q5=(M,V,C)=>z1(I2(M,B(V,-1),C),V,O(M,V)),K5=(M,V)=>N2({amount:M.amount,changes:M.changes.filter(C=>C.from!==V)});var i1=(M,V)=>(!M.valid_from||M.valid_from.slice(0,7)<=V)&&(!M.valid_until||M.valid_until.slice(0,7)>=V),o1=(M,V)=>M.specials.reduce((C,H)=>H.date.slice(0,7)===V?C+H.amount:C,0),k1=(M,V)=>i1(M,V)?"active":M.valid_from&&M.valid_from.slice(0,7)>V?"planned":"ended",W2=(M,V)=>{let C=T(M.due_date),H=T(`${V}-01`);return((H.year-C.year)*12+H.month-C.month)%M.interval_months===0},a1=(M,V)=>{let C=T(M.due_date),H=b1(V),L=(H.getFullYear()-C.year)*12+H.getMonth()-C.month,e=Math.floor(L/M.interval_months);for(;W1(C,e*M.interval_months)<H;)e++;return W1(C,e*M.interval_months)},G1=(M,V)=>{if(!M.notice_period_days)return null;let C;if(M.renewal_date){let L=W1(T(M.renewal_date),0);C=L>=b1(V)?L:a1({due_date:M.renewal_date,interval_months:12},V)}else if(M.interval_months&&M.due_date)C=a1({due_date:M.due_date,interval_months:M.interval_months},V);else return null;if(M.valid_until&&R(M.valid_until)<=C)return null;let H=new Date(C);return H.setDate(H.getDate()-M.notice_period_days),{deadline:H,renewal:C}},y1=M=>Object.values(M).reduce((V,C)=>V+C,0);function d2(M,V){let{people:C,household:H}=M,L=new Set(M.expense_categories.filter(s=>s.is_savings).map(s=>s.id)),e=()=>Object.fromEntries(C.map(s=>[s.id,0])),r=s=>Object.fromEntries(C.map($=>[$.id,s($.id)])),t=e(),a=e(),A=e(),d={own:e(),shared:e()},i={own:e(),shared:e()},m={own:e(),shared:e()},n=(s,$,I)=>{(L.has($.category_id)?a:s[$.kind])[$.person_id]+=I};for(let s of M.income)s.month.slice(0,7)===V&&(t[s.person_id]+=s.amount);for(let s of M.monthly_expenses)n(d,s,(i1(s,V)?O(s,V):0)+o1(s,V));for(let s of M.periodic_expenses){if(n(i,s,o1(s,V)),!i1(s,V))continue;let $=O(s,V),I=$/s.interval_months;A[s.person_id]+=I,n(i,s,H.mode==="accrual"?I:W2(s,V)?$:0)}if(H.variable_enabled)for(let s of M.variable_expenses)s.date.slice(0,7)===V&&n(m,s,s.amount);let v=y1(t),k=r(s=>v?t[s]/v:0),_=s=>{let $=y1(s),I=r(W=>v?$*k[W]:s[W]);return{actual:s,target:I,total:$,balance:r(W=>I[W]-s[W])}},S=_(r(s=>d.shared[s]+i.shared[s])),N=_(m.shared),g=r(s=>d.own[s]+i.own[s]+m.own[s]+a[s]+S.target[s]+N.target[s]);return{income:t,share:k,totalIncome:v,ownFixed:d.own,ownPeriodic:i.own,ownVariable:m.own,sharedFixed:d.shared,sharedPeriodic:i.shared,sharedVariable:m.shared,savings:a,provision:A,baseLoad:S,consumption:N,expenses:g,budget:r(s=>t[s]-g[s])}}function U2(M,V){let C=M.map(t=>({person:t,cents:Math.round(V[t.id]*100)})),H=C.filter(t=>t.cents>0).sort((t,a)=>a.cents-t.cents),L=C.filter(t=>t.cents<0).sort((t,a)=>t.cents-a.cents),e=[],r=0;for(let t of H)for(;t.cents>0&&r<L.length;){let a=L[r],A=Math.min(t.cents,-a.cents);e.push({from:t.person,to:a.person,amount:A/100}),t.cents-=A,a.cents+=A,a.cents===0&&r++}return e}var q5=(M,V)=>Object.fromEntries(Object.keys(M).map(C=>[C,M[C]+V[C]])),j5=(M,V,C=14)=>M.periodic_expenses.map(H=>({expense:H,date:a1(H,V)})).map(H=>({...H,amount:O(H.expense,y(H.date))})).filter(({expense:H,date:L})=>i1(H,y(L))).filter(({date:H})=>H<=new Date(V.getFullYear(),V.getMonth(),V.getDate()+C)).sort((H,L)=>H.date.getTime()-L.date.getTime()),X5=(M,V,C=60)=>{let H=b1(V),L=new Date(H.getFullYear(),H.getMonth(),H.getDate()+C);return[...M.monthly_expenses,...M.periodic_expenses].flatMap(e=>{let r=G1(e,V);return r&&r.deadline>=H&&r.deadline<=L?[{expense:e,...r}]:[]}).sort((e,r)=>e.deadline.getTime()-r.deadline.getTime())};var Q1=(M,V,C,H)=>{let L=[],e=(r,t,a,A=null)=>{C.type&&C.type!==r||C.person&&t.person_id!==C.person||C.kind&&t.kind!==C.kind||a&&L.push({type:r,category_id:t.category_id,person_id:t.person_id,amount:a,place:A})};for(let r of M.monthly_expenses)e("monthly",r,(i1(r,V)?O(r,V):0)+o1(r,V));for(let r of M.periodic_expenses)e("periodic",r,o1(r,V)),i1(r,V)&&e("periodic",r,H==="accrual"?O(r,V)/r.interval_months:W2(r,V)?O(r,V):0);if(M.household.variable_enabled)for(let r of M.variable_expenses)r.date.slice(0,7)===V&&e("variable",r,r.amount,r.place);return L},Y5=(M,V,C)=>{let H=new Map;for(let L of M){let e=V(L),r=H.get(e)??{id:e,name:C(e),total:0,people:{}};r.total+=L.amount,r.people[L.person_id]=(r.people[L.person_id]??0)+L.amount,H.set(e,r)}return[...H.values()].filter(L=>L.total>.004).sort((L,e)=>e.total-L.total||L.name.localeCompare(e.name))},J5=(M,V)=>{let C=new Map;for(let H of Q1(M,V,{type:"",person:"",kind:""},"accrual"))C.set(H.category_id,(C.get(H.category_id)??0)+H.amount);return C},C3=(M,V,C)=>{let H=new Map(M.expense_categories.map(t=>[t.id,t.name])),L=Q1(M,V,C,"accrual"),e=[1,2,3].flatMap(t=>Q1(M,B(V,-t),C,"accrual")),r=(t,a,A)=>t.reduce((d,i)=>i.category_id===a&&(!A||i.type===A)?d+i.amount:d,0);return Y5(L,t=>t.category_id,t=>H.get(t)??"—").map(t=>({...t,average:r(e,t.id)/3,mainType:["monthly","periodic","variable"].reduce((a,A)=>r(L,t.id,A)>r(L,t.id,a)?A:a)}))},z2=10,H3=(M,V,C,H,L)=>{let e=Q1(M,V,C,"accrual").filter(a=>a.type==="variable"),r=Y5(e,a=>a.place??"",a=>a||H);if(r.length<=z2+1)return r;let t={id:"\0others",name:L,total:0,people:{}};for(let a of r.slice(z2)){t.total+=a.total;for(let[A,d]of Object.entries(a.people))t.people[A]=(t.people[A]??0)+d}return[...r.slice(0,z2),t]},G2=["monthly","periodic","variable","savings"],V3=(M,V,C)=>{let H=new Set(M.expense_categories.filter(e=>e.is_savings).map(e=>e.id)),L=!!(C.type||C.person||C.kind);return Array.from({length:12},(e,r)=>{let t=u1(V,r),a={key:t,income:L?null:y1(d2(M,t).income),monthly:0,periodic:0,variable:0,savings:0};for(let A of Q1(M,t,C,M.household.mode))a[H.has(A.category_id)?"savings":A.type]+=A.amount;return a})},p2=M=>G2.reduce((V,C)=>V+M[C],0),m2=(M,V=4)=>{if(M<=0)return[0];let C=M/V,H=10**Math.floor(Math.log10(C)),L=[1,2,2.5,5,10].map(e=>e*H).find(e=>e>=C);return Array.from({length:Math.ceil(M/L-1e-9)+1},(e,r)=>r*L)};var l2=(M,V)=>{let C=J5(M,V);return M.expense_categories.flatMap(H=>{let{limit:L}=H;if(!L)return[];let e=C.get(H.id)??0;return[{category:H,limit:L,spent:e,left:L-e}]}).sort((H,L)=>H.left/H.limit-L.left/L.limit||H.category.name.localeCompare(L.category.name))},L3=(M,V)=>M===y(V)?T(U1(M)).day-V.getDate()+1:null;var Z=c`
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
`;var s2=c`
  .limit { display: grid; gap: 2px; }
  .limit__line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--sp-3); }
  .limit__left { font-weight: 600; }
  .limit__left--over { color: var(--danger); }
  .limit__bar { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
  .limit__bar i { display: block; height: 100%; border-radius: 4px; background: var(--accent); }
  .limit__bar i.over { background: var(--danger); }
`,v2=(M,V,C,H=null)=>{let L=M.left<-.005;return o`<div class="limit">
    <p class="limit__line"><span>${M.category.name}</span>
      <span class="limit__left num ${L?"limit__left--over":""}">${V(L?"limit.over":"limit.left",{amount:C.money(Math.abs(M.left))})}</span></p>
    <div class="limit__bar"><i class=${L?"over":""} style="width:${Math.max(0,Math.min(100,M.spent/M.limit*100))}%"></i></div>
    <p class="limit__line soft small"><span class="num">${V("limit.of",{spent:C.money(M.spent),limit:C.money(M.limit)})}</span>${H??""}</p>
  </div>`};var h=class extends E{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}shouldUpdate(){return!!this.store.data}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};l([u({attribute:!1})],h.prototype,"store",2),l([u({attribute:!1})],h.prototype,"t",2),l([u({attribute:!1})],h.prototype,"format",2);var Q2=8,e3="family_budget.payer",U3=()=>{try{return localStorage.getItem(e3)}catch{return null}},z3=M=>{try{localStorage.setItem(e3,M)}catch{}},H1=class extends h{constructor(){super(...arguments);this.compact=!1;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.data,H=D(new Date),{month:L}=this.store,e=C.people.find(r=>r.id===U3())??C.people[0];this.draft=this.entry?{...this.entry,amount:this.format.decimal(this.entry.amount)}:{amount:"",date:this.compact?"":H.startsWith(L)?H:`${L}-01`,category_id:F2(C.expense_categories,C.variable_expenses)[0]?.id??"",person_id:e.id,kind:"shared",place:null,note:null}}firstUpdated(){this.compact||this.amountInput.focus()}willUpdate(C){let{people:H,expense_categories:L}=this.store.data;H.some(e=>e.id===this.draft.person_id)||this.set({person_id:H[0].id}),L.some(e=>e.id===this.draft.category_id)||this.set({category_id:L[0]?.id??""})}get date(){return this.draft.date||D(new Date)}set(C){this.draft={...this.draft,...C}}async submit(C){let{store:H,draft:L,format:e,t:r}=this,t=w(L.amount),a=this.compact?this.date:L.date;if(!t||!a){t||this.amountInput.focus();return}this.busy=!0;let A,d=await H.attempt(async()=>{A=await H.save("variable_expenses",{...L,date:a,amount:t})});if(this.busy=!1,!!d){if(!this.entry){z3(L.person_id);let i=H.data?.expense_categories.find(m=>m.id===L.category_id)?.name??"";H.tell({text:r("booking.booked",{text:`${i} · ${e.money(t)}`}),undo:()=>H.discard("variable_expenses",A.id)})}H.showMonth(a.slice(0,7)),this.compact?this.set({amount:"",note:null,place:null,date:""}):C?(this.set({amount:"",note:null}),await this.updateComplete,this.amountInput.focus()):this.dispatchEvent(new CustomEvent("done"))}}progress(){let{draft:C,format:H,t:L}=this;if(this.entry)return p;let e=this.date.slice(0,7),r=l2(this.store.data,e).find(d=>d.category.id===C.category_id);if(r){let d=w(C.amount);if(this.compact&&!d)return p;let i=r.left-d,m=d?o`<strong class="num ${i<-.005?"limit__left--over":""}">${L(i<-.005?"limit.after_over":"limit.after",{amount:H.money(Math.abs(i))})}</strong>`:p;return v2(r,L,H,m)}let{spent:t,average:a}=z5(this.store.data.variable_expenses,C.category_id,e);if(!t&&!a)return p;let A=this.store.data.expense_categories.find(d=>d.id===C.category_id)?.name??"";return o`<div class="group small">
      <p class="total soft"><span>${L("booking.progress",{name:A,amount:H.money(t),month:H.month(e)})}</span>
        ${a?o`<span class="num">${L("booking.average",{amount:H.money(a)})}</span>`:p}</p>
      ${a?o`<div class="bar"><i class=${t>a?"over":""} style="width:${Math.min(100,t/a*100)}%"></i></div>`:p}
    </div>`}render(){let{t:C,draft:H}=this,L=this.store.data,e=F2(L.expense_categories,L.variable_expenses),r=e.filter((i,m)=>m<Q2||i.id===H.category_id),t=U5(L.variable_expenses),a=(i,m,n)=>o`<button type="button" class="chip" aria-pressed=${m?"true":"false"} @click=${n}>${i}</button>`,A=i=>i.target.value,d=o`<div class="group" role="group" aria-labelledby="l-kind">
        <span class="label" id="l-kind">${C("field.kind")}</span>
        <div class="chips">${["shared","own"].map(i=>a(C(`kind.${i}`),i===H.kind,()=>this.set({kind:i})))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-place">
        <span class="label" id="l-place">${C("field.place")}</span>
        ${t.length?o`<div class="chips">${t.slice(0,Q2).map(i=>a(i,i===H.place,()=>this.set({place:i===H.place?null:i})))}</div>`:p}
        <input class="input" maxlength="200" list="places" autocomplete="off" aria-labelledby="l-place" placeholder=${C("field.place_example")}
          .value=${H.place??""} @input=${i=>this.set({place:A(i)})} />
        <datalist id="places">${t.map(i=>o`<option value=${i}></option>`)}</datalist>
      </div>
      <div class="fields">
        <label class="field">${C("field.date")}
          <input class="input" type="date" required .value=${this.compact?this.date:H.date} @input=${i=>this.set({date:A(i)})} />
        </label>
        <label class="field">${C("field.note")}
          <input class="input" maxlength="200" autocomplete="off" .value=${H.note??""} @input=${i=>this.set({note:A(i)})} />
        </label>
      </div>`;return o`<form @submit=${i=>(i.preventDefault(),void this.submit(!1))}>
      <label class="field">${C("field.amount")}
        <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${this.format.decimal(0)}
          .value=${H.amount} @input=${i=>this.set({amount:A(i)})} />
      </label>
      <div class="group" role="group" aria-labelledby="l-category">
        <span class="label" id="l-category">${C("field.category")}</span>
        <div class="chips">${r.map(i=>a(i.name,i.id===H.category_id,()=>this.set({category_id:i.id})))}</div>
        ${e.length>Q2?o`<select class="input" aria-label=${C("field.category")} @change=${i=>this.set({category_id:A(i)})}>
              ${[...e].sort((i,m)=>i.name.localeCompare(m.name)).map(i=>o`<option value=${i.id} .selected=${i.id===H.category_id}>${i.name}</option>`)}
            </select>`:p}
      </div>
      ${this.progress()}
      <div class="group" role="group" aria-labelledby="l-payer">
        <span class="label" id="l-payer">${C("field.payer")}</span>
        <div class="chips">${L.people.map(i=>a(i.name,i.id===H.person_id,()=>this.set({person_id:i.id})))}</div>
      </div>
      ${this.compact?o`<details><summary>${C("booking.more")}</summary><div class="stack">${d}</div></details>`:d}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${C(this.entry?"common.save":"booking.book")}</button>
        ${this.entry||this.compact?p:o`<button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.submit(!0)}>${C("booking.book_more")}</button>`}
      </div>
    </form>`}};H1.styles=[Z,s2,c`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      #amount { min-height: 60px; font-size: 1.75rem; font-weight: 600; }
      summary { width: fit-content; padding: var(--sp-1) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .stack { padding-top: var(--sp-3); }
      .bar { position: relative; height: 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
      .bar i { display: block; height: 100%; background: var(--accent); }
      .bar i.over { background: var(--danger); }
    `],l([u({attribute:!1})],H1.prototype,"entry",2),l([u({type:Boolean})],H1.prototype,"compact",2),l([x()],H1.prototype,"draft",2),l([x()],H1.prototype,"busy",2),l([n1("#amount")],H1.prototype,"amountInput",2);var Z1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},M3=M=>(...V)=>({_$litDirective$:M,values:V}),x2=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,H){this._$Ct=V,this._$AM=C,this._$Ci=H}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var{I:K7}=D5;var r3=M=>M.strings===void 0;var G3={},t3=(M,V=G3)=>M._$AH=V;var K=M3(class extends x2{constructor(M){if(super(M),M.type!==Z1.PROPERTY&&M.type!==Z1.ATTRIBUTE&&M.type!==Z1.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!r3(M))throw Error("`live` bindings can only contain a single expression")}render(M){return M}update(M,[V]){if(V===Q||V===p)return V;let C=M.element,H=M.name;if(M.type===Z1.PROPERTY){if(V===C[H])return Q}else if(M.type===Z1.BOOLEAN_ATTRIBUTE){if(!!V===C.hasAttribute(H))return Q}else if(M.type===Z1.ATTRIBUTE&&C.getAttribute(H)===V+"")return Q;return t3(M),V}});var K2="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var q2="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var j2="M15 15V17H18V20H20V17H23V15H20V12H18V15M14.97 11.61C14.85 10.28 13.59 8.97 12 9C10.3 9.03 9 10.3 9 12C9 13.7 10.3 14.94 12 15C12.38 15 12.77 14.92 13.14 14.77C13.41 13.67 13.86 12.63 14.97 11.61M13 16H7C7 14.9 6.11 14 5 14V10C6.11 10 7 9.11 7 8H17C17 9.11 17.9 10 19 10V10.06C19.67 10.06 20.34 10.18 21 10.4V6H3V18H13.32C13.1 17.33 13 16.66 13 16Z";var X2="M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z";var Y2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var J2="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var C5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var K1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var c2="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var H5="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z";var A1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var V5="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var L5="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13.5,16V19H10.5V16H8L12,12L16,16H13.5M13,9V3.5L18.5,9H13Z";var e5="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var Y="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var M5="M3,22L4.5,20.5L6,22L7.5,20.5L9,22L10.5,20.5L12,22L13.5,20.5L15,22L16.5,20.5L18,22L19.5,20.5L21,22V2L19.5,3.5L18,2L16.5,3.5L15,2L13.5,3.5L12,2L10.5,3.5L9,2L7.5,3.5L6,2L4.5,3.5L3,2M18,9H6V7H18M18,13H6V11H18M18,17H6V15H18V17Z";var r5="M12,3C10.73,3 9.6,3.8 9.18,5H3V7H4.95L2,14C1.53,16 3,17 5.5,17C8,17 9.56,16 9,14L6.05,7H9.17C9.5,7.85 10.15,8.5 11,8.83V20H2V22H22V20H13V8.82C13.85,8.5 14.5,7.85 14.82,7H17.95L15,14C14.53,16 16,17 18.5,17C21,17 22.56,16 22,14L19.05,7H21V5H14.83C14.4,3.8 13.27,3 12,3M12,5A1,1 0 0,1 13,6A1,1 0 0,1 12,7A1,1 0 0,1 11,6A1,1 0 0,1 12,5M5.5,10.25L7,14H4L5.5,10.25M18.5,10.25L20,14H17L18.5,10.25Z";var f=M=>C1`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${M}></path></svg>`;var o3=[1,2,3,6,12,24],i3=24,Q3=12,K3=[14,28,30,42,60,90,180],t5=M=>o3.includes(M)?`interval.${M}`:"interval.n",q=class extends h{constructor(){super(...arguments);this.type="monthly_expenses";this.prices={amount:0,changes:[]};this.from="";this.past={before:"",from:""};this.busy=!1;this.enterPast=()=>{let C=w(this.past.before),H=this.past.from||this.pastMonths[0];!C||!H||(this.prices=Q5(this.prices,H,C),this.past={before:"",from:""})};this.submit=async C=>{if(C.preventDefault(),!this.periodOk)return;this.enterPast();let{interval_months:H,due_date:L,specials:e,loan:r,...t}=this.draft,a={...t,description:t.description.trim(),...this.newPrices};this.busy=!0;let A=await this.store.attempt(()=>this.type==="periodic_expenses"?this.store.save("periodic_expenses",{...a,interval_months:H,due_date:L}):this.store.save("monthly_expenses",a));this.busy=!1,A&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let C=this.store.data,H={interval_months:12,due_date:`${this.store.month}-01`};this.draft=this.entry?{...H,...this.entry,amount:this.format.decimal(O(this.entry,this.store.month))}:{...H,description:"",category_id:this.categories[0]?.id??"",person_id:C.people[0].id,kind:"shared",amount:"",valid_from:null,valid_until:null,notice_period_days:null,renewal_date:null},this.entry&&(this.prices={amount:this.entry.amount,changes:this.entry.changes},this.from=this.months.includes(this.store.month)?this.store.month:"")}get months(){let{valid_from:C,valid_until:H}=this.draft;return Array.from({length:i3+Q3+1},(L,e)=>B(this.store.month,e-i3)).filter(L=>(!C||L>C.slice(0,7))&&(!H||L<=H.slice(0,7)))}get amountChanged(){return!!this.entry&&w(this.draft.amount)!==O(this.prices,this.store.month)}get newPrices(){let C=w(this.draft.amount);return this.entry?this.amountChanged?this.from&&this.months.includes(this.from)?z1(this.prices,this.from,C):I2(this.prices,this.store.month,C):this.prices:{amount:C,changes:[]}}priceChoice(){if(!this.amountChanged||!w(this.draft.amount))return p;let{t:C,format:H,months:L}=this,e=D2(this.prices,this.store.month),r=L.includes(this.from)?this.from:"",t=L.includes(this.store.month)?this.store.month:L.at(-1);return o`<div class="group price" role="radiogroup" aria-labelledby="price">
      <span class="label" id="price">${C("price.question")}</span>
      ${t?o`<label class="option"><input type="radio" name="price" .checked=${K(!!r)} @change=${()=>this.from=t} />
            <span>${C("price.from")}
              <select class="input" aria-label=${C("price.from")} @change=${a=>this.from=a.target.value}>
                ${L.map(a=>o`<option value=${a} .selected=${a===(r||t)}>${H.month(a)}</option>`)}
              </select>
              <span class="soft small">${C("price.from_help")}</span></span></label>`:p}
      <label class="option"><input type="radio" name="price" .checked=${K(!r)} @change=${()=>this.from=""} />
        <span>${C("price.correct")}
          <span class="soft small">${e?C("price.correct_since",{month:H.month(e)}):C("price.correct_all")}</span></span></label>
    </div>`}history(){let{t:C,format:H,prices:L}=this;if(!L.changes.length)return p;let e=r=>{let t=!this.amountChanged;this.prices=K5(L,r),t&&this.set({amount:H.decimal(O(this.prices,this.store.month))})};return o`<div class="group">
      <span class="label">${C("price.history")}</span>
      <ul class="history">
        <li><span>${C("price.first")}</span><span class="num">${H.money(L.amount)}</span><span></span></li>
        ${L.changes.map((r,t)=>{let a=t?L.changes[t-1].amount:L.amount,A=H.month(r.from.slice(0,7));return o`<li><span>${C("price.since",{month:A})}
              ${a?o`<span class="soft small">${r.amount>a?"+":"−"}${H.percent(Math.abs(r.amount/a-1))}</span>`:p}</span>
            <span class="num">${H.money(r.amount)}</span>
            <button type="button" class="icon-btn icon-btn--quiet" aria-label=${C("price.remove",{month:A})} @click=${()=>e(r.from)}>${f(A1)}</button></li>`})}
      </ul>
    </div>`}get pastMonths(){return this.months.filter(C=>C<=this.store.month).reverse()}pastChange(){let{t:C,format:H,past:L,pastMonths:e}=this;if(!this.entry||!e.length)return p;let r=L.from||e[0];return o`<details>
      <summary>${C("price.past")}</summary>
      <div class="group past">
        <p class="soft small">${C("price.past_help",{amount:H.money(O(this.prices,r)),month:H.month(r)})}</p>
        <div class="fields">
          <label class="field">${C("price.before")}
            <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)} .value=${K(L.before)}
              @input=${t=>this.past={...L,before:t.target.value}}
              @keydown=${t=>t.key==="Enter"&&(t.preventDefault(),this.enterPast())} />
          </label>
          <label class="field">${C("price.changed_in")}
            <select class="input" @change=${t=>this.past={...L,from:t.target.value}}>
              ${e.map(t=>o`<option value=${t} .selected=${t===r}>${H.month(t)}</option>`)}
            </select>
          </label>
        </div>
        <div class="btn-row"><button type="button" class="btn" ?disabled=${!w(L.before)} @click=${this.enterPast}>${C("price.take_over")}</button></div>
      </div>
    </details>`}get categories(){return[...this.store.data.expense_categories].sort((C,H)=>C.name.localeCompare(H.name))}set(C){this.draft={...this.draft,...C}}get periodOk(){let{valid_from:C,valid_until:H}=this.draft;return!C||!H||H>=C}hint(){let{t:C,draft:H,format:L}=this;if(!H.notice_period_days)return p;let e=this.type==="periodic_expenses"&&H.due_date,r=G1(e?H:{...H,interval_months:void 0},new Date);return o`<p class="soft">${r?C("contract.deadline",{renewal:L.day(r.renewal),deadline:L.day(r.deadline)}):C("contract.no_renewal")}</p>`}render(){let{t:C,draft:H}=this,L=this.store.data,e=this.type==="periodic_expenses",r=i=>i.target.value,t=(i,m,n)=>o`<option value=${i} .selected=${n}>${m}</option>`,a=(i,m)=>o`<label class="field">${C(i)}
      <input class="input" type="date" .value=${H[m]??""} @input=${n=>this.set({[m]:r(n)||null})} />
    </label>`,A=[...new Set([...o3,H.interval_months])].sort((i,m)=>i-m),d=[...new Set([...K3,...H.notice_period_days?[H.notice_period_days]:[]])].sort((i,m)=>i-m);return o`<form @submit=${this.submit}>
      <div class="fields">
        <label class="field wide">${C("field.description")}
          <input class="input" required maxlength="200" autocomplete="off" pattern=".*\\S.*"
            .value=${H.description} @input=${i=>this.set({description:r(i)})} />
        </label>
        <label class="field">${C("field.amount")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
            .value=${H.amount} @input=${i=>this.set({amount:r(i)})} />
        </label>
        <label class="field">${C("field.category")}
          <select class="input" @change=${i=>this.set({category_id:r(i)})}>
            ${this.categories.map(i=>t(i.id,i.name,i.id===H.category_id))}
          </select>
        </label>
        <label class="field">${C("field.contract_payer")}
          <select class="input" @change=${i=>this.set({person_id:r(i)})}>
            ${L.people.map(i=>t(i.id,i.name,i.id===H.person_id))}
          </select>
        </label>
        <label class="field">${C("field.kind")}
          <select class="input" @change=${i=>this.set({kind:r(i)})}>
            ${["shared","own"].map(i=>t(i,C(`kind.${i}`),i===H.kind))}
          </select>
        </label>
        ${e?o`<label class="field">${C("field.interval")}
                <select class="input" @change=${i=>this.set({interval_months:+r(i)})}>
                  ${A.map(i=>t(i,C(t5(i),{n:i}),i===H.interval_months))}
                </select>
              </label>
              <label class="field">${C("field.due_date")}
                <input class="input" type="date" required .value=${H.due_date} @input=${i=>this.set({due_date:r(i)})} />
              </label>`:p}
      </div>
      ${this.priceChoice()}${this.history()}${this.pastChange()}
      ${e&&w(H.amount)?o`<p class="soft">${C("contract.provision",{amount:this.format.money(w(H.amount)/H.interval_months)})}</p>`:p}
      <div class="fields">
        ${a("field.valid_from","valid_from")}${a("field.valid_until","valid_until")}
        <p class="soft small wide">${C("contract.validity_help")}</p>
        <label class="field">${C("field.notice_period")}
          <select class="input" @change=${i=>this.set({notice_period_days:r(i)?+r(i):null})}>
            ${t("",C("field.none"),!H.notice_period_days)}
            ${d.map(i=>t(i,C("notice.days",{n:i}),i===H.notice_period_days))}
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
    </form>`}};q.styles=[Z,c`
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
    `],l([u()],q.prototype,"type",2),l([u({attribute:!1})],q.prototype,"entry",2),l([x()],q.prototype,"draft",2),l([x()],q.prototype,"prices",2),l([x()],q.prototype,"from",2),l([x()],q.prototype,"past",2),l([x()],q.prototype,"busy",2);var q1=200,i5=10,a3=24,w1=48,q3=8,V1=class extends E{constructor(){super(...arguments);this.months=[];this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(240,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect();this.active=Math.min(this.months.length-1,Math.max(0,Math.round((C.clientX-H.left-w1)/this.step())))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(this.months.length-1,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){let C=this.months.findIndex(H=>H.forecast);return this.active>=0?Math.min(this.active,this.months.length-1):C<0?this.months.length-1:C}step(){return(this.width-w1-q3)/Math.max(1,this.months.length-1)}render(){let{months:C,t:H,format:L,width:e}=this;if(C.length<2)return p;let r=m2(Math.max(...C.map(S=>S.balance)),3),t=r.at(-1)||1,a=S=>i5+(q1-i5-a3)*(1-S/t),A=S=>w1+this.step()*S,d=C.map((S,N)=>`${A(N).toFixed(1)},${a(S.balance).toFixed(1)}`),i=C.findIndex(S=>S.forecast),m=i<0?d:d.slice(0,i),n=i<0?[]:d.slice(Math.max(0,i-1)),v=this.shown,k=C.flatMap((S,N)=>S.key.endsWith("-01")?[N]:[]),_=Math.ceil(k.length*44/(e-w1));return o`
      <p class="read small"><span>${L.month(C[v].key)}${C[v].forecast?o` <span class="soft">${H("loan.forecast")}</span>`:p}</span>
        <strong class="num">${L.money(C[v].balance)}</strong></p>
      <svg viewBox="0 0 ${e} ${q1}" height=${q1} tabindex="0" role="img" aria-label=${H("loan.chart_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${S=>S.pointerType==="mouse"&&(this.active=-1)}>
        ${r.map(S=>C1`<line class="rule" x1=${w1} x2=${e} y1=${a(S)} y2=${a(S)}></line>
          <text x=${w1-8} y=${a(S)+4} text-anchor="end">${L.axis(S,t)}</text>`)}
        ${k.filter((S,N)=>N%_===0).map(S=>C1`<text x=${Math.min(A(S),e-14)} y=${q1-6} text-anchor="middle">${C[S].key.slice(0,4)}</text>`)}
        <line class="cross" x1=${A(v)} x2=${A(v)} y1=${i5} y2=${q1-a3}></line>
        <polyline class="line" points=${m.join(" ")}></polyline>
        <polyline class="line line--ahead" points=${n.join(" ")}></polyline>
        <circle class="dot" cx=${A(v)} cy=${a(C[v].balance)} r="5"></circle>
      </svg>`}};V1.styles=[Z,c`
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
    `],l([u({attribute:!1})],V1.prototype,"months",2),l([u({attribute:!1})],V1.prototype,"t",2),l([u({attribute:!1})],V1.prototype,"format",2),l([x()],V1.prototype,"active",2),l([x()],V1.prototype,"width",2);var A3=["#1c9c8f","#6474d6","#c4852a","#a274c9","#d6586f"],j=M=>A3[M%A3.length];var n3={monthly_expenses:"expenses.monthly",periodic_expenses:"expenses.periodic",variable_expenses:"expenses.variable",loans:"loan.title"},d3={description:"field.description",amount:"field.amount",category:"field.category",due:"field.due_date"},o5={search:"",person:"",kind:"",category:"",status:"active"},j1=M=>"interval_months"in M,p3=(M,V)=>O(M,V)/(j1(M)?M.interval_months:1),L1=class extends h{constructor(){super(...arguments);this.segment="monthly_expenses";this.filter=o5;this.sort="description";this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close()}willUpdate(C){!C.has("preset")||!this.preset||(this.segment=this.preset.segment,this.filter={...o5,category:this.preset.category})}categoryName(C){return this.store.data.expense_categories.find(H=>H.id===C)?.name??"—"}person(C){let H=this.store.data.people.find(L=>L.id===C);return o`<span class="person" style="--person:${j(H?.color??0)}">${H?.name??"—"}</span>`}fits(C){let H=this.filter,L="description"in C?C.description:`${C.place??""} ${C.note??""}`;return(!H.person||C.person_id===H.person)&&(!H.kind||C.kind===H.kind)&&(!H.category||C.category_id===H.category)&&`${L} ${this.categoryName(C.category_id)}`.toLocaleLowerCase().includes(H.search.trim().toLocaleLowerCase())}contracts(C){let H=new Date,L={description:(e,r)=>e.description.localeCompare(r.description),amount:(e,r)=>O(r,this.store.month)-O(e,this.store.month),category:(e,r)=>this.categoryName(e.category_id).localeCompare(this.categoryName(r.category_id)),due:(e,r)=>j1(e)&&j1(r)?a1(e,H).getTime()-a1(r,H).getTime():0};return this.store.data[C].filter(e=>this.fits(e)&&(this.filter.status==="all"||k1(e,this.store.month)===this.filter.status||this.filter.status==="active"&&!!o1(e,this.store.month))).sort((e,r)=>L[this.sort](e,r)||L.description(e,r))}tools(C){let{t:H,filter:L}=this,e=this.store.data,r=C!=="variable_expenses",t=[L.person,L.kind,L.category,r&&L.status!=="active"].filter(Boolean).length,a=(i,m,n)=>o`<label class="field small">${H(i)}
      <select class="input" @change=${v=>this.filter={...L,[m]:v.target.value}}>
        ${n.map(([v,k])=>o`<option value=${v} .selected=${v===L[m]}>${k}</option>`)}
      </select>
    </label>`,A=["",H("common.all")],d=[...e.expense_categories].sort((i,m)=>i.name.localeCompare(m.name));return o`
      <div class="tools">
        <input class="input" type="search" aria-label=${H("expenses.search")} placeholder=${H("expenses.search")}
          .value=${L.search} @input=${i=>this.filter={...L,search:i.target.value}} />
        ${r?o`<button type="button" class="btn" @click=${()=>this.open={sheet:"contract"}}>${f(Y)}${H("contract.new")}</button>`:p}
      </div>
      <details>
        <summary>${t?H("expenses.filter_active",{n:t}):H("expenses.filter")}</summary>
        <div class="fields">
          ${a("field.contract_payer","person",[A,...e.people.map(i=>[i.id,i.name])])}
          ${a("field.kind","kind",[A,["shared",H("kind.shared")],["own",H("kind.own")]])}
          ${a("field.category","category",[A,...d.map(i=>[i.id,i.name])])}
          ${r?o`${a("expenses.status","status",[["active",H("expenses.active")],["ended",H("expenses.ended")],["planned",H("expenses.planned")],["all",H("common.all")]])}
                <label class="field small">${H("expenses.sort")}
                  <select class="input" @change=${i=>this.sort=i.target.value}>
                    ${Object.keys(d3).filter(i=>i!=="due"||C==="periodic_expenses").map(i=>o`<option value=${i} .selected=${i===this.sort}>${H(d3[i])}</option>`)}
                  </select>
                </label>`:p}
        </div>
        ${t?o`<button type="button" class="btn btn--small btn--quiet" @click=${()=>this.filter=o5}>${H("expenses.reset")}</button>`:p}
      </details>
    `}contractRow(C){let{t:H,format:L}=this,e=new Date,r=k1(C,this.store.month)==="active"?G1(C,e):null,t=o1(C,this.store.month),a=C.changes.find(A=>A.from.slice(0,7)>this.store.month);return o`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"contract",entry:C}}>
        <span class="row__title">${C.description}</span>
        <span class="row__amount num">${L.money(O(C,this.store.month))}</span>
        <span class="meta soft small">
          ${t?o`<strong>${H(t<0?"special.refund_in":"special.in",{amount:L.money(Math.abs(t))})}</strong>`:p}
          ${this.person(C.person_id)}<span>${H(`kind.${C.kind}`)}</span><span>${this.categoryName(C.category_id)}</span>
          ${j1(C)?o`<span>${H(t5(C.interval_months),{n:C.interval_months})}, ${H("contract.due",{date:L.day(a1(C,e))})}</span>`:p}
          ${C.valid_from&&k1(C,this.store.month)==="planned"?o`<span>${H("contract.from",{date:L.day(R(C.valid_from))})}</span>`:p}
          ${a?o`<span>${H("price.next",{month:L.month(a.from.slice(0,7)),amount:L.money(a.amount)})}</span>`:p}
          ${C.valid_until?o`<span>${H("contract.until",{date:L.day(R(C.valid_until))})}</span>`:p}
          ${r&&r.deadline>=e?o`<span>${H("contract.cancel_by",{date:L.day(r.deadline)})}</span>`:p}
        </span>
        ${j1(C)?o`<span class="meta--right soft small num">${H("common.per_month",{amount:L.money(p3(C,this.store.month))})}</span>`:p}
      </button>
    </li>`}contractList(C){let{t:H,format:L}=this,e=this.contracts(C),r=e.reduce((t,a)=>t+o1(a,this.store.month),0);return o`<section class="card list">
      ${e.length?o`<ul>${e.map(t=>this.contractRow(t))}</ul>
            ${r?o`<p class="total"><span>${H("special.sum",{month:L.month(this.store.month)})}</span><span class="num">${L.money(r)}</span></p>`:p}
            <p class="total"><span>${H("expenses.sum_month")}</span><span class="num">${L.money(e.reduce((t,a)=>t+(k1(a,this.store.month)==="active"||this.filter.status!=="active"?p3(a,this.store.month):0),0))}</span></p>`:this.empty(this.store.data[C].length>0)}
    </section>`}bookingList(){let{t:C,format:H,store:L}=this,e=L.data.variable_expenses.filter(t=>t.date.startsWith(L.month)),r=e.filter(t=>this.fits(t)).sort(n2);return o`<section class="card list">
      ${r.length?o`${G5(r).map(t=>o`<p class="day"><span>${H.weekday(R(t.date))}</span><span class="num">${H.money(t.sum)}</span></p>
                <ul>${t.items.map(a=>this.bookingRow(a))}</ul>`)}
            <p class="total"><span>${C("expenses.sum")}</span><span class="num">${H.money(r.reduce((t,a)=>t+a.amount,0))}</span></p>`:e.length?this.empty(!0):o`<p class="empty soft">${C("booking.none")}</p>`}
    </section>`}bookingRow(C){let{t:H,format:L}=this,e=this.categoryName(C.category_id);return o`<li class="row">
      <button type="button" class="row__main" @click=${()=>this.open={sheet:"booking",entry:C}}>
        <span class="row__title">${e}</span><span class="row__amount num">${L.money(C.amount)}</span>
        <span class="meta soft small">${this.person(C.person_id)}<span>${H(`kind.${C.kind}`)}</span>${C.place?o`<span>${C.place}</span>`:p}${C.note?o`<span>${C.note}</span>`:p}</span>
      </button>
      <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${H("booking.delete")}: ${e} ${L.money(C.amount)}`}
        @click=${()=>this.store.remove("variable_expenses",C,H("booking.deleted",{text:`${e} · ${L.money(C.amount)}`}))}>${f(A1)}</button>
    </li>`}empty(C){return o`<p class="empty soft">${this.t(C?"expenses.no_match":"expenses.empty")}</p>`}sheet(C){let{t:H,open:L}=this;if(!L)return p;let e=L.sheet==="remove"?H("contract.remove_title",{name:L.entry.description}):L.sheet==="specials"?`${H("special.title")}: ${L.entry.description}`:L.sheet==="booking"?H(L.entry?"booking.edit":"booking.new"):H(L.entry?"contract.edit":C==="monthly_expenses"?"contract.new_monthly":"contract.new_periodic");return o`<fb-sheet .heading=${e} .closeLabel=${H("common.close")} @closed=${()=>this.open=void 0}>
      ${L.sheet==="contract"?o`<fb-contract-form .type=${C} .entry=${L.entry} .store=${this.store} .t=${H} .format=${this.format}
            @done=${this.closeSheet} @specials=${()=>this.open={sheet:"specials",entry:L.entry}} @remove=${()=>this.open={sheet:"remove",entry:L.entry}}></fb-contract-form>`:L.sheet==="booking"?o`<fb-booking-form .entry=${L.entry} .store=${this.store} .t=${H} .format=${this.format} @done=${this.closeSheet}></fb-booking-form>`:L.sheet==="specials"?o`<fb-specials-editor .type=${C} .contractId=${L.entry.id} .store=${this.store} .t=${H} .format=${this.format}></fb-specials-editor>`:this.removal(C,L.entry)}
    </fb-sheet>`}removal(C,H){let{t:L,store:e,format:r}=this,t=async()=>{let{created_at:d,...i}=H,m=v=>C==="periodic_expenses"?e.save(C,{...i,valid_until:v}):e.save(C,{...i,valid_until:v}),n={text:L("contract.ended",{name:H.description}),undo:()=>m(H.valid_until)};await e.attempt(()=>m(U1(e.month)),n)&&this.closeSheet()},a=async()=>{let d=L("booking.deleted",{text:H.description});await e.remove(C,H,d)&&this.closeSheet()},A=k1(H,e.month)==="active"&&(!H.valid_until||H.valid_until>U1(e.month));return o`
      ${A?o`<div class="choice">
            <button type="button" class="btn btn--primary" @click=${t}>${L("contract.end",{month:r.month(e.month)})}</button>
            <p class="soft">${L("contract.end_help")}</p>
          </div>`:p}
      <div class="choice">
        <button type="button" class="btn btn--danger" @click=${a}>${L("contract.delete")}</button>
        <p class="soft">${L("contract.delete_help")}</p>
      </div>
    `}render(){let{t:C}=this,H=this.store.data.household.variable_enabled,L=this.segment==="variable_expenses"&&!H?"monthly_expenses":this.segment;return o`<div class="stack">
      <div class="segments" role="group" aria-label=${C("expenses.segments")}>
        ${Object.keys(n3).filter(e=>H||e!=="variable_expenses").map(e=>o`<button type="button" aria-pressed=${e===L?"true":"false"}
              @click=${()=>{this.segment=e,e!=="periodic_expenses"&&this.sort==="due"&&(this.sort="description")}}>${C(n3[e])}</button>`)}
      </div>
      ${L==="loans"?o`<fb-loans-view .store=${this.store} .t=${C} .format=${this.format}></fb-loans-view>`:o`<div>${this.tools(L)}</div>
            ${L==="variable_expenses"?this.bookingList():this.contractList(L)}
            ${this.sheet(L==="variable_expenses"?"monthly_expenses":L)}`}
    </div>`}};L1.styles=[Z,c`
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
    `],l([u({attribute:!1})],L1.prototype,"preset",2),l([x()],L1.prototype,"segment",2),l([x()],L1.prototype,"filter",2),l([x()],L1.prototype,"sort",2),l([x()],L1.prototype,"open",2);var j3={"tab.overview":"Übersicht","nav.label":"Bereiche","special.title":"Sonderzahlungen","special.help":"Nachzahlungen, Strafen oder Erstattungen zu diesem Vertrag. Sie zählen nur in ihrem Monat, mit Kategorie und Zahler des Vertrags, auch wenn er schon beendet ist.","special.cost":"Nachzahlung oder Strafe","special.refund":"Erstattung","special.add":"Eintragen","special.note_example":"z. B. Nachzahlung 2026","special.in":"+ Sonderzahlung {amount}","special.refund_in":"− Erstattung {amount}","special.sum":"Sonderzahlungen {month}","csv.specials":"Sonderzahlungen","csv.file_specials":"sonderzahlungen","limit.title":"Monatslimits","limit.field":"Limit pro Monat","limit.none":"kein Limit","limit.help":"Zählt alles in dieser Kategorie, gemeinsame und eigene Ausgaben, Verträge eingeschlossen.","limit.left":"noch {amount}","limit.over":"{amount} über dem Limit","limit.of":"{spent} von {limit}","limit.after":"danach noch {amount}","limit.after_over":"danach {amount} darüber","limit.limit":"Limit {amount}","limit.days":"Noch {n} Tage in diesem Monat","limit.last_day":"Letzter Tag des Monats","card.show_limits":"Monatslimits anzeigen","loan.title":"Kredite","loan.new":"Kredit erfassen","loan.edit":"Kredit bearbeiten","loan.empty_title":"Restschuld im Blick","loan.empty":"Erfasse zu einer monatlichen Rate Restschuld und Zins. Dann siehst du, ob die Schulden sinken und wann der Kredit abbezahlt ist.","loan.no_contract":"Lege die Rate zuerst als monatliche Ausgabe an. Danach kannst du sie hier als Kredit erfassen.","loan.contract":"Welche monatliche Ausgabe ist die Rate?","loan.contract_help":"Die Rate zählt weiter genau einmal als Ausgabe.","loan.type":"Art","loan.installment":"Ratenkredit","loan.credit_line":"Rahmenkredit","loan.balance":"Restschuld","loan.first_balance":"Restschuld zu Beginn","loan.as_of":"Stand vom","loan.balance_help":"Am besten vom letzten Kontoauszug. Eine Rate vom selben Tag ist darin schon enthalten. Bei einem neuen Kredit: Auszahlungsbetrag und Tag der Auszahlung.","loan.rate":"Sollzins pro Jahr in %","loan.rate_from":"Neuer Zinssatz gilt ab","loan.rate_always":"von Anfang an (Korrektur)","loan.payment_day":"Rate wird abgebucht am","loan.limit":"Kreditrahmen","loan.final_payment":"letzte Rate {amount}","loan.from":"Erste Rate am","loan.until":"Letzte Rate laut Vertrag","loan.until_help":"Die erste Rate ist bei einem neuen Kredit wichtig, sonst kommen Zinsen für die Zeit vor der Auszahlung dazu. Die letzte kann leer bleiben, dann läuft er, bis er abbezahlt ist. Beide sind „Läuft seit“ und „Läuft bis“ der Ausgabe.","loan.total":"Restschuld gesamt","loan.last_year":"in den letzten 12 Monaten","loan.since":"seit {date}","loan.rose":"{amount} mehr","loan.fell":"{amount} weniger","loan.unchanged":"Unverändert","loan.repaid":"Getilgt","loan.drawn":"Neu abgerufen","loan.opened":"Neu aufgenommen","loan.adjusted":"Abgleich mit der Bank","loan.change":"Veränderung der Schuld","loan.interest_paid":"Zinsen","loan.drawn_all":"{drawn} abgerufen, {repaid} getilgt: Die Tilgung wurde vollständig wieder abgerufen.","loan.drawn_part":"{drawn} abgerufen, {repaid} getilgt","loan.instalment":"Rate {amount}","loan.available":"{amount} frei","loan.paid_off":"Abbezahlt im {month}","loan.paid_off_line":"Ohne neue Abrufe abbezahlt im {month}","loan.done":"Abbezahlt","loan.residual":"Am Vertragsende ({month}) bleiben {amount} offen","loan.endless":"Die Rate deckt die Zinsen nicht, die Schuld sinkt nie","loan.interest_ahead":"Bis zum Ende fallen noch etwa {amount} Zinsen an.","loan.forecast":"erwartet","loan.chart_label":"Restschuld nach Monaten, gestrichelt ist die Erwartung. Mit den Pfeiltasten den Monat wählen.","loan.draw":"Abruf","loan.extra":"Sondertilgung","loan.add_draw":"Abruf eintragen","loan.add_extra":"Sondertilgung","loan.add_balance":"Mit Bank abgleichen","loan.draw_help":"Geld, das du aus dem Rahmen auf dein Konto geholt hast. Es erhöht die Schuld und zählt nicht als Einnahme.","loan.extra_help":"Senkt nur die Schuld. Soll sie auch als Ausgabe zählen, trage sie zusätzlich als Sonderzahlung am Vertrag ein.","loan.bookings":"Buchungen","loan.estimate":"Zwischen zwei Abgleichen ist die Restschuld berechnet. Gleiche sie ab und zu mit dem Kontoauszug ab.","loan.stop":"Nicht mehr als Kredit führen","loan.stop_help":"Restschuld, Zins und Kreditbuchungen von „{name}“ werden gelöscht. Die monatliche Ausgabe bleibt.","loan.stopped":"Kein Kredit mehr: {name}","price.question":"Ab wann gilt der neue Betrag?","price.from":"Neuer Betrag ab","price.from_help":"Frühere Monate behalten den bisherigen Betrag.","price.correct":"Nur eine Korrektur","price.correct_all":"Gilt auch rückwirkend, vergangene Monate rechnen sich neu.","price.correct_since":"Ersetzt den Betrag, der seit {month} gilt.","price.history":"Betragsverlauf","price.first":"Anfangs","price.since":"ab {month}","price.remove":"Änderung ab {month} entfernen","price.next":"ab {month}: {amount}","price.past":"Frühere Preisänderung nachtragen","price.past_help":"Ab {month} gilt {amount}. Trage ein, was davor galt.","price.before":"Betrag davor","price.changed_in":"Geändert ab","price.take_over":"In den Verlauf übernehmen","csv.changes":"Betragsverlauf","booking.more":"Weitere Angaben","card.name":"Budget: Schnell buchen","card.description":"Einkäufe direkt im Dashboard buchen. Für nicht freigegebene Benutzer unsichtbar.","card.title":"Titel","card.show_settlement":"Ausgleich des Monats anzeigen","card.off":"Variable Ausgaben sind ausgeschaltet. Einschalten lassen sie sich im Budget unter Einstellungen.","card.not_set_up":"Das Budget ist noch nicht eingerichtet.","card.open":"Budget öffnen","remind.title":"Hinweise auf Kündigungsfristen","remind.text":"Eine Nachricht aufs Handy, wenn ein Vertrag bald gekündigt werden muss, und eine letzte Erinnerung drei Tage vorher. Jeweils gegen 9 Uhr, ohne Beträge.","remind.recipients":"Wer bekommt sie?","remind.none":"Es gibt noch kein Handy mit der Home-Assistant-App.","remind.days":"Wie lange vorher?","remind.test":"Testnachricht senden","remind.sent":"Testnachricht gesendet.","tab.stats":"Analysen","tab.settings":"Einstellungen","stats.categories":"Ausgaben nach Kategorie, {month}","stats.places":"Variable Ausgaben nach Ort, {month}","stats.year":"Einnahmen und Ausgaben {year}","stats.year_filtered":"Ausgaben der Auswahl {year}","stats.year_label":"Jahresverlauf nach Monaten. Mit den Pfeiltasten den Monat wählen, die Werte stehen in der Tabelle darunter.","stats.monthly":"Monatlich","stats.periodic":"Periodisch","stats.variable":"Variabel","stats.savings":"Sparen","stats.share":"{percent} der Ausgaben","stats.share_variable":"{percent} der variablen Ausgaben","stats.average":"Ø 3 Monate {amount}","stats.show_entries":"Einträge anzeigen","stats.no_place":"Ohne Angabe","stats.other_places":"Weitere Orte","stats.accrual_note":"Periodische Ausgaben zählen hier mit ihrem Monatsanteil, damit sich die Monate vergleichen lassen.","stats.filter_note":"Einnahmen und Budget gelten nur für den ganzen Haushalt und sind deshalb ausgeblendet.","master.expense_categories":"Ausgaben-Kategorien","master.new_person":"Neue Person","master.new_category":"Neue Kategorie","master.edit":"Bearbeiten","master.name":"Name","master.savings":"Rücklage","master.is_savings":"Rücklage oder Sparen","master.savings_help":"Rücklagen stehen in der Zeile „Sparen“ und zählen nicht zu den gemeinsamen Kosten.","master.entries":"{n} Einträge","master.delete":"Löschen","master.delete_title":"„{name}“ löschen","master.move":"{n} Einträge verschieben nach","master.choose":"Bitte wählen …","master.unused":"Wird von keinem Eintrag verwendet.","master.income_lost":"Dazu gehören {n} Einnahmen. Sie werden mit gelöscht, vergangene Monate rechnen sich dadurch neu.","master.person_in_use":"Dieser Person sind noch {n} Ausgaben zugeordnet. Ordne sie zuerst jemand anderem zu oder lösche sie.","master.last":"Mindestens ein Eintrag muss bleiben.","settings.household":"Haushalt","settings.mode":"Rechenweise für periodische Ausgaben","settings.accrual":"Rückstellung","settings.accrual_help":"Jeden Monat anteilig. Im Fälligkeitsmonat ist das Geld schon zurückgelegt.","settings.cash":"Kassensicht","settings.cash_help":"Der volle Betrag im Fälligkeitsmonat.","settings.variable":"Variable Ausgaben erfassen","settings.variable_help":"Einzelne Einkäufe buchen und getrennt abrechnen. Ausschalten löscht nichts, die Buchungen zählen nur nicht mehr mit.","csv.title":"Tabellen (CSV)","csv.text":"Zum Öffnen in Excel oder Numbers.","csv.german":"1","csv.expenses":"Verträge","csv.bookings":"Buchungen","csv.income":"Einnahmen","csv.file_expenses":"vertraege","csv.file_bookings":"buchungen","csv.file_income":"einnahmen","csv.month":"Monat","csv.person":"Wer","csv.category":"Kategorie","csv.amount":"Betrag","csv.date":"Datum","csv.place":"Wo","csv.kind":"Typ","csv.note":"Notiz","csv.type":"Art","csv.description":"Bezeichnung","csv.interval":"Turnus (Monate)","csv.due":"Nächste Fälligkeit","csv.per_month":"Je Monat","csv.valid_from":"Läuft seit","csv.valid_until":"Läuft bis","csv.notice":"Kündigungsfrist (Tage)","csv.renewal":"Verlängerung","csv.monthly":"Monatlich","csv.periodic":"Periodisch","tab.expenses":"Ausgaben","tab.income":"Einnahmen","common.close":"Schließen","common.cancel":"Abbrechen","common.save":"Speichern","common.undo":"Rückgängig","common.all":"Alle","common.per_month":"{amount} / Monat","kind.shared":"Gemeinsam","kind.own":"Eigene","field.amount":"Betrag","field.date":"Datum","field.category":"Kategorie","field.place":"Wo","field.place_example":"Ort …","field.note":"Notiz","field.payer":"Wer hat bezahlt?","field.contract_payer":"Wer zahlt?","field.kind":"Typ","field.description":"Bezeichnung","field.interval":"Turnus","field.due_date":"Fällig am","field.valid_from":"Läuft seit","field.valid_until":"Läuft bis","field.notice_period":"Kündigungsfrist","field.renewal":"Verlängert sich am","field.none":"nicht hinterlegt","interval.1":"Monatlich","interval.2":"Zweimonatlich","interval.3":"Vierteljährlich","interval.6":"Halbjährlich","interval.12":"Jährlich","interval.24":"Zweijährlich","interval.n":"Alle {n} Monate","notice.days":"{n} Tage","booking.new":"Neue Buchung","booking.edit":"Buchung bearbeiten","booking.book":"Buchen","booking.book_more":"Buchen und weitere","booking.booked":"Gebucht: {text}","booking.deleted":"Gelöscht: {text}","booking.delete":"Löschen","booking.progress":"{name}: {amount} im {month}","booking.average":"Ø {amount}","booking.none":"Für diesen Monat ist noch nichts gebucht.","expenses.monthly":"Monatlich","expenses.periodic":"Periodisch","expenses.variable":"Variabel","expenses.segments":"Art der Ausgaben","expenses.search":"Suchen …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Zeitraum","expenses.active":"Laufend","expenses.ended":"Beendet","expenses.planned":"Künftig","expenses.sort":"Sortieren","expenses.reset":"Zurücksetzen","expenses.sum_month":"Summe je Monat","expenses.sum":"Summe","expenses.empty":"Hier ist noch nichts erfasst.","expenses.no_match":"Kein Eintrag passt zur Auswahl.","contract.new_monthly":"Neue monatliche Ausgabe","contract.new_periodic":"Neue periodische Ausgabe","contract.new":"Neu","contract.edit":"Ausgabe bearbeiten","contract.due":"fällig am {date}","contract.until":"läuft bis {date}","contract.from":"ab {date}","contract.cancel_by":"kündbar bis {date}","contract.validity_help":"Leer heißt unbegrenzt. „Läuft bis“ beendet einen gekündigten Vertrag, ohne dass vergangene Monate sich ändern.","contract.provision":"Rückstellung: {amount} pro Monat","contract.deadline":"Verlängert sich am {renewal}, Kündigung also bis {deadline}.","contract.no_renewal":"Für die Erinnerung fehlt noch der Verlängerungstermin.","contract.period_wrong":"Das Ende liegt vor dem Beginn.","contract.remove":"Beenden oder löschen …","contract.remove_title":"„{name}“ entfernen","contract.end":"Zum Ende {month} beenden","contract.end_help":"Zählt danach nicht mehr mit, bleibt aber in allen früheren Monaten erhalten. Meist die richtige Wahl.","contract.delete":"Endgültig löschen","contract.delete_help":"Verschwindet auch rückwirkend, vergangene Monate rechnen sich neu. Nur für Tippfehler und Doppeltes.","contract.ended":"Beendet: {name}","income.title":"Einnahmen {month}","income.year":"Übersicht {year}","income.carry":"Auf alle folgenden Monate {year} übertragen","income.carried":"Auf die folgenden Monate übertragen.","income.copy_text":"Für {year} ist noch nichts erfasst.","income.copy":"Werte aus {year} übernehmen","income.copied":"Werte übernommen.","income.help":"Beträge werden gespeichert, sobald du das Feld verlässt.","income.month":"Monat","income.no_categories":"Es gibt noch keine Einnahmen-Kategorie.","settle.mark":"Als erledigt vermerken","settle.unmark":"Vermerk lösen","settle.running":"Der Monat läuft noch, der Betrag kann sich ändern.","common.loading":"Budget wird geladen …","common.error":"Das hat nicht geklappt: {message}","common.retry":"Neu laden","common.total":"Gesamt","denied.title":"Kein Zugriff","denied.text":"Dieses Konto ist für das Budget nicht freigegeben. Freigeben kann es ein Administrator unter Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren.","setup.title":"Budget einrichten","setup.text":"Übernimm deine Sicherung aus der Haushaltsrechnung oder beginne neu.","setup.fresh":"Neu beginnen","setup.fresh_text":"Wer teilt sich die Kosten? Die üblichen Kategorien sind schon dabei.","setup.person":"Person {n}","setup.add_person":"Weitere Person","setup.start":"Budget anlegen","import.title":"Sicherung übernehmen","import.text":"In der Haushaltsrechnung: Einstellungen → Sichern und wiederherstellen → als JSON herunterladen.","import.choose":"Datei auswählen","import.unreadable":"Die Datei ist keine JSON-Datei.","import.too_big":"Die Datei ist zu groß.","import.found":"Gefunden in {file}","import.period":"Zeitraum: {from} bis {to}","import.replace_warning":"Die vorhandenen Daten werden vollständig ersetzt. Speichere sie vorher, wenn du sie noch brauchst.","import.confirm":"Übernehmen","import.confirm_replace":"Vorhandene Daten ersetzen","import.cancel":"Abbrechen","import.done":"Die Sicherung ist übernommen.","export.title":"Sicherung speichern","export.text":"Alles als JSON-Datei. Sie lässt sich hier wieder einlesen und enthält eure Finanzdaten im Klartext.","export.button":"Herunterladen","count.people":"Personen","count.expense_categories":"Kategorien","count.income_categories":"Einnahmen-Kategorien","count.monthly_expenses":"Monatliche Ausgaben","count.periodic_expenses":"Periodische Ausgaben","count.variable_expenses":"Variable Ausgaben","count.income":"Einnahmen","count.monthly_settlements":"Monatsabschlüsse","month.previous":"Voriger Monat","month.next":"Nächster Monat","month.today":"Zum laufenden Monat","settle.title":"Ausgleich","settle.pays":"{from} überweist an {to}","settle.even":"Alles ausgeglichen","settle.no_income":"Für diesen Monat sind keine Einnahmen erfasst. Ohne sie lässt sich der Ausgleich nicht berechnen.","settle.base_load":"Fixe Ausgaben","settle.consumption":"Variable Ausgaben","settle.done":"Abgerechnet am {date}: {amount}","settle.done_undated":"Abgerechnet: {amount}","settle.changed":"Seither hat sich der Betrag geändert.","settle.open":"Noch nicht abgerechnet","coming.deadlines":"Kündigungsfrist läuft ab","coming.until":"bis {date}","coming.payments":"In den nächsten zwei Wochen fällig","table.title":"Einnahmen & Ausgaben","table.position":"Position","table.income":"Einnahmen","table.share":"Anteil am Einkommen","table.own_fixed":"Eigene, monatlich","table.own_periodic":"Eigene, periodisch","table.own_variable":"Eigene, variabel","table.shared_fixed":"Gemeinsame, monatlich","table.shared_periodic":"Gemeinsame, periodisch","table.shared_variable":"Gemeinsame, variabel","table.balance_base":"Ausgleich fixe Ausgaben","table.balance_variable":"Ausgleich variable Ausgaben","table.savings":"Sparen","table.expenses":"Summe Ausgaben","table.budget":"Verbleibendes Budget"},X3={"tab.overview":"Overview","nav.label":"Sections","special.title":"One-off payments","special.help":"Back payments, penalties or refunds of this contract. They only count in their month, with the contract’s category and payer, even after it has ended.","special.cost":"Back payment or penalty","special.refund":"Refund","special.add":"Add","special.note_example":"e.g. back payment 2026","special.in":"+ one-off {amount}","special.refund_in":"− refund {amount}","special.sum":"One-off payments {month}","csv.specials":"One-off payments","csv.file_specials":"one-off-payments","limit.title":"Monthly limits","limit.field":"Limit per month","limit.none":"no limit","limit.help":"Counts everything in this category, shared and own expenses, contracts included.","limit.left":"{amount} left","limit.over":"{amount} over the limit","limit.of":"{spent} of {limit}","limit.after":"then {amount} left","limit.after_over":"then {amount} over","limit.limit":"Limit {amount}","limit.days":"{n} days left this month","limit.last_day":"Last day of the month","card.show_limits":"Show monthly limits","loan.title":"Loans","loan.new":"Add loan","loan.edit":"Edit loan","loan.empty_title":"Keep an eye on your debts","loan.empty":"Add the remaining debt and interest to a monthly instalment to see whether your debts shrink and when the loan is paid off.","loan.no_contract":"Add the instalment as a monthly expense first. Then you can turn it into a loan here.","loan.contract":"Which monthly expense is the instalment?","loan.contract_help":"The instalment still counts as an expense exactly once.","loan.type":"Type","loan.installment":"Instalment loan","loan.credit_line":"Credit line","loan.balance":"Remaining debt","loan.first_balance":"Debt at the beginning","loan.as_of":"As of","loan.balance_help":"Best taken from your last statement. An instalment of the same day is already included. For a new loan: the amount and day it was paid out.","loan.rate":"Interest per year in %","loan.rate_from":"New rate applies from","loan.rate_always":"the beginning (correction)","loan.payment_day":"Instalment is paid on","loan.limit":"Credit limit","loan.final_payment":"last instalment {amount}","loan.from":"First instalment on","loan.until":"Last instalment by contract","loan.until_help":"The first instalment matters for a new loan, otherwise interest from before it was paid out is added. Leave the last one empty if the loan runs until it is paid off. Both are the period of the expense.","loan.total":"Total debt","loan.last_year":"in the last 12 months","loan.since":"since {date}","loan.rose":"{amount} more","loan.fell":"{amount} less","loan.unchanged":"Unchanged","loan.repaid":"Repaid","loan.drawn":"Newly drawn","loan.opened":"Newly taken out","loan.adjusted":"Adjusted to the bank","loan.change":"Change of the debt","loan.interest_paid":"Interest","loan.drawn_all":"{drawn} drawn, {repaid} repaid: everything repaid was drawn again.","loan.drawn_part":"{drawn} drawn, {repaid} repaid","loan.instalment":"Instalment {amount}","loan.available":"{amount} available","loan.paid_off":"Paid off in {month}","loan.paid_off_line":"Without new draws paid off in {month}","loan.done":"Paid off","loan.residual":"{amount} will still be owed at the end ({month})","loan.endless":"The instalment does not cover the interest, the debt never shrinks","loan.interest_ahead":"About {amount} of interest is still to come.","loan.forecast":"expected","loan.chart_label":"Debt by month, the dashed part is expected. Choose a month with the arrow keys.","loan.draw":"Draw","loan.extra":"Extra repayment","loan.add_draw":"Add draw","loan.add_extra":"Extra repayment","loan.add_balance":"Compare with the bank","loan.draw_help":"Money taken from the credit line. It adds to the debt and does not count as income.","loan.extra_help":"Only lowers the debt. To count it as an expense too, also add it as a one-off payment of the contract.","loan.bookings":"Entries","loan.estimate":"Between two comparisons the debt is calculated. Compare it with your statement from time to time.","loan.stop":"Stop tracking as a loan","loan.stop_help":"The debt, interest and entries of “{name}” will be deleted. The monthly expense stays.","loan.stopped":"No longer a loan: {name}","price.question":"When does the new amount start?","price.from":"New amount from","price.from_help":"Earlier months keep the previous amount.","price.correct":"Just a correction","price.correct_all":"Applies to past months too, which changes their results.","price.correct_since":"Replaces the amount in force since {month}.","price.history":"Amounts over time","price.first":"At first","price.since":"from {month}","price.remove":"Remove the change from {month}","price.next":"from {month}: {amount}","price.past":"Add an earlier price change","price.past_help":"{amount} applies from {month}. Enter what applied before.","price.before":"Amount before","price.changed_in":"Changed in","price.take_over":"Add to the history","csv.changes":"Amounts over time","booking.more":"More details","card.name":"Budget: quick entry","card.description":"Add purchases right on the dashboard. Invisible to users without access.","card.title":"Title","card.show_settlement":"Show this month’s settlement","card.off":"Variable expenses are switched off. Turn them on in the budget’s settings.","card.not_set_up":"The budget has not been set up yet.","card.open":"Open budget","remind.title":"Cancellation reminders","remind.text":"A message to the phone when a contract has to be cancelled soon, and a last one three days ahead. Around 9 a.m., without amounts.","remind.recipients":"Who gets them?","remind.none":"There is no phone with the Home Assistant app yet.","remind.days":"How long ahead?","remind.test":"Send a test message","remind.sent":"Test message sent.","tab.stats":"Statistics","tab.settings":"Settings","stats.categories":"Expenses by category, {month}","stats.places":"Variable expenses by place, {month}","stats.year":"Income and expenses {year}","stats.year_filtered":"Selected expenses {year}","stats.year_label":"The year by month. Choose a month with the arrow keys; its values are in the table below.","stats.monthly":"Monthly","stats.periodic":"Periodic","stats.variable":"Variable","stats.savings":"Savings","stats.share":"{percent} of expenses","stats.share_variable":"{percent} of variable expenses","stats.average":"3-month avg. {amount}","stats.show_entries":"Show entries","stats.no_place":"Not specified","stats.other_places":"Other places","stats.accrual_note":"Periodic expenses count with their monthly share here so that months can be compared.","stats.filter_note":"Income and budget only apply to the whole household and are hidden.","master.expense_categories":"Expense categories","master.new_person":"New person","master.new_category":"New category","master.edit":"Edit","master.name":"Name","master.savings":"Savings","master.is_savings":"Savings","master.savings_help":"Savings are listed separately and do not count as shared costs.","master.entries":"{n} entries","master.delete":"Delete","master.delete_title":"Delete “{name}”","master.move":"Move {n} entries to","master.choose":"Please choose …","master.unused":"No entry uses it.","master.income_lost":"It has {n} income entries. They will be deleted too, which changes the results of past months.","master.person_in_use":"{n} expenses still belong to this person. Assign them to somebody else or delete them first.","master.last":"At least one must remain.","settings.household":"Household","settings.mode":"How periodic expenses count","settings.accrual":"Set aside monthly","settings.accrual_help":"A share every month, so the money is there when it is due.","settings.cash":"When paid","settings.cash_help":"The full amount in the month it is due.","settings.variable":"Track variable expenses","settings.variable_help":"Add single purchases and settle them separately. Switching it off deletes nothing; the entries just no longer count.","csv.title":"Spreadsheets (CSV)","csv.text":"To open in Excel or Numbers.","csv.german":"0","csv.expenses":"Contracts","csv.bookings":"Entries","csv.income":"Income","csv.file_expenses":"contracts","csv.file_bookings":"entries","csv.file_income":"income","csv.month":"Month","csv.person":"Person","csv.category":"Category","csv.amount":"Amount","csv.date":"Date","csv.place":"Place","csv.kind":"Type","csv.note":"Note","csv.type":"Kind","csv.description":"Description","csv.interval":"Interval (months)","csv.due":"Next due date","csv.per_month":"Per month","csv.valid_from":"Runs since","csv.valid_until":"Runs until","csv.notice":"Notice period (days)","csv.renewal":"Renewal","csv.monthly":"Monthly","csv.periodic":"Periodic","tab.expenses":"Expenses","tab.income":"Income","common.close":"Close","common.cancel":"Cancel","common.save":"Save","common.undo":"Undo","common.all":"All","common.per_month":"{amount} / month","kind.shared":"Shared","kind.own":"Own","field.amount":"Amount","field.date":"Date","field.category":"Category","field.place":"Where","field.place_example":"Place …","field.note":"Note","field.payer":"Who paid?","field.contract_payer":"Who pays?","field.kind":"Type","field.description":"Description","field.interval":"Interval","field.due_date":"Due on","field.valid_from":"Runs since","field.valid_until":"Runs until","field.notice_period":"Notice period","field.renewal":"Renews on","field.none":"not set","interval.1":"Monthly","interval.2":"Every two months","interval.3":"Quarterly","interval.6":"Half-yearly","interval.12":"Yearly","interval.24":"Every two years","interval.n":"Every {n} months","notice.days":"{n} days","booking.new":"New entry","booking.edit":"Edit entry","booking.book":"Add","booking.book_more":"Add and continue","booking.booked":"Added: {text}","booking.deleted":"Deleted: {text}","booking.delete":"Delete","booking.progress":"{name}: {amount} in {month}","booking.average":"avg. {amount}","booking.none":"Nothing has been added for this month yet.","expenses.monthly":"Monthly","expenses.periodic":"Periodic","expenses.variable":"Variable","expenses.segments":"Type of expenses","expenses.search":"Search …","expenses.filter":"Filter","expenses.filter_active":"Filter ({n})","expenses.status":"Period","expenses.active":"Running","expenses.ended":"Ended","expenses.planned":"Planned","expenses.sort":"Sort by","expenses.reset":"Reset","expenses.sum_month":"Total per month","expenses.sum":"Total","expenses.empty":"Nothing here yet.","expenses.no_match":"No entry matches.","contract.new_monthly":"New monthly expense","contract.new_periodic":"New periodic expense","contract.new":"New","contract.edit":"Edit expense","contract.due":"due on {date}","contract.until":"runs until {date}","contract.from":"from {date}","contract.cancel_by":"cancel by {date}","contract.validity_help":"Empty means unlimited. “Runs until” ends a cancelled contract without changing past months.","contract.provision":"Set aside: {amount} per month","contract.deadline":"Renews on {renewal}, so cancel by {deadline}.","contract.no_renewal":"The reminder still needs the renewal date.","contract.period_wrong":"The end is before the start.","contract.remove":"End or delete …","contract.remove_title":"Remove “{name}”","contract.end":"End after {month}","contract.end_help":"No longer counts afterwards but stays in all earlier months. Usually the right choice.","contract.delete":"Delete permanently","contract.delete_help":"Disappears from past months too, which changes their results. Only for typos and duplicates.","contract.ended":"Ended: {name}","income.title":"Income in {month}","income.year":"Overview {year}","income.carry":"Copy to all following months of {year}","income.carried":"Copied to the following months.","income.copy_text":"Nothing has been entered for {year} yet.","income.copy":"Take over the values of {year}","income.copied":"Values taken over.","income.help":"Amounts are saved when you leave the field.","income.month":"Month","income.no_categories":"There is no income category yet.","settle.mark":"Mark as settled","settle.unmark":"Remove mark","settle.running":"The month is still running, the amount may change.","common.loading":"Loading the budget …","common.error":"That didn’t work: {message}","common.retry":"Reload","common.total":"Total","denied.title":"No access","denied.text":"This account may not see the budget. An administrator can allow it under Settings → Devices & services → Familienbudget → Configure.","setup.title":"Set up the budget","setup.text":"Take over your backup from Haushaltsrechnung or start fresh.","setup.fresh":"Start fresh","setup.fresh_text":"Who shares the costs? The usual categories are included.","setup.person":"Person {n}","setup.add_person":"Add person","setup.start":"Create budget","import.title":"Take over a backup","import.text":"In Haushaltsrechnung: Settings → Back up and restore → download as JSON.","import.choose":"Choose file","import.unreadable":"This is not a JSON file.","import.too_big":"The file is too large.","import.found":"Found in {file}","import.period":"Period: {from} to {to}","import.replace_warning":"The existing data will be replaced completely. Save it first if you still need it.","import.confirm":"Take over","import.confirm_replace":"Replace existing data","import.cancel":"Cancel","import.done":"The backup has been taken over.","export.title":"Save a backup","export.text":"Everything as a JSON file. It can be read in here again and contains your finances in plain text.","export.button":"Download","count.people":"People","count.expense_categories":"Categories","count.income_categories":"Income categories","count.monthly_expenses":"Monthly expenses","count.periodic_expenses":"Periodic expenses","count.variable_expenses":"Variable expenses","count.income":"Income entries","count.monthly_settlements":"Monthly settlements","month.previous":"Previous month","month.next":"Next month","month.today":"Go to the current month","settle.title":"Settlement","settle.pays":"{from} pays {to}","settle.even":"All settled","settle.no_income":"There is no income for this month. The settlement cannot be calculated without it.","settle.base_load":"Fixed expenses","settle.consumption":"Variable expenses","settle.done":"Settled on {date}: {amount}","settle.done_undated":"Settled: {amount}","settle.changed":"The amount has changed since.","settle.open":"Not settled yet","coming.deadlines":"Cancellation deadline coming up","coming.until":"by {date}","coming.payments":"Due within the next two weeks","table.title":"Income & expenses","table.position":"Item","table.income":"Income","table.share":"Share of income","table.own_fixed":"Own, monthly","table.own_periodic":"Own, periodic","table.own_variable":"Own, variable","table.shared_fixed":"Shared, monthly","table.shared_periodic":"Shared, periodic","table.shared_variable":"Shared, variable","table.balance_base":"Settlement of fixed expenses","table.balance_variable":"Settlement of variable expenses","table.savings":"Savings","table.expenses":"Total expenses","table.budget":"Remaining budget"};function a5(M){let V=M.startsWith("de")?j3:X3;return(C,H)=>{let L=V[C];return H?L.replace(/\{(\w+)\}/g,(e,r)=>String(H[r]??"")):L}}var Y3=1500,J3=7e3,C0=(M,{collection:V,upsert:C,delete:H})=>{let L=new Map(M[V].map(e=>[e.id,e]));for(let e of H)L.delete(e);for(let e of C)L.set(e.id,e);return{...M,[V]:[...L.values()]}},m3=(M,V)=>!!M&&typeof M=="object"&&V in M,B1=M=>m3(M,"message")&&typeof M.message=="string"&&M.message?M.message:String(M),u2=class{constructor(){this.denied=!1;this.month=y(new Date);this.hosts=new Set}attach(V){this.hosts.add(V)}detach(V){this.hosts.delete(V)}notify(){for(let V of this.hosts)V.requestUpdate()}showMonth(V){this.month=V,this.notify()}tell(V){clearTimeout(this.noticeTimer),this.notice=V,V&&(this.noticeTimer=setTimeout(()=>this.tell(),J3)),this.notify()}async attempt(V,C){try{await V()}catch(H){return this.tell({text:B1(H),error:!0}),!1}return C&&this.tell(C),!0}connect(V){if(this.hass=V,this.unsubscribe||this.denied)return;let C=V.connection.subscribeMessage(H=>this.handle(H),{type:"family_budget/subscribe"});this.unsubscribe=C,C.catch(H=>{if(this.unsubscribe!==C)return;this.unsubscribe=void 0;let L=m3(H,"code")?H.code:void 0;L==="unauthorized"?this.deny():L==="not_loaded"?this.reconnect():this.fatal=B1(H),this.notify()})}disconnect(){clearTimeout(this.retry);let V=this.unsubscribe;this.unsubscribe=void 0,V?.then(C=>C()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),Y3)}deny(){this.denied=!0,this.data=void 0}handle(V){V.type==="snapshot"?(this.data=V.data,this.fatal=void 0):V.type==="change"?this.data&&(this.data=C0(this.data,V)):V.type==="household"?this.data&&(this.data={...this.data,household:V.household}):V.type==="denied"?(this.disconnect(),this.deny()):this.reconnect(),this.notify()}call(V,C){return this.hass.callWS({type:`family_budget/${V}`,...C})}start(V){return this.call("start",{people:V})}checkBackup(V){return this.call("import",{backup:V,dry_run:!0})}importBackup(V,C){return this.call("import",{backup:V,replace:C})}save(V,C){return this.call("save",{collection:V,item:C})}patchContract(V,C,H){let L=this.data[V].find(e=>e.id===C);return this.call("save",{collection:V,item:{...L,id:C,...H}})}remove(V,C,H){return this.attempt(()=>this.call("delete",{collection:V,item_id:C.id}),{text:H,undo:()=>this.call("save",{collection:V,item:C,restore:!0})})}discard(V,C){return this.call("delete",{collection:V,item_id:C})}setIncome(V){return this.call("income",{entries:V})}setHousehold(V){return this.call("household",V)}saveMaster(V,C){return this.call("master/save",{collection:V,item:C})}deleteMaster(V,C,H,L){return this.call("master/delete",{collection:V,item_id:C,target_id:H,discard_income:L})}reminders(){return this.call("reminders",{})}setReminders(V,C){return this.call("reminders/set",{recipients:V,days:C})}testReminders(){return this.call("reminders/test",{})}settle(V,C,H,L,e){return this.call("settle",{month:`${V}-01`,part:C,amount:H,payer_id:L,recipient_id:e})}unsettle(V,C){return this.call("unsettle",{month:`${V}-01`,part:C})}};var l3=c`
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
`;var s3=c`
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
`,v3=(M,V)=>{let{notice:C}=M;if(!C)return p;let H=()=>{M.tell(),M.attempt(C.undo)};return o`<span>${C.text}</span>
    ${C.undo?o`<button type="button" class="undo" @click=${H}>${V("common.undo")}</button>`:p}
    <button type="button" aria-label=${V("common.close")} @click=${()=>M.tell()}>${f(K1)}</button>`};var A5={overview:"uebersicht",expenses:"ausgaben",income:"einnahmen",stats:"analysen",settings:"einstellungen"},H0={overview:r5,expenses:M5,income:j2,stats:X2,settings:c2},V0=800,x3=Object.keys(A5),L0=x3.filter(M=>M!=="settings"),e0="input, select, textarea, dialog, .table-wrap, .chips, svg",U=class extends E{constructor(){super(...arguments);this.narrow=!1;this.localTab="overview";this.wide=!1;this.booking=!1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=V0);this.store=new u2;this.locale="";this.t=a5("de");this.format=_2("de","EUR");this.showCategory=C=>{this.preset=C.detail,this.go("expenses")};this.onTouchStart=C=>{let H=C.composedPath().some(r=>r instanceof Element&&r.matches(e0)),{clientX:L,clientY:e}=C.touches[0];this.touch=H||C.touches.length>1||this.tab==="settings"?void 0:{x:L,y:e,at:C.timeStamp}};this.onTouchEnd=C=>{let H=this.touch;if(this.touch=void 0,!H||!this.store.data)return;let L=C.changedTouches[0].clientX-H.x,e=C.changedTouches[0].clientY-H.y;Math.abs(L)>60&&Math.abs(L)>1.5*Math.abs(e)&&C.timeStamp-H.at<900&&this.store.showMonth(B(this.store.month,L<0?1:-1))}}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(!C.has("hass")||!this.hass)return;let H=this.hass.locale?.language??this.hass.language??"de",L=this.hass.config?.currency??"EUR";this.locale!==H+L&&(this.locale=H+L,this.t=a5(H),this.format=_2(H,L)),this.toggleAttribute("dark",!!this.hass.themes?.darkMode),this.isConnected&&this.store.connect(this.hass)}updated(){let{notice:C}=this.store;if(C===this.shownNotice)return;this.shownNotice=C;let H=this.renderRoot.querySelector(".notice");H?.matches(":popover-open")&&H.hidePopover(),H?.showPopover()}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0];return x3.find(H=>A5[H]===C)??"overview"}go(C){this.localTab=C,C!=="expenses"&&(this.preset=void 0),this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${A5[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}view(C){let{store:H,t:L,format:e}=this;return C==="settings"?o`<fb-settings-view .store=${H} .t=${L} .format=${e}></fb-settings-view>`:o`<fb-month-nav .store=${H} .t=${L} .format=${e}></fb-month-nav>
      ${C==="expenses"?o`<fb-expenses-view .preset=${this.preset} .store=${H} .t=${L} .format=${e}></fb-expenses-view>`:C==="income"?o`<fb-income-view .store=${H} .t=${L} .format=${e}></fb-income-view>`:C==="stats"?o`<fb-stats-view .store=${H} .t=${L} .format=${e} @show-category=${this.showCategory}></fb-stats-view>`:o`<fb-overview-view .store=${H} .t=${L} .format=${e}></fb-overview-view>`}`}content(){let{t:C,store:H}=this;return H.denied?o`<div class="message">${f(e5)}<h1>${C("denied.title")}</h1><p class="soft">${C("denied.text")}</p></div>`:H.fatal?o`<div class="message"><p>${C("common.error",{message:H.fatal})}</p>
        <button type="button" class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button></div>`:H.data?H.data.people.length?this.view(this.tab):o`<fb-setup-view .store=${H} .t=${C} .format=${this.format}></fb-setup-view>`:o`<div class="message" role="status">${C("common.loading")}</div>`}tabs(C){let H=this.tab;return L0.map(L=>o`<button type="button" aria-current=${L===H?"page":"false"} @click=${()=>this.go(L)}>
        ${C?f(H0[L]):p}<span>${this.t(`tab.${L}`)}</span>
      </button>`)}noticeBar(){let{notice:C}=this.store;return C?o`<div popover="manual" class="notice ${C.error?"notice--error":""}" role=${C.error?"alert":"status"}>
      ${v3(this.store,this.t)}
    </div>`:p}bookingSheet(){if(!this.booking)return p;let{store:C,t:H,format:L}=this;return o`<fb-sheet class="quick" .heading=${H("booking.new")} .closeLabel=${H("common.close")} @closed=${()=>this.booking=!1}>
      <fb-booking-form .store=${C} .t=${H} .format=${L}
        @done=${()=>this.renderRoot.querySelector("fb-sheet.quick")?.close()}></fb-booking-form>
    </fb-sheet>`}render(){let{store:C,t:H}=this,L=!!C.data?.people.length,e=!L||this.tab==="settings"||this.tab==="expenses";return o`
      <div class="topbar">
        ${this.narrow?o`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:p}
        <h1>${C.data?.household.name??"Budget"}</h1>
        ${L&&this.wide?o`<nav class="tabs" aria-label=${H("nav.label")}>${this.tabs(!1)}</nav>`:p}
        ${L&&C.data.household.variable_enabled?o`<button type="button" class="icon-btn add" aria-label=${H("booking.new")} @click=${()=>this.booking=!0}>${f(Y)}</button>`:p}
        ${L?o`<button type="button" class="icon-btn cog" aria-label=${H("tab.settings")} aria-current=${this.tab==="settings"?"page":"false"}
              @click=${()=>this.go("settings")}>${f(c2)}</button>`:p}
      </div>
      <main class=${e?"slim":""} @touchstart=${{handleEvent:this.onTouchStart,passive:!0}} @touchend=${this.onTouchEnd}>${this.content()}</main>
      ${L&&!this.wide?o`<nav class="tabbar" aria-label=${H("nav.label")}>${this.tabs(!0)}</nav>`:p}
      ${L?this.bookingSheet():p}${this.noticeBar()}
    `}};U.styles=[l3,Z,s3,c`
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
    `],l([u({attribute:!1})],U.prototype,"hass",2),l([u({type:Boolean})],U.prototype,"narrow",2),l([u({attribute:!1})],U.prototype,"route",2),l([u({attribute:!1})],U.prototype,"panel",2),l([x()],U.prototype,"localTab",2),l([x()],U.prototype,"wide",2),l([x()],U.prototype,"booking",2),l([x()],U.prototype,"preset",2);var M0=38e5,e1=class extends h{constructor(){super(...arguments);this.replace=!1;this.error="";this.busy=!1;this.done=!1;this.onFile=C=>{let H=C.target,L=H.files?.[0];H.value="",L&&(this.found=void 0,this.run(async()=>{let e;try{e=JSON.parse(await L.text())}catch{throw new Error(this.t("import.unreadable"))}if(new TextEncoder().encode(JSON.stringify(e)).length>M0)throw new Error(this.t("import.too_big"));this.found={file:L.name,backup:e,summary:await this.store.checkBackup(e)}}))};this.confirm=()=>{let{backup:C}=this.found;this.run(async()=>{await this.store.importBackup(C,this.replace),this.found=void 0,this.done=!0})}}async run(C){this.busy=!0,this.error="",this.done=!1;try{await C()}catch(H){this.error=B1(H)}this.busy=!1}render(){let C=this.t;return o`<section class="card">
      <h2>${C("import.title")}</h2>
      <p class="soft">${C("import.text")}</p>
      ${this.found?this.preview(this.found):o`<label class="btn file">
            ${f(L5)}${C("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error?o`<p class="error-text" role="alert">${this.error}</p>`:p}
      ${this.done?o`<p role="status">${C("import.done")}</p>`:p}
    </section>`}preview({file:C,summary:H}){let L=this.t,{first_month:e,last_month:r}=H;return o`
      <h3>${L("import.found",{file:C})}</h3>
      <dl class="counts">
        ${Object.entries(H.counts).map(([t,a])=>o`<dt>${L(`count.${t}`)}${t==="people"?o` <span class="soft">(${H.people.join(", ")})</span>`:p}</dt>
            <dd class="num">${a}</dd>`)}
      </dl>
      ${e&&r?o`<p class="soft">${L("import.period",{from:this.format.month(e),to:this.format.month(r)})}</p>`:p}
      ${this.replace?o`<p class="error-text">${L("import.replace_warning")}</p>`:p}
      <div class="btn-row">
        <button type="button" class="btn ${this.replace?"btn--danger":"btn--primary"}" ?disabled=${this.busy} @click=${this.confirm}>
          ${L(this.replace?"import.confirm_replace":"import.confirm")}
        </button>
        <button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.found=void 0}>${L("import.cancel")}</button>
      </div>
    `}};e1.styles=[Z,c`
      .file { position: relative; align-self: flex-start; }
      .file input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
    `],l([u({type:Boolean})],e1.prototype,"replace",2),l([x()],e1.prototype,"found",2),l([x()],e1.prototype,"error",2),l([x()],e1.prototype,"busy",2),l([x()],e1.prototype,"done",2);var X1=(M,V,C,H)=>M.find(L=>L.person_id===V&&L.category_id===C&&L.month.startsWith(H))?.amount??0,n5=(M,V,C)=>C.flatMap(H=>M.people.flatMap(L=>M.income_categories.map(e=>({person_id:L.id,category_id:e.id,month:`${H}-01`,amount:X1(M.income,L.id,e.id,V)}))));var Y1=class extends h{save(V,C){let{store:H}=this,L=V.map(e=>({...e,amount:X1(H.data.income,e.person_id,e.category_id,e.month.slice(0,7))}));H.attempt(()=>H.setIncome(V),C?{text:C,undo:()=>H.setIncome(L)}:void 0)}onChange(V,C,H){let L=V.target,e=w(L.value);L.value=this.format.decimal(e);let{month:r,data:t}=this.store;e!==X1(t.income,C,H,r)&&this.save([{person_id:C,category_id:H,month:`${r}-01`,amount:e}])}monthCard(V,C){let{t:H,format:L,store:e}=this,r=e.data,t=Array.from({length:11-C},(A,d)=>u1(V,C+1+d)),a=r.income.some(A=>A.month.startsWith(e.month));return o`<section class="card">
      <h2>${H("income.title",{month:L.month(e.month)})}</h2>
      ${r.people.map(A=>o`<div class="group">
          <h3><span class="person" style="--person:${j(A.color)}">${A.name}</span></h3>
          ${r.income_categories.map(d=>o`<label class="line"><span>${d.name}</span>
              <input class="input input--amount" inputmode="decimal" autocomplete="off" aria-label=${`${d.name}, ${A.name}`}
                .value=${K(L.decimal(X1(r.income,A.id,d.id,e.month)))}
                @focus=${i=>i.target.select()}
                @keydown=${i=>i.key==="Enter"&&i.target.blur()}
                @change=${i=>this.onChange(i,A.id,d.id)} />
            </label>`)}
        </div>`)}
      <p class="soft small">${H("income.help")}</p>
      ${t.length&&a?o`<button type="button" class="btn" @click=${()=>this.save(n5(r,e.month,t),H("income.carried"))}>
            ${H("income.carry",{year:V})}</button>`:p}
    </section>`}yearCard(V){let{t:C,format:H,store:L}=this,e=L.data,r=Array.from({length:12},(m,n)=>u1(V,n)),t=new Map;for(let m of e.income){let n=`${m.month.slice(0,7)} ${m.person_id}`;t.set(n,(t.get(n)??0)+m.amount)}let a=(m,n)=>t.get(`${m} ${n}`)??0,A=(m,n=e.people.map(v=>v.id))=>m.reduce((v,k)=>v+n.reduce((_,S)=>_+a(k,S),0),0),d=!A(r),i=e.income.some(m=>m.month.startsWith(`${V-1}`)&&m.amount);return o`<section class="card">
      <h2>${C("income.year",{year:V})}</h2>
      ${d&&i?o`<p>${C("income.copy_text",{year:V})}</p>
            <button type="button" class="btn"
              @click=${()=>this.save(r.flatMap((m,n)=>n5(e,u1(V-1,n),[m])),C("income.copied"))}>
              ${C("income.copy",{year:V-1})}</button>`:p}
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${C("income.month")}</th>${e.people.map(m=>o`<th scope="col">${m.name}</th>`)}<th scope="col">${C("common.total")}</th></tr></thead>
        <tbody>${r.map(m=>o`<tr aria-current=${m===L.month?"true":"false"}>
            <th scope="row"><button type="button" aria-label=${H.month(m)} @click=${()=>L.showMonth(m)}>${H.shortMonth(m)}</button></th>
            ${e.people.map(n=>o`<td class="num">${H.money(a(m,n.id))}</td>`)}<td class="num">${H.money(A([m]))}</td>
          </tr>`)}</tbody>
        <tfoot><tr><th scope="row">${C("common.total")}</th>${e.people.map(m=>o`<td class="num">${H.money(A(r,[m.id]))}</td>`)}<td class="num">${H.money(A(r))}</td></tr></tfoot>
      </table></div>
    </section>`}render(){if(!this.store.data.income_categories.length)return o`<p class="card soft">${this.t("income.no_categories")}</p>`;let{year:V,month:C}=T(`${this.store.month}-01`);return o`<div class="grid">${this.monthCard(V,C)}${this.yearCard(V)}</div>`}};Y1.styles=[Z,c`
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
    `];var F=class extends h{constructor(){super(...arguments);this.contractId="";this.type="installment";this.balance="";this.date=D(new Date);this.rate="";this.rateFrom=y(new Date);this.day=1;this.limit="";this.from="";this.until="";this.busy=!1;this.submit=async C=>{C.preventDefault();let{entry:H,store:L}=this,e=E2(this.rate);if(!this.contractId||Number.isNaN(e))return;let r=H?this.rateChanged?this.rateFrom?z1(H.loan.interest,this.rateFrom,e):{amount:e,changes:[]}:H.loan.interest:{amount:e,changes:[]},t={type:this.type,balance:w(this.balance),balance_date:this.date,interest:r,payment_day:this.day,limit:this.type==="credit_line"&&w(this.limit)?w(this.limit):null,bookings:H?.loan.bookings??[]};this.busy=!0;let a=await L.attempt(()=>L.patchContract("monthly_expenses",this.contractId,{loan:t,valid_from:this.from||null,valid_until:this.until||null}));this.busy=!1,a&&this.dispatchEvent(new CustomEvent("done"))}}connectedCallback(){super.connectedCallback();let{entry:C,format:H}=this;if(!C)return;let{loan:L}=C;this.contractId=C.id,this.type=L.type,this.balance=H.decimal(L.balance),this.date=L.balance_date,this.rate=H.plain(this.currentRate),this.day=L.payment_day,this.limit=L.limit?H.decimal(L.limit):"",this.from=C.valid_from??"",this.until=C.valid_until??""}get currentRate(){return this.entry?O(this.entry.loan.interest,y(new Date)):0}get candidates(){return this.store.data.monthly_expenses.filter(C=>!C.loan).sort((C,H)=>C.description.localeCompare(H.description))}pick(C){this.contractId=C;let H=this.candidates.find(L=>L.id===C);this.from=H?.valid_from??"",this.until=H?.valid_until??""}get rateChanged(){return!!this.entry&&E2(this.rate)!==this.currentRate}render(){let{t:C,format:H,entry:L,candidates:e}=this;if(!L&&!e.length)return o`<p>${C("loan.no_contract")}</p>`;let r=i=>i.target.value,t=y(new Date),a=this.date.slice(0,7),A=Array.from({length:37},(i,m)=>B(t,m-24)).filter(i=>i>a),d=L?.loan.bookings[0]?.date;return o`<form @submit=${this.submit}>
      ${L?p:o`<label class="field">${C("loan.contract")}
              <select class="input" required @change=${i=>this.pick(r(i))}>
                <option value="">${C("master.choose")}</option>
                ${e.map(i=>o`<option value=${i.id} .selected=${i.id===this.contractId}>${i.description} · ${H.money(O(i,t))}</option>`)}
              </select></label>
            <p class="soft small">${C("loan.contract_help")}</p>`}
      <div class="group" role="group" aria-labelledby="type"><span class="label" id="type">${C("loan.type")}</span>
        <div class="chips">${["installment","credit_line"].map(i=>o`<button type="button" class="chip" aria-pressed=${i===this.type} @click=${()=>this.type=i}>${C(`loan.${i}`)}</button>`)}</div></div>
      <div class="fields">
        <label class="field">${C(L?"loan.first_balance":"loan.balance")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${H.decimal(0)}
            .value=${this.balance} @input=${i=>this.balance=r(i)} /></label>
        <label class="field">${C("loan.as_of")}
          <input class="input" type="date" required max=${d??D(new Date)} .value=${this.date} @input=${i=>this.date=r(i)} /></label>
        <p class="soft small wide">${C("loan.balance_help")}</p>
        <label class="field">${C("loan.rate")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*" placeholder=${H.plain(5.99)}
            .value=${this.rate} @input=${i=>this.rate=r(i)} /></label>
        <label class="field">${C("loan.payment_day")}
          <select class="input" @change=${i=>this.day=+r(i)}>
            ${Array.from({length:31},(i,m)=>m+1).map(i=>o`<option value=${i} .selected=${i===this.day}>${i}.</option>`)}
          </select></label>
        ${this.rateChanged&&A.length?o`<label class="field wide">${C("loan.rate_from")}
              <select class="input" @change=${i=>this.rateFrom=r(i)}>
                <option value="" .selected=${!this.rateFrom}>${C("loan.rate_always")}</option>
                ${A.map(i=>o`<option value=${i} .selected=${i===this.rateFrom}>${H.month(i)}</option>`)}
              </select></label>`:p}
        ${this.type==="credit_line"?o`<label class="field">${C("loan.limit")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H.decimal(0)}
                .value=${this.limit} @input=${i=>this.limit=r(i)} /></label>`:p}
        <label class="field">${C("loan.from")}
          <input class="input" type="date" .value=${this.from} @input=${i=>this.from=r(i)} /></label>
        <label class="field">${C("loan.until")}
          <input class="input" type="date" min=${this.from||p} .value=${this.until} @input=${i=>this.until=r(i)} /></label>
        <p class="soft small wide">${C("loan.until_help")}</p>
      </div>
      <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${C("common.save")}</button></div>
    </form>`}};F.styles=[Z,c`form { display: flex; flex-direction: column; gap: var(--sp-4); }`],l([u({attribute:!1})],F.prototype,"entry",2),l([x()],F.prototype,"contractId",2),l([x()],F.prototype,"type",2),l([x()],F.prototype,"balance",2),l([x()],F.prototype,"date",2),l([x()],F.prototype,"rate",2),l([x()],F.prototype,"rateFrom",2),l([x()],F.prototype,"day",2),l([x()],F.prototype,"limit",2),l([x()],F.prototype,"from",2),l([x()],F.prototype,"until",2),l([x()],F.prototype,"busy",2);var l5=M=>M.monthly_expenses.filter(V=>!!V.loan),Z2={repaid:0,interest:0,drawn:0,adjusted:0,opened:0},S2=(M,V)=>({repaid:M.repaid+(V.repaid??0),interest:M.interest+(V.interest??0),drawn:M.drawn+(V.drawn??0),adjusted:M.adjusted+(V.adjusted??0),opened:M.opened+(V.opened??0)}),s5=M=>M.opened+M.drawn+M.adjusted-M.repaid,r0=600,d5=.005,S1=M=>Math.round(M*100)/100,p5=M=>{let{year:V,month:C,day:H}=T(M);return(V*12+C)*30+Math.min(H,30)},m5=M=>!!M.valid_from&&M.valid_from.slice(0,7)>=M.loan.balance_date.slice(0,7);function v5(M,V){let{loan:C}=M,H=p5(C.balance_date),L=p5(`${y(V)}-${String(V.getDate()).padStart(2,"0")}`),e=y(V),r=C.balance_date.slice(0,7),t=C.bookings.at(-1)?.date.slice(0,7)??"",a=M.changes.at(-1)?.from.slice(0,7)??"",A=C.balance,d=0,i=H;if(!m5(M)){let g=Math.min(C.payment_day,30),s=((H-g)%30+30)%30;d=C.balance*O(C.interest,r)*s/36e3}let m=new Map,n=[],v=H<=L?A:0,k=0,_=null,S=0,N=!1;H<=L&&m.set(r,S2(Z2,m5(M)?{opened:C.balance}:{}));for(let g=0;;g++){let s=B(r,g),{year:$,month:I}=T(`${s}-01`),W=($*12+I)*30,$1=O(C.interest,s),T1=b=>{d+=A*$1*(b-i)/36e3,i=b},g1=C.bookings.filter(b=>b.date.startsWith(s)).map(b=>({day:p5(b.date),order:{draw:1,extra:2,balance:3}[b.type],run:()=>{let G=A;return A=b.type==="draw"?S1(A+b.amount):b.type==="extra"?S1(Math.max(0,A-b.amount)):b.amount,b.type==="draw"?{drawn:b.amount}:b.type==="extra"?{repaid:G-A}:{adjusted:A-G}}})),u5=W+Math.min(C.payment_day,30);u5>H&&g1.push({day:u5,order:0,run:()=>{let b=S1(d);d=0;let G=A+b,O2=i1(M,s)?O(M,s):0,Z5=O2&&G-O2<1?G:O2,S5=A;return A=S1(G-Z5),S5>0&&A<d5&&(S=S1(Z5)),{interest:b,repaid:S5-A}}}),g1.sort((b,G)=>b.day-G.day||b.order-G.order);for(let b of g1){T1(b.day);let G=b.run();b.day<=L?(m.set(s,S2(m.get(s)??Z2,G)),v=A):k+=G.interest??0}if(T1(W+30),n.push({key:s,balance:A,forecast:s>=e}),s<e||s<t)continue;if(A<d5){let b=n.length-1;for(;b>0&&n[b-1].balance<d5;)b--;_=n[b].key;break}if(M.valid_until&&M.valid_until.slice(0,7)<=s)break;let f3=O(M,s)>A*$1/1200,g3=s<a||(C.interest.changes.at(-1)?.from.slice(0,7)??"")>s||!!M.valid_from&&M.valid_from.slice(0,7)>s;if(!f3&&!g3||g>r0){N=!0;break}}return{months:n,balance:v,past:m,paidOff:_,finalPayment:_?S:0,residual:_||N?0:A,endless:N,interestAhead:S1(k)}}var t0=12,h2=(M,V)=>{let C=B(y(V),1-t0);return[...M.past].reduce((H,[L,e])=>L>=C?S2(H,e):H,Z2)},c3=M=>M.reduce((V,C)=>S2(V,C),Z2);function u3(M,V,C,H){if(!M.length)return[];let L=M.map(n=>n.loan.balance_date.slice(0,7)),e=L.filter((n,v)=>!m5(M[v])),r=e.length?e.reduce((n,v)=>n>v?n:v):L.reduce((n,v)=>n<v?n:v),t=y(C),a=B(t,H),A=V.map(n=>n.months.at(-1).key),d=[A.reduce((n,v)=>n>v?n:v),a].sort()[0],i=V.map(n=>new Map(n.months.map(v=>[v.key,v.balance]))),m=[];for(let n=r;n<=d;n=B(n,1)){let v=i.reduce((k,_,S)=>k+(_.get(n)??(n>A[S]?V[S].months.at(-1).balance:0)),0);m.push({key:n,balance:S1(v),forecast:n>=t})}return m}var f2=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(M=>M.toString(16).padStart(2,"0")).join("");var Z3=120,X=class extends h{constructor(){super(...arguments);this.amount="";this.date="";this.note="";this.busy=!1;this.closeSheet=()=>this.renderRoot.querySelector("fb-sheet")?.close();this.add=async(C,H)=>{C.preventDefault();let L=w(this.amount);if(!/\d/.test(this.amount)||!L&&this.adding!=="balance")return this.amountInput?.focus();let e={id:f2(),type:this.adding,date:this.date,amount:L,note:this.note.trim()||null};this.busy=!0;let r=await this.store.attempt(()=>this.saveBookings(H.id,t=>[...t,e]),{text:this.t("booking.booked",{text:`${this.t(`loan.${e.type}`)} · ${this.format.money(L)}`}),undo:()=>this.saveBookings(H.id,t=>t.filter(a=>a.id!==e.id))});this.busy=!1,r&&(this.adding=void 0)}}show(C){this.open=C,this.adding=void 0}since(C,H){let L=B(y(H),-11),e=C.map(r=>r.loan.balance_date).reduce((r,t)=>r<t?r:t);return e.slice(0,7)<L?this.t("loan.last_year"):this.t("loan.since",{date:this.format.day(R(e))})}outlook(C,H){let{t:L,format:e}=this;if(H.balance<.005&&H.paidOff)return o`<span class="down">${L("loan.done")}</span>`;if(H.endless)return o`<span class="up">${L("loan.endless")}</span>`;if(H.paidOff){let r=e.month(H.paidOff);return C.loan.type==="credit_line"?o`<span>${L("loan.paid_off_line",{month:r})}</span>`:o`<span>${L("loan.paid_off",{month:r})}${H.finalPayment?`, ${L("loan.final_payment",{amount:e.money(H.finalPayment)})}`:""}</span>`}return o`<span class="up">${L("loan.residual",{amount:e.money(H.residual),month:e.month(H.months.at(-1).key)})}</span>`}direction(C){let{t:H,format:L}=this,e=s5(C);return Math.abs(e)<.005?o`<span class="soft">${H("loan.unchanged")}</span>`:o`<span class=${e>0?"up":"down"}>${e>0?"▲":"▼"} ${H(e>0?"loan.rose":"loan.fell",{amount:L.money(Math.abs(e))})}</span>`}facts(C){let{t:H,format:L}=this,e=(r,t)=>Math.abs(t)<.005?p:o`<dt>${r}</dt><dd class="num">${L.money(t)}</dd>`;return o`<dl class="facts">
      ${e(H("loan.repaid"),-C.repaid)}${e(H("loan.drawn"),C.drawn)}${e(H("loan.opened"),C.opened)}${e(H("loan.adjusted"),C.adjusted)}
      <dt class="sum">${H("loan.change")}</dt><dd class="sum num">${L.money(s5(C))}</dd>
      ${e(H("loan.interest_paid"),C.interest)}
    </dl>`}drawnAgain(C,H){if(C.loan.type!=="credit_line"||H.drawn<.005)return p;let{t:L,format:e}=this,r=H.drawn>=H.repaid;return o`<span class=${r?"up":""}>${L(r?"loan.drawn_all":"loan.drawn_part",{drawn:e.money(H.drawn),repaid:e.money(H.repaid)})}</span>`}summary(C,H,L){let{t:e,format:r}=this,t=c3(H.map(a=>h2(a,L)));return o`<section class="card">
      <h2>${e("loan.total")}</h2>
      <div><p class="hero num">${r.money(H.reduce((a,A)=>a+A.balance,0))}</p><p>${this.direction(t)} <span class="soft">${this.since(C,L)}</span></p></div>
      <fb-debt-chart .months=${u3(C,H,L,Z3)} .t=${e} .format=${r}></fb-debt-chart>
      ${this.facts(t)}
    </section>`}row(C,H,L){let{t:e,format:r}=this,t=this.store.data.people.find(A=>A.id===C.person_id),a=h2(H,L);return o`<li><button type="button" class="loan" @click=${()=>this.show({sheet:"detail",id:C.id})}>
      <span class="line"><strong>${C.description}</strong><strong class="num">${r.money(H.balance)}</strong></span>
      <span class="meta soft small">
        <span class="person" style="--person:${j(t?.color??0)}">${t?.name??"—"}</span>
        <span>${e(`loan.${C.loan.type}`)}</span><span>${r.plain(O(C.loan.interest,y(L)))} %</span>
        <span>${e("loan.instalment",{amount:r.money(O(C,y(L)))})}</span>
        ${C.loan.limit?o`<span>${e("loan.available",{amount:r.money(Math.max(0,C.loan.limit-H.balance))})}</span>`:p}
      </span>
      <span class="line small">${this.outlook(C,H)}</span>
      ${C.loan.type==="credit_line"?o`<span class="line small">${this.drawnAgain(C,a)}</span>`:p}
    </button></li>`}startAdding(C){this.adding=C,this.amount="",this.note="",this.date=D(new Date),this.updateComplete.then(()=>this.amountInput?.focus())}saveBookings(C,H){let{loan:L}=l5(this.store.data).find(e=>e.id===C);return this.store.patchContract("monthly_expenses",C,{loan:{...L,bookings:H(L.bookings)}})}drop(C,H){this.store.attempt(()=>this.saveBookings(C.id,L=>L.filter(e=>e.id!==H.id)),{text:this.t("booking.deleted",{text:`${this.t(`loan.${H.type}`)} · ${this.format.money(H.amount)}`}),undo:()=>this.saveBookings(C.id,L=>[...L,H])})}detail(C,H){let{t:L,format:e,adding:r}=this,t=v5(C,H),a=h2(t,H),A=B(y(H),Z3),d=m=>m.target.value,i=C.loan.type==="credit_line"?["draw","extra","balance"]:["extra","balance"];return o`
      <div><p class="hero num">${e.money(t.balance)}</p><p class="small">${this.outlook(C,t)}</p></div>
      <div class="btn-row">${i.map(m=>o`<button type="button" class="chip" aria-pressed=${m===r} @click=${()=>m===r?this.adding=void 0:this.startAdding(m)}>${L(`loan.add_${m}`)}</button>`)}</div>
      ${r?o`<form @submit=${m=>this.add(m,C)}>
            <p class="soft small">${L(`loan.${r}_help`)}</p>
            <div class="fields">
              <label class="field">${L(r==="balance"?"loan.balance":"field.amount")}
                <input id="loan-amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${e.decimal(0)} .value=${this.amount} @input=${m=>this.amount=d(m)} /></label>
              <label class="field">${L("field.date")}
                <input class="input" type="date" required min=${C.loan.balance_date} .value=${this.date} @input=${m=>this.date=d(m)} /></label>
              <label class="field wide">${L("field.note")}
                <input class="input" maxlength="200" autocomplete="off" .value=${this.note} @input=${m=>this.note=d(m)} /></label>
            </div>
            <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${L("common.save")}</button></div>
          </form>`:p}
      <fb-debt-chart .months=${t.months.filter(m=>m.key<=A)} .t=${L} .format=${e}></fb-debt-chart>
      <div class="group"><h3>${this.since([C],H)}</h3><p class="small">${this.drawnAgain(C,a)}</p>${this.facts(a)}</div>
      ${t.interestAhead>0&&!t.endless?o`<p class="soft small">${L("loan.interest_ahead",{amount:e.money(t.interestAhead)})}</p>`:p}
      ${C.loan.bookings.length?o`<div class="group"><h3>${L("loan.bookings")}</h3><ul class="bookings">${[...C.loan.bookings].reverse().map(m=>o`<li><span>${L(`loan.${m.type}`)} <span class="soft small">${e.day(R(m.date))}${m.note?` · ${m.note}`:""}</span></span>
              <span class="num">${e.money(m.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${L("booking.delete")}: ${L(`loan.${m.type}`)} ${e.money(m.amount)}`} @click=${()=>this.drop(C,m)}>${f(A1)}</button></li>`)}</ul></div>`:p}
      <p class="soft small">${L("loan.estimate")}</p>
      <div class="btn-row">
        <button type="button" class="btn" @click=${()=>this.show({sheet:"edit",id:C.id})}>${L("loan.edit")}</button>
        <button type="button" class="btn btn--quiet" @click=${()=>this.show({sheet:"stop",id:C.id})}>${L("loan.stop")}</button>
      </div>`}sheet(C,H){let{open:L,t:e,store:r,format:t}=this;if(!L)return p;let a="id"in L?C.find(i=>i.id===L.id):void 0;if(L.sheet!=="new"&&!a)return p;let A=async()=>{let{loan:i}=a,m=n=>r.patchContract("monthly_expenses",a.id,{loan:n});await r.attempt(()=>m(null),{text:e("loan.stopped",{name:a.description}),undo:()=>m(i)})&&this.closeSheet()},d=L.sheet==="new"?e("loan.new"):L.sheet==="edit"?e("loan.edit"):L.sheet==="stop"?e("loan.stop"):a.description;return o`<fb-sheet .heading=${d} .closeLabel=${e("common.close")} @closed=${()=>this.open=void 0}>
      ${L.sheet==="detail"?this.detail(a,H):L.sheet==="stop"?o`<p>${e("loan.stop_help",{name:a.description})}</p>
              <div class="btn-row"><button type="button" class="btn btn--danger" @click=${A}>${e("loan.stop")}</button>
                <button type="button" class="btn" @click=${()=>this.show({sheet:"detail",id:a.id})}>${e("common.cancel")}</button></div>`:o`<fb-loan-form .entry=${a} .store=${r} .t=${e} .format=${t}
              @done=${()=>a?this.show({sheet:"detail",id:a.id}):this.closeSheet()}></fb-loan-form>`}
    </fb-sheet>`}render(){let{t:C}=this,H=new Date,L=l5(this.store.data),e=L.map(r=>({r,c:v5(r,H)})).sort((r,t)=>t.c.balance-r.c.balance);return o`<div class="stack">
      ${e.length?o`${this.summary(e.map(r=>r.r),e.map(r=>r.c),H)}
            <section class="card loans"><ul>${e.map(({r,c:t})=>this.row(r,t,H))}</ul></section>`:o`<section class="card"><h2>${C("loan.empty_title")}</h2><p class="soft">${C("loan.empty")}</p></section>`}
      <button type="button" class="btn add" @click=${()=>this.show({sheet:"new"})}>${f(Y)}${C("loan.new")}</button>
      ${this.sheet(L,H)}
    </div>`}};X.styles=[Z,c`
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
    `],l([x()],X.prototype,"open",2),l([x()],X.prototype,"adding",2),l([x()],X.prototype,"amount",2),l([x()],X.prototype,"date",2),l([x()],X.prototype,"note",2),l([x()],X.prototype,"busy",2),l([n1("#loan-amount")],X.prototype,"amountInput",2);var i0={people:{title:"count.people",new:"master.new_person"},expense_categories:{title:"master.expense_categories",new:"master.new_category",help:"master.savings_help"},income_categories:{title:"count.income_categories",new:"master.new_category"}},M1=class extends h{constructor(){super(...arguments);this.collection="people";this.deleting=!1;this.target="";this.busy=!1}get items(){return[...this.store.data[this.collection]].sort((C,H)=>C.name.localeCompare(H.name))}usage(C){let H=this.store.data,L=this.collection==="people"?"person_id":"category_id",e=r=>r.filter(t=>t[L]===C).length;return{expenses:this.collection==="income_categories"?0:e(H.monthly_expenses)+e(H.periodic_expenses)+e(H.variable_expenses),income:this.collection==="expense_categories"?0:e(H.income)}}edit(C){this.open={...C,limitText:C.limit?this.format.decimal(C.limit):""},this.deleting=!1,this.target=""}close(){this.renderRoot.querySelector("fb-sheet")?.close()}async run(C){this.busy=!0;let H=await this.store.attempt(C);this.busy=!1,H&&this.close()}render(){let{t:C}=this,H=i0[this.collection];return o`<section class="card">
      <div class="head"><h2>${C(H.title)}</h2>
        <button type="button" class="btn btn--small" aria-label=${C(H.new)} @click=${()=>this.edit({name:"",is_savings:!1})}>${f(Y)}${C("contract.new")}</button></div>
      <ul>${this.items.map(L=>{let{expenses:e,income:r}=this.usage(L.id);return o`<li><button type="button" class="row" @click=${()=>this.edit(L)}>
          <span>${"color"in L?o`<span class="person" style="--person:${j(L.color)}">${L.name}</span>`:L.name}
            ${"is_savings"in L&&L.is_savings?o`<span class="soft small">· ${C("master.savings")}</span>`:p}
            ${"limit"in L&&L.limit?o`<span class="soft small">· ${C("limit.limit",{amount:this.format.money(L.limit)})}</span>`:p}</span>
          <span class="soft small num">${C("master.entries",{n:e+r})}</span>
        </button></li>`})}</ul>
      ${H.help?o`<p class="soft small">${C(H.help)}</p>`:p}
      ${this.open?o`<fb-sheet .heading=${this.deleting?C("master.delete_title",{name:this.open.name}):C(this.open.id?"master.edit":H.new)}
          .closeLabel=${C("common.close")} @closed=${()=>this.open=void 0}>
          ${this.deleting?this.removal(this.open.id):this.form(this.open)}
        </fb-sheet>`:p}
    </section>`}form(C){let{t:H,store:L,collection:e}=this;return o`<form @submit=${t=>{t.preventDefault();let{id:a,name:A,is_savings:d,limitText:i}=C;this.run(()=>L.saveMaster(e,{...a&&{id:a},name:A.trim(),...e==="expense_categories"&&{is_savings:d,limit:w(i??"")||null}}))}}>
      <label class="field">${H("master.name")}
        <input class="input" required maxlength="80" autocomplete="off" pattern=".*\\S.*" autofocus .value=${C.name}
          @input=${t=>this.open={...C,name:t.target.value}} />
      </label>
      ${e==="expense_categories"?o`<label class="field">${H("limit.field")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${H("limit.none")} .value=${C.limitText??""}
                @input=${t=>this.open={...C,limitText:t.target.value}} /></label>
            <p class="soft small">${H("limit.help")}</p>
            <label class="check"><input type="checkbox" .checked=${!!C.is_savings}
              @change=${t=>this.open={...C,is_savings:t.target.checked}} />${H("master.is_savings")}</label>`:p}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${H("common.save")}</button>
        ${C.id?o`<button type="button" class="btn btn--quiet" @click=${()=>this.deleting=!0}>${H("master.delete")}</button>`:p}
      </div>
    </form>`}removal(C){let{t:H,store:L,collection:e,target:r}=this,{expenses:t,income:a}=this.usage(C),A=this.items.filter(d=>d.id!==C);return e!=="income_categories"&&!A.length?o`<p>${H("master.last")}</p>`:e==="people"&&t?o`<p>${H("master.person_in_use",{n:t})}</p>`:o`
      ${t?o`<label class="field">${H("master.move",{n:t})}
            <select class="input" @change=${d=>this.target=d.target.value}>
              <option value="">${H("master.choose")}</option>
              ${A.map(d=>o`<option value=${d.id} .selected=${d.id===r}>${d.name}</option>`)}
            </select></label>`:o`<p>${H(a?"master.income_lost":"master.unused",{n:a})}</p>`}
      <div class="btn-row">
        <button type="button" class="btn btn--danger" ?disabled=${this.busy||t>0&&!r}
          @click=${()=>this.run(()=>L.deleteMaster(e,C,r||null,a>0))}>${H("master.delete")}</button>
        <button type="button" class="btn" @click=${()=>this.deleting=!1}>${H("common.cancel")}</button>
      </div>`}};M1.styles=[Z,c`
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      li + li { border-top: 1px solid var(--border); }
      .row { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-2) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
    `],l([u()],M1.prototype,"collection",2),l([x()],M1.prototype,"open",2),l([x()],M1.prototype,"deleting",2),l([x()],M1.prototype,"target",2),l([x()],M1.prototype,"busy",2);var J1=class extends h{step(V){this.store.showMonth(B(this.store.month,V))}render(){let V=this.t;return o`
      <button type="button" class="icon-btn" aria-label=${V("month.previous")} @click=${()=>this.step(-1)}>${f(J2)}</button>
      <button type="button" class="name" title=${V("month.today")} aria-live="polite" @click=${()=>this.store.showMonth(y(new Date))}>
        ${this.format.month(this.store.month)}
      </button>
      <button type="button" class="icon-btn" aria-label=${V("month.next")} @click=${()=>this.step(1)}>${f(C5)}</button>
    `}};J1.styles=[Z,c`
      :host { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
    `];var C2=class extends h{get month(){return this.store.month}render(){let V=this.store.data,C=d2(V,this.month),H=new Date;return o`<div class="grid">
        <div class="stack">${this.settlement(V,C)}${this.limits(V,H)}${this.specials(V)}${this.comingUp(V,H)}</div>
        ${this.table(V,C)}
      </div>`}settlement(V,C){let H=this.t,L=V.household.variable_enabled,e=U2(V.people,q5(C.baseLoad.balance,C.consumption.balance)),r=C.baseLoad.total+C.consumption.total<.005;return o`<section class="card">
      <h2>${H("settle.title")}</h2>
      ${!C.totalIncome&&!r?o`<p class="soft">${H("settle.no_income")}</p>`:o`
            ${e.length?e.map(t=>o`<div>
                    <p class="transfer__amount num">${this.format.money(t.amount)}</p>
                    <p>${H("settle.pays",{from:t.from.name,to:t.to.name})}</p>
                  </div>`):o`<p class="even">${f(Y2)}${H("settle.even")}</p>`}
            ${this.settlePart(V,"base_load",C.baseLoad.balance)}
            ${L?this.settlePart(V,"consumption",C.consumption.balance):p}
          `}
    </section>`}settlePart(V,C,H){let L=this.t,e=U2(V.people,H),r=V.monthly_settlements.find(d=>d.part===C&&d.month.slice(0,7)===this.month),t=r&&this.format.money(r.amount),a=e.reduce((d,i)=>d+i.amount,0),A=r&&e.length===1&&r.payer_id!==null&&r.payer_id!==e[0].from.id;return o`<div class="part">
      <h3>${L(`settle.${C}`)}</h3>
      ${e.length?e.map(d=>o`<p class="line"><span class="who">${d.from.name} ${f(K2)} ${d.to.name}</span>
              <span class="num">${this.format.money(d.amount)}</span></p>`):o`<p>${L("settle.even")}</p>`}
      <p class="soft small">
        ${r?r.settled_at?L("settle.done",{date:this.format.day(new Date(r.settled_at)),amount:t}):L("settle.done_undated",{amount:t}):L(C==="consumption"&&this.month===y(new Date)?"settle.running":"settle.open")}
        ${r&&(A||Math.abs(r.amount-a)>.005)?o`<strong>${L("settle.changed")}</strong>`:p}
      </p>
      <button type="button" class="btn btn--small" @click=${()=>this.toggle(C,e,!!r)}>
        ${L(r?"settle.unmark":"settle.mark")}
      </button>
    </div>`}toggle(V,C,H){let{store:L,month:e}=this,r=C.length===1?C[0]:void 0,t=Math.round(C.reduce((a,A)=>a+A.amount,0)*100)/100;L.attempt(()=>H?L.unsettle(e,V):L.settle(e,V,t,r?.from.id??null,r?.to.id??null))}limits(V,C){let{t:H,format:L}=this,e=l2(V,this.month);if(!e.length)return p;let r=L3(this.month,C);return o`<section class="card">
      <div><h2>${H("limit.title")}</h2>${r?o`<p class="soft small">${H(r===1?"limit.last_day":"limit.days",{n:r})}</p>`:p}</div>
      ${e.map(t=>v2(t,H,L))}
    </section>`}specials(V){let{t:C,format:H}=this,L=[...V.monthly_expenses,...V.periodic_expenses].flatMap(e=>e.specials.filter(r=>r.date.startsWith(this.month)).map(r=>({r:e,s:r})));return L.length?o`<section class="card">
      <h2>${C("special.title")}</h2>
      ${L.map(({r:e,s:r})=>o`<p class="line"><span>${e.description} <span class="soft small">${r.note??C(r.amount<0?"special.refund":"special.cost")}, ${H.day(R(r.date))}</span></span><span class="num">${H.money(r.amount)}</span></p>`)}
    </section>`:p}comingUp(V,C){let H=this.t,L=X5(V,C),e=j5(V,C);return!L.length&&!e.length?p:o`<section class="card">
      ${L.length?o`<div class="coming">${f(H5)}
            <div>
              <h3>${H("coming.deadlines")}</h3>
              ${L.map(r=>o`<p class="line"><span>${r.expense.description}</span>
                  <span class="num ${I5(r.deadline,C)<=7?"minus":"soft"}">${H("coming.until",{date:this.format.day(r.deadline)})}</span></p>`)}
            </div>
          </div>`:p}
      ${e.length?o`<div class="coming">${f(q2)}
            <div>
              <h3>${H("coming.payments")}</h3>
              ${e.map(r=>o`<p class="line"><span>${r.expense.description} <span class="soft small">${this.format.day(r.date)}</span></span>
                  <span class="num">${this.format.money(r.amount)}</span></p>`)}
            </div>
          </div>`:p}
    </section>`}table(V,C){let H=this.t,L=V.people,e=[["table.own_fixed",C.ownFixed],["table.own_periodic",C.ownPeriodic],["table.own_variable",C.ownVariable],["table.shared_fixed",C.sharedFixed],["table.shared_periodic",C.sharedPeriodic],["table.shared_variable",C.sharedVariable],["table.balance_base",C.baseLoad.balance],["table.balance_variable",C.consumption.balance],["table.savings",C.savings]],r=(a,A)=>o`<td class="num ${A&&a<-.005?"minus":""}">${this.format.money(a)}</td>`,t=(a,A,d=!1)=>o`<tr class=${d?"sum":""}>
      <th scope="row">${H(a)}</th>
      ${L.map(i=>r(A[i.id],d))}${r(y1(A),d)}
    </tr>`;return o`<section class="card">
      <h2>${H("table.title")}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${H("table.position")}</th>
            ${L.map(a=>o`<th scope="col">${a.name}</th>`)}<th scope="col">${H("common.total")}</th></tr></thead>
          <tbody>
            ${t("table.income",C.income,!0)}
            <tr><th scope="row">${H("table.share")}</th>
              ${L.map(a=>o`<td class="num">${this.format.percent(C.share[a.id])}</td>`)}<td></td></tr>
            ${e.filter(([,a])=>L.some(A=>Math.abs(a[A.id])>.005)).map(([a,A])=>t(a,A))}
            ${t("table.expenses",C.expenses,!0)}
            ${t("table.budget",C.budget,!0)}
          </tbody>
        </table>
      </div>
    </section>`}};C2.styles=[Z,s2,c`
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
    `];var o0=[7,14,30,60],h1=class extends h{constructor(){super(...arguments);this.busy=!1}connectedCallback(){super.connectedCallback(),this.load()}load(){return this.store.attempt(async()=>this.value=await this.store.reminders())}async save(C){let H={...this.value,...C};this.value=H,await this.store.attempt(()=>this.store.setReminders(H.recipients,H.days))||await this.load()}async test(){this.busy=!0,await this.store.attempt(()=>this.store.testReminders(),{text:this.t("remind.sent")}),this.busy=!1}render(){let{t:C,value:H}=this;if(!H)return p;let{recipients:L,days:e,options:r}=H,t=(a,A)=>this.save({recipients:A?[...L,a]:L.filter(d=>d!==a)});return o`<section class="card">
      <h2>${C("remind.title")}</h2>
      <p class="soft">${C("remind.text")}</p>
      ${r.length?o`<div class="group" role="group" aria-labelledby="who"><span class="label" id="who">${C("remind.recipients")}</span>
            ${r.map(a=>o`<label class="check"><input type="checkbox" .checked=${K(L.includes(a.action))}
                @change=${A=>t(a.action,A.target.checked)} />${a.name}</label>`)}</div>`:o`<p>${C("remind.none")}</p>`}
      ${L.length?o`<label class="field">${C("remind.days")}
              <select class="input" @change=${a=>this.save({days:+a.target.value})}>
                ${o0.map(a=>o`<option value=${a} .selected=${a===e}>${C("notice.days",{n:a})}</option>`)}
              </select></label>
            <button type="button" class="btn" ?disabled=${this.busy} @click=${this.test}>${C("remind.test")}</button>`:p}
    </section>`}};h1.styles=[Z,c`
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; cursor: pointer; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
      .btn { align-self: flex-start; }
    `],l([x()],h1.prototype,"value",2),l([x()],h1.prototype,"busy",2);var S3=(M,V)=>{let C=V?";":",",H=L=>L===null?"":typeof L=="number"?V?String(L).replace(".",","):String(L):/[";,\r\n]/.test(L)?`"${L.replaceAll('"','""')}"`:L;return"\uFEFF"+M.map(L=>L.map(H).join(C)).join(`\r
`)},h3=(M,V,C,H)=>{let L=(n,v)=>n.find(k=>k.id===v)?.name??"",e=n=>L(M.people,n),r=n=>L(M.expense_categories,n),t=(...n)=>n.map(v=>C(`csv.${v}`)),a=n=>Math.round(n*100)/100;if(V==="income")return[t("month","person","category","amount"),...[...M.income].sort((n,v)=>n.month.localeCompare(v.month)).map(n=>[n.month.slice(0,7),e(n.person_id),L(M.income_categories,n.category_id),n.amount])];if(V==="specials")return[t("date","description","category","person","kind","amount","note"),...[...M.monthly_expenses,...M.periodic_expenses].flatMap(n=>n.specials.map(v=>({r:n,s:v}))).sort((n,v)=>n.s.date.localeCompare(v.s.date)).map(({r:n,s:v})=>[v.date,n.description,r(n.category_id),e(n.person_id),C(`kind.${n.kind}`),v.amount,v.note])];if(V==="bookings")return[t("date","category","place","person","kind","amount","note"),...[...M.variable_expenses].sort((n,v)=>n.date.localeCompare(v.date)).map(n=>[n.date,r(n.category_id),n.place,e(n.person_id),C(`kind.${n.kind}`),n.amount,n.note])];let A=n=>O(n,y(H)),d=n=>[n.description,r(n.category_id),e(n.person_id),C(`kind.${n.kind}`),A(n)],i=n=>[n.amount.toFixed(2),...n.changes.map(v=>`${v.from.slice(0,7)}: ${v.amount.toFixed(2)}`)].join(", "),m=n=>[n.valid_from,n.valid_until,n.notice_period_days,n.renewal_date,n.changes.length?i(n):null];return[t("type","description","category","person","kind","amount","interval","due","per_month","valid_from","valid_until","notice","renewal","changes"),...M.monthly_expenses.map(n=>[C("csv.monthly"),...d(n),1,null,A(n),...m(n)]),...M.periodic_expenses.map(n=>[C("csv.periodic"),...d(n),n.interval_months,D(a1(n,H)),a(A(n)/n.interval_months),...m(n)])]};async function x5(M,V,C){let H=new File([V],M,{type:C});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[H]}))try{await navigator.share({files:[H]});return}catch(r){if(r instanceof DOMException&&r.name==="AbortError")return}let L=URL.createObjectURL(H),e=Object.assign(document.createElement("a"),{href:L,download:M});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(L),6e4)}var a0=["people","expense_categories","income_categories"],A0=["expenses","specials","bookings","income"],H2=class extends h{set(V){this.store.attempt(()=>this.store.setHousehold(V)).then(()=>this.requestUpdate())}household(){let{t:V}=this,{name:C,mode:H,variable_enabled:L}=this.store.data.household,e=r=>o`<label class="option">
      <input type="radio" name="mode" .checked=${K(H===r)} @change=${()=>this.set({mode:r})} />
      <span>${V(`settings.${r}`)}</span><span class="soft small">${V(`settings.${r}_help`)}</span>
    </label>`;return o`<section class="card">
      <h2>${V("settings.household")}</h2>
      <label class="field">${V("master.name")}
        <input class="input" maxlength="80" autocomplete="off" .value=${K(C)}
          @change=${r=>{let t=r.target;t.value.trim()?this.set({name:t.value.trim()}):t.value=C}} />
      </label>
      <div class="group" role="radiogroup" aria-labelledby="mode"><span class="label" id="mode">${V("settings.mode")}</span>${e("accrual")}${e("cash")}</div>
      <label class="option">
        <input type="checkbox" .checked=${K(L)} @change=${r=>this.set({variable_enabled:r.target.checked})} />
        <span><strong>${V("settings.variable")}</strong></span><span class="soft small">${V("settings.variable_help")}</span>
      </label>
    </section>`}exports(){let{t:V,store:C}=this,H=C.data,L=D(new Date),e=()=>x5(`familienbudget-${L}.json`,JSON.stringify({format:2,created_at:new Date().toISOString(),...H},null,2),"application/json"),r=a=>x5(`familienbudget-${V(`csv.file_${a}`)}-${L}.csv`,S3(h3(H,a,A=>V(A),new Date),V("csv.german")==="1"),"text/csv"),t=(a,A)=>o`<button type="button" class="btn" @click=${A}>${f(V5)}${a}</button>`;return o`
      <section class="card">
        <h2>${V("export.title")}</h2>
        <p class="soft">${V("export.text")}</p>
        <div class="btn-row">${t(V("export.button"),e)}</div>
      </section>
      <section class="card">
        <h2>${V("csv.title")}</h2>
        <p class="soft">${V("csv.text")}</p>
        <div class="btn-row">${A0.filter(a=>(a!=="bookings"||H.variable_expenses.length)&&(a!=="specials"||[...H.monthly_expenses,...H.periodic_expenses].some(A=>A.specials.length))).map(a=>t(V(`csv.${a}`),()=>r(a)))}</div>
      </section>`}render(){let{store:V,t:C,format:H}=this;return o`<div class="stack">
      <h1>${C("tab.settings")}</h1>
      ${this.household()}
      ${a0.map(L=>o`<fb-master-list .collection=${L} .store=${V} .t=${C} .format=${H}></fb-master-list>`)}
      <fb-reminder-settings .store=${V} .t=${C} .format=${H}></fb-reminder-settings>
      ${this.exports()}
      <fb-import-card replace .store=${V} .t=${C} .format=${H}></fb-import-card>
    </div>`}};H2.styles=[Z,c`
      .option { display: grid; grid-template-columns: auto 1fr; gap: 0 var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { grid-column: 2; }
    `];var n0=10,d1=class extends h{constructor(){super(...arguments);this.names=["",""];this.error="";this.busy=!1;this.submit=async C=>{C.preventDefault(),this.busy=!0,this.error="";try{await this.store.start(this.names.map(H=>H.trim()).filter(Boolean))}catch(H){this.error=B1(H)}this.busy=!1}}render(){let C=this.t;return o`<div class="stack">
      <h1>${C("setup.title")}</h1>
      <p class="soft">${C("setup.text")}</p>
      <fb-import-card .store=${this.store} .t=${C} .format=${this.format}></fb-import-card>
      <section class="card">
        <h2>${C("setup.fresh")}</h2>
        <p class="soft">${C("setup.fresh_text")}</p>
        <form @submit=${this.submit}>
          ${this.names.map((H,L)=>o`<label class="field">${C("setup.person",{n:L+1})}
              <input class="input" maxlength="80" autocomplete="off" .value=${H}
                @input=${e=>this.names=this.names.with(L,e.target.value)} />
            </label>`)}
          <button type="button" class="btn" ?disabled=${this.names.length>=n0} @click=${()=>this.names=[...this.names,""]}>
            ${f(Y)}${C("setup.add_person")}
          </button>
          ${this.error?o`<p class="error-text" role="alert">${this.error}</p>`:p}
          <button class="btn btn--primary" ?disabled=${this.busy||!this.names.some(H=>H.trim())}>${C("setup.start")}</button>
        </form>
      </section>
    </div>`}};d1.styles=[Z,c`form { display: contents; } .btn { align-self: flex-start; }`],l([x()],d1.prototype,"names",2),l([x()],d1.prototype,"error",2),l([x()],d1.prototype,"busy",2);var p1=class extends E{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return o`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${f(K1)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};p1.styles=[Z,c`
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
    `],l([u()],p1.prototype,"heading",2),l([u({attribute:"close-label"})],p1.prototype,"closeLabel",2),l([n1("dialog")],p1.prototype,"dialog",2);var z=class extends h{constructor(){super(...arguments);this.type="monthly_expenses";this.contractId="";this.amount="";this.refund=!1;this.date=D(new Date);this.note="";this.busy=!1;this.add=async C=>{C.preventDefault();let H=w(this.amount);if(!H||!this.date)return this.amountInput.focus();let L=this.contract.specials,e={id:f2(),date:this.date,amount:this.refund?-H:H,note:this.note.trim()||null};this.busy=!0;let r=await this.store.attempt(()=>this.save([...L,e]),{text:this.t("booking.booked",{text:this.format.money(e.amount)}),undo:()=>this.save(this.contract.specials.filter(t=>t.id!==e.id))});this.busy=!1,r&&(this.amount="",this.note="")}}get contract(){return this.store.data[this.type].find(C=>C.id===this.contractId)}save(C){return this.store.patchContract(this.type,this.contractId,{specials:C})}drop(C){this.store.attempt(()=>this.save(this.contract.specials.filter(H=>H.id!==C.id)),{text:this.t("booking.deleted",{text:this.format.money(C.amount)}),undo:()=>this.save([...this.contract.specials,C])})}render(){let{t:C,format:H,contract:L}=this;if(!L)return p;let e=r=>r.target.value;return o`<div class="stack">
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
      ${L.specials.length?o`<ul>${[...L.specials].reverse().map(r=>o`<li><span>${r.note??C(r.amount<0?"special.refund":"special.cost")} <span class="soft small">${H.day(R(r.date))}</span></span>
              <span class="num">${H.money(r.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${C("booking.delete")}: ${H.money(r.amount)}, ${H.day(R(r.date))}`} @click=${()=>this.drop(r)}>${f(A1)}</button></li>`)}</ul>`:p}
    </div>`}};z.styles=[Z,c`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 52px; }
      li + li { border-top: 1px solid var(--border); }
      li span:first-child { overflow-wrap: anywhere; }
      .stack { gap: var(--sp-5); }
    `],l([u()],z.prototype,"type",2),l([u()],z.prototype,"contractId",2),l([x()],z.prototype,"amount",2),l([x()],z.prototype,"refund",2),l([x()],z.prototype,"date",2),l([x()],z.prototype,"note",2),l([x()],z.prototype,"busy",2),l([n1("#amount")],z.prototype,"amountInput",2);var d0={type:"",person:"",kind:""},p0={monthly:"monthly_expenses",periodic:"periodic_expenses",variable:"variable_expenses"},P1=class extends h{constructor(){super(...arguments);this.filter=d0}get filtered(){return!!(this.filter.type||this.filter.person||this.filter.kind)}filters(){let{t:C,filter:H}=this,{people:L,household:e}=this.store.data,r=(t,a,A)=>o`<label class="field small">${C(t)}
      <select class="input" @change=${d=>this.filter={...H,[a]:d.target.value}}>
        ${[["",C("common.all")],...A].map(([d,i])=>o`<option value=${d} .selected=${d===H[a]}>${i}</option>`)}
      </select>
    </label>`;return o`<div class="filters">
      ${r("expenses.segments","type",[["monthly",C("expenses.monthly")],["periodic",C("expenses.periodic")],...e.variable_enabled?[["variable",C("expenses.variable")]]:[]])}
      ${r("field.contract_payer","person",L.map(t=>[t.id,t.name]))}
      ${r("field.kind","kind",[["shared",C("kind.shared")],["own",C("kind.own")]])}
    </div>`}legend(){return o`<div class="legend small">${this.store.data.people.map(C=>o`<span class="person" style="--person:${j(C.color)}">${C.name}</span>`)}</div>`}bars(C,H,L){let{format:e}=this,r=this.store.data.people,t=C.reduce((A,d)=>A+d.total,0),a=Math.max(...C.map(A=>A.total));return o`<div class="bars">
      ${C.map(A=>o`<details>
          <summary>
            <span class="head"><span>${A.name}</span><strong class="num">${e.money(A.total)}</strong></span>
            <span class="bar" style="width:${A.total/a*100}%" aria-hidden="true">
              ${r.filter(d=>A.people[d.id]>0).map(d=>o`<i style="flex:${A.people[d.id]};--person:${j(d.color)}"></i>`)}
            </span>
            <span class="head soft small">${H(A,t)}</span>
          </summary>
          <div class="detail">
            ${r.map(d=>o`<p class="line small"><span class="person" style="--person:${j(d.color)}">${d.name}</span><span class="num">${e.money(A.people[d.id]??0)}</span></p>`)}
            ${L?.(A)??p}
          </div>
        </details>`)}
      <p class="line total" style="padding-top:var(--sp-3)"><span>${this.t("common.total")}</span><span class="num">${e.money(t)}</span></p>
    </div>`}comparison(C){let{t:H,format:L}=this,e=this.store.data.expense_categories.find(a=>a.id===C.id)?.limit;if(e&&!this.filtered){let a=C.total-e;return o`<span class=${a>.005?"up":""}>${a>.005?H("limit.over",{amount:L.money(a)}):H("limit.limit",{amount:L.money(e)})}</span>`}if(C.average<.005)return p;let r=C.total-C.average,t=Math.abs(r)>C.average*.15&&Math.abs(r)>5;return o`<span>${H("stats.average",{amount:L.money(C.average)})}
      ${t?o`<span class=${r>0?"up":"down"}>${r>0?"▲":"▼"} ${L.money(Math.abs(r))}</span>`:p}</span>`}show(C){let H={category:C.id,segment:p0[this.filter.type||C.mainType]};this.dispatchEvent(new CustomEvent("show-category",{detail:H}))}render(){let{t:C,format:H,store:L,filter:e}=this,r=L.data,t=H.month(L.month),{year:a}=T(`${L.month}-01`),A=C3(r,L.month,e),d=H3(r,L.month,e,C("stats.no_place"),C("stats.other_places")),i=n=>(v,k)=>o`<span>${C(n,{percent:H.percent(v.total/k)})}</span>`,m=o`<p class="soft">${C(this.filtered?"expenses.no_match":"expenses.empty")}</p>`;return o`<div class="stack">
      ${this.filters()}
      <div class="grid">
        <section class="card">
          <h2>${C("stats.categories",{month:t})}</h2>
          ${A.length?o`${this.legend()}
                ${this.bars(A,(n,v)=>o`${i("stats.share")(n,v)}${this.comparison(n)}`,n=>o`<button type="button" class="btn btn--small" @click=${()=>this.show(n)}>${C("stats.show_entries")}</button>`)}
                ${r.household.mode==="cash"?o`<p class="soft small">${C("stats.accrual_note")}</p>`:p}`:m}
        </section>
        <div class="stack">
          <section class="card">
            <h2>${C(this.filtered?"stats.year_filtered":"stats.year",{year:a})}</h2>
            <fb-year-chart .months=${V3(r,a,e)} .month=${L.month} .t=${C} .format=${H}></fb-year-chart>
            ${this.filtered?o`<p class="soft small">${C("stats.filter_note")}</p>`:p}
          </section>
          ${r.household.variable_enabled&&(!e.type||e.type==="variable")?o`<section class="card">
                <h2>${C("stats.places",{month:t})}</h2>
                ${d.length?o`${this.legend()}${this.bars(d,i("stats.share_variable"))}`:m}
              </section>`:p}
        </div>
      </div>
    </div>`}};P1.styles=[Z,c`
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
    `],l([x()],P1.prototype,"filter",2);var g2=240,c5=10,m0=24,f1=56,l0=2,s0=(M,V,C,H,L)=>{let e=L?Math.min(4,H,C/2):0;return`M${M} ${V+H}V${V+e}q0 ${-e} ${e} ${-e}h${C-2*e}q${e} 0 ${e} ${e}V${V+H}z`},J=class extends E{constructor(){super(...arguments);this.months=[];this.month="";this.active=-1;this.width=600;this.resize=new ResizeObserver(([C])=>this.width=Math.max(260,C.contentRect.width));this.onPointer=C=>{let H=C.currentTarget.getBoundingClientRect(),L=(H.width-f1)/12;this.active=Math.min(11,Math.max(0,Math.floor((C.clientX-H.left-f1)/L)))};this.onKey=C=>{let H={ArrowLeft:-1,ArrowRight:1}[C.key];H&&(C.preventDefault(),this.active=Math.min(11,Math.max(0,this.shown+H)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}get shown(){return this.active>=0?this.active:Math.max(0,this.months.findIndex(C=>C.key===this.month))}render(){let{t:C,format:H,months:L,width:e,shown:r}=this,t=L.some(g=>g.income!==null),a=Math.max(...L.map(g=>Math.max(p2(g),g.income??0))),A=m2(a),d=A.at(-1)||1,i=g2-c5-m0,m=g=>c5+i*(1-g/d),n=(e-f1)/12,v=Math.min(24,n*.62),k=g=>f1+n*(g+.5),_=G2.filter(g=>L.some(s=>s[g])),S=L.map((g,s)=>{let $=_.filter(W=>g[W]>0),I=0;return $.map((W,$1)=>{let T1=m(I);I+=g[W];let g1=Math.max(1,T1-m(I)-($1<$.length-1?l0:0));return C1`<path class=${W} d=${s0(k(s)-v/2,T1-g1,v,g1,$1===$.length-1)}></path>`})}),N=L.map((g,s)=>`${k(s)},${m(g.income??0)}`).join(" ");return o`
      <svg viewBox="0 0 ${e} ${g2}" height=${g2} tabindex="0" role="img" aria-label=${C("stats.year_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${g=>g.pointerType==="mouse"&&(this.active=-1)}>
        <rect class="band" x=${f1+n*r} y=${c5} width=${n} height=${i} rx="4"></rect>
        ${A.map(g=>C1`<line class="rule" x1=${f1} x2=${e} y1=${m(g)} y2=${m(g)}></line>
          <text x=${f1-8} y=${m(g)+4} text-anchor="end">${H.axis(g,d)}</text>`)}
        ${S}
        ${t?C1`<polyline class="line" points=${N}></polyline>
              <circle class="dot" cx=${k(r)} cy=${m(L[r].income??0)} r="5"></circle>`:p}
        ${L.map((g,s)=>C1`<text class=${s===r?"on":""} x=${k(s)} y=${g2-6} text-anchor="middle">${n<34?H.shortMonth(g.key).slice(0,1):H.shortMonth(g.key)}</text>`)}
      </svg>
      ${this.legend(_,t,L[r])}
    `}legend(C,H,L){let{t:e,format:r,months:t}=this,a=d=>t.reduce((i,m)=>i+d(m),0),A=(d,i,m="")=>{let n=v=>o`<td class="num ${v<-.005?"minus":""}">${r.money(v)}</td>`;return o`<tr class=${m}><th scope="row">${d}</th>${n(i(L))}${n(a(i))}</tr>`};return o`<table>
      <thead><tr><th></th><th scope="col">${r.shortMonth(L.key)}</th><th scope="col">${L.key.slice(0,4)}</th></tr></thead>
      <tbody>
        ${H?A(o`<i class="key key--line"></i>${e("table.income")}`,d=>d.income??0):p}
        ${C.map(d=>A(o`<i class="key ${d}"></i>${e(`stats.${d}`)}`,i=>i[d]))}
        ${A(e("table.expenses"),p2,"sum")}
        ${H?A(e("table.budget"),d=>(d.income??0)-p2(d),"sum"):p}
      </tbody>
    </table>`}};J.styles=[Z,c`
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
    `],l([u({attribute:!1})],J.prototype,"months",2),l([u({attribute:!1})],J.prototype,"t",2),l([u({attribute:!1})],J.prototype,"format",2),l([u()],J.prototype,"month",2),l([x()],J.prototype,"active",2),l([x()],J.prototype,"width",2);P("fb-sheet",p1);P("fb-month-nav",J1);P("fb-booking-form",H1);P("fb-contract-form",q);P("fb-specials-editor",z);P("fb-debt-chart",V1);P("fb-loan-form",F);P("fb-loans-view",X);P("fb-expenses-view",L1);P("fb-income-view",Y1);P("fb-import-card",e1);P("fb-setup-view",d1);P("fb-overview-view",C2);P("fb-master-list",M1);P("fb-reminder-settings",h1);P("fb-settings-view",H2);P("fb-year-chart",J);P("fb-stats-view",P1);P("family-budget-panel",U);console.info("Familienbudget 0.6.2");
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
