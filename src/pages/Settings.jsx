import { User, Mail, Bell, Moon, Save, Lock, Globe, Smartphone, Shield, Check } from "lucide-react";
import { useState } from "react";

function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <div className="max-w-5xl space-y-8">
      {/* Page Header */}
      <div className="mt-3">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400 text-base">Manage your account preferences and security settings</p>
      </div>

      {/* Profile section */}
      <div className="bg-[#1F2937] rounded-xl p-8 border border-gray-700/50">
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Profile Information</h2>
          <p className="text-gray-400 text-sm">Update your personal details and contact information</p>
        </div>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                <User className="size-4" />
                Full Name
              </label>
              <input
                type="text"
                defaultValue="John Doe"
                className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 transition-all"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                <Mail className="size-4" />
                Email Address
              </label>
              <input
                type="email"
                defaultValue="john.doe@example.com"
                className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 transition-all"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                <Smartphone className="size-4" />
                Phone Number
              </label>
              <input
                type="tel"
                defaultValue="+1 (555) 123-4567"
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 transition-all"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                <Globe className="size-4" />
                Time Zone
              </label>
              <select className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700/50 rounded-lg text-white focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 transition-all">
                <option>Pacific Time (PT)</option>
                <option>Mountain Time (MT)</option>
                <option>Central Time (CT)</option>
                <option>Eastern Time (ET)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Security section */}
      <div className="bg-[#1F2937] rounded-xl p-8 border border-gray-700/50">
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Security</h2>
          <p className="text-gray-400 text-sm">Manage your password and authentication settings</p>
        </div>
        <div className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
              <Lock className="size-4" />
              Current Password
            </label>
            <input
              type="password"
              placeholder="Enter your current password"
              className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 transition-all"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                <Lock className="size-4" />
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 transition-all"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                <Lock className="size-4" />
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="Confirm new password"
                className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 transition-all"
              />
            </div>
          </div>

          {/* Two-factor authentication */}
          <div className="flex items-start justify-between p-4 bg-[#0F172A] border border-gray-700/50 rounded-lg">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-emerald-500/10 rounded-lg">
                <Shield className="size-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Two-Factor Authentication</p>
                <p className="text-sm text-gray-400 leading-relaxed">Add an extra layer of security to your account with 2FA</p>
              </div>
            </div>
            <button
              onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
              className={`relative w-14 h-7 rounded-full transition-all duration-200 flex-shrink-0 ${
                twoFactorEnabled ? "bg-emerald-500" : "bg-gray-600"
              }`}
            >
              <span
                className={`absolute top-1 left-1 size-5 bg-white rounded-full transition-transform duration-200 flex items-center justify-center ${
                  twoFactorEnabled ? "translate-x-7" : "translate-x-0"
                }`}
              >
                {twoFactorEnabled && <Check className="size-3 text-emerald-500" />}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Preferences section */}
      <div className="bg-[#1F2937] rounded-xl p-8 border border-gray-700/50">
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Notifications & Preferences</h2>
          <p className="text-gray-400 text-sm">Choose how you want to receive updates and notifications</p>
        </div>
        <div className="space-y-4">
          {/* Push notifications toggle */}
          <div className="flex items-start justify-between p-4 bg-[#0F172A] border border-gray-700/50 rounded-lg hover:border-gray-600 transition-all duration-200">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-indigo-500/10 rounded-lg">
                <Bell className="size-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Push Notifications</p>
                <p className="text-sm text-gray-400">Receive real-time updates about your projects and activity</p>
              </div>
            </div>
            <button
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              className={`relative w-14 h-7 rounded-full transition-all duration-200 flex-shrink-0 ${
                notificationsEnabled ? "bg-indigo-500" : "bg-gray-600"
              }`}
            >
              <span
                className={`absolute top-1 left-1 size-5 bg-white rounded-full transition-transform duration-200 flex items-center justify-center ${
                  notificationsEnabled ? "translate-x-7" : "translate-x-0"
                }`}
              >
                {notificationsEnabled && <Check className="size-3 text-indigo-500" />}
              </span>
            </button>
          </div>

          {/* Email notifications toggle */}
          <div className="flex items-start justify-between p-4 bg-[#0F172A] border border-gray-700/50 rounded-lg hover:border-gray-600 transition-all duration-200">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-purple-500/10 rounded-lg">
                <Mail className="size-5 text-purple-400" />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Email Notifications</p>
                <p className="text-sm text-gray-400">Get weekly summary emails about your account activity</p>
              </div>
            </div>
            <button
              onClick={() => setEmailNotifications(!emailNotifications)}
              className={`relative w-14 h-7 rounded-full transition-all duration-200 flex-shrink-0 ${
                emailNotifications ? "bg-purple-500" : "bg-gray-600"
              }`}
            >
              <span
                className={`absolute top-1 left-1 size-5 bg-white rounded-full transition-transform duration-200 flex items-center justify-center ${
                  emailNotifications ? "translate-x-7" : "translate-x-0"
                }`}
              >
                {emailNotifications && <Check className="size-3 text-purple-500" />}
              </span>
            </button>
          </div>

          {/* Dark mode toggle */}
          <div className="flex items-start justify-between p-4 bg-[#0F172A] border border-gray-700/50 rounded-lg hover:border-gray-600 transition-all duration-200">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-slate-500/10 rounded-lg">
                <Moon className="size-5 text-slate-400" />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Dark Mode</p>
                <p className="text-sm text-gray-400">Use dark theme throughout the application interface</p>
              </div>
            </div>
            <button
              onClick={() => setDarkModeEnabled(!darkModeEnabled)}
              className={`relative w-14 h-7 rounded-full transition-all duration-200 flex-shrink-0 ${
                darkModeEnabled ? "bg-slate-500" : "bg-gray-600"
              }`}
            >
              <span
                className={`absolute top-1 left-1 size-5 bg-white rounded-full transition-transform duration-200 flex items-center justify-center ${
                  darkModeEnabled ? "translate-x-7" : "translate-x-0"
                }`}
              >
                {darkModeEnabled && <Check className="size-3 text-slate-500" />}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Save button */}
      <div className="flex items-center justify-between p-6 bg-[#1F2937] border border-gray-700/50 rounded-xl">
        <p className="text-sm text-gray-400">
          Changes will be applied immediately after saving
        </p>
        <button className="flex items-center gap-2 px-8 py-3 bg-[#6366F1] hover:bg-[#5558E3] rounded-lg transition-all duration-200 font-medium shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:scale-105">
          <Save className="size-4" />
          <span>Save Changes</span>
        </button>
      </div>
    </div>
  );
}

export default Settings;
