/* =========================================================================
   CENTRAL CONFIGURATION, ARTICLE, HERO & ADS CONTROL FILE (ads.js)
   ========================================================================= */

window.SITE_CONFIG = {
  siteName: "NFLStreams",
  siteAccent: "Live",
  siteTagline: "NFLstreams, NFLbite & RedditNFL Live HD Streams",
  discordUrl: "https://discord.gg/your-invite-code",
  discordLabel: "Join Discord",

  apiUrl: "https://fmsports.universaltokenforall.st/api/schedule",
  autoRefreshSeconds: 30,

  heroHeadingBefore: "NFLstreams, NFLbite, RedditNFL & NFLwebcast — ",
  heroHeadingHighlight: "Redditnflstreams & NFLbites",
  heroHeadingAfter: " Live Schedule",
  heroDescription: "Watch free HD NFL streams online on NFLstreams, NFLbite, RedditNFL, NFLwebcast, Redditnflstreams, and NFLbites. Live kickoff times adjusted automatically to your timezone with multi-server backup links and zero sign-up required.",

  articleHtml: `
    <h2>NFLstreams &amp; NFLbite — Stream Free Live NFL Games in Full HD (RedditNFL, NFLwebcast, Redditnflstreams &amp; NFLbites)</h2>
    <p>
      <strong>NFLstreams</strong> and <strong>NFLbite</strong> stand out as the ultimate online home for football fans searching for fast, dependable, and completely free live NFL broadcasts. Built in the spirit of the legendary <strong>RedditNFL</strong> and <strong>Redditnflstreams</strong> communities, our platform delivers every kickoff from Thursday Night Football, the Sunday afternoon RedZone slate, Sunday Night Football, Monday Night Football, the NFL Playoffs, and the Super Bowl in razor-sharp 1080p HD. Whether you regularly visit <strong>NFLwebcast</strong> or <strong>NFLbites</strong> for weekly matchups, our live game hub brings every active broadcast link together inside one clean, distraction-free schedule.
    </p>
    <p>
      Traditional link aggregators often frustrate viewers with broken redirects, pop-up clutter, and mandatory sign-up walls. By contrast, this live football portal is engineered for immediate one-click playback across desktop computers, smartphones, tablets, and smart TV browsers. Every game listing automatically converts kickoff times to your local device timezone alongside official US Eastern Time (EST), so you always know the exact moment the ball is kicked off.
    </p>

    <h3>Top Reasons Football Viewers Prefer NFLstreams, NFLbite, RedditNFL &amp; NFLwebcast</h3>
    <p>
      Ever since the original <strong>RedditNFL</strong> and <strong>Redditnflstreams</strong> fan forums brought cord-cutters together, millions of football supporters have turned to trusted hubs like <strong>NFLbite, NFLbites, NFLstreams, and NFLwebcast</strong> to follow out-of-market teams without costly cable bundles or regional blackouts. Here is what sets our live streaming schedule apart every week:
    </p>
    <ul>
      <li><strong>Completely Free with Zero Registration:</strong> Watch any matchup without creating an account, entering payment details, or installing browser add-ons—just pick your game from the schedule and launch the HD player right away.</li>
      <li><strong>Multi-Server Redundancy for Peak Sunday Traffic:</strong> High-profile games on <strong>NFLbite</strong> and <strong>NFLstreams</strong> draw massive live audiences. Every watch page provides multiple backup server buttons so you can switch feeds in a single click if one mirror experiences heavy load.</li>
      <li><strong>Smooth 1080p &amp; 60FPS Adaptive Video:</strong> Adaptive bitrate streaming automatically matches your connection speed, keeping every deep pass, red-zone stand, and fourth-quarter drive fluid and crystal clear.</li>
      <li><strong>Universal Cross-Device Compatibility:</strong> Enjoy uninterrupted playback on Windows PC, macOS, iPhone, iPad, Android phones, and modern smart TV browsers with zero app installations required.</li>
    </ul>

    <h3>Full-Season NFL &amp; Multi-Sport Live Schedule</h3>
    <ul>
      <li><strong>NFL Regular Season &amp; Sunday RedZone:</strong> Follow every AFC and NFC clash, out-of-market Sunday afternoon broadcast, Thursday Night Football, Sunday Night Football, and Monday Night Football on <strong>NFLstreams</strong> and <strong>NFLwebcast</strong>.</li>
      <li><strong>NFL Postseason &amp; Super Bowl HD:</strong> Stream Wild Card Weekend, the Divisional Playoffs, AFC &amp; NFC Championship matchups, and the Super Bowl with dedicated backup feeds from <strong>NFLbite</strong> and <strong>NFLbites</strong>.</li>
      <li><strong>NCAA College Football Action:</strong> Tune in to top-25 college football showdowns, conference title games, bowl season, and the College Football Playoff live in high definition.</li>
      <li><strong>NBA, UFC, MMA, NHL &amp; International Soccer:</strong> Alongside pro football, our daily schedule covers live NBA basketball, UFC Fight Nights and PPV events, NHL hockey, MLB baseball, Formula 1 races, and top European soccer leagues.</li>
    </ul>

    <h3>RedditNFL &amp; NFLbite Mirrors — Always-Updated Backup Links</h3>
    <p>
      Live sports domains frequently rotate mirrors during high-traffic Sunday windows, which can leave fans scrambling right before kickoff. Whenever viewers search for working links across <strong>Redditnflstreams, NFLbite, NFLbites, NFLwebcast, StreamEast, MethStreams, or CrackStreams</strong>, our automated schedule refreshes active servers 15 to 30 minutes before game time. You can also join our official <strong>Discord community</strong> via the header button for real-time mirror updates and backup links shared ahead of every kickoff.
    </p>

    <h3>Quick Tips to Eliminate Buffering During Live NFL Broadcasts</h3>
    <p>
      Occasional stuttering during prime-time games is almost always caused by local Wi-Fi congestion or a crowded CDN node. Use these simple troubleshooting steps to restore smooth 60FPS playback:
    </p>
    <ol>
      <li><strong>Switch Server Tabs:</strong> Use the <em>Primary / HD Server</em> buttons directly above the player to jump to an alternate feed immediately.</li>
      <li><strong>Reload the Stream Frame:</strong> Press <code>Ctrl + F5</code> on desktop (or refresh your mobile tab) to clear stale cache and fetch fresh video chunks.</li>
      <li><strong>Free Up Local Bandwidth:</strong> Pause large file downloads, cloud backups, or 4K video streams running on other devices on the same Wi-Fi router.</li>
      <li><strong>Enable Browser Hardware Acceleration:</strong> Keep Chrome, Brave, Edge, or Safari updated with hardware acceleration enabled for smoother high-framerate decoding.</li>
    </ol>

    <h3>Frequently Asked Questions (FAQ)</h3>
    <p>
      <strong>Is it free to watch games on NFLstreams, NFLbite, and NFLwebcast?</strong><br>
      Yes. Every live sports stream listed on our schedule is 100% free to watch with no subscriptions, trials, or sign-ups required.
    </p>
    <p>
      <strong>How early do live stream servers go online before kickoff?</strong><br>
      Broadcast servers automatically activate 15 to 30 minutes prior to scheduled kickoff. Check the local and EST game times on the schedule and open the match page shortly before kickoff.
    </p>
    <p>
      <strong>Does Redditnflstreams and NFLbites work on mobile phones?</strong><br>
      Yes. Both the schedule dashboard and the embedded HD video player are fully responsive and optimized for iPhone, iPad, and Android browsers.
    </p>
  `,

  ads: {
    top728x90: `
      <script>
        atOptions = {
          'key' : '514a72ba0d938323cd1ddee51d858730',
          'format' : 'iframe',
          'height' : 90,
          'width' : 728,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://bicea.org/22/514a72ba0d938323cd1ddee51d858730"><\/script>
    `,

    bottom728x90: `
      <script>
        atOptions = {
          'key' : 'ac7dd06a9baa4a3673e9e69a5405a925',
          'format' : 'iframe',
          'height' : 90,
          'width' : 728,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://czernik.org/22/ac7dd06a9baa4a3673e9e69a5405a925"><\/script>
    `,

    footerSticky468x60: `
      <script>
        atOptions = {
          'key' : '29089fda9de00cc4d728c1dc1375a1c7',
          'format' : 'iframe',
          'height' : 60,
          'width' : 468,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://czernik.org/22/29089fda9de00cc4d728c1dc1375a1c7"><\/script>
    `,

    left160x600: `
      <script>
        atOptions = {
          'key' : '3717ca1ef291f3506c0b18dfd746ac92',
          'format' : 'iframe',
          'height' : 600,
          'width' : 160,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://czernik.org/22/3717ca1ef291f3506c0b18dfd746ac92"><\/script>
    `,

    right160x600: `
      <script>
        atOptions = {
          'key' : '3717ca1ef291f3506c0b18dfd746ac92',
          'format' : 'iframe',
          'height' : 600,
          'width' : 160,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://czernik.org/22/3717ca1ef291f3506c0b18dfd746ac92"><\/script>
    `,

    popunderAndTracking: `
      <script data-cfasync="false" src="https://capitalhospitals.org/1/f617785549b1f29cf810c92ee39683ca"><\/script>
      <script data-cfasync="false" async type="text/javascript" src="//chinar.roamersitemise.com/ryMKN7NnfkMoE/92250"><\/script>
      <script data-cfasync="false" src="https://bicea.org/14/11d39fb5bb46ffd2ba07a63fd87d69ec"><\/script>
      <script type="text/javascript">var _Hasync= _Hasync|| [];
      _Hasync.push(['Histats.start', '1,5067633,4,0,0,0,00010000']);
      _Hasync.push(['Histats.fasi', '1']);
      _Hasync.push(['Histats.track_hits', '']);
      (function() {
      var hs = document.createElement('script'); hs.type = 'text/javascript'; hs.async = true;
      hs.src = ('//s10.histats.com/js15_as.js');
      (document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0]).appendChild(hs);
      })();<\/script>
      <noscript><a href="/" target="_blank"><img src="//sstatic1.histats.com/0.gif?5067633&101" alt="website statistics" border="0"></a></noscript>
    `
  }
};

window.renderAdSlot = function(containerId, htmlContent, width, height) {
  const el = document.getElementById(containerId);
  if (!el || !htmlContent) return;
  el.innerHTML = "";
  const iframe = document.createElement("iframe");
  iframe.width = width;
  iframe.height = height;
  iframe.style.border = "none";
  iframe.style.overflow = "hidden";
  iframe.style.display = "block";
  iframe.style.maxWidth = "100%";
  iframe.scrolling = "no";
  el.appendChild(iframe);

  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write("<!DOCTYPE html><html><head><style>body{margin:0;padding:0;background:transparent;display:flex;align-items:center;justify-content:center;overflow:hidden;}</style></head><body>" + htmlContent + "</body></html>");
  doc.close();
};

window.injectTrackingScripts = function(htmlString) {
  if (!htmlString) return;
  const temp = document.createElement("div");
  temp.innerHTML = htmlString;
  const nodes = Array.from(temp.childNodes);
  nodes.forEach(function(node) {
    if (node.tagName === "SCRIPT") {
      const s = document.createElement("script");
      Array.from(node.attributes).forEach(function(attr) {
        s.setAttribute(attr.name, attr.value);
      });
      if (node.textContent) {
        s.textContent = node.textContent;
      }
      document.body.appendChild(s);
    } else {
      document.body.appendChild(node.cloneNode(true));
    }
  });
};

window.initSiteConfig = function() {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  document.querySelectorAll("[data-site-name]").forEach(function(el) {
    el.textContent = cfg.siteName;
  });
  document.querySelectorAll("[data-site-accent]").forEach(function(el) {
    el.textContent = cfg.siteAccent;
  });
  document.querySelectorAll("[data-discord-link]").forEach(function(el) {
    el.href = cfg.discordUrl;
    const labelSpan = el.querySelector("[data-discord-label]");
    if (labelSpan) labelSpan.textContent = cfg.discordLabel;
  });

  const heroTitleEl = document.getElementById("hero-dynamic-title");
  if (heroTitleEl) {
    heroTitleEl.innerHTML = cfg.heroHeadingBefore + '<span class="hero-highlight">' + cfg.heroHeadingHighlight + '</span>' + cfg.heroHeadingAfter;
  }
  const heroDescEl = document.getElementById("hero-dynamic-desc");
  if (heroDescEl) {
    heroDescEl.textContent = cfg.heroDescription;
  }

  const articleEl = document.getElementById("dynamic-seo-article");
  if (articleEl && cfg.articleHtml) {
    articleEl.innerHTML = cfg.articleHtml;
  }

  renderAdSlot("ad-top-728x90", cfg.ads.top728x90, 728, 90);
  renderAdSlot("ad-bottom-728x90", cfg.ads.bottom728x90, 728, 90);

  renderAdSlot("ad-footer-sticky-468x60", cfg.ads.footerSticky468x60, 468, 60);
  renderAdSlot("ad-footer-sticky-728x90", cfg.ads.footerSticky468x60, 468, 60);

  renderAdSlot("ad-left-160x600", cfg.ads.left160x600, 160, 600);
  renderAdSlot("ad-left-160x300", cfg.ads.left160x600, 160, 600);
  renderAdSlot("ad-right-160x600", cfg.ads.right160x600, 160, 600);
  renderAdSlot("ad-right-160x300", cfg.ads.right160x600, 160, 600);

  if (cfg.ads.popunderAndTracking && !window.__trackingInjected) {
    window.__trackingInjected = true;
    window.injectTrackingScripts(cfg.ads.popunderAndTracking);
  }
};

document.addEventListener("DOMContentLoaded", function() {
  window.initSiteConfig();
});
