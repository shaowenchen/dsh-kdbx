window.__ModuleLoader__.load({
  id: 'dsh-kdbx',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var dn=Object.create;var Fa=Object.defineProperty;var on=Object.getOwnPropertyDescriptor;var ln=Object.getOwnPropertyNames;var cn=Object.getPrototypeOf,pn=Object.prototype.hasOwnProperty;var bn=(e,s)=>{for(var n in s)Fa(e,n,{get:s[n],enumerable:!0})},is=(e,s,n,r)=>{if(s&&typeof s=="object"||typeof s=="function")for(let d of ln(s))!pn.call(e,d)&&d!==n&&Fa(e,d,{get:()=>s[d],enumerable:!(r=on(s,d))||r.enumerable});return e};var Da=(e,s,n)=>(n=e!=null?dn(cn(e)):{},is(s||!e||!e.__esModule?Fa(n,"default",{value:e,enumerable:!0}):n,e)),hn=e=>is(Fa({},"__esModule",{value:!0}),e);var qn={};bn(qn,{apply:()=>Xn,inject:()=>$n,name:()=>Vn});module.exports=hn(qn);var t=Da(require("react"),1);var xn="api/dsh.kdbx";var ka=["Title","UserName","Password","URL","Notes"],un={"invalid-credentials":"errors.invalidCredentials","vault-locked":"errors.locked","file-exists":"errors.fileExists","file-changed":"errors.fileChanged","file-not-found":"errors.fileNotFound","not-kdbx":"errors.notKdbx","unsupported-format":"errors.unsupported","unsupported-feature":"errors.unsupported","file-corrupt":"errors.corrupt","invalid-keyfile":"errors.keyfile","too-large":"errors.tooLarge","path-not-allowed":"errors.pathNotAllowed","raw-password-disabled":"errors.rawPasswordDisabled","reveal-disabled":"errors.revealDisabled","mutations-disabled":"errors.mutationsDisabled","entry-not-found":"errors.notFound","group-not-found":"errors.notFound","attachment-not-found":"errors.notFound","custom-icon-not-found":"errors.notFound","too-many-vaults":"errors.tooManyVaults","vault-dirty":"errors.vaultDirty","local-write-failed":"errors.localWriteFailed","local-permission":"errors.localWritePermission","local-picker-failed":"errors.localPickerFailed","local-read-failed":"errors.localReadFailed"};function mn(e,s){let n=typeof e=="string"?e:"";if(!s||typeof s!="object")return n;for(let[r,d]of Object.entries(s))n=n.split(`{${r}}`).join(d==null?"":String(d));return n}function ls(e){return(s,n)=>{let r;try{r=typeof e=="function"?e(s):void 0}catch{r=void 0}return(r==null||r==="")&&(r=s),mn(r,n)}}function V(e,s){let n=s&&typeof s=="object"?s.code:void 0,r=s instanceof Error?s.message:String(s??"");if(n==="unsupported-feature"&&r)return r;if(n==="attachment-exists")return e("entry.attachmentExisting");let d=n?un[n]:void 0;return d?e(d,{message:r}):/key file|keyfile/i.test(r)?e("errors.keyfile"):/not a KDBX|BadSignature/i.test(r)?e("errors.notKdbx"):/password|InvalidKey|credential/i.test(r)&&/incorrect|invalid/i.test(r)?e("errors.invalidCredentials"):e("errors.generic",{message:r})}async function H(e,s={}){let n;try{n=await fetch(xn,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify({op:e,...s})})}catch(d){throw Object.assign(new Error(d instanceof Error?d.message:"Network request failed"),{code:"network"})}let r;try{r=await n.json()}catch{r=void 0}if(!n.ok||!r||r.ok===!1){let d=new Error(r&&typeof r.error=="string"?r.error:`Request failed (${n.status})`);throw d.code=r&&typeof r.code=="string"?r.code:"http-failed",d.details=r&&r.details,d.status=n.status,d}return r}function P(e){if(!e||typeof e!="object"||Array.isArray(e))return e;let{ok:s,...n}=e;return n}function Ia(e){return[...new Set(String(e||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean))]}function cs(e){if(!e)return"";let s=new Date(e);if(Number.isNaN(s.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${s.getFullYear()}-${n(s.getMonth()+1)}-${n(s.getDate())}T${n(s.getHours())}:${n(s.getMinutes())}`}function ps(e){if(!e)return null;let s=new Date(e);return Number.isNaN(s.getTime())?null:s.toISOString()}function Ta(e){if(!e)return"";let s=new Date(e);if(Number.isNaN(s.getTime()))return"";try{return s.toLocaleString()}catch{return s.toISOString()}}function ba(e){let s=Number(e);return!Number.isFinite(s)||s<0?"":s<1024?`${s} B`:s<1024*1024?`${Math.round(s/1024*10)/10} KiB`:`${Math.round(s/1024/1024*10)/10} MiB`}function ia(e,s){return(typeof s?.title=="string"?s.title:"").trim()?s.title:(typeof s?.username=="string"?s.username:"").trim()?s.username:(typeof s?.url=="string"?s.url:"").trim()?s.url:e("entry.untitled")}function bs(e,s){for(let n of[e?.username,e?.url])if(typeof n=="string"&&!(!n.trim()||n===s))return n;return"\u2014"}async function ja(e){if(typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let s=document.createElement("textarea");s.value=e,s.setAttribute("readonly",""),s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select();let n=document.execCommand("copy");return document.body.removeChild(s),n}catch{return!1}}function za(e){return new Promise((s,n)=>{let r=new FileReader;r.onerror=()=>n(r.error||new Error("Could not read the file")),r.onload=()=>{let d=typeof r.result=="string"?r.result:"",h=d.indexOf(",");s(h>=0?d.slice(h+1):d)},r.readAsDataURL(e)})}function Ga(e){let s=atob(String(e||"")),n=new Uint8Array(s.length);for(let r=0;r<s.length;r+=1)n[r]=s.charCodeAt(r);return n}function la(e,s){let n=Ga(s),r=new Blob([n]),d=URL.createObjectURL(r),h=document.createElement("a");h.href=d,h.download=e,h.rel="noopener",document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(d),1e4)}function Va(e,s){if(!e||!s)return null;if(e.id===s)return e;for(let n of e.groups||[]){let r=Va(n,s);if(r)return r}return null}function hs(e,s){return s?s.algorithm==="AES-KDF"?e("settings.kdfSummaryAes",{rounds:s.rounds??0}):e("settings.kdfSummaryArgon",{algorithm:s.algorithm||"unknown",memory:s.memoryMiB??"?",iterations:s.iterations??"?",parallelism:s.parallelism??"?"}):""}function Ra(e,s){if(!s||s.agentTools===!1)return e("panel.agentToolsDisabled");let n=r=>e(r?"common.on":"common.off");return e("panel.agentAccessSummary",{reveal:n(s.allowAgentReveal),mutations:n(s.allowAgentMutations),passwordArgs:n(s.allowPasswordInTools)})}var fn=Da(require("react"),1);var{useCallback:xs,useSyncExternalStore:kn}=fn,ga=new Map,$a=new Set;function us(){for(let e of[...$a])try{e()}catch{}}function je(e,s){let n=new Error(s||e);return n.code=e,n}function ms(e){return e?{code:typeof e.code=="string"&&e.code?e.code:"local-write-failed",message:e instanceof Error?e.message:String(e)}:null}function Xa(){if(typeof window>"u")return!1;let e=typeof navigator<"u"?String(navigator.userAgent||""):"";if(/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(e)||typeof navigator<"u"&&navigator.userAgentData&&navigator.userAgentData.mobile)return!0;try{if(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)return!0}catch{}return!1}function gn(){return typeof window<"u"&&typeof window.showOpenFilePicker=="function"&&!Xa()}function qa(){return typeof window<"u"&&typeof window.showSaveFilePicker=="function"&&!Xa()}function yn({accept:e,multiple:s=!1}={}){return new Promise((n,r)=>{if(typeof document>"u"||!document.body){r(je("local-picker-failed","The browser file picker is unavailable"));return}let d=document.createElement("input");d.type="file",d.style.position="fixed",d.style.left="-10000px",d.style.top="0",d.style.width="1px",d.style.height="1px",d.style.opacity="0",e&&(d.accept=e),d.multiple=!!s;let h=!1,k=null,u=()=>{let y=d.files&&d.files[0];return y?{fileName:y.name,file:y,handle:null}:null},w=()=>{k&&clearTimeout(k),k=setTimeout(()=>{let y=u();f(y||null)},500)},p=()=>{k&&clearTimeout(k),typeof window<"u"&&window.removeEventListener("focus",w),d.remove()},f=y=>{h||(h=!0,p(),n(y))};d.addEventListener("change",()=>{f(u())}),d.addEventListener("cancel",()=>f(null)),document.body.appendChild(d),typeof window<"u"&&window.addEventListener("focus",w);try{d.click()}catch(y){f(null),r(je("local-picker-failed",y instanceof Error?y.message:String(y)))}})}function fs(e,s){if(!(!Array.isArray(s)||s.length===0))return[{description:e||"Files",accept:{"application/octet-stream":s}}]}async function ks(e){if(!e||typeof e.queryPermission!="function")return;let s=await e.queryPermission({mode:"readwrite"});if(s!=="granted"&&typeof e.requestPermission=="function"&&(s=await e.requestPermission({mode:"readwrite"})),s!=="granted")throw je("local-permission","Write permission for the local file was denied")}async function sa({description:e,extensions:s,writable:n=!1,multiple:r=!1}={}){if(gn())try{let h={multiple:!!r,excludeAcceptAllOption:!1};n&&(h.mode="readwrite");let k=fs(e,s);k&&(h.types=k);let u=await window.showOpenFilePicker(h),w=r?u:[u[0]],p=[];for(let f of w){if(!f)continue;let y;try{y=await f.getFile()}catch(N){throw je("local-read-failed",N instanceof Error?N.message:String(N))}let g=f;if(n)try{await ks(f)}catch{g=null}p.push({fileName:f.name||y.name,file:y,handle:g})}return r?p:p[0]||null}catch(h){if(h&&h.name==="AbortError")return null;if(h&&h.code)throw h;if(!(h&&["TypeError","SecurityError","NotSupportedError","NotAllowedError"].includes(h.name)))throw je("local-picker-failed",h instanceof Error?h.message:String(h))}let d=!Xa()&&Array.isArray(s)&&s.length>0?s.join(","):void 0;try{return await yn({accept:d,multiple:r})}catch(h){throw h&&h.code?h:je("local-picker-failed",h instanceof Error?h.message:String(h))}}async function gs({suggestedName:e,description:s,extensions:n}={}){if(!qa())return null;try{let r={suggestedName:e||"vault.kdbx"},d=fs(s,n);d&&(r.types=d);let h=await window.showSaveFilePicker(r);return{fileName:h.name,handle:h}}catch(r){if(r&&r.name==="AbortError"||r&&["TypeError","SecurityError","NotSupportedError"].includes(r.name))return null;throw je("local-picker-failed",r instanceof Error?r.message:String(r))}}async function Xe(e){try{return await za(e)}catch(s){throw je("local-read-failed",s instanceof Error?s.message:String(s))}}async function ys(e){if(!e||typeof e.getFile!="function")return null;let s=!0;try{if(typeof e.requestPermission=="function"){let r=await e.requestPermission({mode:"readwrite"});if(s=r==="granted",!s&&(r=await e.requestPermission({mode:"read"}),r!=="granted"))return null}else if(typeof e.queryPermission=="function"){let r=await e.queryPermission({mode:"readwrite"});if(s=r==="granted",!s&&(r=await e.queryPermission({mode:"read"}),r!=="granted"))return null}return{file:await e.getFile(),handle:s?e:null}}catch{return null}}async function Ha(e,s){if(!e||typeof e.createWritable!="function")throw je("local-write-failed","The local file is not writable");try{await ks(e);let n=Ga(s),r=await e.createWritable();try{await r.write(new Blob([n])),await r.close()}catch(d){try{await r.abort?.()}catch{}throw d}}catch(n){if(n&&n.code)throw n;let r=n&&n.name;throw r==="NotAllowedError"||r==="SecurityError"?je("local-permission","Write permission for the local file was denied"):je("local-write-failed",n instanceof Error?n.message:String(n))}}function qe(e){return ga.get(e)||null}function vn(e){return $a.add(e),()=>$a.delete(e)}function Ge(e,s={}){if(!e)return null;let r={...ga.get(e)||{id:e,fileName:"vault.kdbx",handle:null,needsDownload:!1,lastError:null,lastSyncedAt:null},...s,id:e};return ga.set(e,r),us(),r}function Wa(e,{fileName:s,handle:n,needsDownload:r}={}){if(!e)return null;let d=ga.get(e);return Ge(e,{fileName:s||d?.fileName||"vault.kdbx",handle:n!==void 0?n:d?.handle??null,...r!==void 0?{needsDownload:!!r}:{}})}function na(e){e&&ga.delete(e)&&us()}function Aa(e){let s=xs(r=>vn(r),[]),n=xs(()=>qe(e),[e]);return kn(s,n,()=>null)}async function vs(e,s,n){let r=qe(e);if(r){if(!r.handle){Ge(e,{fileName:s&&s.fileName||r.fileName,needsDownload:!0});return}try{let d=n&&typeof n=="object"?n:null;(!d||typeof d.dataBase64!="string")&&(d=P(await H("exportBytes",{vault:e}))),await Ha(r.handle,d.dataBase64),Ge(e,{fileName:d.fileName||r.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(d){Ge(e,{needsDownload:!0,lastError:ms(d)})}}}async function we(e,{force:s=!1}={}){let n=qe(e),r=P(await H("save",{vault:e,force:!!s,...n&&n.handle?{includeData:!0}:{}})),{exported:d,...h}=r;return await vs(e,h,d),h}async function Ea(e){await vs(e,null,null)}async function ws(e,{force:s=!1}={}){let n=qe(e),r=P(await H("save",{vault:e,force:!!s})),d=P(await H("exportBytes",{vault:e,force:!!s})),h=d.fileName||n?.fileName||r.fileName||"vault.kdbx";if(n&&n.handle)try{await Ha(n.handle,d.dataBase64),Ge(e,{fileName:h,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()})}catch(k){throw Ge(e,{needsDownload:!0,lastError:ms(k)}),k}else la(h,d.dataBase64),n&&Ge(e,{fileName:h,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()});return{info:r,fileName:h}}async function Ns(e,{force:s=!1}={}){let n=qe(e),r=P(await H("save",{vault:e,force:!!s})),d=P(await H("exportBytes",{vault:e,force:!!s})),h=d.fileName||n?.fileName||r.fileName||"vault.kdbx";return la(h,d.dataBase64),n&&Ge(e,{fileName:h,...n.handle?{}:{needsDownload:!1,lastError:null}}),{info:r,fileName:h}}async function Pa(e,{force:s=!0}={}){let n=qe(e),r,d=null;if(n&&n.handle)try{r=await n.handle.getFile()}catch(u){throw je("local-read-failed",u instanceof Error?u.message:String(u))}else{let u=await sa({description:"KDBX",extensions:[".kdbx"],writable:!0});if(!u)return null;r=u.file,d=u.handle||null}let h=await Xe(r),k=P(await H("reloadUploaded",{vault:e,dataBase64:h,force:!!s}));return Ge(e,{fileName:r.name||n?.fileName||k.fileName,handle:d||n?.handle||null,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),k}var Cs="dsh-kdbx.recents.v2",Ss="dsh-kdbx.hidden-files.v1",Fs="dsh-kdbx.auto-lock-minutes.v1",wn="dsh-kdbx",Ma="file-handles";var We,_a;function Ja(){try{if(typeof window>"u"||!window.localStorage)return[];let e=JSON.parse(window.localStorage.getItem(Ss)||"[]");return Array.isArray(e)?[...new Set(e.filter(s=>typeof s=="string"&&s.trim()!==""))]:[]}catch{return[]}}function ya(e){let s=[...new Set((Array.isArray(e)?e:[]).filter(n=>typeof n=="string"&&n.trim()!==""))];try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Ss,JSON.stringify(s))}catch{}return s}function Ds(){try{if(typeof window>"u"||!window.localStorage)return null;let e=window.localStorage.getItem(Fs);if(e===null||e==="")return null;let s=Number(e);return!Number.isInteger(s)||s<0||s>1440?null:s}catch{return null}}function Ts(e){let s=Number(e);if(!Number.isInteger(s)||s<0||s>1440)return!1;try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Fs,String(s))}catch{}return!0}function Nn(){try{if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID()}catch{}return`r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Cn(e){if(!e||typeof e!="object"||typeof e.id!="string"||!e.id.trim()||typeof e.fileName!="string"||!e.fileName.trim())return null;let s=typeof e.lastOpenedAt=="string"?e.lastOpenedAt:null,n=Number(e.size),r=typeof e.hostPath=="string"&&e.hostPath.trim()?e.hostPath.trim():null,d=typeof e.hostKeyFile=="string"&&e.hostKeyFile.trim()?e.hostKeyFile.trim():null;return{id:e.id,fileName:e.fileName,name:typeof e.name=="string"?e.name:"",size:Number.isFinite(n)&&n>=0?n:null,lastOpenedAt:s,hostPath:r,hostKeyFile:d}}function Za(){if(We)return We;try{if(typeof window>"u"||!window.localStorage)return We=[],We;let e=window.localStorage.getItem(Cs);if(!e)return We=[],We;let s=JSON.parse(e),n=Array.isArray(s)?s.map(Cn).filter(Boolean):[];n.sort((r,d)=>String(d.lastOpenedAt||"").localeCompare(String(r.lastOpenedAt||""))),We=n.slice(0,10)}catch{We=[]}return We}function zs(e){We=e.slice(0,10);try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(Cs,JSON.stringify(We))}catch{}}function Sn(){return typeof indexedDB>"u"?Promise.resolve(null):(_a||(_a=new Promise(e=>{try{let s=indexedDB.open(wn,1);s.onupgradeneeded=()=>{let n=s.result;n.objectStoreNames.contains(Ma)||n.createObjectStore(Ma)},s.onsuccess=()=>{let n=s.result;n.onversionchange=()=>{try{n.close()}catch{}},e(n)},s.onerror=()=>e(null),s.onblocked=()=>e(null)}catch{e(null)}})),_a)}async function Qa(e,s){let n=await Sn();return n?new Promise(r=>{try{let d=n.transaction(Ma,e),h=d.objectStore(Ma),k=s(h),u=null;k&&(k.onsuccess=()=>{u=k.result??null}),d.oncomplete=()=>r(e==="readonly"?u:!0),d.onerror=()=>r(null),d.onabort=()=>r(null)}catch{r(null)}}):null}function Ya(e){return Qa("readonly",s=>s.get(e))}async function Fn(e,s){await Qa("readwrite",n=>n.put(s,e))}async function Rs(e){await Qa("readwrite",s=>s.delete(e))}async function Hs(){let e=Za(),s=[];for(let n of e){let r=n.hostPath?null:await Ya(n.id);s.push({...n,handle:r||null})}return s}async function Ba({id:e,fileName:s,name:n,size:r,handle:d,hostPath:h,hostKeyFile:k}={}){let u=typeof s=="string"&&s.trim()?s.trim():"vault.kdbx",w=typeof h=="string"&&h.trim()?h.trim():null,p=k!==void 0,f=typeof k=="string"&&k.trim()?k.trim():null,y=[...Za()],g=-1;if(typeof e=="string"&&e&&(g=y.findIndex(v=>v.id===e)),g<0&&w&&(g=y.findIndex(v=>v.hostPath===w)),g<0)if(d){for(let v=0;v<y.length;v+=1){if(y[v].hostPath)continue;let B=await Ya(y[v].id);if(B)try{if(B===d||typeof B.isSameEntry=="function"&&await B.isSameEntry(d)){g=v;break}}catch{}}if(g<0){let v=y.findIndex(B=>!B.hostPath&&B.fileName===u);v>=0&&(await Ya(y[v].id)||(g=v))}}else g=y.findIndex(v=>!v.hostPath&&v.fileName===u);let N;g>=0?(N=y[g].id,y.splice(g,1)):typeof e=="string"&&e?N=e:N=Nn();let C=Number(r),m={id:N,fileName:u,name:typeof n=="string"?n:"",size:Number.isFinite(C)&&C>=0?C:null,lastOpenedAt:new Date().toISOString(),...w?{hostPath:w}:{},...w&&p?{hostKeyFile:f}:{}};y.unshift(m);let D=y.slice(0,10),X=y.slice(10);zs(D);for(let v of X)await Rs(v.id);return d&&await Fn(N,d),{...m,handle:d||null}}function As(e,s){let n=typeof e=="string"&&e.trim()?e.trim():"";if(!n)return!1;let r=typeof s=="string"&&s.trim()?s.trim():null,d=!1,h=Za().map(k=>k.hostPath!==n||(k.hostKeyFile||null)===r?k:(d=!0,{...k,hostKeyFile:r}));return d&&zs(h),d}async function Es(e){e&&await Rs(e)}var a=Da(require("react"),1);var o=Da(require("react"),1),{useCallback:Ps,useEffect:Dn,useId:Tn,useRef:es,useState:zn}=o,va=[],M={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"},Ms={key:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"8",cy:"15",r:"4",...M}),o.createElement("path",{d:"M11 12 20 3M16 7l2 2M18 5l2 2",...M})),shield:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6Z",...M}),o.createElement("path",{d:"m9 12 2 2 4-4",...M})),folder:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",...M})),folderOpen:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H3Z",...M}),o.createElement("path",{d:"M3 11h18l-2 8H5Z",...M})),trash:o.createElement(o.Fragment,null,o.createElement("path",{d:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",...M})),lock:o.createElement(o.Fragment,null,o.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...M}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3",...M})),unlock:o.createElement(o.Fragment,null,o.createElement("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2",...M}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 7-2.6",...M})),save:o.createElement(o.Fragment,null,o.createElement("path",{d:"M5 3h11l3 3v15H5Z",...M}),o.createElement("path",{d:"M8 3v6h8V3M8 21v-7h8v7",...M})),plus:o.createElement("path",{d:"M12 5v14M5 12h14",...M}),minus:o.createElement("path",{d:"M5 12h14",...M}),search:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"11",cy:"11",r:"7",...M}),o.createElement("path",{d:"m20 20-4-4",...M})),copy:o.createElement(o.Fragment,null,o.createElement("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2",...M}),o.createElement("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",...M})),eye:o.createElement(o.Fragment,null,o.createElement("path",{d:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",...M}),o.createElement("circle",{cx:"12",cy:"12",r:"3",...M})),eyeOff:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.4A17 17 0 0 0 2 12s4 7 10 7c1.3 0 2.5-.3 3.6-.8",...M}),o.createElement("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2",...M})),download:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16",...M})),upload:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 21V9M7 14l5-5 5 5M4 3h16",...M})),close:o.createElement("path",{d:"M6 6l12 12M18 6 6 18",...M}),more:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"5",cy:"12",r:"1.5",fill:"currentColor"}),o.createElement("circle",{cx:"12",cy:"12",r:"1.5",fill:"currentColor"}),o.createElement("circle",{cx:"19",cy:"12",r:"1.5",fill:"currentColor"})),settings:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"3",...M}),o.createElement("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1",...M})),back:o.createElement("path",{d:"M15 5l-7 7 7 7",...M}),chevronRight:o.createElement("path",{d:"M9 6l6 6-6 6",...M}),chevronDown:o.createElement("path",{d:"M6 9l6 6 6-6",...M}),file:o.createElement(o.Fragment,null,o.createElement("path",{d:"M6 3h8l4 4v14H6Z",...M}),o.createElement("path",{d:"M14 3v4h4",...M}),o.createElement("path",{d:"M9 12h6M9 16h6",...M})),clock:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"9",...M}),o.createElement("path",{d:"M12 7v5l3 2",...M})),info:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"12",cy:"12",r:"9",...M}),o.createElement("path",{d:"M12 11v6",...M}),o.createElement("circle",{cx:"12",cy:"8",r:"1",fill:"currentColor"})),refresh:o.createElement(o.Fragment,null,o.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7M20 3v5h-5",...M})),warning:o.createElement(o.Fragment,null,o.createElement("path",{d:"M12 3 2 21h20Z",...M}),o.createElement("path",{d:"M12 9v5",...M}),o.createElement("circle",{cx:"12",cy:"17.5",r:"1",fill:"currentColor"})),eyeKey:o.createElement(o.Fragment,null,o.createElement("circle",{cx:"7",cy:"16",r:"4",...M}),o.createElement("path",{d:"M10 13 21 2M16 7l2 2M18 5l2 2",...M})),home:o.createElement(o.Fragment,null,o.createElement("path",{d:"M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",...M})),arrowUp:o.createElement("path",{d:"M12 19V5M6 11l6-6 6 6",...M})};function S({name:e,size:s=16,className:n}){return o.createElement("svg",{className:n,width:s,height:s,viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},Ms[e]||Ms.key)}function Bs(e){return e?[...e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(s=>!s.hasAttribute("disabled")&&s.getAttribute("aria-hidden")!=="true"):[]}function ta({title:e,children:s,footer:n,onClose:r,wide:d=!1,tt:h}){let k=es(null),u=es(r);u.current=r;let w=Tn();return Dn(()=>{let p=typeof document<"u"?document.activeElement:null,f=k.current;if(!f)return;va.push(w);let y=f.querySelector("[data-autofocus]")||Bs(f)[0];y&&typeof y.focus=="function"&&y.focus();let g=N=>{if(va[va.length-1]!==w)return;if(N.key==="Escape"){N.preventDefault(),N.stopPropagation(),u.current?.();return}if(N.key!=="Tab")return;let C=Bs(f);if(C.length===0){N.preventDefault();return}let m=C[0],D=C[C.length-1];N.shiftKey&&document.activeElement===m?(N.preventDefault(),D.focus()):!N.shiftKey&&document.activeElement===D&&(N.preventDefault(),m.focus())};return document.addEventListener("keydown",g,!0),()=>{document.removeEventListener("keydown",g,!0);let N=va.lastIndexOf(w);N>=0&&va.splice(N,1),p&&typeof p.focus=="function"&&document.contains(p)&&p.focus()}},[]),o.createElement("div",{className:"dsh-kdbx-modal-layer",role:"presentation",onMouseDown:p=>{p.target===p.currentTarget&&u.current?.()}},o.createElement("div",{ref:k,className:`dsh-kdbx-modal${d?" dsh-kdbx-modal-wide":""}`,role:"dialog","aria-modal":"true","aria-labelledby":w},o.createElement("header",{className:"dsh-kdbx-modal-header"},o.createElement("h2",{id:w,className:"dsh-kdbx-modal-title"},e),o.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn","aria-label":h?h("modal.close"):"Close",title:h?h("modal.close"):"Close",onClick:()=>u.current?.()},o.createElement(S,{name:"close",size:16}))),o.createElement("div",{className:"dsh-kdbx-modal-body"},s),n?o.createElement("footer",{className:"dsh-kdbx-modal-footer"},n):null))}function Rn({tt:e,title:s,message:n,confirmLabel:r,confirmTitle:d,danger:h=!1,onConfirm:k,onCancel:u}){return o.createElement(ta,{title:s||e("common.confirmTitle"),onClose:u,tt:e,footer:o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"dsh-kdbx-btn","data-autofocus":!0,onClick:u},e("common.cancel")),o.createElement("button",{type:"button",className:`dsh-kdbx-btn ${h?"dsh-kdbx-btn-danger":"dsh-kdbx-btn-primary"}`,title:d||r||e("common.confirm"),"aria-label":d||r||e("common.confirm"),onClick:k},r||e("common.confirm")))},o.createElement("p",{className:"dsh-kdbx-confirm-text"},n))}function ha(e){let[s,n]=zn(null),r=es(null),d=Ps(u=>new Promise(w=>{r.current=w,n(u)}),[]),h=Ps(u=>{let w=r.current;r.current=null,n(null),w&&w(u)},[]),k=s?o.createElement(Rn,{tt:e,...s,onConfirm:()=>h(!0),onCancel:()=>h(!1)}):null;return[d,k]}function Ks({message:e}){return e?o.createElement("div",{className:"dsh-kdbx-toast",role:"status","aria-live":"polite"},o.createElement(S,{name:"shield",size:15}),o.createElement("span",null,e)):null}function Ne({label:e}){return o.createElement("span",{className:"dsh-kdbx-spinner-wrap",role:"status"},o.createElement("span",{className:"dsh-kdbx-spinner","aria-hidden":"true"}),e?o.createElement("span",null,e):null)}function ca({icon:e="key",title:s,hint:n}){return o.createElement("div",{className:"dsh-kdbx-empty"},o.createElement("div",{className:"dsh-kdbx-empty-icon"},o.createElement(S,{name:e,size:24})),o.createElement("div",{className:"dsh-kdbx-empty-title"},s),n?o.createElement("div",{className:"dsh-kdbx-empty-hint"},n):null)}function ae({label:e,hint:s,children:n}){return o.createElement("label",{className:"dsh-kdbx-field"},o.createElement("span",{className:"dsh-kdbx-field-label"},e),n,s?o.createElement("span",{className:"dsh-kdbx-field-hint"},s):null)}function pa({tt:e,label:s,value:n,detail:r,onChoose:d,onClear:h,chooseLabel:k,chooseTitle:u,hint:w,prominent:p=!1,disabled:f=!1,readOnly:y=!1}){let g=n?String(n).split(/[\\/]/).pop():"";return o.createElement("div",{className:"dsh-kdbx-field"},o.createElement("span",{className:"dsh-kdbx-field-label"},s),n?o.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":p?"true":void 0},o.createElement("span",{className:"dsh-kdbx-file-icon"},o.createElement(S,{name:"file",size:17})),o.createElement("div",{className:"dsh-kdbx-file-meta"},o.createElement("strong",{title:g},g),o.createElement("span",{title:r||n},r||n)),y?null:o.createElement("div",{className:"dsh-kdbx-file-actions"},o.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:f,onClick:d},e("common.change")),h?o.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),disabled:f,onClick:h},o.createElement(S,{name:"close",size:14})):null)):o.createElement("button",{type:"button",className:`dsh-kdbx-file-choose${p?" dsh-kdbx-file-choose-prominent":""}`,disabled:f,title:u||k,"aria-label":u||k,onClick:d},o.createElement(S,{name:"folder",size:17}),o.createElement("span",null,k)),w?o.createElement("span",{className:"dsh-kdbx-field-hint"},w):null)}function ra({checked:e,onChange:s,label:n,title:r}){return o.createElement("label",{className:"dsh-kdbx-switch",title:r},o.createElement("input",{type:"checkbox",role:"switch",checked:e,onChange:d=>s(d.target.checked)}),o.createElement("span",{className:"dsh-kdbx-switch-track","aria-hidden":"true"},o.createElement("span",null)),o.createElement("span",{className:"dsh-kdbx-switch-label"},n))}var{useCallback:Hn,useEffect:_e,useRef:da,useState:$}=a,An=/^#[0-9a-fA-F]{6}$/;function wa(e){let n=(Array.isArray(e.fields)?e.fields:[]).filter(r=>!ka.includes(r.name)).map((r,d)=>({key:`${r.name||"field"}-${d}`,name:r.name,value:r.value??"",protected:!!r.protected}));return{title:e.title??"",username:e.username??"",password:e.password??"",url:e.url??"",notes:e.notes??"",tags:(e.tags||[]).join(", "),customFields:n,groupId:e.groupId||"",expires:!!e.expires,expiryTime:cs(e.expiryTime),overrideUrl:e.overrideUrl??"",icon:e.icon??0,fgColor:e.fgColor??"",bgColor:e.bgColor??""}}async function Us(e,s,n,r){await ja(e)?n(s("common.copied")):r(s("common.copyFailed"))}function En({tt:e,vault:s,entryId:n,notify:r}){let[d,h]=$(null),[k,u]=$(0),[w,p]=$(Date.now()),[f,y]=$(""),g=da(!1),N=Hn(async()=>{if(!g.current){g.current=!0;try{let D=P(await H("totp",{vault:s.id,entryId:n}));h(D),u(Date.now()+Math.max(0,Number(D.remaining)||0)*1e3),p(Date.now()),y("")}catch(D){y(V(e,D))}finally{g.current=!1}}},[s.id,n,e]);if(_e(()=>{N();let D=setInterval(()=>p(Date.now()),500);return()=>clearInterval(D)},[N]),_e(()=>{d&&w>=k&&N()},[w,k,d,N]),f)return a.createElement("section",{className:"dsh-kdbx-totp dsh-kdbx-totp-error","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(S,{name:"clock",size:14})," ",e("totp.title")),a.createElement("div",{className:"dsh-kdbx-error-text"},e("totp.error",{message:f})));if(!d)return a.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(S,{name:"clock",size:14})," ",e("totp.title")),a.createElement(Ne,{label:e("common.loading")}));let C=Math.max(0,Math.ceil((k-w)/1e3)),m=Math.max(0,Math.min(100,C/Math.max(1,d.period)*100));return a.createElement("section",{className:"dsh-kdbx-totp","aria-label":e("totp.title")},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement(S,{name:"clock",size:14}),a.createElement("span",null,e("totp.title")),d.issuer?a.createElement("span",{className:"dsh-kdbx-muted"},"\xB7 ",d.issuer):null),a.createElement("div",{className:"dsh-kdbx-totp-row"},a.createElement("span",{className:"dsh-kdbx-totp-code"},d.code),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("totp.copy"),"aria-label":e("totp.copy"),onClick:()=>{Us(d.code,e,r,r)}},a.createElement(S,{name:"copy",size:15})),a.createElement("span",{className:"dsh-kdbx-muted"},e("totp.remaining",{seconds:C}))),a.createElement("div",{className:"dsh-kdbx-progress",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":Math.round(m)},a.createElement("span",{style:{width:`${m}%`}})))}function Is({tt:e,vault:s,entry:n,groups:r,recycleId:d,recycleAvailable:h=!0,onChanged:k,onDeleted:u,notify:w,onOpenGenerator:p,onError:f,onBackToList:y,onDirtyChange:g,saveRef:N,deleteRef:C}){let[m,D]=$(()=>wa(n)),[X,v]=$(!1),[B,j]=$(!1),[W,x]=$(""),[O,z]=$(!1),[I,me]=$(null),[be,Se]=$(!1),[oe,Me]=$(""),[A,E]=$(!1),Z=da(null),Ae=da(0),[q,Ee]=ha(e),_=!!(d&&n.groupId===d),Fe=_||!h,ye=JSON.stringify(m)!==JSON.stringify(wa(n));_e(()=>{typeof g=="function"&&g(ye)},[ye,g]),_e(()=>()=>{typeof g=="function"&&g(!1)},[g]);let se=l=>D(R=>({...R,...l})),fe=()=>{Ae.current+=1,D(l=>({...l,customFields:[...l.customFields,{key:`new-field-${Ae.current}`,name:"",value:"",protected:!1}]}))},ke=l=>{D(R=>({...R,customFields:R.customFields.filter((b,U)=>U!==l)}))},he=(l,R)=>{D(b=>({...b,customFields:b.customFields.map((U,le)=>le===l?{...U,...R}:U)}))};function Le(){let l=[],R=new Set(ka);for(let re of m.customFields){let Y=re.name.trim();if(!Y){if(re.value!=="")return{error:e("entry.fieldNameRequired")};continue}if(ka.includes(Y))return{error:e("entry.standardField",{name:Y})};if(R.has(Y))return{error:e("entry.duplicateField",{name:Y})};R.add(Y),l.push({name:Y,value:re.value,protected:!!re.protected})}if(m.expires&&!m.expiryTime)return{error:e("entry.expiryRequired")};let b=Number(m.icon);if(!Number.isInteger(b)||b<0||b>68)return{error:e("entry.iconInvalid")};for(let re of[m.fgColor,m.bgColor]){let Y=re.trim();if(Y&&!An.test(Y))return{error:e("settings.invalidColor")}}let U=new Set(l.map(re=>re.name)),Pe=(n.fields||[]).map(re=>re.name).filter(re=>!ka.includes(re)).filter(re=>!U.has(re)),Ze={fields:[{name:"Title",value:m.title},{name:"UserName",value:m.username},{name:"Password",value:m.password},{name:"URL",value:m.url},{name:"Notes",value:m.notes},...l],removeFields:Pe,tags:Ia(m.tags),expires:!!m.expires,expiryTime:m.expiryTime?ps(m.expiryTime):null,overrideUrl:m.overrideUrl.trim()||null,icon:b,fgColor:m.fgColor.trim()||null,bgColor:m.bgColor.trim()||null};return m.groupId&&m.groupId!==n.groupId&&(Ze.groupId=m.groupId),{patch:Ze}}async function ne(){if(B)return!1;x("");let l=Le();if(l.error)return x(l.error),!1;j(!0);try{let R=P(await H("updateEntry",{vault:s.id,entryId:n.id,patch:l.patch})),b=P(await we(s.id));return D(wa(R)),me(null),k(R,b),w(e("entry.saveSuccess")),!0}catch(R){return x(V(e,R)),f(R),!1}finally{j(!1)}}async function De(){x(""),j(!0);try{let l=P(await H("restoreEntry",{vault:s.id,entryId:n.id})),R=P(await we(s.id));D(wa(l)),k(l,R),w(e("entry.restoreSuccess"))}catch(l){x(V(e,l)),f(l)}finally{j(!1)}}async function Be(){let l=ia(e,n);if(await q({title:e("entry.delete"),message:_?e("entry.deletePermanentConfirm",{title:l}):h?e("entry.deleteConfirm",{title:l}):e("entry.deleteNoRecycleConfirm",{title:l}),confirmLabel:e("common.delete"),confirmTitle:e(Fe?"entry.deletePermanently":"entry.delete"),danger:!0})){x(""),j(!0);try{await H("deleteEntry",{vault:s.id,entryId:n.id,permanent:Fe});let b=P(await we(s.id));w(e("entry.deleteSuccess")),u(b)}catch(b){x(V(e,b)),f(b)}finally{j(!1)}}}async function ie(){Se(!0),Me("");try{let l=P(await H("history",{vault:s.id,entryId:n.id,reveal:!1}));me(l.history||[])}catch(l){Me(e("entry.historyLoadError",{message:V(e,l)}))}finally{Se(!1)}}function Ye(){let l=!O;z(l),l&&I===null&&ie()}async function ee(l){let R=Ta(l.times?.lastModTime||l.lastModTime)||"\u2014";if(await q({title:e("entry.history"),message:ye?e("entry.restoreHistoryUnsavedConfirm",{time:R}):e("entry.restoreHistoryConfirm",{time:R}),confirmLabel:e("entry.restoreHistory")})){x(""),j(!0);try{let U=P(await H("restoreHistory",{vault:s.id,entryId:n.id,index:l.index})),le=P(await we(s.id));D(wa(U)),k(U,le),w(e("entry.restoreHistorySuccess")),await ie()}catch(U){x(V(e,U)),f(U)}finally{j(!1)}}}async function ce(l){let R=l.target.files&&l.target.files[0];if(l.target.value="",!R)return;let b=(n.attachments||[]).some(U=>U.name===R.name);if(!(b&&!await q({title:e("entry.replaceAttachmentTitle"),message:e("entry.replaceAttachmentConfirm",{name:R.name}),confirmLabel:e("common.replace"),danger:!0}))){x(""),E(!0);try{let U=await za(R),le=P(await H("addAttachment",{vault:s.id,entryId:n.id,name:R.name,dataBase64:U,overwrite:b})),Pe=P(await we(s.id));k(le.entry,Pe),w(e("entry.attachmentAdded"))}catch(U){x(V(e,U)),f(U)}finally{E(!1)}}}async function Je(l){x("");try{let R=P(await H("getAttachment",{vault:s.id,entryId:n.id,name:l}));la(l,R.dataBase64)}catch(R){x(V(e,R)),f(R)}}async function te(l){if(await q({title:e("entry.deleteAttachment"),message:e("entry.deleteAttachmentConfirm",{name:l}),confirmLabel:e("common.delete"),danger:!0})){x(""),E(!0);try{let b=P(await H("deleteAttachment",{vault:s.id,entryId:n.id,name:l})),U=P(await we(s.id));k(b.entry,U),w(e("entry.attachmentRemoved"))}catch(b){x(V(e,b)),f(b)}finally{E(!1)}}}function Te(){if(typeof p=="function"){p(l=>{D(R=>({...R,password:l})),v(!0)});return}H("generatePassword",{length:20}).then(l=>{D(R=>({...R,password:l.value})),v(!0)}).catch(l=>x(V(e,l)))}let ve=n.attachments||[],Ve=m.overrideUrl.trim()||m.url.trim();return N&&(N.current=ne),C&&(C.current=Be),a.createElement("div",{className:"dsh-kdbx-detail-body"},a.createElement("div",{className:"dsh-kdbx-detail-top"},y?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",title:e("entry.mobileBack"),"aria-label":e("entry.mobileBack"),onClick:y},a.createElement(S,{name:"back",size:15})," ",e("common.back")):null,a.createElement("div",{className:"dsh-kdbx-detail-heading"},a.createElement("div",{className:"dsh-kdbx-detail-title"},ia(e,n)),a.createElement("div",{className:"dsh-kdbx-muted"},n.times?.lastModTime?e("entry.modified",{time:Ta(n.times.lastModTime)}):""))),a.createElement("div",{className:"dsh-kdbx-detail-scroll"},W?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},W):null,a.createElement(ae,{label:e("entry.title")},a.createElement("input",{className:"dsh-kdbx-input",value:m.title,onChange:l=>se({title:l.target.value}),autoComplete:"off"})),a.createElement(ae,{label:e("entry.username")},a.createElement("input",{className:"dsh-kdbx-input",value:m.username,onChange:l=>se({username:l.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("entry.password")),a.createElement("div",{className:"dsh-kdbx-input-row"},a.createElement("div",{className:"dsh-kdbx-input-with-actions"},a.createElement("input",{className:"dsh-kdbx-input",type:X?"text":"password","aria-label":e("entry.password"),value:m.password,onChange:l=>se({password:l.target.value}),autoComplete:"new-password",spellCheck:!1}),a.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e(X?"entry.hidePassword":"entry.showPassword"),"aria-label":e(X?"entry.hidePassword":"entry.showPassword"),onClick:()=>v(l=>!l)},a.createElement(S,{name:X?"eyeOff":"eye",size:15})),a.createElement("button",{type:"button",className:"dsh-kdbx-inline-icon",title:e("entry.copyPassword"),"aria-label":e("entry.copyPassword"),onClick:()=>{Us(m.password,e,w,x)},disabled:!m.password},a.createElement(S,{name:"copy",size:15}))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:Te},a.createElement(S,{name:"refresh",size:14})," ",e("entry.generate"))),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("entry.markedProtected"))),a.createElement(ae,{label:e("entry.url")},a.createElement("div",{className:"dsh-kdbx-input-row"},a.createElement("input",{className:"dsh-kdbx-input",value:m.url,onChange:l=>se({url:l.target.value}),autoComplete:"off",spellCheck:!1}),/^https?:\/\//i.test(Ve)?a.createElement("a",{className:"dsh-kdbx-btn",href:Ve,target:"_blank",rel:"noreferrer",title:e("entry.openUrl")},a.createElement(S,{name:"file",size:14})," ",e("common.open")):null)),a.createElement(ae,{label:e("entry.notes")},a.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:m.notes,onChange:l=>se({notes:l.target.value})})),a.createElement("div",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,e("entry.customFields")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("entry.addField"),"aria-label":e("entry.addField"),onClick:fe},a.createElement(S,{name:"plus",size:13})," ",e("common.add"))),m.customFields.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.addField")):m.customFields.map((l,R)=>a.createElement("div",{className:"dsh-kdbx-custom-field",key:l.key},a.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-custom-name",placeholder:e("entry.fieldName"),"aria-label":e("entry.fieldName"),value:l.name,onChange:b=>he(R,{name:b.target.value}),autoComplete:"off",spellCheck:!1}),a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.fieldValue"),"aria-label":e("entry.fieldValue"),type:l.protected?"password":"text",value:l.value,onChange:b=>he(R,{value:b.target.value}),autoComplete:"off",spellCheck:!1}),a.createElement("label",{className:"dsh-kdbx-check dsh-kdbx-custom-protected"},a.createElement("input",{type:"checkbox",checked:l.protected,onChange:b=>he(R,{protected:b.target.checked})}),a.createElement("span",null,e("entry.fieldProtected"))),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.remove"),"aria-label":e("common.remove"),onClick:()=>ke(R)},a.createElement(S,{name:"close",size:14}))))),a.createElement(ae,{label:e("entry.tags"),hint:e("entry.tagsPlaceholder")},a.createElement("input",{className:"dsh-kdbx-input",value:m.tags,onChange:l=>se({tags:l.target.value}),autoComplete:"off"})),a.createElement(ae,{label:e("entry.group")},a.createElement("select",{className:"dsh-kdbx-input",value:m.groupId,onChange:l=>se({groupId:l.target.value})},(r||[]).map(l=>a.createElement("option",{key:l.id,value:l.id,disabled:l.isRecycleBin&&l.id!==n.groupId},`${"\xA0".repeat(Math.max(0,(l.depth||0)*2))}${l.name||"\u2014"}${l.isRecycleBin?` (${e("tree.recycle")})`:""}`)))),a.createElement("div",{className:"dsh-kdbx-expiry-row"},a.createElement("label",{className:"dsh-kdbx-check"},a.createElement("input",{type:"checkbox",checked:m.expires,onChange:l=>se({expires:l.target.checked})}),a.createElement("span",null,e("entry.expires"))),a.createElement("input",{className:"dsh-kdbx-input",type:"datetime-local","aria-label":e("entry.expiryTime"),value:m.expiryTime,disabled:!m.expires,onChange:l=>se({expiryTime:l.target.value})})),a.createElement("details",{className:"dsh-kdbx-advanced"},a.createElement("summary",null,e("entry.advanced")),a.createElement(ae,{label:e("entry.overrideUrl")},a.createElement("input",{className:"dsh-kdbx-input",value:m.overrideUrl,onChange:l=>se({overrideUrl:l.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("entry.icon")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"68",value:m.icon,onChange:l=>se({icon:l.target.value})})),a.createElement(ae,{label:e("entry.fgColor")},a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:m.fgColor,onChange:l=>se({fgColor:l.target.value}),autoComplete:"off",spellCheck:!1})),a.createElement(ae,{label:e("entry.bgColor")},a.createElement("input",{className:"dsh-kdbx-input",placeholder:e("entry.colorPlaceholder"),value:m.bgColor,onChange:l=>se({bgColor:l.target.value}),autoComplete:"off",spellCheck:!1})))),n.hasTotp?a.createElement(En,{tt:e,vault:s,entryId:n.id,notify:w}):null,a.createElement("section",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,a.createElement(S,{name:"file",size:14})," ",e("entry.attachments")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:A,title:e("entry.addAttachment"),"aria-label":e("entry.addAttachment"),onClick:()=>Z.current?.click()},A?a.createElement(Ne,{label:e("entry.uploading")}):a.createElement(a.Fragment,null,a.createElement(S,{name:"upload",size:13})," ",e("common.attach"))),a.createElement("input",{ref:Z,type:"file",className:"dsh-kdbx-hidden-input",onChange:l=>{ce(l)}})),ve.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.noAttachments")):a.createElement("div",{className:"dsh-kdbx-attachment-list"},ve.map(l=>a.createElement("div",{className:"dsh-kdbx-attachment-row",key:l.name},a.createElement("div",{className:"dsh-kdbx-attachment-name"},a.createElement(S,{name:"file",size:14}),a.createElement("span",{title:l.name},l.name),a.createElement("span",{className:"dsh-kdbx-muted"},ba(l.size))),a.createElement("div",{className:"dsh-kdbx-row-actions"},a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.download"),"aria-label":`${e("entry.download")} ${l.name}`,onClick:()=>{Je(l.name)}},a.createElement(S,{name:"download",size:14})),a.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("entry.deleteAttachment"),"aria-label":`${e("entry.deleteAttachment")} ${l.name}`,disabled:A,onClick:()=>{te(l.name)}},a.createElement(S,{name:"trash",size:14}))))))),a.createElement("section",{className:"dsh-kdbx-section"},a.createElement("div",{className:"dsh-kdbx-section-title"},a.createElement("span",null,a.createElement(S,{name:"clock",size:14})," ",e("entry.history")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e(O?"common.close":"entry.historyLoad"),"aria-label":e(O?"common.close":"entry.historyLoad"),onClick:Ye},e(O?"common.close":"entry.history"))),O?be?a.createElement(Ne,{label:e("common.loading")}):oe?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},oe):!I||I.length===0?a.createElement("div",{className:"dsh-kdbx-muted"},e("entry.historyEmpty")):a.createElement("div",{className:"dsh-kdbx-history-list"},I.map(l=>a.createElement("div",{className:"dsh-kdbx-history-row",key:l.index},a.createElement("div",null,a.createElement("div",null,Ta(l.times?.lastModTime||l.lastModTime)||`#${l.index+1}`),a.createElement("div",{className:"dsh-kdbx-muted"},ia(e,l))),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:B,onClick:()=>{ee(l)}},e("entry.restoreHistory"))))):null)),a.createElement("div",{className:"dsh-kdbx-detail-footer"},a.createElement("div",{className:"dsh-kdbx-detail-footer-left"},_?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:B,title:e("entry.restore"),"aria-label":e("entry.restore"),onClick:()=>{De()}},a.createElement(S,{name:"unlock",size:14})," ",e("common.restore")):null),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:B,title:e("entry.save"),"aria-label":e("entry.save"),onClick:()=>{ne()}},B?a.createElement(Ne,{label:e("entry.saving")}):a.createElement(a.Fragment,null,a.createElement(S,{name:"save",size:14})," ",e("common.save")))),Ee)}function Ls(e){return{name:e.name||"",notes:e.notes||"",tags:(e.tags||[]).join(", "),parentId:e.parentId||""}}function js({tt:e,vault:s,group:n,groups:r,recycleId:d,recycleAvailable:h=!0,onChanged:k,onDeleted:u,notify:w,onError:p,onBackToList:f,onDirtyChange:y,saveRef:g}){let[N,C]=$(()=>Ls(n)),[m,D]=$(!1),[X,v]=$(""),[B,j]=ha(e),W=!!(d&&n.parentId===d),x=W||!h,O=!!n.isRoot,z=!!n.isRecycleBin,I=(r||[]).filter(A=>A.id!==n.id),me=JSON.stringify(N)!==JSON.stringify(Ls(n));_e(()=>{typeof y=="function"&&y(me)},[me,y]),_e(()=>()=>{typeof y=="function"&&y(!1)},[y]);async function be(){if(m)return!1;if(v(""),!N.name.trim())return v(e("group.nameRequired")),!1;D(!0);try{let A={name:N.name.trim(),notes:N.notes,tags:Ia(N.tags)};!O&&!z&&N.parentId&&N.parentId!==n.parentId&&(A.parentId=N.parentId),await H("updateGroup",{vault:s.id,groupId:n.id,patch:A});let E=P(await we(s.id));return k(E),w(e("group.saveSuccess")),!0}catch(A){return v(V(e,A)),p(A),!1}finally{D(!1)}}async function Se(){let A=n.name||e("group.title");if(await B({title:e("group.delete"),message:W?e("group.deletePermanentConfirm",{name:A}):h?e("group.deleteConfirm",{name:A}):e("group.deleteNoRecycleConfirm",{name:A}),confirmLabel:e("common.delete"),confirmTitle:e(x?"group.deletePermanently":"group.delete"),danger:!0})){v(""),D(!0);try{await H("deleteGroup",{vault:s.id,groupId:n.id,permanent:x});let Z=P(await we(s.id));w(e("group.deleteSuccess")),u(Z,n.id)}catch(Z){v(V(e,Z)),p(Z)}finally{D(!1)}}}async function oe(){v(""),D(!0);try{await H("restoreGroup",{vault:s.id,groupId:n.id});let A=P(await we(s.id));k(A),w(e("group.restoreSuccess"))}catch(A){v(V(e,A)),p(A)}finally{D(!1)}}async function Me(){if(await B({title:e("group.emptyRecycle"),message:e("group.emptyRecycleConfirm"),confirmLabel:e("common.empty"),confirmTitle:e("group.emptyRecycle"),danger:!0})){v(""),D(!0);try{let E=P(await H("emptyRecycleBin",{vault:s.id})),Z=P(await we(s.id));k(Z),w(e("group.emptySuccess",{entries:E.removedEntries||0,groups:E.removedGroups||0}))}catch(E){v(V(e,E)),p(E)}finally{D(!1)}}}return g&&(g.current=be),a.createElement("div",{className:"dsh-kdbx-detail-body"},a.createElement("div",{className:"dsh-kdbx-detail-top"},f?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-mobile-back",title:e("entry.mobileBack"),"aria-label":e("entry.mobileBack"),onClick:f},a.createElement(S,{name:"back",size:15})," ",e("common.back")):null,a.createElement("div",{className:"dsh-kdbx-detail-heading"},a.createElement("div",{className:"dsh-kdbx-detail-title"},a.createElement(S,{name:z?"trash":"folder",size:18}),z?e("group.recycle"):n.name||e("group.title")),a.createElement("div",{className:"dsh-kdbx-muted"},e("group.directEntries",{count:n.directEntryCount??0})," \xB7 ",e("group.totalEntries",{count:n.totalEntryCount??0})))),a.createElement("div",{className:"dsh-kdbx-detail-scroll"},X?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},X):null,a.createElement(ae,{label:e("group.title")},a.createElement("input",{className:"dsh-kdbx-input",value:N.name,onChange:A=>C(E=>({...E,name:A.target.value})),autoComplete:"off"})),a.createElement(ae,{label:e("group.notes")},a.createElement("textarea",{className:"dsh-kdbx-input dsh-kdbx-textarea",rows:4,value:N.notes,onChange:A=>C(E=>({...E,notes:A.target.value}))})),a.createElement(ae,{label:e("group.tags"),hint:e("entry.tagsPlaceholder")},a.createElement("input",{className:"dsh-kdbx-input",value:N.tags,onChange:A=>C(E=>({...E,tags:A.target.value})),autoComplete:"off"})),!O&&!z?a.createElement(ae,{label:e("group.parent")},a.createElement("select",{className:"dsh-kdbx-input",value:N.parentId,onChange:A=>C(E=>({...E,parentId:A.target.value}))},I.map(A=>a.createElement("option",{key:A.id,value:A.id,disabled:A.isRecycleBin},`${"\xA0".repeat(Math.max(0,(A.depth||0)*2))}${A.name||"\u2014"}`)))):null),a.createElement("div",{className:"dsh-kdbx-detail-footer"},a.createElement("div",{className:"dsh-kdbx-detail-footer-left"},W?a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:m,title:e("group.restore"),"aria-label":e("group.restore"),onClick:()=>{oe()}},a.createElement(S,{name:"unlock",size:14})," ",e("common.restore")):null,z?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:m,title:e("group.emptyRecycle"),"aria-label":e("group.emptyRecycle"),onClick:()=>{Me()}},a.createElement(S,{name:"trash",size:14})," ",e("common.empty")):null,!O&&!z?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:m,title:e(x?"group.deletePermanently":"group.delete"),"aria-label":e(x?"group.deletePermanently":"group.delete"),onClick:()=>{Se()}},a.createElement(S,{name:"trash",size:14})," ",e("common.delete")):null),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:m,title:e("group.save"),"aria-label":e("group.save"),onClick:()=>{be()}},m?a.createElement(Ne,{label:e("common.saving")}):a.createElement(a.Fragment,null,a.createElement(S,{name:"save",size:14})," ",e("common.save")))),j)}var as={mode:"password",length:20,lowercase:!0,uppercase:!0,digits:!0,symbols:!0,excludeAmbiguous:!1,words:5,separator:"-",capitalize:!1,includeNumber:!1};function Pn(e){let s=Math.max(0,Number(e)||0),n=Math.min(100,Math.max(6,Math.round(s/128*100)));return s<45?{key:"gen.strengthWeak",level:"weak",percent:n}:s<70?{key:"gen.strengthFair",level:"fair",percent:n}:s<100?{key:"gen.strengthStrong",level:"strong",percent:n}:{key:"gen.strengthVeryStrong",level:"very",percent:n}}function Os({label:e,value:s,min:n,max:r,onChange:d}){let h=Number(s),k=Number.isFinite(h)?Math.max(n,Math.min(r,Math.round(h))):n;return a.createElement("label",{className:"dsh-kdbx-generator-slider"},a.createElement("span",{className:"dsh-kdbx-generator-slider-head"},a.createElement("span",{className:"dsh-kdbx-field-label"},e),a.createElement("span",{className:"dsh-kdbx-generator-slider-value"},k)),a.createElement("input",{className:"dsh-kdbx-range",type:"range",min:n,max:r,step:1,value:k,"aria-label":e,onChange:u=>d(Number(u.target.value))}))}function Gs({tt:e,onClose:s,onUse:n,notify:r}){let[d,h]=$(as),k=da(as);k.current=d;let[u,w]=$(null),[p,f]=$(!1),[y,g]=$(""),N=da(0),C=da(null);async function m(x){if(x.mode!=="passphrase"&&!x.lowercase&&!x.uppercase&&!x.digits&&!x.symbols){N.current+=1,f(!1),w(null),g(e("gen.needClass"));return}let O=++N.current;f(!0),g("");try{let z=P(await H("generatePassword",{mode:x.mode,length:x.length,lowercase:x.lowercase,uppercase:x.uppercase,digits:x.digits,symbols:x.symbols,excludeAmbiguous:x.excludeAmbiguous,words:x.words,separator:x.separator,capitalize:x.capitalize,includeNumber:x.includeNumber}));if(O!==N.current)return;w(z)}catch(z){if(O!==N.current)return;w(null),g(e("gen.error",{message:V(e,z)}))}finally{O===N.current&&f(!1)}}_e(()=>(m(as),()=>{N.current+=1,C.current&&clearTimeout(C.current)}),[]);function D(x){C.current&&clearTimeout(C.current),C.current=setTimeout(()=>{C.current=null,m(x)},150)}function X(x,O){let z={...k.current,[x]:O};k.current=z,h(z),N.current+=1,f(!0),g(""),D(z)}function v(){C.current&&(clearTimeout(C.current),C.current=null),m(k.current)}async function B(){!u||!u.value||(typeof n=="function"&&n(u.value),s())}let j=u?Pn(u.entropyBits):null,W=!!(u&&u.value)&&!p;return a.createElement(ta,{title:e("gen.title"),onClose:s,tt:e,footer:a.createElement(a.Fragment,null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:s},e("common.close")),a.createElement("button",{type:"button",className:`dsh-kdbx-btn${typeof n=="function"?"":" dsh-kdbx-btn-primary"}`,disabled:!W,onClick:()=>{ja(u.value).then(x=>r(e(x?"gen.copied":"common.copyFailed")))}},a.createElement(S,{name:"copy",size:14})," ",e("common.copy")),typeof n=="function"?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:!W,title:e("gen.use"),"aria-label":e("gen.use"),onClick:()=>{B()}},e("common.use")):null)},a.createElement("div",{className:"dsh-kdbx-tabs",role:"tablist"},a.createElement("button",{type:"button",role:"tab","aria-selected":d.mode==="password",title:e("gen.modePassword"),"aria-label":e("gen.modePassword"),className:`dsh-kdbx-tab${d.mode==="password"?" dsh-kdbx-tab-active":""}`,onClick:()=>X("mode","password")},e("gen.modePasswordShort")),a.createElement("button",{type:"button",role:"tab","aria-selected":d.mode==="passphrase",title:e("gen.modePassphrase"),"aria-label":e("gen.modePassphrase"),className:`dsh-kdbx-tab${d.mode==="passphrase"?" dsh-kdbx-tab-active":""}`,onClick:()=>X("mode","passphrase")},e("gen.modePassphrase"))),y?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},y):null,a.createElement("div",{className:"dsh-kdbx-generator-result","aria-live":"polite","aria-busy":p?"true":void 0},a.createElement("div",{className:"dsh-kdbx-generator-result-head"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("gen.result")),a.createElement("div",{className:"dsh-kdbx-generator-result-actions"},p?a.createElement(Ne,{label:e("gen.generating")}):null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-generator-again",disabled:p,title:e("gen.anotherTitle"),"aria-label":e("gen.anotherTitle"),onClick:v},a.createElement(S,{name:"refresh",size:12})," ",e("gen.another")))),a.createElement("div",{className:`dsh-kdbx-generator-value${p?" dsh-kdbx-generator-value-busy":""}`},u?.value||"\u2014"),u?a.createElement("div",{className:"dsh-kdbx-generator-meta"},a.createElement("span",null,e("gen.entropy",{bits:u.entropyBits})),a.createElement("span",null,e("gen.lengthInfo",{length:u.length})),j?a.createElement("span",{className:"dsh-kdbx-generator-strength","data-level":j.level},e(j.key)):null):null,j?a.createElement("div",{className:"dsh-kdbx-generator-meter","aria-hidden":"true"},a.createElement("span",{"data-level":j.level,style:{width:`${j.percent}%`}})):null),d.mode==="password"?a.createElement(a.Fragment,null,a.createElement(Os,{label:e("gen.length"),value:d.length,min:4,max:256,onChange:x=>X("length",x)}),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement(ra,{label:e("gen.lowercaseShort"),title:e("gen.lowercase"),checked:d.lowercase,onChange:x=>X("lowercase",x)}),a.createElement(ra,{label:e("gen.uppercaseShort"),title:e("gen.uppercase"),checked:d.uppercase,onChange:x=>X("uppercase",x)}),a.createElement(ra,{label:e("gen.digits"),title:e("gen.digits"),checked:d.digits,onChange:x=>X("digits",x)}),a.createElement(ra,{label:e("gen.symbols"),title:e("gen.symbols"),checked:d.symbols,onChange:x=>X("symbols",x)}),a.createElement(ra,{label:e("gen.excludeAmbiguousShort"),title:e("gen.excludeAmbiguous"),checked:d.excludeAmbiguous,onChange:x=>X("excludeAmbiguous",x)}))):a.createElement(a.Fragment,null,a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(Os,{label:e("gen.words"),value:d.words,min:2,max:20,onChange:x=>X("words",x)}),a.createElement(ae,{label:e("gen.separator")},a.createElement("input",{className:"dsh-kdbx-input",maxLength:8,value:d.separator,onChange:x=>X("separator",x.target.value)}))),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement(ra,{label:e("gen.capitalizeShort"),title:e("gen.capitalize"),checked:d.capitalize,onChange:x=>X("capitalize",x)}),a.createElement(ra,{label:e("gen.includeNumberShort"),title:e("gen.includeNumber"),checked:d.includeNumber,onChange:x=>X("includeNumber",x)}))))}function ss(e){let s=String(e||"").toLowerCase();return s.includes("argon2id")?"argon2id":s.includes("argon2d")?"argon2d":"aes"}var Mn=new Set(["cleanup","setVersion","setKdf","merge","mergeUploaded"]);function Vs({tt:e,config:s,onConfigChange:n,notify:r,onClose:d}){let[h,k]=$(String(s?.autoLockMinutes??15)),[u,w]=$(!1),[p,f]=$("");_e(()=>{k(String(s?.autoLockMinutes??15))},[s?.autoLockMinutes]);async function y(){let g=Number(h);if(!Number.isInteger(g)||g<0||g>1440){f(e("settings.autoLockInvalid"));return}w(!0),f("");try{let N=P(await H("updateSettings",{autoLockMinutes:g}));N&&N.config&&n?.(N.config),Ts(g),r?.(e("settings.autoLockSaved")),d?.()}catch(N){f(V(e,N))}finally{w(!1)}}return a.createElement(ta,{title:e("settings.pluginTitle"),onClose:d,tt:e,footer:a.createElement(a.Fragment,null,a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:u,onClick:d},e("common.close")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:u,onClick:()=>{y()}},u?a.createElement(Ne,{label:e("common.saving")}):e("common.save")))},p?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},p):null,a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.general")),a.createElement(ae,{label:e("settings.autoLock")},a.createElement("input",{className:"dsh-kdbx-input",type:"number",min:"0",max:"1440",step:"1",value:h,onChange:g=>{k(g.target.value),p&&f("")},style:{maxWidth:160}})),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.autoLockHint"))))}function $s({tt:e,vault:s,config:n,onQueueDownload:r,onClose:d,onChanged:h,onReloaded:k,notify:u,onError:w}){let[p,f]=$(s),[y,g]=$(!1),[N,C]=$(""),[m,D]=$(null),[X,v]=$(""),[B,j]=$(""),[W,x]=$(null),[O,z]=$(null),[I,me]=$(!1),[be,Se]=$(!1),[oe,Me]=$(!1),[A,E]=$(p.version?.major||4),[Z,Ae]=$(ss(p.kdf?.algorithm)),[q,Ee]=$(null),[_,Fe]=$(""),[ye,se]=$(null),fe=da(null),ke=da(null),he=Aa(s.id),Le=qa(),ne=!!p.managed;_e(()=>{E(p.version?.major||4),Ae(ss(p.kdf?.algorithm))},[p.version?.major,p.kdf?.algorithm]),_e(()=>{m&&(fe.current?.scrollIntoView?.({block:"nearest"}),ke.current?.focus?.())},[m]);async function De(){try{if(I){if(ne)return;let b=String(he?.fileName||p.fileName||"vault.kdbx").replace(/\.kdbx$/i,"")||"vault",U=await gs({suggestedName:`${b}.key`,description:e("local.keyFileDescription")});U&&z(U)}else{let b=await sa({description:e("local.keyFileDescription")});if(!b)return;if(b.file.size>1024*1024){C(e("errors.keyfile"));return}x(b)}}catch(b){C(V(e,b))}}async function Be(){try{let b=await sa({description:e("local.mergeDescription"),extensions:[".kdbx"]});b&&Ee(b)}catch(b){C(V(e,b))}}async function ie(){try{let b=await sa({description:e("local.keyFileDescription")});if(!b)return;if(b.file.size>1024*1024){C(e("errors.keyfile"));return}se(b)}catch(b){C(V(e,b))}}function Ye(b){me(b),x(null),b||z(null)}async function ee(){let b=P(await H("info",{vault:s.id}));return f(b),h(b),b}async function ce(b,U,{save:le=!1,successKey:Pe,messageParams:Ke={},refresh:Ze=!0,reloadView:re=!1}={}){g(!0),C(""),D(null);try{return await H(b,{vault:s.id,...U}),le?await we(s.id):Mn.has(b)&&await Ea(s.id),Ze&&await ee(),u(e(Pe,Ke)),re&&k?.(),!0}catch(Y){return C(V(e,Y)),w(Y),!1}finally{g(!1)}}async function Je(){if(oe&&X){C(e("settings.passwordConflict"));return}if(X!==B){C(e("settings.passwordMismatch"));return}if(!X&&!oe&&!W&&!be&&!I){C(e("settings.needChange"));return}g(!0),C("");try{let b=!I&&W?await Xe(W.file):void 0,U=await H("changeCredentials",{vault:s.id,newPassword:oe?"":X||void 0,keyFileBase64:b,generateKeyFile:I,removeKeyFile:be}),le=P(U);if(await Ea(s.id),ne)As(le.path||s.path,le.keyFile?.path||null);else if(le.generatedKeyFile){let Pe=!1;if(O?.handle)try{await Ha(O.handle,le.generatedKeyFile.dataBase64),Pe=!0}catch{Pe=!1}Pe||r?.({fileName:le.generatedKeyFile.fileName,dataBase64:le.generatedKeyFile.dataBase64,message:e("download.keyFileHint",{name:le.generatedKeyFile.fileName})})}await ee(),v(""),j(""),x(null),z(null),me(!1),Se(!1),Me(!1),u(e("settings.credentialsSuccess"))}catch(b){C(V(e,b)),w(b)}finally{g(!1)}}async function te(){g(!0),C(""),D(null);try{await H("forgetCredential",{vault:s.id}),await ee(),u(e("settings.forgetSuccess"))}catch(b){C(V(e,b)),w(b)}finally{g(!1)}}async function Te(){g(!0),C(""),D(null);try{if(!(p.temporary||he?await Pa(s.id,{force:!0}):P(await H("reload",{vault:s.id,force:!0}))))return;await ee(),k?.(),u(e("settings.reloadSuccess"))}catch(b){C(V(e,b)),w(b)}finally{g(!1)}}async function ve(){if(!q){C(e("settings.mergePathRequired"));return}let b=Number(n&&n.maxUploadBytes)||0;if(b&&q.file.size>b){C(e("errors.uploadTooLarge",{limit:ba(b)}));return}g(!0),C(""),D(null);try{let U=await Xe(q.file),le=ye?await Xe(ye.file):void 0;await H("mergeUploaded",{vault:s.id,fileName:q.fileName,dataBase64:U,password:_||void 0,keyFileBase64:le}),await Ea(s.id),await ee(),u(e("settings.mergeSuccess")),Fe(""),se(null),Ee(null),k?.()}catch(U){C(V(e,U)),w(U)}finally{g(!1)}}let Ve=hs(e,p.kdf),l=p.version?.major===3,R=!!(p.recycleBinEnabled&&p.recycleBinId);return a.createElement(ta,{title:e("settings.title"),onClose:d,tt:e,wide:!0,footer:a.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:d},e("settings.close"))},N?a.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},N):null,m?a.createElement("div",{ref:fe,className:"dsh-kdbx-warning-block",role:"alertdialog","aria-label":e("common.confirmTitle")},a.createElement("div",null,a.createElement(S,{name:"warning",size:16})," ",m.message),a.createElement("div",{className:"dsh-kdbx-warning-actions"},a.createElement("button",{ref:ke,type:"button",className:"dsh-kdbx-btn",disabled:y,onClick:()=>D(null)},e("common.cancel")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:y,title:m.confirmTitle||m.confirmLabel,"aria-label":m.confirmTitle||m.confirmLabel,onClick:()=>{m.run()}},m.confirmLabel))):null,a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.overview")),a.createElement("div",{className:"dsh-kdbx-kv"},a.createElement("div",null,a.createElement("span",null,e("settings.name")),a.createElement("strong",null,p.name||e("entry.untitled"))),a.createElement("div",null,a.createElement("span",null,e("settings.path")),a.createElement("code",{title:p.temporary?p.fileName:p.path},p.temporary?e("settings.temporaryCopy"):p.path)),p.keyFile?a.createElement("div",null,a.createElement("span",null,e("settings.keyFile")),a.createElement("code",{title:p.keyFile.path},p.keyFile.path)):null,he?a.createElement("div",null,a.createElement("span",null,e("settings.localFile")),a.createElement("strong",null,`${he.fileName} \xB7 ${he.handle?e("settings.localFileHandle"):e("settings.localFilePending")}`)):null,a.createElement("div",null,a.createElement("span",null,e("settings.format")),a.createElement("strong",null,p.format)),a.createElement("div",null,a.createElement("span",null,e("settings.kdf")),a.createElement("strong",null,Ve)),a.createElement("div",null,a.createElement("span",null,e("settings.cipher")),a.createElement("strong",null,p.cipher)),a.createElement("div",null,a.createElement("span",null,e("settings.entries")),a.createElement("strong",null,p.entryCount)),a.createElement("div",null,a.createElement("span",null,e("settings.groups")),a.createElement("strong",null,p.groupCount)),a.createElement("div",null,a.createElement("span",null,e("settings.savedCredential")),a.createElement("strong",null,p.savedCredential?e("settings.savedYes"):e("settings.savedNo")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},Ra(e,n))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.credentials")),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("settings.newPassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:X,autoComplete:"new-password",onChange:b=>v(b.target.value)})),a.createElement(ae,{label:e("settings.confirmPassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:B,autoComplete:"new-password",onChange:b=>j(b.target.value)}))),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement("label",{className:"dsh-kdbx-check",title:e("settings.removePassword")},a.createElement("input",{type:"checkbox",checked:oe,onChange:b=>Me(b.target.checked)}),a.createElement("span",null,e("settings.removePasswordShort"))),a.createElement("label",{className:"dsh-kdbx-check",title:e("settings.removeKeyFile")},a.createElement("input",{type:"checkbox",checked:be,onChange:b=>Se(b.target.checked)}),a.createElement("span",null,e("settings.removeKeyFileShort")))),I?ne?a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):Le?a.createElement(pa,{tt:e,label:e("panel.keyFileTarget"),value:O?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{De()},onClear:O?()=>z(null):void 0,chooseLabel:e("common.choose"),chooseTitle:e("panel.chooseKeyFileTarget"),hint:O?void 0:e("panel.keyFileSaveHint"),disabled:y}):a.createElement("div",{className:"dsh-kdbx-field"},a.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),a.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHint"))):a.createElement(pa,{tt:e,label:e("settings.newKeyFile"),value:W?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{De()},onClear:W?()=>x(null):void 0,chooseLabel:e("common.choose"),chooseTitle:e("panel.chooseKeyFile"),disabled:y}),a.createElement("div",{className:"dsh-kdbx-check-grid"},a.createElement("label",{className:"dsh-kdbx-check",title:e("settings.generateKeyFile")},a.createElement("input",{type:"checkbox",checked:I,onChange:b=>Ye(b.target.checked)}),a.createElement("span",null,e("common.generate")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.credentialsHint")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:y,title:e("settings.applyCredentials"),"aria-label":e("settings.applyCredentials"),onClick:()=>{Je()}},y?a.createElement(Ne,{label:e("common.saving")}):e("common.update"))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.formatKdf")),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("settings.version")},a.createElement("select",{className:"dsh-kdbx-input",value:A,onChange:b=>E(Number(b.target.value))},a.createElement("option",{value:4},"KDBX 4"),a.createElement("option",{value:3},"KDBX 3"))),a.createElement(ae,{label:e("settings.kdfSelect"),hint:l?e("settings.kdfUnavailable3"):void 0},a.createElement("select",{className:"dsh-kdbx-input",value:l?"aes":Z,disabled:l,onChange:b=>Ae(b.target.value)},a.createElement("option",{value:"argon2id"},"Argon2id"),a.createElement("option",{value:"argon2d"},"Argon2d"),a.createElement("option",{value:"aes"},"AES-KDF")))),a.createElement("div",{className:"dsh-kdbx-field-hint"},e("settings.formatHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:y||A===(p.version?.major||4),title:e("settings.applyVersion"),"aria-label":e("settings.applyVersion"),onClick:()=>{ce("setVersion",{version:A},{successKey:"settings.versionSuccess"})}},e("common.apply")),a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:y||l||Z===ss(p.kdf?.algorithm),title:e("settings.applyKdf"),"aria-label":e("settings.applyKdf"),onClick:()=>{ce("setKdf",{kdf:Z},{successKey:"settings.kdfSuccess"})}},e("common.apply")))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.maintenance")),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.cleanupHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:y,title:e("settings.cleanup"),"aria-label":e("settings.cleanup"),onClick:()=>D({message:e("settings.confirmCleanup"),confirmLabel:e("settings.confirm"),run:()=>ce("cleanup",{},{successKey:"settings.cleanupSuccess"})})},e("common.cleanup")),R?a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-danger",disabled:y,title:e("settings.emptyRecycle"),"aria-label":e("settings.emptyRecycle"),onClick:()=>D({message:e("settings.confirmEmpty"),confirmLabel:e("settings.confirm"),run:()=>ce("emptyRecycleBin",{},{save:!0,successKey:"settings.emptySuccess",reloadView:!0})})},e("common.empty")):a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:y,title:e("settings.createRecycle"),"aria-label":e("settings.createRecycle"),onClick:()=>{ce("createRecycleBin",{},{save:!0,successKey:"settings.createRecycleSuccess"})}},e("common.create"))),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.reloadHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:y,title:e("settings.reload"),"aria-label":e("settings.reload"),onClick:()=>D({message:e("settings.confirmReload"),confirmLabel:e("settings.confirm"),run:()=>Te()})},a.createElement(S,{name:"refresh",size:14})," ",e("common.reload"))),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.forgetCredentialHint")),a.createElement("div",{className:"dsh-kdbx-button-row"},a.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:y||!p.savedCredential,title:e("settings.forgetCredential"),"aria-label":e("settings.forgetCredential"),onClick:()=>D({message:e("settings.confirmForget"),confirmLabel:e("settings.confirm"),run:()=>te()})},e("common.remove")))),a.createElement("section",{className:"dsh-kdbx-settings-section"},a.createElement("h3",{className:"dsh-kdbx-settings-heading"},e("settings.merge")),a.createElement("div",{className:"dsh-kdbx-muted"},e("settings.mergeHint")),a.createElement(pa,{tt:e,label:e("settings.mergePath"),value:q?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{Be()},onClear:q?()=>Ee(null):void 0,chooseLabel:e("common.choose"),chooseTitle:e("settings.mergePath"),disabled:y}),a.createElement("div",{className:"dsh-kdbx-form-grid"},a.createElement(ae,{label:e("settings.mergePassword")},a.createElement("input",{className:"dsh-kdbx-input",type:"password",value:_,onChange:b=>Fe(b.target.value),autoComplete:"off"})),a.createElement(pa,{tt:e,label:e("settings.mergeKeyFile"),value:ye?.fileName||"",detail:e("local.deviceFile"),onChoose:()=>{ie()},onClear:ye?()=>se(null):void 0,chooseLabel:e("common.choose"),chooseTitle:e("panel.chooseKeyFile"),disabled:y})),a.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:y,title:e("settings.mergeButton"),"aria-label":e("settings.mergeButton"),onClick:()=>{ve()}},e("common.merge"))))}var Xs={"panel.title":"\u5BC6\u7801\u5E93","panel.subtitle":"\u672C\u5730 KeePass KDBX \u6570\u636E\u5E93","panel.unlockTitle":"\u89E3\u9501\u5BC6\u7801\u5E93","panel.unlockSubtitle":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u6253\u5F00 KDBX \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host\uFF0C\u9ED8\u8BA4\u4EC5\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.recent":"\u6700\u8FD1\u4F7F\u7528","panel.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u4F7F\u7528\u7684\u5BC6\u7801\u5E93","panel.openVaults":"\u5DF2\u89E3\u9501\u7684\u5BC6\u7801\u5E93","panel.useVault":"\u5207\u6362","panel.tabUnlock":"\u89E3\u9501","panel.tabCreate":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.newVaultAction":"\u65B0\u5EFA\u5BC6\u7801\u5E93","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"\u8BF7\u5148\u9009\u62E9 KDBX \u6587\u4EF6","panel.passwordPlaceholder":"\u8F93\u5165\u4E3B\u5BC6\u7801","panel.keyFilePlaceholder":"\u5BC6\u94A5\u6587\u4EF6\u8DEF\u5F84\uFF08\u53EF\u9009\uFF09","panel.remember":"\u8BB0\u4F4F\u4E3B\u5BC6\u7801\uFF08\u4F9B\u4EE3\u7406\u5DE5\u5177\u89E3\u9501\uFF09","panel.rememberHint":"\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u5B57\u8282\u4F1A\u5199\u5165\u672C\u673A DSH \u51ED\u636E\u5E93\uFF0C\u4EE5\u4FBF\u4EE3\u7406\u5DE5\u5177\u514D\u5BC6\u89E3\u9501\u6B64\u6587\u4EF6\uFF1B\u4E0D\u52FE\u9009\u5219\u53EA\u4FDD\u5B58\u5728\u5185\u5B58\u4E2D\u3002","panel.keyFileHint":"\u53EF\u9009\uFF1B\u53EF\u540C\u65F6\u4F7F\u7528\u4E3B\u5BC6\u7801\u548C\u5BC6\u94A5\u6587\u4EF6\u3002","panel.keyFileHintHost":"\u53EF\u9009\uFF1B\u6240\u9009\u5BC6\u94A5\u6587\u4EF6\u4F1A\u4E00\u5E76\u4FDD\u5B58\u5230 DSH Host\uFF0C\u53EF\u4E0E\u4E3B\u5BC6\u7801\u540C\u65F6\u4F7F\u7528\u3002","panel.unlock":"\u89E3\u9501","panel.unlocking":"\u6B63\u5728\u89E3\u9501\u2026","panel.creating":"\u6B63\u5728\u521B\u5EFA\u2026","panel.createTitle":"\u65B0\u5EFA KDBX \u5BC6\u7801\u5E93","panel.createName":"\u6570\u636E\u5E93\u540D\u79F0","panel.createNamePlaceholder":"\u6211\u7684\u5BC6\u7801\u5E93","panel.createPassword":"\u4E3B\u5BC6\u7801","panel.createConfirm":"\u786E\u8BA4\u4E3B\u5BC6\u7801","panel.mismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","panel.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","panel.generateKeyFileHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.keyFileRequired":"\u52FE\u9009\u751F\u6210\u5BC6\u94A5\u6587\u4EF6\u65F6\u5FC5\u987B\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.overwrite":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u6587\u4EF6","panel.overwriteKeyFile":"\u5141\u8BB8\u8986\u76D6\u5DF2\u6709\u5BC6\u94A5\u6587\u4EF6","panel.create":"\u521B\u5EFA\u5E76\u89E3\u9501","panel.strongPassword":"\u81F3\u5C11\u586B\u5199\u4E3B\u5BC6\u7801\uFF0C\u6216\u914D\u7F6E\u4E00\u4E2A\u5BC6\u94A5\u6587\u4EF6","panel.securityNote":"\u4FDD\u5B58\u91C7\u7528\u539F\u5B50\u5199\u5165\uFF0C\u6587\u4EF6\u6743\u9650\u4E3A 600\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.noVault":"\u8FD8\u672A\u89E3\u9501\u4EFB\u4F55\u5BC6\u7801\u5E93","panel.back":"\u8FD4\u56DE","panel.refreshStatus":"\u5237\u65B0\u72B6\u6001","panel.credentialsUnavailable":"\u5F53\u524D profile \u6CA1\u6709\u53EF\u7528\u7684 DSH \u51ED\u636E\u5E93\uFF0C\u56E0\u6B64\u65E0\u6CD5\u8BB0\u4F4F\u4E3B\u5BC6\u7801\u3002","panel.openExisting":"\u6253\u5F00","common.cancel":"\u53D6\u6D88","common.confirm":"\u786E\u8BA4","common.save":"\u4FDD\u5B58","common.saving":"\u4FDD\u5B58\u4E2D\u2026","common.saved":"\u5DF2\u4FDD\u5B58","common.delete":"\u5220\u9664","common.close":"\u5173\u95ED","common.copy":"\u590D\u5236","common.copied":"\u5DF2\u590D\u5236","common.use":"\u4F7F\u7528","common.generate":"\u751F\u6210","common.regenerate":"\u91CD\u65B0\u751F\u6210","common.loading":"\u52A0\u8F7D\u4E2D\u2026","common.retry":"\u91CD\u8BD5","common.back":"\u8FD4\u56DE","common.open":"\u6253\u5F00","common.optional":"\u53EF\u9009","common.name":"\u540D\u79F0","common.path":"\u8DEF\u5F84","common.password":"\u4E3B\u5BC6\u7801","common.error":"\u51FA\u9519\u4E86","common.dismiss":"\u77E5\u9053\u4E86","common.remove":"\u79FB\u9664","common.add":"\u6DFB\u52A0","common.confirmTitle":"\u8BF7\u786E\u8BA4","common.discard":"\u653E\u5F03","common.discardTitle":"\u653E\u5F03\u4FEE\u6539","common.new":"\u65B0\u5EFA","common.create":"\u521B\u5EFA","common.edit":"\u7F16\u8F91","common.choose":"\u9009\u62E9","common.settings":"\u8BBE\u7F6E","common.lock":"\u9501\u5B9A","common.restore":"\u6062\u590D","common.upload":"\u4E0A\u4F20","common.download":"\u4E0B\u8F7D","common.export":"\u5BFC\u51FA","common.reload":"\u91CD\u8F7D","common.overwrite":"\u8986\u76D6","common.apply":"\u5E94\u7528","common.update":"\u66F4\u65B0","common.cleanup":"\u6E05\u7406","common.empty":"\u6E05\u7A7A","common.merge":"\u5408\u5E76","common.attach":"\u9644\u4EF6","common.all":"\u5168\u90E8","errors.invalidCredentials":"\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u4E0D\u6B63\u786E\u3002","errors.locked":"\u5BC6\u7801\u5E93\u5DF2\u9501\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u89E3\u9501\u3002","errors.fileExists":"\u76EE\u6807\u6587\u4EF6\u5DF2\u5B58\u5728\u3002","errors.fileChanged":"\u6587\u4EF6\u5728\u89E3\u9501\u540E\u88AB\u5916\u90E8\u4FEE\u6539\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\uFF0C\u6216\u5F3A\u5236\u4FDD\u5B58\u8986\u76D6\u5B83\u3002","errors.fileNotFound":"\u627E\u4E0D\u5230\u6587\u4EF6\u3002","errors.notKdbx":"\u9009\u4E2D\u7684\u6587\u4EF6\u4E0D\u662F KDBX \u6570\u636E\u5E93\u3002","errors.unsupported":"\u8BE5 KDBX \u7248\u672C\u6216\u529F\u80FD\u4E0D\u53D7\u652F\u6301\u3002","errors.corrupt":"\u6587\u4EF6\u5DF2\u635F\u574F\uFF0C\u6216\u65E0\u6CD5\u89E3\u5BC6\u3002","errors.keyfile":"\u5BC6\u94A5\u6587\u4EF6\u65E0\u6548\u3002","errors.tooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E86\u5927\u5C0F\u9650\u5236\u3002","errors.pathNotAllowed":"\u8DEF\u5F84\u4E0D\u5728\u63D2\u4EF6\u5141\u8BB8\u7684\u76EE\u5F55\u8303\u56F4\u5185\u3002","errors.noCredentials":"\u9700\u8981\u4E3B\u5BC6\u7801\u6216\u5BC6\u94A5\u6587\u4EF6\u3002","errors.rawPasswordDisabled":"\u5DE5\u5177\u4E0D\u80FD\u76F4\u63A5\u63A5\u6536\u4E3B\u5BC6\u7801\u3002\u8BF7\u5148\u5728\u5BC6\u7801\u5E93\u9762\u677F\u89E3\u9501\uFF0C\u6216\u8BBE\u7F6E passwordEnv\u3002","errors.revealDisabled":"\u4EE3\u7406\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9\u7684\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.mutationsDisabled":"\u4EE3\u7406\u4FEE\u6539\u6743\u9650\u5DF2\u5173\u95ED\u3002","errors.notFound":"\u627E\u4E0D\u5230\u5BF9\u5E94\u6761\u76EE\u6216\u5206\u7EC4\u3002","errors.totp":"\u65E0\u6CD5\u751F\u6210 TOTP\uFF1A{message}","errors.generic":"\u64CD\u4F5C\u5931\u8D25\uFF1A{message}","toolbar.save":"\u4FDD\u5B58","toolbar.saving":"\u4FDD\u5B58\u4E2D\u2026","toolbar.lock":"\u9501\u5B9A","autolock.label":"\u81EA\u52A8\u9501\u5B9A","autolock.off":"\u81EA\u52A8\u9501\u5B9A\u5DF2\u5173\u95ED","autolock.paused":"\u81EA\u52A8\u9501\u5B9A\u5DF2\u6682\u505C","autolock.locking":"\u6B63\u5728\u9501\u5B9A\u2026","autolock.lockNow":"\u7ACB\u5373\u9501\u5B9A","autolock.aria":"\u7A7A\u95F2\u81EA\u52A8\u9501\u5B9A\u5012\u8BA1\u65F6","toolbar.settings":"\u6570\u636E\u5E93\u8BBE\u7F6E","toolbar.generator":"\u751F\u6210\u5BC6\u7801","toolbar.newEntry":"\u65B0\u5EFA\u6761\u76EE","toolbar.newGroup":"\u65B0\u5EFA\u5206\u7EC4","toolbar.search":"\u641C\u7D22\u6807\u9898\u3001\u7528\u6237\u540D\u3001URL\u3001\u5907\u6CE8\u3001\u6807\u7B7E\u2026","toolbar.allEntries":"\u6240\u6709\u6761\u76EE","toolbar.unsaved":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.entryCount":"{count} \u4E2A\u6761\u76EE","toolbar.filtered":"\u663E\u793A {shown} / {total} \u4E2A\u6761\u76EE","toolbar.searchInGroup":"\u5728\u201C{group}\u201D\u4E2D\u641C\u7D22\u2026","toolbar.forceSave":"\u5F3A\u5236\u4FDD\u5B58","toolbar.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","toolbar.refresh":"\u5237\u65B0","toolbar.back":"\u8FD4\u56DE","toolbar.savedToast":"\u6570\u636E\u5E93\u5DF2\u4FDD\u5B58","toolbar.lockedToast":"\u5DF2\u9501\u5B9A","tree.all":"\u6240\u6709\u6761\u76EE","tree.recycle":"\u56DE\u6536\u7AD9","tree.recycleShort":"\u56DE\u6536\u7AD9","tree.expand":"\u5C55\u5F00","tree.collapse":"\u6536\u8D77","tree.groups":"\u5206\u7EC4","tree.loading":"\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026","tree.selectGroup":"\u9009\u62E9\u5206\u7EC4","tree.root":"\u6839\u5206\u7EC4","list.empty":"\u6CA1\u6709\u6761\u76EE","list.emptySearch":"\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE","list.emptyHint":"\u70B9\u51FB\u201C\u65B0\u5EFA\u6761\u76EE\u201D\u5F00\u59CB","list.expired":"\u5DF2\u8FC7\u671F","list.totp":"TOTP","list.attachment":"{count} \u4E2A\u9644\u4EF6","list.newTitle":"\u65B0\u6761\u76EE","list.loading":"\u6B63\u5728\u8BFB\u53D6\u6761\u76EE\u2026","list.noSelection":"\u9009\u62E9\u4E00\u4E2A\u6761\u76EE","list.noSelectionHint":"\u4ECE\u5DE6\u4FA7\u5217\u8868\u9009\u62E9\u6761\u76EE\uFF0C\u6216\u65B0\u5EFA\u4E00\u4E2A\u3002","list.groupHint":"\u9009\u62E9\u4E00\u4E2A\u5206\u7EC4\u67E5\u770B\u6216\u7F16\u8F91\u5B83\u3002","entry.untitled":"\u672A\u547D\u540D","entry.title":"\u6807\u9898","entry.username":"\u7528\u6237\u540D","entry.password":"\u5BC6\u7801","entry.url":"\u7F51\u5740","entry.notes":"\u5907\u6CE8","entry.tags":"\u6807\u7B7E","entry.tagsPlaceholder":"\u7528\u9017\u53F7\u5206\u9694","entry.group":"\u5206\u7EC4","entry.customFields":"\u81EA\u5B9A\u4E49\u5B57\u6BB5","entry.addField":"\u6DFB\u52A0\u5B57\u6BB5","entry.fieldName":"\u5B57\u6BB5\u540D","entry.fieldValue":"\u5B57\u6BB5\u503C","entry.fieldProtected":"\u53D7\u4FDD\u62A4","entry.fieldNameRequired":"\u81EA\u5B9A\u4E49\u5B57\u6BB5\u9700\u8981\u540D\u79F0","entry.duplicateField":"\u5B57\u6BB5\u540D\u91CD\u590D\uFF1A{name}","entry.standardField":"\u4E0D\u80FD\u4F7F\u7528\u6807\u51C6\u5B57\u6BB5\u540D\uFF1A{name}","entry.expires":"\u5230\u671F","entry.expiryTime":"\u5230\u671F\u65F6\u95F4","entry.expiryRequired":"\u52FE\u9009\u5230\u671F\u540E\u9700\u8981\u8BBE\u7F6E\u65F6\u95F4","entry.advanced":"\u9AD8\u7EA7","entry.overrideUrl":"URL \u8986\u76D6","entry.icon":"\u6807\u51C6\u56FE\u6807\u7F16\u53F7","entry.iconInvalid":"\u56FE\u6807\u7F16\u53F7\u5FC5\u987B\u662F 0 \u5230 68 \u7684\u6574\u6570","entry.fgColor":"\u524D\u666F\u8272","entry.bgColor":"\u80CC\u666F\u8272","entry.colorPlaceholder":"#rrggbb","entry.attachments":"\u9644\u4EF6","entry.addAttachment":"\u6DFB\u52A0\u9644\u4EF6","entry.uploading":"\u6B63\u5728\u6DFB\u52A0\u2026","entry.attachmentExisting":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\uFF0C\u4E0A\u4F20\u4F1A\u8986\u76D6\u5B83\u3002","entry.noAttachments":"\u6CA1\u6709\u9644\u4EF6","entry.download":"\u4E0B\u8F7D","entry.deleteAttachment":"\u5220\u9664\u9644\u4EF6","entry.deleteAttachmentConfirm":"\u8981\u4ECE\u8BE5\u6761\u76EE\u79FB\u9664\u9644\u4EF6\u201C{name}\u201D\u5417\uFF1F","entry.history":"\u5386\u53F2\u7248\u672C","entry.historyEmpty":"\u6CA1\u6709\u5386\u53F2\u7248\u672C","entry.historyLoad":"\u67E5\u770B\u5386\u53F2","entry.restoreHistory":"\u6062\u590D","entry.restoreHistoryConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.historyTime":"\u65F6\u95F4","entry.save":"\u4FDD\u5B58\u6761\u76EE","entry.saving":"\u4FDD\u5B58\u4E2D\u2026","entry.delete":"\u5220\u9664\u6761\u76EE","entry.addAction":"\u65B0\u589E","entry.removeAction":"\u79FB\u9664","entry.deletePermanently":"\u6C38\u4E45\u5220\u9664","entry.deleteConfirm":"\u5C06\u201C{title}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F","entry.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restore":"\u4ECE\u56DE\u6536\u7AD9\u6062\u590D","entry.saveSuccess":"\u6761\u76EE\u5DF2\u4FDD\u5B58","entry.deleteSuccess":"\u6761\u76EE\u5DF2\u5220\u9664","entry.restoreSuccess":"\u6761\u76EE\u5DF2\u6062\u590D","entry.copyPassword":"\u590D\u5236\u5BC6\u7801","entry.showPassword":"\u663E\u793A\u5BC6\u7801","entry.hidePassword":"\u9690\u85CF\u5BC6\u7801","entry.generate":"\u751F\u6210","entry.openUrl":"\u6253\u5F00\u7F51\u5740","entry.mobileBack":"\u8FD4\u56DE\u5217\u8868","entry.modified":"\u4FEE\u6539\u65F6\u95F4\uFF1A{time}","entry.markedProtected":"\u53D7\u4FDD\u62A4\u5B57\u6BB5\u9ED8\u8BA4\u4EE5\u5BC6\u7801\u5F62\u5F0F\u663E\u793A\u3002","entry.restoreHistorySuccess":"\u5DF2\u6062\u590D\u5386\u53F2\u7248\u672C","entry.attachmentAdded":"\u9644\u4EF6\u5DF2\u6DFB\u52A0","entry.attachmentRemoved":"\u9644\u4EF6\u5DF2\u79FB\u9664","entry.historyLoadError":"\u5386\u53F2\u52A0\u8F7D\u5931\u8D25\uFF1A{message}","entry.unsavedSwitchTitle":"\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","entry.unsavedSwitch":"\u5F53\u524D\u7F16\u8F91\u5668\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u7EE7\u7EED\u5C06\u4E22\u5F03\u8FD9\u4E9B\u4FEE\u6539\u3002\u7EE7\u7EED\u5417\uFF1F","totp.title":"\u4E00\u6B21\u6027\u5BC6\u7801","totp.remaining":"{seconds} \u79D2\u540E\u5237\u65B0","totp.copy":"\u590D\u5236\u9A8C\u8BC1\u7801","totp.error":"\u65E0\u6CD5\u751F\u6210\u9A8C\u8BC1\u7801\uFF1A{message}","group.title":"\u5206\u7EC4","group.root":"\u6839\u5206\u7EC4","group.recycle":"\u56DE\u6536\u7AD9","group.notes":"\u5907\u6CE8","group.tags":"\u6807\u7B7E","group.parent":"\u4E0A\u7EA7\u5206\u7EC4","group.entries":"\u6761\u76EE","group.groups":"\u5B50\u5206\u7EC4","group.save":"\u4FDD\u5B58\u5206\u7EC4","group.delete":"\u5220\u9664\u5206\u7EC4","group.deleteConfirm":"\u5C06\u5206\u7EC4\u201C{name}\u201D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F\u5176\u4E2D\u7684\u6761\u76EE\u4E5F\u4F1A\u4E00\u8D77\u79FB\u52A8\u3002","group.deletePermanentConfirm":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\uFF1F","group.deletePermanently":"\u6C38\u4E45\u5220\u9664\u5206\u7EC4","group.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","group.emptyRecycleConfirm":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","group.restore":"\u6062\u590D\u5206\u7EC4","group.restoreSuccess":"\u5206\u7EC4\u5DF2\u6062\u590D","group.saveSuccess":"\u5206\u7EC4\u5DF2\u4FDD\u5B58","group.deleteSuccess":"\u5206\u7EC4\u5DF2\u5220\u9664","group.emptySuccess":"\u5DF2\u6E05\u7A7A {entries} \u4E2A\u6761\u76EE\u3001{groups} \u4E2A\u5206\u7EC4","group.rootCannotDelete":"\u6839\u5206\u7EC4\u4E0D\u80FD\u5220\u9664","group.recycleCannotDelete":"\u56DE\u6536\u7AD9\u4E0D\u80FD\u5220\u9664\uFF0C\u53EA\u80FD\u6E05\u7A7A","group.directEntries":"\u76F4\u63A5\u6761\u76EE\uFF1A{count}","group.totalEntries":"\u5168\u90E8\u6761\u76EE\uFF1A{count}","group.nameRequired":"\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A","settings.title":"\u6570\u636E\u5E93\u8BBE\u7F6E","settings.pluginTitle":"\u63D2\u4EF6\u8BBE\u7F6E","settings.general":"\u901A\u7528","settings.autoLock":"\u7A7A\u95F2\u81EA\u52A8\u9501\u5B9A\uFF08\u5206\u949F\uFF09","settings.autoLockHint":"\u8BBE\u4E3A 0 \u5173\u95ED\u81EA\u52A8\u9501\u5B9A\uFF1B\u7A7A\u95F2\u8D85\u65F6\u540E\u4F1A\u9501\u5B9A\u5BC6\u7801\u5E93\uFF0C\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\u65F6\u5148\u5C1D\u8BD5\u4FDD\u5B58\u3002","settings.autoLockInvalid":"\u8BF7\u8F93\u5165 0 \u5230 1440 \u4E4B\u95F4\u7684\u6574\u6570\u5206\u949F","settings.autoLockSaved":"\u81EA\u52A8\u9501\u5B9A\u65F6\u95F4\u5DF2\u66F4\u65B0","settings.overview":"\u6982\u89C8","settings.name":"\u540D\u79F0","settings.path":"\u8DEF\u5F84","settings.keyFile":"\u5BC6\u94A5\u6587\u4EF6","settings.format":"\u683C\u5F0F","settings.kdf":"\u5BC6\u94A5\u6D3E\u751F","settings.cipher":"\u52A0\u5BC6\u7B97\u6CD5","settings.entries":"\u6761\u76EE","settings.groups":"\u5206\u7EC4","settings.savedCredential":"\u4EE3\u7406\u51ED\u636E","settings.savedYes":"\u5DF2\u4FDD\u5B58","settings.savedNo":"\u672A\u4FDD\u5B58","settings.credentials":"\u4FEE\u6539\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6","settings.newPassword":"\u65B0\u4E3B\u5BC6\u7801","settings.confirmPassword":"\u786E\u8BA4\u65B0\u4E3B\u5BC6\u7801","settings.passwordMismatch":"\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4","settings.newKeyFile":"\u65B0\u5BC6\u94A5\u6587\u4EF6","settings.generateKeyFile":"\u751F\u6210\u65B0\u7684\u5BC6\u94A5\u6587\u4EF6","settings.removeKeyFile":"\u4E0D\u518D\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6","settings.removePassword":"\u79FB\u9664\u4E3B\u5BC6\u7801\uFF08\u4EC5\u4F7F\u7528\u5BC6\u94A5\u6587\u4EF6\uFF09","settings.removePasswordShort":"\u5BC6\u7801","settings.removeKeyFileShort":"\u5BC6\u94A5","settings.passwordConflict":"\u4E0D\u80FD\u540C\u65F6\u8BBE\u7F6E\u65B0\u4E3B\u5BC6\u7801\u548C\u79FB\u9664\u4E3B\u5BC6\u7801","settings.invalidColor":"\u989C\u8272\u5FC5\u987B\u662F #RRGGBB \u683C\u5F0F","settings.applyCredentials":"\u66F4\u65B0\u5E76\u4FDD\u5B58","settings.credentialsHint":"\u7559\u7A7A\u201C\u65B0\u4E3B\u5BC6\u7801\u201D\u5219\u4FDD\u6301\u5F53\u524D\u5BC6\u7801\uFF1B\u66F4\u6539\u4F1A\u7ACB\u5373\u5199\u56DE\u6587\u4EF6\u3002\u5DF2\u8BB0\u4F4F\u7684\u4EE3\u7406\u51ED\u636E\u4F1A\u540C\u6B65\u66F4\u65B0\uFF1B\u82E5\u7F3A\u5C11\u65B0\u56E0\u5B50\u5219\u4F1A\u88AB\u79FB\u9664\uFF0C\u9700\u91CD\u65B0\u89E3\u9501\u5E76\u52FE\u9009\u8BB0\u4F4F\u3002","settings.needChange":"\u586B\u5199\u65B0\u5BC6\u7801\u3001\u65B0\u5BC6\u94A5\u6587\u4EF6\uFF0C\u6216\u52FE\u9009\u79FB\u9664\u5BC6\u94A5\u6587\u4EF6","settings.credentialsSuccess":"\u4E3B\u5BC6\u7801 / \u5BC6\u94A5\u6587\u4EF6\u5DF2\u66F4\u65B0","settings.formatKdf":"\u6587\u4EF6\u683C\u5F0F\u548C KDF","settings.version":"\u7248\u672C","settings.kdfSelect":"\u5BC6\u94A5\u6D3E\u751F","settings.applyVersion":"\u8BBE\u7F6E\u7248\u672C","settings.applyKdf":"\u8BBE\u7F6E KDF","settings.formatHint":"\u66F4\u6539\u683C\u5F0F / KDF \u4F1A\u7ACB\u5373\u4FDD\u5B58\u5E76\u91CD\u65B0\u52A0\u5BC6\u6587\u4EF6\u3002KDBX 3 \u53EA\u652F\u6301 AES-KDF\u3002","settings.versionSuccess":"\u7248\u672C\u5DF2\u66F4\u65B0","settings.kdfSuccess":"KDF \u5DF2\u66F4\u65B0","settings.maintenance":"\u7EF4\u62A4","settings.cleanup":"\u6E05\u7406\u672A\u4F7F\u7528\u7684\u6570\u636E","settings.cleanupHint":"\u6309\u5386\u53F2\u89C4\u5219\u4FEE\u526A\u5386\u53F2\u7248\u672C\uFF0C\u5E76\u79FB\u9664\u672A\u4F7F\u7528\u7684\u9644\u4EF6\u548C\u81EA\u5B9A\u4E49\u56FE\u6807\u3002","settings.emptyRecycle":"\u6E05\u7A7A\u56DE\u6536\u7AD9","settings.createRecycle":"\u521B\u5EFA\u56DE\u6536\u7AD9","settings.forgetCredential":"\u5220\u9664\u5DF2\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.forgetCredentialHint":"\u5220\u9664\u540E\uFF0C\u4EE3\u7406\u5DE5\u5177\u9700\u8981\u4E3B\u5BC6\u7801\u3001passwordEnv\uFF0C\u6216\u5148\u5728\u9762\u677F\u89E3\u9501\u3002","settings.reload":"\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.reloadHint":"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u5185\u5B58\u4FEE\u6539\uFF0C\u91CD\u65B0\u8BFB\u53D6\u5F53\u524D\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","settings.merge":"\u5408\u5E76\u53E6\u4E00\u4E2A\u5BC6\u7801\u5E93","settings.mergePath":"\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6","settings.mergePassword":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u4E3B\u5BC6\u7801","settings.mergeKeyFile":"\u53E6\u4E00\u4E2A\u6587\u4EF6\u7684\u5BC6\u94A5\u6587\u4EF6","settings.mergeButton":"\u5408\u5E76\u5E76\u4FDD\u5B58","settings.mergeHint":"\u4ECE\u5F53\u524D\u8BBE\u5907\u9009\u62E9\u53E6\u4E00\u4E2A KDBX \u6587\u4EF6\uFF1B\u4E24\u4E2A\u6570\u636E\u5E93\u5FC5\u987B\u6765\u81EA\u540C\u4E00\u6839 UUID\uFF0C\u5408\u5E76\u4F1A\u6309 KeePass \u89C4\u5219\u5904\u7406\u65B0\u589E\u3001\u4FEE\u6539\u548C\u5220\u9664\u3002","settings.mergeSuccess":"\u5DF2\u5408\u5E76\u5E76\u4FDD\u5B58","settings.cleanupSuccess":"\u5DF2\u6E05\u7406\u5E76\u4FDD\u5B58","settings.forgetSuccess":"\u5DF2\u5220\u9664\u4FDD\u5B58\u7684\u4EE3\u7406\u51ED\u636E","settings.reloadSuccess":"\u5DF2\u4ECE\u8BBE\u5907\u6587\u4EF6\u91CD\u65B0\u8F7D\u5165","settings.confirmCleanup":"\u786E\u8BA4\u6E05\u7406\u5386\u53F2\u3001\u672A\u4F7F\u7528\u9644\u4EF6\u548C\u56FE\u6807\uFF1F","settings.confirmEmpty":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u5185\u5BB9\uFF1F","settings.confirmForget":"\u4ECE DSH \u51ED\u636E\u5E93\u5220\u9664\u8FD9\u4E2A\u5BC6\u7801\u5E93\u7684\u4E3B\u5BC6\u7801\uFF1F","settings.confirmReload":"\u653E\u5F03\u5185\u5B58\u4E2D\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5E76\u4ECE\u78C1\u76D8\u91CD\u65B0\u8F7D\u5165\uFF1F","settings.confirm":"\u786E\u8BA4","settings.warning":"\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","settings.kdfUnavailable3":"KDBX 3 \u4F7F\u7528 AES-KDF","settings.mergePathRequired":"\u8BF7\u5148\u9009\u62E9\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} \u8F6E \xB7 \u5E76\u884C {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} \u8F6E","settings.emptySuccess":"\u56DE\u6536\u7AD9\u5DF2\u6E05\u7A7A","settings.createRecycleSuccess":"\u5DF2\u521B\u5EFA\u56DE\u6536\u7AD9","settings.noRecycle":"\u8FD9\u4E2A\u6570\u636E\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9","settings.close":"\u5173\u95ED","gen.title":"\u5BC6\u7801\u751F\u6210\u5668","gen.modePassword":"\u968F\u673A\u5BC6\u7801","gen.modePassphrase":"\u53E3\u4EE4\u77ED\u8BED","gen.length":"\u957F\u5EA6","gen.lowercase":"\u5C0F\u5199\u5B57\u6BCD","gen.uppercase":"\u5927\u5199\u5B57\u6BCD","gen.digits":"\u6570\u5B57","gen.symbols":"\u7B26\u53F7","gen.excludeAmbiguous":"\u6392\u9664\u6613\u6DF7\u6DC6\u5B57\u7B26\uFF08Il1O0o\uFF09","gen.words":"\u5355\u8BCD\u6570\u91CF","gen.separator":"\u5206\u9694\u7B26","gen.capitalize":"\u9996\u5B57\u6BCD\u5927\u5199","gen.includeNumber":"\u968F\u673A\u52A0\u5165\u4E00\u4E2A\u6570\u5B57","gen.modePasswordShort":"\u5BC6\u7801","gen.lowercaseShort":"\u5C0F\u5199","gen.uppercaseShort":"\u5927\u5199","gen.excludeAmbiguousShort":"\u6613\u6DF7\u6DC6","gen.capitalizeShort":"\u9996\u5B57\u6BCD","gen.includeNumberShort":"\u52A0\u6570\u5B57","gen.anotherTitle":"\u4F7F\u7528\u76F8\u540C\u6761\u4EF6\u518D\u751F\u6210\u4E00\u4E2A","gen.generate":"\u751F\u6210","gen.generating":"\u751F\u6210\u4E2D\u2026","gen.result":"\u751F\u6210\u7ED3\u679C","gen.entropy":"\u7EA6 {bits} \u4F4D\u71B5","gen.lengthInfo":"{length} \u4E2A\u5B57\u7B26","gen.strengthWeak":"\u5F31","gen.strengthFair":"\u4E00\u822C","gen.strengthStrong":"\u5F3A","gen.strengthVeryStrong":"\u5F88\u5F3A","gen.use":"\u7528\u4E8E\u5F53\u524D\u6761\u76EE","gen.error":"\u751F\u6210\u5931\u8D25\uFF1A{message}","gen.needClass":"\u81F3\u5C11\u9009\u62E9\u4E00\u79CD\u5B57\u7B26\u7C7B\u578B","gen.regenerate":"\u91CD\u65B0\u751F\u6210","gen.another":"\u6362\u4E00\u4E2A","gen.copied":"\u5DF2\u590D\u5236\u751F\u6210\u7ED3\u679C","modal.close":"\u5173\u95ED","modal.unsavedWarn":"\u5173\u95ED\u6B64\u5BF9\u8BDD\u6846\u4E0D\u4F1A\u4E22\u5931\u5DF2\u7ECF\u4FDD\u5B58\u5230\u6587\u4EF6\u7684\u5185\u5BB9\u3002","common.on":"\u5F00\u542F","common.off":"\u5173\u95ED","common.copyFailed":"\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u672C\u3002","common.replace":"\u66FF\u6362","panel.agentAccessSummary":"\u4EE3\u7406\u5DE5\u5177\uFF1A\u8BFB\u53D6\u53D7\u4FDD\u62A4\u5185\u5BB9 {reveal}\uFF0C\u4FEE\u6539\u5BC6\u7801\u5E93 {mutations}\uFF0C\u76F4\u63A5\u4F20\u5165\u4E3B\u5BC6\u7801 {passwordArgs}\u3002\u88AB\u8BFB\u53D6\u7684\u503C\u548C\u9644\u4EF6\u5185\u5BB9\u4F1A\u8FDB\u5165\u5DE5\u5177\u7ED3\u679C\u548C\u4F1A\u8BDD\u65E5\u5FD7\u3002","panel.agentToolsDisabled":"\u4EE3\u7406\u5DE5\u5177\u5DF2\u5728\u63D2\u4EF6\u914D\u7F6E\u4E2D\u5173\u95ED\u3002","toolbar.vaults":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","toolbar.unsavedBanner":"\u6709\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF1B\u4FDD\u5B58\u6216\u653E\u5F03\u524D\u4E0D\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002","toolbar.newEntryHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u6761\u76EE","toolbar.newGroupHint":"\u7ACB\u5373\u521B\u5EFA\u5E76\u4FDD\u5B58\u4E00\u4E2A\u65B0\u5206\u7EC4","entry.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u201C{title}\u201D\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","group.deleteNoRecycleConfirm":"\u5F53\u524D\u5BC6\u7801\u5E93\u6CA1\u6709\u542F\u7528\u56DE\u6536\u7AD9\uFF0C\u5C06\u6C38\u4E45\u5220\u9664\u5206\u7EC4\u201C{name}\u201D\u53CA\u5176\u5185\u5BB9\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","entry.restoreHistoryUnsavedConfirm":"\u6062\u590D {time} \u7684\u5386\u53F2\u7248\u672C\uFF1F\u672A\u4FDD\u5B58\u7684\u5F53\u524D\u7F16\u8F91\u4F1A\u88AB\u4E22\u5F03\uFF0C\u5DF2\u4FDD\u5B58\u7684\u5F53\u524D\u5185\u5BB9\u4F1A\u5B58\u5165\u5386\u53F2\u7248\u672C\u3002","entry.replaceAttachmentTitle":"\u66FF\u6362\u9644\u4EF6","entry.replaceAttachmentConfirm":"\u5DF2\u6709\u540C\u540D\u9644\u4EF6\u201C{name}\u201D\uFF0C\u4E0A\u4F20\u4F1A\u66FF\u6362\u5B83\u3002\u7EE7\u7EED\u5417\uFF1F","entry.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u65B0\u6761\u76EE","group.createSuccess":"\u5DF2\u521B\u5EFA\u5E76\u4FDD\u5B58\u5206\u7EC4\u201C{name}\u201D","group.edit":"\u7F16\u8F91\u5206\u7EC4","settings.agentAccess":"\u4EE3\u7406\u8BBF\u95EE","common.change":"\u66F4\u6362","panel.kdbxFile":"KDBX \u6587\u4EF6","panel.openKdbxFile":"\u6253\u5F00 KDBX \u6587\u4EF6","panel.saveLocation":"\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseSaveLocation":"\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E","panel.keyFileChoice":"\u5BC6\u94A5\u6587\u4EF6\uFF08\u53EF\u9009\uFF09","panel.chooseKeyFile":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6","panel.keyFileTarget":"\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","panel.chooseKeyFileTarget":"\u9009\u62E9\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u4F4D\u7F6E","file.fileName":"\u6587\u4EF6\u540D","file.fileNameRequired":"\u8BF7\u8F93\u5165\u6587\u4EF6\u540D","file.home":"\u4E3B\u76EE\u5F55","file.up":"\u4E0A\u4E00\u7EA7","file.showAll":"\u663E\u793A\u6240\u6709\u6587\u4EF6","file.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u5939\u2026","file.loadError":"\u65E0\u6CD5\u8BFB\u53D6\u6587\u4EF6\u5939\uFF1A{message}","file.empty":"\u6B64\u6587\u4EF6\u5939\u4E2D\u6CA1\u6709\u53EF\u663E\u793A\u7684\u9879","file.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D\u4E00\u90E8\u5206","panel.openFileHint":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\u3002","panel.saveFileHint":"\u521B\u5EFA\u540E\u53EF\u5C06\u65B0\u6570\u636E\u5E93\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.openFileHintDevice":"\u4ECE\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u8BBE\u5907\u9009\u62E9 .kdbx \u6587\u4EF6\uFF1B\u6587\u4EF6\u4F1A\u4E0A\u4F20\u5230 DSH Host \u7684\u4E34\u65F6\u5DE5\u4F5C\u526F\u672C\uFF0C\u4FDD\u5B58\u65F6\u5199\u56DE\u6B64\u8BBE\u5907\u6216\u63D0\u793A\u4E0B\u8F7D\u3002","panel.saveFileHintDevice":"\u521B\u5EFA\u540E\u53EF\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4FDD\u5B58 .kdbx \u6587\u4EF6\uFF1B\u79FB\u52A8\u7AEF\u4F1A\u5728\u521B\u5EFA\u540E\u63D0\u793A\u4E0B\u8F7D\u5230\u8BBE\u5907\u3002","panel.deviceSaveHint":"\u5C06\u4E0B\u8F7D {name} \u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u521B\u5EFA\u540E\u4E5F\u53EF\u4EE5\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D\u3002","panel.keyFileSaveHint":"\u52FE\u9009\u540E\u4F1A\u81EA\u52A8\u751F\u6210\u968F\u673A\u5BC6\u94A5\u6587\u4EF6\uFF1B\u7A0D\u540E\u4F1A\u63D0\u793A\u5C06\u5176\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002","panel.browserSession":"\u6D4F\u89C8\u5668\u4E34\u65F6\u4F1A\u8BDD","panel.securityNoteDevice":"KDBX \u5B57\u8282\u53EA\u53D1\u9001\u5230\u5F53\u524D DSH Host \u7684\u79C1\u6709\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u6D4F\u89C8\u5668\u672C\u5730\u6587\u4EF6\u6216\u4E0B\u8F7D\u540E\u624D\u7B97\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteHost":"\u8BE5\u5BC6\u7801\u5E93\u4FDD\u5B58\u5728 DSH Host\uFF0C\u4FDD\u5B58\u4F1A\u76F4\u63A5\u5199\u56DE Host \u6587\u4EF6\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","panel.securityNoteNew":"\u65B0\u5BC6\u7801\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u76F4\u63A5\u4FDD\u5B58\u5728 DSH Host \u7684\u6301\u4E45\u5316\u76EE\u5F55\uFF0C\u65E0\u9700\u5199\u56DE\u6216\u4E0B\u8F7D\uFF1B\u4E3B\u5BC6\u7801\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\u3002","local.deviceFile":"\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","local.kdbxDescription":"KDBX \u6570\u636E\u5E93","local.keyFileDescription":"\u5BC6\u94A5\u6587\u4EF6","local.mergeDescription":"\u8981\u5408\u5E76\u7684 KDBX \u6587\u4EF6","local.pending":"\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveToDevice":"\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savingToDevice":"\u6B63\u5728\u4FDD\u5B58\u5230\u8BBE\u5907\u2026","toolbar.deviceSavedToast":"\u5DF2\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.savedHostOnlyToast":"\u5DF2\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","toolbar.saveTempTitle":"\u4FDD\u5B58\u5230\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF1B\u5199\u56DE\u8BBE\u5907\u8BF7\u4F7F\u7528\u201C\u4FDD\u5B58\u5230\u8BBE\u5907\u201D","toolbar.downloadCopy":"\u4E0B\u8F7D\u526F\u672C","toolbar.downloadedToast":"\u5DF2\u4E0B\u8F7D\u526F\u672C\uFF1A{name}","toolbar.unsavedToDevice":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1B\u5F53\u524D\u53EA\u4FDD\u5B58\u5728\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4E2D\u3002","toolbar.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","toolbar.browserCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","toolbar.lockUnsavedToDeviceConfirm":"\u66F4\u6539\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907\u3002\u9501\u5B9A\u540E\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\u4F1A\u88AB\u5220\u9664\uFF0C\u672A\u4E0B\u8F7D\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002\u4ECD\u8981\u9501\u5B9A\u5417\uFF1F","toolbar.lockUnsavedToDeviceLabel":"\u4ECD\u7136\u9501\u5B9A","settings.localFile":"\u672C\u673A\u6587\u4EF6","settings.localFileHandle":"\u53EF\u5199\u56DE\u6B64\u8BBE\u5907\u4E0A\u7684\u6587\u4EF6","settings.localFilePending":"\u4EC5\u670D\u52A1\u5668\u4E34\u65F6\u526F\u672C\uFF0C\u5C1A\u672A\u4FDD\u5B58\u5230\u8BBE\u5907","settings.temporaryCopy":"\u6D4F\u89C8\u5668\u4E34\u65F6\u526F\u672C","download.title":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.save":"\u4FDD\u5B58\u5230\u8BBE\u5907","download.close":"\u7A0D\u540E","download.vaultHint":"\u65B0\u6570\u636E\u5E93 {name} \u5C1A\u672A\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\u3002\u8BF7\u4FDD\u5B58\uFF0C\u5426\u5219\u9501\u5B9A\u6216\u79BB\u5F00\u540E\u4F1A\u4E22\u5931\u3002","download.keyFileHint":"\u65B0\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6 {name} \u9700\u8981\u4FDD\u5B58\u5230\u5F53\u524D\u8BBE\u5907\uFF1B\u4E22\u5931\u540E\u5C06\u65E0\u6CD5\u89E3\u5BC6\u5BC6\u7801\u5E93\u3002","download.savedToast":"\u5DF2\u5F00\u59CB\u4E0B\u8F7D {name}","download.failed":"\u65E0\u6CD5\u4FDD\u5B58\u5230\u8BBE\u5907\uFF1A{message}","errors.tooManyVaults":"\u540C\u65F6\u6253\u5F00\u7684\u5BC6\u7801\u5E93\u8FC7\u591A\uFF0C\u8BF7\u5148\u9501\u5B9A\u4E00\u4E2A\u3002","errors.vaultDirty":"\u5BC6\u7801\u5E93\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539\u3002","errors.localWriteFailed":"\u65E0\u6CD5\u5199\u5165\u672C\u5730\u6587\u4EF6\uFF1A{message}","errors.localWritePermission":"\u6CA1\u6709\u5199\u5165\u8BE5\u6587\u4EF6\u7684\u6743\u9650\u3002\u8BF7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u4F7F\u7528\u201C\u4E0B\u8F7D\u526F\u672C\u201D\u3002","errors.localPickerFailed":"\u65E0\u6CD5\u6253\u5F00\u6587\u4EF6\u9009\u62E9\u5668\uFF1A{message}","errors.localReadFailed":"\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6587\u4EF6\uFF1A{message}","errors.uploadTooLarge":"\u6587\u4EF6\u8D85\u8FC7\u4E0A\u4F20\u5927\u5C0F\u9650\u5236\uFF08{limit}\uFF09\u3002","recent.title":"\u6700\u8FD1\u4F7F\u7528\u7684\u6570\u636E\u5E93","recent.clear":"\u6E05\u9664","recent.clearConfirm":"\u6E05\u7A7A\u6700\u8FD1\u4F7F\u7528\u8BB0\u5F55\uFF1F\u8FD9\u4E0D\u4F1A\u5220\u9664\u8BBE\u5907\u4E0A\u7684 KDBX \u6587\u4EF6\u3002","recent.lastOpened":"\u4E0A\u6B21\u6253\u5F00 {time}","recent.pickAgain":"\u9700\u91CD\u65B0\u9009\u62E9\u6587\u4EF6","recent.remove":"\u4ECE\u6700\u8FD1\u5217\u8868\u79FB\u9664","recent.hint":"\u6700\u8FD1\u8BB0\u5F55\u53EA\u4FDD\u5B58\u6570\u636E\u5E93\u540D\u79F0\u3001\u6587\u4EF6\u540D\u548C\u6253\u5F00\u65F6\u95F4\uFF1B\u6D4F\u89C8\u5668\u652F\u6301\u65F6\u4F1A\u8BB0\u4F4F\u6587\u4EF6\u53E5\u67C4\u4EE5\u4FBF\u76F4\u63A5\u6253\u5F00\uFF0C\u5426\u5219\u70B9\u51FB\u540E\u4F1A\u8981\u6C42\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u3002","switcher.title":"\u6570\u636E\u5E93\u4E0E\u5386\u53F2","switcher.current":"\u5F53\u524D","switcher.unlocked":"\u5DF2\u89E3\u9501","switcher.noRecent":"\u8FD8\u6CA1\u6709\u6700\u8FD1\u6253\u5F00\u8FC7\u7684\u6570\u636E\u5E93","switcher.openOther":"\u6253\u5F00\u5176\u4ED6\u6587\u4EF6\u2026","switcher.loading":"\u6B63\u5728\u8BFB\u53D6\u6700\u8FD1\u8BB0\u5F55\u2026","panel.saveFileHintHost":"\u65B0\u6570\u636E\u5E93\u53CA\u5176\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684 {dir} \u76EE\u5F55\uFF0C\u65E0\u9700\u4E0B\u8F7D\u3002","panel.keyFileSaveHintHost":"\u751F\u6210\u7684\u5BC6\u94A5\u6587\u4EF6\u4FDD\u5B58\u5728 DSH Host \u7684\u540C\u4E00\u76EE\u5F55\u3002","recent.hostVault":"Host \u6587\u4EF6","files.title":"\u672C\u5730 Workspaces","files.refresh":"\u5237\u65B0","files.menu":"\u6587\u4EF6","files.menuTitle":"\u6253\u5F00\u6587\u4EF6\u5217\u8868","files.discover":"\u53D1\u73B0","files.refreshTitle":"\u91CD\u65B0\u8BFB\u53D6 {root} \u4E0B\u7684 KDBX \u6587\u4EF6","files.upload":"\u4E0A\u4F20","files.uploadTitle":"\u4ECE\u5F53\u524D\u8BBE\u5907\u4E0A\u4F20 .kdbx \u6587\u4EF6","files.uploading":"\u4E0A\u4F20\u4E2D\u2026","files.uploaded":"\u5DF2\u4E0A\u4F20 {name}","files.remove":"\u4ECE\u5217\u8868\u79FB\u9664","files.moreActions":"\u66F4\u591A\u64CD\u4F5C","files.deleteFile":"\u79FB\u9664\u6587\u4EF6","files.deleteTitle":"\u79FB\u9664\u6587\u4EF6","files.deleteConfirm":"\u5C06\u6C38\u4E45\u5220\u9664\u6587\u4EF6 {name}\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","files.deleted":"\u5DF2\u79FB\u9664\u6587\u4EF6 {name}","files.removeShort":"\u79FB\u9664","files.removeCurrentTitle":"\u4ECE\u5217\u8868\u79FB\u9664\u5F53\u524D\u6587\u4EF6\uFF08\u4E0D\u5220\u9664\u78C1\u76D8\u6587\u4EF6\uFF09","files.restore":"\u6062\u590D","files.restoreTitle":"\u6062\u590D\u5DF2\u79FB\u9664\u7684\u6587\u4EF6\uFF08{count}\uFF09","files.empty":"\u6CA1\u6709\u627E\u5230 .kdbx \u6587\u4EF6","files.allHidden":"\u6240\u6709\u6587\u4EF6\u90FD\u5DF2\u4ECE\u5217\u8868\u79FB\u9664","files.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026","files.selectPlaceholder":"\u9009\u62E9 KDBX \u6587\u4EF6","files.unlocked":"\u5DF2\u89E3\u9501","files.recent":"\u6700\u8FD1","files.device":"\u8BBE\u5907\u6587\u4EF6","files.plugin":"\u63D2\u4EF6\u76EE\u5F55","files.chooseHint":"\u8BF7\u4ECE\u4E0A\u65B9\u4E0B\u62C9\u9009\u62E9 KDBX \u6587\u4EF6\uFF0C\u6216\u5728\u53F3\u4FA7\u4E0A\u4F20 .kdbx \u6587\u4EF6\u3002","files.current":"\u5F53\u524D"},qs={"panel.title":"KDBX","panel.subtitle":"Local KeePass KDBX databases","panel.unlockTitle":"Unlock a vault","panel.unlockSubtitle":"Open a KDBX file from the device running this browser; the master password goes only to this Host and stays in memory by default.","panel.recent":"Recent","panel.noRecent":"No recent vaults yet","panel.openVaults":"Unlocked vaults","panel.useVault":"Switch","panel.tabUnlock":"Unlock","panel.tabCreate":"New vault","panel.newVaultAction":"Create a new KDBX vault","panel.pathPlaceholder":"/path/to/vault.kdbx","panel.pathRequired":"Choose a KDBX file first","panel.passwordPlaceholder":"Enter master password","panel.keyFilePlaceholder":"Key file path (optional)","panel.remember":"Remember password for agent tools","panel.rememberHint":"Stores the master password and key-file bytes in the local DSH credential store so agent tools can unlock this file; otherwise they stay only in memory.","panel.keyFileHint":"Optional; password and key file can be used together.","panel.keyFileHintHost":"Optional; the selected key file is also stored on the DSH Host and can be used with a password.","panel.unlock":"Unlock","panel.unlocking":"Unlocking\u2026","panel.creating":"Creating\u2026","panel.createTitle":"Create a new KDBX vault","panel.createName":"Database name","panel.createNamePlaceholder":"My vault","panel.createPassword":"Master password","panel.createConfirm":"Confirm master password","panel.mismatch":"The passwords do not match","panel.generateKeyFile":"Generate a new key file","panel.generateKeyFileHint":"Generates a random key file and later prompts you to save it to this device.","panel.keyFileRequired":"Choose a key file location when generating one","panel.overwrite":"Overwrite existing file","panel.overwriteKeyFile":"Overwrite existing key file","panel.create":"Create and unlock","panel.strongPassword":"Enter a master password or configure a key file","panel.securityNote":"Saves are atomic, the file mode is 600, and master passwords never enter logs.","panel.noVault":"No vault is unlocked","panel.back":"Back","panel.refreshStatus":"Refresh status","panel.credentialsUnavailable":"No DSH credential store is available in this profile, so the password cannot be remembered.","panel.openExisting":"Open","common.cancel":"Cancel","common.confirm":"Confirm","common.save":"Save","common.saving":"Saving\u2026","common.saved":"Saved","common.delete":"Delete","common.close":"Close","common.copy":"Copy","common.copied":"Copied","common.use":"Use","common.generate":"Generate","common.regenerate":"Regenerate","common.loading":"Loading\u2026","common.retry":"Retry","common.back":"Back","common.open":"Open","common.optional":"Optional","common.name":"Name","common.path":"Path","common.password":"Master password","common.error":"Something went wrong","common.dismiss":"Dismiss","common.remove":"Remove","common.add":"Add","common.confirmTitle":"Please confirm","common.discard":"Discard","common.discardTitle":"Discard changes","common.new":"New","common.create":"Create","common.edit":"Edit","common.choose":"Choose","common.settings":"Settings","common.lock":"Lock","common.restore":"Restore","common.upload":"Upload","common.download":"Download","common.export":"Export","common.reload":"Reload","common.overwrite":"Overwrite","common.apply":"Apply","common.update":"Update","common.cleanup":"Clean","common.empty":"Empty","common.merge":"Merge","common.attach":"Attach","common.all":"All","errors.invalidCredentials":"The master password or key file is incorrect.","errors.locked":"The vault is locked. Unlock it again.","errors.fileExists":"The target file already exists.","errors.fileChanged":"The file changed on disk after unlocking. Reload it or force-save to overwrite it.","errors.fileNotFound":"The file was not found.","errors.notKdbx":"The selected file is not a KDBX database.","errors.unsupported":"This KDBX version or feature is not supported.","errors.corrupt":"The file is corrupt or cannot be decrypted.","errors.keyfile":"The key file is invalid.","errors.tooLarge":"The file exceeds the size limit.","errors.pathNotAllowed":"The path is outside the plugin allow-list.","errors.noCredentials":"A master password or key file is required.","errors.rawPasswordDisabled":"Tools cannot take a raw master password. Unlock in the vault panel or set passwordEnv.","errors.revealDisabled":"Agent reveal is disabled.","errors.mutationsDisabled":"Agent mutations are disabled.","errors.notFound":"The entry or group was not found.","errors.totp":"Could not generate TOTP: {message}","errors.generic":"Operation failed: {message}","toolbar.save":"Save","toolbar.saving":"Saving\u2026","toolbar.lock":"Lock","autolock.label":"Auto-lock","autolock.off":"Auto-lock off","autolock.paused":"Auto-lock paused","autolock.locking":"Locking\u2026","autolock.lockNow":"Lock now","autolock.aria":"Idle auto-lock countdown","toolbar.settings":"Database settings","toolbar.generator":"Password generator","toolbar.newEntry":"New entry","toolbar.newGroup":"New group","toolbar.search":"Search titles, usernames, URLs, notes, tags\u2026","toolbar.allEntries":"All entries","toolbar.unsaved":"Unsaved changes","toolbar.saved":"Saved","toolbar.entryCount":"{count} entries","toolbar.filtered":"Showing {shown} of {total} entries","toolbar.searchInGroup":"Search in {group}\u2026","toolbar.forceSave":"Force save","toolbar.reload":"Reload from device file","toolbar.refresh":"Refresh","toolbar.back":"Back","toolbar.savedToast":"Database saved","toolbar.lockedToast":"Locked","tree.all":"All entries","tree.recycle":"Recycle bin","tree.recycleShort":"Trash","tree.expand":"Expand","tree.collapse":"Collapse","tree.groups":"Groups","tree.loading":"Loading groups\u2026","tree.selectGroup":"Select group","tree.root":"Root group","list.empty":"No entries","list.emptySearch":"No matching entries","list.emptyHint":"Use \u201CNew entry\u201D to add one","list.expired":"Expired","list.totp":"TOTP","list.attachment":"{count} attachments","list.newTitle":"New entry","list.loading":"Loading entries\u2026","list.noSelection":"Select an entry","list.noSelectionHint":"Select an entry from the list or create a new one.","list.groupHint":"Select a group to view or edit it.","entry.untitled":"Untitled","entry.title":"Title","entry.username":"Username","entry.password":"Password","entry.url":"URL","entry.notes":"Notes","entry.tags":"Tags","entry.tagsPlaceholder":"Separate with commas","entry.group":"Group","entry.customFields":"Custom fields","entry.addField":"Add field","entry.fieldName":"Field name","entry.fieldValue":"Field value","entry.fieldProtected":"Protected","entry.fieldNameRequired":"Custom fields need a name","entry.duplicateField":"Duplicate field name: {name}","entry.standardField":"Cannot use a standard field name: {name}","entry.expires":"Expires","entry.expiryTime":"Expiry time","entry.expiryRequired":"Set an expiry time when expiry is enabled","entry.advanced":"Advanced","entry.overrideUrl":"URL override","entry.icon":"Standard icon number","entry.iconInvalid":"The icon number must be an integer between 0 and 68","entry.fgColor":"Foreground color","entry.bgColor":"Background color","entry.colorPlaceholder":"#rrggbb","entry.attachments":"Attachments","entry.addAttachment":"Add attachment","entry.uploading":"Adding\u2026","entry.attachmentExisting":"An attachment with this name exists and will be replaced.","entry.noAttachments":"No attachments","entry.download":"Download","entry.deleteAttachment":"Delete attachment","entry.deleteAttachmentConfirm":"Remove attachment \u201C{name}\u201D from this entry?","entry.history":"History","entry.historyEmpty":"No history yet","entry.historyLoad":"View history","entry.restoreHistory":"Restore","entry.restoreHistoryConfirm":"Restore the snapshot from {time}? The current state will be added to history.","entry.historyTime":"Time","entry.save":"Save entry","entry.saving":"Saving\u2026","entry.delete":"Delete entry","entry.addAction":"Add","entry.removeAction":"Remove","entry.deletePermanently":"Delete permanently","entry.deleteConfirm":"Move \u201C{title}\u201D to the recycle bin?","entry.deletePermanentConfirm":"Permanently delete \u201C{title}\u201D? This cannot be undone.","entry.restore":"Restore from recycle bin","entry.saveSuccess":"Entry saved","entry.deleteSuccess":"Entry deleted","entry.restoreSuccess":"Entry restored","entry.copyPassword":"Copy password","entry.showPassword":"Show password","entry.hidePassword":"Hide password","entry.generate":"Generate","entry.openUrl":"Open URL","entry.mobileBack":"Back to list","entry.modified":"Modified: {time}","entry.markedProtected":"Protected fields are shown as password inputs by default.","entry.restoreHistorySuccess":"History restored","entry.attachmentAdded":"Attachment added","entry.attachmentRemoved":"Attachment removed","entry.historyLoadError":"Could not load history: {message}","entry.unsavedSwitchTitle":"Unsaved changes","entry.unsavedSwitch":"The current editor has unsaved changes. Continuing will discard them. Continue?","totp.title":"One-time password","totp.remaining":"Refreshes in {seconds}s","totp.copy":"Copy code","totp.error":"Could not generate code: {message}","group.title":"Group","group.root":"Root group","group.recycle":"Recycle bin","group.notes":"Notes","group.tags":"Tags","group.parent":"Parent group","group.entries":"Entries","group.groups":"Subgroups","group.save":"Save group","group.delete":"Delete group","group.deleteConfirm":"Move group \u201C{name}\u201D to the recycle bin? Its entries move with it.","group.deletePermanentConfirm":"Permanently delete group \u201C{name}\u201D and its contents?","group.deletePermanently":"Delete group permanently","group.emptyRecycle":"Empty recycle bin","group.emptyRecycleConfirm":"Permanently delete everything in the recycle bin?","group.restore":"Restore group","group.restoreSuccess":"Group restored","group.saveSuccess":"Group saved","group.deleteSuccess":"Group deleted","group.emptySuccess":"Removed {entries} entries and {groups} groups","group.rootCannotDelete":"The root group cannot be deleted","group.recycleCannotDelete":"The recycle bin cannot be deleted; empty it instead","group.directEntries":"Direct entries: {count}","group.totalEntries":"All entries: {count}","group.nameRequired":"The group name is required","settings.title":"Database settings","settings.pluginTitle":"Plugin settings","settings.general":"General","settings.autoLock":"Auto-lock after idle (minutes)","settings.autoLockHint":"Set 0 to disable. Idle vaults lock automatically after this time; dirty vaults are saved first when possible.","settings.autoLockInvalid":"Enter a whole number of minutes from 0 to 1440","settings.autoLockSaved":"Auto-lock time updated","settings.overview":"Overview","settings.name":"Name","settings.path":"Path","settings.keyFile":"Key file","settings.format":"Format","settings.kdf":"Key derivation","settings.cipher":"Cipher","settings.entries":"Entries","settings.groups":"Groups","settings.savedCredential":"Agent credential","settings.savedYes":"Saved","settings.savedNo":"Not saved","settings.credentials":"Change master password / key file","settings.newPassword":"New master password","settings.confirmPassword":"Confirm new password","settings.passwordMismatch":"The passwords do not match","settings.newKeyFile":"New key file","settings.generateKeyFile":"Generate a new key file","settings.removeKeyFile":"Stop using the key file","settings.removePassword":"Remove master password (use key file only)","settings.removePasswordShort":"Password","settings.removeKeyFileShort":"Key","settings.passwordConflict":"Cannot set a new password and remove the password at the same time","settings.invalidColor":"Colors must be in #RRGGBB format","settings.applyCredentials":"Update and save","settings.credentialsHint":"Leave the new password blank to keep the current one. Changes are written immediately. A remembered agent credential is updated when the new factors are available, or removed otherwise; unlock with Remember to store it again.","settings.needChange":"Enter a new password, a key file, or remove the key file","settings.credentialsSuccess":"Credentials updated","settings.formatKdf":"File format and KDF","settings.version":"Version","settings.kdfSelect":"Key derivation","settings.applyVersion":"Set version","settings.applyKdf":"Set KDF","settings.formatHint":"Changing format or KDF saves and re-encrypts the file immediately. KDBX 3 supports AES-KDF only.","settings.versionSuccess":"Version updated","settings.kdfSuccess":"KDF updated","settings.maintenance":"Maintenance","settings.cleanup":"Clean unused data","settings.cleanupHint":"Trim history to the database rules and remove unused attachments and custom icons.","settings.emptyRecycle":"Empty recycle bin","settings.createRecycle":"Create recycle bin","settings.forgetCredential":"Forget saved agent credential","settings.forgetCredentialHint":"After removal, agent tools need a password, passwordEnv, or an unlock in the panel.","settings.reload":"Reload from device file","settings.reloadHint":"Discard unsaved in-memory changes and reread the KDBX file on this device.","settings.merge":"Merge another vault","settings.mergePath":"Other KDBX file","settings.mergePassword":"Other vault master password","settings.mergeKeyFile":"Other vault key file","settings.mergeButton":"Merge and save","settings.mergeHint":"Choose another KDBX file from this device. Both databases must share the same root UUID; merge handles additions, edits and deletions with KeePass rules.","settings.mergeSuccess":"Merged and saved","settings.cleanupSuccess":"Cleaned and saved","settings.forgetSuccess":"Saved agent credential removed","settings.reloadSuccess":"Reloaded from the device file","settings.confirmCleanup":"Clean history, unused attachments and icons?","settings.confirmEmpty":"Permanently delete everything in the recycle bin?","settings.confirmForget":"Delete this vault\u2019s master password from the DSH credential store?","settings.confirmReload":"Discard unsaved in-memory changes and reload from disk?","settings.confirm":"Confirm","settings.warning":"This cannot be undone.","settings.kdfUnavailable3":"KDBX 3 uses AES-KDF","settings.mergePathRequired":"Choose the KDBX file to merge first","settings.kdfSummaryArgon":"{algorithm} \xB7 {memory} MiB \xB7 {iterations} passes \xB7 parallelism {parallelism}","settings.kdfSummaryAes":"AES-KDF \xB7 {rounds} rounds","settings.emptySuccess":"Recycle bin emptied","settings.createRecycleSuccess":"Recycle bin created","settings.noRecycle":"This database has no recycle bin enabled","settings.close":"Close","gen.title":"Password generator","gen.modePassword":"Random password","gen.modePassphrase":"Passphrase","gen.length":"Length","gen.lowercase":"Lowercase letters","gen.uppercase":"Uppercase letters","gen.digits":"Digits","gen.symbols":"Symbols","gen.excludeAmbiguous":"Exclude ambiguous characters (Il1O0o)","gen.words":"Word count","gen.separator":"Separator","gen.capitalize":"Capitalize words","gen.includeNumber":"Include a random number","gen.modePasswordShort":"Password","gen.lowercaseShort":"Lowercase","gen.uppercaseShort":"Uppercase","gen.excludeAmbiguousShort":"Ambiguous","gen.capitalizeShort":"Capitalize","gen.includeNumberShort":"Number","gen.anotherTitle":"Generate another with the same options","gen.generate":"Generate","gen.generating":"Generating\u2026","gen.result":"Generated value","gen.entropy":"About {bits} bits of entropy","gen.lengthInfo":"{length} characters","gen.strengthWeak":"Weak","gen.strengthFair":"Fair","gen.strengthStrong":"Strong","gen.strengthVeryStrong":"Very strong","gen.use":"Use in entry","gen.error":"Generation failed: {message}","gen.needClass":"Select at least one character class","gen.regenerate":"Regenerate","gen.another":"Another","gen.copied":"Generated value copied","modal.close":"Close","modal.unsavedWarn":"Closing this dialog does not discard content already saved to the file.","common.on":"on","common.off":"off","common.copyFailed":"Copy failed; select the text manually.","common.replace":"Replace","panel.agentAccessSummary":"Agent tools: reveal protected content {reveal}, edit vault content {mutations}, raw password arguments {passwordArgs}. Revealed values and attachment contents enter tool results and session logs.","panel.agentToolsDisabled":"Agent tools are disabled in the plugin configuration.","toolbar.vaults":"Vaults & history","toolbar.unsavedBanner":"There are unsaved editor changes; auto-lock is paused until you save or discard them.","toolbar.newEntryHint":"Creates and saves a new entry immediately","toolbar.newGroupHint":"Creates and saves a new group immediately","entry.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete \u201C{title}\u201D? This cannot be undone.","group.deleteNoRecycleConfirm":"This vault has no enabled recycle bin. Permanently delete group \u201C{name}\u201D and its contents? This cannot be undone.","entry.restoreHistoryUnsavedConfirm":"Restore the snapshot from {time}? Unsaved edits will be discarded, and the current saved state will be added to history.","entry.replaceAttachmentTitle":"Replace attachment","entry.replaceAttachmentConfirm":"An attachment named \u201C{name}\u201D already exists and will be replaced. Continue?","entry.createSuccess":"New entry created and saved","group.createSuccess":"Group \u201C{name}\u201D created and saved","group.edit":"Edit group","settings.agentAccess":"Agent access","common.change":"Change","panel.kdbxFile":"KDBX file","panel.openKdbxFile":"Open KDBX file","panel.saveLocation":"Save location","panel.chooseSaveLocation":"Choose save location","panel.keyFileChoice":"Key file (optional)","panel.chooseKeyFile":"Choose key file","panel.keyFileTarget":"Key file location","panel.chooseKeyFileTarget":"Choose key file location","file.fileName":"File name","file.fileNameRequired":"Enter a file name","file.home":"Home","file.up":"Up","file.showAll":"Show all files","file.loading":"Loading folder\u2026","file.loadError":"Could not read folder: {message}","file.empty":"Nothing to show in this folder","file.truncated":"The listing was truncated; only the first part is shown","panel.openFileHint":"Choose a .kdbx file from the device running this browser.","panel.saveFileHint":"Save the new database to this device after creating it.","panel.openFileHintDevice":"Pick a .kdbx file from the device running this browser. It is uploaded to a temporary Host work copy; saves write back to this device or prompt for a download.","panel.saveFileHintDevice":"After creation the .kdbx file can be saved in this browser; mobile devices are prompted to download it.","panel.deviceSaveHint":"Downloads {name} to this device; after creation you can also use \u201CSave to device\u201D.","panel.keyFileSaveHint":"A random key file is generated and you will be prompted to save it to this device.","panel.browserSession":"Browser session","panel.securityNoteDevice":"KDBX bytes go only to a private temporary copy on this DSH Host; nothing reaches your device until it is written back or downloaded. Master passwords never enter logs.","panel.securityNoteHost":"This vault is stored on the DSH Host, and saves write directly back to the Host file. Master passwords never enter logs.","panel.securityNoteNew":"New vaults and their key files are stored directly in the persistent DSH Host directory; no write-back or download is needed. Master passwords never enter logs.","local.deviceFile":"File on this device","local.kdbxDescription":"KDBX database","local.keyFileDescription":"Key file","local.mergeDescription":"KDBX file to merge","local.pending":"Not saved to device yet","toolbar.saveToDevice":"Save to device","toolbar.savingToDevice":"Saving to device\u2026","toolbar.deviceSavedToast":"Saved to device","toolbar.savedHostOnlyToast":"Saved to the temporary Host copy; not on your device yet","toolbar.saveTempTitle":"Saves to the temporary Host copy; use \u201CSave to device\u201D to update your file","toolbar.downloadCopy":"Download copy","toolbar.downloadedToast":"Downloaded copy: {name}","toolbar.unsavedToDevice":"Changes are not on your device yet; they exist only in the temporary Host copy.","toolbar.localWriteFailed":"Could not write the local file: {message}","toolbar.browserCopy":"temporary browser copy","toolbar.lockUnsavedToDeviceConfirm":"Changes have not been saved to your device. Locking deletes the temporary Host copy, so undownloaded changes are lost. Lock anyway?","toolbar.lockUnsavedToDeviceLabel":"Lock anyway","settings.localFile":"Local file","settings.localFileHandle":"Writable file on this device","settings.localFilePending":"Temporary Host copy only; not saved to device","settings.temporaryCopy":"Temporary browser copy","download.title":"Save to device","download.save":"Save to device","download.close":"Later","download.vaultHint":"The new database {name} is not on your device yet. Save it now or it will be lost when this vault locks or closes.","download.keyFileHint":"The new key file {name} must be saved to your device; without it the vault cannot be decrypted.","download.savedToast":"Download started for {name}","download.failed":"Could not save to device: {message}","errors.tooManyVaults":"Too many vaults are open at once; lock one first.","errors.vaultDirty":"The vault has unsaved changes.","errors.localWriteFailed":"Could not write the local file: {message}","errors.localWritePermission":"Permission to write that file was denied. Choose the file again or use \u201CDownload copy\u201D.","errors.localPickerFailed":"Could not open the file picker: {message}","errors.localReadFailed":"Could not read the selected file: {message}","errors.uploadTooLarge":"The file exceeds the upload limit ({limit}).","recent.title":"Recent databases","recent.clear":"Clear","recent.clearConfirm":"Clear recent databases? This does not delete any KDBX files on your device.","recent.lastOpened":"Last opened {time}","recent.pickAgain":"Choose file again","recent.remove":"Remove from recent databases","recent.hint":"Recent entries store only the database name, file name and open time. Browsers that support it remember the file handle for direct reopening; otherwise you will choose the file again after clicking.","switcher.title":"Vaults & history","switcher.current":"Current","switcher.unlocked":"Unlocked","switcher.noRecent":"No recent databases yet","switcher.openOther":"Open another file\u2026","switcher.loading":"Loading recent databases\u2026","panel.saveFileHintHost":"New databases and their key files are stored on the DSH Host in {dir}; no download is needed.","panel.keyFileSaveHintHost":"The generated key file is stored in the same DSH Host directory.","recent.hostVault":"Host file","files.title":"Local Workspaces","files.refresh":"Refresh","files.menu":"Files","files.menuTitle":"Open file list","files.discover":"Discover","files.refreshTitle":"Reload KDBX files under {root}","files.upload":"Upload","files.uploadTitle":"Upload a .kdbx file from this device","files.uploading":"Uploading\u2026","files.uploaded":"Uploaded {name}","files.remove":"Remove from list","files.moreActions":"More actions","files.deleteFile":"Remove file","files.deleteTitle":"Remove file","files.deleteConfirm":"Permanently delete {name}? This cannot be undone.","files.deleted":"Removed {name}","files.removeShort":"Remove","files.removeCurrentTitle":"Remove the current file from the list (keeps the file on disk)","files.restore":"Restore","files.restoreTitle":"Restore removed files ({count})","files.empty":"No .kdbx files found","files.allHidden":"All files are hidden from the list","files.loading":"Loading files\u2026","files.selectPlaceholder":"Select a KDBX file","files.unlocked":"Unlocked","files.recent":"Recent","files.device":"Device file","files.plugin":"Plugin folder","files.chooseHint":"Choose a KDBX file from the dropdown above, or upload a .kdbx file on the right.","files.current":"Current"};var Ka=`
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

/* Password generator */
.dsh-kdbx-panel .dsh-kdbx-generator-result { gap: 8px; }
.dsh-kdbx-panel .dsh-kdbx-generator-result-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 18px;
}
.dsh-kdbx-panel .dsh-kdbx-generator-result-actions {
  display: flex; align-items: center; gap: 8px; flex: none;
}
.dsh-kdbx-panel .dsh-kdbx-generator-again {
  min-height: 28px; padding: 0 8px; border-radius: 8px; font-size: 11.5px;
}
.dsh-kdbx-panel .dsh-kdbx-generator-result-head .dsh-kdbx-spinner-wrap { font-size: 11.5px; }
.dsh-kdbx-panel .dsh-kdbx-generator-value { font-size: 20px; line-height: 1.35; }
.dsh-kdbx-panel .dsh-kdbx-generator-value-busy { opacity: .5; }
.dsh-kdbx-panel .dsh-kdbx-generator-meta {
  display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px;
  font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
}
.dsh-kdbx-panel .dsh-kdbx-generator-strength {
  display: inline-flex; align-items: center; padding: 1px 7px; border-radius: 999px;
  font-size: 11px; font-weight: 600; line-height: 1.55;
}
.dsh-kdbx-panel .dsh-kdbx-generator-strength[data-level="weak"] {
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-generator-strength[data-level="fair"] {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-generator-strength[data-level="strong"],
.dsh-kdbx-panel .dsh-kdbx-generator-strength[data-level="very"] {
  color: var(--dsh-kdbx-accent); background: var(--dsh-kdbx-accent-soft);
}
.dsh-kdbx-panel .dsh-kdbx-generator-meter {
  height: 4px; border-radius: 999px; overflow: hidden;
  background: color-mix(in srgb, var(--dsw-alias-border-l2, var(--dsh-kdbx-border)) 55%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span {
  display: block; height: 100%; border-radius: inherit;
  transition: width .2s ease, background-color .2s ease;
}
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span[data-level="weak"] { background: var(--dsw-alias-state-error-primary); }
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span[data-level="fair"] { background: var(--dsw-alias-state-warn-primary); }
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span[data-level="strong"] {
  background: color-mix(in srgb, var(--dsh-kdbx-accent) 72%, transparent);
}
.dsh-kdbx-panel .dsh-kdbx-generator-meter > span[data-level="very"] { background: var(--dsh-kdbx-accent); }
.dsh-kdbx-panel .dsh-kdbx-generator-slider {
  display: flex; flex-direction: column; gap: 4px; min-width: 0;
}
.dsh-kdbx-panel .dsh-kdbx-generator-slider-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
}
.dsh-kdbx-panel .dsh-kdbx-generator-slider-value {
  font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary);
}
.dsh-kdbx-panel .dsh-kdbx-range {
  width: 100%; min-width: 0; height: 24px; margin: 0;
  accent-color: var(--dsh-kdbx-accent); cursor: pointer;
}
@media (pointer: coarse) {
  .dsh-kdbx-panel .dsh-kdbx-range { height: 40px; }
  .dsh-kdbx-panel .dsh-kdbx-generator-again { min-height: 40px; }
}

/* Mobile file drawer and touch refinements */
.dsh-kdbx-panel .dsh-kdbx-mobile-only { display: none; }
.dsh-kdbx-panel .dsh-kdbx-mobile-banners { display: none; }
.dsh-kdbx-panel .dsh-kdbx-mobile-drawer-layer { display: none; }
@media (max-width: 1150px) {
  .dsh-kdbx-panel .dsh-kdbx-mobile-only { display: inline-flex; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-banners {
    display: flex; flex-direction: column; flex: none; gap: 8px; padding: 0 12px; min-width: 0;
  }
  .dsh-kdbx-panel .dsh-kdbx-mobile-banners:empty { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-banners .dsh-kdbx-banner { margin: 8px 0 0; }
  .dsh-kdbx-panel .dsh-kdbx-app .dsh-kdbx-filesidebar { display: none !important; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-layer {
    position: fixed; inset: 0; z-index: 950; display: flex;
    background: rgba(0, 0, 0, .32);
    backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px);
  }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer {
    width: min(320px, 86vw); max-width: 100vw;
    height: 100vh; height: 100dvh; max-height: 100dvh;
    display: flex; flex-direction: column; min-width: 0; min-height: 0; overflow: hidden;
    background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
    box-shadow: 0 12px 32px rgba(0, 0, 0, .24);
    padding-left: env(safe-area-inset-left, 0px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-head {
    flex: none; display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: calc(12px + env(safe-area-inset-top, 0px)) 12px 10px;
    border-bottom: .5px solid var(--dsw-alias-border-l2, var(--dsh-kdbx-border));
  }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-head strong { font-size: 15px; font-weight: 650; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-body {
    flex: 1; min-height: 0; min-width: 0; display: flex; flex-direction: column; overflow: hidden;
  }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-body .dsh-kdbx-sidebar-head { padding: 10px 12px 4px; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-body .dsh-kdbx-sidebar-head-path { display: none; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-body .dsh-kdbx-filelist {
    flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden;
    padding: 8px 10px calc(12px + env(safe-area-inset-bottom, 0px));
    display: flex; flex-direction: column; gap: 2px;
  }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-body .dsh-kdbx-file-rowwrap { width: 100%; max-width: 100%; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-body .dsh-kdbx-file-row { flex: 1; height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-body .dsh-kdbx-file-row-menu { width: 44px; height: 44px; }

  .dsh-kdbx-panel button,
  .dsh-kdbx-panel label.dsh-kdbx-check,
  .dsh-kdbx-panel label.dsh-kdbx-switch,
  .dsh-kdbx-panel summary { min-height: 40px !important; }
  .dsh-kdbx-panel button { min-width: 40px !important; }
  .dsh-kdbx-panel .dsh-kdbx-inline-icon {
    width: 40px !important; height: 40px !important; right: 2px;
  }
  .dsh-kdbx-panel .dsh-kdbx-inline-icon + .dsh-kdbx-inline-icon { right: 42px; }
  .dsh-kdbx-panel .dsh-kdbx-input-with-actions .dsh-kdbx-input { padding-right: 86px; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row,
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer .dsh-kdbx-file-row { height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-filesidebar .dsh-kdbx-file-row-menu,
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer .dsh-kdbx-file-row-menu { width: 44px; height: 44px; }
  .dsh-kdbx-panel .dsh-kdbx-detail-footer .dsh-kdbx-btn,
  .dsh-kdbx-panel .dsh-kdbx-section-title .dsh-kdbx-btn-small { min-height: 40px !important; }
  .dsh-kdbx-panel .dsh-kdbx-range { height: 40px; }

  .dsh-kdbx-panel input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]),
  .dsh-kdbx-panel select,
  .dsh-kdbx-panel textarea,
  .dsh-kdbx-panel .dsh-kdbx-input,
  .dsh-kdbx-panel .dsh-kdbx-search,
  .dsh-kdbx-panel .dsh-kdbx-vault-select,
  .dsh-kdbx-panel .dsh-kdbx-range { font-size: 16px; }
}
@media (min-width: 1151px) {
  .dsh-kdbx-panel .dsh-kdbx-mobile-drawer-layer { display: none !important; }
}
@media (min-width: 681px) {
  .dsh-kdbx-panel .dsh-kdbx-modal-layer {
    padding: max(24px, env(safe-area-inset-top, 0px)) max(24px, env(safe-area-inset-right, 0px))
      max(24px, env(safe-area-inset-bottom, 0px)) max(24px, env(safe-area-inset-left, 0px));
  }
  .dsh-kdbx-panel .dsh-kdbx-modal {
    max-height: calc(100vh - 48px);
    max-height: calc(100dvh - 48px);
  }
}
`;var{useCallback:He,useEffect:pe,useMemo:xa,useRef:Ce,useState:T}=t,La="dshKdbx";function ns(e){let{unlocked:s,created:n,...r}=P(e);return r}function Bn(){let[e,s]=T(()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 1150px)").matches);return pe(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let n=window.matchMedia("(max-width: 1150px)"),r=()=>s(n.matches);return n.addEventListener?.("change",r),()=>n.removeEventListener?.("change",r)},[]),e}function Kn(e){let s=Math.max(0,Math.ceil(e/1e3)),n=Math.floor(s/3600),r=Math.floor(s%3600/60),d=s%60;return n>0?`${n}:${String(r).padStart(2,"0")}:${String(d).padStart(2,"0")}`:`${r}:${String(d).padStart(2,"0")}`}function Na(e){let s=String(e||""),n=Math.max(s.lastIndexOf("/"),s.lastIndexOf("\\"));return n>=0?s.slice(n+1):s}function Ln(e,s){return!s||!Array.isArray(e)?null:e.find(n=>n&&(s.hostPath?n.path===s.hostPath:n.fileName===s.fileName&&(n.name||"")===(s.name||"")))||null}async function On(e,s){let n=null,r=!1;if(e.handle){let d=await ys(e.handle);d?n={fileName:d.file.name||e.fileName,file:d.file,handle:d.handle,recentId:e.id}:(r=!0,await Es(e.id).catch(()=>{}))}if(!n){let d=await sa({description:s("local.kdbxDescription"),extensions:[".kdbx"],writable:!0});if(!d)return{picked:null,handleCleared:r};n=d.fileName===e.fileName?{...d,recentId:e.id}:d}return{picked:n,handleCleared:r}}function Un({tt:e,config:s,initialError:n,initialLocalFile:r,initialHostTarget:d,createMode:h=!1,onOpened:k}){let u=h?"create":"unlock",[w,p]=T(r||null),[f,y]=T(d||null),[g,N]=T(""),[C,m]=T(""),[D,X]=T(""),[v,B]=T(null),[j,W]=T(!1),[x,O]=T(!1),[z,I]=T(n||""),[me,be]=T(!1),Se=Ce(null),oe=s&&s.vaultDir||"~/.dsh/kdbx-vaults";pe(()=>{n&&I(n)},[n]),pe(()=>{r&&(p(r),y(null),B(null),W(!1),N(""),m(""))},[r]),pe(()=>{d&&(p(null),y(d),B(null),W(!1),N(""),m(""))},[d]),pe(()=>{(w||f)&&u==="unlock"&&Se.current?.focus()},[w,f,u]);function Me(_){W(_),_&&B(null)}function A(){return`${D.trim().replace(/\.kdbx$/i,"").replace(/[\\/:*?"<>|\0]/g,"").trim()||"vault"}.kdbx`}function E(){return`${A().replace(/\.kdbx$/i,"")||"vault"}.key`}async function Z(){if(!me){be(!0),I("");try{let _=await sa({description:e("local.keyFileDescription")});if(!_)return;if(_.file.size>1024*1024){I(e("errors.keyfile"));return}B(_)}catch(_){I(V(e,_))}finally{be(!1)}}}async function Ae(_){if(_.preventDefault(),I(""),u==="unlock"){if(!w&&!f){I(e("files.chooseHint"));return}if(!g&&!v&&!(f&&f.keyFile)){I(e("errors.noCredentials"));return}}else{if(g!==C){I(e("panel.mismatch"));return}if(!g&&!v&&!j){I(e("panel.strongPassword"));return}}if(v&&v.file.size>1024*1024){I(e("errors.keyfile"));return}O(!0);try{if(u==="unlock"){if(f){let De=v?await Xe(v.file):void 0,Be=await H("unlock",{path:f.path,password:g,keyFile:v?void 0:f.keyFile||void 0,keyFileBase64:De}),ie=ns(Be);na(ie.id),await Ba({id:f.recentId,fileName:ie.fileName||f.fileName,name:ie.name||"",size:ie.fileSize??null,handle:null,hostPath:ie.path||f.path,hostKeyFile:ie.keyFile?.path||(v?null:f.keyFile)||null}).catch(()=>{}),N(""),m(""),k(ie);return}let ke=await Xe(w.file),he=v?await Xe(v.file):void 0,Le=await H("openUploaded",{fileName:w.fileName,dataBase64:ke,password:g,keyFileBase64:he}),ne=ns(Le);Wa(ne.id,{fileName:w.fileName,handle:w.handle||null}),Ge(ne.id,{needsDownload:!1,lastError:null}),await Ba({id:w.recentId,fileName:w.fileName||w.file.name,name:ne.name||"",size:w.file.size,handle:w.handle||null}).catch(()=>{}),N(""),m(""),k(ne);return}let Fe=A(),ye=!j&&v?await Xe(v.file):void 0,se=await H("createUploaded",{fileName:Fe,name:D.trim()||void 0,password:g,keyFileBase64:ye,generateKeyFile:j}),fe=ns(se);na(fe.id),await Ba({fileName:fe.fileName||Fe,name:fe.name||D.trim()||"",size:fe.fileSize??null,handle:null,hostPath:fe.path,hostKeyFile:fe.keyFile?.path||null}).catch(()=>{}),N(""),m(""),k(fe)}catch(Fe){I(V(e,Fe))}finally{O(!1)}}let q=u==="create"?e("panel.createTitle"):f?f.fileName||Na(f.path):w?w.fileName:e("panel.unlockTitle"),Ee=u==="create"?e("panel.saveFileHintHost",{dir:oe}):f?f.path:e(w?"local.deviceFile":"files.chooseHint");return t.createElement("div",{className:"dsh-kdbx-unlock"},t.createElement("div",{className:"dsh-kdbx-unlock-inner"},t.createElement("div",{className:"dsh-kdbx-unlock-head"},t.createElement("strong",{title:q},q),t.createElement("span",{title:Ee},Ee)),z?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},z):null,t.createElement("form",{className:"dsh-kdbx-unlock-form",onSubmit:_=>{Ae(_)}},u==="create"?t.createElement(t.Fragment,null,t.createElement(ae,{label:e("panel.createName")},t.createElement("input",{className:"dsh-kdbx-input",value:D,placeholder:e("panel.createNamePlaceholder"),onChange:_=>X(_.target.value),autoComplete:"off"})),t.createElement("div",{className:"dsh-kdbx-field"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.saveLocation")),t.createElement("div",{className:"dsh-kdbx-file-card","data-prominent":"true"},t.createElement("span",{className:"dsh-kdbx-file-icon"},t.createElement(S,{name:"file",size:17})),t.createElement("div",{className:"dsh-kdbx-file-meta"},t.createElement("strong",null,A()),t.createElement("span",{title:oe},oe))),t.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.saveFileHintHost",{dir:oe})))):null,u==="create"||w||f?t.createElement(t.Fragment,null,t.createElement("div",{className:"dsh-kdbx-form-grid"},t.createElement(ae,{label:e("common.password")},t.createElement("input",{className:"dsh-kdbx-input",type:"password",ref:Se,value:g,placeholder:e("panel.passwordPlaceholder"),onChange:_=>N(_.target.value),autoComplete:u==="create"?"new-password":"current-password"})),u==="create"?t.createElement(ae,{label:e("panel.createConfirm")},t.createElement("input",{className:"dsh-kdbx-input",type:"password",value:C,onChange:_=>m(_.target.value),autoComplete:"new-password"})):null),u==="create"?t.createElement("div",{className:"dsh-kdbx-check-grid"},t.createElement("label",{className:"dsh-kdbx-check",title:e("panel.generateKeyFile")},t.createElement("input",{type:"checkbox",checked:j,onChange:_=>Me(_.target.checked)}),t.createElement("span",null,e("common.generate")))):null,u==="create"&&j?t.createElement("div",{className:"dsh-kdbx-field"},t.createElement("span",{className:"dsh-kdbx-field-label"},e("panel.keyFileTarget")),t.createElement("div",{className:"dsh-kdbx-file-card"},t.createElement("span",{className:"dsh-kdbx-file-icon"},t.createElement(S,{name:"key",size:17})),t.createElement("div",{className:"dsh-kdbx-file-meta"},t.createElement("strong",null,E()),t.createElement("span",{title:oe},oe))),t.createElement("span",{className:"dsh-kdbx-field-hint"},e("panel.keyFileSaveHintHost"))):t.createElement(pa,{tt:e,label:e("panel.keyFileChoice"),value:v?.fileName||(f?.keyFile?Na(f.keyFile):""),detail:v?e("local.deviceFile"):f?.keyFile||"",onChoose:()=>{Z()},onClear:v||f?.keyFile?()=>{B(null),f?.keyFile&&y({...f,keyFile:null})}:void 0,chooseLabel:e("common.choose"),chooseTitle:e("panel.chooseKeyFile"),hint:e(u==="create"?"panel.keyFileHintHost":"panel.keyFileHint"),disabled:me}),t.createElement("div",{className:"dsh-kdbx-field-hint"},Ra(e,s)),t.createElement("div",{className:"dsh-kdbx-unlock-note"},e(u==="create"?"panel.securityNoteNew":f?"panel.securityNoteHost":"panel.securityNoteDevice")),t.createElement("button",{type:"submit",className:"dsh-kdbx-btn dsh-kdbx-btn-primary dsh-kdbx-unlock-submit",disabled:x||me,title:e(u==="create"?"panel.create":"panel.unlock"),"aria-label":e(u==="create"?"panel.create":"panel.unlock")},x?t.createElement(Ne,{label:e(u==="create"?"panel.creating":"panel.unlocking")}):t.createElement(t.Fragment,null,t.createElement(S,{name:u==="create"?"plus":"unlock",size:16})," ",e(u==="create"?"common.create":"panel.unlock")))):t.createElement("div",{className:"dsh-kdbx-field-hint"},e("files.chooseHint")))))}function In({tt:e,minutes:s,editorDirty:n,lastActivityRef:r,busy:d,onLockNow:h,onAutoLock:k}){let[u,w]=T(()=>Date.now()),[p,f]=T(!1),y=Ce(!1),g=Ce(k);g.current=k;let N=Number(s),C=Number.isFinite(N)&&N>0?N*6e4:0;pe(()=>{if(!(C>0)||n)return;let x=()=>{let z=Date.now();if(w(z),r.current+C-z>0){y.current=!1;return}y.current||(y.current=!0,f(!0),Promise.resolve(g.current?.()).then(I=>{I||(y.current=!1,f(!1))}).catch(()=>{y.current=!1,f(!1)}))};x();let O=setInterval(x,1e3);return()=>clearInterval(O)},[C,n,r]),pe(()=>{(!(C>0)||n)&&(y.current=!1,f(!1))},[C,n]);let m=C<=0?"off":n?"paused":p?"locking":"active",D=C>0&&m==="active"?Math.max(0,r.current+C-u):0,X=C>0&&m==="active"?Math.min(1,Math.max(0,D/C)):m==="paused"?1:0,v=m==="active"&&D<=6e4,B=Math.round(X*100),j,W="";return m==="off"?j=e("autolock.off"):m==="paused"?j=e("autolock.paused"):m==="locking"?j=e("autolock.locking"):(j=e("autolock.label"),W=Kn(D)),t.createElement("div",{className:"dsh-kdbx-autolockbar","data-state":m,"data-urgent":v?"true":void 0},t.createElement("div",{className:"dsh-kdbx-autolock-info"},t.createElement(S,{name:"clock",size:13}),t.createElement("span",{className:"dsh-kdbx-autolock-label"},j),W?t.createElement("strong",{className:"dsh-kdbx-autolock-time"},W):null),t.createElement("div",{className:"dsh-kdbx-autolock-track",role:"progressbar","aria-label":e("autolock.aria"),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":B},t.createElement("span",{className:"dsh-kdbx-autolock-fill",style:{width:`${m==="paused"?100:B}%`}})),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-autolock-lock",disabled:d,title:e("autolock.lockNow"),"aria-label":e("autolock.lockNow"),onClick:h},t.createElement(S,{name:"lock",size:12})," ",e("common.lock")))}function jn({tt:e,vault:s,config:n,onVaultChange:r,onLocked:d,onQueueDownload:h,notify:k,draftGuardRef:u,sidebarHeader:w}){let p=s.id,[f,y]=T(null),[g,N]=T([]),[C,m]=T([]),[D,X]=T(0),[v,B]=T("all"),[j,W]=T(""),[x,O]=T(""),[z,I]=T(null),[me,be]=T(!1),[Se,oe]=T(!1),[Me,A]=T(!0),[E,Z]=T(!1),[Ae,q]=T(null),[Ee,_]=T(()=>new Set),[Fe,ye]=T(!1),[se,fe]=T(""),[ke,he]=T(""),[Le,ne]=T(!1),[De,Be]=T(!1),[ie,Ye]=T(null),[ee,ce]=T(!1),[Je,te]=T(!1),Te=Bn(),ve=Ce(Te),Ve=Ce(0),l=Ce(null),R=Ce(null),b=Ce(null),[U,le]=ha(e),Pe=Ce(Date.now()),Ke=Ce(null);if(Ke.current===null){let c=Date.parse(s.lastAccessAt||"");Ke.current=Number.isFinite(c)?Math.min(c,Date.now()):Date.now()}let Ze=Ce(ee);Ze.current=ee;let re=Ce(ee);re.current!==ee&&(ee||(Ke.current=Date.now()),re.current=ee);let Y=Aa(p),de=He(c=>{let L=c&&typeof c=="object"?c.code:void 0;if(L==="vault-locked"){na(p),d(V(e,c));return}if(L==="group-not-found"){B("all"),W(""),O(""),te(!1),I(null),q(null);return}q({message:V(e,c),code:L||""}),H("info",{vault:p}).then(Q=>r(P(Q))).catch(()=>{})},[e,d,r,p]),ze=He(async()=>{try{let c=P(await H("tree",{vault:p}));y(c.tree),N(c.groups||[]),c.vault&&r(c.vault)}catch(c){de(c)}finally{A(!1)}},[p,r,de]),ge=He(async(c,L)=>{let Q=++Ve.current;oe(!0);try{let ea=P(await H("list",{vault:p,groupId:c,query:L,limit:500}));if(Q!==Ve.current)return;m(ea.entries||[]),X(ea.total||0)}catch(ea){Q===Ve.current&&de(ea)}finally{Q===Ve.current&&oe(!1)}},[p,de]);pe(()=>{ze()},[ze]),pe(()=>{if(!j.trim()){O("");return}let c=setTimeout(()=>O(j.trim()),250);return()=>clearTimeout(c)},[j]),pe(()=>{ge(v,x)},[ge,v,x]),pe(()=>{let c=["pointerdown","keydown","wheel","touchstart","input"],L=()=>{Pe.current=Date.now(),H("touch",{vault:p}).catch(aa=>{aa&&aa.code==="vault-locked"&&de(aa)})},Q=()=>{Ke.current=Date.now(),!(Date.now()-Pe.current<5e3)&&L()};for(let aa of c)window.addEventListener(aa,Q,{passive:!0});ee&&L();let ea=ee?setInterval(()=>{L()},15e3):null;return()=>{for(let aa of c)window.removeEventListener(aa,Q);ea&&clearInterval(ea)}},[p,de,ee]),pe(()=>{let c=Date.parse(s.lastAccessAt||"");Number.isFinite(c)&&c>Ke.current&&c<=Date.now()&&(Ke.current=c)},[s.lastAccessAt]),pe(()=>{if(!ee)return;let c=L=>{L.preventDefault(),L.returnValue=""};return window.addEventListener("beforeunload",c),()=>window.removeEventListener("beforeunload",c)},[ee]);let Oe=xa(()=>v==="all"?null:g.find(c=>c.id===v)||null,[g,v]),Qe=xa(()=>g.find(c=>c.isRoot)?.id||"",[g]),oa=xa(()=>g.find(c=>c.isRecycleBin)?.id||"",[g]),$e=xa(()=>v==="all"?null:Va(f,v),[f,v]),ua=!!(oa&&v===oa),Ca=!!(s.recycleBinEnabled&&oa);pe(()=>{Te&&!ve.current&&$e&&!z&&te(!0),ve.current=Te},[Te,$e,z]);async function Ue(){return ee?await U({title:e("entry.unsavedSwitchTitle"),message:e("entry.unsavedSwitch"),confirmLabel:e("common.discard"),confirmTitle:e("common.discardTitle"),danger:!0}):!0}pe(()=>{if(u)return u.current={confirmDiscard:Ue},()=>{u.current&&(u.current=null)}});async function Re(c){c!==v&&await Ue()&&(B(c),te(!1),I(null),W(""),O(""))}function ts(c){_(L=>{let Q=new Set(L);return Q.has(c)?Q.delete(c):Q.add(c),Q})}async function Sa(c){if(!(z&&z.id===c)&&await Ue()){ce(!1),te(!1),be(!0),q(null);try{let L=P(await H("get",{vault:p,entryId:c}));I(L)}catch(L){de(L)}finally{be(!1)}}}function ma(c,L){ce(!1),te(!1),I(c),q(null),L&&r(L),ze(),ge(v,x)}function i(c){ce(!1),te(!1),I(null),q(null),c&&r(c),ze(),ge(v,x)}function F(c){q(null),c&&r(c),ze(),ge(v,x)}function K(c,L){q(null),te(!1),c&&r(c),L===v?(B("all"),W(""),O(""),I(null),ge("all","")):ge(v,x),ze()}function J(){I(null),ce(!1),te(!1),B("all"),W(""),O(""),q(null),ge("all","")}async function G(c=!1){Z(!0),q(null);try{let L=await we(p,{force:c}),Q=qe(p);r(L),ze(),ge(v,x),k(e(Q&&Q.needsDownload?"toolbar.savedHostOnlyToast":"toolbar.savedToast"))}catch(L){de(L)}finally{Z(!1)}}async function xe(){if(!E){Z(!0),q(null);try{if(!await Ie())return;let c=await ws(p);c&&c.info&&r(c.info),ze(),ge(v,x),k(e("toolbar.deviceSavedToast"))}catch(c){de(c)}finally{Z(!1)}}}async function ue(){if(!E){Z(!0),q(null);try{if(!await Ie())return;let c=await Ns(p);c&&c.info&&r(c.info),k(e("toolbar.downloadedToast",{name:c.fileName}))}catch(c){de(c)}finally{Z(!1)}}}async function Ie(){return z&&l.current?!!await l.current():!z&&$e&&b.current&&ee?!!await b.current():!0}async function fa(){if(!E){if(z&&l.current){await l.current();return}if(!z&&$e&&b.current&&ee){await b.current();return}await G(!1)}}async function Ws(){let c=ee;c&&!await Ue()||(c&&(I(null),ce(!1),te(!1),B("all"),W(""),O("")),Be(!0))}async function _s(){await Ue()&&(I(null),te(!1))}async function Ys(){await Ue()&&te(!1)}async function Js(){if(!await Ue())return;let c=qe(p);if(!(c&&c.needsDownload&&!await U({title:e("toolbar.lock"),message:e("toolbar.lockUnsavedToDeviceConfirm"),confirmLabel:e("common.lock"),confirmTitle:e("toolbar.lockUnsavedToDeviceLabel"),danger:!0}))){Z(!0);try{await H("lock",{vault:p}),na(p),d()}catch(L){de(L),Z(!1)}}}let Zs=He(async()=>{if(Ze.current)return!1;try{return await H("lock",{vault:p}),na(p),k(e("toolbar.lockedToast")),d(),!0}catch(c){return c&&c.code==="vault-locked"?(na(p),d(),!0):(Ke.current=Date.now(),de(c),!1)}},[p,k,e,d,de]);async function Qs(){if(await U({title:e("settings.reload"),message:e("settings.confirmReload"),confirmLabel:e("common.reload"),confirmTitle:e("settings.reload"),danger:!0})){Z(!0),q(null);try{let L=s.temporary||qe(p)?await Pa(p,{force:!0}):P(await H("reload",{vault:p,force:!0}));if(!L)return;I(null),r(L),ze(),ge(v,x),k(e("settings.reloadSuccess"))}catch(L){de(L)}finally{Z(!1)}}}async function en(){if(!Qe||E||!await Ue())return;let c=Oe&&!Oe.isRecycleBin?Oe.id:Qe;Z(!0),q(null);try{let L=P(await H("createEntry",{vault:p,groupId:c,fields:{Title:e("list.newTitle")}})),Q=await we(p);te(!1),I(L),W(""),O(""),v!==c&&B(c),r(Q),ze(),ge(v==="all"?"all":c,""),k(e("entry.createSuccess"))}catch(L){de(L)}finally{Z(!1)}}async function rs(){if(!Qe||Le)return;let c=se.trim();if(!c){he(e("group.nameRequired"));return}let L=Oe&&!Oe.isRecycleBin?Oe.id:Qe;ne(!0),he("");try{let Q=P(await H("createGroup",{vault:p,parentId:L,name:c})),ea=await we(p),aa=new Set(g.map(Ua=>Ua.id)),Oa=(Q.groups||[]).find(Ua=>!aa.has(Ua.id));y(Q.tree),N(Q.groups||[]),r(ea),ye(!1),fe(""),he(""),te(!1),I(null),W(""),O(""),Oa&&(B(Oa.id),ge(Oa.id,"")),ze(),k(e("group.createSuccess",{name:c}))}catch(Q){Q&&Q.code==="vault-locked"||he(V(e,Q)),de(Q)}finally{ne(!1)}}async function an(){!Qe||E||ua||await Ue()&&(fe(""),he(""),ye(!0))}let sn=D>C.length?e("toolbar.filtered",{shown:C.length,total:D}):e("toolbar.entryCount",{count:D}),nn=e(x?"list.emptySearch":"list.empty"),tn=e(x?"toolbar.search":"list.emptyHint"),ds=Oe?e("toolbar.searchInGroup",{group:Oe.isRecycleBin?e("tree.recycle"):Oe.name||e("group.title")}):e("toolbar.search"),rn=`dsh-kdbx-app${z?" dsh-kdbx-has-detail":Je&&$e?" dsh-kdbx-show-group-detail":""}`,os=t.createElement(t.Fragment,null,Ae?t.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},t.createElement(S,{name:"warning",size:15}),t.createElement("span",null,Ae.message),Ae.code==="file-changed"?t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:E,title:e("toolbar.forceSave"),"aria-label":e("toolbar.forceSave"),onClick:()=>{G(!0)}},e("common.overwrite")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:E,title:e("toolbar.reload"),"aria-label":e("toolbar.reload"),onClick:()=>{Qs()}},e("common.reload"))):null,t.createElement("button",{type:"button",className:"dsh-kdbx-icon-btn",title:e("common.dismiss"),"aria-label":e("common.dismiss"),onClick:()=>q(null)},t.createElement(S,{name:"close",size:14}))):null,Y&&Y.lastError?t.createElement("div",{className:"dsh-kdbx-banner dsh-kdbx-banner-error",role:"alert"},t.createElement(S,{name:"warning",size:15}),t.createElement("span",null,V(e,Y.lastError)),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:E,title:e("toolbar.downloadCopy"),"aria-label":e("toolbar.downloadCopy"),onClick:()=>{ue()}},e("common.download")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:E,title:e("toolbar.saveToDevice"),"aria-label":e("toolbar.saveToDevice"),onClick:()=>{xe()}},e("common.export"))):Y&&Y.needsDownload?t.createElement("div",{className:"dsh-kdbx-banner",role:"status"},t.createElement(S,{name:"info",size:15}),t.createElement("span",null,e("toolbar.unsavedToDevice")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent",disabled:E,title:e("toolbar.saveToDevice"),"aria-label":e("toolbar.saveToDevice"),onClick:()=>{xe()}},e("common.export"))):null,ee?t.createElement("div",{className:"dsh-kdbx-banner",role:"status"},t.createElement(S,{name:"info",size:15}),t.createElement("span",null,e("toolbar.unsavedBanner"))):null);return t.createElement(t.Fragment,null,t.createElement(In,{tt:e,minutes:n?.autoLockMinutes,editorDirty:ee,lastActivityRef:Ke,busy:E,onLockNow:()=>{Js()},onAutoLock:Zs}),t.createElement("div",{className:rn},t.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},w),t.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},t.createElement("div",{className:"dsh-kdbx-mobile-banners"},os),t.createElement("section",{className:"dsh-kdbx-listpane","aria-label":e("panel.title")},t.createElement("div",{className:"dsh-kdbx-list-head"},t.createElement("select",{className:"dsh-kdbx-input dsh-kdbx-mobile-groups","aria-label":e("tree.selectGroup"),value:v,onChange:c=>{Re(c.target.value)}},t.createElement("option",{value:"all"},e("tree.all")),g.map(c=>t.createElement("option",{key:c.id,value:c.id},`${"\xA0".repeat(Math.max(0,(c.depth||0)*2))}${c.isRecycleBin?e("tree.recycle"):c.name||e("group.title")}`))),t.createElement("div",{className:"dsh-kdbx-search-wrap"},t.createElement("span",{className:"dsh-kdbx-search-icon"},t.createElement(S,{name:"search",size:15})),t.createElement("input",{className:"dsh-kdbx-input dsh-kdbx-search",value:j,placeholder:ds,"aria-label":ds,onChange:c=>W(c.target.value),spellCheck:!1})),t.createElement("div",{className:"dsh-kdbx-list-meta"},t.createElement("span",{className:"dsh-kdbx-muted"},sn),t.createElement("div",{className:"dsh-kdbx-list-actions"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:E||!Qe||ua,title:e("toolbar.newGroupHint"),"aria-label":e("toolbar.newGroup"),onClick:()=>{an()}},t.createElement(S,{name:"folder",size:13})," ",e("common.new")),Oe?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("group.edit"),"aria-label":e("group.edit"),onClick:()=>te(!0)},t.createElement(S,{name:"settings",size:13})," ",e("common.edit")):null))),t.createElement("div",{className:"dsh-kdbx-list-scroll","aria-busy":Se},Se&&C.length===0?t.createElement(Ne,{label:e("list.loading")}):C.length===0?t.createElement(ca,{icon:x?"search":"file",title:nn,hint:tn}):C.map(c=>{let L=ia(e,c),Q=bs(c,L);return t.createElement("button",{type:"button",className:"dsh-kdbx-entry-row",key:c.id,"data-selected":z&&z.id===c.id?"true":void 0,onClick:()=>{Sa(c.id)}},t.createElement("span",{className:"dsh-kdbx-entry-avatar","aria-hidden":"true"},(L||"?").trim().charAt(0).toUpperCase()||"?"),t.createElement("span",{className:"dsh-kdbx-entry-main"},t.createElement("span",{className:"dsh-kdbx-entry-title"},L),t.createElement("span",{className:"dsh-kdbx-entry-sub"},Q),c.expired||c.hasTotp||c.attachmentCount>0?t.createElement("span",{className:"dsh-kdbx-entry-badges"},c.expired?t.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-warn"},e("list.expired")):null,c.hasTotp?t.createElement("span",{className:"dsh-kdbx-badge dsh-kdbx-badge-accent"},e("list.totp")):null,c.attachmentCount>0?t.createElement("span",{className:"dsh-kdbx-badge"},e("list.attachment",{count:c.attachmentCount})):null):null))})))),t.createElement("main",{className:"dsh-kdbx-main"},t.createElement("div",{className:"dsh-kdbx-mainbar"},t.createElement("div",{className:"dsh-kdbx-mainbar-info"},t.createElement("div",{className:"dsh-kdbx-mainbar-title",title:s.name||s.fileName},t.createElement("span",null,s.name||s.fileName||e("panel.title")),s.dirty||ee?t.createElement("span",{className:"dsh-kdbx-status-dot"},e("toolbar.unsaved")):null,Y&&Y.needsDownload?t.createElement("span",{className:"dsh-kdbx-status-dot dsh-kdbx-status-dot-accent"},e("local.pending")):null),t.createElement("div",{className:"dsh-kdbx-mainbar-path",title:s.temporary?Y?.fileName||s.fileName:s.path},s.temporary?`${Y?.fileName||s.fileName||""} \xB7 ${Y?.handle?e("local.deviceFile"):e("toolbar.browserCopy")}`:s.path)),t.createElement("div",{className:"dsh-kdbx-mainbar-actions"},t.createElement("div",{className:"dsh-kdbx-mainbar-tools"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:E||!s.dirty&&!ee,title:s.temporary&&Y&&!Y.handle?e("toolbar.saveTempTitle"):e("toolbar.save"),onClick:()=>{fa()}},E?t.createElement(Ne,{label:e("toolbar.saving")}):t.createElement(t.Fragment,null,t.createElement(S,{name:"save",size:14})," ",e("toolbar.save"))),s.temporary&&Y&&!Y.handle?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-accent",title:e("toolbar.saveToDevice"),"aria-label":e("toolbar.saveToDevice"),disabled:E,onClick:()=>{xe()}},t.createElement(S,{name:"download",size:14})," ",e("common.export")):null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.generator"),"aria-label":e("toolbar.generator"),onClick:()=>Ye({onUse:null})},t.createElement(S,{name:"refresh",size:14}),t.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("common.generate"))),t.createElement("button",{type:"button",className:"dsh-kdbx-btn",title:e("toolbar.settings"),"aria-label":e("toolbar.settings"),onClick:()=>{Ws()}},t.createElement(S,{name:"settings",size:14}),t.createElement("span",{className:"dsh-kdbx-suppress-mobile"},e("common.settings")))),t.createElement("div",{className:"dsh-kdbx-mainbar-entry-actions"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mainbar-add",disabled:E||!Qe||ua,title:e("toolbar.newEntryHint"),onClick:()=>{en()}},t.createElement(S,{name:"plus",size:13})," ",e("entry.addAction")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-danger",disabled:E||!z||me,title:e("entry.delete"),onClick:()=>{R.current?.()}},t.createElement(S,{name:"trash",size:13})," ",e("entry.removeAction"))))),os,t.createElement("section",{className:"dsh-kdbx-detail","aria-label":z?ia(e,z):e("group.title")},me&&!z?t.createElement(ca,{icon:"key",title:e("common.loading")}):z?t.createElement(Is,{key:z.id,tt:e,vault:s,entry:z,groups:g,recycleId:oa,recycleAvailable:Ca,onChanged:ma,onDeleted:i,notify:k,onOpenGenerator:c=>Ye({onUse:c}),onError:de,onBackToList:()=>{_s()},onDirtyChange:ce,saveRef:l,deleteRef:R}):$e&&(!Te||Je)?t.createElement(js,{key:$e.id,tt:e,vault:s,group:$e,groups:g,recycleId:oa,recycleAvailable:Ca,onChanged:F,onDeleted:K,notify:k,onError:de,onBackToList:()=>{Ys()},onDirtyChange:ce,saveRef:b}):t.createElement(ca,{icon:"key",title:e("list.noSelection"),hint:e(v==="all"?"list.noSelectionHint":"list.groupHint")}))),Fe?t.createElement(ta,{title:e("toolbar.newGroup"),onClose:()=>ye(!1),tt:e,footer:t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn",onClick:()=>ye(!1)},e("common.cancel")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:Le,onClick:()=>{rs()}},Le?t.createElement(Ne,{label:e("common.saving")}):e("common.add")))},ke?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},ke):null,t.createElement(ae,{label:e("common.name")},t.createElement("input",{className:"dsh-kdbx-input","data-autofocus":!0,value:se,onChange:c=>{fe(c.target.value),ke&&he("")},onKeyDown:c=>{c.key==="Enter"&&(c.preventDefault(),rs())},autoComplete:"off"}))):null,ie!==null?t.createElement(Gs,{tt:e,notify:k,onUse:ie.onUse||void 0,onClose:()=>Ye(null)}):null,De?t.createElement($s,{tt:e,vault:s,config:n,onQueueDownload:h,notify:k,onError:de,onChanged:F,onReloaded:J,onClose:()=>Be(!1)}):null,le))}function Gn({tt:e}){let[s,n]=T(!0),[r,d]=T(""),[h,k]=T({}),[u,w]=T([]),[p,f]=T(null),[y,g]=T(""),[N,C]=T(""),[m,D]=T([]),[X,v]=T(""),[B,j]=T(!1),[W,x]=T(null),[O,z]=T(null),[I,me]=T([]),[be,Se]=T([]),[oe,Me]=T(""),[A,E]=T(!1),[Z,Ae]=T(""),[q,Ee]=T(()=>new Set(Ja())),[_,Fe]=T(!1),[ye,se]=T(!1),[fe,ke]=T(!1),[he,Le]=T(!1),[ne,De]=T(null),[Be,ie]=T(!1),[Ye,ee]=ha(e),ce=Ce(null),Je=Ce(null),te=Ce(null),Te=Ce(0);te.current=p;let ve=He(i=>{i&&(C(i),ce.current&&clearTimeout(ce.current),ce.current=setTimeout(()=>C(""),2600))},[]),Ve=He(i=>{!i||typeof i.dataBase64!="string"||D(F=>[...F,i])},[]),l=He(i=>{!i||!i.temporary||qe(i.id)||Wa(i.id,{fileName:i.fileName,handle:null,needsDownload:!!i.dirty})},[]);pe(()=>()=>{ce.current&&clearTimeout(ce.current)},[]),pe(()=>{if(!Be)return;let i=F=>{F.key==="Escape"&&ie(!1)};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[Be]),pe(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let i=window.matchMedia("(max-width: 1150px)"),F=()=>{i.matches||ie(!1)};return i.addEventListener?.("change",F),()=>i.removeEventListener?.("change",F)},[]);let R=He(async()=>{let i=P(await H("status")),F=i.config||{},K=Ds();if(K!==null&&F.autoLockMinutes!==K)try{let J=P(await H("updateSettings",{autoLockMinutes:K}));J&&J.config&&(F=J.config)}catch{}return k(F),w(i.vaults||[]),F.workspacesRoot&&Me(F.workspacesRoot),{...i,config:F}},[]),b=He(async()=>{E(!0);try{let i=P(await H("listWorkspaceVaults"));return Se(i.files||[]),i.root&&Me(i.root),Ae(""),i}catch(i){return Ae(V(e,i)),null}finally{E(!1)}},[e]),U=He(()=>{Hs().then(me).catch(()=>{})},[]);pe(()=>{let i=()=>{b()};return window.addEventListener("focus",i),()=>window.removeEventListener("focus",i)},[b]),pe(()=>{if(!ne)return;let i=F=>{F.key==="Escape"&&De(null)};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[ne]),pe(()=>{let i=!0;return(async()=>{try{let[F,K]=await Promise.all([R(),b()]);if(!i)return;let J=F.vaults||[];if(J.length>0){let G=J[J.length-1];l(G),f(G)}else{let G=K&&K.files||[],xe=new Set(Ja()),ue=G.find(Ie=>!xe.has(Ie.path)&&Ie.source==="workspaces")||G.find(Ie=>!xe.has(Ie.path));ue&&z({path:ue.path,fileName:ue.fileName,keyFile:null})}}catch(F){i&&d(V(e,F))}finally{i&&n(!1)}})(),U(),()=>{i=!1}},[R,b,U,e,l]);let le=He(i=>{l(i),f(i),ke(!1),g(""),x(null),z(null),w(F=>[...F.filter(J=>J.id!==i.id),i]),U(),b()},[l,U,b]),Pe=He(i=>{i&&i.temporary?l(i):i&&i.id&&na(i.id),f(i),ke(!1),g(""),x(null),z(null)},[l]),Ke=He(i=>{let F=te.current;f(null),ke(!1),g(typeof i=="string"?i:""),F&&!F.temporary&&F.path?(x(null),z({path:F.path,fileName:F.fileName||Na(F.path),keyFile:F.keyFile?.path||null})):(z(null),x(null)),R().catch(()=>{}),b()},[R,b]),Ze=He(i=>{f(F=>F?{...F,...i}:i)},[]),re=He(async()=>{let i=Je.current;return i&&typeof i.confirmDiscard=="function"?!!await i.confirmDiscard():!0},[]),Y=xa(()=>{let i=[...u];return p&&!i.some(F=>F.id===p.id)&&i.push(p),i},[u,p]),de=xa(()=>be.filter(i=>!q.has(i.path)),[be,q]);async function ze(i){p&&i.id===p.id||await re()&&Pe(i)}async function ge(i,F){if(!await re())return!1;let K=++Te.current;return ke(!1),g(""),x(null),z({path:i.path,fileName:i.fileName||Na(i.path),keyFile:i.keyFile||null,recentId:F}),f(null),R().then(J=>{if(Te.current!==K||te.current)return;let G=(J.vaults||[]).find(xe=>xe.path===i.path);G&&(z(null),x(null),f(G),g(""))}).catch(()=>{}),!0}async function Oe(i){if(!(!i||i==="local")){if(ke(!1),Te.current+=1,i.startsWith("open:")){let F=i.slice(5),K=Y.find(J=>J.id===F);K&&await ze(K);return}if(i.startsWith("host:")){let F=i.slice(5),K=Y.find(G=>G.path===F);if(K){await ze(K);return}let J=be.find(G=>G.path===F)||(O&&O.path===F?O:null);await ge({path:F,fileName:J?.fileName||Na(F),keyFile:J?.keyFile||null});return}if(i.startsWith("recent:")){let F=i.slice(7),K=I.find(G=>G.id===F);if(!K)return;let J=Ln(Y,K);if(J){await ze(J);return}if(K.hostPath){await ge({path:K.hostPath,fileName:K.fileName,keyFile:K.hostKeyFile||null},K.id);return}if(!await re())return;se(!0),g("");try{let{picked:G,handleCleared:xe}=await On(K,e);if(xe&&me(Ie=>Ie.map(fa=>fa.id===K.id?{...fa,handle:null}:fa)),!G)return;let ue=Number(h&&h.maxUploadBytes)||0;if(ue&&G.file.size>ue){g(e("errors.uploadTooLarge",{limit:ba(ue)}));return}z(null),x(G),f(null)}catch(G){g(V(e,G))}finally{se(!1)}}}}async function Qe(){if(!_){Fe(!0);try{let i=await sa({description:e("local.kdbxDescription"),extensions:[".kdbx"]});if(!i)return;let F=Number(h&&h.maxUploadBytes)||0;if(F&&i.file.size>F){ve(e("errors.uploadTooLarge",{limit:ba(F)}));return}let K=await Xe(i.file),G=P(await H("uploadVault",{fileName:i.fileName,dataBase64:K})).file;if(!G||!G.path)throw new Error("Upload did not return a file path");Ee(xe=>{if(!xe.has(G.path))return xe;let ue=new Set(xe);return ue.delete(G.path),ya([...ue]),ue}),await b(),ve(e("files.uploaded",{name:G.fileName})),await ge({path:G.path,fileName:G.fileName,keyFile:null})}catch(i){ve(V(e,i))}finally{Fe(!1)}}}async function oa(){await re()&&(Te.current+=1,ke(!0),g(""),x(null),z(null),f(null),R().catch(()=>{}))}function $e(i,F){i.preventDefault(),i.stopPropagation();let K=i.type==="contextmenu",J=184,G=92,xe,ue;if(K)xe=i.clientX,ue=i.clientY;else{let Ie=i.currentTarget.getBoundingClientRect();xe=Ie.right-J,ue=Ie.bottom+4}typeof window<"u"&&(xe=Math.max(8,Math.min(xe,window.innerWidth-J-8)),ue=Math.max(8,Math.min(ue,window.innerHeight-G-8))),De({file:F,x:xe,y:ue})}async function ua(i){if(De(null),!!await Ye({title:e("files.deleteTitle"),message:e("files.deleteConfirm",{name:i.fileName}),confirmLabel:e("common.delete"),confirmTitle:e("files.deleteFile"),danger:!0}))try{await H("deleteVaultFile",{path:i.path}),te.current&&te.current.path===i.path&&(Te.current+=1,f(null),z(null),x(null),g(""),ke(!1)),w(K=>K.filter(J=>J.path!==i.path)),Ee(K=>{if(!K.has(i.path))return K;let J=new Set(K);return J.delete(i.path),ya([...J]),J}),await b(),await R().catch(()=>{}),ve(e("files.deleted",{name:i.fileName}))}catch(K){ve(V(e,K))}}function Ca(i){Ee(F=>{if(F.has(i))return F;let K=new Set(F);return K.add(i),ya([...K]),K})}function Ue(){Ee(new Set(ya([])))}let Re=m[0]||null;async function ts(){if(!(!Re||B)){j(!0),v("");try{la(Re.fileName,Re.dataBase64),Re.vaultId&&Ge(Re.vaultId,{fileName:Re.fileName,needsDownload:!1,lastError:null,lastSyncedAt:Date.now()}),typeof Re.onSaved=="function"&&Re.onSaved(),ve(e("download.savedToast",{name:Re.fileName})),D(i=>i.slice(1))}catch(i){v(V(e,i))}finally{j(!1)}}}function Sa(){B||(v(""),D(i=>i.slice(1)))}if(s)return t.createElement("div",{className:"dsh-kdbx-shell"},t.createElement("style",null,Ka),t.createElement("div",{className:"dsh-kdbx-panel"},t.createElement(ca,{icon:"shield",title:e("common.loading")})));if(r)return t.createElement("div",{className:"dsh-kdbx-shell"},t.createElement("style",null,Ka),t.createElement("div",{className:"dsh-kdbx-panel"},t.createElement(ca,{icon:"warning",title:e("common.error"),hint:r}),t.createElement("div",{className:"dsh-kdbx-detail-footer"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",onClick:()=>{d(""),n(!0),Promise.all([R(),b()]).catch(i=>d(V(e,i))).finally(()=>n(!1))}},e("common.retry")))));let ma=t.createElement(t.Fragment,null,t.createElement("div",{className:"dsh-kdbx-sidebar-head"},t.createElement("span",{className:"dsh-kdbx-sidebar-head-title"},e("files.title")),t.createElement("span",{className:"dsh-kdbx-sidebar-head-path",title:oe},oe),Z?t.createElement("div",{className:"dsh-kdbx-workspace-empty",role:"alert"},Z):null),t.createElement("div",{className:"dsh-kdbx-filelist","aria-label":e("files.title")},A&&be.length===0?t.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.loading")):de.length===0&&be.length>0?t.createElement("div",{className:"dsh-kdbx-filelist-empty"},t.createElement("span",null,e("files.allHidden")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.restoreTitle",{count:q.size}),"aria-label":e("files.restoreTitle",{count:q.size}),onClick:Ue},e("files.restore"))):de.length===0?t.createElement("div",{className:"dsh-kdbx-workspace-empty"},e("files.empty")):de.map(i=>{let F=Y.find(G=>G.path===i.path),K=!!(p&&p.path===i.path||O&&O.path===i.path),J=i.source==="plugin"?`${i.fileName} \xB7 ${e("files.plugin")}`:i.relative||i.fileName;return t.createElement("div",{className:"dsh-kdbx-file-rowwrap","data-current":K?"true":void 0,key:i.path,onContextMenu:G=>$e(G,i)},t.createElement("button",{type:"button",className:"dsh-kdbx-file-row",title:i.path,onClick:()=>{ie(!1),Oe(F?`open:${F.id}`:`host:${i.path}`)}},t.createElement(S,{name:F?"unlock":"file",size:13}),t.createElement("span",{className:"dsh-kdbx-file-row-name"},J)),t.createElement("button",{type:"button",className:"dsh-kdbx-file-row-menu",title:e("files.moreActions"),"aria-label":`${e("files.moreActions")} ${i.fileName}`,"aria-haspopup":"menu","aria-expanded":ne&&ne.file.path===i.path?"true":void 0,onClick:G=>$e(G,i)},t.createElement(S,{name:"more",size:14})))})));return t.createElement("div",{className:"dsh-kdbx-shell"},t.createElement("style",null,Ka),t.createElement("div",{className:"dsh-kdbx-panel"},t.createElement("header",{className:"dsh-kdbx-globalbar"},t.createElement("div",{className:"dsh-kdbx-global-heading"},t.createElement("span",{className:"dsh-kdbx-global-icon","aria-hidden":"true"},t.createElement(S,{name:"shield",size:18})),t.createElement("span",{className:"dsh-kdbx-global-title"},e("panel.title"))),t.createElement("div",{className:"dsh-kdbx-global-actions"},t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mobile-only dsh-kdbx-mobile-files-toggle",title:e("files.menuTitle"),"aria-label":e("files.menuTitle"),"aria-expanded":Be?"true":"false","aria-controls":"dsh-kdbx-mobile-files",onClick:()=>ie(i=>!i)},t.createElement(S,{name:"folder",size:12})," ",e("files.menu")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.refreshTitle",{root:oe}),disabled:A,onClick:()=>{b()}},t.createElement(S,{name:"refresh",size:12})," ",e("files.discover")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",disabled:_,title:e("files.uploadTitle"),"aria-label":e("files.uploadTitle"),onClick:()=>{Qe()}},_?t.createElement(Ne,{label:e("files.uploading")}):t.createElement(t.Fragment,null,t.createElement(S,{name:"upload",size:12})," ",e("files.upload"))),q.size>0?t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("files.restoreTitle",{count:q.size}),"aria-label":e("files.restoreTitle",{count:q.size}),onClick:Ue},e("files.restore")):null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("settings.pluginTitle"),"aria-label":e("settings.pluginTitle"),onClick:()=>Le(!0)},t.createElement(S,{name:"settings",size:12})," ",e("common.settings")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-global-newvault",title:e("panel.newVaultAction"),"aria-label":e("panel.newVaultAction"),onClick:()=>{oa()}},t.createElement(S,{name:"plus",size:12})," ",e("common.new")))),p?t.createElement(jn,{key:p.id,tt:e,vault:p,config:h,onVaultChange:Ze,onLocked:Ke,onQueueDownload:Ve,notify:ve,draftGuardRef:Je,sidebarHeader:ma}):t.createElement("div",{className:"dsh-kdbx-app dsh-kdbx-locked"},t.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-filesidebar"},ma),t.createElement("aside",{className:"dsh-kdbx-sidebar dsh-kdbx-entrysidebar"},t.createElement(ca,{icon:"key",title:e("panel.unlockTitle"),hint:e("files.chooseHint")})),t.createElement("main",{className:"dsh-kdbx-main"},t.createElement(Un,{tt:e,config:h,initialError:y,initialLocalFile:W,initialHostTarget:O,createMode:fe,onOpened:le}))),Be?t.createElement("div",{className:"dsh-kdbx-mobile-drawer-layer",role:"presentation",onMouseDown:i=>{i.target===i.currentTarget&&ie(!1)}},t.createElement("aside",{id:"dsh-kdbx-mobile-files",className:"dsh-kdbx-mobile-drawer",role:"dialog","aria-modal":"true","aria-label":e("files.title")},t.createElement("div",{className:"dsh-kdbx-mobile-drawer-head"},t.createElement("strong",null,e("files.menu")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-small",title:e("common.close"),"aria-label":e("common.close"),onClick:()=>ie(!1)},t.createElement(S,{name:"close",size:14})," ",e("common.close"))),t.createElement("div",{className:"dsh-kdbx-mobile-drawer-body"},ma))):null,Re?t.createElement(ta,{title:e("download.title"),onClose:Sa,tt:e,footer:t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-kdbx-btn",disabled:B,onClick:Sa},e("download.close")),t.createElement("button",{type:"button",className:"dsh-kdbx-btn dsh-kdbx-btn-primary",disabled:B,title:e("download.save"),"aria-label":e("download.save"),onClick:()=>{ts()}},B?t.createElement(Ne,{label:e("common.saving")}):e("common.save")))},X?t.createElement("div",{className:"dsh-kdbx-inline-error",role:"alert"},X):null,t.createElement("p",{className:"dsh-kdbx-confirm-text"},Re.message||e("download.vaultHint",{name:Re.fileName})),t.createElement("div",{className:"dsh-kdbx-file-card"},t.createElement("span",{className:"dsh-kdbx-file-icon"},t.createElement(S,{name:"download",size:17})),t.createElement("div",{className:"dsh-kdbx-file-meta"},t.createElement("strong",null,Re.fileName),t.createElement("span",null,e("local.deviceFile"))))):null,he?t.createElement(Vs,{tt:e,config:h,onConfigChange:k,notify:ve,onClose:()=>Le(!1)}):null,ne?t.createElement("div",{className:"dsh-kdbx-menu-layer",onMouseDown:i=>{i.target===i.currentTarget&&De(null)},onContextMenu:i=>{i.preventDefault(),De(null)}},t.createElement("div",{className:"dsh-kdbx-menu",role:"menu",style:{left:ne.x,top:ne.y}},t.createElement("button",{type:"button",role:"menuitem",className:"dsh-kdbx-menu-item",title:e("files.remove"),"aria-label":e("files.remove"),onClick:()=>{Ca(ne.file.path),De(null)}},t.createElement(S,{name:"close",size:14}),t.createElement("span",null,e("files.removeShort"))),t.createElement("button",{type:"button",role:"menuitem",className:"dsh-kdbx-menu-item","data-danger":"true",title:e("files.deleteFile"),"aria-label":e("files.deleteFile"),onClick:()=>{ua(ne.file)}},t.createElement(S,{name:"trash",size:14}),t.createElement("span",null,e("common.delete"))))):null,ee,t.createElement(Ks,{message:N})))}var Vn="dsh-kdbx",$n=["slots","locale"];function Xn(e){e.effect(()=>e.locale.register(La,{zh:Xs,en:qs}),"dsh-kdbx: dictionaries");let s=e.locale.bind(La),n=ls(s);e.effect(()=>e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"dsh-kdbx",order:22,label:()=>s("panel.title"),locale:La},({size:r})=>t.createElement(S,{name:"key",size:typeof r=="number"?r:16}))),"dsh-kdbx: sidebar entry"),e.effect(()=>e.slots.inject("main",()=>e.slots.register({name:"main",key:"dsh-kdbx",locale:La},()=>t.createElement(Gn,{tt:n}))),"dsh-kdbx: main panel")}

    return module.exports;
  }
});
