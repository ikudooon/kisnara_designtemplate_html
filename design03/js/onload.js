$('.slick01').slick({
  autoplay: true,
  autoplaySpeed: 0,
  speed: 15000,
  cssEase: "linear",
  arrows: false,
  centerMode: true,
  variableWidth: true
});


const mySwiper = new Swiper('.swiper02 .swiper', {
  slidesPerView: 'auto',

  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },
  pagination: {
  el: '.swiper02 .swiper-pagination',
  clickable: true,
  renderBullet: function (index, className) {
    const title = document.querySelectorAll('.swiper-slide .title')[index].textContent;
    const number = String(index + 1).padStart(2, '0');
    return `
    <div class="${className}">
      <span class="nav-num">${number}</span>
      <span class="nav-title">${title}</span>
    </div>
    `;
  },
},

navigation: {
    nextEl: '.swiper02 .swiper-button-next',
    prevEl: '.swiper02 .swiper-button-prev',
  },

});


//pageup
$(function(){
  var pageup = $('.pageup');
  pageup.hide();
  $(window).scroll(function () {
     if ($(this).scrollTop() > 100) {
          pageup.fadeIn();
     } else {
          pageup.fadeOut();
     }
  });
  pageup.click(function () {
     $('body, html').animate({ scrollTop: 0 }, 500);
     return false;
  });
});

//スムーズスクロール
$(function(){
	$('a[href^="#"]').click(function() {
	var speed = 500; // スクロール速度(ミリ秒)
	var href = $(this).attr("href");
	var target = $(href == "#" || href == "" ? 'html' : href);
	var position = target.offset().top;
	$('html, body').animate({scrollTop:position}, speed, 'swing');
	return false;
	});
});

//drawer
$(document).ready(function() {
	$(".drawer").drawer();
});
$(function(){
	$('.d-open').click(function(){
		$('.drawer').drawer('open');
	});
});
$(function(){
	$('.d-close').click(function(){
		$('.drawer').drawer('close');
	});
});

//タブ切り替え
/* --------------------------------------------------- */
$(function () {
  /*初期表示*/
  $('.tab_panel').hide();
  $('.tab_panel').eq(0).show();
  $('.tab_change').eq(0).addClass('is-active');
  /*クリックイベント*/
  $('.tab_change').each(function () {
    $(this).on('click', function () {
      var index = $('.tab_change').index(this);
      $('.tab_change').removeClass('is-active');
      $(this).addClass('is-active');
      $('.tab_panel').hide();
      $('.tab_panel').eq(index).show();
    });
  });
});


//アコーディオンパネル
/* --------------------------------------------------- */
$(function(){
  var isAnimate = false;
  $('.ac-title').on('click', function () {
	if (isAnimate) { return; } else {
	  $(this).toggleClass('active');
	  
	  isAnimate = true;
	  $(this).next().slideToggle(300).promise().done(function(){
		isAnimate = false;
	  });
	}
  });
});

var touch = 'ontouchstart' in document.documentElement || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0;

if(touch) {
  try {
    for (var si in document.styleSheets) {
      var styleSheet = document.styleSheets[si];
      if (!styleSheet.rules) continue;

      for (var ri = styleSheet.rules.length - 1; ri >= 0; ri--) {
        if (!styleSheet.rules[ri].selectorText) continue;

        if (styleSheet.rules[ri].selectorText.match(':hover')) {
          styleSheet.deleteRule(ri);
        }
      }
    }
  } catch (ex) {}
}

const topBubble = '.bubble-item';

gsap.set([topBubble], {
  opacity: 0,
  y: 50
});

gsap.to([topBubble],{
  opacity: 1,
  y: 0,
  duration: 1
});

const path1 = document.querySelector(".cls-1");
const path2 = document.querySelector(".cls-2");
const path3 = document.querySelector(".cls-3");
const path4 = document.querySelector(".cls-4");

const len1 = path1.getTotalLength();
const len2 = path2.getTotalLength();
const len3 = path3.getTotalLength();
const len4 = path4.getTotalLength();

// 初期状態
gsap.set(path1, {
  strokeDasharray: len1,
  strokeDashoffset: len1
});
gsap.set(path2, {
  strokeDasharray: len2,
  strokeDashoffset: len2
});
gsap.set(path3, {
  strokeDasharray: len3,
  strokeDashoffset: len3
});
gsap.set(path4, {
  strokeDasharray: len4,
  strokeDashoffset: len4
});

// タイムライン
const tl1 = gsap.timeline({
  repeat: -1,
  repeatDelay: 6,
  delay: 1,
});

tl1.to(path1, {
  strokeDashoffset: -len1,
  duration: 1,
  ease: "none"
})
.to(path2, {
  strokeDashoffset: -len2,
  duration: 1,
  ease: "none"
}, "-=0.5"); // ←ここがズレ

gsap.registerPlugin(ScrollTrigger);

const tl2 = gsap.timeline({
  scrollTrigger:{
    trigger: ".about",
    start: "top 70%",
    toggleActions: "play none none none"
  },
  repeat: -1,
  repeatDelay: 10,
});

tl2.to(path3, {
  strokeDashoffset: -len3,
  duration: 3,
  ease: "none"
})
.to(path4, {
  strokeDashoffset: -len4,
  duration: 3,
  ease: "none"
}, "-=1.5");


// modal-window
/* --------------------------------------------------- */
const modal = document.getElementById('news_modal');
const modalContent = modal.querySelector('.modal_content');

// 新着情報クリック
document.querySelectorAll('.news_link').forEach(button => {
  button.addEventListener('click', () => {

    // 対象の記事テンプレートを取得
    const target = document.getElementById(button.dataset.target);

    // 記事本文をモーダルに反映
    modalContent.replaceChildren(
      target.content.cloneNode(true)
    );

    // 日付・タイトルを反映
    modal.querySelector('.modal_date').textContent =
      button.dataset.date;

    modal.querySelector('.modal_title').textContent =
      button.dataset.title;

    // モーダル表示
    modal.showModal();
  });
});

// 閉じるボタン
modal.querySelector('.modal_close').addEventListener('click', () => {
  modal.close();
});

// 背景クリックで閉じる
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.close();
  }
});