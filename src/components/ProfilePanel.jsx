import { useState } from 'react';
import { getAvatarDataUri } from '../utils/avatars';
import AvatarStyleDialog from './AvatarStyleDialog';

function ProfilePanel({ profile, onChange, onSave, onLogout, onDeleteAccount }) {
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200 bg-white px-6 py-5 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">My profile</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Manage your profile settings</p>
      </header>

      <form onSubmit={onSave} className="mx-auto w-full max-w-5xl space-y-5 px-6 py-5">

        <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
          <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
            <p className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">Your profile photo</p>
            <div className="flex items-center gap-4">
              <img
                src={getAvatarDataUri(profile.avatarSeed, { size: 180 }, profile.avatarStyle)}
                alt="Current profile avatar"
                className="h-24 w-24 rounded-2xl border border-slate-200 object-cover"
              />
              <div>
                <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">Choose any avatar style and it applies instantly.</p>
                <button
                  type="button"
                  onClick={() => setIsAvatarDialogOpen(true)}
                  className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                  Choose avatar style
                </button>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Use one of the default avatars shown above.</p>
          </div>

          <div className="rounded-2xl bg-indigo-50 p-5 text-sm text-slate-700 shadow-sm dark:bg-indigo-950/40 dark:text-slate-300">
            <p className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">Keep your profile updated</p>
            <p>Your info appears in chats so people can identify you quickly.</p>
          </div>
        </div>

        <div className="max-w-xl rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Name</label>
          <input
            value={profile.fullName}
            onChange={(event) => onChange('fullName', event.target.value)}
            className="mb-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />

          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Username</label>
          <div className="mb-3 flex items-center rounded-lg border border-slate-300 bg-white px-3 py-2 focus-within:ring-2 focus-within:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800">
            <span className="mr-1 text-sm text-slate-500 dark:text-slate-400">@</span>
            <input
              value={profile.username}
              onChange={(event) => onChange('username', event.target.value)}
              className="w-full bg-transparent text-sm outline-none dark:text-slate-100"
              placeholder="username"
            />
          </div>

          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Password</label>
          <input
            type="password"
            value={profile.password}
            onChange={(event) => onChange('password', event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Update profile
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Logout
          </button>
          <button
            type="button"
            onClick={onDeleteAccount}
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
          >
            Delete account
          </button>
        </div>
      </form>

      <AvatarStyleDialog
        open={isAvatarDialogOpen}
        selectedStyle={profile.avatarStyle}
        selectedSeed={profile.avatarSeed}
        onSelectAvatar={(styleId, seed) => {
          onChange('avatarStyle', styleId);
          onChange('avatarSeed', seed);
        }}
        onClose={() => setIsAvatarDialogOpen(false)}
      />
    </section>
  );
}

export default ProfilePanel;
