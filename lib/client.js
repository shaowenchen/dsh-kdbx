window.__ModuleLoader__.load({
  id: 'dsh-kdbx',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var _t=Object.create;var xa=Object.defineProperty;var Yt=Object.getOwnPropertyDescriptor;var Jt=Object.getOwnPropertyNames;var Zt=Object.getPrototypeOf,Qt=Object.prototype.hasOwnProperty;var es=(e,t)=>{for(var s in t)xa(e,s,{get:t[s],enumerable:!0})},Qa=(e,t,s,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Jt(t))!Qt.call(e,o)&&o!==s&&xa(e,o,{get:()=>t[o],enumerable:!(r=Yt(t,o))||r.enumerable});return e};var ma=(e,t,s)=>(s=e!=null?_t(Zt(e)):{},Qa(t||!e||!e.__esModule?xa(s,"default",{value:e,enumerable:!0}):s,e)),as=e=>Qa(xa({},"__esModule",{value:!0}),e);var Ps={};es(Ps,{apply:()=>Es,inject:()=>Hs,name:()=>Ts});module.exports=as(Ps);var n=ma(require("react"),1);var ts="api/dsh.kdbx";var la=["Title","UserName","Password","URL","Notes"],ss={"invalid-credentials":"errors.invalidCredentials","vault-locked":"errors.locked","file-exists":"errors.fileExists","file-changed":"errors.fileChanged","file-not-found":"errors.fileNotFound","not-kdbx":"errors.notKdbx","unsupported-format":"errors.unsupported","unsupported-feature":"errors.unsupported","file-corrupt":"errors.corrupt","invalid-keyfile":"errors.keyfile","too-large":"errors.tooLarge","path-not-allowed":"errors.pathNotAllowed","raw-password-disabled":"errors.rawPasswordDisabled","reveal-disabled":"errors.revealDisabled","mutations-disabled":"errors.mutationsDisabled","entry-not-found":"errors.notFound","group-not-found":"errors.notFound","attachment-not-found":"errors.notFound","custom-icon-not-found":"errors.notFound","too-many-vaults":"errors.tooManyVaults","vault-dirty":"errors.vaultDirty","local-write-failed":"errors.localWriteFailed","local-permission":"errors.localWritePermission","local-picker-failed":"errors.localPickerFailed","local-read-failed":"errors.localReadFailed"};function ns(e,t){let s=typeof e=="string"?e:"";if(!t||typeof t!="object")return s;for(let[r,o]of Object.entries(t))s=s.split(`{${r}}`).join(o==null?"":String(o));return s}function et(e){return(t,s)=>{let r;try{r=typeof e=="function"?e(t):void 0}catch{r=void 0}return(r==null||r==="")&&(r=t),ns(r,s)}}function V(e,t){let s=t&&typeof t=="object"?t.code:void 0,r=t instanceof Error?t.message:String(t??"");if(s==="attachment-exists")return e("entry.attachmentExisting");let o=s?ss[s]:void 0;return o?e(o,{message:r}):/key file|keyfile/i.test(r)?e("errors.keyfile"):/not a KDBX|BadSignature/i.test(r)?e("errors.notKdbx"):/password|InvalidKey|credential/i.test(r)&&/incorrect|invalid/i.test(r)?e("errors.invalidCredentials"):e("errors.generic",{message:r})}async function B(e,t={}){let s;try{s=await fetch(ts,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify({op:e,...t})})}catch(o){throw Object.assign(new Error(o instanceof Error?o.message:"Network request failed"),{code:"network"})}let r;try{r=await s.json()}catch{r=void 0}if(!s.ok||!r||r.ok===!1){let o=new Error(r&&typeof r.error=="string"?r.error:`Request failed (${s.status})`);throw o.code=r&&typeof r.code=="string"?r.code:"http-failed",o.details=r&&r.details,o.status=s.status,o}return r}function M(e){if(!e||typeof e!="object"||Array.isArray(e))return e;let{ok:t,...s}=e;return s}function Ra(e){return[...new Set(String(e||"").split(/[,;]/).map(t=>t.trim()).filter(Boolean))]}function at(e){if(!e)return"";let t=new Date(e);if(Number.isNaN(t.getTime()))return"";let s=r=>String(r).padStart(2,"0");return`${t.getFullYear()}-${s(t.getMonth()+1)}-${s(t.getDate())}T${s(t.getHours())}:${s(t.getMinutes())}`}function tt(e){if(!e)return null;let t=new Date(e);return Number.isNaN(t.getTime())?null:t.toISOString()}function fa(e){if(!e)return"";let t=new Date(e);if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString()}catch{return t.toISOString()}}function ra(e){let t=Number(e);return!Number.isFinite(t)||t<0?"":t<1024?`${t} B`:t<1024*1024?`${Math.round(t/1024*10)/10} KiB`:`${Math.round(t/1024/1024*10)/10} MiB`}function ea(e,t){return(typeof t?.title=="string"?t.title:"").trim()?t.title:(typeof t?.username=="string"?t.username:"").trim()?t.username:(typeof t?.url=="string"?t.url:"").trim()?t.url:e("entry.untitled")}function st(e,t){for(let s of[e?.username,e?.url])if(typeof s=="string"&&!(!s.trim()||s===t))return s;return"\u2014"}async function za(e){if(typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let s=document.execCommand("copy");return document.body.removeChild(t),s}catch{return!1}}function ga(e){return new Promise((t,s)=>{let r=new FileReader;r.onerror=()=>s(r.error||new Error("Could not read the file")),r.onload=()=>{let o=typeof r.result=="string"?r.result:"",h=o.indexOf(",");t(h>=0?o.slice(h+1):o)},r.readAsDataURL(e)})}function Ba(e){let t=atob(String(e||"")),s=new Uint8Array(t.length);for(let r=0;r<t.length;r+=1)s[r]=t.charCodeAt(r);return s}function aa(e,t){let s=Ba(t),r=new Blob([s]),o=URL.createObjectURL(r),h=document.createElement("a");h.href=o,h.download=e,h.rel="noopener",document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e4)}function Aa(e,t){if(!e||!t)return null;if(e.id===t)return e;for(let s of e.groups||[]){let r=Aa(s,t);if(r)return r}return null}function nt(e,t){return t?t.algorithm==="AES-KDF"?e("settings.kdfSummaryAes",{rounds:t.rounds??0}):e("settings.kdfSummaryArgon",{algorithm:t.algorithm||"unknown",memory:t.memoryMiB??"?",iterations:t.iterations??"?",parallelism:t.parallelism??"?"}):""}function ka(e,t){if(!t||t.agentTools===!1)return e("panel.agentToolsDisabled");let s=r=>e(r?"common.on":"common.off");return e("panel.agentAccessSummary",{reveal:s(t.allowAgentReveal),mutations:s(t.allowAgentMutations),passwordArgs:s(t.allowPasswordInTools)})}var rs=ma(require("react"),1);var{useCallback:rt,useSyncExternalStore:os}=rs,ca=new Map,Ka=new Set;function ot(){for(let e of[...Ka])try{e()}catch{}}function Me(e,t){let s=new Error(t||e);return s.code=e,s}function it(e){return e?{code:typeof e.code=="string"&&e.code?e.code:"local-write-failed",message:e instanceof Error?e.message:String(e)}:null}function Ma(){if(typeof window>"u")return!1;let e=typeof navigator<"u"?String(navigator.userAgent||""):"";if(/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(e)||typeof navigator<"u"&&navigator.userAgentData&&navigator.userAgentData.mobile)return!0;try{if(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)return!0}catch{}return!1}function is(){return typeof window<"u"&&typeof window.showOpenFilePicker=="function"&&!Ma()}function La(){return typeof window<"u"&&typeof window.showSaveFilePicker=="function"&&!Ma()}function ds({accept:e,multiple:t=!1}={}){return new Promise((s,r)=>{if(typeof document>"u"||!document.body){r(Me("local-picker-failed","The browser file picker is unavailable"));return}let o=document.createElement("input");o.type="file",o.style.position="fixed",o.style.left="-10000px",o.style.top="0",o.style.width="1px",o.style.height="1px",o.style.opacity="0",e&&(o.accept=e),o.multiple=!!t;let h=!1,c=null,C=()=>{let m=o.files&&o.files[0];return m?{fileName:m.name,file:m,handle:null}:null},b=()=>{c&&clearTimeout(c),c=setTimeout(()=>{let m=C();k(m||null)},500)},u=()=>{c&&clearTimeout(c),typeof window<"u"&&window.removeEventListener("focus",b),o.remove()},k=m=>{h||(h=!0,u(),s(m))};o.addEventListener("change",()=>{k(C())}),o.addEventListener("cancel",()=>k(null)),document.body.appendChild(o),typeof window<"u"&&window.addEventListener("focus",b);try{o.click()}catch(m){k(null),r(Me("local-picker-failed",m instanceof Error?m.message:String(m)))}})}function dt(e,t){if(!(!Array.isArray(t)||t.length===0))return[{description:e||"Files",accept:{"application/octet-stream":t}}]}async function lt(e){if(!e||typeof e.queryPermission!="function")return;let t=await e.queryPermission({mode:"readwrite"});if(t!=="granted"&&typeof e.requestPermission=="function"&&(t=await e.requestPermission({mode:"readwrite"})),t!=="granted")throw Me("local-permission","Write permission for the local file was denied")}async function We({description:e,extensions:t,writable:s=!1,multiple:r=!1}={}){if(is())try{let h={multiple:!!r,excludeAcceptAllOption:!1};s&&(h.mode="readwrite");let c=dt(e,t);c&&(h.types=c);let C=await window.showOpenFilePicker(h),b=r?C:[C[0]],u=[];for(let k of b){if(!k)continue;let m;try{m=await k.getFile()}catch(y){throw Me("local-read-failed",y instanceof Error?y.message:String(y))}let v=k;if(s)try{await lt(k)}catch{v=null}u.push({fileName:k.name||m.name,file:m,handle:v})}return r?u:u[0]||null}catch(h){if(h&&h.name==="AbortError")return null;if(h&&h.code)throw h;if(!(h&&["TypeError","SecurityError","NotSupportedError","NotAllowedError"].includes(h.name)))throw Me("local-picker-failed",h instanceof Error?h.message:String(h))}let o=!Ma()&&Array.isArray(t)&&t.length>0?t.join(","):void 0;try{return await ds({accept:o,multiple:r})}catch(h){throw h&&h.code?h:Me("local-picker-failed",h instanceof Error?h.message:String(h))}}async function ct({suggestedName:e,description:t,extensions:s}={}){if(!La())return null;try{let r={suggestedName:e||"vault.kdbx"},o=dt(t,s);o&&(r.types=o);let h=await window.showSaveFilePicker(r);return{fileName:h.name,handle:h}}catch(r){if(r&&r.name==="AbortError"||r&&["TypeError","SecurityError","NotSupportedError"].includes(r.name))return null;throw Me("local-picker-failed",r instanceof Error?r.message:String(r))}}async function Ie(e){try{return await ga(e)}catch(t){throw Me("local-read-failed",t instanceof Error?t.message:String(t))}}async function pt(e){if(!e||typeof e.getFile!="function")return null;let t=!0;try{if(typeof e.requestPermission=="function"){let r=await e.requestPermission({mode:"readwrite"});if(t=r==="granted",!t&&(r=await e.requestPermission({mode:"read"}),r!=="granted"))return null}else if(typeof e.queryPermission=="function"){let r=await e.queryPermission({mode:"readwrite"});if(t=r==="granted",!t&&(r=await e.queryPermission({mode:"read"}),r!=="granted"))return null}return{file:await e.getFile(),handle:t?e:null}}catch{return null}}async function ya(e,t){if(!e||typeof e.createWritable!="function")throw Me("local-write-failed","The local file is not writable");try{await lt(e);let s=Ba(t),r=await e.createWritable();try{await r.write(new Blob([s])),await r.close()}catch(o){try{await r.abort?.()}catch{}throw o}}catch(s){if(s&&s.code)throw s;let r=s&&s.name;throw r==="NotAllowedError"||r==="SecurityError"?Me("local-permission","Write permission for the local file was denied"):Me("local-write-failed",s instanceof Error?s.message:String(s))}}function $e(e){return ca.get(e)||null}function ls(e){return Ka.add(e),()=>Ka.delete(e)}function Le(e,t={}){if(!e)return null;let r={...ca.get(e)||{id:e,fileName:"vault.kdbx",handle:null,needsDownload:!1,lastError:null,lastSyncedAt:null},...t,id:e};return ca.set(e,r),ot(),r}function Ua(e,{fileName:t,handle:s,needsDownload:r}={}){if(!e)return null;let o=ca.get(e);return Le(e,{fileName:t||o?.fileName||"vault.kdbx",handle:s!==void 0?s:o?.handle??null,...r!==void 0?{needsDownload:!!r}:{}})}function oa(e){e&&ca.delete(e)&&ot()}function va(e){let t=rt(r=>ls(r),[]),s=rt(()=>$e(e),[e]);return os(t,s,()=>null)}async function bt(e,t,s){let r=$e(e);if(r){if(!r.handle){Le(e,{fileName:t&&t.fileName||r.fileName,needsDownload:!0});return}try{let o=s&&typeof s=="object"?s:null;(!o||typeof o.dataBase64!="string")&&(o=M(await B("exportBytes",{vault:e}))),await ya(r.handle,o.dataBase64),Le(e,{fileName:o.fileName||r.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(o){Le(e,{needsDownload:!0,lastError:it(o)})}}}async function Ne(e,{force:t=!1}={}){let s=$e(e),r=M(await B("save",{vault:e,force:!!t,...s&&s.handle?{includeData:!0}:{}})),{exported:o,...h}=r;return await bt(e,h,o),h}async function wa(e){await bt(e,null,null)}async function ht(e,{force:t=!1}={}){let s=$e(e),r=M(await B("save",{vault:e,force:!!t})),o=M(await B("exportBytes",{vault:e,force:!!t})),h=o.fileName||s?.fileName||r.fileName||"vault.kdbx";if(s&&s.handle)try{await ya(s.handle,o.dataBase64),Le(e,{fileName:h,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(c){throw Le(e,{needsDownload:!0,lastError:it(c)}),c}else aa(h,o.dataBase64),s&&Le(e,{fileName:h,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()});return{info:r,fileName:h}}async function ut(e,{force:t=!1}={}){let s=$e(e),r=M(await B("save",{vault:e,force:!!t})),o=M(await B("exportBytes",{vault:e,force:!!t})),h=o.fileName||s?.fileName||r.fileName||"vault.kdbx";return aa(h,o.dataBase64),s&&Le(e,{fileName:h,...s.handle?{}:{needsDownload:!1,lastError:null}}),{info:r,fileName:h}}async function Na(e,{force:t=!0}={}){let s=$e(e),r,o=null;if(s&&s.handle)try{r=await s.handle.getFile()}catch(C){throw Me("local-read-failed",C instanceof Error?C.message:String(C))}else{let C=await We({description:"KDBX",extensions:[".kdbx"],writable:!0});if(!C)return null;r=C.file,o=C.handle||null}let h=await Ie(r),c=M(await B("reloadUploaded",{vault:e,dataBase64:h,force:!!t}));return Le(e,{fileName:r.name||s?.fileName||c.fileName,handle:o||s?.handle||null,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),c}var xt="dsh-kdbx.recents.v2",mt="dsh-kdbx.hidden-files.v1",cs="dsh-kdbx",Ca="file-handles";var je,Oa;function $a(){try{if(typeof window>"u"||!window.localStorage)return[];let e=JSON.parse(window.localStorage.getItem(mt)||"[]");return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()!==""))]:[]}catch{return[]}}function Sa(e){let t=[...new Set((Array.isArray(e)?e:[]).filter(s=>typeof s=="string"&&s.trim()!==""))];try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(mt,JSON.stringify(t))}catch{}return t}function ps(){try{if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID()}catch{}return`r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function bs(e){if(!e||typeof e!="object"||typeof e.id!="string"||!e.id.trim()||typeof e.fileName!="string"||!e.fileName.trim())return null;let t=typeof e.lastOpenedAt=="string"?e.lastOpenedAt:null,s=Number(e.size),r=typeof e.hostPath=="string"&&e.hostPath.trim()?e.hostPath.trim():null,o=typeof e.hostKeyFile=="string"&&e.hostKeyFile.trim()?e.hostKeyFile.trim():null;return{id:e.id,fileName:e.fileName,name:typeof e.name=="string"?e.name:"",size:Number.isFinite(s)&&s>=0?s:null,lastOpenedAt:t,hostPath:r,hostKeyFile:o}}function ja(){if(je)return je;try{if(typeof window>"u"||!window.localStorage)return je=[],je;let e=window.localStorage.getItem(xt);if(!e)return je=[],je;let t=JSON.parse(e),s=Array.isArray(t)?t.map(bs).filter(Boolean):[];s.sort((r,o)=>String(o.lastOpenedAt||"").localeCompare(String(r.lastOpenedAt||""))),je=s.slice(0,10)}catch{je=[]}return je}function ft(e){je=e.slice(0,10);try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(xt,JSON.stringify(je))}catch{}}function hs(){return typeof indexedDB>"u"?Promise.resolve(null):(Oa||(Oa=new Promise(e=>{try{let t=indexedDB.open(cs,1);t.onupgradeneeded=()=>{let s=t.result;s.objectStoreNames.contains(Ca)||s.createObjectStore(Ca)},t.onsuccess=()=>{let s=t.result;s.onversionchange=()=>{try{s.close()}catch{}},e(s)},t.onerror=()=>e(null),t.onblocked=()=>e(null)}catch{e(null)}})),Oa)}async function Ga(e,t){let s=await hs();return s?new Promise(r=>{try{let o=s.transaction(Ca,e),h=o.objectStore(Ca),c=t(h),C=null;c&&(c.onsuccess=()=>{C=c.result??null}),o.oncomplete=()=>r(e==="readonly"?C:!0),o.onerror=()=>r(null),o.onabort=()=>r(null)}catch{r(null)}}):null}function Ia(e){return Ga("readonly",t=>t.get(e))}async function us(e,t){await Ga("readwrite",s=>s.put(t,e))}async function gt(e){await Ga("readwrite",t=>t.delete(e))}async function kt(){let e=ja(),t=[];for(let s of e){let r=s.hostPath?null:await Ia(s.id);t.push({...s,handle:r||null})}return t}async function Fa({id:e,fileName:t,name:s,size:r,handle:o,hostPath:h,hostKeyFile:c}={}){let C=typeof t=="string"&&t.trim()?t.trim():"vault.kdbx",b=typeof h=="string"&&h.trim()?h.trim():null,u=c!==void 0,k=typeof c=="string"&&c.trim()?c.trim():null,m=[...ja()],v=-1;if(typeof e=="string"&&e&&(v=m.findIndex(w=>w.id===e)),v<0&&b&&(v=m.findIndex(w=>w.hostPath===b)),v<0)if(o){for(let w=0;w<m.length;w+=1){if(m[w].hostPath)continue;let U=await Ia(m[w].id);if(U)try{if(U===o||typeof U.isSameEntry=="function"&&await U.isSameEntry(o)){v=w;break}}catch{}}if(v<0){let w=m.findIndex(U=>!U.hostPath&&U.fileName===C);w>=0&&(await Ia(m[w].id)||(v=w))}}else v=m.findIndex(w=>!w.hostPath&&w.fileName===C);let y;v>=0?(y=m[v].id,m.splice(v,1)):typeof e=="string"&&e?y=e:y=ps();let f=Number(r),g={id:y,fileName:C,name:typeof s=="string"?s:"",size:Number.isFinite(f)&&f>=0?f:null,lastOpenedAt:new Date().toISOString(),...b?{hostPath:b}:{},...b&&u?{hostKeyFile:k}:{}};m.unshift(g);let E=m.slice(0,10),z=m.slice(10);ft(E);for(let w of z)await gt(w.id);return o&&await us(y,o),{...g,handle:o||null}}function yt(e,t){let s=typeof e=="string"&&e.trim()?e.trim():"";if(!s)return!1;let r=typeof t=="string"&&t.trim()?t.trim():null,o=!1,h=ja().map(c=>c.hostPath!==s||(c.hostKeyFile||null)===r?c:(o=!0,{...c,hostKeyFile:r}));return o&&ft(h),o}async function vt(e){e&&await gt(e)}var a=ma(require("react"),1);var i=ma(require("react"),1),{useCallback:wt,useEffect:xs,useId:ms,useRef:Va,useState:fs}=i,pa=[],A={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"},Nt={key:i.createElement(i.Fragment,null,i.createElement("circle",{cx:"8",cy:"15",r:"4",...A}),i.createElement("path",{d:"M11 12 20 3M16 7l2 2M18 5l2 2",...A})),shield:i.createElement(i.Fragment,null,i.createElement("path",{d:"M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6Z",...A}),i.createElement("path",{d:"m9 12 2 2 4-4",...A})),folder:i.createElement(i.Fragment,null,i.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",...A})),folderOpen:i.createElement(i.Fragment,null,i.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H3Z",...A}),i.createElement("path",{d:"M3 11h18l-2 8H5Z",...A})),trash:i.createElement(i.Fragment,null,i.createElement("path",{d:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",...A})),lock:i.createElement(i.Fragment,null,i.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...A}),i.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3",...A})),unlock:i.createElement(i.Fragment,null,i.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...A}),i.createElement("path",{d:"M8 10V7a4 4 0 0 1 7-2.6",...A})),save:i.createElement(i.Fragment,null,i.createElement("path",{d:"M5 3h11l3 3v15H5Z",...A}),i.createElement("path",{d:"M8 3v6h8V3M8 21v-7h8v7",...A})),plus:i.createElement("path",{d:"M12 5v14M5 12h14",...A}),minus:i.createElement("path",{d:"M5 12h14",...A}),search:i.createElement(i.Fragment,null,i.createElement("circle",{cx:"11",cy:"11",r:"7",...A}),i.createElement("path",{d:"m20 20-4-4",...A})),copy:i.createElement(i.Fragment,null,i.createElement("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2",...A}),i.createElement("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",...A})),eye:i.createElement(i.Fragment,null,i.createElement("path",{d:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",...A}),i.createElement("circle",{cx:"12",cy:"12",r:"3",...A})),eyeOff:i.createElement(i.Fragment,null,i.createElement("path",{d:"M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.4A17 17 0 0 0 2 12s4 7 10 7c1.3 0 2.5-.3 3.6-.8",...A}),i.createElement("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2",...A})),download:i.createElement(i.Fragment,null,i.createElement("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16",...A})),upload:i.createElement(i.Fragment,null,i.createElement("path",{d:"M12 21V9M7 14l5-5 5 5M4 3h16",...A})),close:i.createElement("path",{d:"M6 6l12 12M18 6 6 18",...A}),settings:i.createElement(i.Fragment,null,i.createElement("circle",{cx:"12",cy:"12",r:"3",...A}),i.createElement("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1",...A})),back:i.createElement("path",{d:"M15 5l-7 7 7 7",...A}),chevronRight:i.createElement("path",{d:"M9 6l6 6-6 6",...A}),chevronDown:i.createElement("path",{d:"M6 9l6 6 6-6",...A}),file:i.createElement(i.Fragment,null,i.createElement("path",{d:"M6 3h8l4 4v14H6Z",...A}),i.createElement("path",{d:"M14 3v4h4",...A}),i.createElement("path",{d:"M9 12h6M9 16h6",...A})),clock:i.createElement(i.Fragment,null,i.createElement("circle",{cx:"12",cy:"12",r:"9",...A}),i.createElement("path",{d:"M12 7v5l3 2",...A})),info:i.createElement(i.Fragment,null,i.createElement("circle",{cx:"12",cy:"12",r:"9",...A}),i.createElement("path",{d:"M12 11v6",...A}),i.createElement("circle",{cx:"12",cy:"8",r:"1",fill:"currentColor"})),refresh:i.createElement(i.Fragment,null,i.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7M20 3v5h-5",...A})),warning:i.createElement(i.Fragment,null,i.createElement("path",{d:"M12 3 2 21h20Z",...A}),i.createElement("path",{d:"M12 9v5",...A}),i.createElement("circle",{cx:"12",cy:"17.5",r:"1",fill:"currentColor"})),eyeKey:i.createElement(i.Fragment,null,i.createElement("circle",{cx:"7",cy:"16",r:"4",...A}),i.createElement("path",{d:"M10 13 21 2M16 7l2 2M18 5l2 2",...A})),home:i.createElement(i.Fragment,null,i.createElement("path",{d:"M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",...A})),arrowUp:i.createElement("path",{d:"M12 19V5M6 11l6-6 6 6",...A})};function N({name:e,size:t=16,className:s}){return i.createElement("svg",{className:s,width:t,height:t,viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},Nt[e]||Nt.key)}function Ct(e){return e?[...e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true"):[]}function ta({title:e,children:t,footer:s,onClose:r,wide:o=!1,tt:h}){let c=Va(null),C=Va(r);C.current=r;let b=ms();return xs(()=>{let u=typeof document<"u"?document.activeElement:null,k=c.current;if(!k)return;pa.push(b);let m=k.querySelector("[data-autofocus]")||Ct(k)[0];m&&typeof m.focus=="function"&&m.focus();let v=y=>{if(pa[pa.length-1]!==b)return;if(y.key==="Escape"){y.preventDefault(),y.stopPropagation(),C.current?.();return}if(y.key!=="Tab")return;let f=Ct(k);if(f.length===0){y.preventDefault();return}let g=f[0],E=f[f.length-1];y.shiftKey&&document.activeElement===g?(y.preventDefault(),E.focus()):!y.shiftKey&&document.activeElement===E&&(y.preventDefault(),g.focus())};return document.addEventListener("keydown",v,!0),()=>{document.removeEventListener("keydown",v,!0);let y=pa.lastIndexOf(b);y>=0&&pa.splice(y,1),u&&typeof u.focus=="function"&&document.contains(u)&&u.focus()}},[]),i.createElement("div",{className:"dsh-kdbx-modal-layer",role:"presentation",onMouseDown:u=>{u.target===u.currentTarget&&C.current?.()}},i.createElement("div",{ref:c,className:`dsh-kdbx-modal${o?" dsh-kdbx-modal-wide":""}`,role:"dialog","aria-modal":"true","aria-labelledby":b},i.createElement("header",{className:"dsh-kdbx-modal-header"},i.createElement("h2",{id:b,className:"dsh-kdbx-modal-title"},e),i.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn","aria-label":h?h("modal.close"):"Close",title:h?h("modal.close"):"Close",onClick:()=>C.current?.()},i.createElement(N,{name:"close",size:16}))),i.createElement("div",{className:"dsh-kdbx-modal-body"},t),s?i.createElement("footer",{className:"dsh-kdbx-modal-footer"},s):null))}function gs({tt:e,title:t,message:s,confirmLabel:r,danger:o=!1,onConfirm:h,onCancel:c}){return i.createElement(ta,{title:t||e("common.confirmTitle"),onClose:c,tt:e,footer:i.createElement(i.Fragment,null,i.createElement("button",{type:"button",className:"dsh-kdbx-btn","data-autofocus":!0,onClick:c},e("common.cancel")),i.createElement("button",{type:"button",className:`dsh-kdbx-btn ${o?"dsh-kdbx-btn-danger":"dsh-kdbx-btn-primary"}`,onClick:h},r||e("common.confirm")))},i.createElement("p",{className:"dsh-kdbx-confirm-text"},s))}function ba(e){let[t,s]=fs(null),r=Va(null),o=wt(C=>new Promise(b=>{r.current=b,s(C)}),[]),h=wt(C=>{let b=r.current;r.current=null,s(null),b&&b(C)},[]),c=t?i.createElement(gs,{tt:e,...t,onConfirm:()=>h(!0),onCancel:()=>h(!1)}):null;return[o,c]}function St({message:e}){return e?i.createElement("div",{className:"dsh-kdbx-toast",role:"status","aria-live":"polite"},i.createElement(N,{name:"shield",size:15}),i.createElement("span",null,e)):null}function Te({label:e}){return i.createElement("span",{className:"dsh-kdbx-spinner-wrap",role:"status"},i.createElement("span",{className:"dsh-kdbx-spinner","aria-hidden":"true"}),e?i.createElement("span",null,e):null)}function ia({icon:e="key",title:t,hint:s}){return i.createElement("div",{className:"dsh-kdbx-empty"},i.createElement("div",{className:"dsh-kdbx-empty-icon"},i.createElement(N,{name:e,size:24})),i.createElement("div",{className:"dsh-kdbx-empty-title"},t),s?i.createElement("div",{className:"dsh-kdbx-empty-hint"},s):null)}function ae({label:e,hint:t,children:s}){return i.createElement("label",{className:"dsh-kdbx-field"},i.createElement("span",{className:"dsh-kdbx-field-label"},e),s,t?i.createElement("span",{className:"dsh-kdbx-field-hint"},t):null)}function sa({tt:e,label:t,value:s,detail:r,onChoose:o,onClear:h,chooseLabel:c,hint:C,prominent:b=!1,disabled:u=!1,readOnly:k=!1}){let m=s?String(s).split(/[\\/]/).pop():"";return i.createElement("div",{className:"dsh-kdbx-field"},i.createElement("span",{className:"dsh-kdbx-field-label"},t),s?i.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":b?"true":void 0},i.createElement("span",{className:"dsh-kdbx-file-icon"},i.createElement(N,{name:"file",size:17})),i.createElement("div",{className:"dsh-kdbx-file-meta"},i.createElement("strong",{title:m},m),i.createElement("span",{title:r||s},r||s)),k?null:i.createElement("div",{className:"dsh-kdbx-file-actions"},i.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:u,onClick:o},e("common.change")),h?i.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),disabled:u,onClick:h},i.createElement(N,{name:"close",size:14})):null)):i.createElement("button",{type:"button",className:`dsh-kdbx-file-choose${b?" dsh-kdbx-file-choose-prominent":""}`,disabled:u,onClick:o},i.createElement(N,{name:"folder",size:17}),i.createElement("span",null,c)),C?i.createElement("span",{className:"dsh-kdbx-field-hint"},C):null)}function Ye({checked:e,onChange:t,label:s,title:r}){return i.createElement("label",{className:"dsh-kdbx-switch",title:r},i.createElement("input",{type:"checkbox",role:"switch",checked:e,onChange:o=>t(o.target.checked)}),i.createElement("span",{className:"dsh-kdbx-switch-track","aria-hidden":"true"},i.createElement("span",null)),i.createElement("span",{className:"dsh-kdbx-switch-label"},s))}var{useCallback:ks,useEffect:_e,useRef:ua,useState:X}=a,ys=/^#[0-9a-fA-F]{6}$/;function ha(e){let s=(Array.isArray(e.fields)?e.fields:[]).filter(r=>!la.includes(r.name)).map((r,o)=>({key:`${r.name||"field"}-${o}`,name:r.name,value:r.value??"",protected:!!r.protected}));return{title:e.title??"",username:e.username??"",password:e.password??"",url:e.url??"",notes:e.notes??"",tags:(e.tags||[]).join(", "),customFields:s,groupId:e.groupId||"",expires:!!e.expires,expiryTime:at(e.expiryTime),overrideUrl:e.overrideUrl??"",icon:e.icon??0,fgColor:e.fgColor??"",bgColor:e.bgColor??""}}async function Tt(e,t,s,r){await za(e)?s(t("common.copied")):r(t("common.copyFailed"))}function vs({tt:e,vault:t,entryId:s,notify:r}){let[o,h]=X(null),[c,C]=X(0),[b,u]=X(Date.now()),[k,m]=X(""),v=ua(!1),y=ks(async()=>{if(!v.current){v.current=!0;try{let E=M(await B("totp",{vault:t.id,entryId:s}));h(E),C(Date.now()+Math.max(0,Number(E.remaining)||0)*1e3),u(Date.now()),m("")}catch(E){m(V(e,E))}finally{v.current=!1}}},[t.id,s,e]);if(_e(()=>{y();let E=setInterval(()=>u(Date.now()),500);return()=>clearInterval(E)},[y]),_e(()=>{o&&b>=c&&y()},[b,c,o,y]),k)return a.createElement("section",{className:"dsh-kdbx-totp dsh-kdbx-totp-error","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14})," ",e("totp.title")),a.createElement("div",{className:"dsh-kdbx-error-text"},e("totp.error",{message:k})));if(!o)return a.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14})," ",e("totp.title")),a.createElement(Te,{label:e("common.loading")}));let f=Math.max(0,Math.ceil((c-b)/1e3)),g=Math.max(0,Math.min(100,f/Math.max(1,o.period)*100));return a.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(N,{name:"clock",size:14}),a.createElement("span",null,e("totp.title")),o.issuer?a.createElement("span",{className:"dsh-kdbx-muted"},"\xB7 ",o.issuer):null),a.createElement("div",{className:"dsh-kdbx-totp-row"},a.createElement("span",{className:"dsh-kdbx-totp-code"},o.code),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("totp.copy"),"aria-label":e("totp.copy"),onClick:()=>{Tt(o.code,e,r,r)}},a.createElement(N,{name:"copy",size:15})),a.createElement("span",{className:"dsh-kdbx-muted"},e("totp.remaining",{seconds:f}))),a.createElement("div",{className:"dsh-kdbx-progress",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":Math.round(g)},a.createElement("span",{style:{width:`${g}%`}})))}function Ht({tt:e,vault:t,entry:s,groups:r,recycleId:o,recycleAvailable:h=!0,onChanged:c,onDeleted:C,notify:b,onOpenGenerator:u,onError:k,onBackToList:m,onDirtyChange:v,saveRef:y}){let[f,g]=X(()=>ha(s)),[E,z]=X(!1),[w,U]=X(!1),[se,H]=X(""),[_,P]=X(!1),[O,J]=X(null),[me,le]=X(!1),[Ce,de]=X(""),[ge,S]=X(!1),L=ua(null),ce=ua(0),[te,he]=ba(e),ke=!!(o&&s.groupId===o),Se=ke||!h,$=JSON.stringify(f)!==JSON.stringify(ha(s));_e(()=>{typeof v=="function"&&v($)},[$,v]),_e(()=>()=>{typeof v=="function"&&v(!1)},[v]);let Q=d=>g(D=>({...D,...d})),He=()=>{ce.current+=1,g(d=>({...d,customFields:[...d.customFields,{key:`new-field-${ce.current}`,name:"",value:"",protected:!1}]}))},ye=d=>{g(D=>({...D,customFields:D.customFields.filter((j,x)=>x!==d)}))},ie=(d,D)=>{g(j=>({...j,customFields:j.customFields.map((x,ne)=>ne===d?{...x,...D}:x)}))};function fe(){let d=[],D=new Set(la);for(let Y of f.customFields){let re=Y.name.trim();if(!re){if(Y.value!=="")return{error:e("entry.fieldNameRequired")};continue}if(la.includes(re))return{error:e("entry.standardField",{name:re})};if(D.has(re))return{error:e("entry.duplicateField",{name:re})};D.add(re),d.push({name:re,value:Y.value,protected:!!Y.protected})}if(f.expires&&!f.expiryTime)return{error:e("entry.expiryRequired")};let j=Number(f.icon);if(!Number.isInteger(j)||j<0||j>68)return{error:e("entry.iconInvalid")};for(let Y of[f.fgColor,f.bgColor]){let re=Y.trim();if(re&&!ys.test(re))return{error:e("settings.invalidColor")}}let x=new Set(d.map(Y=>Y.name)),W=(s.fields||[]).map(Y=>Y.name).filter(Y=>!la.includes(Y)).filter(Y=>!x.has(Y)),ue={fields:[{name:"Title",value:f.title},{name:"UserName",value:f.username},{name:"Password",value:f.password},{name:"URL",value:f.url},{name:"Notes",value:f.notes},...d],removeFields:W,tags:Ra(f.tags),expires:!!f.expires,expiryTime:f.expiryTime?tt(f.expiryTime):null,overrideUrl:f.overrideUrl.trim()||null,icon:j,fgColor:f.fgColor.trim()||null,bgColor:f.bgColor.trim()||null};return f.groupId&&f.groupId!==s.groupId&&(ue.groupId=f.groupId),{patch:ue}}async function ze(){if(w)return!1;H("");let d=fe();if(d.error)return H(d.error),!1;U(!0);try{let D=M(await B("updateEntry",{vault:t.id,entryId:s.id,patch:d.patch})),j=M(await Ne(t.id));return g(ha(D)),J(null),c(D,j),b(e("entry.saveSuccess")),!0}catch(D){return H(V(e,D)),k(D),!1}finally{U(!1)}}async function Fe(){H(""),U(!0);try{let d=M(await B("restoreEntry",{vault:t.id,entryId:s.id})),D=M(await Ne(t.id));g(ha(d)),c(d,D),b(e("entry.restoreSuccess"))}catch(d){H(V(e,d)),k(d)}finally{U(!1)}}async function Ee(){let d=ea(e,s);if(await te({title:e("entry.delete"),message:ke?e("entry.deletePermanentConfirm",{title:d}):h?e("entry.deleteConfirm",{title:d}):e("entry.deleteNoRecycleConfirm",{title:d}),confirmLabel:e(Se?"entry.deletePermanently":"common.delete"),danger:!0})){H(""),U(!0);try{await B("deleteEntry",{vault:t.id,entryId:s.id,permanent:Se});let j=M(await Ne(t.id));b(e("entry.deleteSuccess")),C(j)}catch(j){H(V(e,j)),k(j)}finally{U(!1)}}}async function ve(){le(!0),de("");try{let d=M(await B("history",{vault:t.id,entryId:s.id,reveal:!1}));J(d.history||[])}catch(d){de(e("entry.historyLoadError",{message:V(e,d)}))}finally{le(!1)}}function we(){let d=!_;P(d),d&&O===null&&ve()}async function q(d){let D=fa(d.times?.lastModTime||d.lastModTime)||"\u2014";if(await te({title:e("entry.history"),message:$?e("entry.restoreHistoryUnsavedConfirm",{time:D}):e("entry.restoreHistoryConfirm",{time:D}),confirmLabel:e("entry.restoreHistory")})){H(""),U(!0);try{let x=M(await B("restoreHistory",{vault:t.id,entryId:s.id,index:d.index})),ne=M(await Ne(t.id));g(ha(x)),c(x,ne),b(e("entry.restoreHistorySuccess")),await ve()}catch(x){H(V(e,x)),k(x)}finally{U(!1)}}}async function pe(d){let D=d.target.files&&d.target.files[0];if(d.target.value="",!D)return;let j=(s.attachments||[]).some(x=>x.name===D.name);if(!(j&&!await te({title:e("entry.replaceAttachmentTitle"),message:e("entry.replaceAttachmentConfirm",{name:D.name}),confirmLabel:e("common.replace"),danger:!0}))){H(""),S(!0);try{let x=await ga(D),ne=M(await B("addAttachment",{vault:t.id,entryId:s.id,name:D.name,dataBase64:x,overwrite:j})),W=M(await Ne(t.id));c(ne.entry,W),b(e("entry.attachmentAdded"))}catch(x){H(V(e,x)),k(x)}finally{S(!1)}}}async function Ae(d){H("");try{let D=M(await B("getAttachment",{vault:t.id,entryId:s.id,name:d}));aa(d,D.dataBase64)}catch(D){H(V(e,D)),k(D)}}async function be(d){if(await te({title:e("entry.deleteAttachment"),message:e("entry.deleteAttachmentConfirm",{name:d}),confirmLabel:e("common.delete"),danger:!0})){H(""),S(!0);try{let j=M(await B("deleteAttachment",{vault:t.id,entryId:s.id,name:d})),x=M(await Ne(t.id));c(j.entry,x),b(e("entry.attachmentRemoved"))}catch(j){H(V(e,j)),k(j)}finally{S(!1)}}}function Ue(){if(typeof u=="function"){u(d=>{g(D=>({...D,password:d})),z(!0)});return}B("generatePassword",{length:20}).then(d=>{g(D=>({...D,password:d.value})),z(!0)}).catch(d=>H(V(e,d)))}let Ve=s.attachments||[],Be=f.overrideUrl.trim()||f.url.trim();return y&&(y.current=ze),a.createElement("div",{className:"dsh-kdbx-detail-body"},a.createElement("div",{className:"dsh-kdbx-detail-top"},m?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:m},a.createElement(N,{name:"back",size:15})," ",e("entry.mobileBack")):null,a.createElement("div",{className:"dsh-kdbx-detail-heading"},a.createElement("div",{className:"dsh-kdbx-detail-title"},ea(e,s)),a.createElement("div",{className:"dsh-kdbx-muted"},s.times?.lastModTime?e("entry.modified",{time:fa(s.times.lastModTime)}):""))),a.createElement("div",{className:"dsh-kdbx-detail-scroll"},se?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},se):null,a.createElement(ae,{label:e("entry.title")},a.createElement("input",{className:"dsh-kdbx-input",value:f.title,onChange:d=>Q({title:d.target.value}),autoComplete:"off"})),a.createElement(ae,{label:e("entry.username")},a.createElement("input",{className:"dsh-kdbx-input",value:f.username,onChange:d=>Q({username:d.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("entry.password")),a.createElement("div",{className:"dsh-kdbx-input-row"},a.createElement("div",{className:"dsh-kdbx-input-with-actions"},a.createElement("input",{className:"dsh-kdbx-input",type:E?"text":"password","aria-label":e("entry.password"),value:f.password,onChange:d=>Q({password:d.target.value}),autoComplete:"new-password",spellCheck:!1}),a.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e(E?"entry.hidePassword":"entry.showPassword"),"aria-label":e(E?"entry.hidePassword":"entry.showPassword"),onClick:()=>z(d=>!d)},a.createElement(N,{name:E?"eyeOff":"eye",size:15})),a.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e("entry.copyPassword"),"aria-label":e("entry.copyPassword"),onClick:()=>{Tt(f.password,e,b,H)},disabled:!f.password},a.createElement(N,{name:"copy",size:15}))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:Ue},a.createElement(N,{name:"refresh",size:14})," ",e("entry.generate"))),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("entry.markedProtected"))),a.createElement(ae,{label:e("entry.url")},a.createElement("div",{className:"dsh-kdbx-input-row"},a.createElement("input",{className:"dsh-kdbx-input",value:f.url,onChange:d=>Q({url:d.target.value}),autoComplete:"off",spellCheck:!1}),/^https?:\/\//i.test(Be)?a.createElement("a",{className:"dsh-kdbx-btn",href:Be,target:"_blank",rel:"noreferrer",title:e("entry.openUrl")},a.createElement(N,{name:"file",size:14})," ",e("common.open")):null)),a.createElement(ae,{label:e("entry.notes")},a.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:f.notes,onChange:d=>Q({notes:d.target.value})})),a.createElement("div",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,e("entry.customFields")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:He},a.createElement(N,{name:"plus",size:13})," ",e("entry.addField"))),f.customFields.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.addField")):f.customFields.map((d,D)=>a.createElement("div",{className:"dsh-kdbx-custom-field",key:d.key},a.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-custom-name",placeholder:e("entry.fieldName"),"aria-label":e("entry.fieldName"),value:d.name,onChange:j=>ie(D,{name:j.target.value}),autoComplete:"off",spellCheck:!1}),a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.fieldValue"),"aria-label":e("entry.fieldValue"),type:d.protected?"password":"text",value:d.value,onChange:j=>ie(D,{value:j.target.value}),autoComplete:"off",spellCheck:!1}),a.createElement("label",{className:"dsh-kdbx-check dsh-kdbx-custom-protected"},a.createElement("input",{type:"checkbox",checked:d.protected,onChange:j=>ie(D,{protected:j.target.checked})}),a.createElement("span",null,e("entry.fieldProtected"))),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),onClick:()=>ye(D)},a.createElement(N,{name:"close",size:14}))))),a.createElement(ae,{label:e("entry.tags"),hint:e("entry.tagsPlaceholder")},a.createElement("input",{className:"dsh-kdbx-input",value:f.tags,onChange:d=>Q({tags:d.target.value}),autoComplete:"off"})),a.createElement(ae,{label:e("entry.group")},a.createElement("select",{className:"dsh-kdbx-input",value:f.groupId,onChange:d=>Q({groupId:d.target.value})},(r||[]).map(d=>a.createElement("option",{key:d.id,value:d.id,disabled:d.isRecycleBin&&d.id!==s.groupId},`${"\xA0".repeat(Math.max(0,(d.depth||0)*2))}${d.name||"\u2014"}${d.isRecycleBin?` (${e("tree.recycle")})`:""}`)))),a.createElement("div",{className:"dsh-kdbx-expiry-row"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:f.expires,onChange:d=>Q({expires:d.target.checked})}),a.createElement("span",null,e("entry.expires"))),a.createElement("input",{className:"dsh-kdbx-input",type:"datetime-local","aria-label":e("entry.expiryTime"),value:f.expiryTime,disabled:!f.expires,onChange:d=>Q({expiryTime:d.target.value})})),a.createElement("details",{className:"dsh-kdbx-advanced"},a.createElement("summary",null,e("entry.advanced")),a.createElement(ae,{label:e("entry.overrideUrl")},a.createElement("input",{className:"dsh-kdbx-input",value:f.overrideUrl,onChange:d=>Q({overrideUrl:d.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("entry.icon")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"68",value:f.icon,onChange:d=>Q({icon:d.target.value})})),a.createElement(ae,{label:e("entry.fgColor")},a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:f.fgColor,onChange:d=>Q({fgColor:d.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement(ae,{label:e("entry.bgColor")},a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:f.bgColor,onChange:d=>Q({bgColor:d.target.value}),autoComplete:"off",spellCheck:!1})))),s.hasTotp?a.createElement(vs,{tt:e,vault:t,entryId:s.id,notify:b}):null,a.createElement("section",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,a.createElement(N,{name:"file",size:14})," ",e("entry.attachments")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:ge,onClick:()=>L.current?.click()},ge?a.createElement(Te,{label:e("entry.uploading")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"upload",size:13})," ",e("entry.addAttachment"))),a.createElement("input",{ref:L,type:"file",className:"dsh-kdbx-hidden-input",onChange:d=>{pe(d)}})),Ve.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.noAttachments")):a.createElement("div",{className:"dsh-kdbx-attachment-list"},Ve.map(d=>a.createElement("div",{className:"dsh-kdbx-attachment-row",key:d.name},a.createElement("div",{className:"dsh-kdbx-attachment-name"},a.createElement(N,{name:"file",size:14}),a.createElement("span",{title:d.name},d.name),a.createElement("span",{className:"dsh-kdbx-muted"},ra(d.size))),a.createElement("div",{className:"dsh-kdbx-row-actions"},a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.download"),"aria-label":`${e("entry.download")} ${d.name}`,onClick:()=>{Ae(d.name)}},a.createElement(N,{name:"download",size:14})),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.deleteAttachment"),"aria-label":`${e("entry.deleteAttachment")} ${d.name}`,disabled:ge,onClick:()=>{be(d.name)}},a.createElement(N,{name:"trash",size:14}))))))),a.createElement("section",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,a.createElement(N,{name:"clock",size:14})," ",e("entry.history")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:we},e(_?"common.close":"entry.historyLoad"))),_?me?a.createElement(Te,{label:e("common.loading")}):Ce?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},Ce):!O||O.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.historyEmpty")):a.createElement("div",{className:"dsh-kdbx-history-list"},O.map(d=>a.createElement("div",{className:"dsh-kdbx-history-row",key:d.index},a.createElement("div",null,a.createElement("div",null,fa(d.times?.lastModTime||d.lastModTime)||`#${d.index+1}`),a.createElement("div",{className:"dsh-kdbx-muted"},ea(e,d))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:w,onClick:()=>{q(d)}},e("entry.restoreHistory"))))):null)),a.createElement("div",{className:"dsh-kdbx-detail-footer"},a.createElement("div",{className:"dsh-kdbx-detail-footer-left"},ke?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:w,onClick:()=>{Fe()}},a.createElement(N,{name:"unlock",size:14})," ",e("entry.restore")):null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:w,onClick:()=>{Ee()}},a.createElement(N,{name:"trash",size:14})," ",e(Se?"entry.deletePermanently":"entry.delete"))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:w,onClick:()=>{ze()}},w?a.createElement(Te,{label:e("entry.saving")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"save",size:14})," ",e("entry.save")))),he)}function Ft(e){return{name:e.name||"",notes:e.notes||"",tags:(e.tags||[]).join(", "),parentId:e.parentId||""}}function Et({tt:e,vault:t,group:s,groups:r,recycleId:o,recycleAvailable:h=!0,onChanged:c,onDeleted:C,notify:b,onError:u,onBackToList:k,onDirtyChange:m,saveRef:v}){let[y,f]=X(()=>Ft(s)),[g,E]=X(!1),[z,w]=X(""),[U,se]=ba(e),H=!!(o&&s.parentId===o),_=H||!h,P=!!s.isRoot,O=!!s.isRecycleBin,J=(r||[]).filter(S=>S.id!==s.id),me=JSON.stringify(y)!==JSON.stringify(Ft(s));_e(()=>{typeof m=="function"&&m(me)},[me,m]),_e(()=>()=>{typeof m=="function"&&m(!1)},[m]);async function le(){if(g)return!1;if(w(""),!y.name.trim())return w(e("group.nameRequired")),!1;E(!0);try{let S={name:y.name.trim(),notes:y.notes,tags:Ra(y.tags)};!P&&!O&&y.parentId&&y.parentId!==s.parentId&&(S.parentId=y.parentId),await B("updateGroup",{vault:t.id,groupId:s.id,patch:S});let L=M(await Ne(t.id));return c(L),b(e("group.saveSuccess")),!0}catch(S){return w(V(e,S)),u(S),!1}finally{E(!1)}}async function Ce(){let S=s.name||e("group.title");if(await U({title:e("group.delete"),message:H?e("group.deletePermanentConfirm",{name:S}):h?e("group.deleteConfirm",{name:S}):e("group.deleteNoRecycleConfirm",{name:S}),confirmLabel:e(_?"group.deletePermanently":"common.delete"),danger:!0})){w(""),E(!0);try{await B("deleteGroup",{vault:t.id,groupId:s.id,permanent:_});let ce=M(await Ne(t.id));b(e("group.deleteSuccess")),C(ce,s.id)}catch(ce){w(V(e,ce)),u(ce)}finally{E(!1)}}}async function de(){w(""),E(!0);try{await B("restoreGroup",{vault:t.id,groupId:s.id});let S=M(await Ne(t.id));c(S),b(e("group.restoreSuccess"))}catch(S){w(V(e,S)),u(S)}finally{E(!1)}}async function ge(){if(await U({title:e("group.emptyRecycle"),message:e("group.emptyRecycleConfirm"),confirmLabel:e("group.emptyRecycle"),danger:!0})){w(""),E(!0);try{let L=M(await B("emptyRecycleBin",{vault:t.id})),ce=M(await Ne(t.id));c(ce),b(e("group.emptySuccess",{entries:L.removedEntries||0,groups:L.removedGroups||0}))}catch(L){w(V(e,L)),u(L)}finally{E(!1)}}}return v&&(v.current=le),a.createElement("div",{className:"dsh-kdbx-detail-body"},a.createElement("div",{className:"dsh-kdbx-detail-top"},k?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:k},a.createElement(N,{name:"back",size:15})," ",e("entry.mobileBack")):null,a.createElement("div",{className:"dsh-kdbx-detail-heading"},a.createElement("div",{className:"dsh-kdbx-detail-title"},a.createElement(N,{name:O?"trash":"folder",size:18}),O?e("group.recycle"):s.name||e("group.title")),a.createElement("div",{className:"dsh-kdbx-muted"},e("group.directEntries",{count:s.directEntryCount??0})," \xB7 ",e("group.totalEntries",{count:s.totalEntryCount??0})))),a.createElement("div",{className:"dsh-kdbx-detail-scroll"},z?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},z):null,a.createElement(ae,{label:e("group.title")},a.createElement("input",{className:"dsh-kdbx-input",value:y.name,onChange:S=>f(L=>({...L,name:S.target.value})),autoComplete:"off"})),a.createElement(ae,{label:e("group.notes")},a.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:y.notes,onChange:S=>f(L=>({...L,notes:S.target.value}))})),a.createElement(ae,{label:e("group.tags"),hint:e("entry.tagsPlaceholder")},a.createElement("input",{className:"dsh-kdbx-input",value:y.tags,onChange:S=>f(L=>({...L,tags:S.target.value})),autoComplete:"off"})),!P&&!O?a.createElement(ae,{label:e("group.parent")},a.createElement("select",{className:"dsh-kdbx-input",value:y.parentId,onChange:S=>f(L=>({...L,parentId:S.target.value}))},J.map(S=>a.createElement("option",{key:S.id,value:S.id,disabled:S.isRecycleBin},`${"\xA0".repeat(Math.max(0,(S.depth||0)*2))}${S.name||"\u2014"}`)))):null),a.createElement("div",{className:"dsh-kdbx-detail-footer"},a.createElement("div",{className:"dsh-kdbx-detail-footer-left"},H?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:g,onClick:()=>{de()}},a.createElement(N,{name:"unlock",size:14})," ",e("group.restore")):null,O?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:g,onClick:()=>{ge()}},a.createElement(N,{name:"trash",size:14})," ",e("group.emptyRecycle")):null,!P&&!O?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:g,onClick:()=>{Ce()}},a.createElement(N,{name:"trash",size:14})," ",e(_?"group.deletePermanently":"group.delete")):null),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:g,onClick:()=>{le()}},g?a.createElement(Te,{label:e("common.saving")}):a.createElement(a.Fragment,null,a.createElement(N,{name:"save",size:14})," ",e("group.save")))),se)}var Dt={mode:"password",length:20,lowercase:!0,uppercase:!0,digits:!0,symbols:!0,excludeAmbiguous:!1,words:5,separator:"-",capitalize:!1,includeNumber:!1};function Pt({tt:e,onClose:t,onUse:s,notify:r}){let[o,h]=X(Dt),[c,C]=X(null),[b,u]=X(!1),[k,m]=X("");async function v(g){if(g.mode!=="passphrase"&&!g.lowercase&&!g.uppercase&&!g.digits&&!g.symbols){m(e("gen.needClass"));return}u(!0),m("");try{let E=M(await B("generatePassword",{mode:g.mode,length:g.length,lowercase:g.lowercase,uppercase:g.uppercase,digits:g.digits,symbols:g.symbols,excludeAmbiguous:g.excludeAmbiguous,words:g.words,separator:g.separator,capitalize:g.capitalize,includeNumber:g.includeNumber}));C(E)}catch(E){m(e("gen.error",{message:V(e,E)}))}finally{u(!1)}}_e(()=>{v(Dt)},[]);function y(g,E){h(z=>({...z,[g]:E})),C(null),m("")}async function f(){!c||!c.value||(typeof s=="function"&&s(c.value),t())}return a.createElement(ta,{title:e("gen.title"),onClose:t,tt:e,footer:a.createElement(a.Fragment,null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:t},e("common.close")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!c||!c.value,onClick:()=>{za(c.value).then(g=>r(e(g?"gen.copied":"common.copyFailed")))}},a.createElement(N,{name:"copy",size:14})," ",e("common.copy")),typeof s=="function"?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!c||!c.value,onClick:()=>{f()}},e("gen.use")):null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:b,onClick:()=>{v(o)}},e("gen.regenerate")))},a.createElement("div",{className:"dsh-kdbx-tabs",role:"tablist"},a.createElement("button",{type:"button",role:"tab","aria-selected":o.mode==="password",className:`dsh-kdbx-tab${o.mode==="password"?" dsh-kdbx-tab-active":""}`,onClick:()=>y("mode","password")},e("gen.modePassword")),a.createElement("button",{type:"button",role:"tab","aria-selected":o.mode==="passphrase",className:`dsh-kdbx-tab${o.mode==="passphrase"?" dsh-kdbx-tab-active":""}`,onClick:()=>y("mode","passphrase")},e("gen.modePassphrase"))),k?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},k):null,a.createElement("div",{className:"dsh-kdbx-generator-result","aria-live":"polite"},a.createElement("div",{className:"dsh-kdbx-field-label"},e("gen.result")),a.createElement("div",{className:"dsh-kdbx-generator-value"},b?a.createElement(Te,{label:e("common.loading")}):c?.value||"\u2014"),c?.entropyBits?a.createElement("div",{className:"dsh-kdbx-muted"},e("gen.entropy",{bits:c.entropyBits})):null),o.mode==="password"?a.createElement(a.Fragment,null,a.createElement(ae,{label:e("gen.length")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"4",max:"256",value:o.length,onChange:g=>y("length",Number(g.target.value))})),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement(Ye,{label:e("gen.lowercase"),checked:o.lowercase,onChange:g=>y("lowercase",g)}),a.createElement(Ye,{label:e("gen.uppercase"),checked:o.uppercase,onChange:g=>y("uppercase",g)}),a.createElement(Ye,{label:e("gen.digits"),checked:o.digits,onChange:g=>y("digits",g)}),a.createElement(Ye,{label:e("gen.symbols"),checked:o.symbols,onChange:g=>y("symbols",g)}),a.createElement(Ye,{label:e("gen.excludeAmbiguous"),checked:o.excludeAmbiguous,onChange:g=>y("excludeAmbiguous",g)})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{v(o)}},e("gen.generate"))):a.createElement(a.Fragment,null,a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("gen.words")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"2",max:"20",value:o.words,onChange:g=>y("words",Number(g.target.value))})),a.createElement(ae,{label:e("gen.separator")},a.createElement("input",{className:"dsh-kdbx-input",maxLength:8,value:o.separator,onChange:g=>y("separator",g.target.value)}))),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement(Ye,{label:e("gen.capitalize"),checked:o.capitalize,onChange:g=>y("capitalize",g)}),a.createElement(Ye,{label:e("gen.includeNumber"),checked:o.includeNumber,onChange:g=>y("includeNumber",g)})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{v(o)}},e("gen.generate"))))}function Xa(e){let t=String(e||"").toLowerCase();return t.includes("argon2id")?"argon2id":t.includes("argon2d")?"argon2d":"aes"}var ws=new Set(["cleanup","setVersion","setKdf","merge","mergeUploaded"]);function Rt({tt:e,vault:t,config:s,onQueueDownload:r,onClose:o,onChanged:h,onReloaded:c,notify:C,onError:b}){let[u,k]=X(t),[m,v]=X(!1),[y,f]=X(""),[g,E]=X(null),[z,w]=X(""),[U,se]=X(""),[H,_]=X(null),[P,O]=X(null),[J,me]=X(!1),[le,Ce]=X(!1),[de,ge]=X(!1),[S,L]=X(u.version?.major||4),[ce,te]=X(Xa(u.kdf?.algorithm)),[he,ke]=X(null),[Se,$]=X(""),[Q,He]=X(null),ye=ua(null),ie=ua(null),fe=va(t.id),ze=La(),Fe=!!u.managed;_e(()=>{L(u.version?.major||4),te(Xa(u.kdf?.algorithm))},[u.version?.major,u.kdf?.algorithm]),_e(()=>{g&&(ye.current?.scrollIntoView?.({block:"nearest"}),ie.current?.focus?.())},[g]);async function Ee(){try{if(J){if(Fe)return;let x=String(fe?.fileName||u.fileName||"vault.kdbx").replace(/\.kdbx$/i,"")||"vault",ne=await ct({suggestedName:`${x}.key`,description:e("local.keyFileDescription")});ne&&O(ne)}else{let x=await We({description:e("local.keyFileDescription")});if(!x)return;if(x.file.size>1024*1024){f(e("errors.keyfile"));return}_(x)}}catch(x){f(V(e,x))}}async function ve(){try{let x=await We({description:e("local.mergeDescription"),extensions:[".kdbx"]});x&&ke(x)}catch(x){f(V(e,x))}}async function we(){try{let x=await We({description:e("local.keyFileDescription")});if(!x)return;if(x.file.size>1024*1024){f(e("errors.keyfile"));return}He(x)}catch(x){f(V(e,x))}}function q(x){me(x),_(null),x||O(null)}async function pe(){let x=M(await B("info",{vault:t.id}));return k(x),h(x),x}async function Ae(x,ne,{save:W=!1,successKey:ee,messageParams:ue={},refresh:Y=!0,reloadView:re=!1}={}){v(!0),f(""),E(null);try{return await B(x,{vault:t.id,...ne}),W?await Ne(t.id):ws.has(x)&&await wa(t.id),Y&&await pe(),C(e(ee,ue)),re&&c?.(),!0}catch(oe){return f(V(e,oe)),b(oe),!1}finally{v(!1)}}async function be(){if(de&&z){f(e("settings.passwordConflict"));return}if(z!==U){f(e("settings.passwordMismatch"));return}if(!z&&!de&&!H&&!le&&!J){f(e("settings.needChange"));return}v(!0),f("");try{let x=!J&&H?await Ie(H.file):void 0,ne=await B("changeCredentials",{vault:t.id,newPassword:de?"":z||void 0,keyFileBase64:x,generateKeyFile:J,removeKeyFile:le}),W=M(ne);if(await wa(t.id),Fe)yt(W.path||t.path,W.keyFile?.path||null);else if(W.generatedKeyFile){let ee=!1;if(P?.handle)try{await ya(P.handle,W.generatedKeyFile.dataBase64),ee=!0}catch{ee=!1}ee||r?.({fileName:W.generatedKeyFile.fileName,dataBase64:W.generatedKeyFile.dataBase64,message:e("download.keyFileHint",{name:W.generatedKeyFile.fileName})})}await pe(),w(""),se(""),_(null),O(null),me(!1),Ce(!1),ge(!1),C(e("settings.credentialsSuccess"))}catch(x){f(V(e,x)),b(x)}finally{v(!1)}}async function Ue(){v(!0),f(""),E(null);try{await B("forgetCredential",{vault:t.id}),await pe(),C(e("settings.forgetSuccess"))}catch(x){f(V(e,x)),b(x)}finally{v(!1)}}async function Ve(){v(!0),f(""),E(null);try{if(!(u.temporary||fe?await Na(t.id,{force:!0}):M(await B("reload",{vault:t.id,force:!0}))))return;await pe(),c?.(),C(e("settings.reloadSuccess"))}catch(x){f(V(e,x)),b(x)}finally{v(!1)}}async function Be(){if(!he){f(e("settings.mergePathRequired"));return}let x=Number(s&&s.maxUploadBytes)||0;if(x&&he.file.size>x){f(e("errors.uploadTooLarge",{limit:ra(x)}));return}v(!0),f(""),E(null);try{let ne=await Ie(he.file),W=Q?await Ie(Q.file):void 0;await B("mergeUploaded",{vault:t.id,fileName:he.fileName,dataBase64:ne,password:Se||void 0,keyFileBase64:W}),await wa(t.id),await pe(),C(e("settings.mergeSuccess")),$(""),He(null),ke(null),c?.()}catch(ne){f(V(e,ne)),b(ne)}finally{v(!1)}}let d=nt(e,u.kdf),D=u.version?.major===3,j=!!(u.recycleBinEnabled&&u.recycleBinId);return a.createElement(ta,{title:e("settings.title"),onClose:o,tt:e,wide:!0,footer:a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:o},e("settings.close"))},y?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},y):null,g?a.createElement("div",{ref:ye,className:"dsh-kdbx-warning-block",role:"alertdialog","aria-label":e("common.confirmTitle")},a.createElement("div",null,a.createElement(N,{name:"warning",size:16})," ",g.message),a.createElement("div",{className:"dsh-kdbx-warning-actions"},a.createElement("button",{ref:ie,type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>E(null)},e("common.cancel")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:m,onClick:()=>{g.run()}},g.confirmLabel))):null,a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.overview")),a.createElement("div",{className:"dsh-kdbx-kv"},a.createElement("div",null,a.createElement("span",null,e("settings.name")),a.createElement("strong",null,u.name||e("entry.untitled"))),a.createElement("div",null,a.createElement("span",null,e("settings.path")),a.createElement("code",{title:u.temporary?u.fileName:u.path},u.temporary?e("settings.temporaryCopy"):u.path)),u.keyFile?a.createElement("div",null,a.createElement("span",null,e("settings.keyFile")),a.createElement("code",{title:u.keyFile.path},u.keyFile.path)):null,fe?a.createElement("div",null,a.createElement("span",null,e("settings.localFile")),a.createElement("strong",null,`${fe.fileName} \xB7 ${fe.handle?e("settings.localFileHandle"):e("settings.localFilePending")}`)):null,a.createElement("div",null,a.createElement("span",null,e("settings.format")),a.createElement("strong",null,u.format)),a.createElement("div",null,a.createElement("span",null,e("settings.kdf")),a.createElement("strong",null,d)),a.createElement("div",null,a.createElement("span",null,e("settings.cipher")),a.createElement("strong",null,u.cipher)),a.createElement("div",null,a.createElement("span",null,e("settings.entries")),a.createElement("strong",null,u.entryCount)),a.createElement("div",null,a.createElement("span",null,e("settings.groups")),a.createElement("strong",null,u.groupCount)),a.createElement("div",null,a.createElement("span",null,e("settings.savedCredential")),a.createElement("strong",null,u.savedCredential?e("settings.savedYes"):e("settings.savedNo")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},ka(e,s))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.credentials")),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("settings.newPassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:z,autoComplete:"new-password",onChange:x=>w(x.target.value)})),a.createElement(ae,{label:e("settings.confirmPassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:U,autoComplete:"new-password",onChange:x=>se(x.target.value)}))),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:de,onChange:x=>ge(x.target.checked)}),a.createElement("span",null,e("settings.removePassword"))),a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:le,onChange:x=>Ce(x.target.checked)}),a.createElement("span",null,e("settings.removeKeyFile")))),J?Fe?a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):ze?a.createElement(sa,{tt:e,label:e("panel.keyFileTarget"),value:P?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Ee()},onClear:P?()=>O(null):void 0,chooseLabel:e("panel.chooseKeyFileTarget"),hint:P?void 0:e("panel.keyFileSaveHint"),disabled:m}):a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHint"))):a.createElement(sa,{tt:e,label:e("settings.newKeyFile"),value:H?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Ee()},onClear:H?()=>_(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:m}),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:J,onChange:x=>q(x.target.checked)}),a.createElement("span",null,e("settings.generateKeyFile")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.credentialsHint")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:m,onClick:()=>{be()}},m?a.createElement(Te,{label:e("common.saving")}):e("settings.applyCredentials"))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.formatKdf")),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("settings.version")},a.createElement("select",{className:"dsh-kdbx-input",value:S,onChange:x=>L(Number(x.target.value))},a.createElement("option",{value:4},"KDBX 4"),a.createElement("option",{value:3},"KDBX 3"))),a.createElement(ae,{label:e("settings.kdfSelect"),hint:D?e("settings.kdfUnavailable3"):void 0},a.createElement("select",{className:"dsh-kdbx-input",value:D?"aes":ce,disabled:D,onChange:x=>te(x.target.value)},a.createElement("option",{value:"argon2id"},"Argon2id"),a.createElement("option",{value:"argon2d"},"Argon2d"),a.createElement("option",{value:"aes"},"AES-KDF")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.formatHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||S===(u.version?.major||4),onClick:()=>{Ae("setVersion",{version:S},{successKey:"settings.versionSuccess"})}},e("settings.applyVersion")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||D||ce===Xa(u.kdf?.algorithm),onClick:()=>{Ae("setKdf",{kdf:ce},{successKey:"settings.kdfSuccess"})}},e("settings.applyKdf")))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.maintenance")),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.cleanupHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>E({message:e("settings.confirmCleanup"),confirmLabel:e("settings.confirm"),run:()=>Ae("cleanup",{},{successKey:"settings.cleanupSuccess"})})},e("settings.cleanup")),j?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:m,onClick:()=>E({message:e("settings.confirmEmpty"),confirmLabel:e("settings.confirm"),run:()=>Ae("emptyRecycleBin",{},{save:!0,successKey:"settings.emptySuccess",reloadView:!0})})},e("settings.emptyRecycle")):a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>{Ae("createRecycleBin",{},{save:!0,successKey:"settings.createRecycleSuccess"})}},e("settings.createRecycle"))),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.reloadHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>E({message:e("settings.confirmReload"),confirmLabel:e("settings.confirm"),run:()=>Ve()})},a.createElement(N,{name:"refresh",size:14})," ",e("settings.reload"))),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.forgetCredentialHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||!u.savedCredential,onClick:()=>E({message:e("settings.confirmForget"),confirmLabel:e("settings.confirm"),run:()=>Ue()})},e("settings.forgetCredential")))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.merge")),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.mergeHint")),a.createElement(sa,{tt:e,label:e("settings.mergePath"),value:he?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{ve()},onClear:he?()=>ke(null):void 0,chooseLabel:e("settings.mergePath"),disabled:m}),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("settings.mergePassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:Se,onChange:x=>$(x.target.value),autoComplete:"off"})),a.createElement(sa,{tt:e,label:e("settings.mergeKeyFile"),value:Q?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{we()},onClear:Q?()=>He(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:m})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:m,onClick:()=>{Be()}},e("settings.mergeButton"))))}var zt={"panel.title":"\u5BC6\u7801\u5E93","panel.subtitle":"\u672C\u5730 KeePass KDBX \u6570\u636E\u5E93","panel.unlockTitle":"\u89E3\u9501\u5BC6\u7801\u5E93","panel.unlockSubtitle":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u6253\u5F00 KDBX \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host\uFF0C\u9ED8\u8BA4\u4EC5\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.recent":"\u6700\u8FD1\u4F7F\u7528","panel.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u4F7F\u7528\u7684\u5BC6\u7801\u5E93","panel.openVaults":"\u5DF2\u89E3\u9501\u7684\u5BC6\u7801\u5E93","panel.useVault":"\u5207\u6362","panel.tabUnlock":"\u89E3\u9501","panel.tabCreate":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"\u8BF7\u5148\u9009\u62E9 KDBX \u6587\u4EF6","panel.passwordPlaceholder":"\u8F93\u5165\u4E3B\u5BC6\u7801","panel.keyFilePlaceholder":"\u5BC6\u94A5\u6587\u4EF6\u8DEF\u5F84\uFF08\u53EF\u9009\uFF09","panel.remember":"\u8BB0\u4F4F\u4E3B\u5BC6\u7801\uFF08\u4F9B\u4EE3\u7406\u5DE5\u5177\u89E3\u9501\uFF09","panel.rememberHint":"\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u5B57\u8282\u4F1A\u5199\u5165\u672C\u673A DSH \u51ED\u636E\u5E93\uFF0C\u4EE5\u4FBF\u4EE3\u7406\u5DE5\u5177\u514D\u5BC6\u89E3\u9501\u6B64\u6587\u4EF6\uFF1B\u4E0D\u52FE\u9009\u5219\u53EA\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.keyFileHint":"\u53EF\u9009\uFF1B\u53EF\u540C\u65F6\u4F7F\u7528\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u3002","panel.keyFileHintHost":"\u53EF\u9009\uFF1B\u6240\u9009\u5BC6\u94A5\u6587\u4EF6\u4F1A\u4E00\u5E76\u4FDD\u5B58\u5230 DSH Host\uFF0C\u53EF\u4E0E\u4E3B\u5BC6\u7801\u540C\u65F6\u4F7F\u7528\u3002","panel.unlock":"\u89E3\u9501","panel.unlocking":"\u6B63\u5728\u89E3\u9501\u2026","panel.creating":"\u6B63\u5728\u521B\u5EFA\u2026","panel.createTitle":"\u65B0\u5EFA KDBX \u5BC6\u7801\u5E93","panel.createName":"\u6570\u636E\u5E93\u540D\u79F0","panel.createNamePlaceholder":"\u6211\u7684\u5BC6\u7801\u5E93","panel.createPassword":"\u4E3B\u5BC6\u7801","panel.createConfirm":"\u786E\u8BA4\u4E3B\u5BC6\u7801","panel.mismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","panel.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","panel.generateKeyFileHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.keyFileRequired":"\u52FE\u9009\u751F\u6210\u5BC6\u94A5\u6587\u4EF6\u65F6\u5FC5\u987B\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.overwrite":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u6587\u4EF6","panel.overwriteKeyFile":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u5BC6\u94A5\u6587\u4EF6","panel.create":"\u521B\u5EFA\u5E76\u89E3\u9501","panel.strongPassword":"\u81F3\u5C11\u586B\u5199\u4E3B\u5BC6\u7801\uFF0C\u6216\u914D\u7F6E\u4E00\u4E2A\u5BC6\u94A5\u6587\u4EF6","panel.securityNote":"\u4FDD\u5B58\u91C7\u7528\u539F\u5B50\u5199\u5165\uFF0C\u6587\u4EF6\u6743\u9650\u4E3A 600\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.noVault":"\u8FD8\u672A\u89E3\u9501\u4EFB\u4F55\u5BC6\u7801\u5E93","panel.back":"\u8FD4\u56DE","panel.refreshStatus":"\u5237\u65B0\u72B6\u6001","panel.credentialsUnavailable":"\u5F53\u524D profile \u6CA1\u6709\u53EF\u7528\u7684 DSH \u51ED\u636E\u5E93\uFF0C\u56E0\u6B64\u65E0\u6CD5\u8BB0\u4F4F\u4E3B\u5BC6\u7801\u3002","panel.openExisting":"\u6253\u5F00","common.cancel":"\u53D6\u6D88","common.confirm":"\u786E\u8BA4","common.save":"\u4FDD\u5B58","common.saving":"\u4FDD\u5B58\u4E2D\u2026","common.saved":"\u5DF2\u4FDD\u5B58","common.delete":"\u5220\u9664","common.close":"\u5173\u95ED","common.copy":"\u590D\u5236","common.copied":"\u5DF2\u590D\u5236","common.use":"\u4F7F\u7528","common.generate":"\u751F\u6210","common.regenerate":"\u91CD\u65B0\u751F\u6210","common.loading":"\u52A0\u8F7D\u4E2D\u2026","common.retry":"\u91CD\u8BD5","common.back":"\u8FD4\u56DE","common.open":"\u6253\u5F00","common.optional":"\u53EF\u9009","common.name":"\u540D\u79F0","common.path":"\u8DEF\u5F84","common.password":"\u4E3B\u5BC6\u7801","common.error":"\u51FA\u9519\u4E86","common.dismiss":"\u77E5\u9053\u4E86","common.remove":"\u79FB\u9664","common.add":"\u6DFB\u52A0","common.confirmTitle":"\u8BF7\u786E\u8BA4","common.discard":"\u653E\u5F03\u4FEE\u6539","errors.invalidCredentials":"\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u4E0D\u6B63\u786E\u3002","errors.locked":"\u5BC6\u7801\u5E93\u5DF2\u9501\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u89E3\u9501\u3002","errors.fileExists":"\u76EE\u6807\u6587\u4EF6\u5DF2\u5B58\u5728\u3002","errors.fileChanged":"\u6587\u4EF6\u5728\u89E3\u9501\u540E\u88AB\u5916\u90E8\u4FEE\u6539\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\uFF0C\u6216\u5F3A\u5236\u4FDD\u5B58\u8986\u76D6\u5B83\u3002","errors.fileNotFound":"\u627E\u4E0D\u5230\u6587\u4EF6\u3002","errors.notKdbx":"\u9009\u4E2D\u7684\u6587\u4EF6\u4E0D\u662F KDBX \u6570\u636E\u5E93\u3002","errors.unsupported":"\u8BE5 KDBX \u7248\u672C\u6216\u529F\u80FD\u4E0D\u53D7\u652F\u6301\u3002","errors.corrupt":"\u6587\u4EF6\u5DF2\u635F\u574F\uFF0C\u6216\u65E0\u6CD5\u89E3\u5BC6\u3002","errors.keyfile":"\u5BC6\u94A5\u6587\u4EF6\u65E0\u6548\u3002","errors.tooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E86\u5927\u5C0F\u9650\u5236\u3002","errors.pathNotAllowed":"\u8DEF\u5F84\u4E0D\u5728\u63D2\u4EF6\u5141\u8BB8\u7684\u76EE\u5F55\u8303\u56F4\u5185\u3002","errors.noCredentials":"\u9700\u8981\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u3002","errors.rawPasswordDisabled":"\u5DE5\u5177\u4E0D\u80FD\u76F4\u63A5\u63A5\u6536\u4E3B\u5BC6\u7801\u3002\u8BF7\u5148\u5728\u5BC6\u7801\u5E93\u9762\u677F\u89E3\u9501\uFF0C\u6216\u8BBE\u7F6E passwordEnv\u3002","errors.revealDisabled":"\u4EE3\u7406\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9\u7684\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.mutationsDisabled":"\u4EE3\u7406\u4FEE\u6539\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.notFound":"\u627E\u4E0D\u5230\u5BF9\u5E94\u6761\u76EE\u6216\u5206\u7EC4\u3002","errors.totp":"\u65E0\u6CD5\u751F\u6210 TOTP\uFF1A{message}","errors.generic":"\u64CD\u4F5C\u5931\u8D25\uFF1A{message}","toolbar.save":"\u4FDD\u5B58","toolbar.saving":"\u4FDD\u5B58\u4E2D\u2026","toolbar.lock":"\u9501\u5B9A","toolbar.settings":"\u6570\u636E\u5E93\u8BBE\u7F6E","toolbar.generator":"\u751F\u6210\u5BC6\u7801","toolbar.newEntry":"\u65B0\u5EFA\u6761\u76EE","toolbar.newGroup":"\u65B0\u5EFA\u5206\u7EC4","toolbar.search":"\u641C\u7D22\u6807\u9898\u3001\u7528\u6237\u540D\u3001URL\u3001\u5907\u6CE8\u3001\u6807\u7B7E\u2026","toolbar.allEntries":"\u6240\u6709\u6761\u76EE","toolbar.unsaved":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.entryCount":"{count} \u4E2A\u6761\u76EE","toolbar.filtered":"\u663E\u793A {shown} / {total} \u4E2A\u6761\u76EE","toolbar.searchInGroup":"\u5728\u201C{group}\u201D\u4E2D\u641C\u7D22\u2026","toolbar.forceSave":"\u5F3A\u5236\u4FDD\u5B58","toolbar.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","toolbar.refresh":"\u5237\u65B0","toolbar.back":"\u8FD4\u56DE","toolbar.savedToast":"\u6570\u636E\u5E93\u5DF2\u4FDD\u5B58","toolbar.lockedToast":"\u5DF2\u9501\u5B9A","tree.all":"\u6240\u6709\u6761\u76EE","tree.recycle":"\u56DE\u6536\u7AD9","tree.expand":"\u5C55\u5F00","tree.collapse":"\u6536\u8D77","tree.groups":"\u5206\u7EC4","tree.loading":"\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026","tree.selectGroup":"\u9009\u62E9\u5206\u7EC4","tree.root":"\u6839\u5206\u7EC4","list.empty":"\u6CA1\u6709\u6761\u76EE","list.emptySearch":"\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE","list.emptyHint":"\u70B9\u51FB\u201C\u65B0\u5EFA\u6761\u76EE\u201D\u5F00\u59CB","list.expired":"\u5DF2\u8FC7\u671F","list.totp":"TOTP","list.attachment":"{count} \u4E2A\u9644\u4EF6","list.newTitle":"\u65B0\u6761\u76EE","list.loading":"\u6B63\u5728\u8BFB\u53D6\u6761\u76EE\u2026","list.noSelection":"\u9009\u62E9\u4E00\u4E2A\u6761\u76EE","list.noSelectionHint":"\u4ECE\u5DE6\u4FA7\u5217\u8868\u9009\u62E9\u6761\u76EE\uFF0C\u6216\u65B0\u5EFA\u4E00\u4E2A\u3002","list.groupHint":"\u9009\u62E9\u4E00\u4E2A\u5206\u7EC4\u67E5\u770B\u6216\u7F16\u8F91\u5B83\u3002","entry.untitled":"\u672A\u547D\u540D","entry.title":"\u6807\u9898","entry.username":"\u7528\u6237\u540D","entry.password":"\u5BC6\u7801","entry.url":"\u7F51\u5740","entry.notes":"\u5907\u6CE8","entry.tags":"\u6807\u7B7E","entry.tagsPlaceholder":"\u7528\u9017\u53F7\u5206\u9694","entry.group":"\u5206\u7EC4","entry.customFields":"\u81EA\u5B9A\u4E49\u5B57\u6BB5","entry.addField":"\u6DFB\u52A0\u5B57\u6BB5","entry.fieldName":"\u5B57\u6BB5\u540D","entry.fieldValue":"\u5B57\u6BB5\u503C","entry.fieldProtected":"\u53D7\u4FDD\u62A4","entry.fieldNameRequired":"\u81EA\u5B9A\u4E49\u5B57\u6BB5\u9700\u8981\u540D\u79F0","entry.duplicateField":"\u5B57\u6BB5\u540D\u91CD\u590D\uFF1A{name}","entry.standardField":"\u4E0D\u80FD\u4F7F\u7528\u6807\u51C6\u5B57\u6BB5\u540D\uFF1A{name}","entry.expires":"\u5230\u671F","entry.expiryTime":"\u5230\u671F\u65F6\u95F4","entry.expiryRequired":"\u52FE\u9009\u5230\u671F\u540E\u9700\u8981\u8BBE\u7F6E\u65F6\u95F4","entry.advanced":"\u9AD8\u7EA7","entry.overrideUrl":"URL \u8986\u76D6","entry.icon":"\u6807\u51C6\u56FE\u6807\u7F16\u53F7","entry.iconInvalid":"\u56FE\u6807\u7F16\u53F7\u5FC5\u987B\u662F 0 \u5230 68 \u7684\u6574\u6570","entry.fgColor":"\u524D\u666F\u8272","entry.bgColor":"\u80CC\u666F\u8272","entry.colorPlaceholder":"#rrggbb","entry.attachments":"\u9644\u4EF6","entry.addAttachment":"\u6DFB\u52A0\u9644\u4EF6","entry.uploading":"\u6B63\u5728\u6DFB\u52A0\u2026","entry.attachmentExisting":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\uFF0C\u4E0A\u4F20\u4F1A\u8986\u76D6\u5B83\u3002","entry.noAttachments":"\u6CA1\u6709\u9644\u4EF6","entry.download":"\u4E0B\u8F7D","entry.deleteAttachment":"\u5220\u9664\u9644\u4EF6","entry.deleteAttachmentConfirm":"\u8981\u4ECE\u8BE5\u6761\u76EE\u79FB\u9664\u9644\u4EF6\u201C{name}\u201D\u5417\uFF1F","entry.history":"\u5386\u53F2\u7248\u672C","entry.historyEmpty":"\u6CA1\u6709\u5386\u53F2\u7248\u672C","entry.historyLoad":"\u67E5\u770B\u5386\u53F2","entry.restoreHistory":"\u6062\u590D","entry.restoreHistoryConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.historyTime":"\u65F6\u95F4","entry.save":"\u4FDD\u5B58\u6761\u76EE","entry.saving":"\u4FDD\u5B58\u4E2D\u2026","entry.delete":"\u5220\u9664\u6761\u76EE","entry.deletePermanently":"\u6C38\u4E45\u5220\u9664","entry.deleteConfirm":"\u5C06\u201C{title}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F","entry.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restore":"\u4ECE\u56DE\u6536\u7AD9\u6062\u590D","entry.saveSuccess":"\u6761\u76EE\u5DF2\u4FDD\u5B58","entry.deleteSuccess":"\u6761\u76EE\u5DF2\u5220\u9664","entry.restoreSuccess":"\u6761\u76EE\u5DF2\u6062\u590D","entry.copyPassword":"\u590D\u5236\u5BC6\u7801","entry.showPassword":"\u663E\u793A\u5BC6\u7801","entry.hidePassword":"\u9690\u85CF\u5BC6\u7801","entry.generate":"\u751F\u6210","entry.openUrl":"\u6253\u5F00\u7F51\u5740","entry.mobileBack":"\u8FD4\u56DE\u5217\u8868","entry.modified":"\u4FEE\u6539\u65F6\u95F4\uFF1A{time}","entry.markedProtected":"\u53D7\u4FDD\u62A4\u5B57\u6BB5\u9ED8\u8BA4\u4EE5\u5BC6\u7801\u5F62\u5F0F\u663E\u793A\u3002","entry.restoreHistorySuccess":"\u5DF2\u6062\u590D\u5386\u53F2\u7248\u672C","entry.attachmentAdded":"\u9644\u4EF6\u5DF2\u6DFB\u52A0","entry.attachmentRemoved":"\u9644\u4EF6\u5DF2\u79FB\u9664","entry.historyLoadError":"\u5386\u53F2\u52A0\u8F7D\u5931\u8D25\uFF1A{message}","entry.unsavedSwitchTitle":"\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","entry.unsavedSwitch":"\u5F53\u524D\u7F16\u8F91\u5668\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u7EE7\u7EED\u5C06\u4E22\u5F03\u8FD9\u4E9B\u4FEE\u6539\u3002\u7EE7\u7EED\u5417\uFF1F","totp.title":"\u4E00\u6B21\u6027\u5BC6\u7801","totp.remaining":"{seconds} \u79D2\u540E\u5237\u65B0","totp.copy":"\u590D\u5236\u9A8C\u8BC1\u7801","totp.error":"\u65E0\u6CD5\u751F\u6210\u9A8C\u8BC1\u7801\uFF1A{message}","group.title":"\u5206\u7EC4","group.root":"\u6839\u5206\u7EC4","group.recycle":"\u56DE\u6536\u7AD9","group.notes":"\u5907\u6CE8","group.tags":"\u6807\u7B7E","group.parent":"\u4E0A\u7EA7\u5206\u7EC4","group.entries":"\u6761\u76EE","group.groups":"\u5B50\u5206\u7EC4","group.save":"\u4FDD\u5B58\u5206\u7EC4","group.delete":"\u5220\u9664\u5206\u7EC4","group.deleteConfirm":"\u5C06\u5206\u7EC4\u201C{name}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F\u5176\u4E2D\u7684\u6761\u76EE\u4E5F\u4F1A\u4E00\u8D77\u79FB\u52A8\u3002","group.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\uFF1F","group.deletePermanently":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4","group.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","group.emptyRecycleConfirm":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","group.restore":"\u6062\u590D\u5206\u7EC4","group.restoreSuccess":"\u5206\u7EC4\u5DF2\u6062\u590D","group.saveSuccess":"\u5206\u7EC4\u5DF2\u4FDD\u5B58","group.deleteSuccess":"\u5206\u7EC4\u5DF2\u5220\u9664","group.emptySuccess":"\u5DF2\u6E05\u7A7A {entries} \u4E2A\u6761\u76EE\u3001{groups} \u4E2A\u5206\u7EC4","group.rootCannotDelete":"\u6839\u5206\u7EC4\u4E0D\u80FD\u5220\u9664","group.recycleCannotDelete":"\u56DE\u6536\u7AD9\u4E0D\u80FD\u5220\u9664\uFF0C\u53EA\u80FD\u6E05\u7A7A","group.directEntries":"\u76F4\u63A5\u6761\u76EE\uFF1A{count}","group.totalEntries":"\u5168\u90E8\u6761\u76EE\uFF1A{count}","group.nameRequired":"\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A","settings.title":"\u6570\u636E\u5E93\u8BBE\u7F6E","settings.overview":"\u6982\u89C8","settings.name":"\u540D\u79F0","settings.path":"\u8DEF\u5F84","settings.keyFile":"\u5BC6\u94A5\u6587\u4EF6","settings.format":"\u683C\u5F0F","settings.kdf":"\u5BC6\u94A5\u6D3E\u751F","settings.cipher":"\u52A0\u5BC6\u7B97\u6CD5","settings.entries":"\u6761\u76EE","settings.groups":"\u5206\u7EC4","settings.savedCredential":"\u4EE3\u7406\u51ED\u636E","settings.savedYes":"\u5DF2\u4FDD\u5B58","settings.savedNo":"\u672A\u4FDD\u5B58","settings.credentials":"\u4FEE\u6539\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6","settings.newPassword":"\u65B0\u4E3B\u5BC6\u7801","settings.confirmPassword":"\u786E\u8BA4\u65B0\u4E3B\u5BC6\u7801","settings.passwordMismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","settings.newKeyFile":"\u65B0\u5BC6\u94A5\u6587\u4EF6","settings.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","settings.removeKeyFile":"\u4E0D\u518D\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6","settings.removePassword":"\u79FB\u9664\u4E3B\u5BC6\u7801\uFF08\u4EC5\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6\uFF09","settings.passwordConflict":"\u4E0D\u80FD\u540C\u65F6\u8BBE\u7F6E\u65B0\u4E3B\u5BC6\u7801\u548C\u79FB\u9664\u4E3B\u5BC6\u7801","settings.invalidColor":"\u989C\u8272\u5FC5\u987B\u662F #RRGGBB \u683C\u5F0F","settings.applyCredentials":"\u66F4\u65B0\u5E76\u4FDD\u5B58","settings.credentialsHint":"\u7559\u7A7A\u201C\u65B0\u4E3B\u5BC6\u7801\u201D\u5219\u4FDD\u6301\u5F53\u524D\u5BC6\u7801\uFF1B\u66F4\u6539\u4F1A\u7ACB\u5373\u5199\u56DE\u6587\u4EF6\u3002\u5DF2\u8BB0\u4F4F\u7684\u4EE3\u7406\u51ED\u636E\u4F1A\u540C\u6B65\u66F4\u65B0\uFF1B\u82E5\u7F3A\u5C11\u65B0\u56E0\u5B50\u5219\u4F1A\u88AB\u79FB\u9664\uFF0C\u9700\u91CD\u65B0\u89E3\u9501\u5E76\u52FE\u9009\u8BB0\u4F4F\u3002","settings.needChange":"\u586B\u5199\u65B0\u5BC6\u7801\u3001\u65B0\u5BC6\u94A5\u6587\u4EF6\uFF0C\u6216\u52FE\u9009\u79FB\u9664\u5BC6\u94A5\u6587\u4EF6","settings.credentialsSuccess":"\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6\u5DF2\u66F4\u65B0","settings.formatKdf":"\u6587\u4EF6\u683C\u5F0F\u548C KDF","settings.version":"\u7248\u672C","settings.kdfSelect":"\u5BC6\u94A5\u6D3E\u751F","settings.applyVersion":"\u8BBE\u7F6E\u7248\u672C","settings.applyKdf":"\u8BBE\u7F6E KDF","settings.formatHint":"\u66F4\u6539\u683C\u5F0F / KDF \u4F1A\u7ACB\u5373\u4FDD\u5B58\u5E76\u91CD\u65B0\u52A0\u5BC6\u6587\u4EF6\u3002KDBX 3 \u53EA\u652F\u6301 AES-KDF\u3002","settings.versionSuccess":"\u7248\u672C\u5DF2\u66F4\u65B0","settings.kdfSuccess":"KDF \u5DF2\u66F4\u65B0","settings.maintenance":"\u7EF4\u62A4","settings.cleanup":"\u6E05\u7406\u672A\u4F7F\u7528\u7684\u6570\u636E","settings.cleanupHint":"\u6309\u5386\u53F2\u89C4\u5219\u4FEE\u526A\u5386\u53F2\u7248\u672C\uFF0C\u5E76\u79FB\u9664\u672A\u4F7F\u7528\u7684\u9644\u4EF6\u548C\u81EA\u5B9A\u4E49\u56FE\u6807\u3002","settings.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","settings.createRecycle":"\u521B\u5EFA\u56DE\u6536\u7AD9","settings.forgetCredential":"\u5220\u9664\u5DF2\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.forgetCredentialHint":"\u5220\u9664\u540E\uFF0C\u4EE3\u7406\u5DE5\u5177\u9700\u8981\u4E3B\u5BC6\u7801\u3001passwordEnv\uFF0C\u6216\u5148\u5728\u9762\u677F\u89E3\u9501\u3002","settings.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.reloadHint":"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u5185\u5B58\u4FEE\u6539\uFF0C\u91CD\u65B0\u8BFB\u53D6\u5F53\u524D\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","settings.merge":"\u5408\u5E76\u53E6\u4E00\u4E2A\u5BC6\u7801\u5E93","settings.mergePath":"\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6","settings.mergePassword":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u4E3B\u5BC6\u7801","settings.mergeKeyFile":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u5BC6\u94A5\u6587\u4EF6","settings.mergeButton":"\u5408\u5E76\u5E76\u4FDD\u5B58","settings.mergeHint":"\u4ECE\u5F53\u524D\u8BBE\u5907\u9009\u62E9\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6\uFF1B\u4E24\u4E2A\u6570\u636E\u5E93\u5FC5\u987B\u6765\u81EA\u540C\u4E00\u6839 UUID\uFF0C\u5408\u5E76\u4F1A\u6309 KeePass \u89C4\u5219\u5904\u7406\u65B0\u589E\u3001\u4FEE\u6539\u548C\u5220\u9664\u3002","settings.mergeSuccess":"\u5DF2\u5408\u5E76\u5E76\u4FDD\u5B58","settings.cleanupSuccess":"\u5DF2\u6E05\u7406\u5E76\u4FDD\u5B58","settings.forgetSuccess":"\u5DF2\u5220\u9664\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.reloadSuccess":"\u5DF2\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.confirmCleanup":"\u786E\u8BA4\u6E05\u7406\u5386\u53F2\u3001\u672A\u4F7F\u7528\u9644\u4EF6\u548C\u56FE\u6807\uFF1F","settings.confirmEmpty":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","settings.confirmForget":"\u4ECE DSH \u51ED\u636E\u5E93\u5220\u9664\u8FD9\u4E2A\u5BC6\u7801\u5E93\u7684\u4E3B\u5BC6\u7801\uFF1F","settings.confirmReload":"\u653E\u5F03\u5185\u5B58\u4E2D\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5E76\u4ECE\u78C1\u76D8\u91CD\u65B0\u8F7D\u5165\uFF1F","settings.confirm":"\u786E\u8BA4","settings.warning":"\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","settings.kdfUnavailable3":"KDBX 3 \u4F7F\u7528 AES-KDF","settings.mergePathRequired":"\u8BF7\u5148\u9009\u62E9\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} \u8F6E \xB7 \u5E76\u884C {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} \u8F6E","settings.emptySuccess":"\u56DE\u6536\u7AD9\u5DF2\u6E05\u7A7A","settings.createRecycleSuccess":"\u5DF2\u521B\u5EFA\u56DE\u6536\u7AD9","settings.noRecycle":"\u8FD9\u4E2A\u6570\u636E\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9","settings.close":"\u5173\u95ED","gen.title":"\u5BC6\u7801\u751F\u6210\u5668","gen.modePassword":"\u968F\u673A\u5BC6\u7801","gen.modePassphrase":"\u53E3\u4EE4\u77ED\u8BED","gen.length":"\u957F\u5EA6","gen.lowercase":"\u5C0F\u5199\u5B57\u6BCD","gen.uppercase":"\u5927\u5199\u5B57\u6BCD","gen.digits":"\u6570\u5B57","gen.symbols":"\u7B26\u53F7","gen.excludeAmbiguous":"\u6392\u9664\u6613\u6DF7\u6DC6\u5B57\u7B26\uFF08Il1O0o\uFF09","gen.words":"\u5355\u8BCD\u6570\u91CF","gen.separator":"\u5206\u9694\u7B26","gen.capitalize":"\u9996\u5B57\u6BCD\u5927\u5199","gen.includeNumber":"\u968F\u673A\u52A0\u5165\u4E00\u4E2A\u6570\u5B57","gen.generate":"\u751F\u6210","gen.result":"\u751F\u6210\u7ED3\u679C","gen.entropy":"\u7EA6 {bits} \u4F4D\u71B5","gen.use":"\u7528\u4E8E\u5F53\u524D\u6761\u76EE","gen.error":"\u751F\u6210\u5931\u8D25\uFF1A{message}","gen.needClass":"\u81F3\u5C11\u9009\u62E9\u4E00\u79CD\u5B57\u7B26\u7C7B\u578B","gen.regenerate":"\u91CD\u65B0\u751F\u6210","gen.copied":"\u5DF2\u590D\u5236\u751F\u6210\u7ED3\u679C","modal.close":"\u5173\u95ED","modal.unsavedWarn":"\u5173\u95ED\u6B64\u5BF9\u8BDD\u6846\u4E0D\u4F1A\u4E22\u5931\u5DF2\u7ECF\u4FDD\u5B58\u5230\u6587\u4EF6\u7684\u5185\u5BB9\u3002","common.on":"\u5F00\u542F","common.off":"\u5173\u95ED","common.copyFailed":"\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u672C\u3002","common.replace":"\u66FF\u6362","panel.agentAccessSummary":"\u4EE3\u7406\u5DE5\u5177\uFF1A\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9 {reveal}\uFF0C\u4FEE\u6539\u5BC6\u7801\u5E93 {mutations}\uFF0C\u76F4\u63A5\u4F20\u5165\u4E3B\u5BC6\u7801 {passwordArgs}\u3002\u88AB\u8BFB\u53D6\u7684\u503C\u548C\u9644\u4EF6\u5185\u5BB9\u4F1A\u8FDB\u5165\u5DE5\u5177\u7ED3\u679C\u548C\u4F1A\u8BDD\u65E5\u5FD7\u3002","panel.agentToolsDisabled":"\u4EE3\u7406\u5DE5\u5177\u5DF2\u5728\u63D2\u4EF6\u914D\u7F6E\u4E2D\u5173\u95ED\u3002","toolbar.vaults":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","toolbar.unsavedBanner":"\u6709\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF1B\u4FDD\u5B58\u6216\u653E\u5F03\u524D\u4E0D\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002","toolbar.newEntryHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u6761\u76EE","toolbar.newGroupHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u5206\u7EC4","entry.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","group.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restoreHistoryUnsavedConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u672A\u4FDD\u5B58\u7684\u5F53\u524D\u7F16\u8F91\u4F1A\u88AB\u4E22\u5F03\uFF0C\u5DF2\u4FDD\u5B58\u7684\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.replaceAttachmentTitle":"\u66FF\u6362\u9644\u4EF6","entry.replaceAttachmentConfirm":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\u201C{name}\u201D\uFF0C\u4E0A\u4F20\u4F1A\u66FF\u6362\u5B83\u3002\u7EE7\u7EED\u5417\uFF1F","entry.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u65B0\u6761\u76EE","group.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u5206\u7EC4\u201C{name}\u201D","group.edit":"\u7F16\u8F91\u5206\u7EC4","settings.agentAccess":"\u4EE3\u7406\u8BBF\u95EE","common.change":"\u66F4\u6362","panel.kdbxFile":"KDBX \u6587\u4EF6","panel.openKdbxFile":"\u6253\u5F00 KDBX \u6587\u4EF6","panel.saveLocation":"\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseSaveLocation":"\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.keyFileChoice":"\u5BC6\u94A5\u6587\u4EF6\uFF08\u53EF\u9009\uFF09","panel.chooseKeyFile":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6","panel.keyFileTarget":"\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseKeyFileTarget":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","file.fileName":"\u6587\u4EF6\u540D","file.fileNameRequired":"\u8BF7\u8F93\u5165\u6587\u4EF6\u540D","file.home":"\u4E3B\u76EE\u5F55","file.up":"\u4E0A\u4E00\u7EA7","file.showAll":"\u663E\u793A\u6240\u6709\u6587\u4EF6","file.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u5939\u2026","file.loadError":"\u65E0\u6CD5\u8BFB\u53D6\u6587\u4EF6\u5939\uFF1A{message}","file.empty":"\u6B64\u6587\u4EF6\u5939\u4E2D\u6CA1\u6709\u53EF\u663E\u793A\u7684\u9879","file.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D\u4E00\u90E8\u5206","panel.openFileHint":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\u3002","panel.saveFileHint":"\u521B\u5EFA\u540E\u53EF\u5C06\u65B0\u6570\u636E\u5E93\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.openFileHintDevice":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\uFF1B\u6587\u4EF6\u4F1A\u4E0A\u4F20\u5230 DSH Host \u7684\u4E34\u65F6\u5DE5\u4F5C\u526F\u672C\uFF0C\u4FDD\u5B58\u65F6\u5199\u56DE\u6B64\u8BBE\u5907\u6216\u63D0\u793A\u4E0B\u8F7D\u3002","panel.saveFileHintDevice":"\u521B\u5EFA\u540E\u53EF\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4FDD\u5B58 .kdbx \u6587\u4EF6\uFF1B\u79FB\u52A8\u7AEF\u4F1A\u5728\u521B\u5EFA\u540E\u63D0\u793A\u4E0B\u8F7D\u5230\u8BBE\u5907\u3002","panel.deviceSaveHint":"\u5C06\u4E0B\u8F7D {name} \u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u521B\u5EFA\u540E\u4E5F\u53EF\u4EE5\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D\u3002","panel.keyFileSaveHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.browserSession":"\u6D4F\u89C8\u5668\u4E34\u65F6\u4F1A\u8BDD","panel.securityNoteDevice":"KDBX \u5B57\u8282\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host \u7684\u79C1\u6709\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u6D4F\u89C8\u5668\u672C\u5730\u6587\u4EF6\u6216\u4E0B\u8F7D\u540E\u624D\u7B97\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteHost":"\u8BE5\u5BC6\u7801\u5E93\u4FDD\u5B58\u5728 DSH Host\uFF0C\u4FDD\u5B58\u4F1A\u76F4\u63A5\u5199\u56DE Host \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteNew":"\u65B0\u5BC6\u7801\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u76F4\u63A5\u4FDD\u5B58\u5728 DSH Host \u7684\u6301\u4E45\u5316\u76EE\u5F55\uFF0C\u65E0\u9700\u5199\u56DE\u6216\u4E0B\u8F7D\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","local.deviceFile":"\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","local.kdbxDescription":"KDBX \u6570\u636E\u5E93","local.keyFileDescription":"\u5BC6\u94A5\u6587\u4EF6","local.mergeDescription":"\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","local.pending":"\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveToDevice":"\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savingToDevice":"\u6B63\u5728\u4FDD\u5B58\u5230\u8BBE\u5907\u2026","toolbar.deviceSavedToast":"\u5DF2\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savedHostOnlyToast":"\u5DF2\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveTempTitle":"\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u8BBE\u5907\u8BF7\u4F7F\u7528\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D","toolbar.downloadCopy":"\u4E0B\u8F7D\u526F\u672C","toolbar.downloadedToast":"\u5DF2\u4E0B\u8F7D\u526F\u672C\uFF1A{name}","toolbar.unsavedToDevice":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1B\u5F53\u524D\u53EA\u4FDD\u5B58\u5728\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4E2D\u3002","toolbar.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","toolbar.browserCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","toolbar.lockUnsavedToDeviceConfirm":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u9501\u5B9A\u540E\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4F1A\u88AB\u5220\u9664\uFF0C\u672A\u4E0B\u8F7D\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002\u4ECD\u8981\u9501\u5B9A\u5417\uFF1F","toolbar.lockUnsavedToDeviceLabel":"\u4ECD\u7136\u9501\u5B9A","settings.localFile":"\u672C\u673A\u6587\u4EF6","settings.localFileHandle":"\u53EF\u5199\u56DE\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","settings.localFilePending":"\u4EC5\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","settings.temporaryCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","download.title":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.save":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.close":"\u7A0D\u540E","download.vaultHint":"\u65B0\u6570\u636E\u5E93 {name} \u5C1A\u672A\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002\u8BF7\u4FDD\u5B58\uFF0C\u5426\u5219\u9501\u5B9A\u6216\u79BB\u5F00\u540E\u4F1A\u4E22\u5931\u3002","download.keyFileHint":"\u65B0\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6 {name} \u9700\u8981\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u4E22\u5931\u540E\u5C06\u65E0\u6CD5\u89E3\u5BC6\u5BC6\u7801\u5E93\u3002","download.savedToast":"\u5DF2\u5F00\u59CB\u4E0B\u8F7D {name}","download.failed":"\u65E0\u6CD5\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1A{message}","errors.tooManyVaults":"\u540C\u65F6\u6253\u5F00\u7684\u5BC6\u7801\u5E93\u8FC7\u591A\uFF0C\u8BF7\u5148\u9501\u5B9A\u4E00\u4E2A\u3002","errors.vaultDirty":"\u5BC6\u7801\u5E93\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539\u3002","errors.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","errors.localWritePermission":"\u6CA1\u6709\u5199\u5165\u8BE5\u6587\u4EF6\u7684\u6743\u9650\u3002\u8BF7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u4F7F\u7528\u201C\u4E0B\u8F7D\u526F\u672C\u201D\u3002","errors.localPickerFailed":"\u65E0\u6CD5\u6253\u5F00\u6587\u4EF6\u9009\u62E9\u5668\uFF1A{message}","errors.localReadFailed":"\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6587\u4EF6\uFF1A{message}","errors.uploadTooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E0A\u4F20\u5927\u5C0F\u9650\u5236\uFF08{limit}\uFF09\u3002","recent.title":"\u6700\u8FD1\u4F7F\u7528\u7684\u6570\u636E\u5E93","recent.clear":"\u6E05\u9664","recent.clearConfirm":"\u6E05\u7A7A\u6700\u8FD1\u4F7F\u7528\u8BB0\u5F55\uFF1F\u8FD9\u4E0D\u4F1A\u5220\u9664\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","recent.lastOpened":"\u4E0A\u6B21\u6253\u5F00 {time}","recent.pickAgain":"\u9700\u91CD\u65B0\u9009\u62E9\u6587\u4EF6","recent.remove":"\u4ECE\u6700\u8FD1\u5217\u8868\u79FB\u9664","recent.hint":"\u6700\u8FD1\u8BB0\u5F55\u53EA\u4FDD\u5B58\u6570\u636E\u5E93\u540D\u79F0\u3001\u6587\u4EF6\u540D\u548C\u6253\u5F00\u65F6\u95F4\uFF1B\u6D4F\u89C8\u5668\u652F\u6301\u65F6\u4F1A\u8BB0\u4F4F\u6587\u4EF6\u53E5\u67C4\u4EE5\u4FBF\u76F4\u63A5\u6253\u5F00\uFF0C\u5426\u5219\u70B9\u51FB\u540E\u4F1A\u8981\u6C42\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u3002","switcher.title":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","switcher.current":"\u5F53\u524D","switcher.unlocked":"\u5DF2\u89E3\u9501","switcher.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u6253\u5F00\u8FC7\u7684\u6570\u636E\u5E93","switcher.openOther":"\u6253\u5F00\u5176\u4ED6\u6587\u4EF6\u2026","switcher.loading":"\u6B63\u5728\u8BFB\u53D6\u6700\u8FD1\u8BB0\u5F55\u2026","panel.saveFileHintHost":"\u65B0\u6570\u636E\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684 {dir} \u76EE\u5F55\uFF0C\u65E0\u9700\u4E0B\u8F7D\u3002","panel.keyFileSaveHintHost":"\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684\u540C\u4E00\u76EE\u5F55\u3002","recent.hostVault":"Host \u6587\u4EF6","files.title":"\u672C\u5730 Workspaces","files.refresh":"\u5237\u65B0","files.refreshTitle":"\u91CD\u65B0\u8BFB\u53D6 {root} \u4E0B\u7684 KDBX \u6587\u4EF6","files.upload":"\u4E0A\u4F20\u6587\u4EF6","files.uploading":"\u4E0A\u4F20\u4E2D\u2026","files.uploaded":"\u5DF2\u4E0A\u4F20 {name}","files.remove":"\u4ECE\u5217\u8868\u79FB\u9664","files.restore":"\u6062\u590D\u5DF2\u79FB\u9664\uFF08{count}\uFF09","files.empty":"\u6CA1\u6709\u627E\u5230 .kdbx \u6587\u4EF6","files.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026","files.selectPlaceholder":"\u9009\u62E9 KDBX \u6587\u4EF6","files.unlocked":"\u5DF2\u89E3\u9501","files.recent":"\u6700\u8FD1","files.device":"\u8BBE\u5907\u6587\u4EF6","files.plugin":"\u63D2\u4EF6\u76EE\u5F55","files.chooseHint":"\u8BF7\u4ECE\u4E0A\u65B9\u4E0B\u62C9\u9009\u62E9 KDBX \u6587\u4EF6\uFF0C\u6216\u5728\u53F3\u4FA7\u4E0A\u4F20 .kdbx \u6587\u4EF6\u3002","files.current":"\u5F53\u524D"},Bt={"panel.title":"KDBX","panel.subtitle":"Local KeePass KDBX databases","panel.unlockTitle":"Unlock a vault","panel.unlockSubtitle":"Open a KDBX file from the device running this browser; the master password goes only to this Host and stays in memory by default.","panel.recent":"Recent","panel.noRecent":"No recent vaults yet","panel.openVaults":"Unlocked vaults","panel.useVault":"Switch","panel.tabUnlock":"Unlock","panel.tabCreate":"New vault","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"Choose a KDBX file first","panel.passwordPlaceholder":"Enter master password","panel.keyFilePlaceholder":"Key file path (optional)","panel.remember":"Remember password for agent tools","panel.rememberHint":"Stores the master password and key-file bytes in the local DSH credential store so agent tools can unlock this file; otherwise they stay only in memory.","panel.keyFileHint":"Optional; password and key file can be used together.","panel.keyFileHintHost":"Optional; the selected key file is also stored on the DSH Host and can be used with a password.","panel.unlock":"Unlock","panel.unlocking":"Unlocking\u2026","panel.creating":"Creating\u2026","panel.createTitle":"Create a new KDBX vault","panel.createName":"Database name","panel.createNamePlaceholder":"My vault","panel.createPassword":"Master password","panel.createConfirm":"Confirm master password","panel.mismatch":"The passwords do not match","panel.generateKeyFile":"Generate a new key file","panel.generateKeyFileHint":"Generates a random key file and later prompts you to save it to this device.","panel.keyFileRequired":"Choose a key file location when generating one","panel.overwrite":"Overwrite existing file","panel.overwriteKeyFile":"Overwrite existing key file","panel.create":"Create and unlock","panel.strongPassword":"Enter a master password or configure a key file","panel.securityNote":"Saves are atomic, the file mode is 600, and master passwords never enter logs.","panel.noVault":"No vault is unlocked","panel.back":"Back","panel.refreshStatus":"Refresh status","panel.credentialsUnavailable":"No DSH credential store is available in this profile, so the password cannot be remembered.","panel.openExisting":"Open","common.cancel":"Cancel","common.confirm":"Confirm","common.save":"Save","common.saving":"Saving\u2026","common.saved":"Saved","common.delete":"Delete","common.close":"Close","common.copy":"Copy","common.copied":"Copied","common.use":"Use","common.generate":"Generate","common.regenerate":"Regenerate","common.loading":"Loading\u2026","common.retry":"Retry","common.back":"Back","common.open":"Open","common.optional":"Optional","common.name":"Name","common.path":"Path","common.password":"Master password","common.error":"Something went wrong","common.dismiss":"Dismiss","common.remove":"Remove","common.add":"Add","common.confirmTitle":"Please confirm","common.discard":"Discard changes","errors.invalidCredentials":"The master password or key file is incorrect.","errors.locked":"The vault is locked. Unlock it again.","errors.fileExists":"The target file already exists.","errors.fileChanged":"The file changed on disk after unlocking. Reload it or force-save to overwrite it.","errors.fileNotFound":"The file was not found.","errors.notKdbx":"The selected file is not a KDBX database.","errors.unsupported":"This KDBX version or feature is not supported.","errors.corrupt":"The file is corrupt or cannot be decrypted.","errors.keyfile":"The key file is invalid.","errors.tooLarge":"The file exceeds the size limit.","errors.pathNotAllowed":"The path is outside the plugin allow-list.","errors.noCredentials":"A master password or key file is required.","errors.rawPasswordDisabled":"Tools cannot take a raw master password. Unlock in the vault panel or set passwordEnv.","errors.revealDisabled":"Agent reveal is disabled.","errors.mutationsDisabled":"Agent mutations are disabled.","errors.notFound":"The entry or group was not found.","errors.totp":"Could not generate TOTP: {message}","errors.generic":"Operation failed: {message}","toolbar.save":"Save","toolbar.saving":"Saving\u2026","toolbar.lock":"Lock","toolbar.settings":"Database settings","toolbar.generator":"Password generator","toolbar.newEntry":"New entry","toolbar.newGroup":"New group","toolbar.search":"Search titles, usernames, URLs, notes, tags\u2026","toolbar.allEntries":"All entries","toolbar.unsaved":"Unsaved changes","toolbar.saved":"Saved","toolbar.entryCount":"{count} entries","toolbar.filtered":"Showing {shown} of {total} entries","toolbar.searchInGroup":"Search in {group}\u2026","toolbar.forceSave":"Force save","toolbar.reload":"Reload from device file","toolbar.refresh":"Refresh","toolbar.back":"Back","toolbar.savedToast":"Database saved","toolbar.lockedToast":"Locked","tree.all":"All entries","tree.recycle":"Recycle bin","tree.expand":"Expand","tree.collapse":"Collapse","tree.groups":"Groups","tree.loading":"Loading groups\u2026","tree.selectGroup":"Select group","tree.root":"Root group","list.empty":"No entries","list.emptySearch":"No matching entries","list.emptyHint":"Use \u201CNew entry\u201D to add one","list.expired":"Expired","list.totp":"TOTP","list.attachment":"{count} attachments","list.newTitle":"New entry","list.loading":"Loading entries\u2026","list.noSelection":"Select an entry","list.noSelectionHint":"Select an entry from the list or create a new one.","list.groupHint":"Select a group to view or edit it.","entry.untitled":"Untitled","entry.title":"Title","entry.username":"Username","entry.password":"Password","entry.url":"URL","entry.notes":"Notes","entry.tags":"Tags","entry.tagsPlaceholder":"Separate with commas","entry.group":"Group","entry.customFields":"Custom fields","entry.addField":"Add field","entry.fieldName":"Field name","entry.fieldValue":"Field value","entry.fieldProtected":"Protected","entry.fieldNameRequired":"Custom fields need a name","entry.duplicateField":"Duplicate field name: {name}","entry.standardField":"Cannot use a standard field name: {name}","entry.expires":"Expires","entry.expiryTime":"Expiry time","entry.expiryRequired":"Set an expiry time when expiry is enabled","entry.advanced":"Advanced","entry.overrideUrl":"URL override","entry.icon":"Standard icon number","entry.iconInvalid":"The icon number must be an integer between 0 and 68","entry.fgColor":"Foreground color","entry.bgColor":"Background color","entry.colorPlaceholder":"#rrggbb","entry.attachments":"Attachments","entry.addAttachment":"Add attachment","entry.uploading":"Adding\u2026","entry.attachmentExisting":"An attachment with this name exists and will be replaced.","entry.noAttachments":"No attachments","entry.download":"Download","entry.deleteAttachment":"Delete attachment","entry.deleteAttachmentConfirm":"Remove attachment \u201C{name}\u201D from this entry?","entry.history":"History","entry.historyEmpty":"No history yet","entry.historyLoad":"View history","entry.restoreHistory":"Restore","entry.restoreHistoryConfirm":"Restore the snapshot from {time}? The current state will be added to history.","entry.historyTime":"Time","entry.save":"Save entry","entry.saving":"Saving\u2026","entry.delete":"Delete entry","entry.deletePermanently":"Delete permanently","entry.deleteConfirm":"Move \u201C{title}\u201D to the recycle bin?","entry.deletePermanentConfirm":"Permanently delete \u201C{title}\u201D? This cannot be undone.","entry.restore":"Restore from recycle bin","entry.saveSuccess":"Entry saved","entry.deleteSuccess":"Entry deleted","entry.restoreSuccess":"Entry restored","entry.copyPassword":"Copy password","entry.showPassword":"Show password","entry.hidePassword":"Hide password","entry.generate":"Generate","entry.openUrl":"Open URL","entry.mobileBack":"Back to list","entry.modified":"Modified: {time}","entry.markedProtected":"Protected fields are shown as password inputs by default.","entry.restoreHistorySuccess":"History restored","entry.attachmentAdded":"Attachment added","entry.attachmentRemoved":"Attachment removed","entry.historyLoadError":"Could not load history: {message}","entry.unsavedSwitchTitle":"Unsaved changes","entry.unsavedSwitch":"The current editor has unsaved changes. Continuing will discard them. Continue?","totp.title":"One-time password","totp.remaining":"Refreshes in {seconds}s","totp.copy":"Copy code","totp.error":"Could not generate code: {message}","group.title":"Group","group.root":"Root group","group.recycle":"Recycle bin","group.notes":"Notes","group.tags":"Tags","group.parent":"Parent group","group.entries":"Entries","group.groups":"Subgroups","group.save":"Save group","group.delete":"Delete group","group.deleteConfirm":"Move group \u201C{name}\u201D to the recycle bin? Its entries move with it.","group.deletePermanentConfirm":"Permanently delete group \u201C{name}\u201D and its contents?","group.deletePermanently":"Delete group permanently","group.emptyRecycle":"Empty recycle bin","group.emptyRecycleConfirm":"Permanently delete everything in the recycle bin?","group.restore":"Restore group","group.restoreSuccess":"Group restored","group.saveSuccess":"Group saved","group.deleteSuccess":"Group deleted","group.emptySuccess":"Removed {entries} entries and {groups} groups","group.rootCannotDelete":"The root group cannot be deleted","group.recycleCannotDelete":"The recycle bin cannot be deleted; empty it instead","group.directEntries":"Direct entries: {count}","group.totalEntries":"All entries: {count}","group.nameRequired":"The group name is required","settings.title":"Database settings","settings.overview":"Overview","settings.name":"Name","settings.path":"Path","settings.keyFile":"Key file","settings.format":"Format","settings.kdf":"Key derivation","settings.cipher":"Cipher","settings.entries":"Entries","settings.groups":"Groups","settings.savedCredential":"Agent credential","settings.savedYes":"Saved","settings.savedNo":"Not saved","settings.credentials":"Change master password / key file","settings.newPassword":"New master password","settings.confirmPassword":"Confirm new password","settings.passwordMismatch":"The passwords do not match","settings.newKeyFile":"New key file","settings.generateKeyFile":"Generate a new key file","settings.removeKeyFile":"Stop using the key file","settings.removePassword":"Remove master password (use key file only)","settings.passwordConflict":"Cannot set a new password and remove the password at the same time","settings.invalidColor":"Colors must be in #RRGGBB format","settings.applyCredentials":"Update and save","settings.credentialsHint":"Leave the new password blank to keep the current one. Changes are written immediately. A remembered agent credential is updated when the new factors are available, or removed otherwise; unlock with Remember to store it again.","settings.needChange":"Enter a new password, a key file, or remove the key file","settings.credentialsSuccess":"Credentials updated","settings.formatKdf":"File format and KDF","settings.version":"Version","settings.kdfSelect":"Key derivation","settings.applyVersion":"Set version","settings.applyKdf":"Set KDF","settings.formatHint":"Changing format or KDF saves and re-encrypts the file immediately. KDBX 3 supports AES-KDF only.","settings.versionSuccess":"Version updated","settings.kdfSuccess":"KDF updated","settings.maintenance":"Maintenance","settings.cleanup":"Clean unused data","settings.cleanupHint":"Trim history to the database rules and remove unused attachments and custom icons.","settings.emptyRecycle":"Empty recycle bin","settings.createRecycle":"Create recycle bin","settings.forgetCredential":"Forget saved agent credential","settings.forgetCredentialHint":"After removal, agent tools need a password, passwordEnv, or an unlock in the panel.","settings.reload":"Reload from device file","settings.reloadHint":"Discard unsaved in-memory changes and reread the KDBX file on this device.","settings.merge":"Merge another vault","settings.mergePath":"Other KDBX file","settings.mergePassword":"Other vault master password","settings.mergeKeyFile":"Other vault key file","settings.mergeButton":"Merge and save","settings.mergeHint":"Choose another KDBX file from this device. Both databases must share the same root UUID; merge handles additions, edits and deletions with KeePass rules.","settings.mergeSuccess":"Merged and saved","settings.cleanupSuccess":"Cleaned and saved","settings.forgetSuccess":"Saved agent credential removed","settings.reloadSuccess":"Reloaded from the device file","settings.confirmCleanup":"Clean history, unused attachments and icons?","settings.confirmEmpty":"Permanently delete everything in the recycle bin?","settings.confirmForget":"Delete this vault\u2019s master password from the DSH credential store?","settings.confirmReload":"Discard unsaved in-memory changes and reload from disk?","settings.confirm":"Confirm","settings.warning":"This cannot be undone.","settings.kdfUnavailable3":"KDBX 3 uses AES-KDF","settings.mergePathRequired":"Choose the KDBX file to merge first","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} passes \xB7 parallelism {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} rounds","settings.emptySuccess":"Recycle bin emptied","settings.createRecycleSuccess":"Recycle bin created","settings.noRecycle":"This database has no recycle bin enabled","settings.close":"Close","gen.title":"Password generator","gen.modePassword":"Random password","gen.modePassphrase":"Passphrase","gen.length":"Length","gen.lowercase":"Lowercase letters","gen.uppercase":"Uppercase letters","gen.digits":"Digits","gen.symbols":"Symbols","gen.excludeAmbiguous":"Exclude ambiguous characters (Il1O0o)","gen.words":"Word count","gen.separator":"Separator","gen.capitalize":"Capitalize words","gen.includeNumber":"Include a random number","gen.generate":"Generate","gen.result":"Generated value","gen.entropy":"About {bits} bits of entropy","gen.use":"Use in entry","gen.error":"Generation failed: {message}","gen.needClass":"Select at least one character class","gen.regenerate":"Regenerate","gen.copied":"Generated value copied","modal.close":"Close","modal.unsavedWarn":"Closing this dialog does not discard content already saved to the file.","common.on":"on","common.off":"off","common.copyFailed":"Copy failed; select the text manually.","common.replace":"Replace","panel.agentAccessSummary":"Agent tools: reveal protected content {reveal}, edit vault content {mutations}, raw password arguments {passwordArgs}. Revealed values and attachment contents enter tool results and session logs.","panel.agentToolsDisabled":"Agent tools are disabled in the plugin configuration.","toolbar.vaults":"Vaults & history","toolbar.unsavedBanner":"There are unsaved editor changes; auto-lock is paused until you save or discard them.","toolbar.newEntryHint":"Creates and saves a new entry immediately","toolbar.newGroupHint":"Creates and saves a new group immediately","entry.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete \u201C{title}\u201D? This cannot be undone.","group.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete group \u201C{name}\u201D and its contents? This cannot be undone.","entry.restoreHistoryUnsavedConfirm":"Restore the snapshot from {time}? Unsaved edits will be discarded, and the current saved state will be added to history.","entry.replaceAttachmentTitle":"Replace attachment","entry.replaceAttachmentConfirm":"An attachment named \u201C{name}\u201D already exists and will be replaced. Continue?","entry.createSuccess":"New entry created and saved","group.createSuccess":"Group \u201C{name}\u201D created and saved","group.edit":"Edit group","settings.agentAccess":"Agent access","common.change":"Change","panel.kdbxFile":"KDBX file","panel.openKdbxFile":"Open KDBX file","panel.saveLocation":"Save location","panel.chooseSaveLocation":"Choose save location","panel.keyFileChoice":"Key file (optional)","panel.chooseKeyFile":"Choose key file","panel.keyFileTarget":"Key file location","panel.chooseKeyFileTarget":"Choose key file location","file.fileName":"File name","file.fileNameRequired":"Enter a file name","file.home":"Home","file.up":"Up","file.showAll":"Show all files","file.loading":"Loading folder\u2026","file.loadError":"Could not read folder: {message}","file.empty":"Nothing to show in this folder","file.truncated":"The listing was truncated; only the first part is shown","panel.openFileHint":"Choose a .kdbx file from the device running this browser.","panel.saveFileHint":"Save the new database to this device after creating it.","panel.openFileHintDevice":"Pick a .kdbx file from the device running this browser. It is uploaded to a temporary Host work copy; saves write back to this device or prompt for a download.","panel.saveFileHintDevice":"After creation the .kdbx file can be saved in this browser; mobile devices are prompted to download it.","panel.deviceSaveHint":"Downloads {name} to this device; after creation you can also use \u201CSave to device\u201D.","panel.keyFileSaveHint":"A random key file is generated and you will be prompted to save it to this device.","panel.browserSession":"Browser session","panel.securityNoteDevice":"KDBX bytes go only to a private temporary copy on this DSH Host; nothing reaches your device until it is written back or downloaded. Master passwords never enter logs.","panel.securityNoteHost":"This vault is stored on the DSH Host, and saves write directly back to the Host file. Master passwords never enter logs.","panel.securityNoteNew":"New vaults and their key files are stored directly in the persistent DSH Host directory; no write-back or download is needed. Master passwords never enter logs.","local.deviceFile":"File on this device","local.kdbxDescription":"KDBX database","local.keyFileDescription":"Key file","local.mergeDescription":"KDBX file to merge","local.pending":"Not saved to device yet","toolbar.saveToDevice":"Save to device","toolbar.savingToDevice":"Saving to device\u2026","toolbar.deviceSavedToast":"Saved to device","toolbar.savedHostOnlyToast":"Saved to the temporary Host copy; not on your device yet","toolbar.saveTempTitle":"Saves to the temporary Host copy; use \u201CSave to device\u201D to update your file","toolbar.downloadCopy":"Download copy","toolbar.downloadedToast":"Downloaded copy: {name}","toolbar.unsavedToDevice":"Changes are not on your device yet; they exist only in the temporary Host copy.","toolbar.localWriteFailed":"Could not write the local file: {message}","toolbar.browserCopy":"temporary browser copy","toolbar.lockUnsavedToDeviceConfirm":"Changes have not been saved to your device. Locking deletes the temporary Host copy, so undownloaded changes are lost. Lock anyway?","toolbar.lockUnsavedToDeviceLabel":"Lock anyway","settings.localFile":"Local file","settings.localFileHandle":"Writable file on this device","settings.localFilePending":"Temporary Host copy only; not saved to device","settings.temporaryCopy":"Temporary browser copy","download.title":"Save to device","download.save":"Save to device","download.close":"Later","download.vaultHint":"The new database {name} is not on your device yet. Save it now or it will be lost when this vault locks or closes.","download.keyFileHint":"The new key file {name} must be saved to your device; without it the vault cannot be decrypted.","download.savedToast":"Download started for {name}","download.failed":"Could not save to device: {message}","errors.tooManyVaults":"Too many vaults are open at once; lock one first.","errors.vaultDirty":"The vault has unsaved changes.","errors.localWriteFailed":"Could not write the local file: {message}","errors.localWritePermission":"Permission to write that file was denied. Choose the file again or use \u201CDownload copy\u201D.","errors.localPickerFailed":"Could not open the file picker: {message}","errors.localReadFailed":"Could not read the selected file: {message}","errors.uploadTooLarge":"The file exceeds the upload limit ({limit}).","recent.title":"Recent databases","recent.clear":"Clear","recent.clearConfirm":"Clear recent databases? This does not delete any KDBX files on your device.","recent.lastOpened":"Last opened {time}","recent.pickAgain":"Choose file again","recent.remove":"Remove from recent databases","recent.hint":"Recent entries store only the database name, file name and open time. Browsers that support it remember the file handle for direct reopening; otherwise you will choose the file again after clicking.","switcher.title":"Vaults & history","switcher.current":"Current","switcher.unlocked":"Unlocked","switcher.noRecent":"No recent databases yet","switcher.openOther":"Open another file\u2026","switcher.loading":"Loading recent databases\u2026","panel.saveFileHintHost":"New databases and their key files are stored on the DSH Host in {dir}; no download is needed.","panel.keyFileSaveHintHost":"The generated key file is stored in the same DSH Host directory.","recent.hostVault":"Host file","files.title":"Local Workspaces","files.refresh":"Refresh","files.refreshTitle":"Reload KDBX files under {root}","files.upload":"Upload file","files.uploading":"Uploading\u2026","files.uploaded":"Uploaded {name}","files.remove":"Remove from list","files.restore":"Restore removed ({count})","files.empty":"No .kdbx files found","files.loading":"Loading files\u2026","files.selectPlaceholder":"Select a KDBX file","files.unlocked":"Unlocked","files.recent":"Recent","files.device":"Device file","files.plugin":"Plugin folder","files.chooseHint":"Choose a KDBX file from the dropdown above, or upload a .kdbx file on the right.","files.current":"Current"};var Da=`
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

/* Single-page flat layout aligned with the other DSH plugins */
.dsh-kdbx-workspace {
  display: flex; flex: 1; flex-direction: column;
  min-width: 0; min-height: 0; overflow: hidden;
}
.dsh-kdbx-panel {
  --dsh-kdbx-surface: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base));
  --dsh-kdbx-surface-strong: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base));
  --dsh-kdbx-shadow: none;
  --dsh-kdbx-shadow-lg: 0 10px 28px rgba(0, 0, 0, .16);
  --dsh-kdbx-accent-soft: color-mix(in srgb, var(--dsh-kdbx-accent) 8%, transparent);
  --dsh-kdbx-accent-soft-hover: color-mix(in srgb, var(--dsh-kdbx-accent) 13%, transparent);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}
.dsh-kdbx-panel .dsh-kdbx-btn {
  min-height: 32px; padding: 0 11px; gap: 6px; border-radius: 6px;
  border: .5px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  background: transparent; color: var(--dsw-alias-label-primary); font-size: 12.5px;
  transition: background .14s ease, border-color .14s ease, color .14s ease;
}
.dsh-kdbx-panel .dsh-kdbx-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  border-color: var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
}
.dsh-kdbx-panel .dsh-kdbx-btn:active:not(:disabled) { transform: none; }
.dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 28px; padding: 0 9px; border-radius: 5px; font-size: 12px; }
.dsh-kdbx-panel .dsh-kdbx-btn-primary {
  border: .5px solid var(--dsw-alias-button-primary-fill, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-button-primary-fill, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff); box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-btn-primary:hover:not(:disabled) {
  border-color: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  background: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dsh-kdbx-panel .dsh-kdbx-btn-accent {
  border-color: transparent; background: transparent; color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-panel .dsh-kdbx-btn-accent:hover:not(:disabled) {
  border-color: transparent; background: var(--dsh-kdbx-accent-soft-hover); color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-panel .dsh-kdbx-icon-btn {
  width: 28px; height: 28px; border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-icon-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-input {
  min-height: 34px; padding: 6px 10px; border-radius: 6px;
  border: .5px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  font-size: 13px;
}
.dsh-kdbx-panel .dsh-kdbx-input:hover:not(:disabled) {
  border-color: var(--dsw-alias-border-l3, var(--dsh-kdbx-border-strong));
}
.dsh-kdbx-panel .dsh-kdbx-input:focus {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
}
.dsh-kdbx-panel .dsh-kdbx-file-card,
.dsh-kdbx-panel .dsh-kdbx-advanced,
.dsh-kdbx-panel .dsh-kdbx-totp,
.dsh-kdbx-panel .dsh-kdbx-generator-result,
.dsh-kdbx-panel .dsh-kdbx-settings-section {
  border: 1px solid transparent; border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-warning-block { border-radius: 6px; box-shadow: none; }
.dsh-kdbx-panel .dsh-kdbx-file-card { padding: 9px 11px; }
.dsh-kdbx-panel .dsh-kdbx-file-card[data-prominent="true"] {
  border-color: transparent; background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-panel .dsh-kdbx-file-icon {
  width: 32px; height: 32px; border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-file-choose {
  min-height: 42px; padding: 9px 11px; border-radius: 6px;
  border: 1px dashed var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-file-choose:hover:not(:disabled) {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-panel .dsh-kdbx-file-choose-prominent {
  min-height: 58px; flex-direction: row; gap: 9px; font-size: 13px;
}
.dsh-kdbx-panel .dsh-kdbx-file-choose-prominent svg { width: 19px; height: 19px; }
.dsh-kdbx-panel .dsh-kdbx-modal {
  border-radius: 10px; border: .5px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border));
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
  box-shadow: 0 10px 28px rgba(0, 0, 0, .16);
}
.dsh-kdbx-panel .dsh-kdbx-modal-layer { background: rgba(0, 0, 0, .3); backdrop-filter: none; -webkit-backdrop-filter: none; }
.dsh-kdbx-panel .dsh-kdbx-banner {
  margin: 8px 14px 0; padding: 7px 10px; border-radius: 6px;
  border: 1px solid transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
}
.dsh-kdbx-panel .dsh-kdbx-banner-error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 25%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-toast { border-radius: 8px; }
.dsh-kdbx-panel .dsh-kdbx-empty-icon {
  width: 42px; height: 42px; border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  box-shadow: none; border: 0;
}
.dsh-kdbx-panel .dsh-kdbx-empty-title { font-size: 15px; }

/* Workspace content panes */
.dsh-kdbx-panel .dsh-kdbx-body {
  grid-template-columns: clamp(260px, 30vw, 360px) minmax(0, 1fr);
}
.dsh-kdbx-panel .dsh-kdbx-tree { display: none; }
.dsh-kdbx-panel .dsh-kdbx-mobile-groups { display: block; }
.dsh-kdbx-panel .dsh-kdbx-mobile-only { display: inline-flex; }
.dsh-kdbx-panel .dsh-kdbx-list-head { padding: 12px 12px 8px; gap: 8px; }
.dsh-kdbx-panel .dsh-kdbx-list-scroll { padding: 4px 8px 14px; }
.dsh-kdbx-panel .dsh-kdbx-detail { background: transparent; }
.dsh-kdbx-panel .dsh-kdbx-detail-top { padding: 12px 16px 10px; background: transparent; }
.dsh-kdbx-panel .dsh-kdbx-detail-scroll { padding: 14px 16px 22px; gap: 12px; }
.dsh-kdbx-panel .dsh-kdbx-detail-footer { padding: 10px 16px; background: transparent; }
.dsh-kdbx-panel .dsh-kdbx-search {
  border-radius: 6px; border-color: transparent;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
}
.dsh-kdbx-panel .dsh-kdbx-search:hover { border-color: var(--dsw-alias-border-l1, var(--dsh-kdbx-border)); }
.dsh-kdbx-panel .dsh-kdbx-search:focus {
  border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
  background: var(--dsw-alias-bg-layer-1, var(--dsh-kdbx-surface));
}
.dsh-kdbx-panel .dsh-kdbx-list-actions .dsh-kdbx-btn {
  border-color: transparent; background: transparent; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-list-actions .dsh-kdbx-btn:hover:not(:disabled) {
  border-color: transparent; background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-tree-row { border-radius: 5px; min-height: 32px; }
.dsh-kdbx-panel .dsh-kdbx-entry-row {
  border-radius: 6px; margin: 1px 0; padding: 8px;
  transition: background .14s ease;
}
.dsh-kdbx-panel .dsh-kdbx-entry-row:hover { background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover)); }
.dsh-kdbx-panel .dsh-kdbx-entry-row[data-selected="true"] {
  border-color: transparent; background: var(--dsh-kdbx-accent-soft); box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-entry-avatar {
  width: 30px; height: 30px; border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  box-shadow: none; border: 0; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-panel .dsh-kdbx-badge { border-radius: 999px; }

/* Flat unlock / create area */
.dsh-kdbx-panel .dsh-kdbx-unlock {
  padding: 28px 20px 44px; background: transparent;
  align-items: flex-start; justify-content: center;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-inner {
  width: min(560px, 100%); max-width: 560px; margin: 0 auto;
  display: flex; flex-direction: column; gap: 14px;
  padding: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-head { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.dsh-kdbx-panel .dsh-kdbx-unlock-head strong {
  font-size: 18px; font-weight: 650; letter-spacing: -.01em; line-height: 1.3;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-head span {
  font-size: 12px; color: var(--dsw-alias-label-secondary, var(--dsw-alias-label-tertiary));
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: ltr; text-align: left;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form { gap: 12px; }
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-btn-primary {
  min-height: 36px; border-radius: 6px; font-size: 13px;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-note { padding-top: 10px; }
.dsh-kdbx-panel .dsh-kdbx-tabs {
  display: inline-flex; align-self: stretch; gap: 16px; padding: 0; width: 100%;
  border: 0; border-bottom: .5px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border));
  border-radius: 0; background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-tab {
  position: relative; padding: 6px 1px 8px; border-radius: 0; background: transparent;
  color: var(--dsw-alias-label-secondary); font-size: 12.5px; font-weight: 500;
}
.dsh-kdbx-panel .dsh-kdbx-tab:hover { color: var(--dsw-alias-label-primary); }
.dsh-kdbx-panel .dsh-kdbx-tab-active {
  background: transparent; color: var(--dsw-alias-label-primary); font-weight: 600; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-tab-active::after {
  content: ''; position: absolute; left: 0; right: 0; bottom: -1px;
  height: 2px; border-radius: 2px; background: var(--dsh-kdbx-accent);
}

/* Flat single-page top bar */
.dsh-kdbx-topbar {
  flex: none; border-bottom: .5px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border));
  background: var(--dsw-alias-bg-base);
}
.dsh-kdbx-topbar-main {
  display: flex; align-items: flex-start; gap: 16px; padding: 10px 16px; flex-wrap: wrap;
}
.dsh-kdbx-topbar-left {
  display: flex; align-items: center; gap: 8px; min-width: 0; flex: 0 1 300px;
}
.dsh-kdbx-topbar-brand {
  display: inline-flex; align-items: center; gap: 7px; flex: none;
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-topbar-logo {
  width: 30px; height: 30px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 6px; background: var(--dsw-alias-bg-layer-2, var(--dsh-kdbx-surface-strong));
  color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-topbar-name {
  font-size: 14px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap;
}
.dsh-kdbx-vault-select {
  width: 100%; min-width: 0; height: 32px; padding: 0 9px;
  border: .5px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border-strong));
  border-radius: 6px; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 12.5px; cursor: pointer;
  transition: border-color .14s ease, background .14s ease, box-shadow .14s ease;
}
.dsh-kdbx-vault-select:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
}
.dsh-kdbx-vault-select:focus {
  outline: none; border-color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsh-kdbx-accent) 14%, transparent);
}
.dsh-kdbx-vault-select:disabled { opacity: .55; cursor: default; }
.dsh-kdbx-workspace-bar {
  flex: 1 1 440px; min-width: 0; display: flex; flex-direction: column; gap: 6px;
  align-items: stretch; padding: 0; border: 0; border-radius: 0; background: transparent;
}
.dsh-kdbx-workspace-head {
  display: flex; align-items: center; gap: 6px; flex-wrap: wrap; width: 100%; min-width: 0;
}
.dsh-kdbx-workspace-title {
  display: inline-flex; align-items: center; gap: 5px; flex: none;
  font-size: 11.5px; font-weight: 600; color: var(--dsw-alias-label-secondary); white-space: nowrap;
}
.dsh-kdbx-workspace-title svg { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dsh-kdbx-workspace-path {
  flex: 1 1 120px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  direction: ltr; text-align: left;
}
.dsh-kdbx-workspace-head .dsh-kdbx-btn-small {
  min-height: 26px; padding: 0 7px; border-radius: 4px;
  border-color: transparent; background: transparent; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-workspace-head .dsh-kdbx-btn-small:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  border-color: transparent; color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-workspace-files {
  display: flex; align-items: center; flex-wrap: wrap; gap: 4px;
  max-height: 64px; overflow: auto; width: 100%;
}
.dsh-kdbx-file-pill {
  display: inline-flex; align-items: center; max-width: 240px; height: 26px;
  border: 0; border-radius: 5px; background: transparent; color: var(--dsw-alias-label-secondary);
  transition: background .14s ease, color .14s ease;
}
.dsh-kdbx-file-pill:hover {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-file-pill[data-current="true"] {
  background: var(--dsh-kdbx-accent-soft); color: var(--dsh-kdbx-accent);
}
.dsh-kdbx-file-pill-main {
  display: inline-flex; align-items: center; gap: 5px; min-width: 0; height: 100%;
  padding: 0 6px 0 8px; border: 0; background: transparent;
  color: inherit; font: inherit; font-size: 12px; font-weight: 500; cursor: pointer;
}
.dsh-kdbx-file-pill-main > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-kdbx-file-pill-main svg { flex: none; opacity: .78; }
.dsh-kdbx-file-pill-main:hover { color: var(--dsh-kdbx-accent); }
.dsh-kdbx-file-pill-remove {
  display: inline-flex; align-items: center; justify-content: center;
  width: 22px; height: 100%; padding: 0; border: 0; border-radius: 0 5px 5px 0;
  background: transparent; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  cursor: pointer;
}
.dsh-kdbx-file-pill-remove:hover {
  color: var(--dsw-alias-state-error-primary);
  background: var(--dsw-alias-interactive-bg-hover-danger, var(--dsw-alias-interactive-bg-hover));
}
.dsh-kdbx-workspace-empty {
  padding: 2px 1px; font-size: 12px;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-workspace-restore {
  align-self: flex-start; padding: 0; border: 0; background: transparent;
  color: var(--dsh-kdbx-accent); font: inherit; font-size: 11.5px; cursor: pointer;
}
.dsh-kdbx-workspace-restore:hover { text-decoration: underline; }

/* Unlocked vault toolbar */
.dsh-kdbx-vaultbar {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex: none;
  min-height: 40px; padding: 5px 16px;
  border-bottom: .5px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border));
  background: transparent; flex-wrap: wrap;
}
.dsh-kdbx-vaultbar-info { min-width: 0; flex: 1 1 180px; display: flex; flex-direction: column; gap: 1px; }
.dsh-kdbx-vaultbar-title {
  display: flex; align-items: center; gap: 6px; min-width: 0;
  font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsh-kdbx-vaultbar-title > span:first-child { overflow: hidden; text-overflow: ellipsis; }
.dsh-kdbx-vaultbar-path {
  font-size: 11px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; text-align: left;
}
.dsh-kdbx-vaultbar-actions {
  display: flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end;
}
.dsh-kdbx-vaultbar-actions .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent) {
  border-color: transparent; background: transparent; color: var(--dsw-alias-label-secondary);
}
.dsh-kdbx-vaultbar-actions .dsh-kdbx-btn:not(.dsh-kdbx-btn-primary):not(.dsh-kdbx-btn-accent):hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}

@media (max-width: 900px) {
  .dsh-kdbx-panel .dsh-kdbx-body { grid-template-columns: minmax(0, 1fr); }
  .dsh-kdbx-panel .dsh-kdbx-topbar-main { padding: 8px 10px; gap: 10px; }
  .dsh-kdbx-panel .dsh-kdbx-topbar-left { flex: 1 1 100%; }
  .dsh-kdbx-panel .dsh-kdbx-workspace-bar { flex: 1 1 100%; }
  .dsh-kdbx-panel .dsh-kdbx-vaultbar { padding: 8px 10px; }
  .dsh-kdbx-panel .dsh-kdbx-vaultbar-actions { width: 100%; justify-content: flex-start; }
  .dsh-kdbx-panel .dsh-kdbx-unlock { padding: 18px 12px 30px; }
  .dsh-kdbx-panel .dsh-kdbx-workspace-files {
    flex-wrap: nowrap; max-height: none; overflow-x: auto; overflow-y: hidden; padding-bottom: 2px;
  }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel input, .dsh-kdbx-panel select, .dsh-kdbx-panel textarea,
  .dsh-kdbx-panel .dsh-kdbx-input, .dsh-kdbx-panel .dsh-kdbx-vault-select,
  .dsh-kdbx-panel .dsh-kdbx-search { font-size: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-topbar-name { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-vault-select { height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-btn { min-height: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 30px; }
  .dsh-kdbx-panel .dsh-kdbx-icon-btn { width: 32px; height: 32px; }
  .dsh-kdbx-panel .dsh-kdbx-input { min-height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-file-pill { max-width: 100%; height: 30px; }
  .dsh-kdbx-panel .dsh-kdbx-workspace-files { max-height: 128px; }
}

/* dsh-ssh style page shell */
.dsh-kdbx-panel .dsh-kdbx-root {
  flex: 1; min-width: 0; min-height: 0; overflow: hidden;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif);
  font-size: 14px; line-height: 1.5;
}
.dsh-kdbx-panel .dsh-kdbx-page {
  width: 100%; max-width: 1200px; height: 100%; margin: 0 auto;
  padding: 22px 30px 26px; display: flex; flex-direction: column; gap: 16px;
  min-width: 0; min-height: 0; overflow: hidden; box-sizing: border-box;
}
.dsh-kdbx-panel .dsh-kdbx-topbar { flex: none; border: 0; background: transparent; }
.dsh-kdbx-panel .dsh-kdbx-topbar-main {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
  padding: 0; flex-wrap: wrap;
}
.dsh-kdbx-panel .dsh-kdbx-heading {
  display: flex; align-items: center; gap: 12px; min-width: 0; flex: 0 1 auto;
}
.dsh-kdbx-panel .dsh-kdbx-logo {
  width: 42px; height: 42px; border-radius: 12px; flex: none;
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--dsw-alias-bg-layer-2, #f0f1f3);
  border: 1px solid var(--dsw-alias-border-l1, #e6e6e6);
  color: var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
}
.dsh-kdbx-panel .dsh-kdbx-titlewrap {
  display: flex; flex-direction: column; gap: 2px; min-width: 0;
}
.dsh-kdbx-panel .dsh-kdbx-vault-select {
  width: clamp(180px, 28vw, 360px); max-width: 100%; min-width: 0;
  height: auto; padding: 1px 22px 1px 4px;
  border: 0; border-radius: 6px; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit;
  font-size: 20px; font-weight: 650; letter-spacing: -.01em; line-height: 1.3;
  cursor: pointer; text-overflow: ellipsis;
}
.dsh-kdbx-panel .dsh-kdbx-vault-select:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, #f0f1f3);
}
.dsh-kdbx-panel .dsh-kdbx-vault-select:focus {
  outline: 2px solid var(--dsw-alias-brand-primary, var(--dsh-kdbx-accent));
  outline-offset: 2px; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-vault-select:disabled { opacity: .55; cursor: default; }
.dsh-kdbx-panel .dsh-kdbx-sub {
  font-size: 12.5px; color: var(--dsw-alias-label-secondary, #6b6b6b);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-kdbx-panel .dsh-kdbx-headactions {
  display: flex; align-items: flex-start; justify-content: flex-end; gap: 8px;
  flex-wrap: wrap; flex: 1 1 420px; min-width: 0;
}
.dsh-kdbx-panel .dsh-kdbx-workspace-bar {
  flex: 1 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 6px;
  align-items: flex-end; padding: 0; border: 0; background: transparent;
}
.dsh-kdbx-panel .dsh-kdbx-workspace-head {
  justify-content: flex-end; width: auto; max-width: 100%;
}
.dsh-kdbx-panel .dsh-kdbx-workspace-files { justify-content: flex-end; }
.dsh-kdbx-panel .dsh-kdbx-workspace-restore,
.dsh-kdbx-panel .dsh-kdbx-workspace-empty { align-self: flex-end; }
.dsh-kdbx-panel .dsh-kdbx-unlock { padding: 8px 0 24px; }
.dsh-kdbx-panel .dsh-kdbx-workspace { gap: 8px; }
.dsh-kdbx-panel .dsh-kdbx-vaultbar {
  padding: 0; min-height: 32px; border-bottom: 0; background: transparent;
}
@media (max-width: 900px) {
  .dsh-kdbx-panel .dsh-kdbx-page { padding: 14px 12px 16px; gap: 12px; }
  .dsh-kdbx-panel .dsh-kdbx-headactions { flex: 1 1 100%; justify-content: flex-start; }
  .dsh-kdbx-panel .dsh-kdbx-workspace-bar { align-items: flex-start; flex: 1 1 100%; }
  .dsh-kdbx-panel .dsh-kdbx-workspace-head,
  .dsh-kdbx-panel .dsh-kdbx-workspace-files { justify-content: flex-start; }
  .dsh-kdbx-panel .dsh-kdbx-workspace-restore,
  .dsh-kdbx-panel .dsh-kdbx-workspace-empty { align-self: flex-start; }
  .dsh-kdbx-panel .dsh-kdbx-body { grid-template-columns: minmax(0, 1fr); }
  .dsh-kdbx-panel .dsh-kdbx-unlock { padding: 4px 0 20px; }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel .dsh-kdbx-vault-select { width: min(260px, 62vw); font-size: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-logo { width: 36px; height: 36px; border-radius: 10px; }
  .dsh-kdbx-panel .dsh-kdbx-heading { gap: 10px; }
}
`;var{useCallback:Pe,useEffect:Re,useMemo:na,useRef:Ge,useState:T}=n,Ta="dshKdbx";function qa(e){let{unlocked:t,created:s,...r}=M(e);return r}function Ns(){let[e,t]=T(()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 900px)").matches);return Re(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let s=window.matchMedia("(max-width: 900px)"),r=()=>t(s.matches);return s.addEventListener?.("change",r),()=>s.removeEventListener?.("change",r)},[]),e}function da(e){let t=String(e||""),s=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return s>=0?t.slice(s+1):t}function Kt({node:e,depth:t,selected:s,onSelect:r,collapsed:o,onToggle:h,tt:c}){let C=e.groups||[],b=o.has(e.id);return n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-tree-row","data-selected":s===e.id?"true":void 0,style:{paddingLeft:4+t*14}},C.length>0?n.createElement("button",{type:"button",className:"dsh-kdbx-tree-caret",title:c(b?"tree.expand":"tree.collapse"),"aria-label":c(b?"tree.expand":"tree.collapse"),"aria-expanded":!b,onClick:()=>h(e.id)},n.createElement(N,{name:b?"chevronRight":"chevronDown",size:13})):n.createElement("span",{className:"dsh-kdbx-tree-caret-placeholder"}),n.createElement("button",{type:"button",className:"dsh-kdbx-tree-main",title:e.name||c("group.title"),onClick:()=>r(e.id)},n.createElement(N,{name:e.isRecycleBin?"trash":b?"folder":"folderOpen",size:15}),n.createElement("span",null,e.isRecycleBin?c("tree.recycle"):e.name||c("group.title"))),n.createElement("span",{className:"dsh-kdbx-tree-count"},e.totalEntryCount??0)),C.length>0&&!b?n.createElement("div",{className:"dsh-kdbx-tree-children"},C.map(u=>n.createElement(Kt,{key:u.id,node:u,depth:t+1,selected:s,onSelect:r,collapsed:o,onToggle:h,tt:c}))):null)}function At(e,t){return!t||!Array.isArray(e)?null:e.find(s=>s&&(t.hostPath?s.path===t.hostPath:s.fileName===t.fileName&&(s.name||"")===(t.name||"")))||null}async function Cs(e,t){let s=null,r=!1;if(e.handle){let o=await pt(e.handle);o?s={fileName:o.file.name||e.fileName,file:o.file,handle:o.handle,recentId:e.id}:(r=!0,await vt(e.id).catch(()=>{}))}if(!s){let o=await We({description:t("local.kdbxDescription"),extensions:[".kdbx"],writable:!0});if(!o)return{picked:null,handleCleared:r};s=o.fileName===e.fileName?{...o,recentId:e.id}:o}return{picked:s,handleCleared:r}}function Ss({tt:e,config:t,initialError:s,initialLocalFile:r,initialHostTarget:o,onOpened:h}){let[c,C]=T("unlock"),[b,u]=T(r||null),[k,m]=T(o||null),[v,y]=T(""),[f,g]=T(""),[E,z]=T(""),[w,U]=T(null),[se,H]=T(!1),[_,P]=T(!1),[O,J]=T(s||""),[me,le]=T(!1),Ce=Ge(null),de=t&&t.vaultDir||"~/.dsh/kdbx-vaults";Re(()=>{s&&J(s)},[s]),Re(()=>{r&&(C("unlock"),u(r),m(null),U(null),H(!1),y(""),g(""))},[r]),Re(()=>{o&&(C("unlock"),u(null),m(o),U(null),H(!1),y(""),g(""))},[o]),Re(()=>{(b||k)&&c==="unlock"&&Ce.current?.focus()},[b,k,c]);function ge($){C($),J(""),u(r||null),m($==="create"?null:o||null),U(null),H(!1),y(""),g("")}function S($){H($),$&&U(null)}function L(){return`${E.trim().replace(/\.kdbx$/i,"").replace(/[\\/:*?"<>|\0]/g,"").trim()||"vault"}.kdbx`}function ce(){return`${L().replace(/\.kdbx$/i,"")||"vault"}.key`}async function te(){if(!me){le(!0),J("");try{let $=await We({description:e("local.keyFileDescription")});if(!$)return;if($.file.size>1024*1024){J(e("errors.keyfile"));return}U($)}catch($){J(V(e,$))}finally{le(!1)}}}async function he($){if($.preventDefault(),J(""),c==="unlock"){if(!b&&!k){J(e("files.chooseHint"));return}if(!v&&!w&&!(k&&k.keyFile)){J(e("errors.noCredentials"));return}}else{if(v!==f){J(e("panel.mismatch"));return}if(!v&&!w&&!se){J(e("panel.strongPassword"));return}}if(w&&w.file.size>1024*1024){J(e("errors.keyfile"));return}P(!0);try{if(c==="unlock"){if(k){let ve=w?await Ie(w.file):void 0,we=await B("unlock",{path:k.path,password:v,keyFile:w?void 0:k.keyFile||void 0,keyFileBase64:ve}),q=qa(we);oa(q.id),await Fa({id:k.recentId,fileName:q.fileName||k.fileName,name:q.name||"",size:q.fileSize??null,handle:null,hostPath:q.path||k.path,hostKeyFile:q.keyFile?.path||(w?null:k.keyFile)||null}).catch(()=>{}),y(""),g(""),h(q);return}let fe=await Ie(b.file),ze=w?await Ie(w.file):void 0,Fe=await B("openUploaded",{fileName:b.fileName,dataBase64:fe,password:v,keyFileBase64:ze}),Ee=qa(Fe);Ua(Ee.id,{fileName:b.fileName,handle:b.handle||null}),Le(Ee.id,{needsDownload:!1,lastError:null}),await Fa({id:b.recentId,fileName:b.fileName||b.file.name,name:Ee.name||"",size:b.file.size,handle:b.handle||null}).catch(()=>{}),y(""),g(""),h(Ee);return}let Q=L(),He=!se&&w?await Ie(w.file):void 0,ye=await B("createUploaded",{fileName:Q,name:E.trim()||void 0,password:v,keyFileBase64:He,generateKeyFile:se}),ie=qa(ye);oa(ie.id),await Fa({fileName:ie.fileName||Q,name:ie.name||E.trim()||"",size:ie.fileSize??null,handle:null,hostPath:ie.path,hostKeyFile:ie.keyFile?.path||null}).catch(()=>{}),y(""),g(""),h(ie)}catch(Q){J(V(e,Q))}finally{P(!1)}}let ke=c==="create"?e("panel.createTitle"):k?k.fileName||da(k.path):b?b.fileName:e("panel.unlockTitle"),Se=c==="create"?e("panel.saveFileHintHost",{dir:de}):k?k.path:e(b?"local.deviceFile":"files.chooseHint");return n.createElement("div",{className:"dsh-kdbx-unlock"},n.createElement("div",{className:"dsh-kdbx-unlock-inner"},n.createElement("div",{className:"dsh-kdbx-unlock-head"},n.createElement("strong",{title:ke},ke),n.createElement("span",{title:Se},Se)),O?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},O):null,n.createElement("div",{className:"dsh-kdbx-tabs",role:"tablist"},n.createElement("button",{type:"button",role:"tab","aria-selected":c==="unlock",className:`dsh-kdbx-tab${c==="unlock"?" dsh-kdbx-tab-active":""}`,onClick:()=>ge("unlock")},e("panel.tabUnlock")),n.createElement("button",{type:"button",role:"tab","aria-selected":c==="create",className:`dsh-kdbx-tab${c==="create"?" dsh-kdbx-tab-active":""}`,onClick:()=>ge("create")},e("panel.tabCreate"))),n.createElement("form",{className:"dsh-kdbx-unlock-form",onSubmit:$=>{he($)}},c==="create"?n.createElement(n.Fragment,null,n.createElement(ae,{label:e("panel.createName")},n.createElement("input",{className:"dsh-kdbx-input",value:E,placeholder:e("panel.createNamePlaceholder"),onChange:$=>z($.target.value),autoComplete:"off"})),n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.saveLocation")),n.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":"true"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"file",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,L()),n.createElement("span",{title:de},de))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.saveFileHintHost",{dir:de})))):null,c==="create"||b||k?n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-form-grid"},n.createElement(ae,{label:e("common.password")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",ref:Ce,value:v,placeholder:e("panel.passwordPlaceholder"),onChange:$=>y($.target.value),autoComplete:c==="create"?"new-password":"current-password"})),c==="create"?n.createElement(ae,{label:e("panel.createConfirm")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",value:f,onChange:$=>g($.target.value),autoComplete:"new-password"})):null),c==="create"?n.createElement("div",{className:"dsh-kdbx-check-grid"},n.createElement("label",{className:"dsh-kdbx-check"},n.createElement("input",{type:"checkbox",checked:se,onChange:$=>S($.target.checked)}),n.createElement("span",null,e("panel.generateKeyFile")))):null,c==="create"&&se?n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"key",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,ce()),n.createElement("span",{title:de},de))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):n.createElement(sa,{tt:e,label:e("panel.keyFileChoice"),value:w?.fileName||(k?.keyFile?da(k.keyFile):""),detail:w?e("local.deviceFile"):k?.keyFile||"",onChoose:()=>{te()},onClear:w||k?.keyFile?()=>{U(null),k?.keyFile&&m({...k,keyFile:null})}:void 0,chooseLabel:e("panel.chooseKeyFile"),hint:e(c==="create"?"panel.keyFileHintHost":"panel.keyFileHint"),disabled:me}),n.createElement("div",{className:"dsh-kdbx-field-hint"},ka(e,t)),n.createElement("div",{className:"dsh-kdbx-unlock-note"},e(c==="create"?"panel.securityNoteNew":k?"panel.securityNoteHost":"panel.securityNoteDevice")),n.createElement("button",{type:"submit",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:_||me},_?n.createElement(Te,{label:e(c==="create"?"panel.creating":"panel.unlocking")}):n.createElement(n.Fragment,null,n.createElement(N,{name:c==="create"?"plus":"unlock",size:15})," ",e(c==="create"?"panel.create":"panel.unlock")))):n.createElement("div",{className:"dsh-kdbx-field-hint"},e("files.chooseHint")))))}function Fs({tt:e,vault:t,config:s,onVaultChange:r,onLocked:o,onQueueDownload:h,notify:c,draftGuardRef:C}){let b=t.id,[u,k]=T(null),[m,v]=T([]),[y,f]=T([]),[g,E]=T(0),[z,w]=T("all"),[U,se]=T(""),[H,_]=T(""),[P,O]=T(null),[J,me]=T(!1),[le,Ce]=T(!1),[de,ge]=T(!0),[S,L]=T(!1),[ce,te]=T(null),[he,ke]=T(()=>new Set),[Se,$]=T(!1),[Q,He]=T(""),[ye,ie]=T(""),[fe,ze]=T(!1),[Fe,Ee]=T(!1),[ve,we]=T(null),[q,pe]=T(!1),[Ae,be]=T(!1),Ue=Ns(),Ve=Ge(Ue),Be=Ge(0),d=Ge(null),D=Ge(null),[j,x]=ba(e),ne=Ge(Date.now()),W=va(b),ee=Pe(p=>{let K=p&&typeof p=="object"?p.code:void 0;if(K==="vault-locked"){oa(b),o(V(e,p));return}if(K==="group-not-found"){w("all"),se(""),_(""),be(!1),O(null),te(null);return}te({message:V(e,p),code:K||""}),B("info",{vault:b}).then(Z=>r(M(Z))).catch(()=>{})},[e,o,r,b]),ue=Pe(async()=>{try{let p=M(await B("tree",{vault:b}));k(p.tree),v(p.groups||[]),p.vault&&r(p.vault)}catch(p){ee(p)}finally{ge(!1)}},[b,r,ee]),Y=Pe(async(p,K)=>{let Z=++Be.current;Ce(!0);try{let Xe=M(await B("list",{vault:b,groupId:p,query:K,limit:500}));if(Z!==Be.current)return;f(Xe.entries||[]),E(Xe.total||0)}catch(Xe){Z===Be.current&&ee(Xe)}finally{Z===Be.current&&Ce(!1)}},[b,ee]);Re(()=>{ue()},[ue]),Re(()=>{if(!U.trim()){_("");return}let p=setTimeout(()=>_(U.trim()),250);return()=>clearTimeout(p)},[U]),Re(()=>{Y(z,H)},[Y,z,H]),Re(()=>{let p=["pointerdown","keydown","wheel","touchstart","input"],K=()=>{ne.current=Date.now(),B("touch",{vault:b}).catch(qe=>{qe&&qe.code==="vault-locked"&&ee(qe)})},Z=()=>{Date.now()-ne.current<15e3||K()};for(let qe of p)window.addEventListener(qe,Z,{passive:!0});q&&K();let Xe=q?setInterval(()=>{K()},15e3):null;return()=>{for(let qe of p)window.removeEventListener(qe,Z);Xe&&clearInterval(Xe)}},[b,ee,q]),Re(()=>{if(!q)return;let p=K=>{K.preventDefault(),K.returnValue=""};return window.addEventListener("beforeunload",p),()=>window.removeEventListener("beforeunload",p)},[q]);let re=na(()=>z==="all"?null:m.find(p=>p.id===z)||null,[m,z]),oe=na(()=>m.find(p=>p.isRoot)?.id||"",[m]),Je=na(()=>m.find(p=>p.isRecycleBin)?.id||"",[m]),Oe=na(()=>z==="all"?null:Aa(u,z),[u,z]),Ze=!!(Je&&z===Je),l=!!(t.recycleBinEnabled&&Je);Re(()=>{Ue&&!Ve.current&&Oe&&!P&&be(!0),Ve.current=Ue},[Ue,Oe,P]);async function F(){return q?await j({title:e("entry.unsavedSwitchTitle"),message:e("entry.unsavedSwitch"),confirmLabel:e("common.discard"),danger:!0}):!0}Re(()=>{if(C)return C.current={confirmDiscard:F},()=>{C.current&&(C.current=null)}});async function I(p){p!==z&&await F()&&(w(p),be(!1),O(null),se(""),_(""))}function R(p){ke(K=>{let Z=new Set(K);return Z.has(p)?Z.delete(p):Z.add(p),Z})}async function G(p){if(!(P&&P.id===p)&&await F()){pe(!1),be(!1),me(!0),te(null);try{let K=M(await B("get",{vault:b,entryId:p}));O(K)}catch(K){ee(K)}finally{me(!1)}}}function xe(p,K){pe(!1),be(!1),O(p),te(null),K&&r(K),ue(),Y(z,H)}function De(p){pe(!1),be(!1),O(null),te(null),p&&r(p),ue(),Y(z,H)}function Ke(p){te(null),p&&r(p),ue(),Y(z,H)}function Qe(p,K){te(null),be(!1),p&&r(p),K===z?(w("all"),se(""),_(""),O(null),Y("all","")):Y(z,H),ue()}function Mt(){O(null),pe(!1),be(!1),w("all"),se(""),_(""),te(null),Y("all","")}async function Wa(p=!1){L(!0),te(null);try{let K=await Ne(b,{force:p}),Z=$e(b);r(K),ue(),Y(z,H),c(e(Z&&Z.needsDownload?"toolbar.savedHostOnlyToast":"toolbar.savedToast"))}catch(K){ee(K)}finally{L(!1)}}async function Ha(){if(!S){L(!0),te(null);try{if(!await _a())return;let p=await ht(b);p&&p.info&&r(p.info),ue(),Y(z,H),c(e("toolbar.deviceSavedToast"))}catch(p){ee(p)}finally{L(!1)}}}async function Lt(){if(!S){L(!0),te(null);try{if(!await _a())return;let p=await ut(b);p&&p.info&&r(p.info),c(e("toolbar.downloadedToast",{name:p.fileName}))}catch(p){ee(p)}finally{L(!1)}}}async function _a(){return P&&d.current?!!await d.current():!P&&Oe&&D.current&&q?!!await D.current():!0}async function Ut(){if(!S){if(P&&d.current){await d.current();return}if(!P&&Oe&&D.current&&q){await D.current();return}await Wa(!1)}}async function Ot(){let p=q;p&&!await F()||(p&&(O(null),pe(!1),be(!1),w("all"),se(""),_("")),Ee(!0))}async function It(){await F()&&(O(null),be(!1))}async function $t(){await F()&&be(!1)}async function jt(){if(!await F())return;let p=$e(b);if(!(p&&p.needsDownload&&!await j({title:e("toolbar.lock"),message:e("toolbar.lockUnsavedToDeviceConfirm"),confirmLabel:e("toolbar.lockUnsavedToDeviceLabel"),danger:!0}))){L(!0);try{await B("lock",{vault:b}),oa(b),o()}catch(K){ee(K),L(!1)}}}async function Gt(){if(await j({title:e("settings.reload"),message:e("settings.confirmReload"),confirmLabel:e("settings.reload"),danger:!0})){L(!0),te(null);try{let K=t.temporary||$e(b)?await Na(b,{force:!0}):M(await B("reload",{vault:b,force:!0}));if(!K)return;O(null),r(K),ue(),Y(z,H),c(e("settings.reloadSuccess"))}catch(K){ee(K)}finally{L(!1)}}}async function Vt(){if(!oe||S||!await F())return;let p=re&&!re.isRecycleBin?re.id:oe;L(!0),te(null);try{let K=M(await B("createEntry",{vault:b,groupId:p,fields:{Title:e("list.newTitle")}})),Z=await Ne(b);be(!1),O(K),se(""),_(""),z!==p&&w(p),r(Z),ue(),Y(z==="all"?"all":p,""),c(e("entry.createSuccess"))}catch(K){ee(K)}finally{L(!1)}}async function Ya(){if(!oe||fe)return;let p=Q.trim();if(!p){ie(e("group.nameRequired"));return}let K=re&&!re.isRecycleBin?re.id:oe;ze(!0),ie("");try{let Z=M(await B("createGroup",{vault:b,parentId:K,name:p})),Xe=await Ne(b),qe=new Set(m.map(Pa=>Pa.id)),Ea=(Z.groups||[]).find(Pa=>!qe.has(Pa.id));k(Z.tree),v(Z.groups||[]),r(Xe),$(!1),He(""),ie(""),be(!1),O(null),se(""),_(""),Ea&&(w(Ea.id),Y(Ea.id,"")),ue(),c(e("group.createSuccess",{name:p}))}catch(Z){Z&&Z.code==="vault-locked"||ie(V(e,Z)),ee(Z)}finally{ze(!1)}}async function Ja(){!oe||S||Ze||await F()&&(He(""),ie(""),$(!0))}let Xt=g>y.length?e("toolbar.filtered",{shown:y.length,total:g}):e("toolbar.entryCount",{count:g}),qt=e(H?"list.emptySearch":"list.empty"),Wt=e(H?"toolbar.search":"list.emptyHint"),Za=re?e("toolbar.searchInGroup",{group:re.isRecycleBin?e("tree.recycle"):re.name||e("group.title")}):e("toolbar.search");return n.createElement("div",{className:`dsh-kdbx-workspace${P?" dsh-kdbx-has-detail":Ae&&Oe?" dsh-kdbx-show-group-detail":""}`},n.createElement("div",{className:"dsh-kdbx-vaultbar"},n.createElement("div",{className:"dsh-kdbx-vaultbar-info"},n.createElement("div",{className:"dsh-kdbx-vaultbar-title",title:t.name||t.fileName},n.createElement("span",null,t.name||t.fileName||e("panel.title")),t.dirty||q?n.createElement("span",{className:"dsh-kdbx-status-dot"},e("toolbar.unsaved")):null,W&&W.needsDownload?n.createElement("span",{className:"dsh-kdbx-status-dot dsh-kdbx-status-dot-accent"},e("local.pending")):null),n.createElement("div",{className:"dsh-kdbx-vaultbar-path",title:t.temporary?W?.fileName||t.fileName:t.path},t.temporary?`${W?.fileName||t.fileName||""} \xB7 ${W?.handle?e("local.deviceFile"):e("toolbar.browserCopy")}`:t.path)),n.createElement("div",{className:"dsh-kdbx-vaultbar-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:S||!t.dirty&&!q,title:t.temporary&&W&&!W.handle?e("toolbar.saveTempTitle"):e("toolbar.save"),onClick:()=>{Ut()}},S?n.createElement(Te,{label:e("toolbar.saving")}):n.createElement(n.Fragment,null,n.createElement(N,{name:"save",size:14})," ",e("toolbar.save"))),t.temporary&&W&&!W.handle?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-accent",title:e("toolbar.saveToDevice"),disabled:S,onClick:()=>{Ha()}},n.createElement(N,{name:"download",size:14})," ",e("toolbar.saveToDevice")):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.generator"),"aria-label":e("toolbar.generator"),onClick:()=>we({onUse:null})},n.createElement(N,{name:"refresh",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.generator"))),n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.settings"),"aria-label":e("toolbar.settings"),onClick:()=>{Ot()}},n.createElement(N,{name:"settings",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.settings"))),n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.lock"),disabled:S,onClick:()=>{jt()}},n.createElement(N,{name:"lock",size:14})," ",e("toolbar.lock")))),ce?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(N,{name:"warning",size:15}),n.createElement("span",null,ce.message),ce.code==="file-changed"?n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:S,onClick:()=>{Wa(!0)}},e("toolbar.forceSave")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:S,onClick:()=>{Gt()}},e("toolbar.reload"))):null,n.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.dismiss"),"aria-label":e("common.dismiss"),onClick:()=>te(null)},n.createElement(N,{name:"close",size:14}))):null,W&&W.lastError?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(N,{name:"warning",size:15}),n.createElement("span",null,V(e,W.lastError)),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:S,onClick:()=>{Lt()}},e("toolbar.downloadCopy")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:S,onClick:()=>{Ha()}},e("toolbar.saveToDevice"))):W&&W.needsDownload?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(N,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedToDevice")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:S,onClick:()=>{Ha()}},e("toolbar.saveToDevice"))):null,q?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(N,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedBanner"))):null,n.createElement("div",{className:"dsh-kdbx-body"},n.createElement("aside",{className:"dsh-kdbx-tree","aria-label":e("tree.groups")},n.createElement("div",{className:"dsh-kdbx-tree-heading"},n.createElement("span",null,e("tree.groups")),n.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("toolbar.newGroup"),"aria-label":e("toolbar.newGroup"),disabled:S||!oe||Ze,onClick:()=>{Ja()}},n.createElement(N,{name:"plus",size:14}))),n.createElement("div",{className:"dsh-kdbx-tree-row","data-selected":z==="all"?"true":void 0},n.createElement("span",{className:"dsh-kdbx-tree-caret-placeholder"}),n.createElement("button",{type:"button",className:"dsh-kdbx-tree-main",onClick:()=>{I("all")}},n.createElement(N,{name:"key",size:15}),n.createElement("span",null,e("tree.all"))),n.createElement("span",{className:"dsh-kdbx-tree-count"},t.entryCount??0)),de&&!u?n.createElement("div",{className:"dsh-kdbx-tree-status"},e("tree.loading")):u?n.createElement(Kt,{node:u,depth:0,selected:z,onSelect:p=>{I(p)},collapsed:he,onToggle:R,tt:e}):null),n.createElement("section",{className:"dsh-kdbx-listpane","aria-label":e("panel.title")},n.createElement("div",{className:"dsh-kdbx-list-head"},n.createElement("select",{className:"dsh-kdbx-input dsh-kdbx-mobile-groups","aria-label":e("tree.selectGroup"),value:z,onChange:p=>{I(p.target.value)}},n.createElement("option",{value:"all"},e("tree.all")),m.map(p=>n.createElement("option",{key:p.id,value:p.id},`${"\xA0".repeat(Math.max(0,(p.depth||0)*2))}${p.isRecycleBin?e("tree.recycle"):p.name||e("group.title")}`))),n.createElement("div",{className:"dsh-kdbx-search-wrap"},n.createElement("span",{className:"dsh-kdbx-search-icon"},n.createElement(N,{name:"search",size:15})),n.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-search",value:U,placeholder:Za,"aria-label":Za,onChange:p=>se(p.target.value),spellCheck:!1})),n.createElement("div",{className:"dsh-kdbx-list-meta"},n.createElement("span",{className:"dsh-kdbx-muted"},Xt),n.createElement("div",{className:"dsh-kdbx-list-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:S||!oe||Ze,title:e("toolbar.newEntryHint"),onClick:()=>{Vt()}},n.createElement(N,{name:"plus",size:13})," ",e("toolbar.newEntry")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:S||!oe||Ze,title:e("toolbar.newGroupHint"),onClick:()=>{Ja()}},n.createElement(N,{name:"folder",size:13})," ",e("toolbar.newGroup")),re?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mobile-only",title:e("group.edit"),onClick:()=>be(!0)},n.createElement(N,{name:"settings",size:13})," ",e("group.edit")):null))),n.createElement("div",{className:"dsh-kdbx-list-scroll","aria-busy":le},le&&y.length===0?n.createElement(Te,{label:e("list.loading")}):y.length===0?n.createElement(ia,{icon:H?"search":"file",title:qt,hint:Wt}):y.map(p=>{let K=ea(e,p),Z=st(p,K);return n.createElement("button",{type:"button",className:"dsh-kdbx-entry-row",key:p.id,"data-selected":P&&P.id===p.id?"true":void 0,onClick:()=>{G(p.id)}},n.createElement("span",{className:"dsh-kdbx-entry-avatar","aria-hidden":"true"},(K||"?").trim().charAt(0).toUpperCase()||"?"),n.createElement("span",{className:"dsh-kdbx-entry-main"},n.createElement("span",{className:"dsh-kdbx-entry-title"},K),n.createElement("span",{className:"dsh-kdbx-entry-sub"},Z),p.expired||p.hasTotp||p.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-entry-badges"},p.expired?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-warn"},e("list.expired")):null,p.hasTotp?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-accent"},e("list.totp")):null,p.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-badge"},e("list.attachment",{count:p.attachmentCount})):null):null))}))),n.createElement("section",{className:"dsh-kdbx-detail","aria-label":P?ea(e,P):e("group.title")},J&&!P?n.createElement(ia,{icon:"key",title:e("common.loading")}):P?n.createElement(Ht,{key:P.id,tt:e,vault:t,entry:P,groups:m,recycleId:Je,recycleAvailable:l,onChanged:xe,onDeleted:De,notify:c,onOpenGenerator:p=>we({onUse:p}),onError:ee,onBackToList:()=>{It()},onDirtyChange:pe,saveRef:d}):Oe&&(!Ue||Ae)?n.createElement(Et,{key:Oe.id,tt:e,vault:t,group:Oe,groups:m,recycleId:Je,recycleAvailable:l,onChanged:Ke,onDeleted:Qe,notify:c,onError:ee,onBackToList:()=>{$t()},onDirtyChange:pe,saveRef:D}):n.createElement(ia,{icon:"key",title:e("list.noSelection"),hint:e(z==="all"?"list.noSelectionHint":"list.groupHint")}))),Se?n.createElement(ta,{title:e("toolbar.newGroup"),onClose:()=>$(!1),tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>$(!1)},e("common.cancel")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:fe,onClick:()=>{Ya()}},fe?n.createElement(Te,{label:e("common.saving")}):e("common.add")))},ye?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ye):null,n.createElement(ae,{label:e("common.name")},n.createElement("input",{className:"dsh-kdbx-input","data-autofocus":!0,value:Q,onChange:p=>{He(p.target.value),ye&&ie("")},onKeyDown:p=>{p.key==="Enter"&&(p.preventDefault(),Ya())},autoComplete:"off"}))):null,ve!==null?n.createElement(Pt,{tt:e,notify:c,onUse:ve.onUse||void 0,onClose:()=>we(null)}):null,Fe?n.createElement(Rt,{tt:e,vault:t,config:s,onQueueDownload:h,notify:c,onError:ee,onChanged:Ke,onReloaded:Mt,onClose:()=>Ee(!1)}):null,x)}function Ds({tt:e}){let[t,s]=T(!0),[r,o]=T(""),[h,c]=T({}),[C,b]=T([]),[u,k]=T(null),[m,v]=T(""),[y,f]=T(""),[g,E]=T([]),[z,w]=T(""),[U,se]=T(!1),[H,_]=T(null),[P,O]=T(null),[J,me]=T([]),[le,Ce]=T([]),[de,ge]=T(""),[S,L]=T(!1),[ce,te]=T(""),[he,ke]=T(()=>new Set($a())),[Se,$]=T(!1),[Q,He]=T(!1),ye=Ge(null),ie=Ge(null),fe=Ge(null),ze=Ge(0);fe.current=u;let Fe=Pe(l=>{l&&(f(l),ye.current&&clearTimeout(ye.current),ye.current=setTimeout(()=>f(""),2600))},[]),Ee=Pe(l=>{!l||typeof l.dataBase64!="string"||E(F=>[...F,l])},[]),ve=Pe(l=>{!l||!l.temporary||$e(l.id)||Ua(l.id,{fileName:l.fileName,handle:null,needsDownload:!!l.dirty})},[]);Re(()=>()=>{ye.current&&clearTimeout(ye.current)},[]);let we=Pe(async()=>{let l=M(await B("status"));return c(l.config||{}),b(l.vaults||[]),l.config&&l.config.workspacesRoot&&ge(l.config.workspacesRoot),l},[]),q=Pe(async()=>{L(!0);try{let l=M(await B("listWorkspaceVaults"));return Ce(l.files||[]),l.root&&ge(l.root),te(""),l}catch(l){return te(V(e,l)),null}finally{L(!1)}},[e]),pe=Pe(()=>{kt().then(me).catch(()=>{})},[]);Re(()=>{let l=!0;return(async()=>{try{let[F,I]=await Promise.all([we(),q()]);if(!l)return;let R=F.vaults||[];if(R.length>0){let G=R[R.length-1];ve(G),k(G)}else{let G=I&&I.files||[],xe=new Set($a()),De=G.find(Ke=>!xe.has(Ke.path)&&Ke.source==="workspaces")||G.find(Ke=>!xe.has(Ke.path));De&&O({path:De.path,fileName:De.fileName,keyFile:null})}}catch(F){l&&o(V(e,F))}finally{l&&s(!1)}})(),pe(),()=>{l=!1}},[we,q,pe,e,ve]);let Ae=Pe(l=>{ve(l),k(l),v(""),_(null),O(null),b(F=>[...F.filter(R=>R.id!==l.id),l]),pe(),q()},[ve,pe,q]),be=Pe(l=>{l&&l.temporary?ve(l):l&&l.id&&oa(l.id),k(l),v(""),_(null),O(null)},[ve]),Ue=Pe(l=>{let F=fe.current;k(null),v(typeof l=="string"?l:""),F&&!F.temporary&&F.path?(_(null),O({path:F.path,fileName:F.fileName||da(F.path),keyFile:F.keyFile?.path||null})):(O(null),_(null)),we().catch(()=>{}),q()},[we,q]),Ve=Pe(l=>{k(F=>F?{...F,...l}:l)},[]),Be=Pe(async()=>{let l=ie.current;return l&&typeof l.confirmDiscard=="function"?!!await l.confirmDiscard():!0},[]),d=na(()=>{let l=[...C];return u&&!l.some(F=>F.id===u.id)&&l.push(u),l},[C,u]),D=na(()=>le.filter(l=>!he.has(l.path)),[le,he]),j=na(()=>{let l=[],F=(R,G)=>{l.some(xe=>xe.value===R)||l.push({value:R,label:G})},I=new Set;for(let R of le){let G=he.has(R.path),xe=d.find(Qe=>Qe.path===R.path),De=P&&P.path===R.path;if(G&&!xe&&!De)continue;let Ke=R.source==="plugin"?`${R.fileName} \xB7 ${e("files.plugin")}`:R.relative||R.fileName;xe?F(`open:${xe.id}`,`${Ke} \xB7 ${e("files.unlocked")}`):F(`host:${R.path}`,Ke),I.add(R.path)}for(let R of d){if(R.path&&I.has(R.path))continue;let G=`${R.fileName||R.name||e("panel.title")}${R.temporary?` \xB7 ${e("files.device")}`:""} \xB7 ${e("files.unlocked")}`;F(`open:${R.id}`,G),R.path&&I.add(R.path)}P&&!I.has(P.path)&&(F(`host:${P.path}`,P.fileName||da(P.path)),I.add(P.path)),H&&F("local",`${H.fileName} \xB7 ${e("files.device")}`);for(let R of J)R.hostPath&&I.has(R.hostPath)||At(d,R)||(F(`recent:${R.id}`,`${R.fileName}${R.hostPath?"":` \xB7 ${e("files.recent")}`}`),R.hostPath&&I.add(R.hostPath));return l},[le,he,d,P,H,J,e]),x="";u?x=`open:${u.id}`:P?x=`host:${P.path}`:H&&(x="local");async function ne(l){u&&l.id===u.id||await Be()&&be(l)}async function W(l,F){if(!await Be())return!1;let I=++ze.current;return v(""),_(null),O({path:l.path,fileName:l.fileName||da(l.path),keyFile:l.keyFile||null,recentId:F}),k(null),we().then(R=>{if(ze.current!==I||fe.current)return;let G=(R.vaults||[]).find(xe=>xe.path===l.path);G&&(O(null),_(null),k(G),v(""))}).catch(()=>{}),!0}async function ee(l){if(!(!l||l==="local")){if(ze.current+=1,l.startsWith("open:")){let F=l.slice(5),I=d.find(R=>R.id===F);I&&await ne(I);return}if(l.startsWith("host:")){let F=l.slice(5),I=d.find(G=>G.path===F);if(I){await ne(I);return}let R=le.find(G=>G.path===F)||(P&&P.path===F?P:null);await W({path:F,fileName:R?.fileName||da(F),keyFile:R?.keyFile||null});return}if(l.startsWith("recent:")){let F=l.slice(7),I=J.find(G=>G.id===F);if(!I)return;let R=At(d,I);if(R){await ne(R);return}if(I.hostPath){await W({path:I.hostPath,fileName:I.fileName,keyFile:I.hostKeyFile||null},I.id);return}if(!await Be())return;He(!0),v("");try{let{picked:G,handleCleared:xe}=await Cs(I,e);if(xe&&me(Ke=>Ke.map(Qe=>Qe.id===I.id?{...Qe,handle:null}:Qe)),!G)return;let De=Number(h&&h.maxUploadBytes)||0;if(De&&G.file.size>De){v(e("errors.uploadTooLarge",{limit:ra(De)}));return}O(null),_(G),k(null)}catch(G){v(V(e,G))}finally{He(!1)}}}}async function ue(){if(!Se){$(!0);try{let l=await We({description:e("local.kdbxDescription"),extensions:[".kdbx"]});if(!l)return;let F=Number(h&&h.maxUploadBytes)||0;if(F&&l.file.size>F){Fe(e("errors.uploadTooLarge",{limit:ra(F)}));return}let I=await Ie(l.file),G=M(await B("uploadVault",{fileName:l.fileName,dataBase64:I})).file;if(!G||!G.path)throw new Error("Upload did not return a file path");ke(xe=>{if(!xe.has(G.path))return xe;let De=new Set(xe);return De.delete(G.path),Sa([...De]),De}),await q(),Fe(e("files.uploaded",{name:G.fileName})),await W({path:G.path,fileName:G.fileName,keyFile:null})}catch(l){Fe(V(e,l))}finally{$(!1)}}}function Y(l){ke(F=>{if(F.has(l))return F;let I=new Set(F);return I.add(l),Sa([...I]),I})}function re(){ke(new Set(Sa([])))}let oe=g[0]||null;async function Je(){if(!(!oe||U)){se(!0),w("");try{aa(oe.fileName,oe.dataBase64),oe.vaultId&&Le(oe.vaultId,{fileName:oe.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),typeof oe.onSaved=="function"&&oe.onSaved(),Fe(e("download.savedToast",{name:oe.fileName})),E(l=>l.slice(1))}catch(l){w(V(e,l))}finally{se(!1)}}}function Oe(){U||(w(""),E(l=>l.slice(1)))}if(t)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Da),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(ia,{icon:"shield",title:e("common.loading")})));if(r)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Da),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(ia,{icon:"warning",title:e("common.error"),hint:r}),n.createElement("div",{className:"dsh-kdbx-detail-footer"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",onClick:()=>{o(""),s(!0),Promise.all([we(),q()]).catch(l=>o(V(e,l))).finally(()=>s(!1))}},e("common.retry")))));let Ze=u?u.temporary?`${u.fileName||""} \xB7 ${e("local.deviceFile")}`:u.path:P?P.path:H?H.fileName:de||e("files.chooseHint");return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Da),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement("div",{className:"dsh-kdbx-root"},n.createElement("div",{className:"dsh-kdbx-page"},n.createElement("header",{className:"dsh-kdbx-topbar"},n.createElement("div",{className:"dsh-kdbx-topbar-main"},n.createElement("div",{className:"dsh-kdbx-heading"},n.createElement("span",{className:"dsh-kdbx-logo","aria-hidden":"true"},n.createElement(N,{name:"shield",size:22})),n.createElement("div",{className:"dsh-kdbx-titlewrap"},n.createElement("select",{className:"dsh-kdbx-vault-select","aria-label":e("files.selectPlaceholder"),value:x,disabled:Q,onChange:l=>{ee(l.target.value)}},x?null:n.createElement("option",{value:""},e("files.selectPlaceholder")),j.map(l=>n.createElement("option",{key:l.value,value:l.value},l.label))),n.createElement("span",{className:"dsh-kdbx-sub",title:Ze},Ze))),n.createElement("div",{className:"dsh-kdbx-headactions"},n.createElement("div",{className:"dsh-kdbx-workspace-bar"},n.createElement("div",{className:"dsh-kdbx-workspace-head"},n.createElement("span",{className:"dsh-kdbx-workspace-title"},n.createElement(N,{name:"folder",size:13}),e("files.title")),n.createElement("span",{className:"dsh-kdbx-workspace-path",title:de},de),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.refreshTitle",{root:de}),disabled:S,onClick:()=>{q()}},n.createElement(N,{name:"refresh",size:12})," ",e("files.refresh")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:Se,onClick:()=>{ue()}},Se?n.createElement(Te,{label:e("files.uploading")}):n.createElement(n.Fragment,null,n.createElement(N,{name:"upload",size:12})," ",e("files.upload")))),ce?n.createElement("div",{className:"dsh-kdbx-workspace-empty",role:"alert"},ce):null,n.createElement("div",{className:"dsh-kdbx-workspace-files"},S&&le.length===0?n.createElement("span",{className:"dsh-kdbx-workspace-empty"},e("files.loading")):D.length===0?n.createElement("span",{className:"dsh-kdbx-workspace-empty"},e("files.empty")):D.map(l=>{let F=d.find(G=>G.path===l.path),I=!!(u&&u.path===l.path||P&&P.path===l.path),R=l.source==="plugin"?`${l.fileName} \xB7 ${e("files.plugin")}`:l.relative||l.fileName;return n.createElement("span",{className:"dsh-kdbx-file-pill","data-current":I?"true":void 0,key:l.path},n.createElement("button",{type:"button",className:"dsh-kdbx-file-pill-main",title:l.path,onClick:()=>{ee(F?`open:${F.id}`:`host:${l.path}`)}},n.createElement(N,{name:F?"unlock":"file",size:12}),n.createElement("span",null,R)),n.createElement("button",{type:"button",className:"dsh-kdbx-file-pill-remove",title:e("files.remove"),"aria-label":`${e("files.remove")} ${l.fileName}`,onClick:()=>Y(l.path)},n.createElement(N,{name:"close",size:12})))})),he.size>0?n.createElement("button",{type:"button",className:"dsh-kdbx-workspace-restore",onClick:re},e("files.restore",{count:he.size})):null)))),u?n.createElement(Fs,{key:u.id,tt:e,vault:u,config:h,onVaultChange:Ve,onLocked:Ue,onQueueDownload:Ee,notify:Fe,draftGuardRef:ie}):n.createElement(Ss,{tt:e,config:h,initialError:m,initialLocalFile:H,initialHostTarget:P,onOpened:Ae}))),oe?n.createElement(ta,{title:e("download.title"),onClose:Oe,tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:U,onClick:Oe},e("download.close")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:U,onClick:()=>{Je()}},U?n.createElement(Te,{label:e("common.saving")}):e("download.save")))},z?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},z):null,n.createElement("p",{className:"dsh-kdbx-confirm-text"},oe.message||e("download.vaultHint",{name:oe.fileName})),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"download",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,oe.fileName),n.createElement("span",null,e("local.deviceFile"))))):null,n.createElement(St,{message:y})))}var Ts="dsh-kdbx",Hs=["slots","locale"];function Es(e){e.effect(()=>e.locale.register(Ta,{zh:zt,en:Bt}),"dsh-kdbx: dictionaries");let t=e.locale.bind(Ta),s=et(t);e.effect(()=>e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"dsh-kdbx",order:22,label:()=>t("panel.title"),locale:Ta},({size:r})=>n.createElement(N,{name:"key",size:typeof r=="number"?r:16}))),"dsh-kdbx: sidebar entry"),e.effect(()=>e.slots.inject("main",()=>e.slots.register({name:"main",key:"dsh-kdbx",locale:Ta},()=>n.createElement(Ds,{tt:s}))),"dsh-kdbx: main panel")}

    return module.exports;
  }
});
