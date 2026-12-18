import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, User, LogOut, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserProfileMenuProps {
  user?: {
    initials: string;
    name: string;
    empId?: string;
    email?: string;
  };
  className?: string;
}

export function UserProfileMenu({
  user = {
    initials: "AR",
    name: "Ayush",
    empId: "EMP001",
    email: "ayush@dcbank.com",
  },
  className,
}: UserProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    setIsOpen(false);
    navigate({ to: "/login", search: { variant: "A" } as any });
  };

  return (
    <div className={cn("relative inline-block text-left", className)} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex h-10 cursor-pointer items-center gap-2 rounded-full border py-1 pr-3 pl-1 transition-colors",
          isOpen ? "border-brand bg-card" : "border-border bg-card hover:border-ink/40",
        )}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="User account menu"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-brand text-[12px] font-bold text-lime-300">
          {user.initials}
        </span>
        <span className="hidden text-[13.5px] font-bold whitespace-nowrap text-ink sm:inline">{user.name}</span>
        <ChevronDown
          className={cn("size-4 text-secondary-foreground transition-transform duration-200", isOpen && "rotate-180")}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 z-50 mt-3 w-[260px] origin-top-right overflow-hidden rounded-[14px] border border-border bg-card shadow-float animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center gap-3 border-b border-border bg-brand-50 p-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-[16px] font-bold text-lime-300">
              {user.initials}
            </span>
            <div className="min-w-0 flex-1">
              <h4 className="truncate text-[15px] leading-tight font-semibold text-ink">{user.name}</h4>
              <p className="mt-0.5 text-[11.5px] font-semibold tracking-wider text-lime-500">
                {user.empId || "EMP001"}
              </p>
              <p className="mt-0.5 truncate text-[11.5px] text-secondary-foreground">{user.email || "ayush@dcbank.com"}</p>
            </div>
          </div>

          <div className="space-y-1 p-2">
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-semibold text-ink transition-colors hover:bg-surface"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-muted">
                <User className="size-4" />
              </span>
              <span>My Profile</span>
            </Link>
            <Link
              to={"/admin" as any}
              onClick={() => setIsOpen(false)}
              className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-semibold text-ink transition-colors hover:bg-surface"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-muted">
                <ShieldCheck className="size-4" />
              </span>
              <span>Admin Portal</span>
            </Link>
            <button
              onClick={() => {
                setIsOpen(false);
                setIsLogoutModalOpen(true);
              }}
              className="group flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-semibold text-destructive transition-colors hover:bg-danger-bg"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-danger-bg">
                <LogOut className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}

      {isLogoutModalOpen && (
        <LogoutConfirmationModal onClose={() => setIsLogoutModalOpen(false)} onConfirm={handleLogout} />
      )}
    </div>
  );
}

export function LogoutConfirmationModal({
  onClose,
  onConfirm,
}: {
  onClose: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  // Portal to <body>: the sticky top bar uses backdrop-blur, which would
  // otherwise trap this fixed overlay inside the header.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-[400px] rounded-[18px] bg-card p-7 shadow-float animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-surface text-secondary-foreground transition-colors hover:bg-muted hover:text-ink"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        <div className="flex size-14 items-center justify-center rounded-2xl bg-danger-bg">
          <LogOut className="size-6 text-destructive" />
        </div>

        <h3 id="logout-title" className="mt-5 font-display text-[24px] leading-[1.05] text-ink">
          Are you sure you want to log out?
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-secondary-foreground">
          You will be signed out from your Travgenie account.
        </p>

        <div className="mt-7 flex items-center gap-2.5">
          <button
            onClick={onClose}
            className="h-11 flex-1 cursor-pointer rounded-full border border-border px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-surface"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="h-11 flex-1 cursor-pointer rounded-full bg-brand px-4 text-[14px] font-semibold text-white transition-colors hover:bg-brand-2"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
