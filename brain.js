class InfinityBrain {
    constructor() {
        this.settings = this.getSettings();
        this.init();
    }
    init() {
        this.applySecurity();
        this.applyGlobalStyles();
        this.setupCustomAlert();
        this.applyTheme();
        this.setupNetworkMonitor();
        this.restorePageState();
    }
    applySecurity() {
        ['copy', 'contextmenu', 'selectstart'].forEach(e => document.addEventListener(e, x => x.preventDefault()));
    }
    applyGlobalStyles() {
        const s = document.createElement('style');
        s.textContent = 'html,body{margin:0;padding:0;width:100vw;min-height:100vh;overflow-x:hidden;overflow-y:auto;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:system-ui,-apple-system,sans-serif;transition:background-color .4s,color .4s}*,:after,:before{box-sizing:inherit}*{-webkit-tap-highlight-color:transparent!important;user-select:none!important;outline:0!important}';
        document.head.appendChild(s);
    }
    applyTheme() {
        const r = document.documentElement.style;
        r.setProperty('--bg', '#000000');
        r.setProperty('--fg', '#ffffff');
        document.body.style.background = 'var(--bg)';
        document.body.style.color = 'var(--fg)';
    }
    saveSettings(d) {
        this.settings = { ...this.settings, ...d };
        localStorage.setItem('inf_settings', JSON.stringify(this.settings));
    }
    getSettings() {
        return JSON.parse(localStorage.getItem('inf_settings')) || {};
    }
    setupCustomAlert() {
        const s = document.createElement('style');
        s.textContent = '.inf-ov{position:fixed;inset:0;background:rgba(0,0,0,.8);backdrop-filter:blur(5px);display:flex;justify-content:center;align-items:center;z-index:9999;opacity:0;transition:.3s}.inf-al{background:var(--bg);color:var(--fg);padding:25px;border-radius:16px;border:1px dashed var(--fg);text-align:center;width:85%;max-width:320px;transform:scale(.9);transition:.3s}.inf-al h3{margin:0 0 10px;font-size:16px;text-transform:uppercase;letter-spacing:1px;color:var(--fg)}.inf-al p{margin:0 0 25px;font-size:13px;opacity:.8;line-height:1.5}.inf-al button{padding:12px;border:1px solid rgba(255,255,255,.3);background:0 0;color:var(--fg);border-radius:8px;cursor:pointer;width:100%;font-weight:700;text-transform:uppercase;letter-spacing:1px;transition:.2s}.inf-al button:active{transform:scale(.95);background:var(--fg);color:var(--bg)}.inf-show{opacity:1}.inf-show .inf-al{transform:scale(1)}';
        document.head.appendChild(s);
        window.alert = (t, m = t) => {
            const o = document.createElement('div');
            o.className = 'inf-ov';
            o.innerHTML = `<div class="inf-al"><h3>${t}</h3><p>${m}</p><button onclick="let p=this.closest('.inf-ov');p.classList.remove('inf-show');setTimeout(()=>p.remove(),300)">ACKNOWLEDGE</button></div>`;
            document.body.appendChild(o);
            setTimeout(() => o.classList.add('inf-show'), 10);
        };
    }
    setupNetworkMonitor() {
        const p = window.location.pathname.toLowerCase();
        const i = p.endsWith('index.html') || p.endsWith('/') || p === '';
        const o = p.endsWith('offline.html');
        window.addEventListener('offline', () => {
            if (!i && !o) { this.savePageState(); localStorage.setItem('inf_last', window.location.href); window.location.href = 'offline.html'; }
        });
        window.addEventListener('online', () => {
            if (o) { alert('NETWORK RESTORED', 'Connection securely re-established. Redirecting...'); setTimeout(() => window.location.href = localStorage.getItem('inf_last') || 'home.html', 2000); }
        });
        if (!navigator.onLine && !i && !o) { this.savePageState(); localStorage.setItem('inf_last', window.location.href); window.location.href = 'offline.html'; }
    }
    savePageState() {
        const s = {};
        document.querySelectorAll('input,textarea').forEach((i, x) => s[i.id || i.name || x] = i.value);
        localStorage.setItem('inf_st_' + window.location.pathname, JSON.stringify(s));
    }
    restorePageState() {
        try {
            const s = JSON.parse(localStorage.getItem('inf_st_' + window.location.pathname));
            if (s) document.querySelectorAll('input,textarea').forEach((i, x) => {
                const k = i.id || i.name || x;
                if (s[k] !== undefined) i.value = s[k];
            });
        } catch (e) {}
    }
    async setupAuth() {
        try {
            return !!await navigator.credentials.create({ publicKey: { challenge: new Uint8Array(32), rp: { name: "Infinity" }, user: { id: new Uint8Array(16), name: "U", displayName: "U" }, pubKeyCredParams: [{ type: "public-key", alg: -7 }], authenticatorSelection: { userVerification: "preferred" }, timeout: 60000 } });
        } catch { return false; }
    }
}
const brain = new InfinityBrain();
                                                                                                                                       
