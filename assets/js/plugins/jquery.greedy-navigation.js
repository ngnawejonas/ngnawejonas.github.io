/* Move navigation links into an overflow menu using their natural widths. */
(function () {
  var $nav = $('#site-nav');
  var $btn = $nav.children('button');
  var $vlinks = $nav.children('.visible-links');
  var $hlinks = $nav.children('.hidden-links');
  if (!$nav.length) return;

  function closeMenu() {
    $hlinks.addClass('hidden');
    $btn.removeClass('close').attr('aria-expanded', 'false');
  }

  function updateNav() {
    // Restore the original order before measuring, including after font loading.
    $hlinks.children().appendTo($vlinks);
    $btn.addClass('hidden');
    var available = $nav[0].getBoundingClientRect().width;
    if ($vlinks[0].getBoundingClientRect().width > available) {
      $btn.removeClass('hidden');
      var gap = parseFloat(window.getComputedStyle($nav[0]).columnGap) || 0;
      available -= $btn[0].getBoundingClientRect().width + gap;
      while ($vlinks[0].getBoundingClientRect().width > available) {
        var $last = $vlinks.children(':not(.masthead__menu-item--lg)').last();
        if (!$last.length) break;
        $last.prependTo($hlinks);
      }
    }
    var count = $hlinks.children().length;
    $btn.attr('count', count);
    if (!count) {
      $btn.addClass('hidden');
      closeMenu();
    }
  }

  $btn.on('click', function () {
    var expanded = $(this).attr('aria-expanded') !== 'true';
    $hlinks.toggleClass('hidden', !expanded);
    $(this).toggleClass('close', expanded).attr('aria-expanded', String(expanded));
  });
  $(document).on('click', function (event) {
    if (!$nav[0].contains(event.target)) closeMenu();
  }).on('keydown', function (event) {
    if (event.key === 'Escape' && $btn.attr('aria-expanded') === 'true') {
      closeMenu();
      $btn.trigger('focus');
    }
  });
  $(window).on('resize', updateNav);
  if (window.ResizeObserver) new ResizeObserver(updateNav).observe($nav[0]);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateNav);
  updateNav();
}());
