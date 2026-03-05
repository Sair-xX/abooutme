/* ================================================================
   animation.js — アニメーション全般をJSで管理
   ================================================================ */

/* ----------------------------------------------------------------
   ユーティリティ
   ---------------------------------------------------------------- */

/**
 * IntersectionObserver を生成して要素を監視する
 * @param {NodeList|Element[]} elements
 * @param {function} callback - (entry, observer) => void
 * @param {IntersectionObserverInit} options
 */
function observeElements(elements, callback, options = {}) {
  const defaultOptions = { threshold: 0.15, ...options };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry, observer);
      }
    });
  }, defaultOptions);

  elements.forEach(el => observer.observe(el));
  return observer;
}

/* ----------------------------------------------------------------
   フェードアップ（全ページ共通）
   ページ内の [data-fade] 属性を持つ要素 or .fade-up クラスが対象
   ---------------------------------------------------------------- */

function initFadeUp() {
  // ヒーローセクションは即時アニメーション（スクロール不要）
  const heroEls = document.querySelectorAll('.hero-tag, .hero-name, .hero-role, .hero-desc, .hero-btns, .scroll-hint');
  heroEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.7s ease ${i * 0.2}s, transform 0.7s ease ${i * 0.2}s`;
    // 次フレームで発火させる
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });

  // それ以外のフェード対象
  const fadeEls = document.querySelectorAll('.fade-up');
  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  observeElements(fadeEls, (entry, observer) => {
    const el = entry.target;
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
    observer.unobserve(el);
  });
}

/* ----------------------------------------------------------------
   スクロールライン（index のみ）
   ---------------------------------------------------------------- */

function initScrollLine() {
  const line = document.querySelector('.scroll-line');
  if (!line) return;

  line.style.transform = 'scaleX(0)';
  line.style.transformOrigin = 'left';
  line.style.transition = 'transform 1.5s ease';

  // ヒーローアニメーション完了後に発火
  setTimeout(() => {
    line.style.transform = 'scaleX(1)';
  }, 1500);
}

/* ----------------------------------------------------------------
   スキルバー（about のみ）
   ---------------------------------------------------------------- */

function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  bars.forEach(bar => {
    const target = bar.dataset.width || bar.style.getPropertyValue('--target-width') || '0%';
    bar.style.width = '0%';
    bar.style.transition = 'width 1s ease';
    bar.dataset.targetWidth = target;
  });

  observeElements(bars, (entry, observer) => {
    const bar = entry.target;
    bar.style.width = bar.dataset.targetWidth;
    observer.unobserve(bar);
  }, { threshold: 0.5 });
}

/* ----------------------------------------------------------------
   カードのふわっとした出現（about / works / contact）
   ---------------------------------------------------------------- */

function initCardReveal() {
  const cards = document.querySelectorAll(
    '.strength-card, .stat, .featured-work, .coming-soon-card, .contact-link-item, .timeline-item'
  );

  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.5s ease ${(i % 3) * 0.1}s, transform 0.5s ease ${(i % 3) * 0.1}s`;
  });

  observeElements(cards, (entry, observer) => {
    const card = entry.target;
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
    observer.unobserve(card);
  });
}

/* ----------------------------------------------------------------
   ページロード時に全初期化
   ---------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initFadeUp();
  initScrollLine();
  initSkillBars();
  initCardReveal();
});
