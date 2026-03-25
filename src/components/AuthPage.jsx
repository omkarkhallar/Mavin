import { useState } from 'react';
import { toast } from 'react-hot-toast';

function AuthPage({ onLogin, onRegister, theme, onToggleTheme }) {
  const [mode, setMode] = useState('login');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ fullName: '', username: '', password: '' });

  const normalizeUsername = (value) => value.replace('@', '').toLowerCase().replace(/[^a-z0-9._]/g, '');

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    if (!loginForm.username.trim() || !loginForm.password.trim()) {
      toast.error('Enter username and password');
      return;
    }

    onLogin({
      username: normalizeUsername(loginForm.username),
      password: loginForm.password
    });
  };

  const handleRegisterSubmit = (event) => {
    event.preventDefault();
    if (!registerForm.fullName.trim() || !registerForm.username.trim() || !registerForm.password.trim()) {
      toast.error('Fill all registration fields');
      return;
    }

    onRegister({
      fullName: registerForm.fullName.trim(),
      username: normalizeUsername(registerForm.username),
      password: registerForm.password
    });
  };

  return (
    <main className="flex h-screen items-center justify-center bg-slate-100 px-4 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/favicon.svg" alt="Mavin logo" className="h-8 w-8 rounded-lg" />
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Mavin</h1>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg border border-slate-300 px-3 py-1 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>

        <div className="mb-4 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-lg px-3 py-2 text-sm font-medium ${mode === 'login' ? 'bg-white text-slate-900 dark:bg-slate-700 dark:text-slate-100' : 'text-slate-500'}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`rounded-lg px-3 py-2 text-sm font-medium ${mode === 'register' ? 'bg-white text-slate-900 dark:bg-slate-700 dark:text-slate-100' : 'text-slate-500'}`}
          >
            Register
          </button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Username</label>
              <div className="flex items-center rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                <span className="mr-1 text-sm text-slate-500">@</span>
                <input
                  value={loginForm.username}
                  onChange={(event) => setLoginForm((prev) => ({ ...prev, username: normalizeUsername(event.target.value) }))}
                  className="w-full bg-transparent text-sm outline-none dark:text-slate-100"
                  placeholder="username"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Password"
              />
            </div>
            <button type="submit" className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Name</label>
              <input
                value={registerForm.fullName}
                onChange={(event) => setRegisterForm((prev) => ({ ...prev, fullName: event.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Username</label>
              <div className="flex items-center rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                <span className="mr-1 text-sm text-slate-500">@</span>
                <input
                  value={registerForm.username}
                  onChange={(event) => setRegisterForm((prev) => ({ ...prev, username: normalizeUsername(event.target.value) }))}
                  className="w-full bg-transparent text-sm outline-none dark:text-slate-100"
                  placeholder="username"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Password</label>
              <input
                type="password"
                value={registerForm.password}
                onChange={(event) => setRegisterForm((prev) => ({ ...prev, password: event.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Create password"
              />
            </div>
            <button type="submit" className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700">
              Register
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default AuthPage;
