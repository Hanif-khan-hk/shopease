import { MinusIcon, PlusIcon } from './Icons';

/** − [n] + control. Clamps between `min` and `max`. */
export default function QuantityStepper({ value, onChange, min = 1, max = 99, size = 'md', label = 'Quantity' }) {
  const set = (n) => onChange(Math.max(min, Math.min(max, n)));

  return (
    <div className={`stepper stepper--${size}`} role="group" aria-label={label}>
      <button type="button" className="stepper__btn" onClick={() => set(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <MinusIcon size={16} />
      </button>
      <input
        className="stepper__value"
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        aria-label={label}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10);
          if (Number.isFinite(n)) set(n);
        }}
        onFocus={(e) => e.target.select()}
      />
      <button type="button" className="stepper__btn" onClick={() => set(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <PlusIcon size={16} />
      </button>
    </div>
  );
}
