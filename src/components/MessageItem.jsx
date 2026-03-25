function MessageItem({ message }) {
  return (
    <div className={`flex ${message.fromMe ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[74%] rounded-2xl px-4 py-2 shadow-sm ${
          message.fromMe
            ? 'rounded-br-md bg-indigo-500 text-white'
            : 'rounded-bl-md bg-indigo-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
        }`}
      >
        {!message.fromMe ? <p className="mb-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">{message.sender}</p> : null}
        <p className="text-sm leading-relaxed">{message.text}</p>
        <p className={`mt-1 text-[10px] ${message.fromMe ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>{message.meta}</p>
      </div>
    </div>
  );
}

export default MessageItem;
