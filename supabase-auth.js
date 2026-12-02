(() => {
  function startAuth() {
    if (!window.supabase || !window.HB_SUPABASE_URL || !window.HB_SUPABASE_KEY) {
      console.error('Supabase is not configured. Check supabase-config.js and the Supabase SDK.');
      return;
    }

    const client = window.supabase.createClient(window.HB_SUPABASE_URL, window.HB_SUPABASE_KEY);
    window.HB_SUPABASE = client;

    const styles = document.createElement('style');
    styles.textContent = `
      #hb-account-btn{border:1px solid #245c49;background:#245c49;color:#fff;padding:9px 15px;border-radius:22px;cursor:pointer;font-weight:700;white-space:nowrap}
      #hb-account-wrap{position:relative;display:inline-flex;align-items:center}
      #hb-account-menu{display:none;position:absolute;right:0;top:calc(100% + 9px);z-index:100001;min-width:205px;background:#fffdf7;color:#193d32;border:1px solid #d8e2d5;border-radius:12px;padding:10px;box-shadow:0 12px 35px #10251d30}
      #hb-account-menu.open{display:grid;gap:7px}
      #hb-account-menu button{border:0;background:#edf4e9;color:#214c37;border-radius:8px;padding:10px;text-align:left;cursor:pointer;font-weight:700}
      #hb-account-menu .hb-account-email{font-size:12px;color:#617267;padding:5px 7px;overflow-wrap:anywhere}
      #hb-auth-overlay{position:fixed;inset:0;z-index:99999;background:rgba(10,25,20,.72);display:none;align-items:center;justify-content:center;padding:18px}
      #hb-auth-panel{background:#fffdf7;color:#193d32;width:min(420px,100%);padding:26px;border-radius:20px;box-shadow:0 18px 60px rgba(0,0,0,.3);position:relative}
      #hb-auth-panel h2{margin:0 0 8px}#hb-auth-panel p{color:#52675e}
      #hb-auth-panel input{box-sizing:border-box;width:100%;padding:12px;margin:7px 0 12px;border:1px solid #b9c9bd;border-radius:9px;font-size:15px}
      #hb-auth-panel button{padding:11px 15px;border:0;border-radius:9px;cursor:pointer;font-weight:700}
      #hb-auth-submit{background:#245c49;color:white;width:100%}#hb-auth-switch,#hb-auth-forgot{background:transparent;color:#245c49;margin-top:10px}
      #hb-auth-close{position:absolute;right:15px;top:12px;background:transparent;color:#193d32;font-size:22px}
      #hb-auth-message{min-height:22px;font-size:14px;overflow-wrap:anywhere}
      #view-admin .hb-admin-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:18px 0}
      #view-admin .hb-admin-stat{background:#fffdf7;border:1px solid #ded6c9;padding:18px;border-radius:10px}
      #view-admin .hb-admin-stat strong{display:block;font-size:28px;color:#245c49}
      #view-admin .hb-admin-table-wrap{overflow-x:auto;background:#fffdf7;border:1px solid #ded6c9;border-radius:10px}
      #view-admin table{width:100%;border-collapse:collapse;min-width:620px}#view-admin th,#view-admin td{padding:12px 14px;border-bottom:1px solid #e6e0d6;text-align:left;font-size:13px}
      #view-admin th{background:#edf3e8;color:#254a36}#view-admin .hb-admin-note{font-size:13px;color:#66756b}
      @media(max-width:600px){#view-admin .hb-admin-stats{grid-template-columns:1fr}}
    `;
    document.head.appendChild(styles);

    const topActions = document.querySelector('.top-actions');
    if (!topActions) return;
    const accountWrap = document.createElement('div');
    accountWrap.id = 'hb-account-wrap';
    accountWrap.innerHTML = `<button id="hb-account-btn" type="button">Log In</button><div id="hb-account-menu" role="menu"><div class="hb-account-email" id="hb-account-email"></div><button type="button" id="hb-account-dashboard">My dashboard</button><button type="button" id="hb-account-admin" hidden>Admin dashboard</button><button type="button" id="hb-account-logout">Log out</button></div>`;
    topActions.appendChild(accountWrap);

    const overlay = document.createElement('div');
    overlay.id = 'hb-auth-overlay';
    overlay.innerHTML = `
      <section id="hb-auth-panel" role="dialog" aria-modal="true" aria-labelledby="hb-auth-title">
        <button id="hb-auth-close" type="button" aria-label="Close">&times;</button>
        <h2 id="hb-auth-title">Welcome to HinduKush BioSphere</h2>
        <p id="hb-auth-description">Log in to your account or create a new one.</p>
        <form id="hb-auth-form">
          <div id="hb-auth-email-row"><label for="hb-auth-email">Email address</label><input id="hb-auth-email" type="email" autocomplete="email" required></div>
          <label for="hb-auth-password" id="hb-auth-password-label">Password</label>
          <input id="hb-auth-password" type="password" autocomplete="current-password" minlength="6" required>
          <button id="hb-auth-submit" type="submit">Log In</button>
        </form>
        <button id="hb-auth-forgot" type="button">Forgot password?</button>
        <button id="hb-auth-switch" type="button">New here? Create an account</button>
        <p id="hb-auth-message" role="status" aria-live="polite"></p>
      </section>`;
    document.body.appendChild(overlay);

    const $ = (selector) => overlay.querySelector(selector);
    const form = $('#hb-auth-form'), emailInput = $('#hb-auth-email'), passwordInput = $('#hb-auth-password');
    const submitButton = $('#hb-auth-submit'), switchButton = $('#hb-auth-switch'), forgotButton = $('#hb-auth-forgot');
    const message = $('#hb-auth-message'), menu = document.getElementById('hb-account-menu');
    let mode = 'login', currentUser = null, isAdmin = false;

    function showMessage(text, error = false) { message.textContent = text; message.style.color = error ? '#a12b2b' : '#245c49'; }
    function openModal() { overlay.style.display = 'flex'; showMessage(''); }
    function closeModal() { overlay.style.display = 'none'; }
    function setMode(next) {
      mode = next;
      const isLogin = mode === 'login', isSignup = mode === 'signup', isReset = mode === 'reset';
      $('#hb-auth-title').textContent = isLogin ? 'Welcome back' : isSignup ? 'Create your account' : 'Choose a new password';
      $('#hb-auth-description').textContent = isLogin ? 'Log in to access your account.' : isSignup ? 'Create an account to use your biodiversity workspace.' : 'Enter a new password for your account.';
      $('#hb-auth-email-row').style.display = isReset ? 'none' : '';
      emailInput.required = !isReset;
      $('#hb-auth-password-label').textContent = isReset ? 'New password' : 'Password';
      passwordInput.autocomplete = isLogin ? 'current-password' : 'new-password';
      passwordInput.value = '';
      submitButton.textContent = isLogin ? 'Log In' : isSignup ? 'Sign Up' : 'Update password';
      forgotButton.style.display = isLogin ? '' : 'none';
      switchButton.style.display = isReset ? 'none' : '';
      switchButton.textContent = isLogin ? 'New here? Create an account' : 'Already have an account? Log in';
      showMessage('');
    }
    async function checkAdmin(user, accessToken) {
      isAdmin = false;
      const adminButton = document.getElementById('hb-account-admin');
      const sideLink = document.getElementById('hb-admin-nav');
      if (!user) { adminButton.hidden = true; if (sideLink) sideLink.hidden = true; return; }
      try {
        if (!accessToken) return;
        const response = await fetch('/api/admin-users', { headers: { Authorization: `Bearer ${accessToken}` } });
        if (response.ok) {
          const result = await response.json();
          isAdmin = result.isAdmin === true;
        }
      } catch (error) { console.warn('Admin status could not be checked:', error.message); }
      adminButton.hidden = !isAdmin;
      if (sideLink) sideLink.hidden = !isAdmin;
    }
    function updateAccount(user, session) {
      currentUser = user || null;
      const button = document.getElementById('hb-account-btn');
      button.textContent = currentUser ? 'My Account â–¾' : 'Log In';
      button.title = currentUser ? currentUser.email : 'Log in or sign up';
      document.getElementById('hb-account-email').textContent = currentUser?.email || '';
      menu.classList.remove('open');
      checkAdmin(currentUser, session?.access_token);
    }

    document.getElementById('hb-account-btn').addEventListener('click', () => {
      if (!currentUser) { setMode('login'); openModal(); return; }
      menu.classList.toggle('open');
    });
    document.getElementById('hb-account-logout').addEventListener('click', async () => {
      const button = document.getElementById('hb-account-logout'); button.disabled = true;
      const { error } = await client.auth.signOut(); button.disabled = false;
      if (error) window.alert(error.message); else { menu.classList.remove('open'); window.location.reload(); }
    });
    document.getElementById('hb-account-dashboard').addEventListener('click', () => { menu.classList.remove('open'); if (typeof window.hbNavigate === 'function') window.hbNavigate('home'); });
    document.getElementById('hb-account-admin').addEventListener('click', () => { menu.classList.remove('open'); if (typeof window.hbNavigate === 'function') window.hbNavigate('admin'); });
    document.addEventListener('click', event => { if (!accountWrap.contains(event.target)) menu.classList.remove('open'); });
    $('#hb-auth-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', event => { if (event.target === overlay) closeModal(); });
    switchButton.addEventListener('click', () => setMode(mode === 'login' ? 'signup' : 'login'));
    forgotButton.addEventListener('click', async () => {
      const email = emailInput.value.trim();
      if (!email) { showMessage('Enter your email address first.', true); emailInput.focus(); return; }
      forgotButton.disabled = true; showMessage('Sending password reset email...');
      try {
        const redirectTo = `${window.location.origin}${window.location.pathname}?auth=reset`;
        const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) throw error;
        showMessage('If an account exists for that email, a reset link has been sent. Check your inbox.');
      } catch (error) { showMessage(error.message || 'Could not send reset email.', true); }
      finally { forgotButton.disabled = false; }
    });

    form.addEventListener('submit', async event => {
      event.preventDefault(); submitButton.disabled = true;
      const email = emailInput.value.trim(), password = passwordInput.value;
      showMessage(mode === 'login' ? 'Logging in...' : mode === 'signup' ? 'Creating your account...' : 'Updating password...');
      try {
        if (mode === 'login') {
          const { error } = await client.auth.signInWithPassword({ email, password }); if (error) throw error;
          closeModal();
        } else if (mode === 'signup') {
          const { data, error } = await client.auth.signUp({ email, password }); if (error) throw error;
          if (data.session) closeModal(); else showMessage('Account created. Check your email for a confirmation link.');
        } else {
          const { error } = await client.auth.updateUser({ password }); if (error) throw error;
          showMessage('Password updated. You are now signed in.');
          setTimeout(() => closeModal(), 900);
        }
      } catch (error) { showMessage(error.message || 'Something went wrong. Please try again.', true); }
      finally { submitButton.disabled = false; }
    });

    async function loadAdminDashboard() {
      const target = document.getElementById('hb-admin-content');
      if (!target) return;
      target.innerHTML = '<p>Loading secure user overview...</p>';
      const { data, error } = await client.auth.getSession();
      if (error || !data.session) { target.textContent = 'Please log in with an administrator account.'; return; }
      try {
        const response = await fetch('/api/admin-users', { headers: { Authorization: `Bearer ${data.session.access_token}` } });
        const result = await response.json();
        if (!response.ok || !result.isAdmin) throw new Error(result.error || 'Administrator access is required.');
        const rows = result.users.map(user => `<tr><td>${escapeHtml(user.email || 'No email')}</td><td>${escapeHtml(new Date(user.created_at).toLocaleDateString())}</td><td>${user.email_confirmed_at ? 'Confirmed' : 'Pending'}</td><td>${user.last_sign_in_at ? escapeHtml(new Date(user.last_sign_in_at).toLocaleDateString()) : 'Not yet'}</td></tr>`).join('');
        target.innerHTML = `<div class="hb-admin-stats"><div class="hb-admin-stat"><span>Total registered users</span><strong>${result.totalUsers}</strong></div><div class="hb-admin-stat"><span>Confirmed emails</span><strong>${result.confirmedUsers}</strong></div><div class="hb-admin-stat"><span>Administrator accounts</span><strong>${result.adminCount}</strong></div></div><div class="hb-admin-table-wrap"><table><thead><tr><th>Email</th><th>Joined</th><th>Email status</th><th>Last sign-in</th></tr></thead><tbody>${rows || '<tr><td colspan="4">No registered users found.</td></tr>'}</tbody></table></div><p class="hb-admin-note">This is a read-only account overview. Passwords are never visible here. User data is returned only after server-side administrator verification.</p>`;
      } catch (error) { target.textContent = error.message || 'Could not load the admin dashboard.'; }
    }
    function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
    window.hbLoadAdminDashboard = loadAdminDashboard;

    client.auth.onAuthStateChange((event, session) => {
      updateAccount(session?.user || null, session);
      if (event === 'PASSWORD_RECOVERY') { setMode('reset'); openModal(); }
    });
    client.auth.getSession().then(({ data, error }) => {
      if (error) { console.error('Could not check login status:', error.message); return; }
      updateAccount(data.session?.user || null, data.session);
      const params = new URLSearchParams(window.location.search);
      if (params.get('auth') === 'reset' || window.location.hash.includes('type=recovery')) { setMode('reset'); openModal(); }
    });
    document.addEventListener('hb:viewchange', event => { if (event.detail?.view === 'admin') loadAdminDashboard(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startAuth); else startAuth();
})();

