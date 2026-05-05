function showAlert(message, type = 'info', title = '') {
    
    const overlay = document.createElement('div');
    overlay.className = 'alert-overlay show';
    
    const alert = document.createElement('div');
    alert.className = `custom-alert alert-${type} show`;
    
    const icons = {
        success: '<i class="fas fa-check-circle"></i>',
        error: '<i class="fas fa-times-circle"></i>',
        warning: '<i class="fas fa-exclamation-triangle"></i>',
        info: '<i class="fas fa-info-circle"></i>'
    };
    
    const titles = {
        success: title || 'Berhasil',
        error: title || 'Error',
        warning: title || 'Peringatan',
        info: title || 'Informasi'
    };
    
    alert.innerHTML = `
        <div class="alert-header">
            <div class="alert-icon ${type}">${icons[type]}</div>
            <h3 class="alert-title">${titles[type]}</h3>
        </div>
        <div class="alert-message">${message}</div>
        <div class="alert-actions">
            <button class="alert-btn alert-btn-primary" onclick="closeAlert()">OK</button>
        </div>
    `;
    
    document.body.appendChild(overlay);
    document.body.appendChild(alert);
    
    
    overlay.addEventListener('click', closeAlert);
}

function closeAlert() {
    const overlays = document.querySelectorAll('.alert-overlay');
    const alerts = document.querySelectorAll('.custom-alert');
    
    overlays.forEach(overlay => overlay.remove());
    alerts.forEach(alert => alert.remove());
}

function showConfirm(message, onConfirm, title = 'Konfirmasi') {
    const overlay = document.createElement('div');
    overlay.className = 'alert-overlay show';
    
    const confirm = document.createElement('div');
    confirm.className = 'custom-confirm show';
    
    confirm.innerHTML = `
        <div class="alert-header">
            <div class="alert-icon warning"><i class="fas fa-question-circle"></i></div>
            <h3 class="alert-title">${title}</h3>
        </div>
        <div class="alert-message">${message}</div>
        <div class="alert-actions">
            <button class="alert-btn alert-btn-secondary" onclick="closeConfirm(false)">Batal</button>
            <button class="alert-btn alert-btn-primary" onclick="closeConfirm(true)">Ya</button>
        </div>
    `;
    
    document.body.appendChild(overlay);
    document.body.appendChild(confirm);
    
    window.confirmCallback = onConfirm;
}

function closeConfirm(result) {
    const overlays = document.querySelectorAll('.alert-overlay');
    const confirms = document.querySelectorAll('.custom-confirm');
    
    overlays.forEach(overlay => overlay.remove());
    confirms.forEach(confirm => confirm.remove());
    
    if (result && window.confirmCallback) {
        window.confirmCallback();
    }
    
    window.confirmCallback = null;
}

function showPrompt(message, onSubmit, title = 'Input', inputType = 'text') {
    
    const overlay = document.createElement('div');
    overlay.className = 'alert-overlay show';
    
    const prompt = document.createElement('div');
    prompt.className = 'custom-prompt show';
    
    const promptId = 'prompt-' + Date.now();
    
    prompt.innerHTML = `
        <div class="alert-header">
            <div class="alert-icon info"><i class="fas fa-edit"></i></div>
            <h3 class="alert-title">${title}</h3>
        </div>
        <div class="alert-message">${message}</div>
        <input type="${inputType}" class="prompt-input" id="promptInput-${promptId}" placeholder="Masukkan ${title.toLowerCase()}">
        <div class="alert-actions">
            <button class="alert-btn alert-btn-secondary" onclick="closePrompt('${promptId}', null)">Batal</button>
            <button class="alert-btn alert-btn-primary" onclick="submitPrompt('${promptId}')">OK</button>
        </div>
    `;
    
    prompt.setAttribute('data-prompt-id', promptId);
    overlay.setAttribute('data-prompt-id', promptId);
    
    document.body.appendChild(overlay);
    document.body.appendChild(prompt);
    
    
    if (!window.promptCallbacks) {
        window.promptCallbacks = {};
    }
    window.promptCallbacks[promptId] = onSubmit;
    
    const input = document.getElementById('promptInput-' + promptId);
    input.focus();
    
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitPrompt(promptId);
        }
    });
}

function submitPrompt(promptId) {
    const input = document.getElementById('promptInput-' + promptId);
    const value = input.value;
    
    closePrompt(promptId, value);
}

function closePrompt(promptId, value) {
    
    const overlay = document.querySelector(`.alert-overlay[data-prompt-id="${promptId}"]`);
    const prompt = document.querySelector(`.custom-prompt[data-prompt-id="${promptId}"]`);
    
    if (overlay) overlay.remove();
    if (prompt) prompt.remove();
    
    if (value !== null && window.promptCallbacks && window.promptCallbacks[promptId]) {
        const callback = window.promptCallbacks[promptId];
        delete window.promptCallbacks[promptId];
        callback(value);
    } else {
        if (window.promptCallbacks && window.promptCallbacks[promptId]) {
            delete window.promptCallbacks[promptId];
        }
    }
}
