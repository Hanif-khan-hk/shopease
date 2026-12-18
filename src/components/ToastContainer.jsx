import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TOAST_DURATION_MS, useToast } from '../context/ToastContext';
import { sized } from '../utils/image';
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
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {t.image ? (
                <img className="toast__thumb" src={sized(t.image, 120, 120)} alt="" />
              ) : (
                <span className="toast__icon">{t.type === 'success' ? <CheckIcon size={16} /> : <InfoIcon size={16} />}</span>
              )}
              <div className="toast__content">
                {t.title && (
                  <p className="toast__title">
                    {t.image && t.type === 'success' && <CheckIcon size={14} />}
                    {t.title}
                  </p>
                )}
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
