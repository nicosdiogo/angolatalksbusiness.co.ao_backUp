
(function($) {
  "use strict";

  /*//Timer countdown start//*/

 document.addEventListener('DOMContentLoaded', function () {
  const days = document.getElementById('days');
  const hours = document.getElementById('hours');
  const minutes = document.getElementById('minutes');
  const seconds = document.getElementById('seconds');

  // Verificação dos elementos
  if (!days || !hours || !minutes || !seconds) {
    console.warn('Um ou mais elementos de contagem regressiva não foram encontrados.');
    return;
  }

  // Define a data-alvo fixa: 24 de Junho de 2025 às 08:00:00
  const targetTime = new Date('2025-06-24T08:00:00');

  // Atualiza o contador
  function updateCountdown() {
    const now = new Date();
    const diff = targetTime - now;

    if (diff <= 0) {
      days.textContent = '00';
      hours.textContent = '00';
      minutes.textContent = '00';
      seconds.textContent = '00';
      clearInterval(timerInterval); // Para o intervalo quando terminar
      return;
    }

    const d = Math.floor(diff / 1000 / 60 / 60 / 24);
    const h = Math.floor((diff / 1000 / 60 / 60) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    // Atualiza o conteúdo dos elementos
    days.textContent = d < 10 ? '0' + d : d;
    hours.textContent = h < 10 ? '0' + h : h;
    minutes.textContent = m < 10 ? '0' + m : m;
    seconds.textContent = s < 10 ? '0' + s : s;
  }

  // Chama inicialmente e a cada segundo
  updateCountdown();
  const timerInterval = setInterval(updateCountdown, 1000);
});


  /*//For Spinning letter animation start//*/
  document.addEventListener('DOMContentLoaded', function () {
  const listItems = document.querySelectorAll('.spin');
  listItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
  });
});

  /*//For Spinning letter animation end //*/


  /*//For slick slider start//*/
  $('.testimonial-slide').slick({
      infinite: true,
      slidesToShow: 2,
      slidesToScroll: 2,
      autoplay: true,
      autoplaySpeed: 2000,
      arrows: false,
      dots: false,
      responsive: [{
          breakpoint: 600,
          settings: {
              slidesToShow: 1,
              slidesToScroll: 1
          }
      }]
  });
  /*//For slick slider end//*/

  /*//For Popup search start//*/
  $('a[href="#search1"]').on('click', function(event) {
      event.preventDefault();
      $('#search1').addClass('open');
      $('#search1 > form > input[type="search"]').focus();
  });
  $('#search1, #search1 button.close').on('click keyup', function(event) {
      if (event.target == this || event.target.className == 'close' || event.keyCode == 27) {
          $(this).removeClass('open');
      }
  });

  /*//For Popup search end//*/

  // Lightbox Gallery Start
  lightGallery(document.getElementById('selector'), {
      plugins: [lgThumbnail],
      speed: 500,
      licenseKey: 'your_license_key',
      animateThumb: true,
      zoomFromOrigin: false,
      allowMediaOverlap: true,
      toggleThumb: true,
  });


  lightGallery(document.getElementById('selector1'), {
      selector: '.item',
      plugins: [lgThumbnail],
      allowMediaOverlap: true,
      toggleThumb: true,
  });
  // Lightbox Gallery end


//   /*Masory js*/
//   window.onload = () => {
//       const grid = document.querySelector('.grid');

//       const masonry = new Masonry(grid, {
//           itemSelector: '.grid-item',
//           gutter: 1,
//           percentPosition: true
//       });
//   }
//   /*Masory js end*/

  /*Back-to-top Button start*/

  $(document).on('click', '#back-to-top, .back-to-top', () => {
      $('html, body').animate({
          scrollTop: 0
      }, '500');
      return false;
  });
  $(window).on('scroll', () => {
      if ($(window).scrollTop() > 500) {
          $('#back-to-top').fadeIn(200);
      } else {
          $('#back-to-top').fadeOut(200);
      }
  });
  /*Back-to-top Button end*/

  /*Slick Slider for product single page*/

  $('.slider-for').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      asNavFor: '.slider-nav'
  });
  $('.slider-nav').slick({
      slidesToShow: 4,
      slidesToScroll: 0,
      asNavFor: '.slider-for',
      dots: false,
      arrows: false,
      centerMode: true,
      focusOnSelect: true,
      responsive: [{
          breakpoint: 600,
          settings: {
              slidesToShow: 4,
              slidesToScroll: 1
          }
      }]
  });
})(jQuery);