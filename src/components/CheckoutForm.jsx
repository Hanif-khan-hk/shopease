import { useRef, useState } from 'react';
import { validateCheckout } from '../utils/validation';

const EMPTY = { name: '', email: '', address: '' };

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', placeholder: 'Jane Doe' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'jane@example.com' },
  { name: 'address', label: 'Shipping address', type: 'textarea', autoComplete: 'street-address', placeholder: '221B Baker Street, London NW1 6XE' },
];

/** Controlled checkout form. Validates on blur and on submit; calls `onSubmit(values)` when valid. */
export default function CheckoutForm({ onSubmit, submitting = false }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const refs = useRef({});

  const errors = validateCheckout(values);
  const visibleError = (field) => (touched[field] ? errors[field] : undefined);

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const handleBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, address: true });
    const firstInvalid = FIELDS.find((f) => errors[f.name]);
    if (firstInvalid) {
      refs.current[firstInvalid.name]?.focus();
      return;
    }
    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      address: values.address.trim(),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2 className="form__title">Shipping details</h2>

      {FIELDS.map((f) => {
        const error = visibleError(f.name);
        const id = `checkout-${f.name}`;
        const common = {
          id,
          name: f.name,
          value: values[f.name],
          onChange: handleChange,
          onBlur: handleBlur,
          placeholder: f.placeholder,
          autoComplete: f.autoComplete,
          required: true,
          disabled: submitting,
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? `${id}-error` : undefined,
          className: `input${error ? ' input--error' : ''}`,
          ref: (el) => {
            refs.current[f.name] = el;
          },
        };
        return (
          <div className="form__field" key={f.name}>
            <label htmlFor={id} className="form__label">
              {f.label} <span className="form__required" aria-hidden="true">*</span>
            </label>
            {f.type === 'textarea' ? <textarea rows={3} {...common} /> : <input type={f.type} {...common} />}
            {error && (
              <p id={`${id}-error`} className="field-error" role="alert">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <button type="submit" className="btn btn--primary btn--block btn--lg" disabled={submitting}>
        {submitting ? (
          <>
            <span className="spinner" aria-hidden="true" /> Placing order…
          </>
        ) : (
          'Place order'
        )}
      </button>
      <p className="form__note">This is a demo store — no payment is taken.</p>
    </form>
  );
}
