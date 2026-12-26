/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var v2=Object.defineProperty;var x2=Object.getOwnPropertyDescriptor;var n=(L,C,H,V)=>{for(var M=V>1?void 0:V?x2(C,H):C,r=L.length-1,e;r>=0;r--)(e=L[r])&&(M=(V?e(C,H,M):e(M))||M);return V&&M&&v2(C,H,M),M};var E=(L,C)=>{customElements.get(L)||customElements.define(L,C)};var V1=globalThis,L1=V1.ShadowRoot&&(V1.ShadyCSS===void 0||V1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o1=Symbol(),U1=new WeakMap,I=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==o1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(L1&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=U1.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&U1.set(H,C))}return C}toString(){return this.cssText}},G1=L=>new I(typeof L=="string"?L:L+"",void 0,o1),x=(L,...C)=>{let H=L.length===1?L[0]:C.reduce((V,M,r)=>V+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+L[r+1],L[0]);return new I(H,L,o1)},Q1=(L,C)=>{if(L1)L.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),M=V1.litNonce;M!==void 0&&V.setAttribute("nonce",M),V.textContent=H.cssText,L.appendChild(V)}},a1=L1?L=>L:L=>L instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return G1(H)})(L):L;var{is:l2,defineProperty:Z2,getOwnPropertyDescriptor:S2,getOwnPropertyNames:u2,getOwnPropertySymbols:s2,getPrototypeOf:c2}=Object,M1=globalThis,z1=M1.trustedTypes,h2=z1?z1.emptyScript:"",O2=M1.reactiveElementPolyfillSupport,U=(L,C)=>L,G={toAttribute(L,C){switch(C){case Boolean:L=L?h2:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,C){let H=L;switch(C){case Boolean:H=L!==null;break;case Number:H=L===null?null:Number(L);break;case Object:case Array:try{H=JSON.parse(L)}catch{H=null}}return H}},r1=(L,C)=>!l2(L,C),K1={attribute:!0,type:String,converter:G,reflect:!1,useDefault:!1,hasChanged:r1};Symbol.metadata??=Symbol("metadata"),M1.litPropertyMetadata??=new WeakMap;var k=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=K1){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),M=this.getPropertyDescriptor(C,V,H);M!==void 0&&Z2(this.prototype,C,M)}}static getPropertyDescriptor(C,H,V){let{get:M,set:r}=S2(this.prototype,C)??{get(){return this[H]},set(e){this[H]=e}};return{get:M,set(e){let t=M?.call(this);r?.call(this,e),this.requestUpdate(C,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??K1}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;let C=c2(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){let H=this.properties,V=[...u2(H),...s2(H)];for(let M of V)this.createProperty(M,H[M])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,M]of H)this.elementProperties.set(V,M)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let M=this._$Eu(H,V);M!==void 0&&this._$Eh.set(M,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let M of V)H.unshift(a1(M))}else C!==void 0&&H.push(a1(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Q1(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),M=this.constructor._$Eu(C,V);if(M!==void 0&&V.reflect===!0){let r=(V.converter?.toAttribute!==void 0?V.converter:G).toAttribute(H,V.type);this._$Em=C,r==null?this.removeAttribute(M):this.setAttribute(M,r),this._$Em=null}}_$AK(C,H){let V=this.constructor,M=V._$Eh.get(C);if(M!==void 0&&this._$Em!==M){let r=V.getPropertyOptions(M),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:G;this._$Em=M;let t=e.fromAttribute(H,r.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(C,H,V,M=!1,r){if(C!==void 0){let e=this.constructor;if(M===!1&&(r=this[C]),V??=e.getPropertyOptions(C),!((V.hasChanged??r1)(r,H)||V.useDefault&&V.reflect&&r===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:M,wrapped:r},e){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??H??this[C]),r!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),M===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,r]of this._$Ep)this[M]=r;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[M,r]of V){let{wrapped:e}=r,t=this[M];e!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,r,t)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[U("elementProperties")]=new Map,k[U("finalized")]=new Map,O2?.({ReactiveElement:k}),(M1.reactiveElementVersions??=[]).push("2.1.2");var l1=globalThis,q1=L=>L,e1=l1.trustedTypes,j1=e1?e1.createPolicy("lit-html",{createHTML:L=>L}):void 0,V2="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,L2="?"+P,f2=`<${L2}>`,F=document,z=()=>F.createComment(""),K=L=>L===null||typeof L!="object"&&typeof L!="function",Z1=Array.isArray,g2=L=>Z1(L)||typeof L?.[Symbol.iterator]=="function",d1=`[ 	
\f\r]`,Q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,X1=/-->/g,J1=/>/g,w=RegExp(`>|${d1}(?:([^\\s"'>=/]+)(${d1}*=${d1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Y1=/'/g,C2=/"/g,M2=/^(?:script|style|textarea|title)$/i,S1=L=>(C,...H)=>({_$litType$:L,strings:C,values:H}),A=S1(1),r2=S1(2),K2=S1(3),R=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),H2=new WeakMap,T=F.createTreeWalker(F,129);function e2(L,C){if(!Z1(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return j1!==void 0?j1.createHTML(C):C}var k2=(L,C)=>{let H=L.length-1,V=[],M,r=C===2?"<svg>":C===3?"<math>":"",e=Q;for(let t=0;t<H;t++){let i=L[t],d,m,a=-1,v=0;for(;v<i.length&&(e.lastIndex=v,m=e.exec(i),m!==null);)v=e.lastIndex,e===Q?m[1]==="!--"?e=X1:m[1]!==void 0?e=J1:m[2]!==void 0?(M2.test(m[2])&&(M=RegExp("</"+m[2],"g")),e=w):m[3]!==void 0&&(e=w):e===w?m[0]===">"?(e=M??Q,a=-1):m[1]===void 0?a=-2:(a=e.lastIndex-m[2].length,d=m[1],e=m[3]===void 0?w:m[3]==='"'?C2:Y1):e===C2||e===Y1?e=w:e===X1||e===J1?e=Q:(e=w,M=void 0);let s=e===w&&L[t+1].startsWith("/>")?" ":"";r+=e===Q?i+f2:a>=0?(V.push(d),i.slice(0,a)+V2+i.slice(a)+P+s):i+P+(a===-2?t:s)}return[e2(L,r+(L[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},q=class L{constructor({strings:C,_$litType$:H},V){let M;this.parts=[];let r=0,e=0,t=C.length-1,i=this.parts,[d,m]=k2(C,H);if(this.el=L.createElement(d,V),T.currentNode=this.el.content,H===2||H===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(M=T.nextNode())!==null&&i.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let a of M.getAttributeNames())if(a.endsWith(V2)){let v=m[e++],s=M.getAttribute(a).split(P),B=/([.?@])?(.*)/.exec(v);i.push({type:1,index:r,name:B[2],strings:s,ctor:B[1]==="."?m1:B[1]==="?"?n1:B[1]==="@"?v1:W}),M.removeAttribute(a)}else a.startsWith(P)&&(i.push({type:6,index:r}),M.removeAttribute(a));if(M2.test(M.tagName)){let a=M.textContent.split(P),v=a.length-1;if(v>0){M.textContent=e1?e1.emptyScript:"";for(let s=0;s<v;s++)M.append(a[s],z()),T.nextNode(),i.push({type:2,index:++r});M.append(a[v],z())}}}else if(M.nodeType===8)if(M.data===L2)i.push({type:2,index:r});else{let a=-1;for(;(a=M.data.indexOf(P,a+1))!==-1;)i.push({type:7,index:r}),a+=P.length-1}r++}}static createElement(C,H){let V=F.createElement("template");return V.innerHTML=C,V}};function N(L,C,H=L,V){if(C===R)return C;let M=V!==void 0?H._$Co?.[V]:H._$Cl,r=K(C)?void 0:C._$litDirective$;return M?.constructor!==r&&(M?._$AO?.(!1),r===void 0?M=void 0:(M=new r(L),M._$AT(L,H,V)),V!==void 0?(H._$Co??=[])[V]=M:H._$Cl=M),M!==void 0&&(C=N(L,M._$AS(L,C.values),M,V)),C}var p1=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,M=(C?.creationScope??F).importNode(H,!0);T.currentNode=M;let r=T.nextNode(),e=0,t=0,i=V[0];for(;i!==void 0;){if(e===i.index){let d;i.type===2?d=new j(r,r.nextSibling,this,C):i.type===1?d=new i.ctor(r,i.name,i.strings,this,C):i.type===6&&(d=new x1(r,this,C)),this._$AV.push(d),i=V[++t]}e!==i?.index&&(r=T.nextNode(),e++)}return T.currentNode=F,M}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},j=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,M){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=N(this,C,H),K(C)?C===p||C==null||C===""?(this._$AH!==p&&this._$AR(),this._$AH=p):C!==this._$AH&&C!==R&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):g2(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==p&&K(this._$AH)?this._$AA.nextSibling.data=C:this.T(F.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,M=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=q.createElement(e2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===M)this._$AH.p(H);else{let r=new p1(M,this),e=r.u(this.options);r.p(H),this.T(e),this._$AH=r}}_$AC(C){let H=H2.get(C.strings);return H===void 0&&H2.set(C.strings,H=new q(C)),H}k(C){Z1(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,M=0;for(let r of C)M===H.length?H.push(V=new L(this.O(z()),this.O(z()),this,this.options)):V=H[M],V._$AI(r),M++;M<H.length&&(this._$AR(V&&V._$AB.nextSibling,M),H.length=M)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=q1(C).nextSibling;q1(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},W=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,M,r){this.type=1,this._$AH=p,this._$AN=void 0,this.element=C,this.name=H,this._$AM=M,this.options=r,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=p}_$AI(C,H=this,V,M){let r=this.strings,e=!1;if(r===void 0)C=N(this,C,H,0),e=!K(C)||C!==this._$AH&&C!==R,e&&(this._$AH=C);else{let t=C,i,d;for(C=r[0],i=0;i<r.length-1;i++)d=N(this,t[V+i],H,i),d===R&&(d=this._$AH[i]),e||=!K(d)||d!==this._$AH[i],d===p?C=p:C!==p&&(C+=(d??"")+r[i+1]),this._$AH[i]=d}e&&!M&&this.j(C)}j(C){C===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},m1=class extends W{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===p?void 0:C}},n1=class extends W{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==p)}},v1=class extends W{constructor(C,H,V,M,r){super(C,H,V,M,r),this.type=5}_$AI(C,H=this){if((C=N(this,C,H,0)??p)===R)return;let V=this._$AH,M=C===p&&V!==p||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,r=C!==p&&(V===p||M);M&&this.element.removeEventListener(this.name,this,V),r&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},x1=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){N(this,C)}};var b2=l1.litHtmlPolyfillSupport;b2?.(q,j),(l1.litHtmlVersions??=[]).push("3.3.3");var t2=(L,C,H)=>{let V=H?.renderBefore??C,M=V._$litPart$;if(M===void 0){let r=H?.renderBefore??null;V._$litPart$=M=new j(C.insertBefore(z(),r),r,void 0,H??{})}return M._$AI(L),M};var u1=globalThis,h=class extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=t2(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return R}};h._$litElement$=!0,h.finalized=!0,u1.litElementHydrateSupport?.({LitElement:h});var B2=u1.litElementPolyfillSupport;B2?.({LitElement:h});(u1.litElementVersions??=[]).push("4.2.2");var s1="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var c1="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var h1="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var O1="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var f1="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var g1="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z";var k1="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var b1="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13.5,16V19H10.5V16H8L12,12L16,16H13.5M13,9V3.5L18.5,9H13Z";var B1="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var P1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var l=L=>r2`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${L}></path></svg>`;var O=x`
  :host { font: 400 var(--fs-body)/1.5 var(--font-text); color: var(--ink); -webkit-font-smoothing: antialiased; }
  *, *::before, *::after { box-sizing: border-box; }
  p, h1, h2, h3, ul, dl, dd { margin: 0; padding: 0; }
  ul { list-style: none; }
  h1, h2, h3 { font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; }
  h1 { font-size: var(--fs-hero); }
  h2 { font-size: var(--fs-large); }
  h3 { font-size: var(--fs-body); }
  button, input { font: inherit; color: inherit; }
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
  }
  button:focus-visible, .input:focus-visible, .file:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  .soft { color: var(--ink-soft); }
  .small { font-size: var(--fs-small); }
  .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
  .error-text { color: var(--danger); font-weight: 600; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;var P2={attribute:!0,type:String,converter:G,reflect:!1,hasChanged:r1},y2=(L=P2,C,H)=>{let{kind:V,metadata:M}=H,r=globalThis.litPropertyMetadata.get(M);if(r===void 0&&globalThis.litPropertyMetadata.set(M,r=new Map),V==="setter"&&((L=Object.create(L)).wrapped=!0),r.set(H.name,L),V==="accessor"){let{name:e}=H;return{set(t){let i=C.get.call(this);C.set.call(this,t),this.requestUpdate(e,i,L,!0,t)},init(t){return t!==void 0&&this.C(e,void 0,L,t),t}}}if(V==="setter"){let{name:e}=H;return function(t){let i=this[e];C.call(this,t),this.requestUpdate(e,i,L,!0,t)}}throw Error("Unsupported decorator location: "+V)};function Z(L){return(C,H)=>typeof H=="object"?y2(L,C,H):((V,M,r)=>{let e=M.hasOwnProperty(r);return M.constructor.createProperty(r,V),e?Object.getOwnPropertyDescriptor(M,r):void 0})(L,C,H)}function S(L){return Z({...L,state:!0,attribute:!1})}var u=class extends h{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};n([Z({attribute:!1})],u.prototype,"store",2),n([Z({attribute:!1})],u.prototype,"t",2),n([Z({attribute:!1})],u.prototype,"format",2);var w2=L=>{let C=new Date().toISOString(),H=URL.createObjectURL(new Blob([JSON.stringify({format:2,created_at:C,...L},null,2)],{type:"application/json"})),V=Object.assign(document.createElement("a"),{href:H,download:`familienbudget-${C.slice(0,10)}.json`});document.body.append(V),V.click(),V.remove(),setTimeout(()=>URL.revokeObjectURL(H),6e4)},X=class extends u{render(){let C=this.t,{household:H,...V}=this.store.data;return A`<div class="stack">
      <section class="card">
        <h2>${C("data.stored")}</h2>
        <dl class="counts">
          ${Object.entries(V).map(([M,r])=>A`<dt>${C(`count.${M}`)}</dt><dd class="num">${r.length}</dd>`)}
        </dl>
      </section>
      <section class="card">
        <h2>${C("export.title")}</h2>
        <p class="soft">${C("export.text")}</p>
        <button type="button" class="btn" @click=${()=>w2(this.store.data)}>${l(k1)}${C("export.button")}</button>
      </section>
      <fb-import-card replace .store=${this.store} .t=${C} .format=${this.format}></fb-import-card>
    </div>`}};X.styles=[O,x`
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
      .btn { align-self: flex-start; }
    `];var b=L=>({year:+L.slice(0,4),month:+L.slice(5,7)-1,day:+L.slice(8,10)}),T2=(L,C)=>new Date(L,C+1,0).getDate(),J=(L,C)=>{let H=L.year*12+L.month+C,V=Math.floor(H/12),M=H-V*12;return new Date(V,M,Math.min(L.day,T2(V,M)))},F2=(L,C)=>`${L}-${String(C+1).padStart(2,"0")}`,$=L=>F2(L.getFullYear(),L.getMonth()),y1=(L,C)=>{let{year:H,month:V}=b(`${L}-01`);return $(new Date(H,V+C,1))},D=L=>new Date(L.getFullYear(),L.getMonth(),L.getDate()),i2=(L,C)=>Math.round((D(L).getTime()-D(C).getTime())/864e5);function w1(L,C){let H=new Intl.NumberFormat(L,{style:"currency",currency:C}),V=new Intl.NumberFormat(L,{style:"percent",maximumFractionDigits:1}),M=new Intl.DateTimeFormat(L,{month:"long",year:"numeric"}),r=new Intl.DateTimeFormat(L,{day:"2-digit",month:"2-digit",year:"numeric"});return{money:e=>H.format(Math.abs(e)<.005?0:e),percent:e=>V.format(e),month:e=>{let{year:t,month:i}=b(`${e}-01`);return M.format(new Date(t,i,1))},day:e=>r.format(e)}}var R2={"tab.overview":"Übersicht","tab.data":"Daten","nav.label":"Bereiche","common.loading":"Budget wird geladen …","common.error":"Das hat nicht geklappt: {message}","common.retry":"Neu laden","common.total":"Gesamt","denied.title":"Kein Zugriff","denied.text":"Dieses Konto ist für das Budget nicht freigegeben. Freigeben kann es ein Administrator unter Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren.","setup.title":"Budget einrichten","setup.text":"Übernimm deine Sicherung aus der Haushaltsrechnung oder beginne neu.","setup.fresh":"Neu beginnen","setup.fresh_text":"Wer teilt sich die Kosten? Die üblichen Kategorien sind schon dabei.","setup.person":"Person {n}","setup.add_person":"Weitere Person","setup.start":"Budget anlegen","import.title":"Sicherung übernehmen","import.text":"In der Haushaltsrechnung: Einstellungen → Sichern und wiederherstellen → als JSON herunterladen.","import.choose":"Datei auswählen","import.unreadable":"Die Datei ist keine JSON-Datei.","import.too_big":"Die Datei ist zu groß.","import.found":"Gefunden in {file}","import.period":"Zeitraum: {from} bis {to}","import.replace_warning":"Die vorhandenen Daten werden vollständig ersetzt. Speichere sie vorher, wenn du sie noch brauchst.","import.confirm":"Übernehmen","import.confirm_replace":"Vorhandene Daten ersetzen","import.cancel":"Abbrechen","import.done":"Die Sicherung ist übernommen.","export.title":"Daten speichern","export.text":"Alles als JSON-Datei. Sie lässt sich hier wieder einlesen und enthält eure Finanzdaten im Klartext.","export.button":"Herunterladen","data.stored":"Gespeichert","count.people":"Personen","count.expense_categories":"Kategorien","count.income_categories":"Einnahmen-Kategorien","count.monthly_expenses":"Monatliche Ausgaben","count.periodic_expenses":"Periodische Ausgaben","count.variable_expenses":"Variable Ausgaben","count.income":"Einnahmen","count.monthly_settlements":"Monatsabschlüsse","month.previous":"Voriger Monat","month.next":"Nächster Monat","month.today":"Zum laufenden Monat","settle.title":"Ausgleich","settle.pays":"{from} überweist an {to}","settle.even":"Alles ausgeglichen","settle.no_income":"Für diesen Monat sind keine Einnahmen erfasst. Ohne sie lässt sich der Ausgleich nicht berechnen.","settle.base_load":"Fixe Ausgaben","settle.consumption":"Variable Ausgaben","settle.done":"Abgerechnet am {date}: {amount}","settle.done_undated":"Abgerechnet: {amount}","settle.changed":"Seither hat sich der Betrag geändert.","settle.open":"Noch nicht abgerechnet","coming.deadlines":"Kündigungsfrist läuft ab","coming.until":"bis {date}","coming.payments":"In den nächsten zwei Wochen fällig","table.title":"Einnahmen & Ausgaben","table.position":"Position","table.income":"Einnahmen","table.share":"Anteil am Einkommen","table.own_fixed":"Eigene, monatlich","table.own_periodic":"Eigene, periodisch","table.own_variable":"Eigene, variabel","table.shared_fixed":"Gemeinsame, monatlich","table.shared_periodic":"Gemeinsame, periodisch","table.shared_variable":"Gemeinsame, variabel","table.balance_base":"Ausgleich fixe Ausgaben","table.balance_variable":"Ausgleich variable Ausgaben","table.savings":"Sparen","table.expenses":"Summe Ausgaben","table.budget":"Verbleibendes Budget"},D2={"tab.overview":"Overview","tab.data":"Data","nav.label":"Sections","common.loading":"Loading the budget …","common.error":"That didn’t work: {message}","common.retry":"Reload","common.total":"Total","denied.title":"No access","denied.text":"This account may not see the budget. An administrator can allow it under Settings → Devices & services → Familienbudget → Configure.","setup.title":"Set up the budget","setup.text":"Take over your backup from Haushaltsrechnung or start fresh.","setup.fresh":"Start fresh","setup.fresh_text":"Who shares the costs? The usual categories are included.","setup.person":"Person {n}","setup.add_person":"Add person","setup.start":"Create budget","import.title":"Take over a backup","import.text":"In Haushaltsrechnung: Settings → Back up and restore → download as JSON.","import.choose":"Choose file","import.unreadable":"This is not a JSON file.","import.too_big":"The file is too large.","import.found":"Found in {file}","import.period":"Period: {from} to {to}","import.replace_warning":"The existing data will be replaced completely. Save it first if you still need it.","import.confirm":"Take over","import.confirm_replace":"Replace existing data","import.cancel":"Cancel","import.done":"The backup has been taken over.","export.title":"Save data","export.text":"Everything as a JSON file. It can be read in here again and contains your finances in plain text.","export.button":"Download","data.stored":"Stored","count.people":"People","count.expense_categories":"Categories","count.income_categories":"Income categories","count.monthly_expenses":"Monthly expenses","count.periodic_expenses":"Periodic expenses","count.variable_expenses":"Variable expenses","count.income":"Income entries","count.monthly_settlements":"Monthly settlements","month.previous":"Previous month","month.next":"Next month","month.today":"Go to the current month","settle.title":"Settlement","settle.pays":"{from} pays {to}","settle.even":"All settled","settle.no_income":"There is no income for this month. The settlement cannot be calculated without it.","settle.base_load":"Fixed expenses","settle.consumption":"Variable expenses","settle.done":"Settled on {date}: {amount}","settle.done_undated":"Settled: {amount}","settle.changed":"The amount has changed since.","settle.open":"Not settled yet","coming.deadlines":"Cancellation deadline coming up","coming.until":"by {date}","coming.payments":"Due within the next two weeks","table.title":"Income & expenses","table.position":"Item","table.income":"Income","table.share":"Share of income","table.own_fixed":"Own, monthly","table.own_periodic":"Own, periodic","table.own_variable":"Own, variable","table.shared_fixed":"Shared, monthly","table.shared_periodic":"Shared, periodic","table.shared_variable":"Shared, variable","table.balance_base":"Settlement of fixed expenses","table.balance_variable":"Settlement of variable expenses","table.savings":"Savings","table.expenses":"Total expenses","table.budget":"Remaining budget"};function T1(L){let C=L.startsWith("de")?R2:D2;return(H,V)=>{let M=C[H];return V?M.replace(/\{(\w+)\}/g,(r,e)=>String(V[e]??"")):M}}var A2=(L,C)=>!!L&&typeof L=="object"&&C in L,Y=L=>A2(L,"message")&&typeof L.message=="string"&&L.message?L.message:String(L),i1=class{constructor(){this.denied=!1;this.hosts=new Set}attach(C){this.hosts.add(C)}detach(C){this.hosts.delete(C)}notify(){for(let C of this.hosts)C.requestUpdate()}connect(C){if(this.hass=C,this.unsubscribe||this.denied)return;let H=C.connection.subscribeMessage(V=>this.handle(V),{type:"family_budget/subscribe"});this.unsubscribe=H,H.catch(V=>{if(this.unsubscribe!==H)return;this.unsubscribe=void 0;let M=A2(V,"code")?V.code:void 0;M==="unauthorized"?this.deny():M==="not_loaded"?this.reconnect():this.fatal=Y(V),this.notify()})}disconnect(){clearTimeout(this.retry);let C=this.unsubscribe;this.unsubscribe=void 0,C?.then(H=>H()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),1500)}deny(){this.denied=!0,this.data=void 0}handle(C){C.type==="snapshot"?(this.data=C.data,this.fatal=void 0):C.type==="denied"?(this.disconnect(),this.deny()):this.reconnect(),this.notify()}call(C,H){return this.hass.callWS({type:`family_budget/${C}`,...H})}start(C){return this.call("start",{people:C})}checkBackup(C){return this.call("import",{backup:C,dry_run:!0})}importBackup(C,H){return this.call("import",{backup:C,replace:H})}};var o2=x`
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
`;var F1={overview:"uebersicht",data:"daten"},a2=Object.keys(F1),f=class extends h{constructor(){super(...arguments);this.narrow=!1;this.localTab="overview";this.store=new i1;this.locale="";this.t=T1("de");this.format=w1("de","EUR")}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.store.disconnect()}willUpdate(H){if(!H.has("hass")||!this.hass)return;let V=this.hass.locale?.language??this.hass.language??"de",M=this.hass.config?.currency??"EUR";this.locale!==V+M&&(this.locale=V+M,this.t=T1(V),this.format=w1(V,M)),this.isConnected&&this.store.connect(this.hass)}get tab(){if(!this.route)return this.localTab;let H=this.route.path.split("/").filter(Boolean)[0];return a2.find(V=>F1[V]===H)??"overview"}go(H){this.localTab=H,this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${F1[H]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}view(H){return H==="data"?A`<fb-data-view .store=${this.store} .t=${this.t} .format=${this.format}></fb-data-view>`:A`<fb-overview-view .store=${this.store} .t=${this.t} .format=${this.format}></fb-overview-view>`}content(){let{t:H,store:V}=this;return V.denied?A`<div class="message">${l(B1)}<h1>${H("denied.title")}</h1><p class="soft">${H("denied.text")}</p></div>`:V.fatal?A`<div class="message"><p>${H("common.error",{message:V.fatal})}</p>
        <button type="button" class="btn" @click=${()=>location.reload()}>${H("common.retry")}</button></div>`:V.data?V.data.people.length?this.view(this.tab):A`<fb-setup-view .store=${V} .t=${H} .format=${this.format}></fb-setup-view>`:A`<div class="message" role="status">${H("common.loading")}</div>`}render(){let H=!!this.store.data?.people.length,V=this.tab;return A`
      <div class="topbar">
        ${this.narrow?A`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:p}
        <h1>${this.store.data?.household.name??"Budget"}</h1>
        ${H?A`<nav class="tabs" aria-label=${this.t("nav.label")}>
              ${a2.map(M=>A`<button type="button" aria-current=${M===V?"page":"false"} @click=${()=>this.go(M)}>${this.t(`tab.${M}`)}</button>`)}
            </nav>`:p}
      </div>
      <main class=${H&&V==="overview"?"":"slim"}>${this.content()}</main>
    `}};f.styles=[o2,O,x`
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
      main { max-width: 1200px; margin: 0 auto; padding: var(--sp-4) var(--sp-4) var(--sp-7); }
      main.slim { max-width: 640px; }
      .message { display: grid; justify-items: center; align-content: center; gap: var(--sp-4); min-height: 60vh; text-align: center; }
      .message svg { width: 48px; height: 48px; color: var(--ink-soft); }
    `],n([Z({attribute:!1})],f.prototype,"hass",2),n([Z({type:Boolean})],f.prototype,"narrow",2),n([Z({attribute:!1})],f.prototype,"route",2),n([Z({attribute:!1})],f.prototype,"panel",2),n([S()],f.prototype,"localTab",2);var E2=38e5,g=class extends u{constructor(){super(...arguments);this.replace=!1;this.error="";this.busy=!1;this.done=!1;this.onFile=H=>{let V=H.target,M=V.files?.[0];V.value="",M&&(this.found=void 0,this.run(async()=>{let r;try{r=JSON.parse(await M.text())}catch{throw new Error(this.t("import.unreadable"))}if(new TextEncoder().encode(JSON.stringify(r)).length>E2)throw new Error(this.t("import.too_big"));this.found={file:M.name,backup:r,summary:await this.store.checkBackup(r)}}))};this.confirm=()=>{let{backup:H}=this.found;this.run(async()=>{await this.store.importBackup(H,this.replace),this.found=void 0,this.done=!0})}}async run(H){this.busy=!0,this.error="",this.done=!1;try{await H()}catch(V){this.error=Y(V)}this.busy=!1}render(){let H=this.t;return A`<section class="card">
      <h2>${H("import.title")}</h2>
      <p class="soft">${H("import.text")}</p>
      ${this.found?this.preview(this.found):A`<label class="btn file">
            ${l(b1)}${H("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error?A`<p class="error-text" role="alert">${this.error}</p>`:p}
      ${this.done?A`<p role="status">${H("import.done")}</p>`:p}
    </section>`}preview({file:H,summary:V}){let M=this.t,{first_month:r,last_month:e}=V;return A`
      <h3>${M("import.found",{file:H})}</h3>
      <dl class="counts">
        ${Object.entries(V.counts).map(([t,i])=>A`<dt>${M(`count.${t}`)}${t==="people"?A` <span class="soft">(${V.people.join(", ")})</span>`:p}</dt>
            <dd class="num">${i}</dd>`)}
      </dl>
      ${r&&e?A`<p class="soft">${M("import.period",{from:this.format.month(r),to:this.format.month(e)})}</p>`:p}
      ${this.replace?A`<p class="error-text">${M("import.replace_warning")}</p>`:p}
      <div class="btn-row">
        <button type="button" class="btn ${this.replace?"btn--danger":"btn--primary"}" ?disabled=${this.busy} @click=${this.confirm}>
          ${M(this.replace?"import.confirm_replace":"import.confirm")}
        </button>
        <button type="button" class="btn" ?disabled=${this.busy} @click=${()=>this.found=void 0}>${M("import.cancel")}</button>
      </div>
    `}};g.styles=[O,x`
      .file { position: relative; align-self: flex-start; }
      .file input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
    `],n([Z({type:Boolean})],g.prototype,"replace",2),n([S()],g.prototype,"found",2),n([S()],g.prototype,"error",2),n([S()],g.prototype,"busy",2),n([S()],g.prototype,"done",2);var R1=(L,C)=>(!L.valid_from||L.valid_from.slice(0,7)<=C)&&(!L.valid_until||L.valid_until.slice(0,7)>=C),N2=(L,C)=>{let H=b(L.due_date),V=b(`${C}-01`);return((V.year-H.year)*12+V.month-H.month)%L.interval_months===0},D1=(L,C)=>{let H=b(L.due_date),V=D(C),M=(V.getFullYear()-H.year)*12+V.getMonth()-H.month,r=Math.floor(M/L.interval_months);for(;J(H,r*L.interval_months)<V;)r++;return J(H,r*L.interval_months)},W2=(L,C)=>{if(!L.notice_period_days||L.valid_until&&J(b(L.valid_until),0)<D(C))return null;let H;if(L.renewal_date){let M=J(b(L.renewal_date),0);H=M>=D(C)?M:D1({due_date:L.renewal_date,interval_months:12},C)}else if(L.interval_months&&L.due_date)H=D1({due_date:L.due_date,interval_months:L.interval_months},C);else return null;let V=new Date(H);return V.setDate(V.getDate()-L.notice_period_days),{deadline:V,renewal:H}},A1=L=>Object.values(L).reduce((C,H)=>C+H,0);function d2(L,C){let{people:H,household:V}=L,M=new Set(L.expense_categories.filter(o=>o.is_savings).map(o=>o.id)),r=()=>Object.fromEntries(H.map(o=>[o.id,0])),e=o=>Object.fromEntries(H.map(c=>[c.id,o(c.id)])),t=r(),i=r(),d=r(),m={own:r(),shared:r()},a={own:r(),shared:r()},v={own:r(),shared:r()},s=(o,c,C1)=>{(M.has(c.category_id)?i:o[c.kind])[c.person_id]+=C1};for(let o of L.income)o.month.slice(0,7)===C&&(t[o.person_id]+=o.amount);for(let o of L.monthly_expenses)R1(o,C)&&s(m,o,o.amount);for(let o of L.periodic_expenses){if(!R1(o,C))continue;let c=o.amount/o.interval_months;d[o.person_id]+=c,s(a,o,V.mode==="accrual"?c:N2(o,C)?o.amount:0)}if(V.variable_enabled)for(let o of L.variable_expenses)o.date.slice(0,7)===C&&s(v,o,o.amount);let B=A1(t),N1=e(o=>B?t[o]/B:0),W1=o=>{let c=A1(o),C1=e(H1=>c*N1[H1]);return{actual:o,target:C1,total:c,balance:e(H1=>C1[H1]-o[H1])}},$1=W1(e(o=>m.shared[o]+a.shared[o])),_1=W1(v.shared),I1=e(o=>m.own[o]+a.own[o]+v.own[o]+i[o]+$1.target[o]+_1.target[o]);return{income:t,share:N1,totalIncome:B,ownFixed:m.own,ownPeriodic:a.own,ownVariable:v.own,sharedFixed:m.shared,sharedPeriodic:a.shared,sharedVariable:v.shared,savings:i,provision:d,baseLoad:$1,consumption:_1,expenses:I1,budget:e(o=>t[o]-I1[o])}}function E1(L,C){let H=L.map(t=>({person:t,cents:Math.round(C[t.id]*100)})),V=H.filter(t=>t.cents>0).sort((t,i)=>i.cents-t.cents),M=H.filter(t=>t.cents<0).sort((t,i)=>t.cents-i.cents),r=[],e=0;for(let t of V)for(;t.cents>0&&e<M.length;){let i=M[e],d=Math.min(t.cents,-i.cents);r.push({from:t.person,to:i.person,amount:d/100}),t.cents-=d,i.cents+=d,i.cents===0&&e++}return r}var p2=(L,C)=>Object.fromEntries(Object.keys(L).map(H=>[H,L[H]+C[H]])),m2=(L,C,H=14)=>L.periodic_expenses.map(V=>({expense:V,date:D1(V,C)})).filter(({expense:V,date:M})=>R1(V,$(M))).filter(({date:V})=>V<=new Date(C.getFullYear(),C.getMonth(),C.getDate()+H)).sort((V,M)=>V.date.getTime()-M.date.getTime()),n2=(L,C,H=60)=>{let V=D(C),M=new Date(V.getFullYear(),V.getMonth(),V.getDate()+H);return[...L.monthly_expenses,...L.periodic_expenses].flatMap(r=>{let e=W2(r,C);return e&&e.deadline>=V&&e.deadline<=M?[{expense:r,...e}]:[]}).sort((r,e)=>r.deadline.getTime()-e.deadline.getTime())};var _=class extends u{constructor(){super(...arguments);this.month=$(new Date)}render(){let H=this.store.data,V=this.t,M=d2(H,this.month),r=new Date;return A`<div class="stack">
      <div class="months">
        <button type="button" class="icon-btn" aria-label=${V("month.previous")} @click=${()=>this.month=y1(this.month,-1)}>
          ${l(O1)}
        </button>
        <button type="button" class="name" title=${V("month.today")} aria-live="polite" @click=${()=>this.month=$(r)}>
          ${this.format.month(this.month)}
        </button>
        <button type="button" class="icon-btn" aria-label=${V("month.next")} @click=${()=>this.month=y1(this.month,1)}>
          ${l(f1)}
        </button>
      </div>
      <div class="grid">
        <div class="stack">${this.settlement(H,M)}${this.comingUp(H,r)}</div>
        ${this.table(H,M)}
      </div>
    </div>`}settlement(H,V){let M=this.t,r=H.household.variable_enabled,e=E1(H.people,p2(V.baseLoad.balance,V.consumption.balance)),t=V.baseLoad.total+V.consumption.total<.005;return A`<section class="card">
      <h2>${M("settle.title")}</h2>
      ${!V.totalIncome&&!t?A`<p class="soft">${M("settle.no_income")}</p>`:A`
            ${e.length?e.map(i=>A`<div>
                    <p class="transfer__amount num">${this.format.money(i.amount)}</p>
                    <p>${M("settle.pays",{from:i.from.name,to:i.to.name})}</p>
                  </div>`):A`<p class="even">${l(h1)}${M("settle.even")}</p>`}
            ${this.settlePart(H,"base_load",V.baseLoad.balance)}
            ${r?this.settlePart(H,"consumption",V.consumption.balance):p}
          `}
    </section>`}settlePart(H,V,M){let r=this.t,e=E1(H.people,M),t=H.monthly_settlements.find(a=>a.part===V&&a.month.slice(0,7)===this.month),i=t&&this.format.money(t.amount),d=e.reduce((a,v)=>a+v.amount,0),m=t&&e.length===1&&t.payer_id!==null&&t.payer_id!==e[0].from.id;return A`<div class="part">
      <h3>${r(`settle.${V}`)}</h3>
      ${e.length?e.map(a=>A`<p class="line"><span class="who">${a.from.name} ${l(s1)} ${a.to.name}</span>
              <span class="num">${this.format.money(a.amount)}</span></p>`):A`<p>${r("settle.even")}</p>`}
      <p class="soft small">
        ${t?t.settled_at?r("settle.done",{date:this.format.day(new Date(t.settled_at)),amount:i}):r("settle.done_undated",{amount:i}):r("settle.open")}
        ${t&&(m||Math.abs(t.amount-d)>.005)?A`<strong>${r("settle.changed")}</strong>`:p}
      </p>
    </div>`}comingUp(H,V){let M=this.t,r=n2(H,V),e=m2(H,V);return!r.length&&!e.length?p:A`<section class="card">
      ${r.length?A`<div class="coming">${l(g1)}
            <div>
              <h3>${M("coming.deadlines")}</h3>
              ${r.map(t=>A`<p class="line"><span>${t.expense.description}</span>
                  <span class="num ${i2(t.deadline,V)<=7?"minus":"soft"}">${M("coming.until",{date:this.format.day(t.deadline)})}</span></p>`)}
            </div>
          </div>`:p}
      ${e.length?A`<div class="coming">${l(c1)}
            <div>
              <h3>${M("coming.payments")}</h3>
              ${e.map(t=>A`<p class="line"><span>${t.expense.description} <span class="soft small">${this.format.day(t.date)}</span></span>
                  <span class="num">${this.format.money(t.expense.amount)}</span></p>`)}
            </div>
          </div>`:p}
    </section>`}table(H,V){let M=this.t,r=H.people,e=[["table.own_fixed",V.ownFixed],["table.own_periodic",V.ownPeriodic],["table.own_variable",V.ownVariable],["table.shared_fixed",V.sharedFixed],["table.shared_periodic",V.sharedPeriodic],["table.shared_variable",V.sharedVariable],["table.balance_base",V.baseLoad.balance],["table.balance_variable",V.consumption.balance],["table.savings",V.savings]],t=(d,m)=>A`<td class="num ${m&&d<-.005?"minus":""}">${this.format.money(d)}</td>`,i=(d,m,a=!1)=>A`<tr class=${a?"sum":""}>
      <th scope="row">${M(d)}</th>
      ${r.map(v=>t(m[v.id],a))}${t(A1(m),a)}
    </tr>`;return A`<section class="card">
      <h2>${M("table.title")}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${M("table.position")}</th>
            ${r.map(d=>A`<th scope="col">${d.name}</th>`)}<th scope="col">${M("common.total")}</th></tr></thead>
          <tbody>
            ${i("table.income",V.income,!0)}
            <tr><th scope="row">${M("table.share")}</th>
              ${r.map(d=>A`<td class="num">${this.format.percent(V.share[d.id])}</td>`)}<td></td></tr>
            ${e.filter(([,d])=>r.some(m=>Math.abs(d[m.id])>.005)).map(([d,m])=>i(d,m))}
            ${i("table.expenses",V.expenses,!0)}
            ${i("table.budget",V.budget,!0)}
          </tbody>
        </table>
      </div>
    </section>`}};_.styles=[O,x`
      :host { display: block; container-type: inline-size; }
      .months { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .months button.name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 820px) { .grid { grid-template-columns: minmax(300px, 2fr) 3fr; } }

      .transfer__amount { font-size: 2.25rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; }
      .even { display: flex; align-items: center; gap: var(--sp-2); font-size: var(--fs-large); font-weight: 600; }
      .even svg { width: 26px; height: 26px; color: var(--success-color, #2e7d32); }
      .part { display: grid; gap: 2px; padding-top: var(--sp-4); border-top: 1px solid var(--border); }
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
    `],n([S()],_.prototype,"month",2);var $2=10,y=class extends u{constructor(){super(...arguments);this.names=["",""];this.error="";this.busy=!1;this.submit=async H=>{H.preventDefault(),this.busy=!0,this.error="";try{await this.store.start(this.names.map(V=>V.trim()).filter(Boolean))}catch(V){this.error=Y(V)}this.busy=!1}}render(){let H=this.t;return A`<div class="stack">
      <h1>${H("setup.title")}</h1>
      <p class="soft">${H("setup.text")}</p>
      <fb-import-card .store=${this.store} .t=${H} .format=${this.format}></fb-import-card>
      <section class="card">
        <h2>${H("setup.fresh")}</h2>
        <p class="soft">${H("setup.fresh_text")}</p>
        <form @submit=${this.submit}>
          ${this.names.map((V,M)=>A`<label class="field">${H("setup.person",{n:M+1})}
              <input class="input" maxlength="80" autocomplete="off" .value=${V}
                @input=${r=>this.names=this.names.with(M,r.target.value)} />
            </label>`)}
          <button type="button" class="btn" ?disabled=${this.names.length>=$2} @click=${()=>this.names=[...this.names,""]}>
            ${l(P1)}${H("setup.add_person")}
          </button>
          ${this.error?A`<p class="error-text" role="alert">${this.error}</p>`:p}
          <button class="btn btn--primary" ?disabled=${this.busy||!this.names.some(V=>V.trim())}>${H("setup.start")}</button>
        </form>
      </section>
    </div>`}};y.styles=[O,x`form { display: contents; } .btn { align-self: flex-start; }`],n([S()],y.prototype,"names",2),n([S()],y.prototype,"error",2),n([S()],y.prototype,"busy",2);E("fb-import-card",g);E("fb-setup-view",y);E("fb-overview-view",_);E("fb-data-view",X);E("family-budget-panel",f);console.info("Familienbudget 0.1.0");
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
*/
