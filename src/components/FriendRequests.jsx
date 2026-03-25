function FriendRequests({ requests, onAccept, onReject }) {
    return (
        <section className="mb-5">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Friend Requests</h3>
            <div className="space-y-2">
                {requests.length === 0 ? (
                    <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">No pending requests</p>
                ) : (
                    requests.map((request) => (
                        <div key={request.id} className="rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/60">
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{request.name}</p>
                            <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">{request.role}</p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => onAccept(request.id)}
                                    className="rounded-md bg-indigo-600 px-2 py-1 text-xs text-white transition hover:bg-indigo-700"
                                >
                                    Accept
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onReject(request.id)}
                                    className="rounded-md border border-slate-300 px-2 py-1 text-xs text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}

export default FriendRequests;
