// fadeup_animation
/* --------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.js-show');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-animated');
      }
    });
  });

  targets.forEach(target => {
    observer.observe(target);
  });
});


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



