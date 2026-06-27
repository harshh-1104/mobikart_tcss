/* ============================================
   MobiKart — Frontend Demo Authentication
   Login page and registration modal interactions.
   No backend or real authentication is used.
   ============================================ */

(() => {
  'use strict';

  const USER_KEY = 'mobileStoreUser';
  const REGISTERED_PROFILE_KEY = 'mobileStoreRegisteredProfile';

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const registerModal = document.getElementById('register-modal');
  const registerDialog = document.getElementById('register-dialog');
  const openRegisterButton = document.getElementById('open-register-modal');
  const closeRegisterButton = document.getElementById('close-register-modal');
  const cancelRegisterButton = document.getElementById('cancel-register-modal');
  const registerBackdrop = document.getElementById('register-backdrop');
  const forgotPasswordButton = document.getElementById('forgot-password-btn');

  let lastFocusedElement = null;

  function getStoredValue(key) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  }

  function setStoredValue(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToast('Browser storage is unavailable.', 'error');
      return false;
    }
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('auth-toast-container');
    if (!container) return;

    const styles = {
      success: 'border-green-200 bg-green-50 text-green-800',
      error: 'border-red-200 bg-red-50 text-red-800',
      info: 'border-blue-200 bg-blue-50 text-blue-800',
    };

    const icons = {
      success: 'fa-circle-check',
      error: 'fa-circle-exclamation',
      info: 'fa-circle-info',
    };

    const toast = document.createElement('div');
    toast.className = `toast-enter pointer-events-auto flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg ${styles[type] || styles.info}`;
    toast.innerHTML = `
      <i class="fa-solid ${icons[type] || icons.info}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.remove('toast-enter');
      toast.classList.add('toast-exit');
      window.setTimeout(() => toast.remove(), 300);
    }, 2600);
  }

  function setFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(`${fieldId}-error`);

    if (field) {
      field.classList.toggle('border-red-500', Boolean(message));
      field.classList.toggle('focus:border-red-500', Boolean(message));
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    if (error) {
      error.textContent = message || '';
      error.classList.toggle('hidden', !message);
    }
  }

  function clearFormErrors(form) {
    form.querySelectorAll('[id$="-error"]').forEach((error) => {
      error.textContent = '';
      error.classList.add('hidden');
    });

    form.querySelectorAll('input').forEach((field) => {
      field.classList.remove('border-red-500', 'focus:border-red-500');
      field.removeAttribute('aria-invalid');
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidIndianPhone(value) {
    return /^[6-9]\d{9}$/.test(value);
  }

  function validateLogin() {
    const identifier = document.getElementById('login-identifier').value.trim();
    const password = document.getElementById('login-password').value;
    let isValid = true;

    clearFormErrors(loginForm);

    if (!identifier) {
      setFieldError('login-identifier', 'Enter your email address or mobile number.');
      isValid = false;
    } else if (!isValidEmail(identifier) && !isValidIndianPhone(identifier)) {
      setFieldError('login-identifier', 'Enter a valid email or 10-digit Indian mobile number.');
      isValid = false;
    }

    if (!password) {
      setFieldError('login-password', 'Enter your password.');
      isValid = false;
    } else if (password.length < 6) {
      setFieldError('login-password', 'Password must contain at least 6 characters.');
      isValid = false;
    }

    return { isValid, identifier };
  }

  function validateRegistration() {
    const name = document.getElementById('register-name').value.trim();
    const phone = document.getElementById('register-phone').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    const termsAccepted = document.getElementById('register-terms').checked;
    let isValid = true;

    clearFormErrors(registerForm);

    if (name.length < 2) {
      setFieldError('register-name', 'Enter your full name.');
      isValid = false;
    }

    if (!isValidIndianPhone(phone)) {
      setFieldError('register-phone', 'Enter a valid 10-digit Indian mobile number.');
      isValid = false;
    }

    if (!isValidEmail(email)) {
      setFieldError('register-email', 'Enter a valid email address.');
      isValid = false;
    }

    if (password.length < 6) {
      setFieldError('register-password', 'Password must contain at least 6 characters.');
      isValid = false;
    }

    if (!confirmPassword) {
      setFieldError('register-confirm-password', 'Confirm your password.');
      isValid = false;
    } else if (password !== confirmPassword) {
      setFieldError('register-confirm-password', 'Passwords do not match.');
      isValid = false;
    }

    const termsError = document.getElementById('register-terms-error');
    if (!termsAccepted) {
      termsError.textContent = 'Accept the terms to create your account.';
      termsError.classList.remove('hidden');
      isValid = false;
    } else {
      termsError.textContent = '';
      termsError.classList.add('hidden');
    }

    return {
      isValid,
      profile: { name, phone, email },
    };
  }

  function openRegisterModal() {
    lastFocusedElement = document.activeElement;
    registerModal.classList.remove('hidden');
    registerModal.classList.add('flex');
    registerModal.setAttribute('aria-hidden', 'false');
    registerDialog.classList.add('animate-modal-in');
    document.body.classList.add('overflow-hidden');

    const savedProfile = getStoredValue(REGISTERED_PROFILE_KEY);
    if (savedProfile) {
      document.getElementById('register-name').value = savedProfile.name || '';
      document.getElementById('register-phone').value = savedProfile.phone || '';
      document.getElementById('register-email').value = savedProfile.email || '';
    }

    window.setTimeout(() => document.getElementById('register-name')?.focus(), 50);
  }

  function closeRegisterModal() {
    registerModal.classList.add('hidden');
    registerModal.classList.remove('flex');
    registerModal.setAttribute('aria-hidden', 'true');
    registerDialog.classList.remove('animate-modal-in');
    document.body.classList.remove('overflow-hidden');
    clearFormErrors(registerForm);
    lastFocusedElement?.focus();
  }

  function trapModalFocus(event) {
    if (registerModal.classList.contains('hidden') || event.key !== 'Tab') return;

    const focusable = registerDialog.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), a[href], select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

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
  }

  function handleLogin(event) {
    event.preventDefault();
    const { isValid, identifier } = validateLogin();
    if (!isValid) return;

    const savedProfile = getStoredValue(REGISTERED_PROFILE_KEY);
    const isEmailLogin = identifier.includes('@');
    const displayName = savedProfile?.name || (isEmailLogin ? identifier.split('@')[0] : 'MobiKart User');

    const user = {
      name: displayName,
      email: isEmailLogin ? identifier : savedProfile?.email || '',
      phone: isEmailLogin ? savedProfile?.phone || '' : identifier,
      isLoggedIn: true,
      loggedInAt: new Date().toISOString(),
    };

    if (!setStoredValue(USER_KEY, user)) return;

    const button = document.getElementById('login-submit');
    const original = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="fa-solid fa-circle-check"></i><span>Login successful</span>';
    button.classList.add('bg-green-600');

    showToast('Login successful. Redirecting to the shop...', 'success');

    window.setTimeout(() => {
      button.innerHTML = original;
      button.classList.remove('bg-green-600');
      button.disabled = false;
      window.location.href = 'index.html';
    }, 1000);
  }

  function handleRegistration(event) {
    event.preventDefault();
    const { isValid, profile } = validateRegistration();
    if (!isValid) return;

    if (!setStoredValue(REGISTERED_PROFILE_KEY, profile)) return;
    setStoredValue(USER_KEY, {
      ...profile,
      isLoggedIn: true,
      registeredAt: new Date().toISOString(),
    });

    const submitButton = document.getElementById('register-submit');
    const original = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fa-solid fa-circle-check"></i> Account Created';
    submitButton.classList.add('bg-green-600');

    document.getElementById('login-identifier').value = profile.email;
    registerForm.reset();
    showToast('Account created successfully.', 'success');

    window.setTimeout(() => {
      submitButton.innerHTML = original;
      submitButton.classList.remove('bg-green-600');
      submitButton.disabled = false;
      closeRegisterModal();
    }, 900);
  }

  function initializePasswordToggles() {
    document.querySelectorAll('.password-toggle').forEach((button) => {
      button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.target);
        if (!input) return;

        const showingPassword = input.type === 'text';
        input.type = showingPassword ? 'password' : 'text';
        button.setAttribute('aria-label', showingPassword ? 'Show password' : 'Hide password');
        button.querySelector('i').className = showingPassword ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash';
      });
    });
  }

  function initializeInputCleanup() {
    document.querySelectorAll('input').forEach((input) => {
      input.addEventListener('input', () => {
        const error = document.getElementById(`${input.id}-error`);
        input.classList.remove('border-red-500', 'focus:border-red-500');
        input.removeAttribute('aria-invalid');
        if (error) {
          error.textContent = '';
          error.classList.add('hidden');
        }
      });
    });

    document.getElementById('register-phone')?.addEventListener('input', (event) => {
      event.target.value = event.target.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  function openRegisterFromUrl() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('register') === 'open') {
      openRegisterModal();
    }
  }

  openRegisterButton?.addEventListener('click', openRegisterModal);
  closeRegisterButton?.addEventListener('click', closeRegisterModal);
  cancelRegisterButton?.addEventListener('click', closeRegisterModal);
  registerBackdrop?.addEventListener('click', closeRegisterModal);
  loginForm?.addEventListener('submit', handleLogin);
  registerForm?.addEventListener('submit', handleRegistration);

  forgotPasswordButton?.addEventListener('click', () => {
    showToast('Password recovery is a frontend demo only.', 'info');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !registerModal.classList.contains('hidden')) {
      closeRegisterModal();
      return;
    }
    trapModalFocus(event);
  });

  initializePasswordToggles();
  initializeInputCleanup();
  openRegisterFromUrl();
})();
