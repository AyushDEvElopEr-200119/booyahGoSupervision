import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  CircleCheckBig,
  Clock,
  Globe,
  Headphones,
  Info,
  KeyRound,
  Lock,
  Mail,
  Plane,
  ShieldCheck,
} from "lucide-react";
import dubaiSkyline from "@/assets/dubai-skyline.jpg";
import skyClouds from "@/assets/sky-clouds.jpg";
import { Logo } from "@/components/brand/Logo";
import { Button, TextInput } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

type Variant = "dubai" | "sky";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>) => ({
    variant: (search["variant"] === "dubai" ? "dubai" : "sky") as Variant,
  }),
  head: () => ({
    meta: [
      { title: "Sign in | TravGenie Corporate Travel" },
      {
        name: "description",
        content:
          "Sign in to TravGenie with your work email or employee number to book policy-compliant corporate flights and hotels.",
      },
      { property: "og:title", content: "Sign in | TravGenie Corporate Travel" },
      {
        property: "og:description",
        content:
          "Smarter business travel: corporate fares, policy checks and approvals in one place.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { variant } = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"email" | "employee">("email");
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [remember, setRemember] = useState(true);
  const [resendIn, setResendIn] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [ssoNote, setSsoNote] = useState<string | null>(null);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = window.setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [resendIn]);

  const sendOtp = () => {
    const ok =
      mode === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) : /^[A-Za-z0-9]{4,}$/.test(value);
    if (!ok) {
      setError(mode === "email" ? "Enter a valid email ID" : "Enter a valid employee number");
      return;
    }
    setError(null);
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
      setResendIn(30);
    }, 900);
  };

  const code = otp.join("");
  const verify = () => {
    if (code.length < 6) {
      setError("Enter all 6 digits of the code");
      return;
    }
    setError(null);
    setVerifying(true);
    window.setTimeout(() => navigate({ to: "/dashboard", search: { variant: "A" } }), 700);
  };

  const reset = () => {
    setOtpSent(false);
    setOtp(["", "", "", "", "", ""]);
    setError(null);
  };

  const step = otpSent ? 1 : 0;

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-canvas">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <header className="relative mx-auto flex w-full max-w-[1160px] shrink-0 items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Logo width={128} />
        <label className="relative flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-[13px] font-semibold transition-colors focus-within:outline-2 focus-within:outline-brand hover:border-brand-200">
          <Globe className="size-4 text-secondary-foreground" />
          <select aria-label="Language" className="cursor-pointer appearance-none bg-transparent pr-5 outline-none">
            <option>English</option>
            <option>العربية</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 size-3.5 text-secondary-foreground" />
        </label>
      </header>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-8">
        <div className="grid h-full max-h-[700px] w-full max-w-[1160px] overflow-hidden rounded-3xl border border-border bg-card shadow-float lg:grid-cols-[1.05fr_1fr]">
          <BrandPanel variant={variant} />

          {/* ------------------------------------------------------------- form */}
          <main className="flex min-h-0 flex-col justify-center overflow-y-auto px-6 py-6 sm:px-12 [@media(max-height:640px)]:py-4">
            <div className="mx-auto w-full max-w-[400px]">
              {/* progress */}
              <ol className="flex items-center" aria-label="Sign-in progress">
                {["Identify", "Verify", "Travel"].map((s, i) => (
                  <li
                    key={s}
                    aria-current={i === step ? "step" : undefined}
                    className={cn("flex items-center", i < 2 && "flex-1")}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          "flex size-7 items-center justify-center rounded-full border-2 text-[12px] font-bold transition-colors duration-300",
                          i < step && "border-lime-500 bg-lime-500 text-white",
                          i === step && "border-brand bg-brand text-lime-300",
                          i > step && "border-border bg-card text-muted-foreground",
                        )}
                      >
                        {i < step ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                      </span>
                      <span
                        className={cn(
                          "text-[12.5px] font-semibold",
                          i <= step ? "text-ink" : "text-muted-foreground",
                        )}
                      >
                        {s}
                      </span>
                    </span>
                    {i < 2 ? (
                      <span
                        className={cn(
                          "mx-3 h-[2px] flex-1 rounded-full transition-colors duration-300",
                          i < step ? "bg-lime-500" : "bg-border",
                        )}
                      />
                    ) : null}
                  </li>
                ))}
              </ol>

              <h1 className="mt-6 font-display text-[26px] leading-tight text-ink [@media(max-height:700px)]:mt-4">
                {otpSent ? "Check your inbox" : "Sign in to TravGenie"}
              </h1>
              <p className="mt-1 text-[14px] text-secondary-foreground [@media(max-height:640px)]:hidden">
                {otpSent
                  ? "We sent a one-time code to confirm it's you."
                  : "Use your work email or employee number to get a one-time code."}
              </p>

              {!otpSent ? (
                <div>
                  <div
                    role="tablist"
                    className="mt-5 grid grid-cols-2 gap-1 rounded-lg border border-border bg-surface p-1 [@media(max-height:700px)]:mt-4"
                  >
                    {(
                      [
                        ["email", "Email ID", Mail],
                        ["employee", "Employee No.", BadgeCheck],
                      ] as const
                    ).map(([key, label, Icon]) => (
                      <button
                        key={key}
                        role="tab"
                        aria-selected={mode === key}
                        onClick={() => {
                          setMode(key);
                          setValue("");
                          setError(null);
                        }}
                        className={cn(
                          "flex h-9 items-center justify-center gap-2 rounded-md text-[13.5px] font-semibold transition-all",
                          mode === key
                            ? "bg-card text-ink shadow-[0_1px_3px_rgba(20,20,20,0.12)] [&_svg]:text-lime-500"
                            : "text-secondary-foreground hover:text-ink",
                        )}
                      >
                        <Icon className="size-4" />
                        {label}
                      </button>
                    ))}
                  </div>

                  <label className="mt-4 mb-1.5 block text-[13px] font-semibold text-ink" htmlFor="login-id">
                    {mode === "email" ? "Work email" : "Employee number"}
                  </label>
                  <TextInput
                    id="login-id"
                    className="h-12"
                    invalid={!!error}
                    leading={mode === "email" ? <Mail /> : <BadgeCheck />}
                    placeholder={mode === "email" ? "name@company.com" : "e.g. EMP001"}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendOtp()}
                    aria-invalid={!!error}
                  />
                  {error ? (
                    <p role="alert" className="mt-2 text-[13px] font-medium text-destructive">
                      {error}
                    </p>
                  ) : null}

                  <label className="mt-3 flex w-fit cursor-pointer items-center gap-2.5 text-[13.5px] font-medium text-secondary-foreground">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="size-[18px] accent-brand"
                    />
                    Remember this device for 30 days
                  </label>

                  <Button
                    variant="lime"
                    size="lg"
                    loading={loading}
                    onClick={sendOtp}
                    className="mt-5 h-12 w-full [@media(max-height:700px)]:mt-4"
                    icon={<ArrowRight className="size-5" />}
                  >
                    Send OTP
                  </Button>

                  <div className="mt-5 mb-3 flex items-center gap-3 text-[12.5px] text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                    or continue with
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "SSO", full: "Company SSO", icon: <KeyRound className="size-4 shrink-0" /> },
                      { label: "Microsoft", full: "Microsoft", icon: <MicrosoftMark /> },
                      { label: "Google", full: "Google", icon: <GoogleMark /> },
                    ].map((p) => (
                      <button
                        key={p.label}
                        aria-label={p.full}
                        onClick={() => setSsoNote(`${p.full} sign-in is enabled by your company admin.`)}
                        className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border text-[13px] font-semibold whitespace-nowrap transition-colors hover:border-brand-200 hover:bg-brand-50"
                      >
                        {p.icon}
                        <span className="hidden sm:inline">{p.label}</span>
                      </button>
                    ))}
                  </div>
                  {ssoNote ? (
                    <p
                      role="status"
                      className="mt-3 flex animate-in items-center gap-2 text-[13px] text-secondary-foreground fade-in"
                    >
                      <Info className="size-4 shrink-0" /> {ssoNote}
                    </p>
                  ) : null}
                </div>
              ) : (
                <div>
                  <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-border bg-surface px-4 py-3">
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-lime-50 text-lime-500">
                        {mode === "email" ? <Mail className="size-[18px]" /> : <BadgeCheck className="size-[18px]" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] text-secondary-foreground">Code sent to</span>
                        <span className="block truncate text-[14.5px] font-semibold">{value}</span>
                      </span>
                    </span>
                    <button
                      onClick={reset}
                      className="h-9 shrink-0 rounded-lg border border-border bg-card px-3.5 text-[13px] font-semibold transition-colors hover:border-brand-200"
                    >
                      Change
                    </button>
                  </div>

                  <p className="mt-5 mb-2 text-[13px] font-semibold text-ink">Enter the 6-digit code</p>
                  <OtpInput value={otp} onChange={setOtp} />
                  {error ? (
                    <p role="alert" className="mt-2 text-[13px] font-medium text-destructive">
                      {error}
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[13px] text-secondary-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-4" /> Code expires in 10 minutes
                    </span>
                    {resendIn > 0 ? (
                      <span className="font-medium tabular-nums">
                        Resend in 0:{String(resendIn).padStart(2, "0")}
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          setOtp(["", "", "", "", "", ""]);
                          setResendIn(30);
                        }}
                        className={textLink}
                      >
                        Resend code
                      </button>
                    )}
                  </div>

                  <Button
                    variant="lime"
                    size="lg"
                    loading={verifying}
                    onClick={verify}
                    disabled={code.length < 6}
                    className="mt-5 h-12 w-full"
                    icon={<ArrowRight className="size-5" />}
                  >
                    Verify &amp; Continue
                  </Button>
                </div>
              )}

              <p className="mt-4 text-[14px] text-secondary-foreground">
                New to TravGenie? <button className={textLink}>Request access</button>
              </p>

              <ul className="mt-4 flex flex-wrap gap-2 [@media(max-height:760px)]:hidden">
                {[
                  { icon: Lock, label: "Encrypted sign-in" },
                  { icon: ShieldCheck, label: "Policy compliant" },
                  { icon: Headphones, label: "24/7 travel desk" },
                ].map((t) => (
                  <li
                    key={t.label}
                    className="flex items-center gap-1.5 rounded-md bg-surface px-2.5 py-1 text-[12px] font-medium text-secondary-foreground"
                  >
                    <t.icon className="size-3.5 text-lime-500" />
                    {t.label}
                  </li>
                ))}
              </ul>
            </div>
          </main>
        </div>
      </div>

      <footer className="relative mx-auto flex w-full max-w-[1160px] shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2.5 text-[12.5px] text-secondary-foreground sm:px-8">
        <p>
          Need help? <button className={textLink}>Contact Support</button>
        </p>
        <p className="flex gap-4">
          <button className="hover:text-ink">Privacy</button>
          <button className="hover:text-ink">Terms</button>
          <span>© 2026 TravGenie</span>
        </p>
      </footer>
    </div>
  );
}

const textLink =
  "font-semibold text-ink underline decoration-lime-300 decoration-2 underline-offset-4 transition-colors hover:decoration-lime-500";

/* ----------------------------------------------------------- brand panel */

const FEATURES = [
  {
    icon: Plane,
    title: "Corporate fares",
    sub: "Negotiated airline & hotel rates on every search.",
  },
  {
    icon: ShieldCheck,
    title: "Policy checks",
    sub: "Every booking is checked against your policy instantly.",
  },
  {
    icon: CircleCheckBig,
    title: "Fast approvals",
    sub: "Managers approve out-of-policy trips in one tap.",
  },
];

/** Photo panel tinted navy: headline and the product promises. */
function BrandPanel({ variant }: { variant: Variant }) {
  return (
    <aside className="relative hidden h-full min-h-0 overflow-hidden lg:block">
      <img
        src={variant === "dubai" ? dubaiSkyline : skyClouds}
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/80 to-brand/20" />

      <div className="relative flex h-full flex-col justify-between p-8 text-white">
        <span className="w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[12px] font-semibold backdrop-blur">
          Corporate Business Travel
        </span>

        <div>
          <p className="font-display text-[34px] leading-[1.08]">
            Travel for a <span className="text-lime-300">bigger tomorrow</span>
          </p>
          <ul className="mt-5 space-y-3 [@media(max-height:620px)]:hidden">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-lime-300">
                  <f.icon className="size-4" />
                </span>
                <span>
                  <span className="block text-[14px] font-semibold">{f.title}</span>
                  <span className="block text-[13px] text-white/70">{f.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

function MicrosoftMark() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <rect x="0" y="0" width="7.5" height="7.5" fill="#F25022" />
      <rect x="8.5" y="0" width="7.5" height="7.5" fill="#7FBA00" />
      <rect x="0" y="8.5" width="7.5" height="7.5" fill="#00A4EF" />
      <rect x="8.5" y="8.5" width="7.5" height="7.5" fill="#FFB900" />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"
      />
    </svg>
  );
}

/** Six single-digit boxes that behave like one code field. */
function OtpInput({ value, onChange }: { value: string[]; onChange: (next: string[]) => void }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const focus = (i: number) => {
    const el = refs.current[Math.max(0, Math.min(value.length - 1, i))];
    el?.focus();
    el?.select();
  };

  useEffect(() => {
    focus(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Write digits starting at box `from` (handles typing, paste and SMS autofill). */
  const fill = (from: number, raw: string) => {
    const digits = raw.replace(/\D/g, "");
    if (!digits) return;
    const next = [...value];
    let i = from;
    for (const d of digits) {
      if (i >= next.length) break;
      next[i++] = d;
    }
    onChange(next);
    focus(i >= next.length ? next.length - 1 : i);
  };

  return (
    <div className="flex gap-2" role="group" aria-label="One-time password">
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`OTP digit ${i + 1}`}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            const typed = e.target.value;
            if (!typed) {
              const next = [...value];
              next[i] = "";
              onChange(next);
              return;
            }
            // Typing into a box that already holds a digit: keep only the new character.
            let incoming = typed;
            if (digit && typed.length === 2) {
              incoming = typed.startsWith(digit) ? typed.slice(1) : typed.slice(0, -1);
            }
            fill(i, incoming);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !value[i] && i > 0) {
              e.preventDefault();
              const next = [...value];
              next[i - 1] = "";
              onChange(next);
              focus(i - 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              focus(i - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              focus(i + 1);
            }
          }}
          onPaste={(e) => {
            e.preventDefault();
            fill(i, e.clipboardData.getData("text"));
          }}
          className="h-14 w-full min-w-0 rounded-lg border border-border bg-card text-center text-xl font-semibold caret-transparent outline-none transition-shadow focus:border-brand focus:bg-card focus:shadow-[0_0_0_4px_rgba(26,176,236,0.28)]"
        />
      ))}
    </div>
  );
}
