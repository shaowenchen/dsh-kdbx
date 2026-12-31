window.__ModuleLoader__.load({
  id: 'dsh-kdbx',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var nt=Object.create;var Ca=Object.defineProperty;var rt=Object.getOwnPropertyDescriptor;var dt=Object.getOwnPropertyNames;var ot=Object.getPrototypeOf,it=Object.prototype.hasOwnProperty;var lt=(e,a)=>{for(var t in a)Ca(e,t,{get:a[t],enumerable:!0})},rs=(e,a,t,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let d of dt(a))!it.call(e,d)&&d!==t&&Ca(e,d,{get:()=>a[d],enumerable:!(r=rt(a,d))||r.enumerable});return e};var Sa=(e,a,t)=>(t=e!=null?nt(ot(e)):{},rs(a||!e||!e.__esModule?Ca(t,"default",{value:e,enumerable:!0}):t,e)),ct=e=>rs(Ca({},"__esModule",{value:!0}),e);var Gt={};lt(Gt,{apply:()=>jt,inject:()=>It,name:()=>Ut});module.exports=ct(Gt);var n=Sa(require("react"),1);var pt="api/dsh.kdbx";var ma=["Title","UserName","Password","URL","Notes"],bt={"invalid-credentials":"errors.invalidCredentials","vault-locked":"errors.locked","file-exists":"errors.fileExists","file-changed":"errors.fileChanged","file-not-found":"errors.fileNotFound","not-kdbx":"errors.notKdbx","unsupported-format":"errors.unsupported","unsupported-feature":"errors.unsupported","file-corrupt":"errors.corrupt","invalid-keyfile":"errors.keyfile","too-large":"errors.tooLarge","path-not-allowed":"errors.pathNotAllowed","raw-password-disabled":"errors.rawPasswordDisabled","reveal-disabled":"errors.revealDisabled","mutations-disabled":"errors.mutationsDisabled","entry-not-found":"errors.notFound","group-not-found":"errors.notFound","attachment-not-found":"errors.notFound","custom-icon-not-found":"errors.notFound","too-many-vaults":"errors.tooManyVaults","vault-dirty":"errors.vaultDirty","local-write-failed":"errors.localWriteFailed","local-permission":"errors.localWritePermission","local-picker-failed":"errors.localPickerFailed","local-read-failed":"errors.localReadFailed"};function ht(e,a){let t=typeof e=="string"?e:"";if(!a||typeof a!="object")return t;for(let[r,d]of Object.entries(a))t=t.split(`{${r}}`).join(d==null?"":String(d));return t}function ds(e){return(a,t)=>{let r;try{r=typeof e=="function"?e(a):void 0}catch{r=void 0}return(r==null||r==="")&&(r=a),ht(r,t)}}function I(e,a){let t=a&&typeof a=="object"?a.code:void 0,r=a instanceof Error?a.message:String(a??"");if(t==="unsupported-feature"&&r)return r;if(t==="attachment-exists")return e("entry.attachmentExisting");let d=t?bt[t]:void 0;return d?e(d,{message:r}):/key file|keyfile/i.test(r)?e("errors.keyfile"):/not a KDBX|BadSignature/i.test(r)?e("errors.notKdbx"):/password|InvalidKey|credential/i.test(r)&&/incorrect|invalid/i.test(r)?e("errors.invalidCredentials"):e("errors.generic",{message:r})}async function H(e,a={}){let t;try{t=await fetch(pt,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify({op:e,...a})})}catch(d){throw Object.assign(new Error(d instanceof Error?d.message:"Network request failed"),{code:"network"})}let r;try{r=await t.json()}catch{r=void 0}if(!t.ok||!r||r.ok===!1){let d=new Error(r&&typeof r.error=="string"?r.error:`Request failed (${t.status})`);throw d.code=r&&typeof r.code=="string"?r.code:"http-failed",d.details=r&&r.details,d.status=t.status,d}return r}function P(e){if(!e||typeof e!="object"||Array.isArray(e))return e;let{ok:a,...t}=e;return t}function Ua(e){return[...new Set(String(e||"").split(/[,;]/).map(a=>a.trim()).filter(Boolean))]}function os(e){if(!e)return"";let a=new Date(e);if(Number.isNaN(a.getTime()))return"";let t=r=>String(r).padStart(2,"0");return`${a.getFullYear()}-${t(a.getMonth()+1)}-${t(a.getDate())}T${t(a.getHours())}:${t(a.getMinutes())}`}function is(e){if(!e)return null;let a=new Date(e);return Number.isNaN(a.getTime())?null:a.toISOString()}function Fa(e){if(!e)return"";let a=new Date(e);if(Number.isNaN(a.getTime()))return"";try{return a.toLocaleString()}catch{return a.toISOString()}}function ba(e){let a=Number(e);return!Number.isFinite(a)||a<0?"":a<1024?`${a} B`:a<1024*1024?`${Math.round(a/1024*10)/10} KiB`:`${Math.round(a/1024/1024*10)/10} MiB`}function oa(e,a){return(typeof a?.title=="string"?a.title:"").trim()?a.title:(typeof a?.username=="string"?a.username:"").trim()?a.username:(typeof a?.url=="string"?a.url:"").trim()?a.url:e("entry.untitled")}function ls(e,a){for(let t of[e?.username,e?.url])if(typeof t=="string"&&!(!t.trim()||t===a))return t;return"\u2014"}async function Ia(e){if(typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();let t=document.execCommand("copy");return document.body.removeChild(a),t}catch{return!1}}function Da(e){return new Promise((a,t)=>{let r=new FileReader;r.onerror=()=>t(r.error||new Error("Could not read the file")),r.onload=()=>{let d=typeof r.result=="string"?r.result:"",h=d.indexOf(",");a(h>=0?d.slice(h+1):d)},r.readAsDataURL(e)})}function ja(e){let a=atob(String(e||"")),t=new Uint8Array(a.length);for(let r=0;r<a.length;r+=1)t[r]=a.charCodeAt(r);return t}function ia(e,a){let t=ja(a),r=new Blob([t]),d=URL.createObjectURL(r),h=document.createElement("a");h.href=d,h.download=e,h.rel="noopener",document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(d),1e4)}function Ga(e,a){if(!e||!a)return null;if(e.id===a)return e;for(let t of e.groups||[]){let r=Ga(t,a);if(r)return r}return null}function cs(e,a){return a?a.algorithm==="AES-KDF"?e("settings.kdfSummaryAes",{rounds:a.rounds??0}):e("settings.kdfSummaryArgon",{algorithm:a.algorithm||"unknown",memory:a.memoryMiB??"?",iterations:a.iterations??"?",parallelism:a.parallelism??"?"}):""}function Ta(e,a){if(!a||a.agentTools===!1)return e("panel.agentToolsDisabled");let t=r=>e(r?"common.on":"common.off");return e("panel.agentAccessSummary",{reveal:t(a.allowAgentReveal),mutations:t(a.allowAgentMutations),passwordArgs:t(a.allowPasswordInTools)})}var xt=Sa(require("react"),1);var{useCallback:ps,useSyncExternalStore:ut}=xt,fa=new Map,Va=new Set;function bs(){for(let e of[...Va])try{e()}catch{}}function Ge(e,a){let t=new Error(a||e);return t.code=e,t}function hs(e){return e?{code:typeof e.code=="string"&&e.code?e.code:"local-write-failed",message:e instanceof Error?e.message:String(e)}:null}function Xa(){if(typeof window>"u")return!1;let e=typeof navigator<"u"?String(navigator.userAgent||""):"";if(/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(e)||typeof navigator<"u"&&navigator.userAgentData&&navigator.userAgentData.mobile)return!0;try{if(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)return!0}catch{}return!1}function mt(){return typeof window<"u"&&typeof window.showOpenFilePicker=="function"&&!Xa()}function $a(){return typeof window<"u"&&typeof window.showSaveFilePicker=="function"&&!Xa()}function ft({accept:e,multiple:a=!1}={}){return new Promise((t,r)=>{if(typeof document>"u"||!document.body){r(Ge("local-picker-failed","The browser file picker is unavailable"));return}let d=document.createElement("input");d.type="file",d.style.position="fixed",d.style.left="-10000px",d.style.top="0",d.style.width="1px",d.style.height="1px",d.style.opacity="0",e&&(d.accept=e),d.multiple=!!a;let h=!1,u=null,v=()=>{let m=d.files&&d.files[0];return m?{fileName:m.name,file:m,handle:null}:null},w=()=>{u&&clearTimeout(u),u=setTimeout(()=>{let m=v();f(m||null)},500)},b=()=>{u&&clearTimeout(u),typeof window<"u"&&window.removeEventListener("focus",w),d.remove()},f=m=>{h||(h=!0,b(),t(m))};d.addEventListener("change",()=>{f(v())}),d.addEventListener("cancel",()=>f(null)),document.body.appendChild(d),typeof window<"u"&&window.addEventListener("focus",w);try{d.click()}catch(m){f(null),r(Ge("local-picker-failed",m instanceof Error?m.message:String(m)))}})}function xs(e,a){if(!(!Array.isArray(a)||a.length===0))return[{description:e||"Files",accept:{"application/octet-stream":a}}]}async function us(e){if(!e||typeof e.queryPermission!="function")return;let a=await e.queryPermission({mode:"readwrite"});if(a!=="granted"&&typeof e.requestPermission=="function"&&(a=await e.requestPermission({mode:"readwrite"})),a!=="granted")throw Ge("local-permission","Write permission for the local file was denied")}async function sa({description:e,extensions:a,writable:t=!1,multiple:r=!1}={}){if(mt())try{let h={multiple:!!r,excludeAcceptAllOption:!1};t&&(h.mode="readwrite");let u=xs(e,a);u&&(h.types=u);let v=await window.showOpenFilePicker(h),w=r?v:[v[0]],b=[];for(let f of w){if(!f)continue;let m;try{m=await f.getFile()}catch(g){throw Ge("local-read-failed",g instanceof Error?g.message:String(g))}let k=f;if(t)try{await us(f)}catch{k=null}b.push({fileName:f.name||m.name,file:m,handle:k})}return r?b:b[0]||null}catch(h){if(h&&h.name==="AbortError")return null;if(h&&h.code)throw h;if(!(h&&["TypeError","SecurityError","NotSupportedError","NotAllowedError"].includes(h.name)))throw Ge("local-picker-failed",h instanceof Error?h.message:String(h))}let d=!Xa()&&Array.isArray(a)&&a.length>0?a.join(","):void 0;try{return await ft({accept:d,multiple:r})}catch(h){throw h&&h.code?h:Ge("local-picker-failed",h instanceof Error?h.message:String(h))}}async function ms({suggestedName:e,description:a,extensions:t}={}){if(!$a())return null;try{let r={suggestedName:e||"vault.kdbx"},d=xs(a,t);d&&(r.types=d);let h=await window.showSaveFilePicker(r);return{fileName:h.name,handle:h}}catch(r){if(r&&r.name==="AbortError"||r&&["TypeError","SecurityError","NotSupportedError"].includes(r.name))return null;throw Ge("local-picker-failed",r instanceof Error?r.message:String(r))}}async function qe(e){try{return await Da(e)}catch(a){throw Ge("local-read-failed",a instanceof Error?a.message:String(a))}}async function fs(e){if(!e||typeof e.getFile!="function")return null;let a=!0;try{if(typeof e.requestPermission=="function"){let r=await e.requestPermission({mode:"readwrite"});if(a=r==="granted",!a&&(r=await e.requestPermission({mode:"read"}),r!=="granted"))return null}else if(typeof e.queryPermission=="function"){let r=await e.queryPermission({mode:"readwrite"});if(a=r==="granted",!a&&(r=await e.queryPermission({mode:"read"}),r!=="granted"))return null}return{file:await e.getFile(),handle:a?e:null}}catch{return null}}async function za(e,a){if(!e||typeof e.createWritable!="function")throw Ge("local-write-failed","The local file is not writable");try{await us(e);let t=ja(a),r=await e.createWritable();try{await r.write(new Blob([t])),await r.close()}catch(d){try{await r.abort?.()}catch{}throw d}}catch(t){if(t&&t.code)throw t;let r=t&&t.name;throw r==="NotAllowedError"||r==="SecurityError"?Ge("local-permission","Write permission for the local file was denied"):Ge("local-write-failed",t instanceof Error?t.message:String(t))}}function We(e){return fa.get(e)||null}function kt(e){return Va.add(e),()=>Va.delete(e)}function Ve(e,a={}){if(!e)return null;let r={...fa.get(e)||{id:e,fileName:"vault.kdbx",handle:null,needsDownload:!1,lastError:null,lastSyncedAt:null},...a,id:e};return fa.set(e,r),bs(),r}function qa(e,{fileName:a,handle:t,needsDownload:r}={}){if(!e)return null;let d=fa.get(e);return Ve(e,{fileName:a||d?.fileName||"vault.kdbx",handle:t!==void 0?t:d?.handle??null,...r!==void 0?{needsDownload:!!r}:{}})}function ta(e){e&&fa.delete(e)&&bs()}function Ha(e){let a=ps(r=>kt(r),[]),t=ps(()=>We(e),[e]);return ut(a,t,()=>null)}async function ks(e,a,t){let r=We(e);if(r){if(!r.handle){Ve(e,{fileName:a&&a.fileName||r.fileName,needsDownload:!0});return}try{let d=t&&typeof t=="object"?t:null;(!d||typeof d.dataBase64!="string")&&(d=P(await H("exportBytes",{vault:e}))),await za(r.handle,d.dataBase64),Ve(e,{fileName:d.fileName||r.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(d){Ve(e,{needsDownload:!0,lastError:hs(d)})}}}async function Ne(e,{force:a=!1}={}){let t=We(e),r=P(await H("save",{vault:e,force:!!a,...t&&t.handle?{includeData:!0}:{}})),{exported:d,...h}=r;return await ks(e,h,d),h}async function Ra(e){await ks(e,null,null)}async function gs(e,{force:a=!1}={}){let t=We(e),r=P(await H("save",{vault:e,force:!!a})),d=P(await H("exportBytes",{vault:e,force:!!a})),h=d.fileName||t?.fileName||r.fileName||"vault.kdbx";if(t&&t.handle)try{await za(t.handle,d.dataBase64),Ve(e,{fileName:h,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(u){throw Ve(e,{needsDownload:!0,lastError:hs(u)}),u}else ia(h,d.dataBase64),t&&Ve(e,{fileName:h,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()});return{info:r,fileName:h}}async function ys(e,{force:a=!1}={}){let t=We(e),r=P(await H("save",{vault:e,force:!!a})),d=P(await H("exportBytes",{vault:e,force:!!a})),h=d.fileName||t?.fileName||r.fileName||"vault.kdbx";return ia(h,d.dataBase64),t&&Ve(e,{fileName:h,...t.handle?{}:{needsDownload:!1,lastError:null}}),{info:r,fileName:h}}async function Ea(e,{force:a=!0}={}){let t=We(e),r,d=null;if(t&&t.handle)try{r=await t.handle.getFile()}catch(v){throw Ge("local-read-failed",v instanceof Error?v.message:String(v))}else{let v=await sa({description:"KDBX",extensions:[".kdbx"],writable:!0});if(!v)return null;r=v.file,d=v.handle||null}let h=await qe(r),u=P(await H("reloadUploaded",{vault:e,dataBase64:h,force:!!a}));return Ve(e,{fileName:r.name||t?.fileName||u.fileName,handle:d||t?.handle||null,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),u}var vs="dsh-kdbx.recents.v2",ws="dsh-kdbx.hidden-files.v1",Ns="dsh-kdbx.auto-lock-minutes.v1",gt="dsh-kdbx",Aa="file-handles";var _e,Wa;function Ya(){try{if(typeof window>"u"||!window.localStorage)return[];let e=JSON.parse(window.localStorage.getItem(ws)||"[]");return Array.isArray(e)?[...new Set(e.filter(a=>typeof a=="string"&&a.trim()!==""))]:[]}catch{return[]}}function ka(e){let a=[...new Set((Array.isArray(e)?e:[]).filter(t=>typeof t=="string"&&t.trim()!==""))];try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ws,JSON.stringify(a))}catch{}return a}function Cs(){try{if(typeof window>"u"||!window.localStorage)return null;let e=window.localStorage.getItem(Ns);if(e===null||e==="")return null;let a=Number(e);return!Number.isInteger(a)||a<0||a>1440?null:a}catch{return null}}function Ss(e){let a=Number(e);if(!Number.isInteger(a)||a<0||a>1440)return!1;try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Ns,String(a))}catch{}return!0}function yt(){try{if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID()}catch{}return`r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function vt(e){if(!e||typeof e!="object"||typeof e.id!="string"||!e.id.trim()||typeof e.fileName!="string"||!e.fileName.trim())return null;let a=typeof e.lastOpenedAt=="string"?e.lastOpenedAt:null,t=Number(e.size),r=typeof e.hostPath=="string"&&e.hostPath.trim()?e.hostPath.trim():null,d=typeof e.hostKeyFile=="string"&&e.hostKeyFile.trim()?e.hostKeyFile.trim():null;return{id:e.id,fileName:e.fileName,name:typeof e.name=="string"?e.name:"",size:Number.isFinite(t)&&t>=0?t:null,lastOpenedAt:a,hostPath:r,hostKeyFile:d}}function Ja(){if(_e)return _e;try{if(typeof window>"u"||!window.localStorage)return _e=[],_e;let e=window.localStorage.getItem(vs);if(!e)return _e=[],_e;let a=JSON.parse(e),t=Array.isArray(a)?a.map(vt).filter(Boolean):[];t.sort((r,d)=>String(d.lastOpenedAt||"").localeCompare(String(r.lastOpenedAt||""))),_e=t.slice(0,10)}catch{_e=[]}return _e}function Fs(e){_e=e.slice(0,10);try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(vs,JSON.stringify(_e))}catch{}}function wt(){return typeof indexedDB>"u"?Promise.resolve(null):(Wa||(Wa=new Promise(e=>{try{let a=indexedDB.open(gt,1);a.onupgradeneeded=()=>{let t=a.result;t.objectStoreNames.contains(Aa)||t.createObjectStore(Aa)},a.onsuccess=()=>{let t=a.result;t.onversionchange=()=>{try{t.close()}catch{}},e(t)},a.onerror=()=>e(null),a.onblocked=()=>e(null)}catch{e(null)}})),Wa)}async function Za(e,a){let t=await wt();return t?new Promise(r=>{try{let d=t.transaction(Aa,e),h=d.objectStore(Aa),u=a(h),v=null;u&&(u.onsuccess=()=>{v=u.result??null}),d.oncomplete=()=>r(e==="readonly"?v:!0),d.onerror=()=>r(null),d.onabort=()=>r(null)}catch{r(null)}}):null}function _a(e){return Za("readonly",a=>a.get(e))}async function Nt(e,a){await Za("readwrite",t=>t.put(a,e))}async function Ds(e){await Za("readwrite",a=>a.delete(e))}async function Ts(){let e=Ja(),a=[];for(let t of e){let r=t.hostPath?null:await _a(t.id);a.push({...t,handle:r||null})}return a}async function Pa({id:e,fileName:a,name:t,size:r,handle:d,hostPath:h,hostKeyFile:u}={}){let v=typeof a=="string"&&a.trim()?a.trim():"vault.kdbx",w=typeof h=="string"&&h.trim()?h.trim():null,b=u!==void 0,f=typeof u=="string"&&u.trim()?u.trim():null,m=[...Ja()],k=-1;if(typeof e=="string"&&e&&(k=m.findIndex(y=>y.id===e)),k<0&&w&&(k=m.findIndex(y=>y.hostPath===w)),k<0)if(d){for(let y=0;y<m.length;y+=1){if(m[y].hostPath)continue;let L=await _a(m[y].id);if(L)try{if(L===d||typeof L.isSameEntry=="function"&&await L.isSameEntry(d)){k=y;break}}catch{}}if(k<0){let y=m.findIndex(L=>!L.hostPath&&L.fileName===v);y>=0&&(await _a(m[y].id)||(k=y))}}else k=m.findIndex(y=>!y.hostPath&&y.fileName===v);let g;k>=0?(g=m[k].id,m.splice(k,1)):typeof e=="string"&&e?g=e:g=yt();let C=Number(r),c={id:g,fileName:v,name:typeof t=="string"?t:"",size:Number.isFinite(C)&&C>=0?C:null,lastOpenedAt:new Date().toISOString(),...w?{hostPath:w}:{},...w&&b?{hostKeyFile:f}:{}};m.unshift(c);let S=m.slice(0,10),se=m.slice(10);Fs(S);for(let y of se)await Ds(y.id);return d&&await Nt(g,d),{...c,handle:d||null}}function zs(e,a){let t=typeof e=="string"&&e.trim()?e.trim():"";if(!t)return!1;let r=typeof a=="string"&&a.trim()?a.trim():null,d=!1,h=Ja().map(u=>u.hostPath!==t||(u.hostKeyFile||null)===r?u:(d=!0,{...u,hostKeyFile:r}));return d&&Fs(h),d}async function Hs(e){e&&await Ds(e)}var s=Sa(require("react"),1);var o=Sa(require("react"),1),{useCallback:Rs,useEffect:Ct,useId:St,useRef:Qa,useState:Ft}=o,ga=[],B={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"},Es={key:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"8",cy:"15",r:"4",...B}),o.createElement("path",{d:"M11 12 20 3M16 7l2 2M18 5l2 2",...B})),shield:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6Z",...B}),o.createElement("path",{d:"m9 12 2 2 4-4",...B})),folder:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",...B})),folderOpen:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H3Z",...B}),o.createElement("path",{d:"M3 11h18l-2 8H5Z",...B})),trash:o.createElement(o.Fragment,null,o.createElement("path",{d:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",...B})),lock:o.createElement(o.Fragment,null,o.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...B}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3",...B})),unlock:o.createElement(o.Fragment,null,o.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...B}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 7-2.6",...B})),save:o.createElement(o.Fragment,null,o.createElement("path",{d:"M5 3h11l3 3v15H5Z",...B}),o.createElement("path",{d:"M8 3v6h8V3M8 21v-7h8v7",...B})),plus:o.createElement("path",{d:"M12 5v14M5 12h14",...B}),minus:o.createElement("path",{d:"M5 12h14",...B}),search:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"11",cy:"11",r:"7",...B}),o.createElement("path",{d:"m20 20-4-4",...B})),copy:o.createElement(o.Fragment,null,o.createElement("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2",...B}),o.createElement("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",...B})),eye:o.createElement(o.Fragment,null,o.createElement("path",{d:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",...B}),o.createElement("circle",{cx:"12",cy:"12",r:"3",...B})),eyeOff:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.4A17 17 0 0 0 2 12s4 7 10 7c1.3 0 2.5-.3 3.6-.8",...B}),o.createElement("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2",...B})),download:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16",...B})),upload:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 21V9M7 14l5-5 5 5M4 3h16",...B})),close:o.createElement("path",{d:"M6 6l12 12M18 6 6 18",...B}),more:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"5",cy:"12",r:"1.5",fill:"currentColor"}),o.createElement("circle",{cx:"12",cy:"12",r:"1.5",fill:"currentColor"}),o.createElement("circle",{cx:"19",cy:"12",r:"1.5",fill:"currentColor"})),settings:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"3",...B}),o.createElement("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1",...B})),back:o.createElement("path",{d:"M15 5l-7 7 7 7",...B}),chevronRight:o.createElement("path",{d:"M9 6l6 6-6 6",...B}),chevronDown:o.createElement("path",{d:"M6 9l6 6 6-6",...B}),file:o.createElement(o.Fragment,null,o.createElement("path",{d:"M6 3h8l4 4v14H6Z",...B}),o.createElement("path",{d:"M14 3v4h4",...B}),o.createElement("path",{d:"M9 12h6M9 16h6",...B})),clock:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"9",...B}),o.createElement("path",{d:"M12 7v5l3 2",...B})),info:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"9",...B}),o.createElement("path",{d:"M12 11v6",...B}),o.createElement("circle",{cx:"12",cy:"8",r:"1",fill:"currentColor"})),refresh:o.createElement(o.Fragment,null,o.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7M20 3v5h-5",...B})),warning:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3 2 21h20Z",...B}),o.createElement("path",{d:"M12 9v5",...B}),o.createElement("circle",{cx:"12",cy:"17.5",r:"1",fill:"currentColor"})),eyeKey:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"7",cy:"16",r:"4",...B}),o.createElement("path",{d:"M10 13 21 2M16 7l2 2M18 5l2 2",...B})),home:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",...B})),arrowUp:o.createElement("path",{d:"M12 19V5M6 11l6-6 6 6",...B})};function N({name:e,size:a=16,className:t}){return o.createElement("svg",{className:t,width:a,height:a,viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},Es[e]||Es.key)}function As(e){return e?[...e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(a=>!a.hasAttribute("disabled")&&a.getAttribute("aria-hidden")!=="true"):[]}function na({title:e,children:a,footer:t,onClose:r,wide:d=!1,tt:h}){let u=Qa(null),v=Qa(r);v.current=r;let w=St();return Ct(()=>{let b=typeof document<"u"?document.activeElement:null,f=u.current;if(!f)return;ga.push(w);let m=f.querySelector("[data-autofocus]")||As(f)[0];m&&typeof m.focus=="function"&&m.focus();let k=g=>{if(ga[ga.length-1]!==w)return;if(g.key==="Escape"){g.preventDefault(),g.stopPropagation(),v.current?.();return}if(g.key!=="Tab")return;let C=As(f);if(C.length===0){g.preventDefault();return}let c=C[0],S=C[C.length-1];g.shiftKey&&document.activeElement===c?(g.preventDefault(),S.focus()):!g.shiftKey&&document.activeElement===S&&(g.preventDefault(),c.focus())};return document.addEventListener("keydown",k,!0),()=>{document.removeEventListener("keydown",k,!0);let g=ga.lastIndexOf(w);g>=0&&ga.splice(g,1),b&&typeof b.focus=="function"&&document.contains(b)&&b.focus()}},[]),o.createElement("div",{className:"dsh-kdbx-modal-layer",role:"presentation",onMouseDown:b=>{b.target===b.currentTarget&&v.current?.()}},o.createElement("div",{ref:u,className:`dsh-kdbx-modal${d?" dsh-kdbx-modal-wide":""}`,role:"dialog","aria-modal":"true","aria-labelledby":w},o.createElement("header",{className:"dsh-kdbx-modal-header"},o.createElement("h2",{id:w,className:"dsh-kdbx-modal-title"},e),o.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn","aria-label":h?h("modal.close"):"Close",title:h?h("modal.close"):"Close",onClick:()=>v.current?.()},o.createElement(N,{name:"close",size:16}))),o.createElement("div",{className:"dsh-kdbx-modal-body"},a),t?o.createElement("footer",{className:"dsh-kdbx-modal-footer"},t):null))}function Dt({tt:e,title:a,message:t,confirmLabel:r,danger:d=!1,onConfirm:h,onCancel:u}){return o.createElement(na,{title:a||e("common.confirmTitle"),onClose:u,tt:e,footer:o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"dsh-kdbx-btn","data-autofocus":!0,onClick:u},e("common.cancel")),o.createElement("button",{type:"button",className:`dsh-kdbx-btn ${d?"dsh-kdbx-btn-danger":"dsh-kdbx-btn-primary"}`,onClick:h},r||e("common.confirm")))},o.createElement("p",{className:"dsh-kdbx-confirm-text"},t))}function ha(e){let[a,t]=Ft(null),r=Qa(null),d=Rs(v=>new Promise(w=>{r.current=w,t(v)}),[]),h=Rs(v=>{let w=r.current;r.current=null,t(null),w&&w(v)},[]),u=a?o.createElement(Dt,{tt:e,...a,onConfirm:()=>h(!0),onCancel:()=>h(!1)}):null;return[d,u]}function Ps({message:e}){return e?o.createElement("div",{className:"dsh-kdbx-toast",role:"status","aria-live":"polite"},o.createElement(N,{name:"shield",size:15}),o.createElement("span",null,e)):null}function Ce({label:e}){return o.createElement("span",{className:"dsh-kdbx-spinner-wrap",role:"status"},o.createElement("span",{className:"dsh-kdbx-spinner","aria-hidden":"true"}),e?o.createElement("span",null,e):null)}function la({icon:e="key",title:a,hint:t}){return o.createElement("div",{className:"dsh-kdbx-empty"},o.createElement("div",{className:"dsh-kdbx-empty-icon"},o.createElement(N,{name:e,size:24})),o.createElement("div",{className:"dsh-kdbx-empty-title"},a),t?o.createElement("div",{className:"dsh-kdbx-empty-hint"},t):null)}function ee({label:e,hint:a,children:t}){return o.createElement("label",{className:"dsh-kdbx-field"},o.createElement("span",{className:"dsh-kdbx-field-label"},e),t,a?o.createElement("span",{className:"dsh-kdbx-field-hint"},a):null)}function ca({tt:e,label:a,value:t,detail:r,onChoose:d,onClear:h,chooseLabel:u,hint:v,prominent:w=!1,disabled:b=!1,readOnly:f=!1}){let m=t?String(t).split(/[\\/]/).pop():"";return o.createElement("div",{className:"dsh-kdbx-field"},o.createElement("span",{className:"dsh-kdbx-field-label"},a),t?o.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":w?"true":void 0},o.createElement("span",{className:"dsh-kdbx-file-icon"},o.createElement(N,{name:"file",size:17})),o.createElement("div",{className:"dsh-kdbx-file-meta"},o.createElement("strong",{title:m},m),o.createElement("span",{title:r||t},r||t)),f?null:o.createElement("div",{className:"dsh-kdbx-file-actions"},o.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:b,onClick:d},e("common.change")),h?o.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),disabled:b,onClick:h},o.createElement(N,{name:"close",size:14})):null)):o.createElement("button",{type:"button",className:`dsh-kdbx-file-choose${w?" dsh-kdbx-file-choose-prominent":""}`,disabled:b,onClick:d},o.createElement(N,{name:"folder",size:17}),o.createElement("span",null,u)),v?o.createElement("span",{className:"dsh-kdbx-field-hint"},v):null)}function ra({checked:e,onChange:a,label:t,title:r}){return o.createElement("label",{className:"dsh-kdbx-switch",title:r},o.createElement("input",{type:"checkbox",role:"switch",checked:e,onChange:d=>a(d.target.checked)}),o.createElement("span",{className:"dsh-kdbx-switch-track","aria-hidden":"true"},o.createElement("span",null)),o.createElement("span",{className:"dsh-kdbx-switch-label"},t))}var{useCallback:Tt,useEffect:Qe,useRef:va,useState:j}=s,zt=/^#[0-9a-fA-F]{6}$/;function ya(e){let t=(Array.isArray(e.fields)?e.fields:[]).filter(r=>!ma.includes(r.name)).map((r,d)=>({key:`${r.name||"field"}-${d}`,name:r.name,value:r.value??"",protected:!!r.protected}));return{title:e.title??"",username:e.username??"",password:e.password??"",url:e.url??"",notes:e.notes??"",tags:(e.tags||[]).join(", "),customFields:t,groupId:e.groupId||"",expires:!!e.expires,expiryTime:os(e.expiryTime),overrideUrl:e.overrideUrl??"",icon:e.icon??0,fgColor:e.fgColor??"",bgColor:e.bgColor??""}}async function Ks(e,a,t,r){await Ia(e)?t(a("common.copied")):r(a("common.copyFailed"))}function Ht({tt:e,vault:a,entryId:t,notify:r}){let[d,h]=j(null),[u,v]=j(0),[w,b]=j(Date.now()),[f,m]=j(""),k=va(!1),g=Tt(async()=>{if(!k.current){k.current=!0;try{let S=P(await H("totp",{vault:a.id,entryId:t}));h(S),v(Date.now()+Math.max(0,Number(S.remaining)||0)*1e3),b(Date.now()),m("")}catch(S){m(I(e,S))}finally{k.current=!1}}},[a.id,t,e]);if(Qe(()=>{g();let S=setInterval(()=>b(Date.now()),500);return()=>clearInterval(S)},[g]),Qe(()=>{d&&w>=u&&g()},[w,u,d,g]),f)return s.createElement("section",{className:"dsh-kdbx-totp dsh-kdbx-totp-error","aria-label":e("totp.title")},s.createElement("div",{className:"dsh-kdbx-section-title"},s.createElement(N,{name:"clock",size:14})," ",e("totp.title")),s.createElement("div",{className:"dsh-kdbx-error-text"},e("totp.error",{message:f})));if(!d)return s.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},s.createElement("div",{className:"dsh-kdbx-section-title"},s.createElement(N,{name:"clock",size:14})," ",e("totp.title")),s.createElement(Ce,{label:e("common.loading")}));let C=Math.max(0,Math.ceil((u-w)/1e3)),c=Math.max(0,Math.min(100,C/Math.max(1,d.period)*100));return s.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},s.createElement("div",{className:"dsh-kdbx-section-title"},s.createElement(N,{name:"clock",size:14}),s.createElement("span",null,e("totp.title")),d.issuer?s.createElement("span",{className:"dsh-kdbx-muted"},"\xB7 ",d.issuer):null),s.createElement("div",{className:"dsh-kdbx-totp-row"},s.createElement("span",{className:"dsh-kdbx-totp-code"},d.code),s.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("totp.copy"),"aria-label":e("totp.copy"),onClick:()=>{Ks(d.code,e,r,r)}},s.createElement(N,{name:"copy",size:15})),s.createElement("span",{className:"dsh-kdbx-muted"},e("totp.remaining",{seconds:C}))),s.createElement("div",{className:"dsh-kdbx-progress",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":Math.round(c)},s.createElement("span",{style:{width:`${c}%`}})))}function Ls({tt:e,vault:a,entry:t,groups:r,recycleId:d,recycleAvailable:h=!0,onChanged:u,onDeleted:v,notify:w,onOpenGenerator:b,onError:f,onBackToList:m,onDirtyChange:k,saveRef:g,deleteRef:C}){let[c,S]=j(()=>ya(t)),[se,y]=j(!1),[L,W]=j(!1),[Y,T]=j(""),[V,R]=j(!1),[O,xe]=j(null),[ce,Fe]=j(!1),[de,Be]=j(""),[E,A]=j(!1),J=va(null),Re=va(0),[X,Ee]=ha(e),$=!!(d&&t.groupId===d),De=$||!h,ye=JSON.stringify(c)!==JSON.stringify(ya(t));Qe(()=>{typeof k=="function"&&k(ye)},[ye,k]),Qe(()=>()=>{typeof k=="function"&&k(!1)},[k]);let te=i=>S(z=>({...z,...i})),ue=()=>{Re.current+=1,S(i=>({...i,customFields:[...i.customFields,{key:`new-field-${Re.current}`,name:"",value:"",protected:!1}]}))},me=i=>{S(z=>({...z,customFields:z.customFields.filter((x,U)=>U!==i)}))},pe=(i,z)=>{S(x=>({...x,customFields:x.customFields.map((U,ie)=>ie===i?{...U,...z}:U)}))};function Oe(){let i=[],z=new Set(ma);for(let oe of c.customFields){let _=oe.name.trim();if(!_){if(oe.value!=="")return{error:e("entry.fieldNameRequired")};continue}if(ma.includes(_))return{error:e("entry.standardField",{name:_})};if(z.has(_))return{error:e("entry.duplicateField",{name:_})};z.add(_),i.push({name:_,value:oe.value,protected:!!oe.protected})}if(c.expires&&!c.expiryTime)return{error:e("entry.expiryRequired")};let x=Number(c.icon);if(!Number.isInteger(x)||x<0||x>68)return{error:e("entry.iconInvalid")};for(let oe of[c.fgColor,c.bgColor]){let _=oe.trim();if(_&&!zt.test(_))return{error:e("settings.invalidColor")}}let U=new Set(i.map(oe=>oe.name)),Pe=(t.fields||[]).map(oe=>oe.name).filter(oe=>!ma.includes(oe)).filter(oe=>!U.has(oe)),Ie={fields:[{name:"Title",value:c.title},{name:"UserName",value:c.username},{name:"Password",value:c.password},{name:"URL",value:c.url},{name:"Notes",value:c.notes},...i],removeFields:Pe,tags:Ua(c.tags),expires:!!c.expires,expiryTime:c.expiryTime?is(c.expiryTime):null,overrideUrl:c.overrideUrl.trim()||null,icon:x,fgColor:c.fgColor.trim()||null,bgColor:c.bgColor.trim()||null};return c.groupId&&c.groupId!==t.groupId&&(Ie.groupId=c.groupId),{patch:Ie}}async function ne(){if(L)return!1;T("");let i=Oe();if(i.error)return T(i.error),!1;W(!0);try{let z=P(await H("updateEntry",{vault:a.id,entryId:t.id,patch:i.patch})),x=P(await Ne(a.id));return S(ya(z)),xe(null),u(z,x),w(e("entry.saveSuccess")),!0}catch(z){return T(I(e,z)),f(z),!1}finally{W(!1)}}async function Te(){T(""),W(!0);try{let i=P(await H("restoreEntry",{vault:a.id,entryId:t.id})),z=P(await Ne(a.id));S(ya(i)),u(i,z),w(e("entry.restoreSuccess"))}catch(i){T(I(e,i)),f(i)}finally{W(!1)}}async function Ye(){let i=oa(e,t);if(await X({title:e("entry.delete"),message:$?e("entry.deletePermanentConfirm",{title:i}):h?e("entry.deleteConfirm",{title:i}):e("entry.deleteNoRecycleConfirm",{title:i}),confirmLabel:e(De?"entry.deletePermanently":"common.delete"),danger:!0})){T(""),W(!0);try{await H("deleteEntry",{vault:a.id,entryId:t.id,permanent:De});let x=P(await Ne(a.id));w(e("entry.deleteSuccess")),v(x)}catch(x){T(I(e,x)),f(x)}finally{W(!1)}}}async function ge(){Fe(!0),Be("");try{let i=P(await H("history",{vault:a.id,entryId:t.id,reveal:!1}));xe(i.history||[])}catch(i){Be(e("entry.historyLoadError",{message:I(e,i)}))}finally{Fe(!1)}}function Me(){let i=!V;R(i),i&&O===null&&ge()}async function Z(i){let z=Fa(i.times?.lastModTime||i.lastModTime)||"\u2014";if(await X({title:e("entry.history"),message:ye?e("entry.restoreHistoryUnsavedConfirm",{time:z}):e("entry.restoreHistoryConfirm",{time:z}),confirmLabel:e("entry.restoreHistory")})){T(""),W(!0);try{let U=P(await H("restoreHistory",{vault:a.id,entryId:t.id,index:i.index})),ie=P(await Ne(a.id));S(ya(U)),u(U,ie),w(e("entry.restoreHistorySuccess")),await ge()}catch(U){T(I(e,U)),f(U)}finally{W(!1)}}}async function le(i){let z=i.target.files&&i.target.files[0];if(i.target.value="",!z)return;let x=(t.attachments||[]).some(U=>U.name===z.name);if(!(x&&!await X({title:e("entry.replaceAttachmentTitle"),message:e("entry.replaceAttachmentConfirm",{name:z.name}),confirmLabel:e("common.replace"),danger:!0}))){T(""),A(!0);try{let U=await Da(z),ie=P(await H("addAttachment",{vault:a.id,entryId:t.id,name:z.name,dataBase64:U,overwrite:x})),Pe=P(await Ne(a.id));u(ie.entry,Pe),w(e("entry.attachmentAdded"))}catch(U){T(I(e,U)),f(U)}finally{A(!1)}}}async function Ue(i){T("");try{let z=P(await H("getAttachment",{vault:a.id,entryId:t.id,name:i}));ia(i,z.dataBase64)}catch(z){T(I(e,z)),f(z)}}async function ae(i){if(await X({title:e("entry.deleteAttachment"),message:e("entry.deleteAttachmentConfirm",{name:i}),confirmLabel:e("common.delete"),danger:!0})){T(""),A(!0);try{let x=P(await H("deleteAttachment",{vault:a.id,entryId:t.id,name:i})),U=P(await Ne(a.id));u(x.entry,U),w(e("entry.attachmentRemoved"))}catch(x){T(I(e,x)),f(x)}finally{A(!1)}}}function Xe(){if(typeof b=="function"){b(i=>{S(z=>({...z,password:i})),y(!0)});return}H("generatePassword",{length:20}).then(i=>{S(z=>({...z,password:i.value})),y(!0)}).catch(i=>T(I(e,i)))}let Ae=t.attachments||[],fe=c.overrideUrl.trim()||c.url.trim();return g&&(g.current=ne),C&&(C.current=Ye),s.createElement("div",{className:"dsh-kdbx-detail-body"},s.createElement("div",{className:"dsh-kdbx-detail-top"},m?s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:m},s.createElement(N,{name:"back",size:15})," ",e("entry.mobileBack")):null,s.createElement("div",{className:"dsh-kdbx-detail-heading"},s.createElement("div",{className:"dsh-kdbx-detail-title"},oa(e,t)),s.createElement("div",{className:"dsh-kdbx-muted"},t.times?.lastModTime?e("entry.modified",{time:Fa(t.times.lastModTime)}):""))),s.createElement("div",{className:"dsh-kdbx-detail-scroll"},Y?s.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},Y):null,s.createElement(ee,{label:e("entry.title")},s.createElement("input",{className:"dsh-kdbx-input",value:c.title,onChange:i=>te({title:i.target.value}),autoComplete:"off"})),s.createElement(ee,{label:e("entry.username")},s.createElement("input",{className:"dsh-kdbx-input",value:c.username,onChange:i=>te({username:i.target.value}),autoComplete:"off",spellCheck:!1})),s.createElement("div",{className:"dsh-kdbx-field"},s.createElement("span",{className:"dsh-kdbx-field-label"},e("entry.password")),s.createElement("div",{className:"dsh-kdbx-input-row"},s.createElement("div",{className:"dsh-kdbx-input-with-actions"},s.createElement("input",{className:"dsh-kdbx-input",type:se?"text":"password","aria-label":e("entry.password"),value:c.password,onChange:i=>te({password:i.target.value}),autoComplete:"new-password",spellCheck:!1}),s.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e(se?"entry.hidePassword":"entry.showPassword"),"aria-label":e(se?"entry.hidePassword":"entry.showPassword"),onClick:()=>y(i=>!i)},s.createElement(N,{name:se?"eyeOff":"eye",size:15})),s.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e("entry.copyPassword"),"aria-label":e("entry.copyPassword"),onClick:()=>{Ks(c.password,e,w,T)},disabled:!c.password},s.createElement(N,{name:"copy",size:15}))),s.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:Xe},s.createElement(N,{name:"refresh",size:14})," ",e("entry.generate"))),s.createElement("span",{className:"dsh-kdbx-field-hint"},e("entry.markedProtected"))),s.createElement(ee,{label:e("entry.url")},s.createElement("div",{className:"dsh-kdbx-input-row"},s.createElement("input",{className:"dsh-kdbx-input",value:c.url,onChange:i=>te({url:i.target.value}),autoComplete:"off",spellCheck:!1}),/^https?:\/\//i.test(fe)?s.createElement("a",{className:"dsh-kdbx-btn",href:fe,target:"_blank",rel:"noreferrer",title:e("entry.openUrl")},s.createElement(N,{name:"file",size:14})," ",e("common.open")):null)),s.createElement(ee,{label:e("entry.notes")},s.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:c.notes,onChange:i=>te({notes:i.target.value})})),s.createElement("div",{className:"dsh-kdbx-section"},s.createElement("div",{className:"dsh-kdbx-section-title"},s.createElement("span",null,e("entry.customFields")),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:ue},s.createElement(N,{name:"plus",size:13})," ",e("entry.addField"))),c.customFields.length===0?s.createElement("div",{className:"dsh-kdbx-muted"},e("entry.addField")):c.customFields.map((i,z)=>s.createElement("div",{className:"dsh-kdbx-custom-field",key:i.key},s.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-custom-name",placeholder:e("entry.fieldName"),"aria-label":e("entry.fieldName"),value:i.name,onChange:x=>pe(z,{name:x.target.value}),autoComplete:"off",spellCheck:!1}),s.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.fieldValue"),"aria-label":e("entry.fieldValue"),type:i.protected?"password":"text",value:i.value,onChange:x=>pe(z,{value:x.target.value}),autoComplete:"off",spellCheck:!1}),s.createElement("label",{className:"dsh-kdbx-check dsh-kdbx-custom-protected"},s.createElement("input",{type:"checkbox",checked:i.protected,onChange:x=>pe(z,{protected:x.target.checked})}),s.createElement("span",null,e("entry.fieldProtected"))),s.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),onClick:()=>me(z)},s.createElement(N,{name:"close",size:14}))))),s.createElement(ee,{label:e("entry.tags"),hint:e("entry.tagsPlaceholder")},s.createElement("input",{className:"dsh-kdbx-input",value:c.tags,onChange:i=>te({tags:i.target.value}),autoComplete:"off"})),s.createElement(ee,{label:e("entry.group")},s.createElement("select",{className:"dsh-kdbx-input",value:c.groupId,onChange:i=>te({groupId:i.target.value})},(r||[]).map(i=>s.createElement("option",{key:i.id,value:i.id,disabled:i.isRecycleBin&&i.id!==t.groupId},`${"\xA0".repeat(Math.max(0,(i.depth||0)*2))}${i.name||"\u2014"}${i.isRecycleBin?` (${e("tree.recycle")})`:""}`)))),s.createElement("div",{className:"dsh-kdbx-expiry-row"},s.createElement("label",{className:"dsh-kdbx-check"},s.createElement("input",{type:"checkbox",checked:c.expires,onChange:i=>te({expires:i.target.checked})}),s.createElement("span",null,e("entry.expires"))),s.createElement("input",{className:"dsh-kdbx-input",type:"datetime-local","aria-label":e("entry.expiryTime"),value:c.expiryTime,disabled:!c.expires,onChange:i=>te({expiryTime:i.target.value})})),s.createElement("details",{className:"dsh-kdbx-advanced"},s.createElement("summary",null,e("entry.advanced")),s.createElement(ee,{label:e("entry.overrideUrl")},s.createElement("input",{className:"dsh-kdbx-input",value:c.overrideUrl,onChange:i=>te({overrideUrl:i.target.value}),autoComplete:"off",spellCheck:!1})),s.createElement("div",{className:"dsh-kdbx-form-grid"},s.createElement(ee,{label:e("entry.icon")},s.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"68",value:c.icon,onChange:i=>te({icon:i.target.value})})),s.createElement(ee,{label:e("entry.fgColor")},s.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:c.fgColor,onChange:i=>te({fgColor:i.target.value}),autoComplete:"off",spellCheck:!1})),s.createElement(ee,{label:e("entry.bgColor")},s.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:c.bgColor,onChange:i=>te({bgColor:i.target.value}),autoComplete:"off",spellCheck:!1})))),t.hasTotp?s.createElement(Ht,{tt:e,vault:a,entryId:t.id,notify:w}):null,s.createElement("section",{className:"dsh-kdbx-section"},s.createElement("div",{className:"dsh-kdbx-section-title"},s.createElement("span",null,s.createElement(N,{name:"file",size:14})," ",e("entry.attachments")),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:E,onClick:()=>J.current?.click()},E?s.createElement(Ce,{label:e("entry.uploading")}):s.createElement(s.Fragment,null,s.createElement(N,{name:"upload",size:13})," ",e("entry.addAttachment"))),s.createElement("input",{ref:J,type:"file",className:"dsh-kdbx-hidden-input",onChange:i=>{le(i)}})),Ae.length===0?s.createElement("div",{className:"dsh-kdbx-muted"},e("entry.noAttachments")):s.createElement("div",{className:"dsh-kdbx-attachment-list"},Ae.map(i=>s.createElement("div",{className:"dsh-kdbx-attachment-row",key:i.name},s.createElement("div",{className:"dsh-kdbx-attachment-name"},s.createElement(N,{name:"file",size:14}),s.createElement("span",{title:i.name},i.name),s.createElement("span",{className:"dsh-kdbx-muted"},ba(i.size))),s.createElement("div",{className:"dsh-kdbx-row-actions"},s.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.download"),"aria-label":`${e("entry.download")} ${i.name}`,onClick:()=>{Ue(i.name)}},s.createElement(N,{name:"download",size:14})),s.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.deleteAttachment"),"aria-label":`${e("entry.deleteAttachment")} ${i.name}`,disabled:E,onClick:()=>{ae(i.name)}},s.createElement(N,{name:"trash",size:14}))))))),s.createElement("section",{className:"dsh-kdbx-section"},s.createElement("div",{className:"dsh-kdbx-section-title"},s.createElement("span",null,s.createElement(N,{name:"clock",size:14})," ",e("entry.history")),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:Me},e(V?"common.close":"entry.historyLoad"))),V?ce?s.createElement(Ce,{label:e("common.loading")}):de?s.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},de):!O||O.length===0?s.createElement("div",{className:"dsh-kdbx-muted"},e("entry.historyEmpty")):s.createElement("div",{className:"dsh-kdbx-history-list"},O.map(i=>s.createElement("div",{className:"dsh-kdbx-history-row",key:i.index},s.createElement("div",null,s.createElement("div",null,Fa(i.times?.lastModTime||i.lastModTime)||`#${i.index+1}`),s.createElement("div",{className:"dsh-kdbx-muted"},oa(e,i))),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:L,onClick:()=>{Z(i)}},e("entry.restoreHistory"))))):null)),s.createElement("div",{className:"dsh-kdbx-detail-footer"},s.createElement("div",{className:"dsh-kdbx-detail-footer-left"},$?s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:L,onClick:()=>{Te()}},s.createElement(N,{name:"unlock",size:14})," ",e("entry.restore")):null),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:L,onClick:()=>{ne()}},L?s.createElement(Ce,{label:e("entry.saving")}):s.createElement(s.Fragment,null,s.createElement(N,{name:"save",size:14})," ",e("entry.save")))),Ee)}function Bs(e){return{name:e.name||"",notes:e.notes||"",tags:(e.tags||[]).join(", "),parentId:e.parentId||""}}function Os({tt:e,vault:a,group:t,groups:r,recycleId:d,recycleAvailable:h=!0,onChanged:u,onDeleted:v,notify:w,onError:b,onBackToList:f,onDirtyChange:m,saveRef:k}){let[g,C]=j(()=>Bs(t)),[c,S]=j(!1),[se,y]=j(""),[L,W]=ha(e),Y=!!(d&&t.parentId===d),T=Y||!h,V=!!t.isRoot,R=!!t.isRecycleBin,O=(r||[]).filter(E=>E.id!==t.id),xe=JSON.stringify(g)!==JSON.stringify(Bs(t));Qe(()=>{typeof m=="function"&&m(xe)},[xe,m]),Qe(()=>()=>{typeof m=="function"&&m(!1)},[m]);async function ce(){if(c)return!1;if(y(""),!g.name.trim())return y(e("group.nameRequired")),!1;S(!0);try{let E={name:g.name.trim(),notes:g.notes,tags:Ua(g.tags)};!V&&!R&&g.parentId&&g.parentId!==t.parentId&&(E.parentId=g.parentId),await H("updateGroup",{vault:a.id,groupId:t.id,patch:E});let A=P(await Ne(a.id));return u(A),w(e("group.saveSuccess")),!0}catch(E){return y(I(e,E)),b(E),!1}finally{S(!1)}}async function Fe(){let E=t.name||e("group.title");if(await L({title:e("group.delete"),message:Y?e("group.deletePermanentConfirm",{name:E}):h?e("group.deleteConfirm",{name:E}):e("group.deleteNoRecycleConfirm",{name:E}),confirmLabel:e(T?"group.deletePermanently":"common.delete"),danger:!0})){y(""),S(!0);try{await H("deleteGroup",{vault:a.id,groupId:t.id,permanent:T});let J=P(await Ne(a.id));w(e("group.deleteSuccess")),v(J,t.id)}catch(J){y(I(e,J)),b(J)}finally{S(!1)}}}async function de(){y(""),S(!0);try{await H("restoreGroup",{vault:a.id,groupId:t.id});let E=P(await Ne(a.id));u(E),w(e("group.restoreSuccess"))}catch(E){y(I(e,E)),b(E)}finally{S(!1)}}async function Be(){if(await L({title:e("group.emptyRecycle"),message:e("group.emptyRecycleConfirm"),confirmLabel:e("group.emptyRecycle"),danger:!0})){y(""),S(!0);try{let A=P(await H("emptyRecycleBin",{vault:a.id})),J=P(await Ne(a.id));u(J),w(e("group.emptySuccess",{entries:A.removedEntries||0,groups:A.removedGroups||0}))}catch(A){y(I(e,A)),b(A)}finally{S(!1)}}}return k&&(k.current=ce),s.createElement("div",{className:"dsh-kdbx-detail-body"},s.createElement("div",{className:"dsh-kdbx-detail-top"},f?s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",onClick:f},s.createElement(N,{name:"back",size:15})," ",e("entry.mobileBack")):null,s.createElement("div",{className:"dsh-kdbx-detail-heading"},s.createElement("div",{className:"dsh-kdbx-detail-title"},s.createElement(N,{name:R?"trash":"folder",size:18}),R?e("group.recycle"):t.name||e("group.title")),s.createElement("div",{className:"dsh-kdbx-muted"},e("group.directEntries",{count:t.directEntryCount??0})," \xB7 ",e("group.totalEntries",{count:t.totalEntryCount??0})))),s.createElement("div",{className:"dsh-kdbx-detail-scroll"},se?s.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},se):null,s.createElement(ee,{label:e("group.title")},s.createElement("input",{className:"dsh-kdbx-input",value:g.name,onChange:E=>C(A=>({...A,name:E.target.value})),autoComplete:"off"})),s.createElement(ee,{label:e("group.notes")},s.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:g.notes,onChange:E=>C(A=>({...A,notes:E.target.value}))})),s.createElement(ee,{label:e("group.tags"),hint:e("entry.tagsPlaceholder")},s.createElement("input",{className:"dsh-kdbx-input",value:g.tags,onChange:E=>C(A=>({...A,tags:E.target.value})),autoComplete:"off"})),!V&&!R?s.createElement(ee,{label:e("group.parent")},s.createElement("select",{className:"dsh-kdbx-input",value:g.parentId,onChange:E=>C(A=>({...A,parentId:E.target.value}))},O.map(E=>s.createElement("option",{key:E.id,value:E.id,disabled:E.isRecycleBin},`${"\xA0".repeat(Math.max(0,(E.depth||0)*2))}${E.name||"\u2014"}`)))):null),s.createElement("div",{className:"dsh-kdbx-detail-footer"},s.createElement("div",{className:"dsh-kdbx-detail-footer-left"},Y?s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:c,onClick:()=>{de()}},s.createElement(N,{name:"unlock",size:14})," ",e("group.restore")):null,R?s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:c,onClick:()=>{Be()}},s.createElement(N,{name:"trash",size:14})," ",e("group.emptyRecycle")):null,!V&&!R?s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:c,onClick:()=>{Fe()}},s.createElement(N,{name:"trash",size:14})," ",e(T?"group.deletePermanently":"group.delete")):null),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:c,onClick:()=>{ce()}},c?s.createElement(Ce,{label:e("common.saving")}):s.createElement(s.Fragment,null,s.createElement(N,{name:"save",size:14})," ",e("group.save")))),W)}var Ms={mode:"password",length:20,lowercase:!0,uppercase:!0,digits:!0,symbols:!0,excludeAmbiguous:!1,words:5,separator:"-",capitalize:!1,includeNumber:!1};function Us({tt:e,onClose:a,onUse:t,notify:r}){let[d,h]=j(Ms),[u,v]=j(null),[w,b]=j(!1),[f,m]=j("");async function k(c){if(c.mode!=="passphrase"&&!c.lowercase&&!c.uppercase&&!c.digits&&!c.symbols){m(e("gen.needClass"));return}b(!0),m("");try{let S=P(await H("generatePassword",{mode:c.mode,length:c.length,lowercase:c.lowercase,uppercase:c.uppercase,digits:c.digits,symbols:c.symbols,excludeAmbiguous:c.excludeAmbiguous,words:c.words,separator:c.separator,capitalize:c.capitalize,includeNumber:c.includeNumber}));v(S)}catch(S){m(e("gen.error",{message:I(e,S)}))}finally{b(!1)}}Qe(()=>{k(Ms)},[]);function g(c,S){h(se=>({...se,[c]:S})),v(null),m("")}async function C(){!u||!u.value||(typeof t=="function"&&t(u.value),a())}return s.createElement(na,{title:e("gen.title"),onClose:a,tt:e,footer:s.createElement(s.Fragment,null,s.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:a},e("common.close")),s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!u||!u.value,onClick:()=>{Ia(u.value).then(c=>r(e(c?"gen.copied":"common.copyFailed")))}},s.createElement(N,{name:"copy",size:14})," ",e("common.copy")),typeof t=="function"?s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:!u||!u.value,onClick:()=>{C()}},e("gen.use")):null,s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:w,onClick:()=>{k(d)}},e("gen.regenerate")))},s.createElement("div",{className:"dsh-kdbx-tabs",role:"tablist"},s.createElement("button",{type:"button",role:"tab","aria-selected":d.mode==="password",className:`dsh-kdbx-tab${d.mode==="password"?" dsh-kdbx-tab-active":""}`,onClick:()=>g("mode","password")},e("gen.modePassword")),s.createElement("button",{type:"button",role:"tab","aria-selected":d.mode==="passphrase",className:`dsh-kdbx-tab${d.mode==="passphrase"?" dsh-kdbx-tab-active":""}`,onClick:()=>g("mode","passphrase")},e("gen.modePassphrase"))),f?s.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},f):null,s.createElement("div",{className:"dsh-kdbx-generator-result","aria-live":"polite"},s.createElement("div",{className:"dsh-kdbx-field-label"},e("gen.result")),s.createElement("div",{className:"dsh-kdbx-generator-value"},w?s.createElement(Ce,{label:e("common.loading")}):u?.value||"\u2014"),u?.entropyBits?s.createElement("div",{className:"dsh-kdbx-muted"},e("gen.entropy",{bits:u.entropyBits})):null),d.mode==="password"?s.createElement(s.Fragment,null,s.createElement(ee,{label:e("gen.length")},s.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"4",max:"256",value:d.length,onChange:c=>g("length",Number(c.target.value))})),s.createElement("div",{className:"dsh-kdbx-check-grid"},s.createElement(ra,{label:e("gen.lowercase"),checked:d.lowercase,onChange:c=>g("lowercase",c)}),s.createElement(ra,{label:e("gen.uppercase"),checked:d.uppercase,onChange:c=>g("uppercase",c)}),s.createElement(ra,{label:e("gen.digits"),checked:d.digits,onChange:c=>g("digits",c)}),s.createElement(ra,{label:e("gen.symbols"),checked:d.symbols,onChange:c=>g("symbols",c)}),s.createElement(ra,{label:e("gen.excludeAmbiguous"),checked:d.excludeAmbiguous,onChange:c=>g("excludeAmbiguous",c)})),s.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{k(d)}},e("gen.generate"))):s.createElement(s.Fragment,null,s.createElement("div",{className:"dsh-kdbx-form-grid"},s.createElement(ee,{label:e("gen.words")},s.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"2",max:"20",value:d.words,onChange:c=>g("words",Number(c.target.value))})),s.createElement(ee,{label:e("gen.separator")},s.createElement("input",{className:"dsh-kdbx-input",maxLength:8,value:d.separator,onChange:c=>g("separator",c.target.value)}))),s.createElement("div",{className:"dsh-kdbx-check-grid"},s.createElement(ra,{label:e("gen.capitalize"),checked:d.capitalize,onChange:c=>g("capitalize",c)}),s.createElement(ra,{label:e("gen.includeNumber"),checked:d.includeNumber,onChange:c=>g("includeNumber",c)})),s.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>{k(d)}},e("gen.generate"))))}function es(e){let a=String(e||"").toLowerCase();return a.includes("argon2id")?"argon2id":a.includes("argon2d")?"argon2d":"aes"}var Rt=new Set(["cleanup","setVersion","setKdf","merge","mergeUploaded"]);function Is({tt:e,config:a,onConfigChange:t,notify:r,onClose:d}){let[h,u]=j(String(a?.autoLockMinutes??15)),[v,w]=j(!1),[b,f]=j("");Qe(()=>{u(String(a?.autoLockMinutes??15))},[a?.autoLockMinutes]);async function m(){let k=Number(h);if(!Number.isInteger(k)||k<0||k>1440){f(e("settings.autoLockInvalid"));return}w(!0),f("");try{let g=P(await H("updateSettings",{autoLockMinutes:k}));g&&g.config&&t?.(g.config),Ss(k),r?.(e("settings.autoLockSaved")),d?.()}catch(g){f(I(e,g))}finally{w(!1)}}return s.createElement(na,{title:e("settings.pluginTitle"),onClose:d,tt:e,footer:s.createElement(s.Fragment,null,s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:v,onClick:d},e("common.close")),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:v,onClick:()=>{m()}},v?s.createElement(Ce,{label:e("common.saving")}):e("common.save")))},b?s.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},b):null,s.createElement("section",{className:"dsh-kdbx-settings-section"},s.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.general")),s.createElement(ee,{label:e("settings.autoLock")},s.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"1440",step:"1",value:h,onChange:k=>{u(k.target.value),b&&f("")},style:{maxWidth:160}})),s.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.autoLockHint"))))}function js({tt:e,vault:a,config:t,onQueueDownload:r,onClose:d,onChanged:h,onReloaded:u,notify:v,onError:w}){let[b,f]=j(a),[m,k]=j(!1),[g,C]=j(""),[c,S]=j(null),[se,y]=j(""),[L,W]=j(""),[Y,T]=j(null),[V,R]=j(null),[O,xe]=j(!1),[ce,Fe]=j(!1),[de,Be]=j(!1),[E,A]=j(b.version?.major||4),[J,Re]=j(es(b.kdf?.algorithm)),[X,Ee]=j(null),[$,De]=j(""),[ye,te]=j(null),ue=va(null),me=va(null),pe=Ha(a.id),Oe=$a(),ne=!!b.managed;Qe(()=>{A(b.version?.major||4),Re(es(b.kdf?.algorithm))},[b.version?.major,b.kdf?.algorithm]),Qe(()=>{c&&(ue.current?.scrollIntoView?.({block:"nearest"}),me.current?.focus?.())},[c]);async function Te(){try{if(O){if(ne)return;let x=String(pe?.fileName||b.fileName||"vault.kdbx").replace(/\.kdbx$/i,"")||"vault",U=await ms({suggestedName:`${x}.key`,description:e("local.keyFileDescription")});U&&R(U)}else{let x=await sa({description:e("local.keyFileDescription")});if(!x)return;if(x.file.size>1024*1024){C(e("errors.keyfile"));return}T(x)}}catch(x){C(I(e,x))}}async function Ye(){try{let x=await sa({description:e("local.mergeDescription"),extensions:[".kdbx"]});x&&Ee(x)}catch(x){C(I(e,x))}}async function ge(){try{let x=await sa({description:e("local.keyFileDescription")});if(!x)return;if(x.file.size>1024*1024){C(e("errors.keyfile"));return}te(x)}catch(x){C(I(e,x))}}function Me(x){xe(x),T(null),x||R(null)}async function Z(){let x=P(await H("info",{vault:a.id}));return f(x),h(x),x}async function le(x,U,{save:ie=!1,successKey:Pe,messageParams:ve={},refresh:Ie=!0,reloadView:oe=!1}={}){k(!0),C(""),S(null);try{return await H(x,{vault:a.id,...U}),ie?await Ne(a.id):Rt.has(x)&&await Ra(a.id),Ie&&await Z(),v(e(Pe,ve)),oe&&u?.(),!0}catch(_){return C(I(e,_)),w(_),!1}finally{k(!1)}}async function Ue(){if(de&&se){C(e("settings.passwordConflict"));return}if(se!==L){C(e("settings.passwordMismatch"));return}if(!se&&!de&&!Y&&!ce&&!O){C(e("settings.needChange"));return}k(!0),C("");try{let x=!O&&Y?await qe(Y.file):void 0,U=await H("changeCredentials",{vault:a.id,newPassword:de?"":se||void 0,keyFileBase64:x,generateKeyFile:O,removeKeyFile:ce}),ie=P(U);if(await Ra(a.id),ne)zs(ie.path||a.path,ie.keyFile?.path||null);else if(ie.generatedKeyFile){let Pe=!1;if(V?.handle)try{await za(V.handle,ie.generatedKeyFile.dataBase64),Pe=!0}catch{Pe=!1}Pe||r?.({fileName:ie.generatedKeyFile.fileName,dataBase64:ie.generatedKeyFile.dataBase64,message:e("download.keyFileHint",{name:ie.generatedKeyFile.fileName})})}await Z(),y(""),W(""),T(null),R(null),xe(!1),Fe(!1),Be(!1),v(e("settings.credentialsSuccess"))}catch(x){C(I(e,x)),w(x)}finally{k(!1)}}async function ae(){k(!0),C(""),S(null);try{await H("forgetCredential",{vault:a.id}),await Z(),v(e("settings.forgetSuccess"))}catch(x){C(I(e,x)),w(x)}finally{k(!1)}}async function Xe(){k(!0),C(""),S(null);try{if(!(b.temporary||pe?await Ea(a.id,{force:!0}):P(await H("reload",{vault:a.id,force:!0}))))return;await Z(),u?.(),v(e("settings.reloadSuccess"))}catch(x){C(I(e,x)),w(x)}finally{k(!1)}}async function Ae(){if(!X){C(e("settings.mergePathRequired"));return}let x=Number(t&&t.maxUploadBytes)||0;if(x&&X.file.size>x){C(e("errors.uploadTooLarge",{limit:ba(x)}));return}k(!0),C(""),S(null);try{let U=await qe(X.file),ie=ye?await qe(ye.file):void 0;await H("mergeUploaded",{vault:a.id,fileName:X.fileName,dataBase64:U,password:$||void 0,keyFileBase64:ie}),await Ra(a.id),await Z(),v(e("settings.mergeSuccess")),De(""),te(null),Ee(null),u?.()}catch(U){C(I(e,U)),w(U)}finally{k(!1)}}let fe=cs(e,b.kdf),i=b.version?.major===3,z=!!(b.recycleBinEnabled&&b.recycleBinId);return s.createElement(na,{title:e("settings.title"),onClose:d,tt:e,wide:!0,footer:s.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:d},e("settings.close"))},g?s.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},g):null,c?s.createElement("div",{ref:ue,className:"dsh-kdbx-warning-block",role:"alertdialog","aria-label":e("common.confirmTitle")},s.createElement("div",null,s.createElement(N,{name:"warning",size:16})," ",c.message),s.createElement("div",{className:"dsh-kdbx-warning-actions"},s.createElement("button",{ref:me,type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>S(null)},e("common.cancel")),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:m,onClick:()=>{c.run()}},c.confirmLabel))):null,s.createElement("section",{className:"dsh-kdbx-settings-section"},s.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.overview")),s.createElement("div",{className:"dsh-kdbx-kv"},s.createElement("div",null,s.createElement("span",null,e("settings.name")),s.createElement("strong",null,b.name||e("entry.untitled"))),s.createElement("div",null,s.createElement("span",null,e("settings.path")),s.createElement("code",{title:b.temporary?b.fileName:b.path},b.temporary?e("settings.temporaryCopy"):b.path)),b.keyFile?s.createElement("div",null,s.createElement("span",null,e("settings.keyFile")),s.createElement("code",{title:b.keyFile.path},b.keyFile.path)):null,pe?s.createElement("div",null,s.createElement("span",null,e("settings.localFile")),s.createElement("strong",null,`${pe.fileName} \xB7 ${pe.handle?e("settings.localFileHandle"):e("settings.localFilePending")}`)):null,s.createElement("div",null,s.createElement("span",null,e("settings.format")),s.createElement("strong",null,b.format)),s.createElement("div",null,s.createElement("span",null,e("settings.kdf")),s.createElement("strong",null,fe)),s.createElement("div",null,s.createElement("span",null,e("settings.cipher")),s.createElement("strong",null,b.cipher)),s.createElement("div",null,s.createElement("span",null,e("settings.entries")),s.createElement("strong",null,b.entryCount)),s.createElement("div",null,s.createElement("span",null,e("settings.groups")),s.createElement("strong",null,b.groupCount)),s.createElement("div",null,s.createElement("span",null,e("settings.savedCredential")),s.createElement("strong",null,b.savedCredential?e("settings.savedYes"):e("settings.savedNo")))),s.createElement("div",{className:"dsh-kdbx-field-hint"},Ta(e,t))),s.createElement("section",{className:"dsh-kdbx-settings-section"},s.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.credentials")),s.createElement("div",{className:"dsh-kdbx-form-grid"},s.createElement(ee,{label:e("settings.newPassword")},s.createElement("input",{className:"dsh-kdbx-input",type:"password",value:se,autoComplete:"new-password",onChange:x=>y(x.target.value)})),s.createElement(ee,{label:e("settings.confirmPassword")},s.createElement("input",{className:"dsh-kdbx-input",type:"password",value:L,autoComplete:"new-password",onChange:x=>W(x.target.value)}))),s.createElement("div",{className:"dsh-kdbx-check-grid"},s.createElement("label",{className:"dsh-kdbx-check"},s.createElement("input",{type:"checkbox",checked:de,onChange:x=>Be(x.target.checked)}),s.createElement("span",null,e("settings.removePassword"))),s.createElement("label",{className:"dsh-kdbx-check"},s.createElement("input",{type:"checkbox",checked:ce,onChange:x=>Fe(x.target.checked)}),s.createElement("span",null,e("settings.removeKeyFile")))),O?ne?s.createElement("div",{className:"dsh-kdbx-field"},s.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),s.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):Oe?s.createElement(ca,{tt:e,label:e("panel.keyFileTarget"),value:V?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Te()},onClear:V?()=>R(null):void 0,chooseLabel:e("panel.chooseKeyFileTarget"),hint:V?void 0:e("panel.keyFileSaveHint"),disabled:m}):s.createElement("div",{className:"dsh-kdbx-field"},s.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),s.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHint"))):s.createElement(ca,{tt:e,label:e("settings.newKeyFile"),value:Y?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Te()},onClear:Y?()=>T(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:m}),s.createElement("div",{className:"dsh-kdbx-check-grid"},s.createElement("label",{className:"dsh-kdbx-check"},s.createElement("input",{type:"checkbox",checked:O,onChange:x=>Me(x.target.checked)}),s.createElement("span",null,e("settings.generateKeyFile")))),s.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.credentialsHint")),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:m,onClick:()=>{Ue()}},m?s.createElement(Ce,{label:e("common.saving")}):e("settings.applyCredentials"))),s.createElement("section",{className:"dsh-kdbx-settings-section"},s.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.formatKdf")),s.createElement("div",{className:"dsh-kdbx-form-grid"},s.createElement(ee,{label:e("settings.version")},s.createElement("select",{className:"dsh-kdbx-input",value:E,onChange:x=>A(Number(x.target.value))},s.createElement("option",{value:4},"KDBX 4"),s.createElement("option",{value:3},"KDBX 3"))),s.createElement(ee,{label:e("settings.kdfSelect"),hint:i?e("settings.kdfUnavailable3"):void 0},s.createElement("select",{className:"dsh-kdbx-input",value:i?"aes":J,disabled:i,onChange:x=>Re(x.target.value)},s.createElement("option",{value:"argon2id"},"Argon2id"),s.createElement("option",{value:"argon2d"},"Argon2d"),s.createElement("option",{value:"aes"},"AES-KDF")))),s.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.formatHint")),s.createElement("div",{className:"dsh-kdbx-button-row"},s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||E===(b.version?.major||4),onClick:()=>{le("setVersion",{version:E},{successKey:"settings.versionSuccess"})}},e("settings.applyVersion")),s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||i||J===es(b.kdf?.algorithm),onClick:()=>{le("setKdf",{kdf:J},{successKey:"settings.kdfSuccess"})}},e("settings.applyKdf")))),s.createElement("section",{className:"dsh-kdbx-settings-section"},s.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.maintenance")),s.createElement("div",{className:"dsh-kdbx-muted"},e("settings.cleanupHint")),s.createElement("div",{className:"dsh-kdbx-button-row"},s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>S({message:e("settings.confirmCleanup"),confirmLabel:e("settings.confirm"),run:()=>le("cleanup",{},{successKey:"settings.cleanupSuccess"})})},e("settings.cleanup")),z?s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:m,onClick:()=>S({message:e("settings.confirmEmpty"),confirmLabel:e("settings.confirm"),run:()=>le("emptyRecycleBin",{},{save:!0,successKey:"settings.emptySuccess",reloadView:!0})})},e("settings.emptyRecycle")):s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>{le("createRecycleBin",{},{save:!0,successKey:"settings.createRecycleSuccess"})}},e("settings.createRecycle"))),s.createElement("div",{className:"dsh-kdbx-muted"},e("settings.reloadHint")),s.createElement("div",{className:"dsh-kdbx-button-row"},s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,onClick:()=>S({message:e("settings.confirmReload"),confirmLabel:e("settings.confirm"),run:()=>Xe()})},s.createElement(N,{name:"refresh",size:14})," ",e("settings.reload"))),s.createElement("div",{className:"dsh-kdbx-muted"},e("settings.forgetCredentialHint")),s.createElement("div",{className:"dsh-kdbx-button-row"},s.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m||!b.savedCredential,onClick:()=>S({message:e("settings.confirmForget"),confirmLabel:e("settings.confirm"),run:()=>ae()})},e("settings.forgetCredential")))),s.createElement("section",{className:"dsh-kdbx-settings-section"},s.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.merge")),s.createElement("div",{className:"dsh-kdbx-muted"},e("settings.mergeHint")),s.createElement(ca,{tt:e,label:e("settings.mergePath"),value:X?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Ye()},onClear:X?()=>Ee(null):void 0,chooseLabel:e("settings.mergePath"),disabled:m}),s.createElement("div",{className:"dsh-kdbx-form-grid"},s.createElement(ee,{label:e("settings.mergePassword")},s.createElement("input",{className:"dsh-kdbx-input",type:"password",value:$,onChange:x=>De(x.target.value),autoComplete:"off"})),s.createElement(ca,{tt:e,label:e("settings.mergeKeyFile"),value:ye?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{ge()},onClear:ye?()=>te(null):void 0,chooseLabel:e("panel.chooseKeyFile"),disabled:m})),s.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:m,onClick:()=>{Ae()}},e("settings.mergeButton"))))}var Gs={"panel.title":"\u5BC6\u7801\u5E93","panel.subtitle":"\u672C\u5730 KeePass KDBX \u6570\u636E\u5E93","panel.unlockTitle":"\u89E3\u9501\u5BC6\u7801\u5E93","panel.unlockSubtitle":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u6253\u5F00 KDBX \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host\uFF0C\u9ED8\u8BA4\u4EC5\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.recent":"\u6700\u8FD1\u4F7F\u7528","panel.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u4F7F\u7528\u7684\u5BC6\u7801\u5E93","panel.openVaults":"\u5DF2\u89E3\u9501\u7684\u5BC6\u7801\u5E93","panel.useVault":"\u5207\u6362","panel.tabUnlock":"\u89E3\u9501","panel.tabCreate":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.newVaultAction":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"\u8BF7\u5148\u9009\u62E9 KDBX \u6587\u4EF6","panel.passwordPlaceholder":"\u8F93\u5165\u4E3B\u5BC6\u7801","panel.keyFilePlaceholder":"\u5BC6\u94A5\u6587\u4EF6\u8DEF\u5F84\uFF08\u53EF\u9009\uFF09","panel.remember":"\u8BB0\u4F4F\u4E3B\u5BC6\u7801\uFF08\u4F9B\u4EE3\u7406\u5DE5\u5177\u89E3\u9501\uFF09","panel.rememberHint":"\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u5B57\u8282\u4F1A\u5199\u5165\u672C\u673A DSH \u51ED\u636E\u5E93\uFF0C\u4EE5\u4FBF\u4EE3\u7406\u5DE5\u5177\u514D\u5BC6\u89E3\u9501\u6B64\u6587\u4EF6\uFF1B\u4E0D\u52FE\u9009\u5219\u53EA\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.keyFileHint":"\u53EF\u9009\uFF1B\u53EF\u540C\u65F6\u4F7F\u7528\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u3002","panel.keyFileHintHost":"\u53EF\u9009\uFF1B\u6240\u9009\u5BC6\u94A5\u6587\u4EF6\u4F1A\u4E00\u5E76\u4FDD\u5B58\u5230 DSH Host\uFF0C\u53EF\u4E0E\u4E3B\u5BC6\u7801\u540C\u65F6\u4F7F\u7528\u3002","panel.unlock":"\u89E3\u9501","panel.unlocking":"\u6B63\u5728\u89E3\u9501\u2026","panel.creating":"\u6B63\u5728\u521B\u5EFA\u2026","panel.createTitle":"\u65B0\u5EFA KDBX \u5BC6\u7801\u5E93","panel.createName":"\u6570\u636E\u5E93\u540D\u79F0","panel.createNamePlaceholder":"\u6211\u7684\u5BC6\u7801\u5E93","panel.createPassword":"\u4E3B\u5BC6\u7801","panel.createConfirm":"\u786E\u8BA4\u4E3B\u5BC6\u7801","panel.mismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","panel.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","panel.generateKeyFileHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.keyFileRequired":"\u52FE\u9009\u751F\u6210\u5BC6\u94A5\u6587\u4EF6\u65F6\u5FC5\u987B\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.overwrite":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u6587\u4EF6","panel.overwriteKeyFile":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u5BC6\u94A5\u6587\u4EF6","panel.create":"\u521B\u5EFA\u5E76\u89E3\u9501","panel.strongPassword":"\u81F3\u5C11\u586B\u5199\u4E3B\u5BC6\u7801\uFF0C\u6216\u914D\u7F6E\u4E00\u4E2A\u5BC6\u94A5\u6587\u4EF6","panel.securityNote":"\u4FDD\u5B58\u91C7\u7528\u539F\u5B50\u5199\u5165\uFF0C\u6587\u4EF6\u6743\u9650\u4E3A 600\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.noVault":"\u8FD8\u672A\u89E3\u9501\u4EFB\u4F55\u5BC6\u7801\u5E93","panel.back":"\u8FD4\u56DE","panel.refreshStatus":"\u5237\u65B0\u72B6\u6001","panel.credentialsUnavailable":"\u5F53\u524D profile \u6CA1\u6709\u53EF\u7528\u7684 DSH \u51ED\u636E\u5E93\uFF0C\u56E0\u6B64\u65E0\u6CD5\u8BB0\u4F4F\u4E3B\u5BC6\u7801\u3002","panel.openExisting":"\u6253\u5F00","common.cancel":"\u53D6\u6D88","common.confirm":"\u786E\u8BA4","common.save":"\u4FDD\u5B58","common.saving":"\u4FDD\u5B58\u4E2D\u2026","common.saved":"\u5DF2\u4FDD\u5B58","common.delete":"\u5220\u9664","common.close":"\u5173\u95ED","common.copy":"\u590D\u5236","common.copied":"\u5DF2\u590D\u5236","common.use":"\u4F7F\u7528","common.generate":"\u751F\u6210","common.regenerate":"\u91CD\u65B0\u751F\u6210","common.loading":"\u52A0\u8F7D\u4E2D\u2026","common.retry":"\u91CD\u8BD5","common.back":"\u8FD4\u56DE","common.open":"\u6253\u5F00","common.optional":"\u53EF\u9009","common.name":"\u540D\u79F0","common.path":"\u8DEF\u5F84","common.password":"\u4E3B\u5BC6\u7801","common.error":"\u51FA\u9519\u4E86","common.dismiss":"\u77E5\u9053\u4E86","common.remove":"\u79FB\u9664","common.add":"\u6DFB\u52A0","common.confirmTitle":"\u8BF7\u786E\u8BA4","common.discard":"\u653E\u5F03\u4FEE\u6539","errors.invalidCredentials":"\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u4E0D\u6B63\u786E\u3002","errors.locked":"\u5BC6\u7801\u5E93\u5DF2\u9501\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u89E3\u9501\u3002","errors.fileExists":"\u76EE\u6807\u6587\u4EF6\u5DF2\u5B58\u5728\u3002","errors.fileChanged":"\u6587\u4EF6\u5728\u89E3\u9501\u540E\u88AB\u5916\u90E8\u4FEE\u6539\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\uFF0C\u6216\u5F3A\u5236\u4FDD\u5B58\u8986\u76D6\u5B83\u3002","errors.fileNotFound":"\u627E\u4E0D\u5230\u6587\u4EF6\u3002","errors.notKdbx":"\u9009\u4E2D\u7684\u6587\u4EF6\u4E0D\u662F KDBX \u6570\u636E\u5E93\u3002","errors.unsupported":"\u8BE5 KDBX \u7248\u672C\u6216\u529F\u80FD\u4E0D\u53D7\u652F\u6301\u3002","errors.corrupt":"\u6587\u4EF6\u5DF2\u635F\u574F\uFF0C\u6216\u65E0\u6CD5\u89E3\u5BC6\u3002","errors.keyfile":"\u5BC6\u94A5\u6587\u4EF6\u65E0\u6548\u3002","errors.tooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E86\u5927\u5C0F\u9650\u5236\u3002","errors.pathNotAllowed":"\u8DEF\u5F84\u4E0D\u5728\u63D2\u4EF6\u5141\u8BB8\u7684\u76EE\u5F55\u8303\u56F4\u5185\u3002","errors.noCredentials":"\u9700\u8981\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u3002","errors.rawPasswordDisabled":"\u5DE5\u5177\u4E0D\u80FD\u76F4\u63A5\u63A5\u6536\u4E3B\u5BC6\u7801\u3002\u8BF7\u5148\u5728\u5BC6\u7801\u5E93\u9762\u677F\u89E3\u9501\uFF0C\u6216\u8BBE\u7F6E passwordEnv\u3002","errors.revealDisabled":"\u4EE3\u7406\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9\u7684\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.mutationsDisabled":"\u4EE3\u7406\u4FEE\u6539\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.notFound":"\u627E\u4E0D\u5230\u5BF9\u5E94\u6761\u76EE\u6216\u5206\u7EC4\u3002","errors.totp":"\u65E0\u6CD5\u751F\u6210 TOTP\uFF1A{message}","errors.generic":"\u64CD\u4F5C\u5931\u8D25\uFF1A{message}","toolbar.save":"\u4FDD\u5B58","toolbar.saving":"\u4FDD\u5B58\u4E2D\u2026","toolbar.lock":"\u9501\u5B9A","autolock.label":"\u81EA\u52A8\u9501\u5B9A","autolock.off":"\u81EA\u52A8\u9501\u5B9A\u5DF2\u5173\u95ED","autolock.paused":"\u81EA\u52A8\u9501\u5B9A\u5DF2\u6682\u505C","autolock.locking":"\u6B63\u5728\u9501\u5B9A\u2026","autolock.lockNow":"\u7ACB\u5373\u9501\u5B9A","autolock.aria":"\u7A7A\u95F2\u81EA\u52A8\u9501\u5B9A\u5012\u8BA1\u65F6","toolbar.settings":"\u6570\u636E\u5E93\u8BBE\u7F6E","toolbar.generator":"\u751F\u6210\u5BC6\u7801","toolbar.newEntry":"\u65B0\u5EFA\u6761\u76EE","toolbar.newGroup":"\u65B0\u5EFA\u5206\u7EC4","toolbar.search":"\u641C\u7D22\u6807\u9898\u3001\u7528\u6237\u540D\u3001URL\u3001\u5907\u6CE8\u3001\u6807\u7B7E\u2026","toolbar.allEntries":"\u6240\u6709\u6761\u76EE","toolbar.unsaved":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.entryCount":"{count} \u4E2A\u6761\u76EE","toolbar.filtered":"\u663E\u793A {shown} / {total} \u4E2A\u6761\u76EE","toolbar.searchInGroup":"\u5728\u201C{group}\u201D\u4E2D\u641C\u7D22\u2026","toolbar.forceSave":"\u5F3A\u5236\u4FDD\u5B58","toolbar.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","toolbar.refresh":"\u5237\u65B0","toolbar.back":"\u8FD4\u56DE","toolbar.savedToast":"\u6570\u636E\u5E93\u5DF2\u4FDD\u5B58","toolbar.lockedToast":"\u5DF2\u9501\u5B9A","tree.all":"\u6240\u6709\u6761\u76EE","tree.recycle":"\u56DE\u6536\u7AD9","tree.expand":"\u5C55\u5F00","tree.collapse":"\u6536\u8D77","tree.groups":"\u5206\u7EC4","tree.loading":"\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026","tree.selectGroup":"\u9009\u62E9\u5206\u7EC4","tree.root":"\u6839\u5206\u7EC4","list.empty":"\u6CA1\u6709\u6761\u76EE","list.emptySearch":"\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE","list.emptyHint":"\u70B9\u51FB\u201C\u65B0\u5EFA\u6761\u76EE\u201D\u5F00\u59CB","list.expired":"\u5DF2\u8FC7\u671F","list.totp":"TOTP","list.attachment":"{count} \u4E2A\u9644\u4EF6","list.newTitle":"\u65B0\u6761\u76EE","list.loading":"\u6B63\u5728\u8BFB\u53D6\u6761\u76EE\u2026","list.noSelection":"\u9009\u62E9\u4E00\u4E2A\u6761\u76EE","list.noSelectionHint":"\u4ECE\u5DE6\u4FA7\u5217\u8868\u9009\u62E9\u6761\u76EE\uFF0C\u6216\u65B0\u5EFA\u4E00\u4E2A\u3002","list.groupHint":"\u9009\u62E9\u4E00\u4E2A\u5206\u7EC4\u67E5\u770B\u6216\u7F16\u8F91\u5B83\u3002","entry.untitled":"\u672A\u547D\u540D","entry.title":"\u6807\u9898","entry.username":"\u7528\u6237\u540D","entry.password":"\u5BC6\u7801","entry.url":"\u7F51\u5740","entry.notes":"\u5907\u6CE8","entry.tags":"\u6807\u7B7E","entry.tagsPlaceholder":"\u7528\u9017\u53F7\u5206\u9694","entry.group":"\u5206\u7EC4","entry.customFields":"\u81EA\u5B9A\u4E49\u5B57\u6BB5","entry.addField":"\u6DFB\u52A0\u5B57\u6BB5","entry.fieldName":"\u5B57\u6BB5\u540D","entry.fieldValue":"\u5B57\u6BB5\u503C","entry.fieldProtected":"\u53D7\u4FDD\u62A4","entry.fieldNameRequired":"\u81EA\u5B9A\u4E49\u5B57\u6BB5\u9700\u8981\u540D\u79F0","entry.duplicateField":"\u5B57\u6BB5\u540D\u91CD\u590D\uFF1A{name}","entry.standardField":"\u4E0D\u80FD\u4F7F\u7528\u6807\u51C6\u5B57\u6BB5\u540D\uFF1A{name}","entry.expires":"\u5230\u671F","entry.expiryTime":"\u5230\u671F\u65F6\u95F4","entry.expiryRequired":"\u52FE\u9009\u5230\u671F\u540E\u9700\u8981\u8BBE\u7F6E\u65F6\u95F4","entry.advanced":"\u9AD8\u7EA7","entry.overrideUrl":"URL \u8986\u76D6","entry.icon":"\u6807\u51C6\u56FE\u6807\u7F16\u53F7","entry.iconInvalid":"\u56FE\u6807\u7F16\u53F7\u5FC5\u987B\u662F 0 \u5230 68 \u7684\u6574\u6570","entry.fgColor":"\u524D\u666F\u8272","entry.bgColor":"\u80CC\u666F\u8272","entry.colorPlaceholder":"#rrggbb","entry.attachments":"\u9644\u4EF6","entry.addAttachment":"\u6DFB\u52A0\u9644\u4EF6","entry.uploading":"\u6B63\u5728\u6DFB\u52A0\u2026","entry.attachmentExisting":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\uFF0C\u4E0A\u4F20\u4F1A\u8986\u76D6\u5B83\u3002","entry.noAttachments":"\u6CA1\u6709\u9644\u4EF6","entry.download":"\u4E0B\u8F7D","entry.deleteAttachment":"\u5220\u9664\u9644\u4EF6","entry.deleteAttachmentConfirm":"\u8981\u4ECE\u8BE5\u6761\u76EE\u79FB\u9664\u9644\u4EF6\u201C{name}\u201D\u5417\uFF1F","entry.history":"\u5386\u53F2\u7248\u672C","entry.historyEmpty":"\u6CA1\u6709\u5386\u53F2\u7248\u672C","entry.historyLoad":"\u67E5\u770B\u5386\u53F2","entry.restoreHistory":"\u6062\u590D","entry.restoreHistoryConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.historyTime":"\u65F6\u95F4","entry.save":"\u4FDD\u5B58\u6761\u76EE","entry.saving":"\u4FDD\u5B58\u4E2D\u2026","entry.delete":"\u5220\u9664\u6761\u76EE","entry.addAction":"\u65B0\u589E","entry.removeAction":"\u79FB\u9664","entry.deletePermanently":"\u6C38\u4E45\u5220\u9664","entry.deleteConfirm":"\u5C06\u201C{title}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F","entry.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restore":"\u4ECE\u56DE\u6536\u7AD9\u6062\u590D","entry.saveSuccess":"\u6761\u76EE\u5DF2\u4FDD\u5B58","entry.deleteSuccess":"\u6761\u76EE\u5DF2\u5220\u9664","entry.restoreSuccess":"\u6761\u76EE\u5DF2\u6062\u590D","entry.copyPassword":"\u590D\u5236\u5BC6\u7801","entry.showPassword":"\u663E\u793A\u5BC6\u7801","entry.hidePassword":"\u9690\u85CF\u5BC6\u7801","entry.generate":"\u751F\u6210","entry.openUrl":"\u6253\u5F00\u7F51\u5740","entry.mobileBack":"\u8FD4\u56DE\u5217\u8868","entry.modified":"\u4FEE\u6539\u65F6\u95F4\uFF1A{time}","entry.markedProtected":"\u53D7\u4FDD\u62A4\u5B57\u6BB5\u9ED8\u8BA4\u4EE5\u5BC6\u7801\u5F62\u5F0F\u663E\u793A\u3002","entry.restoreHistorySuccess":"\u5DF2\u6062\u590D\u5386\u53F2\u7248\u672C","entry.attachmentAdded":"\u9644\u4EF6\u5DF2\u6DFB\u52A0","entry.attachmentRemoved":"\u9644\u4EF6\u5DF2\u79FB\u9664","entry.historyLoadError":"\u5386\u53F2\u52A0\u8F7D\u5931\u8D25\uFF1A{message}","entry.unsavedSwitchTitle":"\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","entry.unsavedSwitch":"\u5F53\u524D\u7F16\u8F91\u5668\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u7EE7\u7EED\u5C06\u4E22\u5F03\u8FD9\u4E9B\u4FEE\u6539\u3002\u7EE7\u7EED\u5417\uFF1F","totp.title":"\u4E00\u6B21\u6027\u5BC6\u7801","totp.remaining":"{seconds} \u79D2\u540E\u5237\u65B0","totp.copy":"\u590D\u5236\u9A8C\u8BC1\u7801","totp.error":"\u65E0\u6CD5\u751F\u6210\u9A8C\u8BC1\u7801\uFF1A{message}","group.title":"\u5206\u7EC4","group.root":"\u6839\u5206\u7EC4","group.recycle":"\u56DE\u6536\u7AD9","group.notes":"\u5907\u6CE8","group.tags":"\u6807\u7B7E","group.parent":"\u4E0A\u7EA7\u5206\u7EC4","group.entries":"\u6761\u76EE","group.groups":"\u5B50\u5206\u7EC4","group.save":"\u4FDD\u5B58\u5206\u7EC4","group.delete":"\u5220\u9664\u5206\u7EC4","group.deleteConfirm":"\u5C06\u5206\u7EC4\u201C{name}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F\u5176\u4E2D\u7684\u6761\u76EE\u4E5F\u4F1A\u4E00\u8D77\u79FB\u52A8\u3002","group.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\uFF1F","group.deletePermanently":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4","group.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","group.emptyRecycleConfirm":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","group.restore":"\u6062\u590D\u5206\u7EC4","group.restoreSuccess":"\u5206\u7EC4\u5DF2\u6062\u590D","group.saveSuccess":"\u5206\u7EC4\u5DF2\u4FDD\u5B58","group.deleteSuccess":"\u5206\u7EC4\u5DF2\u5220\u9664","group.emptySuccess":"\u5DF2\u6E05\u7A7A {entries} \u4E2A\u6761\u76EE\u3001{groups} \u4E2A\u5206\u7EC4","group.rootCannotDelete":"\u6839\u5206\u7EC4\u4E0D\u80FD\u5220\u9664","group.recycleCannotDelete":"\u56DE\u6536\u7AD9\u4E0D\u80FD\u5220\u9664\uFF0C\u53EA\u80FD\u6E05\u7A7A","group.directEntries":"\u76F4\u63A5\u6761\u76EE\uFF1A{count}","group.totalEntries":"\u5168\u90E8\u6761\u76EE\uFF1A{count}","group.nameRequired":"\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A","settings.title":"\u6570\u636E\u5E93\u8BBE\u7F6E","settings.pluginTitle":"\u63D2\u4EF6\u8BBE\u7F6E","settings.general":"\u901A\u7528","settings.autoLock":"\u7A7A\u95F2\u81EA\u52A8\u9501\u5B9A\uFF08\u5206\u949F\uFF09","settings.autoLockHint":"\u8BBE\u4E3A 0 \u5173\u95ED\u81EA\u52A8\u9501\u5B9A\uFF1B\u7A7A\u95F2\u8D85\u65F6\u540E\u4F1A\u9501\u5B9A\u5BC6\u7801\u5E93\uFF0C\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\u65F6\u5148\u5C1D\u8BD5\u4FDD\u5B58\u3002","settings.autoLockInvalid":"\u8BF7\u8F93\u5165 0 \u5230 1440 \u4E4B\u95F4\u7684\u6574\u6570\u5206\u949F","settings.autoLockSaved":"\u81EA\u52A8\u9501\u5B9A\u65F6\u95F4\u5DF2\u66F4\u65B0","settings.overview":"\u6982\u89C8","settings.name":"\u540D\u79F0","settings.path":"\u8DEF\u5F84","settings.keyFile":"\u5BC6\u94A5\u6587\u4EF6","settings.format":"\u683C\u5F0F","settings.kdf":"\u5BC6\u94A5\u6D3E\u751F","settings.cipher":"\u52A0\u5BC6\u7B97\u6CD5","settings.entries":"\u6761\u76EE","settings.groups":"\u5206\u7EC4","settings.savedCredential":"\u4EE3\u7406\u51ED\u636E","settings.savedYes":"\u5DF2\u4FDD\u5B58","settings.savedNo":"\u672A\u4FDD\u5B58","settings.credentials":"\u4FEE\u6539\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6","settings.newPassword":"\u65B0\u4E3B\u5BC6\u7801","settings.confirmPassword":"\u786E\u8BA4\u65B0\u4E3B\u5BC6\u7801","settings.passwordMismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","settings.newKeyFile":"\u65B0\u5BC6\u94A5\u6587\u4EF6","settings.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","settings.removeKeyFile":"\u4E0D\u518D\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6","settings.removePassword":"\u79FB\u9664\u4E3B\u5BC6\u7801\uFF08\u4EC5\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6\uFF09","settings.passwordConflict":"\u4E0D\u80FD\u540C\u65F6\u8BBE\u7F6E\u65B0\u4E3B\u5BC6\u7801\u548C\u79FB\u9664\u4E3B\u5BC6\u7801","settings.invalidColor":"\u989C\u8272\u5FC5\u987B\u662F #RRGGBB \u683C\u5F0F","settings.applyCredentials":"\u66F4\u65B0\u5E76\u4FDD\u5B58","settings.credentialsHint":"\u7559\u7A7A\u201C\u65B0\u4E3B\u5BC6\u7801\u201D\u5219\u4FDD\u6301\u5F53\u524D\u5BC6\u7801\uFF1B\u66F4\u6539\u4F1A\u7ACB\u5373\u5199\u56DE\u6587\u4EF6\u3002\u5DF2\u8BB0\u4F4F\u7684\u4EE3\u7406\u51ED\u636E\u4F1A\u540C\u6B65\u66F4\u65B0\uFF1B\u82E5\u7F3A\u5C11\u65B0\u56E0\u5B50\u5219\u4F1A\u88AB\u79FB\u9664\uFF0C\u9700\u91CD\u65B0\u89E3\u9501\u5E76\u52FE\u9009\u8BB0\u4F4F\u3002","settings.needChange":"\u586B\u5199\u65B0\u5BC6\u7801\u3001\u65B0\u5BC6\u94A5\u6587\u4EF6\uFF0C\u6216\u52FE\u9009\u79FB\u9664\u5BC6\u94A5\u6587\u4EF6","settings.credentialsSuccess":"\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6\u5DF2\u66F4\u65B0","settings.formatKdf":"\u6587\u4EF6\u683C\u5F0F\u548C KDF","settings.version":"\u7248\u672C","settings.kdfSelect":"\u5BC6\u94A5\u6D3E\u751F","settings.applyVersion":"\u8BBE\u7F6E\u7248\u672C","settings.applyKdf":"\u8BBE\u7F6E KDF","settings.formatHint":"\u66F4\u6539\u683C\u5F0F / KDF \u4F1A\u7ACB\u5373\u4FDD\u5B58\u5E76\u91CD\u65B0\u52A0\u5BC6\u6587\u4EF6\u3002KDBX 3 \u53EA\u652F\u6301 AES-KDF\u3002","settings.versionSuccess":"\u7248\u672C\u5DF2\u66F4\u65B0","settings.kdfSuccess":"KDF \u5DF2\u66F4\u65B0","settings.maintenance":"\u7EF4\u62A4","settings.cleanup":"\u6E05\u7406\u672A\u4F7F\u7528\u7684\u6570\u636E","settings.cleanupHint":"\u6309\u5386\u53F2\u89C4\u5219\u4FEE\u526A\u5386\u53F2\u7248\u672C\uFF0C\u5E76\u79FB\u9664\u672A\u4F7F\u7528\u7684\u9644\u4EF6\u548C\u81EA\u5B9A\u4E49\u56FE\u6807\u3002","settings.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","settings.createRecycle":"\u521B\u5EFA\u56DE\u6536\u7AD9","settings.forgetCredential":"\u5220\u9664\u5DF2\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.forgetCredentialHint":"\u5220\u9664\u540E\uFF0C\u4EE3\u7406\u5DE5\u5177\u9700\u8981\u4E3B\u5BC6\u7801\u3001passwordEnv\uFF0C\u6216\u5148\u5728\u9762\u677F\u89E3\u9501\u3002","settings.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.reloadHint":"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u5185\u5B58\u4FEE\u6539\uFF0C\u91CD\u65B0\u8BFB\u53D6\u5F53\u524D\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","settings.merge":"\u5408\u5E76\u53E6\u4E00\u4E2A\u5BC6\u7801\u5E93","settings.mergePath":"\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6","settings.mergePassword":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u4E3B\u5BC6\u7801","settings.mergeKeyFile":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u5BC6\u94A5\u6587\u4EF6","settings.mergeButton":"\u5408\u5E76\u5E76\u4FDD\u5B58","settings.mergeHint":"\u4ECE\u5F53\u524D\u8BBE\u5907\u9009\u62E9\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6\uFF1B\u4E24\u4E2A\u6570\u636E\u5E93\u5FC5\u987B\u6765\u81EA\u540C\u4E00\u6839 UUID\uFF0C\u5408\u5E76\u4F1A\u6309 KeePass \u89C4\u5219\u5904\u7406\u65B0\u589E\u3001\u4FEE\u6539\u548C\u5220\u9664\u3002","settings.mergeSuccess":"\u5DF2\u5408\u5E76\u5E76\u4FDD\u5B58","settings.cleanupSuccess":"\u5DF2\u6E05\u7406\u5E76\u4FDD\u5B58","settings.forgetSuccess":"\u5DF2\u5220\u9664\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.reloadSuccess":"\u5DF2\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.confirmCleanup":"\u786E\u8BA4\u6E05\u7406\u5386\u53F2\u3001\u672A\u4F7F\u7528\u9644\u4EF6\u548C\u56FE\u6807\uFF1F","settings.confirmEmpty":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","settings.confirmForget":"\u4ECE DSH \u51ED\u636E\u5E93\u5220\u9664\u8FD9\u4E2A\u5BC6\u7801\u5E93\u7684\u4E3B\u5BC6\u7801\uFF1F","settings.confirmReload":"\u653E\u5F03\u5185\u5B58\u4E2D\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5E76\u4ECE\u78C1\u76D8\u91CD\u65B0\u8F7D\u5165\uFF1F","settings.confirm":"\u786E\u8BA4","settings.warning":"\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","settings.kdfUnavailable3":"KDBX 3 \u4F7F\u7528 AES-KDF","settings.mergePathRequired":"\u8BF7\u5148\u9009\u62E9\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} \u8F6E \xB7 \u5E76\u884C {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} \u8F6E","settings.emptySuccess":"\u56DE\u6536\u7AD9\u5DF2\u6E05\u7A7A","settings.createRecycleSuccess":"\u5DF2\u521B\u5EFA\u56DE\u6536\u7AD9","settings.noRecycle":"\u8FD9\u4E2A\u6570\u636E\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9","settings.close":"\u5173\u95ED","gen.title":"\u5BC6\u7801\u751F\u6210\u5668","gen.modePassword":"\u968F\u673A\u5BC6\u7801","gen.modePassphrase":"\u53E3\u4EE4\u77ED\u8BED","gen.length":"\u957F\u5EA6","gen.lowercase":"\u5C0F\u5199\u5B57\u6BCD","gen.uppercase":"\u5927\u5199\u5B57\u6BCD","gen.digits":"\u6570\u5B57","gen.symbols":"\u7B26\u53F7","gen.excludeAmbiguous":"\u6392\u9664\u6613\u6DF7\u6DC6\u5B57\u7B26\uFF08Il1O0o\uFF09","gen.words":"\u5355\u8BCD\u6570\u91CF","gen.separator":"\u5206\u9694\u7B26","gen.capitalize":"\u9996\u5B57\u6BCD\u5927\u5199","gen.includeNumber":"\u968F\u673A\u52A0\u5165\u4E00\u4E2A\u6570\u5B57","gen.generate":"\u751F\u6210","gen.result":"\u751F\u6210\u7ED3\u679C","gen.entropy":"\u7EA6 {bits} \u4F4D\u71B5","gen.use":"\u7528\u4E8E\u5F53\u524D\u6761\u76EE","gen.error":"\u751F\u6210\u5931\u8D25\uFF1A{message}","gen.needClass":"\u81F3\u5C11\u9009\u62E9\u4E00\u79CD\u5B57\u7B26\u7C7B\u578B","gen.regenerate":"\u91CD\u65B0\u751F\u6210","gen.copied":"\u5DF2\u590D\u5236\u751F\u6210\u7ED3\u679C","modal.close":"\u5173\u95ED","modal.unsavedWarn":"\u5173\u95ED\u6B64\u5BF9\u8BDD\u6846\u4E0D\u4F1A\u4E22\u5931\u5DF2\u7ECF\u4FDD\u5B58\u5230\u6587\u4EF6\u7684\u5185\u5BB9\u3002","common.on":"\u5F00\u542F","common.off":"\u5173\u95ED","common.copyFailed":"\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u672C\u3002","common.replace":"\u66FF\u6362","panel.agentAccessSummary":"\u4EE3\u7406\u5DE5\u5177\uFF1A\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9 {reveal}\uFF0C\u4FEE\u6539\u5BC6\u7801\u5E93 {mutations}\uFF0C\u76F4\u63A5\u4F20\u5165\u4E3B\u5BC6\u7801 {passwordArgs}\u3002\u88AB\u8BFB\u53D6\u7684\u503C\u548C\u9644\u4EF6\u5185\u5BB9\u4F1A\u8FDB\u5165\u5DE5\u5177\u7ED3\u679C\u548C\u4F1A\u8BDD\u65E5\u5FD7\u3002","panel.agentToolsDisabled":"\u4EE3\u7406\u5DE5\u5177\u5DF2\u5728\u63D2\u4EF6\u914D\u7F6E\u4E2D\u5173\u95ED\u3002","toolbar.vaults":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","toolbar.unsavedBanner":"\u6709\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF1B\u4FDD\u5B58\u6216\u653E\u5F03\u524D\u4E0D\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002","toolbar.newEntryHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u6761\u76EE","toolbar.newGroupHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u5206\u7EC4","entry.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","group.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restoreHistoryUnsavedConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u672A\u4FDD\u5B58\u7684\u5F53\u524D\u7F16\u8F91\u4F1A\u88AB\u4E22\u5F03\uFF0C\u5DF2\u4FDD\u5B58\u7684\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.replaceAttachmentTitle":"\u66FF\u6362\u9644\u4EF6","entry.replaceAttachmentConfirm":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\u201C{name}\u201D\uFF0C\u4E0A\u4F20\u4F1A\u66FF\u6362\u5B83\u3002\u7EE7\u7EED\u5417\uFF1F","entry.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u65B0\u6761\u76EE","group.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u5206\u7EC4\u201C{name}\u201D","group.edit":"\u7F16\u8F91\u5206\u7EC4","settings.agentAccess":"\u4EE3\u7406\u8BBF\u95EE","common.change":"\u66F4\u6362","panel.kdbxFile":"KDBX \u6587\u4EF6","panel.openKdbxFile":"\u6253\u5F00 KDBX \u6587\u4EF6","panel.saveLocation":"\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseSaveLocation":"\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.keyFileChoice":"\u5BC6\u94A5\u6587\u4EF6\uFF08\u53EF\u9009\uFF09","panel.chooseKeyFile":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6","panel.keyFileTarget":"\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseKeyFileTarget":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","file.fileName":"\u6587\u4EF6\u540D","file.fileNameRequired":"\u8BF7\u8F93\u5165\u6587\u4EF6\u540D","file.home":"\u4E3B\u76EE\u5F55","file.up":"\u4E0A\u4E00\u7EA7","file.showAll":"\u663E\u793A\u6240\u6709\u6587\u4EF6","file.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u5939\u2026","file.loadError":"\u65E0\u6CD5\u8BFB\u53D6\u6587\u4EF6\u5939\uFF1A{message}","file.empty":"\u6B64\u6587\u4EF6\u5939\u4E2D\u6CA1\u6709\u53EF\u663E\u793A\u7684\u9879","file.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D\u4E00\u90E8\u5206","panel.openFileHint":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\u3002","panel.saveFileHint":"\u521B\u5EFA\u540E\u53EF\u5C06\u65B0\u6570\u636E\u5E93\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.openFileHintDevice":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\uFF1B\u6587\u4EF6\u4F1A\u4E0A\u4F20\u5230 DSH Host \u7684\u4E34\u65F6\u5DE5\u4F5C\u526F\u672C\uFF0C\u4FDD\u5B58\u65F6\u5199\u56DE\u6B64\u8BBE\u5907\u6216\u63D0\u793A\u4E0B\u8F7D\u3002","panel.saveFileHintDevice":"\u521B\u5EFA\u540E\u53EF\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4FDD\u5B58 .kdbx \u6587\u4EF6\uFF1B\u79FB\u52A8\u7AEF\u4F1A\u5728\u521B\u5EFA\u540E\u63D0\u793A\u4E0B\u8F7D\u5230\u8BBE\u5907\u3002","panel.deviceSaveHint":"\u5C06\u4E0B\u8F7D {name} \u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u521B\u5EFA\u540E\u4E5F\u53EF\u4EE5\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D\u3002","panel.keyFileSaveHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.browserSession":"\u6D4F\u89C8\u5668\u4E34\u65F6\u4F1A\u8BDD","panel.securityNoteDevice":"KDBX \u5B57\u8282\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host \u7684\u79C1\u6709\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u6D4F\u89C8\u5668\u672C\u5730\u6587\u4EF6\u6216\u4E0B\u8F7D\u540E\u624D\u7B97\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteHost":"\u8BE5\u5BC6\u7801\u5E93\u4FDD\u5B58\u5728 DSH Host\uFF0C\u4FDD\u5B58\u4F1A\u76F4\u63A5\u5199\u56DE Host \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteNew":"\u65B0\u5BC6\u7801\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u76F4\u63A5\u4FDD\u5B58\u5728 DSH Host \u7684\u6301\u4E45\u5316\u76EE\u5F55\uFF0C\u65E0\u9700\u5199\u56DE\u6216\u4E0B\u8F7D\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","local.deviceFile":"\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","local.kdbxDescription":"KDBX \u6570\u636E\u5E93","local.keyFileDescription":"\u5BC6\u94A5\u6587\u4EF6","local.mergeDescription":"\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","local.pending":"\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveToDevice":"\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savingToDevice":"\u6B63\u5728\u4FDD\u5B58\u5230\u8BBE\u5907\u2026","toolbar.deviceSavedToast":"\u5DF2\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savedHostOnlyToast":"\u5DF2\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveTempTitle":"\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u8BBE\u5907\u8BF7\u4F7F\u7528\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D","toolbar.downloadCopy":"\u4E0B\u8F7D\u526F\u672C","toolbar.downloadedToast":"\u5DF2\u4E0B\u8F7D\u526F\u672C\uFF1A{name}","toolbar.unsavedToDevice":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1B\u5F53\u524D\u53EA\u4FDD\u5B58\u5728\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4E2D\u3002","toolbar.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","toolbar.browserCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","toolbar.lockUnsavedToDeviceConfirm":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u9501\u5B9A\u540E\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4F1A\u88AB\u5220\u9664\uFF0C\u672A\u4E0B\u8F7D\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002\u4ECD\u8981\u9501\u5B9A\u5417\uFF1F","toolbar.lockUnsavedToDeviceLabel":"\u4ECD\u7136\u9501\u5B9A","settings.localFile":"\u672C\u673A\u6587\u4EF6","settings.localFileHandle":"\u53EF\u5199\u56DE\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","settings.localFilePending":"\u4EC5\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","settings.temporaryCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","download.title":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.save":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.close":"\u7A0D\u540E","download.vaultHint":"\u65B0\u6570\u636E\u5E93 {name} \u5C1A\u672A\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002\u8BF7\u4FDD\u5B58\uFF0C\u5426\u5219\u9501\u5B9A\u6216\u79BB\u5F00\u540E\u4F1A\u4E22\u5931\u3002","download.keyFileHint":"\u65B0\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6 {name} \u9700\u8981\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u4E22\u5931\u540E\u5C06\u65E0\u6CD5\u89E3\u5BC6\u5BC6\u7801\u5E93\u3002","download.savedToast":"\u5DF2\u5F00\u59CB\u4E0B\u8F7D {name}","download.failed":"\u65E0\u6CD5\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1A{message}","errors.tooManyVaults":"\u540C\u65F6\u6253\u5F00\u7684\u5BC6\u7801\u5E93\u8FC7\u591A\uFF0C\u8BF7\u5148\u9501\u5B9A\u4E00\u4E2A\u3002","errors.vaultDirty":"\u5BC6\u7801\u5E93\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539\u3002","errors.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","errors.localWritePermission":"\u6CA1\u6709\u5199\u5165\u8BE5\u6587\u4EF6\u7684\u6743\u9650\u3002\u8BF7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u4F7F\u7528\u201C\u4E0B\u8F7D\u526F\u672C\u201D\u3002","errors.localPickerFailed":"\u65E0\u6CD5\u6253\u5F00\u6587\u4EF6\u9009\u62E9\u5668\uFF1A{message}","errors.localReadFailed":"\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6587\u4EF6\uFF1A{message}","errors.uploadTooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E0A\u4F20\u5927\u5C0F\u9650\u5236\uFF08{limit}\uFF09\u3002","recent.title":"\u6700\u8FD1\u4F7F\u7528\u7684\u6570\u636E\u5E93","recent.clear":"\u6E05\u9664","recent.clearConfirm":"\u6E05\u7A7A\u6700\u8FD1\u4F7F\u7528\u8BB0\u5F55\uFF1F\u8FD9\u4E0D\u4F1A\u5220\u9664\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","recent.lastOpened":"\u4E0A\u6B21\u6253\u5F00 {time}","recent.pickAgain":"\u9700\u91CD\u65B0\u9009\u62E9\u6587\u4EF6","recent.remove":"\u4ECE\u6700\u8FD1\u5217\u8868\u79FB\u9664","recent.hint":"\u6700\u8FD1\u8BB0\u5F55\u53EA\u4FDD\u5B58\u6570\u636E\u5E93\u540D\u79F0\u3001\u6587\u4EF6\u540D\u548C\u6253\u5F00\u65F6\u95F4\uFF1B\u6D4F\u89C8\u5668\u652F\u6301\u65F6\u4F1A\u8BB0\u4F4F\u6587\u4EF6\u53E5\u67C4\u4EE5\u4FBF\u76F4\u63A5\u6253\u5F00\uFF0C\u5426\u5219\u70B9\u51FB\u540E\u4F1A\u8981\u6C42\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u3002","switcher.title":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","switcher.current":"\u5F53\u524D","switcher.unlocked":"\u5DF2\u89E3\u9501","switcher.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u6253\u5F00\u8FC7\u7684\u6570\u636E\u5E93","switcher.openOther":"\u6253\u5F00\u5176\u4ED6\u6587\u4EF6\u2026","switcher.loading":"\u6B63\u5728\u8BFB\u53D6\u6700\u8FD1\u8BB0\u5F55\u2026","panel.saveFileHintHost":"\u65B0\u6570\u636E\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684 {dir} \u76EE\u5F55\uFF0C\u65E0\u9700\u4E0B\u8F7D\u3002","panel.keyFileSaveHintHost":"\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684\u540C\u4E00\u76EE\u5F55\u3002","recent.hostVault":"Host \u6587\u4EF6","files.title":"\u672C\u5730 Workspaces","files.refresh":"\u5237\u65B0","files.discover":"\u53D1\u73B0\u6587\u4EF6","files.refreshTitle":"\u91CD\u65B0\u8BFB\u53D6 {root} \u4E0B\u7684 KDBX \u6587\u4EF6","files.upload":"\u4E0A\u4F20\u6587\u4EF6","files.uploading":"\u4E0A\u4F20\u4E2D\u2026","files.uploaded":"\u5DF2\u4E0A\u4F20 {name}","files.remove":"\u4ECE\u5217\u8868\u79FB\u9664","files.moreActions":"\u66F4\u591A\u64CD\u4F5C","files.deleteFile":"\u79FB\u9664\u6587\u4EF6","files.deleteTitle":"\u79FB\u9664\u6587\u4EF6","files.deleteConfirm":"\u5C06\u6C38\u4E45\u5220\u9664\u6587\u4EF6 {name}\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","files.deleted":"\u5DF2\u79FB\u9664\u6587\u4EF6 {name}","files.removeShort":"\u79FB\u9664","files.removeCurrentTitle":"\u4ECE\u5217\u8868\u79FB\u9664\u5F53\u524D\u6587\u4EF6\uFF08\u4E0D\u5220\u9664\u78C1\u76D8\u6587\u4EF6\uFF09","files.restore":"\u6062\u590D\u5DF2\u79FB\u9664\uFF08{count}\uFF09","files.empty":"\u6CA1\u6709\u627E\u5230 .kdbx \u6587\u4EF6","files.allHidden":"\u6240\u6709\u6587\u4EF6\u90FD\u5DF2\u4ECE\u5217\u8868\u79FB\u9664","files.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026","files.selectPlaceholder":"\u9009\u62E9 KDBX \u6587\u4EF6","files.unlocked":"\u5DF2\u89E3\u9501","files.recent":"\u6700\u8FD1","files.device":"\u8BBE\u5907\u6587\u4EF6","files.plugin":"\u63D2\u4EF6\u76EE\u5F55","files.chooseHint":"\u8BF7\u4ECE\u4E0A\u65B9\u4E0B\u62C9\u9009\u62E9 KDBX \u6587\u4EF6\uFF0C\u6216\u5728\u53F3\u4FA7\u4E0A\u4F20 .kdbx \u6587\u4EF6\u3002","files.current":"\u5F53\u524D"},Vs={"panel.title":"KDBX","panel.subtitle":"Local KeePass KDBX databases","panel.unlockTitle":"Unlock a vault","panel.unlockSubtitle":"Open a KDBX file from the device running this browser; the master password goes only to this Host and stays in memory by default.","panel.recent":"Recent","panel.noRecent":"No recent vaults yet","panel.openVaults":"Unlocked vaults","panel.useVault":"Switch","panel.tabUnlock":"Unlock","panel.tabCreate":"New vault","panel.newVaultAction":"Create a new KDBX vault","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"Choose a KDBX file first","panel.passwordPlaceholder":"Enter master password","panel.keyFilePlaceholder":"Key file path (optional)","panel.remember":"Remember password for agent tools","panel.rememberHint":"Stores the master password and key-file bytes in the local DSH credential store so agent tools can unlock this file; otherwise they stay only in memory.","panel.keyFileHint":"Optional; password and key file can be used together.","panel.keyFileHintHost":"Optional; the selected key file is also stored on the DSH Host and can be used with a password.","panel.unlock":"Unlock","panel.unlocking":"Unlocking\u2026","panel.creating":"Creating\u2026","panel.createTitle":"Create a new KDBX vault","panel.createName":"Database name","panel.createNamePlaceholder":"My vault","panel.createPassword":"Master password","panel.createConfirm":"Confirm master password","panel.mismatch":"The passwords do not match","panel.generateKeyFile":"Generate a new key file","panel.generateKeyFileHint":"Generates a random key file and later prompts you to save it to this device.","panel.keyFileRequired":"Choose a key file location when generating one","panel.overwrite":"Overwrite existing file","panel.overwriteKeyFile":"Overwrite existing key file","panel.create":"Create and unlock","panel.strongPassword":"Enter a master password or configure a key file","panel.securityNote":"Saves are atomic, the file mode is 600, and master passwords never enter logs.","panel.noVault":"No vault is unlocked","panel.back":"Back","panel.refreshStatus":"Refresh status","panel.credentialsUnavailable":"No DSH credential store is available in this profile, so the password cannot be remembered.","panel.openExisting":"Open","common.cancel":"Cancel","common.confirm":"Confirm","common.save":"Save","common.saving":"Saving\u2026","common.saved":"Saved","common.delete":"Delete","common.close":"Close","common.copy":"Copy","common.copied":"Copied","common.use":"Use","common.generate":"Generate","common.regenerate":"Regenerate","common.loading":"Loading\u2026","common.retry":"Retry","common.back":"Back","common.open":"Open","common.optional":"Optional","common.name":"Name","common.path":"Path","common.password":"Master password","common.error":"Something went wrong","common.dismiss":"Dismiss","common.remove":"Remove","common.add":"Add","common.confirmTitle":"Please confirm","common.discard":"Discard changes","errors.invalidCredentials":"The master password or key file is incorrect.","errors.locked":"The vault is locked. Unlock it again.","errors.fileExists":"The target file already exists.","errors.fileChanged":"The file changed on disk after unlocking. Reload it or force-save to overwrite it.","errors.fileNotFound":"The file was not found.","errors.notKdbx":"The selected file is not a KDBX database.","errors.unsupported":"This KDBX version or feature is not supported.","errors.corrupt":"The file is corrupt or cannot be decrypted.","errors.keyfile":"The key file is invalid.","errors.tooLarge":"The file exceeds the size limit.","errors.pathNotAllowed":"The path is outside the plugin allow-list.","errors.noCredentials":"A master password or key file is required.","errors.rawPasswordDisabled":"Tools cannot take a raw master password. Unlock in the vault panel or set passwordEnv.","errors.revealDisabled":"Agent reveal is disabled.","errors.mutationsDisabled":"Agent mutations are disabled.","errors.notFound":"The entry or group was not found.","errors.totp":"Could not generate TOTP: {message}","errors.generic":"Operation failed: {message}","toolbar.save":"Save","toolbar.saving":"Saving\u2026","toolbar.lock":"Lock","autolock.label":"Auto-lock","autolock.off":"Auto-lock off","autolock.paused":"Auto-lock paused","autolock.locking":"Locking\u2026","autolock.lockNow":"Lock now","autolock.aria":"Idle auto-lock countdown","toolbar.settings":"Database settings","toolbar.generator":"Password generator","toolbar.newEntry":"New entry","toolbar.newGroup":"New group","toolbar.search":"Search titles, usernames, URLs, notes, tags\u2026","toolbar.allEntries":"All entries","toolbar.unsaved":"Unsaved changes","toolbar.saved":"Saved","toolbar.entryCount":"{count} entries","toolbar.filtered":"Showing {shown} of {total} entries","toolbar.searchInGroup":"Search in {group}\u2026","toolbar.forceSave":"Force save","toolbar.reload":"Reload from device file","toolbar.refresh":"Refresh","toolbar.back":"Back","toolbar.savedToast":"Database saved","toolbar.lockedToast":"Locked","tree.all":"All entries","tree.recycle":"Recycle bin","tree.expand":"Expand","tree.collapse":"Collapse","tree.groups":"Groups","tree.loading":"Loading groups\u2026","tree.selectGroup":"Select group","tree.root":"Root group","list.empty":"No entries","list.emptySearch":"No matching entries","list.emptyHint":"Use \u201CNew entry\u201D to add one","list.expired":"Expired","list.totp":"TOTP","list.attachment":"{count} attachments","list.newTitle":"New entry","list.loading":"Loading entries\u2026","list.noSelection":"Select an entry","list.noSelectionHint":"Select an entry from the list or create a new one.","list.groupHint":"Select a group to view or edit it.","entry.untitled":"Untitled","entry.title":"Title","entry.username":"Username","entry.password":"Password","entry.url":"URL","entry.notes":"Notes","entry.tags":"Tags","entry.tagsPlaceholder":"Separate with commas","entry.group":"Group","entry.customFields":"Custom fields","entry.addField":"Add field","entry.fieldName":"Field name","entry.fieldValue":"Field value","entry.fieldProtected":"Protected","entry.fieldNameRequired":"Custom fields need a name","entry.duplicateField":"Duplicate field name: {name}","entry.standardField":"Cannot use a standard field name: {name}","entry.expires":"Expires","entry.expiryTime":"Expiry time","entry.expiryRequired":"Set an expiry time when expiry is enabled","entry.advanced":"Advanced","entry.overrideUrl":"URL override","entry.icon":"Standard icon number","entry.iconInvalid":"The icon number must be an integer between 0 and 68","entry.fgColor":"Foreground color","entry.bgColor":"Background color","entry.colorPlaceholder":"#rrggbb","entry.attachments":"Attachments","entry.addAttachment":"Add attachment","entry.uploading":"Adding\u2026","entry.attachmentExisting":"An attachment with this name exists and will be replaced.","entry.noAttachments":"No attachments","entry.download":"Download","entry.deleteAttachment":"Delete attachment","entry.deleteAttachmentConfirm":"Remove attachment \u201C{name}\u201D from this entry?","entry.history":"History","entry.historyEmpty":"No history yet","entry.historyLoad":"View history","entry.restoreHistory":"Restore","entry.restoreHistoryConfirm":"Restore the snapshot from {time}? The current state will be added to history.","entry.historyTime":"Time","entry.save":"Save entry","entry.saving":"Saving\u2026","entry.delete":"Delete entry","entry.addAction":"Add","entry.removeAction":"Remove","entry.deletePermanently":"Delete permanently","entry.deleteConfirm":"Move \u201C{title}\u201D to the recycle bin?","entry.deletePermanentConfirm":"Permanently delete \u201C{title}\u201D? This cannot be undone.","entry.restore":"Restore from recycle bin","entry.saveSuccess":"Entry saved","entry.deleteSuccess":"Entry deleted","entry.restoreSuccess":"Entry restored","entry.copyPassword":"Copy password","entry.showPassword":"Show password","entry.hidePassword":"Hide password","entry.generate":"Generate","entry.openUrl":"Open URL","entry.mobileBack":"Back to list","entry.modified":"Modified: {time}","entry.markedProtected":"Protected fields are shown as password inputs by default.","entry.restoreHistorySuccess":"History restored","entry.attachmentAdded":"Attachment added","entry.attachmentRemoved":"Attachment removed","entry.historyLoadError":"Could not load history: {message}","entry.unsavedSwitchTitle":"Unsaved changes","entry.unsavedSwitch":"The current editor has unsaved changes. Continuing will discard them. Continue?","totp.title":"One-time password","totp.remaining":"Refreshes in {seconds}s","totp.copy":"Copy code","totp.error":"Could not generate code: {message}","group.title":"Group","group.root":"Root group","group.recycle":"Recycle bin","group.notes":"Notes","group.tags":"Tags","group.parent":"Parent group","group.entries":"Entries","group.groups":"Subgroups","group.save":"Save group","group.delete":"Delete group","group.deleteConfirm":"Move group \u201C{name}\u201D to the recycle bin? Its entries move with it.","group.deletePermanentConfirm":"Permanently delete group \u201C{name}\u201D and its contents?","group.deletePermanently":"Delete group permanently","group.emptyRecycle":"Empty recycle bin","group.emptyRecycleConfirm":"Permanently delete everything in the recycle bin?","group.restore":"Restore group","group.restoreSuccess":"Group restored","group.saveSuccess":"Group saved","group.deleteSuccess":"Group deleted","group.emptySuccess":"Removed {entries} entries and {groups} groups","group.rootCannotDelete":"The root group cannot be deleted","group.recycleCannotDelete":"The recycle bin cannot be deleted; empty it instead","group.directEntries":"Direct entries: {count}","group.totalEntries":"All entries: {count}","group.nameRequired":"The group name is required","settings.title":"Database settings","settings.pluginTitle":"Plugin settings","settings.general":"General","settings.autoLock":"Auto-lock after idle (minutes)","settings.autoLockHint":"Set 0 to disable. Idle vaults lock automatically after this time; dirty vaults are saved first when possible.","settings.autoLockInvalid":"Enter a whole number of minutes from 0 to 1440","settings.autoLockSaved":"Auto-lock time updated","settings.overview":"Overview","settings.name":"Name","settings.path":"Path","settings.keyFile":"Key file","settings.format":"Format","settings.kdf":"Key derivation","settings.cipher":"Cipher","settings.entries":"Entries","settings.groups":"Groups","settings.savedCredential":"Agent credential","settings.savedYes":"Saved","settings.savedNo":"Not saved","settings.credentials":"Change master password / key file","settings.newPassword":"New master password","settings.confirmPassword":"Confirm new password","settings.passwordMismatch":"The passwords do not match","settings.newKeyFile":"New key file","settings.generateKeyFile":"Generate a new key file","settings.removeKeyFile":"Stop using the key file","settings.removePassword":"Remove master password (use key file only)","settings.passwordConflict":"Cannot set a new password and remove the password at the same time","settings.invalidColor":"Colors must be in #RRGGBB format","settings.applyCredentials":"Update and save","settings.credentialsHint":"Leave the new password blank to keep the current one. Changes are written immediately. A remembered agent credential is updated when the new factors are available, or removed otherwise; unlock with Remember to store it again.","settings.needChange":"Enter a new password, a key file, or remove the key file","settings.credentialsSuccess":"Credentials updated","settings.formatKdf":"File format and KDF","settings.version":"Version","settings.kdfSelect":"Key derivation","settings.applyVersion":"Set version","settings.applyKdf":"Set KDF","settings.formatHint":"Changing format or KDF saves and re-encrypts the file immediately. KDBX 3 supports AES-KDF only.","settings.versionSuccess":"Version updated","settings.kdfSuccess":"KDF updated","settings.maintenance":"Maintenance","settings.cleanup":"Clean unused data","settings.cleanupHint":"Trim history to the database rules and remove unused attachments and custom icons.","settings.emptyRecycle":"Empty recycle bin","settings.createRecycle":"Create recycle bin","settings.forgetCredential":"Forget saved agent credential","settings.forgetCredentialHint":"After removal, agent tools need a password, passwordEnv, or an unlock in the panel.","settings.reload":"Reload from device file","settings.reloadHint":"Discard unsaved in-memory changes and reread the KDBX file on this device.","settings.merge":"Merge another vault","settings.mergePath":"Other KDBX file","settings.mergePassword":"Other vault master password","settings.mergeKeyFile":"Other vault key file","settings.mergeButton":"Merge and save","settings.mergeHint":"Choose another KDBX file from this device. Both databases must share the same root UUID; merge handles additions, edits and deletions with KeePass rules.","settings.mergeSuccess":"Merged and saved","settings.cleanupSuccess":"Cleaned and saved","settings.forgetSuccess":"Saved agent credential removed","settings.reloadSuccess":"Reloaded from the device file","settings.confirmCleanup":"Clean history, unused attachments and icons?","settings.confirmEmpty":"Permanently delete everything in the recycle bin?","settings.confirmForget":"Delete this vault\u2019s master password from the DSH credential store?","settings.confirmReload":"Discard unsaved in-memory changes and reload from disk?","settings.confirm":"Confirm","settings.warning":"This cannot be undone.","settings.kdfUnavailable3":"KDBX 3 uses AES-KDF","settings.mergePathRequired":"Choose the KDBX file to merge first","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} passes \xB7 parallelism {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} rounds","settings.emptySuccess":"Recycle bin emptied","settings.createRecycleSuccess":"Recycle bin created","settings.noRecycle":"This database has no recycle bin enabled","settings.close":"Close","gen.title":"Password generator","gen.modePassword":"Random password","gen.modePassphrase":"Passphrase","gen.length":"Length","gen.lowercase":"Lowercase letters","gen.uppercase":"Uppercase letters","gen.digits":"Digits","gen.symbols":"Symbols","gen.excludeAmbiguous":"Exclude ambiguous characters (Il1O0o)","gen.words":"Word count","gen.separator":"Separator","gen.capitalize":"Capitalize words","gen.includeNumber":"Include a random number","gen.generate":"Generate","gen.result":"Generated value","gen.entropy":"About {bits} bits of entropy","gen.use":"Use in entry","gen.error":"Generation failed: {message}","gen.needClass":"Select at least one character class","gen.regenerate":"Regenerate","gen.copied":"Generated value copied","modal.close":"Close","modal.unsavedWarn":"Closing this dialog does not discard content already saved to the file.","common.on":"on","common.off":"off","common.copyFailed":"Copy failed; select the text manually.","common.replace":"Replace","panel.agentAccessSummary":"Agent tools: reveal protected content {reveal}, edit vault content {mutations}, raw password arguments {passwordArgs}. Revealed values and attachment contents enter tool results and session logs.","panel.agentToolsDisabled":"Agent tools are disabled in the plugin configuration.","toolbar.vaults":"Vaults & history","toolbar.unsavedBanner":"There are unsaved editor changes; auto-lock is paused until you save or discard them.","toolbar.newEntryHint":"Creates and saves a new entry immediately","toolbar.newGroupHint":"Creates and saves a new group immediately","entry.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete \u201C{title}\u201D? This cannot be undone.","group.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete group \u201C{name}\u201D and its contents? This cannot be undone.","entry.restoreHistoryUnsavedConfirm":"Restore the snapshot from {time}? Unsaved edits will be discarded, and the current saved state will be added to history.","entry.replaceAttachmentTitle":"Replace attachment","entry.replaceAttachmentConfirm":"An attachment named \u201C{name}\u201D already exists and will be replaced. Continue?","entry.createSuccess":"New entry created and saved","group.createSuccess":"Group \u201C{name}\u201D created and saved","group.edit":"Edit group","settings.agentAccess":"Agent access","common.change":"Change","panel.kdbxFile":"KDBX file","panel.openKdbxFile":"Open KDBX file","panel.saveLocation":"Save location","panel.chooseSaveLocation":"Choose save location","panel.keyFileChoice":"Key file (optional)","panel.chooseKeyFile":"Choose key file","panel.keyFileTarget":"Key file location","panel.chooseKeyFileTarget":"Choose key file location","file.fileName":"File name","file.fileNameRequired":"Enter a file name","file.home":"Home","file.up":"Up","file.showAll":"Show all files","file.loading":"Loading folder\u2026","file.loadError":"Could not read folder: {message}","file.empty":"Nothing to show in this folder","file.truncated":"The listing was truncated; only the first part is shown","panel.openFileHint":"Choose a .kdbx file from the device running this browser.","panel.saveFileHint":"Save the new database to this device after creating it.","panel.openFileHintDevice":"Pick a .kdbx file from the device running this browser. It is uploaded to a temporary Host work copy; saves write back to this device or prompt for a download.","panel.saveFileHintDevice":"After creation the .kdbx file can be saved in this browser; mobile devices are prompted to download it.","panel.deviceSaveHint":"Downloads {name} to this device; after creation you can also use \u201CSave to device\u201D.","panel.keyFileSaveHint":"A random key file is generated and you will be prompted to save it to this device.","panel.browserSession":"Browser session","panel.securityNoteDevice":"KDBX bytes go only to a private temporary copy on this DSH Host; nothing reaches your device until it is written back or downloaded. Master passwords never enter logs.","panel.securityNoteHost":"This vault is stored on the DSH Host, and saves write directly back to the Host file. Master passwords never enter logs.","panel.securityNoteNew":"New vaults and their key files are stored directly in the persistent DSH Host directory; no write-back or download is needed. Master passwords never enter logs.","local.deviceFile":"File on this device","local.kdbxDescription":"KDBX database","local.keyFileDescription":"Key file","local.mergeDescription":"KDBX file to merge","local.pending":"Not saved to device yet","toolbar.saveToDevice":"Save to device","toolbar.savingToDevice":"Saving to device\u2026","toolbar.deviceSavedToast":"Saved to device","toolbar.savedHostOnlyToast":"Saved to the temporary Host copy; not on your device yet","toolbar.saveTempTitle":"Saves to the temporary Host copy; use \u201CSave to device\u201D to update your file","toolbar.downloadCopy":"Download copy","toolbar.downloadedToast":"Downloaded copy: {name}","toolbar.unsavedToDevice":"Changes are not on your device yet; they exist only in the temporary Host copy.","toolbar.localWriteFailed":"Could not write the local file: {message}","toolbar.browserCopy":"temporary browser copy","toolbar.lockUnsavedToDeviceConfirm":"Changes have not been saved to your device. Locking deletes the temporary Host copy, so undownloaded changes are lost. Lock anyway?","toolbar.lockUnsavedToDeviceLabel":"Lock anyway","settings.localFile":"Local file","settings.localFileHandle":"Writable file on this device","settings.localFilePending":"Temporary Host copy only; not saved to device","settings.temporaryCopy":"Temporary browser copy","download.title":"Save to device","download.save":"Save to device","download.close":"Later","download.vaultHint":"The new database {name} is not on your device yet. Save it now or it will be lost when this vault locks or closes.","download.keyFileHint":"The new key file {name} must be saved to your device; without it the vault cannot be decrypted.","download.savedToast":"Download started for {name}","download.failed":"Could not save to device: {message}","errors.tooManyVaults":"Too many vaults are open at once; lock one first.","errors.vaultDirty":"The vault has unsaved changes.","errors.localWriteFailed":"Could not write the local file: {message}","errors.localWritePermission":"Permission to write that file was denied. Choose the file again or use \u201CDownload copy\u201D.","errors.localPickerFailed":"Could not open the file picker: {message}","errors.localReadFailed":"Could not read the selected file: {message}","errors.uploadTooLarge":"The file exceeds the upload limit ({limit}).","recent.title":"Recent databases","recent.clear":"Clear","recent.clearConfirm":"Clear recent databases? This does not delete any KDBX files on your device.","recent.lastOpened":"Last opened {time}","recent.pickAgain":"Choose file again","recent.remove":"Remove from recent databases","recent.hint":"Recent entries store only the database name, file name and open time. Browsers that support it remember the file handle for direct reopening; otherwise you will choose the file again after clicking.","switcher.title":"Vaults & history","switcher.current":"Current","switcher.unlocked":"Unlocked","switcher.noRecent":"No recent databases yet","switcher.openOther":"Open another file\u2026","switcher.loading":"Loading recent databases\u2026","panel.saveFileHintHost":"New databases and their key files are stored on the DSH Host in {dir}; no download is needed.","panel.keyFileSaveHintHost":"The generated key file is stored in the same DSH Host directory.","recent.hostVault":"Host file","files.title":"Local Workspaces","files.refresh":"Refresh","files.discover":"Discover files","files.refreshTitle":"Reload KDBX files under {root}","files.upload":"Upload file","files.uploading":"Uploading\u2026","files.uploaded":"Uploaded {name}","files.remove":"Remove from list","files.moreActions":"More actions","files.deleteFile":"Remove file","files.deleteTitle":"Remove file","files.deleteConfirm":"Permanently delete {name}? This cannot be undone.","files.deleted":"Removed {name}","files.removeShort":"Remove","files.removeCurrentTitle":"Remove the current file from the list (keeps the file on disk)","files.restore":"Restore removed ({count})","files.empty":"No .kdbx files found","files.allHidden":"All files are hidden from the list","files.loading":"Loading files\u2026","files.selectPlaceholder":"Select a KDBX file","files.unlocked":"Unlocked","files.recent":"Recent","files.device":"Device file","files.plugin":"Plugin folder","files.chooseHint":"Choose a KDBX file from the dropdown above, or upload a .kdbx file on the right.","files.current":"Current"};var Ba=`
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

@media (max-width: 1150px) {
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
.dsh-kdbx-panel .dsh-kdbx-file-row-menu {
  width: 24px; height: 30px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  padding: 0; border: 0; border-radius: 5px; background: transparent;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); cursor: pointer;
}
.dsh-kdbx-panel .dsh-kdbx-file-row-menu:hover,
.dsh-kdbx-panel .dsh-kdbx-file-row-menu[aria-expanded="true"] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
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
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit {
  width: 100%; min-height: 40px; margin-top: 4px; gap: 7px;
  border: 0; border-radius: 12px;
  background: var(--dsw-alias-button-primary-fill, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff);
  font-size: 13.5px; font-weight: 500; letter-spacing: 0;
  box-shadow: none; transform: none;
  transition: background .15s ease, color .15s ease;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit svg { opacity: 1; }
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  color: var(--dsw-alias-label-primary-foreground, #fff);
  filter: none; transform: none; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit:active:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, var(--dsh-kdbx-accent));
  filter: brightness(.96);
  transform: none; box-shadow: none;
}
.dsh-kdbx-panel .dsh-kdbx-unlock-form > .dsh-kdbx-unlock-submit:disabled {
  box-shadow: none; filter: none; transform: none; opacity: .55;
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
@media (max-width: 1150px) {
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
@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-globalbar {
    height: auto; min-height: 52px; padding: 6px 12px; flex-wrap: wrap;
  }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small { min-height: 32px; }
}

/* Mobile layout */
@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-globalbar {
    height: auto; min-height: 52px; padding: 8px 12px; gap: 4px 8px; flex-wrap: wrap;
  }
  .dsh-kdbx-panel .dsh-kdbx-global-actions {
    flex: 1 1 100%; justify-content: flex-start; flex-wrap: wrap;
    overflow: visible; gap: 4px 6px; padding-bottom: 0;
  }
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
  /* Files stay available as a horizontal strip; entries switch to detail. */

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
  .dsh-kdbx-panel .dsh-kdbx-file-row-menu { width: 32px; height: 36px; }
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
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row-menu { height: 38px; width: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-row { padding: 10px 8px; }
  .dsh-kdbx-panel .dsh-kdbx-list-actions .dsh-kdbx-btn { min-height: 34px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-footer .dsh-kdbx-btn { min-height: 38px; }
}

/* File/dropdown context menu */
.dsh-kdbx-panel .dsh-kdbx-menu-layer {
  position: fixed; inset: 0; z-index: 1100;
}
.dsh-kdbx-panel .dsh-kdbx-menu {
  position: fixed; z-index: 1; min-width: 184px; max-width: calc(100vw - 16px);
  display: flex; flex-direction: column; gap: 2px; padding: 5px; box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l1, var(--dsh-kdbx-border));
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1, #fff);
  box-shadow: 0 10px 28px rgba(0, 0, 0, .16), 0 2px 6px rgba(0, 0, 0, .08);
  color: var(--dsw-alias-label-primary);
  animation: dsh-kdbx-menu-in .12s ease-out;
}
@keyframes dsh-kdbx-menu-in {
  from { opacity: 0; transform: translateY(-3px); }
  to { opacity: 1; transform: translateY(0); }
}
.dsh-kdbx-panel .dsh-kdbx-menu-item {
  appearance: none; width: 100%; display: flex; align-items: center; gap: 8px;
  padding: 8px 10px; border: 0; border-radius: 7px; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 18px;
  text-align: left; white-space: nowrap; cursor: pointer;
  transition: background .12s ease, color .12s ease;
}
.dsh-kdbx-panel .dsh-kdbx-menu-item svg { flex: none; opacity: .78; }
.dsh-kdbx-panel .dsh-kdbx-menu-item:hover,
.dsh-kdbx-panel .dsh-kdbx-menu-item:focus-visible {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-interactive-bg-hover));
  outline: none;
}
.dsh-kdbx-panel .dsh-kdbx-menu-item[data-danger="true"] {
  color: var(--dsw-alias-state-error-primary);
}
.dsh-kdbx-panel .dsh-kdbx-menu-item[data-danger="true"]:hover,
.dsh-kdbx-panel .dsh-kdbx-menu-item[data-danger="true"]:focus-visible {
  background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent));
}

/* KDBX is a standalone mobile page: hide the DSH drawer sidebar opener and
   reclaim the reserved top band while this panel is mounted. */
body:has(.dsh-kdbx-shell) [data-sidebar-drawer="true"] [data-sidebar-opener] {
  display: none !important;
}
body:has(.dsh-kdbx-shell) [data-sidebar-drawer="true"] [data-global-panel] {
  padding-top: 0 !important;
}

/* Fluid phone/tablet refinements */
.dsh-kdbx-panel {
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.dsh-kdbx-panel .dsh-kdbx-shell,
.dsh-kdbx-panel .dsh-kdbx-app,
.dsh-kdbx-panel .dsh-kdbx-sidebar,
.dsh-kdbx-panel .dsh-kdbx-main,
.dsh-kdbx-panel .dsh-kdbx-detail,
.dsh-kdbx-panel .dsh-kdbx-detail-scroll,
.dsh-kdbx-panel .dsh-kdbx-modal-body { min-width: 0; }
.dsh-kdbx-panel .dsh-kdbx-shell { max-width: 100%; overflow-x: hidden; }
.dsh-kdbx-panel .dsh-kdbx-detail-scroll,
.dsh-kdbx-panel .dsh-kdbx-modal-body { overflow-wrap: anywhere; }
.dsh-kdbx-panel .dsh-kdbx-attachment-row,
.dsh-kdbx-panel .dsh-kdbx-history-row { flex-wrap: wrap; }
.dsh-kdbx-panel .dsh-kdbx-input,
.dsh-kdbx-panel .dsh-kdbx-search,
.dsh-kdbx-panel .dsh-kdbx-detail-scroll > * { min-width: 0; }

@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-globalbar { padding-top: calc(8px + env(safe-area-inset-top, 0px)); }
  .dsh-kdbx-panel .dsh-kdbx-filelist { -webkit-overflow-scrolling: touch; }
  .dsh-kdbx-panel .dsh-kdbx-list-scroll { -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
}
@media (max-width: 680px) {
  .dsh-kdbx-panel .dsh-kdbx-modal-layer { padding: 0; align-items: stretch; }
  .dsh-kdbx-panel .dsh-kdbx-modal,
  .dsh-kdbx-panel .dsh-kdbx-modal-wide {
    width: 100%; max-width: 100%; height: 100vh; height: 100dvh; max-height: 100dvh;
    border: 0; border-radius: 0;
  }
  .dsh-kdbx-panel .dsh-kdbx-modal-header {
    padding: calc(14px + env(safe-area-inset-top, 0px)) 16px 14px;
  }
  .dsh-kdbx-panel .dsh-kdbx-modal-body { flex: 1; min-height: 0; overflow-y: auto; padding: 16px; }
  .dsh-kdbx-panel .dsh-kdbx-modal-footer {
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));
  }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel .dsh-kdbx-custom-field {
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
  }
  .dsh-kdbx-panel .dsh-kdbx-custom-field > .dsh-kdbx-custom-name { flex: 1 1 100%; }
  .dsh-kdbx-panel .dsh-kdbx-custom-field > .dsh-kdbx-input:not(.dsh-kdbx-custom-name) {
    flex: 1 1 140px; min-width: 0;
  }
  .dsh-kdbx-panel .dsh-kdbx-custom-field > .dsh-kdbx-custom-protected { flex: 0 0 auto; }
  .dsh-kdbx-panel .dsh-kdbx-kv > div { grid-template-columns: minmax(0, 1fr); gap: 2px; padding: 8px 0; }
  .dsh-kdbx-panel .dsh-kdbx-detail-title { font-size: 16px; white-space: normal; overflow-wrap: anywhere; }
  .dsh-kdbx-panel .dsh-kdbx-totp-code { font-size: 24px; letter-spacing: 2px; }
  .dsh-kdbx-panel .dsh-kdbx-empty-hint { max-width: 100%; }
  .dsh-kdbx-panel .dsh-kdbx-banner > span { min-width: 0; }
}
@media (pointer: coarse) {
  .dsh-kdbx-panel .dsh-kdbx-btn { min-height: 40px; }
  .dsh-kdbx-panel .dsh-kdbx-btn-small { min-height: 38px; }
  .dsh-kdbx-panel .dsh-kdbx-icon-btn { width: 40px; height: 40px; }
  .dsh-kdbx-panel .dsh-kdbx-input,
  .dsh-kdbx-panel .dsh-kdbx-mobile-groups,
  .dsh-kdbx-panel .dsh-kdbx-search,
  .dsh-kdbx-panel select { min-height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-file-row { height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-file-row-menu { width: 40px; height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-entry-row { min-height: 54px; padding: 10px; }
  .dsh-kdbx-panel .dsh-kdbx-global-actions .dsh-kdbx-btn-small,
  .dsh-kdbx-panel .dsh-kdbx-mainbar-actions .dsh-kdbx-btn,
  .dsh-kdbx-panel .dsh-kdbx-list-actions .dsh-kdbx-btn { min-height: 40px; }
}

/* Idle auto-lock countdown bar */
.dsh-kdbx-panel .dsh-kdbx-autolockbar {
  flex: none; display: flex; align-items: center; gap: 12px;
  min-height: 38px; padding: 4px 16px;
  border-bottom: .5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)));
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.dsh-kdbx-panel .dsh-kdbx-autolock-info {
  display: flex; align-items: center; gap: 6px; flex: none;
  min-width: 0; white-space: nowrap;
}
.dsh-kdbx-panel .dsh-kdbx-autolock-info > svg { flex: none; opacity: .78; }
.dsh-kdbx-panel .dsh-kdbx-autolock-label { color: var(--dsw-alias-label-secondary); }
.dsh-kdbx-panel .dsh-kdbx-autolock-time {
  font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: .01em;
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-autolock-track {
  position: relative; flex: 1 1 80px; min-width: 56px; height: 4px;
  border-radius: 999px; overflow: hidden;
  background: color-mix(in srgb, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)) 55%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-autolock-fill {
  display: block; height: 100%; border-radius: inherit;
  background: var(--dsh-kdbx-accent);
  transition: width .95s linear, background-color .2s ease, opacity .2s ease;
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-urgent="true"] .dsh-kdbx-autolock-fill {
  background: var(--dsw-alias-state-warn-primary);
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-urgent="true"] .dsh-kdbx-autolock-time {
  color: var(--dsw-alias-state-warn-primary);
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-state="paused"] .dsh-kdbx-autolock-fill {
  opacity: .35;
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-state="off"] .dsh-kdbx-autolock-track,
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-state="off"] .dsh-kdbx-autolock-fill {
  opacity: .45;
}
.dsh-kdbx-panel .dsh-kdbx-autolockbar[data-state="locking"] .dsh-kdbx-autolock-fill {
  opacity: .3;
}
.dsh-kdbx-panel .dsh-kdbx-autolock-lock {
  flex: none; min-height: 30px; padding: 0 9px; border-radius: 8px;
  font-size: 12px; white-space: nowrap;
}
@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-autolockbar {
    padding: 6px 12px; gap: 10px;
  }
}
@media (max-width: 600px) {
  .dsh-kdbx-panel .dsh-kdbx-autolockbar {
    padding: 4px 12px; gap: 8px; min-height: 40px;
  }
}
@media (pointer: coarse) {
  .dsh-kdbx-panel .dsh-kdbx-autolock-lock { min-height: 40px; }
}
`;var{useCallback:He,useEffect:he,useMemo:xa,useRef:Se,useState:D}=n,Ma="dshKdbx";function as(e){let{unlocked:a,created:t,...r}=P(e);return r}function Et(){let[e,a]=D(()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 900px)").matches);return he(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let t=window.matchMedia("(max-width: 900px)"),r=()=>a(t.matches);return t.addEventListener?.("change",r),()=>t.removeEventListener?.("change",r)},[]),e}function At(e){let a=Math.max(0,Math.ceil(e/1e3)),t=Math.floor(a/3600),r=Math.floor(a%3600/60),d=a%60;return t>0?`${t}:${String(r).padStart(2,"0")}:${String(d).padStart(2,"0")}`:`${r}:${String(d).padStart(2,"0")}`}function wa(e){let a=String(e||""),t=Math.max(a.lastIndexOf("/"),a.lastIndexOf("\\"));return t>=0?a.slice(t+1):a}function Pt(e,a){return!a||!Array.isArray(e)?null:e.find(t=>t&&(a.hostPath?t.path===a.hostPath:t.fileName===a.fileName&&(t.name||"")===(a.name||"")))||null}async function Bt(e,a){let t=null,r=!1;if(e.handle){let d=await fs(e.handle);d?t={fileName:d.file.name||e.fileName,file:d.file,handle:d.handle,recentId:e.id}:(r=!0,await Hs(e.id).catch(()=>{}))}if(!t){let d=await sa({description:a("local.kdbxDescription"),extensions:[".kdbx"],writable:!0});if(!d)return{picked:null,handleCleared:r};t=d.fileName===e.fileName?{...d,recentId:e.id}:d}return{picked:t,handleCleared:r}}function Mt({tt:e,config:a,initialError:t,initialLocalFile:r,initialHostTarget:d,createMode:h=!1,onOpened:u}){let v=h?"create":"unlock",[w,b]=D(r||null),[f,m]=D(d||null),[k,g]=D(""),[C,c]=D(""),[S,se]=D(""),[y,L]=D(null),[W,Y]=D(!1),[T,V]=D(!1),[R,O]=D(t||""),[xe,ce]=D(!1),Fe=Se(null),de=a&&a.vaultDir||"~/.dsh/kdbx-vaults";he(()=>{t&&O(t)},[t]),he(()=>{r&&(b(r),m(null),L(null),Y(!1),g(""),c(""))},[r]),he(()=>{d&&(b(null),m(d),L(null),Y(!1),g(""),c(""))},[d]),he(()=>{(w||f)&&v==="unlock"&&Fe.current?.focus()},[w,f,v]);function Be($){Y($),$&&L(null)}function E(){return`${S.trim().replace(/\.kdbx$/i,"").replace(/[\\/:*?"<>|\0]/g,"").trim()||"vault"}.kdbx`}function A(){return`${E().replace(/\.kdbx$/i,"")||"vault"}.key`}async function J(){if(!xe){ce(!0),O("");try{let $=await sa({description:e("local.keyFileDescription")});if(!$)return;if($.file.size>1024*1024){O(e("errors.keyfile"));return}L($)}catch($){O(I(e,$))}finally{ce(!1)}}}async function Re($){if($.preventDefault(),O(""),v==="unlock"){if(!w&&!f){O(e("files.chooseHint"));return}if(!k&&!y&&!(f&&f.keyFile)){O(e("errors.noCredentials"));return}}else{if(k!==C){O(e("panel.mismatch"));return}if(!k&&!y&&!W){O(e("panel.strongPassword"));return}}if(y&&y.file.size>1024*1024){O(e("errors.keyfile"));return}V(!0);try{if(v==="unlock"){if(f){let Te=y?await qe(y.file):void 0,Ye=await H("unlock",{path:f.path,password:k,keyFile:y?void 0:f.keyFile||void 0,keyFileBase64:Te}),ge=as(Ye);ta(ge.id),await Pa({id:f.recentId,fileName:ge.fileName||f.fileName,name:ge.name||"",size:ge.fileSize??null,handle:null,hostPath:ge.path||f.path,hostKeyFile:ge.keyFile?.path||(y?null:f.keyFile)||null}).catch(()=>{}),g(""),c(""),u(ge);return}let me=await qe(w.file),pe=y?await qe(y.file):void 0,Oe=await H("openUploaded",{fileName:w.fileName,dataBase64:me,password:k,keyFileBase64:pe}),ne=as(Oe);qa(ne.id,{fileName:w.fileName,handle:w.handle||null}),Ve(ne.id,{needsDownload:!1,lastError:null}),await Pa({id:w.recentId,fileName:w.fileName||w.file.name,name:ne.name||"",size:w.file.size,handle:w.handle||null}).catch(()=>{}),g(""),c(""),u(ne);return}let De=E(),ye=!W&&y?await qe(y.file):void 0,te=await H("createUploaded",{fileName:De,name:S.trim()||void 0,password:k,keyFileBase64:ye,generateKeyFile:W}),ue=as(te);ta(ue.id),await Pa({fileName:ue.fileName||De,name:ue.name||S.trim()||"",size:ue.fileSize??null,handle:null,hostPath:ue.path,hostKeyFile:ue.keyFile?.path||null}).catch(()=>{}),g(""),c(""),u(ue)}catch(De){O(I(e,De))}finally{V(!1)}}let X=v==="create"?e("panel.createTitle"):f?f.fileName||wa(f.path):w?w.fileName:e("panel.unlockTitle"),Ee=v==="create"?e("panel.saveFileHintHost",{dir:de}):f?f.path:e(w?"local.deviceFile":"files.chooseHint");return n.createElement("div",{className:"dsh-kdbx-unlock"},n.createElement("div",{className:"dsh-kdbx-unlock-inner"},n.createElement("div",{className:"dsh-kdbx-unlock-head"},n.createElement("strong",{title:X},X),n.createElement("span",{title:Ee},Ee)),R?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},R):null,n.createElement("form",{className:"dsh-kdbx-unlock-form",onSubmit:$=>{Re($)}},v==="create"?n.createElement(n.Fragment,null,n.createElement(ee,{label:e("panel.createName")},n.createElement("input",{className:"dsh-kdbx-input",value:S,placeholder:e("panel.createNamePlaceholder"),onChange:$=>se($.target.value),autoComplete:"off"})),n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.saveLocation")),n.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":"true"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"file",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,E()),n.createElement("span",{title:de},de))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.saveFileHintHost",{dir:de})))):null,v==="create"||w||f?n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-form-grid"},n.createElement(ee,{label:e("common.password")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",ref:Fe,value:k,placeholder:e("panel.passwordPlaceholder"),onChange:$=>g($.target.value),autoComplete:v==="create"?"new-password":"current-password"})),v==="create"?n.createElement(ee,{label:e("panel.createConfirm")},n.createElement("input",{className:"dsh-kdbx-input",type:"password",value:C,onChange:$=>c($.target.value),autoComplete:"new-password"})):null),v==="create"?n.createElement("div",{className:"dsh-kdbx-check-grid"},n.createElement("label",{className:"dsh-kdbx-check"},n.createElement("input",{type:"checkbox",checked:W,onChange:$=>Be($.target.checked)}),n.createElement("span",null,e("panel.generateKeyFile")))):null,v==="create"&&W?n.createElement("div",{className:"dsh-kdbx-field"},n.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"key",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,A()),n.createElement("span",{title:de},de))),n.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):n.createElement(ca,{tt:e,label:e("panel.keyFileChoice"),value:y?.fileName||(f?.keyFile?wa(f.keyFile):""),detail:y?e("local.deviceFile"):f?.keyFile||"",onChoose:()=>{J()},onClear:y||f?.keyFile?()=>{L(null),f?.keyFile&&m({...f,keyFile:null})}:void 0,chooseLabel:e("panel.chooseKeyFile"),hint:e(v==="create"?"panel.keyFileHintHost":"panel.keyFileHint"),disabled:xe}),n.createElement("div",{className:"dsh-kdbx-field-hint"},Ta(e,a)),n.createElement("div",{className:"dsh-kdbx-unlock-note"},e(v==="create"?"panel.securityNoteNew":f?"panel.securityNoteHost":"panel.securityNoteDevice")),n.createElement("button",{type:"submit",className:"dsh-kdbx-btn dsh-kdbx-btn-primary dsh-kdbx-unlock-submit",disabled:T||xe},T?n.createElement(Ce,{label:e(v==="create"?"panel.creating":"panel.unlocking")}):n.createElement(n.Fragment,null,n.createElement(N,{name:v==="create"?"plus":"unlock",size:16})," ",e(v==="create"?"panel.create":"panel.unlock")))):n.createElement("div",{className:"dsh-kdbx-field-hint"},e("files.chooseHint")))))}function Kt({tt:e,minutes:a,editorDirty:t,lastActivityRef:r,busy:d,onLockNow:h,onAutoLock:u}){let[v,w]=D(()=>Date.now()),[b,f]=D(!1),m=Se(!1),k=Se(u);k.current=u;let g=Number(a),C=Number.isFinite(g)&&g>0?g*6e4:0;he(()=>{if(!(C>0)||t)return;let T=()=>{let R=Date.now();if(w(R),r.current+C-R>0){m.current=!1;return}m.current||(m.current=!0,f(!0),Promise.resolve(k.current?.()).then(O=>{O||(m.current=!1,f(!1))}).catch(()=>{m.current=!1,f(!1)}))};T();let V=setInterval(T,1e3);return()=>clearInterval(V)},[C,t,r]),he(()=>{(!(C>0)||t)&&(m.current=!1,f(!1))},[C,t]);let c=C<=0?"off":t?"paused":b?"locking":"active",S=C>0&&c==="active"?Math.max(0,r.current+C-v):0,se=C>0&&c==="active"?Math.min(1,Math.max(0,S/C)):c==="paused"?1:0,y=c==="active"&&S<=6e4,L=Math.round(se*100),W,Y="";return c==="off"?W=e("autolock.off"):c==="paused"?W=e("autolock.paused"):c==="locking"?W=e("autolock.locking"):(W=e("autolock.label"),Y=At(S)),n.createElement("div",{className:"dsh-kdbx-autolockbar","data-state":c,"data-urgent":y?"true":void 0},n.createElement("div",{className:"dsh-kdbx-autolock-info"},n.createElement(N,{name:"clock",size:13}),n.createElement("span",{className:"dsh-kdbx-autolock-label"},W),Y?n.createElement("strong",{className:"dsh-kdbx-autolock-time"},Y):null),n.createElement("div",{className:"dsh-kdbx-autolock-track",role:"progressbar","aria-label":e("autolock.aria"),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":L},n.createElement("span",{className:"dsh-kdbx-autolock-fill",style:{width:`${c==="paused"?100:L}%`}})),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-autolock-lock",disabled:d,onClick:h},n.createElement(N,{name:"lock",size:12})," ",e("autolock.lockNow")))}function Lt({tt:e,vault:a,config:t,onVaultChange:r,onLocked:d,onQueueDownload:h,notify:u,draftGuardRef:v,sidebarHeader:w}){let b=a.id,[f,m]=D(null),[k,g]=D([]),[C,c]=D([]),[S,se]=D(0),[y,L]=D("all"),[W,Y]=D(""),[T,V]=D(""),[R,O]=D(null),[xe,ce]=D(!1),[Fe,de]=D(!1),[Be,E]=D(!0),[A,J]=D(!1),[Re,X]=D(null),[Ee,$]=D(()=>new Set),[De,ye]=D(!1),[te,ue]=D(""),[me,pe]=D(""),[Oe,ne]=D(!1),[Te,Ye]=D(!1),[ge,Me]=D(null),[Z,le]=D(!1),[Ue,ae]=D(!1),Xe=Et(),Ae=Se(Xe),fe=Se(0),i=Se(null),z=Se(null),x=Se(null),[U,ie]=ha(e),Pe=Se(Date.now()),ve=Se(null);if(ve.current===null){let p=Date.parse(a.lastAccessAt||"");ve.current=Number.isFinite(p)?Math.min(p,Date.now()):Date.now()}let Ie=Se(Z);Ie.current=Z;let oe=Se(Z);oe.current!==Z&&(Z||(ve.current=Date.now()),oe.current=Z);let _=Ha(b),re=He(p=>{let K=p&&typeof p=="object"?p.code:void 0;if(K==="vault-locked"){ta(b),d(I(e,p));return}if(K==="group-not-found"){L("all"),Y(""),V(""),ae(!1),O(null),X(null);return}X({message:I(e,p),code:K||""}),H("info",{vault:b}).then(Q=>r(P(Q))).catch(()=>{})},[e,d,r,b]),Ke=He(async()=>{try{let p=P(await H("tree",{vault:b}));m(p.tree),g(p.groups||[]),p.vault&&r(p.vault)}catch(p){re(p)}finally{E(!1)}},[b,r,re]),ze=He(async(p,K)=>{let Q=++fe.current;de(!0);try{let ea=P(await H("list",{vault:b,groupId:p,query:K,limit:500}));if(Q!==fe.current)return;c(ea.entries||[]),se(ea.total||0)}catch(ea){Q===fe.current&&re(ea)}finally{Q===fe.current&&de(!1)}},[b,re]);he(()=>{Ke()},[Ke]),he(()=>{if(!W.trim()){V("");return}let p=setTimeout(()=>V(W.trim()),250);return()=>clearTimeout(p)},[W]),he(()=>{ze(y,T)},[ze,y,T]),he(()=>{let p=["pointerdown","keydown","wheel","touchstart","input"],K=()=>{Pe.current=Date.now(),H("touch",{vault:b}).catch(aa=>{aa&&aa.code==="vault-locked"&&re(aa)})},Q=()=>{ve.current=Date.now(),!(Date.now()-Pe.current<5e3)&&K()};for(let aa of p)window.addEventListener(aa,Q,{passive:!0});Z&&K();let ea=Z?setInterval(()=>{K()},15e3):null;return()=>{for(let aa of p)window.removeEventListener(aa,Q);ea&&clearInterval(ea)}},[b,re,Z]),he(()=>{let p=Date.parse(a.lastAccessAt||"");Number.isFinite(p)&&p>ve.current&&p<=Date.now()&&(ve.current=p)},[a.lastAccessAt]),he(()=>{if(!Z)return;let p=K=>{K.preventDefault(),K.returnValue=""};return window.addEventListener("beforeunload",p),()=>window.removeEventListener("beforeunload",p)},[Z]);let je=xa(()=>y==="all"?null:k.find(p=>p.id===y)||null,[k,y]),Je=xa(()=>k.find(p=>p.isRoot)?.id||"",[k]),da=xa(()=>k.find(p=>p.isRecycleBin)?.id||"",[k]),Ze=xa(()=>y==="all"?null:Ga(f,y),[f,y]),pa=!!(da&&y===da),we=!!(a.recycleBinEnabled&&da);he(()=>{Xe&&!Ae.current&&Ze&&!R&&ae(!0),Ae.current=Xe},[Xe,Ze,R]);async function $e(){return Z?await U({title:e("entry.unsavedSwitchTitle"),message:e("entry.unsavedSwitch"),confirmLabel:e("common.discard"),danger:!0}):!0}he(()=>{if(v)return v.current={confirmDiscard:$e},()=>{v.current&&(v.current=null)}});async function Na(p){p!==y&&await $e()&&(L(p),ae(!1),O(null),Y(""),V(""))}function Ka(p){$(K=>{let Q=new Set(K);return Q.has(p)?Q.delete(p):Q.add(p),Q})}async function l(p){if(!(R&&R.id===p)&&await $e()){le(!1),ae(!1),ce(!0),X(null);try{let K=P(await H("get",{vault:b,entryId:p}));O(K)}catch(K){re(K)}finally{ce(!1)}}}function F(p,K){le(!1),ae(!1),O(p),X(null),K&&r(K),Ke(),ze(y,T)}function M(p){le(!1),ae(!1),O(null),X(null),p&&r(p),Ke(),ze(y,T)}function q(p){X(null),p&&r(p),Ke(),ze(y,T)}function G(p,K){X(null),ae(!1),p&&r(p),K===y?(L("all"),Y(""),V(""),O(null),ze("all","")):ze(y,T),Ke()}function ke(){O(null),le(!1),ae(!1),L("all"),Y(""),V(""),X(null),ze("all","")}async function be(p=!1){J(!0),X(null);try{let K=await Ne(b,{force:p}),Q=We(b);r(K),Ke(),ze(y,T),u(e(Q&&Q.needsDownload?"toolbar.savedHostOnlyToast":"toolbar.savedToast"))}catch(K){re(K)}finally{J(!1)}}async function Le(){if(!A){J(!0),X(null);try{if(!await ss())return;let p=await gs(b);p&&p.info&&r(p.info),Ke(),ze(y,T),u(e("toolbar.deviceSavedToast"))}catch(p){re(p)}finally{J(!1)}}}async function ua(){if(!A){J(!0),X(null);try{if(!await ss())return;let p=await ys(b);p&&p.info&&r(p.info),u(e("toolbar.downloadedToast",{name:p.fileName}))}catch(p){re(p)}finally{J(!1)}}}async function ss(){return R&&i.current?!!await i.current():!R&&Ze&&x.current&&Z?!!await x.current():!0}async function Xs(){if(!A){if(R&&i.current){await i.current();return}if(!R&&Ze&&x.current&&Z){await x.current();return}await be(!1)}}async function $s(){let p=Z;p&&!await $e()||(p&&(O(null),le(!1),ae(!1),L("all"),Y(""),V("")),Ye(!0))}async function qs(){await $e()&&(O(null),ae(!1))}async function Ws(){await $e()&&ae(!1)}async function _s(){if(!await $e())return;let p=We(b);if(!(p&&p.needsDownload&&!await U({title:e("toolbar.lock"),message:e("toolbar.lockUnsavedToDeviceConfirm"),confirmLabel:e("toolbar.lockUnsavedToDeviceLabel"),danger:!0}))){J(!0);try{await H("lock",{vault:b}),ta(b),d()}catch(K){re(K),J(!1)}}}let Ys=He(async()=>{if(Ie.current)return!1;try{return await H("lock",{vault:b}),ta(b),u(e("toolbar.lockedToast")),d(),!0}catch(p){return p&&p.code==="vault-locked"?(ta(b),d(),!0):(ve.current=Date.now(),re(p),!1)}},[b,u,e,d,re]);async function Js(){if(await U({title:e("settings.reload"),message:e("settings.confirmReload"),confirmLabel:e("settings.reload"),danger:!0})){J(!0),X(null);try{let K=a.temporary||We(b)?await Ea(b,{force:!0}):P(await H("reload",{vault:b,force:!0}));if(!K)return;O(null),r(K),Ke(),ze(y,T),u(e("settings.reloadSuccess"))}catch(K){re(K)}finally{J(!1)}}}async function Zs(){if(!Je||A||!await $e())return;let p=je&&!je.isRecycleBin?je.id:Je;J(!0),X(null);try{let K=P(await H("createEntry",{vault:b,groupId:p,fields:{Title:e("list.newTitle")}})),Q=await Ne(b);ae(!1),O(K),Y(""),V(""),y!==p&&L(p),r(Q),Ke(),ze(y==="all"?"all":p,""),u(e("entry.createSuccess"))}catch(K){re(K)}finally{J(!1)}}async function ts(){if(!Je||Oe)return;let p=te.trim();if(!p){pe(e("group.nameRequired"));return}let K=je&&!je.isRecycleBin?je.id:Je;ne(!0),pe("");try{let Q=P(await H("createGroup",{vault:b,parentId:K,name:p})),ea=await Ne(b),aa=new Set(k.map(Oa=>Oa.id)),La=(Q.groups||[]).find(Oa=>!aa.has(Oa.id));m(Q.tree),g(Q.groups||[]),r(ea),ye(!1),ue(""),pe(""),ae(!1),O(null),Y(""),V(""),La&&(L(La.id),ze(La.id,"")),Ke(),u(e("group.createSuccess",{name:p}))}catch(Q){Q&&Q.code==="vault-locked"||pe(I(e,Q)),re(Q)}finally{ne(!1)}}async function Qs(){!Je||A||pa||await $e()&&(ue(""),pe(""),ye(!0))}let et=S>C.length?e("toolbar.filtered",{shown:C.length,total:S}):e("toolbar.entryCount",{count:S}),at=e(T?"list.emptySearch":"list.empty"),st=e(T?"toolbar.search":"list.emptyHint"),ns=je?e("toolbar.searchInGroup",{group:je.isRecycleBin?e("tree.recycle"):je.name||e("group.title")}):e("toolbar.search"),tt=`dsh-kdbx-app${R?" dsh-kdbx-has-detail":Ue&&Ze?" dsh-kdbx-show-group-detail":""}`;return n.createElement(n.Fragment,null,n.createElement(Kt,{tt:e,minutes:t?.autoLockMinutes,editorDirty:Z,lastActivityRef:ve,busy:A,onLockNow:()=>{_s()},onAutoLock:Ys}),n.createElement("div",{className:tt},n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},w),n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},n.createElement("section",{className:"dsh-kdbx-listpane","aria-label":e("panel.title")},n.createElement("div",{className:"dsh-kdbx-list-head"},n.createElement("select",{className:"dsh-kdbx-input dsh-kdbx-mobile-groups","aria-label":e("tree.selectGroup"),value:y,onChange:p=>{Na(p.target.value)}},n.createElement("option",{value:"all"},e("tree.all")),k.map(p=>n.createElement("option",{key:p.id,value:p.id},`${"\xA0".repeat(Math.max(0,(p.depth||0)*2))}${p.isRecycleBin?e("tree.recycle"):p.name||e("group.title")}`))),n.createElement("div",{className:"dsh-kdbx-search-wrap"},n.createElement("span",{className:"dsh-kdbx-search-icon"},n.createElement(N,{name:"search",size:15})),n.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-search",value:W,placeholder:ns,"aria-label":ns,onChange:p=>Y(p.target.value),spellCheck:!1})),n.createElement("div",{className:"dsh-kdbx-list-meta"},n.createElement("span",{className:"dsh-kdbx-muted"},et),n.createElement("div",{className:"dsh-kdbx-list-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:A||!Je||pa,title:e("toolbar.newGroupHint"),onClick:()=>{Qs()}},n.createElement(N,{name:"folder",size:13})," ",e("toolbar.newGroup")),je?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("group.edit"),onClick:()=>ae(!0)},n.createElement(N,{name:"settings",size:13})," ",e("group.edit")):null))),n.createElement("div",{className:"dsh-kdbx-list-scroll","aria-busy":Fe},Fe&&C.length===0?n.createElement(Ce,{label:e("list.loading")}):C.length===0?n.createElement(la,{icon:T?"search":"file",title:at,hint:st}):C.map(p=>{let K=oa(e,p),Q=ls(p,K);return n.createElement("button",{type:"button",className:"dsh-kdbx-entry-row",key:p.id,"data-selected":R&&R.id===p.id?"true":void 0,onClick:()=>{l(p.id)}},n.createElement("span",{className:"dsh-kdbx-entry-avatar","aria-hidden":"true"},(K||"?").trim().charAt(0).toUpperCase()||"?"),n.createElement("span",{className:"dsh-kdbx-entry-main"},n.createElement("span",{className:"dsh-kdbx-entry-title"},K),n.createElement("span",{className:"dsh-kdbx-entry-sub"},Q),p.expired||p.hasTotp||p.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-entry-badges"},p.expired?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-warn"},e("list.expired")):null,p.hasTotp?n.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-accent"},e("list.totp")):null,p.attachmentCount>0?n.createElement("span",{className:"dsh-kdbx-badge"},e("list.attachment",{count:p.attachmentCount})):null):null))})))),n.createElement("main",{className:"dsh-kdbx-main"},n.createElement("div",{className:"dsh-kdbx-mainbar"},n.createElement("div",{className:"dsh-kdbx-mainbar-info"},n.createElement("div",{className:"dsh-kdbx-mainbar-title",title:a.name||a.fileName},n.createElement("span",null,a.name||a.fileName||e("panel.title")),a.dirty||Z?n.createElement("span",{className:"dsh-kdbx-status-dot"},e("toolbar.unsaved")):null,_&&_.needsDownload?n.createElement("span",{className:"dsh-kdbx-status-dot dsh-kdbx-status-dot-accent"},e("local.pending")):null),n.createElement("div",{className:"dsh-kdbx-mainbar-path",title:a.temporary?_?.fileName||a.fileName:a.path},a.temporary?`${_?.fileName||a.fileName||""} \xB7 ${_?.handle?e("local.deviceFile"):e("toolbar.browserCopy")}`:a.path)),n.createElement("div",{className:"dsh-kdbx-mainbar-actions"},n.createElement("div",{className:"dsh-kdbx-mainbar-tools"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:A||!a.dirty&&!Z,title:a.temporary&&_&&!_.handle?e("toolbar.saveTempTitle"):e("toolbar.save"),onClick:()=>{Xs()}},A?n.createElement(Ce,{label:e("toolbar.saving")}):n.createElement(n.Fragment,null,n.createElement(N,{name:"save",size:14})," ",e("toolbar.save"))),a.temporary&&_&&!_.handle?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-accent",title:e("toolbar.saveToDevice"),disabled:A,onClick:()=>{Le()}},n.createElement(N,{name:"download",size:14})," ",e("toolbar.saveToDevice")):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.generator"),"aria-label":e("toolbar.generator"),onClick:()=>Me({onUse:null})},n.createElement(N,{name:"refresh",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.generator"))),n.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.settings"),"aria-label":e("toolbar.settings"),onClick:()=>{$s()}},n.createElement(N,{name:"settings",size:14}),n.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("toolbar.settings")))),n.createElement("div",{className:"dsh-kdbx-mainbar-entry-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mainbar-add",disabled:A||!Je||pa,title:e("toolbar.newEntryHint"),onClick:()=>{Zs()}},n.createElement(N,{name:"plus",size:13})," ",e("entry.addAction")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-danger",disabled:A||!R||xe,title:e("entry.delete"),onClick:()=>{z.current?.()}},n.createElement(N,{name:"trash",size:13})," ",e("entry.removeAction"))))),Re?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(N,{name:"warning",size:15}),n.createElement("span",null,Re.message),Re.code==="file-changed"?n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:A,onClick:()=>{be(!0)}},e("toolbar.forceSave")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:A,onClick:()=>{Js()}},e("toolbar.reload"))):null,n.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.dismiss"),"aria-label":e("common.dismiss"),onClick:()=>X(null)},n.createElement(N,{name:"close",size:14}))):null,_&&_.lastError?n.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},n.createElement(N,{name:"warning",size:15}),n.createElement("span",null,I(e,_.lastError)),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:A,onClick:()=>{ua()}},e("toolbar.downloadCopy")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:A,onClick:()=>{Le()}},e("toolbar.saveToDevice"))):_&&_.needsDownload?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(N,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedToDevice")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:A,onClick:()=>{Le()}},e("toolbar.saveToDevice"))):null,Z?n.createElement("div",{className:"dsh-kdbx-banner",role:"status"},n.createElement(N,{name:"info",size:15}),n.createElement("span",null,e("toolbar.unsavedBanner"))):null,n.createElement("section",{className:"dsh-kdbx-detail","aria-label":R?oa(e,R):e("group.title")},xe&&!R?n.createElement(la,{icon:"key",title:e("common.loading")}):R?n.createElement(Ls,{key:R.id,tt:e,vault:a,entry:R,groups:k,recycleId:da,recycleAvailable:we,onChanged:F,onDeleted:M,notify:u,onOpenGenerator:p=>Me({onUse:p}),onError:re,onBackToList:()=>{qs()},onDirtyChange:le,saveRef:i,deleteRef:z}):Ze&&(!Xe||Ue)?n.createElement(Os,{key:Ze.id,tt:e,vault:a,group:Ze,groups:k,recycleId:da,recycleAvailable:we,onChanged:q,onDeleted:G,notify:u,onError:re,onBackToList:()=>{Ws()},onDirtyChange:le,saveRef:x}):n.createElement(la,{icon:"key",title:e("list.noSelection"),hint:e(y==="all"?"list.noSelectionHint":"list.groupHint")}))),De?n.createElement(na,{title:e("toolbar.newGroup"),onClose:()=>ye(!1),tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>ye(!1)},e("common.cancel")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:Oe,onClick:()=>{ts()}},Oe?n.createElement(Ce,{label:e("common.saving")}):e("common.add")))},me?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},me):null,n.createElement(ee,{label:e("common.name")},n.createElement("input",{className:"dsh-kdbx-input","data-autofocus":!0,value:te,onChange:p=>{ue(p.target.value),me&&pe("")},onKeyDown:p=>{p.key==="Enter"&&(p.preventDefault(),ts())},autoComplete:"off"}))):null,ge!==null?n.createElement(Us,{tt:e,notify:u,onUse:ge.onUse||void 0,onClose:()=>Me(null)}):null,Te?n.createElement(js,{tt:e,vault:a,config:t,onQueueDownload:h,notify:u,onError:re,onChanged:q,onReloaded:ke,onClose:()=>Ye(!1)}):null,ie))}function Ot({tt:e}){let[a,t]=D(!0),[r,d]=D(""),[h,u]=D({}),[v,w]=D([]),[b,f]=D(null),[m,k]=D(""),[g,C]=D(""),[c,S]=D([]),[se,y]=D(""),[L,W]=D(!1),[Y,T]=D(null),[V,R]=D(null),[O,xe]=D([]),[ce,Fe]=D([]),[de,Be]=D(""),[E,A]=D(!1),[J,Re]=D(""),[X,Ee]=D(()=>new Set(Ya())),[$,De]=D(!1),[ye,te]=D(!1),[ue,me]=D(!1),[pe,Oe]=D(!1),[ne,Te]=D(null),[Ye,ge]=ha(e),Me=Se(null),Z=Se(null),le=Se(null),Ue=Se(0);le.current=b;let ae=He(l=>{l&&(C(l),Me.current&&clearTimeout(Me.current),Me.current=setTimeout(()=>C(""),2600))},[]),Xe=He(l=>{!l||typeof l.dataBase64!="string"||S(F=>[...F,l])},[]),Ae=He(l=>{!l||!l.temporary||We(l.id)||qa(l.id,{fileName:l.fileName,handle:null,needsDownload:!!l.dirty})},[]);he(()=>()=>{Me.current&&clearTimeout(Me.current)},[]);let fe=He(async()=>{let l=P(await H("status")),F=l.config||{},M=Cs();if(M!==null&&F.autoLockMinutes!==M)try{let q=P(await H("updateSettings",{autoLockMinutes:M}));q&&q.config&&(F=q.config)}catch{}return u(F),w(l.vaults||[]),F.workspacesRoot&&Be(F.workspacesRoot),{...l,config:F}},[]),i=He(async()=>{A(!0);try{let l=P(await H("listWorkspaceVaults"));return Fe(l.files||[]),l.root&&Be(l.root),Re(""),l}catch(l){return Re(I(e,l)),null}finally{A(!1)}},[e]),z=He(()=>{Ts().then(xe).catch(()=>{})},[]);he(()=>{let l=()=>{i()};return window.addEventListener("focus",l),()=>window.removeEventListener("focus",l)},[i]),he(()=>{if(!ne)return;let l=F=>{F.key==="Escape"&&Te(null)};return window.addEventListener("keydown",l),()=>window.removeEventListener("keydown",l)},[ne]),he(()=>{let l=!0;return(async()=>{try{let[F,M]=await Promise.all([fe(),i()]);if(!l)return;let q=F.vaults||[];if(q.length>0){let G=q[q.length-1];Ae(G),f(G)}else{let G=M&&M.files||[],ke=new Set(Ya()),be=G.find(Le=>!ke.has(Le.path)&&Le.source==="workspaces")||G.find(Le=>!ke.has(Le.path));be&&R({path:be.path,fileName:be.fileName,keyFile:null})}}catch(F){l&&d(I(e,F))}finally{l&&t(!1)}})(),z(),()=>{l=!1}},[fe,i,z,e,Ae]);let x=He(l=>{Ae(l),f(l),me(!1),k(""),T(null),R(null),w(F=>[...F.filter(q=>q.id!==l.id),l]),z(),i()},[Ae,z,i]),U=He(l=>{l&&l.temporary?Ae(l):l&&l.id&&ta(l.id),f(l),me(!1),k(""),T(null),R(null)},[Ae]),ie=He(l=>{let F=le.current;f(null),me(!1),k(typeof l=="string"?l:""),F&&!F.temporary&&F.path?(T(null),R({path:F.path,fileName:F.fileName||wa(F.path),keyFile:F.keyFile?.path||null})):(R(null),T(null)),fe().catch(()=>{}),i()},[fe,i]),Pe=He(l=>{f(F=>F?{...F,...l}:l)},[]),ve=He(async()=>{let l=Z.current;return l&&typeof l.confirmDiscard=="function"?!!await l.confirmDiscard():!0},[]),Ie=xa(()=>{let l=[...v];return b&&!l.some(F=>F.id===b.id)&&l.push(b),l},[v,b]),oe=xa(()=>ce.filter(l=>!X.has(l.path)),[ce,X]);async function _(l){b&&l.id===b.id||await ve()&&U(l)}async function re(l,F){if(!await ve())return!1;let M=++Ue.current;return me(!1),k(""),T(null),R({path:l.path,fileName:l.fileName||wa(l.path),keyFile:l.keyFile||null,recentId:F}),f(null),fe().then(q=>{if(Ue.current!==M||le.current)return;let G=(q.vaults||[]).find(ke=>ke.path===l.path);G&&(R(null),T(null),f(G),k(""))}).catch(()=>{}),!0}async function Ke(l){if(!(!l||l==="local")){if(me(!1),Ue.current+=1,l.startsWith("open:")){let F=l.slice(5),M=Ie.find(q=>q.id===F);M&&await _(M);return}if(l.startsWith("host:")){let F=l.slice(5),M=Ie.find(G=>G.path===F);if(M){await _(M);return}let q=ce.find(G=>G.path===F)||(V&&V.path===F?V:null);await re({path:F,fileName:q?.fileName||wa(F),keyFile:q?.keyFile||null});return}if(l.startsWith("recent:")){let F=l.slice(7),M=O.find(G=>G.id===F);if(!M)return;let q=Pt(Ie,M);if(q){await _(q);return}if(M.hostPath){await re({path:M.hostPath,fileName:M.fileName,keyFile:M.hostKeyFile||null},M.id);return}if(!await ve())return;te(!0),k("");try{let{picked:G,handleCleared:ke}=await Bt(M,e);if(ke&&xe(Le=>Le.map(ua=>ua.id===M.id?{...ua,handle:null}:ua)),!G)return;let be=Number(h&&h.maxUploadBytes)||0;if(be&&G.file.size>be){k(e("errors.uploadTooLarge",{limit:ba(be)}));return}R(null),T(G),f(null)}catch(G){k(I(e,G))}finally{te(!1)}}}}async function ze(){if(!$){De(!0);try{let l=await sa({description:e("local.kdbxDescription"),extensions:[".kdbx"]});if(!l)return;let F=Number(h&&h.maxUploadBytes)||0;if(F&&l.file.size>F){ae(e("errors.uploadTooLarge",{limit:ba(F)}));return}let M=await qe(l.file),G=P(await H("uploadVault",{fileName:l.fileName,dataBase64:M})).file;if(!G||!G.path)throw new Error("Upload did not return a file path");Ee(ke=>{if(!ke.has(G.path))return ke;let be=new Set(ke);return be.delete(G.path),ka([...be]),be}),await i(),ae(e("files.uploaded",{name:G.fileName})),await re({path:G.path,fileName:G.fileName,keyFile:null})}catch(l){ae(I(e,l))}finally{De(!1)}}}async function je(){await ve()&&(Ue.current+=1,me(!0),k(""),T(null),R(null),f(null),fe().catch(()=>{}))}function Je(l,F){l.preventDefault(),l.stopPropagation();let M=l.type==="contextmenu",q=184,G=92,ke,be;if(M)ke=l.clientX,be=l.clientY;else{let Le=l.currentTarget.getBoundingClientRect();ke=Le.right-q,be=Le.bottom+4}typeof window<"u"&&(ke=Math.max(8,Math.min(ke,window.innerWidth-q-8)),be=Math.max(8,Math.min(be,window.innerHeight-G-8))),Te({file:F,x:ke,y:be})}async function da(l){if(await Ye({title:e("files.deleteTitle"),message:e("files.deleteConfirm",{name:l.fileName}),confirmLabel:e("files.deleteFile"),danger:!0})){Te(null);try{await H("deleteVaultFile",{path:l.path}),le.current&&le.current.path===l.path&&(Ue.current+=1,f(null),R(null),T(null),k(""),me(!1)),w(M=>M.filter(q=>q.path!==l.path)),Ee(M=>{if(!M.has(l.path))return M;let q=new Set(M);return q.delete(l.path),ka([...q]),q}),await i(),await fe().catch(()=>{}),ae(e("files.deleted",{name:l.fileName}))}catch(M){ae(I(e,M))}}}function Ze(l){Ee(F=>{if(F.has(l))return F;let M=new Set(F);return M.add(l),ka([...M]),M})}function pa(){Ee(new Set(ka([])))}let we=c[0]||null;async function $e(){if(!(!we||L)){W(!0),y("");try{ia(we.fileName,we.dataBase64),we.vaultId&&Ve(we.vaultId,{fileName:we.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),typeof we.onSaved=="function"&&we.onSaved(),ae(e("download.savedToast",{name:we.fileName})),S(l=>l.slice(1))}catch(l){y(I(e,l))}finally{W(!1)}}}function Na(){L||(y(""),S(l=>l.slice(1)))}if(a)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Ba),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(la,{icon:"shield",title:e("common.loading")})));if(r)return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Ba),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement(la,{icon:"warning",title:e("common.error"),hint:r}),n.createElement("div",{className:"dsh-kdbx-detail-footer"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",onClick:()=>{d(""),t(!0),Promise.all([fe(),i()]).catch(l=>d(I(e,l))).finally(()=>t(!1))}},e("common.retry")))));let Ka=n.createElement(n.Fragment,null,n.createElement("div",{className:"dsh-kdbx-sidebar-head"},n.createElement("span",{className:"dsh-kdbx-sidebar-head-title"},e("files.title")),n.createElement("span",{className:"dsh-kdbx-sidebar-head-path",title:de},de),J?n.createElement("div",{className:"dsh-kdbx-workspace-empty",role:"alert"},J):null),n.createElement("div",{className:"dsh-kdbx-filelist","aria-label":e("files.title")},E&&ce.length===0?n.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.loading")):oe.length===0&&ce.length>0?n.createElement("div",{className:"dsh-kdbx-filelist-empty"},n.createElement("span",null,e("files.allHidden")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:pa},e("files.restore",{count:X.size}))):oe.length===0?n.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.empty")):oe.map(l=>{let F=Ie.find(G=>G.path===l.path),M=!!(b&&b.path===l.path||V&&V.path===l.path),q=l.source==="plugin"?`${l.fileName} \xB7 ${e("files.plugin")}`:l.relative||l.fileName;return n.createElement("div",{className:"dsh-kdbx-file-rowwrap","data-current":M?"true":void 0,key:l.path,onContextMenu:G=>Je(G,l)},n.createElement("button",{type:"button",className:"dsh-kdbx-file-row",title:l.path,onClick:()=>{Ke(F?`open:${F.id}`:`host:${l.path}`)}},n.createElement(N,{name:F?"unlock":"file",size:13}),n.createElement("span",{className:"dsh-kdbx-file-row-name"},q)),n.createElement("button",{type:"button",className:"dsh-kdbx-file-row-menu",title:e("files.moreActions"),"aria-label":`${e("files.moreActions")} ${l.fileName}`,"aria-haspopup":"menu","aria-expanded":ne&&ne.file.path===l.path?"true":void 0,onClick:G=>Je(G,l)},n.createElement(N,{name:"more",size:14})))})));return n.createElement("div",{className:"dsh-kdbx-shell"},n.createElement("style",null,Ba),n.createElement("div",{className:"dsh-kdbx-panel"},n.createElement("header",{className:"dsh-kdbx-globalbar"},n.createElement("div",{className:"dsh-kdbx-global-heading"},n.createElement("span",{className:"dsh-kdbx-global-icon","aria-hidden":"true"},n.createElement(N,{name:"shield",size:18})),n.createElement("span",{className:"dsh-kdbx-global-title"},e("panel.title"))),n.createElement("div",{className:"dsh-kdbx-global-actions"},n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.refreshTitle",{root:de}),disabled:E,onClick:()=>{i()}},n.createElement(N,{name:"refresh",size:12})," ",e("files.discover")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:$,onClick:()=>{ze()}},$?n.createElement(Ce,{label:e("files.uploading")}):n.createElement(n.Fragment,null,n.createElement(N,{name:"upload",size:12})," ",e("files.upload"))),X.size>0?n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",onClick:pa},e("files.restore",{count:X.size})):null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("settings.pluginTitle"),onClick:()=>Oe(!0)},n.createElement(N,{name:"settings",size:12})," ",e("toolbar.settings")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-global-newvault",onClick:()=>{je()}},n.createElement(N,{name:"plus",size:12})," ",e("panel.newVaultAction")))),b?n.createElement(Lt,{key:b.id,tt:e,vault:b,config:h,onVaultChange:Pe,onLocked:ie,onQueueDownload:Xe,notify:ae,draftGuardRef:Z,sidebarHeader:Ka}):n.createElement("div",{className:"dsh-kdbx-app dsh-kdbx-locked"},n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},Ka),n.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},n.createElement(la,{icon:"key",title:e("panel.unlockTitle"),hint:e("files.chooseHint")})),n.createElement("main",{className:"dsh-kdbx-main"},n.createElement(Mt,{tt:e,config:h,initialError:m,initialLocalFile:Y,initialHostTarget:V,createMode:ue,onOpened:x}))),we?n.createElement(na,{title:e("download.title"),onClose:Na,tt:e,footer:n.createElement(n.Fragment,null,n.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:L,onClick:Na},e("download.close")),n.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:L,onClick:()=>{$e()}},L?n.createElement(Ce,{label:e("common.saving")}):e("download.save")))},se?n.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},se):null,n.createElement("p",{className:"dsh-kdbx-confirm-text"},we.message||e("download.vaultHint",{name:we.fileName})),n.createElement("div",{className:"dsh-kdbx-file-card"},n.createElement("span",{className:"dsh-kdbx-file-icon"},n.createElement(N,{name:"download",size:17})),n.createElement("div",{className:"dsh-kdbx-file-meta"},n.createElement("strong",null,we.fileName),n.createElement("span",null,e("local.deviceFile"))))):null,pe?n.createElement(Is,{tt:e,config:h,onConfigChange:u,notify:ae,onClose:()=>Oe(!1)}):null,ne?n.createElement("div",{className:"dsh-kdbx-menu-layer",onMouseDown:l=>{l.target===l.currentTarget&&Te(null)},onContextMenu:l=>{l.preventDefault(),Te(null)}},n.createElement("div",{className:"dsh-kdbx-menu",role:"menu",style:{left:ne.x,top:ne.y}},n.createElement("button",{type:"button",role:"menuitem",className:"dsh-kdbx-menu-item",onClick:()=>{Ze(ne.file.path),Te(null)}},n.createElement(N,{name:"close",size:14}),n.createElement("span",null,e("files.remove"))),n.createElement("button",{type:"button",role:"menuitem",className:"dsh-kdbx-menu-item","data-danger":"true",onClick:()=>{da(ne.file)}},n.createElement(N,{name:"trash",size:14}),n.createElement("span",null,e("files.deleteFile"))))):null,ge,n.createElement(Ps,{message:g})))}var Ut="dsh-kdbx",It=["slots","locale"];function jt(e){e.effect(()=>e.locale.register(Ma,{zh:Gs,en:Vs}),"dsh-kdbx: dictionaries");let a=e.locale.bind(Ma),t=ds(a);e.effect(()=>e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"dsh-kdbx",order:22,label:()=>a("panel.title"),locale:Ma},({size:r})=>n.createElement(N,{name:"key",size:typeof r=="number"?r:16}))),"dsh-kdbx: sidebar entry"),e.effect(()=>e.slots.inject("main",()=>e.slots.register({name:"main",key:"dsh-kdbx",locale:Ma},()=>n.createElement(Ot,{tt:t}))),"dsh-kdbx: main panel")}

    return module.exports;
  }
});
