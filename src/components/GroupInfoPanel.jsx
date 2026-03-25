function GroupInfoPanel({ info }) {
    return (
        <aside className="hidden w-[320px] border-l border-slate-200 bg-white xl:flex xl:flex-col">
            <div className="border-b border-slate-200 px-5 py-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-slate-900">{info.title}</h3>
                    <button type="button" className="text-slate-500">
                        ×
                    </button>
                </div>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-4">
                <section className="rounded-2xl bg-slate-50 p-3">
                    <p className="mb-3 text-sm font-semibold text-slate-800">Files</p>
                    <div className="space-y-2 text-sm text-slate-600">
                        {info.filesSummary.map((item) => (
                            <p key={item.id}>{item.label}</p>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl bg-indigo-50 p-3">
                    <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm font-semibold text-slate-800">23 members</p>
                        <button type="button" className="text-slate-500">
                            ×
                        </button>
                    </div>
                    <div className="space-y-2">
                        {info.members.map((member) => (
                            <div key={member.id} className="flex items-center justify-between rounded-lg bg-white px-2 py-2">
                                <p className="text-sm text-slate-800">{member.name}</p>
                                <span className="text-xs text-slate-400">{member.role}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </aside>
    );
}

export default GroupInfoPanel;
