/* Some phones (many Samsung and other Android phones, and iPhone files shared to Android) save photos as HEIC/HEIF,
   which Chrome on Android cannot open. When a chosen photo is HEIC, convert it to JPEG on the phone before analysis.
   The converter (lib/heic2any.min.js, MIT) is only downloaded when such a photo is chosen. Nothing is uploaded. */
(function(){
  var loading=null;
  function load(){if(window.heic2any)return Promise.resolve();if(loading)return loading;loading=new Promise(function(ok,no){var s=document.createElement('script');s.src='lib/heic2any.min.js';s.async=true;s.onload=function(){ok()};s.onerror=function(){loading=null;no(new Error('heic lib'))};document.head.appendChild(s)});return loading}
  function isHeic(f){if(!f)return Promise.resolve(false);if(/hei[cf]/i.test(f.type||'')||/\.hei[cf]$/i.test(f.name||''))return Promise.resolve(true);
    return f.slice(0,16).arrayBuffer().then(function(b){var s=String.fromCharCode.apply(null,new Uint8Array(b).subarray(4,12));return /^ftyp(heic|heix|hevc|hevx|heim|heis|mif1|msf1)$/.test(s)}).catch(function(){return false})}
  function canDecode(f){return new Promise(function(ok){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){URL.revokeObjectURL(u);ok(true)};im.onerror=function(){URL.revokeObjectURL(u);ok(false)};im.src=u})}
  window.__fixImg=function(f){return isHeic(f).then(function(h){if(!h)return f;return canDecode(f).then(function(ok){if(ok)return f;/* Safari opens HEIC itself */
    return load().then(function(){return window.heic2any({blob:f,toType:'image/jpeg',quality:0.92})}).then(function(out){var b=Array.isArray(out)?out[0]:out;return new File([b],(f.name||'photo').replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg',lastModified:Date.now()})})})}).catch(function(){return f})};
})();
