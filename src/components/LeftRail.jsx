import { HiMiniChatBubbleLeftRight, HiMiniUserGroup } from 'react-icons/hi2';
import { getAvatarDataUri } from '../utils/avatars';
import { HiMoon, HiSun } from 'react-icons/hi2';

function LeftRail({ items, activeTab, onSelectTab, profileAvatarSeed, profileAvatarStyle, theme, onToggleTheme }) {
  const iconById = {
    chats: HiMiniChatBubbleLeftRight,
    friends: HiMiniUserGroup
  };

  return (
    <div className="hidden w-[78px] flex-col justify-between rounded-l-3xl bg-slate-900 px-3 py-4 text-slate-300 lg:flex">
      <div>
        <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-white">
          <img src="/favicon.svg" alt="Mavin logo" className="h-7 w-7 rounded-md" />
        </div>
        <nav className="space-y-1">
          {items.map((item) => (
            (() => {
              const Icon = iconById[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative flex w-full flex-col items-center justify-center rounded-xl px-2 py-2 text-[11px] transition ${
                    activeTab === item.id ? 'bg-slate-700 text-white' : 'hover:bg-slate-800'
                  }`}
                  title={item.label}
                >
                  {Icon ? <Icon className="mb-1 h-5 w-5" /> : null}
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="absolute right-1 top-1 rounded-full bg-orange-500 px-1.5 text-[10px] text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })()
          ))}
        </nav>
      </div>

      <div className="space-y-1">
        <button
          type="button"
          onClick={onToggleTheme}
          className="mx-auto flex w-full flex-col items-center rounded-xl px-2 py-2 text-[11px] transition hover:bg-slate-800"
          title="Toggle theme"
        >
          {theme === 'dark' ? <HiSun className="mb-1 h-5 w-5" /> : <HiMoon className="mb-1 h-5 w-5" />}
          <span>Theme</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className={`mx-auto flex w-full flex-col items-center rounded-xl px-2 py-2 text-[11px] transition ${
            activeTab === 'profile' ? 'bg-slate-700 text-white' : 'hover:bg-slate-800'
          }`}
          title="Profile"
        >
          <img
            src={getAvatarDataUri(profileAvatarSeed, {}, profileAvatarStyle)}
            alt="Profile avatar"
            className="mb-1 h-7 w-7 rounded-lg border border-slate-600 object-cover"
          />
          <span>Profile</span>
        </button>
      </div>
    </div>
  );
}

export default LeftRail;
