// =========================================================
// Header / mobile navigation
// =========================================================
const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-button]');
const mobileNav = document.querySelector('[data-mobile-nav]');

const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

menuButton?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

// =========================================================
// Shared reveal animation
// =========================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

// =========================================================
// WeCom customer support modal
// =========================================================
const wecomTriggers = document.querySelectorAll('[data-wecom-trigger]');
if (wecomTriggers.length > 0) {
  const modal = document.createElement('div');
  modal.className = 'wecom-modal';
  modal.setAttribute('data-wecom-modal', '');
  modal.hidden = true;
  modal.innerHTML = `
    <div class="wecom-modal-backdrop" data-wecom-close></div>
    <section class="wecom-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="wecom-modal-title">
      <button class="wecom-modal-close" type="button" aria-label="关闭" data-wecom-close>×</button>
      <p class="wecom-modal-kicker">官方微信客服</p>
      <h2 id="wecom-modal-title">添加览悟找图客服</h2>
      <p class="wecom-modal-desc">微信扫一扫，获取一对一安装协助、问题反馈与团队采购咨询。</p>
      <div class="wecom-modal-qr">
        <img src="./assets/images/wecom-support-qr.png" alt="览悟找图官方企业微信客服二维码" width="200" height="200" />
      </div>
      <p class="wecom-modal-entity">企业微信认证 · 览悟信息技术工作室</p>
      <p class="wecom-modal-alt">也可发送邮件至 <a href="mailto:admin@ilavu.com.cn">admin@ilavu.com.cn</a></p>
    </section>
  `;
  document.body.appendChild(modal);

  const closeBtn = modal.querySelector('.wecom-modal-close');
  let lastTrigger = null;

  const openModal = (trigger) => {
    lastTrigger = trigger || null;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus?.();
  };

  wecomTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger));
  });

  modal.querySelectorAll('[data-wecom-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}
