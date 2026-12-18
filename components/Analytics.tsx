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

// The live site builds on Vercel, which does not read .env.local; a build there
// without the variable shipped with Analytics silently off. The real ID is the
// fallback so no build can go out untracked.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-6VKX8HLHX8";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
// Google Ads conversion: NEXT_PUBLIC_AW_ID=AW-XXXXXXXXX and
// NEXT_PUBLIC_AW_LEAD_LABEL=xxxxxxxx (Ads > Goals > Conversions > the lead
// action > Tag setup). Every lead (call, WhatsApp, email, quote form) then
// also counts as an Ads conversion. Off until both are set.
const AW_ID = process.env.NEXT_PUBLIC_AW_ID;
const AW_LABEL = process.env.NEXT_PUBLIC_AW_LEAD_LABEL;
const AW_SEND_TO = AW_ID && AW_LABEL ? `${AW_ID}/${AW_LABEL}` : "";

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
          {/* CHANGED Oct 2026: the library now loads immediately, async.
              Deferring it to the first touch lost leads: a visitor who tapped
              Call was sent straight to the dialer, the browser froze the page,
              and the queued event was never sent. Async means it still never
              blocks paint. __gaLoaded / __gaBlocked tell the lead tracker
              below whether Google is reachable on this device. */}
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${GA_ID}',Object.assign({transport_type:'beacon'},/[?&]ga_debug=1/.test(location.search)?{debug_mode:true}:{}));
${AW_ID ? `gtag('config','${AW_ID}');` : ""}
(function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
s.onload=function(){window.__gaLoaded=1;};s.onerror=function(){window.__gaBlocked=1;};document.head.appendChild(s);})();`}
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
    params = params || {};
    params.transport_type = 'beacon';
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    else if (window.dataLayer) window.dataLayer.push(Object.assign({event:name}, params));
  }

  // LEAD BACKUP CHANNEL. Every lead is ALSO sent to this site's own
  // /api/lead endpoint with sendBeacon, which the browser delivers even as
  // the page is frozen for the dialer or WhatsApp. Ad blockers and iOS
  // tracking protection block Google's domains, never the site's own, so:
  //   - the server keeps its own log of every lead (Vercel > Logs), and
  //   - when Google's library did not load on this device (blocked, or not
  //     yet arrived), the server forwards the lead to GA itself, so it still
  //     counts. When the library did load, it is not forwarded: no doubles.
  function cid(){
    var m = document.cookie.match(/_ga=GA\\d\\.\\d\\.(\\d+\\.\\d+)/);
    if (m) return m[1];
    try {
      var k = localStorage.getItem('vc_cid');
      if (!k) { k = Math.floor(Math.random()*1e10) + '.' + Math.floor(Date.now()/1000); localStorage.setItem('vc_cid', k); }
      return k;
    } catch (e) { return Math.floor(Math.random()*1e10) + '.' + Math.floor(Date.now()/1000); }
  }
  function backup(name, params){
    try {
      var body = JSON.stringify({ name: name, params: params, cid: cid(), forward: !window.__gaLoaded, ts: Date.now() });
      var blob = new Blob([body], {type: 'application/json'});
      if (!(navigator.sendBeacon && navigator.sendBeacon('/api/lead/', blob))) {
        fetch('/api/lead/', {method:'POST', body: body, keepalive: true, headers:{'Content-Type':'application/json'}}).catch(function(){});
      }
    } catch (e) {}
  }
  // the single entry point for a lead, also used by openWhatsApp() in
  // lib/contact.ts for buttons that open WhatsApp from script
  window.vcLead = function(method, detail){
    var p = Object.assign({method: method, page_path: location.pathname}, detail||{});
    var own = method === 'phone' ? 'phone_click' : method === 'whatsapp' ? 'whatsapp_click' : method === 'email' ? 'email_click' : method + '_click';
    push(own, Object.assign({}, p));
    push('generate_lead', Object.assign({}, p));
    ${AW_SEND_TO ? `if (typeof window.gtag === 'function') window.gtag('event', 'conversion', {send_to: '${AW_SEND_TO}', transport_type: 'beacon'});` : ""}
    backup('generate_lead', p);
  };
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
  // EVERY CLICK. Each tap on any link or button sends ui_click with its
  // label, kind and placement (GA4 > Reports > Events > ui_click, break down
  // by click_text). Contact links additionally send the lead events above.
  // Capture phase on the document, so nothing on the page can swallow it.
  document.addEventListener('click', function(e){
    var t = e.target;
    var el = t && t.closest ? t.closest('a,button,[role="button"],summary,input[type="submit"],label') : null;
    if (!el) return;
    var a = el.tagName === 'A' ? el : null;
    var href = a ? (a.getAttribute('href') || '') : '';
    var text = (el.getAttribute('aria-label') || el.innerText || el.value || '').replace(/\\s+/g, ' ').trim().slice(0, 80);
    var where = place(el);
    push('ui_click', {click_text: text, click_kind: a ? 'link' : el.tagName.toLowerCase(), link_url: href.slice(0, 95), placement: where, page_path: location.pathname});
    if (!a) return;
    if (href.indexOf('tel:') === 0) {
      window.vcLead('phone', {number: href.slice(4), placement: where});
    } else if (href.indexOf('wa.me') > -1 || href.indexOf('api.whatsapp.com') > -1 || href.indexOf('whatsapp:') === 0) {
      window.vcLead('whatsapp', {number: (href.match(/(?:wa\\.me\\/|phone=)(\\d+)/) || [])[1] || '', placement: where});
    } else if (href.indexOf('mailto:') === 0) {
      window.vcLead('email', {placement: where});
    } else if (/^https?:/.test(href) && href.indexOf(location.host) === -1) {
      push('outbound_click', {link: href.slice(0, 95), placement: where, page_path: location.pathname});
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
