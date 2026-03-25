import MessageItem from './MessageItem';
import { getAvatarDataUri } from '../utils/avatars';

function ChatWindow({ chat, input, onInput, onSend }) {
    if (!chat) {
        return <section className="flex flex-1 items-center justify-center bg-slate-50 dark:bg-slate-900">Select a chat</section>;
    }

    return (
        <section className="flex min-w-0 flex-1 flex-col bg-slate-100 dark:bg-slate-950">
            <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                    <img
                        src={getAvatarDataUri(chat.avatarSeed, { size: 128 }, chat.avatarStyle)}
                        alt={chat.name}
                        className="h-11 w-11 rounded-xl border border-slate-200 object-cover"
                    />
                    <div>
                        <h2 className="text-2xl font-semibold leading-tight text-slate-900 dark:text-slate-100">{chat.name}</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            @{chat.username} • {chat.status}
                        </p>
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-4">
                <div className="space-y-3">
                    {chat.messages.map((msg) => (
                        <MessageItem key={msg.id} message={msg} />
                    ))}
                </div>
            </div>

            <form onSubmit={onSend} className="border-t border-slate-200 bg-white px-5 py-3 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 dark:bg-slate-800">
                    <input
                        value={input}
                        onChange={(event) => onInput(event.target.value)}
                        placeholder="Your message"
                        className="h-9 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                    />
                    <button
                        type="submit"
                        className="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition hover:bg-slate-200 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                        disabled={!input.trim()}
                        aria-label="Send message"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M21 3 3 10.5l7.5 2.25L12.75 21 21 3Z" />
                        </svg>
                    </button>
                </div>
            </form>
        </section>
    );
}

export default ChatWindow;
