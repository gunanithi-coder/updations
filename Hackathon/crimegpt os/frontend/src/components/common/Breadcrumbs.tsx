import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

export const Breadcrumbs: React.FC = () => {
  const location = useLocation();

  const getBreadcrumbs = () => {
    const pathnames = location.pathname.split("/").filter((x) => x);
    if (pathnames.length === 0) return [{ name: "Dashboard", path: ROUTES.DASHBOARD }];

    const breadcrumbs = [{ name: "Home", path: ROUTES.DASHBOARD }];
    let currentPath = "";

    pathnames.forEach((name) => {
      currentPath += `/${name}`;
      const displayName = name
        .replace(/-/g, " ")
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      breadcrumbs.push({ name: displayName, path: currentPath });
    });

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div style={breadcrumbContainerStyle}>
      {breadcrumbs.map((crumb, idx) => (
        <React.Fragment key={crumb.path}>
          {idx > 0 && <span style={breadcrumbSeparatorStyle}>/</span>}
          <Link
            to={crumb.path}
            style={{
              ...breadcrumbLinkStyle,
              color: idx === breadcrumbs.length - 1 ? "var(--text-primary)" : "#64748B",
              fontWeight: idx === breadcrumbs.length - 1 ? "500" : "400",
            }}
          >
            {crumb.name}
          </Link>
        </React.Fragment>
      ))}
    </div>
  );
};

const breadcrumbContainerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "11px",
  marginBottom: "8px",
};

const breadcrumbSeparatorStyle: React.CSSProperties = {
  color: "#475569",
};

const breadcrumbLinkStyle: React.CSSProperties = {
  textDecoration: "none",
};

export default Breadcrumbs;
