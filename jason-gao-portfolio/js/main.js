/* ============================================
   Jason Gao Portfolio — JavaScript / jQuery
   ============================================ */

$(document).ready(function () {

  // ---------- Active nav link based on current page ----------
  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-bar .nav-link').each(function () {
    var href = $(this).attr('href');
    if (href === currentPath) {
      $(this).addClass('active');
    }
  });

  // ---------- Sticky nav background on scroll ----------
  $(window).on('scroll', function () {
    var scrolled = $(window).scrollTop() > 24;
    $('.nav-bar').toggleClass('scrolled', scrolled);
  });

  // ---------- Smooth scroll for in-page anchors ----------
  $('a[href^="#"]').on('click', function (e) {
    var target = $(this).attr('href');
    if (target.length > 1 && $(target).length) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: $(target).offset().top - 80
      }, 600);
    }
  });

  // ---------- Fade-up scroll animations ----------
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    $('.fade-up').each(function () { observer.observe(this); });
  } else {
    $('.fade-up').addClass('visible');
  }

  // ---------- Counter animation on stats ----------
  function animateCounter($el) {
    var target = parseFloat($el.data('target'));
    var decimals = ($el.data('decimals') !== undefined) ? parseInt($el.data('decimals')) : 0;
    var duration = 1400;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = target * eased;
      $el.text(value.toFixed(decimals));
      if (progress < 1) requestAnimationFrame(step);
      else $el.text(target.toFixed(decimals));
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var counterObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter($(entry.target));
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    $('[data-target]').each(function () { counterObs.observe(this); });
  } else {
    $('[data-target]').each(function () {
      $(this).text($(this).data('target'));
    });
  }

  // ---------- Project filter (projects page) ----------
  $('.filter-btn').on('click', function () {
    var category = $(this).data('filter');
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    $('.project-card').each(function () {
      var $card = $(this);
      var cardCats = ($card.data('category') || '').toString();
      var match = (category === 'all') || cardCats.split(' ').indexOf(category) !== -1;
      if (match) {
        $card.fadeIn(280);
      } else {
        $card.fadeOut(180);
      }
    });
  });

  // ---------- Contact form validation ----------
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    var valid = true;
    $('.form-error', this).removeClass('show');
    $('#form-success').removeClass('show');

    var $name = $('#name');
    var $email = $('#email');
    var $message = $('#message');

    if (!$name.val().trim()) {
      $name.next('.form-error').addClass('show');
      valid = false;
    }
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test($email.val().trim())) {
      $email.next('.form-error').addClass('show');
      valid = false;
    }
    if ($message.val().trim().length < 10) {
      $message.next('.form-error').addClass('show');
      valid = false;
    }

    if (valid) {
      // Frontend-only — show success and reset.
      $('#form-success').addClass('show');
      $('#contact-form')[0].reset();
      setTimeout(function () { $('#form-success').removeClass('show'); }, 6000);
    }
  });

  // ---------- Mobile nav close on link click ----------
  $('.nav-bar .nav-link').on('click', function () {
    var $collapse = $('.navbar-collapse');
    if ($collapse.hasClass('show')) {
      $collapse.collapse('hide');
    }
  });

  // ---------- Typing effect (home hero) ----------
  var $typed = $('#typed-role');
  if ($typed.length) {
    var roles = ['Finance', 'Computer Science', 'FinTech', 'Markets', 'Building'];
    var i = 0, j = 0, deleting = false;
    function type() {
      var current = roles[i];
      if (!deleting) {
        $typed.text(current.substring(0, j + 1));
        j++;
        if (j === current.length) { deleting = true; setTimeout(type, 1600); return; }
      } else {
        $typed.text(current.substring(0, j - 1));
        j--;
        if (j === 0) { deleting = false; i = (i + 1) % roles.length; }
      }
      setTimeout(type, deleting ? 50 : 90);
    }
    type();
  }

  // ---------- Year in footer ----------
  $('#current-year').text(new Date().getFullYear());

});
