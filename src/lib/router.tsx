import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

const read = () => {
  const h = window.location.hash.replace(/^#/, "");
  const p = (h || "/").split("?")[0];
  return p.startsWith("/") ? p : "/" + p;
};

export function usePath() {
  const [path, setPath] = useState(read);
  useEffect(() => {
    const on = () => setPath(read());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return path;
}

export function go(to: string) {
  window.location.hash = to;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  children?: ReactNode;
};

export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a href={"#" + to} {...rest}>
      {children}
    </a>
  );
}
