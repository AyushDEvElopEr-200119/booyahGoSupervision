import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bell,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Edit2,
  Hotel,
  Lock,
  MoreHorizontal,
  Pencil,
  Plane,
  ShieldCheck,
  TicketCheck,
  TramFront,
  Bus,
  Car,
  User,
  X,
  Smartphone,
  Laptop,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NotificationDropdown } from "@/components/layout/NotificationDropdown";
import { UserProfileMenu } from "@/components/layout/UserProfileMenu";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile | TravGenie — Corporate Business Travel" },
      {
        name: "description",
        content: "Manage your personal information, travel preferences, and account security.",
      },
    ],
  }),
  component: MyProfilePage,
});

export function MyProfilePage() {
  // Profile state
  const [profile, setProfile] = useState({
    initials: "AR",
    name: "Ayush",
    empId: "EMP001",
    status: "Active",
    department: "Management",
    designation: "Admin",
    email: "ayush@dcbank.com",
    phone: "+968 9123 4567",
    company: "DCB Bank",
  });

  // Preferences state
  const [preferences, setPreferences] = useState({
    cabinClass: "Economy",
    airlines: "Emirates, Qatar Airways",
    seat: "Aisle",
    meal: "Regular",
    frequentFlyer: "Not Added",
  });

  // Notification toggles state
  const [notifications, setNotifications] = useState({
    bookingConfirmations: true,
    approvalUpdates: true,
    policyAlerts: true,
    specialOffers: true,
  });

  // Modal states
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isEditPreferencesOpen, setIsEditPreferencesOpen] = useState(false);
  const [isManageSessionsOpen, setIsManageSessionsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    showToast("Notification preferences updated");
  };

  return (
    <AppShell active="profile">
      {/* 2. MAIN PROFILE CONTENT */}
      <div>
        {/* Header Title & Edit Profile Button */}
        <div className="flex flex-col gap-5 pt-4 pb-7 sm:flex-row sm:items-end sm:justify-between animate-in fade-in slide-in-from-top-3 duration-400">
          <div>
            <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">
              My <em className="text-ink">Profile</em>
            </h1>
            <p className="mt-1 text-[14px] text-secondary-foreground">
              Manage your personal information and travel preferences.
            </p>
          </div>

          <button
            onClick={() => setIsEditProfileOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-[14px] sm:text-[14.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-2 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-98 cursor-pointer self-start sm:self-auto"
          >
            <Pencil className="size-4" />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* 4-Card 2x2 Grid */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {/* Card 1: Profile Summary (Top-Left) */}
          <div className="rounded-[16px] bg-brand p-6 text-white sm:p-7 animate-in fade-in slide-in-from-bottom-3 duration-400 [&_.text-ink]:text-white [&_.text-secondary-foreground]:text-white/55 [&_.border-dashed]:border-white/15">
            {/* Top Avatar & Name Info */}
            <div className="flex items-center gap-4 sm:gap-5 pb-6 border-b border-dashed">
              <span className="flex size-18 shrink-0 items-center justify-center rounded-[14px] bg-lime-400 text-[24px] font-extrabold text-ink">
                {profile.initials}
              </span>
              <div>
                <h2 className="font-display text-[26px] leading-none text-ink">
                  {profile.name}
                </h2>
                <div className="flex items-center gap-2.5 mt-1">
                  <span className="text-[13.5px] text-secondary-foreground">
                    Employee ID: <strong className="font-semibold text-ink">{profile.empId}</strong>
                  </span>
                  <span className="rounded-full bg-lime-400 px-2.5 py-0.5 text-[11.5px] font-bold text-ink">
                    {profile.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Field Rows */}
            <div className="mt-3 text-[14px]">
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Department</span>
                <span className="font-semibold text-ink">{profile.department}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Designation</span>
                <span className="font-semibold text-ink">{profile.designation}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Email</span>
                <span className="font-semibold text-ink">{profile.email}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Phone</span>
                <span className="font-semibold text-ink">{profile.phone}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Company</span>
                <span className="font-semibold text-ink">{profile.company}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Travel Preferences (Top-Right) */}
          <div className="rounded-[16px] border border-border bg-white p-6 sm:p-7 animate-in fade-in slide-in-from-bottom-3 duration-400 delay-100">
            {/* Header */}
            <div className="flex items-center justify-between pb-4">
              <div className="flex items-center gap-2.5">
                <Plane className="size-5 text-ink -rotate-45" />
                <h2 className="font-display text-[22px] leading-none text-ink">
                  Travel Preferences
                </h2>
              </div>
              <button
                onClick={() => setIsEditPreferencesOpen(true)}
                className="rounded-full border border-border px-3.5 py-1.5 text-[12.5px] font-bold text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white cursor-pointer"
              >
                Edit
              </button>
            </div>

            {/* Field Rows */}
            <div className="mt-3 text-[14px]">
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Preferred Cabin Class</span>
                <span className="font-semibold text-ink">{preferences.cabinClass}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Preferred Airlines</span>
                <span className="font-semibold text-ink">{preferences.airlines}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Preferred Seat</span>
                <span className="font-semibold text-ink">{preferences.seat}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Meal Preference</span>
                <span className="font-semibold text-ink">{preferences.meal}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Frequent Flyer No.</span>
                <span className="font-semibold text-ink">{preferences.frequentFlyer}</span>
              </div>
            </div>
          </div>

          {/* Card 3: Notification Preferences (Bottom-Left) */}
          <div className="rounded-[16px] border border-border bg-white p-6 sm:p-7 animate-in fade-in slide-in-from-bottom-3 duration-400 delay-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-4">
              <div className="flex items-center gap-2.5">
                <Bell className="size-5 text-ink" />
                <h2 className="font-display text-[22px] leading-none text-ink">
                  Notification Preferences
                </h2>
              </div>
              <button
                onClick={() => showToast("Click individual toggles to update preferences")}
                className="rounded-full border border-border px-3.5 py-1.5 text-[12.5px] font-bold text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white cursor-pointer"
              >
                Edit
              </button>
            </div>

            {/* Toggle Rows */}
            <div className="mt-3 text-[14px]">
              {/* Row 1 */}
              <div className="flex items-center justify-between border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Booking Confirmations</span>
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-medium text-ink">Email & In-App</span>
                  <Switch
                    checked={notifications.bookingConfirmations}
                    onChange={() => toggleNotification("bookingConfirmations")}
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="flex items-center justify-between border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Approval Updates</span>
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-medium text-ink">Email & In-App</span>
                  <Switch
                    checked={notifications.approvalUpdates}
                    onChange={() => toggleNotification("approvalUpdates")}
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex items-center justify-between border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Policy Alerts</span>
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-medium text-ink">Email Only</span>
                  <Switch
                    checked={notifications.policyAlerts}
                    onChange={() => toggleNotification("policyAlerts")}
                  />
                </div>
              </div>

              {/* Row 4 */}
              <div className="flex items-center justify-between border-b border-dashed border-border py-2.5 last:border-0">
                <span className="text-secondary-foreground">Special Offers</span>
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-medium text-ink">Email Only</span>
                  <Switch
                    checked={notifications.specialOffers}
                    onChange={() => toggleNotification("specialOffers")}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Security & Login (Bottom-Right) */}
          <div className="rounded-[16px] border border-border bg-white p-6 sm:p-7 animate-in fade-in slide-in-from-bottom-3 duration-400 delay-300 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4">
                <div className="flex items-center gap-2.5">
                  <Lock className="size-5 text-lime-700" />
                  <h2 className="font-display text-[22px] leading-none text-ink">
                    Security & Login
                  </h2>
                </div>
                <button
                  onClick={() => setIsManageSessionsOpen(true)}
                  className="rounded-full border border-border px-3.5 py-1.5 text-[12.5px] font-bold text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white cursor-pointer"
                >
                  Edit
                </button>
              </div>

              {/* Fields */}
              <div className="mt-3 text-[14px]">
                <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                  <span className="text-secondary-foreground">Login Email</span>
                  <span className="font-semibold text-ink">{profile.email}</span>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                  <span className="text-secondary-foreground">Last Login</span>
                  <span className="font-semibold text-ink">10 Oct 2026, 10:24 AM</span>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                  <span className="text-secondary-foreground">Two-Factor Authentication</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-3 py-0.5 text-[12px] font-semibold text-success-text border border-success/30">
                    <CheckCircle2 className="size-3.5" />
                    <span>Enabled</span>
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-border py-2.5 last:border-0">
                  <span className="text-secondary-foreground">Active Sessions</span>
                  <span className="font-semibold text-ink">1 Device</span>
                </div>
              </div>
            </div>

            {/* Bottom Manage Sessions Button */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setIsManageSessionsOpen(true)}
                className="rounded-full bg-brand px-5 py-2 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-brand-2 active:scale-97 cursor-pointer"
              >
                Manage Sessions
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: EDIT PROFILE */}
      {isEditProfileOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setIsEditProfileOpen(false)}
          onSave={(updated) => {
            setProfile(updated);
            setIsEditProfileOpen(false);
            showToast("Profile information updated successfully!");
          }}
        />
      )}

      {/* MODAL 2: EDIT TRAVEL PREFERENCES */}
      {isEditPreferencesOpen && (
        <EditPreferencesModal
          preferences={preferences}
          onClose={() => setIsEditPreferencesOpen(false)}
          onSave={(updated) => {
            setPreferences(updated);
            setIsEditPreferencesOpen(false);
            showToast("Travel preferences updated!");
          }}
        />
      )}

      {/* MODAL 3: MANAGE SESSIONS */}
      {isManageSessionsOpen && (
        <ManageSessionsModal
          onClose={() => setIsManageSessionsOpen(false)}
          onTerminateOthers={() => {
            setIsManageSessionsOpen(false);
            showToast("Terminated other active sessions.");
          }}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-brand px-4 py-3 text-[13.5px] font-semibold text-white shadow-xl animate-in slide-in-from-bottom-4 duration-200">
          <CheckCircle2 className="size-4 text-lime-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </AppShell>
  );
}

/** Simple Toggle Switch component */
function Switch({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
        checked ? "bg-brand" : "bg-muted",
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block size-5 transform rounded-full shadow-sm ring-0 transition duration-200 ease-in-out",
          checked ? "bg-lime-400" : "bg-white",
          checked ? "translate-x-5" : "translate-x-0",
        )}
      />
    </button>
  );
}

/** Modal to Edit Profile Info */
function EditProfileModal({
  profile,
  onClose,
  onSave,
}: {
  profile: any;
  onClose: () => void;
  onSave: (p: any) => void;
}) {
  const [formData, setFormData] = useState({ ...profile });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-[16px] bg-white p-6 sm:p-7 shadow-2xl border border-border animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full bg-muted text-secondary-foreground hover:bg-brand hover:text-white transition-colors"
        >
          <X className="size-4" />
        </button>

        <h3 className="font-display text-[25px] leading-none font-medium text-ink">Edit Profile Details</h3>
        <p className="mt-1 text-[13px] text-secondary-foreground">Update your personal and contact information.</p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-[13.5px]">
          <div>
            <label className="block font-semibold text-ink mb-1">Full Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-ink mb-1">Department</label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
              />
            </div>
            <div>
              <label className="block font-semibold text-ink mb-1">Designation</label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-ink mb-1">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
            />
          </div>

          <div>
            <label className="block font-semibold text-ink mb-1">Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
            />
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-border bg-white py-2.5 font-semibold text-ink hover:border-brand transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-full bg-brand py-2.5 font-semibold text-white shadow-xs hover:bg-brand transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** Modal to Edit Travel Preferences */
function EditPreferencesModal({
  preferences,
  onClose,
  onSave,
}: {
  preferences: any;
  onClose: () => void;
  onSave: (pref: any) => void;
}) {
  const [formData, setFormData] = useState({ ...preferences });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-[16px] bg-white p-6 sm:p-7 shadow-2xl border border-border animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full bg-muted text-secondary-foreground hover:bg-brand hover:text-white transition-colors"
        >
          <X className="size-4" />
        </button>

        <h3 className="font-display text-[25px] leading-none font-medium text-ink">Edit Travel Preferences</h3>
        <p className="mt-1 text-[13px] text-secondary-foreground">Update your seating, meal, and airline priorities.</p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-[13.5px]">
          <div>
            <label className="block font-semibold text-ink mb-1">Preferred Cabin Class</label>
            <select
              value={formData.cabinClass}
              onChange={(e) => setFormData({ ...formData, cabinClass: e.target.value })}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
            >
              <option value="Economy">Economy</option>
              <option value="Premium Economy">Premium Economy</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-ink mb-1">Preferred Seat</label>
            <select
              value={formData.seat}
              onChange={(e) => setFormData({ ...formData, seat: e.target.value })}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
            >
              <option value="Aisle">Aisle</option>
              <option value="Window">Window</option>
              <option value="Middle">Middle (No preference)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-ink mb-1">Meal Preference</label>
            <select
              value={formData.meal}
              onChange={(e) => setFormData({ ...formData, meal: e.target.value })}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
            >
              <option value="Regular">Regular</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Halal">Halal</option>
              <option value="Gluten-Free">Gluten-Free</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-ink mb-1">Frequent Flyer Number</label>
            <input
              type="text"
              placeholder="e.g. EK 123456789"
              value={formData.frequentFlyer === "Not Added" ? "" : formData.frequentFlyer}
              onChange={(e) => setFormData({ ...formData, frequentFlyer: e.target.value || "Not Added" })}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
            />
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-border bg-white py-2.5 font-semibold text-ink hover:border-brand transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-full bg-brand py-2.5 font-semibold text-white shadow-xs hover:bg-brand transition-colors"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** Manage Sessions Modal */
function ManageSessionsModal({
  onClose,
  onTerminateOthers,
}: {
  onClose: () => void;
  onTerminateOthers: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-[16px] bg-white p-6 sm:p-7 shadow-2xl border border-border animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full bg-muted text-secondary-foreground hover:bg-brand hover:text-white transition-colors"
        >
          <X className="size-4" />
        </button>

        <h3 className="font-display text-[25px] leading-none font-medium text-ink">Active Device Sessions</h3>
        <p className="mt-1 text-[13px] text-secondary-foreground">Manage where your corporate account is currently signed in.</p>

        <div className="mt-5 space-y-3">
          {/* Current device */}
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-success/30 bg-success-bg">
            <div className="flex items-center gap-3">
              <Laptop className="size-5 text-success-text" />
              <div>
                <span className="font-bold text-[13.5px] text-ink block">Windows PC • Chrome</span>
                <span className="text-[12px] text-secondary-foreground">Current Session • Muscat, Oman</span>
              </div>
            </div>
            <span className="text-[11.5px] font-bold text-success-text bg-white px-2 py-0.5 rounded-md border border-success/30">
              Active
            </span>
          </div>
        </div>

        <div className="mt-6 pt-3 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-full border border-border bg-white py-2.5 font-semibold text-ink hover:border-brand transition-colors text-[13.5px]"
          >
            Close
          </button>
          <button
            onClick={onTerminateOthers}
            className="flex-1 rounded-full bg-brand py-2.5 font-semibold text-white shadow-xs hover:bg-brand transition-colors text-[13.5px]"
          >
            Log Out Other Devices
          </button>
        </div>
      </div>
    </div>
  );
}

