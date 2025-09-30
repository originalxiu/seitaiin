// ページ読み込み後の処理
document.addEventListener('DOMContentLoaded', function() {
  // ヘッダーとフッター読み込み
  Promise.all([
    fetch('header.html').then(res => res.text()),
    fetch('footer.html').then(res => res.text())
  ]).then(([headerHtml, footerHtml]) => {
    document.getElementById('header').innerHTML = headerHtml;
    document.getElementById('footer').innerHTML = footerHtml;
    setupNavigationHighlight();
  });

  // スライドショーがある場合は初期化 → そのあとbodyをふわっと表示
  const slideshow = document.querySelector('.slideshow-container');
  if (slideshow) {
    setupSlideshow(); // スライドショー起動
    slideshow.classList.add('loaded');
  }

  document.body.classList.add('loaded'); // ← スライド初期化後に必ずふわっと！

  setupAnimateOnScroll();
  setupSPA();
  setupFormHandling();
});

/* ナビゲーション自動ハイライト */
function setupNavigationHighlight() {
  const links = document.querySelectorAll('header nav a');
  const currentPath = location.pathname.split('/').pop().split('?')[0] || 'index.html';
  
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });
}

/* スクロールでふわっと表示 */
function setupAnimateOnScroll() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.animate').forEach(el => observer.observe(el));
}

/* SPA風ページ遷移 */
function setupSPA() {
  const links = document.querySelectorAll('a');

  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = link.getAttribute('href');

      if (href && !href.startsWith('http') && !href.startsWith('#') && !link.target) {
        e.preventDefault();
        document.body.classList.remove('loaded'); // フェードアウト

        setTimeout(() => {
          window.location.href = href;
        }, 500); // 0.5秒後に遷移
      }
    });
  });
}

/* フォーム送信後の完了メッセージ */
function setupFormHandling() {
  const form = document.getElementById('contact-form');
  const thanksMessage = document.getElementById('thanks-message');
  const contactMessage = document.getElementById('contact-message');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      form.style.display = 'none';
      if (contactMessage) {
        contactMessage.style.display = 'none';
      }
      if (thanksMessage) {
        thanksMessage.classList.add('show');

        let countdown = 2;
        const interval = setInterval(() => {
          countdown--;
          if (countdown <= 0) {
            clearInterval(interval);
            window.location.href = 'index.html';
          }
        }, 1000);
      }
    });
  }
}

/* スライドショーセットアップ */
function setupSlideshow() {
  let slideIndex = 0;
  const slides = document.querySelectorAll('.slide');

  function showSlides() {
    slides.forEach(slide => slide.classList.remove('active'));
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].classList.add('active');
    setTimeout(showSlides, 5000);
  }

  showSlides(); // スライド開始
}