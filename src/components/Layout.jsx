import { Outlet, Link, useLocation } from "react-router-dom";

const headerStyle = {
  position: "fixed",
  top: 0,
  left: "96px",
  right: "110px",
  zIndex: 100,
  backgroundColor: "#e0e0e0",
};

const headerInnerStyle = {
  width: "100%",
  margin: "0 auto",
  padding: "14px 16px",
  minHeight: 60,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
};

const logoStyle = {
  display: "inline-block",
  fontWeight: 800,
  fontSize: 22,
  letterSpacing: 0.2,
  color: "#1f1f1f",
  textDecoration: "none",
};

const logoAccentStyle = { color: "#555555" };

const navStyle = {
  display: "flex",
  alignItems: "center",
  gap: 10,
};

const baseBtn = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  height: 38,
  padding: "0 14px",
  fontWeight: 600,
  fontSize: 14,
  borderRadius: 8,
  textDecoration: "none",
  border: "1px solid transparent",
  cursor: "pointer",
};

const primaryBtn = {
  ...baseBtn,
  backgroundColor: "#555555",
  color: "#ffffff",
  borderColor: "#555555",
};

const secondaryBtn = {
  ...baseBtn,
  backgroundColor: "#e0e0e0",
  color: "#333333",
  borderColor: "#cccccc",
};

const mainStyle = {
  width: "100%",
  margin: "0 auto",
  padding: "24px 16px",
  paddingTop: "50px",
};

const Layout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div>
      <header style={headerStyle}>
        <div style={headerInnerStyle}>
          <Link to="/" style={logoStyle}>
            Creator<span style={logoAccentStyle}>Verse</span>
          </Link>

          <nav style={navStyle} aria-label="Primary">
            <Link
              to="/"
              style={{
                ...secondaryBtn,
                opacity: isHome ? 0.9 : 1,
              }}
            >
              Show All Creators
            </Link>
            <Link to="/addCreator" style={primaryBtn}>
              + Add Creator
            </Link>
          </nav>
        </div>
      </header>

      <main style={mainStyle}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;