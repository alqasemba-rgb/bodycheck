/* Body Check app shell: send server calls to the live site and open outside links in the system browser. */
(function(){var isApp=/^(capacitor|ionic):/.test(location.protocol)||(location.hostname==='localhost'&&!location.port);if(!isApp)return;
document.documentElement.classList.add('in-app');var BASE='https://drqba-bodycheck.pages.dev';var of=window.fetch.bind(window);
window.fetch=function(u,o){if(typeof u==='string'&&u.indexOf('/api/')===0)u=BASE+u;return of(u,o)};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(/^https?:\/\//.test(h)&&h.indexOf(location.host)<0){e.preventDefault();var B=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Browser;if(B)B.open({url:h});else window.open(h,'_blank')}},true);
if('serviceWorker' in navigator){try{navigator.serviceWorker.register=function(){return Promise.reject(new Error('no sw in app'))}}catch(e){}}})();
