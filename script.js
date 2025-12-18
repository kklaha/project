document.addEventListener('DOMContentLoaded', function () {
  if (window.jQuery) {
    jQuery(document).ready(function ($) {
      if ($('#testimonialsSlider').length) {
        $('#testimonialsSlider').slick({
          dots: true,
          infinite: true,
          speed: 500,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
          autoplay: true,
          autoplaySpeed: 5000,
          prevArrow: '<button type="button" class="slick-prev">‹</button>',
          nextArrow: '<button type="button" class="slick-next">›</button>'
        });
      }
    });
  }
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const formData = new FormData(form);
      const action = form.getAttribute('action');
      fetch(action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          alert('Спасибо! Ваш запрос отправлен. Отвечу в течение 24 часов.');
          form.reset();
        } else {
          return response.json().then(err => {
            throw new Error(err.message || 'Ошибка отправки');
          });
        }
      })
      .catch(error => {
        console.error('Ошибка:', error);
        alert('Не удалось отправить форму. Проверьте подключение и повторите попытку.');
      });
    });
  }
  const toggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (toggle && navMenu) {
    toggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
    });
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

});