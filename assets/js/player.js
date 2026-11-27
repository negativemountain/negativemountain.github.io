/* Click-to-load Bandcamp players.
   Nothing is loaded from bandcamp.com until a visitor clicks "Play".
   The button carries the player URL in data-embed; on click it is
   replaced by the real Bandcamp iframe. */
(function () {
  document.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-embed]");
    if (!button) return;
    var iframe = document.createElement("iframe");
    iframe.src = button.getAttribute("data-embed");
    iframe.title = button.getAttribute("data-title") || "Bandcamp player";
    iframe.className = "player__frame";
    iframe.setAttribute("seamless", "");
    iframe.setAttribute("allow", "autoplay");
    var player = button.parentNode;
    player.classList.add("is-loaded");
    var notice = document.getElementById(button.getAttribute("aria-describedby"));
    if (notice) notice.remove();
    player.replaceChild(iframe, button);
    iframe.focus();
  });
})();
