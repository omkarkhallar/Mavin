import FriendRequests from './FriendRequests';
import ChatList from './ChatList';

function SidebarPanel({
    mode,
    requests,
    chats,
    activeChatId,
    search,
    onSearch,
    onAccept,
    onReject,
    onSelectChat
}) {
    const isChatsMode = mode === 'chats';

    return (
        <aside className="flex h-full w-[320px] min-w-[320px] flex-col border-r border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
            <div className="border-b border-slate-200 p-3 dark:border-slate-700">
                <input
                    value={search}
                    onChange={(event) => onSearch(event.target.value)}
                    placeholder={isChatsMode ? 'Search chats' : 'Search friends'}
                    className="w-full rounded-lg bg-indigo-100 px-3 py-2 text-sm outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-200 dark:bg-slate-800 dark:text-slate-200 dark:placeholder:text-slate-400"
                />
            </div>

            <div className="flex-1 overflow-y-auto p-3">
                {isChatsMode ? (
                    <ChatList chats={chats} activeId={activeChatId} onSelect={onSelectChat} />
                ) : (
                    <FriendRequests requests={requests} onAccept={onAccept} onReject={onReject} />
                )}
            </div>
        </aside>
    );
}

export default SidebarPanel;
