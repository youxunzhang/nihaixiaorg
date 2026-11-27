(() => {
    const VERSION = '20261127-1';

    function buildRewardUi() {
        if (document.getElementById('rewardSupportButton')) return;

        const trigger = document.createElement('button');
        trigger.id = 'rewardSupportButton';
        trigger.className = 'reward-support-trigger';
        trigger.type = 'button';
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.setAttribute('aria-controls', 'rewardSupportModal');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.innerHTML = `
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5h11v5.25A4.25 4.25 0 0 1 11.75 18h-2.5A4.25 4.25 0 0 1 5 13.75V8.5Z"/><path d="M16 10h1.25a2.25 2.25 0 0 1 0 4.5H16M8 5.5c0-1 1-1 1-2M12 5.5c0-1 1-1 1-2"/></svg>
            <span>赞赏支持</span>`;

        const modal = document.createElement('div');
        modal.id = 'rewardSupportModal';
        modal.className = 'reward-modal';
        modal.hidden = true;
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'rewardSupportTitle');
        modal.innerHTML = `
            <div class="reward-modal-backdrop" data-reward-close aria-hidden="true"></div>
            <section class="reward-modal-panel" tabindex="-1">
                <button class="reward-modal-close" type="button" data-reward-close aria-label="关闭赞赏窗口">×</button>
                <header class="reward-modal-header">
                    <p class="reward-modal-kicker">赞赏支持 · 完全自愿</p>
                    <h2 class="reward-modal-title" id="rewardSupportTitle">如果本站对你有帮助</h2>
                    <p class="reward-modal-description">欢迎请网站整理者喝杯咖啡。你的支持会用于资料整理与网站维护。</p>
                </header>
                <div class="reward-options">
                    <figure class="reward-option">
                        <a class="reward-qr-link" href="/assets/reward/wechat-reward.png?v=${VERSION}" target="_blank" rel="noopener" aria-label="查看微信赞赏码大图">
                            <img src="/assets/reward/wechat-reward.png?v=${VERSION}" alt="张优勋微信赞赏码" width="626" height="618" loading="lazy" decoding="async">
                        </a>
                        <figcaption>微信赞赏<small>微信扫码 · 点击可查看大图</small></figcaption>
                    </figure>
                    <figure class="reward-option">
                        <a class="reward-qr-link" href="/assets/reward/alipay-reward.png?v=${VERSION}" target="_blank" rel="noopener" aria-label="查看支付宝收款码大图">
                            <img src="/assets/reward/alipay-reward.png?v=${VERSION}" alt="张优勋支付宝收款码" width="890" height="1080" loading="lazy" decoding="async">
                        </a>
                        <figcaption>支付宝<small>支付宝扫码 · 点击可查看大图</small></figcaption>
                    </figure>
                </div>
                <p class="reward-modal-note">赞赏完全自愿；本站公开内容不会因是否赞赏而受到影响。</p>
            </section>`;

        document.body.append(trigger, modal);

        const materialsSection = document.getElementById('paid-materials');
        if (materialsSection && 'IntersectionObserver' in window) {
            const materialsObserver = new IntersectionObserver((entries) => {
                const overlapsMaterials = entries.some((entry) => entry.isIntersecting);
                trigger.classList.toggle('reward-context-hidden', overlapsMaterials);
                trigger.setAttribute('aria-hidden', String(overlapsMaterials));
                trigger.tabIndex = overlapsMaterials ? -1 : 0;
            }, { threshold: 0.08 });
            materialsObserver.observe(materialsSection);
        }

        const panel = modal.querySelector('.reward-modal-panel');
        const closeButton = modal.querySelector('.reward-modal-close');
        let previousFocus = null;

        const openModal = () => {
            previousFocus = document.activeElement;
            modal.hidden = false;
            document.body.classList.add('reward-modal-open');
            trigger.setAttribute('aria-expanded', 'true');
            requestAnimationFrame(() => panel.focus());
        };

        const closeModal = () => {
            if (modal.hidden) return;
            modal.hidden = true;
            document.body.classList.remove('reward-modal-open');
            trigger.setAttribute('aria-expanded', 'false');
            (previousFocus instanceof HTMLElement ? previousFocus : trigger).focus();
        };

        trigger.addEventListener('click', openModal);
        modal.querySelectorAll('[data-reward-close]').forEach((element) => element.addEventListener('click', closeModal));
        modal.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeModal();
                return;
            }
            if (event.key !== 'Tab') return;
            const focusable = [...modal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')]
                .filter((element) => !element.hasAttribute('disabled'));
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });

    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildRewardUi, { once: true });
    else buildRewardUi();
})();
