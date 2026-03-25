import { useEffect, useMemo, useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import LeftRail from './components/LeftRail';
import SidebarPanel from './components/SidebarPanel';
import ChatWindow from './components/ChatWindow';
import ProfilePanel from './components/ProfilePanel';
import AuthPage from './components/AuthPage';
import LoadingScreen from './components/LoadingScreen';
import { getAvatarDataUri } from './utils/avatars';
import {
    chats as seedChats,
    currentUser,
    friendRequests as seedRequests,
    sideMenu
} from './data/dummyData';

function App() {
    const [chats, setChats] = useState(seedChats);
    const [friendRequests, setFriendRequests] = useState(seedRequests);
    const [activeChatId, setActiveChatId] = useState(seedChats[0]?.id ?? null);
    const [activeTab, setActiveTab] = useState('chats');
    const [search, setSearch] = useState('');
    const [draft, setDraft] = useState('');
    const [profile, setProfile] = useState(currentUser);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(() => window.localStorage.getItem('isAuthenticated') === 'true');
    const [isBooting, setIsBooting] = useState(true);
    const [theme, setTheme] = useState(() => {
        if (typeof window === 'undefined') {
            return 'light';
        }

        const storedTheme = window.localStorage.getItem('theme');
        if (storedTheme === 'light' || storedTheme === 'dark') {
            return storedTheme;
        }

        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    useEffect(() => {
        const isDark = theme === 'dark';
        document.documentElement.classList.toggle('dark', isDark);
        window.localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        const timeout = window.setTimeout(() => setIsBooting(false), 850);
        return () => window.clearTimeout(timeout);
    }, []);

    useEffect(() => {
        window.localStorage.setItem('isAuthenticated', String(isAuthenticated));
    }, [isAuthenticated]);

    const filteredChats = useMemo(() => {
        const query = search.toLowerCase();
        return chats.filter(
            (chat) =>
                chat.name.toLowerCase().includes(query) ||
                chat.lastMessagePreview.toLowerCase().includes(query) ||
                chat.username.toLowerCase().includes(query)
        );
    }, [chats, search]);

    const filteredRequests = useMemo(() => {
        const query = search.toLowerCase();
        return friendRequests.filter(
            (request) =>
                request.name.toLowerCase().includes(query) || request.role.toLowerCase().includes(query)
        );
    }, [friendRequests, search]);

    const activeChat = useMemo(
        () => chats.find((chat) => chat.id === activeChatId) ?? null,
        [activeChatId, chats]
    );

    const removeRequest = (id) => {
        setFriendRequests((prev) => prev.filter((request) => request.id !== id));
    };

    const handleProfileChange = (field, value) => {
        if (field === 'username') {
            const normalized = value
                .replace('@', '')
                .toLowerCase()
                .replace(/[^a-z0-9._]/g, '');
            setProfile((prev) => ({ ...prev, username: normalized }));
            return;
        }

        setProfile((prev) => ({ ...prev, [field]: value }));
    };

    const handleProfileSave = (event) => {
        event.preventDefault();
        toast.success('Profile updated successfully');
    };

    const handleLogout = () => {
        toast.success('Logged out');
        setIsAuthenticated(false);
        setActiveTab('chats');
    };

    const handleDeleteAccount = () => {
        toast.error('Account deleted (demo)');
        setIsAuthenticated(false);
        setActiveTab('chats');
    };

    const handleSend = (event) => {
        event.preventDefault();
        const text = draft.trim();

        if (!text || !activeChatId) {
            return;
        }

        const msg = {
            id: `msg-${Date.now()}`,
            fromMe: true,
            sender: 'You',
            text,
            meta: 'Now'
        };

        setChats((prev) =>
            prev.map((chat) =>
                chat.id === activeChatId
                    ? {
                        ...chat,
                        lastMessagePreview: text,
                        messages: [...chat.messages, msg]
                    }
                    : chat
            )
        );

        setDraft('');
    };

    const handleLogin = ({ username }) => {
        if (username) {
            setProfile((prev) => ({ ...prev, username }));
        }
        toast.success('Login successful');
        setIsAuthenticated(true);
    };

    const handleRegister = ({ fullName, username, password }) => {
        setProfile((prev) => ({
            ...prev,
            fullName,
            username,
            password,
            avatarSeed: username || prev.avatarSeed
        }));
        toast.success('Account created successfully');
        setIsAuthenticated(true);
    };

    if (isBooting) {
        return <LoadingScreen />;
    }

    if (!isAuthenticated) {
        return (
            <>
                <Toaster position="top-right" />
                <AuthPage
                    onLogin={handleLogin}
                    onRegister={handleRegister}
                    theme={theme}
                    onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                />
            </>
        );
    }

    return (
        <>
            <Toaster position="top-right" />
            <main className="h-screen w-full bg-white dark:bg-slate-950">
                <div className="flex h-full w-full overflow-hidden bg-white dark:bg-slate-900">
                <LeftRail
                    items={sideMenu}
                    activeTab={activeTab}
                    onSelectTab={setActiveTab}
                    profileAvatarSeed={profile.avatarSeed}
                    profileAvatarStyle={profile.avatarStyle}
                    theme={theme}
                    onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                />

                <div className="relative flex min-w-0 flex-1">
                    {activeTab !== 'profile' ? (
                        <button
                            type="button"
                            className="absolute left-3 top-3 z-30 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 md:hidden"
                            onClick={() => setMobileSidebarOpen(true)}
                        >
                            ☰
                        </button>
                    ) : null}

                    <button
                        type="button"
                        className="absolute right-3 top-3 z-30 grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-lg dark:border-slate-700 dark:bg-slate-800 md:hidden"
                        onClick={() => {
                            setActiveTab('profile');
                            setMobileSidebarOpen(false);
                        }}
                        aria-label="Open profile"
                    >
                        <img
                            src={getAvatarDataUri(profile.avatarSeed, {}, profile.avatarStyle)}
                            alt="Profile avatar"
                            className="h-8 w-8 rounded-md"
                        />
                    </button>

                    {activeTab !== 'profile' ? (
                        <div className="hidden md:block">
                            <SidebarPanel
                                mode={activeTab}
                                requests={filteredRequests}
                                chats={filteredChats}
                                activeChatId={activeChatId}
                                search={search}
                                onSearch={setSearch}
                                onAccept={removeRequest}
                                onReject={removeRequest}
                                onSelectChat={setActiveChatId}
                            />
                        </div>
                    ) : null}

                    {activeTab !== 'profile' ? (
                        <div
                            className={`absolute inset-y-0 left-0 z-40 transition-transform duration-300 md:hidden ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                                }`}
                        >
                            <SidebarPanel
                                mode={activeTab}
                                requests={filteredRequests}
                                chats={filteredChats}
                                activeChatId={activeChatId}
                                search={search}
                                onSearch={setSearch}
                                onAccept={removeRequest}
                                onReject={removeRequest}
                                onSelectChat={(id) => {
                                    setActiveChatId(id);
                                    setMobileSidebarOpen(false);
                                }}
                            />
                        </div>
                    ) : null}

                    {mobileSidebarOpen && activeTab !== 'profile' ? (
                        <button
                            type="button"
                            className="absolute inset-0 z-30 bg-slate-900/40 md:hidden"
                            onClick={() => setMobileSidebarOpen(false)}
                            aria-label="Close sidebar"
                        />
                    ) : null}

                    {activeTab === 'profile' ? (
                        <ProfilePanel
                            profile={profile}
                            onChange={handleProfileChange}
                            onSave={handleProfileSave}
                            onLogout={handleLogout}
                            onDeleteAccount={handleDeleteAccount}
                        />
                    ) : (
                        <ChatWindow chat={activeChat} input={draft} onInput={setDraft} onSend={handleSend} />
                    )}
                </div>
                </div>
            </main>
        </>
    );
}

export default App;
