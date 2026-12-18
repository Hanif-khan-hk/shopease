export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} ShopEase. A demo store built with React.</p>
        <p className="footer__muted">Free shipping on every order · 30-day returns</p>
      </div>
    </footer>
  );
}
