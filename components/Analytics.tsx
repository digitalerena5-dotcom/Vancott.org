"use client";

// ANALYTICS, off by default, zero bytes until an ID is configured.
//
// Every provider below is gated on its own env var, so nothing loads (and no
// third-party cookie is set) unless you deliberately enable it. All scripts use
// `afterInteractive`, so they never block first paint or LCP.
//
// To enable, add to `.env.local` (and rebuild):
//   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX          Google Analytics 4
//   NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX          Google Tag Manager
//   NEXT_PUBLIC_CLARITY_ID=xxxxxxxxxx       Microsoft Clarity
//
// NOTE: next.config.mjs / .htaccess ship a strict CSP with `script-src 'self'`.
// Enabling any provider here ALSO requires adding its host to that policy, or
// the browser will block it. The hosts are listed against each block below.
import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

export default function Analytics() {
  return (
    <>
      {/* Google Analytics 4. CSP: https://www.googletagmanager.com */}
      {GA_ID && (
        <>
          {/* WHEN THE GOOGLE LIBRARY LOADS: on the visitor's first touch, click
              or key press, or 1.2s after the page has finished loading,
              whichever comes first.
              It used to wait for the page to go idle. On a slow phone that can
              be several seconds, and a visitor who tapped Call in that window
              and left was never counted: the tap was queued for a library
              that had not been requested yet. Now the first touch requests
              it, so a lead tap always has the library on its way. gtag() and
              the dataLayer exist from the start, so nothing fired early is
              lost; it is sent when the library arrives.
              Add ?ga_debug=1 to any page URL to see its events live in GA4
              under Admin > DebugView. */}
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${GA_ID}',/[?&]ga_debug=1/.test(location.search)?{debug_mode:true}:{});
(function(){var done=0;function load(){if(done)return;done=1;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);}
['pointerdown','touchstart','keydown'].forEach(function(n){window.addEventListener(n,load,{once:true,passive:true,capture:true});});
function soon(){setTimeout(load,1200);}
if(document.readyState==='complete')soon();else window.addEventListener('load',soon,{once:true});})();`}
          </Script>
        </>
      )}

      {/* Google Tag Manager. CSP: https://www.googletagmanager.com */}
      {GTM_ID && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}

      {/* Microsoft Clarity. CSP: https://www.clarity.ms */}
      {CLARITY_ID && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script','${CLARITY_ID}');`}
        </Script>
      )}

      {/* Conversion tracking. Delegated listener, one handler for the whole
          document, so adding a new phone/WhatsApp link anywhere is tracked
          automatically with no extra wiring. No-ops when analytics is off. */}
      {(GA_ID || GTM_ID) && (
        <Script id="vancott-events" strategy="afterInteractive">
          {`(function(){
  function push(name, params){
    if (typeof window.gtag === 'function') window.gtag('event', name, params||{});
    else if (window.dataLayer) window.dataLayer.push(Object.assign({event:name}, params||{}));
  }
  // LEADS. Every call, WhatsApp and email tap sends two events:
  //   its own (phone_click / whatsapp_click / email_click), with which
  //     number and where on the page it was tapped, and
  //   generate_lead, Google's standard lead event, with method = phone /
  //     whatsapp / email. Mark generate_lead as a key event in GA4 and every
  //     lead on the site is one number, split by method.
  // Capture phase, so a component that stops the click from bubbling cannot
  // hide it from this listener.
  function place(a){
    var s = a.closest('section[id],footer,header,.dock,.qf,.cob');
    if (!s) return 'page';
    return s.id || (s.classList.contains('dock') ? 'floating_dock' : s.classList.contains('qf') ? 'quote_form' : s.classList.contains('cob') ? 'cob' : s.tagName.toLowerCase());
  }
  document.addEventListener('click', function(e){
    var t = e.target;
    var a = t && t.closest ? t.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var base = {page_path: location.pathname, placement: place(a)};
    function withBase(o){ for (var k in base) o[k] = base[k]; return o; }
    if (href.indexOf('tel:') === 0) {
      push('phone_click', withBase({number: href.slice(4)}));
      push('generate_lead', withBase({method: 'phone'}));
    } else if (href.indexOf('wa.me') > -1) {
      push('whatsapp_click', withBase({number: (href.match(/wa\\.me\\/(\\d+)/) || [])[1] || ''}));
      push('generate_lead', withBase({method: 'whatsapp'}));
    } else if (href.indexOf('mailto:') === 0) {
      push('email_click', withBase({}));
      push('generate_lead', withBase({method: 'email'}));
    } else if (/^https?:/.test(href) && href.indexOf(location.host) === -1) {
      push('outbound_click', withBase({link: href.slice(0, 95)}));
    }
  }, true);

  // ERROR LOGGING. A static site has no server, so GA4 is the only place
  // runtime failures can be recorded. Without this, a crash on someone's
  // mid-range Android is completely invisible to us.
  window.addEventListener('error', function(e){
    push('exception', {
      description: ((e.message||'error') + ' @ ' + (e.filename||'') + ':' + (e.lineno||0)).slice(0,150),
      fatal: false
    });
  });
  window.addEventListener('unhandledrejection', function(e){
    var r = e.reason;
    push('exception', {
      description: ('promise: ' + ((r && (r.message || r)) || 'unknown')).toString().slice(0,150),
      fatal: false
    });
  });

  // Scroll depth, fires once per threshold per page view.
  // PERF: page height is measured on resize only, never inside the scroll
  // handler, and the work is throttled to one frame. Reading scrollHeight on
  // every scroll event forces a synchronous layout and was making the whole
  // page stutter under Lenis. The listener also detaches once 90% is reached,
  // since there is nothing left to report.
  var hit = {}, maxScroll = 0, ticking = false, done = 0;
  function measure(){ maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
  function check(){
    ticking = false;
    var pct = Math.round((window.scrollY / maxScroll) * 100);
    [25,50,75,90].forEach(function(t){
      if (pct >= t && !hit[t]) { hit[t] = 1; done++; push('scroll_depth', {percent: t}); }
    });
    if (done >= 4) window.removeEventListener('scroll', onScroll);
  }
  function onScroll(){ if (!ticking) { ticking = true; requestAnimationFrame(check); } }
  measure();
  window.addEventListener('resize', measure, {passive: true});
  window.addEventListener('scroll', onScroll, {passive: true});
})();`}
        </Script>
      )}
    </>
  );
}
