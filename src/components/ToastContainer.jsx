import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TOAST_DURATION_MS, useToast } from '../context/ToastContext';
import { CheckIcon, CloseIcon, InfoIcon } from './Icons';

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    <div className="toasts" role="region" aria-label="Notifications">
      <ol className="toasts__list" aria-live="polite">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.li
              key={t.id}
              layout
              className={`toast toast--${t.type}`}
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.95, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            >
              <span className="toast__icon">{t.type === 'success' ? <CheckIcon size={16} /> : <InfoIcon size={16} />}</span>
              <div className="toast__content">
                {t.title && <p className="toast__title">{t.title}</p>}
                <p className="toast__message">{t.message}</p>
              </div>
              {t.action && (
                <Link to={t.action.to} className="toast__action" onClick={() => dismissToast(t.id)}>
                  {t.action.label}
                </Link>
              )}
              <button type="button" className="toast__close" onClick={() => dismissToast(t.id)} aria-label="Dismiss notification">
                <CloseIcon size={14} />
              </button>
              <span className="toast__progress" style={{ animationDuration: `${TOAST_DURATION_MS}ms` }} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}
