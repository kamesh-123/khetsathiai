const authDialog = document.querySelector('#authDialog');
const authForm = document.querySelector('#authForm');
const authMessage = document.querySelector('#authMessage');
const authSubmit = document.querySelector('#authSubmit');
let authClient = null;
let authMode = 'login';
let lastAuthTrigger = null;

function setAuthMessage(message, isError = false) {
    authMessage.textContent = message;
    authMessage.classList.toggle('error', isError);
}

function setAuthMode(mode) {
    authMode = mode;
    const signingUp = mode === 'signup';
    document.querySelector('#authTitle').textContent = signingUp ? 'Create your account' : 'Log in';
    document.querySelector('#authDescription').textContent = signingUp
        ? 'Create an account with your email and a password.'
        : 'Access your account with your email and password.';
    document.querySelector('#authNameField').hidden = !signingUp;
    document.querySelector('#authName').required = signingUp;
    document.querySelector('#authPassword').autocomplete = signingUp ? 'new-password' : 'current-password';
    document.querySelector('#authPasswordHint').hidden = !signingUp;
    document.querySelector('#authSubmit').textContent = signingUp ? 'Create account' : 'Log in';
    document.querySelectorAll('[data-auth-mode]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.authMode === mode));
    });
    setAuthMessage('');
}

function renderAuthUser(user) {
    const signedIn = Boolean(user);
    document.querySelector('#signedOutAccount').hidden = signedIn;
    document.querySelector('#signedInAccount').hidden = !signedIn;
    if (!signedIn) return;

    const email = user.email || 'Signed in';
    const name = user.user_metadata && user.user_metadata.full_name;
    document.querySelector('#authEmail').textContent = email;
    document.querySelector('#authEmail').title = email;
    document.querySelector('#authAvatar').textContent = (name || email).trim().charAt(0).toUpperCase();
}

function openAuthDialog(mode, trigger) {
    lastAuthTrigger = trigger;
    setAuthMode(mode);
    authForm.reset();
    authDialog.showModal();
}

document.querySelector('#openSignup').addEventListener('click', (event) => openAuthDialog('signup', event.currentTarget));
document.querySelector('#openLogin').addEventListener('click', (event) => openAuthDialog('login', event.currentTarget));
document.querySelector('#closeAuthDialog').addEventListener('click', () => authDialog.close());
document.querySelectorAll('[data-auth-mode]').forEach((button) => {
    button.addEventListener('click', () => setAuthMode(button.dataset.authMode));
});
authDialog.addEventListener('close', () => {
    if (lastAuthTrigger && lastAuthTrigger.isConnected) lastAuthTrigger.focus();
});

document.querySelector('#signOutButton').addEventListener('click', async() => {
    if (!authClient) return;
    const { error } = await authClient.auth.signOut();
    if (error) {
        document.querySelector('#authAvailability').textContent = `Could not sign out: ${error.message}`;
    }
});

authForm.addEventListener('submit', async(event) => {
    event.preventDefault();
    if (!authClient) {
        setAuthMessage('Account service is not configured. Ask the site administrator to finish Supabase setup.', true);
        return;
    }

    authSubmit.disabled = true;
    setAuthMessage(authMode === 'signup' ? 'Creating your account…' : 'Logging in…');
    const email = document.querySelector('#authFormEmail').value.trim();
    const password = document.querySelector('#authPassword').value;
    try {
        if (authMode === 'signup') {
            const fullName = document.querySelector('#authName').value.trim();
            const { data, error } = await authClient.auth.signUp({
                email,
                password,
                options: { data: { full_name: fullName } }
            });
            if (error) throw error;
            if (data.session) {
                authDialog.close();
            } else if (data.user) {
                setAuthMessage('Account created. Check your email to confirm your address before logging in.');
            } else {
                setAuthMessage('Supabase did not return an account. Please try again or contact the site administrator.', true);
            }
        } else {
            const { error } = await authClient.auth.signInWithPassword({ email, password });
            if (error) throw error;
            authDialog.close();
        }
    } catch (error) {
        setAuthMessage(error.message || 'Authentication failed. Please try again.', true);
    } finally {
        authSubmit.disabled = false;
    }
});

async function initializeAuth() {
    const availability = document.querySelector('#authAvailability');
    availability.textContent = 'Checking account setup…';
    try {
        const response = await fetch('/api/auth-config', { headers: { accept: 'application/json' } });
        if (!response.ok) throw new Error(`Account setup request failed (${response.status}).`);
        const config = await response.json();
        if (!config.url || !config.anonKey) {
            availability.textContent = 'Accounts are not configured yet. Saved app data stays on this device.';
            return;
        }
        if (!window.supabase || typeof window.supabase.createClient !== 'function') {
            throw new Error('Supabase client could not be loaded. Check the network and reload.');
        }

        authClient = window.supabase.createClient(config.url, config.anonKey);
        const { data, error } = await authClient.auth.getSession();
        if (error) throw error;
        renderAuthUser(data.session ? data.session.user : null);
        availability.textContent = 'Saved app data stays on this device.';
        authClient.auth.onAuthStateChange((_event, session) => renderAuthUser(session ? session.user : null));
    } catch (error) {
        availability.textContent = `Account service unavailable: ${error.message}`;
    }
}

initializeAuth();
