function Layout({ children }) {
  return (
    <div className="page">
      <div className="mobile">
        {children}
      </div>
    </div>
  );
}

export default Layout;