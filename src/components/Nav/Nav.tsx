import { NavLink } from "react-router";
import { cn } from "@/lib/cn";

interface NavProps {
  className?: string;
}

export function Nav({ className }: NavProps) {
  return (
    <nav
      className={cn(
        "flex items-center justify-between px-xl py-lg sticky top-0 z-10",
        "bg-bg-base/85 backdrop-blur-sm border-b border-border",
        className,
      )}
    >
      <NavLink to="/" className="font-sans text-sm text-fg-base">
        pablo.studio
      </NavLink>
      <div className="flex gap-xl">
        <NavLink
          to="/"
          className={({ isActive }) =>
            cn(
              "font-sans text-sm transition-colors",
              isActive ? "text-fg-base" : "text-fg-muted hover:text-fg-base",
            )
          }
          end
        >
          Home
        </NavLink>
        <NavLink
          to="https://drive.google.com/file/d/1EPzI17K9SpZATgPtq56Y4ieRtv04XWDA/view?usp=sharing"
          target="_blank"
          className={({ isActive }) =>
            cn(
              "font-sans text-sm transition-colors",
              isActive ? "text-fg-base" : "text-fg-muted hover:text-fg-base",
            )
          }
        >
          Résumé
        </NavLink>
      </div>
    </nav>
  );
}
