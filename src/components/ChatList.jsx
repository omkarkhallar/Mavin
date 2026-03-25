import { getAvatarDataUri } from '../utils/avatars';

function ChatList({ chats, activeId, onSelect }) {
    return (
        <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Chats / Messages</h3>
            <div className="space-y-1">
                {chats.map((chat) => (
                    <button
                        key={chat.id}
                        type="button"
                        onClick={() => onSelect(chat.id)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition ${activeId === chat.id ? 'bg-indigo-50 ring-1 ring-indigo-100 dark:bg-indigo-950/60 dark:ring-indigo-900' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                    >
                        <img
                            src={getAvatarDataUri(chat.avatarSeed, {}, chat.avatarStyle)}
                            alt={chat.name}
                            className="h-10 w-10 rounded-xl border border-slate-200 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                                <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{chat.name}</p>
                                <span className="text-xs text-slate-400 dark:text-slate-500">{chat.time}</span>
                            </div>
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{chat.lastMessagePreview}</p>
                        </div>
                        {chat.unread > 0 ? (
                            <span className="rounded-full bg-orange-500 px-1.5 py-0.5 text-[10px] font-medium text-white">
                                {chat.unread}
                            </span>
                        ) : null}
                    </button>
                ))}
            </div>
        </section>
    );
}

export default ChatList;
