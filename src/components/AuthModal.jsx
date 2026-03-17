import { useEffect, useState } from 'react';
import styles from './AuthModal.module.css';

const AuthModal = ({ mode, onClose, onModeChange }) => {
  const isOpen = mode === 'login' || mode === 'signup';
  const [showGoogleAlert, setShowGoogleAlert] = useState(false);
  const [showSubmitAlert, setShowSubmitAlert] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!showGoogleAlert) {
      return;
    }

    const timer = window.setTimeout(() => {
      setShowGoogleAlert(false);
    }, 2600);

    return () => {
      window.clearTimeout(timer);
    };
  }, [showGoogleAlert]);

  useEffect(() => {
    if (!showSubmitAlert) {
      return;
    }

    const timer = window.setTimeout(() => {
      setShowSubmitAlert(false);
    }, 2800);

    return () => {
      window.clearTimeout(timer);
    };
  }, [showSubmitAlert]);

  if (!isOpen) {
    return null;
  }

  const title = mode === 'login' ? 'Welcome back' : 'Create your account';
  const subtitle =
    mode === 'login'
      ? 'Log in to continue your AI video editing flow.'
      : 'Start building polished videos in minutes.';

  const googleIcon = (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.googleIcon}>
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.4c-.24 1.26-.96 2.32-2.04 3.03l3.3 2.55c1.92-1.77 3.03-4.38 3.03-7.47 0-.72-.06-1.41-.21-2.07H12z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.95-.9 6.6-2.43l-3.3-2.55c-.9.6-2.04.96-3.3.96-2.55 0-4.74-1.71-5.52-4.02l-3.39 2.61C4.77 19.92 8.13 22 12 22z"
      />
      <path
        fill="#4A90E2"
        d="M6.48 13.95A5.89 5.89 0 016.15 12c0-.69.12-1.35.33-1.95L3.09 7.44A9.86 9.86 0 002.06 12c0 1.59.39 3.09 1.03 4.56l3.39-2.61z"
      />
      <path
        fill="#FBBC05"
        d="M12 6.03c1.47 0 2.76.51 3.78 1.5l2.82-2.82C16.95 3.18 14.7 2 12 2 8.13 2 4.77 4.08 3.09 7.44l3.39 2.61C7.26 7.74 9.45 6.03 12 6.03z"
      />
    </svg>
  );

  const handleGoogleClick = () => {
    setShowGoogleAlert(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const validateForm = () => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === 'signup' && formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter a valid full name.';
    }

    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (formData.password.trim().length < 6) {
      nextErrors.password = 'Password should be at least 6 characters.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setShowSubmitAlert(true);
  };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

      <section className={styles.modal}>
        {showGoogleAlert ? (
          <div className={styles.googleAlert} role="status" aria-live="polite">
            <div className={styles.alertIcon}>i</div>
            <div>
              <p className={styles.alertTitle}>Google Sign-In</p>
              <p className={styles.alertText}>Function will work soon. Integration in progress.</p>
            </div>
          </div>
        ) : null}

        {showSubmitAlert ? (
          <div className={styles.submitAlert} role="status" aria-live="polite">
            <div className={styles.alertIconSuccess}>✓</div>
            <div>
              <p className={styles.alertTitle}>Looks great</p>
              <p className={styles.alertText}>Auth function will be implemented soon.</p>
            </div>
          </div>
        ) : null}

        <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close">
          x
        </button>

        <h2 id="auth-modal-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.subtitle}>{subtitle}</p>

        <button type="button" className={styles.googleBtn} onClick={handleGoogleClick}>
          Continue with Google
          {googleIcon}
        </button>

        <div className={styles.divider}>or continue with email</div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {mode === 'signup' ? (
            <label className={styles.fieldLabel}>
              Full name
              <input
                className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
                type="text"
                placeholder="Your name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
              />
              {errors.fullName ? <span className={styles.fieldError}>{errors.fullName}</span> : null}
            </label>
          ) : null}

          <label className={styles.fieldLabel}>
            Email
            <input
              className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
              type="email"
              placeholder="you@example.com"
              name="email"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? <span className={styles.fieldError}>{errors.email}</span> : null}
          </label>

          <label className={styles.fieldLabel}>
            Password
            <input
              className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
              type="password"
              placeholder="Enter password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
            />
            {errors.password ? <span className={styles.fieldError}>{errors.password}</span> : null}
          </label>

          <button type="submit" className={styles.submitBtn}>
            {mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <p className={styles.switchText}>
          {mode === 'login' ? 'Need an account?' : 'Already have an account?'}{' '}
          <button
            type="button"
            className={styles.switchBtn}
            onClick={() => onModeChange(mode === 'login' ? 'signup' : 'login')}
          >
            {mode === 'login' ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </section>
    </div>
  );
};

export default AuthModal;
