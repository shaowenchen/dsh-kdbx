window.__ModuleLoader__.load({
  id: 'dsh-kdbx',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var _s=Object.create;var ma=Object.defineProperty;var Ys=Object.getOwnPropertyDescriptor;var Js=Object.getOwnPropertyNames;var Zs=Object.getPrototypeOf,Qs=Object.prototype.hasOwnProperty;var et=(e,s)=>{for(var t in s)ma(e,t,{get:s[t],enumerable:!0})},Qa=(e,s,t,r)=>{if(s&&typeof s=="object"||typeof s=="function")for(let d of Js(s))!Qs.call(e,d)&&d!==t&&ma(e,d,{get:()=>s[d],enumerable:!(r=Ys(s,d))||r.enumerable});return e};var fa=(e,s,t)=>(t=e!=null?_s(Zs(e)):{},Qa(s||!e||!e.__esModule?ma(t,"default",{value:e,enumerable:!0}):t,e)),at=e=>Qa(ma({},"__esModule",{value:!0}),e);var Et={};et(Et,{apply:()=>Rt,inject:()=>zt,name:()=>Ht});module.exports=at(Et);var n=fa(require("react"),1);var st="api/dsh.kdbx";var la=["Title","UserName","Password","URL","Notes"],tt={"invalid-credentials":"errors.invalidCredentials","vault-locked":"errors.locked","file-exists":"errors.fileExists","file-changed":"errors.fileChanged","file-not-found":"errors.fileNotFound","not-kdbx":"errors.notKdbx","unsupported-format":"errors.unsupported","unsupported-feature":"errors.unsupported","file-corrupt":"errors.corrupt","invalid-keyfile":"errors.keyfile","too-large":"errors.tooLarge","path-not-allowed":"errors.pathNotAllowed","raw-password-disabled":"errors.rawPasswordDisabled","reveal-disabled":"errors.revealDisabled","mutations-disabled":"errors.mutationsDisabled","entry-not-found":"errors.notFound","group-not-found":"errors.notFound","attachment-not-found":"errors.notFound","custom-icon-not-found":"errors.notFound","too-many-vaults":"errors.tooManyVaults","vault-dirty":"errors.vaultDirty","local-write-failed":"errors.localWriteFailed","local-permission":"errors.localWritePermission","local-picker-failed":"errors.localPickerFailed","local-read-failed":"errors.localReadFailed"};function nt(e,s){let t=typeof e=="string"?e:"";if(!s||typeof s!="object")return t;for(let[r,d]of Object.entries(s))t=t.split(`{${r}}`).join(d==null?"":String(d));return t}function es(e){return(s,t)=>{let r;try{r=typeof e=="function"?e(s):void 0}catch{r=void 0}return(r==null||r==="")&&(r=s),nt(r,t)}}function I(e,s){let t=s&&typeof s=="object"?s.code:void 0,r=s instanceof Error?s.message:String(s??"");if(t==="attachment-exists")return e("entry.attachmentExisting");let d=t?tt[t]:void 0;return d?e(d,{message:r}):/key file|keyfile/i.test(r)?e("errors.keyfile"):/not a KDBX|BadSignature/i.test(r)?e("errors.notKdbx"):/password|InvalidKey|credential/i.test(r)&&/incorrect|invalid/i.test(r)?e("errors.invalidCredentials"):e("errors.generic",{message:r})}async function E(e,s={}){let t;try{t=await fetch(st,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify({op:e,...s})})}catch(d){throw Object.assign(new Error(d instanceof Error?d.message:"Network request failed"),{code:"network"})}let r;try{r=await t.json()}catch{r=void 0}if(!t.ok||!r||r.ok===!1){let d=new Error(r&&typeof r.error=="string"?r.error:`Request failed (${t.status})`);throw d.code=r&&typeof r.code=="string"?r.code:"http-failed",d.details=r&&r.details,d.status=t.status,d}return r}function K(e){if(!e||typeof e!="object"||Array.isArray(e))return e;let{ok:s,...t}=e;return t}function Pa(e){return[...new Set(String(e||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean))]}function as(e){if(!e)return"";let s=new Date(e);if(Number.isNaN(s.getTime()))return"";let t=r=>String(r).padStart(2,"0");return`${s.getFullYear()}-${t(s.getMonth()+1)}-${t(s.getDate())}T${t(s.getHours())}:${t(s.getMinutes())}`}function ss(e){if(!e)return null;let s=new Date(e);return Number.isNaN(s.getTime())?null:s.toISOString()}function ga(e){if(!e)return"";let s=new Date(e);if(Number.isNaN(s.getTime()))return"";try{return s.toLocaleString()}catch{return s.toISOString()}}function da(e){let s=Number(e);return!Number.isFinite(s)||s<0?"":s<1024?`${s} B`:s<1024*1024?`${Math.round(s/1024*10)/10} KiB`:`${Math.round(s/1024/1024*10)/10} MiB`}function ea(e,s){return(typeof s?.title=="string"?s.title:"").trim()?s.title:(typeof s?.username=="string"?s.username:"").trim()?s.username:(typeof s?.url=="string"?s.url:"").trim()?s.url:e("entry.untitled")}function ts(e,s){for(let t of[e?.username,e?.url])if(typeof t=="string"&&!(!t.trim()||t===s))return t;return"\u2014"}async function Aa(e){if(typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let s=document.createElement("textarea");s.value=e,s.setAttribute("readonly",""),s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select();let t=document.execCommand("copy");return document.body.removeChild(s),t}catch{return!1}}function ka(e){return new Promise((s,t)=>{let r=new FileReader;r.onerror=()=>t(r.error||new Error("Could not read the file")),r.onload=()=>{let d=typeof r.result=="string"?r.result:"",x=d.indexOf(",");s(x>=0?d.slice(x+1):d)},r.readAsDataURL(e)})}function Ba(e){let s=atob(String(e||"")),t=new Uint8Array(s.length);for(let r=0;r<s.length;r+=1)t[r]=s.charCodeAt(r);return t}function aa(e,s){let t=Ba(s),r=new Blob([t]),d=URL.createObjectURL(r),x=document.createElement("a");x.href=d,x.download=e,x.rel="noopener",document.body.appendChild(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(d),1e4)}function Ka(e,s){if(!e||!s)return null;if(e.id===s)return e;for(let t of e.groups||[]){let r=Ka(t,s);if(r)return r}return null}function ns(e,s){return s?s.algorithm==="AES-KDF"?e("settings.kdfSummaryAes",{rounds:s.rounds??0}):e("settings.kdfSummaryArgon",{algorithm:s.algorithm||"unknown",memory:s.memoryMiB??"?",iterations:s.iterations??"?",parallelism:s.parallelism??"?"}):""}function ya(e,s){if(!s||s.agentTools===!1)return e("panel.agentToolsDisabled");let t=r=>e(r?"common.on":"common.off");return e("panel.agentAccessSummary",{reveal:t(s.allowAgentReveal),mutations:t(s.allowAgentMutations),passwordArgs:t(s.allowPasswordInTools)})}var rt=fa(require("react"),1);var{useCallback:rs,useSyncExternalStore:dt}=rt,ca=new Map,Ma=new Set;function ds(){for(let e of[...Ma])try{e()}catch{}}function Be(e,s){let t=new Error(s||e);return t.code=e,t}function os(e){return e?{code:typeof e.code=="string"&&e.code?e.code:"local-write-failed",message:e instanceof Error?e.message:String(e)}:null}function La(){if(typeof window>"u")return!1;let e=typeof navigator<"u"?String(navigator.userAgent||""):"";if(/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(e)||typeof navigator<"u"&&navigator.userAgentData&&navigator.userAgentData.mobile)return!0;try{if(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)return!0}catch{}return!1}function ot(){return typeof window<"u"&&typeof window.showOpenFilePicker=="function"&&!La()}function Ua(){return typeof window<"u"&&typeof window.showSaveFilePicker=="function"&&!La()}function it({accept:e,multiple:s=!1}={}){return new Promise((t,r)=>{if(typeof document>"u"||!document.body){r(Be("local-picker-failed","The browser file picker is unavailable"));return}let d=document.createElement("input");d.type="file",d.style.position="fixed",d.style.left="-10000px",d.style.top="0",d.style.width="1px",d.style.height="1px",d.style.opacity="0",e&&(d.accept=e),d.multiple=!!s;let x=!1,u=null,y=()=>{let m=d.files&&d.files[0];return m?{fileName:m.name,file:m,handle:null}:null},v=()=>{u&&clearTimeout(u),u=setTimeout(()=>{let m=y();f(m||null)},500)},b=()=>{u&&clearTimeout(u),typeof window<"u"&&window.removeEventListener("focus",v),d.remove()},f=m=>{x||(x=!0,b(),t(m))};d.addEventListener("change",()=>{f(y())}),d.addEventListener("cancel",()=>f(null)),document.body.appendChild(d),typeof window<"u"&&window.addEventListener("focus",v);try{d.click()}catch(m){f(null),r(Be("local-picker-failed",m instanceof Error?m.message:String(m)))}})}function is(e,s){if(!(!Array.isArray(s)||s.length===0))return[{description:e||"Files",accept:{"application/octet-stream":s}}]}async function ls(e){if(!e||typeof e.queryPermission!="function")return;let s=await e.queryPermission({mode:"readwrite"});if(s!=="granted"&&typeof e.requestPermission=="function"&&(s=await e.requestPermission({mode:"readwrite"})),s!=="granted")throw Be("local-permission","Write permission for the local file was denied")}async function _e({description:e,extensions:s,writable:t=!1,multiple:r=!1}={}){if(ot())try{let x={multiple:!!r,excludeAcceptAllOption:!1};t&&(x.mode="readwrite");let u=is(e,s);u&&(x.types=u);let y=await window.showOpenFilePicker(x),v=r?y:[y[0]],b=[];for(let f of v){if(!f)continue;let m;try{m=await f.getFile()}catch(w){throw Be("local-read-failed",w instanceof Error?w.message:String(w))}let k=f;if(t)try{await ls(f)}catch{k=null}b.push({fileName:f.name||m.name,file:m,handle:k})}return r?b:b[0]||null}catch(x){if(x&&x.name==="AbortError")return null;if(x&&x.code)throw x;if(!(x&&["TypeError","SecurityError","NotSupportedError","NotAllowedError"].includes(x.name)))throw Be("local-picker-failed",x instanceof Error?x.message:String(x))}let d=!La()&&Array.isArray(s)&&s.length>0?s.join(","):void 0;try{return await it({accept:d,multiple:r})}catch(x){throw x&&x.code?x:Be("local-picker-failed",x instanceof Error?x.message:String(x))}}async function cs({suggestedName:e,description:s,extensions:t}={}){if(!Ua())return null;try{let r={suggestedName:e||"vault.kdbx"},d=is(s,t);d&&(r.types=d);let x=await window.showSaveFilePicker(r);return{fileName:x.name,handle:x}}catch(r){if(r&&r.name==="AbortError"||r&&["TypeError","SecurityError","NotSupportedError"].includes(r.name))return null;throw Be("local-picker-failed",r instanceof Error?r.message:String(r))}}async function Ie(e){try{return await ka(e)}catch(s){throw Be("local-read-failed",s instanceof Error?s.message:String(s))}}async function ps(e){if(!e||typeof e.getFile!="function")return null;let s=!0;try{if(typeof e.requestPermission=="function"){let r=await e.requestPermission({mode:"readwrite"});if(s=r==="granted",!s&&(r=await e.requestPermission({mode:"read"}),r!=="granted"))return null}else if(typeof e.queryPermission=="function"){let r=await e.queryPermission({mode:"readwrite"});if(s=r==="granted",!s&&(r=await e.queryPermission({mode:"read"}),r!=="granted"))return null}return{file:await e.getFile(),handle:s?e:null}}catch{return null}}async function va(e,s){if(!e||typeof e.createWritable!="function")throw Be("local-write-failed","The local file is not writable");try{await ls(e);let t=Ba(s),r=await e.createWritable();try{await r.write(new Blob([t])),await r.close()}catch(d){try{await r.abort?.()}catch{}throw d}}catch(t){if(t&&t.code)throw t;let r=t&&t.name;throw r==="NotAllowedError"||r==="SecurityError"?Be("local-permission","Write permission for the local file was denied"):Be("local-write-failed",t instanceof Error?t.message:String(t))}}function je(e){return ca.get(e)||null}function lt(e){return Ma.add(e),()=>Ma.delete(e)}function Ke(e,s={}){if(!e)return null;let r={...ca.get(e)||{id:e,fileName:"vault.kdbx",handle:null,needsDownload:!1,lastError:null,lastSyncedAt:null},...s,id:e};return ca.set(e,r),ds(),r}function Oa(e,{fileName:s,handle:t,needsDownload:r}={}){if(!e)return null;let d=ca.get(e);return Ke(e,{fileName:s||d?.fileName||"vault.kdbx",handle:t!==void 0?t:d?.handle??null,...r!==void 0?{needsDownload:!!r}:{}})}function oa(e){e&&ca.delete(e)&&ds()}function wa(e){let s=rs(r=>lt(r),[]),t=rs(()=>je(e),[e]);return dt(s,t,()=>null)}async function bs(e,s,t){let r=je(e);if(r){if(!r.handle){Ke(e,{fileName:s&&s.fileName||r.fileName,needsDownload:!0});return}try{let d=t&&typeof t=="object"?t:null;(!d||typeof d.dataBase64!="string")&&(d=K(await E("exportBytes",{vault:e}))),await va(r.handle,d.dataBase64),Ke(e,{fileName:d.fileName||r.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(d){Ke(e,{needsDownload:!0,lastError:os(d)})}}}async function ke(e,{force:s=!1}={}){let t=je(e),r=K(await E("save",{vault:e,force:!!s,...t&&t.handle?{includeData:!0}:{}})),{exported:d,...x}=r;return await bs(e,x,d),x}async function Na(e){await bs(e,null,null)}async function hs(e,{force:s=!1}={}){let t=je(e),r=K(await E("save",{vault:e,force:!!s})),d=K(await E("exportBytes",{vault:e,force:!!s})),x=d.fileName||t?.fileName||r.fileName||"vault.kdbx";if(t&&t.handle)try{await va(t.handle,d.dataBase64),Ke(e,{fileName:x,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(u){throw Ke(e,{needsDownload:!0,lastError:os(u)}),u}else aa(x,d.dataBase64),t&&Ke(e,{fileName:x,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()});return{info:r,fileName:x}}async function xs(e,{force:s=!1}={}){let t=je(e),r=K(await E("save",{vault:e,force:!!s})),d=K(await E("exportBytes",{vault:e,force:!!s})),x=d.fileName||t?.fileName||r.fileName||"vault.kdbx";return aa(x,d.dataBase64),t&&Ke(e,{fileName:x,...t.handle?{}:{needsDownload:!1,lastError:null}}),{info:r,fileName:x}}async function Ca(e,{force:s=!0}={}){let t=je(e),r,d=null;if(t&&t.handle)try{r=await t.handle.getFile()}catch(y){throw Be("local-read-failed",y instanceof Error?y.message:String(y))}else{let y=await _e({description:"KDBX",extensions:[".kdbx"],writable:!0});if(!y)return null;r=y.file,d=y.handle||null}let x=await Ie(r),u=K(await E("reloadUploaded",{vault:e,dataBase64:x,force:!!s}));return Ke(e,{fileName:r.name||t?.fileName||u.fileName,handle:d||t?.handle||null,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),u}var us="dsh-kdbx.recents.v2",ms="dsh-kdbx.hidden-files.v1",ct="dsh-kdbx",Sa="file-handles";var Ge,Ia;function Ga(){try{if(typeof window>"u"||!window.localStorage)return[];let e=JSON.parse(window.localStorage.getItem(ms)||"[]");return Array.isArray(e)?[...new Set(e.filter(s=>typeof s=="string"&&s.trim()!==""))]:[]}catch{return[]}}function Fa(e){let s=[...new Set((Array.isArray(e)?e:[]).filter(t=>typeof t=="string"&&t.trim()!==""))];try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ms,JSON.stringify(s))}catch{}return s}function pt(){try{if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID()}catch{}return`r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function bt(e){if(!e||typeof e!="object"||typeof e.id!="string"||!e.id.trim()||typeof e.fileName!="string"||!e.fileName.trim())return null;let s=typeof e.lastOpenedAt=="string"?e.lastOpenedAt:null,t=Number(e.size),r=typeof e.hostPath=="string"&&e.hostPath.trim()?e.hostPath.trim():null,d=typeof e.hostKeyFile=="string"&&e.hostKeyFile.trim()?e.hostKeyFile.trim():null;return{id:e.id,fileName:e.fileName,name:typeof e.name=="string"?e.name:"",size:Number.isFinite(t)&&t>=0?t:null,lastOpenedAt:s,hostPath:r,hostKeyFile:d}}function Va(){if(Ge)return Ge;try{if(typeof window>"u"||!window.localStorage)return Ge=[],Ge;let e=window.localStorage.getItem(us);if(!e)return Ge=[],Ge;let s=JSON.parse(e),t=Array.isArray(s)?s.map(bt).filter(Boolean):[];t.sort((r,d)=>String(d.lastOpenedAt||"").localeCompare(String(r.lastOpenedAt||""))),Ge=t.slice(0,10)}catch{Ge=[]}return Ge}function fs(e){Ge=e.slice(0,10);try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(us,JSON.stringify(Ge))}catch{}}function ht(){return typeof indexedDB>"u"?Promise.resolve(null):(Ia||(Ia=new Promise(e=>{try{let s=indexedDB.open(ct,1);s.onupgradeneeded=()=>{let t=s.result;t.objectStoreNames.contains(Sa)||t.createObjectStore(Sa)},s.onsuccess=()=>{let t=s.result;t.onversionchange=()=>{try{t.close()}catch{}},e(t)},s.onerror=()=>e(null),s.onblocked=()=>e(null)}catch{e(null)}})),Ia)}async function Xa(e,s){let t=await ht();return t?new Promise(r=>{try{let d=t.transaction(Sa,e),x=d.objectStore(Sa),u=s(x),y=null;u&&(u.onsuccess=()=>{y=u.result??null}),d.oncomplete=()=>r(e==="readonly"?y:!0),d.onerror=()=>r(null),d.onabort=()=>r(null)}catch{r(null)}}):null}function ja(e){return Xa("readonly",s=>s.get(e))}async function xt(e,s){await Xa("readwrite",t=>t.put(s,e))}async function gs(e){await Xa("readwrite",s=>s.delete(e))}async function ks(){let e=Va(),s=[];for(let t of e){let r=t.hostPath?null:await ja(t.id);s.push({...t,handle:r||null})}return s}async function Da({id:e,fileName:s,name:t,size:r,handle:d,hostPath:x,hostKeyFile:u}={}){let y=typeof s=="string"&&s.trim()?s.trim():"vault.kdbx",v=typeof x=="string"&&x.trim()?x.trim():null,b=u!==void 0,f=typeof u=="string"&&u.trim()?u.trim():null,m=[...Va()],k=-1;if(typeof e=="string"&&e&&(k=m.findIndex(g=>g.id===e)),k<0&&v&&(k=m.findIndex(g=>g.hostPath===v)),k<0)if(d){for(let g=0;g<m.length;g+=1){if(m[g].hostPath)continue;let L=await ja(m[g].id);if(L)try{if(L===d||typeof L.isSameEntry=="function"&&await L.isSameEntry(d)){k=g;break}}catch{}}if(k<0){let g=m.findIndex(L=>!L.hostPath&&L.fileName===y);g>=0&&(await ja(m[g].id)||(k=g))}}else k=m.findIndex(g=>!g.hostPath&&g.fileName===y);let w;k>=0?(w=m[k].id,m.splice(k,1)):typeof e=="string"&&e?w=e:w=pt();let S=Number(r),l={id:w,fileName:y,name:typeof t=="string"?t:"",size:Number.isFinite(S)&&S>=0?S:null,lastOpenedAt:new Date().toISOString(),...v?{hostPath:v}:{},...v&&b?{hostKeyFile:f}:{}};m.unshift(l);let C=m.slice(0,10),ne=m.slice(10);fs(C);for(let g of ne)await gs(g.id);return d&&await xt(w,d),{...l,handle:d||null}}function ys(e,s){let t=typeof e=="string"&&e.trim()?e.trim():"";if(!t)return!1;let r=typeof s=="string"&&s.trim()?s.trim():null,d=!1,x=Va().map(u=>u.hostPath!==t||(u.hostKeyFile||null)===r?u:(d=!0,{...u,hostKeyFile:r}));return d&&fs(x),d}async function vs(e){e&&await gs(e)}var a=fa(require("react"),1);var o=fa(require("react"),1),{useCallback:ws,useEffect:ut,useId:mt,useRef:$a,useState:ft}=o,pa=[],P={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"},Ns={key:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"8",cy:"15",r:"4",...P}),o.createElement("path",{d:"M11 12 20 3M16 7l2 2M18 5l2 2",...P})),shield:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6Z",...P}),o.createElement("path",{d:"m9 12 2 2 4-4",...P})),folder:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",...P})),folderOpen:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H3Z",...P}),o.createElement("path",{d:"M3 11h18l-2 8H5Z",...P})),trash:o.createElement(o.Fragment,null,o.createElement("path",{d:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",...P})),lock:o.createElement(o.Fragment,null,o.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...P}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3",...P})),unlock:o.createElement(o.Fragment,null,o.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...P}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 7-2.6",...P})),save:o.createElement(o.Fragment,null,o.createElement("path",{d:"M5 3h11l3 3v15H5Z",...P}),o.createElement("path",{d:"M8 3v6h8V3M8 21v-7h8v7",...P})),plus:o.createElement("path",{d:"M12 5v14M5 12h14",...P}),minus:o.createElement("path",{d:"M5 12h14",...P}),search:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"11",cy:"11",r:"7",...P}),o.createElement("path",{d:"m20 20-4-4",...P})),copy:o.createElement(o.Fragment,null,o.createElement("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2",...P}),o.createElement("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",...P})),eye:o.createElement(o.Fragment,null,o.createElement("path",{d:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",...P}),o.createElement("circle",{cx:"12",cy:"12",r:"3",...P})),eyeOff:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.4A17 17 0 0 0 2 12s4 7 10 7c1.3 0 2.5-.3 3.6-.8",...P}),o.createElement("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2",...P})),download:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16",...P})),upload:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 21V9M7 14l5-5 5 5M4 3h16",...P})),close:o.createElement("path",{d:"M6 6l12 12M18 6 6 18",...P}),settings:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"3",...P}),o.createElement("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1",...P})),back:o.createElement("path",{d:"M15 5l-7 7 7 7",...P}),chevronRight:o.createElement("path",{d:"M9 6l6 6-6 6",...P}),chevronDown:o.createElement("path",{d:"M6 9l6 6 6-6",...P}),file:o.createElement(o.Fragment,null,o.createElement("path",{d:"M6 3h8l4 4v14H6Z",...P}),o.createElement("path",{d:"M14 3v4h4",...P}),o.createElement("path",{d:"M9 12h6M9 16h6",...P})),clock:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"9",...P}),o.createElement("path",{d:"M12 7v5l3 2",...P})),info:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"9",...P}),o.createElement("path",{d:"M12 11v6",...P}),o.createElement("circle",{cx:"12",cy:"8",r:"1",fill:"currentColor"})),refresh:o.createElement(o.Fragment,null,o.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7M20 3v5h-5",...P})),warning:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3 2 21h20Z",...P}),o.createElement("path",{d:"M12 9v5",...P}),o.createElement("circle",{cx:"12",cy:"17.5",r:"1",fill:"currentColor"})),eyeKey:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"7",cy:"16",r:"4",...P}),o.createElement("path",{d:"M10 13 21 2M16 7l2 2M18 5l2 2",...P})),home:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",...P})),arrowUp:o.createElement("path",{d:"M12 19V5M6 11l6-6 6 6",...P})};function N({name:e,size:s=16,className:t}){return o.createElement("svg",{className:t,width:s,height:s,viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},Ns[e]||Ns.key)}function Cs(e){return e?[...e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(s=>!s.hasAttribute("disabled")&&s.getAttribute("aria-hidden")!=="true"):[]}function sa({title:e,children:s,footer:t,onClose:r,wide:d=!1,tt:x}){let u=$a(null),y=$a(r);y.current=r;let v=mt();return ut(()=>{let b=typeof document<"u"?document.activeElement:null,f=u.current;if(!f)return;pa.push(v);let m=f.querySelector("[data-autofocus]")||Cs(f)[0];m&&typeof m.focus=="function"&&m.focus();let k=w=>{if(pa[pa.length-1]!==v)return;if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),y.current?.();return}if(w.key!=="Tab")return;let S=Cs(f);if(S.length===0){w.preventDefault();return}let l=S[0],C=S[S.length-1];w.shiftKey&&document.activeElement===l?(w.preventDefault(),C.focus()):!w.shiftKey&&document.activeElement===C&&(w.preventDefault(),l.focus())};return document.addEventListener("keydown",k,!0),()=>{document.removeEventListener("keydown",k,!0);let w=pa.lastIndexOf(v);w>=0&&pa.splice(w,1),b&&typeof b.focus=="function"&&document.contains(b)&&b.focus()}},[]),o.createElement("div",{className:"dsh-kdbx-modal-layer",role:"presentation",onMouseDown:b=>{b.target===b.currentTarget&&y.current?.()}},o.createElement("div",{ref:u,className:`dsh-kdbx-modal${d?" dsh-kdbx-modal-wide":""}`,role:"dialog","aria-modal":"true","aria-labelledby":v},o.createElement("header",{className:"dsh-kdbx-modal-header"},o.createElement("h2",{id:v,className:"dsh-kdbx-modal-title"},e),o.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn","aria-label":x?x("modal.close"):"Close",title:x?x("modal.close"):"Close",onClick:()=>y.current?.()},o.createElement(N,{name:"close",size:16}))),o.createElement("div",{className:"dsh-kdbx-modal-body"},s),t?o.createElement("footer",{className:"dsh-kdbx-modal-footer"},t):null))}function gt({tt:e,title:s,message:t,confirmLabel:r,danger:d=!1,onConfirm:x,onCancel:u}){return o.createElement(sa,{title:s||e("common.confirmTitle"),onClose:u,tt:e,footer:o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"dsh-kdbx-btn","data-autofocus":!0,onClick:u},e("common.cancel")),o.createElement("button",{type:"button",className:`dsh-kdbx-btn ${d?"dsh-kdbx-btn-danger":"dsh-kdbx-btn-primary"}`,onClick:x},r||e("common.confirm")))},o.createElement("p",{className:"dsh-kdbx-confirm-text"},t))}function ba(e){let[s,t]=ft(null),r=$a(null),d=ws(y=>new Promise(v=>{r.current=v,t(y)}),[]),x=ws(y=>{let v=r.current;r.current=null,t(null),v&&v(y)},[]),u=s?o.createElement(gt,{tt:e,...s,onConfirm:()=>x(!0),onCancel:()=>x(!1)}):null;return[d,u]}function Ss({message:e}){return e?o.createElement("div",{className:"dsh-kdbx-toast",role:"status","aria-live":"polite"},o.createElement(N,{name:"shield",size:15}),o.createElement("span",null,e)):null}function we({label:e}){return o.createElement("span",{className:"dsh-kdbx-spinner-wrap",role:"status"},o.createElement("span",{className:"dsh-kdbx-spinner","aria-hidden":"true"}),e?o.createElement("span",null,e):null)}function ta({icon:e="key",title:s,hint:t}){return o.createElement("div",{className:"dsh-kdbx-empty"},o.createElement("div",{className:"dsh-kdbx-empty-icon"},o.createElement(N,{name:e,size:24})),o.createElement("div",{className:"dsh-kdbx-empty-title"},s),t?o.createElement("div",{className:"dsh-kdbx-empty-hint"},t):null)}function Z({label:e,hint:s,children:t}){return o.createElement("label",{className:"dsh-kdbx-field"},o.createElement("span",{className:"dsh-kdbx-field-label"},e),t,s?o.createElement("span",{className:"dsh-kdbx-field-hint"},s):null)}function na({tt:e,label:s,value:t,detail:r,onChoose:d,onClear:x,chooseLabel:u,hint:y,prominent:v=!1,disabled:b=!1,readOnly:f=!1}){let m=t?String(t).split(/[\\/]/).pop():"";return o.createElement("div",{className:"dsh-kdbx-field"},o.createElement("span",{className:"dsh-kdbx-field-label"},s),t?o.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":v?"true":void 0},o.createElement("span",{className:"dsh-kdbx-file-icon"},o.createElement(N,{name:"file",size:17})),o.createElement("div",{className:"dsh-kdbx-file-meta"},o.createElement("strong",{title:m},m),o.createElement("span",{title:r||t},r||t)),f?null:o.createElement("div",{className:"dsh-kdbx-file-actions"},o.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:b,onClick:d},e("common.change")),x?o.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),disabled:b,onClick:x},o.createElement(N,{name:"close",size:14})):null)):o.createElement("button",{type:"button",className:`dsh-kdbx-file-choose${v?" dsh-kdbx-file-choose-prominent":""}`,disabled:b,onClick:d},o.createElement(N,{name:"folder",size:17}),o.createElement("span",null,u)),y?o.createElement("span",{className:"dsh-kdbx-field-hint"},y):null)}function Qe({checked:e,onChange:s,label:t,title:r}){return o.createElement("label",{className:"dsh-kdbx-switch",title:r},o.createElement("input",{type:"checkbox",role:"switch",checked:e,onChange:d=>s(d.target.checked)}),o.createElement("span",{className:"dsh-kdbx-switch-track","aria-hidden":"true"},o.createElement("span",null)),o.createElement("span",{className:"dsh-kdbx-switch-label"},t))}var{useCallback:kt,useEffect:Ye,useRef:xa,useState:j}=a,yt=/^#[0-9a-fA-F]{6}$/;function ha(e){let t=(Array.isArray(e.fields)?e.fields:[]).filter(r=>!la.includes(r.name)).map((r,d)=>({key:`${r.name||"field"}-${d}`,name:r.name,value:r.value??"",protected:!!r.protected}));return{title:e.title??"",username:e.username??"",password:e.password??"",url:e.url??"",notes:e.notes??"",tags:(e.tags||[]).join(", "),customFields:t,groupId:e.groupId||"",expires:!!e.expires,expiryTime:as(e.expiryTime),overrideUrl:e.overrideUrl??"",icon:e.icon??0,fgColor:e.fgColor??"",bgColor:e.bgColor??""}}async function Ts(e,s,t,r){await Aa(e)?t(s("common.copied")):r(s("common.copyFailed"))}function vt({tt:e,vault:s,entryId:t,notify:r}){let[d,x]=j(null),[u,y]=j(0),[v,b]=j(Date.now()),[f,m]=j(""),k=xa(!1),w=kt(async()=>{if(!k.current){k.current=!0;try{let C=K(await E("totp",{vault:s.id,entryId:t}));x(C),y(Date.now()+Math.max(0,Number(C.remaining)||0)*1e3),b(Date.now()),m("")}catch(C){m(I(e,C))}finally{k.current=!1}}},[s.id,t,e]);if(Ye(()=>{w();let C=setInterval(()=>b(Date.now()),500);return()=>clearInterval(C)},[w]),Ye(()=>{d&&v>=u&&w()},[v,u,d,w]),f)return a.createElement("section",{className:"dsh-kdbx-totp dsh-kdbx-totp-error","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14})," ",e("totp.title")),a.createElement("div",{className:"dsh-kdbx-error-text"},e("totp.error",{message:f})));if(!d)return a.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14})," ",e("totp.title")),a.createElement(we,{label:e("common.loading")}));let S=Math.max(0,Math.ceil((u-v)/1e3)),l=Math.max(0,Math.min(100,S/Math.max(1,d.period)*100));return a.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14}),a.createElement("span",null,e("totp.title")),d.issuer?a.createElement("span",{className:"dsh-kdbx-muted"},"\xB7 ",d.issuer):null),a.createElement("div",{className:"dsh-kdbx-totp-row"},a.createElement("span",{className:"dsh-kdbx-totp-code"},d.code),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("totp.copy"),"aria-label":e("totp.copy"),onClick:()=>{Ts(d.code,e,r,r)}},a.createElement(N,{name:"copy",size:15})),a.createElement("span",{className:"dsh-kdbx-muted"},e("totp.remaining",{seconds:S}))),a.createElement("div",{className:"dsh-kdbx-progress",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":Math.round(l)},a.createElement("span",{style:{width:`${l}%`}})))}function Hs({tt:e,vault:s,entry:t,groups:r,recycleId:d,recycleAvailable:x=!0,onChanged:u,onDeleted:y,notify:v,onOpenGenerator:b,onError:f,onBackToList:m,onDirtyChange:k,saveRef:w,deleteRef:S}){let[l,C]=j(()=>ha(t)),[ne,g]=j(!1),[L,Q]=j(!1),[ee,T]=j(""),[X,A]=j(!1),[U,he]=j(null),[le,ye]=j(!1),[ie,He]=j(""),[H,z]=j(!1),$=xa(null),Ce=xa(0),[G,ze]=ba(e),V=!!(d&&t.groupId===d),ve=V||!x,ge=JSON.stringify(l)!==JSON.stringify(ha(t));Ye(()=>{typeof k=="function"&&k(ge)},[ge,k]),Ye(()=>()=>{typeof k=="function"&&k(!1)},[k]);let se=i=>C(D=>({...D,...i})),xe=()=>{Ce.current+=1,C(i=>({...i,customFields:[...i.customFields,{key:`new-field-${Ce.current}`,name:"",value:"",protected:!1}]}))},me=i=>{C(D=>({...D,customFields:D.customFields.filter((h,M)=>M!==i)}))},re=(i,D)=>{C(h=>({...h,customFields:h.customFields.map((M,de)=>de===i?{...M,...D}:M)}))};function Pe(){let i=[],D=new Set(la);for(let W of l.customFields){let _=W.name.trim();if(!_){if(W.value!=="")return{error:e("entry.fieldNameRequired")};continue}if(la.includes(_))return{error:e("entry.standardField",{name:_})};if(D.has(_))return{error:e("entry.duplicateField",{name:_})};D.add(_),i.push({name:_,value:W.value,protected:!!W.protected})}if(l.expires&&!l.expiryTime)return{error:e("entry.expiryRequired")};let h=Number(l.icon);if(!Number.isInteger(h)||h<0||h>68)return{error:e("entry.iconInvalid")};for(let W of[l.fgColor,l.bgColor]){let _=W.trim();if(_&&!yt.test(_))return{error:e("settings.invalidColor")}}let M=new Set(i.map(W=>W.name)),De=(t.fields||[]).map(W=>W.name).filter(W=>!la.includes(W)).filter(W=>!M.has(W)),te={fields:[{name:"Title",value:l.title},{name:"UserName",value:l.username},{name:"Password",value:l.password},{name:"URL",value:l.url},{name:"Notes",value:l.notes},...i],removeFields:De,tags:Pa(l.tags),expires:!!l.expires,expiryTime:l.expiryTime?ss(l.expiryTime):null,overrideUrl:l.overrideUrl.trim()||null,icon:h,fgColor:l.fgColor.trim()||null,bgColor:l.bgColor.trim()||null};return l.groupId&&l.groupId!==t.groupId&&(te.groupId=l.groupId),{patch:te}}async function ue(){if(L)return!1;T("");let i=Pe();if(i.error)return T(i.error),!1;Q(!0);try{let D=K(await E("updateEntry",{vault:s.id,entryId:t.id,patch:i.patch})),h=K(await ke(s.id));return C(ha(D)),he(null),u(D,h),v(e("entry.saveSuccess")),!0}catch(D){return T(I(e,D)),f(D),!1}finally{Q(!1)}}async function Re(){T(""),Q(!0);try{let i=K(await E("restoreEntry",{vault:s.id,entryId:t.id})),D=K(await ke(s.id));C(ha(i)),u(i,D),v(e("entry.restoreSuccess"))}catch(i){T(I(e,i)),f(i)}finally{Q(!1)}}async function Se(){let i=ea(e,t);if(await G({title:e("entry.delete"),message:V?e("entry.deletePermanentConfirm",{title:i}):x?e("entry.deleteConfirm",{title:i}):e("entry.deleteNoRecycleConfirm",{title:i}),confirmLabel:e(ve?"entry.deletePermanently":"common.delete"),danger:!0})){T(""),Q(!0);try{await E("deleteEntry",{vault:s.id,entryId:t.id,permanent:ve});let h=K(await ke(s.id));v(e("entry.deleteSuccess")),y(h)}catch(h){T(I(e,h)),f(h)}finally{Q(!1)}}}async function fe(){ye(!0),He("");try{let i=K(await E("history",{vault:s.id,entryId:t.id,reveal:!1}));he(i.history||[])}catch(i){He(e("entry.historyLoadError",{message:I(e,i)}))}finally{ye(!1)}}function Fe(){let i=!X;A(i),i&&U===null&&fe()}async function J(i){let D=ga(i.times?.lastModTime||i.lastModTime)||"\u2014";if(await G({title:e("entry.history"),message:ge?e("entry.restoreHistoryUnsavedConfirm",{time:D}):e("entry.restoreHistoryConfirm",{time:D}),confirmLabel:e("entry.restoreHistory")})){T(""),Q(!0);try{let M=K(await E("restoreHistory",{vault:s.id,entryId:t.id,index:i.index})),de=K(await ke(s.id));C(ha(M)),u(M,de),v(e("entry.restoreHistorySuccess")),await fe()}catch(M){T(I(e,M)),f(M)}finally{Q(!1)}}}async function ae(i){let D=i.target.files&&i.target.files[0];if(i.target.value="",!D)return;let h=(t.attachments||[]).some(M=>M.name===D.name);if(!(h&&!await G({title:e("entry.replaceAttachmentTitle"),message:e("entry.replaceAttachmentConfirm",{name:D.name}),confirmLabel:e("common.replace"),danger:!0}))){T(""),z(!0);try{let M=await ka(D),de=K(await E("addAttachment",{vault:s.id,entryId:t.id,name:D.name,dataBase64:M,overwrite:h})),De=K(await ke(s.id));u(de.entry,De),v(e("entry.attachmentAdded"))}catch(M){T(I(e,M)),f(M)}finally{z(!1)}}}async function Me(i){T("");try{let D=K(await E("getAttachment",{vault:s.id,entryId:t.id,name:i}));aa(i,D.dataBase64)}catch(D){T(I(e,D)),f(D)}}async function ce(i){if(await G({title:e("entry.deleteAttachment"),message:e("entry.deleteAttachmentConfirm",{name:i}),confirmLabel:e("common.delete"),danger:!0})){T(""),z(!0);try{let h=K(await E("deleteAttachment",{vault:s.id,entryId:t.id,name:i})),M=K(await ke(s.id));u(h.entry,M),v(e("entry.attachmentRemoved"))}catch(h){T(I(e,h)),f(h)}finally{z(!1)}}}function Le(){if(typeof b=="function"){b(i=>{C(D=>({...D,password:i})),g(!0)});return}E("generatePassword",{length:20}).then(i=>{C(D=>({...D,password:i.value})),g(!0)}).catch(i=>T(I(e,i)))}let Xe=t.attachments||[],Ue=l.overrideUrl.trim()||l.url.trim();return w&&(w.current=ue),S&&(S.current=Se),a.createElement("div",{className:"dsh-kdbx-detail-body"},a.createElement("div",{className:"dsh-kdbx-detail-top"},m?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:m},a.createElement(N,{name:"back",size:15})," ",e("entry.mobileBack")):null,a.createElement("div",{className:"dsh-kdbx-detail-heading"},a.createElement("div",{className:"dsh-kdbx-detail-title"},ea(e,t)),a.createElement("div",{className:"dsh-kdbx-muted"},t.times?.lastModTime?e("entry.modified",{time:ga(t.times.lastModTime)}):""))),a.createElement("div",{className:"dsh-kdbx-detail-scroll"},ee?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ee):null,a.createElement(Z,{label:e("entry.title")},a.createElement("input",{className:"dsh-kdbx-input",value:l.title,onChange:i=>se({title:i.target.value}),autoComplete:"off"})),a.createElement(Z,{label:e("entry.username")},a.createElement("input",{className:"dsh-kdbx-input",value:l.username,onChange:i=>se({username:i.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("entry.password")),a.createElement("div",{className:"dsh-kdbx-input-row"},a.createElement("div",{className:"dsh-kdbx-input-with-actions"},a.createElement("input",{className:"dsh-kdbx-input",type:ne?"text":"password","aria-label":e("entry.password"),value:l.password,onChange:i=>se({password:i.target.value}),autoComplete:"new-password",spellCheck:!1}),a.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e(ne?"entry.hidePassword":"entry.showPassword"),"aria-label":e(ne?"entry.hidePassword":"entry.showPassword"),onClick:()=>g(i=>!i)},a.createElement(N,{name:ne?"eyeOff":"eye",size:15})),a.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e("entry.copyPassword"),"aria-label":e("entry.copyPassword"),onClick:()=>{Ts(l.password,e,v,T)},disabled:!l.password},a.createElement(N,{name:"copy",size:15}))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:Le},a.createElement(N,{name:"refresh",size:14})," ",e("entry.generate"))),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("entry.markedProtected"))),a.createElement(Z,{label:e("entry.url")},a.createElement("div",{className:"dsh-kdbx-input-row"},a.createElement("input",{className:"dsh-kdbx-input",value:l.url,onChange:i=>se({url:i.target.value}),autoComplete:"off",spellCheck:!1}),/^https?:\/\//i.test(Ue)?a.createElement("a",{className:"dsh-kdbx-btn",href:Ue,target:"_blank",rel:"noreferrer",title:e("entry.openUrl")},a.createElement(N,{name:"file",size:14})," ",e("common.open")):null)),a.createElement(Z,{label:e("entry.notes")},a.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:l.notes,onChange:i=>se({notes:i.target.value})})),a.createElement("div",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,e("entry.customFields")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:xe},a.createElement(N,{name:"plus",size:13})," ",e("entry.addField"))),l.customFields.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.addField")):l.customFields.map((i,D)=>a.createElement("div",{className:"dsh-kdbx-custom-field",key:i.key},a.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-custom-name",placeholder:e("entry.fieldName"),"aria-label":e("entry.fieldName"),value:i.name,onChange:h=>re(D,{name:h.target.value}),autoComplete:"off",spellCheck:!1}),a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.fieldValue"),"aria-label":e("entry.fieldValue"),type:i.protected?"password":"text",value:i.value,onChange:h=>re(D,{value:h.target.value}),autoComplete:"off",spellCheck:!1}),a.createElement("label",{className:"dsh-kdbx-check dsh-kdbx-custom-protected"},a.createElement("input",{type:"checkbox",checked:i.protected,onChange:h=>re(D,{protected:h.target.checked})}),a.createElement("span",null,e("entry.fieldProtected"))),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),onClick:()=>me(D)},a.createElement(N,{name:"close",size:14}))))),a.createElement(Z,{label:e("entry.tags"),hint:e("entry.tagsPlaceholder")},a.createElement("input",{className:"dsh-kdbx-input",value:l.tags,onChange:i=>se({tags:i.target.value}),autoComplete:"off"})),a.createElement(Z,{label:e("entry.group")},a.createElement("select",{className:"dsh-kdbx-input",value:l.groupId,onChange:i=>se({groupId:i.target.value})},(r||[]).map(i=>a.createElement("option",{key:i.id,value:i.id,disabled:i.isRecycleBin&&i.id!==t.groupId},`${"\xA0".repeat(Math.max(0,(i.depth||0)*2))}${i.name||"\u2014"}${i.isRecycleBin?` (${e("tree.recycle")})`:""}`)))),a.createElement("div",{className:"dsh-kdbx-expiry-row"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:l.expires,onChange:i=>se({expires:i.target.checked})}),a.createElement("span",null,e("entry.expires"))),a.createElement("input",{className:"dsh-kdbx-input",type:"datetime-local","aria-label":e("entry.expiryTime"),value:l.expiryTime,disabled:!l.expires,onChange:i=>se({expiryTime:i.target.value})})),a.createElement("details",{className:"dsh-kdbx-advanced"},a.createElement("summary",null,e("entry.advanced")),a.createElement(Z,{label:e("entry.overrideUrl")},a.createElement("input",{className:"dsh-kdbx-input",value:l.overrideUrl,onChange:i=>se({overrideUrl:i.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("entry.icon")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"68",value:l.icon,onChange:i=>se({icon:i.target.value})})),a.createElement(Z,{label:e("entry.fgColor")},a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:l.fgColor,onChange:i=>se({fgColor:i.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement(Z,{label:e("entry.bgColor")},a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:l.bgColor,onChange:i=>se({bgColor:i.target.value}),autoComplete:"off",spellCheck:!1})))),t.hasTotp?a.createElement(vt,{tt:e,vault:s,entryId:t.id,notify:v}):null,a.createElement("section",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,a.createElement(N,{name:"file",size:14})," ",e("entry.attachments")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:H,onClick:()=>$.current?.click()},H?a.createElement(we,{label:e("entry.uploading")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"upload",size:13})," ",e("entry.addAttachment"))),a.createElement("input",{ref:$,type:"file",className:"dsh-kdbx-hidden-input",onChange:i=>{ae(i)}})),Xe.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.noAttachments")):a.createElement("div",{className:"dsh-kdbx-attachment-list"},Xe.map(i=>a.createElement("div",{className:"dsh-kdbx-attachment-row",key:i.name},a.createElement("div",{className:"dsh-kdbx-attachment-name"},a.createElement(N,{name:"file",size:14}),a.createElement("span",{title:i.name},i.name),a.createElement("span",{className:"dsh-kdbx-muted"},da(i.size))),a.createElement("div",{className:"dsh-kdbx-row-actions"},a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.download"),"aria-label":`${e("entry.download")} ${i.name}`,onClick:()=>{Me(i.name)}},a.createElement(N,{name:"download",size:14})),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.deleteAttachment"),"aria-label":`${e("entry.deleteAttachment")} ${i.name}`,disabled:H,onClick:()=>{ce(i.name)}},a.createElement(N,{name:"trash",size:14}))))))),a.createElement("section",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,a.createElement(N,{name:"clock",size:14})," ",e("entry.history")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Fe},e(X?"common.close":"entry.historyLoad"))),X?le?a.createElement(we,{label:e("common.loading")}):ie?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ie):!U||U.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.historyEmpty")):a.createElement("div",{className:"dsh-kdbx-history-list"},U.map(i=>a.createElement("div",{className:"dsh-kdbx-history-row",key:i.index},a.createElement("div",null,a.createElement("div",null,ga(i.times?.lastModTime||i.lastModTime)||`#${i.index+1}`),a.createElement("div",{className:"dsh-kdbx-muted"},ea(e,i))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:L,onClick:()=>{J(i)}},e("entry.restoreHistory"))))):null)),a.createElement("div",{className:"dsh-kdbx-detail-footer"},a.createElement("div",{className:"dsh-kdbx-detail-footer-left"},V?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:L,onClick:()=>{Re()}},a.createElement(N,{name:"unlock",size:14})," ",e("entry.restore")):null),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:L,onClick:()=>{ue()}},L?a.createElement(we,{label:e("entry.saving")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"save",size:14})," ",e("entry.save")))),ze)}function Fs(e){return{name:e.name||"",notes:e.notes||"",tags:(e.tags||[]).join(", "),parentId:e.parentId||""}}function zs({tt:e,vault:s,group:t,groups:r,recycleId:d,recycleAvailable:x=!0,onChanged:u,onDeleted:y,notify:v,onError:b,onBackToList:f,onDirtyChange:m,saveRef:k}){let[w,S]=j(()=>Fs(t)),[l,C]=j(!1),[ne,g]=j(""),[L,Q]=ba(e),ee=!!(d&&t.parentId===d),T=ee||!x,X=!!t.isRoot,A=!!t.isRecycleBin,U=(r||[]).filter(H=>H.id!==t.id),he=JSON.stringify(w)!==JSON.stringify(Fs(t));Ye(()=>{typeof m=="function"&&m(he)},[he,m]),Ye(()=>()=>{typeof m=="function"&&m(!1)},[m]);async function le(){if(l)return!1;if(g(""),!w.name.trim())return g(e("group.nameRequired")),!1;C(!0);try{let H={name:w.name.trim(),notes:w.notes,tags:Pa(w.tags)};!X&&!A&&w.parentId&&w.parentId!==t.parentId&&(H.parentId=w.parentId),await E("updateGroup",{vault:s.id,groupId:t.id,patch:H});let z=K(await ke(s.id));return u(z),v(e("group.saveSuccess")),!0}catch(H){return g(I(e,H)),b(H),!1}finally{C(!1)}}async function ye(){let H=t.name||e("group.title");if(await L({title:e("group.delete"),message:ee?e("group.deletePermanentConfirm",{name:H}):x?e("group.deleteConfirm",{name:H}):e("group.deleteNoRecycleConfirm",{name:H}),confirmLabel:e(T?"group.deletePermanently":"common.delete"),danger:!0})){g(""),C(!0);try{await E("deleteGroup",{vault:s.id,groupId:t.id,permanent:T});let $=K(await ke(s.id));v(e("group.deleteSuccess")),y($,t.id)}catch($){g(I(e,$)),b($)}finally{C(!1)}}}async function ie(){g(""),C(!0);try{await E("restoreGroup",{vault:s.id,groupId:t.id});let H=K(await ke(s.id));u(H),v(e("group.restoreSuccess"))}catch(H){g(I(e,H)),b(H)}finally{C(!1)}}async function He(){if(await L({title:e("group.emptyRecycle"),message:e("group.emptyRecycleConfirm"),confirmLabel:e("group.emptyRecycle"),danger:!0})){g(""),C(!0);try{let z=K(await E("emptyRecycleBin",{vault:s.id})),$=K(await ke(s.id));u($),v(e("group.emptySuccess",{entries:z.removedEntries||0,groups:z.removedGroups||0}))}catch(z){g(I(e,z)),b(z)}finally{C(!1)}}}return k&&(k.current=le),a.createElement("div",{className:"dsh-kdbx-detail-body"},a.createElement("div",{className:"dsh-kdbx-detail-top"},f?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:f},a.createElement(N,{name:"back",size:15})," ",e("entry.mobileBack")):null,a.createElement("div",{className:"dsh-kdbx-detail-heading"},a.createElement("div",{className:"dsh-kdbx-detail-title"},a.createElement(N,{name:A?"trash":"folder",size:18}),A?e("group.recycle"):t.name||e("group.title")),a.createElement("div",{className:"dsh-kdbx-muted"},e("group.directEntries",{count:t.directEntryCount??0})," \xB7 ",e("group.totalEntries",{count:t.totalEntryCount??0})))),a.createElement("div",{className:"dsh-kdbx-detail-scroll"},ne?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ne):null,a.createElement(Z,{label:e("group.title")},a.createElement("input",{className:"dsh-kdbx-input",value:w.name,onChange:H=>S(z=>({...z,name:H.target.value})),autoComplete:"off"})),a.createElement(Z,{label:e("group.notes")},a.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:w.notes,onChange:H=>S(z=>({...z,notes:H.target.value}))})),a.createElement(Z,{label:e("group.tags"),hint:e("entry.tagsPlaceholder")},a.createElement("input",{className:"dsh-kdbx-input",value:w.tags,onChange:H=>S(z=>({...z,tags:H.target.value})),autoComplete:"off"})),!X&&!A?a.createElement(Z,{label:e("group.parent")},a.createElement("select",{className:"dsh-kdbx-input",value:w.parentId,onChange:H=>S(z=>({...z,parentId:H.target.value}))},U.map(H=>a.createElement("option",{key:H.id,value:H.id,disabled:H.isRecycleBin},`${"\xA0".repeat(Math.max(0,(H.depth||0)*2))}${H.name||"\u2014"}`)))):null),a.createElement("div",{className:"dsh-kdbx-detail-footer"},a.createElement("div",{className:"dsh-kdbx-detail-footer-left"},ee?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:l,onClick:()=>{ie()}},a.createElement(N,{name:"unlock",size:14})," ",e("group.restore")):null,A?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:l,onClick:()=>{He()}},a.createElement(N,{name:"trash",size:14})," ",e("group.emptyRecycle")):null,!X&&!A?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:l,onClick:()=>{ye()}},a.createElement(N,{name:"trash",size:14})," ",e(T?"group.deletePermanently":"group.delete")):null),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:l,onClick:()=>{le()}},l?a.createElement(we,{label:e("common.saving")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"save",size:14})," ",e("group.save")))),Q)}var Ds={mode:"password",length:20,lowercase:!0,uppercase:!0,digits:!0,symbols:!0,excludeAmbiguous:!1,words:5,separator:"-",capitalize:!1,includeNumber:!1};function Rs({tt:e,onClose:s,onUse:t,notify:r}){let[d,x]=j(Ds),[u,y]=j(null),[v,b]=j(!1),[f,m]=j("");async function k(l){if(l.mode!=="passphrase"&&!l.lowercase&&!l.uppercase&&!l.digits&&!l.symbols){m(e("gen.needClass"));return}b(!0),m("");try{let C=K(await E("generatePassword",{mode:l.mode,length:l.length,lowercase:l.lowercase,uppercase:l.uppercase,digits:l.digits,symbols:l.symbols,excludeAmbiguous:l.excludeAmbiguous,words:l.words,separator:l.separator,capitalize:l.capitalize,includeNumber:l.includeNumber}));y(C)}catch(C){m(e("gen.error",{message:I(e,C)}))}finally{b(!1)}}Ye(()=>{k(Ds)},[]);function w(l,C){x(ne=>({...ne,[l]:C})),y(null),m("")}async function S(){!u||!u.value||(typeof t=="function"&&t(u.value),s())}return a.createElement(sa,{title:e("gen.title"),onClose:s,tt:e,footer:a.createElement(a.Fragment,null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:s},e("common.close")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!u||!u.value,onClick:()=>{Aa(u.value).then(l=>r(e(l?"gen.copied":"common.copyFailed")))}},a.createElement(N,{name:"copy",size:14})," ",e("common.copy")),typeof t=="function"?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!u||!u.value,onClick:()=>{S()}},e("gen.use")):null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:v,onClick:()=>{k(d)}},e("gen.regenerate")))},a.createElement("div",{className:"dsh-kdbx-tabs",role:"tablist"},a.createElement("button",{type:"button",role:"tab","aria-selected":d.mode==="password",className:`dsh-kdbx-tab${d.mode==="password"?" dsh-kdbx-tab-active":""}`,onClick:()=>w("mode","password")},e("gen.modePassword")),a.createElement("button",{type:"button",role:"tab","aria-selected":d.mode==="passphrase",className:`dsh-kdbx-tab${d.mode==="passphrase"?" dsh-kdbx-tab-active":""}`,onClick:()=>w("mode","passphrase")},e("gen.modePassphrase"))),f?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},f):null,a.createElement("div",{className:"dsh-kdbx-generator-result","aria-live":"polite"},a.createElement("div",{className:"dsh-kdbx-field-label"},e("gen.result")),a.createElement("div",{className:"dsh-kdbx-generator-value"},v?a.createElement(we,{label:e("common.loading")}):u?.value||"\u2014"),u?.entropyBits?a.createElement("div",{className:"dsh-kdbx-muted"},e("gen.entropy",{bits:u.entropyBits})):null),d.mode==="password"?a.createElement(a.Fragment,null,a.createElement(Z,{label:e("gen.length")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"4",max:"256",value:d.length,onChange:l=>w("length",Number(l.target.value))})),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement(Qe,{label:e("gen.lowercase"),checked:d.lowercase,onChange:l=>w("lowercase",l)}),a.createElement(Qe,{label:e("gen.uppercase"),checked:d.uppercase,onChange:l=>w("uppercase",l)}),a.createElement(Qe,{label:e("gen.digits"),checked:d.digits,onChange:l=>w("digits",l)}),a.createElement(Qe,{label:e("gen.symbols"),checked:d.symbols,onChange:l=>w("symbols",l)}),a.createElement(Qe,{label:e("gen.excludeAmbiguous"),checked:d.excludeAmbiguous,onChange:l=>w("excludeAmbiguous",l)})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{k(d)}},e("gen.generate"))):a.createElement(a.Fragment,null,a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("gen.words")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"2",max:"20",value:d.words,onChange:l=>w("words",Number(l.target.value))})),a.createElement(Z,{label:e("gen.separator")},a.createElement("input",{className:"dsh-kdbx-input",maxLength:8,value:d.separator,onChange:l=>w("separator",l.target.value)}))),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement(Qe,{label:e("gen.capitalize"),checked:d.capitalize,onChange:l=>w("capitalize",l)}),a.createElement(Qe,{label:e("gen.includeNumber"),checked:d.includeNumber,onChange:l=>w("includeNumber",l)})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{k(d)}},e("gen.generate"))))}function qa(e){let s=String(e||"").toLowerCase();return s.includes("argon2id")?"argon2id":s.includes("argon2d")?"argon2d":"aes"}var wt=new Set(["cleanup","setVersion","setKdf","merge","mergeUploaded"]);function Es({tt:e,vault:s,config:t,onQueueDownload:r,onClose:d,onChanged:x,onReloaded:u,notify:y,onError:v}){let[b,f]=j(s),[m,k]=j(!1),[w,S]=j(""),[l,C]=j(null),[ne,g]=j(""),[L,Q]=j(""),[ee,T]=j(null),[X,A]=j(null),[U,he]=j(!1),[le,ye]=j(!1),[ie,He]=j(!1),[H,z]=j(b.version?.major||4),[$,Ce]=j(qa(b.kdf?.algorithm)),[G,ze]=j(null),[V,ve]=j(""),[ge,se]=j(null),xe=xa(null),me=xa(null),re=wa(s.id),Pe=Ua(),ue=!!b.managed;Ye(()=>{z(b.version?.major||4),Ce(qa(b.kdf?.algorithm))},[b.version?.major,b.kdf?.algorithm]),Ye(()=>{l&&(xe.current?.scrollIntoView?.({block:"nearest"}),me.current?.focus?.())},[l]);async function Re(){try{if(U){if(ue)return;let h=String(re?.fileName||b.fileName||"vault.kdbx").replace(/\.kdbx$/i,"")||"vault",M=await cs({suggestedName:`${h}.key`,description:e("local.keyFileDescription")});M&&A(M)}else{let h=await _e({description:e("local.keyFileDescription")});if(!h)return;if(h.file.size>1024*1024){S(e("errors.keyfile"));return}T(h)}}catch(h){S(I(e,h))}}async function Se(){try{let h=await _e({description:e("local.mergeDescription"),extensions:[".kdbx"]});h&&ze(h)}catch(h){S(I(e,h))}}async function fe(){try{let h=await _e({description:e("local.keyFileDescription")});if(!h)return;if(h.file.size>1024*1024){S(e("errors.keyfile"));return}se(h)}catch(h){S(I(e,h))}}function Fe(h){he(h),T(null),h||A(null)}async function J(){let h=K(await E("info",{vault:s.id}));return f(h),x(h),h}async function ae(h,M,{save:de=!1,successKey:De,messageParams:be={},refresh:te=!0,reloadView:W=!1}={}){k(!0),S(""),C(null);try{return await E(h,{vault:s.id,...M}),de?await ke(s.id):wt.has(h)&&await Na(s.id),te&&await J(),y(e(De,be)),W&&u?.(),!0}catch(_){return S(I(e,_)),v(_),!1}finally{k(!1)}}async function Me(){if(ie&&ne){S(e("settings.passwordConflict"));return}if(ne!==L){S(e("settings.passwordMismatch"));return}if(!ne&&!ie&&!ee&&!le&&!U){S(e("settings.needChange"));return}k(!0),S("");try{let h=!U&&ee?await Ie(ee.file):void 0,M=await E("changeCredentials",{vault:s.id,newPassword:ie?"":ne||void 0,keyFileBase64:h,generateKeyFile:U,removeKeyFile:le}),de=K(M);if(await Na(s.id),ue)ys(de.path||s.path,de.keyFile?.path||null);else if(de.generatedKeyFile){let De=!1;if(X?.handle)try{await va(X.handle,de.generatedKeyFile.dataBase64),De=!0}catch{De=!1}De||r?.({fileName:de.generatedKeyFile.fileName,dataBase64:de.generatedKeyFile.dataBase64,message:e("download.keyFileHint",{name:de.generatedKeyFile.fileName})})}await J(),g(""),Q(""),T(null),A(null),he(!1),ye(!1),He(!1),y(e("settings.credentialsSuccess"))}catch(h){S(I(e,h)),v(h)}finally{k(!1)}}async function ce(){k(!0),S(""),C(null);try{await E("forgetCredential",{vault:s.id}),await J(),y(e("settings.forgetSuccess"))}catch(h){S(I(e,h)),v(h)}finally{k(!1)}}async function Le(){k(!0),S(""),C(null);try{if(!(b.temporary||re?await Ca(s.id,{force:!0}):K(await E("reload",{vault:s.id,force:!0}))))return;await J(),u?.(),y(e("settings.reloadSuccess"))}catch(h){S(I(e,h)),v(h)}finally{k(!1)}}async function Xe(){if(!G){S(e("settings.mergePathRequired"));return}let h=Number(t&&t.maxUploadBytes)||0;if(h&&G.file.size>h){S(e("errors.uploadTooLarge",{limit:da(h)}));return}k(!0),S(""),C(null);try{let M=await Ie(G.file),de=ge?await Ie(ge.file):void 0;await E("mergeUploaded",{vault:s.id,fileName:G.fileName,dataBase64:M,password:V||void 0,keyFileBase64:de}),await Na(s.id),await J(),y(e("settings.mergeSuccess")),ve(""),se(null),ze(null),u?.()}catch(M){S(I(e,M)),v(M)}finally{k(!1)}}let Ue=ns(e,b.kdf),i=b.version?.major===3,D=!!(b.recycleBinEnabled&&b.recycleBinId);return a.createElement(sa,{title:e("settings.title"),onClose:d,tt:e,wide:!0,footer:a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:d},e("settings.close"))},w?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},w):null,l?a.createElement("div",{ref:xe,className:"dsh-kdbx-warning-block",role:"alertdialog","aria-label":e("common.confirmTitle")},a.createElement("div",null,a.createElement(N,{name:"warning",size:16})," ",l.message),a.createElement("div",{className:"dsh-kdbx-warning-actions"},a.createElement("button",{ref:me,type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>C(null)},e("common.cancel")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:m,onClick:()=>{l.run()}},l.confirmLabel))):null,a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.overview")),a.createElement("div",{className:"dsh-kdbx-kv"},a.createElement("div",null,a.createElement("span",null,e("settings.name")),a.createElement("strong",null,b.name||e("entry.untitled"))),a.createElement("div",null,a.createElement("span",null,e("settings.path")),a.createElement("code",{title:b.temporary?b.fileName:b.path},b.temporary?e("settings.temporaryCopy"):b.path)),b.keyFile?a.createElement("div",null,a.createElement("span",null,e("settings.keyFile")),a.createElement("code",{title:b.keyFile.path},b.keyFile.path)):null,re?a.createElement("div",null,a.createElement("span",null,e("settings.localFile")),a.createElement("strong",null,`${re.fileName} \xB7 ${re.handle?e("settings.localFileHandle"):e("settings.localFilePending")}`)):null,a.createElement("div",null,a.createElement("span",null,e("settings.format")),a.createElement("strong",null,b.format)),a.createElement("div",null,a.createElement("span",null,e("settings.kdf")),a.createElement("strong",null,Ue)),a.createElement("div",null,a.createElement("span",null,e("settings.cipher")),a.createElement("strong",null,b.cipher)),a.createElement("div",null,a.createElement("span",null,e("settings.entries")),a.createElement("strong",null,b.entryCount)),a.createElement("div",null,a.createElement("span",null,e("settings.groups")),a.createElement("strong",null,b.groupCount)),a.createElement("div",null,a.createElement("span",null,e("settings.savedCredential")),a.createElement("strong",null,b.savedCredential?e("settings.savedYes"):e("settings.savedNo")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},ya(e,t))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.credentials")),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("settings.newPassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:ne,autoComplete:"new-password",onChange:h=>g(h.target.value)})),a.createElement(Z,{label:e("settings.confirmPassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:L,autoComplete:"new-password",onChange:h=>Q(h.target.value)}))),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:ie,onChange:h=>He(h.target.checked)}),a.createElement("span",null,e("settings.removePassword"))),a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:le,onChange:h=>ye(h.target.checked)}),a.createElement("span",null,e("settings.removeKeyFile")))),U?ue?a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):Pe?a.createElement(na,{tt:e,label:e("panel.keyFileTarget"),value:X?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Re()},onClear:X?()=>A(null):void 0,chooseLabel:e("panel.chooseKeyFileTarget"),hint:X?void 0:e("panel.keyFileSaveHint"),disabled:m}):a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHint"))):a.createElement(na,{tt:e,label:e("settings.newKeyFile"),value:ee?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Re()},onClear:ee?()=>T(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:m}),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:U,onChange:h=>Fe(h.target.checked)}),a.createElement("span",null,e("settings.generateKeyFile")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.credentialsHint")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:m,onClick:()=>{Me()}},m?a.createElement(we,{label:e("common.saving")}):e("settings.applyCredentials"))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.formatKdf")),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("settings.version")},a.createElement("select",{className:"dsh-kdbx-input",value:H,onChange:h=>z(Number(h.target.value))},a.createElement("option",{value:4},"KDBX 4"),a.createElement("option",{value:3},"KDBX 3"))),a.createElement(Z,{label:e("settings.kdfSelect"),hint:i?e("settings.kdfUnavailable3"):void 0},a.createElement("select",{className:"dsh-kdbx-input",value:i?"aes":$,disabled:i,onChange:h=>Ce(h.target.value)},a.createElement("option",{value:"argon2id"},"Argon2id"),a.createElement("option",{value:"argon2d"},"Argon2d"),a.createElement("option",{value:"aes"},"AES-KDF")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.formatHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||H===(b.version?.major||4),onClick:()=>{ae("setVersion",{version:H},{successKey:"settings.versionSuccess"})}},e("settings.applyVersion")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||i||$===qa(b.kdf?.algorithm),onClick:()=>{ae("setKdf",{kdf:$},{successKey:"settings.kdfSuccess"})}},e("settings.applyKdf")))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.maintenance")),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.cleanupHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>C({message:e("settings.confirmCleanup"),confirmLabel:e("settings.confirm"),run:()=>ae("cleanup",{},{successKey:"settings.cleanupSuccess"})})},e("settings.cleanup")),D?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:m,onClick:()=>C({message:e("settings.confirmEmpty"),confirmLabel:e("settings.confirm"),run:()=>ae("emptyRecycleBin",{},{save:!0,successKey:"settings.emptySuccess",reloadView:!0})})},e("settings.emptyRecycle")):a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>{ae("createRecycleBin",{},{save:!0,successKey:"settings.createRecycleSuccess"})}},e("settings.createRecycle"))),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.reloadHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>C({message:e("settings.confirmReload"),confirmLabel:e("settings.confirm"),run:()=>Le()})},a.createElement(N,{name:"refresh",size:14})," ",e("settings.reload"))),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.forgetCredentialHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||!b.savedCredential,onClick:()=>C({message:e("settings.confirmForget"),confirmLabel:e("settings.confirm"),run:()=>ce()})},e("settings.forgetCredential")))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.merge")),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.mergeHint")),a.createElement(na,{tt:e,label:e("settings.mergePath"),value:G?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Se()},onClear:G?()=>ze(null):void 0,chooseLabel:e("settings.mergePath"),disabled:m}),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("settings.mergePassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:V,onChange:h=>ve(h.target.value),autoComplete:"off"})),a.createElement(na,{tt:e,label:e("settings.mergeKeyFile"),value:ge?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{fe()},onClear:ge?()=>se(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:m})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:m,onClick:()=>{Xe()}},e("settings.mergeButton"))))}var Ps={"panel.title":"\u5BC6\u7801\u5E93","panel.subtitle":"\u672C\u5730 KeePass KDBX \u6570\u636E\u5E93","panel.unlockTitle":"\u89E3\u9501\u5BC6\u7801\u5E93","panel.unlockSubtitle":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u6253\u5F00 KDBX \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host\uFF0C\u9ED8\u8BA4\u4EC5\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.recent":"\u6700\u8FD1\u4F7F\u7528","panel.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u4F7F\u7528\u7684\u5BC6\u7801\u5E93","panel.openVaults":"\u5DF2\u89E3\u9501\u7684\u5BC6\u7801\u5E93","panel.useVault":"\u5207\u6362","panel.tabUnlock":"\u89E3\u9501","panel.tabCreate":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.newVaultAction":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"\u8BF7\u5148\u9009\u62E9 KDBX \u6587\u4EF6","panel.passwordPlaceholder":"\u8F93\u5165\u4E3B\u5BC6\u7801","panel.keyFilePlaceholder":"\u5BC6\u94A5\u6587\u4EF6\u8DEF\u5F84\uFF08\u53EF\u9009\uFF09","panel.remember":"\u8BB0\u4F4F\u4E3B\u5BC6\u7801\uFF08\u4F9B\u4EE3\u7406\u5DE5\u5177\u89E3\u9501\uFF09","panel.rememberHint":"\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u5B57\u8282\u4F1A\u5199\u5165\u672C\u673A DSH \u51ED\u636E\u5E93\uFF0C\u4EE5\u4FBF\u4EE3\u7406\u5DE5\u5177\u514D\u5BC6\u89E3\u9501\u6B64\u6587\u4EF6\uFF1B\u4E0D\u52FE\u9009\u5219\u53EA\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.keyFileHint":"\u53EF\u9009\uFF1B\u53EF\u540C\u65F6\u4F7F\u7528\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u3002","panel.keyFileHintHost":"\u53EF\u9009\uFF1B\u6240\u9009\u5BC6\u94A5\u6587\u4EF6\u4F1A\u4E00\u5E76\u4FDD\u5B58\u5230 DSH Host\uFF0C\u53EF\u4E0E\u4E3B\u5BC6\u7801\u540C\u65F6\u4F7F\u7528\u3002","panel.unlock":"\u89E3\u9501","panel.unlocking":"\u6B63\u5728\u89E3\u9501\u2026","panel.creating":"\u6B63\u5728\u521B\u5EFA\u2026","panel.createTitle":"\u65B0\u5EFA KDBX \u5BC6\u7801\u5E93","panel.createName":"\u6570\u636E\u5E93\u540D\u79F0","panel.createNamePlaceholder":"\u6211\u7684\u5BC6\u7801\u5E93","panel.createPassword":"\u4E3B\u5BC6\u7801","panel.createConfirm":"\u786E\u8BA4\u4E3B\u5BC6\u7801","panel.mismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","panel.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","panel.generateKeyFileHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.keyFileRequired":"\u52FE\u9009\u751F\u6210\u5BC6\u94A5\u6587\u4EF6\u65F6\u5FC5\u987B\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.overwrite":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u6587\u4EF6","panel.overwriteKeyFile":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u5BC6\u94A5\u6587\u4EF6","panel.create":"\u521B\u5EFA\u5E76\u89E3\u9501","panel.strongPassword":"\u81F3\u5C11\u586B\u5199\u4E3B\u5BC6\u7801\uFF0C\u6216\u914D\u7F6E\u4E00\u4E2A\u5BC6\u94A5\u6587\u4EF6","panel.securityNote":"\u4FDD\u5B58\u91C7\u7528\u539F\u5B50\u5199\u5165\uFF0C\u6587\u4EF6\u6743\u9650\u4E3A 600\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.noVault":"\u8FD8\u672A\u89E3\u9501\u4EFB\u4F55\u5BC6\u7801\u5E93","panel.back":"\u8FD4\u56DE","panel.refreshStatus":"\u5237\u65B0\u72B6\u6001","panel.credentialsUnavailable":"\u5F53\u524D profile \u6CA1\u6709\u53EF\u7528\u7684 DSH \u51ED\u636E\u5E93\uFF0C\u56E0\u6B64\u65E0\u6CD5\u8BB0\u4F4F\u4E3B\u5BC6\u7801\u3002","panel.openExisting":"\u6253\u5F00","common.cancel":"\u53D6\u6D88","common.confirm":"\u786E\u8BA4","common.save":"\u4FDD\u5B58","common.saving":"\u4FDD\u5B58\u4E2D\u2026","common.saved":"\u5DF2\u4FDD\u5B58","common.delete":"\u5220\u9664","common.close":"\u5173\u95ED","common.copy":"\u590D\u5236","common.copied":"\u5DF2\u590D\u5236","common.use":"\u4F7F\u7528","common.generate":"\u751F\u6210","common.regenerate":"\u91CD\u65B0\u751F\u6210","common.loading":"\u52A0\u8F7D\u4E2D\u2026","common.retry":"\u91CD\u8BD5","common.back":"\u8FD4\u56DE","common.open":"\u6253\u5F00","common.optional":"\u53EF\u9009","common.name":"\u540D\u79F0","common.path":"\u8DEF\u5F84","common.password":"\u4E3B\u5BC6\u7801","common.error":"\u51FA\u9519\u4E86","common.dismiss":"\u77E5\u9053\u4E86","common.remove":"\u79FB\u9664","common.add":"\u6DFB\u52A0","common.confirmTitle":"\u8BF7\u786E\u8BA4","common.discard":"\u653E\u5F03\u4FEE\u6539","errors.invalidCredentials":"\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u4E0D\u6B63\u786E\u3002","errors.locked":"\u5BC6\u7801\u5E93\u5DF2\u9501\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u89E3\u9501\u3002","errors.fileExists":"\u76EE\u6807\u6587\u4EF6\u5DF2\u5B58\u5728\u3002","errors.fileChanged":"\u6587\u4EF6\u5728\u89E3\u9501\u540E\u88AB\u5916\u90E8\u4FEE\u6539\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\uFF0C\u6216\u5F3A\u5236\u4FDD\u5B58\u8986\u76D6\u5B83\u3002","errors.fileNotFound":"\u627E\u4E0D\u5230\u6587\u4EF6\u3002","errors.notKdbx":"\u9009\u4E2D\u7684\u6587\u4EF6\u4E0D\u662F KDBX \u6570\u636E\u5E93\u3002","errors.unsupported":"\u8BE5 KDBX \u7248\u672C\u6216\u529F\u80FD\u4E0D\u53D7\u652F\u6301\u3002","errors.corrupt":"\u6587\u4EF6\u5DF2\u635F\u574F\uFF0C\u6216\u65E0\u6CD5\u89E3\u5BC6\u3002","errors.keyfile":"\u5BC6\u94A5\u6587\u4EF6\u65E0\u6548\u3002","errors.tooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E86\u5927\u5C0F\u9650\u5236\u3002","errors.pathNotAllowed":"\u8DEF\u5F84\u4E0D\u5728\u63D2\u4EF6\u5141\u8BB8\u7684\u76EE\u5F55\u8303\u56F4\u5185\u3002","errors.noCredentials":"\u9700\u8981\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u3002","errors.rawPasswordDisabled":"\u5DE5\u5177\u4E0D\u80FD\u76F4\u63A5\u63A5\u6536\u4E3B\u5BC6\u7801\u3002\u8BF7\u5148\u5728\u5BC6\u7801\u5E93\u9762\u677F\u89E3\u9501\uFF0C\u6216\u8BBE\u7F6E passwordEnv\u3002","errors.revealDisabled":"\u4EE3\u7406\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9\u7684\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.mutationsDisabled":"\u4EE3\u7406\u4FEE\u6539\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.notFound":"\u627E\u4E0D\u5230\u5BF9\u5E94\u6761\u76EE\u6216\u5206\u7EC4\u3002","errors.totp":"\u65E0\u6CD5\u751F\u6210 TOTP\uFF1A{message}","errors.generic":"\u64CD\u4F5C\u5931\u8D25\uFF1A{message}","toolbar.save":"\u4FDD\u5B58","toolbar.saving":"\u4FDD\u5B58\u4E2D\u2026","toolbar.lock":"\u9501\u5B9A","toolbar.settings":"\u6570\u636E\u5E93\u8BBE\u7F6E","toolbar.generator":"\u751F\u6210\u5BC6\u7801","toolbar.newEntry":"\u65B0\u5EFA\u6761\u76EE","toolbar.newGroup":"\u65B0\u5EFA\u5206\u7EC4","toolbar.search":"\u641C\u7D22\u6807\u9898\u3001\u7528\u6237\u540D\u3001URL\u3001\u5907\u6CE8\u3001\u6807\u7B7E\u2026","toolbar.allEntries":"\u6240\u6709\u6761\u76EE","toolbar.unsaved":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.entryCount":"{count} \u4E2A\u6761\u76EE","toolbar.filtered":"\u663E\u793A {shown} / {total} \u4E2A\u6761\u76EE","toolbar.searchInGroup":"\u5728\u201C{group}\u201D\u4E2D\u641C\u7D22\u2026","toolbar.forceSave":"\u5F3A\u5236\u4FDD\u5B58","toolbar.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","toolbar.refresh":"\u5237\u65B0","toolbar.back":"\u8FD4\u56DE","toolbar.savedToast":"\u6570\u636E\u5E93\u5DF2\u4FDD\u5B58","toolbar.lockedToast":"\u5DF2\u9501\u5B9A","tree.all":"\u6240\u6709\u6761\u76EE","tree.recycle":"\u56DE\u6536\u7AD9","tree.expand":"\u5C55\u5F00","tree.collapse":"\u6536\u8D77","tree.groups":"\u5206\u7EC4","tree.loading":"\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026","tree.selectGroup":"\u9009\u62E9\u5206\u7EC4","tree.root":"\u6839\u5206\u7EC4","list.empty":"\u6CA1\u6709\u6761\u76EE","list.emptySearch":"\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE","list.emptyHint":"\u70B9\u51FB\u201C\u65B0\u5EFA\u6761\u76EE\u201D\u5F00\u59CB","list.expired":"\u5DF2\u8FC7\u671F","list.totp":"TOTP","list.attachment":"{count} \u4E2A\u9644\u4EF6","list.newTitle":"\u65B0\u6761\u76EE","list.loading":"\u6B63\u5728\u8BFB\u53D6\u6761\u76EE\u2026","list.noSelection":"\u9009\u62E9\u4E00\u4E2A\u6761\u76EE","list.noSelectionHint":"\u4ECE\u5DE6\u4FA7\u5217\u8868\u9009\u62E9\u6761\u76EE\uFF0C\u6216\u65B0\u5EFA\u4E00\u4E2A\u3002","list.groupHint":"\u9009\u62E9\u4E00\u4E2A\u5206\u7EC4\u67E5\u770B\u6216\u7F16\u8F91\u5B83\u3002","entry.untitled":"\u672A\u547D\u540D","entry.title":"\u6807\u9898","entry.username":"\u7528\u6237\u540D","entry.password":"\u5BC6\u7801","entry.url":"\u7F51\u5740","entry.notes":"\u5907\u6CE8","entry.tags":"\u6807\u7B7E","entry.tagsPlaceholder":"\u7528\u9017\u53F7\u5206\u9694","entry.group":"\u5206\u7EC4","entry.customFields":"\u81EA\u5B9A\u4E49\u5B57\u6BB5","entry.addField":"\u6DFB\u52A0\u5B57\u6BB5","entry.fieldName":"\u5B57\u6BB5\u540D","entry.fieldValue":"\u5B57\u6BB5\u503C","entry.fieldProtected":"\u53D7\u4FDD\u62A4","entry.fieldNameRequired":"\u81EA\u5B9A\u4E49\u5B57\u6BB5\u9700\u8981\u540D\u79F0","entry.duplicateField":"\u5B57\u6BB5\u540D\u91CD\u590D\uFF1A{name}","entry.standardField":"\u4E0D\u80FD\u4F7F\u7528\u6807\u51C6\u5B57\u6BB5\u540D\uFF1A{name}","entry.expires":"\u5230\u671F","entry.expiryTime":"\u5230\u671F\u65F6\u95F4","entry.expiryRequired":"\u52FE\u9009\u5230\u671F\u540E\u9700\u8981\u8BBE\u7F6E\u65F6\u95F4","entry.advanced":"\u9AD8\u7EA7","entry.overrideUrl":"URL \u8986\u76D6","entry.icon":"\u6807\u51C6\u56FE\u6807\u7F16\u53F7","entry.iconInvalid":"\u56FE\u6807\u7F16\u53F7\u5FC5\u987B\u662F 0 \u5230 68 \u7684\u6574\u6570","entry.fgColor":"\u524D\u666F\u8272","entry.bgColor":"\u80CC\u666F\u8272","entry.colorPlaceholder":"#rrggbb","entry.attachments":"\u9644\u4EF6","entry.addAttachment":"\u6DFB\u52A0\u9644\u4EF6","entry.uploading":"\u6B63\u5728\u6DFB\u52A0\u2026","entry.attachmentExisting":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\uFF0C\u4E0A\u4F20\u4F1A\u8986\u76D6\u5B83\u3002","entry.noAttachments":"\u6CA1\u6709\u9644\u4EF6","entry.download":"\u4E0B\u8F7D","entry.deleteAttachment":"\u5220\u9664\u9644\u4EF6","entry.deleteAttachmentConfirm":"\u8981\u4ECE\u8BE5\u6761\u76EE\u79FB\u9664\u9644\u4EF6\u201C{name}\u201D\u5417\uFF1F","entry.history":"\u5386\u53F2\u7248\u672C","entry.historyEmpty":"\u6CA1\u6709\u5386\u53F2\u7248\u672C","entry.historyLoad":"\u67E5\u770B\u5386\u53F2","entry.restoreHistory":"\u6062\u590D","entry.restoreHistoryConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.historyTime":"\u65F6\u95F4","entry.save":"\u4FDD\u5B58\u6761\u76EE","entry.saving":"\u4FDD\u5B58\u4E2D\u2026","entry.delete":"\u5220\u9664\u6761\u76EE","entry.addAction":"\u65B0\u589E","entry.removeAction":"\u79FB\u9664","entry.deletePermanently":"\u6C38\u4E45\u5220\u9664","entry.deleteConfirm":"\u5C06\u201C{title}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F","entry.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restore":"\u4ECE\u56DE\u6536\u7AD9\u6062\u590D","entry.saveSuccess":"\u6761\u76EE\u5DF2\u4FDD\u5B58","entry.deleteSuccess":"\u6761\u76EE\u5DF2\u5220\u9664","entry.restoreSuccess":"\u6761\u76EE\u5DF2\u6062\u590D","entry.copyPassword":"\u590D\u5236\u5BC6\u7801","entry.showPassword":"\u663E\u793A\u5BC6\u7801","entry.hidePassword":"\u9690\u85CF\u5BC6\u7801","entry.generate":"\u751F\u6210","entry.openUrl":"\u6253\u5F00\u7F51\u5740","entry.mobileBack":"\u8FD4\u56DE\u5217\u8868","entry.modified":"\u4FEE\u6539\u65F6\u95F4\uFF1A{time}","entry.markedProtected":"\u53D7\u4FDD\u62A4\u5B57\u6BB5\u9ED8\u8BA4\u4EE5\u5BC6\u7801\u5F62\u5F0F\u663E\u793A\u3002","entry.restoreHistorySuccess":"\u5DF2\u6062\u590D\u5386\u53F2\u7248\u672C","entry.attachmentAdded":"\u9644\u4EF6\u5DF2\u6DFB\u52A0","entry.attachmentRemoved":"\u9644\u4EF6\u5DF2\u79FB\u9664","entry.historyLoadError":"\u5386\u53F2\u52A0\u8F7D\u5931\u8D25\uFF1A{message}","entry.unsavedSwitchTitle":"\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","entry.unsavedSwitch":"\u5F53\u524D\u7F16\u8F91\u5668\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u7EE7\u7EED\u5C06\u4E22\u5F03\u8FD9\u4E9B\u4FEE\u6539\u3002\u7EE7\u7EED\u5417\uFF1F","totp.title":"\u4E00\u6B21\u6027\u5BC6\u7801","totp.remaining":"{seconds} \u79D2\u540E\u5237\u65B0","totp.copy":"\u590D\u5236\u9A8C\u8BC1\u7801","totp.error":"\u65E0\u6CD5\u751F\u6210\u9A8C\u8BC1\u7801\uFF1A{message}","group.title":"\u5206\u7EC4","group.root":"\u6839\u5206\u7EC4","group.recycle":"\u56DE\u6536\u7AD9","group.notes":"\u5907\u6CE8","group.tags":"\u6807\u7B7E","group.parent":"\u4E0A\u7EA7\u5206\u7EC4","group.entries":"\u6761\u76EE","group.groups":"\u5B50\u5206\u7EC4","group.save":"\u4FDD\u5B58\u5206\u7EC4","group.delete":"\u5220\u9664\u5206\u7EC4","group.deleteConfirm":"\u5C06\u5206\u7EC4\u201C{name}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F\u5176\u4E2D\u7684\u6761\u76EE\u4E5F\u4F1A\u4E00\u8D77\u79FB\u52A8\u3002","group.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\uFF1F","group.deletePermanently":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4","group.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","group.emptyRecycleConfirm":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","group.restore":"\u6062\u590D\u5206\u7EC4","group.restoreSuccess":"\u5206\u7EC4\u5DF2\u6062\u590D","group.saveSuccess":"\u5206\u7EC4\u5DF2\u4FDD\u5B58","group.deleteSuccess":"\u5206\u7EC4\u5DF2\u5220\u9664","group.emptySuccess":"\u5DF2\u6E05\u7A7A {entries} \u4E2A\u6761\u76EE\u3001{groups} \u4E2A\u5206\u7EC4","group.rootCannotDelete":"\u6839\u5206\u7EC4\u4E0D\u80FD\u5220\u9664","group.recycleCannotDelete":"\u56DE\u6536\u7AD9\u4E0D\u80FD\u5220\u9664\uFF0C\u53EA\u80FD\u6E05\u7A7A","group.directEntries":"\u76F4\u63A5\u6761\u76EE\uFF1A{count}","group.totalEntries":"\u5168\u90E8\u6761\u76EE\uFF1A{count}","group.nameRequired":"\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A","settings.title":"\u6570\u636E\u5E93\u8BBE\u7F6E","settings.overview":"\u6982\u89C8","settings.name":"\u540D\u79F0","settings.path":"\u8DEF\u5F84","settings.keyFile":"\u5BC6\u94A5\u6587\u4EF6","settings.format":"\u683C\u5F0F","settings.kdf":"\u5BC6\u94A5\u6D3E\u751F","settings.cipher":"\u52A0\u5BC6\u7B97\u6CD5","settings.entries":"\u6761\u76EE","settings.groups":"\u5206\u7EC4","settings.savedCredential":"\u4EE3\u7406\u51ED\u636E","settings.savedYes":"\u5DF2\u4FDD\u5B58","settings.savedNo":"\u672A\u4FDD\u5B58","settings.credentials":"\u4FEE\u6539\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6","settings.newPassword":"\u65B0\u4E3B\u5BC6\u7801","settings.confirmPassword":"\u786E\u8BA4\u65B0\u4E3B\u5BC6\u7801","settings.passwordMismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","settings.newKeyFile":"\u65B0\u5BC6\u94A5\u6587\u4EF6","settings.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","settings.removeKeyFile":"\u4E0D\u518D\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6","settings.removePassword":"\u79FB\u9664\u4E3B\u5BC6\u7801\uFF08\u4EC5\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6\uFF09","settings.passwordConflict":"\u4E0D\u80FD\u540C\u65F6\u8BBE\u7F6E\u65B0\u4E3B\u5BC6\u7801\u548C\u79FB\u9664\u4E3B\u5BC6\u7801","settings.invalidColor":"\u989C\u8272\u5FC5\u987B\u662F #RRGGBB \u683C\u5F0F","settings.applyCredentials":"\u66F4\u65B0\u5E76\u4FDD\u5B58","settings.credentialsHint":"\u7559\u7A7A\u201C\u65B0\u4E3B\u5BC6\u7801\u201D\u5219\u4FDD\u6301\u5F53\u524D\u5BC6\u7801\uFF1B\u66F4\u6539\u4F1A\u7ACB\u5373\u5199\u56DE\u6587\u4EF6\u3002\u5DF2\u8BB0\u4F4F\u7684\u4EE3\u7406\u51ED\u636E\u4F1A\u540C\u6B65\u66F4\u65B0\uFF1B\u82E5\u7F3A\u5C11\u65B0\u56E0\u5B50\u5219\u4F1A\u88AB\u79FB\u9664\uFF0C\u9700\u91CD\u65B0\u89E3\u9501\u5E76\u52FE\u9009\u8BB0\u4F4F\u3002","settings.needChange":"\u586B\u5199\u65B0\u5BC6\u7801\u3001\u65B0\u5BC6\u94A5\u6587\u4EF6\uFF0C\u6216\u52FE\u9009\u79FB\u9664\u5BC6\u94A5\u6587\u4EF6","settings.credentialsSuccess":"\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6\u5DF2\u66F4\u65B0","settings.formatKdf":"\u6587\u4EF6\u683C\u5F0F\u548C KDF","settings.version":"\u7248\u672C","settings.kdfSelect":"\u5BC6\u94A5\u6D3E\u751F","settings.applyVersion":"\u8BBE\u7F6E\u7248\u672C","settings.applyKdf":"\u8BBE\u7F6E KDF","settings.formatHint":"\u66F4\u6539\u683C\u5F0F / KDF \u4F1A\u7ACB\u5373\u4FDD\u5B58\u5E76\u91CD\u65B0\u52A0\u5BC6\u6587\u4EF6\u3002KDBX 3 \u53EA\u652F\u6301 AES-KDF\u3002","settings.versionSuccess":"\u7248\u672C\u5DF2\u66F4\u65B0","settings.kdfSuccess":"KDF \u5DF2\u66F4\u65B0","settings.maintenance":"\u7EF4\u62A4","settings.cleanup":"\u6E05\u7406\u672A\u4F7F\u7528\u7684\u6570\u636E","settings.cleanupHint":"\u6309\u5386\u53F2\u89C4\u5219\u4FEE\u526A\u5386\u53F2\u7248\u672C\uFF0C\u5E76\u79FB\u9664\u672A\u4F7F\u7528\u7684\u9644\u4EF6\u548C\u81EA\u5B9A\u4E49\u56FE\u6807\u3002","settings.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","settings.createRecycle":"\u521B\u5EFA\u56DE\u6536\u7AD9","settings.forgetCredential":"\u5220\u9664\u5DF2\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.forgetCredentialHint":"\u5220\u9664\u540E\uFF0C\u4EE3\u7406\u5DE5\u5177\u9700\u8981\u4E3B\u5BC6\u7801\u3001passwordEnv\uFF0C\u6216\u5148\u5728\u9762\u677F\u89E3\u9501\u3002","settings.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.reloadHint":"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u5185\u5B58\u4FEE\u6539\uFF0C\u91CD\u65B0\u8BFB\u53D6\u5F53\u524D\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","settings.merge":"\u5408\u5E76\u53E6\u4E00\u4E2A\u5BC6\u7801\u5E93","settings.mergePath":"\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6","settings.mergePassword":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u4E3B\u5BC6\u7801","settings.mergeKeyFile":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u5BC6\u94A5\u6587\u4EF6","settings.mergeButton":"\u5408\u5E76\u5E76\u4FDD\u5B58","settings.mergeHint":"\u4ECE\u5F53\u524D\u8BBE\u5907\u9009\u62E9\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6\uFF1B\u4E24\u4E2A\u6570\u636E\u5E93\u5FC5\u987B\u6765\u81EA\u540C\u4E00\u6839 UUID\uFF0C\u5408\u5E76\u4F1A\u6309 KeePass \u89C4\u5219\u5904\u7406\u65B0\u589E\u3001\u4FEE\u6539\u548C\u5220\u9664\u3002","settings.mergeSuccess":"\u5DF2\u5408\u5E76\u5E76\u4FDD\u5B58","settings.cleanupSuccess":"\u5DF2\u6E05\u7406\u5E76\u4FDD\u5B58","settings.forgetSuccess":"\u5DF2\u5220\u9664\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.reloadSuccess":"\u5DF2\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.confirmCleanup":"\u786E\u8BA4\u6E05\u7406\u5386\u53F2\u3001\u672A\u4F7F\u7528\u9644\u4EF6\u548C\u56FE\u6807\uFF1F","settings.confirmEmpty":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","settings.confirmForget":"\u4ECE DSH \u51ED\u636E\u5E93\u5220\u9664\u8FD9\u4E2A\u5BC6\u7801\u5E93\u7684\u4E3B\u5BC6\u7801\uFF1F","settings.confirmReload":"\u653E\u5F03\u5185\u5B58\u4E2D\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5E76\u4ECE\u78C1\u76D8\u91CD\u65B0\u8F7D\u5165\uFF1F","settings.confirm":"\u786E\u8BA4","settings.warning":"\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","settings.kdfUnavailable3":"KDBX 3 \u4F7F\u7528 AES-KDF","settings.mergePathRequired":"\u8BF7\u5148\u9009\u62E9\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} \u8F6E \xB7 \u5E76\u884C {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} \u8F6E","settings.emptySuccess":"\u56DE\u6536\u7AD9\u5DF2\u6E05\u7A7A","settings.createRecycleSuccess":"\u5DF2\u521B\u5EFA\u56DE\u6536\u7AD9","settings.noRecycle":"\u8FD9\u4E2A\u6570\u636E\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9","settings.close":"\u5173\u95ED","gen.title":"\u5BC6\u7801\u751F\u6210\u5668","gen.modePassword":"\u968F\u673A\u5BC6\u7801","gen.modePassphrase":"\u53E3\u4EE4\u77ED\u8BED","gen.length":"\u957F\u5EA6","gen.lowercase":"\u5C0F\u5199\u5B57\u6BCD","gen.uppercase":"\u5927\u5199\u5B57\u6BCD","gen.digits":"\u6570\u5B57","gen.symbols":"\u7B26\u53F7","gen.excludeAmbiguous":"\u6392\u9664\u6613\u6DF7\u6DC6\u5B57\u7B26\uFF08Il1O0o\uFF09","gen.words":"\u5355\u8BCD\u6570\u91CF","gen.separator":"\u5206\u9694\u7B26","gen.capitalize":"\u9996\u5B57\u6BCD\u5927\u5199","gen.includeNumber":"\u968F\u673A\u52A0\u5165\u4E00\u4E2A\u6570\u5B57","gen.generate":"\u751F\u6210","gen.result":"\u751F\u6210\u7ED3\u679C","gen.entropy":"\u7EA6 {bits} \u4F4D\u71B5","gen.use":"\u7528\u4E8E\u5F53\u524D\u6761\u76EE","gen.error":"\u751F\u6210\u5931\u8D25\uFF1A{message}","gen.needClass":"\u81F3\u5C11\u9009\u62E9\u4E00\u79CD\u5B57\u7B26\u7C7B\u578B","gen.regenerate":"\u91CD\u65B0\u751F\u6210","gen.copied":"\u5DF2\u590D\u5236\u751F\u6210\u7ED3\u679C","modal.close":"\u5173\u95ED","modal.unsavedWarn":"\u5173\u95ED\u6B64\u5BF9\u8BDD\u6846\u4E0D\u4F1A\u4E22\u5931\u5DF2\u7ECF\u4FDD\u5B58\u5230\u6587\u4EF6\u7684\u5185\u5BB9\u3002","common.on":"\u5F00\u542F","common.off":"\u5173\u95ED","common.copyFailed":"\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u672C\u3002","common.replace":"\u66FF\u6362","panel.agentAccessSummary":"\u4EE3\u7406\u5DE5\u5177\uFF1A\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9 {reveal}\uFF0C\u4FEE\u6539\u5BC6\u7801\u5E93 {mutations}\uFF0C\u76F4\u63A5\u4F20\u5165\u4E3B\u5BC6\u7801 {passwordArgs}\u3002\u88AB\u8BFB\u53D6\u7684\u503C\u548C\u9644\u4EF6\u5185\u5BB9\u4F1A\u8FDB\u5165\u5DE5\u5177\u7ED3\u679C\u548C\u4F1A\u8BDD\u65E5\u5FD7\u3002","panel.agentToolsDisabled":"\u4EE3\u7406\u5DE5\u5177\u5DF2\u5728\u63D2\u4EF6\u914D\u7F6E\u4E2D\u5173\u95ED\u3002","toolbar.vaults":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","toolbar.unsavedBanner":"\u6709\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF1B\u4FDD\u5B58\u6216\u653E\u5F03\u524D\u4E0D\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002","toolbar.newEntryHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u6761\u76EE","toolbar.newGroupHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u5206\u7EC4","entry.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","group.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restoreHistoryUnsavedConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u672A\u4FDD\u5B58\u7684\u5F53\u524D\u7F16\u8F91\u4F1A\u88AB\u4E22\u5F03\uFF0C\u5DF2\u4FDD\u5B58\u7684\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.replaceAttachmentTitle":"\u66FF\u6362\u9644\u4EF6","entry.replaceAttachmentConfirm":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\u201C{name}\u201D\uFF0C\u4E0A\u4F20\u4F1A\u66FF\u6362\u5B83\u3002\u7EE7\u7EED\u5417\uFF1F","entry.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u65B0\u6761\u76EE","group.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u5206\u7EC4\u201C{name}\u201D","group.edit":"\u7F16\u8F91\u5206\u7EC4","settings.agentAccess":"\u4EE3\u7406\u8BBF\u95EE","common.change":"\u66F4\u6362","panel.kdbxFile":"KDBX \u6587\u4EF6","panel.openKdbxFile":"\u6253\u5F00 KDBX \u6587\u4EF6","panel.saveLocation":"\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseSaveLocation":"\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.keyFileChoice":"\u5BC6\u94A5\u6587\u4EF6\uFF08\u53EF\u9009\uFF09","panel.chooseKeyFile":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6","panel.keyFileTarget":"\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseKeyFileTarget":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","file.fileName":"\u6587\u4EF6\u540D","file.fileNameRequired":"\u8BF7\u8F93\u5165\u6587\u4EF6\u540D","file.home":"\u4E3B\u76EE\u5F55","file.up":"\u4E0A\u4E00\u7EA7","file.showAll":"\u663E\u793A\u6240\u6709\u6587\u4EF6","file.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u5939\u2026","file.loadError":"\u65E0\u6CD5\u8BFB\u53D6\u6587\u4EF6\u5939\uFF1A{message}","file.empty":"\u6B64\u6587\u4EF6\u5939\u4E2D\u6CA1\u6709\u53EF\u663E\u793A\u7684\u9879","file.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D\u4E00\u90E8\u5206","panel.openFileHint":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\u3002","panel.saveFileHint":"\u521B\u5EFA\u540E\u53EF\u5C06\u65B0\u6570\u636E\u5E93\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.openFileHintDevice":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\uFF1B\u6587\u4EF6\u4F1A\u4E0A\u4F20\u5230 DSH Host \u7684\u4E34\u65F6\u5DE5\u4F5C\u526F\u672C\uFF0C\u4FDD\u5B58\u65F6\u5199\u56DE\u6B64\u8BBE\u5907\u6216\u63D0\u793A\u4E0B\u8F7D\u3002","panel.saveFileHintDevice":"\u521B\u5EFA\u540E\u53EF\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4FDD\u5B58 .kdbx \u6587\u4EF6\uFF1B\u79FB\u52A8\u7AEF\u4F1A\u5728\u521B\u5EFA\u540E\u63D0\u793A\u4E0B\u8F7D\u5230\u8BBE\u5907\u3002","panel.deviceSaveHint":"\u5C06\u4E0B\u8F7D {name} \u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u521B\u5EFA\u540E\u4E5F\u53EF\u4EE5\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D\u3002","panel.keyFileSaveHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.browserSession":"\u6D4F\u89C8\u5668\u4E34\u65F6\u4F1A\u8BDD","panel.securityNoteDevice":"KDBX \u5B57\u8282\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host \u7684\u79C1\u6709\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u6D4F\u89C8\u5668\u672C\u5730\u6587\u4EF6\u6216\u4E0B\u8F7D\u540E\u624D\u7B97\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteHost":"\u8BE5\u5BC6\u7801\u5E93\u4FDD\u5B58\u5728 DSH Host\uFF0C\u4FDD\u5B58\u4F1A\u76F4\u63A5\u5199\u56DE Host \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteNew":"\u65B0\u5BC6\u7801\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u76F4\u63A5\u4FDD\u5B58\u5728 DSH Host \u7684\u6301\u4E45\u5316\u76EE\u5F55\uFF0C\u65E0\u9700\u5199\u56DE\u6216\u4E0B\u8F7D\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","local.deviceFile":"\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","local.kdbxDescription":"KDBX \u6570\u636E\u5E93","local.keyFileDescription":"\u5BC6\u94A5\u6587\u4EF6","local.mergeDescription":"\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","local.pending":"\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveToDevice":"\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savingToDevice":"\u6B63\u5728\u4FDD\u5B58\u5230\u8BBE\u5907\u2026","toolbar.deviceSavedToast":"\u5DF2\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savedHostOnlyToast":"\u5DF2\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveTempTitle":"\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u8BBE\u5907\u8BF7\u4F7F\u7528\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D","toolbar.downloadCopy":"\u4E0B\u8F7D\u526F\u672C","toolbar.downloadedToast":"\u5DF2\u4E0B\u8F7D\u526F\u672C\uFF1A{name}","toolbar.unsavedToDevice":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1B\u5F53\u524D\u53EA\u4FDD\u5B58\u5728\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4E2D\u3002","toolbar.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","toolbar.browserCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","toolbar.lockUnsavedToDeviceConfirm":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u9501\u5B9A\u540E\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4F1A\u88AB\u5220\u9664\uFF0C\u672A\u4E0B\u8F7D\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002\u4ECD\u8981\u9501\u5B9A\u5417\uFF1F","toolbar.lockUnsavedToDeviceLabel":"\u4ECD\u7136\u9501\u5B9A","settings.localFile":"\u672C\u673A\u6587\u4EF6","settings.localFileHandle":"\u53EF\u5199\u56DE\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","settings.localFilePending":"\u4EC5\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","settings.temporaryCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","download.title":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.save":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.close":"\u7A0D\u540E","download.vaultHint":"\u65B0\u6570\u636E\u5E93 {name} \u5C1A\u672A\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002\u8BF7\u4FDD\u5B58\uFF0C\u5426\u5219\u9501\u5B9A\u6216\u79BB\u5F00\u540E\u4F1A\u4E22\u5931\u3002","download.keyFileHint":"\u65B0\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6 {name} \u9700\u8981\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u4E22\u5931\u540E\u5C06\u65E0\u6CD5\u89E3\u5BC6\u5BC6\u7801\u5E93\u3002","download.savedToast":"\u5DF2\u5F00\u59CB\u4E0B\u8F7D {name}","download.failed":"\u65E0\u6CD5\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1A{message}","errors.tooManyVaults":"\u540C\u65F6\u6253\u5F00\u7684\u5BC6\u7801\u5E93\u8FC7\u591A\uFF0C\u8BF7\u5148\u9501\u5B9A\u4E00\u4E2A\u3002","errors.vaultDirty":"\u5BC6\u7801\u5E93\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539\u3002","errors.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","errors.localWritePermission":"\u6CA1\u6709\u5199\u5165\u8BE5\u6587\u4EF6\u7684\u6743\u9650\u3002\u8BF7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u4F7F\u7528\u201C\u4E0B\u8F7D\u526F\u672C\u201D\u3002","errors.localPickerFailed":"\u65E0\u6CD5\u6253\u5F00\u6587\u4EF6\u9009\u62E9\u5668\uFF1A{message}","errors.localReadFailed":"\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6587\u4EF6\uFF1A{message}","errors.uploadTooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E0A\u4F20\u5927\u5C0F\u9650\u5236\uFF08{limit}\uFF09\u3002","recent.title":"\u6700\u8FD1\u4F7F\u7528\u7684\u6570\u636E\u5E93","recent.clear":"\u6E05\u9664","recent.clearConfirm":"\u6E05\u7A7A\u6700\u8FD1\u4F7F\u7528\u8BB0\u5F55\uFF1F\u8FD9\u4E0D\u4F1A\u5220\u9664\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","recent.lastOpened":"\u4E0A\u6B21\u6253\u5F00 {time}","recent.pickAgain":"\u9700\u91CD\u65B0\u9009\u62E9\u6587\u4EF6","recent.remove":"\u4ECE\u6700\u8FD1\u5217\u8868\u79FB\u9664","recent.hint":"\u6700\u8FD1\u8BB0\u5F55\u53EA\u4FDD\u5B58\u6570\u636E\u5E93\u540D\u79F0\u3001\u6587\u4EF6\u540D\u548C\u6253\u5F00\u65F6\u95F4\uFF1B\u6D4F\u89C8\u5668\u652F\u6301\u65F6\u4F1A\u8BB0\u4F4F\u6587\u4EF6\u53E5\u67C4\u4EE5\u4FBF\u76F4\u63A5\u6253\u5F00\uFF0C\u5426\u5219\u70B9\u51FB\u540E\u4F1A\u8981\u6C42\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u3002","switcher.title":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","switcher.current":"\u5F53\u524D","switcher.unlocked":"\u5DF2\u89E3\u9501","switcher.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u6253\u5F00\u8FC7\u7684\u6570\u636E\u5E93","switcher.openOther":"\u6253\u5F00\u5176\u4ED6\u6587\u4EF6\u2026","switcher.loading":"\u6B63\u5728\u8BFB\u53D6\u6700\u8FD1\u8BB0\u5F55\u2026","panel.saveFileHintHost":"\u65B0\u6570\u636E\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684 {dir} \u76EE\u5F55\uFF0C\u65E0\u9700\u4E0B\u8F7D\u3002","panel.keyFileSaveHintHost":"\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684\u540C\u4E00\u76EE\u5F55\u3002","recent.hostVault":"Host \u6587\u4EF6","files.title":"\u672C\u5730 Workspaces","files.refresh":"\u5237\u65B0","files.discover":"\u53D1\u73B0\u6587\u4EF6","files.refreshTitle":"\u91CD\u65B0\u8BFB\u53D6 {root} \u4E0B\u7684 KDBX \u6587\u4EF6","files.upload":"\u4E0A\u4F20\u6587\u4EF6","files.uploading":"\u4E0A\u4F20\u4E2D\u2026","files.uploaded":"\u5DF2\u4E0A\u4F20 {name}","files.remove":"\u4ECE\u5217\u8868\u79FB\u9664","files.removeShort":"\u79FB\u9664","files.removeCurrentTitle":"\u4ECE\u5217\u8868\u79FB\u9664\u5F53\u524D\u6587\u4EF6\uFF08\u4E0D\u5220\u9664\u78C1\u76D8\u6587\u4EF6\uFF09","files.restore":"\u6062\u590D\u5DF2\u79FB\u9664\uFF08{count}\uFF09","files.empty":"\u6CA1\u6709\u627E\u5230 .kdbx \u6587\u4EF6","files.allHidden":"\u6240\u6709\u6587\u4EF6\u90FD\u5DF2\u4ECE\u5217\u8868\u79FB\u9664","files.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026","files.selectPlaceholder":"\u9009\u62E9 KDBX \u6587\u4EF6","files.unlocked":"\u5DF2\u89E3\u9501","files.recent":"\u6700\u8FD1","files.device":"\u8BBE\u5907\u6587\u4EF6","files.plugin":"\u63D2\u4EF6\u76EE\u5F55","files.chooseHint":"\u8BF7\u4ECE\u4E0A\u65B9\u4E0B\u62C9\u9009\u62E9 KDBX \u6587\u4EF6\uFF0C\u6216\u5728\u53F3\u4FA7\u4E0A\u4F20 .kdbx \u6587\u4EF6\u3002","files.current":"\u5F53\u524D"},As={"panel.title":"KDBX","panel.subtitle":"Local KeePass KDBX databases","panel.unlockTitle":"Unlock a vault","panel.unlockSubtitle":"Open a KDBX file from the device running this browser; the master password goes only to this Host and stays in memory by default.","panel.recent":"Recent","panel.noRecent":"No recent vaults yet","panel.openVaults":"Unlocked vaults","panel.useVault":"Switch","panel.tabUnlock":"Unlock","panel.tabCreate":"New vault","panel.newVaultAction":"Create a new KDBX vault","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"Choose a KDBX file first","panel.passwordPlaceholder":"Enter master password","panel.keyFilePlaceholder":"Key file path (optional)","panel.remember":"Remember password for agent tools","panel.rememberHint":"Stores the master password and key-file bytes in the local DSH credential store so agent tools can unlock this file; otherwise they stay only in memory.","panel.keyFileHint":"Optional; password and key file can be used together.","panel.keyFileHintHost":"Optional; the selected key file is also stored on the DSH Host and can be used with a password.","panel.unlock":"Unlock","panel.unlocking":"Unlocking\u2026","panel.creating":"Creating\u2026","panel.createTitle":"Create a new KDBX vault","panel.createName":"Database name","panel.createNamePlaceholder":"My vault","panel.createPassword":"Master password","panel.createConfirm":"Confirm master password","panel.mismatch":"The passwords do not match","panel.generateKeyFile":"Generate a new key file","panel.generateKeyFileHint":"Generates a random key file and later prompts you to save it to this device.","panel.keyFileRequired":"Choose a key file location when generating one","panel.overwrite":"Overwrite existing file","panel.overwriteKeyFile":"Overwrite existing key file","panel.create":"Create and unlock","panel.strongPassword":"Enter a master password or configure a key file","panel.securityNote":"Saves are atomic, the file mode is 600, and master passwords never enter logs.","panel.noVault":"No vault is unlocked","panel.back":"Back","panel.refreshStatus":"Refresh status","panel.credentialsUnavailable":"No DSH credential store is available in this profile, so the password cannot be remembered.","panel.openExisting":"Open","common.cancel":"Cancel","common.confirm":"Confirm","common.save":"Save","common.saving":"Saving\u2026","common.saved":"Saved","common.delete":"Delete","common.close":"Close","common.copy":"Copy","common.copied":"Copied","common.use":"Use","common.generate":"Generate","common.regenerate":"Regenerate","common.loading":"Loading\u2026","common.retry":"Retry","common.back":"Back","common.open":"Open","common.optional":"Optional","common.name":"Name","common.path":"Path","common.password":"Master password","common.error":"Something went wrong","common.dismiss":"Dismiss","common.remove":"Remove","common.add":"Add","common.confirmTitle":"Please confirm","common.discard":"Discard changes","errors.invalidCredentials":"The master password or key file is incorrect.","errors.locked":"The vault is locked. Unlock it again.","errors.fileExists":"The target file already exists.","errors.fileChanged":"The file changed on disk after unlocking. Reload it or force-save to overwrite it.","errors.fileNotFound":"The file was not found.","errors.notKdbx":"The selected file is not a KDBX database.","errors.unsupported":"This KDBX version or feature is not supported.","errors.corrupt":"The file is corrupt or cannot be decrypted.","errors.keyfile":"The key file is invalid.","errors.tooLarge":"The file exceeds the size limit.","errors.pathNotAllowed":"The path is outside the plugin allow-list.","errors.noCredentials":"A master password or key file is required.","errors.rawPasswordDisabled":"Tools cannot take a raw master password. Unlock in the vault panel or set passwordEnv.","errors.revealDisabled":"Agent reveal is disabled.","errors.mutationsDisabled":"Agent mutations are disabled.","errors.notFound":"The entry or group was not found.","errors.totp":"Could not generate TOTP: {message}","errors.generic":"Operation failed: {message}","toolbar.save":"Save","toolbar.saving":"Saving\u2026","toolbar.lock":"Lock","toolbar.settings":"Database settings","toolbar.generator":"Password generator","toolbar.newEntry":"New entry","toolbar.newGroup":"New group","toolbar.search":"Search titles, usernames, URLs, notes, tags\u2026","toolbar.allEntries":"All entries","toolbar.unsaved":"Unsaved changes","toolbar.saved":"Saved","toolbar.entryCount":"{count} entries","toolbar.filtered":"Showing {shown} of {total} entries","toolbar.searchInGroup":"Search in {group}\u2026","toolbar.forceSave":"Force save","toolbar.reload":"Reload from device file","toolbar.refresh":"Refresh","toolbar.back":"Back","toolbar.savedToast":"Database saved","toolbar.lockedToast":"Locked","tree.all":"All entries","tree.recycle":"Recycle bin","tree.expand":"Expand","tree.collapse":"Collapse","tree.groups":"Groups","tree.loading":"Loading groups\u2026","tree.selectGroup":"Select group","tree.root":"Root group","list.empty":"No entries","list.emptySearch":"No matching entries","list.emptyHint":"Use \u201CNew entry\u201D to add one","list.expired":"Expired","list.totp":"TOTP","list.attachment":"{count} attachments","list.newTitle":"New entry","list.loading":"Loading entries\u2026","list.noSelection":"Select an entry","list.noSelectionHint":"Select an entry from the list or create a new one.","list.groupHint":"Select a group to view or edit it.","entry.untitled":"Untitled","entry.title":"Title","entry.username":"Username","entry.password":"Password","entry.url":"URL","entry.notes":"Notes","entry.tags":"Tags","entry.tagsPlaceholder":"Separate with commas","entry.group":"Group","entry.customFields":"Custom fields","entry.addField":"Add field","entry.fieldName":"Field name","entry.fieldValue":"Field value","entry.fieldProtected":"Protected","entry.fieldNameRequired":"Custom fields need a name","entry.duplicateField":"Duplicate field name: {name}","entry.standardField":"Cannot use a standard field name: {name}","entry.expires":"Expires","entry.expiryTime":"Expiry time","entry.expiryRequired":"Set an expiry time when expiry is enabled","entry.advanced":"Advanced","entry.overrideUrl":"URL override","entry.icon":"Standard icon number","entry.iconInvalid":"The icon number must be an integer between 0 and 68","entry.fgColor":"Foreground color","entry.bgColor":"Background color","entry.colorPlaceholder":"#rrggbb","entry.attachments":"Attachments","entry.addAttachment":"Add attachment","entry.uploading":"Adding\u2026","entry.attachmentExisting":"An attachment with this name exists and will be replaced.","entry.noAttachments":"No attachments","entry.download":"Download","entry.deleteAttachment":"Delete attachment","entry.deleteAttachmentConfirm":"Remove attachment \u201C{name}\u201D from this entry?","entry.history":"History","entry.historyEmpty":"No history yet","entry.historyLoad":"View history","entry.restoreHistory":"Restore","entry.restoreHistoryConfirm":"Restore the snapshot from {time}? The current state will be added to history.","entry.historyTime":"Time","entry.save":"Save entry","entry.saving":"Saving\u2026","entry.delete":"Delete entry","entry.addAction":"Add","entry.removeAction":"Remove","entry.deletePermanently":"Delete permanently","entry.deleteConfirm":"Move \u201C{title}\u201D to the recycle bin?","entry.deletePermanentConfirm":"Permanently delete \u201C{title}\u201D? This cannot be undone.","entry.restore":"Restore from recycle bin","entry.saveSuccess":"Entry saved","entry.deleteSuccess":"Entry deleted","entry.restoreSuccess":"Entry restored","entry.copyPassword":"Copy password","entry.showPassword":"Show password","entry.hidePassword":"Hide password","entry.generate":"Generate","entry.openUrl":"Open URL","entry.mobileBack":"Back to list","entry.modified":"Modified: {time}","entry.markedProtected":"Protected fields are shown as password inputs by default.","entry.restoreHistorySuccess":"History restored","entry.attachmentAdded":"Attachment added","entry.attachmentRemoved":"Attachment removed","entry.historyLoadError":"Could not load history: {message}","entry.unsavedSwitchTitle":"Unsaved changes","entry.unsavedSwitch":"The current editor has unsaved changes. Continuing will discard them. Continue?","totp.title":"One-time password","totp.remaining":"Refreshes in {seconds}s","totp.copy":"Copy code","totp.error":"Could not generate code: {message}","group.title":"Group","group.root":"Root group","group.recycle":"Recycle bin","group.notes":"Notes","group.tags":"Tags","group.parent":"Parent group","group.entries":"Entries","group.groups":"Subgroups","group.save":"Save group","group.delete":"Delete group","group.deleteConfirm":"Move group \u201C{name}\u201D to the recycle bin? Its entries move with it.","group.deletePermanentConfirm":"Permanently delete group \u201C{name}\u201D and its contents?","group.deletePermanently":"Delete group permanently","group.emptyRecycle":"Empty recycle bin","group.emptyRecycleConfirm":"Permanently delete everything in the recycle bin?","group.restore":"Restore group","group.restoreSuccess":"Group restored","group.saveSuccess":"Group saved","group.deleteSuccess":"Group deleted","group.emptySuccess":"Removed {entries} entries and {groups} groups","group.rootCannotDelete":"The root group cannot be deleted","group.recycleCannotDelete":"The recycle bin cannot be deleted; empty it instead","group.directEntries":"Direct entries: {count}","group.totalEntries":"All entries: {count}","group.nameRequired":"The group name is required","settings.title":"Database settings","settings.overview":"Overview","settings.name":"Name","settings.path":"Path","settings.keyFile":"Key file","settings.format":"Format","settings.kdf":"Key derivation","settings.cipher":"Cipher","settings.entries":"Entries","settings.groups":"Groups","settings.savedCredential":"Agent credential","settings.savedYes":"Saved","settings.savedNo":"Not saved","settings.credentials":"Change master password / key file","settings.newPassword":"New master password","settings.confirmPassword":"Confirm new password","settings.passwordMismatch":"The passwords do not match","settings.newKeyFile":"New key file","settings.generateKeyFile":"Generate a new key file","settings.removeKeyFile":"Stop using the key file","settings.removePassword":"Remove master password (use key file only)","settings.passwordConflict":"Cannot set a new password and remove the password at the same time","settings.invalidColor":"Colors must be in #RRGGBB format","settings.applyCredentials":"Update and save","settings.credentialsHint":"Leave the new password blank to keep the current one. Changes are written immediately. A remembered agent credential is updated when the new factors are available, or removed otherwise; unlock with Remember to store it again.","settings.needChange":"Enter a new password, a key file, or remove the key file","settings.credentialsSuccess":"Credentials updated","settings.formatKdf":"File format and KDF","settings.version":"Version","settings.kdfSelect":"Key derivation","settings.applyVersion":"Set version","settings.applyKdf":"Set KDF","settings.formatHint":"Changing format or KDF saves and re-encrypts the file immediately. KDBX 3 supports AES-KDF only.","settings.versionSuccess":"Version updated","settings.kdfSuccess":"KDF updated","settings.maintenance":"Maintenance","settings.cleanup":"Clean unused data","settings.cleanupHint":"Trim history to the database rules and remove unused attachments and custom icons.","settings.emptyRecycle":"Empty recycle bin","settings.createRecycle":"Create recycle bin","settings.forgetCredential":"Forget saved agent credential","settings.forgetCredentialHint":"After removal, agent tools need a password, passwordEnv, or an unlock in the panel.","settings.reload":"Reload from device file","settings.reloadHint":"Discard unsaved in-memory changes and reread the KDBX file on this device.","settings.merge":"Merge another vault","settings.mergePath":"Other KDBX file","settings.mergePassword":"Other vault master password","settings.mergeKeyFile":"Other vault key file","settings.mergeButton":"Merge and save","settings.mergeHint":"Choose another KDBX file from this device. Both databases must share the same root UUID; merge handles additions, edits and deletions with KeePass rules.","settings.mergeSuccess":"Merged and saved","settings.cleanupSuccess":"Cleaned and saved","settings.forgetSuccess":"Saved agent credential removed","settings.reloadSuccess":"Reloaded from the device file","settings.confirmCleanup":"Clean history, unused attachments and icons?","settings.confirmEmpty":"Permanently delete everything in the recycle bin?","settings.confirmForget":"Delete this vault\u2019s master password from the DSH credential store?","settings.confirmReload":"Discard unsaved in-memory changes and reload from disk?","settings.confirm":"Confirm","settings.warning":"This cannot be undone.","settings.kdfUnavailable3":"KDBX 3 uses AES-KDF","settings.mergePathRequired":"Choose the KDBX file to merge first","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} passes \xB7 parallelism {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} rounds","settings.emptySuccess":"Recycle bin emptied","settings.createRecycleSuccess":"Recycle bin created","settings.noRecycle":"This database has no recycle bin enabled","settings.close":"Close","gen.title":"Password generator","gen.modePassword":"Random password","gen.modePassphrase":"Passphrase","gen.length":"Length","gen.lowercase":"Lowercase letters","gen.uppercase":"Uppercase letters","gen.digits":"Digits","gen.symbols":"Symbols","gen.excludeAmbiguous":"Exclude ambiguous characters (Il1O0o)","gen.words":"Word count","gen.separator":"Separator","gen.capitalize":"Capitalize words","gen.includeNumber":"Include a random number","gen.generate":"Generate","gen.result":"Generated value","gen.entropy":"About {bits} bits of entropy","gen.use":"Use in entry","gen.error":"Generation failed: {message}","gen.needClass":"Select at least one character class","gen.regenerate":"Regenerate","gen.copied":"Generated value copied","modal.close":"Close","modal.unsavedWarn":"Closing this dialog does not discard content already saved to the file.","common.on":"on","common.off":"off","common.copyFailed":"Copy failed; select the text manually.","common.replace":"Replace","panel.agentAccessSummary":"Agent tools: reveal protected content {reveal}, edit vault content {mutations}, raw password arguments {passwordArgs}. Revealed values and attachment contents enter tool results and session logs.","panel.agentToolsDisabled":"Agent tools are disabled in the plugin configuration.","toolbar.vaults":"Vaults & history","toolbar.unsavedBanner":"There are unsaved editor changes; auto-lock is paused until you save or discard them.","toolbar.newEntryHint":"Creates and saves a new entry immediately","toolbar.newGroupHint":"Creates and saves a new group immediately","entry.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete \u201C{title}\u201D? This cannot be undone.","group.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete group \u201C{name}\u201D and its contents? This cannot be undone.","entry.restoreHistoryUnsavedConfirm":"Restore the snapshot from {time}? Unsaved edits will be discarded, and the current saved state will be added to history.","entry.replaceAttachmentTitle":"Replace attachment","entry.replaceAttachmentConfirm":"An attachment named \u201C{name}\u201D already exists and will be replaced. Continue?","entry.createSuccess":"New entry created and saved","group.createSuccess":"Group \u201C{name}\u201D created and saved","group.edit":"Edit group","settings.agentAccess":"Agent access","common.change":"Change","panel.kdbxFile":"KDBX file","panel.openKdbxFile":"Open KDBX file","panel.saveLocation":"Save location","panel.chooseSaveLocation":"Choose save location","panel.keyFileChoice":"Key file (optional)","panel.chooseKeyFile":"Choose key file","panel.keyFileTarget":"Key file location","panel.chooseKeyFileTarget":"Choose key file location","file.fileName":"File name","file.fileNameRequired":"Enter a file name","file.home":"Home","file.up":"Up","file.showAll":"Show all files","file.loading":"Loading folder\u2026","file.loadError":"Could not read folder: {message}","file.empty":"Nothing to show in this folder","file.truncated":"The listing was truncated; only the first part is shown","panel.openFileHint":"Choose a .kdbx file from the device running this browser.","panel.saveFileHint":"Save the new database to this device after creating it.","panel.openFileHintDevice":"Pick a .kdbx file from the device running this browser. It is uploaded to a temporary Host work copy; saves write back to this device or prompt for a download.","panel.saveFileHintDevice":"After creation the .kdbx file can be saved in this browser; mobile devices are prompted to download it.","panel.deviceSaveHint":"Downloads {name} to this device; after creation you can also use \u201CSave to device\u201D.","panel.keyFileSaveHint":"A random key file is generated and you will be prompted to save it to this device.","panel.browserSession":"Browser session","panel.securityNoteDevice":"KDBX bytes go only to a private temporary copy on this DSH Host; nothing reaches your device until it is written back or downloaded. Master passwords never enter logs.","panel.securityNoteHost":"This vault is stored on the DSH Host, and saves write directly back to the Host file. Master passwords never enter logs.","panel.securityNoteNew":"New vaults and their key files are stored directly in the persistent DSH Host directory; no write-back or download is needed. Master passwords never enter logs.","local.deviceFile":"File on this device","local.kdbxDescription":"KDBX database","local.keyFileDescription":"Key file","local.mergeDescription":"KDBX file to merge","local.pending":"Not saved to device yet","toolbar.saveToDevice":"Save to device","toolbar.savingToDevice":"Saving to device\u2026","toolbar.deviceSavedToast":"Saved to device","toolbar.savedHostOnlyToast":"Saved to the temporary Host copy; not on your device yet","toolbar.saveTempTitle":"Saves to the temporary Host copy; use \u201CSave to device\u201D to update your file","toolbar.downloadCopy":"Download copy","toolbar.downloadedToast":"Downloaded copy: {name}","toolbar.unsavedToDevice":"Changes are not on your device yet; they exist only in the temporary Host copy.","toolbar.localWriteFailed":"Could not write the local file: {message}","toolbar.browserCopy":"temporary browser copy","toolbar.lockUnsavedToDeviceConfirm":"Changes have not been saved to your device. Locking deletes the temporary Host copy, so undownloaded changes are lost. Lock anyway?","toolbar.lockUnsavedToDeviceLabel":"Lock anyway","settings.localFile":"Local file","settings.localFileHandle":"Writable file on this device","settings.localFilePending":"Temporary Host copy only; not saved to device","settings.temporaryCopy":"Temporary browser copy","download.title":"Save to device","download.save":"Save to device","download.close":"Later","download.vaultHint":"The new database {name} is not on your device yet. Save it now or it will be lost when this vault locks or closes.","download.keyFileHint":"The new key file {name} must be saved to your device; without it the vault cannot be decrypted.","download.savedToast":"Download started for {name}","download.failed":"Could not save to device: {message}","errors.tooManyVaults":"Too many vaults are open at once; lock one first.","errors.vaultDirty":"The vault has unsaved changes.","errors.localWriteFailed":"Could not write the local file: {message}","errors.localWritePermission":"Permission to write that file was denied. Choose the file again or use \u201CDownload copy\u201D.","errors.localPickerFailed":"Could not open the file picker: {message}","errors.localReadFailed":"Could not read the selected file: {message}","errors.uploadTooLarge":"The file exceeds the upload limit ({limit}).","recent.title":"Recent databases","recent.clear":"Clear","recent.clearConfirm":"Clear recent databases? This does not delete any KDBX files on your device.","recent.lastOpened":"Last opened {time}","recent.pickAgain":"Choose file again","recent.remove":"Remove from recent databases","recent.hint":"Recent entries store only the database name, file name and open time. Browsers that support it remember the file handle for direct reopening; otherwise you will choose the file again after clicking.","switcher.title":"Vaults & history","switcher.current":"Current","switcher.unlocked":"Unlocked","switcher.noRecent":"No recent databases yet","switcher.openOther":"Open another file\u2026","switcher.loading":"Loading recent databases\u2026","panel.saveFileHintHost":"New databases and their key files are stored on the DSH Host in {dir}; no download is needed.","panel.keyFileSaveHintHost":"The generated key file is stored in the same DSH Host directory.","recent.hostVault":"Host file","files.title":"Local Workspaces","files.refresh":"Refresh","files.discover":"Discover files","files.refreshTitle":"Reload KDBX files under {root}","files.upload":"Upload file","files.uploading":"Uploading\u2026","files.uploaded":"Uploaded {name}","files.remove":"Remove from list","files.removeShort":"Remove","files.removeCurrentTitle":"Remove the current file from the list (keeps the file on disk)","files.restore":"Restore removed ({count})","files.empty":"No .kdbx files found","files.allHidden":"All files are hidden from the list","files.loading":"Loading files\u2026","files.selectPlaceholder":"Select a KDBX file","files.unlocked":"Unlocked","files.recent":"Recent","files.device":"Device file","files.plugin":"Plugin folder","files.chooseHint":"Choose a KDBX file from the dropdown above, or upload a .kdbx file on the right.","files.current":"Current"};var Ta=`
.dsh-kdbx-shell {
  width: 100%; height: 100%; min-width: 0; min-height: 0; display: flex; flex-direction: column;
}
.dsh-kdbx-panel {
  --dsh-kdbx-accent: var(--dsw-alias-brand-primary);
  --dsh-kdbx-accent-soft: color-mix(in srgb, var(--dsh-kdbx-accent) 8%, transparent);
  --dsh-kdbx-accent-soft-hover: color-mix(in srgb, var(--dsh-kdbx-accent) 13%, transparent);
  --dsh-kdbx-accent-line: var(--dsw-alias-border-l2);
  --dsh-kdbx-surface: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 58%, var(--dsw-alias-bg-base));
  --dsh-kdbx-surface-strong: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 86%, var(--dsw-alias-bg-base));
  --dsh-kdbx-border: var(--dsw-alias-border-l1);
  --dsh-kdbx-border-strong: var(--dsw-alias-border-l2);
  --dsh-kdbx-shadow: var(--dsw-shadow-lv2, 0 4px 12px rgba(0, 0, 0, .06));
  --dsh-kdbx-shadow-lg: var(--dsw-shadow-lv3, 0 18px 45px rgba(0, 0, 0, .18));
  display: flex; flex-direction: column; width: 100%; height: 100%; min-width: 0; min-height: 0;
  box-sizing: border-box; overflow: hidden; background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary); font-size: 13.5px; line-height: 1.5;
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
}
.dsh-kdbx-panel *, .dsh-kdbx-panel *::before, .dsh-kdbx-panel *::after { box-sizing: border-box; }
.dsh-kdbx-panel button, .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea { font: inherit; }
.dsh-kdbx-panel button, .dsh-kdbx-panel a, .dsh-kdbx-panel input, .dsh-kdbx-panel select,
.dsh-kdbx-panel textarea, .dsh-kdbx-panel summary { -webkit-tap-highlight-color: transparent; }
.dsh-kdbx-panel button:focus-visible, .dsh-kdbx-panel a:focus-visible,
.dsh-kdbx-panel input:focus-visible, .dsh-kdbx-panel select:focus-visible, .dsh-kdbx-panel textarea:focus-visible,
.dsh-kdbx-panel summary:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, var(--dsh-kdbx-accent)); outline-offset: 2px;
}

/* Controls */
.dsh-kdbx-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 34px;
  padding: 0 12px; border: 1px solid var(--dsh-kdbx-border-strong); border-radius: 10px;
  background: transparent; color: var(--dsw-alias-label-primary); cursor: pointer; white-space: nowrap;
  text-decoration: none; font-size: 12.5px; font-weight: 500; line-height: 1;
  transition: background .16s ease, border-color .16s ease, color .16s ease, box-shadow .16s ease, transform .16s ease;
}
.dsh-kdbx-btn svg { flex: none; opacity: .82; }
.dsh-kdbx-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover); border-color: var(--dsh-kdbx-border-strong);
}
.dsh-kdbx-btn:active:not(:disabled) { transform: translateY(1px); }
.dsh-kdbx-btn:disabled, .dsh-kdbx-icon-btn:disabled { opacity: .42; cursor: default; }
.dsh-kdbx-btn-primary {
  border-color: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-foreground);
  background: var(--dsw-alias-button-primary-fill);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
}
.dsh-kdbx-btn-primary:hover:not(:disabled) {
  border-color: var(--dsw-alias-button-primary-hover);
  background: var(--dsw-alias-button-primary-hover);
}
.dsh-kdbx-btn-primary svg { opacity: 1; }
.dsh-kdbx-btn-accent {
  border-color: var(--dsh-kdbx-accent-line); color: var(--dsh-kdbx-accent);
  background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-btn-accent:hover:not(:disabled) {
  border-color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft-hover);
}
.dsh-kdbx-btn-accent svg { opacity: 1; }
.dsh-kdbx-btn-danger {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
}
.dsh-kdbx-btn-danger:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
}
.dsh-kdbx-btn-small { min-height: 30px; padding: 0 10px; font-size: 12px; border-radius: 9px; gap: 5px; }
.dsh-kdbx-icon-btn {
  display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; flex: none;
  border: none; border-radius: 9px; background: transparent; color: var(--dsw-alias-label-secondary);
  cursor: pointer; padding: 0; transition: background .16s ease, color .16s ease;
}
.dsh-kdbx-icon-btn:hover:not(:disabled) {
  color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-kdbx-input {
  width: 100%; min-width: 0; min-height: 36px; padding: 7px 11px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 10px;
  background: var(--dsh-kdbx-surface); color: var(--dsw-alias-label-primary);
  outline: none; font-size: 13.5px;
  transition: border-color .16s ease, background .16s ease, box-shadow .16s ease;
}
.dsh-kdbx-input::placeholder { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); opacity: .8; }
.dsh-kdbx-input:hover:not(:disabled) { border-color: var(--dsh-kdbx-border-strong); }
.dsh-kdbx-input:focus {
  border-color: var(--dsh-kdbx-border-strong); background: var(--dsh-kdbx-surface);
  box-shadow: 0 0 0 3px var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-input:disabled { opacity: .55; }
.dsh-kdbx-textarea { resize: vertical; min-height: 92px; line-height: 1.6; }
.dsh-kdbx-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.dsh-kdbx-field-label { font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.dsh-kdbx-field-hint, .dsh-kdbx-muted {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-check { display: inline-flex; align-items: center; gap: 7px; min-width: 0; font-size: 12.5px; cursor: pointer; }
.dsh-kdbx-check input { accent-color: var(--dsh-kdbx-accent); margin: 0; }
.dsh-kdbx-check-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.dsh-kdbx-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.dsh-kdbx-input-row { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-kdbx-input-with-actions { position: relative; flex: 1; min-width: 0; display: flex; align-items: center; }
.dsh-kdbx-input-with-actions .dsh-kdbx-input { padding-right: 66px; }
.dsh-kdbx-inline-icon {
  position: absolute; right: 5px; display: inline-flex; align-items: center; justify-content: center;
  width: 28px; height: 28px; border: none; border-radius: 7px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer; padding: 0;
  transition: background .16s ease, color .16s ease;
}
.dsh-kdbx-inline-icon + .dsh-kdbx-inline-icon { right: 34px; }
.dsh-kdbx-inline-icon:hover:not(:disabled) {
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-switch { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 12.5px; min-width: 0; }
.dsh-kdbx-switch input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.dsh-kdbx-switch-track {
  width: 32px; height: 18px; flex: none; border-radius: 99px; border: 1px solid var(--dsh-kdbx-border-strong);
  background: var(--dsh-kdbx-surface-strong); display: inline-flex; align-items: center; padding: 2px;
  transition: background .16s ease, border-color .16s ease;
}
.dsh-kdbx-switch-track > span {
  width: 12px; height: 12px; border-radius: 50%; background: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  transition: transform .18s ease, background .18s ease;
}
.dsh-kdbx-switch input:checked + .dsh-kdbx-switch-track {
  border-color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft-hover);
}
.dsh-kdbx-switch input:checked + .dsh-kdbx-switch-track > span {
  transform: translateX(14px); background: var(--dsh-kdbx-accent);
}
.dsh-kdbx-switch input:focus-visible + .dsh-kdbx-switch-track {
  outline: 2px solid var(--dsh-kdbx-accent); outline-offset: 2px;
}
.dsh-kdbx-switch-label { color: var(--dsw-alias-label-primary); }
.dsh-kdbx-spinner-wrap { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; color: inherit; opacity: .86; }
.dsh-kdbx-spinner {
  width: 14px; height: 14px; border-radius: 50%; border: 2px solid color-mix(in srgb, currentColor 24%, transparent);
  border-top-color: currentColor; display: inline-block; animation: dsh-kdbx-spin .8s linear infinite;
}
@keyframes dsh-kdbx-spin { to { transform: rotate(360deg); } }

/* Empty, toast, modal */
.dsh-kdbx-empty {
  flex: 1; min-height: 200px; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 10px; padding: 28px; text-align: center; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-empty-icon {
  width: 56px; height: 56px; border-radius: 16px; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsh-kdbx-accent) 12%, transparent);
}
.dsh-kdbx-empty-title { color: var(--dsw-alias-label-primary); font-size: 15px; font-weight: 600; }
.dsh-kdbx-empty-hint { font-size: 12.5px; max-width: 360px; line-height: 1.6; }
.dsh-kdbx-toast {
  position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 1100;
  display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border-radius: 999px;
  border: 1px solid transparent; background: var(--dsw-alias-toast-bg, var(--dsw-alias-bg-overlay));
  color: var(--dsw-alias-toast-label, var(--dsw-alias-label-primary)); font-size: 12.5px; font-weight: 500;
  box-shadow: var(--dsh-kdbx-shadow-lg); max-width: calc(100vw - 32px);
}
.dsh-kdbx-modal-layer {
  position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center;
  padding: 24px; background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, .32));
  backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
}
.dsh-kdbx-modal {
  width: min(540px, 100%); max-height: calc(100vh - 48px); min-height: 0; display: flex; flex-direction: column;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 18px; overflow: hidden;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsh-kdbx-shadow-lg);
}
.dsh-kdbx-modal-wide { width: min(800px, 100%); }
.dsh-kdbx-modal-header {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 16px 20px; border-bottom: 1px solid var(--dsh-kdbx-border); flex: none;
}
.dsh-kdbx-modal-title { margin: 0; font-size: 16px; font-weight: 600; letter-spacing: -.01em; }
.dsh-kdbx-modal-body {
  padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; min-height: 0;
}
.dsh-kdbx-modal-footer {
  display: flex; justify-content: flex-end; align-items: center; gap: 10px; flex-wrap: wrap;
  padding: 14px 20px; border-top: 1px solid var(--dsh-kdbx-border); flex: none;
  background: color-mix(in srgb, var(--dsh-kdbx-surface) 55%, transparent);
}
.dsh-kdbx-confirm-text { margin: 0; font-size: 13.5px; line-height: 1.7; }

/* Workspace header */
.dsh-kdbx-header {
  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex: none;
  min-height: 62px; padding: 12px 18px; border-bottom: 1px solid var(--dsh-kdbx-border);
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-kdbx-header-left { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1; }
.dsh-kdbx-header-icon {
  width: 38px; height: 38px; border-radius: 11px; flex: none; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
  box-shadow: inset 0 0 0 1px var(--dsh-kdbx-accent-line);
}
.dsh-kdbx-header-titlewrap { min-width: 0; flex: 1; }
.dsh-kdbx-header-title {
  display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 15px; font-weight: 600;
  letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-header-path {
  margin-top: 2px; font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; text-align: left;
}
.dsh-kdbx-header-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
.dsh-kdbx-header-actions .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent) {
  border-color: transparent; background: transparent; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-header-actions .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent):hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-header-actions .dsh-kdbx-btn-primary { min-height: 35px; padding: 0 14px; }
.dsh-kdbx-status-dot {
  display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 500;
  color: var(--dsw-alias-state-warn-primary); white-space: nowrap; flex: none;
}
.dsh-kdbx-status-dot::before {
  content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor;
}
.dsh-kdbx-status-dot-accent { color: var(--dsh-kdbx-accent); }

/* Banners */
.dsh-kdbx-banner {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap; flex: none;
  margin: 12px 16px 0; padding: 10px 12px; border: 1px solid var(--dsh-kdbx-accent-line);
  border-radius: 13px; background: var(--dsh-kdbx-accent-soft);
  font-size: 12px; color: var(--dsw-alias-label-primary); line-height: 1.55;
}
.dsh-kdbx-banner > svg { flex: none; color: var(--dsh-kdbx-accent); }
.dsh-kdbx-banner > span { flex: 1; min-width: 180px; }
.dsh-kdbx-banner-error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
  color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-banner-error > svg { color: var(--dsw-alias-state-error-primary); }
.dsh-kdbx-banner .dsh-kdbx-btn-small { min-height: 30px; }

/* Main layout */
.dsh-kdbx-body {
  flex: 1; min-width: 0; min-height: 0; display: grid; overflow: hidden;
  grid-template-columns: clamp(200px, 18vw, 248px) clamp(260px, 25vw, 344px) minmax(0, 1fr);
  background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-tree {
  min-width: 0; min-height: 0; overflow-y: auto; padding: 12px 10px 18px;
  border-right: 1px solid var(--dsh-kdbx-border); background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-tree-heading {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 4px 8px 8px; font-size: 11px; font-weight: 600; letter-spacing: .06em;
  text-transform: uppercase; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-tree-heading .dsh-kdbx-icon-btn { width: 26px; height: 26px; border-radius: 7px; }
.dsh-kdbx-tree-row {
  display: flex; align-items: center; gap: 2px; min-height: 34px; padding: 0 8px; border-radius: 9px;
  color: var(--dsw-alias-label-primary); margin: 1px 0; min-width: 0;
  transition: background .14s ease;
}
.dsh-kdbx-tree-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-tree-row[data-selected="true"] { background: var(--dsh-kdbx-accent-soft); }
.dsh-kdbx-tree-row[data-selected="true"] .dsh-kdbx-tree-main { font-weight: 600; }
.dsh-kdbx-tree-row[data-selected="true"] .dsh-kdbx-tree-main svg { color: var(--dsh-kdbx-accent); opacity: 1; }
.dsh-kdbx-tree-caret {
  width: 22px; height: 30px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  cursor: pointer; padding: 0;
}
.dsh-kdbx-tree-caret:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-tree-caret-placeholder { width: 22px; flex: none; }
.dsh-kdbx-tree-main {
  flex: 1; min-width: 0; display: inline-flex; align-items: center; gap: 8px; padding: 0;
  border: none; background: transparent; color: inherit; cursor: pointer; text-align: left;
  text-decoration: none; font-size: 12.5px; min-height: 30px;
}
.dsh-kdbx-tree-main svg { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); opacity: .9; }
.dsh-kdbx-tree-main > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-tree-count {
  flex: none; min-width: 22px; padding: 1px 5px; border-radius: 999px; text-align: center;
  font-size: 10.5px; font-weight: 500; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  font-variant-numeric: tabular-nums;
}
.dsh-kdbx-tree-row[data-selected="true"] .dsh-kdbx-tree-count {
  background: color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent); color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-tree-children { display: block; }
.dsh-kdbx-tree-status { padding: 12px 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }

/* Entry list */
.dsh-kdbx-listpane {
  min-width: 0; min-height: 0; display: flex; flex-direction: column;
  border-right: 1px solid var(--dsh-kdbx-border); background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-list-head { padding: 16px 14px 10px; display: flex; flex-direction: column; gap: 10px; flex: none; }
.dsh-kdbx-search-wrap { position: relative; }
.dsh-kdbx-search-icon {
  position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); pointer-events: none; display: inline-flex;
}
.dsh-kdbx-search {
  padding-left: 36px; min-height: 36px; border-color: transparent; border-radius: 11px;
  background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-search:hover { border-color: var(--dsh-kdbx-border); }
.dsh-kdbx-search:focus { background: var(--dsw-alias-bg-base); }
.dsh-kdbx-list-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 30px; }
.dsh-kdbx-list-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
.dsh-kdbx-list-actions .dsh-kdbx-btn {
  border-color: transparent; background: var(--dsh-kdbx-surface); color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-list-actions .dsh-kdbx-btn:hover:not(:disabled) {
  border-color: transparent; background: var(--dsh-kdbx-accent-soft); color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-list-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 4px 10px 16px; }
.dsh-kdbx-entry-row {
  width: 100%; display: flex; align-items: flex-start; gap: 11px; padding: 10px; margin: 2px 0;
  border: 1px solid transparent; border-radius: 12px; background: transparent;
  color: var(--dsw-alias-label-primary); text-align: left; cursor: pointer;
  transition: background .14s ease, border-color .14s ease, box-shadow .14s ease;
}
.dsh-kdbx-entry-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-entry-row[data-selected="true"] {
  border-color: var(--dsh-kdbx-accent-line); background: var(--dsh-kdbx-accent-soft);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsh-kdbx-accent) 8%, transparent);
}
.dsh-kdbx-entry-avatar {
  width: 36px; height: 36px; flex: none; border-radius: 11px; display: flex; align-items: center; justify-content: center;
  color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 600;
  background: var(--dsw-alias-bg-module-platform);
  box-shadow: inset 0 0 0 1px var(--dsh-kdbx-border);
}
.dsh-kdbx-entry-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-entry-title {
  font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-entry-sub {
  font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-entry-badges { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
.dsh-kdbx-badge {
  display: inline-flex; align-items: center; padding: 0 7px; min-height: 20px; border-radius: 999px;
  border: 1px solid var(--dsh-kdbx-border); background: transparent; font-size: 10.5px; font-weight: 500;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); white-space: nowrap;
}
.dsh-kdbx-badge-accent {
  color: var(--dsh-kdbx-accent); border-color: transparent; background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-badge-warn {
  color: var(--dsw-alias-state-warn-primary); border-color: transparent;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent);
}
.dsh-kdbx-badge-error {
  color: var(--dsw-alias-state-error-primary); border-color: transparent;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
}

/* Detail editor */
.dsh-kdbx-detail {
  min-width: 0; min-height: 0; display: flex; flex-direction: column; overflow: hidden;
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-kdbx-detail-body { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.dsh-kdbx-detail-top {
  display: flex; flex-direction: column; gap: 8px; padding: 16px 22px 14px;
  border-bottom: 1px solid var(--dsh-kdbx-border); flex: none;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 82%, var(--dsh-kdbx-surface));
}
.dsh-kdbx-detail-heading { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.dsh-kdbx-detail-title {
  display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 17px; font-weight: 600;
  letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-detail-scroll {
  flex: 1; min-height: 0; overflow-y: auto; padding: 18px 22px 26px;
  display: flex; flex-direction: column; gap: 14px;
}
.dsh-kdbx-detail-footer {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; flex: none;
  padding: 12px 22px; border-top: 1px solid var(--dsh-kdbx-border);
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-kdbx-detail-footer-left { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dsh-kdbx-inline-error {
  padding: 10px 12px; border-radius: 10px; font-size: 12.5px; line-height: 1.55;
  color: var(--dsw-alias-state-error-primary);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
}
.dsh-kdbx-error-text { font-size: 12.5px; color: var(--dsw-alias-state-error-primary); }
.dsh-kdbx-section {
  display: flex; flex-direction: column; gap: 10px; padding-top: 16px;
  border-top: 1px solid var(--dsh-kdbx-border);
}
.dsh-kdbx-section-title {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
  font-size: 11.5px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-section-title > span { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-kdbx-section-title .dsh-kdbx-btn-small { text-transform: none; letter-spacing: 0; }
.dsh-kdbx-custom-field {
  display: grid; grid-template-columns: minmax(100px, .9fr) minmax(0, 1.4fr) auto 32px;
  gap: 8px; align-items: center;
}
.dsh-kdbx-custom-protected { white-space: nowrap; }
.dsh-kdbx-expiry-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.dsh-kdbx-expiry-row .dsh-kdbx-input { flex: 1; min-width: 180px; }
.dsh-kdbx-advanced {
  border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; padding: 12px 14px;
  display: flex; flex-direction: column; gap: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-advanced > summary {
  cursor: pointer; font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-totp {
  display: flex; flex-direction: column; gap: 10px; padding: 14px 16px; border-radius: 14px;
  border: 1px solid var(--dsh-kdbx-border); background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-totp-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.dsh-kdbx-totp-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 28px;
  font-weight: 700; letter-spacing: 3px; font-variant-numeric: tabular-nums; line-height: 1.1;
}
.dsh-kdbx-totp-error { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent); }
.dsh-kdbx-progress {
  height: 5px; border-radius: 99px; overflow: hidden;
  background: color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
}
.dsh-kdbx-progress > span {
  display: block; height: 100%; border-radius: 99px; background: var(--dsh-kdbx-accent);
  transition: width .3s linear;
}
.dsh-kdbx-attachment-list, .dsh-kdbx-history-list { display: flex; flex-direction: column; gap: 0; }
.dsh-kdbx-attachment-row, .dsh-kdbx-history-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 9px 2px; border-bottom: 1px solid var(--dsh-kdbx-border);
}
.dsh-kdbx-attachment-row:last-child, .dsh-kdbx-history-row:last-child { border-bottom: none; }
.dsh-kdbx-attachment-name { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 12.5px; }
.dsh-kdbx-attachment-name > span:first-of-type { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-row-actions { display: flex; align-items: center; gap: 2px; flex: none; }
.dsh-kdbx-history-row > div:first-child { min-width: 0; font-size: 12.5px; }
.dsh-kdbx-hidden-input { display: none; }
.dsh-kdbx-mobile-back, .dsh-kdbx-mobile-groups, .dsh-kdbx-mobile-only { display: none; }

/* Tabs and unlock */
.dsh-kdbx-tabs {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding: 4px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-tab {
  padding: 9px 12px; border: none; border-radius: 9px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer; font-size: 13px; font-weight: 500;
  transition: background .16s ease, color .16s ease, box-shadow .16s ease;
}
.dsh-kdbx-tab:hover { color: var(--dsw-alias-label-primary); }
.dsh-kdbx-tab-active {
  color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1);
  font-weight: 600; box-shadow: var(--dsh-kdbx-shadow);
}
.dsh-kdbx-generator-result {
  display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border-radius: 13px;
  border: 1px solid var(--dsh-kdbx-border); background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-generator-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 18px; font-weight: 600;
  word-break: break-all; min-height: 26px; letter-spacing: .01em;
}

/* Settings */
.dsh-kdbx-settings-section {
  display: flex; flex-direction: column; gap: 12px; padding: 16px; margin: 0;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 16px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-settings-heading { margin: 0; font-size: 13.5px; font-weight: 600; letter-spacing: -.005em; }
.dsh-kdbx-kv { display: flex; flex-direction: column; gap: 0; font-size: 12.5px; }
.dsh-kdbx-kv > div {
  display: grid; grid-template-columns: 132px minmax(0, 1fr); gap: 12px; align-items: baseline;
  padding: 7px 0; border-bottom: 1px solid var(--dsh-kdbx-border);
}
.dsh-kdbx-kv > div:last-child { border-bottom: none; }
.dsh-kdbx-kv span { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-kv strong { font-weight: 500; overflow-wrap: anywhere; }
.dsh-kdbx-kv code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11.5px;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 1px 6px; border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 68%, transparent);
}
.dsh-kdbx-button-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.dsh-kdbx-warning-block {
  display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; border-radius: 13px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 34%, transparent);
  font-size: 12.5px; color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent);
}
.dsh-kdbx-warning-block > div:first-child { display: flex; align-items: center; gap: 7px; }
.dsh-kdbx-warning-actions { display: flex; justify-content: flex-end; gap: 8px; }
.dsh-kdbx-unlock {
  flex: 1; min-height: 0; overflow-y: auto; display: flex; align-items: flex-start; justify-content: center;
  padding: 48px 24px 56px; background: var(--dsw-alias-bg-module-platform);
}
body[data-ds-dark-theme] .dsh-kdbx-unlock { background: var(--dsw-alias-bg-base); }
.dsh-kdbx-unlock-layout {
  width: 100%; max-width: 1060px; display: flex; align-items: flex-start; justify-content: center; gap: 20px;
}
.dsh-kdbx-unlock-card {
  flex: 0 1 640px; width: min(640px, 100%); max-width: 640px; min-width: 0;
  display: flex; flex-direction: column; gap: 20px;
  padding: 30px 30px 28px; border: 1px solid var(--dsh-kdbx-border); border-radius: 22px;
  background: var(--dsw-alias-bg-layer-1); box-shadow: var(--dsh-kdbx-shadow-lg);
}
.dsh-kdbx-brand { display: flex; align-items: center; gap: 14px; }
.dsh-kdbx-brand-icon {
  width: 48px; height: 48px; flex: none; border-radius: 14px; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
  box-shadow: inset 0 0 0 1px var(--dsh-kdbx-accent-line);
}
.dsh-kdbx-brand-title { font-size: 22px; font-weight: 600; line-height: 1.25; letter-spacing: -.02em; }
.dsh-kdbx-brand-subtitle { margin-top: 3px; font-size: 12.5px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
.dsh-kdbx-unlock-form { display: flex; flex-direction: column; gap: 14px; }
.dsh-kdbx-unlock-note {
  padding-top: 12px; border-top: 1px solid var(--dsh-kdbx-border);
  font-size: 11.5px; line-height: 1.6; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-unlock-form > .dsh-kdbx-btn-primary { min-height: 42px; font-size: 13.5px; border-radius: 12px; }

/* File fields */
.dsh-kdbx-recent-panel {
  flex: 0 1 320px; width: 320px; min-width: 0; display: flex; flex-direction: column; gap: 12px;
  padding: 18px; border: 1px solid var(--dsh-kdbx-border); border-radius: 18px;
  background: var(--dsw-alias-bg-layer-1); box-shadow: var(--dsh-kdbx-shadow);
}
.dsh-kdbx-recent-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dsh-kdbx-recent-title {
  display: inline-flex; align-items: center; gap: 7px; min-width: 0;
  font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-recent-title svg { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-recent-list {
  display: flex; flex-direction: column; gap: 4px; min-height: 0; max-height: 440px; overflow-y: auto;
}
.dsh-kdbx-recent-row {
  display: flex; align-items: center; gap: 2px; padding: 2px; border-radius: 12px;
  transition: background .14s ease;
}
.dsh-kdbx-recent-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-recent-main {
  display: flex; align-items: flex-start; gap: 10px; min-width: 0; flex: 1; padding: 7px 6px;
  border: none; border-radius: 10px; background: transparent; color: inherit;
  cursor: pointer; text-align: left;
}
.dsh-kdbx-recent-main:disabled { opacity: .55; cursor: default; }
.dsh-kdbx-recent-icon {
  width: 34px; height: 34px; flex: none; border-radius: 10px; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
  box-shadow: inset 0 0 0 1px var(--dsh-kdbx-accent-line);
}
.dsh-kdbx-recent-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-recent-info strong {
  font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-recent-info > span {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-recent-info > .dsh-kdbx-recent-meta {
  display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 2px;
  font-size: 10.5px; white-space: normal;
}
.dsh-kdbx-recent-meta .dsh-kdbx-badge { min-height: 18px; padding: 0 6px; font-size: 10px; }
.dsh-kdbx-recent-note {
  padding-top: 10px; border-top: 1px solid var(--dsh-kdbx-border);
  font-size: 11px; line-height: 1.55; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-switcher-section { display: flex; flex-direction: column; gap: 8px; }
.dsh-kdbx-switcher-list { display: flex; flex-direction: column; gap: 6px; }
.dsh-kdbx-switcher-row {
  display: flex; align-items: center; gap: 8px; padding: 8px 10px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-switcher-row[data-current="true"] {
  border-color: var(--dsh-kdbx-accent-line); background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-switcher-main { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
.dsh-kdbx-switcher-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-switcher-info strong {
  font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-switcher-info span {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-switcher-recents { display: flex; flex-direction: column; gap: 6px; }
.dsh-kdbx-switcher-recents .dsh-kdbx-recent-row {
  padding: 4px; border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-switcher-recents .dsh-kdbx-recent-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-open-vaults { display: flex; flex-direction: column; gap: 8px; }
.dsh-kdbx-open-vault-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 11px 12px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 13px; background: var(--dsh-kdbx-surface);
  transition: border-color .16s ease, box-shadow .16s ease;
}
.dsh-kdbx-open-vault-row:hover {
  border-color: var(--dsh-kdbx-accent-line); box-shadow: var(--dsh-kdbx-shadow);
}
.dsh-kdbx-open-vault-main { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-open-vault-main strong { font-size: 13px; font-weight: 600; }
.dsh-kdbx-open-vault-main span {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-footer-note { font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-file-card {
  display: flex; align-items: center; gap: 12px; min-width: 0; padding: 12px;
  border: 1px solid var(--dsh-kdbx-border); border-radius: 14px; background: var(--dsh-kdbx-surface);
  box-shadow: var(--dsh-kdbx-shadow);
}
.dsh-kdbx-file-card[data-prominent="true"] {
  border-color: var(--dsh-kdbx-accent-line);
  background: color-mix(in srgb, var(--dsh-kdbx-accent-soft) 55%, var(--dsh-kdbx-surface));
}
.dsh-kdbx-file-icon {
  width: 40px; height: 40px; flex: none; border-radius: 11px; display: flex; align-items: center; justify-content: center;
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-file-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-kdbx-file-meta strong { font-size: 13.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-file-meta span {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: ltr; text-align: left;
}
.dsh-kdbx-file-actions { display: flex; align-items: center; gap: 3px; flex: none; }
.dsh-kdbx-file-choose {
  display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; min-height: 48px;
  padding: 12px 14px; border: 1.5px dashed var(--dsh-kdbx-accent-line); border-radius: 14px;
  background: var(--dsh-kdbx-accent-soft); color: var(--dsw-alias-label-primary); cursor: pointer;
  font-size: 13.5px; font-weight: 500; transition: background .16s ease, border-color .16s ease;
}
.dsh-kdbx-file-choose svg { color: var(--dsh-kdbx-accent); }
.dsh-kdbx-file-choose:hover:not(:disabled) {
  border-color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft-hover);
}
.dsh-kdbx-file-choose-prominent {
  min-height: 92px; flex-direction: column; gap: 8px; font-size: 14px; padding: 16px;
}
.dsh-kdbx-file-choose-prominent svg { width: 28px; height: 28px; }
.dsh-kdbx-file-choose:disabled { opacity: .5; cursor: default; }
.dsh-kdbx-file-toolbar { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dsh-kdbx-file-current {
  min-width: 0; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: ltr; text-align: left;
}
.dsh-kdbx-file-list {
  display: flex; flex-direction: column; gap: 1px; min-height: 180px; max-height: 310px; overflow-y: auto;
  padding: 5px; border: 1px solid var(--dsh-kdbx-border); border-radius: 12px; background: var(--dsh-kdbx-surface);
}
.dsh-kdbx-file-row {
  display: flex; align-items: center; gap: 8px; width: 100%; min-height: 34px; padding: 6px 9px;
  border: none; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary);
  cursor: pointer; text-align: left; font-size: 12.5px;
}
.dsh-kdbx-file-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-kdbx-file-row[data-selected="true"] { background: var(--dsh-kdbx-accent-soft); color: var(--dsh-kdbx-accent); }
.dsh-kdbx-file-row-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-file-row-meta { flex: none; font-size: 10.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-file-empty {
  display: flex; align-items: center; justify-content: center; min-height: 160px; padding: 18px;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); font-size: 12.5px; text-align: center;
}
.dsh-kdbx-file-note { padding: 6px 8px; font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }

@media (max-width: 900px) {
  .dsh-kdbx-body { grid-template-columns: minmax(0, 1fr); }
  .dsh-kdbx-tree { display: none; }
  .dsh-kdbx-listpane { border-right: none; }
  .dsh-kdbx-detail { display: none; }
  .dsh-kdbx-has-detail .dsh-kdbx-listpane { display: none; }
  .dsh-kdbx-has-detail .dsh-kdbx-detail { display: flex; }
  .dsh-kdbx-show-group-detail .dsh-kdbx-listpane { display: none; }
  .dsh-kdbx-show-group-detail .dsh-kdbx-detail { display: flex; }
  .dsh-kdbx-mobile-groups { display: block; }
  .dsh-kdbx-mobile-back { display: inline-flex; align-self: flex-start; }
  .dsh-kdbx-mobile-only { display: inline-flex; }
  .dsh-kdbx-header { flex-wrap: wrap; }
  .dsh-kdbx-header-path { display: none; }
  .dsh-kdbx-header-actions { width: 100%; justify-content: flex-start; gap: 6px; }
  .dsh-kdbx-header-actions .dsh-kdbx-btn { min-height: 38px; }
  .dsh-kdbx-unlock { padding: 24px 14px 32px; }
  .dsh-kdbx-unlock-layout { flex-direction: column; align-items: stretch; max-width: 640px; margin: 0 auto; gap: 14px; }
  .dsh-kdbx-unlock-card { flex: none; width: 100%; max-width: none; padding: 22px 20px; border-radius: 18px; }
  .dsh-kdbx-recent-panel { flex: none; width: 100%; border-radius: 16px; }
  .dsh-kdbx-custom-field { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .dsh-kdbx-custom-protected { justify-self: start; }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel { padding-bottom: env(safe-area-inset-bottom, 0px); }
  .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea { font-size: 16px; }
  .dsh-kdbx-form-grid, .dsh-kdbx-check-grid { grid-template-columns: minmax(0, 1fr); }
  .dsh-kdbx-kv > div { grid-template-columns: 108px minmax(0, 1fr); gap: 8px; }
  .dsh-kdbx-btn { min-height: 38px; padding: 0 12px; }
  .dsh-kdbx-btn-small { min-height: 34px; }
  .dsh-kdbx-icon-btn { width: 36px; height: 36px; }
  .dsh-kdbx-input { min-height: 40px; }
  .dsh-kdbx-modal-layer { padding: 8px; }
  .dsh-kdbx-modal { max-height: calc(100vh - 16px); border-radius: 16px; }
  .dsh-kdbx-modal-header { padding: 14px 16px; }
  .dsh-kdbx-modal-body { padding: 16px; }
  .dsh-kdbx-modal-footer { flex-direction: column-reverse; align-items: stretch; padding: 12px 16px; }
  .dsh-kdbx-modal-footer .dsh-kdbx-btn { width: 100%; }
  .dsh-kdbx-detail-scroll { padding: 14px 14px 22px; }
  .dsh-kdbx-detail-top { padding: 12px 14px; }
  .dsh-kdbx-detail-footer { padding: 10px 14px; }
  .dsh-kdbx-header { padding: 10px 12px; gap: 10px; }
  .dsh-kdbx-header-actions { width: 100%; flex-wrap: wrap; justify-content: flex-start; }
  .dsh-kdbx-header-actions .dsh-kdbx-btn { flex: 1 1 auto; min-height: 40px; }
  .dsh-kdbx-list-head { padding: 12px 10px 8px; }
  .dsh-kdbx-list-actions { flex-wrap: wrap; }
  .dsh-kdbx-tree-row { min-height: 36px; }
  .dsh-kdbx-entry-row { padding: 10px 8px; }
  .dsh-kdbx-banner { margin: 10px 10px 0; padding: 10px 12px; gap: 8px; }
  .dsh-kdbx-banner > span { min-width: 100%; }
  .dsh-kdbx-file-choose { min-height: 54px; }
  .dsh-kdbx-file-choose-prominent { min-height: 86px; }
  .dsh-kdbx-file-card { flex-wrap: wrap; padding: 11px; }
  .dsh-kdbx-file-actions { width: 100%; justify-content: flex-end; }
  .dsh-kdbx-unlock { padding: 16px 10px 24px; }
  .dsh-kdbx-unlock-card { padding: 20px 16px; gap: 16px; }
  .dsh-kdbx-recent-panel { padding: 15px; }
  .dsh-kdbx-settings-section { padding: 14px; border-radius: 14px; }
  .dsh-kdbx-suppress-mobile { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-kdbx-spinner { animation-duration: 2.4s; }
  .dsh-kdbx-progress > span, .dsh-kdbx-btn, .dsh-kdbx-switch-track, .dsh-kdbx-switch-track > span,
  .dsh-kdbx-tree-row, .dsh-kdbx-entry-row { transition: none; }
}

/* ===== KDBX visual system ===== */
.dsh-kdbx-panel {
  --dsh-kdbx-accent: var(--dsw-alias-brand-primary, #4d6bfe);
  --dsh-kdbx-accent-soft: color-mix(in srgb, var(--dsh-kdbx-accent) 9%, transparent);
  --dsh-kdbx-accent-soft-hover: color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
  --dsh-kdbx-accent-line: var(--dsw-alias-border-l2, #d0d0d0);
  --dsh-kdbx-border: var(--dsw-alias-border-l1, #e6e6e6);
  --dsh-kdbx-border-strong: var(--dsw-alias-border-l2, #d0d0d0);
  --dsh-kdbx-surface: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base));
  --dsh-kdbx-surface-strong: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base));
  --dsh-kdbx-shadow: none;
  --dsh-kdbx-shadow-lg: 0 10px 28px rgba(0, 0, 0, .16);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif);
  font-size: 14px; line-height: 1.5;
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
}

/* Controls */
.dsh-kdbx-panel .dsh-kdbx-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 34px; padding: 0 13px; white-space: nowrap; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12.5px; font-weight: 500; line-height: 1;
  text-decoration: none;
  transition: background .15s ease, border-color .15s ease, color .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  border-color: var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
}
.dsh-kdbx-panel .dsh-kdbx-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent)); outline-offset: 2px;
}
.dsh-kdbx-panel .dsh-kdbx-btn:active:not(:disabled) { transform: none; }
.dsh-kdbx-panel .dsh-kdbx-btn:disabled,
.dsh-kdbx-panel .dsh-kdbx-icon-btn:disabled { opacity: .5; cursor: default; }
.dsh-kdbx-panel .dsh-kdbx-btn svg { flex: none; opacity: .82; }
.dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 30px; padding: 0 10px; gap: 5px; border-radius: 8px; font-size: 12px; }
.dsh-kdbx-panel .dsh-kdbx-btn-primary {
  border-color: var(--dsw-alias-button-primary-fill, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-button-primary-fill, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff); box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-btn-primary:hover:not(:disabled) {
  border-color: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dsh-kdbx-panel .dsh-kdbx-btn-primary svg { opacity: 1; }
.dsh-kdbx-panel .dsh-kdbx-btn-accent {
  border-color: var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-btn-accent:hover:not(:disabled) {
  border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong));
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-btn-danger {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, transparent);
  background: transparent; color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-btn-danger:hover:not(:disabled) {
  border-color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
  color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-icon-btn {
  width: 32px; height: 32px; flex: none; padding: 0;
  display: inline-flex; align-items: center; justify-content: center;
  border: 0; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer;
  transition: background .15s ease, color .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-icon-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-input {
  width: 100%; min-width: 0; min-height: 36px; padding: 7px 11px;
  border: 1px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary);
  outline: none; font-size: 13.5px;
  transition: border-color .15s ease, box-shadow .15s ease, background .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-input::placeholder { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); opacity: .8; }
.dsh-kdbx-panel .dsh-kdbx-input:hover:not(:disabled) { border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)); }
.dsh-kdbx-panel .dsh-kdbx-input:focus {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsh-kdbx-accent) 12%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-input:disabled { opacity: .55; }
.dsh-kdbx-panel .dsh-kdbx-field { gap: 6px; }
.dsh-kdbx-panel .dsh-kdbx-field-label { font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.dsh-kdbx-panel .dsh-kdbx-field-hint,
.dsh-kdbx-panel .dsh-kdbx-muted { font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-panel .dsh-kdbx-inline-error {
  padding: 9px 11px; border-radius: 9px; font-size: 12.5px; line-height: 1.55;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

/* Cards, banners, empty states, modals */
.dsh-kdbx-panel .dsh-kdbx-file-card,
.dsh-kdbx-panel .dsh-kdbx-advanced,
.dsh-kdbx-panel .dsh-kdbx-totp,
.dsh-kdbx-panel .dsh-kdbx-generator-result,
.dsh-kdbx-panel .dsh-kdbx-settings-section {
  border: 1px solid transparent; border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-warning-block { border-radius: 12px; box-shadow: none; }
.dsh-kdbx-panel .dsh-kdbx-file-card { padding: 10px 12px; }
.dsh-kdbx-panel .dsh-kdbx-file-card[data-prominent="true"] {
  border-color: transparent; background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-panel .dsh-kdbx-file-icon {
  width: 34px; height: 34px; border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-file-choose {
  min-height: 44px; padding: 10px 12px; border-radius: 10px;
  border: 1px dashed var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-file-choose:hover:not(:disabled) {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-panel .dsh-kdbx-file-choose-prominent { min-height: 60px; flex-direction: row; gap: 9px; font-size: 13px; }
.dsh-kdbx-panel .dsh-kdbx-file-choose-prominent svg { width: 19px; height: 19px; }
.dsh-kdbx-panel .dsh-kdbx-banner {
  margin: 10px 20px 0; padding: 8px 12px; border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
}
.dsh-kdbx-panel .dsh-kdbx-banner-error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 25%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-empty { gap: 10px; padding: 32px 24px; }
.dsh-kdbx-panel .dsh-kdbx-empty-icon {
  width: 46px; height: 46px; border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  color: var(--dsw-alias-label-secondary);
  box-shadow: none; border: 0;
}
.dsh-kdbx-panel .dsh-kdbx-empty-title { font-size: 15px; font-weight: 600; }
.dsh-kdbx-panel .dsh-kdbx-empty-hint { font-size: 12.5px; max-width: 320px; line-height: 1.6; }
.dsh-kdbx-panel .dsh-kdbx-toast { border-radius: 10px; font-size: 12.5px; }
.dsh-kdbx-panel .dsh-kdbx-modal {
  border-radius: 14px; border: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  box-shadow: 0 12px 32px rgba(0, 0, 0, .18);
}
.dsh-kdbx-panel .dsh-kdbx-modal-layer {
  background: rgba(0, 0, 0, .32);
  backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px);
}
.dsh-kdbx-panel .dsh-kdbx-modal-header { padding: 16px 20px; border-bottom: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border)); }
.dsh-kdbx-panel .dsh-kdbx-modal-title { font-size: 16px; font-weight: 650; }
.dsh-kdbx-panel .dsh-kdbx-modal-body { padding: 18px 20px; gap: 14px; }
.dsh-kdbx-panel .dsh-kdbx-modal-footer { padding: 12px 20px; background: transparent; }

/* Two-column shell */
.dsh-kdbx-panel .dsh-kdbx-app {
  flex: 1; min-width: 0; min-height: 0; display: grid;
  grid-template-columns: 220px 300px minmax(0, 1fr); overflow: hidden;
  background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-panel .dsh-kdbx-sidebar {
  display: flex; flex-direction: column; min-width: 0; min-height: 0; overflow: hidden;
  background: var(--dsw-alias-bg-base);
  border-right: 1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)));
}
.dsh-kdbx-panel .dsh-kdbx-main {
  display: flex; flex-direction: column; min-width: 0; min-height: 0; overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

/* Left sidebar: file switcher */
.dsh-kdbx-panel .dsh-kdbx-filebar {
  flex: none; display: flex; flex-direction: column; gap: 8px;
  padding: 12px 10px 10px;
  border-bottom: .5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l1, var(--dsh-kdbx-border)));
}
.dsh-kdbx-panel .dsh-kdbx-filebar-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-kdbx-panel .dsh-kdbx-filebar-titlewrap {
  min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 1px;
}
.dsh-kdbx-panel .dsh-kdbx-filebar-title {
  font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-panel .dsh-kdbx-filebar-logo {
  width: 28px; height: 28px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 7px; color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
}
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-vault-select {
  width: 100%; min-width: 0; height: 36px; padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  border-radius: 9px; background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; font-weight: 600;
  line-height: 1.3; cursor: pointer; text-overflow: ellipsis;
  transition: background .15s ease, border-color .15s ease, box-shadow .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-vault-select:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
}
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-vault-select:focus {
  outline: none; border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsh-kdbx-accent) 12%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-filebar-sub {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  direction: ltr; text-align: left;
}
.dsh-kdbx-panel .dsh-kdbx-filebar-actions { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.dsh-kdbx-panel .dsh-kdbx-filebar-actions .dsh-kdbx-btn-small {
  min-height: 26px; padding: 0 6px; border-color: transparent; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-secondary); font-size: 11.5px;
}
.dsh-kdbx-panel .dsh-kdbx-filebar-actions .dsh-kdbx-btn-small:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-filebar-actions .dsh-kdbx-filebar-discover {
  border: 1px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-filebar-actions .dsh-kdbx-filebar-discover:hover:not(:disabled) {
  border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong));
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-workspace-empty,
.dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-workspace-restore { align-self: flex-start; }
.dsh-kdbx-panel .dsh-kdbx-workspace-empty { font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-panel .dsh-kdbx-workspace-restore {
  padding: 0; border: 0; background: transparent; color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  font: inherit; font-size: 12px; cursor: pointer;
}
.dsh-kdbx-panel .dsh-kdbx-workspace-restore:hover { text-decoration: underline; }

/* Sidebar: locked file list */
.dsh-kdbx-panel .dsh-kdbx-filelist {
  flex: 1; min-height: 0; overflow: auto; padding: 8px 6px 12px;
  display: flex; flex-direction: column; gap: 1px;
}

.dsh-kdbx-panel .dsh-kdbx-filelist-head {
  display: flex; align-items: center; gap: 6px; padding: 4px 8px 8px;
  font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-filelist-head svg { color: var(--dsw-alias-label-tertiary); }
.dsh-kdbx-panel .dsh-kdbx-filelist-empty {
  display: flex; flex-direction: column; align-items: flex-start; gap: 8px;
  padding: 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-panel .dsh-kdbx-file-rowwrap { display: flex; align-items: center; gap: 2px; border-radius: 6px; }
.dsh-kdbx-panel .dsh-kdbx-file-rowwrap:hover {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
}
.dsh-kdbx-panel .dsh-kdbx-file-rowwrap[data-current="true"] { background: var(--dsh-kdbx-accent-soft); }
.dsh-kdbx-panel .dsh-kdbx-file-row {
  flex: 1; min-width: 0; height: 32px; display: flex; align-items: center; gap: 6px;
  padding: 0 6px; border: 0; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px;
  text-align: left; cursor: pointer;
}
.dsh-kdbx-panel .dsh-kdbx-file-row svg { flex: none; color: var(--dsw-alias-label-tertiary); }
.dsh-kdbx-panel .dsh-kdbx-file-rowwrap[data-current="true"] .dsh-kdbx-file-row svg { color: var(--dsh-kdbx-accent); }
.dsh-kdbx-panel .dsh-kdbx-file-row-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-panel .dsh-kdbx-file-row-remove {
  width: 24px; height: 30px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  padding: 0; border: 0; border-radius: 5px; background: transparent;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); cursor: pointer;
}
.dsh-kdbx-panel .dsh-kdbx-file-row-remove:hover {
  color: var(--dsw-alias-state-error-primary);
  background: var(--dsw-alias-interactive-bg-hover-danger, var(--dsw-alias-interactive-bg-hover));
}

/* Sidebar: entry list */
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-listpane {
  flex: 1; min-height: 0; border-right: 0; background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-head { padding: 10px 6px 8px; gap: 6px; }
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-scroll { padding: 4px 6px 12px; }
.dsh-kdbx-panel .dsh-kdbx-mobile-groups {
  display: block;
  min-height: 32px; padding: 5px 8px;
  border: .5px solid var(--dsw-alias-border-l4, var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)));
  border-radius: 6px; background: transparent;
  font-size: 12.5px;
}
.dsh-kdbx-panel .dsh-kdbx-mobile-groups:hover { border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)); }
.dsh-kdbx-panel .dsh-kdbx-search {
  min-height: 32px; padding: 5px 8px 5px 28px; border-radius: 6px;
  border: .5px solid var(--dsw-alias-border-l4, var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)));
  background: transparent; font-size: 12.5px;
}
.dsh-kdbx-panel .dsh-kdbx-search:hover { border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong)); }
.dsh-kdbx-panel .dsh-kdbx-search:focus {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: transparent; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-list-meta { min-height: 26px; }
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-actions .dsh-kdbx-btn {
  min-height: 26px; padding: 0 6px; border-color: transparent; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-secondary); font-size: 11.5px;
}
.dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-actions .dsh-kdbx-btn:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-entry-row {
  width: 100%; display: flex; align-items: center; gap: 8px;
  padding: 6px; margin: 0;
  border: 1px solid transparent; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-primary); text-align: left; cursor: pointer;
  transition: background .14s ease, border-color .14s ease;
}
.dsh-kdbx-panel .dsh-kdbx-entry-row:hover {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
}
.dsh-kdbx-panel .dsh-kdbx-entry-row[data-selected="true"] {
  border-color: transparent;
  background: var(--dsh-kdbx-accent-soft); box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-entry-avatar {
  width: 30px; height: 30px; flex: none; border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  border: 0;
  color: var(--dsw-alias-label-secondary); font-size: 12.5px; font-weight: 600;
}
.dsh-kdbx-panel .dsh-kdbx-entry-row[data-selected="true"] .dsh-kdbx-entry-avatar {
  background: color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
  border-color: transparent; color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-panel .dsh-kdbx-entry-main { gap: 2px; }
.dsh-kdbx-panel .dsh-kdbx-entry-title { font-size: 13px; font-weight: 500; }
.dsh-kdbx-panel .dsh-kdbx-entry-sub { font-size: 11.5px; }

/* Right pane */
.dsh-kdbx-panel .dsh-kdbx-mainbar {
  flex: none; display: flex; align-items: center; justify-content: space-between; gap: 14px;
  padding: 12px 40px; border-bottom: .5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l1, var(--dsh-kdbx-border)));
  background: var(--dsw-alias-bg-base); flex-wrap: wrap;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-info { min-width: 0; flex: 1 1 180px; display: flex; flex-direction: column; gap: 1px; }
.dsh-kdbx-panel .dsh-kdbx-mainbar-title {
  display: flex; align-items: center; gap: 7px; min-width: 0;
  font-size: 14px; font-weight: 650; letter-spacing: -.005em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-title > span:first-child { overflow: hidden; text-overflow: ellipsis; }
.dsh-kdbx-panel .dsh-kdbx-mainbar-path {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; text-align: left;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-tools { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions {
  display: flex; align-items: center; gap: 6px; padding-left: 10px;
  border-left: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn {
  min-height: 32px; padding: 0 10px; border-radius: 8px; font-size: 12px;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn-small {
  min-height: 32px; padding: 0 11px; border-radius: 8px; font-size: 12px;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-tools .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent) {
  border-color: transparent; background: transparent; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-tools .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent):hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-mainbar-add {
  border-color: color-mix(in srgb, var(--dsh-kdbx-accent) 45%, transparent);
  background: var(--dsh-kdbx-accent-soft); color: var(--dsh-kdbx-accent); font-weight: 600;
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-mainbar-add:hover:not(:disabled) {
  border-color: var(--dsh-kdbx-accent);
  background: var(--dsh-kdbx-accent-soft-hover); color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions .dsh-kdbx-btn-danger {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent);
  background: transparent; color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions .dsh-kdbx-btn-danger:hover:not(:disabled) {
  border-color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
  color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-main > .dsh-kdbx-banner { margin: 10px 40px 0; }

/* Right pane: detail & editor */
.dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-detail { flex: 1; min-height: 0; background: transparent; }
.dsh-kdbx-panel .dsh-kdbx-detail-top {
  padding: 20px 40px 12px; border-bottom: .5px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-detail-title { font-size: 18px; font-weight: 650; letter-spacing: -.01em; }
.dsh-kdbx-panel .dsh-kdbx-detail-scroll { padding: 20px 40px 32px; gap: 14px; }
.dsh-kdbx-panel .dsh-kdbx-detail-footer {
  padding: 12px 40px; border-top: .5px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-detail-footer-left { gap: 8px; }
.dsh-kdbx-panel .dsh-kdbx-section { gap: 10px; padding-top: 16px; }
.dsh-kdbx-panel .dsh-kdbx-section-title {
  font-size: 12px; font-weight: 600; letter-spacing: 0; text-transform: none;
  color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-advanced { padding: 12px 14px; gap: 12px; }
.dsh-kdbx-panel .dsh-kdbx-totp { padding: 14px 16px; gap: 10px; }
.dsh-kdbx-panel .dsh-kdbx-settings-section { padding: 16px; gap: 12px; }
.dsh-kdbx-panel .dsh-kdbx-kv > div { padding: 8px 0; }

/* Unlock panel */
.dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-unlock {
  flex: 1; min-height: 0; overflow-y: auto; padding: 24px 40px 40px;
  align-items: flex-start; justify-content: flex-start; background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-inner {
  width: 100%; max-width: 560px; margin: 0;
  padding: 0; display: flex; flex-direction: column; gap: 16px;
  border: 0; border-radius: 0; background: transparent;
  box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-head { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dsh-kdbx-panel .dsh-kdbx-unlock-head strong {
  font-size: 20px; font-weight: 650; letter-spacing: -.01em; line-height: 1.3;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-head span {
  font-size: 12.5px; color: var(--dsw-alias-label-secondary, var(--dsw-alias-label-tertiary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: ltr; text-align: left;
}
.dsh-kdbx-panel .dsh-kdbx-tabs {
  display: flex; align-self: stretch; width: 100%; gap: 2px; padding: 3px;
  border: 0; border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
}
.dsh-kdbx-panel .dsh-kdbx-tab {
  flex: 1; border: 0; border-radius: 8px; padding: 7px 12px; background: transparent;
  color: var(--dsw-alias-label-secondary); font-size: 13px; font-weight: 500;
}
.dsh-kdbx-panel .dsh-kdbx-tab:hover { color: var(--dsw-alias-label-primary); }
.dsh-kdbx-panel .dsh-kdbx-tab-active {
  background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-primary);
  font-weight: 600; box-shadow: 0 1px 2px rgba(0, 0, 0, .08);
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form { gap: 12px; }
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-btn-primary {
  min-height: 40px; border-radius: 9px; font-size: 13.5px; font-weight: 600;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-note { padding-top: 12px; font-size: 12px; }
.dsh-kdbx-panel .dsh-kdbx-unlock-inner .dsh-kdbx-file-card {
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  border-color: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-inner .dsh-kdbx-file-icon {
  background: var(--dsw-alias-bg-layer-1, #fff);
}
.dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn:disabled { opacity: .45; }

@media (max-width: 1100px) {
  .dsh-kdbx-panel .dsh-kdbx-app { grid-template-columns: 200px 260px minmax(0, 1fr); }
}
@media (max-width: 900px) {
  .dsh-kdbx-panel .dsh-kdbx-app { display: flex; flex-direction: column; }
  .dsh-kdbx-panel .dsh-kdbx-sidebar { border-right: 0; }
  .dsh-kdbx-panel .dsh-kdbx-app:not(.dsh-kdbx-locked) .dsh-kdbx-main { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app:not(.dsh-kdbx-locked) .dsh-kdbx-filesidebar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-has-detail .dsh-kdbx-main,
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-show-group-detail .dsh-kdbx-main { display: flex; flex: 1; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-has-detail .dsh-kdbx-sidebar,
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-show-group-detail .dsh-kdbx-sidebar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-locked .dsh-kdbx-entrysidebar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-locked .dsh-kdbx-filesidebar {
    flex: none; max-height: 42%;
    border-bottom: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  }
  .dsh-kdbx-panel .dsh-kdbx-mainbar { padding: 10px 16px; gap: 8px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions { width: 100%; justify-content: flex-start; gap: 8px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions { padding-left: 0; border-left: 0; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-unlock { padding: 18px 16px 28px; }
  .dsh-kdbx-panel .dsh-kdbx-unlock-inner { padding: 0; }
  .dsh-kdbx-panel .dsh-kdbx-detail-top { padding: 14px 16px 10px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-scroll { padding: 14px 16px 22px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-footer { padding: 10px 16px; }
  .dsh-kdbx-panel .dsh-kdbx-main > .dsh-kdbx-banner { margin: 10px 16px 0; }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea,
  .dsh-kdbx-panel .dsh-kdbx-input, .dsh-kdbx-panel .dsh-kdbx-vault-select,
  .dsh-kdbx-panel .dsh-kdbx-search { font-size: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-filebar .dsh-kdbx-vault-select { height: 38px; font-size: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-btn { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 32px; }
  .dsh-kdbx-panel .dsh-kdbx-icon-btn { width: 36px; height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-input { min-height: 40px; }
}

/* dsh-files style global header */
.dsh-kdbx-panel .dsh-kdbx-globalbar {
  flex: none; height: 52px; box-sizing: border-box;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 0 16px;
  border-bottom: .5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)));
  background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-panel .dsh-kdbx-global-heading {
  display: flex; align-items: center; gap: 8px; min-width: 0;
}
.dsh-kdbx-panel .dsh-kdbx-global-icon {
  width: 28px; height: 28px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
}
.dsh-kdbx-panel .dsh-kdbx-global-title {
  display: flex; align-items: center; height: 36px;
  font-size: 16px; font-weight: 500; line-height: 24px;
  color: var(--dsw-alias-label-primary); white-space: nowrap;
}
.dsh-kdbx-panel .dsh-kdbx-global-actions {
  display: flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end;
}
.dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small {
  min-height: 28px; padding: 0 8px; border: 0; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-secondary); font-size: 12px;
}
.dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-global-newvault {
  color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent)); font-weight: 500;
}
.dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-global-newvault:hover:not(:disabled) {
  background: var(--dsh-kdbx-accent-soft);
  color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
}
.dsh-kdbx-panel .dsh-kdbx-sidebar-head {
  flex: none; display: flex; flex-direction: column; gap: 2px;
  padding: 12px 10px 8px;
}
.dsh-kdbx-panel .dsh-kdbx-sidebar-head-title {
  font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-panel .dsh-kdbx-sidebar-head-path {
  font-size: 11.5px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; text-align: left;
}
@media (max-width: 900px) {
  .dsh-kdbx-panel .dsh-kdbx-globalbar {
    height: auto; min-height: 52px; padding: 6px 12px; flex-wrap: wrap;
  }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small { min-height: 32px; }
}

/* Mobile layout */
@media (max-width: 900px) {
  .dsh-kdbx-panel .dsh-kdbx-globalbar {
    height: auto; min-height: 52px; padding: 8px 12px; gap: 4px 8px; flex-wrap: wrap;
  }
  .dsh-kdbx-panel .dsh-kdbx-global-actions {
    flex: 1 1 100%; justify-content: flex-start; flex-wrap: nowrap;
    overflow-x: auto; overflow-y: hidden; scrollbar-width: none; padding-bottom: 2px;
  }
  .dsh-kdbx-panel .dsh-kdbx-global-actions::-webkit-scrollbar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small {
    flex: none; min-height: 34px; white-space: nowrap;
  }
  .dsh-kdbx-panel .dsh-kdbx-app { display: flex; flex-direction: column; min-height: 0; }
  .dsh-kdbx-panel .dsh-kdbx-sidebar { border-right: 0; }
  .dsh-kdbx-panel .dsh-kdbx-app:not(.dsh-kdbx-locked) .dsh-kdbx-main { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-has-detail .dsh-kdbx-main,
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-show-group-detail .dsh-kdbx-main { display: flex; flex: 1; min-height: 0; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-has-detail .dsh-kdbx-sidebar,
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-show-group-detail .dsh-kdbx-sidebar { display: none; }

  /* Files become a horizontal strip above the entries/content. */
  .dsh-kdbx-panel .dsh-kdbx-app:not(.dsh-kdbx-locked) .dsh-kdbx-filesidebar {
    display: flex; flex: none; max-height: none;
    border-bottom: .5px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-locked .dsh-kdbx-entrysidebar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-app.dsh-kdbx-locked .dsh-kdbx-filesidebar {
    display: flex; flex: none; max-height: none;
    border-bottom: .5px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-sidebar-head {
    padding: 10px 12px 4px;
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-sidebar-head-path { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-filelist {
    flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px;
    max-height: none; overflow-x: auto; overflow-y: hidden;
    padding: 6px 12px 10px; scrollbar-width: none;
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-filelist::-webkit-scrollbar { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-rowwrap {
    flex: none; max-width: 200px;
    background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-rowwrap[data-current="true"] {
    background: var(--dsh-kdbx-accent-soft);
  }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row { height: 36px; padding: 0 10px; font-size: 13.5px; }
  .dsh-kdbx-panel .dsh-kdbx-file-row-remove { width: 32px; height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-filelist-empty {
    flex-direction: row; align-items: center; padding: 4px 0; white-space: nowrap;
  }

  /* Entries column fills the remaining height. */
  .dsh-kdbx-panel .dsh-kdbx-entrysidebar { flex: 1; min-height: 0; }
  .dsh-kdbx-panel .dsh-kdbx-sidebar .dsh-kdbx-list-head { padding: 10px 12px 8px; gap: 8px; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-groups,
  .dsh-kdbx-panel .dsh-kdbx-search { min-height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-back {
    display: inline-flex; align-self: flex-start; min-height: 36px; margin-bottom: 2px;
  }
  .dsh-kdbx-panel .dsh-kdbx-entry-row {
    padding: 9px 8px; min-height: 48px;
  }
  .dsh-kdbx-panel .dsh-kdbx-entry-avatar { width: 32px; height: 32px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-title { font-size: 13.5px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-sub { font-size: 12px; }

  /* Main area becomes the full-screen content when an entry is open. */
  .dsh-kdbx-panel .dsh-kdbx-main { flex: 1; min-height: 0; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar { padding: 10px 12px; gap: 8px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-title { font-size: 14px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions { width: 100%; justify-content: flex-start; gap: 6px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-entry-actions { padding-left: 0; border-left: 0; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-unlock { padding: 16px 12px 28px; }
  .dsh-kdbx-panel .dsh-kdbx-unlock-inner { max-width: 560px; padding: 0; }
  .dsh-kdbx-panel .dsh-kdbx-unlock-head strong { font-size: 19px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-top { padding: 14px 14px 10px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-scroll { padding: 14px 14px 24px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-footer { padding: 10px 14px; }
  .dsh-kdbx-panel .dsh-kdbx-main > .dsh-kdbx-banner { margin: 10px 12px 0; }
  .dsh-kdbx-panel .dsh-kdbx-btn,
  .dsh-kdbx-panel .dsh-kdbx-file-row,
  .dsh-kdbx-panel .dsh-kdbx-entry-row { touch-action: manipulation; }
}

@media (max-width: 600px) {
  .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea,
  .dsh-kdbx-panel .dsh-kdbx-input, .dsh-kdbx-panel .dsh-kdbx-vault-select,
  .dsh-kdbx-panel .dsh-kdbx-search { font-size: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-btn { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-icon-btn { width: 36px; height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-input,
  .dsh-kdbx-panel .dsh-kdbx-mobile-groups,
  .dsh-kdbx-panel .dsh-kdbx-search { min-height: 40px; }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small { min-height: 36px; }
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn { min-height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-main .dsh-kdbx-unlock { padding: 14px 12px 24px; }
  .dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-btn-primary { min-height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row { height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row-remove { height: 38px; width: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-row { padding: 10px 8px; }
  .dsh-kdbx-panel .dsh-kdbx-list-actions .dsh-kdbx-btn { min-height: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-footer .dsh-kdbx-btn { min-height: 38px; }
}
`;var{useCallback:Te,useEffect:Ne,useMemo:ia,useRef:Ve,useState:F}=n,Ha="dshKdbx";function Wa(e){let{unlocked:s,created:t,...r}=K(e);return r}function Nt(){let[e,s]=F(()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 900px)").matches);return Ne(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let t=window.matchMedia("(max-width: 900px)"),r=()=>s(t.matches);return t.addEventListener?.("change",r),()=>t.removeEventListener?.("change",r)},[]),e}function ua(e){let s=String(e||""),t=Math.max(s.lastIndexOf("/"),s.lastIndexOf("\\"));return t>=0?s.slice(t+1):s}function Ct(e,s){return!s||!Array.isArray(e)?null:e.find(t=>t&&(s.hostPath?t.path===s.hostPath:t.fileName===s.fileName&&(t.name||"")===(s.name||"")))||null}async function St(e,s){let t=null,r=!1;if(e.handle){let d=await ps(e.handle);d?t={fileName:d.file.name||e.fileName,file:d.file,handle:d.handle,recentId:e.id}:(r=!0,await vs(e.id).catch(()=>{}))}if(!t){let d=await _e({description:s("local.kdbxDescription"),extensions:[".kdbx"],writable:!0});if(!d)return{picked:null,handleCleared:r};t=d.fileName===e.fileName?{...d,recentId:e.id}:d}return{picked:t,handleCleared:r}}function Ft({tt:e,config:s,initialError:t,initialLocalFile:r,initialHostTarget:d,createMode:x=!1,onOpened:u}){let y=x?"create":"unlock",[v,b]=F(r||null),[f,m]=F(d||null),[k,w]=F(""),[S,l]=F(""),[C,ne]=F(""),[g,L]=F(null),[Q,ee]=F(!1),[T,X]=F(!1),[A,U]=F(t||""),[he,le]=F(!1),ye=Ve(null),ie=s&&s.vaultDir||"~/.dsh/kdbx-vaults";Ne(()=>{t&&U(t)},[t]),Ne(()=>{r&&(b(r),m(null),L(null),ee(!1),w(""),l(""))},[r]),Ne(()=>{d&&(b(null),m(d),L(null),ee(!1),w(""),l(""))},[d]),Ne(()=>{(v||f)&&y==="unlock"&&ye.current?.focus()},[v,f,y]);function He(V){ee(V),V&&L(null)}function H(){return`${C.trim().replace(/\.kdbx$/i,"").replace(/[\\/:*?"<>|\0]/g,"").trim()||"vault"}.kdbx`}function z(){return`${H().replace(/\.kdbx$/i,"")||"vault"}.key`}async function $(){if(!he){le(!0),U("");try{let V=await _e({description:e("local.keyFileDescription")});if(!V)return;if(V.file.size>1024*1024){U(e("errors.keyfile"));return}L(V)}catch(V){U(I(e,V))}finally{le(!1)}}}async function Ce(V){if(V.preventDefault(),U(""),y==="unlock"){if(!v&&!f){U(e("files.chooseHint"));return}if(!k&&!g&&!(f&&f.keyFile)){U(e("errors.noCredentials"));return}}else{if(k!==S){U(e("panel.mismatch"));return}if(!k&&!g&&!Q){U(e("panel.strongPassword"));return}}if(g&&g.file.size>1024*1024){U(e("errors.keyfile"));return}X(!0);try{if(y==="unlock"){if(f){let Re=g?await Ie(g.file):void 0,Se=await E("unlock",{path:f.path,password:k,keyFile:g?void 0:f.keyFile||void 0,keyFileBase64:Re}),fe=Wa(Se);oa(fe.id),await Da({id:f.recentId,fileName:fe.fileName||f.fileName,name:fe.name||"",size:fe.fileSize??null,handle:null,hostPath:fe.path||f.path,hostKeyFile:fe.keyFile?.path||(g?null:f.keyFile)||null}).catch(()=>{}),w(""),l(""),u(fe);return}let me=await Ie(v.file),re=g?await Ie(g.file):void 0,Pe=await E("openUploaded",{fileName:v.fileName,dataBase64:me,password:k,keyFileBase64:re}),ue=Wa(Pe);Oa(ue.id,{fileName:v.fileName,handle:v.handle||null}),Ke(ue.id,{needsDownload:!1,lastError:null}),await Da({id:v.recentId,fileName:v.fileName||v.file.name,name:ue.name||"",size:v.file.size,handle:v.handle||null}).catch(()=>{}),w(""),l(""),u(ue);return}let ve=H(),ge=!Q&&g?await Ie(g.file):void 0,se=await E("createUploaded",{fileName:ve,name:C.trim()||void 0,password:k,keyFileBase64:ge,generateKeyFile:Q}),xe=Wa(se);oa(xe.id),await Da({fileName:xe.fileName||ve,name:xe.name||C.trim()||"",size:xe.fileSize??null,handle:null,hostPath:xe.path,hostKeyFile:xe.keyFile?.path||null}).catch(()=>{}),w(""),l(""),u(xe)}catch(ve){U(I(e,ve))}finally{X(!1)}}let G=y==="create"?e("panel.createTitle"):f?f.fileName||ua(f.path):v?v.fileName:e("panel.unlockTitle"),ze=y==="create"?e("panel.saveFileHintHost",{dir:ie}):f?f.path:e(v?"local.deviceFile":"files.chooseHint");return n.createElement("div",{className:"dsh-kdbx-unlock"},n.createElement("div",{className:"dsh-kdbx-unlock-inner"},n.createElement("div",{className:"dsh-kdbx-unlock-head"},n.createElement("strong",{title:G},G),n.createElement("span",{title:ze},ze)),A?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},A):null,n.createElement("form",{className:"dsh-kdbx-unlock-form",onSubmit:V=>{Ce(V)}},y==="create"?n.createElement(n.Fragment,null,n.createElement(Z,{label:e("panel.createName")},n.createElement("input",{className:"dsh-kdbx-input",value:C,placeholder:e("panel.createNamePlaceholder"),onChange:V=>ne(V.target.value),autoComplete:"off"})),n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.saveLocation")),n.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":"true"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"file",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,H()),n.createElement("span",{title:ie},ie))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.saveFileHintHost",{dir:ie})))):null,y==="create"||v||f?n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-form-grid"},n.createElement(Z,{label:e("common.password")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",ref:ye,value:k,placeholder:e("panel.passwordPlaceholder"),onChange:V=>w(V.target.value),autoComplete:y==="create"?"new-password":"current-password"})),y==="create"?n.createElement(Z,{label:e("panel.createConfirm")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",value:S,onChange:V=>l(V.target.value),autoComplete:"new-password"})):null),y==="create"?n.createElement("div",{className:"dsh-kdbx-check-grid"},n.createElement("label",{className:"dsh-kdbx-check"},n.createElement("input",{type:"checkbox",checked:Q,onChange:V=>He(V.target.checked)}),n.createElement("span",null,e("panel.generateKeyFile")))):null,y==="create"&&Q?n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"key",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,z()),n.createElement("span",{title:ie},ie))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):n.createElement(na,{tt:e,label:e("panel.keyFileChoice"),value:g?.fileName||(f?.keyFile?ua(f.keyFile):""),detail:g?e("local.deviceFile"):f?.keyFile||"",onChoose:()=>{$()},onClear:g||f?.keyFile?()=>{L(null),f?.keyFile&&m({...f,keyFile:null})}:void 0,chooseLabel:e("panel.chooseKeyFile"),hint:e(y==="create"?"panel.keyFileHintHost":"panel.keyFileHint"),disabled:he}),n.createElement("div",{className:"dsh-kdbx-field-hint"},ya(e,s)),n.createElement("div",{className:"dsh-kdbx-unlock-note"},e(y==="create"?"panel.securityNoteNew":f?"panel.securityNoteHost":"panel.securityNoteDevice")),n.createElement("button",{type:"submit",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:T||he},T?n.createElement(we,{label:e(y==="create"?"panel.creating":"panel.unlocking")}):n.createElement(n.Fragment,null,n.createElement(N,{name:y==="create"?"plus":"unlock",size:15})," ",e(y==="create"?"panel.create":"panel.unlock")))):n.createElement("div",{className:"dsh-kdbx-field-hint"},e("files.chooseHint")))))}function Dt({tt:e,vault:s,config:t,onVaultChange:r,onLocked:d,onQueueDownload:x,notify:u,draftGuardRef:y,sidebarHeader:v}){let b=s.id,[f,m]=F(null),[k,w]=F([]),[S,l]=F([]),[C,ne]=F(0),[g,L]=F("all"),[Q,ee]=F(""),[T,X]=F(""),[A,U]=F(null),[he,le]=F(!1),[ye,ie]=F(!1),[He,H]=F(!0),[z,$]=F(!1),[Ce,G]=F(null),[ze,V]=F(()=>new Set),[ve,ge]=F(!1),[se,xe]=F(""),[me,re]=F(""),[Pe,ue]=F(!1),[Re,Se]=F(!1),[fe,Fe]=F(null),[J,ae]=F(!1),[Me,ce]=F(!1),Le=Nt(),Xe=Ve(Le),Ue=Ve(0),i=Ve(null),D=Ve(null),h=Ve(null),[M,de]=ba(e),De=Ve(Date.now()),be=wa(b),te=Te(p=>{let B=p&&typeof p=="object"?p.code:void 0;if(B==="vault-locked"){oa(b),d(I(e,p));return}if(B==="group-not-found"){L("all"),ee(""),X(""),ce(!1),U(null),G(null);return}G({message:I(e,p),code:B||""}),E("info",{vault:b}).then(Y=>r(K(Y))).catch(()=>{})},[e,d,r,b]),W=Te(async()=>{try{let p=K(await E("tree",{vault:b}));m(p.tree),w(p.groups||[]),p.vault&&r(p.vault)}catch(p){te(p)}finally{H(!1)}},[b,r,te]),_=Te(async(p,B)=>{let Y=++Ue.current;ie(!0);try{let qe=K(await E("list",{vault:b,groupId:p,query:B,limit:500}));if(Y!==Ue.current)return;l(qe.entries||[]),ne(qe.total||0)}catch(qe){Y===Ue.current&&te(qe)}finally{Y===Ue.current&&ie(!1)}},[b,te]);Ne(()=>{W()},[W]),Ne(()=>{if(!Q.trim()){X("");return}let p=setTimeout(()=>X(Q.trim()),250);return()=>clearTimeout(p)},[Q]),Ne(()=>{_(g,T)},[_,g,T]),Ne(()=>{let p=["pointerdown","keydown","wheel","touchstart","input"],B=()=>{De.current=Date.now(),E("touch",{vault:b}).catch(We=>{We&&We.code==="vault-locked"&&te(We)})},Y=()=>{Date.now()-De.current<15e3||B()};for(let We of p)window.addEventListener(We,Y,{passive:!0});J&&B();let qe=J?setInterval(()=>{B()},15e3):null;return()=>{for(let We of p)window.removeEventListener(We,Y);qe&&clearInterval(qe)}},[b,te,J]),Ne(()=>{if(!J)return;let p=B=>{B.preventDefault(),B.returnValue=""};return window.addEventListener("beforeunload",p),()=>window.removeEventListener("beforeunload",p)},[J]);let oe=ia(()=>g==="all"?null:k.find(p=>p.id===g)||null,[k,g]),$e=ia(()=>k.find(p=>p.isRoot)?.id||"",[k]),Je=ia(()=>k.find(p=>p.isRecycleBin)?.id||"",[k]),Oe=ia(()=>g==="all"?null:Ka(f,g),[f,g]),c=!!(Je&&g===Je),R=!!(s.recycleBinEnabled&&Je);Ne(()=>{Le&&!Xe.current&&Oe&&!A&&ce(!0),Xe.current=Le},[Le,Oe,A]);async function O(){return J?await M({title:e("entry.unsavedSwitchTitle"),message:e("entry.unsavedSwitch"),confirmLabel:e("common.discard"),danger:!0}):!0}Ne(()=>{if(y)return y.current={confirmDiscard:O},()=>{y.current&&(y.current=null)}});async function pe(p){p!==g&&await O()&&(L(p),ce(!1),U(null),ee(""),X(""))}function q(p){V(B=>{let Y=new Set(B);return Y.has(p)?Y.delete(p):Y.add(p),Y})}async function Ae(p){if(!(A&&A.id===p)&&await O()){ae(!1),ce(!1),le(!0),G(null);try{let B=K(await E("get",{vault:b,entryId:p}));U(B)}catch(B){te(B)}finally{le(!1)}}}function Ee(p,B){ae(!1),ce(!1),U(p),G(null),B&&r(B),W(),_(g,T)}function Ze(p){ae(!1),ce(!1),U(null),G(null),p&&r(p),W(),_(g,T)}function ra(p){G(null),p&&r(p),W(),_(g,T)}function Bs(p,B){G(null),ce(!1),p&&r(p),B===g?(L("all"),ee(""),X(""),U(null),_("all","")):_(g,T),W()}function Ks(){U(null),ae(!1),ce(!1),L("all"),ee(""),X(""),G(null),_("all","")}async function _a(p=!1){$(!0),G(null);try{let B=await ke(b,{force:p}),Y=je(b);r(B),W(),_(g,T),u(e(Y&&Y.needsDownload?"toolbar.savedHostOnlyToast":"toolbar.savedToast"))}catch(B){te(B)}finally{$(!1)}}async function za(){if(!z){$(!0),G(null);try{if(!await Ya())return;let p=await hs(b);p&&p.info&&r(p.info),W(),_(g,T),u(e("toolbar.deviceSavedToast"))}catch(p){te(p)}finally{$(!1)}}}async function Ms(){if(!z){$(!0),G(null);try{if(!await Ya())return;let p=await xs(b);p&&p.info&&r(p.info),u(e("toolbar.downloadedToast",{name:p.fileName}))}catch(p){te(p)}finally{$(!1)}}}async function Ya(){return A&&i.current?!!await i.current():!A&&Oe&&h.current&&J?!!await h.current():!0}async function Ls(){if(!z){if(A&&i.current){await i.current();return}if(!A&&Oe&&h.current&&J){await h.current();return}await _a(!1)}}async function Us(){let p=J;p&&!await O()||(p&&(U(null),ae(!1),ce(!1),L("all"),ee(""),X("")),Se(!0))}async function Os(){await O()&&(U(null),ce(!1))}async function Is(){await O()&&ce(!1)}async function js(){if(!await O())return;let p=je(b);if(!(p&&p.needsDownload&&!await M({title:e("toolbar.lock"),message:e("toolbar.lockUnsavedToDeviceConfirm"),confirmLabel:e("toolbar.lockUnsavedToDeviceLabel"),danger:!0}))){$(!0);try{await E("lock",{vault:b}),oa(b),d()}catch(B){te(B),$(!1)}}}async function Gs(){if(await M({title:e("settings.reload"),message:e("settings.confirmReload"),confirmLabel:e("settings.reload"),danger:!0})){$(!0),G(null);try{let B=s.temporary||je(b)?await Ca(b,{force:!0}):K(await E("reload",{vault:b,force:!0}));if(!B)return;U(null),r(B),W(),_(g,T),u(e("settings.reloadSuccess"))}catch(B){te(B)}finally{$(!1)}}}async function Vs(){if(!$e||z||!await O())return;let p=oe&&!oe.isRecycleBin?oe.id:$e;$(!0),G(null);try{let B=K(await E("createEntry",{vault:b,groupId:p,fields:{Title:e("list.newTitle")}})),Y=await ke(b);ce(!1),U(B),ee(""),X(""),g!==p&&L(p),r(Y),W(),_(g==="all"?"all":p,""),u(e("entry.createSuccess"))}catch(B){te(B)}finally{$(!1)}}async function Ja(){if(!$e||Pe)return;let p=se.trim();if(!p){re(e("group.nameRequired"));return}let B=oe&&!oe.isRecycleBin?oe.id:$e;ue(!0),re("");try{let Y=K(await E("createGroup",{vault:b,parentId:B,name:p})),qe=await ke(b),We=new Set(k.map(Ea=>Ea.id)),Ra=(Y.groups||[]).find(Ea=>!We.has(Ea.id));m(Y.tree),w(Y.groups||[]),r(qe),ge(!1),xe(""),re(""),ce(!1),U(null),ee(""),X(""),Ra&&(L(Ra.id),_(Ra.id,"")),W(),u(e("group.createSuccess",{name:p}))}catch(Y){Y&&Y.code==="vault-locked"||re(I(e,Y)),te(Y)}finally{ue(!1)}}async function Xs(){!$e||z||c||await O()&&(xe(""),re(""),ge(!0))}let $s=C>S.length?e("toolbar.filtered",{shown:S.length,total:C}):e("toolbar.entryCount",{count:C}),qs=e(T?"list.emptySearch":"list.empty"),Ws=e(T?"toolbar.search":"list.emptyHint"),Za=oe?e("toolbar.searchInGroup",{group:oe.isRecycleBin?e("tree.recycle"):oe.name||e("group.title")}):e("toolbar.search");return n.createElement("div",{className:`dsh-kdbx-app${A?" dsh-kdbx-has-detail":Me&&Oe?" dsh-kdbx-show-group-detail":""}`},n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},v),n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},n.createElement("section",{className:"dsh-kdbx-listpane","aria-label":e("panel.title")},n.createElement("div",{className:"dsh-kdbx-list-head"},n.createElement("select",{className:"dsh-kdbx-input dsh-kdbx-mobile-groups","aria-label":e("tree.selectGroup"),value:g,onChange:p=>{pe(p.target.value)}},n.createElement("option",{value:"all"},e("tree.all")),k.map(p=>n.createElement("option",{key:p.id,value:p.id},`${"\xA0".repeat(Math.max(0,(p.depth||0)*2))}${p.isRecycleBin?e("tree.recycle"):p.name||e("group.title")}`))),n.createElement("div",{className:"dsh-kdbx-search-wrap"},n.createElement("span",{className:"dsh-kdbx-search-icon"},n.createElement(N,{name:"search",size:15})),n.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-search",value:Q,placeholder:Za,"aria-label":Za,onChange:p=>ee(p.target.value),spellCheck:!1})),n.createElement("div",{className:"dsh-kdbx-list-meta"},n.createElement("span",{className:"dsh-kdbx-muted"},$s),n.createElement("div",{className:"dsh-kdbx-list-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:z||!$e||c,title:e("toolbar.newGroupHint"),onClick:()=>{Xs()}},n.createElement(N,{name:"folder",size:13})," ",e("toolbar.newGroup")),oe?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("group.edit"),onClick:()=>ce(!0)},n.createElement(N,{name:"settings",size:13})," ",e("group.edit")):null))),n.createElement("div",{className:"dsh-kdbx-list-scroll","aria-busy":ye},ye&&S.length===0?n.createElement(we,{label:e("list.loading")}):S.length===0?n.createElement(ta,{icon:T?"search":"file",title:qs,hint:Ws}):S.map(p=>{let B=ea(e,p),Y=ts(p,B);return n.createElement("button",{type:"button",className:"dsh-kdbx-entry-row",key:p.id,"data-selected":A&&A.id===p.id?"true":void 0,onClick:()=>{Ae(p.id)}},n.createElement("span",{className:"dsh-kdbx-entry-avatar","aria-hidden":"true"},(B||"?").trim().charAt(0).toUpperCase()||"?"),n.createElement("span",{className:"dsh-kdbx-entry-main"},n.createElement("span",{className:"dsh-kdbx-entry-title"},B),n.createElement("span",{className:"dsh-kdbx-entry-sub"},Y),p.expired||p.hasTotp||p.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-entry-badges"},p.expired?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-warn"},e("list.expired")):null,p.hasTotp?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-accent"},e("list.totp")):null,p.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-badge"},e("list.attachment",{count:p.attachmentCount})):null):null))})))),n.createElement("main",{className:"dsh-kdbx-main"},n.createElement("div",{className:"dsh-kdbx-mainbar"},n.createElement("div",{className:"dsh-kdbx-mainbar-info"},n.createElement("div",{className:"dsh-kdbx-mainbar-title",title:s.name||s.fileName},n.createElement("span",null,s.name||s.fileName||e("panel.title")),s.dirty||J?n.createElement("span",{className:"dsh-kdbx-status-dot"},e("toolbar.unsaved")):null,be&&be.needsDownload?n.createElement("span",{className:"dsh-kdbx-status-dot dsh-kdbx-status-dot-accent"},e("local.pending")):null),n.createElement("div",{className:"dsh-kdbx-mainbar-path",title:s.temporary?be?.fileName||s.fileName:s.path},s.temporary?`${be?.fileName||s.fileName||""} \xB7 ${be?.handle?e("local.deviceFile"):e("toolbar.browserCopy")}`:s.path)),n.createElement("div",{className:"dsh-kdbx-mainbar-actions"},n.createElement("div",{className:"dsh-kdbx-mainbar-tools"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:z||!s.dirty&&!J,title:s.temporary&&be&&!be.handle?e("toolbar.saveTempTitle"):e("toolbar.save"),onClick:()=>{Ls()}},z?n.createElement(we,{label:e("toolbar.saving")}):n.createElement(n.Fragment,null,n.createElement(N,{name:"save",size:14})," ",e("toolbar.save"))),s.temporary&&be&&!be.handle?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-accent",title:e("toolbar.saveToDevice"),disabled:z,onClick:()=>{za()}},n.createElement(N,{name:"download",size:14})," ",e("toolbar.saveToDevice")):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.generator"),"aria-label":e("toolbar.generator"),onClick:()=>Fe({onUse:null})},n.createElement(N,{name:"refresh",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.generator"))),n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.settings"),"aria-label":e("toolbar.settings"),onClick:()=>{Us()}},n.createElement(N,{name:"settings",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.settings"))),n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.lock"),disabled:z,onClick:()=>{js()}},n.createElement(N,{name:"lock",size:14})," ",e("toolbar.lock"))),n.createElement("div",{className:"dsh-kdbx-mainbar-entry-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mainbar-add",disabled:z||!$e||c,title:e("toolbar.newEntryHint"),onClick:()=>{Vs()}},n.createElement(N,{name:"plus",size:13})," ",e("entry.addAction")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-danger",disabled:z||!A||he,title:e("entry.delete"),onClick:()=>{D.current?.()}},n.createElement(N,{name:"trash",size:13})," ",e("entry.removeAction"))))),Ce?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(N,{name:"warning",size:15}),n.createElement("span",null,Ce.message),Ce.code==="file-changed"?n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:z,onClick:()=>{_a(!0)}},e("toolbar.forceSave")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:z,onClick:()=>{Gs()}},e("toolbar.reload"))):null,n.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.dismiss"),"aria-label":e("common.dismiss"),onClick:()=>G(null)},n.createElement(N,{name:"close",size:14}))):null,be&&be.lastError?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(N,{name:"warning",size:15}),n.createElement("span",null,I(e,be.lastError)),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:z,onClick:()=>{Ms()}},e("toolbar.downloadCopy")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:z,onClick:()=>{za()}},e("toolbar.saveToDevice"))):be&&be.needsDownload?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(N,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedToDevice")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:z,onClick:()=>{za()}},e("toolbar.saveToDevice"))):null,J?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(N,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedBanner"))):null,n.createElement("section",{className:"dsh-kdbx-detail","aria-label":A?ea(e,A):e("group.title")},he&&!A?n.createElement(ta,{icon:"key",title:e("common.loading")}):A?n.createElement(Hs,{key:A.id,tt:e,vault:s,entry:A,groups:k,recycleId:Je,recycleAvailable:R,onChanged:Ee,onDeleted:Ze,notify:u,onOpenGenerator:p=>Fe({onUse:p}),onError:te,onBackToList:()=>{Os()},onDirtyChange:ae,saveRef:i,deleteRef:D}):Oe&&(!Le||Me)?n.createElement(zs,{key:Oe.id,tt:e,vault:s,group:Oe,groups:k,recycleId:Je,recycleAvailable:R,onChanged:ra,onDeleted:Bs,notify:u,onError:te,onBackToList:()=>{Is()},onDirtyChange:ae,saveRef:h}):n.createElement(ta,{icon:"key",title:e("list.noSelection"),hint:e(g==="all"?"list.noSelectionHint":"list.groupHint")}))),ve?n.createElement(sa,{title:e("toolbar.newGroup"),onClose:()=>ge(!1),tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>ge(!1)},e("common.cancel")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:Pe,onClick:()=>{Ja()}},Pe?n.createElement(we,{label:e("common.saving")}):e("common.add")))},me?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},me):null,n.createElement(Z,{label:e("common.name")},n.createElement("input",{className:"dsh-kdbx-input","data-autofocus":!0,value:se,onChange:p=>{xe(p.target.value),me&&re("")},onKeyDown:p=>{p.key==="Enter"&&(p.preventDefault(),Ja())},autoComplete:"off"}))):null,fe!==null?n.createElement(Rs,{tt:e,notify:u,onUse:fe.onUse||void 0,onClose:()=>Fe(null)}):null,Re?n.createElement(Es,{tt:e,vault:s,config:t,onQueueDownload:x,notify:u,onError:te,onChanged:ra,onReloaded:Ks,onClose:()=>Se(!1)}):null,de)}function Tt({tt:e}){let[s,t]=F(!0),[r,d]=F(""),[x,u]=F({}),[y,v]=F([]),[b,f]=F(null),[m,k]=F(""),[w,S]=F(""),[l,C]=F([]),[ne,g]=F(""),[L,Q]=F(!1),[ee,T]=F(null),[X,A]=F(null),[U,he]=F([]),[le,ye]=F([]),[ie,He]=F(""),[H,z]=F(!1),[$,Ce]=F(""),[G,ze]=F(()=>new Set(Ga())),[V,ve]=F(!1),[ge,se]=F(!1),[xe,me]=F(!1),re=Ve(null),Pe=Ve(null),ue=Ve(null),Re=Ve(0);ue.current=b;let Se=Te(c=>{c&&(S(c),re.current&&clearTimeout(re.current),re.current=setTimeout(()=>S(""),2600))},[]),fe=Te(c=>{!c||typeof c.dataBase64!="string"||C(R=>[...R,c])},[]),Fe=Te(c=>{!c||!c.temporary||je(c.id)||Oa(c.id,{fileName:c.fileName,handle:null,needsDownload:!!c.dirty})},[]);Ne(()=>()=>{re.current&&clearTimeout(re.current)},[]);let J=Te(async()=>{let c=K(await E("status"));return u(c.config||{}),v(c.vaults||[]),c.config&&c.config.workspacesRoot&&He(c.config.workspacesRoot),c},[]),ae=Te(async()=>{z(!0);try{let c=K(await E("listWorkspaceVaults"));return ye(c.files||[]),c.root&&He(c.root),Ce(""),c}catch(c){return Ce(I(e,c)),null}finally{z(!1)}},[e]),Me=Te(()=>{ks().then(he).catch(()=>{})},[]);Ne(()=>{let c=()=>{ae()};return window.addEventListener("focus",c),()=>window.removeEventListener("focus",c)},[ae]),Ne(()=>{let c=!0;return(async()=>{try{let[R,O]=await Promise.all([J(),ae()]);if(!c)return;let pe=R.vaults||[];if(pe.length>0){let q=pe[pe.length-1];Fe(q),f(q)}else{let q=O&&O.files||[],Ae=new Set(Ga()),Ee=q.find(Ze=>!Ae.has(Ze.path)&&Ze.source==="workspaces")||q.find(Ze=>!Ae.has(Ze.path));Ee&&A({path:Ee.path,fileName:Ee.fileName,keyFile:null})}}catch(R){c&&d(I(e,R))}finally{c&&t(!1)}})(),Me(),()=>{c=!1}},[J,ae,Me,e,Fe]);let ce=Te(c=>{Fe(c),f(c),me(!1),k(""),T(null),A(null),v(R=>[...R.filter(pe=>pe.id!==c.id),c]),Me(),ae()},[Fe,Me,ae]),Le=Te(c=>{c&&c.temporary?Fe(c):c&&c.id&&oa(c.id),f(c),me(!1),k(""),T(null),A(null)},[Fe]),Xe=Te(c=>{let R=ue.current;f(null),me(!1),k(typeof c=="string"?c:""),R&&!R.temporary&&R.path?(T(null),A({path:R.path,fileName:R.fileName||ua(R.path),keyFile:R.keyFile?.path||null})):(A(null),T(null)),J().catch(()=>{}),ae()},[J,ae]),Ue=Te(c=>{f(R=>R?{...R,...c}:c)},[]),i=Te(async()=>{let c=Pe.current;return c&&typeof c.confirmDiscard=="function"?!!await c.confirmDiscard():!0},[]),D=ia(()=>{let c=[...y];return b&&!c.some(R=>R.id===b.id)&&c.push(b),c},[y,b]),h=ia(()=>le.filter(c=>!G.has(c.path)),[le,G]);async function M(c){b&&c.id===b.id||await i()&&Le(c)}async function de(c,R){if(!await i())return!1;let O=++Re.current;return me(!1),k(""),T(null),A({path:c.path,fileName:c.fileName||ua(c.path),keyFile:c.keyFile||null,recentId:R}),f(null),J().then(pe=>{if(Re.current!==O||ue.current)return;let q=(pe.vaults||[]).find(Ae=>Ae.path===c.path);q&&(A(null),T(null),f(q),k(""))}).catch(()=>{}),!0}async function De(c){if(!(!c||c==="local")){if(me(!1),Re.current+=1,c.startsWith("open:")){let R=c.slice(5),O=D.find(pe=>pe.id===R);O&&await M(O);return}if(c.startsWith("host:")){let R=c.slice(5),O=D.find(q=>q.path===R);if(O){await M(O);return}let pe=le.find(q=>q.path===R)||(X&&X.path===R?X:null);await de({path:R,fileName:pe?.fileName||ua(R),keyFile:pe?.keyFile||null});return}if(c.startsWith("recent:")){let R=c.slice(7),O=U.find(q=>q.id===R);if(!O)return;let pe=Ct(D,O);if(pe){await M(pe);return}if(O.hostPath){await de({path:O.hostPath,fileName:O.fileName,keyFile:O.hostKeyFile||null},O.id);return}if(!await i())return;se(!0),k("");try{let{picked:q,handleCleared:Ae}=await St(O,e);if(Ae&&he(Ze=>Ze.map(ra=>ra.id===O.id?{...ra,handle:null}:ra)),!q)return;let Ee=Number(x&&x.maxUploadBytes)||0;if(Ee&&q.file.size>Ee){k(e("errors.uploadTooLarge",{limit:da(Ee)}));return}A(null),T(q),f(null)}catch(q){k(I(e,q))}finally{se(!1)}}}}async function be(){if(!V){ve(!0);try{let c=await _e({description:e("local.kdbxDescription"),extensions:[".kdbx"]});if(!c)return;let R=Number(x&&x.maxUploadBytes)||0;if(R&&c.file.size>R){Se(e("errors.uploadTooLarge",{limit:da(R)}));return}let O=await Ie(c.file),q=K(await E("uploadVault",{fileName:c.fileName,dataBase64:O})).file;if(!q||!q.path)throw new Error("Upload did not return a file path");ze(Ae=>{if(!Ae.has(q.path))return Ae;let Ee=new Set(Ae);return Ee.delete(q.path),Fa([...Ee]),Ee}),await ae(),Se(e("files.uploaded",{name:q.fileName})),await de({path:q.path,fileName:q.fileName,keyFile:null})}catch(c){Se(I(e,c))}finally{ve(!1)}}}async function te(){await i()&&(Re.current+=1,me(!0),k(""),T(null),A(null),f(null),J().catch(()=>{}))}function W(c){ze(R=>{if(R.has(c))return R;let O=new Set(R);return O.add(c),Fa([...O]),O})}function _(){ze(new Set(Fa([])))}let oe=l[0]||null;async function $e(){if(!(!oe||L)){Q(!0),g("");try{aa(oe.fileName,oe.dataBase64),oe.vaultId&&Ke(oe.vaultId,{fileName:oe.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),typeof oe.onSaved=="function"&&oe.onSaved(),Se(e("download.savedToast",{name:oe.fileName})),C(c=>c.slice(1))}catch(c){g(I(e,c))}finally{Q(!1)}}}function Je(){L||(g(""),C(c=>c.slice(1)))}if(s)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Ta),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(ta,{icon:"shield",title:e("common.loading")})));if(r)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Ta),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(ta,{icon:"warning",title:e("common.error"),hint:r}),n.createElement("div",{className:"dsh-kdbx-detail-footer"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",onClick:()=>{d(""),t(!0),Promise.all([J(),ae()]).catch(c=>d(I(e,c))).finally(()=>t(!1))}},e("common.retry")))));let Oe=n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-sidebar-head"},n.createElement("span",{className:"dsh-kdbx-sidebar-head-title"},e("files.title")),n.createElement("span",{className:"dsh-kdbx-sidebar-head-path",title:ie},ie),$?n.createElement("div",{className:"dsh-kdbx-workspace-empty",role:"alert"},$):null),n.createElement("div",{className:"dsh-kdbx-filelist","aria-label":e("files.title")},H&&le.length===0?n.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.loading")):h.length===0&&le.length>0?n.createElement("div",{className:"dsh-kdbx-filelist-empty"},n.createElement("span",null,e("files.allHidden")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:_},e("files.restore",{count:G.size}))):h.length===0?n.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.empty")):h.map(c=>{let R=D.find(q=>q.path===c.path),O=!!(b&&b.path===c.path||X&&X.path===c.path),pe=c.source==="plugin"?`${c.fileName} \xB7 ${e("files.plugin")}`:c.relative||c.fileName;return n.createElement("div",{className:"dsh-kdbx-file-rowwrap","data-current":O?"true":void 0,key:c.path},n.createElement("button",{type:"button",className:"dsh-kdbx-file-row",title:c.path,onClick:()=>{De(R?`open:${R.id}`:`host:${c.path}`)}},n.createElement(N,{name:R?"unlock":"file",size:13}),n.createElement("span",{className:"dsh-kdbx-file-row-name"},pe)),n.createElement("button",{type:"button",className:"dsh-kdbx-file-row-remove",title:e("files.remove"),"aria-label":`${e("files.remove")} ${c.fileName}`,onClick:()=>W(c.path)},n.createElement(N,{name:"close",size:12})))})));return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Ta),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement("header",{className:"dsh-kdbx-globalbar"},n.createElement("div",{className:"dsh-kdbx-global-heading"},n.createElement("span",{className:"dsh-kdbx-global-icon","aria-hidden":"true"},n.createElement(N,{name:"shield",size:18})),n.createElement("span",{className:"dsh-kdbx-global-title"},e("panel.title"))),n.createElement("div",{className:"dsh-kdbx-global-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.refreshTitle",{root:ie}),disabled:H,onClick:()=>{ae()}},n.createElement(N,{name:"refresh",size:12})," ",e("files.discover")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:V,onClick:()=>{be()}},V?n.createElement(we,{label:e("files.uploading")}):n.createElement(n.Fragment,null,n.createElement(N,{name:"upload",size:12})," ",e("files.upload"))),G.size>0?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:_},e("files.restore",{count:G.size})):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-global-newvault",onClick:()=>{te()}},n.createElement(N,{name:"plus",size:12})," ",e("panel.newVaultAction")))),b?n.createElement(Dt,{key:b.id,tt:e,vault:b,config:x,onVaultChange:Ue,onLocked:Xe,onQueueDownload:fe,notify:Se,draftGuardRef:Pe,sidebarHeader:Oe}):n.createElement("div",{className:"dsh-kdbx-app dsh-kdbx-locked"},n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},Oe),n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},n.createElement(ta,{icon:"key",title:e("panel.unlockTitle"),hint:e("files.chooseHint")})),n.createElement("main",{className:"dsh-kdbx-main"},n.createElement(Ft,{tt:e,config:x,initialError:m,initialLocalFile:ee,initialHostTarget:X,createMode:xe,onOpened:ce}))),oe?n.createElement(sa,{title:e("download.title"),onClose:Je,tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:L,onClick:Je},e("download.close")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:L,onClick:()=>{$e()}},L?n.createElement(we,{label:e("common.saving")}):e("download.save")))},ne?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ne):null,n.createElement("p",{className:"dsh-kdbx-confirm-text"},oe.message||e("download.vaultHint",{name:oe.fileName})),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"download",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,oe.fileName),n.createElement("span",null,e("local.deviceFile"))))):null,n.createElement(Ss,{message:w})))}var Ht="dsh-kdbx",zt=["slots","locale"];function Rt(e){e.effect(()=>e.locale.register(Ha,{zh:Ps,en:As}),"dsh-kdbx: dictionaries");let s=e.locale.bind(Ha),t=es(s);e.effect(()=>e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"dsh-kdbx",order:22,label:()=>s("panel.title"),locale:Ha},({size:r})=>n.createElement(N,{name:"key",size:typeof r=="number"?r:16}))),"dsh-kdbx: sidebar entry"),e.effect(()=>e.slots.inject("main",()=>e.slots.register({name:"main",key:"dsh-kdbx",locale:Ha},()=>n.createElement(Tt,{tt:t}))),"dsh-kdbx: main panel")}

    return module.exports;
  }
});
