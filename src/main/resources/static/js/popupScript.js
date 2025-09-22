// popup.js
class Popup {
    constructor() {
        // Wait until DOM is fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.createBase());
        } else {
            this.createBase();
        }
    }

    createBase() {
        // Create overlay
        this.overlay = document.createElement('div');
        this.overlay.className = 'popup-overlay';
        
        // Popup container
        this.container = document.createElement('div');
        this.container.className = 'popup-container';

        // Close button
        this.closeBtn = document.createElement('button');
        this.closeBtn.className = 'popup-close';
        this.closeBtn.innerHTML = '&times;';
        this.closeBtn.addEventListener('click', () => this.close());
        
        // Progress bar (for auto-close)
        this.progress = document.createElement('div');
        this.progress.className = 'popup-progress';

        // Header
        this.header = document.createElement('div');
        this.header.className = 'popup-header';
        this.icon = document.createElement('div');
        this.icon.className = 'popup-icon';
        this.title = document.createElement('h3');
        this.title.className = 'popup-title';
        this.header.appendChild(this.icon);
        this.header.appendChild(this.title);

        // Content
        this.content = document.createElement('div');
        this.content.className = 'popup-content';
        this.message = document.createElement('p');
        this.message.className = 'popup-message';
        this.loading = document.createElement('div');
        this.loading.className = 'popup-loading';
        this.loading.innerHTML = `<div class="spinner"></div><span>Processing...</span>`;
        this.content.appendChild(this.message);
        this.content.appendChild(this.loading);

        // Actions
        this.actions = document.createElement('div');
        this.actions.className = 'popup-actions';
        this.confirmBtn = document.createElement('button');
        this.confirmBtn.className = 'popup-btn primary';
        this.confirmBtn.textContent = 'OK';
        this.cancelBtn = document.createElement('button');
        this.cancelBtn.className = 'popup-btn secondary';
        this.cancelBtn.textContent = 'Cancel';
        this.cancelBtn.addEventListener('click', () => this.close());
        this.actions.appendChild(this.cancelBtn);
        this.actions.appendChild(this.confirmBtn);

        // Append everything
        this.container.appendChild(this.closeBtn);
        this.container.appendChild(this.progress);
        this.container.appendChild(this.header);
        this.container.appendChild(this.content);
        this.container.appendChild(this.actions);
        this.overlay.appendChild(this.container);
        document.body.appendChild(this.overlay);

        // Close popup on overlay click
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });

        // Close popup on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.overlay.classList.contains('show')) this.close();
        });
    }

    show(options = {}) {
        const defaults = {
            type: 'info',
            title: 'Notification',
            message: 'This is a message.',
            showCancel: false,
            confirmText: 'OK',
            cancelText: 'Cancel',
            onConfirm: null,
            onCancel: null,
            autoClose: false,
            autoCloseTime: 3000,
            showLoading: false,
            loadingText: 'Processing...'
        };
        const config = { ...defaults, ...options };

        // Set type styles
        const types = {
            success: { icon: '✓', class: 'success' },
            error: { icon: '✕', class: 'error' },
            warning: { icon: '⚠', class: 'warning' },
            info: { icon: 'ℹ', class: 'info' },
            confirm: { icon: '?', class: 'confirm' }
        };
        const typeConfig = types[config.type] || types.info;

        // Loading state
        if (config.showLoading) {
            this.icon.className = 'popup-icon info';
            this.icon.innerHTML = `<div class="spinner" style="width:24px;height:24px;border-width:3px"></div>`;
            this.title.textContent = config.title;
            this.message.style.display = 'none';
            this.loading.style.display = 'flex';
            this.loading.querySelector('span').textContent = config.loadingText;
            this.actions.style.display = 'none';
            this.closeBtn.style.display = 'none';
        } else {
            this.icon.className = `popup-icon ${typeConfig.class}`;
            this.icon.textContent = typeConfig.icon;
            this.title.textContent = config.title;
            this.message.style.display = 'block';
            this.message.textContent = config.message;
            this.loading.style.display = 'none';
            this.actions.style.display = 'flex';
            this.closeBtn.style.display = 'block';
        }

        // Buttons
        this.confirmBtn.textContent = config.confirmText;
        this.cancelBtn.textContent = config.cancelText;
        this.cancelBtn.style.display = config.showCancel ? 'block' : 'none';
        this.confirmBtn.onclick = () => {
            if (config.onConfirm) {
                const result = config.onConfirm();
                if (result !== false) this.close();
            } else this.close();
        };
        this.cancelBtn.onclick = () => {
            if (config.onCancel) config.onCancel();
            this.close();
        };

        this.overlay.classList.add('show');

        // Auto-close
        if (config.autoClose && !config.showLoading) {
            this.progress.style.display = 'block';
            this.progress.style.transform = 'scaleX(1)';
            this.progress.style.transition = `transform ${config.autoCloseTime}ms linear`;
            setTimeout(() => { this.progress.style.transform = 'scaleX(0)'; }, 50);
            setTimeout(() => this.close(), config.autoCloseTime);
        } else {
            this.progress.style.display = 'none';
        }
    }

    close() {
        this.overlay.classList.remove('show');
        this.progress.style.display = 'none';
        this.progress.style.transition = 'none';
        this.progress.style.transform = 'scaleX(1)';
    }

    // Convenience methods
    success(msg, options = {}) { this.show({ type: 'success', title: 'Success', message: msg, ...options }); }
    error(msg, options = {}) { this.show({ type: 'error', title: 'Error', message: msg, ...options }); }
    warning(msg, options = {}) { this.show({ type: 'warning', title: 'Warning', message: msg, ...options }); }
    info(msg, options = {}) { this.show({ type: 'info', title: 'Information', message: msg, ...options }); }
    confirm(msg, onConfirm, options = {}) { this.show({ type: 'confirm', title: 'Confirm Action', message: msg, showCancel: true, confirmText: 'Yes', cancelText: 'No', onConfirm, ...options }); }
    loading(msg = 'Loading...', options = {}) { this.show({ type: 'info', title: 'Please Wait', message: '', showLoading: true, loadingText: msg, ...options }); }
}

// Make globally accessible
window.popup = new Popup();
