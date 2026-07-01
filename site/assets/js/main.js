/* Fort Bliss - small progressive-enhancement script
   - Reveal-on-scroll for .reveal elements
   - Click-to-load YouTube facade on the videos page
   ------------------------------------------------------------- */
(function () {
  "use strict";

  /* ---- Reveal on scroll ---- */
  var revealables = document.querySelectorAll(".reveal");
  if (revealables.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Videos: lightweight click-to-load facade ---- */
  var grid = document.getElementById("video-grid");
  var videos = window.FORT_BLISS_VIDEOS;
  if (grid && videos && videos.length) {
    var playSvg =
      '<span class="play-btn" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';

    videos.forEach(function (v) {
      var card = document.createElement("div");
      card.className = "video-card";

      var frame = document.createElement("div");
      frame.className = "video-frame";
      frame.setAttribute("role", "button");
      frame.setAttribute("tabindex", "0");
      frame.setAttribute("aria-label", "Play: " + v.title);

      var thumb = document.createElement("img");
      thumb.loading = "lazy";
      thumb.alt = v.title;
      thumb.src = "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg";

      frame.appendChild(thumb);
      frame.insertAdjacentHTML("beforeend", playSvg);

      var title = document.createElement("div");
      title.className = "title";
      title.textContent = v.title;

      card.appendChild(frame);
      card.appendChild(title);
      grid.appendChild(card);

      function load() {
        var iframe = document.createElement("iframe");
        iframe.src =
          "https://www.youtube-nocookie.com/embed/" + v.id +
          "?autoplay=1&rel=0";
        iframe.title = v.title;
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        frame.innerHTML = "";
        frame.appendChild(iframe);
      }

      frame.addEventListener("click", load);
      frame.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); load(); }
      });
    });
  }
})();
