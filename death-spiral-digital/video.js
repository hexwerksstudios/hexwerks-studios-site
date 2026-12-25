(function () {
  "use strict";
  var player = document.querySelector(".digital-video-player[data-video-id]");
  if (!player) return;
  var poster = player.querySelector(".digital-video-poster");
  if (!poster) return;
  poster.hidden = false;
  poster.addEventListener("click", function () {
    var id = player.dataset.videoId;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    if (player.clientWidth < 200) {
      window.location.href = "https://www.youtube.com/watch?v=" + id;
      return;
    }
    var frame = document.createElement("iframe");
    frame.title = "Dog fight action in Digital Death Spiral";
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    player.classList.add("is-active");
    player.replaceChildren(frame);
    frame.focus();
  }, {once:true});
})();
