import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import EmptyState from '../components/EmptyState';

export default function NotFound() {
  useDocumentTitle('Page not found');
  const { pathname } = useLocation();

  return (
    <PageTransition>
      <EmptyState
        code="404"
        title="Page not found"
        actions={
          <>
            <Link to="/" className="btn btn--primary">Back to shop</Link>
            <Link to="/cart" className="btn btn--ghost">View cart</Link>
          </>
        }
      >
        Sorry, there&apos;s nothing at <code>{pathname}</code>. Check the address or head back to the shop.
      </EmptyState>
    </PageTransition>
  );
}
