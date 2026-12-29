window.__ModuleLoader__.load({
  id: 'dsh-kdbx',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var Qs=Object.create;var ga=Object.defineProperty;var et=Object.getOwnPropertyDescriptor;var at=Object.getOwnPropertyNames;var st=Object.getPrototypeOf,tt=Object.prototype.hasOwnProperty;var nt=(e,s)=>{for(var t in s)ga(e,t,{get:s[t],enumerable:!0})},as=(e,s,t,r)=>{if(s&&typeof s=="object"||typeof s=="function")for(let d of at(s))!tt.call(e,d)&&d!==t&&ga(e,d,{get:()=>s[d],enumerable:!(r=et(s,d))||r.enumerable});return e};var ka=(e,s,t)=>(t=e!=null?Qs(st(e)):{},as(s||!e||!e.__esModule?ga(t,"default",{value:e,enumerable:!0}):t,e)),rt=e=>as(ga({},"__esModule",{value:!0}),e);var Kt={};nt(Kt,{apply:()=>Bt,inject:()=>At,name:()=>Pt});module.exports=rt(Kt);var n=ka(require("react"),1);var dt="api/dsh.kdbx";var pa=["Title","UserName","Password","URL","Notes"],ot={"invalid-credentials":"errors.invalidCredentials","vault-locked":"errors.locked","file-exists":"errors.fileExists","file-changed":"errors.fileChanged","file-not-found":"errors.fileNotFound","not-kdbx":"errors.notKdbx","unsupported-format":"errors.unsupported","unsupported-feature":"errors.unsupported","file-corrupt":"errors.corrupt","invalid-keyfile":"errors.keyfile","too-large":"errors.tooLarge","path-not-allowed":"errors.pathNotAllowed","raw-password-disabled":"errors.rawPasswordDisabled","reveal-disabled":"errors.revealDisabled","mutations-disabled":"errors.mutationsDisabled","entry-not-found":"errors.notFound","group-not-found":"errors.notFound","attachment-not-found":"errors.notFound","custom-icon-not-found":"errors.notFound","too-many-vaults":"errors.tooManyVaults","vault-dirty":"errors.vaultDirty","local-write-failed":"errors.localWriteFailed","local-permission":"errors.localWritePermission","local-picker-failed":"errors.localPickerFailed","local-read-failed":"errors.localReadFailed"};function it(e,s){let t=typeof e=="string"?e:"";if(!s||typeof s!="object")return t;for(let[r,d]of Object.entries(s))t=t.split(`{${r}}`).join(d==null?"":String(d));return t}function ss(e){return(s,t)=>{let r;try{r=typeof e=="function"?e(s):void 0}catch{r=void 0}return(r==null||r==="")&&(r=s),it(r,t)}}function I(e,s){let t=s&&typeof s=="object"?s.code:void 0,r=s instanceof Error?s.message:String(s??"");if(t==="attachment-exists")return e("entry.attachmentExisting");let d=t?ot[t]:void 0;return d?e(d,{message:r}):/key file|keyfile/i.test(r)?e("errors.keyfile"):/not a KDBX|BadSignature/i.test(r)?e("errors.notKdbx"):/password|InvalidKey|credential/i.test(r)&&/incorrect|invalid/i.test(r)?e("errors.invalidCredentials"):e("errors.generic",{message:r})}async function E(e,s={}){let t;try{t=await fetch(dt,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify({op:e,...s})})}catch(d){throw Object.assign(new Error(d instanceof Error?d.message:"Network request failed"),{code:"network"})}let r;try{r=await t.json()}catch{r=void 0}if(!t.ok||!r||r.ok===!1){let d=new Error(r&&typeof r.error=="string"?r.error:`Request failed (${t.status})`);throw d.code=r&&typeof r.code=="string"?r.code:"http-failed",d.details=r&&r.details,d.status=t.status,d}return r}function P(e){if(!e||typeof e!="object"||Array.isArray(e))return e;let{ok:s,...t}=e;return t}function Ba(e){return[...new Set(String(e||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean))]}function ts(e){if(!e)return"";let s=new Date(e);if(Number.isNaN(s.getTime()))return"";let t=r=>String(r).padStart(2,"0");return`${s.getFullYear()}-${t(s.getMonth()+1)}-${t(s.getDate())}T${t(s.getHours())}:${t(s.getMinutes())}`}function ns(e){if(!e)return null;let s=new Date(e);return Number.isNaN(s.getTime())?null:s.toISOString()}function ya(e){if(!e)return"";let s=new Date(e);if(Number.isNaN(s.getTime()))return"";try{return s.toLocaleString()}catch{return s.toISOString()}}function da(e){let s=Number(e);return!Number.isFinite(s)||s<0?"":s<1024?`${s} B`:s<1024*1024?`${Math.round(s/1024*10)/10} KiB`:`${Math.round(s/1024/1024*10)/10} MiB`}function aa(e,s){return(typeof s?.title=="string"?s.title:"").trim()?s.title:(typeof s?.username=="string"?s.username:"").trim()?s.username:(typeof s?.url=="string"?s.url:"").trim()?s.url:e("entry.untitled")}function rs(e,s){for(let t of[e?.username,e?.url])if(typeof t=="string"&&!(!t.trim()||t===s))return t;return"\u2014"}async function Ka(e){if(typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let s=document.createElement("textarea");s.value=e,s.setAttribute("readonly",""),s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select();let t=document.execCommand("copy");return document.body.removeChild(s),t}catch{return!1}}function va(e){return new Promise((s,t)=>{let r=new FileReader;r.onerror=()=>t(r.error||new Error("Could not read the file")),r.onload=()=>{let d=typeof r.result=="string"?r.result:"",x=d.indexOf(",");s(x>=0?d.slice(x+1):d)},r.readAsDataURL(e)})}function La(e){let s=atob(String(e||"")),t=new Uint8Array(s.length);for(let r=0;r<s.length;r+=1)t[r]=s.charCodeAt(r);return t}function sa(e,s){let t=La(s),r=new Blob([t]),d=URL.createObjectURL(r),x=document.createElement("a");x.href=d,x.download=e,x.rel="noopener",document.body.appendChild(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(d),1e4)}function Ma(e,s){if(!e||!s)return null;if(e.id===s)return e;for(let t of e.groups||[]){let r=Ma(t,s);if(r)return r}return null}function ds(e,s){return s?s.algorithm==="AES-KDF"?e("settings.kdfSummaryAes",{rounds:s.rounds??0}):e("settings.kdfSummaryArgon",{algorithm:s.algorithm||"unknown",memory:s.memoryMiB??"?",iterations:s.iterations??"?",parallelism:s.parallelism??"?"}):""}function wa(e,s){if(!s||s.agentTools===!1)return e("panel.agentToolsDisabled");let t=r=>e(r?"common.on":"common.off");return e("panel.agentAccessSummary",{reveal:t(s.allowAgentReveal),mutations:t(s.allowAgentMutations),passwordArgs:t(s.allowPasswordInTools)})}var lt=ka(require("react"),1);var{useCallback:os,useSyncExternalStore:ct}=lt,ba=new Map,Oa=new Set;function is(){for(let e of[...Oa])try{e()}catch{}}function Le(e,s){let t=new Error(s||e);return t.code=e,t}function ls(e){return e?{code:typeof e.code=="string"&&e.code?e.code:"local-write-failed",message:e instanceof Error?e.message:String(e)}:null}function Ua(){if(typeof window>"u")return!1;let e=typeof navigator<"u"?String(navigator.userAgent||""):"";if(/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(e)||typeof navigator<"u"&&navigator.userAgentData&&navigator.userAgentData.mobile)return!0;try{if(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)return!0}catch{}return!1}function pt(){return typeof window<"u"&&typeof window.showOpenFilePicker=="function"&&!Ua()}function Ia(){return typeof window<"u"&&typeof window.showSaveFilePicker=="function"&&!Ua()}function bt({accept:e,multiple:s=!1}={}){return new Promise((t,r)=>{if(typeof document>"u"||!document.body){r(Le("local-picker-failed","The browser file picker is unavailable"));return}let d=document.createElement("input");d.type="file",d.style.position="fixed",d.style.left="-10000px",d.style.top="0",d.style.width="1px",d.style.height="1px",d.style.opacity="0",e&&(d.accept=e),d.multiple=!!s;let x=!1,u=null,y=()=>{let g=d.files&&d.files[0];return g?{fileName:g.name,file:g,handle:null}:null},w=()=>{u&&clearTimeout(u),u=setTimeout(()=>{let g=y();f(g||null)},500)},p=()=>{u&&clearTimeout(u),typeof window<"u"&&window.removeEventListener("focus",w),d.remove()},f=g=>{x||(x=!0,p(),t(g))};d.addEventListener("change",()=>{f(y())}),d.addEventListener("cancel",()=>f(null)),document.body.appendChild(d),typeof window<"u"&&window.addEventListener("focus",w);try{d.click()}catch(g){f(null),r(Le("local-picker-failed",g instanceof Error?g.message:String(g)))}})}function cs(e,s){if(!(!Array.isArray(s)||s.length===0))return[{description:e||"Files",accept:{"application/octet-stream":s}}]}async function ps(e){if(!e||typeof e.queryPermission!="function")return;let s=await e.queryPermission({mode:"readwrite"});if(s!=="granted"&&typeof e.requestPermission=="function"&&(s=await e.requestPermission({mode:"readwrite"})),s!=="granted")throw Le("local-permission","Write permission for the local file was denied")}async function Je({description:e,extensions:s,writable:t=!1,multiple:r=!1}={}){if(pt())try{let x={multiple:!!r,excludeAcceptAllOption:!1};t&&(x.mode="readwrite");let u=cs(e,s);u&&(x.types=u);let y=await window.showOpenFilePicker(x),w=r?y:[y[0]],p=[];for(let f of w){if(!f)continue;let g;try{g=await f.getFile()}catch(v){throw Le("local-read-failed",v instanceof Error?v.message:String(v))}let m=f;if(t)try{await ps(f)}catch{m=null}p.push({fileName:f.name||g.name,file:g,handle:m})}return r?p:p[0]||null}catch(x){if(x&&x.name==="AbortError")return null;if(x&&x.code)throw x;if(!(x&&["TypeError","SecurityError","NotSupportedError","NotAllowedError"].includes(x.name)))throw Le("local-picker-failed",x instanceof Error?x.message:String(x))}let d=!Ua()&&Array.isArray(s)&&s.length>0?s.join(","):void 0;try{return await bt({accept:d,multiple:r})}catch(x){throw x&&x.code?x:Le("local-picker-failed",x instanceof Error?x.message:String(x))}}async function bs({suggestedName:e,description:s,extensions:t}={}){if(!Ia())return null;try{let r={suggestedName:e||"vault.kdbx"},d=cs(s,t);d&&(r.types=d);let x=await window.showSaveFilePicker(r);return{fileName:x.name,handle:x}}catch(r){if(r&&r.name==="AbortError"||r&&["TypeError","SecurityError","NotSupportedError"].includes(r.name))return null;throw Le("local-picker-failed",r instanceof Error?r.message:String(r))}}async function Ie(e){try{return await va(e)}catch(s){throw Le("local-read-failed",s instanceof Error?s.message:String(s))}}async function hs(e){if(!e||typeof e.getFile!="function")return null;let s=!0;try{if(typeof e.requestPermission=="function"){let r=await e.requestPermission({mode:"readwrite"});if(s=r==="granted",!s&&(r=await e.requestPermission({mode:"read"}),r!=="granted"))return null}else if(typeof e.queryPermission=="function"){let r=await e.queryPermission({mode:"readwrite"});if(s=r==="granted",!s&&(r=await e.queryPermission({mode:"read"}),r!=="granted"))return null}return{file:await e.getFile(),handle:s?e:null}}catch{return null}}async function Na(e,s){if(!e||typeof e.createWritable!="function")throw Le("local-write-failed","The local file is not writable");try{await ps(e);let t=La(s),r=await e.createWritable();try{await r.write(new Blob([t])),await r.close()}catch(d){try{await r.abort?.()}catch{}throw d}}catch(t){if(t&&t.code)throw t;let r=t&&t.name;throw r==="NotAllowedError"||r==="SecurityError"?Le("local-permission","Write permission for the local file was denied"):Le("local-write-failed",t instanceof Error?t.message:String(t))}}function je(e){return ba.get(e)||null}function ht(e){return Oa.add(e),()=>Oa.delete(e)}function Me(e,s={}){if(!e)return null;let r={...ba.get(e)||{id:e,fileName:"vault.kdbx",handle:null,needsDownload:!1,lastError:null,lastSyncedAt:null},...s,id:e};return ba.set(e,r),is(),r}function ja(e,{fileName:s,handle:t,needsDownload:r}={}){if(!e)return null;let d=ba.get(e);return Me(e,{fileName:s||d?.fileName||"vault.kdbx",handle:t!==void 0?t:d?.handle??null,...r!==void 0?{needsDownload:!!r}:{}})}function oa(e){e&&ba.delete(e)&&is()}function Ca(e){let s=os(r=>ht(r),[]),t=os(()=>je(e),[e]);return ct(s,t,()=>null)}async function xs(e,s,t){let r=je(e);if(r){if(!r.handle){Me(e,{fileName:s&&s.fileName||r.fileName,needsDownload:!0});return}try{let d=t&&typeof t=="object"?t:null;(!d||typeof d.dataBase64!="string")&&(d=P(await E("exportBytes",{vault:e}))),await Na(r.handle,d.dataBase64),Me(e,{fileName:d.fileName||r.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(d){Me(e,{needsDownload:!0,lastError:ls(d)})}}}async function ye(e,{force:s=!1}={}){let t=je(e),r=P(await E("save",{vault:e,force:!!s,...t&&t.handle?{includeData:!0}:{}})),{exported:d,...x}=r;return await xs(e,x,d),x}async function Sa(e){await xs(e,null,null)}async function us(e,{force:s=!1}={}){let t=je(e),r=P(await E("save",{vault:e,force:!!s})),d=P(await E("exportBytes",{vault:e,force:!!s})),x=d.fileName||t?.fileName||r.fileName||"vault.kdbx";if(t&&t.handle)try{await Na(t.handle,d.dataBase64),Me(e,{fileName:x,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(u){throw Me(e,{needsDownload:!0,lastError:ls(u)}),u}else sa(x,d.dataBase64),t&&Me(e,{fileName:x,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()});return{info:r,fileName:x}}async function ms(e,{force:s=!1}={}){let t=je(e),r=P(await E("save",{vault:e,force:!!s})),d=P(await E("exportBytes",{vault:e,force:!!s})),x=d.fileName||t?.fileName||r.fileName||"vault.kdbx";return sa(x,d.dataBase64),t&&Me(e,{fileName:x,...t.handle?{}:{needsDownload:!1,lastError:null}}),{info:r,fileName:x}}async function Fa(e,{force:s=!0}={}){let t=je(e),r,d=null;if(t&&t.handle)try{r=await t.handle.getFile()}catch(y){throw Le("local-read-failed",y instanceof Error?y.message:String(y))}else{let y=await Je({description:"KDBX",extensions:[".kdbx"],writable:!0});if(!y)return null;r=y.file,d=y.handle||null}let x=await Ie(r),u=P(await E("reloadUploaded",{vault:e,dataBase64:x,force:!!s}));return Me(e,{fileName:r.name||t?.fileName||u.fileName,handle:d||t?.handle||null,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),u}var fs="dsh-kdbx.recents.v2",gs="dsh-kdbx.hidden-files.v1",ks="dsh-kdbx.auto-lock-minutes.v1",xt="dsh-kdbx",Da="file-handles";var Ge,Ga;function Xa(){try{if(typeof window>"u"||!window.localStorage)return[];let e=JSON.parse(window.localStorage.getItem(gs)||"[]");return Array.isArray(e)?[...new Set(e.filter(s=>typeof s=="string"&&s.trim()!==""))]:[]}catch{return[]}}function Ta(e){let s=[...new Set((Array.isArray(e)?e:[]).filter(t=>typeof t=="string"&&t.trim()!==""))];try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(gs,JSON.stringify(s))}catch{}return s}function ys(){try{if(typeof window>"u"||!window.localStorage)return null;let e=window.localStorage.getItem(ks);if(e===null||e==="")return null;let s=Number(e);return!Number.isInteger(s)||s<0||s>1440?null:s}catch{return null}}function vs(e){let s=Number(e);if(!Number.isInteger(s)||s<0||s>1440)return!1;try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ks,String(s))}catch{}return!0}function ut(){try{if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID()}catch{}return`r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function mt(e){if(!e||typeof e!="object"||typeof e.id!="string"||!e.id.trim()||typeof e.fileName!="string"||!e.fileName.trim())return null;let s=typeof e.lastOpenedAt=="string"?e.lastOpenedAt:null,t=Number(e.size),r=typeof e.hostPath=="string"&&e.hostPath.trim()?e.hostPath.trim():null,d=typeof e.hostKeyFile=="string"&&e.hostKeyFile.trim()?e.hostKeyFile.trim():null;return{id:e.id,fileName:e.fileName,name:typeof e.name=="string"?e.name:"",size:Number.isFinite(t)&&t>=0?t:null,lastOpenedAt:s,hostPath:r,hostKeyFile:d}}function $a(){if(Ge)return Ge;try{if(typeof window>"u"||!window.localStorage)return Ge=[],Ge;let e=window.localStorage.getItem(fs);if(!e)return Ge=[],Ge;let s=JSON.parse(e),t=Array.isArray(s)?s.map(mt).filter(Boolean):[];t.sort((r,d)=>String(d.lastOpenedAt||"").localeCompare(String(r.lastOpenedAt||""))),Ge=t.slice(0,10)}catch{Ge=[]}return Ge}function ws(e){Ge=e.slice(0,10);try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(fs,JSON.stringify(Ge))}catch{}}function ft(){return typeof indexedDB>"u"?Promise.resolve(null):(Ga||(Ga=new Promise(e=>{try{let s=indexedDB.open(xt,1);s.onupgradeneeded=()=>{let t=s.result;t.objectStoreNames.contains(Da)||t.createObjectStore(Da)},s.onsuccess=()=>{let t=s.result;t.onversionchange=()=>{try{t.close()}catch{}},e(t)},s.onerror=()=>e(null),s.onblocked=()=>e(null)}catch{e(null)}})),Ga)}async function qa(e,s){let t=await ft();return t?new Promise(r=>{try{let d=t.transaction(Da,e),x=d.objectStore(Da),u=s(x),y=null;u&&(u.onsuccess=()=>{y=u.result??null}),d.oncomplete=()=>r(e==="readonly"?y:!0),d.onerror=()=>r(null),d.onabort=()=>r(null)}catch{r(null)}}):null}function Va(e){return qa("readonly",s=>s.get(e))}async function gt(e,s){await qa("readwrite",t=>t.put(s,e))}async function Ns(e){await qa("readwrite",s=>s.delete(e))}async function Cs(){let e=$a(),s=[];for(let t of e){let r=t.hostPath?null:await Va(t.id);s.push({...t,handle:r||null})}return s}async function Ha({id:e,fileName:s,name:t,size:r,handle:d,hostPath:x,hostKeyFile:u}={}){let y=typeof s=="string"&&s.trim()?s.trim():"vault.kdbx",w=typeof x=="string"&&x.trim()?x.trim():null,p=u!==void 0,f=typeof u=="string"&&u.trim()?u.trim():null,g=[...$a()],m=-1;if(typeof e=="string"&&e&&(m=g.findIndex(k=>k.id===e)),m<0&&w&&(m=g.findIndex(k=>k.hostPath===w)),m<0)if(d){for(let k=0;k<g.length;k+=1){if(g[k].hostPath)continue;let M=await Va(g[k].id);if(M)try{if(M===d||typeof M.isSameEntry=="function"&&await M.isSameEntry(d)){m=k;break}}catch{}}if(m<0){let k=g.findIndex(M=>!M.hostPath&&M.fileName===y);k>=0&&(await Va(g[k].id)||(m=k))}}else m=g.findIndex(k=>!k.hostPath&&k.fileName===y);let v;m>=0?(v=g[m].id,g.splice(m,1)):typeof e=="string"&&e?v=e:v=ut();let F=Number(r),c={id:v,fileName:y,name:typeof t=="string"?t:"",size:Number.isFinite(F)&&F>=0?F:null,lastOpenedAt:new Date().toISOString(),...w?{hostPath:w}:{},...w&&p?{hostKeyFile:f}:{}};g.unshift(c);let C=g.slice(0,10),te=g.slice(10);ws(C);for(let k of te)await Ns(k.id);return d&&await gt(v,d),{...c,handle:d||null}}function Ss(e,s){let t=typeof e=="string"&&e.trim()?e.trim():"";if(!t)return!1;let r=typeof s=="string"&&s.trim()?s.trim():null,d=!1,x=$a().map(u=>u.hostPath!==t||(u.hostKeyFile||null)===r?u:(d=!0,{...u,hostKeyFile:r}));return d&&ws(x),d}async function Fs(e){e&&await Ns(e)}var a=ka(require("react"),1);var o=ka(require("react"),1),{useCallback:Ds,useEffect:kt,useId:yt,useRef:Wa,useState:vt}=o,ha=[],A={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"},Ts={key:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"8",cy:"15",r:"4",...A}),o.createElement("path",{d:"M11 12 20 3M16 7l2 2M18 5l2 2",...A})),shield:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6Z",...A}),o.createElement("path",{d:"m9 12 2 2 4-4",...A})),folder:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",...A})),folderOpen:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H3Z",...A}),o.createElement("path",{d:"M3 11h18l-2 8H5Z",...A})),trash:o.createElement(o.Fragment,null,o.createElement("path",{d:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",...A})),lock:o.createElement(o.Fragment,null,o.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...A}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3",...A})),unlock:o.createElement(o.Fragment,null,o.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...A}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 7-2.6",...A})),save:o.createElement(o.Fragment,null,o.createElement("path",{d:"M5 3h11l3 3v15H5Z",...A}),o.createElement("path",{d:"M8 3v6h8V3M8 21v-7h8v7",...A})),plus:o.createElement("path",{d:"M12 5v14M5 12h14",...A}),minus:o.createElement("path",{d:"M5 12h14",...A}),search:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"11",cy:"11",r:"7",...A}),o.createElement("path",{d:"m20 20-4-4",...A})),copy:o.createElement(o.Fragment,null,o.createElement("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2",...A}),o.createElement("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",...A})),eye:o.createElement(o.Fragment,null,o.createElement("path",{d:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",...A}),o.createElement("circle",{cx:"12",cy:"12",r:"3",...A})),eyeOff:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.4A17 17 0 0 0 2 12s4 7 10 7c1.3 0 2.5-.3 3.6-.8",...A}),o.createElement("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2",...A})),download:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16",...A})),upload:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 21V9M7 14l5-5 5 5M4 3h16",...A})),close:o.createElement("path",{d:"M6 6l12 12M18 6 6 18",...A}),settings:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"3",...A}),o.createElement("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1",...A})),back:o.createElement("path",{d:"M15 5l-7 7 7 7",...A}),chevronRight:o.createElement("path",{d:"M9 6l6 6-6 6",...A}),chevronDown:o.createElement("path",{d:"M6 9l6 6 6-6",...A}),file:o.createElement(o.Fragment,null,o.createElement("path",{d:"M6 3h8l4 4v14H6Z",...A}),o.createElement("path",{d:"M14 3v4h4",...A}),o.createElement("path",{d:"M9 12h6M9 16h6",...A})),clock:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"9",...A}),o.createElement("path",{d:"M12 7v5l3 2",...A})),info:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"9",...A}),o.createElement("path",{d:"M12 11v6",...A}),o.createElement("circle",{cx:"12",cy:"8",r:"1",fill:"currentColor"})),refresh:o.createElement(o.Fragment,null,o.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7M20 3v5h-5",...A})),warning:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3 2 21h20Z",...A}),o.createElement("path",{d:"M12 9v5",...A}),o.createElement("circle",{cx:"12",cy:"17.5",r:"1",fill:"currentColor"})),eyeKey:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"7",cy:"16",r:"4",...A}),o.createElement("path",{d:"M10 13 21 2M16 7l2 2M18 5l2 2",...A})),home:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",...A})),arrowUp:o.createElement("path",{d:"M12 19V5M6 11l6-6 6 6",...A})};function N({name:e,size:s=16,className:t}){return o.createElement("svg",{className:t,width:s,height:s,viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},Ts[e]||Ts.key)}function Hs(e){return e?[...e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(s=>!s.hasAttribute("disabled")&&s.getAttribute("aria-hidden")!=="true"):[]}function Qe({title:e,children:s,footer:t,onClose:r,wide:d=!1,tt:x}){let u=Wa(null),y=Wa(r);y.current=r;let w=yt();return kt(()=>{let p=typeof document<"u"?document.activeElement:null,f=u.current;if(!f)return;ha.push(w);let g=f.querySelector("[data-autofocus]")||Hs(f)[0];g&&typeof g.focus=="function"&&g.focus();let m=v=>{if(ha[ha.length-1]!==w)return;if(v.key==="Escape"){v.preventDefault(),v.stopPropagation(),y.current?.();return}if(v.key!=="Tab")return;let F=Hs(f);if(F.length===0){v.preventDefault();return}let c=F[0],C=F[F.length-1];v.shiftKey&&document.activeElement===c?(v.preventDefault(),C.focus()):!v.shiftKey&&document.activeElement===C&&(v.preventDefault(),c.focus())};return document.addEventListener("keydown",m,!0),()=>{document.removeEventListener("keydown",m,!0);let v=ha.lastIndexOf(w);v>=0&&ha.splice(v,1),p&&typeof p.focus=="function"&&document.contains(p)&&p.focus()}},[]),o.createElement("div",{className:"dsh-kdbx-modal-layer",role:"presentation",onMouseDown:p=>{p.target===p.currentTarget&&y.current?.()}},o.createElement("div",{ref:u,className:`dsh-kdbx-modal${d?" dsh-kdbx-modal-wide":""}`,role:"dialog","aria-modal":"true","aria-labelledby":w},o.createElement("header",{className:"dsh-kdbx-modal-header"},o.createElement("h2",{id:w,className:"dsh-kdbx-modal-title"},e),o.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn","aria-label":x?x("modal.close"):"Close",title:x?x("modal.close"):"Close",onClick:()=>y.current?.()},o.createElement(N,{name:"close",size:16}))),o.createElement("div",{className:"dsh-kdbx-modal-body"},s),t?o.createElement("footer",{className:"dsh-kdbx-modal-footer"},t):null))}function wt({tt:e,title:s,message:t,confirmLabel:r,danger:d=!1,onConfirm:x,onCancel:u}){return o.createElement(Qe,{title:s||e("common.confirmTitle"),onClose:u,tt:e,footer:o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"dsh-kdbx-btn","data-autofocus":!0,onClick:u},e("common.cancel")),o.createElement("button",{type:"button",className:`dsh-kdbx-btn ${d?"dsh-kdbx-btn-danger":"dsh-kdbx-btn-primary"}`,onClick:x},r||e("common.confirm")))},o.createElement("p",{className:"dsh-kdbx-confirm-text"},t))}function xa(e){let[s,t]=vt(null),r=Wa(null),d=Ds(y=>new Promise(w=>{r.current=w,t(y)}),[]),x=Ds(y=>{let w=r.current;r.current=null,t(null),w&&w(y)},[]),u=s?o.createElement(wt,{tt:e,...s,onConfirm:()=>x(!0),onCancel:()=>x(!1)}):null;return[d,u]}function zs({message:e}){return e?o.createElement("div",{className:"dsh-kdbx-toast",role:"status","aria-live":"polite"},o.createElement(N,{name:"shield",size:15}),o.createElement("span",null,e)):null}function ve({label:e}){return o.createElement("span",{className:"dsh-kdbx-spinner-wrap",role:"status"},o.createElement("span",{className:"dsh-kdbx-spinner","aria-hidden":"true"}),e?o.createElement("span",null,e):null)}function ta({icon:e="key",title:s,hint:t}){return o.createElement("div",{className:"dsh-kdbx-empty"},o.createElement("div",{className:"dsh-kdbx-empty-icon"},o.createElement(N,{name:e,size:24})),o.createElement("div",{className:"dsh-kdbx-empty-title"},s),t?o.createElement("div",{className:"dsh-kdbx-empty-hint"},t):null)}function Z({label:e,hint:s,children:t}){return o.createElement("label",{className:"dsh-kdbx-field"},o.createElement("span",{className:"dsh-kdbx-field-label"},e),t,s?o.createElement("span",{className:"dsh-kdbx-field-hint"},s):null)}function na({tt:e,label:s,value:t,detail:r,onChoose:d,onClear:x,chooseLabel:u,hint:y,prominent:w=!1,disabled:p=!1,readOnly:f=!1}){let g=t?String(t).split(/[\\/]/).pop():"";return o.createElement("div",{className:"dsh-kdbx-field"},o.createElement("span",{className:"dsh-kdbx-field-label"},s),t?o.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":w?"true":void 0},o.createElement("span",{className:"dsh-kdbx-file-icon"},o.createElement(N,{name:"file",size:17})),o.createElement("div",{className:"dsh-kdbx-file-meta"},o.createElement("strong",{title:g},g),o.createElement("span",{title:r||t},r||t)),f?null:o.createElement("div",{className:"dsh-kdbx-file-actions"},o.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:p,onClick:d},e("common.change")),x?o.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),disabled:p,onClick:x},o.createElement(N,{name:"close",size:14})):null)):o.createElement("button",{type:"button",className:`dsh-kdbx-file-choose${w?" dsh-kdbx-file-choose-prominent":""}`,disabled:p,onClick:d},o.createElement(N,{name:"folder",size:17}),o.createElement("span",null,u)),y?o.createElement("span",{className:"dsh-kdbx-field-hint"},y):null)}function ea({checked:e,onChange:s,label:t,title:r}){return o.createElement("label",{className:"dsh-kdbx-switch",title:r},o.createElement("input",{type:"checkbox",role:"switch",checked:e,onChange:d=>s(d.target.checked)}),o.createElement("span",{className:"dsh-kdbx-switch-track","aria-hidden":"true"},o.createElement("span",null)),o.createElement("span",{className:"dsh-kdbx-switch-label"},t))}var{useCallback:Nt,useEffect:qe,useRef:ma,useState:U}=a,Ct=/^#[0-9a-fA-F]{6}$/;function ua(e){let t=(Array.isArray(e.fields)?e.fields:[]).filter(r=>!pa.includes(r.name)).map((r,d)=>({key:`${r.name||"field"}-${d}`,name:r.name,value:r.value??"",protected:!!r.protected}));return{title:e.title??"",username:e.username??"",password:e.password??"",url:e.url??"",notes:e.notes??"",tags:(e.tags||[]).join(", "),customFields:t,groupId:e.groupId||"",expires:!!e.expires,expiryTime:ts(e.expiryTime),overrideUrl:e.overrideUrl??"",icon:e.icon??0,fgColor:e.fgColor??"",bgColor:e.bgColor??""}}async function Ps(e,s,t,r){await Ka(e)?t(s("common.copied")):r(s("common.copyFailed"))}function St({tt:e,vault:s,entryId:t,notify:r}){let[d,x]=U(null),[u,y]=U(0),[w,p]=U(Date.now()),[f,g]=U(""),m=ma(!1),v=Nt(async()=>{if(!m.current){m.current=!0;try{let C=P(await E("totp",{vault:s.id,entryId:t}));x(C),y(Date.now()+Math.max(0,Number(C.remaining)||0)*1e3),p(Date.now()),g("")}catch(C){g(I(e,C))}finally{m.current=!1}}},[s.id,t,e]);if(qe(()=>{v();let C=setInterval(()=>p(Date.now()),500);return()=>clearInterval(C)},[v]),qe(()=>{d&&w>=u&&v()},[w,u,d,v]),f)return a.createElement("section",{className:"dsh-kdbx-totp dsh-kdbx-totp-error","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14})," ",e("totp.title")),a.createElement("div",{className:"dsh-kdbx-error-text"},e("totp.error",{message:f})));if(!d)return a.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14})," ",e("totp.title")),a.createElement(ve,{label:e("common.loading")}));let F=Math.max(0,Math.ceil((u-w)/1e3)),c=Math.max(0,Math.min(100,F/Math.max(1,d.period)*100));return a.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14}),a.createElement("span",null,e("totp.title")),d.issuer?a.createElement("span",{className:"dsh-kdbx-muted"},"\xB7 ",d.issuer):null),a.createElement("div",{className:"dsh-kdbx-totp-row"},a.createElement("span",{className:"dsh-kdbx-totp-code"},d.code),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("totp.copy"),"aria-label":e("totp.copy"),onClick:()=>{Ps(d.code,e,r,r)}},a.createElement(N,{name:"copy",size:15})),a.createElement("span",{className:"dsh-kdbx-muted"},e("totp.remaining",{seconds:F}))),a.createElement("div",{className:"dsh-kdbx-progress",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":Math.round(c)},a.createElement("span",{style:{width:`${c}%`}})))}function As({tt:e,vault:s,entry:t,groups:r,recycleId:d,recycleAvailable:x=!0,onChanged:u,onDeleted:y,notify:w,onOpenGenerator:p,onError:f,onBackToList:g,onDirtyChange:m,saveRef:v,deleteRef:F}){let[c,C]=U(()=>ua(t)),[te,k]=U(!1),[M,Q]=U(!1),[ee,T]=U(""),[X,B]=U(!1),[O,ue]=U(null),[ce,we]=U(!1),[de,Ee]=U(""),[z,R]=U(!1),q=ma(null),Se=ma(0),[j,Re]=xa(e),G=!!(d&&t.groupId===d),Ne=G||!x,ge=JSON.stringify(c)!==JSON.stringify(ua(t));qe(()=>{typeof m=="function"&&m(ge)},[ge,m]),qe(()=>()=>{typeof m=="function"&&m(!1)},[m]);let ae=i=>C(H=>({...H,...i})),me=()=>{Se.current+=1,C(i=>({...i,customFields:[...i.customFields,{key:`new-field-${Se.current}`,name:"",value:"",protected:!1}]}))},fe=i=>{C(H=>({...H,customFields:H.customFields.filter((h,L)=>L!==i)}))},pe=(i,H)=>{C(h=>({...h,customFields:h.customFields.map((L,ne)=>ne===i?{...L,...H}:L)}))};function Pe(){let i=[],H=new Set(pa);for(let _ of c.customFields){let J=_.name.trim();if(!J){if(_.value!=="")return{error:e("entry.fieldNameRequired")};continue}if(pa.includes(J))return{error:e("entry.standardField",{name:J})};if(H.has(J))return{error:e("entry.duplicateField",{name:J})};H.add(J),i.push({name:J,value:_.value,protected:!!_.protected})}if(c.expires&&!c.expiryTime)return{error:e("entry.expiryRequired")};let h=Number(c.icon);if(!Number.isInteger(h)||h<0||h>68)return{error:e("entry.iconInvalid")};for(let _ of[c.fgColor,c.bgColor]){let J=_.trim();if(J&&!Ct.test(J))return{error:e("settings.invalidColor")}}let L=new Set(i.map(_=>_.name)),ke=(t.fields||[]).map(_=>_.name).filter(_=>!pa.includes(_)).filter(_=>!L.has(_)),se={fields:[{name:"Title",value:c.title},{name:"UserName",value:c.username},{name:"Password",value:c.password},{name:"URL",value:c.url},{name:"Notes",value:c.notes},...i],removeFields:ke,tags:Ba(c.tags),expires:!!c.expires,expiryTime:c.expiryTime?ns(c.expiryTime):null,overrideUrl:c.overrideUrl.trim()||null,icon:h,fgColor:c.fgColor.trim()||null,bgColor:c.bgColor.trim()||null};return c.groupId&&c.groupId!==t.groupId&&(se.groupId=c.groupId),{patch:se}}async function be(){if(M)return!1;T("");let i=Pe();if(i.error)return T(i.error),!1;Q(!0);try{let H=P(await E("updateEntry",{vault:s.id,entryId:t.id,patch:i.patch})),h=P(await ye(s.id));return C(ua(H)),ue(null),u(H,h),w(e("entry.saveSuccess")),!0}catch(H){return T(I(e,H)),f(H),!1}finally{Q(!1)}}async function Oe(){T(""),Q(!0);try{let i=P(await E("restoreEntry",{vault:s.id,entryId:t.id})),H=P(await ye(s.id));C(ua(i)),u(i,H),w(e("entry.restoreSuccess"))}catch(i){T(I(e,i)),f(i)}finally{Q(!1)}}async function Ae(){let i=aa(e,t);if(await j({title:e("entry.delete"),message:G?e("entry.deletePermanentConfirm",{title:i}):x?e("entry.deleteConfirm",{title:i}):e("entry.deleteNoRecycleConfirm",{title:i}),confirmLabel:e(Ne?"entry.deletePermanently":"common.delete"),danger:!0})){T(""),Q(!0);try{await E("deleteEntry",{vault:s.id,entryId:t.id,permanent:Ne});let h=P(await ye(s.id));w(e("entry.deleteSuccess")),y(h)}catch(h){T(I(e,h)),f(h)}finally{Q(!1)}}}async function he(){we(!0),Ee("");try{let i=P(await E("history",{vault:s.id,entryId:t.id,reveal:!1}));ue(i.history||[])}catch(i){Ee(e("entry.historyLoadError",{message:I(e,i)}))}finally{we(!1)}}function Fe(){let i=!X;B(i),i&&O===null&&he()}async function oe(i){let H=ya(i.times?.lastModTime||i.lastModTime)||"\u2014";if(await j({title:e("entry.history"),message:ge?e("entry.restoreHistoryUnsavedConfirm",{time:H}):e("entry.restoreHistoryConfirm",{time:H}),confirmLabel:e("entry.restoreHistory")})){T(""),Q(!0);try{let L=P(await E("restoreHistory",{vault:s.id,entryId:t.id,index:i.index})),ne=P(await ye(s.id));C(ua(L)),u(L,ne),w(e("entry.restoreHistorySuccess")),await he()}catch(L){T(I(e,L)),f(L)}finally{Q(!1)}}}async function ie(i){let H=i.target.files&&i.target.files[0];if(i.target.value="",!H)return;let h=(t.attachments||[]).some(L=>L.name===H.name);if(!(h&&!await j({title:e("entry.replaceAttachmentTitle"),message:e("entry.replaceAttachmentConfirm",{name:H.name}),confirmLabel:e("common.replace"),danger:!0}))){T(""),R(!0);try{let L=await va(H),ne=P(await E("addAttachment",{vault:s.id,entryId:t.id,name:H.name,dataBase64:L,overwrite:h})),ke=P(await ye(s.id));u(ne.entry,ke),w(e("entry.attachmentAdded"))}catch(L){T(I(e,L)),f(L)}finally{R(!1)}}}async function De(i){T("");try{let H=P(await E("getAttachment",{vault:s.id,entryId:t.id,name:i}));sa(i,H.dataBase64)}catch(H){T(I(e,H)),f(H)}}async function W(i){if(await j({title:e("entry.deleteAttachment"),message:e("entry.deleteAttachmentConfirm",{name:i}),confirmLabel:e("common.delete"),danger:!0})){T(""),R(!0);try{let h=P(await E("deleteAttachment",{vault:s.id,entryId:t.id,name:i})),L=P(await ye(s.id));u(h.entry,L),w(e("entry.attachmentRemoved"))}catch(h){T(I(e,h)),f(h)}finally{R(!1)}}}function Te(){if(typeof p=="function"){p(i=>{C(H=>({...H,password:i})),k(!0)});return}E("generatePassword",{length:20}).then(i=>{C(H=>({...H,password:i.value})),k(!0)}).catch(i=>T(I(e,i)))}let We=t.attachments||[],Ue=c.overrideUrl.trim()||c.url.trim();return v&&(v.current=be),F&&(F.current=Ae),a.createElement("div",{className:"dsh-kdbx-detail-body"},a.createElement("div",{className:"dsh-kdbx-detail-top"},g?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:g},a.createElement(N,{name:"back",size:15})," ",e("entry.mobileBack")):null,a.createElement("div",{className:"dsh-kdbx-detail-heading"},a.createElement("div",{className:"dsh-kdbx-detail-title"},aa(e,t)),a.createElement("div",{className:"dsh-kdbx-muted"},t.times?.lastModTime?e("entry.modified",{time:ya(t.times.lastModTime)}):""))),a.createElement("div",{className:"dsh-kdbx-detail-scroll"},ee?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ee):null,a.createElement(Z,{label:e("entry.title")},a.createElement("input",{className:"dsh-kdbx-input",value:c.title,onChange:i=>ae({title:i.target.value}),autoComplete:"off"})),a.createElement(Z,{label:e("entry.username")},a.createElement("input",{className:"dsh-kdbx-input",value:c.username,onChange:i=>ae({username:i.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("entry.password")),a.createElement("div",{className:"dsh-kdbx-input-row"},a.createElement("div",{className:"dsh-kdbx-input-with-actions"},a.createElement("input",{className:"dsh-kdbx-input",type:te?"text":"password","aria-label":e("entry.password"),value:c.password,onChange:i=>ae({password:i.target.value}),autoComplete:"new-password",spellCheck:!1}),a.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e(te?"entry.hidePassword":"entry.showPassword"),"aria-label":e(te?"entry.hidePassword":"entry.showPassword"),onClick:()=>k(i=>!i)},a.createElement(N,{name:te?"eyeOff":"eye",size:15})),a.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e("entry.copyPassword"),"aria-label":e("entry.copyPassword"),onClick:()=>{Ps(c.password,e,w,T)},disabled:!c.password},a.createElement(N,{name:"copy",size:15}))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:Te},a.createElement(N,{name:"refresh",size:14})," ",e("entry.generate"))),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("entry.markedProtected"))),a.createElement(Z,{label:e("entry.url")},a.createElement("div",{className:"dsh-kdbx-input-row"},a.createElement("input",{className:"dsh-kdbx-input",value:c.url,onChange:i=>ae({url:i.target.value}),autoComplete:"off",spellCheck:!1}),/^https?:\/\//i.test(Ue)?a.createElement("a",{className:"dsh-kdbx-btn",href:Ue,target:"_blank",rel:"noreferrer",title:e("entry.openUrl")},a.createElement(N,{name:"file",size:14})," ",e("common.open")):null)),a.createElement(Z,{label:e("entry.notes")},a.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:c.notes,onChange:i=>ae({notes:i.target.value})})),a.createElement("div",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,e("entry.customFields")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:me},a.createElement(N,{name:"plus",size:13})," ",e("entry.addField"))),c.customFields.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.addField")):c.customFields.map((i,H)=>a.createElement("div",{className:"dsh-kdbx-custom-field",key:i.key},a.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-custom-name",placeholder:e("entry.fieldName"),"aria-label":e("entry.fieldName"),value:i.name,onChange:h=>pe(H,{name:h.target.value}),autoComplete:"off",spellCheck:!1}),a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.fieldValue"),"aria-label":e("entry.fieldValue"),type:i.protected?"password":"text",value:i.value,onChange:h=>pe(H,{value:h.target.value}),autoComplete:"off",spellCheck:!1}),a.createElement("label",{className:"dsh-kdbx-check dsh-kdbx-custom-protected"},a.createElement("input",{type:"checkbox",checked:i.protected,onChange:h=>pe(H,{protected:h.target.checked})}),a.createElement("span",null,e("entry.fieldProtected"))),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),onClick:()=>fe(H)},a.createElement(N,{name:"close",size:14}))))),a.createElement(Z,{label:e("entry.tags"),hint:e("entry.tagsPlaceholder")},a.createElement("input",{className:"dsh-kdbx-input",value:c.tags,onChange:i=>ae({tags:i.target.value}),autoComplete:"off"})),a.createElement(Z,{label:e("entry.group")},a.createElement("select",{className:"dsh-kdbx-input",value:c.groupId,onChange:i=>ae({groupId:i.target.value})},(r||[]).map(i=>a.createElement("option",{key:i.id,value:i.id,disabled:i.isRecycleBin&&i.id!==t.groupId},`${"\xA0".repeat(Math.max(0,(i.depth||0)*2))}${i.name||"\u2014"}${i.isRecycleBin?` (${e("tree.recycle")})`:""}`)))),a.createElement("div",{className:"dsh-kdbx-expiry-row"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:c.expires,onChange:i=>ae({expires:i.target.checked})}),a.createElement("span",null,e("entry.expires"))),a.createElement("input",{className:"dsh-kdbx-input",type:"datetime-local","aria-label":e("entry.expiryTime"),value:c.expiryTime,disabled:!c.expires,onChange:i=>ae({expiryTime:i.target.value})})),a.createElement("details",{className:"dsh-kdbx-advanced"},a.createElement("summary",null,e("entry.advanced")),a.createElement(Z,{label:e("entry.overrideUrl")},a.createElement("input",{className:"dsh-kdbx-input",value:c.overrideUrl,onChange:i=>ae({overrideUrl:i.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("entry.icon")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"68",value:c.icon,onChange:i=>ae({icon:i.target.value})})),a.createElement(Z,{label:e("entry.fgColor")},a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:c.fgColor,onChange:i=>ae({fgColor:i.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement(Z,{label:e("entry.bgColor")},a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:c.bgColor,onChange:i=>ae({bgColor:i.target.value}),autoComplete:"off",spellCheck:!1})))),t.hasTotp?a.createElement(St,{tt:e,vault:s,entryId:t.id,notify:w}):null,a.createElement("section",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,a.createElement(N,{name:"file",size:14})," ",e("entry.attachments")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:z,onClick:()=>q.current?.click()},z?a.createElement(ve,{label:e("entry.uploading")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"upload",size:13})," ",e("entry.addAttachment"))),a.createElement("input",{ref:q,type:"file",className:"dsh-kdbx-hidden-input",onChange:i=>{ie(i)}})),We.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.noAttachments")):a.createElement("div",{className:"dsh-kdbx-attachment-list"},We.map(i=>a.createElement("div",{className:"dsh-kdbx-attachment-row",key:i.name},a.createElement("div",{className:"dsh-kdbx-attachment-name"},a.createElement(N,{name:"file",size:14}),a.createElement("span",{title:i.name},i.name),a.createElement("span",{className:"dsh-kdbx-muted"},da(i.size))),a.createElement("div",{className:"dsh-kdbx-row-actions"},a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.download"),"aria-label":`${e("entry.download")} ${i.name}`,onClick:()=>{De(i.name)}},a.createElement(N,{name:"download",size:14})),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.deleteAttachment"),"aria-label":`${e("entry.deleteAttachment")} ${i.name}`,disabled:z,onClick:()=>{W(i.name)}},a.createElement(N,{name:"trash",size:14}))))))),a.createElement("section",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,a.createElement(N,{name:"clock",size:14})," ",e("entry.history")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Fe},e(X?"common.close":"entry.historyLoad"))),X?ce?a.createElement(ve,{label:e("common.loading")}):de?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},de):!O||O.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.historyEmpty")):a.createElement("div",{className:"dsh-kdbx-history-list"},O.map(i=>a.createElement("div",{className:"dsh-kdbx-history-row",key:i.index},a.createElement("div",null,a.createElement("div",null,ya(i.times?.lastModTime||i.lastModTime)||`#${i.index+1}`),a.createElement("div",{className:"dsh-kdbx-muted"},aa(e,i))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:M,onClick:()=>{oe(i)}},e("entry.restoreHistory"))))):null)),a.createElement("div",{className:"dsh-kdbx-detail-footer"},a.createElement("div",{className:"dsh-kdbx-detail-footer-left"},G?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:M,onClick:()=>{Oe()}},a.createElement(N,{name:"unlock",size:14})," ",e("entry.restore")):null),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:M,onClick:()=>{be()}},M?a.createElement(ve,{label:e("entry.saving")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"save",size:14})," ",e("entry.save")))),Re)}function Es(e){return{name:e.name||"",notes:e.notes||"",tags:(e.tags||[]).join(", "),parentId:e.parentId||""}}function Bs({tt:e,vault:s,group:t,groups:r,recycleId:d,recycleAvailable:x=!0,onChanged:u,onDeleted:y,notify:w,onError:p,onBackToList:f,onDirtyChange:g,saveRef:m}){let[v,F]=U(()=>Es(t)),[c,C]=U(!1),[te,k]=U(""),[M,Q]=xa(e),ee=!!(d&&t.parentId===d),T=ee||!x,X=!!t.isRoot,B=!!t.isRecycleBin,O=(r||[]).filter(z=>z.id!==t.id),ue=JSON.stringify(v)!==JSON.stringify(Es(t));qe(()=>{typeof g=="function"&&g(ue)},[ue,g]),qe(()=>()=>{typeof g=="function"&&g(!1)},[g]);async function ce(){if(c)return!1;if(k(""),!v.name.trim())return k(e("group.nameRequired")),!1;C(!0);try{let z={name:v.name.trim(),notes:v.notes,tags:Ba(v.tags)};!X&&!B&&v.parentId&&v.parentId!==t.parentId&&(z.parentId=v.parentId),await E("updateGroup",{vault:s.id,groupId:t.id,patch:z});let R=P(await ye(s.id));return u(R),w(e("group.saveSuccess")),!0}catch(z){return k(I(e,z)),p(z),!1}finally{C(!1)}}async function we(){let z=t.name||e("group.title");if(await M({title:e("group.delete"),message:ee?e("group.deletePermanentConfirm",{name:z}):x?e("group.deleteConfirm",{name:z}):e("group.deleteNoRecycleConfirm",{name:z}),confirmLabel:e(T?"group.deletePermanently":"common.delete"),danger:!0})){k(""),C(!0);try{await E("deleteGroup",{vault:s.id,groupId:t.id,permanent:T});let q=P(await ye(s.id));w(e("group.deleteSuccess")),y(q,t.id)}catch(q){k(I(e,q)),p(q)}finally{C(!1)}}}async function de(){k(""),C(!0);try{await E("restoreGroup",{vault:s.id,groupId:t.id});let z=P(await ye(s.id));u(z),w(e("group.restoreSuccess"))}catch(z){k(I(e,z)),p(z)}finally{C(!1)}}async function Ee(){if(await M({title:e("group.emptyRecycle"),message:e("group.emptyRecycleConfirm"),confirmLabel:e("group.emptyRecycle"),danger:!0})){k(""),C(!0);try{let R=P(await E("emptyRecycleBin",{vault:s.id})),q=P(await ye(s.id));u(q),w(e("group.emptySuccess",{entries:R.removedEntries||0,groups:R.removedGroups||0}))}catch(R){k(I(e,R)),p(R)}finally{C(!1)}}}return m&&(m.current=ce),a.createElement("div",{className:"dsh-kdbx-detail-body"},a.createElement("div",{className:"dsh-kdbx-detail-top"},f?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:f},a.createElement(N,{name:"back",size:15})," ",e("entry.mobileBack")):null,a.createElement("div",{className:"dsh-kdbx-detail-heading"},a.createElement("div",{className:"dsh-kdbx-detail-title"},a.createElement(N,{name:B?"trash":"folder",size:18}),B?e("group.recycle"):t.name||e("group.title")),a.createElement("div",{className:"dsh-kdbx-muted"},e("group.directEntries",{count:t.directEntryCount??0})," \xB7 ",e("group.totalEntries",{count:t.totalEntryCount??0})))),a.createElement("div",{className:"dsh-kdbx-detail-scroll"},te?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},te):null,a.createElement(Z,{label:e("group.title")},a.createElement("input",{className:"dsh-kdbx-input",value:v.name,onChange:z=>F(R=>({...R,name:z.target.value})),autoComplete:"off"})),a.createElement(Z,{label:e("group.notes")},a.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:v.notes,onChange:z=>F(R=>({...R,notes:z.target.value}))})),a.createElement(Z,{label:e("group.tags"),hint:e("entry.tagsPlaceholder")},a.createElement("input",{className:"dsh-kdbx-input",value:v.tags,onChange:z=>F(R=>({...R,tags:z.target.value})),autoComplete:"off"})),!X&&!B?a.createElement(Z,{label:e("group.parent")},a.createElement("select",{className:"dsh-kdbx-input",value:v.parentId,onChange:z=>F(R=>({...R,parentId:z.target.value}))},O.map(z=>a.createElement("option",{key:z.id,value:z.id,disabled:z.isRecycleBin},`${"\xA0".repeat(Math.max(0,(z.depth||0)*2))}${z.name||"\u2014"}`)))):null),a.createElement("div",{className:"dsh-kdbx-detail-footer"},a.createElement("div",{className:"dsh-kdbx-detail-footer-left"},ee?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:c,onClick:()=>{de()}},a.createElement(N,{name:"unlock",size:14})," ",e("group.restore")):null,B?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:c,onClick:()=>{Ee()}},a.createElement(N,{name:"trash",size:14})," ",e("group.emptyRecycle")):null,!X&&!B?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:c,onClick:()=>{we()}},a.createElement(N,{name:"trash",size:14})," ",e(T?"group.deletePermanently":"group.delete")):null),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:c,onClick:()=>{ce()}},c?a.createElement(ve,{label:e("common.saving")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"save",size:14})," ",e("group.save")))),Q)}var Rs={mode:"password",length:20,lowercase:!0,uppercase:!0,digits:!0,symbols:!0,excludeAmbiguous:!1,words:5,separator:"-",capitalize:!1,includeNumber:!1};function Ks({tt:e,onClose:s,onUse:t,notify:r}){let[d,x]=U(Rs),[u,y]=U(null),[w,p]=U(!1),[f,g]=U("");async function m(c){if(c.mode!=="passphrase"&&!c.lowercase&&!c.uppercase&&!c.digits&&!c.symbols){g(e("gen.needClass"));return}p(!0),g("");try{let C=P(await E("generatePassword",{mode:c.mode,length:c.length,lowercase:c.lowercase,uppercase:c.uppercase,digits:c.digits,symbols:c.symbols,excludeAmbiguous:c.excludeAmbiguous,words:c.words,separator:c.separator,capitalize:c.capitalize,includeNumber:c.includeNumber}));y(C)}catch(C){g(e("gen.error",{message:I(e,C)}))}finally{p(!1)}}qe(()=>{m(Rs)},[]);function v(c,C){x(te=>({...te,[c]:C})),y(null),g("")}async function F(){!u||!u.value||(typeof t=="function"&&t(u.value),s())}return a.createElement(Qe,{title:e("gen.title"),onClose:s,tt:e,footer:a.createElement(a.Fragment,null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:s},e("common.close")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!u||!u.value,onClick:()=>{Ka(u.value).then(c=>r(e(c?"gen.copied":"common.copyFailed")))}},a.createElement(N,{name:"copy",size:14})," ",e("common.copy")),typeof t=="function"?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!u||!u.value,onClick:()=>{F()}},e("gen.use")):null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:w,onClick:()=>{m(d)}},e("gen.regenerate")))},a.createElement("div",{className:"dsh-kdbx-tabs",role:"tablist"},a.createElement("button",{type:"button",role:"tab","aria-selected":d.mode==="password",className:`dsh-kdbx-tab${d.mode==="password"?" dsh-kdbx-tab-active":""}`,onClick:()=>v("mode","password")},e("gen.modePassword")),a.createElement("button",{type:"button",role:"tab","aria-selected":d.mode==="passphrase",className:`dsh-kdbx-tab${d.mode==="passphrase"?" dsh-kdbx-tab-active":""}`,onClick:()=>v("mode","passphrase")},e("gen.modePassphrase"))),f?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},f):null,a.createElement("div",{className:"dsh-kdbx-generator-result","aria-live":"polite"},a.createElement("div",{className:"dsh-kdbx-field-label"},e("gen.result")),a.createElement("div",{className:"dsh-kdbx-generator-value"},w?a.createElement(ve,{label:e("common.loading")}):u?.value||"\u2014"),u?.entropyBits?a.createElement("div",{className:"dsh-kdbx-muted"},e("gen.entropy",{bits:u.entropyBits})):null),d.mode==="password"?a.createElement(a.Fragment,null,a.createElement(Z,{label:e("gen.length")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"4",max:"256",value:d.length,onChange:c=>v("length",Number(c.target.value))})),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement(ea,{label:e("gen.lowercase"),checked:d.lowercase,onChange:c=>v("lowercase",c)}),a.createElement(ea,{label:e("gen.uppercase"),checked:d.uppercase,onChange:c=>v("uppercase",c)}),a.createElement(ea,{label:e("gen.digits"),checked:d.digits,onChange:c=>v("digits",c)}),a.createElement(ea,{label:e("gen.symbols"),checked:d.symbols,onChange:c=>v("symbols",c)}),a.createElement(ea,{label:e("gen.excludeAmbiguous"),checked:d.excludeAmbiguous,onChange:c=>v("excludeAmbiguous",c)})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{m(d)}},e("gen.generate"))):a.createElement(a.Fragment,null,a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("gen.words")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"2",max:"20",value:d.words,onChange:c=>v("words",Number(c.target.value))})),a.createElement(Z,{label:e("gen.separator")},a.createElement("input",{className:"dsh-kdbx-input",maxLength:8,value:d.separator,onChange:c=>v("separator",c.target.value)}))),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement(ea,{label:e("gen.capitalize"),checked:d.capitalize,onChange:c=>v("capitalize",c)}),a.createElement(ea,{label:e("gen.includeNumber"),checked:d.includeNumber,onChange:c=>v("includeNumber",c)})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{m(d)}},e("gen.generate"))))}function _a(e){let s=String(e||"").toLowerCase();return s.includes("argon2id")?"argon2id":s.includes("argon2d")?"argon2d":"aes"}var Ft=new Set(["cleanup","setVersion","setKdf","merge","mergeUploaded"]);function Ls({tt:e,config:s,onConfigChange:t,notify:r,onClose:d}){let[x,u]=U(String(s?.autoLockMinutes??15)),[y,w]=U(!1),[p,f]=U("");qe(()=>{u(String(s?.autoLockMinutes??15))},[s?.autoLockMinutes]);async function g(){let m=Number(x);if(!Number.isInteger(m)||m<0||m>1440){f(e("settings.autoLockInvalid"));return}w(!0),f("");try{let v=P(await E("updateSettings",{autoLockMinutes:m}));v&&v.config&&t?.(v.config),vs(m),r?.(e("settings.autoLockSaved")),d?.()}catch(v){f(I(e,v))}finally{w(!1)}}return a.createElement(Qe,{title:e("settings.pluginTitle"),onClose:d,tt:e,footer:a.createElement(a.Fragment,null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:y,onClick:d},e("common.close")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:y,onClick:()=>{g()}},y?a.createElement(ve,{label:e("common.saving")}):e("common.save")))},p?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},p):null,a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.general")),a.createElement(Z,{label:e("settings.autoLock")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"1440",step:"1",value:x,onChange:m=>{u(m.target.value),p&&f("")},style:{maxWidth:160}})),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.autoLockHint"))))}function Ms({tt:e,vault:s,config:t,onQueueDownload:r,onClose:d,onChanged:x,onReloaded:u,notify:y,onError:w}){let[p,f]=U(s),[g,m]=U(!1),[v,F]=U(""),[c,C]=U(null),[te,k]=U(""),[M,Q]=U(""),[ee,T]=U(null),[X,B]=U(null),[O,ue]=U(!1),[ce,we]=U(!1),[de,Ee]=U(!1),[z,R]=U(p.version?.major||4),[q,Se]=U(_a(p.kdf?.algorithm)),[j,Re]=U(null),[G,Ne]=U(""),[ge,ae]=U(null),me=ma(null),fe=ma(null),pe=Ca(s.id),Pe=Ia(),be=!!p.managed;qe(()=>{R(p.version?.major||4),Se(_a(p.kdf?.algorithm))},[p.version?.major,p.kdf?.algorithm]),qe(()=>{c&&(me.current?.scrollIntoView?.({block:"nearest"}),fe.current?.focus?.())},[c]);async function Oe(){try{if(O){if(be)return;let h=String(pe?.fileName||p.fileName||"vault.kdbx").replace(/\.kdbx$/i,"")||"vault",L=await bs({suggestedName:`${h}.key`,description:e("local.keyFileDescription")});L&&B(L)}else{let h=await Je({description:e("local.keyFileDescription")});if(!h)return;if(h.file.size>1024*1024){F(e("errors.keyfile"));return}T(h)}}catch(h){F(I(e,h))}}async function Ae(){try{let h=await Je({description:e("local.mergeDescription"),extensions:[".kdbx"]});h&&Re(h)}catch(h){F(I(e,h))}}async function he(){try{let h=await Je({description:e("local.keyFileDescription")});if(!h)return;if(h.file.size>1024*1024){F(e("errors.keyfile"));return}ae(h)}catch(h){F(I(e,h))}}function Fe(h){ue(h),T(null),h||B(null)}async function oe(){let h=P(await E("info",{vault:s.id}));return f(h),x(h),h}async function ie(h,L,{save:ne=!1,successKey:ke,messageParams:le={},refresh:se=!0,reloadView:_=!1}={}){m(!0),F(""),C(null);try{return await E(h,{vault:s.id,...L}),ne?await ye(s.id):Ft.has(h)&&await Sa(s.id),se&&await oe(),y(e(ke,le)),_&&u?.(),!0}catch(J){return F(I(e,J)),w(J),!1}finally{m(!1)}}async function De(){if(de&&te){F(e("settings.passwordConflict"));return}if(te!==M){F(e("settings.passwordMismatch"));return}if(!te&&!de&&!ee&&!ce&&!O){F(e("settings.needChange"));return}m(!0),F("");try{let h=!O&&ee?await Ie(ee.file):void 0,L=await E("changeCredentials",{vault:s.id,newPassword:de?"":te||void 0,keyFileBase64:h,generateKeyFile:O,removeKeyFile:ce}),ne=P(L);if(await Sa(s.id),be)Ss(ne.path||s.path,ne.keyFile?.path||null);else if(ne.generatedKeyFile){let ke=!1;if(X?.handle)try{await Na(X.handle,ne.generatedKeyFile.dataBase64),ke=!0}catch{ke=!1}ke||r?.({fileName:ne.generatedKeyFile.fileName,dataBase64:ne.generatedKeyFile.dataBase64,message:e("download.keyFileHint",{name:ne.generatedKeyFile.fileName})})}await oe(),k(""),Q(""),T(null),B(null),ue(!1),we(!1),Ee(!1),y(e("settings.credentialsSuccess"))}catch(h){F(I(e,h)),w(h)}finally{m(!1)}}async function W(){m(!0),F(""),C(null);try{await E("forgetCredential",{vault:s.id}),await oe(),y(e("settings.forgetSuccess"))}catch(h){F(I(e,h)),w(h)}finally{m(!1)}}async function Te(){m(!0),F(""),C(null);try{if(!(p.temporary||pe?await Fa(s.id,{force:!0}):P(await E("reload",{vault:s.id,force:!0}))))return;await oe(),u?.(),y(e("settings.reloadSuccess"))}catch(h){F(I(e,h)),w(h)}finally{m(!1)}}async function We(){if(!j){F(e("settings.mergePathRequired"));return}let h=Number(t&&t.maxUploadBytes)||0;if(h&&j.file.size>h){F(e("errors.uploadTooLarge",{limit:da(h)}));return}m(!0),F(""),C(null);try{let L=await Ie(j.file),ne=ge?await Ie(ge.file):void 0;await E("mergeUploaded",{vault:s.id,fileName:j.fileName,dataBase64:L,password:G||void 0,keyFileBase64:ne}),await Sa(s.id),await oe(),y(e("settings.mergeSuccess")),Ne(""),ae(null),Re(null),u?.()}catch(L){F(I(e,L)),w(L)}finally{m(!1)}}let Ue=ds(e,p.kdf),i=p.version?.major===3,H=!!(p.recycleBinEnabled&&p.recycleBinId);return a.createElement(Qe,{title:e("settings.title"),onClose:d,tt:e,wide:!0,footer:a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:d},e("settings.close"))},v?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},v):null,c?a.createElement("div",{ref:me,className:"dsh-kdbx-warning-block",role:"alertdialog","aria-label":e("common.confirmTitle")},a.createElement("div",null,a.createElement(N,{name:"warning",size:16})," ",c.message),a.createElement("div",{className:"dsh-kdbx-warning-actions"},a.createElement("button",{ref:fe,type:"button",className:"dsh-kdbx-btn",disabled:g,onClick:()=>C(null)},e("common.cancel")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:g,onClick:()=>{c.run()}},c.confirmLabel))):null,a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.overview")),a.createElement("div",{className:"dsh-kdbx-kv"},a.createElement("div",null,a.createElement("span",null,e("settings.name")),a.createElement("strong",null,p.name||e("entry.untitled"))),a.createElement("div",null,a.createElement("span",null,e("settings.path")),a.createElement("code",{title:p.temporary?p.fileName:p.path},p.temporary?e("settings.temporaryCopy"):p.path)),p.keyFile?a.createElement("div",null,a.createElement("span",null,e("settings.keyFile")),a.createElement("code",{title:p.keyFile.path},p.keyFile.path)):null,pe?a.createElement("div",null,a.createElement("span",null,e("settings.localFile")),a.createElement("strong",null,`${pe.fileName} \xB7 ${pe.handle?e("settings.localFileHandle"):e("settings.localFilePending")}`)):null,a.createElement("div",null,a.createElement("span",null,e("settings.format")),a.createElement("strong",null,p.format)),a.createElement("div",null,a.createElement("span",null,e("settings.kdf")),a.createElement("strong",null,Ue)),a.createElement("div",null,a.createElement("span",null,e("settings.cipher")),a.createElement("strong",null,p.cipher)),a.createElement("div",null,a.createElement("span",null,e("settings.entries")),a.createElement("strong",null,p.entryCount)),a.createElement("div",null,a.createElement("span",null,e("settings.groups")),a.createElement("strong",null,p.groupCount)),a.createElement("div",null,a.createElement("span",null,e("settings.savedCredential")),a.createElement("strong",null,p.savedCredential?e("settings.savedYes"):e("settings.savedNo")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},wa(e,t))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.credentials")),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("settings.newPassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:te,autoComplete:"new-password",onChange:h=>k(h.target.value)})),a.createElement(Z,{label:e("settings.confirmPassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:M,autoComplete:"new-password",onChange:h=>Q(h.target.value)}))),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:de,onChange:h=>Ee(h.target.checked)}),a.createElement("span",null,e("settings.removePassword"))),a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:ce,onChange:h=>we(h.target.checked)}),a.createElement("span",null,e("settings.removeKeyFile")))),O?be?a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):Pe?a.createElement(na,{tt:e,label:e("panel.keyFileTarget"),value:X?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Oe()},onClear:X?()=>B(null):void 0,chooseLabel:e("panel.chooseKeyFileTarget"),hint:X?void 0:e("panel.keyFileSaveHint"),disabled:g}):a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHint"))):a.createElement(na,{tt:e,label:e("settings.newKeyFile"),value:ee?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Oe()},onClear:ee?()=>T(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:g}),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:O,onChange:h=>Fe(h.target.checked)}),a.createElement("span",null,e("settings.generateKeyFile")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.credentialsHint")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:g,onClick:()=>{De()}},g?a.createElement(ve,{label:e("common.saving")}):e("settings.applyCredentials"))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.formatKdf")),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("settings.version")},a.createElement("select",{className:"dsh-kdbx-input",value:z,onChange:h=>R(Number(h.target.value))},a.createElement("option",{value:4},"KDBX 4"),a.createElement("option",{value:3},"KDBX 3"))),a.createElement(Z,{label:e("settings.kdfSelect"),hint:i?e("settings.kdfUnavailable3"):void 0},a.createElement("select",{className:"dsh-kdbx-input",value:i?"aes":q,disabled:i,onChange:h=>Se(h.target.value)},a.createElement("option",{value:"argon2id"},"Argon2id"),a.createElement("option",{value:"argon2d"},"Argon2d"),a.createElement("option",{value:"aes"},"AES-KDF")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.formatHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:g||z===(p.version?.major||4),onClick:()=>{ie("setVersion",{version:z},{successKey:"settings.versionSuccess"})}},e("settings.applyVersion")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:g||i||q===_a(p.kdf?.algorithm),onClick:()=>{ie("setKdf",{kdf:q},{successKey:"settings.kdfSuccess"})}},e("settings.applyKdf")))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.maintenance")),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.cleanupHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:g,onClick:()=>C({message:e("settings.confirmCleanup"),confirmLabel:e("settings.confirm"),run:()=>ie("cleanup",{},{successKey:"settings.cleanupSuccess"})})},e("settings.cleanup")),H?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:g,onClick:()=>C({message:e("settings.confirmEmpty"),confirmLabel:e("settings.confirm"),run:()=>ie("emptyRecycleBin",{},{save:!0,successKey:"settings.emptySuccess",reloadView:!0})})},e("settings.emptyRecycle")):a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:g,onClick:()=>{ie("createRecycleBin",{},{save:!0,successKey:"settings.createRecycleSuccess"})}},e("settings.createRecycle"))),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.reloadHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:g,onClick:()=>C({message:e("settings.confirmReload"),confirmLabel:e("settings.confirm"),run:()=>Te()})},a.createElement(N,{name:"refresh",size:14})," ",e("settings.reload"))),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.forgetCredentialHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:g||!p.savedCredential,onClick:()=>C({message:e("settings.confirmForget"),confirmLabel:e("settings.confirm"),run:()=>W()})},e("settings.forgetCredential")))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.merge")),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.mergeHint")),a.createElement(na,{tt:e,label:e("settings.mergePath"),value:j?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Ae()},onClear:j?()=>Re(null):void 0,chooseLabel:e("settings.mergePath"),disabled:g}),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Z,{label:e("settings.mergePassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:G,onChange:h=>Ne(h.target.value),autoComplete:"off"})),a.createElement(na,{tt:e,label:e("settings.mergeKeyFile"),value:ge?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{he()},onClear:ge?()=>ae(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:g})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:g,onClick:()=>{We()}},e("settings.mergeButton"))))}var Os={"panel.title":"\u5BC6\u7801\u5E93","panel.subtitle":"\u672C\u5730 KeePass KDBX \u6570\u636E\u5E93","panel.unlockTitle":"\u89E3\u9501\u5BC6\u7801\u5E93","panel.unlockSubtitle":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u6253\u5F00 KDBX \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host\uFF0C\u9ED8\u8BA4\u4EC5\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.recent":"\u6700\u8FD1\u4F7F\u7528","panel.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u4F7F\u7528\u7684\u5BC6\u7801\u5E93","panel.openVaults":"\u5DF2\u89E3\u9501\u7684\u5BC6\u7801\u5E93","panel.useVault":"\u5207\u6362","panel.tabUnlock":"\u89E3\u9501","panel.tabCreate":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.newVaultAction":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"\u8BF7\u5148\u9009\u62E9 KDBX \u6587\u4EF6","panel.passwordPlaceholder":"\u8F93\u5165\u4E3B\u5BC6\u7801","panel.keyFilePlaceholder":"\u5BC6\u94A5\u6587\u4EF6\u8DEF\u5F84\uFF08\u53EF\u9009\uFF09","panel.remember":"\u8BB0\u4F4F\u4E3B\u5BC6\u7801\uFF08\u4F9B\u4EE3\u7406\u5DE5\u5177\u89E3\u9501\uFF09","panel.rememberHint":"\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u5B57\u8282\u4F1A\u5199\u5165\u672C\u673A DSH \u51ED\u636E\u5E93\uFF0C\u4EE5\u4FBF\u4EE3\u7406\u5DE5\u5177\u514D\u5BC6\u89E3\u9501\u6B64\u6587\u4EF6\uFF1B\u4E0D\u52FE\u9009\u5219\u53EA\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.keyFileHint":"\u53EF\u9009\uFF1B\u53EF\u540C\u65F6\u4F7F\u7528\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u3002","panel.keyFileHintHost":"\u53EF\u9009\uFF1B\u6240\u9009\u5BC6\u94A5\u6587\u4EF6\u4F1A\u4E00\u5E76\u4FDD\u5B58\u5230 DSH Host\uFF0C\u53EF\u4E0E\u4E3B\u5BC6\u7801\u540C\u65F6\u4F7F\u7528\u3002","panel.unlock":"\u89E3\u9501","panel.unlocking":"\u6B63\u5728\u89E3\u9501\u2026","panel.creating":"\u6B63\u5728\u521B\u5EFA\u2026","panel.createTitle":"\u65B0\u5EFA KDBX \u5BC6\u7801\u5E93","panel.createName":"\u6570\u636E\u5E93\u540D\u79F0","panel.createNamePlaceholder":"\u6211\u7684\u5BC6\u7801\u5E93","panel.createPassword":"\u4E3B\u5BC6\u7801","panel.createConfirm":"\u786E\u8BA4\u4E3B\u5BC6\u7801","panel.mismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","panel.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","panel.generateKeyFileHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.keyFileRequired":"\u52FE\u9009\u751F\u6210\u5BC6\u94A5\u6587\u4EF6\u65F6\u5FC5\u987B\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.overwrite":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u6587\u4EF6","panel.overwriteKeyFile":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u5BC6\u94A5\u6587\u4EF6","panel.create":"\u521B\u5EFA\u5E76\u89E3\u9501","panel.strongPassword":"\u81F3\u5C11\u586B\u5199\u4E3B\u5BC6\u7801\uFF0C\u6216\u914D\u7F6E\u4E00\u4E2A\u5BC6\u94A5\u6587\u4EF6","panel.securityNote":"\u4FDD\u5B58\u91C7\u7528\u539F\u5B50\u5199\u5165\uFF0C\u6587\u4EF6\u6743\u9650\u4E3A 600\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.noVault":"\u8FD8\u672A\u89E3\u9501\u4EFB\u4F55\u5BC6\u7801\u5E93","panel.back":"\u8FD4\u56DE","panel.refreshStatus":"\u5237\u65B0\u72B6\u6001","panel.credentialsUnavailable":"\u5F53\u524D profile \u6CA1\u6709\u53EF\u7528\u7684 DSH \u51ED\u636E\u5E93\uFF0C\u56E0\u6B64\u65E0\u6CD5\u8BB0\u4F4F\u4E3B\u5BC6\u7801\u3002","panel.openExisting":"\u6253\u5F00","common.cancel":"\u53D6\u6D88","common.confirm":"\u786E\u8BA4","common.save":"\u4FDD\u5B58","common.saving":"\u4FDD\u5B58\u4E2D\u2026","common.saved":"\u5DF2\u4FDD\u5B58","common.delete":"\u5220\u9664","common.close":"\u5173\u95ED","common.copy":"\u590D\u5236","common.copied":"\u5DF2\u590D\u5236","common.use":"\u4F7F\u7528","common.generate":"\u751F\u6210","common.regenerate":"\u91CD\u65B0\u751F\u6210","common.loading":"\u52A0\u8F7D\u4E2D\u2026","common.retry":"\u91CD\u8BD5","common.back":"\u8FD4\u56DE","common.open":"\u6253\u5F00","common.optional":"\u53EF\u9009","common.name":"\u540D\u79F0","common.path":"\u8DEF\u5F84","common.password":"\u4E3B\u5BC6\u7801","common.error":"\u51FA\u9519\u4E86","common.dismiss":"\u77E5\u9053\u4E86","common.remove":"\u79FB\u9664","common.add":"\u6DFB\u52A0","common.confirmTitle":"\u8BF7\u786E\u8BA4","common.discard":"\u653E\u5F03\u4FEE\u6539","errors.invalidCredentials":"\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u4E0D\u6B63\u786E\u3002","errors.locked":"\u5BC6\u7801\u5E93\u5DF2\u9501\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u89E3\u9501\u3002","errors.fileExists":"\u76EE\u6807\u6587\u4EF6\u5DF2\u5B58\u5728\u3002","errors.fileChanged":"\u6587\u4EF6\u5728\u89E3\u9501\u540E\u88AB\u5916\u90E8\u4FEE\u6539\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\uFF0C\u6216\u5F3A\u5236\u4FDD\u5B58\u8986\u76D6\u5B83\u3002","errors.fileNotFound":"\u627E\u4E0D\u5230\u6587\u4EF6\u3002","errors.notKdbx":"\u9009\u4E2D\u7684\u6587\u4EF6\u4E0D\u662F KDBX \u6570\u636E\u5E93\u3002","errors.unsupported":"\u8BE5 KDBX \u7248\u672C\u6216\u529F\u80FD\u4E0D\u53D7\u652F\u6301\u3002","errors.corrupt":"\u6587\u4EF6\u5DF2\u635F\u574F\uFF0C\u6216\u65E0\u6CD5\u89E3\u5BC6\u3002","errors.keyfile":"\u5BC6\u94A5\u6587\u4EF6\u65E0\u6548\u3002","errors.tooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E86\u5927\u5C0F\u9650\u5236\u3002","errors.pathNotAllowed":"\u8DEF\u5F84\u4E0D\u5728\u63D2\u4EF6\u5141\u8BB8\u7684\u76EE\u5F55\u8303\u56F4\u5185\u3002","errors.noCredentials":"\u9700\u8981\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u3002","errors.rawPasswordDisabled":"\u5DE5\u5177\u4E0D\u80FD\u76F4\u63A5\u63A5\u6536\u4E3B\u5BC6\u7801\u3002\u8BF7\u5148\u5728\u5BC6\u7801\u5E93\u9762\u677F\u89E3\u9501\uFF0C\u6216\u8BBE\u7F6E passwordEnv\u3002","errors.revealDisabled":"\u4EE3\u7406\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9\u7684\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.mutationsDisabled":"\u4EE3\u7406\u4FEE\u6539\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.notFound":"\u627E\u4E0D\u5230\u5BF9\u5E94\u6761\u76EE\u6216\u5206\u7EC4\u3002","errors.totp":"\u65E0\u6CD5\u751F\u6210 TOTP\uFF1A{message}","errors.generic":"\u64CD\u4F5C\u5931\u8D25\uFF1A{message}","toolbar.save":"\u4FDD\u5B58","toolbar.saving":"\u4FDD\u5B58\u4E2D\u2026","toolbar.lock":"\u9501\u5B9A","toolbar.settings":"\u6570\u636E\u5E93\u8BBE\u7F6E","toolbar.generator":"\u751F\u6210\u5BC6\u7801","toolbar.newEntry":"\u65B0\u5EFA\u6761\u76EE","toolbar.newGroup":"\u65B0\u5EFA\u5206\u7EC4","toolbar.search":"\u641C\u7D22\u6807\u9898\u3001\u7528\u6237\u540D\u3001URL\u3001\u5907\u6CE8\u3001\u6807\u7B7E\u2026","toolbar.allEntries":"\u6240\u6709\u6761\u76EE","toolbar.unsaved":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.entryCount":"{count} \u4E2A\u6761\u76EE","toolbar.filtered":"\u663E\u793A {shown} / {total} \u4E2A\u6761\u76EE","toolbar.searchInGroup":"\u5728\u201C{group}\u201D\u4E2D\u641C\u7D22\u2026","toolbar.forceSave":"\u5F3A\u5236\u4FDD\u5B58","toolbar.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","toolbar.refresh":"\u5237\u65B0","toolbar.back":"\u8FD4\u56DE","toolbar.savedToast":"\u6570\u636E\u5E93\u5DF2\u4FDD\u5B58","toolbar.lockedToast":"\u5DF2\u9501\u5B9A","tree.all":"\u6240\u6709\u6761\u76EE","tree.recycle":"\u56DE\u6536\u7AD9","tree.expand":"\u5C55\u5F00","tree.collapse":"\u6536\u8D77","tree.groups":"\u5206\u7EC4","tree.loading":"\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026","tree.selectGroup":"\u9009\u62E9\u5206\u7EC4","tree.root":"\u6839\u5206\u7EC4","list.empty":"\u6CA1\u6709\u6761\u76EE","list.emptySearch":"\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE","list.emptyHint":"\u70B9\u51FB\u201C\u65B0\u5EFA\u6761\u76EE\u201D\u5F00\u59CB","list.expired":"\u5DF2\u8FC7\u671F","list.totp":"TOTP","list.attachment":"{count} \u4E2A\u9644\u4EF6","list.newTitle":"\u65B0\u6761\u76EE","list.loading":"\u6B63\u5728\u8BFB\u53D6\u6761\u76EE\u2026","list.noSelection":"\u9009\u62E9\u4E00\u4E2A\u6761\u76EE","list.noSelectionHint":"\u4ECE\u5DE6\u4FA7\u5217\u8868\u9009\u62E9\u6761\u76EE\uFF0C\u6216\u65B0\u5EFA\u4E00\u4E2A\u3002","list.groupHint":"\u9009\u62E9\u4E00\u4E2A\u5206\u7EC4\u67E5\u770B\u6216\u7F16\u8F91\u5B83\u3002","entry.untitled":"\u672A\u547D\u540D","entry.title":"\u6807\u9898","entry.username":"\u7528\u6237\u540D","entry.password":"\u5BC6\u7801","entry.url":"\u7F51\u5740","entry.notes":"\u5907\u6CE8","entry.tags":"\u6807\u7B7E","entry.tagsPlaceholder":"\u7528\u9017\u53F7\u5206\u9694","entry.group":"\u5206\u7EC4","entry.customFields":"\u81EA\u5B9A\u4E49\u5B57\u6BB5","entry.addField":"\u6DFB\u52A0\u5B57\u6BB5","entry.fieldName":"\u5B57\u6BB5\u540D","entry.fieldValue":"\u5B57\u6BB5\u503C","entry.fieldProtected":"\u53D7\u4FDD\u62A4","entry.fieldNameRequired":"\u81EA\u5B9A\u4E49\u5B57\u6BB5\u9700\u8981\u540D\u79F0","entry.duplicateField":"\u5B57\u6BB5\u540D\u91CD\u590D\uFF1A{name}","entry.standardField":"\u4E0D\u80FD\u4F7F\u7528\u6807\u51C6\u5B57\u6BB5\u540D\uFF1A{name}","entry.expires":"\u5230\u671F","entry.expiryTime":"\u5230\u671F\u65F6\u95F4","entry.expiryRequired":"\u52FE\u9009\u5230\u671F\u540E\u9700\u8981\u8BBE\u7F6E\u65F6\u95F4","entry.advanced":"\u9AD8\u7EA7","entry.overrideUrl":"URL \u8986\u76D6","entry.icon":"\u6807\u51C6\u56FE\u6807\u7F16\u53F7","entry.iconInvalid":"\u56FE\u6807\u7F16\u53F7\u5FC5\u987B\u662F 0 \u5230 68 \u7684\u6574\u6570","entry.fgColor":"\u524D\u666F\u8272","entry.bgColor":"\u80CC\u666F\u8272","entry.colorPlaceholder":"#rrggbb","entry.attachments":"\u9644\u4EF6","entry.addAttachment":"\u6DFB\u52A0\u9644\u4EF6","entry.uploading":"\u6B63\u5728\u6DFB\u52A0\u2026","entry.attachmentExisting":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\uFF0C\u4E0A\u4F20\u4F1A\u8986\u76D6\u5B83\u3002","entry.noAttachments":"\u6CA1\u6709\u9644\u4EF6","entry.download":"\u4E0B\u8F7D","entry.deleteAttachment":"\u5220\u9664\u9644\u4EF6","entry.deleteAttachmentConfirm":"\u8981\u4ECE\u8BE5\u6761\u76EE\u79FB\u9664\u9644\u4EF6\u201C{name}\u201D\u5417\uFF1F","entry.history":"\u5386\u53F2\u7248\u672C","entry.historyEmpty":"\u6CA1\u6709\u5386\u53F2\u7248\u672C","entry.historyLoad":"\u67E5\u770B\u5386\u53F2","entry.restoreHistory":"\u6062\u590D","entry.restoreHistoryConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.historyTime":"\u65F6\u95F4","entry.save":"\u4FDD\u5B58\u6761\u76EE","entry.saving":"\u4FDD\u5B58\u4E2D\u2026","entry.delete":"\u5220\u9664\u6761\u76EE","entry.addAction":"\u65B0\u589E","entry.removeAction":"\u79FB\u9664","entry.deletePermanently":"\u6C38\u4E45\u5220\u9664","entry.deleteConfirm":"\u5C06\u201C{title}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F","entry.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restore":"\u4ECE\u56DE\u6536\u7AD9\u6062\u590D","entry.saveSuccess":"\u6761\u76EE\u5DF2\u4FDD\u5B58","entry.deleteSuccess":"\u6761\u76EE\u5DF2\u5220\u9664","entry.restoreSuccess":"\u6761\u76EE\u5DF2\u6062\u590D","entry.copyPassword":"\u590D\u5236\u5BC6\u7801","entry.showPassword":"\u663E\u793A\u5BC6\u7801","entry.hidePassword":"\u9690\u85CF\u5BC6\u7801","entry.generate":"\u751F\u6210","entry.openUrl":"\u6253\u5F00\u7F51\u5740","entry.mobileBack":"\u8FD4\u56DE\u5217\u8868","entry.modified":"\u4FEE\u6539\u65F6\u95F4\uFF1A{time}","entry.markedProtected":"\u53D7\u4FDD\u62A4\u5B57\u6BB5\u9ED8\u8BA4\u4EE5\u5BC6\u7801\u5F62\u5F0F\u663E\u793A\u3002","entry.restoreHistorySuccess":"\u5DF2\u6062\u590D\u5386\u53F2\u7248\u672C","entry.attachmentAdded":"\u9644\u4EF6\u5DF2\u6DFB\u52A0","entry.attachmentRemoved":"\u9644\u4EF6\u5DF2\u79FB\u9664","entry.historyLoadError":"\u5386\u53F2\u52A0\u8F7D\u5931\u8D25\uFF1A{message}","entry.unsavedSwitchTitle":"\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","entry.unsavedSwitch":"\u5F53\u524D\u7F16\u8F91\u5668\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u7EE7\u7EED\u5C06\u4E22\u5F03\u8FD9\u4E9B\u4FEE\u6539\u3002\u7EE7\u7EED\u5417\uFF1F","totp.title":"\u4E00\u6B21\u6027\u5BC6\u7801","totp.remaining":"{seconds} \u79D2\u540E\u5237\u65B0","totp.copy":"\u590D\u5236\u9A8C\u8BC1\u7801","totp.error":"\u65E0\u6CD5\u751F\u6210\u9A8C\u8BC1\u7801\uFF1A{message}","group.title":"\u5206\u7EC4","group.root":"\u6839\u5206\u7EC4","group.recycle":"\u56DE\u6536\u7AD9","group.notes":"\u5907\u6CE8","group.tags":"\u6807\u7B7E","group.parent":"\u4E0A\u7EA7\u5206\u7EC4","group.entries":"\u6761\u76EE","group.groups":"\u5B50\u5206\u7EC4","group.save":"\u4FDD\u5B58\u5206\u7EC4","group.delete":"\u5220\u9664\u5206\u7EC4","group.deleteConfirm":"\u5C06\u5206\u7EC4\u201C{name}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F\u5176\u4E2D\u7684\u6761\u76EE\u4E5F\u4F1A\u4E00\u8D77\u79FB\u52A8\u3002","group.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\uFF1F","group.deletePermanently":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4","group.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","group.emptyRecycleConfirm":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","group.restore":"\u6062\u590D\u5206\u7EC4","group.restoreSuccess":"\u5206\u7EC4\u5DF2\u6062\u590D","group.saveSuccess":"\u5206\u7EC4\u5DF2\u4FDD\u5B58","group.deleteSuccess":"\u5206\u7EC4\u5DF2\u5220\u9664","group.emptySuccess":"\u5DF2\u6E05\u7A7A {entries} \u4E2A\u6761\u76EE\u3001{groups} \u4E2A\u5206\u7EC4","group.rootCannotDelete":"\u6839\u5206\u7EC4\u4E0D\u80FD\u5220\u9664","group.recycleCannotDelete":"\u56DE\u6536\u7AD9\u4E0D\u80FD\u5220\u9664\uFF0C\u53EA\u80FD\u6E05\u7A7A","group.directEntries":"\u76F4\u63A5\u6761\u76EE\uFF1A{count}","group.totalEntries":"\u5168\u90E8\u6761\u76EE\uFF1A{count}","group.nameRequired":"\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A","settings.title":"\u6570\u636E\u5E93\u8BBE\u7F6E","settings.pluginTitle":"\u63D2\u4EF6\u8BBE\u7F6E","settings.general":"\u901A\u7528","settings.autoLock":"\u7A7A\u95F2\u81EA\u52A8\u9501\u5B9A\uFF08\u5206\u949F\uFF09","settings.autoLockHint":"\u8BBE\u4E3A 0 \u5173\u95ED\u81EA\u52A8\u9501\u5B9A\uFF1B\u7A7A\u95F2\u8D85\u65F6\u540E\u4F1A\u9501\u5B9A\u5BC6\u7801\u5E93\uFF0C\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\u65F6\u5148\u5C1D\u8BD5\u4FDD\u5B58\u3002","settings.autoLockInvalid":"\u8BF7\u8F93\u5165 0 \u5230 1440 \u4E4B\u95F4\u7684\u6574\u6570\u5206\u949F","settings.autoLockSaved":"\u81EA\u52A8\u9501\u5B9A\u65F6\u95F4\u5DF2\u66F4\u65B0","settings.overview":"\u6982\u89C8","settings.name":"\u540D\u79F0","settings.path":"\u8DEF\u5F84","settings.keyFile":"\u5BC6\u94A5\u6587\u4EF6","settings.format":"\u683C\u5F0F","settings.kdf":"\u5BC6\u94A5\u6D3E\u751F","settings.cipher":"\u52A0\u5BC6\u7B97\u6CD5","settings.entries":"\u6761\u76EE","settings.groups":"\u5206\u7EC4","settings.savedCredential":"\u4EE3\u7406\u51ED\u636E","settings.savedYes":"\u5DF2\u4FDD\u5B58","settings.savedNo":"\u672A\u4FDD\u5B58","settings.credentials":"\u4FEE\u6539\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6","settings.newPassword":"\u65B0\u4E3B\u5BC6\u7801","settings.confirmPassword":"\u786E\u8BA4\u65B0\u4E3B\u5BC6\u7801","settings.passwordMismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","settings.newKeyFile":"\u65B0\u5BC6\u94A5\u6587\u4EF6","settings.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","settings.removeKeyFile":"\u4E0D\u518D\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6","settings.removePassword":"\u79FB\u9664\u4E3B\u5BC6\u7801\uFF08\u4EC5\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6\uFF09","settings.passwordConflict":"\u4E0D\u80FD\u540C\u65F6\u8BBE\u7F6E\u65B0\u4E3B\u5BC6\u7801\u548C\u79FB\u9664\u4E3B\u5BC6\u7801","settings.invalidColor":"\u989C\u8272\u5FC5\u987B\u662F #RRGGBB \u683C\u5F0F","settings.applyCredentials":"\u66F4\u65B0\u5E76\u4FDD\u5B58","settings.credentialsHint":"\u7559\u7A7A\u201C\u65B0\u4E3B\u5BC6\u7801\u201D\u5219\u4FDD\u6301\u5F53\u524D\u5BC6\u7801\uFF1B\u66F4\u6539\u4F1A\u7ACB\u5373\u5199\u56DE\u6587\u4EF6\u3002\u5DF2\u8BB0\u4F4F\u7684\u4EE3\u7406\u51ED\u636E\u4F1A\u540C\u6B65\u66F4\u65B0\uFF1B\u82E5\u7F3A\u5C11\u65B0\u56E0\u5B50\u5219\u4F1A\u88AB\u79FB\u9664\uFF0C\u9700\u91CD\u65B0\u89E3\u9501\u5E76\u52FE\u9009\u8BB0\u4F4F\u3002","settings.needChange":"\u586B\u5199\u65B0\u5BC6\u7801\u3001\u65B0\u5BC6\u94A5\u6587\u4EF6\uFF0C\u6216\u52FE\u9009\u79FB\u9664\u5BC6\u94A5\u6587\u4EF6","settings.credentialsSuccess":"\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6\u5DF2\u66F4\u65B0","settings.formatKdf":"\u6587\u4EF6\u683C\u5F0F\u548C KDF","settings.version":"\u7248\u672C","settings.kdfSelect":"\u5BC6\u94A5\u6D3E\u751F","settings.applyVersion":"\u8BBE\u7F6E\u7248\u672C","settings.applyKdf":"\u8BBE\u7F6E KDF","settings.formatHint":"\u66F4\u6539\u683C\u5F0F / KDF \u4F1A\u7ACB\u5373\u4FDD\u5B58\u5E76\u91CD\u65B0\u52A0\u5BC6\u6587\u4EF6\u3002KDBX 3 \u53EA\u652F\u6301 AES-KDF\u3002","settings.versionSuccess":"\u7248\u672C\u5DF2\u66F4\u65B0","settings.kdfSuccess":"KDF \u5DF2\u66F4\u65B0","settings.maintenance":"\u7EF4\u62A4","settings.cleanup":"\u6E05\u7406\u672A\u4F7F\u7528\u7684\u6570\u636E","settings.cleanupHint":"\u6309\u5386\u53F2\u89C4\u5219\u4FEE\u526A\u5386\u53F2\u7248\u672C\uFF0C\u5E76\u79FB\u9664\u672A\u4F7F\u7528\u7684\u9644\u4EF6\u548C\u81EA\u5B9A\u4E49\u56FE\u6807\u3002","settings.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","settings.createRecycle":"\u521B\u5EFA\u56DE\u6536\u7AD9","settings.forgetCredential":"\u5220\u9664\u5DF2\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.forgetCredentialHint":"\u5220\u9664\u540E\uFF0C\u4EE3\u7406\u5DE5\u5177\u9700\u8981\u4E3B\u5BC6\u7801\u3001passwordEnv\uFF0C\u6216\u5148\u5728\u9762\u677F\u89E3\u9501\u3002","settings.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.reloadHint":"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u5185\u5B58\u4FEE\u6539\uFF0C\u91CD\u65B0\u8BFB\u53D6\u5F53\u524D\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","settings.merge":"\u5408\u5E76\u53E6\u4E00\u4E2A\u5BC6\u7801\u5E93","settings.mergePath":"\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6","settings.mergePassword":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u4E3B\u5BC6\u7801","settings.mergeKeyFile":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u5BC6\u94A5\u6587\u4EF6","settings.mergeButton":"\u5408\u5E76\u5E76\u4FDD\u5B58","settings.mergeHint":"\u4ECE\u5F53\u524D\u8BBE\u5907\u9009\u62E9\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6\uFF1B\u4E24\u4E2A\u6570\u636E\u5E93\u5FC5\u987B\u6765\u81EA\u540C\u4E00\u6839 UUID\uFF0C\u5408\u5E76\u4F1A\u6309 KeePass \u89C4\u5219\u5904\u7406\u65B0\u589E\u3001\u4FEE\u6539\u548C\u5220\u9664\u3002","settings.mergeSuccess":"\u5DF2\u5408\u5E76\u5E76\u4FDD\u5B58","settings.cleanupSuccess":"\u5DF2\u6E05\u7406\u5E76\u4FDD\u5B58","settings.forgetSuccess":"\u5DF2\u5220\u9664\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.reloadSuccess":"\u5DF2\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.confirmCleanup":"\u786E\u8BA4\u6E05\u7406\u5386\u53F2\u3001\u672A\u4F7F\u7528\u9644\u4EF6\u548C\u56FE\u6807\uFF1F","settings.confirmEmpty":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","settings.confirmForget":"\u4ECE DSH \u51ED\u636E\u5E93\u5220\u9664\u8FD9\u4E2A\u5BC6\u7801\u5E93\u7684\u4E3B\u5BC6\u7801\uFF1F","settings.confirmReload":"\u653E\u5F03\u5185\u5B58\u4E2D\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5E76\u4ECE\u78C1\u76D8\u91CD\u65B0\u8F7D\u5165\uFF1F","settings.confirm":"\u786E\u8BA4","settings.warning":"\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","settings.kdfUnavailable3":"KDBX 3 \u4F7F\u7528 AES-KDF","settings.mergePathRequired":"\u8BF7\u5148\u9009\u62E9\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} \u8F6E \xB7 \u5E76\u884C {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} \u8F6E","settings.emptySuccess":"\u56DE\u6536\u7AD9\u5DF2\u6E05\u7A7A","settings.createRecycleSuccess":"\u5DF2\u521B\u5EFA\u56DE\u6536\u7AD9","settings.noRecycle":"\u8FD9\u4E2A\u6570\u636E\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9","settings.close":"\u5173\u95ED","gen.title":"\u5BC6\u7801\u751F\u6210\u5668","gen.modePassword":"\u968F\u673A\u5BC6\u7801","gen.modePassphrase":"\u53E3\u4EE4\u77ED\u8BED","gen.length":"\u957F\u5EA6","gen.lowercase":"\u5C0F\u5199\u5B57\u6BCD","gen.uppercase":"\u5927\u5199\u5B57\u6BCD","gen.digits":"\u6570\u5B57","gen.symbols":"\u7B26\u53F7","gen.excludeAmbiguous":"\u6392\u9664\u6613\u6DF7\u6DC6\u5B57\u7B26\uFF08Il1O0o\uFF09","gen.words":"\u5355\u8BCD\u6570\u91CF","gen.separator":"\u5206\u9694\u7B26","gen.capitalize":"\u9996\u5B57\u6BCD\u5927\u5199","gen.includeNumber":"\u968F\u673A\u52A0\u5165\u4E00\u4E2A\u6570\u5B57","gen.generate":"\u751F\u6210","gen.result":"\u751F\u6210\u7ED3\u679C","gen.entropy":"\u7EA6 {bits} \u4F4D\u71B5","gen.use":"\u7528\u4E8E\u5F53\u524D\u6761\u76EE","gen.error":"\u751F\u6210\u5931\u8D25\uFF1A{message}","gen.needClass":"\u81F3\u5C11\u9009\u62E9\u4E00\u79CD\u5B57\u7B26\u7C7B\u578B","gen.regenerate":"\u91CD\u65B0\u751F\u6210","gen.copied":"\u5DF2\u590D\u5236\u751F\u6210\u7ED3\u679C","modal.close":"\u5173\u95ED","modal.unsavedWarn":"\u5173\u95ED\u6B64\u5BF9\u8BDD\u6846\u4E0D\u4F1A\u4E22\u5931\u5DF2\u7ECF\u4FDD\u5B58\u5230\u6587\u4EF6\u7684\u5185\u5BB9\u3002","common.on":"\u5F00\u542F","common.off":"\u5173\u95ED","common.copyFailed":"\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u672C\u3002","common.replace":"\u66FF\u6362","panel.agentAccessSummary":"\u4EE3\u7406\u5DE5\u5177\uFF1A\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9 {reveal}\uFF0C\u4FEE\u6539\u5BC6\u7801\u5E93 {mutations}\uFF0C\u76F4\u63A5\u4F20\u5165\u4E3B\u5BC6\u7801 {passwordArgs}\u3002\u88AB\u8BFB\u53D6\u7684\u503C\u548C\u9644\u4EF6\u5185\u5BB9\u4F1A\u8FDB\u5165\u5DE5\u5177\u7ED3\u679C\u548C\u4F1A\u8BDD\u65E5\u5FD7\u3002","panel.agentToolsDisabled":"\u4EE3\u7406\u5DE5\u5177\u5DF2\u5728\u63D2\u4EF6\u914D\u7F6E\u4E2D\u5173\u95ED\u3002","toolbar.vaults":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","toolbar.unsavedBanner":"\u6709\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF1B\u4FDD\u5B58\u6216\u653E\u5F03\u524D\u4E0D\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002","toolbar.newEntryHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u6761\u76EE","toolbar.newGroupHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u5206\u7EC4","entry.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","group.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restoreHistoryUnsavedConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u672A\u4FDD\u5B58\u7684\u5F53\u524D\u7F16\u8F91\u4F1A\u88AB\u4E22\u5F03\uFF0C\u5DF2\u4FDD\u5B58\u7684\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.replaceAttachmentTitle":"\u66FF\u6362\u9644\u4EF6","entry.replaceAttachmentConfirm":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\u201C{name}\u201D\uFF0C\u4E0A\u4F20\u4F1A\u66FF\u6362\u5B83\u3002\u7EE7\u7EED\u5417\uFF1F","entry.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u65B0\u6761\u76EE","group.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u5206\u7EC4\u201C{name}\u201D","group.edit":"\u7F16\u8F91\u5206\u7EC4","settings.agentAccess":"\u4EE3\u7406\u8BBF\u95EE","common.change":"\u66F4\u6362","panel.kdbxFile":"KDBX \u6587\u4EF6","panel.openKdbxFile":"\u6253\u5F00 KDBX \u6587\u4EF6","panel.saveLocation":"\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseSaveLocation":"\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.keyFileChoice":"\u5BC6\u94A5\u6587\u4EF6\uFF08\u53EF\u9009\uFF09","panel.chooseKeyFile":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6","panel.keyFileTarget":"\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseKeyFileTarget":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","file.fileName":"\u6587\u4EF6\u540D","file.fileNameRequired":"\u8BF7\u8F93\u5165\u6587\u4EF6\u540D","file.home":"\u4E3B\u76EE\u5F55","file.up":"\u4E0A\u4E00\u7EA7","file.showAll":"\u663E\u793A\u6240\u6709\u6587\u4EF6","file.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u5939\u2026","file.loadError":"\u65E0\u6CD5\u8BFB\u53D6\u6587\u4EF6\u5939\uFF1A{message}","file.empty":"\u6B64\u6587\u4EF6\u5939\u4E2D\u6CA1\u6709\u53EF\u663E\u793A\u7684\u9879","file.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D\u4E00\u90E8\u5206","panel.openFileHint":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\u3002","panel.saveFileHint":"\u521B\u5EFA\u540E\u53EF\u5C06\u65B0\u6570\u636E\u5E93\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.openFileHintDevice":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\uFF1B\u6587\u4EF6\u4F1A\u4E0A\u4F20\u5230 DSH Host \u7684\u4E34\u65F6\u5DE5\u4F5C\u526F\u672C\uFF0C\u4FDD\u5B58\u65F6\u5199\u56DE\u6B64\u8BBE\u5907\u6216\u63D0\u793A\u4E0B\u8F7D\u3002","panel.saveFileHintDevice":"\u521B\u5EFA\u540E\u53EF\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4FDD\u5B58 .kdbx \u6587\u4EF6\uFF1B\u79FB\u52A8\u7AEF\u4F1A\u5728\u521B\u5EFA\u540E\u63D0\u793A\u4E0B\u8F7D\u5230\u8BBE\u5907\u3002","panel.deviceSaveHint":"\u5C06\u4E0B\u8F7D {name} \u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u521B\u5EFA\u540E\u4E5F\u53EF\u4EE5\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D\u3002","panel.keyFileSaveHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.browserSession":"\u6D4F\u89C8\u5668\u4E34\u65F6\u4F1A\u8BDD","panel.securityNoteDevice":"KDBX \u5B57\u8282\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host \u7684\u79C1\u6709\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u6D4F\u89C8\u5668\u672C\u5730\u6587\u4EF6\u6216\u4E0B\u8F7D\u540E\u624D\u7B97\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteHost":"\u8BE5\u5BC6\u7801\u5E93\u4FDD\u5B58\u5728 DSH Host\uFF0C\u4FDD\u5B58\u4F1A\u76F4\u63A5\u5199\u56DE Host \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteNew":"\u65B0\u5BC6\u7801\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u76F4\u63A5\u4FDD\u5B58\u5728 DSH Host \u7684\u6301\u4E45\u5316\u76EE\u5F55\uFF0C\u65E0\u9700\u5199\u56DE\u6216\u4E0B\u8F7D\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","local.deviceFile":"\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","local.kdbxDescription":"KDBX \u6570\u636E\u5E93","local.keyFileDescription":"\u5BC6\u94A5\u6587\u4EF6","local.mergeDescription":"\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","local.pending":"\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveToDevice":"\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savingToDevice":"\u6B63\u5728\u4FDD\u5B58\u5230\u8BBE\u5907\u2026","toolbar.deviceSavedToast":"\u5DF2\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savedHostOnlyToast":"\u5DF2\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveTempTitle":"\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u8BBE\u5907\u8BF7\u4F7F\u7528\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D","toolbar.downloadCopy":"\u4E0B\u8F7D\u526F\u672C","toolbar.downloadedToast":"\u5DF2\u4E0B\u8F7D\u526F\u672C\uFF1A{name}","toolbar.unsavedToDevice":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1B\u5F53\u524D\u53EA\u4FDD\u5B58\u5728\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4E2D\u3002","toolbar.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","toolbar.browserCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","toolbar.lockUnsavedToDeviceConfirm":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u9501\u5B9A\u540E\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4F1A\u88AB\u5220\u9664\uFF0C\u672A\u4E0B\u8F7D\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002\u4ECD\u8981\u9501\u5B9A\u5417\uFF1F","toolbar.lockUnsavedToDeviceLabel":"\u4ECD\u7136\u9501\u5B9A","settings.localFile":"\u672C\u673A\u6587\u4EF6","settings.localFileHandle":"\u53EF\u5199\u56DE\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","settings.localFilePending":"\u4EC5\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","settings.temporaryCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","download.title":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.save":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.close":"\u7A0D\u540E","download.vaultHint":"\u65B0\u6570\u636E\u5E93 {name} \u5C1A\u672A\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002\u8BF7\u4FDD\u5B58\uFF0C\u5426\u5219\u9501\u5B9A\u6216\u79BB\u5F00\u540E\u4F1A\u4E22\u5931\u3002","download.keyFileHint":"\u65B0\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6 {name} \u9700\u8981\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u4E22\u5931\u540E\u5C06\u65E0\u6CD5\u89E3\u5BC6\u5BC6\u7801\u5E93\u3002","download.savedToast":"\u5DF2\u5F00\u59CB\u4E0B\u8F7D {name}","download.failed":"\u65E0\u6CD5\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1A{message}","errors.tooManyVaults":"\u540C\u65F6\u6253\u5F00\u7684\u5BC6\u7801\u5E93\u8FC7\u591A\uFF0C\u8BF7\u5148\u9501\u5B9A\u4E00\u4E2A\u3002","errors.vaultDirty":"\u5BC6\u7801\u5E93\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539\u3002","errors.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","errors.localWritePermission":"\u6CA1\u6709\u5199\u5165\u8BE5\u6587\u4EF6\u7684\u6743\u9650\u3002\u8BF7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u4F7F\u7528\u201C\u4E0B\u8F7D\u526F\u672C\u201D\u3002","errors.localPickerFailed":"\u65E0\u6CD5\u6253\u5F00\u6587\u4EF6\u9009\u62E9\u5668\uFF1A{message}","errors.localReadFailed":"\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6587\u4EF6\uFF1A{message}","errors.uploadTooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E0A\u4F20\u5927\u5C0F\u9650\u5236\uFF08{limit}\uFF09\u3002","recent.title":"\u6700\u8FD1\u4F7F\u7528\u7684\u6570\u636E\u5E93","recent.clear":"\u6E05\u9664","recent.clearConfirm":"\u6E05\u7A7A\u6700\u8FD1\u4F7F\u7528\u8BB0\u5F55\uFF1F\u8FD9\u4E0D\u4F1A\u5220\u9664\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","recent.lastOpened":"\u4E0A\u6B21\u6253\u5F00 {time}","recent.pickAgain":"\u9700\u91CD\u65B0\u9009\u62E9\u6587\u4EF6","recent.remove":"\u4ECE\u6700\u8FD1\u5217\u8868\u79FB\u9664","recent.hint":"\u6700\u8FD1\u8BB0\u5F55\u53EA\u4FDD\u5B58\u6570\u636E\u5E93\u540D\u79F0\u3001\u6587\u4EF6\u540D\u548C\u6253\u5F00\u65F6\u95F4\uFF1B\u6D4F\u89C8\u5668\u652F\u6301\u65F6\u4F1A\u8BB0\u4F4F\u6587\u4EF6\u53E5\u67C4\u4EE5\u4FBF\u76F4\u63A5\u6253\u5F00\uFF0C\u5426\u5219\u70B9\u51FB\u540E\u4F1A\u8981\u6C42\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u3002","switcher.title":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","switcher.current":"\u5F53\u524D","switcher.unlocked":"\u5DF2\u89E3\u9501","switcher.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u6253\u5F00\u8FC7\u7684\u6570\u636E\u5E93","switcher.openOther":"\u6253\u5F00\u5176\u4ED6\u6587\u4EF6\u2026","switcher.loading":"\u6B63\u5728\u8BFB\u53D6\u6700\u8FD1\u8BB0\u5F55\u2026","panel.saveFileHintHost":"\u65B0\u6570\u636E\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684 {dir} \u76EE\u5F55\uFF0C\u65E0\u9700\u4E0B\u8F7D\u3002","panel.keyFileSaveHintHost":"\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684\u540C\u4E00\u76EE\u5F55\u3002","recent.hostVault":"Host \u6587\u4EF6","files.title":"\u672C\u5730 Workspaces","files.refresh":"\u5237\u65B0","files.discover":"\u53D1\u73B0\u6587\u4EF6","files.refreshTitle":"\u91CD\u65B0\u8BFB\u53D6 {root} \u4E0B\u7684 KDBX \u6587\u4EF6","files.upload":"\u4E0A\u4F20\u6587\u4EF6","files.uploading":"\u4E0A\u4F20\u4E2D\u2026","files.uploaded":"\u5DF2\u4E0A\u4F20 {name}","files.remove":"\u4ECE\u5217\u8868\u79FB\u9664","files.removeShort":"\u79FB\u9664","files.removeCurrentTitle":"\u4ECE\u5217\u8868\u79FB\u9664\u5F53\u524D\u6587\u4EF6\uFF08\u4E0D\u5220\u9664\u78C1\u76D8\u6587\u4EF6\uFF09","files.restore":"\u6062\u590D\u5DF2\u79FB\u9664\uFF08{count}\uFF09","files.empty":"\u6CA1\u6709\u627E\u5230 .kdbx \u6587\u4EF6","files.allHidden":"\u6240\u6709\u6587\u4EF6\u90FD\u5DF2\u4ECE\u5217\u8868\u79FB\u9664","files.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026","files.selectPlaceholder":"\u9009\u62E9 KDBX \u6587\u4EF6","files.unlocked":"\u5DF2\u89E3\u9501","files.recent":"\u6700\u8FD1","files.device":"\u8BBE\u5907\u6587\u4EF6","files.plugin":"\u63D2\u4EF6\u76EE\u5F55","files.chooseHint":"\u8BF7\u4ECE\u4E0A\u65B9\u4E0B\u62C9\u9009\u62E9 KDBX \u6587\u4EF6\uFF0C\u6216\u5728\u53F3\u4FA7\u4E0A\u4F20 .kdbx \u6587\u4EF6\u3002","files.current":"\u5F53\u524D"},Us={"panel.title":"KDBX","panel.subtitle":"Local KeePass KDBX databases","panel.unlockTitle":"Unlock a vault","panel.unlockSubtitle":"Open a KDBX file from the device running this browser; the master password goes only to this Host and stays in memory by default.","panel.recent":"Recent","panel.noRecent":"No recent vaults yet","panel.openVaults":"Unlocked vaults","panel.useVault":"Switch","panel.tabUnlock":"Unlock","panel.tabCreate":"New vault","panel.newVaultAction":"Create a new KDBX vault","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"Choose a KDBX file first","panel.passwordPlaceholder":"Enter master password","panel.keyFilePlaceholder":"Key file path (optional)","panel.remember":"Remember password for agent tools","panel.rememberHint":"Stores the master password and key-file bytes in the local DSH credential store so agent tools can unlock this file; otherwise they stay only in memory.","panel.keyFileHint":"Optional; password and key file can be used together.","panel.keyFileHintHost":"Optional; the selected key file is also stored on the DSH Host and can be used with a password.","panel.unlock":"Unlock","panel.unlocking":"Unlocking\u2026","panel.creating":"Creating\u2026","panel.createTitle":"Create a new KDBX vault","panel.createName":"Database name","panel.createNamePlaceholder":"My vault","panel.createPassword":"Master password","panel.createConfirm":"Confirm master password","panel.mismatch":"The passwords do not match","panel.generateKeyFile":"Generate a new key file","panel.generateKeyFileHint":"Generates a random key file and later prompts you to save it to this device.","panel.keyFileRequired":"Choose a key file location when generating one","panel.overwrite":"Overwrite existing file","panel.overwriteKeyFile":"Overwrite existing key file","panel.create":"Create and unlock","panel.strongPassword":"Enter a master password or configure a key file","panel.securityNote":"Saves are atomic, the file mode is 600, and master passwords never enter logs.","panel.noVault":"No vault is unlocked","panel.back":"Back","panel.refreshStatus":"Refresh status","panel.credentialsUnavailable":"No DSH credential store is available in this profile, so the password cannot be remembered.","panel.openExisting":"Open","common.cancel":"Cancel","common.confirm":"Confirm","common.save":"Save","common.saving":"Saving\u2026","common.saved":"Saved","common.delete":"Delete","common.close":"Close","common.copy":"Copy","common.copied":"Copied","common.use":"Use","common.generate":"Generate","common.regenerate":"Regenerate","common.loading":"Loading\u2026","common.retry":"Retry","common.back":"Back","common.open":"Open","common.optional":"Optional","common.name":"Name","common.path":"Path","common.password":"Master password","common.error":"Something went wrong","common.dismiss":"Dismiss","common.remove":"Remove","common.add":"Add","common.confirmTitle":"Please confirm","common.discard":"Discard changes","errors.invalidCredentials":"The master password or key file is incorrect.","errors.locked":"The vault is locked. Unlock it again.","errors.fileExists":"The target file already exists.","errors.fileChanged":"The file changed on disk after unlocking. Reload it or force-save to overwrite it.","errors.fileNotFound":"The file was not found.","errors.notKdbx":"The selected file is not a KDBX database.","errors.unsupported":"This KDBX version or feature is not supported.","errors.corrupt":"The file is corrupt or cannot be decrypted.","errors.keyfile":"The key file is invalid.","errors.tooLarge":"The file exceeds the size limit.","errors.pathNotAllowed":"The path is outside the plugin allow-list.","errors.noCredentials":"A master password or key file is required.","errors.rawPasswordDisabled":"Tools cannot take a raw master password. Unlock in the vault panel or set passwordEnv.","errors.revealDisabled":"Agent reveal is disabled.","errors.mutationsDisabled":"Agent mutations are disabled.","errors.notFound":"The entry or group was not found.","errors.totp":"Could not generate TOTP: {message}","errors.generic":"Operation failed: {message}","toolbar.save":"Save","toolbar.saving":"Saving\u2026","toolbar.lock":"Lock","toolbar.settings":"Database settings","toolbar.generator":"Password generator","toolbar.newEntry":"New entry","toolbar.newGroup":"New group","toolbar.search":"Search titles, usernames, URLs, notes, tags\u2026","toolbar.allEntries":"All entries","toolbar.unsaved":"Unsaved changes","toolbar.saved":"Saved","toolbar.entryCount":"{count} entries","toolbar.filtered":"Showing {shown} of {total} entries","toolbar.searchInGroup":"Search in {group}\u2026","toolbar.forceSave":"Force save","toolbar.reload":"Reload from device file","toolbar.refresh":"Refresh","toolbar.back":"Back","toolbar.savedToast":"Database saved","toolbar.lockedToast":"Locked","tree.all":"All entries","tree.recycle":"Recycle bin","tree.expand":"Expand","tree.collapse":"Collapse","tree.groups":"Groups","tree.loading":"Loading groups\u2026","tree.selectGroup":"Select group","tree.root":"Root group","list.empty":"No entries","list.emptySearch":"No matching entries","list.emptyHint":"Use \u201CNew entry\u201D to add one","list.expired":"Expired","list.totp":"TOTP","list.attachment":"{count} attachments","list.newTitle":"New entry","list.loading":"Loading entries\u2026","list.noSelection":"Select an entry","list.noSelectionHint":"Select an entry from the list or create a new one.","list.groupHint":"Select a group to view or edit it.","entry.untitled":"Untitled","entry.title":"Title","entry.username":"Username","entry.password":"Password","entry.url":"URL","entry.notes":"Notes","entry.tags":"Tags","entry.tagsPlaceholder":"Separate with commas","entry.group":"Group","entry.customFields":"Custom fields","entry.addField":"Add field","entry.fieldName":"Field name","entry.fieldValue":"Field value","entry.fieldProtected":"Protected","entry.fieldNameRequired":"Custom fields need a name","entry.duplicateField":"Duplicate field name: {name}","entry.standardField":"Cannot use a standard field name: {name}","entry.expires":"Expires","entry.expiryTime":"Expiry time","entry.expiryRequired":"Set an expiry time when expiry is enabled","entry.advanced":"Advanced","entry.overrideUrl":"URL override","entry.icon":"Standard icon number","entry.iconInvalid":"The icon number must be an integer between 0 and 68","entry.fgColor":"Foreground color","entry.bgColor":"Background color","entry.colorPlaceholder":"#rrggbb","entry.attachments":"Attachments","entry.addAttachment":"Add attachment","entry.uploading":"Adding\u2026","entry.attachmentExisting":"An attachment with this name exists and will be replaced.","entry.noAttachments":"No attachments","entry.download":"Download","entry.deleteAttachment":"Delete attachment","entry.deleteAttachmentConfirm":"Remove attachment \u201C{name}\u201D from this entry?","entry.history":"History","entry.historyEmpty":"No history yet","entry.historyLoad":"View history","entry.restoreHistory":"Restore","entry.restoreHistoryConfirm":"Restore the snapshot from {time}? The current state will be added to history.","entry.historyTime":"Time","entry.save":"Save entry","entry.saving":"Saving\u2026","entry.delete":"Delete entry","entry.addAction":"Add","entry.removeAction":"Remove","entry.deletePermanently":"Delete permanently","entry.deleteConfirm":"Move \u201C{title}\u201D to the recycle bin?","entry.deletePermanentConfirm":"Permanently delete \u201C{title}\u201D? This cannot be undone.","entry.restore":"Restore from recycle bin","entry.saveSuccess":"Entry saved","entry.deleteSuccess":"Entry deleted","entry.restoreSuccess":"Entry restored","entry.copyPassword":"Copy password","entry.showPassword":"Show password","entry.hidePassword":"Hide password","entry.generate":"Generate","entry.openUrl":"Open URL","entry.mobileBack":"Back to list","entry.modified":"Modified: {time}","entry.markedProtected":"Protected fields are shown as password inputs by default.","entry.restoreHistorySuccess":"History restored","entry.attachmentAdded":"Attachment added","entry.attachmentRemoved":"Attachment removed","entry.historyLoadError":"Could not load history: {message}","entry.unsavedSwitchTitle":"Unsaved changes","entry.unsavedSwitch":"The current editor has unsaved changes. Continuing will discard them. Continue?","totp.title":"One-time password","totp.remaining":"Refreshes in {seconds}s","totp.copy":"Copy code","totp.error":"Could not generate code: {message}","group.title":"Group","group.root":"Root group","group.recycle":"Recycle bin","group.notes":"Notes","group.tags":"Tags","group.parent":"Parent group","group.entries":"Entries","group.groups":"Subgroups","group.save":"Save group","group.delete":"Delete group","group.deleteConfirm":"Move group \u201C{name}\u201D to the recycle bin? Its entries move with it.","group.deletePermanentConfirm":"Permanently delete group \u201C{name}\u201D and its contents?","group.deletePermanently":"Delete group permanently","group.emptyRecycle":"Empty recycle bin","group.emptyRecycleConfirm":"Permanently delete everything in the recycle bin?","group.restore":"Restore group","group.restoreSuccess":"Group restored","group.saveSuccess":"Group saved","group.deleteSuccess":"Group deleted","group.emptySuccess":"Removed {entries} entries and {groups} groups","group.rootCannotDelete":"The root group cannot be deleted","group.recycleCannotDelete":"The recycle bin cannot be deleted; empty it instead","group.directEntries":"Direct entries: {count}","group.totalEntries":"All entries: {count}","group.nameRequired":"The group name is required","settings.title":"Database settings","settings.pluginTitle":"Plugin settings","settings.general":"General","settings.autoLock":"Auto-lock after idle (minutes)","settings.autoLockHint":"Set 0 to disable. Idle vaults lock automatically after this time; dirty vaults are saved first when possible.","settings.autoLockInvalid":"Enter a whole number of minutes from 0 to 1440","settings.autoLockSaved":"Auto-lock time updated","settings.overview":"Overview","settings.name":"Name","settings.path":"Path","settings.keyFile":"Key file","settings.format":"Format","settings.kdf":"Key derivation","settings.cipher":"Cipher","settings.entries":"Entries","settings.groups":"Groups","settings.savedCredential":"Agent credential","settings.savedYes":"Saved","settings.savedNo":"Not saved","settings.credentials":"Change master password / key file","settings.newPassword":"New master password","settings.confirmPassword":"Confirm new password","settings.passwordMismatch":"The passwords do not match","settings.newKeyFile":"New key file","settings.generateKeyFile":"Generate a new key file","settings.removeKeyFile":"Stop using the key file","settings.removePassword":"Remove master password (use key file only)","settings.passwordConflict":"Cannot set a new password and remove the password at the same time","settings.invalidColor":"Colors must be in #RRGGBB format","settings.applyCredentials":"Update and save","settings.credentialsHint":"Leave the new password blank to keep the current one. Changes are written immediately. A remembered agent credential is updated when the new factors are available, or removed otherwise; unlock with Remember to store it again.","settings.needChange":"Enter a new password, a key file, or remove the key file","settings.credentialsSuccess":"Credentials updated","settings.formatKdf":"File format and KDF","settings.version":"Version","settings.kdfSelect":"Key derivation","settings.applyVersion":"Set version","settings.applyKdf":"Set KDF","settings.formatHint":"Changing format or KDF saves and re-encrypts the file immediately. KDBX 3 supports AES-KDF only.","settings.versionSuccess":"Version updated","settings.kdfSuccess":"KDF updated","settings.maintenance":"Maintenance","settings.cleanup":"Clean unused data","settings.cleanupHint":"Trim history to the database rules and remove unused attachments and custom icons.","settings.emptyRecycle":"Empty recycle bin","settings.createRecycle":"Create recycle bin","settings.forgetCredential":"Forget saved agent credential","settings.forgetCredentialHint":"After removal, agent tools need a password, passwordEnv, or an unlock in the panel.","settings.reload":"Reload from device file","settings.reloadHint":"Discard unsaved in-memory changes and reread the KDBX file on this device.","settings.merge":"Merge another vault","settings.mergePath":"Other KDBX file","settings.mergePassword":"Other vault master password","settings.mergeKeyFile":"Other vault key file","settings.mergeButton":"Merge and save","settings.mergeHint":"Choose another KDBX file from this device. Both databases must share the same root UUID; merge handles additions, edits and deletions with KeePass rules.","settings.mergeSuccess":"Merged and saved","settings.cleanupSuccess":"Cleaned and saved","settings.forgetSuccess":"Saved agent credential removed","settings.reloadSuccess":"Reloaded from the device file","settings.confirmCleanup":"Clean history, unused attachments and icons?","settings.confirmEmpty":"Permanently delete everything in the recycle bin?","settings.confirmForget":"Delete this vault\u2019s master password from the DSH credential store?","settings.confirmReload":"Discard unsaved in-memory changes and reload from disk?","settings.confirm":"Confirm","settings.warning":"This cannot be undone.","settings.kdfUnavailable3":"KDBX 3 uses AES-KDF","settings.mergePathRequired":"Choose the KDBX file to merge first","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} passes \xB7 parallelism {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} rounds","settings.emptySuccess":"Recycle bin emptied","settings.createRecycleSuccess":"Recycle bin created","settings.noRecycle":"This database has no recycle bin enabled","settings.close":"Close","gen.title":"Password generator","gen.modePassword":"Random password","gen.modePassphrase":"Passphrase","gen.length":"Length","gen.lowercase":"Lowercase letters","gen.uppercase":"Uppercase letters","gen.digits":"Digits","gen.symbols":"Symbols","gen.excludeAmbiguous":"Exclude ambiguous characters (Il1O0o)","gen.words":"Word count","gen.separator":"Separator","gen.capitalize":"Capitalize words","gen.includeNumber":"Include a random number","gen.generate":"Generate","gen.result":"Generated value","gen.entropy":"About {bits} bits of entropy","gen.use":"Use in entry","gen.error":"Generation failed: {message}","gen.needClass":"Select at least one character class","gen.regenerate":"Regenerate","gen.copied":"Generated value copied","modal.close":"Close","modal.unsavedWarn":"Closing this dialog does not discard content already saved to the file.","common.on":"on","common.off":"off","common.copyFailed":"Copy failed; select the text manually.","common.replace":"Replace","panel.agentAccessSummary":"Agent tools: reveal protected content {reveal}, edit vault content {mutations}, raw password arguments {passwordArgs}. Revealed values and attachment contents enter tool results and session logs.","panel.agentToolsDisabled":"Agent tools are disabled in the plugin configuration.","toolbar.vaults":"Vaults & history","toolbar.unsavedBanner":"There are unsaved editor changes; auto-lock is paused until you save or discard them.","toolbar.newEntryHint":"Creates and saves a new entry immediately","toolbar.newGroupHint":"Creates and saves a new group immediately","entry.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete \u201C{title}\u201D? This cannot be undone.","group.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete group \u201C{name}\u201D and its contents? This cannot be undone.","entry.restoreHistoryUnsavedConfirm":"Restore the snapshot from {time}? Unsaved edits will be discarded, and the current saved state will be added to history.","entry.replaceAttachmentTitle":"Replace attachment","entry.replaceAttachmentConfirm":"An attachment named \u201C{name}\u201D already exists and will be replaced. Continue?","entry.createSuccess":"New entry created and saved","group.createSuccess":"Group \u201C{name}\u201D created and saved","group.edit":"Edit group","settings.agentAccess":"Agent access","common.change":"Change","panel.kdbxFile":"KDBX file","panel.openKdbxFile":"Open KDBX file","panel.saveLocation":"Save location","panel.chooseSaveLocation":"Choose save location","panel.keyFileChoice":"Key file (optional)","panel.chooseKeyFile":"Choose key file","panel.keyFileTarget":"Key file location","panel.chooseKeyFileTarget":"Choose key file location","file.fileName":"File name","file.fileNameRequired":"Enter a file name","file.home":"Home","file.up":"Up","file.showAll":"Show all files","file.loading":"Loading folder\u2026","file.loadError":"Could not read folder: {message}","file.empty":"Nothing to show in this folder","file.truncated":"The listing was truncated; only the first part is shown","panel.openFileHint":"Choose a .kdbx file from the device running this browser.","panel.saveFileHint":"Save the new database to this device after creating it.","panel.openFileHintDevice":"Pick a .kdbx file from the device running this browser. It is uploaded to a temporary Host work copy; saves write back to this device or prompt for a download.","panel.saveFileHintDevice":"After creation the .kdbx file can be saved in this browser; mobile devices are prompted to download it.","panel.deviceSaveHint":"Downloads {name} to this device; after creation you can also use \u201CSave to device\u201D.","panel.keyFileSaveHint":"A random key file is generated and you will be prompted to save it to this device.","panel.browserSession":"Browser session","panel.securityNoteDevice":"KDBX bytes go only to a private temporary copy on this DSH Host; nothing reaches your device until it is written back or downloaded. Master passwords never enter logs.","panel.securityNoteHost":"This vault is stored on the DSH Host, and saves write directly back to the Host file. Master passwords never enter logs.","panel.securityNoteNew":"New vaults and their key files are stored directly in the persistent DSH Host directory; no write-back or download is needed. Master passwords never enter logs.","local.deviceFile":"File on this device","local.kdbxDescription":"KDBX database","local.keyFileDescription":"Key file","local.mergeDescription":"KDBX file to merge","local.pending":"Not saved to device yet","toolbar.saveToDevice":"Save to device","toolbar.savingToDevice":"Saving to device\u2026","toolbar.deviceSavedToast":"Saved to device","toolbar.savedHostOnlyToast":"Saved to the temporary Host copy; not on your device yet","toolbar.saveTempTitle":"Saves to the temporary Host copy; use \u201CSave to device\u201D to update your file","toolbar.downloadCopy":"Download copy","toolbar.downloadedToast":"Downloaded copy: {name}","toolbar.unsavedToDevice":"Changes are not on your device yet; they exist only in the temporary Host copy.","toolbar.localWriteFailed":"Could not write the local file: {message}","toolbar.browserCopy":"temporary browser copy","toolbar.lockUnsavedToDeviceConfirm":"Changes have not been saved to your device. Locking deletes the temporary Host copy, so undownloaded changes are lost. Lock anyway?","toolbar.lockUnsavedToDeviceLabel":"Lock anyway","settings.localFile":"Local file","settings.localFileHandle":"Writable file on this device","settings.localFilePending":"Temporary Host copy only; not saved to device","settings.temporaryCopy":"Temporary browser copy","download.title":"Save to device","download.save":"Save to device","download.close":"Later","download.vaultHint":"The new database {name} is not on your device yet. Save it now or it will be lost when this vault locks or closes.","download.keyFileHint":"The new key file {name} must be saved to your device; without it the vault cannot be decrypted.","download.savedToast":"Download started for {name}","download.failed":"Could not save to device: {message}","errors.tooManyVaults":"Too many vaults are open at once; lock one first.","errors.vaultDirty":"The vault has unsaved changes.","errors.localWriteFailed":"Could not write the local file: {message}","errors.localWritePermission":"Permission to write that file was denied. Choose the file again or use \u201CDownload copy\u201D.","errors.localPickerFailed":"Could not open the file picker: {message}","errors.localReadFailed":"Could not read the selected file: {message}","errors.uploadTooLarge":"The file exceeds the upload limit ({limit}).","recent.title":"Recent databases","recent.clear":"Clear","recent.clearConfirm":"Clear recent databases? This does not delete any KDBX files on your device.","recent.lastOpened":"Last opened {time}","recent.pickAgain":"Choose file again","recent.remove":"Remove from recent databases","recent.hint":"Recent entries store only the database name, file name and open time. Browsers that support it remember the file handle for direct reopening; otherwise you will choose the file again after clicking.","switcher.title":"Vaults & history","switcher.current":"Current","switcher.unlocked":"Unlocked","switcher.noRecent":"No recent databases yet","switcher.openOther":"Open another file\u2026","switcher.loading":"Loading recent databases\u2026","panel.saveFileHintHost":"New databases and their key files are stored on the DSH Host in {dir}; no download is needed.","panel.keyFileSaveHintHost":"The generated key file is stored in the same DSH Host directory.","recent.hostVault":"Host file","files.title":"Local Workspaces","files.refresh":"Refresh","files.discover":"Discover files","files.refreshTitle":"Reload KDBX files under {root}","files.upload":"Upload file","files.uploading":"Uploading\u2026","files.uploaded":"Uploaded {name}","files.remove":"Remove from list","files.removeShort":"Remove","files.removeCurrentTitle":"Remove the current file from the list (keeps the file on disk)","files.restore":"Restore removed ({count})","files.empty":"No .kdbx files found","files.allHidden":"All files are hidden from the list","files.loading":"Loading files\u2026","files.selectPlaceholder":"Select a KDBX file","files.unlocked":"Unlocked","files.recent":"Recent","files.device":"Device file","files.plugin":"Plugin folder","files.chooseHint":"Choose a KDBX file from the dropdown above, or upload a .kdbx file on the right.","files.current":"Current"};var za=`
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
`;var{useCallback:ze,useEffect:Ce,useMemo:ia,useRef:Ve,useState:S}=n,Ea="dshKdbx";function Ya(e){let{unlocked:s,created:t,...r}=P(e);return r}function Dt(){let[e,s]=S(()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 900px)").matches);return Ce(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let t=window.matchMedia("(max-width: 900px)"),r=()=>s(t.matches);return t.addEventListener?.("change",r),()=>t.removeEventListener?.("change",r)},[]),e}function fa(e){let s=String(e||""),t=Math.max(s.lastIndexOf("/"),s.lastIndexOf("\\"));return t>=0?s.slice(t+1):s}function Tt(e,s){return!s||!Array.isArray(e)?null:e.find(t=>t&&(s.hostPath?t.path===s.hostPath:t.fileName===s.fileName&&(t.name||"")===(s.name||"")))||null}async function Ht(e,s){let t=null,r=!1;if(e.handle){let d=await hs(e.handle);d?t={fileName:d.file.name||e.fileName,file:d.file,handle:d.handle,recentId:e.id}:(r=!0,await Fs(e.id).catch(()=>{}))}if(!t){let d=await Je({description:s("local.kdbxDescription"),extensions:[".kdbx"],writable:!0});if(!d)return{picked:null,handleCleared:r};t=d.fileName===e.fileName?{...d,recentId:e.id}:d}return{picked:t,handleCleared:r}}function zt({tt:e,config:s,initialError:t,initialLocalFile:r,initialHostTarget:d,createMode:x=!1,onOpened:u}){let y=x?"create":"unlock",[w,p]=S(r||null),[f,g]=S(d||null),[m,v]=S(""),[F,c]=S(""),[C,te]=S(""),[k,M]=S(null),[Q,ee]=S(!1),[T,X]=S(!1),[B,O]=S(t||""),[ue,ce]=S(!1),we=Ve(null),de=s&&s.vaultDir||"~/.dsh/kdbx-vaults";Ce(()=>{t&&O(t)},[t]),Ce(()=>{r&&(p(r),g(null),M(null),ee(!1),v(""),c(""))},[r]),Ce(()=>{d&&(p(null),g(d),M(null),ee(!1),v(""),c(""))},[d]),Ce(()=>{(w||f)&&y==="unlock"&&we.current?.focus()},[w,f,y]);function Ee(G){ee(G),G&&M(null)}function z(){return`${C.trim().replace(/\.kdbx$/i,"").replace(/[\\/:*?"<>|\0]/g,"").trim()||"vault"}.kdbx`}function R(){return`${z().replace(/\.kdbx$/i,"")||"vault"}.key`}async function q(){if(!ue){ce(!0),O("");try{let G=await Je({description:e("local.keyFileDescription")});if(!G)return;if(G.file.size>1024*1024){O(e("errors.keyfile"));return}M(G)}catch(G){O(I(e,G))}finally{ce(!1)}}}async function Se(G){if(G.preventDefault(),O(""),y==="unlock"){if(!w&&!f){O(e("files.chooseHint"));return}if(!m&&!k&&!(f&&f.keyFile)){O(e("errors.noCredentials"));return}}else{if(m!==F){O(e("panel.mismatch"));return}if(!m&&!k&&!Q){O(e("panel.strongPassword"));return}}if(k&&k.file.size>1024*1024){O(e("errors.keyfile"));return}X(!0);try{if(y==="unlock"){if(f){let Oe=k?await Ie(k.file):void 0,Ae=await E("unlock",{path:f.path,password:m,keyFile:k?void 0:f.keyFile||void 0,keyFileBase64:Oe}),he=Ya(Ae);oa(he.id),await Ha({id:f.recentId,fileName:he.fileName||f.fileName,name:he.name||"",size:he.fileSize??null,handle:null,hostPath:he.path||f.path,hostKeyFile:he.keyFile?.path||(k?null:f.keyFile)||null}).catch(()=>{}),v(""),c(""),u(he);return}let fe=await Ie(w.file),pe=k?await Ie(k.file):void 0,Pe=await E("openUploaded",{fileName:w.fileName,dataBase64:fe,password:m,keyFileBase64:pe}),be=Ya(Pe);ja(be.id,{fileName:w.fileName,handle:w.handle||null}),Me(be.id,{needsDownload:!1,lastError:null}),await Ha({id:w.recentId,fileName:w.fileName||w.file.name,name:be.name||"",size:w.file.size,handle:w.handle||null}).catch(()=>{}),v(""),c(""),u(be);return}let Ne=z(),ge=!Q&&k?await Ie(k.file):void 0,ae=await E("createUploaded",{fileName:Ne,name:C.trim()||void 0,password:m,keyFileBase64:ge,generateKeyFile:Q}),me=Ya(ae);oa(me.id),await Ha({fileName:me.fileName||Ne,name:me.name||C.trim()||"",size:me.fileSize??null,handle:null,hostPath:me.path,hostKeyFile:me.keyFile?.path||null}).catch(()=>{}),v(""),c(""),u(me)}catch(Ne){O(I(e,Ne))}finally{X(!1)}}let j=y==="create"?e("panel.createTitle"):f?f.fileName||fa(f.path):w?w.fileName:e("panel.unlockTitle"),Re=y==="create"?e("panel.saveFileHintHost",{dir:de}):f?f.path:e(w?"local.deviceFile":"files.chooseHint");return n.createElement("div",{className:"dsh-kdbx-unlock"},n.createElement("div",{className:"dsh-kdbx-unlock-inner"},n.createElement("div",{className:"dsh-kdbx-unlock-head"},n.createElement("strong",{title:j},j),n.createElement("span",{title:Re},Re)),B?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},B):null,n.createElement("form",{className:"dsh-kdbx-unlock-form",onSubmit:G=>{Se(G)}},y==="create"?n.createElement(n.Fragment,null,n.createElement(Z,{label:e("panel.createName")},n.createElement("input",{className:"dsh-kdbx-input",value:C,placeholder:e("panel.createNamePlaceholder"),onChange:G=>te(G.target.value),autoComplete:"off"})),n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.saveLocation")),n.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":"true"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"file",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,z()),n.createElement("span",{title:de},de))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.saveFileHintHost",{dir:de})))):null,y==="create"||w||f?n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-form-grid"},n.createElement(Z,{label:e("common.password")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",ref:we,value:m,placeholder:e("panel.passwordPlaceholder"),onChange:G=>v(G.target.value),autoComplete:y==="create"?"new-password":"current-password"})),y==="create"?n.createElement(Z,{label:e("panel.createConfirm")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",value:F,onChange:G=>c(G.target.value),autoComplete:"new-password"})):null),y==="create"?n.createElement("div",{className:"dsh-kdbx-check-grid"},n.createElement("label",{className:"dsh-kdbx-check"},n.createElement("input",{type:"checkbox",checked:Q,onChange:G=>Ee(G.target.checked)}),n.createElement("span",null,e("panel.generateKeyFile")))):null,y==="create"&&Q?n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"key",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,R()),n.createElement("span",{title:de},de))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):n.createElement(na,{tt:e,label:e("panel.keyFileChoice"),value:k?.fileName||(f?.keyFile?fa(f.keyFile):""),detail:k?e("local.deviceFile"):f?.keyFile||"",onChoose:()=>{q()},onClear:k||f?.keyFile?()=>{M(null),f?.keyFile&&g({...f,keyFile:null})}:void 0,chooseLabel:e("panel.chooseKeyFile"),hint:e(y==="create"?"panel.keyFileHintHost":"panel.keyFileHint"),disabled:ue}),n.createElement("div",{className:"dsh-kdbx-field-hint"},wa(e,s)),n.createElement("div",{className:"dsh-kdbx-unlock-note"},e(y==="create"?"panel.securityNoteNew":f?"panel.securityNoteHost":"panel.securityNoteDevice")),n.createElement("button",{type:"submit",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:T||ue},T?n.createElement(ve,{label:e(y==="create"?"panel.creating":"panel.unlocking")}):n.createElement(n.Fragment,null,n.createElement(N,{name:y==="create"?"plus":"unlock",size:15})," ",e(y==="create"?"panel.create":"panel.unlock")))):n.createElement("div",{className:"dsh-kdbx-field-hint"},e("files.chooseHint")))))}function Et({tt:e,vault:s,config:t,onVaultChange:r,onLocked:d,onQueueDownload:x,notify:u,draftGuardRef:y,sidebarHeader:w}){let p=s.id,[f,g]=S(null),[m,v]=S([]),[F,c]=S([]),[C,te]=S(0),[k,M]=S("all"),[Q,ee]=S(""),[T,X]=S(""),[B,O]=S(null),[ue,ce]=S(!1),[we,de]=S(!1),[Ee,z]=S(!0),[R,q]=S(!1),[Se,j]=S(null),[Re,G]=S(()=>new Set),[Ne,ge]=S(!1),[ae,me]=S(""),[fe,pe]=S(""),[Pe,be]=S(!1),[Oe,Ae]=S(!1),[he,Fe]=S(null),[oe,ie]=S(!1),[De,W]=S(!1),Te=Dt(),We=Ve(Te),Ue=Ve(0),i=Ve(null),H=Ve(null),h=Ve(null),[L,ne]=xa(e),ke=Ve(Date.now()),le=Ca(p),se=ze(b=>{let K=b&&typeof b=="object"?b.code:void 0;if(K==="vault-locked"){oa(p),d(I(e,b));return}if(K==="group-not-found"){M("all"),ee(""),X(""),W(!1),O(null),j(null);return}j({message:I(e,b),code:K||""}),E("info",{vault:p}).then(Y=>r(P(Y))).catch(()=>{})},[e,d,r,p]),_=ze(async()=>{try{let b=P(await E("tree",{vault:p}));g(b.tree),v(b.groups||[]),b.vault&&r(b.vault)}catch(b){se(b)}finally{z(!1)}},[p,r,se]),J=ze(async(b,K)=>{let Y=++Ue.current;de(!0);try{let _e=P(await E("list",{vault:p,groupId:b,query:K,limit:500}));if(Y!==Ue.current)return;c(_e.entries||[]),te(_e.total||0)}catch(_e){Y===Ue.current&&se(_e)}finally{Y===Ue.current&&de(!1)}},[p,se]);Ce(()=>{_()},[_]),Ce(()=>{if(!Q.trim()){X("");return}let b=setTimeout(()=>X(Q.trim()),250);return()=>clearTimeout(b)},[Q]),Ce(()=>{J(k,T)},[J,k,T]),Ce(()=>{let b=["pointerdown","keydown","wheel","touchstart","input"],K=()=>{ke.current=Date.now(),E("touch",{vault:p}).catch(Ye=>{Ye&&Ye.code==="vault-locked"&&se(Ye)})},Y=()=>{Date.now()-ke.current<15e3||K()};for(let Ye of b)window.addEventListener(Ye,Y,{passive:!0});oe&&K();let _e=oe?setInterval(()=>{K()},15e3):null;return()=>{for(let Ye of b)window.removeEventListener(Ye,Y);_e&&clearInterval(_e)}},[p,se,oe]),Ce(()=>{if(!oe)return;let b=K=>{K.preventDefault(),K.returnValue=""};return window.addEventListener("beforeunload",b),()=>window.removeEventListener("beforeunload",b)},[oe]);let Be=ia(()=>k==="all"?null:m.find(b=>b.id===k)||null,[m,k]),Xe=ia(()=>m.find(b=>b.isRoot)?.id||"",[m]),xe=ia(()=>m.find(b=>b.isRecycleBin)?.id||"",[m]),$e=ia(()=>k==="all"?null:Ma(f,k),[f,k]),ra=!!(xe&&k===xe),la=!!(s.recycleBinEnabled&&xe);Ce(()=>{Te&&!We.current&&$e&&!B&&W(!0),We.current=Te},[Te,$e,B]);async function l(){return oe?await L({title:e("entry.unsavedSwitchTitle"),message:e("entry.unsavedSwitch"),confirmLabel:e("common.discard"),danger:!0}):!0}Ce(()=>{if(y)return y.current={confirmDiscard:l},()=>{y.current&&(y.current=null)}});async function D(b){b!==k&&await l()&&(M(b),W(!1),O(null),ee(""),X(""))}function V(b){G(K=>{let Y=new Set(K);return Y.has(b)?Y.delete(b):Y.add(b),Y})}async function re(b){if(!(B&&B.id===b)&&await l()){ie(!1),W(!1),ce(!0),j(null);try{let K=P(await E("get",{vault:p,entryId:b}));O(K)}catch(K){se(K)}finally{ce(!1)}}}function $(b,K){ie(!1),W(!1),O(b),j(null),K&&r(K),_(),J(k,T)}function Ke(b){ie(!1),W(!1),O(null),j(null),b&&r(b),_(),J(k,T)}function He(b){j(null),b&&r(b),_(),J(k,T)}function Ze(b,K){j(null),W(!1),b&&r(b),K===k?(M("all"),ee(""),X(""),O(null),J("all","")):J(k,T),_()}function ca(){O(null),ie(!1),W(!1),M("all"),ee(""),X(""),j(null),J("all","")}async function Ja(b=!1){q(!0),j(null);try{let K=await ye(p,{force:b}),Y=je(p);r(K),_(),J(k,T),u(e(Y&&Y.needsDownload?"toolbar.savedHostOnlyToast":"toolbar.savedToast"))}catch(K){se(K)}finally{q(!1)}}async function Ra(){if(!R){q(!0),j(null);try{if(!await Za())return;let b=await us(p);b&&b.info&&r(b.info),_(),J(k,T),u(e("toolbar.deviceSavedToast"))}catch(b){se(b)}finally{q(!1)}}}async function Is(){if(!R){q(!0),j(null);try{if(!await Za())return;let b=await ms(p);b&&b.info&&r(b.info),u(e("toolbar.downloadedToast",{name:b.fileName}))}catch(b){se(b)}finally{q(!1)}}}async function Za(){return B&&i.current?!!await i.current():!B&&$e&&h.current&&oe?!!await h.current():!0}async function js(){if(!R){if(B&&i.current){await i.current();return}if(!B&&$e&&h.current&&oe){await h.current();return}await Ja(!1)}}async function Gs(){let b=oe;b&&!await l()||(b&&(O(null),ie(!1),W(!1),M("all"),ee(""),X("")),Ae(!0))}async function Vs(){await l()&&(O(null),W(!1))}async function Xs(){await l()&&W(!1)}async function $s(){if(!await l())return;let b=je(p);if(!(b&&b.needsDownload&&!await L({title:e("toolbar.lock"),message:e("toolbar.lockUnsavedToDeviceConfirm"),confirmLabel:e("toolbar.lockUnsavedToDeviceLabel"),danger:!0}))){q(!0);try{await E("lock",{vault:p}),oa(p),d()}catch(K){se(K),q(!1)}}}async function qs(){if(await L({title:e("settings.reload"),message:e("settings.confirmReload"),confirmLabel:e("settings.reload"),danger:!0})){q(!0),j(null);try{let K=s.temporary||je(p)?await Fa(p,{force:!0}):P(await E("reload",{vault:p,force:!0}));if(!K)return;O(null),r(K),_(),J(k,T),u(e("settings.reloadSuccess"))}catch(K){se(K)}finally{q(!1)}}}async function Ws(){if(!Xe||R||!await l())return;let b=Be&&!Be.isRecycleBin?Be.id:Xe;q(!0),j(null);try{let K=P(await E("createEntry",{vault:p,groupId:b,fields:{Title:e("list.newTitle")}})),Y=await ye(p);W(!1),O(K),ee(""),X(""),k!==b&&M(b),r(Y),_(),J(k==="all"?"all":b,""),u(e("entry.createSuccess"))}catch(K){se(K)}finally{q(!1)}}async function Qa(){if(!Xe||Pe)return;let b=ae.trim();if(!b){pe(e("group.nameRequired"));return}let K=Be&&!Be.isRecycleBin?Be.id:Xe;be(!0),pe("");try{let Y=P(await E("createGroup",{vault:p,parentId:K,name:b})),_e=await ye(p),Ye=new Set(m.map(Aa=>Aa.id)),Pa=(Y.groups||[]).find(Aa=>!Ye.has(Aa.id));g(Y.tree),v(Y.groups||[]),r(_e),ge(!1),me(""),pe(""),W(!1),O(null),ee(""),X(""),Pa&&(M(Pa.id),J(Pa.id,"")),_(),u(e("group.createSuccess",{name:b}))}catch(Y){Y&&Y.code==="vault-locked"||pe(I(e,Y)),se(Y)}finally{be(!1)}}async function _s(){!Xe||R||ra||await l()&&(me(""),pe(""),ge(!0))}let Ys=C>F.length?e("toolbar.filtered",{shown:F.length,total:C}):e("toolbar.entryCount",{count:C}),Js=e(T?"list.emptySearch":"list.empty"),Zs=e(T?"toolbar.search":"list.emptyHint"),es=Be?e("toolbar.searchInGroup",{group:Be.isRecycleBin?e("tree.recycle"):Be.name||e("group.title")}):e("toolbar.search");return n.createElement("div",{className:`dsh-kdbx-app${B?" dsh-kdbx-has-detail":De&&$e?" dsh-kdbx-show-group-detail":""}`},n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},w),n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},n.createElement("section",{className:"dsh-kdbx-listpane","aria-label":e("panel.title")},n.createElement("div",{className:"dsh-kdbx-list-head"},n.createElement("select",{className:"dsh-kdbx-input dsh-kdbx-mobile-groups","aria-label":e("tree.selectGroup"),value:k,onChange:b=>{D(b.target.value)}},n.createElement("option",{value:"all"},e("tree.all")),m.map(b=>n.createElement("option",{key:b.id,value:b.id},`${"\xA0".repeat(Math.max(0,(b.depth||0)*2))}${b.isRecycleBin?e("tree.recycle"):b.name||e("group.title")}`))),n.createElement("div",{className:"dsh-kdbx-search-wrap"},n.createElement("span",{className:"dsh-kdbx-search-icon"},n.createElement(N,{name:"search",size:15})),n.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-search",value:Q,placeholder:es,"aria-label":es,onChange:b=>ee(b.target.value),spellCheck:!1})),n.createElement("div",{className:"dsh-kdbx-list-meta"},n.createElement("span",{className:"dsh-kdbx-muted"},Ys),n.createElement("div",{className:"dsh-kdbx-list-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:R||!Xe||ra,title:e("toolbar.newGroupHint"),onClick:()=>{_s()}},n.createElement(N,{name:"folder",size:13})," ",e("toolbar.newGroup")),Be?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("group.edit"),onClick:()=>W(!0)},n.createElement(N,{name:"settings",size:13})," ",e("group.edit")):null))),n.createElement("div",{className:"dsh-kdbx-list-scroll","aria-busy":we},we&&F.length===0?n.createElement(ve,{label:e("list.loading")}):F.length===0?n.createElement(ta,{icon:T?"search":"file",title:Js,hint:Zs}):F.map(b=>{let K=aa(e,b),Y=rs(b,K);return n.createElement("button",{type:"button",className:"dsh-kdbx-entry-row",key:b.id,"data-selected":B&&B.id===b.id?"true":void 0,onClick:()=>{re(b.id)}},n.createElement("span",{className:"dsh-kdbx-entry-avatar","aria-hidden":"true"},(K||"?").trim().charAt(0).toUpperCase()||"?"),n.createElement("span",{className:"dsh-kdbx-entry-main"},n.createElement("span",{className:"dsh-kdbx-entry-title"},K),n.createElement("span",{className:"dsh-kdbx-entry-sub"},Y),b.expired||b.hasTotp||b.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-entry-badges"},b.expired?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-warn"},e("list.expired")):null,b.hasTotp?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-accent"},e("list.totp")):null,b.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-badge"},e("list.attachment",{count:b.attachmentCount})):null):null))})))),n.createElement("main",{className:"dsh-kdbx-main"},n.createElement("div",{className:"dsh-kdbx-mainbar"},n.createElement("div",{className:"dsh-kdbx-mainbar-info"},n.createElement("div",{className:"dsh-kdbx-mainbar-title",title:s.name||s.fileName},n.createElement("span",null,s.name||s.fileName||e("panel.title")),s.dirty||oe?n.createElement("span",{className:"dsh-kdbx-status-dot"},e("toolbar.unsaved")):null,le&&le.needsDownload?n.createElement("span",{className:"dsh-kdbx-status-dot dsh-kdbx-status-dot-accent"},e("local.pending")):null),n.createElement("div",{className:"dsh-kdbx-mainbar-path",title:s.temporary?le?.fileName||s.fileName:s.path},s.temporary?`${le?.fileName||s.fileName||""} \xB7 ${le?.handle?e("local.deviceFile"):e("toolbar.browserCopy")}`:s.path)),n.createElement("div",{className:"dsh-kdbx-mainbar-actions"},n.createElement("div",{className:"dsh-kdbx-mainbar-tools"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:R||!s.dirty&&!oe,title:s.temporary&&le&&!le.handle?e("toolbar.saveTempTitle"):e("toolbar.save"),onClick:()=>{js()}},R?n.createElement(ve,{label:e("toolbar.saving")}):n.createElement(n.Fragment,null,n.createElement(N,{name:"save",size:14})," ",e("toolbar.save"))),s.temporary&&le&&!le.handle?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-accent",title:e("toolbar.saveToDevice"),disabled:R,onClick:()=>{Ra()}},n.createElement(N,{name:"download",size:14})," ",e("toolbar.saveToDevice")):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.generator"),"aria-label":e("toolbar.generator"),onClick:()=>Fe({onUse:null})},n.createElement(N,{name:"refresh",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.generator"))),n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.settings"),"aria-label":e("toolbar.settings"),onClick:()=>{Gs()}},n.createElement(N,{name:"settings",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.settings"))),n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.lock"),disabled:R,onClick:()=>{$s()}},n.createElement(N,{name:"lock",size:14})," ",e("toolbar.lock"))),n.createElement("div",{className:"dsh-kdbx-mainbar-entry-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mainbar-add",disabled:R||!Xe||ra,title:e("toolbar.newEntryHint"),onClick:()=>{Ws()}},n.createElement(N,{name:"plus",size:13})," ",e("entry.addAction")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-danger",disabled:R||!B||ue,title:e("entry.delete"),onClick:()=>{H.current?.()}},n.createElement(N,{name:"trash",size:13})," ",e("entry.removeAction"))))),Se?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(N,{name:"warning",size:15}),n.createElement("span",null,Se.message),Se.code==="file-changed"?n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:R,onClick:()=>{Ja(!0)}},e("toolbar.forceSave")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:R,onClick:()=>{qs()}},e("toolbar.reload"))):null,n.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.dismiss"),"aria-label":e("common.dismiss"),onClick:()=>j(null)},n.createElement(N,{name:"close",size:14}))):null,le&&le.lastError?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(N,{name:"warning",size:15}),n.createElement("span",null,I(e,le.lastError)),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:R,onClick:()=>{Is()}},e("toolbar.downloadCopy")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:R,onClick:()=>{Ra()}},e("toolbar.saveToDevice"))):le&&le.needsDownload?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(N,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedToDevice")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:R,onClick:()=>{Ra()}},e("toolbar.saveToDevice"))):null,oe?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(N,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedBanner"))):null,n.createElement("section",{className:"dsh-kdbx-detail","aria-label":B?aa(e,B):e("group.title")},ue&&!B?n.createElement(ta,{icon:"key",title:e("common.loading")}):B?n.createElement(As,{key:B.id,tt:e,vault:s,entry:B,groups:m,recycleId:xe,recycleAvailable:la,onChanged:$,onDeleted:Ke,notify:u,onOpenGenerator:b=>Fe({onUse:b}),onError:se,onBackToList:()=>{Vs()},onDirtyChange:ie,saveRef:i,deleteRef:H}):$e&&(!Te||De)?n.createElement(Bs,{key:$e.id,tt:e,vault:s,group:$e,groups:m,recycleId:xe,recycleAvailable:la,onChanged:He,onDeleted:Ze,notify:u,onError:se,onBackToList:()=>{Xs()},onDirtyChange:ie,saveRef:h}):n.createElement(ta,{icon:"key",title:e("list.noSelection"),hint:e(k==="all"?"list.noSelectionHint":"list.groupHint")}))),Ne?n.createElement(Qe,{title:e("toolbar.newGroup"),onClose:()=>ge(!1),tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>ge(!1)},e("common.cancel")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:Pe,onClick:()=>{Qa()}},Pe?n.createElement(ve,{label:e("common.saving")}):e("common.add")))},fe?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},fe):null,n.createElement(Z,{label:e("common.name")},n.createElement("input",{className:"dsh-kdbx-input","data-autofocus":!0,value:ae,onChange:b=>{me(b.target.value),fe&&pe("")},onKeyDown:b=>{b.key==="Enter"&&(b.preventDefault(),Qa())},autoComplete:"off"}))):null,he!==null?n.createElement(Ks,{tt:e,notify:u,onUse:he.onUse||void 0,onClose:()=>Fe(null)}):null,Oe?n.createElement(Ms,{tt:e,vault:s,config:t,onQueueDownload:x,notify:u,onError:se,onChanged:He,onReloaded:ca,onClose:()=>Ae(!1)}):null,ne)}function Rt({tt:e}){let[s,t]=S(!0),[r,d]=S(""),[x,u]=S({}),[y,w]=S([]),[p,f]=S(null),[g,m]=S(""),[v,F]=S(""),[c,C]=S([]),[te,k]=S(""),[M,Q]=S(!1),[ee,T]=S(null),[X,B]=S(null),[O,ue]=S([]),[ce,we]=S([]),[de,Ee]=S(""),[z,R]=S(!1),[q,Se]=S(""),[j,Re]=S(()=>new Set(Xa())),[G,Ne]=S(!1),[ge,ae]=S(!1),[me,fe]=S(!1),[pe,Pe]=S(!1),be=Ve(null),Oe=Ve(null),Ae=Ve(null),he=Ve(0);Ae.current=p;let Fe=ze(l=>{l&&(F(l),be.current&&clearTimeout(be.current),be.current=setTimeout(()=>F(""),2600))},[]),oe=ze(l=>{!l||typeof l.dataBase64!="string"||C(D=>[...D,l])},[]),ie=ze(l=>{!l||!l.temporary||je(l.id)||ja(l.id,{fileName:l.fileName,handle:null,needsDownload:!!l.dirty})},[]);Ce(()=>()=>{be.current&&clearTimeout(be.current)},[]);let De=ze(async()=>{let l=P(await E("status")),D=l.config||{},V=ys();if(V!==null&&D.autoLockMinutes!==V)try{let re=P(await E("updateSettings",{autoLockMinutes:V}));re&&re.config&&(D=re.config)}catch{}return u(D),w(l.vaults||[]),D.workspacesRoot&&Ee(D.workspacesRoot),{...l,config:D}},[]),W=ze(async()=>{R(!0);try{let l=P(await E("listWorkspaceVaults"));return we(l.files||[]),l.root&&Ee(l.root),Se(""),l}catch(l){return Se(I(e,l)),null}finally{R(!1)}},[e]),Te=ze(()=>{Cs().then(ue).catch(()=>{})},[]);Ce(()=>{let l=()=>{W()};return window.addEventListener("focus",l),()=>window.removeEventListener("focus",l)},[W]),Ce(()=>{let l=!0;return(async()=>{try{let[D,V]=await Promise.all([De(),W()]);if(!l)return;let re=D.vaults||[];if(re.length>0){let $=re[re.length-1];ie($),f($)}else{let $=V&&V.files||[],Ke=new Set(Xa()),He=$.find(Ze=>!Ke.has(Ze.path)&&Ze.source==="workspaces")||$.find(Ze=>!Ke.has(Ze.path));He&&B({path:He.path,fileName:He.fileName,keyFile:null})}}catch(D){l&&d(I(e,D))}finally{l&&t(!1)}})(),Te(),()=>{l=!1}},[De,W,Te,e,ie]);let We=ze(l=>{ie(l),f(l),fe(!1),m(""),T(null),B(null),w(D=>[...D.filter(re=>re.id!==l.id),l]),Te(),W()},[ie,Te,W]),Ue=ze(l=>{l&&l.temporary?ie(l):l&&l.id&&oa(l.id),f(l),fe(!1),m(""),T(null),B(null)},[ie]),i=ze(l=>{let D=Ae.current;f(null),fe(!1),m(typeof l=="string"?l:""),D&&!D.temporary&&D.path?(T(null),B({path:D.path,fileName:D.fileName||fa(D.path),keyFile:D.keyFile?.path||null})):(B(null),T(null)),De().catch(()=>{}),W()},[De,W]),H=ze(l=>{f(D=>D?{...D,...l}:l)},[]),h=ze(async()=>{let l=Oe.current;return l&&typeof l.confirmDiscard=="function"?!!await l.confirmDiscard():!0},[]),L=ia(()=>{let l=[...y];return p&&!l.some(D=>D.id===p.id)&&l.push(p),l},[y,p]),ne=ia(()=>ce.filter(l=>!j.has(l.path)),[ce,j]);async function ke(l){p&&l.id===p.id||await h()&&Ue(l)}async function le(l,D){if(!await h())return!1;let V=++he.current;return fe(!1),m(""),T(null),B({path:l.path,fileName:l.fileName||fa(l.path),keyFile:l.keyFile||null,recentId:D}),f(null),De().then(re=>{if(he.current!==V||Ae.current)return;let $=(re.vaults||[]).find(Ke=>Ke.path===l.path);$&&(B(null),T(null),f($),m(""))}).catch(()=>{}),!0}async function se(l){if(!(!l||l==="local")){if(fe(!1),he.current+=1,l.startsWith("open:")){let D=l.slice(5),V=L.find(re=>re.id===D);V&&await ke(V);return}if(l.startsWith("host:")){let D=l.slice(5),V=L.find($=>$.path===D);if(V){await ke(V);return}let re=ce.find($=>$.path===D)||(X&&X.path===D?X:null);await le({path:D,fileName:re?.fileName||fa(D),keyFile:re?.keyFile||null});return}if(l.startsWith("recent:")){let D=l.slice(7),V=O.find($=>$.id===D);if(!V)return;let re=Tt(L,V);if(re){await ke(re);return}if(V.hostPath){await le({path:V.hostPath,fileName:V.fileName,keyFile:V.hostKeyFile||null},V.id);return}if(!await h())return;ae(!0),m("");try{let{picked:$,handleCleared:Ke}=await Ht(V,e);if(Ke&&ue(Ze=>Ze.map(ca=>ca.id===V.id?{...ca,handle:null}:ca)),!$)return;let He=Number(x&&x.maxUploadBytes)||0;if(He&&$.file.size>He){m(e("errors.uploadTooLarge",{limit:da(He)}));return}B(null),T($),f(null)}catch($){m(I(e,$))}finally{ae(!1)}}}}async function _(){if(!G){Ne(!0);try{let l=await Je({description:e("local.kdbxDescription"),extensions:[".kdbx"]});if(!l)return;let D=Number(x&&x.maxUploadBytes)||0;if(D&&l.file.size>D){Fe(e("errors.uploadTooLarge",{limit:da(D)}));return}let V=await Ie(l.file),$=P(await E("uploadVault",{fileName:l.fileName,dataBase64:V})).file;if(!$||!$.path)throw new Error("Upload did not return a file path");Re(Ke=>{if(!Ke.has($.path))return Ke;let He=new Set(Ke);return He.delete($.path),Ta([...He]),He}),await W(),Fe(e("files.uploaded",{name:$.fileName})),await le({path:$.path,fileName:$.fileName,keyFile:null})}catch(l){Fe(I(e,l))}finally{Ne(!1)}}}async function J(){await h()&&(he.current+=1,fe(!0),m(""),T(null),B(null),f(null),De().catch(()=>{}))}function Be(l){Re(D=>{if(D.has(l))return D;let V=new Set(D);return V.add(l),Ta([...V]),V})}function Xe(){Re(new Set(Ta([])))}let xe=c[0]||null;async function $e(){if(!(!xe||M)){Q(!0),k("");try{sa(xe.fileName,xe.dataBase64),xe.vaultId&&Me(xe.vaultId,{fileName:xe.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),typeof xe.onSaved=="function"&&xe.onSaved(),Fe(e("download.savedToast",{name:xe.fileName})),C(l=>l.slice(1))}catch(l){k(I(e,l))}finally{Q(!1)}}}function ra(){M||(k(""),C(l=>l.slice(1)))}if(s)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,za),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(ta,{icon:"shield",title:e("common.loading")})));if(r)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,za),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(ta,{icon:"warning",title:e("common.error"),hint:r}),n.createElement("div",{className:"dsh-kdbx-detail-footer"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",onClick:()=>{d(""),t(!0),Promise.all([De(),W()]).catch(l=>d(I(e,l))).finally(()=>t(!1))}},e("common.retry")))));let la=n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-sidebar-head"},n.createElement("span",{className:"dsh-kdbx-sidebar-head-title"},e("files.title")),n.createElement("span",{className:"dsh-kdbx-sidebar-head-path",title:de},de),q?n.createElement("div",{className:"dsh-kdbx-workspace-empty",role:"alert"},q):null),n.createElement("div",{className:"dsh-kdbx-filelist","aria-label":e("files.title")},z&&ce.length===0?n.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.loading")):ne.length===0&&ce.length>0?n.createElement("div",{className:"dsh-kdbx-filelist-empty"},n.createElement("span",null,e("files.allHidden")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Xe},e("files.restore",{count:j.size}))):ne.length===0?n.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.empty")):ne.map(l=>{let D=L.find($=>$.path===l.path),V=!!(p&&p.path===l.path||X&&X.path===l.path),re=l.source==="plugin"?`${l.fileName} \xB7 ${e("files.plugin")}`:l.relative||l.fileName;return n.createElement("div",{className:"dsh-kdbx-file-rowwrap","data-current":V?"true":void 0,key:l.path},n.createElement("button",{type:"button",className:"dsh-kdbx-file-row",title:l.path,onClick:()=>{se(D?`open:${D.id}`:`host:${l.path}`)}},n.createElement(N,{name:D?"unlock":"file",size:13}),n.createElement("span",{className:"dsh-kdbx-file-row-name"},re)),n.createElement("button",{type:"button",className:"dsh-kdbx-file-row-remove",title:e("files.remove"),"aria-label":`${e("files.remove")} ${l.fileName}`,onClick:()=>Be(l.path)},n.createElement(N,{name:"close",size:12})))})));return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,za),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement("header",{className:"dsh-kdbx-globalbar"},n.createElement("div",{className:"dsh-kdbx-global-heading"},n.createElement("span",{className:"dsh-kdbx-global-icon","aria-hidden":"true"},n.createElement(N,{name:"shield",size:18})),n.createElement("span",{className:"dsh-kdbx-global-title"},e("panel.title"))),n.createElement("div",{className:"dsh-kdbx-global-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.refreshTitle",{root:de}),disabled:z,onClick:()=>{W()}},n.createElement(N,{name:"refresh",size:12})," ",e("files.discover")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:G,onClick:()=>{_()}},G?n.createElement(ve,{label:e("files.uploading")}):n.createElement(n.Fragment,null,n.createElement(N,{name:"upload",size:12})," ",e("files.upload"))),j.size>0?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Xe},e("files.restore",{count:j.size})):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("settings.pluginTitle"),onClick:()=>Pe(!0)},n.createElement(N,{name:"settings",size:12})," ",e("toolbar.settings")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-global-newvault",onClick:()=>{J()}},n.createElement(N,{name:"plus",size:12})," ",e("panel.newVaultAction")))),p?n.createElement(Et,{key:p.id,tt:e,vault:p,config:x,onVaultChange:H,onLocked:i,onQueueDownload:oe,notify:Fe,draftGuardRef:Oe,sidebarHeader:la}):n.createElement("div",{className:"dsh-kdbx-app dsh-kdbx-locked"},n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},la),n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},n.createElement(ta,{icon:"key",title:e("panel.unlockTitle"),hint:e("files.chooseHint")})),n.createElement("main",{className:"dsh-kdbx-main"},n.createElement(zt,{tt:e,config:x,initialError:g,initialLocalFile:ee,initialHostTarget:X,createMode:me,onOpened:We}))),xe?n.createElement(Qe,{title:e("download.title"),onClose:ra,tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:M,onClick:ra},e("download.close")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:M,onClick:()=>{$e()}},M?n.createElement(ve,{label:e("common.saving")}):e("download.save")))},te?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},te):null,n.createElement("p",{className:"dsh-kdbx-confirm-text"},xe.message||e("download.vaultHint",{name:xe.fileName})),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"download",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,xe.fileName),n.createElement("span",null,e("local.deviceFile"))))):null,pe?n.createElement(Ls,{tt:e,config:x,onConfigChange:u,notify:Fe,onClose:()=>Pe(!1)}):null,n.createElement(zs,{message:v})))}var Pt="dsh-kdbx",At=["slots","locale"];function Bt(e){e.effect(()=>e.locale.register(Ea,{zh:Os,en:Us}),"dsh-kdbx: dictionaries");let s=e.locale.bind(Ea),t=ss(s);e.effect(()=>e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"dsh-kdbx",order:22,label:()=>s("panel.title"),locale:Ea},({size:r})=>n.createElement(N,{name:"key",size:typeof r=="number"?r:16}))),"dsh-kdbx: sidebar entry"),e.effect(()=>e.slots.inject("main",()=>e.slots.register({name:"main",key:"dsh-kdbx",locale:Ea},()=>n.createElement(Rt,{tt:t}))),"dsh-kdbx: main panel")}

    return module.exports;
  }
});
